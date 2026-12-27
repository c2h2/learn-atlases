A training group owns four devices. Each can store 24 GB of state in a simplified plan. A model needs 48 GB of state on its own. Four complete copies are impossible, but pooling all memory seems to leave plenty of room. Which tensors must stay on each device during the entire step, and which can move?

Think about the moment just after an optimizer update. Each trainable scalar has a stable owner for its high-precision copy and moments under some layouts. An operation may still need access to all working weights of a layer for a brief interval. We will distinguish permanent ownership from temporary availability.

## Decide what each worker owns {#section-1}

::: definition Replication and sharding {#shard-1}
A **replicated** tensor is fully present at every worker in a group. A **sharded** tensor is divided among them. Under equal division a tensor occupying $A$ bytes globally costs $A/p$ bytes on each of $p$ workers. These words describe a particular group. Another parallel dimension can introduce additional copies.
:::

::: definition Three classes of state {#shard-2}
Use 12 bytes per parameter for master weights and two optimizer moments together, two bytes for gradients and two bytes for working weights. Let $P$ be the number of parameters. These numbers follow the explicit mixed-precision design in the memory lesson. We switch to decimal GB here so that one billion bytes is one GB.
:::

::: example Inspect the unpartitioned case {#ex-shard-1}
For three billion parameters, how much memory belongs to each state class before partitioning?
::: solution
Master and moments occupy 36 GB. Gradients and working weights take 6 GB each. This gives 48 GB per rank and 192 GB for four ranks. The aggregate includes four replicas of every array.
:::
:::

## Walk through three stages {#section-2}

::: theorem Local storage under nested partitions {#shard-3}
Stage zero replicates all three classes. Stage one partitions the 12-byte group, stage two also partitions gradients and stage three partitions working weights as well. With balanced shards and no padding, local state in bytes is
:::

$$
\begin{gathered}M_0=16P,\\[3pt] M_1=(12/p+4)P,\\[3pt] M_2=(14/p+2)P,\\[3pt] M_3=16P/p.\end{gathered}
$$

::: proof
A replicated byte contributes one local byte per parameter at any group size. A partitioned byte contributes an average of $1/p$ local byte. Add each contribution according to its stage. Moving another two-byte array from replication to partitioning saves $2P(1-1/p)$ bytes per worker each time.
:::

::: example Compare stage one and stage two {#ex-shard-2}
With four workers, does sharding the optimizer alone leave enough room in the proposed 24 GB allowance?
::: solution
The optimizer group drops from 36 GB to 9 GB. The two remaining full arrays add 12 GB, for 21 GB. Stage two divides the gradient cost by four, leaving $9+1.5+6=16.5$ GB. Both fit this state allowance. There is no guarantee about other allocations.
:::
:::

::: example Check aggregate storage {#ex-shard-3}
At stage two what repeated storage still exists in the group?
::: solution
Four workers times 16.5 GB gives 66 GB. A single state set is 48 GB, so 18 GB are repeated. These are exactly the three extra copies of the 6 GB working weights. Stage three removes those copies from permanent storage.
:::
:::

::: widget shard
workers: 4
stage: 2
size: 3
caption: At three billion parameters and four workers, switch through stages zero to three. Write down which bar changes at each step. Compare total group storage at stage three with one and eight workers. Then try the same comparison at stage two and identify the growing term.
:::

::: application Allocate integer shards in Python
For seventeen parameters, each partitioned array must give at least one rank more than the mean. Assign the same parameter owners to all partitioned arrays. Keep the full arrays on each rank. The printed rows are bytes, small enough to audit directly.
:::

```python
P, p = 17, 4
q, rem = divmod(P, p)
owned = [q + int(i < rem) for i in range(p)]
assert sum(owned) == P
for stage in range(4):
    local = [sum(b*(k if stage > j else P)
                 for j,b in enumerate([12,2,2])) for k in owned]
    print(stage, local, sum(local))
    if stage == 2:
        assert max(local) == 104 and sum(local) == 374
assert sum(local) == 16*P
```

A scheduler has to accommodate the largest row on a device. Averaging first hides the imbalance. Hardware-aligned chunks can introduce additional padding even when the logical parameter count divides exactly by the number of ranks.

## Follow one layer through the step {#section-3}

::: example Materialize a weight matrix {#ex-shard-4}
A working matrix is 800 MB when complete. On four workers at stage three, how much additional information must reach each worker that needs the full matrix?
::: solution
Each already owns 200 MB. It needs the other 600 MB. An all-gather can deliver these pieces. If the implementation allocates a separate full output buffer, peak extra allocation may be 800 MB despite only 600 MB arriving from peers.
:::
:::

::: application Audit one optimizer update
After summing contributions to a gradient slice, its owner updates the corresponding master weights and both moments. In a stage-two arrangement the other ranks then need the revised working weights for that slice. List a distribution step in the schedule even though the next forward pass begins with complete replicas.
:::

::: warning
A layer may be gathered before forward, released and gathered again in backward. Prefetching the next layer can hide latency while increasing the simultaneous footprint. Measure at the actual layer boundaries and record how long each full tensor remains live before selecting the most aggressive stage.
:::

::: history Removing repeated model states (2019)
The ZeRO work separated optimizer state, gradients and parameters into successive partitioning choices. A worker can take part in training without keeping every copy resident. See [ZeRO](https://arxiv.org/abs/1910.02054).
:::

::: quiz
Which class remains replicated at stage two under this convention?

- [ ] The optimizer moments
- [x] The working weights
- [ ] The gradients
::: solution
Only stage three partitions the working weights. Stages one and two divide the other classes first.
:::
:::

::: summary
- Declare the sharing group.
- Keep separate byte rows for each state class.
- Compare maximum local and aggregate storage.
- Account for temporary all-gather buffers.
:::

## Exercises {#exercises}

::: exercise {#try-shard-1 level=1 check="48"}
Find stage-zero GB per rank for three billion parameters.
::: solution
Sixteen bytes per parameter times three billion gives 48 GB.
:::
:::

::: exercise {#try-shard-2 level=1 check="9"}
Find the local master and moments in GB after dividing the default group four ways.
::: solution
Divide 36 by four to get nine.
:::
:::

::: exercise {#try-shard-3 level=1 check="21"}
Find stage-one GB per default worker.
::: solution
Add the two six GB arrays to nine to make 21.
:::
:::

::: exercise {#try-shard-4 level=2 check="33/2"}
Find stage-two GB per default worker.
::: solution
Nine plus 1.5 plus six is 16.5.
:::
:::

::: exercise {#try-shard-5 level=2 check="12"}
Find stage-three GB per default worker.
::: solution
Divide 48 GB by four to get 12 GB.
:::
:::

::: exercise {#try-shard-6 level=2}
Why do all stages give identical local storage with one worker?
::: solution
Dividing any quantity by one leaves it unchanged. No inter-worker duplicate can be removed.
:::
:::

::: exercise {#try-shard-7 level=3}
Derive the aggregate excess in stage one over a single complete copy.
::: hint
Multiply the local expression by $p$ and cancel the unique arrays.
:::
::: solution
The aggregate is $(12+4p)P$. Subtract $16P$ to get $4(p-1)P$ bytes repeated across working weights and gradients.
:::
:::

::: exercise {#try-shard-8 level=3}
How could a smaller state footprint coincide with a slower update?
::: solution
The layout can require additional gathers on the critical path. Compare collective durations, overlap and end-to-end time for the same useful targets. Check whether the memory saved enables a larger local batch that changes the trade-off.
:::
:::

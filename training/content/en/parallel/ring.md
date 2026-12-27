Four workers hold independently computed gradients. Before the next update each needs the sum of all four arrays. Sending every array separately to every other worker is easy to describe, but it repeats many bytes. Can a worker receive contributions from everyone while talking only to its two neighbors?

Number the workers from zero and connect each worker to its successor, wrapping around at the end. Every rank sends right and receives from the left in the same round. For clarity assume a single directed ring, equal chunks, simultaneous full-rate links, no startup cost and no concurrent application traffic.

## Give each chunk a destination {#section-1}

::: definition All-reduce by summation {#ring-1}
An **all-reduce** takes one same-shaped buffer per rank, combines corresponding elements using a specified operation and leaves the full result at every rank. Here the operation is addition. Dividing the result by the number of workers is a separate mathematical choice about the objective.
:::

::: definition Reduce-scatter {#ring-2}
Divide each buffer of size $S$ into $p$ equal chunks, labeled by destination rank. In a **reduce-scatter**, every destination finishes with the sum for its own chunk. A partial sum visits each rank once along a path ending at that destination. Multiple chunks travel simultaneously.
:::

::: example Trace a single element {#ex-ring-1}
For chunk zero let the four ranks hold values 1, 10, 100 and 1,000. Which value should rank one send first and what reaches rank zero?
::: solution
Begin chunk zero at rank one. Send 10 to rank two, which adds 100. Rank three receives 110 and adds 1,000. Rank zero receives 1,110 and adds its own 1. It now owns the completed result 1,111 for this element.
:::
:::

::: example Finish the second phase {#ex-ring-2}
Only rank zero has the reduced chunk zero. How many rounds does it take to copy the completed chunk to the other three ranks?
::: solution
Rank zero sends to one, then one to two, then two to three. These three **all-gather** rounds copy each completed value without adding anything. The other three chunks follow rotated versions of this schedule.
:::
:::

## Convert the schedule to bytes {#section-2}

::: theorem Per-rank traffic on one ring {#ring-3}
In the schedule above, the bytes sent by each rank are twice the number of neighbors reached in a complete traversal times the chunk size. Bytes received equal bytes sent. The lab counts the outgoing side of a full-duplex endpoint.
:::

$$
S_{\rm sent}=2(p-1)\frac{S}{p},\qquad T_{\rm link}\ge\frac{S_{\rm sent}}{R}.
$$

::: proof
Each phase takes $p-1$ rounds to visit every other rank. Each rank emits exactly one chunk per round. Multiply by the two phases to get the traffic. A link sustaining at most $R$ bytes per second must be busy for at least the stated time even with perfect overlap of sends and receives.
:::

::: example Interpret the link floor {#ex-ring-3}
A gradient occupies 120 MB on each of four ranks. Each outgoing link can send 25 GB/s. Use decimal units. What is the ideal lower bound?
::: solution
Every rank sends six chunks of 30 MB, a total of 180 MB. One MB divided by one GB/s is one millisecond. The link therefore needs at least $180/25=7.2$ ms. All four links together transmit 720 MB.
:::
:::

::: widget ring
workers: 4
size: 120
rate: 25
caption: Keep the 120 MB buffer and change workers from four to eight. Predict whether volume per rank doubles. Then double the link rate while leaving worker count fixed. Distinguish the readout that depends on rate from the two that depend only on the schedule.
:::

::: application Send simultaneous messages in Python
Give each rank four scalar chunks. Build all outgoing messages before changing any receiver. This small distinction prevents a sequential loop from forwarding a value twice in one round. Compare every final row against a direct column sum.
:::

```python
p = 4
rows = [[10**r + j for j in range(p)] for r in range(p)]
goal = [sum(col) for col in zip(*rows)]
for phase in ("reduce", "gather"):
    for s in range(p-1):
        mail = []
        for r in range(p):
            j = (r-s-int(phase == "reduce")) % p
            mail.append(((r+1)%p, j, rows[r][j]))
        for dest,j,v in mail:
            rows[dest][j] = v + rows[dest][j] if phase == "reduce" else v
    assert [rows[r][r] for r in range(p)] == goal
    print(phase, rows[0])
assert all(row == goal for row in rows)
```

The first checkpoint tests ownership on the diagonal. Other entries at that instant may still be partial sums. Testing all entries immediately after reduce-scatter would reject a correct implementation of the first phase.

## Budget for communication exposed to the step {#section-3}

::: example Account for fixed latency {#ex-ring-4}
Assume every round adds 20 microseconds of serialized overhead beyond transmission. How does the default estimate change?
::: solution
Six rounds add 120 microseconds, or 0.12 ms. The simple latency-plus-bandwidth model predicts 7.32 ms. Whether all of this appears as a longer training step depends on which gradient chunks are ready while later layers are still computing.
:::
:::

::: warning
Shared physical links, network topology, nonuniform chunks and competing transfers can invalidate a direct timing prediction. Floating-point addition also depends on reduction order. A ring and a tree can have matching mathematical semantics with slightly different rounded sums.
:::

::: history Ring reduction in practice
In 2018 the authors of [Horovod](https://arxiv.org/abs/1802.05799) described ring reduction for distributed deep learning. Compare their motivation with the result layouts in [Collective operations](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html). The latter specify what the operation returns even when the library selects a different communication algorithm.
:::

::: quiz
What should happen to a received completed chunk during all-gather?

- [ ] Add the local gradient again
- [ ] Divide by the worker count at each hop
- [x] Copy it unchanged
::: solution
The reduction already incorporated every local contribution. The second phase distributes the result.
:::
:::

::: summary
- Label chunks by destination.
- Reduce once per contribution and then copy.
- Distinguish outgoing traffic from total network traffic.
- Use a transmission floor as a lower bound.
:::

## Exercises {#exercises}

::: exercise {#try-ring-1 level=1 check="30"}
Find the chunk size in MB for the default ring.
::: solution
Divide 120 by four to get 30 MB.
:::
:::

::: exercise {#try-ring-2 level=1 check="6"}
How many rounds do both phases require with four ranks?
::: solution
Each phase needs three rounds for a total of six.
:::
:::

::: exercise {#try-ring-3 level=1 check="180"}
Find the outgoing MB per rank.
::: solution
Six chunks of 30 MB equal 180 MB.
:::
:::

::: exercise {#try-ring-4 level=2 check="36/5"}
Find the link floor in milliseconds at 25 GB/s.
::: solution
Use $180/25=7.2$ with decimal units.
:::
:::

::: exercise {#try-ring-5 level=2 check="210"}
Find outgoing MB per rank at eight workers with the same buffer.
::: solution
Fourteen chunks of 15 MB each total 210 MB.
:::
:::

::: exercise {#try-ring-6 level=2}
What if only a shard owner needs the summed chunk?
::: solution
Stop after reduce-scatter. The owner has the complete contribution for its assigned slice. Check whether a later stage will need the other slices.
:::
:::

::: exercise {#try-ring-7 level=3}
Explain why adding workers can hurt small reductions despite bounded volume per worker.
::: hint
Inspect both terms in a latency-plus-bandwidth model.
:::
::: solution
The transmitted volume approaches $2S$, but the number of rounds is $2(p-1)$. A positive setup time per round therefore grows into a substantial cost even for tiny buffers.
:::
:::

::: exercise {#try-ring-8 level=3}
Workers score unequal numbers of targets. How should the collective produce a global mean gradient?
::: solution
Sum gradients of local loss sums and also sum valid target counts. Divide the resulting gradient by that global count, assuming it is positive. Averaging local means equally can overweight short local batches.
:::
:::

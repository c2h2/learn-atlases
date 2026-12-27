A loader reports that it has read twenty records when training stops. The optimizer has used only fourteen. The data team resumes from record twenty and later discovers a hole in the training trace. The six missing records had already been read from storage, yet no parameter update had used them.

We need an ordering that survives changes in worker count. Number **occurrences** in a fixed global stream from zero. The same document can occur more than once across epochs. Its document identifier alone cannot tell us which occurrence a worker is about to process.

## Mark three parts of the stream {#section-1}

::: definition Consumed cursor {#replay-1}
A consumed cursor $c$ marks the first unconsumed occurrence after a contiguous prefix has been incorporated into the saved training state. The consumed identifiers are $0$ through $c-1$. The interpretation requires a policy for partial accumulations and skipped updates.
:::

::: definition Read cursor and prefetch {#replay-2}
A read cursor $r$ marks the next occurrence the sequential loader would fetch. With ordered prefetch the half-open interval $[c,r)$ has been read but remains pending. Its length $r-c$ is the prefetch lead. Rows from $r$ onward have not yet entered this loader.
:::

::: example Identify the lost rows {#ex-replay-1}
The lab begins at $c=14$ with six rows ahead. List the pending identifiers. Which row should appear first after a restart that discards the queue?
::: solution
The read cursor is twenty. Rows 14 through 19 have been fetched. A restart with a reproducible stream must regenerate them beginning at fourteen. Starting at twenty would skip those six occurrences. Starting at thirteen would repeat the last consumed row.
:::
:::

::: example Retain the queue {#ex-replay-2}
Suppose the six pending rows have expensive randomized transformations. Can the restart still seek the backing file to row twenty?
::: solution
Yes, if the checkpoint contains those six transformed rows in order and the future transformation state after preparing them. Drain the restored queue before delivering newly read rows. Resetting transformation randomness to its prefetch starting point would repeat the draws for later examples.
:::
:::

## Redistribute a suffix {#section-2}

::: theorem Round-robin restart {#replay-3}
Given $p$ workers after restart, worker $j$ with $0\le j<p$ may read the global occurrences $c+j+kp$ for $k=0,1,\ldots$ while those identifiers remain within the stream. Their disjoint union is exactly the unconsumed suffix.
:::

$$
i-c=kp+j,\qquad 0\le j<p.
$$

::: proof
For any remaining position $i$, divide its nonnegative offset $i-c$ by $p$. The remainder identifies the worker and the quotient identifies its local iteration. Uniqueness of integer quotient and remainder prevents duplicates. This proves coverage, leaving the ordering of actual execution as a separate issue.
:::

::: example Change from two to three workers {#ex-replay-3}
At a consumed count of fourteen, what are the first three assignments to each new worker?
::: solution
Worker zero receives 14, 17 and 20. Worker one receives 15, 18 and 21. Worker two receives 16, 19 and 22. Reading one item per worker per round in rank order reconstructs the consecutive stream from fourteen.
:::
:::

::: widget replay
cursor: 14
ahead: 6
workers: 3
caption: Move Read ahead from six to zero without changing Consumed rows. The orange range disappears. Check that the restart positions do not move. Now set six workers and compare the starting identifiers with the same cursor on three workers. Which identifiers are still assigned to worker zero later on?
:::

::: application Merge queues in Python
Test all six possible worker counts using the finite 48-row stream. The last round may contain fewer entries than there are workers, so use an explicit missing marker. Verify the order as well as membership of the reconstructed stream.
:::

```python
from itertools import zip_longest
c, stop = 14, 48
for p in range(1,7):
    queues = [list(range(c+j,stop,p)) for j in range(p)]
    restored = [i for group in zip_longest(*queues)
                for i in group if i is not None]
    assert restored == list(range(c,stop))
    print(p, [len(q) for q in queues], restored[-3:])
```

With three workers the 34 remaining rows divide into counts of twelve, eleven and eleven. An ordinary shortest-input zip would lose the final row. In a training loop the last unequal round also needs a stated rule for participating in synchronization and counting targets.

## Reconstruct the update groups {#section-3}

::: example Preserve global boundaries {#ex-replay-4}
Before restart two workers used three examples each per update. After restart three workers each use three. Does suffix coverage reproduce each update?
::: solution
The original global batch was six. The new one is nine. A sequence of six-row updates now crosses boundaries even with identical stream order. Using two examples on each of the three new workers restores groups of six, assuming unchanged packing and accumulation.
:::
:::

::: application Replay order test
Record the next two complete packs before stopping a small control run. On restart compare the ordered occurrence IDs, the exact token arrays and the marker for the first position of each document. This detects a changed shuffle even when the total number of consumed records still looks right.
:::

::: warning
Out-of-order completion can leave holes before the largest observed identifier. In that case the maximum completed index plus one is unsafe as a cursor. Save a verified contiguous prefix and an explicit ledger of later completed work, or recover at a boundary where unfinished work can be replayed consistently.
:::

::: history Finer recovery points (2021)
CheckFreq examined how to take frequent checkpoints during deep network training, including tracking progress within an epoch. The paper treats recovery as a data and model problem. See [CheckFreq](https://www.usenix.org/conference/fast21/presentation/mohan).
:::

::: quiz
What does $r-c$ measure in this ordered loader?

- [ ] The number of workers
- [x] Fetched occurrences that still need consumption
- [ ] The number of complete optimizer updates
::: solution
The interval from $c$ up to but excluding $r$ is the pending queue.
:::
:::

::: summary
- Number stream occurrences globally.
- Record consumption independently of prefetch.
- Use quotient and remainder to repartition.
- Verify order, grouping and transformation state.
:::

## Exercises {#exercises}

::: exercise {#try-replay-1 level=1 check="20"}
Find the read cursor at the default settings.
::: solution
Fourteen plus six is twenty.
:::
:::

::: exercise {#try-replay-2 level=1 check="19"}
Find the final pending identifier at the defaults.
::: solution
The last fetched identifier is one less than twenty, or nineteen.
:::
:::

::: exercise {#try-replay-3 level=1 check="34"}
How many of the 48 rows remain after fourteen are consumed?
::: solution
Subtract fourteen from 48 to obtain 34.
:::
:::

::: exercise {#try-replay-4 level=2 check="17"}
Find the second assignment to worker zero at $c=14,p=3$.
::: solution
Add one stride of three to fourteen to get seventeen.
:::
:::

::: exercise {#try-replay-5 level=2 check="2"}
Which worker receives occurrence 22 under that layout?
::: solution
Its offset eight has remainder two on division by three.
:::
:::

::: exercise {#try-replay-6 level=2}
Why is a document identifier insufficient for replay across epochs?
::: solution
The same document may be encountered several times. Each occurrence has its own position and may receive a different transformation.
:::
:::

::: exercise {#try-replay-7 level=3}
Show that the final two workers can receive zero rows in a short suffix without violating the coverage proof.
::: hint
Try $c=46$, stop 48 and four workers.
:::
::: solution
Workers zero and one receive 46 and 47. Workers two and three start at or beyond 48. Their queues are empty and the disjoint union still covers both remaining rows.
:::
:::

::: exercise {#try-replay-8 level=3}
What extra cursor does a packed sequence builder need when a document spans the checkpoint?
::: solution
Store the document occurrence, next token offset, pending pack contents and any segment boundaries or loss masks. Verify the next packed input and labels against an uninterrupted run.
:::
:::

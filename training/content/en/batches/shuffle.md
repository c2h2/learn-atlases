Four contributors each deliver twelve consecutive reports. File A is loaded first, then B, C and D. The trainer reads batches of six. Someone turns on shuffling with a buffer of eight and assumes the first batch will represent the full collection. Before running anything, draw the boundary between what the loader has read and what it has yet to see.

In a streaming loader, future records compete for places in a finite waiting area. We will follow the identities of records through the waiting area, check that none disappear, and ask whether nearby outputs still resemble one another more often than expected under a uniform permutation.

## Follow the contents of a buffer {#section-1}

::: definition Replacement shuffle {#shuffle-1}
Fill a **shuffle buffer** with the first $b$ records of an ordered stream. Choose a slot uniformly, emit its record and fill the vacant slot with the next unread record. Once the input is exhausted, keep drawing slots and remove each chosen slot until the buffer is empty. Every input row has a distinct identity, even when source labels coincide.
:::

::: example Draw four records by hand {#ex-shuffle-1}
For the input `A1 A2 B1 B2` and buffer two, choose zero-based slots 1, 0, 0 and 0. What comes out?
::: solution
Start with A1 and A2. Emit A2 and replace it with B1. Emit A1 and replace it with B2. The remaining pool is now B2, B1. Draining from the front gives `A2 A1 B2 B1`. The order changed, yet the domains remain grouped.
:::
:::

::: theorem Earliest possible output {#shuffle-2}
Number inputs and outputs from one. The record at original position $j$ cannot appear before output $\max(1,j-b+1)$. In particular, a bounded buffer smaller than the entire collection cannot generate every possible global permutation of distinct rows.
:::

::: proof
Before the first draw the loader has seen at most $b$ records. Before draw $i$ it has read at most $b+i-1$ because each draw admits at most one new record. For $j$ to be available, $j\le b+i-1$ is necessary. Rearranging gives the lower bound, together with the fact that output numbers start at one.
:::

::: example Earliest visit from B {#ex-shuffle-2}
With twelve A records and buffer eight, how many leading A records are guaranteed?
::: solution
The first B is number thirteen. It can first appear at output $13-8+1=6$. The first five outputs must be A. A batch of six could contain a B but cannot include C or D. A longer A streak is entirely possible.
:::
:::

## Measure mixing with a reference {#section-2}

::: definition Same-source neighbours {#shuffle-3}
Count adjacent output pairs whose source labels agree. There are $N-1$ comparisons in a stream of length $N$. The **longest run** measures the largest consecutive block of one label. The first statistic summarizes all transitions while the second highlights the worst local concentration.
:::

::: example Set a reference level {#ex-shuffle-3}
Under an ideal uniform permutation of the 48 distinct records, what is the expected number of equal neighbours?
::: solution
After seeing the source of the first member of any given pair, eleven of the 47 other records share it. Each of the 47 adjacent comparisons therefore has probability $11/47$ of agreement. Summing expectations gives eleven. The comparisons need not be independent.
:::
:::

::: widget shuffle
buffer: 8
seed: 7
caption: At seed 7, compare buffers 1, 8, 12 and 48. Read both rows of each band from left to right. At eight slots the first six outputs are all A. Compare the neighbour counts for eight and twelve before deciding whether one replay is enough to rank buffer sizes.
:::

::: application Replay the label stream in Python
Use the classroom generator and the same slot replacement order as the diagram. Shuffle distinct row numbers first and map each run of twelve inputs to a letter afterwards. Check the permutation before interpreting its colour pattern.
:::

```python
from itertools import groupby
def stream(b, seed):
    pool, next_id, order = list(range(b)), b, []
    while pool:
        seed = (1664525*seed + 1013904223) % 2**32
        j = seed*len(pool)//2**32
        order.append(pool[j])
        if next_id < 48:
            pool[j] = next_id
            next_id += 1
        else:
            pool.pop(j)
    assert sorted(order) == list(range(48))
    s = "".join("ABCD"[i//12] for i in order)
    return s[:6], sum(x == y for x,y in zip(s,s[1:])), max(len(list(g)) for _,g in groupby(s))
for b in (1, 8, 12, 48):
    print(b, stream(b, 7))
```

For the two middle settings the neighbour counts are 23 and 24, while the longest runs are seven and five. A setting can improve one local diagnostic and worsen the other in a particular draw. Compare distributions over many seeds and examine actual batch composition too.

## Audit a restart {#section-3}

::: example Resume in the middle {#ex-shuffle-4}
A checkpoint after several draws stores only the next unread input index. Why can continuing there skip examples?
::: solution
The active pool contains records that have been read but have yet to be emitted. A fresh loader at the unread index will drop them. Save the pool in slot order, the stream cursor and the state needed to choose the next slot, or replay from a known point.
:::
:::

::: warning
A correct source histogram can hide repeated IDs, a fixed first batch or long runs within individual workers. Verify identity coverage, local order and reproducibility separately. A small classroom generator makes the figure repeatable. It is not a test of a production sampler’s randomness quality.
:::

::: history Counts and order answer different questions
The mixture study [DoReMi](https://arxiv.org/abs/2305.10429) investigates how much training data to take from each domain. Two loaders can match such proportions exactly and still serve different early batches. A reproducible comparison also records order and buffering.
:::

::: quiz
Which output property is guaranteed when each selected slot is properly replaced or drained?

- [ ] Every source appears in batch one.
- [ ] No two neighbours share a source.
- [x] Each input row appears exactly once in the complete output.
::: solution
A row enters once and leaves when selected. The drain emits the final waiting rows.
:::
:::

::: summary
- Draw the pool and unread suffix.
- Calculate the earliest possible output.
- Measure both average adjacency and longest run.
- Keep buffer state for exact replay.
:::

## Exercises {#exercises}

::: exercise {#try-shuffle-1 level=1 check="47"}
How many adjacent pairs occur in a 48-row output?
::: solution
There is one fewer pair than rows, giving 47.
:::
:::

::: exercise {#try-shuffle-2 level=1 check="44"}
Four unmixed runs of twelve have how many same-source adjacencies?
::: solution
Each run supplies eleven equal pairs, so $4\times11=44$.
:::
:::

::: exercise {#try-shuffle-3 level=1 check="6"}
With buffer eight, what is the earliest one-based output for input thirteen?
::: solution
Use $13-8+1=6$.
:::
:::

::: exercise {#try-shuffle-4 level=2 check="18"}
What is the earliest one-based output for the first C with buffer eight?
::: solution
C starts at input 25. Subtract seven to get eighteen.
:::
:::

::: exercise {#try-shuffle-5 level=2}
Explain why buffer size one preserves the original order.
::: solution
The only occupied slot is always selected. Every incoming record must leave before its successor arrives.
:::
:::

::: exercise {#try-shuffle-6 level=2}
Why are source totals insufficient to check permutation correctness?
::: solution
Repeating one A record and losing another leaves all four source counts unchanged. Distinct IDs reveal the error.
:::
:::

::: exercise {#try-shuffle-7 level=3}
Derive expected same-source adjacencies for arbitrary source sizes $n_i$ summing to $N>1$ under a uniform permutation.
::: hint
Condition on the first label of a particular pair.
:::
::: solution
Multiply $n_i/N$ by $(n_i-1)/(N-1)$ and sum over sources. Multiplying by $N-1$ pairs gives $\sum_i n_i(n_i-1)/N$.
:::
:::

::: exercise {#try-shuffle-8 level=3}
How might a small-memory loader expose more than one domain in an early batch?
::: solution
Shuffle shard order and interleave records from several active sources before buffering. Then audit target mixture, worker duplication and the distribution of early batches under repeated seeds.
:::
:::

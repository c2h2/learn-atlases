A training log says “batch size 128.” A coworker sees only four sequences on one device and asks whether something is broken. Both numbers can describe the same update. A more serious discrepancy is hidden in a third number, the count of labels that actually contribute to the objective.

Draw a table with replicas down the page and accumulation rounds across it. Put the local sequence count in each cell. Now annotate that cell with its number of supervised targets. The sum of these annotations determines how a token-weighted training loss should be averaged.

## From a local pass to an optimizer step {#section-1}

::: definition Microbatch and accumulation {#accumulate-1}
A **microbatch** is the group of sequences processed together on one replica in one round. **Gradient accumulation** combines contributions from several rounds before applying one optimizer update. All rounds in that update use the same starting parameters under the synchronous convention here.
:::

::: definition Data-parallel replica {#accumulate-2}
A **replica** holds a logically equivalent model and processes its own assigned examples. If every replica receives $m$ sequences in each of $a$ rounds and there are $r$ data replicas, a full update processes $mra$ sequence presentations. Workers cooperating on different parts of one sequence do not add new presentations.
:::

::: example Decode the log {#ex-accumulate-1}
Four sequences per replica, four replicas and eight rounds are used with a block length of 128. How many sequences and allocated positions does one update consume?
::: solution
There are $4\times4\times8=128$ sequence presentations across 32 cells. At 128 positions each, allocation is 16,384 positions. One replica processes 32 sequences over the eight rounds.
:::
:::

::: example Remove ignored positions {#ex-accumulate-2}
In the lab every sequence has 112 scored targets. Calculate the difference between storage capacity and actual supervision in the default update.
::: solution
The update scores $128\times112=14{,}336$ targets. The gap is 2,048 positions, or 12.5% of capacity. Some may be real context tokens that provide information without a direct label, while others may simply be padding.
:::
:::

::: widget accumulate
micro: 4
replicas: 4
steps: 8
caption: Compare the default grid with eight replicas and four rounds, keeping the local count at four. Which totals agree? Now halve the local count. Work out how many additional rounds restore the original target total. The lab fixes 112 labels per sequence to isolate the effect of changing the grid.
:::

## Normalize after counting real targets {#section-2}

::: theorem Token-weighted mean {#accumulate-3}
Let microbatch $j$ contribute a summed loss $S_j$ over $n_j$ scored targets. The mean over a full update is $\sum_j S_j/\sum_j n_j$ if the total count is positive. Equivalently, weight each nonempty microbatch mean by its share of all targets.
:::

$$
L=\sum_{j:n_j>0}\frac{n_j}{\sum_i n_i}\frac{S_j}{n_j}.
$$

::: proof
Multiply each local mean by its count to reconstruct the local sum. Pool these sums and divide once by the total count. When the labels and their masks are fixed independently of model parameters, differentiation passes through the same weighted sum. This gives the gradient of the global mean at the common starting state.
:::

::: example A biased shortcut {#ex-accumulate-3}
Two microbatches have 20 and 80 scored positions. Their mean losses are four and one nats. Compare the average of means with the mean of all targets.
::: solution
The unweighted average gives 2.5. The first group contributes 80 total nats and the second also 80. Divide 160 by a hundred to obtain 1.6 nats per target. Equal weighting gives the short, difficult group too much influence for this objective.
:::
:::

::: application Reconcile an uneven update in Python
Treat each list as the target losses in one cell of a small replica grid. One entire cell is masked. Compare the weighted reduction with a direct flattening of the examples, then inspect what a mean over nonempty cells alone would have returned.
:::

```python
from statistics import mean
cells = [[4.0]*20, [], [1.0]*50, [1.0]*30]
n = sum(map(len, cells))
assert n > 0
loss = sum(sum(xs) for xs in cells)/n
shortcut = mean(mean(xs) for xs in cells if xs)
assert loss == mean(x for xs in cells for x in xs)
print(n, loss, shortcut)
```

The result is 1.6 for the pooled objective and 2.0 for the shortcut. Joining the two low-loss cells would change the shortcut to 2.5 without changing a single target. An invariant loss should survive this regrouping.

## Check the collective operation {#section-3}

::: example Correct an automatic replica mean {#ex-accumulate-4}
Suppose four workers have accumulated gradients of local sums and the communication layer returns the arithmetic mean of the four gradient arrays. How should this result become a global per-target mean?
::: solution
If $N$ is the global valid count, multiply the returned array by $4/N$. The factor four recovers the sum. A communication primitive that already returns the sum would instead use $1/N$. Verify its convention in a tiny numerical test.
:::
:::

::: warning
If the global target count is zero, the mean is undefined. Coordinate an explicit skip across replicas and record whether the schedule advances. When comparing against a single large batch, freeze random effects and check any operation whose result depends on microbatch membership.
:::

::: history Batch size as an experimental variable (2018)
McCandlish and collaborators studied the trade-off between the number of updates and the number of examples used to reach a target. Measuring both matters when combining microbatches. See [An Empirical Model of Large-Batch Training](https://arxiv.org/abs/1812.06162).
:::

::: quiz
Which operation changes the optimized weighting when target counts vary?

- [ ] Combining loss sums before division
- [x] Giving every microbatch mean equal weight
- [ ] Dividing the summed gradient by the global target count
::: solution
Equal microbatch influence assigns larger per-token weight to shorter groups.
:::
:::

::: summary
- Identify the units behind batch size.
- Count data replicas and accumulation rounds once.
- Sum losses and counts across the same scope.
- Test a regrouping and an empty cell.
:::

## Exercises {#exercises}

::: exercise {#try-accumulate-1 level=1 check="32"}
Four replicas and eight rounds form how many grid cells?
::: solution
Multiply four by eight for 32.
:::
:::

::: exercise {#try-accumulate-2 level=1 check="128"}
Four sequences per cell across 32 cells give how many presentations?
::: solution
Four times 32 gives 128.
:::
:::

::: exercise {#try-accumulate-3 level=1 check="14336"}
With 112 targets in each of 128 sequences, find the total.
::: solution
The product is 14,336.
:::
:::

::: exercise {#try-accumulate-4 level=2 check="2048"}
Calculate ignored positions among 16,384 slots with 14,336 labels.
::: solution
Subtract labels from capacity to obtain 2,048.
:::
:::

::: exercise {#try-accumulate-5 level=2 check="8/5"}
Combine mean losses four and one with counts twenty and eighty.
::: solution
The two sums of eighty total 160 for a hundred targets, giving 1.6.
:::
:::

::: exercise {#try-accumulate-6 level=2}
How should a cell containing zero targets contribute to the two totals?
::: solution
It contributes zero loss sum and zero count. Avoid calculating its individual mean because that ratio divides by zero.
:::
:::

::: exercise {#try-accumulate-7 level=3}
Two workers handle different layers for the same batch of sequences. Should their counts be added as independent replicas?
::: hint
Trace each target to the output that scores it.
:::
::: solution
If the workers share responsibility for one prediction set, count it once. Model parallel computation adds workers without adding independent data.
:::
:::

::: exercise {#try-accumulate-8 level=3}
Test whether gradient accumulation reproduces a full-batch update.
::: solution
Start from identical parameters and optimizer state, disable randomness and split the same examples into unequal target counts. Compare loss sums, counts, normalized gradients and updated parameters in order, allowing for floating-point reduction differences.
:::
:::

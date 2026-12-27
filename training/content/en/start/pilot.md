A team has permission to process 100,000 scored targets. One engineer wants to try five architectures, another wants to rerun the current two under several random seeds. Both can use the entire budget without ever giving the final model a chance to train. Put the competing requests in one ledger before starting a job.

A pilot should resolve a decision you can actually take. Here the decision is whether a second model deserves a longer run under a fixed data allowance. We will compare validation loss after the same number of scored predictions, keep the same report generator and record the variation across fresh initializations.

## Use an accountable unit {#section-1}

::: definition Scored target budget {#pilot-1}
A **scored target** is one prediction event with nonzero training weight. Count it again when the same report is sampled again. Exclude padding and ignored positions. This budget describes exposure to supervision. Keep separate counts for unique documents, all processed positions, wall time and resources used by evaluation.
:::

::: definition Variants and repetitions {#pilot-2}
A **variant** specifies a training recipe, including its model and update rule. A **repetition** starts that recipe from a fresh randomized state. Evaluating one trained network six times on the same fixed exam cannot estimate variation across six independent training runs.
:::

::: example Translate reports into targets {#ex-pilot-1}
A harbour update uses 24 reports with eleven targets each. How many targets are consumed by 80 updates?
::: solution
There are $24\times11=264$ per update, giving 21,120 after 80. The original corpus may contain far fewer distinct events because reports can be drawn repeatedly.
:::
:::

## Reserve a final run {#section-2}

::: theorem Equal trial allocation {#pilot-3}
Let $B$ be the number available for the pilot alone after reserving the final fit. With $A$ variants and $R$ seeds per variant, the largest whole number of targets each trial can receive equally is $q=\lfloor B/(AR)\rfloor$.
:::

::: proof
Divide $B$ by the number of trials, obtaining a quotient $q$ and remainder $r$ smaller than $AR$. Assigning $q$ to everyone leaves exactly $r$. Giving even one extra to every trial would require $AR$ more targets, which the remainder cannot supply.
:::

::: example Fit two recipes {#ex-pilot-2}
Reserve a quarter of 100,000 targets. Compare two variants using three seeds each. What remains per run?
::: solution
Set aside 25,000. Divide the other 75,000 across six runs to get 12,500 targets each with nothing left at this stage. The fraction is a teaching choice. A different estimate of the final run’s needs could change it.
:::
:::

::: widget pilot
budget: 100
arms: 2
repeats: 3
caption: Set the target pool to 100k, variants to 2 and seeds to 3. Compare with 3 variants and 6 seeds. Predict which pane leaves a remainder. Read the separate final allocation before deciding if either design can support an 80-update harbour run in each trial.
:::

::: example Respect the batch boundary {#ex-pilot-3}
The first design allocates 12,500 targets per trial. How many whole harbour updates fit, with no partial batch?
::: solution
Forty-seven updates use 12,408 targets and leave 92 unused per trial. Forty-eight require 12,672. Across six trials another 552 targets are idle even though division across trials was exact.
:::
:::

::: application Balance both remainders in Python
Use integer division twice. Preserve the final allocation separately, then audit all targets including the unused ones. In a real trainer, replace the constant update size with logged counts when sequence lengths or masks vary.
:::

```python
total, variants, seeds = 100_000, 2, 3
final = total // 4
runs = variants * seeds
trial, spare = divmod(total-final, runs)
steps, tail = divmod(trial, 24*11)
used = runs * steps * 24 * 11
unused = spare + runs * tail
assert total == final + used + unused
print(steps, used, unused, final)
```

Try three variants with six seeds. Separate unassigned individual targets from targets stranded by the batch size. If a partial update is allowed, define how its gradient is normalized and whether it advances the learning-rate schedule.

## Make the comparison informative {#section-3}

::: example Read paired results {#ex-pilot-4}
For three matched data orders the candidate minus reference losses are $-0.08$, $+0.02$ and $-0.03$ nats. What would you report?
::: solution
The mean difference is $-0.03$ nats and the candidate wins two orders. Show all three differences. One order reverses the ranking. If even a small reversal is costly, this pilot alone gives weak grounds for an expensive commitment.
:::
:::

::: application Pay for the decision you plan to make
Suppose the deployment budget allows 160 updates. If the first 40 updates of a 47-update pilot go to warmup, only seven remain to observe the recipe at work. Record a second comparison at update 120 for the strongest pair. Price it first. Continuing two saved runs from 47 to 120 costs another $2(120-47)264=38{,}544$ scored targets. Revisit the number of initial runs before spending the reserve.
:::

::: warning
A matching seed is a label until you verify the generated inputs. Different model shapes may consume different amounts of randomness before the first batch. Generate the data order with a separate stream and compare example IDs. Equal targets can still require unequal computation, especially when widths differ.
:::

::: history Training snapshots as research material (2023)
The Pythia suite released intermediate checkpoints for runs trained on data in the same order. This let researchers compare stages along a trajectory rather than only endpoints. See [Pythia](https://arxiv.org/abs/2304.01373).
:::

::: quiz
Which design isolates the effect of changing a training recipe most directly?

- [ ] Use a new validation set for each variant.
- [x] Pair data orders and keep the validation set and target budget fixed.
- [ ] Select the best seed of each variant after unequal numbers of runs.
::: solution
Pairing removes some irrelevant differences and preserves the variation across independently generated pairs.
:::
:::

::: summary
- State what the pilot chooses.
- Count scored events, repetitions and distinct data separately.
- Apply trial and update constraints in order.
- Retain every paired result.
:::

## Exercises {#exercises}

::: exercise {#try-pilot-1 level=1 check="6"}
Two variants use three seeds each. How many pilot runs?
::: solution
Multiply two by three to get six.
:::
:::

::: exercise {#try-pilot-2 level=1 check="25000"}
How many targets does the lab reserve from 100,000?
::: solution
A quarter gives 25,000.
:::
:::

::: exercise {#try-pilot-3 level=1 check="264"}
Count the training targets in one full harbour update.
::: solution
There are 24 reports with eleven predictions each, yielding 264.
:::
:::

::: exercise {#try-pilot-4 level=2 check="47"}
How many 264-target updates fit within 12,500?
::: solution
Take the floor of the quotient to get 47.
:::
:::

::: exercise {#try-pilot-5 level=2 check="12"}
Divide 75,000 pilot targets equally among eighteen runs. What is the remainder?
::: solution
Eighteen times 4,166 is 74,988, leaving twelve.
:::
:::

::: exercise {#try-pilot-6 level=2}
Why count ignored prompt tokens when planning elapsed time?
::: solution
They produce no direct training labels but may require attention, storage and forward computation to condition the scored suffix.
:::
:::

::: exercise {#try-pilot-7 level=3}
Can a 25,000-target reserve cover the workshop’s full 240-step run?
::: hint
Compute the required targets before committing.
:::
::: solution
It needs $240\times264=63{,}360$. Increase the reserve, shorten the final protocol or obtain a larger budget. Document which comparison the change still allows.
:::
:::

::: exercise {#try-pilot-8 level=3}
A candidate learns slowly for forty steps and then accelerates. What could go wrong with this pilot?
::: solution
A short comparison may rank only the initial learning speed. Inspect intermediate differences and test whether rankings have stabilized. Label extrapolation beyond the observed range as an assumption and reserve evidence for checking it.
:::
:::

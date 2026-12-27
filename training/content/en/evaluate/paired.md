Two models translate the same ten harbour bulletins. One bulletin names an unfamiliar route and both models lose several points. Another follows a familiar pattern and both do well. The question is how much the new model improves the score on a bulletin drawn from this population. Keep the two scores on the same card whenever you shuffle the evidence. Otherwise a comparison may pit an easy bulletin from one system against a difficult one from the other.

Use an additive classroom rubric assigning a numeric score to each bulletin. Each bulletin receives equal weight. A corpus metric computed from totals across translations may require a different operation inside each resample. State the scoring function before using the shortcut of averaging individual differences.

## Keep the two observations together {#section-1}

::: definition Paired gain {#paired-1}
For item $i$ with old score $A_i$ and new score $B_i$, define $d_i=B_i-A_i$. A positive gain favours the new system. Our estimate is $\bar d=\sum_i d_i/n$ over $n$ independent items. Its units are rubric points. The mean gain equals the difference of the two means when both use the same items and weights.
:::

::: example Two bulletins that differ greatly {#ex-paired-1}
Old scores are 42 and 88, with new scores 45 and 91 in the same order. Find the paired gains and the possible gains from crossing the pairs.
::: solution
Both matched differences are three points. Crossed differences would be $91-42=49$ and $45-88=-43$. The mean remains three but the artificial spread tells a very different story about uncertainty.
:::
:::

::: theorem Where pairing enters the variance {#paired-2}
For independent, identically distributed item pairs with finite second moments, the sampling variance of the mean gain includes a covariance term. Positive covariance between the two scores reduces the variance relative to independent sets of equal size and matching marginal distributions.
:::

$$
\begin{gathered}\begin{aligned}\operatorname{Var}(d)&=\operatorname{Var}(B)+\operatorname{Var}(A)\\[3pt] &\quad{}-2\operatorname{Cov}(A,B),\end{aligned}\\[3pt] \operatorname{Var}(\bar d)=\frac{\operatorname{Var}(d)}{n}.\end{gathered}
$$

::: proof
Centre both scores by their respective expectations. Squaring the difference produces two squared terms and a negative cross term. Taking expectations gives the variance of one gain. The sum of $n$ independent gains has $n$ times that variance. Dividing the sum by $n$ divides its variance by $n^2$, leaving the factor $1/n$.
:::

## Redraw the evidence {#section-2}

::: definition Paired percentile bootstrap {#paired-3}
Draw $n$ indices independently with replacement from the observed items. For each index keep the original pair and compute the chosen statistic on that resampled list. Sort the replicate statistics and take two specified percentiles as interval endpoints. For our additive score it suffices to draw the differences directly.
:::

::: example Reproduce the starting sample {#ex-paired-2}
Before shifting, the lab gains are $(-4,-2,-1,0,0,1,1,2,3,5)$. Find the observed mean at the default shift of one.
::: solution
The base gains sum to five. Adding one to every item adds ten to that sum. Dividing fifteen by ten gives 1.5 points. The shifted list contains two losses, one tie and seven improvements.
:::
:::

::: widget paired
shift: 1
seed: 17
caption: Use seed 17 and shift one. The lab draws 1,000 resamples and reports the 25th and 975th ordered means, counting from one. Record both endpoints. Raise the shift to two without changing the seed and predict the endpoint changes. Restore shift one and change the seed to 18. Which number stays exactly fixed?
:::

::: application Reproduce the lab in Python
This small deterministic stream follows the same integer update and index choice as the figure. Generate each list of ten gains with replacement. The order statistics below use zero-based indices in the sorted Python list.
:::

```python
def paired_interval(shift, seed):
    gains = [v + shift for v in (-4, -2, -1, 0, 0, 1, 1, 2, 3, 5)]
    means = []
    for _ in range(1000):
        total = 0
        for _ in gains:
            seed = (1664525 * seed + 1013904223) % (2**32)
            total += gains[(seed * len(gains)) // (2**32)]
        means.append(total / len(gains))
    means.sort()
    return sum(gains) / len(gains), means[24], means[974]
initial = paired_interval(1, 17)
print(initial, paired_interval(1, 18))
assert initial == (1.5, 0.0, 2.9)
assert paired_interval(2, 17) == (2.5, 1.0, 3.9)
```

Seed 17 gives endpoints zero and 2.9. Seed 18 yields zero and 3.0. Both share the observed mean 1.5. A larger number of resamples can reduce the simulation noise in estimating these endpoints. More independent bulletins are needed to improve the evidence about the population itself.

::: example A shift is not more evidence {#ex-paired-3}
Why do both endpoints rise by exactly one when the shift changes from one to two using the same seed?
::: solution
Every selected index contributes one extra point. Each replicate mean rises by one, preserving the sorted order. The same ranks therefore rise by one. A wider-looking or narrower-looking histogram bar cannot change this algebraic fact.
:::
:::

## Decide what can be claimed {#section-3}

::: example Shared source material {#ex-paired-4}
A test contains 100 questions generated from ten independent bulletins. What should be resampled if the goal is generalisation to new bulletins?
::: solution
Draw bulletin identifiers and bring all their questions and both systems' outputs along together. If bulletin sizes differ, choose whether to average bulletin scores equally or pool their questions. These choices target different populations.
:::
:::

::: warning
The interval describes a resampling procedure under specific assumptions. With ten items it can have inaccurate coverage and cannot represent a missing kind of route. An endpoint at zero warrants a cautious report. Publish the effect, the unit of independence, the percentile convention and the practical gain required for a decision. Include training-run variability separately if that is part of the question.
:::

::: history Resampling paired outputs (2004)
Koehn studied bootstrap significance testing in machine translation. Resampling sentence indices together preserves the fact that two systems answered the same inputs. See [Statistical Significance Tests for Machine Translation Evaluation](https://aclanthology.org/W04-3250/).
:::

::: quiz
Which resampling scheme preserves the shared difficulty of an item?

- [ ] Draw separate old and new indices
- [x] Draw one index and take both scores
- [ ] Draw only the new scores
::: solution
The two selected observations must belong to the same original item.
:::
:::

In [[evaluate/selection]] examine what happens when the winning system was chosen using the same scores.

::: summary
- Match items before subtracting.
- Resample independent units with replacement.
- State the statistic and percentile convention.
- Separate simulation noise from missing evidence.
:::

## Exercises {#exercises}

::: exercise {#try-paired-1 level=1 check="3"}
Old score 72 and new score 75 belong to the same item. Find the gain in points.
::: solution
Use $75-72=3$.
:::
:::

::: exercise {#try-paired-2 level=1 check="2"}
Find the mean of gains $-1,2,5$.
::: solution
Their sum is six and the count three, so the mean is two.
:::
:::

::: exercise {#try-paired-3 level=1 check="24"}
A sorted list starts at index zero. What index retrieves the 25th value?
::: solution
Subtract one from the rank to obtain 24.
:::
:::

::: exercise {#try-paired-4 level=2}
A sample contains gains 0, 3 and 9. Draw indices 2, 2 and 0 using zero-based indexing. What is the replicate mean?
::: solution
The selected values are 9, 9 and 0. Their mean is six. Repetition is allowed.
:::
:::

::: exercise {#try-paired-5 level=2}
Both system scores on every item increase by four points. How do the gains change?
::: solution
The common increase cancels in $(B_i+4)-(A_i+4)$. All paired gains and their resampled means stay fixed.
:::
:::

::: exercise {#try-paired-6 level=2}
Why does increasing 1,000 replicates to 10,000 leave the mean observed gain alone?
::: solution
The observed gain is computed once from the original items. Only the approximation to the conditional resampling distribution uses the additional draws.
:::
:::

::: exercise {#try-paired-7 level=3}
Score variances are 16 and 25, covariance is 12, and there are 17 independent pairs. Compare the paired mean variance with that under independence.
::: hint
Use the cross term in the variance of a difference.
:::
::: solution
The paired result is $(16+25-24)/17=1$. Ignoring covariance gives $41/17\approx2.41$. Positive covariance explains the reduction.
:::
:::

::: exercise {#try-paired-8 level=3}
A metric is the ratio of total correct tokens to total tokens across reports. How should a paired report bootstrap compute its gain?
::: hint
Distinguish the unit drawn from the metric denominator.
:::
::: solution
Draw common report indices. For each model sum correct and total counts over those indices with repetitions, compute the ratio, then subtract the two ratios. Averaging report-level ratios would give each report equal weight even when lengths differ.
:::
:::

Two training reports reach your desk. Both used the same evaluation files and the same frozen weights. One gives a loss of 1.4 nats and the other gives 2.0. Inspecting individual token predictions shows no discrepancy. The difference appeared after the predictions had been reduced to one number per worker.

In the sampling course we counted targets in an optimizer step. Here we will quantify exactly how much two weighting policies disagree, when their ranking can reverse and what an evaluation file must retain so another reader can reconstruct the intended result.

## Name the unit that receives a vote {#section-1}

::: definition Micro-average {#reduce-1}
A **micro-average** pools all scored prediction events, giving each event the same weight. For groups of sizes $n_i>0$ with mean costs $L_i$, it is $\sum_i n_iL_i/\sum_i n_i$. This estimates the mean loss of a uniformly selected scored event from the observed collection.
:::

::: definition Macro-average {#reduce-2}
A **macro-average** gives each chosen group equal weight and averages the group means. It corresponds to choosing a group uniformly and then an event uniformly inside it. The meaning depends on how groups were formed. Equal treatment of named tasks can be deliberate. Equal treatment of arbitrary memory chunks often lacks such a rationale.
:::

::: example Reconstruct the disputed numbers {#ex-reduce-1}
Group A has 32 predictions averaging one nat. Group B has eight averaging three. How can both reported losses arise?
::: solution
A contributes 32 nats and B contributes 24. Pooled loss is $56/40=1.4$. Equal-group loss is $(1+3)/2=2$. In the first statistic B receives 20% of the weight. In the second it receives 50%.
:::
:::

## Quantify the discrepancy {#section-2}

::: theorem Two-group difference {#reduce-3}
For two nonempty groups the signed difference between the mean of group means $M$ and the pooled value $P$ is the product of a size contrast and a loss contrast. The diagram calls this difference mean bias relative to the token objective.
:::

$$
M-P=\frac{(n_A-n_B)(L_B-L_A)}{2(n_A+n_B)}.
$$

::: proof
Give the two expressions a common denominator $2(n_A+n_B)$. In the numerator the coefficient of $L_A$ is $n_B-n_A$ and the coefficient of $L_B$ is its negative. Factoring leaves the displayed product. The methods agree whenever either the sizes or the losses are equal.
:::

::: example Predict the sign before calculating {#ex-reduce-2}
Leave A fixed. Change B from eight to 64 targets while keeping its mean at three. Does equal-group averaging still overstate token loss?
::: solution
Now B is both larger and harder. Equal groups give it too little influence for a per-token objective. The pooled mean is $(32+192)/96=7/3$, while the group mean stays at two. The signed difference becomes $-1/3$ nat.
:::
:::

::: widget reduce
count: 8
loss: 3
caption: Keep B’s mean at 3 and sweep its count from 8 through 32 to 64. Save the first case and check the direction of movement of the pooled bar. Set B’s mean to 1 and vary its count again. Which displayed weight keeps changing even though all four bars now agree?
:::

::: application Preserve sufficient statistics in Python
A saved result contains a sum and a count per group. Summing the columns before division makes the pooled result invariant to regrouping. Split the long group into four smaller ones and compare the two reported averages.
:::

```python
from statistics import mean
def summary(rows):
    total = sum(s for s,n in rows)
    count = sum(n for s,n in rows)
    return total/count, mean(s/n for s,n in rows if n)
first = [(32,32), (24,8)]
second = [(8,8)]*4 + [(24,8)]
p1, m1 = summary(first)
p2, m2 = summary(second)
assert p1 == p2 and m1 != m2
print((p1, m1), (p2, m2))
```

The new five groups each have eight targets. Their macro-average now agrees with the pooled mean at 1.4. The change came entirely from the bookkeeping. A distributed evaluation can combine the two columns with a sum reduction without moving individual prediction arrays.

## Check whether a decision reverses {#section-3}

::: example Choose between two models {#ex-reduce-3}
At counts 32 and eight, model X gives group means one and three. Model Y gives 1.6 and 1.6. Which appears better?
::: solution
X wins the pooled comparison with 1.4 against 1.6. Y wins the equal-group comparison with 1.6 against two. If the groups represent two services that each matter equally, macro weighting may be the intended decision. If the groups are arbitrary batch fragments, regrouping should generally preserve the result.
:::
:::

::: example Recover a missing group {#ex-reduce-4}
An audit retains the pooled count forty, total mean 1.4 and A’s count 32 and mean one. Can you reconstruct B?
::: solution
Subtract A’s count from forty to get eight. Remove A’s loss sum from the total $40(1.4)=56$, leaving 24. B’s mean is three. If stored means were rounded to one decimal place, recovered values would carry rounding uncertainty.
:::
:::

::: warning
Converting means to perplexity before pooling introduces another nonlinear transformation. For a common tokenizer and natural-log losses, pool summed negative log probabilities and counts, divide and then exponentiate. An arithmetic mean of group perplexities answers a different question.
:::

::: history Looking beyond the loss value (2019)
Müller and colleagues examined the effects of smoothing on calibration, representations and distillation. Improving one measure did not guarantee the same outcome for another. See [When Does Label Smoothing Help?](https://arxiv.org/abs/1906.02629).
:::

::: quiz
A reporting pipeline changes batch size while preserving all predictions. What statistic should be invariant if the goal is per-token loss?

- [ ] The number of batches
- [x] The pooled negative log probability per valid target
- [ ] Every batch’s individual mean
::: solution
Each scored event retains the same weight in the pooled statistic regardless of grouping.
:::
:::

::: summary
- State whether an event or group gets equal weight.
- Keep loss sums and valid counts.
- Use the signed gap to diagnose an unexpected mean.
- Test a ranking under the intended weighting.
:::

## Exercises {#exercises}

::: exercise {#try-reduce-1 level=1 check="40"}
Count the targets in the two default groups.
::: solution
Add 32 and eight to obtain forty.
:::
:::

::: exercise {#try-reduce-2 level=1 check="24"}
Group B has eight targets at three nats. Find its loss sum.
::: solution
Multiply eight by three to get 24.
:::
:::

::: exercise {#try-reduce-3 level=1 check="1/5"}
What fraction of token weight belongs to B by default?
::: solution
Eight divided by forty gives 0.2.
:::
:::

::: exercise {#try-reduce-4 level=2 check="3/5"}
What is the default signed gap $M-P$?
::: solution
Subtract 1.4 from two to obtain 0.6.
:::
:::

::: exercise {#try-reduce-5 level=2 check="32"}
At fixed B loss three, which B count makes both means agree?
::: solution
Match the count of A, which is 32.
:::
:::

::: exercise {#try-reduce-6 level=2}
Can a group with no valid labels supply a macro mean?
::: solution
Its own mean is undefined. Set a policy for excluding empty groups or reporting missing evaluation coverage and give the number affected.
:::
:::

::: exercise {#try-reduce-7 level=3}
In the model comparison, find the B weight at which X and Y tie.
::: hint
Use $w$ as the share assigned to B.
:::
::: solution
For X the mean is $(1-w)+3w=1+2w$. Equating to 1.6 gives $w=0.3$. This sits between the pooled and equal-group weights.
:::
:::

::: exercise {#try-reduce-8 level=3}
Derive the relation between pooled perplexity and group perplexities for a common tokenization.
::: solution
Let $P_i=e^{L_i}$ and $w_i=n_i/\sum_j n_j$. Then $\exp(\sum_i w_iL_i)=\prod_i P_i^{w_i}$. The pooled result is a weighted geometric mean. The identity assumes comparable event definitions.
:::
:::

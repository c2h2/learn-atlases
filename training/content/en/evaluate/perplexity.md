Two evaluation workers finish scoring the harbour reports. One handled ninety predictable targets. The other handled ten unusually difficult targets. Each returns a perplexity and a count. A dashboard weights those two perplexities by their counts, yet a single run over exactly the same predictions reports a smaller value. Both workers can be correct. The discrepancy comes from the operation performed between the workers and the dashboard.

Revisit the valid-target count in [[loss/reduce]]. Use only positions specified in the evaluation protocol. In particular, decide once whether a report's end marker counts, whether the prefix is scored and how much context each prediction can see. Changing a position's context can change the prediction even when the target text stays identical.

## Count log probabilities {#section-1}

::: definition Token negative log-likelihood {#perplexity-1}
For a scored position $i$, let $p_i$ be the conditional probability assigned to the observed next token. With natural logarithms the loss is $\ell_i=-\ln p_i$ nats. For $N>0$ scored positions, store the total $S=\sum_i\ell_i$ and count $N$. Ignored positions contribute to neither quantity.
:::

::: definition Perplexity {#perplexity-2}
The **perplexity** on those targets is $\operatorname{PPL}=\exp(S/N)$. Equivalently it is the reciprocal geometric mean of the observed-token probabilities. A predictor assigning probability $1/k$ to every observed target has perplexity $k$. That interpretation does not require every position to have exactly $k$ available choices.
:::

::: example Reconstruct two events {#ex-perplexity-1}
A model assigns probabilities $1/2$ and $1/8$ to two observed tokens. Find its perplexity and compare with averaging the two inverse probabilities.
::: solution
The product is $1/16$, so the geometric mean probability is $1/4$. Perplexity is four. The inverse probabilities are two and eight. Their arithmetic mean is five, a different statistic on the very same events.
:::
:::

## Merge workers without changing the score {#section-2}

::: theorem Pool before exponentiating {#perplexity-3}
For groups with positive counts $n_j$, mean losses $L_j$ and weights $w_j=n_j/\sum_k n_k$, pooled perplexity is the weighted geometric mean of group perplexities. Their weighted arithmetic mean is at least as large.
:::

::: proof
Group $j$ supplies $n_j L_j$ units of loss. Divide the sum of these totals by the total count. Exponentiating that weighted sum gives a product of powers. The exponential bends upwards, so its value at the weighted mean is bounded above by the weighted mean of its values. With positive weights equality requires identical group losses.
:::

$$
\begin{aligned}\exp\!\left(\sum_j w_jL_j\right)&=\prod_j\operatorname{PPL}_j^{w_j}\\[3pt] &\leq\sum_j w_j\operatorname{PPL}_j.\end{aligned}
$$

::: example Read the lab defaults {#ex-perplexity-2}
Group A has 90 targets at one nat each on average. Group B has ten at three nats each. Find both dashboard readings.
::: solution
The total is $90+30=120$ nats over 100 targets. The correct score is $e^{1.2}\approx3.3201$. Averaging the two perplexities by count gives $0.9e+0.1e^3\approx4.4550$. The excess relative to the correct score is about 34.18 percent.
:::
:::

::: widget perplexity
first: 90
second: 10
gap: 2
caption: The lab fixes A at one nat and adds the loss gap to obtain B. Double both token counts from 90 and 10 to 180 and 20. Predict which bars move. Then restore the counts and set the gap to zero. Check the excess before making the two groups equal in size with a positive gap.
:::

::: application Pool a stream in Python
The two entries hold counts and sums of negative log probabilities. Splitting the first entry into two smaller pieces should leave the score unchanged. This is a useful test for an evaluator that processes batches of different sizes.
:::

```python
import math
def pooled_ppl(groups):
    count = sum(n for n, total in groups)
    if count == 0:
        raise ValueError("no scored tokens")
    return math.exp(math.fsum(total for n, total in groups) / count)
groups = [(90, 90.0), (10, 30.0)]
score = pooled_ppl(groups)
alternative = sum(n * math.exp(total / n) for n, total in groups) / 100
print(round(score, 4), round(alternative, 4))
assert math.isclose(score, pooled_ppl([(20, 20.0), (70, 70.0), (10, 30.0)]))
assert score < alternative
```

The printout gives 3.3201 and 4.455. Replace the second total with 10 to make the group means equal. The strict comparison now ceases to be the right assertion. Use a tolerance check for equality in this control case.

## Decide what is comparable {#section-3}

::: example Overlapping windows {#ex-perplexity-3}
A long record has 120 distinct scored targets. Two windows each produce 70 losses, including twenty positions in common. Is the denominator 140?
::: solution
For an evaluation scoring each target once, mask one occurrence of each overlap and retain 120. Specify which context the retained prediction uses. Correcting the denominator alone while keeping 140 losses would inflate the mean.
:::
:::

::: example The same text under different token units {#ex-perplexity-4}
One encoding uses four scored events at mean loss one nat. Another uses eight at half a nat. Compare total loss and perplexity.
::: solution
Both totals are four nats. Per-token perplexities are $e$ and $\sqrt e$. The smaller value reflects the changed denominator in this example. A comparison on common text may use total loss per original byte if the modelling and boundary conventions support that interpretation.
:::
:::

::: warning
Save the unrounded loss totals. A rounded group perplexity cannot reconstruct the original numbers exactly. For an empty group there is no group mean. A zero probability on a scored event implies infinite log loss in this definition. Inspect the log-probability calculation before deciding whether an observed zero is numerical underflow.
:::

::: history Counting equivalent choices (1977)
A [1977 paper on speech recognition difficulty](https://pubs.aip.org/asa/jasa/article/62/S1/S63/642598/Perplexity-a-measure-of-the-difficulty-of-speech) used perplexity to describe effective choice. That distinction still matters when a large vocabulary includes many tokens that are very unlikely in a particular report.
:::

::: quiz
Which pair of quantities should every evaluation worker return for exact pooling?

- [ ] Its batch count and highest perplexity
- [x] Total negative log-likelihood and number of scored targets
- [ ] Arithmetic mean perplexity and number of files
::: solution
Loss totals and counts are additive over disjoint scored events.
:::
:::

Change the weights of whole task groups in [[evaluate/slices]].

::: summary
- Count valid prediction events.
- Accumulate negative log probabilities in a common unit.
- Exponentiate once after pooling.
- Match token and context conventions before ranking systems.
:::

## Exercises {#exercises}

::: exercise {#try-perplexity-1 level=1 check="4"}
Every observed target receives probability 0.25. Find perplexity.
::: solution
The geometric mean probability is 0.25, so its reciprocal is four.
:::
:::

::: exercise {#try-perplexity-2 level=1 check="3/2"}
Two groups supply 30 and 60 nats over 60 targets in total. Find the mean loss in nats.
::: solution
Divide $90/60=1.5$.
:::
:::

::: exercise {#try-perplexity-3 level=1 check="8"}
Mean loss is three bits per target. Find perplexity using the corresponding base.
::: solution
Use $2^3=8$ because the loss was measured in bits.
:::
:::

::: exercise {#try-perplexity-4 level=2}
Equal-sized groups have perplexities 2 and 18. Compare pooled and arithmetic results.
::: solution
The geometric mean is $\sqrt{2(18)}=6$. The arithmetic mean is ten.
:::
:::

::: exercise {#try-perplexity-5 level=2}
Three targets have mean loss two nats and seven have mean loss one. Find the pooled perplexity.
::: solution
The weighted loss is $(6+7)/10=1.3$ nats. Exponentiating gives about 3.6693.
:::
:::

::: exercise {#try-perplexity-6 level=2}
A worker returns zero valid targets and zero total loss. How should it enter a nonempty pool?
::: solution
Add zero to both totals. Avoid forming a separate mean for that worker. If every worker is empty, report the metric as undefined.
:::
:::

::: exercise {#try-perplexity-7 level=3}
Perplexities are 2 and 16, with three times as many targets in the first group. Compute the pooled score exactly.
::: hint
Express both scores as powers of two.
:::
::: solution
The weighted log loss in bits is $(3\cdot1+4)/4=7/4$. The result is $2^{7/4}\approx3.364$.
:::
:::

::: exercise {#try-perplexity-8 level=3}
A batch-size change alters the pooled score despite matching target counts. Propose a diagnostic that distinguishes arithmetic from changed predictions.
::: hint
Keep the event identifiers and their losses.
:::
::: solution
Compare the scored positions and context masks, then align individual log probabilities by identifier. If they agree, sum the saved losses once and inspect the reduction. If they differ, trace padding, context or evaluation mode before blaming the denominator.
:::
:::

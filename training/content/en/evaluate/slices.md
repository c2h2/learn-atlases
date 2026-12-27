The latest harbour model scores 72.5 percent on a new batch of questions. Its predecessor scored 60 percent last month. Break each batch into routine reports and unfamiliar routes. The new model does worse on both kinds of question. All three comparisons can be correct. We need to recover which question was being asked by the overall score.

Start with the route definition from the data, before inspecting model outputs. If a question becomes “easy” whenever a system answers correctly, the two systems define their own groups and the comparison loses its meaning. Save each example's original group identifier with the answer and evaluation result.

## Reconstruct the counts {#section-1}

::: definition Evaluation slice {#slices-1}
An **evaluation slice** is a subset defined by an attribute such as route familiarity, report length or language. Here every question belongs to exactly one of two slices, easy or difficult. We measure the proportion of correct answers in each. The lab uses rates in percentage points and fractions as mixture weights.
:::

::: definition Standardised accuracy {#slices-2}
Choose a common easy fraction $w$ between zero and one. For easy and difficult accuracies $E$ and $D$, define $A(w)=wE+(1-w)D$. Applying the same $w$ to both models gives a comparison for the same proposed task mix. The original sample counts still matter for the precision of each rate.
:::

::: example The earlier batch {#ex-slices-1}
Of 400 questions, 160 are routine with 144 correct. The remaining 240 have 96 correct. Find the two slice rates and the aggregate.
::: solution
Routine accuracy is $144/160=90\%$. Difficult accuracy is $96/240=40\%$. The easy fraction is 0.4. The combined count is 240 correct out of 400, giving 60 percent. The same result follows from $0.4(90)+0.6(40)$.
:::
:::

::: example The later batch {#ex-slices-2}
A second batch has 300 routine questions with 255 correct and 100 difficult questions with 35 correct. Which rates improved?
::: solution
The rates are 85 and 35 percent. Both fell by five percentage points. The pooled count is 290 correct out of 400, or 72.5 percent. The larger share of routine reports has more than offset both declines.
:::
:::

## Split one difference into two {#section-2}

::: theorem Composition and within-slice effects {#slices-3}
Let $a$ be the old easy fraction and $b$ the new one. Write $A$ for the previous model's accuracy function and $B$ for the new one. The raw difference equals the composition change measured with model B plus the model change measured at mix $a$.
:::

$$
\begin{aligned}B(b)-A(a)&=\big[B(b)-B(a)\big]\\[3pt] &\quad{}+\big[B(a)-A(a)\big].\end{aligned}
$$

::: proof
Add and subtract $B(a)$. Expanding the first bracket gives $(b-a)(E_B-D_B)$. The second becomes $a(E_B-E_A)+(1-a)(D_B-D_A)$. The lab fixes model A's slice rates at 90 and 40 and gives both slices of B the same change $g$. The first bracket therefore becomes $50(b-a)$ and the second is exactly $g$, all in points.
:::

::: widget slices
old: 40
newer: 75
gain: -5
caption: Set the two easy fractions to 40 and 75 percent and the within-slice change to minus five points. Predict the value of the third bar. Lower B's easy fraction to 50 percent and find where the raw gap vanishes. Keep moving it down to see which comparison remains unchanged.
:::

::: example The reversal threshold {#ex-slices-3}
How much must the easy fraction increase to hide a five-point decline under the lab model?
::: solution
Set $50(b-a)-5=0$. The required increase is $b-a=0.10$, or ten percentage points of the question mix. A larger increase makes the raw aggregate rise despite the decline. The original change of 0.35 contributes 17.5 points and leaves a raw improvement of 12.5.
:::
:::

::: application Reweight the counts in Python
Use the original correct and total counts. A third evaluation fixes the old proportions while retaining the new model's measured slice rates. This keeps the standardisation step separate from calculating each rate.
:::

```python
from math import isclose
def slice_rates(rows):
    return [100 * correct / n for correct, n in rows]
def mixture(rates, easy_share):
    return rates[0] * easy_share + rates[1] * (1 - easy_share)
old_rates = slice_rates([(144, 160), (96, 240)])
new_rates = slice_rates([(255, 300), (35, 100)])
base = mixture(old_rates, 0.4)
observed = mixture(new_rates, 0.75)
fixed = mixture(new_rates, 0.4)
print(base, observed, fixed)
assert all(new < old for new, old in zip(new_rates, old_rates))
assert observed > base and isclose(fixed - base, -5)
```

The outputs are 60, 72.5 and 55. Change both weights to a proposed future mix of 0.6. The two standardised scores become 70 and 65. In this example the within-slice change is identical in both groups, so the matched difference survives every common choice of weights.

## Select weights that answer the decision {#section-3}

::: example A different model tradeoff {#ex-slices-4}
A candidate gains ten points on routine reports and loses five on difficult ones. At what common mix does the decision reverse?
::: solution
The matched gain is $10w-5(1-w)=15w-5$. Break-even occurs at $w=1/3$. A route specialist seeing mostly difficult questions could prefer the old model while a routine desk could prefer the new one. Publish the slice rates so both can evaluate the tradeoff.
:::
:::

::: warning
A missing slice cannot be reweighted into existence. If the new sample has no difficult routes, its difficult-route rate is unknown. Even with both groups present, a change in difficulty inside a broad slice may remain. Whenever feasible score both systems on the same examples and keep the pairing for uncertainty estimates.
:::

::: history A benchmark across subjects (2020)
The MMLU paper described a collection spanning many subjects. A summary statistic over such a collection depends on the weights assigned to subjects and questions. See [Measuring Massive Multitask Language Understanding](https://arxiv.org/abs/2009.03300).
:::

::: quiz
Which operation isolates the model change for the earlier mixture?

- [ ] Use each model's own natural mixture
- [x] Apply the old weights to both sets of slice rates
- [ ] Use only the easier slice
::: solution
Holding the weights fixed removes the shift in composition between these two slices.
:::
:::

In [[evaluate/calibration]] keep the bin weights visible when measuring the accuracy of confidence claims.

::: summary
- Define slices independently of success.
- Publish counts and conditional scores.
- Compare models under a shared target mixture.
- Preserve raw scores for the populations actually sampled.
:::

## Exercises {#exercises}

::: exercise {#try-slices-1 level=1 check="65"}
Easy accuracy is 90 percent and hard accuracy 40 percent. Find accuracy in percent with equal weights.
::: solution
The mean is $(90+40)/2=65$.
:::
:::

::: exercise {#try-slices-2 level=1 check="10"}
A 50-point spread separates easy and hard rates. The easy fraction rises by 0.2. Find the composition effect in points.
::: solution
Multiply $50(0.2)=10$.
:::
:::

::: exercise {#try-slices-3 level=1 check="-3"}
A raw gain is four points and its composition term seven. Find the remaining change in points.
::: solution
Subtract $4-7=-3$.
:::
:::

::: exercise {#try-slices-4 level=2}
An evaluation has 80 easy and 120 hard questions. Find the easy fraction and the matched score for rates 85 and 35 percent.
::: solution
The fraction is $80/200=0.4$. The score is $0.4(85)+0.6(35)=55$ percent.
:::
:::

::: exercise {#try-slices-5 level=2}
Can the mixture affect accuracy when both rates are 68 percent?
::: solution
No. The common rate factors out and the weights sum to one. Every mixture gives 68 percent.
:::
:::

::: exercise {#try-slices-6 level=2}
A new model answers only routine questions. Can its score at a 50 percent routine mixture be computed from those observations?
::: solution
The difficult rate is missing. Collect difficult examples or report the routine-only result with that restriction.
:::
:::

::: exercise {#try-slices-7 level=3}
Derive the alternative decomposition using model A to price the mix change. When do the two composition terms agree?
::: hint
Add and subtract $A(b)$.
:::
::: solution
The decomposition is $[A(b)-A(a)]+[B(b)-A(b)]$. The first term is $(b-a)(E_A-D_A)$. It agrees with the other convention when weights stay fixed or both models share the same easy–hard spread.
:::
:::

::: exercise {#try-slices-8 level=3}
Routine gain is six points and difficult loss four. The future easy fraction is between 0.25 and 0.55. Is the ranking stable?
::: hint
Evaluate both ends of the interval.
:::
::: solution
Matched gain is $10w-4$. At 0.25 it is $-1.5$ points, and at 0.55 it is $+1.5$. The crossing at 0.4 lies inside the range. Report the sensitivity instead of a single winner.
:::
:::

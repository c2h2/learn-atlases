Suppose a compute grant buys sixteen times the work of a baseline experiment. A colleague proposes a model sixteen times as large, trained on the original data budget. Another proposes keeping the model and spending everything on more tokens. We need a reason to put a third candidate between these two extremes.

Work with a deliberately constructed loss surface. Its exponents make the calculation transparent. They are teaching choices. An experiment would first estimate the coefficients and test the approximation on runs excluded from fitting. Start with the prediction that both extreme proposals may leave inexpensive gains unused.

## Keep one budget fixed {#section-1}

::: definition Normalized compute {#scaling-1}
Write $x$ for model size divided by baseline model size and $y$ for training token count divided by baseline token count. Assume compute is proportional to their product with the same constant in every run. At a budget multiplier $B$, feasible allocations satisfy $xy=B$.
:::

::: example Construct three runs {#ex-scaling-1}
Take $B=16$ and a baseline with 50 million weights and 200 million tokens. What sizes correspond to $x=1,4,16$?
::: solution
The data scales are 16, 4 and 1. The candidates are 50 million weights with 3.2 billion tokens, 200 million with 800 million tokens and 800 million with 200 million tokens. Each spends the same product of the two quantities.
:::
:::

::: definition Reducible loss {#scaling-2}
Model a validation loss as a constant floor plus two positive errors. The first falls as model scale increases. The second falls as data scale increases, with strength $a>0$. Dropping the common floor leaves the function shown in the lab.
:::

$$
\begin{gathered}R(x,y)=x^{-1/2}+a\,y^{-1/2},\\[3pt] R_B(x)=\frac{1}{\sqrt{x}}+a\sqrt{\frac{x}{B}}.\end{gathered}
$$

## Find a minimum you can check by hand {#section-2}

::: theorem Balanced errors for matching exponents {#scaling-3}
For positive continuous sizes the unique minimum occurs where the two error terms are equal. The corresponding allocation is $x_*=\sqrt B/a$ and $y_*=a\sqrt B$. The error at that point is $2\sqrt a\, B^{-1/4}$.
:::

::: proof
Call the terms $u$ and $v$. Their product is $a/\sqrt B$ for every feasible choice. Since $(\sqrt u-\sqrt v)^2\ge0$, their sum is at least $2\sqrt{uv}$ with equality exactly when $u=v$. Equating the two expressions gives $ax=\sqrt B$. The first error decreases strictly and the second increases strictly along this budget, giving just one intersection.
:::

::: example Compare the extremes {#ex-scaling-2}
At $a=1$ how much error does each extreme incur relative to $x=4$?
::: solution
Both extremes give $1+1/4=1.25$. The middle gives $1/2+1/2=1$. The absolute penalty is 0.25 at either extreme. A fixed loss floor cancels in this difference, but would affect a percentage calculated from the full loss.
:::
:::

::: widget scaling
budget: 16
data: 1
ratio: 4
caption: Hold budget at sixteen and raise the data coefficient from one to two. Before moving model size, predict which way the optimum will shift. Move the chosen point to two. Increase the budget to 64. With the model still at two, the chosen data scale jumps from eight to 32. Move the chosen point onto the new green minimum. Check whether the two optimal dimensions have doubled or quadrupled.
:::

::: application Search a legal grid in Python
Suppose layer and head constraints leave only four convenient sizes. Use the continuous optimum as a lower bound on error. Evaluate every legal point rather than rounding to a convenient model name.
:::

```python
from math import sqrt
B, a = 16, 1.3
def risk(x):
    return 1/sqrt(x) + a*sqrt(x/B)
best = sqrt(B)/a
grid = [2,3,4,6]
choice = min(grid, key=risk)
assert choice == 3 and risk(choice) >= risk(best)
for x in grid:
    print(x, round(B/x,4), round(risk(x)-risk(best),6))
```

These are theoretical differences under the chosen surface. A small difference between neighboring candidates may be hard to detect against the variation of actual training runs. Keep several candidates if their ranking changes under reasonable alternative fits.

::: example Make the recommendation robust {#ex-scaling-3}
At $a=1.3$, compare the continuous optimum and the best legal choice in the code. What precision is worth reporting?
::: solution
The optimum lies near 3.077. The legal scale three gives reducible loss 1.140267, about 0.000091 above the optimum. Reporting a target near three is useful. Claiming six-decimal precision about future validation results would confuse numerical precision with evidence.
:::
:::

## Check a hidden constraint {#section-3}

::: example Limit unique data {#ex-scaling-4}
Keep $a=2$ and $B=16$ but allow only four baseline units of distinct data with no repetition. Which boundary matters?
::: solution
The unconstrained solution asks for $x=2,y=8$. With $y\le4$ and $xy=16$, the model must satisfy $x\ge4$. Beyond the original minimum the function increases, so the constrained choice is $x=4,y=4$. Repeating data would require revisiting the second term.
:::
:::

::: application Distinguish cost from time
Take two candidates requiring the same estimated floating-point work. If one sustains 60% of an available rate while the other sustains 40%, their times are in the ratio two to three. A fixed rental period now excludes some allocations on the original curve. Measure utilization at the candidate shapes before spending a fixed number of device hours.
:::

::: warning
The green point describes the unconstrained optimum. Some settings put it outside the model slider's reachable range. A hardware cap, data quality change or switch in context length can alter the feasible set or the cost model itself. Verify the actual token budget, measured compute and held-out losses for each candidate.
:::

::: history Trading parameters for data (2022)
Hoffmann and collaborators compared many training allocations and reconsidered how to split a compute budget between model size and token count. The experimental design shaped the recommendation. See [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556).
:::

::: quiz
Why do the two errors match at the optimum in this toy model?

- [ ] The model and data counts must match
- [x] The equal exponents keep their product constant under the constraint
- [ ] The fitted coefficient must equal one
::: solution
Minimizing a sum at fixed positive product makes both terms equal. The underlying dimensions can differ.
:::
:::

::: summary
- Normalize both quantities to a baseline.
- State the compute constraint.
- Check a continuous solution against discrete choices.
- Test rankings with real measurements and uncertainty.
:::

## Exercises {#exercises}

::: exercise {#try-scaling-1 level=1 check="4"}
Find $y$ at $B=16,x=4$.
::: solution
Divide sixteen by four to get four.
:::
:::

::: exercise {#try-scaling-2 level=1 check="1"}
What is the minimum reducible loss at the defaults?
::: solution
Two equal terms of one half sum to one.
:::
:::

::: exercise {#try-scaling-3 level=1 check="2"}
Find the optimal $x$ at $B=16,a=2$.
::: solution
The square root of sixteen divided by two gives two.
:::
:::

::: exercise {#try-scaling-4 level=2 check="8"}
Find the corresponding data scale.
::: solution
Divide sixteen by the model scale two to obtain eight.
:::
:::

::: exercise {#try-scaling-5 level=2 check="1/4"}
At defaults, how much excess loss occurs at $x=1$?
::: solution
Subtract one from 1.25 to obtain 0.25.
:::
:::

::: exercise {#try-scaling-6 level=2}
Does an additive loss floor change the allocation?
::: solution
It adds the same constant to every feasible candidate. All pairwise comparisons are unchanged.
:::
:::

::: exercise {#try-scaling-7 level=3}
For $R=x^{-p}+ay^{-q}$ with positive exponents, derive the interior balance condition.
::: hint
Substitute $y=B/x$ and differentiate with respect to $\log x$.
:::
::: solution
The derivative is $-p x^{-p}+q a(x/B)^q$. Setting it to zero gives $p x^{-p}=q a y^{-q}$. Now the weighted errors balance, so unequal exponents generally yield unequal raw errors.
:::
:::

::: exercise {#try-scaling-8 level=3}
Design a held-out check for a fitted allocation rule.
::: solution
Hold back a larger compute budget while fitting smaller runs. Predict the best allocation and nearby alternatives in advance. Run those candidates under comparable settings and report the measured ordering with repeat variability.
:::
:::

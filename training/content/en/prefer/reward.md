In a fresh harbour review, twenty decisive comparisons concern the same request and the same two candidate replies. Fifteen favour the short reply A and five favour the longer B. A researcher wants to assign numerical rewards to these two answers. Does a three-to-one voting ratio imply a three-point score difference, or that A deserves a score three times as large?

We will choose a probability model, estimate its one identifiable contrast and test whether that estimate is stable. For this exercise treat the votes as independent observations with the same win probability, after checking the review design. Ties and abstentions remain in the audit log outside this binary likelihood.

## Translate a score difference into odds {#section-1}

::: definition Pairwise reward model {#reward-1}
A **pairwise reward model** assigns a scalar score to each candidate for a given prompt. In the Bradley–Terry form used here, the chance of an A win is the logistic function of the gap $d=r_A-r_B$. A positive gap favours A, a negative gap favours B and equal scores imply equal chances.
:::

$$
\begin{gathered}P(A)=\sigma(d)=\frac{1}{1+e^{-d}},\\[3pt] \frac{P(A)}{1-P(A)}=e^d.\end{gathered}
$$

::: definition Additive ambiguity {#reward-2}
An **additive ambiguity** arises because adding a common constant to both rewards preserves every comparison of the pair. The lab sets B's score to an adjustable offset $b$ and A's score to $b+d$. The offset selects a convenient origin for the score scale. Pair observations alone provide no preferred origin.
:::

::: example Three ways to report the same prediction {#ex-reward-1}
Compare scores $(1.1,0)$, $(4.1,3)$ and $(-1.9,-3)$. Which predicts more A wins?
::: solution
Each gap is 1.1. The odds are $e^{1.1}$, about 3.004 to one, and the win probability is approximately 75.03% in all three cases. Even two negative scores can represent the same strong preference for A.
:::
:::

## Fit the gap by likelihood {#section-2}

Write $w$ for A's wins out of twenty and $q=w/20$. Each A win contributes $-\log\sigma(d)$ to negative log likelihood. Each B win contributes $-\log(1-\sigma(d))$. Divide their sum by twenty. Natural logarithms give a mean loss measured in nats.

$$
\begin{aligned}L(d)&=-q\log\sigma(d)\\[3pt] &\quad{}-(1-q)\log(1-\sigma(d))\\[3pt] &=\log(1+e^d)-qd.\end{aligned}
$$

::: theorem Best finite score gap {#reward-3}
If both candidates have at least one win, the unique finite minimiser is $d^*=\log(q/(1-q))$. Unanimous votes give no finite minimiser of this unregularised loss.
:::

::: proof
Differentiate the final expression. The first derivative is $\sigma(d)-q$ and the second is $\sigma(d)(1-\sigma(d))$, positive for every finite gap. Setting the first derivative to zero equates predicted and observed fractions. Solve the odds equation for $d$. At $q=1$ the derivative stays negative at every finite gap. At $q=0$ it stays positive. Either endpoint pushes the best attainable value out toward infinity in the appropriate direction.
:::

::: widget reward
wins: 15
difference: 1.1
offset: 0
caption: Select 15 A wins and a Score gap of 1.1. Compare the chosen point with the green minimum near 1.0986. Move Common offset between −5 and +5 while checking both scores and the probability. Then set wins to 20. Predict why the green finite optimum disappears even though the curve is still drawn.
:::

::: example Reconstruct the clerk's result {#ex-reward-2}
At fifteen wins, compute the best gap and compare its loss with the equal-score baseline.
::: solution
The observed odds are $15/5=3$, so $d^*=\log3\approx1.098612$. The mean loss there is about 0.56234 nats. At zero gap the loss is $\log2\approx0.69315$. The improvement describes fit on these votes. Predictive performance requires another set of comparisons.
:::
:::

::: example A unanimous panel {#ex-reward-3}
Twenty votes favour A. A fitting routine returns the largest gap on its permitted grid, five. Is five the measured optimum?
::: solution
The derivative at five is still negative, about −0.00669. A larger permitted gap would reduce loss further. Five is a constrained boundary choice. Report the constraint and consider an explicitly regularised estimate or additional data if a finite score is required.
:::
:::

::: application Verify the minimum in Python
Compare the closed-form result with a grid search. Evaluate the softplus term using a numerically stable expression that avoids exponentiating a large positive gap. Test the symmetry obtained by swapping the candidate labels.
:::

```python
import math
def pair_loss(d, q):
    return max(d, 0) + math.log1p(math.exp(-abs(d))) - q*d
q = 15/20
best = math.log(q/(1-q))
grid = [i/100 for i in range(-500, 501)]
near = min(grid, key=lambda x: pair_loss(x, q))
print(best, near, pair_loss(best, q), pair_loss(0, q))
assert abs(near - best) < 0.01
assert math.isclose(pair_loss(best, q), pair_loss(-best, 1-q))
assert pair_loss(6, 1) < pair_loss(5, 1)
```

The grid returns 1.10. It cannot express the exact optimum, but its local resolution explains the small discrepancy. The last assertion checks the unanimous case outside the lab's plotted range. Do not apply the finite log-odds formula at either endpoint.

## Decide what the fit can support {#section-3}

::: example Two isolated groups of candidates {#ex-reward-4}
A and B are compared for one prompt, while C and D are compared for another. No judgement connects the two groups. Can their fitted scores rank A against C?
::: solution
An arbitrary constant can be added to the first group without changing either likelihood. This could move A above or below C. Any cross-group ranking would need additional assumptions or connecting evidence. A shared model may impose structure that the observed comparisons alone do not establish.
:::
:::

::: warning
A correct likelihood fit cannot repair a biased review procedure. Inspect display order, answer length and task mix. Multiple ratings of one prompt may share a reviewer or source. Keep related comparisons together in evaluation and report uncertainty at the appropriate grouping level.
:::

::: history Comparing alternative summaries (2020)
Stiennon and collaborators trained a preference model from comparisons of summaries, then used it in a separate optimisation step. The source of each judgment matters for interpreting the score. See [Learning to summarize from human feedback](https://arxiv.org/abs/2009.01325).
:::

::: quiz
What changes when both scores increase by four?

- [ ] The predicted A probability
- [ ] The gap
- [x] Only the absolute scores among these choices
::: solution
The common constant cancels in the subtraction that defines the gap.
:::
:::

::: summary
- Fit the score difference using decisive outcomes.
- Convert odds to a gap with the natural logarithm.
- Recognise unanimous-vote boundary cases.
- Document the arbitrary reward origin.
:::

## Exercises {#exercises}

::: exercise {#try-reward-1 level=1 check="3/4"}
What observed fraction is fifteen wins out of twenty?
::: solution
Divide fifteen by twenty for 0.75.
:::
:::

::: exercise {#try-reward-2 level=1 check="3"}
What are the A-to-B win odds for fifteen wins and five losses?
::: solution
The ratio is $15/5=3$.
:::
:::

::: exercise {#try-reward-3 level=1 check="1/2"}
What win probability does zero gap predict?
::: solution
The logistic function at zero gives one half.
:::
:::

::: exercise {#try-reward-4 level=2 check="-1/4"}
For fifteen wins, find the derivative at zero gap.
::: solution
Compute $0.5-0.75=-0.25$.
:::
:::

::: exercise {#try-reward-5 level=2 check="0"}
At ten wins, what is the best finite gap?
::: solution
Equal odds give $\log1=0$.
:::
:::

::: exercise {#try-reward-6 level=2}
If B's offset is −2 and the gap is 1.1, what are both scores?
::: solution
A scores −0.9 and B scores −2. A remains the more probable winner.
:::
:::

::: exercise {#try-reward-7 level=3}
Replace fifteen A wins by five while reversing the candidate labels. How do the optimal gap and loss change?
::: hint
Invert the odds.
:::
::: solution
The new odds are one third, giving $-\log3$. The loss is unchanged because both outcomes and predicted probabilities have exchanged roles.
:::
:::

::: exercise {#try-reward-8 level=3}
Add a penalty $\lambda d^2/2$ with $\lambda>0$ to a unanimous A fit. Why is the new optimum finite?
::: solution
The derivative becomes $\sigma(d)-1+\lambda d$. It is negative at zero and positive for sufficiently large positive $d$. Its derivative is strictly positive, so there is exactly one finite root. Its value depends on the chosen penalty.
:::
:::

Two teachers agree that the correct harbour label is A. One assigns the remaining probability mostly to B because those two posts serve similar routes. The other spreads the remaining mass equally between B and C. A dataset that saves only the winning label erases that difference. How could a smaller reader learn from it, and when would the extra advice be harmful?

In this exercise A, B and C are synthetic alternatives for one prediction. The recorded answer is A. Hold the student logits fixed at $(0,1,-1)$ while changing the teacher logits $(m,0,-1)$ through the margin control. Both models use exactly the same class order.

## Recover the information behind the winner {#section-1}

::: definition Soft target {#distil-1}
A **soft target** is a probability distribution over alternatives supplied by a teacher. The student learns by reducing a discrepancy between its own probabilities and those targets. A hard label places unit mass on a single class. Both supervision sources can contribute to the same training step.
:::

::: definition Temperature {#distil-2}
Given logits $z$ and positive **temperature** $T$, divide each logit by $T$ before applying softmax. The odds of class $i$ against class $j$ become $\exp((z_i-z_j)/T)$. Raising temperature moves unequal odds toward one while preserving their order. Use the same temperature for teacher and student on the soft branch.
:::

::: example A runner-up becomes visible {#ex-distil-1}
With teacher margin four, compare the odds of A to B at temperatures one and two. What happens to the winner?
::: solution
At one the odds are $e^4$, about 54.6 to one. At two they become $e^2$, about 7.39 to one. A still wins. The full three-class probability of A falls from about 97.56% to 82.14%, leaving the alternatives more visible.
:::
:::

## Differentiate the blended objective {#section-2}

Write $q_T$ for the fixed teacher distribution, $p_T$ for the student distribution and $y$ for the one-hot answer. Let $a$ be the soft loss weight as a fraction. With cross-entropy $H(q,p)=-\sum_i q_i\log p_i$, this lab uses a hard term at temperature one and a scaled soft term.

$$
L=(1-a)H(y,p_1)+aT^2 H(q_T,p_T).
$$

::: theorem Gradient with respect to a student logit {#distil-3}
Treating the teacher targets as constants, the derivative with respect to an unscaled student logit $z_i$ is
:::

$$
\begin{aligned}\frac{\partial L}{\partial z_i}&=(1-a)(p_{1,i}-y_i)\\[3pt] &\quad{}+aT(p_{T,i}-q_{T,i}).\end{aligned}
$$

::: proof
Expand the logarithm of each student probability as $z_j/T-\log\sum_k e^{z_k/T}$. The linear term in the soft cross-entropy contributes $-q_{T,i}/T$. The normaliser contributes $p_{T,i}/T$ because teacher probabilities sum to one. Multiplying by $T^2$ leaves a factor $T$. The same derivation at temperature one gives the hard term. Summing the gradient entries gives zero because each distribution sums to one.
:::

::: widget distil
temperature: 2
margin: 4
mix: 75
caption: Set Temperature to 2, Teacher margin to 4 and Soft loss weight to 75%. Predict a negative derivative for A. Lower the weight to zero and vary Temperature. The displayed softened distributions still change, but the derivative should remain fixed. Restore 75% and try margin zero to inspect the teacher's tie.
:::

::: example Compute one derivative {#ex-distil-2}
At the starting controls, approximate the contribution of each term to the first gradient entry.
::: solution
The student's A probabilities are about 0.24473 at one and 0.30720 at two. The teacher gives about 0.82141 at two. The hard contribution is $0.25(0.24473-1)$, about −0.18882. The soft contribution is $1.5(0.30720-0.82141)$, about −0.77132. Their sum is close to −0.96014.
:::
:::

::: example Interpret the sign {#ex-distil-3}
If the three logits themselves were independent parameters, which way would a gradient descent step move A?
::: solution
The step subtracts the gradient, so a negative entry raises A. For learning rate 0.1 the initial change would be about +0.096. In a network the logits share parameters, and actual changes also depend on derivatives through earlier layers.
:::
:::

::: application Check the derivative in Python
Compute the objective twice with a small positive and negative perturbation to the first student logit. Use the original teacher probabilities for both evaluations. This independent numerical check can reveal a missing factor of temperature.
:::

```python
import math
def soft(z, t):
    values = [math.exp((v - max(z))/t) for v in z]
    return [v / sum(values) for v in values]
t, a = 2.0, 0.75
q = soft([4, 0, -1], t)
def loss(x):
    z = [x, 1, -1]
    soft_ce = -sum(w*math.log(p) for w, p in zip(q, soft(z, t)))
    return a*t*t*soft_ce - (1-a)*math.log(soft(z, 1)[0])
z = [0, 1, -1]
g = a*t*(soft(z, t)[0] - q[0]) + (1-a)*(soft(z, 1)[0] - 1)
eps = 1e-5
finite = (loss(eps) - loss(-eps)) / (2*eps)
print(q, g, finite)
assert math.isclose(g, finite, abs_tol=1e-8)
```

Compare the two printed derivatives. Then remove one factor of `t` from the loss expression only and repeat. The disagreement identifies a mismatch between the formula and the implemented objective. The factor $T^2$ is a modelling choice that helps compensate for smaller soft-target gradients at high temperatures.

## Ask whether the teacher is worth following {#section-3}

::: example A teacher that confuses two posts {#ex-distil-4}
At margin zero the teacher treats A and B equally while the verified label is A. How should the team evaluate a larger soft weight?
::: solution
Keep a hard-label baseline. Compare several weights on independent cases where the two posts are easily confused, reporting both accuracy and log loss. A teacher may carry useful structure for other routes while blurring this particular distinction. Inspect that slice before choosing an overall setting.
:::
:::

::: warning
Align the class identities and the input prefix before comparing distributions. If two tokenisers split words differently, corresponding positions or vocabulary indices may represent different events. The three aligned classes here avoid that extra mapping problem. A softer distribution alone gives no guarantee of better calibration.
:::

::: history A teacher distribution (2015)
Hinton, Vinyals and Dean described distilling a network by training a smaller model on softened outputs. A temperature changes how visible the less likely alternatives are. See [Distilling the Knowledge in a Neural Network](https://arxiv.org/abs/1503.02531).
:::

::: quiz
With soft weight zero, what can changing temperature affect in this diagram?

- [ ] The hard-label gradient
- [x] The displayed softened probabilities
- [ ] The recorded hard class
::: solution
The soft branch is still drawn, but its coefficient in the objective is zero.
:::
:::

::: summary
- Keep teacher and student classes aligned.
- Apply a common temperature to soft probabilities.
- Differentiate the stated loss including its scale.
- Compare against a hard-label baseline on independent data.
:::

## Exercises {#exercises}

::: exercise {#try-distil-1 level=1 check="25"}
Soft weight is 75%. What percentage goes to the hard term before temperature scaling?
::: solution
Subtract 75 from 100 for 25.
:::
:::

::: exercise {#try-distil-2 level=1 check="4"}
At temperature two, what is $T^2$?
::: solution
Squaring two gives four.
:::
:::

::: exercise {#try-distil-3 level=1 check="1"}
At zero teacher margin, what are the teacher odds of A against B?
::: solution
Both logits are zero, so the odds are one.
:::
:::

::: exercise {#try-distil-4 level=2 check="3/2"}
Find $aT$ when $a=0.75,T=2$.
::: solution
Multiply 0.75 by two for 1.5.
:::
:::

::: exercise {#try-distil-5 level=2 check="0"}
What is the sum of all three unrounded gradient entries?
::: solution
Each probability difference sums to zero, so their weighted sum does too.
:::
:::

::: exercise {#try-distil-6 level=2}
Does raising a positive temperature swap the teacher's top two logits?
::: solution
No. Division by a positive number and exponentiation preserve their ordering. Existing ties remain ties.
:::
:::

::: exercise {#try-distil-7 level=3}
Replace soft cross-entropy by $D_{\rm KL}(q_T\Vert p_T)$. Does the student gradient change with fixed teacher and temperature?
::: hint
Expand the logarithm of the ratio.
:::
::: solution
The KL term equals cross-entropy minus teacher entropy. The latter is constant with respect to student logits, so the student gradient is unchanged at the same weight and scale.
:::
:::

::: exercise {#try-distil-8 level=3}
Teacher and student agree exactly at temperature two. Must the blended gradient vanish?
::: solution
Their soft difference vanishes. If the hard weight is positive and the student does not put unit mass on A at temperature one, a hard gradient remains. Agreement alone is insufficient.
:::
:::

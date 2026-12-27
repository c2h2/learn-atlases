A reviewer sees a negative gradient on the correct word’s score and worries that the optimizer will make the word less likely. Another reviewer insists that a correct word’s gradient must always be negative. Both statements deserve a calculation. The direction of the update depends on the sign used by the optimizer, and the correct word’s desired probability depends on the target distribution.

Consider one supervised position with three possible labels A, B and C. The recorded answer is A. The lab sets A’s score with a slider and holds the other logits at one and zero. A second slider decides how much of the target mass is shared uniformly among all three candidates.

## Define the distribution to learn {#section-1}

::: definition Hard and softened labels {#backward-1}
The **hard target** $e_t$ puts probability one on the recorded class. Uniform **label smoothing** with strength $\alpha$ replaces it by $y=(1-\alpha)e_t+\alpha\mathbf{1}/V$ for vocabulary size $V$. In this convention the original target receives part of the uniform component as well.
:::

::: example Count the mass {#ex-backward-1}
At strength 0.30 for three classes, does A receive 0.70?
::: solution
It retains 0.70 from the original target and receives another $0.30/3=0.10$ from the uniform distribution. The result is $(0.80,0.10,0.10)$. A rule spreading the same 0.30 only over incorrect labels would produce a different objective.
:::
:::

::: definition Logit gradient {#backward-2}
The component $\partial L/\partial z_j$ measures the local change of loss when only logit $j$ increases. Direct gradient descent on the logits would subtract a positive learning rate times this derivative. A network usually updates underlying weights, so multiple logits can move together.
:::

## Differentiate the normalized log probability {#section-2}

::: theorem Prediction minus target {#backward-3}
When $y$ is a fixed probability distribution and $p$ is the softmax of $z$, the derivative of one position’s cross-entropy with respect to each score is the predicted mass minus the assigned mass. The components sum to zero.
:::

$$
\begin{gathered}L=\ln\sum_i e^{z_i}-\sum_i y_i z_i,\\[3pt] \frac{\partial L}{\partial z_j}=p_j-y_j.\end{gathered}
$$

::: proof
Expand $-\sum_i y_i\ln p_i$. The log normalizer appears with coefficient $\sum_i y_i=1$. Differentiating that logarithm contributes $e^{z_j}/\sum_i e^{z_i}=p_j$. The linear target term contributes $-y_j$. Summing over $j$ gives one minus one. This also confirms that nudging all scores equally has zero directional derivative.
:::

::: example Read the default gradient {#ex-backward-2}
At logits $(1,1,0)$ and smoothing 0.10, compare the two equal scores.
::: solution
Both A and B get probability about 0.422319. Their targets are approximately 0.933333 and 0.033333. The gradients are about $-0.511015$ and $0.388985$. The equal scores receive opposite corrections because the target masses differ.
:::
:::

::: widget backward
score: 1
smoothing: 0.1
caption: Fix smoothing at 0.10. Raise A’s score from 1 to 6. Watch for the sign change when its probability overtakes its softened target. Save that case and set smoothing to zero. Which gradients change sign although the predicted probabilities have stayed fixed?
:::

::: example A positive derivative for the recorded answer {#ex-backward-3}
For scores $(6,1,0)$ the model puts about 0.990867 on A. What happens for the two targets?
::: solution
With no smoothing the derivative is about $-0.009133$. With smoothing 0.10 it is about $+0.057534$. B and C also change sign because each receives less than its softened target. Direct descent now narrows the excessive gap.
:::
:::

::: application Check a descent step in Python
Compute the loss and gradient from the same normalized scores. Move the free logits a short distance opposite the gradient. Verify both the zero sum and a decrease of the intended cost for this example.
:::

```python
import numpy as np
def cross(z, alpha):
    y = (1-alpha)*np.array([1.,0.,0.])+alpha/3
    shifted = z-z.max()
    logp = shifted-np.log(np.exp(shifted).sum())
    return -float(y @ logp), np.exp(logp)-y
z = np.array([6.,1.,0.])
for alpha in (0., 0.1):
    old, grad = cross(z, alpha)
    new, _ = cross(z-0.1*grad, alpha)
    assert abs(grad.sum()) < 1e-12 and new < old
    print(alpha, grad.round(5).tolist(), round(old-new, 7))
```

The two loss improvements are measured against different target distributions. They cannot be used to rank the models. Compare candidate models with the same evaluation labels and scoring rule, then separately inspect prediction confidence and calibration.

## Follow the signal to the weights {#section-3}

::: example Backpropagate a linear output {#ex-backward-4}
An output row has $z_j=w_j^\top h$ and logit derivative 0.2. The hidden state is $(3,-1)$. What direct gradient reaches the row?
::: solution
By the chain rule the gradient is $0.2h=(0.6,-0.2)$. The hidden state also receives $0.2w_j$ from that row, plus the contributions from every other candidate. A shared row may receive additional signals from input lookups.
:::
:::

::: application Locate an accidental second division
Two examples predict the same probability vector $(0.6,0.4)$ with different hard targets. The first targets A and the second B. Their gradients with respect to a shared pair of output biases are $(-0.4,0.4)$ and $(0.6,-0.6)$. Under a mean loss the bias gradient should be $(0.1,-0.1)$. Seeing $(0.05,-0.05)$ is a reason to inspect both the loss reduction and the accumulation loop. Either value pair passes a zero-sum test.
:::

::: warning
A zero gradient sum is a useful invariant with limited diagnostic power. Permuting the labels or reversing every gradient sign can preserve the sum. Check a known component and a finite difference as independent evidence. For a masked mean loss, remember the mask and global denominator.
:::

::: history Distributing the target mass (2015)
The Inception study by Szegedy and collaborators described label smoothing for a classifier. A softened target changes the gradient even on a nearly certain prediction. See [Rethinking the Inception Architecture for Computer Vision](https://arxiv.org/abs/1512.00567).
:::

::: quiz
If a predicted mass is lower than its fixed target mass, what is the sign of its cross-entropy logit derivative?

- [x] Negative
- [ ] Positive
- [ ] Always zero
::: solution
Subtracting a larger target from the smaller prediction gives a negative derivative.
:::
:::

::: summary
- Specify the smoothing convention.
- Differentiate the log normalizer once.
- Use the sign together with the update rule.
- Verify more than the zero-sum invariant.
:::

## Exercises {#exercises}

::: exercise {#try-backward-1 level=1 check="4/5"}
At strength 0.30 and three choices, find A’s target mass.
::: solution
Add 0.70 and 0.10 for 0.80.
:::
:::

::: exercise {#try-backward-2 level=1 check="1/10"}
In that example, what target mass goes to B?
::: solution
The uniform contribution gives $0.30/3=0.10$.
:::
:::

::: exercise {#try-backward-3 level=1 check="0"}
What is the exact sum of the three derivatives?
::: solution
Prediction and target both sum to one, so the difference sums to zero.
:::
:::

::: exercise {#try-backward-4 level=2 check="-1/5"}
With prediction 0.6 and target 0.8, find the logit derivative.
::: solution
Subtract 0.8 from 0.6 to obtain $-0.2$.
:::
:::

::: exercise {#try-backward-5 level=2 check="3/5"}
Find the first coordinate of the weight gradient for logit derivative 0.2 and first hidden coordinate three.
::: solution
The chain rule gives $0.2\times3=0.6$.
:::
:::

::: exercise {#try-backward-6 level=2}
Can a hard correct label have a positive logit derivative in this loss?
::: solution
No. Its target is one and its predicted probability is at most one. The difference is nonpositive.
:::
:::

::: exercise {#try-backward-7 level=3}
Extend the derivative to nonnegative target weights whose sum is $s$ instead of one.
::: hint
Start by expanding the log normalizer coefficient.
:::
::: solution
Its coefficient becomes $s$, so the derivative is $sp_j-y_j$. The components still sum to zero. Dividing the loss by positive $s$ rescales them accordingly.
:::
:::

::: exercise {#try-backward-8 level=3}
Suppose every softened target is positive. Construct logits giving zero gradient for that distribution.
::: solution
Choose $z_i=\ln y_i$ plus any common constant. The normalized exponentials then equal $y_i$, so every derivative vanishes. This construction needs finite positive masses for all classes.
:::
:::

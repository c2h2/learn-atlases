A student adds a thousand to every output score in a working decoder. The winner stays the same, yet a direct implementation of the loss suddenly produces an invalid number. Subtracting a thousand instead makes every exponential vanish on an ordinary binary64 calculation. Neither operation has altered the information carried by the relative scores.

The problem lies in intermediate arithmetic. We will derive a formula whose largest exponential is exactly one, then go one step further so that even an extremely unlikely target can have a usable finite loss when its probability rounds to zero.

## From a categorical prediction to one cost {#section-1}

::: definition Categorical cross-entropy {#logsum-1}
For a probability distribution $p$ over a vocabulary and a target distribution $y$, **cross-entropy** is $-\sum_i y_i\ln p_i$. With a single known label $t$ all the target mass lies at $t$. The cost reduces to $-\ln p_t$ nats. This quantity depends on how much probability the correct label receives, even when its rank is unchanged.
:::

::: definition Log partition function {#logsum-2}
For finite scores $z_i$, write $A(z)=\ln\sum_i e^{z_i}$. This **log partition function** supplies the normalizing constant in log space. The target log probability is $z_t-A(z)$. Every candidate influences the loss through the same normalizer.
:::

::: example Evaluate a modest example {#ex-logsum-1}
The scores for A, B and C are 2, 1 and 0 with A correct. What loss should be used as a reference?
::: solution
The exponential sum is approximately 11.1073. A receives about 0.665241 probability. Its negative log is 0.407606 nats. The fact that A won the ranking does not drive the loss to zero.
:::
:::

::: example Compare a tie {#ex-logsum-2}
Change A to 1 with the others fixed. How much probability remains on A?
::: solution
A and B tie. The third option still has positive mass, so each winner receives $e/(2e+1)\approx0.422319$. The loss rises to about 0.861995 nats. Assigning one half to each winner would discard the third candidate.
:::
:::

## Move the origin before exponentiation {#section-2}

::: theorem Stable hard-label loss {#logsum-3}
For $m=\max_i z_i$, compute the loss directly from score differences. Every exponential in the sum lies between zero and one, including at least one term equal to one. Assuming a nonempty finite input and representable differences, the normalizer stays away from division by zero.
:::

$$
L=(m-z_t)+\ln\sum_i e^{z_i-m}.
$$

::: proof
Factor $e^m$ from the unshifted sum and take its logarithm symbolically. The factor becomes the additive $m$ term and never needs to be computed numerically. Combine $m$ with the target score before adding the smaller logarithmic correction. A common score shift cancels from both differences in the formula.
:::

::: widget logsum
score: 2
other: 1
offset: 0
caption: Keep the target at 2 and the rival at 1. Compare common shifts 0, 1000 and −1000. Check all three bars as well as the loss and direct sum readouts. Leave the shift high, set the target to −6 and the rival to 6. Estimate the new loss from their gap before reading it.
:::

::: example Separate the margin and the correction {#ex-logsum-3}
What is the loss for scores $(-6,6,0)$ with the first label correct?
::: solution
The maximum exceeds the target by twelve. The correction is $\ln(1+e^{-6}+e^{-12})$, about 0.002482. The full loss is about 12.002482. Even when one candidate dominates, the remaining scores make a small positive contribution.
:::
:::

::: application Keep the target in log space in Python
Compute the maximum first. Subtract it from every score and keep the target margin outside the logarithm. The last example deliberately makes the target probability too small to represent directly on a typical double-precision machine.
:::

```python
from math import exp, log, fsum, isclose
def loss(scores, target=0):
    m = max(scores)
    z = fsum(exp(x-m) for x in scores)
    return (m-scores[target])+log(z)
for shift in (0, 1000, -1000):
    scores = [2+shift, 1+shift, shift]
    assert isclose(loss(scores), loss([2,1,0]))
    print(shift, round(loss(scores), 6))
assert loss([-1000, 0]) == 1000.0
print(loss([-1000, 0]))
```

The last result rounds to one thousand nats. Reconstructing the target probability first would produce zero on this machine, and taking its logarithm would fail. The direct log expression retains the important term even when the tiny correction disappears.

## Inspect the input contract {#section-3}

::: example Detect accidental double normalization {#ex-logsum-4}
A classifier has already returned probabilities $[0.9,0.1]$. A loss expecting logits receives these two numbers as scores. How does its answer differ for label zero?
::: solution
The intended loss is $-\ln0.9\approx0.1054$. Treating the probabilities as logits produces a second softmax with a score gap of 0.8 and loss $\ln(1+e^{-0.8})\approx0.3711$. Verify whether a function expects scores or log probabilities.
:::
:::

::: application Reassemble a vocabulary split across two devices
The target has score 9. One device stores scores 10 and 9. Another stores 8 and 8. A row maximum of 10 on the first device and 8 on the second gives local shifted sums $1+e^{-1}$ and $2$. Before combining them, express both relative to 10. The global shifted sum is $1+e^{-1}+2e^{-2}$. The target loss is one plus its logarithm. Adding the local sums directly would make the lower pair as important as two top scores.
:::

::: warning
Subtracting a maximum cannot restore score differences lost when the inputs were rounded earlier. All-masked rows and nonfinite logits also need explicit handling. The diagram’s common shifts are small enough to preserve its quarter-step control values exactly in binary arithmetic.
:::

::: history From a mathematical cost to an interface
The reference for [CrossEntropyLoss](https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html) describes the connection between unnormalized inputs and a log-softmax followed by negative log likelihood. Check its separate treatment of class indices and probability targets before comparing reductions.
:::

::: quiz
After subtracting the maximum of a finite nonempty row, what is the largest exponential?

- [ ] Zero
- [x] One
- [ ] The number of classes
::: solution
At least one shifted score equals zero and its exponential is one.
:::
:::

::: summary
- Keep scores distinct from probabilities.
- Use the maximum as a common origin.
- Compute target loss in log space.
- Test common shifts and extreme margins.
:::

## Exercises {#exercises}

::: exercise {#try-logsum-1 level=1 check="0"}
What is the maximum shifted score after subtracting the largest entry?
::: solution
A maximum minus itself is zero.
:::
:::

::: exercise {#try-logsum-2 level=1 check="1"}
What is the exponential of that shifted maximum?
::: solution
The exponential of zero equals one.
:::
:::

::: exercise {#try-logsum-3 level=1 check="12"}
Find the target margin $m-z_t$ for $(-6,6,0)$ and target index zero.
::: solution
The difference is $6-(-6)=12$.
:::
:::

::: exercise {#try-logsum-4 level=2 check="3"}
Three equal logits are shifted by their maximum. What is the sum of their exponentials?
::: solution
Three unit terms add to three.
:::
:::

::: exercise {#try-logsum-5 level=2}
What loss results from a uniform prediction over four choices?
::: solution
The target receives probability one quarter, so its loss is $\ln 4$ nats, about 1.3863.
:::
:::

::: exercise {#try-logsum-6 level=2}
Why does the correction in the stable formula never become negative in exact arithmetic?
::: solution
The sum contains at least one unit term and all other terms are positive. Its logarithm is therefore nonnegative.
:::
:::

::: exercise {#try-logsum-7 level=3}
Bound the loss using only the margin and vocabulary size $V$.
::: hint
Bound the shifted sum above and below.
:::
::: solution
The sum lies between one and $V$. Thus $m-z_t\le L\le m-z_t+\ln V$. Both bounds help detect an incorrect denominator.
:::
:::

::: exercise {#try-logsum-8 level=3}
Why might adding a huge constant change a numerical result despite mathematical invariance?
::: solution
At sufficiently large magnitudes the spacing between representable numbers can exceed the original score differences. Distinct input scores then round to the same number before subtraction. Inspect the stored logits directly.
:::
:::

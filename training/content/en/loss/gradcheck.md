A handwritten backward pass returns a gradient of −0.269. A colleague changes the weight by a tiny amount, recomputes the loss and obtains a numerical derivative of zero. The first instinct is to debug the backward pass. Before doing that, inspect the two floating-point losses the colleague actually subtracted.

A numerical derivative is itself an experiment with a resolution limit. Choose a smooth function with a known answer, run the test across a range of perturbations, and only then transfer the procedure to a network whose derivatives are hard to inspect by hand.

## Build an independent reference {#section-1}

::: definition Central difference {#gradcheck-1}
The **central difference** at parameter $w$ uses two function evaluations at equal positive distance $h$ on either side. Divide their difference by the total separation $2h$. The quantity estimates the local slope without invoking the code used to propagate gradients.
:::

$$
D_h=\frac{L(w+h)-L(w-h)}{2h}.
$$

::: example Derive the answer for a positive label {#ex-gradcheck-1}
Use the binary loss $L(w)=\ln(1+e^{-w})$. What derivative should the lab find at $w=1$?
::: solution
The chain rule gives $-e^{-w}/(1+e^{-w})=-1/(1+e^w)$. At one its value is approximately $-0.2689414214$. Increasing the logit slightly makes the positive target more probable and the loss smaller.
:::
:::

::: example Try a coarse step {#ex-gradcheck-2}
At $w=1$ and $h=1$, the two losses are about 0.126928 and 0.693147. How accurate is their slope?
::: solution
Their difference divided by two gives approximately $-0.283110$. Its absolute error is about 0.014168. The calculation measures a slope across a wide interval of a curved function, so even exact arithmetic would leave a discrepancy.
:::
:::

## Find the useful range of step sizes {#section-2}

::: theorem Second-order truncation {#gradcheck-2}
For a sufficiently smooth scalar loss, the central difference in exact arithmetic has leading error proportional to $h^2$ when the third derivative is nonzero. In a region dominated by this term, dividing $h$ by ten reduces the error by about a factor of a hundred.
:::

$$
D_h=L'(w)+\frac{h^2}{6}L'''(w)+O(h^4).
$$

::: proof
Expand the smooth loss about $w$ through fourth order with bounded fifth derivative nearby. The constant, quadratic and fourth-order terms match on both sides and cancel in the subtraction. The linear and cubic terms double. Dividing by $2h$ gives the derivative and the stated correction, leaving an order-four remainder.
:::

::: definition Cancellation and roundoff {#gradcheck-3}
When $h$ is very small the two losses may share nearly all their significant digits. Errors of size $\eta$ in each evaluation can contribute up to $\eta/h$ to the slope. Even the perturbed weights themselves may round back to the starting point. This limits the accuracy achievable by shrinking the step.
:::

::: widget gradcheck
weight: 1
power: 5
caption: At weight 1 compare powers 0, 2, 4, 5, 10 and 16. A power of 5 means $h=10^{-5}$. Locate a region of small error, then change the weight and see if the lowest point moves. The plotted logarithm uses a floor of $10^{-16}$ for display. Read the unlogged error separately.
:::

::: application Audit a random direction in Python
For a parameter vector use a unit direction $v$ and perturb all coordinates together. Compare the central difference with $\nabla L^\top v$. The example uses a fixed seed, a two-coordinate feature vector and the same binary loss as the diagram applied to a linear score.
:::

```python
import numpy as np
w, x = np.array([1., 0.5]), np.array([2., -2.])
def objective(u):
    return np.logaddexp(0., -(u @ x))
v = np.random.default_rng(17).normal(size=w.shape)
v /= np.linalg.norm(v)
expected = (-x/(1+np.exp(w @ x))) @ v
for h in (1., 1e-2, 1e-5, 1e-10, 1e-16):
    estimate = (objective(w+h*v)-objective(w-h*v))/(2*h)
    if h == 1e-5:
        assert np.isclose(estimate, expected, rtol=1e-7, atol=1e-9)
    print(h, round(float(estimate), 9), "%.2e" % abs(estimate-expected))
```

A direction combines many derivatives in two forward evaluations. An error perpendicular to this particular direction could escape detection. Repeat with independently drawn directions and include a few single coordinates, especially for sparse tables and reused parameters.

## Turn a failed check into evidence {#section-3}

::: example Interpret a tolerance {#ex-gradcheck-3}
An analytic derivative is near zero. The numerical result differs by $2\times10^{-10}$. Why might a relative-only check be misleading?
::: solution
Dividing by a near-zero reference can magnify a tiny discrepancy. A mixed criterion compares the absolute difference to an absolute allowance plus a relative allowance times the reference magnitude. State the permitted scales and inspect large components as well.
:::
:::

::: example Estimate the workshop test cost {#ex-gradcheck-4}
The Harbour unit test checks twelve learned arrays. For each it probes one coordinate and three random directions. How many extra forward evaluations does this require?
::: solution
There are 48 probes and two evaluations each, for 96 additional forward passes on the same four reports. The analytic backward pass is shared across probes. Every parameter array is restored after its perturbation.
:::
:::

::: application Perturb a tied weight once
A forward pass reads the same scalar weight through two routes. Its tiny test loss is $L(a,b)=a^2+3b$ with $a=b=w$. At $w=2$ the correct derivative is seven. A checker that copies the parameters and perturbs only the first copy reports four, even if the backward pass is correct. Perturb the shared storage or pass the same shifted variable to both arguments. Keep a separate test for each individual route as a way to localise an error.
:::

::: warning
Freeze the batch, stochastic masks, running statistics and model state. Avoid nondifferentiable corners unless testing the convention for them explicitly. A successful derivative check establishes agreement with the programmed loss on the tested cases. It cannot validate a wrong target alignment shared by both paths.
:::

::: history An automatic differentiation survey (2015)
Baydin and colleagues circulated a survey of how programs can be differentiated. It distinguishes derivatives propagated through intermediate values from estimates based on perturbing inputs. See [Automatic Differentiation in Machine Learning](https://arxiv.org/abs/1502.05767).
:::

::: quiz
When the step becomes extremely small, which effect can dominate?

- [ ] A larger interval of curvature
- [x] Loss of significant digits when two close values are subtracted
- [ ] A change in vocabulary size
::: solution
Small evaluation errors are amplified by division by a tiny step.
:::
:::

::: summary
- Start with a known derivative.
- Sweep the perturbation scale.
- Compare directional derivatives and selected coordinates.
- Hold the function and data fixed across probes.
:::

## Exercises {#exercises}

::: exercise {#try-gradcheck-1 level=1 check="2"}
How many forward loss evaluations make one central difference?
::: solution
Evaluate once at each of two offsets.
:::
:::

::: exercise {#try-gradcheck-2 level=1 check="1/100000"}
What step corresponds to power five?
::: solution
The step is $10^{-5}=0.00001$.
:::
:::

::: exercise {#try-gradcheck-3 level=1 check="-1/2"}
Find the analytic derivative of the lab loss at zero.
::: solution
Use $-1/(1+e^0)=-0.5$.
:::
:::

::: exercise {#try-gradcheck-4 level=2 check="100"}
By what factor should the leading truncation error shrink when the step shrinks tenfold?
::: solution
Square the step ratio to get a factor of a hundred.
:::
:::

::: exercise {#try-gradcheck-5 level=2 check="96"}
Twelve arrays are each probed in four directions using central differences. Count extra evaluations.
::: solution
Multiply twelve by four by two to get 96.
:::
:::

::: exercise {#try-gradcheck-6 level=2}
Why restore the exact saved array before moving to a new direction?
::: solution
The analytic gradient refers to the original parameter point. Accumulated perturbations would move the numeric experiment to another point.
:::
:::

::: exercise {#try-gradcheck-7 level=3}
For $L(w)=w^3$, compute the central difference exactly.
::: hint
Expand both cubes before dividing.
:::
::: solution
The numerator is $6w^2h+2h^3$, so the slope is $3w^2+h^2$. The difference from the true derivative is exactly $h^2$.
:::
:::

::: exercise {#try-gradcheck-8 level=3}
A stochastic network fails every probe differently. What should you do before changing its derivative formulas?
::: solution
Run two unperturbed forwards and compare their losses. Restore the same random state and masks for both perturbations, freeze running updates and increase arithmetic precision. Then inspect the sweep again.
:::
:::

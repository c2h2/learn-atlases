On a narrow valley floor, moving straight down the current slope can send you across the valley at every step. The path zigzags. Sometimes it settles quickly, sometimes it alternates without progress, and sometimes the distance from the floor grows. A trace with changing signs alone cannot tell these cases apart.

We can solve one small training problem exactly. Start at $(x_0,y_0)=(1,1)$ and minimize a quadratic with curvature one in the horizontal direction and $k>1$ in the vertical direction. The minimum is at the origin. There is no sampling noise, momentum or adaptive scaling.

$$
\begin{gathered}F(x,y)=\tfrac12(x^2+ky^2),\\[3pt] \nabla F=(x,ky).\end{gathered}
$$

## One update, two responses {#section-1}

::: definition Gradient descent {#descent-1}
A **gradient descent** step subtracts $\eta\nabla F$ from the current parameter vector. Both components use the gradient evaluated at the same starting point. The positive learning rate $\eta$ scales the displacement. Here the same rate acts on two different slopes.
:::

::: definition Coordinate multiplier {#descent-2}
For this quadratic, the new horizontal coordinate equals $(1-\eta)x$ and the new vertical coordinate equals $(1-k\eta)y$. A **multiplier** describes the fraction of a coordinate retained after each step, including its sign. Applying the same rule repeatedly gives powers of these numbers.
:::

$$
\begin{gathered}x_t=(1-\eta)^t x_0,\\[3pt] y_t=(1-k\eta)^t y_0.\end{gathered}
$$

::: example Cross the valley once {#ex-descent-1}
Use $k=8$ and $\eta=0.14$. Where is the first point and how much loss remains?
::: solution
The initial gradient is $(1,8)$. Subtract $(0.14,1.12)$ to obtain $(0.86,-0.12)$. The objective falls from 4.5 to $(0.86^2+8(0.12)^2)/2=0.4274$. A change of sign has accompanied a substantial decrease.
:::
:::

::: example Remove one direction in a single step {#ex-descent-2}
For $k=8$, which exact mathematical rate sends every vertical coordinate straight to zero?
::: solution
Set $1-8\eta=0$ and obtain $\eta=0.125$. The horizontal multiplier is still 0.875. This rate falls between two settings of the lab’s hundredth-step slider. Use the Python calculation below to test it exactly.
:::
:::

## Identify the stability boundary {#section-2}

::: theorem Convergence for every starting point {#descent-3}
For $k>1$, fixed-step gradient descent on this quadratic converges to the minimum from every initial point exactly when $0<\eta<2/k$. At the upper endpoint the steep component alternates with unchanged magnitude whenever it starts nonzero.
:::

::: proof
A geometric sequence tends to zero for every initial value if the multiplier’s absolute value is strictly below one. Horizontally this requires $0<\eta<2$. Vertically it requires $0<k\eta<2$. Their intersection gives the stated range. Choosing a starting point along one failed direction proves why each condition is necessary.
:::

::: widget descent
rate: 0.14
curvature: 8
steps: 10
caption: Keep curvature 8. Compare rates 0.14, 0.25 and 0.26 at ten steps. Follow the steep multiplier and the final objective together. The vertical axis expands during divergence, so judge the numerical growth using the readouts. Reduce the number of steps to one to recover the initial crossing.
:::

::: application Validate the path in Python
Apply explicit gradient subtraction ten times and compare both coordinates with their closed forms. The objective reveals whether the remaining error is in the fast or slow coordinate. Include the exact zeroing step and the stability endpoint as distinct tests.
:::

```python
from math import isclose
def descend(rate, k=8, steps=10):
    x, y = 1., 1.
    for _ in range(steps):
        x, y = x-rate*x, y-rate*k*y
    assert isclose(x, (1-rate)**steps, abs_tol=1e-12)
    assert isclose(y, (1-k*rate)**steps, abs_tol=1e-12)
    return round(x, 7), round(y, 7), round((x*x+k*y*y)/2, 7)
for r in (0.125, 0.14, 0.20, 0.25, 0.26):
    print(r, descend(r))
```

At rate 0.14 the vertical error is already tiny after ten steps, while the horizontal coordinate remains near 0.2213. A slow tail can occur on a perfectly smooth, noise-free problem simply because the two directions respond at different rates.

## Choose what to optimize {#section-3}

::: example Compare two stable rates {#ex-descent-3}
Which of 0.14 and 0.20 gives the lower objective after one step and after ten steps?
::: solution
At one step 0.14 wins, with 0.4274 against 1.76. After ten steps 0.20 wins, with about 0.00591 against 0.02449. The larger step leaves more steep-direction error early but reduces the slow component more quickly.
:::
:::

::: example Minimize the worst contraction {#ex-descent-4}
For $k=8$ what rate balances the absolute coordinate multipliers?
::: solution
In the region where the vertical multiplier is negative and the horizontal positive, solve $1-\eta=8\eta-1$. This gives $\eta=2/9$ and equal magnitudes $7/9$. Moving either way increases the larger magnitude. This criterion targets the worst direction over initial states.
:::
:::

::: application Read a noisy coordinate
Suppose the steep gradient estimate is $ky_t+\xi_t$ where the noise has mean zero, variance $\sigma^2$ and is independent of the current iterate. Then $y_{t+1}=(1-k\eta)y_t-\eta\xi_t$. Squaring and averaging eliminates the cross term and adds $\eta^2\sigma^2$ to the next expected squared coordinate. Even a stable multiplier can leave a nonzero average squared error. At $k=8$ and $\eta=1/8$ the deterministic component disappears in one step, but the noise contributes $\sigma^2/64$ on each new step. This is one reason to examine dispersion alongside a mean learning curve.
:::

::: warning
The bound belongs to this fixed quadratic and this update rule. A real training run changes local curvature and uses estimated gradients. Momentum and adaptive preconditioning introduce additional state. Use this surface to test an implementation and interpret oscillation, then measure the actual optimizer on its own objective.
:::

::: history Studying an unstable update
The gradient analysis in [On the difficulty of training Recurrent Neural Networks](https://arxiv.org/abs/1211.5063) addresses recurrent networks with different dynamics. It provides a useful comparison between growth caused by a repeated multiplier and a practical intervention that bounds gradient length.
:::

::: quiz
At $k=8$ which steep multiplier gives alternating convergence?

- [ ] $1.2$
- [ ] $-1$
- [x] $-0.6$
::: solution
A negative multiplier changes sign each time. Its magnitude must be strictly below one to contract.
:::
:::

::: summary
- Derive coordinate multipliers.
- Separate sign reversal from growing amplitude.
- Test both sides of the stability boundary.
- State the horizon or worst-case criterion used to compare rates.
:::

## Exercises {#exercises}

::: exercise {#try-descent-1 level=1 check="9/2"}
Find the initial objective at $(1,1)$ with curvature eight.
::: solution
Half of one plus eight is 4.5.
:::
:::

::: exercise {#try-descent-2 level=1 check="1/4"}
Give the upper stability boundary at $k=8$.
::: solution
Divide two by eight to get 0.25.
:::
:::

::: exercise {#try-descent-3 level=1 check="-3/25"}
Compute the steep multiplier at rate 0.14 and curvature eight.
::: solution
Subtract 1.12 from one to get $-0.12$.
:::
:::

::: exercise {#try-descent-4 level=2 check="1/8"}
Which rate zeros the steep coordinate when $k=8$?
::: solution
The reciprocal of eight is 0.125.
:::
:::

::: exercise {#try-descent-5 level=2 check="9/25"}
At rate 0.20 and $k=8$, find the vertical coordinate after two steps from one.
::: solution
The multiplier is $-0.6$, so its square is 0.36.
:::
:::

::: exercise {#try-descent-6 level=2}
Can a step above the general limit still converge from a special point?
::: solution
Yes. Starting with zero steep component keeps it zero in exact arithmetic. If the horizontal multiplier contracts, that special trajectory converges.
:::
:::

::: exercise {#try-descent-7 level=3}
Derive the general rate minimizing the worst absolute multiplier for this two-coordinate problem.
::: hint
Balance the decreasing positive multiplier and increasing magnitude of the negative one.
:::
::: solution
The equation $1-\eta=k\eta-1$ yields $2/(1+k)$. Below this rate the horizontal magnitude sets a lower bound. Above it the steep magnitude does.
:::
:::

::: exercise {#try-descent-8 level=3}
Why can final objective values alone conceal repeated crossings?
::: solution
The objective squares each coordinate and discards sign. Record at least one signed component, or consecutive parameter differences, together with loss to distinguish oscillation from one-sided motion.
:::
:::

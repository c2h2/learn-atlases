Two scalar parameters start at one. Neither receives a gradient from the current prediction task. A developer expects both to shrink by the same amount under the configured decay coefficient. At the next checkpoint one is noticeably larger. To investigate, locate the shrinkage operation relative to the optimizer’s adaptive division.

The lab deliberately uses a fixed positive divisor $s$ for one coordinate and holds the task gradient at zero. It compares an unscaled decay term with a penalty gradient passed through that divisor. This simplified model isolates the ordering of two operations before historical estimates enter the calculation.

## Write two update rules {#section-1}

::: definition Coupled quadratic penalty {#decay-1}
Add $\lambda w^2/2$ to the task objective. Its derivative $\lambda w$ joins the task gradient $g$ before any optimizer transformation. With a fixed divisor and learning rate $\eta$ the resulting step is $w'=w-\eta(g+\lambda w)/s$. The penalty’s effective strength now depends on $s$.
:::

::: definition Decoupled weight decay {#decay-2}
With **decoupled decay** the parameter is directly multiplied by $1-\eta\lambda$ and the transformed task update is subtracted separately. In the fixed-divisor model the result is $w'=(1-\eta\lambda)w-\eta g/s$. The decay remains tied to the learning rate under this convention.
:::

::: example When plain descent agrees {#ex-decay-1}
Choose $w=2$, $g=3$, $\eta=0.01$, $\lambda=0.1$ and $s=1$. Check both rules.
::: solution
The penalty route subtracts $0.01(3+0.2)=0.032$, leaving 1.968. Direct shrinkage first produces $2(0.999)=1.998$, then subtracts 0.03 to obtain the same result. The coincidence depends on how the gradient is transformed.
:::
:::

::: example Change only the divisor {#ex-decay-2}
Repeat the same calculation with $s=2$. Which term now differs?
::: solution
Both task updates subtract 0.015. The coupled penalty additionally subtracts 0.001, leaving 1.984. Direct shrinkage subtracts 0.002 regardless of $s$, leaving 1.983. The small difference can compound over many updates.
:::
:::

## Isolate pure shrinkage {#section-2}

::: theorem Multiplicative retention {#decay-3}
With no task contribution, constant positive divisor and constant rates, the retained fractions after $t$ steps are powers of the respective one-step multipliers. The lab restricts the controls so both multipliers lie between zero and one inclusive.
:::

$$
\begin{gathered}w_t^{\mathrm{direct}}=(1-\eta\lambda)^t w_0,\\[3pt] w_t^{\mathrm{penalty}}=(1-\eta\lambda/s)^t w_0.\end{gathered}
$$

::: proof
Set $g=0$ in each update and factor out the current weight. The multiplier is the same on every step. Substitute the previous expression repeatedly until the starting weight remains. When rates vary over time, replace the power by a product over individual steps.
:::

::: widget decay
rate: 0.02
lambda: 0.1
scale: 2
caption: At rate 0.02 and decay 0.1, begin with divisor 2. Save the readings, then compare divisors 1, 0.25 and 4. Predict where the orange curve will cross from above to below the blue curve as the divisor changes. Finally set decay to zero.
:::

::: example Compound the defaults {#ex-decay-3}
Starting at one, what remains after a hundred steps at the default settings?
::: solution
The direct multiplier is 0.998, so the remaining weight is $0.998^{100}\approx0.818567$. The coupled rule with divisor two uses 0.999 and leaves about 0.904792. Changing the divisor to one quarter leaves the direct value fixed while the scaled penalty leaves about 0.447886.
:::
:::

::: application Compare changing rates in Python
Construct a flat schedule and a second schedule with the same sum of learning rates. Multiply out the individual factors. The zero task gradient makes the source of any difference easy to identify.
:::

```python
from math import prod, isclose
def retained(rates, decay, divisor=1):
    return prod(1-r*decay/divisor for r in rates)
flat = [0.02]*100
split = [0.03]*50 + [0.01]*50
assert isclose(sum(flat), sum(split))
assert isclose(retained(flat, 0.1), 0.998**100)
for rates in (flat, split):
    print([round(retained(rates, 0.1, s), 8) for s in (1, 2, 0.25)])
```

The total learning rate is an approximate guide to shrinkage when every product $\eta_t\lambda$ is small. Taking logs gives $\sum_t\ln(1-\eta_t\lambda)$, whose first-order approximation is $-\lambda\sum_t\eta_t$. The true products in the two printed rows differ slightly.

## Transfer the test to an adaptive optimizer {#section-3}

::: example A history-dependent difference {#ex-decay-4}
Two parameters have the same current value and zero current task gradient. Their old Adam first moments are different. Should a full optimizer reproduce the blue line for both?
::: solution
An old signed moment can still produce a task update even if the new observation is zero. To isolate pure decay, initialize the historical task contributions to zero and verify the implementation processes an explicit zero gradient. A missing gradient can follow a different code path.
:::
:::

::: application Keep shrinkage fixed when the update count changes
A run applies a direct multiplier of 0.999 at every update. Doubling the targets per update halves the update count over an unchanged corpus pass. For a zero data gradient, replace the multiplier by $0.999^2=0.998001$ to retain the same total shrinkage. With learning rate 0.01 the new coefficient is 0.1999. The equality is exact for this isolated effect. Gradients averaged over different batches can still change the trajectory.
:::

::: warning
In a full adaptive optimizer, adding a penalty gradient can also change both moving moments and the future divisor. The orange curve keeps the divisor fixed. It illustrates one effect of coupling and cannot predict an entire Adam trajectory. Record which parameter groups receive decay and how the coefficient is defined.
:::

::: history Separating weight shrinkage (2017)
The work on decoupled weight decay showed why an L2 penalty and direct shrinkage can have different effects in adaptive optimisers. See [Decoupled Weight Decay Regularization](https://arxiv.org/abs/1711.05101).
:::

::: quiz
Which change leaves pure direct shrinkage unchanged in this lab?

- [ ] Doubling the decay coefficient
- [ ] Changing the number of updates
- [x] Changing only the adaptive divisor
::: solution
The direct multiplier contains the learning rate and decay coefficient and has no divisor term.
:::
:::

::: summary
- Place the penalty relative to the adaptive transform.
- Compute the one-step multipliers.
- Compound the actual rates over time.
- Clear historical contributions when testing pure decay.
:::

## Exercises {#exercises}

::: exercise {#try-decay-1 level=1 check="499/500"}
At rate 0.02 and decay 0.1, find the direct multiplier.
::: solution
Subtract 0.002 from one for 0.998.
:::
:::

::: exercise {#try-decay-2 level=1 check="999/1000"}
At divisor two find the corresponding scaled penalty multiplier.
::: solution
Subtract 0.001 from one to get 0.999.
:::
:::

::: exercise {#try-decay-3 level=1 check="1"}
At zero decay and no task contribution, what is the retained fraction after a hundred steps?
::: solution
Every multiplier is one, giving one overall.
:::
:::

::: exercise {#try-decay-4 level=2 check="1/5"}
What penalty derivative comes from $w=2$ and $\lambda=0.1$?
::: solution
The derivative is $\lambda w=0.2$.
:::
:::

::: exercise {#try-decay-5 level=2 check="1983/1000"}
With $w=2,g=3,\eta=0.01,\lambda=0.1,s=2$ find the direct update’s new weight.
::: solution
Shrink to 1.998 then subtract 0.015, leaving 1.983.
:::
:::

::: exercise {#try-decay-6 level=2}
What happens to a negative parameter under pure decay with a multiplier between zero and one?
::: solution
It stays negative and its magnitude decreases. Its numerical value increases toward zero.
:::
:::

::: exercise {#try-decay-7 level=3}
Find a constant decay coefficient retaining fraction $r$ after $T$ steps at fixed positive rate $\eta$, where $0<r<1$.
::: hint
Take the positive $T$th root of the desired retention.
:::
::: solution
Solve $1-\eta\lambda=r^{1/T}$ to obtain $\lambda=(1-r^{1/T})/\eta$. Check the multiplier is positive and the optimizer uses the same convention.
:::
:::

::: exercise {#try-decay-8 level=3}
Can a single scaled-penalty coefficient reproduce one direct coefficient on two coordinates with different divisors?
::: solution
Matching a nonzero direct coefficient $\lambda$ requires a penalty coefficient $s_i\lambda$ for each coordinate. Unequal positive divisors give unequal required coefficients, so a single one cannot generally match both.
:::
:::

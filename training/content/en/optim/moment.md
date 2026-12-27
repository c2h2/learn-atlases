A gradient is positive for six updates and suddenly becomes negative on update seven. A plain descent step changes direction immediately. An Adam update can continue in the original direction. Before treating that as a bug, open the optimizer state and inspect the running estimates that actually set the step.

Work on a single parameter with both moving estimates initially zero. In the diagram each early gradient is one. Beginning with the selected turn, each gradient is the negative of the new magnitude. We will focus on the normalized direction before multiplying by a learning rate.

## Store two different histories {#section-1}

::: definition First moment estimate {#moment-1}
The running quantity $m_t$ is an exponentially weighted sum of signed gradients. With decay $\beta_1$ between zero inclusive and one exclusive, the current gradient has coefficient $1-\beta_1$. Each previous contribution is multiplied by $\beta_1$ again on every subsequent update.
:::

::: definition Uncentered second moment {#moment-2}
The quantity $v_t$ accumulates squared gradients using its own decay $\beta_2$. Squaring removes sign. This **second moment** can remain large even if the signed average is close to zero. Computing a variance would also require accounting for the mean.
:::

$$
\begin{gathered}m_t=\beta_1m_{t-1}+(1-\beta_1)g_t,\\[3pt] v_t=\beta_2v_{t-1}+(1-\beta_2)g_t^2.\end{gathered}
$$

::: example Start from zero {#ex-moment-1}
Take $\beta_1=0.9$, $\beta_2=0.99$ and a first gradient of one. What does the optimizer store and what is the corrected value of each estimate?
::: solution
The stored values are $m_1=0.1$ and $v_1=0.01$. Dividing each by its own first-step correction factor gives $\hat m_1=1$ and $\hat v_1=1$. The stored and displayed numbers can therefore differ.
:::
:::

## Remove the initial missing weight {#section-2}

::: theorem Normalized exponential weights {#moment-3}
For a constant decay $\beta$ and zero initial accumulator, the observed coefficients after $t$ updates sum to $1-\beta^t$. Dividing by this factor makes the corrected average reproduce a constant input exactly in real arithmetic.
:::

$$
\hat m_t=\frac{m_t}{1-\beta_1^t},\qquad \hat v_t=\frac{v_t}{1-\beta_2^t}.
$$

::: proof
Unroll the recurrence. From newest to oldest the coefficients are $(1-\beta)$ times $1,\beta,\ldots,\beta^{t-1}$. Their geometric sum is $1-\beta^t$. When every input equals the same constant the accumulator equals that constant times the sum. The same proof applies to squared inputs, using the second decay.
:::

::: example Reconstruct the turn {#ex-moment-2}
The first six gradients are one and the seventh is negative two. With the default decays what is the sign of $\hat m_7$?
::: solution
The stored first moment after six steps is $1-0.9^6=0.468559$. After the reversal it is $0.9(0.468559)-0.2=0.2217031$. Divide by $1-0.9^7$ to obtain about $+0.42496$. The old positive contributions still dominate.
:::
:::

::: widget moment
beta: 0.9
turn: 7
amplitude: 2
caption: Keep the turn at 7 and the new magnitude at 2. Compare first decays 0.90 and 0. Watch the orange gradient and the blue corrected moment at the green marker. Which readout stays unchanged? Restore 0.90 and trace where the blue curve first crosses below zero.
:::

::: example Turn the moments into a parameter step {#ex-moment-3}
At the reversal the corrected second moment is about 1.44160. How far does a weight move at rate 0.01, neglecting epsilon and decay?
::: solution
The ratio is $0.42496/\sqrt{1.44160}\approx0.35394$. Subtract about 0.0035394 from the old weight. The instantaneous gradient alone would have suggested increasing the parameter. The update reflects both histories.
:::
:::

::: application Replay the reversal in Python
Store the raw moments, compute temporary corrected quantities using the one-based update count and print a narrow interval around the turn. The example reproduces the diagram’s ratio without an epsilon because its second moment remains strictly positive.
:::

```python
from math import sqrt, isclose
m = v = 0.
for t in range(1, 17):
    g = 1. if t < 7 else -2.
    m = 0.9*m+0.1*g
    v = 0.99*v+0.01*g*g
    u, z = m/(1-0.9**t), v/(1-0.99**t)
    if t < 7:
        assert isclose(u, 1) and isclose(z, 1)
    if 6 <= t <= 9:
        print(t, g, round(u, 6), round(z, 6), round(u/sqrt(z), 6))
```

On update eight the first moment is just negative. Its small magnitude makes it easy to mistake a rounded value for zero. Preserve enough digits in the diagnostic log to tell when the sign actually changes.

## Restore optimizer state faithfully {#section-3}

::: example Restart with the wrong clock {#ex-moment-4}
A programmer restores the first six steps of $m$ and $v$ but sets the next correction count to one. What happens at the turn?
::: solution
The new raw moment is still 0.2217031, but dividing by $1-0.9$ yields 2.217031. The correctly continued estimate is about 0.42496. Saving moments without their clock can silently change the next step even when weights match exactly.
:::
:::

::: application Recover a missing history from a trace
Consider a constant gradient of one, zero initial state and first-moment coefficient 0.9. After ten updates the stored moment is $1-0.9^{10}$, about 0.6513. The corrected first moment is exactly one. On update eleven a run with a missing first-moment buffer but a preserved counter will report only $0.1/(1-0.9^{11})$, about 0.146. Logging the corrected statistic alongside the raw buffer distinguishes this restart fault from an abrupt change in the data.
:::

::: warning
The lab fixes $\beta_2=0.99$. The CPU project uses 0.98 for its second decay and adds a positive epsilon to the square-root denominator. Record both decays, the exact epsilon placement, the update counter and whether weight decay is applied separately before comparing implementations.
:::

::: history Estimating two moments (2014)
Kingma and Ba introduced Adam in a preprint. It combines moving estimates of the gradient and squared gradient with a correction for starting those estimates at zero. See [Adam](https://arxiv.org/abs/1412.6980).
:::

::: quiz
Changing only the first decay while replaying the same gradients affects which stored quantity directly?

- [x] The signed first moment
- [ ] The squared-gradient moment
- [ ] The actual sequence of supplied gradients
::: solution
The second recurrence uses only its own decay and the fixed gradient inputs. In live optimization later gradients may also change as the parameters move.
:::
:::

::: summary
- Preserve raw moments and the update clock.
- Apply a different correction to each moment.
- Read the ratio before applying the descent sign.
- Test a reversal as well as a constant gradient.
:::

## Exercises {#exercises}

::: exercise {#try-moment-1 level=1 check="1/10"}
At decay 0.9 and first gradient one, find $m_1$ from zero.
::: solution
The new observation receives weight 0.1.
:::
:::

::: exercise {#try-moment-2 level=1 check="1/100"}
With second decay 0.99, what raw second moment follows the same first gradient?
::: solution
One squared times 0.01 gives 0.01.
:::
:::

::: exercise {#try-moment-3 level=1 check="1"}
Find the corrected first moment after six constant unit gradients.
::: solution
The correction removes the missing initial mass and returns one.
:::
:::

::: exercise {#try-moment-4 level=2 check="4"}
What squared-gradient observation enters the second moment at the default reversal?
::: solution
The new gradient is negative two, whose square is four.
:::
:::

::: exercise {#try-moment-5 level=2 check="-2"}
At first decay zero, find the corrected first moment when the supplied gradient is negative two.
::: solution
The newest observation has unit weight and no history remains, giving negative two.
:::
:::

::: exercise {#try-moment-6 level=2}
Why does a large second moment alone reveal no preferred direction?
::: solution
Squaring gives identical observations for $g$ and $-g$. Direction comes from signed information in the first moment.
:::
:::

::: exercise {#try-moment-7 level=3}
Derive the new negative gradient magnitude needed for an immediate sign reversal at step seven under the default first decay.
::: hint
Write the new gradient as $-a$ and solve for $m_7<0$.
:::
::: solution
The inequality is $0.9(0.468559)-0.1a<0$, requiring $a>4.217031$. The diagram’s maximum of four therefore cannot reverse this moment immediately in that setting.
:::
:::

::: exercise {#try-moment-8 level=3}
If all historical gradients are multiplied by the same positive constant, what happens to the ratio without epsilon?
::: solution
The first moment scales by that constant and the second by its square. The square root restores the same positive scale, which cancels. A nonzero denominator epsilon breaks exact invariance near zero.
:::
:::

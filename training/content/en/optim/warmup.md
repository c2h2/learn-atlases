A run stops after update 35. One log records a learning-rate fraction of 0.83925, another records 0.82705 at the same checkpoint. Both values can be right. One describes the update just applied. The other describes the rate prepared for the next update. Without a clock convention a restart can repeat a rate or silently skip one.

We will specify one complete schedule with a linear rise, a cosine decline and a nonzero final fraction. Then we will test its endpoints and stitch together an interrupted run. The diagram uses one hundred updates so that every rate can be inspected without rounding the step number.

## Choose the clock before the formula {#section-1}

::: definition Completed update count {#warmup-1}
Our **update counter** $t$ counts successful parameter updates. Initially $t=0$. Update number $j$ uses the rate $\eta_j$. After it succeeds the counter becomes $j$. Accumulating another microbatch without updating parameters does not advance this clock.
:::

::: definition Warmup and floor {#warmup-2}
A **warmup** of $W$ updates increases the fraction from the pre-run reference zero to one at update $W$. The remaining segment moves to a **floor fraction** $a$ of the peak rate by update $T$. Here $0<W<T$ and $0\le a\le1$. Use $T=100$ for the figure.
:::

$$
\begin{gathered}u(t)=\frac{t-W}{T-W},\\[3pt] g(t)=a+\frac{1-a}{2}\big[1+\cos(\pi u(t))\big],\\[3pt] f(t)=\begin{cases}t/W&0\le t\le W,\\g(t)&W<t\le T.\end{cases}\end{gathered}
$$

::: example Read the first update {#ex-warmup-1}
Use a peak rate of 0.002 and ten warmup updates. Is the first parameter change multiplied by zero?
::: solution
The pre-run reference $f(0)=0$ is a plotted boundary. The first actual update uses $f(1)=0.1$, hence a rate of 0.0002. The tenth uses 0.002. A zero-based loop over batches must translate its index to this one-based convention.
:::
:::

::: example Locate the middle of the decline {#ex-warmup-2}
Warmup ends at ten and the floor is ten percent. At what update is the cosine segment halfway along its own horizontal axis, and what fraction is used?
::: solution
The decline spans ninety intervals. Forty-five intervals after ten gives update 55. The cosine is zero at phase $\pi/2$, so the fraction is $0.1+0.9/2=0.55$. The entire run’s halfway mark would be fifty.
:::
:::

## Verify the shape {#section-2}

::: theorem Endpoint and monotonicity checks {#warmup-3}
The two formulas agree at the join when evaluated there, and the cosine segment stays between the floor and the peak while decreasing or remaining constant. At $T$ the final fraction is exactly $a$ in real arithmetic.
:::

::: proof
At the join the normalized time is zero, giving cosine one and fraction one, the same value as $W/W$. At the end the phase reaches $\pi$, giving cosine negative one. Between those points the cosine decreases and its multiplier is nonnegative. These three facts are enough to test an implementation without plotting it.
:::

::: widget warmup
warm: 10
floor: 10
step: 35
caption: Use warmup 10, final fraction 10% and update 35. Contrast the rate fraction with the next fraction. Visit 0, 10, 55 and 100. At the end explain why the next readout is blank. Change warmup to 20 without moving the endpoint and find the new cosine midpoint.
:::

::: application Reassemble a schedule in Python
Print the rate used on a few named updates. Simulate a restart by storing the completed count and concatenating the rates consumed before the interruption with the remaining ones. Check the entire ordered sequence against an uninterrupted reference.
:::

```python
from math import cos, pi, isclose
def fraction(t, warm=10, floor=0.1, end=100):
    assert 0 <= t <= end and 0 < warm < end
    if t <= warm:
        return t/warm
    return floor+(1-floor)*(1+cos(pi*(t-warm)/(end-warm)))/2
def run(done, stop):
    return [fraction(i) for i in range(done+1, stop+1)]
assert run(0,35)+run(35,100) == run(0,100)
assert isclose(fraction(55), 0.55)
for i in (1,10,35,36,55,100):
    print(i, round(fraction(i), 6), round(0.002*fraction(i), 8))
```

A correct rate sequence is one requirement for exact replay. The same batches, weights, moments and stochastic state must also reach each update. The workshop keeps the rate constant so that a different experiment can isolate state restoration without a moving schedule.

## Audit a scheduling decision {#section-3}

::: example Resume from the recorded count {#ex-warmup-3}
A checkpoint stores 35 completed updates at the default schedule. Which fraction should be used first after restoring it?
::: solution
The value just used was $f(35)\approx0.839254$. Compute $f(36)\approx0.827048$ for the next update. If the optimizer has already stored the prepared rate, confirm it before incrementing any counters again.
:::
:::

::: example Extend the horizon {#ex-warmup-4}
A team changes the intended end from update 100 to 190 at the old midpoint of the cosine. What changes if it simply reevaluates the formula at 55?
::: solution
With the new end the elapsed fraction of the decline is $45/180=0.25$. The rate fraction would jump from 0.55 to about 0.8682. A continuation that should stay continuous needs a newly specified segment anchored to the current rate.
:::
:::

::: warning
The idealized schedule uses successful updates as time. Some experiments instead use processed tokens or attempted batches. A skipped optimizer step, an incomplete final accumulation or a changed data-parallel count can make these clocks disagree. Save the selected unit with the scheduler state and record the rate actually applied.
:::

::: history Cosine schedules and restarts (2016)
Loshchilov and Hutter described a stochastic gradient method with warm restarts. A single cosine segment is also useful for studying endpoint conventions. See [SGDR](https://arxiv.org/abs/1608.03983).
:::

::: quiz
Which information is sufficient to reconstruct the next rate for this stateless formula?

- [ ] Only the last loss
- [ ] Only the number of examples in a microbatch
- [x] The completed count and all fixed schedule parameters, including the peak
::: solution
The formula evaluates the next index from the count and uses the stored shape and scale.
:::
:::

::: summary
- Write a clock convention.
- Check the warmup join and both ends.
- Distinguish the last used rate from the next prepared one.
- Replay the full sequence across a restart.
:::

## Exercises {#exercises}

::: exercise {#try-warmup-1 level=1 check="1/10"}
With ten warmup updates what fraction does update one use?
::: solution
One divided by ten is 0.1.
:::
:::

::: exercise {#try-warmup-2 level=1 check="10"}
At which update does the default schedule first reach the peak?
::: solution
The linear segment reaches one at update ten.
:::
:::

::: exercise {#try-warmup-3 level=1 check="55"}
What is the midpoint update of a cosine segment from ten to a hundred?
::: solution
Average the endpoints to obtain 55.
:::
:::

::: exercise {#try-warmup-4 level=2 check="11/20"}
At the cosine midpoint and floor 0.10, find the fraction.
::: solution
Average one and 0.10 to get 0.55.
:::
:::

::: exercise {#try-warmup-5 level=2 check="1/5000"}
Find the final rate for peak 0.002 and floor ten percent.
::: solution
Multiply by 0.1 for 0.0002.
:::
:::

::: exercise {#try-warmup-6 level=2}
Why avoid setting the warmup duration equal to the total duration in this formula?
::: solution
The cosine segment would have no interval and its normalized time would divide by zero. Specify a separate pure warmup rule if that is intended.
:::
:::

::: exercise {#try-warmup-7 level=3}
An update combines four microbatches. After processing 140 full microbatches with no skipped updates, which rate should be applied next?
::: hint
Count completed parameter changes.
:::
::: solution
Thirty-five updates have finished. Accumulate the next four microbatches and apply $f(36)$ times the peak, about 0.82705 of peak under the default schedule.
:::
:::

::: exercise {#try-warmup-8 level=3}
Show that two fractions at symmetric times in the cosine segment sum to $1+a$.
::: solution
At complementary phases $\phi$ and $\pi-\phi$ the cosines have opposite signs. Adding the two schedule values cancels those terms and leaves $2a+(1-a)=1+a$. This gives a useful interior test in addition to the endpoints.
:::
:::

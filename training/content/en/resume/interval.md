A training job needs twelve seconds to save a complete checkpoint. The cluster has occasionally interrupted similar jobs after only a few hours. Saving every minute spends much of the allocation on writes. Saving only once a day may lose a whole evening of work. What interval is worth trying first?

We will derive a first-order estimate. Measure time in seconds of useful training between completed saves, with a separate charge for the time spent saving. Assume interruptions are rare relative to this interval, the save cost is stable and an interruption typically destroys about half an interval of useful work. Each assumption will be open to measurement.

## Charge each source of lost time {#section-1}

::: definition Exposed save cost {#interval-1}
Let $C$ be the seconds added to the training schedule by one checkpoint. A background write that lasts forty seconds but only extends the next completed training boundary by twelve seconds contributes twelve to this simplified model. Include persistent slowdowns from resource contention in a measured comparison.
:::

::: definition Mean uptime {#interval-2}
Write $M$ for the mean operational time between interruptions affecting the whole job. It refers to this job and its participating resources. A per-device mean is different when a single component failure can stop many workers. Express $M$ and the interval $I$ in the same units.
:::

::: example Price the writes {#ex-interval-1}
Set $I=12$ minutes and $C=12$ seconds. Estimate the saving overhead per hour of useful training, counting a save at each full boundary.
::: solution
There are five intervals per 3,600 useful seconds. Five saves take sixty seconds. Relative to useful training, the write cost is $60/3600=1/60$, about 1.67%. Relative to actual elapsed time including writes alone it would be $60/3660$, a slightly different denominator.
:::
:::

::: example Price expected rework {#ex-interval-2}
With mean uptime six hours, how much useful work is lost per interruption on average under a uniform phase assumption?
::: solution
An interruption equally likely at every position within 720 seconds loses on average 360 seconds. Divide by $M=21{,}600$ seconds to obtain another 1.67% first-order overhead. The lab adds these two ratios to approximate the cost.
:::
:::

## Balance writing and rework {#section-2}

::: theorem First-order optimum {#interval-3}
For positive $C$ and $M$, minimize the sum of saving time per useful second and expected rework per operational second. Under the stated approximation the minimum occurs at the geometric balance of the two costs.
:::

$$
H(I)=\frac{C}{I}+\frac{I}{2M},\qquad I_*=\sqrt{2CM}.
$$

::: proof
Differentiate with respect to $I$. Setting $-C/I^2+1/(2M)=0$ gives $I^2=2CM$. The second derivative is $2C/I^3>0$ throughout the positive domain. At the stationary point $C/I=I/(2M)$, explaining the matching percentages in the default calculation.
:::

::: widget interval
cost: 12
hours: 6
minutes: 12
caption: Keep mean uptime at six hours. Raise the save cost from twelve to 48 seconds. Predict whether the green optimum moves to 24 or 48 minutes. Compare the saving and rework readouts at the new optimum. Then restore defaults and try half and twice the suggested interval.
:::

::: example Understand a flat minimum {#ex-interval-3}
At the defaults compare six, twelve and 24 minutes. What is the trade-off if writes are allowed only every six minutes?
::: solution
At six minutes the terms are 3.333% and 0.833%. At 24 minutes they exchange values. Both total about 4.167%. At twelve the sum is about 3.333%. The best interval is already an allowed boundary, and missing it by a factor of two adds about 0.833 percentage points.
:::
:::

::: application Restrict saves to update boundaries in Python
Let each update take seven seconds of useful computation. Search integer update counts around the continuous optimum and verify the choice by scanning a wider grid. The comparison uses seconds throughout and converts to minutes only for display.
:::

```python
from math import sqrt, floor, ceil
C, M, step = 12, 6*3600, 7
def overhead(k):
    interval = k*step
    return C/interval + interval/(2*M)
k0 = sqrt(2*C*M)/step
best = min([floor(k0), ceil(k0)], key=overhead)
assert best == min(range(1,501), key=overhead) == 103
print(best, best*step, round(100*overhead(best), 5))
```

The best permitted gap here is 103 updates or 721 seconds. The small gap from 720 seconds matters much less than a poor estimate of the exposed cost. If step duration drifts substantially, reevaluate how many updates represent the target time.

## Ask which failures the model covers {#section-3}

::: example Add a fixed restart charge {#ex-interval-4}
A recovery also needs 180 seconds to reacquire resources and reload state. What does adding a constant $180/M$ do to this first-order optimum?
::: solution
At six hours it adds about 0.833 percentage points to every candidate. Its derivative with respect to $I$ is zero, so the choice of interval is unchanged. A restart time that depends on the age of the checkpoint would require a different term.
:::
:::

::: warning
Rare failures, uniformly distributed phase and reliable completed checkpoints are approximations. A scheduled shutdown, clustered interruptions or an unfinished background save can violate them. Read the green point as a candidate. Test recovery from the actual storage tier, including whether it survives a whole-node loss.
:::

::: history Improving the approximation
In 2006 J. T. Daly revisited earlier work on optimum intervals in [A higher order estimate of the optimum checkpoint interval for restart dumps](https://graal.ens-lyon.fr/~lmarchal/scheduling/articles/daly_checkpoint.pdf). Compare the assumptions behind a first-order estimate with the additional costs in the paper. For a different storage design see [Fast failure recovery with in-memory checkpoints](https://www.cs.rice.edu/~eugeneng/papers/SOSP23.pdf).
:::

::: quiz
What happens when the mean uptime quadruples and the save cost stays fixed?

- [ ] The best interval quadruples
- [x] The best interval doubles
- [ ] The best interval halves
::: solution
The mean uptime enters under a square root, so multiplying it by four multiplies the interval by two.
:::
:::

::: summary
- Measure the time actually added by a save.
- Use the interruption rate of the whole job.
- Balance the two terms in common units.
- Test nearby legal boundaries and the recovery path.
:::

## Exercises {#exercises}

::: exercise {#try-interval-1 level=1 check="21600"}
Express six hours in seconds.
::: solution
Multiply six by 3,600 to obtain 21,600.
:::
:::

::: exercise {#try-interval-2 level=1 check="720"}
Express twelve minutes in seconds.
::: solution
Twelve times sixty gives 720.
:::
:::

::: exercise {#try-interval-3 level=1 check="360"}
Find expected lost seconds in a uniform twelve-minute interval.
::: solution
The average elapsed position is half of 720, or 360 seconds.
:::
:::

::: exercise {#try-interval-4 level=2 check="24"}
At six hours and 48 seconds per save, find the optimal minutes.
::: solution
Quadrupling the original save cost doubles the twelve-minute optimum to 24.
:::
:::

::: exercise {#try-interval-5 level=2 check="103"}
Find the best whole update count in the seven-second example.
::: solution
Evaluate 102 and 103 updates, bracketing the optimum. The latter gives the smaller cost.
:::
:::

::: exercise {#try-interval-6 level=2}
Why use the job's interruption time instead of one device's uptime?
::: solution
Several components may independently stop the entire job. Its interruptions can therefore occur more often than failures of any one component.
:::
:::

::: exercise {#try-interval-7 level=3}
Derive the ratio $H(kI_*)/H(I_*)$ for a positive multiplier $k$.
::: hint
At the optimum the two terms have common value $a$.
:::
::: solution
The new terms are $a/k$ and $ka$. Divide their sum by $2a$ to get $(k+1/k)/2$. This explains the matching costs at half and twice the optimum.
:::
:::

::: exercise {#try-interval-8 level=3}
How would advance warning of a shutdown change the plan?
::: solution
Measure remaining useful time and the duration needed for a recoverable save. Schedule a complete checkpoint before the deadline with margin for completion. A known event calls for an explicit schedule beyond the random interruption model.
:::
:::

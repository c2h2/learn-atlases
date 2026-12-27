Push a model cart by its base and stop it. A hinged shade may still be swinging when the wheels have settled. If a rig copies every position and stop from a single control, the shade seems welded to the body. An animator can give it a short independent life by choosing when it responds and how quickly the response diminishes.

## Mark the driver and the follower {#section-1}

::: definition Overlapping action {#overlap-1}
In **overlapping action**, parts of one performance move on different schedules. A change in the base can begin before the shade follows. **Follow-through** is the part of that secondary movement that continues after the driving action has finished.
:::

::: definition Lag {#overlap-2}
A **lag** $L$ here translates a reference curve by $L$ frame intervals. It controls the start of the shade’s motion. A separate decay time controls how long visible oscillation can persist after the shade reaches its target. The two controls have different jobs.
:::

Normalise the cart’s total travel to one. Its motion starts at frame zero and reaches one at frame 16 using the eased path from the spacing lesson. The shade first follows that curve with a delay. Call the moment it reaches one $n_0=16+L$. After that mark a different rule takes over.

::: example The gap at the stop {#ex-overlap-1}
Set $L=4$. At the instant the body stops, what part of the reference motion has the shade completed?
::: solution
It is at the body’s frame 12, or $u=12/16=0.75$. The eased fraction $3u^2-2u^3$ is 0.84375. For a 160-pixel body move the shade is still 25 pixels short of its own target. It first reaches that target on frame 20.
:::
:::

## Give the swing a limit {#section-2}

For elapsed frames $z=n-n_0\ge0$ let the shade position be the following damped sine. The parameter $\tau$ is measured in frame intervals. The initial envelope is 24% of the body travel. The oscillation repeats its phase every twelve frames.

$$
y(n)=1+0.24\,e^{-z/\tau}\sin(\pi z/6).
$$

::: theorem Settling guarantee {#overlap-3}
After the shade first reaches its target, its absolute deviation cannot exceed $0.24e^{-z/\tau}$. To guarantee that every subsequent value falls within 2% of the body travel, wait at least $\tau\ln(12)$ intervals after $n_0$. Round upward to find the first integer frame guaranteed by this test.
:::

::: proof
The magnitude of the sine is at most one. Bound the deviation by its positive envelope, set that envelope no greater than 0.02, then divide by 0.24. This gives $e^{-z/\tau}\le1/12$. Taking the natural logarithm and rearranging gives the stated waiting time. Actual samples can enter the band earlier and later leave it again.
:::

::: example The first zero is misleading {#ex-overlap-2}
At lag 4 and decay time 8, the shade crosses its target at frame 26. Can the animator stop evaluating it there?
::: solution
At frame 26 the elapsed time is six intervals and the sine is zero. At frame 29 it equals minus one, giving a deviation of about $0.24e^{-9/8}=0.0779$. That is nearly 8% of the body travel. Freezing the first crossing would discard a visible return.
:::
:::

::: widget overlap
lag: 4
decay: 8
caption: The blue curve is the body and the orange one is the shade. Save lag 4 and decay 8. Compare lag 10 with the same decay, then restore lag 4 and double the decay time. Watch which edit shifts the first crossing and which edit changes the residual swing at frame 48.
:::

::: example Budget a still ending {#ex-overlap-3}
At lag 4 and decay 8, find the first frame the envelope guarantees is within 2%. How many displayed samples meet that guarantee in $[0,48)$?
::: solution
The threshold frame is $\lceil20+8\ln(12)\rceil=40$. Samples 40 through 47 give eight guaranteed frames. Frame 48 is a useful boundary measurement displayed by the lab. It lies outside this particular cut.
:::
:::

## Review at the intended size {#section-3}

::: example Convert a percentage into a screen error {#ex-overlap-4}
The travel fills 300 pixels. At frame 48, lag 4 and decay 8, how large can the deviation be?
::: solution
Here $z=28$. The envelope in pixels is $300\times0.24e^{-28/8}\approx2.17$. At a display half that width the bound becomes roughly 1.09 pixels. Check the final delivery size before extending a hold merely to remove an imperceptible wobble.
:::
:::

::: warning
The positional curve is continuous at the join but its slope jumps. The delayed ease reaches the target with a flat tangent and the sine begins with positive slope. This is an art-directed test. For a physical hinge, model torque and damping or fit a curve with matched velocities and an appropriate pivot.
:::

::: application Cut test
Place a cut just after the wheel stop. Step into the next shot and check the direction of the shade’s first movement. Transfer its phase along with its position. Two drawings at the same position can be travelling in opposite directions.
:::

::: history A principle changes medium
In 1987 the paper [Principles of traditional animation applied to 3D computer animation](https://ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf) discussed applying follow-through and overlapping action to computer animation. A graph editor makes the separation of two schedules visible. Choosing the delay still requires a judgement about what the separate parts seem to weigh.
:::

::: quiz
Which edit changes the oscillation period in the stated model?

- [ ] A longer lag
- [ ] A larger decay time
- [x] Changing the coefficient of $z$ inside the sine
::: solution
Lag shifts the start and decay changes amplitude. The sine argument sets phase advance per frame.
:::
:::

::: summary
- Use lag to place a response.
- Use decay to shape its envelope.
- Distinguish crossing a target from staying near it.
- Carry the direction of motion across cuts.
:::

## Exercises {#exercises}

::: exercise {#try-overlap-1 level=1 check="20"}
A body arrives at frame 16. Its shade lags four intervals. When does the shade first arrive?
::: solution
Add four to 16, obtaining frame 20.
:::
:::

::: exercise {#try-overlap-2 level=1 check="1/2"}
How many seconds is a twelve-frame cycle at 24 fps?
::: solution
Twelve divided by 24 is half a second.
:::
:::

::: exercise {#try-overlap-3 level=1 check="6"}
How many intervals separate consecutive zero crossings of the sine?
::: solution
Consecutive zeroes of $\sin(\pi z/6)$ are six frames apart.
:::
:::

::: exercise {#try-overlap-4 level=2 check="40"}
Find the first frame guaranteed within 2% at lag 4 and decay 8.
::: solution
Round $20+8\ln(12)$ upward to 40.
:::
:::

::: exercise {#try-overlap-5 level=2}
Does a larger lag change the height of the first peak relative to the target?
::: solution
With constant amplitude and decay it translates the curve. A fixed cut may hide that peak even though its relative height is unchanged.
:::
:::

::: exercise {#try-overlap-6 level=2}
Why is the envelope a conservative test?
::: solution
It replaces the sine magnitude by its largest possible value. Most individual samples lie closer to the target than that bound.
:::
:::

::: exercise {#try-overlap-7 level=3}
Require the envelope to be within 2% at frame 44 with lag 4. Find the largest integer decay time allowed.
::: hint
Use $20+\tau\ln(12)\le44$.
:::
::: solution
The limit is $24/\ln(12)\approx9.66$ frames, so nine is the largest integer choice.
:::
:::

::: exercise {#try-overlap-8 level=3}
A join matches position but the shade snaps. Give two diagnostic checks.
::: solution
Compare the signed frame steps on either side of the cut. Then check the pivot and coordinate system. A changed velocity or a changed reference point can both disturb the join even when one point is aligned.
:::
:::

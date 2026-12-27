A cart must shove a heavy gate. In the first test it zips forward from rest. In the second, the chassis slips back a little, holds its direction for an instant and drives forward. The second cart reaches the same mark on the same frame, yet the push has somewhere to come from. The price is a shorter interval for the forward action.

## Separate preparation, action and recovery {#section-1}

::: definition Anticipation {#anticipation-1}
**Anticipation** prepares the viewer for an action through a readable change before it. A mechanical wind-up is one possibility. A change in gaze or a small shift of weight can prepare a movement without a literal reversal. Decide which direction or object the audience should attend to.
:::

::: example A look or a push? {#ex-anticipation-1}
Two tests turn the lamp toward the gate. Only one adds a backward roll of the wheels. Which tells the audience more about effort?
::: solution
The lamp turn names the target. The roll changes the relation between the cart and its support, offering a possible preparation for force. Compare the two with the same sound and gate motion. A backward roll large enough to read as retreat could reverse the intended effect.
:::
:::

::: definition Overshoot and settle {#anticipation-2}
An **overshoot** takes a part beyond its eventual resting mark. A **settle** returns it toward that mark. Name the part being animated. A sprung bumper can overshoot even when wheels stop exactly at the gate. In the experiment we simplify the whole vehicle to one tracked point.
:::

On graph paper, start at position 0. Draw a wind-up to $-d$ pixels and a forward release to 216. End the settle at 204. Use 36 frame intervals from start to finish. Each phase follows an eased cubic with zero slope at its endpoints, so changing duration can produce very different speeds even though the drawing path is fixed.

## Price the action between the marks {#section-2}

::: theorem Mean release spacing {#anticipation-3}
If the wind-up uses $W$ intervals and the settle uses $S$, the release has $R=36-W-S$ intervals. Provided $R>0$, its mean forward spacing is $(216+d)/R$ pixels per interval.
:::

::: proof
Moving from $-d$ back to zero consumes $d$ pixels of travel before the cart can cover the 216 pixels to the overshoot. Divide that total displacement by the time allotted to the release. Increasing depth raises the numerator. Extending the preparation or recovery shrinks the denominator. Both can make the forward action faster.
:::

::: example Read the default pass {#ex-anticipation-2}
Use eight intervals to pull back 16 pixels and six to settle. When does the release end and what is the mean step?
::: solution
It begins at frame 8 and ends at frame 30. The 22 intervals cover 232 pixels, averaging 10.55 pixels. The return from 216 to 204 averages two pixels backward per interval. At 24 fps the whole action spans 1.5 seconds.
:::
:::

::: widget anticipation
wind: 8
depth: 16
settle: 8
caption: Save the default pass. Change the wind-up to 14 intervals while keeping depth and settle fixed. Play the revision and compare the time spent moving forward. Then set depth to zero while preserving the longer preparation. Which frames now form a hold?
:::

::: example A longer wind-up with no extra screen time {#ex-anticipation-3}
Increase preparation from 8 to 14 intervals. Does release speed increase in proportion to the number of intervals removed?
::: solution
Six fewer intervals leave 16 for the release. The mean spacing rises to $232/16=14.5$ pixels, a factor $22/16=1.375$ above the original. Removing about 27% of the time raises mean speed by 37.5%. The inverse relationship matters.
:::
:::

## Preserve the contact {#section-3}

::: example Limit the mean step {#ex-anticipation-4}
For a particular sketch the director wants no more than 12 pixels of mean release spacing. With depth 16 and settle 6, how late can the release start?
::: solution
The release requires at least $232/12=19.33$ intervals, hence 20 whole intervals. Reserve six at the end and the latest possible start is frame 10. An eased curve can still exceed 12 pixels on individual steps. Sample its centre before approving a per-frame limit.
:::
:::

::: warning
A rigid object cannot pass through a fixed barrier to make the overshoot read better. Decide whether the gate yields, the bumper compresses or the tracked point belongs to a suspended part. Draw both contact surfaces on the same chart.
:::

::: application Blocking pass
Show only four silhouettes at frames 0, $W$, $36-S$ and 36. Ask a colleague to point in the direction of the next action after each. If the second pose suggests escape, adjust the angle of the lamp or reduce the backward travel before adding in-between drawings.
:::

::: history Translating drawing principles into motion curves (1987)
John Lasseter’s SIGGRAPH paper applied traditional animation principles to three-dimensional computer animation. Interpolation still leaves the choice of poses, spacing and emphasis to an animator. See [Principles of traditional animation applied to 3D computer animation](https://ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf).
:::

::: quiz
The wind-up grows by two intervals while the final deadline and settle stay fixed. What happens to the release?

- [ ] It grows by two
- [x] It loses two intervals
- [ ] Its mean spacing stays fixed
::: solution
A fixed time budget moves those intervals from the release into preparation.
:::
:::

::: summary
- Use preparation to direct attention.
- Count the distance back through the start mark.
- Distinguish a mean step from a maximum step.
- Check that the contact permits the chosen overshoot.
:::

## Exercises {#exercises}

::: exercise {#try-anticipation-1 level=1 check="22"}
From 36 intervals reserve 8 and 6. How many remain?
::: solution
Subtract both reserves to obtain 22.
:::
:::

::: exercise {#try-anticipation-2 level=1 check="232"}
Find the forward displacement in pixels from $-16$ to 216.
::: solution
Subtract the negative start from the end, giving 232 pixels.
:::
:::

::: exercise {#try-anticipation-3 level=1 check="12"}
How many pixels separate 216 from the resting position 204?
::: solution
The overshoot is 12 pixels.
:::
:::

::: exercise {#try-anticipation-4 level=2 check="29/2"}
A 232-pixel push lasts 16 intervals. Find the mean spacing in pixels.
::: solution
Divide 232 by 16 to get 14.5.
:::
:::

::: exercise {#try-anticipation-5 level=2}
If depth is zero, what does a ten-interval wind-up do to the tracked point?
::: solution
The endpoints coincide and this interpolator stays at zero for ten intervals. The release still starts later.
:::
:::

::: exercise {#try-anticipation-6 level=2}
A pass reads as retreat. Give two edits with distinct purposes.
::: solution
Reduce the magnitude of the backward roll to soften the retreat cue. Direct the lamp toward the gate to retain a visible target throughout preparation.
:::
:::

::: exercise {#try-anticipation-7 level=3}
With 24 pixels of pullback and an eight-interval settle, find the largest integer wind-up consistent with a mean release spacing of at most 15 pixels.
::: hint
Find the minimum forward time first.
:::
::: solution
The release covers 240 pixels and needs 16 intervals. The remaining wind-up can occupy at most $36-8-16=12$ intervals.
:::
:::

::: exercise {#try-anticipation-8 level=3}
Show why a 12-pixel mean does not guarantee that every step is at most 12 pixels.
::: hint
Give a two-step counterexample.
:::
::: solution
An eight-pixel step followed by sixteen averages twelve. Check individual differences or impose a maximum on the motion function if the production requires a hard bound.
:::
:::

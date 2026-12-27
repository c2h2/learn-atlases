Put a dab of orange paint on a drawn wheel rim and watch the instant it reaches the pier. The cart travels smoothly, yet the painted point appears to scrape backwards along the floor. A loop can join perfectly at the hub while the rim and ground disagree throughout the move. The fix begins with one circumference and a count of time intervals.

This workshop builds a rightward rolling cycle for a rigid circular wheel. The wheel turns once per cycle at constant angular speed on a level line. The camera looks squarely at its side. Use a separate drawing for the moving cart body so that a change of translation can be tested without redrawing every spoke.

## Close the rotation and the contact {#section-1}

::: definition Cycle seam {#loop-1}
A **cycle seam** connects the last displayed pose of one repetition to the first pose of the next. With $N$ evenly spaced phases, show indices zero through $N-1$. The orientation at the following boundary $N$ equals the starting orientation. It supplies the next cycle's first drawing.
:::

::: definition Rolling contact {#loop-2}
In **rolling without slip**, a point on a rigid rim in contact with stationary ground has zero instantaneous velocity relative to the ground. The hub continues forward. The rotational motion of the bottom point relative to the hub cancels the translation at that instant.
:::

::: definition Net slip per turn {#loop-3}
For this constant-speed test define signed **slip** as the distance travelled by the hub in one turn minus the wheel circumference. A negative number means the rotation demands more ground distance than the hub covers. A positive number means the hub travels farther than the rotation accounts for.
:::

::: theorem One turn, one circumference {#loop-4}
A wheel of radius $r$ turning once in $N$ equal intervals needs a translation of $\Delta x=2\pi r/N$ per interval for uniform rolling. With selected step $d$ the net slip is $Nd-2\pi r$.
:::

::: proof
Imagine laying the full rim flat along the ground. Its length is $2\pi r$. Each angular step releases one equal share of that arc, so the centre must move by the same share of the full length. Compare the actual sum of steps with the unrolled length.
:::

::: example A slow cart under a fast wheel {#ex-loop-1}
Set radius 24 pixels, 24 frames and step 6 pixels. What happens over one turn?
::: solution
The rim length is $48\pi$, roughly 150.80 pixels. The centre travels 144 pixels. Slip is about −6.80 pixels. The wheel turns slightly too quickly for the chosen travel.
:::
:::

::: widget loop
radius: 24
frames: 24
step: 6
caption: Play one cycle and follow the marked spoke. Compare the two distance bars. Save the values and increase the step from 6 to 6.5, predicting a switch in slip sign. Change the frame count while leaving the radius untouched. Watch the last displayed index before the preview starts another pass.
:::

## Review the seam in motion {#section-2}

A practical cycle sheet has a row for orientation and another for cumulative hub position. At the seam the first row wraps around. The second continues. If both rows restart without a matching background translation, the entire cart will jump back to its starting point.

::: example The nearest slider value {#ex-loop-2}
Does the larger step remove the slip?
::: solution
At 6.5 the total reaches 156 pixels, about 5.20 pixels too far. The ideal step is about 6.283 pixels. Both available settings leave an error. Use a fractional translation in an animation system if exact uniform rolling matters.
:::
:::

::: example Find the hidden step {#ex-loop-3}
Why is the displayed hub at only 138 pixels of travel on the last default drawing?
::: solution
Frame 23 follows 23 intervals, giving $23(6)=138$. The next step of six takes the centre to the next cycle boundary at 144. The preview resets its position so the wheel can pass across the same short stage again.
:::
:::

::: quiz
Which sequence gives 24 distinct equally spaced orientations for a marked wheel?

- [ ] 0° through 360° including both ends in 24 drawings
- [x] 0° through 345° in 15° steps
- [ ] 0° through 360° in 15° steps, then repeat all
::: solution
The step from 345° to the next zero completes a normal 15° interval. Repeating 360° and zero would hold the same orientation twice.
:::
:::

::: example Fix travel instead {#ex-loop-4}
The cart must travel 144 pixels per turn. What radius fits?
::: solution
Set $2\pi r=144$. The answer is $72/\pi$, about 22.92 pixels. The lab's whole-pixel radii can only approximate this value. If the design fixes wheel size, revise the rotation instead.
:::
:::

::: application Mark the board seams
Draw a ground strip with regularly spaced plank joints. Repeat the wheel cycle while accumulating forward displacement across three turns. On an overlay mark the intended rolling distances and the actual hub positions. The default error should grow to about 20.39 pixels in magnitude. Separate this drift from a visible hitch at a duplicated orientation.
:::

::: warning A zero sum can conceal slipping
A cycle could slide forward in the first half and back in the second. Matching total distance is sufficient here because rotation and travel are uniform. For changing speeds compare each short translation with the corresponding arc length.
:::

::: history Repetition on a disc
The [Library of Congress collection of optical toys](https://www.loc.gov/item/00651158/) includes a disc depicting phases of a skipping action. A circular sequence makes the join between the last drawing and the first part of every repetition.
:::

::: summary
- Mark one spoke.
- Exclude a duplicated endpoint.
- Compare advance with arc length.
- Keep accumulating translation across repeats.
:::

## Exercises {#exercises}

::: exercise One step {#try-loop-1 level=1 check="15"}
How many degrees per step give 24 equal phases?
::: solution
Divide 360 by 24 to obtain 15°.
:::
:::

::: exercise Last index {#try-loop-2 level=1 check="23"}
What is the final index of a 24-drawing cycle beginning at zero?
::: solution
The count is 24, ending at index 23.
:::
:::

::: exercise A unique mark {#try-loop-3 level=1}
Why colour one spoke?
::: solution
Identical spokes can make different orientations look alike. The mark identifies a full revolution.
:::
:::

::: exercise Faster step {#try-loop-4 level=2 check="156"}
At 24 intervals of 6.5 pixels, how many pixels does the centre travel?
::: solution
Multiply 24 by 6.5 to get 156.
:::
:::

::: exercise Half-second turn {#try-loop-5 level=2 check="1/2"}
How many seconds do 12 intervals take at 24 fps?
::: solution
Divide 12 by 24 to get half a second.
:::
:::

::: exercise Double the radius {#try-loop-6 level=2}
At fixed turn duration what happens to the ideal rolling speed when radius doubles?
::: solution
Circumference doubles in the same time, so the required travel speed doubles.
:::
:::

::: exercise A quarter turn {#try-loop-7 level=3}
At radius 20 pixels, how far should a wheel roll in a quarter turn?
::: hint
Take the same fraction of the circumference.
:::
::: solution
One quarter of $40\pi$ is $10\pi$, about 31.42 pixels.
:::
:::

::: exercise Remove a hitch {#try-loop-8 level=3}
A sequence of 25 exposures runs from 0° through 360° and repeats. What correction preserves the intended one-second cycle at 24 fps?
::: hint
Compare the last two displayed phases across the join.
:::
::: solution
Remove the final duplicated orientation. Keep 24 distinct drawings and advance the cart's position by the next normal step as phase zero returns.
:::
:::

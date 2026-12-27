A tabletop cart travels exactly 120 mm from the first photograph to the last. The endpoint is perfect, yet the shot feels as though a wheel catches every few frames. Check the small distances between photographs. An error of half a millimetre can occupy a surprising share of a planned move, especially when the action slows.

Use a paper cutout or an existing toy for a practice move. Choose a point that remains easy to find, such as the centre of an axle. Our arithmetic assumes a locked view in which a 480 mm width at the puppet's plane fills a 1920-pixel image. The cart moves parallel to the image plane and stays at one depth. You can do the entire rehearsal with marks on a sheet of paper.

## Put distance on an exposure sheet {#section-1}

::: definition Move interval {#puppet-1}
A **move interval** separates two successive positions. To plan 24 moves from a photographed start to a photographed finish, mark 25 distinct positions including both ends. If the last pose begins the next action, it can serve as the shared boundary. Count intervals separately from stored images and display duration.
:::

::: definition Image scale {#puppet-2}
For a flat plane parallel to the picture, the image scale here is the horizontal pixel count divided by the visible physical width. With 1920 pixels across 480 mm, each millimetre corresponds to four pixels. Check scale at the height and depth of the chosen landmark.
:::

::: definition Placement error {#puppet-3}
An individual **placement error** is the signed difference between a photographed position and its intended mark. In the experiment $e$ is the allowed magnitude on either side of one target. The orange band shows the plausible location of that one placement. It supplies no probability distribution for repeated errors.
:::

::: theorem From a tabletop step to a pixel error {#puppet-4}
For total travel $D$ millimetres in $N$ equal intervals, the intended step is $d=D/N$ millimetres or $4d$ pixels. A placement error of magnitude $e$ is a fraction $e/d$ of that step.
:::

::: proof
Divide the total evenly and apply the image scale. The error spans at most $4e$ pixels on either side. Comparing it with the image step cancels the scale factor. A tighter crop may increase both pixel counts without changing the fraction.
:::

::: example A five-millimetre move {#ex-puppet-1}
Use 120 mm, 24 intervals and a 0.5 mm error. What does one placement look like on screen?
::: solution
The planned step is 5 mm or 20 pixels. The allowed offset is two pixels either way. Relative to the ideal step that is 10%. With a perfectly placed starting mark, the next move can appear between 18 and 22 pixels.
:::
:::

::: widget puppet
distance: 120
frames: 24
error: 0.5
caption: The black mark is the previous ideal position and the dashed blue line the next target. Increase the number of intervals to 48 while keeping distance and error fixed. Predict a smaller screen step and the same absolute error. Use the readouts to compare trials because the diagram magnifies each placement window separately.
:::

## Compare two actual positions {#section-2}

::: example Half the step {#ex-puppet-2}
What changes at 48 intervals?
::: solution
The new step is 2.5 mm or ten pixels. The same half-millimetre uncertainty remains two pixels. It now accounts for 20% of one step. Slow movement can demand more precise placement.
:::
:::

::: example Two errors in opposition {#ex-puppet-3}
In the 5 mm setup, one photographed pose lands 0.5 mm beyond its mark and the next 0.5 mm short. What movement appears?
::: solution
The separation is $5-0.5-0.5=4$ mm or 16 pixels. Reversing the two errors gives 6 mm or 24 pixels. Adjacent photos each have their own offset, so their difference can vary more than a single placement.
:::
:::

::: quiz
Which quantity is represented by the ±2 pixel reading at the defaults?

- [ ] Maximum error of the final run time
- [ ] Maximum difference error between any two placements
- [x] Maximum offset of one pose from its own target
::: solution
Two consecutive positions can have opposite offsets. The error in their difference can then reach four pixels.
:::
:::

::: example A backward step {#ex-puppet-4}
Set distance 12 mm, 24 intervals and error 0.5 mm. Can a forward move appear to reverse?
::: solution
The planned step is only 0.5 mm. With opposite errors an actual step could be $0.5-1=-0.5$ mm, or two pixels backwards. Increasing the scale on a monitor will make the problem easier to see.
:::
:::

::: application A registration strip
Mark targets at 0, 5, 10, 15 and 20 mm on paper. Place a paper wheel centre near each mark and record the measured positions. Subtract neighbours to recover actual steps. Draw a second graph of distance from the original targets. Which graph makes drift more obvious and which shows a sudden jump?
:::

::: warning Watch the reference point
A moving rim mark rotates as the wheel rolls. It can accelerate and decelerate even with perfect placement of the axle. A camera bump moves scenery too. Use an immobile background mark as an independent check before blaming a puppet move.
:::

::: history Changes between exposures
The [Library of Congress discussion of early stop motion](https://blogs.loc.gov/families/2021/08/exploring-the-early-days-of-animation-lets-start-with-stop-motion/) describes tricks in which a drawing changes while the camera is stopped. A measured tabletop move turns that interval into a repeatable unit of work.
:::

::: summary
- Count positions and intervals separately.
- Calibrate at the subject plane.
- Compare placement error with the intended step.
- Check both ends of every measured move.
:::

## Exercises {#exercises}

::: exercise Pixel scale {#try-puppet-1 level=1 check="4"}
How many pixels represent 1 mm across the model plane?
::: solution
Divide 1920 by 480 to get four.
:::
:::

::: exercise Position count {#try-puppet-2 level=1 check="25"}
How many positions including both ends define 24 intervals?
::: solution
The initial mark plus 24 advances gives 25 positions.
:::
:::

::: exercise A good landmark {#try-puppet-3 level=1}
Should you follow a hub or a coloured rim point to measure translation?
::: solution
Follow the hub. The rim point also rotates around it.
:::
:::

::: exercise Short increment {#try-puppet-4 level=2 check="8"}
For 48 mm in 24 intervals, how many pixels per step?
::: solution
Two millimetres times four gives eight pixels.
:::
:::

::: exercise Relative uncertainty {#try-puppet-5 level=2 check="20"}
At step 2.5 mm, a 0.5 mm error is what percentage of the step?
::: solution
The ratio is one fifth, or 20%.
:::
:::

::: exercise Common offset {#try-puppet-6 level=2}
Every mark is 1 mm too far right. How does that affect spacing?
::: solution
The same offset cancels on subtraction. Spacing survives although framing shifts.
:::
:::

::: exercise Avoid reversal {#try-puppet-7 level=3}
What condition guarantees a positive step even with two opposing offsets bounded by $e$?
::: hint
Subtract the largest possible difference of errors.
:::
::: solution
Require $d>2e$. The smallest actual separation is $d-2e$. Equality allows a stationary frame.
:::
:::

::: exercise A tighter crop {#try-puppet-8 level=3}
A 240 mm stage now fills 1920 pixels. Find the step and error in pixels for 5 mm and 0.5 mm.
::: hint
Recompute the scale first.
:::
::: solution
Scale rises to eight pixels per millimetre. The step becomes 40 pixels and the error four. Their ratio remains 10%.
:::
:::

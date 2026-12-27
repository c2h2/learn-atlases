Try a rehearsal for the moment the cart notices the dark beacon. Tape a rectangle on a transparent overlay to mark the size of its brass housing. Can the beacon grow behind that rectangle while the housing stays in place? Two controls make the move possible. One changes the point from which we look. The other restores the frame around a chosen plane. The rehearsal will reveal which parts of the drawing those controls can actually hold still.

## Pick an anchor plane {#section-1}

::: definition Dolly zoom {#perspective-1}
A **dolly zoom** combines a camera move along the viewing direction with a change of focal length. Choose a subject plane perpendicular to the axis to hold at a constant scale. Keep the camera aimed along that axis and use the same active gate. Here the cart and beacon stand still during the test.
:::

::: definition Relative image height {#perspective-2}
Place two equal-height upright cards at depths $d$ and $d+g$. Define $r$ as the height of the rear card's image divided by the height of the front card's image. The gap $g$ is measured along the axis. A ratio below one means the rear card appears smaller.
:::

::: theorem Keep the front scale fixed {#perspective-3}
Holding $f/d$ constant fixes the size of the front card. The rear-to-front ratio is $r=d/(d+g)$, so pulling back makes the rear card grow relative to the front for every positive gap.
:::

::: proof
In consistent length units, a card of height $H$ projects to $fH/d$ at the front and $fH/(d+g)$ at the rear. Divide the second expression by the first. Both $H$ and $f$ cancel. Write the result as $1-g/(d+g)$. As the camera retreats, the subtracted fraction shrinks. Zooming from a fixed camera would multiply both image heights equally and leave their ratio unchanged.
:::

::: example Reconstruct the coupled controls {#ex-perspective-1}
The lab uses 15 mm of focal length for each metre of camera distance. At 3 m, what focal length and foreground width does a 36 mm gate give?
::: solution
The lens is set to 45 mm. The visible width at the front is $3(36/45)=2.4$ m. At 6 m the lens reaches 90 mm and the width remains $6(36/90)=2.4$ m.
:::
:::

::: widget perspective
distance: 3
gap: 6
caption: Hold the gap at 6 m and compare distances of 1, 3 and 6 m. Predict which mark gives a rear card half as tall on screen as its twin. Watch the unchanged cart silhouette. The tower drawing has its own physical height, so check the equal-size ratio in the numbers.
:::

## Plan the intermediate marks {#section-2}

::: example A tower taller than the cart {#ex-perspective-2}
Suppose a practice tower is three times the height of the cart. Find its projected height relative to the cart at $d=3$ m and $g=6$ m.
::: solution
Multiply the true height ratio by the equal-size factor. The result is $3(3/9)=1$. At $d=6$ m, it becomes $3(6/12)=1.5$. Draw those two frame outlines before deciding how much sky to leave.
:::
:::

::: example A midpoint in screen space {#ex-perspective-3}
For a 6 m gap, plan a move from 2 to 6 m. Find a camera distance halfway between the endpoint ratios.
::: solution
The ratios are $1/4$ and $1/2$. Their average is $3/8$. Solve $d/(d+6)=3/8$ to get $d=3.6$ m with a 54 mm lens. The spatial midpoint at 4 m already gives $0.4$, slightly beyond the requested visual midpoint.
:::
:::

::: example Lens limits {#ex-perspective-4}
A zoom covers 24 to 70 mm. Which portion of the lab move can it support at the selected foreground width?
::: solution
Divide both focal limits by 15 mm per metre. The usable distances run from 1.6 to about 4.67 m. To keep a 6 m endpoint either change the lens range or redesign the foreground width and recompute the entire schedule.
:::
:::

## Decide whether to use the move {#section-3}

::: application A two-version test
Prepare a locked view and a moving view for the same interval of hesitation in shot D. Make a mark at the centre of the housing, another on its nearest wheel and a third on a distant post. Overlay successive frames. Invite a viewer to describe what attracted attention first. If the travelling post dominates the latch action, delay the movement or shorten the travel and test again.
:::

::: warning One plane is a limited promise
The near and far corners of a deep cart have different distances. Even an exactly synchronised zoom can change their relative widths. A shifted optical centre or changing aim adds another motion. Inspect two corners on the chosen plane before diagnosing errors elsewhere.
:::

::: history A moving viewpoint in 1958
[Guinness World Records](https://www.guinnessworldrecords.com/world-records/first-shot-using-dolly-zoom) credits Irmin Roberts with designing the dolly zoom for *Vertigo* in 1958. The technique couples a physical camera move to a change of magnification. A pair of plain cards is enough to study the geometry independently.
:::

::: quiz
How can you make the rear card shrink while fixing the front scale?

- [ ] Retreat and increase focal length
- [x] Approach and decrease focal length
- [ ] Zoom in from a fixed position
::: solution
A smaller $d$ reduces $d/(d+g)$. Reduce $f$ in proportion to hold the front card.
:::
:::

Mark the two planes for the next rehearsal in [[camera/focus]].

::: summary
- Pick one plane to anchor.
- Link focal length to distance.
- Check the background at intermediate marks.
- Judge whether the movement helps the action.
:::

## Exercises {#exercises}

::: exercise {#try-perspective-1 level=1 check="75"}
Find the focal length in millimetres at 5 m for a schedule of 15 mm per metre.
::: solution
Multiply $15(5)=75$ mm.
:::
:::

::: exercise {#try-perspective-2 level=1 check="25"}
Equal cards stand at depths 2 and 8 m. Express the rear image height as a percentage of the front.
::: solution
The ratio $2/8$ is 25 percent.
:::
:::

::: exercise {#try-perspective-3 level=1 check="4"}
Find the distance in metres that gives equal-size ratio 0.5 with a 4 m gap.
::: solution
Set $d/(d+4)=0.5$ to obtain $d=4$ m.
:::
:::

::: exercise {#try-perspective-4 level=2}
A camera retreats from 2 to 5 m with a 30 mm lens initially. What lens setting restores the front scale?
::: solution
The distance multiplier is $5/2$. Apply it to the focal length to get 75 mm.
:::
:::

::: exercise {#try-perspective-5 level=2}
How does a gap of zero change the effect?
::: solution
Both cards then share a plane. Their ratio is one throughout, so scale compensation removes the relative height cue entirely.
:::
:::

::: exercise {#try-perspective-6 level=2}
At 3 m with a 9 m gap, how tall must a rear prop be to appear twice as tall as a 1 m front prop?
::: solution
The equal-size factor is $3/12=1/4$. The rear prop must be $2/(1/4)=8$ m tall.
:::
:::

::: exercise {#try-perspective-7 level=3}
Derive a distance schedule producing a linear change in ratio from 0.2 to 0.5 over normalised time $t$ for an 8 m gap.
::: hint
Isolate $d$ after writing the desired ratio.
:::
::: solution
Set $r=0.2+0.3t$ for $0\leq t\leq1$. Solving gives $d=8r/(1-r)$ metres. It ranges from 2 to 8 m and requires greater speed towards the end.
:::
:::

::: exercise {#try-perspective-8 level=3}
Two marks on the same anchor plane keep their separation, yet both slide right together. What should you inspect before changing zoom?
::: hint
Separate image scale from image position.
:::
::: solution
The separation indicates stable scale. Inspect lateral camera drift, aim and the image centre or crop offset. Correct the displacement while checking that the original separation remains stable.
:::
:::

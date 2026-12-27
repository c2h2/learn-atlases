Step from frame 95 to 96 of the approved film. The camera moves close enough for the clasp to matter. The cart’s centre barely shifts sideways. Now compare frames 167 and 168. The glowing lamp jumps toward the left edge, opening space for the ferry and tower. The second shift is much larger. It also has a different job.

## Choose a landmark and a frame {#section-1}

::: definition Layout landmark {#layouts-1}
A **landmark** is a position that can be identified in both views. In the workshop source, use the horizontal coordinate passed to the cart drawing routine. It locates the central chassis axis even when a close view hides the wheels. On a print, mark the centre of the housing and note that it only approximates the same point.
:::

::: definition Normalised screen position {#layouts-2}
Measure from the left edge of the picture and divide by the width of the active image. A horizontal position $p=x/W$ survives a uniform resize. Exclude any margins outside the artwork. A crop, an image flip or a change in gate can invalidate a comparison based on raw pixels.
:::

The original drawing coordinates span 1280 by 720 units. Export scales each axis by 1.5 to produce 1920 by 1080. The player may scale the image again. Use the thirds guide for a quick estimate and the code for a precise check. Bring the two observations together before revising a shot.

::: example Opening to detail {#ex-layouts-1}
At local frame $i$ of A the horizontal coordinate is $90+508i/96$. What is the last sampled coordinate? Compare with the first B coordinate of 573.
::: solution
Use $i=95$. The last sampled point is 592.708 units, about 46.31% of the width. B starts at 44.77%. The shift is about 1.54 percentage points to the left. Extending A’s formula to $i=96$ would use a drawing outside A.
:::
:::

## Measure the jump across the cut {#section-2}

::: theorem Screen shift at a common width {#layouts-3}
For outgoing position $p$ and incoming position $q$, both expressed as fractions of active width, the signed horizontal shift at a comparison width $W$ is $W(q-p)$. Positive means rightward. This measures the displacement of a landmark between drawings. It does not measure a viewer’s eye movement.
:::

::: proof
Draw a line at the outgoing fraction on the incoming image. The two horizontal coordinates on that same image are $Wp$ and $Wq$. Subtracting cancels the arbitrary choice of drawing units. If a designer supplies percentages instead of fractions, divide their difference by 100 before multiplying by width.
:::

::: widget layouts
exit: 70
entry: 65
gap: 6
caption: Set the first centre to 70% and the next to 65%. At width 1920 predict the signed shift. Change the gap from six frames to zero without moving either subject. Which readings can change? The drawing holds the previous centre as a dashed reference.
:::

::: example A jump with no travel time {#ex-layouts-2}
For the lab settings, the shift is $1920(0.65-0.70)=-96$ pixels. What is the apparent speed of the cart across a direct cut?
::: solution
There is no continuous camera view tracking the intervening path. Dividing by a gap of zero is undefined. Even a six-frame insert tells us only that 0.25 seconds of screen time separate the views. It cannot supply a world velocity without a shared spatial model.
:::
:::

::: example The largest reframe in this comparison {#ex-layouts-3}
B ends at $573+45(71/72)=617.375$. C starts at 136. Compute the shift and explain why you might keep it.
::: solution
The drawing shift is −481.375 units, or about −722.06 pixels at full resolution. It takes the cart to the left and makes the dark destination available on the right. Keep the shift if viewers find the socket and still identify the cart. Consider a gentler entry if they lose both.
:::
:::

## Use more than one anchor {#section-3}

::: example After the transfer {#ex-layouts-4}
Across E to F the cart centre moves from 349 to 357 and the tower centre from 939 to 963. Does this describe a rigid slide of the image?
::: solution
The cart shifts 12 full-resolution pixels right. The tower shifts 36. Their separation grows by 24 pixels. A common slide would shift them equally. The view preserves the rough ordering while giving the wider ending a new scale.
:::
:::

::: warning
A screen jump can occur while the route through the world stays continuous. Track the cart’s movement inside each shot and its relation to the tower. Decide whether the cut intentionally changes the centre of attention before labelling it a continuity error.
:::

::: application Deliver a route sheet
Take one note for each of the five cuts. Name the outgoing landmark, the first place you expect viewers to look, a competing object and the evidence you saw when stepping through the actual frames. Star one change you would make and one large jump you would protect. Include a reason in both cases.
:::

::: history Combining photography and animation (2012)
Tears of Steel used an open film project to explore visual effects on live-action footage. Camera, plate and digital object need a shared account of movement for such integration to survive a cut. See [The visual effects project](https://mango.blender.org/about/).
:::

::: quiz
A landmark shifts from 40% to 50% of the screen. Which quantity remains the same after uniform downscaling?

- [ ] The number of pixels moved
- [x] The shift as a fraction of width
- [ ] The physical distance on every display
::: solution
Scaling multiplies the coordinate and width by the same factor.
:::
:::

::: summary
- Compare the last displayed image with the first of the next shot.
- Use one landmark and one coordinate convention.
- Measure change at the delivery width.
- Check both the intended target and the route through the scene.
:::

## Exercises {#exercises}

::: exercise {#try-layouts-1 level=1 check="3/2"}
Find the scale from 1280 to 1920 drawing units across the picture.
::: solution
Divide 1920 by 1280 to get 1.5.
:::
:::

::: exercise {#try-layouts-2 level=1 check="-96"}
At width 1920, find the signed pixel shift from 70% to 65%.
::: solution
Five percentage points left gives $-0.05\times1920=-96$.
:::
:::

::: exercise {#try-layouts-3 level=1 check="1/4"}
Six frames elapse at 24 fps. How many seconds?
::: solution
The duration is $6/24=0.25$ seconds.
:::
:::

::: exercise {#try-layouts-4 level=2 check="12"}
Convert a positive eight-unit shift in the source drawing to full-resolution pixels.
::: solution
Multiply by 1.5 for twelve pixels to the right.
:::
:::

::: exercise {#try-layouts-5 level=2 check="24"}
Two features move right by 12 and 36 pixels. The second begins farther right. How much does their separation grow?
::: solution
Subtract the first movement from the second, giving 24 pixels.
:::
:::

::: exercise {#try-layouts-6 level=2}
Why does measuring the edge of the lamp introduce a scale error?
::: solution
The visible radius changes with shot size. The same centre can have a very different edge coordinate. Use the central axis or specify the edge deliberately.
:::
:::

::: exercise {#try-layouts-7 level=3}
A 1920-wide picture is centred in a 2048-wide canvas. Its landmark sits at canvas coordinate 1024. Find the active picture fraction.
::: hint
Subtract the side margin before dividing.
:::
::: solution
The margin is 64. The fraction is $(1024-64)/1920=0.5$. Applying this procedure matters especially for off-centre marks.
:::
:::

::: exercise {#try-layouts-8 level=3}
A first-time viewer misses C’s dark tower. Suggest a revision and a test that preserves the story direction.
::: solution
Hold the cart near the left but reduce the moving ferry’s contrast briefly as the cut lands. Ask new viewers what they notice before the ferry advances. Confirm that the tower still lies ahead of the cart.
:::
:::

Draw a cart at the left of a long pier, a ferry in the middle distance and a dark beacon at the right. Cover both ends of the drawing with two pieces of paper. When do you lose the sense that the cart could help the ferry? It might happen as soon as you hide the beacon. The ferry can fill the centre of the remaining picture and still have no apparent problem.

This is the first decision in a storyboard for *The Last Lamp*. What information must share a single picture, and what can wait for a later cut? The reference short uses a horizontal frame equivalent to 1920 by 1080 square pixels. In this workshop we try other shapes on a larger drawing while keeping the cart, ferry and tower at fixed sizes.

## Cut a window in a larger drawing {#section-1}

::: definition Aspect ratio {#aspect-1}
A frame's **aspect ratio** is its displayed width divided by its displayed height. With square pixels the counts along the two axes give the same ratio. A drawing 16 cm wide and 9 cm tall therefore shares its proportions with a 1920 by 1080 image. The two images can differ greatly in detail.
:::

::: example A pocket-sized board {#ex-aspect-1}
You have a strip of paper 72 mm high. How wide should a 16:9 panel be?
::: solution
Divide the height into nine parts of 8 mm and take sixteen of them horizontally. The panel is 128 mm wide. A square on the same strip would be only 72 mm wide.
:::
:::

::: definition Fixed-height crop {#aspect-2}
A **fixed-height crop** keeps the top and bottom of the image in place and changes the lateral boundaries. A centred crop moves both boundaries equally. Write down which dimension stays fixed before comparing the areas shown by two windows. A fixed-width comparison would produce a different result.
:::

::: theorem Width relative to the reference {#aspect-3}
For a window of aspect ratio $r$ at height $H$, the visible width relative to the 16:9 reference equals $9r/16$.
:::

::: proof
The new width is $rH$ and the reference width is $16H/9$. Divide the first by the second. The common height cancels. With the same vertical extent the ratio also describes the relative area of the two rectangles.
:::

::: example A square version {#ex-aspect-2}
A 1920 by 1080 reference is cropped centrally to a square without changing its height. What happens at the edges?
::: solution
Keep the middle 1080 pixels. The difference of 840 pixels divides into 420 on each side. Only 56.25% of the reference width survives. A subject at column 300 would disappear completely if its entire extent ended before column 420.
:::
:::

## Keep the story visible {#section-2}

::: widget aspect
ratio: 178
height: 40
caption: The dashed boundaries mark 16:9. Hold the horizon at row 40%. The width control starts at 178 for a height of 100. Reduce it to 100 and predict a width just over 56% of the dashed span. Find what remains of the pier story. Increase the width to 239, then change only the horizon. Which objects stay in place?
:::

In the sketch the distant boat follows the horizon while the cart and tower remain attached to the pier. That separation lets you try the skyline against each silhouette. A bright band behind the cart's lamp can weaken its outline. A strip of dark water behind the same lamp may make the glowing core legible even on a very small board.

::: example Why the default is slightly wider {#ex-aspect-3}
At a displayed ratio of 1.78, why does the readout show 100.1% of the reference?
::: solution
Exactly sixteen ninths is a repeating decimal. Using 1.78 gives $9(1.78)/16=1.00125$. Rounded to one decimal place in per cent this is 100.1%. The dashed frame still shows the exact reference.
:::
:::

::: example A wider composition {#ex-aspect-4}
A board artist proposes 2.39:1 at 100 mm high. How much more background must be drawn than for 16:9?
::: solution
The new width is 239 mm. Subtract the reference width of roughly 177.78 mm to get 61.22 mm extra, or about 30.61 mm on either side of a centred board. That space can hold a route ahead of the cart.
:::
:::

::: warning A frame cannot recover missing artwork
The lab starts with artwork extending beyond the reference. A finished 1920 by 1080 image may have no such margin. Request the original layout or plan to redraw the exposed area. Stretching a square crop sideways would turn circular wheels into ellipses.
:::

::: application Two windows, one decision
Draw the three objects in silhouette on a strip 20 cm by 8 cm. Use a square paper window, then a window 16 cm wide with the same height. Ask a viewer to point from the working light to the place it might be needed. If either endpoint is missing, try a second panel for the destination. Mark the cut on your board.
:::

::: history CinemaScope in 1953
The [British Film Institute's account of CinemaScope](https://www.bfi.org.uk/lists/10-great-films-shot-cinemascope) describes the arrival of the process in 1953. A useful way to study widescreen is to trace how far apart two centres of action can sit within one shot.
:::

::: quiz
At fixed height, what does changing the width from 178 to 100 do to a wheel fully inside both windows?

- [ ] Its diameter almost halves.
- [x] Its diameter stays fixed.
- [ ] It becomes an ellipse.
::: solution
The window changes the visible surroundings without rescaling the drawing.
:::
:::

::: summary
- State which dimension stays fixed.
- Check both edges for essential action.
- Test the horizon against the silhouette.
- Plan artwork beyond the frame if needed.
:::

## Exercises {#exercises}

::: exercise Panel width {#try-aspect-1 level=1 check="160"}
At 90 mm high, how many millimetres wide is a 16:9 panel?
::: solution
One part measures 10 mm. Sixteen parts give 160 mm.
:::
:::

::: exercise Square setting {#try-aspect-2 level=1 check="100"}
Which width value makes a square at height 100?
::: solution
Equal sides require width 100.
:::
:::

::: exercise The bright strip {#try-aspect-3 level=1}
Which control helps move the bright sky band away from a wheel without altering the crop width?
::: solution
Move the horizon row. The band shifts vertically with it.
:::
:::

::: exercise Extra room {#try-aspect-4 level=2 check="225/2"}
At width 200 and height 100, what percentage of the 16:9 width is visible?
::: solution
The ratio is $2(9)/16=1.125$, or 112.5%.
:::
:::

::: exercise Side loss {#try-aspect-5 level=2 check="420"}
How many pixels leave each side of a centred square crop of a 1920 by 1080 frame?
::: solution
Divide the width difference of 840 by two to get 420.
:::
:::

::: exercise Move the window {#try-aspect-6 level=2}
A square contains the ferry and tower but loses the cart. What can a horizontal shift solve?
::: solution
It can admit the cart at the cost of space on the opposite edge. Check whether the tower survives before accepting the change.
:::
:::

::: exercise Impossible hold {#try-aspect-7 level=3}
Two points 125 mm apart horizontally must share a square 100 mm high. Can sliding the square suffice?
::: hint
Compare the span with the available width.
:::
::: solution
No. The width is 100 mm. Reduce the separation by at least 25 mm, draw the scene at a smaller scale or divide the information across shots.
:::
:::

::: exercise Same ratio, different task {#try-aspect-8 level=3}
A wide image is fitted inside a square with blank strips above and below. How does this compare with a centre crop?
::: hint
Track both a wheel diameter and the tower.
:::
::: solution
Fitting preserves both side edges and makes the cart smaller. Cropping keeps its original height and removes lateral information. Test the lamp at the actual viewing size before choosing.
:::
:::

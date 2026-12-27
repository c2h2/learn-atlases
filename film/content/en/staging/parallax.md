A foreground cart and a distant beacon begin a shot almost touching on screen. A metre of camera travel later, a strip of open water separates them. Both objects remained still. That changing gap gives the audience evidence that a stretch of pier lies between the objects, even if neither one has a detailed surface or a recognisable size.

In a layout review, ask the artist to switch off the cart's own motion for a moment. Track a point on the wheel and one on the beacon as the camera moves sideways. Their relative displacement is easier to interpret before adding wheel rotation, waves and the ferry's independent movement. This chapter isolates the effect of translating the camera through a stationary scene.

## Predict the separation of two planes {#section-1}

::: definition Motion parallax {#parallax-1}
**Motion parallax** is a change in the relative projected positions of objects at different depths as the observer moves. Here translation is perpendicular to the viewing direction, with the viewing direction held fixed. Near objects sweep faster across the image than distant ones. Their motion is opposite the camera's lateral movement.
:::

::: definition Depth along the optical axis {#parallax-2}
Use $Z$ for a point's distance measured parallel to the camera's forward axis. A plane parallel to the image has one depth throughout. The straight distance from the camera to a point near the edge of that plane is generally longer. The projection formula uses the forward component.
:::

Choose a focal length of 800 pixels. This is a coordinate scale for the calculation. The preview shrinks the composition to fit a browser window, so measuring on the screen with a physical ruler will give a different number. Record the readouts in image pixels.

::: theorem Lateral displacement {#parallax-3}
A rightward camera translation $B$ shifts a stationary image point to the left by $fB/Z$ pixels. For depths $Z_n$ and $Z_f$, the difference in travel magnitudes is $fB(1/Z_n-1/Z_f)$.
:::

::: proof
Before the move the horizontal image coordinate relative to centre is $fX/Z$. After translation the point's coordinate relative to the camera becomes $X-B$ and depth stays fixed. Subtracting the original projection gives $-fB/Z$. Apply this to the two layers and compare the magnitudes.
:::

::: example Two stationary layers {#ex-parallax-1}
The camera moves 1 m to the right. A cart stands 4 m ahead and a beacon stands 16 m ahead. What changes?
::: solution
The cart moves left by $800/4=200$ pixels. The beacon moves left by $800/16=50$ pixels. The cart gains 150 pixels to the left relative to the beacon. The sign of the final gap also depends on their starting positions.
:::
:::

::: widget parallax
travel: 1
near: 4
far: 16
caption: Start playback and watch one outward movement before the preview returns. Double the travel to 2 m and predict a 300-pixel differential. Set both depths to 8 m. The objects should still travel but their mutual spacing should remain constant. Compare with a trial at zero camera travel.
:::

## Work backwards from an image {#section-2}

::: example A crossing in projection {#ex-parallax-2}
At the default depths the cart begins 90 pixels to the right of the beacon. At what camera travel are their chosen points aligned horizontally?
::: solution
The relative change is 150 pixels per metre to the left. Covering 90 pixels requires 0.6 m. At the full metre the cart point lies 60 pixels to the left of the beacon point.
:::
:::

::: example Recover a depth {#ex-parallax-3}
An unmoving post shifts 100 pixels in a one-metre test at the same focal length. Estimate its depth.
::: solution
Rearrange the equation to give $Z=fB/\Delta$. The result is $800(1)/100=8$ m. Confirm that the post really stood still and the camera did not rotate.
:::
:::

::: quiz
What distinguishes equal depths from zero travel in the lab?

- [ ] The differential alone.
- [x] The two individual shifts.
- [ ] The colours of the objects.
::: solution
Equal depths permit identical nonzero shifts. At zero travel both shifts vanish.
:::
:::

::: example A mistaken distance cue {#ex-parallax-4}
What if the cart itself moves 1 m right during the default camera move?
::: solution
Its horizontal coordinate relative to the camera remains fixed, so the cart image stays put. The distant beacon still shifts left by 50 pixels. The fastest visible object in this version is the farther one.
:::
:::

::: application A two-layer reveal
Draw a line of foreground posts and put a small beacon window behind one of them. Give the two layers short horizontal strips of travel corresponding to 200 and 50 image pixels. Decide when the window should first become visible. Test the move again after halving camera travel. Explain which edges determine the reveal.
:::

::: warning Keep a reference for scale
A longer translation and greater depths can produce exactly the same shifts. Without a known camera travel or another scale reference, image motion alone may supply only relative depth. Rotation and changes of focal length complicate this inference further.
:::

::: history Depth from painted planes
The [Walt Disney Family Museum's multiplane materials](https://www.waltdisney.org/multiplane-classroom-kit) describe a way to combine images on separate levels. For a flat production, planning distinct travel for each layer can reproduce one important cue to depth.
:::

::: summary
- Hold viewing direction fixed for the test.
- Use depth along the optical axis.
- Subtract projected displacements.
- Check for independent subject motion.
:::

## Exercises {#exercises}

::: exercise Near shift {#try-parallax-1 level=1 check="200"}
At 4 m depth and 1 m travel, what is the shift magnitude in pixels for $f=800$ pixels?
::: solution
Divide 800 by four to get 200 pixels.
:::
:::

::: exercise Equal layers {#try-parallax-2 level=1 check="0"}
At equal depths what is differential travel in pixels?
::: solution
Both shifts agree, so their difference is zero.
:::
:::

::: exercise Which way? {#try-parallax-3 level=1}
A camera translates left while aimed straight ahead. Which way do stationary layers move on screen?
::: solution
They shift right, opposite the translation.
:::
:::

::: exercise Distant object {#try-parallax-4 level=2 check="25"}
At 32 m depth, $f=800$ pixels and 1 m travel, what is the shift in pixels?
::: solution
The quotient $800/32$ gives 25.
:::
:::

::: exercise Shorter move {#try-parallax-5 level=2 check="75"}
The default differential is 150 pixels. What is it for a half-metre move at unchanged depths?
::: solution
Both displacements halve, giving 75 pixels difference.
:::
:::

::: exercise Which change? {#try-parallax-6 level=2}
To increase the differential at fixed travel and far depth, should the near plane move towards or away from the camera?
::: solution
Move it closer. Its inverse depth and shift both increase.
:::
:::

::: exercise Relative depth {#try-parallax-7 level=3}
Two stationary points shift 120 and 30 pixels. With no known travel, what depth comparison survives?
::: hint
Divide the two projection equations.
:::
::: solution
The first shifts four times as far, so its depth is one quarter of the second under pure lateral translation.
:::
:::

::: exercise A hidden scale change {#try-parallax-8 level=3}
Give a second arrangement with the same two shifts as the default 1 m, 4 m and 16 m case.
::: hint
Scale every physical distance by the same factor.
:::
::: solution
Use 2 m travel and depths 8 and 32 m. Each ratio of travel to depth stays fixed, leaving the same 200 and 50 pixel shifts.
:::
:::

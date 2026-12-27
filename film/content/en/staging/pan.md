A row of slim beacon towers makes a useful test pattern for a camera turn. At the centre each tower steps sideways by a few pixels between frames. Near the edges the same tower appears to move faster. A storyboard arrow that says “pan right” says very little about how this will look. Write the angle, duration and horizontal field of view beside it.

The workshop uses a 1920-pixel-wide image at 24 fps. We turn a virtual rectilinear camera at a uniform angular speed about its projection centre. Ignore blur, acceleration and lens distortion for the first pass. The question is how far a stationary feature initially at picture centre lands from the centre in the very next frame.

## Distinguish angle from pixel movement {#section-1}

::: definition Pan {#pan-1}
A **pan** changes the camera's horizontal viewing direction. During a rightward pan, a stationary scene moves to the left in the image. A pure turn leaves the camera centre in place. Compare this with the sideways translation in [[staging/track]], which changes the viewpoint.
:::

::: definition Angular step {#pan-2}
For sweep $S$ degrees over $T$ seconds, the **angular step** $\alpha$ is $S/(24T)$ degrees per frame interval. The end of the move is treated as a boundary following the last interval. A uniform angular step need not produce uniform motion in pixels throughout the image.
:::

::: definition Field of view {#pan-3}
The horizontal **field of view** $\theta$ is the angle subtended by the full width of the image at the projection centre. At fixed pixel width a narrow field spreads a smaller angular range across the same number of pixels. This makes the same camera turn more conspicuous.
:::

::: theorem Shift of a central feature {#pan-4}
Write $f=960/\tan(\theta/2)$ in pixels. A feature starting on the optical axis moves horizontally by magnitude $\Delta x=f\tan\alpha$ in the next frame.
:::

::: proof
A ray to the frame edge forms a triangle with horizontal side 960 pixels and adjacent side $f$. Its angle to the centre ray is half the field. Solve this triangle for $f$. After one camera step the old centre ray has angle $\alpha$ to the new centre. Its opposite side is $f\tan\alpha$.
:::

::: example A six-second sweep {#ex-pan-1}
Sweep 60° in six seconds with a 60° field. Predict the central shift.
::: solution
The turn runs at 10° per second, about 0.4167° per frame. The focal length in pixels is about 1662.77. Multiplying by the tangent of the unrounded step gives about 12.09 pixels to the left.
:::
:::

::: widget pan
sweep: 60
seconds: 6
field: 60
caption: Play the tower test. The white line marks the centre. The orange arrow enlarges the one-frame shift by the stated factor. With a 60° sweep and a 60° field, compare the pixel readings at six and twelve seconds. Predict nearly half the displacement at twelve. Return to six seconds and widen the field to 90°. Which readings stay fixed when the field changes?
:::

## Choose a move for a specific subject {#section-2}

::: example Longer duration {#ex-pan-2}
Why does doubling the time almost halve the central shift?
::: solution
The angle per step halves exactly. At small angles the tangent grows almost proportionally to the angle. The new shift is about 6.05 pixels. Use the full tangent for the calculation to avoid a unit conversion error.
:::
:::

::: example Wider field {#ex-pan-3}
What changes at 90° field with the original six seconds?
::: solution
The step remains about 0.4167°. The new focal length in pixels is 960 because the tangent of 45° is one. The shift falls to about 6.98 pixels. The same tower is also smaller, which matters if its window carries the story.
:::
:::

::: quiz
Which pair necessarily has equal angular speed?

- [ ] 60° in six seconds and 60° in three
- [x] 60° in six seconds and 90° in nine
- [ ] 90° in six seconds and 60° in six
::: solution
Both ratios in the middle pair give ten degrees per second. Pixel shift also depends on field of view.
:::
:::

::: example An abrupt search {#ex-pan-4}
An alternative sweeps 90° in three seconds with a 45° field. What happens to a thin post?
::: solution
The step is 1.25° and the centre shift about 50.57 pixels. A ten-pixel post could move more than five of its own widths between samples. Decide whether the search or the detail deserves attention and plan a settling interval if the post must be read.
:::
:::

::: application Mark three frames
Choose a tower window as the intended destination. Draw its position one frame before centre, at centre and one frame after. Add a second, equally wide feature nearer a frame edge. Use the tangent projection to compare their movements. On the board label the point where the camera should start slowing so the window can be inspected.
:::

::: warning No universal speed follows
Frame rate, motion blur, projection size, texture and viewing conditions all affect the impression of a pan. These figures estimate displacement. Review the actual subject at the intended display size and cadence before judging the move.
:::

::: history A city panorama in 1905
The [Library of Congress record for Panorama from Times Building, New York](https://www.loc.gov/item/00694370/) identifies a view made in 1905. City skylines offer many fixed features for observing how a turn reveals one area and abandons another.
:::

::: summary
- Specify sweep, duration and horizontal field.
- Find degrees per frame interval.
- Use half the field in the focal length calculation.
- Judge movement relative to the subject's detail.
:::

## Exercises {#exercises}

::: exercise Turn rate {#try-pan-1 level=1 check="10"}
How many degrees per second are 60° over six seconds?
::: solution
Divide 60 by six, giving ten.
:::
:::

::: exercise Intervals {#try-pan-2 level=1 check="144"}
How many frame intervals fill six seconds at 24 fps?
::: solution
Multiply six by 24 to get 144.
:::
:::

::: exercise Direction {#try-pan-3 level=1}
Which way does a stationary post drift as the camera pans right?
::: solution
It moves left in the picture as the viewing direction turns right.
:::
:::

::: exercise A wide view {#try-pan-4 level=2 check="960"}
At a 90° field, what is $f$ in pixels for this model?
::: solution
Half the field is 45°. Its tangent is one, so $f=960$.
:::
:::

::: exercise Frame step {#try-pan-5 level=2 check="1/2"}
For 60° over five seconds at 24 fps, what is the step in degrees?
::: solution
Divide 60 by 120 intervals to obtain 0.5°.
:::
:::

::: exercise More pixels {#try-pan-6 level=2}
If output width doubles at identical field and timing, how does central displacement change in pixels?
::: solution
The focal length in pixels doubles, so displacement doubles. The fraction of image width stays the same.
:::
:::

::: exercise Near the edge {#try-pan-7 level=3}
A feature starts at angle $\beta$ to the right of centre. Express its signed image change after a rightward step $\alpha$.
::: hint
Project both rays separately.
:::
::: solution
The new angle is $\beta-\alpha$. Subtract the initial coordinate to get $f[\tan(\beta-\alpha)-\tan\beta]$. Larger absolute angles generally magnify a small angular change.
:::
:::

::: exercise Same duration, less drift {#try-pan-8 level=3}
You must keep a six-second turn and a 60° sweep. How can you reduce central displacement and what is the cost?
::: hint
Change the angular coverage of each pixel.
:::
::: solution
Widen the field of view. More of the pier fits the image and the same beacon occupies fewer pixels. Check whether the required detail still reads.
:::
:::

The camera reaches the end of a beautifully painted pier. A thin blank strip appears at the right edge, growing wider until the shot cuts. The frame was painted exactly 1920 pixels wide and the final movie is 1920 pixels wide. Both facts are correct. The missing quantity is the extra painted width exposed during the move.

Build the shot out of three flat strips for foreground carts, a middle layer of ferries and a rear layer of towers. The experiment displays them separately so each edge is visible. In the composite they would overlap with transparent regions and occupy the same window. The repeated icons help you judge travel. They need not represent a literal fleet of identical ferries.

## Budget the background before painting {#section-1}

::: definition Cel and background {#layers-1}
A **cel** traditionally carries artwork on a transparent sheet above another drawing. Separate layers allow a stationary background to survive many changes of pose. In a digital version the same strategy can isolate lights, shadows or a moving boat. Keep a list of which parts must change together.
:::

::: definition Registration {#layers-2}
**Registration** keeps layers aligned to a common coordinate system from frame to frame. Put the same origin and a pair of reference marks on every source drawing. A planned pan changes offsets in a controlled way. A misplaced scan can introduce an unplanned jump that affects only one layer.
:::

::: definition Overscan in a layout {#layers-3}
Here **overscan** is additional painted image outside the visible gate, reserved for camera or layer movement. Count left and right allowances independently. A one-way move beginning flush against the left edge can use all its horizontal allowance on the right.
:::

::: theorem Minimum width for one-way travel {#layers-4}
A 1920-pixel gate moving across a layer by $d$ nonnegative pixels requires at least $1920+\lceil d\rceil$ whole pixels of artwork under ideal sampling.
:::

::: proof
At the start the visible span is zero to 1920. At the end it is $d$ to $1920+d$. Every intermediate window lies inside the total span from zero to $1920+d$. A fractional requirement rounds upwards because removing any fraction of needed coverage can expose a gap.
:::

::: example Three different orders {#ex-layers-1}
For front travel 120 pixels, middle rate 55% and rear rate 20%, what widths should the artist prepare?
::: solution
Travel is 120, 66 and 24 pixels. Add each to 1920 to get 2040, 1986 and 1944 pixels. Each percentage is measured against the foreground travel, so the rear travels 24 pixels independently of the middle setting.
:::
:::

::: widget layers
move: 120
middle: 55
back: 20
caption: Play the three strips and watch the static outlines of the gates. Increase the front move to 125 pixels. Predict 68.75 pixels of middle travel, then check why its required width reads 1989. Save a comparison and change only the rear percentage. Which widths remain unchanged?
:::

## Look beyond the end position {#section-2}

At a layout handover, send the starting gate position along with the width. A painter who receives only a wider canvas might centre the initial view by habit. Half the extra art would then lie behind a move that needs every spare pixel in front of it.

::: example A fractional movement {#ex-layers-2}
Set the foreground to 150, middle to 55% and rear to 25%. Find the smaller two widths.
::: solution
The middle travels 82.5 pixels, requiring 83 extra and a width of 2003. The rear travels 37.5 pixels, requiring 38 extra and a width of 1958. Round the travel allowance after multiplication.
:::
:::

::: example The camera returns {#ex-layers-3}
A gate moves 120 pixels right and then returns exactly to its starting point. Is a 1920-pixel painting sufficient?
::: solution
No. At the furthest position the right edge reaches 2040. The return reuses the same region, so a width of 2040 covers both legs. Adding both travel distances would overestimate the requirement.
:::
:::

::: quiz
At fixed foreground travel, what changes if the rear rate is set to zero?

- [ ] All motion stops.
- [ ] Middle travel doubles.
- [x] The rear needs only the base gate width.
::: solution
The rear travel becomes zero, independent of the two other layers.
:::
:::

::: example Pan both ways {#ex-layers-4}
A separate shot looks 40 pixels left and 75 right of the starting gate. How should the extra art be distributed?
::: solution
The window ranges from −40 at its leftmost to 1995 at its rightmost edge. Supply 40 pixels on the left and 75 on the right. Total width is 2035 pixels, with the starting gate inset 40.
:::
:::

::: application A moving peg test
Make three paper strips at one tenth of the pixel figures in millimetres. For the default case mark a 192 mm gate on a separate sheet. Slide each strip under the gate by its scaled travel. Mark a post and the ferry prow where they align at the start. Predict their final separation and compare it with the drawing.
:::

::: warning The theoretical minimum assumes clean edges
Filtering, blur and rotation can draw samples from outside a nominal rectangle. A transparent corner in the painting may expose the next layer. Inspect extreme positions with the intended processing active and add a justified margin where necessary.
:::

::: history A transparent sheet in 1915
[Earl Hurd's 1915 patent](https://patents.google.com/patent/US1143542A/en) describes combining drawings on transparent material with other artwork. Reusing a background changes both the workload and the importance of keeping separate pieces aligned.
:::

::: summary
- Give every layer a shared origin.
- State which motion the percentages refer to.
- Round required coverage upwards.
- Check extremes throughout the shot.
:::

## Exercises {#exercises}

::: exercise Middle travel {#try-layers-1 level=1 check="66"}
What is 55% of 120 pixels in pixels?
::: solution
Multiply 120 by 0.55 to get 66.
:::
:::

::: exercise No movement {#try-layers-2 level=1 check="1920"}
At zero travel, how wide is the minimum layer in pixels?
::: solution
Only the 1920-pixel gate is required.
:::
:::

::: exercise Keep the ground steady {#try-layers-3 level=1}
Why mark the same origin on all layers?
::: solution
It makes deliberate offsets reproducible and accidental shifts easier to detect.
:::
:::

::: exercise Front allowance {#try-layers-4 level=2 check="2045"}
For 125 pixels of travel, how many pixels wide must the front be?
::: solution
Add 125 to 1920 for 2045.
:::
:::

::: exercise Round the correct way {#try-layers-5 level=2 check="1989"}
For 68.75 pixels of travel, what whole width covers the move?
::: solution
Add 69 pixels to 1920 for 1989.
:::
:::

::: exercise One strip catches another {#try-layers-6 level=2}
At middle 20% and rear 40%, which layer travels farther for positive front motion?
::: solution
The rear travels twice as far as the middle. This reverses the usual depth cue of a lateral camera move.
:::
:::

::: exercise A paper measurement {#try-layers-7 level=3}
In the default paper test how far do an aligned front post and middle prow separate in millimetres?
::: hint
Subtract before scaling.
:::
::: solution
Their travel differs by 54 pixels. At ten pixels per millimetre the separation is 5.4 mm.
:::
:::

::: exercise Fit a supplied painting {#try-layers-8 level=3}
A middle background is 1980 pixels wide. At front travel 150, what maximum middle percentage fits one-way motion?
::: hint
Subtract the gate width first.
:::
::: solution
The allowance is 60 pixels. Divide 60 by 150 to get 40%. A higher setting would expose an unpainted region.
:::
:::

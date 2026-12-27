Sketch the opening of *The Last Lamp* on a strip of paper. The cart must enter on the left, travel to the right and still have somewhere to go when the shot ends. Before choosing a lens, underline the stretch of pier the audience needs to see. A drawing describes the frame beautifully. To rebuild it in a camera, someone needs a width, a measuring plane and a place to stand.

## Draw the limiting rays {#section-1}

::: definition Active width {#view-1}
The **active width** $w$ is the horizontal span of the recording area used for this picture. Measure it after any windowing or planned side crop. The outside dimensions of the camera and the width of an unused sensor region tell us little about the finished frame.
:::

::: definition Horizontal field of view {#view-2}
The full horizontal angle $\theta$ lies between rays to the left and right edges through the projection centre. In this centred rectilinear model straight lines project to straight lines. Use a focal length $f$ in the same units as $w$. The lab labels both in millimetres.
:::

::: theorem Coverage at a mark {#view-3}
On a plane parallel to the image plane at forward distance $d$, the visible width is $W=dw/f$. The corresponding angle is $\theta=2\arctan(w/(2f))$.
:::

::: proof
Draw the central axis and one edge ray from above. Half the sensor makes a right triangle with opposite side $w/2$ and adjacent side $f$. The matching triangle in the set has opposite side $W/2$ and adjacent side $d$. The two ratios are equal to $\tan(\theta/2)$. Solve once for $W$ and once for the angle. If $d$ is in metres then $W$ comes out in metres because $w/f$ is dimensionless.
:::

::: example The first camera mark {#ex-view-1}
At a practice mark 5 m away, how much of a painted backdrop fits on a 36 mm gate with a 50 mm lens?
::: solution
Coverage is $5(36/50)=3.6$ m. The angle is $2\arctan(0.36)\approx39.60^\circ$. Mark the backdrop 1.8 m to each side of the axis. This gives a useful check on a virtual camera's field setting.
:::
:::

::: widget view
width: 36
focal: 50
distance: 5
caption: Compare the starting frame with a distance of 10 m. Predict which of the three readings should double. Return to 5 m and change the width to 18 mm. Try to recover both original measurements by adjusting only the focal length. Read the ruler values because the diagram rescales to fit.
:::

## Carry a board into a second format {#section-2}

::: example Match two formats {#ex-view-2}
The second camera uses 18 mm of width. What focal length restores the first camera's horizontal frame from the same position?
::: solution
Preserve $w/f=0.72$. Solving $18/f=0.72$ gives 25 mm. Both cameras see the same edges in this model. Their depth of field can still differ when aperture and viewing conditions enter the calculation.
:::
:::

::: example Leave room for motion {#ex-view-3}
A 0.6 m cart travels 2.4 m across a plane 5 m away. The board reserves 0.4 m at each end. Can a 50 mm lens on 36 mm width cover the entire action?
::: solution
The envelope spans $0.6+2.4+0.8=3.8$ m. The lens gives only 3.6 m. At this position the longest suitable focal length is $5(36)/3.8\approx47.37$ mm. Try 45 mm to cover 4 m and centre the envelope.
:::
:::

::: example Look up as well as across {#ex-view-4}
At 4 m horizontal coverage, will a 2.4 m upright post fit in a square-pixel 16 by 9 frame on that plane?
::: solution
The vertical span is $4(9/16)=2.25$ m. Recentring cannot fit both ends. At least $2.4(16/9)\approx4.27$ m of horizontal coverage is needed if the post and the image plane stay parallel.
:::
:::

## Test the first and last frames {#section-3}

::: application Mark the floor plan
Draw the two limiting rays on a plan. Place one paper silhouette at the first cart position and another at the last. Check the outer edges of the wheels and the highest point of the lamp. If the route angles away, measure coverage separately at each depth. For shot A check frames 0 and 95, then scrub the turn of every wheel through the intervening frames.
:::

::: warning A reported angle needs an axis
Some tools ask for a vertical or diagonal field. A number entered on the wrong axis can produce a plausible but unusable match. The lab also omits anamorphic squeeze, lens distortion and focus breathing. Confirm the result against an actual frame grid in the intended recording mode.
:::

::: history Photograph, then project (1895)
In June the Lumière brothers demonstrated the Cinématographe in Lyon to delegates who could see themselves on film shortly after being photographed. Capturing and presenting the view belonged to one process. See [The Lumière brothers](https://blog.scienceandmediamuseum.org.uk/the-lumiere-brothers-pioneers-of-cinema-and-colour-photography/).
:::

::: quiz
Which change affects horizontal coverage while leaving the angle unchanged?

- [ ] Halve the active width alone
- [ ] Double the focal length alone
- [x] Double the distance to the plane
::: solution
The angle depends on the width-to-focal-length ratio. The plane intercepts a wider section of the same cone farther away.
:::
:::

Move the viewpoint while holding the cart's screen size in [[camera/perspective]].

::: summary
- Record the active gate and the axis of the field angle.
- Measure coverage on a named plane.
- Fit the full moving outline with margins at both ends.
:::

## Exercises {#exercises}

::: exercise {#try-view-1 level=1 check="3"}
Find horizontal coverage in metres for a 24 mm gate, 40 mm lens and 5 m distance.
::: solution
The gate-to-lens ratio is $24/40=0.6$. Multiply by 5 to get 3 m.
:::
:::

::: exercise {#try-view-2 level=1 check="60"}
Which focal length in millimetres covers 3 m at 6 m on a 30 mm gate?
::: solution
Rearrange to $f=dw/W=6(30)/3=60$ mm.
:::
:::

::: exercise {#try-view-3 level=1 check="9"}
A 16 by 9 picture covers 16 m horizontally. Find vertical coverage in metres on the same plane.
::: solution
The height is $16(9/16)=9$ m.
:::
:::

::: exercise {#try-view-4 level=2}
A 36 mm gate loses 10 percent from each side. Find the effective width and the lens matching an uncropped 50 mm view.
::: solution
The retained fraction is 0.8. Width becomes 28.8 mm and preserving the angle needs $0.8(50)=40$ mm at the same viewpoint.
:::
:::

::: exercise {#try-view-5 level=2}
Does halving focal length exactly double the field angle? Test $w=36$ mm and $f=36$ mm.
::: solution
The angles are $2\arctan(0.5)\approx53.13^\circ$ and $2\arctan(1)=90^\circ$. Coverage doubles, while the inverse tangent makes the angle change nonlinear.
:::
:::

::: exercise {#try-view-6 level=2}
A 4 m span must include 0.5 m of extra space at each end. At 5 m distance with 25 mm active width choose between 24 and 30 mm.
::: solution
The design needs 5 m. The 24 mm lens covers $125/24\approx5.21$ m. The 30 mm option covers 4.17 m. Choose 24 mm.
:::
:::

::: exercise {#try-view-7 level=3}
A post is 2 m right of the axis at 5 m depth. A second is 3 m left at 9 m. Find the longest centred lens on a 36 mm gate that includes both.
::: hint
Compare each offset divided by depth.
:::
::: solution
The larger absolute slope is $2/5=0.4$, so $18/f$ must be at least 0.4. The limit is 45 mm. A little shorter leaves clearance around the first post.
:::
:::

::: exercise {#try-view-8 level=3}
A 16 by 9 virtual camera needs a 60 degree horizontal field but accepts only a vertical angle. What should you enter?
::: hint
Work with half-angle tangents.
:::
::: solution
At unit distance the width is $2\tan30^\circ$. The height is $9/16$ of that. Enter $2\arctan((9/16)\tan30^\circ)\approx35.98^\circ$ and verify the edges with a grid.
:::
:::

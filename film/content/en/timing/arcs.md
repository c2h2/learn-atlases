A loose brass bearing springs from a wheel and lands on the pier. The animator draws a pleasing arch and spaces the bearing at equal distances along it. Playback feels oddly mechanical. In a side view of free flight, the horizontal steps should be equal, while the upward steps shorten and then reverse. Equal distances along the curve give a different performance.

## Pick a physical reference {#section-1}

::: definition Arc of motion {#arcs-1}
An **arc** is the path traced by a chosen point. Track the centre of the bearing in a fixed side view. Take the floor-contact centre height as $y=0$ and measure upward as positive. The centre then returns to zero at landing, even though its physical height above the board is one radius.
:::

Treat the throw as a reference for drawing. Ignore drag, spin forces, bounce and perspective. Use $g=9.81$ metres per second squared. The forward launch speed is $u$ and the upward speed is $v$. A release and a landing at the same level let us check the shape without guessing the height of an unseen ledge.

::: definition Frame sample {#arcs-2}
A **sample** at frame $i$ is the position evaluated at $t=i/r$ for frame rate $r$. A continuous event such as the apex may fall between samples. A drawing chart records only the positions that will actually appear.
:::

::: example Place a quarter-second drawing {#ex-arcs-1}
At 24 fps use $u=3$ and $v=4$ metres per second. Where is the centre on frame 6?
::: solution
Six intervals give 0.25 seconds. Horizontal travel is $3\times0.25=0.75$ m. The vertical displacement is $4\times0.25-4.905\times0.25^2$, about 0.693 m. At 100 pixels per metre this is 75 pixels right and 69.3 pixels up from release.
:::
:::

## Derive the contact time {#section-2}

::: theorem Equal-level flight {#arcs-3}
During free flight, the centre follows the equations below. For positive $v$, the return to the initial height occurs at $T=2v/g$. The horizontal range is $uT$ and the peak height is $v^2/(2g)$.
:::

$$
x(t)=ut,\qquad y(t)=vt-\tfrac12 gt^2.
$$

::: proof
Horizontal speed stays constant. Vertical speed falls from $v$ to $v-gt$, giving mean vertical speed $v-gt/2$ over the elapsed time. Multiply by $t$ to get height. Factoring $y=t(v-gt/2)$ gives the two zeroes. Vertical speed vanishes at $v/g$, halfway through flight. Substituting that time into the height gives the peak.
:::

::: example Is frame 10 the peak? {#ex-arcs-2}
For the same release, compare the mathematical apex with the drawing nearest to it.
::: solution
The apex occurs at $4/9.81$ seconds, or frame 9.786. Its height is about 0.81549 m. Frame 10 gives 0.81510 m and frame 9 gives 0.81023 m. The higher sampled drawing is very close to the true peak, yet its vertical speed has already turned downward.
:::
:::

::: widget arcs
speed: 3
rise: 4
caption: Start at horizontal speed 3 and upward speed 4. Save the readings and double only the horizontal speed. Predict the effect on height, range and contact frame. The plot rescales both axes together, so use the numbers to judge actual height.
:::

## Resolve the frame at impact {#section-3}

::: example A sample below the deck {#ex-arcs-3}
At 24 fps the calculated contact is at frame 19.572. What should be drawn at frame 20 if the bearing sticks?
::: solution
Frame 19 is still about 0.0925 m above contact height. The extended free-flight formula puts frame 20 about 0.073 m below it. Stop the free trajectory at $x=3T\approx2.446$ m, $y=0$ and hold that location on frame 20. Continuing horizontally to $x=2.5$ would imply a slide.
:::
:::

::: example Hit a specified frame {#ex-arcs-4}
A storyboard calls for a return at exactly frame 24 and a horizontal span of 4 m. Find the two initial speeds for a 24 fps reference.
::: solution
The elapsed time is one second. Set $v=gT/2=4.905$ m/s and $u=4/T=4$ m/s. The rise is about 1.226 m. If the headroom in the composition is only one metre, one of the timing, scale or physical assumptions has to change.
:::
:::

::: warning
A core flying from a low cart to a high tower has different endpoint heights. Its animated path may also use a designed force. The equal-level bearing model cannot supply the timing of that shot without further assumptions.
:::

::: application Overlay check
Plot the sampled centres on transparent paper. Align them with a side-view sketch. In image coordinates where rows increase downward, subtract the scaled height from the row of the release point. Make a second sheet with the arc deliberately exaggerated and compare how much the contact timing shifts.
:::

::: history A studio exercise in observation
The [Animation fundamentals, simple bouncing ball](https://studio.blender.org/training/animation-fundamentals/5d70d714521d407842bf90fd/) lesson uses a bouncing ball to study motion. Follow only the approach to the first contact to isolate the arc discussed here. Each rebound would start another interval with its own initial velocity.
:::

::: quiz
In the fixed side view, which spacing remains constant throughout free flight?

- [ ] Vertical spacing
- [x] Horizontal spacing
- [ ] Distance along the arc
::: solution
Gravity changes the vertical component while the horizontal speed stays fixed.
:::
:::

::: summary
- Track a consistent centre point.
- Separate the continuous path from its sampled drawings.
- Use the correct floor level.
- Change the motion law at contact.
:::

## Exercises {#exercises}

::: exercise {#try-arcs-1 level=1 check="1/4"}
When is frame 6 in seconds at 24 fps with frame 0 at release?
::: solution
Divide 6 by 24 to get 0.25 seconds.
:::
:::

::: exercise {#try-arcs-2 level=1 check="1/8"}
With $u=3$ m/s, find the horizontal step in metres at 24 fps.
::: solution
One interval covers $3/24=0.125$ m.
:::
:::

::: exercise {#try-arcs-3 level=1 check="20"}
Contact occurs at frame 19.572. Which integer frame first shows the stopped bearing?
::: solution
Use the first integer at or beyond contact, which is 20.
:::
:::

::: exercise {#try-arcs-4 level=2 check="2"}
Horizontal speed doubles and upward speed stays fixed. By what factor does range change?
::: solution
Time is unchanged. Doubling horizontal speed doubles range.
:::
:::

::: exercise {#try-arcs-5 level=2 check="4"}
Upward speed doubles. By what factor does peak height change?
::: solution
Height is proportional to the square of the upward speed, so it quadruples.
:::
:::

::: exercise {#try-arcs-6 level=2}
Why should a centre mark remain one radius above the visible floor at contact?
::: solution
The drawn outline extends a radius below its centre. Placing the centre on the floor line buries half the bearing.
:::
:::

::: exercise {#try-arcs-7 level=3}
Derive the change in vertical spacing from one interval to the next.
::: hint
Substitute $t=i/r$ and difference twice.
:::
::: solution
The first difference is $v/r-g(2i+1)/(2r^2)$. Subtract consecutive differences to obtain $-g/r^2$. This is constant under uniform gravity.
:::
:::

::: exercise {#try-arcs-8 level=3}
A landing surface is 0.5 m higher than launch. How would you decide whether a descending contact exists?
::: solution
Compare peak height with 0.5 m. If it exceeds the height, solve $vt-gt^2/2=0.5$ and select the later positive root. Check that the horizontal position actually lies on the surface.
:::
:::

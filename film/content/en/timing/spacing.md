Set the lamp cart 240 pixels from its destination. Give it exactly half a second to get there. In one pass it moves like a conveyor belt. In a second pass it struggles to get started, rushes across the middle and eases to a stop. The drawings at the ends and the elapsed time agree. The difference is in the gaps between drawings.

## Place the endpoints on a clock {#section-1}

::: definition Timing {#spacing-1}
**Timing** assigns an instant to a specified pose or event. For a shot sampled at $r$ frames per second, the time between poses on frames $i$ and $j$ is $(j-i)/r$ seconds. Include both pose indices when listing drawings and count the spaces between them when measuring elapsed time.
:::

::: example Thirteen marks in half a second {#ex-spacing-1}
The cart starts on frame 0 and reaches its stop on frame 12 at 24 fps. How many positions should appear on a spacing chart?
::: solution
List positions 0 through 12, giving thirteen samples and twelve intervals. The stop pose occurs at half a second. If all thirteen samples are each displayed for one frame, playback includes a further frame of exposure at the stop.
:::
:::

::: definition Spacing {#spacing-2}
The **spacing** of a tracked point is its signed displacement $\Delta x_i=x_{i+1}-x_i$ between adjacent samples. On a horizontal path, a larger positive spacing gives a larger mean rightward speed over one frame interval. Select a consistent point such as the axle. A mark on the rim also rotates.
:::

::: example Audit a note from the director {#ex-spacing-2}
The director asks for a first spacing of 4 pixels and a final spacing of 4, keeping the 240-pixel path and twelve intervals. Can all other spacings stay at 20?
::: solution
That would cover $4+10\times20+4=208$ pixels. The ten interior steps must cover 232 pixels, averaging 23.2 each. A slower departure and arrival require some faster middle steps.
:::
:::

## Build a controllable ease {#section-2}

::: theorem Fixed travel {#spacing-3}
For any ordered positions, all signed spacings add to the difference between the final and initial positions. Moving an interior pose changes the distribution of travel while preserving its signed total.
:::

$$
\sum_{i=0}^{N-1}(x_{i+1}-x_i)=x_N-x_0.
$$

::: proof
Each interior coordinate appears once with a plus sign and once with a minus sign. Moving $x_4$ to the right by three pixels adds three to the preceding step and removes three from the following step. If a step reverses direction, total distance travelled can grow even while the signed sum stays constant.
:::

Use a normalised time $u=i/N$. The linear path uses fraction $u$ of the travel. The cubic $3u^2-2u^3$ has a flat tangent at both ends. Blend them with a fraction $e$ between zero and one. An ease setting of 75% means $e=0.75$.

$$
x_i=240\left[(1-e)u+e(3u^2-2u^3)\right].
$$

::: widget spacing
frames: 12
ease: 75
caption: With twelve intervals, save the straight path at zero ease. Set the blend to 100% and play. Look at the first two marks and the pair near the centre. Predict where the edited cart catches up with the linear one. Both rows use the same clock.
:::

::: example The first eased step {#ex-spacing-3}
Find the first step at full ease with twelve intervals.
::: solution
Substitute $u=1/12$ to obtain $240(3/144-2/1728)$, about 4.72 pixels. The straight path advances 20. At $u=1/2$ the cubic gives $1/2$, so both carts reach 120 pixels together. The end speed of a continuous curve can vanish even though the last sampled step still has length.
:::
:::

For a pencil test, mark every third drawing with a different colour. With twelve intervals these marks divide the path into four equal time blocks. Comparing their lengths is often easier than estimating the difference between two tiny gaps at the beginning of the move.

## Read the performance {#section-3}

::: example Repair a hitch {#ex-spacing-4}
Consecutive axle coordinates are 70, 92, 91 and 119 pixels during a push that should move only forward. Find a minimal intervention.
::: solution
The spacings are 22, −1 and 28. The middle step reverses. Moving 91 to 93 removes the reversal but leaves a one-pixel hesitation. If no hesitation is intended, redistribute both middle marks near thirds of the 49-pixel span, around 86 and 103.
:::
:::

::: warning
A spacing chart measures motion in its chosen coordinate system. A tracking camera can keep the axle almost stationary while the cart accelerates in the world. Draw a second chart relative to a fixed pier post before revising the performance.
:::

::: application Flip test
Draw both paths on tracing paper at one-quarter scale. Hide the charts and flip the poses at a regular beat. Ask which cart seems heavier and when that impression first appears. Keep the answer as a performance observation. Mass cannot be recovered from this screen path alone.
:::

::: history Photographs as intervals (1887)
Eadweard Muybridge published Animal Locomotion. A sequence of still photographs lets an animator compare how far an identifiable point travels between successive observations. See [Animal locomotion, a photographic plate](https://www.loc.gov/item/92502807).
:::

::: quiz
An interior mark moves right by 5 pixels. Which signed spacings change?

- [ ] All increase by 5
- [x] The preceding step grows by 5 and the following one shrinks by 5
- [ ] Only the following one changes
::: solution
The coordinate is the end of one interval and the start of the next.
:::
:::

::: summary
- Count intervals for elapsed time.
- Track a stable point in a named coordinate system.
- Balance slow ends with faster motion elsewhere.
- Check a curve by sampling it at real frame times.
:::

## Exercises {#exercises}

::: exercise {#try-spacing-1 level=1 check="13"}
How many marked positions bound twelve successive intervals?
::: solution
The first mark plus twelve new endpoints gives thirteen.
:::
:::

::: exercise {#try-spacing-2 level=1 check="20"}
Find uniform spacing in pixels for 240 pixels over twelve intervals.
::: solution
Divide 240 by 12 to obtain 20.
:::
:::

::: exercise {#try-spacing-3 level=1 check="1/2"}
Find elapsed seconds from frame 4 to frame 16 at 24 fps.
::: solution
There are twelve intervals. Their duration is $12/24=0.5$ seconds.
:::
:::

::: exercise {#try-spacing-4 level=2 check="480"}
Find mean speed in pixels per second for a 240-pixel journey in half a second.
::: solution
Divide 240 by 0.5 to get 480 pixels per second.
:::
:::

::: exercise {#try-spacing-5 level=2}
Show that the blend at halfway is independent of $e$.
::: solution
Both component functions give 0.5, and the weights sum to one. The position is 120 pixels.
:::
:::

::: exercise {#try-spacing-6 level=2}
The path passes through 0, 12, 9 and 20. Find travel distance and displacement.
::: solution
Absolute steps total $12+3+11=26$. Signed steps give 20. The reverse step explains the difference.
:::
:::

::: exercise {#try-spacing-7 level=3}
Derive the cubic used here from endpoints zero and one and flat end slopes.
::: hint
Write $au^3+bu^2+cu+d$.
:::
::: solution
The start gives $c=d=0$. The end gives $a+b=1$ and $3a+2b=0$, so $a=-2$ and $b=3$.
:::
:::

::: exercise {#try-spacing-8 level=3}
The middle drawing is shifted 10 pixels earlier along the path and now produces a visible bump. What should you inspect?
::: solution
Compute the changes to both adjacent spacings, then compare them with their neighbours. Move a small cluster of drawings together if one corrected point merely pushes the abrupt change one frame away.
:::
:::

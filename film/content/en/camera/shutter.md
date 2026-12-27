Pause a moving test of the light core leaving the cart. A long amber streak tells us which way it is travelling, but the moment of separation is almost invisible. Shorten the streak too far and the object seems to jump across the gap. To choose a useful compromise, draw two distances on one frame. One is the distance travelled between successive samples. The other is the distance recorded during the open part of each sample.

## A sector of one revolution {#section-1}

::: definition Frame period {#shutter-1}
At a capture rate $F$ in frames per second, the time between corresponding instants of two successive frames is $T=1/F$ seconds. A position measured at the start of every frame and a position measured at the middle of every frame describe different sampling phases. Keep the same phase for comparisons.
:::

::: definition Shutter angle {#shutter-2}
An angle $\theta$ in degrees represents the fraction $\theta/360$ of a revolution available for exposure. Imagine a disc making one turn per frame. An electronic or virtual shutter can use the same convention without a rotating part. Here exposure is uniform over a single continuous interval.
:::

::: theorem Travel during one exposure {#shutter-3}
For constant image speed $v$ in pixels per second, open time is $t=\theta/(360F)$ and exposed travel is $b=vt$. The step between frames is $p=v/F$.
:::

::: proof
Multiply the frame period by the open fraction. During that time a point travelling in a straight line covers $vt$ pixels. Over the full period it travels $vT$ pixels. For nonzero motion their ratio is $b/p=\theta/360$. Changing angle at fixed frame rate changes the fraction of the path recorded while the frame spacing stays fixed.
:::

::: example Read a pair of rulers {#ex-shutter-1}
At 24 fps, a 180 degree shutter and 480 px/s, what do the frame step and exposed travel measure?
::: solution
One period lasts about 41.667 ms. Half of it gives $1/48$ s or 20.833 ms. The frame step is $480/24=20$ px and exposed travel is $480/48=10$ px. The remaining ten pixels of travel occur between exposures.
:::
:::

::: widget shutter
angle: 180
fps: 24
speed: 480
caption: Keep 480 px/s. Compare 180 and 90 degrees at 24 fps. Predict whether the dashed frame-step marker moves. Now return to 180 degrees and set 48 fps. Find two settings with identical open times but different positions of that marker.
:::

## Choose what the audience must resolve {#section-2}

::: example A latch six pixels wide {#ex-shutter-2}
In a practice insert a moving notch is six pixels wide. Set a working limit of three pixels of exposed travel. At 360 px/s and 24 fps, what is the largest permissible angle?
::: solution
The frame step is 15 px. We require $15\theta/360\leq3$, so $\theta\leq72^\circ$. Among 15-degree increments, 60 degrees gives 2.5 px and 75 degrees gives 3.125 px. Test 60 degrees first.
:::
:::

::: example The size of a streak {#ex-shutter-3}
A bright rectangular core projects to 12 px along the direction of travel and moves 8 px while exposed. How wide is the full region it touches?
::: solution
The union of all positions has width $12+8=20$ px. The region covered for the entire exposure has width $12-8=4$ px. The partially covered ends fade because their exposure fractions decrease. The 8 px reading describes movement alone.
:::
:::

::: example Match open time when the rate changes {#ex-shutter-4}
A practice take uses 24 fps and 144 degrees. Which angle at 60 fps preserves open time?
::: solution
The original exposure is $144/(360\cdot24)=1/60$ s. At 60 fps this takes the complete frame period, or 360 degrees. Any higher capture rate would need an exposure longer than one period. Check the actual camera's available time.
:::
:::

## Test the arc in motion {#section-3}

::: application Sample the fastest section
For shot E, mark the centre of the core on five consecutive drawings during its fastest passage. Measure the longest step on the delivery grid. Use half of that distance as a first estimate for a 180 degree exposure. Render a short test with several evenly spaced time samples per exposure and repeat with twice as many. Watch the latch separating and the core landing at full speed before freezing any frame.
:::

::: warning A turning point breaks the shortcut
A point can reverse during an exposure and finish where it began. Zero endpoint displacement then hides a visible streak. Trace the intervening path for rotation, acceleration or camera shake. A rolling sensor also samples different rows at different times. The lab uses the same interval across the frame.
:::

::: history More time with stationary film (1953)
ARRI describes a shorter transport phase in the 1953 ARRIFLEX 35 IIA. This allowed the shutter opening to increase from 120 to 180 degrees. At a fixed frame rate that gives one and a half times the exposure duration. See [ARRIFLEX 35 series](https://www.arri.com/en/learn/legacy-analog-cameras/older-arriflex-cameras/arriflex-35-series).
:::

::: quiz
Which adjustment halves exposed travel while preserving frame step at fixed image speed?

- [ ] Double frame rate
- [ ] Halve frame rate
- [x] Halve shutter angle
::: solution
Angle changes open time without changing the time between frame starts.
:::
:::

Bring the lost light into [[camera/exposure]] when changing the shutter.

::: summary
- Write capture rate and shutter angle together.
- Measure travel in the final pixel grid.
- Check the full path and play the movement at delivery speed.
:::

## Exercises {#exercises}

::: exercise {#try-shutter-1 level=1 check="20"}
At 25 fps and 180 degrees, calculate open time in milliseconds.
::: solution
Half of $1000/25=40$ ms gives 20 ms.
:::
:::

::: exercise {#try-shutter-2 level=1 check="30"}
A point moves at 720 px/s at 24 fps. Find the frame step in pixels.
::: solution
Divide $720/24=30$ px.
:::
:::

::: exercise {#try-shutter-3 level=1 check="6"}
For a 24 px frame step and a 90 degree shutter, find exposed travel in pixels.
::: solution
One quarter of 24 is 6 px.
:::
:::

::: exercise {#try-shutter-4 level=2}
Choose a shutter angle for 4 px of travel at 480 px/s and 30 fps.
::: solution
The frame step is 16 px. Use $360(4/16)=90^\circ$.
:::
:::

::: exercise {#try-shutter-5 level=2}
A 48 fps take plays every captured frame at 24 fps. How long does one second of captured action last? Does each recorded streak change length?
::: solution
The 48 frames occupy two seconds. Each frame keeps its recorded pixels, so the streak lengths remain fixed.
:::
:::

::: exercise {#try-shutter-6 level=2}
A camera follows a point at 300 px/s while the point alone would travel right at 420 px/s. Estimate travel at 180 degrees and 24 fps for motion in the same direction.
::: solution
Relative speed is $420-300=120$ px/s. Multiply by $1/48$ s to get 2.5 px.
:::
:::

::: exercise {#try-shutter-7 level=3}
Can a point travelling 960 px/s have a step of at most 20 px and exposed travel of exactly 8 px? Give a rate and angle.
::: hint
Choose the lowest rate satisfying the step condition first.
:::
::: solution
The minimum rate is 48 fps. Its 20 px step needs an open fraction $8/20$, giving 144 degrees. Alternatively 60 fps and 180 degrees give a 16 px step and 8 px of travel.
:::
:::

::: exercise {#try-shutter-8 level=3}
A dot travels 7 px right and returns 7 px left during one exposure. Compare net displacement, path length and the horizontal span of its trace.
::: hint
Draw the extreme positions.
:::
::: solution
It ends at its starting point, giving zero displacement. The path length is 14 px. A point-sized mark covers a 7 px interval, traversed twice. Its brightness pattern also depends on the speed along that interval.
:::
:::

Pause a video of a spinning desk fan. The labels on the blades are legible, yet a straight blade seems to curl around the hub. A long exposure usually makes a moving edge fuzzy. Here the edge can be crisp all the way along the curve. Try assembling a photograph from thin strips of many different pictures and you can reproduce the effect.

## Two times inside a single frame

:::definition Row exposure
The **row exposure time** is the interval over which a row of pixels accumulates light. With a **global shutter**, all rows can integrate over the same interval. Reading out the stored values later in a sequence can still preserve that common exposure time.
:::

:::definition Rolling scan
A **rolling shutter** starts successive rows at different times. Here the **scan span** $T$ is the time from the first row’s exposure midpoint to the last row’s midpoint. Every row can have the same duration while its midpoint shifts. Neighbouring exposures can overlap.
:::

Imagine a sensor with 101 rows numbered 0 to 100. A scan spanning 10 milliseconds separates adjacent midpoints by only 0.1 ms. If every row collects light for 1 ms, about ten rows are exposed at once during the middle of the scan. A short exposure by itself tells you very little about how far apart the top and bottom samples are.

:::example When was the middle recorded?
In this 101-row image, the first row has its midpoint at 2 ms. When does row 75 reach its midpoint?
:::solution
There are 75 intervals of 0.1 ms from row zero. Add 7.5 ms to 2 ms to obtain 9.5 ms. The last row reaches its midpoint at 12 ms.
:::
:::

## How far does the fan turn?

:::theorem Angle as a function of row
Let $q$ be the fraction of the way down the scanned rows, from zero to one. For rotation at $n$ revolutions per minute and scan span $T$ in milliseconds, the blade angle in degrees is $\theta(q)=\theta_0+0.006nTq$.
:::

:::proof
The angular speed in degrees per second is $360n/60=6n$. A uniform scan reaches fraction $q$ after $Tq/1000$ seconds. Multiply speed by elapsed time and add the first row’s angle $\theta_0$. A negative speed reverses the angular change.
:::

:::example The opening frame
At 900 rpm with a scan of 16 ms and an initial angle of 20°, find the reference blade’s orientation at the top, middle and bottom.
:::solution
The fan makes 15 turns per second. Over 0.016 seconds it turns $0.24$ revolutions, or 86.4°. The orientations are 20°, 63.2° and 106.4°. These are the orientations of the whole fan at the three sampling times. Each row records only its own narrow slice.
:::
:::

:::widget shutter
title: Why do fan blades bend in a photograph?
rpm: 900
scan: 16
angle: 20
caption: Keep the fan paused. Set the scan to zero and compare the two pictures. Restore 16 ms, press Compare and reverse the speed to −900 rpm. Use Play to vary the starting orientation slowly. Follow one colour to see how slices of the same blade join.
:::

The drawing on the right computes a rotated outline for each horizontal row and keeps the intersections of that outline with the row. Positive rotation appears clockwise on the screen. The different colours let you follow a blade even when the shape of its recorded outline becomes hard to recognise.

:::example Matching distortions
What scan at 600 rpm gives the same row angles as 900 rpm over 16 ms?
:::solution
Keep the initial angle fixed and solve $600T=900(16)$. The result is 24 ms. The two speeds and two scans differ, yet the product controlling the distortion is identical.
:::
:::

## Separating blur from bending

:::example Two different kinds of motion
A real camera exposes each row for 0.2 ms while scanning over 16 ms. At 900 rpm, compare the motion during one exposure with the motion across the frame.
:::solution
The fan turns $0.006(900)(0.2)=1.08$° during one row’s exposure. The total turn across row midpoints is 86.4°, eighty times as large. Reducing row exposure to 0.1 ms halves the first angle while leaving the second unchanged.
:::
:::

:::warning The animation omits integration
Both drawings sample each row instantly. Real rows average light over a finite time and can show motion blur as well as distortion. The frame rate alone cannot determine the scan span. Some sensors also scan in different directions or use multiple segments.
:::

:::quiz
A camera pans sideways past an upright post. Each row is sampled almost instantaneously from top to bottom. What may happen?
- [x] The post can look tilted.
- [ ] The post must disappear.
- [ ] All rows must put the post in the same column.
:::solution
The horizontal image position changes as successive rows are recorded.
:::
:::

:::history Moving charge across a chip (1969)
Willard Boyle and George Smith invented the charge-coupled device. Electronic imaging made charge transfer and readout timing part of camera design. The timing of light collection and the timing of charge readout are separate design choices.
:::

## Where this leads

The same question about measurements between samples appears in [[sound/sampling]]. Return to [[cameras/aperture]] for the cost of shorter exposures.

:::summary
- A frame can contain measurements from many instants.
- At steady rotation, the turn across a scan depends on speed times scan span.
- Shorter row exposure reduces motion blur while row timing still controls bending.
:::

## Exercises

:::exercise {level=1 check="15"}
Convert 900 revolutions per minute to revolutions per second.
:::solution
Division by 60 gives 15 revolutions per second.
:::
:::

:::exercise {level=1 check="36"}
A fan rotates at 600 rpm for 10 ms. Give its turn in degrees.
:::solution
Use $0.006(600)(10)=36$ degrees.
:::
:::

:::exercise {level=1 check="0"}
With zero scan span, how many degrees separate the top and bottom sampling angles of a rotating fan?
:::solution
The samples are simultaneous, so the change is zero.
:::
:::

:::exercise {level=2}
The first and last of 1001 rows are sampled 20 ms apart. Find the interval between adjacent rows in microseconds.
:::solution
There are 1000 intervals. Each takes 0.02 ms, or 20 microseconds.
:::
:::

:::exercise {level=2}
An initial blade angle is 35°. At −600 rpm, what is its orientation halfway through a 10 ms scan?
:::solution
The change over 5 ms is −18°, leaving 17°.
:::
:::

:::exercise {level=2}
A stationary camera records a stationary fan. Can the rolling timing alone bend a blade?
:::solution
No. The blade occupies the same positions at every sampling time, so joining the rows preserves the shape.
:::
:::

:::exercise {level=3}
At 1200 rpm the permitted turn across a whole image is 18°. Find the longest allowable scan span.
:::hint
Use the first and last row midpoints.
:::
:::solution
Solve $0.006(1200)T=18$ to get $T=2.5$ ms. Shorter scans also meet the bound.
:::
:::

:::exercise {level=3}
A vertical line moves horizontally by 120 pixels each second. Describe the recorded shape under a 25 ms top-to-bottom scan with negligible row exposure.
:::hint
Find the horizontal shift as a function of the fraction scanned.
:::
:::solution
The bottom is shifted $120(0.025)=3$ pixels in the direction of travel relative to the top. Uniform timing and steady speed make the horizontal shift linear in row number, giving a slanted straight line.
:::
:::

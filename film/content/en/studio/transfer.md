Frame 383 shows a core in a lamp. At 384 it belongs to the moving layer. In the first instant of flight the two placements are so close that they can look like the same drawing. That is useful. We want to see a continuous object even as the production changes which piece of the scene controls it.

Select E in the workshop and turn on the shot loop. Watch the release once at speed. Pause and compare the last attached frame, the first free frame, the last free frame and the first seated frame. Check the centre, the size, the surrounding glow and the outline left in the cart. Continuity has several channels.

## Assign each frame to one owner {#section-1}

::: definition Local frame {#transfer-1}
A **local frame** counts from zero at the start of the shot. The corresponding sequence frame equals the shot’s sequence start plus that local index. In the approved edit E starts at frame 360 and contains local frames 0 through 95.
:::

::: definition Ownership switch {#transfer-2}
An **ownership switch** changes the transform or layer that supplies the position of an object. The cart supplies the core’s centre before release. The flight curve supplies it during transfer. The tower supplies it after arrival. Glow, reflections and small trailing particles have their own visibility rules.
:::

::: example Audit the switch frames {#ex-transfer-1}
E releases at local frame 24 and flies for 36 intervals. List the three local ranges and their equivalents in the approved sequence.
::: solution
The cart owns $[0,24)$ or $[360,384)$. The travelling core occupies $[24,60)$ or $[384,420)$. The tower owns $[60,96)$ or $[420,456)$. The four frames to inspect are therefore 383, 384, 419 and 420.
:::
:::

::: theorem No missing or duplicated core {#transfer-3}
With release $a$ and arrival $b$ satisfying $0\le a<b\le N$, the rules $i<a$, $a\le i<b$ and $b\le i<N$ assign every displayed frame $0\le i<N$ to exactly one owner. To show the core in its final seat in this shot, require $b<N$.
:::

::: proof
Split the frame indices at $a$. Split the second group again at $b$. Each boundary is included only by the group to its right. No index falls between groups. When $b=N$ the final group is empty, even though the transfer ends at the shot boundary in continuous time.
:::

## Match the moving path to the artwork {#section-2}

In `last-lamp.js` find `shotE` and `emberTrail`. The source uses a 1280 by 720 drawing with rows increasing downwards. At release the cart centre for the core is $(349,370)$. The tower seat is $(939,210.8)$. The flying core advances horizontally at a constant rate while a quadratic lift pulls it above the straight chord.

$$
\begin{gathered}u=\frac{i-24}{36},\\[3pt] x=349+590u,\\[3pt] y=370-159.2u-680u(1-u).\end{gathered}
$$

::: example Find a comparison frame {#ex-transfer-2}
Where should the core be halfway through the interval? Identify the actual sequence frame and the corresponding full-resolution coordinate.
::: solution
At local frame 42 the fraction is one half. The centre is $(644,120.4)$, 170 drawing units above the midpoint of the chord. Sequence frame 402 displays it. Multiply both coordinates by 1.5 for the master, giving approximately $(966,180.6)$ pixels.
:::
:::

::: example The highest point is later {#ex-transfer-3}
Does halfway also give the highest point of the path?
::: solution
Expand the row as $370-839.2u+680u^2$. The minimum row occurs where $1360u=839.2$, near $u=0.6171$. That is sequence time 406.21 frames. Inspect frame 406. The receiving socket is higher than the launch point, so the vertex moves away from halfway.
:::
:::

## Leave time for arrival {#section-3}

::: widget transfer
leave: 24
flight: 36
fade: 12
caption: In this planning sketch, set release to 24, flight to 36 and afterglow to 12. Note the room before frame 96. Try release 56 and flight 48. The missing arrival is an intentional consequence of that schedule. The afterglow control reserves a separate interval for the exercise. It does not rewrite the source film.
:::

::: example The landing falls outside the cut {#ex-transfer-4}
At 56 plus 48 the arrival is local frame 104. With twelve further frames of glow, how much must the action move?
::: solution
The requested end is 116, twenty frames past 96. A release at 36 with the same flight and glow brings the end exactly to 96. Alternatively reduce the flight while checking whether the faster pass still reads as the same object.
:::
:::

::: warning
The live editor rescales shot time. It samples the source at a fraction of the new length. At a length of 80 frames, the same quarter and five-eighths marks fall at local indices 20 and 50. Leaving the old indices in a review note would send a compositor to the wrong place.
:::

::: application Handoff to compositing
Prepare a four-frame contact sheet covering both switches. Beside each image write the owner and the expected centre. Inspect at normal speed after the still comparison. A one-frame absence produces a blink and a one-frame overlap can produce a doubled glow even when centres coincide. Finally step from sequence frame 455 to 456. The lens is lit on both sides of the cut, although the sweeping beam in F starts at zero intensity. Give the object and its effect separate visibility controls so a fade cannot erase the object.
:::

::: history From shot files to evidence
The project material collected in the [Open film catalogue](https://studio.blender.org/films/) gives examples of complete animated productions. In this short the equivalent evidence is a pair of drawing functions and an edit list. They make the handover reproducible at an exact frame.
:::

::: quiz
Local frame 60 belongs to which drawing in the approved handover?

- [ ] The departing cart core
- [ ] The last flight sample
- [x] The core seated in the beacon
::: solution
The flight excludes its out point. The tower includes that same frame.
:::
:::

::: summary
- Use local indices for animation and sequence indices for review.
- Make ownership ranges disjoint and complete.
- Check both the continuous path and its sampled endpoints.
- Reserve visible time after landing.
:::

## Exercises {#exercises}

::: exercise {#try-transfer-1 level=1 check="384"}
E starts at 360. Which sequence frame is local 24?
::: solution
Add 24 to 360 to get 384.
:::
:::

::: exercise {#try-transfer-2 level=1 check="420"}
Which sequence frame begins the seated state?
::: solution
The arrival index is $360+24+36=420$.
:::
:::

::: exercise {#try-transfer-3 level=1 check="36"}
How many seated frames fit before E ends?
::: solution
Frame 60 through 95 contributes 36 frames.
:::
:::

::: exercise {#try-transfer-4 level=2 check="644"}
At $u=0.5$, find the horizontal drawing coordinate.
::: solution
Add half of 590 to 349, giving 644.
:::
:::

::: exercise {#try-transfer-5 level=2 check="20"}
A release at 56, flight of 48 and glow of 12 exceed 96 by how many frames?
::: solution
Subtract 96 from 116 to get twenty.
:::
:::

::: exercise {#try-transfer-6 level=2}
Why can a bright reflection on the cart coexist with a single core in the tower?
::: solution
Light reaching another surface need not place a second physical emitter there. Check the empty mount and the moving direction of the illumination.
:::
:::

::: exercise {#try-transfer-7 level=3}
The new shot is 81 frames long. Which integer indices first meet the release and arrival thresholds?
::: hint
Use the smallest integer at or above each fractional boundary.
:::
::: solution
The thresholds are $81/4=20.25$ and $81(5/8)=50.625$. Release is first shown at 21 and seating at 51.
:::
:::

::: exercise {#try-transfer-8 level=3}
Recut D to 48 frames while leaving E unchanged. Give the two sequence switch indices and explain why the flight path stays the same.
::: solution
E now starts at 312. Add 24 and 60 to obtain 336 and 372. The path uses local time, so moving the start of E does not change the local drawings.
:::
:::

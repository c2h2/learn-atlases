The light core crosses the gap too quickly in a test shot. A reviewer asks to see the move at three-quarter speed. You make a slower copy, yet one frame of the arc seems to stick. Before changing the drawing, find out which source images the player actually displays. The answer depends on two frame rates as well as the speed control.

Use the diagram to map a short practice clip to a 24 fps sequence. Each dot represents one displayed output frame. Imagine a unique frame number printed on every source image so a repeated drawing can be distinguished from a repeated selection of the same frame.

## Separate elapsed time from frame number

:::definition Playback speed {#def-rate}
**Playback speed** is the amount of source time consumed per unit of output time. At 75% speed, one output second advances three quarters of a source second. The source frame rate determines how many images were sampled during that interval. Keep the declared source rate fixed when comparing speed settings.
:::

:::definition Nearest-frame sampling {#def-nearest}
**Nearest-frame sampling** chooses the available source index closest to the desired source position. This lab starts both counters at zero and resolves an exact half step toward the higher index. A horizontal run of dots means that the same source image is being held across output frames.
:::

:::example One second of motion
A 24 fps recording is played at 50% on a 24 fps timeline. How far through the source has the playhead travelled at the start of output frame 24?
:::solution
One output second has passed. At half speed the source position is half a second, or source frame 12. This describes a boundary. The first 24 output frames have indices 0 through 23.
:::
:::

## Map the output grid back to the source

:::theorem Source step and selection {#the-sample}
With source rate $F$ and speed setting $r$ expressed as a percentage number, source step per output frame is $k=rF/2400$. For output frame $j$, the selected index is $i_j=\lfloor jk+0.5\rfloor$.
:::

:::proof
Frame $j$ begins at $j/24$ seconds. Multiply by $r/100$ to find elapsed source seconds, then by $F$ for the source position. Group the constants to obtain $jk$. Adding one half before taking the floor rounds nonnegative values to the nearest integer with the stated tie rule.
:::

:::widget retime
title: Retime a clip
rate: 75
source: 24
length: 16
caption: Set Speed to 75%, Source rate to 24 and Output length to 16. Predict a step of 0.75 and inspect the orange repeats. Change Source rate to 48 and Speed to 50%. The points should climb by one with no repeats. Finally try 100% at 48 fps and inspect the skipped count.
:::

:::example The stutter at three-quarter speed
At the first settings, which source indices appear for output frames 0 through 7? Where is the first hold?
:::solution
The ideal positions are 0, 0.75, 1.5, 2.25, 3, 3.75, 4.5 and 5.25. Rounding gives 0, 1, 2, 2, 3, 4, 5, 5. Outputs 2 and 3 both use source 2. The picture pauses even if every source drawing is different.
:::
:::

:::example Slow motion with distinct images
Why can a 48 fps capture produce half-speed motion on this timeline with no repeated source index?
:::solution
Compute $k=50\times48/2400=1$. Each output frame uses the next recorded image. Twenty-four output frames show the first half second of source motion over one full second. Confirm that the camera actually captured distinct images at that rate.
:::
:::

## Inspect what gets left out

:::example A missing spark
At 48 fps and 100% speed the test displays sixteen output frames. A one-frame spark exists only on source frame 15. Does it survive?
:::solution
The step is two. The selected indices are even numbers from 0 through 30. Fifteen odd indices between the endpoints are skipped, including 15. Extend the designed spark across an adjacent sampled frame or revise the source animation and inspect the final render.
:::
:::

:::intuition Choose a motion treatment
Take a short original animation of a bright dot passing behind a post. Keep one copy sampled at the nearest frame. In a second, redraw or rerender the missing positions from the original motion path. If your editor offers frame blending or optical flow, compare a third version. Step through the entry and exit at the post. Look for double edges, invented shapes, disappearing details and uneven spacing. Watch at speed before choosing the version and record the exact speed and method for conform.
:::

:::quiz
Which pair gives a source step of one on a 24 fps timeline?
- [ ] 24 fps at 50%
- [x] 60 fps at 40%
- [ ] 48 fps at 100%
:::solution
Forty percent of 60 gives 24 source frames per output second.
:::
:::

:::warning The last dot is a sampled instant
The diagram counts skipped indices strictly between selected endpoints. It has no information about later unused material, shutter blur, variable frame rates or sound processing. A different rounding convention can change which frame is repeated without changing the requested speed.
:::

:::history Three ways to fill a time grid
[Adobe’s time interpolation guide](https://helpx.adobe.com/premiere/desktop/edit-projects/change-clip-speed/apply-time-interpolation-methods-to-adjust-clip-speed.html) distinguishes selecting recorded frames, blending nearby images and estimating motion to generate intermediate pictures. Each approach leaves different evidence at a moving edge.
:::

## Where this leads

Carry your selected source ranges and retime settings into [[finish/conform]].

:::summary
- Speed relates output seconds to source seconds.
- Both frame rates determine the source step.
- Equal adjacent indices indicate a repeated selection.
- Review short-lived details after the final sampling step.
:::

## Exercises

:::exercise Half speed {level=1 check="1/2"}
Find the source step for 24 fps at 50%.
:::solution
Half of 24 divided by 24 gives 0.5.
:::
:::

:::exercise Last output {level=1 check="15"}
A 16-frame output starts at zero. What is its last index?
:::solution
The last index is 15.
:::
:::

:::exercise Half-step tie {level=1 check="2"}
Which source index does position 1.5 select in the lab?
:::solution
The tie rounds upward to 2.
:::
:::

:::exercise Last source {level=2 check="11"}
At step 0.75 and 16 outputs, find the final selected index.
:::solution
Round $15\times0.75=11.25$ to 11.
:::
:::

:::exercise Repeated transitions {level=2 check="4"}
At those settings, how many adjacent transitions repeat an index?
:::solution
There are fifteen transitions, eleven advances by one and four repeats.
:::
:::

:::exercise Internal skips {level=2 check="7"}
At step two and eight outputs, how many indices are skipped inside?
:::solution
Seven transitions each skip one source index.
:::
:::

:::exercise Choose a capture rate {level=3}
At 80% playback which source rate gives exactly one source step per output frame?
:::hint
Set $k=1$.
:::
:::solution
Solve $0.8F/24=1$ for 30 fps. Verify that the source rate is interpreted as 30 in the editing session.
:::
:::

:::exercise Missing flash audit {level=3}
A flash survives in a nearest-frame preview but appears doubled after blending. How can you isolate the cause?
:::hint
Change one interpolation choice at a time.
:::
:::solution
Hold speed, source range and output rate fixed. Compare numbered source frames and the two decoded outputs around the flash. Blending can spread a bright sample over neighbours. Check an intentionally redrawn version if a single clean flash matters.
:::
:::

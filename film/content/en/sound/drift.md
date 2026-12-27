A camera watches a maker repair a brass wheel for twenty uninterrupted minutes. A separate recorder captures the workbench. The opening slate lines up. Near the end you hear the maker set down a tool after the hand has already left it. You move the recording earlier, then discover that the slate at the head has fallen apart. What would distinguish a bad starting mark from two clocks that disagree?

This practice take lasts much longer than the 24-second animation. Length helps reveal a small rate error. Keep the original recordings intact, pick one timeline as the reference and draw a simple table before trying to fix either file.

## Separate the intercept and the slope

:::definition Constant offset {#def-offset}
A **constant offset** moves every audio event by the same time relative to its picture partner. Recording start times or fixed processing delays can produce it. Keep the convention from the slate exercise. A positive offset means audio arrives late. List the picture and audio times separately so you can verify the subtraction later.
:::

:::definition Relative rate error {#def-ppm}
The **relative rate error** describes how quickly the audio timeline gains or loses duration against picture. One part per million, abbreviated ppm, corresponds to one additional microsecond per second when positive. Here a positive setting means that successive audio timestamps fall increasingly late. This definition refers to measured durations on the timeline.
:::

:::example A horizontal line
A tap is 20 ms late at the head, middle and tail. What is the simplest first correction?
:::solution
Advance the audio by 20 ms and remeasure. A flat series shows no evidence for changing the duration. If you shortened the whole take, the end would move by a different amount than the head.
:::
:::

## Predict the end before you listen

:::theorem Accumulated error {#the-drift}
For initial delay $b$ in milliseconds and rate error $p$ in ppm, the delay after $t$ minutes is $D(t)=b+0.06pt$ ms when the rate difference is constant. Subtracting the first delay from the last isolates the accumulated change.
:::

:::proof
Convert $t$ minutes to $60t$ seconds and apply the fractional error $p/10^6$. Multiply by 1,000 to express the result in milliseconds. The constant term enters only once because the two recording starts are fixed. The slope is $0.06p$ milliseconds per minute.
:::

:::widget drift
title: When two clocks drift
ppm: 50
minutes: 20
offset: 0
caption: At 50 ppm with zero initial delay, compare 20 and 40 minutes. Predict 60 and 120 ms. Add a 20 ms initial delay and examine the gap between the blue and orange lines at the end. Reverse the clock error to −50 ppm. Find the direction in which audio now moves relative to picture.
:::

:::example The workshop tail
The opening slate agrees and the tool lands 60 ms late after twenty minutes. Estimate the rate error and the displacement in 24 fps frames.
:::solution
Divide 60 by $0.06\times20$ for +50 ppm. The delay equals $0.060\times24=1.44$ frames. A marker at ten minutes should be about 30 ms late if the error grew uniformly.
:::
:::

:::example A misleading finish
A clip starts 30 ms early and accumulates +25 ppm for twenty minutes. The final tap agrees exactly. Is the full take aligned?
:::solution
It gains 30 ms over the interval. The two errors cancel only at the tail. At ten minutes the sound remains 15 ms early. A single correct marker cannot distinguish this sloping line from a flat line at zero.
:::
:::

## Choose a correction that survives a third test

:::example A duration ratio
Picture marks enclose 1200 seconds. The corresponding audio interval is 1200.060 seconds. Which duration multiplier should you request?
:::solution
Use $1200/1200.060\approx0.9999500025$. Anchor the first mark, bring the interval to the target duration and realign the start if needed. A control labelled playback speed takes the reciprocal. Check how your tool handles pitch and inspect transients after processing.
:::
:::

:::intuition Build a timing report
Choose four sharp events in a long take, including one near each end. Mark each by the same visual and acoustic criteria. Use the first and last to predict the other two offsets. Write down observed minus predicted values. If those residuals cluster near zero within your marking precision, try a single duration correction on a duplicate. Export a short section around every marker and check a decoded copy. If the residuals jump at one edit, investigate that boundary before stretching anything.
:::

:::quiz
What survives a constant slide of the entire audio clip?
- [x] Tail delay minus head delay
- [ ] The original head delay
- [ ] Every absolute timestamp
:::solution
Both delays receive the same addition, which cancels in their difference.
:::
:::

:::warning Look for changes in the recording chain
A recorder restart, missing frame or interpretation of a different frame rate can create a discontinuity or a much larger slope. Markers from a moving source may include a changing acoustic travel time. The plot models one stable pair of clocks with a fixed path.
:::

:::history Long takes and shared timing
The [Sound Devices guide to synchronising the 788T](https://support.sounddevices.com/hc/en-us/articles/44141193080987-Syncing-the-788T-with-External-Video-and-Audio) describes a recorder that can lock its sample clock to a video reference. If that reference disappears, the recorder returns to its internal clock. A take can begin in sync and develop a slope halfway through, even though the time labels still look plausible.
:::

## Where this leads

Use synchronised recordings to cover a gap between edits in [[sound/roomtone]].

:::summary
- A constant offset changes the starting point.
- A constant rate difference creates a slope.
- Fit two marks and reserve others for verification.
- Duration and playback speed use reciprocal factors.
:::

## Exercises

:::exercise One minute {level=1 check="3"}
Find the accumulated delay in ms for one minute at +50 ppm.
:::solution
Multiply 0.06 by 50 to obtain 3.
:::
:::

:::exercise A fixed start {level=1 check="25"}
At zero ppm and an initial 25 ms delay, what is the final delay in ms after an hour?
:::solution
The slope is zero, so the delay remains 25.
:::
:::

:::exercise Negative rate {level=1 check="-60"}
Find the signed change in ms for −100 ppm over ten minutes.
:::solution
The change is $0.06(-100)10=-60$.
:::
:::

:::exercise Infer the slope {level=2 check="50"}
The delay grows from 10 to 100 ms over 30 minutes. Find ppm.
:::solution
Divide the 90 ms change by 1.8 for 50.
:::
:::

:::exercise Equivalent frames {level=2 check="54/25"}
At 24 fps, how many frames equal a 90 ms change?
:::solution
Multiply 0.090 by 24 for 2.16.
:::
:::

:::exercise A very short test {level=2 check="6/5"}
At +50 ppm what change in ms accumulates during a 24-second reference?
:::solution
Use 0.4 minutes. The change is 1.2 ms.
:::
:::

:::exercise Hidden step {level=3}
Offsets at 0, 10, 20 and 30 minutes are 0, 0, 60 and 60 ms. Is a single slope persuasive?
:::hint
Compare interior observations with the fitted line.
:::
:::solution
A line through the ends predicts 20 and 40 ms internally. The plateaus suggest inspecting the 10–20 minute interval for a jump before applying a global correction.
:::
:::

:::exercise Measure uncertainty {level=3}
Each of two marks ten minutes apart may be misplaced by 5 ms either way. Bound the resulting ppm error.
:::hint
Consider one early mark and one late mark.
:::
:::solution
Opposite errors change their difference by 10 ms. Divide by $0.06\times10$ for about 16.67 ppm. A longer interval would reduce this bound with the same marking precision.
:::
:::

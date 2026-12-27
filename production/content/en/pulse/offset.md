A percussion layer sounds behind the rest of the session. Zoom in and the first three attacks all arrive late, though by slightly different amounts. The performer likes the small variations. Can you move the layer into place without making those three attacks mechanically even? Start by asking how much of the timing belongs to the entire track.

## Choose comparable landmarks

:::definition Timing landmark {#def-landmark}
A **landmark** is the feature you choose to measure, such as the first clear rise of a recorded tap. A file boundary, the first audible rise and the waveform’s highest peak may occur at three different times. Use the same kind of feature for each comparison.
:::

:::definition Track nudge {#def-nudge}
A **nudge** adds the same time $m$ to all selected events. Positive values move them later and negative values move them earlier in this diagram. A playback offset can do this without rewriting the original event positions in the editor.
:::

Identify three intended onsets and subtract each intended time from its recorded landmark. If the offsets cluster around one value with no obvious trend, a common move is worth testing. A steadily increasing discrepancy points towards a different problem, such as a mismatched timebase. Measure near the beginning and end before committing a long take.

:::example Take the average
Three attacks lie 12, 18 and 24 ms after their reference marks. Find their average offset and their deviations from that average.
:::solution
The sum is 54 ms, so the average is 18 ms. Subtract 18 from each value. The deviations are −6, 0 and +6 ms. Those small differences are what the performer wants to keep.
:::
:::

:::theorem Internal spacing survives a shared move {#the-interval}
Adding a time $m$ to every attack changes the average offset by $m$ and leaves every interval between attacks unchanged. The range of offsets, largest minus smallest, stays fixed as well.
:::

:::proof
For times $a$ and $b$, the new gap is $(b+m)-(a+m)=b-a$. Subtracting the extreme offsets cancels the same term. In an average of three offsets the sum grows by $3m$, so dividing by three changes the mean by exactly $m$.
:::

:::widget offset
title: Nudge a layer without flattening it
delay: 18
spread: 6
move: 0
caption: Compare the initial offsets with a track nudge of −18 ms. Read the remaining range. Now set variation to zero while leaving the nudge alone. Compare the slopes of the connecting lines with the spread of the three final offsets.
:::

:::example Keep some delay
The layer sounds rushed when centred on the grid. How would you leave its mean 7 ms late instead?
:::solution
Start from the original mean of +18 ms. The required nudge is $7-18=-11$ ms. The new offsets are +1, +7 and +13 ms. Their range remains 12 ms.
:::
:::

## Check what moves together

:::example A close microphone and a room track
The same tap arrives at the room microphone 8 ms after the close microphone. What happens if only the close track moves 12 ms earlier?
:::solution
The gap grows to 20 ms. A common move of both tracks would preserve the original 8 ms. Group the pair when the goal is to reposition the whole performance against another layer.
:::
:::

:::example A moving target
The layer is 5 ms late at the start, 25 ms late halfway through and 45 ms late at the end. Does a −25 ms move fix it?
:::solution
It produces −20, 0 and +20 ms. The mean is now zero but the drift still spans 40 ms. Check duration, import settings and tempo assumptions before trying a time map.
:::
:::

:::intuition A test with real landmarks
Duplicate the take and place markers above three comparable attacks. Record the times in milliseconds. Apply a shared nudge on the duplicate, preserving room at the front for any earlier movement. Compare its intervals with the original. Listen to the layer against one steady reference, then against the full mix. Write down the smallest move that solves the audible problem and whether associated automation followed the clips.
:::

:::quiz
Which observation contradicts a pure shared nudge?
- [ ] The first event now arrives earlier
- [ ] The mean is zero
- [x] The gap between two events shortened
:::solution
A shared move cancels out when subtracting two event times. A changed interval requires some additional operation.
:::
:::

:::warning A common delay needs evidence
Three offsets give a useful starting point. They cannot tell you whether a delay came from a device, a slow attack in a sound or the performer’s intention. An intentionally laid-back part may work best at a nonzero mean. Avoid treating this measurement as a hardware calibration.
:::

:::history Compensation in a digital session
The [Ardour latency guide](https://manual.ardour.org/synchronization/latency-and-latency-compensation/) explains why a workstation keeps track of delays in its signal paths. A creative nudge should be evaluated with that compensation already in place.
:::

## Where this leads

Compare this shared move with [[pulse/quantise]] or study arrival differences in [[capture/pair]].

:::summary
- Use the same kind of landmark each time.
- A nudge changes the mean by the amount moved.
- Internal gaps and the range survive a common move.
- Check for drift before committing a long take.
:::

## Exercises

:::exercise Mean {level=1 check="15"}
Find the mean in ms of +10, +15 and +20 ms.
:::solution
The sum of 45 divided by three gives 15 ms.
:::
:::

:::exercise Centre {level=1 check="-15"}
What signed nudge in ms centres a mean of +15 ms?
:::solution
Apply −15 ms to move the layer earlier.
:::
:::

:::exercise Range {level=1 check="10"}
Find the range in ms of offsets −4, +1 and +6 ms.
:::solution
The largest minus smallest is $6-(-4)=10$ ms.
:::
:::

:::exercise Leave space {level=2 check="6"}
A mean of −2 ms should become +4 ms. What signed nudge in ms is needed?
:::solution
The difference is $4-(-2)=6$ ms.
:::
:::

:::exercise Preserved gap {level=2 check="240"}
Two events are at 380 and 620 ms. Both move 30 ms earlier. Find the new gap in ms.
:::solution
The new times are 350 and 590 ms. Their gap remains 240 ms.
:::
:::

:::exercise Different attacks {level=2}
Why might a file start be unreliable for comparing two samples?
:::solution
One file may contain more leading silence. Measure comparable rises inside both waveforms.
:::
:::

:::exercise One outlier {level=3}
Offsets are +9, +10 and +80 ms. Explain a danger of centring the whole layer on the mean and suggest a test.
:::hint
Compare the mean with the middle value.
:::
:::solution
The mean is 33 ms. Subtracting it makes the first two about 23 ms early. Inspect the third landmark and nearby events before trying a common shift near −10 ms on a copy.
:::
:::

:::exercise No room at the start {level=3}
The first attack is 12 ms from project start. A common correction needs 20 ms earlier. Preserve every attack and the relationship with a reference track.
:::hint
Separate the project origin from relative track timing.
:::
:::solution
Add at least 8 ms of lead space to the whole session, including the reference. Then move the selected layer 20 ms earlier. Check the new export start and any external time references.
:::
:::

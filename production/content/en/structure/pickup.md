You place a reversed recording just before the next section. It swells beautifully, yet the arrival feels late. The file has a short piece of silence after the swell, so aligning its end to the next downbeat leaves the strongest sound early. First find the event you want the listener to hear on the marker. Then work backwards to place the rest of the file.

## Choose the anchor inside the clip

:::definition Pickup {#def-pickup}
A **pickup** begins before the section it introduces. It may be a short attack, a breath of noise or a longer rise in a texture. Its placement gains meaning from the arrival that follows. Here we time a rise so its chosen anchor coincides with the first beat of the new section.
:::

:::definition Arrival anchor {#def-anchor}
The **arrival anchor** is a chosen point in the source that should meet the target marker. Use the strongest attack, the end of a smooth rise or the point where the texture suddenly opens. Measure from the start of the usable clip to this point. Keep any decay that you still need after it.
:::

:::example Align the peak inside a file
A 1.2-second swell peaks 950 ms after its start. The next section begins at 32 seconds. Where should the file begin?
:::solution
Subtract 0.95 seconds from the target to get 31.05 seconds. The file ends at 32.25 seconds, leaving 250 ms beyond the marker. Audition that overlap with the new attack. Trimming at 32 seconds would remove part of the source.
:::
:::

:::theorem Plan the lead time {#the-lead}
At constant tempo $T$ in quarter beats per minute, a rise lasting $b$ beats needs $L=60000b/T$ milliseconds before its target. Given $W$ milliseconds of free time, the overlap with the preceding part is $\max(0,L-W)$ and the unused gap is $\max(0,W-L)$.
:::

:::proof
Each beat takes one minute divided by the beat rate. Express the minute in milliseconds and multiply by the requested beats. Compare the two intervals that end at the same marker. The longer one begins earlier by the difference in their lengths.
:::

:::widget pickup
title: Land a transition on a marker
tempo: 120
beats: 2
space: 800
caption: The vertical marker is time zero. Green shows available time. Compare two beats at 120 BPM with 800 ms available, then shorten to one and a half beats. Return to two and raise the tempo to 150. Which setting fills the available interval exactly?
:::

:::example Crossing the previous part
How much of a two-beat rise at 120 BPM begins before an 800 ms opening?
:::solution
Two beats take 1000 ms, producing a 200 ms overlap. Try allowing the rise to enter beneath the last sound. If the preceding words or attacks lose definition, shorten the rise or clear the space earlier.
:::
:::

## Test the join at two scales

:::example Leave a deliberate breath
At 120 BPM there are 800 ms available. How much remains if the rise lasts one and a half beats?
:::solution
The rise takes 750 ms, leaving 50 ms at the beginning of the available space. The anchor stays on the target. If you want the 50 ms immediately before the next hit, shift the whole rise earlier instead.
:::
:::

:::example Moving across a tempo change
A two-beat pickup spans one full beat at 100 BPM and another at 120 BPM. How much time does it need?
:::solution
Add 600 ms to 500 ms to get 1100 ms. A constant 120 BPM estimate starts 100 ms too late. Use the project tempo map and read actual marker times when the tempo changes during a transition.
:::
:::

Zoom out and check the beginning of the bounce as well. A rise placed before the first bar of a selected export range may be audible during editing yet absent from the exported file.

:::intuition Build a transition from room sound
Record a short brush or rustle of your own. Duplicate it onto an empty track and reverse the copy. Listen without looking at the waveform and tap the perceived arrival. Zoom in to refine the anchor, mark its offset, then line it up with a section marker. Audition from two bars before the pickup until two bars after the arrival. Save one version aligned to the marker and another with a small gap before the hit. Compare the clarity of the previous sound and the force of the next one. Save the source offset with your edit notes.
:::

:::quiz
With the target fixed, what happens when the pickup grows by half a beat at constant tempo?
- [x] It starts half a beat earlier
- [ ] The target moves later
- [ ] The free interval grows
:::solution
Back-timing moves the beginning to preserve the arrival.
:::
:::

:::warning The triangle represents timing
The slope is a schematic rise. It cannot predict perceived impact, masking or the loudest sample in your recording. A fixed-length audio file needs an actual edit or time stretch to follow a new beat duration.
:::

:::history Locators as targets
The [Arrangement View guide](https://www.ableton.com/en/manual/arrangement-view/) documents locators on a shared timeline. Using a named destination keeps several pickup experiments tied to one arrival while their start positions change.
:::

## Where this leads

Control the level across the same boundary in [[structure/automation]].

:::summary
- Choose an audible anchor inside the source.
- Subtract the lead time from the target time.
- The free interval and rise share one ending in the diagram.
- Listen to both the preceding sound and the arrival.
:::

## Exercises

:::exercise One beat {level=1 check="500"}
At 120 BPM, how long in milliseconds is one beat?
:::solution
Divide 60000 by 120 for 500.
:::
:::

:::exercise Overlap {level=1 check="200"}
A 900 ms rise enters a 700 ms gap. Find overlap in ms.
:::solution
The excess is 200 ms.
:::
:::

:::exercise No space left {level=1 check="0"}
A rise exactly fills the opening. How many milliseconds remain?
:::solution
The lengths match, leaving zero.
:::
:::

:::exercise Two slow beats {level=2 check="1200"}
At 100 BPM, find two beats in ms.
:::solution
Two times 600 gives 1200 ms.
:::
:::

:::exercise Exact fit {level=2 check="150"}
At what constant BPM do two beats fill 800 ms?
:::solution
Divide 120000 by 800 for 150 BPM.
:::
:::

:::exercise Place the clip {level=2 check="14900"}
The target is at 16000 ms and the anchor offset is 1100 ms. Find the start in ms.
:::solution
Subtract the offset to get 14900 ms.
:::
:::

:::exercise Preserve a little silence {level=3}
A 750 ms rise should finish 80 ms before a target at 20 seconds. When does it start?
:::hint
Place the end first.
:::
:::solution
The end is at 19.92 seconds. Subtract another 0.75 seconds for a start at 19.17 seconds.
:::
:::

:::exercise Fit the available subdivisions {level=3}
At 100 BPM, choose the longest rise in quarter-beat increments that fits 820 ms. Find the unused time.
:::hint
Divide by a single step and round down.
:::
:::solution
Each step is 150 ms. Five steps give 750 ms or 1.25 beats, leaving 70 ms. Six steps would exceed the opening.
:::
:::

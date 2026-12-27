A two-second recording fits its place in the arrangement. Its opening lands cleanly, and the next clip enters exactly on time. One attack in the middle arrives 200 ms late. Moving the clip would disturb both good ends. Pin them down and make a time map that changes the interior alone.

## Mark the source and the destination

:::definition Warp anchor {#def-anchor}
A **warp anchor** associates a particular instant in a source recording with a position on the playback timeline. Two fixed anchors preserve the timing at their locations. A third one between them can move an interior attack while keeping the outer duration unchanged.
:::

:::definition Duration ratio {#def-ratio}
A **stretch ratio** here is output duration divided by source duration. A value above one means the section lasts longer. A value below one means it takes less time. Some tools display a speed multiplier instead, which is the reciprocal for a uniformly scaled interval.
:::

In the diagram both outside anchors are fixed at 0 and 2000 ms. The upper orange dot identifies the source attack. The lower dot shows the desired playback position. The two colours on each row mark the portions before and after the attack. Follow their widths to see what a single move asks of the processor.

:::theorem Two local ratios share one total {#the-local}
For an interval of duration $D$, move an attack from $s$ to $t$ while holding both ends. The left ratio is $r_1=t/s$ and the right ratio is $r_2=(D-t)/(D-s)$, with both positions strictly inside the interval.
:::

:::proof
The original pieces have lengths $s$ and $D-s$. After the move the pieces last $t$ and $D-t$. Divide corresponding lengths. Multiplying each original length by its ratio and adding gives $sr_1+(D-s)r_2=D$. Time removed on one side must be added on the other.
:::

:::example Recover an early target
Move an attack from 1200 to 1000 ms in the two-second interval. What happens to each side?
:::solution
The left span compresses from 1200 to 1000 ms, giving $1000/1200\approx0.833$. The right grows from 800 to 1000 ms, giving $1000/800=1.25$. The attack moves 200 ms earlier and the final endpoint stays still.
:::
:::

:::widget warp
title: Move a beat between anchors
source: 1200
target: 1000
caption: Choose Compare at the initial position. Move Target attack to 1400 ms, then to 1200 ms. Inspect both ratios. Finally set the source to 1600 and target to 1400. Compare this 200 ms correction with the first one.
:::

:::example The short side pays more
Why does the move from 1600 to 1400 ms deserve extra listening attention?
:::solution
The left ratio is $1400/1600=0.875$. The right segment originally has only 400 ms. It now needs to fill 600 ms, a ratio of 1.5. A 50% extension on that short tail is more demanding than the original 25% extension.
:::
:::

## Predict what happens between anchors

:::example An unmarked breath
Under the initial map, a breath begins at source time 1600 ms. Where will a piecewise linear time map place it?
:::solution
It is 400 ms after the 1200 ms anchor. The right ratio stretches that gap to $400(1.25)=500$ ms. Add the new anchor time of 1000 ms to get 1500 ms. This event moves by 100 ms, less than the main attack.
:::
:::

:::example Protect a nearby attack
Another attack at 1500 ms must stay there. Add a fixed anchor at that point while moving 1200 to 1000. What local stretch follows the moved attack?
:::solution
The gap between attacks grows from 300 to 500 ms. Its ratio is about 1.667. The added anchor protects the later attack but concentrates the extension into a shorter piece of source material.
:::
:::

A second marker close to the wanted one is useful only if it protects something you need. The shorter the remaining interval, the more strongly it must change to absorb a fixed correction. Compare two candidate anchor positions before selecting a stretch mode.

:::intuition Try the smallest useful correction
Duplicate an original recording with a clear transient. Mark a stable event on either side and verify that the markers refer to the actual waveform attacks. Move the middle event halfway towards its intended grid line. Compare the surrounding texture with the untouched copy. Repeat with full correction and listen for a softer attack, repeated fragments or an unstable sustained sound. Choose the smallest movement that improves timing without unacceptable texture changes. Keep related microphone channels linked if supported.
:::

:::quiz
What happens when the source and target times coincide?
- [ ] The right ratio is zero
- [ ] Both sides double
- [x] Both ratios equal one
:::solution
Both source intervals keep their original durations.
:::
:::

:::warning A time map specifies positions
This figure calculates positions with constant ratios inside each span. A real processor may preserve detected transients, redistribute stretching around them or change pitch depending on mode. The ratios predict the requested timing. Evaluate sound quality separately.
:::

:::history Editing the time map
The [Live 8 release](https://www.ableton.com/en/press/press-archive/press-archive-release-8/) described revised warping tools in 2009. The [audio clip manual](https://www.ableton.com/en/live-manual/12/audio-clips-tempo-and-warping/) shows how markers relate source events to musical time.
:::

## Where this leads

Compare changing playback speed and preserving duration in [[edits/varispeed]].

:::summary
- Place anchors on identifiable events.
- A duration ratio below one shortens a span.
- A fixed total makes both sides respond to the edit.
- Inspect the shorter span for demanding stretches.
:::

## Exercises

:::exercise Signed movement {level=1 check="-150"}
Move 1100 to 950 ms. Find the signed shift in ms.
:::solution
Subtract the source time for −150 ms.
:::
:::

:::exercise Longer interval {level=1 check="1.25"}
Find the ratio from 800 to 1000 ms.
:::solution
Divide 1000 by 800 to get 1.25.
:::
:::

:::exercise Right span {level=1 check="700"}
An anchor lands at 1300 ms in a 2000 ms clip. How many ms remain?
:::solution
Subtract 1300 from 2000 for 700 ms.
:::
:::

:::exercise Left compression {level=2 check="0.8"}
Move 1500 to 1200 ms. Find the left ratio.
:::solution
The ratio is $1200/1500=0.8$.
:::
:::

:::exercise Companion ratio {level=2 check="1.6"}
For that move in a two-second clip find the right ratio.
:::solution
The right grows from 500 to 800 ms, giving 1.6.
:::
:::

:::exercise Interior position {level=2 check="500"}
The left span changes from 1200 to 1000 ms. Where does the original 600 ms event land in ms under uniform scaling?
:::solution
It stays halfway along the span at 500 ms.
:::
:::

:::exercise A stretch limit {level=3}
The anchor starts at 1600 ms in a 2000 ms clip. Limit the right ratio to 1.25. How early can you place that anchor?
:::hint
Find the longest permitted right duration.
:::
:::solution
The original right duration is 400 ms, allowing 500 ms after stretching. Subtract from 2000 to get 1500 ms.
:::
:::

:::exercise One global ratio? {level=3}
Could one constant stretch ratio move the middle beat earlier while fixing both ends? Explain.
:::hint
Compare total duration before and after.
:::
:::solution
A fixed total forces the global ratio to one. Every interior position would remain unchanged. The edit requires different local ratios or another time-varying mapping.
:::
:::

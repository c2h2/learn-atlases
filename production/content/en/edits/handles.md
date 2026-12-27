A clip starts on the correct beat and lasts exactly as long as the picture permits. Unfortunately the strongest knock inside it comes a little late. Dragging the whole clip fixes the knock and breaks both boundaries. There is another edit available. Hold the window in place and change which part of the source it reveals.

## Use two clocks

:::definition Source in and out {#def-source}
The **source in** is the first position read from the underlying file. The **source out** is the boundary immediately after the used material. A timeline clip also has a start and an end on the session clock. These two pairs of positions can be entirely different.
:::

:::definition Edit handles {#def-handles}
The **left handle** is recorded material available before the source in. The **right handle** is material after the source out. These spare parts allow later extensions or crossfades if the editor still has the original recording. Silence inserted on the timeline does not create more recorded material.
:::

The top ruler in the figure is a ten-second source. The highlighted interval is what the clip reads. The lower ruler uses session time and shows where those samples play. The dotted lines connect the two beginnings and the two ends. When the lines are vertical the two clocks happen to show the same values.

:::theorem Locate an event inside a clip {#the-correspondence}
At normal forward speed, a source event at time $s$ inside a clip with source in $I$ and timeline start $T$ plays at $T+s-I$. A length $L$ gives source out $I+L$ and timeline end $T+L$.
:::

:::proof
The event occurs $s-I$ seconds into the selected source interval. At normal speed this same duration passes on the timeline. Adding it to the timeline start gives the playback time. Applying the same reasoning at the right edge gives the end positions.
:::

:::example Read the two rulers
The clip starts at session time 2 seconds, reads from 1 second in the source and lasts 3 seconds. Find both end positions and handles.
:::solution
The source out is $1+3=4$ seconds and the timeline end is $2+3=5$ seconds. A ten-second source leaves one second on the left and six on the right. The blank space before the timeline clip happens to be two seconds.
:::
:::

:::widget handles
title: Trim, move or slip a clip
start: 2
offset: 1
length: 3
caption: Compare the initial positions. Change only Timeline start from 2 to 3 seconds. Reset and change only Source in from 1 to 2 seconds. Follow the highlighted source and the lower waveform separately. Which operation preserves both timeline boundaries?
:::

## Choose the edit by what must stay fixed

:::example Move the whole clip
An attack at source time 2.4 seconds plays in the default clip. Where does it land after moving the timeline start one second later?
:::solution
Originally it plays at $2+2.4-1=3.4$ seconds. The new timeline start is 3, so playback moves to 4.4 seconds. The source interval and both handles remain unchanged.
:::
:::

:::example Slip the contents
Keep the default timeline boundaries. Bring that same attack from 3.4 to 3.1 seconds. What source in is needed?
:::solution
Raise source in by 0.3 seconds to 1.3. The event is now only 1.1 seconds into the clip. The playback time is 3.1 seconds. This **slip** reads later source material to make a particular event play earlier.
:::
:::

:::example Trim from the left
Remove the first 0.4 seconds of the default clip while preserving the timing of everything that remains.
:::solution
Raise both start positions by 0.4 and reduce length to 2.6 seconds. The clip starts at 2.4, reads from 1.4 and still ends at 5 on the timeline. Both increases cancel in the event formula.
:::
:::

:::intuition Recover a cut-off attack
In a duplicate session trim an original tap until its initial rise disappears. Zoom out to see the source in the media editor. Confirm that the missing rise exists before the current source in. Extend the left edge while keeping later events fixed and add a very short fade in the space before the attack. Compare against a slip edit with the same source in. Check the right boundary and a second landmark before choosing which version to retain.
:::

:::quiz
Which operation changes both handles while holding the timeline clip in place at constant length?
- [ ] Move
- [x] Slip
- [ ] Shorten the right edge
:::solution
A slip moves the source window within the file while the timeline window stays fixed.
:::
:::

:::warning A render can lose handles
Consolidating a selection into a new file may leave only the selected time range available in that file. Preserve the original source if a future edit could need more. Time stretching, reverse playback and looped regions also require different mapping rules.
:::

:::history Recoverable trimming
[Audacity 3.1](https://www.audacityteam.org/changelog/3.1.0/) added smart clips in 2021. [Ardour’s region tools](https://manual.ardour.org/editing/editing-regions-and-selections/move-region-contents/) illustrate how to move content within a region separately from the region itself.
:::

## Where this leads

Follow the effect of a cut on later material in [[edits/ripple]] or use overlapping handles in [[edits/splice]].

:::summary
- Label source time and timeline time separately.
- A move changes where the clip plays.
- A slip changes what the clip reads.
- Original handles allow later boundary changes.
:::

## Exercises

:::exercise Source out {level=1 check="6"}
A clip reads from 2 seconds for 4 seconds. Enter source out in seconds.
:::solution
Add two and four for six seconds.
:::
:::

:::exercise Session end {level=1 check="5"}
A clip starts at 3.5 seconds and lasts 1.5 seconds. Find its end in seconds.
:::solution
The end is 5 seconds.
:::
:::

:::exercise Spare material {level=1 check="4"}
A ten-second source has an out point at 6 seconds. Find right handle in seconds.
:::solution
Ten minus six leaves four seconds.
:::
:::

:::exercise Find the attack {level=2 check="4.5"}
A source event at 3.5 seconds lies inside a clip with source in 1 and session start 2. Find playback time in seconds.
:::solution
Compute $2+3.5-1=4.5$ seconds.
:::
:::

:::exercise Reverse the slip {level=2}
How should source in change to make an interior event 100 ms later while keeping the clip fixed?
:::solution
Decrease source in by 100 ms if enough left handle exists.
:::
:::

:::exercise An exhausted edge {level=2}
Source in is zero. Can you extend the clip left to recover an earlier recorded breath?
:::solution
No earlier samples exist in this file. Locate a longer original if one exists.
:::
:::

:::exercise A fixed right edge {level=3}
A clip starts at 4 seconds, reads from 2 and lasts 3. Extend left by 0.5 seconds without shifting its remaining contents. Give all three new settings.
:::hint
Change both starts by the same amount.
:::
:::solution
Timeline start becomes 3.5, source in becomes 1.5 and length becomes 3.5 seconds. The end stays at 7 seconds.
:::
:::

:::exercise Impossible alignment {level=3}
A clip starts at 3 seconds. You want the event at source time 0.2 seconds to play at 4 seconds by slipping alone. Is it possible?
:::hint
Solve the event formula for source in.
:::
:::solution
The required source in is $3+0.2-4=-0.8$ seconds. The file starts at zero. Use a different placement or insert separate lead space instead.
:::
:::

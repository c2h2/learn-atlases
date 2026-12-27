Your arrangement ends exactly on a bar line. The exported file stops there too, cutting off the room return. A second export includes the tail but starts on the first visible clip, so it no longer lines up with the other stems. Treat the beginning and the end of a bounce as two deliberate production decisions. Record them once and reuse the same boundaries for every file that must align.

## Locate three end points

:::definition Body and lead-in {#def-body}
The **body** is the planned central passage. Here it lasts exactly eight seconds. The **lead-in** is time reserved between file start and body start. In a stem delivery, even a track whose first event occurs much later should retain the same file origin as the other tracks when alignment depends on a common start.
:::

:::definition Tail and end padding {#def-padding}
The **tail** is the useful sound remaining after the body ends. It can include a release envelope, an echo or the room itself. **End padding** is the actual export time reserved after the body. Only padding beyond the useful tail becomes extra silence in this model. Distinguish the body end, the audible end and the file end.
:::

:::example A cut-off room
A 250 ms lead-in precedes eight seconds of material. A room tail needs 1.8 seconds, but the bounce includes only one second of padding. Where do the three ends fall?
:::solution
The body ends at 8.25 seconds. The required audible end is at 10.05 seconds. The file stops at 9.25 seconds, losing the final 0.8 seconds of the room. Increasing the lead-in alone moves all three positions together and cannot solve the shortage.
:::
:::

:::theorem Budget the range in seconds {#the-range}
Let $L$ be lead-in in milliseconds, $T$ the required tail in seconds and $P$ end padding in seconds. File length is $L/1000+8+P$ seconds. Missing tail is $\max(0,T-P)$ and extra silence is $\max(0,P-T)$.
:::

:::proof
Both the useful tail and end padding start at the same body end, $L/1000+8$. Subtract the two possible endings to find their difference. A longer tail means sound is lost and longer padding means silence is added. Taking each positive part reports those outcomes separately.
:::

:::widget range
title: Mark the exact render range
lead: 250
tail: 1.8
pad: 1
caption: Save the initial short export with Compare. Raise End padding from 1 to 1.8 seconds and then 2.3 seconds. The green strip shows the rendered interval. The purple triangle represents the useful tail. Change Lead-in and verify which two readings stay fixed.
:::

:::example A precise extra pause
Keep the same lead-in and tail. The brief calls for half a second of silence after the last useful sound. What should the padding and total length be?
:::solution
Add 0.5 seconds to 1.8, giving 2.3 seconds of padding. Total duration becomes 10.55 seconds. At 48 kHz that is 506400 sample frames. Use the frame count as a check when reopening the rendered file.
:::
:::

## Agree on a common origin

:::example A stem enters late
The first event of a stem occurs 3 seconds into the body. With 250 ms lead-in, how much leading silence should the stem retain if all files start together?
:::solution
Keep 3.25 seconds of leading silence. A recipient can then align all files at the same timeline position. Trimming this stem to its first attack would advance it by 3.25 seconds if the recipient followed the common-start instruction.
:::
:::

:::example Frame counts and boundaries
A 48 kHz timeline uses a start frame of 12000 and an exclusive end frame of 396000. How long is the selection?
:::solution
Subtract the start from the exclusive end for 384000 frames. Divide by 48000 to obtain eight seconds. The last included frame is 395999. Check whether a workstation’s end field names the excluded boundary or the last included frame.
:::
:::

:::intuition Audit both ends on a blank timeline
Mark one shared start and one shared end in your original project. Render the mix and one late-entering group across both markers. Disable automatic silence trimming. Import each file into a blank timeline at zero, without time stretching. Check that the first useful attack retains its offset and both files have the same frame count. Listen through the final decay at a fixed monitoring level. If the room stops abruptly, extend the end, update the written range and regenerate every aligned file. Keep the approved version separate from the test renders.
:::

:::quiz
Which change recovers a tail cut short at the right edge?
- [x] Extend end padding
- [ ] Increase lead-in only
- [ ] Remove initial silence from one stem
:::solution
The gap between useful and rendered ends depends on tail and padding alone.
:::
:::

:::warning A triangle is a timing symbol
The tail duration is an input estimate. A delayed repeat can reappear after a quiet gap, and an effect may need signal history before the selected start. Inspect a longer pass through both boundaries. A seamless loop can require wrapping the preceding tail into the start instead of leaving extra silence.
:::

:::history Time spans in an export dialog
[Ardour’s export dialog](https://manual.ardour.org/exporting/export-dialog/) separates time spans from format and channel choices. Saving a named range makes it easier to reproduce an approved boundary for another deliverable.
:::

## Where this leads

Keep duration fixed while changing sample rate in [[print/resample]].

:::summary
- Mark body end, audible end and file end separately.
- Use the same start for aligned stems.
- Reserve decay before adding final silence.
- Reopen the printed files and check frame counts.
:::

## Exercises

:::exercise Convert lead {level=1 check="0.25"}
Convert 250 ms to seconds.
:::solution
Divide by 1000 to get 0.25 seconds.
:::
:::

:::exercise Body end {level=1 check="8.25"}
An eight-second body starts after 250 ms. When in seconds does it end?
:::solution
Eight plus 0.25 gives 8.25.
:::
:::

:::exercise Tail loss {level=1 check="0.8"}
Tail 1.8 seconds, padding 1 second. How many seconds are lost?
:::solution
The shortage is 0.8 seconds.
:::
:::

:::exercise Additional pause {level=2 check="2.3"}
Reserve a 1.8-second tail and 0.5 seconds silence. Find padding in seconds.
:::solution
Add both for 2.3 seconds.
:::
:::

:::exercise Lead frames {level=2 check="12000"}
How many frames occupy 250 ms at 48 kHz?
:::solution
One quarter of 48000 gives 12000.
:::
:::

:::exercise Exact fit {level=2 check="0"}
Tail and padding both last 2 seconds. Find extra silence in seconds.
:::solution
The two boundaries coincide, giving zero.
:::
:::

:::exercise A strict deadline {level=3}
A file must last ten seconds including 250 ms lead-in and the eight-second body. Can it retain a 1.8-second tail?
:::hint
Subtract the fixed parts first.
:::
:::solution
Only 1.75 seconds remain. The deadline loses 50 ms of the tail. Revise the body or lead-in if the brief allows, or make a deliberate shorter ending.
:::
:::

:::exercise Different tails {level=3}
Three stems need 0.4, 1.2 and 2.1 seconds of tail. They must share the same end plus 0.2 seconds after the longest tail. Find padding and extra silence on the shortest.
:::hint
Use the longest requirement for the shared range.
:::
:::solution
Use 2.3 seconds of padding for every file. The shortest tail leaves 1.9 seconds of extra silence.
:::
:::

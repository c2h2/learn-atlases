Remove a pause from a percussion recording. The result feels tighter until the rest of the session comes back in. The cue that used to arrive together on three tracks now lands in two places. You changed the amount of time before that cue on one track alone. A ripple edit makes the scope of that decision explicit.

## Decide whether to close the gap

:::definition Deletion with a gap {#def-gap}
An ordinary **gap-preserving deletion** removes selected material and leaves later events at their previous timeline positions. In the empty span another lane may continue, or the listener may hear silence. The amount of time before a later cue is unchanged.
:::

:::definition Ripple edit {#def-ripple}
A **ripple deletion** also moves subsequent material earlier to fill the gap on the lanes in scope. The editor may offer one track, a group or the whole session. A time selection can intersect clips, markers, tempo changes and automation. Check which kinds of object the editor actually moves.
:::

Our three lanes A, B and C each run from zero to nine seconds. Each has a reference mark at eight seconds. The cut starts at three seconds on all three lanes. Choose how many lanes should close the gap, counted from A downwards. The orange space marks a hole that remains after deletion.

:::example A repair without a time change
Remove 1.5 seconds and close no gaps. Where are the first samples after the deleted section and the original reference marks?
:::solution
The removed range runs from 3 to 4.5 seconds. The surviving material resumes at 4.5 on each lane. All three marks remain at 8 seconds. The rest lasts as long as the deleted material.
:::
:::

:::theorem A shared time shift preserves sync {#the-alignment}
When a deletion of length $D$ closes on a lane, any later attached event at time $t$ moves to $t-D$. Two later events keep their original separation if both lanes make the same move. A one-sided ripple introduces a relative change of $D$.
:::

:::proof
Let $a$ and $b$ denote the original times. If both move, their difference becomes $(b-D)-(a-D)=b-a$. If only the first moves, the new difference is $b-(a-D)=b-a+D$. This argument applies to surviving events after the cut.
:::

:::widget ripple
title: Remove time without losing sync
cut: 1.5
lanes: 1
caption: At a 1.5 s cut compare one ripple lane with two, then three. Watch the marker in each coloured strip. Set the lane count to zero. Both zero and three can show no lane offset. Compare their final lengths.
:::

:::example An isolated shift
With one lane rippling after a 1.5-second cut, where are the later marks on A and C?
:::solution
A moves from 8 to 6.5 seconds. C remains at 8. The mark on A now leads C by 1.5 seconds. B remains aligned with C because both still contain the gap.
:::
:::

:::example A deliberate offset
A room recording trails the close microphone by 12 ms. Both tracks lose two seconds before the hit. Does the 12 ms survive?
:::solution
Yes. Subtracting two seconds from each time preserves the original difference. A close microphone hit at 8.000 and room arrival at 8.012 now occur at 6.000 and 6.012 seconds.
:::
:::

## Test against an outside clock

:::example Picture lock
All three lanes close the initial 1.5-second gap. The video cue is fixed at eight seconds. Did the repair preserve picture sync?
:::solution
The three audio marks agree with one another at 6.5 seconds. They all precede the video cue by 1.5 seconds. Use a gap-preserving replacement if picture timing must remain fixed and the audio cue must still meet that frame.
:::
:::

:::intuition A boundary checklist in the DAW
Save a new session version. Mark a clear shared event before the deletion and another well after it. Note a visible automation change and any fixed picture cue. Select every track that should move, including hidden related tracks where necessary. Perform the cut. Check both marks, inspect automation against the new clip edge and listen through the join. Disable ripple mode before returning to ordinary edits. Retain an undoable version until the timing has been confirmed.
:::

:::quiz
An outside cue must stay at exactly eight seconds. Which edit keeps that time in the model?
- [x] Leave the gap on its lane
- [ ] Close all gaps
- [ ] Increase the cut length on that lane and close it
:::solution
An event after the cut keeps its old time only on a lane that does not close the gap.
:::
:::

:::warning Marks in the lab travel with clips
Actual session locators may be independent of clips. A tempo map may also tie some objects to beats while others use clock time. The experiment assumes fixed seconds, attached marks and an identical removal on every lane. Test the editor’s scope in a copy first.
:::

:::history Moving other clips by default
The [Audacity 3.1 release notes](https://www.audacityteam.org/changelog/3.1.0/) record a change in the default preference for edits moving other clips. Checking a session’s current setting can prevent old editing habits from shifting new material.
:::

## Where this leads

Smooth a join with [[edits/splice]] or move an interior attack between fixed ends in [[edits/warp]].

:::summary
- Deleting material can leave its time in place.
- A ripple also removes time before later events.
- Internal alignment can survive a change in absolute timing.
- Inspect automation, locators and any external clock.
:::

## Exercises

:::exercise End of removal {level=1 check="5"}
A two-second removal begins at 3 seconds. Enter its original end in seconds.
:::solution
Add two to three for 5 seconds.
:::
:::

:::exercise One-second ripple {level=1 check="7"}
A mark at 8 seconds follows a one-second ripple. Enter its new time in seconds.
:::solution
Subtract one to get 7 seconds.
:::
:::

:::exercise No ripple {level=1 check="8"}
Repeat the deletion without closing the gap. Enter the mark time in seconds.
:::solution
It remains at 8 seconds.
:::
:::

:::exercise New duration {level=2 check="6.75"}
A nine-second arrangement loses 2.25 seconds on every lane with all gaps closed. Find its new duration in seconds.
:::solution
Nine minus 2.25 gives 6.75 seconds.
:::
:::

:::exercise Two lanes {level=2}
With two ripple lanes, which pair stays aligned after the cut?
:::solution
A and B move equally. C keeps its original time.
:::
:::

:::exercise Common offset {level=2 check="0"}
Two aligned cues both move 750 ms earlier. What is their remaining separation in ms?
:::solution
The common move cancels in the difference, leaving zero.
:::
:::

:::exercise Automation left behind {level=3}
A clip’s attack and its mute release were both at 8 seconds. Only the clip follows a 1.25-second ripple. What is wrong and how would you fix it?
:::hint
Track the control event as a separate timeline object.
:::
:::solution
The attack now arrives at 6.75 while mute remains engaged until 8. Move the relevant automation earlier by 1.25 seconds and verify its neighbouring points.
:::
:::

:::exercise Two edits {level=3}
A and C start aligned at 8 seconds. A closes 0.75 seconds alone. Both then close another second before the marks. Find the final times and separation.
:::hint
Keep separate time accounts for A and C.
:::
:::solution
A finishes at 6.25 seconds and C at 7 seconds. The common second edit preserves the 0.75-second error introduced by the first.
:::
:::

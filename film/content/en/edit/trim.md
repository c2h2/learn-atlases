The cart pauses before a close view of its latch. Give the wide shot six more frames. Should the whole film grow by a quarter of a second, or can the detail start a little later in its source take? A director can ask for the same extra glance in both cases. The editor has to decide which other commitments may move.

Build a practice sequence with three separate takes A, B and C. In the diagram the outer shots each last 48 frames. These lengths belong to the exercise. The approved version of *The Last Lamp* has a different six-shot plan. Preserve a copy of any approved timeline before comparing trims.

## Write down two addresses for a frame

:::definition Source range and handles {#def-source}
A **source range** selects a stretch of the original take. The sequence places that stretch at its own position. Unused material just before or after the selection provides **handles** for later changes. Write ranges with the start included and the end excluded. A source selection $[30,78)$ contains frames 30 through 77.
:::

:::example Locate the latch
B uses source $[30,78)$ and starts at sequence frame 48. Its latch first moves at source frame 40. Where does that action appear in the cut?
:::solution
The action lies ten frames after the selected start. Add ten to sequence frame 48 for frame 58. Note both addresses. One lets you find the event in the master recording. The other tells a sound editor where to place a cue in this version.
:::
:::

:::definition Ripple and roll {#def-trim}
A **ripple** here extends or shortens the tail of A and shifts subsequent shots to close the sequence. Their source selections stay fixed. A **roll** moves the shared A/B boundary, trading frames between those two shots. The far boundary of B stays in place. Both operations assume ordinary forward playback at unit speed.
:::

## Predict what happens to the next cut

:::theorem A boundary budget {#the-trim}
For lengths $48,L,48$ and a signed change $t$ to A, ripple gives total $96+L+t$. Roll gives lengths $48+t,L-t,48$ and total $96+L$. A positive change spends tail handles on A in both versions.
:::

:::proof
C starts after the sum of the first two lengths. Ripple adds $t$ once. Roll adds $t$ to A and removes the same amount from B, cancelling at the next boundary. Since C keeps its length, its end moves by exactly the change in its start.
:::

:::widget trim
title: Ripple and roll trims
trim: 6
length: 48
caption: Set Middle shot to 48 and Trim amount to +6. Predict C starts of 102 and 96. Compare both rows against the original dashed boundaries. Try −6 and describe which operation exposes earlier material from B. Finally reduce the middle length to 24 and inspect how much remains after a +20 roll.
:::

:::example Keep all of B
Extend A by six frames with ripple. B still uses source $[30,78)$. What happens to the latch and the end of the practice sequence?
:::solution
B starts at 54, so the latch now appears at 64. C starts at 102. The sequence runs to boundary 150. Move a cue attached to the latch by six frames too, then check whether an independently locked delivery marker at 144 still makes sense.
:::
:::

:::example Keep the running time
Repeat with a +6 roll from the original. Does the visible latch action move?
:::solution
B starts at 54 but now uses source $[36,78)$. The latch sits four frames into B and remains at 58. An event at source 34 would disappear entirely. Returning the same total duration can still remove a clue the audience needs.
:::
:::

## Check whether the edit can be built

:::example Insufficient handles
The last available source frame of A is only four frames beyond its current last frame. Can a +6 roll solve the duration problem?
:::solution
Only four new frames exist. A roll keeps the total fixed but still needs all six images from A. Compare +4 with an alternate longer take. An intentional hold is a separate motion decision that needs its own review.
:::
:::

:::intuition Mark the consequences on paper
Draw three strips and label their source starts, excluded ends and sequence positions. Mark the first readable latch pose and a later cue in C. Make a ripple and a roll on separate copies. Recalculate both markers, then view the cut at normal speed with the counters hidden. Check whether the detail still explains the next action. Hand a collaborator the version name, changed boundary, new total and any cues that need revision.
:::

:::quiz
Which operation keeps the A/B boundary movable while fixing C's start in this model?
- [ ] Ripple A's tail
- [x] Roll the A/B cut
- [ ] Move both B and C later
:::solution
A roll trades equal durations across the shared cut.
:::
:::

:::warning The lab has a single gapless track
Other tracks may be locked, linked or excluded from a ripple. Transitions may already consume handles. Inspect the affected track selection, sync indicators and available source before accepting an edit. A positive remaining length alone says little about readability.
:::

:::history Keeping alternative decisions
An [Avid Media Composer guide](https://resources.avid.com/SupportFiles/attach/MCGS.PDF#page=28) describes the experimental freedom of nonlinear editing. [OpenTimelineIO’s time-range guide](https://opentimelineio.readthedocs.io/en/v0.18.1/tutorials/time-ranges.html) makes the separate coordinate systems explicit, useful when carrying those decisions between applications.
:::

## Where this leads

Judge the actual movement on either side of a revised cut in [[edit/match]].

:::summary
- Track both source and sequence addresses.
- A ripple changes the positions of later shots here.
- A roll shares a fixed length across two neighbours.
- Check source handles and story clues separately.
:::

## Exercises

:::exercise Excluded end {level=1 check="48"}
How many frames are in $[30,78)$?
:::solution
Subtract 30 from 78 to get 48.
:::
:::

:::exercise Extend A {level=1 check="54"}
What is the new length of a 48-frame A after +6?
:::solution
The result is 54 frames.
:::
:::

:::exercise Rolled B {level=1 check="42"}
A +6 roll starts with a 48-frame B. How many frames remain in B?
:::solution
Subtract six for 42.
:::
:::

:::exercise Shorter ripple {level=2 check="140"}
With middle length 56 and trim −12, find ripple total in frames.
:::solution
Compute $96+56-12=140$.
:::
:::

:::exercise Stable boundary {level=2 check="104"}
At those settings, find the start frame of C after a roll.
:::solution
Add 48 to 56 for 104.
:::
:::

:::exercise A tiny detail {level=2 check="4"}
Roll +20 into a 24-frame middle shot. How many frames remain?
:::solution
Only four frames remain, one sixth of a second.
:::
:::

:::exercise Move in the other direction {level=3}
B starts at source 5. A −8 roll is proposed. Assume the earliest available source is zero. Can it work?
:::hint
An earlier cut reveals earlier B material.
:::
:::solution
B would require source −3. Only five head frames are available, so the largest earlier roll supported by B is five frames.
:::
:::

:::exercise Protect the clue {level=3}
A roll would remove the first view of the latch. Suggest a fixed-total alternative and a verification.
:::hint
The time can come from another shot.
:::
:::solution
Extend A with ripple and recover the same duration from an expendable hold later. Verify the latch remains visible and recalculate every cue between the two changes.
:::
:::

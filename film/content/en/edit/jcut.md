Keep watching a close view of the cart. Before the pier appears, the sound of water begins to occupy the room. In another version the picture opens onto the pier while the dry scrape of the latch hangs on for a moment. Both versions use the same pictures and the same two sound worlds. Which one invites us outward, and which one might keep us thinking about the mechanism?

Use this pair of practice views for a possible sound treatment of *The Last Lamp*. The reference film stays silent. The lab shows a five-second sequence as two coloured strips. Running it lets you watch a playhead cross each boundary and imagine the result. No audio is needed.

## Identify whose sound is present

:::definition Split edit {#def-split}
A **split edit** places the main sound change at a different time from the picture change. Here each track switches from blue material A to orange material B. Between the two boundaries, the audience sees one view and hears material associated with the other. Knowing which view owns the sound helps identify the edit even without seeing the timeline.
:::

:::definition J cut and L cut {#def-jl}
In a **J cut**, incoming sound B begins while picture A is still visible. In an **L cut**, outgoing sound A continues under picture B. The letter names come from the shapes formed with picture drawn above sound. A straight cut aligns both boundaries. A background layer can remain continuous through any of these edits.
:::

:::example Read the middle interval
Picture changes at frame 60, sound at frame 48. What is on each track during frames 48 through 59?
:::solution
Sound B has started and picture A remains. That is a J cut. At 24 fps the audience has half a second to hear the new place before seeing it. Frame 60 starts the interval in which both tracks belong to B.
:::
:::

## Move one boundary at a time

:::theorem Signed separation {#the-split}
Let $P$ be the first frame of picture B and $S$ the first frame of sound B. The signed difference $G=S-P$ is negative for J, positive for L and zero for a straight cut. The mixed-view interval lasts $\lvert G\rvert/24$ seconds at 24 fps.
:::

:::proof
One track changes at the earlier boundary and the other at the later one. Counting from the earlier frame up to the later one, excluding that later frame, gives the larger index minus the smaller. The sign retains the order of events. Dividing the count by the frame rate gives duration.
:::

:::widget jcut
title: J cuts and L cuts
picture: 60
sound: 48
caption: Hold Picture cut at 60. Try Sound cut at 48, 60 and 72. Predict the letters and play each version. Watch what is present on frame 54, then frame 66. Now move both boundaries six frames later. Their separation should survive even though the first shot lasts longer.
:::

:::example Let the scrape linger
Keep the picture change at 60 and let the latch scrape remain through frame 68 inclusive. Where does the new sound begin?
:::solution
Sound B begins at 69. The signed separation is +9 frames, an L cut lasting 0.375 seconds. Check for nine frames of usable continuation in the outgoing recording. A tail containing an unrelated impact might pull attention away from the new view.
:::
:::

:::example The picture editor revises the cut
The original pair is $P=60,S=48$. Picture moves to 54 while sound stays fixed. How can you recover the original anticipation?
:::solution
The lead shrinks from twelve frames to six. To restore a twelve-frame lead use $S=54-12=42$. Confirm that sound B has the necessary head material and that moving its entry does not shift a later visible impact out of sync.
:::
:::

## Preserve sync where the eye can test it

:::example A sound with two jobs
The new sound includes both harbour ambience and a wheel crossing a seam visible after the picture cut. Sliding the entire recording earlier makes the wheel sound premature. What can you split?
:::solution
Keep the wheel contact anchored to its picture. Extend a clean section of ambience earlier on a separate track. If both are baked into one take, find a matching bed without the impact. Review the join for a duplicate wheel noise.
:::
:::

:::intuition Run a viewpoint test
Mark a picture boundary once and keep its surrounding action fixed. Make a straight edit, a half-second lead and a half-second carry. Keep monitoring level and background continuity comparable. Ask a partner to describe where they imagine standing before and after the change. Ask separately when they first become aware of the harbour. Save the frame positions with their answers. If a version reveals the next view too soon, shorten the lead before lowering the whole sound.
:::

:::quiz
At frame 80 the picture is already B and the sound is still A. Which edit is present?
- [ ] J cut
- [ ] Straight cut
- [x] L cut
:::solution
Outgoing sound continuing over the new picture creates the L shape.
:::
:::

:::warning A separation is different from a crossfade
The diagram switches each track at one boundary. It measures the interval of mixed viewpoints. Two sound clips can also overlap each other in a fade whose length you choose separately. Write down the region of that fade as well as your chosen sound reference.
:::

:::history Reading the timeline shape
[Adobe’s illustrated guide to J and L cuts](https://helpx.adobe.com/premiere/desktop/edit-projects/trim-clips/perform-j-cuts-and-l-cuts.html) shows how split edits are used in dialogue scenes. The same construction can connect two places through an environmental sound or let a small prop continue to matter after it leaves the frame.
:::

## Where this leads

Zoom out from one sound boundary to the distribution of picture cuts in [[edit/pace]].

:::summary
- Identify which shot supplies each sound.
- Incoming sound leads in a J cut.
- Outgoing sound continues in an L cut.
- Protect visible sync events when extending ambience.
:::

## Exercises

:::exercise Signed gap {level=1 check="-12"}
Picture changes at 60 and sound at 48. Find the signed gap in frames.
:::solution
Subtract 60 from 48 for −12.
:::
:::

:::exercise Straight edit {level=1 check="0"}
Both changes occur at 72. Find the gap in frames.
:::solution
Equal boundaries give zero.
:::
:::

:::exercise A half-second carry {level=1 check="1/2"}
How many seconds does a 12-frame L cut span here?
:::solution
Divide 12 by 24 for 0.5.
:::
:::

:::exercise Design a lead {level=2 check="66"}
Picture changes at 84. Start sound 0.75 seconds earlier. Find $S$.
:::solution
Subtract 18 frames from 84 for 66.
:::
:::

:::exercise Design a carry {level=2 check="53"}
Picture changes at 45. Keep outgoing sound for eight more frames. Find $S$.
:::solution
Add eight to obtain 53.
:::
:::

:::exercise Name the interval {level=2}
For $P=40,S=47$, which view and sound occupy frame 46?
:::solution
Picture B has begun. Sound A persists through frame 46.
:::
:::

:::exercise Limited head {level=3}
A desired 15-frame J cut has only six clean head frames. Propose two viable revisions.
:::hint
Only the atmospheric cue may need to lead.
:::
:::solution
Use a six-frame lead, or extend an independently recorded matching bed for the missing nine frames while keeping sync events anchored. Review the colour of the join.
:::
:::

:::exercise Same gap, different feeling {level=3}
Two J cuts each lead by ten frames. One feels much earlier. Explain and propose a test.
:::hint
Separate track start from audible onset.
:::
:::solution
A clear attack may become noticeable immediately while a quiet fade emerges later. Mark the perceived onset with a listener, then compare matched attack shapes at the same boundary.
:::
:::

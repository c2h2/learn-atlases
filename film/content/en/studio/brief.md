A brass cart carries a small light along a pier. A ferry is approaching a dark beacon. The cart gives the beacon its luminous core and is left empty. As the ferry passes, the beam finds the cart again. That is the pitch for *The Last Lamp*. Your job in this studio is to make the choice legible within twenty-four silent seconds and prove that the file you deliver contains the cut you approved.

Open the workshop from this chapter. Watch the film once at normal speed before moving a slider. Write two sentences, one describing what happened and the other explaining why you think it happened. Mark any word in the second sentence for which you cannot point to evidence in the first. You now have a question for a recut.

## Establish a reference cut {#section-1}

::: definition Production brief {#brief-1}
A **brief** states what the film has to communicate, the constraints on its form and how a team will judge completion. The study master uses six shots in order, a 16∶9 picture, 1920 by 1080 pixels, 24 frames per second and no audio stream. The editable preview draws the same scene at a smaller raster.
:::

::: definition Approved cut {#brief-2}
The **approved cut** is the named reference version against which a revision is compared. Keep its shot lengths and picture available while trying alternatives. Approval here refers to the supplied study version. A new edit can be a better answer to a different creative question.
:::

::: example Give every view a job {#ex-brief-1}
Read the six thumbnail labels in order. Which information would be endangered if B disappeared?
::: solution
A establishes the route. B establishes a working core and clasp. C connects the unlit tower and the ferry. D interrupts the cart’s motion. E transfers the light. F shows the consequence. Without B a viewer may first see the clasp during release and miss the fact that the source was functional.
:::
:::

On the shot card, record A as $[0,96)$ and B as $[96,168)$. Record C as $[168,264)$ and D as $[264,360)$. The handover E is $[360,456)$ and F completes $[456,576)$. Use the number buttons to step across each boundary. The first frame of the next shot belongs to that shot alone.

## Reconcile three budgets {#section-2}

::: theorem Pair totals {#brief-3}
For a sequence of adjacent shots with hard cuts, group A and B into the opening, C and D into recognition and choice, and E and F into transfer and outcome. Their durations $P,Q,R$ in seconds must satisfy the following condition at 24 fps for the 576-frame brief.
:::

$$
24(P+Q+R)=576.
$$

::: proof
Each frame has one home, so the three pair counts partition the output. A hard cut joins adjacent intervals without sharing frames. Convert each pair from seconds to frames, then add the counts. This proves the length condition. It leaves open how each pair divides its own time and whether a viewer can follow it.
:::

::: example Reconstruct the budget from the edit list {#ex-brief-2}
Group the approved frame counts and convert each group to seconds.
::: solution
A and B sum to 168 frames, or 7 seconds. C and D sum to 192 frames, or 8 seconds. E and F sum to 216 frames, or 9 seconds. The successive pair boundaries are 0, 168, 360 and 576.
:::
:::

::: widget brief
early: 7
middle: 8
late: 9
caption: Compare the approved 7, 8, 9 split with 7, 6, 11. Both fit. Which boundary moves, by how many frames, and what happens to shot E if the two-second change comes entirely out of D? Reproduce that proposal in the workshop by transferring 48 frames from D to F.
:::

::: example A fixed total with an earlier handover {#ex-brief-3}
Set D to 48 frames and F to 168. Identify the source of a possible misunderstanding in a screening note that mentions “frame 360”.
::: solution
Shot E now starts at 312 and ends at 408. Frame 360 is local frame 48 of E in this revision. In the reference it was local frame zero. The same sequence time now shows a different part of the action. Add the edit name to every note.
:::
:::

## Define a pass condition {#section-3}

::: example Length passes, story fails {#ex-brief-4}
A test cut runs exactly 576 frames. Viewers believe the tower took the light by force. What should the next pass change?
::: solution
Review the moment of preparation in D and the visible release in E. Preserve a legible clasp movement while reducing a less essential pause. Ask a new viewer who initiated the change. A correct duration settles only the delivery constraint.
:::
:::

::: warning
Changing a length in the browser retimes the entire shot. Doubling a duration also slows a moving ferry or a blink inside that shot. Extending a still moment alone would require changing its animation curve or adding a distinct hold in the source project.
:::

::: application Save a working pair
Download the project files. Preserve `approved.json` and save the revision separately with a descriptive name. Load each list and check the first frame of E. Deliver a one-sentence hypothesis, both lists and a note identifying the frame on which your hypothesis can be examined.
:::

::: history An open animated short (2008)
The Blender team released Big Buck Bunny. Comparing production materials with a finished short is a way to learn which work was shared across shots and which remained unique to one view. See [Open film catalogue](https://studio.blender.org/films/).
:::

::: quiz
A recut preserves all three pair totals. What can you infer about shot B?

- [ ] Its duration must be identical
- [x] A may have traded time with it
- [ ] Its artwork must have changed
::: solution
The pair sum constrains A plus B and leaves their individual lengths free within the editor limits.
:::
:::

::: summary
- Keep the reference and the revision separate.
- Record exclusive shot boundaries.
- Balance pair counts before editing inside a pair.
- Test the story independently of technical acceptance.
:::

## Exercises {#exercises}

::: exercise {#try-brief-1 level=1 check="576"}
How many frames are in 24 seconds at 24 fps?
::: solution
Multiply 24 by 24 to obtain 576.
:::
:::

::: exercise {#try-brief-2 level=1 check="72"}
Shot B occupies $[96,168)$. Find its length in frames.
::: solution
The boundary difference is 72 frames.
:::
:::

::: exercise {#try-brief-3 level=1 check="9"}
How many seconds are left for E and F after pairs lasting 7 and 8 seconds?
::: solution
Subtract 15 from the available 24, leaving nine seconds.
:::
:::

::: exercise {#try-brief-4 level=2 check="312"}
After D loses 48 frames, which sequence frame begins E?
::: solution
Earlier shots are unchanged. Subtract 48 from 360 to get 312.
:::
:::

::: exercise {#try-brief-5 level=2}
A proposal uses 8, 9 and 8 seconds. Give the signed remaining frame count.
::: solution
Twenty-five seconds use 600 frames. The budget minus the proposal is −24 frames.
:::
:::

::: exercise {#try-brief-6 level=2}
What does F contribute beyond lighting the tower?
::: solution
It lets the ferry pass and returns the light to the empty cart as a beam. These images connect the outcome to both beneficiary and giver.
:::
:::

::: exercise {#try-brief-7 level=3}
Preserve the pair totals but give the latch close-up another 12 frames. Write a complete edit list of lengths.
::: hint
The change stays within A and B.
:::
::: solution
Use 84, 84, 96, 96, 96, 120. The first two still total 168. Check whether the opening route remains legible in 3.5 seconds.
:::
:::

::: exercise {#try-brief-8 level=3}
Describe a controlled screening of the shorter D. What can it establish and what is confounded by adding the time to F?
::: solution
Stop one study immediately after E to ask about the decision. Show the complete cuts in a separate test of overall pacing. A preference for a whole cut cannot isolate D because F also changed.
:::
:::

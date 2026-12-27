You check two frames every second of a 24-second export. The beacon lights, the ferry passes and every sampled frame looks clean. During the screening a reviewer sees a one-frame flash in the hesitation shot. Was the file changed after inspection? A pencil and a list of frame numbers can tell you whether your inspection ever reached the suspect image.

Use the approved duration of *The Last Lamp*, exactly 576 frames at 24 fps. Frame numbers run from 0 through 575. The orange ring in the lab represents a deliberately imagined defect for testing an inspection plan. It makes no claim about a fault in the supplied film.

## State a claim about a particular file

:::definition Quality control report {#def-qc}
A **quality control report** connects one identified deliverable to explicit checks and results. Record the filename and revision, the intended properties, the tool or viewing method, the frames examined, observed differences and a decision. Distinguish a whole-file measurement from a sample and a human judgement from an automatic flag.
:::

:::definition Systematic spot check {#def-sample}
A **systematic spot check** begins at a chosen frame $o$ and examines every $k$th frame thereafter. The stride $k$ is a positive integer. Coverage is the number of distinct inspected frames divided by the total frame count. The start matters because a regular schedule returns to the same positions within each repeating period.
:::

:::example Check the endpoints
The brief asks for 24 seconds at exactly 24 fps. A report says the last displayed index is 576 and numbering started at zero. What should you investigate?
:::solution
If frame 576 is displayed, there are 577 frames. Confirm whether the report actually lists the exclusive end. The expected visible interval is $[0,576)$. Decode and count frames, then inspect the first and last pictures against the approved reference.
:::
:::

## Calculate exactly which frames were seen

:::theorem Detection under a regular stride {#the-stride}
A single-frame fault at $f$ lies in the inspected set precisely when $f\ge o$ and $f-o$ is divisible by $k$. For $0\le o\le575$, the number checked is $1+\lfloor(575-o)/k\rfloor$.
:::

:::proof
Every checked index has the form $o+mk$ for a nonnegative integer $m$. Solve $o+mk\le575$ for the largest allowed $m$ and count from zero, including the starting frame. Solving $f=o+mk$ gives the divisibility and start conditions. The test assumes perfect recognition whenever the defective frame is selected.
:::

:::widget qc
title: Sampling and final quality control
every: 12
offset: 0
defect: 315
caption: Use Inspect every 12, Start frame 0 and Defective frame 315. Predict a miss and inspect the two nearest blue squares. Move the start to 3 without changing the stride. Coverage should stay constant while the outcome changes. Then set the stride to one and return the start to zero for a complete pass.
:::

:::example A hidden flash
Which checked frames bracket 315 in the first configuration? How much of the film was inspected?
:::solution
The neighbours are $12\times26=312$ and $12\times27=324$. Frame 315 lies three after the earlier one. There are 48 selected frames out of 576, about 8.33%. Starting at three captures 315 but leaves other positions unexamined.
:::
:::

:::example A recurring fault
An export error appears at frames 5, 17, 29 and every twelve frames thereafter. Does starting at zero with stride twelve eventually find one?
:::solution
All the affected indices leave remainder five when divided by twelve. All the inspected indices leave remainder zero. Longer viewing under the same schedule still misses every occurrence. Inspecting the suspect phase can diagnose this specific issue. A complete check addresses other phases too.
:::
:::

## Combine independent kinds of evidence

:::example A perfect count with a bad edit
The export has 576 decoded frames but one action hitches at the transition into shot E. How can the count still pass?
:::solution
A repeated frame can replace a missing frame without changing the count. Compare frames around boundary 360 against the reference, especially the last preparation and first transfer poses. Check whether a held drawing was intentional before reporting a duplicate as an error.
:::
:::

:::intuition Run a short-film acceptance pass
Identify the candidate file and decode it independently of the editing preview. Confirm frame rate, dimensions, total frames and stream inventory against the agreed output. For a silent deliverable confirm the required audio configuration explicitly. Watch the full 24 seconds at normal speed. Inspect every frame against the reference for a one-frame defect claim. Step across boundaries 96, 168, 264, 360 and 456, checking colour continuity, motion and text if present. Record a reproducible frame range for each issue. Give a replacement its own revision and rerun the checks.
:::

:::quiz
Which setting selects every frame including the head?
- [ ] Stride 12, start 3
- [ ] Stride 1, start 5
- [x] Stride 1, start 0
:::solution
Stride one visits every subsequent frame, but only a zero start includes the whole head.
:::
:::

:::warning A checked frame can still contain a missed problem
The diagram tests membership in a set. It cannot model a viewer's attention, an automated detector's sensitivity or a fault visible only in motion. Full playback and frame inspection answer complementary questions. State which property was tested and what remains uncertain.
:::

:::history Making tests explicit
A [2011 EBU workshop report](https://tech.ebu.ch/news/ebu-quality-control-workshop-still-a-lo-29jun11) describes the challenges of automated file-based inspection. The [EBU quality control group](https://tech.ebu.ch/groups/qc) develops shared descriptions of tests and parameters so that a reported result can be interpreted across facilities.
:::

## Where this leads

Apply a checkable brief to the complete six-shot project in [[studio/brief]].

:::summary
- Record the version and property tested.
- Stride and start jointly determine coverage.
- A regular schedule can miss a regular defect indefinitely.
- Recheck the delivered file after every replacement.
:::

## Exercises

:::exercise Final index {level=1 check="575"}
What is the last displayed index of a 576-frame clip starting at zero?
:::solution
Subtract one for 575.
:::
:::

:::exercise Count the samples {level=1 check="48"}
From zero with stride twelve, how many frames are selected?
:::solution
Indices 0 through 564 in steps of twelve give 48.
:::
:::

:::exercise Pick a start {level=1 check="3"}
Which start between zero and eleven finds 315 with stride twelve?
:::solution
Divide 315 by twelve. The remainder is three.
:::
:::

:::exercise One per second {level=2 check="24"}
From zero with stride 24, how many frames are inspected?
:::solution
One frame in each of 24 seconds gives 24.
:::
:::

:::exercise Missed head {level=2 check="571"}
Start at five with stride one. How many frames are inspected?
:::solution
Subtract five omitted frames from 576 for 571.
:::
:::

:::exercise Quarter coverage {level=2 check="144"}
With stride four and start zero, find the number of inspected frames.
:::solution
Divide 576 by four for 144.
:::
:::

:::exercise Probability requires a model {level=3}
Assume exactly one fault uniformly distributed across frames and perfect recognition. What is detection probability at stride twelve from zero? Why might it mislead?
:::hint
Count equally likely fault locations.
:::
:::solution
The probability is $48/576=1/12$. Real errors can cluster at cuts or recur in one phase, and recognition may fail. The uniform assumption then gives a poor forecast.
:::
:::

:::exercise Twelve consecutive defects {level=3}
With stride twelve from zero, must a run of twelve consecutive defective frames fully inside the film intersect the checked set?
:::hint
List remainders across a complete period.
:::
:::solution
Yes. Any twelve consecutive integers contain one multiple of twelve. This guarantees selection of a defective frame under this schedule, while recognising the fault remains a separate task.
:::
:::

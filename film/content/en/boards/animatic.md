Put three index cards on a table. One shows the cart approaching, one shows a hesitation and one isolates the clasp. A reader can look back and forth for as long as needed. On screen the clasp may arrive before the reader has even noticed the hesitation. Assigning durations turns that uncertainty into something you can test.

The lab is a separate three-panel rehearsal at 24 frames per second. It borrows images from the pier, arranged for an experiment in timing. The finished version of *The Last Lamp* has six shots lasting 24 seconds in all. Keep the two plans in different files. Label this one “Approach, pause, clasp” so that a collaborator can tell what question it tests.

## Move from paper to a timeline {#section-1}

::: definition Animatic {#animatic-1}
An **animatic** presents storyboard images in time, usually with rough cuts and sometimes limited movement. It can test the order of information and the opportunity to recognise a gesture. A simple hold on a still drawing is enough to try two durations. Keep the degree of finish comparable while judging a change.
:::

::: definition Cut boundary {#animatic-2}
A **cut boundary** is the instant one panel ends and the next begins. Use frame indices starting at zero. An interval $[a,b)$ includes frame $a$ and continues through frame $b-1$. The index $b$ is available to the next panel. A boundary can equal the total frame count.
:::

::: theorem Build the cut list by addition {#animatic-3}
With consecutive lengths $a,b,c$ frames, the first two cuts are at indices $a$ and $a+b$. The reel ends at boundary $a+b+c$. Divide each boundary by 24 for seconds.
:::

::: proof
The first interval starts at zero and contains $a$ complete frames. The second starts at that boundary and advances the count by $b$. The third advances it by $c$. Because a boundary belongs only to the following interval, no frame is lost or counted twice.
:::

::: example Put the defaults on paper {#ex-animatic-1}
Give the approach 48 frames, the pause 24 and the clasp 36. Which frames show the pause?
::: solution
The pause starts on frame 48 and ends on 71 inclusive. The cut to the clasp is at 72. The three panels occupy $[0,48)$, $[48,72)$ and $[72,108)$. The whole trial plays for 4.5 seconds.
:::
:::

::: widget animatic
a: 48
b: 24
c: 36
caption: Play once with the starting lengths. The orange outline marks the active panel. Predict the cut to the clasp at three seconds. Stop, save a comparison and increase the middle duration to 40 frames. Resume and watch one full loop from frame zero. Does the first cut stay at two seconds? Watch what the cart does during the longer pause.
:::

## Test a change with and without a time limit {#section-2}

Keep a record of both versions. For each panel write down its first visible frame, its duration and its action in a verb. Read the verbs aloud while watching the edit. If you have to say the next verb before the action is visible, revisit the drawing as well as its length.

::: example Give hesitation more time {#ex-animatic-2}
Increase the middle panel by sixteen frames. What changes downstream?
::: solution
The first cut remains at 48. The second moves to 88, about 3.667 seconds. The new total of 124 frames lasts about 5.167 seconds. All later cues move by two thirds of a second if nothing else changes.
:::
:::

::: example Keep the delivery length {#ex-animatic-3}
Can a 40-frame pause fit the original 108 frames without changing the first cut?
::: solution
Keep 48 for the approach and 40 for the pause. Only 20 remain for the clasp, about 0.833 seconds. Test whether a viewer can still find the fastener. If needed, borrow time from the approach instead.
:::
:::

::: quiz
Which change delays the second cut without moving the first?

- [ ] Extend the first panel.
- [ ] Extend the last panel.
- [x] Extend the middle panel.
::: solution
Only the middle length enters the sum for the second boundary without entering the first.
:::
:::

::: example A gesture stretches too {#ex-animatic-4}
Is extending the moving middle panel identical to inserting a still hold at its end?
::: solution
The lab spreads a small motion over the panel duration. Increasing it slows the motion. A separate hold would preserve the original movement and add a still interval. Compare those treatments using an extra copy of the final pose on paper.
:::
:::

::: application A silent viewing test
Make two timed versions ending on the same frame. Give the pause sixteen more frames in one and take eight from each neighbour. Show each viewer only one version on first viewing. Ask when the cart seemed to decide and which mechanical detail they remember. Collect answers before revealing the different timings.
:::

::: warning Playback and frame counts
A browser may skip displayed indices under load. The timed loop also shows all three cards at once. Use it to compare durations, then review a single image at a time for an unbiased first look at the cut.
:::

::: history From a board to layout
[Disney Animation's layout overview](https://www.disneyanimation.com/process/layout/) describes editors assembling storyboards into a movie for layout artists. In 2008 Blender gained viewport annotations, an early step in the [history of Grease Pencil](https://code.blender.org/2023/05/the-next-big-step-grease-pencil-3-0/). Both approaches give the next artist a view to work from.
:::

::: summary
- Set durations in whole frames.
- Add lengths to find cut boundaries.
- Distinguish a hold from slower motion.
- Review timing in a single-image cut.
:::

## Exercises {#exercises}

::: exercise Opening duration {#try-animatic-1 level=1 check="2"}
At 24 fps, how many seconds are 48 frames?
::: solution
Divide 48 by 24 to get two seconds.
:::
:::

::: exercise Last frame {#try-animatic-2 level=1 check="107"}
What is the final index of a 108-frame reel starting at zero?
::: solution
Subtract one from 108 to get 107.
:::
:::

::: exercise Freeze a pose {#try-animatic-3 level=1}
How can you lengthen a shot without slowing its existing gesture?
::: solution
Append a hold on an appropriate pose and leave the original motion timing intact.
:::
:::

::: exercise Second cut {#try-animatic-4 level=2 check="84"}
With first panels of 52 and 32 frames, at what index does panel three start?
::: solution
Add 52 and 32 to obtain boundary 84.
:::
:::

::: exercise Short trial {#try-animatic-5 level=2 check="4"}
How many seconds do 40, 24 and 32 frames occupy together at 24 fps?
::: solution
The sum is 96 frames, exactly four seconds.
:::
:::

::: exercise A late cut {#try-animatic-6 level=2}
An editor places the second boundary at 73 in the default trial. What changes if the total stays fixed?
::: solution
The pause gains frame 72 and the detail loses one frame. The first cut is untouched.
:::
:::

::: exercise Distribute a delay {#try-animatic-7 level=3}
Fit a 40-frame pause into 108 frames while keeping both neighbouring panels at least 32 frames. Give one slider solution.
::: hint
Use the four-frame steps.
:::
::: solution
There are 68 frames to share. Use 36 for the approach and 32 for the clasp. All lengths fit the controls.
:::
:::

::: exercise Watch for learning {#try-animatic-8 level=3}
Why might a shorter second viewing appear clearer than a longer first viewing?
::: hint
Consider familiarity with the clasp.
:::
::: solution
Viewers already know where to look. Counterbalance the order across viewers or compare first responses from separate groups before attributing clarity to timing.
:::
:::

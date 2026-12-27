A drum editor shows sixteen identical buttons. Does the last one land on beat four? At the usual sixteenth-note setting it arrives three steps later. The confusion comes from treating a numbered button, a beat and a duration as the same thing. Leave the sounds off for a moment and read the row as a clock.

## Set the division

:::definition Step and onset {#def-step}
A **step** is one cell of a sequencer. In a regular grid every cell lasts equally long. An enabled cell can trigger a sound at its left edge, the **onset**. The sample or instrument can continue to sound after the cursor leaves the cell.
:::

:::definition Steps per beat {#def-division}
The **subdivision** $s$ is the number of equal steps in one beat. With a quarter-note beat, two steps give eighth notes, three give eighth-note triplets and four give sixteenth notes. A four-beat bar contains $4s$ cells. Empty cells occupy their full share of time.
:::

Zoom until you can see where each heavy beat line meets the lighter subdivisions. Label the first cell one, as on many hardware units. The end of that cell is the start of cell two. If the editor numbers from zero, identify the first cell by its position against the bar line before translating any instructions.

:::theorem Duration and address of a step {#the-length}
At $T$ quarter beats per minute with $s$ steps per beat, a step lasts $d=60000/(Ts)$ milliseconds. Counting from step one, step $j$ starts at $(j-1)d$ milliseconds from the bar line.
:::

:::proof
There are 60,000 milliseconds in a minute, enough for $T$ beats or $Ts$ cells. Dividing gives the time of one cell. Before step $j$ starts, exactly $j-1$ complete cells have elapsed, including any that carry no event.
:::

:::example Four groups of four
At 120 BPM with four steps per beat, where do steps three and thirteen fall?
:::solution
Each step lasts 125 ms. Step three starts after 250 ms, halfway through beat one. Step thirteen starts after 1500 ms, right on beat four. The sixteen cells together take two seconds.
:::
:::

:::widget grid
title: Choose the step length
tempo: 120
parts: 4
step: 3
caption: Compare at 120 BPM with step three selected. Change from four steps per beat to three and then two. Follow the orange cell across the heavy beat boundaries. The selector covers the first four cells of each new grid.
:::

:::example Triplet landing
A player wants the last of three equal divisions inside a beat at 100 BPM. Which step in the opening beat and how far from its start?
:::solution
The beat lasts 600 ms, so each division lasts 200 ms. Select step three for a 400 ms onset. The next beat begins at 600 ms, leaving a full division after the onset.
:::
:::

## Choose the coarsest grid that works

:::example A precise halfway point
A cue must land halfway through every beat. Can a three-step grid mark that point exactly? Which other choices in the experiment can?
:::solution
Halving three gives one and a half steps. A cell boundary requires an integer count. Two, four and six steps per beat all give an exact halfway point. Two is the simplest choice here.
:::
:::

:::example Duration across a boundary
A 280 ms recording starts in a 125 ms cell. If the neighbouring cell triggers another copy, how long would both play together with unrestricted playback?
:::solution
The second begins 125 ms later. The first still has $280-125=155$ ms left. A sampler set to cut the previous voice could shorten this overlap, even with the same grid.
:::
:::

:::intuition Measure a silent lane
Create a one-bar empty clip in 4/4 at 120 BPM and mute its output. Set a sixteenth-note grid and place one short event on the third cell. Note its time. Change the visible grid to eighth-note triplets without moving the event. Inspect whether it falls between lines. On a duplicate, drag it to the third triplet cell. Measure both timestamps and check that the clip end stays at the same bar line.
:::

:::quiz
Why can changing the displayed grid leave the sound untouched?
- [ ] Empty cells vanish
- [ ] Tempo always compensates
- [x] Existing events can retain their timestamps
:::solution
A snap guide may affect the next edit. Moving existing events is a separate operation.
:::
:::

:::warning Check the sequencer’s unit
Some devices hold the number of buttons constant when you change the time represented by each button. Here the bar stays fixed and the cell count changes. Confirm which quantity your sequencer holds before switching resolution on an existing part.
:::

:::history A programmable row
The [Roland CR-78 history](https://articles.roland.com/cr-78-the-whole-story/) traces the move from preset rhythms to player programming. Choosing the positions of individual attacks became part of designing the performance.
:::

## Where this leads

Lengthen one interval within a pair in [[pulse/swing]] or let different lane lengths interact in [[pulse/cycles]].

:::summary
- A cell starts at its left boundary.
- Count completed steps before an onset.
- Equal cells can carry unequal sound lengths.
- Check whether changing resolution moves existing events.
:::

## Exercises

:::exercise Triplet bar {level=1 check="12"}
How many cells are there in four beats of three steps each?
:::solution
Four times three gives twelve.
:::
:::

:::exercise Eighth notes {level=1 check="250"}
Find step length in ms at 120 BPM with two steps per beat.
:::solution
Half a 500 ms beat gives 250 ms.
:::
:::

:::exercise Opening cell {level=1 check="0"}
How many ms pass before the first step begins?
:::solution
No cell has elapsed, so the onset is at zero.
:::
:::

:::exercise Third beat {level=2 check="7"}
In a three-step subdivision, which numbered cell begins beat three?
:::solution
Six cells precede it. Add one for cell seven.
:::
:::

:::exercise A later onset {level=2 check="375"}
At 120 BPM with four steps per beat, when does step four begin in ms?
:::solution
Three intervals of 125 ms give 375 ms.
:::
:::

:::exercise Find tempo {level=2 check="150"}
Four equal steps each last 100 ms and make one beat. Find BPM.
:::solution
One beat lasts 400 ms. Divide 60,000 by 400 for 150 BPM.
:::
:::

:::exercise Two target points {level=3}
Find the smallest uniform subdivision that can place an onset at one third and another at half a beat. Identify both cells in beat one.
:::hint
The subdivision must divide evenly by both two and three.
:::
:::solution
Use six cells. One third comes after two cells at step three. Half comes after three cells at step four.
:::
:::

:::exercise Fixed hardware row {level=3}
A sixteen-cell device plays three cells per beat. How many complete 4/4 bars fit, and where should the loop end for one exact bar?
:::hint
Compare available cells with cells per bar.
:::
:::solution
One complete bar needs twelve cells, leaving four. Place the loop boundary after cell twelve, at the start of cell thirteen, if the device supports it.
:::
:::

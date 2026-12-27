A single tap feels isolated at the end of a phrase. You add a delay to answer it, but the echo lands directly on the next attack. Before changing the effect level, decide where the copy should arrive. The tempo tells you the length of each subdivision. The space available in the source tells you which of those subdivisions can work.

## Convert a beat position to a delay

:::definition Delay time {#def-delay}
A **delay** takes an incoming signal and presents a copy later. Delay time is measured from a point in the original to the corresponding point in the copy. If the original attack starts 20 ms into a file, the same attack in a copy delayed by 300 ms begins 320 ms after the file’s start.
:::

:::definition Onset window {#def-gap}
Here the **gap** is measured from the original attack to the next event you want to protect. A positive remainder tells you how long the repeat can sound before that event. The remainder can also be negative, indicating that the repeat begins after the protected event has started.
:::

:::example A reply on the last sixteenth
At 120 BPM the next source attack is one quarter-note beat away. Where does a delay of three sixteenths land?
:::solution
A quarter-note beat lasts 500 ms. Divide by four for 125 ms per sixteenth. The third subdivision after the source begins at 375 ms. This leaves 125 ms until the next attack. The delay is also the length of a dotted eighth note.
:::
:::

:::theorem Count subdivisions from the original {#the-step}
For tempo $T$ in quarter beats per minute and $n$ sixteenth notes, delay time is $D=15000n/T$ ms. If the next attack is $W$ ms away and the useful repeat lasts $B$ ms, its full body fits before that attack when $D+B\leq W$.
:::

:::proof
A minute contains 60000 ms. Divide by tempo to get one quarter note, divide again by four for a sixteenth and multiply by the number of steps. Add the repeat’s own duration to locate its end. Every time is measured from the same source onset.
:::

:::widget echo
title: Make a delay answer in time
tempo: 120
steps: 3
gap: 500
caption: Save three steps at 120 BPM with a 500 ms gap. Set four steps and watch the repeat meet the marker. Change to five to see a negative remainder. Restore three and slow the tempo to 90 BPM. At low volume listen for the distance between the original and the first copy.
:::

:::example A repeat that almost fits
The repeat starts at 375 ms, the next attack at 500 ms and the copied sound lasts 150 ms. Does it fit?
:::solution
The copied body extends to 525 ms, overlapping the next attack by 25 ms. A shorter source edit, a quicker fade on the delay return or a two-step setting can make room. Listen to the overlap before cutting. A little continuity may be useful.
:::
:::

## Choose straight, dotted or triplet timing

:::example Triplets on a millisecond control
At 100 BPM you want one eighth-note triplet interval. Can this sixteenth-step slider select it exactly?
:::solution
One beat is 600 ms. Three equal triplet intervals divide it into 200 ms each. A sixteenth at that tempo is 150 ms, so the target is four thirds of a step. Use a triplet sync option in the workstation or enter 200 ms manually.
:::
:::

:::example A fixed gap at a slower tempo
At 90 BPM a recorded gap stays fixed at 500 ms. What happens to the previous three-step delay?
:::solution
Three steps take 500 ms, so the repeat starts exactly at the next attack. Two steps take about 333.33 ms and leave about 166.67 ms. The result depends on whether the source itself follows tempo or stays at its recorded duration.
:::
:::

:::intuition Build a single answer on a return
Use one recorded tap and a later contrasting event. Put a delay on a return, select wet only and turn feedback down to zero. Send the tap to it. Measure the actual source-to-event gap and choose two candidate subdivisions. Print each version and locate the first repeat by its attack. Check whether the useful tail fits before the next event. If only the last tap of a phrase should echo, automate the send around that source hit. Keep the return open long enough for the selected copy to arrive.
:::

:::quiz
The display reads zero time left. What is aligned?
- [ ] The end of the repeat and the gap start
- [ ] Two complete silent intervals
- [x] The repeat onset and the next attack marker
:::solution
The readout subtracts only the onset delay from the available gap.
:::
:::

:::warning This lab times one repeat
The diagram uses schematic wave shapes. The audition uses an isolated 120 ms tap and a quieter copy. The next attack is represented by a marker and is silent in the test. A real delay can add filtering or multiple echoes and may react to a changing project tempo.
:::

:::history Delay in a compact pedal
The [BOSS guide to delay pedals](https://articles.boss.info/the-complete-guide-to-delay-pedals/) traces the move toward digital delay pedals, including the DD series that began in 1983. A measurable delay time makes it practical to plan a repeat against a grid.
:::

## Where this leads

Feed the copy back into the delay and count later arrivals in [[space/feedback]].

:::summary
- Delay is measured between corresponding source and copy positions.
- A sixteenth lasts one quarter of a quarter-note beat.
- Check the duration of the copied sound as well as its onset.
- Keep the return open until the intended repeat arrives.
:::

## Exercises

:::exercise Sixteenth {level=1 check="125"}
Find a sixteenth in ms at 120 BPM.
:::solution
One quarter of 500 gives 125.
:::
:::

:::exercise Eighth {level=1 check="2"}
How many sixteenths make a straight eighth?
:::solution
Two sixteenths make one eighth.
:::
:::

:::exercise Dotted eighth {level=1 check="375"}
Find a dotted eighth in ms at 120 BPM.
:::solution
Three times 125 gives 375.
:::
:::

:::exercise Late echo {level=2 check="-125"}
A 625 ms delay faces a 500 ms gap. Find signed remainder in ms.
:::solution
Subtract 625 from 500 for −125.
:::
:::

:::exercise Dotted quarter {level=2 check="750"}
Find six sixteenths in ms at 120 BPM.
:::solution
Six times 125 gives 750.
:::
:::

:::exercise Triplet {level=2 check="200"}
At 100 BPM, divide one beat equally into three. How many ms per interval?
:::solution
One beat is 600 ms. Divide by three for 200.
:::
:::

:::exercise Longest step that fits {level=3}
At 120 BPM with a 650 ms gap and 160 ms useful tail, find the greatest whole number of sixteenths that fits.
:::hint
Reserve the tail before dividing.
:::
:::solution
Subtract 160 to leave 490 ms. Three steps take 375 ms. Four need 500 ms, so choose three.
:::
:::

:::exercise Recover the tempo {level=3}
A three-step delay is exactly 300 ms. Find the quarter-note tempo.
:::hint
Convert the observed duration to one beat.
:::
:::solution
Each step is 100 ms, so a quarter lasts 400 ms. Divide 60000 by 400 for 150 BPM.
:::
:::

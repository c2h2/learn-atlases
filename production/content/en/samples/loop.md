A steady hum can become a playable sustained sound if you repeat a short piece of it while a key is held. Set a loop by eye, however, and a small click may return dozens of times a second. Even two carefully chosen zero crossings can make a rough join. Look at how the waveform approaches each boundary as well as its height there.

## Inspect a cycle on either side of the seam

:::definition Loop seam {#def-seam}
A forward **loop** reuses a selected interval of a recording. At the end the playhead returns to the start. The **seam** is the join between the outgoing end and the incoming beginning. An abrupt level change there can introduce unwanted high-frequency energy every time the playhead wraps.
:::

:::definition Zero crossing and slope {#def-crossing}
A **zero crossing** occurs where a waveform passes through zero amplitude. A rising crossing has positive slope and a falling one negative slope. The figure reports the starting value minus the ending value. It also compares the slopes after scaling each by the maximum slope of the sine wave.
:::

Follow the upper and lower motion of the trace through the vertical pin. Two copies of the same interval appear side by side. If their heights disagree, a step is visible. If they reach the same height from opposite directions, the trace can form a sharp corner. These are different defects and they respond differently to a change of loop position.

:::example Zero at both ends
A sine starts at phase zero and runs for 2.5 cycles. Does it join smoothly to its next copy?
:::solution
The first crossing rises through zero. The last falls through zero. Their values match, but the relative slopes are +1 and −1. The reported slope jump is two. Repeating the piece creates a corner at every join.
:::
:::

:::theorem Match a periodic source by phase {#the-phase}
For a steady sine, an integer number of complete cycles makes the starting and ending values and slopes agree at any chosen start phase. At source frequency $f$ and cycle count $N$, the loop duration is $N/f$ seconds and it repeats $f/N$ times per second.
:::

:::proof
At the beginning the normalised value and slope are $\sin\phi$ and $\cos\phi$. At the end they are evaluated at $\phi+2\pi N$. Both functions return to their initial values after every full turn. Each source cycle consumes $1/f$ seconds, so $N$ cycles consume $N/f$ seconds.
:::

:::widget loop
title: Make the loop seam quiet
turns: 2.5
phase: 0
caption: Compare the initial 2.5 cycles at 0°. Move the in-point phase to 90° without changing length. Inspect both jumps. Now choose three cycles and sweep the start phase. Use Listen at low level to compare a corner with an integer-cycle join.
:::

:::example A jump at the crest
Keep 2.5 cycles but begin at 90 degrees. What changes?
:::solution
The segment starts at +1 and ends at −1. The jump from end to start is +2, the full peak-to-peak distance. Both slopes are zero. Matching slopes alone leaves this large amplitude step intact.
:::
:::

:::example Count the joins
How often does a 220 Hz source repeat if the loop holds 2.5 cycles? What about two full cycles?
:::solution
The rates are $220/2.5=88$ and $220/2=110$ repeats per second. A clean two-cycle loop still sounds at 220 Hz. The playhead’s return rate and the frequency of the waveform inside it describe different things.
:::
:::

## Move from a sine to a recording

:::example A sample-index decision
At 48 kHz, a 200 Hz sine needs a loop of three cycles. How many sample frames belong in the loop?
:::solution
A cycle spans $48000/200=240$ frames. Select 720 frames. With a start at frame 1000 and an exclusive end, choose 1720. Including the sample at 1720 as well would duplicate the phase at the beginning.
:::
:::

:::intuition Build a sustain loop
Record a steady sound you make yourself. Leave the first attack outside the loop and choose two similar sections in the stable body. Zoom to crossings that move in the same direction. Hold one sampler key and listen for repeated ticks, pitch wobble or a periodic change of level. Move one boundary by a few samples and compare. For a more complex texture, test a short loop crossfade using spare audio on both sides. Keep a separate release so the note can end naturally.
:::

:::quiz
Which test gives the strongest evidence of a clean join in a steady sine?
- [ ] Both values are near zero
- [ ] Both slopes are near zero
- [x] Values and slopes agree across the seam
:::solution
Matching both quantities makes the sine continue in the same direction at the expected height.
:::
:::

:::warning Compare boundaries at the same instant
A digital loop often plays its last included sample and then the start sample. Adjacent samples of a clean waveform need not be equal. Compare the expected continuation at the excluded boundary, inspect surrounding samples and check the sampler’s end convention. Real sources can drift in pitch or level over many cycles.
:::

:::history From recording to instrument
The [Live instrument reference](https://www.ableton.com/en/live-manual/12/live-instrument-reference/) describes separate sustain-loop and release settings in Sampler. A short recorded body can support different key lengths while the initial attack plays once.
:::

## Where this leads

Assign a root key to the finished recording in [[samples/zones]] or build many short windows in [[samples/grains]].

:::summary
- Keep the initial attack outside a sustain loop when possible.
- Inspect both waveform value and slope.
- A loop return rate can differ from the source pitch.
- Check sample-boundary conventions before trimming.
:::

## Exercises

:::exercise Return rate {level=1 check="110"}
A 220 Hz sine repeats two cycles per loop. Enter returns per second.
:::solution
Divide 220 by two to get 110.
:::
:::

:::exercise Full cycles {level=1 check="0"}
Find the value jump for three complete sine cycles.
:::solution
The endpoint repeats the starting value, giving zero.
:::
:::

:::exercise Opposite slopes {level=1 check="2"}
Start slope is +1, end slope −1. Enter start minus end.
:::solution
One minus negative one gives two.
:::
:::

:::exercise Loop duration {level=2 check="15"}
Find the duration in ms of three 200 Hz cycles.
:::solution
Three divided by 200 is 0.015 seconds or 15 ms.
:::
:::

:::exercise Whole frames {level=2 check="480"}
How many frames cover four 400 Hz cycles at 48 kHz?
:::solution
Four times 120 frames gives 480.
:::
:::

:::exercise A high join {level=2}
Can a loop join cleanly at a nonzero value?
:::solution
Yes. A full cycle of a steady sine repeats both value and slope at every phase.
:::
:::

:::exercise An awkward period {level=3}
At 48 kHz, why is one 220 Hz cycle difficult to select exactly by whole frames? Find a longer exact integer-cycle choice.
:::hint
Reduce the fraction for frames per cycle.
:::
:::solution
One cycle occupies $48000/220=2400/11$ frames. Eleven cycles occupy exactly 2400 frames. A real recording may still drift from its nominal pitch.
:::
:::

:::exercise A slow pulse remains {level=3}
A real loop has accurate crossings and no clicks, yet its level pulses every 300 ms. What should you inspect?
:::hint
The seam is only one moment in each repeat.
:::
:::solution
Inspect the amplitude envelope across the whole loop. A natural swell can repeat with the loop even when both edges are smooth. Try a more stable body or a longer, carefully blended span.
:::
:::

Start with one smooth sine wave. Add a second tone at twice the frequency, then a third at three times the frequency. The trace changes shape, yet the whole stack returns to its starting shape on the same schedule as the original sine. This gives you a way to design a brighter source before reaching for a filter.

## Read the spectrum beside the waveform

:::definition Oscillator and period {#def-oscillator}
An **oscillator** generates a repeating change in a signal. At frequency $f$ Hz it completes $f$ cycles each second. One cycle lasts $1/f$ seconds, the **period**. In the lab the left trace always spans one cycle of the chosen base frequency. The width on screen is fixed even when the actual duration changes.
:::

:::definition Partial and harmonic {#def-harmonic}
A **partial** is a sinusoidal component of a complex sound. A **harmonic** is a partial at a positive integer multiple of a fundamental frequency $f_0$. The fundamental is harmonic one. The right display has one slot per harmonic number, with height proportional to its amplitude before playback scaling.
:::

For a controlled experiment use amplitude $1/n$ for harmonic number $n$. The second has half the amplitude of the fundamental, the third has one third and the eighth has one eighth. All start at a rising zero crossing. The downward steps in bar height and the shape of the corresponding wave are two descriptions of the same source.

:::example Eight components
With a 220 Hz fundamental and a limit of eight, find the top frequency, relative amplitude of that line and the fundamental period.
:::solution
The top line is $8(220)=1760$ Hz with amplitude $1/8=0.125$ relative to the first. One fundamental cycle takes $1000/220\approx4.545$ ms. In that time the top component completes eight cycles.
:::
:::

:::theorem A shared period from integer multiples {#the-repeat}
Adding harmonic components at $nf_0$ preserves a repeat time of $1/f_0$ when their amplitudes and phases remain fixed. The lab always keeps the fundamental, so this is its shortest positive repeat time.
:::

:::proof
During $1/f_0$ seconds the component at $nf_0$ completes exactly $n$ turns. Every component returns to its earlier value and direction together. Adding those values therefore produces the same sum. The nonzero fundamental itself needs a full turn to repeat its entire waveform.
:::

:::widget oscillator
title: Build an oscillator one partial at a time
base: 220
count: 8
odd: 0
caption: Compare the initial eight harmonics. Set the limit to one and switch between Sine and Stack at low level. Restore eight, enable Odd only and inspect which bars disappear. Increase the limit to nine and compare the top frequency with the earlier reading.
:::

## Make the waveform family audible

:::example Remove every even line
With the limit still at eight and odd-only selected, how many components remain? What is the new highest frequency at 220 Hz?
:::solution
Numbers 1, 3, 5 and 7 remain. The highest present line is $7(220)=1540$ Hz. A limit of eight allows the eighth harmonic, while the odd-only selection excludes it.
:::
:::

Keeping all the lines with these amplitudes and phases gives a finite approximation to a descending sawtooth. Keeping only the odd lines gives a square-like family. In the odd case every component changes sign after half a fundamental period. The second half of the waveform therefore mirrors the first across the horizontal axis.

:::example Change the keyboard register
Keep nine harmonics and raise the base from 220 to 440 Hz. Which visual features should change?
:::solution
Every line doubles in frequency, with the ninth now at 3960 Hz. The period halves to about 2.273 ms. The relative bar heights and shape across one displayed cycle stay fixed because their ratios and phases are unchanged.
:::
:::

:::example A finite digital limit
Suppose an instrument running at 48 kHz plays a 3000 Hz fundamental. Which harmonic numbers fit strictly below half the sample rate?
:::solution
Half the rate is 24,000 Hz. Seven multiples reach 21,000 Hz. The eighth lands exactly on the boundary, so retain at most seven for this strict test. A production oscillator needs a strategy to suppress components that would fold back.
:::
:::

:::intuition Build a patch one control at a time
Initialise an additive instrument or layer simple sine oscillators. Set one sustained note and keep vibrato, filtering and effects off. Add a second oscillator one octave up at half the first amplitude. Then mute it and try a third harmonic at one third amplitude. Match monitoring levels between versions and record which change alters the colour most clearly. Save both versions before filtering so the original spectrum remains available for comparison.
:::

:::quiz
With odd-only enabled, which change adds a line?
- [ ] Limit seven to eight
- [x] Limit eight to nine
- [ ] Change the fundamental only
:::solution
Nine is an allowed odd harmonic. Changing the fundamental relocates existing lines.
:::
:::

:::warning Finite sums and playback level
The drawing rescales the wave for display. The listening tests match steady whole-cycle RMS between the sine and the stack before brief edge fades. Equal RMS does not imply identical perceived loudness. A finite harmonic sum also rounds or ripples around sharp edges.
:::

:::history An oscillator in a browser
The [2021 Web Audio Recommendation](https://www.w3.org/TR/2021/REC-webaudio-20210617/) includes periodic waveforms described by sinusoidal coefficients. This lab adds a small, explicit set of components for inspection.
:::

## Where this leads

Let a second source drift away from an exact multiple in [[synth/detune]] or shape the upper harmonics in [[synth/lowpass]].

:::summary
- A harmonic sits at an integer multiple of the fundamental.
- The highest allowed line can be absent.
- Relative amplitude and phase shape the waveform.
- Limit the spectrum to frequencies a digital system can represent.
:::

## Exercises

:::exercise Third harmonic {level=1 check="660"}
Find the third harmonic in Hz above a 220 Hz fundamental.
:::solution
Three times 220 gives 660 Hz.
:::
:::

:::exercise Fourth amplitude {level=1 check="0.25"}
Enter the relative amplitude of harmonic four under the all-harmonic rule.
:::solution
The reciprocal is one quarter.
:::
:::

:::exercise Odd count {level=1 check="6"}
How many odd harmonics lie from one through twelve?
:::solution
The six odd numbers are 1, 3, 5, 7, 9 and 11.
:::
:::

:::exercise Period {level=2 check="4"}
Find the period in ms for a 250 Hz base.
:::solution
Divide 1000 by 250 to obtain 4 ms.
:::
:::

:::exercise Top odd line {level=2 check="4840"}
At 440 Hz, limit twelve and odd only, find the highest present frequency in Hz.
:::solution
The eleventh line gives $11(440)=4840$ Hz.
:::
:::

:::exercise A fixed trace {level=2}
Why can the trace look unchanged while frequency doubles?
:::solution
The time axis always spans one complete fundamental cycle. Its actual duration halves.
:::
:::

:::exercise Only even lines {level=3}
Outside the lab, retain only harmonics 2, 4 and 6 of 200 Hz. Find the shortest repeat time and explain.
:::hint
Find the lowest shared frequency unit.
:::
:::solution
All lines are multiples of 400 Hz and 400 itself is present. Their shortest common period is 2.5 ms, half the original 5 ms.
:::
:::

:::exercise A strict upper edge {level=3}
At 44.1 kHz with a 4000 Hz fundamental, find the largest integer harmonic below half the sample rate. What changes if only odd lines are retained?
:::hint
Compare the nearest integer multiples to the upper limit.
:::
:::solution
The limit is 22,050 Hz. Harmonic five is 20,000 and six is 24,000. Five stays highest in either case, but only 1, 3 and 5 survive the odd selection.
:::
:::

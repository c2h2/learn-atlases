Both microphones sound full on their own. Bring them up together and a certain pitch nearly disappears. Turning either channel down brings some of that pitch back. This is a useful clue. The microphones may have captured different points in the same wave cycle, so their contributions can oppose each other when they meet on a bus.

## Turn a path difference into time

:::definition Path difference {#def-path}
The **path difference** is the extra distance a sound travels from its source to one microphone compared with the other. The experiment assumes sound travels at 343 metres per second, or 34.3 centimetres per millisecond. A path difference of $d$ centimetres gives a time difference of $d/34.3$ milliseconds.
:::

:::definition Phase lag and polarity {#def-polarity}
A delay of $t$ seconds shifts a tone of frequency $f$ Hz by $ft$ cycles or $360ft$ degrees. A **polarity reversal** multiplies every sample by negative one. For a single sine wave this is equivalent to half a cycle, regardless of its frequency.
:::

Delay and polarity can give identical results at one frequency. Across a wide spectrum a fixed delay moves low tones through fewer cycles than high tones. Reversing polarity changes the sign of all of them. That distinction matters when an attack contains both a low thump and a bright click.

:::example Just over a millisecond
The second path is 34.5 cm longer. Estimate its delay and the lag at 500 Hz.
:::solution
Divide 34.5 by 34.3 for about 1.006 ms. A 500 Hz wave lasts 2 ms per cycle, so the lag is slightly over half a cycle. Using the unrounded delay gives about 181.05 degrees.
:::
:::

## Predict what survives in mono

:::theorem Mean of two equal sine waves {#the-sum}
For two equal-amplitude sine waves at the same frequency and phase difference $\phi$, their arithmetic mean has amplitude $\lvert\cos(\phi/2)\rvert$ times that of one input. Use consistent angle units. With the second signal inverted, add half a cycle to the phase difference.
:::

:::proof
Take the two signals as $\sin(x)$ and $\sin(x+\phi)$. Their mean equals $\sin(x+\phi/2)\cos(\phi/2)$ by the sine addition identity. The first factor supplies the oscillation and the magnitude of the second supplies its amplitude. Dividing by two makes identical aligned signals match one input.
:::

:::widget pair
title: Check two microphones together
path: 34.5
freq: 500
flip: 0
caption: Compare the default 500 Hz case with 1000 Hz at the same distance. Return to 500 Hz and invert the second input. The upper traces show the inputs and the lower one their mean. Keep playback low when switching from a near-null to Mic A.
:::

:::example Near silence
At the initial lag of 181.05 degrees, how much of a single tone survives?
:::solution
The magnitude of the cosine of 90.525 degrees is about 0.0092. The mean retains just under 1% of the original amplitude. At an exact 180 degrees the ideal equal inputs would cancel completely.
:::
:::

:::example An octave higher
What happens at 1000 Hz for the same 34.5 cm difference?
:::solution
The path lag doubles to about 362.1 degrees. One complete turn brings the waves almost into alignment. The mean amplitude is close to 100%. Inverting the second microphone to recover 500 Hz would now weaken 1000 Hz.
:::
:::

:::example Unequal levels
At exact opposition, one microphone gives amplitude one and the other 0.7. What remains in the arithmetic mean?
:::solution
Subtract the opposing amplitudes and divide by two. The residual is 0.15 relative to the stronger input. A complete null requires matched amplitudes as well as opposing phase.
:::
:::

The path difference can also be zero even when the microphones are far apart. Two capsules on a circle centred on the source have equal direct path lengths. Reflections, polar response and the shape of a real source can still make the recordings differ.

:::intuition Check one placement change
Record a short sound you make yourself into two tracks simultaneously. Listen to each, then combine them in mono at moderate level. Mark both first arrivals. Try one polarity reversal and restore it. Move one microphone, record again and compare after matching the individual levels. If the room microphone is meant to convey distance, also judge the stereo image before aligning waveforms electronically. Document the placement as well as the winning setting.
:::

:::quiz
Why can one polarity switch improve the low end while weakening a higher band?
- [ ] The speed of sound doubled
- [x] A path delay gives different lags at different frequencies
- [ ] The switch affects low tones alone
:::solution
Inversion swaps reinforcement and cancellation relationships across the spectrum.
:::
:::

:::warning The average is a defined test
A mixer may sum at unity instead of averaging. The direct sum is twice the amplitude of the mean whenever the result is nonzero. Real microphones differ in gain, pattern and reflected arrivals. The periodic dips from two delayed copies form a comb-like response.
:::

:::history Reading a comb response
Eberhard Sengpiel’s [delay and comb-filter diagrams](https://sengpielaudio.com/calculator-combfilter.htm) show repeated peaks and dips from a delayed copy. Our two-tone comparison samples two positions on that response.
:::

## Where this leads

Trace a delayed copy through a headphone path in [[capture/cue]] or inspect stereo folding in [[console/mono]].

:::summary
- Measure distance from the sound source to each capsule.
- A fixed time delay produces frequency-dependent phase shifts.
- Polarity reversal changes every sample’s sign.
- Check both microphones together after judging them alone.
:::

## Exercises

:::exercise Path time {level=1 check="1"}
At the stated speed, how many ms correspond to 34.3 cm?
:::solution
The sound travels 34.3 cm in 1 ms.
:::
:::

:::exercise Period {level=1 check="2"}
Find the period in ms at 500 Hz.
:::solution
Divide 1000 by 500 for 2 ms.
:::
:::

:::exercise Aligned mean {level=1 check="100"}
Identical signals are aligned. Enter their mean amplitude as a percentage of one input.
:::solution
The average reproduces one input, giving 100%.
:::
:::

:::exercise Quarter turn {level=2 check="90"}
What lag in degrees does 1 ms give at 250 Hz?
:::solution
A quarter cycle gives 90 degrees.
:::
:::

:::exercise Invert {level=2 check="0"}
Two equal aligned signals are averaged after inverting one. Enter the remaining amplitude.
:::solution
Each sample cancels its opposite, leaving zero.
:::
:::

:::exercise Extra distance {level=2 check="68.6"}
How many centimetres give 2 ms delay at 343 m/s?
:::solution
Twice 34.3 gives 68.6 cm.
:::
:::

:::exercise First cancellation {level=3}
Two matched copies differ by exactly 2 ms. Find the lowest positive cancellation frequency and the next one.
:::hint
Look for odd multiples of half a cycle.
:::
:::solution
Half a cycle in 2 ms gives 250 Hz. One and a half cycles give 750 Hz. Both put the signals in opposition.
:::
:::

:::exercise One tone cannot prove alignment {level=3}
A 1000 Hz tone adds perfectly. Could a 500 Hz tone still cancel? Give a time difference that does this.
:::hint
Try a full cycle of the higher tone.
:::
:::solution
Yes. One millisecond is a whole 1000 Hz cycle and half a 500 Hz cycle. The same delay gives opposite outcomes.
:::
:::

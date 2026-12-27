A file passes a sample-peak check. After conversion, a different meter reports a higher peak than you expected. Before assuming either reading is wrong, ask where each meter looked. Stored samples occur at a finite set of instants. A reconstructed waveform can reach its largest magnitude between them. One known sine wave makes the distinction visible.

## Two kinds of maximum

:::definition Sample peak {#def-sample}
The **sample peak** is the greatest absolute value in the stored sample sequence, compared here with unit full scale. It can be found by looking at every sample once. In the diagram each orange point is one sample. Only the heights of those points enter the sample-peak readout.
:::

:::definition True peak {#def-truepeak}
A **true-peak** measurement estimates the greatest magnitude of the reconstructed audio waveform relative to full scale, reported in dBTP. Real meters can use oversampling and interpolation to estimate it. The lab has the advantage of a known continuous sine, so its reference peak is given exactly by the chosen amplitude.
:::

:::example Count the observations per cycle
A 12 kHz sine is sampled at 48 kHz. How many observations are available per cycle and how far does the phase advance?
:::solution
Divide 48000 by 12000 to obtain four samples per cycle. Each new sample is a quarter cycle later, a 90° phase advance. The next four observations repeat the same relative positions if the frequency and clocks are exact. A longer observation alone may therefore miss exactly the same crest.
:::
:::

:::theorem The missing crest in four samples {#the-phase}
Let peak amplitude be $A$ and starting phase $\phi$ between 0° and 90°. At four samples per cycle the greatest sampled magnitude is $A\max(\sin\phi,\cos\phi)$. The gap in dB is $-20\log_{10}\max(\sin\phi,\cos\phi)$.
:::

:::proof
The first four samples relative to amplitude are sine, cosine, negative sine and negative cosine of the starting phase. Take absolute values and retain the larger pair. Divide the continuous peak by that sampled maximum. The common amplitude cancels, leaving a gap controlled entirely by phase for this frequency ratio.
:::

:::widget truepeak
title: Look between sample peaks
phase: 45
peak: 1
caption: Save 45° and a waveform peak of +1 dB. Compare the blue curve with the dashed full-scale lines and the orange samples. Move phase to zero and then 90°. Restore 45° and lower the waveform peak. Watch whether the gap changes. This high-frequency test is visual only.
:::

:::example A peak above the reference
At 45° the continuous peak is +1 dBTP. Where is the sample peak?
:::solution
Both sine and cosine equal about 0.707. The sampled magnitude is 3.01 dB below the continuous maximum. The meter reads about −2.01 dBFS even though the reconstructed peak exceeds the full-scale reference by 1 dB. All displayed samples fit inside the reference lines.
:::
:::

## Interpret a delivery measurement

:::example A different starting phase
With the same continuous level, what changes at 30° and 60°?
:::solution
At 30° the cosine is about 0.866 and is larger than the sine. At 60° the sine takes the same larger value. Both phases give a gap of about 1.25 dB and sampled peak around −0.25 dBFS. The largest samples occur at different positions.
:::
:::

:::example Gain before a specified ceiling
A hypothetical delivery brief asks for at most −1 dBTP. Your measured maximum is +1 dBTP. What simple linear change would meet that reading before any further processing?
:::solution
Lower the signal by 2 dB. For unchanged waveform shape the peak falls to −1 dBTP. Integrated loudness may also fall. Re-measure the actual delivery file, since resampling or encoding can change the waveform and its peak positions.
:::
:::

:::intuition Keep a delivery log
Place a sample-peak meter and a true-peak meter after the final processing chain in a copy of your session. Reset both and play the complete mix. Note the highest values and their positions. Render the intended format, import the file into an empty session at its own rate and repeat the measurements with no additional processing. Inspect one passage where the meters disagree. If the final true peak exceeds the brief, adjust the upstream gain or limiter, render again and repeat the entire measurement. Record file name, rate, format, meter mode and result together.
:::

:::quiz
Why does changing the sine amplitude alone leave the model’s gap fixed?
- [ ] The samples are frozen
- [x] Both maxima scale by the same factor
- [ ] Phase also changes automatically
:::solution
The gap is a ratio in dB. A common positive multiplier cancels.
:::
:::

:::warning One sine cannot bound all programme material
The 3.01 dB maximum gap belongs to this four-sample sine example. Different frequencies, combinations of components, conversion filters and meter designs can produce other results. The plotted curve is known in advance. Drawing straight lines between samples would miss its inter-sample peaks.
:::

:::history True peak in the measurement recommendation
[ITU-R BS.1770](https://www.itu.int/rec/R-REC-BS.1770) pairs programme loudness guidance with a method for estimating true peak. Its Annex 2 describes why a peak-sample meter alone can miss reconstructed maxima.
:::

## Where this leads

Control peaks and inspect recovery in [[finish/ceiling]].

:::summary
- Stored and reconstructed maxima can differ.
- Sampling phase matters in the four-point test.
- A common gain changes both maxima in dB equally.
- Check the final converted file against its brief.
:::

## Exercises

:::exercise Samples per cycle {level=1 check="4"}
How many samples per cycle for 12 kHz at 48 kHz?
:::solution
Divide 48 by 12 for four.
:::
:::

:::exercise Phase step {level=1 check="90"}
Four samples per cycle give what phase step in degrees?
:::solution
Divide 360 by four for 90°.
:::
:::

:::exercise Aligned peak {level=1 check="0"}
At starting phase zero, find gap in dB.
:::solution
Sample one after the start reaches the crest, giving zero gap.
:::
:::

:::exercise Unit sine {level=2}
A unit sine starts at 45°. Estimate the sample peak in dBFS.
:::solution
The factor is $1/\sqrt{2}$, about −3.01 dBFS.
:::
:::

:::exercise Meet a ceiling {level=2 check="-2"}
A peak of +1 dBTP must become −1 dBTP. Find signed gain in dB.
:::solution
Target minus measured is −2 dB.
:::
:::

:::exercise Another frequency {level=2}
A sine at 6 kHz uses 48 kHz sampling. How many samples per cycle, and does the four-point formula apply?
:::solution
There are eight samples per cycle. The four-point result assumed 90° steps and must be recalculated.
:::
:::

:::exercise Largest gap {level=3}
Why is 45° the largest gap in this model?
:::hint
Minimise the larger of sine and cosine.
:::
:::solution
Over the quadrant sine increases and cosine decreases. Their maximum reaches its minimum where they are equal, at 45°. This minimises sampled magnitude relative to the known peak.
:::
:::

:::exercise New peaks after conversion {level=3}
A master meets its ceiling before sample-rate conversion but exceeds it afterward. Give a verification plan.
:::hint
Test the signal after its last transformation.
:::
:::solution
Measure the converted file with the same true-peak mode and confirm that no extra gain is present. Lower the pre-conversion ceiling or apply suitable final control, then re-render and measure the delivered version again.
:::
:::

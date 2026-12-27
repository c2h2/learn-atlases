You add a second oscillator to a sustained patch. Both oscillators have steady levels, yet the combined note now swells and recedes. Move the second tuning control a little and the swells speed up. A tiny difference in frequency has produced a much slower pattern in amplitude. You can set that motion by ear and verify it with a stopwatch.

## Measure a small pitch separation

:::definition Cent offset {#def-cent}
A **cent** is one hundredth of an equal-tempered semitone. There are 1200 cents in an octave. If the first oscillator has frequency $f_1$ and the second is offset by $c$ cents, then $f_2=f_1 2^{c/1200}$. A negative offset tunes the second below the first.
:::

:::definition Acoustic beat {#def-beat}
An **acoustic beat** is a rise and fall in the combined amplitude of nearby frequencies. As the two oscillations move in and out of alignment, their instantaneous values reinforce and oppose one another. The rate of these swells is measured in hertz. A session’s BPM need have no influence on it.
:::

Imagine counting how many cycles each oscillator completes in one second. At 220 and 222 Hz the second finishes two more cycles than the first. Their relative position must pass through alignment twice each second. At the moment they point in opposite directions, equally strong sine waves can cancel even though both oscillators remain active.

:::theorem Beat rate and spacing {#the-envelope}
Two equal sine waves starting in phase have beat rate $B=\lvert f_2-f_1\rvert$. When $B>0$ their envelope peaks are $1/B$ seconds apart. The normalised envelope is $\lvert\cos(\pi B t)\rvert$ for elapsed time $t$ in seconds.
:::

:::proof
The average of the two sines equals a sine at their mean frequency multiplied by a cosine at half their difference frequency. The cosine changes sign after $1/B$ seconds. Both positive and negative extremes give full amplitude, so taking its magnitude yields consecutive peaks separated by $1/B$.
:::

:::example A slow beating pair
Estimate the second frequency and spacing for 220 Hz plus 12 cents.
:::solution
The multiplier is $2^{12/1200}\approx1.006956$. The second oscillator runs near 221.53 Hz. The difference is about 1.53 Hz and the peaks are about 0.654 seconds apart. The first envelope minimum falls halfway between peaks.
:::
:::

:::widget detune
title: Tune a second oscillator
base: 220
cents: 12
caption: Compare the default pair at 220 Hz and +12 cents. Double the first frequency to 440 Hz without changing cents. Count the envelope peaks over two seconds. Try zero, then a negative offset. Listen for the swells at low level.
:::

:::example The upper register
How much faster is the beating at 440 Hz with the same +12 cents?
:::solution
The second pitch becomes about 443.06 Hz. The beat rate doubles to 3.06 Hz and peak spacing halves to about 0.327 seconds. Multiplying both frequencies by two also multiplies their difference by two.
:::
:::

:::example The lower side
At 220 Hz does −12 cents give exactly the same beat rate as +12 cents?
:::solution
The lower frequency is about 218.48 Hz, so the difference is about 1.52 Hz. Opposite cent offsets give reciprocal frequency ratios. The two absolute differences are close for a small offset but differ slightly.
:::
:::

## Set the motion for the intended register

:::example Aim for one swell per second
A 220 Hz test needs a second oscillator above it with exactly one beat per second. Find the frequency and required cents.
:::solution
Set the second to 221 Hz. The offset is $1200\log_2(221/220)\approx7.85$ cents. The lab offers integer cents, so try eight and compare its small timing error over several seconds.
:::
:::

A beat count is most useful with a steady gate and no movement from finger pressure or a pitch wheel. If the pitch of one oscillator drifts with an envelope, measure only the stable part of the note, then compare it with the moving attack.

:::intuition Test a two-oscillator patch
Choose sine waves, equal oscillator gains and a sustained amplitude envelope. Disable chorus and other pitch modulation. Hold a low note and count several full peak-to-peak intervals. Divide the total interval count by elapsed seconds. Repeat one octave higher. If the fast motion in the upper register is distracting, reduce the cent offset there or use a fixed-hertz offset if the instrument provides one. Finally restore the intended waveform and check whether its upper partials introduce faster movement.
:::

:::quiz
Which control would keep exactly two acoustic beats per second across octaves?
- [ ] A fixed two-cent offset
- [x] A fixed two-hertz separation
- [ ] A fixed project tempo
:::solution
The beat rate depends on the absolute frequency difference.
:::
:::

:::warning When the minimum stays audible
Unequal gains leave a residual at each trough. Different starting phases shift the first peak. Complex oscillators contain many pairs of partials, so their envelopes can be more intricate than the two-sine model. At zero detune the displayed spacing is undefined because no distinct beats occur.
:::

:::history A practical tuning control
The [Minimoog Model D manual](https://cdn.inmusicbrands.com/Moog/Model%20D/Minimoog_Model_D_Manual.pdf) shows separate oscillator tuning and mixer controls. With separate gains you can vary the depth of a beat independently of its rate.
:::

## Where this leads

Use several voices in [[design/stack]] or create periodic pitch motion with one oscillator in [[synth/lfo]].

:::summary
- A cent offset defines a ratio.
- A beat rate measures a frequency difference.
- Doubling both frequencies doubles their beat rate.
- Unequal levels reduce the depth of cancellation.
:::

## Exercises

:::exercise Nearby tones {level=1 check="3"}
Find the beat rate in Hz for 220 and 223 Hz.
:::solution
Subtract the lower frequency for 3 Hz.
:::
:::

:::exercise Peak spacing {level=1 check="0.5"}
How many seconds separate peaks at 2 Hz beating?
:::solution
Take the reciprocal for 0.5 seconds.
:::
:::

:::exercise An octave {level=1 check="1200"}
How many cents span an octave?
:::solution
Twelve semitones of 100 cents give 1200.
:::
:::

:::exercise Below {level=2 check="218"}
Find the lower companion in Hz for a 220 Hz oscillator and 2 Hz beating.
:::solution
Subtract two for 218 Hz.
:::
:::

:::exercise Higher pair {level=2 check="4"}
A pair gives 2 Hz beats. Double both frequencies. Find the new beat rate in Hz.
:::solution
The frequency difference doubles to 4 Hz.
:::
:::

:::exercise No beating {level=2}
Why is peak spacing absent when both frequencies coincide?
:::solution
Relative phase stays constant. There is no succession of envelope peaks to time.
:::
:::

:::exercise Count intervals {level=3}
You observe six successive envelope peaks from time 0 to 2.5 seconds, including both endpoints. Find the beat rate.
:::hint
Count gaps between observations.
:::
:::solution
Six peaks contain five intervals, giving $5/2.5=2$ Hz. Counting the initial peak as a completed beat would overestimate the rate.
:::
:::

:::exercise A partial minimum {level=3}
The two amplitudes are one and 0.6. Find the ideal minimum as a fraction of the maximum.
:::hint
Use the sum for alignment and the difference for opposition.
:::
:::solution
At alignment the amplitude is 1.6, at opposition 0.4. The ratio is $0.4/1.6=0.25$. Common output scaling cancels.
:::
:::

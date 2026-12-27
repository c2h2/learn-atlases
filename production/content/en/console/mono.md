Your new stereo texture surrounds the listener in headphones. Through a single speaker the main attack nearly vanishes. The problem may be hidden in the relationship between the channels. Before adding another layer or boosting the level, audition the left channel, the right channel and their average at a fixed monitoring gain.

## Split the pair into sum and difference

:::definition Mid signal {#def-mid}
Here the **mid signal** is the sample-by-sample average $M=(L+R)/2$. It is also the mono feed used in this lab. Identical left and right samples survive with their original amplitude. A sample that occurs on the left alone appears at half its original amplitude in that average.
:::

:::definition Side signal {#def-side}
The **side signal** is the half-difference $S=(L-R)/2$. It describes how the channels differ. Add it to mid to recover left, and subtract it from mid to recover right. Averaging the reconstructed pair cancels the side component. Other conventions scale mid and side differently, so check the decoder before comparing meter readings.
:::

:::example Recover one sample
At a given instant left reads 0.8 and right reads 0.2. Find mid and side and reconstruct the pair.
:::solution
Mid is half of 1.0, or 0.5. Side is half of 0.6, or 0.3. Adding gives 0.8 and subtracting gives 0.2. A mono listener receives 0.5 at this instant. Nothing in that single value specifies how the original pair differed.
:::
:::

:::theorem A controlled phase comparison {#the-tones}
Let left be a unit sine wave and right the same frequency with amplitude $g$ and phase offset $\phi$. The amplitude of the mono average is $\sqrt{1+g^2+2g\cos\phi}/2$. For side, replace the plus before the cosine term with a minus.
:::

:::proof
Write the shifted sine as a combination of the original sine and cosine. In the sum, the sine coefficient becomes $1+g\cos\phi$ and the cosine coefficient becomes $g\sin\phi$. The amplitude is the square root of their squared sum. Use the sine and cosine identity to simplify, then divide by two for the average.
:::

:::widget mono
title: Check what a mono listener receives
phase: 90
gain: 100
caption: At full right level, compare phases of 0°, 90° and 180°. The lower green trace is the average. At low volume switch between Stereo and Mono. Watch for a silent mono test at 180°. Keep the volume fixed and lower right level to 50 percent.
:::

:::example A quarter cycle apart
With equal amplitudes and a 90° offset, how strong are mid and side?
:::solution
The cosine term is zero. Both amplitudes become $\sqrt{2}/2$, or about 70.7 percent. The mono tone is about 3.01 dB below left. This is a change in the amplitude of a single frequency under a stated downmix rule.
:::
:::

## Find the fragile part in a mix

:::example Complete cancellation
The channels have equal amplitude and a phase difference of 180°. What remains in the average?
:::solution
Every right sample is the negative of left. Mid is zero and side equals the left waveform. A mono amplitude of zero appears as negative infinity in dB. In stereo the separate channels still carry the test tone.
:::
:::

:::example A quieter opposite copy
Keep 180° but lower right amplitude to half. Predict the mono result.
:::solution
The sum leaves half the left waveform. Averaging halves that again to 0.25. The reading is about −12.04 dB relative to left. Side amplitude becomes 0.75. A modest imbalance has changed the depth of cancellation.
:::
:::

A useful second pass starts with the mono button already engaged. Bring each stereo effect into the mix one at a time. Mark the first entrance that changes the position of a centre detail or hollows out its tone.

:::intuition Check an actual stereo return
Use a held texture from your own project. Route its stereo return through a monitor-only mono utility. Listen to the full mix, then left alone, right alone and the average. Find one detail that survives each channel separately yet loses strength in the average. Bypass stereo widening or delay stages one at a time. If removing one stage restores the detail, reduce its wet level or preserve a centred dry component. Check the result again at matched monitoring level. Remove the monitor-only utility from the render path before printing a stereo mix.
:::

:::quiz
What is lost when only the arithmetic average is delivered?
- [ ] All hard-panned sounds
- [x] The independent side component
- [ ] Every low frequency
:::solution
Recovering the exact stereo pair requires both mid and side. A hard-panned source can still contribute to mid.
:::
:::

:::warning A fixed phase at one frequency
The diagram represents one tone. A time delay creates different phase offsets at different frequencies, so broadband audio can acquire several cancellations and reinforcements. Speaker playback and device downmix rules can also differ from the arithmetic average used here. Silence during a cancellation test is expected. Avoid raising the monitor gain to compensate.
:::

:::history Hearing the side channel
[iZotope’s discussion of mid and side](https://izotope.com/community/blog/8-common-mistakes-in-mid-side-mixing) explains why a side channel contains differences between channels, including contributions from a hard-panned source. Treating it as a separate collection of wide instruments can lead to surprising edits.
:::

## Where this leads

Diagnose unwanted low-frequency content in [[tone/highpass]].

:::summary
- Mid is the mono average in this model.
- Side is half the left-minus-right difference.
- Opposite equal channels cancel in mono.
- Inspect individual sources when an important detail vanishes.
:::

## Exercises

:::exercise Average {level=1 check="0.4"}
Left is 0.6 and right 0.2. Find mid.
:::solution
Half of 0.8 is 0.4.
:::
:::

:::exercise Difference {level=1 check="0.2"}
For the same pair, find side.
:::solution
Half of 0.4 is 0.2.
:::
:::

:::exercise Common signal {level=1 check="0"}
The channels are identical. What is side amplitude?
:::solution
The difference is zero.
:::
:::

:::exercise Left only {level=2 check="50"}
Right is silent. What percentage of left amplitude reaches mono?
:::solution
The sum is divided by two, giving fifty.
:::
:::

:::exercise Recover right {level=2 check="0.3"}
Mid is 0.5 and side 0.2. Find right.
:::solution
Subtract side from mid to get 0.3.
:::
:::

:::exercise Full turn {level=2 check="100"}
Right is at 100 percent and phase 360°. What percentage of left amplitude appears in mono?
:::solution
A full cycle restores alignment, giving 100 percent.
:::
:::

:::exercise Find a hidden gain {level=3}
At 180° the mono amplitude is 20 percent of left. Right is at most as strong as left. Find its amplitude.
:::hint
At this phase the channels oppose each other.
:::
:::solution
Solve $(1-g)/2=0.2$ to get $g=0.6$. Right is 60 percent of left.
:::
:::

:::exercise Recover the original channels {level=3}
Mid and side have been saved with the scaling in this chapter. How do you restore stereo and verify it?
:::hint
Write the sum and difference in terms of left and right.
:::
:::solution
Send mid plus side to left and mid minus side to right. Check a centred test with zero side and a left-only test with equal mid and side. Confirm the latter produces silence on the right.
:::
:::

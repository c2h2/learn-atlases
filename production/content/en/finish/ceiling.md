You raise the input to a final limiter until a quiet section feels present. The loudest peak stays below the ceiling, yet a later attack sounds smaller on every pass. A limiter can still be recovering when that attack arrives. Inspect how much reduction each peak demands and how much is left over from earlier events.

## Set a ceiling for three events

:::definition Drive and ceiling {#def-drive}
**Drive** is gain applied before the limiter decides how much to reduce. The **ceiling** is the upper output level in this peak model. The three original peaks are −8, −3 and −6 dBFS at 0, 140 and 420 ms. A single drive setting adds the same gain to all three before the comparison.
:::

:::definition Residual reduction {#def-residual}
**Residual reduction** is the part of an earlier gain cut still active at a later event. Here it falls exponentially in dB with a release time constant $R$. A new peak can require additional reduction or can arrive while the earlier reduction is already sufficient.
:::

:::example Write the three driven levels
With +6 dB input boost and −1 dBFS ceiling, what would the three events require if each arrived in isolation?
:::solution
The new levels are −2, +3 and 0 dBFS. The first is below the ceiling and needs no cut. The second needs 4 dB and the third needs 1 dB. These are requests before considering the memory of the release stage.
:::
:::

:::theorem Carry reduction forward {#the-ceiling}
At an event with driven peak $P$ and ceiling $C$, the model needs $D=\max(0,P-C)$ dB. If the preceding event had actual cut $G$ and the gap is $t$ ms, use $\max(D,G e^{-t/R})$ dB now. Subtract the resulting cut from $P$ for output.
:::

:::proof
A peak that exceeds the ceiling must lose at least the excess. Between peaks, the reduction already in force relaxes toward zero. Retain the larger requirement at a new event. This immediately satisfies the ceiling while avoiding a jump back to a smaller reduction simply because a quieter peak arrived.
:::

:::widget ceiling
title: Set a limiter ceiling and inspect the cost
drive: 6
ceiling: -1
release: 150
caption: At +6 dB drive and −1 dBFS ceiling, save 150 ms release. Orange bars are driven peaks and blue bars are outputs. The purple curve rises with reduction. Try 300 and 500 ms release. Compare the largest cut with the cut and output at the third event.
:::

:::example The third peak with a short release
At the defaults, how much reduction remains from the middle peak when the third occurs?
:::solution
The gap is $420-140=280$ ms. The middle peak had 4 dB reduction. After 280 ms with a 150 ms constant it leaves $4e^{-280/150}$, about 0.62 dB. The third peak itself needs 1 dB, so the applied cut becomes 1 dB and the output reaches −1 dBFS.
:::
:::

## Look beyond the highest peak

:::example The release dominates
Keep drive and ceiling fixed. What changes at 500 ms release?
:::solution
The middle cut stays at 4 dB. The residual at the third event is now $4e^{-280/500}$, about 2.28 dB. That exceeds the third event’s own 1 dB request. Its 0 dBFS input therefore leaves near −2.28 dBFS, about 1.28 dB below the ceiling.
:::
:::

:::example A higher drive with the same ceiling
Raise drive to +9 dB and keep the −1 dBFS ceiling. How much reduction does the strongest peak require?
:::solution
The middle peak is now +6 dBFS. It needs 7 dB of reduction. Although its limited output still reads −1 dBFS, the limiter is doing more work. Listen for changes to surrounding transients and sustained material at an equal comparison level.
:::
:::

:::intuition Print two masters of one mix
Create a conservative pass and a more driven pass from an untouched mix. Keep the intended delivery ceiling fixed, using the appropriate peak mode for the brief. Log maximum reduction and the times at which it occurs. Locate the next exposed attack after each large cut. Match the listening levels after processing and compare those attacks, low-frequency movement and tail detail. If the driven pass loses articulation, lower drive or adjust recovery. Re-render the whole programme and measure the delivered file again.
:::

:::quiz
Why can the third output remain below the ceiling even when its input exceeds the ceiling?
- [x] Earlier reduction can still exceed its own requirement
- [ ] The first peak must always be silent
- [ ] The ceiling raises the input
:::solution
The model keeps the greater of the current request and the decaying previous cut.
:::
:::

:::warning A peak model has no reconstructed waveform
The diagram uses three discrete peak events with instantaneous action and one release constant. It cannot predict true peak, distortion, perceived loudness or codec behaviour. A dBFS setting here does not certify a dBTP requirement. Check the final file with a suitable true-peak meter.
:::

:::history Lookahead in a real limiter
The Limiter section of the [Live audio effect reference](https://www.ableton.com/en/live-manual/12/live-audio-effect-reference/) describes lookahead and release controls. A processor can buffer the signal to prepare a gain change before a detected peak reaches the output.
:::

## Where this leads

Match the listening levels of two masters in [[finish/reference]].

:::summary
- Drive changes the level presented to the limiter.
- A ceiling specifies an upper bound.
- Residual reduction can affect the next peak.
- Assess the cost of limiting at matched listening levels.
:::

## Exercises

:::exercise Driven peak {level=1 check="3"}
Add +6 dB to −3 dBFS. Find the result in dBFS.
:::solution
The sum is +3.
:::
:::

:::exercise Required cut {level=1 check="4"}
A +3 dBFS peak meets a −1 dBFS ceiling. Find required cut in dB.
:::solution
The difference is four.
:::
:::

:::exercise Gap {level=1 check="280"}
Find elapsed ms between 140 and 420 ms.
:::solution
The gap is 280 ms.
:::
:::

:::exercise Below ceiling {level=2 check="0"}
An isolated peak is −4 dBFS and ceiling −1 dBFS. Find required cut in dB.
:::solution
It is already below the ceiling, so zero.
:::
:::

:::exercise Memory {level=2 check="2.5"}
Current request is 1 dB and residual 2.5 dB. Find actual reduction in dB.
:::solution
Keep the larger value of 2.5.
:::
:::

:::exercise Output {level=2 check="-3"}
A −1 dBFS input receives 2 dB reduction. Find output in dBFS.
:::solution
Subtract two to get −3.
:::
:::

:::exercise Boundary in release time {level=3}
At default drive and ceiling, when does the second peak’s residual exactly equal the third peak’s request?
:::hint
Set residual equal to 1 dB.
:::
:::solution
Solve $4e^{-280/R}=1$. This gives $R=280/\ln4$, about 202 ms. At 200 ms the third request dominates. At 225 ms the residual dominates.
:::
:::

:::exercise Set a reduction budget {level=3}
With ceiling −1 dBFS, what maximum drive keeps the largest cut at or below 3 dB in this model?
:::hint
Add the allowed cut to the ceiling for the permitted driven peak.
:::
:::solution
The strongest source peak is −3 dBFS. Its driven value may reach +2 dBFS, which requires 3 dB reduction. The maximum drive is +5 dB.
:::
:::

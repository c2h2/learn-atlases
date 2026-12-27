A collaborator imports your stems and hears a thinner mix. All the files are present and the waveforms look aligned. Ask for a sum at unity gain and compare it with the matching reference mix. Subtracting one signal from the other can reveal a missing return, an altered level or a timing difference too small to see at a normal timeline scale.

## Define the intended reconstruction

:::definition Stem {#def-stem}
A **stem** is a rendered group of related sounds, such as all percussion or an entire texture, delivered as a separately usable audio file. Decide whether shared returns have their own stem or are included within other groups. For a reconstruction test, every intended contribution should appear exactly once.
:::

:::definition Null test {#def-null}
A **null test** adds one signal to a polarity-inverted version of another. Perfectly matched samples cancel. Any difference survives as a **residual**. Compare files from the same stage of processing. A pre-master stem sum and a master that has passed through a limiter can differ even when the stems are correct.
:::

:::example Choose the matching reference
A mix contains a rhythm stem, a bed stem and one separate wet return. A limiter processes the complete mix. Which print should first be compared with the raw sum of those three stems?
:::solution
Print the mix immediately before the common limiter, with identical routing and gains. Compare that with the aligned sum. Limiting the three stems independently can produce a different result because the combined peaks drive a common limiter differently from isolated groups.
:::
:::

:::theorem A difference you can diagnose {#the-residual}
Let the reference be $A(t)+B(t)+R(t)$ for two stems and one return. The reconstruction uses stem A unchanged, B at gain $g$ and delay $d$ seconds, and a return switch $s$ of zero or one. The residual is $B(t)-gB(t-d)+(1-s)R(t)$.
:::

:::proof
Subtract the reconstruction from the reference sample by sample. Stem A cancels because both copies are identical. If B is aligned at unity its two contributions also cancel. The return survives only if its switch omits it. The diagram leaves out the common stem A to keep the remaining differences visible.
:::

:::widget stems
title: Recombine stems and run a null test
trim: 0
shift: 0
include: 1
caption: Start with zero trim, zero delay and the return included. Press Compare. Exclude the return and inspect the lower trace. Restore the return and delay B by one frame, then 24 and 48 frames. At low volume use Residual to hear only the difference. The initial complete null is silent.
:::

:::example An omitted return
The illustrative B is a 500 Hz sine of amplitude 0.30 and the return a 1500 Hz sine of amplitude 0.12. What remains if only the return is missing?
:::solution
B cancels exactly. The residual is the complete 1500 Hz return. Its RMS amplitude over whole cycles is $0.12/\sqrt{2}$, about 0.08485. The meter reads roughly −21.43 dBFS. This higher test frequency distinguishes the missing route from a mismatch on B.
:::
:::

## Read the residual as evidence

:::example One frame late
B is delayed by one sample frame at 48 kHz. What time and phase error does that introduce at 500 Hz?
:::solution
One frame is about 0.0208 ms. A 500 Hz period lasts 96 frames, so the phase difference is $360/96=3.75$ degrees. The residual RMS is about −37.15 dBFS in this model. Zoom to the sample grid before trying to repair alignment.
:::
:::

:::example A small gain error
Keep the return and timing correct but raise B by 1 dB. What should appear in the difference?
:::solution
The gain multiplier is about 1.122. The residual becomes about −0.122 times the original B waveform. With a 0.30 peak sine this gives about −31.74 dBFS RMS. The residual follows B’s shape with reversed polarity, suggesting a level discrepancy.
:::
:::

A polarity inversion changes the sign of every sample. Moving the clip by half a period mimics that change for one steady sine, yet different frequencies have different periods. Use a true polarity control on both channels of a stereo reference when comparing complex audio.

:::intuition Reassemble a short project
Render your own mix before shared mastering processing and export three or more groups over exactly the same range. Open an empty timeline at the same sample rate. Disable fades on import, automatic gain and tempo adaptation. Route the grouped sum and the inverted reference to one clean comparison bus. Begin with low monitoring gain. Inspect the residual meter before listening. Check one suspected cause at a time, starting with missing returns, gain and timing. Save the corrected reconstruction and a note explaining any intended differences from the final master.
:::

:::quiz
The reference and reconstruction are identical. What should the residual meter show in this ideal model?
- [ ] 0 dBFS
- [ ] The reference RMS
- [x] Negative infinity in dBFS
:::solution
A complete null has zero amplitude and therefore no finite logarithmic level.
:::
:::

:::warning Residuals need interpretation
Independent dither, random modulation, analogue processing, changing plug-in state and shared bus dynamics can prevent a complete null. The displayed RMS covers 96 frames of synthetic periodic signals. A low residual proves close agreement only for the measured interval and assumptions. Keep monitoring low during tests that begin in silence.
:::

:::history Exchange between workstations
[Ardour’s guide to stem exports](https://manual.ardour.org/working-with-sessions/interchange-with-other-daws/stem-exports/) places printed tracks within a session interchange workflow. Verifying the reconstructed sum adds a practical check to that handoff.
:::

## Where this leads

Package the verified files and reconstruction notes in [[print/handoff]].

:::summary
- Choose a reference from the same processing stage.
- Include every intended contribution once.
- Inspect delay, gain and polarity separately.
- Explain expected residuals before approving the delivery.
:::

## Exercises

:::exercise Perfect match {level=1 check="0"}
What is residual amplitude when identical samples are subtracted?
:::solution
The difference is zero.
:::
:::

:::exercise Frame time {level=1 check="1"}
At 48 kHz, how many ms do 48 frames occupy?
:::solution
There are 48 frames in one millisecond.
:::
:::

:::exercise One period {level=1 check="96"}
At 48 kHz, how many frames per cycle of 500 Hz?
:::solution
Divide 48000 by 500 for 96.
:::
:::

:::exercise Quarter cycle {level=2 check="90"}
Find phase error in degrees for 24 frames at 500 Hz and 48 kHz.
:::solution
Twenty-four is a quarter of 96, giving 90°.
:::
:::

:::exercise Missing wet path {level=2 check="1500"}
Only the return is omitted. What frequency in Hz remains in this model?
:::solution
The missing return is the 1500 Hz tone.
:::
:::

:::exercise Half-cycle shift {level=2 check="0.6"}
B peaks at 0.30 and is shifted by half a cycle. Find residual peak amplitude with the return present.
:::solution
Subtracting an opposite copy doubles the amplitude to 0.60.
:::
:::

:::exercise A residual after separate prints {level=3}
A random chorus changes slightly during each render. How can you isolate routing errors from the changing effect?
:::hint
Make the varying stage repeatable.
:::
:::solution
Print the effect return once and reuse the same audio in both reference and reconstruction. Repeat the null test with processing and timing otherwise fixed.
:::
:::

:::exercise One-cycle ambiguity {level=3}
Could a single continuous 500 Hz tone reveal a 96-frame delay at 48 kHz by steady-state subtraction?
:::hint
Relate the delay to the tone period.
:::
:::solution
No. That delay equals one full cycle, so steady samples can cancel exactly. Check a transient or a broadband passage for the actual offset.
:::
:::

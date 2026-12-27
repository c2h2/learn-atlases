A recorded strike has an appealing leading edge and a quiet, grainy tail. Heavy compression makes the tail easy to hear but takes away the edge. Keep the original and blend in a compressed copy. The result depends on three decisions. How hard is the copy compressed, how much gain follows it and how much of each path reaches the listener?

## Build the two branches

:::definition Parallel compression {#def-parallel}
**Parallel compression** combines a direct signal with a compressed version of the same source. A dry/wet control can do this inside a plug-in. A separate send and return can give you more control over the processed branch. Verify the routing so that a dry copy is included only where intended.
:::

:::definition Compressed share {#def-share}
In the model a share $m$ multiplies the processed waveform and $1-m$ multiplies the direct waveform. A setting of 50 percent gives each a gain of one half before summing. This linear crossfade differs from adding an effect return underneath a dry fader that stays at unity.
:::

:::example Calculate the wet path
The static threshold is −24 dBFS, ratio four and make-up gain +6 dB. Find the processed levels of a −36 dBFS detail and a −6 dBFS peak.
:::solution
The detail sits below threshold and receives only make-up, reaching −30 dBFS. The peak exceeds threshold by 18 dB. A quarter of that is 4.5 dB, giving −19.5 dBFS before make-up and −13.5 after it. The processed path now spans 16.5 dB between these two levels.
:::
:::

:::theorem Add aligned amplitudes {#the-blend}
For direct level $X$ and processed level $Y$ in dBFS, the aligned blend is $20\log_{10}[(1-m)10^{X/20}+m10^{Y/20}]$ dBFS. Use this separately for every input level on the curve.
:::

:::proof
Assume the two waveforms are aligned and have the same polarity, with the processed path acting as a constant multiplier at each steady level. Convert both dB values to amplitudes, apply the two crossfade weights and add. Convert the result back to dB. Averaging the dB readings directly would take a geometric mean of amplitudes.
:::

:::widget parallel
title: Blend parallel compression
mix: 50
ratio: 4
makeup: 6
caption: The grey diagonal is dry, the purple curve is processed and blue is the blend. Save the 50 percent setting with Compare. Move the share to zero and then 100 percent. Restore 50 and change make-up from 6 to 13.5 dB. Check which point now meets the dry curve.
:::

:::example Half of each waveform
At the initial settings what are the two mixed levels?
:::solution
For the quiet detail, the processed copy has nearly twice the dry amplitude. A halfway blend gives about 1.498 times dry, or −32.49 dBFS. The peak comes out near −8.96 dBFS. The resulting gap is about 23.53 dB, between the dry 30 and processed 16.5 dB spans.
:::
:::

## Control the peak while exposing the tail

:::example Restore a specific peak
Keep the ratio at four. What make-up gain lets a −6 dBFS steady peak stay fixed at any share?
:::solution
The compressor removes 13.5 dB from that peak. Adding 13.5 dB brings the processed peak back to the dry value. Any weighted blend of two identical amplitudes then gives the original peak. At 50 percent the quiet detail rises to about −26.86 dBFS.
:::
:::

:::example An unexpected notch
With ratio one and zero make-up, the halfway blend sounds hollow. What would you inspect first?
:::solution
The ideal paths are identical, so the model predicts no change. Inspect plug-in delay compensation, an offset on one return, polarity inversion and any extra filtering. A small delay between copies can produce frequency-dependent cancellations even when the two solo levels match.
:::
:::

:::intuition Run a unity test before compressing
Split one recorded strike into two paths. Set both to the same gain and bypass all processing. Reduce each branch to half amplitude for a halfway blend. Check the sum against one full-level branch and inspect a close-up of the attack. Now insert compression on the second path, leaving its processor mix fully wet. Restore the processed peak with make-up and gradually adjust the blend. Listen for tail detail, room noise and any softening of the edge. Compare in mono and check the bus peak before accepting the blend.
:::

:::quiz
What does 50 percent mean in the lab?
- [ ] Half of each dBFS value
- [x] Half of each waveform before addition
- [ ] An equal-power speaker pan
:::solution
The crossfade uses linear amplitude weights on aligned copies.
:::
:::

:::warning A steady-state curve cannot show a transient fully
The figure assumes instantaneous settled compression, exact alignment and no saturation. An actual compressor may let an early peak through and then add make-up to that peak. Recheck headroom after every timing or gain change, especially with an independent return mixed at full level.
:::

:::history The dry path beside processed audio
[FabFilter’s compressor controls](https://www.fabfilter.com/help/pro-c/using/timecontrols) place mixing alongside gain timing and lookahead. A parallel blend depends on the timing of both paths as well as their levels.
:::

## Where this leads

Turn a deliberate difference in time into an audible repeat in [[space/echo]].

:::summary
- Use a direct and a processed version of one source.
- Mix aligned amplitudes with the stated weights.
- Make-up affects quiet details as well as peaks.
- Check alignment before judging compression.
:::

## Exercises

:::exercise Dry span {level=1 check="30"}
How many dB separate −36 and −6 dBFS?
:::solution
Their difference is thirty.
:::
:::

:::exercise Quiet wet path {level=1 check="-30"}
A −36 dBFS detail is below threshold and receives +6 dB make-up. Find wet level in dBFS.
:::solution
Add six to get −30.
:::
:::

:::exercise Direct share {level=1 check="75"}
Compressed share is 25 percent. What percentage of dry amplitude remains before summing?
:::solution
One hundred minus twenty-five gives seventy-five.
:::
:::

:::exercise Peak reduction {level=2 check="13.5"}
Threshold −24 dBFS, peak −6 dBFS, ratio four. Find reduction in dB.
:::solution
Three quarters of eighteen gives 13.5.
:::
:::

:::exercise Wet peak {level=2 check="-19.5"}
Using the previous setting with zero make-up, find wet peak in dBFS.
:::solution
Subtract 13.5 from −6 to get −19.5.
:::
:::

:::exercise Amplitude blend {level=2 check="1.5"}
Dry amplitude is one, wet amplitude two and share 50 percent. Find combined amplitude.
:::solution
Half of each adds to 1.5.
:::
:::

:::exercise Preserve the lower point {level=3}
At ratio four, what make-up keeps the −36 dBFS detail unchanged for every share? What happens to the peak?
:::hint
Compare the wet and dry levels at the quiet point.
:::
:::solution
Use zero make-up. The detail is below threshold and remains identical in both paths. The peak falls as the processed share increases because its wet amplitude is lower.
:::
:::

:::exercise Independent send return {level=3}
Two identical unity-gain routes are summed. How can you recreate the lab’s equal blend at ratio one?
:::hint
Compare full addition with arithmetic averaging.
:::
:::solution
Reduce each by about 6.02 dB, or halve the amplitude of their sum with a common gain stage if the intermediate path has enough headroom. Both approaches restore the original aligned amplitude.
:::
:::

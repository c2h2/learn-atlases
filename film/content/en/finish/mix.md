A harbour exercise sounds restrained until a small latch snaps shut. The mixer measures a quiet programme overall but finds that the click already comes close to the peak ceiling. Turning up the entire track would make the room easier to hear and the click too large for delivery. How much room does the mix really have?

Work with an imagined sound programme or your own recorded effects. The supplied animation is silent. A delivery that calls for no audio track should be checked for that absence. The numerical exercise below applies to a separate version with measurable sound.

## Read two different meters

:::definition Integrated loudness {#def-integrated}
**Integrated loudness** is a programme measurement reported here in LUFS. A specified algorithm weights the audio and, for a gated measurement, selects intervals according to level before combining them. Measure the intended programme from start to finish with the correct channel layout. A momentary reading at the click cannot stand in for this number.
:::

:::definition Maximum true peak {#def-truepeak}
**Maximum true peak**, reported in dBTP, estimates the highest peak of the reconstructed signal over the measured channels. A peak can occur between stored samples. A true-peak meter estimates those intermediate values. Record the meter mode and identify where the maximum occurs so the mixer can listen to the responsible event.
:::

:::example Same average, different decision
Two mixes both measure −26 LUFS. Their maximum true peaks are −6 and −2 dBTP. Which has more room for a common gain beneath a −1 dBTP ceiling?
:::solution
The first has five decibels of room. The second has only one. Both would need a three-decibel lift to approach −23 LUFS under the lab assumptions. Only the first has enough peak room for that move.
:::
:::

## Predict a simple gain change

:::theorem Headroom after gain {#the-peak}
For measured integrated loudness $L$, target $T$ and true peak $P$, apply a trial gain $g=T-L$ dB. Predict a new true peak $P'=P+g$ dBTP and remaining margin $M=-1-P'$ dB under the lab ceiling. Negative margin means the predicted peak exceeds the ceiling.
:::

:::proof
Uniform linear gain multiplies every sample by $10^{g/20}$, so a peak expressed in decibels shifts by $g$. With the same measured intervals and no clipping or other processing, the corresponding loudness change is numerically $g$ LU. Subtract the new peak from the specified ceiling to find the remaining allowance.
:::

:::widget mix
title: Headroom in the final mix
loud: -26
target: -23
peak: -4
caption: Set Integrated to −26, Target to −23 and True peak to −4. Predict zero room after gain. Change True peak to −2, observe the crossing of the −1 line and then lower Target until the predicted peak just meets it. Keep the original delivery target written down while exploring.
:::

:::example On the line
At −26 LUFS and −4 dBTP, what does the diagram predict for a −23 LUFS target? Is the export verified?
:::solution
The gain is +3 dB. Predicted peak is −1 dBTP and the margin is zero. This leaves no allowance for a peak change during encoding or later processing. Measure the final decoded file using the required meter before deciding whether it passes.
:::
:::

:::example A peak conflict
Keep the same loudness figures but start at −2 dBTP. What is the largest simple gain that respects the ceiling?
:::solution
The requested +3 dB would predict +1 dBTP, two decibels above the ceiling. A common gain of +1 dB reaches −1 dBTP and approximately −25 LUFS. If −23 LUFS is required, investigate the peak and revise the mix before measuring again.
:::
:::

## Find the sound that caused the conflict

:::example Two attacks coincide
The wheel and latch tracks each have modest peaks alone. The combined maximum occurs on a frame where they coincide. What would you change first?
:::solution
Listen to each track and their sum around that instant. Decide which action needs emphasis. Try a small local gain reduction on the secondary event and preserve its sync. Recheck the whole programme because another peak may now be highest. Compare the apparent weight of the cart before and after.
:::
:::

:::intuition Prepare a mix report
Record the version, channel order, programme boundaries, measurement method, integrated loudness, maximum true peak and its location. Predict a common gain and write down the margin. Compare a local adjustment with a controlled limiting pass on separate copies if necessary. Listen for softened attacks, pumping ambience or a lost quiet detail at comparable playback levels. Measure each rendered version from a reset meter and check the intended delivery encode after decoding. Report the actual values alongside the prediction.
:::

:::quiz
Which measurement tells you how close the reconstructed maximum is to the example ceiling?
- [ ] Integrated loudness alone
- [x] Maximum true peak
- [ ] File duration
:::solution
Subtract the true peak in dBTP from the ceiling in dBTP to obtain a margin in dB.
:::
:::

:::warning Read the delivery brief
The lab fixes a −1 dBTP ceiling for practice. [EBU R 128](https://tech.ebu.ch/publications/r128) recommends −23 LUFS for programme loudness in its context. Other briefs can differ. Changing a gate's active intervals, limiting, downmixing or encoding can invalidate the simple prediction. An entirely silent track may have no finite integrated reading.
:::

:::history Which meter revision?
The [ITU history of BS.1770](https://www.itu.int/rec/R-REC-BS.1770) lists successive revisions of the loudness and true-peak algorithms, including version 5 in 2023. A reproducible report records the method actually used and states the delivery target separately.
:::

## Where this leads

Combine stream checks with picture inspection in [[finish/qc]].

:::summary
- Measure the full programme and locate its largest true peak.
- Predict gain from target minus measured loudness.
- Compare the predicted peak with the specified ceiling.
- Listen and remeasure after processing and encoding.
:::

## Exercises

:::exercise A lift {level=1 check="3"}
Find trial gain in dB from −26 to −23 LUFS.
:::solution
Subtract −26 from −23 for +3.
:::
:::

:::exercise After the lift {level=1 check="-1"}
A −4 dBTP peak receives +3 dB. Predict dBTP.
:::solution
Add three for −1.
:::
:::

:::exercise Spare room {level=1 check="2"}
Find the margin in dB from −3 dBTP to −1 dBTP.
:::solution
The difference is two.
:::
:::

:::exercise Turn down {level=2 check="-5"}
Find gain in dB from −18 to −23 LUFS.
:::solution
The gain is $-23-(-18)=-5$.
:::
:::

:::exercise A quieter peak {level=2 check="-7"}
Apply that gain to −2 dBTP. Predict dBTP.
:::solution
Subtract five from −2 for −7.
:::
:::

:::exercise Over budget {level=2 check="-2"}
Predicted peak is +1 dBTP. Find signed margin to −1 in dB.
:::solution
Compute $-1-1=-2$ dB.
:::
:::

:::exercise Highest reachable loudness {level=3}
A mix measures −29 LUFS and −7 dBTP. With simple gain and the lab ceiling, estimate its highest reachable loudness.
:::hint
Compute allowed gain first.
:::
:::solution
There are six decibels of peak room. Adding six reaches approximately −23 LUFS, assuming the same measured intervals.
:::
:::

:::exercise Silent delivery {level=3}
An export sounds silent and shows no finite loudness reading. Does this prove it has no audio track?
:::hint
Check structure independently of playback.
:::
:::solution
A track of zero samples can also be silent. Inspect the delivered stream list against the brief and distinguish absent audio from an intentionally silent channel.
:::
:::

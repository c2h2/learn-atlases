A return can feel larger even when no fader rises. Remove the background for two bars and listen to the next entrance. You might notice the new sound, the restoration of a familiar colour or the sudden end of a long silence. Each calls for a different revision. To decide which to keep, separate the effect of the gap from the change in measured level.

## Mark the absence precisely

:::definition Drop and return {#def-absence}
Set a **drop marker** where the part first disappears, and a **return marker** where it first plays again. The arrangement between them keeps moving. In this exercise the underlying layers continue unchanged. Measuring the absent time tells you how long listeners spend with that reduced arrangement.
:::

:::example Three bars in the middle
A bed drops at bar four and returns at bar seven. Which bars should you mute?
:::solution
Mute four, five and six. Make the right edit at the opening of seven. At 120 BPM in 4/4 the gap spans six seconds. Listen through the left boundary as well. Cutting the bed in the middle of a long waveform can require a short edge fade.
:::
:::

:::definition Power share {#def-share}
For this model, **power** means the time average of the squared signal value over a comparable window. The removed layer has share $s$ of the original total power, expressed as a fraction. A displayed share of 25 percent therefore means $s=0.25$. This estimate treats the parts as uncorrelated over the window.
:::

:::theorem Level change on return {#the-restore}
With uncorrelated layers and fixed gains, the remaining power fraction is $1-s$. Restoring the layer increases the power level by $-10\log_{10}(1-s)$ dB, measured from the reduced section.
:::

:::proof
When a sum of signals is squared, the cross terms average to zero under the stated assumption. The individual mean squares add. Set the full power to one and divide it by the remaining power. Taking ten times the base-ten logarithm of the ratio gives the rise. Reversing the ratio gives the drop with the opposite sign.
:::

:::widget contrast
title: Create contrast by subtraction
drop: 4
back: 7
share: 50
caption: Start with the layer out at four and back at seven. Save the 50 percent case with Compare. Lower the share to 25 percent and watch the blue portion. Then move the return to eight. Identify which change affects the level step and which affects the length of the gap.
:::

:::example Half the power
A texture supplies half the total power in each bar. How large is its return in the model?
:::solution
The remaining power is 0.5, so the return ratio is two. Ten times the logarithm of two gives about 3.01 dB. The corresponding RMS amplitude grows by a factor of about 1.414. A factor of two in amplitude would produce a different reading.
:::
:::

## Test the impact by listening

:::example A light accent with a big job
An accent supplies ten percent of the model power. Is it worth muting for a transition?
:::solution
The predicted return is about 0.46 dB. An accent may signal the beginning of each group of beats. Removing it can change how the remaining rhythm is understood. Try a version with a gap and ask where you first hear the grouping return.
:::
:::

:::example An unexpected level increase on mute
Two tracks contain copies of a take, one inverted and slightly quieter. Muting one makes the output much louder. Which assumption fails?
:::solution
The copies are strongly negatively correlated. Summing them cancels much of the waveform. The cross term is large, so the independent power shares in the figure cannot describe this mix. Inspect the routing and polarity before moving any level controls.
:::
:::

:::intuition Print two contrasting returns
In an eight-bar sketch, select a role you want to bring into focus. Make a version with that role absent from bars four through six. Make another with the same missing duration but remove a different role. Keep the entrance levels and timing fixed. Print enough of the preceding section for the ear to learn the original texture. Listen once for the first thing you notice at the return, then again for the pulse during the gap. Check whether return effects continue sounding across the intended break. Document the choice by naming the role and the two boundary bars.
:::

:::quiz
In the model, what changes when only the drop moves one bar earlier?
- [ ] The return gains 1 dB
- [x] The missing span grows by one bar
- [ ] The power fraction doubles
:::solution
The share and return marker stay fixed, so only the duration changes.
:::
:::

:::warning A meter has a time window
The figure assumes a constant contribution per active bar and no shared dynamics processor. Actual parts change continuously. A long loudness window or a compressor recovering through the gap can blur or reshape the apparent step. Record the time window with any measurement.
:::

:::history Audition alternative cuts
[Arrangement editing tools](https://www.ableton.com/en/manual/arrangement-view/) allow a producer to deactivate selected clips while retaining their position. Such a reversible edit makes the effect of subtraction easy to check against the original.
:::

## Where this leads

Time a sound that leads into the return in [[structure/pickup]].

:::summary
- Include the drop bar and exclude the return bar from the gap.
- Use power ratios for mean-square measurements.
- Correlated sources can behave differently when summed.
- Listen for restored function as well as restored energy.
:::

## Exercises

:::exercise Time away {level=1 check="4"}
Drop at three, return at seven. How many bars are absent?
:::solution
Seven minus three gives four.
:::
:::

:::exercise Remainder {level=1 check="80"}
A layer contributes 20 percent. What percentage of power remains on mute?
:::solution
One hundred minus twenty gives eighty.
:::
:::

:::exercise Seconds {level=1 check="6"}
A gap lasts three 4/4 bars at 120 BPM. How many seconds?
:::solution
Two seconds per bar gives six.
:::
:::

:::exercise Large return {level=2 check="10"}
What is the return increase in dB when 90 percent of power was removed?
:::solution
The full to remaining ratio is ten, giving 10 dB.
:::
:::

:::exercise Halfway between levels {level=2}
For 75 percent removed, estimate the return gain.
:::solution
One quarter remains. The ratio is four, giving about 6.02 dB.
:::
:::

:::exercise Reverse direction {level=2}
A return measures a 3 dB rise. What step would the reverse edit give with unchanged sources?
:::solution
Reversing the ratio changes the sign, giving a 3 dB drop.
:::
:::

:::exercise Estimate the missing share {level=3}
A steady, uncorrelated test has a 2 dB rise on return. Estimate the removed power fraction.
:::hint
Undo the logarithm before subtracting.
:::
:::solution
Remaining power is $10^{-2/10}$, about 0.631 of full. The removed share was about 36.9 percent.
:::
:::

:::exercise A tail spans the gap {level=3}
Dry sound vanishes at bar four but the reverb continues into six. How would you compare two versions fairly?
:::hint
Distinguish the source lane from its return.
:::
:::solution
Start both renders early enough for the effect to build up. Keep identical return settings and compare matched windows. Print a separate dry pass to check the intended absence before evaluating the wet transition.
:::
:::

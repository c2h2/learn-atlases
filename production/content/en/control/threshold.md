One recording alternates between a soft scrape and a much louder strike. Pulling the track fader down protects the strike but buries the scrape. A downward compressor can reduce the louder part more than the quieter one. The simplest way to understand its controls is to hold each test level steady long enough for the processor to settle.

## Read a static transfer curve

:::definition Threshold and hard knee {#def-threshold}
The **threshold** $T$ is the input level where the ideal curve changes slope. A **hard knee** makes the change abrupt. At and below the threshold the model copies the input level. Above it, the output continues to rise at a smaller rate when compression is active. The graph uses input on the horizontal axis and output on the vertical axis.
:::

:::definition Compression ratio {#def-ratio}
A **ratio** of $R$ to one means that a change of $R$ dB in input produces one dB of output change when both levels stay above the knee. A setting of four represents 4 to 1. Apply this rule to changes measured above threshold. Dividing a negative dBFS reading directly by four would give a very different result.
:::

:::example Start with an input below threshold
The scrape measures −36 dBFS and the threshold is −24 dBFS. The ratio is four. What leaves the model?
:::solution
The scrape falls 12 dB below threshold. The lower part of the curve is a straight diagonal with unit slope. Output stays at −36 dBFS and gain reduction is zero. Check this first when a quiet part seems unexpectedly louder after compression. A separate output gain may be active.
:::
:::

:::theorem Calculate the settled reduction {#the-reduction}
For input $I$ dBFS, define excess $E=\max(0,I-T)$. The positive gain reduction is $D=E(1-1/R)$ dB and the output level is $I-D$ dBFS before any make-up gain.
:::

:::proof
Above threshold the input is $T+E$. Keep the threshold as a fixed base and reduce the excess to $E/R$. Subtract the new level $T+E/R$ from the original to find the reduction. At or below threshold $E=0$, so the same calculation passes the input unchanged.
:::

:::widget threshold
title: Read a compressor curve
input: -12
threshold: -24
ratio: 4
caption: Save the default −12 dBFS input, −24 dBFS threshold and ratio four. Set the ratio to one and inspect the diagonal. Restore four and move input across the knee. Compare the two steady test tones at a low monitoring volume without compensating the output.
:::

:::example A strike above the knee
The strike holds at −12 dBFS. With the default compressor, what is its steady output and reduction?
:::solution
It is 12 dB above threshold. One quarter of the excess remains, or 3 dB. Add 3 to −24 to get −21 dBFS. The reduction is 9 dB. Against the unchanged scrape the level span shrinks from 24 dB to 15 dB.
:::
:::

## Choose a setting from a desired result

:::example Aim for half the excess
Keep the strike and threshold from the last example. You want only 6 dB of reduction. What should change?
:::solution
Leave 6 of the 12 dB excess. The necessary ratio is 12 divided by six, or two. Output becomes −18 dBFS. Lowering the ratio changes the slope while retaining the same threshold for the quieter material.
:::
:::

:::example Restore the output peak
The default compressed strike is −21 dBFS and the scrape remains −36. What happens if you add 9 dB of make-up gain?
:::solution
The strike returns to −12 dBFS. The scrape rises to −27 dBFS. Both outputs gain the same amount, so the compressed 15 dB span remains. Check whether the restored peak and raised background leave room for the next stage.
:::
:::

To make this test reproducible, note the level detector mode next to your ratio measurement. A sine wave with the same peak and a short burst of noise can drive an averaging detector differently. Repeat a measurement with the same source before interpreting an apparent change in ratio.

:::intuition Measure a real plug-in curve
Place a compressor on a steady test source. Disable automatic make-up gain, external key input and parallel blending. Select a hard knee where available. Let the source settle at three levels below and three above threshold, recording input, output and reduction. Use two settled points above threshold to estimate the ratio from their differences. Compare the measurements with the drawing. Then replace the steady sound with a recorded strike. Observe whether the peak gets through before full reduction develops. Save this second observation for the timing experiment.
:::

:::quiz
What is divided by the ratio in the above-threshold calculation?
- [ ] The entire dBFS value
- [ ] The threshold
- [x] The excess above threshold
:::solution
The knee anchors the curve at the threshold. Only the excess follows the reduced slope.
:::
:::

:::warning A held level is a special case
The lab has no attack, release, lookahead, soft knee, automatic gain or detector weighting. Its audition applies the calculated static gain to an isolated tone. Real meters may report peak, RMS or another detector level. Confirm the scale before comparing figures.
:::

:::history Different paths to gain control
[Universal Audio’s history of the LA-2A](https://help.uaudio.com/hc/en-us/articles/215779663-A-History-of-the-Teletronix-LA-2A-Leveling-Amplifier) describes an optical levelling design. Its response to a changing performance goes beyond the steady curve measured here.
:::

## Where this leads

Follow the rise and recovery of gain reduction in [[control/attack]].

:::summary
- Threshold sets the knee in the ideal model.
- Ratio acts on the excess above threshold.
- Subtract positive reduction from input level.
- Make-up gain lifts every output level together.
:::

## Exercises

:::exercise Excess {level=1 check="12"}
Input −12, threshold −24 dBFS. How many dB above threshold?
:::solution
The difference is twelve.
:::
:::

:::exercise Unity ratio {level=1 check="0"}
Ratio one. Find reduction in dB at any input.
:::solution
All excess remains, so reduction is zero.
:::
:::

:::exercise Below threshold {level=1 check="-30"}
Threshold −20 dBFS, input −30 dBFS. Find output in dBFS.
:::solution
The input passes unchanged at −30.
:::
:::

:::exercise Two to one {level=2 check="6"}
Input is 12 dB above threshold at ratio two. Find reduction in dB.
:::solution
Half the excess is removed, giving six.
:::
:::

:::exercise Output {level=2 check="-18"}
Threshold −20 dBFS, input −12 dBFS, ratio four. Find output in dBFS.
:::solution
Eight above threshold becomes two, giving −18.
:::
:::

:::exercise Estimate ratio {level=2 check="3"}
Above the knee an input rise of 9 dB gives an output rise of 3 dB. Find ratio.
:::solution
Divide nine by three for three to one.
:::
:::

:::exercise Recover threshold {level=3}
A −10 dBFS input leaves at −16 dBFS with ratio four and no make-up. Find threshold.
:::hint
Solve for excess from the removed fraction.
:::
:::solution
Reduction is 6 dB, equal to three quarters of the excess. Excess was 8 dB, so threshold was −18 dBFS.
:::
:::

:::exercise A quiet part rises {level=3}
A below-threshold segment gains 5 dB in a steady test. An above-threshold segment shows no net change. Explain one possible chain.
:::hint
Consider a gain after the compressor.
:::
:::solution
A compressor could reduce the louder segment by 5 dB and leave the soft one unchanged, followed by 5 dB of make-up gain on both.
:::
:::

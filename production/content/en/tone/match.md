After a low boost the processed version seems fuller and clearer. Bypass it and the original sounds smaller. You may be hearing a difference in total level as well as a change of tone. Make a second comparison with an output trim that brings the two versions close in level. Which details still improve when the extra level disappears?

## Estimate the change before trimming

:::definition Band power share {#def-power}
A **power share** is a band’s mean square divided by total mean square over a common interval. The lab starts with independent low, middle and high bands carrying 50, 30 and 20 percent of the power. Their shares add to one. Amplitude multipliers for the test components are proportional to the square roots of those shares.
:::

:::definition Listening trim {#def-trim}
A **listening trim** is a gain change after processing used to align two versions for comparison. Place it where it scales the processed signal without changing how the equaliser or an earlier level-sensitive insert is driven. Keep the unprocessed path at its original gain so the reference stays stable.
:::

:::example A small boost in a powerful band
Half the original power is in the low band. Boost it by 3 dB with the other bands unchanged. What happens to total power?
:::solution
A 3 dB lift multiplies low-band power by about 1.995. Its contribution grows from 0.5 to about 0.998 of the old total. The other half remains, giving about 1.498 times the original power. The overall increase is about 1.75 dB.
:::
:::

:::theorem Weight the powers before taking a logarithm {#the-match}
With original shares $p_i$ and gains $g_i$ in dB, the total change is $G=10\log_{10}(\sum_i p_i10^{g_i/10})$. A common trim of $-G$ dB restores the original mean square. Here the middle gain stays at zero.
:::

:::proof
Each band’s amplitude scales by $10^{g_i/20}$. Squaring gives its power multiplier $10^{g_i/10}$. Independent contributions add in power, so sum the scaled original shares. Convert that ratio to dB once. A final gain applied to every band simply adds its decibel value to the total change.
:::

:::widget match
title: Compare EQ at matched level
low: 3
high: -3
trim: 0
caption: Compare the default +3 and −3 dB band changes at zero trim. Read Match trim and set Output trim to the nearest tenth. Compare Before and After quietly. The grey and blue bars show relative component amplitudes before and after EQ alone. Watch With trim for the final level change.
:::

:::example Opposite settings fail to cancel
With low +3 and high −3 dB, how much trim is needed?
:::solution
The adjusted power sum is about $0.998+0.300+0.100=1.398$. The increase is about 1.455 dB. Choose −1.5 dB on the stepped slider for a residual near −0.05 dB. The two equal and opposite gain labels acted on different shares and the gain-to-power conversion is nonlinear.
:::
:::

## Check the listening decision

:::example Swap the boosted band
Compare a 6 dB boost in the lows alone with the same boost in the highs alone. Which needs more compensation?
:::solution
The low boost raises total level by about 3.96 dB. The high boost raises it by about 2.03 dB. The low band held more power originally. Save a different output trim for each version before comparing their tonal effects.
:::
:::

:::example An unexpected need for gain
Set low to −3 and high to +3 dB. What correction is appropriate?
:::solution
The weighted power sum is about 0.950. Level falls about 0.224 dB, so a trim of +0.2 dB is close. This small loss differs from the gain in the original direction because halving a large contribution and doubling a smaller one have different effects.
:::
:::

:::intuition Run a fair bypass check
Make two mutually exclusive paths for the same performance. Place EQ and its compensation together on one path so that switching versions removes both changes. Measure the same passage in each state and adjust the processed output until the readings are close. Check peak headroom separately. Without watching the switch, describe one consequence for the attack, one for body and one for the decay. Repeat on a second passage. If the adjustment helps only the first passage, consider automating it locally or revising the competing layer instead.
:::

:::quiz
What does the suggested trim match exactly in the ideal model?
- [ ] The highest sample
- [x] Total mean square
- [ ] Perceived brightness
:::solution
The calculation adds the three scaled band powers. Neither peaks nor perceptual weighting enter it.
:::
:::

:::warning Level matching is a starting point
Real bands can overlap. Equal RMS does not guarantee equal perceived loudness, particularly with strongly different spectra. Compare the same section through the same listening route and refine the match by ear. The quiet audition shares a playback scale within each pair, which can change when you edit settings.
:::

:::history An output control beside the bands
The [Live audio effect reference](https://www.ableton.com/en/live-manual/12/live-audio-effect-reference/) describes EQ Eight’s global gain alongside its band controls. A separate output adjustment makes it practical to compensate the net effect of several simultaneous changes.
:::

## Where this leads

Track how a level-dependent processor changes the balance between loud and quiet moments in [[control/threshold]].

:::summary
- Add independent band powers after scaling each one.
- A common trim can restore mean square.
- Keep compensation linked to the processing it balances.
- Listen again at a matched level and check peaks separately.
:::

## Exercises

:::exercise Missing share {level=1 check="30"}
Low and high carry 50 and 20 percent. What percentage belongs to the middle?
:::solution
Subtract seventy from one hundred for thirty.
:::
:::

:::exercise Flat EQ {level=1 check="0"}
All gains are zero. Find the match trim in dB.
:::solution
The power sum is one and the change is zero.
:::
:::

:::exercise Compensate {level=1 check="-2"}
A processing change raises RMS level 2 dB. Find trim in dB.
:::solution
Use the opposite gain, −2 dB.
:::
:::

:::exercise Power multiplier {level=2 check="4"}
A band doubles in amplitude. What is its power multiplier?
:::solution
Square two to get four.
:::
:::

:::exercise High boost {level=2 check="1.6"}
A high band with share 0.2 quadruples in power. Other bands stay fixed. Find total power ratio.
:::solution
Add 0.8 unchanged to 0.8 new high power for 1.6.
:::
:::

:::exercise Only the trim moves {level=2}
A net increase of 1.45 dB receives −1.5 dB trim. Find the residual.
:::solution
The final change is −0.05 dB.
:::
:::

:::exercise Equal bands and opposite gains {level=3}
Two independent bands start at equal power. One doubles its power and the other halves it. Find the compensation.
:::hint
Compute the new mean power first.
:::
:::solution
New ratio is $0.5\times2+0.5\times0.5=1.25$. Apply about −0.97 dB. Equal initial shares still do not make reciprocal changes cancel.
:::
:::

:::exercise A hidden mismatch {level=3}
The bypassed version always sounds louder after you disable the EQ. A separate trim stays active on both versions. What should you change?
:::hint
Trace which path actually receives the correction.
:::
:::solution
Switch the EQ and its dedicated trim as a single state. Re-measure the unprocessed reference and adjust only the processed branch. A shared trim cannot correct their difference.
:::
:::

Turn a bright patch down until it sits under the other instruments. The edge still catches your ear, but the useful body is now too quiet. A low-pass filter gives you a more selective control. Begin by identifying which harmonic carries the unwanted edge and how far it sits from the fundamental you want to keep.

## Follow one line through a filter

:::definition First-order low-pass stage {#def-stage}
A **low-pass filter** passes lower frequencies more readily than higher ones. Our ideal first-order stage has a magnitude response $g(f)=1/\sqrt{1+(f/f_c)^2}$. Its **cutoff** $f_c$ is the frequency at which the amplitude falls to $1/\sqrt{2}$ of its unfiltered value.
:::

:::definition Asymptotic slope {#def-slope}
The **slope** in dB per octave describes the level change when frequency doubles. For one of these stages far above cutoff, the magnitude approaches $f_c/f$. Doubling frequency then nearly halves amplitude, a change close to −6.02 dB. The transition near cutoff is gentler.
:::

The lab feeds ten components at multiples of 220 Hz through the same filter. Their original amplitudes decrease as $1/n$ with harmonic number $n$. The orange bar marks the component you selected. Its height combines source amplitude and filter gain. The selected-gain reading isolates what the filter did to that component.

:::example Half power
At a single-stage cutoff of 880 Hz, what happens to the fourth harmonic?
:::solution
The fourth is $4(220)=880$ Hz. The magnitude is $1/\sqrt{2}\approx0.707$, or −3.01 dB. Its original amplitude is one quarter, so the new bar height is about 0.177. Squaring the gain shows that half the original power remains for that line.
:::
:::

:::theorem Cascade identical independent stages {#the-cascade}
For $m$ cascaded stages with the same cutoff and no loading between them, the combined magnitude is $G(f)=[1+(f/f_c)^2]^{-m/2}$. At the marked per-stage cutoff the gain is about $-3.01m$ dB.
:::

:::proof
The first stage multiplies a partial by $g(f)$. The next receives that reduced partial and multiplies it by the same factor again. After $m$ stages the product is $g(f)^m$. In decibels each stage contributes the same amount, so the gains add.
:::

:::widget lowpass
title: Shape brightness with a filter
cut: 880
stages: 2
partial: 4
caption: Compare the default two-stage filter at 880 Hz. Inspect harmonics one, four and eight. Keep harmonic eight selected and change Stages from one to four. Listen to Before and After at low volume. Changing only the inspected harmonic leaves the sound intact.
:::

:::example One octave above
For two stages at 880 Hz, find the gain of harmonic eight. Compare it with the gain at the cutoff.
:::solution
At 1760 Hz the frequency ratio is two. Two stages give $1/(1+4)=0.2$, about −13.98 dB. At 880 Hz they give 0.5 or −6.02 dB. The difference is about −7.96 dB across this octave. The far slope of −12.04 dB per octave has yet to be reached.
:::
:::

:::example Keep the body
How much of the 220 Hz fundamental survives the same two stages?
:::solution
Its frequency ratio is one quarter. The gain is $1/(1+1/16)=16/17$, about 94.1% of the original amplitude or −0.53 dB. The filter removes much more of the eighth harmonic than the fundamental.
:::
:::

## Compare stage count and cutoff

:::example The whole filter’s corner
At what frequency does a two-stage cascade with per-stage cutoff 880 Hz reach an overall amplitude of $1/\sqrt{2}$?
:::solution
Set $1/[1+(f/880)^2]=1/\sqrt{2}$. Solve to get $f=880\sqrt{\sqrt{2}-1}\approx566.36$ Hz. The combined half-power point lies below the cutoff printed on each individual stage.
:::
:::

The filter can reduce the total signal level as well as tilt its spectrum. A louder dry comparison can make the original patch seem more impressive. Keep one pair of measurements at unchanged gain to verify the filter, and make a second comparison with a listening trim to judge colour.

:::intuition Hear the selected partial disappear
Build a bright sustained patch and hold one key while looking at a spectrum analyser. Disable resonance and filter-envelope modulation. Lower the cutoff until the target upper component loses enough level. Record the fundamental change too. Try a steeper filter with a higher cutoff and compare at a matched body level. Now play in the intended higher register. If that register becomes too dull, investigate keyboard tracking so the cutoff can rise with the played note.
:::

:::quiz
What happens when only Inspect harmonic changes?
- [ ] The cutoff moves
- [ ] All other harmonics are muted
- [x] The readout changes to another existing component
:::solution
The selector highlights a line in the current spectrum and leaves the filter settings unchanged.
:::
:::

:::warning A magnitude model
The lab rescales partial amplitudes and keeps their original phases. A physical or digital filter can also change phase. Resonance and other designs can place a peak near cutoff or use a different slope convention. The listening comparison preserves the relative attenuation between the dry and filtered versions.
:::

:::history From stages to filter designs
The [W3C Audio EQ Cookbook](https://www.w3.org/TR/audio-eq-cookbook/) documents digital filters derived from analogue prototypes. Its second-order low-pass design provides a useful comparison with two independent first-order stages.
:::

## Where this leads

Shape level over time in [[synth/contour]] and map several patch controls in [[design/macro]].

:::summary
- The cutoff is a reference point on a gradual response.
- Each stage multiplies the gain already present.
- The far slope describes behaviour well above cutoff.
- Read a component’s starting strength as well as its attenuation.
:::

## Exercises

:::exercise Fourth {level=1 check="880"}
Find harmonic four of 220 Hz in Hz.
:::solution
Four times 220 gives 880.
:::
:::

:::exercise Two at cutoff {level=1 check="0.5"}
Enter amplitude gain for two identical stages at their marked cutoff.
:::solution
Two factors of $1/\sqrt{2}$ give 0.5.
:::
:::

:::exercise Frequency ratio {level=1 check="2"}
At 1760 Hz with cutoff 880 Hz, find $f/f_c$.
:::solution
The ratio is two.
:::
:::

:::exercise Four at cutoff {level=2 check="0.25"}
Find gain at cutoff for four stages.
:::solution
The two-stage result squared is 0.25.
:::
:::

:::exercise Below cutoff {level=2 check="0.8"}
For two stages find gain at half the cutoff.
:::solution
Compute $1/(1+0.25)=0.8$.
:::
:::

:::exercise Display meaning {level=2}
Why is the eighth line smaller than the first even before filtering?
:::solution
The source itself uses amplitude $1/n$. The eighth starts at one eighth of the first.
:::
:::

:::exercise Two settings {level=3}
A harmonic lies at twice cutoff. Compare gains at two and four stages. How many times smaller is the four-stage output?
:::hint
Cascade two copies of the two-stage filter.
:::
:::solution
Two stages give 0.2. Four stages give $0.2^2=0.04$. The four-stage amplitude is one fifth of the two-stage result.
:::
:::

:::exercise Follow the keyboard {level=3}
A note and all its harmonics rise an octave. How should cutoff change to preserve this model’s relative attenuation at every harmonic?
:::hint
Inspect the ratio in the response formula.
:::
:::solution
Double cutoff along with frequency and keep stage count fixed. Each ratio $f/f_c$ remains unchanged. Real devices may introduce other changes near the sample-rate limit.
:::
:::

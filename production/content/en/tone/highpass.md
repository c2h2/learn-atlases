Your recording has a low vibration underneath a sustained note. You raise a low cut until the vibration disappears on the studio monitors. At the next playback the note also sounds smaller. A more useful test starts with two marks on the spectrum. Identify the unwanted vibration and the lowest component you want to protect. Compare the change at both marks before deciding where to leave the control.

## Protect the bottom of the sound

:::definition High-pass filter {#def-cut}
A **high-pass filter** attenuates low frequencies while allowing frequencies sufficiently above its cutoff to pass with little level change. Producers also call it a low cut. The curve has a transition region. Sound just above the marked cutoff can still lose appreciable level, particularly when several stages act in series.
:::

:::definition Wanted fundamental {#def-fundamental}
The **fundamental** in our test is the repetition frequency of the wanted periodic tone. Its higher harmonics may help listeners recognise the pitch when the fundamental is weakened. The sound can still lose weight. Check the lowest relevant note across the whole part, including any slides or pitch changes.
:::

:::example Mark two points
A spectrum shows a steady line at 30 Hz below a pitched part centred on a 100 Hz fundamental. What would you inspect before applying a filter?
:::solution
Check a gap in the performance. If the 30 Hz line continues unchanged while the intended note stops, it may come from vibration independent of the performance. Check other notes and tracks for a useful component at that frequency. Save a short comparison range containing both a quiet gap and the lowest note.
:::
:::

:::theorem Cascading identical stages {#the-stages}
The lab uses a first-order high-pass magnitude model. For frequency $f$, per-stage cutoff $c$ and $N$ stages, the gain in dB is $G(f)=-10N\log_{10}(1+(c/f)^2)$. The note’s advantage over the rumble increases by $G(f_{\text{note}})-G(30)$ dB.
:::

:::proof
One stage multiplies amplitude by $1/\sqrt{1+(c/f)^2}$. Take twenty times the common logarithm to convert amplitude gain to decibels. The square root halves that coefficient and the reciprocal changes its sign. Cascaded stages multiply their amplitude gains, so the decibel changes add. Subtract the two changes to measure improved separation.
:::

:::widget highpass
title: Separate rumble from the fundamental
cut: 60
stages: 1
target: 100
caption: Save one stage at 60 Hz with a 100 Hz fundamental. Try two stages at 60 Hz and then at 40 Hz. Compare the orange 30 Hz and purple note readings. At low volume audition the isolated two-component test. Use the numerical readings if your playback device cannot reproduce 30 Hz.
:::

:::example Read the default filter
At 60 Hz cutoff and one stage, how much does the 100 Hz tone gain relative to 30 Hz?
:::solution
Rumble loses about 6.99 dB. The wanted tone loses about 1.34 dB. The difference between those changes gives about 5.65 dB of improved separation. The wanted tone itself is slightly quieter. Listen for that cost in the context of the complete mix.
:::
:::

## Change slope and cutoff separately

:::example Add a stage
What happens if you double the number of stages without moving the cutoff?
:::solution
At 30 Hz the loss grows to about 13.98 dB. At 100 Hz it grows to about 2.67 dB. The separation gain becomes about 11.31 dB. The extra reduction also reaches the wanted note, so this setting can fail a strict limit on note loss.
:::
:::

:::example Keep the note within 1.5 dB
You need at least 8 dB of rumble removal with no more than 1.5 dB of note loss. Which tested setting works?
:::solution
Try two stages at 40 Hz. They remove about 8.87 dB at 30 Hz and 1.29 dB at 100 Hz. This meets both requirements. The first two options each failed a different requirement, illustrating the value of monitoring both points.
:::
:::

:::intuition Set a filter by subtraction
Use a recorded part with a quiet interval and a low sustained event. Loop both. Start with a gentle filter and raise the cutoff until the wanted sound clearly thins. Lower it while listening to the full mix until the weight returns. Try a steeper filter at a lower setting. Match the apparent level of the protected part between passes. Print both versions and log the low-frequency meter readings, changes in attack and any interaction with a related microphone. Keep an unfiltered pass available for comparison.
:::

:::quiz
What happens at the stated cutoff of each stage?
- [x] Each stage contributes about −3.01 dB
- [ ] Every cascade totals −3.01 dB
- [ ] The signal vanishes
:::solution
Setting frequency equal to cutoff gives a factor of two inside the logarithm for every stage.
:::
:::

:::warning A magnitude sketch has limits
Real filters use different alignments, resonances and phase responses. A steeper commercial setting may preserve a fixed overall cutoff. Our identical stages accumulate loss at the marked cutoff. The graph stops at −48 dB while the readouts continue. The audition adjusts component amplitudes only.
:::

:::history From a response curve to a filter
The [W3C Audio EQ Cookbook](https://www.w3.org/TR/audio-eq-cookbook/) documents digital biquad designs, including high-pass filters. Inspect its additional parameters when comparing a workstation filter to the one-stage model here.
:::

## Where this leads

For a narrower correction centred on a resonance, continue to [[tone/bell]].

:::summary
- Track the protected frequency as carefully as the unwanted one.
- This cutoff belongs to each individual stage.
- Multiply amplitude gains or add changes in decibels.
- Validate the result on the lowest useful sound.
:::

## Exercises

:::exercise Ratio {level=1 check="2"}
Cutoff 60 Hz and rumble 30 Hz give what cutoff-to-frequency ratio?
:::solution
Sixty divided by thirty gives two.
:::
:::

:::exercise Cutoff loss {level=1}
Estimate one stage’s loss at its own cutoff.
:::solution
The gain is about −3.01 dB.
:::
:::

:::exercise Separation {level=1 check="5"}
Rumble falls 7 dB and note falls 2 dB. Find the improvement in dB.
:::solution
The difference is five.
:::
:::

:::exercise Two stages {level=2}
Find the gain at the shared cutoff of two stages.
:::solution
Twice −3.01 gives about −6.02 dB.
:::
:::

:::exercise An octave above {level=2}
At 120 Hz with one 60 Hz stage, estimate the loss.
:::solution
The log argument is 1.25, giving about 0.97 dB loss.
:::
:::

:::exercise A moving fundamental {level=2}
The note drops to 60 Hz under a 60 Hz filter. Why recheck it?
:::solution
It is now at the cutoff and loses about 3.01 dB per stage. Higher notes lost less.
:::
:::

:::exercise A stricter limit {level=3}
At 120 Hz fundamental, do two 60 Hz stages give over 10 dB separation gain and under 2 dB note loss?
:::hint
Double the single-stage gains in dB.
:::
:::solution
Yes. Losses are about 13.98 dB at 30 Hz and 1.94 dB at 120 Hz, giving 12.04 dB separation improvement.
:::
:::

:::exercise Same frequency {level=3}
Wanted and unwanted sounds share the same 80 Hz component. Can the model separate those components?
:::hint
Look at what the gain function can distinguish.
:::
:::solution
Both receive identical gain at 80 Hz. Try editing the noisy intervals, changing the source balance or recording again with less vibration.
:::
:::

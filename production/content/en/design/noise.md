A quiet burst of air can turn a plain pitched tone into a convincing soft impact. Lengthen the burst and it starts to sound like a separate hiss. Move the pitched body later and the listener may hear two separate actions. Design this sound by deciding when the two components meet, then balance their levels.

## Give each layer a specific job

:::definition Noise burst {#def-burst}
A **noise burst** is a short, windowed piece of a noise source. Its irregular waveform spreads energy over many frequencies. A brief burst can supply the sense of contact at an onset. The burst length sets a time boundary. Its envelope determines how much energy remains near that boundary.
:::

:::definition Tonal body {#def-body}
A **tonal body** supplies a more stable pitch after or during the attack. In this model it is a decaying 270 Hz sine with an 800 ms window. Its start delay is measured from the beginning of the noise. The noise always starts at time zero.
:::

The two traces use separate vertical centres so their starts can be compared directly. Orange marks the noise and blue the tone. The drawing shows the first half second and uses a slower representative oscillation for the tonal trace. The audio continues beyond the right edge. Use the time axis for onset and overlap. The drawn cycles cannot determine the exact pitch.

:::example A short lead
The burst lasts 90 ms. The body begins 30 ms after the burst starts. Divide the sound into its active intervals.
:::solution
From zero to 30 ms only noise is present. From 30 to 90 ms the two windows overlap. From 90 to 830 ms the body continues by itself. The last figure includes the 30 ms start delay and 800 ms duration.
:::
:::

:::theorem Overlap and gap {#the-overlap}
Let burst length be $L$ ms and body delay $D$ ms. The body outlasts the burst for all settings here. The overlap of the windows is $\max(0,L-D)$ ms and the uncovered gap between them is $\max(0,D-L)$ ms.
:::

:::proof
The burst occupies the interval from zero to $L$. The body occupies the interval from $D$ to $D+800$. When $D$ precedes $L$, both exist between those times. When it follows $L$, neither window covers the intervening time. At equality the boundaries touch and both durations are zero.
:::

:::widget noise
title: Blend air and tone
amount: 60
length: 90
start: 30
caption: Choose Compare with a 90 ms burst and 30 ms delay. Delay the tone to 90 ms and then to 140 ms. At the last setting observe the blank interval between the traces. Restore 30 ms and compare noise amounts of 20% and 80% at low level.
:::

:::example No overlap has two meanings
A 90 ms burst ends before a tone delayed to 140 ms. How does that differ from a delay of 90 ms when the overlap display reads zero in both cases?
:::solution
A 140 ms delay leaves a 50 ms uncovered gap. A 90 ms delay places the two boundaries together. Even adjacent windows may sound separated if the burst has decayed to a very low level long before its formal end.
:::
:::

## Set amplitude weights by ear and measurement

The noise control assigns complementary gain coefficients. At a fraction $m$ the noise is multiplied by $m$ and the body by $1-m$. These are weights applied before the sources are added. Their different waveforms, durations and decays mean that a 50% setting need not give equal energy or an equally loud impression.

:::example A change to both layers
Move the noise control from 60% to 80%. How do the two gain coefficients change relative to their previous settings?
:::solution
Noise moves from 0.6 to 0.8, a multiplier of $4/3$ or about +2.5 dB. The body moves from 0.4 to 0.2, a multiplier of one half or about −6.02 dB. The balance changes more than the noise level alone suggests.
:::
:::

:::example Equal attack overlap
Compare a 90 ms burst with 30 ms delay to a 160 ms burst with 100 ms delay. Do they describe the same gesture?
:::solution
Both overlap for 60 ms. The second leaves 100 ms of noise alone before the body, compared with 30 ms in the first. Its noise envelope also decays over a longer time. Compare the start of the body against the intended beat.
:::
:::

:::intuition Assemble a contact sound
Place a short noise source and a plain pitched oscillator on separate tracks with a shared trigger. Shape the noise into a quick attack and decay. Delay only the tone by a few tens of milliseconds. Compare the start against a silent visual marker and a separate click reference of your own. Lower the noise until the contact is just clear in context. If the attack still feels late, decide whether to move the whole event or bring the body closer to its noise.
:::

:::quiz
Which setting produces a true time gap between the two windows?
- [ ] Delay shorter than burst
- [ ] Delay equal to burst
- [x] Delay longer than burst
:::solution
The tone must begin after the noise window ends to expose an uncovered interval.
:::
:::

:::warning Level zero can hide a window
At either end of the noise control one source is muted. The overlap reading still describes the scheduled windows. The synthetic noise is generated locally from a repeatable sequence. A real scrape or breath has its own spectrum and may need filtering before it blends.
:::

:::history A separate noise source
The [Minimoog Model D manual](https://cdn.inmusicbrands.com/Moog/Model%20D/Minimoog_Model_D_Manual.pdf) includes noise alongside pitched oscillators in the mixer. Separate layers in a DAW let you time the two contributions independently as well.
:::

## Where this leads

Make one performance control reshape several layers in [[design/macro]].

:::summary
- A burst supplies a brief irregular component.
- The body start is measured from the noise onset.
- Zero overlap can mean touching windows or a gap.
- Complementary amplitude weights do not guarantee equal loudness.
:::

## Exercises

:::exercise Default overlap {level=1 check="60"}
Find overlap in ms for length 90 and delay 30 ms.
:::solution
Subtract 30 from 90 for 60 ms.
:::
:::

:::exercise Gap {level=1 check="30"}
Length is 70 ms and delay 100 ms. Find gap in ms.
:::solution
The tone starts 30 ms after the burst ends.
:::
:::

:::exercise Other weight {level=1 check="25"}
Noise is 75%. What is the body gain in percent?
:::solution
The remaining 25% goes to the body.
:::
:::

:::exercise End {level=2 check="920"}
An 800 ms tone starts at 120 ms. Enter its end in ms.
:::solution
Add 120 and 800 for 920 ms.
:::
:::

:::exercise Design an overlap {level=2 check="100"}
Delay is 60 ms. Choose burst duration in ms for 40 ms overlap.
:::solution
Add 40 to 60 for 100 ms.
:::
:::

:::exercise A hidden layer {level=2}
Why can overlap read 60 ms while only a tone is audible?
:::solution
Noise amount may be zero, leaving a scheduled but silent noise window.
:::
:::

:::exercise Retain an attack {level=3}
The body must start at 80 ms. The designer wants at least 50 ms overlap but no noise after 160 ms. Find the allowable burst lengths.
:::hint
Turn the overlap requirement into a minimum length.
:::
:::solution
Length must be at least $80+50=130$ ms and at most 160 ms. Any permitted setting in that interval meets both requirements.
:::
:::

:::exercise Keep a fixed body gain {level=3}
You want to raise noise while keeping the tone level fixed. Why is the one blend knob insufficient, and how would you arrange the patch?
:::hint
Identify which two gains the knob changes.
:::
:::solution
Its two coefficients always change together in opposite directions. Give each layer an independent trim, leave the tone fixed and raise only the noise. Check the combined output for extra peaks.
:::
:::

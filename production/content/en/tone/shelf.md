A sustained texture is clear in the middle yet dull at the top. One bell boost brings out a narrow whistle. You want a broad lift that starts gently and continues across the top of the spectrum. A high shelf can do that. Its controls also let you decide how far the change should reach down toward the main body of the sound.

## Locate the bend and the plateau

:::definition High shelf {#def-shelf}
A **high shelf** approaches one gain at low frequencies and another at high frequencies. Here the low end approaches 0 dB. The upper plateau approaches the selected gain $A$ dB. A positive value brightens the upper region, while a negative value attenuates it. The gain label describes the distant plateau.
:::

:::definition Midpoint and steepness {#def-midpoint}
In the lab the **midpoint** $p$ is the frequency that receives half the final gain in decibels. The **steepness** $k$ controls how quickly the curve crosses between its two plateaus. A higher value concentrates the transition into a smaller frequency ratio around the midpoint. The workstation may use a different parameter to describe this shape.
:::

:::example Read the midpoint correctly
You choose a +6 dB shelf with a 4 kHz midpoint. How much change reaches the 4 kHz region itself?
:::solution
The model gives +3 dB at the midpoint. Amplitude there grows to about 1.41 times the original. A component far above this region approaches a gain of +6 dB, nearly twice the original amplitude. Inspect the frequency of interest before assuming it receives the full lift.
:::
:::

:::theorem Two frequencies an equal ratio away {#the-shelf}
The gain in the lab is $G(f)=A/[1+(p/f)^k]$ dB. For any positive ratio $r$, the gains at $p/r$ and $pr$ add to $A$. When the two frequencies coincide at $p$, each receives $A/2$.
:::

:::proof
At the lower frequency the gain is $A/(1+r^k)$. At the upper one, multiply numerator and denominator by $r^k$ to get $Ar^k/(1+r^k)$. The numerators sum to $A(1+r^k)$, which cancels the common denominator. This symmetry describes decibels on a logarithmic frequency axis.
:::

:::widget shelf
title: Reshape the top end with a shelf
pivot: 4000
gain: 6
steep: 2
caption: Save the +6 dB shelf at 4 kHz and steepness two. Compare the 1 and 8 kHz readings. Raise steepness to four without touching the midpoint. Change gain to −6 dB and inspect the reflected curve. At low volume listen to Before and After using the same four test components.
:::

:::example Check the body of the sound
At the initial settings, what gain reaches 1 kHz and 8 kHz?
:::solution
At 1 kHz the ratio of midpoint to frequency is four, so the denominator is seventeen. Gain is about +0.35 dB. At 8 kHz the ratio is one half and gain is +4.8 dB. The difference is about 4.45 dB, a useful description of how the balance between these two components changes.
:::
:::

## Avoid an unwanted midrange change

:::example Concentrate the lift
The goal is at least 5 dB at 8 kHz and less than 0.1 dB at 1 kHz. Can you keep the same gain and midpoint?
:::solution
Set steepness to four. At 1 kHz gain becomes $6/257$, about 0.023 dB. At 8 kHz gain becomes $96/17$, about 5.65 dB. Both goals are met. Audition the transition region too, as a steeper bend can alter the character near 4 kHz.
:::
:::

:::example Calm an entire top end
The top of a recording has broad hiss under every sound. Would a narrow bell at 8 kHz address the whole issue?
:::solution
A narrow bell would leave much of the surrounding hiss intact. Try a gentle negative shelf, then compare the loss of detail in the desired sound. If the hiss is troublesome only in gaps, local editing may preserve more of the recorded brightness.
:::
:::

:::intuition Separate brightness from volume
Select a passage of your own texture that includes a soft opening, a sustained part and a noisy release. Save a gentle broad shelf and a steeper one with a higher midpoint. Adjust the output of each pass until their overall levels are close. Listen for added clarity in the attack, then check whether the release has become distracting. Repeat with the texture underneath a foreground sound. Note where you first noticed the change in context. Leave the shelf bypassed if its clearest contribution is extra noise.
:::

:::quiz
When steepness changes alone, what stays fixed at the midpoint?
- [ ] The bandwidth of the bend
- [x] Half the plateau gain in dB
- [ ] The entire curve
:::solution
The frequency ratio equals one at the midpoint for every steepness.
:::
:::

:::warning The upper plateau can lie beyond playback range
The smooth curve omits phase, resonance and the upper frequency limit of a specific digital implementation. The test changes amplitudes at 500 Hz, 1 kHz, 4 kHz and 8 kHz. Device response and hearing affect the highest tone. Use the readouts if a component is difficult to hear.
:::

:::history More than one shelf design
The [Audio EQ Cookbook](https://www.w3.org/TR/audio-eq-cookbook/) includes low and high shelving filters with a shelf slope parameter. Its digital coefficients illustrate why control names alone do not fully specify a response curve.
:::

## Where this leads

Find out which layer benefits from a correction in [[tone/masking]].

:::summary
- A high shelf approaches a plateau above its transition.
- The midpoint receives half the final change in dB.
- Steepness controls how far the transition extends.
- Check the desired detail and any exposed noise.
:::

## Exercises

:::exercise Positive midpoint {level=1 check="4"}
An 8 dB shelf gives how many dB at its midpoint?
:::solution
Half of eight gives four.
:::
:::

:::exercise Negative midpoint {level=1 check="-3"}
A −6 dB shelf gives how many dB at its midpoint?
:::solution
Half of −6 is −3.
:::
:::

:::exercise Flat {level=1 check="0"}
Gain is zero. Find the 8 kHz change in dB.
:::solution
Every frequency receives zero change.
:::
:::

:::exercise One octave below {level=2 check="1.2"}
For +6 dB and steepness two, find gain in dB one octave below midpoint.
:::solution
Divide six by five to get 1.2 dB.
:::
:::

:::exercise One octave above {level=2 check="4.8"}
In the same case find dB gain one octave above.
:::solution
Six minus 1.2 gives 4.8.
:::
:::

:::exercise Paired frequency {level=2 check="2000"}
The midpoint is 4000 Hz. Find the lower partner in Hz to 8000 Hz at an equal ratio.
:::solution
The upper frequency doubles the midpoint, so halve it for 2000 Hz.
:::
:::

:::exercise Find the plateau {level=3}
A gain of 4 dB is required one octave above the midpoint with steepness two. Find the plateau gain.
:::hint
Use a frequency twice the midpoint.
:::
:::solution
The denominator is 1.25, so the plateau must be $4\times1.25=5$ dB.
:::
:::

:::exercise Shelf or bell {level=3}
A sharp whistle sits at 6 kHz, while air above it should remain unchanged. Propose a first test.
:::hint
Choose whether the gain should return toward zero above the problem.
:::
:::solution
Try a narrow bell cut centred on the whistle and check the frequencies above it. A negative shelf continues attenuating the upper region and can remove useful detail there.
:::
:::

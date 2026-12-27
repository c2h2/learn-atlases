Turn on active noise cancellation beside a steady ventilation fan. The low hum can fade while a nearby conversation remains quite distinct. The headphones have switched on a loudspeaker and added a sound. How can adding a second pressure wave make the first one harder to hear? And what happens to its energy?

## Adding pressures at one ear

:::definition Active noise control
**Active noise control** uses a microphone, a controller and a loudspeaker to reduce pressure fluctuations in a chosen region. A microphone can measure incoming noise or the residual sound inside the earcup. The controller chooses a drive signal so that the speaker creates an opposing pressure at the listening point.
:::

Sound pressure is the small change about the surrounding air pressure. A positive excursion from one source can arrive with an equal negative excursion from a second source. In the linear regime the two contributions add algebraically. If the cancellation works throughout each cycle, the eardrum experiences a smaller alternating pressure.

:::example A single instant
At one moment the fan contributes +0.12 Pa and the speaker contributes −0.10 Pa at the ear. What remains?
:::solution
The sum is +0.02 Pa. At another point in the cycle the signs may reverse. One successful instant says little about whether the two waveforms continue to track each other.
:::
:::

:::definition Residual pressure amplitude
Let the noise be a sine with peak amplitude one. The **residual amplitude** $R$ is the peak amplitude of the sum relative to the original. Let $a$ be the amplitude of the opposing sound in the same units. Its extra delay $\tau$ is measured from the timing that would give perfect opposition at the ear.
:::

## Timing becomes an angle

:::theorem Residual for one frequency
For frequency $f$ in hertz and delay in seconds, the extra phase is $\phi=2\pi f\tau$ radians. Adding the two pressures gives $R=\sqrt{1+a^2-2a\cos\phi}$.
:::

:::proof
Write $x=2\pi ft$. The pressure sum is $\sin x-a\sin(x-\phi)$. Expand the second sine to obtain $(1-a\cos\phi)\sin x+a\sin\phi\cos x$. A sine and cosine of the same frequency with coefficients $b$ and $d$ combine into a shifted sine of amplitude $\sqrt{b^2+d^2}$. Squaring the two coefficients and adding gives the result.
:::

:::example A quarter of a millisecond
At 300 Hz the opposing wave has equal amplitude and arrives 0.25 ms late. Find the residual.
:::solution
The delay is $0.00025$ seconds. It amounts to 0.075 cycles or 27°. With $a=1$, the result is $\sqrt{2-2\cos27^\circ}\simeq0.467$. Nearly 47% of the original amplitude survives.
:::
:::

:::widget quiet
title: Where does the noise go in noise-cancelling headphones?
gain: 100
delay: 0.25
freq: 300
caption: Set the opposing level to 100% and the delay to 0.25 ms. Save 100 Hz with Compare, then try 1000 Hz. Watch the green sum. Set the delay to zero and try moving the opposing level above and below 100%. Play scrolls the traces slowly.
:::

For sinusoids the ratio of root-mean-square pressures equals the ratio of peak amplitudes. The sound pressure level change is therefore $20\log_{10}R$ decibels for $R>0$. A positive change means the pressure variation has grown. Exact cancellation would make the logarithm undefined, so the model marks an ideal null separately.

:::example Missing the timing at high frequency
Compare 100 and 1000 Hz with the same 0.25 ms extra delay and $a=1$.
:::solution
At 100 Hz the phase error is 9° and $R\simeq0.157$, about −16.1 dB. At 1000 Hz it is 90° and $R=\sqrt2$, about +3.0 dB. The same delay has turned reduction into reinforcement.
:::
:::

:::example A gain mismatch
At perfect timing compare an opposing level of 80% with one of 120%.
:::solution
The sum is $(1-a)\sin x$. The two coefficients are +0.2 and −0.2. Each produces a residual amplitude of 20%, about −14 dB. Their residual waves point in opposite directions at any given instant away from a zero crossing.
:::
:::

## Where the energy goes

A quiet point measures one part of the sound field. Acoustic energy also depends on [the motion of the air](https://acoustics.byu.edu/acoustic-energy-density). Think of two equal waves travelling in opposite directions. At a pressure node their pressure changes cancel while their particle velocities can add. Energy can also be redistributed through the surrounding space, exchanged with the moving diaphragm or dissipated in absorbing materials. A single pressure trace cannot determine the balance.

:::warning A small region of quiet
A different listening position changes the travel times. A real noise waveform contains many frequencies, and the earcup seal changes the paths. The calculation covers one steady tone at one point. Its level reading is a change relative to the original tone, with no absolute sound level specified.
:::

:::quiz
Equal opposing amplitudes are delayed by half a cycle beyond perfect cancellation. What residual amplitude remains?
- [ ] Zero
- [ ] Half the original
- [x] Twice the original
:::solution
The additional half-turn reverses the sign again, so the two waves now add in phase.
:::
:::

:::history Active control in the cockpit (1989)
[Bose’s account of its aviation headsets](https://www.bose.com/pressroom/new-features-for-bose-a20-aviation-headset) dates its first commercial active noise reduction headset to 1989. A headset gives the controller a small region near each ear to work with.
:::

## Where this leads

Use sound travel time itself as a measurement in [[navigation/echo]].

:::summary
- Sound pressures add with their signs at a point.
- A fixed time error produces a larger phase error at a higher frequency before wrapping.
- A local pressure minimum leaves open the distribution of acoustic energy.
:::

## Exercises

:::exercise {level=1 check="0"}
At perfect timing and equal opposing amplitudes, give the ideal residual amplitude.
:::solution
The two pressure contributions cancel exactly, giving zero.
:::
:::

:::exercise {level=1 check="25"}
An opposing sound has 75% of the noise amplitude with perfect timing. Give the residual percentage.
:::solution
Subtract 75% from 100% to obtain 25%.
:::
:::

:::exercise {level=1 check="90"}
A 500 Hz tone has an extra delay of 0.5 ms. Give the phase error in degrees.
:::solution
The delay spans $500(0.0005)=0.25$ cycles, or 90°.
:::
:::

:::exercise {level=2}
Find the level change for a residual pressure amplitude ratio of 0.1.
:::solution
The change is $20\log_{10}(0.1)=-20$ dB.
:::
:::

:::exercise {level=2}
At 1000 Hz, what extra delay first turns equal-amplitude opposition into exact reinforcement?
:::solution
The period is 1 ms. Half of it, 0.5 ms, adds the extra 180° required.
:::
:::

:::exercise {level=2}
The opposing loudspeaker is silent. Does changing its programmed delay change the residual pressure in this model?
:::solution
With $a=0$ every phase-dependent term vanishes. The residual ratio stays one.
:::
:::

:::exercise {level=3}
With equal amplitudes, derive the smallest positive phase error that leaves the original pressure amplitude unchanged.
:::hint
Square the residual formula before solving.
:::
:::solution
Set $R^2=1=2-2\cos\phi$. The cosine must be one half, giving the smallest positive angle of 60°.
:::
:::

:::exercise {level=3}
At a fixed phase error of 60°, which nonnegative opposing amplitude gives the smallest residual, and how large is it?
:::hint
Complete the square in $a$.
:::
:::solution
Here $R^2=1+a^2-a=(a-0.5)^2+0.75$. The optimum is $a=0.5$, giving $R=\sqrt{0.75}\simeq0.866$.
:::
:::

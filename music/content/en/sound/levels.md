A recording engineer pulls a gain control down by 6 dB. The waveform shrinks to almost half its previous height. A listener says it still sounds more than half as loud. Both observations can be right. To understand why, follow the signal through three quantities with different units.

## Pressure, intensity and loudness

:::definition Effective pressure {#def-rms}
The **root-mean-square pressure** is $p_{\rm rms}=\sqrt{\langle p^2\rangle}$. Square the fluctuating pressure, average over the measurement time, then take the square root. Like pressure, the result is in pascals (Pa).
:::

Why square first? The positive and negative halves of a sine average to zero. The squared values add on both halves. For a sine with peak amplitude $A$ averaged over whole cycles, the mean square is $A^2/2$. Its effective pressure is $A/\sqrt{2}$.

:::definition Energy passing a surface {#def-intensity}
**Intensity** is the acoustic power passing through unit area normal to the flow. In a plane progressive wave in a fixed medium, intensity is proportional to $p_{\rm rms}^2$. **Loudness** is the listener’s judgement, influenced by frequency, duration and the listener’s hearing.
:::

:::example A sine of known peak
A pressure sine has a peak of 0.20 Pa. Estimate the effective pressure.
:::solution
Divide by $\sqrt{2}$ to obtain about 0.141 Pa. If the waveform changes shape, measure its mean square again before using that conversion.
:::
:::

## Two logarithms for the same change

:::theorem Level differences {#the-db}
For two comparable travelling waves in the same medium, $\Delta L=10\log_{10}(I_B/I_A)=20\log_{10}(p_B/p_A)$ decibels, using effective pressures.
:::

:::proof
The decibel scale for power multiplies a base-ten logarithm by ten. Substituting the square of the pressure ratio brings a factor of two outside the logarithm. The pressure formula therefore has a factor of twenty.
:::

:::widget levels
db: -6.0
caption: Compare A with B at −6 dB and −12 dB. Predict B’s peak each time. The audio illustrates relative signal gain. Your speakers determine the physical pressure.
:::

:::example Half the pressure
Compute the level change when the pressure ratio is exactly one half.
:::solution
The change is $20\log_{10}(0.5)\approx-6.02$ dB. The intensity ratio is one quarter, giving the same number through $10\log_{10}(0.25)$.
:::
:::

:::quiz
Which pressure ratio gives a 20 dB increase?
- [ ] 2
- [ ] 100
- [x] 10
:::solution
The base-ten logarithm of 10 equals one. The intensity ratio in this case is 100.
:::
:::

## Always name the reference

A level difference needs only a ratio. An absolute sound pressure level in air uses the conventional reference $20\,\mu\mathrm{Pa}$. Digital controls can instead use a fixed full-scale value. A meter labelled dBFS can show the same reading with a loudspeaker amplifier turned down or up.

:::example A calibrated microphone
What sound pressure level corresponds to an effective pressure of 0.020 Pa in air?
:::solution
Divide by 0.000020 Pa. The ratio is 1000, so its logarithm is 3. The result is $20\times3=60$ dB SPL.
:::
:::

:::warning Adding sources
Two equal, statistically independent sounds have twice the mean square of one in expectation. Two identical waves in phase at the microphone have twice the pressure. Ask which model applies before adding decibels.
:::

:::example Two independent sources
Each source alone measures 55 dB SPL. What is the combined reading for independent, zero-mean signals averaged long enough?
:::solution
Twice the mean square adds $10\log_{10}2\approx3.01$ dB. The new reading is about 58 dB SPL. Adding 55 to 55 would count the reference twice.
:::
:::

:::quiz
A level difference of zero tells you what?
- [x] The compared levels are equal
- [ ] The signals are silent
- [ ] The pitches agree
:::solution
A ratio of one has logarithm zero. Two unrelated frequencies can have equal levels.
:::
:::

:::history Why a single number falls short
In his 1863 study of tone, Helmholtz put physical vibrations alongside their perception. A modern comparison of two signals still needs both descriptions when frequency and level change together.
:::

## Where this leads

Take the pressure ratio into [[rooms/distance]] or add two nearly matching waves in [[sound/beats]].

:::summary
- Effective pressure comes from a mean square.
- A pressure ratio of two gives about 6 dB.
- An intensity ratio of two gives about 3 dB.
- A digital level needs calibration to predict pressure at the ear.
- Equal level does not guarantee equal perceived loudness.
:::

## Exercises

:::exercise Pressure gain {level=1 check="20"}
Find the change in dB for a pressure ratio of 10.
:::solution
Multiply $\log_{10}10=1$ by 20 to obtain 20 dB.
:::
:::

:::exercise Power gain {level=1 check="100"}
What intensity ratio gives a 20 dB increase?
:::solution
Invert the logarithm to get $10^{20/10}=100$.
:::
:::

:::exercise Attenuation {level=1 check="-40"}
Pressure drops to one hundredth. Give the signed change in dB.
:::solution
The logarithm is −2. Multiplication by 20 gives −40 dB.
:::
:::

:::exercise From peak to effective {level=2 check="2"}
A sine has a peak of $2\sqrt{2}$ Pa. Find its effective pressure in Pa.
:::solution
Divide by $\sqrt{2}$ to get 2 Pa.
:::
:::

:::exercise Air reference {level=2 check="80"}
Find the sound pressure level in dB SPL for 0.2 Pa effective pressure.
:::solution
The ratio to 20 micropascals is 10,000. Four decades multiplied by twenty give 80 dB SPL.
:::
:::

:::exercise In phase {level=2}
A duplicate loudspeaker contributes exactly the same pressure waveform at a point. What is the local level rise?
:::solution
Instantaneous pressures double. The local rise is $20\log_{10}2\approx6.02$ dB.
:::
:::

:::exercise Unknown volume knob {level=3}
Two phones show the same peak digital level. Can you infer equal sound pressure at two seats?
:::hint
List the steps between a file and an ear.
:::
:::solution
No. Amplifier gain, transducer response and distance remain unknown. Even equal peak values can accompany unequal effective pressures when the shapes differ.
:::
:::

:::exercise An uneven pair {level=3}
An independent background is 10 dB below a steady source. How much does it raise the total level?
:::hint
Convert decibels back to mean squares before adding.
:::
:::solution
Its mean square is one tenth of that of the source. The total factor is 1.1, giving $10\log_{10}(1.1)\approx0.41$ dB.
:::
:::

A string provides several frequencies to the bridge of an instrument. The body radiates some of them more efficiently than others. Try a simpler experiment first. Apply a sinusoidal drive of fixed amplitude, wait until the initial motion dies away, then measure the response. Repeat at many frequencies. Which measurements deserve a closer look?

## Measure a peak

:::definition Amplitude response {#def-gain}
A **frequency response** describes how a system changes the amplitude and phase of each sinusoidal input in steady state. Here we study its magnitude $H(f)$, divided by the peak value. The highest point has gain 1 at the centre frequency $f_0$.
:::

:::definition Half-power bandwidth {#def-width}
With fixed output impedance, power scales as squared amplitude. The two **half-power points** $f_-$ and $f_+$ have relative amplitude $1/\sqrt{2}\approx0.707$. Their separation $B=f_+-f_-$ in hertz is the bandwidth. The **quality factor** for this peak is $Q=f_0/B$.
:::

Follow the dashed line across the curve. Its intersections give the bandwidth even when the peak is much taller or shorter on the original instrument. A large Q indicates a narrow range relative to the centre frequency. It says little by itself about how loud the instrument will be.

:::widget resonance
q: 5
hz: 400
caption: Set the drive to 440 Hz. Compare input and filtered levels at Q of 2 and 15. Return to 400 Hz and repeat. Do you still hear a change? Read the gain to check your prediction.
:::

:::example Read a bandwidth
At Q of 5 the half-power points lie near 362 and 442 Hz. How wide is the peak?
:::solution
The difference is 80 Hz. Dividing 400 Hz by this width recovers Q of 5. The two points sit a little asymmetrically around 400 on a linear frequency axis.
:::
:::

:::quiz
At half power, how many decibels has the level fallen from the peak?
- [ ] About 6 dB
- [x] About 3 dB
- [ ] About 10 dB
:::solution
Use the power ratio. Ten times the logarithm to base ten of one half is approximately −3.01.
:::
:::

## A model for one mode

Write $u=f/f_0$ for the frequency ratio. Our lab uses the band-pass response $H=1/\sqrt{1+Q^2(u-1/u)^2}$ at positive frequencies. The expression in parentheses vanishes when the drive reaches the centre. Away from it, multiplying by a larger Q reduces the gain.

:::theorem Two edges from one ratio {#the-roots}
In this model the half-power frequencies satisfy $f_- f_+=f_0^2$ and $f_+-f_-=f_0/Q$.
:::

:::proof
Setting $H^2=1/2$ gives $u-1/u=\pm1/Q$. If $u$ solves the positive case, $1/u$ solves the negative one. Their product is 1 and their difference is $1/Q$. Restore units by multiplying each ratio by $f_0$.
:::

:::example Recover an unknown edge
A 400 Hz peak has its lower edge at 320 Hz. Find its upper edge and Q.
:::solution
The upper edge is $400^2/320=500$ Hz. Its width is 180 Hz, so $Q=400/180\approx2.22$.
:::
:::

:::example A quiet octave
How much amplitude remains at 200 Hz with a 400 Hz centre and Q of 2?
:::solution
Here $u=0.5$, so $Q(u-1/u)=-3$. The gain is $1/\sqrt{10}\approx0.316$. With fixed impedance that is one tenth of peak power.
:::
:::

## Filter a complex tone

:::example An unequal pair
Apply the preceding response to amplitude 1 at 200 Hz and amplitude 0.5 at 400 Hz. Which output component is stronger?
:::solution
Multiply each input by its own gain. The outputs have amplitudes near 0.316 and 0.5 respectively. The second harmonic becomes stronger than the fundamental.
:::
:::

:::warning Check what the graph measures
A real radiating body has multiple modes. Position, direction and coupling to the strings affect a measurement. The plot omits phase, and its steady gains cannot reproduce a complete attack or the ring after the drive ends.
:::

:::quiz
A linear time-invariant resonator receives only 380 Hz. After transients die out, which frequency can it return?
- [x] 380 Hz
- [ ] Always 400 Hz
- [ ] The difference of 20 Hz
:::solution
In steady state the sinusoid keeps its frequency as amplitude and phase change.
:::
:::

:::history Visualising modes
In 1787 Chladni published studies of vibrating plates. Sand traces [lines of little motion](https://physics.kenyon.edu/EarlyApparatus/Acoustics/Chladni/Chladni.html) on a plate. Sweeping the drive and watching the patterns connects peaks in a graph with different spatial modes.
:::

## Where this leads

Once the body radiates, follow the sound away from it in [[rooms/distance]].

:::summary
- A normalized response compares each frequency with the peak.
- A half-power point lies at approximately 0.707 of peak amplitude.
- Higher Q at fixed centre frequency means a narrower peak.
- Each component in a linear model has its own gain and phase shift.
:::

## Exercises

:::exercise Peak width {level=1 check="60"}
The two edges are at 285 and 345 Hz. What is the width in hertz?
:::solution
Subtract 285 from 345 to obtain 60 Hz.
:::
:::

:::exercise Find Q {level=1 check="20"}
A response peaks at 880 Hz with a bandwidth of 44 Hz. Find Q.
:::solution
Divide 880 by 44 to obtain 20.
:::
:::

:::exercise Power fraction {level=1 check="25"}
With the same impedance, what percentage of peak power corresponds to half amplitude?
:::solution
Squaring 0.5 gives 0.25, or 25 percent.
:::
:::

:::exercise Change one setting {level=2 check="50"}
Set Q to 8 in the lab. Predict the bandwidth in hertz before reading the result.
:::solution
A 400 Hz centre divided by 8 gives 50 Hz.
:::
:::

:::exercise Same gain above {level=2 check="800"}
At what frequency in hertz above 400 will this model give the same gain as at 200 Hz?
:::solution
The reciprocal of the ratio 0.5 is 2. This puts the point at 800 Hz.
:::
:::

:::exercise An output measurement {level=2}
A 250 Hz input with amplitude 0.8 passes through a gain of 0.6. Report its output frequency and amplitude.
:::solution
The output is still at 250 Hz, with amplitude $0.8\times0.6=0.48$.
:::
:::

:::exercise Test a fit {level=3}
Can edges at 300 and 500 Hz describe a 400 Hz centre in this particular model?
:::hint
Compare products before rounding.
:::
:::solution
Their product is 150000, below 160000. The predicted centre is about 387.3 Hz. The arithmetic midpoint alone would give the wrong answer.
:::
:::

:::exercise Design a sweep {level=3}
A 500 Hz mode may have Q of 50. Why could steps of 25 Hz miss most of its shape? Propose a second measurement.
:::hint
Estimate how many samples would lie within the peak.
:::
:::solution
The expected bandwidth is only 10 Hz. Sweep in 1 Hz steps near 500 Hz, holding input amplitude fixed and allowing each reading to settle. Locate both crossings near 0.707 of the largest measured response.
:::
:::

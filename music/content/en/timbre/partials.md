A flute and a bowed string can agree closely in pitch and still sound different. Choose a short stretch away from the start and end of each note. Even there, the pressure traces can look very different. We can build several such shapes ourselves by changing only the amplitudes of four pure tones.

## Which components are present?

:::definition Partial and harmonic {#def-partial}
A **partial** is one sinusoidal component of a complex sound. A **harmonic** has frequency $nf_0$ for a positive integer $n$ and fundamental frequency $f_0$. The fundamental itself is harmonic 1. The second harmonic is the first overtone of a complete harmonic series.
:::

:::definition Amplitude spectrum {#def-spectrum}
An **amplitude spectrum** assigns a magnitude to each frequency component. In a line spectrum the horizontal positions represent frequencies and the line heights represent the amplitudes, using the scale shown.
:::

:::example Find the frequencies
For a 220 Hz fundamental, list the first four harmonic frequencies.
:::solution
Multiply by the harmonic numbers 1 through 4 to obtain 220, 440, 660 and 880 Hz. The gap in hertz is constant. The interval in cents between neighbours shrinks.
:::
:::

:::widget partials
two: 50
three: 25
four: 0
caption: Set all three sliders to zero. Leave H1 alone and compare the reference sound with the mixture. Raise H2 to 100%, then H3 to 100%. Follow both the bars and the bends in the curve.
:::

For the drawing and the listening example, H1 starts with weight 1. The other weights are fractions of it. The sum is divided by the total weight to leave headroom, so turning up a partial also changes the absolute contribution of the first. The bars report the ratios before this common rescaling.

:::quiz
Which component is the third harmonic of 150 Hz?
- [x] 450 Hz
- [ ] 300 Hz
- [ ] 600 Hz
:::solution
The harmonic number multiplies the fundamental. Overtone numbering starts one place later in a complete series.
:::
:::

## Why does the mixture still repeat?

:::theorem Harmonic repetition {#the-period}
Every sum of harmonics of $f_0$ repeats after $1/f_0$ seconds. If the fundamental has nonzero amplitude, this is the shortest period of a finite sum of distinct harmonics.
:::

:::proof
Harmonic $n$ makes exactly $n$ cycles in that interval, so all terms return together. A shorter common period would have to preserve the fundamental component as well. A nonzero sinusoid at $f_0$ has no such shorter period.
:::

:::example Two partials at one instant
H1 and H2 begin as zero-phase sines with weights 1 and 0.5. What is their unscaled sum one quarter of the fundamental period later?
:::solution
H1 is at its peak, 1. H2 has completed half a cycle and crosses zero. Their sum is 1. After the diagram’s common scaling it is $1/1.5=2/3$.
:::
:::

:::example A frequency off the grid
A tone near 220 Hz contains a component at 665 Hz. Is it exactly harmonic with 220 Hz?
:::solution
The nearest multiple is $3\times220=660$ Hz. The measured component is 5 Hz high relative to that grid. Calling it an inharmonic partial assumes the reference frequency and measurement are accurate enough to resolve the difference.
:::
:::

:::warning The bars omit phase
An amplitude spectrum alone cannot reconstruct a unique time trace. Moving the phase of a single component can change the sum at a particular instant, even if every bar retains its height. The lab fixes starting phases to make changes in amplitude easier to isolate.
:::

:::example Peaks do not always add
H1 and H3 have equal weights and zero initial phase. What happens after one quarter of the fundamental period?
:::solution
H1 has reached its positive maximum. H3 has completed three quarters of a cycle and reached its negative maximum in magnitude. Equal contributions cancel at that instant, even though the spectrum shows two strong lines.
:::
:::

:::quiz
Does adding a small fourth harmonic necessarily raise the fundamental frequency?
- [ ] Yes, fourfold
- [x] No, the common period stays the same with H1 present
- [ ] Yes, by a semitone
:::solution
The new term makes four cycles in the original period. The shape changes but still repeats at the original rate.
:::
:::

:::history From heat to sound
Fourier’s 1822 work on heat developed ways of expressing profiles through trigonometric components. In acoustics the same mathematics provides a bridge between pressure traces and spectra.
:::

## Where this leads

Remove H1 in [[timbre/pitch-cue]]. To see what happens when a recording ends between cycles, follow [[digital/spectrum]].

:::summary
- Every harmonic is a partial. Some partials fall off the harmonic grid.
- Harmonic number times fundamental frequency gives component frequency.
- Changing a partial alters the waveform and can change tone colour.
- The amplitude spectrum leaves phase unspecified.
:::

## Exercises

:::exercise Fifth harmonic {level=1 check="550"}
Find H5 of 110 Hz in Hz.
:::solution
Five times 110 gives 550 Hz.
:::
:::

:::exercise Overtone number {level=1 check="2"}
Which harmonic number is the first overtone of a complete series?
:::solution
H1 is the fundamental, so H2 is the first overtone.
:::
:::

:::exercise Period of the grid {level=1 check="4"}
A 250 Hz fundamental is present. Find its period in ms.
:::solution
Divide 1000 by 250 to obtain 4 ms.
:::
:::

:::exercise How many turns? {level=2 check="3"}
How many cycles does H3 complete in one cycle of H1?
:::solution
Its frequency is three times as high, so it completes three.
:::
:::

:::exercise Equal spacing {level=2}
Why does H2 to H3 sound like a smaller interval than H1 to H2?
:::solution
The first ratio is $3/2$, a fifth. The second is $2/1$, an octave. Equal frequency differences give unequal ratios.
:::
:::

:::exercise A relative bar {level=2 check="25"}
H1 has amplitude 0.8 and H4 has 0.2. Give H4 as a percentage of H1.
:::solution
The ratio $0.2/0.8$ is 0.25, or 25 percent.
:::
:::

:::exercise A hidden sign {level=3}
Two mixtures share H1 and H3 with equal magnitudes. In the first both are zero-phase sines. In the second H3 is inverted. Compare the sums at one quarter of the H1 cycle, taking both weights as one.
:::hint
Find H3 after three quarters of its own cycle.
:::
:::solution
The first sum is $1-1=0$. The inverted H3 contributes +1 instead, giving 2. The magnitude bars alone do not reveal that difference.
:::
:::

:::exercise A repeated component {level=3}
Why can two equal tones at the same frequency disappear completely, while H1 and H2 cannot cancel at every instant?
:::hint
Consider whether relative phase stays fixed.
:::
:::solution
Equal-frequency sines can maintain a phase difference of half a turn. H2 gains a full cycle on H1 every fundamental period, so their relative phase changes and permanent opposition is impossible.
:::
:::

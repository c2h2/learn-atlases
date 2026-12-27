A binary radiates energy away. Its separation shrinks, yet its orbital speed rises. The approaching merger leaves a curve of increasing frequency in a gravitational-wave detector. A short segment of this curve already constrains a particular combination of the two masses.

## A clock that speeds up

:::definition Chirp
A **chirp** is a signal with changing frequency. In the early inspiral of a nearly circular compact binary, the dominant gravitational-wave frequency $f$ is twice the orbital frequency. The quadrupole pattern repeats after a half-turn.
:::

:::definition Chirp mass
For component masses $m_1,m_2$, the **chirp mass** is $\mathcal M=(m_1m_2)^{3/5}/(m_1+m_2)^{1/5}$. In a detector-frame calculation the component masses include the cosmological factor $1+z$ relative to their source-frame values.
:::

With orbital separation $a$, the Newtonian circular-orbit energy is $-Gm_1m_2/(2a)$. A more negative energy implies a smaller separation. The period then shortens by Kepler’s law. Radiation can make this orbital clock run faster precisely because the total energy falls.

:::theorem Leading-order frequency sweep
In the early, slowly evolving, circular inspiral, $\dot f=Kf^{11/3}$ with $K=(96/5)\pi^{8/3}(G\mathcal M/c^3)^{5/3}$.
:::

:::proof
We use the [quadrupole radiation result](https://dcc.ligo.org/public/0126/P1600161/016/BBHBasicsANDPFullAuth.pdf) for the coefficient. The powers follow from energy balance. At fixed masses $a\propto f^{-2/3}$, so the binding energy magnitude scales as $f^{2/3}$. The radiated power scales as $a^{-5}\propto f^{10/3}$. Dividing power by the energy derivative proportional to $f^{-1/3}$ gives the stated $f^{11/3}$.
:::

:::example Counting orbits
A signal is locally at 40 Hz. What is the orbital period?
:::solution
The orbital frequency is 20 Hz. Its reciprocal is 0.05 s. At the same moment the wave period is 0.025 s.
:::
:::

:::example Equal masses
Two objects each have ten solar masses in the detector frame. What chirp mass follows?
:::solution
With equal mass $m$, the expression simplifies to $m/2^{1/5}$. For ten solar masses the result is about 8.71 solar masses.
:::
:::

:::widget chirp
title: Gravitational-wave chirp
mass: 8
frequency: 40
caption: Fix the sample frequency at 40 Hz. Set the chirp mass to 4 and then 12 solar masses. Both curves reach the same frequency at time zero. Which spent longer near it?
:::

## A time scale and a mass scale

:::example The formal time left
A 40 Hz sample has a sweep rate of 13.88 Hz/s. Estimate the leading-order time scale.
:::solution
Integrating $df/(Kf^{11/3})$ from $f$ to infinity gives $3f/(8\dot f)$. The numerical value is $120/(8\times13.88)=1.08$ s. This is shorter than a constant-rate estimate because the sweep accelerates.
:::
:::

:::example Relative masses
Two signals have the same frequency, but the second sweeps four times faster. Compare chirp masses.
:::solution
At fixed frequency, take the three-fifths power of the rate ratio. The mass ratio is $4^{3/5}\approx2.30$.
:::
:::

:::warning No infinite frequency
The formal integral extends a weak-field model beyond its validity. A physical signal passes through merger and the settling of the remnant. Accurate inference uses full waveforms, detector noise models and other effects including spin.
:::

:::quiz
Which observation by itself best constrains the leading chirp mass?
- [ ] The wave frequency alone
- [x] The sweep rate at a known frequency
- [ ] The observing date
:::solution
At a specified frequency the coefficient of the sweep depends on the chirp mass.
:::
:::

:::history GW150914 (2015)
The two Advanced LIGO observatories recorded a signal from a merging pair of black holes on 14 September. The detector data contain the approach to merger as well as the later strong-field signal.
:::

## Where this leads

The distinction between source and detector times reappears in [[expansion/redshift]].

:::summary
- Energy loss shrinks a circular orbit.
- The dominant wave repeats twice per orbit.
- The early frequency sweep constrains a mass combination.
- The approximation ends before the final merger.
:::

## Exercises

:::exercise {level=1 check="30"}
A circular binary emits its dominant wave at 60 Hz. Give the orbital frequency in Hz.
:::solution
Halve 60 to obtain 30 Hz.
:::
:::

:::exercise {level=1 check="80"}
A binary completes 40 circular orbits each second. Give the dominant wave frequency in Hz.
:::solution
Two cycles per orbit give 80 Hz.
:::
:::

:::exercise {level=1}
Does the separation increase or decrease while the binary inspirals?
:::solution
The separation decreases as the orbital energy becomes more negative.
:::
:::

:::exercise {level=2 check="1"}
For $f=40$ Hz and $\dot f=15$ Hz/s, give the leading time scale in seconds.
:::solution
Compute $3(40)/(8\times15)=1$ s.
:::
:::

:::exercise {level=2}
At fixed mass, how does the sweep rate change when frequency doubles?
:::solution
It increases by $2^{11/3}\approx12.7$.
:::
:::

:::exercise {level=2}
A source chirp mass is eight solar masses at $z=0.25$. Find the detector-frame value.
:::solution
Multiply eight by 1.25 to obtain ten solar masses.
:::
:::

:::exercise {level=3}
Find the factor by which the leading time scale changes between 20 and 40 Hz for fixed chirp mass.
:::hint
Combine the sweep law and the time-scale formula.
:::
:::solution
The time is proportional to $f/\dot f\propto f^{-8/3}$. The factor is $2^{-8/3}\approx0.1575$.
:::
:::

:::exercise {level=3}
Can two different mass pairs produce identical leading frequency sweeps in the same frame? Explain.
:::hint
Count the independent mass constraints.
:::
:::solution
Yes. The coefficient uses one combination of two masses. Choosing a mass ratio and then adjusting the total can preserve that combination. Higher-order information may help separate them.
:::
:::

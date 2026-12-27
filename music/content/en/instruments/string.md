A guitarist presses a string at its midpoint. A second player touches the midpoint very lightly. Both may hear an octave above the open string, yet the string is doing two different things. One player changes the vibrating length. The other favours a vibration that already has a still point at the middle.

## Two fixed ends

:::definition Standing wave and mode {#def-mode}
A **normal mode** is a pattern in which every moving point of an ideal linear system oscillates at one frequency. On a string fixed at two ends, opposing travelling waves can form a standing pattern with stationary **nodes** and large swings at **antinodes**.
:::

:::definition Mass per length {#def-linear}
The **linear density** $\mu$ is mass divided by length, measured in kilograms per metre. An ideal flexible string under tension $F$ carries small transverse disturbances at speed $v=\sqrt{F/\mu}$.
:::

The restoring force comes from tension acting along slightly different directions on the two sides of a bent segment. A stronger pull gives greater transverse acceleration for a given curvature. A more massive segment responds more slowly. The square root arises because the wave equation contains the square of the propagation speed.

:::example Convert density first
A string weighs 1 gram per metre and carries 64 N of tension. Estimate the transverse wave speed.
:::solution
Use $\mu=0.001$ kg/m. The speed is $\sqrt{64/0.001}=\sqrt{64000}\approx253$ m/s. Entering 1 as the SI density would describe a much heavier string.
:::
:::

## Fit half wavelengths

:::theorem The string’s frequency ladder {#the-nodes}
A uniform ideal string of length $L$ with fixed endpoints has $\lambda_n=2L/n$ and $f_n=n\sqrt{F/\mu}/(2L)$ for integers $n\ge1$.
:::

:::proof
Consecutive nodes of a sinusoidal standing wave are half a wavelength apart. The two fixed ends must be nodes, so $L=n\lambda_n/2$. Substitute that wavelength into $f_n=v/\lambda_n$ and use the string speed.
:::

:::widget string
length: 65
tension: 64
mode: 1
caption: Set length to 65 cm and tension to 64 N. Compare modes 1, 2 and 3. Count the red nodes including both supports. The dashed line shows the opposite extreme of the displacement.
:::

:::example A 65 cm string
Use the previous speed to find the first two frequencies.
:::solution
The fundamental wavelength is 1.30 m. Dividing the unrounded speed by 1.30 gives about 194.60 Hz. The next mode has half the wavelength and twice the frequency, about 389.20 Hz.
:::
:::

:::quiz
How many interior nodes does the third mode have?
- [ ] Three
- [x] Two
- [ ] Four
:::solution
Three half waves meet at two interior junctions. The other two nodes lie on the supports.
:::
:::

:::example Two ways to raise the pitch
At fixed density, what changes of length or tension alone would double the fundamental frequency in the model?
:::solution
Halving the length doubles the inverse-length factor. To double the wave speed with tension alone, multiply the tension by four, since the square root of four is two.
:::
:::

## Choose a mode by touch

:::example Touch the midpoint
Which of the first four modes already has a node at the midpoint?
:::solution
In modes 2 and 4, the halfway point coincides with a boundary between half waves. Modes 1 and 3 have a displacement antinode there. A light touch damps those moving modes more strongly, leaving the second mode as the lowest surviving candidate.
:::
:::

:::warning A real string has stiffness
Bending stiffness can push higher resonances above integer multiples of the lowest one. The bridge and finger also have finite compliance. The diagram assumes fixed ends, negligible bending stiffness and constant tension. Its tone button isolates one mode and omits the body of the instrument.
:::

:::quiz
What stays fixed as you change only the mode number on the same ideal string?
- [x] Wave speed
- [ ] Wavelength
- [ ] Frequency
:::solution
Tension and linear density still set the same speed. The allowed wavelength and corresponding frequency change.
:::
:::

:::history Vibrating strings and equations
In 1747 d’Alembert treated vibrating strings through a wave equation. The [UNSW account of string modes](https://www.phys.unsw.edu.au/jw/strings.html) connects the travelling-wave and standing-wave descriptions to instrument technique.
:::

## Where this leads

In [[instruments/pipe]], replace one fixed boundary with an opening. The allowed wavelengths change even when the physical length is the same.

:::summary
- An ideal string’s wave speed is set by tension and mass per length.
- Fixed ends require displacement nodes.
- Mode $n$ has $n$ half waves and $n-1$ interior nodes.
- Shortening a string and suppressing modes can produce the same lowest audible pitch.
:::

## Exercises

:::exercise A metre of string {level=1 check="2"}
Find the fundamental wavelength in metres for a one-metre string.
:::solution
One half wavelength fits, so the full wavelength is 2 m.
:::
:::

:::exercise Count nodes {level=1 check="5"}
How many nodes including the supports occur in mode 4?
:::solution
Four half waves have five boundaries.
:::
:::

:::exercise Third mode {level=1 check="600"}
A fundamental is 200 Hz. Find mode 3 in Hz.
:::solution
The third harmonic is $3\times200=600$ Hz.
:::
:::

:::exercise Wave speed {level=2 check="200"}
For $F=40$ N and $\mu=0.001$ kg/m find the wave speed in m/s.
:::solution
The ratio is 40,000. Its square root gives 200 m/s.
:::
:::

:::exercise Shorter length {level=2 check="250"}
A 0.5 m string has speed 250 m/s. Find the lowest frequency in Hz.
:::solution
The fundamental wavelength is 1 m. Dividing speed by wavelength gives 250 Hz.
:::
:::

:::exercise New density {level=2}
What happens if a string’s mass per length quadruples with the same length and tension?
:::solution
The speed scales by $1/\sqrt{4}=1/2$. Each mode frequency halves.
:::
:::

:::exercise A fifth by length {level=3}
At fixed speed, what vibrating length produces a pure fifth above the open 66 cm string?
:::hint
The wavelength is proportional to string length.
:::
:::solution
Frequency increases by $3/2$, so length scales by $2/3$. The new length is 44 cm.
:::
:::

:::exercise Touch one third along {level=3}
Which two lowest modes have a node one third of the way along a fixed string?
:::hint
Count how many half waves end before that point.
:::
:::solution
Nodes occur at integer multiples of $L/n$. For $L/3$ to coincide with a node, $n/3$ must be an integer. The lowest possibilities are modes 3 and 6.
:::
:::

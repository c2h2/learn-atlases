A small loudspeaker struggles to reproduce a singer’s lowest frequency. A listener can still follow the low pitch of the voice. The surviving higher components often carry a clue about how fast the underlying pattern repeats. Can we keep that clue while deliberately removing the lowest line of a spectrum?

## Three different questions

:::definition Missing fundamental {#def-missing}
A **missing fundamental** demonstration presents harmonics of a frequency $f_0$ while omitting the component at $f_0$. A listener may nevertheless hear a pitch close to that fundamental.
:::

:::definition A pitch judgement {#def-pitch}
**Pitch** is the perceived highness or lowness of a sound. The lowest spectral component is a physical measurement. The shortest waveform repeat time is another. Neither measurement is itself a report of what an individual hears.
:::

For the experiment, write down the lowest component, the shortest repeating interval and your pitch comparison in separate columns. Listen once to the mixture and then to the reference. If you cannot hear a single low pitch, report that observation. The numerical part remains testable in silence.

:::widget pitch-cue
set: missing
base: 150
caption: Use a base of 150 Hz. Compare sets 1–4, 2–4 and 2 with 4 only. In each drawing the horizontal extent is one base cycle. Look for a shorter pattern inside it.
:::

:::example A line disappears
Remove 150 Hz while retaining 300, 450 and 600 Hz. What is the lowest component now?
:::solution
The lowest line is 300 Hz. The spacing to the next line is 150 Hz. The gap and the lowest present component are now different quantities.
:::
:::

## Find the shortest repetition

:::theorem A common divisor of harmonic numbers {#the-gcd}
For a finite mixture of nonzero, distinct harmonics with indices $n_1,n_2,\dots$ of $f_0$, let $g$ be their greatest common divisor. The shortest repeat time is $1/(g f_0)$.
:::

:::proof
Each frequency is an integer multiple of $g f_0$, so the claimed time works. If a shorter period worked, every component would also have to complete whole cycles within it. After dividing the indices by $g$ there is no common factor left to permit that faster repetition.
:::

:::example The odd component matters
Compare the shortest period of harmonics 2, 3 and 4 with that of 2 and 4 alone at a 150 Hz base.
:::solution
The first indices share only 1, giving about 6.667 ms. The second set shares 2, giving 3.333 ms. The 450 Hz term in the first set would complete just 1.5 cycles in that shorter time and spoil the repetition.
:::
:::

:::quiz
Which set retains a 100 Hz repetition rate with no 100 Hz component?
- [x] 200, 300 and 400 Hz
- [ ] 200 and 400 Hz
- [ ] 300 and 600 Hz
:::solution
Only the first set has a greatest shared frequency of 100 Hz. The others repeat at 200 and 300 Hz.
:::
:::

:::example A gap can be misleading
A spectrum has components at 300 and 500 Hz. Is its repeat rate 200 Hz because that is the gap?
:::solution
At 5 ms the components have made 1.5 and 2.5 cycles. Both have reversed sign. They first return together at 10 ms, giving a 100 Hz repetition rate.
:::
:::

## Interpret a listening result

:::warning What the source actually emits
The model synthesises only the listed tones. A real loudspeaker or a listener’s ear may add distortion products. A pitch judgement by itself cannot prove that a particular frequency component was present at the source.
:::

:::example An instrument check
The lowest measured components of a sound are 440, 660 and 880 Hz. A listener matches it to a 220 Hz reference. Are these observations compatible?
:::solution
They are compatible. Those components are harmonics 2, 3 and 4 of 220 Hz, so they retain its period. Measuring a line at 220 Hz would be a separate experimental claim.
:::
:::

:::quiz
If a listener matches the mixture to the base tone, what has the test established?
- [ ] Every listener hears the same pitch
- [ ] A new fundamental was added digitally
- [x] This listener made that pitch match
:::solution
The observation concerns the listener and the playback conditions. Inspecting the generated components answers a different question.
:::
:::

:::history Components and perception
In the 1840s Ohm and Seebeck debated how the ear interprets periodic sounds. Their disagreement helped separate the mathematics of component frequencies from the psychology of a reported pitch.
:::

## Where this leads

Compare a time-varying tone in [[timbre/envelope]], then inspect the limits of a measured spectrum in [[digital/spectrum]].

:::summary
- The lowest present component can differ from the perceived pitch.
- Harmonics 2 and 3 together preserve the base period.
- Keeping only even harmonics allows a shorter period.
- A pitch match and a spectral measurement are separate observations.
:::

## Exercises

:::exercise Lowest line {level=1 check="300"}
With harmonics 2–4 of 150 Hz present, give the lowest frequency in Hz.
:::solution
The first surviving index is 2, giving 300 Hz.
:::
:::

:::exercise The middle line {level=1 check="450"}
Find harmonic 3 of a 150 Hz base in Hz.
:::solution
Multiply 150 by three to get 450 Hz.
:::
:::

:::exercise Common factor {level=1 check="2"}
Find the greatest common divisor of indices 2 and 4.
:::solution
Both are divisible by 2 and no larger positive integer divides both.
:::
:::

:::exercise A short repeat {level=2 check="5"}
A 100 Hz grid contains only H2 and H4. Give the shortest period in ms.
:::solution
The repetition rate doubles to 200 Hz. A period takes 5 ms.
:::
:::

:::exercise Three components {level=2 check="120"}
Find the repetition rate in Hz of a mixture at 360, 480 and 600 Hz.
:::solution
These are indices 3, 4 and 5 on a 120 Hz grid. They share no larger divisor, so the rate is 120 Hz.
:::
:::

:::exercise Identify the claim {level=2}
A listener says a low tone is audible. Does this identify the lowest nonzero spectral line?
:::solution
No. The periodic relationship between higher components can support the judgement. A spectrum is needed to locate actual lines.
:::
:::

:::exercise One change, two effects {level=3}
Compare removing H1 from the sets 1, 2, 3 and 1, 2, 4. When is the shortest period altered?
:::hint
Check the indices after removal.
:::
:::solution
In the first set 2 and 3 remain coprime, preserving the period. In the second 2 and 4 share the factor two, so the shortest period halves.
:::
:::

:::exercise Only odd components {level=3}
A signal contains harmonics 3 and 5 of a 200 Hz base. What happens after half a base cycle?
:::hint
A half cycle reverses a sine’s sign.
:::
:::solution
Each component has advanced an odd number of half cycles, so the sum flips sign. A complete repetition requires the full 5 ms base cycle.
:::
:::

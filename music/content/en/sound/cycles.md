A tuning fork leaves a regular trace on a microphone recording. You can turn up the display until the peaks nearly fill the screen. You can even slide the trace sideways to put a peak at the left edge. Which measurement survives both changes?

## Choose a point you can find again

Look across the trace. Each high point is followed by a dip, then a rise back to the next high point. Start the clock at a crest and stop at the next crest. You can instead use two successive crossings of the middle line, provided both cross upwards. In both cases you return to the same part of the motion.

:::definition Period and frequency {#def-period}
The **period** $T$ is the shortest positive time after which a steady waveform repeats in full. Its **frequency** $f$ counts cycles per second. One hertz (Hz) means one cycle per second.
:::

:::theorem The clock conversion {#the-reciprocal}
For a periodic signal, $f=1/T$ when the period is in seconds. If the period is measured in milliseconds, $f=1000/T_{\rm ms}$ in hertz.
:::

:::proof
Each cycle occupies $T$ seconds. A stretch of $N$ cycles lasts $NT$ seconds, so the number of cycles divided by the time is $N/(NT)$. A second contains one thousand milliseconds, accounting for the other form.
:::

:::example A short trace
A sine wave reaches positive peaks at 1.2, 3.7 and 6.2 ms. What frequency do you measure?
:::solution
The first gap is 2.5 ms. The second confirms it. Divide 1000 by 2.5 to get 400 Hz. The offset of the first peak from the left edge plays no part.
:::
:::

:::quiz
A sine wave crosses zero going up, then crosses zero going down. What has elapsed?
- [ ] A full period
- [x] Half a period
- [ ] Two periods
:::solution
The downward crossing lies halfway through the cycle. The next upward crossing completes it.
:::
:::

## Phase, amplitude and pitch

:::definition Phase of a pure tone {#def-phase}
In $p(t)=A\sin(2\pi ft+\phi)$, $p$ is the change in air pressure at the microphone. The **amplitude** $A$ sets its largest departure from zero. The **initial phase** $\phi$ locates the cycle at time zero.
:::

:::widget cycles
hz: 440
phase: 0
caption: Set the frequency to 200 Hz. Two cycles should fit between 0 and 10 ms. Move the phase, then double the frequency. The two purple dots stay one period apart.
:::

The display follows pressure at a single place over time. An upward slope means pressure is increasing there. The curve does not show a parcel of air moving vertically. To picture a wavelength you would need a different graph, with position along the horizontal axis and time held still.

:::example A quarter turn
Where does a 250 Hz sine wave start when its phase is 90°?
:::solution
Sine at 90° equals one. The trace starts at its positive peak. A quarter of its 4 ms cycle later it crosses zero going down. Its next peak is at 4 ms.
:::
:::

:::example A familiar octave
An A at 220 Hz has a higher partner an octave above. Find both periods.
:::solution
An exact octave doubles frequency to 440 Hz. The periods are about 4.545 ms and 2.273 ms. Every other crest of the upper wave can align with a crest of the lower one if they begin together at a crest.
:::
:::

:::warning More than one peak per cycle
A complex tone may have two crests of different heights in a repeating pattern. Measuring the distance from the tall one to the short one can give the wrong period. Match the entire shape, including the smaller features.
:::

## Measure across several repeats

:::example Counting gaps
The first and eleventh matching peaks lie 25 ms apart. Does dividing by eleven give the period?
:::solution
Eleven marks enclose ten gaps. Use $25/10=2.5$ ms. An uncertainty of 0.2 ms in the total span contributes only 0.02 ms to the estimated period. This helps when finding an exact peak is difficult.
:::
:::

:::quiz
Which change doubles the frequency?
- [ ] Doubling the pressure amplitude
- [ ] Shifting a sine by 180°
- [x] Halving the period
:::solution
Both a gain change and a fixed time shift preserve the spacing of repeats.
:::
:::

:::history The A used as a reference
The standard [ISO 16](https://www.iso.org/standard/3601.html) gives 440 Hz for A4. This lets two players compare instruments against the same vibration rate, even when the instruments have very different tone colours.
:::

## Where this leads

Keep the frequency fixed in [[sound/levels]] and watch what a gain control actually changes. In [[timbre/pitch-cue]], the pitch you hear may survive removal of a component at that frequency.

:::summary
- Match the full shape and direction of motion when measuring a cycle.
- Frequency in hertz is the reciprocal of the period in seconds.
- Phase can move a crest without changing the period.
- A steady pure tone an octave higher has twice the frequency.
- Count intervals between marks and divide the total time by that count.
:::

## Exercises

:::exercise Time per cycle {level=1 check="5"}
Find the period in milliseconds of a 200 Hz tone.
:::solution
One second has 1000 ms. Each cycle takes $1000/200=5$ ms.
:::
:::

:::exercise From trace to frequency {level=1 check="250"}
A pattern repeats every 4 ms. Find its frequency in Hz.
:::solution
Four milliseconds is 0.004 s, whose reciprocal is 250 Hz.
:::
:::

:::exercise A higher A {level=1 check="880"}
What is the frequency in Hz one octave above 440 Hz?
:::solution
Multiply 440 by two to obtain 880 Hz.
:::
:::

:::exercise A snapshot {level=2 check="12"}
How many cycles of a 300 Hz tone fit into 40 ms?
:::solution
Convert to 0.04 seconds, then multiply by 300 cycles per second to get 12.
:::
:::

:::exercise Inverted trace {level=2}
A technician multiplies the signal by −1. Predict the effect on a sine wave’s peaks and period.
:::solution
Peaks become troughs. A shift of half a period gives the same result for a sine, and the gap between successive peaks is unchanged.
:::
:::

:::exercise Count the gaps {level=2 check="400"}
Nine matching peaks span 20 ms from first to last. Find the frequency in Hz.
:::solution
Eight cycles take 0.020 s. Divide 8 by 0.020 to get 400 Hz.
:::
:::

:::exercise A misleading crest {level=3}
A tall crest at 0 ms is followed by a small crest at 2 ms. The same pair recurs at 5 and 7 ms. What frequency fits the repeating pair, and why does 500 Hz fail?
:::hint
Track only the tall crests first.
:::
:::solution
Both features repeat after 5 ms, giving 200 Hz. A 500 Hz repetition would require another tall crest at 2 ms, contradicting the record.
:::
:::

:::exercise When the clock drifts {level=3}
Successive crests of a nearly sinusoidal signal occur at 0, 5, 9 and 12 ms. What evidence argues against reporting just one frequency?
:::hint
Measure each gap as well as the whole span.
:::
:::solution
The gaps shorten from 5 to 4 to 3 ms, implying rising local rates of 200, 250 and about 333 Hz. Three cycles in 12 ms give a useful average of 250 Hz, but the change would disappear from that report.
:::
:::

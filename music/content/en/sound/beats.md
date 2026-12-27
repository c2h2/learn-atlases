Two players sustain the same written A. Each sounds steady alone. Together they produce a slow “wah, wah” that speeds up when one player adjusts a tuning slide in the wrong direction. How can two constant sources create this pulse?

## One wave gains a cycle

:::definition Beats {#def-beating}
**Beats** are periodic rises and falls in the amplitude of a sum of nearby tones. The **beat frequency** counts the number of those rises per second.
:::

Start two oscillators together at 440 and 442 Hz. After one quarter of a second, the faster has completed half a cycle more. When one pressure is positive, the other is negative. After half a second the faster has gained one complete cycle and the two signals reinforce each other again.

:::theorem The difference rule {#the-difference}
Two distinct steady tones close in frequency have beat rate $b=\lvert f_2-f_1\rvert$ and peak spacing $1/b$.
:::

:::proof
The faster oscillator gains $b$ cycles per second. Reinforcement returns each time the relative phase advances one complete turn. One turn takes $1/b$ seconds. At equal frequencies the relative phase stays fixed and there is no beating.
:::

:::widget beats
hz: 440
gap: 2.0
caption: Set the gap to 2 Hz and count the gaps between adjacent peaks over two seconds. Repeat at 0.5 Hz. The audio runs for about four seconds, long enough to compare the rates.
:::

:::example From peaks to frequencies
Pressure maxima in the slow envelope occur 0.25 seconds apart. One source is at 220 Hz. What is the other?
:::solution
Four beats occur per second. Both 216 Hz and 224 Hz differ from the reference by 4 Hz. The beat count alone leaves the sign open.
:::
:::

:::quiz
Which pair gives the slowest nonzero beat rate?
- [x] 300 and 300.5 Hz
- [ ] 500 and 502 Hz
- [ ] 100 and 104 Hz
:::solution
Their separations are 0.5, 2 and 4 Hz. The smallest separation produces the longest time between peaks.
:::
:::

## Why every lobe counts

:::definition Envelope {#def-envelope}
The **amplitude envelope** traces the nonnegative size of the rapid vibration. For equal sine amplitudes $A$ and equal starting phases, it is $2A\lvert\cos(\pi bt)\rvert$.
:::

The sine addition identity gives the rapidly oscillating part a frequency halfway between the two inputs. A slower cosine multiplies it. When this multiplier turns negative it flips the rapid oscillation upside down. The magnitude rises again, so both positive and negative lobes of the multiplier give loud moments.

:::example A sign reversal
With a 2 Hz separation, compare the envelope at 0, 0.25 and 0.5 seconds.
:::solution
The cosine takes the values 1, 0 and −1. The magnitudes give $2A,0,2A$. The third moment is another peak even though the signed multiplier has reversed.
:::
:::

:::example A shallow dip
One sine has peak pressure 3 units and the other 2. What are the largest and smallest envelope values?
:::solution
When aligned, the contributions add to 5. At opposition, subtraction leaves 1. The rate stays unchanged because the relative phase still advances at the same speed.
:::
:::

:::warning A small loudspeaker can mislead
A phone may reproduce a low tone weakly. A listener may also hear roughness or two separate tones when the spacing grows. The mathematical envelope remains defined under those conditions even when counting its peaks by ear becomes difficult.
:::

## Find the direction by perturbing one tone

:::example A tuning test
A reference is 440 Hz. An unknown tone gives three beats per second. Raising the unknown by 1 Hz slows the beats to two per second. Which frequency did it start at?
:::solution
The starting candidates are 437 and 443 Hz. Raising 437 to 438 narrows the gap. Raising 443 to 444 widens it. The starting value was 437 Hz.
:::
:::

:::quiz
Two pure tones hold a fixed phase difference indefinitely. What follows?
- [ ] Both pressures vanish
- [x] Their frequencies agree
- [ ] They must be equally loud
:::solution
A fixed phase difference means neither gains cycles on the other. Their amplitudes can differ.
:::
:::

:::history Listening to upper components
Helmholtz used beating between components of complex sounds in his account of consonance. Tuning two instruments can involve matching upper components even when their lowest frequencies differ substantially.
:::

## Where this leads

The shared cycles of [[tuning/ratio]] explain how an octave or fifth can be checked by its upper components. [[timbre/partials]] shows how those components combine.

:::summary
- Beat rate equals the magnitude of a frequency difference.
- Peak spacing is the reciprocal of a nonzero beat rate.
- Unequal amplitudes leave a nonzero minimum.
- Moving one source slightly can resolve the direction of mistuning.
:::

## Exercises

:::exercise A close pair {level=1 check="3"}
What is the beat rate in Hz for 330 and 333 Hz?
:::solution
Subtract 330 from 333 to get 3 Hz.
:::
:::

:::exercise Slow beats {level=1 check="2"}
Find the peak spacing in seconds for a gap of 0.5 Hz.
:::solution
One cycle of relative phase takes $1/0.5=2$ seconds.
:::
:::

:::exercise Unison {level=1 check="0"}
What is the beat rate for two 440 Hz tones with unequal amplitudes?
:::solution
The gap is zero. Their sum is steady, so the beat rate is 0 Hz.
:::
:::

:::exercise Counting peaks {level=2 check="2"}
Seven successive envelope peaks span three seconds. Find the rate in Hz.
:::solution
The six gaps take three seconds. Six divided by three gives 2 Hz.
:::
:::

:::exercise Two answers {level=2}
A reference of 256 Hz produces five beats per second with a second tone. Name both candidates.
:::solution
Add and subtract five. The candidates are 261 and 251 Hz.
:::
:::

:::exercise Residual amplitude {level=2 check="4"}
Two sinusoids have peak amplitudes 7 and 3. What is the envelope minimum in these units?
:::solution
The strongest cancellation occurs in opposition. The remainder is $7-3=4$.
:::
:::

:::exercise An octave test {level=3}
The second harmonic of a 220 Hz tone is compared with a 441 Hz sine. Explain why a slow beat can occur.
:::hint
Double the lower frequency first.
:::
:::solution
That component lies at 440 Hz. Its 1 Hz separation from the sine gives one beat per second if it is audible. Two pure sines at 220 and 441 Hz alone lack this nearby pair.
:::
:::

:::exercise An ambiguous adjustment {level=3}
An unknown tone beats twice per second against 300 Hz. Raising it by 4 Hz leaves the same beat rate. Explain.
:::hint
Allow for crossing the reference.
:::
:::solution
It began at 298 Hz and ended at 302 Hz, crossing through unison. Both endpoints are 2 Hz away. A smaller adjustment would show the direction more directly.
:::
:::

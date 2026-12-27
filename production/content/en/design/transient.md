A synthetic impact begins with a distinct knock but ends as a soft pitched resonance. You would like a shorter knock while keeping the tail. Shortening the whole amplitude envelope removes the part you wanted to save. Give the pitch its own, faster envelope so the beginning can change independently of the sound’s overall duration.

## Separate a landing pitch from a falling component

:::definition Pitch excess {#def-excess}
Here the **landing frequency** $F$ is the value the oscillator approaches as time passes. The **pitch excess** is the difference between the current frequency and $F$, measured in hertz. Our impact begins at $3F$, so the initial excess is $2F$. Only the excess decays towards zero.
:::

:::definition Exponential time constant {#def-tau}
A **time constant** $\tau$ is the time in which an exponential decay falls to $e^{-1}$, about 36.8% of its previous value. During each further time constant it keeps the same fraction of what remains. Doubling the time constant makes the same fractional change take twice as long.
:::

The figure shows the first 600 ms. The blue trace starts at the full amplitude and the orange trace at the full pitch excess. Each is divided by its own starting value so both can share a vertical scale. If the orange line hugs the baseline, the oscillator is near the landing pitch. If the blue line hugs the baseline, little amplitude remains to hear.

:::example Read the opening
The landing pitch is 90 Hz. Find the initial pitch and the initial excess. What pitch remains after one pitch time constant?
:::solution
The opening is 270 Hz and the excess is 180 Hz. One time constant leaves about $180/e=66.22$ Hz of excess. Add the 90 Hz base to obtain about 156.22 Hz. Multiplying the entire 270 Hz by 0.368 would incorrectly decay the base too.
:::
:::

:::theorem Check when the impact settles {#the-settle}
With pitch time constant $P$ and amplitude time constant $A$, this model uses $f(t)=F(1+2e^{-t/P})$ and $a(t)=e^{-t/A}$. To come within a fraction $q$ of the landing frequency requires $t\ge P\ln(2/q)$ for $0<q<2$. Use the same time units throughout.
:::

:::proof
Subtract the base frequency and divide by it. The relative excess is $2e^{-t/P}$. Require this to be at most $q$. Dividing by two and taking the natural logarithm gives $-t/P\le\ln(q/2)$. Multiplying by the negative quantity $-P$ reverses the inequality.
:::

:::widget transient
title: Design a pitched impact
base: 90
drop: 45
body: 180
caption: Compare the default pitch and level at 100 ms. Double Pitch decay from 45 to 90 ms while leaving Level decay at 180 ms. Restore the pitch decay and shorten the level decay to 60 ms. Notice which reading changes each time.
:::

:::example The 100 ms checkpoint
With $F=90$ Hz, $P=45$ ms and $A=180$ ms, how much pitch motion and level remain at 100 ms?
:::solution
The pitch is $90(1+2e^{-100/45})\approx109.51$ Hz, about 19.51 Hz above its destination. The level is $e^{-100/180}\approx0.574$. More than half the initial amplitude remains while most of the pitch drop is complete.
:::
:::

:::example A usable pitched body
For the same patch, when is the pitch within 5% of its destination? What amplitude remains?
:::solution
Use $q=0.05$. The time is $45\ln40\approx166$ ms. The amplitude then is $e^{-166/180}\approx0.398$. At about 40% of initial amplitude the body can still contribute a clear pitched impression.
:::
:::

## Decide which control answers the brief

:::example Keep the opening, shorten the tail
Keep the pitch sweep fixed and reduce amplitude decay from 180 to 60 ms. What does this do at 100 ms?
:::solution
The oscillator still reads about 109.51 Hz. The amplitude is now $e^{-100/60}\approx0.189$. The relative pitch trajectory survives, but the later part of that trajectory may be hard to hear. Compare the setting in the actual mix.
:::
:::

:::intuition Build a pitched impact from an initial patch
Load one sine oscillator. Set its stable frequency first and disable vibrato. Use a separate short, positive pitch envelope and an amplitude envelope with a longer fall. Start with a sustained key so that release does not interrupt the test. Compare the first 100 ms with the later body. If the instrument routes pitch in semitones, tune the initial rise by ear and measure it. Save an impact with a clear pitch and one with a shorter, less tonal body.
:::

:::quiz
Which change brings pitch closer to the same destination by 100 ms while preserving the amplitude reading?
- [x] Shorten pitch decay
- [ ] Shorten level decay
- [ ] Raise the final pitch
:::solution
A smaller pitch time constant removes the excess sooner and leaves the independent level envelope unchanged.
:::
:::

:::warning Hertz and semitone envelopes differ
The model decays a frequency difference in hertz. A synthesizer applying the same exponential curve to a semitone offset gives a different path between endpoints. The listening test uses a short edge ramp and stops after 1.5 seconds. The ideal exponential itself never quite reaches zero.
:::

:::history Independent contours
The [Live instrument reference](https://www.ableton.com/en/live-manual/12/live-instrument-reference/) describes dedicated pitch envelopes in instruments such as Operator. Compare the scale and timing of that envelope with the level controls of one oscillator.
:::

## Where this leads

Add a separate attack texture in [[design/noise]] or map several controls to one gesture in [[design/macro]].

:::summary
- The initial frequency is the base plus a decaying excess.
- A time constant describes a fractional drop.
- Pitch settling and level decay can be independent.
- Judge the remaining level when the desired pitch arrives.
:::

## Exercises

:::exercise Opening pitch {level=1 check="300"}
For a 100 Hz base, find the initial frequency in Hz.
:::solution
Three times 100 is 300 Hz.
:::
:::

:::exercise Excess {level=1 check="160"}
Find initial excess in Hz for an 80 Hz base.
:::solution
Twice 80 gives 160 Hz.
:::
:::

:::exercise Initial level {level=1 check="1"}
Enter the model amplitude at time zero.
:::solution
An exponential at zero is one.
:::
:::

:::exercise Which falls faster? {level=2}
Pitch decay is 30 ms and amplitude decay 150 ms. Which normalised curve is lower at 100 ms?
:::solution
The pitch excess has passed through more time constants, so it is lower.
:::
:::

:::exercise After two constants {level=2}
Estimate the remaining amplitude after two amplitude time constants.
:::solution
The fraction is $e^{-2}\approx0.135$, or 13.5%.
:::
:::

:::exercise Find the base {level=2 check="120"}
The initial pitch is 360 Hz. Find landing pitch in Hz.
:::solution
Divide by three for 120 Hz.
:::
:::

:::exercise A fast destination {level=3}
Reach within 5% of landing pitch by 100 ms. Find the largest pitch time constant and choose a permitted slider value.
:::hint
Use the settling inequality with $q=0.05$.
:::
:::solution
Require $P\ln40\le100$, so $P\le27.11$ ms approximately. Choose 25 ms on the 5 ms grid.
:::
:::

:::exercise Half amplitude {level=3}
The amplitude should halve after 100 ms. Find the ideal time constant and a nearby setting.
:::hint
Set the amplitude equation equal to one half.
:::
:::solution
Solve $e^{-100/A}=0.5$ for $A=100/\ln2\approx144.27$ ms. The nearest available 5 ms setting is 145 ms.
:::
:::

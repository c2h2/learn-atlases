The patch should begin with a steady, unmistakable pitch. Only after that first moment should the pitch begin to move. Turning up a vibrato control gives the movement you want, but it also unsettles every short note. Separate three choices before editing the patch again. How fast should the pitch move, how far should it go and when should the motion begin?

## Use a slow oscillator as a control

:::definition Low-frequency oscillator {#def-lfo}
A **low-frequency oscillator** or LFO provides a repeating control signal. Its **rate** $r$ specifies cycles per second. An LFO can drive pitch, amplitude, filter cutoff or another destination. Here it drives pitch alone, producing **vibrato**. A similar level change would give tremolo.
:::

:::definition Depth and start delay {#def-depth}
The **depth** $D$ measures the maximum pitch displacement on either side of the reference in cents. The full bottom-to-top excursion is $2D$. The **start delay** $d$ keeps the pitch at the reference for a chosen time after the note begins. In this model modulation then starts at its centre moving upwards.
:::

The figure shows two seconds of a single sustained 330 Hz source. The vertical line marks the start of modulation. The height of the trace represents pitch displacement in cents, so equal upward and downward distances represent equal musical intervals. Changing rate alters the horizontal spacing between peaks. Changing depth alters their height.

:::example Count a cycle
A 5 Hz LFO begins 250 ms after the note starts. When does it complete its first cycle? When does the first upper peak occur?
:::solution
One cycle lasts $1000/5=200$ ms. The first cycle ends at 450 ms. A sine that starts at the centre rising reaches its first maximum after one quarter of a cycle, so the peak comes at 300 ms.
:::
:::

:::theorem A pitch range in cents {#the-range}
For reference frequency $F$ and depth $D$, the extreme frequencies are $F2^{-D/1200}$ and $F2^{D/1200}$. After the delay, a sinusoidal LFO gives displacement $c(t)=D\sin(2\pi r(t-d))$ with time in seconds. The instantaneous frequency is $F2^{c(t)/1200}$.
:::

:::proof
A sine ranges from −1 to +1. Multiplying by depth produces displacements from $-D$ to $D$. Dividing cents by 1200 converts displacement to octaves. Frequency scales by two for each octave. The two frequency multipliers are reciprocals, so their product is one.
:::

:::widget lfo
title: Separate vibrato speed from depth
rate: 5
depth: 25
delay: 250
caption: Compare the initial 5 Hz, 25-cent setting. Double the rate and inspect the frequency limits. Restore 5 Hz, double the depth and inspect the period. Use Vibrato to hear the unmodulated beginning, then extend Start delay to 700 ms.
:::

:::example How wide is 25 cents?
At 330 Hz and a depth of 25 cents, find the lowest and highest frequencies and the musical span.
:::solution
The bounds are about 325.27 and 334.80 Hz. The shifts in hertz are slightly unequal, while the pitch excursions are exactly 25 cents each way. The total interval is 50 cents, half an equal-tempered semitone.
:::
:::

## Fit the movement to the gate

:::example Leave the short notes still
A short note sounds for 180 ms and a long one for 900 ms. Delay vibrato by 300 ms at 5 Hz. How much motion does each contain?
:::solution
The short note ends before modulation begins. The long one has 600 ms left, enough for three complete cycles at 200 ms each. If the patch continues pitch modulation during release, include that audible time in the estimate.
:::
:::

:::example Match a measured gesture
A reference gesture you recorded yourself rises to four upper peaks over 750 ms from its first upper peak to its fourth. Find a matching LFO rate.
:::solution
Four peaks contain three peak-to-peak intervals. Divide three by 0.75 seconds to obtain 4 Hz. Set the depth from the pitch excursion separately. Counting four complete cycles would overstate the rate.
:::
:::

:::intuition Build a delayed entry
Choose a plain sustained instrument. Route a sine LFO to oscillator pitch and disable any wheel assignment already adding vibrato. Start with zero depth. Set a delay beyond the shortest intended sound, choose a moderate rate and increase depth in small steps. Test separate short and held notes at the same pitch. If vibrato starts at different points in its cycle each time, compare a free-running LFO with a key-retriggered one. Save the mode with the patch.
:::

:::quiz
A vibrato is wide enough but feels too fast. Which first change keeps its extreme frequencies fixed?
- [ ] Reduce depth
- [x] Reduce rate
- [ ] Raise the reference pitch
:::solution
The depth and reference set the extremes. Rate controls how frequently they recur.
:::
:::

:::warning Delay and fade-in are separate
This lab waits and then applies full modulation depth starting from the centre. Some instruments gradually introduce depth instead, and some synchronise the LFO period to tempo. Check the units and retrigger setting. A zero depth leaves the note steady even when the LFO is running.
:::

:::history Pitch as a changing control
The [Max synthesis tutorial on vibrato](https://docs.cycling74.com/legacy/max8/tutorials/06_synthesischapter04) explores depth in hertz. Compare that convention with cents. A 5 Hz rise from 100 Hz gives a frequency ratio of 1.05. At 200 Hz, the same rise gives 1.025. To preserve the pitch interval when you double the reference, double the depth in hertz or keep the same depth in cents.
:::

## Where this leads

Move from slow pitch gestures to audio-rate modulation in [[design/fm]] or shape a single fast pitch fall in [[design/transient]].

:::summary
- Rate sets cycles per second.
- Depth sets the single-sided excursion in cents.
- Delay keeps an initial portion steady.
- Check the LFO’s starting phase and retrigger policy.
:::

## Exercises

:::exercise Period {level=1 check="250"}
Find the period in ms at 4 Hz.
:::solution
Divide 1000 by four for 250 ms.
:::
:::

:::exercise Total range {level=1 check="60"}
A depth of 30 cents spans how many cents from bottom to top?
:::solution
Double 30 for 60 cents.
:::
:::

:::exercise No depth {level=1 check="330"}
At depth zero find maximum frequency in Hz for the lab source.
:::solution
The pitch stays at 330 Hz.
:::
:::

:::exercise Cycles heard {level=2 check="3"}
A sound lasts one second with 400 ms delay at 5 Hz. Find complete cycles.
:::solution
The remaining 0.6 seconds contains three cycles.
:::
:::

:::exercise First peak {level=2 check="150"}
At 5 Hz with 100 ms delay, find first upper peak time in ms.
:::solution
Add one quarter of 200 ms to 100 for 150 ms.
:::
:::

:::exercise Constant range {level=2}
What changes if rate doubles but depth stays fixed?
:::solution
The period halves. The pitch range is unchanged.
:::
:::

:::exercise Fit two cycles {level=3}
A sustained sound lasts 900 ms and should include exactly two full cycles at 4 Hz after a still beginning. Choose a delay.
:::hint
Subtract the moving time from the total duration.
:::
:::solution
Two cycles require 500 ms. Reserve the remaining 400 ms for the initial delay.
:::
:::

:::exercise A pitch centre {level=3}
Why does the geometric mean of the minimum and maximum frequencies equal 330 Hz for every depth?
:::hint
Write both frequency bounds using powers of two.
:::
:::solution
Multiplying the two frequencies cancels their reciprocal ratios, leaving $330^2$. Taking the positive square root returns 330 Hz.
:::
:::

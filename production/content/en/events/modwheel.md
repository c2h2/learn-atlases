The first few millimetres of a wheel take a sound from muffled to bright. Past the halfway point almost nothing seems to happen. The controller may be transmitting all its values correctly. Check how those values are distributed across the filter’s range. A sweep with equal changes in hertz can devote very little physical travel to the low frequencies you want to control most carefully.

## Separate the message from the destination

:::definition Control Change message {#def-cc}
A MIDI 1.0 **Control Change** message identifies a channel, a controller number and a value. Controller 1 is conventionally the modulation wheel. This lab uses its seven-bit value $c$ from 0 through 127. A patch can route that gesture to a filter, an oscillator or several parameters at once.
:::

:::definition Octave span {#def-span}
An **octave** in a frequency control represents a doubling. A range of $n$ octaves from a lower cutoff $L$ ends at $H=L2^n$. The **cutoff** here is a reference frequency in a low-pass filter, above which higher components become progressively weaker.
:::

:::example Choose endpoints
A patch needs to cover 200 Hz to 3200 Hz. How many octaves must the wheel span?
:::solution
Successive doublings give 400, 800, 1600 and 3200 Hz. Four doublings mean four octaves. The ratio of the endpoints is sixteen, despite a numerical difference of 3000 Hz.
:::
:::

:::theorem Equal travel for equal frequency ratios {#the-exponential}
With normalised position $u=c/127$, the exponential mapping gives $F=L2^{nu}$. A linear mapping between the same endpoints would give $F_{\mathrm{lin}}=L+(H-L)u$.
:::

:::proof
Moving through fraction $u$ of the whole wheel covers $nu$ octaves. Each octave doubles the starting value. A further movement by $d$ multiplies the current frequency by $2^{nd}$ regardless of where the movement starts. In the linear case the same motion adds a fixed number of hertz.
:::

:::example The ideal midpoint
For four octaves from 200 Hz, compare the two mappings at exactly half travel.
:::solution
Two octaves above 200 Hz is 800 Hz. The arithmetic midpoint between 200 and 3200 is 1700 Hz. The exponential midpoint is the geometric mean of the endpoints because it divides their ratio equally.
:::
:::

:::widget modwheel
title: Map a continuous controller
cc: 64
low: 200
span: 4
caption: Compare at CC 1 value 64, 200 Hz and four octaves. Move to 63 and inspect both readings. Try the endpoints. The solid curve drives the listening test, while the dashed line shows the linear alternative.
:::

:::example Why 64 misses the midpoint
The experiment reads about 808.78 Hz at 64. Why is this slightly above 800 Hz?
:::solution
There are 128 possible values but 127 intervals between the endpoints. Halfway would be 63.5. Substituting $64/127$ gives just over two octaves, while $63/127$ falls just below. A controller with this resolution must choose a side.
:::
:::

## Make the useful range reachable

:::example Reserve travel for a narrow band
Most useful changes happen from 400 to 1600 Hz. How can you devote the whole wheel to them? What changes in the step size?
:::solution
Choose a 400 Hz minimum and a two-octave span. One controller increment moves $2/127$ octave. The original increment was $4/127$ octave. That doubles the number of available increments per octave, at the cost of access outside the new range.
:::
:::

A wheel may also leave a stored value between notes. Place an explicit value before the first test note so that every pass begins with the same cutoff. Start playback earlier than that event. If a different brightness appears when you jump into the middle, inspect how the workstation restores earlier controller messages and whether the instrument recalls a conflicting value when its patch loads.

:::intuition Map and inspect one wheel
Start a sustained patch with a harmonically rich source. Disable any existing wheel assignments, especially vibrato. Assign CC 1 to the low-pass cutoff and set both bounds. Draw slow controller data under one held note. Inspect the displayed cutoff at the two ends and around the middle. If the sweep feels coarse, first narrow the range. Then test parameter smoothing and check that a quick gesture still lands in time. Save the assignment with the patch.
:::

:::quiz
What does equal wheel travel preserve in the exponential mapping?
- [ ] The added number of hertz
- [x] The frequency ratio
- [ ] The level of every partial
:::solution
A fixed change of octave position gives a fixed frequency multiplier.
:::
:::

:::warning The demonstration holds the wheel still
Each press plays one short sound at the selected cutoff. Sixteen harmonics of a 220 Hz source pass through an illustrative two-stage response. At high cutoff there may be little energy left to uncover. A real filter can add resonance and smooth or lag behind controller data.
:::

:::history Shared controller numbers
The [MIDI 1.0 controller table](https://midi.org/midi-1-0-control-change-messages) assigns numbers to many performance controls. Reading the transmitted number is a useful check when a wheel changes a different parameter after a patch swap.
:::

## Where this leads

Compare this one-way sweep with a centred wheel in [[events/bend]]. Explore the filter itself in [[synth/lowpass]].

:::summary
- The controller number and the transmitted value are separate fields.
- An octave doubles frequency.
- The exponential midpoint splits a ratio equally.
- Narrowing the range improves resolution within it.
:::

## Exercises

:::exercise Controller identity {level=1 check="1"}
Which CC number is used for the modulation wheel here?
:::solution
The lab uses CC 1.
:::
:::

:::exercise Interval count {level=1 check="127"}
How many increments take the controller from 0 to 127?
:::solution
Subtract the endpoints to obtain 127 increments.
:::
:::

:::exercise One octave {level=1 check="600"}
Find the upper cutoff in Hz one octave above 300 Hz.
:::solution
Double the input to get 600 Hz.
:::
:::

:::exercise Three octaves {level=2 check="2400"}
Find the highest cutoff in Hz from 300 Hz across three octaves.
:::solution
Multiply 300 by eight for 2400 Hz.
:::
:::

:::exercise Middle ratio {level=2 check="1000"}
An ideal continuous wheel spans 250 to 4000 Hz exponentially. Find the midpoint in Hz.
:::solution
The span is four octaves. Two doublings take 250 to 1000 Hz.
:::
:::

:::exercise Middle difference {level=2 check="2125"}
Find the linear midpoint in Hz for the same limits.
:::solution
Average 250 and 4000 for 2125 Hz.
:::
:::

:::exercise Two equal moves {level=3}
An ideal four-octave wheel moves from one quarter to halfway, then to three quarters. Compare the two changes in ratios and hertz starting from a 200 Hz minimum.
:::hint
Each quarter of travel spans one octave.
:::
:::solution
The positions are 400, 800 and 1600 Hz. Both moves double the frequency. The increases are 400 and 800 Hz respectively.
:::
:::

:::exercise Separate two assignments {level=3}
Moving the wheel makes the sound brighter and unstable in pitch. Design a test that identifies the pitch mapping.
:::hint
Keep the incoming gesture identical across trials.
:::
:::solution
Hold the cutoff fixed and inspect wheel routes to pitch or vibrato depth. Disable those routes individually while repeating the same stored CC data, then restore the filter assignment alone.
:::
:::

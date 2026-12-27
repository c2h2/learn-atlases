You double a synthesizer voice and spread the copies across the stereo field. The image still sounds like one narrow tone. Add a little detuning and the space opens up, but a slow level wobble appears when you listen in mono. Treat voice count, pitch spread and pan position as three separate design choices. Each changes a different part of the result.

## Distribute voices around a reference

:::definition Unison voice stack {#def-unison}
A **unison stack** uses multiple oscillator voices for a single played key. Each can have its own tuning, position or phase. The lab uses identical sine sources starting together around 220 Hz. An odd number of voices includes a centre voice. An even number places the closest pair on either side of centre when detune is positive.
:::

:::definition Detune span and pan width {#def-width}
The **detune amount** $S$ gives the cent displacement of either outer voice from centre. The **pan width** $W$ sets the outer pan positions as a fraction of full left or right. Both are single-sided quantities. At ±10 cents the total pitch interval is 20 cents.
:::

Read each dot horizontally for pan and vertically for frequency relative to the reference. The leftmost voice is also the lowest in this model. Other instruments may randomise or independently assign pitch and position. When all controls collapse the voices onto the same point, the dots can cover one another. Check the count slider before interpreting the picture.

:::theorem An even distribution in cents {#the-spread}
With $N>1$ voices, assign voice $j$ the position $u_j=2j/(N-1)-1$ for $j=0,\ldots,N-1$. Its frequency is $220\cdot2^{u_j S/1200}$ Hz and its pan is $u_jW$. A single voice stays centred at 220 Hz.
:::

:::proof
There are $N-1$ gaps between the first and the last voice. The signed position scale runs from −1 to one, a span of two. Dividing two by the gap count and advancing by that increment produces equal steps in cents and pan. Equal cent steps correspond to equal frequency ratios.
:::

:::example Three voices
At the default ±10 cents and 75% width, find the frequencies and pans of all three voices.
:::solution
The positions are −1, zero and one. Frequencies are about 218.73, 220 and 221.27 Hz. The voices sit 75% left, centre and 75% right. The frequency span is about 2.54 Hz.
:::
:::

:::widget stack
title: Spread a unison patch
count: 3
spread: 10
width: 75
caption: Compare the default patch. Raise Voices to five without changing spread or width. Now set detune to zero. At low volume compare Stereo and Mono. Restore detune and reduce width to zero. Watch which dimension of the dot pattern collapses in each test.
:::

:::example Five voices inside the same span
Keep ±10 cents and 75% width but use five voices. How far apart are adjacent voices?
:::solution
Four gaps divide 20 cents, giving five cents per gap. The pan span runs across 150 percentage points, so neighbouring voices are 37.5 points apart. The outer pitches have stayed fixed while additional voices fill the space between them.
:::
:::

## Check both the level and the image

:::example Room for simultaneous peaks
The lab multiplies each voice by $1/N$ before panning. What does that mean for three and five voices?
:::solution
One third gives about −9.54 dB per voice. One fifth gives −13.98 dB. Even if all waveforms reach a positive peak together, the weighted sum before panning cannot exceed one. The perceived level can still vary with tuning and phase.
:::
:::

:::example Two identical sides
Two identical, exactly tuned and phase-aligned voices are panned fully left and right. Why might the result sound centred?
:::solution
Each speaker receives the same waveform at the same level. There is no difference between channels to signal width. The mono arithmetic mean reproduces that same waveform. Independent detuning or phase behaviour can change the relationship over time.
:::
:::

:::intuition Test a width budget
Save a centred one-voice patch. Add voices with detune initially at zero. Choose a pan spread, then introduce small pitch offsets until the sound feels active. Compare against the centred version after matching approximate listening level. Test on mono playback through at least one slow beat cycle and in a register an octave higher. If the centre becomes unreliable, try an odd voice count with a stable centre, reduce spread and check the result with other parts playing.
:::

:::quiz
Five voices become seven at a fixed nonzero spread. Which value gets smaller?
- [ ] Total pitch span
- [x] Adjacent spacing in cents
- [ ] The reference frequency
:::solution
The same total interval is divided into more gaps.
:::
:::

:::warning A controlled unison model
The experiment uses equal-power panning and folds stereo to the arithmetic mean of left and right. Real synthesizers may rotate phases, apply a nonlinear spread curve or use another gain compensation rule. A two-second test can miss the full cycle of a very small frequency difference.
:::

:::history Several voices for one key
The [Live instrument reference](https://www.ableton.com/en/live-manual/12/live-instrument-reference/) describes unison controls on several synthesizers. Compare the number of voices, the detune distribution and the stereo control before copying one patch’s values into another.
:::

## Where this leads

Investigate the pan curve in [[console/pan]] and the mono check in [[console/mono]].

:::summary
- One key can start several voices.
- Voice count and total spread are independent controls.
- Different pan positions alone may still produce identical channels.
- Check beating and level after folding to mono.
:::

## Exercises

:::exercise Cent span {level=1 check="20"}
Find total cents at ±10 cents.
:::solution
The two halves add to 20.
:::
:::

:::exercise Gaps {level=1 check="4"}
Five voices span how many gaps?
:::solution
Five minus one gives four.
:::
:::

:::exercise Single voice {level=1 check="220"}
Find the frequency in Hz when count is one.
:::solution
The single voice stays at 220 Hz.
:::
:::

:::exercise Spacing {level=2 check="6"}
Five voices span ±12 cents. Find the spacing in cents.
:::solution
Divide 24 by four to get six cents.
:::
:::

:::exercise Scale {level=2 check="0.25"}
Find the per-voice amplitude multiplier for four voices.
:::solution
One quarter is 0.25.
:::
:::

:::exercise Even count {level=2}
Does a four-voice stack at ±12 cents include an exactly centred pitch?
:::solution
No. The four offsets are −12, −4, +4 and +12 cents.
:::
:::

:::exercise Reverse a specification {level=3}
You want five voices at three-cent intervals with the outer voices panned 60% to each side. Choose spread and list pans.
:::hint
Convert adjacent gaps to full span before halving.
:::
:::solution
Four gaps span twelve cents, so choose ±6 cents. Equal pans are −60%, −30%, 0%, +30% and +60%.
:::
:::

:::exercise One slow cycle {level=3}
Two voices differ by 0.25 Hz. Why could a two-second mono check mislead you? Suggest a better test.
:::hint
Take the reciprocal of the frequency difference.
:::
:::solution
One beat cycle lasts four seconds. Two seconds covers only half. Use a longer sustained render in mono and inspect several full cycles at matched level.
:::
:::

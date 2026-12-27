A note can arrive like a tap or emerge gradually from silence. In both cases a frequency meter may settle at 330 Hz. Cover the first fraction of a second and one of the strongest clues to how the sound began disappears. We can isolate this clue by multiplying one steady tone by a changing amplitude.

## Two time scales

:::definition Carrier {#def-carrier}
The **carrier** in this model is a fixed-frequency sine wave $\sin(2\pi f t)$. At 330 Hz a single carrier cycle lasts just over 3 ms.
:::

:::definition Amplitude envelope {#def-contour}
An **amplitude envelope** $a(t)$ sets the time course of the sound’s strength by multiplying the carrier. The signal is $x(t)=a(t)\sin(2\pi f t)$. The envelope in this lab is nonnegative.
:::

In the drawing the **attack** rises from zero to a peak. The level then stays at that peak until a key release at one second. The **release** stage takes the level back to zero. A more elaborate envelope can include a decay from the initial peak to a lower sustain level before the key is released.

:::widget envelope
attack: 50
release: 350
caption: Hold release at 350 ms and compare attacks of 10 and 600 ms. Each time the red line marks the same key-up time. Next fix the attack and compare short and long releases.
:::

:::example Count the carrier cycles
How many cycles of the 330 Hz tone fit in a 100 ms attack?
:::solution
A tenth of a second contains $330\times0.1=33$ cycles. The broad rising line in the display summarises many rapid oscillations.
:::
:::

:::quiz
Which control changes the duration of the sound after the key lifts?
- [ ] Attack
- [x] Release
- [ ] Carrier phase
:::solution
The release interval starts at the fixed one-second mark. The attack takes place before it.
:::
:::

## Work with event times

:::theorem Time budget for a held note {#the-timeline}
For a key held for $K$ seconds, attack duration $A\le K$ and release duration $R$, this model has a flat interval $K-A$ and total duration $K+R$.
:::

:::proof
The attack uses the beginning of the key-down interval. The remaining time before key-up is $K-A$. The release occurs after key-up, so the total is $A+(K-A)+R$.
:::

:::example A longer rise
Set attack to 400 ms and release to 250 ms. Find the flat interval and total duration.
:::solution
The key lifts at 1000 ms. Subtract 400 to get a 600 ms hold at peak. Add the 250 ms release after key-up to get a total of 1250 ms.
:::
:::

:::example Halfway up
On a linear attack lasting 200 ms, what fraction of the peak amplitude is reached at 50 ms?
:::solution
A linear ramp scales directly with elapsed time, so $50/200=1/4$. The local mean square over a few carrier cycles near that point is roughly one sixteenth of the peak-level value.
:::
:::

:::warning A straight line can sound uneven
A linear amplitude ramp does not give equal changes in decibels per second. Rising from 0.1 to 0.2 doubles amplitude. Rising from 0.8 to 0.9 makes the same arithmetic step and a much smaller ratio.
:::

## One envelope or many?

:::example A changing colour
A plucked string has a strong high partial at the start. After half a second that partial has faded while the lowest one remains. Can one common multiplier reproduce this?
:::solution
A common multiplier applied to a fixed mixture preserves all nonzero amplitude ratios. The observed ratio changed. Give different partials different envelopes or use a time-varying filter.
:::
:::

:::quiz
Which change leaves the carrier frequency fixed?
- [ ] Doubling the number of sine cycles per second
- [ ] Halving the sine period
- [x] Lengthening the release
:::solution
Release time controls how the carrier fades, while its cycle rate stays at 330 Hz in this lab.
:::
:::

:::history Listening to tone colour
John Grey’s [1977 study](https://pubmed.ncbi.nlm.nih.gov/560400/) compared listeners’ judgements of instrumental timbre in a space with several dimensions. The attack experiment isolates one aspect of that much richer difference.
:::

## Where this leads

Follow the source of a string tone in [[instruments/string]]. For sound that continues after a source stops because of room reflections, see [[rooms/decay]].

:::summary
- An envelope multiplies the rapidly oscillating carrier.
- A longer attack here shortens the steady interval.
- Release extends beyond the key-up time.
- Independent partial envelopes allow tone colour to evolve.
:::

## Exercises

:::exercise Hold time {level=1 check="950"}
A 50 ms attack begins a 1000 ms key press. Find the flat duration in ms.
:::solution
Subtract the attack to obtain 950 ms.
:::
:::

:::exercise Total time {level=1 check="1350"}
A 1000 ms key press has a 350 ms release. How many ms does the complete sound occupy?
:::solution
The release follows the key press, giving 1350 ms.
:::
:::

:::exercise Cycle count {level=1 check="100"}
How many cycles fit into 0.5 s at 200 Hz?
:::solution
Multiply 200 by 0.5 to obtain 100 cycles.
:::
:::

:::exercise Release fraction {level=2 check="0.6"}
Level falls linearly from 1 to zero over 500 ms. What amplitude remains 200 ms into release?
:::solution
The loss is $200/500=0.4$. Subtract from one to get 0.6.
:::
:::

:::exercise Local power ratio {level=2 check="4"}
One sustained sine has twice another’s amplitude at the same frequency and load. What is their power ratio?
:::solution
Square the amplitude ratio to obtain four.
:::
:::

:::exercise Key-up fixed {level=2}
What changes when attack goes from 100 to 500 ms at fixed release in this lab?
:::solution
The peak is reached 400 ms later and the flat time falls by 400 ms. The end time stays fixed.
:::
:::

:::exercise An early release {level=3}
Suppose a key is lifted before its programmed ramp reaches the peak. Why does the timing formula need a new rule?
:::hint
Check whether the attack still fits inside the press.
:::
:::solution
It would predict a negative hold time. One sensible rule is to end the ramp at the current amplitude and begin release there. Another instrument may finish its attack independently of key-up.
:::
:::

:::exercise A shared envelope {level=3}
Two partials have initial weights 1 and 0.4. At a later nonzero level the second is half the first. Can common gain explain this?
:::hint
Form the ratio before and after multiplication.
:::
:::solution
No. Any common factor cancels in the ratio, which would stay 0.4. A ratio of 0.5 requires relative change between partials.
:::
:::

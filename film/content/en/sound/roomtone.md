Cut a pause out of a workshop interview. The two words now meet neatly, but for an instant the room seems to vanish between them. An editor patches the gap with another stretch of the same room, then hears the background swell halfway through the join. Two operations that look tidy on a timeline can produce opposite errors in the soundtrack.

Use an interview or quiet prop recording of your own for this workshop. The same decisions apply to a hypothetical stretch of harbour ambience crossing the detail shot in *The Last Lamp*. Keep the sound proposal on a separate timeline.

## Listen past the words

:::definition Room tone {#def-bed}
**Room tone** is the background captured from a chosen microphone position while the foreground performance pauses. It might include a fan, the low rumble of a distant road and the acoustic colour of the room. Record a clean stretch with the same gain and occupants. A track of digital zeros removes all of those clues.
:::

:::definition Correlation at the join {#def-correlation}
**Correlation** measures how the two waveforms vary together over the overlap. After removing any mean and matching average power, identical aligned copies have correlation one. Independent noise recordings tend toward zero over a sufficiently long window. Two stretches of the same room can share a spectrum while having quite different sample values.
:::

:::example Find usable handles
A 300 ms gap needs 80 ms of overlap with the surviving sound at each edge. How long a clean patch should you mark?
:::solution
Mark at least $300+80+80=460$ ms. Check the whole selection for breaths and chair movements. The middle 300 ms fills the gap while the two ends share time with the existing material.
:::
:::

## Predict the level through the overlap

:::theorem Power of a two-source fade {#the-overlap}
For zero-mean inputs with unit average power, gains $a,b$ and correlation $\rho$, relative output power is $P=a^2+b^2+2\rho ab$. Convert a power ratio to decibels with $10\log_{10}P$.
:::

:::proof
Square the mixed sample $ax+by$ and average over the window. The two squared inputs each average to one. The average of the product $xy$ equals the correlation under this normalisation. A cross term remains whenever the waveforms have a nonzero correlation.
:::

For fractional fade position $u$, linear gains are $1-u$ and $u$. The equal-power preset uses $\cos(\pi u/2)$ and $\sin(\pi u/2)$. Their squares add to one at every position. That guarantees constant average power for uncorrelated inputs of equal power under this local model.

:::widget roomtone
title: Cutting a bed of room tone
mix: 50
corr: 0
caption: Set Fade position to 50% and Correlation to zero. Predict which curve sits at one. Raise Correlation to one while holding the midpoint. Now the blue curve should be flat and the orange curve should reach twice the reference power. Compare the endpoints as well.
:::

:::example Two independent beds
Why can a straight fade between equal background levels dip in the middle?
:::solution
At halfway both gains are 0.5. With zero correlation their powers add to $0.25+0.25=0.5$, about −3.01 dB. Equal-power gains of approximately 0.707 each give a combined power of one.
:::
:::

:::example The duplicate swells
A patch accidentally duplicates the exact same samples on the other track. What happens at the equal-power midpoint?
:::solution
The gains add coherently to $\sqrt{2}$. Power becomes two, about +3.01 dB. A linear crossfade between those aligned copies preserves the original amplitude because its gains sum to one.
:::
:::

## Make an invisible repair

When the room has a regular pulse, audition the overlap at several source positions. An air conditioner may contribute a steady low tone whose phase changes between takes. A small change in which part of the patch lands under the cut can change the bass even when both endpoint meters agree.

:::example An intermittent fan
A crossfade measures smoothly yet the listener hears the room change. What should you inspect?
:::solution
Listen to the patch alone. The fan may have stopped or changed speed. Compare the low frequencies, microphone orientation and any distinct outdoor events. Choose material from the same operating state before changing the fade length.
:::
:::

:::intuition Run a blind edit review
Keep the foreground fixed. Make a straight cut, a linear overlap and an equal-power overlap with identical handles. Ask a listener to mark the moment the room changes without seeing the timeline. Repeat with a different clean patch and shuffle the order. Listen in context to the consonant or prop attack on either side. Save a note on which decision hid the seam and which one dulled a wanted attack.
:::

:::quiz
At the midpoint, which pair favours a linear fade for steady power?
- [ ] Independent noise of equal power
- [x] Perfectly aligned identical copies
- [ ] An unknown pair with one silent track
:::solution
With aligned copies the amplitudes add directly. Linear gains sum to one.
:::
:::

:::warning The diagram assumes matching power
The display covers correlations from zero to one. Real delayed copies may cancel at some frequencies, and unequal input levels alter the calculation. Constant average power cannot guarantee constant perceived loudness or a smooth change of space.
:::

:::history Fades chosen for the material
A [2016 DAFx paper on signal-matched crossfading](https://www.dafx.de/paper-archive/2016/dafxpapers/16-DAFx-16_paper_07-PN.pdf) studies how correlation can guide the choice of fade. The two curves here expose the limiting cases behind that question.
:::

## Where this leads

Add individual actions above this continuous bed in [[sound/foley]].

:::summary
- Keep room perspective consistent across the cut.
- Allow enough material for overlaps at both ends.
- Correlation determines whether the cross term contributes.
- Listen for changes of colour as well as level.
:::

## Exercises

:::exercise Patch duration {level=1 check="600"}
A 400 ms gap needs 100 ms overlap on each side. Find the patch length in ms.
:::solution
Add the two overlaps for 600 ms total.
:::
:::

:::exercise Outgoing gain {level=1 check="1/4"}
At 75% progress, what is the outgoing linear gain?
:::solution
One minus 0.75 equals 0.25.
:::
:::

:::exercise Aligned copies {level=1 check="1"}
What correlation describes identical aligned nonconstant signals?
:::solution
They vary together exactly, giving one.
:::
:::

:::exercise Quarter fade {level=2 check="5/8"}
Find linear-fade power at 25% when correlation is zero.
:::solution
Square and add 0.75 and 0.25 for 0.625.
:::
:::

:::exercise Partial correlation {level=2 check="3/4"}
At correlation 0.5, find linear midpoint power.
:::solution
Add the 0.25 cross term to 0.5 to obtain 0.75.
:::
:::

:::exercise Same patch, other curve {level=2 check="3/2"}
At correlation 0.5 find equal-power midpoint power.
:::solution
The squared gains sum to one. The cross term adds 0.5.
:::
:::

:::exercise Solve for midpoint gain {level=3}
Find identical midpoint gains that preserve unit power when correlation is 0.5.
:::hint
Retain the cross term.
:::
:::solution
Set both gains to $g$. Then $3g^2=1$, so the positive gain is $1/\sqrt{3}$, about 0.577.
:::
:::

:::exercise A repeating room {level=3}
A seamless loop still reveals a quiet door click every two seconds. How would you repair it?
:::hint
Listen to the middle of the loop.
:::
:::solution
Replace the identifiable event with clean tone, use longer varied material and listen across several repetitions. Changing the join alone leaves the event intact.
:::
:::

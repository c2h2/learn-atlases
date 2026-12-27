A short attack sounds clear on its own. Add a room return and the front of the sound seems to move backward. Shortening the decay clears the next event but leaves the first attack blurred. Try separating the start of the tail from its length. The two controls solve different parts of the timing problem.

## Start two clocks

:::definition Pre-delay {#def-pre}
**Pre-delay** is the time between the dry event and the onset of the wet response being modelled. Here the dry attack occurs at zero. The wet tail starts $P$ milliseconds later. A larger value leaves a longer interval before the tail begins, which may expose more of the direct attack.
:::

:::definition Decay time {#def-decay}
A **60 dB decay time** describes how long a reverberant level takes to fall by 60 dB from its starting reference. The lab uses a straight decline in dB with one decay time $T$ seconds. We measure the tail relative to its own initial envelope, which can have a different level from the dry attack.
:::

:::example The first useful measurement
The dry attack is at zero, pre-delay is 40 ms and the decay time is 1.2 seconds. Where does the tail cross −60 dB?
:::solution
The tail starts at 40 ms. Add the 1200 ms decay to get 1240 ms from the dry event. A render ending 1.2 seconds after the dry attack would stop 40 ms before the selected reference point. Leave extra room for checking the actual tail.
:::
:::

:::theorem Read the tail at the next event {#the-tail}
At a time $t\geq P$ milliseconds after the dry attack, the modelled tail level is $L(t)=-60(t-P)/(1000T)$ dB relative to the initial wet envelope. At an earlier time the wet tail has yet to begin.
:::

:::proof
Subtract pre-delay to find how long the tail has been decaying. Express the 60 dB decay time in milliseconds and divide to obtain the fraction completed. Multiply by −60 for the level change. A straight line in dB corresponds to exponential amplitude decay. At −60 dB the amplitude envelope is one thousandth of its initial value.
:::

:::widget predelay
title: Place the start of a room tail
pre: 40
rt: 1.2
next: 400
caption: Save 40 ms pre-delay, 1.2 seconds decay and a next attack at 400 ms. Raise pre-delay to 100 ms and inspect the level at the marker. Restore 40 ms and shorten decay to 0.6 seconds. Listen quietly to the dry tap and the synthetic tail.
:::

:::example A later start leaves more tail
At the 400 ms marker compare pre-delays of 40 and 100 ms with 1.2 seconds decay.
:::solution
The earlier start allows 360 ms of decay, reaching −18 dB. The later start allows only 300 ms of decay, reaching −15 dB. More pre-delay gives the first attack additional clear time while leaving a stronger tail under the next one.
:::
:::

## Design for both attacks

:::example Set an upper bound on decay
With 40 ms pre-delay, the tail should be at least 24 dB down by 400 ms. How long can the decay setting be?
:::solution
The tail has 360 ms to complete at least 24 of its 60 dB drop. That is 40 percent of the decay interval. Divide 360 by 0.4 to obtain 900 ms. A 0.9-second setting reaches the target exactly. Shorter settings leave less tail at that marker.
:::
:::

:::example The marker comes first
Pre-delay is 100 ms and the next attack occurs after 75 ms. What should the level readout show?
:::solution
The marker lies before the tail, so the decay formula does not apply there. The first room response starts 25 ms after the second attack. Listen for a distracting detached onset, especially when several fast events feed the same return.
:::
:::

:::intuition Build a room around two events
Record two contrasting attacks with a measured gap. Send the first to a wet-only room return and leave the second dry for the initial test. Keep return level fixed. Print one version with minimal pre-delay and another with enough delay to expose the first attack. Inspect the return alone near the second marker. Adjust decay to clear the second attack without making the first room sound unnaturally short. Finally send both events to the room and listen through several repetitions for accumulated ambience.
:::

:::quiz
What moves when only pre-delay increases here?
- [x] Tail start and −60 dB crossing together
- [ ] The next dry marker
- [ ] Only the slope
:::solution
The same decay line shifts later by the change in pre-delay.
:::
:::

:::warning A noise envelope stands in for a room
The audition adds a decaying noise envelope to one dry tap. The next attack is a silent reference marker. Actual rooms have early reflections, frequency-dependent losses and spatial cues. A measured decay may include several slopes. The graph ends its line at −60 dB even when a later marker requests a lower numerical reading.
:::

:::history Digital rooms
[Lexicon’s introduction to reverb](https://lexiconpro.com/en-US/news/reverb-101-how-to-get-cathedral-sized-sounds-in-small-spaces) describes decay time and the density of reflections. These dimensions help explain why two room settings with the same nominal decay can sound different.
:::

## Where this leads

Follow a short delay whose length keeps changing in [[space/chorus]].

:::summary
- Pre-delay places the wet onset.
- Decay is measured from the tail’s own start.
- A later start leaves less decay time before a fixed marker.
- Test accumulated ambience with more than one source event.
:::

## Exercises

:::exercise Convert the clock {level=1 check="1200"}
Convert 1.2 seconds to ms.
:::solution
Multiply by one thousand for 1200.
:::
:::

:::exercise End marker {level=1 check="1240"}
Add 40 ms pre-delay to a 1.2-second decay. When in ms is −60 dB reached?
:::solution
Forty plus 1200 gives 1240.
:::
:::

:::exercise Halfway {level=1 check="-30"}
Find relative level in dB halfway through the decay.
:::solution
Half the total drop gives −30.
:::
:::

:::exercise At 400 ms {level=2 check="-18"}
Use 40 ms pre-delay and 1.2 seconds decay. Find relative dB level at 400 ms.
:::solution
360 ms is 30 percent of 1200 ms, giving −18.
:::
:::

:::exercise Shorter decay {level=2 check="-36"}
Repeat with 0.6 seconds decay. Find dB level.
:::solution
360 divided by 600 gives 0.6, yielding −36.
:::
:::

:::exercise Initial wet level {level=2}
Initial wet envelope is −12 dBFS. It drops 18 dB. Where does it end?
:::solution
Subtract eighteen for −30 dBFS.
:::
:::

:::exercise Set a maximum pre-delay {level=3}
A one-second decay must reach −24 dB by 500 ms. Find the largest pre-delay.
:::hint
Convert the required drop to a fraction of the full decay.
:::
:::solution
The tail needs 400 ms of decay for 24 dB. Reserve that time and leave 100 ms for pre-delay.
:::
:::

:::exercise Two clocks disagree {level=3}
A return crosses −60 dB at 1500 ms after dry. Its pre-delay is 100 ms. Estimate the decay setting and level at 800 ms.
:::hint
Subtract pre-delay from both timestamps.
:::
:::solution
The decay lasts 1400 ms or 1.4 seconds. At 800 ms it has run for 700 ms, half the interval, giving −30 dB.
:::
:::

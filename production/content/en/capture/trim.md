The quiet rehearsal looks small on screen, so you turn up the input until the loudest mark almost reaches the top of the meter. The first real take is stronger. A crack appears right at the best attack and stays in the recording after you turn the track down. A better starting point is the loudest performance you can reasonably expect, plus room for a surprise.

## Locate the level before changing it

:::definition Input trim {#def-trim}
The **input trim** adjusts the level entering a recording stage. In this model it changes the signal before an analogue-to-digital converter with a fixed full-scale limit. A playback fader changes a later copy. Locate the input meter that actually represents the level being captured.
:::

:::definition Peak headroom {#def-headroom}
**Headroom** is the difference in decibels between a peak and the level at which a particular stage overloads. For a converter limited at 0 dBFS, a peak of −12 dBFS leaves 12 dB. The margin refers to that stage alone. A microphone or preamplifier can overload earlier.
:::

Use the meter’s peak hold to capture a brief strike. An average reading may barely react to a short transient. Ask the performer for the strongest likely passage and include changes in position that could bring the source closer to the microphone. Reset peak hold between trials so an older reading cannot disguise an improvement.

:::example The first rehearsal
The initial input peak is −18 dBFS. What happens if you add 6 dB and the performer plays 6 dB louder?
:::solution
With the new trim the rehearsal would peak at −12 dBFS. The louder take reaches −6 dBFS. Its remaining margin is 6 dB. Both changes matter even though only one of them comes from a knob.
:::
:::

:::theorem A gain budget for the next take {#the-budget}
Let $P$ be the measured peak in dBFS, $G$ the added gain in dB and $A$ a possible increase in performance level. To retain at least $H$ dB of margin, require $G\le -H-P-A$.
:::

:::proof
Before overload the peak in this linear path becomes $P+G+A$. A margin of at least $H$ requires the result to stay at or below $-H$. Subtract the known peak and the expected increase to isolate the gain available at the input.
:::

:::widget trim
title: Record a peak with room to spare
peak: -18
gain: 6
extra: 6
caption: Compare the default take. Increase added gain to 15 dB and inspect the top and bottom of the waveform. Reduce it until the margin is 3 dB. At low listening level, compare a clean tone with the flattened version.
:::

:::example Find the highest acceptable setting
The rehearsal peak is −18 dBFS. Allow a 6 dB increase and keep 3 dB spare. What is the largest added gain?
:::solution
The limit is $-3-(-18)-6=9$ dB. Adding 9 dB raises rehearsal peaks to −9 dBFS. A further 6 dB takes them to −3 dBFS. A lower setting provides additional room.
:::
:::

## Recognise the information that clipping removes

:::example An impossible peak
At $P=-18$, $G=15$ and $A=6$, the figure predicts +3 dBFS before clipping. What will the recorded meter show?
:::solution
The demanded amplitude is about 1.41 times the converter limit. The model clamps values above one or below negative one. The recorded peak is 0 dBFS and the margin reads −3 dB, indicating the size of the excess.
:::
:::

:::example Two peaks become one
Two successive positive samples would have amplitudes 1.1 and 1.4. Can a later reduction by half restore their relative size?
:::solution
Both are stored as one by this converter. Reducing playback gain produces 0.5 and 0.5. The difference has already disappeared. Record another take at a lower input level if the original sound is available.
:::
:::

:::intuition Log a short level test
With the intended microphone and input route, record a few seconds of room sound and several original taps ranging from ordinary to strong. Note the highest recorded peak and listen back for distortion at a modest level. Set a margin for a stronger repeat and try again. If the recorded level is comfortable but noise remains prominent, compare microphone placement and the noise in the room before adding gain. Save the setting, distance and peak together.
:::

:::quiz
The waveform is clipped in the recorded file. Which change can prevent the same converter overload on another equally strong take?
- [ ] Lower headphone level
- [ ] Lower the playback fader
- [x] Reduce input gain sufficiently
:::solution
Only the last control changes what reaches this converter.
:::
:::

:::warning Know the recording architecture
The model has one fixed-range converter and hard clipping. Multiple converter paths and floating-point recording systems can behave differently. A floating-point file alone tells you little about the overload limits of the microphone, analogue stages or converters feeding it.
:::

:::history Working with 24-bit recordings
A [Sound On Sound discussion of headroom](https://www.soundonsound.com/sound-advice/q-how-much-headroom-should-leave-24-bit-recording) compares recording-system noise with the noise already present at a source. That comparison helps decide how much input gain is useful.
:::

## Where this leads

Improve the wanted sound relative to spill by changing direction and distance in [[capture/pattern]].

:::summary
- Read the input stage that feeds the recording.
- Include stronger playing in the gain budget.
- A measured peak and an average level answer different questions.
- Playback gain cannot restore lost peak differences.
:::

## Exercises

:::exercise Margin {level=1 check="14"}
A converter peak reads −14 dBFS. How much headroom remains in dB?
:::solution
The distance to zero is 14 dB.
:::
:::

:::exercise New trim {level=1 check="-16"}
Add 5 dB to a peak of −21 dBFS. Enter the new dBFS peak.
:::solution
The result is −16 dBFS.
:::
:::

:::exercise Clipped peak {level=1 check="0"}
The demanded peak is +2 dBFS. What is stored in dBFS by the model?
:::solution
The fixed limit clamps it at 0 dBFS.
:::
:::

:::exercise Allow for a louder take {level=2 check="8"}
With $P=-24$, $A=10$ and $H=6$, find maximum added gain in dB.
:::solution
Compute $24-10-6=8$ dB.
:::
:::

:::exercise Reduce the gain {level=2 check="-5"}
A −7 dBFS rehearsal may rise 8 dB. Find the highest signed gain change in dB retaining 4 dB spare.
:::solution
The required limit is $7-8-4=-5$ dB.
:::
:::

:::exercise Which meter? {level=2}
The track fader falls but the recording peak stays fixed. Explain.
:::solution
The recorder likely taps the input upstream of that fader.
:::
:::

:::exercise Two microphones {level=3}
Inputs peak at −16 and −10 dBFS with linked trim. Allow 5 dB extra and keep 3 dB spare. Find the largest common gain.
:::hint
Solve each limit before choosing a shared value.
:::
:::solution
The quieter channel allows +8 dB. The louder permits only +2 dB. Choose at most +2 dB to protect both.
:::
:::

:::exercise Distortion below full scale {level=3}
A recording sounds rough despite a peak at −12 dBFS. Suggest a way to investigate upstream overload.
:::hint
A later meter sees the already processed waveform.
:::
:::solution
Inspect the microphone and preamp path. Compare a second take with lower source level or a suitable earlier attenuation stage, matching playback levels afterwards. A cleaner result suggests the distortion arose before the measured output.
:::
:::

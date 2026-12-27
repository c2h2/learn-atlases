In the piano roll, drag the right edge of a note left until the rectangle lasts half a second. The sound continues well beyond that edge. You may have edited the event exactly as intended. An instrument can take time to let go after the player releases a key. Start with a single voice so you can see which part of the timing belongs to the player and which belongs to the sound designer.

## Read both ends of the rectangle

:::definition Key gate {#def-gate}
In this example a MIDI **Note On** with positive velocity starts a note on a particular channel and key. A matching **Note Off** releases it. The **gate length** is the time between those two instructions. A piano roll generally shows this interval as the horizontal extent of the note.
:::

:::definition Release tail {#def-release}
The **release** is the part of the instrument’s envelope that follows the end of its gate. In the lab the sound holds a steady level while the key is down and fades linearly to zero on release. With no pedal or other effects, gate $G$ and release $R$ give a model duration of $G+R$.
:::

:::example Where does the signal end?
The key stays down for 500 ms and release lasts 200 ms. Where should a marker for the end of the sound go?
:::solution
Mark 700 ms after the onset. The note rectangle ends at 500 ms, where the downward slope on the lower envelope begins. If the onset is at 2 seconds, the model ends at 2.7 seconds.
:::
:::

A short gate and a long release can give the same finish time as a long gate and a short release. They sound different because the first sound spends more of its life fading. Look for the moment the envelope starts falling as well as the moment it reaches zero.

:::example Same end, different gesture
Compare gates of 300 and 600 ms, both ending their sound at 900 ms. What fraction of peak remains at 600 ms?
:::solution
The short gate needs a 600 ms release. Half of that release has gone, so the level is 50% of peak amplitude. The long gate has only just reached release and still holds its full amplitude.
:::
:::

## Give the vertical position a pitch

:::theorem A note number under standard tuning {#the-tune}
With MIDI key 69 tuned to 440 Hz and twelve equal semitones per octave, the frequency for key $k$ is $f=440\cdot 2^{(k-69)/12}$ Hz.
:::

:::proof
An octave doubles frequency. If the same multiplier $r$ is used for every upward semitone, twelve multiplications must give two. Thus $r=2^{1/12}$. Starting at 440 Hz, apply that multiplier once per key above 69 and its reciprocal for keys below.
:::

:::widget notes
title: Draw one playable note
key: 60
gate: 500
tail: 200
caption: Compare the default note with key 72. Inspect the gate and the frequency separately. Then set a 300 ms gate and a 600 ms release. Try the same end time using a 600 ms gate. Listen at low volume or compare the envelope slopes.
:::

:::example Middle C by number
What frequency should key 60 give here? What happens twelve keys higher?
:::solution
The difference from 69 is −9 semitones, so $440\cdot2^{-9/12}$ is about 261.63 Hz. Key 72 doubles this to about 523.25 Hz. Keep full precision until the last step.
:::
:::

:::example An off message on another channel
A note starts on channel 2, key 60. The only release in the event list is channel 1, key 60. What should you inspect?
:::solution
Check channel remapping between the editor and receiver. An instrument listening to separate channels can leave the channel 2 voice active. Restore the corresponding release on the intended channel and test from before the onset.
:::
:::

:::intuition Verify the gate in a render
Load a plain sustained instrument and disable delay, reverb and pedal data. Draw one note, render its track into a fresh region and line the region up with the original. Place a marker at the note’s right edge. Observe the level around that marker. Shorten only the release control and render again. If the tail changes while the marker stays fixed, you have located a sound-design control independent of the MIDI edit.
:::

:::quiz
You want the same key-down time and a shorter fade. Which control comes first?
- [x] Release
- [ ] Note number
- [ ] Project tempo
:::solution
The release parameter controls the slope after the gate closes in this instrument.
:::
:::

:::warning Patch behaviour matters
A one-shot sampler can play to its natural end after a very short gate. A drum map may assign unrelated sounds to neighbouring keys. Some editors disagree about the octave number attached to middle C. Communicate by MIDI number and verify the receiving patch.
:::

:::history The message survives the instrument
The [1983 MIDI specification](https://midi.org/midi-1-0) established a common format for instrument messages. Replacing a receiver can preserve the note instructions while changing the entire release behaviour.
:::

## Where this leads

Shape the strike response in [[events/velocity]] and inspect a held pedal in [[events/pedal]].

:::summary
- The note rectangle names a key and a gate.
- A matching release uses the intended key and channel.
- The patch determines the tail after key release.
- Twelve equal-tempered keys span a frequency doubling.
:::

## Exercises

:::exercise Total duration {level=1 check="850"}
Find duration in ms for a 600 ms gate and 250 ms release.
:::solution
Add the two spans for 850 ms.
:::
:::

:::exercise Reference key {level=1 check="69"}
Which MIDI number plays 440 Hz in the lab?
:::solution
The reference is key 69.
:::
:::

:::exercise Above the reference {level=1 check="880"}
What frequency in Hz corresponds to key 81?
:::solution
Twelve steps above 69 doubles 440 to 880 Hz.
:::
:::

:::exercise Fit a tail {level=2 check="275"}
A 475 ms gate must finish its sound at 750 ms. Find release in ms.
:::solution
Subtract the gate for 275 ms.
:::
:::

:::exercise Below the reference {level=2 check="220"}
Find frequency in Hz for key 57.
:::solution
An octave below the reference halves 440 to 220 Hz.
:::
:::

:::exercise Mismatched labels {level=2}
Two editors call key 60 by different octave labels. What should be compared?
:::solution
Check the numerical key, tuning and measured pitch at the same instrument output.
:::
:::

:::exercise A tail in the gap {level=3}
A 400 ms gate has 300 ms linear release. Another attack begins at 600 ms. What fraction of the first amplitude remains just before it?
:::hint
Measure elapsed release from key-up.
:::
:::solution
Release has run for 200 of 300 ms. The remaining amplitude is one third of peak. Whether both voices continue depends on the instrument.
:::
:::

:::exercise A fixed wall-clock end {level=3}
A one-beat gate at 120 BPM has a 300 ms release. At 100 BPM keep that one-beat gate and the same sound end relative to onset. Find the new release.
:::hint
Convert the gate to milliseconds at each tempo.
:::
:::solution
Originally $500+300=800$ ms. At 100 BPM the gate takes 600 ms, leaving 200 ms for release.
:::
:::

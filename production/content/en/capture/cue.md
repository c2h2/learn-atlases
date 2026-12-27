The performer hears every tap twice, yet the recorded waveform shows only one attack. The recording may be perfectly usable. There can be one route to disk and two routes to the headphones. Find where the signal splits and which branch should carry the live input before you shift a single recorded event.

## Draw the recording and monitor routes

:::definition Direct monitoring {#def-direct}
A **direct monitor** path sends the interface input to its headphone or monitor mixer without taking the normal round trip through the workstation. It can coexist with recording the same input. The figure uses this path as the timing reference at zero milliseconds.
:::

:::definition Software monitoring {#def-soft}
A **software monitor** route passes incoming audio through the DAW and back to the output. It can include an amplifier model, an effect or a custom cue balance. The **cue mix** is the combination a performer hears, often including existing playback tracks as well as the live source.
:::

The performer may need playback from the DAW in either arrangement. Turning off the software monitor of one live input should leave that playback available when routed separately. Locate separate controls for record enable, input monitoring, playback return and headphone balance. Their names and interactions vary across interfaces and workstations.

:::example Count the copies
The interface sends the live tap directly to the headphones. The armed DAW track also returns it after 18 ms. Only the interface input is recorded. What does each destination receive?
:::solution
The cue receives two attacks separated by 18 ms. The file receives one input signal. Muting the live software monitor can remove the second attack from the cue without deleting anything from the recording.
:::
:::

:::theorem One source through two paths {#the-copies}
For a source $x(t)$, direct amplitude gain $a$, software amplitude gain $b$ and relative delay $D$, an ideal two-path cue is proportional to $a x(t)+b x(t-D)$. Only two nonzero gains produce two contributing copies.
:::

:::proof
Before the delayed copy starts, only the direct term contributes. After $D$, the software path contributes an earlier part of the same sound. If $D$ is zero, the expression becomes $(a+b)x(t)$. A level increase can therefore reveal duplicate routing even when the attacks coincide.
:::

:::widget cue
title: Build one clear headphone feed
direct: 100
software: 80
delay: 18
caption: Compare at 100% direct and 80% software. Raise the delay to 45 ms, then take software to zero. Restore both and set delay to zero. Inspect the active paths and recorded input counts as well as the waveform.
:::

:::example An unexpected boost
With both paths at 100% and zero delay, how much larger is the cue than with direct alone?
:::solution
The two copies coincide and amplitude doubles, an increase of about 6.02 dB. The lab divides the combined signal by two in every case to leave playback room. The relative change still holds.
:::
:::

:::example A missing attack gap
The software path is at 80%, the direct path is zero and the delay reads 30 ms. Why does the gap readout show a dash?
:::solution
Only one attack reaches the headphones. It is late relative to the original input, but there is no second headphone copy against which to measure a gap. A missing double does not guarantee a responsive cue.
:::
:::

## Choose a path for the performance

:::example An essential effect
The performer needs to hear an effect that exists only in the DAW. Which path would you start with?
:::solution
Choose software monitoring alone for that live input. Keep the playback return and test a stable small buffer. Remove unnecessary lookahead processors from the cue path. Decide separately whether the recorded track should contain the effect.
:::
:::

:::intuition A three-pass headphone check
Set the headphone level low. Record a few original taps with direct monitoring alone, then with software monitoring alone. Make a third short comparison with both enabled if needed. Label each file with its monitor choice and replay it with live input monitoring disabled. If all recordings contain a single clean attack while the live cue changed, leave the files aligned. Save the chosen interface mix and the DAW monitoring mode together with the session notes.
:::

:::quiz
A double is audible only while recording. What is the first reversible check?
- [ ] Delete the second waveform
- [x] Isolate the monitor paths one by one
- [ ] Move all recorded clips earlier
:::solution
Isolating the paths tests duplication without changing the performance.
:::
:::

:::warning The diagram isolates one cause
Hardware paths may have a small delay of their own. A singer also hears sound through the room and their body. A short duplicate can colour a sound without creating a distinct echo. Here the recording input count is fixed at one and both monitor paths use the same untreated tap.
:::

:::history An interface troubleshooting case
[Focusrite’s direct monitoring guide](https://support.focusrite.com/hc/en-gb/articles/207547105-I-m-hearing-an-echo-when-using-Direct-Monitoring) describes the echo created by simultaneously monitoring through the interface and DAW. Its remedy depends on finding the second live route.
:::

## Where this leads

Choose between recorded passes in [[capture/comp]] and build an independent headphone send in [[console/sends]].

:::summary
- A recording route and a cue route can diverge.
- Count audible copies of the live input.
- Coincident copies can raise level without a distinct echo.
- Check the recorded file with live monitoring disabled.
:::

## Exercises

:::exercise Both paths {level=1 check="2"}
Direct is 20% and software is 80%. How many paths contribute?
:::solution
Both are nonzero, so two.
:::
:::

:::exercise To disk {level=1 check="1"}
Both paths are audible. How many inputs are written in this model?
:::solution
The independent recording route writes one input.
:::
:::

:::exercise Gap {level=1 check="24"}
Two active paths differ by 24 ms. What is their onset gap in ms?
:::solution
Their attacks differ by 24 ms.
:::
:::

:::exercise Monitor silence {level=2 check="0"}
Both gains are zero. How many active monitor paths remain?
:::solution
Neither contributes, leaving zero.
:::
:::

:::exercise Coincident copies {level=2 check="1.5"}
At zero delay, how many times the direct-only amplitude does 100% direct plus 50% software give?
:::solution
The copies align, giving $1+0.5=1.5$ times.
:::
:::

:::exercise One late path {level=2}
Why can software-only monitoring feel slow with no echo?
:::solution
A single route still takes time to pass through buffers, converters and processing.
:::
:::

:::exercise A coloured cue {level=3}
Two equal paths differ by 1 ms. What happens to a 500 Hz tone and how could you verify the diagnosis?
:::hint
Find the period of the tone.
:::
:::solution
The delay is half a cycle, giving ideal cancellation. Listen to each path alone at the same low level and check whether the missing component returns.
:::
:::

:::exercise Keep the backing {level=3}
A performer wants direct input and a recorded backing track. Muting the entire DAW output silences the backing. Redesign the cue.
:::hint
Separate the live input from already recorded material.
:::
:::solution
Keep the backing routed through the software return and disable monitoring only on the live input track. Blend the direct input at the interface, then verify one live attack and one playback track.
:::
:::

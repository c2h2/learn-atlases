Draw one note in a blank session. You can see a rectangle where you expect the sound to start, and the playhead crosses it, but the speakers stay quiet. Resist the urge to raise the volume. The useful question is which part of the route has already done its job. A meter at the right point will tell you more than another turn of a knob.

## Decide what can cross each connection

:::definition Digital audio workstation {#def-daw}
A **digital audio workstation**, or DAW, lets you record, edit, schedule and mix sounds on a timeline. A **track** organises material and usually owns some processing and routing. A **clip** is an item on that track. It might refer to recorded sound or contain performance instructions.
:::

:::definition Event and instrument {#def-event}
A **MIDI event** carries an instruction such as starting a note with a key number and a strike velocity. A virtual **instrument** interprets those instructions and produces a stream of audio samples. The strip in the diagram changes from an event indicator to a waveform at this boundary.
:::

Follow a simple route. A note reaches a software instrument on its track. The instrument feeds the track fader, a sliding gain control. The track is assigned to the main output, which reaches the chosen audio device. Some workstations put the MIDI lane and instrument return on separate tracks. Draw the connections even if the controls live in different windows.

:::example The blinking light
A keyboard makes the MIDI indicator blink. The track contains an empty device slot and its audio meter stays dark. What would you add?
:::solution
Load a software instrument and route the keyboard to it. The blink establishes that a message arrived. The instrument supplies the missing conversion into audio. Test with a single note in the middle of its playable range.
:::
:::

## Give the meter a reference

Treat a peak sample of magnitude one as full scale. The meter expresses a nonzero peak $a$ as $20\log_{10}(a)$ decibels relative to full scale, written dBFS. A peak below one therefore has a negative reading. The fader shows a change in dB. At 0 dB it passes the signal at its input level.

:::theorem Predict the next meter {#the-gain}
For one unmuted path with a fixed gain $g$ dB and no other processing, the peak after the fader is the instrument peak in dBFS plus $g$.
:::

:::proof
A gain of $g$ multiplies every sample by $10^{g/20}$. The peak scales by that same factor. Taking the logarithm turns the product into a sum. An actual mute multiplies by zero, so the meter goes to silence, shown as $-\infty$.
:::

:::example A quiet patch
The instrument peaks at −18 dBFS. Where will the output peak with a track fader at +3 dB?
:::solution
Adding the gain gives −15 dBFS. A second fader at −3 dB downstream would restore the original peak if no other signal joined along the way.
:::
:::

:::widget signal
title: From a MIDI event to the speakers
velocity: 96
level: -6
mute: 0
caption: Choose Compare at velocity 96. Bring track gain to 0 dB and inspect both peaks. Switch Mute to 1, then set velocity to 0. Which fault comes first? Reset before using Hear output at low volume.
:::

:::example A known source
This instrument gives maximum velocity 127 a peak of 0.5. How do the default readings follow from velocity 96?
:::solution
The linear velocity rule gives $0.5(96/127)=0.378$ approximately. Its level is −8.45 dBFS. The fader removes 6 dB, leaving −14.45 dBFS. The browser plays a quieter copy for demonstration.
:::
:::

:::warning Velocity depends on the patch
A real instrument might use velocity to switch recordings, open a filter or both. The lab uses one linear rule and a pure tone. Zero velocity represents a MIDI 1.0 Note On with velocity zero, which releases the key. No previous note is ringing in this test.
:::

## Trace a fault with one change

:::example The wrong pair
The instrument and track meters move. The main output stays quiet. The track destination shows outputs 3 and 4 on an interface. What should you try?
:::solution
Assign this track to the main bus and check its meter again. A direct hardware assignment can bypass the main bus entirely. Then check which physical pair the main bus feeds.
:::
:::

:::intuition Make a diagnostic session
Create an instrument track and choose a plain patch with no delay. Draw one short note near the start of bar two. Play from bar one. Write down the track destination and both peaks. Lower the fader by 6 dB and repeat. If one meter holds steady, find whether it reads before the fader. Save this tiny session under a fresh name. It can establish that the audio device works before you open a larger project.
:::

:::quiz
Which observation proves that the virtual instrument generated audio?
- [ ] A note is visible
- [x] Its output meter moves with that note
- [ ] The playhead moves
:::solution
Only the meter directly after the instrument checks the conversion into audio here.
:::
:::

:::history Two kinds of track
The [Live 4 announcement](https://www.ableton.com/en/pages/press/releases/2004_06_04/) described MIDI sequencing alongside audio and new routing options. The two signal types still meet at an instrument in current sessions.
:::

## Where this leads

Locate the test note on both time rulers in [[studio/ruler]]. Explore less predictable velocity mappings in [[events/velocity]].

:::summary
- A note event needs a destination that can sound it.
- A meter only describes its point in the route.
- A fixed gain adds to a nonzero peak reading in decibels.
- Trace silence from the source towards the device.
:::

## Exercises

:::exercise What travels? {level=1}
What crosses the input and output of the software instrument in this test?
:::solution
A MIDI note instruction enters. Audio samples leave the instrument and enter the fader.
:::
:::

:::exercise First fader {level=1 check="-20"}
A peak of −12 dBFS passes through −8 dB of gain. Enter the resulting dBFS value.
:::solution
Add the change to the peak to get $-12-8=-20$ dBFS.
:::
:::

:::exercise Pass through {level=1 check="0"}
Which fader setting in dB leaves a signal unchanged?
:::solution
At 0 dB the amplitude multiplier is one.
:::
:::

:::exercise Restore a reading {level=2 check="5"}
The instrument reads −22 dBFS. What gain in dB brings it to −17 dBFS?
:::solution
Subtract the input from the target. The result is +5 dB.
:::
:::

:::exercise Two faults {level=2}
Set mute to 1 and velocity to zero. Why does unmuting fail to restore the sound?
:::solution
The note never starts. Restore a positive velocity too and inspect the instrument before the output.
:::
:::

:::exercise Move one control {level=2}
The track meter stays at −14 dBFS as the main meter falls by the exact fader change. Where could the track meter be?
:::solution
It could be tapping the instrument before the fader. Confirm by checking the meter mode and repeating with the track isolated.
:::
:::

:::exercise Half the strike {level=3}
Compare velocities 120 and 60 through the same fader. Find the level difference and give one reason it might change on a real patch.
:::hint
Divide the amplitudes before taking a logarithm.
:::
:::solution
The second amplitude is half as large, giving $20\log_{10}(0.5)\approx-6.02$ dB. A patch that switches to a quieter recording at 60 can produce a different change.
:::
:::

:::exercise A useful negative result {level=3}
Both meters move correctly but nothing reaches your headphones. Design a test that separates the session routing from the physical output choice.
:::hint
Keep the hardware fixed while changing the session.
:::
:::solution
At low listening level, use the small known session on the same device and output pair. If it plays, compare the two main bus destinations. If both fail, inspect the device selection and headphone source before raising any levels.
:::
:::

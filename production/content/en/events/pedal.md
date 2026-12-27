At the end of a take a note continues underneath a rest. The piano roll shows a perfectly reasonable note length. Shortening the note makes no audible difference. Before replacing the sound or deleting the take, open the controller lane. A single pedal message written several beats earlier can still be holding that voice.

## Read a controller as a state

:::definition Damper pedal switch {#def-damper}
MIDI 1.0 controller **CC 64** conventionally operates the damper or sustain pedal. In a switch implementation values 0 through 63 mean off, and 64 through 127 mean on. The controller number tells you which control is addressed. Its value tells you what state to set.
:::

:::definition Key release and sustained gate {#def-hold}
A **key release** ends the player’s physical hold. A sustaining instrument can keep the note’s gate open after this release while the pedal remains down. The **release envelope** begins when that extended gate finally closes. A sound can therefore pass through two distinct waiting periods after key-up.
:::

The controller lane is a record of changes. Read it from left to right. If a down message comes at the start and no further pedal message appears before key-up, the last received state is still down. Looking only at events directly below the right edge of the note can hide the cause of the long sound.

:::example A threshold of one unit
A key is released at 450 ms. The pedal starts at value 63 and returns to zero at 1000 ms. When does release begin? Repeat at 64.
:::solution
At 63 the switch is off, so release begins at 450 ms. At 64 the pedal holds the voice until 1000 ms. The difference of one input unit changes the hold by 550 ms in this performance.
:::
:::

:::theorem The last hold to let go {#the-later}
Let $K$ be the key-up time. In this model a pedal active from the start lifts at $P$. Release begins at $\max(K,P)$ if the pedal started on, and at $K$ if it started off.
:::

:::proof
While the player holds the key, lifting the pedal cannot end that note. Once the key is up, an active pedal still prevents release. Both conditions cease only at the later time. Subtract $K$ from this time to find the extra pedal hold.
:::

:::widget pedal
title: Find the source of a hanging note
keyoff: 450
cc: 100
up: 1000
caption: Compare the default at CC 64 value 100 with value 63. Cross to 64 one unit at a time. Then move Pedal up before Key release. Follow the lower gate strip and listen for the short fade after it ends.
:::

:::example The pedal comes up first
Key-up is 800 ms, the pedal starts on and lifts at 250 ms. How much hold does the pedal add?
:::solution
The later time is 800 ms. The player continues holding the key for 550 ms after the pedal has already gone up. The pedal adds zero extra time beyond key-up.
:::
:::

:::example Find the end of the fade
With the default 1000 ms pedal release, when would a 120 ms amplitude fade finish? What if the pedal switch starts off?
:::solution
The fade reaches zero around 1120 ms in the first case. With the pedal off and key-up at 450 ms it ends around 570 ms. The figure reports the start of release. Its listening test adds the short fade.
:::
:::

## Repair a clipped performance

:::example A lost message at the edit
The original clip contains pedal down, key-up and pedal up in that order. A trim keeps only the first two. Why might the next clip sound wrong?
:::solution
The receiver may still have an active pedal when new notes arrive. Restore a pedal-off event at the intended end of the sustain and test through the join. Ensure that the new clip also starts with a suitable state when played independently.
:::
:::

:::intuition Diagnose without discarding expression
Save a duplicate. In the controller editor expose CC 64 and confirm its MIDI channel. Find the last pedal value before the trouble begins and the next value below 64. Play through from before the first event. On the copy insert an explicit off value and compare. If the note still persists, verify the matching Note Off, inspect the instrument release and temporarily bypass any delay or reverb return. Keep only the repair that addresses the observed cause.
:::

:::quiz
The note ends correctly when played from the beginning but hangs when playback starts mid-clip. What should you inspect?
- [ ] The sample rate alone
- [x] Which earlier controller values the DAW restores
- [ ] The colour of the track
:::solution
Starting midway can change which controller state the receiving instrument has already seen.
:::
:::

:::warning Check for continuous pedalling
Some instruments interpret intermediate pedal values as partial damping. The switch model has one downward state from the start and one lift. It omits repedalling, half-pedal behaviour, voice limits and the separate sostenuto control. A pedal change on one channel may affect several held notes together.
:::

:::history A documented switch
The [MIDI Association’s controller table](https://midi.org/midi-1-0-control-change-messages) lists the damper pedal and its numerical switch boundary. A numerical event list can reveal a borderline value that is difficult to judge from a drawn lane.
:::

## Where this leads

Study the envelope after the gate closes in [[synth/contour]].

:::summary
- CC 64 identifies the damper pedal.
- Values 64 and above engage this switch.
- Release waits until both key and pedal let go.
- A clip boundary can remove a necessary reset.
:::

## Exercises

:::exercise Boundary {level=1 check="64"}
What is the smallest on value for the switch?
:::solution
The boundary is 64.
:::
:::

:::exercise Pedal off {level=1 check="600"}
Key-up is 600 ms and CC 64 is 40. Enter release start in ms.
:::solution
The pedal is off, so release starts at 600 ms.
:::
:::

:::exercise Pedal last {level=1 check="900"}
Key-up is 300 ms and an active pedal lifts at 900 ms. Enter release start in ms.
:::solution
The later event is at 900 ms.
:::
:::

:::exercise Extra time {level=2 check="350"}
Key-up is 525 ms. An active pedal lifts at 875 ms. How many extra ms does it hold?
:::solution
Subtract 525 from 875 to obtain 350 ms.
:::
:::

:::exercise Lift early {level=2 check="0"}
The pedal lifts 50 ms before key-up. How many extra ms does it add?
:::solution
The key remains held, so the pedal adds zero.
:::
:::

:::exercise Add release {level=2 check="970"}
Release starts at 850 ms and fades for 120 ms. Find the end in ms.
:::solution
Add to obtain 970 ms.
:::
:::

:::exercise Shared pedal {level=3}
Two keys on one channel are released at 350 and 700 ms. An active pedal lifts at 600 ms. Find both release starts.
:::hint
Compare each key separately with the shared pedal time.
:::
:::solution
The first waits until 600 ms. The second is still physically held then and releases at 700 ms.
:::
:::

:::exercise An ambiguous tail {level=3}
A sound persists after the pedal is off. How can you distinguish a missing note release from a long envelope?
:::hint
Test the control messages and sound generator separately.
:::
:::solution
Inspect the matching key and channel in the event list. On a copy set a short release and bypass time effects. If a correct Note Off now ends the sound promptly, the original tail may be intentional. Restore settings before editing the events.
:::
:::

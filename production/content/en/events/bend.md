You record a small upward bend. The next day the same performance on another synthesizer jumps almost half an octave. The event list shows identical numbers. The missing piece is the agreement between the wheel position and the range set at the receiving instrument. Recover that agreement before redrawing a carefully recorded gesture.

## Read the centre correctly

:::definition Pitch Bend message {#def-bend}
A MIDI 1.0 **Pitch Bend** message carries a channel and two seven-bit data fields. Combining the low field $l$ and high field $h$ gives the unsigned wheel value $w=l+128h$, from 0 to 16383. The centre is 8192. Some editors display a signed value by subtracting 8192.
:::

:::definition Bend sensitivity {#def-sensitivity}
The **bend range** sets the pitch change at full travel, stated here in semitones each way. A range of two allows a maximum rise of two semitones and a maximum fall of two. The wheel value alone does not contain that choice.
:::

:::example Signed or unsigned?
A controller monitor shows low field 0 and high field 64. Another editor shows zero bend. Do they agree?
:::solution
The combined unsigned value is $0+128(64)=8192$. Subtracting the centre gives zero. Both reports describe a centred wheel. A raw unsigned value of zero would mean full downward travel.
:::
:::

The centre divides the available integers unevenly. From centre to the bottom there are 8192 increments, while from centre to the top there are 8191. To make both limits exact, the lab divides $w-8192$ by 8192 on the lower side and by 8191 on the upper side. Call the resulting signed fraction $u$.

:::theorem From wheel travel to frequency {#the-pitch}
If full travel covers $R$ equal-tempered semitones and the unbent frequency is $f_0$, the bent frequency is $f=f_0 2^{Ru/12}$.
:::

:::proof
A fraction $u$ of the available travel gives a signed displacement of $Ru$ semitones. Divide by twelve to express the displacement in octaves. Positive octaves multiply the frequency by powers of two. A negative exponent gives the reciprocal frequency ratio for the same downward interval.
:::

:::widget bend
title: Match the pitch-bend range
value: 12288
range: 2
caption: Press Compare at value 12288 and range 2. Keep the value and set range to 12. Compare Centre and Bent at low volume. Type 8192 in the number field above the slider to centre the wheel. Try 0 and 16383 to check both endpoints.
:::

:::example One movement, two results
Why does the default wheel position give about one semitone on one patch and six on another?
:::solution
The upper travel is $4096/8191$, a little above one half. Multiply that fraction by two or twelve. Starting from 440 Hz the first frequency is about 466.17 Hz. The second is near 622.28 Hz. The event can remain unchanged while the receiver changes range.
:::
:::

:::example Exactly half down
What does raw value 4096 do at a range of twelve semitones?
:::solution
The fraction is $(4096-8192)/8192=-0.5$. The shift is −6 semitones, so 440 Hz becomes $440/\sqrt{2}$, about 311.13 Hz. A half-octave drop scales frequency by a ratio, leaving more than half the original frequency.
:::
:::

## Find where a bend persists

:::example An unexpected next note
A clip ends with the wheel still high. The following note on the same channel starts sharp. Where would you put the repair?
:::solution
Insert a centre event after the intended bent sound has finished and before the next attack. If the first voice is still releasing, check whether the reset also bends its tail. Separate the channels if the two gestures must overlap independently.
:::
:::

A useful diagnostic is to play the same held note with the wheel centred and then at its upper limit. If both pitches are displaced by the same interval from the expected values, check the base tuning and track transpose before changing the bend range.

:::intuition Save the range with the take
Use one sustained test note and a pitch meter. Set the patch to two semitones each way and store a short wheel move with an explicit centre at both ends. Inspect the transmitted minimum, centre and maximum values. Reload the patch, play the stored gesture and check the measured endpoints. Put the range, channel and any automatic range setup in the track notes so another instrument can reproduce the movement.
:::

:::quiz
The wheel is centred. What changes when the range grows from two to twelve?
- [x] The current pitch stays fixed
- [ ] The pitch doubles
- [ ] The centre becomes 4096
:::solution
Zero travel gives zero displacement for either range.
:::
:::

:::warning Check the receiver’s conventions
Some devices normalise both halves with a common divisor, support different upward and downward ranges or use a separate channel for each note. In ordinary MIDI 1.0 channel operation, a bend can affect all active notes on that channel. This experiment uses one note and symmetric sensitivity.
:::

:::history Channel-wide expression
The [MIDI message summary](https://midi.org/summary-of-midi-1-0-messages) documents the two data fields of pitch bend. [Live 11](https://www.ableton.com/en/blog/live-11-coming-february-23-2021/) added MPE support in 2021, allowing independent gestures on suitable instruments.
:::

## Where this leads

Track a second kind of persistent controller state in [[events/pedal]].

:::summary
- Raw centre is 8192 in unsigned MIDI 1.0 bend data.
- The receiving instrument sets the semitone range.
- Multiply normalised travel by sensitivity before converting pitch.
- Inspect resets at both clip boundaries.
:::

## Exercises

:::exercise Resolution {level=1 check="14"}
How many value bits do two seven-bit bend fields carry?
:::solution
Seven plus seven gives fourteen.
:::
:::

:::exercise Raw centre {level=1 check="8192"}
Enter the unsigned centre.
:::solution
The value is 8192.
:::
:::

:::exercise Full down {level=1 check="-2"}
Find the signed semitone change at raw zero and range two.
:::solution
Full negative travel gives −2 semitones.
:::
:::

:::exercise Combine fields {level=2 check="12288"}
Find the unsigned value for low 0, high 96.
:::solution
Multiply 96 by 128 to get 12288.
:::
:::

:::exercise Octave down {level=2 check="220"}
Find the frequency in Hz at raw 0 and range twelve from 440 Hz.
:::solution
A full octave down halves frequency to 220 Hz.
:::
:::

:::exercise Half down {level=2 check="-3"}
At raw 4096 with range six, find the signed shift in semitones.
:::solution
Half negative travel times six gives −3.
:::
:::

:::exercise Transfer an intention {level=3}
A patch bends up two semitones at full travel. The replacement has range twelve and cannot change. Estimate the new raw value for the same endpoint.
:::hint
Divide desired shift by available range.
:::
:::solution
Use one sixth of positive travel. Round $8192+8191/6$ to 9557. Check the resulting pitch with the receiving instrument.
:::
:::

:::exercise A two-note conflict {level=3}
One sustained note should stay fixed while another bends on the same ordinary MIDI channel. How could you arrange this?
:::hint
Find the scope of the bend message.
:::
:::solution
Route the voices to independent channels with a receiver that respects channel-specific bend, or separate instrument instances. Confirm that the steady voice stays fixed throughout the test.
:::
:::

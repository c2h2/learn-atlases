You like two versions of the same patch. The first arrives slowly with a dark tone. The second speaks quickly and reveals bright upper detail. Reaching between them during a performance would require moving a filter, an envelope control and a level trim at once. A macro can turn that set of decisions into a single playable gesture.

## Design endpoints that both work

:::definition Macro control {#def-macro}
A **macro** is one control mapped to several parameters. Each destination has a useful range, a direction and an interpolation rule. In the lab the macro position $u$ runs from zero to one. Increasing it opens a filter, shortens the amplitude attack and optionally reduces the output gain.
:::

:::definition Mapping curve {#def-mapping}
A **mapping curve** specifies how a fraction of control travel becomes a parameter value. A linear curve over milliseconds gives equal changes in time for equal movements. A linear curve over octaves produces multiplicative changes in frequency. A linear curve over decibels gives multiplicative changes in amplitude.
:::

A practical way to design a macro is to build the end states without the macro first. Hear each in context and write down only the parameters that must change. A control left unassigned can still be adjusted during sound design. Too many destinations can make the middle positions difficult to diagnose.

:::example Name both endpoints
With filter range three octaves and end trim −6 dB, what does each end of the lab macro do?
:::solution
At zero the cutoff is 250 Hz, attack 320 ms and trim 0 dB. At full travel the cutoff is $250(2^3)=2000$ Hz, attack 20 ms and trim −6 dB. The gain change is applied after the sound is shaped.
:::
:::

:::theorem One position in three units {#the-mapping}
For a filter range of $N$ octaves and end trim $G$ dB, the lab uses cutoff $f=250\cdot2^{Nu}$ Hz, attack $A=320-300u$ ms and trim $g=Gu$ dB. The corresponding output amplitude multiplier is $10^{g/20}$.
:::

:::proof
Each destination interpolates between its endpoints in the chosen unit. The filter moves through $Nu$ octaves from 250 Hz. The attack travels a fraction $u$ of a 300 ms reduction. The trim starts at zero decibels and travels the same fraction of the target change. Converting units last keeps all three motions predictable.
:::

:::widget macro
title: Make one knob perform several moves
position: 50
depth: 3
trim: -6
caption: Compare the macro at 50% with the default three-octave range. Move to both extremes. Restore 50% and set End trim to zero. Check which bar changes. Play the tone from its beginning after each adjustment to hear the attack separately.
:::

:::example Half travel
Why does 50% produce about 707 Hz for a range of 250 to 2000 Hz? Find the other two readings.
:::solution
Half of three octaves gives 1.5 octaves. The cutoff is $250\cdot2^{1.5}\approx707.11$ Hz, the geometric midpoint. Attack is $320-150=170$ ms and trim is −3 dB, an amplitude multiplier of about 0.708.
:::
:::

:::example Find a useful holding point
With a four-octave filter range, stop where the cutoff reaches 1000 Hz. What position is that and what is the attack?
:::solution
The target is four times 250 Hz, or two octaves above the start. Two out of four octaves means 50% travel. Attack is therefore 170 ms. Changing the filter range has changed which frequency corresponds to a given attack.
:::
:::

## Test the middle of the move

:::example A conflict between controls
A player wants attack 95 ms and trim −3 dB at the same position. The current end trim is −6 dB. What needs revising?
:::solution
An attack of 95 ms needs $u=(320-95)/300=0.75$. At the current setting that gives −4.5 dB. Set end trim to $-3/0.75=-4$ dB if the new endpoint is acceptable. Otherwise use a curved or independent gain mapping.
:::
:::

:::intuition Rehearse the macro like a performance
Save a duplicate patch. Map the cutoff first and confirm that both endpoints leave useful sound. Add the reversed attack mapping. Play isolated notes at 0%, 25%, 50%, 75% and 100%, noting their peaks and the time required to speak. Add compensation trim last, listening at a fixed monitor level. Record a slow macro movement and play it back. Check whether attack changes apply to held notes or only to subsequent triggers. Name the macro for the audible gesture.
:::

:::quiz
Which destination runs backwards as the macro increases?
- [ ] Filter cutoff
- [x] Attack time
- [ ] The number of voices
:::solution
Attack falls from 320 to 20 ms. The voice count is outside this mapping.
:::
:::

:::warning A trim curve needs listening tests
The lab uses a scaled harmonic source and a simple gain ramp at the selected settings. Each audition starts a new note. A fixed trim does not guarantee equal loudness when brightness and attack change. Inspect levels before and after any processor whose behaviour also depends on input gain.
:::

:::history Several destinations on one control
The [Live 6 announcement](https://www.ableton.com/en/pages/press/releases/2006_07_14a/) described rack controls assigned to multiple parameters. The useful part of that arrangement is choosing meaningful ranges at each destination before recording the gesture.
:::

## Where this leads

Write a repeatable gesture on the timeline in [[structure/automation]].

:::summary
- Build both endpoints before mapping the movement.
- Choose the interpolation unit for each destination.
- Check intermediate positions for conflicting requirements.
- Rehearse the control with short and held notes.
:::

## Exercises

:::exercise Initial attack {level=1 check="320"}
Find attack in ms at zero travel.
:::solution
The initial setting is 320 ms.
:::
:::

:::exercise End attack {level=1 check="20"}
Find attack in ms at full travel.
:::solution
Subtract 300 from 320 to get 20 ms.
:::
:::

:::exercise Closed end {level=1 check="250"}
Find cutoff in Hz at zero travel.
:::solution
The filter begins at 250 Hz.
:::
:::

:::exercise Two octaves {level=2 check="1000"}
Find cutoff in Hz at full travel with a two-octave range.
:::solution
Two doublings make 1000 Hz.
:::
:::

:::exercise Quarter trim {level=2 check="-2"}
An end trim of −8 dB is mapped over the whole travel. Find trim in dB at 25%.
:::solution
A quarter of −8 is −2 dB.
:::
:::

:::exercise Find the position {level=2 check="50"}
Find the percentage giving an attack of 170 ms.
:::solution
The reduction is 150 of 300 ms, or 50%.
:::
:::

:::exercise A shared waypoint {level=3}
At 75% travel the desired cutoff is 2000 Hz and gain −6 dB. Find the filter range and end trim.
:::hint
Work backwards from each destination separately.
:::
:::solution
The cutoff target is three octaves above 250 Hz. Divide three by 0.75 for four octaves. Divide −6 by 0.75 for −8 dB end trim.
:::
:::

:::exercise An impossible pair {level=3}
The range is four octaves. Can one position give both an attack of 20 ms and cutoff 1000 Hz? Suggest a repair.
:::hint
Compute the required travel for each separately.
:::
:::solution
Attack 20 ms needs full travel, which gives 4000 Hz. A cutoff of 1000 Hz requires only half travel. Reduce the range to two octaves if the lower top frequency is acceptable.
:::
:::

The master meter peaks at −9 dBFS, yet one channel sounds rough. You pull the track fader down and get a quieter version of the same rough sound. Open the channel strip and look for the first point where the waveform changes shape. A perfectly ordinary final reading can hide a serious problem at an earlier stage.

## Read the strip in signal order

:::definition Input trim {#def-trim}
**Trim** is an early gain adjustment. In this channel it follows the source and precedes the insert. Use it to choose how hard the next processor is driven. Adjusting playback trim on an existing file cannot change the microphone preamp level used when the original take was recorded.
:::

:::definition Insert and fader {#def-insert}
An **insert** processes the signal passing through its slot. Here a hard clipper limits samples to the interval from −1 to +1. The **fader** is a later gain stage used to balance this channel against others. In an actual workstation, inspect the processor order and meter tap points before assigning these jobs.
:::

:::example Read four meters
The source peaks at −12 dBFS. Trim adds 8 dB and the fader removes 6 dB. What should each meter say?
:::solution
The source stays at −12. The insert receives −4 dBFS and passes that level unchanged because no sample reaches the clipping boundary. The fader delivers −10 dBFS. The net gain is 2 dB. Each intermediate reading explains part of the journey.
:::
:::

:::theorem Trace a hard limit {#the-chain}
Let the source peak be $P$ dBFS, trim $T$ dB and fader gain $F$ dB. In this model the insert receives $P+T$ dBFS and the output peak is $\min(P+T,0)+F$ dBFS.
:::

:::proof
A constant gain multiplies sample amplitudes, so it adds a fixed number of decibels to their level. The hard clipper replaces magnitudes greater than one with one. The greatest remaining magnitude is therefore the smaller of the input peak and unity. Apply the last gain to that result.
:::

:::widget gain
title: Trace gain through a channel strip
input: -12
trim: 8
fader: -6
caption: Press Compare at the defaults. Raise trim to 18 dB. Read the excess at the insert and the final peak. Lower the fader to −12 dB. At low playback volume, compare Before and After. Set trim to 12 dB to compare the clean and clipped cases at the same final peak.
:::

:::example Same peak, different tone
With a −12 dBFS test tone and a −12 dB fader, compare trims of 12 and 18 dB.
:::solution
At 12, the tone just touches the boundary and leaves at −12 dBFS. At 18, its peak reaches the insert 6 dB over the limit. The flatter crests introduce extra frequency components. The final peak again reads −12 dBFS, while the two waveforms differ.
:::
:::

## Fix the first point of trouble

:::example Turn down the right control
A take peaks at −9 dBFS. Trim is +15 dB and the fader is −10 dB. Keep the final peak at −10 while leaving 3 dB of room at the insert.
:::solution
Set trim to +6 dB so the insert receives −3 dBFS. Set the fader to −7 dB to recover the target output. Confirm the tone as well as the peak because the original clipped version may have sounded denser.
:::
:::

:::example A later overload
The insert receives −2 dBFS and the fader adds 5 dB. Why does the final meter exceed zero?
:::solution
The clipper only acts at its own slot. The later gain produces +3 dBFS in this floating calculation. Reduce a gain before any output that cannot carry the result intact. Check the next bus for additional processing or summing.
:::
:::

:::intuition Make a strip diagram for your session
Choose one of your recorded sounds. Duplicate the track and mute the original. Insert a gain utility, a level-sensitive processor and a second gain utility. Meter just before and after the processor. Reduce the first gain by 6 dB and raise the last by 6 dB. Bypass the processor for one pass, then reactivate it for another. Listen for a change in attack or brightness and log the four readings. Use this procedure to decide whether a new balance should come from the fader or from driving the processor differently.
:::

:::quiz
Which control changes how hard the clipper is driven here?
- [ ] Output monitor volume
- [ ] The final fader
- [x] Input trim
:::solution
Only trim among these choices precedes the insert.
:::
:::

:::warning The hard limit is deliberate
Many floating-point paths carry internal values above unity. Individual processors and fixed-point exports can behave differently. The audition uses an attenuated synthetic tone and excludes your interface and playback chain from its model. Matching peaks still leaves possible differences in loudness.
:::

:::history Channel order on screen
[Ardour’s processor box](https://manual.ardour.org/working-with-plugins/processor-box/) exposes the placement of processors around the fader. A familiar console control becomes a position you can inspect within the signal path.
:::

## Where this leads

Track several channels into one shared destination in [[console/subgroup]].

:::summary
- Meter both sides of a sensitive processor.
- Add gain in dB through linear stages.
- Turning down after clipping leaves the damaged shape.
- Check the next destination for its own limits.
:::

## Exercises

:::exercise Trim {level=1 check="-6"}
A −14 dBFS peak gains 8 dB. Find the new peak in dBFS.
:::solution
Add eight to −14 for −6.
:::
:::

:::exercise Excess {level=1 check="4"}
A −8 dBFS peak gains 12 dB before the clipper. How many dB exceed its limit?
:::solution
The input reaches +4, exceeding zero by four.
:::
:::

:::exercise After clipping {level=1 check="-9"}
The clipper peaks at zero and the fader is −9 dB. Find output peak in dBFS.
:::solution
Zero minus nine gives −9.
:::
:::

:::exercise Target trim {level=2 check="6"}
Find trim in dB to take a −9 dBFS peak to −3 at the insert.
:::solution
The difference is +6 dB.
:::
:::

:::exercise Target fader {level=2 check="-5"}
After the insert a peak is −7 dBFS. Find fader gain in dB for −12 dBFS.
:::solution
The target is 5 dB below the current peak, so use −5 dB.
:::
:::

:::exercise Exchange two gains {level=2}
When do equal opposite changes on either side cancel exactly?
:::solution
They cancel through an ideal linear stage with no clipping or level-dependent processing, apart from numerical rounding.
:::
:::

:::exercise Save a clean version {level=3}
Source −6 dBFS, trim +12 dB, fader −8 dB. Preserve the output peak while reserving 4 dB at the insert.
:::hint
Find the current clipped peak first.
:::
:::solution
The current clipped output peaks at −8 dBFS. Use +2 dB trim and −4 dB fader. Insert input becomes −4 dBFS and the final peak stays at −8.
:::
:::

:::exercise A damaged source {level=3}
The source already has flattened peaks with all inserts bypassed. What should you check?
:::hint
Find the earliest available version.
:::
:::solution
Inspect the original file and any earlier render or recording stage. Restore an undamaged take or record again if necessary. Lowering playback trim changes the size of the flattened peaks only.
:::
:::

You have made two masters of the same original mix. The second uses more limiting and immediately sounds more exciting. Switch back and the first one feels small. Give the two versions equal standing by aligning the excerpt and matching playback loudness after processing. Now listen for the detail that persuaded you in the first place.

## Define the comparison before touching gain

:::definition Reference excerpt {#def-reference}
A **reference excerpt** is a fixed passage against which another pass is judged. Here A and B come from your own performance, with identical musical events. Match start and end points closely. A longer pause at the beginning or a different decay at the end can change what a measurement includes.
:::

:::definition Playback trim {#def-trim}
A **playback trim** is a temporary gain applied after the master has been created. It lets you change the audition level without driving the mastering chain differently. Use separate controls for each print and keep the final monitor control common to both. Record the comparison settings apart from the delivery settings.
:::

:::example Match to the first master
A reads −18 LUFS and B reads −14 LUFS over the same selection. How can you audition B at A’s loudness?
:::solution
B is 4 LU above A. Place −4 dB of gain after B’s processing, leave A alone and recheck the readings. If the same blocks still qualify for the measurement, B now reads −18 LUFS. Store the gain on a monitoring path so it cannot unexpectedly affect an export.
:::
:::

:::theorem Residual loudness difference {#the-match}
With measured loudness $L_A$ and $L_B$, a playback gain $g$ dB on B leaves a difference $L_B+g-L_A$ LU in this model. Set $g=L_A-L_B$ to make the difference zero. A constant gain preserves the internal level differences of each master.
:::

:::proof
Multiplying every sample by the same gain multiplies weighted mean squares by the square of that gain. If the gate retains the same blocks, conversion to a logarithmic level adds $g$ to the measured value. Within B, subtracting any two levels after adding the same $g$ to each leaves their original difference.
:::

:::widget reference
title: Compare two masters fairly
a: -18
b: -14
trim: 0
caption: Save the −18 and −14 LUFS comparison at zero trim. Move Trim B toward −4 dB and watch the residual. Try −5 dB and interpret its sign. Then exchange A and B values. Decide whether lowering the louder master outside this one-trim model would leave more peak headroom.
:::

:::example Overshoot the match
With the initial measurements, B receives −5 dB playback trim. What does the residual show?
:::solution
B becomes −19 LUFS against A at −18. The signed residual is −1 LU. B now plays a little quieter. Raise only the comparison trim on B by 1 dB to reach the model match. Keep the master file itself unchanged.
:::
:::

## Leave room for peaks

:::example A quieter second version
A reads −14 LUFS and B reads −18 LUFS. B peaks at −1 dBTP. What risk comes with raising B to A?
:::solution
The model requests +4 dB, which could place B’s true peak at +3 dBTP in a linear path. Lower A by 4 dB instead, or lower both to a common quieter reference. Check the complete monitoring path for spare headroom.
:::
:::

:::example One section still sounds louder
After matching complete masters, A’s quiet section remains noticeably softer than B’s. Is that evidence of a failed match?
:::solution
A global gain preserves the dynamics already printed into each master. The limiter may have changed B’s internal balance. Check corresponding local readings and listen to the transition into the loud section. A second comparison matched on the quiet excerpt can isolate its tone and noise.
:::
:::

Choose a comparison point away from a click, edit seam or long silence. Let both versions settle into the passage before comparing how they handle the next transition. An instant switch at a strong attack can make a timing mismatch sound like a tonal change.

:::intuition Run a comparison without seeing the labels
Import both prints on a blank timeline. Disable normalisation, automatic tempo matching and existing bus effects. Align a shared transient and confirm that the endings line up. Set up exclusive switching so the two versions never sum. Match levels on a representative excerpt and capture the measurement. Hide track names or have a collaborator switch the passes. Write short observations about attack shape, sustained texture and the turn into the next section. Repeat at a quieter listening level and compare the notes before revealing the versions. Keep a copy of both prints with the comparison record.
:::

:::quiz
Why should comparison gain sit after the limiter?
- [ ] To drive it harder
- [x] To keep the printed limiting decision intact
- [ ] To remove all level differences inside B
:::solution
Gain before a level-dependent stage can change which peaks it controls and for how long.
:::
:::

:::warning The readout predicts a first adjustment
The calculator assumes unchanged gated blocks, a linear gain and no clipping. A large trim can move a block past the absolute gate or exceed playback headroom. Re-measure both files and inspect peaks. Matching LUFS does not guarantee identical perceived loudness in every passage or listening environment.
:::

:::history A measurement and a delivery brief
[EBU R 128](https://tech.ebu.ch/publications/r128/) describes a broadcast loudness recommendation together with other programme descriptors. A temporary comparison reference in a production session is a separate choice. Check the actual destination before setting a delivery level.
:::

## Where this leads

Set exact start and end boundaries for the chosen version in [[print/range]].

:::summary
- Align corresponding excerpts before matching.
- Use a temporary gain after the processed master.
- Reduce the louder version when peak room is limited.
- A global gain preserves the master’s internal contrast.
:::

## Exercises

:::exercise First match {level=1 check="-4"}
A −18, B −14 LUFS. Find B trim in dB.
:::solution
A minus B gives −4.
:::
:::

:::exercise Equal readings {level=1 check="0"}
A and B both read −16 LUFS. Find B trim in dB.
:::solution
No change is needed.
:::
:::

:::exercise Adjusted B {level=1 check="-19"}
B is −14 LUFS and trim −5 dB. Find new LUFS.
:::solution
Add the trim to obtain −19.
:::
:::

:::exercise Residual {level=2 check="1"}
A −18, B −14 LUFS, trim −3 dB. Find residual in LU.
:::solution
Adjusted B is −17, one LU above A.
:::
:::

:::exercise Positive match {level=2 check="3"}
A −16 and B −19 LUFS. Find B trim in dB.
:::solution
B needs +3 dB in the model.
:::
:::

:::exercise Lower peak {level=2 check="-5"}
A peak of −1 dBTP receives −4 dB of gain. Find new dBTP.
:::solution
It falls to −5 dBTP.
:::
:::

:::exercise A shared quiet target {level=3}
A −15 and B −12 LUFS should both play at −19 LUFS. Find both trims and the change in their gap.
:::hint
Subtract each current value from the common target.
:::
:::solution
Apply −4 dB to A and −7 dB to B. Their initial 3 LU difference becomes zero if gate membership remains stable.
:::
:::

:::exercise Different sections {level=3}
Two files match on the loud section, but one is 5 LU louder on the quiet section. Can a single constant trim match both sections simultaneously?
:::hint
A constant trim changes all sections together in the model.
:::
:::solution
No. Correcting the quiet passage alone with a global trim would create a 5 LU difference in the loud one. This reveals a difference in internal dynamics. Compare the sections independently and document it.
:::
:::

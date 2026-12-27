The last test of this project is simple. Imagine the recipient opens a blank timeline, reads your handoff note and imports the audio. Can they find the right version, reproduce your balance and hear the last decay without guessing how you built it? Plan the folder around that first playback. Your own future self may be its first user.

## Write a brief for a small original production

:::definition Delivery set {#def-package}
A **delivery set** contains the agreed files for one version of a project. Here the audio set consists of a stereo master and aligned stereo group stems. The lab assumes packed 24-bit integer PCM at 48 kHz. Save an additional text manifest and any agreed editable session separately. Their sizes are outside the audio calculation.
:::

:::definition Manifest {#def-manifest}
A **manifest** tells the recipient what to open and how to check it. List each file name, role, version, channel layout, rate, bit depth, start reference, frame count and expected duration. State whether summing stems recreates the delivered master or a mix before common processing. Identify any shared return and explain where it is printed.
:::

Use your own recordings for a sixteen-bar miniature in 4/4. Let a pulse establish time, add a quieter sustained texture and give one accent a clear arrival. Remove one part for a short contrast and restore it for the ending. Place a room return on a fourth group. The four stems will be pulse, texture, accent and room. Keep the master separate from the four tracks that reconstruct the mix.

:::example A common clock
At 120 BPM, how long is a sixteen-bar arrangement with two seconds reserved for its final tail? How many files should be in the audio set?
:::solution
Each four-beat bar takes two seconds. Sixteen bars take 32 seconds. Add two seconds for a common 34-second length. The master and four stems make five audio files. Even a stem that falls silent halfway through retains the complete duration.
:::
:::

:::theorem Estimate uncompressed payload {#the-budget}
For $B$ bars in 4/4 at $T$ quarter beats per minute with tail $S$ seconds, duration is $t=240B/T+S$. Use $N=\operatorname{round}(48000t)$ sample frames. For $K$ group stems plus one master, the total PCM payload is $6N(K+1)$ bytes.
:::

:::proof
Each bar contains four beats of $60/T$ seconds each. Add the extra tail once per file and convert the resulting duration into the nearest whole frame count. Each packed 24-bit sample uses three bytes and a stereo frame contains two samples. Multiply the six bytes per frame by frames per file and by file count.
:::

:::widget handoff
title: Deliver a project another person can reopen
bars: 16
tempo: 120
stems: 4
tail: 2
caption: Save sixteen bars, 120 BPM, four stems and a two-second tail. The purple row is the master, blue rows are groups and green marks the common tail. Add two stems and inspect which numbers change. Restore four and slow the tempo to 100 BPM. Predict the new duration before reading it.
:::

:::example Check the first package size
How much raw audio should the default package contain?
:::solution
Each file contains $34\times48000=1632000$ frames. Six bytes per frame gives 9792000 bytes or 9.792 decimal MB per file. Five files total 48.96 MB. This provides a useful order-of-magnitude check when one export appears unexpectedly small.
:::
:::

## Make a revision reproducible

:::example An extra pair of stems
The recipient wants the pulse and texture each split into two groups. Does the duration change, and what is the new total?
:::solution
Replace each original group with its two parts. There are now six stems and one master. Each still lasts 34 seconds. The total payload is $7\times9.792=68.544$ MB. Update the manifest and remove superseded groups from the new delivery set to avoid accidental doubling.
:::
:::

:::example A slower revision
At 100 BPM with the same sixteen bars and two-second tail, what needs to be regenerated?
:::solution
The arrangement now lasts 38.4 seconds before its tail and 40.4 seconds overall. Each file needs 1939200 frames. Re-render every group and the master over the new shared range. Recheck tempo-synchronised effects and tail length. Preserve the previous delivery under its original version number.
:::
:::

:::intuition Pass the blank-session test
Create a versioned folder with separate Master, Stems and Notes directories. Use a shared project and version prefix on each file. In the note, give the tempo, metre and exact common start. State whether the master has additional processing and identify the return. Copy the delivery set to a fresh location. Import only those files into an empty session. Play the master alone, then mute it and play the stem sum. Compare the opening, the densest overlap, the transition and the final decay. Record any expected difference and resolve unexplained ones. If an editable session is included, reopen its collected copy and check for missing media and unavailable plug-ins.
:::

:::quiz
What should play during a reconstruction check?
- [x] Only the intended stem set
- [ ] The master and every stem together
- [ ] Every previous version at once
:::solution
The master is the separate comparison reference. Including it in the sum would add another copy of the production.
:::
:::

:::warning Storage estimates cover PCM only
File headers, metadata, alignment padding, session media and alternate mixes need additional space. The calculation assumes constant tempo, no lead-in beyond the stated bars, stereo packed samples and an identical range for every file. Confirm the actual frame count if the workstation chooses a different endpoint rounding rule.
:::

:::history Metadata inside Broadcast Wave files
The [EBU account of Broadcast Wave version 2](https://tech.ebu.ch/news/broadcast-wave-files-second-coming-24may11) describes adding loudness information to the format in 2011. A readable manifest remains useful when software exposes only some of the embedded fields.
:::

## Where this leads

For the next revision, revisit the media collection plan in [[studio/collect]] and the stem comparison in [[print/stems]]. Keep the verified package as the starting reference for what changed.

:::summary
- One version has one agreed file list.
- The master is separate from the reconstruction sum.
- PCM size follows frame count, channel count and sample width.
- Verify the copied package in an empty session.
:::

## Exercises

:::exercise File count {level=1 check="5"}
Four stems plus one master make how many audio files?
:::solution
Four plus one gives five.
:::
:::

:::exercise Stereo frame {level=1 check="6"}
How many bytes are in one packed 24-bit stereo frame?
:::solution
Two three-byte samples give six bytes.
:::
:::

:::exercise Body duration {level=1 check="32"}
At 120 BPM in 4/4, how many seconds do sixteen bars occupy?
:::solution
Each bar lasts two seconds, giving 32.
:::
:::

:::exercise Frames per print {level=2 check="1632000"}
At 48 kHz, how many frames in 34 seconds?
:::solution
Multiply 48000 by 34 to get 1632000.
:::
:::

:::exercise Payload {level=2 check="9.792"}
Find decimal MB for 1632000 frames at six bytes per frame.
:::solution
Divide 9792000 bytes by one million for 9.792 MB.
:::
:::

:::exercise Revised clock {level=2 check="40.4"}
Sixteen 4/4 bars at 100 BPM plus two seconds of tail. Find total seconds.
:::solution
Each bar lasts 2.4 seconds. Add two to 38.4 for 40.4.
:::
:::

:::exercise A transfer budget {level=3}
At the default 34 seconds per file, fit as many stems and one master as possible within 60 decimal MB of PCM. How many stems fit?
:::hint
Divide by one file’s payload, then reserve a master.
:::
:::solution
Six files use 58.752 MB and seven use 68.544 MB. Reserve one of six slots for the master, leaving five stems. Budget additional space for the actual container files.
:::
:::

:::exercise A broken reopening {level=3}
The project opens on the production computer but loses a texture from the copied folder on another machine. The stem still plays. How do you repair the handoff?
:::hint
A rendered stem can work while an editable source is missing.
:::
:::solution
Check external file references and required instruments. Collect the original source media into the project, relink it and verify the copied session without the original search paths. Include the verified audio print as a fallback and document any remaining software dependency.
:::
:::

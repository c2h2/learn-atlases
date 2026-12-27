The camera sees a hand close a small slate beside a prop. A recorder across the table hears a short crack. Both files start at zero in the editor, yet the crack comes appreciably late when you play them together. The camera and the recorder started at different moments. Which mark should move, how far, and how will the next editor know what you did?

Use an independent practice take for this exercise. A slate would be helpful when recording a practical latch for a sound proposal for *The Last Lamp*. The silent animation itself has no slate. Save any synchronised practice material separately from the reference film.

## Name one event in two files

:::definition Clap frame {#def-clap}
The **clap frame** is the chosen picture frame representing contact between the sticks. Step forward from the last clearly open frame. For this exercise mark the start of the first frame in which the sticks appear closed. Number the first frame zero and assume exactly 24 frames per second.
:::

:::definition Transient marker {#def-transient}
A **transient marker** identifies a short event in the sound recording. Zoom in around the clap. Check whether the abrupt onset, the largest peak and a later reflection occupy different times. The lab supplies an audio peak time as the reference. Its blue waveform is illustrative. In a real take write down which feature you marked.
:::

:::example Count from the head
A trainee counts 25 displayed frames up to and including contact. What time appears on the picture ruler?
:::solution
The first frame begins at zero. Contact is frame 24, starting at $24/24=1$ second. Only 24 complete frame periods precede that mark. Calling it frame 25 would introduce an extra 41.67 ms.
:::
:::

## Keep a signed measurement

:::theorem Audio correction {#the-shift}
For clap frame $f$ and audio time $a$ in milliseconds, the measured difference is $D=a-1000f/24$. At 48 kHz move audio by $-48D$ samples, rounded to the nearest available sample. A negative move places the audio earlier.
:::

:::proof
One millisecond holds 48 samples at 48,000 samples per second. After a move of $s$ samples the audio mark lies at $a+s/48$ milliseconds. Equating this to the picture time and solving for $s$ reverses the measured sign. A complete picture frame here spans exactly 2,000 audio samples.
:::

:::widget slate
title: Synchronise a slate
frame: 24
ms: 1120
caption: Leave Picture frame at 24 and move Audio peak from 1120 to 1000 ms. Predict where the two dashed markers will meet. Then try 980 ms. The required move should switch from negative through zero to positive. Change Picture frame by one and check the 2,000-sample step.
:::

:::example A late recording
Picture contact appears at frame 24 and the crack at 1120 ms. The editor only offers whole-frame moves in its current mode. What is lost by choosing the closest one?
:::solution
The difference is +120 ms, or 2.88 frames. Moving audio earlier by three frames removes 125 ms, leaving it 5 ms early. For the precise reference move earlier by 5,760 samples. Keep the full recording available before trimming the head.
:::
:::

:::example Reverse the sign
Picture contact is frame 36. A nearby microphone gives a marker at 1450 ms. Should the editor pull the sound toward the head?
:::solution
Picture time is 1500 ms. Audio is 50 ms early. Delay it by 2,400 samples. Recalculate the two positions after moving. Both marks now fall at 1500 ms.
:::
:::

## Check the event you actually care about

:::example The second click disagrees
After aligning the slate, the visible latch release occurs 12 seconds later. Its click still seems late. Should you slide the entire recording again?
:::solution
First inspect the latch frame by frame. A release can be followed by a second impact. Check a few unambiguous events at increasing distances from the head, using the same feature in each. A systematic increase suggests a timing problem. An isolated discrepancy calls for an event-specific explanation.
:::
:::

:::intuition Hand off a linked take
Make a copy of a short practice take. Write a sheet with camera clip, recorder file, take number, picture rate, sample rate, marker convention, measured difference and applied move. Shift the audio in a working timeline and link it to the picture. Copy the linked pair to a second timeline. Check the clap, a central action and a final tap there. Hide the waveform and review once at normal speed. Ask a partner to reproduce your result from the originals using only the sheet.
:::

:::quiz
A difference of +20 ms requires which audio move?
- [ ] Delay 20 ms
- [ ] Advance 20 frames
- [x] Advance 960 samples
:::solution
A positive difference means audio is late. Multiply milliseconds by 48 to get samples.
:::
:::

:::warning Measurement precision has limits
An exposure covers an interval. Blur can hide exact contact, sound takes time to reach a distant microphone and a compressed proxy can have its own timing behaviour. Sample-accurate movement does not establish the physical instant of contact to a single sample.
:::

:::history Separate objects in the archive
A [Library of Congress account](https://blogs.loc.gov/now-see-hear/2016/03/10th-orphan-film-symposium-april-6-9-2016-early-film-sound/) recalls how a transfer of a wax cylinder joined an already preserved film in work on the Dickson experiment. A clear link between sound and picture can matter long after the original recording session.
:::

## Where this leads

Compare the first and last markers of a long take in [[sound/drift]].

:::summary
- Name the same physical event in the two files.
- The first frame begins at zero.
- Measure audio minus picture and reverse its sign for the move.
- Verify a linked copy at more than one point.
:::

## Exercises

:::exercise A short leader {level=1 check="500"}
What is the start time of frame 12 in ms?
:::solution
Twelve frames at 24 fps take half a second, or 500 ms.
:::
:::

:::exercise Sample interval {level=1 check="48"}
How many samples occupy one millisecond at 48 kHz?
:::solution
Divide 48,000 by 1,000 for 48.
:::
:::

:::exercise Signed difference {level=1 check="-30"}
Picture at 1000 ms, audio at 970 ms. Find $D$ in ms.
:::solution
Subtract 1000 from 970 for −30.
:::
:::

:::exercise Correct an early clap {level=2 check="1440"}
Find the signed sample move for that −30 ms difference.
:::solution
Delay by $30\times48=1440$ samples.
:::
:::

:::exercise New picture mark {level=2 check="-4800"}
At frame 48 with audio at 2100 ms, what signed sample move aligns the marks?
:::solution
Picture at 2000 ms means audio is 100 ms late. Move −4,800 samples.
:::
:::

:::exercise Two peaks {level=2}
The largest peak arrives 9 ms after a clear initial attack. How can another editor repeat your mark?
:::solution
Specify onset or peak and write its exact sample position relative to the source file start.
:::
:::

:::exercise A frame discrepancy {level=3}
Two sheets for one take differ by exactly 2,000 samples. What would you inspect first?
:::hint
Convert the sample difference to frames.
:::
:::solution
Compare the displayed frame index and the convention for contact. At these rates one frame spans 2,000 samples, so one-based counting or choosing a neighbouring frame could explain the difference.
:::
:::

:::exercise A late slate {level=3}
Only a tail clap is visible. Design a check before cutting the head of the take.
:::hint
The reference need not occur first.
:::
:::solution
Align the tail using the same signed rule. Find an independent visible impact near the head and measure its residual. Preserve both marks, the take identifier and any uncertainty if no suitable impact exists.
:::
:::

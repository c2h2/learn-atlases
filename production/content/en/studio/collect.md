You save a session to a portable drive. The file opens at home and every clip is in the right place, yet three tracks are silent and several rectangles say that media is missing. The session has remembered your decisions perfectly. Its trouble is finding the sounds those decisions refer to. Before copying the folder again, identify the things a second computer must be able to find.

## Count source files separately from regions

:::definition Source file and region {#def-source}
A **source file** contains recorded or rendered sound. A **region** is an instruction to use some of that file at a particular place. A region can have its own trim, gain or fades. Several regions may point to exactly the same underlying bytes.
:::

:::definition External dependency {#def-dependency}
An **external dependency** is something needed to reproduce a session that resides outside the copy you intend to move. A link to a desktop recording can work beautifully on the original machine. A second computer may have neither the file nor the same folder structure.
:::

An edit can hide this distinction. Split one ten-second recording into five pieces, reverse their order on the timeline and mute one. If the DAW records those changes as edit instructions, you still have one source dependency. Export each piece into a new file and reimport it, and the new regions can now depend on five separate files.

:::example One recording, many uses
A tap from the desktop appears twelve times. A long room sound from the project folder plays once. How many files must be collected from outside?
:::solution
Collect one tap recording and redirect every use to the local copy. Keep the room file in the folder too. Two distinct sources support thirteen regions.
:::
:::

:::theorem Count the parts that will fail {#the-links}
Suppose $E$ external sources each support $r$ regions and the copy budget is $B$ distinct sources. If every copied file is correctly relinked, the number of affected regions is $r\max(0,E-B)$.
:::

:::proof
Only the smaller of the budget and the external count can actually be copied. Subtract that number from $E$. Each missing file affects all its uses, so multiply by $r$. When reuse varies, add the actual reference counts of the missing files.
:::

:::widget collect
title: Reopen the project somewhere else
outside: 7
copied: 4
reuse: 3
caption: Four local recordings are already available. Choose Compare with seven outside files and space to copy four. Raise the regions per source from three to six. Then raise the copy budget past seven. Find the first setting that leaves no external links.
:::

:::example A partial copy
At the initial settings, how many distinct files and regions would be available without the external drive?
:::solution
The four original local files and four collected files give eight usable files. With three uses each, 24 regions work. Three remaining files account for nine unavailable regions.
:::
:::

## Prove that the copy stands on its own

Choose a fresh project directory with a version name. Use your DAW’s media manager to list externally referenced recordings. Collect them into the new directory and save the session there. Copying a file in a file manager can leave the original absolute path in the session. Check the reported paths again after saving.

:::example A misleading green light
The copied session plays without warnings on the same computer. What observation would make this a stronger test?
:::solution
Reopen the copy where the original external folder cannot be reached, such as a second computer. Verify the media manager now points inside the collected project. A successful test on the first computer could have used the old files.
:::
:::

:::example An instrument survives as silence
The recording list is complete. A sampled instrument opens with missing content. What should accompany the editable track?
:::solution
Render a separate audio track from your original performance on the working system. Preserve the editable events, document the instrument version and identify the required library. Check the rendered fallback with the instrument disabled to avoid double playback.
:::
:::

:::quiz
Which action verifies the session links to a portable copy?
- [ ] Rename the session
- [x] Open with the original location unavailable and inspect paths
- [ ] Count coloured clips
:::solution
The test removes the original location as a possible source of sound.
:::
:::

:::intuition A non-destructive handoff drill
Use a small session made from two recordings of your own. Import one from outside and reuse it three times. Save a version, collect into a new folder and make a stereo reference. On a second system, or in a separate test environment without access to the originals, inspect the first and last use of each recording. Compare timing, fades and duration against the reference. Keep a note of every manual repair and repeat the test from a fresh copy.
:::

:::warning A file count has limits
The diagram assumes four local sources and equal reuse. A budget here counts files. Actual transfer space depends on bytes, and successful audio collection does not install plug-ins or preserve external hardware settings. Keep the working originals intact throughout the test.
:::

:::history A different project package
[Audacity 3.0](https://www.audacityteam.org/changelog/3.0.0/) moved its project data into one AUP3 file in 2021. Compare this with the multiple directories in an [Ardour session](https://manual.ardour.org/working-with-sessions/whats-in-a-session/) before deciding what to send.
:::

## Where this leads

Learn how regions refer to recorded sound in [[edits/handles]]. Plan a complete delivery in [[print/handoff]].

:::summary
- Many regions can refer to one sound file.
- Collect media and verify the saved paths.
- Test without access to the original location.
- Keep an audio fallback for fragile instrument setups.
:::

## Exercises

:::exercise Count the sources {level=1 check="5"}
Four local files and one outside file each play twice. How many distinct sources are present?
:::solution
There are five sources regardless of reuse.
:::
:::

:::exercise Remaining links {level=1 check="3"}
Six external files are needed. Three are collected and relinked. How many remain external?
:::solution
Six minus three leaves three.
:::
:::

:::exercise Reused edits {level=1 check="12"}
Three missing sources each support four regions. How many regions are affected?
:::solution
Multiply three by four to get twelve.
:::
:::

:::exercise Unused budget {level=2 check="0"}
Five external sources each support six edits. The budget covers eight files. How many regions remain affected after correct collection?
:::solution
All five fit, leaving zero broken references.
:::
:::

:::exercise Paths look wrong {level=2}
Why can a file inside the new folder remain unused?
:::solution
The session can still point to the old path. Relink the reference and save the updated version.
:::
:::

:::exercise Unequal reuse {level=2 check="10"}
Missing sources support one, seven and two regions respectively. Count the affected regions.
:::solution
Add the actual counts for a total of ten.
:::
:::

:::exercise Prioritise a rescue {level=3}
Three equally sized sources serve two, five and nine regions. You can collect only two now. Minimise broken regions and explain the remaining risk.
:::hint
Maximise the number of uses you preserve.
:::
:::solution
Collect the sources used nine and five times. Two regions remain missing. Their musical importance may be great even though their count is small. Label the copy incomplete.
:::
:::

:::exercise A doubled sound {level=3}
The second computer has the instrument after all. Opening the handoff makes one part louder. Design a check before moving its fader.
:::hint
Trace the editable and printed routes independently.
:::
:::solution
Mute the fallback audio, then swap to the fallback alone. If either version matches the reference separately, preserve both and mark one inactive by default.
:::
:::

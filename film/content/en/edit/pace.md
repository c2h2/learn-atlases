You have twelve seconds and six shots. One editor suggests giving each two seconds. Another wants three quick observations followed by three long holds. A third alternates short and long views. All three can report the same average shot length. Which version lets a viewer spot the dark beacon before the cart hesitates?

Use the lab as a compressed timing study of the six story beats. Its twelve-second budget is independent of the 24-second reference animation. The study deliberately changes how much action occupies each second. Treat the panels as a way to test a question about attention before spending time redrawing or retiming a shot.

## Count shots and boundaries separately

:::definition Average shot length {#def-average}
For a gapless sequence of hard cuts, **average shot length** is the sum of displayed shot durations divided by the number of shots. Six consecutive shots have five internal cuts. Use actual displayed lengths, including holds. The average reports a time budget per shot without locating any specific cut.
:::

:::definition Adjacent duration change {#def-change}
An **adjacent duration change** occurs whenever two neighbouring shots have different lengths. Count it once regardless of whether the next shot is longer or shorter. The lab excludes the jump from the end back to the beginning when playback loops. This count captures alternation while discarding the size of each difference.
:::

:::example An evenly timed pass
Six shots each last 48 frames. At 24 fps, how many picture cuts and how many adjacent length changes occur inside the sequence?
:::solution
The 288 frames last twelve seconds. Five cuts join the six shots, at two, four, six, eight and ten seconds. Each neighbouring pair has equal lengths. The change count is zero even though the image changes five times.
:::
:::

## Redistribute a fixed budget

:::theorem A constant mean under redistribution {#the-fixed}
Shorten three shots by $d$ frames each and lengthen the other three by $d$ each. The mean stays 48 frames. For positive $d$, alternating the lengths creates five adjacent changes. Grouping the shorts first creates one.
:::

:::proof
The total is $3(48-d)+3(48+d)=288$ frames. Permuting the same lengths also preserves their total. In the alternating order each of the five internal boundaries separates different lengths. In the grouped order only the boundary between shots three and four does so. When $d=0$ both counts collapse to zero.
:::

:::widget pace
title: Pace beyond the average
spread: 16
group: 0
caption: Set Shorten three shots to 16. With Group short shots off, predict 128 frames for the opening three. Turn grouping on and replay. The fourth view should now arrive at four seconds. Try 36 and watch whether the first three shots still give you time to locate the important objects.
:::

:::example Two equal sets of lengths
At $d=16$, compare the start of shot four in the alternating and grouped versions.
:::solution
Short shots last 32 frames and long shots 64. Alternating gives $32+64+32=128$ frames, about 5.33 seconds. Grouping gives $32+32+32=96$ frames, or four seconds. The decision shot arrives 32 frames earlier with no change to the finish.
:::
:::

:::example Same change count, different jumps
Two alternating versions use $d=2$ and $d=36$. Does the count of five tell a reviewer how abrupt the shifts are?
:::solution
The first jumps between 46 and 50 frames, a four-frame difference. The second jumps between 12 and 84 frames, a 72-frame difference. Include the lengths or a difference trace when discussing the scale of the alternation.
:::
:::

## Return to the story question

:::example The reference has another rhythm
The approved shot lengths are 96, 72, 96, 96, 96 and 120 frames. What would the lab's two statistics report for those numbers?
:::solution
The total is 576 frames. The mean is 96 frames or four seconds. Length changes occur at A/B, B/C and E/F, giving three. C, D and E occupy the same time yet contain different demands on attention. Watch the approaching ferry, the hesitation and the transfer separately.
:::
:::

:::intuition Run a first-viewing test
Prepare two timing strips with the same six pictures in the same order. Vary only their durations. Show each version to a different first-time viewer if possible. Ask them to retell the action before naming the beacon yourself. Mark when the ferry became a concern and whether the last view lasted long enough to recognise the empty cart. If viewers miss the dark beacon, give that observation more time and recover the frames from a hold they found redundant. Retest with the new boundaries written down.
:::

:::quiz
Which statistic distinguishes the two orders when the shortening amount is positive?
- [x] Number of adjacent duration changes
- [ ] Total running time
- [ ] Mean shot length
:::solution
The lengths are redistributed in order. Their sum and count remain fixed.
:::
:::

:::warning The eye also follows motion within a shot
A held view can contain a rapid action. A quick cut to a familiar landmark may be easy to read. The strips omit sound, eye movements, prior familiarity and many staging choices. Use them to choose comparisons and let viewing evidence guide the revision.
:::

:::history Studying pace across film history
The study [The evolution of pace in popular movies](https://pmc.ncbi.nlm.nih.gov/articles/PMC5256470/) examines multiple features of films across time, including shot duration and movement. It offers a way to ask how the location of faster passages matters within a film.
:::

## Where this leads

Inspect the frame sampling behind a speed change in [[edit/retime]].

:::summary
- Six shots have five internal cuts.
- Changing order alone can alter the arrival of a story beat.
- Mean length and adjacent changes describe different features.
- Test comprehension as well as timing.
:::

## Exercises

:::exercise Total budget {level=1 check="288"}
At 24 fps how many frames fill twelve seconds?
:::solution
Twelve times 24 gives 288.
:::
:::

:::exercise Per shot {level=1 check="48"}
Find the mean in frames for 288 frames across six shots.
:::solution
Divide by six for 48.
:::
:::

:::exercise Internal cuts {level=1 check="5"}
How many internal cuts connect six distinct consecutive shots?
:::solution
Six minus one gives five.
:::
:::

:::exercise A longer hold {level=2 check="72"}
At $d=24$, how long is one long shot in frames?
:::solution
Add 24 to 48 for 72.
:::
:::

:::exercise Grouped opening {level=2 check="3"}
With $d=24$ and grouping on, when does shot four start in seconds?
:::solution
Three shots of 24 frames span three seconds.
:::
:::

:::exercise All equal {level=2 check="0"}
At zero shortening, how many adjacent duration changes occur in grouped mode?
:::solution
All lengths coincide, giving zero.
:::
:::

:::exercise Solve for the opening {level=3}
Choose a grouped setting where the first three views occupy 4.5 seconds.
:::hint
Convert the target to frames first.
:::
:::solution
The target is 108 frames. Divide by three for 36 per short shot. Set $d=48-36=12$.
:::
:::

:::exercise Same count, other direction {level=3}
Reverse a grouped list of three short then three long views. What remains the same, and what changes?
:::hint
Look at the sign of the middle change.
:::
:::solution
Mean, total and one adjacent change survive. The opening becomes longer and the closing group quicker. The same transition count can describe acceleration or deceleration.
:::
:::

A final tap rings out, and the delay keeps answering after the source track ends. The first export cuts off a repeat. A second export has several unnecessary seconds of silence. To choose a more useful endpoint, estimate which repeats will still matter, locate the last of those attacks and leave enough time for its own decay.

## Choose a starting tap for the count

:::definition Feedback fraction {#def-feedback}
**Feedback** sends part of a delayed output back into the delay input. Let $r$ be the amplitude fraction passed on each trip around that loop. Start the ruler at an initial tap, numbered zero, with reference level 0 dB. Each later tap has crossed the loop once more than its predecessor.
:::

:::definition Counting floor {#def-floor}
A **counting floor** is a relative level chosen for planning. A repeat at or above the floor is counted. The initial tap is excluded. A lower floor includes fainter repeats. Real audibility depends on what else is playing, the sound’s spectrum and the listening conditions. Choose a floor to test in context.
:::

:::example Follow three trips
Feedback is 50 percent and taps are 250 ms apart. Find the times and amplitudes of the next three taps relative to the reference.
:::solution
The first occurs at 250 ms with amplitude 0.5. The second occurs at 500 ms with amplitude 0.25. The third occurs at 750 ms with amplitude 0.125. Each interval removes the same fraction of what remained. The amount lost in absolute amplitude gets smaller.
:::
:::

:::theorem Count the last repeat above the floor {#the-floor}
For $0<r<1$ the change per pass is $g=20\log_{10}r$ dB. With a negative floor $F$ dB the last counted repeat is $N=\lfloor F/g\rfloor$. With tap spacing $D$, its onset is at $ND$ after the initial tap. At zero feedback the model counts no further taps.
:::

:::proof
After $n$ passes the amplitude ratio is $r^n$, giving relative level $ng$ dB. To remain in the count require $ng\geq F$. Dividing by negative $g$ reverses the inequality, giving $n\leq F/g$. Only whole repeat numbers occur, so round the upper bound down.
:::

:::widget feedback
title: Predict how many echoes remain
gain: 50
delay: 250
floor: -36
caption: Save 50 percent feedback, 250 ms delay and a −36 dB floor. Count the purple columns above the orange line. Move the floor to −60 dB, then change feedback to 75 percent. Listen quietly to the first three seconds. Use the graph to follow repeats that extend beyond the preview.
:::

:::example The sixth tap misses the boundary
Why does the initial setting count five repeats when a rough 6 dB loss suggests six?
:::solution
A half-amplitude step is about −6.0206 dB. The fifth repeat is −30.103 dB and the sixth about −36.124 dB, just below the floor. Carry the unrounded result into the count. The last counted onset is 1250 ms after the initial tap.
:::
:::

## Convert a count to a render boundary

:::example Include the body of the last repeat
Keep the initial delay and feedback. Suppose a different source has 90 ms of useful decay. What is the minimum planned end after the reference tap?
:::solution
Add the 90 ms body to 1250 ms for 1340 ms. Inspect a longer render before trimming there. If the reference tap is the first wet echo, also include its initial delay from the source when measuring from the source onset.
:::
:::

:::example A longer tail with the same rhythm
Keep 250 ms spacing and a −36 dB floor. Change feedback to 75 percent. What is the new last counted onset?
:::solution
Each pass loses about 2.499 dB. Fourteen repeats meet the floor, ending the count at 3500 ms. The rhythm of the repeats is unchanged. The three-second preview stops before the end of this count.
:::
:::

A lower return fader changes how every repeat sits in the mix, including the reference. If it sits outside the feedback loop, it leaves the ratios between successive repeats unchanged. Adjust the return and feedback separately when deciding between a quieter first echo and a shorter run of echoes.

:::intuition Record a return by itself
Place an isolated original sound on a track and send it once to a delay. Choose wet only on the return. Record or render the return with generous space afterward. Mark its first wet attack as tap zero, then measure the following tap levels at equivalent points. Estimate the actual loss per trip. A change in tone or uneven loss may indicate filtering, modulation or saturation in the feedback path. Set a candidate end from the count and listen to the final seconds of the full mix through silence.
:::

:::quiz
Which change doubles the last counted time without changing the count?
- [x] Double tap spacing
- [ ] Double the feedback fraction
- [ ] Raise the floor
:::solution
Spacing determines when each repeat arrives. The ratio and floor determine how many count.
:::
:::

:::warning The reference tap may already be delayed
Zero feedback can still give a first wet echo on an ordinary delay. This lab starts at that tap and counts only later recirculations. It assumes constant feedback below unity, no other input, no colour change and separate attacks. The counting line has no effect on playback level.
:::

:::history A repeating path on tape
The [BOSS history of delay pedals](https://articles.boss.info/echoes-in-time-the-history-of-boss-delay-pedals/) places compact delay designs in the longer history of echo devices. The constant fraction here isolates one feature of a repeating signal path.
:::

## Where this leads

Route successive taps to alternate sides in [[space/pingpong]].

:::summary
- Number the initial tap zero.
- Each pass multiplies amplitude and adds a dB change.
- Round the count only after calculating the precise loss.
- Add the final sound’s own duration to its onset.
:::

## Exercises

:::exercise Second repeat {level=1 check="0.25"}
At 50 percent feedback find the second repeat’s amplitude fraction.
:::solution
Half times half gives 0.25.
:::
:::

:::exercise Third time {level=1 check="750"}
Spacing is 250 ms. When in ms is repeat three?
:::solution
Three intervals give 750 ms.
:::
:::

:::exercise No recirculation {level=1 check="0"}
Feedback is zero. How many taps follow the initial one?
:::solution
No later taps return.
:::
:::

:::exercise Boundary {level=2 check="5"}
At 50 percent feedback, how many repeats meet −36 dB?
:::solution
Five. The sixth is slightly below −36 dB.
:::
:::

:::exercise Lower floor {level=2 check="9"}
At 50 percent feedback, how many meet −60 dB?
:::solution
Nine. The tenth is about −60.21 dB.
:::
:::

:::exercise Quarter feedback {level=2 check="2"}
At 25 percent feedback, how many repeats meet −36 dB?
:::solution
Each loses about 12.04 dB, so two qualify.
:::
:::

:::exercise Beyond the preview {level=3}
At 75 percent feedback, 250 ms delay and −60 dB floor, find the last counted onset.
:::hint
Use the exact per-pass logarithm.
:::
:::solution
The 24th repeat is about −59.97 dB. The next is below the floor. Twenty-four intervals give six seconds from the reference.
:::
:::

:::exercise Start at the dry sound {level=3}
The first wet tap arrives 200 ms after dry. Five further repeats are 200 ms apart, each lasting 80 ms. Find the planned end from dry.
:::hint
Distinguish the source from tap zero.
:::
:::solution
Include the first delay plus five more intervals and the last body. The result is $200+1000+80=1280$ ms.
:::
:::

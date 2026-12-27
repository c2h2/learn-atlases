Two marks split a beat into equal halves. Move the second mark a little to the right, keeping the start of the next beat exactly where it was. You have made one gap longer and the next shorter. The whole bar still reaches its end at the same time. That small bargain between neighbouring intervals is the basis of this swing experiment.

## Declare the pair before giving a percentage

:::definition Swing pair {#def-pair}
A **swing pair** is a span split into two onset intervals. Here the first attack is on the beat, the second is movable and the next beat closes the pair. The two nominal eighth notes together occupy one quarter-note beat. Each attack can have its own sounding duration.
:::

:::definition First-gap share {#def-share}
The **share** is the fraction of the pair spent waiting for the second onset. A share of 50% divides the pair evenly. At 60%, the first interval occupies six tenths of the beat and the second the remaining four tenths.
:::

The lab labels the upper row Straight and the lower row Swung. Read the division between the coloured blocks as an attack time. Their shared right edge marks the next beat, so any change in the second attack has to be absorbed within the row.

:::theorem A delay paid back within the pair {#the-swing}
For a pair lasting $P$ milliseconds and first share $u$ written as a fraction, the two gaps are $uP$ and $(1-u)P$. The second attack moves by $(u-0.5)P$ from its straight position. The ratio of the gaps is $u/(1-u)$.
:::

:::proof
The first gap ends at $uP$. Subtract the old halfway point to find the delay. Subtract the first gap from the whole to find the second. Dividing one gap by the other cancels $P$, explaining why the ratio survives a tempo change.
:::

:::example A 60% pair
At 120 BPM compute both gaps and the second attack’s displacement.
:::solution
The beat lasts 500 ms. The first gap is 300 ms, the second 200 ms. The second attack arrives 50 ms after the straight midpoint. The 300 to 200 ratio reduces to three to two.
:::
:::

:::widget swing
title: Swing a pair of steps
tempo: 120
share: 60
caption: Compare at 60% and 120 BPM. Lower the tempo to 80. Which readout stays the same? Try 50% and 75% at 80 BPM and follow the pin on the lower row relative to the upper one.
:::

:::example Same ratio, more time
At 80 BPM, how much later does the second attack arrive than the straight midpoint with a 60% share?
:::solution
The beat is 750 ms long. A tenth of it is 75 ms. The two intervals are 450 and 300 ms. The ratio remains three to two, although the physical delay has grown by 25 ms.
:::
:::

:::example The triplet reference
Where would the second attack fall to give an exact two-to-one ratio at 100 BPM?
:::solution
Split 600 ms into three 200 ms parts. Wait for two of them, or 400 ms. The share is $2/3$, approximately 66.67%. The slider moves by half a percentage point, so 66.5% gives 399 ms.
:::
:::

## Transfer the timing to an editor

:::example A finer pair
Keep 120 BPM and 60% but swing pairs of sixteenth notes. What should the delay be?
:::solution
Two sixteenths span half a beat, or 250 ms. A tenth of this pair is 25 ms. Entering 50 ms by habit would produce a 70% share in the shorter pair.
:::
:::

Consider the sounds surrounding the moved attack. A dry click makes the timing easy to judge, while a slow swell can make the same displacement hard to hear. Use one source for the first comparison and change the sound only after deciding how the spacing should feel.

:::intuition Test one intervention
Make two copies of a short pattern you tapped yourself. Use one with a steady quarter-note pulse and an intervening attack. In the copy mark the beat starts, then move the intervening attack from the halfway point to 60% of the pair. Leave its velocity and duration unchanged. Listen to the transition back to the next beat, then inspect whether a long sound now overlaps it. Toggle between copies with only one audible at a time.
:::

:::warning Read the device’s convention
Some groove controls express how strongly to apply an existing template. Their 100% can mean full template strength. This figure uses the first interval’s share of a pair. Inspect an actual onset after applying any new groove and use milliseconds to compare different devices.
:::

:::quiz
A pair ends at the original beat boundary. What happens when the middle attack moves 30 ms later?
- [x] The second gap shortens by 30 ms
- [ ] Both gaps increase
- [ ] Tempo must fall
:::solution
The total time is fixed. The extra time in the first gap comes from the second.
:::
:::

:::history Shuffle on a drum machine
Roland’s [TR-909 account](https://www.roland.com/us/promos/roland_tr-909/) describes shuffle and flam as distinct sequencer features. Moving an onset and adding a closely spaced extra strike solve different performance problems.
:::

## Where this leads

Choose a target and move only partway towards it in [[pulse/quantise]].

:::summary
- The pair length sets the scale of the adjustment.
- A first share of 50% produces equal gaps.
- Keeping a ratio through a tempo change alters the delay in milliseconds.
- Measure the resulting attack to interpret unfamiliar controls.
:::

## Exercises

:::exercise One beat {level=1 check="500"}
At 120 BPM how many ms do two eighths occupy?
:::solution
The pair is one beat, or 500 ms.
:::
:::

:::exercise Remainder {level=1 check="40"}
The first gap uses 60%. What percentage remains?
:::solution
Subtract from 100 to obtain 40%.
:::
:::

:::exercise Straight {level=1 check="0"}
What is the displacement in ms at 50%?
:::solution
The second attack stays on the midpoint, giving zero.
:::
:::

:::exercise A strong swing {level=2 check="375"}
Find the first gap in ms at 120 BPM and 75%.
:::solution
Three quarters of 500 is 375 ms.
:::
:::

:::exercise Ratio {level=2 check="3"}
At 75%, how many times the short gap is the long gap?
:::solution
Divide 75 by 25 for a factor of three.
:::
:::

:::exercise Recover the share {level=2 check="60"}
A 600 ms pair splits at 360 ms. Find the first share in percent.
:::solution
The fraction $360/600$ equals 60%.
:::
:::

:::exercise Keep a fixed delay {level=3}
Keep a 50 ms delay as tempo falls to 100 BPM. What share must replace 60% at 120 BPM?
:::hint
Compute the new straight midpoint first.
:::
:::solution
The new beat lasts 600 ms. Add 50 ms to the midpoint of 300 ms. The required share is $350/600$, about 58.33%.
:::
:::

:::exercise Protect a tail {level=3}
At 120 BPM a second sound lasts 190 ms. Find the largest first share allowing it to finish by the next beat.
:::hint
Reserve the second gap before dividing the pair.
:::
:::solution
The second gap must be at least 190 ms. The first can use at most $500-190=310$ ms, giving 62%. A shorter release would permit a larger share.
:::
:::

You play a convincing take with one attack too far behind the pulse. Full correction fixes that attack, yet a second pass through the phrase sounds stiff. A timing editor gives you another choice. Decide which position you meant, measure how far away it is and move only the fraction of that distance that improves the take.

## Give the error a sign

:::definition Quantisation target {#def-target}
A **quantisation target** is the time towards which an editor pulls an event. It can be a straight grid line, a swung position or an event in a reference performance. The signed **offset** is performed time minus target time. A positive offset means late, a negative one early.
:::

:::definition Correction strength {#def-strength}
A **strength** of $s$ means moving a fraction $s$ of the current distance towards the target. In this model 25% removes a quarter of the remaining offset. The amount moved in milliseconds depends on how far the event was from its target before that pass.
:::

:::example A mark after the beat
The target is 2.000 seconds and the attack appears at 2.036 seconds. Where will a 50% correction put it?
:::solution
The offset is +36 ms. Move 18 ms earlier to arrive at 2.018 seconds. This leaves +18 ms, so the attack still follows the nominal beat.
:::
:::

:::example A mark before the beat
An attack is 40 ms early. What change does 25% strength make?
:::solution
Start at −40 ms. Remove one quarter of the distance by moving the event 10 ms later. The remaining offset is −30 ms. The sign of the move is opposite to the sign of the original error.
:::
:::

## Work out what the next pass sees

:::theorem Repeated partial corrections {#the-repeat}
For an initial offset $e$ and a fixed target, $n$ committed passes at strength $s$ leave an offset $e_n=e(1-s)^n$. Here $s$ is a fraction between zero and one.
:::

:::proof
One correction adds $-se$ to the offset, leaving $e(1-s)$. The next correction starts at this new location and keeps the same fraction again. Multiplying the retained fractions gives the power. Total movement is the final offset minus the original offset.
:::

:::widget quantise
title: Correct part of a timing error
error: 36
strength: 50
passes: 1
caption: Choose Compare with +36 ms, 50% and one pass. Try two and three passes. Read the dots from top to bottom, then reverse the initial sign to −36 ms and predict which way the line turns.
:::

:::example Two half moves
How far has a +36 ms attack moved after two committed 50% corrections? Could one pass do the same?
:::solution
The first pass leaves 18 ms and the second leaves 9 ms. Total movement is $9-36=-27$ ms. Moving 27 of 36 ms in one pass requires 75% strength.
:::
:::

:::example The wrong destination
At 120 BPM a swung second eighth belongs 300 ms into a beat. A player lands at 302 ms. What happens if a straight eighth-note grid supplies a target at 250 ms?
:::solution
Against the intended groove the error is only +2 ms. A half correction towards 250 ms moves the attack to 276 ms, now 24 ms early against that groove. Check the target before increasing strength.
:::
:::

If a clip contains both an intended pickup and a delayed downbeat, a uniform selection can group two different decisions together. Mark the pickup’s task before quantising. Leaving it early may be exactly what makes the downbeat feel settled when the two are heard in succession.

:::intuition Keep note lengths under observation
Duplicate a MIDI take and isolate three events with obvious starts. Turn off any setting that also snaps note ends. Record the original onsets, choose a subdivision and preview a moderate correction. Inspect the note ends and the gaps before the next events. Listen in the full arrangement at the original level. If the first event improves but the other two lose their intended placement, restrict the selection to the first and repeat from the original.
:::

:::quiz
You change a preview slider from 50% to 50% again without applying it. Why might the position stay fixed?
- [ ] The target must be wrong
- [x] Each preview can start from the original
- [ ] The tempo changed
:::solution
A preview parameter can be recomputed from the stored performance each time. The repeated-pass formula requires a new starting position after each pass.
:::
:::

:::warning The nearest line can change
The figure holds the destination fixed and ignores rounding. A different grid, a timing window or an editor that rounds to whole ticks can change the result. A long audio clip also needs a decision about whether its interior should stretch when an onset moves.
:::

:::history From fixed grids to groove tools
[Live 8](https://www.ableton.com/en/press/press-archive/press-archive-release-8/) introduced a new groove engine in 2009. An editable target pattern lets a performance supply the timing towards which another part moves.
:::

## Where this leads

If every hit is late by nearly the same amount, try moving the entire layer in [[pulse/offset]].

:::summary
- Measure performed time minus intended time.
- Strength specifies the fraction removed.
- Committed corrections compound through the fraction left.
- Check the groove target and note ends before saving.
:::

## Exercises

:::exercise Early attack {level=1 check="-12"}
An event falls at 988 ms against a 1000 ms target. Enter the signed offset in ms.
:::solution
Subtract 1000 from 988 for −12 ms.
:::
:::

:::exercise Halfway {level=1 check="15"}
Find the final offset in ms from +30 ms at 50% strength.
:::solution
Half remains, giving +15 ms.
:::
:::

:::exercise Commit fully {level=1 check="0"}
What offset in ms remains after a 100% correction to the intended line?
:::solution
The retained fraction is zero.
:::
:::

:::exercise Signed move {level=2 check="8"}
From −32 ms, what signed movement in ms is required for 25% correction?
:::solution
Move later by one quarter of 32 ms, giving +8 ms.
:::
:::

:::exercise Three passes {level=2 check="5"}
Start at +40 ms and commit three 50% passes. Enter the remaining offset in ms.
:::solution
Successive offsets are 20, 10 and 5 ms.
:::
:::

:::exercise Find a strength {level=2 check="60"}
Reduce +50 ms to +20 ms in one pass. What percentage strength is needed?
:::solution
Remove 30 of 50 ms, giving 60%.
:::
:::

:::exercise Mixed strengths {level=3}
Apply 20% then 50% to a +50 ms offset. Find one equivalent strength and explain whether the order matters.
:::hint
Multiply retained fractions.
:::
:::solution
Retain $0.8\times0.5=0.4$, leaving 20 ms. One 60% correction works. The product is independent of order for a fixed target without rounding.
:::
:::

:::exercise A shrinking gap {level=3}
Two attacks are 110 ms apart. The first moves 15 ms later and the second 10 ms earlier. A fixed 90 ms first note follows its onset. Will it overlap the next attack?
:::hint
Track the two changes relative to the old interval.
:::
:::solution
The new interval is $110-15-10=85$ ms. A 90 ms note overlaps by 5 ms. Inspect the instrument’s response to overlapping notes before keeping the change.
:::
:::

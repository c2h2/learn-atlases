Take A has the most convincing opening and ending. Take B has a better middle. Draw a box around the middle and promote it to the main lane. Now the join produces a tiny extra knock, and farther along an attack seems to have disappeared. The total number of knocks can still look correct. Check who owns each onset before smoothing the joins.

## Give each moment one owner

:::definition Composite take {#def-comp}
A **comp** or composite take combines selected spans from several recorded performances. A **take lane** preserves one of the alternatives under a shared timeline. The active selections supply the main playback lane. Keep the original takes accessible so that a boundary can be revised without another recording.
:::

:::definition Replacement interval {#def-boundary}
A replacement beginning at $L$ and ending at $R$ takes B’s material for $L\le t<R$. A supplies the material before $L$ and at or after $R$. The left boundary belongs to B and the right boundary belongs to A. This is the lab’s convention for counting attacks.
:::

The four attacks in A occur at 0.65, 1.35, 2.55 and 3.35 seconds. B contains corresponding attacks, each displaced by the same adjustable offset. Read the left edge of each little waveform as its attack time. The bottom row draws a symbol for each selected attack, even if the body of the sound would cross an edit boundary.

:::example A clean middle
Select B from 1.2 to 2.8 seconds. B is 60 ms late. Which attacks reach the comp?
:::solution
B supplies 1.41 and 2.61 seconds. A supplies 0.65 and 3.35 seconds. Each intended attack appears once, and the selected B span lasts $2.8-1.2=1.6$ seconds.
:::
:::

:::theorem Check a corresponding pair {#the-count}
For each intended attack, exactly one copy survives if its A and B timestamps are either both inside the replacement or both outside it. If they lie on opposite sides of a selection boundary, the comp can contain zero or two copies.
:::

:::proof
A contributes one attack when its time is outside. B contributes one when its time is inside. If both are inside, only B contributes. If both are outside, only A contributes. With A outside and B inside both contribute. Reversing that last arrangement excludes both.
:::

:::widget comp
title: Assemble a take from lanes
left: 1.2
right: 2.8
offset: 60
caption: Compare the default. Move Switch to B to 1.40 s while leaving the right edge at 2.80 s. Now move Return to A to 2.60 s. The total returns to four. Inspect the bottom row near both joins and explain why this version still needs work.
:::

:::example The double attack
Why does the first boundary at 1.40 seconds create two attacks when B is 60 ms late?
:::solution
A’s 1.35-second attack falls before the switch and stays. B’s 1.41-second attack falls after the switch and also stays. Move the boundary before both to keep B, or after both to keep A.
:::
:::

:::example The missing third attack
With the same offset, what does the return at 2.60 seconds remove?
:::solution
A’s 2.55-second attack occurs while B owns the lane. B’s 2.61-second attack occurs after A has resumed. Both vanish. The extra second attack and the missing third cancel in the count alone.
:::
:::

## Listen across each seam

:::example Exactly on the boundary
Set B’s offset to 50 ms and return to A at 2.60 seconds. Does B’s third attack survive?
:::solution
Its timestamp is exactly 2.60 seconds. The right endpoint is excluded, so B’s attack is lost. A’s corresponding 2.55 seconds is inside the B section if it starts at 1.2. Return later than both attacks to retain B’s version.
:::
:::

:::intuition Build the comp in two passes
Keep two takes of a short original performance. Choose a main take for continuity and mark only the weak span. First replace a generous section with room before each wanted attack and after each tail. Then audition across both boundaries at normal speed. Check room tone, changes in distance and the sense of timing before shortening the selection. Add short fades where needed and keep related microphone tracks grouped throughout. Save a new comp version with the take choices noted.
:::

:::quiz
Four attacks remain after editing a four-attack take. What gives stronger evidence of a clean comp?
- [ ] Count the clips
- [ ] Make both boundaries symmetrical
- [x] Check each expected attack and listen through each join
:::solution
A missing and a duplicated attack can leave the total unchanged.
:::
:::

:::warning An onset count misses tails
The lab tracks onset ownership only. Real edits also cut sustained sound, breaths and background noise. Crossfades briefly combine both sources. Verify those blends using the recording itself, especially when two microphones capture the same event.
:::

:::history Take lanes in Live 11
[Live 11](https://www.ableton.com/en/blog/live-11-coming-february-23-2021/) introduced comping in 2021. The [comping manual](https://www.ableton.com/en/live-manual/12/comping/) describes auditioning and selecting material while keeping alternate takes available.
:::

## Where this leads

Leave room for a new boundary in [[edits/handles]] and choose a transition curve in [[edits/splice]].

:::summary
- Keep alternate takes intact.
- Define which take owns each boundary.
- Check each intended attack individually.
- Listen to tails and background across the join.
:::

## Exercises

:::exercise Selection length {level=1 check="1.6"}
Find the duration in seconds from 1.2 to 2.8 seconds.
:::solution
Subtract the endpoints to get 1.6 seconds.
:::
:::

:::exercise A later attack {level=1 check="1.41"}
Add 60 ms to 1.35 seconds. Enter seconds.
:::solution
Adding 0.06 gives 1.41 seconds.
:::
:::

:::exercise Left boundary {level=1}
Which take owns the exact switch-to-B time?
:::solution
B owns the inclusive left boundary.
:::
:::

:::exercise An extra knock {level=2 check="5"}
At +60 ms offset, select B from 1.40 to 2.80 seconds. How many attacks survive?
:::solution
The second pair doubles while the other three each survive once, giving five.
:::
:::

:::exercise One absent {level=2 check="3"}
At +60 ms, select B from 1.20 to 2.60 seconds. Count the attacks.
:::solution
The third pair vanishes, leaving three.
:::
:::

:::exercise A clean pair {level=2}
Both corresponding attacks are inside the replacement. Which plays?
:::solution
Only B contributes inside the interval.
:::
:::

:::exercise B arrives early {level=3}
Set B to −100 ms and switch to it at 1.30 seconds. Does the second attack survive?
:::hint
Compute both times relative to the left boundary.
:::
:::solution
B arrives at 1.25 seconds before the switch. A arrives at 1.35 after it. Neither plays. Move the switch before 1.25 to retain B.
:::
:::

:::exercise A robust window {level=3}
B can differ by ±150 ms. Choose a window keeping exactly its middle two attacks for every permitted offset.
:::hint
Find the earliest and latest possible attack of each pair.
:::
:::solution
B’s middle pair spans 1.20 through 2.70 seconds across possibilities. Its outer pair can approach 0.80 and 3.20 seconds. A window from 1.00 to 3.00 works and excludes A’s middle pair.
:::
:::

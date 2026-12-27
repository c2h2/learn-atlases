Put both hands on a table. Over the same span, the left hand must tap twice and the right three times, each hand equally spaced. Trying to alternate the hands will fail. The useful question is how small a unit can place every attack exactly on a boundary.

## Make a common clock

:::definition Cross-rhythm {#def-cross}
A **cross-rhythm** sets one recurring pattern of accents or attacks against another. Here both start together and finish a cycle together. A count of $m$ against $n$ specifies how many equal parts each uses in that span.
:::

:::definition Shared grid {#def-grid}
A **grid** divides one complete span into equal cells. Number the starting edges from zero. A stream of $m$ attacks on a grid of $L$ cells has a spacing of $L/m$ cells.
:::

:::theorem The coarsest exact grid {#the-lcm}
For two equally spaced pulse counts $m,n$ with a shared start, the smallest usable cell count is the least common multiple $L=\operatorname{lcm}(m,n)$.
:::

:::proof
Both spacings must be integers. This requires a grid length divisible by both counts. Any common multiple works, and the smallest gives the fewest cells to count.
:::

:::widget cross-rhythm
top: 3
bottom: 2
cursor: 0
caption: With three on top and two below, move the cursor through the six cells. The open circle is the next cycle’s beginning. Count only filled circles in the current cycle.
:::

:::example Three against two
Write the attack positions on the six-cell grid.
:::solution
Three attacks need a spacing of two cells, at 0, 2 and 4. Two need a spacing of three, at 0 and 3. The joint start counts as one instant with two attacks.
:::
:::

:::quiz
Which cell belongs only to the two-pulse part in that example?
- [ ] 2
- [x] 3
- [ ] 4
:::solution
The second attack of the two-pulse stream is halfway through six cells.
:::
:::

## Translate the grid into movement

Count six equal ticks quietly. Use both hands on zero, the right on two, the left on three and the right on four. Leave cells one and five free of new attacks. Repeat the six cells without pausing. Once it settles, pay attention to just one hand. Its attacks should be equally spaced even across the join.

:::example Use a stopwatch
The common span lasts three seconds. When should each hand tap?
:::solution
Each cell lasts half a second. The three-pulse hand taps at 0, 1 and 2 seconds. The other taps at 0 and 1.5 seconds. Both return at 3 seconds.
:::
:::

:::example A denser lattice
Find the smallest grid for four against three.
:::solution
Twelve is divisible by both. The upper attacks fall at 0, 3, 6 and 9. The lower ones fall at 0, 4 and 8. No interior attack coincides.
:::
:::

:::warning The crossing is a boundary
Including the final open circle in the count adds one pulse to each hand. Treat the span as a time interval that includes its start and excludes its end. The next pass owns that final instant.
:::

## When the counts share a factor

:::example Six against four
How often do the streams meet before the next cycle begins?
:::solution
The smallest grid has twelve cells. The streams visit multiples of two and three, so they coincide at 0 and 6. The full span contains two copies of the three-against-two relationship.
:::
:::

:::quiz
How many cells do four against two need at minimum?
- [ ] 8
- [ ] 6
- [x] 4
:::solution
Both counts divide four. The smaller count uses every second cell.
:::
:::

:::history More than a row of events
In 1983 Lerdahl and Jackendoff distinguished the grouping of events from their metrical organisation. The same attack grid can support several interpretations of which pulses carry the largest weight.
:::

## Where this leads

The same common-return calculation works on a much faster clock in [[tuning/ratio]]. Compare it with the frequency difference that drives [[sound/beats]].

:::summary
- Name one common span before counting either part.
- The smallest grid is the least common multiple of the two counts.
- The space between attacks equals the grid length divided by the count.
- Each boundary belongs to the cycle it starts.
:::

## Exercises

:::exercise Two and three {level=1 check="6"}
What is the smallest cell count for two against three?
:::solution
Six is the first positive multiple shared by two and three.
:::
:::

:::exercise Spacing {level=1 check="4"}
On a twelve-cell grid, how far apart are three equal attacks in cells?
:::solution
Divide twelve by three to get four cells.
:::
:::

:::exercise One hand alone {level=1 check="5"}
A hand taps at 0, 2, 4, 6 and 8 on a ten-cell grid. How many taps are there in one span?
:::solution
Five starting edges carry taps. Edge ten belongs to the next cycle.
:::
:::

:::exercise Five against four {level=2 check="20"}
What is the minimum cell count for five against four?
:::solution
The counts share no factor larger than one, so their product is the least common multiple, 20.
:::
:::

:::exercise A second meeting {level=2 check="2"}
How many joint onsets occur in one span of four against six, including the start?
:::solution
The steps on a twelve-cell grid are three and two. Their common positions are 0 and 6, giving two meetings.
:::
:::

:::exercise Test a proposed grid {level=2}
Could fifteen cells represent three against four exactly?
:::solution
No. Three attacks would be five cells apart, but four would require gaps of 3.75 cells.
:::
:::

:::exercise Distinct instants {level=3 check="6"}
How many distinct instants carry attacks in one cycle of four against three?
:::hint
Count joint attacks only once.
:::
:::solution
There are seven attacks. The two on the first boundary share one instant and no others coincide, leaving six distinct instants.
:::
:::

:::exercise A repeated ratio {level=3}
Explain why six against four has the same relative timing as two consecutive three-against-two cycles of half the length.
:::hint
Find the earliest shared return after zero.
:::
:::solution
The twelve cells split into halves at cell six, where both streams restart together. Each half contains three starts in one row and two in the other with the original two-cell and three-cell gaps.
:::
:::

A valley is too deep for a water channel to follow the terrain and still arrive high on the opposite bank. A bridge can hold the channel up. Looking at the Pont du Gard, your eye probably counts arches. How many supports did that count overlook?

:::history
The [Pont du Gard](https://whc.unesco.org/en/list/344/) carried a Roman aqueduct towards Nîmes on three tiers of arches. UNESCO listed the monument in 1985. The date records recognition of an ancient work. The one-tier arcade in this lesson is an invented comparison.
:::

## Count solids and gaps

:::definition Arcade, pier and clear span
An **arcade** is a succession of arches on supports. A **pier** is an intermediate support in a bridge. The **clear span** is the horizontal distance across an opening between the supporting faces.
:::

In real bridges the ends usually meet abutments with different geometry. Here we give each end block the same width as a pier. The figure counts both end blocks among its supports so that the lengths can be checked by inspection.

:::definition Bay pitch
The **pitch** is the distance from one repeating point to the next. In a regular arcade with clear span $s$ and pier width $p$, consecutive opening centres are $s+p$ apart.
:::

:::theorem Overall width
A row of $n$ equal openings between $n+1$ equal support blocks has width $L=ns+(n+1)p$.
:::

:::proof
Start at the left edge with one block of width $p$. Each opening and its following block add $s+p$. Expanding $p+n(s+p)$ gives the stated expression.
:::

:::example Five openings
Find the total width for five 5 m openings and 1.5 m blocks.
:::solution
The openings contribute 25 m. Six blocks add 9 m, so the arcade is 34 m wide. A check using the pitch gives $1.5+5(6.5)=34$.
:::
:::

:::widget arcade
bays: 5
span: 5
pier: 1.5
caption: Increase the number of openings by one. The width gain is one pitch. Now widen each pier by half a metre and see why the two end blocks matter.
:::

:::example A limited crossing
Only 33 m is available. Can the same five spans and supports fit? If the blocks stay fixed, find a revised equal span.
:::solution
The original exceeds the length by 1 m. Remove six blocks totalling 9 m from 33 m. Dividing 24 m by five gives 4.8 m per opening.
:::
:::

:::quiz
How many intermediate piers separate six consecutive openings?
- [ ] Seven
- [x] Five
- [ ] Six
:::solution
There is one shared pier between each adjacent pair of openings. The two ends bring the total number of supports to seven.
:::
:::

## Separate the curve from the span

:::example A semicircle in elevation
A semicircular opening spans 6 m and begins curving 3 m above the base. How high is the top of the opening?
:::solution
The span is a diameter. The radius and rise are both 3 m. Add this rise to the springing height to get 6 m.
:::
:::

:::example Openness in elevation
A five-opening arcade has 25 m of clear span over a width of 34 m. Does $25/34$ give its open area fraction?
:::solution
It gives a horizontal fraction of about 73.5% through the straight-sided part. Above the springing line, widths shrink towards the crown. The full elevation area also includes material above the arches.
:::
:::

:::warning Form and force
Counting openings says little about the line of thrust or how foundations respond. A geometric fit alone cannot establish whether an arch will stand. Compare the separate equilibrium model in [[loads/truss]].
:::

:::summary
- Count intermediate and end supports separately.
- A pitch includes both a span and a pier width.
- A semicircular arch rises half its clear span.
- A line fraction differs from an elevation area ratio.
:::

## Exercises

:::exercise End blocks {level=1 check="9"}
How many blocks including the ends bound eight consecutive openings?
:::solution
The first opening needs two. Seven more bring the total to nine.
:::
:::

:::exercise Pitch {level=1 check="7"}
Find the pitch in metres for a 5.5 m opening and 1.5 m pier.
:::solution
Add one of each to get 7 m.
:::
:::

:::exercise Rise {level=1 check="4"}
Find the rise of an 8 m semicircular opening in metres.
:::solution
Its radius is half the diameter, 4 m.
:::
:::

:::exercise A longer row {level=2 check="38"}
Six openings span 4 m each. End and interior blocks are 2 m wide. Find total length in metres.
:::solution
Combine $6(4)+7(2)=38$ m.
:::
:::

:::exercise Recover pier width {level=2 check="1.5"}
A 27.5 m row has four 5 m openings with equal blocks. Find the block width in metres.
:::solution
Subtract 20 m and divide the remaining 7.5 m by five to obtain 1.5 m.
:::
:::

:::exercise Larger ends {level=2 check="32"}
Three 7 m spans have two intermediate piers 2 m wide and two ends 3.5 m wide. Find the total in metres.
:::solution
Add openings, intermediate piers and ends separately. $21+4+7=32$ m.
:::
:::

:::exercise A curved opening {level=3}
A 6 m wide opening has straight sides 3 m high and a semicircular head. Give the exact open area.
:::hint
Split at the springing line.
:::
:::solution
The rectangle contributes 18 m². A semicircle of radius 3 m adds $9\pi/2$ m². Total area is $18+9\pi/2$ m².
:::
:::

:::exercise Many bays {level=3}
For fixed $s,p>0$, show what the clear fraction tends to as the number of openings grows.
:::hint
Write the row as pitches and one extra block.
:::
:::solution
Divide numerator and denominator of $ns/[ns+(n+1)p]$ by $n$. The result $s/(s+p+p/n)$ tends to $s/(s+p)$. The contribution of one extra end block fades.
:::
:::

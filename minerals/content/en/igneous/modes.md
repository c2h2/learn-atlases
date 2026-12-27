Two students disagree about how much quartz a rock contains. One counted 12 quartz grains among 40 visible grains. Another finds quartz under nearly half the points on a transparent grid. Look closely at the largest grains. If they happen to be quartz, both records may be accurate while measuring different quantities.

Keep a single field of view fixed throughout this experiment. Three colours identify the minerals with certainty. That simplification lets us isolate the effect of sampling positions before introducing the complications of a real microscope traverse.

## Counting locations

:::definition Modal composition
The **mode** of a rock gives the volume proportions of its constituents. A thin planar section exposes areas. A grid samples those areas with points. Each step from point to section to rock brings a separate question about representativeness.
:::

:::definition Systematic point count
At each position of a regular grid, assign one category to the material under the centre of the mark. A grain receives as many hits as it covers. Set a consistent rule for points on boundaries before recording results.
:::

For an ordinary section, define what to do with fractures, voids, alteration and unidentifiable material. A separate category preserves the original denominator. Removing an unresolved category afterwards changes the question to proportions among the resolved points. Report that change explicitly.

:::theorem Why points estimate area
If a position is drawn uniformly from an area $A$ containing quartz area $A_Q$, its probability of striking quartz is $A_Q/A$. An estimate from $n$ marks with $k$ quartz hits is $k/n$.
:::

:::proof
Give each tiny equal patch of the field the same chance. The fraction of patches lying in quartz approaches its area fraction as the patches shrink. A regular grid with a fixed origin can miss repeated features. Trying other origins reveals sensitivity to placement.
:::

:::example The central grid
With six marks per side and offsets at 50%, estimate the quartz fraction and compare with the area readout.
:::solution
Thirteen of 36 points hit quartz. That gives 36.1% to one decimal place. The polygon areas give about 36.0%. Agreement to a tenth of a percentage point in this field is encouraging but could be accidental.
:::
:::

:::widget modes
title: Count points on a rock section
grid: 6
xshift: 50
yshift: 50
caption: Start with three marks per side. Each offset locates a mark within its grid cell, measured from the left or top. Move both from 50% to 10%, then to 90%. Repeat with twelve marks per side. Track the mica estimates and compare them with the unchanged area column.
:::

## A missing mineral

:::example Zero hits
At three marks per side and both offsets 10%, is the section mica-free?
:::solution
All nine marks miss mica, even though the dark polygons cover about 14.7% of the field. Shift both offsets to 90% and one mark hits mica. The mineral stayed in place.
:::
:::

:::example A denser grid
Compare quartz at centred grids with eight and ten marks per side. Does increasing the count always improve this estimate?
:::solution
The counts give $23/64=35.94\%$ and $40/100=40\%$. The second differs more from the mapped area. Denser sampling usually helps over many placements, yet individual results need not approach the target monotonically.
:::
:::

:::quiz
Why can one large quartz grain receive several hits?
- [ ] Every crystal gets an equal vote
- [ ] Quartz has a large density
- [x] Several locations fall inside its outline
:::solution
A point samples a location. A large patch occupies more locations than a small one.
:::
:::

A useful check separates counting consistency from sampling variability. Ask two observers to identify the minerals at exactly the same set of marked positions and record disagreements on a map. Concentrated disagreements along one altered feldspar margin suggest an identification problem. Next let one observer count a second grid with a different origin. A shift there can occur even with perfect identification, as the fixed colours of this experiment show. Preserve both maps with their original coordinates.

:::example Two fields of unequal area
Two non-overlapping mapped areas of 1 and 3 square millimetres contain 20% and 40% quartz respectively. Find the combined fraction.
:::solution
Their quartz areas total $0.2+1.2=1.4$ square millimetres. Divide by four to obtain 35%. Giving both field percentages equal weight would give 30% and overrepresent the small field.
:::
:::

:::warning From one field to a body of rock
A grid packed into one large feldspar crystal says little about neighbouring rock. Nearby points often sample the same grain. Treating them as independent trials may seriously understate uncertainty. Plan widely distributed fields and compare variation among sections.
:::

:::history Counts from oceanic crust
The [Ocean Drilling Program account of Hole 735B](https://www-odp.tamu.edu/publications/176_SR/chap_06/c6_4.htm) describes counts ranging from 500 to 1,500 locations per thin section depending on grain size. Compare those totals with this small teaching field. The geometric connection between representative section areas and volume is explored in [[igneous/vesicles]].
:::

:::summary
- State which area is sampled.
- Count locations consistently.
- Test several grid placements.
- Assess variation between fields.
:::

## Exercises

:::exercise Square grid {level=1 check="81"}
How many marks at nine per side?
:::solution
Nine rows of nine give 81.
:::
:::

:::exercise Feldspar hits {level=1 check="50"}
What percentage is 18 feldspar hits among 36 marks?
:::solution
Half the marks hit feldspar, giving 50%.
:::
:::

:::exercise Unresolved points {level=1}
Why preserve a count for uncertain identifications?
:::solution
It records missing information and lets readers reconstruct the original denominator.
:::
:::

:::exercise Restricted total {level=2 check="25"}
Of 100 points, 20 are quartz and 20 unresolved. Give the percentage quartz among resolved points.
:::solution
There are 80 resolved points. Twenty divided by 80 gives 25%.
:::
:::

:::exercise A repeated stripe {level=2}
How might a regular grid systematically avoid mica layers?
:::solution
A row spacing equal to the layer repeat and an origin between layers can place every row between them. Change spacing or use random origins.
:::
:::

:::exercise One mark's influence {level=2}
How large a percentage-point change follows one reassignment on a five-by-five grid?
:::solution
One of 25 is 4%. One category gains four percentage points and another loses four.
:::
:::

:::exercise A misleading mean {level=3}
Two equal-area fields have 6 quartz hits out of 10 and 20 out of 100. Estimate the joint fraction and explain why pooling hits can fail.
:::hint
Check area per mark in each field.
:::
:::solution
Equal areas give equal weights to 60% and 20%, yielding 40%. Pooling gives $26/110$, about 23.6%, overweighting the more intensely sampled field.
:::
:::

:::exercise Grain fractions {level=3}
A section has nine equal small grains of mica and one quartz grain nine times the area of each. Compare quartz by grain count and area.
:::hint
Give a small grain unit area.
:::
:::solution
Quartz is one in ten grains, or 10%. It occupies nine of eighteen small-grain area units, or 50%. A uniform random point has equal chances of hitting either mineral.
:::
:::

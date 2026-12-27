A dark sandstone fills a band 100 m wide along a line drawn across a map. A log of the same formation gives a thickness of 43 m. Before proposing erosion or a fault, examine how the two distances were measured. The first lies on a horizontal map. The second may take the shortest path between the bedding surfaces.

The exercise assumes a level surface cutting two parallel planes. Imagine the upper surface of a block sliced flat to reveal the sandstone. The two bounding lines remain parallel on this face. Strike runs up the map. A second drawing slices vertically in the direction of dip, so the same bed slopes to the right.

## Which length was recorded?

:::definition Level traverse
A **level traverse** in this exercise joins the two contacts at the same elevation. Denote its horizontal length by $L$. The acute angle $\beta$ from strike specifies how obliquely the line crosses the band. At 90° it crosses at right angles.
:::

:::definition Outcrop width
The **outcrop width** $W$ here is the horizontal distance between the traces measured perpendicular to strike. The part of a diagonal journey running along strike makes no contribution. This width has a clear interpretation in the vertical dip section.
:::

:::definition True thickness
For a bed with parallel contacts, the **true thickness** $T$ is the perpendicular distance from one bedding surface to the other. In the dip section draw a short line from one surface meeting the other at a right angle. This gives a thickness useful for comparing logs from different places.
:::

:::theorem Two projections
For a level crossing at angle $\beta$ from strike and true dip $\delta$, $W=L\sin\beta$ and $T=L\sin\beta\sin\delta$.
:::

:::proof
In plan the across-strike component lies opposite angle $\beta$ in a right triangle with hypotenuse $L$. Transfer that width into the dip section. It becomes the hypotenuse of a second triangle, this time between the horizontal, a bedding surface and its normal. Thickness lies opposite the dip angle.
:::

:::example Reconcile the records
Set the 100 m traverse 60° from strike and the dip to 30°. Can the two records refer to one uniform bed?
:::solution
In plan the projected width is about 86.60 m. In section the sine of 30° halves that to 43.30 m. A log rounded to whole metres would report 43 m. No change in bed thickness is required.
:::
:::

:::widget width
title: From traverse length to true thickness
length: 100
oblique: 60
dip: 30
caption: Follow blue L into orange W in plan. Locate that orange length in section and check where purple T meets the inclined contact. Exchange the two angles, then move each separately to 90° and to zero. The pictures use a fixed scale so that the change of length remains visible.
:::

## How to read the limiting cases

:::example The same thickness at two widths
Exchange the 60° angle and the 30° dip of the first example. Which distances remain unchanged?
:::solution
The new width is only 50 m. The steeper dip projects this onto 43.30 m again. Multiplication allows the two sines to exchange places, so thickness and traverse length agree despite the different geometry.
:::
:::

:::quiz
What happens to a fixed bed as dip becomes shallower on level ground?
- [ ] It thins in direct proportion.
- [ ] The width is constant.
- [x] The width increases.
:::solution
For fixed thickness divide by a smaller positive sine to obtain a larger width. The slider experiment instead holds traverse length fixed unless you adjust it.
:::
:::

Check a map and section at the same scale by marking where the two bounding traces cross the line of section. Transfer those two points horizontally across the paper. Draw both bedding traces at the recorded true dip only if the section is perpendicular to strike. For any other section, calculate an apparent dip first.

:::example Follow a vertical seam
A diagram shows a vertical bed crossed by an 80 m level traverse at 30° to strike. What distance measures thickness?
:::solution
Project the 80 m to 40 m in plan. At 90° dip the horizontal across-strike direction is already perpendicular to the bed. Width and thickness both equal 40 m.
:::
:::

:::example Ask for the missing distance
A horizontal map at 1 to 25,000 shows a width of 4 mm across strike. At 30° dip find thickness and the traverse length at 60° to strike.
:::solution
Convert 4 mm to 100 m. Halve this width to find 50 m thickness. Divide width by $\sin60^\circ$ to get a traverse of about 115.47 m.
:::
:::

:::warning Vanishing projection
At zero dip two horizontal contacts lie at different elevations. At zero crossing angle a level line follows strike. In either case a finite level line cannot cross both contacts of a bed with positive thickness. A zero output flags a broken premise.
:::

:::history A measured section
The [Turners Falls exercise from Amherst College](https://www.amherst.edu/system/files/media/0623/Turners%20Falls%20I.pdf) connects recorded distances with stratigraphic thickness. Find which angles the drawing assumes before comparing formulae.
:::

:::summary
- Project across strike first.
- Carry width into a dip section.
- Measure thickness along the normal.
- Check the level-ground assumption.
:::

## Exercises

:::exercise Across the band {level=1 check="60"}
A 120 m line runs 30° from strike. What is the width in metres?
:::solution
Half the traverse contributes, giving 60 m.
:::
:::

:::exercise Second projection {level=1 check="30"}
A width of 60 m meets a dip of 30°. What is thickness in metres?
:::solution
Multiply the width by 0.5 to get 30 m.
:::
:::

:::exercise Change the map {level=1}
Does enlarging a printed map change the ground thickness?
:::solution
The printed distance grows. The scale must change accordingly, leaving the ground distance unchanged.
:::
:::

:::exercise Reverse the projection {level=2 check="80"}
For a 20 m bed at 30° dip, what traverse length in metres crosses at 30° to strike?
:::solution
Divide by 0.5 twice. Width is 40 m and traverse length is 80 m.
:::
:::

:::exercise Impossible pair {level=2}
A log claims 50 m true thickness from a 40 m level traverse. Diagnose the problem.
:::solution
Both projection factors are at most one. Recheck scale, labels and whether the same contacts were measured.
:::
:::

:::exercise Near parallel {level=2}
Why can a near-strike traverse give an unstable estimate?
:::solution
A small error in a very small crossing angle can double the sine approximately. The inferred thickness can change by a comparable factor.
:::
:::

:::exercise A sloping valley {level=3}
What additional information would you seek if the contacts occur at unequal elevations?
:::hint
Consider a path that follows the dipping surface exactly.
:::
:::solution
Obtain signed elevation difference and the horizontal displacement relative to dip. Project the full three-dimensional vector onto the bedding normal. A height difference can add to or subtract from the horizontal contribution.
:::
:::

:::exercise Restoring a lost angle {level=3}
With $L=100$ m and dip 30°, what range of positive thicknesses could an unrecorded crossing angle allow?
:::hint
Vary only the sine of the crossing angle.
:::
:::solution
The maximum is 50 m at a right angle. As the crossing angle tends to zero, positive thickness approaches zero. Any value above zero through 50 m is geometrically possible.
:::
:::

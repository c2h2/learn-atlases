In a mica-rich schist, most thin flakes lie along a common plane. On a cut across that plane the flakes appear as short dark lines. One observer measures a line at 175° and another measures its neighbour at 5°. Their arithmetic average would be 90°, nearly perpendicular to both. The mistake lies in treating a trace as an arrow.

Before measuring, specify the section orientation relative to the rock and select one type of marker. Mica long axes, the traces of compositional bands and the shapes of stretched quartz grains may record related but different aspects of the fabric. Keep a drawing of the field alongside any average.

## A fabric in section

:::definition Foliation
A **foliation** is a repeated planar fabric in a rock. Alignment of platy minerals can produce schistosity. Slaty cleavage can be conspicuous in a very fine-grained rock, and compositional segregation can produce the light and dark bands of a gneiss. Different fabrics may overprint one another.
:::

:::definition Axial orientation
An **axis** has the same orientation when its ends are exchanged. Angles $\theta$ and $\theta+180^\circ$ describe one trace. Here angles increase anticlockwise from the right-hand horizontal. They are apparent directions in a two-dimensional section.
:::

Deformation can rotate minerals into alignment, and new minerals can grow in preferred orientations. A protolith rich in suitable sheet silicates may develop a strong foliation. A recrystallised quartz sandstone can become a quartzite with little visible alignment. The absence of conspicuous mica traces alone says little about how much heating occurred.

:::theorem Average doubled angles
For each angle use the unit vector $(\cos 2\theta,\sin 2\theta)$. Average the components to obtain $u,v$. The strength is $R=\sqrt{u^2+v^2}$. If $R$ is positive, halve the direction of this vector to obtain a mean axis modulo 180°.
:::

:::proof
Adding half a turn to a trace adds a full turn to the doubled direction, leaving its vector unchanged. Identical vectors average to a unit vector. Opposing doubled vectors cancel. For an exact zero vector there is no direction to halve.
:::

:::example A pair across zero
Find the mean axis for 175° and 5° using the doubled representation.
:::solution
Doubling gives 350° and 10°. Their vertical components cancel and both horizontal components are positive. The mean vector points at zero and its length is $\cos 10^\circ$, about 0.985. The axial mean is horizontal.
:::
:::

:::widget foliation
title: Measuring a planar fabric
trend: 25
spread: 25
second: 0
caption: The left field contains eight pairs of flakes with equal and opposite deviations from the central angle. The right circle plots doubled angles and the orange mean vector. Set the half spread to zero. Rotate four pairs by 90°, then return that control to zero and increase the half spread to 90°. Compare the two zero-strength displays.
:::

## What a short vector conceals

The right-hand diagram should be read in its own coordinates. A group of green flakes close to vertical produces blue points on the left side of the circle because a right angle doubles to a half turn. The dots show the individual contributions. The arrow tip is their average position, measured from the centre. When many contributions coincide, their dots overlap and can look like a single mark.

:::example A balanced cross
With zero spread, why do four rotated pairs erase the mean?
:::solution
Eight traces point along one axis and eight along its perpendicular. Their doubled directions differ by 180°. The two sets cancel exactly despite each set being perfectly aligned internally. The rock image retains both directions.
:::
:::

:::example A smaller second set
Rotate three pairs with zero spread. Predict the strength and axis.
:::solution
Ten traces retain the original axis and six turn. The difference in counts divided by the total is $(10-6)/16=0.25$. The original set has the majority, so the mean stays along that axis.
:::
:::

:::quiz
What does rotating all sixteen traces by 30° do to the doubled mean when it is defined?
- [ ] Its length doubles
- [x] It rotates by 60° at constant length
- [ ] It becomes perpendicular to the original mean
:::solution
Every vector rotates by twice the physical angle. A rigid rotation preserves their relative arrangement.
:::
:::

:::example Broaden one population
At central angle 25° with no perpendicular pairs, compare half spreads of 25° and 50°.
:::solution
The strengths are about 0.878 and 0.565. Both mean axes are 25° because the deviations remain symmetric. A stronger average indicates tighter concentration here only because the population model is specified.
:::
:::

:::warning A trace leaves a dimension unknown
One section cannot uniquely recover the three-dimensional foliation plane or a full deformation history. A view almost parallel to mica sheets may show broad faces instead of narrow traces. Use oriented sections and independent structural relationships to test a proposed interpretation.
:::

:::history Reading geological orientations
The [University of Hawai‘i geological data notes](https://www.soest.hawaii.edu/pwessel/courses/gg313-97/GG313-Section-6.pdf) discuss the 180° ambiguity. Compare the mathematics with the [rock textures in Physical Geology](https://opentextbc.ca/physicalgeology2ed/chapter/7-2-classification-of-metamorphic-rocks/).
:::

:::summary
- Specify the section plane.
- Double angles before averaging.
- Halve the resulting direction.
- Inspect patterns behind a weak mean.
:::

## Exercises

:::exercise Equivalent axes {level=1 check="20"}
Express 200° as an axial angle between 0° and 180°, in degrees.
:::solution
Subtract 180° from 200° to get 20°.
:::
:::

:::exercise Double a trace {level=1 check="70"}
A mica trace lies at 35°. Give its doubled direction in degrees.
:::solution
Twice 35° gives 70°.
:::
:::

:::exercise A blank direction {level=1}
Why display a dash at exact cancellation?
:::solution
A zero vector has no defined direction. Displaying 0° would imply horizontal alignment.
:::
:::

:::exercise Perfect alignment {level=2 check="1"}
What is $R$ if every trace lies at 80°?
:::solution
Every doubled vector is identical. Their average is a unit vector of length one.
:::
:::

:::exercise All pairs rotate {level=2}
Set zero spread and turn all pairs perpendicular to a 25° centre. Find the new axial mean.
:::solution
All traces rotate together to 115°. Strength remains one.
:::
:::

:::exercise Two very different zeroes {level=2}
Contrast equal perpendicular sets with a uniform spread over all axial directions.
:::solution
Both have zero resultant. The first has two peaks and the second covers the circle evenly after doubling. Plotting the angles distinguishes them.
:::
:::

:::exercise Two measurement conventions {level=3}
One table measures clockwise from vertical, another anticlockwise from horizontal. Convert 20° clockwise from vertical to the lab convention and verify an equivalent reversed trace.
:::hint
Draw the positive vertical in lab coordinates.
:::
:::solution
The lab angle is $90-20=70$ degrees. Its reverse is 250°. Doubling gives 140° and 500°, one full turn apart.
:::
:::

:::exercise A weak nonzero result {level=3}
At the default centre and spread, rotate four pairs. Why is the average weak but nonzero despite equal group sizes?
:::hint
Compare the angular spreads of the two colours.
:::
:::solution
The first four pairs have the smallest deviations, so their rotated vectors are more concentrated. Their contribution slightly outweighs the broader set. The result is about 0.091 at 115°, sensitive to which pairs were chosen.
:::
:::

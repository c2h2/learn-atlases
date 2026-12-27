A small dark crystal lies eight millimetres beneath a flat polished surface. Looking almost straight down, a viewer places the spot roughly five millimetres below that surface. Seen from farther to one side, it appears even shallower. The crystal has stayed put. The rays that reach the viewer have changed.

Begin with a simplified, transparent and optically isotropic stone beneath air. Treat the inclusion as a point from which light can travel in several directions. Compare a ray leaving normally above it with a second ray leaving the surface at a different position. Their backward extensions define the construction used here.

## At a flat table

:::definition Table and normal
The **table** is the broad flat facet at the top of many cut gems. The **normal** is an imaginary line perpendicular to the surface at a ray's crossing point. Measure a ray angle from the normal. Measuring from the facet instead would give its complement.
:::

:::definition Refractive index
At a given wavelength the **refractive index** $n$ compares the speed of light in vacuum with its phase speed in a material. Take the air index as one. The transparent material in the diagram has a single, larger index, independent of direction.
:::

Snell's law relates the internal angle $r$ and the angle $i$ in air by $n\sin r=\sin i$. The letter choice follows the lab controls, where the outside viewing angle is selected first. A ray leaving this material for air bends away from the normal. If you reverse the path it bends towards the normal on entry.

:::theorem Two right triangles
If the real depth is $d$, the depth at which the backward extension meets the vertical axis through the inclusion is $a=d\tan r/\tan i$ for a nonzero viewing angle.
:::

:::proof
The lateral distance between the two surface crossings is $d\tan r$. Extend the ray in air backwards as a straight line. Its triangle has vertical side $a$ and the same lateral distance, now written $a\tan i$. Equating these horizontal lengths gives the result.
:::

:::example An oblique view
For a real depth of 8 mm, an index of 1.60 and an air angle of 50°, find the apparent depth in this construction.
:::solution
First compute $r=\arcsin(\sin 50^\circ/1.60)$, about 28.61°. The lateral shift is about 4.36 mm. Dividing by $\tan 50^\circ$ gives about 3.661 mm. The apparent depth is less than half the true depth.
:::
:::

:::widget depth
title: Why an inclusion looks shallow
index: 1.6
outside: 50
depth: 8
caption: Follow the blue ray from the inclusion through the table to air. The orange extension traces the outgoing direction backwards. Hold real depth and index fixed while moving the air angle from 5° to 75°. Watch the orange point move along the vertical through the inclusion. What happens at zero?
:::

## Near the normal

At exactly zero angle the two rays coincide and the ratio of tangents has the form zero divided by zero. Use the limit from nearby rays. In radians a small angle has sine and tangent close to the angle itself. Then $r\approx i/n$ and $a\approx d/n$. The zero setting displays this limiting depth.

:::example The near-normal estimate
Estimate the depth for the opening inclusion at nearly normal viewing and compare with the 5° setting.
:::solution
The limit is $8/1.60=5$ mm. At 5° the exact construction gives about 4.988 mm. The approximation works well here and would overestimate the depth by more than a millimetre at 50°.
:::
:::

:::example Double the true depth
At fixed angles and index, compare inclusions at 4 and 8 mm.
:::solution
The tangent ratio stays fixed, so apparent depth also doubles. At the default angles it rises from about 1.830 to 3.661 mm. The proportional change survives the refraction.
:::
:::

:::quiz
At fixed viewing angle in air, what happens as the index increases?
- [ ] The internal angle increases
- [x] The apparent depth decreases
- [ ] The true inclusion moves
:::solution
The larger index reduces $\sin r$ at fixed $\sin i$, so the horizontal shift and apparent depth decrease for an oblique view.
:::
:::

:::example Recovering an index
A known 6 mm separation appears as 4 mm in the near-normal limit. Estimate the refractive index.
:::solution
Rearrange the limiting relation to obtain $n=d/a=1.5$. This inference requires known true depth, a plane surface and near-normal geometry. A photograph alone seldom supplies all three.
:::
:::

:::warning An apparent point for a chosen pair of rays
At large angles different ray pairs yield different intersections. The orange point is the intersection with the normal reference ray. It cannot represent the exact focus of every ray reaching a finite aperture. Curved surfaces and doubly refracting crystals require further modelling.
:::

:::history A familiar sine law
The [Florida State University optics timeline](https://micro.magnet.fsu.edu/optics/timeline/1600-1699.html) places Snell's work in 1621. Compare the ray conventions in [Oregon State's optics lesson](https://boxsand.physics.oregonstate.edu/optics/ray-optics/lecture-1-rays-reflection-refraction-tir-dispersion).
:::

:::summary
- Measure angles from the normal.
- Apply the sine relation first.
- Use tangents for projected lengths.
- Reserve the simple depth ratio for small angles.
:::

## Exercises

:::exercise Surface versus normal {level=1 check="60"}
A ray makes 30° with the table. What angle in degrees does it make with the normal?
:::solution
The two angles sum to 90°, so the normal angle is 60°.
:::
:::

:::exercise Limiting depth {level=1 check="4"}
A point lies 8 mm deep in a material with index 2. Give the limiting apparent depth in mm.
:::solution
Divide eight by two to obtain 4 mm.
:::
:::

:::exercise Which part is virtual? {level=1}
Does the orange segment carry a physical light ray?
:::solution
It is a backward construction. The blue path represents the physical ray.
:::
:::

:::exercise Another inverse {level=2 check="9"}
The limiting apparent depth is 6 mm at index 1.5. Find the true depth in mm.
:::solution
Multiply six by 1.5 to get 9 mm.
:::
:::

:::exercise An angle in the material {level=2}
At air angle 30° and index 2, find the internal angle.
:::solution
The sine is $0.5/2=0.25$, giving about 14.48°.
:::
:::

:::exercise A very oblique value {level=2}
At 75°, index 1.6 and depth 8 mm, compare the lab depth with the normal limit.
:::solution
The display gives about 1.623 mm, compared with 5 mm at the limit. The oblique estimate is about one third as large.
:::
:::

:::exercise A useful identity {level=3}
Show that the apparent fraction also equals $\cos i/(n\cos r)$ for nonzero angles.
:::hint
Expand the tangent ratio before using refraction.
:::
:::solution
Replace both tangents by sines over cosines. The sine ratio $\sin r/\sin i$ equals $1/n$ by Snell's law. The remaining cosines give the expression.
:::
:::

:::exercise Missing information {level=3}
Two stones have the same near-normal apparent inclusion depth of 3 mm. Construct two possible combinations of true depth and index.
:::hint
Hold the ratio fixed while scaling both entries.
:::
:::solution
A depth of 4.5 mm at index 1.5 and 6 mm at index 2 both give 3 mm. The single apparent measurement cannot recover both unknowns.
:::
:::

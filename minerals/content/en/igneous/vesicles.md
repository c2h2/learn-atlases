Three slices from one lava block show a large round cavity, a small circular opening and a solid face. A visitor imagines two different sizes of bubble and a dense lower layer. A single spherical cavity can actually produce all three views. Where would the slices have to pass?

In rising magma, dissolved volatiles may separate as gas as pressure falls. Bubbles can expand, meet, escape or become trapped as the surrounding material solidifies. Scoria and pumice commonly preserve abundant cavities. Their size, shape and connectivity help describe the texture, while the composition of the solid walls requires separate evidence.

## A circular trace

:::definition Vesicle
A **vesicle** is the cavity left by a gas bubble in volcanic material. An **amygdule** is a former cavity filled by later minerals, such as quartz or calcite. A filled almond-shaped patch may preserve the outline of an older bubble even after its empty volume has disappeared.
:::

:::definition Vesicularity
Here **vesicularity** is the volume fraction of empty bubble cavities in a rock. In the model one spherical pore of radius $R$ lies at the centre of a cube 10 mm on each side. Its walls are perfectly smooth and it has no connection to the exterior.
:::

:::theorem The radius seen in section
At a signed offset $z$ from the centre, a plane passing through the interior cuts a circle of radius $r=\sqrt{R^2-z^2}$. Beyond the sphere there is no circle.
:::

:::proof
Draw a radius from the sphere centre to a point on the rim of the circle. Drop a perpendicular from the centre onto the plane. Together with the circle radius they form a right triangle with hypotenuse $R$ and legs $\lvert z\rvert$ and $r$. At tangency the circle shrinks to a point.
:::

:::example An off-centre window
For a radius of 4 mm and an offset of 2 mm, how much of the square face is empty?
:::solution
The squared radius is $16-4=12$ square millimetres. The opening covers $12\pi$ out of 100 square millimetres, about 37.70%. Its radius is about 3.46 mm, smaller than the true bubble radius.
:::
:::

:::widget vesicles
title: A section through a bubble
radius: 4
offset: 2
caption: Watch the blue plane in the side view. Move the offset from zero through 2 and 4 to 5 mm. Compare the face on the right with the reported pore volume. Repeat at negative offsets, then shrink the bubble while holding the plane 2 mm from the centre.
:::

## From volume to mass

:::example The same pore in three dimensions
What fraction of the whole cube does the 4 mm sphere occupy?
:::solution
Use $4\pi R^3/3$ for the sphere and $10^3$ for the cube, in cubic millimetres. The fraction is about 0.2681. A central section would give $16\pi/100$, about 0.5027, almost twice as much.
:::
:::

:::example Weigh a virtual cube
Solid material has density 2.70 grams per cubic centimetre. Find the mass of the cube with this pore and negligible gas mass.
:::solution
The whole cube occupies one cubic centimetre. The solid occupies about 0.7319 cubic centimetres. Multiplication gives about 1.976 g. Bulk density has the same numerical value in grams per cubic centimetre for this particular volume.
:::
:::

:::quiz
What changes when the section offset moves from +2 to −2 mm at fixed radius?
- [ ] The total empty volume
- [x] The location of the plane
- [ ] The area of the circular opening
:::solution
Squaring the offset removes its sign. Opposite positions have identical section radii.
:::
:::

Real lava can have stretched cavities. A circular outline on one face might be the end view of a long tube. Compare perpendicular faces or inspect a volume image before assigning a spherical geometry to the opening.

:::example A stack of slices
How can the average area recover the volume when the central slice strongly overestimates it?
:::solution
Stack equal, very thin layers across the entire cube. Multiply each opening area by the layer thickness and sum to approximate pore volume. Do the same for the full faces. The common thickness cancels from the ratio. Faces without openings outside the sphere contribute zero pore area and must be counted.
:::
:::

:::warning Connectivity needs separate evidence
Isolated circles on one face might join below it. A filled cavity can also resemble a large crystal in a photograph. Serial sections, three-dimensional images and mineral identification address different parts of these problems.
:::

:::history Compare natural cavities
The [Washington University collection of cavity photographs](https://sites.wustl.edu/meteoritesite/items/vesicles-in-meteorites/) includes both open and mineral-filled examples. Examine the outlines and ask whether a spherical model remains useful for each specimen.
:::

:::summary
- A section can miss a pore.
- A central cut gives the largest circle.
- Average over the full volume.
- Distinguish open space from mineral fill.
:::

## Exercises

:::exercise Largest trace {level=1 check="8"}
For $R=4$ mm, give the largest possible section diameter in mm.
:::solution
A central cut gives the full diameter of 8 mm.
:::
:::

:::exercise Missed bubble {level=1 check="0"}
A plane lies 4 mm from the centre of a 3 mm radius bubble. What is the pore area in square millimetres?
:::solution
The plane passes outside the sphere, so the area is zero.
:::
:::

:::exercise Secondary minerals {level=1}
What is a vesicle completely filled by later calcite called?
:::solution
It is an amygdule. Record calcite as the fill mineral.
:::
:::

:::exercise Recover the radius {level=2 check="3"}
A section radius is 2.4 mm at offset 1.8 mm. Find the sphere radius in mm.
:::solution
The squared lengths sum to $5.76+3.24=9$. Take the square root to obtain 3 mm.
:::
:::

:::exercise A change of scale {level=2}
At a central cut, double the bubble radius from 2 to 4 mm. Compare the area and volume factors.
:::solution
Area scales with the square, giving four times the opening. Volume scales with the cube, giving eight times the pore volume.
:::
:::

:::exercise Selection bias {level=2}
A catalogue prints only faces with conspicuous pores. Predict the bias in an average area fraction.
:::solution
Small and zero openings are underrepresented. The selected mean will tend to be too large.
:::
:::

:::exercise Invert a density {level=3}
A dry model rock has bulk density 2.16 and solid density 2.70 in the same units. Estimate its gas-filled volume fraction.
:::hint
Write bulk density as solid density times solid fraction.
:::
:::solution
With negligible gas mass, the solid fraction is $2.16/2.70=0.8$. Pores occupy the remaining 20%. Mixed solids or pore liquids require further information.
:::
:::

:::exercise Slices that intersect {level=3}
Uniformly choose a horizontal slice in the cube. For $R=4$ mm, what fraction miss the sphere? Compare the mean area fraction of intersecting slices with the whole-volume fraction.
:::hint
Consider the fraction of vertical positions with a nonzero opening.
:::
:::solution
The sphere spans eight of ten millimetres. About 20% miss. Those zeroes lower the overall mean to 0.2681, so the conditional mean among hits is $0.2681/0.8$, about 33.5%.
:::
:::

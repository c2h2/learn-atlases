Lay a square tile and a long smooth capsule side by side. The tile is as wide as it is long. The capsule has no sharp corners at all. A student asked which is more round could reasonably hesitate. In a sediment description we can resolve the hesitation by recording two different observations.

Begin with an image taken perpendicular to the surface of interest, with a scale in the same plane as the outline. Record the overall lengths first. Then examine the corners at a specified enlargement. A change of scale may reveal small chips along an edge that seemed smooth in a thumbnail.

## Three shape questions

:::definition Roundness
In sediment description, **roundness** concerns the sharpness or curvature of corners and edges relative to the grain. The model varies a common radius at four corners. Natural particles have unequal corners and may be compared with a visual reference chart under a stated convention.
:::

:::definition Aspect ratio and sphericity
The **aspect ratio** $L/W$ compares length with width in one projection. **Sphericity** concerns the overall three-dimensional form relative to a sphere. A disc seen face-on can have an aspect ratio of one and still be extremely thin.
:::

:::definition Circularity
For a planar region of area $A$ and perimeter $P$, a common circularity index is $C=4\pi A/P^2$. A circle reaches one. Elongation and an irregular or angular outline can each reduce the value. The index compresses many aspects of shape into a single number.
:::

:::theorem The rounded rectangle
For fixed outer lengths $L,W$ and corner radius $r$ up to $W/2$, the area is $LW-(4-\pi)r^2$ and the perimeter is $2(L+W)-(8-2\pi)r$.
:::

:::proof
Remove a square of side $r$ from each corner, then put back a quarter disc at each cut. Together those sectors have the area of one disc. On the boundary eight straight lengths of $r$ disappear, replaced by four quarter arcs that total one circumference.
:::

:::example A grain with square corners
With length 4 mm, width 2 mm and no rounding, find the aspect ratio and circularity.
:::solution
The ratio is two. The area is 8 square millimetres and perimeter 12 mm. Circularity is $32\pi/144$, about 0.698. Keep this as a reference for changes to the corners.
:::
:::

:::widget roundness
title: Corners and grain proportions
elongation: 2
corners: 60
caption: Hold the ratio at 2 and increase rounding to 100%. The radius indicator at the top left reaches 1 mm. Now vary the length while keeping full rounding. Finally find a shorter, less rounded outline that gives almost the same circularity as the fully rounded 4 mm example.
:::

## Reading collisions in a grain outline

Impacts and rubbing during transport can remove exposed corners, yet grain strength, cleavage, pre-existing weathering and the initial shape all influence what survives. A fresh fracture can introduce a sharp edge to a previously rounded pebble. Compare grains of similar composition and size before attributing a difference to travel history.

:::example A maximum corner radius
Round the 4 by 2 mm grain fully. Is it now a circle?
:::solution
At $r=1$ mm the two ends are semicircles. Two straight sides of length 2 mm remain. The area is $4+\pi$ and perimeter $4+2\pi$ in the corresponding units. Circularity rises to about 0.849.
:::
:::

:::example Nearly identical readouts
Compare aspect ratio 1.5 and rounding 40% with the fully rounded capsule above.
:::solution
The shorter grain has $L=3$ mm and $r=0.4$ mm. Its area is about 5.863 square millimetres and perimeter 9.313 mm. The displayed circularity is also 0.849. Shortening has compensated for sharper corners at this precision.
:::
:::

:::quiz
Which observation most directly distinguishes an equant grain from a thin disc with the same circular plan view?
- [x] An edge-on view at the same scale
- [ ] Another copy of the plan view
- [ ] The colour of the background
:::solution
The side projection reveals thickness, which the plan view lost.
:::
:::

When tracing an image, decide how to handle small pits and narrow indentations. A coarse tracing bridges some of these features. A finely resolved tracing may follow each one, adding considerable boundary length while changing the enclosed area very little.

:::example A rough pixel boundary
A traced outline has the correct area but its perimeter is overestimated by 10%. Estimate the effect on circularity.
:::solution
The denominator increases by a factor of $1.1^2=1.21$. The estimate is about 82.6% of the correct value. Comparing images traced by different methods can create an apparent shape change.
:::
:::

:::warning Geometry and transport
The slider replaces corners while keeping outer dimensions fixed. It has no time axis and makes no abrasion-rate prediction. A percentage here specifies a geometric radius and cannot be converted into kilometres of transport.
:::

:::history Grain shape in sediment descriptions
Compare the separate questions in the [Middlebury College exercise on particle shape](https://cdn.serc.carleton.edu/files/NAGTWorkshops/sedimentary/activities/particle_shape.pdf). When a report supplies several shape measures, record the convention and projection for each.
:::

:::summary
- Separate corners from elongation.
- Specify the projection.
- Circularity combines area and perimeter.
- Compare images at matched resolution.
:::

## Exercises

:::exercise A long clast {level=1 check="3"}
What is the aspect ratio of a 6 by 2 mm clast?
:::solution
Divide six by two to obtain three.
:::
:::

:::exercise Largest corner {level=1 check="1"}
For width 2 mm, what is the largest corner radius in mm?
:::solution
Half the width gives 1 mm.
:::
:::

:::exercise The hidden dimension {level=1}
What shape information is missing from a single overhead photograph?
:::solution
Thickness and the hidden underside cannot generally be recovered from one projected outline.
:::
:::

:::exercise A smaller image {level=2 check="4"}
At half the linear magnification with the same pixel pitch, by what factor does the area in pixels decrease?
:::solution
Both dimensions halve, so the area falls to one quarter, a factor of four.
:::
:::

:::exercise A circular limit {level=2}
Give the two slider settings that produce a circle and verify the index.
:::solution
Aspect ratio one and rounding 100% give radius 1 mm. Then $4\pi\cdot\pi/(2\pi)^2=1$.
:::
:::

:::exercise A smooth elongated stone {level=2}
Compare a fully rounded grain of aspect ratio three with the original sharp rectangle of aspect ratio two.
:::solution
The smooth grain reads 0.686, slightly below 0.698. Its greater elongation offsets the smooth ends.
:::
:::

:::exercise Scale invariance {level=3}
Prove that exact enlargement by factor $k>0$ preserves circularity.
:::hint
Consider the units of each quantity.
:::
:::solution
Area becomes $k^2 A$ and perimeter becomes $kP$. The two factors of $k^2$ cancel from the ratio. Pixel errors may still affect a measured index.
:::
:::

:::exercise A transport claim {level=3}
A sandstone contains rounded quartz and angular feldspar. Someone proposes two different transport distances. Give a competing explanation and a test.
:::hint
Hold mineral properties in mind as well as distance.
:::
:::solution
Different cleavage and resistance to breakage can preserve or create sharp feldspar edges on a common journey. Compare grain-size-matched populations upstream and downstream and look for fresh fracture surfaces.
:::
:::

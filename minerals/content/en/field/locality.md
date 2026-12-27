An accession card places a calcite specimen somewhere inside a rectangle on an old map. A recent catalogue gives a coordinate to six decimal places. Both records may refer to exactly the same information if someone digitised the centre of the rectangle. Anyone using that point alone might assign the specimen to a bed on the wrong side of a fault.

In this exercise the rectangle covers all plausible collection positions according to the original label. It is 2 mm high on the map. Its width, map scale and a separate possible shift in the plotted centre are known. Our task is to describe the locality for a reader who may have no access to the map.

## A point with a radius

:::definition Verbatim locality
A **verbatim locality** preserves the wording on the original record, including historical spellings, units and ambiguities. Keep the image or reference to the map with it. A later interpretation belongs in another field, where a correction can be dated and explained.
:::

:::definition Footprint
A **footprint** describes the area associated with a locality interpretation. The shape may be a polygon along a quarry wall or a set of separate patches. Here the orange rectangle is a simplified footprint in a flat local coordinate system, with ground distances measured in metres.
:::

:::definition Point-radius georeference
A **point-radius georeference** records a representative centre with its coordinate reference information and a radius enclosing the interpreted location and its uncertainty. In this model the radius is an upper bound. It assigns no probabilities to positions inside the circle.
:::

For scale one to $N$, multiply each map length in millimetres by $N$, then divide by a thousand to get metres. Call the rectangle's full ground width $w$ and height $h$. Allow its centre to shift by any vector of length at most $e$ metres. The scale and orientation are assumed exact.

:::theorem Enclose every corner
The smallest guaranteed radius about the recorded centre is $R=\tfrac12\sqrt{w^2+h^2}+e$.
:::

:::proof
The farthest point of the rectangle from its own centre is a corner at half the diagonal distance. From the recorded centre first move to the true centre, then to that corner. The triangle inequality bounds the total separation by the sum of the two lengths. An outward shift along a diagonal attains this bound.
:::

:::example Read the original map
At one to 25,000, what footprint does a 4 mm by 2 mm mark represent?
:::solution
One millimetre spans 25 m on the ground. The rectangle covers 100 m by 50 m. The distance from its centre to a corner is $\sqrt{50^2+25^2}$, about 55.90 m.
:::
:::

:::widget locality
title: How large is a locality?
denom: 25000
width: 4
error: 20
caption: Follow the dark line to a corner and the purple extension to the enclosing circle. Set the error to zero, then restore it to 20 m. Change the scale denominator to 50,000. The drawing fits each circle to the frame, so use the readouts to compare ground sizes.
:::

## Publish enough to reconstruct the estimate

:::example Add the positional allowance
A map alignment check permits a 20 m shift in any direction. What radius should be entered in whole metres for the first footprint?
:::solution
Add 20 m to the corner distance, giving about 75.90 m. Round upwards to 76 m to preserve the bound. The diameter of about 151.8 m would overstate the required radius considerably.
:::
:::

:::quiz
Which change can narrow the defensible radius?
- [ ] Report more coordinate digits.
- [x] Locate a second sketch identifying one corner of the quarry.
- [ ] Redraw the same circle in finer ink.
:::solution
An independent sketch tied to the specimen may restrict the footprint. Display precision cannot add locality evidence.
:::
:::

:::example Smaller-scale source
Keep the paper dimensions but double the scale denominator to 50,000. Does the radius double?
:::solution
Ground dimensions become 200 m by 100 m. The half-diagonal doubles to about 111.80 m. The same 20 m allowance gives 131.80 m. Only the footprint term doubled.
:::
:::

:::example A fault through the circle
A mapped fault lies 70 m east of the original centre. Does the 76 m circle prove that the locality extends across it?
:::solution
Take a straight north–south fault. The rectangle reaches 50 m east, plus at most 20 m shift. It could just touch the fault. The extra space inside the circle comes from enclosing the diagonal corners.
:::
:::

:::warning Protect the record
Use invented localities here. Preserve source permissions and institutional restrictions on releasing sensitive positions. A generalised public location needs an explicit explanation and must never overwrite the original record.
:::

:::history Documenting uncertainty
Wieczorek and colleagues described the point-radius method in 2004. The [GBIF georeferencing guide](https://docs.gbif.org/georeferencing-best-practices/1.0/en/) discusses the underlying sources of uncertainty and the information needed to document a decision.
:::

:::summary
- Preserve original wording and map references.
- Convert both dimensions to metres.
- Add the allowed shift to the half-diagonal.
- Keep the footprint alongside its circle.
:::

## Exercises

:::exercise Scale check {level=1 check="10"}
At one to 10,000 how many metres does one millimetre represent?
:::solution
Ten thousand millimetres equal 10 m.
:::
:::

:::exercise Simple diagonal {level=1 check="25"}
A 30 m by 40 m rectangle has what corner distance from its centre in metres?
:::solution
The diagonal is 50 m and its half is 25 m.
:::
:::

:::exercise Original script {level=1}
Where should a corrected place name go?
:::solution
Add an interpretation field and retain the original spelling with its source.
:::
:::

:::exercise Include a shift {level=2 check="45"}
With a 25 m corner distance and 20 m shift, what is the bounding radius in metres?
:::solution
The worst alignment gives 25 plus 20, or 45 m.
:::
:::

:::exercise Wider mark {level=2 check="124"}
At one to 25,000 set width to 8 mm and shift to 20 m. Round the required radius up to whole metres.
:::solution
The half-diagonal is about 103.08 m. Add 20 and round 123.08 up to 124 m.
:::
:::

:::exercise No shift {level=2}
Does zero alignment error mean a point locality?
:::solution
The footprint still spans a finite area. The radius falls to its corner distance.
:::
:::

:::exercise Quadrature challenge {level=3}
Why would the square root of $d^2+e^2$ fail as a guaranteed bound for corner distance $d$ and possible shift $e$?
:::hint
Draw both segments along a single line.
:::
:::solution
It describes perpendicular vectors. A parallel outward shift can reach $d+e$, larger whenever both lengths are positive.
:::
:::

:::exercise Two candidate quarries {level=3}
A historical name could mean either of two separated quarries. How would you prevent a false claim about the ground between them?
:::hint
Separate a compact search index from the underlying interpretation.
:::
:::solution
Retain two candidate polygons and document the unresolved name. If a single enclosing circle is required, state that it includes intervening land excluded by the evidence. Seek a dated map to distinguish the sites.
:::
:::

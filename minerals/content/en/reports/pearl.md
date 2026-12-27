A pearl radiograph contains a narrow circular feature. The centre looks comparatively uniform. One reader calls it a bead boundary and another imagines a large circular hole. Before interpreting the feature, reconstruct how a very thin layer appears when all the material along a line is combined into a single image value.

Work only with the simulated image and published examples. The left panel is an imaginary section through the centre of a spherical pearl. The right panel is the projected signal along one diameter of an image. These pictures encode different quantities even though they refer to the same object.

## Questions of pearl formation

:::definition Natural and cultured pearls
A **natural pearl** forms in a mollusc without deliberate human intervention in pearl formation. A **cultured pearl** results from human intervention that initiates or directs pearl formation. Some cultured pearls contain a bead and others do not. These categories concern formation history.
:::

:::definition Radiographic projection
A projection records the effect of material along each path through the object. Structures at different depths overlap. A tomographic reconstruction uses multiple projections to estimate a volume, allowing internal slices to be examined. Neither kind of image automatically names the origin of a pearl.
:::

In a bead-cultured example a boundary may separate a spherical nucleus from later deposits. Some non-bead cultured pearls show cavities or narrow irregular structures. Natural pearls can preserve concentric growth features. Appearances overlap. In particular, the absence of an obvious bead cannot by itself establish natural origin.

## Model a buried spherical layer

Take an outer radius of 5 mm. Most of the model has a single illustrative attenuation coefficient of 0.12 per millimetre. Inside lies a thin spherical layer with coefficient 0.02 per millimetre. Its outer radius is $r$ and its thickness is $w$. All material inside that layer has the same coefficient as the outer body. The two values are invented for geometry practice.

:::theorem Chord difference and attenuation
For a ray offset $x$ from the centre, define $L(R,x)=2\sqrt{\max(0,R^2-x^2)}$. The total path is $L(5,x)$ and the low-attenuation path is $B=L(r,x)-L(r-w,x)$. The model transmission is $I/I_0=\exp[-0.12L(5,x)+0.10B]$.
:::

:::proof
A perpendicular from the centre bisects a chord. The right triangle gives its half length. Subtract the chord through the inner sphere from the chord through the enclosing sphere to leave only the thin layer. The total attenuation exponent is $-0.12(L-B)-0.02B$, which simplifies to the stated expression.
:::

:::example A central ray
Set $r=3.5$ mm, $w=0.2$ mm and $x=0$. How much of the full chord belongs to the thin layer?
:::solution
The chord through the pearl is 10 mm. The layer is crossed twice at right angles, giving 0.4 mm total. The exponent is $-1.2+0.04=-1.16$, so about 31.35% is transmitted.
:::
:::

:::widget pearl
title: A pearl in projection
radius: 3.5
band: 0.2
offset: 3.3
caption: Keep the inner geometry fixed and move the blue ray from zero offset towards the edge. Orange segments show the part of the path in the thin layer. Compare offsets 3.3 and 3.5 mm. Then set layer thickness to zero. Which parts of the projected curve disappear?
:::

## The strongest contrast may be off centre

:::example Touch the inner sphere
At offset 3.3 mm with the default layer, why is the orange segment so long?
:::solution
The ray just touches the inner sphere. Its chord through the outer part of the layer is $2\sqrt{3.5^2-3.3^2}$, about 2.332 mm. This is nearly six times the central layer path even though the radial thickness is unchanged. Transmission reaches about 51.26%.
:::
:::

:::example The layer disappears
What does a ray at offset 3.5 mm record?
:::solution
The ray is tangent to the layer's outer sphere. It has zero path length within the low-attenuation material. Its total chord is about 7.141 mm and the transmitted fraction drops to about 42.44%.
:::
:::

:::quiz
Why could the thin layer produce a ring in the full projected image?
- [ ] The centre is hollow
- [ ] The layer has a larger thickness on the left
- [x] Many rays at the same radial offset have the same enhanced signal
:::solution
Spherical symmetry repeats each off-centre feature around a circle of equal offsets.
:::
:::

:::example Remove the contrast
At 3.3 mm offset set the band thickness to zero. How does the projected signal compare?
:::solution
The full chord remains about 7.513 mm but the entire chord now has the larger coefficient. Transmission is about 40.60%. Comparing this value with 51.26% isolates the effect of the layer at the same chord length.
:::
:::

:::warning Projection ambiguity
The model assumes a spherical object and ignores scattering and instrumental blur. A real radiograph may display high transmission as dark or light depending on image convention. Compare documented views and qualified interpretations. This exercise uses mathematical records only and gives no procedure for operating imaging equipment.
:::

:::history Reading a projection and a volume
A [2024 Gems & Gemology review of X-ray imaging](https://www.gia.edu/gems-gemology/winter-2024-x-ray-imaging) compares pearl structure in radiography and computed microtomography. Examine which internal features become easier to separate when the image is reconstructed in slices.
:::

:::summary
- A projection adds contributions along a path.
- Subtract chords to isolate a layer.
- Compare rays at the same offset.
- Avoid origin claims from a ring alone.
:::

## Exercises

:::exercise A diameter {level=1 check="10"}
What is the central chord length in mm for the model pearl?
:::solution
Twice the 5 mm radius gives 10 mm.
:::
:::

:::exercise Touch the outer surface {level=1 check="0"}
At offset 5 mm, what is the total material path in mm?
:::solution
The ray touches the sphere at one point only. The chord length is zero.
:::
:::

:::exercise Origin question {level=1}
Does the lack of an obvious bead establish that a pearl formed naturally?
:::solution
No. Non-bead cultured pearls also lack a bead. Internal structure and other evidence need consideration.
:::
:::

:::exercise Two passages {level=2 check="0.6"}
At the centre, what is the layer path in mm for a radial thickness of 0.3 mm?
:::solution
Two equal passages of 0.3 mm sum to 0.6 mm.
:::
:::

:::exercise Symmetry {level=2}
How does the projected value at $x=-3.3$ compare with that at $x=3.3$?
:::solution
They are identical. Each chord depends on the square of the offset and the model is concentric.
:::
:::

:::exercise The image edge {level=2}
Why does the transmitted fraction approach one at the edge?
:::solution
The chord length tends to zero, so the attenuation exponent tends to zero and its exponential approaches one.
:::
:::

:::exercise Recover a radius {level=3}
A spherical band has its inner tangent enhancement at 3.8 mm and radial thickness 0.2 mm. Find its outer radius and the central band path.
:::hint
Distinguish the two radii of the band.
:::
:::solution
The tangent is at the inner radius. Adding 0.2 gives 4.0 mm. The central ray crosses the thickness twice, totalling 0.4 mm.
:::
:::

:::exercise One chord, many interiors {level=3}
Would a single central measurement distinguish a band at 3.5 mm from one at 4 mm with the same thickness and coefficients?
:::hint
Evaluate the difference of the two central chords.
:::
:::solution
No. The total central path is always ten and the band path twice the thickness. Off-centre measurements locate the tangent features and help distinguish the radii.
:::
:::

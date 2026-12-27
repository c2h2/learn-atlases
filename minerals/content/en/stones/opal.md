An opal shows a patch of orange at one viewing angle. Tilt it, and a green flash replaces the orange. Tilt farther and the patch turns blue or disappears. A drawing of the chemical composition alone cannot account for this behaviour. We need the dimensions and orientation of ordered regions inside the stone.

This experiment follows a single ideal region. The light source and viewing direction move together in a symmetric reflection geometry, each making the same angle with the surface normal. The more complicated changes seen when a real stone is turned beneath a fixed lamp can involve many such domains at once.

## Silica at a second scale

:::definition Play of colour
Opal is a hydrated silica material. In some gem opals, small silica spheres of closely similar size are arranged in ordered arrays. **Play of colour** is a shifting spectral effect associated with diffraction by such structures. An opal can also have a body colour visible without these flashes.
:::

:::definition Ordered domain
A **domain** here is a region sharing a consistent packing arrangement and orientation. Atomic order within an individual silica particle and positional order among many particles are separate questions. A collection of internally disordered particles can have very regular centre positions.
:::

Take equally sized spheres of diameter $D$ in close packing. Three touching spheres in one layer have centres at the corners of an equilateral triangle. A fourth rests above the central hollow. Its centre is a distance $D$ from each of the three lower centres. The horizontal projection of one such connection has length $D/\sqrt{3}$.

:::theorem Spacing and the selected wavelength
The perpendicular layer spacing is $d=\sqrt{2/3}D$. At internal angle $\beta$ to the layer normal the first-order reflected wavelength in vacuum is approximately $\lambda=2n_{\rm eff}d\cos\beta$.
:::

:::proof
The perpendicular gap is the other leg of a right triangle with hypotenuse $D$ and horizontal leg $D/\sqrt3$. Squaring gives $d^2=2D^2/3$. In symmetric reflection the extra geometric path between waves from adjacent planes is $2d\cos\beta$. Multiply by the effective refractive index and set the optical path difference to one wavelength.
:::

The lab takes an external angle $i$ in air. With the layers parallel to the surface, $\sin\beta=\sin i/n_{\rm eff}$. Substitution gives $\lambda=2d\sqrt{n_{\rm eff}^2-\sin^2 i}$. As the external angle increases from zero, this expression predicts a shift to shorter wavelengths.

:::example The reference patch
Use diameter 260 nm and effective index 1.40 with the source and observer on the normal. Find the spacing and peak.
:::solution
The spacing is about $0.81650(260)=212.29$ nm. At zero angle the cosine is one. The predicted peak is about 594.41 nm, in the orange part of the lab colour key.
:::
:::

:::widget opal
title: Colour from ordered spheres
diameter: 260
tilt: 30
effective: 1.4
caption: Increase the external angle from zero to 30°, then to 60°. Track the vertical mark on the colour strip. The left drawing shows projected sphere centres and two dashed layer planes. The ray sketch indicates direction. It shows a single reflection for clarity while the peak calculation compares neighbouring layers.
:::

## More than one route to a colour

:::example The moving patch
Complete the opening experiment at the default diameter and index.
:::solution
At external angle 30° the internal angle is only about 20.92°. The peak moves to 555.21 nm. At 60° outside, the internal angle is about 38.21° and the peak about 467.04 nm. The sphere diameter remains fixed throughout.
:::
:::

:::example Change the sphere diameter
Compare diameters 200 and 300 nm at normal incidence and effective index 1.40.
:::solution
The peaks are about 457.24 and 685.86 nm. Their ratio is 1.5 when the larger is divided by the smaller, exactly the ratio of the diameters before rounding. These patches could represent differently sized domains in one specimen.
:::
:::

:::quiz
At fixed angle and diameter, how does a larger effective index change the model peak?
- [ ] It leaves the peak fixed
- [ ] It shortens the wavelength
- [x] It lengthens the wavelength
:::solution
The index squared appears as a positive term under the square root. Larger values increase the optical path difference.
:::
:::

:::example Beyond the visible key
At normal incidence and effective index 1.40, compare diameters 150 and 380 nm.
:::solution
The predictions are about 342.93 nm and 868.75 nm. The first lies in the ultraviolet and the second in the infrared. The teaching swatch is neutral outside its 380–750 nm display range. This says nothing about other wavelengths scattered by the stone.
:::
:::

:::warning A single perfect arrangement
The calculation selects a peak wavelength. It omits the number of coherent layers, departures from regular packing, absorption, intensity and other orders. Disorder can weaken diffraction dramatically. A uniform body colour or the absence of a flash in one photograph cannot establish the structure.
:::

:::history From small spheres to large patches
The [GIA study of digit patterns in gem opal](https://www.gia.edu/gems-gemology/FA13-opal-digit-patterns-rondeau) discusses Sanders's 1964 work and compares several kinds of ordered structure. Trace the difference between nanoscale spacing and visible domains in its images.
:::

:::summary
- Separate body colour from play of colour.
- Derive layer spacing from sphere diameter.
- Convert the air angle to the internal angle.
- Treat the peak as one part of appearance.
:::

## Exercises

:::exercise View along the normal {level=1 check="0"}
At zero external angle, what is the internal angle in degrees?
:::solution
The refracted sine vanishes, giving zero.
:::
:::

:::exercise A length comparison {level=1}
Is the layer gap larger or smaller than one diameter?
:::solution
The gap is smaller because the upper spheres occupy hollows between the lower ones.
:::
:::

:::exercise An ultraviolet result {level=1}
Which side of the visible strip lies next to the ultraviolet?
:::solution
The shorter-wavelength side near 380 nm, on the left.
:::
:::

:::exercise A known spacing {level=2 check="560"}
For a 200 nm layer spacing and index 1.4, give the normal-incidence peak in nm.
:::solution
Twice 200 times 1.4 gives 560 nm.
:::
:::

:::exercise The wrong cosine {level=2}
Why would using the external 60° in the cosine give too short a wavelength?
:::solution
Refraction reduces the internal angle below 60°. Its cosine is larger than the external cosine of 0.5, so the correct wavelength is longer.
:::
:::

:::exercise A controlled comparison {level=2}
At diameter 250 nm and outside angle 30°, compare effective indices 1.30 and 1.50.
:::solution
The respective peaks are about 489.90 and 577.35 nm. Both optical path and internal angle change.
:::
:::

:::exercise A diameter from a peak {level=3}
A normal-incidence peak is 600 nm and the effective index is assumed to be 1.40. Estimate the sphere diameter.
:::hint
Use the normal-incidence limit of the peak equation.
:::
:::solution
Divide by $2(1.40)\sqrt{2/3}$ to get about 262.4 nm. Uncertainty in index carries into the diameter estimate.
:::
:::

:::exercise Compare two mechanisms {level=3}
How would an angle series help distinguish this model from the absorption model of ruby?
:::hint
Compare peak position and amplitude separately.
:::
:::solution
Ordered layers predict a systematic shift of peak wavelength with angle at fixed diameter. The simple ruby model changes absorption strength with path while its underlying band centres stay fixed. Real specimens may show more than one optical effect, so a measured spectrum is preferable to a colour name.
:::
:::

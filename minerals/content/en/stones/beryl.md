In a tray of hexagonal crystals, an aquamarine sits beside a green emerald and a pink morganite. Their colours suggest very different materials. The mineral cards place them under one species. What do they share, and how might a measurement along one direction conceal an optical property of all three?

Treat those as separate problems. Crystal chemistry connects the names through a shared host structure and different minor constituents. Optical geometry explains why one orientation may reveal two phase indices and another only one. A numerical index difference is insufficient to assign one of the colour variety names.

## One species with several gem names

:::definition Beryl
Beryl is a ring silicate with ideal formula $\mathrm{Be_3Al_2Si_6O_{18}}$. Rings of six linked silicate tetrahedra are a structural feature. The long direction of a well-formed hexagonal prism commonly follows the crystallographic $c$ axis, which is also the optic axis in the ideal model.
:::

Chromium or vanadium can contribute the green of emerald. Iron is important in blue aquamarine and yellow heliodor. Manganese is associated with pink morganite. A very pale green beryl raises a naming question because colour strength and reporting convention matter as well as the presence of an element. Keep the elemental observation distinct from a variety decision.

:::definition Negative uniaxial crystal
A **uniaxial** crystal has a single optic axis. The ordinary phase index $n_o$ is independent of wave-normal direction. The principal extraordinary index $n_e$ applies to propagation perpendicular to the axis. A negative uniaxial crystal such as beryl has $n_e<n_o$.
:::

A wave normal is perpendicular to a surface of equal phase. For the extraordinary wave its direction can differ from the direction in which energy travels. In this lab the orange arrow represents the wave normal. The exercise concerns phase indices, leaving the path of energy through actual cut facets for a more complete optical model.

:::theorem The index at an intermediate angle
Let $\theta$ be the angle between the wave normal and the optic axis. The effective extraordinary phase index satisfies $1/n_e(\theta)^2=\cos^2\theta/n_o^2+\sin^2\theta/n_e^2$.
:::

:::proof
In a principal section of the optical indicatrix, use coordinates $x,z$ across and along the axis. The ellipse has equation $x^2/n_o^2+z^2/n_e^2=1$. Its radius perpendicular to the wave normal has components $x=N\cos\theta$ and $z=-N\sin\theta$. Substitution gives the formula with $N=n_e(\theta)$.
:::

:::example Read the principal values
Use ordinary index 1.585 and maximum difference 0.006. What principal extraordinary index is implied?
:::solution
The crystal is negative, so subtract the difference. The result is 1.579. These example values describe the model at one wavelength. The name of a variety is still open.
:::
:::

:::widget beryl
title: Looking along and across beryl
tilt: 45
ordinary: 1.585
split: 0.006
caption: Sweep the angle from zero to 90° while watching the blue curve. Its vertical coordinate is the current index difference divided by 0.010. Read the numerical difference below the figure. Then keep the angle at 45° and change the maximum difference. Which setting hides the difference for every allowed pair of principal indices?
:::

## The optic axis can hide the split

:::example Look along the axis
Evaluate the formula at zero and at a right angle.
:::solution
At zero the sine term vanishes, leaving $n_e(0)=n_o$. At 90° the cosine term vanishes and the extraordinary index reaches 1.579. The corresponding differences are zero and 0.006. The same crystal supplies both results.
:::
:::

:::example The diagonal view
At 45° what effective extraordinary index and difference should appear?
:::solution
Both squared trigonometric factors are one half. Average the inverse squares and take the inverse square root. This gives about 1.58199, a difference of about 0.00301. The arithmetic midpoint happens to be close here because the two principal values are close.
:::
:::

:::quiz
Which observation could occur in an otherwise anisotropic beryl?
- [ ] A principal extraordinary index larger than the ordinary one
- [x] A zero index difference along the optic axis
- [ ] A different mineral species whenever the arrow turns
:::solution
The two phase indices coincide in one special direction. The underlying crystal symmetry remains the same.
:::
:::

The direction of the wave normal is measured inside the material. An external angle in air would first require a refraction calculation at the entry face, whose orientation relative to the crystal axis must also be known.

:::example A second observation
A record gives a difference near 0.0015 and assumes that is the maximum. Can the default model reproduce it?
:::solution
Yes. At 30° it gives about 0.00151, while its maximum remains 0.006. A single orientation can substantially underestimate the principal difference. Compare the reading at 60°, about 0.00451.
:::
:::

:::warning Optical sign and colour
The word negative describes the ordering of the two principal phase indices. It carries no judgement about the material's quality. Colour changes with polarisation involve directional absorption, a different property discussed in [[microscope/pleochroism]].
:::

:::history Compare real variety records
The [Gübelin Gem Project beryl collection](https://www.gia.edu/gia-gem-project-beryl) groups several varieties together. Compare the [University of Nebraska–Lincoln aquamarine description](https://csd.unl.edu/geology/gems/birthstones/aquamarine) with the principal values used here.
:::

:::summary
- Link varieties to a shared host.
- Identify the optic axis.
- Separate principal and effective indices.
- Compare several propagation directions.
:::

## Exercises

:::exercise Ring size {level=1 check="6"}
How many silicate tetrahedra form the characteristic beryl ring?
:::solution
Six tetrahedra link to form each ring.
:::
:::

:::exercise The lower index {level=1 check="1.579"}
Subtract the default difference from the default ordinary index. What is the result?
:::solution
The subtraction $1.585-0.006$ gives 1.579.
:::
:::

:::exercise Pink beryl {level=1}
Which gem variety is associated with manganese in pink beryl?
:::solution
The variety is morganite.
:::
:::

:::exercise Largest difference {level=2 check="90"}
At what angle in degrees to the optic axis is the model split largest?
:::solution
The maximum occurs perpendicular to the axis, at 90°.
:::
:::

:::exercise A scale reading {level=2}
The plotted height is 0.6 on the vertical scale. What index difference does that mean?
:::solution
Multiply 0.6 by 0.010 to obtain 0.006.
:::
:::

:::exercise A structural connection {level=2}
Why can a green emerald and blue aquamarine share an ideal formula?
:::solution
The formula describes the beryl host. Different minor constituents affect visible absorption without requiring different host structures.
:::
:::

:::exercise Inside the range {level=3}
Prove that the effective extraordinary index remains between the two principal values.
:::hint
Use the boundedness of a weighted average.
:::
:::solution
The squared sine and cosine are nonnegative and sum to one. Their weighted average of inverse squares lies between the endpoints. The inverse square root reverses their order and still lies within the corresponding index interval.
:::
:::

:::exercise An orientation estimate {level=3}
The default crystal gives effective extraordinary index 1.58049. Estimate the angle from the experiment and explain what extra information made this possible.
:::hint
Compare the difference with the maximum at 90°.
:::
:::solution
The curve reaches this value near 60°. Both principal indices and the negative uniaxial model were specified. Without them many materials and angles could fit the same effective reading.
:::
:::

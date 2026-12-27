A nearly colourless grain disappears along one edge of a microscope image. A slight change in focus brings out a bright fringe that slides into the grain. An old caption says only “focus up”. Does the grain have a higher refractive index than its surroundings? The answer depends on which part of the microscope went up.

A transmitted-light microscope sends light through a thin specimen towards the objective. Either the stage carrying the specimen or the objective itself can move during focusing. Raising the objective increases their separation. Raising the stage decreases it. To interpret a sequence of images reliably, use the separation as the common reference.

## What makes an edge visible?

:::definition Refractive index
The **refractive index** $n$ of a transparent material for a specified wave is the speed of light in vacuum divided by its phase speed in that material. It is dimensionless. Compare indices at the same wavelength. Some crystals present different indices for different vibration directions.
:::

:::definition Optical relief
**Relief** describes how strongly a transparent grain stands out from its surroundings in a microscope view. A large difference between the effective indices of grain and medium often gives a strong boundary. A near match can make the boundary difficult to follow. This apparent relief need not correspond to physical height.
:::

:::definition Becke line
A **Becke line** is a narrow bright fringe near the interface of two transparent materials of different refractive indices when the image is slightly out of focus. Following its movement through a controlled focus change gives information about which index is higher.
:::

Write G for the grain and M for the medium. Define the signed index contrast as $\Delta n=n_G-n_M$. The size of the difference helps predict how prominent the outline may be. The sign tells which material has the larger index. Two grains can have contrasts of equal magnitude with opposite signs.

:::theorem A direction rule for a focus sequence
In the usual transmitted-light Becke test with a suitable boundary, increasing the specimen–objective distance moves the bright line towards the higher-index side. Decreasing that distance through focus reverses the observation.
:::

:::proof
Refraction at the boundary redistributes light near the interface. In a simple convex high-index grain, rays passing the edges are directed towards the grain interior on the far side. A plane sampled just beyond the specimen by the increased separation shows the inward concentration. Sampling on the other side of focus reverses the apparent displacement. This ray picture explains the usual sign convention for this geometry.
:::

:::example The first virtual grain
G has index 1.560 and M has index 1.540. Predict the line movement when the specimen moves farther from the objective.
:::solution
The signed difference is $+0.020$. The grain is the higher-index material. With an increase in separation, the bright line moves inside the circular boundary. In a view on the other side of focus the fringe appears outside it.
:::
:::

:::widget relief
title: A moving line at the grain boundary
grain: 1.56
medium: 1.54
focus: 2
caption: Move the distance control from −2 to zero to +2 with the indices fixed. Swap the grain and medium indices and repeat. Then bring both to 1.550. Compare line direction with the visibility of the outline. The offset and contrast are exaggerated to show the sign.
:::

## Recover a bound on the unknown

:::example Resolve the phrase “focus up”
A line moves into the grain as a component rises. Give the two possible interpretations of the opening note.
:::solution
If the objective rises, the separation increases and the grain has the higher index. If the stage rises, separation decreases and the grain has the lower index. Without identifying the moving component, the note leaves the sign unresolved.
:::
:::

:::example Two comparison records
At increasing separation, a grain draws the line inward in a medium of index 1.530 and outward in a medium of index 1.550. Bound its index.
:::solution
The first record gives $n_G>1.530$ and the second $n_G<1.550$. Their intersection is the open interval between these two references. The midpoint is a possible value, yet neither observation measures an exact refractive index.
:::
:::

:::quiz
A conspicuous outline is visible but its motion was never recorded. What can its strength alone suggest?
- [ ] The grain must have the higher index.
- [x] The magnitude of index contrast may be appreciable.
- [ ] The two refractive indices must be equal.
:::solution
Large positive and large negative contrasts can both produce strong relief. The direction test supplies the sign.
:::
:::

:::example A rotation changes the result
At the same setting of increased separation, the line is inside at one stage angle and outside after a quarter turn. What could explain this?
:::solution
A grain with direction-dependent optical properties can present different effective indices to plane-polarised light. If the reference index lies between them, the sign can reverse. Record the polarisation and stage angle and confirm that the same boundary was followed.
:::
:::

:::warning An idealised edge
Surface texture, absorption, multiple interfaces, aperture and illumination can all affect a real fringe. The lab shows one smooth circular boundary and a qualitative direction rule. The distance setting has no unit, and its apparent line displacement cannot calibrate an index difference.
:::

:::history Becke’s observation
Dick van Hilten traces this observation to Friedrich Becke’s work in 1893 (*American Mineralogist*, volume 66, 1981, pp. 1089–1091). Compare the moving objective in [Florida State University’s account](https://micro.magnet.fsu.edu/optics/timeline/people/becke.html) with the moving stage in the [Guide to Thin Section Microscopy](https://cdn.serc.carleton.edu/files/NAGTWorkshops/mineralogy/thin_section_microscopy.pdf). Raising the objective and lowering the stage both increase their separation.
:::

:::summary
- Specify which part moved.
- Use the specimen–objective distance as a reference.
- Separate contrast magnitude from its sign.
- Preserve the wavelength and stage orientation.
:::

## Exercises

:::exercise Index contrast {level=1 check="0.025"}
Find G minus M for 1.565 and 1.540.
:::solution
Subtract to obtain $+0.025$.
:::
:::

:::exercise Moving the stage {level=1}
The objective stays fixed as the stage moves down. How does the separation change?
:::solution
The specimen moves away from the objective, increasing the separation.
:::
:::

:::exercise A reference match {level=1}
Both indices are exactly 1.550 in the model. What is visible at the boundary?
:::solution
There is no index contrast, so the model removes the line and outline. The G and M labels remain as guides.
:::
:::

:::exercise A lower-index grain {level=2}
Set G to 1.500 and M to 1.540. Where is the line at positive offset?
:::solution
The medium has the higher index. The line lies outside the grain in the medium.
:::
:::

:::exercise Reverse the motion {level=2}
Using the same indices, where is the line at negative offset?
:::solution
On the other side of focus the line shifts towards the lower index, inside the grain.
:::
:::

:::exercise Width of a bracket {level=2 check="0.03"}
A grain index is above 1.525 and below 1.555. Find the width of the allowed interval.
:::solution
The width is $1.555-1.525=0.030$.
:::
:::

:::exercise Conflicting records {level=3}
With separation increased, the line moves inward at M 1.570 and outward at M 1.540 for an allegedly unchanged grain. Test consistency.
:::hint
Translate each observation into an inequality.
:::
:::solution
The first implies G above 1.570, the second below 1.540. No single value fits. Check focus direction, orientation and grain identity before interpreting the pair.
:::
:::

:::exercise Choose another comparison {level=3}
An index lies between 1.50 and 1.60. With one precise reference comparison, which index minimises the largest remaining interval?
:::hint
Balance the widths on either side of the reference.
:::
:::solution
Use 1.55. Either sign then leaves width 0.05. Any off-centre reference leaves one side wider than 0.05. This assumes a reliable sign or an exact match at that reference.
:::
:::

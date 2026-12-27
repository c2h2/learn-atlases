Two reconstructions of the same rock show a bright vein in different ways. In one the vein forms a narrow, bold line. In the other two adjacent columns appear faintly brighter than the host rock. One reader proposes two veins. Another suggests the mineral has changed. Try a third possibility first. The grid used to represent the data may have shifted.

An X-ray projection combines attenuation along an entire ray, as in [[reports/pearl]]. Computed tomography uses projections from multiple directions to reconstruct a volume. The resulting slice is already a processed estimate of how attenuation varies in space. Individual pixels in the displayed slice usually stand for volumes with finite depth.

## From geometry to a grey value

:::definition Voxel pitch
A **voxel** is a volume element of a three-dimensional image. **Pitch** here is the distance $p$ between neighbouring centres along the row. Our voxels touch edge to edge and have width $p$. Real spatial resolution also depends on the scanner, reconstruction and contrast.
:::

:::definition Partial-volume effect
A voxel covering two materials can show an intermediate signal. This **partial-volume effect** can make a thin vein appear less distinct than a thick one of identical composition. A boundary in the reconstructed image may extend across multiple voxels even when the physical change is abrupt.
:::

:::definition Normalised contrast
Give pure host rock a signal of zero and pure vein material a signal of one. An intermediate signal $q_i$ in voxel $i$ is idealised as the fraction of that voxel occupied by the vein. This linear rule assumes known, uniform reference signals and ignores blurring and noise.
:::

:::theorem Recover width from a complete row
For a straight vein extending through the slice and perpendicular to the row, $w=p\sum_i q_i$ if the row spans the full vein.
:::

:::proof
Let $\ell_i$ be the length of the vein inside voxel $i$ along the row. The occupied fraction is $\ell_i/p$ because the other dimensions are filled completely. Multiplying by pitch restores each occupied length. The lengths partition the vein without gaps or overlap, so they sum to its width.
:::

:::example A bright central cell
Centre a 6 μm vein on an 8 μm voxel. What is the peak signal?
:::solution
One cell contains the full vein across six eighths of its width. The peak is 0.75, displayed as 75% of the pure-material contrast. All other cells have zero contrast.
:::
:::

:::widget imaging
title: A vein between voxels
width: 6
pitch: 8
offset: 0
caption: Compare the continuous vein above the grid with the reconstructed averages below. Shift the vein from a voxel centre to its edge at 50% of the pitch. Watch peak, signal sum and integral width separately. Repeat after halving the pitch.
:::

## What can one bright pixel tell us?

The top strip shows known geometry, a luxury unavailable in most archived scans. Try covering it with a card before changing the shift. From the lower strip alone, estimate where the vein centre lies. If the two neighbouring cells have the same brightness, their shared edge is a plausible centre. That inference relies on symmetry. A pair of independent bright specks could reproduce the same row. Compare nearby rows and adjacent slices to check whether a continuous sheet of material extends through the volume.

:::example A four-micrometre shift
Shift the original vein by half a pitch. Which quantities survive?
:::solution
Each of two cells now contains 3 μm of vein. Both signals are 0.375. Peak contrast halves, yet the sum remains 0.75. Multiplying by 8 μm recovers the original 6 μm.
:::
:::

:::quiz
Which operation would lose the shifted vein entirely in this ideal image?
- [ ] Sum the full profile.
- [x] Retain only cells with contrast above 0.5.
- [ ] Show the original continuous values.
:::solution
Neither 0.375 value passes the threshold. A binary segmentation can discard a visible signal.
:::
:::

:::example Finer sampling
At pitch 4 μm centre the 6 μm vein on a voxel. How many signals are positive?
:::solution
The central voxel fills completely and each neighbour contains 1 μm. The three signals are 0.25, 1 and 0.25. Their sum of 1.5 pitches again represents 6 μm.
:::
:::

:::example A clipped archive
An exported image of the shifted vein includes only one of its two equal bright cells. What width would the integral return?
:::solution
The partial sum gives $8(0.375)=3$ μm. A clipped profile violates the full-coverage assumption. The original image is needed to assess the missing portion.
:::
:::

:::warning Grey values need calibration
Real interactions can cause beam hardening, streaks, blur and noise. Neither a bright voxel nor an intermediate value establishes a mineral species. Preserve the original data, voxel dimensions and reconstruction settings alongside any annotation.
:::

:::history From an ideal grid to a real image
The [University of Texas CT laboratory](https://www.ctlab.geo.utexas.edu/about-ct/artifacts-and-partial-volume-effects/) describes partial-volume effects and examples of estimating fracture widths. Look for where contributions extend beyond the ideal voxel boundaries.
:::

:::summary
- Distinguish pitch from resolution.
- Compare peak and integrated contrast.
- Include the whole vein.
- Check what a threshold discards.
:::

## Exercises

:::exercise Half filled {level=1 check="50"}
A 4 μm vein sits centrally in an 8 μm voxel. What percentage signal appears?
:::solution
The occupied fraction is one half, or 50%.
:::
:::

:::exercise Physical shift {level=1 check="5"}
What distance in micrometres is half a 10 μm pitch?
:::solution
Half of ten is five.
:::
:::

:::exercise Two bright cells {level=1}
Do two neighbouring bright cells require two veins?
:::solution
One continuous vein can straddle the shared boundary.
:::
:::

:::exercise Read the integral {level=2 check="12"}
A signal sum of 1.5 at 8 μm pitch gives what width in micrometres?
:::solution
Multiply the sum by pitch to get 12 μm.
:::
:::

:::exercise At a boundary {level=2 check="25"}
A 4 μm vein is centred on a boundary at 8 μm pitch. What is the peak in per cent?
:::solution
Each cell contains 2 μm out of 8 μm. The peak is 25%.
:::
:::

:::exercise Full contrast {level=2}
A single voxel reaches contrast one. Does its pitch give the exact width?
:::solution
The vein fills that voxel and may extend into neighbours. Inspect the full signal profile.
:::
:::

:::exercise A shorter inclusion {level=3}
A vein fills only half the slice depth everywhere. What does the width formula return?
:::hint
Use occupied volume in place of length.
:::
:::solution
Each occupied fraction halves. The recovered width is half the actual width. A narrow full-depth vein could give the same integral as a wider shallow inclusion.
:::
:::

:::exercise Oblique intersection {level=3}
The row makes a 30° angle with a through-going vein. A complete ideal integral returns 12 μm. What is the perpendicular width?
:::hint
Use the plan geometry of [[field/width]].
:::
:::solution
For a uniform, straight band the row samples a longer path. Project the 12 μm across the band using $\sin30^\circ$ to obtain 6 μm.
:::
:::

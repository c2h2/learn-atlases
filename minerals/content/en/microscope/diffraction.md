A pale powder from a teaching collection produced two strong X-ray peaks near 26.7° and 29.4°. A weaker bump appears near 39.4°. A colleague proposes using the height of that last bump to estimate the amount of calcite. Before accepting the estimate, ask whether quartz can contribute to the same part of the record.

Optical microscopy records local variations from one grain to another. A powder pattern combines contributions from many tiny crystalline domains in different orientations. This makes it possible to compare a sample with characteristic spacings even when its grains cannot be identified individually in a microscope view. The price is loss of spatial information.

## What the horizontal axis means

:::definition Interplanar spacing
The **interplanar spacing** $d$ is the perpendicular separation between adjacent planes in a specified set of parallel crystal planes. A convenient unit is the ångström, Å, equal to 0.1 nm. The orientation construction in [[forms/planes]] introduced the distinction between the direction of a plane and its spacing.
:::

:::definition Scattering angle
The angle between incident and diffracted beams on the usual powder plot is **$2\theta$**. The angle $\theta$ in Bragg’s relation is measured from the planes themselves to the incident beam. Confusing these two angles creates a substantial error in the recovered spacing.
:::

:::theorem Bragg’s path difference
Waves scattered from successive parallel planes can reinforce when $2d\sin\theta=n\lambda$ for a positive integer order $n$ and incident wavelength $\lambda$. The lab uses first-order spacing labels, so $n=1$.
:::

:::proof
Compare two rays reflected in equivalent directions from planes a distance $d$ apart. The deeper path gains an extra projected distance $d\sin\theta$ on entry and the same distance on exit. A total difference of a whole number of wavelengths puts the waves back in phase. The atomic arrangement also affects whether the reflection has appreciable intensity.
:::

:::example A peak near 29.4°
Use the model wavelength of 1.5406 Å to estimate the spacing from a cursor reading of $2\theta=29.4^\circ$.
:::solution
First halve the reading to obtain $\theta=14.7^\circ$. Then calculate $d=1.5406/(2\sin14.7^\circ)\approx3.036$ Å. The selected calcite reference is 3.035 Å. The agreement is close at the cursor’s angular resolution.
:::
:::

:::widget diffraction
title: Which peaks belong together?
angle2: 26.7
quartz: 60
width: 0.4
caption: Set the quartz signal weight to 100%, then 0%, and compare the two traces near 39.4°. Restore the 60% mixture. Move the cursor to 36.0° and 36.5°. Increase the peak width from 0.4° to 1.2° and check whether the two nearby maxima are still distinct.
:::

## Use a set of peaks

The blue trace uses selected quartz spacings 4.257, 3.342, 2.457 and 2.282 Å. The orange trace uses calcite spacings 3.860, 3.035, 2.495 and 2.285 Å. Each contributes a smooth Gaussian peak with a teaching height. The total is the sum of the two signal contributions. No other reflections or experimental background have been included.

:::example A quartz marker
Calculate the peak position for $d=3.342$ Å. Compare it with the nearest selectable angle.
:::solution
Solve for the scattering angle with $2\theta=2\arcsin[1.5406/(2\times3.342)]$. The result is about 26.652°. The nearest tenth is 26.7°. The cursor then returns 3.336 Å because it is slightly off the exact peak centre. The arithmetic is consistent in both directions.
:::
:::

:::example Two nearly coincident reflections
Is the feature near 39.4° unique to calcite in this display?
:::solution
The calcite spacing 2.285 Å gives about 39.402°. The quartz spacing 2.282 Å gives about 39.456°. Their separation is only 0.054°, smaller than the narrowest width available here. Their combined bump cannot be assigned entirely to either phase without further information.
:::
:::

:::quiz
For fixed wavelength and order, which spacing gives the lower scattering angle?
- [x] 4.257 Å
- [ ] 3.342 Å
- [ ] 2.457 Å
:::solution
A larger spacing requires a smaller sine of the glancing angle to preserve the same path difference.
:::
:::

:::example What width means
An isolated peak has centre 30° and full width at half maximum of 0.4°. Where should its half-height points lie in this symmetric model?
:::solution
Subtract and add half the full width. The half-height points lie at 29.8° and 30.2°. A neighbour can raise the total curve at either position. Measuring a width directly on an unresolved sum then gives a different quantity.
:::
:::

:::warning Signal weight and mineral abundance
The slider weights two synthetic patterns. It does not report a measured mass percentage. Actual peak heights depend on crystal structure, preferred orientation, absorption and instrument response. This activity uses only supplied records and involves no sample preparation or operation of X-ray equipment.
:::

:::history From a reflection condition to powder patterns
The [IUCr account of Bragg’s law](https://dictionary.iucr.org/Bragg%27s_law) dates William Lawrence Bragg’s presentation to 1912. Its [powder diffraction centenary](https://www.iucr.org/events/2016/november/century-of-powder-diffraction-mini-symposium) recalls the work of Debye and Scherrer in 1916. The selected spacings come from the Handbook of Mineralogy sheets for [quartz](https://www.handbookofmineralogy.org/wp-content/uploads/2022/07/quartz.pdf) and [calcite](https://handbookofmineralogy.org/wp-content/uploads/2022/07/calcite.pdf).
:::

:::summary
- Halve a plotted scattering angle before using Bragg’s relation.
- Express wavelength and spacing in matching units.
- Check several characteristic spacings together.
- Treat overlap and width as part of the evidence.
:::

## Exercises

:::exercise Halve the angle {level=1 check="15"}
A peak has $2\theta=30^\circ$. What is $\theta$ in degrees?
:::solution
Divide the horizontal-axis reading by two to obtain 15°.
:::
:::

:::exercise Convert a spacing {level=1 check="0.3342"}
Convert 3.342 Å to nanometres.
:::solution
Divide by ten to obtain 0.3342 nm.
:::
:::

:::exercise A missing phase {level=1}
What happens to the orange trace at a quartz weight of 100%?
:::solution
The calcite signal weight becomes zero. Its contribution vanishes everywhere.
:::
:::

:::exercise A convenient angle {level=2 check="1.5"}
For first order, a wavelength of 1.5 Å and $2\theta=60^\circ$, find $d$ in Å.
:::solution
Since $\sin30^\circ=0.5$, the denominator $2\sin\theta$ is one and $d=1.5$ Å.
:::
:::

:::exercise A half-width {level=2 check="0.6"}
A symmetric peak has full width at half maximum of 1.2°. Find the distance in degrees from the centre to one half-height point.
:::solution
Half the full width is 0.6°.
:::
:::

:::exercise A wider peak {level=2}
Does increasing width shift the centre of an isolated symmetric peak in this simulation?
:::solution
No. Its centre remains fixed by the spacing and wavelength. The distribution broadens on both sides.
:::
:::

:::exercise An impossible order {level=3}
Can a wavelength of 1.5406 Å produce a second-order reflection from planes spaced 1.20 Å apart under the stated law?
:::hint
Check the range of a sine before taking its inverse.
:::
:::solution
The required sine is $2(1.5406)/(2\times1.20)\approx1.28$, larger than one. No real angle meets the condition.
:::
:::

:::exercise Plan an identification {level=3}
A trace has a broad feature near 39.4°. Which additional regions would strengthen a two-phase interpretation in this library?
:::hint
Compare each end-member pattern separately.
:::
:::solution
Look for the separated strong peaks near 26.65° for quartz and 29.41° for calcite. Check additional features near 20.85° and 23.02°. Agreement across both sets is stronger evidence than a single overlap.
:::
:::

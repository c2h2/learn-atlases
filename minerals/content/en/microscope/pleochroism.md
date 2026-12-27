A brown flake in a thin section becomes pale honey-coloured, darkens to a deep brown and returns to honey as the stage turns through half a revolution. Has the analyser slipped back into the light path? The change continues even after the observer verifies that only the first polariser is present.

A coloured crystal can absorb different parts of the spectrum by different amounts along two vibration directions. Rotate the grain and the incident light samples those directions in changing proportions. The transmitted light can change in intensity, hue or both. This observation is particularly useful when colourless grains around the flake remain visually steady.

## Absorption under a single polariser

:::definition Pleochroism
**Pleochroism** is a dependence of observed colour on vibration direction in an absorbing anisotropic crystal. In a particular transparent section one may see a strong change between two limiting colours, a subtle shift or almost no change. The section orientation matters.
:::

:::definition Principal transmission
For a wavelength band and a specified thickness, a **principal transmission** is the fraction of intensity that passes when the input vibration is aligned with one of the chosen principal directions. Here the directions A and B are perpendicular in the image plane. There is no analyser after the grain.
:::

The first model represents a brown mica-like grain with invented but explicit numbers. For a thickness of 30 μm, the A transmissions in the red, green and blue bands are 0.76, 0.55 and 0.24. The B transmissions are 0.19, 0.11 and 0.05. The white line marks A on the grain. The fixed horizontal dashed line indicates the input vibration.

:::theorem Mixing the two transmitted intensities
For an angle $\theta$ between A and the input vibration, the model transmission in one band is $T=A\cos^2\theta+B\sin^2\theta$, where $A$ and $B$ now stand for the two principal transmissions.
:::

:::proof
Project the incident vibration amplitude onto the two axes. The amplitude fractions have magnitudes given by cosine and sine. Intensity is proportional to amplitude squared. Multiply each incident intensity fraction by its transmission. Without an analyser the orthogonally polarised contributions add as intensities in the detector.
:::

:::example The orange-brown starting grain
Calculate the red transmission of model 1 at 30° and thickness 30 μm.
:::solution
At 30° the A weight is $3/4$ and the B weight is $1/4$. The red result is $0.76(0.75)+0.19(0.25)=0.6175$, or about 61.8%. The green result is 44% and blue is about 19.3%. Red is most strongly transmitted at this setting.
:::
:::

:::widget pleochroism
title: Directional colour in a thin section
stage: 30
thickness: 30
kind: 1
caption: At 30 μm compare 0°, 45°, 90° and 180° for each model. The upper tick on each bar gives the current A transmission and the lower tick gives B. Select model 2 and find the angle range in which green overtakes red. Then double thickness without moving the stage.
:::

## The two causes of a dark grain

:::example A change of dominant colour
Model 2 has A band transmissions of 0.67, 0.36 and 0.19 and B transmissions of 0.13, 0.50 and 0.43. Compare its end positions at 30 μm.
:::solution
At 0° only A contributes and red leads. At 90° only B contributes and green leads with blue close behind. The grain changes hue as well as brightness. At 180° the A axis is reversed in direction but its squared projection returns to one.
:::
:::

:::example Twice the absorbing path
A 30 μm plate passes 0.76 of the red intensity along A. What does the same ideal material transmit along A at 60 μm?
:::solution
Treat it as two identical absorbing layers in succession. The second transmits 0.76 of what survives the first, giving $0.76^2=0.5776$. The general thickness model raises each reference transmission separately to the power $t/30$, with $t$ in micrometres. It ignores surface reflections.
:::
:::

:::quiz
What distinguishes this experiment from the interference model in [[microscope/retardation]]?
- [ ] Only one optical wavelength exists.
- [ ] The stage cannot rotate.
- [x] There is no second polariser combining the two projections.
:::solution
The present calculation adds transmitted intensities in two perpendicular vibrations. The preceding experiment projected the fields onto one analyser direction before comparing phases.
:::
:::

:::example A neutral control
In model 3, A and B both pass 0.75 in every band at 30 μm. Predict the result at a stage angle of 37°.
:::solution
Factor out 0.75. The remaining sum $\cos^2 37^\circ+\sin^2 37^\circ$ equals one. All three band transmissions stay at 75%. In fact any angle gives that result, including those between the slider’s selectable values.
:::
:::

:::warning Display colours are illustrative
The three broad bands and approximate screen conversion cannot reproduce a measured mineral spectrum, lamp colour or human colour perception. Compare the numerical bars when checking a calculation. A colour change during rotation supports directional absorption only after checking illumination, background and the absence of an analyser.
:::

:::history A useful comparison under one polariser
The [Open University account of pleochroism](https://www.open.edu/openlearn/science-maths-technology/an-introduction-minerals-and-rocks-under-the-microscope/content-section-2.2.3) describes why some anisotropic minerals change colour as the stage turns. Compare this with an ordinary transparent grain under crossed filters in [[microscope/extinction]].
:::

:::summary
- Use one polariser when assessing absorption changes.
- Compare the same grain at both principal directions.
- Weight intensity by squared projections.
- Keep thickness and illumination fixed during rotation.
:::

## Exercises

:::exercise Aligned with A {level=1 check="100"}
At zero angle, what percentage of input intensity is assigned to A?
:::solution
The squared cosine of zero is one, giving 100%.
:::
:::

:::exercise Halfway {level=1 check="50"}
At 45°, find the A weight as a percentage.
:::solution
The squared cosine is one half, giving 50%.
:::
:::

:::exercise Red at B {level=1 check="19"}
For model 1 at 90° and 30 μm, find the red transmission percentage.
:::solution
Only the B contribution remains. Its red transmission is 19%.
:::
:::

:::exercise Equal weights {level=2 check="47.5"}
Find the red percentage for model 1 at 45° and 30 μm.
:::solution
Average 76% and 19% to obtain 47.5%.
:::
:::

:::exercise A thicker control {level=2 check="56.25"}
At 60 μm, what percentage does model 3 pass in each band?
:::solution
Each reference fraction is squared. $0.75^2=0.5625$, or 56.25%.
:::
:::

:::exercise Opposite marks {level=2}
Explain the identical intensities at 30° and 150° for the same grain.
:::solution
Both the cosine and sine have the same squared values at the two angles. The A and B weights are therefore unchanged.
:::
:::

:::exercise Crossing of two bands {level=3}
At 30 μm in model 2 let $u$ be the A weight. Find $u$ when red and green transmissions are equal.
:::hint
Write both transmissions as linear functions of $u$.
:::
:::solution
Set $0.13+0.54u=0.50-0.14u$. Thus $u=0.37/0.68\approx0.544$. Green dominates below that weight. At 45° the weight is 0.5, which falls on the green side.
:::
:::

:::exercise Order of operations {level=3}
At 45° in model 1, should the red intensity at double thickness equal the square of 0.475? Explain.
:::hint
Keep the two vibration contributions separate through both layers.
:::
:::solution
No. Square each principal transmission before mixing. The result is $(0.76^2+0.19^2)/2=0.30685$. Squaring their average would give only about 0.226. The two directions absorb independently.
:::
:::

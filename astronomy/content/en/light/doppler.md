A thin dark feature in a spectrum moves towards longer wavelengths over several nights. The broad outline of the star’s light hardly changes. Has the star cooled, or has the entire pattern moved relative to the laboratory scale?

Measure several well-identified lines before answering. A cooler atmosphere can change which lines are strong. Motion shifts the wavelengths of all features from the same moving gas by the same fraction in the simple model below.

## The sign of a shift

:::definition Rest wavelength
The **rest wavelength** $\lambda_0$ is the wavelength of a specified transition in a reference frame at rest with the emitter or absorber. Use the same wavelength convention in both spectra, for example vacuum wavelengths throughout.
:::

:::definition Radial velocity
**Radial velocity** $v_r$ is the component of relative velocity along the line of sight. Here recession is positive. A positive shift $\Delta\lambda=\lambda_{\rm obs}-\lambda_0$ is a redshift, even for a line outside the visible spectrum.
:::

:::theorem First-order Doppler shift
For speed much less than the speed of light, $v_r\simeq c\,\Delta\lambda/\lambda_0$ if motion causes the entire displacement. Use $c\simeq300000$ km/s here.
:::

:::proof
Imagine successive crests emitted a time $P$ apart. During that interval a receding source moves another $v_rP$ away. To first order the separation grows from $cP$ to $(c+v_r)P$. Dividing the extra spacing by the original spacing gives $v_r/c$. Time dilation enters beyond this approximation.
:::

:::example A red line
Use a rounded reference wavelength of 656.3 nm. Where will the line appear at +90 km/s?
:::solution
The fractional change is $90/300000=0.0003$. Multiplying by 656.3 nm gives 0.19689 nm, placing the centre near 656.497 nm.
:::
:::

:::widget doppler
title: A moving absorption line
velocity: 90
sigma: 0.08
caption: Move the velocity through zero. Keep it fixed and widen the model line. Compare the wavelength of the minimum with the changing width of the trough.
:::

:::example A negative shift
A feature at 500.00 nm in the laboratory is measured at 499.95 nm. Which way is the gas moving?
:::solution
The difference is −0.05 nm. Its fraction is $-0.05/500=-0.0001$, giving $-30$ km/s. The gas approaches.
:::
:::

## Broadening has other causes

:::example A spinning star
One limb approaches at 60 km/s and the opposite limb recedes equally fast. What range do the two limbs span for a 500 nm feature?
:::solution
Each side shifts by 0.1 nm in opposite directions, giving a 0.2 nm span. Equal contributions can leave the centre stationary while the line broadens.
:::
:::

:::example A wavelength calibration fault
Two lines at 400 and 800 nm both shift by 0.08 nm. Is one radial velocity a good explanation?
:::solution
The fractional shifts imply 60 and 30 km/s. Test whether an additive wavelength error affected both lines. A common physical velocity should give twice the absolute shift in the longer line.
:::
:::

:::warning The observer moves too
Repeated measurements must use a consistent velocity frame. Earth’s orbital motion projects differently onto different directions during the year. A detector drift or a line blended with another species can also mimic motion.
:::

:::quiz
A transverse motion has zero radial component. What does the first-order approximation predict?
- [ ] A positive shift
- [x] No wavelength shift
- [ ] A negative shift
:::solution
Only the projected velocity enters this approximation. Higher-order relativistic effects are outside it.
:::
:::

:::history Motion and frequency (1842)
Doppler proposed that relative motion changes the perceived frequency of waves. Spectroscopy eventually made small shifts measurable. A line with a known rest wavelength supplies the reference missing from an ordinary impression of colour.
:::

## Where this leads

Follow a regularly reversing velocity in [[planets/wobble]] and compare the interpretation of distant galaxy spectra in [[expansion/redshift]].

:::summary
- Subtract the laboratory wavelength before dividing by it.
- Recession produces a positive change.
- Broadening and displacement encode different motions.
- A common speed predicts a common fractional shift.
:::

## Exercises

:::exercise {level=1 check="60"}
A line shifts from 500 to 500.1 nm. Use 300000 km/s for light. Give the inferred speed of recession in km/s.
:::solution
The speed is $300000\times0.1/500=60$ km/s.
:::
:::

:::exercise {level=1 check="-30"}
A line at 600 nm shifts by −0.06 nm. Give the signed velocity in km/s for $c=300000$ km/s.
:::solution
The fractional shift is −0.0001, giving −30 km/s.
:::
:::

:::exercise {level=1}
Can a blueshift be measured in the infrared?
:::solution
Yes. A blueshift means the wavelength decreased relative to the reference.
:::
:::

:::exercise {level=2 check="0.2"}
A 400 nm line shifts by 0.1 nm. What shift in nm should an 800 nm line show for the same motion?
:::solution
Double the reference wavelength and the shift doubles to 0.2 nm.
:::
:::

:::exercise {level=2}
Estimate the velocity error from a 0.01 nm wavelength error at 500 nm.
:::solution
Multiplying the fractional error 0.00002 by 300000 km/s gives about 6 km/s.
:::
:::

:::exercise {level=2}
A pair of measurements gives +35 and −15 km/s at opposite extrema. Find the midpoint velocity.
:::solution
Average the signed values. The midpoint is +10 km/s and the variation extends 25 km/s on either side.
:::
:::

:::exercise {level=3}
Two equal-depth lines of different species overlap. One fades while neither gas changes velocity. Can the combined minimum move?
:::hint
Consider the limit in which one line vanishes.
:::
:::solution
Yes. When one contribution weakens the profile becomes asymmetric and the minimum can shift towards the stronger component. Fit the components or check an isolated line.
:::
:::

:::exercise {level=3}
A star’s motion makes a 60° angle to the receding line of sight. Its total speed is 80 km/s. Find the shift at 750 nm.
:::hint
Project before using the shift formula.
:::
:::solution
The radial component is $80\cos60^\circ=40$ km/s. The wavelength increases by $750\times40/300000=0.10$ nm.
:::
:::

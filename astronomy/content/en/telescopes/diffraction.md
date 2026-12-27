Two catalogue stars are 0.7 arcseconds apart. Your camera samples the sky at a generous ten pixels per arcsecond. Yet a cut across the image shows a single rounded peak. How can seven pixels separate the predicted positions while the image still looks like one star?

## The image of one point

:::definition Point spread function
A **point spread function** describes the light distribution in the image of an unresolved point source. Even an ideal telescope has a spread because only a finite patch of the incoming wave reaches its focus.
:::

Imagine comparing contributions from opposite sides of the aperture. In the direction of perfect focus they add in phase. Move slightly off that direction and the path lengths differ. Where negative and positive wave amplitudes cancel, a dark ring appears.

:::definition Airy disc
For a uniformly illuminated, unobstructed circular pupil, the **Airy disc** is the central bright spot bounded by the first dark ring. A section through its centre has weaker peaks on either side from the surrounding bright rings.
:::

:::theorem Rayleigh separation
For two equally bright, mutually incoherent points, the Rayleigh criterion places the peak of one at the first minimum of the other. In the small-angle limit the separation in radians is $\theta_R\simeq1.22\lambda/D$, for wavelength $\lambda$ and clear diameter $D$.
:::

:::proof
A circular pupil gives a normalised intensity $[2J_1(u)/u]^2$ with $u=\pi D\sin\theta/\lambda$. We use this [diffraction result](https://openstax.org/books/university-physics-volume-3/pages/4-5-circular-apertures-and-resolution) without deriving the wave integral. The first positive zero of the Bessel function $J_1$ lies near 3.832. Division by $\pi$ gives 1.22 and $\sin\theta\simeq\theta$ completes the estimate.
:::

:::example A small telescope
Estimate the separation scale for a 100 mm telescope at 550 nm.
:::solution
In metres the ratio is $1.22(550\times10^{-9})/0.1=6.71\times10^{-6}$ radians. Multiplying by 206265 gives 1.38 arcseconds. Our 0.7 arcsecond pair falls short.
:::
:::

:::widget diffraction
title: A double star at the diffraction limit
diameter: 200
wave: 550
separation: 0.7
caption: Start with the 0.7 arcsecond pair. Compare 100 mm and 200 mm apertures at the same wavelength. Watch the depression between peaks in the summed profile.
:::

:::example A larger aperture
What does doubling that aperture achieve?
:::solution
The first minimum moves to half the angle, about 0.69 arcseconds. The pair now just satisfies the criterion. The collecting area also increases by a factor of four.
:::
:::

## Changing wavelength

:::example Near the infrared
Keep the 200 mm aperture but observe at 825 nm.
:::solution
The wavelength ratio is $825/550=1.5$. The separation scale grows to about 1.04 arcseconds. The same stars are harder to distinguish by this test.
:::
:::

:::example Solve for the mirror
What aperture places a 0.5 arcsecond pair at the Rayleigh limit at 500 nm?
:::solution
The target angle in radians is $0.5/206265$. Divide $1.22\times500$ nanometres by this angle to get about 252 mm.
:::
:::

:::warning A convention with assumptions
Atmospheric turbulence, tracking error and imperfect focus can broaden the peak. A much fainter neighbour can hide in the brighter star’s rings. Conversely a well-calibrated shape and high signal can reveal evidence of a closer pair through model fitting.
:::

:::quiz
How should the simulator combine equally bright independent stars?
- [ ] Average their angular positions
- [ ] Add their wave amplitudes at a fixed phase
- [x] Add their intensities
:::solution
Independent stars have no stable phase relationship. The interference cross term averages away in the exposure.
:::
:::

:::history Hubble enters orbit (1990)
The Hubble Space Telescope was launched. Early images revealed that the primary mirror had a figure error. Removing atmospheric disturbance left optical imperfections visible.
:::

## Where this leads

A shallow central depression can disappear in noise. Quantify that noise in [[telescopes/exposure]].

:::summary
- A finite aperture spreads light from a point.
- The first dark ring has angular radius about $1.22\lambda/D$.
- A shorter wavelength or a wider aperture reduces that radius.
:::

## Exercises

:::exercise {level=1 check="2"}
Wavelength doubles. By what factor does the Rayleigh angle change for fixed aperture?
:::solution
It is proportional to wavelength, giving a factor of 2.
:::
:::

:::exercise {level=1 check="4"}
The clear diameter doubles. By what factor does the light-collecting area grow?
:::solution
The circular area scales as diameter squared, giving a factor of 4.
:::
:::

:::exercise {level=1}
Does a longer focal length alone change the diffraction angle?
:::solution
It increases spot size on the chip but leaves the angular scale $\lambda/D$ unchanged.
:::
:::

:::exercise {level=2 check="400"}
A 200 mm aperture at 400 nm is matched by what aperture in millimetres at 800 nm for the same diffraction angle?
:::solution
To keep the ratio fixed, double the diameter too. The result is 400 mm.
:::
:::

:::exercise {level=2}
At 600 nm find the Rayleigh angle for a 2 m mirror in arcseconds.
:::solution
Convert $1.22(600\times10^{-9})/2$ radians by multiplying by 206265. The result is about 0.0755 arcseconds.
:::
:::

:::exercise {level=2}
A first dark ring lies 0.6 arcseconds from centre. At 0.2 arcseconds per pixel, how wide is the central spot?
:::solution
The diameter is 1.2 arcseconds, spanning six pixels.
:::
:::

:::exercise {level=3}
Compare the aperture and detector changes required to double angular resolution while retaining the same pixels per spot at fixed wavelength and pitch.
:::hint
The angular sampling must improve by the same factor.
:::
:::solution
Double the diameter to halve the diffraction angle. Double the focal length to halve the pixel scale as well. With the same chip the field narrows.
:::
:::

:::exercise {level=3}
A pair lies far above the calculated limit but merges in a ground image. How could you test whether the aperture is responsible?
:::hint
Measure the response to a single point.
:::
:::solution
Image an isolated star nearby with identical settings. A profile far broader than the predicted Airy pattern points to additional blur. Compare short exposures and focus settings to separate tracking and optical effects.
:::
:::

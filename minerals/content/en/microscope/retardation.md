Place a transparent mineral slice between crossed polarisers with its vibration directions at 45° to the filters. At one wavelength it is brilliant. A second slice of the same material cut in the same orientation but twice as thick looks dark at that wavelength. Both observations make sense once we follow the two waves through the slice.

The angular model in [[microscope/extinction]] fixed the optical delay at half a wave. Now keep the orientation at its most sensitive position and vary the delay. First compute a length, the difference in optical path. Only after comparing that length with the wavelength can we predict what reaches the observer.

## One thickness, two optical paths

:::definition Effective birefringence
In a given section, the two permitted transverse vibrations can experience different refractive indices. The **effective birefringence** $\Delta n$ is the higher index minus the lower one for that propagation direction and wavelength. The maximum value quoted in a mineral table may exceed the value in an arbitrary grain section.
:::

:::definition Retardation
The **retardation** $\Gamma$ here means the difference in optical path lengths of the two components, expressed as a length. At normal incidence in a uniform plate of thickness $t$, the paths are $n_1t$ and $n_2t$. Their difference in magnitude is $t\Delta n$.
:::

A microscope record may give thickness in micrometres and wavelength in nanometres. One micrometre contains a thousand nanometres. The graph therefore uses $\Gamma=1000t\Delta n$ when $t$ is entered in micrometres. A delay of one wavelength corresponds to one complete relative phase cycle of 360°. A delay of half a wavelength corresponds to half a cycle, or 180°.

:::theorem Monochromatic transmission at 45°
For an ideal lossless plate at 45° between crossed filters with retardation $\Gamma$, the fraction of the incoming polarised intensity transmitted at wavelength $\lambda$ is $T=\sin^2(\pi\Gamma/\lambda)$.
:::

:::proof
The first polariser gives equal-amplitude projections on the two plate directions at 45°. Projection onto the crossed analyser introduces opposite signs. For unit input amplitude the two contributions there have magnitude one half each and relative phase $\delta=2\pi\Gamma/\lambda$. Their squared resultant is $(1-\cos\delta)/2$, which equals $\sin^2(\delta/2)$.
:::

:::example A quartz-like maximum
Take a section 30 μm thick with effective birefringence 0.009, near the maximum for quartz. Predict the response at 540 nm.
:::solution
The optical path difference is $1000(30)(0.009)=270$ nm. This is half the selected wavelength. The phase difference is 180°, so $T=\sin^2(\pi/2)=1$. All the light already passing the first filter can pass the analyser in this idealised case.
:::
:::

:::widget retardation
title: From section thickness to optical delay
thickness: 30
biref: 0.009
wave: 540
caption: Keep the wavelength at 540 nm. Double the thickness from 30 to 60 μm and follow the orange marker down the curve. Restore 30 μm and double birefringence to 0.018. Now vary the wavelength while leaving the plate unchanged. Watch which quantities remain fixed.
:::

## A dark position with a different cause

:::example Twice as thick
Why does doubling the original thickness produce darkness at 540 nm?
:::solution
The retardation becomes 540 nm. A full relative phase cycle brings the components into phase at exit. Their opposite projections on the analyser cancel. The grain still has nonzero birefringence. Observing another wavelength can reveal that distinction.
:::
:::

:::example Two sections with one curve
Compare a 60 μm section with $\Delta n=0.009$ and a 30 μm section with $\Delta n=0.018$. Can the graph distinguish them?
:::solution
Both products are 540 nm after unit conversion. At every wavelength the expression for transmission receives the same argument. Under the assumed constant birefringence the curves coincide. A separate thickness record would allow the birefringence to be recovered.
:::
:::

:::quiz
At fixed retardation, which change can move the marker along the curve without changing its shape?
- [ ] Doubling thickness alone
- [x] Selecting another wavelength
- [ ] Halving birefringence alone
:::solution
The horizontal axis already represents wavelength. Moving the cursor samples another point on the same function.
:::
:::

Another way to check a graph is to follow a single horizontal level across it. If that line meets the transmission curve at several wavelengths, a single intensity reading is ambiguous. Recording the wavelength with each intensity keeps the measured pair available for later comparisons.

:::example A second maximum
A plate gives 810 nm of retardation. Compare its responses at 540 nm and 405 nm.
:::solution
At 540 nm the ratio is 1.5 cycles and the squared sine is one. At 405 nm the ratio is two cycles, giving zero. A bright 540 nm result alone could have come from either 270 or 810 nm of retardation. The second wavelength helps distinguish them.
:::
:::

:::warning A graph of wavelengths is not a calibrated colour chart
The model assumes normal incidence, ideal crossed filters and a birefringence constant across the plotted wavelengths. It omits absorption, dispersion and instrument response. A white-light interference colour combines many wavelengths with their source intensities and the eye’s sensitivity. A single transmission number cannot name that colour.
:::

:::history Comparing thickness and interference colour
The [Guide to Thin Section Microscopy](https://cdn.serc.carleton.edu/files/NAGTWorkshops/mineralogy/thin_section_microscopy.pdf) discusses thickness conventions and interference colours in mineral sections. Nikon’s [principles of birefringence](https://www.microscopyu.com/techniques/polarized-light/principles-of-birefringence) develops the two-wave interpretation further.
:::

:::summary
- Express thickness and wavelength in compatible units.
- Use the birefringence of the actual cut.
- Compare optical path difference with wavelength.
- Check more than one wavelength to resolve repeated responses.
:::

## Exercises

:::exercise Micrometres to nanometres {level=1 check="30000"}
How many nanometres are in 30 μm?
:::solution
Multiply by one thousand to get 30,000 nm.
:::
:::

:::exercise One product {level=1 check="300"}
Find the retardation in nanometres for a 20 μm section with $\Delta n=0.015$.
:::solution
Use $1000(20)(0.015)=300$ nm.
:::
:::

:::exercise Half a wave {level=1 check="180"}
A delay equals half a wavelength. What is the phase difference in degrees?
:::solution
Half a complete cycle is 180°.
:::
:::

:::exercise Recover birefringence {level=2 check="0.012"}
A 25 μm section shows retardation of 300 nm. Find its effective birefringence.
:::solution
Divide $300/(1000\times25)=0.012$.
:::
:::

:::exercise A third of a cycle {level=2 check="75"}
At 540 nm wavelength and 180 nm retardation, find the transmitted percentage at 45°.
:::solution
The ratio is one third. The squared sine of $\pi/3$ is 0.75, giving 75%.
:::
:::

:::exercise An isotropic plate {level=2}
What happens to the whole curve if the effective birefringence is zero?
:::solution
The delay vanishes for every wavelength. The model gives zero transmission throughout the range.
:::
:::

:::exercise All possible dark settings {level=3}
Within the plotted 400 to 700 nm range, list the wavelengths giving exact darkness for retardation 1,200 nm.
:::hint
Divide the retardation by successive positive integers.
:::
:::solution
Darkness requires an integer ratio $\Gamma/\lambda$. The integers in the range are two and three, giving 600 nm and 400 nm. One would require 1,200 nm and four would require 300 nm.
:::
:::

:::exercise A thickness interval {level=3}
A delay of 270 nm is well measured. Thickness lies between 27 and 30 μm. Bound the effective birefringence.
:::hint
Birefringence varies inversely with thickness at fixed delay.
:::
:::solution
The greatest thickness gives the smallest value $270/30000=0.009$. The smallest thickness gives $270/27000=0.010$. The permitted interval spans 0.009 to 0.010.
:::
:::

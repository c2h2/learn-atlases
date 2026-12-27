The strongest part of a Sun-like spectrum per nanometre lies near green light. Why does a star with that spectrum look nearly white? A peak describes one point of a broad distribution. An eye or a filter receives light from many wavelengths at once.

## What the vertical axis counts

:::definition Spectral radiance
**Spectral radiance per wavelength** $B_\lambda$ describes power per projected emitting area, per solid angle and per wavelength interval. The area under the curve between two wavelengths gives the radiance in that band.
:::

:::definition Blackbody
A **blackbody** absorbs all incident radiation. In thermal equilibrium its emitted spectrum has a shape fixed by its absolute temperature $T$ in kelvin. A stellar photosphere is a useful approximate example, with absorption lines superposed on the continuum.
:::

Planck’s law gives the wavelength distribution. Here $h$ denotes Planck’s constant, $c$ the speed of light and $k$ Boltzmann’s constant. Use metres in the formula if the constants are in SI units.

$$
B_\lambda(T)=\frac{2hc^2}{\lambda^5}\frac{1}{e^{hc/(\lambda kT)}-1}.
$$

:::theorem Wien displacement law
For a blackbody spectrum per unit wavelength, $\lambda_{\rm max}T\simeq2.898\times10^6$ nm K. Heating shifts the maximum to shorter wavelengths.
:::

:::proof
At fixed temperature write $x=hc/(\lambda kT)$. Apart from a constant the spectrum is $x^5/(e^x-1)$. Setting its derivative to zero gives $5(1-e^{-x})=x$. The positive root near 4.965 is independent of temperature, so the product of peak wavelength and temperature is constant.
:::

:::example A solar analogue
Locate the wavelength peak at 5800 K.
:::solution
Divide 2898000 by 5800 to get about 500 nm. Much of the rest of the visible band also lies near the broad maximum.
:::
:::

:::example A cool source
An ideal thermal spectrum peaks at 966 nm. Estimate its temperature.
:::solution
The inverse calculation gives $2898000/966=3000$ K. This peak lies beyond the red end of the visible band, yet the short-wavelength tail still emits visible light.
:::
:::

:::widget blackbody
title: A thermal spectrum
temperature: 5800
probe: 550
caption: Set the probe to 550 nm and change the temperature. Compare the probe’s relative height at 3000 K and 6000 K. The curve is divided by its own maximum at each setting.
:::

## Two ways a peak can mislead

:::example A different horizontal variable
Can you just replace wavelength labels by frequency labels and call the result radiance per hertz?
:::solution
The same slice carries equal radiance, so $B_\nu\lvert d\nu\rvert=B_\lambda\lvert d\lambda\rvert$. Since $\nu=c/\lambda$, the conversion gives $B_\nu=B_\lambda\lambda^2/c$. The multiplier changes across the spectrum and moves the maximum.
:::
:::

:::example A limited spectrometer
A detector measures from 400 to 700 nm. A corrected thermal spectrum rises continuously towards 400 nm. What can the edge tell you?
:::solution
The peak is at or shortward of 400 nm for the ideal model. That gives a lower temperature bound near 7245 K. The measured maximum at the detector edge is insufficient for a unique temperature.
:::
:::

:::warning A normalised curve hides the power
Two curves drawn with peak height one can have very different total surface fluxes. For a blackbody, integrating over directions and wavelengths gives a surface flux proportional to $T^4$. Distance and radius also affect flux received at Earth.
:::

:::quiz
A peak shifts from 800 to 400 nm in the same spectral convention. How does the inferred temperature change?
- [ ] It halves.
- [ ] It stays fixed.
- [x] It doubles.
:::solution
With a fixed wavelength–temperature product, the two ratios are reciprocals.
:::
:::

:::history The shift of a thermal spectrum (1893)
Wien derived a displacement law relating the spectrum of a thermal source to its temperature. The law describes a family of spectra using one temperature scale.
:::

## Where this leads

Compare temperatures and radii in [[stars/hr]], or follow a thermal spectrum through cosmic expansion in [[cosmos/thermal]].

:::summary
- A wavelength spectrum gives power per wavelength interval.
- The peak wavelength varies inversely with temperature.
- The peak alone cannot predict a perceived colour.
- A frequency spectrum has a different maximum.
:::

## Exercises

:::exercise {level=1 check="483"}
Use 2898000 nm K for the displacement constant. Find the peak in nm at 6000 K.
:::solution
Divide 2898000 by 6000 to get 483 nm.
:::
:::

:::exercise {level=1 check="6000"}
With the same constant, what temperature in kelvin gives a 483 nm peak?
:::solution
Temperature is $2898000/483=6000$ K.
:::
:::

:::exercise {level=1}
Which spectrum peaks further into the infrared, 2500 K or 3500 K?
:::solution
The lower temperature of 2500 K gives the longer wavelength.
:::
:::

:::exercise {level=2 check="16"}
By what factor does total blackbody surface flux grow when temperature doubles?
:::solution
The fourth power gives $2^4=16$.
:::
:::

:::exercise {level=2}
At 10000 K does a 400–700 nm detector bracket the wavelength peak?
:::solution
The peak lies near 290 nm, shorter than the blue limit. The detector sees only the longer-wavelength side.
:::
:::

:::exercise {level=2}
A peak wavelength has a small 2% uncertainty. Estimate the fractional uncertainty in the inferred temperature.
:::solution
The logarithmic change of temperature is the negative of that of wavelength. The uncertainty magnitude is about 2%.
:::
:::

:::exercise {level=3}
A fixed blackbody is placed twice as far away in empty space nearby. How do its peak and observed flux change?
:::hint
A common multiplier leaves the location of a maximum unchanged.
:::
:::solution
Geometric dilution divides every wavelength channel by four. The integrated flux falls by four and the peak wavelength stays fixed.
:::
:::

:::exercise {level=3}
Show why the frequency spectrum written using $x=hc/(\lambda kT)$ has a cubic numerator.
:::hint
Conserve power in corresponding bins.
:::
:::solution
The conversion from $B_\lambda$ multiplies by $\lambda^2/c$. Since $\lambda$ is proportional to $1/x$ at fixed temperature, $x^5$ becomes proportional to $x^3$.
:::
:::

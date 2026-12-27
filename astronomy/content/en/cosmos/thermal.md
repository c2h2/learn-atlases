Two instruments sample the same microwave sky. One adds up the power in equal wavelength intervals and puts the maximum near 1.06 millimetres. The other uses equal frequency intervals and reports a peak at about 160 GHz, equivalent to 1.87 millimetres. Could both instruments be calibrated correctly?

Before comparing their results, ask what each interval contains. Then imagine carrying both instruments back to the epoch when the universe became transparent. The two readings move together, although they never agree on a single peak wavelength.

## A spectrum preserved by expansion

:::definition Mean microwave background
The **cosmic microwave background** is relic radiation from the hot early universe. Once free electrons became scarce enough for photons to travel great distances, the radiation could stream almost freely. Today its mean spectrum is extremely close to a blackbody at $T_0=2.725$ K, a rounded value used throughout the experiment.
:::

:::theorem Temperature at redshift z
Uniform expansion of freely travelling thermal radiation gives $T(z)=T_0(1+z)$ when there is no further heating or photon production.
:::

:::proof
The mean occupation of each photon mode is $1/[\exp(h\nu/kT)-1]$, with $h$ and $k$ the Planck and Boltzmann constants. Expansion stretches each wavelength by the same factor and leaves the occupation of the corresponding mode unchanged. Dividing both frequency and temperature by $1+z$ preserves the exponent. Every mode then fits a thermal spectrum at the lower temperature.
:::

:::example A thousandfold stretch
What temperature corresponds to $z=999$?
:::solution
The factor is $1+999=1000$. A thermometer in equilibrium with the radiation would read 2725 K. A photon now at 1 mm had a wavelength of 1 micrometre then.
:::
:::

## Two ways to divide the spectrum

:::definition Spectral density
The **spectral radiance** $B_\lambda$ gives radiance per unit wavelength. Its counterpart $B_\nu$ gives radiance per unit frequency. The same narrow interval contributes $B_\lambda\,\lvert d\lambda\rvert=B_\nu\,\lvert d\nu\rvert$. The absolute values account for the reversed order of the two axes.
:::

Differentiating $\nu=c/\lambda$ gives $B_\lambda=B_\nu c/\lambda^2$. The extra factor favours shorter wavelengths. Maximising the two Planck functions separately gives the following useful relations, with wavelengths in micrometres and temperature in kelvin.

$$
\lambda_{\rm max}\simeq\frac{2897.8}{T},\qquad \frac{c}{\nu_{\rm max}}\simeq\frac{5099.4}{T}.
$$

:::example A pair of peaks
Reconcile the opening measurements.
:::solution
At 2.725 K the two expressions give 1063 and 1871 micrometres. Dividing the speed of light by 0.001871 metres gives approximately 160 billion hertz. Both measurements match the same temperature.
:::
:::

:::widget thermal
title: Thermal history of the microwave sky
factor: 3
caption: Begin at zero on the logarithmic control. Increase it to three. Track the horizontal distance between the two peaks as the spectrum moves. Each curve is divided by its own maximum.
:::

:::example Logarithmic steps
What happens when the control increases by one?
:::solution
The quantity $1+z$ grows tenfold. Temperature also grows tenfold. Both peak wavelengths decrease by a factor of ten, moving one unit left on the logarithmic axis.
:::
:::

:::example The hidden brightness change
What happens to total blackbody radiance when the temperature doubles?
:::solution
Integrated radiance scales as $T^4$. It grows sixteenfold, a change hidden by the separate normalisations.
:::
:::

:::warning Seeing through the plasma
The slider extends back into an opaque epoch. An ideal thermal bath can be assigned a temperature there. Frequent scattering prevents a direct microwave image of those earlier places and times. Small distortions and directional variations are also omitted.
:::

:::quiz
Which quantity stays constant when the freely travelling background cools?
- [ ] Peak frequency
- [x] Peak wavelength times temperature for the wavelength spectrum
- [ ] Power per square metre
:::solution
The wavelength peak moves as the reciprocal of temperature.
:::
:::

:::history A persistent microwave signal (1965)
Penzias and Wilson reported an excess antenna temperature. A companion paper interpreted it as relic radiation from the early universe. Establishing the thermal shape required measurements across a range of frequencies.
:::

## Where this leads

Carry the temperature change into the energy budget in [[cosmos/equality]]. For a stellar comparison see [[light/blackbody]].

:::summary
- Expansion shifts a blackbody spectrum to lower temperatures.
- Always identify what interval defines the spectral density.
- Separate normalisation removes absolute brightness information.
:::

## Exercises

:::exercise {level=1 check="5.45"}
Use $T_0=2.725$ K. Give the background temperature in kelvin at $z=1$.
:::solution
Multiply by two to get 5.45 K.
:::
:::

:::exercise {level=1 check="9"}
At what redshift was the thermal background ten times hotter than today?
:::solution
Set $1+z=10$ to obtain nine.
:::
:::

:::exercise {level=1 check="2"}
Give $\log_{10}(1+z)$ at $z=99$.
:::solution
The logarithm of 100 is two.
:::
:::

:::exercise {level=2}
A photon now has a wavelength of 2 mm. Find its wavelength in micrometres at $z=499$.
:::solution
Divide 2000 micrometres by 500 to obtain 4 micrometres.
:::
:::

:::exercise {level=2}
At 3000 K, estimate the peak of the wavelength spectrum using $2898/T$ in micrometres.
:::solution
Division gives about 0.966 micrometres, in the near infrared.
:::
:::

:::exercise {level=2}
Does dividing a thermal spectrum by its maximum preserve the wavelength of that maximum?
:::solution
Yes. All ordinates are divided by one positive constant, leaving their ordering unchanged.
:::
:::

:::exercise {level=3}
At twice the wavelength, what happens to the frequency span of a fixed narrow wavelength bin?
:::hint
Differentiate the frequency with respect to wavelength.
:::
:::solution
The span is approximately $c\Delta\lambda/\lambda^2$. Doubling the central wavelength reduces it to a quarter.
:::
:::

:::exercise {level=3}
Show that equal logarithmic intervals of wavelength and frequency give equivalent peak locations when weighted correctly.
:::hint
Use $d\lambda=\lambda\,d\ln\lambda$.
:::
:::solution
Since $\lvert d\ln\nu\rvert=\lvert d\ln\lambda\rvert$, radiance per natural log interval is $\lambda B_\lambda=\nu B_\nu$. These values coincide point by point, so their maxima correspond.
:::
:::

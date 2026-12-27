Two stars appear equally bright in a red filter. A parallax shows that one is ten times farther away. If both sightlines are clear, the more distant star must send a hundred times as much power into that band. Astronomers compare them by asking how each would look at the same distance.

## Move every star to ten parsecs

:::definition Absolute magnitude
The **absolute magnitude** $M$ in a given band is the apparent magnitude a source would have at 10 parsecs with foreground attenuation removed. The unit of comparison is conventional, so the band and zero-point system must be specified.
:::

:::definition Distance modulus
The **true distance modulus** is $\mu=m-M-A$, where $m$ is the observed apparent magnitude and $A$ the extinction in that same band, in magnitudes. A positive $A$ represents lost light.
:::

:::theorem The nearby distance relation
For a steady isotropic source in Euclidean space at distance $d$ expressed in parsecs, $\mu=5\log_{10}d-5$. Thus $d=10^{1+\mu/5}$ parsecs.
:::

:::proof
A sphere of radius $d$ has area $4\pi d^2$. Spreading fixed power over that area gives a flux ratio $(10/d)^2$ relative to the 10 pc reference. Apply the magnitude definition in [[light/magnitudes]] after correcting for extinction. The exponent two multiplies the coefficient 2.5 to give five.
:::

:::example A benchmark
A star has $M=4$ and $m=14$ with negligible extinction. Find the distance.
:::solution
The modulus is 10. Each five magnitudes multiplies distance by ten, giving $10\times10^2=1000$ pc.
:::
:::

:::example A negative modulus
A nearby star has $M=7$ and corrected $m=5.495$. Is the negative difference plausible?
:::solution
The modulus is −1.505. It gives $10^{1-1.505/5}\approx5$ pc. At half the reference distance the source appears four times as bright.
:::
:::

:::widget modulus
title: The distance modulus
apparent: 14
absolute: 4
extinction: 0
caption: Hold the observed magnitude at 14 and the absolute magnitude at 4. Increase extinction from zero to one magnitude. Compare the inferred positions with and without the dust correction.
:::

## Distinguish calibration from dust

:::example Correcting an overestimate
What happens to the 1000 pc inference if extinction is actually one magnitude?
:::solution
The corrected modulus drops from 10 to 9, giving $10^{2.8}\approx631$ pc. The old estimate was larger by a factor of about 1.585 because it attributed all dimming to distance.
:::
:::

:::example Calibrate a candle
A star measured at 50 pc has $m=8.0$ and $A=0.3$. Determine $M$.
:::solution
The geometric modulus is $5\log_{10}50-5=3.495$. Subtract both extinction and modulus from the observation to get $M=8-0.3-3.495=4.205$.
:::
:::

:::warning No unique distance from one brightness
The same measured flux can come from a faint nearby star or a luminous distant one. A calibrated absolute magnitude, with an estimate of extinction, breaks this ambiguity. At cosmological distances one also has to account for the shifted band and the definition of luminosity distance.
:::

:::quiz
Which change leaves the inferred distance unchanged?
- [ ] Increasing only the extinction
- [ ] Reducing only the absolute magnitude
- [x] Adding the same offset to $m$ and $M$
:::solution
Only the difference enters the modulus, provided the extinction is unchanged.
:::
:::

:::history Gaia takes astrometry to space (2013)
ESA launched Gaia to repeatedly measure stellar positions, enabling precise parallaxes and proper motions across the sky. Precise geometric distances allow astronomers to infer absolute magnitudes without first adopting a luminosity model.
:::

## Where this leads

Use pulsation to supply the missing absolute magnitude in [[distances/cepheids]].

:::summary
- Absolute magnitude uses a reference distance of 10 pc.
- Subtract extinction before inferring distance.
- A five-magnitude change in modulus means a factor of ten in distance.
:::

## Exercises

:::exercise {level=1 check="10"}
What distance in pc gives zero true modulus?
:::solution
The observed corrected magnitude equals the absolute magnitude at 10 pc.
:::
:::

:::exercise {level=1 check="5"}
Find the modulus at 100 pc.
:::solution
Compute $5\log_{10}100-5=5$.
:::
:::

:::exercise {level=1}
A source suffers 0.7 magnitudes of extinction. Is it observed brighter or fainter than the unextinguished source?
:::solution
Fainter. Its observed magnitude is 0.7 larger.
:::
:::

:::exercise {level=2 check="10000"}
A candle has $M=-3$, $m=13$ and $A=1$. Find its distance in pc.
:::solution
The true modulus is $13+3-1=15$. Therefore $d=10^4=10000$ pc.
:::
:::

:::exercise {level=2}
A clear-sightline source moves twice as far away. How much does its magnitude increase?
:::solution
The increase is $5\log_{10}2\approx1.505$ magnitudes.
:::
:::

:::exercise {level=2}
An object at 1000 pc has apparent magnitude 11 and extinction 2. Find the absolute magnitude.
:::solution
Distance modulus is 10. Thus $M=11-2-10=-1$.
:::
:::

:::exercise {level=3}
A standard candle is actually two unresolved identical candles. How large is the inferred distance relative to the true distance if treated as one?
:::hint
Use inverse-square dilution.
:::
:::solution
Twice the expected luminosity gives twice the flux at fixed true distance. A single candle must be at $1/\sqrt2\approx0.707$ times the actual distance to produce that flux.
:::
:::

:::exercise {level=3}
A calibration makes every absolute magnitude too bright by 0.2 mag. Find the distance scale error.
:::hint
Check the sign of the assigned magnitude first.
:::
:::solution
The assigned $M$ is 0.2 too small, making the modulus 0.2 too large. Distances are multiplied by $10^{0.04}\approx1.0965$, a 9.65% overestimate.
:::
:::

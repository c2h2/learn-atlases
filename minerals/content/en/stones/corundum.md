A ruby and a blue sapphire share the corundum structure. A museum case places them beside a nearly colourless crystal of the same mineral. The labels all give $\mathrm{Al_2O_3}$. The question is how a small number of sites in a mostly aluminium oxide structure can change which parts of white light survive a trip through the stone.

Look first at a transmission curve. High points indicate that much of the incident light at that wavelength remains. A deep valley marks a range where little emerges. The observed colour depends both on what the stone absorbs and on which wavelengths the original illumination supplied.

## Two ways of absorbing visible light

:::definition Chromium in corundum
Chromium in the trivalent state can substitute for aluminium. The oxygen environment changes the energies of its electronic states. Absorption associated with $\mathrm{Cr^{3+}}$ removes substantial violet and green light in ruby, allowing strong red transmission. Red fluorescence can also contribute to appearance.
:::

:::definition Iron–titanium pairs
In many blue sapphires neighbouring iron and titanium ions can participate in a light-induced transfer of electronic charge. This **intervalence charge transfer** absorbs a broad part of the visible spectrum. The relative transmission of blue light can then exceed that of green and red.
:::

The experiment uses smooth teaching profiles. For a bell $B(\lambda;m,s)=\exp[-(\lambda-m)^2/(2s^2)]$, use the chromium profile $C=B(\lambda;410,39)+0.8B(\lambda;550,42)$ and the pair profile $F=B(\lambda;580,79)$ with wavelengths in nanometres. The chosen widths and amplitudes make the two effects easy to compare. They are not fitted to an individual gemstone.

:::theorem Why thickness matters
Use $K=cC+fF$ as an absorption coefficient in inverse millimetres, with slider weights $c$ and $f$. For path length $L$ millimetres the transmitted fraction is $T=\exp(-KL)$ at each wavelength. At double the path the new fraction is $T^2$.
:::

:::proof
Consider two identical thicknesses of material in succession, ignoring reflections at their junction. The first transmits fraction $T$ and the second transmits the same fraction of what remains. Their product is $\exp(-KL)\exp(-KL)=\exp(-2KL)$.
:::

:::example The ruby-like curve
At chromium weight 1, pair weight zero and path 3 mm, compare the three marked wavelengths.
:::solution
Transmission is about 86.85% at 650 nm, 10.34% at 535 nm and 14.75% at 450 nm. The three-channel patch is predominantly red. A valley in green transmission makes the surviving red more conspicuous.
:::
:::

:::widget corundum
title: Colour windows in ruby and sapphire
chrome: 1
pairing: 0
path: 3
caption: Watch the coloured points on the transmission curve. At the default weights double the path from 3 to 6 mm. Restore the original path, move the chromium weight to zero and raise the Fe–Ti weight to one. Finally use both weights together. Compare the relative heights and the overall darkness of the sample.
:::

## Test the competing explanations

:::example Double a path
Predict the 535 nm fraction through 6 mm using the 3 mm value.
:::solution
Square 0.1034, obtaining about 0.01069 or 1.07%. For comparison the 650 nm fraction falls to about 75.43%. A thicker path can change the ratio of the channels as well as their absolute intensities.
:::
:::

A useful comparison keeps the material fixed while changing the illumination. Suppose the light entering the stone contains almost no energy near 650 nm. Even a transmission fraction close to one cannot supply much red light at that wavelength. Predict the outgoing intensity by multiplying the incident intensity by the transmitted fraction at each wavelength. This is why the viewer should specify the light source when comparing reports of colour.

:::example The blue window
At zero chromium weight, pair weight one and 3 mm, is the strongest sample perfectly transmitted?
:::solution
No. The blue sample reaches about 46.09%, while red gives 13.19% and green 7.80%. Blue dominates because it loses less of its starting intensity than the others. More than half the blue light is still removed.
:::
:::

:::quiz
Both weights are zero. What does the transmission model predict?
- [x] A flat curve at one
- [ ] A flat curve at zero
- [ ] A sharp red line
:::solution
Without model absorbers the exponent vanishes. The calculation also omits surface losses.
:::
:::

:::example A non-unique fit
Compare both weights equal to one at 3 mm with both equal to 0.5 at 6 mm.
:::solution
In the second case $K$ halves at every wavelength and the path doubles. The product stays fixed. Both curves give about 11.45% red, 0.81% green and 6.80% blue at the sampled wavelengths. Even a full curve cannot resolve this ambiguity without a length scale.
:::
:::

:::warning The patch is a mnemonic
The patch sends three sampled fractions directly to screen channels. It omits human colour matching functions, spectral illumination, reflections, fluorescence, polarisation and further defects. A curved or faceted stone presents many path lengths. No treatment, geographic origin or grade follows from this synthetic display.
:::

:::history Beyond two absorbers
Compare the profiles with the much wider set of colour mechanisms in [GIA's quantitative study of corundum](https://www.gia.edu/gems-gemology/spring-2020-corundum-chromophores). Read the axis label carefully. An absorption maximum appears as a transmission minimum in this lab.
:::

:::summary
- Identify the host crystal.
- Distinguish a single ion from a pair.
- Multiply absorption by path length.
- Read transmission valleys correctly.
:::

## Exercises

:::exercise No absorption {level=1 check="100"}
At $K=0$ what percentage is transmitted in the model?
:::solution
The exponential of zero equals one, or 100%.
:::
:::

:::exercise Two equal layers {level=1 check="25"}
Each layer transmits half the incident light at one wavelength. What percentage survives both?
:::solution
Half of half is one quarter, or 25%.
:::
:::

:::exercise One species {level=1}
What is the mineral shared by ruby and sapphire?
:::solution
Both are varieties of corundum, with aluminium oxide as the host.
:::
:::

:::exercise A second square {level=2 check="9"}
A 2 mm path transmits 30% at a chosen wavelength. Predict the percentage at 4 mm.
:::solution
Square 0.30 to get 0.09, or 9%.
:::
:::

:::exercise At the centre of a band {level=2}
For the pair profile alone with weight one, find $K$ at 580 nm.
:::solution
The bell exponent is zero at its centre, so the coefficient is one inverse millimetre.
:::
:::

:::exercise A transmission valley {level=2}
Which sampled wavelength is weakest for the default ruby-like settings?
:::solution
The 535 nm sample transmits about 10.34%, below the 450 and 650 nm readings.
:::
:::

:::exercise Recover a coefficient {level=3}
A 3 mm path transmits 20% at one wavelength. Find the corresponding model coefficient.
:::hint
Invert the exponential with the natural logarithm.
:::
:::solution
Take the natural logarithm, giving $K=-\ln(0.20)/3$, about 0.536 per millimetre. The result describes total absorption at that wavelength.
:::
:::

:::exercise A mixed spectrum {level=3}
Why might adding an absorber that makes a separate stone look blue actually darken a ruby-like sample?
:::hint
Compare filtering white light with adding two coloured light sources.
:::
:::solution
Absorption coefficients add. The new component removes wavelengths that survived the first, including much of the red transmission. The calculation multiplies transmission fractions and cannot create extra blue photons.
:::
:::

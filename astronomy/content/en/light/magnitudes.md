Your telescope records a fifth-magnitude star. A sharper image reveals that it is really two stars of equal brightness. Dividing the number five by two would give each component magnitude 2.5, making each brighter than the original pair. Which quantity should you divide?

## A scale for ratios

:::definition Flux in a band
The **flux** $F$ in a specified observing band is the energy received per unit detector area and per unit time through a defined spectral response. Compare fluxes after correcting for unequal exposure times and detector sensitivities.
:::

:::definition Apparent magnitude
The **apparent magnitude** $m$ expresses a flux relative to a zero-point flux $F_0$ in the same band, $m=-2.5\log_{10}(F/F_0)$. A source brighter than the reference has a negative magnitude.
:::

:::theorem From magnitude differences to flux ratios
For two objects measured on the same system, $F_A/F_B=10^{0.4(m_B-m_A)}$.
:::

:::proof
Subtract the two logarithms. The common zero point cancels and the difference becomes $m_A-m_B=-2.5\log_{10}(F_A/F_B)$. Divide by −2.5 and exponentiate with base ten.
:::

:::example The five-step test
One source has magnitude 3 and another 8. How do their fluxes compare?
:::solution
Put the brighter source in the numerator. The exponent is $0.4(8-3)=2$. The magnitude-3 source supplies 100 times the flux.
:::
:::

:::example Dividing the pair
Find the individual magnitudes in the opening puzzle.
:::solution
Each receives half the total flux as its share. Its magnitude exceeds the total by $-2.5\log_{10}(1/2)=0.753$, giving 5.753. The larger number now correctly describes a fainter star.
:::
:::

:::widget magnitudes
title: Two stars in one aperture
first: 5
second: 6
caption: Set both stars to magnitude 5. Read the combined magnitude, then fade B to 10. Observe how its fraction of the flux changes as a function of the difference alone.
:::

## A stable way to combine stars

When adding stars of very different brightness, express the weaker flux as a fraction $q$ of the stronger. The combined magnitude is the brighter star’s magnitude minus $2.5\log_{10}(1+q)$. This form makes a useful consistency check obvious. Adding faint light can only decrease the magnitude.

:::example A nearby contaminant
A target has magnitude 5 and a neighbour magnitude 6. What does an unresolved image report?
:::solution
The neighbour contributes $q=10^{-0.4}=0.3981$ relative to the target. The correction is $2.5\log_{10}(1.3981)=0.364$, giving a combined magnitude near 4.636.
:::
:::

:::example A small dip
Suppose a source loses one percent of its flux. How much does the magnitude increase?
:::solution
Take the new-to-old ratio 0.99. The difference is $-2.5\log_{10}(0.99)=0.0109$ magnitudes. A one-percent dip is measurable only if the uncertainties are sufficiently small.
:::
:::

:::warning Instrumental colour matters
A red filter and a blue filter do not generally share a zero-point flux. Their magnitude difference is a colour index. Interpreting it requires knowing both filters and their calibrations.
:::

:::quiz
A single source brightens from magnitude 7 to 6. What happens to the flux?
- [x] It increases by about a factor of 2.512.
- [ ] It increases sevenfold.
- [ ] It decreases by one seventh.
:::solution
A one-magnitude decrease multiplies flux by $10^{0.4}$.
:::
:::

:::history A numerical scale of magnitudes (1856)
Pogson proposed a brightness ratio of one hundred for a difference of five magnitudes. That choice fixes the factor of 2.5 in the logarithm, since the base-ten logarithm of 100 is two.
:::

## Where this leads

A common physical distance turns this apparent scale into a luminosity comparison in [[distances/modulus]].

:::summary
- Smaller magnitudes represent larger fluxes.
- The same magnitude difference always represents the same flux ratio within one system.
- Add fluxes before taking a logarithm.
:::

## Exercises

:::exercise {level=1 check="100"}
How many times brighter in flux is a 2nd-magnitude star than a 7th-magnitude star in one band?
:::solution
A difference of five gives a factor of 100.
:::
:::

:::exercise {level=1 check="0"}
What magnitude corresponds to the reference flux itself?
:::solution
The ratio is one and its logarithm is zero, giving magnitude 0.
:::
:::

:::exercise {level=1}
Can a source have magnitude −1?
:::solution
Yes. Its flux is about 2.512 times the zero-point flux.
:::
:::

:::exercise {level=2 check="2.5"}
A source with magnitude 5 becomes ten times brighter. Give its new magnitude.
:::solution
The change is $-2.5\log_{10}10=-2.5$. Add this to 5 to obtain 2.5.
:::
:::

:::exercise {level=2}
Combine four identical 8th-magnitude stars.
:::solution
Total flux is four times that of one star. Thus $m=8-2.5\log_{10}4\approx6.495$.
:::
:::

:::exercise {level=2}
A neighbour contributes 10% of the target’s own flux. Find the difference between their magnitudes.
:::solution
The ratio is 0.1. The neighbour is $-2.5\log_{10}0.1=2.5$ magnitudes fainter.
:::
:::

:::exercise {level=3}
An unresolved pair has magnitude 4 and the brighter component alone has magnitude 4.5. Find the companion magnitude.
:::hint
Set the combined flux to one.
:::
:::solution
In total-flux units the bright component contributes $10^{-0.2}=0.631$. The other star contributes 0.369. Its magnitude is $4-2.5\log_{10}(0.369)\approx5.08$.
:::
:::

:::exercise {level=3}
A variable target and a constant neighbour contribute equal light out of transit. The target loses 2% during a transit. What dip does the aperture record?
:::hint
Use the whole aperture as the denominator.
:::
:::solution
Let each star initially supply one unit. The lost 0.02 units come out of a total of two, giving a 1% observed dip.
:::
:::

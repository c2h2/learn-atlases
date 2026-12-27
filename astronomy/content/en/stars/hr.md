Two stars have the same total luminosity. One has twice the surface temperature of the other. Can a hot star send out the same power through a much smaller area? An astronomical diagram answers the question even when a telescope cannot resolve either surface.

## Choosing physical axes

:::definition Bolometric luminosity
A star’s **bolometric luminosity** $L$ is the total power it radiates at all wavelengths. For isotropic emission and an unobscured sightline to a nearby star, a measured bolometric flux $F$ at distance $d$ gives $L=4\pi d^2F$.
:::

:::definition Effective temperature
The **effective temperature** $T$ is the temperature of a blackbody emitting the same total power per unit surface area as the star. It remains a useful definition when individual spectral features differ greatly from a blackbody.
:::

A physical version of the Hertzsprung–Russell diagram places luminosity upwards and temperature decreasing to the right. The latter convention puts hot blue stars on the left. Observational versions often use colour and absolute magnitude, so check the axes before comparing points.

:::theorem Stefan–Boltzmann radius
For a spherical photosphere, $L=4\pi R^2\sigma T^4$ with $\sigma$ the Stefan–Boltzmann constant. Comparing to a reference star gives $R/R_0=\sqrt{L/L_0}(T_0/T)^2$.
:::

:::proof
The blackbody surface flux integrated over wavelength and outgoing directions is $\sigma T^4$. Multiply by the emitting surface area of a sphere. Divide two such luminosities to remove the common constants, then take the positive square root to isolate radius.
:::

:::example Equal power
Compare the radii of the two stars at the start.
:::solution
For equal luminosities the square-root factor is one. Doubling temperature multiplies surface flux by sixteen, so radius falls to one quarter. The area then falls to one sixteenth.
:::
:::

:::widget hr
title: The Hertzsprung–Russell diagram
temperature: 5800
logradius: 0
caption: Set the temperature to 5800 K and log radius to zero. Raise the log radius to one. Next lower the temperature to 2900 K. Watch the point move along a line of fixed radius in the second step.
:::

:::example A cool giant
A giant has 100 times the reference luminosity and half its temperature. Find its radius in reference units.
:::solution
Take $\sqrt{100}=10$ and multiply by $2^2=4$. Its radius is 40 times larger. A point high on the cool side therefore implies a large emitting area.
:::
:::

## Interpreting a population

Many stars occupy a diagonal band called the main sequence while fusing hydrogen in their cores. Giants lie above it at a given temperature. Hot, faint white dwarfs lie below because their emitting areas are small. Lines of fixed radius in the experiment are geometric guides. A stellar evolution track can cross them.

:::example A compact star
A star radiates 0.0016 times the solar power at twice the reference temperature. Take the reference temperature as 5800 K.
:::solution
With the rounded solar reference, its radius ratio is $\sqrt{0.0016}/4=0.01$. The star sits low on the hot side of the diagram.
:::
:::

:::example A better distance
A star’s inferred distance increases by 20% with unchanged temperature and received flux. How does its inferred radius move?
:::solution
Luminosity grows by $1.2^2=1.44$. Radius takes the square root of this factor and grows by 20%.
:::
:::

:::warning One filter is insufficient
A hot star may radiate much of its power in the ultraviolet. Converting one visible band into total luminosity requires an estimate of the missing spectrum, often called a bolometric correction.
:::

:::quiz
A point moves vertically upward at a fixed temperature. Which quantity must grow in this model?
- [ ] Distance
- [x] Emitting radius
- [ ] Apparent magnitude
:::solution
A fixed surface flux means that extra luminosity requires more area.
:::
:::

:::history A diagram of stellar populations (1913)
Russell compared luminosity and spectral class in a diagram closely related to Hertzsprung’s earlier work. Spectral class served as an observational guide to surface temperature.
:::

## Where this leads

Weigh the same stars using an independent observable in [[stars/binaries]].

:::summary
- Temperature decreases towards the right on the diagram.
- Bolometric luminosity sums over wavelengths.
- At fixed luminosity, radius varies as $T^{-2}$.
:::

## Exercises

:::exercise {level=1 check="9"}
Triple the radius at fixed temperature. By what factor does the luminosity increase?
:::solution
Area increases by $3^2=9$, setting the luminosity ratio.
:::
:::

:::exercise {level=1 check="16"}
At fixed radius what is the luminosity factor when temperature doubles?
:::solution
The fourth power gives 16.
:::
:::

:::exercise {level=1}
Where do the hottest stars appear on the horizontal axis of this experiment?
:::solution
They are on the left, where temperature values are largest.
:::
:::

:::exercise {level=2 check="2"}
A star has $L/L_0=64$ and $T/T_0=2$. Find $R/R_0$.
:::solution
Divide $\sqrt{64}=8$ by four to obtain 2.
:::
:::

:::exercise {level=2}
At solar temperature, a star has luminosity 0.04 in solar units. What is its radius?
:::solution
The square root of 0.04 is 0.2 solar radii.
:::
:::

:::exercise {level=2}
A star is plotted at log luminosity 3 in solar units. How much power does it emit relative to the Sun?
:::solution
Undo the base-ten logarithm to get $10^3=1000$ times the solar luminosity.
:::
:::

:::exercise {level=3}
A star expands to five times its original radius and cools to half its original temperature. Does it brighten in total power?
:::hint
Keep both powers in the luminosity ratio.
:::
:::solution
Its luminosity factor is $25/16=1.5625$. The area gain outweighs the decline in surface flux.
:::
:::

:::exercise {level=3}
At fixed luminosity a temperature estimate is 5% too high. Find the fractional error in the inferred radius.
:::hint
Take a ratio of radii before subtracting one.
:::
:::solution
The inferred radius factor is $1/1.05^2=0.907$. The radius is about 9.3% too small.
:::
:::

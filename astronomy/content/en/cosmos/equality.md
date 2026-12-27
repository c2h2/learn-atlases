Imagine marking a cube by the galaxies that follow the cosmic expansion at its corners. Let every side double. The cube has gained a factor of eight in volume. Its average density of slowly moving matter falls to one eighth. A bath of photons filling the universe loses energy density even faster. Where does the additional factor come from?

A photon crosses the boundary of the cube easily. To make the comparison fair, take averages over a homogeneous universe. On average as many photons enter as leave. The crucial change occurs in the energy carried by each photon.

## Counting particles and energy

:::definition Density parameters today
Write $\rho$ for energy per physical volume and $\rho_{\rm crit,0}$ for today’s critical energy density. The dimensionless **density parameters** are $\Omega_m=\rho_{m,0}/\rho_{\rm crit,0}$ for nonrelativistic matter and $\Omega_r=\rho_{r,0}/\rho_{\rm crit,0}$ for radiation. Both share one reference density throughout the graph.
:::

:::definition Matter–radiation equality
**Equality** marks the epoch when the mean matter and radiation energy densities matched. Matter includes ordinary and dark matter here. Radiation includes photons and a simplified contribution from other highly relativistic particles.
:::

:::theorem Different rates of dilution
For conserved cold particles and freely redshifting radiation with fixed species, $\rho_m\propto a^{-3}$ and $\rho_r\propto a^{-4}$. Normalising the scale factor to one today yields the ratios below.
:::

:::proof
The number of particles per unit physical volume falls as $a^{-3}$. For cold matter the rest energy per particle stays essentially fixed. For photons $E=hc/\lambda$ falls as $a^{-1}$ because wavelength grows with $a$. Taking the ratio of the densities cancels their common volume dependence and leaves the extra redshift factor.
:::

$$
\frac{\rho_r}{\rho_m}=\frac{\Omega_r}{\Omega_m}(1+z),\qquad 1+z_{\rm eq}=\frac{\Omega_m}{\Omega_r}.
$$

:::example Doubling the cube
How far does the radiation energy density fall in the opening experiment?
:::solution
One eighth as many photons occupy a given physical volume and each carries half the energy. Their product gives one sixteenth. The radiation-to-matter ratio halves.
:::
:::

## Finding a crossing on logarithmic axes

In the experiment, the horizontal coordinate is $x=\log_{10}(1+z)$. Moving right looks further into the past. Increasing $x$ by one multiplies matter density by a thousand and radiation density by ten thousand. Consequently the plotted lines have slopes three and four.

:::widget equality
title: Radiation–matter equality
matter: 0.3
radiation: 9
factor: 3
caption: Read a radiation setting of 9 as $9\times10^{-5}$. Set matter to 0.30 and move the vertical guide through the green crossing. Keep matter fixed and raise radiation to 12. Predict the direction of the crossing before you move the control.
:::

:::example An equality redshift
Find the crossing for the initial settings.
:::solution
Division gives $1+z_{\rm eq}=0.30/0.00009\simeq3333.3$. Thus $z_{\rm eq}\simeq3332.3$ and the guide belongs near $x=3.52$.
:::
:::

:::example Adding radiation
What changes when the radiation setting becomes 12?
:::solution
The new ratio is $0.30/0.00012=2500$. The crossing moves left. Extra radiation keeps its lead until a later time, at lower redshift.
:::
:::

:::example Three tenths of what?
With the original settings at $z=999$, what fraction of the two components together is radiation?
:::solution
The ratio to matter is $1000/3333.3\simeq0.30$. Dividing by the combined amount gives $0.30/1.30\simeq23\%$.
:::
:::

:::warning Two clocks for two transitions
Equality compares densities. Photon decoupling depends on how frequently light scatters as the gas becomes neutral. The two events occur at different redshifts. Dark energy and transitions of particles between relativistic and nonrelativistic behaviour are outside the two curves.
:::

:::quiz
A model doubles both present density parameters. What happens to the equality redshift?
- [x] It stays fixed.
- [ ] It doubles.
- [ ] It halves.
:::solution
The common multiplier cancels in their ratio.
:::
:::

:::history Ripples in the microwave sky (1992)
The COBE team announced the detection of primordial temperature anisotropies on large angular scales. The growth of early density fluctuations depends on which components dominated the expansion.
:::

## Where this leads

Next see how a pressure wave in the early plasma sets a length in [[cosmos/acoustic]].

:::summary
- Particle dilution supplies three inverse powers of the scale factor.
- Photon redshift supplies a fourth power.
- A ratio of present densities sets the equality redshift.
:::

## Exercises

:::exercise {level=1 check="8"}
Going back to half the current scale factor, by what factor does matter density rise?
:::solution
The inverse cube gives eight.
:::
:::

:::exercise {level=1 check="16"}
How many times greater is radiation energy density at $z=1$ than today?
:::solution
The fourth power of two is sixteen.
:::
:::

:::exercise {level=1 check="999"}
For $\Omega_m=0.1$ and $\Omega_r=0.0001$, give the equality redshift.
:::solution
Subtract one from $0.1/0.0001=1000$ to obtain 999.
:::
:::

:::exercise {level=2}
At $\rho_r/\rho_m=3$, what fraction of their sum is matter?
:::solution
One matter unit and three radiation units give $1/4$.
:::
:::

:::exercise {level=2}
Find the scale factor at equality given $\Omega_m=0.3$ and $\Omega_r=0.00009$ with $a_0=1$.
:::solution
Use $a_{\rm eq}=\Omega_r/\Omega_m=0.0003$.
:::
:::

:::exercise {level=2}
With the matter density fixed today, which way does equality move in time if today’s radiation density decreases?
:::solution
The ratio $\Omega_m/\Omega_r$ increases, shifting equality to higher redshift and earlier times.
:::
:::

:::exercise {level=3}
The two densities cross at $\log_{10}(1+z)=3.4$. At what horizontal coordinate is radiation ten times denser than matter?
:::hint
Subtract the slopes of the two lines.
:::
:::solution
Their logarithmic slopes differ by one. Moving one unit right increases the log ratio by one, so the coordinate is 4.4.
:::
:::

:::exercise {level=3}
A new component dilutes as $a^{-5}$. At present it has one hundredth of the matter density. When do the two densities match?
:::hint
Divide the two power laws before solving.
:::
:::solution
Its ratio to matter is $0.01a^{-2}$. Setting the ratio to one gives $a=0.1$, or $z=9$.
:::
:::

An outer gas cloud moves around a galaxy at almost the same speed as another cloud at half its distance from the centre. Around a single central mass the outer cloud should move more slowly. What distribution of matter would produce the observed pattern?

## Recovering circular motion

:::definition Rotation curve
A **rotation curve** gives the inferred circular speed $v_c$ as a function of distance $r$ from the galactic centre. It describes a speed, in kilometres per second here. The angular rotation rate is $v_c/r$.
:::

:::definition Enclosed mass
The **enclosed mass** $M(<r)$ is the mass inside a sphere of radius $r$ centred on the galaxy. A circular orbit around a spherical mass distribution responds to this interior mass because the force from each exterior spherical shell cancels.
:::

In an inclined disc, measure the velocities of opposite sides along its apparent major axis. Subtract the common recession velocity. For ideal circular motion the remaining extremes are $\pm v_c\sin i$, where a face-on disc has $i=0$. Nearly face-on galaxies offer little velocity leverage.

:::example A tilted disc
Opposite sides are measured at 1100 and 900 km/s. Find the circular speed for an inclination of 30°.
:::solution
The midpoint is 1000 km/s. Each side differs by 100 km/s. Dividing this by $\sin30^\circ=0.5$ gives 200 km/s.
:::
:::

:::theorem Spherical mass estimator
For circular orbits in Newtonian gravity with spherical symmetry, $M(<r)=rv_c^2/G$. Use $G\simeq4.301\times10^{-6}$ in units of kpc (km/s)² per solar mass.
:::

:::proof
The inward acceleration needed for circular motion is $v_c^2/r$. Equate it with the field $GM(<r)/r^2$ and multiply by $r^2/G$. For a flattened disc the shell argument fails, so a disc potential is needed for a detailed fit.
:::

:::example Mass at ten kiloparsecs
Estimate the enclosed mass for 200 km/s at 10 kpc.
:::solution
Insert $10\times200^2/(4.301\times10^{-6})$. This is about $9.30\times10^{10}$ solar masses, counting all matter in the spherical model.
:::
:::

## Disentangling components

In the experiment the central component has a softened potential and mass $5\times10^{10}$ solar masses. Its contribution satisfies $v_1^2=GM r^2/(r^2+2^2)^{3/2}$ with distances in kpc. The halo contributes $v_2=v_h r/\sqrt{r^2+4^2}$. These are illustrative profiles for the displayed range.

:::widget rotation
title: Galaxy rotation curves
radius: 15
halo: 180
caption: Set the halo speed to zero and inspect the outer curve. Restore it to 180 km/s, double the radius from 10 to 20 kpc and compare speeds and enclosed masses separately.
:::

:::example Adding gravity
At one radius two components would independently support speeds of 120 and 160 km/s. Find their combined speed.
:::solution
Accelerations add. Each contributes $v_i^2/r$, so $v_c=\sqrt{120^2+160^2}=200$ km/s.
:::
:::

:::example Flat across a decade
If speed is exactly constant between 3 and 30 kpc, what happens to the inferred spherical mass?
:::solution
The speed factor stays fixed and $r$ grows tenfold. Enclosed mass also grows tenfold. A flat speed therefore indicates continued mass accumulation in shells at increasing radius.
:::
:::

:::warning Flat over a finite range
Extrapolating a perfectly flat curve to infinite radius would imply infinite total mass. Data cover a finite interval. Gas pressure, noncircular streaming and uncertain disc inclination can also alter the inferred speed.
:::

:::quiz
What happens outside a fixed spherical mass if the orbital radius quadruples?
- [ ] Speed stays unchanged.
- [x] Speed halves.
- [ ] Speed doubles.
:::solution
With the enclosed mass fixed, speed varies as $r^{-1/2}$.
:::
:::

:::history Measuring Andromeda’s rotation (1970)
Rubin and Ford published velocities measured across the Andromeda galaxy, tracing the rotation far from its centre. These observations used emission from ionised gas as a tracer of motion.
:::

## Where this leads

In [[galaxies/lensing]] the probe of mass is a deflected light ray.

:::summary
- Correct measured speeds for inclination.
- Spherical enclosed mass scales with $rv_c^2$.
- Add the squares of circular-speed contributions.
:::

## Exercises

:::exercise {level=1 check="2"}
Speed is fixed. By what factor does the spherical mass estimate grow when radius doubles?
:::solution
The mass is linear in radius, giving a factor of 2.
:::
:::

:::exercise {level=1 check="4"}
At fixed radius the circular speed doubles. Give the mass factor.
:::solution
The square gives $2^2=4$.
:::
:::

:::exercise {level=1}
Does a flat rotation curve imply solid-body rotation?
:::solution
No. Rigid rotation has constant angular speed, so linear speed grows with radius.
:::
:::

:::exercise {level=2 check="100"}
Contributions of 60 and 80 km/s combine to what circular speed in km/s?
:::solution
The square root of $60^2+80^2$ is 100.
:::
:::

:::exercise {level=2}
A flat speed persists from 5 to 15 kpc. What fraction of mass inside 15 kpc lies outside 5 kpc in the spherical model?
:::solution
The total triples, so the outer region contains two thirds.
:::
:::

:::exercise {level=2}
A disc is tilted by 30° but the projected speed is used directly. What is the resulting mass bias?
:::solution
The adopted speed is half the true value, giving one quarter of the true mass under the spherical estimator.
:::
:::

:::exercise {level=3}
Derive the spherical density slope for an exactly flat rotation curve over a range of radii.
:::hint
Differentiate the enclosed mass.
:::
:::solution
Constant $v_c$ gives $dM/dr=v_c^2/G$. A shell has $dM/dr=4\pi r^2\rho$. Thus $\rho=v_c^2/(4\pi Gr^2)$ in that range.
:::
:::

:::exercise {level=3}
The distance to a galaxy doubles after recalibration. At the same angular radius, how do dynamical mass and luminosity estimates change if velocities and fluxes stay fixed?
:::hint
Compare the powers of distance in both relations.
:::
:::solution
Physical radius doubles, so enclosed mass doubles. Luminosity depends on distance squared and quadruples. The inferred mass-to-light ratio halves.
:::
:::

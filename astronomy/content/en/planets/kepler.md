Mark a planet’s position every tenth of its year. The points bunch up at one end of an ellipse. A longer exposure at that end might make detailed observations easier, yet the year has exactly the same length as for a circular orbit with the same semimajor axis. The pattern tells us how gravity sets the clock.

## An ellipse with an off-centre focus

:::definition Semimajor axis and eccentricity
The **semimajor axis** $a$ is half the longest diameter of an orbit ellipse. The **eccentricity** $e$ is the distance from centre to focus divided by $a$. Bound nondegenerate ellipses have $0\le e<1$.
:::

:::definition Relative orbit
The **relative orbit** follows the separation vector from one body to the other. In a Newtonian two-body system that vector follows the same equation as a test particle orbiting a fixed mass equal to the sum $M$ of both masses.
:::

:::theorem Period and size
For a bound two-body orbit the period satisfies $P^2=4\pi^2a^3/(GM)$, with $G$ the gravitational constant. In years, astronomical units and solar masses this gives the convenient approximation $P^2=a^3/M$.
:::

:::proof
For a circular orbit set centripetal acceleration $4\pi^2a/P^2$ equal to $GM/a^2$. For an ellipse the conserved area rate is half the specific angular momentum, $\sqrt{GMa(1-e^2)}/2$, using the Newtonian orbit solution. The area $\pi a^2\sqrt{1-e^2}$ divided by that rate gives the same period because the shape factors cancel.
:::

:::example Near and far
An orbit has $a=2$ au and $e=0.5$. Find its extreme separations.
:::solution
The focus is $ae=1$ au from the centre. Subtract this from $a$ for the nearest point and add it for the farthest. The separations are 1 and 3 au.
:::
:::

:::widget kepler
title: A Keplerian orbit
axis: 1
eccentricity: 0.5
mass: 1
phase: 15
caption: Set the eccentricity to 0.7. Compare the green sectors starting at phase 0% and 50%. The radius and swept angle change in opposite directions. The diagram rescales lengths by the semimajor axis.
:::

:::example Comparing speeds
For those 1 and 3 au extremes, how do the endpoint speeds compare?
:::solution
At the endpoints velocity is perpendicular to the radius vector. Equal area rates require the product of distance and speed to stay fixed there. The nearer speed is three times the farther speed.
:::
:::

## Reading a mass from a period

:::example Beyond the Earth
A small planet follows an orbit of semimajor axis 4 au around a solar-mass star. Estimate its period.
:::solution
Neglect the companion mass. Then $P^2=4^3=64$ and $P=8$ years regardless of the allowed eccentricity.
:::
:::

:::example The inverse problem
A resolved pair has a relative semimajor axis of 3 au and a period of 3 years. What is the total mass?
:::solution
Rearrange the relation to obtain $M=a^3/P^2=27/9=3$ solar masses. A second observable is needed to divide this total between the bodies.
:::
:::

:::warning A snapshot can be misleading
A projected separation on a photograph may be smaller than the true separation. Even knowing the instantaneous true separation does not determine the semimajor axis of an eccentric orbit. Fit several epochs and establish the distance scale.
:::

:::quiz
At fixed mass, the semimajor axis grows by a factor of nine. How does the period change?
- [ ] It grows ninefold.
- [x] It grows 27-fold.
- [ ] It grows 81-fold.
:::solution
Period scales as the three-halves power, and $9^{3/2}=27$.
:::
:::

:::history Ellipses and equal areas (1609)
Kepler published the first two laws of planetary motion in his study of the orbit of Mars. The period law followed later, in 1619.
:::

## Where this leads

Keep the clock but turn the orbit edge-on for [[planets/transit]].

:::summary
- The central mass occupies a focus in the relative orbit.
- Equal times sweep equal areas.
- At fixed total mass and semimajor axis the period is independent of eccentricity.
:::

## Exercises

:::exercise {level=1 check="4"}
An orbit has semimajor axis 5 au and eccentricity 0.2. Give its closest separation in au.
:::solution
Use $a(1-e)=5(0.8)=4$ au.
:::
:::

:::exercise {level=1 check="0"}
Give the eccentricity of a circle.
:::solution
Its focus coincides with its centre, giving zero.
:::
:::

:::exercise {level=1}
Which part of a Kepler ellipse takes longer to cross for a given short arc length, near or far from the focus?
:::solution
Speed is lower near the far end, so equal short lengths take longer there.
:::
:::

:::exercise {level=2 check="2"}
Find the total mass in solar masses for a 2 au relative semimajor axis and a 2 year period.
:::solution
The mass is $2^3/2^2=2$ solar masses.
:::
:::

:::exercise {level=2}
A planet circles a solar-mass star in 27 years. Estimate its semimajor axis.
:::solution
Ignoring the planet’s mass, $a^3=27^2=729$, giving 9 au.
:::
:::

:::exercise {level=2}
Closest and farthest separations are 2 and 8 au. Find the eccentricity.
:::solution
Their mean is $a=5$ au. The focus offset is 3 au, so $e=3/5=0.6$.
:::
:::

:::exercise {level=3}
A fitted orbital size is 10% too large but the period is correct. How far off is the inferred mass?
:::hint
Keep the cubic dependence.
:::
:::solution
The mass factor is $1.1^3=1.331$. It is 33.1% too high.
:::
:::

:::exercise {level=3}
At what orbital phase does an eccentric planet reach the opposite endpoint after periapsis? Explain without assuming uniform angular motion.
:::hint
Split the ellipse along the major axis.
:::
:::solution
The major axis divides the ellipse into equal areas and contains the focus. The area law assigns half the period to each side, so the far endpoint occurs at phase 50%.
:::
:::

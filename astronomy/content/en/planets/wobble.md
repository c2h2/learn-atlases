A spectrum shows a star alternately approaching and receding every 365 days. The velocity changes by only a few tens of metres per second. A much less massive companion can cause this motion because both bodies orbit their common centre of mass.

## How the star shares the orbit

:::definition Reflex motion
A star’s **reflex motion** is its orbit around the barycentre caused by its companion. For a circular relative orbit of radius $a$, the star’s orbital radius is $a_\star=aM_p/(M_\star+M_p)$, where the two masses belong to star and planet.
:::

:::definition Velocity semi-amplitude
The **semi-amplitude** $K$ is half the difference between maximum and minimum stellar radial velocity. In a circular orbit the measured signal is a sinusoid about the system velocity. Inclination $i$ is zero face-on and 90° edge-on.
:::

:::theorem A circular velocity curve
The stellar velocity semi-amplitude obeys $K=(2\pi G/P)^{1/3}M_p\sin i/(M_\star+M_p)^{2/3}$ for a circular two-body orbit of period $P$.
:::

:::proof
The star moves one circumference in a period, giving speed $2\pi a_\star/P$. Its largest projection along the sightline is that speed times $\sin i$. Substitute the centre-of-mass radius and eliminate $a$ with the period relation from [[planets/kepler]].
:::

For a solar-mass star with a much lighter companion the experiment uses a convenient approximation. In metres per second, $K\simeq28.4(M_p/M_J)(365/P_d)^{1/3}\sin i$, with $P_d$ in days and $M_J$ the mass of Jupiter.

:::example Removing a steady velocity
A fitted sinusoid runs between −8 and +32 m/s. Recover the system offset and semi-amplitude.
:::solution
The midpoint is 12 m/s. The half-range is $[32-(-8)]/2=20$ m/s. The planet estimate uses the latter.
:::
:::

:::widget wobble
title: Reflex velocity
planet: 1
period: 365
inclination: 60
caption: Start with one Jupiter mass and a period of 365 days. Lower the inclination from 90° to 30°, then double the mass. Compare the two displayed velocity curves.
:::

:::example A hidden companion
What does the preceding change do to the measured semi-amplitude?
:::solution
The edge-on one-Jupiter orbit gives 28.4 m/s. At 30° the sine halves, but the doubled mass restores the same projected amplitude to this approximation.
:::
:::

## Minimum means conditional

:::example A minimum mass
For a 365-day orbit and a measured $K=14.2$ m/s around a solar-mass star, what planet mass is required?
:::solution
The data give $M_p\sin i=0.5M_J$. The largest possible sine is one, so the smallest compatible mass is half a Jupiter mass. Smaller inclinations require larger masses.
:::
:::

:::example A shorter year
Keep mass and inclination fixed but reduce the period by a factor of eight. Predict the velocity change.
:::solution
The inverse cube root of $1/8$ is two. The semi-amplitude doubles, helping to explain the visibility of short-period planets in velocity surveys.
:::
:::

:::warning Periodic signals have competitors
A dark patch on a rotating photosphere can distort absorption lines and shift their apparent centres. Check the behaviour of several lines and activity indicators. Eccentric orbits require a different velocity model, and a near-year signal deserves careful checks of Earth-motion corrections.
:::

:::quiz
What happens to a circular orbit viewed exactly face-on?
- [ ] Only the orbital period changes.
- [ ] The radial amplitude becomes largest.
- [x] Orbital motion is entirely across the sky.
:::solution
At zero inclination the velocity projection along the sightline vanishes.
:::
:::

:::history A wobble in 51 Pegasi (1995)
Mayor and Queloz announced a short-period planet orbiting a Sun-like star, detected through stellar velocities. The detection relied on the time pattern of the star’s spectral shifts.
:::

## Where this leads

Compare the fully resolved case in [[stars/binaries]] with a mass that remains uncertain because of inclination.

:::summary
- A companion forces the star to circle the barycentre.
- A velocity curve measures only the line-of-sight projection.
- Under the small-companion approximation the amplitude constrains $M_p\sin i$.
:::

## Exercises

:::exercise {level=1 check="15"}
A sinusoid ranges from 10 to 40 m/s. Give its semi-amplitude in m/s.
:::solution
Half of the 30 m/s interval is 15 m/s.
:::
:::

:::exercise {level=1 check="25"}
For those same extrema of 10 and 40 m/s, give the midpoint in m/s.
:::solution
The average is $(10+40)/2=25$ m/s.
:::
:::

:::exercise {level=1}
At which inclination is a circular radial velocity signal strongest?
:::solution
Edge-on, or 90°, because the sine reaches one.
:::
:::

:::exercise {level=2 check="2"}
A measured minimum mass is one Jupiter mass and the inclination is 30°. Find the actual mass in Jupiter masses using the small-planet approximation.
:::solution
Divide the minimum mass by $\sin30^\circ=0.5$ to obtain 2.
:::
:::

:::exercise {level=2}
If a period grows by a factor of 27 at fixed masses and tilt, how does $K$ change?
:::solution
The inverse cube root gives a factor of one third.
:::
:::

:::exercise {level=2}
Why does a transit help with radial velocity masses?
:::solution
A transit constrains inclination through the projected path. In a well-separated system it usually requires a nearly edge-on view, keeping $\sin i$ close to one.
:::
:::

:::exercise {level=3}
For two circular systems with the same small planet, period and tilt, compare amplitudes if the second star has eight times the first star’s mass.
:::hint
Retain the stellar mass in the general relation.
:::
:::solution
Neglecting the planet mass in the sum gives a factor $8^{-2/3}=1/4$. The heavier star shows one quarter the amplitude.
:::
:::

:::exercise {level=3}
Could a velocity measurement alone exclude all massive companions if it found no periodic signal?
:::hint
Separate detectability from the underlying orbit.
:::
:::solution
No. A face-on system can have vanishing radial motion at any mass. Limited duration and instrumental noise also conceal some periods and amplitudes.
:::
:::

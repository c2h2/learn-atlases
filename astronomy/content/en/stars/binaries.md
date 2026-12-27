A pair of stars circles a point in empty space. The fainter star makes a much wider loop. Without assuming any relation between mass and brightness, can we tell which star is heavier and by how much?

## One clock, two orbits

:::definition Barycentre
The **barycentre** is the mass-weighted mean position. At any instant two stars lie on opposite sides of it with distances $r_A$ and $r_B$ satisfying $M_A r_A=M_B r_B$. We work in a frame moving with this centre.
:::

:::definition Mass ratio
Define the **mass ratio** as $q=M_B/M_A$. The two barycentric semimajor axes $a_A,a_B$ obey $q=a_A/a_B$ because both orbits are scaled copies of the same relative orbit, with opposite directions.
:::

:::theorem Dynamical masses
Let $a=a_A+a_B$ in astronomical units and $P$ in years. To the accuracy of these units, $M_A=a^3/[P^2(1+q)]$ in solar masses, and $M_B=qM_A$.
:::

:::proof
Apply [[planets/kepler]] to the separation of the two stars. It supplies the sum $M_A+M_B=a^3/P^2$. Put $qM_A$ in place of $M_B$ and factor out $M_A$. The period determines a total only after the physical size of the relative orbit is known.
:::

:::example The shorter lever
Orbit A has radius 1 au and orbit B has radius 3 au. Compare the masses.
:::solution
The ratio $q=1/3$ means B has one third the mass of A. The star making the narrower loop is the heavier one.
:::
:::

:::widget binaries
title: Two stars around a barycentre
axis: 4
period: 4
ratio: 0.5
phase: 35
caption: Rotate the face-on pair through all phases. Vary the mass ratio with period and separation fixed. The two radii change but their sum stays fixed, and the cross follows neither star.
:::

:::example A complete solution
For $a=4$ au, $P=4$ years and $q=0.5$, find both masses.
:::solution
The total is $64/16=4$ solar masses. Divide by 1.5 to get $M_A=2.667$ and multiply by 0.5 to get $M_B=1.333$. Their sum verifies the period constraint.
:::
:::

## Turning angles into distances

A telescope usually gives an angular orbit. By the definition of a parsec, one astronomical unit subtends approximately one arcsecond at one parsec. Thus a fitted angular semimajor axis in arcseconds multiplied by distance in parsecs gives a physical semimajor axis in astronomical units.

:::example A nearby pair
A deprojected relative orbit has angular semimajor axis 0.2 arcseconds, distance 25 pc and period five years. Determine the total mass.
:::solution
The physical axis is $0.2\times25=5$ au. The mass is $125/25=5$ solar masses. The angular orbit alone could not fix that number.
:::
:::

:::example Velocities without an image
Both sets of spectral lines are visible. Their velocity semi-amplitudes are 20 and 50 km/s for A and B. What is $q$?
:::solution
The stars share the same period and projection factor. The amplitude ratio equals the ratio of orbital radii, so $q=20/50=0.4$. Determining the true masses still requires an absolute scale and the appropriate orbital geometry.
:::
:::

:::warning The photocentre can move differently
An unresolved image tracks a brightness-weighted position. If both stars have equal brightness but unequal masses, the photocentre lies halfway between them while the barycentre lies closer to the heavier star. Confusing the two changes the inferred orbit.
:::

:::quiz
Which separation belongs in the two-body period relation?
- [x] The semimajor axis of the relative orbit
- [ ] The larger star’s physical radius
- [ ] The orbital radius of the brighter component alone
:::solution
The separation vector joins both centres, so its semimajor axis includes both barycentric orbits.
:::
:::

:::history The companion of Sirius (1862)
Clark saw the faint companion Sirius B, whose existence had been inferred from the motion of the brighter star. Dynamics supplied a clue to an object difficult to see beside its bright partner.
:::

## Where this leads

Compare measured masses with predicted stellar lifetimes in [[stars/lifetimes]].

:::summary
- The more massive star has the smaller orbit.
- Orbital sizes around the barycentre add to the relative semimajor axis.
- An angular orbit needs a distance scale.
:::

## Exercises

:::exercise {level=1 check="3"}
Circular orbits have radii 1 and 2 au about the barycentre. Give the separation in au.
:::solution
The stars are opposite, so the sum is 3 au.
:::
:::

:::exercise {level=1 check="1"}
The orbital radii are equal. Find $q$.
:::solution
The radii have ratio one and the masses must be equal.
:::
:::

:::exercise {level=1}
Which star is more massive if $K_A>K_B$ in a double-lined binary?
:::solution
B has the smaller speed amplitude and is therefore more massive.
:::
:::

:::exercise {level=2 check="6"}
A binary has angular semimajor axis 0.3 arcseconds and distance 20 pc. Find its deprojected physical axis in au assuming face-on viewing.
:::solution
Multiply $0.3\times20=6$ au.
:::
:::

:::exercise {level=2}
A system has total mass 6 solar masses and $q=2$. Find both masses.
:::solution
A has $6/3=2$ and B has 4 solar masses.
:::
:::

:::exercise {level=2}
A relative orbit spans 9 au in semimajor axis and has period 9 years. Find total mass.
:::solution
The mass is $9^3/9^2=9$ solar masses.
:::
:::

:::exercise {level=3}
For an equal-mass circular binary an observer puts one star’s orbital radius into the total-mass equation. What is the resulting mass error?
:::hint
Check the power of the separation.
:::
:::solution
The adopted axis is half the required one, giving $(1/2)^3=1/8$ of the correct total mass.
:::
:::

:::exercise {level=3}
A resolved binary has equal fluxes. A is twice as massive as B. Where is the photocentre relative to the barycentre in units of separation?
:::hint
Compute the two weighted means separately.
:::
:::solution
Measure from A towards B. The barycentre is at one third and the photocentre at one half. The latter lies one sixth of the separation towards B from the barycentre.
:::
:::

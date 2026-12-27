A distant quasar appears twice on opposite sides of a foreground galaxy. The two images vary in a similar way after a delay. Could one source send light to the same observer along two paths? A simple gravitational lens explains both the repeated pattern and the image positions.

## Unseen source and observed images

:::definition Thin lens
A **thin gravitational lens** treats deflection as occurring in a narrow region along the line of sight. The lens plane is transverse to the line joining observer and lens centre. The ray is approximated by two straight segments meeting there.
:::

:::definition Einstein radius
For an axially symmetric aligned lens and a point source, the **Einstein radius** $\theta_E$ is the angular radius of the image ring. Use signed angles $\beta$ for the source without deflection and $\theta$ for an image, both measured from the lens centre.
:::

Write $D_l,D_s,D_{ls}$ for angular-diameter distances from observer to lens, observer to source and lens to source respectively. In cosmology these distances do not generally obey the simple subtraction rule of a flat drawing.

:::theorem Point-mass lens equation
For small angles and weak deflection by an isolated point mass, $\beta=\theta-\theta_E^2/\theta$, with $\theta_E^2=(4GM/c^2)D_{ls}/(D_lD_s)$. The second equation gives angles in radians.
:::

:::proof
The weak-field relativistic deflection has magnitude $4GM/(c^2 b)$ at impact distance $b$. Use the signed transverse displacement $D_l\theta$ in the one-dimensional equation. Project the deflection to the source with factor $D_{ls}/D_s$ and subtract from the image angle. At alignment $\beta=0$, which fixes the ring radius.
:::

:::example Two roots
For a nonzero source offset, solve for the two image positions.
:::solution
Multiplying by $\theta$ gives a quadratic. Its roots are $\theta_\pm=(\beta\pm\sqrt{\beta^2+4\theta_E^2})/2$. Their product is negative, putting the images on opposite sides.
:::
:::

:::widget lensing
title: A point-mass lens
mass: 1
offset: 0.4
caption: Set the offset to zero, then move the source across the lens. At alignment the two roots sweep out a full ring by rotational symmetry. The markers indicate positions only, with arbitrary symbol sizes.
:::

:::example A galaxy-scale mass
For $10^{11}$ solar masses and $D_{ls}/(D_lD_s)=0.5$ per Gpc, estimate $\theta_E$.
:::solution
Use $4GM_\odot/c^2=5906$ m and one Gpc equal to $3.086\times10^{25}$ m. The squared angle is roughly $9.57\times10^{-12}$. Its square root is $3.09\times10^{-6}$ radians, or 0.638 arcseconds.
:::
:::

## Reading the lens backwards

:::example Recovering the source
Two images lie at +1.2 and −0.3 arcseconds. Infer the source and ring scale.
:::solution
The sum of roots gives $\beta=0.9$ arcseconds. The negative product gives $\theta_E^2=0.36$ square arcseconds, hence $\theta_E=0.6$ arcseconds.
:::
:::

:::example Weighing a larger lens
For the same distances, a second lens gives twice the Einstein radius. Compare masses.
:::solution
The squared angular radius is proportional to mass, so doubling the ring radius requires four times the mass.
:::
:::

:::warning A projected mass
In an axially symmetric extended lens the mass in the ring relation is the projected mass inside a cylinder. It differs from the spherical mass in [[galaxies/rotation]]. Additional matter along the sightline and nonspherical structure can also change the images.
:::

:::quiz
What happens when the source is perfectly aligned with a point lens?
- [x] A ring forms.
- [ ] The lens has zero mass.
- [ ] Only a central image remains.
:::solution
The lens equation fixes a radius but selects no preferred direction around the axis.
:::
:::

:::history Two images of one quasar (1979)
The double quasar Q0957+561 was identified as two gravitationally lensed images of one background source. Time delays can arise from both the paths’ geometry and their passage through gravitational potentials.
:::

## Where this leads

Use [[expansion/lookback]] to examine which cosmological distances enter the lens calculation.

:::summary
- A lens changes apparent source directions.
- The point-lens roots have opposite signs.
- At fixed distances the ring radius grows with the square root of mass.
:::

## Exercises

:::exercise {level=1 check="2"}
Lens mass grows fourfold at fixed distances. Give the ring-radius factor.
:::solution
The square root of four gives 2.
:::
:::

:::exercise {level=1 check="0"}
Find the source offset in arcseconds for an exact Einstein ring.
:::solution
Alignment means zero offset.
:::
:::

:::exercise {level=1}
Why can there be two images of a single variable source?
:::solution
Deflection allows two propagation paths with different arrival directions.
:::
:::

:::exercise {level=2 check="3"}
Image positions are +4 and −1 arcseconds. Give the source offset in arcseconds.
:::solution
Add the roots to obtain 3 arcseconds.
:::
:::

:::exercise {level=2}
For the same pair at +4 and −1 arcseconds, find the Einstein radius.
:::solution
The negative product is 4 square arcseconds, so the radius is 2 arcseconds.
:::
:::

:::exercise {level=2}
The distance factor halves for a fixed angular ring. What happens to inferred mass?
:::solution
The product of mass and distance factor must stay fixed, so mass doubles.
:::
:::

:::exercise {level=3}
Express the image separation in terms of source offset and Einstein radius. What is the minimum limiting separation as the offset approaches zero?
:::hint
Use opposite points of the aligned ring as the limit.
:::
:::solution
Subtracting the roots leaves $\sqrt{\beta^2+4\theta_E^2}$. The limiting value is the ring diameter $2\theta_E$.
:::
:::

:::exercise {level=3}
A measured ring radius is 5% too small. Assume the distances are exact. Find the mass bias.
:::hint
Use the square of the angular measurement.
:::
:::solution
The inferred mass is multiplied by $0.95^2=0.9025$. It is 9.75% too small.
:::
:::

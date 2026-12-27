Imagine a star shrinks while keeping its mass fixed. Far away, a planet in a circular orbit sees essentially the same gravitational field if spherical symmetry is preserved. A clock on the contracting surface, once it comes to rest, tells a different story. Its signals arrive farther apart at a distant observatory.

## Compare two lengths

:::definition Schwarzschild radius
The **Schwarzschild radius** of a mass $M$ is $r_s=2GM/c^2$, about 2.953 km per solar mass. In a Schwarzschild black hole it gives the areal radius of the horizon. An ordinary star can have a radius far outside this scale.
:::

:::definition Compactness convention
Use the dimensionless **compactness** $u=r_s/R$ for an emitter at areal radius $R$, meaning the surrounding sphere has area $4\pi R^2$. Some texts use $GM/(Rc^2)$ instead, which is half our $u$.
:::

:::theorem Gravitational surface redshift
For a stationary emitter outside a spherical, nonrotating, uncharged body and a stationary receiver far away, $1+z=\lambda_\infty/\lambda_{\rm em}=1/\sqrt{1-u}$. Require $R>r_s$ and vacuum outside the emitting surface.
:::

:::proof
Use the Schwarzschild clock relation $d\tau=\sqrt{1-u}\,dt$ for a stationary surface clock. Here $dt$ measures time at infinity. Two successive crests emitted one local period apart arrive separated by the corresponding longer coordinate interval because the exterior is stationary. The ratio of periods is also the ratio of wavelengths.
:::

:::example A neutron-star scale
For a mass of 1.4 solar masses and radius 12 km, find $u$ and $z$.
:::solution
The Schwarzschild radius is $2.953\times1.4=4.134$ km. The ratio is 0.3445 and the redshift is $1/\sqrt{0.6555}-1\approx0.235$.
:::
:::

:::widget compactness
title: Compactness and redshift
mass: 1.4
radius: 12
caption: Change mass until the orange circle reaches the blue one. Why does the surface-redshift readout stop? The circles compare lengths and do not depict the optical appearance of a black hole.
:::

:::example The received line
A surface line has a local wavelength of 1 nm. Where does the preceding idealised star place it at infinity?
:::solution
Multiply by $1+z=1.235$. The line arrives at 1.235 nm even without a radial recession velocity.
:::
:::

## What is measured by a single line?

:::example An inverse measurement
Suppose a securely identified line gives a purely gravitational redshift of 0.25. Find the compactness.
:::solution
Invert and square the wavelength ratio. Then $1-u=1/1.25^2=0.64$, so $u=0.36$. This measures mass divided by radius, leaving each separately uncertain.
:::
:::

:::example The weak-field case
Estimate $z$ for a one-solar-mass object of radius 10000 km.
:::solution
The ratio is $2.953\times10^{-4}$. Expanding $(1-u)^{-1/2}$ to first order gives $z\simeq u/2$, here about $1.48\times10^{-4}$.
:::
:::

:::warning A formula cannot hold up a star
The calculator checks the clock relation for a mathematical exterior. A trial surface outside $r_s$ need not be supported by any realistic material. At or inside the horizon of a Schwarzschild black hole no stationary material clock can follow the assumed worldline.
:::

:::quiz
Both mass and radius double. What happens to the ideal surface redshift?
- [ ] It doubles.
- [ ] It halves.
- [x] It stays the same.
:::solution
The ratio $r_s/R$ stays fixed even though both lengths grow.
:::
:::

:::history A shadow in M87 (2019)
The Event Horizon Telescope collaboration released an image of bright emission surrounding the shadow of the central black hole in M87. Light bending and the emitting plasma shape the observed image. The apparent dark region is not a direct measurement of $r_s$.
:::

## Where this leads

A different clock comes from rotation in [[remnants/pulsars]].

:::summary
- The Schwarzschild radius scales with mass.
- Surface redshift measures compactness under specified conditions.
- The static clock model requires an exterior observer.
:::

## Exercises

:::exercise {level=1 check="5.906"}
Use 2.953 km per solar mass. Find the Schwarzschild radius in km for two solar masses.
:::solution
Double 2.953 to obtain 5.906 km.
:::
:::

:::exercise {level=1 check="0.25"}
Find $u$ for $r_s=3$ km and $R=12$ km.
:::solution
The ratio is $3/12=0.25$.
:::
:::

:::exercise {level=1}
Which change increases surface redshift at fixed mass?
:::solution
A smaller exterior emission radius increases $u$, lengthening the observed period.
:::
:::

:::exercise {level=2 check="1"}
What redshift follows mathematically for $u=0.75$?
:::solution
The wavelength factor is $1/\sqrt{0.25}=2$. Subtract one to obtain $z=1$.
:::
:::

:::exercise {level=2}
A line moves from 4 nm to 5 nm by gravity alone. Find $z$.
:::solution
The ratio is 1.25, so $z=0.25$.
:::
:::

:::exercise {level=2}
A text defines compactness as $GM/(Rc^2)=0.17$. Convert to the present convention.
:::solution
Our numerator is twice as large, so $u=0.34$.
:::
:::

:::exercise {level=3}
A mass of 1.5 solar masses is known independently and $z=0.2$ is gravitational. Infer the emission radius.
:::hint
Invert the redshift relation before inserting mass.
:::
:::solution
First $u=1-1/1.2^2\approx0.3056$. Then $R=2.953\times1.5/u\approx14.5$ km.
:::
:::

:::exercise {level=3}
A compact star also recedes. Why is using the entire observed redshift for compactness likely to overestimate $u$?
:::hint
Think of successive wavelength multipliers.
:::
:::solution
Recession adds a wavelength stretch. The inferred gravitational factor becomes too large. Since $u=1-(1+z)^{-2}$ increases with redshift, the inferred compactness is biased high.
:::
:::

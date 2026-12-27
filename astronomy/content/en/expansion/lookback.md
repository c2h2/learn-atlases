A galaxy at redshift two sends us a view of its past. In the experiment below, its light has travelled for about 10.24 billion years. Its current comoving distance corresponds to about 16.9 billion light-years. Neither number alone tells you how large its image should look. Three different questions have produced three different measures.

## A clock and two rulers

:::definition Lookback time
The **lookback time** $t_L$ is the difference between cosmic times at reception and emission. Multiplying it by the speed of light expresses that interval as a length. Clocks using cosmic time measure this interval. No clock can travel along the photon’s path.
:::

:::definition Comoving and angular-diameter distance
In a flat universe with today’s scale factor set to one, the **comoving distance** $D_C$ is the separation today of comoving endpoints. The **angular-diameter distance** $D_A$ is defined by a small observed angle $\theta=\ell/D_A$ for a transverse physical size $\ell$ at emission.
:::

The experiment adopts a spatially flat universe with pressureless matter and a cosmological constant. It uses $H_0=70$ km/s/Mpc and varies the matter density parameter $\Omega_m$. Radiation is omitted over the plotted redshifts. The expansion model is

$$
H(z)=H_0\sqrt{\Omega_m(1+z)^3+1-\Omega_m}.
$$

:::theorem Two integrals
The elapsed time is $t_L=\int_0^z du/[(1+u)H(u)]$. In the same model $D_C=c\int_0^z du/H(u)$ and $D_A=D_C/(1+z)$.
:::

:::proof
Differentiate $1+z=1/a$ to obtain $dz/dt=-(1+z)H(z)$. Integrating backwards gives the positive time interval. A light ray covers comoving distance $c\,dt/a$ in each interval, cancelling the extra denominator. Multiply the comoving transverse length by the emission scale factor to recover physical length in the flat model.
:::

:::example The nearby limit
Estimate $D_C$ at $z=0.01$ using constant $H_0$.
:::solution
The quotient $c/H_0$ is about 4283 Mpc. Multiplying by 0.01 gives 42.8 Mpc. The factor $1+z$ is close enough to one that the other lengths are similar.
:::
:::

:::widget lookback
title: Cosmic time and distance
redshift: 2
matter: 0.3
caption: Set the matter parameter to 0.3. Increase redshift from zero to six, noting where the green curve stops rising. Compare the time readout in Gyr to the purple curve in Gpc.
:::

:::example A resolved galaxy
At $z=2$ the model gives $D_C=5.18$ Gpc. Find the angular size of a 10 kpc feature.
:::solution
Divide by three for $D_A=1.727$ Gpc, or 1727000 kpc. The angle is about $5.79\times10^{-6}$ radians. Multiply by 206265 to obtain 1.19 arcseconds.
:::
:::

## A turnover in apparent size

:::example The green curve
Why can a fixed physical ruler eventually look larger as redshift increases?
:::solution
The numerator $D_C$ keeps increasing, but at high redshift it gains distance more slowly because $H(z)$ is larger. The denominator $1+z$ keeps growing. Once the ratio declines, the same physical length subtends a larger angle.
:::
:::

:::example Comparing time with length
The purple curve gives $ct_L=3.14$ Gpc. Convert to billions of years.
:::solution
One parsec is about 3.262 light-years. Thus $3.14\times3.262\approx10.24$ billion years have elapsed.
:::
:::

:::warning A flux requires another distance
In a transparent expanding universe the luminosity distance is $D_L=(1+z)^2D_A$. Each photon loses energy and arrivals are spread out in time. The low-redshift approximation $cz/H_0$ cannot replace all these distances at large redshift.
:::

:::quiz
Which distance converts a small observed angle into the physical width at emission?
- [ ] Luminosity distance
- [ ] Light travel time multiplied by $c$
- [x] Angular-diameter distance
:::solution
The small-angle definition is $\ell=\theta D_A$.
:::
:::

:::history Evidence for accelerating expansion (1998)
Observations of distant Type Ia supernovae began to show that the expansion of the universe had accelerated. The predicted flux at a fixed redshift depends on the whole intervening expansion history.
:::

## Where this leads

Extend the scale-factor reasoning to photons in [[cosmos/thermal]].

:::summary
- Integrate the expansion history for lookback time.
- Comoving distance weights early intervals by $1/a$.
- Use the physical ruler at emission with $D_A$.
:::

## Exercises

:::exercise {level=1 check="2"}
For $D_C=6$ Gpc at $z=2$ in a flat model, give $D_A$ in Gpc.
:::solution
Divide by three to get 2 Gpc.
:::
:::

:::exercise {level=1 check="4"}
If $D_A=1$ Gpc at $z=1$, give $D_L$ in Gpc.
:::solution
Multiply by $(1+1)^2=4$ to get 4 Gpc.
:::
:::

:::exercise {level=1}
At zero redshift in the homogeneous model, which of the three plotted lengths is finite and positive?
:::solution
None. Both integration intervals vanish, and all three lengths are zero.
:::
:::

:::exercise {level=2 check="10"}
A transverse angle is $10^{-5}$ radians at $D_A=10^6$ kpc. Give the width in kpc.
:::solution
Multiplication gives 10 kpc.
:::
:::

:::exercise {level=2}
With $\Omega_m=1$ find $H(z)/H_0$ at $z=3$.
:::solution
The model gives $4^{3/2}=8$.
:::
:::

:::exercise {level=2}
At a fixed positive redshift, why is $D_C$ larger than $ct_L$ in this model?
:::solution
The integrand for $ct_L$ contains the additional divisor $1+u$, greater than one over the positive interval.
:::
:::

:::exercise {level=3}
For a flat matter-only universe derive $D_C$ from $H(z)=H_0(1+z)^{3/2}$.
:::hint
Use a power-law antiderivative.
:::
:::solution
Integrate $(1+u)^{-3/2}$ between zero and $z$. This yields $D_C=(2c/H_0)[1-(1+z)^{-1/2}]$.
:::
:::

:::exercise {level=3}
Show that a maximum of $D_A=D_C/(1+z)$ occurs where $D_C=(1+z)c/H(z)$ if an interior maximum exists.
:::hint
Differentiate the integral at its upper limit.
:::
:::solution
Set the derivative of the quotient to zero. Its numerator becomes $(1+z)D_C'-D_C$. Since $D_C'=c/H(z)$ the condition follows.
:::
:::

An angle measured to many decimal places can leave a distance uncertain. To find the distance across a bay from the apparent size of a lighthouse, you need its height. The microwave sky presents a similar problem. We have an angular pattern, and its physical calibration depends on what happened long before light could travel freely.

## The distance a pressure wave can travel

Early in cosmic history, photons scattered frequently from electrons. Electric forces kept electrons and nuclei moving together. The combined fluid could support pressure waves. As gravity drew material into a dense region, radiation pressure resisted the compression. Different wavelengths of this oscillation had reached different phases by the time most photons last scattered.

:::definition Sound horizon
The **comoving sound horizon** $r_s$ at last scattering is the comoving distance that sound could have travelled by that time. With cosmic time $t$, scale factor $a$ and sound speed $c_s$, its idealised expression is $r_s=\int_0^{t_*} c_s(t)\,dt/a(t)$. The star marks last scattering.
:::

:::example A short interval
During a short interval a disturbance travels 0.002 Mpc physically while $a\simeq0.001$. What does this contribute to the sound horizon?
:::solution
Divide by the scale factor at the time of propagation. The contribution is about 2 comoving Mpc. Every interval in the integral needs its own conversion.
:::
:::

## Keeping the two lengths consistent

:::definition Transverse comoving distance
The **transverse comoving distance** $D_M$ converts a small angle on the sky into a transverse comoving separation at the source. It equals $(1+z_*)D_A$, where $D_A$ is the angular-diameter distance to last scattering. In a flat cosmology it also equals the radial comoving distance.
:::

:::theorem Acoustic angular scale
The sound horizon subtends $\theta_s=r_s/D_M$ radians. Its associated acoustic scale in angular multipoles is conventionally defined as $\ell_A=\pi/\theta_s$.
:::

:::proof
At emission the physical ruler is $r_s/(1+z_*)$. Divide this by $D_A=D_M/(1+z_*)$ to obtain its small angle. The two redshift factors cancel. Expressing the angle as a fraction of a half-turn gives the inverse multipole convention.
:::

:::example Projecting an illustrative ruler
Project 144 Mpc across a transverse comoving distance of 13900 Mpc.
:::solution
Division gives $\theta_s\simeq0.01036$ radians. Multiplication by $180/\pi$ gives about 0.594 degrees. The frequently quoted quantity $100\theta_s$ is approximately 1.036.
:::
:::

:::widget acoustic
title: The acoustic angular scale
ruler: 144
distance: 13900
caption: Follow the dashed reference sightlines. Change the ruler to 120 Mpc and look for a distance that brings the angle close to its initial value. The drawing magnifies transverse lengths for clarity. Read the angle from the calculation.
:::

:::example A family of solutions
What is the target distance for a 120 Mpc ruler?
:::solution
Multiply 13900 by $120/144$ to find 11583.3 Mpc. The nearest slider value is 11600 Mpc. For any chosen length, multiplying the distance by the same factor preserves the angle.
:::
:::

## Reading an angular spectrum

A multipole $\ell$ indexes patterns on the sphere. High multipoles describe finer structure. Averaging the squared strengths of patterns at a common multipole gives an angular power spectrum. Its sequence of peaks carries information about the phase, amplitude and spacing of the oscillations.

:::example The spacing scale
Compute $\ell_A$ for the original ruler and distance.
:::solution
The quotient $\pi(13900)/144$ is approximately 303. This gives a characteristic spacing scale for acoustic features in multipole space.
:::
:::

:::warning Locating a particular peak
Equating the first temperature peak with $\ell_A$ would ignore phase shifts and projection effects. Predicting individual peaks requires modelling the coupled perturbations. The two sliders vary independently here. In a full cosmological fit the same parameters may affect both the ruler and its distance.
:::

:::quiz
Keep $r_s$ fixed and increase $D_M$. Which readout increases?
- [ ] The angle in degrees
- [ ] $100\theta_s$
- [x] $\ell_A$
:::solution
The angle decreases and its reciprocal grows.
:::
:::

:::history Planck maps the sky (2013)
ESA released Planck’s first all-sky map of the cosmic microwave background, resolving detail across many angular scales. Comparing many peaks gives information beyond this single ratio of lengths.
:::

## Where this leads

Revisit [[expansion/lookback]] to recover the distance factors, or compare geometric calibration with the much closer baseline in [[distances/parallax]].

:::summary
- Sound travels a finite distance before last scattering.
- Match a comoving ruler with a transverse comoving distance.
- One measured angle constrains a ratio of two lengths.
:::

## Exercises

:::exercise {level=1 check="0.01"}
A comoving ruler is 150 Mpc at $D_M=15000$ Mpc. Give the angle in radians.
:::solution
The ratio equals 0.01 radians.
:::
:::

:::exercise {level=1 check="1.05"}
If $\theta_s=0.0105$ radians, give $100\theta_s$.
:::solution
Shift the decimal point two places to get 1.05.
:::
:::

:::exercise {level=1 check="0.15"}
For $1+z_*=1000$, convert a 150 Mpc comoving ruler to its physical length in Mpc at emission.
:::solution
Divide by 1000 to get 0.15 Mpc.
:::
:::

:::exercise {level=2}
Find $\ell_A$ for an angular scale of exactly 0.6 degrees.
:::solution
A half-turn is 180 degrees, so $\ell_A=180/0.6=300$.
:::
:::

:::exercise {level=2}
How does the inferred distance change if the calibrated ruler shrinks by 4% while its angle stays fixed?
:::solution
The distance shrinks by 4% too, since $D_M=r_s/\theta_s$.
:::
:::

:::exercise {level=2}
A 0.1 Mpc physical ruler at $z=999$ subtends 0.01 radians. Find $D_A$ and $D_M$.
:::solution
The physical ratio gives $D_A=10$ Mpc. Multiplication by 1000 gives $D_M=10000$ Mpc.
:::
:::

:::exercise {level=3}
Derive the approximate fractional change in angle when the ruler grows by 2% and distance by 5%. Check the exact ratio.
:::hint
Start with $\ln\theta=\ln r_s-\ln D_M$.
:::
:::solution
Logarithmic differentiation gives $\Delta\theta/\theta\simeq0.02-0.05=-0.03$. The actual ratio $1.02/1.05$ gives a decrease of about 2.86%.
:::
:::

:::exercise {level=3}
A toy universe has $a(t)=(t/t_0)^{1/2}$ and constant sound speed $c_s$. Compute its comoving sound horizon at time $t_*$.
:::hint
Use $dr_s=c_s\,dt/a(t)$.
:::
:::solution
Integrate $c_s\sqrt{t_0}\,t^{-1/2}$ from zero to $t_*$. The finite result is $2c_s\sqrt{t_0t_*}$.
:::
:::

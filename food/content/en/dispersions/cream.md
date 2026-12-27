Yesterday's dressing has a pale band near the top. A gentle turn of the jar makes the band disappear. Did oil drops join into bigger drops, or did a crowd of small ones simply move upwards? Those explanations have different consequences for keeping a dressing uniform.

## Motion or merging {#section-1}

::: definition Creaming {#cream-1}
**Creaming** is the concentration of dispersed drops towards the top because they are less dense than the continuous liquid. A drop can rise while keeping its size. Denser particles can move down instead, producing sedimentation.
:::

::: definition Coalescence {#cream-2}
**Coalescence** occurs when the film separating adjacent drops fails and they merge. The combined oil occupies fewer drops with less total surface. A concentration gradient alone gives no direct evidence that such merging has occurred.
:::

::: example A clue from a microscope {#ex-cream-1}
A sample from the top contains more drops per unit volume than a sample from the bottom. Both show similar size distributions. What does that support?
::: solution
It is consistent with creaming. Compare both with an earlier sample to check for a change in sizes over time. A top-to-bottom comparison alone cannot rule out earlier merging across the jar.
:::
:::

## Predict a rise speed {#section-2}

::: theorem Stokes estimate {#cream-3}
Treat an isolated spherical drop as a rigid sphere in a still, viscous liquid. For slow motion with negligible inertia, its steady rise speed $v$ depends on the density difference $\Delta\rho$, gravitational acceleration $g$, radius $r$ and dynamic viscosity $\mu$.
:::

$$
v=\frac{2\Delta\rho\,g r^2}{9\mu}.
$$

::: proof
The net upward force is the displaced volume times the density difference and gravity, $4\pi r^3\Delta\rho g/3$. Stokes drag is $6\pi\mu rv$. Equal forces at steady speed leave two powers of radius after division.
:::

::: example Units in the jar {#ex-cream-2}
Take $\Delta\rho=100$ kg per cubic metre, $g=9.81$ metres per second squared, $r=10$ micrometres and $\mu=5$ millipascal seconds. Find millimetres per minute.
::: solution
Use $r=10^{-5}$ m and $\mu=0.005$ Pa s. Substitution gives $4.36\times10^{-6}$ m/s. Multiply by 1,000 for millimetres and by 60 for a minute to obtain 0.2616 mm/min.
:::
:::

::: widget cream
radius: 10
visc: 5
time: 20
caption: The two dashed lines are 50 mm apart. At 20 minutes compare the selected drop on the left with a half-radius drop on the right. Save this pair and double the viscosity. Read the times even if neither drop reaches the top during the display.
:::

::: example Two distances {#ex-cream-3}
Where are the drops after 20 minutes with the original settings?
::: solution
The larger rises $20\times0.2616=5.232$ mm. The smaller rises one quarter as fast and goes 1.308 mm. Both have most of their 50 mm journey ahead.
:::
:::

::: quiz
Which change has the greater effect on the predicted time to the top?

- [ ] Doubling viscosity
- [x] Halving radius
- [ ] They have the same effect
::: solution
Doubling viscosity doubles the time. Halving radius multiplies the time by four.
:::
:::

## Use the estimate with restraint {#section-3}

::: example A faster trial {#ex-cream-4}
Set radius to 20 micrometres and viscosity to 1 millipascal second. How far can the marker go in 15 minutes?
::: solution
The speed grows by $2^2\times5=20$ times, reaching 5.232 mm/min. Unrestricted travel would be 78.48 mm. The marked upper level is reached after about 9.56 minutes and the drawing stops there.
:::
:::

::: warning
Drops in a concentrated dressing interact. Liquid may circulate inside a drop and the surrounding sauce may resist flow differently when stirred. This estimate compares mechanisms and cannot establish a product's shelf life.
:::

::: history Slow flow around a sphere (1851)
George Stokes obtained a drag law for a sphere in slow viscous flow. Balancing that drag against buoyancy and weight predicts the rise speed of an idealised drop.
:::

::: summary
- A rising drop can keep its size.
- Merging changes droplet size.
- Use compatible SI units in Stokes' law.
- Rise speed scales with radius squared and inversely with viscosity.
- Time to a fixed level varies inversely with speed.
:::

## Exercises {#exercises}

::: exercise {#try-cream-1 level=1 check="4"}
Double the radius. By what factor does speed change?
::: solution
The square of the radius grows by four.
:::
:::

::: exercise {#try-cream-2 level=1 check="10"}
A drop rises at 0.5 mm/min for 20 minutes. Find millimetres travelled.
::: solution
Multiply $0.5\times20=10$ mm.
:::
:::

::: exercise {#try-cream-3 level=1 check="100"}
At 0.5 mm/min how many minutes does 50 mm take?
::: solution
Divide $50/0.5=100$ minutes.
:::
:::

::: exercise {#try-cream-4 level=2 check="0.005"}
Convert 5 millipascal seconds to pascal seconds.
::: solution
Divide by 1,000 to obtain 0.005 Pa s.
:::
:::

::: exercise {#try-cream-5 level=2 check="0.0654"}
Halve the radius of a drop moving at 0.2616 mm/min. Give its new speed in mm/min.
::: solution
Divide by four to obtain 0.0654 mm/min.
:::
:::

::: exercise {#try-cream-6 level=2 check="2"}
Radius and viscosity both double. Find the speed factor.
::: solution
The radius contributes four and viscosity divides by two. The result is two.
:::
:::

::: exercise {#try-cream-7 level=3}
What viscosity change would offset tripling the radius?
::: hint
Keep $r^2/\mu$ fixed.
:::
::: solution
Nine times the original viscosity balances the ninefold increase in squared radius. In the model the speed is then unchanged.
:::
:::

::: exercise {#try-cream-8 level=3}
The top has many large drops. Does this prove that the top layer caused merging?
::: hint
Consider a jar containing large and small drops at the start.
:::
::: solution
Large drops can reach the top first solely because they rise faster. Track the whole size distribution from the start or follow individual drops to separate sorting from merging.
:::
:::

A tube leaves a tank, climbs over the rim and delivers a stream into the air below the water level. The first part of the journey is uphill. To see how gravity can keep that stream going, choose two points for an energy comparison. Then choose a third point to find where pressure becomes unusually low.

## Measure two heights from the water surface

:::definition A filled siphon {#def-siphon}
A **siphon** carries liquid from a reservoir through a raised section of tube to a lower destination. Our model starts with a continuous column of water and a submerged inlet. The reservoir is open to the atmosphere and much wider than the tube. The outlet discharges into air.
:::

:::definition Driving head and crest height {#def-head}
Take the free surface as zero height. The outlet lies a distance $h$ below that surface. This drop is the **driving head**. The crest lies a distance $a$ above the surface. These two measurements play different roles. The vertical separation from crest to outlet is $a+h$.
:::

Take a small volume of water through the entire route. Water rises towards the crest where the pressure is lower, then descends through a larger height to reach the outlet. The reservoir loses gravitational potential energy as water leaves at the lower elevation. The pressure forces along the continuous column let the two parts of the motion occur together.

:::widget siphon
title: Why can water flow over a rim?
drop: 0.8
crest: 0.6
caption: Choose Compare at the initial settings and press Play. Raise the crest from 0.6 to 1.2 m while holding the outlet drop at 0.8 m. Read the speed and pressure deficit separately. Next bring the outlet up to the water surface. Which reading reaches zero?
:::

## Compare the surface and outlet

:::theorem Ideal exit speed {#the-speed}
For steady incompressible flow with negligible losses from a very large open reservoir, the ideal outlet speed into air is $v=\sqrt{2gh}$, where $g=9.81$ metres per second squared.
:::

:::proof
Bernoulli’s equation balances pressure, kinetic and gravitational terms along a streamline. Both surface and outlet are at atmospheric pressure. Surface speed is negligible. The gravitational energy decrease per unit mass is $gh$ and the kinetic energy increase is $v^2/2$. Equate them and take the positive square root.
:::

:::example Find the speed
The outlet is 0.80 m below the water. What is the ideal speed?
:::solution
The available energy is $9.81\times0.80=7.848$ joules per kilogram. The speed is $\sqrt{15.696}\approx3.96$ m/s. No crest height appears in this comparison.
:::
:::

:::example Raise the outlet
Raise the outlet until the drop becomes 0.20 m. How does speed change?
:::solution
The head falls to one quarter. Taking the square root halves the speed to about 1.98 m/s. At fixed bore the volume per second also halves.
:::
:::

:::quiz
Which point can move vertically without changing the ideal exit speed if the tube stays full and the other heights stay fixed?
- [ ] The free surface
- [ ] The outlet
- [x] The crest
:::solution
The surface and outlet set the driving head. The crest affects the pressure required along the way.
:::
:::

## Visit the crest

Assume a uniform tube so the speed at the crest equals the speed at the outlet. In this second comparison the kinetic terms cancel. The pressure at the higher point must be lower by $\rho g(a+h)$, where water density $\rho$ is approximately 1000 kilograms per cubic metre. The lab reports this positive deficit below atmospheric pressure in kilopascals.

:::example Convert a deficit to absolute pressure
At the original 0.80 m drop and 0.60 m crest, suppose atmospheric pressure is 101.3 kPa. Find the crest pressure.
:::solution
The deficit is $9.81(0.80+0.60)=13.734$ kPa. Subtract it from the local atmosphere to get about 87.57 kPa absolute.
:::
:::

:::example Keep the same speed
Move the crest to 1.2 m above the water at the same 0.8 m drop. What changes?
:::solution
Now the vertical separation is 2 m, so the pressure deficit is 19.62 kPa. It increased by 5.886 kPa, although the ideal speed remains about 3.96 m/s.
:::
:::

:::warning Where the column can break
A dry tube may contain an air pocket that prevents the assumed continuous flow. Low absolute pressure near the crest can also allow vapour to form. Friction and bends consume part of the available energy. Moving a real crest may change the length or introduce another bend, so measured speed can change too.
:::

:::quiz
The outlet has reached the surface elevation and the crest is still above it. What does the model predict?
- [x] Zero exit speed and a positive crest pressure deficit
- [ ] Both readings are zero
- [ ] A speed determined by the crest alone
:::solution
The head is zero, but the elevated water in the filled tube can still have lower pressure.
:::
:::

:::history An energy view of flow (1738)
Daniel Bernoulli published [Hydrodynamica](https://howthingsfly.si.edu/media/daniel-bernoulli) in 1738. Modern [siphon analyses](https://labs.phys.utk.edu/mbreinig/phys136core/modules/m1/pumps_and_siphons.html) use the relationship between pressure, height and speed to compare different points along the stream.
:::

## Where this leads

Follow water as energy is supplied by an electrical heater in [[climate/kettle]].

:::summary
- The starting model requires a filled tube and a submerged inlet.
- The drop below the reservoir surface sets the ideal exit speed.
- At fixed bore, the difference between crest and outlet elevations sets the ideal crest pressure deficit.
- Friction and a broken liquid column limit the ideal prediction.
:::

## Exercises

:::exercise Across the rim {level=1 check="1.5"}
The crest is 0.5 m above the water and the outlet 1 m below. Find their vertical separation in metres.
:::solution
Add the two positive distances to obtain 1.5 m.
:::
:::

:::exercise Level outlet {level=1 check="0"}
What driving head in metres remains when the outlet is level with the water?
:::solution
There is no net drop, so the head is 0 m.
:::
:::

:::exercise Fourfold head {level=1 check="2"}
By what factor does speed grow if the drop increases from 0.25 to 1 m?
:::solution
The head grows fourfold, so the speed grows by $\sqrt4=2$.
:::
:::

:::exercise A metre of water {level=2 check="9.81"}
The crest is 1 m above the open outlet. Find the model pressure deficit in kPa.
:::solution
At the stated density a metre corresponds to 9810 Pa, or 9.81 kPa.
:::
:::

:::exercise Energy per kilogram {level=2 check="4.905"}
Find the available joules per kilogram for a drop of 0.50 m.
:::solution
Use $gh=9.81\times0.50=4.905$ J/kg.
:::
:::

:::exercise Absolute pressure {level=2 check="80.38"}
Atmospheric pressure is 100 kPa and the deficit is 19.62 kPa. Find the absolute pressure in kPa.
:::solution
Subtract the deficit from the atmosphere to get 80.38 kPa.
:::
:::

:::exercise As a tank empties {level=3}
The crest and outlet are fixed in space. The water surface falls by 0.2 m from an initial drop of 0.8 m. Under the uniform ideal model, how do speed and crest pressure change while flow continues?
:::hint
Track each height relative to the moving surface.
:::
:::solution
The drop falls to 0.6 m, so speed is multiplied by $\sqrt{0.6/0.8}\approx0.866$. The crest rises by 0.2 m relative to the water. The sum $a+h$ is unchanged, so the pressure deficit stays fixed.
:::
:::

:::exercise A slower stream {level=3}
The observed speed is 80% of the ideal speed at the same drop. What fraction of the available energy per kilogram appears as outlet kinetic energy?
:::hint
Compare the two values of $v^2/2$.
:::
:::solution
Kinetic energy varies as speed squared, so the fraction is $0.8^2=0.64$. In a steady energy balance the other 36% must be accounted for by losses or omitted effects.
:::
:::

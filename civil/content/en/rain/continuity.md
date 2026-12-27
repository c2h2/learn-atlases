Imagine two counters on a full water pipe. One sits in a wide section and one downstream in a narrow section. They both count twenty litres every second. A colleague says the downstream counter must be faulty because the water passes it much faster. What has the colleague forgotten?

Freeze the flow in a drawing for one second. Shade the water that crosses a section during that second. It could form a short, wide cylinder or a long, thin one. Water volume depends on both dimensions. We need to distinguish speed from the amount passing a point per unit time.

## From a moving slice to discharge

:::definition Volume flow rate
The **volume flow rate**, or discharge $Q$, is volume crossing a section per unit time. In a steady flow we can divide any measured volume by its collection time. Use cubic metres per second with metre dimensions.
:::

:::definition Mean velocity
The **mean velocity** $v$ here is the area average of the component perpendicular to the section. It gives the speed a uniform stream would need to carry the same discharge. Local speeds can vary across the pipe.
:::

:::theorem Continuity along a full pipe
For steady flow of incompressible water with no branches or leaks, $A_1v_1=A_2v_2=Q$, where each $A$ is the internal cross-sectional area.
:::

:::proof
In time $\Delta t$ an equivalent uniform slice travels $v\Delta t$ and carries $Av\Delta t$ of volume. The water between two fixed sections cannot gain or lose volume in this steady, full pipe. Equate both volumes and divide by the common time.
:::

:::example A bucket measurement on paper
A record shows 600 litres collected in half a minute. Express the discharge in both unit systems.
:::solution
Divide 600 by 30 to get 20 L/s. There are 1,000 litres in a cubic metre, so the same discharge is 0.020 m³/s.
:::
:::

## The diameter enters twice

A pipe drawing usually gives a diameter. Use the inside diameter $D$, halve it for the radius and square that radius. Doubling the diameter gives four times the area. The speed required for the same discharge falls to one quarter.

$$
A=\frac{\pi D^2}{4},\qquad v=\frac{4Q}{\pi D^2}
$$

:::example The wide section
Find the mean speed in a full pipe of inside diameter 200 mm carrying 20 L/s.
:::solution
Convert the diameter to 0.200 m. Area is $\pi(0.100)^2\approx0.03142$ m². Divide 0.020 m³/s by this area to get about 0.637 m/s.
:::
:::

:::widget continuity
flow: 20
d1: 200
d2: 100
caption: Set A to 200 mm and B to 100 mm at 20 L/s. Compare arrow lengths. Double discharge and read both numerical speeds. The longer arrow is rescaled each time so the drawing shows a ratio.
:::

:::example The narrow section
What does the downstream counter see when diameter halves?
:::solution
The new area is one quarter of the old one. Mean speed is four times greater, about 2.546 m/s using the unrounded value. Multiplying by the new area recovers 0.020 m³/s. Both counters can be right.
:::
:::

:::quiz
Which change doubles the mean speed in a full pipe at fixed discharge?
- [ ] Halve the diameter
- [ ] Double the area
- [x] Halve the area
:::solution
The product of area and mean speed stays constant. Halving diameter would quadruple mean speed.
:::
:::

:::example A side branch
An inlet carries 20 L/s. A branch removes 7 L/s before the narrow section. What changes there?
:::solution
The narrow section now carries 13 L/s. Its area is unchanged, so mean speed falls to $13/20$ of 2.546 m/s, about 1.66 m/s. Write the balance around the branch before using the pipe equation.
:::
:::

:::warning Discharge was supplied
Continuity alone cannot predict what flow a given pump will deliver. Elevation, available pressure and energy losses matter. A partly full drain also has a changing wetted area. The full circle in the diagram would exaggerate its flow area.
:::

:::history
Daniel Bernoulli published [Hydrodynamica](https://mathshistory.st-andrews.ac.uk/Biographies/Bernoulli_Daniel/) in 1738. His work links motion and pressure. Our calculation needs only the simpler volume balance.
:::

:::summary
- Convert litres and millimetres before dividing.
- Multiply flow area by mean normal velocity.
- At fixed discharge, speed varies inversely with diameter squared.
- Account for branches and storage at the boundary.
:::

## Exercises

:::exercise One minute {level=1 check="15"}
900 litres pass in one minute. What is the mean discharge in L/s?
:::solution
Divide by 60 seconds to get 15 L/s.
:::
:::

:::exercise A rectangular duct {level=1 check="0.016"}
Area is 0.02 m² and mean speed is 0.8 m/s. Give discharge in m³/s.
:::solution
Multiply $0.02(0.8)=0.016$ m³/s.
:::
:::

:::exercise Read the other way {level=1 check="2"}
Flow is 30 L/s through 0.015 m². Find the mean speed in m/s.
:::solution
After conversion, $0.030/0.015=2$ m/s.
:::
:::

:::exercise Ratio across a contraction {level=2 check="9"}
A full pipe narrows from 300 mm to 100 mm. For unchanged discharge, by what factor does speed rise?
:::solution
The diameter ratio is three. Square it for a speed factor of nine.
:::
:::

:::exercise Recover volume {level=2 check="240"}
A pipe carries 8 L/s for half a minute. How many litres reach the tank in [[rain/storage]]?
:::solution
Multiply the rate by 30 seconds for 240 litres.
:::
:::

:::exercise Half full {level=2}
A horizontal circular section is exactly half full of water. At equal discharge how does mean velocity compare with a full section of the same diameter?
:::solution
A diameter divides the circle into equal areas. The water occupies half the area, so it needs twice the mean velocity.
:::
:::

:::exercise Split a flow {level=3}
Two outlets have inside diameters 100 and 200 mm. If both are full with equal mean speeds and together carry 25 L/s, find each discharge.
:::hint
Express both flows as multiples of the smaller area times speed.
:::
:::solution
Areas are in ratio one to four. The small pipe takes one fifth, 5 L/s, and the other takes 20 L/s. Equal speed is a condition supplied by the problem.
:::
:::

:::exercise Audit a field note {level=3}
The inlet reads 18 L/s and the outlet 16 L/s over ten minutes. Give two possible explanations and quantify the apparent difference.
:::hint
Draw a boundary around both meters.
:::
:::solution
The difference is $2(600)=1200$ litres. An unrecorded side branch could take it. A downstream meter could also under-read. If the boundary includes a tank, increased storage is another possibility.
:::
:::

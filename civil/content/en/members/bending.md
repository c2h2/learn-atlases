Lay a rectangular strip flat across two books. Now turn it on edge. The same strip resists bending much more strongly in one orientation. Both arrangements contain the same amount of material in every cross-section. What changed?

Imagine ink lines along the top and bottom of a beam that bends into a shallow smile. The top path shortens and the bottom lengthens. In between, a line keeps its original length. Its position provides a reference for how far each fibre must stretch or compress.

## Why distance matters twice

:::definition Neutral axis
The **neutral axis** is the line in a cross-section where longitudinal bending strain vanishes. In a homogeneous linearly elastic beam under pure bending with no axial force, it passes through the centroid.
:::

:::definition Second moment of area
The **second moment of area** about the bending axis is $I=\int_A y^2\,dA$, where $y$ is signed perpendicular distance from the axis. Its units are length to the fourth power.
:::

In the slender beam model a section stays plane as the beam bends. With small curvature $\kappa$, the longitudinal strain varies linearly as $-\kappa y$ when $y$ points upwards. By [[members/tension]] the corresponding stress is $-E\kappa y$. Zero net axial force requires $\int_A y\,dA=0$, locating the centroidal axis.

:::theorem Flexure formula
For bending about a principal centroidal axis under these assumptions, $M=EI\kappa$ and $\sigma(y)=-My/I$. A positive sagging moment compresses the upper edge.
:::

:::proof
The resisting moment magnitude combines each stress with its lever arm. In this sign convention $M=-\int_A \sigma y\,dA=E\kappa\int_A y^2\,dA$. Distance enters first through strain and again through the lever arm. Substitute $\kappa=M/(EI)$ in the stress expression.
:::

## A rectangle in two orientations

For width $b$ and vertical depth $h$, a slice of thickness $dy$ has area $b\,dy$. Integrating from $-h/2$ to $h/2$ gives the useful pair

$$
I=b\int_{-h/2}^{h/2}y^2\,dy=\frac{bh^3}{12},\qquad \lvert \sigma_{\rm edge}\rvert=\frac{6\lvert M\rvert}{bh^2}.
$$

:::example A rectangle on edge
Find $I$ for a 120 mm wide, 240 mm deep beam.
:::solution
Compute $120(240)^3/12=138240000$ mm⁴. Keep the fourth-power unit if you use millimetres for the edge distance.
:::
:::

:::example From moment to stress
The bending moment is 6 kN·m. Find the stresses at the two edges of that rectangle.
:::solution
Convert the moment to 6,000,000 N·mm. The edge distance is 120 mm. Thus $6000000(120)/138240000\approx5.208$ MPa. The top stress is negative and the bottom stress positive.
:::
:::

:::widget bending
width: 120
depth: 240
moment: 6
caption: Change the width and depth from 120 by 240 mm to 240 by 120 mm. The two coloured triangles show stress across the depth. Read the edge values as the horizontal diagram scale adjusts.
:::

:::example Turn it flat
How does the same section behave after turning flat?
:::solution
Width doubles and depth halves, so $I$ changes by $2(1/2)^3=1/4$. The edge distance also halves, making edge stress twice as large. At equal $E$ and $M$, curvature quadruples.
:::
:::

:::quiz
At one quarter of the full depth above the neutral axis of this rectangle, what fraction of the upper-edge stress acts?
- [ ] One quarter
- [x] One half
- [ ] The same value
:::solution
The edge lies half a depth from the axis. A point one quarter of a depth away is halfway there, and stress varies linearly.
:::
:::

:::example Two thin strips
Two equal small areas sit at distances 20 and 60 mm from the neutral axis. Compare their contributions to $I$.
:::solution
For sufficiently thin strips the contributions scale as $y^2$. The farther strip contributes roughly $(60/20)^2=9$ times as much. This helps explain the position of flanges on a beam.
:::
:::

:::warning A local result
The formula describes ideal elastic bending away from load introduction and abrupt section changes. A full assessment would also address shear, instability and material behaviour beyond this model.
:::

:::history
Galileo’s [Two New Sciences](https://www2.museogalileo.it/en/library-and-research-institute/projects/meet-galileo/38-works/470-discorsi-e-dimostrazioni-matematiche-intorno-a-due-nuove-scienze-1638.html) appeared in 1638 and addressed how dimensions influence resistance to breaking. The elastic stress distribution used here belongs to a later stage of beam theory.
:::

In [[members/sag]] the same $EI$ appears in a calculation of displacement over a whole span.

:::summary
- Bending strain changes sign at the neutral axis.
- The area moment weights distance twice.
- For fixed width the stiffness factor scales with depth cubed.
- For fixed moment and width the edge stress scales with inverse depth squared.
:::

## Exercises

:::exercise Edge distance {level=1 check="100"}
A symmetric rectangle is 200 mm deep. Find the upper edge distance in millimetres.
:::solution
The centroid is at half depth, or 100 mm.
:::
:::

:::exercise Double depth {level=1 check="8"}
Width stays fixed and depth doubles. By what factor does $I$ change?
:::solution
The cubic term gives $2^3=8$.
:::
:::

:::exercise Moment units {level=1 check="3000000"}
Convert 3 kN·m to N·mm.
:::solution
Multiply by a thousand for force and a thousand for length, giving 3,000,000 N·mm.
:::
:::

:::exercise Section property {level=2 check="80"}
For $b=120$ mm and $h=200$ mm, find $I$ in millions of mm⁴.
:::solution
The product $120(200)^3/12$ gives 80,000,000 mm⁴. Divide by a million to obtain 80.
:::
:::

:::exercise Edge stress {level=2 check="5"}
A moment of 4 kN·m acts on the preceding 120 by 200 mm section. Give edge stress magnitude in MPa.
:::solution
Use $4000000(100)/80000000=5$ MPa.
:::
:::

:::exercise Interior fibre {level=2 check="-2.5"}
For that positive moment, find stress in MPa 50 mm above the neutral axis.
:::solution
This is half the upper-edge distance, giving half the compressive stress, $-2.5$ MPa.
:::
:::

:::exercise Fixed area {level=3}
If depth doubles while rectangular area stays fixed, compare $I$ and edge stress at a fixed moment.
:::hint
Keep $bh$ constant.
:::
:::solution
Width halves. The inertia factor is $(1/2)2^3=4$. The edge is twice as far away, so the stress factor is $2/4=1/2$.
:::
:::

:::exercise Zero total force {level=3}
Explain how nonzero tensile and compressive bending stresses can add to zero total axial force while still carrying a moment.
:::hint
Compare a first power of $y$ with its square.
:::
:::solution
Pair equal areas at $y$ and $-y$. Their stresses are opposite, so their forces cancel. Their lever arms also reverse, so their moment contributions have the same sign and add.
:::
:::

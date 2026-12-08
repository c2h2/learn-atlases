Fill an ice-cream cone with water and pour it into a cylinder with the same base and the same height. It fills exactly one third of it. A ball fits snugly inside a tin; the ball takes up exactly two thirds of the tin. These surprising fractions are the subject of this lesson. Pyramids, cones and spheres are not prisms — their cross-sections shrink as you move along them — so "cross-section × length" no longer works. Instead, there are new formulas, and with clever slicing you can see where every one of them comes from.

You will need the volumes of prisms and cylinders from [[area-and-volume/prisms-and-cylinders]], surface areas from [[area-and-volume/surface-area]] and Pythagoras' theorem from [[geometric-reasoning/pythagoras]].

## Pyramids {#sec-pyramid}

::: definition Pyramid and cone {#def-pyramid}
A **pyramid** has a polygon as its base and triangular faces that rise from the edges of the base to a single point, the **apex**. A **cone** is the same with a circular base: a curved surface joins the circle to the apex. The **perpendicular height** $h$ is the distance from the apex to the base, measured at right angles to the base.
:::

A pyramid is named after its base: a square-based pyramid like those of Egypt, a triangular-based pyramid (a **tetrahedron**), a hexagonal pyramid. In a **right** pyramid or cone the apex is directly above the centre of the base.

::: theorem Volume of a pyramid {#thm-pyramid}
A pyramid with base area $A$ and perpendicular height $h$ has volume

$$
V = \tfrac{1}{3} A h.
$$ {#eq-pyramid}

So a pyramid fills exactly one third of the prism with the same base and height.
:::

::: proof
**A special case.** Take a cube with edge $s$ and pick one corner. The three faces of the cube that do **not** touch that corner are squares. Join each of them to the chosen corner: this makes three square-based pyramids, each with base $s^2$ and height $s$ (the chosen corner is a distance $s$ from each of those faces). The three pyramids are identical — they can be turned onto one another about the long diagonal through the chosen corner — and together they fill the cube exactly. So each has volume $\frac{1}{3}s^3 = \frac{1}{3} \times s^2 \times s = \frac{1}{3}Ah$.

**Any height.** Stretch the cube and its pyramids upwards by a factor $k$. Every small cube inside becomes a cuboid $k$ times as tall, so every volume is multiplied by $k$. A pyramid with base $s^2$ and height $ks$ then has volume $\frac{1}{3}s^2 \times ks$, which is again $\frac{1}{3}Ah$.

**Any base.** Cut any pyramid parallel to its base, at a fraction $t$ of the way from the apex to the base. The cut is the base shrunk by the scale factor $t$, so its area is $t^2 A$. This depends only on $A$, $h$ and the height of the cut, not on the shape of the base or where the apex sits above it. So any two pyramids with the same base area and height have equal cross-sections at every level, and by Cavalieri's principle (see [[area-and-volume/prisms-and-cylinders]]) equal volumes: $\frac{1}{3}Ah$ for all of them.
:::

::: example A square-based pyramid {#ex-pyramid}
A pyramid has a square base of side $6$ cm and a perpendicular height of $10$ cm. Find its volume.
::: solution
The base has area $6^2 = 36$ cm². So

$$
V = \tfrac{1}{3} \times 36 \times 10 = 120 \text{ cm}^3.
$$

A cuboid with the same base and height would hold $360$ cm³: three times as much.
:::
:::

::: warning Perpendicular height, not slant height
The height in $\frac{1}{3}Ah$ is the perpendicular height, from the apex straight down to the base. The **slant height** — measured along a sloping face — is longer, and using it gives too big a volume. If you are given the slant height, find the perpendicular height with Pythagoras' theorem first.
:::

## Cones {#sec-cone}

A cone is a pyramid whose base is a circle, and a circle is the limit of regular polygons with more and more sides. So the pyramid rule applies with $A = \pi r^2$.

::: theorem Cones {#thm-cone}
A right cone with base radius $r$, perpendicular height $h$ and slant height $l$ has

$$
V = \tfrac{1}{3}\pi r^2 h, \qquad \text{curved surface area} = \pi r l, \qquad l = \sqrt{r^2 + h^2}.
$$ {#eq-cone}
:::

::: proof
The volume is [[#thm-pyramid]] with base area $\pi r^2$. The radius, the height and the slant height form a right-angled triangle with hypotenuse $l$, so $l^2 = r^2 + h^2$ by Pythagoras' theorem.

For the curved surface, cut it along a slant line and flatten it. It becomes a **sector** of a circle whose radius is the slant height $l$. The arc of the sector was the edge of the base, so its length is $2\pi r$. A whole circle of radius $l$ would have circumference $2\pi l$ and area $\pi l^2$; the sector is the fraction $\frac{2\pi r}{2\pi l} = \frac{r}{l}$ of it ([[area-and-volume/circumference-and-area#thm-sector]]). So its area is

$$
\frac{r}{l} \times \pi l^2 = \pi r l.
$$
:::

::: example A cone {#ex-cone}
A cone has base radius $3$ cm and perpendicular height $4$ cm. Find, in terms of $\pi$, (a) its volume, (b) its total surface area.
::: solution
(a) $V = \frac{1}{3} \times \pi \times 3^2 \times 4 = \frac{1}{3} \times 36\pi = 12\pi$ cm³.

(b) First the slant height: $l = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$ cm. Curved surface: $\pi r l = \pi \times 3 \times 5 = 15\pi$. Base: $\pi \times 3^2 = 9\pi$. Total surface area $= 15\pi + 9\pi = 24\pi$ cm² $\approx 75.4$ cm².
:::
:::

::: quiz
A cylinder and a cone have the same base radius and the same height. The cylinder holds $600$ ml. How much does the cone hold?
- [ ] $300$ ml
- [x] $200$ ml
- [ ] $1800$ ml
- [ ] $400$ ml
::: solution
The cone has one third of the volume of the cylinder with the same base and height: $600 \div 3 = 200$ ml.
:::
:::

## Spheres {#sec-sphere}

A **sphere** is the set of all points in space at a fixed distance $r$, the radius, from a centre. Half a sphere is a **hemisphere**. A sphere has no flat faces and no net: no flat sheet of paper can be bent to cover it without creases or stretching. Its formulas are among the greatest discoveries of Archimedes.

::: theorem Spheres {#thm-sphere}
A sphere with radius $r$ has

$$
V = \tfrac{4}{3}\pi r^3, \qquad S = 4\pi r^2.
$$ {#eq-sphere}
:::

::: proof
**Volume.** Compare a hemisphere of radius $r$ with a cylinder of radius $r$ and height $r$ from which a cone has been removed: the cone has its base on the top of the cylinder and its apex at the centre of the bottom. Stand both solids on a table and slice them both at height $y$ above the table, where $0 \le y \le r$.

- The hemisphere stands on its flat face. The slice is a circle whose radius $x$ satisfies $x^2 + y^2 = r^2$ by Pythagoras' theorem (the hypotenuse is a radius of the sphere). Its area is $\pi x^2 = \pi(r^2 - y^2)$.
- The cone widens steadily from radius $0$ at the bottom to $r$ at the top, so at height $y$ its radius is $y$. The slice of the cylinder-without-cone is a ring: a circle of area $\pi r^2$ minus a circle of area $\pi y^2$, so $\pi(r^2 - y^2)$.

The slices have equal areas at every height, so by Cavalieri's principle the two solids have equal volumes:

$$
\text{hemisphere} = \pi r^2 \times r - \tfrac{1}{3}\pi r^2 \times r = \tfrac{2}{3}\pi r^3,
$$

and the whole sphere has volume $\frac{4}{3}\pi r^3$.

**Surface area.** Cover the sphere with a very fine mesh of tiny patches and join every patch to the centre. This cuts the ball into a huge number of thin pyramids, each with a tiny base on the surface and height $r$. Their volumes $\frac{1}{3} \times \text{base} \times r$ add up to the volume of the sphere, and their bases add up to its surface area $S$. So $\frac{1}{3} S r = \frac{4}{3}\pi r^3$, which gives $S = 4\pi r^2$.
:::

::: widget plot
f: pi*(r^2 - x^2); pi*r^2; pi*x^2
x: 0, 3
y: 0, 30
sliders: r=3:1:3:0.1
labels: \text{hemisphere slice } \pi(r^2 - y^2); \text{cylinder slice } \pi r^2; \text{cone slice } \pi y^2
caption: The horizontal axis is the height $y$ of the slice above the table. At every height, the hemisphere's slice equals the cylinder's slice minus the cone's slice: the gap between the top two lines is exactly the bottom curve. Equal slices everywhere means equal volumes. Change $r$ with the slider.
:::

Notice the beautiful pattern for a cone, a sphere and a cylinder that all have radius $r$ and height $2r$ (the sphere fits exactly inside the cylinder):

$$
\text{cone} : \text{sphere} : \text{cylinder} = \tfrac{2}{3}\pi r^3 : \tfrac{4}{3}\pi r^3 : 2\pi r^3 = 1 : 2 : 3.
$$

::: widget plot
f: 2/3*pi*x^3; 4/3*pi*x^3; 2*pi*x^3
x: 0, 3
y: 0, 170
labels: \text{cone}; \text{sphere}; \text{cylinder}
caption: Volumes of a cone, a sphere and a cylinder, all with radius $r$ (horizontal axis) and height $2r$. At every radius they are in the ratio $1 : 2 : 3$, and every volume grows like $r^3$: doubling the radius multiplies the volume by $8$.
:::

::: example A ball {#ex-ball}
A ball has radius $6$ cm. Find its volume and surface area, in terms of $\pi$.
::: solution
$V = \frac{4}{3}\pi \times 6^3 = \frac{4}{3} \times 216\pi = 288\pi$ cm³ $\approx 904.8$ cm³.

$S = 4\pi \times 6^2 = 144\pi$ cm² $\approx 452.4$ cm².
:::
:::

::: example A hemispherical bowl {#ex-bowl}
A bowl is a hemisphere with inside radius $10$ cm. How many litres of soup does it hold when full, to $2$ decimal places?
::: solution
$V = \frac{1}{2} \times \frac{4}{3}\pi \times 10^3 = \frac{2}{3}\pi \times 1000 = 2094.39\ldots$ cm³. Since $1000$ cm³ $= 1$ litre, the bowl holds $2.09$ litres.
:::
:::

::: example From the volume back to the radius {#ex-reverse}
A sphere has volume $500$ cm³. Find its radius to $2$ decimal places.
::: solution
$\frac{4}{3}\pi r^3 = 500$, so $r^3 = \frac{3 \times 500}{4\pi} = \frac{375}{\pi} = 119.36\ldots$ and $r = \sqrt[3]{119.36\ldots} = 4.923\ldots \approx 4.92$ cm.
:::
:::

::: example An ice-cream cone {#ex-ice-cream}
A solid is a cone of radius $3$ cm and height $12$ cm with a hemisphere of radius $3$ cm on top, like an ice-cream cone filled to a dome. Find its volume in terms of $\pi$.
::: solution
Cone: $\frac{1}{3}\pi \times 3^2 \times 12 = 36\pi$. Hemisphere: $\frac{2}{3}\pi \times 3^3 = 18\pi$. Total: $36\pi + 18\pi = 54\pi$ cm³ $\approx 169.6$ cm³.
:::
:::

::: application The surface of the Earth
The Earth is very nearly a sphere with radius about $6371$ km. Its surface area is about $4\pi \times 6371^2 \approx 510$ million km², and its volume about $\frac{4}{3}\pi \times 6371^3 \approx 1.08 \times 10^{12}$ km³. Oceans cover roughly $71\%$ of the surface. Geographers, climate scientists and astronomers use these formulas all the time — for example, to work out how much sunlight a planet receives or how thick a layer of ice would be if it were spread evenly over the globe.
:::

::: warning The surface of a hemisphere
A **solid** hemisphere has a curved surface of $\frac{1}{2} \times 4\pi r^2 = 2\pi r^2$ **and** a flat circular face of $\pi r^2$, so its total surface area is $3\pi r^2$, not $2\pi r^2$. A hollow bowl has only the curved part.
:::

::: quiz
Which of these is the surface area of a sphere of radius $3$ cm?
- [ ] $12\pi$ cm²
- [x] $36\pi$ cm²
- [ ] $27\pi$ cm²
- [ ] $9\pi$ cm²
::: solution
$4\pi r^2 = 4\pi \times 9 = 36\pi$ cm². (By coincidence the volume $\frac{4}{3}\pi \times 27 = 36\pi$ cm³ is the same number — this happens only when $r = 3$.)
:::
:::

::: history Archimedes' favourite discovery
Volumes of pyramids were known long before they were proved: an Egyptian papyrus from about $1850$ BC, the Moscow papyrus, correctly finds the volume of a square pyramid with its top cut off. Archimedes wrote that Democritus first stated that a pyramid or cone is one third of the prism or cylinder with the same base and height, and that Eudoxus first proved it. Archimedes himself, around $250$ BC, proved in *On the Sphere and Cylinder* that a sphere has two-thirds of the volume and two-thirds of the surface area of the cylinder that just contains it (counting the ends of the cylinder). He was so proud of this that he asked for a sphere inside a cylinder to be carved on his tomb; the Roman writer Cicero reported finding the tomb, overgrown, by that carving more than a century later.
:::

## Where this leads {#sec-leads}

Angles and lengths inside pyramids and cones, such as the angle between a sloping edge and the base, are found with trigonometry in [[trigonometry/exact-values]]. How volumes change when a solid is enlarged — by the cube of the scale factor, as the $r^3$ in these formulas suggests — is in [[similarity-circles-vectors/similarity]]. In calculus, the volume of a cone or a sphere is found by adding up thin circular slices, the same idea as the proof of [[#thm-sphere]] ([[integration/definite-integrals]]).

::: summary
- Pyramid: $V = \frac{1}{3}Ah$, one third of the prism with the same base and height; three pyramids fill a cube.
- Cone: $V = \frac{1}{3}\pi r^2 h$, curved surface $\pi r l$, slant height $l = \sqrt{r^2 + h^2}$.
- Sphere: $V = \frac{4}{3}\pi r^3$, $S = 4\pi r^2$. Hemisphere: half the volume; a solid hemisphere has surface $3\pi r^2$.
- The height in the volume formulas is the perpendicular height; use Pythagoras to get it from a slant height.
- Cone : sphere : cylinder of the same radius and height $2r$ have volumes in the ratio $1 : 2 : 3$.
- For compound solids, add or subtract the volumes of the parts; for surface areas count only the outside surfaces.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-rect-pyramid level=1 check="60"}
A pyramid has a rectangular base $5$ cm by $4$ cm and a perpendicular height of $9$ cm. Find its volume in cm³.
::: solution
$V = \frac{1}{3} \times (5 \times 4) \times 9 = \frac{1}{3} \times 180 = 60$ cm³.
:::
:::

::: exercise {#exr-cone-vol level=1 check="120*pi"}
Find the volume of a cone with base radius $6$ cm and perpendicular height $10$ cm, in terms of $\pi$.
::: solution
$V = \frac{1}{3}\pi \times 36 \times 10 = 120\pi$ cm³ $\approx 377.0$ cm³.
:::
:::

::: exercise {#exr-sphere-sa level=1 check="100*pi"}
Find the surface area of a sphere with radius $5$ cm, in terms of $\pi$.
::: solution
$S = 4\pi \times 5^2 = 100\pi$ cm² $\approx 314.2$ cm².
:::
:::

::: exercise {#exr-sphere-vol level=2 check="288*pi"}
A sphere has diameter $12$ cm. Find its volume in terms of $\pi$.
::: solution
The radius is $6$ cm, so $V = \frac{4}{3}\pi \times 216 = 288\pi$ cm³.
:::
:::

::: exercise {#exr-cone-curved level=2 check="65*pi"}
A cone has base radius $5$ cm and perpendicular height $12$ cm. Find its curved surface area in terms of $\pi$.
::: solution
Slant height: $l = \sqrt{5^2 + 12^2} = \sqrt{169} = 13$ cm. Curved surface area $= \pi r l = \pi \times 5 \times 13 = 65\pi$ cm².
:::
:::

::: exercise {#exr-hemisphere level=2 check="48*pi"}
Find the total surface area of a solid hemisphere of radius $4$ cm, in terms of $\pi$.
::: solution
Curved surface: $2\pi \times 4^2 = 32\pi$. Flat face: $\pi \times 4^2 = 16\pi$. Total $48\pi$ cm² $= 3\pi r^2$.
:::
:::

::: exercise {#exr-pyramid-height level=2 check="6"}
A square-based pyramid has volume $200$ cm³ and base side $10$ cm. Find its perpendicular height in cm.
::: solution
$\frac{1}{3} \times 100 \times h = 200$, so $100h = 600$ and $h = 6$ cm.
:::
:::

::: exercise {#exr-sphere-from-v level=3 check="36*pi"}
A sphere has volume $36\pi$ cm³. Find its surface area in terms of $\pi$.
::: hint
Find the radius first.
:::
::: solution
$\frac{4}{3}\pi r^3 = 36\pi$ gives $r^3 = 27$, so $r = 3$ cm. Then $S = 4\pi \times 9 = 36\pi$ cm².
:::
:::

::: exercise {#exr-recast level=3 check="18"}
A solid metal sphere of radius $6$ cm is melted down and recast as a solid cylinder of radius $4$ cm. How tall is the cylinder, in cm?
::: hint
The volume of metal stays the same.
:::
::: solution
Sphere: $\frac{4}{3}\pi \times 6^3 = 288\pi$ cm³. Cylinder: $\pi \times 4^2 \times h = 16\pi h$. Setting them equal, $16\pi h = 288\pi$, so $h = 18$ cm.
:::
:::

::: exercise {#exr-archimedes level=3}
A sphere of radius $r$ fits exactly inside a closed cylinder: it touches both ends and the curved side. Prove that the sphere's volume is two-thirds of the cylinder's volume, and that its surface area is two-thirds of the cylinder's total surface area.
::: hint
What are the radius and the height of the cylinder?
:::
::: solution
The cylinder has radius $r$ and height $2r$. Its volume is $\pi r^2 \times 2r = 2\pi r^3$, and $\frac{4}{3}\pi r^3 \div 2\pi r^3 = \frac{4}{6} = \frac{2}{3}$.

Its total surface area is $2\pi r^2 + 2\pi r \times 2r = 2\pi r^2 + 4\pi r^2 = 6\pi r^2$, and $4\pi r^2 \div 6\pi r^2 = \frac{2}{3}$.

Notice also that the sphere's surface area $4\pi r^2$ equals the **curved** surface of the cylinder alone, $2\pi r \times 2r$: this is Archimedes' discovery from [[#sec-sphere]].
:::
:::

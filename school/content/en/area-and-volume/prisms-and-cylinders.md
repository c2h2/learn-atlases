How much water does a swimming pool hold? How much does a tin of soup contain, or the trailer of a lorry? These are questions about **volume**, the amount of space inside a solid. For a box you may already know the rule "length times width times height". In this lesson you will see that the same idea works for a much bigger family of solids, the prisms and cylinders: slice the solid like a loaf of bread, and every slice is the same.

You will need volume as counting cubes from [[measurement/volume]], the area formulas of [[area-and-volume/area-of-polygons]] and the area of a circle from [[area-and-volume/circumference-and-area]].

## Volume and cuboids {#sec-cuboid}

::: definition Volume {#def-volume}
The **volume** of a solid is the number of unit cubes needed to fill it exactly (pieces of cubes count as fractions of a cube). Volume is measured in **cubic units**: cubic millimetres (mm³), cubic centimetres (cm³), cubic metres (m³). A cubic centimetre is the volume of a cube whose edges are all $1$ cm long.
:::

As with area, two facts do most of the work: a solid cut into pieces and put back together has the same volume, and the volume of a solid made of non-overlapping pieces is the sum of their volumes.

::: theorem Volume of a cuboid {#thm-cuboid}
A cuboid with length $l$, width $w$ and height $h$ has volume

$$
V = l \times w \times h.
$$ {#eq-cuboid}

In particular a cube with edge $s$ has volume $s^3$.
:::

::: proof
When the edges are whole numbers, the bottom layer of the cuboid holds $w$ rows of $l$ unit cubes, so $l \times w$ cubes. There are $h$ such layers, one on top of another, so the cuboid holds $l \times w \times h$ unit cubes. For edges that are fractions or decimals, use smaller cubes, as for the rectangle in [[area-and-volume/area-of-polygons#thm-rectangle]]: for example, cubes of edge $1$ mm, a thousand of which make $1$ cm³.
:::

::: widget array
rows: 3
cols: 5
max: 12
caption: Think of each dot as a $1$ cm cube in the bottom layer of a box $5$ cm long and $3$ cm wide: the layer holds $3 \times 5 = 15$ cubes. A box $4$ cm tall has $4$ such layers, so its volume is $15 \times 4 = 60$ cm³. Notice that $15$ cm² is the area of the base: volume = base area × height.
:::

::: example A box {#ex-box}
A box is $5$ cm long, $4$ cm wide and $3$ cm tall. Find its volume.
::: solution
$V = l \times w \times h = 5 \times 4 \times 3 = 60$ cm³.
:::
:::

::: quiz
A cuboid measures $2$ cm by $3$ cm by $10$ cm. What is its volume?
- [ ] $15$ cm³
- [x] $60$ cm³
- [ ] $30$ cm³
- [ ] $62$ cm³
::: solution
$2 \times 3 \times 10 = 60$ cm³. ($15$ adds the edges; the volume multiplies them.)
:::
:::

## Prisms {#sec-prism}

::: definition Prism and cross-section {#def-prism}
A **prism** is a solid with two identical, parallel polygon faces at its ends, joined by rectangular faces. If you cut a prism parallel to its ends, every cut gives the same shape, called the **cross-section** of the prism. The distance between the two ends is the **length** of the prism.
:::

A prism is named after its cross-section: a cuboid is a rectangular prism, a tent shape is a triangular prism, a pencil is roughly a hexagonal prism. A solid whose cross-section is an L-shape or a trapezium is also a prism. A pyramid, a cone or a sphere is not: their cross-sections change size along the solid.

::: theorem Volume of a prism {#thm-prism}
A prism with cross-section area $A$ and length $l$ has volume

$$
V = A \times l.
$$ {#eq-prism}
:::

::: proof
Cut the prism into slices of thickness $1$ unit, parallel to the ends (if $l$ is not a whole number, use thinner slices). Each slice is a short prism with the same cross-section of area $A$. Fill the cross-section with unit squares — $A$ of them — and stand a unit cube on each square: these $A$ cubes fill one slice, so each slice has volume $A \times 1$. There are $l$ slices, so the prism has volume $A \times l$.

For a cuboid the cross-section is a rectangle of area $l \times w$, and this gives [[#thm-cuboid]] again.
:::

In words: **volume of a prism = area of cross-section × length.** It does not matter which way up the prism stands: the "length" is always measured at right angles to the cross-section.

::: widget polygon
points: 0,0; 6,0; 6,2; 2,2; 2,5; 0,5
lengths: true
unit: cm
caption: The cross-section of an L-shaped prism. Split it into two rectangles: $6 \times 2 = 12$ and $2 \times 3 = 6$, so its area is $18$ cm². A prism $10$ cm long with this cross-section has volume $18 \times 10 = 180$ cm³. Drag the inner corner $(2, 2)$ and work out the new area and volume.
:::

::: example A tent {#ex-tent}
A tent is a triangular prism, $3$ m long. Its triangular ends have base $2$ m and height $1.5$ m. Find the volume of air inside.
::: solution
The cross-section is the triangle: $A = \frac{1}{2} \times 2 \times 1.5 = 1.5$ m². The length is $3$ m, so

$$
V = A \times l = 1.5 \times 3 = 4.5 \text{ m}^3.
$$
:::
:::

::: warning Use the area of the cross-section, not a length
In [[#ex-tent]] it is tempting to multiply all the numbers in sight: $2 \times 1.5 \times 3 = 9$ m³. That is the volume of a box that would hold **two** tents. Always work out the area of the cross-section with the right formula first, then multiply by the length.
:::

::: example A concrete ramp {#ex-ramp}
A concrete ramp is a prism whose cross-section is a right-angled triangle with base $1.5$ m and height $0.4$ m. The ramp contains $0.9$ m³ of concrete. How wide is it (that is, how long is the prism)?
::: solution
The cross-section has area $A = \frac{1}{2} \times 1.5 \times 0.4 = 0.3$ m². From $V = A \times l$:

$$
0.3 \times l = 0.9, \qquad l = \frac{0.9}{0.3} = 3 \text{ m}.
$$

The ramp is $3$ m wide. Check: $0.3 \times 3 = 0.9$. ✓
:::
:::

::: intuition A leaning stack
Take a neat stack of identical coins, a cylinder, and push it so that it leans over. The stack is no longer a cylinder, but it is made of the same coins, so its volume has not changed. Every slice still has the same area, and the stack is still the same height. So the rule "cross-section area × height" also works for a leaning prism or cylinder, as long as the height is measured at right angles to the ends — just like the perpendicular height of a parallelogram.
:::

## Cylinders {#sec-cylinder}

A **cylinder** has two identical, parallel circular ends joined by a curved surface. It is not quite a prism, because its ends are circles rather than polygons, but slicing it parallel to its ends always gives the same circle, so the same reasoning applies.

::: theorem Volume of a cylinder {#thm-cylinder}
A cylinder with radius $r$ and height (or length) $h$ has volume

$$
V = \pi r^2 h.
$$ {#eq-cylinder}
:::

::: proof
Every slice parallel to the ends is a circle of radius $r$, with area $\pi r^2$ ([[area-and-volume/circumference-and-area#thm-circle-area]]). The argument of [[#thm-prism]] works for any cross-section, curved or not: the volume is the cross-section area times the length, $\pi r^2 \times h$. (You can also see the cylinder as the limit of prisms whose cross-sections are regular polygons with more and more sides.)
:::

::: widget plot
f: pi*h*x^2
x: 0, 5
y: 0, 800
sliders: h=10:1:10:1
labels: V = \pi r^2 h
caption: The volume of a cylinder against its radius $r$, for the height $h$ set by the slider. Doubling the height doubles the volume, but doubling the radius multiplies it by $4$: compare $r = 2$ with $r = 4$.
:::

::: example A tin of soup {#ex-tin}
A tin is a cylinder of radius $4$ cm and height $10$ cm. Find its volume in cm³, to the nearest whole number.
::: solution
$V = \pi r^2 h = \pi \times 4^2 \times 10 = 160\pi = 502.65\ldots$ cm³, which is $503$ cm³ to the nearest whole number.
:::
:::

::: example A one-litre tin {#ex-litre-tin}
A cylindrical tin of radius $5$ cm must hold $1$ litre $= 1000$ cm³. How tall must it be, to the nearest millimetre?
::: solution
Substitute into $V = \pi r^2 h$ and solve for $h$:

$$
\begin{aligned}
\pi \times 5^2 \times h &= 1000 \\
25\pi h &= 1000 \\
h &= \frac{1000}{25\pi} = \frac{40}{\pi} = 12.73\ldots \text{ cm}.
\end{aligned}
$$

The tin must be $12.7$ cm tall to the nearest millimetre (strictly, a little more, so that it holds at least a litre).
:::
:::

::: remark Keep π and round at the end
In a calculation with several steps, keep $\pi$ as a symbol (or keep the full calculator value) until the very last step, and only then round. If you round $\pi$ to $3.14$ early on, or round an intermediate answer, the small errors are multiplied by the later steps: in [[#ex-litre-tin]], using $3.14$ gives $h = 12.738\ldots$ instead of $12.732\ldots$. Giving an answer "in terms of $\pi$", such as $160\pi$ cm³, avoids rounding altogether.
:::

## Capacity {#sec-capacity}

The **capacity** of a container is the volume it can hold, usually of a liquid, and is measured in millilitres (ml) and litres (l). The metric system links the units exactly:

$$
1 \text{ ml} = 1 \text{ cm}^3, \qquad 1 \text{ litre} = 1000 \text{ cm}^3, \qquad 1 \text{ m}^3 = 1000 \text{ litres}.
$$ {#eq-capacity}

A litre is the volume of a cube with edges $10$ cm, since $10 \times 10 \times 10 = 1000$. A cubic metre is a cube with edges $100$ cm, and holds $100 \times 100 \times 100 = 1\,000\,000$ cm³, which is $1000$ litres — enough to fill about five bathtubs. Why these numbers are cubes is the subject of [[area-and-volume/units-of-area-and-volume]].

::: example A swimming pool {#ex-pool}
A swimming pool is $25$ m long and $10$ m wide. The depth increases steadily from $1$ m at the shallow end to $3$ m at the deep end. (a) How many litres of water does it hold when full? (b) It is filled at $20$ litres per second. How long does that take?
::: solution
(a) The pool is a prism lying on its side. Its cross-section is the side view, a trapezium with parallel sides $1$ m and $3$ m that are $25$ m apart:

$$
A = \tfrac{1}{2}(1 + 3) \times 25 = 50 \text{ m}^2.
$$

The length of the prism is the width of the pool, $10$ m, so $V = 50 \times 10 = 500$ m³. Each cubic metre is $1000$ litres, so the pool holds $500\,000$ litres.

(b) $500\,000 \div 20 = 25\,000$ seconds. Divide by $3600$: $25\,000 \div 3600 = 6.94\ldots$ hours, just under $7$ hours.
:::
:::

::: quiz
A fish tank is $50$ cm long, $30$ cm wide and $40$ cm tall. How many litres does it hold when full?
- [ ] $600$ litres
- [x] $60$ litres
- [ ] $6$ litres
- [ ] $6000$ litres
::: solution
$V = 50 \times 30 \times 40 = 60\,000$ cm³. Since $1000$ cm³ $= 1$ litre, that is $60$ litres.
:::
:::

::: application Engines and rainfall
The size of a car engine is given by the total volume swept by its pistons, each of which moves inside a cylinder: $\pi r^2 h$ again. Rainfall is measured as a depth, in millimetres, because the volume of rain that falls on a flat area is a prism: area of ground × depth of rain. $1$ mm of rain on a roof of $100$ m² is $100 \times 0.001 = 0.1$ m³, or $100$ litres of water.
:::

::: history Slices of equal area
The idea behind [[#thm-prism]] — compare solids slice by slice — was turned into a powerful general principle twice. In China, around $500$ AD, Zu Geng, the son of the astronomer Zu Chongzhi, stated that if two solids of the same height have cross-sections of equal area at every level, their volumes are equal, and used it to find the volume of a sphere. In Italy, Bonaventura Cavalieri published the same principle in $1635$; it is now known as **Cavalieri's principle**. It explains, for example, why a stack of coins has the same volume whether it is straight or leaning over.
:::

## Where this leads {#sec-leads}

The next lesson, [[area-and-volume/surface-area]], unfolds the same solids into flat nets to find how much material they are made of. Pyramids, cones and spheres, whose cross-sections shrink, need the new formulas of [[area-and-volume/pyramids-cones-spheres]]. Density links volume to mass ([[ratio-and-proportion/rates-and-compound-measures]]), and in calculus the volume of a solid is found by adding up very thin slices, exactly as in the proof of [[#thm-prism]] ([[integration/definite-integrals]]).

::: summary
- Volume is the number of unit cubes that fill a solid; it is measured in mm³, cm³, m³.
- Cuboid: $V = lwh$; cube: $V = s^3$.
- A prism has the same cross-section all along its length: $V = $ area of cross-section × length.
- Cylinder: $V = \pi r^2 h$, the circle area times the height.
- Find the cross-section area with the right formula first; never just multiply every length in sight.
- Capacity: $1$ cm³ $= 1$ ml, $1000$ cm³ $= 1$ litre, $1$ m³ $= 1000$ litres.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-cuboid level=1 check="100"}
Find the volume of a cuboid $8$ cm long, $5$ cm wide and $2.5$ cm tall, in cm³.
::: solution
$8 \times 5 \times 2.5 = 40 \times 2.5 = 100$ cm³.
:::
:::

::: exercise {#exr-prism level=1 check="108"}
A prism has a cross-section of area $12$ cm² and length $9$ cm. Find its volume in cm³.
::: solution
$V = 12 \times 9 = 108$ cm³.
:::
:::

::: exercise {#exr-cylinder level=1 check="90*pi"}
Find the volume of a cylinder with radius $3$ cm and height $10$ cm, in terms of $\pi$.
::: solution
$V = \pi \times 3^2 \times 10 = 90\pi$ cm³ $\approx 282.7$ cm³.
:::
:::

::: exercise {#exr-tri-prism level=2 check="180"}
A triangular prism is $15$ cm long. Its cross-section is a triangle with base $6$ cm and height $4$ cm. Find its volume in cm³.
::: solution
Cross-section area $= \frac{1}{2} \times 6 \times 4 = 12$ cm², so $V = 12 \times 15 = 180$ cm³.
:::
:::

::: exercise {#exr-cube-edge level=2 check="7"}
A cube has volume $343$ cm³. How long is each edge, in cm?
::: solution
$s^3 = 343$, so $s = \sqrt[3]{343} = 7$ cm, because $7 \times 7 \times 7 = 343$.
:::
:::

::: exercise {#exr-tank level=2 check="942"}
A cylindrical water tank has radius $0.5$ m and height $1.2$ m. How many litres does it hold, to the nearest litre?
::: solution
$V = \pi \times 0.5^2 \times 1.2 = 0.3\pi = 0.94247\ldots$ m³. One cubic metre is $1000$ litres, so the tank holds $942.47\ldots \approx 942$ litres.
:::
:::

::: exercise {#exr-height level=2 check="10"}
A cylinder has volume $250\pi$ cm³ and radius $5$ cm. Find its height in cm.
::: solution
$\pi \times 5^2 \times h = 250\pi$, so $25h = 250$ and $h = 10$ cm.
:::
:::

::: exercise {#exr-pour level=3 check="9.5"}
A cuboid tank $20$ cm by $15$ cm by $10$ cm is full of water. All the water is poured into an empty cylinder of radius $10$ cm. How deep is the water in the cylinder, to $1$ decimal place?
::: hint
The volume of water does not change. Set the cylinder's volume formula equal to it.
:::
::: solution
The water has volume $20 \times 15 \times 10 = 3000$ cm³. In the cylinder it forms a cylinder of radius $10$ cm and depth $d$:

$$
\pi \times 10^2 \times d = 3000, \qquad d = \frac{3000}{100\pi} = \frac{30}{\pi} = 9.549\ldots \text{ cm}.
$$

The water is $9.5$ cm deep to $1$ decimal place.
:::
:::

::: exercise {#exr-pipe level=3 check="1800*pi"}
A metal pipe is $2$ m long. It is a hollow cylinder with outer radius $5$ cm and inner radius $4$ cm. Find the volume of metal, in cm³, in terms of $\pi$.
::: hint
The cross-section is a ring: a large circle with a smaller circle removed. Work in centimetres.
:::
::: solution
The cross-section is a ring of area $\pi \times 5^2 - \pi \times 4^2 = 25\pi - 16\pi = 9\pi$ cm². The length is $2$ m $= 200$ cm, so the volume of metal is $9\pi \times 200 = 1800\pi$ cm³ $\approx 5655$ cm³.
:::
:::

::: exercise {#exr-percent level=3 check="8.9"}
The radius of a cylinder is increased by $10\%$ and its height is decreased by $10\%$. By what percentage does its volume change? Give the increase as a percentage.
::: hint
The new radius is $1.1r$ and the new height is $0.9h$. Substitute into $\pi r^2 h$.
:::
::: solution
The new volume is $\pi (1.1r)^2 (0.9h) = 1.21 \times 0.9 \times \pi r^2 h = 1.089\,\pi r^2 h$. The volume is multiplied by $1.089$, an increase of $8.9\%$. The changes do not cancel out, because the radius is squared.
:::
:::

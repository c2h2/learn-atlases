A factory makes cardboard boxes and metal tins. The volume tells you how much a box holds, but the factory pays for the **outside** of it: the card or the metal that it is made of. A painter covering a garden shed and a baker icing a cake have the same question: what is the total area of all the faces of a solid? In this lesson you will find surface areas by unfolding solids into flat patterns called nets, and you will discover what shape a tin should be to use as little metal as possible.

You will need the area formulas from [[area-and-volume/area-of-polygons]] and [[area-and-volume/circumference-and-area]], and the faces, edges and vertices of solids from [[angles-and-shapes/3d-shapes-and-nets]].

## Nets and surface area {#sec-nets}

::: definition Surface area {#def-surface-area}
The **surface area** of a solid is the total area of all its outside surfaces. For a solid with flat faces it is the sum of the areas of the faces. Like any area, it is measured in square units: cm², m².
:::

::: definition Net {#def-net}
A **net** of a solid is a flat shape that can be folded up along its edges to make the solid, with no overlaps and no gaps. The area of a net equals the surface area of the solid.
:::

A solid usually has many different nets. A cube has $11$ different nets (not counting reflections and rotations of the same net); the cross shape below is the best known. A net is a quick way to make sure that you count **every** face exactly once.

::: widget polygon
points: 2,0; 4,0; 4,4; 6,4; 6,6; 4,6; 4,8; 2,8; 2,6; 0,6; 0,4; 2,4
lengths: true
unit: cm
caption: A net of a cube with edges $2$ cm: six squares of $2 \times 2 = 4$ cm², so the surface area is $6 \times 4 = 24$ cm² — count the grid squares to check. Picture folding it: the bottom square becomes the base, the two side flaps fold up, and the top square folds over as the lid. Drag corners to change the net; does it still fold into a box?
:::

## Cubes and cuboids {#sec-cuboid}

A cuboid has six rectangular faces in three pairs: top and bottom, front and back, left and right. The two faces in each pair are identical.

::: theorem Surface area of a cuboid {#thm-cuboid-sa}
A cuboid with length $l$, width $w$ and height $h$ has surface area

$$
S = 2lw + 2lh + 2wh = 2(lw + lh + wh).
$$ {#eq-cuboid-sa}

In particular a cube with edge $s$ has surface area $6s^2$.
:::

::: proof
The top and bottom are rectangles $l$ by $w$, with area $lw$ each. The front and back are $l$ by $h$, with area $lh$ each. The two ends are $w$ by $h$, with area $wh$ each. Adding all six faces gives $2lw + 2lh + 2wh$. For a cube all six faces are squares of area $s^2$, so the total is $6s^2$.
:::

::: example A cuboid {#ex-cuboid}
Find the surface area of a cuboid $5$ cm by $4$ cm by $3$ cm.
::: solution
Work out one face of each pair, then double:

- $5 \times 4 = 20$ (top and bottom),
- $5 \times 3 = 15$ (front and back),
- $4 \times 3 = 12$ (ends).

$S = 2(20 + 15 + 12) = 2 \times 47 = 94$ cm².
:::
:::

::: example An open box {#ex-open-box}
A box without a lid is $30$ cm long, $20$ cm wide and $10$ cm tall. How much card is needed to make it, ignoring the flaps for gluing?
::: solution
There is one base and four sides, but no top:

$$
\begin{aligned}
\text{base:} &\quad 30 \times 20 = 600 \\
\text{front and back:} &\quad 2 \times 30 \times 10 = 600 \\
\text{two ends:} &\quad 2 \times 20 \times 10 = 400
\end{aligned}
$$

Total: $600 + 600 + 400 = 1600$ cm².
:::
:::

::: warning Do not confuse surface area with volume
For the cuboid in [[#ex-cuboid]], $5 \times 4 \times 3 = 60$ is the **volume**, in cm³. The surface area is a sum of face areas, in cm². The two numbers measure different things and change differently: a cube of edge $6$ cm has volume $216$ cm³ and surface area $6 \times 36 = 216$ cm², but this coincidence happens for no other size of cube.
:::

::: quiz
What is the surface area of a cube with edges $3$ cm?
- [ ] $27$ cm²
- [ ] $9$ cm²
- [x] $54$ cm²
- [ ] $36$ cm²
::: solution
Each face is $3 \times 3 = 9$ cm² and there are $6$ faces: $6 \times 9 = 54$ cm². ($27$ cm³ is the volume.)
:::
:::

## Prisms {#sec-prism}

Unfold a prism, and its net has two copies of the cross-section (the ends) and a row of rectangles (the sides), one for each edge of the cross-section. All the rectangles have the same width, the length of the prism, so together they form one long rectangle.

::: theorem Surface area of a prism {#thm-prism-sa}
A prism whose cross-section has area $A$ and perimeter $p$, and whose length is $l$, has surface area

$$
S = 2A + p\,l.
$$ {#eq-prism-sa}
:::

::: proof
The two ends are copies of the cross-section, with total area $2A$. Each side face is a rectangle whose one side is an edge of the cross-section and whose other side is the length $l$ of the prism. Laid side by side in the net, these rectangles form a single rectangle of length $l$ and width equal to the sum of all the edges of the cross-section, which is its perimeter $p$. So the sides have total area $p\,l$, and the whole surface has area $2A + p\,l$.
:::

For a cuboid, $A = lw$ and $p = 2l + 2w$ with prism length $h$, and the rule gives $2lw + (2l + 2w)h = 2lw + 2lh + 2wh$, which agrees with [[#thm-cuboid-sa]].

::: example A triangular prism {#ex-tri-prism}
A triangular prism is $10$ cm long. Its cross-section is a right-angled triangle with sides $3$ cm, $4$ cm and $5$ cm. Find its surface area.
::: solution
The right angle is between the sides $3$ and $4$, so the triangle has area $A = \frac{1}{2} \times 3 \times 4 = 6$ cm² and perimeter $p = 3 + 4 + 5 = 12$ cm. By [[#thm-prism-sa]]:

$$
S = 2 \times 6 + 12 \times 10 = 12 + 120 = 132 \text{ cm}^2.
$$

You can check with the net: two triangles of $6$ cm², and three rectangles of $3 \times 10$, $4 \times 10$ and $5 \times 10$, total $12 + 30 + 40 + 50 = 132$ cm².
:::
:::

::: example An L-shaped prism {#ex-l-prism}
A step is a prism $10$ cm long whose cross-section is an L-shape: a $6$ cm by $5$ cm rectangle with a $4$ cm by $3$ cm rectangle cut from one corner (the shape in the figure of [[area-and-volume/prisms-and-cylinders]]). Find its surface area.
::: solution
The cross-section has area $6 \times 5 - 4 \times 3 = 30 - 12 = 18$ cm². Its edges, going round, are $6$, $2$, $4$, $3$, $2$ and $5$ cm, so its perimeter is $6 + 2 + 4 + 3 + 2 + 5 = 22$ cm. (An L-shape has the same perimeter as the rectangle around it: $2 \times 6 + 2 \times 5 = 22$.) By [[#thm-prism-sa]]:

$$
S = 2 \times 18 + 22 \times 10 = 36 + 220 = 256 \text{ cm}^2.
$$

Without the rule you would have to find eight separate faces — two L-shapes and six rectangles — and add them; the rule does it in one line.
:::
:::

If you know only two sides of a right-angled cross-section, you may need Pythagoras' theorem ([[geometric-reasoning/pythagoras]]) to find the third side before you can find the perimeter.

## Cylinders {#sec-cylinder}

Take the label off a tin and flatten it: it is a rectangle. Its height is the height $h$ of the tin, and its width is the distance once round the tin, the circumference $2\pi r$. So the net of a cylinder is two circles and one rectangle.

::: theorem Surface area of a cylinder {#thm-cylinder-sa}
A closed cylinder with radius $r$ and height $h$ has

$$
\text{curved surface area} = 2\pi r h, \qquad \text{total surface area} = 2\pi r^2 + 2\pi r h.
$$ {#eq-cylinder-sa}
:::

::: proof
Cut the curved surface along a straight line from top to bottom and unroll it. It becomes a rectangle whose height is $h$ and whose width is the length of the circular edge it was wrapped round, the circumference $2\pi r$ ([[area-and-volume/circumference-and-area#thm-circumference]]). Its area is $2\pi r \times h$. The two circular ends each have area $\pi r^2$. Adding: $2\pi r^2 + 2\pi r h$.

This is the prism rule [[#thm-prism-sa]] with $A = \pi r^2$ and the "perimeter" of the cross-section equal to the circumference $2\pi r$.
:::

::: example A tin {#ex-tin}
A closed tin has radius $4$ cm and height $10$ cm. Find its total surface area, in terms of $\pi$ and to $1$ decimal place.
::: solution
Ends: $2 \times \pi \times 4^2 = 32\pi$. Curved surface: $2\pi \times 4 \times 10 = 80\pi$. Total:

$$
S = 32\pi + 80\pi = 112\pi \approx 351.9 \text{ cm}^2.
$$
:::
:::

::: example A label {#ex-label}
A paper label covers the whole curved surface of a tin of diameter $7$ cm and height $11$ cm. What are the dimensions of the label, to the nearest millimetre?
::: solution
The label is a rectangle. Its height is $11$ cm and its width is the circumference: $\pi d = 7\pi = 21.99\ldots \approx 22.0$ cm. So it is $22.0$ cm by $11$ cm (and its area is $7\pi \times 11 = 77\pi \approx 241.9$ cm²).
:::
:::

::: warning Open or closed?
Read the question carefully. A pipe or a tube has no ends: only $2\pi r h$. A cup or an open tank has one end: $\pi r^2 + 2\pi r h$. A closed tin has both: $2\pi r^2 + 2\pi r h$. A sketch of the net shows at once which pieces are there.
:::

::: quiz
What is the curved surface area of a cylinder with radius $3$ cm and height $7$ cm?
- [x] $42\pi$ cm²
- [ ] $63\pi$ cm²
- [ ] $21\pi$ cm²
- [ ] $60\pi$ cm²
::: solution
$2\pi r h = 2\pi \times 3 \times 7 = 42\pi$ cm². ($63\pi$ is the volume $\pi r^2 h$ in cm³; $60\pi$ is the total surface area, which adds the two ends of $9\pi$ each.)
:::
:::

## The best shape for a tin {#sec-best-tin}

Tins come in many shapes: tall and thin, short and wide. Which uses the least metal for a given volume? Suppose a tin must hold $330$ cm³. Then $\pi r^2 h = 330$, so $h = \frac{330}{\pi r^2}$, and the total surface area is

$$
S = 2\pi r^2 + 2\pi r \times \frac{330}{\pi r^2} = 2\pi r^2 + \frac{660}{r}.
$$

::: widget plot
f: 2*pi*x^2 + 660/x
x: 1, 8
y: 0, 600
labels: S = 2\pi r^2 + 660/r
points: 3.745, 264.36
caption: The surface area of a closed tin holding $330$ cm³, against its radius $r$. A very thin tin ($r$ small) has a huge curved surface; a very wide one has huge ends. The lowest point is at $r \approx 3.74$ cm, where $S \approx 264$ cm². There $h \approx 7.49$ cm: the height equals the diameter.
:::

The graph shows that the best tin is about as tall as it is wide. Real drinks cans are taller than this, partly because they must be easy to hold; with calculus you can prove that the minimum is always where $h = 2r$ ([[differentiation/optimisation]]).

::: application Why small animals lose heat quickly
An animal loses heat through its skin (its surface area) and makes heat in its body (its volume). Cut a cube of edge $2$ into $8$ cubes of edge $1$: the volume is the same, but the surface area doubles, from $24$ to $48$. Small things have far more surface for their volume than large things, which is why a mouse must eat much more for its size than an elephant, and why crushed ice cools a drink faster than one big ice cube.
:::

::: history Dürer's nets
The painter and mathematician Albrecht Dürer published a book on geometry, *Underweysung der Messung* ("Instruction in measurement"), in $1525$. In it he drew solids such as the cube, the regular polyhedra and some new solids of his own unfolded into flat nets, so that readers could cut them out of paper and fold them up. These are among the first printed nets.
:::

## Where this leads {#sec-leads}

The curved surfaces of cones and spheres, which cannot be cut from a flat sheet without stretching (a sphere cannot be flattened at all), are in [[area-and-volume/pyramids-cones-spheres]]. Converting surface areas between cm² and m² is in [[area-and-volume/units-of-area-and-volume]], and how areas and volumes change when a solid is enlarged — area by the square of the scale factor, volume by the cube — is in [[similarity-circles-vectors/similarity]].

::: summary
- Surface area is the total area of all the outside surfaces, in cm² or m²; a net shows every face once.
- Cuboid: $S = 2(lw + lh + wh)$; cube: $S = 6s^2$.
- Prism: $S = 2A + p\,l$ — two ends plus a rectangle of width the perimeter of the cross-section.
- Cylinder: curved surface $2\pi r h$ (it unrolls to a rectangle $2\pi r$ by $h$); total $2\pi r^2 + 2\pi r h$.
- Check whether a solid is open or closed before you add the ends.
- Surface area and volume are different: units cm² and cm³.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-cube level=1 check="150"}
Find the surface area of a cube with edges $5$ cm, in cm².
::: solution
$6 \times 5^2 = 6 \times 25 = 150$ cm².
:::
:::

::: exercise {#exr-cuboid level=1 check="88"}
Find the surface area of a cuboid $6$ cm by $4$ cm by $2$ cm, in cm².
::: solution
$2(6 \times 4 + 6 \times 2 + 4 \times 2) = 2(24 + 12 + 8) = 2 \times 44 = 88$ cm².
:::
:::

::: exercise {#exr-curved level=1 check="42*pi"}
Find the curved surface area of a cylinder with radius $3$ cm and height $7$ cm, in terms of $\pi$.
::: solution
$2\pi r h = 2\pi \times 3 \times 7 = 42\pi$ cm² $\approx 131.9$ cm².
:::
:::

::: exercise {#exr-cyl-total level=2 check="170*pi"}
Find the total surface area of a closed cylinder with radius $5$ cm and height $12$ cm, in terms of $\pi$.
::: solution
Ends: $2\pi \times 5^2 = 50\pi$. Curved surface: $2\pi \times 5 \times 12 = 120\pi$. Total $170\pi$ cm² $\approx 534.1$ cm².
:::
:::

::: exercise {#exr-cube-edge level=2 check="4"}
A cube has surface area $96$ cm². Find the length of its edges, in cm.
::: solution
$6s^2 = 96$, so $s^2 = 16$ and $s = 4$ cm.
:::
:::

::: exercise {#exr-isosceles-prism level=2 check="840"}
A prism is $20$ cm long. Its cross-section is an isosceles triangle with base $10$ cm, equal sides $13$ cm and height $12$ cm. Find its surface area in cm².
::: solution
Cross-section: $A = \frac{1}{2} \times 10 \times 12 = 60$ cm², perimeter $p = 13 + 13 + 10 = 36$ cm. Surface area $= 2 \times 60 + 36 \times 20 = 120 + 720 = 840$ cm².
:::
:::

::: exercise {#exr-shed level=2 check="3"}
The four walls of a shed are painted on the outside. The shed is a cuboid $3$ m long, $2$ m wide and $2.2$ m tall, and has a door of area $1.6$ m² that is not painted. One tin of paint covers $8$ m². How many tins are needed?
::: solution
The four walls: $2 \times 3 \times 2.2 + 2 \times 2 \times 2.2 = 13.2 + 8.8 = 22$ m². Without the door: $22 - 1.6 = 20.4$ m². Tins: $20.4 \div 8 = 2.55$, so $3$ tins are needed.
:::
:::

::: exercise {#exr-cyl-height level=3 check="10"}
A closed cylinder has radius $5$ cm and total surface area $150\pi$ cm². Find its height, in cm.
::: hint
Write the total surface area in terms of $h$ and solve the equation.
:::
::: solution
$2\pi \times 5^2 + 2\pi \times 5 \times h = 150\pi$, that is $50\pi + 10\pi h = 150\pi$. Divide by $10\pi$: $5 + h = 15$, so $h = 10$ cm.
:::
:::

::: exercise {#exr-equal-numbers level=3 check="6"}
For which edge length $s$ (in cm) is the surface area of a cube in cm² the same number as its volume in cm³?
::: hint
Write an equation and divide by $s^2$, which is not zero.
:::
::: solution
We need $6s^2 = s^3$. Since $s > 0$, divide by $s^2$: $s = 6$. A cube of edge $6$ cm has surface area $216$ cm² and volume $216$ cm³. (The equality depends on the units: in millimetres the same cube has surface area $21\,600$ mm² and volume $216\,000$ mm³.)
:::
:::

::: exercise {#exr-cutting level=3 check="3"}
A cube with edges $3$ cm is cut into $27$ small cubes with edges $1$ cm. By what factor is the total surface area of all the small cubes larger than the surface area of the original cube?
::: hint
Find both surface areas. Alternatively, count the new faces created by the cuts.
:::
::: solution
The large cube has surface area $6 \times 9 = 54$ cm². Each small cube has surface area $6$ cm², so all $27$ together have $27 \times 6 = 162$ cm². The factor is $162 \div 54 = 3$. In general, cutting a cube of edge $n$ into unit cubes multiplies the surface area by $n$, while the volume stays the same.
:::
:::

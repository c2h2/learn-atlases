Take an empty cereal box and carefully open it out along its glued edges until it lies flat. You get a strange flat shape made of six rectangles joined together. Fold it back up and it is a box again. Shapes like the box are **three-dimensional** (3D): they have length, width and height, and they take up space. The flat shape they unfold into is called a **net**. In this lesson we count the faces, edges and vertices of 3D shapes, find patterns in the counts, and learn which nets fold up into which shapes.

## Faces, edges and vertices {#sec-fev}

::: definition Faces, edges and vertices {#def-fev}
The flat or curved surfaces of a 3D shape are its **faces**. A line where two faces meet is an **edge**. A corner, where edges meet, is a **vertex** (many **vertices**).
:::

A cube has $6$ square faces. Count its edges: $4$ round the top, $4$ round the bottom and $4$ going up the sides, so $12$ edges. It has $4$ vertices on top and $4$ underneath, so $8$ vertices. A cuboid (a box shape) has the same counts: $6$ faces, $12$ edges and $8$ vertices, but its faces are rectangles.

::: definition Prism and pyramid {#def-prism}
A **prism** is a 3D shape with two identical, parallel end faces that are polygons, joined by rectangles. Cut it anywhere parallel to the ends and you get the same shape as the ends. A prism is named after its ends: a **triangular prism** has triangles at the ends, a **hexagonal prism** hexagons.

A **pyramid** has one polygon face, its **base**, and triangles going up from every side of the base to meet at one point, the **apex**. A pyramid is named after its base: **square-based pyramid**, **triangular-based pyramid** (also called a **tetrahedron**).
:::

A cube and a cuboid are prisms too: their ends are squares or rectangles.

::: example Counting a triangular prism {#ex-tri-prism}
A tent, or a wedge-shaped doorstop, is a triangular prism. Count its faces, edges and vertices.
::: solution
**Faces:** $2$ triangles at the ends and $3$ rectangles round the sides: $2 + 3 = 5$ faces.

**Edges:** $3$ round each triangle, so $3 + 3 = 6$, and $3$ long edges joining the two triangles: $6 + 3 = 9$ edges.

**Vertices:** $3$ corners on each triangle: $3 + 3 = 6$ vertices.
:::
:::

## Patterns in prisms and pyramids {#sec-patterns}

Look at this table. Can you spot patterns?

| shape | faces | edges | vertices |
|---|---|---|---|
| triangular prism | $5$ | $9$ | $6$ |
| cube or cuboid | $6$ | $12$ | $8$ |
| pentagonal prism | $7$ | $15$ | $10$ |
| hexagonal prism | $8$ | $18$ | $12$ |
| tetrahedron | $4$ | $6$ | $4$ |
| square-based pyramid | $5$ | $8$ | $5$ |
| pentagonal pyramid | $6$ | $10$ | $6$ |

::: theorem Counting prisms and pyramids {#thm-count}
If the end faces of a prism have $n$ sides, the prism has $n + 2$ faces, $3 \times n$ edges and $2 \times n$ vertices.

If the base of a pyramid has $n$ sides, the pyramid has $n + 1$ faces, $2 \times n$ edges and $n + 1$ vertices.
:::

::: proof
**Prism.** There are $2$ end faces and one rectangle on each of the $n$ sides: $n + 2$ faces. Each end has $n$ edges, and there are $n$ edges joining the ends, one at each corner: $n + n + n = 3 \times n$ edges. Each end has $n$ corners: $2 \times n$ vertices.

**Pyramid.** There is $1$ base and one triangle on each of its $n$ sides: $n + 1$ faces. The base has $n$ edges, and $n$ more edges go up from its corners to the apex: $2 \times n$ edges. The base has $n$ corners, plus the apex: $n + 1$ vertices.
:::

::: example A hexagonal prism {#ex-hex-prism}
A pencil is shaped like a hexagonal prism (before it is sharpened). How many faces, edges and vertices does it have?
::: solution
A hexagon has $6$ sides, so $n = 6$.

Faces: $6 + 2 = 8$. Edges: $3 \times 6 = 18$. Vertices: $2 \times 6 = 12$.

This matches the table.
:::
:::

Now add the faces and the vertices in each row of the table, and compare with the edges. Something surprising happens.

::: theorem Euler's rule {#thm-euler}
For a prism or a pyramid (and many other shapes with flat faces and no holes),
$$
\text{faces} + \text{vertices} - \text{edges} = 2.
$$ {#eq-euler}
:::

::: proof
Use [[#thm-count]]. For a prism: faces plus vertices is $(n + 2) + 2n = 3n + 2$, and taking away the $3n$ edges leaves $2$. For a pyramid: $(n + 1) + (n + 1) = 2n + 2$, and taking away the $2n$ edges leaves $2$. Mathematicians have shown it is true for many more shapes too, as long as they have no holes through them.
:::

::: example Using Euler's rule {#ex-euler}
A shape with flat faces has $7$ faces and $10$ vertices. How many edges does it have?
::: solution
Faces $+$ vertices $-$ edges $= 2$, so $7 + 10 - \text{edges} = 2$.

$7 + 10 = 17$, and $17 - 15 = 2$, so there are $15$ edges.

(This is a pentagonal prism: it matches the table.)
:::
:::

::: remark Curved shapes
A cylinder, a cone and a sphere have **curved** faces. A cylinder has $2$ flat circles and $1$ curved face, joined along $2$ curved edges. A cone has a flat circle and a curved face meeting along $1$ curved edge, and a point at the top. A sphere has just one curved face. Books do not always agree on how to count these, and Euler's rule is meant for shapes with flat faces.
:::

::: quiz
A 3D shape has $5$ faces, $8$ edges and $5$ vertices. What could it be?
- [ ] a cube
- [ ] a triangular prism
- [x] a square-based pyramid
::: solution
A square-based pyramid has $n = 4$: $4 + 1 = 5$ faces, $2 \times 4 = 8$ edges and $4 + 1 = 5$ vertices. A cube has $6$, $12$, $8$ and a triangular prism $5$, $9$, $6$.
:::
:::

## Nets {#sec-nets}

::: definition Net {#def-net}
A **net** of a 3D shape is a flat shape that can be cut out and folded up, along its lines, to make the 3D shape with no gaps and no faces overlapping.
:::

A net of a shape has one piece for each face. So a net of a cube is made of $6$ squares, and a net of a triangular prism of $2$ triangles and $3$ rectangles.

::: widget polygon
points: 2,0; 4,0; 4,2; 8,2; 8,4; 4,4; 4,6; 2,6; 2,4; 0,4; 0,2; 2,2
caption: The outline of a net of a cube: $6$ squares in a cross shape (the figure only sees the outline, a shape with $12$ sides, and has no fold lines). Picture the long row of $4$ squares wrapping round to make the four sides of the cube, and the two squares sticking out folding up to make the top and the bottom. Drag a corner: most changes stop it being a net.
:::

::: example Will it fold? {#ex-fold}
Four squares are in a row. Net A has one more square above the second square of the row and one below the third. Net B has one more square above the first square and one above the second. Which of them is a net of a cube?
::: solution
In both, the row of $4$ squares wraps round to make the four sides of the cube.

**Net A:** the square above folds over to make the top, and the square below folds under to make the bottom. Every face is covered once, so A **is** a net of a cube.

**Net B:** both extra squares are on the same side of the row, so both fold over to the top. They overlap there, and the bottom is left open. B is **not** a net of a cube.
:::
:::

::: warning Six squares is not enough
Every net of a cube has $6$ squares, but not every arrangement of $6$ squares is a net. If two squares fold onto the same face, the cube has a gap somewhere else. Always imagine the folding, or better, cut it out and try. A cube has exactly $11$ different nets.
:::

::: quiz
Which pieces make a net of a square-based pyramid?
- [ ] $1$ square and $3$ triangles
- [x] $1$ square and $4$ triangles
- [ ] $2$ squares and $4$ triangles
::: solution
A square-based pyramid has $5$ faces: the square base and one triangle on each of its $4$ sides. A net has one piece for each face, so it is $1$ square and $4$ triangles, usually drawn with a triangle on each side of the square, like a star.
:::
:::

::: widget polygon
points: 0,0; 4,0; 6,-3.5; 8,0; 12,0; 12,6; 8,6; 6,9.5; 4,6; 0,6
caption: The outline of a net of a triangular prism: three rectangles in a row, with a triangle on the top and the bottom of the middle one. Imagine the outer rectangles folding round to meet, and the triangles folding in to close the ends. How many faces does the prism have? Check the table.
:::

::: application Packaging
Every cardboard box, from a pizza box to a toothpaste carton, starts as a flat net printed and cut from a big sheet of card. Designers try to fit as many nets as possible on each sheet and add small flaps for glue. The area of the net is the amount of card the box needs, its **surface area** ([[area-and-volume/surface-area]]).
:::

::: history Dürer's nets
The German artist **Albrecht Dürer** was also a keen mathematician. In a book about measuring and drawing, published in $1525$, he showed solid shapes unfolded flat, so that readers could copy the nets, cut them out and fold them up into models. More than $200$ years later, the Swiss mathematician **Leonhard Euler** wrote about the rule that faces plus vertices take away edges always makes $2$.
:::

::: note For parents and teachers
Real shapes are essential here: count faces, edges and vertices on boxes, tins and building blocks, ticking each one off with a pen. Children often count an edge twice or miss the hidden ones at the back, so the patterns in [[#thm-count]] are a good way to check. Cut up cereal boxes to see real nets, and draw cube nets on squared paper to fold and test. Making a prism or pyramid from straws and modelling clay shows the edges and vertices clearly. Next: [[angles-and-shapes/coordinates]].
:::

## Where this leads {#sec-leads}

The volume of cuboids is in [[measurement/volume]]. In secondary school, nets help to find the surface area of prisms ([[area-and-volume/surface-area]]), and the volumes of prisms, cylinders, pyramids and cones are in [[area-and-volume/prisms-and-cylinders]] and [[area-and-volume/pyramids-cones-spheres]]. Puzzles about building with cubes and seeing them from different sides are in [[olympiad-counting-logic/cubes-and-views]].

::: summary
- 3D shapes have **faces**, **edges** (where two faces meet) and **vertices** (corners).
- A cube or cuboid has $6$ faces, $12$ edges and $8$ vertices.
- A **prism** whose ends have $n$ sides has $n + 2$ faces, $3n$ edges and $2n$ vertices.
- A **pyramid** whose base has $n$ sides has $n + 1$ faces, $2n$ edges and $n + 1$ vertices.
- **Euler's rule:** faces $+$ vertices $-$ edges $= 2$ for shapes with flat faces and no holes.
- A **net** is a flat shape that folds up into the 3D shape, with one piece for each face; not every set of six squares is a net of a cube.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-cube-v level=1 check="8"}
How many vertices does a cube have?
::: solution
$4$ on the top and $4$ on the bottom: $8$ vertices.
:::
:::

::: exercise {#exr-cube-e level=1 check="12"}
How many edges does a cube have?
::: solution
$4$ round the top, $4$ round the bottom and $4$ going up the sides: $4 + 4 + 4 = 12$ edges.
:::
:::

::: exercise {#exr-tri-faces level=1 check="5"}
How many faces does a triangular prism have?
::: solution
$2$ triangular ends and $3$ rectangles: $5$ faces.
:::
:::

::: exercise {#exr-pent-edges level=2 check="15"}
How many edges does a pentagonal prism have?
::: solution
The ends are pentagons, so $n = 5$. A prism has $3 \times n$ edges: $3 \times 5 = 15$. ($5$ round each end and $5$ joining them.)
:::
:::

::: exercise {#exr-oct-pyramid level=2 check="9"}
How many vertices does a pyramid with an octagon for its base have?
::: solution
The base has $8$ corners, and there is one apex: $8 + 1 = 9$ vertices.
:::
:::

::: exercise {#exr-euler level=2 check="12"}
A shape with flat faces has $6$ faces and $8$ vertices. Use Euler's rule to find how many edges it has.
::: solution
Faces $+$ vertices $-$ edges $= 2$: $6 + 8 = 14$, and $14 - 12 = 2$, so it has $12$ edges. (A cube or cuboid fits.)
:::
:::

::: exercise {#exr-prism-21 level=3 check="9"}
A prism has $21$ edges. How many faces does it have?
::: hint
A prism whose ends have $n$ sides has $3 \times n$ edges.
:::
::: solution
$3 \times n = 21$, so $n = 7$: the ends are heptagons. The prism has $n + 2 = 7 + 2 = 9$ faces. Check with Euler's rule: it has $2 \times 7 = 14$ vertices, and $9 + 14 - 21 = 2$.
:::
:::

::: exercise {#exr-pyramid-10 level=3 check="6"}
A pyramid has $10$ edges. How many vertices does it have?
::: hint
A pyramid whose base has $n$ sides has $2 \times n$ edges.
:::
::: solution
$2 \times n = 10$, so $n = 5$: it is a pentagonal pyramid. It has $n + 1 = 6$ vertices: $5$ round the base and the apex.
:::
:::

::: exercise {#exr-net-area level=3 check="62"}
A cuboid is $5$ cm long, $3$ cm wide and $2$ cm high. What is the area of its net, in square centimetres?
::: hint
The net has $6$ rectangles in $3$ matching pairs: top and bottom, front and back, the two ends.
:::
::: solution
Top and bottom: $5 \times 3 = 15$ cm² each, so $30$ cm².

Front and back: $5 \times 2 = 10$ cm² each, so $20$ cm².

The two ends: $3 \times 2 = 6$ cm² each, so $12$ cm².

Total: $30 + 20 + 12 = 62$ cm².
:::
:::

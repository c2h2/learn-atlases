Bees build their honeycombs from hexagons, bathroom floors are often tiled with squares, and a football is stitched together from pentagons and hexagons. Why hexagons, and why do squares fit together so well while regular pentagons leave gaps? The answer lies in the angles at the corners of these shapes. In this lesson you will find the angles of any polygon — without a protractor, from the angle sum of a triangle — and use them to see which regular polygons can cover a floor.

You will need the angle sum of a triangle and the angle facts from [[geometric-reasoning/parallel-lines]], and the names of polygons from [[angles-and-shapes/polygons]].

## Polygons and their angles {#sec-polygons}

::: definition Polygon {#def-polygon}
A **polygon** is a flat shape bounded by straight sides that join end to end, with no two sides crossing. A polygon with $n$ sides has $n$ corners, called **vertices** (one vertex, two vertices). It is **convex** if every interior angle is less than $180°$; otherwise it has at least one reflex angle and is called **concave**.
:::

Polygons are named by their number of sides: triangle ($3$), quadrilateral ($4$), pentagon ($5$), hexagon ($6$), heptagon ($7$), octagon ($8$), nonagon ($9$), decagon ($10$), dodecagon ($12$). For other numbers we say "a $15$-sided polygon" or "a $15$-gon".

::: definition Interior and exterior angles {#def-int-ext}
The **interior angle** at a vertex of a polygon is the angle inside the shape between the two sides that meet there. If one of those sides is extended beyond the vertex, the angle between the extension and the other side is the **exterior angle** at that vertex.
:::

At each vertex, the interior angle and the exterior angle lie on a straight line, so

$$
\text{interior angle} + \text{exterior angle} = 180°.
$$ {#eq-int-ext}

The exterior angle measures how far you **turn** at that corner if you walk round the edge of the polygon.

## The interior angle sum {#sec-interior}

Choose one vertex of a convex polygon and draw all the diagonals from it. They cut the polygon into triangles. A quadrilateral is cut into $2$ triangles, a pentagon into $3$, a hexagon into $4$: always two fewer than the number of sides.

::: theorem Interior angle sum {#thm-interior-sum}
The interior angles of a polygon with $n$ sides add up to

$$
(n - 2) \times 180°.
$$ {#eq-interior-sum}
:::

::: proof
Take a convex polygon with vertices $V_1, V_2, \dots, V_n$ and draw the diagonals from $V_1$ to every other vertex that is not already joined to it by a side, that is, to $V_3, V_4, \dots, V_{n-1}$. There are $n - 3$ diagonals, and they cut the polygon into $n - 2$ triangles: $V_1V_2V_3$, $V_1V_3V_4$, …, $V_1V_{n-1}V_n$.

The angles of these triangles fit together exactly into the interior angles of the polygon: at $V_1$ the angles of all the triangles together make up the polygon's angle, and at each other vertex the angles of the one or two triangles there make up the polygon's angle. Each triangle's angles add up to $180°$ ([[geometric-reasoning/parallel-lines#thm-triangle-sum]]), so the interior angles of the polygon add up to $(n - 2) \times 180°$.

(The formula holds for concave polygons too: every polygon can be cut into $n - 2$ triangles by diagonals that lie inside it, though not always from one vertex.)
:::

| polygon | $n$ | triangles | interior angle sum |
|---|---|---|---|
| triangle | $3$ | $1$ | $180°$ |
| quadrilateral | $4$ | $2$ | $360°$ |
| pentagon | $5$ | $3$ | $540°$ |
| hexagon | $6$ | $4$ | $720°$ |
| octagon | $8$ | $6$ | $1080°$ |
| decagon | $10$ | $8$ | $1440°$ |

::: widget polygon
points: 0,0; 6,0; 7,3; 4,6; 0,4
angles: true
caption: Drag the corners of this pentagon. The interior angles change, but their sum stays at $540°$ as long as the sides do not cross. Make one angle reflex (a concave pentagon): the sum is still $540°$.
:::

::: example A missing angle in a pentagon {#ex-pentagon}
Four of the interior angles of a pentagon are $95°$, $110°$, $120°$ and $100°$. Find the fifth angle.
::: solution
The interior angles of a pentagon add up to $(5 - 2) \times 180° = 540°$ ([[#thm-interior-sum]]). The four known angles add up to $95 + 110 + 120 + 100 = 425$ degrees, so the fifth angle is

$$
540° - 425° = 115°.
$$
:::
:::

::: example Finding the number of sides {#ex-number-sides}
The interior angles of a polygon add up to $1980°$. How many sides does it have?
::: solution
Solve $(n - 2) \times 180 = 1980$. Divide by $180$: $n - 2 = 11$, so $n = 13$. The polygon has $13$ sides.

If the sum had been $2000°$, we would get $n - 2 = 11.1\ldots$, which is not a whole number — so no polygon has interior angles adding up to $2000°$. Every possible sum is a multiple of $180°$.
:::
:::

::: warning Count the triangles from one vertex
A tempting wrong proof draws all the diagonals of a hexagon from its centre, making $6$ triangles, and concludes the sum is $6 \times 180° = 1080°$. But the triangles' angles at the centre are not angles of the hexagon: they make a full turn of $360°$, which must be taken away. $1080° - 360° = 720°$, the right answer. Triangles from one vertex avoid this trap, because every angle of every triangle is part of a polygon angle.
:::

## The exterior angle sum {#sec-exterior}

Imagine walking all the way round the edge of a polygon, starting in the middle of one side. At each corner you turn through the exterior angle. When you are back where you started, you face the same way as at the start, so you have turned through exactly one full turn.

::: theorem Exterior angle sum {#thm-exterior-sum}
The exterior angles of any convex polygon, one at each vertex, add up to $360°$.
:::

::: proof
At each of the $n$ vertices, the interior and exterior angles add up to $180°$ ([[#eq-int-ext]]). So all the interior and exterior angles together add up to $n \times 180°$. The interior angles alone add up to $(n - 2) \times 180°$ by [[#thm-interior-sum]]. Therefore the exterior angles add up to

$$
n \times 180° - (n - 2) \times 180° = 2 \times 180° = 360°.
$$
:::

The striking thing is that the answer does not depend on $n$: a triangle and a hundred-sided polygon both have exterior angles adding up to $360°$. For many problems the exterior angles are quicker to use than the interior ones.

::: quiz
The interior angles of a convex hexagon add up to $720°$. What do its exterior angles add up to?
- [ ] $720°$
- [ ] $1080°$
- [x] $360°$
- [ ] $540°$
::: solution
The exterior angles of every convex polygon add up to $360°$. Check: $6 \times 180° - 720° = 360°$.
:::
:::

## Regular polygons {#sec-regular}

::: definition Regular polygon {#def-regular}
A polygon is **regular** if all its sides are equal and all its interior angles are equal.
:::

Both conditions are needed. A rhombus that is not a square has equal sides but unequal angles; a rectangle that is not a square has equal angles but unequal sides.

::: theorem Angles of a regular polygon {#thm-regular}
In a regular polygon with $n$ sides,

$$
\text{each exterior angle} = \frac{360°}{n}, \qquad \text{each interior angle} = 180° - \frac{360°}{n} = \frac{(n - 2) \times 180°}{n}.
$$
:::

::: proof
The $n$ exterior angles are equal (each is $180°$ minus an interior angle, and the interior angles are equal) and add up to $360°$ ([[#thm-exterior-sum]]), so each is $\frac{360°}{n}$. Each interior angle is then $180° - \frac{360°}{n}$ by [[#eq-int-ext]]; writing this over a common denominator gives $\frac{180n - 360}{n} = \frac{(n - 2) \times 180}{n}$ degrees, which is the interior angle sum shared equally among the $n$ corners.
:::

::: widget polygon
sides: 8
angles: true
symmetry: true
caption: A regular octagon: each interior angle is $135°$ and each exterior angle is $45°$. Change the number of sides from $3$ to $12$. As $n$ grows the exterior angle $\frac{360°}{n}$ shrinks and the interior angle gets closer to $180°$ — the polygon looks more and more like a circle. A regular $n$-gon also has $n$ lines of symmetry.
:::

::: example Angles of a regular decagon {#ex-decagon}
Find the exterior and interior angles of a regular decagon.
::: solution
A decagon has $10$ sides. Each exterior angle is $\frac{360°}{10} = 36°$, and each interior angle is $180° - 36° = 144°$. Check with the sum: $10 \times 144° = 1440° = 8 \times 180°$.
:::
:::

::: example From the angle to the number of sides {#ex-from-angle}
(a) Each interior angle of a regular polygon is $162°$. How many sides does it have? (b) Is there a regular polygon whose interior angles are each $130°$?
::: solution
(a) Each exterior angle is $180° - 162° = 18°$. The exterior angles add up to $360°$, so there are $\frac{360}{18} = 20$ of them: the polygon has $20$ sides.

(b) The exterior angle would be $180° - 130° = 50°$, and the number of sides would be $\frac{360}{50} = 7.2$. That is not a whole number, so there is no such regular polygon.
:::
:::

Going through the exterior angle is the quickest route in both directions: the exterior angle of a regular polygon must divide exactly into $360°$.

::: quiz
Each exterior angle of a regular polygon is $40°$. What is each interior angle, and how many sides does the polygon have?
- [ ] $140°$, $8$ sides
- [x] $140°$, $9$ sides
- [ ] $40°$, $9$ sides
- [ ] $320°$, $9$ sides
::: solution
Interior angle $= 180° - 40° = 140°$. Number of sides $= \frac{360}{40} = 9$: a regular nonagon.
:::
:::

## Tessellations {#sec-tessellations}

A **tessellation** is a pattern of shapes that covers a flat surface with no gaps and no overlaps. Where the corners of the shapes meet at a point, their angles must add up to exactly $360°$.

::: theorem Regular tessellations {#thm-tessellation}
Copies of one regular polygon, meeting corner to corner, tessellate the plane only for the equilateral triangle, the square and the regular hexagon.
:::

::: proof
If $k$ copies meet at each corner point, then $k$ times the interior angle is $360°$, so the interior angle must divide exactly into $360°$. Also the interior angle is at least $60°$ (for $n = 3$) and less than $180°$, so $k$ is $3$, $4$, $5$ or $6$, and the interior angle is $120°$, $90°$, $72°$ or $60°$.

The interior angle $180° - \frac{360°}{n}$ is $60°$ when $n = 3$, $90°$ when $n = 4$ and $120°$ when $n = 6$. An angle of $72°$ would need $\frac{360°}{n} = 108°$, so $n = \frac{10}{3}$, which is not a whole number. So only $n = 3$, $4$ and $6$ are possible, and triangles, squares and hexagons do tessellate. A regular pentagon, with interior angle $108°$, cannot: three copies leave a gap of $360° - 324° = 36°$, and four would overlap.
:::

::: application Why bees use hexagons
Of the three regular polygons that tessellate, the hexagon encloses the most area for a given perimeter, so a honeycomb of hexagonal cells holds the most honey for the least wax. That this is the best of *all* ways to divide a plane into equal cells was proved only in $1999$, by Thomas Hales.
:::

Mixtures of regular polygons can tessellate too, if the angles at each point add up to $360°$.

::: example Octagons and squares {#ex-octagon-square}
Floor tiles often use regular octagons with small squares in the gaps. Show that two regular octagons and one square fit exactly around a point.
::: solution
Each interior angle of a regular octagon is $180° - \frac{360°}{8} = 180° - 45° = 135°$, and the square's angle is $90°$. Around the point: $135° + 135° + 90° = 360°$. So they fit with no gap and no overlap.
:::
:::

::: history Tilings in art and science
Craftsmen in the Islamic world decorated walls and floors with intricate tilings of stars and polygons, as in the Alhambra palace in Granada. The first systematic mathematical study of tilings by regular polygons was made by Johannes Kepler in his book *Harmonices Mundi* ($1619$), where he described the three regular tessellations of [[#thm-tessellation]] and the tilings that mix several kinds of regular polygon, such as octagons with squares.
:::

## Where this leads {#sec-leads}

Regular polygons are drawn exactly in [[geometric-reasoning/constructions]], and their symmetries are rotations and reflections, studied in [[geometric-reasoning/transformations]]. To find their areas you will need trigonometry ([[trigonometry/right-angled-triangles]]). Harder problems that combine polygon angles with isosceles triangles are in [[olympiad-geometry-1/angle-chasing]].

::: summary
- Interior angle $+$ exterior angle $= 180°$ at every vertex.
- The interior angles of an $n$-sided polygon add up to $(n - 2) \times 180°$: diagonals from one vertex cut it into $n - 2$ triangles.
- The exterior angles of a convex polygon add up to $360°$, whatever $n$ is.
- A regular polygon has equal sides and equal angles; each exterior angle is $\frac{360°}{n}$, each interior angle $180° - \frac{360°}{n}$.
- To find $n$ from an angle, find the exterior angle and divide it into $360°$; if it does not divide exactly, there is no such regular polygon.
- Shapes tessellate at a point when the angles there add up to $360°$; of the regular polygons alone, only triangles, squares and hexagons do.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-octagon-sum level=1 check="1080"}
Find the sum of the interior angles of an octagon, in degrees.
::: solution
$(8 - 2) \times 180° = 6 \times 180° = 1080°$.
:::
:::

::: exercise {#exr-decagon-ext level=1 check="150"}
Find each interior angle of a regular dodecagon ($12$ sides), in degrees.
::: solution
Each exterior angle is $\frac{360°}{12} = 30°$, so each interior angle is $180° - 30° = 150°$.
:::
:::

::: exercise {#exr-pent-missing level=1 check="115"}
A pentagon has interior angles $100°$, $110°$, $95°$, $120°$ and $x°$. Find $x$.
::: solution
The angles add up to $540°$. $100 + 110 + 95 + 120 = 425$, so $x = 540 - 425 = 115$.
:::
:::

::: exercise {#exr-156 level=2 check="15"}
Each interior angle of a regular polygon is $156°$. How many sides does it have?
::: solution
Each exterior angle is $180° - 156° = 24°$, so the number of sides is $\frac{360}{24} = 15$.
:::
:::

::: exercise {#exr-sum-2340 level=2 check="15"}
The interior angles of a polygon add up to $2340°$. How many sides does it have?
::: solution
$(n - 2) \times 180 = 2340$ gives $n - 2 = 13$, so $n = 15$.
:::
:::

::: exercise {#exr-hexagon-eq level=2 check="145"}
The interior angles of a hexagon are $x°$, $(x + 10)°$, $(x + 20)°$, $(x + 30)°$, $(x + 40)°$ and $(x + 50)°$. Find the largest angle, in degrees.
::: solution
The angles of a hexagon add up to $720°$: $6x + 150 = 720$, so $6x = 570$ and $x = 95$. The largest angle is $x + 50 = 145°$. (All six angles, $95°$ to $145°$, are less than $180°$, so the hexagon is convex.)
:::
:::

::: exercise {#exr-three-polygons level=2 check="12"}
A square, a regular hexagon and a third regular polygon fit exactly around a point, corner to corner. How many sides does the third polygon have?
::: solution
The square's angle is $90°$ and the hexagon's is $120°$, leaving $360° - 210° = 150°$. A regular polygon with interior angle $150°$ has exterior angle $30°$, so it has $\frac{360}{30} = 12$ sides: a regular dodecagon.
:::
:::

::: exercise {#exr-pentagon-diag level=3 check="36"}
$ABCDE$ is a regular pentagon. Find the angle $CAD$ between the diagonals $AC$ and $AD$, in degrees.
::: hint
Triangle $ABC$ is isosceles, because $AB = BC$.
:::
::: solution
Each interior angle of a regular pentagon is $108°$. In triangle $ABC$, $AB = BC$ and $\angle ABC = 108°$, so the base angles are $\angle BAC = \angle BCA = \frac{180° - 108°}{2} = 36°$. In the same way, in triangle $AED$, $\angle EAD = 36°$. The interior angle at $A$ is made of three parts, $\angle BAC + \angle CAD + \angle DAE = 108°$, so

$$
\angle CAD = 108° - 36° - 36° = 36°.
$$

The two diagonals split the angle at $A$ into three equal angles of $36°$.
:::
:::

::: exercise {#exr-acute level=3}
Prove that a convex polygon has at most three acute interior angles.
::: hint
If an interior angle is acute, what can you say about the exterior angle at that vertex?
:::
::: solution
If an interior angle is acute (less than $90°$), the exterior angle at that vertex is $180°$ minus it, which is more than $90°$. Suppose a convex polygon had four or more acute interior angles. Then four of its exterior angles would each be more than $90°$, adding up to more than $360°$. The other exterior angles of a convex polygon are positive, so the sum of all the exterior angles would be more than $360°$. This contradicts [[#thm-exterior-sum]]. So a convex polygon has at most three acute angles. (A triangle with three acute angles shows that three is possible.)
:::
:::

::: exercise {#exr-ratio-polygons level=3 check="10"}
Regular polygon $P$ has $n$ sides, and regular polygon $Q$ has $2n$ sides. Each interior angle of $Q$ is $\frac{9}{8}$ of each interior angle of $P$. Find $n$.
::: hint
Write both interior angles in terms of $n$ and form an equation.
:::
::: solution
The interior angles are $180 - \frac{360}{n}$ and $180 - \frac{360}{2n} = 180 - \frac{180}{n}$ degrees. So

$$
180 - \frac{180}{n} = \frac{9}{8}\left(180 - \frac{360}{n}\right).
$$

Multiply both sides by $8n$: $1440n - 1440 = 9(180n - 360) = 1620n - 3240$. So $1800 = 180n$ and $n = 10$.

Check: a regular decagon has interior angle $144°$, a regular $20$-gon has $162°$, and $\frac{9}{8} \times 144 = 162$. ✓ So $n = 10$.
:::
:::

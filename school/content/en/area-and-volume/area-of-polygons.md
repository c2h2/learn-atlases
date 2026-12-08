A school wants to lay new turf on a field shaped like a trapezium, and a family wants to paint a wall with a triangular gable at the top. To order the right amount of turf or paint, they need the **area** — how much flat surface the shape covers. For a rectangle you multiply the length by the width. But what about a triangle, a slanted parallelogram or a trapezium? In this lesson you will see that every one of their area formulas comes from the rectangle, by cutting shapes up and moving the pieces around, and you will use the formulas to find the areas of shapes built from several pieces.

You will need the area of a rectangle from [[measurement/area]] and the names of quadrilaterals from [[angles-and-shapes/polygons]].

## Area and the rectangle {#sec-rectangle}

::: definition Area {#def-area}
The **area** of a flat shape is the number of unit squares needed to cover it exactly, with no gaps and no overlaps (pieces of squares count as fractions of a square). Areas are measured in **square units**: square centimetres (cm²), square metres (m²), square kilometres (km²) and so on. A square centimetre is the area of a square with sides $1$ cm.
:::

Two facts about area make all the formulas in this lesson work:

- **Cutting and moving.** If a shape is cut into pieces and the pieces are moved (slid, turned or flipped) and put together again without overlapping, the area does not change.
- **Adding.** The area of a shape made of non-overlapping pieces is the sum of the areas of the pieces.

::: theorem Area of a rectangle {#thm-rectangle}
A rectangle with length $l$ and width $w$ has area

$$
A = l \times w.
$$ {#eq-rectangle}

In particular a square with side $s$ has area $s^2$.
:::

::: proof
When $l$ and $w$ are whole numbers, the rectangle is covered by $w$ rows of unit squares with $l$ squares in each row, so there are $l \times w$ squares. When the sides are fractions or decimals, use a smaller unit: a rectangle $2.5$ cm by $1.5$ cm is $25$ mm by $15$ mm and contains $25 \times 15 = 375$ squares of side $1$ mm. A hundred of these make $1$ cm², so its area is $3.75$ cm², which is again $2.5 \times 1.5$.
:::

::: widget array
rows: 4
cols: 6
max: 12
split: 0
caption: Think of each dot as the centre of a square $1$ cm by $1$ cm. A rectangle $6$ cm long and $4$ cm wide holds $4$ rows of $6$ squares, so its area is $4 \times 6 = 24$ cm². Change the rows and columns, and press "Turn round": the rectangle turned on its side has the same area.
:::

## Parallelograms {#sec-parallelogram}

A rectangle is a parallelogram whose corners are right angles. A general parallelogram leans over, so its sides are no longer at right angles. Its area depends on how far apart the parallel sides are, not on the length of the slanting sides.

::: definition Base and perpendicular height {#def-height}
Choose one side of a parallelogram as its **base**. The **perpendicular height** is the distance between the base and the opposite side, measured at right angles to the base. For a triangle, the perpendicular height for a chosen base is the distance from the opposite vertex to the line containing the base, measured at right angles to it.
:::

::: theorem Area of a parallelogram {#thm-parallelogram}
A parallelogram with base $b$ and perpendicular height $h$ has area

$$
A = b \times h.
$$ {#eq-parallelogram}
:::

::: proof
Draw the perpendicular height from one end of the top side down to the base. It cuts off a right-angled triangle at one end of the parallelogram. Slide this triangle across to the other end: it fits exactly into the gap there, because the two slanting sides are parallel and equal in length. The pieces now form a rectangle with length $b$ (the base did not change) and width $h$. Cutting and moving does not change area, so the parallelogram has area $b \times h$.
:::

::: widget polygon
points: 0,0; 6,0; 8,3; 2,3
lengths: true
unit: cm
caption: A parallelogram with base $6$ cm and height $3$ cm. Drag the two top corners sideways by the same amount, keeping them on the same grid line. The slanting sides get longer or shorter, but the base and the height stay the same, so the area stays $6 \times 3 = 18$ cm² — count the squares to check.
:::

::: example A slanting parallelogram {#ex-parallelogram}
A parallelogram has base $9$ cm, slanting sides $6$ cm and perpendicular height $5$ cm. Find its area.
::: solution
Use the base and the height that is perpendicular to it ([[#thm-parallelogram]]):

$$
A = b \times h = 9 \times 5 = 45 \text{ cm}^2.
$$

The slanting side of $6$ cm is not needed. (It is useful for the perimeter: $2 \times 9 + 2 \times 6 = 30$ cm.)
:::
:::

::: warning Use the perpendicular height, not the slant
A common mistake is to multiply the base by the slanting side: $9 \times 6 = 54$ cm² in [[#ex-parallelogram]]. That would be the area of a rectangle with sides $9$ and $6$; leaning it over makes it lower, so the area goes down. The height in every area formula in this lesson is measured **at right angles** to the base.
:::

::: quiz
A parallelogram has base $8$ cm, slanting sides $5$ cm and perpendicular height $4$ cm. What is its area?
- [ ] $40$ cm²
- [x] $32$ cm²
- [ ] $20$ cm²
- [ ] $26$ cm²
::: solution
$A = b \times h = 8 \times 4 = 32$ cm². The $5$ cm slanting side is not used. ($40$ comes from multiplying by the slant; $26$ is the perimeter.)
:::
:::

## Triangles {#sec-triangle}

::: theorem Area of a triangle {#thm-triangle}
A triangle with base $b$ and perpendicular height $h$ has area

$$
A = \tfrac{1}{2} \times b \times h.
$$ {#eq-triangle}
:::

::: proof
Make a copy of the triangle, turn it through half a turn and place it against the original along one of the other two sides. The two triangles together form a parallelogram: its opposite sides are equal, because each pair is made of matching sides of the two copies. The parallelogram has the same base $b$ and the same height $h$ as the triangle, so its area is $b \times h$ ([[#thm-parallelogram]]). The two copies have equal areas, so the triangle is half of it: $\frac{1}{2} b h$.
:::

Any side of a triangle can be the base, as long as the height goes with it. For an obtuse-angled triangle the height may fall **outside** the triangle: you extend the base and measure from the top vertex at right angles to the extended line. The proof still works, because two copies still make a parallelogram with the same base and height.

::: example Two triangles {#ex-triangles}
(a) A triangle has base $12$ cm and perpendicular height $7$ cm. Find its area.
(b) An obtuse-angled triangle has base $6$ cm. Its top vertex is $4$ cm above the extended base, beyond one end of it. Find its area.
::: solution
(a) $A = \frac{1}{2} \times 12 \times 7 = \frac{1}{2} \times 84 = 42$ cm².

(b) The height is still $4$ cm, even though it lies outside the triangle, so $A = \frac{1}{2} \times 6 \times 4 = 12$ cm².
:::
:::

::: example Working backwards {#ex-backwards}
A triangle has area $36$ cm² and base $9$ cm. Find its perpendicular height.
::: solution
Substitute into the formula and solve:

$$
\begin{aligned}
\tfrac{1}{2} \times 9 \times h &= 36 \\
4.5 h &= 36 \\
h &= 8 \text{ cm}.
\end{aligned}
$$

Check: $\frac{1}{2} \times 9 \times 8 = 36$. ✓
:::
:::

::: intuition Triangles with the same base and height
Keep the base of a triangle fixed and slide the top vertex along a line parallel to the base. The triangle changes shape — it can become tall and thin or long and leaning — but its height does not change, so its area does not change either. This simple fact is the key to many puzzles in [[olympiad-geometry-1/area-methods]].
:::

## Trapezia {#sec-trapezium}

A **trapezium** is a quadrilateral with one pair of parallel sides. (The plural is trapezia.) Call the parallel sides $a$ and $b$ and the distance between them $h$.

::: theorem Area of a trapezium {#thm-trapezium}
A trapezium with parallel sides $a$ and $b$ and perpendicular height $h$ (the distance between the parallel sides) has area

$$
A = \tfrac{1}{2}(a + b)\,h.
$$ {#eq-trapezium}
:::

::: proof
Make a copy of the trapezium, turn it through half a turn and fit it against the original along one of the slanting sides, so that the side $a$ of the copy lines up with the side $b$ of the original. The two trapezia together form a parallelogram with base $a + b$ and height $h$, whose area is $(a + b)h$ ([[#thm-parallelogram]]). Each trapezium is half of it, so its area is $\frac{1}{2}(a + b)h$.
:::

In words: **add the parallel sides, halve, and multiply by the height.** The number $\frac{1}{2}(a + b)$ is the mean of the two parallel sides, so a trapezium has the same area as a rectangle of the same height whose length is the average of the two parallel sides.

::: example A trapezium-shaped field {#ex-field}
A field is a trapezium. Its parallel sides are $80$ m and $140$ m, and they are $50$ m apart. Turf costs £3 per square metre. How much does it cost to turf the field?
::: solution
The area is

$$
A = \tfrac{1}{2}(80 + 140) \times 50 = \tfrac{1}{2} \times 220 \times 50 = 110 \times 50 = 5500 \text{ m}^2.
$$

The cost is $5500 \times £3 = £16\,500$.
:::
:::

::: quiz
A trapezium has parallel sides $5$ cm and $9$ cm and height $4$ cm. What is its area?
- [ ] $56$ cm²
- [ ] $18$ cm²
- [x] $28$ cm²
- [ ] $14$ cm²
::: solution
$\frac{1}{2}(5 + 9) \times 4 = 7 \times 4 = 28$ cm². ($56$ forgets to halve; $14$ forgets the height.)
:::
:::

::: remark One formula for three shapes
The trapezium formula contains the other two. If $a = b$, the trapezium is a parallelogram and $\frac{1}{2}(b + b)h = bh$. If the top side shrinks to nothing, $a = 0$, the trapezium becomes a triangle and the formula gives $\frac{1}{2} b h$.
:::

## Compound shapes {#sec-compound}

A **compound shape** is made of several simpler shapes. To find its area, either split it into pieces and **add** their areas, or start with a larger shape that encloses it and **subtract** the pieces that are not part of it. Always draw the pieces on your sketch and work out any missing lengths first.

::: example A house-shaped wall {#ex-gable}
The end wall of a house is a rectangle $8$ m wide and $5$ m tall with a triangular gable on top; the top of the gable is $3$ m above the top of the rectangle. Find the area of the wall.
::: solution
Split the wall into a rectangle and a triangle and add:

- rectangle: $8 \times 5 = 40$ m²;
- triangle: base $8$ m, height $3$ m, area $\frac{1}{2} \times 8 \times 3 = 12$ m².

The wall has area $40 + 12 = 52$ m².
:::
:::

::: example An L-shaped room {#ex-l-shape}
An L-shaped room is a rectangle $10$ m by $8$ m with a rectangle $4$ m by $3$ m missing from one corner. Find the floor area.
::: solution
Subtract the missing corner from the whole rectangle:

$$
A = 10 \times 8 - 4 \times 3 = 80 - 12 = 68 \text{ m}^2.
$$

You could also split the L into two rectangles: $10 \times 5 = 50$ (the full-width part, $8 - 3 = 5$ m deep) and $6 \times 3 = 18$ (the narrower part, $10 - 4 = 6$ m long). Again $50 + 18 = 68$ m². Two different methods giving the same answer is a good check.
:::
:::

For a polygon drawn on a squared grid there is a neat trick: draw the smallest rectangle around it with sides along the grid, then subtract the right-angled triangles and rectangles in the corners.

::: widget polygon
points: 0,0; 6,0; 8,4; 3,7; 0,4
caption: This pentagon fits inside a rectangle $8$ by $7$, of area $56$ squares. The three corner pieces outside it are right-angled triangles with areas $\frac{1}{2} \times 2 \times 4 = 4$, $\frac{1}{2} \times 5 \times 3 = 7.5$ and $\frac{1}{2} \times 3 \times 3 = 4.5$, so the pentagon has area $56 - 16 = 40$ squares. Drag a corner to a new grid point and work out the new area in the same way.
:::

::: application Paint, turf and carpets
Decorators, builders and gardeners use these formulas every day. A tin of paint says how many square metres it covers; a roll of turf or a pack of floor tiles says how many square metres it fills. Because you cannot buy part of a tin, the number needed is always **rounded up**, and it is usual to add about $10\%$ extra for waste and cutting.
:::

::: history Fields in ancient China and Egypt
Area began with farming: fields had to be measured to be shared, sold and taxed. The first chapter of the Chinese classic *The Nine Chapters on the Mathematical Art*, compiled about two thousand years ago, is called "Rectangular fields" and gives rules for the areas of fields shaped like rectangles, triangles, trapezia and circles. In $263$ AD Liu Hui wrote a commentary explaining these rules by cutting shapes into pieces and rearranging them — the same method as in the proofs of this lesson. Egyptian scribes, centuries earlier, also solved problems about the areas of triangular and trapezium-shaped fields.
:::

## Where this leads {#sec-leads}

The next lesson, [[area-and-volume/circumference-and-area]], uses the same cut-and-rearrange idea to find the area of a circle, and areas of cross-sections are the first step to the volumes in [[area-and-volume/prisms-and-cylinders]]. With trigonometry you will find the area of any triangle from two sides and the angle between them ([[trigonometry/sine-and-cosine-rules]]), and calculus finds areas under curves ([[integration/definite-integrals]]), where the trapezium rule uses exactly the trapezium formula of this lesson ([[integration/area-between-curves]]).

::: summary
- Area is the number of unit squares that cover a shape; it is measured in cm², m², km².
- Rectangle: $A = lw$. Parallelogram: $A = bh$. Triangle: $A = \frac{1}{2}bh$. Trapezium: $A = \frac{1}{2}(a + b)h$.
- The height is always the **perpendicular** height, measured at right angles to the base; it may lie outside the shape.
- Each formula comes from the rectangle by cutting and rearranging, or by putting two copies together.
- For a compound shape, split it into pieces and add, or take an enclosing shape and subtract.
- To find a length from an area, substitute into the formula and solve the equation.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-triangle level=1 check="30"}
A triangle has base $10$ cm and perpendicular height $6$ cm. Find its area in cm².
::: solution
$A = \frac{1}{2} \times 10 \times 6 = 30$ cm².
:::
:::

::: exercise {#exr-parallelogram level=1 check="30"}
A parallelogram has base $7.5$ cm, slanting sides $5$ cm and perpendicular height $4$ cm. Find its area in cm².
::: solution
$A = b \times h = 7.5 \times 4 = 30$ cm². The slanting side is not needed.
:::
:::

::: exercise {#exr-trapezium level=1 check="32"}
A trapezium has parallel sides $6$ cm and $10$ cm and perpendicular height $4$ cm. Find its area in cm².
::: solution
$A = \frac{1}{2}(6 + 10) \times 4 = 8 \times 4 = 32$ cm².
:::
:::

::: exercise {#exr-l-shape level=2 check="88"}
A rectangular patio is $12$ m by $9$ m, but a rectangular flower bed $5$ m by $4$ m fills one corner. Find the area of the paved part in m².
::: solution
$12 \times 9 - 5 \times 4 = 108 - 20 = 88$ m².
:::
:::

::: exercise {#exr-base level=2 check="9"}
A triangle has area $54$ cm² and perpendicular height $12$ cm. Find the length of its base in cm.
::: solution
$\frac{1}{2} \times b \times 12 = 54$, so $6b = 54$ and $b = 9$ cm.
:::
:::

::: exercise {#exr-trap-height level=2 check="7"}
A trapezium has area $84$ cm² and parallel sides $9$ cm and $15$ cm. Find the distance between the parallel sides in cm.
::: solution
$\frac{1}{2}(9 + 15) \times h = 84$, so $12h = 84$ and $h = 7$ cm.
:::
:::

::: exercise {#exr-lawn level=2 check="10"}
A rectangular lawn is $20$ m by $12$ m. A triangular flower bed with base $6$ m and height $4$ m is dug in it. The rest is to be sown with grass seed, and one box of seed covers $25$ m². How many boxes are needed?
::: solution
Area to sow: $20 \times 12 - \frac{1}{2} \times 6 \times 4 = 240 - 12 = 228$ m². Boxes: $228 \div 25 = 9.12$. Nine boxes are not enough, so $10$ boxes are needed (always round up).
:::
:::

::: exercise {#exr-grid level=3 check="25"}
A quadrilateral on a squared grid has corners at $(1, 0)$, $(7, 2)$, $(5, 6)$ and $(0, 4)$. Find its area in square units.
::: hint
Enclose it in the rectangle from $(0, 0)$ to $(7, 6)$ and subtract the four right-angled triangles in the corners.
:::
::: solution
The enclosing rectangle is $7$ by $6$, area $42$. The four corner triangles are:

- between $(0, 0)$, $(1, 0)$, $(0, 4)$: legs $1$ and $4$, area $2$;
- between $(1, 0)$, $(7, 0)$, $(7, 2)$: legs $6$ and $2$, area $6$;
- between $(7, 2)$, $(7, 6)$, $(5, 6)$: legs $4$ and $2$, area $4$;
- between $(5, 6)$, $(0, 6)$, $(0, 4)$: legs $5$ and $2$, area $5$.

They add up to $2 + 6 + 4 + 5 = 17$, so the quadrilateral has area $42 - 17 = 25$ square units.
:::
:::

::: exercise {#exr-kite level=3}
A kite (or a rhombus) has diagonals of lengths $p$ and $q$, which cross at right angles. Prove that its area is $\frac{1}{2}pq$.
::: hint
One diagonal cuts the kite into two triangles. What are their bases and heights?
:::
::: solution
The diagonal of length $p$ cuts the kite into two triangles, each with base $p$. The other diagonal is perpendicular to the first, so the heights of the two triangles are the two parts of the second diagonal, say $q_1$ and $q_2$, with $q_1 + q_2 = q$. The area of the kite is

$$
\tfrac{1}{2} p q_1 + \tfrac{1}{2} p q_2 = \tfrac{1}{2} p (q_1 + q_2) = \tfrac{1}{2} p q.
$$

For example, a rhombus with diagonals $6$ cm and $8$ cm has area $\frac{1}{2} \times 6 \times 8 = 24$ cm².
:::
:::

::: exercise {#exr-half-parallelogram level=3}
$ABCD$ is a parallelogram and $P$ is any point on the side $CD$. Prove that triangle $ABP$ has exactly half the area of the parallelogram.
::: hint
Take $AB$ as the base of both the triangle and the parallelogram.
:::
::: solution
Take $AB$ as the base of both shapes, with length $b$. Because $CD$ is parallel to $AB$, every point of $CD$ is the same distance $h$ from the line $AB$, and $h$ is the perpendicular height of the parallelogram. So the triangle $ABP$ has base $b$ and height $h$ wherever $P$ is on $CD$, and

$$
\text{area of } ABP = \tfrac{1}{2} b h = \tfrac{1}{2} \times \text{area of } ABCD.
$$

The two triangles $APD$ and $BCP$ that are left over therefore share the other half between them, however $P$ is placed.
:::
:::

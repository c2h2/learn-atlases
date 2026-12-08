Take a rectangle of paper. Cut off a triangle from one end with a straight snip, slide it round to the other end, and stick it on. Now you have a slanting shape, a parallelogram. Which shape has more paper? Neither! Not a scrap was added or thrown away. This simple fact, that cutting and moving pieces does not change the area, is one of the oldest and most powerful tricks in geometry. In this lesson we use it, together with a few more clever ideas, to find areas that look hard at first.

## Cut and move {#sec-cut}

::: definition Area {#def-area}
The **area** of a flat shape is the amount of surface it covers. We measure it by how many unit squares (for example squares of $1$ cm by $1$ cm, written cm²) would cover it with no gaps and no overlaps. A rectangle $a$ units long and $b$ units wide has area $a \times b$ (see [[measurement/area]]).
:::

::: theorem Cutting and rearranging {#thm-cut}
If a shape is cut into pieces and the pieces are put together again without gaps or overlaps, the new shape has the **same area** as the old one.
:::

::: proof
The area of the shape is the total area of its pieces. Moving a piece does not change how much surface it covers. So the new shape, made of the same pieces, covers the same amount of surface.
:::

::: example A parallelogram {#ex-parallelogram}
A parallelogram has a bottom side of $6$ cm. Its **height**, the straight-up distance between the bottom side and the top side, is $4$ cm. What is its area?
::: solution
Cut along a straight-up line from one top corner to the bottom side. This cuts off a right-angled triangle. Slide the triangle to the other end: it fits exactly, and the shape becomes a rectangle.

The rectangle is $6$ cm long (the bottom side) and $4$ cm high (the height). Its area is $6 \times 4 = 24$ cm².

By [[#thm-cut]], the parallelogram has area **24 cm²** too.
:::
:::

::: widget polygon
points: 0,0; 6,0; 8,4; 2,4
lengths: true
caption: A parallelogram with bottom side 6 and height 4 on a 1 cm grid. Count the whole squares and fit the half squares together: you get 24. Drag the top two corners the same way along the line, keeping the height 4. Does the area change?
:::

::: example An L-shaped room {#ex-l-shape}
A room is an L-shape. It fits inside a rectangle $8$ m long and $6$ m wide, with a $3$ m by $2$ m rectangle missing from one corner. What is its floor area?
::: solution
Think of the whole rectangle and **take away** the missing corner:
$$
8 \times 6 - 3 \times 2 = 48 - 6 = 42 \text{ m}^2.
$$
(You could also cut the L into two rectangles and add their areas. Both ways must give the same answer, which is a good check.)
:::
:::

## A triangle is half a rectangle {#sec-triangle}

::: theorem Area of a triangle {#thm-triangle}
A triangle with a base $b$ and a height $h$ (the straight-up distance from the base to the opposite corner) has area
$$
\text{area} = \frac{b \times h}{2}.
$$ {#eq-triangle}
:::

::: proof
Draw the rectangle with the same base and the same height around the triangle. The height from the top corner splits the rectangle into two smaller rectangles. Each of them is cut in half by a side of the triangle, and the triangle holds one half of each. So the triangle is half of the big rectangle: $b \times h \div 2$. (If the top corner is not above the base, the same idea works by taking a triangle away from a bigger one; here we keep to the first case.)
:::

::: example A triangle on a grid {#ex-grid-triangle}
A triangle has corners at $(0, 0)$, $(8, 0)$ and $(3, 5)$ on a centimetre grid. What is its area?
::: solution
The base runs from $(0, 0)$ to $(8, 0)$, so $b = 8$ cm. The top corner is $5$ squares above the base, so $h = 5$ cm.

Area $= 8 \times 5 \div 2 = 20$ cm².
:::
:::

::: warning The height stands straight up
The height of a triangle is measured **at a right angle** to the base, not along a slanting side. A slanting side is always longer than the height, so using it gives an answer that is too big.
:::

::: quiz
A triangle has a base of $8$ cm and a height of $3$ cm. What is its area?
- [ ] 11 cm²
- [x] 12 cm²
- [ ] 24 cm²
::: solution
$8 \times 3 = 24$ is the rectangle around it; the triangle is half: $24 \div 2 = 12$ cm².
:::
:::

## Same base, same height {#sec-same}

Here is a surprising consequence. Slide the top corner of a triangle along a line parallel to the base: the triangle leans more and more, but its area **never changes**.

::: theorem Equal-area triangles {#thm-equal}
Two triangles with **equal bases** and **equal heights** have equal areas. In particular, all triangles with the same base whose top corners lie on one line parallel to the base have the same area.
:::

::: proof
By [[#eq-triangle]], the area depends only on the base and the height. If both are the same, the area is the same. When the top corner slides along a line parallel to the base, its distance from the base, the height, stays the same.
:::

::: widget polygon
points: 0,0; 8,0; 3,5
caption: A triangle with base 8 and height 5: area 20. Drag the top corner left and right along the line 5 squares up. The triangle leans, but base and height stay the same, so its area is always 20.
:::

::: example A triangle in a rectangle {#ex-in-rectangle}
A rectangle is $8$ cm long and $5$ cm high. A triangle has the bottom side of the rectangle as its base and its top corner anywhere on the top side. What fraction of the rectangle does the triangle cover?
::: solution
The triangle's base is $8$ cm and its height is $5$ cm (the top side is $5$ cm above the bottom). Its area is $8 \times 5 \div 2 = 20$ cm², and the rectangle's area is $8 \times 5 = 40$ cm².

So the triangle always covers **half** of the rectangle, wherever its top corner is.
:::
:::

::: example Cutting a triangle in half {#ex-median}
In a triangle $ABC$, the point $M$ is the middle of the side $BC$. Show that the line $AM$ cuts the triangle into two parts of equal area.
::: solution
The two parts are the triangles $ABM$ and $AMC$. Their bases $BM$ and $MC$ are equal, because $M$ is the middle of $BC$. Both have the same height: the distance from $A$ straight down to the line $BC$.

Equal bases and equal heights, so by [[#thm-equal]] the two parts have **equal areas**.
:::
:::

## Shaded regions {#sec-shaded}

Competition puzzles love shaded shapes. Often the shaded part is awkward, but the parts around it are easy. Then: **whole minus the rest**.

::: example The square inside a square {#ex-midpoints}
A square has sides of $8$ cm. The middle points of its four sides are joined to make a tilted square inside it. What is the area of the tilted square?
::: solution
Outside the tilted square there are 4 corner triangles. Each is a right-angled triangle with two sides of $4$ cm (half of $8$), so each has area $4 \times 4 \div 2 = 8$ cm².

The big square has area $8 \times 8 = 64$ cm². Whole minus the rest: $64 - 4 \times 8 = 64 - 32 = 32$ cm².

The tilted square is exactly **half** of the big one. (Fold the 4 corners in: they cover the tilted square exactly!)
:::
:::

::: example A point anywhere {#ex-point}
A rectangle is $12$ cm long and $8$ cm high. A point $P$ is somewhere inside it. Two triangles are shaded: one with the top side as its base and its corner at $P$, and one with the bottom side as its base and its corner at $P$. What is the total shaded area?
::: solution
Both triangles have a base of $12$ cm. Call the height of the top triangle $h_1$ and of the bottom triangle $h_2$. The two heights together go from the top side to the bottom side, so $h_1 + h_2 = 8$ cm.

Total shaded area:
$$
\frac{12 \times h_1}{2} + \frac{12 \times h_2}{2} = \frac{12 \times (h_1 + h_2)}{2} = \frac{12 \times 8}{2} = 48 \text{ cm}^2.
$$
Wherever $P$ is, the shaded part is half of the rectangle.
:::
:::

::: intuition Move the point to a nice place
When an answer is "the same wherever the point is", you can check it by moving the point somewhere easy. Put $P$ on the bottom side in [[#ex-point]]: the bottom triangle disappears and the top triangle has base $12$ and height $8$, area $48$. ✓
:::

::: history Out and in
In the year 263 the Chinese mathematician **Liu Hui** wrote a commentary on the ancient book *The Nine Chapters on the Mathematical Art*. To explain area rules he cut shapes into pieces and moved them into new places, keeping the total the same. This idea is called the out-in complementary principle (出入相补).
:::

::: note For parents and teachers
Let the child really cut paper: make a parallelogram from a rectangle, or fold the corners of a square to the centre to see that the inner square is half. Squared paper helps for checking by counting squares. Expect two mistakes: using a slanting side instead of the height, and forgetting to halve for a triangle. Areas of rectangles, triangles and parallelograms are met in [[measurement/area]].
:::

## Where this leads {#sec-next}

The area formulas and why they work are in [[area-and-volume/area-of-polygons]]. Equal bases and heights, and ratios of areas, become a powerful method in [[olympiad-geometry-1/area-methods]].

::: summary
- Cutting a shape into pieces and rearranging them does not change the area.
- A parallelogram has area base $\times$ height; a triangle has area base $\times$ height $\div 2$.
- The height is measured at a right angle to the base, not along a slanting side.
- Triangles with equal bases and equal heights have equal areas, however they lean.
- A line from a corner to the middle of the opposite side cuts a triangle into two equal areas.
- For shaded regions, try "whole minus the rest", and move a free point to an easy place to check.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-para level=1 check="28"}
A parallelogram has a base of $7$ cm and a height of $4$ cm. What is its area in cm²?
::: solution
Cut off a triangle from one end and move it to the other to make a $7$ by $4$ rectangle: $7 \times 4 = 28$ cm².
:::
:::

::: exercise {#exr-tri level=1 check="15"}
A triangle has a base of $6$ cm and a height of $5$ cm. What is its area in cm²?
::: solution
$6 \times 5 \div 2 = 30 \div 2 = 15$ cm².
:::
:::

::: exercise {#exr-l level=2 check="68"}
A garden is a $10$ m by $8$ m rectangle with a $4$ m by $3$ m shed standing in one corner. What area of the garden is not covered by the shed, in m²?
::: solution
Whole minus the rest: $10 \times 8 - 4 \times 3 = 80 - 12 = 68$ m².
:::
:::

::: exercise {#exr-half-square level=2 check="18"}
A square with sides of $6$ cm is cut along a diagonal (a line from corner to corner). What is the area of one of the two triangles, in cm²?
::: solution
The diagonal cuts the square into two equal halves. The square has area $6 \times 6 = 36$ cm², so each triangle has $36 \div 2 = 18$ cm².
:::
:::

::: exercise {#exr-outside level=2 check="30"}
A rectangle is $10$ cm long and $6$ cm high. A triangle has the bottom side of the rectangle as its base and its top corner on the top side. What is the area of the part of the rectangle **outside** the triangle, in cm²?
::: solution
The triangle has base $10$ and height $6$: area $10 \times 6 \div 2 = 30$ cm². The rectangle has area $60$ cm². Outside: $60 - 30 = 30$ cm².
:::
:::

::: exercise {#exr-square-point level=3 check="50"}
A square has sides of $10$ cm. A point $P$ inside it is joined to the four corners, making four triangles. The triangle on the top side and the triangle on the bottom side are shaded. What is the total shaded area, in cm²?
::: hint
The two heights add up to the side of the square.
:::
::: solution
Both shaded triangles have base $10$ cm, and their heights add up to $10$ cm. Total: $10 \times 10 \div 2 = 50$ cm², half of the square, wherever $P$ is.
:::
:::

::: exercise {#exr-twice level=3 check="36"}
A square has sides of $12$ cm. Its side midpoints are joined to make a tilted square. Then the side midpoints of the tilted square are joined to make a third, smaller square. What is the area of the smallest square, in cm²?
::: hint
Each new square is half of the one before.
:::
::: solution
The big square has area $12 \times 12 = 144$ cm². Joining midpoints gives a square of half the area, $72$ cm² ([[#ex-midpoints]]). Doing it again halves it again: $72 \div 2 = 36$ cm².

(The smallest square is upright again, with sides of $6$ cm: $6 \times 6 = 36$. ✓)
:::
:::

::: exercise {#exr-quarter level=3 check="6"}
Triangle $ABC$ has an area of $24$ cm². $M$ is the middle of $BC$, and $N$ is the middle of $AM$. What is the area of triangle $ABN$, in cm²?
::: hint
First use [[#ex-median]] on triangle $ABC$, then on triangle $ABM$.
:::
::: solution
$AM$ cuts triangle $ABC$ into two equal halves, so triangle $ABM$ has area $24 \div 2 = 12$ cm².

In triangle $ABM$, the line $BN$ goes from the corner $B$ to the middle $N$ of the opposite side $AM$, so it cuts $ABM$ into two equal halves. Triangle $ABN$ has area $12 \div 2 = 6$ cm².
:::
:::

::: exercise {#exr-path level=3 check="30"}
A lawn is a rectangle $8$ m long and $5$ m wide. A path $1$ m wide goes all the way round the outside of the lawn. What is the area of the path, in m²?
::: hint
The lawn and the path together make a bigger rectangle. How long and how wide is it?
:::
::: solution
The path adds $1$ m on each side, so the lawn and path together make a rectangle $8 + 2 = 10$ m long and $5 + 2 = 7$ m wide, with area $70$ m².

Whole minus the rest: $70 - 8 \times 5 = 70 - 40 = 30$ m².
:::
:::

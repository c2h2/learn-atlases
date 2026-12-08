Kai's bedroom floor needs a new carpet. The perimeter tells him how long the edge of the room is, but not how much carpet will cover the floor. For that he needs to measure the **space inside** the shape. In this lesson we measure that space by counting squares, and we find quick rules for the space inside rectangles, triangles and parallelograms.

## Counting squares {#sec-counting}

::: definition Area {#def-area}
The **area** of a flat shape is the amount of surface it covers. We measure area by counting how many squares of a fixed size cover the shape exactly, with no gaps and no overlaps.

A square with sides of $1$ cm has an area of **one square centimetre**, written $1\text{ cm}^2$. A square with sides of $1$ m has an area of **one square metre**, $1\text{ m}^2$. Other units are $\text{mm}^2$ and $\text{km}^2$.
:::

The small $^2$ is read "squared". It reminds us that area is counted in squares: $12\text{ cm}^2$ means "$12$ squares, each $1$ cm by $1$ cm".

Sometimes a shape covers only part of some squares. Two half squares make one whole square.

::: example Counting whole and half squares {#ex-count}
A shape on centimetre squared paper covers $6$ whole squares and $4$ half squares. What is its area?
::: solution
The $4$ half squares fit together to make $4 \div 2 = 2$ whole squares. So the area is
$$
6 + 2 = 8\text{ cm}^2.
$$
:::
:::

::: remark Estimating curved shapes
For a shape with curved edges, like a leaf drawn on squared paper, count every square that is at least half covered and leave out the ones that are less than half covered. This gives a good **estimate** of the area.
:::

## Rectangles {#sec-rectangles}

Counting squares one by one is slow. For a rectangle there is a much quicker way.

::: widget array
rows: 4
cols: 6
max: 12
split: 0
caption: Think of each dot as the middle of a square $1$ cm by $1$ cm. A rectangle $6$ cm long and $4$ cm wide holds $4$ rows of $6$ squares: $4 \times 6 = 24$ cm². Change the rows and columns to make other rectangles. Press "Turn round": the same rectangle on its side has the same area.
:::

::: theorem Area of a rectangle {#thm-rectangle}
A rectangle with length $l$ and width $w$ has area
$$
A = l \times w.
$$ {#eq-rectangle}
A square with side $s$ has area $A = s \times s$.
:::

::: proof
Cover the rectangle with $1$ cm squares. Along the length there is room for $l$ squares in a row. There are $w$ such rows, one above the other. The squares make an array of $w$ rows of $l$, so there are $w \times l$ of them, which is the same as $l \times w$ ([[groups-and-sharing/arrays]]).
:::

::: example A rug {#ex-rug}
A rug is $3$ m long and $2$ m wide. What is its area?
::: solution
$$
A = 3 \times 2 = 6\text{ m}^2.
$$
The rug covers $6$ square metres: $2$ rows of $3$ squares, each $1$ m by $1$ m.
:::
:::

::: example A missing length {#ex-missing}
A rectangular vegetable patch has an area of $48$ m² and a width of $6$ m. How long is it?
::: solution
Length × width = area, so length × $6 = 48$. Which number times $6$ makes $48$? Since $48 \div 6 = 8$, the patch is $8$ m long. Check: $8 \times 6 = 48$.
:::
:::

::: warning Area and perimeter are different
Area counts the squares **inside** a shape; perimeter measures the **edge**. A $4$ cm by $3$ cm rectangle has area $4 \times 3 = 12\text{ cm}^2$ but perimeter $2 \times (4 + 3) = 14$ cm. Do not add the sides when you want the area, and do not multiply them when you want the perimeter. And always write the units: cm for a perimeter, cm² for an area.
:::

::: quiz
A $6$ cm by $2$ cm rectangle and a $4$ cm by $3$ cm rectangle have the same area. Do they have the same perimeter?
- [ ] Yes, both are $12$ cm
- [x] No, $16$ cm and $14$ cm
- [ ] No, $12$ cm and $14$ cm
::: solution
Both have area $12\text{ cm}^2$. But the perimeters are $2 \times (6 + 2) = 16$ cm and $2 \times (4 + 3) = 14$ cm. Shapes with the same area can have different perimeters.
:::
:::

## Shapes made of rectangles {#sec-compound}

To find the area of an L-shape or another shape made of rectangles, **split** it into rectangles, find each area, and add.

::: example An L-shaped room {#ex-l-shape}
An L-shaped room is made of a $6$ m by $2$ m rectangle with a $2$ m by $3$ m rectangle on top of its left end. (It is the room from [[measurement/perimeter]].) What is the area of the floor?
::: solution
**Split it.** The bottom part is $6 \times 2 = 12\text{ m}^2$. The part on top is $2 \times 3 = 6\text{ m}^2$. Together: $12 + 6 = 18\text{ m}^2$.

**Another way: take away.** The whole room fits inside a $6$ m by $5$ m rectangle, of area $30\text{ m}^2$. The missing corner is $4$ m by $3$ m, of area $12\text{ m}^2$. So the room is $30 - 12 = 18\text{ m}^2$.

Both ways give $18\text{ m}^2$, which is a good check.
:::
:::

## Triangles {#sec-triangles}

A triangle is half of something we already know how to measure.

::: theorem Area of a triangle {#thm-triangle}
A triangle with base $b$ and height $h$ has area
$$
A = \tfrac{1}{2} \times b \times h.
$$ {#eq-triangle}
The **height** is measured straight up from the base, at a right angle to it, to the top corner. It is not the length of a sloping side.
:::

::: proof
**A right-angled triangle.** Draw a rectangle with the same base and height. Its diagonal cuts it into two triangles exactly the same as ours. So the triangle is half of the rectangle: $\frac{1}{2} \times b \times h$.

**Any triangle.** Draw a line straight down from the top corner to the base. It cuts the triangle into two right-angled triangles. Each one is half of a rectangle, and the two rectangles together make one big rectangle $b$ by $h$. So the whole triangle is half of $b \times h$.
:::

::: widget polygon
points: 0,0; 8,0; 3,5
lengths: true
unit: cm
caption: A triangle with base $8$ cm and height $5$ cm. Its area is $\frac{1}{2} \times 8 \times 5 = 20$ cm² — half of the $8$ by $5$ rectangle around it. Drag the top corner left and right, keeping it on the top line: the sloping sides change, but the area stays $20$ cm².
:::

::: example A sail {#ex-sail}
A sail is a triangle with base $4$ m and height $6$ m. What is its area?
::: solution
$$
A = \tfrac{1}{2} \times 4 \times 6 = \tfrac{1}{2} \times 24 = 12\text{ m}^2.
$$
:::
:::

## Parallelograms {#sec-parallelograms}

A **parallelogram** is a four-sided shape whose opposite sides are parallel, like a rectangle that has been pushed over.

::: theorem Area of a parallelogram {#thm-parallelogram}
A parallelogram with base $b$ and height $h$ has area
$$
A = b \times h.
$$
Again, the height is measured at a right angle to the base, not along the sloping side.
:::

::: proof
Cut a right-angled triangle off one end of the parallelogram, along a line straight up from the base. Slide the triangle to the other end. It fits exactly, and the shape is now a rectangle with the same base $b$ and the same height $h$. Nothing was added or taken away, so the area is $b \times h$.
:::

::: widget polygon
points: 0,0; 6,0; 8,3; 2,3
lengths: true
unit: cm
caption: A parallelogram with base $6$ cm and height $3$ cm, so its area is $6 \times 3 = 18$ cm². The sloping sides are longer than $3$ cm, but they do not give the height. Count the whole squares and pair up the part squares to check the area.
:::

::: example A paving stone {#ex-paving}
A paving stone is a parallelogram with base $70$ cm, sloping sides $50$ cm and height $40$ cm. What is its area?
::: solution
Use the base and the **height**, not the sloping side:
$$
A = 70 \times 40 = 2800\text{ cm}^2.
$$
The $50$ cm sloping side is not needed for the area.
:::
:::

::: quiz
A triangle has base $10$ cm and height $6$ cm. What is its area?
- [ ] $60$ cm²
- [x] $30$ cm²
- [ ] $16$ cm²
::: solution
$\frac{1}{2} \times 10 \times 6 = 30$ cm². $60$ cm² is the whole rectangle, and $16$ comes from adding.
:::
:::

::: history Measuring fields in Egypt
The word **geometry** comes from Greek words meaning "earth measuring". The Greek historian Herodotus, writing about $2500$ years ago, said that geometry began in Egypt. Every year the river Nile flooded and washed away the boundaries of the fields, so officials had to measure the land again to work out how much tax each farmer owed. Egyptian scribes knew how to find the areas of rectangles and triangles, and problems like these are written on the Rhind papyrus, a scroll of maths problems from about $3500$ years ago.
:::

::: note For parents and teachers
Let children build rectangles from square tiles or draw them on squared paper and count before they use $l \times w$, so the formula is a shortcut for something they have seen. Cutting a paper parallelogram and moving the triangle is very convincing. Expect two mistakes: mixing up area and perimeter, and using a sloping side instead of the height for triangles and parallelograms. Always ask for the units, cm² or m².
:::

## Where this leads {#sec-leads}

Area in square units leads to volume in cubic units in the next chapter, [[measurement/volume]]. Later you will find the areas of trapezia and of circles ([[area-and-volume/area-of-polygons]], [[area-and-volume/circumference-and-area]]), the surface area of solids ([[area-and-volume/surface-area]]), and see why $1\text{ m}^2 = 10\,000\text{ cm}^2$ ([[area-and-volume/units-of-area-and-volume]]).

::: summary
- **Area** is the space a flat shape covers, counted in squares: cm², m², mm², km².
- Two half squares make one whole square.
- Rectangle: $A = l \times w$. Square: $A = s \times s$.
- Shapes made of rectangles: split into rectangles and add, or take a rectangle away from a bigger one.
- Triangle: $A = \frac{1}{2} \times b \times h$. Parallelogram: $A = b \times h$.
- The height is at a right angle to the base, not along a sloping side.
- Shapes with the same area can have different perimeters.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-rect level=1 check="36"}
Find the area of a rectangle $9$ cm long and $4$ cm wide, in cm².
::: solution
$9 \times 4 = 36$ cm².
:::
:::

::: exercise {#exr-square level=1 check="49"}
A square has sides of $7$ m. What is its area in m²?
::: solution
$7 \times 7 = 49$ m².
:::
:::

::: exercise {#exr-halves level=1 check="16"}
A shape on centimetre squared paper covers $15$ whole squares and $2$ half squares. What is its area in cm²?
::: solution
Two half squares make one whole square, so the area is $15 + 1 = 16$ cm².
:::
:::

::: exercise {#exr-length level=2 check="8"}
A rectangle has an area of $56$ cm² and a width of $7$ cm. How long is it, in cm?
::: solution
$56 \div 7 = 8$, so it is $8$ cm long. Check: $8 \times 7 = 56$.
:::
:::

::: exercise {#exr-right-tri level=2 check="30"}
A right-angled triangle has the two sides next to the right angle $6$ cm and $10$ cm long. What is its area in cm²?
::: solution
One of these sides is the base and the other is the height, because they meet at a right angle. $A = \frac{1}{2} \times 10 \times 6 = 30$ cm².
:::
:::

::: exercise {#exr-para level=2 check="60"}
A parallelogram has base $12$ cm, sloping sides $7$ cm and height $5$ cm. What is its area in cm²?
::: solution
Use the base and the height: $12 \times 5 = 60$ cm². The sloping side of $7$ cm is not needed.
:::
:::

::: exercise {#exr-l-area level=2 check="64"}
A rectangle $10$ cm by $7$ cm has a $3$ cm by $2$ cm rectangle cut from one corner. What is the area of the shape that is left, in cm²?
::: solution
The whole rectangle is $10 \times 7 = 70$ cm². The piece cut out is $3 \times 2 = 6$ cm². What is left is $70 - 6 = 64$ cm². (Its perimeter is still $34$ cm, but the area has gone down.)
:::
:::

::: exercise {#exr-tiles level=3 check="24"}
A floor is $3$ m long and $2$ m wide. It is covered with square carpet tiles $50$ cm by $50$ cm. How many tiles are needed?
::: hint
How many tiles fit along the $3$ m side, and how many along the $2$ m side?
:::
::: solution
$3$ m $= 300$ cm, and $300 \div 50 = 6$ tiles fit along the length. $2$ m $= 200$ cm, and $200 \div 50 = 4$ tiles fit along the width. So $6 \times 4 = 24$ tiles are needed. (Each square metre takes $2 \times 2 = 4$ tiles, and the floor is $6$ m², which gives $24$ again.)
:::
:::

::: exercise {#exr-max-area level=3 check="25"}
A rectangle has a perimeter of $20$ cm, and its sides are whole numbers of centimetres. What is the largest area it can have, in cm²?
::: hint
Length + width $= 10$. List the possibilities.
:::
::: solution
Half the perimeter is $10$, so length + width $= 10$. The possible rectangles are $9 \times 1 = 9$, $8 \times 2 = 16$, $7 \times 3 = 21$, $6 \times 4 = 24$ and $5 \times 5 = 25$ cm². The largest area is $25$ cm², for the square. The closer the rectangle is to a square, the bigger its area.
:::
:::

::: exercise {#exr-path level=3 check="24"}
A lawn is a rectangle $6$ m long and $4$ m wide. A path $1$ m wide goes all the way round the outside of it. What is the area of the path, in m²?
::: hint
The lawn and the path together make a bigger rectangle. How long and how wide is it?
:::
::: solution
The path adds $1$ m on each side, so the big rectangle is $6 + 2 = 8$ m long and $4 + 2 = 6$ m wide, with area $8 \times 6 = 48$ m². The lawn is $6 \times 4 = 24$ m². The path is $48 - 24 = 24$ m².
:::
:::

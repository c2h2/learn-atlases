Ava wants to put a ribbon all the way around the edge of a rectangular photo frame. How much ribbon does she need? Her uncle is building a fence around his vegetable patch. How many metres of fence should he buy? Both of them need the same thing: the distance all the way around a shape. In this lesson we learn what this distance is called, quick ways to find it for rectangles and regular shapes, and how to deal with shapes that have sides with no numbers on them.

## Going all the way round {#sec-perimeter}

::: definition Perimeter {#def-perimeter}
The **perimeter** of a flat shape is the total distance all the way around its edge. To find it, add up the lengths of all the sides. A perimeter is a length, so it is measured in units of length: mm, cm, m or km.
:::

Imagine an ant walking around the edge of the shape, starting at one corner and going all the way round until it is back where it started. The distance the ant walks is the perimeter.

::: example A triangle {#ex-triangle}
A triangle has sides of $5$ cm, $7$ cm and $9$ cm. What is its perimeter?
::: solution
Add the three sides:
$$
5 + 7 + 9 = 21.
$$
The perimeter is $21$ cm.
:::
:::

::: remark Counting every side
To make sure you count every side exactly once, put a small mark on each side as you add it, or start at one corner and go round in order.
:::

## Rectangles and squares {#sec-rectangles}

A rectangle has two long sides of the same length and two short sides of the same length. That gives us a shortcut.

::: theorem Perimeter of a rectangle {#thm-rectangle}
A rectangle with length $l$ and width $w$ has perimeter
$$
P = l + w + l + w = 2 \times (l + w).
$$ {#eq-rectangle}
A square with side $s$ has perimeter $P = 4 \times s$.
:::

::: proof
Walk around the rectangle: along a length, then a width, then a length, then a width. Half-way round, after one length and one width, you have walked $l + w$. The second half of the walk is exactly the same, because opposite sides of a rectangle are equal. So the whole way round is $2 \times (l + w)$. A square has four equal sides, so its perimeter is $4$ lots of one side.
:::

::: example A photo frame {#ex-frame}
Ava's photo frame is a rectangle $7$ cm long and $4$ cm wide. How much ribbon does she need to go all the way round?
::: solution
Use [[#eq-rectangle]] with $l = 7$ and $w = 4$:
$$
P = 2 \times (7 + 4) = 2 \times 11 = 22.
$$
She needs $22$ cm of ribbon. Check by adding all four sides: $7 + 4 + 7 + 4 = 22$.
:::
:::

::: widget polygon
points: 0,0; 7,0; 7,4; 0,4
lengths: true
unit: cm
caption: A rectangle $7$ cm by $4$ cm: its perimeter is $7 + 4 + 7 + 4 = 22$ cm. Drag a corner to make a different rectangle and add up the side lengths. Can you make a rectangle with perimeter $20$ cm? Is there more than one?
:::

We can also work backwards, from the perimeter to a side.

::: example From the perimeter to the side {#ex-square-back}
A square has a perimeter of $36$ cm. How long is each side?
::: solution
A square has $4$ equal sides, and together they make $36$ cm. So one side is
$$
36 \div 4 = 9.
$$
Each side is $9$ cm. Check: $4 \times 9 = 36$.
:::
:::

::: example A missing width {#ex-width}
A rectangle has a perimeter of $30$ cm. Its length is $9$ cm. How wide is it?
::: solution
Half of the perimeter is one length plus one width: $30 \div 2 = 15$ cm.

The length is $9$ cm, so the width is $15 - 9 = 6$ cm.

Check: $2 \times (9 + 6) = 2 \times 15 = 30$.
:::
:::

::: quiz
What is the perimeter of a square with sides of $6$ m?
- [ ] $12$ m
- [x] $24$ m
- [ ] $36$ m
::: solution
A square has $4$ equal sides: $4 \times 6 = 24$ m. ($12$ m forgets two of the sides, and $36$ is $6 \times 6$, which is the area, not the perimeter.)
:::
:::

## Regular polygons {#sec-regular}

A **regular polygon** has all its sides the same length and all its angles the same size ([[angles-and-shapes/polygons]]). An equilateral triangle, a square and a regular hexagon are regular polygons.

::: theorem Perimeter of a regular polygon {#thm-regular}
A regular polygon with $n$ sides, each of length $s$, has perimeter
$$
P = n \times s.
$$
:::

::: proof
The perimeter is the sum of the sides. There are $n$ sides and each one has length $s$, so the sum is $s + s + \dots + s$ with $n$ terms, which is $n \times s$. Adding the same number again and again is multiplying.
:::

::: example A hexagon {#ex-hexagon}
A tile is a regular hexagon with sides of $5$ cm. What is its perimeter?
::: solution
A hexagon has $6$ sides, all $5$ cm long:
$$
P = 6 \times 5 = 30.
$$
The perimeter is $30$ cm.
:::
:::

::: widget polygon
sides: 6
size: 5
lengths: true
unit: cm
caption: A regular hexagon with sides of $5$ cm, so its perimeter is $6 \times 5 = 30$ cm. Change the number of sides. What is the perimeter of a regular octagon with sides of $5$ cm?
:::

## Shapes made of rectangles {#sec-rectilinear}

Many real shapes, like the floor of an L-shaped room, are made of rectangles joined together. All their corners are right angles. Such a shape is called **rectilinear**. Often the plan of the shape does not give every length, and we have to work out the missing sides first.

::: widget polygon
points: 0,0; 6,0; 6,2; 2,2; 2,5; 0,5
lengths: true
unit: m
caption: An L-shaped floor. Find the two inside sides from the outside ones, then check with the lengths shown. Compare it with the $6$ m by $5$ m rectangle around it.
:::

::: example An L-shaped room {#ex-l-shape}
The floor of a room has this shape. The bottom side is $6$ m, the left side is $5$ m, the top side is $2$ m and the short side on the right is $2$ m. Find the two missing sides and the perimeter.
::: solution
**The inside side going across.** The bottom is $6$ m long. Along the top, the $2$ m side and the inside side together must also make $6$ m. So the inside side is $6 - 2 = 4$ m.

**The inside side going up.** The left side is $5$ m. On the right, the $2$ m side and the inside side together must also make $5$ m. So the inside side is $5 - 2 = 3$ m.

**The perimeter.** Add all six sides, going round:
$$
6 + 2 + 4 + 3 + 2 + 5 = 22.
$$
The perimeter is $22$ m.
:::
:::

Look at the answer: $22$ m is the same as the perimeter of a $6$ m by $5$ m rectangle, because $2 \times (6 + 5) = 22$. That is no accident.

::: theorem Cutting a corner out {#thm-corner}
If a rectangle has a smaller rectangle cut out of one **corner**, the L-shape left over has the same perimeter as the whole rectangle.
:::

::: proof
Look at the two inside sides of the L. Push the side going across up until it lines up with the top edge, and push the side going up out until it lines up with the right edge. Together with the other sides, they now make the edges of the whole rectangle. The pieces were only moved, not stretched, so the distance around has not changed.
:::

::: warning A notch in the middle is different
The rule in [[#thm-corner]] only works for a piece cut from a **corner**. If a piece is cut from the **middle** of a side, like a notch, the perimeter gets **longer**: the two sides of the notch are extra. Always check by adding up every side. Another common mistake is to add only the sides that have numbers on them and forget the missing ones.
:::

::: example A fence with a gate {#ex-fence}
A vegetable patch is a rectangle $12$ m long and $8$ m wide. It needs a fence all the way round, except for a gate $1$ m wide. How many metres of fence are needed?
::: solution
The perimeter of the patch is
$$
2 \times (12 + 8) = 2 \times 20 = 40\text{ m}.
$$
The gate takes up $1$ m of this, so the fence is $40 - 1 = 39$ m long.
:::
:::

::: quiz
A rectangle $10$ cm by $7$ cm has a $3$ cm by $2$ cm rectangle cut from one corner. What is the perimeter of the shape that is left?
- [x] $34$ cm
- [ ] $29$ cm
- [ ] $39$ cm
::: solution
The piece is cut from a corner, so the perimeter is the same as the whole rectangle: $2 \times (10 + 7) = 34$ cm.
:::
:::

::: history Measuring a circle with polygons
More than $2200$ years ago, the Greek mathematician Archimedes wanted to know how the distance around a circle compares with the distance across it. He could not measure a curve exactly, so he drew regular polygons just inside and just outside the circle and worked out their perimeters, using polygons with up to $96$ sides. The circle's perimeter had to lie between the two. He found that it is a little more than $3$ times the distance across, between $3\frac{10}{71}$ and $3\frac{1}{7}$ times.
:::

::: note For parents and teachers
Children often mix up perimeter and area. Keep perimeter physical: walk around the edge of the playground, lay string around a book and measure the string, run a finger round a shape. For missing sides, ask "Which sides together are as long as this one?" and let the child colour them. Squared paper is excellent for drawing rectilinear shapes and checking by counting edges of squares.
:::

## Where this leads {#sec-leads}

The perimeter measures the edge of a shape. The next chapter, [[measurement/area]], measures the space inside it, and you will see that two shapes with the same perimeter can have very different areas. The perimeter of a circle has a special name, the circumference, which you will meet in [[angles-and-shapes/circles]] and [[area-and-volume/circumference-and-area]].

::: summary
- The **perimeter** is the distance all the way around a shape. Add up all the sides.
- A perimeter is a length, measured in mm, cm, m or km.
- Rectangle: $P = 2 \times (l + w)$. Square: $P = 4 \times s$.
- Regular polygon with $n$ sides of length $s$: $P = n \times s$.
- In shapes made of rectangles, find missing sides from the opposite sides first.
- Cutting a rectangle from a corner keeps the perimeter the same; a notch from the middle of a side makes it longer.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-rect level=1 check="16"}
Find the perimeter of a rectangle $5$ cm long and $3$ cm wide, in centimetres.
::: solution
$2 \times (5 + 3) = 2 \times 8 = 16$ cm.
:::
:::

::: exercise {#exr-square level=1 check="32"}
A square has sides of $8$ m. What is its perimeter in metres?
::: solution
$4 \times 8 = 32$ m.
:::
:::

::: exercise {#exr-pentagon level=1 check="30"}
A regular pentagon has sides of $6$ cm. What is its perimeter in centimetres?
::: solution
A pentagon has $5$ sides: $5 \times 6 = 30$ cm.
:::
:::

::: exercise {#exr-equilateral level=2 check="9"}
An equilateral triangle has a perimeter of $27$ cm. How long is each side, in centimetres?
::: solution
It has $3$ equal sides: $27 \div 3 = 9$ cm.
:::
:::

::: exercise {#exr-width level=2 check="5"}
A rectangle has a perimeter of $26$ cm and a length of $8$ cm. How wide is it, in centimetres?
::: solution
Half the perimeter is $26 \div 2 = 13$ cm, which is one length and one width. The width is $13 - 8 = 5$ cm. Check: $2 \times (8 + 5) = 26$.
:::
:::

::: exercise {#exr-laps level=2 check="480"}
A field is a rectangle $50$ m long and $30$ m wide. Zara runs around the edge $3$ times. How many metres does she run?
::: solution
One lap is $2 \times (50 + 30) = 2 \times 80 = 160$ m. Three laps are $3 \times 160 = 480$ m.
:::
:::

::: exercise {#exr-l-room level=2 check="34"}
A rectangle $10$ cm long and $7$ cm wide has a rectangle $3$ cm by $2$ cm cut from one corner. Work out every side of the L-shape and find its perimeter in centimetres.
::: solution
The six sides are $10$, $7 - 2 = 5$, $3$, $2$, $10 - 3 = 7$ and $7$ (going round from the bottom). Their sum is $10 + 5 + 3 + 2 + 7 + 7 = 34$ cm, the same as $2 \times (10 + 7) = 34$ cm for the whole rectangle.
:::
:::

::: exercise {#exr-twelve-squares level=3 check="26"}
Twelve squares, each with sides of $1$ cm, are put together to make a rectangle. They can make a $1$ by $12$, a $2$ by $6$ or a $3$ by $4$ rectangle. Which has the largest perimeter? Give that perimeter in centimetres.
::: hint
Work out all three perimeters with $2 \times (l + w)$.
:::
::: solution
$1$ by $12$: $2 \times 13 = 26$ cm. $2$ by $6$: $2 \times 8 = 16$ cm. $3$ by $4$: $2 \times 7 = 14$ cm. The long thin $1$ by $12$ rectangle has the largest perimeter, $26$ cm. All three cover the same $12$ squares, but the thinner the rectangle, the longer its edge.
:::
:::

::: exercise {#exr-notch level=3 check="32"}
A rectangle is $8$ cm wide and $5$ cm tall. A notch $2$ cm wide and $3$ cm deep is cut from the middle of its top side. What is the perimeter of the new shape, in centimetres?
::: hint
Start with the perimeter of the rectangle. Which lengths are added by the notch, and which are taken away?
:::
::: solution
The rectangle has perimeter $2 \times (8 + 5) = 26$ cm. The notch removes $2$ cm of the top side but adds a new $2$ cm side at its bottom, so that part does not change. It also adds its two sides going down, $3$ cm each. The perimeter is $26 + 3 + 3 = 32$ cm. Check by adding every side: $8 + 5 + 3 + 3 + 2 + 3 + 3 + 5 = 32$.
:::
:::

::: exercise {#exr-posts level=3 check="20"}
A square garden has a fence with posts every $2$ m all the way round. There are $40$ posts. How long is one side of the garden, in metres?
::: hint
Going all the way round a closed shape, the number of gaps between posts is the same as the number of posts.
:::
::: solution
Around a closed loop, $40$ posts make $40$ gaps (the last post joins up with the first). Each gap is $2$ m, so the perimeter is $40 \times 2 = 80$ m. A square has $4$ equal sides, so one side is $80 \div 4 = 20$ m.
:::
:::

Look around a room and you will find shapes with straight sides everywhere: the triangle of a coat hanger, the rectangle of a door, the hexagons of a honeycomb, the octagon of some road signs. In the early years we learnt their names. Now we look closely at what makes each shape special: how many sides, which sides are equal, which are parallel, what the angles are, and how many lines of symmetry it has. Describing shapes by these **properties** is how mathematicians sort them.

## What a polygon is {#sec-polygon}

::: definition Polygon {#def-polygon}
A **polygon** is a flat, closed shape made of straight sides. The sides join end to end, and they only meet at the corners, which are called **vertices** (one **vertex**, many vertices).
:::

A circle is not a polygon, because it has no straight sides. A shape with a gap in it is not a polygon, because it is not closed.

Polygons are named by their number of sides. The number of sides is always the same as the number of vertices and the number of angles inside.

| sides | name |
|---|---|
| $3$ | triangle |
| $4$ | quadrilateral |
| $5$ | pentagon |
| $6$ | hexagon |
| $7$ | heptagon |
| $8$ | octagon |
| $9$ | nonagon |
| $10$ | decagon |
| $12$ | dodecagon |

Many of the names come from Greek number words: *penta* means five (a pentathlon has five events), *hexa* six, *octa* eight (an octopus has eight arms), *deca* ten.

::: definition Regular polygon {#def-regular}
A polygon is **regular** if all its sides are the same length **and** all its angles are the same size. Otherwise it is **irregular**.
:::

A square is a regular quadrilateral. A rectangle that is not a square is irregular: its angles are all equal, but its sides are not.

::: widget polygon
sides: 6
symmetry: true
caption: A regular hexagon with its lines of symmetry. Use the Sides buttons to change the number of sides from $3$ to $12$, and count the lines of symmetry each time. Then turn on Move corners and drag a corner: as soon as the shape is irregular, most of the lines of symmetry disappear.
:::

::: theorem Symmetry of regular polygons {#thm-symmetry}
A regular polygon with $n$ sides has exactly $n$ lines of symmetry.
:::

::: proof
Fold a regular polygon so that one corner lands on the next corner: the halves fit, because all the sides and angles are equal. Each line of symmetry goes through the centre. If the number of sides is **odd**, each line goes through one corner and the middle of the opposite side, so there is one line for each corner: $n$ lines. If the number of sides is **even**, half the lines go through two opposite corners and half go through the middles of two opposite sides. There are $n \div 2$ of each kind, and $n \div 2 + n \div 2 = n$.
:::

::: example Naming polygons {#ex-names}
Name each shape: (a) a shape with $5$ straight sides; (b) a road sign with $8$ equal sides and $8$ equal angles; (c) a shape with $4$ straight sides of different lengths.
::: solution
(a) $5$ sides: a **pentagon**.

(b) $8$ sides: an octagon. All the sides and all the angles are equal, so it is a **regular octagon**.

(c) $4$ sides: a quadrilateral. The sides are not equal, so it is an **irregular quadrilateral**.
:::
:::

## Triangles {#sec-triangles}

Triangles are sorted in two ways: by their sides and by their angles.

::: definition Kinds of triangle {#def-triangles}
By sides:

- An **equilateral** triangle has all three sides equal (and all three angles $60^\circ$).
- An **isosceles** triangle has two equal sides.
- A **scalene** triangle has no equal sides.

By angles:

- A **right-angled** triangle has one right angle.
- An **obtuse-angled** triangle has one obtuse angle.
- An **acute-angled** triangle has all three angles acute.
:::

In drawings, equal sides are marked with the same small dash across them.

::: theorem Isosceles triangles {#thm-isosceles}
In an isosceles triangle, the two angles at the ends of the third side are equal. They are called the **base angles**.
:::

::: proof
Cut out an isosceles triangle and fold it in half so that the two equal sides lie on top of each other. They are the same length, so their ends meet exactly, and the third side folds onto itself. The two base angles land exactly on top of each other, so they are the same size. The fold is a line of symmetry of the triangle.
:::

::: example The top angle {#ex-top}
An isosceles triangle has a top angle of $40^\circ$ between its two equal sides. Find the two base angles.
::: solution
The angles of a triangle add up to $180^\circ$ ([[angles-and-shapes/angle-facts]]), so the two base angles together are $180 - 40 = 140$ degrees.

They are equal ([[#thm-isosceles]]), so each one is $140 \div 2 = 70$ degrees.

Check: $40 + 70 + 70 = 180$.
:::
:::

::: example The base angles {#ex-base}
One base angle of an isosceles triangle is $65^\circ$. Find the other two angles.
::: solution
The other base angle is equal to it: $65^\circ$.

The two base angles add up to $65 + 65 = 130$ degrees, so the top angle is $180 - 130 = 50$ degrees.
:::
:::

::: warning Which angles are equal?
The equal angles of an isosceles triangle are the ones **at the ends of the odd side**, not the ones at the ends of an equal side. Find the two equal sides first: the angle between them is the odd one out, and the other two angles are equal. A triangle need not be drawn "standing up" for this to work.
:::

## Quadrilaterals {#sec-quadrilaterals}

To describe quadrilaterals we need one more word.

::: definition Parallel {#def-parallel}
Two straight lines are **parallel** if they go in exactly the same direction, so they stay the same distance apart and never meet, however far they are drawn. Railway tracks and the lines on writing paper are parallel. In drawings, parallel sides are marked with matching arrows.
:::

The special quadrilaterals and their properties:

| shape | sides | angles | pairs of parallel sides | lines of symmetry |
|---|---|---|---|---|
| square | all $4$ equal | all right angles | $2$ | $4$ |
| rectangle | opposite sides equal | all right angles | $2$ | $2$ |
| rhombus | all $4$ equal | opposite angles equal | $2$ | $2$ |
| parallelogram | opposite sides equal | opposite angles equal | $2$ | $0$ |
| trapezium | | | $1$ | $0$ or $1$ |
| kite | two pairs of equal sides next to each other | one pair of opposite angles equal | $0$ | $1$ |

::: remark Families of shapes
A square has every property of a rectangle (four right angles, opposite sides equal), so **every square is a rectangle**, a special one with all its sides equal. In the same way every square is a rhombus, and every rectangle and every rhombus is a parallelogram. It is like saying every robin is a bird, but not every bird is a robin.
:::

::: widget polygon
points: 0,0; 4,0; 5,3; 1,3
symmetry: true
angles: true
caption: This is a parallelogram. Drag its corners to make a rectangle, then a square, a rhombus, a kite and a trapezium. The figure names the shape. Watch the angles: whatever shape you make, the four angles add up to $360^\circ$.
:::

::: theorem Angles in a quadrilateral {#thm-quad}
The four angles inside any quadrilateral add up to $360^\circ$.
:::

::: proof
Draw a line from one corner to the opposite corner (a **diagonal**). It cuts the quadrilateral into two triangles. The angles of each triangle add up to $180^\circ$, and together the six angles of the two triangles make up exactly the four angles of the quadrilateral. So the four angles add up to $180 + 180 = 360$ degrees.
:::

::: example A missing angle {#ex-quad}
Three angles of a quadrilateral are $75^\circ$, $110^\circ$ and $85^\circ$. Find the fourth.
::: solution
The four angles add up to $360^\circ$ ([[#thm-quad]]).

$75 + 110 + 85 = 270$ and $360 - 270 = 90$.

The fourth angle is $90^\circ$, a right angle.
:::
:::

::: example Which quadrilateral? {#ex-which}
A quadrilateral has four equal sides, but its angles are not right angles. What is it called? How many lines of symmetry does it have?
::: solution
Four equal sides: a square or a rhombus. It has no right angles, so it is not a square. It is a **rhombus**, and it has $2$ lines of symmetry: its two diagonals.
:::
:::

::: quiz
Which of these is true?
- [x] Every square is a rectangle.
- [ ] Every rectangle is a square.
- [x] Every rectangle is a parallelogram.
::: solution
A square has four right angles and opposite sides equal, so it is a rectangle (with all sides equal too). A rectangle with a long side and a short side is not a square. A rectangle has two pairs of parallel sides, so it is a parallelogram.
:::
:::

## Angles of regular polygons {#sec-regular-angles}

::: example The angle of a regular hexagon {#ex-hexagon}
Find the size of each angle of a regular hexagon.
::: solution
Join the centre of the hexagon to all $6$ corners. This cuts it into $6$ triangles that are all the same.

The $6$ angles at the centre go all the way round, so each is $360 \div 6 = 60$ degrees.

Each triangle is isosceles (its two lines from the centre are the same length), so its two other angles are equal: $(180 - 60) \div 2 = 60$ degrees each. So the triangles are equilateral.

Each angle of the hexagon is made of two of these angles: $60 + 60 = 120$ degrees.
:::
:::

This is why hexagons fit together with no gaps, like the cells of a honeycomb: three angles of $120^\circ$ make $360^\circ$, a whole turn around each point.

::: quiz
How many lines of symmetry does a regular octagon have?
- [ ] $4$
- [x] $8$
- [ ] $16$
::: solution
A regular polygon with $n$ sides has $n$ lines of symmetry ([[#thm-symmetry]]). An octagon has $8$ sides, so it has $8$ lines: $4$ through opposite corners and $4$ through the middles of opposite sides.
:::
:::

::: history Regular polygons with ruler and compasses
Greek geometers such as **Euclid** knew how to draw a regular triangle, square, pentagon and hexagon using only a straight edge and a pair of compasses. For two thousand years nobody found a way to do the same for a regular polygon with $7$, $11$ or $17$ sides. In $1796$ a young German student, **Carl Friedrich Gauss**, showed that the regular $17$-sided polygon can be drawn in this way. He was so proud of it that it helped him decide to become a mathematician.
:::

::: note For parents and teachers
Geoboards, lolly sticks or strips of card with paper fasteners are excellent for building shapes and changing them: a square of four sticks can be pushed over into a rhombus. Children often think a square turned on its corner is a "diamond" and no longer a square; turning the paper round settles it. Expect confusion over families of shapes (is a square a rectangle?), and talk it through with the property table. Some books define a trapezium as having **exactly** one pair of parallel sides, others as **at least** one; either is fine as long as it is used consistently. Next: [[angles-and-shapes/circles]].
:::

## Where this leads {#sec-leads}

Polygons come back again and again. Their perimeters and areas are in [[measurement/perimeter]] and [[measurement/area]]. Solid shapes have polygons as faces ([[angles-and-shapes/3d-shapes-and-nets]]). In secondary school, [[geometric-reasoning/angles-in-polygons]] finds the angle sum of a polygon with any number of sides, and [[geometric-reasoning/congruence]] asks when two triangles are exactly the same.

::: summary
- A **polygon** is a flat closed shape with straight sides; it has as many vertices and angles as sides.
- A **regular** polygon has all sides equal and all angles equal; a regular polygon with $n$ sides has $n$ lines of symmetry.
- Triangles are **equilateral**, **isosceles** or **scalene** by their sides, and acute-, right- or obtuse-angled by their angles.
- The two **base angles** of an isosceles triangle are equal.
- Special quadrilaterals (square, rectangle, rhombus, parallelogram, trapezium, kite) are told apart by their sides, angles, **parallel** sides and symmetry; a square is a special rectangle.
- The angles of a quadrilateral add up to $360^\circ$, because a diagonal cuts it into two triangles.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-octagon level=1 check="8"}
How many sides does an octagon have?
::: solution
An octagon has $8$ sides (and $8$ vertices and $8$ angles).
:::
:::

::: exercise {#exr-pentagon level=1 check="5"}
How many lines of symmetry does a regular pentagon have?
::: solution
A regular polygon with $5$ sides has $5$ lines of symmetry. Each one goes through a corner and the middle of the opposite side.
:::
:::

::: exercise {#exr-iso-top level=1 check="40"}
The angle between the two equal sides of an isosceles triangle is $100^\circ$. How big is each base angle?
::: solution
The two base angles together are $180 - 100 = 80$ degrees. They are equal, so each one is $80 \div 2 = 40$ degrees.
:::
:::

::: exercise {#exr-equilateral level=2 check="9"}
An equilateral triangle has a perimeter (the distance all the way round) of $27$ cm. How long is each side, in centimetres?
::: solution
The three sides are equal and add up to $27$ cm, so each one is $27 \div 3 = 9$ cm.
:::
:::

::: exercise {#exr-parallelogram level=2 check="60"}
Three angles of a quadrilateral are $120^\circ$, $60^\circ$ and $120^\circ$. Find the fourth angle.
::: solution
The angles add up to $360^\circ$. $120 + 60 + 120 = 300$ and $360 - 300 = 60$. The fourth angle is $60^\circ$. (The opposite angles are equal in pairs, so this could be a parallelogram.)
:::
:::

::: exercise {#exr-kite level=2 check="60"}
A kite has two equal angles of $110^\circ$. Its third angle is $80^\circ$. Find its fourth angle.
::: solution
The four angles of a quadrilateral add up to $360^\circ$. $110 + 110 + 80 = 300$ and $360 - 300 = 60$. The fourth angle is $60^\circ$.
:::
:::

::: exercise {#exr-rectangle level=2 check="2"}
How many lines of symmetry does a rectangle that is not a square have?
::: solution
A rectangle has $2$ lines of symmetry: one across the middle and one down the middle. The lines from corner to corner are **not** lines of symmetry: if you fold a long rectangle along a diagonal, the two halves do not fit on top of each other.
:::
:::

::: exercise {#exr-octagon-angle level=3 check="135"}
Find the size of each angle of a regular octagon.
::: hint
Do the same as in [[#ex-hexagon]]: join the centre to all $8$ corners.
:::
::: solution
Joining the centre to the $8$ corners makes $8$ equal isosceles triangles. The angles at the centre go all the way round, so each is $360 \div 8 = 45$ degrees.

The two base angles of each triangle add up to $180 - 45 = 135$ degrees, so each is $135 \div 2 = 67.5$ degrees.

Each angle of the octagon is made of two base angles: $67.5 + 67.5 = 135$ degrees.
:::
:::

::: exercise {#exr-diagonals level=3 check="9"}
A **diagonal** of a polygon is a straight line joining two corners that are not next to each other. How many diagonals does a hexagon have?
::: hint
How many diagonals start at one corner? Be careful not to count any diagonal twice. You can check with the Diagonals button in the figure above.
:::
::: solution
A hexagon has $6$ corners. From one corner you can go to every other corner except itself and its two neighbours: $6 - 3 = 3$ diagonals.

Six corners with $3$ diagonals each gives $6 \times 3 = 18$, but that counts every diagonal twice, once from each end. So there are $18 \div 2 = 9$ diagonals.
:::
:::

Draw a big square. Now draw one line down the middle and one line across the middle. How many squares can you see? Most people say 4. But look again: the big square you drew first is still there! So there are **5** squares. Shapes like to hide inside other shapes. In this lesson we learn to find every one of them.

## Hidden shapes {#sec-hidden}

When lines cross a shape, they make small pieces. But small pieces can join together to make bigger shapes. A puzzle solver counts **all** of them.

::: definition Shapes in a picture {#def-in-picture}
A shape is **in the picture** if its sides are all drawn along lines of the picture. It can be one small piece, or several pieces joined together.
:::

::: example One line in a triangle {#ex-one-line}
Draw a triangle. Draw one line from the top corner down to the bottom side. How many triangles are there?
::: solution
The line cuts the triangle into 2 small triangles: one on the left and one on the right.

But the big triangle is still there too: the two small ones together make it.

$2 + 1 = 3$. There are **3 triangles**.
:::
:::

::: warning Do not forget the big one
The most common mistake is to count only the small pieces. The whole shape, and shapes made of 2, 3 or more pieces, count too.
:::

## Count by size {#sec-by-size}

To count everything once, we need a plan. The best plan is to sort the shapes by size.

::: theorem Count by size {#thm-by-size}
To count all the shapes in a picture, count the shapes made of 1 piece, then those made of 2 pieces, then 3 pieces, and so on, up to the whole picture. Then add the numbers.
:::

::: proof
Every shape in the picture is made of some number of pieces: 1, or 2, or 3, … So every shape belongs to exactly one size group. If we count each group carefully, every shape is counted once, and none is missed.
:::

::: example Two lines in a triangle {#ex-two-lines}
Draw a triangle. Draw two lines from the top corner down to the bottom side. How many triangles are there?
::: solution
The bottom side is cut into 3 pieces. Call the small triangles A, B, C from left to right.

- 1 piece: A, B, C. That is 3.
- 2 pieces side by side: A with B, and B with C. That is 2.
- 3 pieces: A with B with C, the big triangle. That is 1.

$3 + 2 + 1 = 6$. There are **6 triangles**.
:::
:::

::: example Rectangles in a strip {#ex-strip}
Three squares stand side by side in a strip. How many rectangles are there? (Remember: a square is a special rectangle.)
::: solution
Count by size.

- 1 square: 3.
- 2 squares side by side: the left two and the right two. That is 2.
- 3 squares: the whole strip. That is 1.

$3 + 2 + 1 = 6$. There are **6 rectangles**.
:::
:::

::: widget polygon
points: 0,0; 3,0; 3,1; 0,1
caption: A strip 3 squares long on the grid. Find the 3 small squares, the 2 rectangles made of 2 squares, and the whole strip. Drag the right-hand corners to make the strip 4 squares long. How many rectangles now?
:::

::: theorem The 3, 2, 1 pattern {#thm-321}
If small pieces sit side by side in one row, like the triangles from one corner or the squares in a strip, then with 3 pieces there are $3 + 2 + 1$ shapes, and with 4 pieces there are $4 + 3 + 2 + 1$ shapes.
:::

::: proof
A shape is a group of pieces next to each other in the row. With 4 pieces: there are 4 groups of 1 piece. A group of 2 can start at the 1st, 2nd or 3rd piece: 3 groups. A group of 3 can start at the 1st or 2nd piece: 2 groups. A group of 4 is the whole row: 1 group. Each bigger size has one fewer place to start.
:::

::: quiz
A strip has 2 squares side by side. How many rectangles are there?
- [ ] 2
- [x] 3
- [ ] 4
::: solution
2 small squares, and the whole strip made of both: $2 + 1 = 3$.
:::
:::

## Squares in a grid {#sec-grid}

::: example The 2 by 2 grid {#ex-grid-2}
A big square is cut into 4 small squares, 2 rows of 2. How many squares are there?
::: solution
Count by size.

- small squares: 4.
- squares made of 2 by 2 small squares: only the big one. That is 1.

$4 + 1 = 5$. There are **5 squares**.
:::
:::

::: theorem Squares in a 3 by 3 grid {#thm-grid-3}
A square cut into 3 rows of 3 small squares has $9 + 4 + 1 = 14$ squares.
:::

::: proof
Count by size. Small squares: 3 rows of 3, which is 9. Squares made of 2 by 2 small squares: such a square can sit at the top left, top right, bottom left or bottom right of the grid, which is 4. Squares made of 3 by 3: the whole grid, which is 1. So $9 + 4 + 1 = 14$.
:::

::: widget array
rows: 4
cols: 4
caption: These 16 dots are the corners of a 3 by 3 grid of small squares. Find the 9 small squares, then the 4 squares with 3 dots on each side, then the 1 biggest square.
:::

## Triangles with crossing lines {#sec-crossing}

::: example A square with two diagonals {#ex-diagonals}
Draw a square and both lines from corner to corner (the **diagonals**). How many triangles are there?
::: solution
The diagonals cut the square into 4 small triangles.

- 1 piece: 4 small triangles.
- 2 pieces: two small triangles next to each other make a half of the square. Each diagonal cuts the square into 2 halves, and there are 2 diagonals, so there are $2 + 2 = 4$ halves.
- 3 pieces: three small triangles together do not make a triangle.
- 4 pieces: the whole square is not a triangle.

$4 + 4 = 8$. There are **8 triangles**.
:::
:::

::: widget polygon
sides: 4
diagonals: true
caption: A square with its diagonals. Find the 4 small triangles. Then find the 4 big triangles, each made of 2 small ones. Use a finger to trace each one.
:::

::: history Make a plan
In 1945 the Hungarian mathematician **George Pólya** wrote a famous little book about solving problems, *How to Solve It*. He said: first understand the problem, then make a plan, then carry out the plan, and at the end look back and check. Counting by size is a plan like that.
:::

::: note For parents and teachers
Draw the pictures large and let the child colour each shape they find with a new colour, or trace it with a finger while saying its size. Keep a written list: "1 piece: 3. 2 pieces: 2. 3 pieces: 1." Expect children to forget the whole shape and to count some shapes twice; the size list fixes both. Later, [[olympiad-counting-logic/ways-of-counting]] counts more cleverly still.
:::

::: summary
- Shapes hide in pictures: pieces join to make bigger shapes, and the whole picture may be one of them.
- Count **by size**: 1 piece, 2 pieces, 3 pieces, … up to the whole, then add.
- With pieces side by side in one row, the counts make the pattern $3 + 2 + 1$ or $4 + 3 + 2 + 1$.
- A 2 by 2 grid has 5 squares; a 3 by 3 grid has 14.
- A square with both diagonals has 8 triangles.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-strip-2 level=1 check="3"}
Two squares stand side by side. How many rectangles are there? Remember that squares count as rectangles.
::: solution
2 small squares and 1 rectangle made of both: $2 + 1 = 3$.
:::
:::

::: exercise {#exr-one-diagonal level=1 check="2"}
A square is cut by one line from corner to corner. How many triangles are there?
::: solution
The line cuts the square into **2** triangles. The whole square is not a triangle, so the answer is 2.
:::
:::

::: exercise {#exr-midpoints level=2 check="5"}
A big triangle is cut into 4 small triangles: 3 pointing up at the corners and 1 upside down in the middle. How many triangles are there?
::: solution
Count by size. 1 piece: 4 small triangles. 2 or 3 pieces: no triangle is made. 4 pieces: the big triangle. $4 + 1 = 5$.
:::
:::

::: exercise {#exr-not-squares level=2 check="4"}
A square is cut into a 2 by 2 grid of small squares. How many rectangles are there that are **not** squares?
::: solution
The rectangles that are not squares are made of 2 small squares. Side by side: the top row and the bottom row, which is 2. One above the other: the left column and the right column, which is 2.

$2 + 2 = 4$.
:::
:::

::: exercise {#exr-strip-4 level=2 check="10"}
Four squares stand side by side in a strip. How many rectangles are there?
::: solution
By size: 4 of 1 square, 3 of 2 squares, 2 of 3 squares, 1 of 4 squares. $4 + 3 + 2 + 1 = 10$.
:::
:::

::: exercise {#exr-grid-3 level=3 check="14"}
A big square is cut into 3 rows of 3 small squares. How many squares are there?
::: hint
Count the small squares, then the squares made of 2 by 2 small squares, then the biggest.
:::
::: solution
Small squares: 9. Squares of 2 by 2: at the top left, top right, bottom left and bottom right, which is 4. The whole square: 1. $9 + 4 + 1 = 14$.
:::
:::

::: exercise {#exr-three-lines level=3 check="10"}
Draw a triangle. Draw 3 lines from the top corner down to the bottom side. How many triangles are there?
::: hint
How many small triangles are there along the bottom?
:::
::: solution
The bottom side is cut into 4 pieces, so there are 4 small triangles side by side. Count by size: $4 + 3 + 2 + 1 = 10$ triangles.
:::
:::

::: exercise {#exr-two-floors level=3 check="6"}
Draw a triangle. Draw one line from the top corner down to the bottom side. Then draw one line straight across the triangle, from the left side to the right side, so that it crosses the first line. How many triangles are there?
::: hint
Cover the bottom part of the picture. How many triangles are in the top part? Now uncover it.
:::
::: solution
Every triangle has the top corner as one of its corners, and its bottom side lies on the line across or on the bottom side.

Triangles with their bottom on the line across: 2 small ones and the 2 together, which is 3. Triangles with their bottom on the bottom side: 2 small ones and the whole triangle, which is 3.

$3 + 3 = 6$ triangles.
:::
:::

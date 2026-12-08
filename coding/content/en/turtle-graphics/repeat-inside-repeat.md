Take a square of paper and push a pin through one corner, into a cork board. Draw round the square. Now turn the paper a little way round the pin, and draw round it again. Turn, draw, turn, draw … When you have gone all the way round, the squares overlap to make a pattern like a flower or a star-shaped window.

The turtle can do this too. Drawing one square is a loop: forward and turn, four times. Drawing the flower is *another* loop: draw a square and turn a little, twelve times. So the flower is a loop with a loop inside it. In this chapter we learn how Python runs a loop inside a loop, count how many times things happen, and use loops inside loops to draw rings, flowers and rows of tiles.

## A loop inside a loop {#sec-nested}

::: definition Nested loop {#def-nested}
A **nested loop** is a loop inside another loop. The loop on the outside is the **outer loop** and the one inside it is the **inner loop**. In Python, the inner loop and everything in it are indented one step further than the outer loop.
:::

Here is the flower from the introduction:

```python
import turtle

t = turtle.Turtle()
for i in range(12):
    for j in range(4):
        t.forward(80)
        t.left(90)
    t.left(30)

turtle.done()
```

Look carefully at the indents. `t.forward(80)` and `t.left(90)` are indented twice: they belong to the inner loop, `for j in range(4):`, which draws one square. `t.left(30)` is indented once: it belongs to the outer loop, but not to the inner one, so it runs once after each square. The two loops use different letters, `i` and `j`, so that each has its own counter.

::: example The ring of squares {#ex-ring}
Explain what the flower program draws, and why the turtle ends where it started.

::: solution
Each time round the **outer** loop, two things happen:

1. The inner loop runs completely: forward 80 and left 90, four times. That draws a square, and the turtle comes back to the middle facing the same way as before the square.
2. `t.left(30)` turns the turtle 30° on the spot.

So the outer loop draws a square, turns 30°, draws a square, turns 30° … twelve times. Each square is turned 30° further round than the one before. All twelve squares share one corner, the starting point, and together they make a round pattern like a flower.

The turns between squares add up to 12 × 30 = 360°, a whole turn. So after the twelfth square the turtle is facing right again, at the start, and the last square lands exactly where the first one was drawn.
:::
:::

Play with the number of squares in the figure. The figure writes "repeat" for each loop, so `repeat k [ … ]` is the outer loop and `repeat 4 [ … ]` is the inner loop.

::: widget turtle
program: repeat k [repeat 4 [forward 80; left 90]; left 360/k]
sliders: k=12:2:36:1
heading: 0
grid: false
size: 300
speed: 30
caption: A ring of k squares, turning 360 ÷ k degrees between them. Press play and watch the inner loop draw a whole square before the outer loop turns. Then move the slider: try 4, 6, 8 and 36. Which numbers make the prettiest pattern?
:::

::: theorem How nested loops run {#thm-nested}
Each time the outer loop goes round **once**, the inner loop runs **all the way through**. If the outer loop goes round **a** times and the inner loop goes round **b** times, the lines inside the inner loop run **a × b** times.
:::

In the flower, `t.forward(80)` runs 12 × 4 = 48 times: 48 lines drawn. `t.left(30)` is only in the outer loop, so it runs 12 times.

::: example Watching the counters {#ex-counters}
We can see the order in which nested loops run without the turtle, by printing the two counters. What does this program print?

```python
for i in range(2):
    for j in range(3):
        print(i, j)
```

::: solution
`range(2)` counts 0, 1 and `range(3)` counts 0, 1, 2. (Python starts counting at 0.) For each value of `i`, the inner loop runs all its values of `j`:

Output:

```text
0 0
0 1
0 2
1 0
1 1
1 2
```

The program prints 2 × 3 = 6 lines. `i` changes slowly, `j` changes fast, like the hour and minute hands of a clock: the minute hand goes all the way round for every step of the hour hand.
:::
:::

## Turning the pattern all the way round {#sec-rule}

How much should the turtle turn between the shapes? The answer is the same rule as for polygons. To get all the way round and back to the start, the turns between the copies must add up to 360°.

::: theorem The ring rule {#thm-ring}
To draw **k** copies of a shape in a ring, turning the same amount between them, turn **360 ÷ k** degrees after each copy. The shape itself must bring the turtle back to where it started, facing the same way.
:::

The second sentence matters. A square drawn with a loop of four `left(90)` turns ends where it started, facing the same way, so the ring rule works. A shape that ends somewhere else would make the ring wander off across the screen.

::: algorithm Draw a ring of shapes {#alg-ring}
1. Write the inner loop that draws one shape and brings the turtle home.
2. Choose how many copies you want: **k**.
3. Put the inner loop inside `for i in range(k):`, indenting it one more step.
4. Add, inside the outer loop but after the inner loop, a turn of 360 ÷ k.
:::

::: example A hexagon made of triangles {#ex-hextri}
Use the ring rule to draw 6 equilateral triangles with sides of 100 round one point. What shape do they make together?

::: solution
One triangle is the inner loop: three times forward 100, left 120. It brings the turtle home. With k = 6 copies, the turn between them is 360 ÷ 6 = 60°.

```python
import turtle

t = turtle.Turtle()
for i in range(6):
    for j in range(3):
        t.forward(100)
        t.left(120)
    t.left(60)

turtle.done()
```

Each triangle has a 60° corner at the middle, and six of those fill the whole turn exactly: 6 × 60 = 360. So the triangles fit together with no gaps and no overlaps, and make a **regular hexagon** cut into six slices, like a cake. The program draws 6 × 3 = 18 lines, but several of them are drawn twice, where two triangles share a side.
:::
:::

You can change the shape as well as the number of copies. In this figure, the inner loop draws a polygon with n sides of 60.

::: widget turtle
program: repeat k [repeat n [forward 60; left 360/n]; left 360/k]
sliders: k=10:2:24:1; n=5:3:10:1
heading: 0
grid: false
size: 360
speed: 40
drawn: true
caption: A ring of k polygons with n sides. It starts as 10 pentagons. Try 6 triangles (does it make a hexagon?), 8 squares, and 24 hexagons. Count the lines the turtle draws: it is k × n, even when some of them lie on top of each other.
:::

::: warning Put the turn between shapes in the right loop
The turn between the shapes must be indented **once**, in the outer loop. If it is indented twice, it joins the inner loop:

```python
for i in range(12):
    for j in range(4):
        t.forward(80)
        t.left(90)
        t.left(30)
```

Now every side is followed by a turn of 90 + 30 = 120°, so the "square" is really a triangle with one side drawn twice. The program draws the same triangle over and over, 48 lines in all, and we see only one triangle. When a pattern looks wrong, look first at the indents: each line should be in the loop where it belongs.
:::

::: quiz
How many times does `t.forward(30)` run?

```python
for i in range(3):
    for j in range(5):
        t.forward(30)
        t.left(72)
    t.left(120)
```

- [ ] 8
- [x] 15
- [ ] 18
- [ ] 35
::: solution
The inner loop runs `t.forward(30)` 5 times, and the whole inner loop runs once for each of the 3 times round the outer loop: 3 × 5 = **15**. (It draws three pentagons, turned 120° from each other.)
:::
:::

## Rows of tiles {#sec-tiles}

Not every pattern goes round in a ring. If, between shapes, the turtle **moves** instead of turning, the shapes go in a row.

::: example A row of tiles {#ex-row}
What does this program draw?

```python
import turtle

t = turtle.Turtle()
for i in range(5):
    for j in range(4):
        t.forward(40)
        t.left(90)
    t.forward(40)

turtle.done()
```

::: solution
The inner loop draws a square with sides of 40 and brings the turtle back to its bottom left corner, facing right. Then `t.forward(40)` moves the turtle along the bottom of that square to its bottom right corner, which is where the next square should start. (It draws over a line that is already there, so we see no extra line.)

The outer loop does this 5 times, so the picture is a **row of 5 squares** touching each other, like tiles on a wall. The turtle ends 5 × 40 = 200 steps to the right of the start, facing right.
:::
:::

::: widget turtle
program: repeat 5 [repeat 4 [forward 40; left 90]; forward 40]
heading: 0
grid: true
size: 400
speed: 6
caption: The row of tiles. Step through it and find the moment when the turtle finishes a square and walks along its bottom edge to the start of the next one. Why does that walk not leave a new line on the picture?
:::

::: history
In 1965 the British engineer Denys Fisher brought out a toy called the **Spirograph**: plastic wheels with holes for a pen, rolled round inside and outside plastic rings. A child turning the wheel round and round, and then round the ring again, draws curly flower-like patterns, made by one turning movement inside another. It is the same idea as a nested loop: one regular movement going round inside another, until the pattern comes back to where it began.
:::

## Try it yourself

**Paper and pin.** Do the activity from the start of the chapter: cut out a paper square, pin one corner to some card, and draw round it, turning it a little each time. Count how many squares you drew before you got back to the first one. Then write the turtle program for your pattern.

**Your own flower.** Make a ring of 8 hexagons, a ring of 20 triangles, and a ring of 36 small squares. Which one looks most like a flower? Can you change your program so that the sides are shorter and the ring fits nicely on the screen?

## Where this leads

The programs in this chapter are starting to get long, and the square loop keeps appearing inside other loops. In [[turtle-graphics/procedures]] we give the square loop a name of its own, so that the flower program can say "draw a square" in one line. In [[turtle-graphics/stars-and-spirals]] we make rings with more surprising shapes. Nested loops are used for much more than drawing: in [[python-1/for-loops-and-range]] they print times tables and grids.

::: summary
- A **nested loop** is a loop inside a loop. The inner loop is indented one step further.
- Each time the outer loop goes round once, the inner loop runs all the way through. Lines in the inner loop run **outer × inner** times.
- **The ring rule:** for k copies of a shape round a point, draw the shape (ending where it started), then turn **360 ÷ k**, k times.
- Moving instead of turning between copies makes a row of shapes, like tiles.
- Indentation decides which loop a line belongs to. A turn indented one step too far changes the whole picture.
:::

## Exercises

::: exercise Count the lines {level=1 check="24"}
How many lines does this program draw (counting lines drawn on top of each other)? (Enter the number.)

```python
for i in range(6):
    for j in range(4):
        t.forward(50)
        t.left(90)
    t.left(60)
```

::: solution
`t.forward(50)` is in the inner loop: it runs 6 × 4 = **24** times. The picture is a ring of 6 squares.
:::
:::

::: exercise The turn between {level=1 check="45"}
You want to draw a ring of 8 squares. How many degrees should the turtle turn after each square? (Enter the number.)

::: solution
The turns between the squares must add up to 360°: 360 ÷ 8 = **45°**.
:::
:::

::: exercise Which loop? {level=1}
In this program, which lines are in the inner loop, which are in the outer loop only, and which are not in any loop?

```python
t.left(90)
for i in range(3):
    t.forward(20)
    for j in range(4):
        t.forward(60)
        t.right(90)
turtle.done()
```

::: solution
- In the **inner** loop (indented twice): `t.forward(60)` and `t.right(90)`.
- In the **outer** loop only (indented once): `t.forward(20)` and the line `for j in range(4):` itself.
- In **no** loop: `t.left(90)` and `turtle.done()`.
:::
:::

::: exercise Ten pentagons {level=2}
Write a program that draws a ring of 10 regular pentagons with sides of 60.

::: solution
A pentagon turns 360 ÷ 5 = 72° at each corner. Ten copies need a turn of 360 ÷ 10 = 36° between them.

```python
import turtle

t = turtle.Turtle()
for i in range(10):
    for j in range(5):
        t.forward(60)
        t.left(72)
    t.left(36)

turtle.done()
```

The program draws 10 × 5 = 50 lines. The second figure in this chapter, with k = 10 and n = 5, shows the picture.
:::
:::

::: exercise Predict the output {level=2}
Write down exactly what this program prints.

```python
for i in range(3):
    for j in range(2):
        print(i, j)
```

::: solution
For each `i` (0, 1, 2), the inner loop prints `j` = 0 and then 1:

```text
0 0
0 1
1 0
1 1
2 0
2 1
```

3 × 2 = 6 lines.
:::
:::

::: exercise A row of triangles {level=2}
Write a program that draws a row of 4 equilateral triangles with sides of 50, standing side by side on a line, like a row of mountain tops.

::: solution
```python
import turtle

t = turtle.Turtle()
for i in range(4):
    for j in range(3):
        t.forward(50)
        t.left(120)
    t.forward(50)

turtle.done()
```

The inner loop draws a triangle and brings the turtle back to its bottom left corner, facing right. `t.forward(50)` moves it along the base to the start of the next triangle. The four bases join into one line 200 steps long.
:::
:::

::: exercise Only one triangle {level=3}
Sam wanted a ring of 12 squares, but saw only one triangle. Here is the program. Explain what went wrong, and fix it.

```python
for i in range(12):
    for j in range(4):
        t.forward(80)
        t.left(90)
        t.left(30)
```

::: solution
`t.left(30)` is indented twice, so it is in the inner loop. After every side the turtle turns 90 + 30 = 120°, which is the turn for a triangle. Each run of the inner loop draws a triangle and one side again. Each time it ends having turned 4 × 120 = 480°, which is one whole turn plus 120°, and it is one corner further round the same triangle. So every line lands on a side of the same triangle, and that one triangle is drawn over and over (48 lines). The fix is to indent `t.left(30)` only once:

```python
for i in range(12):
    for j in range(4):
        t.forward(80)
        t.left(90)
    t.left(30)
```
:::
:::

::: exercise A grid of tiles {level=3}
Write a program that draws a grid of 3 rows of 3 squares, each 40 by 40, so that they make one big square cut into 9 small ones. You may use a loop inside a loop inside a loop.

::: hint
Use the row of tiles from [[#ex-row]] for one row. After a row, walk back to the start of the row, and up by one square, ready for the next row.
:::
::: solution
```python
import turtle

t = turtle.Turtle()
for row in range(3):
    for col in range(3):
        for side in range(4):
            t.forward(40)
            t.left(90)
        t.forward(40)
    t.back(120)
    t.left(90)
    t.forward(40)
    t.right(90)

turtle.done()
```

The two inner loops draw one row of 3 tiles, leaving the turtle at the right end of the row. `t.back(120)` takes it back to the left end, and `left`, `forward(40)`, `right` lift it up by one square, facing right again. The outer loop does this for 3 rows. The loops can be called anything: here `row`, `col` and `side` make the program easier to read than `i`, `j` and `k`. The smallest squares are drawn 3 × 3 = 9 times, and the turtle finishes at the top left corner of the grid, facing right.
:::
:::

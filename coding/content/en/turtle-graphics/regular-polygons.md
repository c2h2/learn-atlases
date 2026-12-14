Here is the square program from the last chapter:

```python
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
```

Eight lines, but really it says one thing: "walk 100 and turn left 90, four times". Now imagine drawing a shape with 12 sides this way: 24 lines, and if you want to change the side length you must change 12 numbers without missing one. In [[floor-robots/shortcuts-with-repeat]] the robot had a shortcut for this: **repeat**. Python has one too. In this chapter we meet Python's `for` loop, use it to draw triangles, pentagons, hexagons and shapes that look almost like circles, and discover one simple rule that gives the turn for every one of them.

## The for loop {#sec-for}

::: definition Loop {#def-loop}
A **loop** makes the computer do some instructions again and again. In Python,

```python
for i in range(4):
    t.forward(100)
    t.left(90)
```

means "do the indented lines 4 times". The lines that belong to the loop are **indented**: they start with 4 spaces.
:::

Read the first line as "repeat 4 times". The `for`, the `i`, the `in`, `range`, the brackets and the **colon** `:` at the end must all be there. (The `i` counts the times round the loop: 0, 1, 2, 3. We will use it in later chapters; for now we just need it to be there.) In IDLE, when you press Enter after a line ending in a colon, the editor indents the next line for you.

::: example A square with a loop {#ex-square-loop}
Write the square program using a loop.

::: solution
```python
import turtle

t = turtle.Turtle()
for i in range(4):
    t.forward(100)
    t.left(90)

turtle.done()
```

It draws exactly the same square as the eight-line program. Python runs the two indented lines, then the two indented lines again, four times in all. After the fourth time it moves on to the first line that is **not** indented, `turtle.done()`.

Changing the size of the square now means changing one number, `100`, instead of four.
:::
:::

::: theorem What a for loop does {#thm-for}
`for i in range(n):` runs the indented lines under it **n times**, from top to bottom each time. Lines before the loop run once, before it; the first line after it that is not indented runs once, after it.
:::

Here is the same loop drawn as a flowchart: a picture of a program with boxes and arrows. Follow the arrows with your finger. The arrow that goes back up is what makes it a loop.

::: widget flowchart
nodes: s,start,Start; d,decision,Done 4 times?; a,process,forward 100; b,process,left 90; e,stop,Stop
edges: s>d; d>a,No; a>b; b>d; d>e,Yes
caption: The square loop as a flowchart. Start at the top. Each time you reach the diamond, ask "Have we done it 4 times yet?" If not, draw a side, turn, and go back up to the diamond. How many times do you pass through the diamond? (Five: four times the answer is No, and the fifth time it is Yes.)
:::

::: warning Indent the lines that repeat, and only those
Only the indented lines belong to the loop. If you forget to indent `t.left(90)`:

```python
for i in range(4):
    t.forward(100)
t.left(90)
```

the turtle walks forward 100 four times in a row, making one long line 400 steps long, and only then turns once. If you forget to indent **every** line after the colon, Python stops with

```text
IndentationError: expected an indented block after 'for' statement on line 4
```

(the line number is the line of your `for`). Use 4 spaces for each indent, and let the editor help you. And remember the colon: `for i in range(4)` without `:` is a `SyntaxError`.
:::

## Regular polygons {#sec-polygons}

::: definition Regular polygon {#def-regular-polygon}
A **polygon** is a flat shape with straight sides that closes up. It is **regular** if all its sides are the same length **and** all its corners are the same size.
:::

The square is a regular polygon with 4 sides. A rectangle that is not a square is not regular: its corners are all the same, but its sides are not. Regular polygons have names that count their sides:

| sides | name |
|---|---|
| 3 | equilateral triangle |
| 4 | square |
| 5 | pentagon |
| 6 | hexagon |
| 8 | octagon |
| 10 | decagon |

To draw any regular polygon, the turtle does the same thing at every corner: walk a side, then turn. Because all the corners are the same, all the turns are the same. So every regular polygon is a loop with one `forward` and one `left`. The only question is: how far to turn?

## The turning rule {#sec-rule}

In [[turtle-graphics/squares-and-angles#thm-coming-home]] we found that a turtle which walks round a shape and comes home facing the same way has turned through 360° altogether. For a regular polygon the turtle makes one turn at each corner, and all the turns are equal. So we share 360° out equally between the corners.

::: theorem The polygon rule {#thm-polygon-rule}
To draw a regular polygon with **n** sides, repeat n times: go forward, then turn

**360 ÷ n degrees.**
:::

| sides n | turn 360 ÷ n | check: n × turn |
|---|---|---|
| 3 | 120° | 3 × 120 = 360 |
| 4 | 90° | 4 × 90 = 360 |
| 5 | 72° | 5 × 72 = 360 |
| 6 | 60° | 6 × 60 = 360 |
| 8 | 45° | 8 × 45 = 360 |
| 10 | 36° | 10 × 36 = 360 |

The triangle's turn, 120°, is the one we worked out the long way in the last chapter. The rule gets it straight away.

::: example A pentagon {#ex-pentagon}
Write a program for a regular pentagon with sides of 100.

::: solution
A pentagon has 5 sides, so the turn is 360 ÷ 5 = **72°**.

```python
import turtle

t = turtle.Turtle()
for i in range(5):
    t.forward(100)
    t.left(72)

turtle.done()
```

The turtle draws five sides and makes five turns of 72°, which add up to 360°. It ends at the start, facing right. The pentagon sits above the start, because the turtle turns left.
:::
:::

::: algorithm Draw any regular polygon {#alg-polygon}
1. Count the sides: call the number **n**.
2. Work out the turn: 360 ÷ n.
3. Write a loop `for i in range(n):` with two indented lines: `t.forward(…)` with the side length, and `t.left(…)` with the turn.
4. Before running, check that n × turn = 360.
:::

Try the rule in the figure. It runs the loop with the number of sides on the slider.

::: widget turtle
program: repeat n [forward 80; left 360/n]
sliders: n=5:3:12:1
heading: 0
grid: true
size: 600
speed: 6
drawn: true
caption: A regular polygon with n sides of 80, turning 360/n each time. Move the slider from 3 up to 12. Which shapes do you know the names of? Notice that the turtle always comes home facing right, and that as n grows, the shape grows too and starts to look rounder.
:::

::: example A hexagon from a variable {#ex-variable}
Rewrite the polygon program so that the number of sides is written only once, at the top. Then use it to draw a polygon with 7 sides.

::: solution
We give the number a name, `sides`, and use the name everywhere we need the number:

```python
import turtle

sides = 7
length = 80

t = turtle.Turtle()
for i in range(sides):
    t.forward(length)
    t.left(360 / sides)
print(360 / sides)

turtle.done()
```

Output:

```text
51.42857142857143
```

`sides = 7` makes a **variable**: a name with a value stored in it. Python reads `range(sides)` as `range(7)` and `360 / sides` as `360 / 7`. The `/` sign means "divided by". 360 ÷ 7 is not a whole number, but Python works with decimals, so the turtle turns 51.428… degrees each time and the 7-sided shape (a **heptagon**) still closes.

Now, to draw a hexagon, we change only the line that sets the number of sides, to `sides = 6`. Everything else follows.
:::
:::

::: quiz
What turn does the turtle need at each corner of a regular polygon with 10 sides?
- [ ] 10°
- [x] 36°
- [ ] 100°
- [ ] 144°
::: solution
360 ÷ 10 = **36°**. Check: 10 × 36 = 360. (144° is the angle *inside* each corner of a decagon, 180 − 36. Remember from the last chapter: the turtle turns by the outside of the corner.)
:::
:::

## Polygons that look like circles {#sec-circles}

What happens when a polygon has lots of sides? The turns get smaller and the corners get flatter, and the shape gets rounder.

::: example Thirty-six sides {#ex-36}
What does this program draw? How far does the turtle walk altogether?

```python
import turtle

t = turtle.Turtle()
for i in range(36):
    t.forward(10)
    t.left(10)

turtle.done()
```

::: solution
36 sides with turns of 10°: 36 × 10 = 360, so this is a regular polygon with 36 sides. Each side is only 10 steps long and each corner is very flat, so on the screen it looks like a **circle**. The turtle walks 36 × 10 = **360 steps** altogether, and the "circle" is about 115 steps across.
:::
:::

Python also has a command for circles: `t.circle(50)` draws a circle with a **radius** of 50 (50 steps from the middle to the edge). Here is a secret: Python draws it in exactly the way we just did, as a regular polygon with lots of short sides. For `t.circle(50)` it uses 20 sides, so small that you cannot see the corners.

::: theorem Bigger and rounder {#thm-rounder}
In a regular polygon, the turtle walks **n × length** steps altogether (the **perimeter**). The more sides there are, the smaller each turn, and the more the polygon looks like a circle.
:::

::: quiz
How many times does `t.forward(10)` run in this program?

```python
for i in range(5):
    t.forward(10)
    t.left(72)
t.forward(10)
```

- [ ] 5
- [x] 6
- [ ] 10
- [ ] 11
::: solution
The indented `t.forward(10)` runs 5 times, once each time round the loop. The last line is not indented, so it runs once more after the loop: 5 + 1 = **6**. The picture is a pentagon with an extra side sticking out of the starting corner.
:::
:::

::: history
In his 1980 book *Mindstorms*, Seymour Papert, one of the inventors of Logo, gave the coming-home rule a grand name: the **Total Turtle Trip Theorem**. If a turtle takes a trip all the way round the edge of a shape and ends up in the state it started in, its turns add up to 360 degrees. Papert noticed that children could work this out for themselves by walking the shape, "playing turtle", much more easily than by learning a formula about angles. He thought this was the most important thing about the turtle: it lets you use what you know about your own body to think about mathematics.
:::

## Try it yourself

**A polygon chart.** Make a chart with columns "sides", "turn" and "what it looks like". Fill in rows for 3, 4, 5, 6, 8, 9, 10, 12, 20 and 36 sides. Work out each turn with the rule, then use the variable program to draw each shape and sketch it in the last column. Which ones fit on the screen? (For big polygons, make the sides shorter.)

**Walk a hexagon.** In the playground or a hall, walk a hexagon: 6 steps forward, turn a sixth of a whole turn, six times. Did you come back to where you started? Try a triangle: three big turns.

## Where this leads

Loops are one of the biggest ideas in programming, and we use them in every chapter from now on. In [[turtle-graphics/repeat-inside-repeat]] we put a loop inside another loop and draw rings of polygons. In [[turtle-graphics/procedures]] we turn the polygon program into a new command of our own, `polygon(sides, length)`. And in [[turtle-graphics/stars-and-spirals]] we find out what happens when the turns add up to more than 360°. Python's `for` loop is explained in full, without the turtle, in [[python-1/for-loops-and-range]].

::: summary
- `for i in range(n):` repeats the **indented** lines under it n times. Do not forget the colon, and indent with 4 spaces.
- A **regular polygon** has all sides equal and all corners equal: triangle, square, pentagon, hexagon, octagon …
- **The polygon rule:** for n sides, repeat n times: forward, then turn **360 ÷ n** degrees. Check that n × turn = 360.
- A **variable** such as `sides = 7` stores a number under a name, so it can be changed in one place.
- With many short sides, a polygon looks like a circle; Python's `t.circle` is drawn that way. The perimeter is n × length.
:::

## Exercises

::: exercise How many sides? {level=1 check="6"}
How many lines does this loop draw? (Enter the number.)

```python
for i in range(6):
    t.forward(50)
    t.left(60)
```

::: solution
`t.forward(50)` runs once each time round, and the loop goes round 6 times, so it draws **6** lines: a hexagon.
:::
:::

::: exercise The octagon's turn {level=1 check="45"}
What turn does the turtle need for a regular octagon (8 sides)? (Enter the number of degrees.)

::: solution
360 ÷ 8 = **45°**. Check: 8 × 45 = 360.
:::
:::

::: exercise Fix the loop {level=1}
This program gives an `IndentationError`. Fix it.

```python
import turtle

t = turtle.Turtle()
for i in range(3):
t.forward(100)
t.left(120)

turtle.done()
```

::: solution
The two lines that should repeat must be indented by 4 spaces:

```python
import turtle

t = turtle.Turtle()
for i in range(3):
    t.forward(100)
    t.left(120)

turtle.done()
```

Now it draws an equilateral triangle with sides of 100.
:::
:::

::: exercise A pentagon of 80 {level=2}
Write a program that draws a regular pentagon with sides of 80, using a loop, and turning **right** instead of left. Where does the pentagon appear?

::: solution
```python
import turtle

t = turtle.Turtle()
for i in range(5):
    t.forward(80)
    t.right(72)

turtle.done()
```

The turn is 360 ÷ 5 = 72°. Turning right, the turtle goes clockwise, so the pentagon hangs **below** the starting point instead of sitting above it.
:::
:::

::: exercise Find the sides {level=2 check="9"}
A turtle draws a regular polygon by turning 40° at every corner. How many sides does the polygon have? (Enter the number.)

::: solution
All the turns add up to 360°, and each one is 40°, so there are 360 ÷ 40 = **9** turns, one at each corner. The polygon has 9 sides (a **nonagon**).
:::
:::

::: exercise How far? {level=2 check="300"}
How many steps does the turtle walk when it draws a regular hexagon with sides of 50? (Enter the number.)

::: solution
A hexagon has 6 sides: 6 × 50 = **300** steps.
:::
:::

::: exercise What went wrong? {level=3}
Mia wanted a square, but her program drew one long straight line and nothing else. Here it is. Explain what happened, say where the turtle ends up, and fix it.

```python
import turtle

t = turtle.Turtle()
for i in range(4):
    t.forward(100)
t.left(90)

turtle.done()
```

::: solution
Only `t.forward(100)` is indented, so only that line is inside the loop. The turtle walks forward 100 steps four times without turning: one straight line **400 steps** long, to the right. Then, after the loop, it turns left once. It ends 400 steps to the right of the start, **facing up**, without drawing anything more. (Depending on the window, the end of the line may be off the edge.)

The fix is to indent `t.left(90)` too, so that both lines repeat:

```python
for i in range(4):
    t.forward(100)
    t.left(90)
```
:::
:::

::: exercise The corner inside {level=3 check="108"}
How big is the angle **inside** each corner of a regular pentagon? Use the turn and the rule from [[turtle-graphics/squares-and-angles#thm-turn-angle]]. (Enter the number of degrees.)

::: solution
The turtle turns 360 ÷ 5 = 72° at each corner. The turn is 180° minus the inside angle, so the inside angle is 180 − 72 = **108°**. You can check with a protractor on a printed pentagon.
:::
:::

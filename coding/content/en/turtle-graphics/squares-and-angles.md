The floor robot could turn in only one way: a quarter turn, left or right. That is enough for squares and staircases, but look around you. The roof of a house slopes. The hands of a clock point in all sorts of directions. A slice of pizza has a pointed corner. To draw shapes like these, the turtle needs to turn **a little**, or **a lot**, not just a quarter turn.

Python lets us choose any amount of turn. In the last chapter, `t.left(90)` meant a quarter turn. The 90 is a number of **degrees**. In this chapter we find out what a degree is, use degrees to keep track of which way the turtle is facing, draw squares and rectangles, and learn a trick for working out how far the turtle must turn at each corner of a shape.

## Degrees {#sec-degrees}

::: definition Degree {#def-degree}
A **degree** is a small amount of turn. One **whole turn**, all the way round until you face the same way again, is **360 degrees**, written **360°**.
:::

So a whole turn is cut into 360 tiny turns, and each one is a degree. From that we can work out the turns we already know:

| turn | degrees | what it looks like |
|---|---|---|
| whole turn | 360° | all the way round, facing the same way again |
| half turn | 180° | facing the opposite way |
| quarter turn | 90° | a square corner, like the corner of a book |
| half of a quarter turn | 45° | halfway between "straight ahead" and "sideways" |

A quarter turn is a quarter of 360: 360 ÷ 4 = 90. A half turn is half of 360: 360 ÷ 2 = 180. Turning by 1° is so small that you would hardly notice it.

::: example Turning on the spot {#ex-turns}
A new turtle (facing right) runs each of these lines on its own. Which way does it face afterwards?

1. `t.left(180)`
2. `t.right(360)`
3. `t.left(45)`

::: solution
1. 180° is a half turn, so the turtle faces the **opposite way**: left.
2. 360° is a whole turn, so it spins all the way round and ends **facing right** again, as if nothing had happened. (It draws nothing, because turning never draws.)
3. 45° is half a quarter turn to its left, so it faces **up and to the right**, halfway between right and up, along a diagonal.
:::
:::

You can see turns with your body. Stand up, point straight ahead, and turn a quarter turn to the left: that is `left(90)`. Two of those: `left(180)`. Four of those, and you are back where you started: `left(360)`.

## Which way is the turtle facing? {#sec-heading}

Python keeps a number that says which way the turtle is facing. It is called the turtle's **heading**.

::: definition Heading {#def-heading}
The **heading** is the direction the turtle faces, measured in degrees: **0** is right, **90** is up, **180** is left and **270** is down. `left` makes the heading bigger and `right` makes it smaller. `print(t.heading())` shows it.
:::

Think of a clock face with the numbers going the "wrong" way round: start pointing right at 0, and turn left (anticlockwise) through 90 (up), 180 (left), 270 (down), and back to 360, which is the same as 0. Python always gives the heading as a number from 0 up to 360, so if the turtle turns right from 0, the heading goes down from 360: a quarter turn right from facing right gives 270, not −90.

::: example Following the heading {#ex-heading}
What does this program print?

```python
import turtle

t = turtle.Turtle()
t.left(45)
print(t.heading())
t.left(90)
print(t.heading())
t.right(180)
print(t.heading())
t.right(90)
print(t.heading())

turtle.done()
```

::: solution
We keep a running total, starting at 0, adding for `left` and taking away for `right`:

| line | heading | facing |
|---|---|---|
| start | 0 | right |
| `t.left(45)` | 0 + 45 = 45 | up and right |
| `t.left(90)` | 45 + 90 = 135 | up and left |
| `t.right(180)` | 135 − 180 = −45, which Python shows as 360 − 45 = 315 | down and right |
| `t.right(90)` | 315 − 90 = 225 | down and left |

Output:

```text
45.0
135.0
315.0
225.0
```

Python writes the heading with `.0` on the end because it keeps it as a decimal number. You can check each line by playing turtle.
:::
:::

## Drawing a square {#sec-square}

A square has four sides that are all the same length and four corners that are all square corners. To draw one, the turtle walks one side, turns a quarter turn, and does that four times.

::: example A square with sides of 100 {#ex-square}
Write a program that draws a square with sides of 100 steps.

::: solution
```python
import turtle

t = turtle.Turtle()
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)

turtle.done()
```

The turtle draws the bottom side going right, turns to face up, draws the right side, turns to face left, draws the top side, turns to face down, draws the left side, and turns to face right. It ends **exactly where it started, facing right**, just like at the beginning. The square sits above and to the right of the starting point. Using `right(90)` four times instead would draw the square below the starting point.
:::
:::

The last `t.left(90)` does not draw anything. We could leave it out and the picture would look the same, but then the turtle would end facing down instead of right. It is a good habit to finish a shape facing the way you started: then the next shape you draw starts in a way you can predict.

::: theorem Coming home {#thm-coming-home}
If the turtle walks round a shape and comes back to its starting point **facing the same way as at the start**, the turns it made add up to a **whole turn, 360°**.
:::

For the square: 90 + 90 + 90 + 90 = 360. We use this rule again and again in the next chapters.

::: example A rectangle {#ex-rectangle}
A rectangle is 150 steps wide and 80 steps tall. Write a program for it.

::: solution
A rectangle also has four square corners, so every turn is still `left(90)`. Only the sides change: long, short, long, short.

```python
import turtle

t = turtle.Turtle()
t.forward(150)
t.left(90)
t.forward(80)
t.left(90)
t.forward(150)
t.left(90)
t.forward(80)
t.left(90)

turtle.done()
```

Check with the rule: four turns of 90° make 360°, and the turtle comes home facing right. A common slip is to write the sides in the order 150, 150, 80, 80: then the turtle goes 150 along, 150 up, only 80 back and only 80 down, and the shape does not close.
:::
:::

## How much to turn at a corner {#sec-turn-angle}

Squares are easy, because every turn is 90°. What about a triangle with three equal sides, where each corner is pointed? Its corners measure 60°. Should the turtle turn 60°?

Try it in the figure. It runs "forward 100, turn left by a" three times.

::: widget turtle
program: forward 100; left a; forward 100; left a; forward 100; left a
sliders: a=60:30:150:15
heading: 0
grid: true
size: 400
speed: 3
drawn: true
caption: Three sides of 100, each followed by a left turn of a degrees. With a = 60 the shape does not close: it is half of a six-sided shape. Move the slider to find the turn that closes the triangle, so the turtle comes home facing right. Check the heading in the box under the drawing.
:::

Turning 60° does not make a triangle. The trouble is that the corner of the shape and the turn of the turtle are different angles. Walk it: you are going along the bottom of the triangle, and at the corner you must turn sharply round, nearly back on yourself, to head up the next side. You turn through the **outside** of the corner, not the inside.

::: theorem The turn at a corner {#thm-turn-angle}
When the turtle walks along a side and turns to walk along the next side, it turns by

**turn = 180° − the angle inside the corner.**
:::

Why 180? If the turtle did not turn at all, it would carry straight on: that is a turn of 0, and the "corner" would be a straight line, 180°. Every degree that the corner is sharper than a straight line is a degree the turtle must turn.

::: example The equal-sided triangle {#ex-triangle}
Each corner of a triangle with three equal sides is 60°. How much must the turtle turn at each corner? Write the program.

::: solution
turn = 180° − 60° = **120°**.

```python
import turtle

t = turtle.Turtle()
t.forward(100)
t.left(120)
t.forward(100)
t.left(120)
t.forward(100)
t.left(120)

turtle.done()
```

Check with the coming-home rule: 120 + 120 + 120 = 360. The turtle comes back to the start facing right, so the triangle closes. For a square, the rule gives 180° − 90° = 90°: the same as before.
:::
:::

::: warning The inside angle is not the turn
The most common mistake in turtle drawing is to turn by the angle **inside** the corner. For a triangle with 60° corners, `t.left(60)` three times draws half of a six-sided shape, and the turtle ends facing left, far from the start. Always turn by 180 minus the inside angle. A quick check: if your turns do not add up to 360°, the shape will not close.
:::

::: example A house {#ex-house}
Draw a house: a square with sides of 100 and a pointed roof made of two sides of a triangle, each 100 long, with 60° corners.

::: solution
We build it in three parts.

```python
import turtle

t = turtle.Turtle()
# the walls: a square
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
# go up the left wall to the top left corner
t.left(90)
t.forward(100)
t.right(90)
# the roof
t.left(60)
t.forward(100)
t.right(120)
t.forward(100)

turtle.done()
```

Lines starting with `#` are **comments**: notes for people, which Python ignores.

After the square, the turtle is back at the bottom left, facing right. It turns up and walks along the left wall again (drawing over it) to the top left corner, then turns to face right. For the roof, it tilts up by 60°, the angle at the bottom of the roof triangle, and walks to the top of the roof. The top corner is also 60°, so it turns 180 − 60 = 120° to the right and walks down to the top right corner of the square. The roof meets the square because the three sides of the triangle (two roof sides and the top of the square) are all 100.
:::
:::

::: widget turtle
program: forward 100; left 90; forward 100; left 90; forward 100; left 90; forward 100; left 90; left 90; forward 100; right 90; left 60; forward 100; right 120; forward 100
heading: 0
grid: true
size: 400
speed: 3
caption: The house program from the example, without the comments. Step through it and find the line where the turtle walks over a line it has already drawn. Where does the turtle finish, and which way is it facing? (It should be at the top right corner of the square, with heading 300.)
:::

::: quiz
A turtle draws a shape and comes home facing the way it started. It turned left 4 times. Three of the turns were 100°, 80° and 100°. What was the fourth turn?
- [ ] 60°
- [x] 80°
- [ ] 90°
- [ ] 100°
::: solution
All the turns together make 360°. 100 + 80 + 100 = 280, and 360 − 280 = **80°**. (This shape is a parallelogram, a squashed rectangle.)
:::
:::

::: history
Long before screen turtles, the neuroscientist William Grey Walter built small robots in Bristol, around 1948. Two of them, called Elmer and Elsie, rolled about on three wheels, steered towards light and backed away from things they bumped into. Because of their shells and their slow wandering, people called them **tortoises**. When Logo's makers built a drawing robot for children twenty years later, they called it a turtle, a cousin of Grey Walter's tortoises.
:::

## Try it yourself

**Turn and point.** Stand in the middle of a room. A partner calls out turns: "left 90", "right 180", "left 45", "right 360". Turn on the spot each time and point the way you face. Then swap. Who can say the heading number (0, 90, 180, 270 …) after each turn?

**Frames and boxes.** Write programs for a square with sides of 50, a rectangle 200 wide and 50 tall, and a tall thin rectangle 40 wide and 160 tall. Before running each one, say where the turtle will finish and which way it will face. Then try a square drawn with `right(90)` turns: where is it compared with the `left` square?

## Where this leads

Writing `t.forward(100)` and `t.left(90)` four times is a lot of typing for one square. In [[turtle-graphics/regular-polygons]] we use a **loop** to say it once, and the coming-home rule tells us the turn for a shape with any number of sides. In [[turtle-graphics/stars-and-spirals]] we break the rule on purpose to make stars. The angles here are the same angles you meet in school maths: see [School Maths Atlas](/a/school/) for angles and shapes.

::: summary
- A **degree** is a small turn: a whole turn is 360°, a half turn 180°, a quarter turn 90°.
- The turtle's **heading** is the way it faces: 0 right, 90 up, 180 left, 270 down. `left` adds to it, `right` takes away, and Python keeps it between 0 and 360.
- A square: forward and `left(90)`, four times. A rectangle: the same turns, sides long, short, long, short.
- **Coming home:** if the turtle returns to its start facing the same way, its turns add up to 360°.
- At a corner, the turtle turns by **180° minus the inside angle**. For a triangle with 60° corners it turns 120°, not 60°.
- Lines starting with `#` are comments for people; Python ignores them.
:::

## Exercises

::: exercise Half a turn {level=1 check="180"}
How many degrees is a half turn? (Enter the number of degrees.)

::: solution
A whole turn is 360°, so half of it is 360 ÷ 2 = **180°**.
:::
:::

::: exercise Heading after two turns {level=1 check="135"}
A new turtle runs `t.left(90)` and then `t.left(45)`. What is its heading? (Enter the number.)

::: solution
It starts at heading 0. Left adds: 0 + 90 + 45 = **135**. The turtle faces up and to the left.
:::
:::

::: exercise The missing line {level=1}
This program should draw a square, but one line is missing and the square has only three sides. Which line is missing, and where does it go?

```python
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
t.forward(100)
t.left(90)
t.left(90)
```

::: solution
The fourth side is missing: `t.forward(100)` should come between the last two `t.left(90)` lines. Each side needs its own `forward` followed by its own turn.
:::
:::

::: exercise A wide rectangle {level=2}
Write a program for a rectangle 120 steps wide and 60 steps tall, drawn above the starting point.

::: solution
```python
import turtle

t = turtle.Turtle()
t.forward(120)
t.left(90)
t.forward(60)
t.left(90)
t.forward(120)
t.left(90)
t.forward(60)
t.left(90)

turtle.done()
```

Left turns keep the rectangle above the start. The turtle finishes at the start, facing right.
:::
:::

::: exercise One turn instead of three {level=2 check="90"}
A turtle runs `t.right(90)` three times. Which `t.left(…)` does the same in one line? (Enter the number.)

::: solution
Follow the turns: from facing right, the first `right(90)` makes it face down, the second left, and the third **up**. Facing up from facing right is one quarter turn to the left: `t.left(90)`. The answer is **90**. Turning 270° one way ends the same as turning 90° the other way, because 270 + 90 = 360.
:::
:::

::: exercise A pointed corner {level=2 check="150"}
A shape has a very sharp corner that measures only 30°. How many degrees must the turtle turn at that corner? (Enter the number.)

::: solution
turn = 180° − 30° = **150°**. A sharp corner needs a big turn: the turtle almost turns right round.
:::
:::

::: exercise Half a hexagon {level=3 check="3"}
This program does not draw a triangle:

```python
t.forward(100)
t.left(60)
t.forward(100)
t.left(60)
t.forward(100)
t.left(60)
```

If you keep adding more pairs of `t.forward(100)` and `t.left(60)`, how many **more** pairs do you need before the turtle is home, facing right? (Enter the number.)

::: solution
The turtle comes home when its turns add up to 360°. Each turn is 60°, and 360 ÷ 60 = 6 turns. The program already has 3, so it needs **3** more. The finished shape has 6 equal sides: a **hexagon**, like a honeycomb cell.
:::
:::

::: exercise A diamond {level=3}
A diamond (a rhombus) has four sides of 100 steps. Two of its corners are 60° and the other two are 120°, and they take turns: 60°, 120°, 60°, 120°. Write a program to draw it, and check it with the coming-home rule.

::: solution
At a 60° corner the turtle turns 180 − 60 = 120°. At a 120° corner it turns 180 − 120 = 60°.

```python
import turtle

t = turtle.Turtle()
t.forward(100)
t.left(120)
t.forward(100)
t.left(60)
t.forward(100)
t.left(120)
t.forward(100)
t.left(60)

turtle.done()
```

Check: 120 + 60 + 120 + 60 = 360, so the turtle comes home facing right, and the diamond closes.
:::
:::

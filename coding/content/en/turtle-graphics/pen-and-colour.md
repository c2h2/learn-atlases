Look at any drawing a child makes of their home: a house in one place, a sun in the corner of the sky, a tree on one side, green grass along the bottom. The parts are **separate**, and they are in **different colours**. Everything our turtle has drawn so far has been one black line, joined up from start to finish, as if the pen could never leave the paper.

In this chapter we take control of the pen. We lift it up to move without drawing and put it down again. We send the turtle straight to any place on the screen using **coordinates**. And we choose how thick the line is, what colour it is, and how to fill a shape with colour. At the end we put it all together to draw a scene.

## Pen up, pen down {#sec-pen}

::: definition Pen up and pen down {#def-pen}
`t.penup()` lifts the turtle's pen off the paper: after it, the turtle can move without drawing. `t.pendown()` puts the pen back down, so that moving draws again. A new turtle starts with its pen down.
:::

Lifting the pen does not move or turn the turtle. It only changes what happens on the next moves.

::: example Two squares, apart {#ex-apart}
Draw two squares with sides of 60, side by side, with a gap of 40 between them and no line joining them.

::: solution
```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

square(60)
t.penup()
t.forward(100)
t.pendown()
square(60)

turtle.done()
```

The first square ends at its bottom left corner, facing right. With the pen up, the turtle walks 100 steps: 60 along the bottom of the first square and 40 across the gap. Nothing is drawn. Then the pen goes down and the second square starts 100 steps to the right of the first one.

Without `t.penup()`, the walk would draw a line along the bottom, joining the two squares.
:::
:::

::: widget turtle
program: repeat 4 [forward 60; left 90]; penup; forward 100; pendown; repeat 4 [forward 60; left 90]
heading: 0
grid: true
size: 400
speed: 4
caption: The two squares from the example. Step through it and watch the box under the drawing: the pen says "up" during the walk across the gap, and the turtle looks paler. Which command would you remove to join the squares with a line?
:::

::: example A dashed line {#ex-dashed}
What does this program draw, and where does the turtle finish?

```python
import turtle

t = turtle.Turtle()
for i in range(6):
    t.forward(20)
    t.penup()
    t.forward(10)
    t.pendown()

turtle.done()
```

::: solution
Each time round the loop, the turtle draws 20 steps, lifts the pen, walks 10 steps without drawing, and puts the pen down again. Six times round makes a **dashed line**: 6 dashes, each 20 long, with gaps of 10 between them.

Each time round, the turtle moves 20 + 10 = 30 steps, so it finishes 6 × 30 = **180** steps to the right of the start. The last dash ends at 170; the final 10 steps are a gap with nothing after it.
:::
:::

## Coordinates and goto {#sec-goto}

Walking with the pen up works, but working out how far to walk and which way to turn can be fiddly. It would be easier to say "go to *that* place". To do that, we need a way to name every place on the screen.

::: definition Coordinates {#def-coordinates}
Every point on the turtle's screen has two **coordinates**, written **(x, y)**. **x** says how far the point is to the right of the middle (negative means to the left). **y** says how far it is above the middle (negative means below). The middle of the screen is **(0, 0)**.
:::

So (100, 50) is 100 steps right and 50 steps up from the middle. (−100, 50) is 100 steps left and 50 up. (0, −80) is straight down, 80 steps. It is like finding a square on a map or a grid, as in [[floor-robots/grids-and-squares]], except that the numbers can be negative. In the turtle figures of this course, x and y are shown in the box under the drawing.

::: theorem What goto does {#thm-goto}
`t.goto(x, y)` moves the turtle in a straight line to the point (x, y). It **draws** that line if the pen is down. It does **not** change the turtle's heading. `t.home()` is the same as `t.goto(0, 0)` followed by turning to face right.
:::

To jump to a place without drawing, we lift the pen first. This comes up so often that it is worth making a procedure for it.

::: example Three squares in a row {#ex-jump}
Write a procedure `jump_to(x, y)` that moves the turtle to (x, y) without drawing. Use it to draw three squares with sides of 50, with their bottom left corners at (−150, 0), (−25, 0) and (100, 0).

::: solution
```python
import turtle

t = turtle.Turtle()

def jump_to(x, y):
    t.penup()
    t.goto(x, y)
    t.pendown()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

jump_to(-150, 0)
square(50)
jump_to(-25, 0)
square(50)
jump_to(100, 0)
square(50)

turtle.done()
```

Each square is drawn from its bottom left corner. Because `goto` does not turn the turtle, it still faces right each time, so all three squares are the right way up. The gaps between them are 125 − 50 = 75 steps.
:::
:::

::: widget turtle
program: penup; goto -150 0; pendown; repeat 4 [forward 50; left 90]; penup; goto -25 0; pendown; repeat 4 [forward 50; left 90]; penup; goto 100 0; pendown; repeat 4 [forward 50; left 90]
heading: 0
grid: true
size: 400
speed: 4
caption: The three squares, with each jump_to(x, y) written out as penup, goto, pendown, and each square(50) as its loop. Step through and watch x and y in the box under the drawing: each goto takes the turtle straight to a corner, and the heading stays at 0° the whole time. Which commands would you remove to see the jumps drawn as lines?
:::

::: warning goto draws if the pen is down
`t.goto(x, y)` with the pen down draws a straight line all the way there, often a long diagonal line across your picture. If a stray line appears that you did not expect, look for a `goto` without a `penup` before it. And after `penup`, remember `pendown`: if you forget it, the turtle moves around quite happily and draws nothing at all. `t.home()` also draws its line back to the middle if the pen is down.
:::

::: quiz
A new turtle runs `t.goto(100, -50)`. Where is it now, and which way does it face?
- [ ] 100 steps up and 50 steps left, facing up
- [x] 100 steps right and 50 steps down, facing right
- [ ] 100 steps right and 50 steps down, facing towards where it came from
- [ ] still in the middle, because goto only turns it
::: solution
x = 100 means 100 to the right; y = −50 means 50 **down**. `goto` does not change the heading, so the turtle still faces right, even though it moved down and to the right. (With its pen down, it has also drawn a sloping line from the middle.)
:::
:::

## Width and colour {#sec-colour}

`t.pensize(5)` makes the pen 5 steps thick (a new turtle's pen is 1 step thick). `t.color("red")` makes the pen red. Notice the spelling: in Python code it is always `color`, the American spelling, even though in our writing we say colour. The colour's name goes in quotes.

Python knows hundreds of colour names. Some easy ones: `"red"`, `"orange"`, `"yellow"`, `"green"`, `"blue"`, `"purple"`, `"pink"`, `"brown"`, `"grey"`, `"black"` and `"white"`.

::: example A rainbow hexagon {#ex-rainbow}
Draw a hexagon with thick sides, each a different colour of the rainbow.

::: solution
We can loop over a list of colour names. A **list** is written in square brackets, with commas between the items:

```python
import turtle

t = turtle.Turtle()
t.pensize(6)
for colour in ["red", "orange", "yellow", "green", "blue", "purple"]:
    t.color(colour)
    t.forward(80)
    t.left(60)

turtle.done()
```

This loop runs once for each item in the list. The first time round, `colour` is `"red"`; the second time it is `"orange"`; and so on, six times. So each side of the hexagon is drawn in the next colour. The turn is 60°, as for any hexagon, because the list has 6 colours.
:::
:::

::: widget turtle
program: width 6; color red; forward 80; left 60; color orange; forward 80; left 60; color yellow; forward 80; left 60; color green; forward 80; left 60; color blue; forward 80; left 60; color purple; forward 80; left 60
heading: 0
grid: false
size: 300
speed: 3
caption: The rainbow hexagon, with the loop written out side by side. Each "color" command changes the pen for all the lines after it, until the next "color". What would happen if you took out every color command except the first?
:::

::: warning Colour names must be spelt exactly
`t.color("bleu")` stops the program with an error that ends

```text
turtle.TurtleGraphicsError: bad color string: bleu
```

and `t.color(blue)` without quotes gives `NameError: name 'blue' is not defined`, because without quotes Python thinks `blue` is the name of a variable. Colour names go in quotes and are spelt the American way: `"gray"` and `"grey"` both work, but the command itself is only `color`, never `colour`.
:::

## Filling shapes {#sec-fill}

To colour in a shape, we tell the turtle when the shape starts and when it ends.

::: algorithm Fill a shape with colour {#alg-fill}
1. Choose the colours: `t.color("black", "yellow")` sets the pen (line) colour to black and the fill colour to yellow.
2. Call `t.begin_fill()` just before drawing the shape.
3. Draw the shape (with a loop, a procedure, or `t.circle`).
4. Call `t.end_fill()`. The shape the turtle has just walked round is filled with the fill colour.
:::

::: example A traffic light {#ex-traffic-light}
Draw a traffic light: a grey box 80 wide and 220 tall, with a red, a yellow and a green light, each a filled circle with a radius of 25.

::: solution
```python
import turtle

t = turtle.Turtle()

def jump_to(x, y):
    t.penup()
    t.goto(x, y)
    t.pendown()

def light(y, colour):
    jump_to(0, y)
    t.color("black", colour)
    t.begin_fill()
    t.circle(25)
    t.end_fill()

# the box
jump_to(-40, -110)
t.color("black", "grey")
t.begin_fill()
for i in range(2):
    t.forward(80)
    t.left(90)
    t.forward(220)
    t.left(90)
t.end_fill()

light(-85, "green")
light(-25, "yellow")
light(35, "red")

turtle.done()
```

The box is a rectangle from (−40, −110) to (40, 110), filled grey. It must be drawn **first**, because each fill covers what was there before: if we drew the box last, it would hide the lights.

`t.circle(25)` draws a circle whose centre is 25 steps to the turtle's **left**. Our turtle faces right, so the centre is 25 steps above it. So `light(-85, "green")` puts the bottom of the green light at y = −85 and its centre at y = −60. The yellow light's centre is at y = 0 and the red light's at y = 60, so there are gaps of 10 steps between the lights.
:::
:::

::: widget turtle
program: penup; goto -40 -110; pendown; color black grey; begin_fill; repeat 2 [forward 80; left 90; forward 220; left 90]; end_fill; penup; goto 0 -85; pendown; color black green; begin_fill; circle 25; end_fill; penup; goto 0 -25; pendown; color black yellow; begin_fill; circle 25; end_fill; penup; goto 0 35; pendown; color black red; begin_fill; circle 25; end_fill
heading: 0
grid: true
size: 300
speed: 12
drawn: true
caption: The traffic light program, with each jump_to and light call written out. Press Reset, then step through: the colour appears only at end_fill, once the turtle has walked all the way round the shape. Each circle starts at the bottom of its light and goes round anticlockwise, because the centre is on the turtle's left.
:::

::: example A house and the sun {#ex-scene}
Put everything together: a scene with a yellow sun, a pink house with a red roof and a line of green grass. Use thick lines.

::: solution
```python
import turtle

t = turtle.Turtle()
t.pensize(3)

def jump_to(x, y):
    t.penup()
    t.goto(x, y)
    t.pendown()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

def triangle(size):
    for i in range(3):
        t.forward(size)
        t.left(120)

# the sun
jump_to(-150, 100)
t.color("orange", "yellow")
t.begin_fill()
t.circle(40)
t.end_fill()

# the walls
jump_to(0, -100)
t.color("brown", "pink")
t.begin_fill()
square(120)
t.end_fill()

# the roof
jump_to(0, 20)
t.color("brown", "red")
t.begin_fill()
triangle(120)
t.end_fill()

# the grass
jump_to(-200, -100)
t.color("green")
t.forward(400)

turtle.done()
```

Every part follows the same pattern: jump to the start, choose colours, begin the fill, draw, end the fill. The walls are a square from (0, −100), so their top edge is at y = 20; the roof is a triangle standing on that edge. The grass is not filled, just a long green line along the bottom of the walls. Comments with `#` label the parts, so that it is easy to find the part you want to change.
:::
:::

::: widget turtle
program: width 3; penup; goto -150 100; pendown; color orange yellow; begin_fill; circle 40; end_fill; penup; goto 0 -100; pendown; color brown pink; begin_fill; repeat 4 [forward 120; left 90]; end_fill; penup; goto 0 20; pendown; color brown red; begin_fill; repeat 3 [forward 120; left 120]; end_fill; penup; goto -200 -100; pendown; color green; forward 400
heading: 0
grid: false
size: 440
speed: 12
drawn: true
caption: The whole scene, with the procedure calls written out. Step through it and find the four parts: sun, walls, roof and grass. Notice that t.color("green") with one colour sets the pen colour (and the fill colour too, though nothing is filled after it).
:::

::: history
The turtle you are using was written for Python by Gregor Lingl, a teacher in Austria. His extended turtle module replaced the older, simpler one in 2008, when Python 2.6 and Python 3.0 came out, and it is still part of every copy of Python today. Because it comes with Python, anyone who has Python on their computer can start drawing straight away, with nothing else to install.
:::

## Try it yourself

**Your own scene.** Add a tree to the house and sun: a brown rectangle for the trunk and a green filled circle on top. Then add a door and a window to the house. Plan it first on squared paper, marking the coordinates of each part, then write a procedure for each.

**Shape of the turtle.** Add `t.shape("turtle")` after `t = turtle.Turtle()`, and the arrow becomes a little turtle. Add `t.speed(1)` to watch it draw slowly, or `t.speed(0)` to draw as fast as possible. Add `t.hideturtle()` at the end to see your picture without the turtle on top.

## Where this leads

With pens and colours we can make patterns that look as good as they are clever. In [[turtle-graphics/stars-and-spirals]] we draw stars and spirals, and in [[turtle-graphics/patterns-from-rules]] we change the colour and size a little each time round a loop. Coordinates come back in [[animations-and-games]], where sprites move around a stage with x and y, and in the maths of graphs: see [School Maths Atlas](/a/school/) for coordinates.

::: summary
- `t.penup()` lets the turtle move without drawing; `t.pendown()` makes it draw again.
- Each point has **coordinates (x, y)**: x to the right, y up, (0, 0) in the middle. Negative numbers mean left or down.
- `t.goto(x, y)` moves straight to a point, drawing if the pen is down, without turning. A `jump_to(x, y)` procedure (pen up, goto, pen down) is handy.
- `t.pensize(n)` sets the line thickness; `t.color("red")` the colour. Colour names go in quotes; the command is spelt `color`.
- To fill: `t.color(line, fill)`, `t.begin_fill()`, draw the shape, `t.end_fill()`. Draw the back of a picture first.
- `t.circle(r)` draws a circle whose centre is r steps to the turtle's left.
:::

## Exercises

::: exercise A gap {level=1}
What does this program draw?

```python
t.penup()
t.forward(100)
t.pendown()
t.forward(50)
```

::: solution
A single line **50 steps long**, starting 100 steps to the right of the middle and ending 150 steps to the right. The first 100 steps are walked with the pen up, so they leave no line.
:::
:::

::: exercise Where is it? {level=1}
A turtle is at (−100, 50). Describe in words where that is on the screen.

::: solution
x = −100: **100 steps to the left** of the middle. y = 50: **50 steps up** from the middle. So it is in the upper left part of the screen.
:::
:::

::: exercise Spelling {level=1}
Each line has a mistake. Correct them.

```python
t.colour("red")
t.color(green)
t.color("bleu")
```

::: solution
```python
t.color("red")
t.color("green")
t.color("blue")
```

The command is spelt `color`. Colour names need quotes. And the colour is `blue`.
:::
:::

::: exercise A longer dashed line {level=2 check="240"}
The dashed line program from [[#ex-dashed]] is changed to `for i in range(8):`. How many steps to the right of the start does the turtle finish? (Enter the number.)

::: solution
Each time round the loop the turtle moves 20 (drawing) + 10 (not drawing) = 30 steps. 8 × 30 = **240**.
:::
:::

::: exercise goto then forward {level=2 check="50"}
A new turtle runs:

```python
t.penup()
t.goto(0, 100)
t.pendown()
t.forward(50)
```

What is its x coordinate at the end? (Enter the number.)

::: solution
`goto(0, 100)` takes it straight up to (0, 100), but **does not turn it**: it still faces right. So `forward(50)` moves it 50 to the right, to (50, 100). Its x coordinate is **50**. (Its y coordinate is 100.)
:::
:::

::: exercise Three in a column {level=2}
Use `jump_to` and `square` from [[#ex-jump]] to draw three squares with sides of 40, one above the other with gaps of 20 between them, the lowest one with its bottom left corner at (0, −100).

::: solution
Each square is 40 tall and each gap 20, so each square starts 60 higher than the one below it:

```python
jump_to(0, -100)
square(40)
jump_to(0, -40)
square(40)
jump_to(0, 20)
square(40)
```

(Put these lines after the `def`s of `jump_to` and `square`, in a program that starts with `import turtle` and `t = turtle.Turtle()`.)
:::
:::

::: exercise The stray line {level=3}
Jo's picture should be two separate circles, but there is a line joining them. Find the bug and fix it.

```python
t.circle(30)
t.goto(100, 0)
t.circle(30)
```

::: solution
`t.goto(100, 0)` runs with the pen down, so it draws a line from the first circle to the start of the second. Lift the pen first and put it down after:

```python
t.circle(30)
t.penup()
t.goto(100, 0)
t.pendown()
t.circle(30)
```
:::
:::

::: exercise A flag {level=3}
Draw a flag: a brown pole 200 steps tall from (−100, −100), and at the top of the pole a red rectangle 120 wide and 80 tall, filled red. The flag's top edge should be level with the top of the pole.

::: solution
```python
import turtle

t = turtle.Turtle()

def jump_to(x, y):
    t.penup()
    t.goto(x, y)
    t.pendown()

# the pole
jump_to(-100, -100)
t.pensize(5)
t.color("brown")
t.goto(-100, 100)

# the flag
t.pensize(1)
jump_to(-100, 20)
t.color("red", "red")
t.begin_fill()
for i in range(2):
    t.forward(120)
    t.left(90)
    t.forward(80)
    t.left(90)
t.end_fill()

turtle.done()
```

The pole goes from y = −100 up to y = 100, drawn with `goto` because the pen is down. The flag is 80 tall and its top must be at y = 100, so its bottom left corner is at (−100, 20). The turtle still faces right after all the `goto`s, so the rectangle goes to the right of the pole.

::: widget turtle
program: penup; goto -100 -100; pendown; width 5; color brown; goto -100 100; width 1; penup; goto -100 20; pendown; color red red; begin_fill; repeat 2 [forward 120; left 90; forward 80; left 90]; end_fill
heading: 0
grid: true
size: 300
speed: 4
drawn: true
caption: The flag program, with jump_to written out. Step through it and check the corners in the box under the drawing: the pole ends at (−100, 100), and the flag's corners are (−100, 20), (20, 20), (20, 100) and (−100, 100).
:::
:::
:::

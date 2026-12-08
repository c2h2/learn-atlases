The turtle knows `forward`, `back`, `left` and `right`. It does not know `square`. Every time we wanted a square, we had to write out the whole loop again:

```python
for i in range(4):
    t.forward(80)
    t.left(90)
```

Wouldn't it be good to teach the turtle a new word? Then we could just say `square()`, and the turtle would know what to do, the way you know what to do when someone says "tie your shoelaces" without having to explain every loop of the lace.

In Python we can do exactly that. We write the steps once, give them a name, and from then on use the name as a new command. A named list of steps like this is called a **procedure**. In this chapter we write our own procedures, give them **parameters** so that one procedure can draw squares of any size or polygons of any shape, and build whole pictures out of them.

## Teaching the turtle a new word {#sec-def}

::: definition Procedure {#def-procedure}
A **procedure** is a list of instructions with a name. We **define** it once, with `def`, and then **call** it, by writing its name and brackets, whenever we want those instructions to run. (In Python, procedures are called **functions**.)
:::

Here is a procedure called `square`:

```python
def square():
    for i in range(4):
        t.forward(100)
        t.left(90)
```

The first line says: "I am defining a new command called `square`". It needs the word `def`, the name, a pair of brackets and a colon. The lines that belong to the procedure, its **body**, are indented under it, just like the lines in a loop.

::: example Two squares {#ex-two-squares}
What does this program draw?

```python
import turtle

t = turtle.Turtle()

def square():
    for i in range(4):
        t.forward(100)
        t.left(90)

square()
t.left(45)
square()

turtle.done()
```

::: solution
Python reads the program from top to bottom. When it reaches `def square():`, it does **not** draw anything: it only learns the new word and remembers the body for later.

Then `square()` **calls** the procedure: Python runs its body, and the turtle draws a square with sides of 100, ending where it started, facing right. `t.left(45)` turns it 45°. The second `square()` runs the body again and draws a second square, tilted by 45°.

The picture is two squares sharing one corner, one of them turned half of a right angle. The turtle finishes at the shared corner, with heading 45.
:::
:::

::: theorem Define first, then call {#thm-define-call}
`def` only **teaches** Python the procedure; nothing happens until it is **called**. Each call runs the whole body, from top to bottom, and then the program carries on from the line after the call. The `def` must come **before** the first call.
:::

::: warning Brackets, and the right order
A call needs brackets: `square()`. If you write just `square`, Python does not complain, but it does not run the procedure either, so nothing is drawn. This is one of the hardest bugs to spot, because there is no error message.

The other common mistake is to call the procedure above its `def`:

```python
t = turtle.Turtle()
square(50)

def square(size):
    ...
```

Python reaches `square(50)` before it has learned the word, and stops with

```text
NameError: name 'square' is not defined
```

Put all your `def`s near the top, after `t = turtle.Turtle()`, and the calls underneath.
:::

## Parameters: squares of any size {#sec-parameters}

Our `square()` always draws a square with sides of 100. For small squares and big squares, we would need a different procedure for every size. Instead, we let the caller say how big.

::: definition Parameter {#def-parameter}
A **parameter** is a name in the brackets of a `def`, such as `size` in `def square(size):`. When the procedure is called, for example with `square(40)`, the parameter takes the value in the call (here 40) while the body runs.
:::

```python
def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)
```

Inside the body, `size` stands for whatever number was put in the brackets of the call. `square(40)` draws a square with sides of 40; `square(150)` draws one with sides of 150. The number in the call is sometimes called the **argument**.

::: example Squares inside squares {#ex-nested-squares}
What does this program draw?

```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

square(20)
square(40)
square(60)
square(80)

turtle.done()
```

::: solution
Each call draws a square starting from the same corner, because each square brings the turtle home facing right. The first has sides of 20, the next 40, then 60, then 80. The picture is **four squares nested inside each other**, all sharing their bottom left corner, like a set of picture frames stacked in a corner. The program draws 4 × 4 = 16 lines.
:::
:::

Use the slider to see `square(size)` with different sizes. (The figures can't define procedures, so this one shows the body of `square` with the number put in.)

::: widget turtle
program: repeat 4 [forward size; left 90]
sliders: size=80:10:180:10
heading: 0
grid: true
size: 400
speed: 8
drawn: true
caption: This is what square(size) does. Move the slider: the same four lines of code draw a small square or a big one. Notice that every square starts and ends at the same corner, facing right.
:::

What really happens when a procedure is called? We can watch with a "pretend turtle" that prints its commands instead of drawing them. Step through it in the figure below and watch the value of `size` in each call.

::: widget tracer
code: def square(size): |     for i in range(4): |         print("forward", size) |         print("left 90") | square(50) | square(20)
caption: Step through the program. At "call square(50)", size becomes 50 and the body runs, printing four forward 50 and left 90 lines. Then the program comes back and calls square(20): now size is 20. The call stack panel shows which call is running.
:::

## More than one parameter {#sec-polygon}

A procedure can have several parameters, separated by commas. The polygon rule from [[turtle-graphics/regular-polygons#thm-polygon-rule]] needs two numbers: how many sides, and how long.

::: example A polygon procedure {#ex-polygon}
Write a procedure `polygon(sides, length)` that draws any regular polygon. Use it to draw a triangle with sides of 100, a hexagon with sides of 50 and a 12-sided polygon with sides of 25.

::: solution
```python
import turtle

t = turtle.Turtle()

def polygon(sides, length):
    for i in range(sides):
        t.forward(length)
        t.left(360 / sides)

polygon(3, 100)
polygon(6, 50)
polygon(12, 25)

turtle.done()
```

In the call `polygon(6, 50)`, the first number goes to the first parameter and the second to the second: `sides` is 6 and `length` is 50. The order matters: `polygon(50, 6)` would draw a 50-sided shape with tiny sides of 6.

All three shapes start at the same corner, so they sit on top of each other: a big triangle, a hexagon and a small round 12-sided shape, all standing on the same line. The program draws 3 + 6 + 12 = 21 lines.
:::
:::

::: widget turtle
program: repeat sides [forward length; left 360/sides]
sliders: sides=6:3:10:1; length=50:20:100:10
heading: 0
grid: true
size: 640
speed: 10
drawn: true
caption: The body of polygon(sides, length). Set the sliders to make polygon(3, 100), then polygon(6, 50), then polygon(12, 25). Which slider changes the shape, and which changes only the size?
:::

::: quiz
With the `polygon` procedure above, which call draws a square with sides of 70?
- [ ] `polygon(70, 4)`
- [x] `polygon(4, 70)`
- [ ] `polygon(4)`
- [ ] `polygon(square, 70)`
::: solution
The first number is the number of sides and the second is the length, so `polygon(4, 70)`. `polygon(70, 4)` draws a 70-sided shape with tiny sides; `polygon(4)` gives an error, because the procedure needs two numbers.
:::
:::

## Building pictures from procedures {#sec-building}

A procedure can call another procedure. This lets us build a big picture from small parts, each with its own name, the way a house is built from bricks, and bricks from clay.

::: example A flower procedure {#ex-flower}
Use `square(size)` to write `flower(petals, size)`, which draws a ring of squares, and draw two flowers of different sizes.

::: solution
```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

def flower(petals, size):
    for i in range(petals):
        square(size)
        t.left(360 / petals)

flower(12, 80)
flower(6, 40)

turtle.done()
```

`flower` is the ring of squares from [[turtle-graphics/repeat-inside-repeat#ex-ring]], but now the inner loop is hidden inside `square`. Reading `flower`, we see straight away what it does: "draw a square and turn, `petals` times". `flower(12, 80)` draws 12 squares of 80; then `flower(6, 40)` draws 6 smaller squares in the middle, on top of it. Altogether the turtle draws 12 × 4 + 6 × 4 = 72 lines.
:::
:::

::: algorithm Build a picture from procedures {#alg-build}
1. Split the picture into parts (walls, roof, window …) and give each part a name.
2. Write a procedure for each part, with a parameter for its size. Make each one **end where it started, facing the same way**, so the parts are easy to put together.
3. Write a procedure for the whole picture that calls the parts in order, with moves in between.
4. Test each procedure on its own before using it in a bigger one.
:::

::: example A street of houses {#ex-house}
Write `house(size)` from a square and a triangle, and draw a big house and a small house next to each other.

::: solution
```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

def triangle(size):
    for i in range(3):
        t.forward(size)
        t.left(120)

def house(size):
    square(size)
    t.left(90)
    t.forward(size)
    t.right(90)
    triangle(size)
    t.right(90)
    t.forward(size)
    t.left(90)

house(100)
t.forward(150)
house(50)

turtle.done()
```

`house` draws the walls, walks up the left wall to the top left corner, draws the roof as a triangle standing on the top of the walls, and then walks back down to where it began, facing right. Because `house` ends where it started, the main program is easy: a big house, a walk of 150 along the ground, and a small house. The ground between the houses is the part of that walk that is not already a wall: a line of 50.
:::
:::

::: history
Procedures were part of Logo from the start. In Logo you taught the turtle a new word by writing `TO SQUARE`, then the instructions, then `END`, and after that `SQUARE` worked just like a built-in command. Seymour Papert and his colleagues thought this was one of the most powerful ideas they could give children: that you can make the computer's language bigger yourself, and solve a big problem by breaking it into small, named parts. Python's `def` is the same idea.
:::

## Try it yourself

**A toolbox.** Start a file called `shapes.py` with procedures `square(size)`, `triangle(size)` and `polygon(sides, length)`. Test each one. Then add `flower(petals, size)` and draw three flowers of different sizes on top of each other.

**Your own street.** Add a `door(size)` procedure, so that `house` can call it to draw a small rectangle in the middle of the bottom wall. Draw a street of three houses of different sizes. Which sizes do you need to change to make the doors fit?

## Where this leads

In [[turtle-graphics/pen-and-colour]] we lift the pen to move without drawing and add colours, so that the parts of a picture no longer have to be joined by lines. In [[turtle-graphics/patterns-from-rules]] we build big designs from small procedures. Functions are one of the most important tools in programming, and in [[python-1]] and later courses you will meet functions that also send an answer back.

::: summary
- A **procedure** (in Python, a **function**) is a list of instructions with a name. `def name():` defines it; `name()` calls it.
- Defining draws nothing. Each call runs the whole body, then carries on after the call. Define before you call.
- A **parameter** such as `size` in `def square(size):` takes the value given in the call, so `square(40)` and `square(150)` draw different sizes.
- With several parameters, the values in the call go to the parameters in order: in `polygon(6, 50)`, sides is 6 and length is 50.
- Procedures can call other procedures. Build pictures from parts that each end where they started.
- Forgetting the brackets in a call (`square` instead of `square()`) runs nothing and gives no error.
:::

## Exercises

::: exercise Define or call? {level=1}
In this program, which lines **define** a procedure and which lines **call** one?

```python
def line(length):
    t.forward(length)

line(50)
t.left(90)
line(80)
```

::: solution
`def line(length):` (with its body `t.forward(length)`) **defines** the procedure. `line(50)` and `line(80)` **call** it. (`t.left(90)` calls one of the turtle's own commands.)
:::
:::

::: exercise A big square {level=1}
Using `square(size)` from this chapter, what does `square(150)` draw, and where does the turtle finish?

::: solution
A square with sides of **150**, above and to the right of the starting point. The turtle finishes back at the start, facing right, because the four turns of 90° add up to 360°.
:::
:::

::: exercise Put it in order {level=1}
This program stops with `NameError: name 'square' is not defined`. Fix it.

```python
import turtle

t = turtle.Turtle()
square(50)

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

turtle.done()
```

::: solution
The call `square(50)` comes before the `def`, so Python does not know the word yet. Move the call below the definition:

```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

square(50)

turtle.done()
```
:::
:::

::: exercise A triangle procedure {level=2}
Write a procedure `triangle(size)` that draws an equilateral triangle, and use it to draw triangles with sides of 60, 120 and 180 from the same corner.

::: solution
```python
import turtle

t = turtle.Turtle()

def triangle(size):
    for i in range(3):
        t.forward(size)
        t.left(120)

triangle(60)
triangle(120)
triangle(180)

turtle.done()
```

Each triangle ends where it started, facing right, so all three stand on the same line and share their left corner.
:::
:::

::: exercise Count the lines {level=2 check="10"}
Using `polygon(sides, length)` from [[#ex-polygon]], how many lines does this draw? (Enter the number.)

```python
polygon(6, 30)
polygon(4, 50)
```

::: solution
`polygon(6, 30)` runs its loop 6 times and `polygon(4, 50)` runs it 4 times: 6 + 4 = **10** lines.
:::
:::

::: exercise How far did it walk? {level=2 check="720"}
How many steps does the turtle walk altogether in this program? (Enter the number.)

```python
square(30)
square(60)
square(90)
```

::: solution
Each square is 4 sides: 4 × 30 + 4 × 60 + 4 × 90 = 120 + 240 + 360 = **720** steps.
:::
:::

::: exercise All the same size {level=3}
Ali's squares all come out the same size, however he calls his procedure. Find the bug and fix it.

```python
def square(size):
    for i in range(4):
        t.forward(100)
        t.left(90)

square(30)
square(60)
square(90)
```

::: solution
The body uses the number `100` instead of the parameter `size`. The calls do set `size` to 30, 60 and 90, but nothing in the body uses it, so every call draws a square of 100 on top of the last one. The fix is `t.forward(size)`. A parameter only makes a difference if the body uses it.
:::
:::

::: exercise A spinning polygon {level=3}
Write a procedure `spin(sides, length, copies)` that draws `copies` regular polygons in a ring, using `polygon(sides, length)`. Then use it to draw a ring of 8 pentagons with sides of 50. How many lines does that call draw?

::: solution
```python
import turtle

t = turtle.Turtle()

def polygon(sides, length):
    for i in range(sides):
        t.forward(length)
        t.left(360 / sides)

def spin(sides, length, copies):
    for i in range(copies):
        polygon(sides, length)
        t.left(360 / copies)

spin(5, 50, 8)

turtle.done()
```

`spin` uses the ring rule from [[turtle-graphics/repeat-inside-repeat#thm-ring]]: it turns 360 ÷ copies after each polygon, here 360 ÷ 8 = 45°. The call draws 8 × 5 = **40** lines. One procedure now draws every ring of the last chapter: `spin(4, 80, 12)` is the flower of squares.
:::
:::

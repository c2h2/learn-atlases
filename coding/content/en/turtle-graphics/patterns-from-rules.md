Look closely at a snail's shell. It is a spiral, and each turn of the spiral is a little bigger than the one before. A sunflower's seeds are packed in curving rows that sweep out from the middle. Every arm of a snowflake has the same small branches as the others. None of these things were drawn by hand, one line at a time. Each one grew by following a **simple rule**, over and over: add a bit more, turn a little, do the same again.

Turtle programs can work like that too. In [[turtle-graphics/stars-and-spirals]] a spiral grew from one rule: "make the next line 8 steps longer". In this last chapter we use rules like that to change all sorts of things each time round a loop: the size of a whole shape, its number of sides, its colour, its position. And we combine procedures into larger designs, such as a snowflake made of branches and a sky made of snowflakes. Small rules, big pictures.

## Rules that change a number {#sec-rules}

::: definition Rule {#def-rule}
A **rule** in a pattern says how something **starts** and how it **changes** each time round a loop: for example, "start with size 10, and add 5 each time". In a program, the start is a line before the loop (`size = 10`) and the change is a line inside it (`size = size + 5`).
:::

The numbers a rule makes, one after another, are called a **sequence**: 10, 15, 20, 25, … In the flowchart below, you can watch a rule produce its sequence, without any turtle at all.

::: widget flowchart
nodes: s,start,Start; a,process,size = 10; d,decision,size <= 50?; o,io,Output size; p,process,size = size + 10; e,stop,Stop
edges: s>a>d; d>o,Yes; o>p; p>d; d>e,No
run: true
caption: The rule "start at 10, add 10 each time", stopping when size is bigger than 50. Step through it and watch the variable size and the output. What sequence does it print? (10, 20, 30, 40, 50.) What value does size have when the flowchart stops?
:::

::: theorem Where a rule gets to {#thm-rule}
If a number starts at **s** and grows by **d** each time round, then on the **k-th** time round it is

**s + (k − 1) × d.**

For example, with s = 10 and d = 5, the 3rd time round it is 10 + 2 × 5 = 20.
:::

The "minus 1" is there because on the 1st time round nothing has been added yet. We met the same thing in the square spiral: line 1 was 8, line 2 was 16, and line 20 was 8 + 19 × 8 = 160.

::: example A tunnel of squares {#ex-tunnel}
What does this program draw? How big is the last square?

```python
import turtle

t = turtle.Turtle()

def square(size):
    for i in range(4):
        t.forward(size)
        t.left(90)

size = 10
for i in range(24):
    square(size)
    t.left(15)
    size = size + 5

turtle.done()
```

::: solution
Each time round the loop, the turtle draws a square, turns 15°, and the rule makes the next square 5 steps bigger. All the squares share one corner, the start, like the ring of squares in [[turtle-graphics/repeat-inside-repeat#ex-ring]], but now each one is a little bigger and a little more turned than the last. The squares sweep round and grow, like a twisting tunnel or a shell.

The turns add up to 24 × 15 = 360°, so after the last square the turtle is facing right again, as at the start. The squares go 10, 15, 20, …; the 24th is 10 + 23 × 5 = **125** steps.
:::
:::

The figure runs the same loop. `set size 10` starts the rule and `add size 5` is the change (in Python, `size = size + 5`); the turn between squares is `a` on the slider.

::: widget turtle
program: set size 10; repeat 24 [repeat 4 [forward size; left 90]; left a; add size 5]
sliders: a=15:0:30:1
heading: 0
grid: false
size: 400
speed: 40
drawn: true
caption: The tunnel of squares, growing by 5 each time, with a turn of a degrees between squares. At a = 15 the turns add up to 360°. Try a = 0 (squares inside squares), 5, 10 and 30. Which looks most like a shell?
:::

## Changing more than size {#sec-more}

A rule can change any number in a program: a side, a turn, the number of sides. We can also step through a list of colours, as in the rainbow hexagon of [[turtle-graphics/pen-and-colour#ex-rainbow]].

::: example Polygons that grow sides {#ex-growing-sides}
What does this program draw?

```python
import turtle

t = turtle.Turtle()
t.pensize(4)

def polygon(sides, length):
    for i in range(sides):
        t.forward(length)
        t.left(360 / sides)

sides = 3
for colour in ["red", "orange", "green", "blue", "purple"]:
    t.color(colour)
    polygon(sides, 60)
    sides = sides + 1

turtle.done()
```

::: solution
The loop runs once for each of the 5 colours. Each time, it draws a polygon with sides of 60, and then the rule adds one side. So it draws a red **triangle**, an orange **square**, a green **pentagon**, a blue **hexagon** and a purple **heptagon** (7 sides). They all stand on the same bottom line of 60, from the start, and each new one is bigger and rounder than the last, so they look like a set of nested shapes.

Here two things change together: the colour comes from the list, and the number of sides from the rule `sides = sides + 1`.
:::
:::

::: widget turtle
program: width 4; set sides 3; color red; repeat sides [forward 60; left 360/sides]; add sides 1; color orange; repeat sides [forward 60; left 360/sides]; add sides 1; color green; repeat sides [forward 60; left 360/sides]; add sides 1; color blue; repeat sides [forward 60; left 360/sides]; add sides 1; color purple; repeat sides [forward 60; left 360/sides]; add sides 1
heading: 0
grid: false
size: 300
speed: 6
caption: The growing polygons. The five times round the loop are written out, one for each colour in the list, but the number of sides comes from the rule, as in the program: set sides 3 before, and add sides 1 after each polygon. Step through and notice that every polygon starts and ends at the same corner, so they all share the bottom side. Which polygon would come next if the list had a sixth colour?
:::

::: algorithm Design a pattern from a rule {#alg-design}
1. Choose a **shape**, and make it a procedure that ends where it started.
2. Choose what will **change** each time: size, turn, number of sides, colour or position.
3. Choose the **rule**: the start value (before the loop) and the change (inside the loop).
4. Choose **how many** times round. Use the rule to work out the biggest value, so that you know whether the pattern will fit on the screen.
5. Predict the picture, run it, and adjust one number at a time.
:::

::: warning Patterns that grow too fast
A rule that adds a lot, or a loop that goes round many times, can quickly make shapes too big for the window, and the picture runs off the edge. Use the rule s + (k − 1) × d to check the biggest size before you run. Big patterns can also take a long time to draw: `t.speed(0)` makes the turtle draw as fast as it can, and `t.hideturtle()` hides the arrow so that it does not get in the way.
:::

::: quiz
A rule starts at 10 and adds 5 each time round. What is the value on the 6th time round?
- [ ] 30
- [x] 35
- [ ] 40
- [ ] 60
::: solution
10 + (6 − 1) × 5 = 10 + 25 = **35**. Count it: 10, 15, 20, 25, 30, 35.
:::
:::

## Designs from procedures {#sec-designs}

Rules are one way to grow a pattern. The other is to build it from parts, each a procedure that uses smaller procedures, as we started to do in [[turtle-graphics/procedures]].

::: example A snowflake {#ex-snowflake}
A snowflake has 6 arms, and each arm has a small V at its tip. Write `branch(length)` for one arm and `snowflake(length)` for the whole snowflake.

::: solution
```python
import turtle

t = turtle.Turtle()

def branch(length):
    t.forward(length)
    t.left(45)
    t.forward(length / 3)
    t.back(length / 3)
    t.right(90)
    t.forward(length / 3)
    t.back(length / 3)
    t.left(45)
    t.back(length)

def snowflake(length):
    for i in range(6):
        branch(length)
        t.left(60)

snowflake(80)

turtle.done()
```

`branch` walks out along the arm, then draws the V: it turns 45° left, draws a short twig a third as long as the arm and comes back, turns 90° right, draws the other twig and comes back, and turns 45° left to face along the arm again. Finally it walks **back** to the middle. So `branch` ends where it started, facing the same way, which is what lets `snowflake` simply call it 6 times with a turn of 360 ÷ 6 = 60° in between.
:::
:::

::: widget turtle
program: repeat 6 [forward s; left 45; forward s/3; back s/3; right 90; forward s/3; back s/3; left 45; back s; left 60]
sliders: s=80:20:150:10
heading: 0
grid: false
size: 400
speed: 12
caption: This is snowflake(s): the body of branch(s), followed by a turn of 60, six times. Step through one arm and watch the turtle come back to the middle. Then move the slider: every part of the snowflake grows together, because every length is worked out from s.
:::

::: example A sky of snowflakes {#ex-sky}
Use `snowflake` and `jump_to` from [[turtle-graphics/pen-and-colour#ex-jump]] to draw four snowflakes in a row, each bigger than the last.

::: solution
The procedures stay as they were. The main program uses two rules at once: one for the position and one for the size.

```python
x = -180
size = 20
for i in range(4):
    jump_to(x, 0)
    snowflake(size)
    x = x + 120
    size = size + 10
```

(Put this after the `def`s of `jump_to`, `branch` and `snowflake`.) The snowflakes have arms of 20, 30, 40 and 50, and their middles are at x = −180, −60, 60 and 180. The rule for x moves each one 120 steps to the right of the last; the rule for size makes each one bigger. Three short procedures and a loop with two rules make a whole picture of 144 lines.
:::
:::

::: widget turtle
program: set x -180; set size 20; repeat 4 [penup; goto x 0; pendown; repeat 6 [forward size; left 45; forward size/3; back size/3; right 90; forward size/3; back size/3; left 45; back size; left 60]; add x 120; add size 10]
heading: 0
grid: false
size: 520
speed: 40
drawn: true
caption: The sky of snowflakes, with jump_to and snowflake written out inside the loop. The two rules are at the end of the loop: add x 120 and add size 10. Step through and watch x and size in the box under the drawing change after each snowflake.
:::

::: history
In 1968 the biologist Aristid Lindenmayer invented a way to describe how plants grow using simple rules for rewriting strings of letters, now called **L-systems**. Later, people turned the letters into turtle commands: F for forward, + and − for turning left and right, and brackets for "remember where you are, and come back here". A handful of rules, applied again and again, then draws ferns, trees and bushes that look astonishingly real. The book *The Algorithmic Beauty of Plants* (1990), by Przemysław Prusinkiewicz and Aristid Lindenmayer, is full of plants drawn this way.
:::

## Try it yourself

**Your gallery.** Design three patterns of your own using the steps in [[#alg-design]]: one where the size changes, one where the turn changes, and one where the colour changes. Give each a name. Print them or show them to someone, and ask them to guess the rule.

**A forest.** Write `tree(size)`: a trunk (a line up), and a triangle of leaves on top, ending back at the bottom of the trunk. Then use a loop with rules for position and size to draw a row of trees, small to big. Add colours.

## Where this leads

This is the end of the turtle course, but not of the ideas in it. Loops, variables, procedures with parameters and rules that change a number each time are the bones of all programming. In [[python-1]] you use them without the turtle, to work with numbers, words and lists, and in [[animations-and-games]] you use them to move things on a screen many times a second. If you want more turtle mathematics, *Turtle Geometry* (see the course references) goes much further.

::: summary
- A **rule** has a start (before the loop) and a change (inside the loop). The numbers it makes form a **sequence**.
- A number that starts at s and grows by d is **s + (k − 1) × d** on the k-th time round. Use this to check that a pattern fits.
- Anything can change: the size, the turn, the number of sides, the colour (from a list), the position. Several rules can work at once.
- Build designs from procedures that **end where they started**: a branch makes a snowflake, a snowflake makes a sky.
- `t.speed(0)` and `t.hideturtle()` help with big patterns.
:::

## Exercises

::: exercise Next in line {level=1 check="50"}
A rule starts at 20 and adds 10 each time round. What is the value on the 4th time round? (Enter the number.)

::: solution
20, 30, 40, **50**. With the rule: 20 + (4 − 1) × 10 = 50.
:::
:::

::: exercise Spot the rule {level=1}
In this program, which line sets the start of the rule, and which line is the change?

```python
turn = 50
for i in range(30):
    t.forward(100)
    t.left(turn)
    turn = turn + 2
```

::: solution
`turn = 50` (before the loop) sets the start. `turn = turn + 2` (inside the loop) is the change. Each line is 100 long, but each turn is 2° bigger than the last.
:::
:::

::: exercise Lines in the tunnel {level=1 check="96"}
How many lines does the tunnel program in [[#ex-tunnel]] draw? (Enter the number.)

::: solution
24 squares, each with 4 sides: 24 × 4 = **96** lines.
:::
:::

::: exercise Growing triangles {level=2}
Write a program that draws 10 equilateral triangles from the same corner, the first with sides of 20 and each one 15 bigger than the last, turning 36° after each triangle. What is the size of the last triangle?

::: solution
```python
import turtle

t = turtle.Turtle()

def triangle(size):
    for i in range(3):
        t.forward(size)
        t.left(120)

size = 20
for i in range(10):
    triangle(size)
    t.left(36)
    size = size + 15

turtle.done()
```

The turns add up to 10 × 36 = 360°. The last triangle has sides of 20 + 9 × 15 = **155**.
:::
:::

::: exercise Counting forwards {level=2 check="18"}
How many times does `t.forward` run when `snowflake(80)` from [[#ex-snowflake]] is called? (Enter the number.)

::: solution
Each `branch` calls `t.forward` 3 times: once for the arm and once for each twig. `snowflake` calls `branch` 6 times: 6 × 3 = **18**. (`t.back` also runs 18 times, but it draws over lines that are already there.)
:::
:::

::: exercise The biggest square {level=2 check="105"}
A program draws 20 squares. The first has sides of 10 and each one is 5 bigger than the last. How big is the 20th square? (Enter the number.)

::: solution
10 + (20 − 1) × 5 = 10 + 95 = **105** steps.
:::
:::

::: exercise A shrinking rule {level=3 check="10"}
A rule starts at `size = 200` and does `size = size - 20` each time round, after drawing a square of that size. How many squares can be drawn before the size would reach 0? (Enter the number.)

::: solution
The squares are 200, 180, 160, 140, 120, 100, 80, 60, 40, 20: **10** squares. After the 10th, `size` becomes 0, and a square of 0 draws nothing. Checking with Python:

```python
size = 200
count = 0
for i in range(10):
    count = count + 1
    size = size - 20
print(count, size)
```

Output:

```text
10 0
```

So `for i in range(10):` is the right loop: with 11 or more, the sizes would go to 0 and then negative (a square of −20 is drawn backwards, below and to the left of the start).
:::
:::

::: exercise Snowflakes in a column {level=3}
Change the sky of snowflakes in [[#ex-sky]] so that it draws 3 snowflakes in a **column**, one above the other, with arms of 30, 40 and 50, the lowest one with its middle at (0, −150). Make sure they do not overlap.

::: hint
A snowflake with arms of 50 reaches about 60 above and below its middle, because of the twigs. How far apart must the middles be?
:::
::: solution
Now the rule changes y instead of x. The sloping arms and their twigs reach about 36, 48 and 60 steps up and down from each middle (a little more than the arm length, because of the twigs). So the two biggest neighbours need their middles more than 48 + 60 = 108 apart. Middles 130 apart are safe:

```python
y = -150
size = 30
for i in range(3):
    jump_to(0, y)
    snowflake(size)
    y = y + 130
    size = size + 10
```

The middles are at y = −150, −20 and 110.
:::
:::

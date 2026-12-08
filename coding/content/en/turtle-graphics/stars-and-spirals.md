Can you draw a five-pointed star without lifting your pencil? Most people learn the trick when they are young: start at the bottom left, go up to the top point, down to the bottom right, up to the point on the left, straight across to the point on the right, and back down to where you started. Five straight lines, and a star appears.

Draw it again slowly and watch your pencil. At each point of the star, the pencil makes a very sharp turn, much sharper than the corners of a square. And when you have finished, your pencil has gone round the middle of the star not once, but **twice**. In this chapter we find out exactly how much the turtle turns at each point of a star, why some turns make stars and others make polygons, and then we make lines that grow a little longer each time to draw **spirals**.

## The five-pointed star {#sec-star}

Here is the star as a turtle program:

```python
import turtle

t = turtle.Turtle()
for i in range(5):
    t.forward(150)
    t.right(144)
print(t.heading())

turtle.done()
```

Output:

```text
0.0
```

The turtle draws five lines of 150, turning 144° to the right after each one. That is a big turn: more than a right angle, so each point of the star is sharp. And the program prints 0.0, so after the fifth line the turtle is facing right again, and it is back where it started.

::: example How much has the turtle turned? {#ex-star-total}
Add up the turns in the star program. How many whole turns is that?

::: solution
5 × 144 = **720°**. A whole turn is 360°, and 720 = 2 × 360, so the turtle has turned through **two whole turns**. That matches what we saw with the pencil: while drawing the star, you go round the middle twice.

For a pentagon, the turtle turns 72° five times: 5 × 72 = 360, only one whole turn. The star has the same 5 corners but goes round twice, so each turn is twice as big: 2 × 72 = 144.
:::
:::

::: definition Star polygon {#def-star}
A **star polygon** is a shape made of equal straight lines and equal turns, like a regular polygon, but where the lines cross each other and the turtle goes round the middle **more than once** before it gets home.
:::

The coming-home rule from [[turtle-graphics/squares-and-angles#thm-coming-home]] said the turns add up to 360° when the turtle goes round once. Now we can say more.

::: theorem The star rule {#thm-star}
When the turtle draws equal lines with equal turns and gets home facing the way it started, its turns add up to a **whole number of whole turns**: 360°, 720°, 1080° and so on. To draw a star with **n** points that goes round the middle **twice**, turn

**720 ÷ n degrees**

after each line.
:::

| points n | turn 720 ÷ n | check: n × turn |
|---|---|---|
| 5 | 144° | 5 × 144 = 720 |
| 7 | about 102.86° | 7 × 102.857… = 720 |
| 9 | 80° | 9 × 80 = 720 |

::: example A seven-pointed star {#ex-seven}
Write a program for a star with 7 points.

::: solution
The turn is 720 ÷ 7. That is not a whole number, but we can let Python do the dividing, as we did for the heptagon in [[turtle-graphics/regular-polygons#ex-variable]]:

```python
import turtle

t = turtle.Turtle()
for i in range(7):
    t.forward(150)
    t.right(720 / 7)

turtle.done()
```

The turtle turns about 102.86° at each point and draws 7 lines, going round twice. If you use `t.right(1080 / 7)` instead, the turtle goes round **three** times, and the points of the star are thinner and sharper.
:::
:::

## Which turns make stars? {#sec-which}

What happens if we choose any turn we like? The turtle keeps drawing lines until its turns add up to a whole number of whole turns. Some turns get home quickly; others take a long time.

::: algorithm How many lines until home? {#alg-home}
1. Take the turn, for example 160°.
2. Multiply it by 1, 2, 3, … : 160, 320, 480, 640, …
3. Stop at the first answer that is a whole number of 360s: 360, 720, 1080, 1440, …
4. The number you multiplied by is the number of lines (and points) in the shape. The number of 360s is how many times the turtle goes round the middle.
:::

For 160°: 160 × 9 = 1440 = 4 × 360. So the shape has **9 points** and the turtle goes round **4 times**. A turn of 120°: 120 × 3 = 360, so only 3 lines, going round once: that is just a triangle, not a star. A turn of 150°: 150 × 12 = 1800 = 5 × 360, a spiky star with **12 points**.

Explore in the figure. It always draws 36 lines, so once a shape closes, the turtle goes round it again on top of the lines it has already drawn.

::: widget turtle
program: repeat 36 [forward 120; right a]
sliders: a=144:90:178:1
heading: 0
grid: false
size: 400
speed: 20
drawn: true
caption: 36 lines of 120, each followed by a right turn of a degrees. Start with a = 144 (the five-pointed star). Then try 160, 150, 135, 170 and 175. Which turns make neat stars, and which make a fuzzy ring? Try 120 and 90 too: you get a triangle and a square, drawn over and over.
:::

::: theorem Stars and polygons {#thm-stars-polygons}
If the turtle gets home after going round the middle **once**, it has drawn a regular polygon. If it gets home only after going round **two or more times**, its lines cross, and it has drawn a star.
:::

::: warning Not every star rule works
720 ÷ n gives a star when n is odd: 5, 7, 9 … For 6 points, 720 ÷ 6 = 120: but 120° gets home after only 3 lines, so the turtle draws a **triangle twice**, not a six-pointed star. (A six-pointed star needs two separate triangles, one pointing up and one pointing down.) Before you trust a turn, use the "how many lines until home?" steps to check how many points it really gives.
:::

::: quiz
A turtle turns 135° after every line. How many lines does it draw before it gets home?
- [ ] 3
- [ ] 5
- [x] 8
- [ ] 135
::: solution
135, 270, 405, 540, 675, 810, 945, **1080**. 1080 = 3 × 360, at the 8th line. So it is an 8-pointed star, and the turtle goes round the middle 3 times.
:::
:::

## Spirals {#sec-spirals}

So far every line in a shape has been the same length. What if each line is a little longer than the one before? Then the turtle never comes back to where it started. It goes round and round, further and further out.

::: definition Spiral {#def-spiral}
A **spiral** is a line that winds round and round a middle point, getting further away each time round. A turtle draws one by making the same turn after every line, but making each line **a little longer** than the last.
:::

To make the lines grow, we keep the length in a **variable** and change it each time round the loop.

::: example A square spiral {#ex-square-spiral}
What does this program draw? How long is the last line?

```python
import turtle

t = turtle.Turtle()
length = 8
for i in range(20):
    t.forward(length)
    t.right(90)
    length = length + 8

turtle.done()
```

::: solution
The line `length = length + 8` means: "work out `length + 8`, and store the answer back in `length`". So each time round the loop, `length` grows by 8. Here are the first few times round:

| time round | `length` used for the line | `length` afterwards |
|---|---|---|
| 1st | 8 | 16 |
| 2nd | 16 | 24 |
| 3rd | 24 | 32 |
| 4th | 32 | 40 |
| … | … | … |
| 20th | 160 | 168 |

The turtle draws a line, turns a right angle, draws a slightly longer line, turns … Because each side is longer than the one before, the square never closes: the lines wind outwards in a **square spiral**. The last line is 20 × 8 = **160** steps long. (After the loop, `length` is 168, but that number is never used for a line.)
:::
:::

We can see the variable changing without the turtle, by printing it:

```python
length = 8
for i in range(5):
    print(i, length)
    length = length + 8
print("after the loop:", length)
```

Output:

```text
0 8
1 16
2 24
3 32
4 40
after the loop: 48
```

The next figure runs the square spiral as a loop. In the figure's commands, `set length 8` means `length = 8`, and `add length 8` means `length = length + 8`. Step through it and watch `length` in the box under the drawing: it grows by 8 after every line.

::: widget turtle
program: set length 8; repeat 20 [forward length; right a; add length 8]
sliders: a=90:60:160:1
heading: 0
grid: false
size: 400
speed: 10
drawn: true
caption: The square spiral from the example, with a turn of a degrees after each line instead of 90. The line set length 8 comes before the loop and add length 8 is inside it, just as in the Python program. With a = 90 it is square. Try 89 and 91: the spiral twists slowly round. Try 120 for a triangle spiral, 60 for a hexagon spiral, and 144 for a spiral star.
:::

::: warning Where you put the variable matters
`length = 8` must come **before** the loop, and `length = length + 8` must be **inside** it. If `length = 8` is inside the loop, it sets the length back to 8 at the start of every time round, so every line is 8 long and the turtle just draws a tiny square, over and over. If `length = length + 8` is outside the loop (not indented), it runs only once, after the loop has finished, and again every line is the same.
:::

::: example A round spiral {#ex-round-spiral}
The loop counter `i` counts 0, 1, 2, … each time round. What does this program draw?

```python
import turtle

t = turtle.Turtle()
for i in range(60):
    t.forward(i)
    t.left(20)

turtle.done()
```

::: solution
This time we do not need our own variable: the counter `i` grows by 1 each time round, so we use it as the length. The lines are 0, 1, 2, … 59 steps long, with a left turn of 20° after each. A turn of 20° on its own would make an 18-sided shape that looks almost round (18 × 20 = 360). Because the sides keep growing, the "circle" never closes, and we get a smooth **round spiral** winding anticlockwise outwards from the middle. The first line, `t.forward(0)`, does not move the turtle at all.
:::
:::

::: widget turtle
program: set i 0; repeat 60 [forward i; left a; add i 1]
sliders: a=20:5:120:1
heading: 0
grid: false
size: 400
speed: 20
drawn: true
caption: The round spiral. The figure's repeat has no counter, so it keeps its own: set i 0 before the loop and add i 1 at the end of it count 0, 1, 2, … 59, just as range(60) does. With a = 20 it is the program above. Try 10, 45, 90 and 121: which turns make a round spiral, and which make arms?
:::

::: history
In 1981 Harold Abelson and Andrea diSessa, who taught at the Massachusetts Institute of Technology, published *Turtle Geometry*, a whole book of mathematics explored with turtle programs. Two of its first procedures are called POLY, which repeats "forward a side, turn an angle" (it draws the polygons and stars of this chapter), and POLYSPI, which does the same while the side grows a little each time: a spiral. The book goes on from there into much harder mathematics, but it starts exactly where we are now.
:::

## Try it yourself

**A star chart.** Draw stars with 5, 7, 9 and 11 points using the turn 720 ÷ n. Then try 1080 ÷ n for the same numbers of points. Which stars are thinner? Can you find a turn that gives a star with 12 points? (Hint: 150°.)

**Spiral gallery.** Change the square spiral program to make a triangle spiral, a hexagon spiral and a spiral star. Add `t.color` and `t.pensize` from [[turtle-graphics/pen-and-colour]]. What happens if `length` grows by 2 instead of 8, or if it starts big and gets **smaller** each time (`length = length - 4`)?

## Where this leads

Spirals are our first pattern where something **changes** each time round a loop. In [[turtle-graphics/patterns-from-rules]] we change other things too: the angle, the colour, the size of a whole shape. The idea that `length = length + 8` changes a variable is one of the foundations of programming, and you will meet it again in [[python-1/variables-and-values]].

::: summary
- The five-pointed star: forward and turn **144°**, five times. Its turns add up to 720°: the turtle goes round the middle **twice**.
- **Star rule:** equal lines and equal turns get home when the turns add up to a whole number of 360s. Going round twice, a star with n points turns 720 ÷ n (n odd).
- To find how many lines a turn makes, multiply the turn by 1, 2, 3, … until you reach a multiple of 360. Once round: a polygon. More than once: a star.
- A **spiral** uses the same turn each time but a line that grows: keep the length in a variable and add to it inside the loop, as in `length = length + 8`.
- Set the starting value **before** the loop and change it **inside** the loop. The loop counter `i` can also be used as a growing length.
:::

## Exercises

::: exercise The star turn {level=1 check="144"}
What right turn does the turtle need after each line of a five-pointed star? (Enter the number of degrees.)

::: solution
720 ÷ 5 = **144°**. The star goes round the middle twice.
:::
:::

::: exercise Total turning {level=1 check="720"}
A turtle draws a 9-pointed star by turning 80° after each of its 9 lines. How many degrees does it turn altogether? (Enter the number.)

::: solution
9 × 80 = **720°**: two whole turns.
:::
:::

::: exercise The fifth line {level=1 check="50"}
A spiral starts with `length = 10` and adds 10 to `length` after every line. How long is the 5th line? (Enter the number.)

::: solution
The lines are 10, 20, 30, 40, **50**. The 5th line is 50 steps long.
:::
:::

::: exercise Seven points the spiky way {level=2}
Write a program for a 7-pointed star where the turtle goes round the middle **three** times. How much does it turn at each point?

::: solution
Going round three times means the turns add up to 3 × 360 = 1080°, so each turn is 1080 ÷ 7, about 154.29°.

```python
import turtle

t = turtle.Turtle()
for i in range(7):
    t.forward(150)
    t.right(1080 / 7)

turtle.done()
```

Its points are thinner than those of the star with 720 ÷ 7.
:::
:::

::: exercise How many points? {level=2 check="9"}
A turtle turns right 160° after every line of 100. How many lines does it draw before it is home, facing the way it started? (Enter the number.)

::: solution
160 × 1 = 160, × 2 = 320, × 3 = 480, × 4 = 640, × 5 = 800, × 6 = 960, × 7 = 1120, × 8 = 1280, × 9 = **1440**. 1440 = 4 × 360 is the first whole number of turns. So the turtle draws **9** lines: a 9-pointed star, going round 4 times.
:::
:::

::: exercise Why no spiral? {level=2}
Tom's spiral program draws one small square, again and again. Find the bug.

```python
for i in range(20):
    length = 8
    t.forward(length)
    t.right(90)
    length = length + 8
```

::: solution
`length = 8` is inside the loop, so at the start of every time round it sets `length` back to 8. The `+ 8` at the end is wasted, because it is undone straight away. Every line is 8 long, and the turtle goes round the same small square 5 times. Move `length = 8` above the loop:

```python
length = 8
for i in range(20):
    t.forward(length)
    t.right(90)
    length = length + 8
```
:::
:::

::: exercise How far does it walk? {level=3 check="4100"}
A square spiral has 40 lines of 5, 10, 15, … steps: each line 5 longer than the one before. How many steps does the turtle walk altogether? (Enter the number.)

::: hint
The lines are 5 × 1, 5 × 2, … 5 × 40. Add 1 + 2 + … + 40 first: pair 1 with 40, 2 with 39, and so on.
:::
::: solution
1 + 2 + … + 40: there are 20 pairs (1 + 40, 2 + 39, …, 20 + 21), each adding to 41, so the total is 20 × 41 = 820. Each line is 5 times its number, so the turtle walks 5 × 820 = **4100** steps.

We can check by letting Python add them up:

```python
total = 0
length = 5
for i in range(40):
    total = total + length
    length = length + 5
print(total)
```

Output:

```text
4100
```
:::
:::

::: exercise An eight-pointed star {level=3 check="135"}
Find a turn that draws a star with 8 points, where the turtle goes round the middle 3 times. (Enter the number of degrees.) Why does 720 ÷ 8 not work?

::: solution
Going round 3 times: 3 × 360 = 1080°, shared between 8 points: 1080 ÷ 8 = **135°**. Check with the steps: 135 × 8 = 1080 is the first multiple of 360, so it really has 8 points.

720 ÷ 8 = 90°, but a turn of 90° gets home after only 4 lines (4 × 90 = 360). So it draws a square twice, not an 8-pointed star.
:::
:::

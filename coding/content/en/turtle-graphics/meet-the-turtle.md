Imagine a small turtle sitting in the middle of a big sheet of paper. Tied to its tail is a felt-tip pen, so wherever the turtle walks, it leaves a line behind it. The turtle understands only a few instructions: walk forward some steps, walk backward some steps, turn left, turn right. If you tell it "walk forward 100 steps, turn left, walk forward 100 steps", it draws a corner, like the corner of a picture frame.

In [[floor-robots]] you gave a robot instructions like these, and it moved from square to square on a grid. The turtle in this course lives on a computer screen instead. It does not need squares: it can walk any number of steps and turn by any amount. And we give it instructions by **typing** them, in a real programming language called **Python**. In this chapter we write our first Python program, make the turtle walk, turn and draw, and learn to "play turtle" to work out what a program will draw before we run it.

## Our first program {#sec-first}

::: definition Turtle {#def-turtle}
A **turtle** is a little arrow on the screen that carries a pen. It has a **place** (where it is) and a **direction** (which way it is facing). When it moves with its pen down, it draws a line.
:::

To use the turtle, we need Python on a computer. Python comes with a simple editor called **IDLE**, and many schools use an online Python editor that can draw turtle pictures. Ask a grown-up to help you open one. Then type this program, exactly as it is written:

```python
import turtle

t = turtle.Turtle()
t.forward(100)

turtle.done()
```

Run it (in IDLE, press **F5**). A window opens. In the middle of the window, an arrow appears and draws a straight line 100 steps long, going to the right. That arrow is our turtle.

::: example What each line does {#ex-first}
Explain the four lines of the first program.

::: solution
- `import turtle` tells Python that we want to use its turtle drawing tools. Python has lots of tools, and it only loads the ones we ask for.
- `t = turtle.Turtle()` makes a new turtle and gives it the name `t`. From now on, `t` means "our turtle".
- `t.forward(100)` tells the turtle `t` to walk forward 100 steps. The dot means "the turtle `t`, please do this". The number in the brackets says how far.
- `turtle.done()` tells Python that the drawing is finished. It keeps the window open so that you can look at the picture. Close the window when you have finished looking.

The blank lines are only there to make the program easier to read. Python ignores them.
:::
:::

A **step** on the screen is very small: it is one dot of light, called a **pixel**. So 100 steps is a line about as long as your finger, depending on your screen. The window is usually several hundred steps wide, so a line of 100 or 200 steps fits comfortably.

Every turtle starts the same way:

::: theorem Where the turtle starts {#thm-start}
A new turtle starts **in the middle** of the window, **facing right**, with its **pen down**. A Python program runs its lines **in order, from top to bottom**, one at a time.
:::

## Forward and back {#sec-forward-back}

`t.forward(100)` moves the turtle 100 steps the way it is facing. `t.back(100)` moves it 100 steps the other way, **without turning round**: the turtle walks backwards, like you stepping back from a wall.

::: example Forward, then back {#ex-forward-back}
What does this program draw, and where does the turtle finish?

```python
import turtle

t = turtle.Turtle()
t.forward(100)
t.back(40)

turtle.done()
```

::: solution
The turtle walks 100 steps to the right, drawing a line. Then it walks 40 steps backwards, to the left, along the line it has just drawn. The pen draws over the old line, so we still see **one line, 100 steps long**.

The turtle finishes 100 − 40 = **60 steps to the right of where it started**, still facing right (walking backwards does not turn it).

We can ask the turtle where it is with `print(t.position())`. Added just before `turtle.done()`, it prints:

```text
(60.00,0.00)
```

The first number says how far right the turtle is from the middle, and the second how far up. We meet these numbers properly in [[turtle-graphics/pen-and-colour]].
:::
:::

## Turning left and right {#sec-turning}

To draw anything more than a straight line, the turtle must turn. `t.left(90)` makes it turn a **quarter turn** to its own left. `t.right(90)` makes it turn a quarter turn to its own right. The number is the size of the turn in **degrees**: 90 degrees is a quarter turn. (The next chapter is all about degrees; for now, 90 means a quarter turn.)

::: definition Turning {#def-turn}
`t.left(90)` turns the turtle a quarter turn to **its own left**, and `t.right(90)` a quarter turn to **its own right**. A turn changes only the direction: the turtle stays on the same spot and draws nothing.
:::

"Its own left" is important. It is exactly like the floor robot in [[floor-robots/left-right-forward]]: the turtle turns to *its* left, which may not be *your* left. When the turtle is facing down the screen, towards you, its left is on your right.

::: example Drawing a corner {#ex-corner}
What does this program draw?

```python
import turtle

t = turtle.Turtle()
t.forward(100)
t.left(90)
t.forward(100)

turtle.done()
```

::: solution
We follow the turtle one line at a time:

| line | what the turtle does | facing afterwards |
|---|---|---|
| `t.forward(100)` | walks 100 steps right, drawing | right |
| `t.left(90)` | turns a quarter turn to its left, without moving | up |
| `t.forward(100)` | walks 100 steps up, drawing | up |

The picture is a **corner**: a line going right, and then a line going up from its end, like a capital L written back to front. The turtle finishes at the top of the corner, facing up the screen.
:::
:::

Try it in the figure below. It shows the same program in the short turtle commands used in the figures of this course: `forward 100` means `t.forward(100)`, and `left a` means `t.left(a)`, where `a` is the number on the slider.

::: widget turtle
program: forward 100; left a; forward 100
sliders: a=90:0:180:15
heading: 0
grid: true
size: 300
speed: 2
caption: Press play to see the turtle draw the corner from the example, one command at a time. Then move the slider to change the turn. With a = 90 the corner is square. What happens with a = 45? With a = 180? (Watch the turtle walk back along its own line.)
:::

::: theorem Moving and turning {#thm-move-turn}
`forward` and `back` change **where** the turtle is, but not which way it faces. `left` and `right` change **which way** it faces, but not where it is.
:::

This rule makes turtle programs easy to follow: each line changes only one thing.

::: quiz
The turtle starts facing right. Which way is it facing after these two lines?

```python
t.left(90)
t.left(90)
```

- [ ] up
- [ ] right
- [x] left
- [ ] down
::: solution
The first `left(90)` turns it from facing right to facing up. The second turns it from up to its own left, which is facing left. Two quarter turns make a **half turn**, so the turtle now faces the opposite way from where it started.
:::
:::

## Playing turtle {#sec-playing}

Before you run a program, try to guess what it will draw. The best way is to **play turtle**: pretend to be the turtle and do the commands yourself.

::: algorithm Play turtle {#alg-play-turtle}
1. Stand up (or put a toy or a pencil on a sheet of paper). This is the start. Face the way the turtle faces at the start: to the right of the screen.
2. Read the first line of the program.
3. If it is `forward` or `back`, walk that way. Use one of your steps (or one small square on squared paper) for every 10 or 50 turtle steps. If the pen is down, draw the line on paper.
4. If it is `left` or `right`, turn **on the spot** to your own left or right.
5. Read the next line and go back to step 3. When there are no more lines, look at your picture.
:::

::: example A staircase {#ex-stairs}
Play turtle to predict what this program draws. Where does the turtle end up, and which way does it face?

```python
import turtle

t = turtle.Turtle()
t.forward(50)
t.left(90)
t.forward(50)
t.right(90)
t.forward(50)
t.left(90)
t.forward(50)
t.right(90)
t.forward(50)

turtle.done()
```

::: solution
Use one square on squared paper for every 50 steps.

| line | move | facing afterwards |
|---|---|---|
| `t.forward(50)` | 1 square right | right |
| `t.left(90)` | turn | up |
| `t.forward(50)` | 1 square up | up |
| `t.right(90)` | turn | right |
| `t.forward(50)` | 1 square right | right |
| `t.left(90)` | turn | up |
| `t.forward(50)` | 1 square up | up |
| `t.right(90)` | turn | right |
| `t.forward(50)` | 1 square right | right |

The turtle goes along, up, along, up, along: the picture is a **staircase with two steps**. Altogether it went 3 squares right and 2 squares up, so it finishes **150 steps right and 100 steps up** from the start, **facing right**. The lefts and rights take turns, so they cancel out, and it ends facing the same way it began.
:::
:::

::: widget turtle
program: forward 50; left 90; forward 50; right 90; forward 50; left 90; forward 50; right 90; forward 50
heading: 0
grid: true
size: 400
speed: 1
caption: The staircase program. Before you press play, put your finger on the middle of the grid and trace where you think the turtle will go. Then use the step button to check your prediction one command at a time, and watch the facing direction in the box under the drawing.
:::

::: example The letter T {#ex-letter-t}
Write a program that draws a capital letter T, using `forward`, `back` and `left` only.

::: solution
A T is a tall line with a short line across the top. The turtle starts facing right, so it first turns to face up, then draws the tall line:

```python
import turtle

t = turtle.Turtle()
t.left(90)
t.forward(100)
t.left(90)
t.forward(40)
t.back(80)

turtle.done()
```

After `t.forward(100)` the turtle is at the top of the T, facing up. `t.left(90)` turns it to face left. `t.forward(40)` draws the left half of the top bar. Then `t.back(80)` walks backwards 80 steps: 40 steps back to the middle (over the line it just drew), and 40 more steps to make the right half. The turtle finishes at the right end of the bar, still facing left.

This is not the only answer. You could also draw the top bar first and then the stem. If your program draws a T, it is correct.
:::
:::

## Typing it exactly {#sec-typing}

Snapping blocks together in Scratch, you cannot spell a block wrong. Typing is different: Python reads every letter and every bracket, and it does not guess what you meant. When something does not fit, Python stops and prints an **error message**. That is not the computer being cross with you. It is the computer telling you where it got stuck, and every programmer sees error messages every day.

::: warning Capital letters and brackets matter
`forward` must be all small letters, and every `(` needs a `)`. This line has a capital F:

```python
t.Forward(100)
```

Python stops with:

```text
AttributeError: 'Turtle' object has no attribute 'Forward'. Did you mean: 'forward'?
```

which means "a turtle does not know a command called `Forward`". Python even suggests the right spelling. If you forget the closing bracket, `t.forward(100`, Python says:

```text
SyntaxError: '(' was never closed
```

Read the error message from the **bottom line** up: the last line says what went wrong, and the lines above it say which line of your program it was on. Also check that the first line is `import turtle` with a small t, and that `t = turtle.Turtle()` has a capital T in `Turtle()`: that one really is a capital.
:::

There is one more surprise. Do **not** call your own program file `turtle.py`. If you do, `import turtle` finds your file instead of Python's turtle tools, and you get an error saying that `turtle` has no attribute `Turtle`. Call it `my_drawing.py` or `corner.py` instead.

::: quiz
Which line will work?
- [ ] `t.forward 100`
- [ ] `t.Forward(100)`
- [x] `t.forward(100)`
- [ ] `t forward(100)`
::: solution
Only `t.forward(100)` is written correctly: the turtle's name, a dot, the command in small letters, and the number in round brackets. The first one has no brackets, the second a capital F, and the fourth has no dot.
:::
:::

::: history
The turtle comes from a programming language called **Logo**, made in 1967 by Seymour Papert, Wally Feurzeig and Cynthia Solomon so that children could program computers. A few years later, at the start of the 1970s, Logo was given a turtle: at first a real robot that rolled across the floor on wheels with a pen underneath it, so that children could watch it draw on big sheets of paper. Later the turtle moved onto the computer screen. The commands you are learning, forward, back, left and right, are the same ones children typed into Logo more than fifty years ago.
:::

## Try it yourself

**Be the turtle.** Put a strip of masking tape on the floor as a start line (ask first!). One person reads out a program, one command at a time; the other walks it, with one big step for every 50 turtle steps. Try the staircase, then make up your own. Can the walker say where they will stop *before* they walk?

**First letters.** On the computer, write programs that draw the letters L, T and E. For the E you will need `back` several times. Then try the first letter of your name. Some letters, like S or O, need curves, which we cannot draw yet; choose a different letter or draw a square version of it.

## Where this leads

The turtle can turn by numbers other than 90. In [[turtle-graphics/squares-and-angles]] we find out what degrees are and how much the turtle must turn to draw squares and rectangles. Then in [[turtle-graphics/regular-polygons]] we use a loop, so that one short program can draw a triangle, a hexagon or a shape with 20 sides. Everything later in the course is made from the four commands of this chapter.

::: summary
- A **turtle** is an arrow on the screen with a pen. It has a place and a direction, and it draws as it moves.
- A turtle program starts with `import turtle` and `t = turtle.Turtle()`, and ends with `turtle.done()`.
- A new turtle starts in the middle, facing right, with its pen down. The lines of the program run from top to bottom.
- `t.forward(n)` and `t.back(n)` move the turtle n steps without turning it. `t.left(90)` and `t.right(90)` turn it a quarter turn to its own left or right without moving it.
- **Play turtle** to predict a picture: do each command yourself, in order.
- Type exactly: small letters for commands, a dot after `t`, brackets round the number. When Python shows an error, read its last line first.
:::

## Exercises

::: exercise One line {level=1}
What does this program draw?

```python
import turtle

t = turtle.Turtle()
t.forward(150)

turtle.done()
```

::: solution
A straight line **150 steps long**, starting in the middle of the window and going to the right. The turtle finishes at the right end of the line, facing right.
:::
:::

::: exercise Which way? {level=1}
A new turtle runs `t.right(90)`. Which way is it facing now: up, down, left or right?

::: solution
It started facing right. A quarter turn to its own right turns it to face **down** the screen.
:::
:::

::: exercise Spot the mistakes {level=1}
Each line has one mistake. Write it correctly.

```python
t.forward(100
t.Left(90)
t.forward100)
```

::: solution
```python
t.forward(100)
t.left(90)
t.forward(100)
```

The first line is missing its closing bracket `)`. The second has a capital L. The third is missing its opening bracket `(`.
:::
:::

::: exercise How far from the start? {level=2 check="120"}
How many steps from the start is the turtle after this program? (Enter the number of steps.)

```python
t.forward(100)
t.back(30)
t.forward(50)
```

::: solution
All three moves are along the same line, because the turtle never turns. It goes 100 steps right, 30 back (to 70), then 50 more: 100 − 30 + 50 = **120** steps to the right of the start.
:::
:::

::: exercise The letter L {level=2}
Write a program that draws a capital L. Start at the top of the L. Make the tall line 100 steps and the foot 60 steps.

::: hint
The turtle starts facing right. Which way does it need to face to draw the tall line downwards?
:::
::: solution
```python
import turtle

t = turtle.Turtle()
t.right(90)
t.forward(100)
t.left(90)
t.forward(60)

turtle.done()
```

`t.right(90)` turns the turtle from facing right to facing down. It draws the tall line downwards. At the bottom, it is facing down; its own left is towards the right of the screen, so `t.left(90)` makes it face right, and `t.forward(60)` draws the foot.
:::
:::

::: exercise Predict the picture {level=2}
Play turtle with this program. Draw the picture, and say which way the turtle faces at the end.

```python
t.forward(80)
t.right(90)
t.forward(80)
t.right(90)
t.forward(80)
```

::: solution
| line | move | facing afterwards |
|---|---|---|
| `t.forward(80)` | 80 right | right |
| `t.right(90)` | turn | down |
| `t.forward(80)` | 80 down | down |
| `t.right(90)` | turn | left |
| `t.forward(80)` | 80 left | left |

The picture is **three sides of a square**: along the top, down the right side, back along the bottom. It is like a box with its left side missing. The turtle ends at the bottom left corner, under the start, **facing left**. One more `t.right(90)` and `t.forward(80)` would close the square.
:::
:::

::: exercise Lots of turns {level=3}
A new turtle runs these five lines. Which way is it facing at the end? Explain how you can work it out without doing every turn.

```python
t.left(90)
t.left(90)
t.right(90)
t.left(90)
t.left(90)
```

::: solution
One `right` cancels one `left`. There are four lefts and one right, so it is the same as **three lefts**. Three quarter turns to the left from facing right: up, then left, then **down**.

(Running the program with `print(t.heading())` at the end prints `270.0`; in the next chapter we find out why facing down is called 270.)
:::
:::

::: exercise A plus sign {level=3}
Write a program that draws a plus sign + with four arms each 50 steps long, with the turtle finishing back in the middle where it started. You may use `forward`, `back` and one turn.

::: solution
```python
import turtle

t = turtle.Turtle()
t.forward(50)
t.back(100)
t.forward(50)
t.left(90)
t.forward(50)
t.back(100)
t.forward(50)

turtle.done()
```

The first three moves draw the line across: 50 right, 100 back (through the middle to 50 on the left), and 50 forward to return to the middle. Then the turtle turns to face up and does the same for the line going up and down. It finishes in the middle, facing up. The trick is that `back` lets the turtle draw a line in both directions without turning round.
:::
:::

Stand up and face the window. Now turn right. Turn right again. And again. And once more. Where are you facing now? The window! You turned four times, and you are back where you began. But look at your feet: they never left their spot.

Turns are the trickiest part of programming a robot. A turn does not take the robot anywhere, yet it changes where every `forward` afterwards will go. In this lesson we practise turns until they feel natural: quarter turns, half turns and whole turns, and how to keep track of which way the robot is facing.

## A turn stays on the spot {#sec-spot}

Watch a floor robot turn. It spins round where it is, like a person turning on one foot. It does not drive round a corner.

::: theorem A turn does not move the robot {#thm-spot}
`turn left` and `turn right` change the way the robot faces, but not the square it is on. Only `forward` and `back` move it to another square.
:::

::: proof
Most floor robots turn by spinning their two wheels in opposite directions: one wheel goes forward and the other goes backward. The robot spins round its middle and stays on its square. You can see it in the picture below: the triangle points a new way, but the robot stays put.
:::

::: widget gridrobot
cols: 3
rows: 3
start: 2, 2, N
program: right; right; right; right
caption: The program is four right turns. Press Step and watch the triangle. Does the robot ever leave the middle square? Which way does it face at the end?
:::

::: example How far did it go? {#ex-how-far}
The robot is on square B3. It does `turn left`, `turn left`, `turn left`. Which square is it on now?

::: solution
Still **B3**. Three turns, and not one `forward` or `back`, so the robot has not moved off its square. It is facing a new way, though: three left turns took it three quarters of the way round.
:::
:::

## Quarter, half and whole turns {#sec-quarter}

Think of a clock. When the big hand goes from 12 to 3, it goes a quarter of the way round. From 12 to 6 is half way round. From 12 all the way back to 12 is the whole way round.

::: definition Quarter, half and whole turn {#def-turns}
A **quarter turn** is one `turn left` or one `turn right`: a quarter of the way round. A **half turn** is two quarter turns the same way: you end up facing the opposite way. A **whole turn** is four quarter turns the same way: you end up facing the way you started.
:::

Every turn a floor robot makes is a quarter turn. To make a bigger turn, it does several quarter turns.

::: example Turning to go back {#ex-go-back}
The robot is on A4, facing right. It goes `forward 2` to C4. How can it get back to A4?

::: solution
There are two good ways.

**Way 1: turn round.** A half turn makes it face the other way, then it goes forward:

```text
turn left
turn left
forward 2
```

It is back on A4, but facing **left**, because it turned round.

**Way 2: go backward.** It does not turn at all:

```text
back 2
```

It is back on A4, still facing **right**, just like at the start.

Both ways reach A4, but the robot faces different ways at the end. If the next job is to go right again, way 2 is better.
:::
:::

Some turns undo each other, and some can be swapped for fewer turns.

::: theorem Turns that add up {#thm-add-up}
1. `turn left` followed by `turn right` (or right then left) leaves the robot facing the same way as before.
2. Two left turns and two right turns both make a half turn.
3. Four turns the same way make a whole turn: the robot faces the way it started.
4. Three right turns face the robot the same way as one left turn, and three left turns the same as one right turn.
:::

::: proof
Act each one out. Face the window and do left then right: the right turn goes back over the left one, so you face the window again. Do left, left and then right, right from the window: either way you face away from the window. Four turns the same way take you all the way round. For the last one, from facing the window do right, right, right: you face the same wall as after one left turn, because three quarters of the way round one way is one quarter of the way round the other way.
:::

::: example Three rights make a left {#ex-three-rights}
The robot is on A4, facing right. Ali's program is:

```text
turn right
turn right
turn right
forward 2
```

Where does it stop? Can you write a shorter program that does the same?

::: solution
We keep track of the way the robot faces after each turn:

| step | square | facing |
|---|---|---|
| start | A4 | right |
| `turn right` | A4 | down |
| `turn right` | A4 | left |
| `turn right` | A4 | up |
| `forward 2` | A2 | up |

The robot stops on **A2**, facing up. Three right turns took it to face up, which is the same as one left turn. So a shorter program is:

```text
turn left
forward 2
```

It does the same thing with 2 instructions instead of 4.
:::
:::

## Which way is it facing? {#sec-facing}

A robot on a grid can face four ways: **up** the page, **down** the page, to the **right** side or to the **left** side. To know where `forward` will take it, you must always know which of the four it is facing.

::: warning "Facing left" is not "turn left"
"The robot is **facing left**" says where it is looking now: towards the left side of the page. "**Turn left**" is something it does next. A robot facing left that does `turn left` does not stay facing left: it turns to its own left and ends up facing **down** the page. Turn the paper so the robot points up if you are not sure.
:::

::: algorithm Keeping track of facing {#alg-facing}
1. Make a small arrow card (an arrow drawn on a piece of card) and put it on the robot's start square, pointing the way the robot faces.
2. Read the program one instruction at a time.
3. For `turn left` or `turn right`, turn the arrow card a quarter turn that way, on the spot.
4. For `forward` or `back`, slide the card along the squares, the way the arrow points (or the opposite way for `back`), without turning it.
5. When the program ends, the card shows the square and the way the robot faces.
:::

::: example Over the box {#ex-over}
On a grid with columns A to E and rows 1 to 4, there is a box on B4. The robot is on A4, facing right, and the flag is on C4. The robot follows this program:

```text
turn left
forward 1
turn right
forward 2
turn right
forward 1
```

Keep track of the robot. Does it reach the flag?

::: solution
We use a table with one row for each instruction, writing the square and the facing.

| step | square | facing |
|---|---|---|
| start | A4 | right |
| `turn left` | A4 | up |
| `forward 1` | A3 | up |
| `turn right` | A3 | right |
| `forward 2` | C3 | right |
| `turn right` | C3 | down |
| `forward 1` | C4 | down |

The robot goes up, over the top of the box and back down. It stops on **C4**, the flag, facing down. Look at the table: in every turn row the square stays the same, and only the facing changes. In every forward row the facing stays the same, and only the square changes.
:::
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 3, 4
walls: 2,4
program: left; forward 1; right; forward 2; right; forward 1
caption: This is the program from the table. Press Step, and after each step say the square and the way the robot faces. Check each row of the table.
:::

::: quiz
The robot is facing **up** the page. It does `turn right`. Which way does it face now?
- [ ] up
- [x] right
- [ ] left
- [ ] down
::: solution
A robot facing up has its right side towards the right of the page, just like you when you face the top of the page. After `turn right` it faces **right**.
:::
:::

::: intuition For the grown-up
The robot's facing is a piece of **state**: something the program cannot see but must keep track of, because it changes what every later instruction does. The table in [[#ex-over]] is a trace table, the tool programmers use to follow a program step by step; children who can fill one in are tracing code. Screen turtles, which come later in [[turtle-graphics]], measure turns in degrees, so a quarter turn is `right 90`, a half turn 180 and a whole turn 360. For now, quarter turns are enough. The arrow card is a real help: it keeps the facing outside the child's head.
:::

::: widget gridrobot
cols: 5
rows: 4
start: 3, 3, N
goal: 3, 4
editor: true
caption: The flag is right behind the robot. Can you reach it with the turn buttons and forward? Can you reach it with only one button press? Try both, pressing Clear in between.
:::

::: history
In **1967**, **Wally Feurzeig**, **Seymour Papert** and **Cynthia Solomon** made a programming language for children called **Logo**. A few years later, children using Logo were steering a robot "turtle" that crawled across the floor with commands like FORWARD and RIGHT. Children learned that RIGHT 90 is a quarter turn by walking it themselves, just as you did at the start of this lesson.
:::

## Try it yourself

**Turning dance.** Play some music. A grown-up calls out "quarter turn right", "half turn", "whole turn left"... and you turn on the spot. If you get it right, you face the right wall every time. Do not move your feet off the spot!

**Arrow card race.** Make an arrow card. A grown-up reads a list of turns (such as left, left, right, left) and you turn the card. Before you start, guess which way it will point at the end.

## Where this leads

Turns and forwards come together in [[floor-robots/shortcuts-with-repeat]], where four quarter turns take the robot all the way round a square. On the screen, the turtle in [[turtle-graphics]] uses the same ideas with any size of turn.

::: summary
- A turn changes the way the robot faces, but not the square it is on.
- A **quarter turn** is one `turn left` or `turn right`.
- A **half turn** (two quarter turns) makes the robot face the opposite way.
- A **whole turn** (four quarter turns the same way) brings it back to facing the way it started.
- Left then right cancels out; three rights face the same way as one left.
- Always keep track of which way the robot is facing: up, down, left or right on the page. An arrow card or a table helps.
- To go back, the robot can turn round and go forward, or go backward without turning.
:::

## Exercises

::: exercise A whole turn {level=1 check="4"}
How many quarter turns make a whole turn? (Enter the number.)

::: solution
**4**. Try it: four quarter turns to the right take you all the way round, back to facing the way you started.
:::
:::

::: exercise Two rights {level=1}
The robot faces the window. It does `turn right`, `turn right`. Which way is it facing now?

::: solution
Away from the window: the opposite way. Two quarter turns make a half turn.
:::
:::

::: exercise Still on the square? {level=1}
The robot is on D2. It does `turn left`, `turn right`, `turn right`. Which square is it on?

::: solution
Still **D2**. There is no `forward` or `back`, so it has not moved. (It is facing a new way: left then right cancel out, so overall it made one right turn.)
:::
:::

::: exercise Which way now? {level=2}
1. The robot faces **down** the page and does `turn left`. Which way does it face?
2. The robot faces **left** and does `turn right`. Which way does it face?

::: solution
1. **Right**. Turn the paper upside down so the robot points up: its left is now towards the right-hand side of the page. Or stand facing a wall that is "down", hold out your left arm and see where it points.
2. **Up**. A robot facing the left side of the page has the top of the page on its right.
:::
:::

::: exercise One turn instead of three {level=2}
Make this program shorter:

```text
turn left
turn left
turn left
forward 1
```

::: solution
Three left turns face the same way as one right turn:

```text
turn right
forward 1
```

Check by acting both out from the same starting position: you face the same wall before the `forward`.
:::
:::

::: exercise Fill in the table {level=2}
The robot is on A4, facing right, on a grid with columns A to E and rows 1 to 4. Fill in a table with the square and the facing after each instruction:

```text
turn left
forward 2
turn right
forward 1
```

::: solution
| step | square | facing |
|---|---|---|
| start | A4 | right |
| `turn left` | A4 | up |
| `forward 2` | A2 | up |
| `turn right` | A2 | right |
| `forward 1` | B2 | right |

It stops on **B2**, facing right.
:::
:::

::: exercise There and back {level=3}
The robot is on A4, facing right. Write a program that takes it to D4 and back to A4, so that at the end it is **facing right** again. Can you find two different programs?

::: solution
Way 1, with a half turn there and another back:

```text
forward 3
turn left
turn left
forward 3
turn left
turn left
```

After the first half turn it faces left and goes back to A4; the second half turn makes it face right again.

Way 2, with no turns at all:

```text
forward 3
back 3
```

Both end on A4, facing right. Way 2 has fewer button presses (6 instead of 10), but way 1 works on robots without a back button.
:::
:::

::: exercise Fewest turns {level=3 check="2"}
The robot is facing right. What is the smallest number of quarter turns that makes it face left? (Enter the number.)

::: solution
**2**. Facing left is the opposite way from facing right, so the robot needs a half turn, which is two quarter turns (either two lefts or two rights). One quarter turn is not enough: it only makes the robot face up or down.
:::
:::

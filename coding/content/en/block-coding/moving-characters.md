Stand up in the middle of the room. Take 2 steps to the right. Now 1 step forward, towards the window. Now 2 steps to the left. Where are you?

You just followed a little program with your body, and you can say exactly where it took you. On a screen, a character moves in the same way: so many squares to the right, so many squares up. In this lesson we learn the blocks that move a character, and how to plan a route on the screen by counting squares, just as we did on the floor-robot mat.

## The screen has squares {#sec-grid}

The place where characters move is called the **stage**. It is like the stage in a theatre: the characters stand on it and act out what we tell them.

::: definition Stage {#def-stage}
The **stage** is the part of the screen where the characters move and the story happens.
:::

You cannot always see it, but the stage is covered by a **grid** of squares, just like the floor-robot mat. In ScratchJr, a button with a grid on it shows the squares, with numbers along the edges: 20 squares across and 15 squares down. Each moving block moves the character a whole number of squares, so we can plan a move by counting.

## Four ways to move {#sec-four}

There are four moving blocks. Each has an arrow and a number.

| block | the character goes |
|---|---|
| `move right 2` | 2 squares to the right → |
| `move left 2` | 2 squares to the left ← |
| `move up 2` | 2 squares up, towards the top of the screen ↑ |
| `move down 2` | 2 squares down, towards the bottom ↓ |

Here is something new. The floor robot could only go forward and back, so it had to turn to face a new way before it moved. A screen character does not need to turn: `move up` takes it up the screen whichever way it is looking.

::: example Off to the apple {#ex-apple}
The cat is on the stage. An apple is 3 squares to the right of the cat and 2 squares up. Which blocks take the cat to the apple?

::: solution
We count across first, then up.

1. Across: the apple is **3 squares right**, so `move right 3`.
2. Up: the apple is **2 squares up**, so `move up 2`.

```text
when green flag tapped
move right 3
move up 2
```

Another order works too: `move up 2` and then `move right 3` reaches the same square by a different path. Try both with your finger.
:::
:::

::: example The robot needs to turn {#ex-robot}
Let us make the same trip, 3 squares right and 2 up, with a floor robot that starts facing right. How is its program different?

::: solution
The robot can only go forward, so it must turn to face up before it can go up.

```text
forward 3
turn left
forward 2
```

The cat needed 2 moving blocks. The robot needed 2 moves **and a turn**. Both end in the same place, but they give directions in different ways: the robot says "forward" (the way I am facing), and the cat says "right" or "up" (the way the screen goes).
:::
:::

## Going back the way you came {#sec-back}

::: theorem The opposite move undoes a move {#thm-undo}
`move left` undoes `move right`, and `move down` undoes `move up`, as long as the numbers are the same. To undo several moves, undo them in the opposite order: the last move first.
:::

::: proof
Moving right 4 squares and then left 4 squares is like walking 4 steps along the pavement and then 4 steps back: you are where you started. With two moves, the last one you made is the nearest to where you are now, so you undo that one first, and then the other.
:::

::: example There and back {#ex-back}
The cat goes to visit a friend with this script:

```text
move right 4
move up 1
```

Write the blocks that bring the cat back home.

::: solution
We undo the moves, last move first, each with the opposite direction.

1. The last move was `move up 1`, so first we do `move down 1`.
2. The move before was `move right 4`, so then we do `move left 4`.

```text
move down 1
move left 4
```

The cat walks back the same way it came.
:::
:::

There is also a quicker way home. Many apps have a **go home** block.

::: definition Go home {#def-home}
The **go home** block puts the character straight back on its **home** square: the place where it stood before the script began. In ScratchJr, home is where you last put the character with your finger.
:::

`go home` is very useful at the start of a script, so that the character begins in the same place every time you tap the green flag:

```text
when green flag tapped
go home
move right 3
```

## Going round things {#sec-round}

::: example A rock in the way {#ex-rock}
The cat wants a star 4 squares to its right. But a rock sits 2 squares to its right, in the same row. The cat cannot walk through the rock. Plan a route.

::: solution
We go up and over, like a car going round a box on the floor mat.

1. `move up 1`: the cat goes up into the empty row above the rock.
2. `move right 4`: it walks along the top, past the rock.
3. `move down 1`: it comes back down, onto the star.

```text
when green flag tapped
move up 1
move right 4
move down 1
```

Going down and under the rock works too: `move down 1`, `move right 4`, `move up 1`.
:::
:::

::: algorithm Planning a route on the stage {#alg-route}
1. Find the character and the place it should go.
2. Count the squares **across**. Is it to the right or to the left?
3. Count the squares **up or down**.
4. If something is in the way, plan a path round it.
5. Write one moving block for each straight part of the path.
6. Before you tap, follow the blocks with your finger. Do you end in the right place?
:::

The robot in this picture is like a floor robot: it has to turn to face the way it goes. Can you get it round the wall to the flag?

::: widget gridrobot
cols: 5
rows: 3
start: 1, 2, E
goal: 5, 2
walls: 3, 2
editor: true
caption: The grey square is a wall, like the rock in the example. Build a route to the flag with the buttons. The cat needed 3 blocks; how many does the robot need, now that it has to turn as well? If the robot bumps, press Undo and try again.
:::

::: quiz
The cat runs `move up 3`. Which block brings it straight back?
- [ ] `move up 3`
- [x] `move down 3`
- [ ] `move left 3`
::: solution
`move down 3`. Down is the opposite of up, and the number is the same, so the cat comes back to its square.
:::
:::

## Hops and turns {#sec-turns}

Two more blue blocks make a character move without leaving its square.

`hop` makes the character jump up and land again **on the same square**. Its number says how high: `hop 2` is a small jump, `hop 6` a big one.

`turn right` and `turn left` spin the character round **on the spot**, like the floor robot turning. `turn right` spins it the way the hands of a clock go; `turn left` spins it the other way.

::: definition Turn {#def-turn}
A **turn** spins a character round where it stands. It changes which way the character is facing, but not which square it is on.
:::

In ScratchJr the number on a turn block works like a clock face. A clock has 12 hours, and a whole turn is **12**. So a quarter turn is **3** (like a hand going from 12 to 3), a half turn is **6**, and a whole turn, all the way round, is **12**.

::: example How far round? {#ex-turns}
The cat starts standing up, the right way up. It runs:

```text
turn right 3
turn right 3
```

How far has it turned? What would `turn right 12` look like?

::: solution
3 + 3 = 6, which is a **half turn**: the cat is now upside down, standing on its head!

`turn right 12` is a whole turn. The cat spins all the way round and ends up **the right way up again**, as if it had not turned at all. It only looks different while it is spinning.
:::
:::

The turtle below turns a little and moves a little, 12 times. Each little turn is one twelfth of a whole turn, like `turn right 1`.

::: widget turtle
program: repeat 12 [forward 40; right 30]
size: 300
speed: 4
caption: Press Run and count the turns. After 12 small turns, which way is the turtle facing? It is back where it started, facing the same way: 12 small turns make one whole turn.
:::

::: warning Too far!
The stage has edges. If a character is near the right-hand edge and you tell it `move right 8`, it cannot go 8 squares, and it may end up squashed against the edge, half off the screen. Count the squares to the edge before you choose a big number. If a character gets lost, `go home` brings it back.
:::

::: intuition For the grown-up
The moving blocks give positions in **screen directions** (right, up), whereas the floor robot used **relative directions** (forward, turn left). Both ways are used in programming: screen positions become x and y coordinates in Scratch, and turning a heading becomes turtle graphics. Noticing that "the cat does not need to turn but the robot does" is a real insight; praise it. If your child confuses left and right, a sticker on the right hand or the right-hand side of the tablet helps.
:::

::: history
In **1972** a game called **Pong** came out. It showed a little square ball and two bats on a black screen, and the computer moved the ball a tiny bit at a time: a little to the right, a little up, a little to the right, a little up. It was one of the first video games: people played it on big game machines in arcades and, a few years later, at home on their televisions. Every moving character in a game today is still moved in tiny steps, many times every second.
:::

## Try it yourself

**Masking-tape stage.** Make a grid on the floor with masking tape (or use a chessboard with a toy). Put a teddy on one square and a "treasure" on another. Write the route as move cards: `move right 2`, `move up 3`. A grown-up follows the cards. Then put a cushion in the way and plan a route round it.

**Move the cat.** In a block app, turn the grid on. Put the cat on one square and a second character on another. Count the squares, snap the blocks, and tap the green flag to see if the cat lands exactly on its friend.

## Where this leads

In [[block-coding/repeat-blocks]] we make characters hop, dance and spin with far fewer blocks. In [[block-coding/many-characters]] we move two characters at once so they meet. At stage 2, the squares become numbers called x and y, in [[scratch-programming/the-scratch-stage]].

::: summary
- The **stage** is where characters move; it is covered by a grid of squares.
- `move right`, `move left`, `move up` and `move down` move a character that many squares. It does not need to turn first.
- To plan a route, count squares across, then up or down, and go round anything in the way.
- The opposite move undoes a move; undo several moves last move first.
- `go home` puts a character back on its home square.
- `hop` jumps on the spot. A **turn** spins the character on the spot; in ScratchJr 12 is a whole turn and 3 a quarter turn.
:::

## Exercises

::: exercise Which arrow? {level=1}
Which block takes the cat 2 squares towards the top of the screen?

::: solution
`move up 2`.
:::
:::

::: exercise Opposites {level=1}
What is the opposite of `move left 5`?

::: solution
`move right 5`. It goes the other way, the same number of squares.
:::
:::

::: exercise Half a turn {level=1 check="6"}
In ScratchJr a whole turn is 12. What number makes a half turn? (Enter the number.)

::: solution
**6**. Half of 12 is 6, like a clock hand going from 12 to 6.
:::
:::

::: exercise To the balloon {level=2}
A balloon is 5 squares to the left of the dog and 1 square up. Write a script, starting with the green flag, that takes the dog to the balloon.

::: solution
```text
when green flag tapped
move left 5
move up 1
```

`move up 1` then `move left 5` is also right.
:::
:::

::: exercise Where is the cat? {level=2}
The cat runs `move right 2`, `move up 3`, `move right 1`, `move down 3`. Where does it end, compared with where it began?

::: solution
Across: 2 + 1 = 3 squares right. Up and down: 3 up and then 3 down, which cancel out. So the cat ends **3 squares to the right** of where it began, in the same row.
:::
:::

::: exercise Away from the screen: back home {level=2}
A grown-up gives you a three-card route on the floor: `move right 3`, `move up 2`, `move left 1` (in steps). Walk it. Then make the three cards that bring you home, and walk them too.

::: solution
Undo the moves, last move first, each the opposite way:

```text
move right 1
move down 2
move left 3
```

You should end up on the exact spot where you began.
:::
:::

::: exercise Round the pond {level=3}
A duck wants to reach its nest, 6 squares to its right in the same row. A pond fills the 3 squares in the middle of the way (2, 3 and 4 squares to the right of the duck), and the row above them too. The row below the pond is dry. Plan a route.

::: solution
Go **under** the pond, because the row above is wet too.

```text
when green flag tapped
move down 1
move right 6
move up 1
```

The duck walks along the dry row below the pond and comes up onto its nest.
:::
:::

::: exercise Turn, turn, turn {level=3 check="4"}
The cat keeps running `turn right 3`. How many of these blocks does it take to turn the cat all the way round, so it is the right way up again? (Enter the number.)

::: solution
**4**. Each block is a quarter turn (3), and 3 + 3 + 3 + 3 = 12, a whole turn. It is the same as the floor robot: four quarter turns bring it back to facing the way it started.
:::
:::

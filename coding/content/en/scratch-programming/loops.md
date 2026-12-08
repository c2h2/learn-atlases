Here is a dance, written as instructions: step, clap, step, clap, step, clap, step, clap, step, clap, step, clap, step, clap, step, clap. That is a lot of writing to say something short. A dance teacher would say: "Step and clap, eight times." Much quicker, and much harder to get wrong.

In the last chapter we wrote a script for a walking cat that had the same two blocks six times over. Scripts like that are long, hard to read and easy to break: change one copy and forget another, and the cat limps. Programmers solve this with **loops**. A loop runs a group of blocks again and again. In this chapter we meet Scratch's three loop blocks, `repeat`, `forever` and `repeat until`, and learn when to use each.

## The repeat block {#sec-repeat}

::: definition Loop {#def-loop}
A **loop** is a block that runs the blocks inside it again and again. Each time the blocks inside run is called one **time round** the loop (programmers also say one **iteration**).
:::

The loop blocks are in the orange **Control** group. They are shaped like a letter C, with a mouth that holds other blocks. `repeat 10` runs the blocks in its mouth 10 times, then the script carries on with whatever is snapped underneath.

::: example A square, the short way {#ex-square}
In [[scratch-programming/the-scratch-stage]] we moved a sprite round a square with eight blocks: `move 200 steps` and `turn ↺ 90 degrees`, four times over. Write it with a loop.

::: solution
The two blocks that repeat go inside `repeat 4`:

```text
when green flag clicked
go to x: -100 y: -100
point in direction 90
repeat 4
  move 200 steps
  turn ↺ 90 degrees
```

The script has gone from eleven blocks to six, and it does exactly the same thing. Changing the size of the square now means changing one number, not four. The first three blocks are outside the loop, because we need them only once, at the start.
:::
:::

::: theorem What repeat does {#thm-repeat}
`repeat n` runs the blocks inside it **n** times, from top to bottom each time, and then lets the next block under it run. Blocks inside the loop run n times; blocks above and below it run once.
:::

To see the square being drawn, add the **Pen** extension (the blue button at the bottom left of the block palette) and put `pen down` before the loop. The sprite then leaves a line wherever it goes. The figure below shows the same idea with a turtle.

::: widget turtle
program: repeat n [forward 80; right 360/n]
sliders: n=4:3:12:1
heading: 0
grid: false
speed: 4
caption: The turtle repeats "move 80 steps, turn right" n times, turning 360 ÷ n degrees each time. Press play for a square (n = 4), then move the slider to 3, 5, 6 and 12. Why does the turtle always end up back where it started, facing the same way?
:::

The turtle always comes home because, all together, the turns add up to one whole turn: 360 degrees. With 4 sides, each turn is 360 ÷ 4 = 90 degrees; with 6 sides, 360 ÷ 6 = 60 degrees. This is a handy rule for drawing shapes with equal sides.

::: example A walking cat {#ex-walk}
The cat starts at (−200, 0) facing right. What does this script do, and where does the cat end up?

```text
when green flag clicked
go to x: -200 y: 0
repeat 10
  move 10 steps
  next costume
  wait 0.1 seconds
```

::: solution
Each time round the loop, the cat moves 10 steps right, swaps costume and waits a tenth of a second. Ten times round: it moves 10 × 10 = 100 steps in total, so it ends at **(−100, 0)**. The costume changes 10 times, so the legs swap back and forth and it looks as if it is walking. The ten waits of 0.1 seconds make the walk last about 1 second.

To walk further, make the number on `repeat` bigger: `repeat 30` gives 300 steps and ends at (100, 0). To walk faster, move more steps each time or wait less.
:::
:::

::: warning Without a wait, a loop can be too fast to see
`repeat 10` with only `next costume` inside changes the costume ten times in about a third of a second, and you hardly see anything. Scratch redraws the stage about 30 times a second, and each time round a loop usually takes one of those redraws. When a loop is for an animation, put a `wait` block inside it, or the action is over before your eyes can follow it.
:::

::: quiz
How many times does the cat say "Meow" when this script runs?

```text
when green flag clicked
say Meow for 1 seconds
repeat 3
  say Hello for 1 seconds
  say Meow for 1 seconds
say Bye for 1 seconds
```

- [ ] 3
- [x] 4
- [ ] 6
- [ ] 7
::: solution
The `say Meow` inside the loop runs 3 times. The one above the loop runs once more. 3 + 1 = 4. Look carefully at the indentation: only the indented blocks belong to the loop. "Bye" is said once, at the end.
:::
:::

## The forever block {#sec-forever}

Sometimes we do not know how long something should go on. Background music should play for the whole game. A fish should swim back and forth for as long as the project runs. For this, Scratch has `forever`.

::: definition Forever {#def-forever}
`forever` runs the blocks inside it again and again **without stopping**, until the red stop sign is clicked or a `stop all` block runs. It has no bump at the bottom, because no block after it could ever run.
:::

::: example A fish that swims back and forth {#ex-fish}
What does this fish do?

```text
when green flag clicked
go to x: 0 y: 0
point in direction 90
forever
  move 5 steps
  if on edge, bounce
```

::: solution
The fish starts in the middle, facing right. Every time round the loop, it moves 5 steps. When it reaches the edge of the stage, `if on edge, bounce` turns it round to face the other way, so the next moves take it back across. It swims from side to side forever.

You may notice the fish turns upside down when it bounces. Adding `set rotation style left-right` (in the Motion group) before the loop makes it flip to face left instead of spinning round.
:::
:::

Each sprite can have its own `forever` loops, and they all run at the same time. One sprite can have a `forever` loop for moving and another `forever` loop for changing costume, both started by the green flag.

::: example Music that never stops {#ex-music}
Write a stage script that plays a sound called **Dance Loop** over and over for the whole time the project runs.

::: solution
```text
when green flag clicked
forever
  play sound Dance Loop until done
```

`play sound … until done` waits until the sound has finished before the loop goes round again, so the sound plays end to end. If you used `start sound Dance Loop` instead, the loop would start the sound again from the beginning many times a second, before it ever got going, which sounds like a horrible stutter. Here the choice of block really matters.
:::
:::

## The repeat until block {#sec-repeat-until}

The third loop is the cleverest. `repeat until` keeps repeating until something becomes true.

::: definition Repeat until {#def-repeat-until}
`repeat until <condition>` checks its condition. If the condition is **false**, it runs the blocks inside and then checks again. As soon as the condition is **true**, it stops and the script carries on with the block underneath. The condition is a pointed block, such as `<touching edge?>` or `<(x position) > 100>`.
:::

::: example Walk until you reach the edge {#ex-until-edge}
What does this script do?

```text
when green flag clicked
go to x: -200 y: 0
point in direction 90
repeat until <touching edge?>
  move 10 steps
say Made it! for 2 seconds
```

::: solution
The cat starts on the left, facing right. Before each move, the loop asks "Am I touching the edge?" The answer is no, so the cat moves 10 steps and the loop asks again. When the cat's nose finally touches the right-hand edge of the stage, the answer is yes, the loop stops, and the cat says "Made it!".

We did not need to know how many steps it would take: the loop worked it out. If you drag the cat to a different place or make it bigger, it still stops at the edge.
:::
:::

::: theorem The condition is checked before each time round {#thm-until}
`repeat until` checks its condition **before** every time round, including the very first. So:

- if the condition is already true at the start, the blocks inside run **zero** times;
- after the condition becomes true, the loop finishes its current time round and stops at the next check.
:::

::: example Overshooting {#ex-overshoot}
A sprite is at x = 0. How many times does the loop run, and where is the sprite at the end?

```text
set x to 0
repeat until <(x position) > 100>
  change x by 30
```

::: solution
We check the condition before every time round.

| check | x | is x > 100? | what happens |
|---|---|---|---|
| 1 | 0 | no | change x by 30 |
| 2 | 30 | no | change x by 30 |
| 3 | 60 | no | change x by 30 |
| 4 | 90 | no | change x by 30 |
| 5 | 120 | **yes** | stop |

The loop runs **4** times and the sprite ends at x = **120**, not 100. It went past 100 because it moves in jumps of 30: 90 was not enough, and the next jump took it to 120. When a loop moves in big jumps, it may stop a little past the point you had in mind.
:::
:::

In a flowchart, a loop is an arrow that goes back up. Step through the overshooting loop below and watch x.

::: widget flowchart
nodes: s,start,Start; d,decision,x > 100?; a,process,x = x + 30; e,stop,Stop
edges: s>d; d>a,No; a>d; d>e,Yes
vars: x = 0
caption: This is the repeat until loop from the example as a flowchart. Step through it. Each time the diamond asks "x > 100?" and the answer is No, the arrow goes to "x = x + 30" and back up. Count how many times you pass the diamond (five), and how many times x changes (four). Then change your mind about the start: what would happen if x began at 150?
:::

::: warning A loop that never ends
`repeat until <(x position) = 100>` with `change x by 30` inside, starting from x = 0, never stops: x goes 0, 30, 60, 90, 120, … and is never exactly 100. The sprite gets stuck against the edge of the stage and the script keeps running until you press the stop sign. When you use `=` in a `repeat until`, check that the value really can land on that number. Using `>` or `<` is usually safer.
:::

## Choosing a loop {#sec-choosing}

The three loops do different jobs. Here is a way to pick.

::: algorithm Which loop? {#alg-which-loop}
1. Do you know **how many times** something should happen (4 sides, 10 steps, 3 jumps)? Use `repeat`.
2. Should it keep happening **until something happens** (until touching the edge, until the score reaches 10, until the timer runs out)? Use `repeat until`.
3. Should it go on **for as long as the project runs** (music, a moving background, checking the keys in a game)? Use `forever`.
4. Put **only the blocks that repeat** inside the loop. Blocks that set things up go above it; blocks for afterwards go below it (not possible with `forever`).
:::

::: example Choosing for a story {#ex-choose}
Which loop fits each job?

1. A bird flaps its wings for the whole project.
2. A ball falls until it touches the ground (a green line).
3. A frog jumps exactly 3 times.

::: solution
1. `forever`, with `next costume` and a short `wait` inside: there is no moment when the flapping should stop.
2. `repeat until <touching color green?>` with `change y by -5` inside: we do not know how many steps the fall takes, but we know when it should stop.
3. `repeat 3`, with the blocks for one jump inside (for example `change y by 50`, `wait 0.2 seconds`, `change y by -50`, `wait 0.2 seconds`).
:::
:::

::: quiz
A ghost sprite should fade away slowly until it is completely invisible, and then `hide`. The block `change ghost effect by 10` makes it a little more see-through each time; a ghost effect of 100 is invisible. Which loop fits?
- [ ] `forever`, with `change ghost effect by 10` inside
- [x] `repeat 10`, with `change ghost effect by 10` inside
- [ ] `repeat 100`, with `change ghost effect by 10` inside
- [ ] no loop is needed
::: solution
Ten changes of 10 take the ghost effect from 0 to 100: fully invisible. Then the loop stops and `hide` can run underneath it. `forever` never stops, so nothing could come after it. `repeat 100` would also end invisible, but it would spend most of its time making an invisible ghost "more invisible" (Scratch stops at 100), so the `hide` would come long after the fading had finished.
:::
:::

## Loops inside loops {#sec-nested}

A loop can go inside another loop. Then the inner loop runs completely, every time the outer loop goes round once.

::: example A row of squares {#ex-nested}
How many squares does this script draw (with the pen down), and how many times does `move 40 steps` run altogether?

```text
when green flag clicked
go to x: -200 y: 0
point in direction 90
pen down
repeat 3
  repeat 4
    move 40 steps
    turn ↺ 90 degrees
  move 80 steps
```

::: solution
The inner `repeat 4` draws one square with sides of 40 and brings the sprite back to the corner where the square started, facing right again. Then `move 80 steps` (which is inside the outer loop but not the inner one — look at its indentation) moves it along the row, drawing a line to where the next square starts. The outer `repeat 3` does all of this three times, so the script draws **3 squares**, joined by short lines.

`move 40 steps` is inside both loops, so it runs 4 times for each of the 3 times round the outer loop: 3 × 4 = **12** times.
:::
:::

::: history
The idea of a loop is older than electronic computers. In 1804 the French weaver Joseph Marie Jacquard built a loom controlled by a chain of punched cards; a pattern that repeats in the cloth could be woven by going round the same cards again. In 1843 Ada Lovelace wrote her famous notes on Charles Babbage's planned Analytical Engine. She explained how a group of operations could be carried out again and again — she called this a **cycle** — so that a long calculation could be described in only a few instructions. Every loop you build in Scratch is that same idea.
:::

## Try it yourself

**A flower garden.** Add the Pen extension. Make a sprite draw a flower: a `repeat 12` loop that draws a small square and then turns ↻ 30 degrees, so that 12 squares make the petals. Then put that inside another loop that moves the sprite along with the pen up and draws a row of flowers. Try changing the numbers: how many petals do you get with `repeat 8` and `turn ↻ 45 degrees`? What happens if the turns do not add up to 360?

Add one more sprite, a bee, with a `forever` loop that makes it buzz around: `move 4 steps`, `turn ↻ pick random -10 to 10 degrees` (`pick random` is in the green Operators group) and `if on edge, bounce`.

## Where this leads

Loops will be in almost every script from now on. In [[scratch-programming/if-then-else]] we put decisions inside loops, so that a sprite can check something every moment; [[scratch-programming/sensing-and-input]] uses a `forever` loop to read the keys smoothly; and in [[animations-and-games/the-game-loop]] the `forever` loop becomes the heart of a game. In Python, `repeat n` becomes a `for` loop ([[python-1/for-loops-and-range]]), and `repeat until` and `forever` become `while` loops ([[python-1/while-loops]]). Drawing shapes with loops is the main idea of [[turtle-graphics]].

::: summary
- A **loop** runs the blocks inside it again and again. It makes scripts shorter, and easier to change.
- `repeat n` runs its blocks exactly **n** times, then the script carries on below it.
- `forever` never stops by itself; nothing can be snapped under it.
- `repeat until <condition>` checks the condition **before** each time round and stops as soon as it is true. If it is true at the start, the inside runs zero times. Moving in big jumps can make it go past the point you meant.
- Only the indented blocks are inside the loop. Blocks above it set things up; blocks below it run afterwards.
- Loops are fast: put a `wait` inside an animation loop. A loop inside a loop runs completely each time the outer loop goes round.
- To draw a shape with n equal sides, repeat n times: move, then turn 360 ÷ n degrees.
:::

## Exercises

::: exercise Count the steps {level=1 check="60"}
How many steps does the sprite move altogether?

```text
repeat 6
  move 10 steps
```

(Enter the number of steps.)

::: solution
`move 10 steps` runs 6 times: 6 × 10 = **60** steps.
:::
:::

::: exercise Make it shorter {level=1}
Rewrite this script using a loop.

```text
when green flag clicked
next costume
wait 0.5 seconds
next costume
wait 0.5 seconds
next costume
wait 0.5 seconds
next costume
wait 0.5 seconds
```

::: solution
The pair `next costume`, `wait 0.5 seconds` appears 4 times:

```text
when green flag clicked
repeat 4
  next costume
  wait 0.5 seconds
```
:::
:::

::: exercise Which loop? {level=1}
Which loop block fits each job best: `repeat`, `forever` or `repeat until`?

1. A clock's hand ticks round for the whole project.
2. A rocket flies up until it touches the top edge.
3. A drum is hit 8 times.

::: solution
1. `forever` — it never needs to stop.
2. `repeat until <touching edge?>` — it stops when something happens.
3. `repeat 8` — we know how many times.
:::
:::

::: exercise A triangle {level=2 check="120"}
Fill in the number of degrees so that the sprite draws a triangle with three equal sides and ends where it started.

```text
pen down
repeat 3
  move 100 steps
  turn ↻ ? degrees
```

(Enter the number of degrees.)

::: solution
The three turns must add up to one whole turn, 360 degrees. 360 ÷ 3 = **120**. (Many people guess 60, because the corners of the triangle are 60 degrees; but the sprite turns through the outside of each corner, which is 180 − 60 = 120 degrees. Try 60 and see what you get: half of a hexagon.)
:::
:::

::: exercise Where does it stop? {level=2 check="120"}
The sprite starts at x = 0. What is its x position when this loop stops? (Enter x.)

```text
set x to 0
repeat until <(x position) > 100>
  change x by 30
```

::: solution
x goes 0, 30, 60, 90 (still not more than 100), 120 (more than 100, so stop). The answer is **120**. The loop ran 4 times.
:::
:::

::: exercise Zero times {level=2}
The same loop as in the last exercise is used, but the first block is `set x to 150` instead of `set x to 0`. How many times does `change x by 30` run? Where does the sprite end up?

::: solution
The condition is checked before the first time round. x is 150, and 150 > 100 is already true, so the loop stops straight away. `change x by 30` runs **0** times and the sprite stays at x = 150.
:::
:::

::: exercise Squares in a row {level=3 check="12"}
In the script of [[#ex-nested]], how many times does `turn ↺ 90 degrees` run? (Enter the number.)

::: solution
It is inside the inner loop, which runs 4 times, and the inner loop runs once for each of the 3 times round the outer loop: 4 × 3 = **12**.
:::
:::

::: exercise The loop that never ends {level=3}
Leo wants his sprite to stop at x = 100. He writes:

```text
when green flag clicked
set x to 0
repeat until <(x position) = 100>
  change x by 15
say Stopped! for 2 seconds
```

The sprite runs to the edge of the stage and never says "Stopped!". Explain why, and give two different ways to fix it.

::: solution
x goes 0, 15, 30, 45, 60, 75, 90, 105, … It jumps from 90 to 105 and is never exactly 100, so the condition `x position = 100` is never true and the loop never stops. (The sprite stops moving at the edge only because Scratch will not let it leave the stage; the loop is still running.)

Fixes:

1. Change the condition to `<(x position) > 99>`, so that any x of 100 or more stops the loop. The sprite stops at x = 105.
2. Change the step so that it lands on 100 exactly, for example `change x by 10` or `change x by 20` (100 ÷ 20 = 5 jumps). Or use `repeat` with a count instead: `repeat 10` with `change x by 10` inside.
:::
:::

Let us make the frog hop five times. We could snap five blocks together:

```text
when green flag tapped
hop
hop
hop
hop
hop
```

That works, but it is a long row, and it would be even longer for twenty hops. When we wrote robot programs, we had a shortcut for this: **repeat**. "Hop, 5 times." Block apps have the same shortcut, as a block. In this lesson we use repeat blocks to make characters hop, dance, climb and spin, with far fewer blocks.

## The repeat block {#sec-repeat}

::: definition Repeat block {#def-repeat}
A **repeat block** wraps round other blocks, like arms giving them a hug. It runs the blocks inside it again and again. Its number says how many times.
:::

Here is the frog's script with a repeat block:

```text
when green flag tapped
repeat 5
  hop
```

The `hop` is moved in a little, under `repeat 5`. That shows it is **inside** the repeat. In ScratchJr the repeat block is orange, and it stretches round the blocks inside it, so you can see which blocks it is hugging.

::: definition Loop {#def-loop}
A **loop** is a part of a program that happens again and again. A repeat block makes a loop.
:::

::: theorem A repeat is a shortcut {#thm-shortcut}
`repeat 3` with some blocks inside does exactly the same as writing those blocks out 3 times, one copy after another.
:::

::: proof
The repeat block runs the blocks inside it, from the first to the last. Then it goes back to the first block inside and runs them all again. It does this as many times as its number says, and then the script carries on with the next block after the repeat. So the character does the same blocks, in the same order, as if we had written them out again and again.
:::

::: example A little dance {#ex-dance}
What does the cat do with this script? Where does it end?

```text
when green flag tapped
repeat 3
  move right 1
  move left 1
```

::: solution
We write it out in full, which is what [[#thm-shortcut]] says we may do:

```text
move right 1
move left 1
move right 1
move left 1
move right 1
move left 1
```

The cat steps right and back, right and back, right and back: a little dance of **6 moves**. Each right is undone by a left, so it ends **exactly where it started**.
:::
:::

::: quiz
How many times does the frog hop with this script: `repeat 6`, with `hop` inside?
- [ ] 1
- [ ] 5
- [x] 6
::: solution
The number on the repeat says how many times the blocks inside run. So the frog hops **6** times.
:::
:::

## Finding the repeat {#sec-find}

To use a repeat block, look for blocks that come **again and again, in the same order**. That pattern goes inside the repeat. Count how many times it comes: that is the number.

::: example Hop along {#ex-hopalong}
Write this script with a repeat block:

```text
when green flag tapped
move right 1
hop
move right 1
hop
move right 1
hop
```

::: solution
The pattern is "`move right 1`, `hop`", and it comes **3** times. So:

```text
when green flag tapped
repeat 3
  move right 1
  hop
```

The script went from 7 blocks down to 4, and it is easier to read: "three times, step and hop".
:::
:::

::: example Climbing the stairs {#ex-stairs}
A bunny wants to climb a staircase with 4 steps. Each step is 1 square across and 1 square up. Write a script.

::: solution
One step is `move right 1` then `move up 1`. We need 4 of them:

```text
when green flag tapped
repeat 4
  move right 1
  move up 1
```

The bunny ends 4 squares to the right and 4 squares up, at the top of the stairs. To climb a staircase of 10 steps, change one number: `repeat 10`.
:::
:::

The robot below climbs stairs too. Like a floor robot, it has to turn to go up, so each step is `forward`, `turn left`, `forward`, `turn right`.

::: widget gridrobot
cols: 5
rows: 5
start: 1, 5, E
goal: 5, 1
program: repeat 4 [forward; left; forward; right]
caption: Press Step again and again and watch the program on the right. The robot does the four commands inside the repeat, then goes back and does them again. How many times does it go round before it reaches the flag?
:::

## Inside or outside? {#sec-inside}

The trickiest part of a repeat is choosing which blocks go **inside**. Only the blocks inside are repeated. The blocks after the repeat run just once, when the repeat has finished.

::: example Hops at the end {#ex-outside}
What is different about these two scripts?

```text
repeat 3
  move right 2
  hop
```

```text
repeat 3
  move right 2
hop
```

::: solution
In the first script, `hop` is **inside** the repeat. The cat walks 2 squares and hops, three times: **3 hops** along the way.

In the second script, `hop` is **outside**, after the repeat. The cat walks 2 squares three times (6 squares in all), and then hops **once**, at the end.

Both cats end up 6 squares to the right. What they do on the way is different.
:::
:::

::: warning The block that should have been inside
A very common mistake is to drop a block just after the repeat when it should be inside it, or the other way round. Then something happens once that should happen every time, or every time when it should happen once. To check, read the script aloud with the word "each": "Each time: move right 2, hop." Then say what happens after the repeat has finished.
:::

## Spinning, and going on for ever {#sec-forever}

A repeat with a turn inside makes a character spin. In ScratchJr a whole turn is 12, so a quarter turn is 3, and four quarter turns make a whole turn:

```text
when tapped
repeat 4
  turn right 3
```

The character spins round once and ends up the right way up again.

Some things should go on and on: a fish that swims back and forth all day, or a sun that keeps spinning. For those, many apps have a block that makes the whole script start again every time it reaches the end.

::: definition Repeat forever {#def-forever}
A **repeat forever** block makes a script go on again and again, without stopping, until somebody stops the project. In ScratchJr it is a red block that goes at the **end** of the script.
:::

```text
when green flag tapped
move right 4
move left 4
repeat forever
```

This fish swims 4 squares right and 4 squares back, and then the script starts again, and again, and again.

The turtle below draws a staircase with a repeat. Slide `n` to change the number on the repeat block.

::: widget turtle
program: repeat n [forward 30; left 90; forward 30; right 90]
sliders: n=4:1:8:1
heading: 0
size: 340
grid: true
caption: Each time round the repeat, the turtle draws one stair. Move the slider and count the stairs. Did you have to change the commands inside the repeat to get more stairs, or just the number?
:::

::: intuition For the grown-up
Repetition is one of the three building blocks of all algorithms (with sequence and choice). The repeat block's real lesson is noticing patterns: "what is the part that repeats, and how many times?" Children often get the number right and the contents wrong. Asking them to "say it in full" (unroll the loop aloud) is the best check, and it is also what a programmer does when tracing a loop. "Forever" loops are fine and normal in animations; the stop button always ends them.
:::

::: history
In **1834** an English mathematician called **William Horner** described a spinning drum with slits in its side and a strip of pictures inside: a horse running, or a person jumping. When you spin the drum and look through the slits, the pictures move! The strip goes round and round, so the horse runs again and again for as long as the drum spins. Toys like this, now called zoetropes, made one of the first "repeat forever" animations.
:::

## Try it yourself

**Repeat dance.** Make cards for a dance: `clap`, `stamp`, `spin`. Put two of them inside a big paper "repeat" card with a number on it, such as `repeat 4`. A grown-up does the dance. Then swap who is the dancer. Can you make a dance where one move happens at the end, outside the repeat?

**Hop across the stage.** In a block app, make a character hop all the way across the stage using a repeat block with `move right 1` and `hop` inside. How many times must it repeat to reach the other side?

## Where this leads

In [[block-coding/sounds-and-speech]] we add sounds, and repeat blocks make tunes and drum beats. In Scratch the repeat block has friends such as `forever` and `repeat until`: see [[scratch-programming/loops]]. Turtles draw squares, stars and spirals with repeat in [[turtle-graphics]].

::: summary
- A **repeat block** runs the blocks inside it again and again; its number says how many times.
- A **loop** is a part of a program that happens again and again.
- Repeating blocks 3 times is the same as writing them out 3 times.
- To use repeat, find blocks that come again and again in the same order, and count them.
- Only the blocks inside are repeated; blocks after the repeat run once.
- **Repeat forever** makes a script go on until the project is stopped.
:::

## Exercises

::: exercise How many hops? {level=1 check="8"}
The script is `repeat 8`, with `hop` inside. How many times does the character hop? (Enter the number.)

::: solution
**8** times: the number on the repeat block.
:::
:::

::: exercise Shorter, please {level=1}
Write `move up 1`, `move up 1`, `move up 1` with a repeat block.

::: solution
```text
repeat 3
  move up 1
```

(One block, `move up 3`, does the same job too. Both are right.)
:::
:::

::: exercise Inside the hug {level=1}
In this script, which block is inside the repeat?

```text
repeat 2
  turn right 3
say "Done"
```

::: solution
`turn right 3` is inside: it is moved in under `repeat 2`. `say "Done"` is outside, so it happens once, at the end.
:::
:::

::: exercise Count them all {level=2 check="7"}
How many hops does this script make? (Enter the number.)

```text
repeat 3
  hop
  hop
hop
```

::: solution
Inside the repeat are 2 hops, and they run 3 times: 2 + 2 + 2 = 6 hops. Then there is 1 more hop after the repeat. In all, 6 + 1 = **7** hops.
:::
:::

::: exercise Two steps forward, one step back {level=2 check="5"}
The cat runs this script. How many squares to the right of where it began does it end? (Enter the number.)

```text
repeat 5
  move right 2
  move left 1
```

::: solution
Each time round, the cat goes 2 right and 1 back, so it gains 1 square. After 5 times it is **5** squares to the right.
:::
:::

::: exercise Away from the screen: say it in full {level=2}
A grown-up reads out this "script": `repeat 2` with `clap`, `jump` inside, and then `sit down` after it. Do it. Then say the whole thing in full, without the word repeat.

::: solution
In full: clap, jump, clap, jump, sit down. You should clap twice and jump twice, but sit down only once, at the end, because `sit down` is outside the repeat.
:::
:::

::: exercise The flat staircase {level=3}
Tom wants his bunny to climb 4 stairs. He writes:

```text
when green flag tapped
repeat 4
  move right 1
move up 1
```

What does the bunny do? Fix the script.

::: solution
Only `move right 1` is inside the repeat. The bunny walks 4 squares right along the bottom and then goes up 1 square at the end: one big step, not a staircase.

`move up 1` must be **inside** the repeat too:

```text
when green flag tapped
repeat 4
  move right 1
  move up 1
```

Now each time round the bunny goes 1 right and 1 up, and it climbs 4 stairs.
:::
:::

::: exercise A slow spin {level=3 check="12"}
In ScratchJr, `turn right 1` turns a character one twelfth of the way round. What number should go on the repeat so that this script turns the character exactly one whole turn? (Enter the number.)

```text
repeat ?
  turn right 1
```

::: solution
A whole turn is 12, and each block turns 1, so we need **12** times round the repeat. The character makes a slow, smooth spin in 12 small turns, just like the turtle in [[block-coding/moving-characters]].
:::
:::

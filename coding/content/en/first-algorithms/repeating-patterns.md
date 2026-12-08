Let's play a game. Do what I say:

*Clap. Clap. Clap. Clap. Clap. Clap. Clap. Clap. Clap. Clap.*

Phew! That was a lot of words for something very simple. Here is a quicker way to say the same thing: **clap 10 times**.

Both say exactly the same job, but the second way is much shorter, and much easier to get right. Did you count the claps in the first one? It is easy to lose count! In this lesson we look for steps that happen again and again, and learn a short way to write them.

## Steps that repeat {#sec-repeat}

::: definition Repeat {#def-repeat}
To **repeat** something means to do it again. When the same steps happen again and again, we can write them once and say how many times to do them: "**repeat 3 times**: clap".
:::

Repeats are everywhere once you look for them. You go up the stairs with "step up" again and again. A song has a chorus that comes back again and again. When you brush your teeth, you move the brush backwards and forwards, again and again.

::: definition Loop {#def-loop}
A part of an algorithm that repeats is called a **loop**. The algorithm goes round and round the same steps, like going round a loop of string, until it has done them enough times.
:::

::: example Jumping {#ex-jump}
Write this in a shorter way: *jump, jump, jump, jump*.

::: solution
The step "jump" happens 4 times, so:

```text
repeat 4 times:
  jump
```

The step inside the repeat is moved in a little from the left. That shows it belongs to the repeat.
:::
:::

## Repeating a group of steps {#sec-group}

Sometimes it is not just one step that repeats, but a few steps together, like this dance:

*step, clap, step, clap, step, clap*

The part that comes again is "step, clap". It happens 3 times.

::: example A dance {#ex-dance}
Write the dance *step, clap, step, clap, step, clap* with a repeat.

::: solution
We find the part that repeats, "step, clap", and count how many times it comes: 3 times.

```text
repeat 3 times:
  step
  clap
```

Both steps are moved in, so both belong to the repeat. We do "step, clap", then "step, clap" again, then "step, clap" one last time. Stand up and try it!
:::
:::

::: algorithm Finding a repeat {#alg-find}
1. Say the steps out loud and listen for a part that comes back.
2. Find the smallest part that, said again and again, makes all the steps.
3. Count how many times that part comes.
4. Write "repeat", the number of times, and then the part, moved in.
5. Check: say the repeat in full. Is it the same as the long list?
:::

::: theorem A repeat means the same as the long list {#thm-same}
"Repeat 3 times: step, clap" means exactly the same as "step, clap, step, clap, step, clap". The person or robot following it does the same things in the same order.
:::

::: proof
To follow "repeat 3 times", we do the steps inside once, then a second time, then a third time. That is "step, clap" three times over, one after another, which is the long list.
:::

::: quiz
What does this mean?

```text
repeat 2 times:
  nod
  wave
```

- [ ] nod, nod, wave, wave
- [x] nod, wave, nod, wave
- [ ] nod, wave
::: solution
We do the whole group inside the repeat, "nod, wave", and then we do the whole group again: nod, wave, nod, wave.
:::
:::

::: warning What goes inside the repeat?
These two are **not** the same:

First:

```text
repeat 3 times:
  step
  clap
```

Second:

```text
step
repeat 3 times:
  clap
```

The first means step, clap, step, clap, step, clap. The second means step, clap, clap, clap: only the clap is inside the repeat. Look carefully at which steps are moved in, and always check by saying the repeat in full.
:::

## Patterns {#sec-patterns}

A **pattern** is something that repeats, like the stripes on a jumper or the beads on a necklace. Patterns are made with a repeat.

::: example A bead necklace {#ex-beads}
A necklace has beads: red, blue, red, blue, red, blue, red, blue. Write it with a repeat. Which bead comes next if we make the necklace longer?

::: solution
The part that repeats is "red, blue", and it comes 4 times:

```text
repeat 4 times:
  red bead
  blue bead
```

The last bead is blue, so the next bead is **red**, the start of the repeating part again.
:::
:::

::: widget pixels
width: 8
height: 2
palette: white; red; blue; yellow
image: 12121212; 13313313
view: none
caption: The top row is the necklace from the example, red and blue. The bottom row has a different pattern: what is its repeating part? Choose a colour, then click a square to paint it. Make a pattern of your own.
:::

The bottom row starts with red, then two yellow beads, then red again. Its repeating part is "red, yellow, yellow". It does not fit in exactly: the row ends part of the way through the third repeat.

## Robots repeat too {#sec-robot}

Here is a robot climbing stairs. It must collect a star on every step and stop on the flag at the top.

::: example The staircase {#ex-stairs}
Without a repeat, the robot's program is:

```text
forward 1
turn left
forward 1
turn right
forward 1
turn left
forward 1
turn right
forward 1
turn left
forward 1
turn right
```

Write it with a repeat.

::: solution
We look for the part that comes again. It is the four steps "forward 1, turn left, forward 1, turn right", which take the robot up one stair. The program has 12 steps, which is 3 groups of 4:

```text
repeat 3 times:
  forward 1
  turn left
  forward 1
  turn right
```

That is 5 lines instead of 12. In the robot picture the same program is written `repeat 3 [forward; left; forward; right]`: the steps inside the square brackets are the ones that repeat.
:::
:::

::: widget gridrobot
cols: 4
rows: 4
start: 1, 4, E
goal: 4, 1
items: 2,3; 3,2; 4,1
program: repeat 3 [forward; left; forward; right]
caption: Press the step button again and again. Watch the program: the robot goes round the same four steps three times. How many stars does it collect?
:::

A robot that goes all the way round a square does the same thing on every side: go along, then turn. So that is a repeat too!

::: widget gridrobot
cols: 3
rows: 3
start: 1, 3, N
items: 1,1; 3,1; 3,3
editor: true
caption: Make the robot visit all three stars and come back to where it started. You need to press the buttons for forward 2, then turn right, four times over. Can you see the repeat?
:::

::: intuition For the grown-up
Repetition is the second building block of algorithms, after sequence. Children meet it as a shortcut ("clap 10 times"), and it is one: a repeat makes programs shorter, easier to check and easier to change (to clap 20 times, change one number). In [[block-coding]] and Scratch it becomes the `repeat` block, and in Python the `for` loop. The hardest part at this age is seeing which steps belong inside the repeat, so ask your child to "say it in full" often.
:::

::: history
In **1804**, a French weaver called **Joseph Marie Jacquard** showed a new loom, a machine for weaving cloth. It was controlled by a long chain of cards with holes punched in them, one card for each row of the cloth. To weave a pattern again and again, the weavers used the cards again and again. Later, people building the first computers remembered Jacquard's cards when they thought about how to give machines instructions.
:::

## Try it yourself

**Clapping patterns.** Make up a clapping pattern with claps, pats on your knees and stamps, like "clap, clap, pat, clap, clap, pat". Teach it to your grown-up by saying it with a repeat: "Repeat 3 times: clap, clap, pat." Did they do it right?

**Bead or pasta necklace.** Thread beads or dried pasta on a string in a repeating pattern. Write your pattern as "repeat ___ times: …". Ask your grown-up to make the same necklace from your words alone.

## Where this leads

In [[first-algorithms/breaking-it-down]] we split big jobs into smaller ones. You will use repeat with a floor robot in [[floor-robots/shortcuts-with-repeat]], and to draw shapes in [[turtle-graphics]].

::: summary
- To **repeat** something means to do it again.
- When the same steps happen again and again, write them once and say how many times: "repeat 3 times: clap".
- A part of an algorithm that repeats is called a **loop**.
- A repeat can have one step or a group of steps inside it.
- A repeat means exactly the same as the long list, but it is shorter and easier to check.
- Patterns, dances, songs and robot routes are full of repeats.
:::

## Exercises

::: exercise Stamping {level=1 check="6"}
Write *stamp, stamp, stamp, stamp, stamp, stamp* with a repeat. How many times does it repeat? (Enter the number.)

::: solution
"Repeat **6** times: stamp."
:::
:::

::: exercise Say it in full {level=1}
Say this in full, without the repeat, and then do it:

```text
repeat 3 times:
  touch your head
  touch your toes
```

::: solution
Touch your head, touch your toes, touch your head, touch your toes, touch your head, touch your toes. That is 6 touches in all.
:::
:::

::: exercise What comes next? {level=1}
What comes next in this pattern? What is the repeating part?

*circle, square, circle, square, circle, ___*

::: solution
**Square.** The repeating part is "circle, square".
:::
:::

::: exercise How many claps? {level=2 check="8"}
How many claps are there in this? (Enter the number.)

```text
repeat 4 times:
  clap
  clap
  stamp
```

::: solution
Each time round there are 2 claps, and it goes round 4 times. Say it in full: clap, clap, stamp, clap, clap, stamp, clap, clap, stamp, clap, clap, stamp. That is **8** claps (and 4 stamps).
:::
:::

::: exercise Jump and clap {level=2}
Write this dance with a repeat:

*jump, clap, clap, jump, clap, clap, jump, clap, clap*

::: solution
The repeating part is "jump, clap, clap", and it comes 3 times:

```text
repeat 3 times:
  jump
  clap
  clap
```
:::
:::

::: exercise Round the square {level=2}
Use the second robot picture in this lesson. Write the program that visits all three stars and comes back to the start, using a repeat.

::: solution
```text
repeat 4 times:
  forward 2
  turn right
```

The robot starts in the bottom left corner facing up. Each time round it goes 2 squares along one side of the grid and turns right to face along the next side. After 4 times it has gone round all 4 sides and is back where it started, facing up again. Without the repeat, the program is 8 steps long.
:::
:::

::: exercise How far? {level=3 check="6"}
A robot follows this program:

```text
repeat 3 times:
  forward 2
  turn left
```

How many squares does it move along, in total? (Enter the number; turns do not count.)

::: solution
Each time round it moves 2 squares. It goes round 3 times: $2 + 2 + 2 = 6$ squares. (On a big enough grid, it goes 2 along, turns, 2 up, turns, 2 back, and turns again: three sides of a square.)
:::
:::

::: exercise Blue beads {level=3 check="5"}
Ana makes a necklace with this algorithm:

```text
repeat 5 times:
  red bead
  red bead
  blue bead
```

How many beads are there in total? How many of them are blue? (Enter the number of **blue** beads.)

::: solution
Each time round adds 3 beads: 2 red and 1 blue. After 5 times there are $3+3+3+3+3 = 15$ beads in total, and **5** of them are blue (and 10 are red).
:::
:::

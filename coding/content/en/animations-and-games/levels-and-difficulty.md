Think about learning to swim. First you splash about in the shallow end with armbands. Then you try a width without them. Then a length. Then a length in the deep end. If your teacher had thrown you into the deep end on the first day, you would have hated it. If you had stayed in the shallow end with armbands for a whole year, you would have been bored stiff. The fun is in a challenge that grows just as fast as you do.

Games work the same way. Version 1 of Apple Catcher ([[animations-and-games/scores-and-lives]]) has a score, lives and an ending, but after a minute the apples are still falling at the same speed, and a good player could go on catching them for ever. In this chapter we add **levels**: the game changes as the player gets better, with new backdrops, new rules and higher speeds. We also learn how to make a game harder at the right pace, so that it stays fun.

## Levels and difficulty {#sec-levels}

::: definition Level {#def-level}
A **level** is one stage of a game, with its own backdrop, rules or numbers. When the player reaches a goal (a number of points, the end of a maze, a time), the game moves on to the **next level**. A variable, usually called `level`, remembers which level the player is on.
:::

::: definition Difficulty {#def-difficulty}
The **difficulty** of a game is how hard it is to reach the goal. Every game has **difficulty knobs**: numbers or rules that make it harder or gentler when you change them, such as the speed of the enemies, how many there are, how much time you have, or how big the target is.
:::

Here are some knobs for Apple Catcher:

| knob | harder | gentler |
|---|---|---|
| how fast apples fall | bigger `speed` | smaller `speed` |
| how fast the basket moves | smaller steps | bigger steps |
| size of the basket | `set size to 70 %` | `set size to 130 %` |
| things to avoid | rocks start falling | no rocks |
| lives | fewer at the start | a bonus life every 10 points |

Some knobs make things harder for *everyone* (faster apples). Others change what the player has to *think about* (rocks to dodge as well as apples to catch). Good levels use both kinds.

## A level variable {#sec-level-var}

So far, the apple falls with `change y by -5`. That number is a knob, so we replace it with a variable that can change during the game.

::: example Apples that speed up {#ex-speed-up}
Make two variables for all sprites, `level` and `speed`. At the start, level is 1 and speed is 5. Each time the score reaches a multiple of 10, the level goes up by 1 and the speed by 1. Change the apple's script to do this. What are the level and speed when the score is 25?

::: solution
The two new variables are reset in the stage's setup script, with the others ([[animations-and-games/scores-and-lives#thm-reset]]):

```text
when green flag clicked
switch backdrop to Level 1
set score to 0
set lives to 3
set level to 1
set speed to 5
wait until <(lives) < 1>
broadcast game over
```

The apple uses `speed` and changes `level` and `speed` when the score reaches a multiple of 10:

```text
when green flag clicked
show
go to x: 0 y: 170
forever
  change y by ((0) - (speed))
  if <touching Basket?> then
    start sound Pop
    change score by 1
    if <((score) mod (10)) = 0> then
      change level by 1
      change speed by 1
      broadcast next level
    go to x: 0 y: 170
  if <touching color green?> then
    start sound Thud
    change lives by -1
    go to x: 0 y: 170
```

`(0) - (speed)` turns the speed into a downward step: with speed 5 the apple does `change y by -5`, exactly as before. `mod` (in the Operators group) gives the remainder after dividing, so `(score) mod (10)` is 0 when the score is 10, 20, 30 and so on.

The level check sits inside the catch, straight after `change score by 1`, so it runs once per catch (see the last exercise of [[animations-and-games/scores-and-lives]] for what goes wrong otherwise). At a score of 25, the level has gone up twice, at 10 and at 20: **level 3, speed 7**.
:::
:::

How much harder is each level? With the basket at y = −140, an apple that starts at y = 170 falls 310 steps before it reaches the basket. At `speed` steps per frame and about 30 frames a second:

| level | speed | frames to reach the basket | seconds (about) |
|---|---|---|---|
| 1 | 5 | 62 | 2.1 |
| 2 | 6 | 52 | 1.7 |
| 3 | 7 | 45 | 1.5 |
| 4 | 8 | 39 | 1.3 |
| 5 | 9 | 35 | 1.2 |
| 6 | 10 | 31 | 1.0 |

(At speed 6, 51 frames bring the apple down 306 steps, just short of 310, so it needs a 52nd frame.) Each level takes a few tenths of a second off the time the player has to get under the apple. That is a gentle climb: each level feels a bit harder than the last, but never suddenly impossible.

## New levels, new looks, new rules {#sec-new-rules}

Speed is not the only thing that can change. A new level is a good moment to change the scene and add a new idea.

The **next level** broadcast in the apple's script tells everyone that a new level has started. The stage can change backdrop, and other sprites can join in:

```text
when I receive next level
next backdrop
start sound Fanfare
```

If the stage has backdrops called Level 1, Level 2, Level 3 and so on, in that order, `next backdrop` moves through them. Sprites can react to a particular backdrop with the hat block `when backdrop switches to …`.

::: example Rocks from level 3 {#ex-rocks}
The falling rock from [[animations-and-games/collisions#ex-rock]] should only appear from level 3 onwards. Before then it should be hidden. The stage has backdrops Level 1, Level 2, Level 3 and Level 4. Change the rock's scripts.

::: solution
```text
when green flag clicked
hide
```

```text
when backdrop switches to Level 3
switch costume to rock
go to x: 100 y: 170
show
forever
  change y by -4
  if <touching Basket?> then
    switch costume to cracked
    start sound Crunch
    change lives by -1
    wait 0.5 seconds
    switch costume to rock
    go to x: 100 y: 170
  if <touching color green?> then
    go to x: 100 y: 170
```

At the start of every game, the rock hides. When the stage moves on to the Level 3 backdrop, the second script starts: the rock appears and starts falling, and its loop keeps going through level 4 as well. Now a rock in the basket costs a life, so from level 3 the player must *dodge* as well as *catch*. That changes how the game feels much more than one more step of speed would.

Why not `wait until <(level) > 2>` in the green-flag script? It would work during a game, but when the flag is clicked, `level` still holds the 4 from the end of the last game until the stage resets it. If the rock's script checked first, a rock would fall in level 1 — the same kind of race as in [[animations-and-games/scores-and-lives#thm-reset]]. `when backdrop switches to` only starts when the backdrop really changes, so it cannot be fooled by old values.
:::
:::

The levels themselves form a chain of states, a little like the screens in [[animations-and-games/planning-a-game]]:

::: widget fsm
states: L1=Level 1; L2=Level 2; L3=Level 3 rocks; L4=Level 4
start: L1
transitions: L1,catch10,L2; L2,catch10,L3; L3,catch10,L4; L4,catch10,L4; L1,miss,L1; L2,miss,L2; L3,miss,L3; L4,miss,L4
caption: "catch10" means ten more apples caught; "miss" is a missed apple. Press the buttons. Missing an apple never sends you back a level here; it costs a life instead. Could a game send you back a level? Would that feel fair? From level 4 on, the game stays on level 4: the designer has decided that the speed stops growing there.
:::

## The difficulty curve {#sec-curve}

How quickly should a game get harder? Designers draw the difficulty, level by level, as a graph called a **difficulty curve**.

::: theorem Add, don't multiply {#thm-curve}
Make a game harder in **small, even steps**: add the same amount at each level (5, 6, 7, 8, …), and set a **top limit** that is still possible to play. Multiplying at each level (5, 10, 20, 40, …) grows so fast that after a few levels the game becomes impossible.
:::

::: example Adding against doubling {#ex-double}
Compare two plans for the apple speed, both starting at 5: plan A adds 1 at each level, plan B doubles at each level. Work out the speed and roughly how long an apple takes to reach the basket at levels 1 to 5.

::: solution
The apple falls 310 steps to the basket, at about 30 frames a second.

| level | plan A speed | plan A seconds | plan B speed | plan B seconds |
|---|---|---|---|---|
| 1 | 5 | 2.1 | 5 | 2.1 |
| 2 | 6 | 1.7 | 10 | 1.0 |
| 3 | 7 | 1.5 | 20 | 0.5 |
| 4 | 8 | 1.3 | 40 | 0.3 |
| 5 | 9 | 1.2 | 80 | 0.1 |

With plan B, by level 3 the apple reaches the basket in half a second; by level 4 it takes 8 frames, faster than anyone can react; by level 5 it takes 4. Nobody gets past level 3. Plan A is still playable at level 5, and it could go on for several more levels.
:::
:::

::: widget plot
f: 5 + a*(x - 1); 5*b^(x - 1)
x: 1, 8
y: 0, 40
sliders: a=1:0:3; b=2:1:2.5
labels: add a each level; multiply by b each level
hlines: 10
caption: Apple speed against level for the two plans. The flat line at 10 is about the fastest speed that still gives the player a second to reach the apple. Move the sliders. With adding, how big can a be before level 6 crosses the line? With multiplying, even b = 1.2 crosses it in the end. Only the whole-number levels 1, 2, 3, … matter in the game.
:::

A good difficulty curve also has **rests**. After a hard part, give the player something gentler for a moment — a slow level, a level with a bonus, a short message — before the next jump. Many games make each new idea appear first in a calm moment, so that the player can learn it before it gets dangerous: in Apple Catcher, the first rock could fall slowly and alone, with no apple at the same time.

::: warning Changing too many knobs at once
If level 2 makes the apples faster, adds rocks, shrinks the basket and takes away a life, the player suddenly faces four new problems. They lose quickly and can't tell why. Change **one or two** knobs per level, and change them by a little. It is the same advice as for building a game: one change at a time ([[animations-and-games/planning-a-game#thm-small]]).
:::

::: quiz
A game's speed knob goes 4, 5, 6, 7 for levels 1 to 4. The designer wants level 5. Which speed fits the curve best?
- [ ] 4
- [x] 8
- [ ] 14
- [ ] 40
::: solution
The speed has gone up by 1 at each level, so 8 keeps the same gentle climb. 14 or 40 would be a sudden wall of difficulty, and 4 would make level 5 the gentlest level of all (which can be fine as a "rest" level, but it does not continue the curve).
:::
:::

## Planning the levels {#sec-plan-levels}

Before building, write the levels down in a table, one row per level, with the knobs as columns. It is part of the game plan.

::: example Levels for a maze game {#ex-maze-levels}
Plan four levels for a maze game in which a mouse must reach the cheese before the time runs out. Use at least three different knobs, and change no more than two per level.

::: solution
| level | maze | time | cat? | what is new |
|---|---|---|---|---|
| 1 | small, wide paths | 60 s | no | learning the controls |
| 2 | bigger | 60 s | no | a longer route |
| 3 | bigger | 45 s | no | less time |
| 4 | bigger | 45 s | yes, slow | a cat walks up and down a corridor |

Each level changes one or two things. The cat — a completely new idea — arrives only once the player is good at the maze and the timer. In Scratch, each maze is a backdrop (Level 1 to Level 4). A `level` variable and a `when I receive next level` script set the time and show or hide the cat.
:::
:::

::: history
In 1984 the Russian programmer Alexey Pajitnov made **Tetris** on a computer in Moscow. Shapes made of four squares fall one at a time, and the player turns and slides them to fill complete rows. As the player clears more rows, the level goes up and the pieces fall faster, a little at a time: one of the best-known difficulty curves ever made. A few years earlier, in **Space Invaders** (1978), the aliens marched faster as the player shot them down. That speed-up was partly an accident: the computer moved the aliens faster when it had fewer of them to draw. The designer, Tomohiro Nishikado, kept it, because the last few aliens rushing down the screen made the end of each wave thrilling.
:::

## Try it yourself

**Add levels to Apple Catcher.** Make four backdrops called Level 1 to Level 4 (change the colour of the sky, add stars at night…). Add the `level` and `speed` variables and the level check from [[#ex-speed-up]]. Then:

- Make the stage go to the next backdrop on **next level**.
- Make the rock appear from level 3.
- Stop the speed from going above 10 by changing `change speed by 1` to `if <(speed) < 10> then change speed by 1`.

Ask someone to play it. Which level do they reach? If everyone loses at the same level, that level is probably a jump that is too big.

## Where this leads

Levels make the game last; randomness makes every game different. In [[animations-and-games/randomness-in-games]] the apples fall from random places and the rocks arrive at random times. In [[animations-and-games/playtesting]] we find out whether our difficulty curve feels right to real players — the only way to know for sure. Growing by adding and growing by multiplying are two of the most important patterns in mathematics and computing; you will meet them again whenever you look at how fast a program runs as its input grows.

::: summary
- A **level** is one stage of a game with its own backdrop, rules or numbers; a `level` variable remembers which one the player is on.
- **Difficulty knobs** are numbers or rules that make a game harder or gentler: speed, number of enemies, time, size, lives.
- Put knobs in variables (`speed`), so that they can change during the game. Level up at the moment the score changes, and broadcast **next level** so other sprites can react.
- New levels can bring a new backdrop and a new idea: `when backdrop switches to …` starts a sprite's level script exactly when that level begins.
- Make a game harder in **small, even steps**, with a top limit and some rests. Doubling grows far too fast.
- Change one or two knobs per level, and plan the levels in a table before building.
:::

## Exercises

::: exercise Which level? {level=1 check="4"}
A game starts at level 1, and the level goes up by 1 each time the score reaches 10, 20, 30 and so on. The score is 34. What level is the player on? (Enter the level.)

::: solution
The level went up at 10, 20 and 30: three times. $1 + 3 = 4$. Level **4**.
:::
:::

::: exercise Find the knobs {level=1}
Name three difficulty knobs for a game in which a rocket dodges asteroids, and say which way you would turn each one to make the game harder.

::: solution
Any three sensible knobs, for example: the asteroids' speed (faster is harder); how many asteroids there are at once (more is harder); the size of the asteroids (bigger is harder); the rocket's speed (slower is harder); the number of lives (fewer is harder); how long the player must survive to finish the level (longer is harder).
:::
:::

::: exercise Three level-ups {level=1 check="8"}
The speed starts at 5 and goes up by 1 at each new level. What is it after the player has gone up three levels? (Enter the speed.)

::: solution
$5 + 1 + 1 + 1 = 8$.
:::
:::

::: exercise A fast fall {level=2 check="34"}
An apple starts at y = 170 with `change y by ((0) - (speed))` in its loop and goes back to the top as soon as `(y position) < -160`. The speed is 10. How many times does the loop go round before the apple goes back to the top? (Enter the number.)

::: solution
After $n$ moves, y is $170 - 10n$. We need $170 - 10n < -160$, so $10n > 330$, so $n > 33$. After 33 moves y is −160, which is not less than −160; after **34** moves y is −170, and the apple goes back up. That is about $34 \div 30 \approx 1.1$ seconds.
:::
:::

::: exercise Doubling trouble {level=2 check="32"}
A designer doubles the enemies' speed at each level, starting from 2 at level 1. What is the speed at level 5? (Enter the speed.)

::: solution
Level 1: 2, level 2: 4, level 3: 8, level 4: 16, level 5: **32**. Sixteen times as fast as level 1 — much too big a jump for four levels. Adding 2 at each level would give 2, 4, 6, 8, 10 instead.
:::
:::

::: exercise A bat for level 2 {level=2}
Write a script for a Bat sprite that is hidden at the start and appears, flapping across the top of the stage from side to side, when the backdrop switches to **Level 2**. The bat has two costumes.

::: solution
```text
when green flag clicked
hide
```

```text
when backdrop switches to Level 2
go to x: -200 y: 150
set rotation style left-right
point in direction 90
show
forever
  move 4 steps
  if on edge, bounce
  next costume
  wait 0.1 seconds
```

The first script hides the bat at the start of every game. The second waits for the Level 2 backdrop; then the bat appears at the top left and flies back and forth, flapping. (`set rotation style left-right` stops it turning upside down when it bounces.) The bat's wait is fine here: it is not the player, so a slightly slower loop only makes it fly more slowly.
:::
:::

::: exercise The level that never comes {level=3}
In Leo's Apple Catcher, golden apples are worth 3 points and nothing else gives points. His level check, inside the catch, is `if <((score) mod (10)) = 0> then`. He catches 10 golden apples. What scores does he have, and at which of them does the level go up? Explain the problem and fix the check.

::: solution
The score goes 3, 6, 9, 12, 15, 18, 21, 24, 27, 30. The only multiple of 10 among them is **30**, so the level goes up only once, at 30, and stays at 2. Scores 10 and 20 were jumped over.

The check asks "is the score *exactly* a multiple of 10?" but the score moves in steps of 3. A better question is "has the score reached the target for this level?" The target for level 1 is 10, for level 2 is 20, and so on: `(level) * (10)`. Scratch has no "greater than or equal" block, so we write "not less than":

```text
if <not <(score) < ((level) * (10))>> then
  change level by 1
  change speed by 1
  broadcast next level
```

Now the score goes 3, 6, 9, **12** (12 is not less than 10: level 2), 15, 18, **21** (not less than 20: level 3), 24, 27, **30** (level 4). The level goes up every time the score passes a multiple of 10, whatever the step.
:::
:::

::: exercise Design a fair curve {level=3}
Design the apple speed for 8 levels of Apple Catcher. Rules: level 1 has speed 4; every apple must take **at least 1 second** to fall the 310 steps to the basket; and at least one level should be a "rest" level that is gentler than the one before. Give your speeds and check the 1-second rule for your fastest level.

::: solution
One good answer:

| level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| speed | 4 | 5 | 6 | 7 | 6 | 8 | 9 | 10 |

Level 5 is the rest level (6 is gentler than level 4's 7, and it would be a good level to bring in the first rock). The fastest level is 8, with speed 10: the apple needs $310 \div 10 = 31$ frames, and 31 frames at 30 frames a second is just over 1 second, so the rule holds. Speed 11 would need only $310 \div 11 \approx 28.2$, so 29 frames, under 1 second — which is why the curve stops at 10. Other curves are right too, as long as they start at 4, include a gentler level and never go above 10.
:::
:::

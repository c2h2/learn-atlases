Imagine a game where it rains, and the player must dodge the drops. How many raindrop sprites would you need? Twenty? Fifty? Making fifty sprites by hand, each with its own copy of the same scripts, would take ages. Worse, if you then wanted the drops to fall a little faster, you would have to change fifty scripts.

Scratch has a better way. One raindrop sprite can make copies of itself while the program runs — as many as the game needs, each one falling on its own, each one disappearing when it reaches the ground. These copies are called **clones**. In this chapter we create clones, give each clone its own job, let each one have its own values, and delete clones when they are finished.

## Making a copy {#sec-clone}

::: definition Clone {#def-clone}
A **clone** is a copy of a sprite that is made while the program is running. It starts exactly like the sprite at the moment it was copied: the same position, direction, costume, size and visibility, and the same scripts. Then it acts on its own. The sprite it was copied from is called the **original**.
:::

Three blocks in the orange **Control** group do all the work:

| block | what it does |
|---|---|
| `create clone of myself` | makes a new clone of this sprite (the menu can choose another sprite instead) |
| `when I start as a clone` | a hat block: the script under it runs in each new clone, as soon as the clone is made |
| `delete this clone` | removes the clone that runs it (it does nothing in the original) |

When the red stop sign is pressed, or the green flag is clicked, all clones are deleted. Only the original sprites remain.

::: example A row of stars {#ex-row}
The star sprite has this script. How many stars are on the stage at the end, and where are they?

```text
when green flag clicked
go to x: -120 y: 0
repeat 5
  create clone of myself
  change x by 60
```

::: solution
Each time round the loop, a clone is made **where the original is standing now**, and then the original moves 60 steps right.

| time round | original's x when the clone is made | original's x afterwards |
|---|---|---|
| 1 | −120 | −60 |
| 2 | −60 | 0 |
| 3 | 0 | 60 |
| 4 | 60 | 120 |
| 5 | 120 | 180 |

The five clones stand at x = −120, −60, 0, 60 and 120, and the original ends at x = 180. That makes **6 stars** in a row: 5 clones and the original. The clones do not move, because they have no scripts telling them to: `when green flag clicked` does not run in a clone, since the flag was clicked before the clone existed.
:::
:::

::: widget flowchart
nodes: s,start,Start; a,process,x = -120; b,process,n = 0; d,decision,n < 5?; c,io,Output "clone at", x; m,process,x = x + 60; g,process,n = n + 1; o,io,Output "original at", x; e,stop,Stop
edges: s>a>b>d; d>c,Yes; c>m>g; g>d; d>o,No; o>e
caption: The row of stars as a flowchart. n counts the times round the loop, like repeat 5. Each "clone at" line is a new clone being made where the original stands. Step through and check the table in the example: five clones, and the original finishes 60 steps past the last one.
:::

## Giving clones a job {#sec-job}

A clone that only stands still is not very interesting. The hat block `when I start as a clone` gives each clone something to do. Every clone runs this script from the top, on its own, as soon as it is made.

A common pattern is to keep the original **hidden** and use it only as a "clone factory". The clones are the ones the player sees.

::: algorithm The clone recipe {#alg-recipe}
1. **Original, at the green flag:** `hide`, and put the original where the clones should start.
2. **Original, making clones:** in a loop, `create clone of myself`, usually with a `wait` so that the clones do not all appear at once.
3. **Clone, `when I start as a clone`:** set up this clone (position, costume, direction), then `show`.
4. **Clone, its job:** move, fall, spin, check for touching, …
5. **Clone, when finished:** `delete this clone`.
:::

::: example Rain {#ex-rain}
A raindrop sprite has these two scripts. What does the player see?

```text
when green flag clicked
hide
forever
  create clone of myself
  wait 0.2 seconds
```

```text
when I start as a clone
go to x: (pick random -220 to 220) y: 180
show
repeat until <(y position) < -170>
  change y by -10
delete this clone
```

::: solution
The original hides and then makes a new clone every 0.2 seconds: 5 clones a second, for ever. Each clone starts hidden (because it is a copy of a hidden sprite), jumps to a random place along the top of the stage, shows itself and falls 10 steps at a time. When it gets near the bottom it deletes itself.

The player sees rain: drops appearing at random places along the top, falling and disappearing at the bottom. There is only one raindrop sprite in the sprite pane, but there are about 6 drops on the stage at once, because 5 new ones appear each second and each takes a little over a second to fall. Want faster rain? Change `-10` to `-15` in **one** place, and every drop obeys.
:::
:::

::: warning Delete clones that are finished
Scratch allows at most **300** clones at a time. If your clones never delete themselves, they pile up — off-screen, hidden, or stuck at the edge — and after a while no new clones can be made: the rain just stops. They also slow the project down. Every clone that has finished its job should end with `delete this clone`.
:::

::: quiz
The original sprite is hidden. Its clones run `when I start as a clone` followed by `glide 2 secs to x: 0 y: 0`. Nothing appears on the stage. Why?
- [ ] clones cannot glide
- [x] the clones are copies of a hidden sprite, so they are hidden too
- [ ] the clone script needs `when green flag clicked`
- [ ] there are too many clones
::: solution
A clone copies everything about the original at the moment it is made, including being hidden. The clones are gliding — invisibly. Adding `show` at the start of the clone's script fixes it.
:::
:::

## Every clone its own way {#sec-own}

Clones start the same, but they need not stay the same. Each clone has its own position, direction, costume and size, so changing one clone does not change the others.

::: example A burst of fireworks {#ex-burst}
What does this script do?

```text
when green flag clicked
hide
go to x: 0 y: 0
point in direction 0
repeat 8
  create clone of myself
  turn ↻ 45 degrees
```

```text
when I start as a clone
show
repeat 10
  move 10 steps
  wait 0.05 seconds
delete this clone
```

::: solution
Before each clone is made, the original turns 45 degrees, so each clone faces a different direction: 0, 45, 90, 135, 180, −135, −90 and −45 — all the way round, since 8 × 45 = 360. Each clone then moves 100 steps (10 × 10) in **its own** direction and disappears. The player sees eight sparks shooting out from the centre, like a firework.
:::
:::

The figure draws the path of each of the eight sparks: forward 100, back to the centre, turn 45 degrees.

::: widget turtle
program: repeat 8 [forward 100; back 100; right 45]
heading: 90
size: 300
speed: 6
caption: Each line is the path of one clone in the firework. The turtle comes back to the centre after each line only so that it can draw the next one; the real clones each move out once and are deleted. Count the lines: 8 clones, 45 degrees apart.
:::

Clones can also have their own **variables**. A variable made "for this sprite only" is copied into each clone, with the value it had when the clone was made. After that, each clone changes its own copy. A variable made "for all sprites" is shared: there is only one, and all clones see and change the same value.

::: theorem Clones and variables {#thm-clone-vars}
- A **"for this sprite only"** variable: each clone gets **its own copy**, starting with the value the original had at the moment the clone was made.
- A **"for all sprites"** variable: there is **only one**, shared by the original, every clone and every other sprite.
:::

::: example Fast fish and slow fish {#ex-speeds}
The fish sprite has a "for this sprite only" variable called `speed`. Which speed does each clone have?

```text
when green flag clicked
hide
set speed to 1
create clone of myself
set speed to 3
create clone of myself
set speed to 5
create clone of myself
```

```text
when I start as a clone
go to x: -200 y: (pick random -150 to 150)
show
repeat until <(x position) > 200>
  move (speed) steps
delete this clone
```

::: solution
Each clone copies `speed` at the moment it is made: the first clone has speed 1, the second 3 and the third 5. The original's `speed` goes on changing (it ends at 5), but that does not change the clones' copies. So the three fish swim across the stage at three different speeds, on three random rows, and each disappears when it passes x = 200, near the far edge. (They start facing right, the direction of the original.)

If `speed` had been "for all sprites", there would be only one `speed`, which is 5 by the time the clones start moving: all three fish would swim at speed 5.
:::
:::

## Clones hear everything {#sec-hear}

Clones run all the scripts of their sprite except `when green flag clicked` (which happened before they existed). So a clone reacts to `when this sprite clicked`, to `when … key pressed`, and to **broadcasts**. This is useful — clicking a balloon clone can pop just that balloon — but it can also surprise you.

::: example Popping balloons {#ex-balloons}
The original balloon hides and makes 10 clones at random places. Write a script so that clicking a balloon pops only that balloon.

::: solution
```text
when this sprite clicked
start sound Pop
delete this clone
```

Each clone runs its own copy of the script when **it** is clicked, so only the clicked balloon plays the sound and disappears. The original is hidden, and a hidden sprite cannot be clicked, so it never pops. (If it could, `delete this clone` would do nothing to it anyway.)
:::
:::

::: warning Clones that make clones
If a script that creates clones runs in the clones too, the number can double again and again. Suppose a sprite has `when I receive more` → `create clone of myself`. The first `more` message reaches the original: 2 sprites. The second reaches both of them: 4. The third: 8. Ten messages give 1,024 — but Scratch stops at 300 clones. Put clone-making scripts where only the original runs them (for example under `when green flag clicked`), or check inside the script whether it is a clone.
:::

::: history
The idea of drawing one "master" and making many copies of it on screen goes back to **Sketchpad**, a drawing program written by Ivan Sutherland at MIT in 1963. In Sketchpad you could draw a shape once and place many copies, called instances; if you changed the master, every copy changed too. Scratch added clones in version 2.0 in 2013. Before that, a Scratch game that needed twenty raindrops really did need twenty raindrop sprites.
:::

## Try it yourself

**Dodge the rain.** Use the rain scripts from [[#ex-rain]] and add a player sprite that moves left and right along the bottom with the arrow keys (the smooth-movement loop from [[scratch-programming/sensing-and-input]]). In the raindrop's clone script, inside the falling loop, add: if it is touching the player, `change lives by -1` and `delete this clone`. Add a `lives` variable that starts at 3, and stop the game when it reaches 0. Then make it harder over time: every 10 seconds, make the rain fall faster by changing a "for all sprites" variable `fall speed` that the clones use in `change y by`.

## Where this leads

Clones are how Scratch games get crowds of enemies, showers of coins and stars that twinkle everywhere. [[animations-and-games/randomness-in-games]] uses clones that appear at random times and places. Making many objects from one design is a central idea in [[object-oriented-programming]], where the design is called a *class* and each copy an *object* — and, as with clones, each object has its own values.

::: summary
- A **clone** is a copy of a sprite made while the program runs. It starts with the original's position, direction, costume, size and visibility.
- `create clone of myself` makes a clone; `when I start as a clone` gives each new clone its job; `delete this clone` removes it.
- A common pattern: the original **hides** and makes clones; each clone sets itself up, **shows**, does its job and **deletes itself**.
- Clones do not run `when green flag clicked`, but they do react to clicks, keys and broadcasts.
- A "for this sprite only" variable is copied into each clone; a "for all sprites" variable is shared by all.
- At most 300 clones can exist at once, so delete finished clones, and do not let clones make clones by accident.
:::

## Exercises

::: exercise Which hat? {level=1}
Which hat block starts a script in each new clone? Does `when green flag clicked` run in a clone that is made later?

::: solution
`when I start as a clone`. `when green flag clicked` does **not** run in a clone made later: the flag was clicked before that clone existed.
:::
:::

::: exercise How many cats? {level=1 check="5"}
The cat sprite runs this script. How many cats are on the stage at the end, counting the original? (Enter the number.)

```text
when green flag clicked
repeat 4
  create clone of myself
```

::: solution
4 clones plus the original: **5** cats. (They are all in the same place, on top of each other, so it looks like one cat! Drag them apart on the stage to see.)
:::
:::

::: exercise Invisible clones {level=1}
Ravi's original sprite runs `hide` and then makes clones. His clones run `when I start as a clone` → `go to x: (pick random -200 to 200) y: 0`. He sees nothing. Which block is missing, and where should it go?

::: solution
`show`, in the clone's script (after the `go to`). The clones copy the original's hidden state, so they are invisible until they run `show`.
:::
:::

::: exercise Where are the clones? {level=2 check="150"}
The original runs this script. What is the x position of the last clone made? (Enter x.)

```text
go to x: -150 y: 0
repeat 4
  create clone of myself
  change x by 100
```

::: solution
The clones are made at x = −150, −50, 50 and **150**, before each move. The original then moves on to 250 (and Scratch stops it near the right edge, but that does not affect the clones).
:::
:::

::: exercise Falling drops {level=2 check="36"}
A raindrop clone starts at y = 180 and runs:

```text
repeat until <(y position) < -170>
  change y by -10
delete this clone
```

How many times does `change y by -10` run before the clone is deleted? (Enter the number.)

::: solution
y goes 180, 170, …, 0, …, −170, −180. At −170 the condition `−170 < −170` is still false, so one more move takes it to −180, which is less than −170. From 180 down to −180 is 360 steps, in jumps of 10: **36** moves.
:::
:::

::: exercise Whose speed? {level=2}
A sprite has a "for this sprite only" variable `size step`. It runs `set size step to 10`, `create clone of myself`, `set size step to 20`, `create clone of myself`. Then each clone runs `change size by (size step)` in a loop. Which clone grows faster? What would happen if `size step` were "for all sprites"?

::: solution
The first clone copied `size step` = 10; the second copied 20. So the **second clone** grows twice as fast. If `size step` were "for all sprites", both clones would use the one shared variable, which is 20 by the time they run, so they would grow at the same rate.
:::
:::

::: exercise Doubling {level=3 check="8"}
A sprite (with no clones yet) has this script, and another sprite sends the message `more` three times, with a pause between. How many copies of the sprite are there after the third message, counting the original? (Enter the number.)

```text
when I receive more
create clone of myself
```

::: solution
Each message reaches the original **and every clone**, and each of them makes one new clone, so the number doubles every time: 1 → 2 → 4 → **8**. To make exactly one clone per message, the clone-making script must run only in the original — for example, the original could have a "for this sprite only" variable `am I a clone` set to `no` at the flag, and each clone sets its own copy to `yes` in `when I start as a clone`; then the `more` script uses `if <(am I a clone) = no> then`.
:::
:::

::: exercise Shooting star shower {level=3}
Write scripts for a star sprite: when the space key is pressed, the hidden original makes 12 clones from the centre of the stage, pointing in 12 directions evenly spaced; each clone shows, grows a little and moves outwards for 15 steps of 8, then deletes itself. How many degrees apart are the directions? Where does the clone pointing in direction 90 end up?

::: solution
360 ÷ 12 = **30** degrees apart.

```text
when green flag clicked
hide
```

```text
when space key pressed
go to x: 0 y: 0
point in direction 0
repeat 12
  create clone of myself
  turn ↻ 30 degrees
```

```text
when I start as a clone
show
repeat 15
  move 8 steps
  change size by 2
  wait 0.03 seconds
delete this clone
```

Each clone moves 15 × 8 = 120 steps. The one pointing in direction 90 (right) ends at **(120, 0)** before it is deleted. Pressing space again while the clones are flying starts another shower, and the original is still hidden, so the shower can be repeated as often as you like — up to 300 clones at once.
:::
:::

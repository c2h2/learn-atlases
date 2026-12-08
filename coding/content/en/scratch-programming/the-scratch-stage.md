Imagine you have hidden a sticker somewhere on a big poster, and you want a friend to find it. "It's near the middle" is not much help. "Start in the middle, go 100 steps to the right and 50 steps up" is much better. Two numbers, and your friend can put a finger on exactly the right spot.

Scratch works in the same way. Every character in a Scratch project stands somewhere on a rectangle called the **stage**, and Scratch keeps track of where it is with two numbers. In this chapter we take a tour of the Scratch editor, meet sprites, costumes and backdrops, and learn the **x–y grid** that tells us where everything is. By the end you will be able to send a sprite to any spot on the stage you like.

You can use Scratch for free at scratch.mit.edu, in a web browser, or download the offline editor. Everything in this course uses **Scratch 3.0**, the version used since 2019.

## A tour of the Scratch editor {#sec-tour}

When you open Scratch and choose **Create**, you see one window split into parts. It helps to know their names, because we will use them in every chapter.

- **The block palette** is on the left. The blocks are sorted into coloured groups: blue **Motion**, purple **Looks**, pink **Sound**, yellow **Events**, orange **Control**, light blue **Sensing**, green **Operators**, dark orange **Variables** and pink **My Blocks**. Click a group's coloured circle to jump to its blocks.
- **The code area** is the big space in the middle. You drag blocks here and snap them together.
- **The stage** is at the top right. This is where your project happens: the characters move, talk and change on the stage.
- **The sprite pane** is under the stage. It shows every sprite in the project. Next to it is a small panel for the stage itself.
- **The green flag and the red stop sign** sit above the stage. The flag starts the project; the stop sign stops everything.

At the top of the middle part there are three tabs: **Code**, **Costumes** and **Sounds**. The Code tab shows the blocks. The other two let you draw, choose or record pictures and sounds.

::: definition Sprite and stage {#def-sprite}
A **sprite** is a character or object in a Scratch project, such as the cat, a ball or a button. Each sprite has its own scripts, pictures and sounds. The **stage** is the background area where the sprites appear. It can have scripts too, but it cannot move.
:::

A new project always starts with one sprite: the orange Scratch cat, called **Sprite1**. To add another, point at the round cat button at the bottom right of the sprite pane and choose **Choose a Sprite** (the magnifying glass). Click on a sprite in the sprite pane to select it. The code area then shows *that* sprite's scripts, and only those. This trips up many beginners: if your blocks seem to have vanished, check which sprite is selected.

::: definition Costume and backdrop {#def-costume}
A **costume** is one picture that a sprite can show. A sprite can have many costumes but shows one at a time. A **backdrop** is a picture for the stage. The stage can have many backdrops and shows one at a time.
:::

The cat comes with two costumes. They show the cat with its legs in two different positions. Switching quickly between them makes the cat look as if it is walking. Backdrops are how we change the scene: a forest, a beach, a classroom, outer space.

::: example Make the cat walk on the spot {#ex-walk}
The block `next costume` is in the purple Looks group. What happens if you build this script for the cat and click it four times? Then what happens if you add a `wait` between the costumes?

```text
next costume
wait 0.5 seconds
next costume
```

::: solution
Each time `next costume` runs, the cat changes to its next costume. The cat has only two, so after costume 2 it goes back to costume 1. Clicking a single `next costume` block four times shows costume 2, 1, 2, 1: the legs swap each time.

With the three-block script, one click runs the blocks from top to bottom: the cat changes costume, waits half a second, then changes again. Without the `wait`, both changes would happen so fast that you would see nothing at all, because the cat would end up in the costume it started with. A `wait` gives our eyes time to see each picture.
:::
:::

You can run a single block or a whole script just by clicking it in the code area. The script glows yellow while it runs. This is a quick way to test a few blocks before you put them into a bigger project.

## How we write scripts in this course {#sec-notation}

Scratch scripts are made of blocks, but in this course we write them down as lines of text, so that you can read them and build them yourself. We follow a few rules:

- **One block per line**, from top to bottom, in the order they snap together.
- The words on each line are exactly the words on the block, as Scratch 3.0 shows them in English. The numbers or words you type into a white space are written as they are: `move 10 steps`, `say Hello! for 2 seconds`.
- A choice from a drop-down menu is written as it appears: `when space key pressed`, `switch costume to costume2`.
- A **round** block dropped into a space is put in round brackets: `set x to (mouse x)`.
- A **pointed** block (a question with a yes or no answer) is put in angle brackets: `if <touching edge?> then`.
- Blocks that sit *inside* a C-shaped block such as `repeat` are moved two spaces to the right.

For example, this script makes a sprite draw a square path. You will learn about `repeat` in [[scratch-programming/loops]]; for now just look at how it is written.

```text
when green flag clicked
repeat 4
  move 100 steps
  turn ↻ 90 degrees
say Done! for 2 seconds
```

The two indented blocks are inside `repeat 4`. The last block is not indented, so it is snapped *under* the repeat block and runs once, after the repeating has finished. The arrow ↻ means the block that turns clockwise (to the right) and ↺ the one that turns anticlockwise (to the left).

## The x–y grid {#sec-grid}

Now for the two numbers. The stage is 480 steps wide and 360 steps tall. Scratch measures every position from the **centre** of the stage.

::: definition Coordinates {#def-coordinates}
The **x** coordinate says how far a point is to the right of the centre of the stage (a negative x means to the left). The **y** coordinate says how far it is above the centre (a negative y means below). Together, written as (x, y), they are the **coordinates** of the point. The centre of the stage is (0, 0).
:::

So the point (100, 50) is 100 steps right of the centre and 50 steps up. The point (−100, −50) is 100 steps *left* and 50 steps *down*. The minus sign means "the other way".

::: theorem Where things are on the Scratch stage {#thm-grid}
- x goes from −240 at the left edge to 240 at the right edge.
- y goes from −180 at the bottom edge to 180 at the top edge.
- Bigger x means further right. Bigger y means higher up.
- We always say x first, then y.
:::

The four corners are therefore (−240, 180) top left, (240, 180) top right, (−240, −180) bottom left and (240, −180) bottom right. You can check a sprite's position at any time: it is shown under the stage next to the sprite's name, as **x** and **y**. Move your mouse over the stage and the **mouse x** and **mouse y** blocks in the Sensing group report where the pointer is. Clicking on the small round block `(x position)` in the Motion group shows the sprite's x in a little bubble next to the block.

The Motion group has blocks that use coordinates directly:

| block | what it does |
|---|---|
| `go to x: 100 y: 50` | jumps straight to the point (100, 50) |
| `glide 1 secs to x: 100 y: 50` | slides smoothly to (100, 50), taking 1 second |
| `set x to 0` | changes only x; y stays the same |
| `change x by 10` | moves 10 steps to the right (−10 moves left) |
| `set y to 0` | changes only y; x stays the same |
| `change y by 10` | moves 10 steps up (−10 moves down) |

::: example Where does the cat end up? {#ex-change}
The cat starts at (0, 0). Work out where it is after each block.

```text
go to x: -200 y: 100
change x by 50
change y by -30
set x to 0
```

::: solution
We follow the blocks one at a time and keep track of both numbers.

| block | x | y |
|---|---|---|
| start | 0 | 0 |
| `go to x: -200 y: 100` | −200 | 100 |
| `change x by 50` | −150 | 100 |
| `change y by -30` | −150 | 70 |
| `set x to 0` | 0 | 70 |

The cat ends at (0, 70): exactly above the centre, 70 steps up. Notice that `change x by 50` adds 50 to x: −200 + 50 = −150. And `change y by -30` takes 30 away from y. Each block changes only the number it names.
:::
:::

::: warning x comes first
`go to x: 50 y: 150` and `go to x: 150 y: 50` send the sprite to two different places. The first is near the top of the stage, the second is far to the right. It is easy to swap them by mistake. Say it aloud: "x is across, y is up". A good way to remember: x is a cross, and it goes **across**.
:::

::: quiz
A sprite is at (−120, 80). Where is it on the stage?
- [ ] right of the centre and above it
- [x] left of the centre and above it
- [ ] left of the centre and below it
- [ ] right of the centre and below it
::: solution
x is −120. The minus sign means left, so the sprite is 120 steps left of the centre. y is 80, which is positive, so it is 80 steps up. Left and above: it is in the top-left part of the stage.
:::
:::

## Direction and moving steps {#sec-direction}

`move 10 steps` does not mention x or y. It moves the sprite forwards, the way it is facing. So every sprite also has a **direction**.

::: definition Direction {#def-direction}
A sprite's **direction** is the way it is facing, measured in degrees. In Scratch, 90 means right, 0 means up, 180 means down and −90 means left. `point in direction 90` makes a sprite face right; `turn ↻ 15 degrees` turns it 15 degrees clockwise and `turn ↺ 15 degrees` turns it 15 degrees anticlockwise.
:::

A new cat faces direction 90, to the right. If it moves 100 steps, x goes up by 100 and y stays the same. If we turn it ↺ 90 degrees first, it faces up (direction 0), and moving 100 steps adds 100 to y instead.

Turning clockwise adds to the direction and turning anticlockwise takes away. Scratch keeps the number between −179 and 180, so if you turn ↻ 90 from 180 (down) you get −90 (left), not 270. Both mean the same thing.

::: example A walk around the stage {#ex-walk-grid}
The cat starts at (0, 0) facing right. Where is it after this script, and which way is it facing?

```text
go to x: 0 y: 0
point in direction 90
move 100 steps
turn ↺ 90 degrees
move 50 steps
```

::: solution
| block | x | y | direction |
|---|---|---|---|
| `go to x: 0 y: 0` | 0 | 0 | 90 |
| `point in direction 90` | 0 | 0 | 90 (right) |
| `move 100 steps` | 100 | 0 | 90 |
| `turn ↺ 90 degrees` | 100 | 0 | 0 (up) |
| `move 50 steps` | 100 | 50 | 0 |

The cat ends at (100, 50), facing up. Turning does not move the sprite at all; it only changes the direction. Moving does not change the direction; it only changes x and y.
:::
:::

In the figure below, a turtle plays the part of the cat. It starts at the centre of a stage 480 steps wide, facing right, just like a new sprite. `forward` is like `move … steps`, `left 90` is like `turn ↺ 90 degrees` and `right 90` is like `turn ↻ 90 degrees`.

::: widget turtle
program: forward 100; left 90; forward 50; left 90; forward 200; left 90; forward 150
heading: 0
size: 480
grid: true
speed: 2
caption: Press play and watch the numbers x and y under the drawing after every step. The grid lines are 50 steps apart and the darker lines cross at (0, 0). Before each move, say where you think the turtle will stop; at the end it should be at (−100, −100). (The turtle measures its heading differently from Scratch's direction, so look at x and y, not the heading.)
:::

The next figure lets you choose the two numbers yourself. The turtle walks a steps to the right, turns, and walks b steps up. Where it stops is the point (a, b).

::: widget turtle
program: forward a; left 90; forward b
sliders: a=100:-200:200:50; b=50:-150:150:50
heading: 0
size: 480
grid: true
drawn: true
caption: Move the sliders. The turtle always stops at x = a and y = b. Try a = −200 and b = 150: the turtle ends near the top-left corner. A negative a sends it left, a negative b sends it down.
:::

::: example Gliding to the corners {#ex-corners}
Write a script that makes a sprite glide to a point near each corner of the stage in turn, taking 1 second for each, and then come back to the centre. Keep 40 steps away from the edges so the whole cat stays in view.

::: solution
The corners are at x = ±240 and y = ±180. Forty steps inside them gives x = ±200 and y = ±140.

```text
when green flag clicked
go to x: 0 y: 0
glide 1 secs to x: -200 y: 140
glide 1 secs to x: 200 y: 140
glide 1 secs to x: 200 y: -140
glide 1 secs to x: -200 y: -140
glide 1 secs to x: 0 y: 0
```

The cat visits the top left, top right, bottom right and bottom left, then returns home. The whole trip takes 5 seconds. The first block, `go to x: 0 y: 0`, makes sure the trip always starts from the centre, even if the cat was dragged somewhere else before the flag was clicked. Setting a sprite up at the start like this is a habit worth having: it is called **initialising**, and we will use it in every chapter.
:::
:::

A sprite's position is the position of its **centre** (for the cat, roughly its tummy). So a sprite at x = 240 is half off the stage. In fact Scratch will not let a sprite disappear completely: if you ask for `go to x: 400 y: 0`, it stops the sprite at the edge with a little of it still showing, so that you can always find it and drag it back.

::: quiz
The cat is at (0, 0) facing direction 90. Which single block moves it to (0, 60)?
- [ ] `move 60 steps`
- [ ] `change x by 60`
- [x] `change y by 60`
- [ ] `set x to 60`
::: solution
(0, 60) is straight above the centre: x stays 0 and y must go up by 60. `change y by 60` does exactly that. `move 60 steps` would move the cat the way it faces, which is right, so it would end at (60, 0); `change x by 60` and `set x to 60` also give (60, 0).
:::
:::

## The stage and its backdrops {#sec-backdrops}

Click the stage panel at the far right of the sprite pane. The code area now belongs to the stage. The Motion group is empty, because the stage cannot move, but the Looks group has blocks for backdrops: `switch backdrop to backdrop1` and `next backdrop`.

::: example A changing sky {#ex-backdrops}
You add three backdrops to the stage: **Morning**, **Afternoon** and **Night**, in that order. What does this stage script show when you click the green flag?

```text
when green flag clicked
switch backdrop to Morning
wait 2 seconds
next backdrop
wait 2 seconds
next backdrop
```

::: solution
The stage shows Morning straight away, then after 2 seconds Afternoon, then after 2 more seconds Night, and stays on Night. `next backdrop` moves to the next one in the list shown on the **Backdrops** tab, so the order of that list matters. The first block makes the story start in the morning every time, even if the project was left on Night last time: another example of initialising.
:::
:::

The same idea works for sprites: `switch costume to costume1` at the start of a script makes sure the sprite always begins in the same costume.

::: history
Scratch was made by the Lifelong Kindergarten group at the MIT Media Lab, a research laboratory in the United States, led by Mitchel Resnick, and it was launched to the public in 2007. Its name comes from the way DJs "scratch" records: they mix pieces of music together to make something new, and the Scratch team hoped that young people would mix pictures, sounds and code in the same way, and remix each other's projects. The ideas behind it go back to Logo, a language from 1967 in which children moved a "turtle" by giving it commands such as `forward 50` — which is why the figures in this chapter use a turtle. Scratch 3.0, released in 2019, is the version we use.
:::

## Try it yourself

**A treasure map.** On a sheet of paper, draw a rectangle for the stage and mark the centre (0, 0). Draw a line across and a line up through the centre, and write −240 and 240 at the ends of the line across, and −180 and 180 at the ends of the line up. Now hide three "treasures" on your map and write down their coordinates. Give the coordinates (not the map!) to a friend or grown-up, and see whether they can mark the same spots.

Then build it in Scratch. Choose a backdrop you like, and add a sprite such as a star. Write a script that starts the star at the centre and makes it glide to each of your three treasure points in turn, saying something at each one, for example `say Found one! for 1 seconds`. Watch the x and y under the stage as it moves. Does it go where your map says?

## Where this leads

You now know the parts of the editor, what sprites, costumes and backdrops are, and how x, y and direction say where a sprite is and where it is going. In [[scratch-programming/events-and-scripts]] we look at how scripts start — with the green flag, a key or a click — and how several scripts can run at once. In [[scratch-programming/loops]] we use `repeat` to walk shapes and make animations, and in [[scratch-programming/sensing-and-input]] we use `mouse x` and `mouse y` to make a sprite follow the pointer. The same x–y grid is used in maths for drawing graphs, and in [[turtle-graphics]] you will steer a turtle with Python.

::: summary
- The Scratch editor has a **block palette**, a **code area**, the **stage** and the **sprite pane**. The code area shows the scripts of the sprite (or stage) you have selected.
- A **sprite** is a character with its own scripts. It shows one **costume** at a time; the **stage** shows one **backdrop** at a time.
- In this course a script is written **one block per line**, with blocks inside a `repeat` or `if` moved two spaces to the right.
- Every point on the stage has **coordinates** (x, y). The centre is (0, 0); x runs from −240 to 240 (left to right) and y from −180 to 180 (bottom to top). Always x first.
- `go to x: y:` and `glide … secs to x: y:` use coordinates; `change x by` and `change y by` move across and up.
- **Direction** says where a sprite faces: 90 right, 0 up, 180 down, −90 left. `move … steps` goes forwards that way; turning changes only the direction.
- Start each script by putting sprites in their starting place, direction and costume (**initialising**).
:::

## Exercises

::: exercise Left or right, up or down {level=1}
A sprite runs `go to x: -100 y: 50`. Is it to the left or the right of the centre of the stage? Is it above or below the centre? How many steps away in each direction?

::: solution
x is −100, so the sprite is 100 steps to the **left** of the centre. y is 50, so it is 50 steps **above** the centre.
:::
:::

::: exercise Across the stage {level=1 check="480"}
How many steps is it from the left edge of the stage to the right edge? (Enter the number of steps.)

::: solution
The left edge is at x = −240 and the right edge at x = 240. From −240 to 0 is 240 steps, and from 0 to 240 is another 240 steps, so the stage is 240 + 240 = **480** steps wide.
:::
:::

::: exercise Face down {level=1}
Which number goes in `point in direction` to make a sprite face down the screen? And to face left?

::: solution
`point in direction 180` makes it face down. `point in direction -90` makes it face left. (Up is 0 and right is 90.)
:::
:::

::: exercise Four small steps {level=2 check="-80"}
A sprite starts at (−200, 0). This script runs:

```text
change x by 30
change x by 30
change x by 30
change x by 30
```

What is the sprite's x position at the end? (Enter x.)

::: solution
Each block adds 30 to x: −200 → −170 → −140 → −110 → **−80**. The y position stays 0, so the sprite ends at (−80, 0), still left of the centre but 120 steps further right than it started.
:::
:::

::: exercise Follow the cat {level=2}
The cat starts at (0, 0) facing direction 90. Where is it after this script? Which way is it facing?

```text
move 50 steps
turn ↺ 90 degrees
move 100 steps
```

::: solution
| block | x | y | direction |
|---|---|---|---|
| start | 0 | 0 | 90 |
| `move 50 steps` | 50 | 0 | 90 |
| `turn ↺ 90 degrees` | 50 | 0 | 0 |
| `move 100 steps` | 50 | 100 | 0 |

The cat is at **(50, 100)**, facing up (direction 0).
:::
:::

::: exercise Mix-up {level=2}
Mo wants the cat to stand near the top of the stage, in the middle. He writes `go to x: 150 y: 0`. Where does the cat go? What should he have written?

::: solution
x = 150 and y = 0 puts the cat 150 steps to the **right** of the centre, at the same height as the centre. Mo has swapped x and y. "Near the top, in the middle" means x = 0 and a big y, so he should write `go to x: 0 y: 150`.
:::
:::

::: exercise Turning right twice {level=3}
The cat starts at (0, 0) facing direction 90. Where is it after this script, and what direction number does Scratch show at the end?

```text
turn ↻ 90 degrees
move 100 steps
turn ↻ 90 degrees
move 50 steps
```

::: solution
| block | x | y | direction |
|---|---|---|---|
| start | 0 | 0 | 90 (right) |
| `turn ↻ 90 degrees` | 0 | 0 | 180 (down) |
| `move 100 steps` | 0 | −100 | 180 |
| `turn ↻ 90 degrees` | 0 | −100 | −90 (left) |
| `move 50 steps` | −50 | −100 | −90 |

The cat ends at **(−50, −100)**, below and to the left of the centre. Scratch shows the direction as **−90**: turning clockwise from 180 would give 270, but Scratch keeps directions between −179 and 180, and 270 and −90 both mean "facing left".
:::
:::

::: exercise A box of four points {level=3}
Write a script that starts a sprite at (−100, −100) and makes it glide, 1 second at a time, around the corners of a square that is 200 steps wide, ending where it began. Then write a second version that uses only `move`, `turn` and `point in direction` blocks (no coordinates after the first block).

::: solution
The square's corners are (−100, −100), (100, −100), (100, 100) and (−100, 100).

```text
when green flag clicked
go to x: -100 y: -100
glide 1 secs to x: 100 y: -100
glide 1 secs to x: 100 y: 100
glide 1 secs to x: -100 y: 100
glide 1 secs to x: -100 y: -100
```

With `move` and `turn`: start facing right, and turn anticlockwise at each corner.

```text
when green flag clicked
go to x: -100 y: -100
point in direction 90
move 200 steps
turn ↺ 90 degrees
move 200 steps
turn ↺ 90 degrees
move 200 steps
turn ↺ 90 degrees
move 200 steps
```

The second version jumps rather than glides, so it happens too fast to see; adding `wait 1 seconds` after each `move` lets you watch it. Notice how the same two blocks appear four times. In [[scratch-programming/loops]] we will make this script much shorter.
:::
:::

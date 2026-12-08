Look at a station departure board, a scoreboard at a football ground, or the clock on an oven. Many of them are made of nothing but small lights in rows and columns. Switch on the right lights and you get a number; switch on others and you get a letter or an arrow. Change which lights are on, quickly, and the words seem to slide along the board.

The micro:bit has a tiny board like this: 25 LEDs in a 5 × 5 square. That is not many, but it is enough for a smiley face, an arrow, a digit, or a word that scrolls past one letter at a time. In this chapter we learn to light the LEDs one by one, show pictures, numbers and text with a single block, and make animations with loops and pauses, using the `forever` and `repeat` loops you know from [[scratch-programming/loops]].

## Twenty-five lights {#sec-grid}

::: definition LED {#def-led}
An **LED** (light-emitting diode) is a small electronic light. It switches on and off almost instantly, uses very little electricity and lasts for many years. The micro:bit's display is a square of 25 red LEDs, each one switched on or off by the program.
:::

To light one LED, the program has to say **which** one. Just as squares on a chessboard or seats in a cinema have names, every LED on the micro:bit has an address made of two numbers.

::: definition LED coordinates {#def-coords}
Each LED has two **coordinates**, written (x, y):

- **x** is the column, counted **across** from the left: 0, 1, 2, 3, 4;
- **y** is the row, counted **down** from the top: 0, 1, 2, 3, 4.

The top-left LED is (0, 0), the top-right LED is (4, 0), the middle LED is (2, 2) and the bottom-right LED is (4, 4).
:::

Two things here are different from the Scratch stage. First, counting starts at **0**, not 1, so the last column is number 4. Second, y counts **downwards**: on the Scratch stage, a bigger y means higher up, but on the micro:bit a bigger y means lower down. Many screens count this way, because text is written from the top of a page down.

::: theorem Finding an LED {#thm-finding}
To find the LED at (x, y): start at the top-left corner, go **x steps right**, then go **y steps down**. To find the coordinates of an LED, count the columns to its left (that is x) and the rows above it (that is y).
:::

The Led group of blocks has four blocks for single LEDs:

| block | what it does |
|---|---|
| `plot x 2 y 2` | switches the LED at (2, 2) **on** |
| `unplot x 2 y 2` | switches the LED at (2, 2) **off** |
| `toggle x 2 y 2` | switches the LED at (2, 2) to the opposite: on if it was off, off if it was on |
| `point x 2 y 2` | a condition: **true** if the LED at (2, 2) is on, **false** if it is off |

An LED stays as it is until a block changes it. If you plot an LED and never unplot it, it stays on.

::: example A dice face {#ex-dice}
Which LEDs are on after this program runs? What does it look like?

```text
on start
  plot x 0 y 0
  plot x 4 y 0
  plot x 2 y 2
  plot x 0 y 4
  plot x 4 y 4
```

::: solution
Using [[#thm-finding]]:

- (0, 0): no steps right, no steps down — the top-left corner.
- (4, 0): 4 steps right, no steps down — the top-right corner.
- (2, 2): the middle.
- (0, 4): no steps right, 4 steps down — the bottom-left corner.
- (4, 4): the bottom-right corner.

Five LEDs are on: the four corners and the middle. It looks like the **five** on a dice.

```text
# . . . #
. . . . .
. . # . .
. . . . .
# . . . #
```

(In our pictures, `#` is an LED that is on and `.` is one that is off.)
:::
:::

::: widget pixels
image: 10001; 00000; 00100; 00000; 10001
palette: black; red
view: none
caption: The dice five from the example. Click LEDs to change it into the dice four, then into the dice six. For each LED you switch on, say its coordinates out loud: columns across from 0 on the left, rows down from 0 at the top.
:::

::: quiz
Which LED does `plot x 1 y 3` switch on?
- [ ] the LED in the second row from the top, fourth from the left
- [x] the LED in the second column from the left, fourth row from the top
- [ ] the LED in the first column, third row
- [ ] the LED in the bottom-left corner
::: solution
x = 1 means 1 step right from the left edge, which is the **second** column (the first is column 0). y = 3 means 3 steps down from the top, which is the **fourth** row. x always comes first and always means across.
:::
:::

## Pictures, numbers and words {#sec-pictures}

Lighting 25 LEDs one at a time would take a lot of blocks. The Basic group has blocks that set the whole display at once.

| block | what it shows |
|---|---|
| `show icon ♥` | a ready-made picture chosen from a menu: heart, smiley, sad face, tick, cross, arrows, animals… |
| `show leds` | your own picture: you click the LEDs on the block to choose which ones are lit |
| `show arrow North` | an arrow pointing in one of eight directions |
| `show number 7` | a number; a number with more than one digit scrolls across |
| `show string "Hello"` | text that scrolls across one letter at a time |
| `clear screen` | switches every LED off |

In our block lists, a `show leds` block is written with its picture underneath, one row per line:

```text
show leds
  . . . . .
  . # . # .
  . . . . .
  # . . . #
  . # # # .
```

This is a smiley face: two eyes in row 1 and a smile in rows 3 and 4.

::: example Showing a score {#ex-score}
What do you see when this program runs?

```text
on start
  show number 7
  pause (ms) 1000
  show number 42
  show string "Goal!"
```

::: solution
First the digit **7** appears. One digit fits on the display, so it stays still. After 1 second, **42** is shown: it does not fit, so the 4 scrolls in from the right and across, then the 2. Then **Goal!** scrolls past, letter by letter. When the text has finished scrolling, the display is left blank.

`show number` and `show string` wait until the scrolling is finished before the next block runs, so the 42 and the word never get mixed up.
:::
:::

A picture on 25 LEDs can be stored as 25 ones and zeros: 1 for on, 0 for off. Each row is 5 of these **bits**. This is exactly how computers store black-and-white pictures, which you can explore in [[binary-and-data/pixel-pictures]].

::: widget pixels
image: 00000; 01010; 00000; 10001; 01110
palette: black; red
view: bits
caption: The smiley face, with each row written as 5 bits beside it (1 = on, 0 = off). Design your own icon for a `show leds` block: a house, a letter, a rocket. Watch the bits change as you click. How many bits does the whole picture need?
:::

The brightness of the display can be changed too. `set brightness 255` makes the LEDs as bright as they go, `set brightness 128` about half as bright, and `set brightness 0` switches them off completely. Dimmer LEDs are kinder to the eyes in a dark room and make batteries last longer.

## Making things move {#sec-animation}

A cartoon is made of many still drawings shown one after another, each slightly different from the one before. Our eyes join them up and see movement. The micro:bit can do the same.

::: definition Animation and frame {#def-frame}
An **animation** is a series of pictures, called **frames**, shown one after another with a short **pause** after each one, so that something seems to move or change.
:::

::: algorithm Making an animation {#alg-animation}
1. Draw the frames on squared paper, a 5 × 5 square for each.
2. For each frame, add a `show leds` block (or `plot` and `unplot` blocks) followed by `pause (ms) …`.
3. Put the frames inside `repeat` to play them a number of times, or inside `forever` to play them for ever.
4. Test in the simulator. If it is too fast, make the pauses longer; if it is too slow, make them shorter.
:::

::: example A growing square {#ex-growing}
Write a program that shows a dot in the middle, then a small square around the middle, then a big square around the edge, over and over, with a fifth of a second for each frame.

::: solution
Three frames, each followed by a pause of 200 ms (a fifth of 1000 ms):

```text
forever
  show leds
    . . . . .
    . . . . .
    . . # . .
    . . . . .
    . . . . .
  pause (ms) 200
  show leds
    . . . . .
    . # # # .
    . # . # .
    . # # # .
    . . . . .
  pause (ms) 200
  show leds
    # # # # #
    # . . . #
    # . . . #
    # . . . #
    # # # # #
  pause (ms) 200
```

Played in a loop, the square seems to grow out from the middle like a ripple on a pond. Each `show leds` replaces the whole picture, so we do not need `clear screen` between the frames.
:::
:::

::: example Blinking a single LED {#ex-blink}
How long does this program take to finish?

```text
on start
  repeat 3 times
    plot x 2 y 2
    pause (ms) 250
    unplot x 2 y 2
    pause (ms) 250
```

::: solution
Plotting and unplotting one LED take almost no time, so only the pauses count. Each time round the loop: $250 + 250 = 500$ ms. The loop runs 3 times: $3 \times 500 = 1500$ ms, which is **1.5 seconds**. The middle LED blinks three times and the display is blank at the end.
:::
:::

In the flowchart below, a variable `t` adds up the time spent in pauses, and `led` is 1 when the middle LED is on and 0 when it is off. Each `repeat` loop is a counter going up and a question: "have we done it 3 times yet?"

::: widget flowchart
nodes: s,start,Start; c,process,count = 0; d,decision,count < 3?; p,process,Plot x 2 y 2 | led = 1; a,process,Pause 250 ms | t = t + 250; u,process,Unplot x 2 y 2 | led = 0; b,process,Pause 250 ms | t = t + 250; i,process,count = count + 1; e,stop,Stop
edges: s>c>d; d>p,Yes; p>a>u>b>i; i>d; d>e,No
vars: t = 0; led = 0
caption: The blinking program from the example as a flowchart. Step through it and watch `led` switch between 1 and 0 and `t` grow. What is `t` when the flowchart reaches Stop? Change the plan in your head: with pauses of 100 ms, what would `t` be?
:::

::: warning Frames too fast, or frames left behind
Two bugs appear in almost every first animation.

**No pause.** An animation made with `plot` and `unplot` and no `pause` runs through all its frames in a tiny fraction of a second, so you see only a blur or a faint glow. (`show leds` and `show icon` wait a short moment by themselves, but rarely as long as you want.) Give every frame its own pause, and remember that the pause counts in milliseconds: `pause (ms) 200`, not `pause (ms) 0.2`.

**Leftover LEDs.** `plot` switches an LED on, and it **stays on** until something switches it off. An animation made with `plot` alone leaves a trail of lit LEDs behind. Use `unplot` (or `clear screen`) to switch off the old position before you plot the new one. `show leds` and `show icon` do not have this problem: they set all 25 LEDs every time.
:::

## Loops that count {#sec-for}

MakeCode's Loops group has a block that repeats and **counts** at the same time:

```text
for index from 0 to 4
  plot x index y index
```

`index` is a **variable**, a named box holding a number, just like a variable in Scratch ([[scratch-programming/variables]]). The first time round the loop, `index` is 0; the next time 1; then 2, 3 and 4, and then the loop stops. So the program above plots (0, 0), (1, 1), (2, 2), (3, 3) and (4, 4): a **diagonal line** from the top-left corner to the bottom-right corner, with only one `plot` block.

::: example A falling raindrop {#ex-rain}
Describe what this program does.

```text
forever
  for index from 0 to 4
    plot x 2 y index
    pause (ms) 150
    unplot x 2 y index
```

::: solution
The `for` loop runs with `index` = 0, 1, 2, 3, 4. Each time, it lights the LED in column 2 and row `index`, waits 150 ms, and switches it off again. So a single dot appears at the top of the middle column and moves **down** one row at a time: (2, 0), (2, 1), (2, 2), (2, 3), (2, 4). After the bottom row, the `forever` loop starts the `for` loop again from the top. It looks like raindrops falling down the middle of the display, one after another.

Because each LED is unplotted before the next one is plotted, there is no trail. One drop falls in $5 \times 150 = 750$ ms.
:::
:::

::: quiz
How many LEDs are lit after this program runs?

```text
on start
  for index from 0 to 4
    plot x index y 0
  unplot x 2 y 0
```

- [ ] 0
- [ ] 1
- [x] 4
- [ ] 5
::: solution
The loop plots the whole top row: (0, 0), (1, 0), (2, 0), (3, 0), (4, 0), which is 5 LEDs. Then `unplot x 2 y 0` switches the middle one off, leaving **4**.
:::
:::

::: history
LEDs that give visible light were invented in 1962 by Nick Holonyak at the General Electric company in the United States. They were red, like the micro:bit's. For years LEDs were used as small indicator lights and in the glowing red digits of calculators and digital watches of the 1970s. Blue LEDs, which were much harder to make, arrived in the early 1990s thanks to Isamu Akasaki, Hiroshi Amano and Shuji Nakamura, who won the Nobel Prize in Physics for them in 2014. With red, green and blue LEDs together, any colour could be made, which led to LED televisions, phone screens and the bright white LED bulbs that now light many homes.
:::

## Try it yourself

**A flip book on the micro:bit.** On squared paper, draw four 5 × 5 frames of something moving: a fish swimming, a ball bouncing, a heart beating (small, big, small, big). Then build the animation with `forever`, four `show leds` blocks and four pauses. Try pauses of 100, 200 and 500 ms. Which looks best?

**A light show.** Use `for index from 0 to 4` to light the top row from left to right, one LED at a time, then the next row, and so on, until the whole display is lit. (Hint: put one `for` loop for x inside another for y. Give the second loop its own variable, for example `row`, using the menu on the variable in the `for` block.)

## Where this leads

In [[physical-computing/buttons-and-inputs]] the display shows things when a button is pressed, and keeps a score. In [[physical-computing/sensors]] we use the display to show sensor readings, including a bar graph. The way the micro:bit stores a picture as ones and zeros is explored in [[binary-and-data/pixel-pictures]], and making animations from frames is the heart of [[animations-and-games/animation-frames]].

::: summary
- The micro:bit display has 25 **LEDs**. Each has coordinates (x, y): x counts **across** from 0 on the left, y counts **down** from 0 at the top. The middle is (2, 2).
- `plot`, `unplot` and `toggle` change one LED; an LED stays as it is until a block changes it.
- `show icon`, `show leds` and `show arrow` set the whole display; `show number` and `show string` scroll when there is more than fits, and wait until they have finished.
- An **animation** is a series of frames, each followed by a **pause**. Pauses count in milliseconds.
- To move a dot, `unplot` the old position before you plot the new one, or the dot leaves a trail.
- `for index from 0 to 4` repeats 5 times, with `index` counting 0, 1, 2, 3, 4: handy for lines of LEDs.
:::

## Exercises

::: exercise Name the corner {level=1}
Which LED is at (4, 0)? Which LED is at (0, 4)?

::: solution
(4, 0) is 4 steps right and 0 steps down: the **top-right** corner. (0, 4) is 0 steps right and 4 steps down: the **bottom-left** corner.
:::
:::

::: exercise The middle and the edge {level=1}
Write the coordinates of (a) the middle LED; (b) the LED in the middle of the bottom row; (c) the LED in the middle of the left-hand column.

::: solution
(a) (2, 2). (b) The bottom row is y = 4, and its middle column is x = 2: (2, 4). (c) The left-hand column is x = 0, and its middle row is y = 2: (0, 2).
:::
:::

::: exercise On or off? {level=1 check="3"}
How many LEDs are lit after this program runs? (Enter the number.)

```text
on start
  plot x 0 y 0
  plot x 1 y 1
  plot x 2 y 2
  toggle x 1 y 1
  toggle x 3 y 3
```

::: solution
After the three plots, (0, 0), (1, 1) and (2, 2) are on. `toggle x 1 y 1` switches (1, 1) **off**, because it was on. `toggle x 3 y 3` switches (3, 3) **on**, because it was off. Lit: (0, 0), (2, 2), (3, 3) — **3** LEDs.
:::
:::

::: exercise A picture frame {level=2 check="16"}
Ava wants to light every LED round the edge of the display, using one `plot` block for each LED. How many `plot` blocks does she need? (Enter the number.)

::: solution
The top row and bottom row have 5 LEDs each: 10. The left and right columns have 5 each, but their top and bottom LEDs are already counted, so each adds 3 more: 6. Altogether $10 + 6 = 16$. (Another way: all 25 LEDs minus the 3 × 3 square of 9 inside: $25 - 9 = 16$.)
:::
:::

::: exercise How long does it take? {level=2 check="2500"}
How many milliseconds does this program take? Plotting and unplotting take no noticeable time. (Enter the number of milliseconds.)

```text
on start
  repeat 5 times
    plot x 2 y 2
    pause (ms) 200
    unplot x 2 y 2
    pause (ms) 300
```

::: solution
Each time round: $200 + 300 = 500$ ms. Five times round: $5 \times 500 = 2500$ ms, which is 2.5 seconds.
:::
:::

::: exercise The invisible raindrop {level=2}
Kai copies the raindrop from [[#ex-rain]] but types the pause in seconds, as he would in Scratch. He sees a faint, flickering line down the middle of the display and no drop falling. Find the bug and fix it.

```text
forever
  for index from 0 to 4
    plot x 2 y index
    pause (ms) 1
    unplot x 2 y index
```

::: solution
`pause (ms) 1` waits 1 **millisecond**, a thousandth of a second, not 1 second. The drop goes down the whole column in about 5 ms, hundreds of times every second, far too fast to see it move: our eyes see all five LEDs glowing faintly at once. Fix: use a longer pause, such as `pause (ms) 150`. (Kai probably wanted 1 second per row, `pause (ms) 1000`, but that makes a very slow raindrop.)
:::
:::

::: exercise The other diagonal {level=3}
Which LEDs does this program light? Draw the display. (The block `4 - index` is a subtraction block from the Math group.)

```text
on start
  for index from 0 to 4
    plot x index y (4 - index)
```

::: solution
| index | x | y = 4 − index |
|---|---|---|
| 0 | 0 | 4 |
| 1 | 1 | 3 |
| 2 | 2 | 2 |
| 3 | 3 | 1 |
| 4 | 4 | 0 |

It lights (0, 4), (1, 3), (2, 2), (3, 1), (4, 0): the diagonal from the **bottom-left** corner to the **top-right** corner.

```text
. . . . #
. . . # .
. . # . .
. # . . .
# . . . .
```
:::
:::

::: exercise A dot that leaves a trail {level=3}
Write a program that makes a dot travel along the top row from left to right, then makes the whole top row stay lit for 1 second, then clears the screen, again and again for ever. Use a `for` loop. Explain why the trail is wanted here.

::: solution
```text
forever
  for index from 0 to 4
    plot x index y 0
    pause (ms) 200
  pause (ms) 1000
  clear screen
```

Each time round the `for` loop, one more LED in the top row is plotted and **not** unplotted, so the lit part grows from the left: one LED, two, three… until all five are lit. This is the "trail" from the warning, but here it is what we want: it looks like a progress bar filling up. After the whole row has stayed lit for 1 second, `clear screen` switches it all off and the `forever` loop starts again.

Leaving out `unplot` is a bug in a moving-dot animation and a feature in a filling bar. The same block does different jobs in different programs.
:::
:::

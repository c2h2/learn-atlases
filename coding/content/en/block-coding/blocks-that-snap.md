Do you remember the floor robot? You pressed its arrow buttons, one press for each step, and then you pressed GO. The robot remembered your presses and did them all, in order.

Now imagine the robot is a little cat on a tablet or computer screen. There are no buttons to press on its back. Instead, there are coloured shapes at the bottom of the screen, a bit like jigsaw pieces. Each shape is one instruction. You drag the shapes out, push them together until they click, and the cat follows them. That is **block coding**, and in this lesson we make our very first block program.

## Blocks are instructions {#sec-blocks}

::: definition Block {#def-block}
A **block** is one instruction for the computer, drawn as a coloured piece that you can pick up and move. Its picture or its words tell you what it does.
:::

Here are some blocks you will meet soon. We write each one in words, so a grown-up can read them out:

| block | what the character does |
|---|---|
| `move right 3` | walks 3 squares to the right |
| `move left 1` | walks 1 square to the left |
| `hop` | jumps up and lands again in the same place |
| `say "Hello"` | shows "Hello" in a speech bubble |

::: definition Character {#def-character}
A **character** is a person, animal or thing on the screen that follows our blocks. A cat, a rocket or a dragon can all be characters.
:::

In a block app, the blocks you can choose from wait in a row or a box called the **palette** (say *PAL-it*). An artist's palette holds paints to choose from; a block palette holds blocks to choose from. Blocks of the same colour do the same kind of job: in many apps, blue blocks move the character and purple blocks change how it looks.

Many children of your age use a free app called **ScratchJr** (say *Scratch Junior*). The ideas in this course work in any block app, so if yours looks a little different, that is fine.

## Snapping blocks together {#sec-snap}

One block on its own does only one small thing. To make a character do more, we join blocks together. When you drag a block close to another one, it **snaps** on with a little jump, like two jigsaw pieces or two pieces of a toy train.

::: definition Script {#def-script}
A **script** is a row of blocks snapped together. The character does the blocks of the script one after another.
:::

In ScratchJr, scripts go from **left to right**, like the words in a sentence. In other apps they go from **top to bottom**. In this course we always write a script as a list, top to bottom, one block on each line:

```text
move right 2
hop
say "Hello"
```

Read it like this: "First move right 2. Then hop. Then say Hello."

::: theorem Blocks run in order {#thm-order}
When a script runs, the character does the first block, then the next one, then the next, until it reaches the last block. It never skips a block, and it never jumps ahead.
:::

::: proof
The computer cannot guess which block we meant to come first. So it does the only thing it can: it starts at the beginning of the row and works its way along, one block at a time. That is exactly how the floor robot used its memory.
:::

::: example Read a script out loud {#ex-read}
The cat stands in the middle of the screen. What does it do with this script?

```text
move right 2
hop
move left 2
```

::: solution
We read the blocks in order and point at the screen as we go.

1. `move right 2`: the cat walks 2 squares to the right.
2. `hop`: the cat jumps up and lands on the same square.
3. `move left 2`: the cat walks 2 squares to the left.

Two squares right and then two squares left: the cat ends up **back where it started**. It went for a little walk, did a jump and came home.
:::
:::

## Numbers on blocks {#sec-numbers}

Some blocks have a little number on them. You can tap the number and change it. On a moving block, the number says **how many squares** to go.

With the floor robot, going 3 squares forward took three presses: ↑ ↑ ↑. On the screen it takes only one block, `move right 3`. The number does the counting for us.

::: example From buttons to blocks {#ex-buttons}
Mia's floor-robot program was ↑ ↑ ↑ ↑. Her robot started facing right, so it went 4 squares to the right. Which one block makes a cat on the screen do the same?

::: solution
Four presses of ↑ means 4 squares, and the robot was facing right. So the block is

```text
move right 4
```

One block with the number 4 does the job of four button presses.
:::
:::

::: example Not quite far enough {#ex-short}
A tree is 5 squares to the right of the cat. Leo wants the cat to walk to the tree. He snaps together:

```text
move right 2
move right 2
```

Does the cat reach the tree? How could Leo fix it?

::: solution
The cat walks 2 squares, then 2 more. That is 2 + 2 = 4 squares, so it stops **one square before** the tree.

There are two good fixes:

- change the second number to 3, so the cat walks 2 + 3 = 5 squares; or
- use just one block, `move right 5`.

Both work. The one-block script is shorter and easier to read.
:::
:::

In the picture below, the blue robot is our character. Each button adds a block to its script. The robot is facing right, so **↑ forward** moves it one square to the right, just like `move right 1`.

::: widget gridrobot
cols: 6
rows: 3
start: 1, 2, E
goal: 6, 2
editor: true
caption: Build a script that takes the robot to the flag. Each tap of ↑ forward adds one block to the script on the right. Count the squares first. How many blocks did you need? Press Run to test it, and Undo if you added one too many.
:::

## Tap to run {#sec-run}

How do we make the script go? In most block apps you can **tap the script** (or click it with the mouse) and the character does it straight away. In the next lesson we will meet a special block that starts a script for us.

You can also tap one block on its own to see what it does. This is a great way to find out about a block you have not used before: tap it, watch, and say what happened.

::: example Same blocks, different order {#ex-swap}
Here are two scripts with the same two blocks. What is different when they run?

```text
say "Bye"
move right 3
```

```text
move right 3
say "Bye"
```

::: solution
In the first script the cat says "Bye" **first**, and then walks away. In the second script the cat walks away first and says "Bye" when it gets there. The blocks are the same, but the order is different, so what happens is different. That is [[#thm-order]] at work.
:::
:::

Before you tap a script, try to say what the character will do. Then tap it and watch. Were you right?

::: widget gridrobot
cols: 6
rows: 3
start: 1, 2, E
program: forward 3; back 1; forward 2
caption: This script uses ↓ back, which moves the robot one square backwards, to the left. Point to the square where you think the robot will stop. Then press Run. Press Step to watch one block at a time.
:::

::: quiz
What happens when a script runs?
- [ ] The character does the blocks in any order it likes.
- [x] The character does the blocks one at a time, from the first to the last.
- [ ] The character does only the last block.
::: solution
Blocks always run in order, from the first block to the last. If we want something to happen first, we put its block first.
:::
:::

::: warning A block that is not snapped on
Sometimes a block looks as if it is in the script, but it has not clicked on. There is a little gap. When the script runs, the character **does not do** that block, because it is not part of the script. If something is missing when your script runs, look closely for a gap and push the block until it snaps.
:::

::: intuition For the grown-up
Block coding removes typing and spelling from programming, so young children can concentrate on the real ideas: a program is a **sequence** of instructions, the computer follows it exactly and in order, and changing the order changes the result. The blocks are shaped so that only sensible joins are possible, which means fewer errors that have nothing to do with thinking. Let your child hold the tablet or mouse. Your job is to ask "What will it do?" before each tap, and "Was that what you wanted?" afterwards.
:::

::: history
ScratchJr came out in **2014**. It was made by **Marina Umaschi Bers** and her team at Tufts University in the United States, working with **Mitchel Resnick**'s group at the MIT Media Lab, who had made Scratch for older children. The team wanted children who cannot read yet to be able to program, so ScratchJr's blocks show pictures instead of words.
:::

## Try it yourself

**Paper blocks.** Cut some strips of card. On each, draw an arrow or a picture: an arrow pointing right with a number, a jumping frog for `hop`, a speech bubble for `say`. Lay three or four cards in a row on the table: that is your script. A grown-up is the character and does exactly what the cards say, in order, from the first card to the last. Now swap two cards. Does the grown-up do something different?

**Explore the palette.** If you have a block app, open it with a grown-up. Tap each blue block one at a time and say what it does. Then snap three blocks together and tap the script.

## Where this leads

In [[block-coding/start-with-an-event]] we meet the green flag and other ways to start a script. In [[block-coding/moving-characters]] we move characters up, down, left and right and turn them around. Older children use the same ideas, with more blocks, in [[scratch-programming]].

::: summary
- A **block** is one instruction, drawn as a coloured piece you can move.
- A **character** is the person, animal or thing on the screen that follows the blocks.
- A **script** is a row of blocks snapped together. It is a program.
- Blocks run **in order**, one at a time, from the first to the last.
- A number on a block can say how many squares to move: `move right 3` is one block, not three.
- A block that is not snapped on is not part of the script, so it does not run.
:::

## Exercises

::: exercise What is a block? {level=1}
In your own words, what is a block?

::: solution
A block is one instruction for the computer, shown as a coloured piece we can move and snap to other blocks. Any answer that says "one instruction" or "one thing for the character to do" is right.
:::
:::

::: exercise Count the blocks {level=1 check="3"}
How many blocks are in this script? (Enter the number.)

```text
move right 1
hop
say "Hi"
```

::: solution
**3** blocks: one on each line.
:::
:::

::: exercise Which comes first? {level=1}
In the script `hop`, `move left 2`, does the cat hop first or move first?

::: solution
It **hops first**, because `hop` is the first block. Then it moves 2 squares to the left.
:::
:::

::: exercise One block instead of four {level=2}
Sami's script is `move right 1`, `move right 1`, `move right 1`, `move right 1`. Write one block that does the same.

::: solution
`move right 4`. Four moves of 1 square are 4 squares in all.
:::
:::

::: exercise Back home {level=2}
The cat runs `move left 3`. Which one block brings it back to where it started?

::: solution
`move right 3`. It went 3 squares left, so it must go 3 squares right to get back.
:::
:::

::: exercise Away from the screen: be the character {level=2}
Make three paper blocks: `move right 2` (two big steps to the right), `hop` and `say "Ta-da!"`. A grown-up puts them in a row, and you do them in order. Then you put them in a different order and the grown-up does them. How many different orders can you find?

::: solution
There are **6** different orders of three cards (hop–move–say, hop–say–move, move–hop–say, move–say–hop, say–hop–move, say–move–hop). Finding 3 or 4 of them is already good work. Notice that in every order the character ends up 2 steps to the right; what changes is *when* it hops and *when* it says "Ta-da!".
:::
:::

::: exercise The missing block {level=3}
The cat should walk 6 squares to the right and then hop. The grown-up sees this script:

```text
move right 4
hop
```

and a loose block, `move right 2`, lying nearby without snapping on. What does the cat do? How do you fix it?

::: solution
The loose block is not part of the script, so the cat walks only **4** squares and hops there. To fix it, snap `move right 2` in between `move right 4` and `hop`:

```text
move right 4
move right 2
hop
```

Now it walks 4 + 2 = 6 squares and then hops. (Changing the first block to `move right 6` and throwing away the loose block works too.)
:::
:::

::: exercise Where does it stop? {level=3 check="1"}
The cat starts next to a flower. It runs this script:

```text
move right 3
move left 1
move right 2
move left 3
```

How many squares to the right of the flower does it stop? (Enter the number.)

::: solution
Follow it with a finger: 3 squares right, back 1 (now 2 right), 2 more right (now 4 right), back 3 (now **1** right). The cat stops **1** square to the right of the flower.
:::
:::

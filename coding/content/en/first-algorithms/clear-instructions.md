Here is a game to play with a grown-up. You give the orders, and the grown-up must do **exactly** what you say. Nothing more, nothing less.

Say: "Draw a face." Your grown-up draws a tiny circle in the corner of the page. That is a face? It has no eyes! Now say: "Make a face." The grown-up pulls a funny face at you. That was not what you meant either!

The grown-up did what you *said*, not what you *meant*. In this lesson we learn to give instructions that are so clear that nobody can get them wrong. This is the very first skill of every computer programmer.

## What is an instruction? {#sec-instruction}

::: definition Instruction {#def-instruction}
An **instruction** tells someone to do one thing. "Clap your hands" is an instruction.
:::

When we give a few instructions one after another, we get a **list of instructions**. We say them in order, from the top to the bottom. The person following them does the first one, then the next one, and so on, until there are no more.

Here is a list of instructions for a game:

```text
stand up
clap your hands
touch your nose
sit down
```

Try it! Did you do all four things, one at a time?

::: definition Clear instruction {#def-clear}
An instruction is **clear** when there is only one way to follow it. A **vague** instruction can be followed in lots of ways, so the person might not do what you wanted.
:::

"Draw a face" is vague. A big face or a small one? Happy or sad? With ears or without? A clear list says each part:

::: example Drawing a face {#ex-face}
Write clear instructions for drawing a happy face.

::: solution
We think about each part of the face, one at a time.

```text
draw a big circle in the middle of the page
draw a small dot inside the circle, near the top on the left
draw a small dot inside the circle, near the top on the right
draw a smile under the two dots
```

Now each instruction says **what** to draw (a circle, a dot, a smile), **how big** (big or small) and **where** (in the middle, near the top, under the dots). Your grown-up can still draw it in their own way, but it will be a happy face every time.
:::
:::

## Saying exactly what you mean {#sec-exactly}

People are good at guessing. If you say "Pass the thing", a friend may look where you are pointing and pass the cup. A **robot** cannot guess. A robot is a machine that follows instructions. It does what the instructions say, even when that is silly.

::: theorem A robot does what you say {#thm-say}
A robot does exactly what the instructions say. It does not know what you meant, so the instructions must say everything.
:::

::: proof
A robot has no idea what you want. It only has the words of the instruction. If the words can be followed in a silly way, the robot may follow them in that silly way, so we must choose words that can only be followed in the right way.
:::

::: example Building a tower {#ex-tower}
Ali has three blocks: a red one, a blue one and a yellow one. He tells his dad: "Build a tower." Dad puts the blocks in a row on the floor, side by side. Is that a tower? What should Ali say instead?

::: solution
A row is not a tower, but Ali's words did not say "on top". Here is a clear list:

```text
put the red block on the table
put the blue block on top of the red block
put the yellow block on top of the blue block
```

Each instruction says which block and where it goes. Now there is only one way to follow them, and the tower is red at the bottom, blue in the middle and yellow at the top.
:::
:::

::: example The missing step {#ex-missing}
Here are Mia's instructions for brushing teeth. Something is missing. What goes wrong?

```text
pick up your toothbrush
brush your teeth
rinse your mouth
```

::: solution
There is no toothpaste! Mia knows that you always put toothpaste on, so she forgot to say it. A person who follows the list exactly will brush with a dry brush. The fixed list has a new step:

```text
pick up your toothbrush
put a little toothpaste on the brush
brush your teeth
rinse your mouth
```

Steps that "everyone knows" are the easiest ones to forget.
:::
:::

::: warning "They know what I mean!"
When we give instructions, we can see the picture in our head, so we think the other person can see it too. They cannot. A robot certainly cannot. Before you say "done", read your list again and ask: "Could someone follow this in a silly way?" If the answer is yes, add more words.
:::

::: intuition For the grown-up
In the game, please be a perfectly literal follower. Do exactly what the words say, even if you know what your child meant, and say out loud what you are doing ("You said put the block down, so I am putting it on the floor"). Children quickly enjoy catching the gap between what they meant and what they said, and that gap is exactly what programmers spend their working lives closing. Computers have no common sense to fill it in.
:::

## Talking to a robot {#sec-robot}

Our robot lives on a grid of squares. It understands only three instructions:

- `forward` means go to the next square, in the way you are facing. `forward 3` means do that three times.
- `turn left` means turn to face your left, but stay on the same square.
- `turn right` means turn to face your right, but stay on the same square.

The robot in the picture is the blue square. The point of its triangle shows which way it is facing. It starts at the bottom on the left, facing right.

::: example Get to the flag {#ex-flag}
The flag is in the top right corner of a grid with 4 columns and 3 rows. Plan a list of instructions to get there.

::: solution
We follow the robot with a finger, one square at a time.

1. The robot faces right. It needs to go right 3 squares to reach the corner: `forward 3`.
2. Now the flag is above it. The robot faces right, so it turns to its left to face up: `turn left`.
3. Two more squares up: `forward 2`.

```text
forward 3
turn left
forward 2
```

The robot stops on the flag.
:::
:::

Now you try. Use the buttons to add instructions. On the buttons, *left* means `turn left` and *right* means `turn right`. Press play to watch.

::: widget gridrobot
cols: 4
rows: 3
start: 1, 3, E
goal: 4, 1
editor: true
caption: Add instructions with the buttons, then press play. Can you reach the flag? If the robot goes the wrong way, press Clear and try again. Can you find a different list that also works?
:::

::: algorithm Playing robot {#alg-robot}
1. One person is the robot. The other is the programmer.
2. The programmer says one instruction.
3. The robot does exactly that instruction, and nothing else.
4. If the robot does not understand, it says "I do not understand" and waits.
5. Go back to step 2 until the robot reaches the goal.
:::

::: quiz
The robot is facing right. The flag is 2 squares in front of it. Which list gets the robot onto the flag?
- [ ] `turn left`, then `forward 2`
- [x] `forward 2`
- [ ] `forward 3`
::: solution
The flag is straight in front, so the robot does not need to turn. `forward 2` moves it exactly two squares. `forward 3` goes one square too far.
:::
:::

## Clear pictures {#sec-pictures}

Instructions can also make a picture. This grid has 3 rows and 3 columns of squares.

::: example Follow the colouring instructions {#ex-colour}
Colour squares on a grid with 3 rows and 3 columns:

```text
colour every square in the top row
colour the middle square of the middle row
colour the middle square of the bottom row
```

What shape do you get?

::: solution
The top row gives a line across the top. The two middle squares make a line going down from the middle of it. The shape is the letter **T**.

The instructions are clear because they say which row and which square every time. "Colour some squares at the top" would be vague: how many? which ones?
:::
:::

::: widget pixels
width: 3
height: 3
palette: white; blue
image: 111; 010; 010
view: none
caption: This is the T from the example. Click squares to change them. Make a new letter, then tell a grown-up how to draw it without showing them. Did they get your letter?
:::

::: history
About 180 years ago, in **1843**, a woman called **Ada Lovelace** wrote about a calculating machine that her friend **Charles Babbage** had planned. She explained that the machine could not think up anything by itself: it could only do what people knew how to tell it to do. Every computer today is the same. It needs clear instructions for everything.
:::

## Try it yourself

**Back to back.** Sit back to back with a grown-up. You have a simple drawing (a house, a boat, a snowman). The grown-up has a blank page. Tell them how to draw your picture without letting them see it. Then put the two drawings side by side. Which instructions worked? Which ones were vague? Swap places and play again.

**Be a robot.** Put a toy on the floor a few steps away. Your grown-up is the robot and stands still. Guide them to the toy using only "forward 1 step", "turn left" and "turn right". Count how many instructions you needed.

## Where this leads

In [[first-algorithms/algorithms-everywhere]] we give our lists of instructions a special name, and find them all around us. Clear instructions are also the start of [[floor-robots]], where you program a real robot to move around a grid.

::: summary
- An **instruction** tells someone to do one thing.
- A **clear** instruction can only be followed in one way; a **vague** one can be followed in lots of ways.
- Say what to do, how much and where.
- A robot does exactly what you say, not what you mean.
- Steps that "everyone knows" are the easiest ones to forget.
- Read your instructions again and ask: could someone follow this in a silly way?
:::

## Exercises

::: exercise Which is clearer? {level=1}
Which instruction is clearer, and why?

1. "Draw a sun."
2. "Draw a yellow circle at the top of the page, with short lines all round it."

::: solution
The second one. It says the colour (yellow), the shape (a circle with short lines), and where it goes (at the top of the page). "Draw a sun" could be a tiny sun, a black sun, or a sun at the bottom of the page.
:::
:::

::: exercise What is missing? {level=1}
These instructions are for putting on a coat. Which step is missing?

```text
take your coat off the hook
do up the zip
```

::: solution
The coat never goes on! Between the two steps we need "put your arms in the sleeves". A good way for your child to see this is to act out the list exactly: hold the coat and try to do up the zip.
:::
:::

::: exercise How far forward? {level=1 check="3"}
The robot is facing right. The flag is on the same row, 3 squares to its right. How many squares must the robot go forward? (Enter the number.)

::: solution
**3**. The robot is already facing the flag, so `forward 3` is enough. Count the squares with a finger, starting from the square next to the robot.
:::
:::

::: exercise Steps to the door {level=2}
Away from the screen. Stand somewhere in your home. Count your steps to the nearest door, and write (or say) instructions to get there, such as `forward 4`, `turn right`, `forward 2`. Then a grown-up follows your instructions exactly. Do they reach the door?

::: solution
Answers depend on the room. Check that every instruction says how many steps, and that each turn is "turn left" or "turn right", not "go round there". If the grown-up ends up in the wrong place, look together for the step that was wrong or vague: most often a number of steps is off by one, or a turn was the wrong way. Steps of a grown-up and a child are different lengths, so the same person should count and follow.
:::
:::

::: exercise A new route {level=2}
A grid has 4 columns and 3 rows. The robot starts in the bottom left square, facing right. The flag is in the top row, in the third column. Write a list of instructions to get there. You can test it in the robot picture in this lesson.

::: solution
One answer:

```text
forward 2
turn left
forward 2
```

`forward 2` takes the robot to the third column. It turns left to face up, and `forward 2` takes it to the top row. Another answer that works: `turn left`, `forward 2`, `turn right`, `forward 2`.
:::
:::

::: exercise A letter from instructions {level=2}
On a grid with 3 rows and 3 columns, follow these instructions:

```text
colour every square in the left column
colour every square in the bottom row
```

Which letter do you get?

::: solution
The letter **L**: a line down the left side and a line along the bottom. You can make it in the pixel picture above by clicking squares.
:::
:::

::: exercise Round the wall {level=3 check="5"}
A grid has 4 columns and 3 rows. The robot starts in the bottom left square, facing right. The flag is in the bottom right square, but there is a wall in the third square of the bottom row, so `forward 3` will bump into it. Here is a route that goes round the wall:

```text
turn left
forward 1
turn right
forward 3
turn right
forward 1
```

Follow it with your finger. How many squares does the robot move along, in total? (Enter the number; turns do not count.)

::: solution
The robot turns to face up and moves 1 square to the middle row. It turns right and moves 3 squares along the middle row, passing above the wall, to the last column. It turns right to face down and moves 1 square onto the flag. That is $1 + 3 + 1 = 5$ squares.
:::
:::

::: exercise Fix the tower {level=3}
Ben says: "Put the blocks on each other." He has a green block, a red block and a blue block. Write clear instructions so that the tower has green at the bottom and blue at the top. Then think of one silly way a grown-up could follow Ben's words.

::: solution
```text
put the green block on the table
put the red block on top of the green block
put the blue block on top of the red block
```

A silly way to follow "put the blocks on each other": put one block on top of another and leave the third on the floor, or build the tower in any colour order. Ben's words did not say how many blocks or which order. Praise any answer that names each block and says "on top of".
:::
:::

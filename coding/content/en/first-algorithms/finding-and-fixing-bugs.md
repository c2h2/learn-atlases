Mo wrote an algorithm for making a jam sandwich and read it out to his grandma.

```text
take two slices of bread
spread jam on the plate
put the other slice on top
```

Grandma followed it exactly. She spread jam all over the plate! Mo laughed, then he looked at his list again. "Oops. I meant *spread jam on the bread*."

Everybody makes mistakes when they write instructions, even grown-ups, even people whose job is writing programs for computers. The trick is not to be perfect. The trick is to find the mistake and fix it. In this lesson you become a mistake detective.

## What is a bug? {#sec-bug}

::: definition Bug {#def-bug}
A **bug** is a mistake in an algorithm. Because of the bug, the algorithm does not do the job it should.
:::

::: definition Debugging {#def-debugging}
**Debugging** means finding the bugs in an algorithm and fixing them.
:::

So Mo's sandwich algorithm had a bug: one step said "the plate" instead of "the bread". Mo found it and fixed it. Mo was **debugging**.

Bugs are nothing to be sad about. Every programmer in the world finds bugs every single day. Finding one means you are getting closer to an algorithm that works.

## Four kinds of bug {#sec-kinds}

Most bugs are one of four kinds. Knowing them helps you to look for them.

::: theorem Four kinds of bug {#thm-kinds}
A bug in a list of steps is usually one of these:

1. a **wrong step**: a step says the wrong thing;
2. a **missing step**: a step that should be there has been left out;
3. an **extra step**: there is a step that should not be there;
4. steps in the **wrong order**.
:::

::: proof
An algorithm is just a list of steps, so there are only a few ways for the list to be wrong. A step in the list can be wrong, or should not be there at all. A step that is not in the list may be needed. Or all the right steps are there but in the wrong places. Those are the four kinds.
:::

::: example What kind of bug? {#ex-kinds}
Each of these algorithms has one bug. What kind is it?

1. Put on your socks. Put on your shoes. Put on your socks.
2. Turn on the tap. Wet your hands. Rinse off the soap. Turn off the tap. Dry your hands.
3. Get into the bath. Fill the bath with water.

::: solution
1. An **extra step**: the second "put on your socks" should not be there. Socks on top of shoes again!
2. A **missing step**: there is no "put soap on your hands" before rinsing it off.
3. **Wrong order**: the bath should be filled before you get in, or you sit in an empty bath and then get water poured on you.
:::
:::

::: quiz
Ella's algorithm says "Brush your hair with a toothbrush." What kind of bug is it?
- [x] A wrong step
- [ ] A missing step
- [ ] Steps in the wrong order
::: solution
The step is there and in a sensible place, but it says the wrong thing: it should say "hairbrush". That is a wrong step.
:::
:::

## How to find a bug {#sec-find}

How do we find a bug? We **test** the algorithm: we follow it exactly and watch what happens. If the job does not get done, there is a bug somewhere.

::: algorithm Debugging {#alg-debug}
1. **Test:** follow the algorithm exactly, one step at a time.
2. If the job is done, stop. The algorithm works!
3. If not, find the **first** step where things go wrong.
4. Decide what kind of bug it is, and fix it.
5. Go back to step 1 and test again.
:::

Step 3 says the **first** step that goes wrong. Once one thing has gone wrong, everything after it can look wrong too, even when those steps are fine. So we start at the top and find the very first problem.

::: example The robot bumps {#ex-bump}
This robot should go round the wall to reach the flag in the bottom right corner. The programmer wrote:

```text
turn left
forward 2
forward 4
turn right
forward 2
```

Test it in the picture below. What is the bug?

::: solution
We follow the steps.

1. `turn left`: the robot faces up. Good.
2. `forward 2`: the robot goes up two squares, above the wall. Good.
3. `forward 4`: the robot is still facing up! It goes up one more square to the top row and then bumps into the edge of the grid.

Step 3 is the first step that goes wrong. But `forward 4` is right: the robot does need to go 4 squares along the top of the wall. The robot is facing the wrong way, because it never turned. The bug is a **missing step**: `turn right` before `forward 4`. The `turn right` that is already there, after `forward 4`, then makes the robot face down for the last two squares. The fixed algorithm:

```text
turn left
forward 2
turn right
forward 4
turn right
forward 2
```

Test it again: the robot goes up 2, along 4 and down 2, onto the flag.
:::
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 5, 4
walls: 3,3; 3,4
program: left; forward 2; forward 4; right; forward 2
editor: true
caption: Press play and watch where the robot bumps. Then press Clear and build the fixed algorithm with the buttons. Test it: does the robot reach the flag now?
:::

::: warning Fix, then test again
After you fix a bug, always test the whole algorithm again. Sometimes there was a second bug hiding behind the first one, and you could not see it because things had already gone wrong. Sometimes a fix makes a new bug. Only a test tells you that the algorithm really works.
:::

::: example One too far {#ex-far}
A robot is in the left corner of a grid with 4 columns and only 1 row, facing right. The flag is at the other end. The program is `forward 4`. The robot bumps into the edge. Fix it.

::: solution
Count the squares with a finger: the robot is in the first column, and the flag is in the fourth. That is 3 squares away, not 4. The bug is a **wrong step**: the number should be 3. The fixed program is `forward 3`.

This is one of the most common bugs of all: counting the square the robot is already on. Always start counting at the **next** square.
:::
:::

## Bugs in pictures {#sec-pictures}

::: example The letter E {#ex-letter}
On a grid that is 3 squares wide and 5 squares tall, Zara's algorithm says:

```text
colour the left column
colour the top row
colour the middle row
colour the bottom row
```

Her friend followed it and the picture below came out. What went wrong?

::: solution
The picture has the left column, the top row and the bottom row, but the middle row is missing. Her friend left out a step. That bug is in the *following*, not in the algorithm: Zara's algorithm is fine. Click the two empty squares in the middle row to finish the E.

Testing finds the bug, wherever it is. Sometimes the algorithm is wrong, and sometimes the person (or the machine) following it made a mistake.
:::
:::

::: widget pixels
width: 3
height: 5
palette: white; teal
image: 111; 100; 100; 100; 111
view: none
caption: This should be the letter E. Click the squares to fix the picture. Then make a picture with a bug for your grown-up to find.
:::

::: intuition For the grown-up
How you react to a bug matters more than anything else in this lesson. Say "Ooh, a bug! Let's find it" in the voice you would use for a treasure hunt. Make bugs yourself on purpose, and let your child catch them. The debugging steps in [[#alg-debug]] (test, find the first thing that goes wrong, fix it, test again) are exactly what professional programmers do, and children who learn early that mistakes are normal and fixable become confident programmers.
:::

::: history
People called mistakes in machines "bugs" long before computers. Then, in **1947**, the team working on a big early computer called the **Harvard Mark II** found that it had stopped working properly. Inside, stuck in one of its parts, was a real moth! They taped the moth into their notebook and wrote "first actual case of bug being found". The computer scientist **Grace Hopper** worked with that team, and she loved telling the story. The notebook, with the moth still in it, is kept in a museum.
:::

## Try it yourself

**Bug hunt.** A grown-up acts out an everyday algorithm, such as making a drink or getting ready for bed, with one bug in it on purpose. Shout "Bug!" when you spot it, say what kind of bug it is and how to fix it.

**Robot debugging.** Play robot again, like in [[first-algorithms/clear-instructions]]. Write a route to a toy on a piece of paper, then test it with your grown-up as the robot. If they do not reach the toy, find the first step that went wrong, fix it, and test again.

## Where this leads

Next, in [[first-algorithms/repeating-patterns]], we look for steps that happen again and again. You will debug robot routes in [[floor-robots/robot-challenges]], and debugging comes back in every programming course after that.

::: summary
- A **bug** is a mistake in an algorithm. **Debugging** means finding bugs and fixing them.
- Most bugs are a wrong step, a missing step, an extra step, or steps in the wrong order.
- **Test** an algorithm by following it exactly.
- Look for the **first** step where things go wrong.
- After fixing a bug, test the whole algorithm again.
- Everyone makes bugs. Finding them is part of the job.
:::

## Exercises

::: exercise Coat on {level=1}
Find the bug and fix it:

```text
put on your coat
take your coat off the hook
```

::: solution
The steps are in the **wrong order**. The coat must come off the hook before you can put it on: "Take your coat off the hook. Put on your coat."
:::
:::

::: exercise Name the bug {level=1}
What kind of bug is in each list?

1. Open the book. Read the book. Read the book. Close the book. (The book should be read once.)
2. Put the cup on the table. Pour the juice onto the floor.

::: solution
1. An **extra step**: one "read the book" is too many.
2. A **wrong step**: it should say "into the cup", not "onto the floor".
:::
:::

::: exercise The right number {level=1 check="3"}
A robot faces right. The flag is in the same row, three squares in front of it, at the edge of the grid. The program is `forward 4`, and the robot bumps into the edge. Which number should replace the 4? (Enter the number.)

::: solution
**3**. Start counting at the square next to the robot: one, two, three. Then the robot stops on the flag.
:::
:::

::: exercise Short of the flag {level=2}
A grid has 4 columns and 3 rows. The robot starts in the bottom left square, facing right. The flag is in the top right corner. This program stops one square too early. Find the bug and fix it.

```text
turn left
forward 2
turn right
forward 2
```

::: solution
Follow it: the robot faces up, goes up 2 squares to the top row, turns right, and goes 2 squares along, to the third column. The flag is in the fourth column. The last step is a **wrong step**: it should be `forward 3`. Test the fix: up 2 and along 3 ends on the flag.
:::
:::

::: exercise Butter on the floor {level=2}
Find the bug, say what kind it is, and fix it:

```text
take a slice of bread
put it on a plate
spread butter on the floor
eat the bread
```

::: solution
A **wrong step**: "spread butter on the floor" should be "spread butter on the bread".
:::
:::

::: exercise Grown-up's turn {level=2}
Away from the screen. A grown-up writes or says an algorithm for a job you know (washing hands, setting the table, putting on shoes) with one bug in it. Find the bug, name its kind, and fix it. Then swap: you make the buggy algorithm.

::: solution
For the grown-up: good bugs to try are a missing step (no soap), an extra step (putting on two pairs of socks), a wrong step (a fork in the cup) and two steps swapped (dry hands before rinsing). Ask your child to say which of the four kinds it is. When your child makes a bug for you, be a careful tester: follow it exactly and find the first step that goes wrong.
:::
:::

::: exercise Two bugs {level=3 check="2"}
A grid has 5 columns and 3 rows. The robot starts in the bottom left square, facing right. It should go 2 along, collect the star 2 squares above that, and finish on the flag in the top right corner. The program is:

```text
forward 2
turn right
forward 2
turn right
forward 3
```

Test it, fix the first bug, then test again. How many bugs did you fix? (Enter the number.)

::: solution
First test: `forward 2` is fine. `turn right` makes the robot face **down**, and `forward 2` bumps into the bottom edge. Bug 1 is a wrong step: it should be `turn left`.

Test again with that fix: forward 2, turn left (face up), forward 2 (onto the star), turn right (face right), `forward 3`: the robot goes 2 squares onto the flag and then bumps into the right edge. Bug 2 is a wrong number: it should be `forward 2`.

The fixed program is `forward 2`, `turn left`, `forward 2`, `turn right`, `forward 2`, and there were **2** bugs. The second one could only be seen after the first one was fixed.
:::
:::

::: exercise Count the bugs {level=3 check="3"}
Here is Leo's algorithm for going to bed. How many bugs can you find? (Enter the number.)

```text
brush your teeth with your hairbrush
get into bed
put on your pyjamas
read a story
read a story
turn off the light
```

Leo wants one story only.

::: solution
**3** bugs:

1. "Brush your teeth with your hairbrush" is a **wrong step**: it should be a toothbrush.
2. "Get into bed" and "put on your pyjamas" are in the **wrong order**: pyjamas go on first.
3. "Read a story" appears twice: an **extra step**.

The fixed algorithm: brush your teeth with your toothbrush, put on your pyjamas, get into bed, read a story, turn off the light.
:::
:::

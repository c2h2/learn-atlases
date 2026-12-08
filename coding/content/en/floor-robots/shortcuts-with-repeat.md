Nadia wants her robot to drive all the way round the edge of a little mat, 3 squares by 3 squares, and come back to where it started. She plans it side by side and writes:

```text
forward 2
turn right
forward 2
turn right
forward 2
turn right
forward 2
turn right
```

It works! But it is a long list, and while she pressed the buttons Nadia kept saying "forward 2, turn right... and again... and again... and again". She was saying the same thing four times. In this lesson we learn a shortcut for exactly that: **repeat**.

## Spotting the part that comes again {#sec-spot}

Look at Nadia's list. It is made of the same two instructions, `forward 2` and `turn right`, four times over. Each pair takes the robot along one side of the square and turns it ready for the next side. A square has four sides, so the pair comes four times.

::: definition Repeat {#def-repeat}
To **repeat** some instructions means to do them again. "**Repeat 4 times:** forward 2, turn right" means: do `forward 2` and then `turn right`, and then do both again, until you have done them 4 times.
:::

We write a repeat with the instructions that come again moved in a little, under the repeat line, so you can see which ones belong to it:

```text
repeat 4 times:
  forward 2
  turn right
```

That is 3 lines instead of 8. The part that is moved in is called the **inside** of the repeat.

::: theorem A repeat means the same as the long list {#thm-same}
A repeat does exactly what the long list does: it is the same instructions, in the same order, the same number of times. It is just shorter to write and quicker to check.
:::

::: proof
To follow "repeat 4 times: forward 2, turn right", we do the inside once (forward 2, turn right), then again, then again, then a fourth time. Writing down every instruction we did, in order, gives Nadia's 8-line list exactly.
:::

::: example Round the square {#ex-square}
The robot starts on A3, the bottom left corner of a 3 by 3 grid, facing up. There are stars on the other three corners: A1, C1 and C3. Follow Nadia's program with a repeat. Does the robot collect all three stars and get back to A3?

::: solution
We do the inside four times, and keep track of the square and the facing.

| time round | after `forward 2` | after `turn right` |
|---|---|---|
| 1st | A1 (star), facing up | facing right |
| 2nd | C1 (star), facing right | facing down |
| 3rd | C3 (star), facing down | facing left |
| 4th | A3, facing left | facing up |

After the 4th time the robot is on **A3** again, facing up, just as it started. It has collected **all three stars**. Every time round the loop it went along one side of the square and made one quarter turn. Four quarter turns make a whole turn, which is why it ends up facing the way it began (see [[floor-robots/quarter-turns]]).
:::
:::

In the robot picture, a repeat is written with square brackets: `repeat 4 [forward 2; right]`. The instructions inside the brackets are the inside of the repeat.

::: widget gridrobot
cols: 3
rows: 3
start: 1, 3, N
goal: 1, 3
items: 1,1; 3,1; 3,3
program: repeat 4 [forward 2; right]
caption: Press Step again and again. Watch the program: the light goes round the same two instructions four times. Count the times round out loud. Where are the stars when the robot picks them up?
:::

## Making a shortcut {#sec-shortcut}

::: algorithm Making a shortcut with repeat {#alg-shortcut}
1. Write the long program, or say it out loud.
2. Look for a group of instructions that comes again and again, one straight after another.
3. Count how many times the group comes.
4. Write "repeat" and that number, and put the group inside it.
5. Check: say the repeat in full, the long way. Is it exactly the same as the long program?
:::

::: example Round a rectangle {#ex-rectangle}
A grid has 5 columns and 3 rows. The robot starts on A3, the bottom left corner, facing right. This program sends it all the way round the edge and back to A3:

```text
forward 4
turn left
forward 2
turn left
forward 4
turn left
forward 2
turn left
```

Write it with a repeat.

::: solution
This time the group is not two instructions. A rectangle has a long side and a short side, then a long side and a short side again. So the group that comes again is the first four lines:

```text
forward 4
turn left
forward 2
turn left
```

It comes **2 times**. So the shortcut is:

```text
repeat 2 times:
  forward 4
  turn left
  forward 2
  turn left
```

Check by saying it in full: forward 4, turn left, forward 2, turn left, and again forward 4, turn left, forward 2, turn left. That is the long program exactly.
:::
:::

::: widget gridrobot
cols: 5
rows: 3
start: 1, 3, E
goal: 1, 3
items: 5,3; 5,1; 1,1
program: repeat 2 [forward 4; left; forward 2; left]
caption: The rectangle with a repeat. Before you press Run, say which corner the robot will reach after the first time round the inside. Then press Step and check.
:::

::: quiz
How many instructions does this stand for, if you write it out the long way?

```text
repeat 4 times:
  forward 2
  turn right
```
- [ ] 2
- [ ] 4
- [ ] 6
- [x] 8
::: solution
The inside has 2 instructions, and it is done 4 times: 2, 4, 6, **8** instructions. That is Nadia's long list.
:::
:::

::: warning Count the times, and choose the right inside
Two things often go wrong with a repeat. The first is the **number**: "repeat 3 times: forward 2, turn right" goes along only three sides of the square, so the robot stops one side short. The second is the **inside**: the instructions must be in the right order. "Repeat 4 times: turn right, forward 2" looks almost the same, but the robot turns first. Starting on A3 facing up, it turns to face right, goes to C3, turns to face down... and bumps into the edge. Always say a repeat in full to check it.
:::

::: example One side missing {#ex-missing}
Sam wants the robot to go round the square and back to A3, but he writes:

```text
repeat 3 times:
  forward 2
  turn right
```

Where does the robot stop? How do we fix it?

::: solution
Say it in full: forward 2 (to A1), turn right, forward 2 (to C1), turn right, forward 2 (to C3), turn right. The robot stops on **C3**, facing left. It has done three sides, and the fourth side, from C3 back to A3, is missing. The fix is to change one number: `repeat 4 times`.

This shows a good thing about repeats. With the long list, Sam would have had to find and add two missing lines. With a repeat, he changes one number.
:::
:::

## Repeat on a real robot and on a screen {#sec-screen}

Many floor robots have no repeat button. You can still use the idea. Plan with a repeat on paper, then press the inside group of buttons the right number of times, counting on your fingers. Or enter the inside once and press GO again and again, as in the last exercise of [[floor-robots/programming-a-robot]].

::: example A repeat on a robot with no repeat button {#ex-no-button}
Kai plans this on paper for his floor robot, which starts on A4 facing right, on a grid with columns A to E and rows 1 to 4:

```text
repeat 2 times:
  forward 3
  turn left
```

Which buttons does he press, and where will the robot stop?

::: solution
The inside is `forward 3`, `turn left`, which is the buttons **↑ ↑ ↑ ↶**. Kai presses that group 2 times, counting "one" after the first group and "two" after the second:

```text
↑ ↑ ↑ ↶   ↑ ↑ ↑ ↶
```

That is 8 presses (after CLEAR, and before GO). Now we predict: the first time round, the robot goes B4, C4, D4 and turns to face up. The second time round, it goes D3, D2, D1 and turns to face left. It stops on **D1, facing left**.
:::
:::

Screen robots often do have a repeat. In the picture below, a **turtle** walks on the screen and draws a line wherever it goes. Its program is `repeat 4 [forward s; right 90]`. The turtle measures its turns in a different way: `right 90` is its way of saying a quarter turn to the right. The letter `s` is the length of each side, and you can change it with the slider.

::: widget turtle
program: repeat 4 [forward s; right 90]
sliders: s=100:40:160:20
speed: 3
caption: The turtle draws a square with a repeat, starting at the middle and facing up. Move the slider to change the length of the sides. You only change one number, but all four sides change. Why?
:::

::: intuition For the grown-up
The repeat is the first **loop** your child meets, and it is the same idea as the `repeat` block in Scratch and the `for` loop in Python later on. It is worth noticing two things with your child. First, a repeat makes a program easier to change, as the slider shows: one number changes every side. Second, finding the right inside group is the real skill: it means seeing the pattern in a route, which is the same skill as continuing a bead pattern or a song with a chorus. Saying the repeat out loud in full is the best check.
:::

::: history
In **1980** Seymour Papert wrote a book called *Mindstorms* about children programming turtles in the language Logo. One of the first things many of those children made was a square: `REPEAT 4 [FORWARD 100 RIGHT 90]`. Papert noticed that they worked out the program by "playing turtle": walking round a square on the floor themselves, just like you.
:::

## Try it yourself

**Walk a square.** Make a big square on the floor (four cushions as corners, or tape). Walk round it saying the instructions. Then say it as a repeat: "Repeat 4 times: walk to the next corner, turn right." Did you end up facing the way you started?

**Repeat cards.** Make a card that says "repeat ___ times" and a loop of string. Lay arrow cards inside the loop and put a number on the repeat card. Your grown-up follows it. Then change only the number. What happens?

## Where this leads

In [[floor-robots/robot-challenges]] you use repeat (and everything else) to solve mazes and treasure hunts. The turtle comes back in [[turtle-graphics]], where repeat draws squares, triangles and stars, and the `repeat` block is a big part of [[block-coding]].

::: summary
- When the same group of instructions comes again and again, we can write it once with **repeat** and a number.
- The instructions inside a repeat are moved in under the repeat line.
- A repeat does exactly the same as the long list, but it is shorter and quicker to check and to change.
- `repeat 4 times: forward 2, turn right` takes the robot all the way round a square, back to where it started.
- The group inside can be one instruction, two, or more, such as a long side and a short side of a rectangle.
- Check the number of times and the order of the inside, by saying the repeat in full.
:::

## Exercises

::: exercise Repeat forward {level=1 check="4"}
"Repeat 4 times: forward 1." How many squares does the robot go forward? (Enter the number.)

::: solution
**4**. Forward 1, four times. It is the same as `forward 4`.
:::
:::

::: exercise Clap, clap, clap {level=1}
Away from the screen. A grown-up says: "Repeat 3 times: clap, stamp." Do it! How many claps and how many stamps did you do?

::: solution
3 claps and 3 stamps, in the order clap, stamp, clap, stamp, clap, stamp. If your child did three claps and then three stamps, say the repeat in full together: the whole inside is done before it starts again.
:::
:::

::: exercise Find the group {level=1}
What is the group that comes again in this program, and how many times does it come?

```text
turn right
forward 2
turn right
forward 2
turn right
forward 2
```

::: solution
The group is `turn right`, `forward 2`, and it comes **3 times**:

```text
repeat 3 times:
  turn right
  forward 2
```
:::
:::

::: exercise The long way {level=2 check="8"}
If you write the rectangle program `repeat 2 times: forward 4, turn left, forward 2, turn left` the long way, how many instructions is that? (Enter the number.)

::: solution
**8**. The inside has 4 instructions and it is done 2 times: $4 + 4 = 8$.
:::
:::

::: exercise A little loop {level=2}
The robot is on A4, facing right, on a grid with columns A to E and rows 1 to 4. Where does it stop after this program, and which way does it face?

```text
repeat 4 times:
  forward 1
  turn left
```

::: solution
Say it in full and follow it: forward to B4, turn to face up; forward to B3, turn to face left; forward to A3, turn to face down; forward to A4, turn to face right. It stops on **A4, facing right**: it went round a little square and ended exactly where it started.
:::
:::

::: exercise Fix the number {level=2}
This program should take the robot round the 3 by 3 square from A3 (facing up) and back to A3. It stops on C3 instead. Fix it by changing only one thing.

```text
repeat 3 times:
  forward 2
  turn right
```

::: solution
Change the 3 to a **4**. A square has four sides, so the inside, one side and one turn, must be done 4 times. With 3 the robot misses the last side, from C3 back to A3.
:::
:::

::: exercise Up the stairs {level=3}
A grid has columns A to E and rows 1 to 5. The robot starts on A5, facing right. Stars are on B4, C3, D2 and E1, like a staircase. Write a program with a repeat that collects all four stars.

::: solution
Each step of the staircase is "one along, one up". For the robot that is: forward 1, turn left (to face up), forward 1, turn right (to face along again). There are 4 steps, so:

```text
repeat 4 times:
  forward 1
  turn left
  forward 1
  turn right
```

The robot goes A5, B5, **B4**, C4, **C3**, D3, **D2**, E2, **E1**, collecting all four stars, and stops on E1 facing right. Written the long way, it would be 16 instructions.
:::
:::

::: exercise Same instructions, different order {level=3}
The robot is on A3 of the 3 by 3 grid, facing up. Program 1 is "repeat 4 times: forward 2, turn right". Program 2 is "repeat 4 times: turn right, forward 2". Program 1 goes round the square. What happens with program 2?

::: solution
Say program 2 in full: turn right (now facing right), forward 2 (to C3), turn right (now facing down), forward 2... but C3 is on the bottom row, so the robot **bumps into the edge**. Program 2 sets off the other way, along the bottom first, and to go round the square that way the robot would need left turns, not right turns. The order of the inside matters as much as the order of any list. A working program that goes along the bottom first is "repeat 4 times: forward 2, turn left", started facing **right**.
:::
:::

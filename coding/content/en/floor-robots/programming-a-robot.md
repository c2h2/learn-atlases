A floor robot is a small toy robot that drives across the floor. Many look like a beetle, a bee or a little car. On its back there are buttons with arrows, a **GO** button and a **CLEAR** button. You press the arrow buttons to tell it where to go, then you press GO, and off it goes, one square at a time.

The robot does not move while you press the arrows. It waits, and it **remembers** every press. Only when you press GO does it do them all, one after another. That is what makes it a computer and not just a remote-controlled car: you give it the whole plan first, and then it carries the plan out on its own.

In this lesson we learn how to give a floor robot its instructions, how to clear the old ones, and the best habit in all of programming: say what will happen **before** you press GO.

## Meet the floor robot {#sec-meet}

Most floor robots have these buttons. (Yours may have a few more, such as a pause button; that is fine.)

| button | what it does |
|---|---|
| **↑** | go forward one square |
| **↓** | go backward one square |
| **↶** | turn left, on the spot |
| **↷** | turn right, on the spot |
| **GO** | do all the instructions in the memory, in order |
| **CLEAR** | rub out all the instructions in the memory |

::: definition Program {#def-program}
A **program** is a list of instructions for a computer or a robot to follow, in order.
:::

::: definition Memory {#def-memory}
A robot's **memory** is where it keeps its program. The robot remembers every button you press until you press CLEAR.
:::

When you press the arrow buttons, you put the program into the robot's memory. We call this **entering** the program. When you press GO, the robot **runs** the program: it follows the instructions, from the first to the last.

One thing is different from the lists we wrote before. In a list we write `forward 3`. A floor robot has no number buttons, so for `forward 3` you press **↑ three times**.

::: theorem One press, one move {#thm-press}
Each press of an arrow button is one instruction: one square forward, one square back, or one turn. To go forward 3 squares, press forward 3 times.
:::

::: proof
The robot stores one instruction for each press and does them one at a time. One press of ↑ is "forward one square", so three presses are three squares.
:::

::: example Buttons for a route {#ex-buttons}
Priya's plan for the robot is:

```text
forward 2
turn right
forward 1
```

Which buttons does she press, and how many presses is that?

::: solution
We change each instruction into presses.

1. `forward 2` is **↑ ↑**: two presses.
2. `turn right` is **↷**: one press.
3. `forward 1` is **↑**: one press.

So Priya presses **↑ ↑ ↷ ↑**, which is 4 presses, and then GO. (Before all of that she presses CLEAR, as we will see next.)
:::
:::

## Clear, enter, go {#sec-clear}

Here is the way to program a floor robot, every time.

::: algorithm Programming a floor robot {#alg-program}
1. Put the robot on the start square, facing the right way.
2. Press **CLEAR**, so the memory is empty.
3. Press the arrow buttons for your program, one press at a time, saying each one out loud.
4. Say where you think the robot will stop.
5. Press **GO** and watch.
6. Did it stop where you said? If not, find the wrong step, put the robot back on the start and go back to step 2.
:::

Here is the same thing as a flowchart. Follow the arrows with your finger.

::: widget flowchart
nodes: s,start,Start; c,process,Press CLEAR; e,process,Press the arrow buttons; p,process,Say where it will stop; g,process,Press GO; d,decision,Did it stop on the target?; f,process,Find the wrong step and fix it; x,stop,Stop
edges: s>c>e>p>g>d; d>x,Yes; d>f,No; f>c
caption: Start at the top. At the diamond, the answer chooses the way: Yes goes to Stop, No goes round the loop to fix the program and clear the memory again. How many times would you go round the loop if your first program worked?
:::

::: warning Forgetting to press CLEAR
The robot keeps its old program until you press CLEAR. If you forget, your new presses are added **after** the old ones, and when you press GO the robot does the old program first. This is the most common mistake with floor robots. Make CLEAR the first thing you press, every time.
:::

::: example The robot that remembered {#ex-remembered}
On a grid with columns A to E and rows 1 to 4, Tom's robot starts on A4, facing right. First Tom enters `forward 2` and presses GO. The robot goes to C4. Then Tom picks it up and puts it back on A4, facing right. Now he wants it to go to A2, so he presses ↶ ↑ ↑ and GO, but he forgets to press CLEAR. Where does the robot stop?

::: solution
The memory still has Tom's first program, `forward 2`. His new presses are added after it. So the robot's memory holds:

```text
forward 2
turn left
forward 2
```

The robot goes forward 2 to C4, turns left to face up and goes forward 2 to **C2**. It stops two squares to the right of where Tom wanted. If Tom had pressed CLEAR first, the memory would hold only `turn left`, `forward 2`, and the robot would stop on A2.
:::
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 1, 2
program: forward 2; left; forward 2
editor: true
caption: This is what Tom's robot remembered. Press Run: it misses the flag. Now press Clear (like the robot's CLEAR button), add ↶ left, ↑ forward, ↑ forward, and press Run again.
:::

## Say it before you press GO {#sec-predict}

::: definition Prediction {#def-predict}
A **prediction** is saying what you think will happen, before it happens.
:::

Before you press GO, put your finger on the robot and follow the program, square by square. Say where it will stop, or put a counter on that square. Then press GO and see. If the robot stops on your counter, your program and your thinking agree. If it does not, something is different, and now you know to look for it.

::: example Predict the stop {#ex-predict}
The robot starts on A4, facing right. The program is:

```text
forward 1
turn left
forward 2
turn right
forward 2
```

Where will it stop?

::: solution
We follow with a finger and say each square.

1. `forward 1`: A4 to **B4**.
2. `turn left`: it stays on B4 and faces up.
3. `forward 2`: **B3**, then **B2**.
4. `turn right`: it stays on B2 and faces right.
5. `forward 2`: **C2**, then **D2**.

Our prediction: the robot stops on **D2**, facing right.
:::
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
program: forward 1; left; forward 2; right; forward 2
caption: This is the program from the example. Say where the robot will stop, or put a finger on that square, before you press Run. Were you right?
:::

::: quiz
You want the robot to go forward 3 squares. How many times do you press the ↑ button?
- [ ] 1
- [x] 3
- [ ] 4
::: solution
**3** times. Each press is one square. Pressing GO afterwards does not count as a move.
:::
:::

## When the robot goes the wrong way {#sec-bugs}

Sometimes the robot stops in the wrong place, or bumps into something. That means there is a **bug** in the program: a mistake that makes it do something we did not want. Everybody who programs makes bugs, all the time. The skill is finding them.

::: example Bump at the bottom {#ex-bump}
The robot starts on A4, facing right. The target is D1. Zara enters:

```text
forward 3
turn right
forward 3
```

The robot bumps at the edge of the mat. What is the bug, and how do we fix it?

::: solution
We follow it one step at a time and check each step against the plan.

1. `forward 3`: A4 to D4. Good, D is the right column.
2. `turn right`: the robot faces right, so its right is **down** the page. But D1 is **up** the page!
3. `forward 3`: the robot tries to go down from D4, the bottom row, and bumps into the edge.

The bug is in step 2. The fix is `turn left` instead of `turn right`:

```text
forward 3
turn left
forward 3
```

Now the robot faces up and goes D3, D2, D1. Notice that only one instruction was wrong; the other two were fine and we kept them.
:::
:::

When you look for a bug, the **Step** button in the robot picture is a great help: it does one instruction at a time, so you can see the exact moment the robot goes the wrong way. With a real floor robot, walk the program with your finger, one press at a time.

::: intuition For the grown-up
A floor robot shows the whole idea of a computer in miniature: the buttons are its **input**, the memory **stores a program**, and the movement is its **output**. The clear–enter–predict–run–check loop in the flowchart is exactly how programmers work at every level, and "predict before you run" is the single most useful habit to build now: it turns pressing GO from a gamble into an experiment. If your child forgets CLEAR, let the robot do the surprising thing, then work out together why. If you have no robot, the arrow buttons in the pictures behave in the same way, except that there is no CLEAR to forget.
:::

::: history
In **1979** a toy called **Big Trak** went on sale. It was a big six-wheeled truck with a keypad on its back. Children typed in a list of moves and turns, pressed GO, and watched it drive off and follow them. It was a floor robot in many homes long before floor robots came into classrooms.
:::

## Try it yourself

**A robot with a memory.** Play robot with a grown-up, but this time the programmer must give the whole program first, by laying arrow cards in a line on the table. That line is the memory. Then the programmer says "GO", and the robot follows the cards in order without stopping. No new instructions allowed while the robot is moving! "CLEAR" means picking up all the cards.

**Make a target.** If you have a floor robot, put a soft toy on a square of the mat. Program the robot to bump gently into it, saying your prediction out loud before you press GO.

## Where this leads

In [[floor-robots/quarter-turns]] we look closely at turns and learn to keep track of which way the robot is facing. In [[block-coding]] the arrow buttons become blocks that you drag on a screen.

::: summary
- A **program** is a list of instructions for a robot or computer to follow, in order.
- The robot keeps its program in its **memory** until you press **CLEAR**.
- One press of an arrow button is one instruction; `forward 3` is three presses of ↑.
- Clear, enter the program, say where it will stop, press GO, then check.
- If you forget CLEAR, the new program is added after the old one.
- A **bug** is a mistake in a program. Step through the program one instruction at a time to find it.
:::

## Exercises

::: exercise Forward four {level=1 check="4"}
How many times do you press ↑ to go forward 4 squares? (Enter the number.)

::: solution
**4**: one press for each square.
:::
:::

::: exercise The CLEAR button {level=1}
What does the CLEAR button do? When should you press it?

::: solution
CLEAR rubs out the program in the robot's memory. Press it **before** you enter a new program, so the old instructions are not still there.
:::
:::

::: exercise Counting presses {level=1 check="4"}
How many arrow presses is the program `forward 2`, `turn left`, `forward 1`? (Enter the number; do not count CLEAR or GO.)

::: solution
**4**: ↑ ↑ for `forward 2`, ↶ for `turn left` and ↑ for `forward 1`.
:::
:::

::: exercise From presses to a list {level=2}
Sam presses ↑ ↑ ↶ ↑ ↑ ↑. Write his program as a list of instructions.

::: solution
```text
forward 2
turn left
forward 3
```

Two presses of ↑ in a row are `forward 2`; three in a row are `forward 3`.
:::
:::

::: exercise Old program, new program {level=2}
The robot starts on A4, facing right, on a grid with columns A to E and rows 1 to 4. Its memory holds `forward 3`. Without pressing CLEAR, Ella adds ↶ ↑ and presses GO. Where does it stop? Where would it stop if she had pressed CLEAR first?

::: solution
Without CLEAR the memory is `forward 3`, `turn left`, `forward 1`. The robot goes to D4, turns to face up and moves to **D3**.

With CLEAR first, the memory is only `turn left`, `forward 1`. The robot turns to face up and moves to **A3**.
:::
:::

::: exercise Predict and check {level=2}
The robot starts on A4 facing right. Predict where the program `forward 3`, `turn left`, `forward 3` stops. Then check it in Tom's robot picture: press Clear and add the instructions with the buttons.

::: solution
`forward 3` goes to D4. `turn left` makes the robot face up. `forward 3` goes D3, D2, **D1**. It stops on D1, facing up. In the picture, the robot stops on D1 (the flag in that picture is on A2, so it says the program ended away from the goal; that is fine, because this time our target was D1).
:::
:::

::: exercise Find the bug {level=3}
The robot starts on A4 facing right. The target is E2. The program is:

```text
forward 2
turn left
forward 2
turn left
forward 2
```

Where does the robot stop? Which instruction is the bug? Write the fixed program.

::: solution
Follow it: C4, turn to face up, C3, C2, turn left to face the left side of the page, then B2, **A2**. It stops on A2, four squares to the left of E2.

The first four instructions are right: they take the robot to C2. The bug is the **second** `turn left`. From C2 the target is to the right, and a robot facing up must turn **right** to face it. Fixed program:

```text
forward 2
turn left
forward 2
turn right
forward 2
```

It goes C4, C3, C2, D2, E2.
:::
:::

::: exercise GO, GO, GO, GO {level=3}
The robot starts on A4 facing right. Its memory holds `forward 1`, `turn left`. You press GO, wait for it to stop, and press GO again, four times in all, without touching anything else. Where is the robot at the end, and which way does it face?

::: solution
Each GO runs the whole program again from where the robot is now.

1. First GO: forward to B4, turn to face up.
2. Second GO: forward to B3, turn to face left.
3. Third GO: forward to A3, turn to face down.
4. Fourth GO: forward to A4, turn to face right.

It is back on **A4, facing right**, just where it started! It went round a little square. A program that is run again and again like this is the idea behind [[floor-robots/shortcuts-with-repeat]].
:::
:::

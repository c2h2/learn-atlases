Welcome to robot challenge day! Each challenge comes on a card. The card shows a grid, where the robot starts and which way it faces, and what it has to do: reach a flag, find its way through a maze, collect stars, or go all the way round something. Sometimes there is an extra rule, such as "use the fewest hops" or "use a repeat".

You already know everything you need: left and right, square names, planning routes with arrows, entering programs, keeping track of turns and writing repeats. In this lesson we put them all together. Take your time, plan before you press anything, and remember that a program that goes wrong is not a failure. It is a bug to find.

## How to solve a challenge {#sec-how}

Good robot programmers do the same things in the same order every time.

::: algorithm Solving a robot challenge {#alg-challenge}
1. **Read** the card. Where does the robot start? Which way does it face? What must it do? Are there any extra rules?
2. **Plan** the route on the map with your finger, and write it as arrows.
3. **Turn** the arrows into instructions: `forward`, `turn left`, `turn right`.
4. **Look** for a group that comes again and again, and use a repeat if it helps.
5. **Predict**: follow the program with your finger and say where the robot will stop.
6. **Test**: enter the program and press GO (or Run).
7. **Fix**: if it goes wrong, find the first wrong step, change it and test again.
:::

## Challenge 1: the maze {#sec-maze}

::: definition Maze {#def-maze}
A **maze** is a grid with walls in it, so that there are only a few ways through. Some paths lead to a **dead end**: a place where you cannot go any further and have to turn back.
:::

Here is the challenge card. The robot starts on A5, facing right. It must reach the flag on E1. The # squares are walls.

```text
     A  B  C  D  E
 1   .  .  .  #  F
 2   .  #  .  #  .
 3   .  #  .  .  .
 4   .  #  #  #  .
 5   S  .  .  .  #
```

::: example Through the maze {#ex-maze}
Plan a route and write the program.

::: solution
**Read.** Start A5, facing right. Target E1.

**Plan.** The bottom row looks tempting: B5, C5, D5 are free. But E5 is a wall, and above D5 is D4, also a wall. The bottom row is a **dead end**. So we go up column A instead, all the way to A1. Along the top we can reach B1 and C1, but D1 is a wall, so we go down column C to C3. From C3 we can go right to D3 and E3, then up to E2 and E1.

```text
↑ ↑ ↑ ↑ → → ↓ ↓ → → ↑ ↑
```

That is 12 arrows, so 12 hops.

**Turn into instructions.** The robot faces right but the first arrows go up, so it turns left first. Then each new group needs a turn:

```text
turn left
forward 4
turn right
forward 2
turn right
forward 2
turn left
forward 2
turn left
forward 2
```

**Predict.** A4, A3, A2, A1, B1, C1, C2, C3, D3, E3, E2, E1. It stops on the flag.
:::
:::

::: widget gridrobot
cols: 5
rows: 5
start: 1, 5, E
goal: 5, 1
walls: 2,2; 2,3; 2,4; 3,4; 4,4; 4,1; 4,2; 5,5
editor: true
caption: The maze from the example. First try going along the bottom row (forward 4) and press Run: what happens? Then press Clear and enter the whole program from the example.
:::

## Challenge 2: the parcel job {#sec-parcels}

The robot is a delivery van. It must collect two parcels (the stars) and then take them to the house (the flag). The flag only counts if the van gets there **after** it has picked up every parcel.

::: warning Read the whole card
It is tempting to rush to the flag and forget part of the job. If the robot stops on the flag with a star still on the grid, the challenge is not done, even though the robot is in the right place. Before you test, read the card again: have you done **everything** it asks?
:::

::: definition Length of a route {#def-length}
The **length** of a route is the number of hops in it. When two routes both do the job, the one with fewer hops is **shorter**.
:::

::: example Which parcel first? {#ex-parcels}
On a grid with columns A to E and rows 1 to 4, the van starts on A4, facing right. The parcels are on A1 and E4. The house is on E1. Ruby collects E4 first. Kai collects A1 first. Whose route is shorter?

::: solution
We count hops along each route (no walls this time, so we use straight lines).

**Ruby: E4 first.** A4 to E4 is 4 hops. E4 to A1 is 4 hops across and 3 up: 7 hops. A1 to E1 is 4 hops. Total: $4 + 7 + 4 = 15$ hops.

**Kai: A1 first.** A4 to A1 is 3 hops. A1 to E4 is 4 across and 3 down: 7 hops. E4 to E1 is 3 hops. Total: $3 + 7 + 3 = 13$ hops.

**Kai's route is shorter**, by 2 hops. Both visit the same places, but the order is different, and the order changes the length. Kai's program is:

```text
turn left
forward 3
turn right
forward 4
turn right
forward 3
turn left
turn left
forward 3
```

It goes up to A1, along the top to E1 (passing the house is fine: the job is not finished yet), down to E4 for the second parcel, then turns round and goes back up to the house. That is 3 + 4 + 3 + 3 = 13 hops.
:::
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 5, 1
items: 1,1; 5,4
editor: true
caption: The parcel job. Try Kai's program, then press Clear and try Ruby's way. What does the robot say if it reaches the house with a parcel left behind?
:::

Here is something surprising. Two routes can be the same length but need different numbers of instructions.

::: theorem Same hops, different instructions {#thm-hops}
Two routes with the same number of hops can need different numbers of instructions, because every change of direction needs a turn. A route that changes direction less often needs fewer instructions.
:::

::: proof
Every group of arrows the same way needs one `forward`, and between two groups there is one turn. From A4 facing right to C2, the route → → ↑ ↑ has 2 groups: `forward 2`, `turn left`, `forward 2` is 3 instructions. The route → ↑ → ↑ also has 4 hops, but 4 groups: `forward 1`, `turn left`, `forward 1`, `turn right`, `forward 1`, `turn left`, `forward 1` is 7 instructions.
:::

::: quiz
Route A is 8 hops long. Route B is 12 hops long. Both reach the flag. Which is shorter, and by how many hops?
- [x] Route A, by 4 hops
- [ ] Route B, by 4 hops
- [ ] Route A, by 8 hops
::: solution
Fewer hops means shorter, so **route A** is shorter. $12 - 8 = 4$, so it is shorter by **4** hops.
:::
:::

## Challenge 3: round the pond {#sec-pond}

The card says: "The robot starts on A4, facing up, in the corner of a 4 by 4 garden. A pond covers the four middle squares. Go all the way round the pond, collect the stars in the three other corners and come back to A4. Use a repeat."

::: example Round the pond with a repeat {#ex-pond}
Write the program.

::: solution
Each side of the garden is 3 hops long (from one corner to the next), and at each corner the robot turns right to go along the next side. So the group is `forward 3`, `turn right`, and there are 4 sides:

```text
repeat 4 times:
  forward 3
  turn right
```

Say it in full to check: up to A1 (star), turn; along to D1 (star), turn; down to D4 (star), turn; along to A4, turn. Back on A4, facing up, with all three stars. The robot went right round the pond and never touched the water.
:::
:::

::: widget gridrobot
cols: 4
rows: 4
start: 1, 4, N
goal: 1, 4
walls: 2,2; 3,2; 2,3; 3,3
items: 1,1; 4,1; 4,4
program: repeat 4 [forward 3; right]
caption: The grey squares are the pond. Press Run and watch the robot go round. How would you change the program to go round twice?
:::

## Challenge 4: bug hunt {#sec-bug-hunt}

The last card gives you a program that someone else wrote. It has a bug. Your job is to find it and fix it.

::: example The maze program with a bug {#ex-bug-hunt}
Lily wrote this program for the maze in challenge 1, but the robot bumps into a wall. Find the bug.

```text
turn left
forward 3
turn right
forward 2
turn right
forward 2
turn left
forward 2
turn left
forward 2
```

::: solution
We follow it one step at a time and compare it with the plan from [[#ex-maze]].

1. `turn left`: the robot faces up. Good.
2. `forward 3`: A4, A3, **A2**. The plan says go up 4 squares, to A1. This is one short!
3. `turn right`: the robot faces right, on A2.
4. `forward 2`: the next square to the right is B2, which is a wall. **Bump!**

The bug is in step 2: `forward 3` should be `forward 4`. Everything after it is right. A good bug hunter stops at the **first** step that is different from the plan, because one wrong step makes everything after it go wrong too.
:::
:::

::: widget gridrobot
cols: 5
rows: 5
start: 1, 5, E
goal: 5, 1
walls: 2,2; 2,3; 2,4; 3,4; 4,4; 4,1; 4,2; 5,5
program: left; forward 3; right; forward 2; right; forward 2; left; forward 2; left; forward 2
editor: true
caption: Lily's program. Press Step until the robot bumps, and watch which instruction is lit up. Then press Clear and enter the fixed program.
:::

::: intuition For the grown-up
These challenges bring together the whole course: **decomposition** (a job in parts, such as the two parcels), **sequence**, **repetition**, **predicting** and **debugging**. Comparing routes by counting hops is a first step towards asking how good a solution is, not only whether it works, which is what much of computer science is about. If your child gets stuck, ask questions rather than giving answers: "Where is the robot now? Which way is it facing? What does the card ask for?" Celebrate the bugs they find as much as the routes that work.
:::

::: history
In **1950**, an American scientist called **Claude Shannon** built a robot mouse called **Theseus**. It lived in a maze of 25 squares, with walls that could be moved about. The first time, Theseus explored the maze until it found its target. After that it remembered the way and went straight there. If the walls were moved, it explored again. It was one of the first machines that could learn its way round.
:::

## Try it yourself

**Make a challenge card.** Draw a grid on paper. Mark a start (with an arrow for the way the robot faces), a flag, a few walls and some stars. Give it to a grown-up to solve. Then they make one for you.

**Floor maze.** Make a maze on a floor grid with cushions, books or cups as walls. Program a floor robot through it, or be the robot yourself while a grown-up reads your program.

## Where this leads

Next you can move from buttons to blocks in [[block-coding]], where you build programs on a screen by fitting blocks together, or draw pictures with a robot on the screen in [[turtle-graphics]]. Planning, predicting and fixing bugs come with you everywhere.

::: summary
- Solve a challenge by reading the card, planning, writing instructions, predicting, testing and fixing.
- A **maze** has walls and **dead ends**; plan the whole route before you start.
- Read the whole card: reaching the flag is not enough if a star is left.
- The **length** of a route is its number of hops; fewer hops means shorter.
- The order you visit places in can change how long a route is.
- Routes with the same number of hops can need different numbers of instructions.
- To find a bug, follow the program step by step and stop at the first step that differs from the plan.
:::

## Exercises

::: exercise Count the maze route {level=1 check="12"}
How many hops long is the maze route `↑ ↑ ↑ ↑ → → ↓ ↓ → → ↑ ↑`? (Enter the number.)

::: solution
**12**: one hop for each arrow. Count them in groups: 4 up, 2 right, 2 down, 2 right, 2 up.
:::
:::

::: exercise Shorter by how much? {level=1 check="3"}
Route A is 10 hops long and route B is 7 hops long. Both work. By how many hops is the shorter route shorter? (Enter the number.)

::: solution
**3**. Route B is shorter, and $10 - 7 = 3$.
:::
:::

::: exercise Is the job done? {level=1}
In the parcel job, the van reaches the house on E1, but the parcel on E4 is still there. Is the challenge done?

::: solution
**No.** The card says collect both parcels and then go to the house. The robot picture says: "At the goal, but some stars are left." The van must go and get the parcel on E4 and come back.
:::
:::

::: exercise The number in the repeat {level=2}
In challenge 3, why is the number in the repeat 4? What would happen with `repeat 3 times`?

::: solution
The robot goes round 4 sides of the garden, one side each time round, so it needs **4**. With `repeat 3 times` it would do three sides and stop on **D4**, the bottom right corner, facing left. It would have all three stars, but it would not be back on A4.
:::
:::

::: exercise The shortest parcel route {level=2 check="13"}
In the parcel job (start A4, parcels on A1 and E4, house on E1, no walls), what is the smallest number of hops that collects both parcels and ends on the house? (Enter the number.)

::: solution
**13**, Kai's route: A1 first (3 hops), then E4 (7 hops), then the house (3 hops). Collecting E4 first takes 15 hops. No route is shorter: the two parcels are 7 hops apart, getting from A4 to the first parcel takes at least 3 hops, and getting from the last parcel to the house takes at least 3 hops, so every route has at least $3 + 7 + 3 = 13$ hops.

:::
:::

::: exercise A different bug {level=2}
Here is another program for the maze. Where does it go wrong, and what is the fix?

```text
turn left
forward 4
turn right
forward 2
turn left
forward 2
turn left
forward 2
turn left
forward 2
```

::: solution
Follow it: up to A1, turn right to face right, along to C1. So far, so good. Now `turn left`: the robot faces **up**, and `forward 2` tries to go up from the top row, so it **bumps into the edge**. The plan says go down column C, and a robot facing right must turn **right** to face down. The fix: change the second `turn left` (the 5th instruction) to `turn right`.
:::
:::

::: exercise Twice round the pond {level=3 check="8"}
In challenge 3, you want the robot to go round the pond **twice** and stop on A4. What number goes in `repeat ___ times: forward 3, turn right`? (Enter the number.)

::: solution
**8**. Once round is 4 sides, so twice round is $4 + 4 = 8$ sides, and each time round the repeat does one side. The robot ends on A4, facing up, after 24 hops.
:::
:::

::: exercise Your own challenge {level=3}
Away from the screen. Make a challenge card for a grown-up, with a start, a flag, at least two walls and at least one star. Before you give it to them, solve it yourself and write down how many hops your route has. Did the grown-up find a shorter route than you?

::: solution
Check together that the card says where the robot starts **and which way it faces**: without that, the instructions cannot be planned. Solve each other's cards and count the arrows. If someone finds a shorter route, compare the two: where does the shorter one save hops? If the grown-up's route is the same length but has fewer turns, that is [[#thm-hops]] in action.
:::
:::

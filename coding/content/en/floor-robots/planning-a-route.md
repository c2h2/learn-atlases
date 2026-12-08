Leo's toy rabbit is in one corner of the room, and its bed is in the other corner. In between there are building blocks all over the floor. Leo wants to push the rabbit to bed without knocking a single block over. If he just starts pushing, he will soon bump into something. So first he stops, looks at the floor and works out the whole way with his finger. Then he pushes the rabbit, and it gets to bed without a bump.

Working out the way **before** you go is called planning. In this lesson we plan journeys on a grid, go round things that are in the way, write our plans down as arrows and turn them into instructions for a robot.

## Routes and targets {#sec-routes}

::: definition Route {#def-route}
A **route** is the way from one place to another. On a grid, it is the list of squares you pass through, one hop at a time, from the **start** square to the **target** square (the square you want to reach).
:::

On a grid, every hop goes to a square next to the one you are on: up, down, left or right. There are no slanting hops and no jumps over squares. Something in the way, like a rock, a block or a wall, is called an **obstacle**. A route must never go onto an obstacle's square.

## Writing a route with arrows {#sec-arrows}

We can write a route down with arrows. Each arrow is one hop, in the direction of the page that the arrow points.

::: definition Arrow list {#def-arrows}
An **arrow list** writes a route as one arrow for every hop: **→** is one square to the right, **←** one square to the left, **↑** one square up the page and **↓** one square down the page.
:::

Arrows on paper are a good way to plan, because you can draw them on the map, check them, rub them out and draw them again before anything moves.

::: example Arrows to C2 {#ex-c2}
On an empty grid, a toy is on A4, the bottom left corner. The target is C2. Write a route as an arrow list.

::: solution
C is 2 columns to the right of A, so we need two **→**. Row 2 is 2 rows above row 4, so we need two **↑**. One route is:

```text
→ → ↑ ↑
```

Follow it with a finger: A4, B4, C4, C3, C2. There are 4 arrows, and the route is 4 hops long.
:::
:::

::: theorem Count the arrows {#thm-count}
The number of arrows in an arrow list is the number of hops in the route.
:::

::: proof
We draw exactly one arrow for each hop, and every hop gets its own arrow. So there are as many arrows as hops.
:::

## Going round obstacles {#sec-obstacles}

Here is a grid with 5 columns and 4 rows. A big rock covers two squares, C3 and C4. The robot starts on A4 and the target is E4, at the other end of the bottom row.

```text
     A  B  C  D  E
 1   .  .  .  .  .
 2   .  .  .  .  .
 3   .  .  #  .  .
 4   S  .  #  .  T
```

S is the start, T is the target and # is the rock. The straight way along the bottom row would hit the rock on C4. We have to go round it.

::: algorithm Planning a route {#alg-plan}
1. Find the start square and the target square on the map.
2. Find every obstacle, and say: "My route must not touch these."
3. Draw the way with your finger, one hop at a time, going round the obstacles.
4. Check every square on the way. Is any of them an obstacle? If yes, go back to step 3.
5. Write one arrow for every hop.
6. Count the arrows to see how long the route is.
:::

::: example Round the rock {#ex-rock}
Plan a route from A4 to E4 on the map with the rock.

::: solution
We cannot go along row 4 or row 3, because the rock is on both. Row 2 is clear. So we go up to row 2, across, and back down.

1. Up 2 squares to A2: **↑ ↑**.
2. Right 4 squares along row 2 to E2: **→ → → →**. This passes B2, C2 and D2, above the rock.
3. Down 2 squares to E4: **↓ ↓**.

```text
↑ ↑ → → → → ↓ ↓
```

Check every square: A3, A2, B2, C2, D2, E2, E3, E4. None of them is C3 or C4, so the route misses the rock. It is **8** hops long.
:::
:::

::: warning No cutting corners
When a route goes round an obstacle, it is tempting to make a slanting hop across the corner, or to slip through the obstacle "just a little bit". A robot cannot do either: it can only hop straight to a square next to it, and it bumps into anything on that square. Check that every arrow is straight and that every square it lands on is free.
:::

## Which route is best? {#sec-best}

There is nearly always more than one route. Some are longer than others.

::: example Leo's route and Zara's route {#ex-compare}
On the map with the rock, Leo plans:

```text
↑ ↑ → → → → ↓ ↓
```

Zara plans:

```text
↑ ↑ ↑ → → → → ↓ ↓ ↓
```

Do both routes work? Which is shorter?

::: solution
Both routes miss the rock. Leo's route goes along row 2. Zara's goes up to row 1, along the top and back down, which is further from the rock than it needs to be.

We count the arrows. Leo's route has 8 arrows: 8 hops. Zara's has 10 arrows: 10 hops. **Leo's route is shorter**, by 2 hops: one extra hop up and one extra hop down.

In fact no route round the rock is shorter than 8 hops: going 4 squares right takes 4 hops, and getting over the rock and back down takes at least 4 more.
:::
:::

::: quiz
A route is written `→ → ↑ → ↑`. How many hops long is it?
- [ ] 3
- [ ] 4
- [x] 5
::: solution
There is one arrow for each hop, and there are 5 arrows, so the route is **5** hops long.
:::
:::

## From arrows to robot instructions {#sec-robot}

A floor robot does not understand arrows on a map. It understands `forward`, `turn left` and `turn right` (from [[floor-robots/left-right-forward]]). So we turn our arrow list into robot instructions.

::: algorithm Arrows into instructions {#alg-convert}
1. Look at which way the robot is facing at the start.
2. Look at the first arrow. If it points the way the robot is facing, go to step 4. If not, the robot must turn first.
3. Turn the paper, or stand on the map, so that the robot points up in front of you. Now you can see whether the arrow is on its left or its right. Write `turn left` or `turn right`.
4. Count how many arrows in a row point the same way. Write `forward` and that number.
5. Move on to the next arrow that points a new way, and go back to step 2.
:::

::: example Leo's route for the robot {#ex-leo-robot}
The robot starts on A4, facing right. Turn Leo's route `↑ ↑ → → → → ↓ ↓` into robot instructions.

::: solution
We go through the arrows in groups.

1. The first group is **↑ ↑**. The robot faces right, not up. A robot facing right has its left up the page, so: `turn left`. Then 2 arrows the same way: `forward 2`.
2. The next group is **→ → → →**. The robot now faces up. Turning the paper so it points up, right is on its right: `turn right`. Then `forward 4`.
3. The last group is **↓ ↓**. The robot faces right. Down the page is on its right: `turn right`. Then `forward 2`.

```text
turn left
forward 2
turn right
forward 4
turn right
forward 2
```

Every forward is one group of arrows, and between two groups there is one turn.
:::
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 5, 4
walls: 3,3; 3,4
program: left; forward 2; right; forward 4; right; forward 2
editor: true
caption: This is Leo's route as a robot program. Press Step and say the arrow for each hop. Do the hops match the arrows ↑ ↑ → → → → ↓ ↓? Then try Zara's route: press Clear and build it with the buttons.
:::

::: intuition For the grown-up
Notice the two kinds of direction in this lesson. The arrows on the map are fixed to the page: ↑ is always towards the top. The robot's instructions are relative to the robot: "turn left" depends on which way it faces. Changing from one to the other is the hardest step in the whole course, so take it slowly, and let your child turn the paper or physically stand on the grid facing the robot's way. Planning a whole route on paper before running it is an algorithm in miniature: design, check, then run. Finding the shortest route is a famous problem in computing, solved every time a map app plans a journey.
:::

Now plan a route on your own. The grey squares are walls.

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 5, 1
walls: 2,3; 2,4; 4,1; 4,2; 4,3
editor: true
caption: Plan first! Draw the route on paper as arrows, then turn the arrows into instructions and add them with the buttons. Press Run. If the robot bumps, find the arrow that went wrong.
:::

::: history
In **1968**, scientists in California were building **Shakey**, one of the first robots that could move about rooms on its own. Shakey needed to plan its way round chairs and boxes, so three of the scientists, **Peter Hart**, **Nils Nilsson** and **Bertram Raphael**, invented a clever way to find the shortest route. Map apps and computer games still use ideas from it today.
:::

## Try it yourself

**Obstacle course.** Make a floor grid (tape, paving slabs or a big sheet of squared paper) and put cushions or cups on some squares as obstacles. Choose a start and a target. Write the route on sticky notes, one arrow per note, and lay the notes on the floor. Then walk it. Did you touch an obstacle?

**Two routes race.** You and a grown-up each plan a different route between the same squares. Count the arrows. Whose is shorter? Can you find one that is shorter still?

## Where this leads

In [[floor-robots/programming-a-robot]] we put our instructions into a real robot and press go. Turns get a lesson of their own in [[floor-robots/quarter-turns]].

::: summary
- A **route** is the way from the start square to the target square, one hop at a time.
- An **obstacle** is something in the way. A route must not go onto its square.
- An **arrow list** writes a route as one arrow for every hop: → ← ↑ ↓.
- The number of arrows is the length of the route in hops.
- There is usually more than one route; count the arrows to find the shortest.
- To turn arrows into robot instructions: each group of arrows the same way is one `forward`, and when the arrows change direction the robot must turn.
:::

## Exercises

::: exercise Counting arrows {level=1 check="3"}
How many hops long is the route `→ → ↑`? (Enter the number.)

::: solution
**3**: one hop for each arrow.
:::
:::

::: exercise Which arrow? {level=1}
Which arrow means "one square down the page"?

::: solution
**↓**. The arrow points towards the bottom of the page.
:::
:::

::: exercise Through the rock? {level=1}
On the map with the rock (C3 and C4), Ben plans `→ → → →` along the bottom row from A4. What goes wrong?

::: solution
The second hop lands on **C4**, which is the rock. A robot would bump into it. Ben needs to go round, for example `↑ ↑ → → → → ↓ ↓`.
:::
:::

::: exercise To the top corner {level=2}
On an empty grid with columns A to D and rows 1 to 4, write an arrow list from A4 to C1.

::: solution
C is 2 columns right of A, and row 1 is 3 rows up from row 4. Any list with two → and three ↑ works, for example:

```text
→ → ↑ ↑ ↑
```

or `↑ ↑ ↑ → →`. All of them are 5 hops long.
:::
:::

::: exercise Right then up {level=2}
The robot faces right. Turn the arrow list `→ → ↑ ↑` into robot instructions.

::: solution
```text
forward 2
turn left
forward 2
```

The first two arrows point the way the robot faces, so no turn is needed first. When the arrows change to ↑, the robot (facing right) turns to its left to face up the page.
:::
:::

::: exercise Up then right {level=2}
The robot faces right. Turn the arrow list `↑ ↑ → →` into robot instructions. How many turns are there?

::: solution
```text
turn left
forward 2
turn right
forward 2
```

The robot faces right, but the first arrow is ↑, so it must turn left first. Then, facing up, it turns right to face → again. There are **2** turns, one more than in the previous exercise, even though both routes are 4 hops long. Where the robot faces at the start matters!
:::
:::

::: exercise The robot's way round {level=3}
In the second robot picture, the robot starts on A4 facing right, and the target is E1. Plan a route as arrows, then write it as robot instructions.

::: solution
Look at the walls: B3 and B4 block the way to the right along the bottom, and D1, D2 and D3 block the way up the right-hand side, so the only gap in that wall is D4 at the bottom. The route must go up, across, down to the bottom row, across and up again:

```text
↑ ↑ → → ↓ ↓ → → ↑ ↑ ↑
```

That passes A3, A2, B2, C2, C3, C4, D4, E4, E3, E2, E1. As instructions:

```text
turn left
forward 2
turn right
forward 2
turn right
forward 2
turn left
forward 2
turn left
forward 3
```

It is 11 hops. Routes that go up to row 1 first also work but are longer (13 hops).
:::
:::

::: exercise The shortest way round {level=3 check="11"}
In the second robot picture, how many hops long is the shortest route from A4 to the flag on E1? (Enter the number.)

::: solution
**11**. The route in the previous exercise has 11 arrows. There is no shorter one: the robot has to get past the walls at B3 and B4 by going up to row 2, and the only way past the long wall in column D is through D4 at the bottom, so it must come all the way down again and then go back up to row 1. Children can check by trying other routes and counting their arrows; every working route is at least 11 hops.
:::
:::

Mia hides a toy dinosaur on the chessboard and says to her brother: "It is on a square near the middle." There are lots of squares near the middle! Her brother has to look under every one. Next time Mia says: "It is on the square in the third line across and the second line down." Now her brother lifts one square and finds the dinosaur straight away.

Floors, chessboards, paving slabs and squared paper are all made of squares in lines. In this lesson we learn to count those squares and to give every square its own name, so we can say exactly where something is. Robots need this too, because a floor robot moves one square at a time.

## Rows and columns {#sec-rows}

::: definition Grid {#def-grid}
A **grid** is a pattern of squares, all the same size, in straight lines. Each little box is a **square**.
:::

The lines of squares in a grid go two ways.

::: definition Row and column {#def-row}
A **row** is a line of squares going across, from side to side, like children sitting in a row on a bench. A **column** is a line of squares going up and down, like the tall columns that hold up a building.
:::

Here is a grid with 4 rows and 5 columns. Look at the dots in the top row: there are 5 of them, one in each column.

```text
. . . . .
. . . . .
. . . . .
. . . . .
```

::: example How many squares? {#ex-how-many}
How many squares are there in a grid with 4 rows and 5 columns?

::: solution
Each row has 5 squares, and there are 4 rows. We can count them row by row:

- top row: 5
- second row: 5 more, so 10
- third row: 5 more, so 15
- bottom row: 5 more, so 20

There are **20 squares**. You can also count them one by one with your finger, row by row, so you do not miss any.
:::
:::

## A name for every square {#sec-names}

To say where something is, we give every square a name. We put a letter above each column, starting at the left: **A, B, C, D, E**. We put a number beside each row, starting at the top: **1, 2, 3, 4**.

::: definition Square name {#def-name}
The **name** of a square is the letter of its column and then the number of its row. **C2** is the square in column **C** and row **2**.
:::

Here is a map of a farm on a grid like that. Some squares have something on them. The others are grass.

| | A | B | C | D | E |
|---|---|---|---|---|---|
| **1** | tree | | barn | | apple tree |
| **2** | | hen | | pond | |
| **3** | tractor | | | | goat |
| **4** | gate | | haystack | | |

::: algorithm Finding a square {#alg-find}
1. Read the letter. Find that letter along the top, and put one finger on it.
2. Read the number. Find that number down the side, and put a finger of your other hand on it.
3. Slide the top finger down its column and the side finger across its row.
4. The square where your two fingers meet is the square with that name.
:::

::: example What is on D2? {#ex-d2}
Use the farm map. What is on square **D2**?

::: solution
The letter is **D**. We find D along the top: it is the fourth column. The number is **2**. We find 2 down the side: it is the second row. We slide down column D and across row 2, and our fingers meet on the **pond**.
:::
:::

::: example Name the square {#ex-name}
Use the farm map. What is the name of the square with the goat?

::: solution
We find the goat and look straight up to the top of its column: the letter is **E**. Then we look straight across to the side of its row: the number is **3**. The goat is on **E3**.

Always say the letter first and then the number. "3E" would be read the wrong way round.
:::
:::

::: theorem Every square has one name {#thm-one-name}
Each square on a grid has exactly one name, and each name belongs to exactly one square.
:::

::: proof
A square is in one column and one row, so it has one letter and one number. And one column and one row cross at only one square, so a name like C2 can only mean that one square.
:::

Here is a game with names. Squares are coloured in a pattern, and the pattern makes a picture.

::: example A picture from names {#ex-picture}
On a grid with 5 columns (A to E) and 4 rows (1 to 4), colour these squares:

```text
B1, D1, A3, E3, B4, C4, D4
```

What picture do you get?

::: solution
We find each square with our two fingers and colour it. Shown with a dot for a white square and a hash (#) for a coloured one, the grid looks like this:

```text
. # . # .
. . . . .
# . . . #
. # # # .
```

B1 and D1 are two eyes. A3, E3 and the three squares B4, C4, D4 between them make a smile. It is a **smiley face**!
:::
:::

::: widget pixels
width: 5
height: 4
palette: white; blue
image: 00000; 00000; 00000; 00000
view: none
caption: Make the smiley face from the example. Column A is on the left and row 1 is at the top. Find each square with your fingers and click to colour it. Then make a picture of your own and tell a grown-up its square names.
:::

## Counting squares {#sec-counting}

Now we know where things are, we can ask how far apart they are. How many squares does the hen have to walk to get from B2 to the pond on D2?

::: warning Do not count the square you start on
A common slip is to count the square you start on as well, and get one too many. The hen starts on B2 and walks to C2 (that is 1) and then to D2 (that is 2). It walks **2** squares, not 3. Count the **hops**, not the squares your finger touches.
:::

::: algorithm Counting hops {#alg-hops}
1. Put your finger on the start square. Do not count yet.
2. Hop your finger to the next square and say "one".
3. Keep hopping, one square at a time, and say the next number each time.
4. When your finger lands on the end square, the last number you said is the number of squares.
:::

On the grid, we say which way to move using the sides of the page: **up**, **down**, **left** and **right**. "Up" means towards the top of the page, towards row 1.

::: example From the gate to the barn {#ex-gate}
On the farm map, the farmer is at the gate on A4. Say how to get to the barn on C1, moving only across and up (no slanting moves).

::: solution
The barn is in column C, which is 2 columns to the right of column A. It is in row 1, which is 3 rows up from row 4. So one way is:

```text
2 squares right
3 squares up
```

That is $2 + 3 = 5$ hops. Another way is 3 squares up first and then 2 squares right. That is also 5 hops, because it is the same hops in a different order. Check that the route does not walk through anything on the map: going right first passes B4 and C4, and C4 has the haystack! Going up first passes A3, where the tractor is. Farmers can climb over a haystack, but robots cannot, so in the next lesson we learn to plan routes that go round things.
:::
:::

::: quiz
How many squares apart are A3 and A1?
- [ ] 3
- [x] 2
- [ ] 1
::: solution
Start on A3 without counting. Hop to A2 ("one"), then to A1 ("two"). They are **2** squares apart.
:::
:::

## Squares for a robot {#sec-robot}

The robot in the picture lives on a grid. Its grid has no letters and numbers written on it, but you can count them: column A is on the left, and row 1 is at the top. So the bottom left corner of this grid is **A4**.

::: example A star hunt {#ex-star-hunt}
The robot starts on A4, facing right. Stars are on C4 and C2. The robot follows:

```text
forward 2
turn left
forward 2
```

Which squares does it pass through? Does it collect both stars?

::: solution
We hop with our finger and say the name of each square.

1. `forward 2`: A4 to **B4**, then **C4**. That is the first star.
2. `turn left`: the robot stays on C4 and turns to face up the page.
3. `forward 2`: C4 to **C3**, then **C2**. That is the second star.

The robot goes A4, B4, C4, C3, C2. It collects **both stars** and stops on C2.
:::
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
items: 3,4; 3,2
program: forward 2; left; forward 2
caption: Press Step and say the name of each square the robot lands on: A4, B4, C4… Does it pick up both stars?
:::

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
items: 3,4; 3,2; 5,2
editor: true
caption: Three stars this time. Say the name of each star's square first. Then use the buttons to collect all three and press Run.
:::

::: intuition For the grown-up
Naming a square by its column and row is the idea of **coordinates**, which children meet again on maps, in chess (where squares have names like e4), in games such as battleships, and in spreadsheets, where cell A1 is also at the top left. In maths lessons later on, coordinates are written $(x, y)$ and usually count upwards from the bottom, so it is worth saying out loud which corner is the start whenever you use a grid. Counting hops instead of squares is the first of many "off by one" puzzles that programmers meet; the finger-hopping habit really helps.
:::

::: history
In **1637**, a French thinker called **René Descartes** wrote a book showing how to say exactly where a point is by using two numbers: how far across and how far up. We still use his idea every day, in maps, in computer games and on every computer screen, where each tiny dot of colour has its own pair of numbers.
:::

## Try it yourself

**A floor grid.** With a grown-up, make a grid on the floor with masking tape, or use the paving slabs outside, or the squares of a big sheet of paper. Make it 4 squares by 4 squares. Stick paper letters A, B, C, D along one side and numbers 1, 2, 3, 4 down the other.

**Hide and find.** One person hides a small toy under a cup on a square and says the square's name. The other finds it. Then swap. Can you play a whole round with no wrong guesses?

**Draw a map.** Draw a map of your bedroom or garden on squared paper. Put letters along the top and numbers down the side. Which square is your bed in?

## Where this leads

Now that we can name squares and count hops, we can plan a robot's whole journey: that is [[floor-robots/planning-a-route]]. Grids come back in [[patterns-and-pictures]], where every square of a picture is a pixel.

::: summary
- A **grid** is a pattern of squares in straight lines.
- A **row** goes across; a **column** goes up and down.
- A square's **name** is its column letter and then its row number, such as **C2**.
- Every square has exactly one name, and every name means one square.
- To count how far apart two squares are, count the **hops**, not the start square.
- We say which way to move with up, down, left and right on the page.
:::

## Exercises

::: exercise Squares in a grid {level=1 check="12"}
How many squares are there in a grid with 3 rows and 4 columns? (Enter the number.)

::: solution
**12**. Each row has 4 squares and there are 3 rows: 4, 8, 12. Draw the grid and count the squares one by one to check.
:::
:::

::: exercise On the farm {level=1}
Use the farm map. What is on square **B2**? And on **C4**?

::: solution
B2 has the **hen**. C4 has the **haystack**. Find B along the top and 2 down the side, and slide your fingers until they meet.
:::
:::

::: exercise Say the name {level=1}
A square is in column D and row 3. What is its name?

::: solution
**D3**: the letter of the column first, then the number of the row.
:::
:::

::: exercise Hops along a row {level=2 check="4"}
How many hops is it from A2 to E2? (Enter the number.)

::: solution
**4**. Start on A2 without counting, then hop: B2 is one, C2 two, D2 three, E2 four. If your child says 5, they have counted the start square: try the hopping finger again.
:::
:::

::: exercise The hen and the goat {level=2}
On the farm map, the hen on B2 wants to visit the goat on E3. Say how far it must go across and how far up or down.

::: solution
From column B to column E is **3 squares right** (B to C, C to D, D to E). From row 2 to row 3 is **1 square down**. So: 3 squares right and 1 square down, 4 hops in all. Going right first passes C2 and D2, and D2 is the pond, so a hen that does not want wet feet goes 1 square down first and then 3 squares right.
:::
:::

::: exercise Collect the three stars {level=2}
In the second robot picture, the robot starts on A4 facing right. The stars are on C4, C2 and E2. Write a program that collects all three, and say the square where the robot stops.

::: solution
One program:

```text
forward 2
turn left
forward 2
turn right
forward 2
```

The robot goes A4, B4, **C4** (star), turns to face up, goes C3, **C2** (star), turns to face right and goes D2, **E2** (star). It stops on E2 with all three stars. Other programs work too; check any program by pressing Run.
:::
:::

::: exercise A grid on the floor {level=3}
Away from the screen. Make a 4 by 4 grid on the floor (masking tape, slabs or a big sheet of paper), with letters A to D across the top and numbers 1 to 4 down the side. Stand on A1. A grown-up calls out square names. Walk to each one, counting your hops out loud.

::: solution
Watch for two things: that your child finds the column with the letter and the row with the number (not the other way round), and that they count hops and not the square they start on. A good extra question: "Which square is 2 hops from where you are now?" There are usually several right answers, which is a nice discovery.
:::
:::

::: exercise Corner to corner {level=3 check="6"}
On a grid with columns A to D and rows 1 to 4, how many hops is the shortest way from A4 to D1, if you may only move across and up or down, never slanting? (Enter the number.)

::: solution
**6**. From column A to column D is 3 hops across, and from row 4 to row 1 is 3 hops up: $3 + 3 = 6$. There are many different shortest ways (20 of them!), such as 3 right then 3 up, or right, up, right, up, right, up. Every one of them has 3 hops across and 3 hops up, so every one is 6 hops long.
:::
:::

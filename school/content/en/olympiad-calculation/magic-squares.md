Here is a puzzle with nine cards, numbered $2$ to $10$. Lay them out in a $3 \times 3$ square so that every row, every column and both diagonals add up to the same total. Where would you start?

You could shuffle the cards for an hour. Or you could think first: what must the total be? Which card must go in the middle? Once we know those two things, the puzzle almost solves itself. In this lesson we learn the secrets of **magic squares** and of their cousins, the **number triangles**.

## The magic total {#sec-total}

::: definition Magic square {#def-magic}
A $3 \times 3$ **magic square** is a grid of nine numbers in which every row, every column and both diagonals have the same total. That total is the **magic total**. There are $8$ lines altogether: $3$ rows, $3$ columns and $2$ diagonals.
:::

The most famous magic square uses $1$ to $9$:
$$
\begin{array}{|c|c|c|} \hline 4 & 9 & 2 \\ \hline 3 & 5 & 7 \\ \hline 8 & 1 & 6 \\ \hline \end{array}
$$
Every line adds up to $15$. Why $15$?

::: theorem The magic total {#thm-total}
In a $3 \times 3$ magic square, the magic total is the sum of all nine numbers divided by $3$.
:::

::: proof
The three rows together hold every number exactly once. So the three row totals add up to the sum of all nine numbers. All three rows have the same total, so each one is a third of the sum. For $1$ to $9$ the sum is $45$ (Gauss's trick from [[olympiad-calculation/gauss-sums]]: $9 \times 10 \div 2$), and $45 \div 3 = 15$.
:::

::: example Cards 2 to 10 {#ex-total}
What is the magic total of a magic square made from the cards $2, 3, 4, \dots, 10$?
::: solution
The sum of the cards: $9$ numbers, first $+$ last $= 12$, so the sum is $12 \times 9 \div 2 = 54$.

The magic total is $54 \div 3 = 18$.
:::
:::

::: quiz
A magic square uses the numbers $11$ to $19$. What is the magic total?
- [ ] $15$
- [ ] $30$
- [x] $45$
::: solution
The sum is $(11 + 19) \times 9 \div 2 = 135$, and $135 \div 3 = 45$. (Each number is $10$ more than in the $1$ to $9$ square, so each line of three is $30$ more: $15 + 30 = 45$.)
:::
:::

## The centre {#sec-centre}

The middle square of the grid is special: four lines go through it (the middle row, the middle column and both diagonals). A corner is on three lines and an edge square on only two.

::: theorem The centre is a third of the magic total {#thm-centre}
In a $3 \times 3$ magic square with magic total $M$, the number in the centre is $M \div 3$. For $1$ to $9$ the centre is $15 \div 3 = 5$.
:::

::: proof
Add up the four lines through the centre: that is $4 \times M$. These four lines cover every square of the grid once, except the centre, which is counted four times, so three times too often. So $4 \times M$ equals the sum of all nine numbers plus three extra centres. The sum of all nine numbers is $3 \times M$ by [[#thm-total]]. So three centres make the extra $M$, and the centre is $M \div 3$.
:::

::: theorem Opposite pairs {#thm-pairs}
In a $3 \times 3$ magic square, two numbers opposite each other through the centre add up to twice the centre. In the $1$ to $9$ square they add to $10$: $4 + 6$, $9 + 1$, $2 + 8$, $3 + 7$.
:::

::: proof
Each opposite pair sits on a line with the centre. The line has total $M = 3 \times \text{centre}$, and the centre takes one share, so the pair takes the other two shares: $2 \times \text{centre}$.
:::

::: widget numberline
range: 0, 10
points: 1; 2; 3; 4; 5; 6; 7; 8; 9
drag: 5
caption: The numbers 1 to 9 sit evenly round 5. Pairs the same distance from 5 add to 10: 1 and 9, 2 and 8, 3 and 7, 4 and 6. That is why 5 goes in the centre and the pairs go opposite each other. Drag the point to 6: which numbers 2 to 10 pair up round it?
:::

::: example Building the square of 1 to 9 {#ex-build}
Build a magic square with $1$ to $9$ from scratch.
::: solution
By [[#thm-centre]], $5$ is in the centre, and by [[#thm-pairs]] the pairs $1$–$9$, $2$–$8$, $3$–$7$, $4$–$6$ sit opposite each other.

Where does $1$ go? A corner is on three lines, so a number in a corner needs three lines adding to $15$. The lines with $1$ in them can only be $1 + 5 + 9$ and $1 + 6 + 8$: just two. So $1$ is not in a corner; it goes in the middle of a side. In the same way $3$ only has $3 + 5 + 7$ and $3 + 4 + 8$, so $3$, $7$ and $9$ also go on the sides. The even numbers go in the corners.

Put $1$ at the bottom middle, so $9$ is top middle. The bottom row needs $14$ more from two even corners: $8 + 6$. Put $8$ bottom left and $6$ bottom right; then $2$ is top right and $4$ top left. The middle row is $3, 5, 7$. We get the square at the top of this lesson.
:::
:::

::: example Finish the square {#ex-finish}
A magic square uses $2$ to $10$. The top row is $5, \square, 3$ and the centre is $6$. Fill in the rest.
::: solution
From [[#ex-total]], $M = 18$, and the centre is $18 \div 3 = 6$. Opposite pairs add to $12$.

Top row: $5 + \square + 3 = 18$, so the top middle is $10$.

Opposites: bottom right $= 12 - 5 = 7$, bottom middle $= 12 - 10 = 2$, bottom left $= 12 - 3 = 9$.

Left column: $5 + \square + 9 = 18$, so the middle left is $4$, and the middle right is $12 - 4 = 8$.
$$
\begin{array}{|c|c|c|} \hline 5 & 10 & 3 \\ \hline 4 & 6 & 8 \\ \hline 9 & 2 & 7 \\ \hline \end{array}
$$
Check a diagonal: $5 + 6 + 7 = 18$, and the other: $3 + 6 + 9 = 18$.
:::
:::

::: warning Check all eight lines
A grid where the rows and columns work is not yet magic: the diagonals must work too. After filling a square, check all $8$ lines. Also check that you used each number exactly once.
:::

::: remark New squares from old
If you add the same number to every cell of a magic square, it stays magic: every line of three goes up by three times that number. Multiplying every cell by the same number also keeps it magic. The square in [[#ex-finish]] is the $1$ to $9$ square with $1$ added to every cell.
:::

## Number triangles {#sec-triangles}

::: definition Number triangle {#def-triangle}
In a **number triangle**, numbers are placed in circles along the three sides of a triangle, so that every side has the same total, the **side total**. The corner circles belong to two sides each.
:::

Here is one with the numbers $1$ to $6$: three corners and one circle in the middle of each side.
$$
\begin{array}{ccccc} & & 1 & & \\ & 5 & & 6 & \\ 3 & & 4 & & 2 \end{array}
$$
The sides are $1 + 6 + 2 = 9$, $2 + 4 + 3 = 9$ and $3 + 5 + 1 = 9$.

::: theorem Corners count twice {#thm-corners}
In a number triangle,
$$
3 \times \text{side total} = \text{sum of all the numbers} + \text{sum of the corners}.
$$
:::

::: proof
Add up the three sides. Every circle is counted once, except the corners, which are on two sides and so are counted twice. So the three sides together make all the numbers once, plus the corners once more.
:::

::: example The biggest side total {#ex-triangle-12}
Put $1$ to $6$ in a number triangle with three circles on each side so that the side total is as big as possible.
::: solution
The numbers add to $21$. By [[#thm-corners]], $3 \times \text{side total} = 21 + \text{corners}$. To make the side total big, put the biggest numbers in the corners: $4 + 5 + 6 = 15$. Then $3 \times \text{side total} = 36$, so the side total is $12$.

Now fill in the middles. Side $4$–$5$ needs $3$; side $5$–$6$ needs $1$; side $6$–$4$ needs $2$. Check: $4 + 3 + 5 = 12$, $5 + 1 + 6 = 12$, $6 + 2 + 4 = 12$.
:::
:::

::: quiz
In a number triangle with $1$ to $6$, the corners are $1$, $3$ and $5$. What is the side total?
- [x] $10$
- [ ] $9$
- [ ] $12$
::: solution
$3 \times \text{side total} = 21 + (1 + 3 + 5) = 30$, so the side total is $10$. One way to fill it: $1 + 6 + 3$, $3 + 2 + 5$, $5 + 4 + 1$.
:::
:::

::: history Squares in China and Europe
Chinese stories tell of the Lo Shu, a $1$ to $9$ square seen on the shell of a turtle. In 1275 the Chinese mathematician Yang Hui wrote about magic squares of many sizes and how to build them. In 1514 the German artist Albrecht Dürer put a $4 \times 4$ magic square into his picture *Melencolia I*; the two middle numbers of its bottom row show the year, $15$ and $14$.
:::

::: note For parents and teachers
Use nine numbered cards on a grid drawn on paper, so cards can be moved without rubbing out. Before shuffling, always ask "What is the total? What goes in the middle?". The usual mistakes are forgetting the diagonals and using a number twice. For number triangles, coloured counters for the corners help children see that corners count twice. Grids like these come back in [[olympiad-counting-logic/logical-reasoning]].
:::

## Where this leads

The trick of adding up lines and seeing which cells are counted more than once is called **double counting**, and it is one of the strongest tools in Olympiad mathematics. You will meet it again when counting in [[olympiad-counting-logic/ways-of-counting]]. Squares of other sizes have their own magic totals: try finding the total of a $4 \times 4$ square with $1$ to $16$ by the same reasoning as [[#thm-total]].

::: summary
- A **magic square** has the same total on all $8$ lines: $3$ rows, $3$ columns, $2$ diagonals.
- Magic total $=$ sum of all numbers $\div 3$. For $1$ to $9$ it is $15$.
- The centre is magic total $\div 3$, and opposite numbers through the centre add to twice the centre.
- Check all $8$ lines and that each number is used once.
- In a **number triangle**, $3 \times$ side total $=$ sum of all numbers $+$ sum of corners, because corners count twice.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-11-19 level=1 check="45"}
A magic square uses the numbers $11, 12, \dots, 19$. What is its magic total?
::: solution
The sum is $(11 + 19) \times 9 \div 2 = 135$. The magic total is $135 \div 3 = 45$.
:::
:::

::: exercise {#exr-row level=1 check="2"}
In a magic square with magic total $18$, one row is $9, \square, 7$. What is the missing number?
::: solution
$9 + 7 = 16$, and $18 - 16 = 2$. The missing number is $2$.
:::
:::

::: exercise {#exr-fours level=2 check="20"}
A magic square uses the numbers $4, 8, 12, \dots, 36$ (the four times table from $4$ to $36$). What number is in the centre?
::: solution
These are $1$ to $9$ multiplied by $4$. Their sum is $4 \times 45 = 180$, so the magic total is $60$ and the centre is $60 \div 3 = 20$. (Or: multiplying keeps the square magic, so the centre is $4 \times 5 = 20$.)
:::
:::

::: exercise {#exr-corner-sum level=2 check="7"}
A magic square uses $2$ to $10$. The top row is $5, 10, 3$ and the middle left number is $4$. What is the bottom right number?
::: solution
The magic total is $18$ and the centre is $6$. The bottom right is on a diagonal with $5$ and the centre: $18 - 5 - 6 = 7$.
:::
:::

::: exercise {#exr-triangle-10 level=2 check="10"}
The numbers $1$ to $6$ are put in a number triangle with three circles on each side. The corners are $1$, $3$ and $5$. What is the side total?
::: solution
$3 \times \text{side total} = 21 + 9 = 30$, so the side total is $10$. For example: $1 + 6 + 3$, $3 + 2 + 5$, $5 + 4 + 1$.
:::
:::

::: exercise {#exr-plus level=3 check="3"}
The numbers $1$ to $5$ are put in a plus shape: three in a row across and three in a column down, sharing the centre circle. The row and the column must have the same total. How many different numbers could go in the centre?
::: hint
Add the row and the column. Which circle is counted twice?
:::
::: solution
Row $+$ column $= 15 + \text{centre}$, because the centre is counted twice. Row and column are equal, so $15 + \text{centre}$ must be even, which means the centre is odd: $1$, $3$ or $5$.

Each works. Centre $1$: row $2, 1, 5$ and column $3, 1, 4$ (both $8$). Centre $3$: $1, 3, 5$ and $2, 3, 4$ (both $9$). Centre $5$: $1, 5, 4$ and $2, 5, 3$ (both $10$). So $3$ different numbers can go in the centre.
:::
:::

::: exercise {#exr-opposite level=3 check="2"}
A magic square uses $1$ to $9$, and $8$ is in the top left corner. What number is in the bottom right corner?
::: hint
Use [[#thm-pairs]].
:::
::: solution
The centre is $5$, and the top left and bottom right corners are opposite through the centre, so they add to $10$. The bottom right is $10 - 8 = 2$.
:::
:::

::: exercise {#exr-big-triangle level=3 check="6"}
The numbers $1$ to $9$ are put in a bigger number triangle: three corners and two circles along each side, so each side has four circles. Every side adds up to $17$. What is the sum of the three corners?
::: hint
Use [[#thm-corners]]: the rule works for any number of circles on a side.
:::
::: solution
Adding the three sides counts the corners twice: $3 \times 17 = 45 + \text{corners}$. So the corners add to $51 - 45 = 6$, which means they are $1$, $2$ and $3$.

One way to fill it: corners $1$, $2$, $3$ with sides $3, 8, 4, 2$ and $2, 9, 5, 1$ and $1, 7, 6, 3$, each adding to $17$.
:::
:::

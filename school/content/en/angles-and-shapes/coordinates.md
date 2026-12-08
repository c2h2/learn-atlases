In a game of battleships you call out a square: "C5!" The letter tells your friend which column and the number tells the row, and together they find exactly one square. Maps, chess boards and seats in a cinema all work in a similar way. Mathematicians use the same idea with two numbers, to say exactly where a point is on a flat surface. The two numbers are called **coordinates**, and in this lesson we learn to read them, plot them, and use them to find corners and lengths of shapes.

## The coordinate grid {#sec-grid}

::: definition Axes and origin {#def-axes}
A **coordinate grid** has two number lines at right angles. The line going across is the **$x$-axis**, and the line going up is the **$y$-axis**. They cross at the **origin**, the point where both are $0$.
:::

::: definition Coordinates {#def-coordinates}
The **coordinates** of a point are two numbers in brackets, separated by a comma: $(x, y)$.

- The first number, the **$x$-coordinate**, says how far **across** the point is from the origin.
- The second number, the **$y$-coordinate**, says how far **up** it is.

The origin is $(0, 0)$.
:::

The order matters. A saying to remember it: "**along the corridor, then up the stairs**". You walk along the corridor before you can go up the stairs, so the across number comes first.

::: widget plot
f: 3
x: 0, 8
y: 0, 8
equal: true
points: 1,3; 4,3; 7,3; 2,6; 5,1
caption: Five points on a grid. Read their coordinates: go across first, then up. The point at the top left is $(2, 6)$. Three of the points sit on the horizontal line: what do their coordinates have in common?
:::

::: example Reading coordinates {#ex-read}
Point $A$ is $4$ squares to the right of the origin and $2$ squares up. Point $B$ is on the $y$-axis, $3$ squares up. Write their coordinates.
::: solution
$A$: across $4$, up $2$, so $A = (4, 2)$.

$B$ is on the $y$-axis, so it has not moved across at all: its $x$-coordinate is $0$. It is $3$ up, so $B = (0, 3)$.
:::
:::

::: warning The wrong way round
The points $(4, 2)$ and $(2, 4)$ are **different** points: one is $4$ across and $2$ up, the other $2$ across and $4$ up. Swapping the numbers is the most common mistake with coordinates. Say "across, then up" every time.
:::

## Four quadrants {#sec-quadrants}

The axes do not have to stop at $0$. Just like a number line ([[place-value/negative-numbers]]), they carry on with negative numbers: to the **left** of the origin on the $x$-axis, and **down** below the origin on the $y$-axis.

::: definition Quadrants {#def-quadrants}
The two axes cut the grid into four parts called **quadrants**. Going anticlockwise from the top right:

- **first quadrant:** $x$ and $y$ both positive, like $(3, 2)$;
- **second quadrant:** $x$ negative, $y$ positive, like $(-3, 2)$;
- **third quadrant:** $x$ and $y$ both negative, like $(-3, -2)$;
- **fourth quadrant:** $x$ positive, $y$ negative, like $(3, -2)$.

Points on an axis are not in any quadrant.
:::

To plot $(-3, 2)$: start at the origin, go $3$ to the **left** (because $-3$ is negative), then $2$ **up**.

::: example Which quadrant? {#ex-quadrant}
Plot the points $P = (-4, -1)$, $Q = (2, -3)$ and $R = (-1, 5)$. Which quadrant is each one in?
::: solution
$P$: $4$ left, $1$ down. Both negative: **third** quadrant.

$Q$: $2$ right, $3$ down. $x$ positive, $y$ negative: **fourth** quadrant.

$R$: $1$ left, $5$ up. $x$ negative, $y$ positive: **second** quadrant.
:::
:::

::: quiz
Which point is $3$ squares to the left of the origin and $5$ squares down?
- [ ] $(3, 5)$
- [ ] $(-5, -3)$
- [x] $(-3, -5)$
::: solution
Across first: $3$ to the left is $x = -3$. Then up or down: $5$ down is $y = -5$. The point is $(-3, -5)$.
:::
:::

## Lines and lengths on the grid {#sec-lines}

::: theorem Points in a line {#thm-lines}
All the points on a **horizontal** line have the **same $y$-coordinate**. All the points on a **vertical** line have the **same $x$-coordinate**.
:::

::: proof
Moving along a horizontal line, you go across but never up or down. So the "up" number, the $y$-coordinate, stays the same while the $x$-coordinate changes. In the same way, moving along a vertical line you go up or down but never across, so the $x$-coordinate stays the same.
:::

::: theorem Lengths along a line {#thm-length}
For two points on a horizontal line, the distance between them is the bigger $x$-coordinate take away the smaller one. For two points on a vertical line, use the $y$-coordinates in the same way.
:::

::: proof
Two points on a horizontal line are like two numbers on the $x$-axis number line. Their distance apart is the number of steps from one number to the other, which is the bigger one take away the smaller one. When one of them is negative, count the steps to $0$ and on from $0$: from $-3$ to $4$ is $3$ steps to $0$ and $4$ more, $3 + 4 = 7$, and indeed $4 - (-3) = 7$.
:::

::: widget plot
f: 2; -3
x: -6, 6
y: -5, 5
equal: true
vlines: -4; 3
points: -4,2; 3,2; 3,-3; -4,-3
caption: A rectangle with one corner in each quadrant, drawn where the two horizontal lines and the two vertical lines cross. Read the coordinates of the corners. The top corners both have $y = 2$, the right-hand corners both have $x = 3$. How long is the top side? How long is the right-hand side?
:::

::: example Across the axis {#ex-across}
How far apart are the points $(-3, 2)$ and $(4, 2)$?
::: solution
Both points have $y$-coordinate $2$, so they are on the same horizontal line ([[#thm-lines]]).

From $x = -3$ to $x = 0$ is $3$ squares, and from $0$ to $4$ is $4$ more: $3 + 4 = 7$.

They are $7$ units apart.
:::
:::

::: example The missing corner {#ex-corner}
Three corners of a rectangle are $(1, 1)$, $(5, 1)$ and $(5, 4)$. The sides go along the grid lines. Find the fourth corner.
::: solution
The corners $(1, 1)$ and $(5, 1)$ are on the bottom side, and $(5, 1)$ and $(5, 4)$ are on the right-hand side.

The missing corner is at the top left. It is above $(1, 1)$, so its $x$-coordinate is $1$. It is level with $(5, 4)$, so its $y$-coordinate is $4$.

The fourth corner is $(1, 4)$.

The rectangle is $5 - 1 = 4$ units wide and $4 - 1 = 3$ units tall.
:::
:::

::: example A square in four quadrants {#ex-square}
Three corners of a square are $(-2, -1)$, $(2, -1)$ and $(2, 3)$. Find the fourth corner and the perimeter of the square.
::: solution
The missing corner is above $(-2, -1)$, so its $x$-coordinate is $-2$, and level with $(2, 3)$, so its $y$-coordinate is $3$. It is $(-2, 3)$.

The bottom side goes from $x = -2$ to $x = 2$: $2 + 2 = 4$ units. (The right side, from $y = -1$ to $y = 3$, is also $4$ units: it really is a square.)

Perimeter: $4 \times 4 = 16$ units.
:::
:::

::: quiz
The points $(3, 7)$ and $(3, -2)$ are joined by a straight line. What kind of line is it?
- [ ] horizontal
- [x] vertical
- [ ] slanting
::: solution
Both points have the same $x$-coordinate, $3$, so the line between them goes straight up and down: it is vertical. It is $7 - (-2) = 9$ units long.
:::
:::

::: application Maps and screens
Map grid references work like coordinates: first the "eastings" across, then the "northings" up. A computer or phone screen is a grid of tiny dots, and every dot has coordinates; a game moves a character by changing its coordinates many times a second. (On most screens the $y$-coordinate counts **down** from the top corner, not up!)
:::

::: history Descartes and the grid
The French thinker **René Descartes** published a book called *La Géométrie* in $1637$. In it he described points and curves using numbers, so that geometry problems could be solved with calculations. The coordinate grid is often called the **Cartesian grid** after him (his name in Latin was Cartesius). Around the same time, another French mathematician, **Pierre de Fermat**, had very similar ideas.
:::

::: note For parents and teachers
Battleships on squared paper is a perfect game for practising coordinates, and it can be played in all four quadrants. "Along the corridor, then up the stairs" helps with the order; expect the two numbers to be swapped for a while. With negative coordinates, children often count the origin as a step; counting the **jumps** between grid lines, not the lines themselves, avoids this. Next: [[angles-and-shapes/translation-and-reflection]].
:::

## Where this leads {#sec-leads}

In [[angles-and-shapes/translation-and-reflection]] we move shapes around the grid and watch their coordinates change. In secondary school, the coordinates of points on a straight line follow a rule, which gives the equation of the line ([[sequences-and-graphs/coordinates-and-lines]]), and graphs of all kinds ([[sequences-and-graphs/real-life-graphs]]) are drawn on coordinate grids.

::: summary
- A point on a grid has **coordinates** $(x, y)$: across first, then up.
- The **$x$-axis** goes across, the **$y$-axis** goes up, and they cross at the **origin** $(0, 0)$.
- Negative $x$ means left of the origin; negative $y$ means below it. The axes cut the grid into four **quadrants**.
- Points on a horizontal line share their $y$-coordinate; points on a vertical line share their $x$-coordinate.
- The length of a horizontal line is the difference of the $x$-coordinates (count through $0$ when one is negative).
- A missing corner of a rectangle takes its $x$-coordinate from one neighbour and its $y$-coordinate from the other.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-x level=1 check="7"}
What is the $x$-coordinate of the point $(7, -2)$?
::: solution
The $x$-coordinate is the first number: $7$.
:::
:::

::: exercise {#exr-left level=1 check="-3"}
Point $A$ is $3$ squares to the left of the origin and $5$ squares up. What is its $x$-coordinate?
::: solution
Left of the origin means a negative $x$-coordinate: $x = -3$. The point is $A = (-3, 5)$.
:::
:::

::: exercise {#exr-dist level=1 check="7"}
How far apart are the points $(2, 1)$ and $(9, 1)$?
::: solution
They are on the same horizontal line ($y = 1$). The distance is $9 - 2 = 7$ units.
:::
:::

::: exercise {#exr-dist-neg level=2 check="9"}
How far apart are the points $(-5, 3)$ and $(4, 3)$?
::: solution
From $x = -5$ to $0$ is $5$ units, and from $0$ to $4$ is $4$ more: $5 + 4 = 9$ units.
:::
:::

::: exercise {#exr-treasure level=2 check="4"}
A pirate starts at $(-2, -3)$. She walks $5$ squares right and $7$ squares up. What is the $y$-coordinate of the place where she stops?
::: solution
Up $7$ from $y = -3$: $-3 + 7 = 4$. (Her $x$-coordinate is $-2 + 5 = 3$, so she stops at $(3, 4)$.)
:::
:::

::: exercise {#exr-area level=2 check="20"}
Three corners of a rectangle are $(-2, 1)$, $(3, 1)$ and $(3, 5)$. Its sides go along the grid lines. What is its area, in squares?
::: solution
The bottom side goes from $x = -2$ to $x = 3$: $2 + 3 = 5$ units wide. The right-hand side goes from $y = 1$ to $y = 5$: $5 - 1 = 4$ units tall. Area $= 5 \times 4 = 20$ squares. (The fourth corner is $(-2, 5)$.)
:::
:::

::: exercise {#exr-midpoint level=3 check="1"}
What is the $x$-coordinate of the point exactly halfway between $(-4, 2)$ and $(6, 2)$?
::: hint
How far apart are the two points? Go half of that distance from the left-hand point.
:::
::: solution
The points are $4 + 6 = 10$ units apart. Halfway is $10 \div 2 = 5$ units from each end. Starting at $x = -4$ and going $5$ to the right: $-4 + 5 = 1$. The halfway point is $(1, 2)$.
:::
:::

::: exercise {#exr-perimeter level=3 check="28"}
A rectangle has its sides along the grid lines. Two opposite corners are $(-3, -2)$ and $(5, 4)$. What is its perimeter?
::: hint
Find the other two corners first, or work out the width from the $x$-coordinates and the height from the $y$-coordinates.
:::
::: solution
Width: from $x = -3$ to $x = 5$ is $3 + 5 = 8$ units. Height: from $y = -2$ to $y = 4$ is $2 + 4 = 6$ units. Perimeter $= 8 + 6 + 8 + 6 = 28$ units. (The other corners are $(5, -2)$ and $(-3, 4)$.)
:::
:::

::: exercise {#exr-whole-points level=3 check="7"}
How many points with whole-number coordinates lie on the straight line from $(-3, 0)$ to $(3, 0)$, counting both ends?
::: hint
List the $x$-coordinates. Do not forget $0$.
:::
::: solution
The points are $(-3, 0)$, $(-2, 0)$, $(-1, 0)$, $(0, 0)$, $(1, 0)$, $(2, 0)$ and $(3, 0)$: $7$ points. The line is $6$ units long, but there is one more point than there are steps, because of the point at the start.
:::
:::

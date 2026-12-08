In a board game a square is named by a letter and a number, such as "C4"; on a map a grid reference finds a village. Mathematics uses the same idea with two numbers, called **coordinates**. But coordinates can do much more than name places. Take the rule "$y$ is one more than twice $x$". The pairs that obey it — $(0, 1)$, $(1, 3)$, $(2, 5)$, $(3, 7)$, … — are points, and when you plot them they line up perfectly. An equation has become a picture, and the picture is a straight line.

This lesson revises the coordinate grid of [[angles-and-shapes/coordinates]], then studies the simplest lines — horizontal and vertical ones — finds the point halfway between two others, and plots lines such as $y = 2x + 1$ from their equations.

## The coordinate grid {#sec-grid}

::: definition Coordinates {#def-coordinates}
Two number lines at right angles, the horizontal **$x$-axis** and the vertical **$y$-axis**, cross at the **origin** $O$. A point $P$ is described by its **coordinates** $(x, y)$: $x$ says how far $P$ is to the right of the origin (negative means to the left) and $y$ says how far it is above the origin (negative means below). The origin is $(0, 0)$. The axes split the plane into four **quadrants**.
:::

The order matters: $(2, 5)$ and $(5, 2)$ are different points. "Along the corridor, then up the stairs" is one way to remember that $x$ comes first.

| quadrant | sign of $x$ | sign of $y$ | example |
|---|---|---|---|
| first (top right) | $+$ | $+$ | $(3, 2)$ |
| second (top left) | $-$ | $+$ | $(-3, 2)$ |
| third (bottom left) | $-$ | $-$ | $(-3, -2)$ |
| fourth (bottom right) | $+$ | $-$ | $(3, -2)$ |

Points on an axis, such as $(0, 4)$ or $(-2, 0)$, are not in any quadrant.

::: example Completing a rectangle {#ex-rectangle}
Three corners of a rectangle are $A(-3, 2)$, $B(1, 2)$ and $C(1, -1)$. Find the fourth corner $D$, and the length, width and area of the rectangle.
::: solution
$A$ and $B$ have the same $y$-coordinate, so $AB$ is horizontal; $B$ and $C$ have the same $x$-coordinate, so $BC$ is vertical. The fourth corner must be below $A$ and level with $C$: $D(-3, -1)$.

The length $AB$ is the distance from $x = -3$ to $x = 1$, which is $1 - (-3) = 4$ units. The width $BC$ is the distance from $y = 2$ down to $y = -1$, which is $2 - (-1) = 3$ units. The area is $4 \times 3 = 12$ square units.
:::
:::

## Horizontal and vertical lines {#sec-hv}

Mark several points with $y$-coordinate $3$: $(-2, 3)$, $(0, 3)$, $(1, 3)$, $(4, 3)$. They all sit at the same height, so they lie on one horizontal line. Every point of that line has $y = 3$, and every point with $y = 3$ is on it. We say that $y = 3$ is the **equation** of the line.

::: definition Equation of a line {#def-equation}
An **equation of a line** (or of any graph) is an equation in $x$ and $y$ that is true for the coordinates of every point on the line and false for every point not on it.
:::

::: theorem Horizontal and vertical lines {#thm-hv}
For any number $k$:

- the horizontal line through $(0, k)$ has equation $y = k$;
- the vertical line through $(k, 0)$ has equation $x = k$.

In particular the $x$-axis is the line $y = 0$ and the $y$-axis is the line $x = 0$.
:::

::: proof
A point is on the horizontal line through $(0, k)$ exactly when it is at the same height as $(0, k)$, that is, exactly when its $y$-coordinate is $k$; its $x$-coordinate can be anything. So $y = k$ is true for the points of the line and false for all other points, which is what [[#def-equation]] asks. The argument for vertical lines is the same with the roles of $x$ and $y$ swapped. The $x$-axis is the horizontal line through the origin, so it is $y = 0$; the $y$-axis is $x = 0$.
:::

::: warning Which letter for which line?
It feels natural to think "horizontal goes along the $x$-axis, so it must be $x = \ldots$", but that is backwards. On a horizontal line it is the $y$-coordinate that stays fixed, so its equation is $y = k$. A vertical line has fixed $x$, so it is $x = k$. If in doubt, write down two points on the line and see which coordinate is the same.
:::

::: example Equations of lines {#ex-hv}
(a) Write down the equation of the line through $(5, -2)$ and $(5, 7)$. (b) Write down the equation of the line through $(-4, 6)$ parallel to the $x$-axis. (c) Where do the lines $x = 3$ and $y = -2$ meet?
::: solution
(a) Both points have $x = 5$, so the line is vertical: $x = 5$.

(b) A line parallel to the $x$-axis is horizontal, so its points all have the same $y$-coordinate as $(-4, 6)$: $y = 6$.

(c) The meeting point is on both lines, so it has $x = 3$ and $y = -2$: it is $(3, -2)$.
:::
:::

::: quiz
Which is the equation of the line through $(2, -5)$ and $(-7, -5)$?
- [ ] $x = 2$
- [x] $y = -5$
- [ ] $x = -5$
- [ ] $y = x - 7$
::: solution
Both points have $y$-coordinate $-5$, so the line is horizontal with equation $y = -5$.
:::
:::

## Midpoints {#sec-midpoints}

::: definition Line segment and midpoint {#def-midpoint}
The **line segment** $AB$ is the part of a line between the points $A$ and $B$. Its **midpoint** is the point on $AB$ halfway between $A$ and $B$.
:::

To go from $A(2, 1)$ to $B(8, 5)$ you go $6$ to the right and $4$ up. Halfway is $3$ to the right and $2$ up from $A$, which is $(5, 3)$. Notice that $5$ is halfway between $2$ and $8$, and $3$ is halfway between $1$ and $5$: each coordinate of the midpoint is the **mean** of the coordinates of the ends.

::: theorem The midpoint formula {#thm-midpoint}
The midpoint of the segment joining $(x_1, y_1)$ and $(x_2, y_2)$ is

$$
\left( \frac{x_1 + x_2}{2},\; \frac{y_1 + y_2}{2} \right).
$$ {#eq-midpoint}
:::

::: proof
Let $A = (x_1, y_1)$, $B = (x_2, y_2)$ and $M = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$. Going from $A$ to $M$, the $x$-coordinate changes by $\frac{x_1 + x_2}{2} - x_1 = \frac{x_2 - x_1}{2}$; going from $M$ to $B$ it changes by $x_2 - \frac{x_1 + x_2}{2} = \frac{x_2 - x_1}{2}$, the same amount. In the same way the $y$-coordinate changes by $\frac{y_2 - y_1}{2}$ on each half. So the move from $A$ to $M$ is exactly the same as the move from $M$ to $B$: the same distance across and the same distance up. Draw the two right-angled triangles with these moves as their shorter sides: they are congruent, so their slanting sides $AM$ and $MB$ point in the same direction — $M$ is on the segment $AB$ — and have the same length. So $M$ is the midpoint.
:::

::: example Finding a midpoint {#ex-midpoint}
Find the midpoint of the segment joining $P(-3, 7)$ and $Q(5, -1)$.
::: solution
By [[#eq-midpoint]] the midpoint is

$$
\left( \frac{-3 + 5}{2}, \frac{7 + (-1)}{2} \right) = \left( \frac{2}{2}, \frac{6}{2} \right) = (1, 3).
$$

Check: from $P$ to $(1, 3)$ is $4$ right and $4$ down; from $(1, 3)$ to $Q$ is again $4$ right and $4$ down. ✓
:::
:::

::: example Finding the other end {#ex-other-end}
The midpoint of $AB$ is $M(1, 3)$, and $A$ is $(-2, 7)$. Find $B$.
::: solution
From $A$ to $M$ is $3$ right ($-2 \to 1$) and $4$ down ($7 \to 3$). The same move again takes $M$ to $B$: $B = (1 + 3, 3 - 4) = (4, -1)$.

Or with the formula: $\frac{-2 + x}{2} = 1$ gives $x = 4$, and $\frac{7 + y}{2} = 3$ gives $y = -1$.
:::
:::

## Plotting lines from equations {#sec-plotting}

Most equations involve both $x$ and $y$. To draw the graph of $y = 2x + 1$, choose some values of $x$, work out $y$ for each, and plot the points. A **table of values** keeps this tidy:

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $y = 2x + 1$ | $-3$ | $-1$ | $1$ | $3$ | $5$ | $7$ |

The points $(-2, -3)$, $(-1, -1)$, $(0, 1)$, $(1, 3)$, $(2, 5)$, $(3, 7)$ lie on a straight line. Join them with a ruler and extend the line past the ends: every point on it — including points like $(0.5, 2)$ between the ones you plotted — fits the equation.

::: theorem Equal steps give a straight line {#thm-straight}
For any numbers $m$ and $c$, the graph of $y = mx + c$ is a straight line.
:::

::: proof
Take any point $P$ on the graph, with $x$-coordinate $p$. Moving $1$ to the right, to $x = p + 1$, changes $y$ from $mp + c$ to $m(p + 1) + c = mp + c + m$: an increase of exactly $m$, wherever $P$ is. More generally, moving $h$ to the right always raises $y$ by $mh$. So from any point of the graph to any other point to its right, the move is "$h$ across, $mh$ up" for some $h$. The right-angled triangles made by such moves all have the same shape (the upright side is always $m$ times the flat side), so their slanting sides all point in the same direction. A path that always heads in the same direction is a straight line.
:::

This is why you need only a few points to draw a line — two are enough, and a third is a check: if the three points are not in a line, one of them has been worked out wrongly.

It also links back to [[sequences-and-graphs/sequences]]. The linear sequence $3, 5, 7, 9, \ldots$ has $n$th term $2n + 1$, so its terms, plotted against their positions, are the points $(1, 3)$, $(2, 5)$, $(3, 7)$, … — points of the line $y = 2x + 1$.

::: widget plot
f: a*x + b
sliders: a=2:-4:4:0.5; b=1:-6:6:1
x: -5, 5
y: -10, 10
points: -2,-3; -1,-1; 0,1; 1,3; 2,5; 3,7
equal: true
caption: The line $y = ax + b$ with the six points from the table for $y = 2x + 1$. Change $a$ and $b$ and watch the line leave the points; set them back to $2$ and $1$ and every point lies on the line again. Try $a = 0$: which kind of line do you get, and what is its equation?
:::

::: example A line that goes down {#ex-plot-down}
Draw the graph of $y = 3 - x$ for $-2 \le x \le 4$. Do the points $(5, -2)$ and $(-1, 5)$ lie on the line?
::: solution
Table of values:

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|---|---|
| $y = 3 - x$ | $5$ | $4$ | $3$ | $2$ | $1$ | $0$ | $-1$ |

Plot the points and join them with a ruler: the line goes **down** from left to right, crossing the $y$-axis at $(0, 3)$ and the $x$-axis at $(3, 0)$.

For $(5, -2)$: substitute $x = 5$, giving $y = 3 - 5 = -2$. This matches, so $(5, -2)$ is on the line (just beyond the part drawn).

For $(-1, 5)$: when $x = -1$, $y = 3 - (-1) = 4$, not $5$. So $(-1, 5)$ is **not** on the line; it is one unit above it.
:::
:::

To test whether a point is on a line you do not need a drawing at all: substitute its coordinates into the equation and see whether the equation is true.

::: quiz
Which point lies on the line $y = 4x - 7$?
- [ ] $(2, 2)$
- [x] $(3, 5)$
- [ ] $(0, 7)$
- [ ] $(-1, -3)$
::: solution
Substitute each $x$: $x = 2$ gives $1$; $x = 3$ gives $12 - 7 = 5$ ✓; $x = 0$ gives $-7$; $x = -1$ gives $-11$. Only $(3, 5)$ fits.
:::
:::

::: widget plot
f: 2*x + 1
x: -4, 5
y: -6, 8
hlines: 3
vlines: 1
points: 1,3
equal: true
caption: The line $y = 2x + 1$ together with the horizontal line $y = 3$ and the vertical line $x = 1$. All three pass through the point $(1, 3)$, because $2 \times 1 + 1 = 3$. Where would the horizontal line $y = 7$ meet $y = 2x + 1$?
:::

::: intuition Where a line crosses the axes
A line crosses the $y$-axis where $x = 0$, and the $x$-axis where $y = 0$. For $y = 2x + 1$: at $x = 0$, $y = 1$, so it crosses the $y$-axis at $(0, 1)$. At $y = 0$, $2x + 1 = 0$, so $x = -\frac{1}{2}$ and it crosses the $x$-axis at $\left(-\frac{1}{2}, 0\right)$. These two crossing points are often the quickest way to draw a line.
:::

::: history Descartes and Fermat
The idea that an equation in $x$ and $y$ describes a curve is called **coordinate geometry**. It was worked out in the $1630$s by two Frenchmen independently: René Descartes, in *La Géométrie* ($1637$), and Pierre de Fermat, whose work circulated in letters at about the same time. Neither drew the axes and quadrants we use today — that tidy picture grew up later — but the key idea is theirs: geometry problems about curves can be turned into algebra problems about equations, and back. The coordinates $(x, y)$ are still called **Cartesian coordinates** after Descartes.
:::

## Where this leads {#sec-leads}

In [[sequences-and-graphs/gradient-and-intercept]] you will see exactly what the numbers $m$ and $c$ in $y = mx + c$ do to the line, and how to find the equation of a line from two of its points. The distance between two points needs Pythagoras' theorem ([[geometric-reasoning/pythagoras]]), and many other curves — parabolas, circles, exponential curves — have equations too: see [[quadratics/the-discriminant]] and [[functions-and-graphs/graph-shapes]].

::: summary
- A point is given by coordinates $(x, y)$: across first, then up. Negative coordinates go left or down.
- The equation of a line is true for exactly the points on the line.
- Horizontal lines are $y = k$; vertical lines are $x = k$. The $x$-axis is $y = 0$ and the $y$-axis is $x = 0$.
- The midpoint of $(x_1, y_1)$ and $(x_2, y_2)$ is $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$.
- To draw $y = mx + c$, make a table of values, plot at least three points and join them with a ruler.
- A point lies on a line exactly when its coordinates make the equation true.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-vertical level=1}
Write down the equation of (a) the line through $(4, -1)$ and $(4, 6)$, (b) the horizontal line through $(-3, 8)$, (c) the $y$-axis.
::: solution
(a) Both points have $x = 4$, so the line is $x = 4$. (b) $y = 8$. (c) $x = 0$.
:::
:::

::: exercise {#exr-midpoint level=1}
Find the midpoint of the segment joining $(-2, 3)$ and $(6, 9)$.
::: solution
$\left(\frac{-2 + 6}{2}, \frac{3 + 9}{2}\right) = (2, 6)$.
:::
:::

::: exercise {#exr-table level=1 check="17"}
Complete a table of values for $y = 2x - 3$ for $x = -1, 0, 1, 2, 3$. What is $y$ when $x = 10$?
::: solution
The $y$-values are $-5, -3, -1, 1, 3$. When $x = 10$, $y = 20 - 3 = 17$.
:::
:::

::: exercise {#exr-on-line level=2 check="12"}
Show that $(7, 11)$ lies on the line $y = 2x - 3$. The point $(k, 21)$ also lies on this line; find $k$.
::: solution
When $x = 7$, $y = 14 - 3 = 11$, so $(7, 11)$ is on the line. For $(k, 21)$: $2k - 3 = 21$, so $2k = 24$ and $k = 12$.
:::
:::

::: exercise {#exr-other-end level=2}
$M(4, 1)$ is the midpoint of $AB$, where $A$ is $(1, -4)$. Find the coordinates of $B$.
::: solution
From $A$ to $M$ is $3$ right and $5$ up. The same move from $M$ gives $B = (4 + 3, 1 + 5) = (7, 6)$. Check: $\left(\frac{1 + 7}{2}, \frac{-4 + 6}{2}\right) = (4, 1)$. ✓
:::
:::

::: exercise {#exr-area-box level=2 check="30"}
The lines $x = -2$, $x = 4$, $y = 1$ and $y = 6$ enclose a rectangle. Find its area.
::: solution
The width is the distance from $x = -2$ to $x = 4$, which is $6$; the height is from $y = 1$ to $y = 6$, which is $5$. The area is $6 \times 5 = 30$ square units.
:::
:::

::: exercise {#exr-meet-horizontal level=2 check="5"}
The line $y = 3x - 6$ meets the horizontal line $y = 9$ at a point $P$. Find the $x$-coordinate of $P$. Where does $y = 3x - 6$ cross each axis?
::: solution
At $P$, $3x - 6 = 9$, so $3x = 15$ and $x = 5$: $P$ is $(5, 9)$.

It crosses the $y$-axis where $x = 0$: $y = -6$, at $(0, -6)$. It crosses the $x$-axis where $y = 0$: $3x - 6 = 0$, so $x = 2$, at $(2, 0)$.
:::
:::

::: exercise {#exr-triangle-area level=3 check="18"}
The lines $y = x + 2$, $x = 4$ and $y = 0$ enclose a triangle. Find its area.
::: hint
Find the three corners, where each pair of lines meets. Sketch it.
:::
::: solution
$y = x + 2$ meets $y = 0$ where $x = -2$: corner $(-2, 0)$. It meets $x = 4$ where $y = 6$: corner $(4, 6)$. The lines $x = 4$ and $y = 0$ meet at $(4, 0)$.

The triangle has a right angle at $(4, 0)$. Its base along the $x$-axis runs from $-2$ to $4$, length $6$, and its height up the line $x = 4$ is $6$. The area is $\frac{1}{2} \times 6 \times 6 = 18$ square units.
:::
:::

::: exercise {#exr-quarters level=3}
$A$ is $(1, 2)$ and $B$ is $(9, 6)$. Find the three points that divide the segment $AB$ into four equal parts.
::: hint
The midpoint splits $AB$ into two halves; split each half again.
:::
::: solution
The midpoint of $AB$ is $M = \left(\frac{1 + 9}{2}, \frac{2 + 6}{2}\right) = (5, 4)$. The midpoint of $AM$ is $\left(\frac{1 + 5}{2}, \frac{2 + 4}{2}\right) = (3, 3)$, and the midpoint of $MB$ is $\left(\frac{5 + 9}{2}, \frac{4 + 6}{2}\right) = (7, 5)$.

The points are $(3, 3)$, $(5, 4)$ and $(7, 5)$. Each step from $A$ to $B$ is $2$ across and $1$ up, a quarter of the whole move of $8$ across and $4$ up.
:::
:::

::: exercise {#exr-equal-coords level=3 check="-1"}
Find the point on the line $y = 2x + 1$ whose two coordinates are equal. Give its $x$-coordinate.
::: hint
"Equal coordinates" means the point is also on the line $y = x$.
:::
::: solution
We need $y = x$ and $y = 2x + 1$ together, so $x = 2x + 1$, which gives $x = -1$. The point is $(-1, -1)$. Check: $2 \times (-1) + 1 = -1$. ✓
:::
:::

Two gyms charge differently. Gym A has a joining fee of £$30$ and then charges £$5$ a visit; Gym B has no joining fee but charges £$8$ a visit. Which is cheaper? It depends on how often you go. Draw the cost of each gym against the number of visits: two straight lines. Where Gym B's line is lower, B is cheaper; where A's is lower, A is cheaper; and where the lines **cross**, the two gyms cost the same. That crossing point answers the question, and finding where lines cross is a way of solving equations — even two equations at once.

You will need to draw lines from their equations ([[sequences-and-graphs/coordinates-and-lines]]) and to read gradients and intercepts ([[sequences-and-graphs/gradient-and-intercept]]). The algebra of [[expressions-and-equations/linear-equations]] gives a way to check every answer.

## Solving an equation with a graph {#sec-one-equation}

The gyms cost $30 + 5v$ and $8v$ pounds for $v$ visits. They cost the same when $30 + 5v = 8v$. On a graph, the left side is the line $y = 30 + 5x$ and the right side is the line $y = 8x$.

::: theorem Solutions are crossing points {#thm-crossing}
The solutions of an equation "expression in $x$ $=$ expression in $x$" are the $x$-coordinates of the points where the graphs of $y = \text{left side}$ and $y = \text{right side}$ meet.
:::

::: proof
Call the two sides $L(x)$ and $R(x)$. A point $(p, q)$ is on both graphs exactly when $q = L(p)$ and $q = R(p)$. If such a point exists, then $L(p) = R(p)$, so $x = p$ is a solution. Conversely, if $x = p$ is a solution, then $L(p)$ and $R(p)$ are the same number $q$, and the point $(p, q)$ lies on both graphs. So the solutions are exactly the $x$-coordinates of the meeting points.
:::

For the gyms, the lines $y = 30 + 5x$ and $y = 8x$ meet at $(10, 80)$: $10$ visits cost £$80$ at either gym. Algebra agrees: $30 + 5v = 8v$ gives $30 = 3v$, so $v = 10$. For fewer than $10$ visits the line $y = 8x$ is lower, so Gym B is cheaper; for more than $10$ visits Gym A is cheaper.

::: widget plot
f: 30 + 5*x; 8*x
x: 0, 20
y: 0, 160
points: 10,80
labels: Gym A: $y = 30 + 5x$; Gym B: $y = 8x$
caption: The cost in pounds of $x$ visits to each gym. The lines cross at $(10, 80)$. To the left of the crossing, which line is lower? Read off the cost of $15$ visits at each gym, and check with the formulas.
:::

A special case: to solve $mx + c = k$, where $k$ is a number, draw $y = mx + c$ and the horizontal line $y = k$, and read off the $x$-coordinate where they meet.

::: example Reading solutions from a graph {#ex-read}
Use graphs to solve (a) $2x + 1 = 7$, (b) $3 - x = 2x - 3$.
::: solution
(a) Draw $y = 2x + 1$ and the horizontal line $y = 7$. They meet at $(3, 7)$, so $x = 3$. Check: $2 \times 3 + 1 = 7$. ✓

(b) Draw $y = 3 - x$ (through $(0, 3)$ and $(3, 0)$) and $y = 2x - 3$ (through $(0, -3)$ and $(3, 3)$). They meet at $(2, 1)$, so $x = 2$. Check: $3 - 2 = 1$ and $4 - 3 = 1$. ✓
:::
:::

::: quiz
The lines $y = 4x - 5$ and $y = x + 4$ meet at a point. What is its $x$-coordinate?
- [ ] $1$
- [x] $3$
- [ ] $-3$
- [ ] $7$
::: solution
They meet where $4x - 5 = x + 4$, so $3x = 9$ and $x = 3$. Both lines give $y = 7$ there: the crossing point is $(3, 7)$.
:::
:::

## Simultaneous equations {#sec-simultaneous}

Sometimes there are two unknowns and two facts about them. "Two numbers add up to $6$, and one is twice the other" gives

$$
x + y = 6 \quad \text{and} \quad y = 2x.
$$

Each equation on its own has infinitely many solutions — $x + y = 6$ is true for $(1, 5)$, $(2, 4)$, $(6, 0)$, $(-1, 7)$, … — but we want a pair that makes **both** true.

::: definition Simultaneous equations {#def-simultaneous}
Two equations in the same two unknowns, $x$ and $y$, that must both be true at the same time are called **simultaneous equations**. A **solution** is a pair of values $(x, y)$ that makes both equations true.
:::

::: theorem The solution is where the lines meet {#thm-meet}
The solutions of a pair of simultaneous linear equations are exactly the points that lie on both of their graphs.
:::

::: proof
By the meaning of the equation of a line ([[sequences-and-graphs/coordinates-and-lines#def-equation]]), a pair $(x, y)$ makes the first equation true exactly when the point $(x, y)$ is on the first line, and makes the second equation true exactly when it is on the second line. So it makes both true exactly when the point is on both lines.
:::

To solve simultaneous equations graphically:

1. Draw both lines on the same axes (rearrange into $y = mx + c$ if that helps, or find where each crosses the axes).
2. Read off the coordinates of the point where they cross.
3. Check by substituting both values into **both** original equations.

::: example Two numbers {#ex-two-numbers}
Solve $x + y = 6$ and $y = 2x$ graphically.
::: solution
$x + y = 6$ crosses the axes at $(6, 0)$ and $(0, 6)$. $y = 2x$ passes through $(0, 0)$, $(1, 2)$ and $(3, 6)$. Drawn on the same axes, the lines cross at $(2, 4)$.

So $x = 2$, $y = 4$. Check: $2 + 4 = 6$ ✓ and $4 = 2 \times 2$ ✓. The two numbers are $2$ and $4$.
:::
:::

::: example Rearranging first {#ex-rearrange}
Solve graphically: $2x + y = 7$ and $x - y = -1$.
::: solution
Rearrange each into $y = \ldots$: the first is $y = 7 - 2x$ and the second is $y = x + 1$.

Table of values:

| $x$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $y = 7 - 2x$ | $7$ | $5$ | $3$ | $1$ |
| $y = x + 1$ | $1$ | $2$ | $3$ | $4$ |

At $x = 2$ both give $y = 3$: the lines cross at $(2, 3)$. Check in the original equations: $2 \times 2 + 3 = 7$ ✓ and $2 - 3 = -1$ ✓. So $x = 2$, $y = 3$.
:::
:::

::: widget plot
f: a*x + b; c*x + d
sliders: a=-2:-4:4:0.5; b=7:-8:8:1; c=1:-4:4:0.5; d=1:-8:8:1
x: -6, 6
y: -8, 10
points: 2,3
labels: $y = ax + b$; $y = cx + d$
caption: The two lines of [[#ex-rearrange]], $y = 7 - 2x$ and $y = x + 1$, crossing at the solution $(2, 3)$. Change the sliders to make other pairs of equations and read off where they cross. Make the two gradients equal: what happens to the solution?
:::

::: warning A graph gives an estimate — check it
Reading from a graph is only as accurate as the drawing. If the lines cross between grid lines, you can only estimate the solution, and a small error in drawing a line moves the crossing point. Always check a graphical solution by substituting into both equations. If the check fails, either redraw more carefully or solve with algebra ([[quadratics/simultaneous-equations]]). And always give **both** values: the answer is a pair, not a single number.
:::

::: example When the answer is not a whole number {#ex-fraction}
Solve $y = x + 1$ and $y = 4 - x$.
::: solution
The lines cross between grid points, somewhere near $(1.5, 2.5)$. To make sure, use [[#thm-crossing]]: they meet where $x + 1 = 4 - x$, so $2x = 3$ and $x = 1.5$. Then $y = 1.5 + 1 = 2.5$.

Check: $4 - 1.5 = 2.5$. ✓ The solution is $x = 1.5$, $y = 2.5$. The graph found it approximately; the algebra made it exact.
:::
:::

## How many solutions? {#sec-how-many}

Two straight lines in a plane can meet once, never, or everywhere.

::: theorem Number of solutions {#thm-number}
A pair of simultaneous linear equations, written as $y = m_1 x + c_1$ and $y = m_2 x + c_2$, has

- exactly one solution if $m_1 \neq m_2$ (the lines cross once);
- no solution if $m_1 = m_2$ and $c_1 \neq c_2$ (the lines are parallel);
- infinitely many solutions if $m_1 = m_2$ and $c_1 = c_2$ (the two equations describe the same line).
:::

::: proof
By [[#thm-meet]] the solutions are the points on both lines, and these satisfy $m_1 x + c_1 = m_2 x + c_2$, that is, $(m_1 - m_2)x = c_2 - c_1$. If $m_1 \neq m_2$, there is exactly one $x$, namely $\frac{c_2 - c_1}{m_1 - m_2}$, and then one $y$. If $m_1 = m_2$, the left side is $0$: when $c_1 \neq c_2$ the equation reads $0 = $ a non-zero number, so there is no solution; when $c_1 = c_2$ it reads $0 = 0$, true for every $x$, and every point of the line is a solution. This is the same argument as for parallel lines in [[sequences-and-graphs/parallel-and-perpendicular#thm-parallel]].
:::

::: example Spotting a pair with no solution {#ex-no-solution}
How many solutions does each pair have? (a) $y = 2x + 1$ and $4x - 2y = 6$. (b) $y = 2x + 1$ and $6x - 3y = -3$.
::: solution
(a) Rearranging $4x - 2y = 6$: $2y = 4x - 6$, so $y = 2x - 3$. Both lines have gradient $2$ but different intercepts ($1$ and $-3$): they are parallel, and there is **no** solution. No pair of numbers can make $y$ equal to both $2x + 1$ and $2x - 3$.

(b) Rearranging $6x - 3y = -3$: $3y = 6x + 3$, so $y = 2x + 1$. This is the same line as the first equation, so there are **infinitely many** solutions: every point on the line, such as $(0, 1)$, $(1, 3)$, $(2, 5)$.
:::
:::

::: quiz
How many solutions does the pair $y = 3 - x$ and $2x + 2y = 6$ have?
- [ ] none
- [ ] exactly one
- [ ] exactly two
- [x] infinitely many
::: solution
Dividing $2x + 2y = 6$ by $2$ gives $x + y = 3$, that is, $y = 3 - x$: the same line. Every point on it is a solution.
:::
:::

::: application Meeting in the middle
Two friends live $20$ km apart and set off towards each other at $9$:$00$: Ana walks at $5$ km/h and Ben cycles at $15$ km/h. Measure distance from Ana's home and time $t$ in hours after $9$:$00$. Ana's distance–time line is $y = 5t$; Ben starts at $20$ and comes closer at $15$ km/h, so his line is $y = 20 - 15t$. They meet where the lines cross: $5t = 20 - 15t$ gives $t = 1$, $y = 5$. They meet at $10$:$00$, $5$ km from Ana's home. Planners use the same idea to find when two trains on a line will pass each other, or when one company's costs overtake another's.
:::

::: history Tables of counting rods
Simultaneous linear equations are very old. Chapter $8$ of the Chinese classic *The Nine Chapters on the Mathematical Art*, compiled by about the $1$st century AD, is called *fangcheng* ("rectangular arrays"). It solves problems with two, three and more unknowns — such as the yields of different grades of grain — by setting out the numbers in columns of counting rods and combining the columns until one unknown at a time can be read off. The method is essentially the elimination taught today. The graphical method of this lesson had to wait for coordinate geometry in the $17$th century.
:::

## Where this leads {#sec-leads}

The graphical method shows **why** two linear equations usually have one solution, but algebra gives exact answers faster: elimination and substitution are in [[quadratics/simultaneous-equations]], which also solves a linear equation together with a quadratic one — a line meeting a curve. Solving equations by finding where graphs cross works for any equation, even ones algebra cannot solve neatly: see [[functions-and-graphs/graph-shapes]]. Harder problems on lines meeting are in [[olympiad-algebra-1/competition-graphs]].

::: summary
- The solutions of "left side $=$ right side" are the $x$-coordinates where $y = \text{left side}$ and $y = \text{right side}$ cross.
- Simultaneous equations need a pair $(x, y)$ that makes both equations true: the point where their lines meet.
- To solve graphically: draw both lines on the same axes, read off the crossing point, check in both equations.
- Graphical answers can be approximate; algebra makes them exact.
- Two lines with different gradients meet once; parallel lines give no solution; the same line gives infinitely many.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-horizontal level=1 check="4"}
The line $y = 3x - 2$ is drawn, together with the line $y = 10$. At what value of $x$ do they meet? Which equation does this solve?
::: solution
They meet where $3x - 2 = 10$, so $3x = 12$ and $x = 4$. This solves the equation $3x - 2 = 10$.
:::
:::

::: exercise {#exr-crossing-y level=1 check="5"}
The lines $y = x + 2$ and $y = 8 - x$ cross at a point. Find its $y$-coordinate.
::: solution
They cross where $x + 2 = 8 - x$, so $2x = 6$ and $x = 3$. Then $y = 3 + 2 = 5$. The point is $(3, 5)$.
:::
:::

::: exercise {#exr-is-solution level=1}
Is $x = 2$, $y = -1$ a solution of the simultaneous equations $x + y = 1$ and $3x - y = 7$?
::: solution
$2 + (-1) = 1$ ✓ and $3 \times 2 - (-1) = 6 + 1 = 7$ ✓. Both equations are true, so yes: the lines meet at $(2, -1)$.
:::
:::

::: exercise {#exr-solve level=2 check="3"}
Solve graphically: $y = 2x - 1$ and $x + y = 5$. Give the value of $y$.
::: solution
Rearrange the second equation: $y = 5 - x$. Table of values: for $x = 0, 1, 2, 3$, the first line gives $-1, 1, 3, 5$ and the second gives $5, 4, 3, 2$. Both give $3$ at $x = 2$, so the lines meet at $(2, 3)$: $x = 2$, $y = 3$. Check: $2 \times 2 - 1 = 3$ ✓, $2 + 3 = 5$ ✓.
:::
:::

::: exercise {#exr-how-many level=2}
Without drawing, say how many solutions each pair has.

(a) $y = 3x + 1$ and $6x - 2y = 4$ (b) $y = 3x + 1$ and $2y = 6x + 2$ (c) $y = 3x + 1$ and $y = 1 - 3x$
::: solution
(a) $2y = 6x - 4$, so $y = 3x - 2$: same gradient, different intercept. Parallel, **no** solution.

(b) $y = 3x + 1$: the same line. **Infinitely many** solutions.

(c) Gradients $3$ and $-3$ differ, so **exactly one** solution. ($3x + 1 = 1 - 3x$ gives $x = 0$, so it is $(0, 1)$.)
:::
:::

::: exercise {#exr-plans level=2 check="40"}
Phone plan A costs £$10$ a month plus $5$p per minute of calls; plan B costs £$4$ a month plus $20$p per minute. For how many minutes do the plans cost the same? Which plan is cheaper for $60$ minutes?
::: solution
In pence: A costs $1000 + 5m$ and B costs $400 + 20m$. They are equal when $1000 + 5m = 400 + 20m$, so $600 = 15m$ and $m = 40$ minutes (both cost $1200$p $=$ £$12$).

For $60$ minutes: A costs $1000 + 300 = 1300$p $=$ £$13$ and B costs $400 + 1200 = 1600$p $=$ £$16$. Plan A is cheaper: beyond $40$ minutes, A's line (gradient $5$) is below B's (gradient $20$).
:::
:::

::: exercise {#exr-triangle level=2 check="16"}
The lines $y = x$, $y = 8 - x$ and $y = 0$ enclose a triangle. Find the corners of the triangle and its area.
::: solution
$y = x$ and $y = 8 - x$ meet where $x = 8 - x$, so $x = 4$: at $(4, 4)$. $y = x$ meets $y = 0$ at $(0, 0)$, and $y = 8 - x$ meets $y = 0$ at $(8, 0)$.

The base along the $x$-axis is $8$ and the height is $4$, so the area is $\frac{1}{2} \times 8 \times 4 = 16$ square units.
:::
:::

::: exercise {#exr-meeting level=3 check="6.25"}
Two towns, $A$ and $B$, are $20$ km apart. Ana leaves $A$ at $9$:$00$ and walks towards $B$ at $5$ km/h. Ben leaves $B$ at $9$:$20$ and cycles towards $A$ at $15$ km/h. At what time do they meet, and how far from $A$ (in km)?
::: hint
Measure distance from $A$ and time $t$ in hours after $9$:$00$. Ben starts at $t = \frac{1}{3}$.
:::
::: solution
Ana's distance from $A$ is $y = 5t$. Ben starts at $y = 20$ when $t = \frac{1}{3}$ and gets closer at $15$ km/h, so $y = 20 - 15\left(t - \frac{1}{3}\right) = 25 - 15t$.

They meet where $5t = 25 - 15t$: $20t = 25$, so $t = 1.25$ hours, that is, at $10$:$15$. The distance from $A$ is $5 \times 1.25 = 6.25$ km.

Check: Ben cycles for $\frac{11}{12}$ hour ($55$ minutes), covering $15 \times \frac{11}{12} = 13.75$ km, and $6.25 + 13.75 = 20$. ✓
:::
:::

::: exercise {#exr-find-k level=3 check="1"}
The lines $y = kx + 3$ and $y = 2x - 1$ meet at a point with $x$-coordinate $4$. Find $k$.
::: hint
First find the meeting point using the line you know completely.
:::
::: solution
At $x = 4$ the line $y = 2x - 1$ has $y = 7$, so the meeting point is $(4, 7)$. It is also on $y = kx + 3$: $7 = 4k + 3$, so $k = 1$. The lines are $y = x + 3$ and $y = 2x - 1$, and indeed $4 + 3 = 7$. ✓
:::
:::

::: exercise {#exr-concurrent level=3}
Show that the three lines $y = x + 1$, $y = 7 - x$ and $y = 2x - 2$ all pass through one point. Is the same true of $y = x + 1$, $y = 7 - x$ and $y = 2x - 1$?
::: hint
Find where two of the lines meet, then test that point in the third equation.
:::
::: solution
$y = x + 1$ and $y = 7 - x$ meet where $x + 1 = 7 - x$, so $x = 3$ and $y = 4$: at $(3, 4)$. On the third line, $x = 3$ gives $y = 2 \times 3 - 2 = 4$. So $(3, 4)$ is on all three lines: they pass through one point.

For $y = 2x - 1$: at $x = 3$ it gives $y = 5 \neq 4$, so it misses $(3, 4)$. The first two lines meet **only** at $(3, 4)$ (their gradients differ, so by [[#thm-number]] they meet once), so no point lies on all three lines. The three lines enclose a small triangle instead.
:::
:::

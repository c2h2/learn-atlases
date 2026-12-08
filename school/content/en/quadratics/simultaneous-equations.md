At a cinema, two adult tickets and three child tickets cost £29, while one adult ticket and two child tickets cost £17. How much is each ticket? There are two unknowns, the adult price $a$ and the child price $c$ (in pounds), and two facts about them:

$$
2a + 3c = 29, \qquad a + 2c = 17.
$$

Neither equation alone fixes the prices: $2a + 3c = 29$ is true for $a = 10, c = 3$, for $a = 4, c = 7$, and for infinitely many other pairs. But only one pair makes **both** equations true at the same time. Doubling the second equation gives $2a + 4c = 34$; comparing it with the first, the extra child ticket must account for the extra £5, so $c = 5$, and then $a = 17 - 10 = 7$. An adult ticket costs £7 and a child ticket £5. Check: $14 + 15 = 29$ and $7 + 10 = 17$. ✓

Equations that must hold together are called **simultaneous equations**. This chapter revises the two methods for a pair of linear equations — elimination and substitution — explains what the solution means on a graph, and then extends substitution to the case at the heart of this course: one linear equation and one quadratic.

## Simultaneous equations and their graphs {#sec-meaning}

::: definition Simultaneous equations {#def-system}
A set of **simultaneous equations** in the unknowns $x$ and $y$ is a collection of equations that must all hold at once. A **solution** is a pair of values $(x, y)$ that satisfies every equation in the set. To **solve** the set is to find all its solutions.
:::

Each linear equation in $x$ and $y$, such as $x + 2y = 7$, is satisfied by all the points of a straight line, as in [[sequences-and-graphs/coordinates-and-lines]]. A solution of two such equations is a point that lies on **both** lines: an intersection point. This gives a picture of every system of equations — and, as [[sequences-and-graphs/solving-with-graphs]] showed, a way to estimate solutions by drawing. Algebra gives the exact values.

Two straight lines in a plane can meet in exactly one point, be parallel and never meet, or be the same line. So a pair of linear equations has exactly one solution, no solution, or infinitely many. When a line meets a curve, other numbers of intersections are possible, as we will see at the end of the chapter.

::: widget plot
f: (16 - 3x)/2; x/2
x: -2, 8
y: -2, 9
points: 4,2
labels: 3x+2y=16; x-2y=0
caption: The lines $3x + 2y = 16$ and $x - 2y = 0$, rearranged as $y = \tfrac{16 - 3x}{2}$ and $y = \tfrac{x}{2}$, meet at the single point $(4, 2)$ — the solution found in [[#ex-elim-add]].
:::

## Elimination {#sec-elimination}

The idea of elimination is to combine the two equations so that one unknown disappears.

::: theorem Combining equations {#thm-combine}
If $(x, y)$ satisfies both $P = Q$ and $R = S$, then it also satisfies $P + R = Q + S$, $P - R = Q - S$ and $kP = kQ$ for any number $k$. If $k \ne 0$, replacing one equation of a pair by $k$ times itself, or by its sum with a multiple of the other, does not change the set of solutions.
:::

::: proof
If $P = Q$ and $R = S$ as numbers, then adding equal amounts to equal amounts gives equal results: $P + R = Q + S$; similarly for subtraction and for multiplication by $k$. So every solution of the old pair satisfies the new equations.

Conversely, the steps can be undone: from $kP = kQ$ with $k \ne 0$ we recover $P = Q$ by dividing by $k$, and from $P + mR = Q + mS$ together with $R = S$ we recover $P = Q$ by subtracting $m$ times the second equation. So every solution of the new pair satisfies the old pair too, and the solution sets are the same.
:::

The method:

1. If necessary, multiply one or both equations so that one unknown has the same coefficient (or opposite coefficients) in both.
2. Subtract the equations if the coefficients are the same, add them if they are opposite. One unknown is eliminated.
3. Solve for the remaining unknown, then substitute back into either original equation to find the other.
4. Check in the equation you did *not* use in step 3.

A helpful memory aid: **S**ame **S**igns **S**ubtract. Before you start, line the equations up so that the $x$-terms, the $y$-terms and the numbers sit in the same columns; most errors in elimination come from subtracting a term from the wrong column, or from forgetting to multiply the right-hand side when scaling an equation.

::: example Adding to eliminate {#ex-elim-add}
Solve $3x + 2y = 16$ and $x - 2y = 0$.
::: solution
The $y$-coefficients are $+2$ and $-2$: opposite, so add the equations:

$$
(3x + 2y) + (x - 2y) = 16 + 0 \quad\Longrightarrow\quad 4x = 16 \quad\Longrightarrow\quad x = 4.
$$

Substitute into the second equation: $4 - 2y = 0$, so $y = 2$. Check in the first: $3(4) + 2(2) = 12 + 4 = 16$. ✓ The solution is $x = 4$, $y = 2$.
:::
:::

::: example Multiplying first {#ex-elim-scale}
Solve $3x + 4y = 5$ and $2x - 3y = 9$.
::: solution
No coefficient matches, so make the $x$-coefficients equal to $6$: multiply the first equation by $2$ and the second by $3$:

$$
6x + 8y = 10, \qquad 6x - 9y = 27.
$$

Same signs, so subtract: $(6x + 8y) - (6x - 9y) = 10 - 27$, that is $17y = -17$ and $y = -1$.

Substitute into the first original equation: $3x - 4 = 5$, so $x = 3$. Check in the second: $2(3) - 3(-1) = 6 + 3 = 9$. ✓ The solution is $x = 3$, $y = -1$.
:::
:::

::: quiz
To eliminate $y$ from $5x + 3y = 11$ and $2x + 4y = 10$, what should you do?
- [ ] Add the two equations
- [ ] Subtract the second equation from the first
- [x] Multiply the first by $4$, the second by $3$, and subtract
- [ ] Multiply the first by $2$, the second by $5$, and add
::: solution
The $y$-coefficients become $12$ and $12$, with the same sign, so subtract: $(20x + 12y) - (6x + 12y) = 44 - 30$, giving $14x = 14$ and $x = 1$, then $y = 2$. The last option would eliminate $x$ only if you *subtracted*, since $10x$ and $10x$ have the same sign.
:::
:::

## Substitution {#sec-substitution}

When one equation already gives one unknown in terms of the other — "$y = \ldots$" or "$x = \ldots$" — it is quicker to **substitute** that expression into the other equation. This leaves one equation in one unknown.

::: example Substitution {#ex-subst}
Solve $y = 2x - 1$ and $3x + 2y = 12$.
::: solution
Replace $y$ in the second equation by $2x - 1$, with brackets:

$$
3x + 2(2x - 1) = 12 \quad\Longrightarrow\quad 3x + 4x - 2 = 12 \quad\Longrightarrow\quad 7x = 14 \quad\Longrightarrow\quad x = 2.
$$

Then $y = 2(2) - 1 = 3$. Check in the second equation: $6 + 6 = 12$. ✓
:::
:::

Substitution is the method that generalises: elimination relies on matching coefficients, which works only for linear equations, while substitution works whenever one unknown can be expressed in terms of the other. That is why it is the method for the second half of this chapter.

::: remark No solution or infinitely many
Try to solve $2x + y = 3$ and $4x + 2y = 7$. Doubling the first gives $4x + 2y = 6$, and subtracting from the second gives $0 = 1$ — impossible. There is no solution: the two lines are parallel, both with gradient $-2$. Now try $2x + y = 3$ and $4x + 2y = 6$: the second is just twice the first, subtracting gives $0 = 0$, and every point of the line $y = 3 - 2x$ is a solution. When elimination makes *both* unknowns disappear, look at what is left: a false statement means no solutions, a true one means infinitely many.
:::

::: application Mixtures and break-even points
Simultaneous linear equations model any situation with two unknown quantities and two pieces of information: the prices of two items from two receipts, the amounts of two solutions mixed to a given strength, or the number of items at which a firm's costs and income are equal (its *break-even point*, where the cost line and the income line cross). With more unknowns we need more equations; large systems with thousands of unknowns are solved by computers, using exactly the elimination method of this chapter organised as an algorithm.
:::

## One linear and one quadratic equation {#sec-quadratic}

Now suppose one equation is linear and the other contains squares or products of the unknowns, for example

$$
y = x + 1, \qquad y = x^2 - 1.
$$

Graphically we want the points where a straight line meets a curve. Elimination by matching coefficients will not work, but substitution does.

::: theorem Solving a linear–quadratic pair {#thm-linquad}
To solve one linear and one quadratic equation in $x$ and $y$:

1. rearrange the linear equation to make $x$ or $y$ the subject;
2. substitute into the quadratic equation, giving a quadratic equation in one unknown;
3. solve it, by factorising, completing the square or the formula;
4. substitute **each** root into the **linear** equation to find the matching value of the other unknown.

The solutions come in pairs, and there are at most two of them.
:::

::: proof
Step 1 is possible because a linear equation $px + qy = r$ with $q \ne 0$ can be rearranged as $y = \dfrac{r - px}{q}$ (if $q = 0$, then $p \ne 0$ and we make $x$ the subject instead). A pair $(x, y)$ satisfies both equations exactly when $y$ is given by this formula **and** $x$ satisfies the equation obtained by substituting it into the quadratic one. That equation has degree at most $2$ in $x$, so it has at most two roots (or every $x$ works, which happens only in degenerate cases such as a quadratic equation that is really a product of the line with another line). Each root $x$ gives exactly one $y$ from the linear equation, which is why the linear one must be used in step 4.
:::

::: example A line and a parabola {#ex-parabola}
Solve $y = x + 1$ and $y = x^2 - 1$.
::: solution
Substitute $y = x + 1$ into the second equation:

$$
x + 1 = x^2 - 1 \quad\Longrightarrow\quad x^2 - x - 2 = 0 \quad\Longrightarrow\quad (x - 2)(x + 1) = 0.
$$

So $x = 2$ or $x = -1$. From $y = x + 1$: when $x = 2$, $y = 3$; when $x = -1$, $y = 0$. The solutions are $(2, 3)$ and $(-1, 0)$ — the two points where the line crosses the parabola.
:::
:::

::: example A line and a circle {#ex-circle}
Solve $x + y = 7$ and $x^2 + y^2 = 25$.
::: solution
From the linear equation, $y = 7 - x$. Substitute:

$$
x^2 + (7 - x)^2 = 25 \quad\Longrightarrow\quad 2x^2 - 14x + 49 = 25 \quad\Longrightarrow\quad 2x^2 - 14x + 24 = 0.
$$

Divide by $2$: $x^2 - 7x + 12 = 0$, so $(x - 3)(x - 4) = 0$ and $x = 3$ or $x = 4$. Then $y = 7 - x$ gives $y = 4$ or $y = 3$. The solutions are $x = 3, y = 4$ and $x = 4, y = 3$. (The equation $x^2 + y^2 = 25$ describes a circle of radius $5$ centred at the origin; see [[functions-and-graphs/circles-and-coordinate-geometry]].)
:::
:::

::: example A product term {#ex-product}
Solve $x - y = 1$ and $x^2 + xy = 6$.
::: solution
From the linear equation, $y = x - 1$. Substitute:

$$
x^2 + x(x - 1) = 6 \quad\Longrightarrow\quad 2x^2 - x - 6 = 0 \quad\Longrightarrow\quad (2x + 3)(x - 2) = 0.
$$

So $x = 2$ or $x = -\tfrac{3}{2}$. Then $y = x - 1$ gives $y = 1$ or $y = -\tfrac{5}{2}$. The solutions are $(2, 1)$ and $\left(-\tfrac{3}{2}, -\tfrac{5}{2}\right)$.

Check the second pair in the quadratic equation: $x^2 + xy = \tfrac{9}{4} + \tfrac{15}{4} = \tfrac{24}{4} = 6$. ✓
:::
:::

Which unknown should you make the subject? Choose the one that avoids fractions. In $2x + y = 5$ it is $y$ ($y = 5 - 2x$); in $x - 3y = 2$ it is $x$ ($x = 3y + 2$). Making $x$ the subject of $2x + y = 5$ would give $x = \tfrac{5 - y}{2}$, and squaring that fraction makes the algebra longer and slips more likely. If both choices lead to fractions, pick the one with the smaller denominator, and multiply through by it as soon as the quadratic equation appears.

::: quiz
You solve $y = 2x - 3$ together with $x^2 + y = 5$ and find $x = 2$ or $x = -4$. Which pairs are the solutions?
- [x] $(2, 1)$ and $(-4, -11)$
- [ ] $(2, 1)$ and $(-4, 11)$
- [ ] $(2, -1)$ and $(-4, -11)$
- [ ] $(2, 1)$ only
::: solution
Use the linear equation $y = 2x - 3$: $x = 2$ gives $y = 1$, and $x = -4$ gives $y = -11$. Check the second pair in $x^2 + y = 5$: $16 - 11 = 5$. ✓ Both roots give genuine solutions.
:::
:::

::: warning Pair the values correctly
The answer to a pair of simultaneous equations is a set of **pairs**, not a list of $x$-values and a list of $y$-values. In [[#ex-parabola]], writing "$x = 2, -1$ and $y = 3, 0$" hides which goes with which; write $(2, 3)$ and $(-1, 0)$. And always find $y$ from the **linear** equation. Using the quadratic one can produce extra values that are not solutions: in [[#ex-circle]], putting $x = 3$ into $x^2 + y^2 = 25$ gives $y = \pm 4$, but $(3, -4)$ does not satisfy $x + y = 7$.
:::

::: widget plot
f: x^2 - 1; x + k
x: -4, 4
y: -3, 8
sliders: k=1:-3:4:0.25
labels: y=x^2-1; y=x+k
caption: The parabola $y = x^2 - 1$ and the line $y = x + k$. For $k = 1$ they meet at $(2, 3)$ and $(-1, 0)$, as in [[#ex-parabola]]. Lower $k$: the two points move together, merge when $k = -\tfrac{5}{4}$ (the line is a tangent), and disappear below that.
:::

## How many solutions? {#sec-count}

The figure shows that a line and a parabola can meet twice, once or not at all, and the algebra explains why. After substituting, we get a quadratic equation in one unknown, and by [[quadratics/the-discriminant#thm-roots]] its discriminant decides how many real roots it has. Each root gives exactly one intersection point. So:

- $\Delta > 0$: two intersection points — the line cuts the curve;
- $\Delta = 0$: one point — the line is a **tangent**;
- $\Delta < 0$: no points — the line misses the curve.

For the figure: substituting $y = x + k$ into $y = x^2 - 1$ gives $x^2 - x - (1 + k) = 0$, with $\Delta = 1 + 4(1 + k) = 5 + 4k$. This is zero when $k = -\tfrac{5}{4}$, positive above that value and negative below it — exactly what the slider shows.

::: example Showing that a line misses a circle {#ex-miss}
Show that the line $y = 2x - 6$ does not meet the circle $x^2 + y^2 = 4$.
::: solution
Substitute $y = 2x - 6$:

$$
x^2 + (2x - 6)^2 = 4 \quad\Longrightarrow\quad 5x^2 - 24x + 36 = 4 \quad\Longrightarrow\quad 5x^2 - 24x + 32 = 0.
$$

Its discriminant is $\Delta = 24^2 - 4 \times 5 \times 32 = 576 - 640 = -64 < 0$. The quadratic has no real roots, so there are no intersection points: the line misses the circle.
:::
:::

::: quiz
After substituting a line into a curve you obtain $x^2 - 6x + 9 = 0$. What does this tell you?
- [ ] The line meets the curve at $x = 3$ and $x = -3$
- [x] The line is a tangent to the curve, touching it where $x = 3$
- [ ] The line does not meet the curve
- [ ] The line meets the curve at two points with the same $y$-value
::: solution
$x^2 - 6x + 9 = (x - 3)^2$ has discriminant $36 - 36 = 0$ and the single repeated root $x = 3$. One point of contact means the line is a tangent there.
:::
:::

::: history
The oldest systematic method for simultaneous linear equations is in Chapter 8 of the Chinese classic *The Nine Chapters on the Mathematical Art*, compiled about two thousand years ago. Its method, called *fangcheng* ("rectangular arrays"), set out the coefficients of several equations as columns of counting rods on a board and eliminated unknowns by subtracting multiples of one column from another — the same steps as [[#thm-combine]], applied to arrays of numbers. The method also required calculating with negative numbers, and the book gives rules for doing so. In Europe the method became standard much later and is known today as *Gaussian elimination*, after Carl Friedrich Gauss, who used it in the early nineteenth century.
:::

## Where this leads {#sec-next}

Linear–quadratic pairs are the main tool of coordinate geometry: intersections of lines with circles, and tangents to circles, in [[functions-and-graphs/circles-and-coordinate-geometry]]. The idea "substitute to reduce to one unknown" also solves curve–curve intersections and appears in [[differentiation/implicit-and-parametric]]. Systems with many unknowns, solved by elimination organised with matrices, are a central topic of linear algebra after school.

::: summary
- A solution of simultaneous equations satisfies all of them at once; graphically it is an intersection point.
- **Elimination**: scale the equations to match the coefficients of one unknown, then add (opposite signs) or subtract (same signs).
- **Substitution**: put "$y = \ldots$" from one equation into the other. It also works when one equation is quadratic.
- Two linear equations have one solution, none (parallel lines) or infinitely many (the same line).
- For a linear and a quadratic equation: substitute the linear one into the quadratic, solve, and find the partner values from the **linear** equation. Give answers as pairs.
- The discriminant of the resulting quadratic counts the intersections: two, one (tangent) or none.
:::

## Exercises

::: exercise Sum and difference {level=1 check="7"}
Solve $x + y = 10$ and $x - y = 4$. Enter $x$.
::: solution
Adding: $2x = 14$, so $x = 7$; then $y = 3$. Check: $7 - 3 = 4$. ✓
:::
:::

::: exercise Subtracting {level=1 check="3"}
Solve $2x + y = 11$ and $x + y = 7$. Enter $y$.
::: solution
Subtracting the second from the first: $x = 4$. Then $y = 7 - 4 = 3$. Check: $8 + 3 = 11$. ✓
:::
:::

::: exercise Substituting {level=1 check="9"}
Solve $y = 3x$ and $x + y = 12$. Enter $y$.
::: solution
Substituting: $x + 3x = 12$, so $x = 3$ and $y = 9$.
:::
:::

::: exercise Scaling both {level=2 check="-9/2"}
Solve $5x + 2y = 1$ and $3x - 4y = 24$. Enter $y$.
::: solution
Double the first: $10x + 4y = 2$. Add the second: $13x = 26$, so $x = 2$. Then $10 + 2y = 1$ gives $y = -\tfrac{9}{2}$. Check: $3(2) - 4\left(-\tfrac{9}{2}\right) = 6 + 18 = 24$. ✓
:::
:::

::: exercise Fruit prices {level=2 check="50"}
Three apples and two pears cost £1.90; two apples and five pears cost £2.00. Find the price of one apple in pence.
::: solution
In pence: $3a + 2p = 190$ and $2a + 5p = 200$. Multiply by $2$ and $3$: $6a + 4p = 380$ and $6a + 15p = 600$. Subtract: $11p = 220$, so $p = 20$. Then $3a = 190 - 40 = 150$ and $a = 50$. An apple costs $50$p, a pear $20$p. Check: $100 + 100 = 200$. ✓
:::
:::

::: exercise A line and y = x² {level=2 check="9"}
Find the points where the line $y = x + 6$ meets the curve $y = x^2$. Enter the $y$-coordinate of the point with positive $x$-coordinate.
::: solution
$x^2 = x + 6$ gives $x^2 - x - 6 = 0$, $(x - 3)(x + 2) = 0$, so $x = 3$ or $x = -2$. From $y = x + 6$ the points are $(3, 9)$ and $(-2, 4)$.
:::
:::

::: exercise A line and a circle {level=2}
Solve $y = 2x + 5$ and $x^2 + y^2 = 10$.
::: solution
Substitute: $x^2 + (2x + 5)^2 = 10$, so $5x^2 + 20x + 25 = 10$, $5x^2 + 20x + 15 = 0$ and $x^2 + 4x + 3 = 0$. Then $(x + 1)(x + 3) = 0$, so $x = -1$ or $x = -3$, and $y = 2x + 5$ gives $y = 3$ or $y = -1$. The solutions are $(-1, 3)$ and $(-3, -1)$. Check: $1 + 9 = 10$ and $9 + 1 = 10$. ✓
:::
:::

::: exercise A tangent through a fixed point {level=3 check="2"}
The line $y = kx - 1$ is a tangent to the curve $y = x^2$. Find the two possible values of $k$, and enter the positive one.
::: hint
Substitute and set the discriminant equal to zero.
:::
::: solution
$x^2 = kx - 1$ gives $x^2 - kx + 1 = 0$. A tangent needs $\Delta = k^2 - 4 = 0$, so $k = 2$ or $k = -2$. For $k = 2$ the point of contact is $(1, 1)$; for $k = -2$ it is $(-1, 1)$.
:::
:::

::: exercise Missing a circle {level=3}
Find the set of values of $c$ for which the line $y = x + c$ does not meet the circle $x^2 + y^2 = 8$.
::: hint
After substituting, the discriminant is an expression in $c$; it must be negative.
:::
::: solution
Substitute: $x^2 + (x + c)^2 = 8$, so $2x^2 + 2cx + c^2 - 8 = 0$. The discriminant is

$$
\Delta = (2c)^2 - 4 \times 2 \times (c^2 - 8) = 4c^2 - 8c^2 + 64 = 64 - 4c^2.
$$

The line misses the circle when $\Delta < 0$, that is $c^2 > 16$: when $c > 4$ or $c < -4$. (For $c = \pm 4$ the line is a tangent.)
:::
:::

::: exercise Sum and product {level=3}
Two numbers have sum $9$ and product $20$. Write this as a pair of simultaneous equations, solve them, and explain why the answer is the same as the roots of $t^2 - 9t + 20 = 0$.
::: hint
Substitute $y = 9 - x$ into $xy = 20$.
:::
::: solution
$x + y = 9$ and $xy = 20$. Substituting $y = 9 - x$: $x(9 - x) = 20$, so $x^2 - 9x + 20 = 0$, $(x - 4)(x - 5) = 0$, and $x = 4, y = 5$ or $x = 5, y = 4$. The numbers are $4$ and $5$.

By [[quadratics/solving-quadratics#thm-vieta]], the roots of $t^2 - 9t + 20 = 0$ have sum $9$ and product $20$ — so they are exactly the two numbers we want. Two numbers with sum $S$ and product $P$ are always the roots of $t^2 - St + P = 0$.
:::
:::

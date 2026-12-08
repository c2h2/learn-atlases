A competition question: *the parabola $y = x^2 + bx + c$ passes through $(1, 4)$ and $(5, 4)$. Where is its lowest point?* You could set up two equations, solve for $b$ and $c$, and then complete the square. But there is a much faster way. The two points have the same height, and a parabola is symmetric about a vertical line through its lowest point — so that line must be exactly halfway between $x = 1$ and $x = 5$, at $x = 3$. One line of reasoning instead of a page of algebra.

Competitions like questions about lines and parabolas because they reward this kind of thinking: knowing what the graph looks like, and using its features — gradient, intercepts, vertex, symmetry, where two graphs meet — instead of grinding through algebra. This chapter collects those features, proves why they work, and shows them in action.

## Straight lines

::: definition Gradient and intercept {#def-line}
A **linear function** has the form $y = mx + c$. Its graph is a straight line with **gradient** $m$ (the change in $y$ when $x$ increases by $1$) and **$y$-intercept** $c$ (where it crosses the $y$-axis). The gradient of the line through two points $(x_1, y_1)$ and $(x_2, y_2)$ with $x_1 \neq x_2$ is

$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$ {#eq-gradient}
:::

Two lines are **parallel** when they have the same gradient, and a vertical line $x = k$ has no gradient at all. A line with positive gradient goes up from left to right, with negative gradient down.

::: theorem Points on one line {#thm-collinear}
Three points $A$, $B$, $C$ with different $x$-coordinates lie on one straight line exactly when the gradient from $A$ to $B$ equals the gradient from $A$ to $C$.
:::

::: proof
If all three lie on the line $y = mx + c$, then for any two of them $y_2 - y_1 = (mx_2 + c) - (mx_1 + c) = m(x_2 - x_1)$, so the gradient [[#eq-gradient]] between any two of them is $m$. Conversely, suppose the gradients $AB$ and $AC$ are both $m$. The line through $A$ with gradient $m$ is $y = y_A + m(x - x_A)$. Point $B$ satisfies $y_B - y_A = m(x_B - x_A)$, so $B$ lies on it, and in the same way so does $C$. So all three are on this one line.
:::

::: example Three points {#ex-collinear}
Find the equation of the line through $(1, 3)$ and $(4, 9)$. Is the point $(10, 21)$ on it?
::: solution
**Idea:** gradient first, then the intercept; then test the third point.

The gradient is $\frac{9 - 3}{4 - 1} = 2$, so the line is $y = 2x + c$. Putting in $(1, 3)$: $3 = 2 + c$, so $c = 1$ and the line is $y = 2x + 1$.

At $x = 10$ the line has $y = 21$, so $(10, 21)$ **is** on it. (By [[#thm-collinear]]: the gradient from $(1, 3)$ to $(10, 21)$ is $\frac{18}{9} = 2$, the same.)
:::
:::

::: example A triangle cut off by a line {#ex-triangle}
The line $2x + 3y = 12$ and the two coordinate axes enclose a triangle. Find its area.
::: solution
**Idea:** for a line written as $ax + by = k$, the intercepts are found by putting $x = 0$ and $y = 0$ in turn.

Putting $y = 0$: $x = 6$, so the line meets the $x$-axis at $(6, 0)$. Putting $x = 0$: $y = 4$, meeting the $y$-axis at $(0, 4)$. The triangle has a right angle at the origin and legs $6$ and $4$, so its area is $\frac12 \cdot 6 \cdot 4 = 12$.
:::
:::

## Parabolas: vertex and symmetry

::: definition Quadratic function and vertex {#def-parabola}
A **quadratic function** has the form $f(x) = ax^2 + bx + c$ with $a \neq 0$. Its graph is a **parabola**. If $a > 0$ it opens upwards and has a lowest point; if $a < 0$ it opens downwards and has a highest point. This turning point is the **vertex**, and the vertical line through it is the **axis of symmetry**.
:::

::: theorem Vertex form {#thm-vertex}
Every quadratic can be written as

$$
ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}.
$$ {#eq-vertex}

So the vertex is at $x = -\dfrac{b}{2a}$, where the function takes the value $c - \dfrac{b^2}{4a}$. For $a > 0$ this is the smallest value of the function; for $a < 0$ it is the largest.
:::

::: proof
Expand the right side: $a\left(x^2 + \frac{b}{a}x + \frac{b^2}{4a^2}\right) + c - \frac{b^2}{4a} = ax^2 + bx + \frac{b^2}{4a} + c - \frac{b^2}{4a} = ax^2 + bx + c$. The square $\left(x + \frac{b}{2a}\right)^2$ is $\ge 0$ and equals $0$ only at $x = -\frac{b}{2a}$ ([[olympiad-algebra-1/first-inequalities]]). If $a > 0$, the first term is therefore $\ge 0$, and the whole expression is smallest, equal to $c - \frac{b^2}{4a}$, at that point. If $a < 0$, the first term is $\le 0$, and that point gives the largest value.
:::

::: theorem Symmetry of a parabola {#thm-symmetry}
Let $h = -\dfrac{b}{2a}$. Then $f(h + t) = f(h - t)$ for every number $t$. In particular, if $f(p) = f(q)$ with $p \neq q$, then $h = \dfrac{p + q}{2}$.
:::

::: proof
By [[#eq-vertex]], $f(x) = a(x - h)^2 + k$ with $k$ a constant. Then $f(h + t) = at^2 + k$ and $f(h - t) = a(-t)^2 + k = at^2 + k$, which are equal. For the second part: $f(p) = f(q)$ means $a(p - h)^2 = a(q - h)^2$, so $(p - h)^2 = (q - h)^2$, so $p - h = \pm(q - h)$. The plus sign gives $p = q$, which is excluded; the minus sign gives $p + q = 2h$.
:::

::: widget plot
f: a x^2 + b x + c
sliders: a=1:-3:3:0.25; b=-4:-8:8:0.5; c=1:-6:6:0.5
x: -6, 8
y: -10, 15
labels: ax^2 + bx + c
caption: Move the sliders. Changing $c$ slides the parabola up and down. Changing $a$ makes it narrower or wider, and flips it when $a$ becomes negative. Changing $b$ moves the vertex along a curved path. For the starting values $a = 1$, $b = -4$, $c = 1$ the vertex is at $x = -\frac{b}{2a} = 2$, with value $1 - \frac{16}{4} = -3$.
:::

::: example Finding a vertex {#ex-vertex}
Find the vertex of $y = 2x^2 - 12x + 7$.
::: solution
**Idea:** complete the square, taking out the factor $2$ first.

$$
2x^2 - 12x + 7 = 2(x^2 - 6x) + 7 = 2\left[(x - 3)^2 - 9\right] + 7 = 2(x - 3)^2 - 11.
$$

So the vertex is $(3, -11)$, and since $a = 2 > 0$ this is the lowest point. (The formula gives the same: $x = -\frac{-12}{2 \cdot 2} = 3$, and $y = 18 - 36 + 7 = -11$.)
:::
:::

::: example Symmetry instead of algebra {#ex-symmetry}
The parabola $y = x^2 + bx + c$ passes through $(1, 4)$ and $(5, 4)$. Find $b$, $c$ and the lowest point.
::: solution
**Idea:** equal heights at $x = 1$ and $x = 5$ put the axis halfway between them ([[#thm-symmetry]]).

The axis is $x = 3$, so $-\frac{b}{2} = 3$ and $b = -6$. Then $4 = 1 - 6 + c$ gives $c = 9$. The parabola is $y = x^2 - 6x + 9 = (x - 3)^2$, and its lowest point is $(3, 0)$ — it just touches the $x$-axis.
:::
:::

::: quiz
A quadratic $f$ has $f(-2) = f(8)$. Which line is its axis of symmetry?
- [ ] $x = 5$
- [x] $x = 3$
- [ ] $x = 6$
- [ ] $x = 10$
::: solution
By [[#thm-symmetry]] the axis is halfway between $-2$ and $8$: $x = \frac{-2 + 8}{2} = 3$.
:::
:::

### Largest and smallest values on an interval

If $x$ may only take values in an interval, the vertex might lie outside it. Then the largest and smallest values are found by comparing the vertex (if it is inside) with the two ends.

::: example Watch the interval {#ex-interval}
Find the largest and smallest values of $y = x^2 - 4x + 1$ for $0 \le x \le 5$.
::: solution
**Idea:** the vertex gives the minimum of the whole parabola, and it lies inside the interval; the maximum must be at an end.

$y = (x - 2)^2 - 3$, so the vertex $(2, -3)$ is inside the interval: the smallest value is $-3$. Moving away from $x = 2$ in either direction, $y$ increases, so the largest value is at the end that is further from $2$. The ends give $y(0) = 1$ and $y(5) = 6$. The largest value is $6$, at $x = 5$.
:::
:::

::: warning The vertex is not always the answer
"The vertex gives the minimum" is true only when every real $x$ is allowed. On an interval that does not contain the vertex, the function is increasing (or decreasing) throughout, and the answer is at an end. Always ask which values of $x$ are allowed — in a word problem, lengths and numbers of objects cannot be negative.
:::

## Where graphs meet

The points where two graphs meet are the solutions of the equation "one formula $=$ the other". For a line and a parabola this is a quadratic equation, and its discriminant tells us how many meeting points there are.

::: theorem Line meets parabola {#thm-meet}
The line $y = mx + k$ and the parabola $y = ax^2 + bx + c$ meet where

$$
ax^2 + (b - m)x + (c - k) = 0.
$$

If the discriminant $\Delta = (b - m)^2 - 4a(c - k)$ is positive they meet at two points; if $\Delta = 0$ the line **touches** the parabola at exactly one point (it is a tangent); if $\Delta < 0$ they do not meet.
:::

::: proof
A point $(x, y)$ is on both graphs exactly when $y = mx + k$ and $y = ax^2 + bx + c$, so $ax^2 + bx + c = mx + k$, which rearranges to the quadratic above. Each solution $x$ gives one meeting point. A quadratic has two, one or no real solutions according as its discriminant is positive, zero or negative ([[quadratics/the-discriminant]]).
:::

::: example Meeting points {#ex-meet}
Find where the line $y = x - 1$ meets the parabola $y = x^2 - 4x + 3$.
::: solution
**Idea:** set the two formulas equal and solve.

$x^2 - 4x + 3 = x - 1$ gives $x^2 - 5x + 4 = 0$, so $(x - 1)(x - 4) = 0$: $x = 1$ or $x = 4$. The $y$-values come from the line: $(1, 0)$ and $(4, 3)$. Check on the parabola: $16 - 16 + 3 = 3$.
:::
:::

::: example A tangent line {#ex-tangent}
For which value of $k$ does the line $y = 2x + k$ touch the parabola $y = x^2$? Where does it touch?
::: solution
**Idea:** "touch" means exactly one meeting point, so the discriminant is $0$ ([[#thm-meet]]).

$x^2 = 2x + k$ gives $x^2 - 2x - k = 0$, with discriminant $4 + 4k$. This is $0$ when $k = -1$. Then $x^2 - 2x + 1 = (x - 1)^2 = 0$, so the line $y = 2x - 1$ touches the parabola at $(1, 1)$.
:::
:::

::: widget plot
f: x^2; 2x + k
sliders: k=1:-4:4:0.25
x: -3, 4
y: -3, 10
labels: y = x^2; y = 2x + k
caption: Slide $k$ downwards. For $k > -1$ the line cuts the parabola twice, at $k = -1$ it touches at $(1, 1)$, and for $k < -1$ it misses completely — the three cases of the discriminant.
:::

::: remark Draw a sketch first
Before any calculation, sketch the graphs roughly: which way the parabola opens, where it crosses the axes, where the line goes. A sketch tells you how many answers to expect, catches sign errors, and often suggests the short route — like the symmetry argument in [[#ex-symmetry]].
:::

::: application Throwing a ball
A ball thrown into the air (ignoring air resistance) follows a parabola, and its height $t$ seconds after the throw is a quadratic in $t$. The vertex gives the highest point of the flight and the time it is reached, and the symmetry of the parabola says that the ball takes as long to come down from the top as it took to go up. Engineers use the same mathematics for the shapes of satellite dishes and car headlights: a parabolic mirror sends all the light from one special point, the focus, out in parallel rays.
:::

::: history
The parabola was studied by Greek geometers as a curve cut from a cone; Apollonius of Perga (around 200 BC) gave it its name in his work on conic sections. In 1637 René Descartes, in *La Géométrie*, described curves by equations in two unknowns, so that a line became $y = mx + c$ and a parabola $y = ax^2 + bx + c$; Pierre de Fermat developed similar ideas at the same time. A year later, in 1638, Galileo Galilei published his proof that a thrown object (ignoring air resistance) moves along a parabola.
:::

## Where this leads

Gradients, intercepts and parallel lines are developed in [[sequences-and-graphs/gradient-and-intercept]] and [[sequences-and-graphs/parallel-and-perpendicular]]; completing the square and the discriminant in [[quadratics/completing-the-square]] and [[quadratics/the-discriminant]]. Transformations of graphs are in [[functions-and-graphs/transformations-of-graphs]]. The relations between the roots and coefficients of a quadratic, and of higher polynomials, are in [[olympiad-algebra-2/polynomials-and-roots]].

::: summary
- A line $y = mx + c$ has gradient $m = \frac{y_2 - y_1}{x_2 - x_1}$ and $y$-intercept $c$ ([[#def-line]]); three points are on one line when the gradients agree ([[#thm-collinear]]).
- $ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}$: the vertex is at $x = -\frac{b}{2a}$ ([[#thm-vertex]]).
- A parabola is symmetric about its axis; if $f(p) = f(q)$, the axis is $x = \frac{p + q}{2}$ ([[#thm-symmetry]]).
- On an interval, compare the vertex (if inside) with the values at the ends.
- A line and a parabola meet where a quadratic equation holds; its discriminant decides between two points, a tangent and no meeting ([[#thm-meet]]).
- Sketch first: it shows how many answers to expect and often the shortest route.
:::

## Exercises

::: exercise A lowest value {level=1 check="-4"}
Find the smallest value of $y = x^2 + 6x + 5$.
::: solution
$x^2 + 6x + 5 = (x + 3)^2 - 4$, so the vertex is $(-3, -4)$ and the smallest value is $-4$.
:::
:::

::: exercise Area under a line {level=1 check="24"}
Find the area of the triangle enclosed by the line $3x + 4y = 24$ and the coordinate axes.
::: solution
The intercepts are $(8, 0)$ (put $y = 0$) and $(0, 6)$ (put $x = 0$). The area is $\frac12 \cdot 8 \cdot 6 = 24$.
:::
:::

::: exercise Using symmetry {level=2 check="-22"}
The quadratic $f(x) = x^2 + bx + c$ satisfies $f(2) = f(8)$ and $f(0) = 3$. Find the smallest value of $f$.
::: solution
**Idea:** symmetry gives the axis, and $f(0)$ gives $c$.

By [[#thm-symmetry]] the axis is $x = 5$, so $-\frac b2 = 5$ and $b = -10$. Also $c = f(0) = 3$. So $f(x) = x^2 - 10x + 3 = (x - 5)^2 - 22$, and the smallest value is $f(5) = -22$.
:::
:::

::: exercise A tangent {level=2 check="-1"}
Find the value of $k$ for which the line $y = 3x + k$ touches the parabola $y = x^2 + x$.
::: solution
**Idea:** one meeting point means discriminant zero.

$x^2 + x = 3x + k$ gives $x^2 - 2x - k = 0$, with discriminant $4 + 4k$. It is $0$ for $k = -1$ (touching at $x = 1$, the point $(1, 2)$).
:::
:::

::: exercise On an interval {level=2 check="3"}
Find the largest value of $y = -2x^2 + 8x - 3$ for $3 \le x \le 5$.
::: hint
Where is the vertex? Is it in the interval?
:::
::: solution
**Idea:** the vertex is the highest point of the whole parabola, but it may be outside the interval.

The vertex is at $x = -\frac{8}{2 \cdot (-2)} = 2$, which is **not** in $[3, 5]$. For $x > 2$ the parabola goes down, so on $[3, 5]$ the largest value is at $x = 3$: $-18 + 24 - 3 = 3$. (The vertex value $5$ is not reached on the interval.)
:::
:::

::: exercise Touching the axis {level=3 check="-4"}
For which values of $k$ does the parabola $y = x^2 - (k + 2)x + 4$ touch the $x$-axis? Give the sum of all such $k$.
::: hint
Touching the $x$-axis means the equation $y = 0$ has exactly one solution.
:::
::: solution
**Idea:** the $x$-axis is the line $y = 0$, so touching means discriminant zero.

$\Delta = (k + 2)^2 - 16 = 0$, so $k + 2 = \pm 4$: $k = 2$ or $k = -6$. (For $k = 2$ the parabola is $(x - 2)^2$; for $k = -6$ it is $(x + 2)^2$.) The sum is $-4$.
:::
:::

::: exercise Below the axis means two roots {level=3}
Let $f(x) = ax^2 + bx + c$ with $a > 0$. Prove that if $f(p) < 0$ for some number $p$, then the equation $f(x) = 0$ has two different real solutions.
::: hint
Use the vertex form. What can you say about the value at the vertex?
:::
::: solution
**Idea:** the smallest value of $f$ is at most $f(p)$, so it is negative; and a negative minimum means a positive discriminant.

By [[#thm-vertex]], $f(x) = a(x - h)^2 + k$ with $h = -\frac{b}{2a}$ and $k = c - \frac{b^2}{4a}$. Since $a(p - h)^2 \ge 0$, we have $k \le f(p) < 0$. Now $k = c - \frac{b^2}{4a} = -\frac{b^2 - 4ac}{4a}$, and $k < 0$ with $a > 0$ means $b^2 - 4ac > 0$. A positive discriminant means two different real solutions. (In pictures: the parabola opens upwards and dips below the $x$-axis, so it must cross the axis once on each side of the dip.)
:::
:::

::: exercise A triangle between lines {level=3 check="27/4"}
Find the area of the triangle formed by the lines $y = x + 1$, $y = -2x + 7$ and the $x$-axis.
::: hint
Find the three corners: where each line meets the $x$-axis, and where the lines meet each other.
:::
::: solution
**Idea:** find the corners, then use base $\times$ height on the $x$-axis.

The line $y = x + 1$ meets the $x$-axis at $(-1, 0)$; the line $y = -2x + 7$ meets it at $(\frac72, 0)$. The lines meet each other where $x + 1 = -2x + 7$, so $x = 2$, $y = 3$: the point $(2, 3)$.

The base along the $x$-axis has length $\frac72 - (-1) = \frac92$, and the height is the $y$-coordinate $3$ of the top corner. The area is $\frac12 \cdot \frac92 \cdot 3 = \frac{27}{4}$.
:::
:::

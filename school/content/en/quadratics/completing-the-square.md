What is the smallest value that $x^2 - 6x + 11$ can take, and for which $x$? Trying numbers gives $11, 6, 3, 2, 3, 6, 11$ for $x = 0, 1, 2, 3, 4, 5, 6$: the values fall, reach $2$ at $x = 3$, and rise again symmetrically. A table cannot prove that $2$ is the smallest value, but one line of algebra can:

$$
x^2 - 6x + 11 = (x - 3)^2 + 2.
$$

Check by expanding: $(x - 3)^2 + 2 = x^2 - 6x + 9 + 2$. ✓ A square is never negative, so $(x - 3)^2 \ge 0$, with equality only at $x = 3$. Therefore $x^2 - 6x + 11 \ge 2$ for every $x$, and the minimum $2$ is reached exactly when $x = 3$.

Rewriting a quadratic as "a bracket squared plus a number" is called **completing the square**. It is the most powerful of the three methods in this course: it solves every quadratic equation, it finds the turning point of every parabola, it proves the quadratic formula, and it answers maximum and minimum problems without calculus.

## Perfect squares {#sec-perfect}

Expanding a squared bracket gives a pattern worth knowing by heart:

$$
(x + p)^2 = x^2 + 2px + p^2.
$$ {#eq-square}

The coefficient of $x$ is **twice** $p$, and the constant term is $p$ **squared**. So $(x + 5)^2 = x^2 + 10x + 25$ and $(x - 4)^2 = x^2 - 8x + 16$. A quadratic of this form is a **perfect square**. To recognise one, halve the coefficient of $x$ and square it: if the result is the constant term, you have a perfect square. For $x^2 - 14x + 49$, half of $-14$ is $-7$ and $(-7)^2 = 49$, so $x^2 - 14x + 49 = (x - 7)^2$.

The rule works the same way when the middle term is negative: half of the coefficient is then negative, but its square is positive, so a perfect square always has a **positive** constant term. That gives a quick test in the other direction too: $x^2 + 6x - 9$ cannot be a perfect square, because its constant term is negative, and $x^2 + 6x + 4$ is not one either, because $3^2 = 9 \ne 4$.

Most quadratics are not perfect squares, but every quadratic is a perfect square **plus a constant**. That is the idea of this chapter.

::: definition Completed-square form {#def-completed}
A quadratic is in **completed-square form** when it is written as

$$
a(x + p)^2 + q,
$$

where $a$, $p$, $q$ are numbers and $a \ne 0$. Writing a quadratic in this form is called **completing the square**.
:::

::: quiz
Which number must be added to $x^2 + 12x$ to make a perfect square?
- [ ] $12$
- [ ] $24$
- [x] $36$
- [ ] $144$
::: solution
Half of $12$ is $6$, and $6^2 = 36$: $x^2 + 12x + 36 = (x + 6)^2$. Adding $144 = 12^2$ is a common slip — the number to square is *half* the coefficient of $x$.
:::
:::

## Completing the square for x² + bx + c {#sec-monic}

Compare $x^2 + bx$ with [[#eq-square]]. If we take $p = \dfrac{b}{2}$, then $(x + \tfrac{b}{2})^2 = x^2 + bx + \tfrac{b^2}{4}$. So $x^2 + bx$ is that square **minus** $\tfrac{b^2}{4}$.

::: theorem Completing the square {#thm-complete}
For all numbers $b$ and $c$,

$$
x^2 + bx + c = \left(x + \frac{b}{2}\right)^2 - \frac{b^2}{4} + c.
$$ {#eq-complete}
:::

::: proof
Expand the right-hand side using [[#eq-square]] with $p = \dfrac{b}{2}$:

$$
\left(x + \frac{b}{2}\right)^2 - \frac{b^2}{4} + c = x^2 + bx + \frac{b^2}{4} - \frac{b^2}{4} + c = x^2 + bx + c.
$$
:::

In words: **halve the coefficient of $x$, put it in the bracket, and subtract its square.**

::: example Completing the square {#ex-complete}
Write in the form $(x + p)^2 + q$: (a) $x^2 + 6x + 1$, (b) $x^2 - 10x + 30$, (c) $x^2 - 5x + 2$.
::: solution
(a) Half of $6$ is $3$:

$$
x^2 + 6x + 1 = (x + 3)^2 - 9 + 1 = (x + 3)^2 - 8.
$$

(b) Half of $-10$ is $-5$:

$$
x^2 - 10x + 30 = (x - 5)^2 - 25 + 30 = (x - 5)^2 + 5.
$$

(c) Half of $-5$ is $-\tfrac{5}{2}$, and $\left(\tfrac{5}{2}\right)^2 = \tfrac{25}{4}$:

$$
x^2 - 5x + 2 = \left(x - \frac{5}{2}\right)^2 - \frac{25}{4} + 2 = \left(x - \frac{5}{2}\right)^2 - \frac{17}{4}.
$$

Check (a) by expanding: $(x + 3)^2 - 8 = x^2 + 6x + 9 - 8 = x^2 + 6x + 1$. ✓
:::
:::

::: intuition Why it is called "completing the square"
Picture $x^2 + bx$ as an area, with $b > 0$: an $x$ by $x$ square plus a rectangle of $b$ by $x$. Cut the rectangle in half lengthways and put one half, $\tfrac{b}{2}$ by $x$, along the right side of the square and the other along the top. The shape is almost a square of side $x + \tfrac{b}{2}$ — only a small corner of side $\tfrac{b}{2}$ is missing. Its area is $\left(\tfrac{b}{2}\right)^2 = \tfrac{b^2}{4}$. Filling in that corner literally *completes the square*, which is why $x^2 + bx = \left(x + \tfrac{b}{2}\right)^2 - \tfrac{b^2}{4}$. This is exactly the picture al-Khwarizmi drew more than a thousand years ago.
:::

When $b$ is odd, as in (c), the numbers become fractions. Keep them as fractions rather than decimals: $\tfrac{25}{4}$ is exact, while $6.25$ invites rounding errors in longer problems, and fractions such as $-\tfrac{17}{4}$ combine cleanly with the surds that appear when we solve equations. A useful check for any completed square is to substitute a simple value such as $x = 0$ or $x = 1$ into both forms; they must give the same number.

::: quiz
Which of these equals $x^2 - 8x + 10$?
- [ ] $(x - 8)^2 - 54$
- [ ] $(x + 4)^2 - 6$
- [x] $(x - 4)^2 - 6$
- [ ] $(x - 4)^2 + 26$
::: solution
Half of $-8$ is $-4$, so $x^2 - 8x + 10 = (x - 4)^2 - 16 + 10 = (x - 4)^2 - 6$. The last option *added* $16$ instead of subtracting it; check with $x = 0$: $(0 - 4)^2 - 6 = 10$. ✓
:::
:::

## When the coefficient of x² is not 1 {#sec-general}

If $a \ne 1$, first take $a$ out as a factor of the $x^2$ and $x$ terms only, complete the square inside the bracket, and then multiply back. Leave the constant term outside: taking $a$ out of it too would create fractions for no reason.

::: example Taking out the coefficient of x² {#ex-general}
Write (a) $2x^2 - 12x + 7$ and (b) $-x^2 + 4x + 1$ in the form $a(x + p)^2 + q$.
::: solution
(a) Take out $2$ from the first two terms, then complete the square inside:

$$
\begin{aligned}
2x^2 - 12x + 7 &= 2\left(x^2 - 6x\right) + 7 \\
&= 2\left[(x - 3)^2 - 9\right] + 7 \\
&= 2(x - 3)^2 - 18 + 7 \\
&= 2(x - 3)^2 - 11.
\end{aligned}
$$

(b) Take out $-1$:

$$
-x^2 + 4x + 1 = -\left(x^2 - 4x\right) + 1 = -\left[(x - 2)^2 - 4\right] + 1 = -(x - 2)^2 + 5.
$$
:::
:::

::: warning Multiply the subtracted square by a
In (a) above the most common slip is to write $2(x - 3)^2 - 9 + 7$, forgetting that the $-9$ is *inside* the square bracket and must be multiplied by $2$ as well. Keep the square bracket until the last line, and expand it carefully. A quick check: set $x = 0$ in both forms. The original gives $7$, and $2(0 - 3)^2 - 11 = 18 - 11 = 7$. ✓ With the slip you would get $18 - 2 = 16$.
:::

The same steps work with letters, and give the completed-square form of a general quadratic.

::: theorem Completed-square form of ax² + bx + c {#thm-general}
For $a \ne 0$,

$$
ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}.
$$ {#eq-general}
:::

::: proof
Take out $a$ from the first two terms and use [[#thm-complete]] with $\dfrac{b}{a}$ in place of $b$:

$$
\begin{aligned}
ax^2 + bx + c &= a\left(x^2 + \frac{b}{a}x\right) + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2}\right] + c \\
&= a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a} + \frac{4ac}{4a} = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}.
\end{aligned}
$$
:::

The expression $b^2 - 4ac$ appears again — the discriminant from [[quadratics/solving-quadratics]]. That is no coincidence, as we will see at the end of the chapter.

## Turning points {#sec-turning}

The graph of every quadratic is a parabola, symmetric about a vertical line, with a single **turning point** (also called the **vertex**) where it changes direction. Completed-square form tells us where it is.

::: theorem Turning point of a parabola {#thm-vertex}
The graph of $y = a(x + p)^2 + q$ has its turning point at $(-p, q)$, and its line of symmetry is $x = -p$. If $a > 0$ the turning point is a minimum, so the least value of $y$ is $q$; if $a < 0$ it is a maximum, so the greatest value of $y$ is $q$.
:::

::: proof
Suppose $a > 0$. For every $x$, $(x + p)^2 \ge 0$, so $a(x + p)^2 \ge 0$ and $y \ge q$. Equality holds only when $x + p = 0$, that is $x = -p$. So the lowest point of the graph is $(-p, q)$.

For symmetry, compare the points $x = -p + h$ and $x = -p - h$, the same distance $h$ either side of $-p$. Both give $(x + p)^2 = h^2$, so they have the same $y$-value: the graph is symmetric about $x = -p$.

If $a < 0$ the same argument with the inequality reversed shows $y \le q$, with equality only at $x = -p$, so $(-p, q)$ is the highest point.
:::

::: warning The sign inside the bracket
$y = (x - 3)^2 + 2$ has its turning point at $x = +3$, not $x = -3$: the bracket is zero when $x = 3$. In general the $x$-coordinate of the turning point is the value that makes the bracket zero, so it has the **opposite** sign to the number written in the bracket. The $y$-coordinate, $q$, keeps its sign.
:::

::: widget plot
f: a*(x + p)^2 + q
x: -8, 8
y: -10, 10
sliders: a=1:-3:3:0.5; p=-2:-5:5:0.5; q=-3:-8:8:0.5
caption: The parabola $y = a(x + p)^2 + q$ starts at $(x - 2)^2 - 3$, with turning point $(2, -3)$. Change $p$: the graph slides left and right, and the turning point is at $x = -p$. Change $q$: it slides up and down. Make $a$ negative: the parabola turns upside down and the turning point becomes a maximum.
:::

::: example Sketching a parabola {#ex-sketch}
Sketch $y = x^2 - 4x - 5$, marking the turning point and the points where the graph crosses the axes.
::: solution
Complete the square: $x^2 - 4x - 5 = (x - 2)^2 - 4 - 5 = (x - 2)^2 - 9$. By [[#thm-vertex]], the turning point is the minimum $(2, -9)$ and the line of symmetry is $x = 2$.

The $y$-intercept is at $x = 0$: $y = -5$, the point $(0, -5)$.

The $x$-intercepts solve $(x - 2)^2 = 9$, so $x - 2 = \pm 3$ and $x = 5$ or $x = -1$. (Factorising, $(x - 5)(x + 1)$, agrees.)

The sketch is a U-shape through $(-1, 0)$, $(0, -5)$, $(2, -9)$ and $(5, 0)$, symmetric about $x = 2$; the point $(4, -5)$ is the mirror image of $(0, -5)$.
:::
:::

The same four steps sketch any quadratic. (1) Decide the shape from the sign of $a$: a U when $a > 0$, an upside-down U when $a < 0$. (2) Complete the square to find the turning point and the line of symmetry. (3) Put $x = 0$ to find the $y$-intercept, and reflect it in the line of symmetry to get a second point for free. (4) Solve $y = 0$ to find the $x$-intercepts, if there are any; if the turning point is a minimum above the axis, or a maximum below it, there are none. A sketch is not an accurate plot, but it must show these key points, labelled with their coordinates, and the correct shape.

::: widget plot
f: x^2 - 4x - 5
x: -3, 7
y: -10, 10
points: -1,0; 0,-5; 2,-9; 4,-5; 5,0
vlines: 2
caption: The sketch of [[#ex-sketch]]: the turning point $(2, -9)$, the intercepts $(-1, 0)$, $(5, 0)$ and $(0, -5)$, the mirror point $(4, -5)$, and the line of symmetry $x = 2$.
:::

::: example A maximum problem {#ex-fence}
A farmer has $40$ m of fencing to make a rectangular pen against a long wall, so only three sides need fencing. Find the largest possible area.
::: solution
Let each side perpendicular to the wall be $x$ m. The side parallel to the wall is then $(40 - 2x)$ m, and the area is

$$
A = x(40 - 2x) = -2x^2 + 40x.
$$

Complete the square:

$$
A = -2\left(x^2 - 20x\right) = -2\left[(x - 10)^2 - 100\right] = -2(x - 10)^2 + 200.
$$

Since $a = -2 < 0$, the turning point is a maximum: the largest area is $200\text{ m}^2$, when $x = 10$. The pen is then $10$ m by $20$ m.
:::
:::

::: remark Three forms of a quadratic
The same quadratic can be written in three ways, and each answers a different question. The **expanded form** $x^2 - 4x - 5$ shows the $y$-intercept, $-5$, at a glance. The **factorised form** $(x - 5)(x + 1)$ shows the roots, $5$ and $-1$. The **completed-square form** $(x - 2)^2 - 9$ shows the turning point, $(2, -9)$, and the least value. In an exam, decide which question you are answering and convert to the form that answers it. Not every quadratic has a factorised form with real numbers, but every quadratic has an expanded form and a completed-square form.
:::

::: example A largest fraction {#ex-fraction}
Find the greatest value of $\dfrac{12}{x^2 - 4x + 7}$.
::: solution
Complete the square in the denominator: $x^2 - 4x + 7 = (x - 2)^2 + 3$. The denominator is always at least $3$, with its least value $3$ at $x = 2$. A positive fraction with a fixed numerator is largest when its denominator is smallest, so the greatest value is

$$
\frac{12}{3} = 4, \qquad\text{at } x = 2.
$$

Because the denominator is never zero, the fraction is defined for every $x$, and it gets closer and closer to $0$ as $x$ moves far from $2$.
:::
:::

::: application Maximum height and best price
Whenever a quantity is a quadratic function of something we control, completing the square finds the best value. The highest point of a ball's flight, the price that brings a shop the greatest revenue when sales fall as the price rises, and the dimensions of the largest field for a given fence are classic examples. In [[differentiation/stationary-points]] calculus finds turning points of any curve; for quadratics, completing the square gets the same answer with algebra alone.
:::

::: quiz
What is the maximum value of $y = 7 - (x + 1)^2$, and where does it occur?
- [ ] $7$, at $x = 1$
- [x] $7$, at $x = -1$
- [ ] $-1$, at $x = 7$
- [ ] There is no maximum, only a minimum
::: solution
Rewrite as $y = -(x + 1)^2 + 7$: here $a = -1 < 0$, $p = 1$ and $q = 7$. The bracket is zero at $x = -1$, so the maximum value $7$ is reached at $x = -1$. For every other $x$ something positive is subtracted from $7$.
:::
:::

## Solving equations by completing the square {#sec-solving}

Once a quadratic is in completed-square form, the equation can be solved by square roots alone.

::: example Solving by completing the square {#ex-solve}
Solve (a) $x^2 + 6x + 1 = 0$ and (b) $2x^2 - 12x + 7 = 0$, giving exact answers.
::: solution
(a) From [[#ex-complete]], $x^2 + 6x + 1 = (x + 3)^2 - 8$. So

$$
(x + 3)^2 = 8 \quad\Longrightarrow\quad x + 3 = \pm\sqrt{8} = \pm 2\sqrt{2} \quad\Longrightarrow\quad x = -3 \pm 2\sqrt{2}.
$$

(b) From [[#ex-general]], $2x^2 - 12x + 7 = 2(x - 3)^2 - 11$. So

$$
(x - 3)^2 = \frac{11}{2} \quad\Longrightarrow\quad x = 3 \pm \sqrt{\frac{11}{2}} = 3 \pm \frac{\sqrt{22}}{2}.
$$

(Here $\sqrt{\tfrac{11}{2}} = \dfrac{\sqrt{11}}{\sqrt{2}} = \dfrac{\sqrt{22}}{2}$ after rationalising.)
:::
:::

Why use completing the square to solve an equation when the formula exists? Partly because it is the formula, done by hand on one particular equation, so it shows where the formula comes from. Partly because it is often quicker when $b$ is even and $a = 1$: for $x^2 + 6x + 1 = 0$ there is no need to compute $b^2 - 4ac$ and simplify $\tfrac{-6 \pm \sqrt{32}}{2}$. And exam questions often ask for it explicitly, typically in two parts: "write in the form $(x + p)^2 + q$", then "hence solve the equation" — where *hence* means "use the first part".

If completing the square leaves a negative number on the right, as in $(x - 3)^2 = -2$, there is no real solution: no square equals a negative number. The graph of $y = (x - 3)^2 + 2$ has its minimum at height $2$, above the $x$-axis, so it never meets it.

## Deriving the quadratic formula {#sec-formula}

Now apply the same method to the general equation $ax^2 + bx + c = 0$. By [[#eq-general]] it is

$$
a\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a}, \qquad\text{that is}\qquad \left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}.
$$

If $b^2 - 4ac < 0$ the right-hand side is negative and there are no real roots. Otherwise take square roots, using $\sqrt{4a^2} = 2\lvert a\rvert$ (the $\pm$ absorbs the sign of $a$):

$$
x + \frac{b}{2a} = \pm\frac{\sqrt{b^2 - 4ac}}{2a} \quad\Longrightarrow\quad x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.
$$

This is the quadratic formula of [[quadratics/solving-quadratics#thm-formula]]. The derivation also tells us more about the graph. By [[#thm-vertex]] and [[#eq-general]], the turning point of $y = ax^2 + bx + c$ is

$$
\left(-\frac{b}{2a},\; -\frac{b^2 - 4ac}{4a}\right),
$$ {#eq-vertex}

and the roots $\dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ lie symmetrically either side of the line of symmetry $x = -\dfrac{b}{2a}$, at a distance $\dfrac{\sqrt{b^2 - 4ac}}{2\lvert a\rvert}$.

::: example Using the vertex formula {#ex-vertex}
Find the turning point of $y = 3x^2 + 12x + 5$, and state whether it is a maximum or a minimum.
::: solution
Here $a = 3$, $b = 12$, $c = 5$. The $x$-coordinate is $-\dfrac{b}{2a} = -\dfrac{12}{6} = -2$, and the $y$-coordinate is $y(-2) = 3(4) - 24 + 5 = -7$. Since $a > 0$ it is a minimum: $(-2, -7)$.

Completing the square gives the same result: $3x^2 + 12x + 5 = 3\left[(x + 2)^2 - 4\right] + 5 = 3(x + 2)^2 - 7$.
:::
:::

::: history
Al-Khwarizmi, working in Baghdad around $820$, explained how to solve "a square and ten roots equal thirty-nine", our $x^2 + 10x = 39$. He drew a square of side $x$, attached rectangles of total area $10x$ along its sides, and noticed that a corner square of area $25$ was missing. Adding $25$ to both sides gives a complete square of area $39 + 25 = 64$, so its side $x + 5$ is $8$ and $x = 3$. He gave only the positive root: negative numbers were not accepted as solutions in his time. The same "cut and paste" reasoning appears on Babylonian clay tablets more than two thousand years earlier, and it is exactly the picture in the intuition block above.
:::

## Where this leads {#sec-next}

The quantity $b^2 - 4ac$ that appeared in [[#eq-general]] decides whether the parabola's turning point is above or below the axis, and therefore how many roots there are: that is [[quadratics/the-discriminant]]. Completed-square form is the starting point for transformations of graphs in [[functions-and-graphs/transformations-of-graphs]] — $y = (x + p)^2 + q$ is $y = x^2$ moved $p$ units left and $q$ units up — and for the equation of a circle in [[functions-and-graphs/circles-and-coordinate-geometry]], where completing the square in both $x$ and $y$ finds the centre and the radius.

::: summary
- $(x + p)^2 = x^2 + 2px + p^2$: to complete the square, halve the coefficient of $x$.
- $x^2 + bx + c = \left(x + \tfrac{b}{2}\right)^2 - \tfrac{b^2}{4} + c$.
- If $a \ne 1$, take $a$ out of the $x^2$ and $x$ terms first, and remember to multiply the subtracted square by $a$.
- $y = a(x + p)^2 + q$ has turning point $(-p, q)$ and line of symmetry $x = -p$: a minimum if $a > 0$, a maximum if $a < 0$.
- Completing the square solves any quadratic equation and finds maximum and minimum values without calculus.
- Applied to $ax^2 + bx + c = 0$ it gives the quadratic formula; the turning point is $\left(-\tfrac{b}{2a}, -\tfrac{b^2 - 4ac}{4a}\right)$.
:::

## Exercises

::: exercise The constant {level=1 check="-13"}
Write $x^2 + 8x + 3$ in the form $(x + p)^2 + q$. Enter $q$.
::: solution
Half of $8$ is $4$: $x^2 + 8x + 3 = (x + 4)^2 - 16 + 3 = (x + 4)^2 - 13$. So $p = 4$, $q = -13$.
:::
:::

::: exercise Read the turning point {level=1 check="2"}
State the coordinates of the turning point of $y = (x - 5)^2 + 2$, say whether it is a maximum or a minimum, and enter the minimum or maximum value of $y$.
::: solution
The bracket is zero at $x = 5$, so the turning point is $(5, 2)$. The coefficient of the square is $1 > 0$, so it is a minimum; the least value of $y$ is $2$.
:::
:::

::: exercise A least value {level=1 check="5"}
Find the least value of $x^2 - 10x + 30$.
::: solution
$x^2 - 10x + 30 = (x - 5)^2 + 5 \ge 5$, with equality at $x = 5$. The least value is $5$.
:::
:::

::: exercise A coefficient of 3 {level=2 check="-7"}
Write $3x^2 + 12x + 5$ in the form $a(x + p)^2 + q$. Enter $q$.
::: solution
$3x^2 + 12x + 5 = 3(x^2 + 4x) + 5 = 3\left[(x + 2)^2 - 4\right] + 5 = 3(x + 2)^2 - 7$. So $a = 3$, $p = 2$, $q = -7$.
:::
:::

::: exercise Solve by completing the square {level=2 check="2 + sqrt(11)"}
Solve $x^2 - 4x - 7 = 0$ by completing the square, giving exact answers. Enter the larger root.
::: solution
$x^2 - 4x - 7 = (x - 2)^2 - 4 - 7 = (x - 2)^2 - 11$. So $(x - 2)^2 = 11$, $x - 2 = \pm\sqrt{11}$ and $x = 2 \pm \sqrt{11}$. The larger root is $2 + \sqrt{11} \approx 5.317$.
:::
:::

::: exercise Highest point {level=2 check="21"}
The height of a ball after $t$ seconds is $h = -5t^2 + 20t + 1$ metres. Find its greatest height.
::: solution
$h = -5(t^2 - 4t) + 1 = -5\left[(t - 2)^2 - 4\right] + 1 = -5(t - 2)^2 + 21$. Since the coefficient $-5$ is negative, the maximum is $21$ m, at $t = 2$ s.
:::
:::

::: exercise Always positive {level=2}
Show that $x^2 - 6x + 10 > 0$ for every real number $x$.
::: solution
$x^2 - 6x + 10 = (x - 3)^2 + 1$. A square is at least $0$, so the expression is at least $1$, and in particular always positive.
:::
:::

::: exercise The largest pen {level=3 check="450"}
A rectangular pen is built against a wall using $60$ m of fencing for the other three sides. Find the largest possible area of the pen, in square metres.
::: hint
Call the two sides perpendicular to the wall $x$ and write the area as a quadratic in $x$.
:::
::: solution
The side parallel to the wall is $60 - 2x$, so $A = x(60 - 2x) = -2x^2 + 60x$. Then

$$
A = -2\left(x^2 - 30x\right) = -2\left[(x - 15)^2 - 225\right] = -2(x - 15)^2 + 450.
$$

The maximum area is $450\text{ m}^2$, when the pen is $15$ m by $30$ m.
:::
:::

::: exercise Given the turning point {level=3 check="5"}
The curve $y = x^2 + bx + c$ has its turning point at $(3, -4)$. Find $b$ and $c$, and enter $c$.
::: hint
Write the curve in completed-square form first.
:::
::: solution
By [[#thm-vertex]], a monic quadratic with turning point $(3, -4)$ is $y = (x - 3)^2 - 4 = x^2 - 6x + 9 - 4 = x^2 - 6x + 5$. So $b = -6$ and $c = 5$.
:::
:::

::: exercise A smallest sum {level=3 check="18"}
Two positive numbers $x$ and $y$ add up to $6$. Find the smallest possible value of $x^2 + y^2$.
::: hint
Substitute $y = 6 - x$ and complete the square.
:::
::: solution
With $y = 6 - x$,

$$
x^2 + (6 - x)^2 = 2x^2 - 12x + 36 = 2(x^2 - 6x) + 36 = 2\left[(x - 3)^2 - 9\right] + 36 = 2(x - 3)^2 + 18.
$$

The smallest value is $18$, when $x = y = 3$.
:::
:::

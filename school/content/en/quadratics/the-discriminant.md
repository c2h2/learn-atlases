Look at three quadratic equations that differ only in their last number:

$$
x^2 - 6x + 8 = 0, \qquad x^2 - 6x + 9 = 0, \qquad x^2 - 6x + 10 = 0.
$$

Completing the square, they are $(x - 3)^2 = 1$, $(x - 3)^2 = 0$ and $(x - 3)^2 = -1$. The first has two solutions, $x = 2$ and $x = 4$. The second has only one, $x = 3$. The third has none at all, because no real number squared gives $-1$. A small change in one coefficient changes the number of solutions completely.

Can we tell which case we are in **before** solving? Yes: one number, built from the three coefficients, decides it. It is the expression under the square root in the quadratic formula, $b^2 - 4ac$, called the **discriminant** because it *discriminates* — tells apart — the three cases. In this chapter we prove how it works, see what it means for the graph, and use it to find unknown coefficients, to decide whether a quadratic factorises, and to find where a line just touches a curve.

## The discriminant {#sec-discriminant}

::: definition Discriminant {#def-disc}
The **discriminant** of the quadratic $ax^2 + bx + c$ (with $a \ne 0$) is the number

$$
\Delta = b^2 - 4ac.
$$

The Greek capital letter $\Delta$ ("delta") is the usual symbol; some books write $D$. It is a single number, computed from the coefficients alone, without solving anything.
:::

To compute it, read off $a$, $b$ and $c$ **with their signs** from the standard form $ax^2 + bx + c = 0$. For $2x^2 - 5x - 3$ we have $a = 2$, $b = -5$, $c = -3$, so $\Delta = (-5)^2 - 4 \times 2 \times (-3) = 25 + 24 = 49$. Notice that $b^2$ is never negative, and that when $a$ and $c$ have opposite signs the term $-4ac$ is positive too.

::: theorem The discriminant and the number of roots {#thm-roots}
Let $\Delta = b^2 - 4ac$ be the discriminant of $ax^2 + bx + c = 0$, where $a \ne 0$.

- If $\Delta > 0$, the equation has **two distinct real roots**, $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$.
- If $\Delta = 0$, it has **one repeated real root**, $x = -\dfrac{b}{2a}$.
- If $\Delta < 0$, it has **no real roots**.
:::

::: proof
By completing the square (see [[quadratics/completing-the-square#thm-general]]), the equation $ax^2 + bx + c = 0$ is equivalent to

$$
\left(x + \frac{b}{2a}\right)^2 = \frac{\Delta}{4a^2}.
$$

The denominator $4a^2$ is positive, so the right-hand side has the same sign as $\Delta$.

If $\Delta > 0$, the right-hand side is positive and has two square roots, $\pm\dfrac{\sqrt{\Delta}}{2a}$, which are different; each gives a different value of $x$.

If $\Delta = 0$, the equation says $\left(x + \frac{b}{2a}\right)^2 = 0$, so $x + \dfrac{b}{2a} = 0$: exactly one value, $x = -\dfrac{b}{2a}$.

If $\Delta < 0$, the right-hand side is negative, but the left-hand side is a square, which is never negative. So no real $x$ satisfies the equation.
:::

::: example Counting roots {#ex-count}
How many real roots does each equation have? (a) $2x^2 - 5x - 3 = 0$, (b) $4x^2 + 12x + 9 = 0$, (c) $3x^2 - 2x + 1 = 0$.
::: solution
(a) $\Delta = 25 + 24 = 49 > 0$: two distinct real roots. (Indeed $2x^2 - 5x - 3 = (2x + 1)(x - 3)$, with roots $-\tfrac{1}{2}$ and $3$.)

(b) $\Delta = 12^2 - 4 \times 4 \times 9 = 144 - 144 = 0$: one repeated root, $x = -\dfrac{12}{8} = -\dfrac{3}{2}$. (Indeed $4x^2 + 12x + 9 = (2x + 3)^2$.)

(c) $\Delta = (-2)^2 - 4 \times 3 \times 1 = 4 - 12 = -8 < 0$: no real roots.
:::
:::

::: quiz
What is the discriminant of $5 - 3x - x^2$, and how many real roots does $5 - 3x - x^2 = 0$ have?
- [ ] $-11$; no real roots
- [x] $29$; two real roots
- [ ] $-29$; no real roots
- [ ] $9$; two real roots
::: solution
In the order $-x^2 - 3x + 5$ we read $a = -1$, $b = -3$, $c = 5$. Then $\Delta = 9 - 4(-1)(5) = 9 + 20 = 29 > 0$, so there are two distinct real roots. The first answer took $a = 1$ instead of $a = -1$, giving $9 - 20 = -11$; always rewrite in the order $ax^2 + bx + c$ before reading off the coefficients.
:::
:::

::: warning Signs and the order of the terms
Most mistakes with the discriminant are sign slips. Write the quadratic in the order $ax^2 + bx + c = 0$ first, with everything on one side. Then square $b$ including its sign — $(-5)^2 = 25$ — and be careful with $-4ac$ when $a$ or $c$ is negative: $-4 \times 2 \times (-3) = +24$. Finally, the rule needs $a \ne 0$: if the coefficient of $x^2$ is a letter, such as $k$, check separately what happens when $k = 0$, because then the equation is linear and the discriminant says nothing.
:::

## The discriminant and the graph {#sec-graph}

The real roots of $ax^2 + bx + c = 0$ are the $x$-coordinates of the points where the parabola $y = ax^2 + bx + c$ meets the $x$-axis. So [[#thm-roots]] is really a statement about the graph:

- $\Delta > 0$: the parabola **crosses** the $x$-axis at two points;
- $\Delta = 0$: it **touches** the $x$-axis at one point, its turning point;
- $\Delta < 0$: it **does not meet** the $x$-axis at all.

There is a neat reason. In [[quadratics/completing-the-square]] we found that the turning point of $y = ax^2 + bx + c$ is

$$
\left(-\frac{b}{2a},\; -\frac{\Delta}{4a}\right).
$$

Take $a > 0$, so the parabola is U-shaped and its turning point is the lowest point. If $\Delta > 0$, the $y$-coordinate $-\dfrac{\Delta}{4a}$ is negative: the lowest point is below the axis, and the arms rise through the axis on both sides. If $\Delta = 0$ the lowest point is on the axis. If $\Delta < 0$ the lowest point is above the axis, so the whole curve is above it. For $a < 0$ the picture is turned upside down.

| | $\Delta > 0$ | $\Delta = 0$ | $\Delta < 0$ |
|---|---|---|---|
| $a > 0$ (U shape) | crosses the axis twice | touches the axis | entirely above the axis |
| $a < 0$ (∩ shape) | crosses the axis twice | touches the axis | entirely below the axis |

::: widget plot
f: a*x^2 + b*x + c
x: -6, 6
y: -8, 8
sliders: a=1:-3:3:0.5; b=-6:-8:8:1; c=8:-8:12:1
caption: The graph of $y = ax^2 + bx + c$ starts as $x^2 - 6x + 8$, with $\Delta = 4$ and two roots. Move $c$ to $9$ ($\Delta = 0$): the parabola touches the axis. Move it to $10$ ($\Delta = -4$): it lifts off. Then make $a$ negative and watch the same three cases upside down.
:::

When $\Delta < 0$ and $a > 0$, the quadratic is positive for **every** $x$. Such an expression is called **positive definite**. For example $x^2 + 2x + 5$ has $\Delta = 4 - 20 = -16 < 0$ and $a = 1 > 0$, so $x^2 + 2x + 5 > 0$ for all real $x$ — a fact that completing the square confirms: $x^2 + 2x + 5 = (x + 1)^2 + 4 \ge 4$. Statements like this are the basis of [[quadratics/quadratic-inequalities]].

::: example Sketching without roots {#ex-sketch}
Show that the graph of $y = -x^2 + 2x - 3$ lies entirely below the $x$-axis, and sketch it.
::: solution
Here $a = -1$, $b = 2$, $c = -3$, so $\Delta = 4 - 4(-1)(-3) = 4 - 12 = -8 < 0$. The graph never meets the $x$-axis, and since $a < 0$ it is ∩-shaped, so it lies entirely below the axis.

For the sketch: the turning point has $x = -\dfrac{b}{2a} = -\dfrac{2}{-2} = 1$ and $y = -1 + 2 - 3 = -2$, so it is the maximum $(1, -2)$. The $y$-intercept is $(0, -3)$, and by symmetry $(2, -3)$ is on the curve too.
:::
:::

::: quiz
The graph of $y = ax^2 + bx + c$ has $a < 0$ and touches the $x$-axis at exactly one point. What can you say?
- [ ] $\Delta > 0$ and the turning point is a minimum
- [x] $\Delta = 0$ and the turning point is a maximum on the $x$-axis
- [ ] $\Delta < 0$ and the curve is below the axis
- [ ] $\Delta = 0$ and the turning point is a minimum on the $x$-axis
::: solution
Touching the axis at one point means one repeated root, so $\Delta = 0$, and the touching point is the turning point. With $a < 0$ the parabola is ∩-shaped, so the turning point is a maximum.
:::
:::

## Finding unknown coefficients {#sec-unknown}

The most common exam use of the discriminant runs the theorem backwards: the number of roots is given, and a coefficient is unknown. Write down $\Delta$ in terms of the unknown, then use the condition:

| condition on the roots | condition on $\Delta$ |
|---|---|
| two distinct real roots | $\Delta > 0$ |
| equal (repeated) roots | $\Delta = 0$ |
| real roots (one or two) | $\Delta \ge 0$ |
| no real roots | $\Delta < 0$ |

"Equal roots" is an equation for the unknown; the other three conditions are inequalities, which may themselves be quadratic. Read the wording carefully: "real roots" includes the case of equal roots, so it needs $\Delta \ge 0$, while "two distinct real roots" excludes it and needs $\Delta > 0$. Exam questions are often decided by this one symbol. And if the unknown multiplies $x^2$, remember to exclude the value that makes the coefficient of $x^2$ zero.

::: example Equal roots {#ex-equal}
(a) Find $k$ such that $kx^2 + 4x + 1 = 0$ has equal roots. (b) Find the values of $k$ for which $x^2 - 2kx + (k + 6) = 0$ has equal roots, and the root in each case.
::: solution
(a) $\Delta = 16 - 4k$. Equal roots need $\Delta = 0$, so $k = 4$. (The case $k = 0$ gives the linear equation $4x + 1 = 0$, which is not quadratic; it does not matter here because $k = 4 \ne 0$.) The equation is then $4x^2 + 4x + 1 = (2x + 1)^2 = 0$, with the repeated root $x = -\tfrac{1}{2}$.

(b) $a = 1$, $b = -2k$, $c = k + 6$, so

$$
\Delta = 4k^2 - 4(k + 6) = 4\left(k^2 - k - 6\right) = 4(k - 3)(k + 2).
$$

$\Delta = 0$ gives $k = 3$ or $k = -2$. The repeated root is $x = -\dfrac{b}{2a} = k$: for $k = 3$ the equation is $x^2 - 6x + 9 = (x - 3)^2 = 0$, root $3$; for $k = -2$ it is $x^2 + 4x + 4 = (x + 2)^2 = 0$, root $-2$.
:::
:::

::: example Two distinct roots {#ex-distinct}
Find the range of values of $k$ for which $x^2 + kx + 9 = 0$ has two distinct real roots.
::: solution
$\Delta = k^2 - 36$. Two distinct roots need $k^2 - 36 > 0$, that is $k^2 > 36$. This holds when $k > 6$ or $k < -6$ (for example $k = 10$ gives $\Delta = 64$, while $k = 0$ gives $\Delta = -36$). Solving inequalities like $k^2 - 36 > 0$ with a sketch is the topic of [[quadratics/quadratic-inequalities]].
:::
:::

::: example For every value of k {#ex-allk}
Prove that $x^2 + kx - 3 = 0$ has two distinct real roots for every real number $k$.
::: solution
$\Delta = k^2 - 4(1)(-3) = k^2 + 12$. Since $k^2 \ge 0$, we have $\Delta \ge 12 > 0$ for every $k$. So there are always two distinct real roots. (The reason is visible without algebra: the constant term $-3$ means the parabola passes through $(0, -3)$, below the axis, and a U-shaped curve with a point below the axis must cross it twice.)
:::
:::

## Rational roots and factorising {#sec-rational}

The discriminant also answers a practical question from [[quadratics/factorising-quadratics]]: will this quadratic factorise, or should I go straight to the formula?

::: theorem When a quadratic factorises {#thm-rational}
Let $a$, $b$, $c$ be integers with $a \ne 0$. The roots of $ax^2 + bx + c = 0$ are rational numbers if and only if $\Delta = b^2 - 4ac$ is a perfect square ($0, 1, 4, 9, 16, \ldots$).
:::

::: proof
If $\Delta = m^2$ for a whole number $m \ge 0$, the roots are $\dfrac{-b \pm m}{2a}$, which are fractions of integers, so rational.

Conversely, suppose a root $x$ is rational. From the proof of [[quadratics/solving-quadratics#thm-formula]], $(2ax + b)^2 = \Delta$, so $\sqrt{\Delta} = \lvert 2ax + b\rvert$ is rational. But $\Delta$ is a whole number, and the square root of a whole number that is not a perfect square is irrational (the argument of [[quadratics/surds#thm-irrational]] works for every such number). So $\Delta$ must be a perfect square.
:::

This gives a quick test that saves a lot of fruitless searching. Computing $\Delta$ takes a few seconds; hunting for a factor pair that does not exist can take minutes, and ends with no certainty that you have not simply missed the pair. So before trying to factorise $6x^2 + 7x - 20$, compute $\Delta = 49 + 480 = 529 = 23^2$: a perfect square, so it factorises — indeed $6x^2 + 7x - 20 = (3x - 4)(2x + 5)$. For $x^2 + 5x + 3$, $\Delta = 25 - 12 = 13$ is not a perfect square, so the roots are irrational and there is no point in searching for factors.

::: remark Beyond the real numbers
When $\Delta < 0$ the equation has no *real* roots, but mathematicians did not stop there. Allowing a new number $i$ with $i^2 = -1$ gives the **complex numbers**, in which $x^2 - 6x + 10 = 0$ has the two roots $3 \pm i$. In the complex numbers every quadratic equation has roots, and the discriminant then tells whether they are real or not. Complex numbers are studied in further mathematics after school; in this course "no roots" always means "no real roots".
:::

## Where a line touches a curve {#sec-tangent}

A straight line and a parabola can meet at two points, at one point, or not at all. To find the meeting points, substitute the line into the curve: that gives a quadratic equation, and its discriminant counts the meeting points.

::: definition Tangent to a parabola {#def-tangent}
A non-vertical line is a **tangent** to a parabola $y = ax^2 + bx + c$ if it meets the parabola at exactly one point and does not cross it there. The point is called the **point of contact**. A line that meets the parabola at two points is a **secant**.
:::

So the three cases of [[#thm-roots]] become three geometric cases: $\Delta > 0$, the line is a secant; $\Delta = 0$, it is a tangent; $\Delta < 0$, it misses the curve. (A vertical line $x = k$ meets a parabola $y = ax^2 + bx + c$ exactly once but crosses it, so it is not a tangent; that is why the definition excludes vertical lines.)

::: example A tangent line {#ex-tangent}
Find the value of $k$ for which the line $y = x + k$ is a tangent to the curve $y = x^2 - 3x + 5$, and find the point of contact.
::: solution
At a meeting point, $x^2 - 3x + 5 = x + k$, that is

$$
x^2 - 4x + (5 - k) = 0.
$$

For a tangent this must have equal roots: $\Delta = 16 - 4(5 - k) = 0$, so $16 - 20 + 4k = 0$ and $k = 1$.

The repeated root is $x = -\dfrac{-4}{2} = 2$, and then $y = 2 + 1 = 3$. The point of contact is $(2, 3)$. Check on the curve: $4 - 6 + 5 = 3$. ✓
:::
:::

::: widget plot
f: x^2 - 3x + 5; x + k
x: -2, 6
y: -2, 12
sliders: k=-1:-3:5:0.25
labels: y=x^2-3x+5; y=x+k
caption: The line $y = x + k$ and the curve $y = x^2 - 3x + 5$ of [[#ex-tangent]]. For $k = -1$ the line misses the curve ($\Delta < 0$). Slide $k$ up to exactly $1$: the line touches the curve at $(2, 3)$ — a tangent, $\Delta = 0$. For larger $k$ the line cuts the curve twice.
:::

The figure shows a family of parallel lines, all with gradient $1$, sliding up the page. Exactly one of them is a tangent. Every line below it misses the curve, and every line above it is a secant. This picture — one critical value of a parameter separating "no solutions" from "two solutions", with exactly one solution at the boundary — is the geometric meaning of the condition $\Delta = 0$, and you will meet it again with circles and other curves.

::: quiz
Substituting a line into a curve gives $2x^2 - 3x + 5 = 0$. How many times does the line meet the curve?
- [ ] Twice
- [ ] Once, as a tangent
- [x] Not at all
- [ ] It cannot be decided without solving
::: solution
$\Delta = 9 - 40 = -31 < 0$, so the quadratic has no real roots and the line does not meet the curve. The discriminant decides the question without solving anything.
:::
:::

::: application Will the ball clear the wall?
Engineers and games programmers often need to know only *whether* two paths meet, not where. A ball's path is a parabola; a ramp, a laser beam or a line of sight is a straight line. Substituting one into the other and checking the sign of the discriminant answers "hit or miss?" with a single calculation and no square roots, which is why collision tests in computer graphics often reduce to the sign of a discriminant.
:::

::: history
Long before the word existed, mathematicians noticed the three cases. Al-Khwarizmi (around $820$), discussing equations of the type "squares and numbers equal roots", our $x^2 + c = bx$, remarked that if the square of half the number of roots is less than the number, the problem is impossible — in modern terms, $\Delta < 0$. In $1545$ Gerolamo Cardano, in his *Ars Magna*, considered dividing $10$ into two parts whose product is $40$, which leads to $x^2 - 10x + 40 = 0$ with $\Delta = -60$; he wrote down the "impossible" answers $5 \pm \sqrt{-15}$ and checked that they work, an early step towards complex numbers. The name *discriminant* was introduced by the English mathematician James Joseph Sylvester in $1851$.
:::

## Where this leads {#sec-next}

The discriminant reappears whenever a problem reduces to a quadratic. In [[quadratics/simultaneous-equations]] it counts the intersections of a line with a curve, and in [[functions-and-graphs/circles-and-coordinate-geometry]] it decides whether a line cuts, touches or misses a circle. In [[quadratics/quadratic-inequalities]] we solve conditions like $k^2 - 36 > 0$ that arise from "two distinct roots" problems. In calculus, tangents are found with derivatives ([[differentiation/gradient-of-a-curve]]); the discriminant method of this chapter is an algebraic shortcut that works for lines and quadratic curves.

::: summary
- The discriminant of $ax^2 + bx + c$ is $\Delta = b^2 - 4ac$, read off with the signs of the coefficients.
- $\Delta > 0$: two distinct real roots; $\Delta = 0$: one repeated root $x = -\tfrac{b}{2a}$; $\Delta < 0$: no real roots.
- On the graph: the parabola crosses the $x$-axis twice, touches it, or misses it; the turning point has $y = -\tfrac{\Delta}{4a}$.
- If $\Delta < 0$ and $a > 0$, the quadratic is positive for every $x$.
- For unknown coefficients, turn the condition on the roots into an equation or inequality for $\Delta$.
- With integer coefficients the roots are rational exactly when $\Delta$ is a perfect square — then the quadratic factorises.
- A line is a tangent to a parabola when substituting gives a quadratic with $\Delta = 0$.
:::

## Exercises

::: exercise Compute the discriminant {level=1 check="1"}
Find the discriminant of $2x^2 - 5x + 3$.
::: solution
$a = 2$, $b = -5$, $c = 3$: $\Delta = 25 - 24 = 1$. (So the equation $2x^2 - 5x + 3 = 0$ has two distinct rational roots: $1$ and $\tfrac{3}{2}$.)
:::
:::

::: exercise How many roots? {level=1 check="0"}
How many real roots does $x^2 + 4x + 7 = 0$ have?
::: solution
$\Delta = 16 - 28 = -12 < 0$, so there are $0$ real roots.
:::
:::

::: exercise A repeated root {level=1 check="5"}
Show that $x^2 - 10x + 25 = 0$ has a repeated root, and find it.
::: solution
$\Delta = 100 - 100 = 0$, so there is one repeated root, $x = -\dfrac{-10}{2} = 5$. Indeed $x^2 - 10x + 25 = (x - 5)^2$.
:::
:::

::: exercise Equal roots {level=2 check="9"}
Find the value of $k$ for which $x^2 + 6x + k = 0$ has equal roots.
::: solution
$\Delta = 36 - 4k = 0$ gives $k = 9$. Then $x^2 + 6x + 9 = (x + 3)^2$.
:::
:::

::: exercise An unknown leading coefficient {level=2 check="8"}
The equation $kx^2 - 8x + 2 = 0$, where $k \ne 0$, has equal roots. Find $k$.
::: solution
$\Delta = 64 - 8k = 0$, so $k = 8$. The equation is $8x^2 - 8x + 2 = 2(2x - 1)^2 = 0$, with the repeated root $x = \tfrac{1}{2}$.
:::
:::

::: exercise Always two roots {level=2}
Prove that $2x^2 + kx - 1 = 0$ has two distinct real roots for every real value of $k$.
::: solution
$\Delta = k^2 - 4(2)(-1) = k^2 + 8 \ge 8 > 0$ for every $k$, so there are always two distinct real roots.
:::
:::

::: exercise A tangent to y = x² {level=2 check="-1"}
Find the value of $p$ for which the line $y = 2x + p$ is a tangent to the curve $y = x^2$.
::: solution
Substituting: $x^2 = 2x + p$, so $x^2 - 2x - p = 0$. A tangent needs $\Delta = 4 + 4p = 0$, so $p = -1$. The point of contact is $x = 1$, $y = 1$.
:::
:::

::: exercise Two values of k {level=3 check="3"}
The equation $x^2 + (k + 1)x + 4 = 0$ has equal roots. Find the two possible values of $k$, and enter the positive one.
::: hint
$\Delta = (k + 1)^2 - 16$; solve $\Delta = 0$ by square roots.
:::
::: solution
$\Delta = (k + 1)^2 - 16 = 0$ gives $k + 1 = \pm 4$, so $k = 3$ or $k = -5$. For $k = 3$: $x^2 + 4x + 4 = (x + 2)^2$. For $k = -5$: $x^2 - 4x + 4 = (x - 2)^2$. The positive value is $3$.
:::
:::

::: exercise Always real {level=3}
Prove that for all real numbers $p$, $q$ and $r$ the equation $(x - p)(x - q) = r^2$ has real roots.
::: hint
Expand, write it in the form $x^2 + Bx + C = 0$, and show that the discriminant is a sum of squares.
:::
::: solution
Expanding, $x^2 - (p + q)x + pq - r^2 = 0$. The discriminant is

$$
\Delta = (p + q)^2 - 4(pq - r^2) = p^2 + 2pq + q^2 - 4pq + 4r^2 = (p - q)^2 + 4r^2.
$$

This is a sum of squares, so $\Delta \ge 0$, and the equation always has real roots. (They are equal only when $p = q$ and $r = 0$.)
:::
:::

::: exercise Does it factorise? {level=3 check="23"}
Compute the discriminant of $6x^2 + 7x - 20$, show that it is a perfect square, and use this to factorise the quadratic. Enter the square root of the discriminant.
::: hint
After finding $\sqrt{\Delta}$, the roots are $\frac{-b \pm \sqrt{\Delta}}{2a}$, and each root $r$ gives a factor.
:::
::: solution
$\Delta = 49 - 4(6)(-20) = 49 + 480 = 529 = 23^2$. The roots are $\dfrac{-7 \pm 23}{12}$, that is $\dfrac{16}{12} = \dfrac{4}{3}$ and $\dfrac{-30}{12} = -\dfrac{5}{2}$. These come from the factors $3x - 4$ and $2x + 5$, and indeed

$$
(3x - 4)(2x + 5) = 6x^2 + 15x - 8x - 20 = 6x^2 + 7x - 20.
$$
:::
:::

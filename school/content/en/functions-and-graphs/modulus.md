A machine cuts rods that should be $50$ cm long, and a rod is accepted if it is within $0.2$ cm of that length. A rod of $49.9$ cm passes; so does one of $50.1$ cm; a rod of $49.7$ cm does not. What matters is not whether the rod is too long or too short, but **how far** it is from $50$. Mathematics has a function for exactly this: the **modulus**, or absolute value, which throws away the sign of a number and keeps its size. The condition for the rods is $\lvert L - 50\rvert \le 0.2$.

The modulus looks harmless, but it has a graph with a sharp corner, it turns one equation into two, and it hides inequalities inside it. In this chapter we define it, draw graphs involving it — including two new transformations, $y = \lvert f(x)\rvert$ and $y = f(\lvert x\rvert)$ — and learn reliable methods for equations and inequalities that contain it.

## The modulus of a number {#sec-modulus}

::: definition Modulus {#def-modulus}
The **modulus** (or **absolute value**) of a real number $x$, written $\lvert x\rvert$, is

$$
\lvert x\rvert = \begin{cases} x & \text{if } x \ge 0, \\ -x & \text{if } x < 0. \end{cases}
$$ {#eq-modulus}

So $\lvert 5\rvert = 5$, $\lvert -5\rvert = 5$ and $\lvert 0\rvert = 0$. For any real numbers $a$ and $b$, $\lvert a - b\rvert$ is the **distance** between $a$ and $b$ on the number line.
:::

The second line of the definition, $-x$ for negative $x$, confuses people because of the minus sign: but if $x$ is negative, $-x$ is positive. For example, $\lvert -3\rvert = -(-3) = 3$. The modulus is never negative.

The distance view is the one to remember. $\lvert x\rvert$ is the distance from $x$ to $0$. $\lvert x - 4\rvert$ is the distance from $x$ to $4$, so $\lvert x - 4\rvert = 1$ means "$x$ is $1$ away from $4$", that is $x = 3$ or $x = 5$. $\lvert x + 2\rvert = \lvert x - (-2)\rvert$ is the distance from $x$ to $-2$.

::: theorem Properties of the modulus {#thm-properties}
For all real numbers $a$ and $b$:

1. $\lvert a\rvert \ge 0$, and $\lvert a\rvert = 0$ only when $a = 0$;
2. $\lvert -a\rvert = \lvert a\rvert$ and $\lvert a\rvert^2 = a^2$; also $\sqrt{a^2} = \lvert a\rvert$;
3. $\lvert ab\rvert = \lvert a\rvert\,\lvert b\rvert$;
4. $\lvert a + b\rvert \le \lvert a\rvert + \lvert b\rvert$ (the **triangle inequality**).
:::

::: proof
(1) and (2) follow from [[#eq-modulus]] by looking at the cases $a \ge 0$ and $a < 0$: in either case $\lvert a\rvert$ is $a$ or $-a$, whichever is not negative, and $(\pm a)^2 = a^2$. Since $\sqrt{a^2}$ is the non-negative number whose square is $a^2$, it is $\lvert a\rvert$.

(3) Both sides are non-negative, and their squares are $(ab)^2 = a^2b^2$ and $\lvert a\rvert^2\lvert b\rvert^2 = a^2b^2$. Two non-negative numbers with the same square are equal.

(4) Both sides are non-negative, so it is enough to compare squares. $\lvert a + b\rvert^2 = a^2 + 2ab + b^2$ and $(\lvert a\rvert + \lvert b\rvert)^2 = a^2 + 2\lvert a\rvert\lvert b\rvert + b^2$. Since $ab \le \lvert ab\rvert = \lvert a\rvert\lvert b\rvert$, the first is at most the second.
:::

The triangle inequality says that a journey from $0$ to $a$ and then a further $b$ ends no further from $0$ than the two lengths added: you can only lose distance by turning back. Equality holds exactly when $a$ and $b$ have the same sign (or one is $0$).

::: warning The modulus does not split over sums
$\lvert a + b\rvert$ is **not** $\lvert a\rvert + \lvert b\rvert$ in general: $\lvert 3 + (-5)\rvert = 2$, but $\lvert 3\rvert + \lvert -5\rvert = 8$. Products and quotients split ($\lvert ab\rvert = \lvert a\rvert\lvert b\rvert$), sums and differences do not. In particular $\lvert x - 3\rvert$ is not $\lvert x\rvert - 3$, and $\sqrt{x^2 + 9}$ is not $\lvert x\rvert + 3$. Likewise $\sqrt{x^2} = \lvert x\rvert$, not $x$: for $x = -4$, $\sqrt{16} = 4$.
:::

::: quiz
For which values of $x$ is $\sqrt{(x - 2)^2} = x - 2$?
- [ ] all real $x$
- [x] $x \ge 2$
- [ ] $x \le 2$
- [ ] only $x = 2$
::: solution
$\sqrt{(x - 2)^2} = \lvert x - 2\rvert$, and $\lvert x - 2\rvert = x - 2$ exactly when $x - 2 \ge 0$, that is $x \ge 2$. For $x < 2$ the left side is $2 - x$ instead.
:::
:::

## Graphs of y = |f(x)| {#sec-abs-f}

The graph of $y = \lvert x\rvert$ is a **V**: the line $y = x$ for $x \ge 0$, and the line $y = -x$ for $x < 0$. It has a sharp corner, its **vertex**, at the origin, and it is symmetric in the $y$-axis.

More generally, taking the modulus of a whole function leaves the non-negative values alone and changes the sign of the negative ones.

::: theorem The graph of y = |f(x)| {#thm-abs-f}
The graph of $y = \lvert f(x)\rvert$ is obtained from the graph of $y = f(x)$ by keeping the parts on or above the $x$-axis and reflecting the parts below the $x$-axis in the $x$-axis.
:::

::: proof
For each $x$, if $f(x) \ge 0$ then $\lvert f(x)\rvert = f(x)$: the point $(x, f(x))$ is unchanged. If $f(x) < 0$ then $\lvert f(x)\rvert = -f(x)$: the point $(x, f(x))$ is replaced by $(x, -f(x))$, its reflection in the $x$-axis.
:::

The result never goes below the $x$-axis. Wherever the original graph crossed the axis, the new graph bounces off it, usually with a sharp corner.

::: example A V-shaped graph {#ex-linear}
Sketch $y = \lvert 2x - 3\rvert$ and give the coordinates of its vertex and its $y$-intercept.
::: solution
The line $y = 2x - 3$ crosses the $x$-axis at $x = \tfrac{3}{2}$ and is below the axis for $x < \tfrac{3}{2}$. Reflecting that part gives a V with vertex $\left(\tfrac{3}{2}, 0\right)$. The right arm is $y = 2x - 3$ (gradient $2$); the left arm is $y = -(2x - 3) = 3 - 2x$ (gradient $-2$). The $y$-intercept is $\lvert -3\rvert = 3$, so $(0, 3)$.
:::
:::

::: example A reflected parabola {#ex-quadratic}
Sketch $y = \lvert x^2 - 4x + 3\rvert$.
::: solution
First sketch $y = x^2 - 4x + 3 = (x - 1)(x - 3)$: a U-shaped parabola with roots $1$ and $3$, $y$-intercept $3$, and vertex $(2, -1)$, since $x^2 - 4x + 3 = (x - 2)^2 - 1$. The part between $x = 1$ and $x = 3$ is below the axis.

Reflect that part: the dip becomes a hump, and the vertex $(2, -1)$ becomes a local maximum $(2, 1)$. The graph touches down at $(1, 0)$ and $(3, 0)$ with sharp corners, passes through $(0, 3)$, and rises on both sides like the original parabola.
:::
:::

::: widget plot
f: abs(a*x^2 + b*x + c); a*x^2 + b*x + c
x: -2, 6
y: -4, 8
sliders: a=1:-2:2:0.5; b=-4:-6:6:1; c=3:-4:6:1
labels: y=|ax^2+bx+c|; y=ax^2+bx+c
caption: The graph of [[#ex-quadratic]]: the parabola $y = x^2 - 4x + 3$ and $y = \lvert x^2 - 4x + 3\rvert$, whose dip is flipped up into a hump. Raise $c$ to $4$ or more: the parabola no longer goes below the axis, and the two graphs become one. Make $a$ negative to see a ∩-shape with both arms flipped.
:::

## Graphs of y = f(|x|) {#sec-f-abs}

Putting the modulus **inside** the function does something quite different.

::: theorem The graph of y = f(|x|) {#thm-f-abs}
The graph of $y = f(\lvert x\rvert)$ is obtained from the graph of $y = f(x)$ by keeping the part with $x \ge 0$, deleting the part with $x < 0$, and replacing it by the reflection of the kept part in the $y$-axis.
:::

::: proof
For $x \ge 0$, $f(\lvert x\rvert) = f(x)$, so the right-hand half is unchanged. For $x < 0$, $f(\lvert x\rvert) = f(-x)$, the value of $f$ at the positive number $-x$. So the point at $x$ has the same height as the point at $-x$ on the right-hand half: the left half is the mirror image of the right half. In other words $f(\lvert x\rvert)$ is an even function ([[functions-and-graphs/transformations-of-graphs#def-even-odd]]).
:::

::: example Comparing the two {#ex-compare}
Let $f(x) = x^2 - 4x + 3$. Sketch $y = f(\lvert x\rvert)$ and compare it with $y = \lvert f(x)\rvert$ from [[#ex-quadratic]].
::: solution
$f(\lvert x\rvert) = x^2 - 4\lvert x\rvert + 3$. Keep the right half of the parabola $y = (x - 1)(x - 3)$: from $(0, 3)$ down to the vertex $(2, -1)$, crossing at $x = 1$ and $x = 3$, then rising. Reflect it in the $y$-axis: a second dip with vertex $(-2, -1)$ and roots $-1$, $-3$. The result is a W shape with four roots $\pm 1$, $\pm 3$, two minima $(\pm 2, -1)$, and a sharp peak at $(0, 3)$.

The difference: $\lvert f(x)\rvert$ is never negative but need not be symmetric; $f(\lvert x\rvert)$ is symmetric in the $y$-axis but can be negative.
:::
:::

::: quiz
The graph of $y = f(x)$ is a straight line through $(-4, 0)$ and $(0, 2)$. What does the graph of $y = f(\lvert x\rvert)$ look like?
- [ ] A V with vertex $(-4, 0)$
- [x] A V with vertex $(0, 2)$, rising on both sides
- [ ] The same straight line
- [ ] A V with vertex $(0, 0)$
::: solution
The line has gradient $\tfrac{1}{2}$, so $f(x) = \tfrac{1}{2}x + 2$. For $x \ge 0$ keep the line, which rises from $(0, 2)$; reflect it in the $y$-axis. The result is a V with its vertex at $(0, 2)$ and arms of gradient $\pm\tfrac{1}{2}$. A V with vertex $(-4, 0)$ is $y = \lvert f(x)\rvert$ instead.
:::
:::

### Transforming the V {#sec-vertex-form}

Every graph of the form $y = a\lvert x - p\rvert + q$ is the basic V, $y = \lvert x\rvert$, moved by the transformations of [[functions-and-graphs/transformations-of-graphs]]: translated so that its vertex is at $(p, q)$, and stretched vertically by the factor $\lvert a\rvert$, so that its arms have gradients $\pm a$. If $a < 0$ the V is also reflected in the $x$-axis and becomes an upside-down V, with its vertex as the highest point. This **vertex form** plays the same role for modulus graphs that the completed-square form plays for parabolas: the vertex can be read straight off.

::: example An upside-down V {#ex-vertex}
Sketch $y = 3 - 2\lvert x + 1\rvert$, giving the vertex and the points where the graph meets the axes.
::: solution
Write it as $y = -2\lvert x - (-1)\rvert + 3$: the V with vertex moved to $(-1, 3)$, stretched by $2$ and turned upside down. The arms have gradients $2$ (on the left) and $-2$ (on the right).

$y$-intercept: $3 - 2\lvert 1\rvert = 1$, so $(0, 1)$.

$x$-intercepts: $2\lvert x + 1\rvert = 3$, so $\lvert x + 1\rvert = \tfrac{3}{2}$ and $x + 1 = \pm\tfrac{3}{2}$, giving $x = \tfrac{1}{2}$ and $x = -\tfrac{5}{2}$. Both are $\tfrac{3}{2}$ from the vertex's $x$-coordinate $-1$, as the symmetry of the V demands.
:::
:::

## Modulus equations {#sec-equations}

The key fact is that a modulus has two possible "insides".

::: theorem Solving modulus equations {#thm-equations}
For real expressions $A$ and $B$ and a number $b$:

1. if $b \ge 0$, then $\lvert A\rvert = b$ exactly when $A = b$ or $A = -b$; if $b < 0$, it has no solutions;
2. $\lvert A\rvert = \lvert B\rvert$ exactly when $A = B$ or $A = -B$, which is also exactly when $A^2 = B^2$.
:::

::: proof
(1) By [[#eq-modulus]], $\lvert A\rvert$ is either $A$ or $-A$, so $\lvert A\rvert = b$ means $A = b$ or $-A = b$. Conversely, if $A = \pm b$ with $b \ge 0$, then $\lvert A\rvert = b$. A modulus is never negative, so $b < 0$ is impossible.

(2) Two non-negative numbers are equal exactly when their squares are equal, so $\lvert A\rvert = \lvert B\rvert$ exactly when $A^2 = B^2$, that is $(A - B)(A + B) = 0$, that is $A = B$ or $A = -B$.
:::

When the right-hand side contains $x$ — as in $\lvert A\rvert = B$ with $B$ an expression — part 1 still gives the candidates $A = B$ and $A = -B$, but $B$ might be negative for some of them. So every candidate must be **checked** in the original equation.

::: example Three modulus equations {#ex-equations}
Solve (a) $\lvert 2x - 3\rvert = 5$; (b) $\lvert 2x + 1\rvert = \lvert x - 4\rvert$; (c) $\lvert x - 1\rvert = 3x - 5$.
::: solution
(a) $2x - 3 = 5$ gives $x = 4$; $2x - 3 = -5$ gives $x = -1$. Both work: $\lvert 5\rvert = 5$ and $\lvert -5\rvert = 5$.

(b) $2x + 1 = x - 4$ gives $x = -5$. $2x + 1 = -(x - 4) = -x + 4$ gives $3x = 3$, so $x = 1$. Check: at $x = -5$, $\lvert -9\rvert = 9 = \lvert -9\rvert$ ✓; at $x = 1$, $\lvert 3\rvert = 3 = \lvert -3\rvert$ ✓.

(c) Candidates: $x - 1 = 3x - 5$ gives $x = 2$; $x - 1 = -(3x - 5)$ gives $4x = 6$, so $x = \tfrac{3}{2}$. Check: at $x = 2$, $\lvert 1\rvert = 1$ and $3(2) - 5 = 1$ ✓. At $x = \tfrac{3}{2}$, the right-hand side is $\tfrac{9}{2} - 5 = -\tfrac{1}{2}$, negative, so it cannot equal a modulus: reject. The only solution is $x = 2$.
:::
:::

A sketch shows why one candidate in (c) failed: the V-shaped graph $y = \lvert x - 1\rvert$ meets the steep line $y = 3x - 5$ only once, on its right arm. The rejected value is where the line meets the **extension** of the left arm, $y = -(x - 1)$, below the $x$-axis — a point that is not on the V at all.

::: example Using a sketch to count solutions {#ex-count}
How many solutions has $\lvert x^2 - 4\rvert = 3$? Find them all.
::: solution
Sketch $y = \lvert x^2 - 4\rvert$: the parabola $y = x^2 - 4$ with its part between $-2$ and $2$ flipped up, giving a hump with peak $(0, 4)$. The line $y = 3$ is below the peak, so it meets the hump twice and the outer arms twice: four solutions.

$x^2 - 4 = 3$ gives $x = \pm\sqrt{7}$; $x^2 - 4 = -3$ gives $x = \pm 1$. The solutions are $x = \pm 1$ and $x = \pm\sqrt{7}$.
:::
:::

The two methods support each other. The algebra finds the exact values; the sketch says how many to expect, shows which candidates are false, and warns you if you have missed one. In an exam, a quick sketch of each side of a modulus equation costs a minute and often saves several marks.

## Modulus inequalities {#sec-inequalities}

The distance picture makes inequalities with a modulus easy.

::: theorem Modulus inequalities {#thm-inequalities}
Let $b > 0$. Then

$$
\lvert x - a\rvert < b \iff a - b < x < a + b, \qquad \lvert x - a\rvert > b \iff x < a - b \text{ or } x > a + b.
$$
:::

::: proof
$\lvert x - a\rvert$ is the distance from $x$ to $a$. The numbers whose distance from $a$ is less than $b$ are exactly those strictly between $a - b$ and $a + b$; the numbers whose distance is more than $b$ are those outside that interval, further left than $a - b$ or further right than $a + b$.
:::

The same holds with $\le$ and $\ge$, including the endpoints. For a modulus of a more general expression, $\lvert A\rvert < b$ means $-b < A < b$, and $\lvert A\rvert > b$ means $A < -b$ or $A > b$. When **both** sides contain a modulus, square: since both sides are non-negative, $\lvert A\rvert < \lvert B\rvert$ exactly when $A^2 < B^2$.

::: intuition Why squaring is safe here
Squaring both sides of an inequality is usually dangerous: $-3 < 2$, but $9 > 4$. The trouble comes only from negative numbers. For two numbers that are both non-negative, the larger one always has the larger square — think of two squares drawn with those side lengths. A modulus is never negative, so for an inequality with a modulus on each side squaring keeps the direction, and turns the moduli into ordinary polynomials.
:::

::: example Solving inequalities {#ex-inequalities}
Solve (a) $\lvert 2x - 3\rvert < 5$; (b) $\lvert x + 2\rvert \ge 3$; (c) $\lvert x - 3\rvert > \lvert x + 1\rvert$.
::: solution
(a) $-5 < 2x - 3 < 5$. Add $3$: $-2 < 2x < 8$. Divide by $2$: $-1 < x < 4$.

(b) $\lvert x - (-2)\rvert \ge 3$: $x$ is at least $3$ away from $-2$, so $x \le -5$ or $x \ge 1$.

(c) Square both sides: $(x - 3)^2 > (x + 1)^2$, so $x^2 - 6x + 9 > x^2 + 2x + 1$, which gives $8 > 8x$, that is $x < 1$. In words: $x$ is further from $3$ than from $-1$ exactly when it is to the left of their midpoint, $1$. Check $x = 0$: $3 > 1$ ✓; $x = 2$: $1 > 3$ is false ✓.
:::
:::

::: widget plot
f: abs(2x - 3); 5
x: -3, 6
y: -1, 9
labels: y=|2x-3|; y=5
vlines: -1; 4
caption: The inequality $\lvert 2x - 3\rvert < 5$ of [[#ex-inequalities]]: the V lies below the line $y = 5$ exactly between the crossing points $x = -1$ and $x = 4$.
:::

::: application Tolerances and errors
Engineering drawings give dimensions with a tolerance, such as $50 \pm 0.2$ mm, which is the modulus inequality $\lvert L - 50\rvert \le 0.2$. Error bounds in numerical work are written the same way: "$\lvert x - \pi\rvert < 0.001$" says that $x$ is a good approximation to $\pi$. And the triangle inequality is how errors are added up — if two measurements each have error at most $0.1$, their sum has error at most $0.2$.
:::

::: history
The idea of a number's size without its sign is as old as negative numbers, but the notation is quite recent. The bars $\lvert x\rvert$ were introduced by Karl Weierstrass in $1841$, and became standard through his lectures on analysis in Berlin, where inequalities like $\lvert x - a\rvert < \delta$ were the language of the new precise definition of a limit. The word *modulus* had been used a little earlier, by Jean-Robert Argand, for the size of a complex number.
:::

## Where this leads {#sec-next}

Inequalities of the form $\lvert x - a\rvert < \delta$ are the language of limits in [[differentiation/first-principles]] and in university analysis. The modulus of a complex number, its distance from $0$ in the plane, extends the idea to two dimensions, and distances in the plane lead to the equation of a circle in the next chapter, [[functions-and-graphs/circles-and-coordinate-geometry]]. In integration, $\int \frac{1}{x}\,dx = \ln\lvert x\rvert + c$ needs the modulus ([[integration/standard-integrals]]).

::: summary
- $\lvert x\rvert$ is $x$ if $x \ge 0$ and $-x$ if $x < 0$; $\lvert a - b\rvert$ is the distance between $a$ and $b$.
- $\lvert ab\rvert = \lvert a\rvert\lvert b\rvert$, $\sqrt{a^2} = \lvert a\rvert$, and $\lvert a + b\rvert \le \lvert a\rvert + \lvert b\rvert$ — but the modulus does not split over sums.
- $y = \lvert f(x)\rvert$: reflect the parts of $y = f(x)$ below the $x$-axis up into it.
- $y = f(\lvert x\rvert)$: keep the part with $x \ge 0$ and reflect it in the $y$-axis.
- $\lvert A\rvert = b$ means $A = \pm b$; $\lvert A\rvert = \lvert B\rvert$ means $A = \pm B$. If the right-hand side contains $x$, check every candidate.
- $\lvert x - a\rvert < b$ means $a - b < x < a + b$; $\lvert x - a\rvert > b$ means $x < a - b$ or $x > a + b$.
- With a modulus on both sides, square — both sides are non-negative — or draw a sketch.
:::

## Exercises

::: exercise Evaluating {level=1 check="3"}
Find $\lvert 3 - 8\rvert - \lvert -2\rvert$.
::: solution
$\lvert -5\rvert - \lvert -2\rvert = 5 - 2 = 3$.
:::
:::

::: exercise A simple equation {level=1 check="2"}
Solve $\lvert x + 4\rvert = 6$. Enter the positive solution.
::: solution
$x + 4 = 6$ gives $x = 2$; $x + 4 = -6$ gives $x = -10$. The positive solution is $2$. (In distance terms: the numbers $6$ away from $-4$.)
:::
:::

::: exercise A y-intercept {level=1 check="7"}
Sketch $y = \lvert 3x - 7\rvert$. Where does it meet the $y$-axis? Enter the $y$-coordinate.
::: solution
At $x = 0$, $y = \lvert -7\rvert = 7$. The graph is a V with vertex $\left(\tfrac{7}{3}, 0\right)$, left arm $y = 7 - 3x$ and right arm $y = 3x - 7$.
:::
:::

::: exercise Two moduli {level=2 check="-1"}
Solve $\lvert 3x - 1\rvert = \lvert x + 5\rvert$. Enter the negative solution.
::: solution
$3x - 1 = x + 5$ gives $x = 3$. $3x - 1 = -(x + 5)$ gives $4x = -4$, so $x = -1$. Check: $\lvert 8\rvert = \lvert 8\rvert$ ✓ and $\lvert -4\rvert = \lvert 4\rvert$ ✓. The negative solution is $-1$.
:::
:::

::: exercise Counting whole numbers {level=2 check="7"}
How many whole numbers $x$ satisfy $\lvert x - 2\rvert \le 3$?
::: solution
$-3 \le x - 2 \le 3$, so $-1 \le x \le 5$. The whole numbers are $-1, 0, 1, 2, 3, 4, 5$: there are $7$.
:::
:::

::: exercise Checking candidates {level=2 check="7"}
Solve $\lvert 2x - 5\rvert = x + 2$. Enter the larger solution.
::: solution
Candidates: $2x - 5 = x + 2$ gives $x = 7$; $2x - 5 = -(x + 2)$ gives $3x = 3$, $x = 1$. Check: at $x = 7$, $\lvert 9\rvert = 9 = 7 + 2$ ✓; at $x = 1$, $\lvert -3\rvert = 3 = 1 + 2$ ✓. Both are solutions; the larger is $7$.
:::
:::

::: exercise A flipped vertex {level=2 check="4"}
Sketch $y = \lvert x^2 - 2x - 3\rvert$. The graph has a local maximum between its two roots. Enter its $y$-coordinate.
::: solution
$x^2 - 2x - 3 = (x - 3)(x + 1) = (x - 1)^2 - 4$: roots $-1$ and $3$, vertex $(1, -4)$. Reflecting the part between the roots turns the vertex into the local maximum $(1, 4)$. The $y$-coordinate is $4$.
:::
:::

::: exercise Exactly three solutions {level=3 check="4"}
The equation $\lvert x^2 - 4\rvert = k$ has exactly three real solutions. Find $k$, and describe how the number of solutions depends on $k$.
::: hint
Sketch $y = \lvert x^2 - 4\rvert$ and slide a horizontal line $y = k$ up the page.
:::
::: solution
The graph of $y = \lvert x^2 - 4\rvert$ touches the axis at $x = \pm 2$ and has a hump with peak $(0, 4)$. A horizontal line $y = k$ meets it: never if $k < 0$; twice if $k = 0$ (at $\pm 2$); four times if $0 < k < 4$; three times if $k = 4$ (at $0$ and at $x^2 = 8$, $x = \pm 2\sqrt{2}$); twice if $k > 4$. So $k = 4$.
:::
:::

::: exercise A sum of distances {level=3 check="2"}
Solve $\lvert x - 1\rvert + \lvert x + 2\rvert = 5$. Enter the positive solution.
::: hint
Either split into the cases $x \ge 1$, $-2 \le x < 1$ and $x < -2$, or think of distances from $1$ and from $-2$.
:::
::: solution
For $x \ge 1$: $(x - 1) + (x + 2) = 2x + 1 = 5$, so $x = 2$, which is in the range ✓.

For $-2 \le x < 1$: $(1 - x) + (x + 2) = 3$, never $5$.

For $x < -2$: $(1 - x) + (-x - 2) = -2x - 1 = 5$, so $x = -3$, which is in the range ✓.

The solutions are $x = -3$ and $x = 2$; the positive one is $2$. In distance terms: the points $1$ and $-2$ are $3$ apart, so any $x$ between them has total distance $3$; to make $5$, $x$ must be $1$ beyond one of them.
:::
:::

::: exercise The reverse triangle inequality {level=3}
Prove that $\big\lvert\, \lvert a\rvert - \lvert b\rvert \,\big\rvert \le \lvert a - b\rvert$ for all real numbers $a$ and $b$.
::: hint
Apply the triangle inequality to $a = (a - b) + b$, and then to $b = (b - a) + a$.
:::
::: solution
By the triangle inequality, $\lvert a\rvert = \lvert (a - b) + b\rvert \le \lvert a - b\rvert + \lvert b\rvert$, so $\lvert a\rvert - \lvert b\rvert \le \lvert a - b\rvert$. Swapping the roles of $a$ and $b$, $\lvert b\rvert - \lvert a\rvert \le \lvert b - a\rvert = \lvert a - b\rvert$. The number $\lvert a\rvert - \lvert b\rvert$ and its negative are both at most $\lvert a - b\rvert$, and its modulus is one of these two, so $\big\lvert\, \lvert a\rvert - \lvert b\rvert \,\big\rvert \le \lvert a - b\rvert$.
:::
:::

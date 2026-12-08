Ask a good mathematician to describe the function $y = x^3 - 3x$ and they will not reach for a table of values. They will say: "It's a cubic with a positive leading coefficient, so it comes up from the bottom left and goes off to the top right; it crosses the axis at $0$ and $\pm\sqrt{3}$, with a bump and a dip in between." Knowing the **shape** of the graph from the form of the formula is one of the most useful skills in mathematics. It tells you roughly what an answer must be before you calculate it, it shows how many solutions an equation has, and it catches mistakes.

You already know two families: straight lines $y = mx + c$ and parabolas $y = ax^2 + bx + c$. This chapter adds three more: **cubic** graphs, **reciprocal** graphs such as $y = \dfrac{1}{x}$, and **exponential** graphs such as $y = 2^x$. The last two bring a new feature, the **asymptote** — a line that a graph approaches more and more closely without ever reaching. We finish by using sketches to count the solutions of equations.

## Cubic graphs {#sec-cubic}

::: definition Cubic function {#def-cubic}
A **cubic function** is a function of the form

$$
f(x) = ax^3 + bx^2 + cx + d, \qquad a \ne 0,
$$

where $a$, $b$, $c$, $d$ are constants. The number $a$ is the **leading coefficient**. More generally a **polynomial** of **degree** $n$ is a sum of multiples of $1, x, x^2, \ldots, x^n$ in which the coefficient of $x^n$ is not zero; lines have degree $1$, quadratics degree $2$, cubics degree $3$.
:::

The simplest cubic is $y = x^3$. It passes through $(-2, -8)$, $(-1, -1)$, $(0, 0)$, $(1, 1)$ and $(2, 8)$: it rises everywhere, is flat for a moment at the origin, and has rotational symmetry about the origin, because $(-x)^3 = -x^3$. Every cubic shares its behaviour far from the origin.

::: theorem End behaviour of a cubic {#thm-ends}
Let $f(x) = ax^3 + bx^2 + cx + d$ with $a > 0$. Then $f(x)$ becomes arbitrarily large and positive as $x$ becomes large and positive, and arbitrarily large and negative as $x$ becomes large and negative. So the graph comes in from the bottom left and leaves at the top right. When $a < 0$ the directions are reversed: from the top left to the bottom right.
:::

::: proof
For $x \ne 0$, take out the factor $x^3$:

$$
f(x) = x^3\left(a + \frac{b}{x} + \frac{c}{x^2} + \frac{d}{x^3}\right).
$$

When $\lvert x\rvert$ is large, the three fractions in the bracket are tiny, so the bracket is close to $a$ and has the same sign as $a$. Meanwhile $x^3$ is huge: positive for large positive $x$, negative for large negative $x$. With $a > 0$ the product is therefore huge and positive on the right and huge and negative on the left. With $a < 0$ every sign flips.
:::

In between the two ends, a cubic either has two **turning points** — a local maximum and a local minimum, a "bump and dip" — or none, like $y = x^3$. Finding them exactly needs differentiation ([[differentiation/stationary-points]]); for a sketch, the shape and the axis crossings are enough.

The most useful form for sketching is the **factorised form**. If $f(x) = a(x - p)(x - q)(x - r)$, the graph meets the $x$-axis exactly at $x = p$, $q$ and $r$, because a product is zero only when a factor is zero. A **repeated** factor changes what happens there:

- a single factor $(x - p)$: the graph **crosses** the axis at $p$;
- a squared factor $(x - p)^2$: the graph **touches** the axis at $p$ and turns back, because $(x - p)^2$ does not change sign there;
- a cubed factor $(x - p)^3$: the graph crosses the axis but is flat as it does so, like $y = x^3$ at the origin.

::: example Sketching a factorised cubic {#ex-cubic}
Sketch $y = (x + 2)(x - 1)(x - 3)$, marking where it meets the axes.
::: solution
Roots: $x = -2$, $1$, $3$, each crossed. The $y$-intercept is $(0 + 2)(0 - 1)(0 - 3) = 2 \times (-1) \times (-3) = 6$, so $(0, 6)$.

Multiplying out the $x$ terms gives $x^3$, so the leading coefficient is $1 > 0$: the graph comes from the bottom left, rises to cross the axis at $-2$, goes over a bump (passing through $(0, 6)$), comes down through $1$, makes a dip below the axis, and rises through $3$ to the top right.

Check a point in the dip: at $x = 2$, $y = 4 \times 1 \times (-1) = -4 < 0$. ✓
:::
:::

::: example A repeated root {#ex-repeated}
Sketch $y = (x - 1)^2(x + 2)$.
::: solution
Roots: $x = -2$ (single, crossed) and $x = 1$ (double, touched). The $y$-intercept is $(0 - 1)^2(0 + 2) = 2$. The leading coefficient is $1 > 0$.

Coming from the bottom left, the graph crosses at $x = -2$, rises over a maximum, comes down through $(0, 2)$, touches the axis at $(1, 0)$ — its local minimum — and rises again to the top right. It never goes below the axis for $x > -2$, because $(x - 1)^2 \ge 0$ and $x + 2 > 0$ there.
:::
:::

::: widget plot
f: a*(x - p)*(x - q)*(x - r)
x: -5, 5
y: -15, 15
sliders: a=1:-2:2:0.5; p=-2:-4:4:0.5; q=1:-4:4:0.5; r=3:-4:4:0.5
caption: The cubic $y = a(x - p)(x - q)(x - r)$ starts as the graph of [[#ex-cubic]]. Drag $q$ onto $r$: the dip shrinks until the graph just touches the axis — a repeated root. Make all three roots equal: the graph flattens like $y = x^3$. Then make $a$ negative and watch both ends flip.
:::

::: quiz
The graph of a cubic with leading coefficient $-2$ touches the $x$-axis at $x = 4$ and crosses it at $x = -1$. Which formula could it have?
- [ ] $y = -2(x + 4)^2(x - 1)$
- [x] $y = -2(x - 4)^2(x + 1)$
- [ ] $y = 2(x - 4)^2(x + 1)$
- [ ] $y = -2(x - 4)(x + 1)^2$
::: solution
Touching at $4$ needs the squared factor $(x - 4)^2$; crossing at $-1$ needs the single factor $(x + 1)$; and the leading coefficient must be $-2$. Only the second formula has all three.
:::
:::

::: remark Quartics and beyond
The same reasoning sketches any factorised polynomial. A quartic (degree $4$) with positive leading coefficient goes up at **both** ends, like a parabola, since $x^4 > 0$ for $x \ne 0$; for example $y = x^2(x - 2)(x + 2)$ touches the axis at $0$ and crosses it at $\pm 2$. In general, odd degree means the two ends go in opposite directions; even degree means they go the same way.
:::

## Reciprocal graphs and asymptotes {#sec-reciprocal}

The **reciprocal** function $y = \dfrac{1}{x}$ is our first function whose domain has a gap: $x = 0$ is not allowed. Near the gap the values are enormous: $\dfrac{1}{0.01} = 100$, $\dfrac{1}{0.0001} = 10\,000$. Far from the origin they are tiny: $\dfrac{1}{1000} = 0.001$. The graph has two separate pieces, called **branches**, one in the first quadrant and one in the third, and it hugs both axes without touching them. This curve is a **rectangular hyperbola**.

::: definition Asymptote {#def-asymptote}
An **asymptote** of a graph is a straight line that the graph gets arbitrarily close to as it heads off to infinity. A **vertical asymptote** $x = k$ arises where the function's values grow without bound as $x$ approaches $k$; a **horizontal asymptote** $y = c$ arises where $f(x)$ gets as close as we like to $c$ when $x$ becomes large and positive, or large and negative.
:::

For $y = \dfrac{k}{x}$ the asymptotes are the two axes: $x = 0$ (division by zero) and $y = 0$ (dividing a fixed $k$ by a huge number gives almost nothing). Asymptotes are drawn as dashed lines on a sketch.

::: theorem Symmetry of the hyperbola y = k/x {#thm-hyperbola}
For any constant $k \ne 0$, the graph of $y = \dfrac{k}{x}$ has rotational symmetry of order $2$ about the origin, and is symmetric in the lines $y = x$ and $y = -x$. If $k > 0$ its branches lie in the first and third quadrants; if $k < 0$, in the second and fourth.
:::

::: proof
A point $(a, b)$ is on the graph exactly when $ab = k$. Then $(-a)(-b) = ab = k$, so $(-a, -b)$ is on the graph too: half-turn symmetry about the origin. Also $ba = k$, so $(b, a)$ is on the graph: symmetry in $y = x$ (swapping coordinates is reflection in $y = x$, as in [[functions-and-graphs/functions#thm-reflection]]). And $(-b)(-a) = k$, so $(-b, -a)$ is on the graph: symmetry in $y = -x$. Finally, $ab = k > 0$ needs $a$ and $b$ of the same sign (first or third quadrant), and $k < 0$ needs opposite signs (second or fourth).
:::

The symmetry in $y = x$ says that $f(x) = \dfrac{k}{x}$ is its own inverse — and indeed $f(f(x)) = \dfrac{k}{k/x} = x$.

A close relative is $y = \dfrac{k}{x^2}$. Since $x^2 > 0$, for $k > 0$ all its values are positive: both branches lie **above** the $x$-axis, in the first and second quadrants, and the graph is symmetric in the $y$-axis. It has the same asymptotes, $x = 0$ and $y = 0$, but it rises much more steeply near $x = 0$ and falls much faster far away.

::: example Where a line meets a hyperbola {#ex-hyperbola}
Sketch $y = \dfrac{4}{x}$ and $y = x + 3$ on the same axes, and find their points of intersection.
::: solution
The hyperbola $y = \dfrac{4}{x}$ has branches in the first and third quadrants, through $(1, 4)$, $(2, 2)$, $(4, 1)$ and $(-1, -4)$, $(-2, -2)$, $(-4, -1)$. The line has gradient $1$ and $y$-intercept $3$. The sketch shows one crossing on each branch.

Algebraically: $\dfrac{4}{x} = x + 3$, and multiplying by $x$ (which is not $0$),

$$
4 = x^2 + 3x \quad\Longrightarrow\quad x^2 + 3x - 4 = 0 \quad\Longrightarrow\quad (x + 4)(x - 1) = 0.
$$

So $x = 1$, $y = 4$ or $x = -4$, $y = -1$. The points are $(1, 4)$ and $(-4, -1)$, one on each branch, as the sketch predicted.
:::
:::

::: warning An asymptote is not a wall in every direction
Two misconceptions are common. First, a graph **may** cross a horizontal asymptote in the middle of the picture: the definition only describes what happens far out. For example $y = \dfrac{x}{x^2 + 1}$ has asymptote $y = 0$ yet passes through the origin. Second, a vertical asymptote is not "where the graph stops": on both sides of it the graph shoots off to $+\infty$ or $-\infty$. For $y = \dfrac{1}{x}$ the two sides go in **opposite** directions; for $y = \dfrac{1}{x^2}$ both go up. Check each side separately with a value close to the asymptote, such as $x = \pm 0.1$.
:::

## Exponential graphs {#sec-exponential}

::: definition Exponential function {#def-exponential}
For a constant $a > 0$, $a \ne 1$, the function $f(x) = a^x$, $x \in \R$, is an **exponential function** with **base** $a$. The variable is in the power.
:::

Compare $x^2$ (a power of the variable) with $2^x$ (the variable *is* the power). Exponential functions model anything that is multiplied by the same factor in each equal time step: a population that doubles every hour, money growing at a fixed percentage, a medicine whose level in the blood halves every few hours. Here are some values of $2^x$:

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|---|
| $2^x$ | $\tfrac{1}{8}$ | $\tfrac{1}{4}$ | $\tfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |

To the right the values double at each step and soon become huge; to the left they halve at each step and creep towards $0$.

::: theorem Shape of y = aˣ {#thm-exp-shape}
For $a > 0$, $a \ne 1$, the graph of $y = a^x$:

- passes through $(0, 1)$ and lies entirely above the $x$-axis;
- is increasing if $a > 1$ and decreasing if $0 < a < 1$;
- has the $x$-axis, $y = 0$, as a horizontal asymptote (on the left if $a > 1$, on the right if $a < 1$);
- is the reflection in the $y$-axis of the graph of $y = \left(\dfrac{1}{a}\right)^x$.
:::

::: proof
$a^0 = 1$ for every $a \ne 0$, which gives $(0, 1)$. A positive base raised to any power is positive, so the graph never reaches or crosses the $x$-axis.

If $a > 1$, then $a^{x + h} = a^x \cdot a^h$, and for $h > 0$ we have $a^h > 1$, so $a^{x + h} > a^x$: increasing. For large positive $n$, $a^{-n} = \dfrac{1}{a^n}$ is $1$ divided by a huge number, so it approaches $0$: the $x$-axis is an asymptote on the left. If $0 < a < 1$, the same argument with $a^h < 1$ shows the function is decreasing, with the asymptote on the right.

Finally, $\left(\dfrac{1}{a}\right)^{x} = a^{-x}$, so the point $(x, y)$ is on $y = a^x$ exactly when $(-x, y)$ is on $y = \left(\dfrac{1}{a}\right)^x$: reflection in the $y$-axis.
:::

The larger the base, the steeper the climb on the right and the faster the fall to the asymptote on the left. All the graphs $y = a^x$ cross at $(0, 1)$. One base is special — $e \approx 2.718$ — and gets its own chapter, [[exponentials-and-logarithms/e-and-ln]].

::: widget plot
f: a^x; (1/a)^x
x: -4, 4
y: -1, 10
sliders: a=2:0.2:5:0.1
labels: y=a^x; y=(1/a)^x
hlines: 0
points: 0,1
caption: $y = a^x$ and its mirror image $y = \left(\tfrac{1}{a}\right)^x$ for a base $a$ you choose. Every curve passes through $(0, 1)$ and stays above its asymptote $y = 0$. Make $a$ bigger: the curves get steeper. Bring $a$ close to $1$: both flatten towards the line $y = 1$.
:::

::: example A doubling population {#ex-doubling}
A culture of bacteria has $500$ cells at time $t = 0$ and doubles every hour, so after $t$ hours it has $N = 500 \times 2^t$ cells. (a) How many cells are there after $3$ hours? (b) How many were there $2$ hours before the start, if it had been growing the same way? (c) Sketch the graph of $N$ against $t$.
::: solution
(a) $N = 500 \times 2^3 = 500 \times 8 = 4000$.

(b) $t = -2$: $N = 500 \times 2^{-2} = 500 \times \tfrac{1}{4} = 125$.

(c) The graph is $y = 2^t$ stretched vertically by the factor $500$: it passes through $(0, 500)$, rises ever more steeply to the right (through $(1, 1000)$, $(2, 2000)$, $(3, 4000)$), and approaches the $t$-axis on the left without reaching it. In practice the model only makes sense for $t$ near the times measured.
:::
:::

::: quiz
Which statement about $y = \left(\tfrac{1}{3}\right)^x$ is **false**?
- [ ] It passes through $(0, 1)$.
- [ ] It is decreasing.
- [x] It crosses the $x$-axis at $x = 3$.
- [ ] It is the same graph as $y = 3^{-x}$.
::: solution
An exponential graph never meets the $x$-axis: $\left(\tfrac{1}{3}\right)^x > 0$ for every $x$. At $x = 3$ its value is $\tfrac{1}{27}$, small but positive. The other three statements are true, the last because $\left(\tfrac{1}{3}\right)^x = 3^{-x}$.
:::
:::

## Counting solutions with sketches {#sec-solutions}

Many equations cannot be solved exactly, but a sketch tells us how many solutions they have and roughly where. The solutions of $f(x) = g(x)$ are the $x$-coordinates of the points where the graphs of $y = f(x)$ and $y = g(x)$ meet.

::: example How many solutions? {#ex-count}
Show that the equation $\dfrac{1}{x} = x^2 - 3$ has exactly three real solutions, and find an interval of length $1$ containing each.
::: solution
Sketch $y = \dfrac{1}{x}$ and the parabola $y = x^2 - 3$, which has its lowest point at $(0, -3)$ and crosses the $x$-axis at $\pm\sqrt{3} \approx \pm 1.73$.

For $x > 0$ the hyperbola decreases from very large values towards $0$, while the parabola increases from $-3$ to very large values: they cross exactly once. For $x < 0$ the hyperbola is negative, close to $0$ far to the left and plunging to $-\infty$ as $x$ approaches $0$; the parabola is below the axis only between $-\sqrt{3}$ and $0$, where it dips to $-3$. At $x = -1$ the hyperbola ($y = -1$) is above the parabola ($y = -2$), but at $x = -\sqrt{3}$ it is below it ($-0.58 < 0$), and just left of $0$ it is below it again (it plunges past $-3$). So the curves cross once in $(-\sqrt{3}, -1)$ and once in $(-1, 0)$. That makes three solutions.

To locate them, multiply by $x$: $1 = x^3 - 3x$, so the solutions are the roots of $h(x) = x^3 - 3x - 1$. Now $h(-2) = -3$, $h(-1) = 1$, $h(0) = -1$, $h(1) = -3$ and $h(2) = 1$. The sign changes in the intervals $(-2, -1)$, $(-1, 0)$ and $(1, 2)$, and as the cubic $h$ has at most three roots, there is exactly one in each.
:::
:::

::: widget plot
f: 1/x; x^2 - 3
x: -4, 4
y: -5, 6
labels: y=1/x; y=x^2-3
caption: The three meeting points of [[#ex-count]]: one for $x > 0$ and two in the dip of the parabola for $x < 0$, near $x \approx -1.53$ and $x \approx -0.35$.
:::

::: application Asymptotes in the real world
Graphs with asymptotes describe limits that can be approached but not reached. The time needed to complete a job shared among $n$ workers behaves like $\dfrac{k}{n}$: it falls towards $0$ but never gets there. The temperature of a cup of tea left to cool approaches room temperature along an exponential curve, getting ever closer without ever quite arriving. Recognising the shape of the graph tells you which model to use.
:::

::: history
Apollonius of Perga, around $200$ BC, studied the hyperbola as a section of a cone and knew that its branches approach two straight lines; the word *asymptote* comes from the Greek for "not falling together". Drawing graphs of functions as we do now needed coordinates, which René Descartes and Pierre de Fermat introduced independently in the 1630s. The exponential function became a central object of mathematics through Leonhard Euler's *Introductio in analysin infinitorum* of $1748$.
:::

## Where this leads {#sec-next}

The next chapter, [[functions-and-graphs/transformations-of-graphs]], moves and stretches these standard shapes, so that $y = \dfrac{1}{x - 2} + 3$ or $y = 2^{x + 1} - 4$ can be sketched from $y = \dfrac{1}{x}$ and $y = 2^x$ in seconds, asymptotes included. [[functions-and-graphs/polynomials]] shows how to factorise a cubic given in expanded form so that it can be sketched as in [[#ex-cubic]]. Exponential growth and decay is developed in [[exponentials-and-logarithms/exponential-growth]], and the exact turning points of cubics come from [[differentiation/stationary-points]].

::: summary
- A cubic $ax^3 + bx^2 + cx + d$ goes from bottom left to top right if $a > 0$, and from top left to bottom right if $a < 0$.
- In factorised form the roots can be read off: a single factor means the graph crosses the axis, a squared factor means it touches.
- Always mark the intercepts with the axes; the $y$-intercept is $f(0)$.
- $y = \dfrac{k}{x}$ is a hyperbola with asymptotes $x = 0$ and $y = 0$, symmetric about the origin and in $y = \pm x$; $y = \dfrac{k}{x^2}$ has both branches on the same side of the $x$-axis.
- An asymptote is a line the graph approaches as it heads to infinity; draw it dashed.
- $y = a^x$ passes through $(0, 1)$, stays above the $x$-axis, and has $y = 0$ as an asymptote; it increases if $a > 1$ and decreases if $0 < a < 1$.
- The number of solutions of $f(x) = g(x)$ is the number of meeting points of the two graphs.
:::

## Exercises

::: exercise A y-intercept {level=1 check="12"}
Where does $y = (x - 1)(x + 3)(x - 4)$ cross the $y$-axis? Enter the $y$-coordinate.
::: solution
At $x = 0$: $y = (-1)(3)(-4) = 12$. The point is $(0, 12)$.
:::
:::

::: exercise A vertical asymptote {level=1 check="-4"}
The graph of $y = \dfrac{1}{x + 4}$ has a vertical asymptote $x = k$. Find $k$.
::: solution
The function is undefined where $x + 4 = 0$, that is $x = -4$, and near there its values grow without bound. So $k = -4$.
:::
:::

::: exercise A value of an exponential {level=1 check="1/9"}
Find the $y$-coordinate of the point on $y = 3^x$ with $x = -2$.
::: solution
$3^{-2} = \dfrac{1}{3^2} = \dfrac{1}{9}$. The point $\left(-2, \tfrac{1}{9}\right)$ is just above the asymptote $y = 0$.
:::
:::

::: exercise A negative cubic {level=2 check="-4"}
Sketch $y = -(x + 1)(x - 2)^2$, showing where it meets the axes. Enter the $y$-intercept.
::: solution
Roots: $x = -1$ (crossed) and $x = 2$ (touched). The leading coefficient is $-1$, so the graph comes from the top left and goes to the bottom right. The $y$-intercept is $-(1)(4) = -4$. The graph comes down from the top left, crosses at $(-1, 0)$, passes through $(0, -4)$ in a dip, rises to touch the axis at $(2, 0)$ — a local maximum — and falls away to the bottom right.
:::
:::

::: exercise A line and a hyperbola {level=2 check="1"}
Find the points where $y = \dfrac{2}{x}$ meets $y = x + 1$. Enter the positive $x$-coordinate.
::: solution
$\dfrac{2}{x} = x + 1$ gives $2 = x^2 + x$, so $x^2 + x - 2 = (x + 2)(x - 1) = 0$. The points are $(1, 2)$ and $(-2, -1)$. The positive $x$-coordinate is $1$.
:::
:::

::: exercise A cubic from its graph {level=2 check="2"}
A cubic graph crosses the $x$-axis at $x = -1$, $2$ and $3$ and the $y$-axis at $(0, 12)$. Its equation is $y = a(x + 1)(x - 2)(x - 3)$. Find $a$.
::: solution
At $x = 0$: $a(1)(-2)(-3) = 6a = 12$, so $a = 2$.
:::
:::

::: exercise Counting intersections {level=2 check="2"}
How many times do the graphs of $y = x^3 - 4x$ and $y = \dfrac{1}{x}$ meet? Use a sketch, then confirm with algebra.
::: solution
Sketch: $y = x^3 - 4x = x(x - 2)(x + 2)$ crosses the axis at $-2$, $0$, $2$, is negative on $(0, 2)$ and positive beyond $2$; on $(-2, 0)$ it is positive and on $x < -2$ negative. The hyperbola is positive for $x > 0$ and negative for $x < 0$. For $x > 0$ they can only meet where the cubic is positive, on $x > 2$, and there the cubic increases steeply from $0$ while $\dfrac{1}{x}$ is small: one meeting. By the half-turn symmetry of both graphs about the origin, there is one more for $x < 0$.

Algebra: $x^3 - 4x = \dfrac{1}{x}$ gives $x^4 - 4x^2 - 1 = 0$, a quadratic in $x^2$: $x^2 = \dfrac{4 \pm \sqrt{20}}{2} = 2 \pm \sqrt{5}$. Only $2 + \sqrt{5} > 0$ is possible, so $x = \pm\sqrt{2 + \sqrt{5}} \approx \pm 2.06$. The graphs meet $2$ times.
:::
:::

::: exercise Tangent lines to a hyperbola {level=3 check="2"}
For which values of $k$ does the line $y = k - x$ meet the hyperbola $y = \dfrac{1}{x}$ (a) at two points, (b) at exactly one point, (c) not at all? Enter the positive value of $k$ for which the line is a tangent.
::: hint
Substitute, clear the fraction and use the discriminant from [[quadratics/the-discriminant]].
:::
::: solution
$\dfrac{1}{x} = k - x$ gives $1 = kx - x^2$, so $x^2 - kx + 1 = 0$ (note $x = 0$ is never a solution of this). Its discriminant is $k^2 - 4$.

(a) Two points when $k^2 > 4$: $k > 2$ or $k < -2$.

(b) Exactly one point when $k = \pm 2$. For $k = 2$ the root is $x = 1$, the point $(1, 1)$; for $k = -2$ it is $(-1, -1)$. These lines are tangents, perpendicular to the line of symmetry $y = x$.

(c) No points when $-2 < k < 2$.

The positive value is $k = 2$.
:::
:::

::: exercise Every cubic has a root {level=3}
Explain why the graph of every cubic function crosses the $x$-axis at least once. Is the same true for every quartic?
::: hint
Use [[#thm-ends]]. A cubic graph is an unbroken curve.
:::
::: solution
Take a cubic $f$ with $a > 0$. By [[#thm-ends]], $f(x)$ is negative for large negative $x$ and positive for large positive $x$. The graph of a polynomial is an unbroken curve, so to get from below the axis to above it, it must cross the axis somewhere. If $a < 0$, the ends are the other way round, and the same argument applies. So every cubic equation has at least one real root.

For a quartic the two ends go the same way, so the argument fails, and indeed it can fail: $y = x^4 + 1$ is always at least $1$ and never meets the axis.
:::
:::

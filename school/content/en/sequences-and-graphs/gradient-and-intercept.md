A ramp for wheelchairs should not be too steep: a common rule is that it may rise at most $1$ metre for every $12$ metres it runs along the ground. A road sign may warn of a hill with a gradient of $10\%$ — a rise of $10$ metres for every $100$ metres across. Both describe steepness by the same number: how far up for each step across. In mathematics this number is the **gradient**, and it is the key to every straight line.

In [[sequences-and-graphs/coordinates-and-lines]] you plotted lines such as $y = 2x + 1$ and $y = 3 - x$, and saw that $y = mx + c$ always gives a straight line. This lesson explains what the two numbers $m$ and $c$ tell you, and turns the question round: given a line, find its equation.

## Gradient {#sec-gradient}

::: definition Gradient {#def-gradient}
The **gradient** of a straight line is

$$
\text{gradient} = \frac{\text{change in } y}{\text{change in } x} = \frac{\text{rise}}{\text{run}},
$$

measured between any two points of the line, moving from left to right. For the points $(x_1, y_1)$ and $(x_2, y_2)$ this is

$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$ {#eq-gradient}
:::

A line that goes up from left to right has a **positive** gradient; one that goes down has a **negative** gradient (the "rise" is negative). A horizontal line has gradient $0$: no rise at all. A vertical line has no gradient: the run is $0$, and we cannot divide by $0$.

The bigger the gradient (ignoring its sign), the steeper the line. A gradient of $3$ means $3$ up for every $1$ across; a gradient of $\frac{1}{2}$ means $1$ up for every $2$ across; a gradient of $-2$ means $2$ **down** for every $1$ across.

::: remark Read the scales
On squared paper with the same scale on both axes, a gradient of $1$ looks like a $45°$ slope. If the two axes have different scales, as they often do in graphs of real data, the same line can look much steeper or flatter than it really is. Always work the gradient out from the numbers on the axes, never from how steep the line looks.
:::

Does it matter which two points of the line we use? No — and that is what makes the gradient a property of the line itself.

::: theorem The gradient is the same everywhere on a line {#thm-same-gradient}
For a straight line that is not vertical, the gradient [[#eq-gradient]] has the same value whichever two points of the line are used, and whichever of the two is called the first.
:::

::: proof
Take two points $A$ and $B$ on the line and draw the right-angled triangle with $AB$ as its slanting side, one side horizontal and one vertical. Do the same for two other points $C$ and $D$. Both slanting sides lie along the same line, so they make the same angle with the horizontal; the horizontal sides are parallel, and so are the vertical sides. So the two triangles have the same angles: they are **similar**, and the ratio $\frac{\text{vertical side}}{\text{horizontal side}}$ is the same in both. That ratio is the size of the rise divided by the run, and the sign (up or down) is the same for both because they lie on the same line.

Swapping the two points changes the sign of both $y_2 - y_1$ and $x_2 - x_1$, and the two minus signs cancel in the fraction.
:::

::: example Gradient from two points {#ex-two-points}
Find the gradient of the line through (a) $(1, 2)$ and $(4, 11)$, (b) $(-2, 5)$ and $(3, -5)$, (c) $(-1, 4)$ and $(6, 4)$.
::: solution
(a) $m = \dfrac{11 - 2}{4 - 1} = \dfrac{9}{3} = 3$.

(b) $m = \dfrac{-5 - 5}{3 - (-2)} = \dfrac{-10}{5} = -2$. The line goes down $2$ for every $1$ across.

(c) $m = \dfrac{4 - 4}{6 - (-1)} = \dfrac{0}{7} = 0$. Both points have $y = 4$: this is the horizontal line $y = 4$.
:::
:::

::: warning Keep the order, and keep it rise over run
Two common slips. First, subtracting in different orders on the top and bottom: $\frac{11 - 2}{1 - 4} = -3$ is wrong for (a) above. Whichever point you take first on top, take first on the bottom too. Second, writing run over rise: $\frac{3}{9}$ instead of $\frac{9}{3}$. The change in $y$ always goes on top — "how far up for each one across".
:::

::: quiz
What is the gradient of the line through $(2, 7)$ and $(6, 5)$?
- [ ] $2$
- [ ] $-2$
- [x] $-\tfrac{1}{2}$
- [ ] $\tfrac{1}{2}$
::: solution
$m = \frac{5 - 7}{6 - 2} = \frac{-2}{4} = -\frac{1}{2}$. The line goes down $1$ for every $2$ across.
:::
:::

## The equation y = mx + c {#sec-ymxc}

::: definition Intercept {#def-intercept}
The **$y$-intercept** of a line is the $y$-coordinate of the point where it crosses the $y$-axis (where $x = 0$). Often it is just called the **intercept**.
:::

::: theorem Gradient and intercept {#thm-ymxc}
The line $y = mx + c$ has gradient $m$ and $y$-intercept $c$: it crosses the $y$-axis at $(0, c)$.
:::

::: proof
Putting $x = 0$ gives $y = m \times 0 + c = c$, so the line crosses the $y$-axis at $(0, c)$.

For the gradient, take two points of the line with $x$-coordinates $p$ and $q$ (where $p \neq q$). Their $y$-coordinates are $mp + c$ and $mq + c$, so by [[#eq-gradient]]

$$
\text{gradient} = \frac{(mq + c) - (mp + c)}{q - p} = \frac{mq - mp}{q - p} = \frac{m(q - p)}{q - p} = m.
$$
:::

So you can read the gradient and intercept straight from the equation — **provided** the equation is written with $y$ on its own on the left. If it is not, rearrange it first, as in [[expressions-and-equations/formulae]].

::: widget plot
f: m*x + c
sliders: m=2:-4:4:0.25; c=1:-6:6:0.5
x: -6, 6
y: -8, 8
equal: true
caption: The line $y = mx + c$. Move $m$: the line turns about the point $(0, c)$, getting steeper as $m$ grows, lying flat at $m = 0$ and going downhill when $m$ is negative. Move $c$: the line slides up and down without turning. Can you make the line through $(0, -3)$ that goes up $1$ for every $2$ across?
:::

::: example Reading gradient and intercept {#ex-read}
Find the gradient and $y$-intercept of each line.

(a) $y = 4x - 3$ (b) $y = 5 - 2x$ (c) $2y = x + 6$ (d) $3x + 4y = 12$
::: solution
(a) Gradient $4$, intercept $-3$.

(b) Rewrite as $y = -2x + 5$: gradient $-2$, intercept $5$.

(c) Divide both sides by $2$: $y = \frac{1}{2}x + 3$. Gradient $\frac{1}{2}$, intercept $3$.

(d) Subtract $3x$ from both sides: $4y = 12 - 3x$. Divide by $4$: $y = 3 - \frac{3}{4}x$. Gradient $-\frac{3}{4}$, intercept $3$.
:::
:::

::: warning Get y on its own first
In $y = 5 - 2x$ the gradient is $-2$, not $5$: the gradient is the number multiplying $x$, wherever it is written. And in $2y = x + 6$ the gradient is not $1$: you must divide through by $2$ first. Before reading off $m$ and $c$, always rewrite the equation as "$y = \ldots$".
:::

::: quiz
What are the gradient and intercept of the line $6x + 2y = 10$?
- [ ] gradient $6$, intercept $10$
- [ ] gradient $3$, intercept $5$
- [x] gradient $-3$, intercept $5$
- [ ] gradient $-6$, intercept $10$
::: solution
Subtract $6x$: $2y = 10 - 6x$. Divide by $2$: $y = 5 - 3x$. So the gradient is $-3$ and the intercept is $5$.
:::
:::

### Drawing a line from m and c

Knowing $m$ and $c$, you can draw a line without a table of values. Mark the intercept $(0, c)$ on the $y$-axis. Then use the gradient as a set of directions: write it as a fraction $\frac{\text{rise}}{\text{run}}$, and from the point you have, go "run" across to the right and "rise" up (or down, if the rise is negative). Repeat to get a third point, and join them with a ruler.

::: example Drawing with a fractional gradient {#ex-draw}
Draw the line $y = \frac{2}{3}x - 1$ without a table of values.
::: solution
The intercept is $-1$, so start at $(0, -1)$. The gradient $\frac{2}{3}$ means $2$ up for every $3$ across. From $(0, -1)$ go $3$ right and $2$ up to $(3, 1)$; again to $(6, 3)$. Going the other way, $3$ left and $2$ down, gives $(-3, -3)$.

Check one point in the equation: at $x = 6$, $y = \frac{2}{3} \times 6 - 1 = 4 - 1 = 3$. ✓ Choosing a run equal to the denominator of the gradient keeps all the points on whole-number grid crossings.
:::
:::

::: remark Sequences again
The linear sequence with $n$th term $dn + b$ (see [[sequences-and-graphs/sequences]]) is the line $y = dx + b$ looked at only at $x = 1, 2, 3, \ldots$. The common difference $d$ is the gradient — the rise for each step of $1$ across — and the "zeroth term" $b$ is the intercept, the value at $x = 0$.
:::

## Finding the equation of a line {#sec-finding}

To find the equation of a non-vertical line you need two facts about it: either its gradient and one point, or two points (from which you can work out the gradient).

::: example From the gradient and a point {#ex-grad-point}
Find the equation of the line with gradient $3$ that passes through $(2, 7)$.
::: solution
The equation is $y = 3x + c$ for some $c$. The point $(2, 7)$ is on the line, so its coordinates fit: $7 = 3 \times 2 + c$, so $c = 1$.

The line is $y = 3x + 1$. Check: $3 \times 2 + 1 = 7$. ✓
:::
:::

::: example From two points {#ex-from-two}
Find the equation of the line through $(1, 5)$ and $(4, -1)$.
::: solution
Gradient: $m = \dfrac{-1 - 5}{4 - 1} = \dfrac{-6}{3} = -2$. So $y = -2x + c$.

Substitute $(1, 5)$: $5 = -2 + c$, so $c = 7$. The line is $y = 7 - 2x$.

Check with the other point: $7 - 2 \times 4 = -1$. ✓
:::
:::

There is also a formula that skips the step of finding $c$.

::: theorem Point–gradient form {#thm-point-gradient}
The line with gradient $m$ through the point $(x_1, y_1)$ has equation

$$
y - y_1 = m(x - x_1).
$$ {#eq-point-gradient}
:::

::: proof
Expanding gives $y = mx + (y_1 - mx_1)$, which is of the form $y = mx + c$ with $c = y_1 - mx_1$; so by [[#thm-ymxc]] it is a straight line with gradient $m$. Substituting $x = x_1$ gives $y - y_1 = 0$, so $y = y_1$: the line passes through $(x_1, y_1)$. There is only one line with a given gradient through a given point, so this is it.
:::

For [[#ex-grad-point]]: $y - 7 = 3(x - 2)$, so $y = 3x - 6 + 7 = 3x + 1$, the same answer.

::: example From a graph {#ex-from-graph}
A line crosses the $y$-axis at $(0, -2)$ and passes through $(3, 4)$. Find its equation, and find where it crosses the $x$-axis.
::: solution
The intercept is $c = -2$. The gradient is $\dfrac{4 - (-2)}{3 - 0} = \dfrac{6}{3} = 2$. So the line is $y = 2x - 2$.

It crosses the $x$-axis where $y = 0$: $2x - 2 = 0$, so $x = 1$. The crossing point is $(1, 0)$.
:::
:::

::: widget plot
f: m*(x - 1) + 5
sliders: m=1:-4:4:0.5
x: -3, 7
y: -6, 12
points: 1,5; 4,-1
equal: true
caption: Every line $y - 5 = m(x - 1)$ passes through $(1, 5)$, whatever $m$ is: change $m$ and the line swings around that point. Find the value of $m$ that makes the line pass through $(4, -1)$ too. Does it agree with [[#ex-from-two]]?
:::

::: application Gradients in the real world
Gradients are everywhere that one quantity changes steadily with another. A road that rises $8$ m over $100$ m of horizontal distance has gradient $0.08$, shown on signs as $8\%$. A roof pitch, the slope of a ski run and the rate at which a taxi fare rises with distance are all gradients. In [[sequences-and-graphs/real-life-graphs]] you will meet gradients that are speeds and rates of exchange.
:::

::: history Picturing change
Drawing a changing quantity as a picture is older than coordinates. In the $14$th century the French scholar Nicole Oresme represented a quantity that changes — such as the speed of a moving body over time — by a figure whose height at each point showed the value there. A speed that increases steadily gave a figure with a straight sloping top: a gradient, in our language. Why the letter $m$ is used for the gradient is not known: explanations you may read for it have no firm evidence behind them, and books in some other countries use $k$ or $a$ instead.
:::

## Where this leads {#sec-leads}

Gradients decide when two lines are parallel and when they are perpendicular: see [[sequences-and-graphs/parallel-and-perpendicular]]. Read as a rate of change, the gradient becomes speed on a distance–time graph in [[sequences-and-graphs/real-life-graphs]]. And curves have gradients too — they change from point to point — which is the starting idea of calculus in [[differentiation/gradient-of-a-curve]].

::: summary
- The gradient of a line is $\frac{\text{rise}}{\text{run}} = \frac{y_2 - y_1}{x_2 - x_1}$; it is the same for any two points on the line.
- Positive gradient: uphill; negative: downhill; zero: horizontal. A vertical line has no gradient.
- In $y = mx + c$, $m$ is the gradient and $c$ is the $y$-intercept. Rearrange to "$y = \ldots$" before reading them off.
- Gradient and a point: substitute the point into $y = mx + c$ to find $c$, or use $y - y_1 = m(x - x_1)$.
- Two points: find the gradient first, then use one point to find $c$, and check with the other.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-gradient level=1 check="2"}
Find the gradient of the line through $(2, 3)$ and $(6, 11)$.
::: solution
$m = \dfrac{11 - 3}{6 - 2} = \dfrac{8}{4} = 2$.
:::
:::

::: exercise {#exr-read level=1 check="-3"}
Write down the gradient and the $y$-intercept of the line $y = 7 - 3x$.
::: solution
Written as $y = -3x + 7$: the gradient is $-3$ and the $y$-intercept is $7$.
:::
:::

::: exercise {#exr-write level=1 check="7"}
Write down the equation of the line with gradient $4$ and $y$-intercept $-5$. What is $y$ on this line when $x = 3$?
::: solution
$y = 4x - 5$. When $x = 3$, $y = 12 - 5 = 7$.
:::
:::

::: exercise {#exr-rearrange level=2 check="-2/5"}
Find the gradient of the line $2x + 5y = 20$, and its $y$-intercept.
::: solution
Subtract $2x$: $5y = 20 - 2x$. Divide by $5$: $y = 4 - \frac{2}{5}x$. The gradient is $-\frac{2}{5}$ and the intercept is $4$.
:::
:::

::: exercise {#exr-two-points level=2 check="6"}
Find the equation of the line through $(-1, 4)$ and $(3, 12)$. Where does it cross the $y$-axis?
::: solution
Gradient: $\dfrac{12 - 4}{3 - (-1)} = \dfrac{8}{4} = 2$. Then $4 = 2 \times (-1) + c$, so $c = 6$. The line is $y = 2x + 6$, and it crosses the $y$-axis at $(0, 6)$. Check with $(3, 12)$: $6 + 6 = 12$. ✓
:::
:::

::: exercise {#exr-x-intercept level=2 check="5/3"}
A line has gradient $-3$ and passes through $(2, -1)$. Find its equation and the $x$-coordinate of the point where it crosses the $x$-axis.
::: solution
$-1 = -3 \times 2 + c$ gives $c = 5$, so the line is $y = 5 - 3x$. It crosses the $x$-axis where $5 - 3x = 0$, that is, $x = \frac{5}{3}$.
:::
:::

::: exercise {#exr-collinear level=2}
Show that the points $A(0, 1)$, $B(2, 7)$ and $C(5, 16)$ lie on one straight line, and find its equation.
::: solution
Gradient of $AB$: $\frac{7 - 1}{2 - 0} = 3$. Gradient of $BC$: $\frac{16 - 7}{5 - 2} = \frac{9}{3} = 3$. The two segments have the same gradient and share the point $B$, so they lie along the same line. The line has gradient $3$ and passes through $(0, 1)$, so it is $y = 3x + 1$. Check $C$: $15 + 1 = 16$. ✓
:::
:::

::: exercise {#exr-ramp level=2 check="6"}
A wheelchair ramp must have a gradient of at most $\frac{1}{12}$. A ramp has to rise $0.5$ m to reach a doorway. What is the shortest horizontal distance, in metres, it can cover?
::: solution
Gradient $= \frac{\text{rise}}{\text{run}}$, so $\frac{0.5}{\text{run}} \le \frac{1}{12}$, which means $\text{run} \ge 0.5 \times 12 = 6$. The ramp must cover at least $6$ m horizontally.
:::
:::

::: exercise {#exr-find-k level=3 check="6"}
The line through $(1, k)$ and $(4, 2k + 3)$ has gradient $3$. Find $k$.
::: hint
Write the gradient as a fraction in $k$ and set it equal to $3$.
:::
::: solution
Gradient: $\dfrac{(2k + 3) - k}{4 - 1} = \dfrac{k + 3}{3}$. Setting this equal to $3$: $k + 3 = 9$, so $k = 6$. The points are $(1, 6)$ and $(4, 15)$, and indeed $\frac{15 - 6}{3} = 3$. ✓
:::
:::

::: exercise {#exr-intercept-form level=3}
Let $a$ and $b$ be non-zero numbers. Prove that the line through $(a, 0)$ and $(0, b)$ has equation $\dfrac{x}{a} + \dfrac{y}{b} = 1$. Use this to write down the equation of the line through $(4, 0)$ and $(0, 3)$, and check it against [[#ex-read]] (d).
::: hint
Find the gradient and the intercept, write $y = mx + c$, then divide both sides by $b$.
:::
::: solution
The gradient is $\dfrac{b - 0}{0 - a} = -\dfrac{b}{a}$ and the $y$-intercept is $b$, so the line is $y = -\dfrac{b}{a}x + b$. Dividing every term by $b$ gives $\dfrac{y}{b} = -\dfrac{x}{a} + 1$, and adding $\dfrac{x}{a}$ to both sides gives $\dfrac{x}{a} + \dfrac{y}{b} = 1$.

With $a = 4$ and $b = 3$: $\dfrac{x}{4} + \dfrac{y}{3} = 1$. Multiplying by $12$ gives $3x + 4y = 12$ — exactly the line in [[#ex-read]] (d), which has intercept $3$ and crosses the $x$-axis at $x = 4$. ✓
:::
:::

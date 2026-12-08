Here are two parabolas: $y = x^2$ and $y = x^2 - 6x + 11$. They look like different curves, but completing the square shows that the second is $y = (x - 3)^2 + 2$, and its graph is exactly the first one moved $3$ units right and $2$ units up. Nothing else has changed: same width, same shape, a different place.

This chapter turns that observation into a toolkit. Small changes to a formula — adding a number, multiplying by a number, putting a minus sign in — move, stretch or reflect the graph in predictable ways. Once you know the six basic **transformations**, every graph in the catalogue of [[functions-and-graphs/graph-shapes]] becomes a whole family: from $y = \dfrac{1}{x}$ you can sketch $y = \dfrac{1}{x - 2} + 3$, asymptotes included, in seconds. Throughout, $f$ is any function and $a$ is a constant.

## Translations {#sec-translations}

A **translation** slides a graph without turning or stretching it. We describe it by a column vector $\begin{pmatrix} p \\ q \end{pmatrix}$: move $p$ units in the $x$-direction and $q$ units in the $y$-direction.

::: theorem Translations of a graph {#thm-translate}
1. The graph of $y = f(x) + a$ is the graph of $y = f(x)$ translated by $\begin{pmatrix} 0 \\ a \end{pmatrix}$: up by $a$ (down if $a < 0$).
2. The graph of $y = f(x + a)$ is the graph of $y = f(x)$ translated by $\begin{pmatrix} -a \\ 0 \end{pmatrix}$: **left** by $a$ (right if $a < 0$).
:::

::: proof
Suppose $(p, q)$ is on $y = f(x)$, so $q = f(p)$.

1. Then $f(p) + a = q + a$, so $(p, q + a)$ is on $y = f(x) + a$. Every point moves up by $a$; and every point of the new graph arises this way.

2. Put $x = p - a$ into $f(x + a)$: we get $f(p - a + a) = f(p) = q$, so $(p - a, q)$ is on $y = f(x + a)$. Every point moves $a$ units to the left.
:::

The second rule surprises everyone at first: $+a$ inside the bracket moves the graph the **negative** way. The proof explains why. The new function needs an input $a$ smaller than before to produce the same output, so each feature of the graph now happens $a$ units earlier — to the left. A useful check: $y = (x - 3)^2$ has its lowest point where the bracket is $0$, at $x = 3$, which is to the right.

A rule of thumb follows from the two parts. Changes **outside** $f$ act on $y$ and do what they say. Changes **inside** the bracket act on $x$ and do the opposite of what they seem to say.

::: example Asymptotes after a translation {#ex-hyperbola}
Sketch $y = \dfrac{1}{x - 2} + 3$, giving its asymptotes and the points where it meets the axes.
::: solution
With $f(x) = \dfrac{1}{x}$, the curve is $y = f(x - 2) + 3$: the hyperbola $y = \dfrac{1}{x}$ translated by $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$. Its asymptotes move with it: $x = 0$ becomes $x = 2$, and $y = 0$ becomes $y = 3$.

$y$-intercept: $x = 0$ gives $y = -\tfrac{1}{2} + 3 = \tfrac{5}{2}$.

$x$-intercept: $\dfrac{1}{x - 2} + 3 = 0$ gives $\dfrac{1}{x - 2} = -3$, so $x - 2 = -\tfrac{1}{3}$ and $x = \tfrac{5}{3}$.

The sketch: dashed asymptotes $x = 2$ and $y = 3$; one branch top right of their crossing point $(2, 3)$, the other bottom left of it, through $\left(0, \tfrac{5}{2}\right)$ and $\left(\tfrac{5}{3}, 0\right)$.
:::
:::

::: widget plot
f: 1/(x - h) + k; 1/x
x: -6, 6
y: -6, 6
sliders: h=2:-3:3:0.5; k=3:-3:3:0.5
labels: y=\frac{1}{x-h}+k; y=\frac{1}{x}
caption: The hyperbola of [[#ex-hyperbola]] and the original $y = \frac{1}{x}$. Drag $h$ and watch the curve move **right** as $h$ increases, although the formula has $x - h$. The centre of the curve, where the asymptotes cross, is always $(h, k)$.
:::

::: example An exponential, moved {#ex-exp}
Sketch $y = 2^{x + 1} - 4$, marking the asymptote and intercepts.
::: solution
This is $y = 2^x$ translated by $\begin{pmatrix} -1 \\ -4 \end{pmatrix}$. The asymptote $y = 0$ moves down to $y = -4$; the special point $(0, 1)$ moves to $(-1, -3)$.

$y$-intercept: $2^1 - 4 = -2$, so $(0, -2)$.

$x$-intercept: $2^{x + 1} = 4 = 2^2$, so $x + 1 = 2$ and $x = 1$, giving $(1, 0)$.

The curve rises from just above the dashed line $y = -4$ on the far left, through $(-1, -3)$, $(0, -2)$ and $(1, 0)$, and climbs steeply on the right.
:::
:::

::: quiz
The graph of $y = f(x)$ has a minimum point at $(1, -2)$. Where is the minimum point of $y = f(x - 4)$?
- [ ] $(-3, -2)$
- [x] $(5, -2)$
- [ ] $(1, -6)$
- [ ] $(1, 2)$
::: solution
$f(x - 4)$ is $f(x + a)$ with $a = -4$, a translation of $4$ units to the **right**. The minimum moves from $(1, -2)$ to $(5, -2)$. Check: at $x = 5$ the input to $f$ is $5 - 4 = 1$, where $f$ has its minimum.
:::
:::

::: intuition Why inside changes go backwards
Think of $f$ as a fixed machine and of the graph as a record of what it does. In $y = f(x + 3)$ we have not changed the machine; we have changed what we feed it. At $x = 0$ it already receives the input $3$, so whatever $f$ did at $3$ now shows up at $0$ — three units earlier, that is, further left. In $y = f(2x)$ the machine is fed twice as fast: what $f$ did at $6$ now shows up at $3$. Changes outside the bracket are different: they take the machine's output and alter it directly, so they do exactly what they say.
:::

## Stretches {#sec-stretches}

::: theorem Stretches of a graph {#thm-stretch}
Let $a > 0$.

1. The graph of $y = af(x)$ is the graph of $y = f(x)$ stretched **vertically** by the scale factor $a$: each point $(p, q)$ goes to $(p, aq)$.
2. The graph of $y = f(ax)$ is the graph of $y = f(x)$ stretched **horizontally** by the scale factor $\dfrac{1}{a}$: each point $(p, q)$ goes to $\left(\dfrac{p}{a}, q\right)$.
:::

::: proof
Let $(p, q)$ be on $y = f(x)$, so $q = f(p)$.

1. At $x = p$, $af(p) = aq$, so $(p, aq)$ is on $y = af(x)$. Distances from the $x$-axis are multiplied by $a$; points on the $x$-axis stay where they are.

2. At $x = \dfrac{p}{a}$, $f\!\left(a \cdot \dfrac{p}{a}\right) = f(p) = q$, so $\left(\dfrac{p}{a}, q\right)$ is on $y = f(ax)$. Distances from the $y$-axis are multiplied by $\dfrac{1}{a}$; points on the $y$-axis stay where they are.
:::

Again the inside change does the opposite of what it seems: $f(2x)$ **squashes** the graph towards the $y$-axis by the factor $\tfrac{1}{2}$, because the new function reaches each value at half the input. A "stretch by scale factor $\tfrac{1}{2}$" is the standard exam phrase for this squash. Notice also what stays fixed: a vertical stretch keeps the $x$-intercepts (the roots of $af(x) = 0$ are those of $f(x) = 0$) and moves the $y$-intercept; a horizontal stretch keeps the $y$-intercept and moves the $x$-intercepts.

::: warning Which way, and by how much?
Three slips cost the most marks.

- $y = f(x + 3)$ moves the graph **left**, not right.
- $y = f(3x)$ is a horizontal stretch with scale factor $\tfrac{1}{3}$, not $3$.
- $y = 3f(x)$ and $y = f(x) + 3$ are different: the first triples every $y$-value, the second adds $3$ to it. Under $3f(x)$ a point on the $x$-axis stays put; under $f(x) + 3$ it moves up.

When in doubt, test one point: take a point $(p, q)$ you know on $y = f(x)$ and ask which $x$ makes the inside of the new bracket equal to $p$.
:::

::: example Two stretches of a parabola {#ex-stretch}
Let $f(x) = x^2 - 4$. Sketch $y = f(x)$, $y = 3f(x)$ and $y = f(2x)$ on the same axes, giving the intercepts of each.
::: solution
$y = f(x) = (x - 2)(x + 2)$ is a U-shaped parabola with roots $\pm 2$ and $y$-intercept $-4$; its vertex is $(0, -4)$.

$y = 3f(x) = 3x^2 - 12$: a vertical stretch, factor $3$. The roots stay at $\pm 2$ (three times zero is zero), and the $y$-intercept moves to $3 \times (-4) = -12$. The curve is narrower and deeper.

$y = f(2x) = (2x)^2 - 4 = 4x^2 - 4$: a horizontal stretch, factor $\tfrac{1}{2}$. The $y$-intercept stays at $-4$, and the roots move to $\pm 1$, halfway towards the $y$-axis. Check: $4 \times 1^2 - 4 = 0$. ✓
:::
:::

::: remark One graph, two descriptions
Sometimes different transformations produce the same graph. For $y = x^2$, the horizontal stretch $y = (2x)^2$ and the vertical stretch $y = 4x^2$ are the same curve, because $(2x)^2 = 4x^2$. For $y = \dfrac{1}{x}$, the squash $y = \dfrac{1}{2x}$ equals $y = \tfrac{1}{2} \cdot \dfrac{1}{x}$, a vertical stretch by $\tfrac{1}{2}$. Both descriptions are correct; an exam question that asks for "a single transformation" will accept either, as long as it really maps one graph onto the other.
:::

## Reflections {#sec-reflections}

Allowing the factor $-1$ gives reflections.

::: theorem Reflections of a graph {#thm-reflect}
1. The graph of $y = -f(x)$ is the reflection of the graph of $y = f(x)$ in the $x$-axis.
2. The graph of $y = f(-x)$ is the reflection of the graph of $y = f(x)$ in the $y$-axis.
:::

::: proof
If $q = f(p)$, then $-f(p) = -q$, so $(p, -q)$ is on $y = -f(x)$: each point is replaced by its mirror image in the $x$-axis. And at $x = -p$, $f(-(-p)) = f(p) = q$, so $(-p, q)$ is on $y = f(-x)$: each point is replaced by its mirror image in the $y$-axis.
:::

We met the second rule already: $y = 2^{-x}$ is the reflection of $y = 2^x$ in the $y$-axis ([[functions-and-graphs/graph-shapes#thm-exp-shape]]). Some graphs are unchanged by one of these reflections, and they have a name.

::: definition Even and odd functions {#def-even-odd}
A function $f$ is **even** if $f(-x) = f(x)$ for every $x$ in its domain: its graph is symmetric in the $y$-axis. It is **odd** if $f(-x) = -f(x)$ for every $x$: its graph has rotational symmetry of order $2$ about the origin (reflecting in the $y$-axis and then in the $x$-axis gives the same graph back).
:::

The names come from powers: $x^2$, $x^4$ and $x^6$ are even, $x$, $x^3$ and $x^5$ are odd. But most functions are neither.

::: example Even, odd or neither? {#ex-even-odd}
Decide whether each function is even, odd or neither: (a) $f(x) = x^4 - 3x^2$; (b) $g(x) = x^3 + 5x$; (c) $h(x) = x^2 + x$.
::: solution
(a) $f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2 = f(x)$: even.

(b) $g(-x) = (-x)^3 + 5(-x) = -x^3 - 5x = -(x^3 + 5x) = -g(x)$: odd.

(c) $h(-x) = x^2 - x$. This is neither $h(x) = x^2 + x$ nor $-h(x) = -x^2 - x$ (try $x = 1$: $h(1) = 2$, $h(-1) = 0$). So $h$ is neither. Its graph, a parabola with line of symmetry $x = -\tfrac{1}{2}$, is symmetric, but not in the $y$-axis.
:::
:::

::: quiz
Which transformation maps the graph of $y = f(x)$ onto the graph of $y = f(-x)$?
- [ ] Reflection in the $x$-axis
- [x] Reflection in the $y$-axis
- [ ] Reflection in the line $y = x$
- [ ] Rotation by $180°$ about the origin
::: solution
The minus sign is inside the bracket, so it acts on $x$: each point $(p, q)$ goes to $(-p, q)$, its mirror image in the $y$-axis. Reflection in $y = x$ is what the **inverse** function does ([[functions-and-graphs/functions#thm-reflection]]).
:::
:::

## Combining transformations {#sec-combining}

A formula such as $y = 2f(x - 1) + 3$ combines several transformations. The safest way to handle it is to follow what happens to a single point. For each point $(p, q)$ on $y = f(x)$:

- the inside of the bracket must equal $p$: $x - 1 = p$, so $x = p + 1$;
- the outside then gives $y = 2q + 3$.

So $(p, q)$ goes to $(p + 1, 2q + 3)$. In words: translate right by $1$; stretch vertically by factor $2$; then translate up by $3$.

**Order matters for the transformations on the same axis.** On the $y$-side, $2f(x) + 3$ means "stretch, then add $3$", while $2\big(f(x) + 3\big) = 2f(x) + 6$ means "add $3$, then stretch". The point method avoids the trap, because it follows the formula exactly. Transformations of $x$ and of $y$ do not interfere with each other, so they can be done in either order.

::: example Following a point {#ex-point}
The point $(2, 5)$ lies on $y = f(x)$. Give the corresponding point on each graph: (a) $y = f(x) + 4$; (b) $y = f(x + 3)$; (c) $y = 3f(x)$; (d) $y = f(2x)$; (e) $y = -f(x)$; (f) $y = f(-x)$; (g) $y = 2f(x - 1) + 3$.
::: solution
(a) $(2, 9)$. (b) Inside $= 2$ when $x = -1$: $(-1, 5)$. (c) $(2, 15)$. (d) $2x = 2$ when $x = 1$: $(1, 5)$. (e) $(2, -5)$. (f) $-x = 2$ when $x = -2$: $(-2, 5)$.

(g) $x - 1 = 2$ gives $x = 3$, and $y = 2 \times 5 + 3 = 13$: the point $(3, 13)$.
:::
:::

::: example A stretch inside a bracket {#ex-inside}
The point $(6, 1)$ lies on $y = f(x)$. Describe two sequences of transformations that map $y = f(x)$ onto $y = f(2x + 4)$, and find the image of $(6, 1)$.
::: solution
Point method first: the inside must equal $6$, so $2x + 4 = 6$ and $x = 1$. The image is $(1, 1)$.

Route 1: translate left by $4$ to get $y = f(x + 4)$, then replace $x$ by $2x$ — a horizontal stretch, factor $\tfrac{1}{2}$ — to get $y = f(2x + 4)$. Check: $(6, 1) \to (2, 1) \to (1, 1)$. ✓

Route 2: write $f(2x + 4) = f\big(2(x + 2)\big)$. Stretch horizontally by $\tfrac{1}{2}$ to get $y = f(2x)$, then replace $x$ by $x + 2$ — a translation left by $2$. Check: $(6, 1) \to (3, 1) \to (1, 1)$. ✓

The translation is $4$ in one order and $2$ in the other: the order of two transformations of $x$ matters, and the size of each step depends on it.
:::
:::

::: widget plot
f: a*((b*(x - h))^3 - 3*b*(x - h)) + k; x^3 - 3x
x: -5, 5
y: -8, 8
sliders: a=1:-2:2:0.25; b=1:0.25:3:0.25; h=0:-3:3:0.5; k=0:-4:4:0.5
labels: y=af(b(x-h))+k; y=f(x)=x^3-3x
caption: All six transformations at once, applied to the cubic $f(x) = x^3 - 3x$ (whose turning points are $(-1, 2)$ and $(1, -2)$). Move one slider at a time: $k$ moves the graph up, $h$ moves it right, $a$ stretches it vertically (negative $a$ reflects in the $x$-axis), and $b$ squashes it towards the line $x = h$.
:::

::: example Describing a transformation {#ex-describe}
(a) Describe how the graph of $y = x^2 - 6x + 11$ is obtained from $y = x^2$. (b) Describe how the graph of $y = 3 - 2^x$ is obtained from $y = 2^x$, and give its asymptote and intercepts.
::: solution
(a) $x^2 - 6x + 11 = (x - 3)^2 + 2$: a translation by $\begin{pmatrix} 3 \\ 2 \end{pmatrix}$. The vertex moves from $(0, 0)$ to $(3, 2)$.

(b) $y = -2^x + 3$: reflect in the $x$-axis (giving $y = -2^x$), then translate up by $3$. The asymptote $y = 0$ becomes $y = 3$, approached on the left from below. The $y$-intercept is $3 - 1 = 2$. The $x$-intercept is where $2^x = 3$, at $x = \log_2 3 \approx 1.58$ (logarithms are the subject of [[exponentials-and-logarithms/logarithms]]). The curve falls ever more steeply to the right.
:::
:::

::: application Shifting and scaling data
Transformations are everywhere outside mathematics. Converting a temperature graph from Celsius to Fahrenheit is a vertical stretch by $1.8$ followed by a translation up by $32$. Delaying a recorded signal by $2$ seconds replaces $s(t)$ by $s(t - 2)$ — a translation to the right — and playing it at double speed replaces it by $s(2t)$, a horizontal squash. Engineers move the same few standard curves about with exactly these rules.
:::

::: history
Seeing a family of curves as one curve moved about goes back to the beginning of coordinate geometry. In *La Géométrie* ($1637$) René Descartes already chose axes to make an equation as simple as possible, which is the same as translating the curve to a convenient position. Changing coordinates by translations and stretches became a standard tool in the eighteenth century, when Leonhard Euler classified curves by the simplest equations to which they could be reduced.
:::

## Where this leads {#sec-next}

Transformations reappear across the course. [[functions-and-graphs/modulus]] adds two more — $y = \lvert f(x)\rvert$ and $y = f(\lvert x\rvert)$ — that are not stretches or translations at all. The equation of a circle with centre $(a, b)$ in [[functions-and-graphs/circles-and-coordinate-geometry]] is the circle with centre the origin, translated. The graphs of $y = \sin 2x$ and $y = 3\cos(x - 30°)$ in [[trigonometry/trig-graphs]] are stretches and translations of the basic waves, and $y = e^{-x}$ in [[exponentials-and-logarithms/e-and-ln]] is a reflection.

::: summary
- $y = f(x) + a$: translation by $\begin{pmatrix} 0 \\ a \end{pmatrix}$; $y = f(x + a)$: translation by $\begin{pmatrix} -a \\ 0 \end{pmatrix}$.
- $y = af(x)$: vertical stretch, factor $a$; $y = f(ax)$: horizontal stretch, factor $\dfrac{1}{a}$.
- $y = -f(x)$: reflection in the $x$-axis; $y = f(-x)$: reflection in the $y$-axis.
- Changes outside $f$ act on $y$ and do what they say; changes inside act on $x$ and do the opposite.
- Asymptotes, turning points and intercepts move with the graph.
- Even functions ($f(-x) = f(x)$) are symmetric in the $y$-axis; odd functions ($f(-x) = -f(x)$) have half-turn symmetry about the origin.
- For combined transformations, follow a point: make the inside equal to the old $x$, then apply the outside to the old $y$.
:::

## Exercises

::: exercise Up or down {level=1 check="3"}
The graph of $y = f(x)$ passes through $(3, 7)$. The graph of $y = f(x) - 4$ passes through $(3, k)$. Find $k$.
::: solution
The graph moves down $4$ units, so $k = 7 - 4 = 3$.
:::
:::

::: exercise A translated asymptote {level=1 check="-2"}
The graph of $y = \dfrac{1}{x + 5} - 2$ has a horizontal asymptote $y = c$. Find $c$.
::: solution
It is $y = \dfrac{1}{x}$ translated by $\begin{pmatrix} -5 \\ -2 \end{pmatrix}$, so the asymptote $y = 0$ moves to $y = -2$; $c = -2$. (The vertical asymptote is $x = -5$.)
:::
:::

::: exercise A horizontal stretch {level=1 check="2"}
The point $(6, 2)$ lies on $y = f(x)$. The graph of $y = f(3x)$ passes through $(k, 2)$. Find $k$.
::: solution
We need $3k = 6$, so $k = 2$. A horizontal stretch with scale factor $\tfrac{1}{3}$ moves $(6, 2)$ to $(2, 2)$.
:::
:::

::: exercise A translated cubic {level=2 check="-9"}
The graph of $y = x^3$ is translated by $\begin{pmatrix} 2 \\ -1 \end{pmatrix}$. Write down the equation of the new graph and find its $y$-intercept.
::: solution
Right $2$ means replacing $x$ by $x - 2$; down $1$ means subtracting $1$: $y = (x - 2)^3 - 1$. At $x = 0$: $y = -8 - 1 = -9$.
:::
:::

::: exercise A maximum turned over {level=2 check="-11"}
The graph of $y = f(x)$ has a maximum point at $(2, 6)$. Find the corresponding point on $y = -2f(x) + 1$, and say what kind of point it is. Enter its $y$-coordinate.
::: solution
The point $(2, 6)$ goes to $(2, -2 \times 6 + 1) = (2, -11)$. Multiplying by $-2$ reflects the graph in the $x$-axis (and stretches it), so the maximum becomes a **minimum**; the translation up by $1$ does not change that. The point is a minimum at $(2, -11)$.
:::
:::

::: exercise Simplifying a translated quadratic {level=2 check="-4"}
Let $f(x) = x^2 - 4x$. Describe the graph of $y = f(x + 2)$ as a transformation of $y = f(x)$, simplify $f(x + 2)$, and find the $y$-intercept of $y = f(x + 2)$.
::: solution
It is a translation by $\begin{pmatrix} -2 \\ 0 \end{pmatrix}$. Simplifying, $f(x + 2) = (x + 2)^2 - 4(x + 2) = x^2 + 4x + 4 - 4x - 8 = x^2 - 4$. The vertex of $y = f(x) = (x - 2)^2 - 4$ is $(2, -4)$, which moves to $(0, -4)$, so the $y$-intercept is $-4$.
:::
:::

::: exercise Even and odd {level=2}
Show that $f(x) = \dfrac{x}{x^2 + 1}$ is odd and that $g(x) = \dfrac{1}{x^2 + 1}$ is even. What symmetry does each graph have?
::: solution
$f(-x) = \dfrac{-x}{(-x)^2 + 1} = -\dfrac{x}{x^2 + 1} = -f(x)$, so $f$ is odd and its graph has rotational symmetry of order $2$ about the origin. $g(-x) = \dfrac{1}{(-x)^2 + 1} = g(x)$, so $g$ is even and its graph is symmetric in the $y$-axis.
:::
:::

::: exercise Products of odd functions {level=3}
(a) Prove that if $f$ is odd and $f(0)$ is defined, then $f(0) = 0$. (b) Prove that the product of two odd functions is even, and the product of an odd and an even function is odd.
::: hint
Use the definitions with $x = 0$ in (a). In (b), write $h(x) = f(x)g(x)$ and compute $h(-x)$.
:::
::: solution
(a) Put $x = 0$ in $f(-x) = -f(x)$: $f(0) = -f(0)$, so $2f(0) = 0$ and $f(0) = 0$. The graph of an odd function defined at $0$ passes through the origin.

(b) If $f$ and $g$ are odd and $h(x) = f(x)g(x)$, then $h(-x) = f(-x)g(-x) = (-f(x))(-g(x)) = f(x)g(x) = h(x)$, so $h$ is even. If $f$ is odd and $g$ is even, then $h(-x) = (-f(x))\,g(x) = -h(x)$, so $h$ is odd. (Compare: $x \cdot x^3 = x^4$ and $x \cdot x^2 = x^3$.)
:::
:::

::: exercise Three transformations {level=3 check="5/2"}
The point $(1, 4)$ lies on $y = f(x)$. Find its image on $y = 3f(2x - 4) + 1$, and describe a sequence of transformations that maps $y = f(x)$ onto $y = 3f(2x - 4) + 1$. Enter the $x$-coordinate of the image.
::: hint
Write $2x - 4 = 2(x - 2)$.
:::
::: solution
The inside must equal $1$: $2x - 4 = 1$, so $x = \tfrac{5}{2}$. Then $y = 3 \times 4 + 1 = 13$. The image is $\left(\tfrac{5}{2}, 13\right)$.

A sequence: $f(2x - 4) = f\big(2(x - 2)\big)$, so stretch horizontally by factor $\tfrac{1}{2}$ (giving $f(2x)$), then translate right by $2$ (giving $f(2(x - 2))$), then stretch vertically by factor $3$, then translate up by $1$. Check with the point: $(1, 4) \to \left(\tfrac{1}{2}, 4\right) \to \left(\tfrac{5}{2}, 4\right) \to \left(\tfrac{5}{2}, 12\right) \to \left(\tfrac{5}{2}, 13\right)$. ✓
:::
:::

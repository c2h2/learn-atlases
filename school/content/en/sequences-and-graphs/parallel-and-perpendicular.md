The two rails of a straight railway track never meet: they run side by side, always the same distance apart. The edges of a page meet at square corners. Parallel and perpendicular lines are everywhere in buildings, maps and drawings, and in geometry they are the basic relationships between two lines. With coordinates we can test for both without measuring a single angle — the gradients tell us everything.

This lesson uses the gradient and the equation $y = mx + c$ from [[sequences-and-graphs/gradient-and-intercept]]. You will find a simple rule for parallel lines, a surprising one for perpendicular lines, and use both to find equations of lines and to prove facts about shapes drawn on a grid.

## Parallel lines {#sec-parallel}

::: definition Parallel lines {#def-parallel}
Two lines in a plane are **parallel** if they never meet, however far they are extended. (We also count a line as parallel to itself.)
:::

Draw $y = 2x + 1$ and $y = 2x - 3$. Both go up $2$ for every $1$ across, so they rise side by side: the second is always exactly $4$ units below the first. They can never meet.

::: theorem Parallel lines have equal gradients {#thm-parallel}
Two non-vertical lines are parallel exactly when they have the same gradient.
:::

::: proof
Write the lines as $y = m_1 x + c_1$ and $y = m_2 x + c_2$. A point $(x, y)$ is on both lines exactly when $m_1 x + c_1 = m_2 x + c_2$, that is, when

$$
(m_1 - m_2)x = c_2 - c_1.
$$

If the gradients are equal, $m_1 = m_2$, the left side is $0$ for every $x$. Then either $c_1 = c_2$, in which case the lines are the same line, or $c_1 \neq c_2$, in which case the equation says $0 = c_2 - c_1 \neq 0$, which is never true: the lines have no common point. Either way they are parallel.

If the gradients are different, we can divide by $m_1 - m_2$: the lines meet at the point with $x = \frac{c_2 - c_1}{m_1 - m_2}$. So lines with different gradients are not parallel.
:::

Vertical lines have no gradient, but they are easy: any two vertical lines $x = a$ and $x = b$ are parallel.

::: example Spotting parallel lines {#ex-spot-parallel}
Which of these lines are parallel to each other?

(a) $y = 3x + 2$ (b) $y = 2 - 3x$ (c) $2y = 6x - 1$ (d) $y - 3x = 7$ (e) $x + 3y = 4$
::: solution
Rewrite each as $y = mx + c$ and look at the gradient:

(a) $m = 3$. (b) $y = -3x + 2$, so $m = -3$. (c) $y = 3x - \frac{1}{2}$, so $m = 3$. (d) $y = 3x + 7$, so $m = 3$. (e) $3y = 4 - x$, so $y = \frac{4}{3} - \frac{1}{3}x$ and $m = -\frac{1}{3}$.

Lines (a), (c) and (d) have gradient $3$, so they are parallel. Lines (b) and (e) are not parallel to them or to each other.
:::
:::

::: example A parallel line through a point {#ex-parallel-through}
Find the equation of the line parallel to $y = 2x - 5$ that passes through $(3, 4)$.
::: solution
A parallel line has the same gradient, $2$, so its equation is $y = 2x + c$. The point $(3, 4)$ is on it: $4 = 2 \times 3 + c$, so $c = -2$.

The line is $y = 2x - 2$.
:::
:::

::: widget plot
f: m*x + c; m*x + d
sliders: m=2:-3:3:0.5; c=1:-5:5:1; d=-3:-5:5:1
x: -6, 6
y: -8, 8
equal: true
labels: $y = mx + c$; $y = mx + d$
caption: Two lines with the same gradient $m$. Move $m$: they turn together and stay parallel. Move $c$ or $d$: they slide apart or together, but never cross — unless $c = d$, when they are the same line.
:::

::: quiz
Which line is parallel to $4x + 2y = 9$?
- [ ] $y = 4x + 9$
- [ ] $y = 2x - 1$
- [x] $y = 3 - 2x$
- [ ] $y = \tfrac{1}{2}x + 4$
::: solution
Rearranging, $2y = 9 - 4x$, so $y = 4.5 - 2x$: the gradient is $-2$. Of the choices, only $y = 3 - 2x$ has gradient $-2$.
:::
:::

## Perpendicular lines {#sec-perpendicular}

::: definition Perpendicular lines {#def-perpendicular}
Two lines are **perpendicular** if they meet at a right angle ($90°$).
:::

Horizontal and vertical lines are perpendicular. For sloping lines there is a beautiful rule.

::: definition Negative reciprocal {#def-negative-reciprocal}
The **negative reciprocal** of a non-zero number $m$ is $-\frac{1}{m}$: turn the number upside down and change its sign. For example, the negative reciprocal of $3$ is $-\frac{1}{3}$, of $-\frac{2}{5}$ is $\frac{5}{2}$, and of $-1$ is $1$.
:::

::: theorem Perpendicular gradients {#thm-perpendicular}
Two lines, neither of them horizontal or vertical, are perpendicular exactly when the gradient of each is the negative reciprocal of the gradient of the other; that is, when their gradients $m_1$ and $m_2$ satisfy

$$
m_1 \times m_2 = -1.
$$ {#eq-perpendicular}
:::

::: proof
Take a line with gradient $m$, where $m > 0$, and the point $P$ on it. Moving from $P$ along the line, $1$ unit across takes you $m$ units up: draw this as a right-angled triangle with a horizontal side of length $1$ and a vertical side of length $m$.

Now turn the whole picture a quarter turn ($90°$) anticlockwise about $P$. The line turns into a line perpendicular to it. The triangle turns with it, and its sides swap directions: the horizontal side of length $1$ becomes vertical, pointing **up**, and the vertical side of length $m$ becomes horizontal, pointing **left**. So along the turned line, going $m$ units to the left takes you $1$ unit up. Going $m$ units to the right therefore takes you $1$ unit down, and the gradient of the turned line is

$$
\frac{\text{rise}}{\text{run}} = \frac{-1}{m} = -\frac{1}{m}.
$$

So $m \times \left(-\frac{1}{m}\right) = -1$. The same picture with "up" and "down" exchanged works when $m < 0$. Conversely, there is only one line through $P$ with gradient $-\frac{1}{m}$, and we have just seen that the perpendicular line has this gradient — so any line with gradient $-\frac{1}{m}$ is perpendicular to the first one.
:::

::: intuition Steep and shallow
If one line is steep, a line at right angles to it must be shallow, and if one goes uphill the other goes downhill. The rule says exactly how: a line rising $3$ for every $1$ across is perpendicular to a line falling $1$ for every $3$ across. The "turn upside down" makes steep into shallow; the "change sign" makes uphill into downhill.
:::

::: example Perpendicular gradients {#ex-perp-gradients}
Find the gradient of a line perpendicular to (a) a line of gradient $4$, (b) a line of gradient $-\frac{2}{5}$, (c) the line $y = 4 - \frac{1}{2}x$, (d) the line $3x - 4y = 8$.
::: solution
(a) $-\frac{1}{4}$. Check: $4 \times \left(-\frac{1}{4}\right) = -1$. ✓

(b) Turn $-\frac{2}{5}$ upside down to get $-\frac{5}{2}$, and change the sign: $\frac{5}{2}$. Check: $-\frac{2}{5} \times \frac{5}{2} = -1$. ✓

(c) The gradient is $-\frac{1}{2}$, so the perpendicular gradient is $2$.

(d) Rearranging, $4y = 3x - 8$, so $y = \frac{3}{4}x - 2$ with gradient $\frac{3}{4}$. The perpendicular gradient is $-\frac{4}{3}$.
:::
:::

::: warning Flip **and** change sign
The negative reciprocal does two things, and forgetting either one gives a wrong answer. For a line of gradient $3$, a perpendicular line does **not** have gradient $-3$ (that line is steep too) or $\frac{1}{3}$ (that one goes uphill too). It has gradient $-\frac{1}{3}$. A quick test: the product of the two gradients must be $-1$.
:::

::: quiz
Which line is perpendicular to $y = \tfrac{2}{3}x + 1$?
- [ ] $y = \tfrac{3}{2}x - 4$
- [x] $y = 5 - \tfrac{3}{2}x$
- [ ] $y = -\tfrac{2}{3}x + 1$
- [ ] $y = 1 - \tfrac{2}{3}x$
::: solution
The perpendicular gradient is the negative reciprocal of $\frac{2}{3}$, which is $-\frac{3}{2}$. Only $y = 5 - \frac{3}{2}x$ has gradient $-\frac{3}{2}$. Check: $\frac{2}{3} \times \left(-\frac{3}{2}\right) = -1$. ✓
:::
:::

::: widget plot
f: m*x; -x/m
sliders: m=2:0.25:4:0.25
x: -5, 5
y: -5, 5
equal: true
labels: gradient $m$; gradient $-1/m$
caption: Two lines through the origin with gradients $m$ and $-\frac{1}{m}$. The axes have equal scales, so you can see the true angle: whatever $m$ you choose, the lines cross at a right angle. As one line gets steeper, the other gets flatter. (On a grid with unequal scales the right angle would look squashed.)
:::

## Using parallel and perpendicular lines {#sec-using}

::: example A perpendicular line through a point {#ex-perp-through}
Find the equation of the line through $(2, 1)$ perpendicular to $y = 2x + 3$.
::: solution
The given line has gradient $2$, so the perpendicular line has gradient $-\frac{1}{2}$: its equation is $y = -\frac{1}{2}x + c$. Substitute $(2, 1)$: $1 = -1 + c$, so $c = 2$.

The line is $y = 2 - \frac{1}{2}x$, or, multiplying by $2$ and rearranging, $x + 2y = 4$.
:::
:::

The **perpendicular bisector** of a segment $AB$ is the line through its midpoint at right angles to it. Every point on it is the same distance from $A$ as from $B$ — you will construct it with compasses in [[geometric-reasoning/constructions]].

::: example A perpendicular bisector {#ex-bisector}
Find the equation of the perpendicular bisector of $AB$, where $A$ is $(1, 2)$ and $B$ is $(5, 6)$.
::: solution
The midpoint of $AB$ is $\left(\frac{1 + 5}{2}, \frac{2 + 6}{2}\right) = (3, 4)$ (see [[sequences-and-graphs/coordinates-and-lines#thm-midpoint]]).

The gradient of $AB$ is $\frac{6 - 2}{5 - 1} = 1$, so the perpendicular gradient is $-1$. The bisector is $y = -x + c$ through $(3, 4)$: $4 = -3 + c$, so $c = 7$.

The perpendicular bisector is $y = 7 - x$. Check: the point $(7, 0)$ is on it, and it is $\sqrt{6^2 + 2^2} = \sqrt{40}$ from $A$ and $\sqrt{2^2 + 6^2} = \sqrt{40}$ from $B$. ✓
:::
:::

Gradients also let you prove facts about shapes on a grid. To show that a quadrilateral is a parallelogram, show that both pairs of opposite sides are parallel; to show a corner is a right angle, show that the two sides meeting there are perpendicular.

::: example Proving a rectangle {#ex-rectangle}
Show that $A(0, 0)$, $B(4, 2)$, $C(3, 4)$ and $D(-1, 2)$ are the corners of a rectangle.
::: solution
Gradients of the four sides:

- $AB$: $\frac{2 - 0}{4 - 0} = \frac{1}{2}$;
- $BC$: $\frac{4 - 2}{3 - 4} = -2$;
- $DC$: $\frac{4 - 2}{3 - (-1)} = \frac{1}{2}$;
- $AD$: $\frac{2 - 0}{-1 - 0} = -2$.

So $AB \parallel DC$ and $AD \parallel BC$: $ABCD$ is a parallelogram. Also $\frac{1}{2} \times (-2) = -1$, so $AB$ is perpendicular to $BC$ and to $AD$. A parallelogram with a right angle has four right angles, so $ABCD$ is a rectangle.
:::
:::

::: remark The rule needs gradients
The test $m_1 m_2 = -1$ only works for lines that have gradients. A horizontal line (gradient $0$) and a vertical line (no gradient) are perpendicular, but there is no number $m_2$ with $0 \times m_2 = -1$. Always check for horizontal and vertical lines separately.
:::

::: history Euclid's parallel postulate
Parallel lines were at the centre of one of the longest stories in mathematics. Euclid's *Elements*, written in about $300$ BC, builds geometry from a few basic assumptions. The fifth, the **parallel postulate**, is equivalent to saying that through a point not on a line there is exactly one line parallel to it. For two thousand years mathematicians tried to prove it from the other assumptions, and failed. In the $19$th century Nikolai Lobachevsky and János Bolyai showed why: there are consistent geometries in which the postulate is false. In the flat plane of this lesson it is true, and [[#thm-parallel]] is its coordinate version: through a given point there is exactly one line with a given gradient.
:::

## Where this leads {#sec-leads}

Parallel and perpendicular lines are the tools of coordinate geometry. Tangents to circles are perpendicular to radii ([[similarity-circles-vectors/circle-theorems]] and [[functions-and-graphs/circles-and-coordinate-geometry]]); the normal to a curve is perpendicular to its tangent ([[differentiation/power-rule]]); and vectors give another way to prove that lines are parallel ([[similarity-circles-vectors/vector-geometry]]). Two lines that are not parallel always meet, and finding where is the subject of [[sequences-and-graphs/solving-with-graphs]].

::: summary
- Parallel lines never meet. Non-vertical lines are parallel exactly when their gradients are equal.
- Perpendicular lines meet at right angles. Their gradients multiply to $-1$: each is the negative reciprocal of the other.
- Horizontal and vertical lines are perpendicular, but have to be checked separately.
- To find a parallel or perpendicular line through a point: work out the new gradient, then substitute the point to find $c$.
- The perpendicular bisector of $AB$ goes through the midpoint of $AB$ with the negative reciprocal of its gradient.
- Gradients prove properties of shapes: parallel opposite sides, right angles.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-parallel-grad level=1 check="5"}
What is the gradient of any line parallel to $y = 5x - 2$?
::: solution
Parallel lines have the same gradient: $5$.
:::
:::

::: exercise {#exr-perp-grad level=1 check="-1/4"}
What is the gradient of any line perpendicular to $y = 4x + 1$?
::: solution
The negative reciprocal of $4$: $-\frac{1}{4}$.
:::
:::

::: exercise {#exr-are-parallel level=1}
Are the lines $y = 2x + 1$ and $2y = 4x - 3$ parallel? Explain.
::: solution
The second line is $y = 2x - \frac{3}{2}$, with gradient $2$, the same as the first. Their intercepts differ ($1$ and $-\frac{3}{2}$), so they are two different parallel lines.
:::
:::

::: exercise {#exr-parallel-through level=2 check="11"}
Find the equation of the line through $(2, 5)$ parallel to $3x + y = 7$. What is its $y$-intercept?
::: solution
$3x + y = 7$ is $y = 7 - 3x$, with gradient $-3$. The parallel line is $y = -3x + c$ with $5 = -6 + c$, so $c = 11$: the line is $y = 11 - 3x$, and its $y$-intercept is $11$.
:::
:::

::: exercise {#exr-perp-through level=2 check="10"}
Find the equation of the line through $(4, 3)$ perpendicular to $y = 2x - 1$, and find where it crosses the $x$-axis.
::: solution
The perpendicular gradient is $-\frac{1}{2}$. Then $3 = -\frac{1}{2} \times 4 + c$, so $c = 5$ and the line is $y = 5 - \frac{1}{2}x$. It crosses the $x$-axis where $5 - \frac{1}{2}x = 0$, so $x = 10$: at $(10, 0)$.
:::
:::

::: exercise {#exr-right-angle level=2}
Show that the triangle with corners $A(1, 1)$, $B(4, 5)$ and $C(8, 2)$ has a right angle at $B$.
::: solution
Gradient of $AB$: $\frac{5 - 1}{4 - 1} = \frac{4}{3}$. Gradient of $BC$: $\frac{2 - 5}{8 - 4} = -\frac{3}{4}$. Their product is $\frac{4}{3} \times \left(-\frac{3}{4}\right) = -1$, so $AB$ is perpendicular to $BC$ and the angle at $B$ is a right angle.
:::
:::

::: exercise {#exr-find-k level=2 check="-1/2"}
The lines $2x + ky = 5$ and $y = 4x + 1$ are parallel. Find $k$.
::: solution
Rearranging the first line (with $k \neq 0$): $ky = 5 - 2x$, so $y = \frac{5}{k} - \frac{2}{k}x$, with gradient $-\frac{2}{k}$. Parallel to $y = 4x + 1$ means $-\frac{2}{k} = 4$, so $k = -\frac{1}{2}$.

Check: $2x - \frac{1}{2}y = 5$ gives $y = 4x - 10$, gradient $4$. ✓
:::
:::

::: exercise {#exr-bisector level=3 check="9/2"}
Find the equation of the perpendicular bisector of $AB$, where $A$ is $(-2, 1)$ and $B$ is $(4, 5)$, in the form $ax + by = c$ with whole numbers. Where does it cross the $y$-axis?
::: hint
Find the midpoint and the gradient of $AB$ first.
:::
::: solution
Midpoint: $\left(\frac{-2 + 4}{2}, \frac{1 + 5}{2}\right) = (1, 3)$. Gradient of $AB$: $\frac{5 - 1}{4 - (-2)} = \frac{4}{6} = \frac{2}{3}$, so the bisector has gradient $-\frac{3}{2}$.

$y = -\frac{3}{2}x + c$ through $(1, 3)$: $3 = -\frac{3}{2} + c$, so $c = \frac{9}{2}$. Multiplying $y = -\frac{3}{2}x + \frac{9}{2}$ by $2$: $2y = -3x + 9$, that is, $3x + 2y = 9$. It crosses the $y$-axis at $\left(0, \frac{9}{2}\right)$.
:::
:::

::: exercise {#exr-rhombus level=3}
The points are $A(1, 2)$, $B(7, 4)$, $C(9, 10)$ and $D(3, 8)$. Show that $ABCD$ is a parallelogram, that it is not a rectangle, and that its diagonals $AC$ and $BD$ are perpendicular.
::: hint
Compare the gradients of opposite sides, then of adjacent sides, then of the diagonals.
:::
::: solution
Gradients: $AB$: $\frac{4 - 2}{7 - 1} = \frac{1}{3}$; $DC$: $\frac{10 - 8}{9 - 3} = \frac{1}{3}$; $AD$: $\frac{8 - 2}{3 - 1} = 3$; $BC$: $\frac{10 - 4}{9 - 7} = 3$. Opposite sides are parallel, so $ABCD$ is a parallelogram.

At $A$: $\frac{1}{3} \times 3 = 1 \neq -1$, so the sides are not perpendicular and $ABCD$ is not a rectangle.

Diagonals: $AC$ has gradient $\frac{10 - 2}{9 - 1} = 1$ and $BD$ has gradient $\frac{8 - 4}{3 - 7} = -1$. Since $1 \times (-1) = -1$, the diagonals are perpendicular. (A parallelogram with perpendicular diagonals is a rhombus: indeed all four sides have length $\sqrt{40}$.)
:::
:::

::: exercise {#exr-foot level=3 check="1"}
The point $P$ is $(5, 0)$. Find the point $F$ on the line $y = 2x$ that is closest to $P$. Give the $x$-coordinate of $F$.
::: hint
The shortest path from $P$ to the line meets it at a right angle. Find the line through $P$ perpendicular to $y = 2x$, then where the two lines meet.
:::
::: solution
The line through $P$ perpendicular to $y = 2x$ has gradient $-\frac{1}{2}$: $0 = -\frac{5}{2} + c$ gives $c = \frac{5}{2}$, so it is $y = \frac{5}{2} - \frac{1}{2}x$.

The lines meet where $2x = \frac{5}{2} - \frac{1}{2}x$. Multiply by $2$: $4x = 5 - x$, so $5x = 5$ and $x = 1$. Then $y = 2$: $F$ is $(1, 2)$.

The shortest distance from $P$ to the line is $PF = \sqrt{4^2 + 2^2} = \sqrt{20}$.
:::
:::

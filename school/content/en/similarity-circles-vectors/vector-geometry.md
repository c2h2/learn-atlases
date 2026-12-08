In [[similarity-circles-vectors/geometric-proof]] we proved the midpoint theorem with similar triangles: we had to find the right triangles, check two ratios and an angle, and then argue about corresponding angles to get the parallel lines. With vectors the same theorem takes three lines, and the parallel lines and the factor $\tfrac12$ appear together, as a single equation.

This is the power of **vector geometry**. Name two vectors in a diagram, write everything else in terms of them, and geometric facts become algebra: "parallel" means "a multiple of", "on the same line" means "a multiple of, with a point in common", and "where two lines cross" means "solve two simple equations". This lesson shows how, with exam-style problems of every common type.

## Writing vectors along a route

Everything rests on two facts from [[similarity-circles-vectors/vectors]]: the triangle law $\overrightarrow{PQ} + \overrightarrow{QR} = \overrightarrow{PR}$, and that equal and parallel arrows are equal vectors. To find a vector between two points, choose any route along arrows you know, and add them up, with a minus sign for each arrow walked backwards.

::: example The midpoint theorem with vectors {#ex-midpoint}
$OAB$ is a triangle with $\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$. $M$ is the midpoint of $OA$ and $N$ is the midpoint of $OB$. Prove that $MN$ is parallel to $AB$ and half as long.
::: solution
$\overrightarrow{AB} = \overrightarrow{AO} + \overrightarrow{OB} = -\mathbf{a} + \mathbf{b} = \mathbf{b} - \mathbf{a}$.

$\overrightarrow{OM} = \tfrac12\mathbf{a}$ and $\overrightarrow{ON} = \tfrac12\mathbf{b}$, so

$$
\overrightarrow{MN} = \overrightarrow{MO} + \overrightarrow{ON} = -\tfrac12\mathbf{a} + \tfrac12\mathbf{b} = \tfrac12(\mathbf{b} - \mathbf{a}) = \tfrac12\overrightarrow{AB}.
$$

$\overrightarrow{MN}$ is a multiple of $\overrightarrow{AB}$, so $MN \parallel AB$, and the multiple is $\tfrac12$, so $MN = \tfrac12 AB$.
:::
:::

::: example A regular hexagon {#ex-hexagon}
$ABCDEF$ is a regular hexagon with centre $O$. $\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$. Write $\overrightarrow{AB}$, $\overrightarrow{OC}$, $\overrightarrow{AD}$ and $\overrightarrow{AC}$ in terms of $\mathbf{a}$ and $\mathbf{b}$.
::: solution
The lines from $O$ to the six corners cut the regular hexagon into six equilateral triangles, so every side of the hexagon has the same length as $OA$, and each side is parallel to one of the lines through $O$.

- $\overrightarrow{AB} = \overrightarrow{AO} + \overrightarrow{OB} = \mathbf{b} - \mathbf{a}$.
- $OABC$ is a rhombus made of two of the equilateral triangles, so $\overrightarrow{OC} = \overrightarrow{AB} = \mathbf{b} - \mathbf{a}$.
- $D$ is opposite $A$ through the centre, so $\overrightarrow{OD} = -\mathbf{a}$ and $\overrightarrow{AD} = \overrightarrow{AO} + \overrightarrow{OD} = -2\mathbf{a}$.
- $\overrightarrow{AC} = \overrightarrow{AO} + \overrightarrow{OC} = -\mathbf{a} + \mathbf{b} - \mathbf{a} = \mathbf{b} - 2\mathbf{a}$.
:::
:::

::: widget polygon
sides: 6
size: 3
diagonals: true
caption: A regular hexagon with all its diagonals. The three longest diagonals cross at the centre and cut the hexagon into six equilateral triangles. Find the arrows of [[#ex-hexagon]]: every side of the hexagon is parallel to one of the long diagonals, which is why only two vectors, $\mathbf{a}$ and $\mathbf{b}$, are needed to describe them all.
:::

## Dividing a line in a ratio

::: definition Dividing a segment in a ratio {#def-divide}
A point $P$ on the segment $AB$ **divides $AB$ in the ratio $m : n$** if $AP : PB = m : n$. Then $\overrightarrow{AP} = \dfrac{m}{m + n}\,\overrightarrow{AB}$: the point $P$ is $\dfrac{m}{m + n}$ of the way from $A$ to $B$.
:::

::: theorem The section formula {#thm-section}
If $A$ and $B$ have position vectors $\mathbf{a}$ and $\mathbf{b}$, and $P$ divides $AB$ in the ratio $m : n$, then

$$
\mathbf{p} = \frac{n\,\mathbf{a} + m\,\mathbf{b}}{m + n}.
$$ {#eq-section}

In particular, the midpoint of $AB$ has position vector $\tfrac12(\mathbf{a} + \mathbf{b})$.
:::

::: proof
$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$, and $P$ is $\dfrac{m}{m + n}$ of the way along it, so

$$
\mathbf{p} = \mathbf{a} + \frac{m}{m + n}(\mathbf{b} - \mathbf{a}) = \frac{(m + n)\mathbf{a} - m\mathbf{a} + m\mathbf{b}}{m + n} = \frac{n\,\mathbf{a} + m\,\mathbf{b}}{m + n}.
$$

For the midpoint take $m = n = 1$.
:::

Notice the "crossed" weights: the number $n$ next to $B$ in the ratio goes with $\mathbf{a}$. That makes sense: if $P$ is very close to $A$ (so $m$ is small), the weight of $\mathbf{a}$ must be large. Think of a seesaw with a mass $n$ at $A$ and a mass $m$ at $B$: it balances at the point $P$ with $AP : PB = m : n$, nearer the heavier mass. The two weights in [[#eq-section]] always add up to $1$, which is a quick check on any answer: in $\tfrac14\mathbf{a} + \tfrac34\mathbf{b}$, $\tfrac14 + \tfrac34 = 1$. If the coefficients of $\mathbf{a}$ and $\mathbf{b}$ do not add up to $1$, the point is not on the line $AB$.

::: example A point three quarters of the way {#ex-ratio}
$\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$. $P$ lies on $AB$ with $AP : PB = 3 : 1$. Find $\overrightarrow{OP}$.
::: solution
$P$ is $\tfrac34$ of the way from $A$ to $B$, so

$$
\overrightarrow{OP} = \mathbf{a} + \tfrac34(\mathbf{b} - \mathbf{a}) = \tfrac14\mathbf{a} + \tfrac34\mathbf{b}.
$$

The section formula gives the same: $\dfrac{1 \cdot \mathbf{a} + 3\,\mathbf{b}}{4}$.
:::
:::

::: widget parametric
fx: p + t*(r - p)
fy: q + t*(s - q)
t: -0.5, 1.5
x: -6, 6
y: -6, 6
sliders: p=-3:-5:5:1; q=-2:-5:5:1; r=4:-5:5:1; s=3:-5:5:1
caption: The point with position vector $\mathbf{a} + t(\mathbf{b} - \mathbf{a})$, where $A = (p, q)$ and $B = (r, s)$. Move $t$: at $t = 0$ the point is at $A$, at $t = 1$ at $B$, at $t = \tfrac12$ at the midpoint and at $t = \tfrac34$ it divides $AB$ in the ratio $3 : 1$. Values of $t$ below $0$ or above $1$ give points on the line beyond $A$ or beyond $B$.
:::

::: quiz
$\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$. $P$ lies on $AB$ with $AP : PB = 1 : 4$. What is $\overrightarrow{OP}$?
- [ ] $\tfrac15\mathbf{a} + \tfrac45\mathbf{b}$
- [x] $\tfrac45\mathbf{a} + \tfrac15\mathbf{b}$
- [ ] $\tfrac14\mathbf{a} + \tfrac34\mathbf{b}$
- [ ] $\mathbf{a} + \tfrac14\mathbf{b}$
::: solution
$P$ is $\tfrac15$ of the way from $A$ to $B$, so $\overrightarrow{OP} = \mathbf{a} + \tfrac15(\mathbf{b} - \mathbf{a}) = \tfrac45\mathbf{a} + \tfrac15\mathbf{b}$. $P$ is close to $A$, so the larger weight goes with $\mathbf{a}$.
:::
:::

::: warning Ratio or fraction?
"$AP : PB = 3 : 1$" means $P$ is $\tfrac34$ of the way along, **not** $\tfrac13$. Add the parts of the ratio to get the denominator: $3 + 1 = 4$ parts in total, and $AP$ is $3$ of them. A quick sketch with $P$ near $B$ catches this mistake.
:::

## Parallel lines and collinear points

::: definition Collinear {#def-collinear}
Three or more points are **collinear** if they all lie on one straight line.
:::

::: theorem Test for collinear points {#thm-collinear}
Three points $A$, $B$, $C$ are collinear if and only if $\overrightarrow{AB} = k\,\overrightarrow{AC}$ for some number $k$ (or $\overrightarrow{AB} = k\,\overrightarrow{BC}$, or any similar relation between two vectors that share a point).
:::

::: proof
If $\overrightarrow{AB} = k\,\overrightarrow{AC}$, the lines $AB$ and $AC$ are parallel (or one vector is zero, and then $A = B$). Two parallel lines that share the point $A$ are the same line, so $B$ and $C$ both lie on the line through $A$ in that direction.

Conversely, if $A$, $B$, $C$ lie on one line and $A \ne C$, then $B$ is reached from $A$ by moving along the direction of $\overrightarrow{AC}$, some multiple $k$ of it (negative if $B$ is on the other side of $A$), so $\overrightarrow{AB} = k\,\overrightarrow{AC}$.
:::

::: warning Parallel is not enough
To prove three points are collinear, it is not enough to show that two vectors are parallel: the two vectors must also **share a point**. $\overrightarrow{AB} = 2\overrightarrow{CD}$ shows only that $AB \parallel CD$; the lines could be side by side. $\overrightarrow{AB} = 2\overrightarrow{BC}$ shares the point $B$, so $A$, $B$, $C$ are collinear. Always write the conclusion in full: "$\overrightarrow{CX}$ is a multiple of $\overrightarrow{CM}$ and they share the point $C$, so $C$, $X$, $M$ are collinear."
:::

::: example Is it a trapezium? {#ex-trapezium}
$\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$, where $\mathbf{a}$ and $\mathbf{b}$ are not parallel. $\overrightarrow{OC} = 3\mathbf{b}$ and $\overrightarrow{OD} = 3\mathbf{a}$. Show that $ABCD$ is a trapezium, and find the ratio $AB : DC$.
::: solution
A trapezium has exactly one pair of parallel sides. Work out the vectors along the four sides:

$$
\begin{aligned}
\overrightarrow{AB} &= \mathbf{b} - \mathbf{a}, & \overrightarrow{BC} &= 3\mathbf{b} - \mathbf{b} = 2\mathbf{b}, \\
\overrightarrow{DC} &= 3\mathbf{b} - 3\mathbf{a} = 3(\mathbf{b} - \mathbf{a}), & \overrightarrow{AD} &= 3\mathbf{a} - \mathbf{a} = 2\mathbf{a}.
\end{aligned}
$$

$\overrightarrow{DC} = 3\,\overrightarrow{AB}$, so $AB \parallel DC$. The other pair, $\overrightarrow{BC} = 2\mathbf{b}$ and $\overrightarrow{AD} = 2\mathbf{a}$, are not parallel, because $\mathbf{a}$ and $\mathbf{b}$ are not. So $ABCD$ has exactly one pair of parallel sides: it is a trapezium. The multiple $3$ gives $AB : DC = 1 : 3$.

The picture behind this: $C$ and $D$ are the images of $B$ and $A$ under the enlargement with centre $O$ and scale factor $3$, so $DC$ is parallel to $AB$ and three times as long, just as in [[similarity-circles-vectors/similarity]].
:::
:::

::: example Three points on a line {#ex-collinear}
$OABC$ is a parallelogram with $\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OC} = \mathbf{c}$. $M$ is the midpoint of $AB$, and $X$ is the point on the diagonal $OB$ with $OX : XB = 2 : 1$. Prove that $C$, $X$ and $M$ are collinear, and find the ratio $CX : XM$.
::: solution
Since $OABC$ is a parallelogram, $\overrightarrow{AB} = \overrightarrow{OC} = \mathbf{c}$ and $\overrightarrow{OB} = \mathbf{a} + \mathbf{c}$.

$$
\overrightarrow{OM} = \overrightarrow{OA} + \tfrac12\overrightarrow{AB} = \mathbf{a} + \tfrac12\mathbf{c}, \qquad \overrightarrow{OX} = \tfrac23\overrightarrow{OB} = \tfrac23\mathbf{a} + \tfrac23\mathbf{c}.
$$

Now find two vectors from $C$:

$$
\begin{aligned}
\overrightarrow{CM} &= \overrightarrow{OM} - \overrightarrow{OC} = \mathbf{a} - \tfrac12\mathbf{c} = \tfrac12(2\mathbf{a} - \mathbf{c}), \\
\overrightarrow{CX} &= \overrightarrow{OX} - \overrightarrow{OC} = \tfrac23\mathbf{a} - \tfrac13\mathbf{c} = \tfrac13(2\mathbf{a} - \mathbf{c}).
\end{aligned}
$$

So $\overrightarrow{CX} = \tfrac23\,\overrightarrow{CM}$. The vectors are parallel and share the point $C$, so $C$, $X$ and $M$ are collinear. $X$ is $\tfrac23$ of the way from $C$ to $M$, so $CX : XM = 2 : 1$.
:::
:::

::: quiz
$\overrightarrow{PQ} = 3\mathbf{a} - 6\mathbf{b}$ and $\overrightarrow{QR} = -\mathbf{a} + 2\mathbf{b}$. What can you conclude?
- [x] $P$, $Q$, $R$ are collinear.
- [ ] $PQ$ is parallel to $QR$ but the points are not on one line.
- [ ] $PQ$ and $QR$ are perpendicular.
- [ ] Nothing, without knowing $\mathbf{a}$ and $\mathbf{b}$.
::: solution
$\overrightarrow{PQ} = -3\,\overrightarrow{QR}$, so the vectors are parallel, and they share the point $Q$. Hence $P$, $Q$, $R$ are collinear. In fact $\overrightarrow{QR} = -\tfrac13\overrightarrow{PQ}$, so from $Q$ the point $R$ is a third of the way back towards $P$: it lies between $P$ and $Q$.
:::
:::

## Equating coefficients

The hardest questions ask where two lines cross. The key is that a vector can be written in terms of two non-parallel vectors in only one way.

::: theorem Equating coefficients {#thm-coefficients}
Let $\mathbf{a}$ and $\mathbf{b}$ be non-zero vectors that are not parallel. If

$$
\lambda\mathbf{a} + \mu\mathbf{b} = \lambda'\mathbf{a} + \mu'\mathbf{b},
$$

then $\lambda = \lambda'$ and $\mu = \mu'$.
:::

::: proof
Rearranging, $(\lambda - \lambda')\mathbf{a} = (\mu' - \mu)\mathbf{b}$. Suppose $\lambda \ne \lambda'$. Then we can divide: $\mathbf{a} = \dfrac{\mu' - \mu}{\lambda - \lambda'}\,\mathbf{b}$, so $\mathbf{a}$ is a multiple of $\mathbf{b}$ — either parallel to it or, if the multiple is $0$, the zero vector. Both are ruled out. So $\lambda = \lambda'$; then $(\mu' - \mu)\mathbf{b} = \mathbf{0}$, and as $\mathbf{b} \ne \mathbf{0}$, $\mu = \mu'$.
:::

::: intuition A slanted grid
Two non-parallel vectors $\mathbf{a}$ and $\mathbf{b}$ draw a slanted grid over the whole plane, like squared paper that has been sheared. Every point can be reached from $O$ by going some distance along $\mathbf{a}$ and then some distance along $\mathbf{b}$, and the two numbers, $\lambda$ and $\mu$, are its "coordinates" on this grid. Just as a point has only one pair of ordinary coordinates, it has only one pair $(\lambda, \mu)$: that is all [[#thm-coefficients]] says.
:::

The method for crossing lines: write the crossing point $X$ in two ways, once as a point on each line, with an unknown fraction $s$ along the first and $t$ along the second. Then equate the coefficients of $\mathbf{a}$ and of $\mathbf{b}$ and solve for $s$ and $t$.

::: example Where two lines cross {#ex-intersect}
$OAB$ is a triangle with $\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$. $M$ is the midpoint of $OB$, and $N$ is the point on $OA$ with $ON : NA = 2 : 1$. The lines $AM$ and $BN$ cross at $X$. Find $\overrightarrow{OX}$ in terms of $\mathbf{a}$ and $\mathbf{b}$, and the ratio $BX : XN$.
::: solution
$\overrightarrow{OM} = \tfrac12\mathbf{b}$ and $\overrightarrow{ON} = \tfrac23\mathbf{a}$.

$X$ lies on $AM$, so for some number $s$,

$$
\overrightarrow{OX} = \mathbf{a} + s\left(\tfrac12\mathbf{b} - \mathbf{a}\right) = (1 - s)\,\mathbf{a} + \tfrac{s}{2}\,\mathbf{b}.
$$

$X$ also lies on $BN$, so for some number $t$,

$$
\overrightarrow{OX} = \mathbf{b} + t\left(\tfrac23\mathbf{a} - \mathbf{b}\right) = \tfrac{2t}{3}\,\mathbf{a} + (1 - t)\,\mathbf{b}.
$$

$\mathbf{a}$ and $\mathbf{b}$ are not parallel, so by [[#thm-coefficients]] the coefficients match:

$$
1 - s = \tfrac{2t}{3} \qquad\text{and}\qquad \tfrac{s}{2} = 1 - t.
$$

The second gives $s = 2 - 2t$; putting this into the first, $1 - (2 - 2t) = \tfrac{2t}{3}$, so $2t - 1 = \tfrac{2t}{3}$, $\tfrac{4t}{3} = 1$ and $t = \tfrac34$. Then $s = 2 - \tfrac32 = \tfrac12$.

So $\overrightarrow{OX} = \tfrac12\mathbf{a} + \tfrac14\mathbf{b}$. Since $t = \tfrac34$, $X$ is $\tfrac34$ of the way from $B$ to $N$, and $BX : XN = 3 : 1$. (And $s = \tfrac12$ says that $X$ is the midpoint of $AM$.)
:::
:::

::: example The diagonals of a parallelogram {#ex-diagonals}
Prove with vectors that the diagonals of a parallelogram bisect each other.
::: solution
Let $OABC$ be a parallelogram with $\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OC} = \mathbf{c}$, which are not parallel. Then $\overrightarrow{OB} = \mathbf{a} + \mathbf{c}$. Let the diagonals $OB$ and $AC$ meet at $X$.

On $OB$: $\overrightarrow{OX} = s(\mathbf{a} + \mathbf{c}) = s\,\mathbf{a} + s\,\mathbf{c}$.

On $AC$: $\overrightarrow{OX} = \mathbf{a} + t(\mathbf{c} - \mathbf{a}) = (1 - t)\,\mathbf{a} + t\,\mathbf{c}$.

Equating coefficients: $s = 1 - t$ and $s = t$, so $s = t = \tfrac12$. Hence $X$ is the midpoint of $OB$ and of $AC$: the diagonals bisect each other. Compare this with the congruence proof in [[similarity-circles-vectors/geometric-proof]].
:::
:::

::: remark Choosing the two base vectors
Choose two vectors that start at the same point and are not parallel, usually along two sides from one corner, and write everything in terms of them. The method of [[#thm-coefficients]] needs them to be non-parallel: if $\mathbf{b}$ were a multiple of $\mathbf{a}$, the same vector could be written in many ways and equating coefficients would give wrong answers.
:::

### A strategy for vector proofs

Most exam questions on vector geometry follow the same pattern, and the same five steps solve them.

1. **Draw** a large diagram and mark the two given vectors as arrows from a common point.
2. **Translate** every ratio into a fraction of a vector: "$AP : PB = 2 : 3$" becomes $\overrightarrow{AP} = \tfrac25\overrightarrow{AB}$.
3. **Route** each vector you need along known arrows, and simplify to the form $\lambda\mathbf{a} + \mu\mathbf{b}$.
4. **Compare**: look for one vector being a multiple of another (parallel; collinear if they share a point), or write one point in two ways and equate coefficients.
5. **Conclude** in words, saying what the multiple means: parallel, collinear, a ratio of lengths.

Factorising helps in step 4: $\tfrac23\mathbf{a} - \tfrac13\mathbf{c} = \tfrac13(2\mathbf{a} - \mathbf{c})$ shows at a glance that it is a multiple of $2\mathbf{a} - \mathbf{c}$.

::: application Computer graphics and robotics
The section formula $\mathbf{a} + t(\mathbf{b} - \mathbf{a})$ is used millions of times a second in computer graphics, where it is called **linear interpolation**: to draw a smooth animation from one position to another, a program moves objects to the positions with $t = 0, 0.01, 0.02, \ldots, 1$. Robot arms, drawing software and the curves in fonts are built from the same idea, applied several times over.
:::

::: history
The idea of working with geometry through position vectors and their combinations grew in the nineteenth century. August Ferdinand Möbius introduced a "barycentric calculus" in $1827$, in which a point is described by weights placed at fixed points — the idea behind the section formula, where $P$ is the balance point of weights $n$ at $A$ and $m$ at $B$. Hermann Grassmann, in $1844$, built a full algebra of such combinations, and from it the vector methods of this lesson developed.
:::

## Where this leads

The same method works without change in three dimensions, as [[similarity-circles-vectors/vectors-in-3d]] shows, where lines are given by vector equations $\mathbf{r} = \mathbf{a} + t\mathbf{d}$. In mechanics, position, velocity and force are handled with exactly these vector skills ([[mechanics/kinematics]]), and at university the fact behind equating coefficients becomes the idea of **linear independence**, one of the central ideas of linear algebra.

::: summary
- Write every vector along a route of known arrows: add the arrows, with a minus sign for each one walked backwards.
- If $P$ divides $AB$ in the ratio $m : n$, then $\overrightarrow{AP} = \dfrac{m}{m + n}\overrightarrow{AB}$ and $\mathbf{p} = \dfrac{n\mathbf{a} + m\mathbf{b}}{m + n}$; the midpoint is $\tfrac12(\mathbf{a} + \mathbf{b})$.
- Lines are **parallel** when their vectors are multiples of each other.
- Points are **collinear** when two vectors joining them are multiples **and share a point**.
- If $\mathbf{a}$ and $\mathbf{b}$ are non-zero and not parallel, $\lambda\mathbf{a} + \mu\mathbf{b} = \lambda'\mathbf{a} + \mu'\mathbf{b}$ forces $\lambda = \lambda'$ and $\mu = \mu'$.
- To find where two lines cross: write the point in two ways with unknowns $s$ and $t$, equate coefficients, solve.
:::

## Exercises

::: exercise Vectors in a triangle {level=1}
$\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$, and $M$ is the midpoint of $AB$. Write $\overrightarrow{AB}$, $\overrightarrow{AM}$ and $\overrightarrow{OM}$ in terms of $\mathbf{a}$ and $\mathbf{b}$.
::: solution
$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$; $\overrightarrow{AM} = \tfrac12(\mathbf{b} - \mathbf{a})$; $\overrightarrow{OM} = \mathbf{a} + \tfrac12(\mathbf{b} - \mathbf{a}) = \tfrac12(\mathbf{a} + \mathbf{b})$.
:::
:::

::: exercise A multiple {level=1 check="1.5"}
$\overrightarrow{PQ} = 2\mathbf{a} + 6\mathbf{b}$ and $\overrightarrow{RS} = 3\mathbf{a} + 9\mathbf{b}$. Find the number $k$ with $\overrightarrow{RS} = k\,\overrightarrow{PQ}$.
::: solution
$\dfrac32 = 1.5$ and $\dfrac96 = 1.5$, so $\overrightarrow{RS} = 1.5\,\overrightarrow{PQ}$ and $k = 1.5$. So $RS \parallel PQ$ and $RS$ is $1.5$ times as long.
:::
:::

::: exercise A point on a segment {level=1}
$A$ is $(2, 4)$ and $B$ is $(10, 0)$. $P$ lies on $AB$ with $AP : PB = 1 : 3$. Find the coordinates of $P$.
::: solution
$\overrightarrow{AB} = \begin{pmatrix} 8 \\ -4 \end{pmatrix}$, and $P$ is $\tfrac14$ of the way along, so $\overrightarrow{OP} = \begin{pmatrix} 2 \\ 4 \end{pmatrix} + \tfrac14\begin{pmatrix} 8 \\ -4 \end{pmatrix} = \begin{pmatrix} 4 \\ 3 \end{pmatrix}$. $P$ is $(4, 3)$.
:::
:::

::: exercise Collinear coordinates {level=2 check="14"}
The points $A(1, 2)$, $B(4, 8)$ and $C(7, k)$ are collinear. Find $k$.
::: solution
$\overrightarrow{AB} = \begin{pmatrix} 3 \\ 6 \end{pmatrix}$ and $\overrightarrow{BC} = \begin{pmatrix} 3 \\ k - 8 \end{pmatrix}$. They share $B$, so the points are collinear exactly when $\overrightarrow{BC}$ is a multiple of $\overrightarrow{AB}$. The first components are equal, so the multiple is $1$, and $k - 8 = 6$, giving $k = 14$.
:::
:::

::: exercise The section formula {level=2}
$\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$. $P$ lies on $AB$ with $AP : PB = 2 : 3$. Find $\overrightarrow{OP}$.
::: solution
$\overrightarrow{OP} = \mathbf{a} + \tfrac25(\mathbf{b} - \mathbf{a}) = \tfrac35\mathbf{a} + \tfrac25\mathbf{b}$.
:::
:::

::: exercise A line parallel to a side {level=2 check="3"}
$\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$. $P$ lies on $OA$ with $OP : PA = 1 : 2$ and $Q$ lies on $OB$ with $OQ : QB = 1 : 2$. Show that $PQ$ is parallel to $AB$, and find $\dfrac{AB}{PQ}$.
::: solution
$\overrightarrow{OP} = \tfrac13\mathbf{a}$ and $\overrightarrow{OQ} = \tfrac13\mathbf{b}$, so $\overrightarrow{PQ} = \tfrac13\mathbf{b} - \tfrac13\mathbf{a} = \tfrac13(\mathbf{b} - \mathbf{a}) = \tfrac13\overrightarrow{AB}$. So $PQ \parallel AB$ and $\dfrac{AB}{PQ} = 3$.
:::
:::

::: exercise Three points on a line {level=2 check="3"}
$\overrightarrow{OA} = \mathbf{a}$, $\overrightarrow{OB} = \mathbf{b}$ and $\overrightarrow{OC} = 3\mathbf{b} - 2\mathbf{a}$. Prove that $A$, $B$ and $C$ are collinear, and find $\dfrac{AC}{AB}$.
::: hint
Find $\overrightarrow{AB}$ and $\overrightarrow{AC}$. Which point do they share?
:::
::: solution
$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$ and $\overrightarrow{AC} = 3\mathbf{b} - 2\mathbf{a} - \mathbf{a} = 3\mathbf{b} - 3\mathbf{a} = 3(\mathbf{b} - \mathbf{a}) = 3\,\overrightarrow{AB}$. The vectors are parallel and share the point $A$, so $A$, $B$ and $C$ are collinear, and $\dfrac{AC}{AB} = 3$: $C$ is on the line beyond $B$, with $AB : BC = 1 : 2$.
:::
:::

::: exercise Equating coefficients {level=2}
$\mathbf{a}$ and $\mathbf{b}$ are non-zero and not parallel, and $(\lambda + 1)\mathbf{a} + 2\mathbf{b} = 3\mathbf{a} + (\mu - 1)\mathbf{b}$. Find $\lambda$ and $\mu$.
::: solution
Equating coefficients of $\mathbf{a}$: $\lambda + 1 = 3$, so $\lambda = 2$. Equating coefficients of $\mathbf{b}$: $2 = \mu - 1$, so $\mu = 3$.
:::
:::

::: exercise A trapezium {level=2}
$OABC$ is a quadrilateral with $\overrightarrow{OA} = \mathbf{a}$, $\overrightarrow{OC} = \mathbf{c}$ and $\overrightarrow{CB} = 2\mathbf{a}$. $M$ is the midpoint of $AB$. Find $\overrightarrow{OM}$ and show that $\overrightarrow{OM}$ is not parallel to $\overrightarrow{AB}$ unless $\mathbf{a}$ and $\mathbf{c}$ are parallel.
::: solution
$\overrightarrow{OB} = \overrightarrow{OC} + \overrightarrow{CB} = \mathbf{c} + 2\mathbf{a}$, so $\overrightarrow{AB} = \mathbf{c} + 2\mathbf{a} - \mathbf{a} = \mathbf{a} + \mathbf{c}$ and

$$
\overrightarrow{OM} = \mathbf{a} + \tfrac12(\mathbf{a} + \mathbf{c}) = \tfrac32\mathbf{a} + \tfrac12\mathbf{c}.
$$

If $\overrightarrow{OM} = k\,\overrightarrow{AB}$, then $\tfrac32\mathbf{a} + \tfrac12\mathbf{c} = k\mathbf{a} + k\mathbf{c}$. If $\mathbf{a}$ and $\mathbf{c}$ are not parallel, equating coefficients gives $k = \tfrac32$ and $k = \tfrac12$, which is impossible. So $OM$ is not parallel to $AB$.
:::
:::

::: exercise Where two lines cross {level=3 check="3"}
$OAB$ is a triangle with $\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OB} = \mathbf{b}$. $P$ is the midpoint of $OA$, and $Q$ lies on $AB$ with $AQ : QB = 2 : 1$. The lines $OQ$ and $BP$ cross at $X$. Find the ratio $OX : XQ$ in the form $k : 1$, and give $k$.
::: hint
Write $\overrightarrow{OX} = \lambda\,\overrightarrow{OQ}$ and also $\overrightarrow{OX} = \mathbf{b} + \mu\,\overrightarrow{BP}$.
:::
::: solution
$\overrightarrow{OQ} = \mathbf{a} + \tfrac23(\mathbf{b} - \mathbf{a}) = \tfrac13\mathbf{a} + \tfrac23\mathbf{b}$ and $\overrightarrow{BP} = \tfrac12\mathbf{a} - \mathbf{b}$.

On $OQ$: $\overrightarrow{OX} = \tfrac{\lambda}{3}\mathbf{a} + \tfrac{2\lambda}{3}\mathbf{b}$. On $BP$: $\overrightarrow{OX} = \mathbf{b} + \mu\left(\tfrac12\mathbf{a} - \mathbf{b}\right) = \tfrac{\mu}{2}\mathbf{a} + (1 - \mu)\mathbf{b}$.

Equating coefficients: $\tfrac{\lambda}{3} = \tfrac{\mu}{2}$ and $\tfrac{2\lambda}{3} = 1 - \mu$. The first gives $\mu = \tfrac{2\lambda}{3}$, so $\tfrac{2\lambda}{3} = 1 - \tfrac{2\lambda}{3}$, $\tfrac{4\lambda}{3} = 1$ and $\lambda = \tfrac34$. So $X$ is $\tfrac34$ of the way from $O$ to $Q$: $OX : XQ = 3 : 1$, and $k = 3$.
:::
:::

::: exercise The centroid {level=3}
$A$, $B$, $C$ have position vectors $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$. The **medians** of triangle $ABC$ are the lines from each vertex to the midpoint of the opposite side. Show that the point $G$ with position vector $\tfrac13(\mathbf{a} + \mathbf{b} + \mathbf{c})$ lies on all three medians and divides each of them in the ratio $2 : 1$ from the vertex.
::: hint
Let $L$ be the midpoint of $BC$. Find the point $\tfrac23$ of the way from $A$ to $L$.
:::
::: solution
The midpoint of $BC$ is $L$ with $\mathbf{l} = \tfrac12(\mathbf{b} + \mathbf{c})$. The point dividing $AL$ in the ratio $2 : 1$ has position vector, by the section formula,

$$
\frac{1 \cdot \mathbf{a} + 2\,\mathbf{l}}{3} = \frac{\mathbf{a} + \mathbf{b} + \mathbf{c}}{3},
$$

which is $G$. The expression $\tfrac13(\mathbf{a} + \mathbf{b} + \mathbf{c})$ does not change if we swap the roles of $A$, $B$ and $C$, so the same calculation for the medians from $B$ and from $C$ gives the same point $G$. Hence all three medians pass through $G$, and $G$ divides each one in the ratio $2 : 1$ from the vertex. $G$ is called the **centroid** of the triangle.
:::
:::

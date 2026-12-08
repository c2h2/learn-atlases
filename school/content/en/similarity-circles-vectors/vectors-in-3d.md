A drone takes off from a field, flies $30$ m east, $40$ m north and climbs $120$ m. How far is it from where it started, in a straight line? On a flat map two numbers fix a position, but the drone lives in space, and space needs three. The good news is that almost everything you know about vectors in the plane carries over to three dimensions with one extra component — and the one genuinely new calculation, the length of a vector, comes from using Pythagoras' theorem twice.

In this lesson we set up coordinates in space, write vectors with three components and with the unit vectors $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$, find magnitudes and distances, use position vectors to test for parallel lines and collinear points, and find the angles a vector makes with the axes. (The drone, by the way, is $130$ m from its starting point.)

## Coordinates in space

::: definition Three-dimensional coordinates {#def-3d}
Choose a point $O$, the **origin**, and three axes through it, each at right angles to the other two: the $x$-axis, the $y$-axis and the $z$-axis. A point $P$ has **coordinates** $(x, y, z)$ if it is reached from $O$ by moving $x$ units parallel to the $x$-axis, $y$ units parallel to the $y$-axis and $z$ units parallel to the $z$-axis.
:::

Picture the corner of a room: the $x$- and $y$-axes run along the bottom of two walls and the $z$-axis runs straight up the corner. The axes are always drawn as a **right-handed** set: if the fingers of your right hand curl from the positive $x$-axis towards the positive $y$-axis, your thumb points along the positive $z$-axis.

Each pair of axes spans a flat **coordinate plane**: the $xy$-plane (where $z = 0$, the floor), the $xz$-plane ($y = 0$) and the $yz$-plane ($x = 0$).

::: intuition Drawing space on flat paper
A page has only two dimensions, so three-dimensional diagrams are always a compromise. The usual one draws the $y$-axis across the page, the $z$-axis straight up and the $x$-axis slanting down towards you at an angle, with lengths along it shortened a little. Parallel lines in space stay parallel in the drawing, so a cuboid looks like a box, but right angles and lengths are distorted: the angle between the $x$- and $y$-axes on the page is not $90^\circ$. That is why in three dimensions you must **calculate** lengths and angles from the components rather than measure them on the diagram. To place the point $(2, 3, 4)$, walk $2$ along the slanted $x$-direction, then $3$ across, then $4$ up — exactly like reading a column vector from top to bottom.
:::

## Vectors with three components

::: definition Vectors in three dimensions {#def-3d-vectors}
A vector in three dimensions is written as a column vector with three components, or with the **unit vectors** $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ along the three axes:

$$
\begin{pmatrix} x \\ y \\ z \end{pmatrix} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}, \qquad \mathbf{i} = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix},\ \mathbf{j} = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix},\ \mathbf{k} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}.
$$

The point $P(x, y, z)$ has **position vector** $\overrightarrow{OP} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$.
:::

Addition, subtraction and multiplication by a scalar work exactly as in [[similarity-circles-vectors/vectors]], component by component. All the rules from the plane still hold: the triangle law, $\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$, the section formula and equating coefficients from [[similarity-circles-vectors/vector-geometry]]. Vectors are **parallel** if one is a scalar multiple of the other.

::: example Combining vectors in space {#ex-combine}
$\mathbf{a} = 2\mathbf{i} - \mathbf{j} + 4\mathbf{k}$ and $\mathbf{b} = -\mathbf{i} + 3\mathbf{j} + 2\mathbf{k}$. Find $3\mathbf{a} - 2\mathbf{b}$.
::: solution
Work component by component:

$$
3\mathbf{a} - 2\mathbf{b} = (6\mathbf{i} - 3\mathbf{j} + 12\mathbf{k}) - (-2\mathbf{i} + 6\mathbf{j} + 4\mathbf{k}) = 8\mathbf{i} - 9\mathbf{j} + 8\mathbf{k}.
$$

As a column vector, $\begin{pmatrix} 8 \\ -9 \\ 8 \end{pmatrix}$.
:::
:::

::: warning A missing component is zero
A vector such as $3\mathbf{i} - 2\mathbf{k}$ has **no** $\mathbf{j}$ term, so its column vector is $\begin{pmatrix} 3 \\ 0 \\ -2 \end{pmatrix}$, not $\begin{pmatrix} 3 \\ -2 \end{pmatrix}$. When converting between the two forms, write all three components and put a $0$ in any gap; otherwise the $\mathbf{k}$ component slides into the $\mathbf{j}$ place and every later step is wrong.
:::

::: remark Why three unit vectors are enough
The vectors $\mathbf{i}$, $\mathbf{j}$ and $\mathbf{k}$ have length $1$ and are at right angles to each other, and every vector in space can be written in exactly one way as $x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$. This is the three-dimensional form of equating coefficients: if $x\mathbf{i} + y\mathbf{j} + z\mathbf{k} = x'\mathbf{i} + y'\mathbf{j} + z'\mathbf{k}$, then $x = x'$, $y = y'$ and $z = z'$. Two vectors are equal exactly when all three pairs of components are equal — which gives three equations from one vector equation, as in [[#ex-skew]] below.
:::

## Magnitude and distance

::: theorem Magnitude in three dimensions {#thm-magnitude-3d}
The magnitude of $\mathbf{a} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$ is

$$
|\mathbf{a}| = \sqrt{x^2 + y^2 + z^2}.
$$ {#eq-magnitude-3d}
:::

::: proof
Let $\mathbf{a} = \overrightarrow{OP}$ with $P = (x, y, z)$, and let $Q = (x, y, 0)$ be the point on the floor directly below (or above) $P$. In the $xy$-plane, $OQ$ is the hypotenuse of a right-angled triangle with sides $|x|$ and $|y|$, so by Pythagoras $OQ^2 = x^2 + y^2$.

The line $QP$ is vertical, parallel to the $z$-axis, with length $|z|$, and it is perpendicular to every line in the floor, in particular to $OQ$. So triangle $OQP$ has a right angle at $Q$, and by Pythagoras again

$$
OP^2 = OQ^2 + QP^2 = x^2 + y^2 + z^2.
$$

Taking the positive square root gives the result.
:::

::: widget polygon
points: 0,0; 3,0; 3,4
lengths: true
angles: true
caption: Step one of [[#thm-magnitude-3d]], on the floor: a box $3$ by $4$ has a floor diagonal of $\sqrt{3^2 + 4^2} = 5$. Drag the corners to change the box and watch the diagonal change.
:::

::: widget polygon
points: 0,0; 5,0; 5,12
lengths: true
angles: true
caption: Step two, standing up: the floor diagonal $5$ and the vertical edge $12$ form a second right-angled triangle, whose hypotenuse is the space diagonal of a $3 \times 4 \times 12$ box, $\sqrt{5^2 + 12^2} = 13 = \sqrt{3^2 + 4^2 + 12^2}$. The angle at the left corner, about $67.4^\circ$, is the angle between the space diagonal and the floor.
:::

The distance between two points is the magnitude of the vector joining them.

::: corollary Distance between two points {#cor-distance}
The distance between $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ is

$$
AB = |\mathbf{b} - \mathbf{a}| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}.
$$
:::

::: proof
$\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$ has components $x_2 - x_1$, $y_2 - y_1$, $z_2 - z_1$; apply [[#thm-magnitude-3d]].
:::

::: example A distance and a unit vector {#ex-distance}
$A$ is the point $(1, -2, 3)$ and $B$ is $(4, 2, 15)$. Find the distance $AB$ and the unit vector in the direction of $\overrightarrow{AB}$.
::: solution
$$
\overrightarrow{AB} = \begin{pmatrix} 4 - 1 \\ 2 - (-2) \\ 15 - 3 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \\ 12 \end{pmatrix}, \qquad AB = \sqrt{9 + 16 + 144} = \sqrt{169} = 13.
$$

The unit vector is $\dfrac{1}{13}(3\mathbf{i} + 4\mathbf{j} + 12\mathbf{k}) = \dfrac{3}{13}\mathbf{i} + \dfrac{4}{13}\mathbf{j} + \dfrac{12}{13}\mathbf{k}$. Check: $\dfrac{9 + 16 + 144}{169} = 1$.
:::
:::

The drone from the start of the lesson made the journey $30\mathbf{i} + 40\mathbf{j} + 120\mathbf{k}$ (in metres, with $\mathbf{i}$ east, $\mathbf{j}$ north and $\mathbf{k}$ up), and $\sqrt{30^2 + 40^2 + 120^2} = \sqrt{16\,900} = 130$ m.

::: quiz
What is the magnitude of $\mathbf{i} - 2\mathbf{j} + 2\mathbf{k}$?
- [ ] $1$
- [x] $3$
- [ ] $5$
- [ ] $9$
::: solution
$\sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{1 + 4 + 4} = \sqrt9 = 3$. Squaring makes the negative component positive; $9$ is the square of the magnitude, not the magnitude.
:::
:::

## Parallel vectors and collinear points

::: example Points on a line in space {#ex-collinear}
$A$, $B$ and $C$ are the points $(1, 2, 3)$, $(3, 5, 4)$ and $(7, 11, 6)$. Show that they are collinear and find $AB : BC$.
::: solution
$$
\overrightarrow{AB} = \begin{pmatrix} 2 \\ 3 \\ 1 \end{pmatrix}, \qquad \overrightarrow{BC} = \begin{pmatrix} 4 \\ 6 \\ 2 \end{pmatrix} = 2\begin{pmatrix} 2 \\ 3 \\ 1 \end{pmatrix} = 2\,\overrightarrow{AB}.
$$

The vectors are parallel and share the point $B$, so $A$, $B$, $C$ are collinear. Since $BC = 2\,AB$, the ratio is $AB : BC = 1 : 2$.
:::
:::

::: example Finding a missing component {#ex-parallel}
The vectors $\mathbf{u} = 6\mathbf{i} - 4\mathbf{j} + p\mathbf{k}$ and $\mathbf{v} = -3\mathbf{i} + 2\mathbf{j} + 5\mathbf{k}$ are parallel. Find $p$.
::: solution
$\mathbf{u} = \lambda\mathbf{v}$ for some $\lambda$. From the $\mathbf{i}$ components, $6 = -3\lambda$, so $\lambda = -2$. Check with the $\mathbf{j}$ components: $-4 = 2 \times (-2)$. ✓ Then the $\mathbf{k}$ components give $p = 5\lambda = -10$.
:::
:::

In three dimensions there is a new possibility: two lines can be neither parallel nor crossing. Think of a road on a bridge and a railway passing underneath at an angle — they never meet, but they are not parallel either. Such lines are called **skew**. So in space, "not parallel" does not mean "they meet", and the equations from equating coefficients may have no solution.

::: example Do these lines meet? {#ex-skew}
$A = (0, 0, 0)$ and $B = (1, 1, 0)$; $C = (0, 1, 1)$ and $D = (1, 0, 1)$. Show that the lines $AB$ and $CD$ are not parallel and do not meet. What changes if $C$ and $D$ are moved down to $(0, 1, 0)$ and $(1, 0, 0)$?
::: solution
$\overrightarrow{AB} = \mathbf{i} + \mathbf{j}$ and $\overrightarrow{CD} = \mathbf{i} - \mathbf{j}$. Neither is a multiple of the other (the ratios of the $\mathbf{i}$ and $\mathbf{j}$ components are $1$ and $-1$), so the lines are not parallel.

A point on line $AB$ has position vector $\mathbf{a} + s\,\overrightarrow{AB} = s\mathbf{i} + s\mathbf{j}$, and a point on line $CD$ has position vector $\mathbf{c} + t\,\overrightarrow{CD} = t\mathbf{i} + (1 - t)\mathbf{j} + \mathbf{k}$. If the lines met, the $\mathbf{k}$ components would be equal: $0 = 1$, which is impossible. So the lines do not meet: they are skew. Line $AB$ lies in the floor $z = 0$, while line $CD$ runs across at height $1$ above it, in a different direction.

With $C = (0, 1, 0)$ and $D = (1, 0, 0)$, the second line becomes $t\mathbf{i} + (1 - t)\mathbf{j}$. Equating components: $s = t$ and $s = 1 - t$, and the $\mathbf{k}$ components are both $0$. So $s = t = \tfrac12$, and the lines cross at $\left(\tfrac12, \tfrac12, 0\right)$. In three dimensions there are **three** equations for the two unknowns $s$ and $t$: solve two of them and check the third. If the check fails, the lines are skew.
:::
:::

::: example The midpoint and the centroid {#ex-midpoint}
$A(2, -1, 5)$, $B(4, 3, -1)$ and $C(0, 4, 2)$ are the vertices of a triangle. Find the midpoint $M$ of $BC$ and the length of the median $AM$.
::: solution
By the section formula, $\overrightarrow{OM} = \tfrac12(\mathbf{b} + \mathbf{c}) = \tfrac12\begin{pmatrix} 4 \\ 7 \\ 1 \end{pmatrix}$, so $M = (2, 3.5, 0.5)$. Then

$$
\overrightarrow{AM} = \begin{pmatrix} 0 \\ 4.5 \\ -4.5 \end{pmatrix}, \qquad AM = \sqrt{0 + 20.25 + 20.25} = \sqrt{40.5} = \frac{9}{\sqrt2} = \frac{9\sqrt2}{2} \approx 6.36.
$$
:::
:::

## Angles with the axes

The direction of a vector in space is described by the three angles it makes with the positive $x$-, $y$- and $z$-axes.

::: theorem Angle between a vector and an axis {#thm-axis-angle}
If the vector $\mathbf{a} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$ makes angles $\alpha$, $\beta$, $\gamma$ (between $0^\circ$ and $180^\circ$) with the positive $x$-, $y$- and $z$-axes, then

$$
\cos\alpha = \frac{x}{|\mathbf{a}|}, \qquad \cos\beta = \frac{y}{|\mathbf{a}|}, \qquad \cos\gamma = \frac{z}{|\mathbf{a}|}.
$$ {#eq-direction-cosines}
:::

::: proof
Let $\mathbf{a} = \overrightarrow{OP}$ with $P = (x, y, z)$, and suppose first that $x > 0$. Drop a perpendicular from $P$ to the $x$-axis; it meets the axis at $N = (x, 0, 0)$, because $\overrightarrow{NP} = y\mathbf{j} + z\mathbf{k}$ has no $\mathbf{i}$ component and so is perpendicular to the $x$-axis. Triangle $ONP$ has a right angle at $N$, hypotenuse $OP = |\mathbf{a}|$ and the side $ON = x$ adjacent to the angle $\alpha$ at $O$. So $\cos\alpha = \dfrac{x}{|\mathbf{a}|}$ (SOHCAHTOA).

If $x < 0$, the angle between $\mathbf{a}$ and the *negative* $x$-axis is $180^\circ - \alpha$, and the same triangle gives $\cos(180^\circ - \alpha) = \dfrac{-x}{|\mathbf{a}|}$; since $\cos(180^\circ - \alpha) = -\cos\alpha$ ([[trigonometry/trig-graphs]]), again $\cos\alpha = \dfrac{x}{|\mathbf{a}|}$. If $x = 0$, the vector is perpendicular to the $x$-axis, $\alpha = 90^\circ$ and both sides are $0$. The other two axes are the same.
:::

::: widget projection
u: 1,0
v: 2,3
caption: Look at the flat plane that contains the vector and the $x$-axis. The shadow of the vector on the axis, its projection, has length $|\mathbf{a}|\cos\alpha$, and this shadow is exactly the $x$-component. Drag $\mathbf{v}$: when it leans back past the vertical, the shadow points the other way and the cosine is negative.
:::

::: example Angles with the axes {#ex-angles}
Find the angles between $\mathbf{a} = 2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}$ and each of the three axes.
::: solution
$|\mathbf{a}| = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$. By [[#thm-axis-angle]],

$$
\alpha = \cos^{-1}\left(\frac27\right) = 73.4^\circ, \qquad \beta = \cos^{-1}\left(-\frac37\right) = 115.4^\circ, \qquad \gamma = \cos^{-1}\left(\frac67\right) = 31.0^\circ,
$$

each to $1$ decimal place. The angle with the $y$-axis is obtuse because the $\mathbf{j}$ component is negative: the vector leans away from the positive $y$-direction.
:::
:::

::: warning Use cos, not tan
In the plane, the direction of $x\mathbf{i} + y\mathbf{j}$ came from $\tan\theta = \dfrac{y}{x}$. In space that shortcut fails: $\tan^{-1}\left(\dfrac{6}{2}\right)$ is the angle in the $xz$-plane of the vector $2\mathbf{i} + 6\mathbf{k}$, not of $2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}$. The angle with an axis must use the full magnitude: $\cos\alpha = \dfrac{x}{|\mathbf{a}|}$.
:::

::: quiz
A vector has a positive $\mathbf{i}$ component, a negative $\mathbf{j}$ component and a zero $\mathbf{k}$ component. What can you say about its angle $\gamma$ with the $z$-axis?
- [ ] $\gamma = 0^\circ$
- [ ] $\gamma$ is acute
- [x] $\gamma = 90^\circ$
- [ ] $\gamma$ is obtuse
::: solution
$\cos\gamma = \dfrac{0}{|\mathbf{a}|} = 0$, so $\gamma = 90^\circ$. A vector with no $\mathbf{k}$ component lies flat, parallel to the floor, and is perpendicular to the vertical $z$-axis whatever its other components are.
:::
:::

## Problems in a cuboid

Many exam questions place a cuboid with one corner at the origin and its edges along the axes. Then every corner has simple coordinates, and lengths and angles inside the box follow from the formulas above.

::: example The diagonal of a box {#ex-cuboid}
A cuboid $OABCDEFG$ has $O$ at the origin, $A = (3, 0, 0)$, $C = (0, 4, 0)$ and $D = (0, 0, 12)$, so its base $OABC$ lies in the floor and $D$ is directly above $O$; $F$ is the corner directly above $B$. Find the position vector of $F$, the length of the space diagonal $OF$, and the angle between $OF$ and the floor.
::: solution
$B$ is the fourth corner of the base rectangle, $\overrightarrow{OB} = \overrightarrow{OA} + \overrightarrow{OC} = 3\mathbf{i} + 4\mathbf{j}$, and $F$ is $12$ above it, so $\overrightarrow{OF} = 3\mathbf{i} + 4\mathbf{j} + 12\mathbf{k}$. Its length is

$$
OF = \sqrt{9 + 16 + 144} = \sqrt{169} = 13.
$$

The angle $\theta$ between $OF$ and the floor is the angle $FOB$ in the right-angled triangle $OBF$: $OB = 5$ along the floor, $BF = 12$ straight up. So $\tan\theta = \dfrac{12}{5}$ and $\theta = \tan^{-1}(2.4) = 67.4^\circ$. Equivalently, the angle with the vertical $z$-axis is $\gamma = \cos^{-1}\left(\dfrac{12}{13}\right) = 22.6^\circ$, and $90^\circ - 22.6^\circ = 67.4^\circ$.
:::
:::

The angle between a line and a **plane** is the angle between the line and its shadow (projection) on the plane, here $OF$ and $OB$; it is never the angle with some other line drawn in the plane. Questions about lines in pyramids and prisms are handled the same way as in [[trigonometry/exact-values]].

## Triangles in space

Three points in space always lie in one flat plane, so the methods of [[trigonometry/sine-and-cosine-rules]] work for triangles in space once the side lengths have been found with [[#cor-distance]].

::: example An angle in a triangle in space {#ex-triangle}
$A(1, 0, 2)$, $B(3, 2, 3)$ and $C(-1, 4, 6)$ are the vertices of a triangle. Find the angle $BAC$ and the area of the triangle.
::: solution
The sides:

$$
\overrightarrow{AB} = \begin{pmatrix} 2 \\ 2 \\ 1 \end{pmatrix},\ AB = 3; \qquad \overrightarrow{AC} = \begin{pmatrix} -2 \\ 4 \\ 4 \end{pmatrix},\ AC = 6; \qquad \overrightarrow{BC} = \begin{pmatrix} -4 \\ 2 \\ 3 \end{pmatrix},\ BC = \sqrt{29}.
$$

By the cosine rule,

$$
\cos A = \frac{AB^2 + AC^2 - BC^2}{2 \cdot AB \cdot AC} = \frac{9 + 36 - 29}{36} = \frac{16}{36} = \frac49,
$$

so $\angle BAC = \cos^{-1}\left(\dfrac49\right) = 63.6^\circ$. For the area, $\sin A = \sqrt{1 - \dfrac{16}{81}} = \dfrac{\sqrt{65}}{9}$, so

$$
\text{area} = \tfrac12 \cdot AB \cdot AC \cdot \sin A = \tfrac12 \cdot 3 \cdot 6 \cdot \frac{\sqrt{65}}{9} = \sqrt{65} \approx 8.06.
$$
:::
:::

::: application Forces in three dimensions
A small drone of mass $2$ kg is acted on by three forces (in newtons): its rotors' thrust $(\mathbf{i} + 4\mathbf{j} + 23.6\mathbf{k})$, its weight $-19.6\mathbf{k}$ and a gust of wind $(-\mathbf{i} + 0\mathbf{j} + 2\mathbf{k})$. The resultant is $(0\mathbf{i} + 4\mathbf{j} + 6\mathbf{k})$ N, of magnitude $\sqrt{16 + 36} = \sqrt{52} \approx 7.21$ N. By Newton's second law, force = mass × acceleration, the drone accelerates at $\dfrac{1}{2}(4\mathbf{j} + 6\mathbf{k}) = 2\mathbf{j} + 3\mathbf{k}$ m/s², about $3.61$ m/s², forwards and upwards. Engineers who control drones, aircraft and satellites do this kind of vector arithmetic continuously ([[mechanics/forces-and-newtons-laws]]).
:::

::: history
The letters $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ come from William Rowan Hamilton. For years he had tried to multiply triples of numbers the way complex numbers multiply pairs. On $16$ October $1843$, walking along the Royal Canal in Dublin, he saw that it worked with four numbers instead, and carved the rule $i^2 = j^2 = k^2 = ijk = -1$ into the stone of Brougham Bridge. In his **quaternions** $a + bi + cj + dk$, the part $bi + cj + dk$ was what he called the *vector* part. Later, Gibbs and Heaviside kept the three units $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ for the directions of space and dropped the rest, which gave the notation of this lesson.
:::

## Where this leads

Vectors in three dimensions are the language of mechanics, where positions, velocities and forces all live in space ([[mechanics/kinematics]]). Next steps beyond school are the **scalar product**, which finds the angle between any two vectors directly, and the **vector equation of a line**, $\mathbf{r} = \mathbf{a} + t\mathbf{d}$, which you have already met in disguise in the section formula. At university, vectors with any number of components are the subject of linear algebra.

::: summary
- A point in space has coordinates $(x, y, z)$ and position vector $x\mathbf{i} + y\mathbf{j} + z\mathbf{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}$.
- Add, subtract and scale component by component; all the rules from two dimensions still hold.
- Magnitude: $|x\mathbf{i} + y\mathbf{j} + z\mathbf{k}| = \sqrt{x^2 + y^2 + z^2}$, from Pythagoras used twice.
- Distance: $AB = |\mathbf{b} - \mathbf{a}|$.
- Parallel means a scalar multiple; collinear means parallel with a shared point. Lines in space can also be **skew**.
- The angle with the $x$-axis satisfies $\cos\alpha = \dfrac{x}{|\mathbf{a}|}$, and similarly for the $y$- and $z$-axes.
- For triangles in space, find the sides as distances and use the cosine rule.
:::

## Exercises

::: exercise A magnitude {level=1 check="7"}
Find $|2\mathbf{i} - 3\mathbf{j} + 6\mathbf{k}|$.
::: solution
$\sqrt{2^2 + (-3)^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$.
:::
:::

::: exercise Combining vectors {level=1}
$\mathbf{a} = \begin{pmatrix} 1 \\ -2 \\ 4 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 3 \\ 0 \\ -1 \end{pmatrix}$. Find $3\mathbf{a} - 2\mathbf{b}$, as a column vector and with $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$.
::: solution
$3\mathbf{a} - 2\mathbf{b} = \begin{pmatrix} 3 \\ -6 \\ 12 \end{pmatrix} - \begin{pmatrix} 6 \\ 0 \\ -2 \end{pmatrix} = \begin{pmatrix} -3 \\ -6 \\ 14 \end{pmatrix} = -3\mathbf{i} - 6\mathbf{j} + 14\mathbf{k}$.
:::
:::

::: exercise A distance {level=1 check="sqrt(61)"}
Find the exact distance between the points $(2, -1, 5)$ and $(-4, 3, 8)$.
::: solution
The vector between them is $\begin{pmatrix} -6 \\ 4 \\ 3 \end{pmatrix}$, so the distance is $\sqrt{36 + 16 + 9} = \sqrt{61} \approx 7.81$.
:::
:::

::: exercise A missing component {level=2 check="4"}
The vector $p\mathbf{i} + 2\mathbf{j} - 4\mathbf{k}$ has magnitude $6$, and $p > 0$. Find $p$.
::: solution
$p^2 + 4 + 16 = 36$, so $p^2 = 16$ and $p = 4$ (since $p > 0$).
:::
:::

::: exercise The angle with the vertical {level=2 check="54.7"}
Find the angle between the vector $\mathbf{i} + \mathbf{j} + \mathbf{k}$ and the $z$-axis, in degrees to $1$ decimal place.
::: solution
$|\mathbf{i} + \mathbf{j} + \mathbf{k}| = \sqrt3$, so $\cos\gamma = \dfrac{1}{\sqrt3}$ and $\gamma = \cos^{-1}\left(\dfrac{1}{\sqrt3}\right) = 54.735\ldots^\circ \approx 54.7^\circ$. This is the angle between the space diagonal of a cube and an edge.
:::
:::

::: exercise Parallel vectors {level=2 check="-10"}
The vectors $9\mathbf{i} - 6\mathbf{j} + k\mathbf{k}$ and $-3\mathbf{i} + 2\mathbf{j} + \tfrac{10}{3}\mathbf{k}$ are parallel. Find $k$.
::: solution
The $\mathbf{i}$ components give the multiple: $9 = -3\lambda$, so $\lambda = -3$; check $-6 = 2 \times (-3)$. ✓ Then $k = -3 \times \tfrac{10}{3} = -10$.
:::
:::

::: exercise A diagonal and the floor {level=2 check="59.0"}
A cuboid has edges $2$ cm, $3$ cm and $6$ cm, with the $6$ cm edges vertical. Find the length of a space diagonal and the angle it makes with the base, in degrees to $1$ decimal place.
::: hint
Put one corner at the origin, so that the opposite corner is $(2, 3, 6)$.
:::
::: solution
The space diagonal is $2\mathbf{i} + 3\mathbf{j} + 6\mathbf{k}$, of length $\sqrt{4 + 9 + 36} = 7$ cm. Its shadow on the base is the base diagonal, of length $\sqrt{4 + 9} = \sqrt{13}$ cm, and the height is $6$ cm. So the angle $\theta$ with the base satisfies $\tan\theta = \dfrac{6}{\sqrt{13}}$, giving $\theta = 58.997\ldots^\circ \approx 59.0^\circ$. (Or: $\sin\theta = \dfrac67$, which gives the same angle.)
:::
:::

::: exercise Collinear points in space {level=2}
The points $A(2, 1, -3)$, $B(5, 3, -2)$ and $C(11, p, q)$ are collinear. Find $p$ and $q$.
::: solution
$\overrightarrow{AB} = \begin{pmatrix} 3 \\ 2 \\ 1 \end{pmatrix}$ and $\overrightarrow{AC} = \begin{pmatrix} 9 \\ p - 1 \\ q + 3 \end{pmatrix}$. They share $A$, so the points are collinear when $\overrightarrow{AC} = \lambda\,\overrightarrow{AB}$. The first components give $\lambda = 3$, so $p - 1 = 6$ and $q + 3 = 3$: $p = 7$ and $q = 0$.
:::
:::

::: exercise The area of a triangle in space {level=3 check="4*sqrt(5)"}
$P(2, 1, 1)$, $Q(4, 3, 2)$ and $R(6, -3, 3)$ are the vertices of a triangle. Find the exact area of the triangle.
::: hint
Find the three side lengths, then $\cos P$ with the cosine rule, then $\sin P$.
:::
::: solution
$\overrightarrow{PQ} = \begin{pmatrix} 2 \\ 2 \\ 1 \end{pmatrix}$, so $PQ = 3$; $\overrightarrow{PR} = \begin{pmatrix} 4 \\ -4 \\ 2 \end{pmatrix}$, so $PR = 6$; $\overrightarrow{QR} = \begin{pmatrix} 2 \\ -6 \\ 1 \end{pmatrix}$, so $QR = \sqrt{41}$. By the cosine rule,

$$
\cos P = \frac{9 + 36 - 41}{2 \times 3 \times 6} = \frac{4}{36} = \frac19, \qquad \sin P = \sqrt{1 - \frac{1}{81}} = \frac{\sqrt{80}}{9} = \frac{4\sqrt5}{9}.
$$

The area is $\tfrac12 \times 3 \times 6 \times \dfrac{4\sqrt5}{9} = 4\sqrt5 \approx 8.94$.
:::
:::

::: exercise The centroid {level=3 check="sqrt(17)"}
A triangle has vertices $(1, 2, 3)$, $(3, -1, 4)$ and $(5, 5, -1)$. Its centroid $G$ has position vector $\tfrac13(\mathbf{a} + \mathbf{b} + \mathbf{c})$ (see [[similarity-circles-vectors/vector-geometry]]). Find the exact distance of $G$ from the origin.
::: solution
$\mathbf{a} + \mathbf{b} + \mathbf{c} = \begin{pmatrix} 9 \\ 6 \\ 6 \end{pmatrix}$, so $G = (3, 2, 2)$ and $OG = \sqrt{9 + 4 + 4} = \sqrt{17} \approx 4.12$.
:::
:::

::: exercise Three angles {level=3}
A non-zero vector makes angles $\alpha$, $\beta$, $\gamma$ with the positive $x$-, $y$- and $z$-axes. Prove that $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$. Can a vector make an angle of $45^\circ$ with all three axes?
::: hint
Use [[#thm-axis-angle]] and the formula for the magnitude.
:::
::: solution
Let the vector be $x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$ with magnitude $r = \sqrt{x^2 + y^2 + z^2} > 0$. By [[#thm-axis-angle]],

$$
\cos^2\alpha + \cos^2\beta + \cos^2\gamma = \frac{x^2}{r^2} + \frac{y^2}{r^2} + \frac{z^2}{r^2} = \frac{x^2 + y^2 + z^2}{r^2} = \frac{r^2}{r^2} = 1.
$$

If all three angles were $45^\circ$, the sum would be $3 \times \left(\dfrac{1}{\sqrt2}\right)^2 = \dfrac32 \ne 1$. So no vector makes $45^\circ$ with all three axes. (The vector $\mathbf{i} + \mathbf{j} + \mathbf{k}$, which makes equal angles with all three, makes $54.7^\circ$ with each.)
:::
:::

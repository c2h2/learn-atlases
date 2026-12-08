A ship's captain is told: "Sail $30$ km." That is not enough to find the next port — $30$ km in which direction? A temperature of $30^\circ$C needs no direction, but a journey, a wind, a force or a velocity does. Quantities that have both a size and a direction are called **vectors**, and they are among the most useful objects in mathematics and physics.

In this lesson we describe vectors with column vectors, learn to add, subtract and scale them, measure their size and direction, and meet position vectors, which connect vectors with coordinates. In [[similarity-circles-vectors/vector-geometry]] these tools will prove geometric facts with very little effort.

## What a vector is

You have already used vectors without the name: in [[geometric-reasoning/transformations]] a translation was described by a column vector such as $\begin{pmatrix} 3 \\ -1 \end{pmatrix}$, "3 right and 1 down".

::: definition Vector and scalar {#def-vector}
A **vector** is a quantity with a **magnitude** (size) and a **direction**. A quantity with magnitude only, such as a mass, a length or a temperature, is a **scalar**.

A vector is drawn as an arrow: its length shows the magnitude and the arrow shows the direction. The vector from point $A$ to point $B$ is written $\overrightarrow{AB}$. A single vector is written in bold, $\mathbf{a}$, in print, and underlined, $\underline{a}$, by hand.
:::

::: remark Pairs of words in physics
Several everyday words come in pairs, a scalar and a vector. **Distance** is a scalar (how far you travelled); **displacement** is a vector (how far, and in which direction, you ended up from the start). Walk once round a $400$ m running track and your distance is $400$ m, but your displacement is $\mathbf{0}$. In the same way **speed** is a scalar and **velocity** a vector: a car going round a roundabout at a steady $30$ km/h has constant speed, but its velocity changes all the time, because its direction does. Mass is a scalar, while weight, a force, is a vector pointing down.
:::

The position of an arrow does not matter, only its length and direction. Two arrows that are equally long and point the same way represent the **same vector**, wherever they are drawn. So the opposite sides of a parallelogram $ABCD$ give $\overrightarrow{AB} = \overrightarrow{DC}$.

::: definition Column vectors and components {#def-column}
In the coordinate plane, a vector that moves $x$ units in the $x$-direction and $y$ units in the $y$-direction is written as the **column vector**

$$
\mathbf{a} = \begin{pmatrix} x \\ y \end{pmatrix}.
$$

The numbers $x$ and $y$ are its **components**. The **zero vector** $\mathbf{0} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ has magnitude $0$ and no direction. The vector $-\mathbf{a} = \begin{pmatrix} -x \\ -y \end{pmatrix}$ has the same magnitude as $\mathbf{a}$ and the opposite direction; for example $\overrightarrow{BA} = -\overrightarrow{AB}$.
:::

::: widget projection
u: 1,0
v: 3,2
caption: The vector $\mathbf{v} = \begin{pmatrix} 3 \\ 2 \end{pmatrix}$ and the unit vector $\mathbf{u}$ along the $x$-axis. The figure splits $\mathbf{v}$ into a part along the $x$-axis, of length $3$, and a part at right angles to it, of length $2$: these are its components. Drag the tip of $\mathbf{v}$ and watch both parts change.
:::

## Adding and subtracting vectors

If you walk $\overrightarrow{AB}$ and then $\overrightarrow{BC}$, you end up where the single journey $\overrightarrow{AC}$ would take you. This is how vectors are added.

::: definition Vector addition {#def-add}
The sum $\mathbf{a} + \mathbf{b}$ is the vector found by placing the start of $\mathbf{b}$ at the end of $\mathbf{a}$ and going from the start of $\mathbf{a}$ to the end of $\mathbf{b}$ (the **triangle law**):

$$
\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}.
$$ {#eq-triangle-law}

In components, add the matching components: $\begin{pmatrix} a_1 \\ a_2 \end{pmatrix} + \begin{pmatrix} b_1 \\ b_2 \end{pmatrix} = \begin{pmatrix} a_1 + b_1 \\ a_2 + b_2 \end{pmatrix}$. Subtraction means adding the negative: $\mathbf{a} - \mathbf{b} = \mathbf{a} + (-\mathbf{b})$.
:::

The sum of two or more vectors is often called the **resultant**.

::: intuition Vectors as journeys
Think of every vector as a journey, and of $+$ as "and then". $\mathbf{a} + \mathbf{b}$ is "do journey $\mathbf{a}$, and then journey $\mathbf{b}$". $-\mathbf{b}$ is journey $\mathbf{b}$ walked backwards, so $\mathbf{a} - \mathbf{b}$ is "do $\mathbf{a}$, then walk $\mathbf{b}$ backwards". If $\mathbf{a}$ and $\mathbf{b}$ are drawn from the same point, $\mathbf{a} - \mathbf{b}$ is the arrow from the tip of $\mathbf{b}$ to the tip of $\mathbf{a}$: start at the tip of $\mathbf{b}$, walk back along $\mathbf{b}$ to the common start, then out along $\mathbf{a}$. This one picture explains [[#thm-ab]] below, and nearly every step of the vector proofs in the next lesson.
:::

::: remark Why components are added separately
Moving $3$ units right and then $2$ units up gets you to the same place as moving $2$ up and then $3$ right: movements in the $x$-direction and in the $y$-direction do not interfere with each other. That is why the $x$-components of two vectors simply add, and the $y$-components simply add, and why the two rules in [[#def-add]] — the triangle law for arrows and adding components for column vectors — always give the same answer.
:::

::: theorem Order does not matter {#thm-commute}
For all vectors $\mathbf{a}$ and $\mathbf{b}$, $\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$. If $\mathbf{a}$ and $\mathbf{b}$ are drawn from the same point, their sum is the diagonal of the parallelogram they span (the **parallelogram law**).
:::

::: proof
In components, $\mathbf{a} + \mathbf{b} = \begin{pmatrix} a_1 + b_1 \\ a_2 + b_2 \end{pmatrix}$ and $\mathbf{b} + \mathbf{a} = \begin{pmatrix} b_1 + a_1 \\ b_2 + a_2 \end{pmatrix}$, and these are equal because addition of numbers does not depend on order.

For the picture, let $\overrightarrow{OA} = \mathbf{a}$ and $\overrightarrow{OC} = \mathbf{b}$, and complete the parallelogram $OABC$. Opposite sides of a parallelogram are equal and parallel, so $\overrightarrow{AB} = \overrightarrow{OC} = \mathbf{b}$ and $\overrightarrow{CB} = \overrightarrow{OA} = \mathbf{a}$. By the triangle law, $\overrightarrow{OB} = \mathbf{a} + \mathbf{b}$ (going via $A$) and $\overrightarrow{OB} = \mathbf{b} + \mathbf{a}$ (going via $C$). Both equal the diagonal $\overrightarrow{OB}$.
:::

## Multiplying by a scalar

Walking $\mathbf{a}$ twice is $\mathbf{a} + \mathbf{a}$, which we write $2\mathbf{a}$. In general:

::: definition Scalar multiple {#def-scalar-multiple}
For a number $k$, the vector $k\mathbf{a}$ has components $k$ times those of $\mathbf{a}$:

$$
k \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} kx \\ ky \end{pmatrix}.
$$

Two non-zero vectors are **parallel** if one is a scalar multiple of the other: $\mathbf{b} = k\mathbf{a}$ for some number $k \ne 0$.
:::

::: example Combining vectors {#ex-combine}
$\mathbf{a} = \begin{pmatrix} 3 \\ -1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -2 \\ 4 \end{pmatrix}$. Find $2\mathbf{a} - 3\mathbf{b}$.
::: solution
Scale first, then subtract component by component:

$$
2\mathbf{a} - 3\mathbf{b} = \begin{pmatrix} 6 \\ -2 \end{pmatrix} - \begin{pmatrix} -6 \\ 12 \end{pmatrix} = \begin{pmatrix} 6 - (-6) \\ -2 - 12 \end{pmatrix} = \begin{pmatrix} 12 \\ -14 \end{pmatrix}.
$$
:::
:::

Vectors do not need coordinates at all. Often we name two vectors in a diagram with letters and write all the others in terms of them, using the triangle law and the fact that equal arrows are equal vectors.

::: example Vectors in a parallelogram {#ex-parallelogram}
$ABCD$ is a parallelogram with $\overrightarrow{AB} = \mathbf{a}$ and $\overrightarrow{AD} = \mathbf{b}$. $M$ is the midpoint of $CD$. Write $\overrightarrow{AC}$, $\overrightarrow{BD}$ and $\overrightarrow{AM}$ in terms of $\mathbf{a}$ and $\mathbf{b}$.
::: solution
Opposite sides of a parallelogram are equal and parallel, so $\overrightarrow{DC} = \overrightarrow{AB} = \mathbf{a}$ and $\overrightarrow{BC} = \overrightarrow{AD} = \mathbf{b}$.

- $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC} = \mathbf{a} + \mathbf{b}$.
- $\overrightarrow{BD} = \overrightarrow{BA} + \overrightarrow{AD} = -\mathbf{a} + \mathbf{b} = \mathbf{b} - \mathbf{a}$.
- $\overrightarrow{DM} = \tfrac12\overrightarrow{DC} = \tfrac12\mathbf{a}$, so $\overrightarrow{AM} = \overrightarrow{AD} + \overrightarrow{DM} = \mathbf{b} + \tfrac12\mathbf{a}$.

Each answer comes from choosing a route along known arrows: any route between the same two points gives the same vector.
:::
:::

::: warning Signs in subtraction
In [[#ex-combine]] the first component is $6 - (-6) = 12$, not $0$. Subtracting a vector with a negative component *adds* to that component. Work out $-3\mathbf{b} = \begin{pmatrix} 6 \\ -12 \end{pmatrix}$ first and then add, and the sign errors disappear.
:::

::: example Are these vectors parallel? {#ex-parallel}
Which of $\mathbf{p} = \begin{pmatrix} 6 \\ -9 \end{pmatrix}$, $\mathbf{q} = \begin{pmatrix} -4 \\ 6 \end{pmatrix}$ and $\mathbf{r} = \begin{pmatrix} 4 \\ 6 \end{pmatrix}$ are parallel?
::: solution
Compare the ratio of the components. For $\mathbf{p}$ and $\mathbf{q}$: $\dfrac{6}{-4} = -1.5$ and $\dfrac{-9}{6} = -1.5$, so $\mathbf{p} = -1.5\,\mathbf{q}$. They are parallel, pointing in **opposite** directions because $k$ is negative.

For $\mathbf{q}$ and $\mathbf{r}$: $\dfrac{4}{-4} = -1$ but $\dfrac{6}{6} = 1$, so no single $k$ works and they are not parallel. Since $\mathbf{p}$ is parallel to $\mathbf{q}$, it is not parallel to $\mathbf{r}$ either.
:::
:::

::: widget transform2d
matrix: 1.5,0; 0,1.5
vector: 2,1
range: 5
caption: Multiplying every vector by $1.5$: the arrow $\begin{pmatrix} 2 \\ 1 \end{pmatrix}$ becomes $\begin{pmatrix} 3 \\ 1.5 \end{pmatrix}$, in the same direction and $1.5$ times as long. Change the matrix to $-1, 0; 0, -1$ to see $-\mathbf{a}$, and to $0.5, 0; 0, 0.5$ to halve it. Drag the vector: every multiple stays on the same line through the origin, which is why multiples are parallel.
:::

::: quiz
$\mathbf{a} = \begin{pmatrix} 2 \\ 5 \end{pmatrix}$. Which vector is parallel to $\mathbf{a}$?
- [ ] $\begin{pmatrix} 5 \\ 2 \end{pmatrix}$
- [x] $\begin{pmatrix} -6 \\ -15 \end{pmatrix}$
- [ ] $\begin{pmatrix} 4 \\ 7 \end{pmatrix}$
- [x] $\begin{pmatrix} 1 \\ 2.5 \end{pmatrix}$
::: solution
$\begin{pmatrix} -6 \\ -15 \end{pmatrix} = -3\mathbf{a}$ and $\begin{pmatrix} 1 \\ 2.5 \end{pmatrix} = 0.5\,\mathbf{a}$ are multiples of $\mathbf{a}$. Swapping the components, or adding $2$ to each, does not give a multiple.
:::
:::

## Magnitude and direction

::: theorem Magnitude of a vector {#thm-magnitude}
The **magnitude** (length) of $\mathbf{a} = \begin{pmatrix} x \\ y \end{pmatrix}$, written $|\mathbf{a}|$, is

$$
|\mathbf{a}| = \sqrt{x^2 + y^2}.
$$ {#eq-magnitude}

For any number $k$, $|k\mathbf{a}| = |k|\,|\mathbf{a}|$.
:::

::: proof
Draw $\mathbf{a}$ from the origin to the point $(x, y)$. With the point $(x, 0)$ it forms a right-angled triangle whose shorter sides have lengths $|x|$ and $|y|$, and whose hypotenuse is the arrow. By Pythagoras ([[geometric-reasoning/pythagoras]]) the hypotenuse has length $\sqrt{x^2 + y^2}$. (If $x$ or $y$ is $0$ the arrow lies along an axis and the formula still holds.)

For the second part,

$$
|k\mathbf{a}| = \sqrt{(kx)^2 + (ky)^2} = \sqrt{k^2(x^2 + y^2)} = |k|\sqrt{x^2 + y^2} = |k|\,|\mathbf{a}|.
$$
:::

The direction of a vector is usually given as the angle it makes with the positive $x$-direction, measured anticlockwise, or as a bearing. Draw the right-angled triangle and use $\tan$, as in [[trigonometry/right-angled-triangles]] — and check which quadrant the arrow points into.

::: example Magnitude and direction {#ex-magnitude}
Find the magnitude of $\mathbf{v} = \begin{pmatrix} -3 \\ 4 \end{pmatrix}$ and the angle it makes with the positive $x$-direction.
::: solution
$|\mathbf{v}| = \sqrt{(-3)^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$.

The arrow goes $3$ left and $4$ up, into the second quadrant. The angle it makes with the *negative* $x$-direction is $\tan^{-1}\left(\dfrac43\right) = 53.13^\circ$, so the angle with the positive $x$-direction is

$$
180^\circ - 53.13^\circ = 126.87^\circ \approx 126.9^\circ.
$$
:::
:::

::: definition Unit vectors, i and j {#def-unit}
A **unit vector** has magnitude $1$. The unit vector in the direction of $\mathbf{a}$ is $\hat{\mathbf{a}} = \dfrac{1}{|\mathbf{a}|}\,\mathbf{a}$. The unit vectors along the axes are

$$
\mathbf{i} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad \mathbf{j} = \begin{pmatrix} 0 \\ 1 \end{pmatrix},
$$

and every vector can be written with them: $\begin{pmatrix} x \\ y \end{pmatrix} = x\mathbf{i} + y\mathbf{j}$.
:::

Going the other way — from a magnitude and a direction to components — is just as important, because many problems give a vector as "so many units at such an angle". Draw the arrow as the hypotenuse of a right-angled triangle with sides along the axes. If the arrow has length $r$ and makes the angle $\theta$ with the positive $x$-direction, the horizontal side is $r\cos\theta$ and the vertical side is $r\sin\theta$:

$$
\mathbf{v} = \begin{pmatrix} r\cos\theta \\ r\sin\theta \end{pmatrix}.
$$ {#eq-polar}

For an acute angle this is SOHCAHTOA. The formula also works for angles bigger than $90^\circ$, once sine and cosine are defined for every angle in [[trigonometry/trig-graphs]]; until then, sketch the arrow and choose the signs of the components by looking at which way it points.

::: example From magnitude and direction to components {#ex-polar}
(a) A force of $12$ N acts at $30^\circ$ above the positive $x$-direction. Write it in terms of $\mathbf{i}$ and $\mathbf{j}$.

(b) An aircraft flies $200$ km on a bearing of $060^\circ$. Taking $\mathbf{i}$ as east and $\mathbf{j}$ as north, write its displacement as a column vector, to $1$ decimal place.
::: solution
(a) The horizontal component is $12\cos 30^\circ = 12 \times \dfrac{\sqrt3}{2} = 6\sqrt3 \approx 10.39$ N and the vertical component is $12\sin 30^\circ = 6$ N. So the force is $(6\sqrt3\,\mathbf{i} + 6\mathbf{j})$ N.

(b) A bearing is measured clockwise from north, so the path makes $60^\circ$ with the **north** direction, the $\mathbf{j}$ direction. The side next to that angle is the northward component and the side opposite is the eastward one:

$$
\text{east: } 200\sin 60^\circ = 173.2 \text{ km}, \qquad \text{north: } 200\cos 60^\circ = 100 \text{ km}.
$$

The displacement is $\begin{pmatrix} 173.2 \\ 100 \end{pmatrix}$ km. Careful: with bearings, sine gives the east component and cosine the north one, the opposite of the formula [[#eq-polar]], because the angle is measured from a different axis.
:::
:::

::: quiz
A vector has magnitude $10$ and makes an angle of $90^\circ$ with the positive $x$-direction, measured anticlockwise. Which is it?
- [ ] $10\mathbf{i}$
- [x] $10\mathbf{j}$
- [ ] $-10\mathbf{j}$
- [ ] $5\mathbf{i} + 5\mathbf{j}$
::: solution
A quarter turn anticlockwise from the positive $x$-direction points straight up, along $\mathbf{j}$, so the vector is $10\mathbf{j}$. The vector $5\mathbf{i} + 5\mathbf{j}$ points at $45^\circ$ and has magnitude $\sqrt{50} \approx 7.07$, not $10$.
:::
:::

So $\begin{pmatrix} -3 \\ 4 \end{pmatrix} = -3\mathbf{i} + 4\mathbf{j}$, and its unit vector is $\dfrac15(-3\mathbf{i} + 4\mathbf{j}) = -0.6\,\mathbf{i} + 0.8\,\mathbf{j}$. Check: $0.36 + 0.64 = 1$.

::: application Adding forces
Two ropes pull a crate across a smooth floor with forces $\mathbf{F}_1 = (3\mathbf{i} + 2\mathbf{j})$ N and $\mathbf{F}_2 = (-5\mathbf{i} + 4\mathbf{j})$ N. The crate moves as if it were pulled by the single resultant force

$$
\mathbf{F}_1 + \mathbf{F}_2 = (-2\mathbf{i} + 6\mathbf{j}) \text{ N},
$$

of magnitude $\sqrt{4 + 36} = \sqrt{40} \approx 6.32$ N, at $180^\circ - \tan^{-1}3 \approx 108.4^\circ$ to the $\mathbf{i}$ direction. Note that $6.32$ N is much less than $|\mathbf{F}_1| + |\mathbf{F}_2| \approx 3.61 + 6.40 = 10.01$ N: forces pulling partly against each other do not simply add their sizes. Engineers and physicists add forces, velocities and accelerations like this all the time ([[mechanics/forces-and-newtons-laws]]).
:::

## Position vectors

::: definition Position vector {#def-position}
With the origin $O$ fixed, the **position vector** of a point $A$ is $\mathbf{a} = \overrightarrow{OA}$. The point $A(x, y)$ has position vector $\begin{pmatrix} x \\ y \end{pmatrix} = x\mathbf{i} + y\mathbf{j}$.
:::

::: theorem The vector between two points {#thm-ab}
If $A$ and $B$ have position vectors $\mathbf{a}$ and $\mathbf{b}$, then

$$
\overrightarrow{AB} = \mathbf{b} - \mathbf{a}.
$$ {#eq-ab}

The distance between $A$ and $B$ is $|\mathbf{b} - \mathbf{a}|$.
:::

::: proof
Go from $A$ to $B$ via the origin: $\overrightarrow{AB} = \overrightarrow{AO} + \overrightarrow{OB} = -\mathbf{a} + \mathbf{b} = \mathbf{b} - \mathbf{a}$ (triangle law). The distance $AB$ is the magnitude of this vector.
:::

::: example From coordinates to a vector {#ex-ab}
$A$ is the point $(2, 5)$ and $B$ is $(7, -7)$. Find $\overrightarrow{AB}$, the distance $AB$ and the unit vector in the direction of $\overrightarrow{AB}$.
::: solution
$$
\overrightarrow{AB} = \mathbf{b} - \mathbf{a} = \begin{pmatrix} 7 \\ -7 \end{pmatrix} - \begin{pmatrix} 2 \\ 5 \end{pmatrix} = \begin{pmatrix} 5 \\ -12 \end{pmatrix}.
$$

$AB = \sqrt{5^2 + (-12)^2} = \sqrt{169} = 13$. The unit vector is $\dfrac{1}{13}\begin{pmatrix} 5 \\ -12 \end{pmatrix} = \begin{pmatrix} 5/13 \\ -12/13 \end{pmatrix}$.
:::
:::

::: warning End minus start
$\overrightarrow{AB}$ is "where you finish minus where you start": $\mathbf{b} - \mathbf{a}$, not $\mathbf{a} - \mathbf{b}$. The wrong order gives $\overrightarrow{BA}$, the same arrow pointing backwards. It has the right length but the opposite direction, which ruins every later step.
:::

::: example The fourth corner of a parallelogram {#ex-fourth}
$A(1, 2)$, $B(6, 3)$ and $C(8, 7)$ are three corners of a parallelogram $ABCD$. Find the coordinates of $D$.
::: solution
In the parallelogram $ABCD$, $\overrightarrow{AD} = \overrightarrow{BC}$ (opposite sides are equal and parallel, and go the same way round). Now

$$
\overrightarrow{BC} = \begin{pmatrix} 8 - 6 \\ 7 - 3 \end{pmatrix} = \begin{pmatrix} 2 \\ 4 \end{pmatrix},
$$

so $\mathbf{d} = \mathbf{a} + \overrightarrow{AD} = \begin{pmatrix} 1 \\ 2 \end{pmatrix} + \begin{pmatrix} 2 \\ 4 \end{pmatrix} = \begin{pmatrix} 3 \\ 6 \end{pmatrix}$. The fourth corner is $D(3, 6)$. Check: $\overrightarrow{DC} = \begin{pmatrix} 5 \\ 1 \end{pmatrix} = \overrightarrow{AB}$.
:::
:::

::: history
The word **vector**, from the Latin for "carrier", was introduced into mathematics by William Rowan Hamilton in the 1840s, as part of his work on quaternions. Hermann Grassmann developed a general algebra of directed quantities in $1844$. Both theories were hard to read, and physicists found them more than they needed. In the 1880s Josiah Willard Gibbs in the United States and Oliver Heaviside in England independently cut them down to the vector algebra used in physics today, and the textbook *Vector Analysis* ($1901$), written by Edwin Bidwell Wilson from Gibbs's lectures, made it standard.
:::

## Where this leads

Vectors turn geometry into algebra. In [[similarity-circles-vectors/vector-geometry]] you will use them to prove that lines are parallel and points lie on a line; [[similarity-circles-vectors/vectors-in-3d]] adds a third component and the unit vector $\mathbf{k}$. In mechanics, displacement, velocity, acceleration and force are all vectors ([[mechanics/kinematics]]), and at university vectors become the foundation of linear algebra, where a "vector" can have hundreds of components — the pixels of an image, or the prices of all the goods in a shop.

::: summary
- A **vector** has magnitude and direction; a **scalar** has magnitude only. Equal vectors have the same length and direction, wherever they are drawn.
- Column vectors: add, subtract and multiply by a scalar component by component; $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.
- $\mathbf{a}$ and $\mathbf{b}$ are **parallel** when $\mathbf{b} = k\mathbf{a}$; a negative $k$ means opposite directions.
- Magnitude: $\left|\begin{pmatrix} x \\ y \end{pmatrix}\right| = \sqrt{x^2 + y^2}$, and $|k\mathbf{a}| = |k|\,|\mathbf{a}|$.
- Direction: use $\tan$ in a sketch, and check the quadrant.
- $\mathbf{i}$ and $\mathbf{j}$ are unit vectors along the axes: $\begin{pmatrix} x \\ y \end{pmatrix} = x\mathbf{i} + y\mathbf{j}$.
- Position vectors: $\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$, end minus start.
:::

## Exercises

::: exercise A resultant {level=1 check="5"}
$\mathbf{a} = \begin{pmatrix} 4 \\ 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -1 \\ 3 \end{pmatrix}$. Find $\mathbf{a} + \mathbf{b}$ and its magnitude.
::: solution
$\mathbf{a} + \mathbf{b} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$, with magnitude $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$.
:::
:::

::: exercise A combination {level=1}
$\mathbf{a} = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 5 \\ 2 \end{pmatrix}$. Find $3\mathbf{a} - \mathbf{b}$, as a column vector and in terms of $\mathbf{i}$ and $\mathbf{j}$.
::: solution
$3\mathbf{a} - \mathbf{b} = \begin{pmatrix} 6 \\ -3 \end{pmatrix} - \begin{pmatrix} 5 \\ 2 \end{pmatrix} = \begin{pmatrix} 1 \\ -5 \end{pmatrix} = \mathbf{i} - 5\mathbf{j}$.
:::
:::

::: exercise A magnitude {level=1 check="25"}
Find the magnitude of $-7\mathbf{i} + 24\mathbf{j}$.
::: solution
$\sqrt{(-7)^2 + 24^2} = \sqrt{49 + 576} = \sqrt{625} = 25$.
:::
:::

::: exercise Making vectors parallel {level=2 check="4"}
The vectors $\begin{pmatrix} k \\ 6 \end{pmatrix}$ and $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$ are parallel. Find $k$.
::: solution
The second component is multiplied by $\dfrac63 = 2$, so the first must be too: $k = 2 \times 2 = 4$.
:::
:::

::: exercise A direction {level=2 check="68.2"}
Find the acute angle between the vector $2\mathbf{i} - 5\mathbf{j}$ and the $x$-axis, in degrees to $1$ decimal place.
::: solution
The arrow goes $2$ right and $5$ down. The angle $\theta$ with the $x$-axis satisfies $\tan\theta = \dfrac52$, so $\theta = \tan^{-1}(2.5) = 68.198\ldots^\circ \approx 68.2^\circ$ (below the axis).
:::
:::

::: exercise A missing component {level=2 check="5"}
The points $A(1, 2)$ and $B(1 + p, 14)$ are $13$ units apart, and $p > 0$. Find $p$.
::: solution
$\overrightarrow{AB} = \begin{pmatrix} p \\ 12 \end{pmatrix}$, so $p^2 + 12^2 = 13^2$, giving $p^2 = 169 - 144 = 25$ and $p = 5$ (since $p > 0$).
:::
:::

::: exercise A boat and a current {level=2 check="2.5"}
A boat moves through the water with velocity $(8\mathbf{i} + 6\mathbf{j})$ km/h, and the water flows with velocity $(-2\mathbf{i} + 2\mathbf{j})$ km/h. The boat's actual velocity is the sum of the two. How many hours does the boat take to travel $25$ km?
::: solution
Actual velocity: $(8 - 2)\mathbf{i} + (6 + 2)\mathbf{j} = 6\mathbf{i} + 8\mathbf{j}$ km/h. Its speed is $\sqrt{36 + 64} = 10$ km/h, so $25$ km takes $\dfrac{25}{10} = 2.5$ hours.
:::
:::

::: exercise Walking on a bearing {level=2 check="-38.3"}
A walker goes $50$ m in the direction that makes $140^\circ$ with the positive $x$-direction, measured anticlockwise. Find the $x$-component of her displacement, to $1$ decimal place.
::: solution
The direction is $40^\circ$ above the **negative** $x$-direction ($180^\circ - 140^\circ = 40^\circ$), so the $x$-component is negative: $-50\cos 40^\circ = -38.302\ldots \approx -38.3$ m. (The $y$-component is $50\sin 40^\circ \approx 32.1$ m.) With [[#eq-polar]] this is $50\cos 140^\circ$, which a calculator also gives as $-38.3$.
:::
:::

::: exercise Forces in balance {level=3 check="sqrt(29)"}
Three forces act on a particle: $\mathbf{F}_1 = (3\mathbf{i} - 2\mathbf{j})$ N, $\mathbf{F}_2 = (-5\mathbf{i} + 7\mathbf{j})$ N and $\mathbf{F}_3$. The particle is in equilibrium, which means the resultant of the three forces is $\mathbf{0}$. Find $\mathbf{F}_3$ and its magnitude in newtons (exactly).
::: hint
$\mathbf{F}_1 + \mathbf{F}_2 + \mathbf{F}_3 = \mathbf{0}$, so $\mathbf{F}_3 = -(\mathbf{F}_1 + \mathbf{F}_2)$.
:::
::: solution
$\mathbf{F}_1 + \mathbf{F}_2 = -2\mathbf{i} + 5\mathbf{j}$, so $\mathbf{F}_3 = (2\mathbf{i} - 5\mathbf{j})$ N, with magnitude $\sqrt{4 + 25} = \sqrt{29} \approx 5.39$ N.
:::
:::

::: exercise The triangle inequality {level=3}
Explain why $|\mathbf{a} + \mathbf{b}| \le |\mathbf{a}| + |\mathbf{b}|$ for all vectors $\mathbf{a}$ and $\mathbf{b}$, and say when the two sides are equal.
::: hint
Draw $\mathbf{a}$ and then $\mathbf{b}$ from the end of $\mathbf{a}$. What shape do the three arrows make?
:::
::: solution
Draw $\overrightarrow{PQ} = \mathbf{a}$ and $\overrightarrow{QR} = \mathbf{b}$; then $\overrightarrow{PR} = \mathbf{a} + \mathbf{b}$ (triangle law). If $P$, $Q$, $R$ do not lie on one line, they form a triangle, and in a triangle each side is shorter than the sum of the other two (a straight path is the shortest), so $PR < PQ + QR$, that is $|\mathbf{a} + \mathbf{b}| < |\mathbf{a}| + |\mathbf{b}|$.

If they lie on one line, either $Q$ is between $P$ and $R$ — then $PR = PQ + QR$ and the two sides are equal — or $Q$ is not between them, and then $PR$ is the difference of $PQ$ and $QR$, which is smaller than their sum. So the inequality always holds, with equality exactly when $\mathbf{a}$ and $\mathbf{b}$ point in the same direction (or one of them is $\mathbf{0}$).
:::
:::

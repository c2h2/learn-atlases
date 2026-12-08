A wallpaper pattern repeats by sliding; a snowflake looks the same after a turn of $60°$; your face in a mirror is reversed left to right; a photo can be blown up to poster size without changing its shape. Sliding, turning, flipping and enlarging are the four basic ways of moving or resizing a shape in geometry. They are called **transformations**, and you met the first two — translation and reflection — in [[angles-and-shapes/translation-and-reflection]].

In this lesson you will carry out all four on a coordinate grid, learn how to **describe a transformation fully** (which details an answer must give), and see what each one keeps unchanged. The reason a reflected or rotated triangle is congruent to the original comes from [[geometric-reasoning/congruence]], and the mirror line of a reflection turns out to be a perpendicular bisector, as in [[geometric-reasoning/loci]].

## Transformations, objects and images {#sec-basics}

::: definition Transformation, object and image {#def-transformation}
A **transformation** moves every point $P$ of the plane to a point $P'$, called its **image**. The shape we start with is the **object**; the shape made of all the image points is the **image**. A point that is its own image ($P' = P$) is called **invariant**.
:::

We label the image of $A$ as $A'$ ("$A$ dash" or "$A$ prime"), the image of $B$ as $B'$, and so on, so you can see which corner went where.

To **describe a transformation fully** you must give:

| transformation | what to give |
|---|---|
| translation | the column vector $\begin{pmatrix} a \\ b \end{pmatrix}$ |
| reflection | the mirror line (as an equation) |
| rotation | the centre, the angle, and the direction (clockwise or anticlockwise) |
| enlargement | the centre and the scale factor |

## Translations {#sec-translation}

::: definition Translation {#def-translation}
A **translation** by the vector $\begin{pmatrix} a \\ b \end{pmatrix}$ moves every point $a$ units to the right and $b$ units up (negative numbers mean left or down):

$$
(x, y) \mapsto (x + a, \; y + b).
$$
:::

Every point moves the same distance in the same direction, so the image has the same size, shape and orientation as the object. No point is invariant, unless the vector is zero.

::: example A translation {#ex-translation}
Triangle $T$ has corners $(1, 2)$, $(4, 2)$ and $(1, 4)$. Translate it by $\begin{pmatrix} -3 \\ 1 \end{pmatrix}$, and find the vector that takes the image back to $T$.
::: solution
Add $-3$ to each $x$-coordinate and $1$ to each $y$-coordinate:

$$
(1, 2) \mapsto (-2, 3), \quad (4, 2) \mapsto (1, 3), \quad (1, 4) \mapsto (-2, 5).
$$

The way back undoes the move: $\begin{pmatrix} 3 \\ -1 \end{pmatrix}$.
:::
:::

## Reflections {#sec-reflection}

::: definition Reflection {#def-reflection}
A **reflection** in a mirror line $m$ takes each point $P$ to the point $P'$ on the other side of $m$ such that $m$ is the perpendicular bisector of $PP'$. Points on $m$ are invariant.
:::

So $P$ and $P'$ are the same distance from the mirror, measured at right angles to it. Some common mirror lines give simple rules:

| mirror line | rule |
|---|---|
| $x$-axis ($y = 0$) | $(x, y) \mapsto (x, -y)$ |
| $y$-axis ($x = 0$) | $(x, y) \mapsto (-x, y)$ |
| $y = x$ | $(x, y) \mapsto (y, x)$ |
| $y = -x$ | $(x, y) \mapsto (-y, -x)$ |
| $x = c$ | $(x, y) \mapsto (2c - x, y)$ |
| $y = c$ | $(x, y) \mapsto (x, 2c - y)$ |

For the line $x = c$: a point at $x$ is $x - c$ to the right of the mirror, so its image is $x - c$ to the left, at $c - (x - c) = 2c - x$.

::: example Reflecting in two lines {#ex-reflect}
Reflect the point $P = (5, 1)$ (a) in the line $x = 2$, (b) in the line $y = x$, (c) in the line $y = -1$.
::: solution
(a) $(2 \times 2 - 5, 1) = (-1, 1)$. Check: $5$ is $3$ to the right of $x = 2$, and $-1$ is $3$ to the left.

(b) Swap the coordinates: $(1, 5)$.

(c) $(5, 2 \times (-1) - 1) = (5, -3)$. Check: $1$ is $2$ above $y = -1$, and $-3$ is $2$ below.
:::
:::

::: quiz
The point $(2, 7)$ is reflected onto $(2, -1)$. What is the mirror line?
- [ ] the $x$-axis
- [x] $y = 3$
- [ ] $x = 2$
- [ ] $y = 4$
::: solution
The mirror line is the perpendicular bisector of the segment from $(2, 7)$ to $(2, -1)$. The segment is vertical, so the mirror is horizontal, through the midpoint $\left(2, \frac{7 + (-1)}{2}\right) = (2, 3)$: the line $y = 3$.
:::
:::

::: widget transform2d
matrix: 0,1; 1,0
vector: 3,1
caption: This transformation is the reflection in the line $y = x$: it swaps the coordinates, so $(1, 0) \mapsto (0, 1)$ and $(0, 1) \mapsto (1, 0)$. Drag the vector and watch its image. Then try the matrix $1, 0; 0, -1$ (reflection in the $x$-axis) and $-1, 0; 0, 1$ (reflection in the $y$-axis). The unit square is flipped over: its corners go round the other way.
:::

## Rotations {#sec-rotation}

::: definition Rotation {#def-rotation}
A **rotation** about a centre $C$ through an angle $\theta$ (clockwise or anticlockwise) takes each point $P$ to the point $P'$ with $CP' = CP$ and $\angle PCP' = \theta$, turned in the given direction. The centre is the only invariant point (unless $\theta$ is a whole turn).
:::

Rotations about the origin through multiples of $90°$ have simple rules. Turning $(x, y)$ a quarter turn anticlockwise moves $(1, 0)$ to $(0, 1)$ and $(0, 1)$ to $(-1, 0)$, so:

| rotation about the origin | rule |
|---|---|
| $90°$ anticlockwise | $(x, y) \mapsto (-y, x)$ |
| $180°$ | $(x, y) \mapsto (-x, -y)$ |
| $90°$ clockwise | $(x, y) \mapsto (y, -x)$ |

To rotate about another centre $(a, b)$: find the position of the point **relative to the centre**, rotate that, and add the centre back.

::: example Rotating about a point that is not the origin {#ex-rotate}
Rotate the point $P = (4, 3)$ through $90°$ clockwise about the centre $C = (1, 2)$.
::: solution
Relative to $C$, the point $P$ is at $(4 - 1, 3 - 2) = (3, 1)$: $3$ right and $1$ up.

A quarter turn clockwise takes $(3, 1)$ to $(1, -3)$, using $(x, y) \mapsto (y, -x)$.

Add the centre back: $P' = (1 + 1, 2 - 3) = (2, -1)$.

Check with a sketch: from $C$, $P$ is to the right and a little up; after a quarter turn clockwise, $P'$ should be below and a little to the right of $C$. ✓
:::
:::

::: widget transform2d
matrix: 0,-1; 1,0
vector: 3,1
caption: The matrix $0, -1; 1, 0$ is the rotation through $90°$ anticlockwise about the origin: $(3, 1)$ goes to $(-1, 3)$. Try $-1, 0; 0, -1$ for a half turn, and $0, 1; -1, 0$ for a quarter turn clockwise. The unit square turns but is not flipped: its corners go round the same way as before.
:::

To **find** the centre of a rotation that takes a shape to its image: each point and its image are the same distance from the centre, so the centre is on the perpendicular bisector of $AA'$ and of $BB'$ ([[geometric-reasoning/loci]]). Construct both bisectors; they cross at the centre. Then measure the angle $ACA'$.

## Enlargements {#sec-enlargement}

::: definition Enlargement {#def-enlargement}
An **enlargement** with centre $O$ and scale factor $k$ takes each point $P$ to the point $P'$ on the line $OP$ such that

$$
OP' = k \times OP,
$$

on the same side of $O$ as $P$ if $k > 0$, and on the opposite side if $k < 0$ (then $OP' = \lvert k \rvert \times OP$). In coordinates, with centre $(a, b)$:

$$
(x, y) \mapsto \big(a + k(x - a), \; b + k(y - b)\big).
$$ {#eq-enlarge}
:::

Lines from the centre through each corner of the object pass through the matching corners of the image. A scale factor between $0$ and $1$ makes the shape **smaller** (it is still called an enlargement), and a negative scale factor turns the image upside down on the other side of the centre.

::: example An enlargement with scale factor 3 {#ex-enlarge}
Enlarge the triangle with corners $A = (2, 1)$, $B = (3, 1)$, $C = (2, 3)$ by scale factor $3$ with centre $(1, 1)$.
::: solution
Relative to the centre the corners are at $(1, 0)$, $(2, 0)$, $(1, 2)$. Multiply by $3$: $(3, 0)$, $(6, 0)$, $(3, 6)$. Add the centre back:

$$
A' = (4, 1), \quad B' = (7, 1), \quad C' = (4, 7).
$$

The side $AB$ had length $1$ and $A'B'$ has length $3$; $AC$ had length $2$ and $A'C'$ has length $6$. Every length is multiplied by $3$.
:::
:::

::: example A negative fractional scale factor {#ex-negative}
Enlarge the point $P = (6, 4)$ by scale factor $-\tfrac12$ about the origin, and then about the centre $(2, 2)$.
::: solution
About the origin: $(6, 4) \mapsto \left(-\tfrac12 \times 6, -\tfrac12 \times 4\right) = (-3, -2)$. The image is half as far from $O$, on the opposite side.

About $(2, 2)$: relative to the centre, $P$ is at $(4, 2)$. Multiply by $-\frac12$: $(-2, -1)$. Add the centre back: $P' = (0, 1)$.
:::
:::

::: widget transform2d
matrix: 2,0; 0,2
vector: 1,2
caption: The matrix $2, 0; 0, 2$ is an enlargement with centre the origin and scale factor $2$: lengths double and the unit square becomes a $2$ by $2$ square, with $4$ times the area. Try $0.5, 0; 0, 0.5$ (scale factor $\tfrac12$) and $-1, 0; 0, -1$ (scale factor $-1$, which is the same as a rotation through $180°$).
:::

::: quiz
Which point is the image of $(4, -2)$ under the enlargement with centre the origin and scale factor $-2$?
- [ ] $(8, -4)$
- [x] $(-8, 4)$
- [ ] $(2, -4)$
- [ ] $(-2, 1)$
::: solution
Multiply both coordinates by $-2$: $(-8, 4)$. The image is twice as far from the origin, on the opposite side.
:::
:::

## What transformations keep {#sec-invariants}

::: theorem Reflections, rotations and translations preserve lengths and angles {#thm-isometry}
Under a reflection, a rotation or a translation, every length and every angle of a shape stays the same. So the image of a shape is congruent to the object.
:::

::: proof
*Translation.* $A$ and $B$ both move by the same vector, so $A'B'$ is $AB$ slid along: the horizontal and vertical steps from $A'$ to $B'$ are the same as from $A$ to $B$, so $A'B' = AB$.

*Rotation about $C$.* Triangles $CAB$ and $CA'B'$ have $CA = CA'$, $CB = CB'$ and $\angle ACB = \angle A'CB'$ (each is the angle between $CA$ and $CB$, and both arms turned through the same angle). So they are congruent (SAS), and $A'B' = AB$.

*Reflection in $m$.* Let $AA'$ and $BB'$ cross $m$ at $M$ and $N$ (if $A$ or $B$ lies on $m$, one of the steps below is not needed). Triangles $AMN$ and $A'MN$ have $AM = A'M$, a right angle at $M$, and $MN$ common, so they are congruent (SAS); hence $AN = A'N$ and $\angle ANM = \angle A'NM$. Taking these from the right angles at $N$ gives $\angle ANB = \angle A'NB'$, and $NB = NB'$, so triangles $ANB$ and $A'NB'$ are congruent (SAS) and $A'B' = AB$.

In each case every length is kept. A triangle and its image then have three equal sides, so they are congruent (SSS), and their angles are equal too. Every shape is made of triangles, so the whole image is congruent to the object.
:::

::: theorem Enlargement {#thm-enlargement}
An enlargement with scale factor $k$ multiplies every length by $\lvert k \rvert$ and keeps every angle. Each side of the image is parallel to the corresponding side of the object.
:::

::: proof
By [[#eq-enlarge]], the step from $A' $ to $B'$ is $k$ times the step from $A$ to $B$: if $B$ is $p$ right and $q$ up from $A$, then $B'$ is $kp$ right and $kq$ up from $A'$. So $A'B'$ points along the same line as $AB$ (reversed if $k < 0$), which makes it parallel to $AB$, and the right-angled triangle of steps under $A'B'$ is the one under $AB$ scaled by $\lvert k \rvert$, so $A'B' = \lvert k \rvert \times AB$. Corresponding sides are parallel, so the angles between them are equal (corresponding angles at parallel lines, [[geometric-reasoning/parallel-lines]]).
:::

So reflections, rotations and translations give **congruent** images, and enlargements give **similar** ones — the same shape but a different size. Areas are multiplied by $k^2$, because both the length and the width are multiplied by $\lvert k \rvert$; this is developed in [[similarity-circles-vectors/similarity]].

::: warning Describe one transformation, fully
"Describe fully the single transformation" means **one** transformation with **all** its details. "It turned" or "rotation $90°$" is not enough: give the centre, the angle and the direction. "Enlargement by $2$" needs its centre. And do not give two transformations (such as "reflection then translation") when the question asks for one. A common slip is to confuse a rotation through $180°$ with a reflection: a half turn does not flip the shape over, so the corners still go round in the same order.
:::

::: example Identifying a transformation {#ex-identify}
Triangle $P$ has corners $(1, 1)$, $(3, 1)$, $(1, 2)$. Triangle $Q$ has corners $(-1, 1)$, $(-1, 3)$, $(-2, 1)$, in matching order. Describe fully the single transformation that maps $P$ onto $Q$.
::: solution
The triangles are the same size, so this is a reflection, rotation or translation. The side from $(1, 1)$ to $(3, 1)$ points right; its image from $(-1, 1)$ to $(-1, 3)$ points up. A direction that turned through $90°$ suggests a rotation by a quarter turn. Test the rule for $90°$ anticlockwise about the origin, $(x, y) \mapsto (-y, x)$:

$$
(1, 1) \mapsto (-1, 1), \quad (3, 1) \mapsto (-1, 3), \quad (1, 2) \mapsto (-2, 1).
$$

All three match. The transformation is a **rotation through $90°$ anticlockwise about the origin $(0, 0)$**.
:::
:::

::: remark Combining transformations
Doing one transformation after another gives a single transformation. For example, reflecting in the $x$-axis, $(x, y) \mapsto (x, -y)$, and then in the $y$-axis, $(x, -y) \mapsto (-x, -y)$, is the same as a rotation through $180°$ about the origin. In general, reflecting in two parallel lines gives a translation, and reflecting in two lines that cross gives a rotation about the crossing point through twice the angle between the lines.
:::

::: application Computer graphics
Every image on a screen in a game or a design program is moved, turned and resized by these transformations. The computer stores the transformations as matrices — like the ones in the figures of this lesson — and applies them to the coordinates of millions of points many times a second.
:::

::: history Geometry of transformations
Euclid proved congruence by imagining one triangle picked up and laid on another — a transformation in all but name. In $1872$ Felix Klein, in his Erlangen programme, turned the idea round: he described each kind of geometry by its transformations and the properties they keep. Lengths and angles are what reflections, rotations and translations keep, which gives ordinary Euclidean geometry; enlargements keep angles and ratios of lengths, which gives the geometry of similar shapes.
:::

## Where this leads {#sec-leads}

Enlargement leads directly to [[similarity-circles-vectors/similarity]], with its length, area and volume scale factors. Translations are described by vectors, studied in [[similarity-circles-vectors/vectors]], and the matrices in the figures are the start of linear algebra. Graphs can be transformed in the same way: shifting and stretching the graphs of functions is part of [[functions-and-graphs/functions]] and of [[trigonometry/trig-graphs]].

::: summary
- A transformation maps every object point $P$ to an image point $P'$.
- Describe fully: translation — vector; reflection — mirror line; rotation — centre, angle, direction; enlargement — centre, scale factor.
- The mirror line is the perpendicular bisector of $PP'$; rules such as $(x, y) \mapsto (y, x)$ for $y = x$ and $(x, y) \mapsto (2c - x, y)$ for $x = c$.
- Rotate about a centre other than the origin by working relative to the centre; the centre lies on the perpendicular bisector of $AA'$.
- Enlargement from $(a, b)$ by scale factor $k$: $(x, y) \mapsto (a + k(x - a), b + k(y - b))$; negative $k$ puts the image on the other side of the centre.
- Reflections, rotations and translations keep lengths and angles, so images are congruent; enlargements keep angles and multiply lengths by $\lvert k \rvert$, so images are similar.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-translate level=1 check="-2"}
The point $(3, -2)$ is translated by $\begin{pmatrix} -5 \\ 4 \end{pmatrix}$. What is the $x$-coordinate of its image?
::: solution
$3 + (-5) = -2$. The image is $(-2, 2)$.
:::
:::

::: exercise {#exr-reflect-x1 level=1 check="-3"}
The point $(5, 2)$ is reflected in the line $x = 1$. What is the $x$-coordinate of its image?
::: solution
$2 \times 1 - 5 = -3$. The point is $4$ to the right of the mirror, so the image is $4$ to the left: $(-3, 2)$.
:::
:::

::: exercise {#exr-half-turn level=1 check="-5"}
The point $(2, 5)$ is rotated through $180°$ about the origin. What is the $y$-coordinate of its image?
::: solution
A half turn about the origin maps $(x, y)$ to $(-x, -y)$, so the image is $(-2, -5)$ and its $y$-coordinate is $-5$.
:::
:::

::: exercise {#exr-rotate-centre level=2 check="4"}
The point $(5, 1)$ is rotated through $90°$ anticlockwise about the centre $(2, 1)$. What is the $y$-coordinate of its image?
::: solution
Relative to the centre the point is at $(3, 0)$. A quarter turn anticlockwise gives $(0, 3)$. Adding the centre back: $(2, 4)$. The $y$-coordinate is $4$.
:::
:::

::: exercise {#exr-area-factor level=2 check="90"}
A rectangle $2$ cm by $5$ cm is enlarged by scale factor $3$. Find the area of the image in cm².
::: solution
The image is $6$ cm by $15$ cm, with area $90$ cm² — that is $3^2 = 9$ times the original area of $10$ cm².
:::
:::

::: exercise {#exr-find-k level=2 check="-1/2"}
An enlargement with centre the origin maps $(6, 4)$ to $(-3, -2)$. Find the scale factor.
::: solution
Each coordinate is multiplied by $-\frac{3}{6} = -\frac{2}{4} = -\frac12$. The scale factor is $-\frac12$.
:::
:::

::: exercise {#exr-find-centre level=3}
An enlargement maps $A = (2, 2)$ to $A' = (5, 8)$ and $B = (3, 2)$ to $B' = (7, 8)$. Find the scale factor and the centre of the enlargement.
::: hint
Compare the lengths $AB$ and $A'B'$. Then use $A' = O + k(A - O)$ for the centre $O$.
:::
::: solution
$AB = 1$ and $A'B' = 2$, and $A'B'$ points the same way as $AB$, so $k = 2$. If the centre is $O = (a, b)$, then $5 = a + 2(2 - a) = 4 - a$, so $a = -1$, and $8 = b + 2(2 - b) = 4 - b$, so $b = -4$. The centre is $(-1, -4)$.

Check with $B$: $(-1 + 2 \times 4, -4 + 2 \times 6) = (7, 8)$. ✓
:::
:::

::: exercise {#exr-two-mirrors level=3}
Show that reflecting a point in the line $x = a$ and then reflecting the image in the line $x = b$ is the same as a single translation, and give its vector.
::: hint
Use the rule $(x, y) \mapsto (2c - x, y)$ twice.
:::
::: solution
The first reflection takes $(x, y)$ to $(2a - x, y)$. The second takes this to $(2b - (2a - x), y) = (x + 2(b - a), y)$. Every point moves by $2(b - a)$ to the right and $0$ up, so the result is the translation by $\begin{pmatrix} 2(b - a) \\ 0 \end{pmatrix}$ — twice the distance between the mirrors, from the first mirror towards the second.
:::
:::

::: exercise {#exr-invariant level=3 check="2"}
A transformation is the reflection in the line $y = x$ followed by the reflection in the $y$-axis. Find the single transformation, and the number of points among $(0, 0)$, $(1, 1)$, $(2, -2)$ and $(3, 0)$ that are invariant under the reflection in $y = x$ alone.
::: solution
Reflection in $y = x$: $(x, y) \mapsto (y, x)$. Then reflection in the $y$-axis: $(y, x) \mapsto (-y, x)$. Together $(x, y) \mapsto (-y, x)$, which is the rotation through $90°$ anticlockwise about the origin. (The mirrors cross at the origin at $45°$, and $2 \times 45° = 90°$.)

Under the reflection in $y = x$ alone, the invariant points are those on the line $y = x$: $(0, 0)$ and $(1, 1)$. So $2$ of the four points are invariant.
:::
:::

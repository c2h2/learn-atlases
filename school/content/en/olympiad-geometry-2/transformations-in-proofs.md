Sometimes the quickest way to understand a figure is to *move* it. Turn one triangle through $60^\circ$ about a corner and it lands exactly on another; enlarge a small circle from the point where it touches a big one and it becomes the big one; reflect a point in a mirror and a bent path becomes straight. Each time, a fact that was hard to see in the still picture becomes obvious in the moving one — and the moving picture also gives a complete proof, because the transformations keep lengths, angles or ratios.

We met reflections, rotations and enlargements in [[geometric-reasoning/transformations]], and rotation as a trick for congruent triangles in [[olympiad-geometry-1/congruence-tricks]]. This chapter uses them as proof tools: the **homothety** (an enlargement from a centre, possibly with a negative scale factor), the **rotation**, and the **reflection**, together with what happens when two of them are combined.

Throughout, points are treated as position vectors when that helps: $X' = O + k(X - O)$ means "go from $O$ towards $X$, $k$ times as far".

## Homothety

::: definition Homothety {#def-homothety}
The **homothety** with centre $O$ and ratio $k \ne 0$ is the map that sends each point $X$ to the point $X'$ with
$$
\overrightarrow{OX'} = k\,\overrightarrow{OX}.
$$
For $k > 0$ it is an enlargement from $O$ with scale factor $k$; for $k < 0$, $X'$ lies on the other side of $O$ (for $k = -1$ it is the **half-turn** about $O$).
:::

::: theorem Properties of a homothety {#thm-homothety}
A homothety with ratio $k$:

1. multiplies all lengths by $\lvert k\rvert$ and all areas by $k^2$;
2. maps every line to a line parallel to it (or to the same line, if it passes through $O$), so it keeps all angles;
3. maps a circle with centre $P$ and radius $r$ to the circle with centre $P'$ and radius $\lvert k\rvert r$.

Each point, its image and the centre $O$ are collinear.
:::

::: proof
For any two points, $\overrightarrow{X'Y'} = \overrightarrow{OY'} - \overrightarrow{OX'} = k\,\overrightarrow{OY} - k\,\overrightarrow{OX} = k\,\overrightarrow{XY}$. So $X'Y' = \lvert k\rvert XY$, and the segment $X'Y'$ is parallel to $XY$ (or on the same line). This gives parts 1 and 2: the image of the line $XY$ is the line through $X'$ parallel to $XY$, and angles between parallel lines are equal. Areas of triangles scale by $\lvert k\rvert^2 = k^2$, and every polygon is made of triangles.

For part 3, a point $X$ is on the circle exactly when $PX = r$, and then $P'X' = \lvert k\rvert r$; conversely every point at distance $\lvert k\rvert r$ from $P'$ is the image of a point at distance $r$ from $P$ (apply the homothety with ratio $\frac1k$).
:::

A homothety is the right tool when a problem contains **parallel lines** or **two circles that touch**, because those are exactly the things a homothety produces.

::: theorem Centres of similitude {#thm-similitude}
Two circles with centres $O_1 \ne O_2$ and different radii $r_1 \ne r_2$ are mapped to each other by exactly two homotheties: one with positive ratio $\frac{r_2}{r_1}$, whose centre $E$ (the **external centre of similitude**) lies on the line $O_1O_2$ outside the segment, and one with ratio $-\frac{r_2}{r_1}$, whose centre $I$ (the **internal centre**) lies inside the segment $O_1O_2$. In both cases
$$
\frac{EO_1}{EO_2} = \frac{IO_1}{IO_2} = \frac{r_1}{r_2}.
$$
If the circles touch, the point of contact is one of the two centres.
:::

::: proof
A homothety taking the first circle to the second must take its centre $O_1$ to the centre $O_2$ (by part 3 of [[#thm-homothety]], the centre of the image circle is the image of the centre), and multiply the radius by $\lvert k\rvert$, so $\lvert k\rvert = \frac{r_2}{r_1}$. Its centre $Z$ satisfies $\overrightarrow{ZO_2} = k\,\overrightarrow{ZO_1}$, so $Z$ is on the line $O_1O_2$ with $\frac{ZO_2}{ZO_1} = \frac{r_2}{r_1}$; for $k > 0$ the points $O_1$, $O_2$ are on the same side of $Z$ (so $Z$ is outside the segment), and for $k < 0$ on opposite sides (inside). Each case gives exactly one point, and conversely each of these homotheties does take the first circle to the second.

If the circles touch at $T$, then $T$ lies on the line $O_1O_2$ with $TO_1 = r_1$ and $TO_2 = r_2$, so $\frac{TO_1}{TO_2} = \frac{r_1}{r_2}$: it is the internal centre (circles touching from outside) or the external centre (one inside the other).
:::

::: example The Euler line as a homothety {#ex-euler}
Let $G$ be the centroid of triangle $ABC$. Prove that the homothety $h$ with centre $G$ and ratio $-\frac12$ maps the triangle $ABC$ to its medial triangle $M_aM_bM_c$, and deduce again that $O$, $G$, $H$ are collinear with $HG = 2\,GO$.
::: solution
**Idea:** a homothety maps the orthocentre of a triangle to the orthocentre of the image triangle — and the orthocentre of the medial triangle is $O$.

The centroid divides the median $AM_a$ with $AG = 2\,GM_a$, and $G$ lies between $A$ and $M_a$, so $\overrightarrow{GM_a} = -\frac12\overrightarrow{GA}$: $h(A) = M_a$. In the same way $h(B) = M_b$ and $h(C) = M_c$.

The homothety maps each altitude of $ABC$ to a line through the image corner, parallel to the altitude. The altitude from $A$ is perpendicular to $BC$, so its image is the line through $M_a$ perpendicular to $M_bM_c$ — which is parallel to $BC$ — so the image is the line through $M_a$ perpendicular to $BC$: the perpendicular bisector of $BC$. So $h$ maps the three altitudes of $ABC$ onto the three perpendicular bisectors, and maps their common point $H$ to their common point $O$.

So $\overrightarrow{GO} = -\frac12\overrightarrow{GH}$: the points $H$, $G$, $O$ lie on a line, with $G$ between them and $HG = 2\,GO$.
:::
:::

::: widget transform2d
matrix: -0.5, 0; 0, -0.5
vector: 2, 1
caption: The homothety with centre the origin and ratio $-\frac12$ — the map of [[#ex-euler]] with $G$ at the origin. Every vector is turned round and halved; the unit square becomes a square of area $\frac14 = k^2$, and lines stay parallel to their images. Drag the vector, then try the ratio $2$ (matrix entries $2, 0; 0, 2$).
:::

::: example Two circles touching inside {#ex-touching}
A circle $\omega$ touches a larger circle $\Omega$ from inside at $T$. A chord $AB$ of $\Omega$ touches $\omega$ at $P$. Prove that $TP$ bisects the angle $ATB$.
::: solution
**Idea:** the homothety centred at $T$ that blows $\omega$ up into $\Omega$ sends $P$ to a point where the tangent is parallel to $AB$ — the midpoint of an arc.

By [[#thm-similitude]], the homothety $h$ with centre $T$ and positive ratio $\frac{R}{r}$ maps $\omega$ onto $\Omega$. Let $M = h(P)$; it lies on $\Omega$ and on the ray $TP$. The tangent to $\omega$ at $P$ is the line $AB$, so its image — the tangent to $\Omega$ at $M$ — is parallel to $AB$ (part 2 of [[#thm-homothety]]).

The tangent at $M$ is perpendicular to the radius $OM$ of $\Omega$, so $OM \perp AB$: the radius $OM$ is on the perpendicular bisector of the chord $AB$, and $M$ is the midpoint of an arc $AB$ — the one not containing $T$, since $M$ lies beyond $P$ on the ray from $T$. Equal arcs $AM = MB$ give equal inscribed angles $\angle ATM = \angle MTB$. So $TM$, which is the line $TP$, bisects the angle $ATB$.
:::
:::

::: quiz
Two circles of radii $3$ and $6$ touch externally at $T$. Which homothety maps the small circle to the large one and fixes $T$?
- [ ] Centre $T$, ratio $2$
- [x] Centre $T$, ratio $-2$
- [ ] Centre $T$, ratio $\frac12$
- [ ] No homothety fixes $T$
::: solution
For circles touching from outside, the point of contact is the **internal** centre of similitude: it lies between the centres, so the ratio is negative, and $\lvert k\rvert = \frac63 = 2$.
:::
:::

## Rotation

::: definition Rotation {#def-rotation}
The **rotation** about a centre $O$ through an angle $\theta$ sends each point $X$ to the point $X'$ with $OX' = OX$ and $\angle XOX' = \theta$, measured anticlockwise (for negative $\theta$, clockwise). The centre is the only point that does not move (unless $\theta$ is a multiple of $360^\circ$).
:::

::: theorem Properties of a rotation {#thm-rotation}
A rotation through $\theta$ keeps lengths and angles, and it turns every line through the angle $\theta$: if a segment $XY$ is mapped to $X'Y'$, then $X'Y' = XY$ and the angle between the lines $XY$ and $X'Y'$ is $\theta$ (or $180^\circ - \theta$, as an angle between undirected lines).
:::

::: proof
Rotating the whole plane about $O$ through $\theta$ is a rigid motion: the triangles $OXY$ and $OX'Y'$ are congruent (SAS: $OX = OX'$, $OY = OY'$, and $\angle XOY = \angle X'OY'$ because both rays have been turned through the same angle). So $X'Y' = XY$. The vector $\overrightarrow{XY}$ is turned through $\theta$ along with everything else — in coordinates, rotation about the origin multiplies every position vector, and so every difference of position vectors, by the rotation matrix — so the direction of $X'Y'$ is the direction of $XY$ turned through $\theta$.
:::

The rule of thumb: **look for a rotation when a figure has two equal segments with a common end point**, especially with a "nice" angle ($60^\circ$ in equilateral triangles, $90^\circ$ in squares) between them.

::: example Equilateral triangles on two sides {#ex-equilateral}
On the sides $AB$ and $AC$ of a triangle $ABC$, equilateral triangles $ABD$ and $ACE$ are drawn outwards. Prove that $BE = DC$, and that the lines $BE$ and $DC$ meet at an angle of $60^\circ$.
::: solution
**Idea:** the rotation about $A$ through $60^\circ$ sends $D$ to $B$ and $C$ to $E$, so it sends the segment $DC$ to the segment $BE$.

Name the corners so that $A$, $B$, $C$ go anticlockwise. Since $ABD$ is drawn outwards, $D$ lies clockwise from $B$ round $A$, with $AD = AB$ and $\angle DAB = 60^\circ$: the anticlockwise rotation $\rho$ about $A$ through $60^\circ$ sends $D$ to $B$. Since $ACE$ is outwards, $E$ lies anticlockwise from $C$, with $AE = AC$ and $\angle CAE = 60^\circ$: the same rotation sends $C$ to $E$.

So $\rho$ maps the segment $DC$ onto the segment $BE$. By [[#thm-rotation]], $BE = DC$ and the lines meet at $60^\circ$.
:::
:::

::: widget transform2d
matrix: 0.5, -0.866; 0.866, 0.5
vector: 3, 1
caption: The rotation through $60^\circ$ about the origin: its matrix is $\begin{pmatrix}\cos 60^\circ & -\sin 60^\circ\\ \sin 60^\circ & \cos 60^\circ\end{pmatrix} \approx \begin{pmatrix}0.5 & -0.866\\ 0.866 & 0.5\end{pmatrix}$. The unit square keeps its shape and area (determinant $1$). Drag the vector and compare it with its image: same length, $60^\circ$ apart. Change the entries to $0, -1; 1, 0$ for the quarter-turn used in [[#ex-squares]].
:::

::: example Squares on two sides {#ex-squares}
On the sides $AB$ and $AC$ of a triangle $ABC$, squares $ABDE$ and $ACFG$ are drawn outwards (so $AE \perp AB$ and $AG \perp AC$). Prove that $BG = CE$ and $BG \perp CE$.
::: solution
**Idea:** the same argument with a quarter-turn.

With $A$, $B$, $C$ anticlockwise, the corner $E$ of the outer square on $AB$ lies clockwise from $B$ round $A$, with $AE = AB$ and $\angle EAB = 90^\circ$; the corner $G$ of the outer square on $AC$ lies anticlockwise from $C$, with $AG = AC$ and $\angle CAG = 90^\circ$. So the anticlockwise quarter-turn about $A$ sends $E \mapsto B$ and $C \mapsto G$, and therefore the segment $EC$ onto the segment $BG$. By [[#thm-rotation]], $BG = CE$ and $BG \perp CE$.
:::
:::

::: remark Spiral similarity
A rotation followed by a homothety with the same centre is a **spiral similarity**. If segments $AB$ and $CD$ are not parallel, there is exactly one spiral similarity taking $A \mapsto C$ and $B \mapsto D$, and its centre is the second meeting point of the circles $ABP$ and $CDP$, where $P$ is the meeting point of the lines $AC$ and $BD$. The two-circle configuration of [[olympiad-geometry-2/cyclic-quadrilaterals]], where all the triangles $QAB$ are similar, is exactly such a spiral similarity centred at $Q$. Spiral similarities are a favourite tool at the International Mathematical Olympiad.
:::

## Reflection

::: theorem Two reflections make a rotation {#thm-two-reflections}
Let $s_1$ and $s_2$ be the reflections in two lines $\ell_1$ and $\ell_2$. If the lines meet at $O$ at an angle $\alpha$, then reflecting in $\ell_1$ and then in $\ell_2$ is the rotation about $O$ through $2\alpha$ (in the direction from $\ell_1$ to $\ell_2$). If the lines are parallel at distance $d$, it is a translation by $2d$ perpendicular to them.
:::

::: proof
Take $\ell_1$ and $\ell_2$ through $O$, at directions $\beta$ and $\beta + \alpha$ (measured anticlockwise from a fixed ray from $O$). Reflection in a line through $O$ keeps the distance from $O$, and sends a point at direction $\varphi$ to direction $2\beta - \varphi$ (the line at direction $\beta$ is the mirror, so $\beta - \varphi$ becomes $\varphi - \beta$). Reflecting then in $\ell_2$ sends direction $2\beta - \varphi$ to $2(\beta + \alpha) - (2\beta - \varphi) = \varphi + 2\alpha$. So every point keeps its distance from $O$ and is turned through $2\alpha$: a rotation.

For parallel lines, take them as $x = 0$ and $x = d$. The first reflection sends $(x, y)$ to $(-x, y)$, the second sends that to $(2d + x, y)$: a translation by $2d$.
:::

The best-known use of reflection is for shortest paths, as in Heron's problem ([[olympiad-geometry-1/triangle-facts]]): to find the shortest path from $A$ to a line and then to $B$, reflect $A$ in the line; every path $A \to P \to B$ has the same length as $A' \to P \to B$, and the straight segment $A'B$ is the shortest of these.

::: example A shortest path {#ex-river}
Points $A = (0, 3)$ and $B = (6, 5)$ are on the same side of the $x$-axis. Find the shortest length of a path from $A$ to a point $P$ of the $x$-axis and then to $B$, and the point $P$.
::: solution
**Idea:** reflect $A$ in the axis and go straight.

The reflection of $A$ is $A' = (0, -3)$, and $AP = A'P$ for every $P$ on the axis. So $AP + PB = A'P + PB \ge A'B$ (triangle inequality), with equality when $P$ is on the segment $A'B$. The minimum is
$$
A'B = \sqrt{6^2 + 8^2} = 10.
$$
The line $A'B$ is $y = -3 + \frac43 x$, which meets the axis at $x = \frac94$: $P = \left(\frac94, 0\right)$. (Check: $AP = \sqrt{\frac{81}{16} + 9} = \frac{15}{4}$ and $PB = \sqrt{\frac{225}{16} + 25} = \frac{25}{4}$, total $10$.)
:::
:::

::: widget plot
f: sqrt(x^2 + 9) + sqrt((x - 6)^2 + 25)
x: -2, 9
y: 8, 14
points: 2.25, 10
labels: $AP + PB$
caption: The length of the path $A \to P \to B$ of [[#ex-river]] when $P = (x, 0)$. The minimum is exactly $10$, at $x = \frac94$, where the path obeys the law of reflection: it makes equal angles with the axis on the way in and on the way out.
:::

::: example A triangle in an angle {#ex-angle}
An angle with vertex $O$ measures $30^\circ$, and $P$ is a point inside it with $OP = 10$. Points $X$ and $Y$ are chosen on the two arms. Find the smallest possible perimeter of the triangle $PXY$.
::: solution
**Idea:** reflect $P$ in both arms; the perimeter becomes a path between the two reflections.

Let $P_1$ and $P_2$ be the reflections of $P$ in the arms containing $X$ and $Y$. Then $PX = P_1X$ and $PY = P_2Y$, so
$$
PX + XY + YP = P_1X + XY + YP_2 \ge P_1P_2,
$$
with equality when $X$ and $Y$ are where the segment $P_1P_2$ crosses the arms. By [[#thm-two-reflections]], $P_2$ is obtained from $P_1$ by reflecting back in the first arm (to $P$) and then in the second, that is by a rotation about $O$ through $2 \cdot 30^\circ = 60^\circ$. So $OP_1 = OP_2 = OP = 10$ and $\angle P_1OP_2 = 60^\circ$: the triangle $OP_1P_2$ is equilateral, and $P_1P_2 = 10$. The smallest perimeter is $10$. (Because $60^\circ < 180^\circ$, the segment $P_1P_2$ does cross both arms, so the minimum is reached.)
:::
:::

::: warning Keep track of direction
"Rotate through $60^\circ$" is only half a description: say about which point and in which direction. In [[#ex-equilateral]] the triangles are both drawn *outwards*, which is why one rotation works for both; with one inwards and one outwards, the two rotations go in opposite directions and the argument fails. Draw the figure with a definite orientation ($A$, $B$, $C$ anticlockwise) and check where each point goes.
:::

::: application Mirrors and periscopes
Two mirrors at an angle $\alpha$ turn every light ray through $2\alpha$ ([[#thm-two-reflections]]), whatever direction the ray comes in from — which is why a corner reflector made of mirrors at right angles (three of them, in space) sends light straight back where it came from. Such reflectors are used on bicycles, road signs, and on the Moon, where reflectors left by the Apollo missions are still used to measure the distance from the Earth by laser.
:::

::: history
Reflection was used to find shortest paths by Heron of Alexandria in the first century AD, in his explanation of the law of reflection of light. The systematic view of geometry as the study of properties unchanged by a group of transformations was proposed by Felix Klein in his Erlangen programme of 1872: Euclidean geometry studies what is kept by rigid motions (rotations, reflections, translations), and similarity geometry what is kept when homotheties are added.
:::

## Where this leads

Transformations give short, conceptual proofs, and olympiad solutions often say only "consider the homothety at $T$" and leave the rest as routine. The calculations behind them — coordinates of images, rotation matrices, lengths — are in [[olympiad-geometry-2/trig-and-coordinates]]; complex numbers, where a rotation is multiplication by $\cos\theta + i\sin\theta$, are in [[olympiad-algebra-2/complex-numbers-and-roots-of-unity]]. Transformations as matrices belong to linear algebra at university.

::: summary
- A homothety with ratio $k$ multiplies lengths by $\lvert k\rvert$, sends lines to parallel lines and circles to circles ([[#thm-homothety]]).
- Two circles of different radii have an external and an internal centre of similitude dividing $O_1O_2$ in the ratio $r_1 : r_2$; a point of contact is one of them ([[#thm-similitude]]).
- The homothety at $G$ with ratio $-\frac12$ sends $ABC$ to its medial triangle and $H$ to $O$ ([[#ex-euler]]).
- A rotation through $\theta$ keeps lengths and turns every line through $\theta$ ([[#thm-rotation]]): look for it when two equal segments share an end point.
- Two reflections in lines at angle $\alpha$ make a rotation through $2\alpha$; in parallel lines, a translation ([[#thm-two-reflections]]).
- Reflect to straighten paths: shortest routes and smallest perimeters.
:::

## Exercises

::: exercise Area under a homothety {level=1 check="20"}
A triangle of area $5$ is mapped by a homothety with ratio $-2$. What is the area of the image?
::: solution
Areas are multiplied by $k^2 = 4$ ([[#thm-homothety]]), so the image has area $20$. The negative sign turns the triangle round but does not change its size.
:::
:::

::: exercise The external centre {level=1 check="8"}
Two circles have radii $2$ and $6$, and their centres $O_1$, $O_2$ are $16$ apart. How far is the external centre of similitude from $O_1$?
::: solution
By [[#thm-similitude]], the external centre $E$ is outside the segment, with $\frac{EO_1}{EO_2} = \frac26 = \frac13$; it lies beyond the smaller circle, so $EO_2 = EO_1 + 16$. Then $3\,EO_1 = EO_1 + 16$, and $EO_1 = 8$.
:::
:::

::: exercise Down to the river and back {level=2 check="13"}
Find the shortest length of a path from $A = (0, 4)$ to a point of the $x$-axis and then to $B = (12, 1)$.
::: solution
**Idea:** as in [[#ex-river]], reflect $A$ to $A' = (0, -4)$. The shortest path has length $A'B = \sqrt{12^2 + 5^2} = 13$.
:::
:::

::: exercise A narrower angle {level=2 check="7.713"}
An angle with vertex $O$ measures $40^\circ$, and $P$ is inside it with $OP = 6$. Find the smallest perimeter of a triangle $PXY$ with $X$ and $Y$ on the arms (give the exact value, or the value to $3$ decimal places).
::: solution
**Idea:** as in [[#ex-angle]], reflect $P$ in both arms to $P_1$, $P_2$. Then $OP_1 = OP_2 = 6$ and $\angle P_1OP_2 = 80^\circ$, and the smallest perimeter is $P_1P_2$. In the isosceles triangle $OP_1P_2$, half of the base is $6\sin 40^\circ$, so
$$
P_1P_2 = 12\sin 40^\circ \approx 7.713.
$$
:::
:::

::: exercise Parallel tangents {level=2}
Two circles touch externally at $T$. A line through $T$ meets the first circle again at $A$ and the second again at $B$. Prove that the tangents at $A$ and $B$ are parallel.
::: solution
**Idea:** the point of contact is a centre of similitude.

By [[#thm-similitude]], the homothety $h$ with centre $T$ and ratio $-\frac{r_2}{r_1}$ maps the first circle onto the second. It maps the line $TA$ to itself (the line passes through the centre), so it maps $A$, the second meeting point of this line with the first circle, to the second meeting point of the line with the second circle, which is $B$. The tangent at $A$ is mapped to the tangent at $B$, and a homothety maps every line to a parallel line. So the tangents are parallel.
:::
:::

::: exercise Three equilateral triangles {level=3}
On the sides of a triangle $ABC$, equilateral triangles $BCX$, $CAY$, $ABZ$ are drawn outwards. Prove that $AX = BY = CZ$.
::: hint
Use [[#ex-equilateral]] twice, with different corners as the centre of rotation.
:::
::: solution
**Idea:** each pair of the three segments is related by a $60^\circ$ rotation about a corner.

The rotation about $C$ through $60^\circ$ (in the suitable direction) sends $X$ to $B$ and $A$ to $Y$: indeed $CX = CB$ with $\angle XCB = 60^\circ$, and $CA = CY$ with $\angle ACY = 60^\circ$, and because both triangles are outwards, both turns are in the same direction, exactly as in [[#ex-equilateral]] (with $C$ in place of $A$). So it sends the segment $XA$ to the segment $BY$, and $AX = BY$. The same argument with the rotation about $A$ gives $BY = CZ$ (it sends $Z \mapsto B$ and $C \mapsto Y$, hence $ZC \mapsto BY$). So $AX = BY = CZ$.

(The three lines also make $60^\circ$ angles with each other, and in fact pass through one point — the **Fermat point**, which minimises the sum of the distances to $A$, $B$, $C$ when all angles are less than $120^\circ$.)
:::
:::

::: exercise Monge's theorem {level=3}
Three circles have different radii and centres not on a line. For each pair, let the external centre of similitude be $E_{12}$, $E_{23}$, $E_{31}$. Prove that these three points are collinear.
::: hint
Use [[#thm-similitude]] for the ratios and the converse of Menelaus' theorem ([[olympiad-geometry-2/ceva-and-menelaus]]) in the triangle $O_1O_2O_3$.
:::
::: solution
**Idea:** the ratios in which the external centres divide the sides of $O_1O_2O_3$ multiply to $1$, and all three points are outside the sides.

$E_{12}$ lies on the line $O_1O_2$, outside the segment, with $\frac{O_1E_{12}}{E_{12}O_2} = \frac{r_1}{r_2}$; similarly $\frac{O_2E_{23}}{E_{23}O_3} = \frac{r_2}{r_3}$ and $\frac{O_3E_{31}}{E_{31}O_1} = \frac{r_3}{r_1}$. The product is
$$
\frac{r_1}{r_2}\cdot\frac{r_2}{r_3}\cdot\frac{r_3}{r_1} = 1,
$$
and all three points lie on extensions of the sides of the triangle $O_1O_2O_3$ — an odd number. By the converse of Menelaus' theorem, $E_{12}$, $E_{23}$, $E_{31}$ are collinear.
:::
:::

::: exercise The shooting lemma {level=3}
In the figure of [[#ex-touching]], let $M$ be the midpoint of the arc $AB$ of $\Omega$ not containing $T$ (so $M$ lies on the line $TP$). Prove that $MA^2 = MP\cdot MT$.
::: hint
Find two similar triangles with $M$ as a common corner.
:::
::: solution
**Idea:** equal arcs give equal angles, and the triangles $MAP$ and $MTA$ share the angle at $M$.

The arcs $MA$ and $MB$ are equal, so the inscribed angles on them are equal: $\angle MAB = \angle MTA$ ($\angle MAB$ stands on the arc $MB$, $\angle MTA$ on the arc $MA$). In the triangles $MAP$ and $MTA$: $\angle MAP = \angle MAB = \angle MTA$, and the angle at $M$ is common ($P$ lies on the segment $MT$). So $\triangle MAP \sim \triangle MTA$, and
$$
\frac{MA}{MT} = \frac{MP}{MA}, \qquad\text{that is}\qquad MA^2 = MP\cdot MT.
$$
Since $P$ and $T$ both lie on $\omega$, the product $MP\cdot MT$ is the power of $M$ with respect to $\omega$ ([[olympiad-geometry-2/power-of-a-point]]). So the tangents from $M$ to $\omega$ have length $MA = MB$, and the circle with centre $M$ through $A$ and $B$ crosses $\omega$ at right angles.
:::
:::

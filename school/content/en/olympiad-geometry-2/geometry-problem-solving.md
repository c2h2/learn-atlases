You now have a full toolkit: angle chasing and cyclic quadrilaterals, the triangle centres, Ceva and Menelaus, the power of a point, transformations, and computation. But a real olympiad problem does not say which tool to use, and the difficulty is usually not in any single step — it is in *finding* the steps. This last chapter is about that search: how to start, what to look for, and what to do when you are stuck. It also collects a few configurations that appear again and again, and ends with problems that mix everything.

None of this is a recipe. Strong problem solvers have simply seen many configurations and tried many approaches, so that the right idea comes to mind sooner. The aim here is to make the search deliberate rather than lucky.

## Start with the figure

Almost every successful solution begins with a **large, accurate figure**, drawn with ruler and compasses (or on a computer). A careful figure does three things.

1. **It suggests the answer.** If the problem asks you to find an angle, measure it. If it asks you to prove that three points are collinear, the figure shows the line — and often shows *more*: a fourth point on the same line, a circle through several points, two segments that look equal. These extra observations are frequently the key.
2. **It catches configuration issues.** Is the point inside or outside the triangle? Does the order of points on the circle change in another figure? A second figure, drawn with a different shape of triangle, shows which facts are robust and which were accidents of the first drawing.
3. **It suggests special cases.** Before attacking the general problem, solve it when the triangle is isosceles, right-angled or equilateral, or when a moving point is at a special position. The special case often reveals the general idea, and it is a check on any answer you find later.

::: example Guess from a special case {#ex-special}
$P$ is a point on the side $BC$ of triangle $ABC$, and $O_1$, $O_2$ are the circumcentres of triangles $ABP$ and $ACP$. Prove that triangle $AO_1O_2$ is similar to triangle $ABC$ (assume $B$ and $C$ are acute).
::: solution
**Idea:** first look at a special position of $P$ to see *why* it might be true; then prove it with central and inscribed angles.

*Special case.* Let $P$ be the foot of the altitude from $A$. Then $\angle APB = \angle APC = 90^\circ$, so the circles $ABP$ and $ACP$ have diameters $AB$ and $AC$, and $O_1$, $O_2$ are the midpoints of $AB$ and $AC$. Triangle $AO_1O_2$ is the image of $ABC$ under the homothety at $A$ with ratio $\frac12$: similar, as claimed. This suggests that the angles at $O_1$ and $O_2$ are $B$ and $C$ in general.

*General case.* The line $O_1O_2$ joins the centres of two circles that meet at $A$ and $P$, so it is the perpendicular bisector of their common chord $AP$ ([[olympiad-geometry-2/power-of-a-point]]). In the isosceles triangle $O_1AP$ the line $O_1O_2$ therefore bisects the apex angle, so $\angle AO_1O_2 = \frac12\angle AO_1P$. The angle $\angle AO_1P$ is the central angle on the chord $AP$ of the first circle, and the inscribed angle on the same chord is $\angle ABP = B$ (acute), so $\angle AO_1P = 2B$ and $\angle AO_1O_2 = B$. In the same way $\angle AO_2O_1 = C$. Two angles equal, so $\triangle AO_1O_2 \sim \triangle ABC$.
:::
:::

## Know the standard configurations

Many problems are built on a small number of configurations. When one of them appears in the figure, its whole list of properties becomes available at once. Here are the most important ones from this course.

- **Two right angles on a segment** give a circle with that segment as diameter: the feet of altitudes and the orthocentre produce six such circles ([[olympiad-geometry-2/cyclic-quadrilaterals]]).
- **The incentre–excentre lemma**: the bisector from $A$ meets the circumcircle at the midpoint $M$ of the arc $BC$, with $MB = MC = MI = MI_A$ ([[olympiad-geometry-2/triangle-centres]]).
- **Reflections of the orthocentre**: in a side, onto the circumcircle; in the midpoint of a side, onto the point opposite $A$ (the lemma below).
- **Tangent circles**: the point of contact is a centre of homothety ([[olympiad-geometry-2/transformations-in-proofs]]).
- **Three circles meeting in pairs**: the common chords are concurrent at the radical centre ([[olympiad-geometry-2/power-of-a-point]]).

::: lemma The antipode and the orthocentre {#lem-antipode}
Let $A'$ be the point of the circumcircle of $ABC$ diametrically opposite $A$ (the **antipode** of $A$), $H$ the orthocentre and $M$ the midpoint of $BC$. Then $M$ is the midpoint of $HA'$; in other words, the reflection of $H$ in $M$ is $A'$, and $H$, $M$, $A'$ are collinear.
:::

::: proof
Put the origin at the circumcentre $O$. Then $\mathbf h = \mathbf a + \mathbf b + \mathbf c$ ([[olympiad-geometry-2/triangle-centres]]), $\mathbf m = \frac12(\mathbf b + \mathbf c)$ and $\mathbf a' = -\mathbf a$. The reflection of $H$ in $M$ is
$$
2\mathbf m - \mathbf h = (\mathbf b + \mathbf c) - (\mathbf a + \mathbf b + \mathbf c) = -\mathbf a = \mathbf a'.
$$
(A synthetic proof: $BA' \perp AB$ because $AA'$ is a diameter, and $CH \perp AB$, so $BA' \parallel CH$; in the same way $CA' \parallel BH$. So $BHCA'$ is a parallelogram, and its diagonals bisect each other at $M$.)
:::

::: example A right angle on the circumcircle {#ex-queue}
In an acute triangle $ABC$ with orthocentre $H$, let $M$ be the midpoint of $BC$. The ray from $M$ through $H$ meets the circumcircle at $X$. Prove that $\angle AXH = 90^\circ$.
::: solution
**Idea:** recognise the configuration — the line $MH$ passes through the antipode $A'$ — and then use the angle in a semicircle.

By [[#lem-antipode]], the line $MH$ passes through $A'$, with $M$ between $H$ and $A'$. So the line $MH$ meets the circumcircle at $A'$ (on one side of $M$) and at $X$ (on the other side, beyond $H$); in particular $X$, $H$, $A'$ are collinear. Since $AA'$ is a diameter, $\angle AXA' = 90^\circ$, and since $H$ lies on the segment $XA'$, $\angle AXH = \angle AXA' = 90^\circ$.

So $X$ also lies on the circle with diameter $AH$. Such points, where a circle through two special points meets the circumcircle, are the favourite hidden objects of modern olympiad geometry.
:::
:::

::: example When the angle at $A$ is $60^\circ$ {#ex-sixty}
In an acute triangle $ABC$ with $\angle A = 60^\circ$, prove that the incentre $I$ is equally far from the circumcentre $O$ and the orthocentre $H$.
::: solution
**Idea:** combine three standard facts: $AH = 2R\cos A$, the lines $AO$ and $AH$ make equal angles with the sides, and $I$ lies on the bisector of $A$.

*Step 1: $AH = AO$.* By [[olympiad-geometry-2/trig-and-coordinates]], $AH = 2R\cos A = 2R\cos 60^\circ = R = AO$.

*Step 2: $AI$ bisects the angle $OAH$.* The altitude gives $\angle BAH = 90^\circ - B$. In the isosceles triangle $AOC$ the central angle is $\angle AOC = 2B$, so $\angle OAC = \frac12(180^\circ - 2B) = 90^\circ - B$. So $\angle BAH = \angle OAC$: the lines $AH$ and $AO$ are reflections of each other in the bisector $AI$ (they are **isogonal**). Hence $AI$ bisects the angle $OAH$.

*Step 3.* In the isosceles triangle $OAH$ ($AO = AH$), the bisector of the apex angle is the perpendicular bisector of the base $OH$. The point $I$ lies on it, so $IO = IH$. (If $O = H$ the triangle is equilateral and there is nothing to prove.)
:::
:::

::: quiz
In triangle $ABC$, $A'$ is the antipode of $A$ on the circumcircle and $H$ the orthocentre. What kind of quadrilateral is $BHCA'$?
- [ ] A rectangle
- [ ] A kite
- [x] A parallelogram
- [ ] A cyclic quadrilateral
::: solution
Its opposite sides are parallel ($BA' \parallel CH$, both perpendicular to $AB$; $CA' \parallel BH$, both perpendicular to $AC$), so it is a parallelogram, and its diagonals $HA'$ and $BC$ bisect each other at $M$ ([[#lem-antipode]]).
:::
:::

## Work backwards: phantom points

A powerful trick when you must prove that some point $X$, defined in a complicated way, has a simple property: **define a new point $X'$ that obviously has the property, prove that $X'$ satisfies the definition of $X$, and conclude that $X' = X$.** The new point is sometimes called a **phantom point**. The method needs a uniqueness statement at the end ("two lines meet in only one point").

::: lemma Where the bisector meets the perpendicular bisector {#lem-arc}
In a triangle with $AB \ne AC$, the bisector of the angle $A$ and the perpendicular bisector of $BC$ meet on the circumcircle, at the midpoint of the arc $BC$ not containing $A$.
:::

::: proof
Let $X$ be the meeting point of the two lines; we cannot easily compute where it is. Instead let $M$ be the midpoint of the arc $BC$ not containing $A$ — the phantom point. Then:

- $MB = MC$ (equal arcs have equal chords), so $M$ is on the perpendicular bisector of $BC$;
- $\angle BAM = \angle MAC$ (inscribed angles on equal arcs), so $M$ is on the bisector of the angle $A$.

So $M$ lies on both lines. The two lines are different (the perpendicular bisector passes through $A$ only if $AB = AC$), so they meet in exactly one point, and $X = M$.
:::

The phantom point method turns "prove that the intersection has property $P$" into "find the point with property $P$ and check that it lies on both lines" — usually much easier, because we know where the phantom point is.

::: warning Do not assume what you want to prove
The phantom point method is valid only because of the final uniqueness step. A common error in olympiad scripts is to draw the figure *assuming* the conclusion (say, that three lines meet), use this in the angle chase, and "prove" the conclusion. Ask of every step: does it use only the given facts, or does it secretly use what I am trying to prove? Working backwards is fine for *finding* a proof, but the written proof must go forwards.
:::

## When ideas run out, compute

The other road, from [[olympiad-geometry-2/trig-and-coordinates]]: set up coordinates or angles and calculate. The **butterfly theorem** is a classical result whose synthetic proofs are tricky but whose coordinate proof is short, provided the axes are chosen well.

::: theorem The butterfly theorem {#thm-butterfly}
Let $M$ be the midpoint of a chord $PQ$ of a circle. Two other chords $AB$ and $CD$ pass through $M$. If the chords $AC$ and $BD$ meet the line $PQ$ at $X$ and $Y$, then $MX = MY$.
:::

::: proof
**Idea:** put $M$ at the origin and $PQ$ on the $x$-axis. Then the centre lies on the $y$-axis, and the two chords through $M$ are lines $y = m_1x$ and $y = m_2x$. Everything reduces to the sum of reciprocals of the roots of a quadratic.

Let $P = (-p, 0)$ and $Q = (p, 0)$. The centre is on the perpendicular bisector of $PQ$, the $y$-axis, so the circle is $x^2 + y^2 - 2ky - p^2 = 0$ for some $k$ (it passes through $(\pm p, 0)$).

The line $y = m_1x$ meets the circle where $(1 + m_1^2)x^2 - 2km_1x - p^2 = 0$. Its roots are the $x$-coordinates $x_A$, $x_B$ of $A$ and $B$, and by the formulas for the sum and product of roots,
$$
\frac{1}{x_A} + \frac{1}{x_B} = \frac{x_A + x_B}{x_Ax_B} = \frac{2km_1}{-p^2}.
$$ {#eq-recip}
In the same way $\frac{1}{x_C} + \frac{1}{x_D} = -\frac{2km_2}{p^2}$ for the line $y = m_2x$.

The line through $A = (x_A, m_1x_A)$ and $C = (x_C, m_2x_C)$ meets the $x$-axis at
$$
x_X = \frac{x_Ax_C(m_2 - m_1)}{m_2x_C - m_1x_A}, \qquad\text{so}\qquad \frac{1}{x_X} = \frac{1}{m_2 - m_1}\left(\frac{m_2}{x_A} - \frac{m_1}{x_C}\right).
$$
(To find $x_X$, solve for the point of the line $AC$ with $y = 0$.) In the same way, for the line through $B$ and $D$, $\frac{1}{x_Y} = \frac{1}{m_2 - m_1}\left(\frac{m_2}{x_B} - \frac{m_1}{x_D}\right)$. Adding and using [[#eq-recip]],
$$
\frac{1}{x_X} + \frac{1}{x_Y} = \frac{1}{m_2 - m_1}\left(m_2\cdot\frac{-2km_1}{p^2} - m_1\cdot\frac{-2km_2}{p^2}\right) = 0.
$$
So $x_Y = -x_X$, which says exactly that $MX = MY$.
:::

::: widget plot
f: 1 + sqrt(10 - x^2); 1 - sqrt(10 - x^2); 0*sqrt(9 - x^2); x + 0*sqrt((x - (1-sqrt(19))/2)*((1+sqrt(19))/2 - x)); -2x + 0*sqrt((x + 1.8)*(1 - x)); -2 + 2.78630*(x - 1); 3.6 - 43.79449*(x + 1.8)
labels: ; ; chord $PQ$; $AB$; $CD$; $AC$; $BD$
points: 0,0; 2.6794,2.6794; -1.6794,-1.6794; 1,-2; -1.8,3.6; 1.7178,0; -1.7178,0
x: -5, 5
y: -3, 5
equal: true
caption: The circle $x^2 + (y - 1)^2 = 10$ with the chord $PQ$ from $(-3, 0)$ to $(3, 0)$, midpoint $M = (0, 0)$. The chords $AB$ on $y = x$ and $CD$ on $y = -2x$ pass through $M$. The lines $AC$ and $BD$ cross $PQ$ at $x = \pm(2\sqrt{19} - 7) \approx \pm 1.718$ — symmetric about $M$, as the butterfly theorem says.
:::

Trigonometry plays the same role for angle problems. The most famous example is a triangle in which every angle is a whole number of degrees and yet the unknown angle seems impossible to reach by angle chasing.

::: example Langley's problem {#ex-langley}
Triangle $ABC$ has $AB = AC$ and $\angle A = 20^\circ$. The point $D$ on $AC$ satisfies $\angle DBC = 60^\circ$, and the point $E$ on $AB$ satisfies $\angle ECB = 50^\circ$. Find $\angle BDE$.
::: solution
**Idea:** angle chasing alone gets stuck — every angle around $D$ and $E$ depends on the unknown one. So compute two lengths from $B$ with the sine rule and solve the triangle $BDE$.

The base angles are $\angle B = \angle C = 80^\circ$. Take $BC = 1$.

- Triangle $EBC$: angles $80^\circ$ at $B$, $50^\circ$ at $C$, so $50^\circ$ at $E$. It is isosceles: $BE = BC = 1$.
- Triangle $DBC$: angles $60^\circ$ at $B$, $80^\circ$ at $C$, so $40^\circ$ at $D$. The sine rule gives $BD = \frac{\sin 80^\circ}{\sin 40^\circ} = 2\cos 40^\circ$ (since $\sin 80^\circ = 2\sin 40^\circ\cos 40^\circ$).
- Triangle $BDE$: $\angle EBD = 80^\circ - 60^\circ = 20^\circ$. Let $\angle BDE = x$; then $\angle BED = 160^\circ - x$, and the sine rule gives
$$
\frac{BE}{\sin x} = \frac{BD}{\sin(160^\circ - x)}, \qquad\text{that is}\qquad \sin(160^\circ - x) = 2\cos 40^\circ\sin x.
$$
Try $x = 30^\circ$: the left side is $\sin 130^\circ = \sin 50^\circ = \cos 40^\circ$, and the right side is $2\cos 40^\circ\cdot\frac12 = \cos 40^\circ$. It works.

It is the only solution: dividing by $\sin x$, the equation reads $\frac{\sin(160^\circ - x)}{\sin x} = \sin 160^\circ\cot x - \cos 160^\circ = 2\cos 40^\circ$, and the middle expression is strictly decreasing for $0^\circ < x < 160^\circ$ (because $\cot x$ is decreasing and $\sin 160^\circ > 0$). So $\angle BDE = 30^\circ$.

(There are synthetic solutions, but each needs a cleverly placed extra point; finding one is a good challenge.)
:::
:::

::: widget polygon
points: 0,0; 10,0; 7.6604,13.2683; 1.7365,9.8481
angles: true
caption: The quadrilateral $BCDE$ of [[#ex-langley]] with $B = (0, 0)$ and $C = (10, 0)$. Read its angles: $80^\circ$ at $B$ and $C$, $70^\circ$ at $D$ and $130^\circ$ at $E$. Since $\angle BDC = 40^\circ$ (triangle $DBC$), the unknown angle is $\angle BDE = 70^\circ - 40^\circ = 30^\circ$, as computed. (Dragging the corners changes the problem.)
:::

## Writing it up

A solution is finished only when it is written so that a reader can check every step. Some habits of good olympiad write-ups:

- **State the configuration** you are working in ("$P$ lies between $A$ and $B$, as in the figure"), and if other configurations are possible, either treat them or explain why the argument does not depend on them. Directed angles, which are measured modulo $180^\circ$, are the professional tool for this.
- **Give a reason for every equality**: "$\angle ABD = \angle ACD$ (same arc $AD$)", "$MB = MI$ (incentre–excentre lemma)".
- **Name the key idea at the start** ("We show that $H$, $M$ and $A'$ are collinear and then use the angle in a semicircle"). A reader who knows the plan can follow the details.
- **In a computation, say what you are computing and why**, and keep it organised; then check the final result in a special case.

::: remark Where to go next
This course is an introduction to the geometry of the International Mathematical Olympiad. The next steps are directed angles, inversion, projective ideas (cross-ratio, poles and polars), complex numbers and barycentric coordinates. The books in this course's references, especially Evan Chen's *Euclidean Geometry in Mathematical Olympiads*, cover all of them.
:::

::: history
The International Mathematical Olympiad was first held in 1959 in Romania, with seven countries taking part; today more than a hundred countries send teams, and every year at least one of the six problems is a geometry problem. The Hungarian-American mathematician George Pólya described the art of solving problems — understand the problem, devise a plan, carry it out, look back — in his book *How to Solve It* (1945), still read by olympiad students today. Langley's problem of [[#ex-langley]] was published by Edward Langley in *The Mathematical Gazette* in 1922.
:::

## Where this leads

Every chapter of this course feeds into olympiad problems, and the companion courses [[olympiad-algebra-2]], [[olympiad-number-theory-2]] and [[olympiad-combinatorics-2]] do the same for the other three areas; their final chapters ([[olympiad-combinatorics-2/combinatorics-problem-solving]], [[olympiad-algebra-2/algebra-problem-solving]]) discuss strategy in those areas. Solving a lot of problems — and reading good solutions after you have tried — remains the best way to improve.

::: summary
- Start with a large accurate figure, a second figure for robustness, and special cases to guess the answer and the idea ([[#ex-special]]).
- Learn the standard configurations: right angles giving circles, the incentre–excentre lemma, reflections of $H$, and the antipode lemma $HM = MA'$ ([[#lem-antipode]]).
- Phantom points: construct the point with the desired property and show it is the given point, using uniqueness ([[#lem-arc]]).
- When synthetic ideas run out, compute: coordinates for the butterfly theorem ([[#thm-butterfly]]), the sine rule for Langley's problem ([[#ex-langley]]).
- Write up forwards, with the configuration stated and a reason for every step.
:::

## Exercises

::: exercise Three angles of $120^\circ$ {level=1 check="120"}
In an acute triangle with $\angle A = 60^\circ$, find $\angle BOC$ in degrees, and check that $\angle BHC$ and $\angle BIC$ have the same value.
::: solution
$\angle BOC = 2A = 120^\circ$, $\angle BHC = 180^\circ - A = 120^\circ$ and $\angle BIC = 90^\circ + \frac12 A = 120^\circ$ ([[olympiad-geometry-2/triangle-centres]]). So $B$, $C$, $O$, $H$, $I$ are concyclic — the circle has centre $M$, the arc midpoint, by the incentre–excentre lemma.
:::
:::

::: exercise The antipode {level=1 check="10"}
The circumcircle of triangle $ABC$ has radius $5$. The orthocentre $H$ is reflected in the midpoint of $BC$. How far is the image from $A$?
::: solution
By [[#lem-antipode]] the image is the antipode $A'$ of $A$, so its distance from $A$ is the diameter, $10$.
:::
:::

::: exercise Isogonal lines {level=2}
In an acute triangle, prove that $\angle BAH = \angle OAC$, and deduce that the bisector of the angle $A$ also bisects the angle $HAO$.
::: solution
**Idea:** compute both angles as $90^\circ - B$, as in [[#ex-sixty]].

Let $D$ be the foot of the altitude from $A$. In the right-angled triangle $ABD$, $\angle BAD = 90^\circ - B$, and $\angle BAH = \angle BAD$. In the isosceles triangle $AOC$, the central angle $\angle AOC = 2B$ (the triangle is acute, so $O$ and $B$ are on the same side of $AC$), and the base angles are $\angle OAC = \frac12(180^\circ - 2B) = 90^\circ - B$.

So $\angle BAH = \angle OAC$. Subtracting these equal angles from the equal halves $\angle BAI = \angle IAC$ gives $\angle HAI = \angle IAO$ (both $H$ and $O$ lie inside the angle $A$): the bisector $AI$ bisects the angle $HAO$.
:::
:::

::: exercise When is $AH = AO$? {level=2}
Prove that an acute triangle has $AH = AO$ if and only if $\angle A = 60^\circ$.
::: solution
**Idea:** both lengths are known in terms of $R$ and $A$.

$AO = R$, and $AH = 2R\cos A$ ([[olympiad-geometry-2/trig-and-coordinates]]). So $AH = AO$ exactly when $\cos A = \frac12$, and for an acute angle this means $A = 60^\circ$.
:::
:::

::: exercise A butterfly in numbers {level=2 check="2*sqrt(19)-7"}
Use the figure of the butterfly theorem: the circle $x^2 + (y - 1)^2 = 10$, $A = \left(\frac{1 + \sqrt{19}}{2}, \frac{1 + \sqrt{19}}{2}\right)$ on the line $y = x$, and $C = (1, -2)$ on the line $y = -2x$. Find the $x$-coordinate of the point $X$ where the line $AC$ meets the $x$-axis.
::: hint
Use the formula for $x_X$ in the proof of [[#thm-butterfly]], with $m_1 = 1$, $m_2 = -2$, $x_C = 1$.
:::
::: solution
**Idea:** substitute and rationalise.

First check the points: $C = (1, -2)$ gives $1 + 9 = 10$; for $A$, the line $y = x$ meets the circle where $2x^2 - 2x - 9 = 0$, whose positive root is $x_A = \frac{1 + \sqrt{19}}{2}$. Now
$$
x_X = \frac{x_Ax_C(m_2 - m_1)}{m_2x_C - m_1x_A} = \frac{-3x_A}{-2 - x_A} = \frac{3x_A}{2 + x_A} = \frac{3(1 + \sqrt{19})}{5 + \sqrt{19}}.
$$
Multiplying top and bottom by $5 - \sqrt{19}$: the bottom becomes $25 - 19 = 6$ and the top $3(5 - \sqrt{19} + 5\sqrt{19} - 19) = 3(4\sqrt{19} - 14)$. So $x_X = \frac{4\sqrt{19} - 14}{2} = 2\sqrt{19} - 7 \approx 1.718$, and by the butterfly theorem the line $BD$ meets the axis at $-(2\sqrt{19} - 7)$.
:::
:::

::: exercise A variation on Langley {level=3 check="20"}
Triangle $ABC$ has $AB = AC$ and $\angle A = 20^\circ$. The point $D$ on $AC$ satisfies $\angle DBC = 70^\circ$, and the point $E$ on $AB$ satisfies $\angle ECB = 60^\circ$. Find $\angle BDE$ in degrees.
::: hint
As in [[#ex-langley]]: with $BC = 1$, find $BD$ and $BE$ by the sine rule, then solve triangle $BDE$, where $\angle EBD = 10^\circ$. The identity $2\sin a\cos b = \sin(a + b) + \sin(a - b)$ helps to verify the answer exactly.
:::
::: solution
**Idea:** the same method — two lengths from $B$, then the sine rule in $BDE$.

With $BC = 1$ and $\angle B = \angle C = 80^\circ$:

- Triangle $DBC$ has angles $70^\circ$, $80^\circ$ and $30^\circ$ (at $D$), so $BD = \frac{\sin 80^\circ}{\sin 30^\circ} = 2\sin 80^\circ$.
- Triangle $EBC$ has angles $80^\circ$, $60^\circ$ and $40^\circ$ (at $E$), so $BE = \frac{\sin 60^\circ}{\sin 40^\circ}$.
- In triangle $BDE$, $\angle EBD = 80^\circ - 70^\circ = 10^\circ$. With $x = \angle BDE$, the sine rule gives $\frac{\sin(170^\circ - x)}{\sin x} = \frac{BD}{BE} = \frac{2\sin 80^\circ\sin 40^\circ}{\sin 60^\circ}$.

Try $x = 20^\circ$: the left side is $\frac{\sin 150^\circ}{\sin 20^\circ} = \frac{1}{2\sin 20^\circ}$. For the right side, $2\sin 80^\circ\sin 40^\circ = 2\cos 10^\circ\cos 50^\circ = \cos 40^\circ + \cos 60^\circ = \cos 40^\circ + \frac12$. The two sides are equal when $(\cos 40^\circ + \frac12)\cdot 2\sin 20^\circ = \sin 60^\circ$, and indeed
$$
2\sin 20^\circ\cos 40^\circ + \sin 20^\circ = (\sin 60^\circ - \sin 20^\circ) + \sin 20^\circ = \sin 60^\circ.
$$
As in [[#ex-langley]], the left side $\frac{\sin(170^\circ - x)}{\sin x}$ is strictly decreasing in $x$, so the solution is unique: $\angle BDE = 20^\circ$.
:::
:::

::: exercise The nine-point circle halves {level=3}
Prove that for every point $P$ on the circumcircle of triangle $ABC$, the midpoint of $HP$ lies on the nine-point circle.
::: hint
Find a homothety that maps the circumcircle onto the nine-point circle ([[olympiad-geometry-2/transformations-in-proofs]]).
:::
::: solution
**Idea:** the homothety with centre $H$ and ratio $\frac12$ halves every segment from $H$ — and it maps the circumcircle onto the nine-point circle.

Let $h$ be the homothety with centre $H$ and ratio $\frac12$. It maps $O$ to the midpoint of $HO$, which is the centre $N$ of the nine-point circle, and it maps the circumcircle (centre $O$, radius $R$) to the circle with centre $N$ and radius $\frac R2$ — which is the nine-point circle ([[olympiad-geometry-2/triangle-centres]]). For a point $P$ on the circumcircle, $h(P)$ is the midpoint of $HP$, so it lies on the nine-point circle. (Taking $P = A$, $B$, $C$ gives the three midpoints of $HA$, $HB$, $HC$; taking $P = A'$ gives the midpoint of $BC$, by [[#lem-antipode]].)
:::
:::

::: exercise A midpoint on a line through the incentre {level=3}
The incircle of triangle $ABC$ touches $BC$ at $D$, $I$ is the incentre and $M$ is the midpoint of $BC$. Prove that the line $MI$ passes through the midpoint of $AD$.
::: hint
Let $DE$ be the diameter of the incircle through $D$, and let the $A$-excircle touch $BC$ at $D'$. Show that $A$, $E$, $D'$ are collinear (a homothety at $A$) and that $M$ is the midpoint of $DD'$.
:::
::: solution
**Idea:** two midpoint facts — $I$ is the midpoint of $DE$ and $M$ is the midpoint of $DD'$ — make $MI$ parallel to $ED'$, which passes through $A$.

*Step 1: $A$, $E$, $D'$ are collinear.* The homothety with centre $A$ and ratio $\frac{r_a}{r}$ maps the incircle onto the $A$-excircle (both circles touch the two lines $AB$ and $AC$, and their centres lie on the bisector from $A$). The tangent to the incircle at $E$ is parallel to $BC$ (because $DE \perp BC$), and it lies on the side of the incircle nearer to $A$. Its image is a tangent to the excircle, parallel to $BC$, on the side further from $A$ — that is, $BC$ itself, touching at $D'$. So the homothety maps $E$ to $D'$, and $A$, $E$, $D'$ lie on one line.

*Step 2: $M$ is the midpoint of $DD'$.* $BD = s - b$ and $CD' = s - b$ ([[olympiad-geometry-2/power-of-a-point]], exercises), so $D$ and $D'$ are symmetric about $M$.

*Step 3.* In triangle $DED'$, $I$ is the midpoint of $DE$ and $M$ is the midpoint of $DD'$, so $MI \parallel ED'$ by the midpoint theorem; that is, $MI$ is parallel to the line $AD'$. In triangle $ADD'$, the line through the midpoint $M$ of $DD'$ parallel to $AD'$ passes through the midpoint of $AD$ (the converse of the midpoint theorem, or the intercept theorem). So the line $MI$ passes through the midpoint of $AD$.
:::
:::

Take a point $P$ and a circle. Draw any line through $P$ that cuts the circle, at $X$ and $Y$, and multiply the two distances $PX$ and $PY$. Now turn the line and do it again: you get the same product. Whatever line you choose, the product $PX \cdot PY$ depends only on the point and the circle. This number is the **power** of the point, and it is one of the most useful quantities in olympiad geometry: it links lengths to circles, gives a test for four points to be concyclic, and leads to the radical axis — a line that appears, unexpectedly, in a great many problems.

We met two special cases in [[olympiad-geometry-1/circle-problems]]: crossing chords ($AP\cdot PB = CP\cdot PD$) and the equal tangents from a point. This chapter puts them into one theorem.

## The power of a point

::: definition Power of a point {#def-power}
The **power** of a point $P$ with respect to a circle $\omega$ with centre $O$ and radius $r$ is
$$
\operatorname{pow}(P) = OP^2 - r^2.
$$ {#eq-power}
It is positive when $P$ is outside the circle, zero when $P$ is on it, and negative when $P$ is inside.
:::

::: theorem Power of a point {#thm-power}
Let a line through $P$ meet the circle $\omega$ at $X$ and $Y$. Then
$$
PX \cdot PY = \lvert \operatorname{pow}(P) \rvert = \lvert OP^2 - r^2 \rvert.
$$
In particular, if $P$ is outside $\omega$ and $PT$ is a tangent with point of contact $T$, then $PT^2 = OP^2 - r^2 = PX\cdot PY$ for every line through $P$ that cuts the circle.
:::

::: proof
Let $M$ be the foot of the perpendicular from $O$ to the line $XY$. The triangle $OXY$ is isosceles, so $M$ is the midpoint of $XY$; write $m = MX = MY$ and $t = PM$.

If $P$ is outside the circle, $P$ lies on the line beyond $X$ or $Y$, and the two distances are $t - m$ and $t + m$. If $P$ is inside, $P$ lies between $X$ and $Y$, and the distances are $m - t$ and $m + t$. Either way
$$
PX \cdot PY = \lvert t^2 - m^2 \rvert.
$$
By Pythagoras in the right-angled triangles $OMP$ and $OMX$, $t^2 = OP^2 - OM^2$ and $m^2 = r^2 - OM^2$. Subtracting, $t^2 - m^2 = OP^2 - r^2$, which proves the formula.

For the tangent, the radius $OT$ is perpendicular to $PT$, so $PT^2 = OP^2 - r^2$ by Pythagoras. (It is also the limit of a cutting line in which $X$ and $Y$ come together at $T$.)
:::

::: example Tangent and secant {#ex-numbers}
A circle has centre $O$ and radius $5$, and $OP = 13$. Find the length of the tangents from $P$. A line through $P$ meets the circle at $A$ and $B$ with $PA = 9$; find $PB$ and the chord $AB$.
::: solution
**Idea:** all three products are the same number, $\operatorname{pow}(P) = 13^2 - 5^2 = 144$.

The tangent length is $\sqrt{144} = 12$. Then $PA\cdot PB = 144$ gives $PB = 16$, and the chord is $AB = PB - PA = 7$.

Check: the line through $O$ meets the circle at distances $13 - 5 = 8$ and $13 + 5 = 18$ from $P$, and $8\cdot 18 = 144$ as well.
:::
:::

::: quiz
A point $P$ is at distance $3$ from the centre of a circle of radius $5$. What is $PX\cdot PY$ for any chord $XY$ through $P$?
- [ ] $4$
- [ ] $8$
- [x] $16$
- [ ] $34$
::: solution
$P$ is inside, so $PX\cdot PY = r^2 - OP^2 = 25 - 9 = 16$. For the chord perpendicular to $OP$, both pieces are $4$ (the $3, 4, 5$ triangle), and $4\cdot 4 = 16$.
:::
:::

::: warning Signs and positions
The formula $PX\cdot PY = OP^2 - r^2$ is for a point **outside**; inside it is $r^2 - OP^2$. A clean way to keep both cases together is to use signed lengths along the line, so that $\overrightarrow{PX}\cdot\overrightarrow{PY} = OP^2 - r^2$ always (the product is negative when $X$ and $Y$ lie on opposite sides of $P$). And when you use a secant, $PX$ and $PY$ are distances **from $P$** — not the chord $XY$ and one of its pieces.
:::

## The converse: four points on a circle

The power of a point is also a test for concyclic points — often easier to use than angles.

::: theorem Converse of the power of a point {#thm-converse}
Let the lines $AB$ and $CD$ meet at $P$, and suppose that either $P$ lies on both segments $AB$ and $CD$, or on neither. If $PA\cdot PB = PC\cdot PD$, then $A$, $B$, $C$, $D$ are concyclic.
:::

::: proof
Let $\omega$ be the circle through $A$, $B$, $C$. The line $CD$ meets $\omega$ at $C$ and at a second point $D'$ (if the line is a tangent at $C$, put $D' = C$).

If $P$ lies outside the segment $AB$, it is outside $\omega$ (a point inside a circle lies between the two ends of every chord through it), so it is also outside the chord $CD'$, and $D'$ is on the same side of $P$ as $C$. If $P$ lies inside the segment $AB$, it is inside $\omega$, and $D'$ is on the opposite side of $P$ from $C$. In both cases $D'$ is on the same side of $P$ as $D$ (by the assumption on $D$).

By [[#thm-power]], $PC\cdot PD' = PA\cdot PB = PC\cdot PD$, so $PD' = PD$. Two points on the same ray from $P$ at the same distance coincide: $D' = D$. (In the tangent case this would give $D = C$, which is excluded.) So $D$ lies on $\omega$.
:::

::: example The orthocentre splits the altitudes {#ex-altitudes}
In an acute triangle with altitudes $AD$, $BE$, $CF$ meeting at $H$, prove that $HA\cdot HD = HB\cdot HE = HC\cdot HF$.
::: solution
**Idea:** each product is the power of $H$ with respect to a circle with a side as diameter.

$\angle ADB = \angle AEB = 90^\circ$, so $D$ and $E$ lie on the circle with diameter $AB$. The chords $AD$ and $BE$ of this circle cross at $H$, so $HA\cdot HD = HB\cdot HE$ by [[#thm-power]] (both equal $-\operatorname{pow}(H)$). In the same way, using the circle with diameter $BC$ (through $E$ and $F$), $HB\cdot HE = HC\cdot HF$.
:::
:::

## The radical axis

::: theorem Radical axis {#thm-radical-axis}
Let $\omega_1$ and $\omega_2$ be two circles with different centres $O_1$, $O_2$. The points that have the same power with respect to both circles form a line perpendicular to $O_1O_2$, called the **radical axis** of the two circles. If the circles meet at two points, the radical axis is the line through them; if they touch, it is their common tangent at the point of contact.
:::

::: proof
Put $O_1 = (0, 0)$ and $O_2 = (d, 0)$ with $d \ne 0$, and let the radii be $r_1$, $r_2$. A point $(x, y)$ has equal powers when
$$
x^2 + y^2 - r_1^2 = (x - d)^2 + y^2 - r_2^2 \iff 2dx = d^2 + r_1^2 - r_2^2 \iff x = \frac{d^2 + r_1^2 - r_2^2}{2d}.
$$
The squares cancel, leaving one linear equation: the set is a vertical line, perpendicular to the line of centres (the $x$-axis).

A common point of the two circles has power $0$ with respect to both, so it lies on the radical axis. If there are two common points, the line through them is the radical axis. If the circles touch at $T$, the radical axis passes through $T$ and is perpendicular to $O_1O_2$, so it is the common tangent at $T$.
:::

The radical axis exists even when the circles do not meet — it is then a line between them (or beside them), and from each of its points outside the circles the tangents to the two circles have the same length.

In coordinates there is a quick recipe. Write a circle as $x^2 + y^2 + Dx + Ey + F = 0$. Completing the square shows that the power of $(x_0, y_0)$ is $x_0^2 + y_0^2 + Dx_0 + Ey_0 + F$: substitute the point into the left side. So the radical axis of two such circles is found by **subtracting their equations**.

::: example Radical axis in coordinates {#ex-coords}
Find the radical axis of the circles $x^2 + y^2 = 25$ and $x^2 + y^2 - 16y + 39 = 0$. Where do the circles meet, and how long are the tangents from $P = (7, 4)$ to each of them?
::: solution
**Idea:** subtract the equations; then substitute $P$ into each left side.

Subtracting: $(x^2 + y^2 - 25) - (x^2 + y^2 - 16y + 39) = 16y - 64$, so the radical axis is $y = 4$. The second circle is $x^2 + (y - 8)^2 = 25$, centre $(0, 8)$, radius $5$. On $y = 4$ the first circle gives $x^2 = 9$, so the circles meet at $(\pm 3, 4)$ — the radical axis is their common chord.

The power of $P$ is $49 + 16 - 25 = 40$ for the first circle and $49 + 16 - 64 + 39 = 40$ for the second, equal as they must be ($P$ is on $y = 4$). Both tangents have length $\sqrt{40} = 2\sqrt{10}$.
:::
:::

::: widget plot
f: sqrt(a^2 - x^2); -sqrt(a^2 - x^2); d + sqrt(b^2 - x^2); d - sqrt(b^2 - x^2); (d^2 + a^2 - b^2)/(2d)
sliders: a=5:1:7:0.5; b=5:1:7:0.5; d=8:1:14:0.5
labels: circle 1; ; circle 2; ; radical axis
x: -8, 8
y: -8, 21
equal: true
caption: Circle 1 has centre $(0, 0)$ and radius $a$; circle 2 has centre $(0, d)$ and radius $b$. The radical axis is the line $y = \frac{d^2 + a^2 - b^2}{2d}$. Start with $a = b = 5$, $d = 8$ ([[#ex-coords]]): it passes through the crossing points. Increase $d$ until the circles separate — the line stays, between them. Make one circle much larger than the other and watch the line move towards the smaller circle.
:::

::: example The common chord bisects the common tangent {#ex-tangent}
Two circles meet at $A$ and $B$. A common tangent touches them at $S$ and $T$. Prove that the line $AB$ passes through the midpoint of $ST$.
::: solution
**Idea:** the line $AB$ is the radical axis, and on the radical axis the two tangent lengths are equal.

Let the line $AB$ meet $ST$ at $M$. (It does meet it: if $ST$ were parallel to $AB$, it would be perpendicular to $O_1O_2$; the radii $O_1S$ and $O_2T$, perpendicular to $ST$, would then both lie on the line $O_1O_2$, which forces $S = T$ — impossible for circles that cross at two points.) $M$ is on the radical axis, so its powers are equal: $MS^2 = MA\cdot MB = MT^2$. Hence $MS = MT$.
:::
:::

## The radical centre

::: theorem Radical centre {#thm-radical-centre}
If three circles have centres that are not on one line, their three radical axes (taken in pairs) meet at one point, the **radical centre**.
:::

::: proof
The radical axis of $\omega_1$ and $\omega_2$ is perpendicular to $O_1O_2$, and that of $\omega_1$ and $\omega_3$ is perpendicular to $O_1O_3$. These directions are different (the centres are not collinear), so the two axes are not parallel and meet at a point $P$. Then $\operatorname{pow}_1(P) = \operatorname{pow}_2(P)$ and $\operatorname{pow}_1(P) = \operatorname{pow}_3(P)$, so $\operatorname{pow}_2(P) = \operatorname{pow}_3(P)$, and $P$ is also on the radical axis of $\omega_2$ and $\omega_3$.
:::

The proof is the same "transitivity" argument that showed the perpendicular bisectors are concurrent — and it is a very cheap way to prove that three lines are concurrent: **show they are the three radical axes of three circles.**

::: example The altitudes once more {#ex-concurrent}
Prove that the altitudes of a triangle are concurrent by using radical axes.
::: solution
**Idea:** find three circles whose common chords are the altitudes.

Let $AD$ be the altitude from $A$. Since $\angle ADB = \angle ADC = 90^\circ$, the foot $D$ lies on the circle with diameter $AB$ and on the circle with diameter $AC$. Both circles also pass through $A$. So the common chord of these two circles — their radical axis — is the line $AD$, the altitude from $A$. (If $D = A$, the triangle has a right angle at $A$, the circles touch at $A$, and the radical axis is still the altitude.)

In the same way, the altitudes from $B$ and $C$ are the radical axes of the other pairs among the three circles with diameters $BC$, $CA$, $AB$. Their centres are the midpoints of the sides, which are not collinear. By [[#thm-radical-centre]] the three altitudes meet at one point.
:::
:::

::: widget plot
f: sqrt(16 - x^2); -sqrt(16 - x^2); 2 + sqrt(9 - (x-6)^2); 2 - sqrt(9 - (x-6)^2); 7 + sqrt(9 - (x-2)^2); 7 - sqrt(9 - (x-2)^2); (47 - 12x)/4; (60 - 4x)/14; (13 + 8x)/10
labels: ; ; ; ; ; ; axis 1–2; axis 1–3; axis 2–3
points: 2.75, 3.5
x: -5, 10
y: -5, 11
equal: true
caption: Three circles: centre $(0, 0)$ radius $4$, centre $(6, 2)$ radius $3$, centre $(2, 7)$ radius $3$. Only the first two meet, yet all three radical axes exist and pass through the radical centre $\left(\frac{11}4, \frac72\right)$. Its power with respect to each circle is $\frac{61}{16}$ — substitute it into $x^2 + y^2 - 16$ and check — so the tangents from it to all three circles have the same length $\frac{\sqrt{61}}{4} \approx 1.95$.
:::

## Euler's formula for $OI$

Here is the promised proof of Euler's formula from [[olympiad-geometry-2/triangle-centres]], a fine example of power of a point combined with the incentre–excentre lemma.

::: theorem Euler's formula {#thm-euler-oi}
In every triangle, $OI^2 = R^2 - 2Rr$. Consequently $R \ge 2r$, with equality only for an equilateral triangle.
:::

::: proof
The incentre $I$ is inside the circumcircle, so its power is $OI^2 - R^2 = -(R^2 - OI^2)$. Let the bisector $AI$ meet the circumcircle again at $M$. By [[#thm-power]] applied to the chord $AM$ through $I$,
$$
R^2 - OI^2 = IA\cdot IM.
$$
We compute the two factors.

- Let the incircle touch $AB$ at $F$. In the right-angled triangle $AFI$, $IF = r$ and $\angle FAI = \frac12 A$, so $IA = \dfrac{r}{\sin\frac12 A}$.
- By the incentre–excentre lemma ([[olympiad-geometry-2/triangle-centres]]), $IM = MB$. The chord $MB$ subtends the inscribed angle $\angle MAB = \frac12 A$, so the central angle on it is $A$, and the chord has length $MB = 2R\sin\frac12 A$ (drop the perpendicular from $O$ to the chord: it halves both the chord and the central angle).

Multiplying, $IA\cdot IM = \dfrac{r}{\sin\frac12 A}\cdot 2R\sin\tfrac12 A = 2Rr$, so $R^2 - OI^2 = 2Rr$.

Since $OI^2 \ge 0$, we get $R^2 \ge 2Rr$, that is $R \ge 2r$. Equality means $O = I$; then the angle bisectors are also perpendicular bisectors, and this forces all sides to be equal.
:::

::: application Locating by equal distances
The radical axis answers a practical question: from which points are the tangent lengths (the "distances to the edge") of two round obstacles equal? More widely, "subtract the equations of two circles to get a line" is exactly how a satellite positioning receiver begins solving for its position: each satellite gives a sphere on which the receiver lies, and subtracting the equations of the spheres in pairs gives linear equations (planes), which are much easier to solve.
:::

::: history
Two of the propositions in Book III of Euclid's *Elements* (around 300 BC) are the power of a point in disguise: Proposition 35 says that for two chords crossing inside a circle the "rectangles" made by their pieces are equal, and Proposition 36 says that for a point outside, the rectangle made by a secant and its outer part equals the square on the tangent. The name **power** of a point and the systematic use of radical axes belong to the nineteenth century; the name is usually credited to the Swiss geometer Jakob Steiner.
:::

## Where this leads

The power of a point is the natural partner of [[olympiad-geometry-2/cyclic-quadrilaterals]]: it trades angle conditions for length conditions. In [[olympiad-geometry-2/transformations-in-proofs]] we meet another map of the plane connected with circles, the homothety, and in [[olympiad-geometry-2/geometry-problem-solving]] radical axes reappear as a standard way to prove concurrency. The equation of a circle and its tangents in coordinates are in [[functions-and-graphs/circles-and-coordinate-geometry]]. Beyond this course, **inversion** — a transformation that turns circles through a point into lines — is built on the power of a point.

::: summary
- The power of $P$ is $OP^2 - r^2$: positive outside, zero on the circle, negative inside ([[#def-power]]).
- For every line through $P$ meeting the circle at $X$, $Y$: $PX\cdot PY = \lvert OP^2 - r^2\rvert$; from outside it also equals the square of the tangent ([[#thm-power]]).
- Conversely, $PA\cdot PB = PC\cdot PD$ (with $P$ inside both segments or outside both) makes $A, B, C, D$ concyclic ([[#thm-converse]]).
- The radical axis of two circles is a line perpendicular to the line of centres: the common chord if they meet; in coordinates, subtract the equations ([[#thm-radical-axis]]).
- Three radical axes meet at the radical centre ([[#thm-radical-centre]]) — a standard way to prove concurrency.
- $OI^2 = R^2 - 2Rr$ and $R \ge 2r$ ([[#thm-euler-oi]]).
:::

## Exercises

::: exercise A tangent length {level=1 check="8"}
A point is at distance $10$ from the centre of a circle of radius $6$. How long are the tangents from it?
::: solution
The tangent length is $\sqrt{10^2 - 6^2} = \sqrt{64} = 8$ ([[#thm-power]]).
:::
:::

::: exercise From a secant to a tangent {level=1 check="6"}
A line through an outside point $P$ meets a circle at $A$ and then $B$, with $PA = 4$ and $AB = 5$. Find the length of the tangent from $P$.
::: solution
$PB = PA + AB = 9$, so the tangent is $\sqrt{PA\cdot PB} = \sqrt{36} = 6$. (A common mistake is to use $PA\cdot AB = 20$: the second factor must be measured from $P$.)
:::
:::

::: exercise A chord through an inner point {level=2 check="13"}
A circle has radius $7$, and $P$ is a point at distance $3$ from its centre. A chord through $P$ is cut by $P$ into two pieces, one of which has length $5$. How long is the chord?
::: solution
$P$ is inside, so the two pieces multiply to $r^2 - OP^2 = 49 - 9 = 40$. The other piece is $\frac{40}{5} = 8$, and the chord is $5 + 8 = 13$.
:::
:::

::: exercise Equal powers on the axis {level=2 check="-2/3"}
Find the point on the $x$-axis that has the same power with respect to the circles $x^2 + y^2 - 4x - 6y + 4 = 0$ and $x^2 + y^2 + 2x - 8y + 8 = 0$. Give its $x$-coordinate.
::: solution
**Idea:** subtract the equations to get the radical axis, then put $y = 0$.

Subtracting the second equation from the first: $-6x + 2y - 4 = 0$, that is $y = 3x + 2$. On the $x$-axis, $0 = 3x + 2$ gives $x = -\frac23$.

Check: substituting $\left(-\frac23, 0\right)$ into the two left sides gives $\frac49 + \frac83 + 4 = \frac{64}{9}$ and $\frac49 - \frac43 + 8 = \frac{64}{9}$.
:::
:::

::: exercise A circle touching an axis {level=2 check="3"}
A circle passes through $(0, 1)$ and $(0, 9)$ and touches the positive $x$-axis. At which point does it touch? Give its $x$-coordinate.
::: hint
What is the power of the origin?
:::
::: solution
**Idea:** the origin lies on the line through the two given points, and the $x$-axis is a tangent from the origin.

The line $x = 0$ through the origin meets the circle at distances $1$ and $9$ from the origin, so the power of the origin is $1\cdot 9 = 9$. The $x$-axis is a tangent from the origin, so the point of contact $T$ satisfies $OT^2 = 9$, and $T = (3, 0)$. (The centre is then $(3, 5)$, at distance $5$ from $(3, 0)$, $(0, 1)$ and $(0, 9)$.)
:::
:::

::: exercise Pieces of the altitudes {level=2 check="4"}
In an acute triangle, the altitude $AD$ has length $9$ and the orthocentre $H$ divides it with $HD = 2$. The altitude from $B$ is $BE$ with $HE = 3.5$. Find $BH$.
::: solution
**Idea:** [[#ex-altitudes]]: $HA\cdot HD = HB\cdot HE$.

$HA = 9 - 2 = 7$, so $HA\cdot HD = 14$, and $HB = \frac{14}{3.5} = 4$.
:::
:::

::: exercise Euler's formula for an excentre {level=3}
Prove that $OI_A^2 = R^2 + 2Rr_a$, where $I_A$ is the excentre opposite $A$ and $r_a$ the exradius.
::: hint
Follow the proof of [[#thm-euler-oi]]: the point $I_A$ is outside the circumcircle, and the line $AI_A$ meets the circle at $A$ and $M$.
:::
::: solution
**Idea:** the same chord $AM$ as in Euler's formula, but now seen from the outside point $I_A$.

The excentre lies on the bisector from $A$ beyond $M$ (by the incentre–excentre lemma, $M$ is the midpoint of $II_A$), so it is outside the circumcircle and its power is $OI_A^2 - R^2 = I_AA\cdot I_AM$.

- Let the $A$-excircle touch the line $AB$ at $T$. In the right-angled triangle $ATI_A$, $I_AT = r_a$ and $\angle TAI_A = \frac12 A$, so $I_AA = \dfrac{r_a}{\sin\frac12 A}$.
- By the incentre–excentre lemma, $I_AM = MB = 2R\sin\frac12 A$, as in [[#thm-euler-oi]].

Multiplying, $OI_A^2 - R^2 = 2Rr_a$.
:::
:::

::: exercise The midpoint of a side {level=3}
The incircle of triangle $ABC$ touches $BC$ at $D$, and the $A$-excircle touches $BC$ at $D'$. Prove that the midpoint $M_a$ of $BC$ lies on the radical axis of the incircle and the $A$-excircle.
::: hint
From [[olympiad-geometry-2/triangle-centres]]: $BD = s - b$ and $CD' = s - b$.
:::
::: solution
**Idea:** the line $BC$ is tangent to both circles, so the tangent lengths from $M_a$ are $M_aD$ and $M_aD'$; show they are equal.

The tangents from $B$ to the incircle have length $s - b$, so $BD = s - b$; the tangent from $C$ to the $A$-excircle along $CB$ has length $s - b$ as well (exercise in [[olympiad-geometry-2/triangle-centres]]), so $CD' = s - b$. Hence $BD = CD'$: the points $D$ and $D'$ are symmetric about the midpoint $M_a$, and $M_aD = M_aD'$.

The power of $M_a$ with respect to the incircle is $M_aD^2$ (the line $BC$ is a tangent at $D$), and with respect to the excircle it is $M_aD'^2$. These are equal, so $M_a$ is on the radical axis.
:::
:::

::: exercise A circle at right angles to two circles {level=3}
Let $P$ be a point on the radical axis of two circles, outside both, and let $t$ be the common length of the tangents from $P$. Prove that the circle with centre $P$ and radius $t$ meets each of the two circles at right angles (at each crossing point, the two radii are perpendicular).
::: solution
**Idea:** the crossing points of the new circle with each old circle are exactly the points of contact of the tangents from $P$.

Let $\omega$ be one of the circles, with centre $O$ and radius $r$, and let $PT$ be a tangent from $P$ touching $\omega$ at $T$. Then $PT = t$, so $T$ lies on the new circle $\gamma$ (centre $P$, radius $t$). There are two such points of contact, and two circles meet in at most two points, so these are the crossing points of $\gamma$ and $\omega$.

At $T$, the radius $OT$ of $\omega$ is perpendicular to the tangent $PT$, which is the radius of $\gamma$. So the two circles cross at right angles at $T$. The same works for the second circle, because the tangent length from $P$ to it is also $t$.
:::
:::

Cut a triangle out of stiff card and try to balance it on the tip of a pencil. There is exactly one point where it balances. Now draw the three lines that join each corner to the midpoint of the opposite side: they all pass through that balancing point. Three lines through one point is a small miracle — two lines in the plane usually meet, but a third line has no reason to pass through the same point. A triangle has many such miracles, and the points where they happen are called **triangle centres**.

This chapter is about the four classical centres — the centroid $G$, the circumcentre $O$, the incentre $I$ and the orthocentre $H$ — together with the three excentres, and about the surprising facts that link them: $O$, $G$ and $H$ always lie on one line, and nine special points always lie on one circle. These points appear in almost every olympiad geometry problem, so it pays to know their properties by heart and to know *why* they hold.

Throughout, the triangle is $ABC$ with sides $a = BC$, $b = CA$, $c = AB$, angles $A$, $B$, $C$, semiperimeter $s = \frac12(a + b + c)$, area $[ABC]$, circumradius $R$ and inradius $r$.

## The centroid

::: definition Cevians and concurrency {#def-cevian}
A **cevian** of a triangle is a segment from a corner to a point of the opposite side (or of the line through it). A **median** joins a corner to the midpoint of the opposite side. Three or more lines are **concurrent** if they all pass through one point.
:::

::: theorem The centroid {#thm-centroid}
The three medians of a triangle are concurrent. Their common point $G$, the **centroid**, divides each median in the ratio $2 : 1$ measured from the corner: if $M_a$ is the midpoint of $BC$, then $AG = 2\,GM_a$. In coordinates (or with position vectors), $G = \frac13(A + B + C)$.
:::

::: proof
Let $M_b$ and $M_c$ be the midpoints of $CA$ and $AB$, and let the medians $BM_b$ and $CM_c$ meet at $G$. By the midpoint theorem ([[olympiad-geometry-1/similar-triangles]]), $M_cM_b \parallel BC$ and $M_cM_b = \frac12 BC$. The triangles $GM_bM_c$ and $GBC$ have equal alternate angles (parallel lines) and equal vertically opposite angles at $G$, so they are similar with ratio $\frac12$. Hence $GM_b = \frac12 GB$ and $GM_c = \frac12 GC$: the point $G$ divides the median from $B$ in the ratio $2 : 1$.

The same argument applied to the medians from $A$ and $B$ shows that they meet at the point of $BM_b$ that divides it in the ratio $2 : 1$ from $B$ — and that is $G$ again. So all three medians pass through $G$.

For the formula: the point dividing $AM_a$ in the ratio $2:1$ is $A + \frac23\left(\frac{B + C}{2} - A\right) = \frac13(A + B + C)$.
:::

::: quiz
The median $AM_a$ of a triangle has length $18$. How far is the centroid from the corner $A$?
- [ ] $6$
- [ ] $9$
- [x] $12$
- [ ] $13.5$
::: solution
$AG = \frac23 AM_a = 12$, and $GM_a = 6$. The longer part is always the one at the corner.
:::
:::

::: warning Which end gets the 2?
The ratio $2 : 1$ is measured **from the corner**: the centroid is twice as far from the corner as from the midpoint of the opposite side, so it lies closer to the side. A quick check: $G = \frac13(A + B + C)$ is the average of the corners, and it must lie inside the triangle, nearer to the "middle" than to any corner.
:::

## Circumcentre, incentre and excentres

In [[olympiad-geometry-1/circle-problems]] we met two more concurrencies. The perpendicular bisectors of the sides meet at the **circumcentre** $O$, the centre of the circle through $A$, $B$, $C$. The internal angle bisectors meet at the **incentre** $I$, the centre of the circle touching the three sides, and $[ABC] = rs$. There are three more circles that touch all three side *lines*.

::: definition Excircles {#def-excircle}
The **excircle opposite $A$** (or **$A$-excircle**) is the circle that touches the side $BC$ and the extensions of the sides $AB$ and $AC$ beyond $B$ and $C$. Its centre $I_A$ is the **$A$-excentre** and its radius $r_a$ is the **$A$-exradius**. The excircles opposite $B$ and $C$ are defined in the same way.
:::

::: theorem Excentres {#thm-excentre}
The internal bisector of the angle $A$ and the external bisectors of the angles $B$ and $C$ meet at one point $I_A$, which is equally far from the three side lines. The tangent from $A$ to the $A$-excircle has length $s$, and
$$
r_a = \frac{[ABC]}{s - a}.
$$ {#eq-exradius}
:::

::: proof
A point is equally far from the two lines through $B$ exactly when it lies on one of the two bisectors of the angles they form (the internal or the external bisector), by the same congruent-triangles argument as for the incentre. The external bisectors at $B$ and $C$ meet at a point $I_A$ beyond the side $BC$; it is equally far from the lines $BA$ and $BC$, and from the lines $CB$ and $CA$, so it is equally far from $AB$ and $AC$. It lies inside the angle $BAC$, so it is on the *internal* bisector of $A$. The circle centred at $I_A$ with this common distance as radius touches all three lines: it is the $A$-excircle.

Let it touch $BC$ at $D'$, the line $AB$ at $T$ (beyond $B$) and the line $AC$ at $U$ (beyond $C$). Tangents from a point are equal, so $BT = BD'$, $CU = CD'$ and $AT = AU$. Then
$$
AT + AU = (AB + BT) + (AC + CU) = c + b + (BD' + D'C) = a + b + c = 2s,
$$
so $AT = AU = s$.

For the radius, compare areas. The quadrilateral $ABI_AC$ is made of the triangles $ABI_A$ and $ACI_A$, and also of $ABC$ and $BI_AC$. Each of the three small triangles has height $r_a$ from $I_A$, so $\frac12 c\,r_a + \frac12 b\,r_a = [ABC] + \frac12 a\,r_a$, which gives $r_a \cdot \frac12(b + c - a) = [ABC]$, that is $r_a (s - a) = [ABC]$.
:::

The next fact connects the incentre and excentres with the circumcircle. It is used so often that olympiad students give it nicknames ("the incentre–excentre lemma", "the trillium").

::: theorem The incentre–excentre lemma {#thm-trillium}
Let the bisector of the angle $A$ meet the circumcircle of $ABC$ again at $M$. Then $M$ is the midpoint of the arc $BC$ not containing $A$, and
$$
MB = MC = MI = MI_A.
$$
In other words, $B$, $C$, $I$ and $I_A$ lie on a circle with centre $M$, and $M$ is the midpoint of $II_A$.
:::

::: proof
The inscribed angles $\angle BAM$ and $\angle MAC$ are equal, so they stand on equal arcs $BM$ and $MC$, and equal arcs have equal chords: $MB = MC$.

Next, $\angle MBC = \angle MAC = \frac12 A$ (inscribed angles on the arc $MC$), so
$$
\angle MBI = \angle MBC + \angle CBI = \tfrac12 A + \tfrac12 B.
$$
The angle $\angle MIB$ is an exterior angle of the triangle $ABI$, so $\angle MIB = \angle IAB + \angle ABI = \frac12 A + \frac12 B$. The triangle $MBI$ has two equal angles, so it is isosceles and $MB = MI$.

Finally, the internal and external bisectors at $B$ are perpendicular (they bisect two angles that add up to $180^\circ$), so $\angle IBI_A = 90^\circ$. The point $M$ lies on the line $II_A$ and satisfies $MB = MI$; the midpoint of the hypotenuse $II_A$ of the right-angled triangle $IBI_A$ also satisfies this, and only one point of the line $II_A$ is equally far from $I$ and $B$. So $M$ is that midpoint, and $MI_A = MI$.
:::

::: example The 13–14–15 triangle {#ex-131415}
For the triangle with $a = 14$, $b = 15$, $c = 13$, find $R$, $r$ and the three exradii.
::: solution
**Idea:** everything comes from the area. In [[olympiad-geometry-1/circle-problems]] we found the area $84$ (the altitude to $BC$ is $12$) and $s = 21$, so $r = \frac{84}{21} = 4$.

For $R$, use $[ABC] = \dfrac{abc}{4R}$ (proved in [[olympiad-geometry-2/trig-and-coordinates]]; it follows from $[ABC] = \frac12 bc \sin A$ and $a = 2R\sin A$):
$$
R = \frac{abc}{4[ABC]} = \frac{14 \cdot 15 \cdot 13}{336} = \frac{2730}{336} = \frac{65}{8} = 8.125.
$$
By [[#eq-exradius]], with $s - a = 7$, $s - b = 6$, $s - c = 8$:
$$
r_a = \frac{84}{7} = 12, \qquad r_b = \frac{84}{6} = 14, \qquad r_c = \frac{84}{8} = 10.5.
$$
(A pleasant check: $\frac{1}{r_a} + \frac{1}{r_b} + \frac{1}{r_c} = \frac{s-a + s-b + s-c}{[ABC]} = \frac{s}{[ABC]} = \frac{1}{r}$, and indeed $\frac1{12} + \frac1{14} + \frac2{21} = \frac{7 + 6 + 8}{84} = \frac14$.)
:::
:::

## The orthocentre

::: theorem The orthocentre {#thm-orthocentre}
The three altitudes of a triangle (the lines through each corner perpendicular to the opposite side) are concurrent. Their common point is the **orthocentre** $H$.
:::

::: proof
Through each corner draw the line parallel to the opposite side. These three lines form a larger triangle $A_1B_1C_1$, with $A_1$ opposite $A$. The quadrilaterals $ABA_1C$, $BCB_1A$ and $CAC_1B$ have both pairs of opposite sides parallel, so they are parallelograms; hence $AC_1 = BC = AB_1$, and $A$ is the midpoint of $B_1C_1$. In the same way $B$ and $C$ are the midpoints of $C_1A_1$ and $A_1B_1$.

The altitude from $A$ is perpendicular to $BC$, so it is perpendicular to $B_1C_1$ and passes through its midpoint $A$: it is the perpendicular bisector of $B_1C_1$. The same holds for the other two altitudes. The perpendicular bisectors of the sides of $A_1B_1C_1$ are concurrent (at its circumcentre), so the altitudes of $ABC$ are concurrent.
:::

In an acute triangle $H$ is inside; in a right-angled triangle it is the corner with the right angle (two of the altitudes are sides); in an obtuse triangle it is outside. The circumcentre behaves in the same way: inside, at the midpoint of the hypotenuse, outside. The incentre and the centroid are always inside.

::: widget polygon
points: 0,0; 8,0; 2,6
angles: true
caption: The triangle of [[#ex-euler]]: $A = (0, 0)$, $B = (8, 0)$, $C = (2, 6)$, with angles about $71.6^\circ$, $45^\circ$ and $63.4^\circ$ — all acute, so $O$ and $H$ are inside. Drag $C$ to $(1, 2)$ to make the angle at $C$ obtuse, or to $(0, 6)$ to make a right angle at $A$; then sketch where $H$ and $O$ go.
:::

::: theorem Three angles at the centres {#thm-angles}
In a triangle $ABC$ with acute angles,
$$
\angle BOC = 2A, \qquad \angle BIC = 90^\circ + \tfrac12 A, \qquad \angle BHC = 180^\circ - A.
$$
The formula for $\angle BIC$ holds in every triangle.
:::

::: proof
**$O$:** $\angle BAC$ is an inscribed angle and $\angle BOC$ is the central angle on the same arc, so $\angle BOC = 2A$ (the inscribed angle theorem; $A$ acute keeps $O$ on the same side of $BC$ as $A$).

**$I$:** in the triangle $BIC$, $\angle IBC = \frac12 B$ and $\angle ICB = \frac12 C$, so $\angle BIC = 180^\circ - \frac12(B + C) = 180^\circ - \frac12(180^\circ - A) = 90^\circ + \frac12 A$.

**$H$:** let $E$ and $F$ be the feet of the altitudes from $B$ and $C$. The quadrilateral $AFHE$ has right angles at $E$ and $F$, so its angles at $A$ and $H$ add up to $180^\circ$: $\angle FHE = 180^\circ - A$. The angle $\angle BHC$ is vertically opposite to $\angle FHE$, so it is also $180^\circ - A$.
:::

::: lemma Reflecting the orthocentre {#lem-reflect}
In an acute triangle, the reflection of the orthocentre $H$ in the side $BC$ lies on the circumcircle.
:::

::: proof
Let $H'$ be the reflection. Reflection keeps angles, so $\angle BH'C = \angle BHC = 180^\circ - A$ by [[#thm-angles]]. The points $A$ and $H'$ are on opposite sides of $BC$, and $\angle BAC + \angle BH'C = 180^\circ$, so $ABH'C$ is a cyclic quadrilateral (the converse of the cyclic quadrilateral theorem, proved in [[olympiad-geometry-2/cyclic-quadrilaterals]]). So $H'$ lies on the circle through $A$, $B$, $C$.
:::

::: example Angles at three centres {#ex-angles}
In triangle $ABC$, $\angle A = 70^\circ$, $\angle B = 60^\circ$ and $\angle C = 50^\circ$. Find $\angle BOC$, $\angle BIC$ and $\angle BHC$. Which of the points $O$, $I$, $H$ lie on one circle with $B$ and $C$ when instead $\angle A = 60^\circ$?
::: solution
**Idea:** [[#thm-angles]] turns each angle into a formula in $A$. The triangle is acute, so all three formulas apply:
$$
\angle BOC = 140^\circ, \qquad \angle BIC = 90^\circ + 35^\circ = 125^\circ, \qquad \angle BHC = 180^\circ - 70^\circ = 110^\circ.
$$
When $\angle A = 60^\circ$ (and the triangle is acute), the three formulas give $120^\circ$, $90^\circ + 30^\circ = 120^\circ$ and $120^\circ$. All three points see the segment $BC$ under the same angle $120^\circ$ and lie on the same side of $BC$ (the side of $A$), so $B$, $C$, $O$, $I$, $H$ all lie on one circle — the converse of "equal angles on the same arc", again from [[olympiad-geometry-2/cyclic-quadrilaterals]].
:::
:::

::: quiz
Triangle $ABC$ has a right angle at $C$. Where is its orthocentre?
- [ ] At the midpoint of $AB$
- [x] At $C$
- [ ] Outside the triangle
- [ ] At the centroid
::: solution
The legs $CA$ and $CB$ are perpendicular, so the side $CA$ is the altitude from $A$ and the side $CB$ is the altitude from $B$. They meet at $C$, so $H = C$. (The *circumcentre* is at the midpoint of $AB$.)
:::
:::

## The Euler line

Vectors give the cleanest proofs of the next two theorems. Put the origin at the circumcentre $O$ and write $\mathbf a$, $\mathbf b$, $\mathbf c$ for the position vectors of the corners. Then $\lvert\mathbf a\rvert = \lvert\mathbf b\rvert = \lvert\mathbf c\rvert = R$.

::: theorem The Euler line {#thm-euler}
With the origin at $O$, the orthocentre is $\mathbf h = \mathbf a + \mathbf b + \mathbf c$. Consequently $O$, $G$ and $H$ lie on one line (the **Euler line**, if they are not all the same point), with
$$
\overrightarrow{OH} = 3\,\overrightarrow{OG}, \qquad HG = 2\,GO.
$$ {#eq-euler}
Moreover $AH = 2\,OM_a$, where $M_a$ is the midpoint of $BC$.
:::

::: proof
Let $\mathbf h = \mathbf a + \mathbf b + \mathbf c$. Then
$$
(\mathbf h - \mathbf a)\cdot(\mathbf b - \mathbf c) = (\mathbf b + \mathbf c)\cdot(\mathbf b - \mathbf c) = \lvert\mathbf b\rvert^2 - \lvert\mathbf c\rvert^2 = R^2 - R^2 = 0,
$$
so the line from $A$ to the point $\mathbf h$ is perpendicular to $BC$: the point $\mathbf h$ lies on the altitude from $A$. In the same way it lies on the other two altitudes, so it is the orthocentre. (This is a second proof of [[#thm-orthocentre]].)

By [[#thm-centroid]], $\mathbf g = \frac13(\mathbf a + \mathbf b + \mathbf c) = \frac13 \mathbf h$. So $\overrightarrow{OH} = 3\overrightarrow{OG}$: the three points are on a line through $O$, with $G$ one third of the way from $O$ to $H$, so $HG = 2GO$.

Finally $\overrightarrow{AH} = \mathbf h - \mathbf a = \mathbf b + \mathbf c = 2\cdot\frac12(\mathbf b + \mathbf c) = 2\,\overrightarrow{OM_a}$, so $AH = 2\,OM_a$, and $AH$ is even parallel to $OM_a$.
:::

::: example Centres in coordinates {#ex-euler}
For $A = (0, 0)$, $B = (8, 0)$, $C = (2, 6)$, find $O$, $G$ and $H$, check [[#eq-euler]], and find $R$.
::: solution
**Idea:** $O$ from two perpendicular bisectors; $G$ by averaging; $H$ from [[#thm-euler]] — then check $H$ directly.

- The perpendicular bisector of $AB$ is $x = 4$. On it, $OA^2 = OC^2$ gives $16 + y^2 = 4 + (y - 6)^2 = y^2 - 12y + 40$, so $12y = 24$ and $y = 2$. So $O = (4, 2)$ and $R = OA = \sqrt{16 + 4} = 2\sqrt5$.
- $G = \frac13\big((0,0) + (8,0) + (2,6)\big) = \left(\frac{10}{3}, 2\right)$.
- With the origin at $O$ the formula $\mathbf h = \mathbf a + \mathbf b + \mathbf c$ becomes $H - O = (A - O) + (B - O) + (C - O)$, that is $H = A + B + C - 2O = (10, 6) - (8, 4) = (2, 2)$.

Check $H$: the altitude from $C$ is the vertical line $x = 2$, and $H$ is on it. The side $BC$ has direction $(-6, 6)$, and $\overrightarrow{AH} = (2, 2)$ has dot product $-12 + 12 = 0$ with it, so $H$ is on the altitude from $A$ too.

All three points have $y = 2$: the Euler line is $y = 2$. Along it, $O$ is at $x = 4$, $G$ at $x = \frac{10}{3}$, $H$ at $x = 2$, so $GO = \frac23$ and $HG = \frac43 = 2\,GO$.
:::
:::

::: widget plot
f: 0*sqrt(x*(8-x)); q*x/p + 0*sqrt(x*(p-x)); q*(8-x)/(8-p) + 0*sqrt((x-p)*(8-x)); q*x/(8+p) + 0*sqrt(x*((8+p)/2-x)); q*(x-8)/(p-16) + 0*sqrt((x-p/2)*(8-x)); (8-p)*x/q; p*(8-x)/q; (p^2+q^2-8p)/(2q) + (p*(8-p)/q - (p^2+q^2-8p)/(2q))*(x-4)/(p-4)
sliders: p=2:0.5:3.5:0.1; q=6:2:8:0.1
labels: ; ; ; median; median; altitude; altitude; Euler line
x: -3, 11
y: -4, 10
equal: true
caption: The triangle $A = (0, 0)$, $B = (8, 0)$, $C = (p, q)$ with two medians, two altitudes and the line through $O$ and $H$. The medians cross at $G$, the altitudes at $H$ — and the Euler line always passes through both crossings. Start at $p = 2$, $q = 6$ ([[#ex-euler]]), then make the angle at $C$ obtuse ($p = 3.5$, $q = 2$) and watch $H$ leave the triangle.
:::

::: example The incentre moves on a circle {#ex-locus}
Points $B$ and $C$ are fixed on a circle, and $A$ moves along one of the two arcs $BC$. Prove that the incentre $I$ of $ABC$ moves along an arc of a circle, and find its centre.
::: solution
**Idea:** the incentre–excentre lemma names a fixed point equally far from $B$, $C$ and $I$.

Let $M$ be the midpoint of the arc $BC$ that does *not* contain $A$. It does not depend on $A$: it is the same point for every position of $A$ on the other arc. By [[#thm-trillium]], the bisector of the angle $A$ passes through $M$ and $MI = MB$. So $I$ always lies on the circle with centre $M$ and radius $MB$, and as $A$ moves, $I$ moves along an arc of this circle (the part inside the original circle).

There is also an angle proof: $\angle BIC = 90^\circ + \frac12 A$ by [[#thm-angles]], and $A$ is constant on the arc (inscribed angles on the same arc), so $I$ sees $BC$ under a constant angle and moves along an arc through $B$ and $C$.
:::
:::

## The nine-point circle

::: theorem The nine-point circle {#thm-ninepoint}
In any triangle, the midpoints of the three sides, the feet of the three altitudes, and the midpoints of $AH$, $BH$, $CH$ lie on one circle. Its centre $N$ is the midpoint of $OH$ and its radius is $\frac12 R$.
:::

::: proof
Keep the origin at $O$, so $\mathbf h = \mathbf a + \mathbf b + \mathbf c$ and $\mathbf n = \frac12(\mathbf a + \mathbf b + \mathbf c)$.

*Midpoint of $BC$:* $\mathbf m_a = \frac12(\mathbf b + \mathbf c)$, so $\mathbf n - \mathbf m_a = \frac12\mathbf a$, at distance $\frac12 R$ from $N$.

*Midpoint of $AH$:* $\mathbf x_a = \frac12(\mathbf a + \mathbf h) = \mathbf a + \frac12(\mathbf b + \mathbf c)$, so $\mathbf x_a - \mathbf n = \frac12\mathbf a$, again at distance $\frac12 R$. Moreover $\mathbf x_a - \mathbf n = -(\mathbf m_a - \mathbf n)$: the points $M_a$ and $X_a$ are the two ends of a **diameter** of the circle with centre $N$ and radius $\frac12 R$.

*Foot of the altitude from $A$:* call it $D$. It lies on the line $BC$, which contains $M_a$, and on the altitude $AH$, which contains $X_a$. These two lines are perpendicular, so $\angle M_aDX_a = 90^\circ$ (or $D$ coincides with $M_a$). By the angle in a semicircle, $D$ lies on the circle with diameter $M_aX_a$.

The same argument works for the other two sides, which gives all nine points.
:::

::: widget plot
f: sqrt(25 - x^2); -sqrt(25 - x^2); -2 + sqrt(25/9 - x^2); -2 - sqrt(25/9 - x^2); -6 + sqrt(25 - x^2); -6 - sqrt(25 - x^2)
labels: circumcircle; ; locus of $G$; ; locus of $H$;
points: -4,-3; 4,-3; 0,0
x: -7, 7
y: -12, 6
equal: true
caption: $B = (-4, -3)$ and $C = (4, -3)$ are fixed on the circle $x^2 + y^2 = 25$, and $A = (5\cos t, 5\sin t)$ moves around it. With $O$ at the origin, [[#thm-euler]] gives $H = A + B + C$, so $H$ runs round a circle of radius $5$ centred at $(0, -6)$ — the reflection of the circumcircle in $BC$, as [[#lem-reflect]] predicts — and $G = \frac13 H$ runs round a circle of radius $\frac53$ centred at $(0, -2)$. Hover over the graphs to read the values.
:::

::: remark Euler's distance formula
There is also a formula for the distance between the circumcentre and the incentre:
$$
OI^2 = R^2 - 2Rr.
$$
For the 13–14–15 triangle it gives $OI^2 = \left(\frac{65}{8}\right)^2 - 2 \cdot \frac{65}{8} \cdot 4 = \frac{4225 - 4160}{64} = \frac{65}{64}$. Since $OI^2 \ge 0$, it gives **Euler's inequality** $R \ge 2r$, with equality only for equilateral triangles. We prove the formula in [[olympiad-geometry-2/power-of-a-point]], with the incentre–excentre lemma as the key step.
:::

::: history
Archimedes, in *On the Equilibrium of Planes* (third century BC), showed that the centre of gravity of a triangle lies on each of its medians — the centroid is the balancing point of the card triangle. Euclid's *Elements* (Book IV) constructs the circumcircle and the incircle. The concurrency of the altitudes is not in Euclid. Leonhard Euler showed in a paper of the 1760s that the orthocentre, the centroid and the circumcentre lie on one line, computing the distances between the centres from the sides of the triangle. The nine-point circle was described in the early nineteenth century, and in 1822 Karl Wilhelm Feuerbach proved that it touches the incircle and all three excircles — one of the most admired theorems of triangle geometry.
:::

## Where this leads

The concurrency of medians, bisectors and altitudes are all special cases of one theorem, Ceva's theorem, in [[olympiad-geometry-2/ceva-and-menelaus]]. Many proofs in this chapter used the converse of the cyclic quadrilateral theorem, which is proved in [[olympiad-geometry-2/cyclic-quadrilaterals]]. Euler's formula $OI^2 = R^2 - 2Rr$ is proved with the power of a point in [[olympiad-geometry-2/power-of-a-point]]; the Euler line seen as a homothety (an enlargement with negative scale factor centred at $G$) appears in [[olympiad-geometry-2/transformations-in-proofs]]; and the formulas $a = 2R\sin A$ and $AH = 2R\cos A$ are in [[olympiad-geometry-2/trig-and-coordinates]].

::: summary
- Medians meet at the centroid $G = \frac13(A + B + C)$, which divides each median $2:1$ from the corner ([[#thm-centroid]]).
- Perpendicular bisectors meet at $O$, internal bisectors at $I$, and the internal bisector at $A$ with the external bisectors at $B$, $C$ at the excentre $I_A$; $r_a = [ABC]/(s - a)$ and the tangent from $A$ to the $A$-excircle is $s$ ([[#thm-excentre]]).
- The bisector from $A$ meets the circumcircle at the arc midpoint $M$ with $MB = MC = MI = MI_A$ ([[#thm-trillium]]).
- Altitudes meet at $H$ ([[#thm-orthocentre]]); for acute triangles $\angle BOC = 2A$, $\angle BHC = 180^\circ - A$, and always $\angle BIC = 90^\circ + \frac12 A$ ([[#thm-angles]]).
- With the origin at $O$: $\mathbf h = \mathbf a + \mathbf b + \mathbf c$, so $O$, $G$, $H$ are collinear with $HG = 2GO$, and $AH = 2\,OM_a$ ([[#thm-euler]]).
- Nine points lie on a circle with centre the midpoint of $OH$ and radius $\frac12 R$ ([[#thm-ninepoint]]).
:::

## Exercises

::: exercise The whole median {level=1 check="12"}
The centroid $G$ of triangle $ABC$ is at distance $8$ from $A$. How long is the median from $A$?
::: solution
$AG = \frac23 AM_a$ ([[#thm-centroid]]), so $AM_a = \frac32 \cdot 8 = 12$.
:::
:::

::: exercise Angle at the incentre {level=1 check="115"}
In triangle $ABC$, $\angle A = 50^\circ$. Find $\angle BIC$ in degrees.
::: solution
By [[#thm-angles]], $\angle BIC = 90^\circ + \frac12 \cdot 50^\circ = 115^\circ$. Notice that the answer does not depend on $B$ and $C$ separately.
:::
:::

::: exercise An excircle of the 3–4–5 triangle {level=2 check="6"}
A right-angled triangle has sides $3$, $4$, $5$. Find the radius of the excircle that touches the hypotenuse.
::: solution
**Idea:** [[#eq-exradius]] with the side $a = 5$.

The area is $\frac12 \cdot 3 \cdot 4 = 6$ and $s = 6$. The excircle touching the hypotenuse has radius $\frac{6}{s - 5} = \frac{6}{1} = 6$. (It is as large as the semiperimeter: in a right-angled triangle this exradius always equals $s$, because $s(s - c) = [ABC]$ when $c$ is the hypotenuse.)
:::
:::

::: exercise A tangent to an excircle {level=2 check="2"}
Triangle $ABC$ has $BC = 5$, $CA = 6$, $AB = 7$. The $A$-excircle touches the line $AB$ at $T$, beyond $B$. Find $BT$.
::: hint
How long is $AT$?
:::
::: solution
By [[#thm-excentre]], $AT = s = \frac12(5 + 6 + 7) = 9$, so $BT = AT - AB = 9 - 7 = 2$. In general $BT = s - c$: the excircle touches $BC$ at the point $D'$ with $BD' = s - c$, while the incircle touches it at $D$ with $BD = s - b$.
:::
:::

::: exercise Euler line by coordinates {level=2 check="sqrt(2)"}
For $A = (0, 0)$, $B = (6, 0)$, $C = (2, 4)$, find the circumcentre $O$ and the orthocentre $H$, and the distance $OH$.
::: solution
**Idea:** as in [[#ex-euler]]: $O$ from perpendicular bisectors, then $H = A + B + C - 2O$.

On the perpendicular bisector $x = 3$ of $AB$, $OA^2 = OC^2$ gives $9 + y^2 = 1 + (y - 4)^2$, so $8y = 8$ and $O = (3, 1)$. Then $H = (8, 4) - (6, 2) = (2, 2)$.

Check: $H$ is on the altitude $x = 2$ from $C$, and $\overrightarrow{AH} = (2, 2)$ is perpendicular to $\overrightarrow{BC} = (-4, 4)$. Finally $OH = \sqrt{(3 - 2)^2 + (1 - 2)^2} = \sqrt2$.
:::
:::

::: exercise From the corner to the orthocentre {level=2 check="33/4"}
In the 13–14–15 triangle ($a = 14$, $b = 15$, $c = 13$, $R = \frac{65}{8}$, all angles acute), find the distance $AH$.
::: hint
Use $AH = 2\,OM_a$ and Pythagoras in the triangle $OM_aB$.
:::
::: solution
**Idea:** [[#thm-euler]] turns $AH$ into twice the distance from $O$ to the side $BC$.

$OM_a$ is perpendicular to $BC$ and $BM_a = 7$, so $OM_a^2 = R^2 - 49 = \frac{4225}{64} - \frac{3136}{64} = \frac{1089}{64}$ and $OM_a = \frac{33}{8}$. Hence $AH = 2 \cdot \frac{33}{8} = \frac{33}{4} = 8.25$.
:::
:::

::: exercise A right angle at the excentres {level=3}
Prove that the incentre $I$ of triangle $ABC$ is the orthocentre of the triangle $I_AI_BI_C$ formed by the three excentres.
::: hint
Which lines through $A$ contain $I_B$ and $I_C$? Which line contains $I_A$?
:::
::: solution
**Idea:** the internal and external bisectors at a corner are perpendicular, and each excentre lies on one internal and two external bisectors.

The excentres $I_B$ and $I_C$ both lie on the external bisector of the angle $A$ ([[#thm-excentre]] applied to $B$ and $C$), so the line $I_BI_C$ *is* the external bisector at $A$. The excentre $I_A$ and the incentre $I$ both lie on the internal bisector at $A$. The internal and external bisectors at $A$ are perpendicular, so the line $I_AI$ is perpendicular to $I_BI_C$: it is the altitude of $I_AI_BI_C$ from $I_A$. In the same way $I_BI$ and $I_CI$ are the other two altitudes, and they all pass through $I$. So $I$ is the orthocentre of $I_AI_BI_C$, and $A$, $B$, $C$ are the feet of its altitudes.
:::
:::

::: exercise A circle of incentres {level=3 check="2*sqrt(5)"}
In a circle of radius $5$, the chord $BC$ has length $8$. The point $A$ moves along the larger arc $BC$. The incentre of $ABC$ moves along an arc of a circle: find its radius.
::: hint
Use [[#ex-locus]]: the centre is the midpoint $M$ of the smaller arc $BC$.
:::
::: solution
**Idea:** by [[#ex-locus]], the radius is $MB$, where $M$ is the midpoint of the arc $BC$ on the other side from $A$.

The distance from the centre $O$ to the chord is $\sqrt{5^2 - 4^2} = 3$. The point $M$ lies on the perpendicular bisector of $BC$, on the side away from $A$, at distance $5$ from $O$, so it is $5 - 3 = 2$ beyond the chord. Then $MB = \sqrt{4^2 + 2^2} = \sqrt{20} = 2\sqrt5$.
:::
:::

::: exercise The orthocentre and the circumradius {level=3}
Prove that in every triangle $AH^2 + BC^2 = 4R^2$.
::: hint
Put the origin at $O$. Then $\overrightarrow{AH} = \mathbf b + \mathbf c$ and $\overrightarrow{CB} = \mathbf b - \mathbf c$.
:::
::: solution
**Idea:** two vectors whose sum and difference we know: the parallelogram law.

With the origin at $O$, [[#thm-euler]] gives $\overrightarrow{AH} = \mathbf b + \mathbf c$, and $\overrightarrow{CB} = \mathbf b - \mathbf c$. So
$$
AH^2 + BC^2 = \lvert\mathbf b + \mathbf c\rvert^2 + \lvert\mathbf b - \mathbf c\rvert^2 = 2\lvert\mathbf b\rvert^2 + 2\lvert\mathbf c\rvert^2 = 4R^2,
$$
because the cross terms $\pm 2\,\mathbf b\cdot\mathbf c$ cancel. (Check with [[#ex-euler]]: $AH^2 = 8$, $BC^2 = 72$, and $4R^2 = 80$.)
:::
:::

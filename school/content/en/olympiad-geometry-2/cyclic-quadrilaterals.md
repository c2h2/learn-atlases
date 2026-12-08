Any three points not on a line lie on exactly one circle. Four points usually do not: the fourth point has to land exactly on the circle through the other three. So when four points *do* lie on a circle, that is real information — and in olympiad geometry it is the single most useful kind of information, because a circle through four points produces a whole family of equal angles at once.

This chapter is about how to *recognise* four concyclic points (the converse of the circle theorems), how to *use* them (angle chasing with circles, and Ptolemy's theorem for lengths), and two classical results that show the method at work: the Simson line and Miquel's theorem.

## When are four points on a circle?

::: definition Concyclic points {#def-concyclic}
Points are **concyclic** if one circle passes through all of them. A quadrilateral is **cyclic** if its four corners are concyclic; its **circumcircle** is that circle.
:::

From [[olympiad-geometry-1/circle-problems]] we know two facts about a cyclic quadrilateral $ABCD$: angles standing on the same arc are equal (for example $\angle ABD = \angle ACD$), and opposite angles add up to $180^\circ$. The converses are what make these facts so powerful.

::: theorem Tests for a cyclic quadrilateral {#thm-tests}
Let $ABCD$ be a convex quadrilateral. Each of the following conditions implies that $ABCD$ is cyclic (and each holds when it is cyclic):

1. a side subtends equal angles at the other two corners: $\angle ABD = \angle ACD$ (or the same for any side and its two opposite corners);
2. opposite angles add up to $180^\circ$: $\angle A + \angle C = 180^\circ$;
3. an exterior angle equals the interior angle at the opposite corner.
:::

::: proof
**Test 1.** The points $B$ and $C$ are on the same side of the line $AD$ (the quadrilateral is convex). Let $\omega$ be the circle through $A$, $B$, $D$, and let the ray $AC$ meet $\omega$ again at $C'$, on the same side of $AD$ as $B$. By the inscribed angle theorem $\angle AC'D = \angle ABD = \angle ACD$. Suppose $C \ne C'$. Both points lie on the ray from $A$, so the triangle $DCC'$ has one of the two angles $\angle ACD$, $\angle AC'D$ as an exterior angle and the other as an interior angle not next to it; by the exterior angle theorem ([[olympiad-geometry-1/triangle-facts]]) the exterior one is strictly larger — but they are equal. So $C = C'$ is on $\omega$.

**Test 2.** Let $\omega$ be the circle through $B$, $C$, $D$, and let $A'$ be any point of the arc $BD$ of $\omega$ not containing $C$. Then $BA'DC$ is cyclic, so $\angle BA'D = 180^\circ - \angle C = \angle A$. The points $A$ and $A'$ are on the same side of $BD$ and see the segment $BD$ under the same angle; by test 1 (applied to the quadrilateral formed by $B$, $D$, $A$, $A'$), $A$ lies on the circle through $B$, $D$, $A'$, which is $\omega$.

**Test 3** is test 2 in disguise: the exterior angle at $B$ is $180^\circ - \angle B$, so it equals $\angle D$ exactly when $\angle B + \angle D = 180^\circ$.
:::

The most common special case: if $\angle ABD = \angle ACD = 90^\circ$, then $B$ and $C$ lie on the circle with diameter $AD$. **Two right angles on the same segment give a circle.**

::: example Angles round a cyclic quadrilateral {#ex-chase}
$ABCD$ is a cyclic quadrilateral with $\angle ABD = 35^\circ$, $\angle DBC = 45^\circ$ and $\angle BDC = 40^\circ$. Find all four angles of $ABCD$ and the angle between its diagonals.
::: solution
**Idea:** move each known angle to the other end of its chord.

- $\angle ACD = \angle ABD = 35^\circ$ (both stand on $AD$); $\angle CAD = \angle CBD = 45^\circ$ (on $CD$); $\angle BAC = \angle BDC = 40^\circ$ (on $BC$).
- $\angle A = \angle BAC + \angle CAD = 85^\circ$, so $\angle C = 180^\circ - 85^\circ = 95^\circ$.
- $\angle B = \angle ABD + \angle DBC = 80^\circ$, so $\angle D = 100^\circ$.
- Let the diagonals meet at $P$. In triangle $ABP$, $\angle BAP = 40^\circ$ and $\angle ABP = 35^\circ$, so $\angle APB = 105^\circ$, and the diagonals meet at angles $105^\circ$ and $75^\circ$.

Check: $85^\circ + 80^\circ + 95^\circ + 100^\circ = 360^\circ$.
:::
:::

::: example The feet of the altitudes {#ex-orthic}
In an acute triangle $ABC$ the altitudes are $AD$, $BE$, $CF$, meeting at $H$. Prove that (a) $B$, $C$, $E$, $F$ are concyclic and $\angle AFE = \angle C$; (b) the altitudes bisect the angles of the triangle $DEF$, so $H$ is its incentre, and $\angle EDF = 180^\circ - 2A$.
::: solution
**Idea:** right angles on the same segment give circles; circles give equal angles.

(a) $\angle BEC = \angle BFC = 90^\circ$, so $E$ and $F$ lie on the circle with diameter $BC$, and $BCEF$ is cyclic. Its exterior angle at $F$ equals the interior angle at the opposite corner $C$ (test 3 of [[#thm-tests]], read forwards): $\angle AFE = \angle ECB = \angle C$. (So triangle $AEF$ is similar to triangle $ACB$, with the order of the corners reversed.)

(b) In the same way, $A$, $C$, $D$, $F$ lie on the circle with diameter $AC$, and $\angle BFD = \angle C$. Since $CF \perp AB$,
$$
\angle EFC = 90^\circ - \angle AFE = 90^\circ - C = 90^\circ - \angle BFD = \angle CFD.
$$
So $FC$ — that is, the altitude $FH$ — bisects the angle $EFD$. The same argument at $D$ and $E$ shows that the other two altitudes bisect the angles of $DEF$, so $H$ is its incentre. Finally $\angle EFD = 180^\circ - \angle AFE - \angle BFD = 180^\circ - 2C$, and in the same way $\angle EDF = 180^\circ - 2A$.
:::
:::

::: quiz
In triangle $ABC$, the points $E$ on $CA$ and $F$ on $AB$ satisfy $\angle AFE = \angle ACB$. Which four points must be concyclic?
- [ ] $A$, $E$, $F$, $C$
- [x] $B$, $C$, $E$, $F$
- [ ] $A$, $B$, $E$, $F$
- [ ] None in general
::: solution
$\angle AFE$ is the exterior angle at $F$ of the quadrilateral $BCEF$, and it equals the interior angle at the opposite corner $C$. By test 3 of [[#thm-tests]], $BCEF$ is cyclic. Such a line $EF$ is called **antiparallel** to $BC$.
:::
:::

::: warning Check the side before using equal angles
Test 1 needs the two corners on the **same side** of the segment. If $B$ and $C$ are on opposite sides of $AD$, equal angles $\angle ABD = \angle ACD$ do *not* make $A$, $B$, $C$, $D$ concyclic (reflect $B$ in the line $AD$ to see why); on opposite sides, the condition for a circle is that the two angles add up to $180^\circ$. In a written solution, say which case you are in — it is the most common gap in olympiad angle chases.
:::

## Ptolemy's theorem

The circle theorems are about angles. Ptolemy's theorem is the great fact about *lengths* in a cyclic quadrilateral.

::: theorem Ptolemy's theorem {#thm-ptolemy}
In a cyclic quadrilateral $ABCD$, the product of the diagonals equals the sum of the products of opposite sides:
$$
AC \cdot BD = AB \cdot CD + AD \cdot BC.
$$ {#eq-ptolemy}
:::

::: proof
**Idea:** cut the diagonal $AC$ into two pieces, each of which is found from a pair of similar triangles.

Choose the point $E$ on the diagonal $AC$ with $\angle ABE = \angle DBC$.

*First pair.* In triangles $ABE$ and $DBC$: $\angle ABE = \angle DBC$ by the choice of $E$, and $\angle BAE = \angle BAC = \angle BDC$ (both stand on the arc $BC$). So $\triangle ABE \sim \triangle DBC$, and $\dfrac{AE}{AB} = \dfrac{DC}{DB}$, that is
$$
AE \cdot BD = AB \cdot CD.
$$
*Second pair.* Adding $\angle EBD$ to both sides of $\angle ABE = \angle DBC$ gives $\angle ABD = \angle EBC$. Also $\angle BDA = \angle BCA = \angle BCE$ (both stand on the arc $AB$). So $\triangle ABD \sim \triangle ECB$, and $\dfrac{EC}{BC} = \dfrac{AD}{BD}$, that is
$$
EC \cdot BD = AD \cdot BC.
$$
Adding the two equations, $(AE + EC)\cdot BD = AB\cdot CD + AD\cdot BC$, and $AE + EC = AC$.
:::

::: remark Ptolemy's inequality
For a quadrilateral that is *not* cyclic the equation fails, and in fact $AC\cdot BD < AB\cdot CD + AD\cdot BC$ for every such quadrilateral. So equality in **Ptolemy's inequality** $AC\cdot BD \le AB\cdot CD + AD\cdot BC$ is another test for a cyclic quadrilateral. The usual proofs use inversion or complex numbers, beyond this course.
:::

::: widget polygon
points: 5,0; 3,4; -4,3; 0,-5
lengths: true
diagonals: true
caption: All four corners lie on the circle $x^2 + y^2 = 25$. The sides are $\sqrt{20}$, $\sqrt{50}$, $\sqrt{80}$, $\sqrt{50}$ and both diagonals are $\sqrt{90}$. Ptolemy: $\sqrt{90}\cdot\sqrt{90} = 90$ and $\sqrt{20}\cdot\sqrt{80} + \sqrt{50}\cdot\sqrt{50} = 40 + 50 = 90$. Drag a corner to another whole-number point of the circle, such as $(-3, -4)$, and check again; then drag it off the circle and see the product of the diagonals fall below the sum.
:::

::: example Ptolemy gives Pythagoras {#ex-rectangle}
Apply Ptolemy's theorem to a rectangle.
::: solution
**Idea:** a rectangle is cyclic (opposite angles $90^\circ + 90^\circ$), so Ptolemy applies.

In a rectangle $ABCD$ with sides $AB = CD = a$, $BC = AD = b$ and diagonals $AC = BD = d$, [[#eq-ptolemy]] says $d \cdot d = a\cdot a + b\cdot b$: Pythagoras' theorem. Ptolemy's theorem is a generalisation of Pythagoras to all cyclic quadrilaterals.
:::
:::

::: example A point on the circle of an equilateral triangle {#ex-equilateral}
$ABC$ is an equilateral triangle and $P$ is a point on the arc $BC$ of its circumcircle not containing $A$. Prove that $PA = PB + PC$.
::: solution
**Idea:** $ABPC$ is a cyclic quadrilateral whose sides $AB$, $AC$ and diagonal $BC$ are all equal — so they cancel in Ptolemy.

The corners in order round the circle are $A$, $B$, $P$, $C$. Ptolemy for $ABPC$ (diagonals $AP$ and $BC$):
$$
AP \cdot BC = AB \cdot PC + AC \cdot BP.
$$
With $AB = BC = CA = x$ this is $AP\cdot x = x\cdot PC + x\cdot PB$, and dividing by $x$ gives $PA = PB + PC$.
:::
:::

::: example The diagonal of a regular pentagon {#ex-pentagon}
A regular pentagon has side $1$. Find the length $d$ of its diagonals.
::: solution
**Idea:** four corners of a regular pentagon form a cyclic quadrilateral whose sides and diagonals are all $1$ or $d$.

Let the pentagon be $ABCDE$. All its corners lie on a circle, so $ABCD$ is cyclic, with sides $AB = BC = CD = 1$ and $DA = d$ (a diagonal of the pentagon), and diagonals $AC = BD = d$. Ptolemy:
$$
d\cdot d = 1\cdot 1 + d\cdot 1, \qquad d^2 - d - 1 = 0, \qquad d = \frac{1 + \sqrt5}{2} \approx 1.618,
$$
taking the positive root. The diagonal of a regular pentagon is the golden ratio times its side.
:::
:::

## The Simson line

::: theorem The Simson line {#thm-simson}
Let $P$ be a point on the circumcircle of triangle $ABC$, and let $X$, $Y$, $Z$ be the feet of the perpendiculars from $P$ to the lines $BC$, $CA$, $AB$. Then $X$, $Y$, $Z$ are collinear. (The line is the **Simson line** of $P$.)
:::

::: proof
We give the proof when the figure is as in the plot below: $P$ is on the arc $BC$ not containing $A$, $X$ and $Z$ lie on the sides $BC$ and $AB$, and $Y$ lies on the extension of $AC$ beyond $C$. The other positions work in the same way, with some angles replaced by their supplements.

Since $\angle PZB = \angle PXB = 90^\circ$, the points $Z$ and $X$ lie on the circle with diameter $PB$. Since $\angle PXC = \angle PYC = 90^\circ$, the points $X$ and $Y$ lie on the circle with diameter $PC$.

- In the circle $PZBX$, the angles $\angle BXZ$ and $\angle BPZ$ stand on the same chord $BZ$, so $\angle BXZ = \angle BPZ = 90^\circ - \angle PBZ = 90^\circ - \angle ABP$.
- In the circle $PXCY$, in the same way $\angle CXY = \angle CPY = 90^\circ - \angle PCY$.
- The angle $\angle PCY$ is the exterior angle at $C$ of the cyclic quadrilateral $ABPC$, so it equals the interior angle at the opposite corner: $\angle PCY = \angle ABP$.

Hence $\angle BXZ = \angle CXY$. The points $B$, $X$, $C$ are on a line and $Z$, $Y$ are on opposite sides of it, so these two angles are vertically opposite angles, and $Z$, $X$, $Y$ lie on one line.
:::

::: widget plot
f: sqrt(25 - x^2); -sqrt(25 - x^2); -(x + 5)/3; 25 - 7x; (x + 5)/2; (-3x - 5)/4
labels: circumcircle; ; $BC$; $CA$; $AB$; Simson line
points: 3,4; -5,0; 4,-3; 0,-5; 1,-2; 4.2,-4.4; -3,1
x: -7, 7
y: -7, 7
equal: true
caption: The triangle $A = (3, 4)$, $B = (-5, 0)$, $C = (4, -3)$ on the circle $x^2 + y^2 = 25$, and $P = (0, -5)$ on the arc $BC$. The feet of the perpendiculars from $P$ are $X = (1, -2)$ on $BC$, $Y = (4.2, -4.4)$ on $CA$ extended, and $Z = (-3, 1)$ on $AB$ — and all three lie on the line $y = -\frac{3x + 5}{4}$. Check one foot yourself: the slope of $PX$ is $3$, and $3 \cdot \left(-\frac13\right) = -1$.
:::

The converse is also true: if the three feet are collinear, then $P$ is on the circumcircle — read the proof backwards.

## Miquel's theorem

::: theorem Miquel's theorem {#thm-miquel}
Let $D$, $E$, $F$ be points on the sides $BC$, $CA$, $AB$ of triangle $ABC$. Then the circles $AEF$, $BFD$ and $CDE$ pass through a common point (the **Miquel point**).
:::

::: proof
We give the proof when the circles $AEF$ and $BFD$ meet again at a point $M$ inside the triangle (the other cases work the same way with suitable changes of angle). We show that $M$ is on the circle $CDE$.

The quadrilateral $AFME$ is cyclic, so $\angle FME = 180^\circ - A$; the quadrilateral $BDMF$ is cyclic, so $\angle DMF = 180^\circ - B$. The three angles around $M$ add up to $360^\circ$, so
$$
\angle EMD = 360^\circ - (180^\circ - A) - (180^\circ - B) = A + B = 180^\circ - C.
$$
So in the quadrilateral $CDME$ the angles at $M$ and $C$ add up to $180^\circ$, and it is cyclic by test 2 of [[#thm-tests]].
:::

::: example Two circles and a moving line {#ex-two-circles}
Two circles meet at $P$ and $Q$. A line through $P$ meets the first circle again at $A$ and the second again at $B$, with $P$ between $A$ and $B$. Prove that the triangle $QAB$ has the same angles whatever the line is.
::: solution
**Idea:** each angle of $QAB$ at $A$ and $B$ is an inscribed angle on a fixed chord, $QP$.

In the first circle, $\angle QAB = \angle QAP$ is an inscribed angle standing on the chord $QP$; as the line turns, $A$ moves along the same arc, so the angle does not change. In the second circle, $\angle QBA = \angle QBP$ is also an inscribed angle on the chord $QP$, and does not change either. So all three angles of $QAB$ are fixed: the triangles $QAB$ for different lines are all similar, with $Q$ as a common corner. (In [[olympiad-geometry-2/transformations-in-proofs]] this becomes a **spiral similarity** centred at $Q$, and $Q$ is a Miquel point.)
:::
:::

::: application Ptolemy's table of chords
Ptolemy needed his theorem for astronomy. In a circle of fixed radius, the chord of an arc of angle $\theta$ is $2R\sin\frac\theta2$, so a table of chords is a table of sines. Ptolemy's theorem applied to a quadrilateral with a diameter as one side gives the chord of a difference of two arcs from the chords of the arcs — the formula we now write as $\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta$. With it, starting from a few known chords, he computed a table of chords for every half degree.
:::

::: history
Claudius Ptolemy, working in Alexandria around 150 AD, proved the theorem on cyclic quadrilaterals in the first book of his astronomical work now known as the *Almagest*, and used it to build his table of chords. The Simson line is named after the Scottish mathematician Robert Simson (1687–1768), but it has not been found in his writings; the earliest known published statement is by William Wallace in 1799. Miquel's theorem is named after Auguste Miquel, who published it in the nineteenth century.
:::

## Where this leads

Recognising cyclic quadrilaterals is the heart of angle chasing in olympiads, and almost every later chapter uses it. [[olympiad-geometry-2/power-of-a-point]] gives a test for four concyclic points in terms of lengths ($PA\cdot PB = PC\cdot PD$), often easier to check than angles. The Miquel point of [[#ex-two-circles]] reappears as the centre of a spiral similarity in [[olympiad-geometry-2/transformations-in-proofs]], and the addition formulae hidden in Ptolemy's theorem are in [[trigonometry/addition-formulae]].

::: summary
- Four points are concyclic if a segment subtends equal angles at the other two points on the same side, or if opposite angles of the quadrilateral add up to $180^\circ$, or if an exterior angle equals the opposite interior angle ([[#thm-tests]]).
- Two right angles on the same segment put four points on a circle with that segment as diameter.
- In an acute triangle, $BCEF$ is cyclic, $\angle AFE = C$, and the altitudes bisect the angles of the orthic triangle ([[#ex-orthic]]).
- Ptolemy: $AC\cdot BD = AB\cdot CD + AD\cdot BC$ for cyclic $ABCD$ ([[#thm-ptolemy]]); it contains Pythagoras and gives the golden ratio in the pentagon.
- The feet of the perpendiculars from a point of the circumcircle to the sides are collinear ([[#thm-simson]]).
- The circles $AEF$, $BFD$, $CDE$ have a common point ([[#thm-miquel]]).
:::

## Exercises

::: exercise Two angles at B {level=1 check="95"}
$ABCD$ is a cyclic quadrilateral with $\angle ABD = 38^\circ$ and $\angle DBC = 47^\circ$. Find $\angle ADC$ in degrees.
::: solution
$\angle ABC = 38^\circ + 47^\circ = 85^\circ$, and opposite angles of a cyclic quadrilateral add up to $180^\circ$, so $\angle ADC = 95^\circ$.
:::
:::

::: exercise On the equilateral circle {level=1 check="8"}
$P$ lies on the arc $BC$ (not containing $A$) of the circumcircle of the equilateral triangle $ABC$, with $PB = 3$ and $PC = 5$. Find $PA$.
::: solution
By [[#ex-equilateral]], $PA = PB + PC = 8$.
:::
:::

::: exercise The diagonal of a trapezium {level=2 check="sqrt(65)"}
An isosceles trapezium has parallel sides $4$ and $10$ and legs $5$. Find the length of its diagonals.
::: hint
An isosceles trapezium is cyclic.
:::
::: solution
**Idea:** Ptolemy's theorem with two equal diagonals and two equal legs.

The base angles of an isosceles trapezium are equal, and co-interior angles between the parallel sides add up to $180^\circ$, so opposite angles add up to $180^\circ$ and the trapezium is cyclic ([[#thm-tests]]). Its diagonals are equal, say $d$. Ptolemy: $d\cdot d = 5\cdot 5 + 4\cdot 10 = 65$, so $d = \sqrt{65}$.

Check with coordinates: corners $(0, 0)$, $(10, 0)$, $(7, 4)$, $(3, 4)$ (the legs are $\sqrt{9 + 16} = 5$); the diagonal from $(0, 0)$ to $(7, 4)$ is $\sqrt{49 + 16} = \sqrt{65}$.
:::
:::

::: exercise The orthic triangle {level=2 check="80"}
In triangle $ABC$, $\angle A = 50^\circ$, $\angle B = 60^\circ$, $\angle C = 70^\circ$, and $D$, $E$, $F$ are the feet of the altitudes from $A$, $B$, $C$. Find $\angle EDF$ in degrees.
::: solution
The triangle is acute, so by [[#ex-orthic]], $\angle EDF = 180^\circ - 2A = 180^\circ - 100^\circ = 80^\circ$. (Similarly the other angles of $DEF$ are $180^\circ - 120^\circ = 60^\circ$ and $180^\circ - 140^\circ = 40^\circ$; they add up to $180^\circ$.)
:::
:::

::: exercise Bisectors of a quadrilateral {level=2}
The four internal angle bisectors of a convex quadrilateral $ABCD$ form a quadrilateral $KLMN$, where $K$ is the meeting point of the bisectors at $A$ and $B$, $L$ of those at $B$ and $C$, $M$ of those at $C$ and $D$, and $N$ of those at $D$ and $A$. Assume these four points are different. Prove that $KLMN$ is cyclic.
::: solution
**Idea:** the angle at each corner of $KLMN$ comes from a triangle with two half-angles.

In triangle $ABK$, $\angle AKB = 180^\circ - \frac12 A - \frac12 B$. In triangle $CDM$, $\angle CMD = 180^\circ - \frac12 C - \frac12 D$. The angles of $KLMN$ at $K$ and $M$ are these angles (vertically opposite, or equal, depending on the figure), so they add up to
$$
360^\circ - \tfrac12(A + B + C + D) = 360^\circ - 180^\circ = 180^\circ.
$$
By [[#thm-tests]], $KLMN$ is cyclic.
:::
:::

::: exercise A fixed angle {level=2 check="80"}
Two circles meet at $P$ and $Q$. A line through $P$ meets the first circle again at $A$ and the second again at $B$, with $P$ between $A$ and $B$. For one such line, $\angle QAB = 40^\circ$ and $\angle QBA = 60^\circ$. Another line through $P$ meets the circles again at $A'$ and $B'$ (again with $P$ between them). Find $\angle A'QB'$ in degrees.
::: solution
**Idea:** by [[#ex-two-circles]] the triangle $QA'B'$ has the same angles as $QAB$.

$\angle QA'B' = \angle QAB = 40^\circ$ and $\angle QB'A' = \angle QBA = 60^\circ$, so $\angle A'QB' = 180^\circ - 40^\circ - 60^\circ = 80^\circ$.
:::
:::

::: exercise Perpendicular diagonals {level=3}
The diagonals of a cyclic quadrilateral $ABCD$ are perpendicular and meet at $P$. The line through $P$ perpendicular to $AB$ meets $CD$ at $M$. Prove that $M$ is the midpoint of $CD$.
::: hint
Show that $MP = MC$ by finding two equal angles in triangle $MPC$; then do the same for $MD$.
:::
::: solution
**Idea:** angle chase to make the triangles $MPC$ and $MPD$ isosceles.

Let the perpendicular from $P$ meet $AB$ at $H$. In the right-angled triangle $APB$, the altitude $PH$ gives $\angle HPA = 90^\circ - \angle PAH = \angle PBA$. The angle $\angle MPC$ is vertically opposite to $\angle HPA$, and $\angle PBA = \angle DBA = \angle DCA = \angle MCP$ (inscribed angles on the arc $AD$). Hence $\angle MPC = \angle MCP$, and triangle $MPC$ is isosceles with $MP = MC$.

In the same way $\angle MPD = \angle HPB = \angle PAB = \angle CAB = \angle CDB = \angle MDP$, so $MP = MD$. Therefore $MC = MD$, and $M$ is the midpoint of $CD$. (This is **Brahmagupta's theorem**.)
:::
:::

::: exercise The regular heptagon {level=3}
A regular heptagon has side $a$ and two different lengths of diagonal, $b < c$. Prove that $\dfrac1a = \dfrac1b + \dfrac1c$.
::: hint
Apply Ptolemy's theorem to the quadrilateral formed by four of the corners $A_0, A_1, A_2, A_4$.
:::
::: solution
**Idea:** choose four corners whose sides and diagonals are $a$, $b$, $c$ in the right mix, as in [[#ex-pentagon]].

Number the corners $A_0, A_1, \dots, A_6$. The distance between $A_i$ and $A_j$ depends only on how many steps apart they are round the heptagon: $1$ step gives $a$, $2$ steps give $b$, $3$ steps give $c$. The quadrilateral $A_0A_1A_2A_4$ is cyclic, with sides $A_0A_1 = a$, $A_1A_2 = a$, $A_2A_4 = b$, $A_4A_0 = c$ (three steps the other way round), and diagonals $A_0A_2 = b$, $A_1A_4 = c$. Ptolemy:
$$
b\cdot c = a\cdot b + a\cdot c.
$$
Dividing by $abc$ gives $\frac1a = \frac1c + \frac1b$.
:::
:::

::: exercise Ratio of the diagonals {level=3}
Prove that in a cyclic quadrilateral $ABCD$,
$$
\frac{AC}{BD} = \frac{AB\cdot AD + CB\cdot CD}{BA\cdot BC + DA\cdot DC}.
$$
::: hint
Compute the area of $ABCD$ in two ways: as $[ABD] + [CBD]$ and as $[ABC] + [ADC]$. All four triangles have the same circumradius $R$, and a triangle with sides $x, y, z$ has area $\frac{xyz}{4R}$ ([[olympiad-geometry-2/trig-and-coordinates]]).
:::
::: solution
**Idea:** every triangle formed by three corners has the same circumcircle, so the formula $[\,\cdot\,] = \frac{xyz}{4R}$ turns areas into products of lengths with the same denominator.

Cutting along $BD$:
$$
[ABCD] = [ABD] + [CBD] = \frac{AB\cdot AD\cdot BD}{4R} + \frac{CB\cdot CD\cdot BD}{4R} = \frac{BD\,(AB\cdot AD + CB\cdot CD)}{4R}.
$$
Cutting along $AC$:
$$
[ABCD] = [ABC] + [ADC] = \frac{AC\,(BA\cdot BC + DA\cdot DC)}{4R}.
$$
The two expressions are equal; cancelling $4R$ and rearranging gives the formula. Together with Ptolemy's theorem (which gives the product $AC\cdot BD$), it determines both diagonals from the four sides.
:::
:::

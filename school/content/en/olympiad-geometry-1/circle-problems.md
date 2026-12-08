Stand anywhere on the curved edge of a semicircular stage and look at its two ends. Whatever your position, the two ends are exactly $90^\circ$ apart in your view. Move along the edge of a full circular pond and look at two fixed posts on its edge: the angle between them stays the same as long as you stay on the same side of the posts. Circles are full of angles that **do not change**, and that is why they are so useful in competitions: a circle in a figure means many equal angles at once.

In this chapter we collect the facts about angles in circles, tangents, and the two circles that belong to every triangle — the circle through its corners and the circle inside it touching its sides. Each fact has a short proof from the earlier chapters: isosceles triangles (every two radii make one), congruence and similar triangles.

## Angles in a circle

::: definition Central and inscribed angles {#def-angles}
Let $A$ and $B$ be points on a circle with centre $O$. A **chord** is a segment joining two points of the circle; the points $A$ and $B$ divide the circle into two **arcs**. The angle $\angle AOB$ is a **central angle**. If $C$ is another point of the circle, the angle $\angle ACB$ is an **inscribed angle**; it **stands on** the arc $AB$ that does not contain $C$.
:::

::: theorem Inscribed angle theorem {#thm-inscribed}
An inscribed angle is half the central angle standing on the same arc: $\angle ACB = \frac12 \angle AOB$.
:::

::: proof
Draw the diameter through $C$, and let $D$ be its other end. The triangles $OAC$ and $OBC$ are isosceles, because $OA = OC = OB$ (radii).

In triangle $OAC$, the base angles are $\angle OAC = \angle OCA$, and the exterior angle at $O$ is $\angle AOD = \angle OAC + \angle OCA = 2\angle OCA$ ([[olympiad-geometry-1/triangle-facts#thm-exterior]]). In the same way $\angle BOD = 2\angle OCB$.

If $O$ lies inside the angle $ACB$, then $D$ lies on the arc $AB$ and the two parts add up: $\angle AOB = \angle AOD + \angle BOD = 2(\angle OCA + \angle OCB) = 2\angle ACB$. If $O$ lies outside the angle $ACB$, the same two equations are subtracted instead of added, and the result is the same. (If $O$ lies on an arm, one of the two parts is zero.)
:::

Two consequences are used constantly.

::: corollary Equal angles and right angles {#cor-same-arc}
1. Inscribed angles standing on the same arc are equal.
2. An angle inscribed in a semicircle is a right angle: if $AB$ is a diameter and $C$ is any other point of the circle, $\angle ACB = 90^\circ$.
:::

::: proof
1. Each of them is half of the same central angle. 2. The central angle on a semicircle is the straight angle $\angle AOB = 180^\circ$, and half of it is $90^\circ$.
:::

::: widget polygon
points: -5,0; 5,0; 3,4
angles: true
caption: The corners $(-5, 0)$ and $(5, 0)$ are the ends of a diameter of the circle $x^2 + y^2 = 25$, and $(3, 4)$ is on the circle. The angle there is $90^\circ$. Drag that corner to other points of the circle on the grid — $(4, 3)$, $(0, 5)$, $(-3, 4)$, $(-4, -3)$ — and the angle stays $90^\circ$. Drag it off the circle: inside, the angle is larger than $90^\circ$; outside, smaller.
:::

::: theorem Cyclic quadrilaterals {#thm-cyclic}
If the four corners of a quadrilateral $ABCD$ lie on a circle (the quadrilateral is **cyclic**), its opposite angles add up to $180^\circ$: $\angle A + \angle C = 180^\circ$ and $\angle B + \angle D = 180^\circ$.
:::

::: proof
The angles $\angle DAB$ and $\angle BCD$ are inscribed angles standing on the two arcs into which $B$ and $D$ divide the circle. The central angles on these two arcs add up to $360^\circ$, so by [[#thm-inscribed]] the inscribed angles add up to $180^\circ$. The same argument works for $\angle B$ and $\angle D$.
:::

The converse is also true — a quadrilateral whose opposite angles add up to $180^\circ$ is cyclic — and it is one of the main tools of [[olympiad-geometry-2/cyclic-quadrilaterals]].

::: example Angles from the centre {#ex-central}
Points $A, B, C, D$ lie on a circle with centre $O$, in this order. $\angle AOB = 110^\circ$, and $C$ is on the larger arc $AB$. Find $\angle ACB$, and find $\angle ADB$. If also $\angle ABC = 70^\circ$, find $\angle ADC$.
::: solution
**Idea:** halve the central angle; then use equal inscribed angles and the cyclic quadrilateral.

- $\angle ACB = \frac12 \angle AOB = 55^\circ$ ([[#thm-inscribed]]).
- $D$ is also on the larger arc $AB$ (it lies between $C$ and $A$), so $\angle ADB = \angle ACB = 55^\circ$ (same arc, [[#cor-same-arc]]).
- $ABCD$ is cyclic, so $\angle ADC = 180^\circ - \angle ABC = 110^\circ$ ([[#thm-cyclic]]).
:::
:::

::: example Crossing chords {#ex-chords}
Two chords $AB$ and $CD$ of a circle cross at a point $P$ inside it. Prove that $AP \cdot PB = CP \cdot PD$. If $AP = 4$, $PB = 6$ and $CP = 3$, find $PD$.
::: solution
**Idea:** equal inscribed angles give two similar triangles.

Draw the chords $AC$ and $BD$. In triangles $APC$ and $DPB$:

- $\angle CAP = \angle CAB = \angle CDB = \angle BDP$ (inscribed angles on the same arc $CB$);
- $\angle APC = \angle DPB$ (vertically opposite).

So $\triangle APC \sim \triangle DPB$ (AA), and matching sides gives $\dfrac{AP}{DP} = \dfrac{CP}{BP}$, that is, $AP \cdot PB = CP \cdot PD$.

With the numbers: $4 \cdot 6 = 3 \cdot PD$, so $PD = 8$.
:::
:::

::: quiz
$ABCD$ is a cyclic quadrilateral with $\angle A = 80^\circ$ and $\angle B = 95^\circ$. What is $\angle C$?
- [ ] $80^\circ$
- [ ] $85^\circ$
- [x] $100^\circ$
- [ ] $95^\circ$
::: solution
Opposite angles add up to $180^\circ$, and $C$ is opposite $A$: $\angle C = 180^\circ - 80^\circ = 100^\circ$. (And $\angle D = 180^\circ - 95^\circ = 85^\circ$.)
:::
:::

## Tangents

::: definition Tangent {#def-tangent}
A **tangent** to a circle is a line that meets the circle in exactly one point, the **point of contact**.
:::

::: theorem Tangents {#thm-tangent}
1. The tangent at a point $P$ of a circle with centre $O$ is perpendicular to the radius $OP$.
2. The two tangents from a point $T$ outside a circle have equal lengths: if they touch the circle at $P$ and $Q$, then $TP = TQ$. Moreover $TO$ bisects the angle $PTQ$.
:::

::: proof
1. Suppose the line $\ell$ through $P$ were not perpendicular to $OP$. Let $F$ be the foot of the perpendicular from $O$ to $\ell$, so $F \ne P$, and let $P'$ be the reflection of $P$ in $F$ (on $\ell$, with $FP' = FP$). Then $OP' = OP$ (triangles $OFP$ and $OFP'$ are congruent by SAS), so $P'$ is a second point of $\ell$ on the circle, and $\ell$ is not a tangent. Hence a tangent is perpendicular to $OP$.

2. By part 1, the triangles $TPO$ and $TQO$ have right angles at $P$ and $Q$. They have the common hypotenuse $TO$ and equal sides $OP = OQ$, so they are congruent (RHS). Hence $TP = TQ$ and $\angle PTO = \angle QTO$.
:::

::: example A quadrilateral around a circle {#ex-pitot}
A circle lies inside the quadrilateral $ABCD$ and touches all four sides. Prove that $AB + CD = BC + DA$.
::: solution
**Idea:** split every side at its point of contact into two tangent pieces, and pair equal pieces.

Let the circle touch $AB, BC, CD, DA$ at $K, L, M, N$. By [[#thm-tangent]], the two tangents from each corner are equal:

$$
AK = AN = a, \quad BK = BL = b, \quad CL = CM = c, \quad DM = DN = d.
$$

Then $AB + CD = (a + b) + (c + d)$ and $BC + DA = (b + c) + (d + a)$. These are the same sum.
:::
:::

::: warning A tangent needs a right angle at the point of contact
The right angle in [[#thm-tangent]] is at the point where the tangent touches, between the tangent and the **radius** to that point — not at the centre, and not between the tangent and some other chord. When you see a tangent in a problem, draw the radius to the point of contact at once and mark the right angle.
:::

## The circles of a triangle

::: theorem Circumcircle and incircle {#thm-centres}
1. The perpendicular bisectors of the three sides of a triangle meet at one point $O$, which is equally far from the three corners. The circle with centre $O$ through the corners is the **circumcircle**; its radius is $R$.
2. The bisectors of the three angles of a triangle meet at one point $I$, which is equally far from the three sides. The circle with centre $I$ touching the three sides is the **incircle**; its radius is $r$, and the area of the triangle is

$$
[ABC] = r \cdot s, \qquad \text{where } s = \tfrac12(a + b + c).
$$ {#eq-area-rs}
:::

::: proof
1. A point is on the perpendicular bisector of $AB$ exactly when it is equally far from $A$ and $B$ (by SAS and SSS with the midpoint of $AB$). Let the perpendicular bisectors of $AB$ and $BC$ meet at $O$. Then $OA = OB$ and $OB = OC$, so $OA = OC$, and $O$ is on the perpendicular bisector of $AC$ too.

2. A point inside an angle is on its bisector exactly when it is equally far from the two arms (by AAS and RHS, as in the proof of [[olympiad-geometry-1/similar-triangles#thm-bisector]]). Let the bisectors of the angles at $A$ and $B$ meet at $I$. Then $I$ is equally far from $AB$ and $AC$, and from $AB$ and $BC$, so it is equally far from $AC$ and $BC$, and it is on the bisector of the angle at $C$. Call the common distance $r$.

For the area, join $I$ to the corners. The triangles $IBC$, $ICA$, $IAB$ fill $ABC$, with bases $a, b, c$ and the same height $r$: $[ABC] = \frac12 ra + \frac12 rb + \frac12 rc = rs$.
:::

The tangents from each corner to the incircle are equal ([[#thm-tangent]]), and this gives their lengths. If the incircle touches $BC$, $CA$, $AB$ at $D$, $E$, $F$ and the tangent lengths from $A$, $B$, $C$ are $x$, $y$, $z$, then $y + z = a$, $z + x = b$, $x + y = c$. Adding, $x + y + z = s$, so

$$
x = s - a, \qquad y = s - b, \qquad z = s - c.
$$ {#eq-tangent-lengths}

::: example The 13–14–15 triangle {#ex-131415}
Triangle $ABC$ has $AB = 13$, $BC = 14$ and $CA = 15$. Find the tangent lengths from the corners to the incircle, and the radius $r$ of the incircle.
::: solution
**Idea:** [[#eq-tangent-lengths]] for the tangent lengths; the area divided by $s$ for $r$.

Here $a = 14$, $b = 15$, $c = 13$, and $s = \frac12(14 + 15 + 13) = 21$. The tangent lengths are $s - a = 7$ from $A$, $s - b = 6$ from $B$, and $s - c = 8$ from $C$. Check: $7 + 6 = 13 = AB$, $6 + 8 = 14 = BC$, $8 + 7 = 15 = CA$.

For the area, drop the altitude from $A$ to $BC$, with foot $H$ and length $h$, and let $BH = t$. Pythagoras in the two right-angled triangles gives $13^2 - t^2 = h^2 = 15^2 - (14 - t)^2$, so $169 - t^2 = 225 - 196 + 28t - t^2$, which gives $t = 5$ and $h = 12$. The area is $\frac12 \cdot 14 \cdot 12 = 84$, and by [[#eq-area-rs]], $r = \frac{84}{21} = 4$.
:::
:::

::: example Right-angled triangles {#ex-right}
Prove that in a right-angled triangle with legs $a$, $b$ and hypotenuse $c$, the circumradius is $R = \frac12 c$ and the inradius is $r = \frac12(a + b - c)$. Find both for the triangle $3, 4, 5$.
::: solution
**Idea:** the right angle stands on a diameter; at the right-angled corner the two tangents and two radii make a square.

The right angle is an inscribed angle, so it stands on a semicircle ([[#thm-inscribed]]): the hypotenuse is a diameter of the circumcircle, and $R = \frac12 c$.

Let the right angle be at $C$, and let the incircle touch $CA$ and $CB$ at $E$ and $D$. Then $IECD$ has right angles at $E$, $D$ (tangents and radii) and $C$, so it is a rectangle, and since $IE = ID = r$ it is a square: the tangent length from $C$ is $s - c = r$. So $r = s - c = \frac12(a + b + c) - c = \frac12(a + b - c)$.

For $3, 4, 5$: $R = 2.5$ and $r = \frac12(3 + 4 - 5) = 1$. (Check with [[#eq-area-rs]]: the area is $6$ and $s = 6$, so $r = 1$.)
:::
:::

::: widget polygon
points: 5,0; 3,4; -4,3; 0,-5
angles: true
caption: All four corners lie on the circle $x^2 + y^2 = 25$, so the quadrilateral is cyclic. Read the angles: opposite angles add up to $180^\circ$ (about $108.4^\circ + 71.6^\circ$). Drag a corner to another whole-number point on the circle, such as $(4, -3)$ or $(-3, -4)$: the rule still holds. Drag it off the circle and the rule breaks.
:::

::: application Finding the centre of a circle
To find the centre of a round plate from three marks on its edge, join the marks in pairs and draw the perpendicular bisectors of two of the segments: they meet at the centre, by [[#thm-centres]]. Archaeologists use the same idea to estimate the size of a whole plate from a broken piece of its rim.
:::

::: history
Greek tradition credits Thales of Miletus (sixth century BC) with the discovery that the angle in a semicircle is a right angle. Book III of Euclid's *Elements* (around 300 BC) is about circles: Proposition 20 is the inscribed angle theorem, Proposition 22 says that opposite angles of a cyclic quadrilateral add up to two right angles, Proposition 31 is the angle in a semicircle, and Proposition 35 is the theorem on crossing chords of [[#ex-chords]]. Book IV shows how to draw the inscribed and circumscribed circles of a triangle.
:::

## Where this leads

Circles are at the centre of [[olympiad-geometry-2]]: the special points of a triangle and the circles through them in [[olympiad-geometry-2/triangle-centres]], the converse of [[#thm-cyclic]] and Ptolemy's theorem in [[olympiad-geometry-2/cyclic-quadrilaterals]], and the crossing chords of [[#ex-chords]] in their general form, the power of a point, in [[olympiad-geometry-2/power-of-a-point]]. The school versions of the circle theorems, with exam-style questions, are in [[similarity-circles-vectors/circle-theorems]].

::: summary
- An inscribed angle is half the central angle on the same arc ([[#thm-inscribed]]); angles on the same arc are equal, and the angle in a semicircle is $90^\circ$ ([[#cor-same-arc]]).
- Opposite angles of a cyclic quadrilateral add up to $180^\circ$ ([[#thm-cyclic]]).
- Crossing chords: $AP \cdot PB = CP \cdot PD$ ([[#ex-chords]]).
- A tangent is perpendicular to the radius at the point of contact; the two tangents from a point are equal ([[#thm-tangent]]).
- The circumcentre is where the perpendicular bisectors meet; the incentre is where the angle bisectors meet; $[ABC] = rs$ ([[#thm-centres]]).
- Tangent lengths to the incircle: $s - a$, $s - b$, $s - c$; in a right-angled triangle $R = \frac12 c$ and $r = \frac12(a + b - c)$.
:::

## Exercises

::: exercise Half the centre {level=1 check="65"}
$A$, $B$, $C$ lie on a circle with centre $O$, $\angle AOB = 130^\circ$, and $C$ is on the larger arc $AB$. Find $\angle ACB$ in degrees.
::: solution
By [[#thm-inscribed]], $\angle ACB = \frac12 \cdot 130^\circ = 65^\circ$.
:::
:::

::: exercise Opposite angles {level=1 check="105"}
$ABCD$ is a cyclic quadrilateral with $\angle A = 75^\circ$. Find $\angle C$ in degrees.
::: solution
By [[#thm-cyclic]], $\angle C = 180^\circ - 75^\circ = 105^\circ$.
:::
:::

::: exercise Two tangents {level=2 check="130"}
From a point $P$ outside a circle with centre $O$, tangents $PA$ and $PB$ are drawn, and $\angle APB = 50^\circ$. Find $\angle AOB$ in degrees.
::: solution
**Idea:** the radii to the points of contact are perpendicular to the tangents.

In the quadrilateral $PAOB$, the angles at $A$ and $B$ are $90^\circ$ ([[#thm-tangent]]). The angles of a quadrilateral add up to $360^\circ$, so $\angle AOB = 360^\circ - 90^\circ - 90^\circ - 50^\circ = 130^\circ$.
:::
:::

::: exercise The incircle of 5, 12, 13 {level=2 check="2"}
Find the radius of the incircle of the right-angled triangle with sides $5$, $12$, $13$.
::: solution
By [[#ex-right]], $r = \frac12(5 + 12 - 13) = 2$. Check with [[#eq-area-rs]]: the area is $30$ and $s = 15$, so $r = 2$.
:::
:::

::: exercise A circle in a quadrilateral {level=2 check="6"}
A circle touches all four sides of the quadrilateral $ABCD$. If $AB = 7$, $BC = 9$ and $CD = 8$, find $DA$.
::: solution
By [[#ex-pitot]], $AB + CD = BC + DA$, so $15 = 9 + DA$ and $DA = 6$.
:::
:::

::: exercise Crossing chords {level=2 check="13"}
Two chords $AB$ and $CD$ of a circle cross at $P$. If $AP = 6$, $PB = 6$ and $CP = 4$, find the length of the chord $CD$.
::: solution
**Idea:** [[#ex-chords]] gives $PD$; then add the two pieces.

$AP \cdot PB = CP \cdot PD$ gives $36 = 4 \cdot PD$, so $PD = 9$. The chord is $CD = CP + PD = 4 + 9 = 13$.
:::
:::

::: exercise Tangent and chord {level=3}
The line $t$ touches a circle with centre $O$ at $A$, and $AB$ is a chord. $T$ is a point of $t$, and $C$ is a point of the circle on the other side of the line $AB$ from $T$, with $\angle ACB$ acute. Prove that $\angle TAB = \angle ACB$.
::: hint
Join $O$ to $A$ and $B$. Triangle $OAB$ is isosceles, and $\angle AOB = 2\angle ACB$.
:::
::: solution
**Idea:** the radius $OA$ is perpendicular to the tangent, so $\angle TAB$ is $90^\circ$ minus a base angle of the isosceles triangle $OAB$ — and that base angle is linked to the centre angle.

Let $\angle ACB = \gamma$. Since $\gamma$ is acute, the arc $AB$ on which it stands is less than a semicircle, and the centre $O$ lies on the same side of $AB$ as $C$, that is, on the other side from $T$.

- $\angle AOB = 2\gamma$ ([[#thm-inscribed]]).
- Triangle $OAB$ is isosceles ($OA = OB$), so $\angle OAB = \frac12(180^\circ - 2\gamma) = 90^\circ - \gamma$.
- $\angle TAO = 90^\circ$ ([[#thm-tangent]]), and the ray $AB$ lies between $AT$ and $AO$ (because $T$ and $O$ are on opposite sides of $AB$). So $\angle TAB = 90^\circ - \angle OAB = \gamma$.

So $\angle TAB = \angle ACB$. This is the **alternate segment theorem**: the angle between a tangent and a chord equals the inscribed angle on the other side of the chord. (When $\gamma$ is obtuse the same steps work with $O$ on the side of $T$.)
:::
:::

::: exercise From the radii to the perimeter {level=3 check="36"}
A right-angled triangle has inradius $3$ and circumradius $7.5$. Find its perimeter.
::: hint
Use [[#ex-right]] for both radii.
:::
::: solution
**Idea:** the two formulas of [[#ex-right]] give the hypotenuse and the sum of the legs.

$R = \frac12 c$ gives $c = 15$. $r = \frac12(a + b - c)$ gives $a + b = 2 \cdot 3 + 15 = 21$. So the perimeter is $21 + 15 = 36$.

(The triangle exists: $a + b = 21$ and $a^2 + b^2 = 225$ give $ab = \frac{441 - 225}{2} = 108$, so the legs are $9$ and $12$.)
:::
:::

::: exercise A trapezium in a circle {level=3}
Prove that if a trapezium $ABCD$ with $AB \parallel CD$ is cyclic, then it is isosceles: $AD = BC$.
::: hint
Compare $\angle A + \angle D$ (parallel lines) with $\angle A + \angle C$ (cyclic quadrilateral).
:::
::: solution
**Idea:** two different reasons give two angle sums of $180^\circ$; together they show that the base angles are equal.

Since $AB \parallel CD$, the co-interior angles give $\angle A + \angle D = 180^\circ$. Since $ABCD$ is cyclic, $\angle A + \angle C = 180^\circ$ ([[#thm-cyclic]]). Hence $\angle C = \angle D$.

Now drop perpendiculars from $A$ and $B$ to the line $CD$, with feet $P$ and $Q$. They have the same length (the distance between the parallel lines), so the right-angled triangles $APD$ and $BQC$ have $AP = BQ$ and the equal angles $\angle ADP = \angle BCQ$; they are congruent (AAS), and $AD = BC$.
:::
:::

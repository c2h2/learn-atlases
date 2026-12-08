Two flat-pack shelves come out of the same factory. Hold one panel over the other and they match exactly — every edge, every corner, every hole. In geometry, shapes that match exactly like this are called **congruent**. For triangles there is a remarkable shortcut: you do not need to check all six measurements (three sides and three angles). Three well-chosen ones are enough, and from them the other three follow.

This shortcut is the main tool for proving things in geometry. In [[geometric-reasoning/constructions]] and [[geometric-reasoning/loci]] we used it, with a promise to explain it later; this lesson keeps that promise, and then uses congruence to prove facts about isosceles triangles, parallelograms and kites that you have so far only observed.

## Congruent shapes {#sec-congruent}

::: definition Congruent {#def-congruent}
Two shapes are **congruent** if one can be moved exactly onto the other by a combination of translations (slides), rotations (turns) and reflections (flips). Congruent shapes have the same size and the same shape: all corresponding lengths are equal and all corresponding angles are equal.
:::

For triangles we write $\triangle ABC \equiv \triangle PQR$, read "triangle $ABC$ is congruent to triangle $PQR$". The **order of the letters matters**: it says that $A$ matches $P$, $B$ matches $Q$ and $C$ matches $R$. So the statement tells you at once that

$$
AB = PQ, \quad BC = QR, \quad CA = RP, \quad \angle A = \angle P, \quad \angle B = \angle Q, \quad \angle C = \angle R.
$$

A mirror image counts as congruent: a left shoe and a right shoe of the same size are congruent shapes, because a reflection takes one onto the other.

::: example Reading a congruence statement {#ex-reading}
$\triangle ABC \equiv \triangle XYZ$, with $AB = 7$ cm, $BC = 9$ cm, $\angle B = 48°$ and $\angle C = 70°$. Find $YZ$, $XY$ and $\angle X$.
::: solution
The letters match in order: $A \leftrightarrow X$, $B \leftrightarrow Y$, $C \leftrightarrow Z$.

- $YZ$ matches $BC$, so $YZ = 9$ cm.
- $XY$ matches $AB$, so $XY = 7$ cm.
- $\angle X$ matches $\angle A = 180° - 48° - 70° = 62°$ (angle sum of a triangle), so $\angle X = 62°$.
:::
:::

## The four conditions {#sec-conditions}

When is a triangle fixed by three of its measurements? Think of constructing it, as in [[geometric-reasoning/constructions]]. If the construction can only produce one triangle (apart from its mirror image), then any two triangles with those three measurements must be congruent.

::: theorem Conditions for congruent triangles {#thm-conditions}
Two triangles are congruent if any one of these is true:

- **SSS**: the three sides of one are equal to the three sides of the other;
- **SAS**: two sides and the angle **between them** are equal;
- **ASA**: two angles and the side between them are equal (or **AAS**: two angles and any corresponding side);
- **RHS**: both have a right angle, and the hypotenuses are equal, and one other pair of sides are equal.
:::

::: proof
*SSS, SAS and ASA.* Each set of data fixes the triangle through its construction. For SAS, draw the first side $AB$; the given angle at $A$ fixes the direction of the second side, and its length fixes the third corner $C$, so there is no choice. For ASA, draw the side $AB$; the two angles fix the directions of the other two sides, and two lines that are not parallel meet at exactly one point. For SSS, the arcs about $A$ and $B$ meet in exactly two points, one on each side of $AB$, and the two triangles they give are mirror images of each other in $AB$. In every case, if a second triangle has the same data, place its first side on $AB$ (by a translation and a rotation, and a reflection if needed): its third corner must land on the same point, so the triangles match exactly.

*AAS.* If two angles are equal, the third angles are equal too, because each is $180°$ minus the other two. So the side is between two known angles, and ASA applies.

*RHS.* Let triangles $ABC$ and $DEF$ have right angles at $B$ and $E$, $AC = DF$ and $AB = DE$. Reflect $DEF$, if needed, and place it next to $ABC$ so that $DE$ lies along $AB$ and $F$ lands at a point $F'$ on the other side of $AB$ from $C$. The two right angles at $B$ together make $180°$, so $C$, $B$ and $F'$ lie on one straight line. Now triangle $ACF'$ has $AC = AF'$, so it is isosceles, and its base angles at $C$ and $F'$ are equal ([[#thm-isosceles]] below, whose proof uses only SAS). So triangles $ABC$ and $AF'B$ have equal angles at $C$ and $F'$, right angles at $B$, and $AC = AF'$: they are congruent by AAS.
:::

The letters must be read carefully. In SAS the angle is the one **between** the two sides; in RHS the "H" is the hypotenuse, the side opposite the right angle.

::: widget polygon
points: 0,0; 6,0; 2,4
lengths: true
angles: true
caption: Drag the corners of the triangle and watch the sides and angles. Set two sides and the angle between them, say $5$, $6$ and the angle between them: you will find there is only one triangle (and its mirror image) with these three measurements — that is SAS.
:::

::: warning AAA and SSA are not conditions
**AAA**: two triangles with the same three angles have the same shape, but not necessarily the same size — one may be an enlargement of the other. Such triangles are **similar**, not congruent.

**SSA**: two sides and an angle that is **not** between them do not fix a triangle. In the figure below, the angle at $A$ is $30°$ and $AB = 8$; with $BC = 5$ there are two possible positions for $C$, giving two different triangles. Never use "SSA" as a reason. (RHS is the one special case of side–side–angle that does work, because the angle is a right angle.)
:::

::: widget plot
f: tan(pi/6)*x; 4 + sqrt(r^2 - (x - 4*sqrt(3))^2); 4 - sqrt(r^2 - (x - 4*sqrt(3))^2)
sliders: r=5:3:9:0.1
x: -1, 13
y: -2, 9
equal: true
hlines: 0
points: 0,0; 6.928,4; 3.928,0; 9.928,0
labels: side $AB$ at $30°$; circle of radius $BC$ about $B$ (top); circle of radius $BC$ about $B$ (bottom)
caption: $A$ is the origin, the third side lies along the $x$-axis, and $B$ is $8$ units from $A$ at $30°$. The circle shows where $C$ can be if $BC = r$. With $r = 5$ the circle cuts the $x$-axis twice (marked): two different triangles with the same SSA data. For which values of $r$ is there only one triangle?
:::

::: example Which condition? {#ex-which}
For each pair, say whether the triangles must be congruent, and if so give the condition.

(a) $\triangle ABC$: $AB = 5$, $BC = 7$, $\angle B = 40°$. $\triangle DEF$: $DE = 5$, $EF = 7$, $\angle E = 40°$.

(b) $\triangle PQR$: $\angle P = 50°$, $\angle Q = 60°$, $QR = 8$. $\triangle XYZ$: $\angle X = 50°$, $\angle Y = 60°$, $YZ = 8$.

(c) $\triangle KLM$ and $\triangle STU$ have angles $35°$, $65°$ and $80°$ each.
::: solution
(a) The $40°$ angle is between the two given sides in both triangles: congruent, **SAS**, with $\triangle ABC \equiv \triangle DEF$.

(b) Two angles and a corresponding side ($QR$ is opposite $\angle P$, and $YZ$ is opposite $\angle X$): congruent, **AAS**, with $\triangle PQR \equiv \triangle XYZ$.

(c) Only angles are given (AAA). The triangles have the same shape but may have different sizes, so they need not be congruent.
:::
:::

::: quiz
Two right-angled triangles both have a hypotenuse of $13$ cm and one other side of $5$ cm. Are they congruent?
- [x] Yes, by RHS
- [ ] Yes, by SAS
- [ ] No, because SSA is not a condition
- [ ] Only if they are the same way round
::: solution
A right angle, equal hypotenuses and one other pair of equal sides: that is RHS. Mirror images count as congruent, so the way round does not matter.
:::
:::

## Proofs with congruent triangles {#sec-proofs}

A congruence proof has a standard shape:

1. Name the two triangles, with their corners in matching order.
2. List three pairs of equal sides or angles, each with a reason (given, common side, vertically opposite, alternate angles, …).
3. State the condition: "so $\triangle \ldots \equiv \triangle \ldots$ (SAS)".
4. Deduce what you wanted: "so $\ldots = \ldots$ (corresponding sides/angles of congruent triangles)".

::: theorem Base angles of an isosceles triangle {#thm-isosceles}
If a triangle has two equal sides, then the angles opposite them are equal. Conversely, if two angles of a triangle are equal, the sides opposite them are equal.
:::

::: proof
Let $AB = AC$. Compare triangle $ABC$ with itself read the other way round, as triangle $ACB$:

- $AB = AC$ (given),
- $\angle BAC = \angle CAB$ (the same angle),
- $AC = AB$ (given).

So $\triangle ABC \equiv \triangle ACB$ (SAS). Matching the corners in order, $B$ corresponds to $C$, so $\angle ABC = \angle ACB$.

For the converse, let $\angle B = \angle C$. Then triangles $ABC$ and $ACB$ have $\angle B = \angle C$, the common side $BC = CB$, and $\angle C = \angle B$, so they are congruent (ASA), and $AB = AC$.
:::

::: example The diagonal of a parallelogram {#ex-parallelogram}
$ABCD$ is a parallelogram: $AB \parallel DC$ and $AD \parallel BC$. Prove that $AB = DC$ and $AD = BC$.
::: solution
Draw the diagonal $AC$ and compare triangles $ABC$ and $CDA$.

- $\angle BAC = \angle DCA$ (alternate angles, $AB \parallel DC$, with transversal $AC$).
- $AC = CA$ (common side).
- $\angle BCA = \angle DAC$ (alternate angles, $AD \parallel BC$, with transversal $AC$).

So $\triangle ABC \equiv \triangle CDA$ (ASA). Matching corners: $A \leftrightarrow C$, $B \leftrightarrow D$, $C \leftrightarrow A$. Hence $AB = CD$ and $BC = DA$ (corresponding sides of congruent triangles). The opposite sides of a parallelogram are equal; the same congruence shows that the opposite angles $\angle B$ and $\angle D$ are equal too.
:::
:::

::: example Diagonals of a parallelogram {#ex-diagonals}
The diagonals $AC$ and $BD$ of a parallelogram $ABCD$ cross at $M$. Prove that $M$ is the midpoint of both diagonals.
::: solution
Compare triangles $ABM$ and $CDM$.

- $\angle MAB = \angle MCD$ (alternate angles, $AB \parallel DC$, transversal $AC$).
- $AB = CD$ (opposite sides of a parallelogram, [[#ex-parallelogram]]).
- $\angle MBA = \angle MDC$ (alternate angles, $AB \parallel DC$, transversal $BD$).

So $\triangle ABM \equiv \triangle CDM$ (ASA), and therefore $AM = CM$ and $BM = DM$ (corresponding sides). So $M$ is the midpoint of $AC$ and of $BD$: the diagonals of a parallelogram bisect each other.
:::
:::

::: example A kite {#ex-kite}
In the kite $ABCD$, $AB = AD$ and $CB = CD$. Prove that the diagonal $AC$ bisects the angles at $A$ and at $C$, and that the diagonals are perpendicular.
::: solution
Triangles $ABC$ and $ADC$ have $AB = AD$ (given), $CB = CD$ (given) and $AC$ common, so $\triangle ABC \equiv \triangle ADC$ (SSS). Hence $\angle BAC = \angle DAC$ and $\angle BCA = \angle DCA$: $AC$ bisects the angles at $A$ and $C$.

Let the diagonals cross at $M$. Triangles $ABM$ and $ADM$ have $AB = AD$ (given), $\angle BAM = \angle DAM$ (just proved) and $AM$ common, so $\triangle ABM \equiv \triangle ADM$ (SAS). Hence $\angle AMB = \angle AMD$. These two angles lie on the straight line $BD$, so each is $90°$: the diagonals are perpendicular.
:::
:::

::: remark Why proofs, when we can measure?
Measuring a few kites can make us believe their diagonals are perpendicular, but it cannot show that *every* kite has this property, and a measurement is never exact. The proof in [[#ex-kite]] covers all kites at once, and it explains *why*: the kite is made of two congruent halves, mirror images in the diagonal $AC$.
:::

::: quiz
In a proof, Sam writes: "$PQ = RS$, $QR = SP$ and $\angle P = \angle R$, so $\triangle PQR \equiv \triangle RSP$ (SAS)". What is wrong?
- [ ] Nothing
- [x] The angle is not between the two pairs of sides used
- [ ] SAS needs three sides
- [ ] Angles can never be used in congruence proofs
::: solution
In $\triangle PQR$ the angle between $PQ$ and $QR$ is $\angle Q$, not $\angle P$. Sam's data is two sides and an angle not between them — SSA, which is not a valid condition. (Using the common side $PR$ instead would give SSS.)
:::
:::

::: application Bracing and rigid frames
A triangle made of three rods joined at the corners cannot change shape: by SSS, the three lengths fix the angles. A square frame, in contrast, can be pushed over into a rhombus, because four sides do not fix the angles. This is why bridges, cranes, roof trusses and bicycle frames are built from triangles, and why a wobbly gate is strengthened with a diagonal brace.
:::

::: history Euclid's congruence theorems
Congruence is at the heart of Book I of Euclid's *Elements* (about $300$ BC). Proposition $4$ is SAS, proved by imagining one triangle laid on top of the other; Proposition $5$ is the theorem that the base angles of an isosceles triangle are equal, nicknamed the *pons asinorum*, "bridge of asses", because weaker students were said to get stuck at it; Proposition $8$ is SSS and Proposition $26$ covers ASA and AAS. The short proof of [[#thm-isosceles]] that compares a triangle with its own mirror image is credited to Pappus of Alexandria.
:::

## Where this leads {#sec-leads}

Congruence is what stays the same under the reflections, rotations and translations of [[geometric-reasoning/transformations]]; enlargements keep only the shape and lead to [[similarity-circles-vectors/similarity]]. Longer proofs with congruent triangles are in [[similarity-circles-vectors/geometric-proof]] and [[similarity-circles-vectors/circle-theorems]], and competition tricks — such as adding a line to create a congruent pair — in [[olympiad-geometry-1/congruence-tricks]].

::: summary
- Congruent shapes have the same shape and size; one can be moved onto the other by translations, rotations and reflections.
- In $\triangle ABC \equiv \triangle PQR$ the letters match in order: $A \leftrightarrow P$, $B \leftrightarrow Q$, $C \leftrightarrow R$.
- Triangles are congruent by SSS, SAS (angle between the sides), ASA or AAS, or RHS (right angle, hypotenuse, side).
- AAA gives the same shape only (similar); SSA is not a valid condition.
- A congruence proof: name the triangles, give three equal pairs with reasons, state the condition, conclude.
- The base angles of an isosceles triangle are equal; opposite sides of a parallelogram are equal and its diagonals bisect each other; the diagonals of a kite are perpendicular.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-read level=1 check="11"}
$\triangle PQR \equiv \triangle LMN$ with $PQ = 6$ cm, $QR = 11$ cm and $PR = 8$ cm. Find $MN$ in cm.
::: solution
$M$ matches $Q$ and $N$ matches $R$, so $MN = QR = 11$ cm.
:::
:::

::: exercise {#exr-angle-read level=1 check="77"}
$\triangle ABC \equiv \triangle DEF$, $\angle A = 41°$ and $\angle B = 62°$. Find $\angle F$ in degrees.
::: solution
$F$ matches $C$, and $\angle C = 180° - 41° - 62° = 77°$. So $\angle F = 77°$.
:::
:::

::: exercise {#exr-condition level=1}
Triangle $ABC$ has $AB = 4$ cm, $\angle A = 90°$ and $AC = 3$ cm. Triangle $DEF$ has $DE = 4$ cm, $\angle D = 90°$ and $DF = 3$ cm. Are they congruent? Give the condition.
::: solution
Yes. The right angle at $A$ is between the sides $AB$ and $AC$, and the right angle at $D$ is between $DE$ and $DF$. So the triangles are congruent by SAS: $\triangle ABC \equiv \triangle DEF$. (RHS cannot be used directly, because the hypotenuses are not given — though they turn out to be equal.)
:::
:::

::: exercise {#exr-isos-angle level=2 check="38"}
In triangle $PQR$, $PQ = PR$ and $\angle Q = 71°$. Find $\angle P$ in degrees.
::: solution
The base angles are equal ([[#thm-isosceles]]): $\angle R = \angle Q = 71°$. So $\angle P = 180° - 71° - 71° = 38°$.
:::
:::

::: exercise {#exr-ssa-count level=2}
Explain, with a sketch, why "two triangles with $AB = 8$, $BC = 5$ and $\angle A = 30°$" does not tell you a unique triangle, but "$AB = 8$, $BC = 5$ and $\angle B = 30°$" does.
::: solution
In the first case the $30°$ angle at $A$ is not between the given sides $AB$ and $BC$. Draw $AB$ and the other arm of the $30°$ angle at $A$; then $C$ must be on that arm at distance $5$ from $B$. The perpendicular from $B$ to that arm, together with $AB$, forms half of an equilateral triangle of side $8$, so the distance from $B$ to the arm is $4$. That is less than $5$, so the circle of radius $5$ about $B$ crosses the arm twice, giving two different triangles (see the figure in [[#sec-conditions]]).

In the second case the angle at $B$ is between $AB$ and $BC$, so the data is SAS and fixes the triangle.
:::
:::

::: exercise {#exr-midpoint-proof level=2}
The segments $AD$ and $BE$ cross at $C$, and $C$ is the midpoint of both. Prove that $AB = DE$ and that $AB \parallel DE$.
::: solution
Compare triangles $ACB$ and $DCE$. $AC = DC$ ($C$ is the midpoint of $AD$); $\angle ACB = \angle DCE$ (vertically opposite); $BC = EC$ ($C$ is the midpoint of $BE$). So $\triangle ACB \equiv \triangle DCE$ (SAS). Hence $AB = DE$ (corresponding sides) and $\angle CAB = \angle CDE$ (corresponding angles). These are alternate angles for the lines $AB$ and $DE$ with transversal $AD$, and they are equal, so $AB \parallel DE$.
:::
:::

::: exercise {#exr-isos-median level=3}
In triangle $ABC$, $AB = AC$, and $M$ is the midpoint of $BC$. Prove that $AM$ is perpendicular to $BC$ and bisects the angle $BAC$.
::: hint
Which three pairs of sides are equal in triangles $ABM$ and $ACM$?
:::
::: solution
Triangles $ABM$ and $ACM$ have $AB = AC$ (given), $BM = CM$ ($M$ is the midpoint) and $AM$ common. So $\triangle ABM \equiv \triangle ACM$ (SSS).

Hence $\angle BAM = \angle CAM$, so $AM$ bisects $\angle BAC$; and $\angle AMB = \angle AMC$. These two angles lie on the straight line $BC$, so they add up to $180°$ and each is $90°$. So $AM \perp BC$. In an isosceles triangle, the line from the apex to the midpoint of the base is a line of symmetry.
:::
:::

::: exercise {#exr-equilateral level=3}
Prove that each angle of an equilateral triangle is $60°$.
::: hint
Use [[#thm-isosceles]] twice.
:::
::: solution
Let $ABC$ have $AB = BC = CA$. Since $AB = AC$, the angles opposite them are equal: $\angle C = \angle B$. Since $BA = BC$, the angles opposite them are equal: $\angle C = \angle A$. So all three angles are equal, and since they add up to $180°$, each is $\frac{180°}{3} = 60°$.
:::
:::

::: exercise {#exr-square-diag level=3 check="150"}
$ABCD$ is a square, and $E$ is a point inside it such that triangle $ABE$ is equilateral. Find the angle $CED$ in degrees.
::: hint
Show that triangle $BCE$ is isosceles, and find its angles. Then use the symmetry of the figure.
:::
::: solution
$BE = AB = BC$ (equilateral triangle and square), so triangle $BCE$ is isosceles with $BE = BC$. The angle $EBC = 90° - 60° = 30°$, so its base angles are $\angle BEC = \angle BCE = \frac{180° - 30°}{2} = 75°$.

In the same way, triangle $ADE$ has $AE = AD$ and $\angle EAD = 30°$, so $\angle AED = 75°$.

The angles around $E$ add up to $360°$: $\angle AEB + \angle BEC + \angle CED + \angle DEA = 360°$, so $60° + 75° + \angle CED + 75° = 360°$ and $\angle CED = 150°$.
:::
:::

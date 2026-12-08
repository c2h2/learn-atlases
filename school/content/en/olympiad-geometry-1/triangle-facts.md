Can a triangle have sides of $3$ cm, $4$ cm and $8$ cm? Try to build it from three sticks: lay the $8$ cm stick down and swing the other two up from its ends. They cannot reach each other — together they are only $7$ cm long. A triangle needs each side to be shorter than the other two together.

That fact, the **triangle inequality**, sounds like common sense. But in competitions it is a sharp tool: it decides which triangles exist, it gives limits for lengths, and it solves shortest-path problems. In this chapter we prove it properly, together with the other basic facts about triangles it rests on: isosceles triangles, the exterior angle, and the rule that the longest side lies opposite the largest angle.

## Isosceles triangles

::: definition Isosceles triangle {#def-isosceles}
A triangle is **isosceles** if two of its sides are equal. If $AB = AC$, the point $A$ is the **apex**, the side $BC$ is the **base**, and the angles at $B$ and $C$ are the **base angles**. A triangle with all three sides equal is **equilateral**.
:::

::: theorem Isosceles triangles {#thm-isosceles}
In triangle $ABC$, $AB = AC$ if and only if $\angle ABC = \angle ACB$. Equal sides lie opposite equal angles, and equal angles lie opposite equal sides.
:::

::: proof
**If $AB = AC$, the base angles are equal.** Let $M$ be the midpoint of $BC$. Triangles $ABM$ and $ACM$ have $AB = AC$, $BM = CM$ and the common side $AM$, so they are congruent (SSS). Their angles at $B$ and $C$ correspond, so $\angle ABC = \angle ACB$.

**If the base angles are equal, $AB = AC$.** Let the bisector of angle $A$ meet $BC$ at $D$. Triangles $ABD$ and $ACD$ have $\angle BAD = \angle CAD$, $\angle ABD = \angle ACD$ and the common side $AD$, so they are congruent (AAS). Hence $AB = AC$.
:::

The first proof shows more: the congruent triangles also give $\angle AMB = \angle AMC$, and these two angles add up to $180^\circ$, so both are $90^\circ$. In an isosceles triangle, the line from the apex to the midpoint of the base is also the bisector of the apex angle and the perpendicular to the base — one line doing three jobs.

::: quiz
An isosceles triangle has an angle of $70^\circ$. What can the other two angles be? (Choose all that are possible.)
- [x] $70^\circ$ and $40^\circ$
- [x] $55^\circ$ and $55^\circ$
- [ ] $70^\circ$ and $70^\circ$
- [ ] $40^\circ$ and $40^\circ$
::: solution
If $70^\circ$ is a base angle, the other base angle is also $70^\circ$ and the apex is $180^\circ - 140^\circ = 40^\circ$. If $70^\circ$ is the apex, the base angles are $(180^\circ - 70^\circ)/2 = 55^\circ$ each. In a problem that says only "an isosceles triangle with an angle of $70^\circ$", both cases must be considered.
:::
:::

## The exterior angle

::: theorem Exterior angle theorem {#thm-exterior}
Extend the side $BC$ of triangle $ABC$ beyond $C$ to a point $D$. The **exterior angle** $\angle ACD$ equals the sum of the two interior angles at the other corners:

$$
\angle ACD = \angle BAC + \angle ABC.
$$ {#eq-exterior}

In particular, an exterior angle is larger than each of the two interior angles at the other corners.
:::

::: proof
$\angle ACD = 180^\circ - \angle ACB$ (angles on the straight line $BCD$), and $\angle BAC + \angle ABC = 180^\circ - \angle ACB$ (angle sum in triangle $ABC$). The two right-hand sides are equal. Since all angles of a triangle are positive, the sum $\angle BAC + \angle ABC$ is larger than each of its two parts.
:::

The exterior angle theorem saves a line in almost every angle chase: two angles of a triangle can be replaced at once by the outside angle at the third corner. We used it twice in the five-pointed star of [[olympiad-geometry-1/angle-chasing]]. Together with isosceles triangles it builds whole chains of angles.

::: example A chain of equal segments {#ex-chain}
The arms of an angle $\angle XOY = 20^\circ$ are two rays from $O$. Starting from $O$, we draw a zigzag of segments of length $1$: $OP_1 = 1$ with $P_1$ on $OX$, then $P_1P_2 = 1$ with $P_2$ on $OY$, then $P_2P_3 = 1$ with $P_3$ on $OX$, and so on, each new point further from $O$ than the one before it on the same arm. How many points $P_1, P_2, \dots$ can we draw?
::: solution
**Idea:** each new segment makes an isosceles triangle, and the exterior angle theorem shows that its base angles grow by $20^\circ$ each time.

- Triangle $OP_1P_2$ has $P_1O = P_1P_2$, so its base angles are $\angle P_1OP_2 = \angle P_1P_2O = 20^\circ$.
- The exterior angle of this triangle at $P_1$ (between $P_1P_2$ and the arm $OX$ beyond $P_1$) is $20^\circ + 20^\circ = 40^\circ$. Triangle $P_1P_2P_3$ has $P_2P_1 = P_2P_3$, so its base angles at $P_1$ and $P_3$ are $40^\circ$.
- The exterior angle of triangle $OP_2P_3$ at $P_2$ is $20^\circ + 40^\circ = 60^\circ$, which is the base angle of the next isosceles triangle $P_2P_3P_4$; the next base angle is $20^\circ + 60^\circ = 80^\circ$.

So the base angles are $20^\circ, 40^\circ, 60^\circ, 80^\circ$, and the next would be $100^\circ$. But a triangle cannot have two angles of $100^\circ$: the base angles of an isosceles triangle are always less than $90^\circ$. The four isosceles triangles give the points $P_2, P_3, P_4, P_5$, and the chain stops there. Together with $P_1$ we can draw $5$ points.
:::
:::

::: example When is the outer bisector parallel? {#ex-outer}
In triangle $ABC$, the side $CA$ is extended beyond $A$ to a point $E$, and the bisector of the exterior angle $\angle BAE$ is drawn. Prove that this bisector is parallel to $BC$ if and only if $AB = AC$.
::: solution
**Idea:** the exterior angle theorem gives the size of the exterior angle; then compare with $\angle C$ using corresponding angles.

By [[#thm-exterior]], $\angle BAE = \angle B + \angle C$, so the bisector $AF$ makes the angle $\angle FAE = \frac12(\angle B + \angle C)$ with the line $CA$.

The lines $AF$ and $CB$ are crossed by the line $CAE$. They are parallel exactly when the corresponding angles $\angle FAE$ and $\angle BCA$ are equal, that is, when $\frac12(\angle B + \angle C) = \angle C$, which means $\angle B = \angle C$. By [[#thm-isosceles]], this happens exactly when $AB = AC$.
:::
:::

## The longer side is opposite the larger angle

::: theorem Sides and angles {#thm-side-angle}
In triangle $ABC$, $AB > AC$ if and only if $\angle ACB > \angle ABC$. The longer of two sides lies opposite the larger angle.
:::

::: proof
Suppose $AB > AC$. Mark the point $D$ on the side $AB$ with $AD = AC$; it lies between $A$ and $B$ because $AC < AB$. Triangle $ADC$ is isosceles, so $\angle ADC = \angle ACD$. Now:

- $\angle ACB > \angle ACD$, because $D$ lies inside the angle $ACB$;
- $\angle ACD = \angle ADC$ (base angles);
- $\angle ADC > \angle ABC$, because $\angle ADC$ is an exterior angle of triangle $DBC$ ([[#thm-exterior]]).

So $\angle ACB > \angle ABC$. For the converse, suppose $\angle ACB > \angle ABC$. If $AB = AC$, the two angles would be equal ([[#thm-isosceles]]); if $AB < AC$, the angle at $B$ would be the larger one by what we have just proved. Both are impossible, so $AB > AC$.
:::

One consequence is used all the time: in a right-angled or obtuse triangle, the right or obtuse angle is the largest angle, so the side opposite it is the longest side. In particular, the perpendicular from a point to a line is shorter than any other segment from the point to the line.

::: widget polygon
points: 0,0; 7,0; 2,4
angles: true
lengths: true
caption: Drag the corners and compare: the longest side is always opposite the largest angle, and the shortest side opposite the smallest angle. Make two sides equal and check that the angles opposite them are equal too. Then try to make one side as long as the other two together — the triangle collapses to a flat line.
:::

## The triangle inequality

::: theorem Triangle inequality {#thm-triangle}
In every triangle, each side is shorter than the sum of the other two: $BC < AB + AC$.
:::

::: proof
Extend the side $BA$ beyond $A$ to a point $D$ with $AD = AC$. Then $BD = BA + AD = AB + AC$, and we must show $BC < BD$.

Triangle $ADC$ is isosceles, so $\angle ADC = \angle ACD$. The point $A$ lies inside the angle $BCD$, so $\angle BCD > \angle ACD = \angle ADC = \angle BDC$. In triangle $BCD$ the angle at $C$ is larger than the angle at $D$, so by [[#thm-side-angle]] the side opposite $C$ is longer than the side opposite $D$: $BD > BC$. That is, $AB + AC > BC$.
:::

For a triangle with sides $a, b, c$, the three inequalities $a < b + c$, $b < c + a$, $c < a + b$ together say that the third side lies strictly between the difference and the sum of the other two:

$$
|b - c| < a < b + c.
$$ {#eq-range}

Conversely, three positive lengths satisfying these inequalities always form a triangle (draw a side $a$ and two circles of radii $b$ and $c$ around its ends: they meet). To check three lengths, it is enough to check that the **longest** is less than the sum of the other two.

::: warning Equality is not allowed
Lengths $3, 4, 7$ do **not** form a triangle: $3 + 4 = 7$, so the "triangle" is squashed flat onto a line. The triangle inequality is strict, $<$ and not $\le$. When you count possible third sides, leave out both end values in [[#eq-range]].
:::

::: example How many third sides? {#ex-count}
Two sides of a triangle are $7$ and $10$. How many whole-number values can the third side have?
::: solution
**Idea:** apply [[#eq-range]].

The third side $c$ must satisfy $10 - 7 < c < 10 + 7$, that is, $3 < c < 17$. The whole numbers $4, 5, \dots, 16$ are allowed: there are $16 - 4 + 1 = 13$ of them.
:::
:::

::: example The diagonals of a quadrilateral {#ex-diagonals}
$ABCD$ is a convex quadrilateral with perimeter $p$. Prove that the sum of its diagonals is more than $\frac12 p$ and less than $p$.
::: solution
**Idea:** the triangle inequality in the right triangles. For the lower bound use the four small triangles around the crossing point of the diagonals; for the upper bound, the triangles cut off by one diagonal.

Let the diagonals cross at $O$. In the triangles $OAB$, $OBC$, $OCD$, $ODA$:

$$
OA + OB > AB, \quad OB + OC > BC, \quad OC + OD > CD, \quad OD + OA > DA.
$$

Adding, $2(OA + OB + OC + OD) > p$. Since $OA + OC = AC$ and $OB + OD = BD$, this says $2(AC + BD) > p$.

For the upper bound, $AC < AB + BC$ and $AC < AD + DC$ (triangles $ABC$ and $ADC$), so $2AC < p$; in the same way $2BD < p$. Adding, $AC + BD < p$.
:::
:::

::: quiz
Which three lengths form a triangle?
- [ ] $2, 3, 6$
- [ ] $4, 5, 9$
- [x] $5, 6, 10$
- [ ] $1, 10, 12$
::: solution
Compare the longest length with the sum of the other two: $6 > 5$, $9 = 9$, $10 < 11$, $12 > 11$. Only $5, 6, 10$ works; $4, 5, 9$ gives a flat "triangle".
:::
:::

## Shortest paths

The triangle inequality says that a straight segment is shorter than any path with a corner. Here is a famous use of it.

::: example The shortest way to the river {#ex-river}
A walker at $A = (0, 2)$ wants to reach $B = (6, 4)$, but must first touch the river, which runs along the $x$-axis, to fill a bottle. Which point $P$ of the river gives the shortest path $AP + PB$, and how long is it?
::: solution
**Idea:** reflect $A$ in the river. A path to the river is just as long as the same path to the reflected point, and the shortest path from a point to another point is a straight line.

Let $A' = (0, -2)$ be the reflection of $A$ in the $x$-axis. For every point $P$ on the $x$-axis, $AP = A'P$ (the $x$-axis is the perpendicular bisector of $AA'$). So

$$
AP + PB = A'P + PB \ge A'B,
$$

by the triangle inequality in triangle $A'PB$, with equality only when $P$ lies on the segment $A'B$. The line from $A' = (0, -2)$ to $B = (6, 4)$ has gradient $1$, so it is $y = x - 2$, and it meets the $x$-axis at $P = (2, 0)$. The shortest path has length

$$
A'B = \sqrt{6^2 + 6^2} = 6\sqrt2 \approx 8.49.
$$
:::
:::

::: widget plot
f: sqrt(x^2 + 4) + sqrt((x - 6)^2 + 16)
x: -2, 10
y: 0, 16
points: 2, 8.4853
labels: AP + PB
caption: The length of the path $A \to P \to B$ when $P = (x, 0)$. The lowest point is at $x = 2$, where the path is $6\sqrt2 \approx 8.49$ long — exactly where the line from the reflected point $A' = (0, -2)$ to $B$ crosses the river.
:::

::: application Mirrors and light
Light follows the same rule. A ray of light from $A$ reflected by a flat mirror to $B$ hits the mirror at exactly the point $P$ found above, and at that point the two segments make equal angles with the mirror. This is why the angle of incidence equals the angle of reflection: the reflected path is the shortest path from $A$ to the mirror and on to $B$.
:::

::: history
Euclid's *Elements* (around 300 BC) proves the facts of this chapter in Book I: the base angles of an isosceles triangle are equal (Proposition 5) and its converse (Proposition 6), the exterior angle is larger than either remote interior angle (Proposition 16), the larger side lies opposite the larger angle (Propositions 18 and 19), and the triangle inequality (Proposition 20). Proposition 5 was nicknamed the *pons asinorum*, the "bridge of donkeys", perhaps because its figure looks like a bridge and many beginners got stuck there. The commentator Proclus, writing in the fifth century AD, reports that some philosophers mocked Proposition 20 as obvious even to a donkey, which walks straight to its food. Heron of Alexandria, in the first century AD, used the reflection argument of [[#ex-river]] to explain how light is reflected.
:::

## Where this leads

The triangle inequality returns for numbers in [[olympiad-algebra-1/absolute-value]], as $|a + b| \le |a| + |b|$. Isosceles triangles and the exterior angle are used in every chapter of this course, especially with circles, where every radius makes isosceles triangles ([[olympiad-geometry-1/circle-problems]]). Reflection to shorten a path is a first example of using a transformation in a proof; rotations come in [[olympiad-geometry-1/congruence-tricks]], and much more in [[olympiad-geometry-2/transformations-in-proofs]].

::: summary
- $AB = AC$ if and only if the base angles at $B$ and $C$ are equal ([[#thm-isosceles]]); the line from the apex to the midpoint of the base is also the angle bisector and the perpendicular.
- An exterior angle equals the sum of the two remote interior angles ([[#thm-exterior]]).
- The longer side lies opposite the larger angle ([[#thm-side-angle]]).
- Triangle inequality: each side is less than the sum of the other two; the third side lies strictly between the difference and the sum of the other two ([[#thm-triangle]], [[#eq-range]]).
- Shortest path via a line: reflect one point in the line and draw a straight segment ([[#ex-river]]).
:::

## Exercises

::: exercise Whole-number third sides {level=1 check="9"}
Two sides of a triangle are $5$ and $9$. How many whole-number values can the third side have?
::: solution
The third side $c$ satisfies $9 - 5 < c < 9 + 5$, that is, $4 < c < 14$. The values $5, 6, \dots, 13$ are allowed: $9$ values.
:::
:::

::: exercise An obtuse isosceles triangle {level=1 check="40"}
An isosceles triangle has an angle of $100^\circ$. Find one of its other angles, in degrees.
::: solution
A $100^\circ$ angle cannot be a base angle, because two such angles would add up to more than $180^\circ$. So it is the apex, and each base angle is $(180^\circ - 100^\circ)/2 = 40^\circ$.
:::
:::

::: exercise Sides 4 and 9 {level=2 check="22"}
An isosceles triangle has two sides of lengths $4$ and $9$ (and its third side equals one of them). Find its perimeter.
::: solution
**Idea:** try both possibilities and test them with the triangle inequality.

If the sides are $4, 4, 9$: $4 + 4 = 8 < 9$, so there is no such triangle. If the sides are $9, 9, 4$: $9 < 9 + 4$, fine. The perimeter is $9 + 9 + 4 = 22$.
:::
:::

::: exercise Triangles with perimeter 12 {level=2 check="3"}
How many different triangles (not counting rearrangements of the same three sides) have whole-number sides and perimeter $12$?
::: hint
Write the sides as $a \le b \le c$. How large can $c$ be?
:::
::: solution
**Idea:** list by the longest side, using the triangle inequality only for it.

Let $a \le b \le c$ with $a + b + c = 12$. We need $c < a + b = 12 - c$, so $c < 6$; also $c \ge 4$, since $c$ is the largest of three numbers adding up to $12$.

- $c = 5$: $a + b = 7$ with $a \le b \le 5$: $(2, 5)$ and $(3, 4)$.
- $c = 4$: $a + b = 8$ with $a \le b \le 4$: $(4, 4)$.

The triangles are $(2, 5, 5)$, $(3, 4, 5)$ and $(4, 4, 4)$: there are $3$.
:::
:::

::: exercise Two isosceles triangles {level=2 check="75"}
In triangle $ABC$, the point $D$ on side $BC$ is such that $AB = AD = DC$, and $\angle ACB = 35^\circ$. Find $\angle BAC$ in degrees.
::: solution
**Idea:** two isosceles triangles joined by an exterior angle.

- $\angle DAC = 35^\circ$ (base angles, $DA = DC$).
- $\angle ADB = 35^\circ + 35^\circ = 70^\circ$ (exterior angle of triangle $ADC$).
- $\angle ABD = 70^\circ$ (base angles, $AB = AD$), so $\angle BAD = 180^\circ - 140^\circ = 40^\circ$.

So $\angle BAC = 40^\circ + 35^\circ = 75^\circ$. Check: $75^\circ + 70^\circ + 35^\circ = 180^\circ$.
:::
:::

::: exercise A narrow angle {level=3 check="13"}
Repeat [[#ex-chain]] with $\angle XOY = 7^\circ$. How many points $P_1, P_2, \dots$ can be drawn?
::: hint
Show that the base angles of the isosceles triangles are $7^\circ, 14^\circ, 21^\circ, \dots$, and remember that a base angle must be less than $90^\circ$.
:::
::: solution
**Idea:** as in [[#ex-chain]], the exterior angle theorem makes the base angles grow by $7^\circ$ each time.

The triangle that creates $P_{k+1}$ is the isosceles triangle $P_{k-1}P_kP_{k+1}$ (with $P_0 = O$), and its base angles are $7k$ degrees. Such a triangle exists only if $7k < 90$, that is, $k \le 12$ (since $7 \cdot 12 = 84$ and $7 \cdot 13 = 91$). So the points $P_2, \dots, P_{13}$ can be drawn, and together with $P_1$ that makes $13$ points.
:::
:::

::: exercise The median is short {level=3}
In triangle $ABC$, $M$ is the midpoint of $BC$. Prove that $AM < \frac12(AB + AC)$.
::: hint
Extend $AM$ beyond $M$ to a point $D$ with $MD = AM$. Which triangle is congruent to $AMB$?
:::
::: solution
**Idea:** "double the median" to make a triangle whose sides are $AC$, $AB$ and $2AM$.

Extend $AM$ beyond $M$ to $D$ with $MD = MA$. Triangles $AMB$ and $DMC$ have $MA = MD$, $MB = MC$ and the vertically opposite angles at $M$ equal, so they are congruent (SAS), and $DC = AB$.

In triangle $ACD$ the triangle inequality gives $AD < AC + CD$, that is, $2AM < AC + AB$. Dividing by $2$, $AM < \frac12(AB + AC)$. (This trick is studied in [[olympiad-geometry-1/congruence-tricks]].)
:::
:::

::: exercise A point inside {level=3}
$P$ is a point inside triangle $ABC$. Prove that $PB + PC < AB + AC$.
::: hint
Extend $BP$ until it meets $AC$ at $Q$, and use the triangle inequality twice.
:::
::: solution
**Idea:** replace the bent path $B \to P \to C$ by longer and longer paths until it becomes $B \to A \to C$.

Extend $BP$ beyond $P$ to meet the side $AC$ at $Q$. In triangle $PQC$, $PC < PQ + QC$, so

$$
PB + PC < PB + PQ + QC = BQ + QC.
$$

In triangle $ABQ$, $BQ < BA + AQ$, so $BQ + QC < AB + AQ + QC = AB + AC$. Together, $PB + PC < AB + AC$.
:::
:::

::: exercise The river again {level=3 check="10"}
Points $A = (1, 3)$ and $B = (7, 5)$ lie on the same side of a straight river along the $x$-axis. Find the length of the shortest path from $A$ to a point $P$ of the river and then on to $B$.
::: solution
**Idea:** reflect $A$ in the river, as in [[#ex-river]].

The reflection of $A$ is $A' = (1, -3)$, and $AP + PB = A'P + PB \ge A'B$, with equality when $P$ is on the segment $A'B$. So the shortest length is

$$
A'B = \sqrt{(7 - 1)^2 + (5 - (-3))^2} = \sqrt{36 + 64} = 10.
$$

(The best point is where the line $A'B$, which is $y = \frac43 x - \frac{13}{3}$, meets the $x$-axis: $P = (\frac{13}{4}, 0)$.)
:::
:::

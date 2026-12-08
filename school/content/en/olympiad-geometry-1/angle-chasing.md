Draw a five-pointed star in one stroke, without lifting your pencil: five straight lines, each crossing two others. Make it as lopsided as you like. Now measure the five angles at its tips and add them up. Whoever tries this gets about $180^\circ$ — every time, for every star. Why should five angles in such a wobbly figure always add up to the angles of a triangle?

The answer does not come from measuring more carefully. It comes from **angle chasing**: starting with the angles you know and finding the others one at a time, each with a reason. It is the most common first step in competition geometry, and in this chapter we learn to do it well: which facts to use, how to name an unknown angle, and how to write it all down so that a reader can check every step.

## The toolkit and the rules of the game

::: definition Angle chasing {#def-chasing}
**Angle chasing** is finding unknown angles in a figure step by step. Every step uses one known fact, and the fact is written next to the step as its **reason**: "angles on a straight line", "alternate angles, $AB \parallel CD$", "base angles, $AB = AC$", and so on.
:::

Here is the toolkit. All of it comes from earlier geometry ([[geometric-reasoning/parallel-lines]] and [[geometric-reasoning/angles-in-polygons]]); in this course we use it fast and in combination.

::: theorem The basic angle facts {#thm-basic}
1. Angles on a straight line add up to $180^\circ$; angles around a point add up to $360^\circ$.
2. Vertically opposite angles are equal.
3. When a line crosses two parallel lines, alternate angles are equal, corresponding angles are equal, and co-interior angles add up to $180^\circ$. Conversely, if alternate (or corresponding) angles are equal, the lines are parallel.
4. The angles of a triangle add up to $180^\circ$.
5. The base angles of an isosceles triangle are equal: if $AB = AC$, then $\angle ABC = \angle ACB$.
:::

::: proof
Facts 1–3 are the basic properties of lines and parallels from [[geometric-reasoning/parallel-lines]]; fact 5 is proved in [[olympiad-geometry-1/triangle-facts]]. Fact 4 follows from fact 3. Take a triangle $ABC$ and draw the line through $A$ parallel to $BC$. On this line mark points $P$ and $Q$ on either side of $A$, with $P$ on the side of $B$. Then $\angle PAB = \angle ABC$ and $\angle QAC = \angle ACB$ (alternate angles, $PQ \parallel BC$). The three angles $\angle PAB$, $\angle BAC$, $\angle CAQ$ together make the straight angle $PAQ$, so

$$
\angle ABC + \angle BAC + \angle ACB = 180^\circ.
$$
:::

::: example Warm-up: parallel lines {#ex-warmup}
Lines $AB$ and $CD$ are parallel, with $A$ and $C$ on the left. A third line crosses $AB$ at $P$ and $CD$ at $Q$, and $\angle BPQ = 62^\circ$. The bisector of $\angle PQD$ meets $AB$ at $R$. Find $\angle PRQ$.
::: solution
**Idea:** move angles across the parallel lines, one fact at a time.

- $\angle PQD = 180^\circ - 62^\circ = 118^\circ$ (co-interior angles, $AB \parallel CD$).
- $\angle RQD = \frac12 \cdot 118^\circ = 59^\circ$ ($QR$ bisects $\angle PQD$).
- $\angle PRQ = \angle RQD = 59^\circ$ (alternate angles, $AB \parallel CD$).

So $\angle PRQ = 59^\circ$.

Check: the bisector goes up and to the right from $Q$, so $R$ lies on the ray $PB$ and the angle of triangle $PQR$ at $P$ is $\angle RPQ = \angle BPQ = 62^\circ$. The angle at $Q$ is $\angle PQR = 59^\circ$ (the other half of $\angle PQD$). And $62^\circ + 59^\circ + 59^\circ = 180^\circ$. As a bonus, the triangle has two equal angles, so it is isosceles with $PR = PQ$.
:::
:::

That check shows two habits worth keeping: draw a figure large and accurate enough to see which angle is which — here, whether $R$ lies left or right of $P$ — and finish with a check, such as the angle sum of a triangle.

## Name the unknown

When no angle can be found directly, give one unknown angle a name, say $x$, and chase the others **in terms of $x$**. Sooner or later two different routes reach the same angle, or the angles of one triangle must add up to $180^\circ$ — and that gives an equation for $x$.

::: example An angle with a name {#ex-name}
In triangle $ABC$, $AB = AC$. The point $D$ on side $AC$ is such that $BD = BC$, and $\angle ABD = 24^\circ$. Find $\angle BAC$.
::: solution
**Idea:** call $\angle ACB = x$ and express everything else through $x$.

- $\angle ABC = x$ (base angles, $AB = AC$).
- $\angle BDC = x$ (base angles in triangle $BDC$, $BD = BC$).
- $\angle DBC = 180^\circ - 2x$ (angle sum in triangle $BDC$).
- $\angle ABD = \angle ABC - \angle DBC = x - (180^\circ - 2x) = 3x - 180^\circ$.

So $3x - 180^\circ = 24^\circ$, which gives $x = 68^\circ$, and then $\angle BAC = 180^\circ - 2 \cdot 68^\circ = 44^\circ$ (angle sum in triangle $ABC$).

Check: $\angle DBC = 180^\circ - 136^\circ = 44^\circ$ and $\angle ABD + \angle DBC = 24^\circ + 44^\circ = 68^\circ = \angle ABC$.
:::
:::

::: example The angle between two bisectors {#ex-bisectors}
In triangle $ABC$ the bisectors of the angles at $B$ and $C$ meet at $I$. Prove that $\angle BIC = 90^\circ + \frac12\angle A$.
::: solution
**Idea:** we do not know $\angle B$ and $\angle C$, but we only need their sum, and the triangle gives it.

Write $A, B, C$ for the angles of the triangle. In triangle $IBC$, $\angle IBC = \frac12 B$ and $\angle ICB = \frac12 C$ (the bisectors halve the angles). By the angle sum in triangle $IBC$,

$$
\angle BIC = 180^\circ - \tfrac12(B + C) = 180^\circ - \tfrac12(180^\circ - A) = 90^\circ + \tfrac12 A.
$$

For example, if $\angle A = 50^\circ$ then $\angle BIC = 115^\circ$, whatever the other two angles are. (The point $I$ is the centre of the circle inside the triangle; we meet it in [[olympiad-geometry-1/circle-problems]].)
:::
:::

::: warning Don't trust the look of the figure
"It looks like a right angle" or "these two lines look parallel" is not a reason. A figure drawn by hand is never exact, and problems are often designed so that a misleading figure is easy to draw. Use only the facts you are given and the ones you have proved. If you need two lines to be parallel, show that alternate angles are equal; if you need an angle to be $90^\circ$, calculate it.
:::

::: quiz
Two parallel lines are crossed by a third line. One of the eight angles formed is $65^\circ$. Which of these is also one of the eight angles?
- [ ] $25^\circ$
- [x] $115^\circ$
- [ ] $130^\circ$
- [ ] $295^\circ$
::: solution
At each crossing, the four angles are $65^\circ$, $115^\circ$, $65^\circ$, $115^\circ$ (angles on a line and vertically opposite angles), and the parallel lines make both crossings the same. So only $65^\circ$ and $115^\circ$ appear.
:::
:::

## Polygons

::: theorem Angles of a polygon {#thm-polygon}
The interior angles of a convex polygon with $n$ sides add up to $(n - 2) \cdot 180^\circ$. Its exterior angles — one at each corner — add up to $360^\circ$.
:::

::: proof
From one corner, draw the diagonals to all the corners that are not its neighbours. They cut the polygon into $n - 2$ triangles, and the angles of these triangles together make up exactly the interior angles of the polygon. So the interior angles add up to $(n - 2) \cdot 180^\circ$.

At each corner, the interior angle and the exterior angle lie on a straight line, so they add up to $180^\circ$. Over all $n$ corners that is $n \cdot 180^\circ$, so the exterior angles add up to $n \cdot 180^\circ - (n - 2) \cdot 180^\circ = 360^\circ$.
:::

::: intuition Walking round a polygon
Walk around the edge of a polygon, turning at every corner. At each corner you turn through the exterior angle, and when you are back at the start you face the same way as at the beginning: you have made exactly one full turn. So the exterior angles add up to $360^\circ$, for every convex polygon.
:::

::: widget polygon
points: 0,0; 6,0; 8,4; 3,7; -1,4
angles: true
caption: Drag the corners of the pentagon and watch the five interior angles. However you change the shape (keep it convex), the sum stays $540^\circ = 3 \cdot 180^\circ$. Draw the two diagonals from one corner in your head: they cut the pentagon into three triangles.
:::

::: example Regular polygons {#ex-regular}
Each interior angle of a regular polygon is $156^\circ$. How many sides does it have?
::: solution
**Idea:** work with the exterior angles; their sum is always $360^\circ$, whatever $n$ is.

Each exterior angle is $180^\circ - 156^\circ = 24^\circ$. All $n$ of them are equal and add up to $360^\circ$, so $n = 360 / 24 = 15$. The polygon has $15$ sides.

Check with the interior sum: $(15 - 2) \cdot 180^\circ = 2340^\circ$, and $2340^\circ / 15 = 156^\circ$.
:::
:::

::: quiz
Each exterior angle of a regular polygon is $20^\circ$. How many sides does it have?
- [ ] $9$
- [ ] $16$
- [x] $18$
- [ ] $20$
::: solution
The exterior angles add up to $360^\circ$, so there are $360 / 20 = 18$ of them, one per corner: $18$ sides.
:::
:::

::: widget polygon
sides: 15
angles: true
caption: A regular polygon with $15$ sides: each interior angle is $156^\circ$, as in [[#ex-regular]]. Change the number of sides and check the rule: each exterior angle is $360^\circ$ divided by the number of sides, and the interior angle is $180^\circ$ minus that.
:::

## Bent lines between parallels

A very common figure in competitions: two parallel lines, and a path that goes from one to the other with a bend in between. One extra line — through the bend, parallel to the other two — opens it up.

::: theorem The bent-line rule {#thm-bent}
Lines $AB$ and $CD$ are parallel. A point $E$ lies between them, on the same side of the line $BD$ as $A$ and $C$. Then

$$
\angle BED = \angle ABE + \angle CDE.
$$ {#eq-bent}
:::

::: proof
Through $E$ draw the line parallel to $AB$ (and therefore to $CD$), and mark a point $F$ on it on the side of $B$ and $D$. Then

- $\angle BEF = \angle ABE$ (alternate angles, $EF \parallel AB$; $A$ and $F$ lie on opposite sides of $BE$),
- $\angle FED = \angle CDE$ (alternate angles, $EF \parallel CD$).

The ray $EF$ lies inside the angle $BED$, so $\angle BED = \angle BEF + \angle FED = \angle ABE + \angle CDE$.
:::

The picture to remember: the angle at the bend, which "points" one way, equals the sum of the two angles at the parallel lines, which "point" the other way. With more bends the same idea gives: the angles pointing left add up to the same total as the angles pointing right. You do not need to learn that as a formula — draw a parallel line through each bend and chase.

::: example A bend with numbers {#ex-bend}
Lines $AB$ and $CD$ are parallel, $E$ lies between them as in [[#thm-bent]], $\angle ABE = 38^\circ$ and $\angle BED = 85^\circ$. The bisectors of the angles $ABE$ and $CDE$ meet at a point $F$ between the parallel lines. Find $\angle CDE$ and $\angle BFD$.
::: solution
**Idea:** use [[#thm-bent]] twice — once for the bend at $E$, and once more for the bend at $F$.

By [[#eq-bent]], $85^\circ = 38^\circ + \angle CDE$, so $\angle CDE = 47^\circ$.

The bisectors give $\angle ABF = 19^\circ$ and $\angle CDF = 23.5^\circ$. The path $B \to F \to D$ is another bent line between the same parallels, and $F$ lies on the same side of $BD$ as $A$ and $C$ (both bisectors run from the line $BD$ towards that side). So, by [[#thm-bent]] again,

$$
\angle BFD = \angle ABF + \angle CDF = 19^\circ + 23.5^\circ = 42.5^\circ.
$$

Notice that $42.5^\circ$ is exactly half of $85^\circ$. That is no accident: $\angle BFD = \frac12\angle ABE + \frac12\angle CDE = \frac12\angle BED$, whatever the angles are.
:::
:::

## A real problem: the star

Now we can answer the question from the start of the chapter.

::: example The five-pointed star {#ex-star}
Five points $A, B, C, D, E$ are joined by the segments $AC$, $CE$, $EB$, $BD$ and $DA$ so that they form a five-pointed star with tips $A, B, C, D, E$. Prove that the five angles at the tips add up to $180^\circ$.
::: solution
**Idea:** collect the five tip angles into one triangle. Two of them sit in a triangle with tip $A$; the other four can be moved there in pairs, because the angle sum of a triangle lets us replace two angles by one outside angle.

Write $\hat A, \hat B, \dots$ for the tip angles. The segment $BE$ crosses $AC$ at a point $P$ and $AD$ at a point $Q$, with $P$ nearer to $B$ and $Q$ nearer to $E$.

- In triangle $PCE$, the angles at $C$ and $E$ are the tips $\hat C$ and $\hat E$, so the angle at $P$ is $\angle CPE = 180^\circ - \hat C - \hat E$. Since $A, P, C$ lie on a line, $\angle APE = 180^\circ - \angle CPE = \hat C + \hat E$. And since $Q$ lies on $PE$, this is the angle $\angle APQ$.
- In the same way, triangle $QBD$ has the tip angles $\hat B$ and $\hat D$, and $\angle AQP = \hat B + \hat D$.
- In triangle $APQ$: $\hat A + \angle APQ + \angle AQP = 180^\circ$.

Putting these together, $\hat A + \hat B + \hat C + \hat D + \hat E = 180^\circ$. The proof never used any lengths, so it works for every star, however lopsided. In a regular star each tip is $36^\circ$, and $5 \cdot 36^\circ = 180^\circ$.
:::
:::

The step "two angles of a triangle add up to the outside angle at the third corner" was used twice. It is called the **exterior angle theorem**, and it is the first fact of the next chapter, [[olympiad-geometry-1/triangle-facts]].

::: remark Writing it down
A good angle-chasing solution is a list of short lines, each of the form "angle = value (reason)", in an order in which every value has already been found. It should be possible to check each line by looking only at the figure and the lines above it. If you named an unknown, say so ("let $\angle ACB = x$"), and finish with a check.
:::

::: history
Euclid's *Elements*, written in Greek around 300 BC, proves the facts in our toolkit in its first book: Proposition 29 is about the angles made by a line crossing two parallel lines, and Proposition 32 shows that the angles of a triangle add up to two right angles, using a line parallel to one side, much like the proof in [[#thm-basic]]. The proof of Proposition 29 needs Euclid's famous fifth axiom, the parallel postulate, and for two thousand years mathematicians tried to prove that axiom from the others. In the nineteenth century they found out why they had failed: there are consistent geometries in which it is false, and in them the angles of a triangle do **not** add up to $180^\circ$.
:::

## Where this leads

Angle chasing is used in almost every later chapter: with isosceles triangles and the exterior angle in [[olympiad-geometry-1/triangle-facts]], to find equal angles for congruent and similar triangles in [[olympiad-geometry-1/congruence-tricks]] and [[olympiad-geometry-1/similar-triangles]], and above all with circles, where many equal angles appear at once ([[olympiad-geometry-1/circle-problems]], and later [[olympiad-geometry-2/cyclic-quadrilaterals]]).

::: summary
- Angle chasing finds angles one at a time, each with a written reason ([[#def-chasing]]).
- The toolkit: angles on a line and around a point, vertically opposite angles, parallel lines, the angle sum of a triangle, base angles of an isosceles triangle ([[#thm-basic]]).
- If no angle can be found directly, name one $x$, chase the others in terms of $x$, and look for an equation.
- A convex $n$-gon has interior angle sum $(n - 2) \cdot 180^\circ$ and exterior angle sum $360^\circ$ ([[#thm-polygon]]).
- A bend between parallel lines: draw a parallel line through the bend ([[#thm-bent]]).
- Never read an angle off the figure; check your answer at the end.
:::

## Exercises

::: exercise Ratio of angles {level=1 check="80"}
The angles of a triangle are in the ratio $2 : 3 : 4$. Find the largest angle in degrees.
::: solution
The angles are $2k$, $3k$, $4k$ with $9k = 180^\circ$, so $k = 20^\circ$ and the angles are $40^\circ$, $60^\circ$, $80^\circ$. The largest is $80^\circ$.
:::
:::

::: exercise A regular polygon {level=1 check="9"}
Each interior angle of a regular polygon is $140^\circ$. How many sides does it have?
::: solution
Each exterior angle is $180^\circ - 140^\circ = 40^\circ$, and the exterior angles add up to $360^\circ$, so there are $360 / 40 = 9$ sides.
:::
:::

::: exercise The bend backwards {level=2 check="65"}
Lines $AB$ and $CD$ are parallel, and $E$ lies between them on the same side of the line $BD$ as $A$ and $C$. If $\angle BED = 110^\circ$ and $\angle ABE = 45^\circ$, find $\angle CDE$.
::: solution
**Idea:** the bent-line rule [[#thm-bent]] holds whichever angle is unknown.

$110^\circ = 45^\circ + \angle CDE$, so $\angle CDE = 65^\circ$.
:::
:::

::: exercise Back from the bisectors {level=2 check="76"}
The bisectors of the angles at $B$ and $C$ of triangle $ABC$ meet at $I$, and $\angle BIC = 128^\circ$. Find $\angle BAC$.
::: solution
**Idea:** use the formula of [[#ex-bisectors]] backwards.

$\angle BIC = 90^\circ + \frac12\angle A$, so $\frac12 \angle A = 38^\circ$ and $\angle A = 76^\circ$.
:::
:::

::: exercise Four times as big {level=2 check="10"}
Each interior angle of a regular polygon is four times each exterior angle. How many sides does the polygon have?
::: solution
**Idea:** interior and exterior angle at a corner add up to $180^\circ$.

If the exterior angle is $e$, then $4e + e = 180^\circ$, so $e = 36^\circ$, and the number of sides is $360 / 36 = 10$.
:::
:::

::: exercise Three equal segments {level=3 check="36"}
In triangle $ABC$, $AB = AC$. The point $D$ on side $AC$ is such that $AD = DB = BC$. Find $\angle BAC$ in degrees.
::: hint
Call $\angle BAC = x$ and find $\angle ABD$, $\angle BDC$, $\angle C$ and $\angle ABC$ in terms of $x$.
:::
::: solution
**Idea:** name the unknown and follow the isosceles triangles one by one.

Let $\angle BAC = x$.

- $\angle ABD = x$ (base angles, $DA = DB$).
- $\angle ADB = 180^\circ - 2x$ (angle sum in triangle $ABD$), so $\angle BDC = 2x$ (angles on the line $ADC$).
- $\angle BCD = \angle BDC = 2x$ (base angles, $BD = BC$).
- $\angle ABC = \angle ACB = 2x$ (base angles, $AB = AC$).

The angle sum in triangle $ABC$ gives $x + 2x + 2x = 180^\circ$, so $x = 36^\circ$. The triangle has angles $36^\circ$, $72^\circ$, $72^\circ$ — it appears again in [[olympiad-geometry-1/similar-triangles]], where it leads to the golden ratio.
:::
:::

::: exercise How many acute angles? {level=3 check="3"}
What is the largest number of acute interior angles that a convex polygon can have? Prove your answer.
::: hint
An acute interior angle means a large exterior angle.
:::
::: solution
**Idea:** count with the exterior angles, whose sum we know exactly.

If the interior angle at a corner is acute (less than $90^\circ$), the exterior angle there is more than $90^\circ$. All exterior angles are positive and add up to $360^\circ$ ([[#thm-polygon]]). If four interior angles were acute, those four exterior angles alone would add up to more than $4 \cdot 90^\circ = 360^\circ$ — impossible. So there are at most $3$ acute angles.

Three is possible: an equilateral triangle has three angles of $60^\circ$. (Three is possible for more sides too: for instance a quadrilateral with angles $80^\circ, 80^\circ, 80^\circ, 120^\circ$.) The answer is $3$.
:::
:::

::: exercise Altitude and bisector {level=3}
In an acute triangle $ABC$ with $\angle B > \angle C$, the altitude from $A$ meets $BC$ at $H$, and the bisector of angle $A$ meets $BC$ at $L$. Prove that $\angle HAL = \frac12(\angle B - \angle C)$.
::: hint
Find $\angle BAH$ and $\angle BAL$ in terms of the angles $B$ and $C$.
:::
::: solution
**Idea:** both lines start at $A$, so compare the angles they make with the same side $AB$.

Write $A, B, C$ for the angles of the triangle.

- In the right-angled triangle $ABH$, $\angle BAH = 90^\circ - B$.
- $\angle BAL = \frac12 A = \frac12(180^\circ - B - C) = 90^\circ - \frac12(B + C)$.

Since $B > C$, we have $B > \frac12(B + C)$, so $\angle BAH < \angle BAL$: the altitude lies between $AB$ and the bisector. Therefore

$$
\angle HAL = \angle BAL - \angle BAH = 90^\circ - \tfrac12(B + C) - 90^\circ + B = \tfrac12(B - C).
$$

In particular $H$ and $L$ coincide exactly when $B = C$, that is, when the triangle is isosceles with $AB = AC$.
:::
:::

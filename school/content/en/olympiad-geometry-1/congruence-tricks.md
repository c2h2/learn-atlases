Here is a puzzle that looks hopeless. A point $P$ inside an equilateral triangle $ABC$ is $3$ cm from $A$, $4$ cm from $B$ and $5$ cm from $C$. How big is the angle $\angle APB$? The three lengths are far apart in the figure, and no triangle in it has all of them as sides. But turn part of the figure through $60^\circ$ about $B$, and the lengths $3$, $4$ and $5$ come together in one right-angled triangle. The answer, $150^\circ$, then takes three lines.

Congruent triangles are the workhorse of geometric proof: two triangles that are copies of each other have all their sides and angles equal, so one equality we can prove gives several we need. In competitions the congruent triangles are rarely in the figure from the start. This chapter is about the two ways to create them: drawing an **auxiliary line**, and **rotating** a piece of the figure.

## Congruent triangles

::: definition Congruent triangles {#def-congruent}
Two triangles are **congruent** if one can be moved onto the other — by sliding, turning and possibly flipping it — so that they match exactly. We write $\triangle ABC \cong \triangle DEF$ when $A, B, C$ match $D, E, F$ in this order; then $AB = DE$, $BC = EF$, $CA = FD$, and $\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$.
:::

The order of the letters matters: it tells the reader which corner goes where. We do not have to check all six equalities; three suitable ones are enough.

::: theorem The congruence tests {#thm-tests}
Two triangles are congruent if they have:

- **SSS**: three pairs of equal sides;
- **SAS**: two pairs of equal sides and equal angles **between** them;
- **ASA** or **AAS**: two pairs of equal angles and one pair of equal corresponding sides;
- **RHS**: a right angle, equal hypotenuses and one other pair of equal sides.
:::

::: proof
Each test describes data from which the triangle can be drawn in only one way (apart from its position and a reflection). For SAS: draw the first side, the angle at one end, and mark off the second side along the arm of the angle — the third corner is fixed. For ASA: the side and the two angles at its ends fix two rays, and their crossing point is the third corner; for AAS, the third angle is $180^\circ$ minus the other two, so we are back to ASA. For SSS: the third corner lies on two circles around the ends of the first side, and the two crossing points are mirror images. For RHS: by Pythagoras' theorem the third side is fixed too, so it is SSS. Two triangles drawn from the same data are therefore copies of each other. (In Euclid's *Elements*, SAS is shown by placing one triangle on the other, and the other tests are proved from it.)
:::

::: warning SSA is not a test
Two sides and an angle that is **not** between them do not fix a triangle. Take $AB = 10$, $\angle B = 30^\circ$ and $AC = 6$: the circle of radius $6$ around $A$ crosses the other arm of the angle at $B$ in two points, giving two different triangles with the same three measurements. (RHS is the exception: when the given angle is a right angle, there is only one triangle.) Also, AAA is not a test: equal angles give the same shape but not the same size — the triangles are similar ([[olympiad-geometry-1/similar-triangles]]).
:::

::: example Warm-up: the kite {#ex-kite}
In the quadrilateral $ABCD$, $AB = AD$ and $CB = CD$. Prove that the diagonal $AC$ bisects the angles at $A$ and $C$, and that it is perpendicular to the diagonal $BD$.
::: solution
**Idea:** one congruence gives the equal angles; a second congruence, using them, gives the right angle.

Triangles $ABC$ and $ADC$ have $AB = AD$, $CB = CD$ and the common side $AC$, so $\triangle ABC \cong \triangle ADC$ (SSS). Hence $\angle BAC = \angle DAC$ and $\angle BCA = \angle DCA$: $AC$ bisects both angles.

Let $AC$ meet $BD$ at $M$. Triangles $ABM$ and $ADM$ have $AB = AD$, $\angle BAM = \angle DAM$ and the common side $AM$, so they are congruent (SAS). Hence $\angle AMB = \angle AMD$; these two angles add up to $180^\circ$, so each is $90^\circ$. Also $BM = DM$: the diagonal $AC$ is the perpendicular bisector of $BD$.
:::
:::

::: widget polygon
points: 0,0; 3,-2; 8,0; 3,2
symmetry: true
angles: true
lengths: true
caption: A kite: two pairs of equal neighbouring sides. Its line of symmetry is the diagonal through the corners where equal sides meet — the congruence $\triangle ABC \cong \triangle ADC$ of [[#ex-kite]] is this reflection. Drag a corner and see when the symmetry is kept.
:::

## Auxiliary lines

When the triangles you need are not in the figure, draw a line that creates them. There is no list of all useful lines, but a few come up again and again: join two points, drop a perpendicular, draw a parallel, or extend a median to twice its length.

::: theorem The midpoint of the hypotenuse {#thm-hypotenuse}
In a right-angled triangle, the midpoint of the hypotenuse is the same distance from all three corners. In other words, the median to the hypotenuse is half the hypotenuse.
:::

::: proof
Let the triangle be $ABC$ with $\angle C = 90^\circ$, and let $M$ be the midpoint of $AB$. **Double the median**: extend $CM$ beyond $M$ to a point $D$ with $MD = MC$.

Triangles $AMC$ and $BMD$ have $MA = MB$, $MC = MD$ and equal vertically opposite angles at $M$, so they are congruent (SAS). Hence $BD = AC$, and $\angle MBD = \angle MAC$. These are alternate angles for the lines $AC$ and $BD$ crossed by $AB$, so $BD \parallel AC$. Then $\angle DBC = 180^\circ - \angle ACB = 90^\circ$ (co-interior angles).

Now triangles $ACB$ and $DBC$ have $AC = DB$, the right angles $\angle ACB = \angle DBC$, and the common side $CB$, so they are congruent (SAS). Hence $CD = AB$, and $CM = \frac12 CD = \frac12 AB = MA = MB$.
:::

The trick in this proof — **doubling the median** — is worth remembering by name. Whenever a problem contains the midpoint of a side, try extending the segment through it to twice its length: the two halves of the figure become congruent, and a parallelogram appears ($ACBD$ above is in fact a rectangle). We used the same trick in [[olympiad-geometry-1/triangle-facts]] to show that a median is shorter than half the sum of the two sides beside it.

::: example The 30° triangle {#ex-thirty}
In triangle $ABC$, $\angle C = 90^\circ$ and $\angle A = 30^\circ$. Prove that $BC = \frac12 AB$.
::: solution
**Idea:** the midpoint of the hypotenuse makes an isosceles triangle with a $60^\circ$ angle — so it is equilateral.

Let $M$ be the midpoint of $AB$. By [[#thm-hypotenuse]], $MB = MC$. So triangle $MBC$ is isosceles with $\angle MBC = \angle ABC = 180^\circ - 90^\circ - 30^\circ = 60^\circ$; its base angles are $60^\circ$, so all its angles are $60^\circ$ and it is equilateral. Hence $BC = MB = \frac12 AB$.
:::
:::

::: application Finding the centre
[[#thm-hypotenuse]] says that the three corners of a right-angled triangle lie on a circle whose centre is the midpoint of the hypotenuse. A carpenter uses this to find the centre of a round table top: put the corner of a set square (or of a sheet of paper) on the edge, mark where its two sides cross the edge, and join the two marks — that segment is a diameter. Do it twice, and the two diameters cross at the centre.
:::

::: quiz
In triangle $ABC$, $\angle C = 90^\circ$, $AB = 12$, and $M$ is the midpoint of $AB$. What is $CM$?
- [ ] $12$
- [x] $6$
- [ ] $4$
- [ ] it depends on the other sides
::: solution
By [[#thm-hypotenuse]], the median to the hypotenuse is half the hypotenuse: $CM = 6$, whatever the shape of the triangle.
:::
:::

## Rotating a triangle

When a figure contains two equal segments that meet at a point $O$ — two sides of a square or of an equilateral triangle, for instance — a **rotation** about $O$ takes one onto the other. Rotating a whole triangle along with it carries lengths and angles from one part of the figure to another.

::: theorem What a rotation keeps {#thm-rotation}
Let a rotation about $O$ through an angle $\theta$ take $P$ to $P'$ and $Q$ to $Q'$. Then $\triangle OPQ \cong \triangle OP'Q'$; in particular $P'Q' = PQ$. Also $OP = OP'$ and $\angle POP' = \theta$, so triangle $OPP'$ is isosceles with apex angle $\theta$: for $\theta = 60^\circ$ it is equilateral, and for $\theta = 90^\circ$ it is right-angled and isosceles.
:::

::: proof
A rotation about $O$ keeps the distance of every point from $O$ and turns every ray from $O$ through the same angle $\theta$. So $OP' = OP$ and $OQ' = OQ$, and $\angle P'OQ' = \angle POQ$ (both rays are turned through the same angle, so the angle between them does not change). By SAS, $\triangle OPQ \cong \triangle OP'Q'$, so $P'Q' = PQ$. Finally $OP = OP'$ with $\angle POP' = \theta$ gives the isosceles triangle $OPP'$; its base angles are $\frac12(180^\circ - \theta)$, which is $60^\circ$ for $\theta = 60^\circ$ and $45^\circ$ for $\theta = 90^\circ$.
:::

::: widget transform2d
matrix: 0,-1; 1,0
vector: 2,1
caption: The matrix $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ turns the plane through $90^\circ$ about the origin. The unit square is turned, not stretched (its area stays $1$), and the vector keeps its length while turning through a right angle. Drag the vector: the arrow and its image are always perpendicular and equally long — the tool behind [[#ex-squares]].
:::

::: example Squares on two sides {#ex-squares}
On the sides $AB$ and $AC$ of a triangle $ABC$, squares $ABDE$ and $ACFG$ are drawn outwards. Prove that $EC = BG$ and that $EC \perp BG$.
::: solution
**Idea:** a quarter turn about $A$ takes $E$ to $B$ and $C$ to $G$, so it takes the segment $EC$ to $BG$.

Triangles $EAC$ and $BAG$ have $AE = AB$ and $AC = AG$ (sides of the squares), and

$$
\angle EAC = 90^\circ + \angle BAC = \angle BAG.
$$

So $\triangle EAC \cong \triangle BAG$ (SAS), and $EC = BG$.

The congruence also gives $\angle AEC = \angle ABG$. Let $EC$ cross $AB$ at $X$ and $BG$ at $Y$. Triangles $AEX$ and $YBX$ have $\angle AEX = \angle YBX$ and the vertically opposite angles at $X$, so their third angles are equal too: $\angle XYB = \angle XAE = 90^\circ$. Hence $EC \perp BG$.
:::
:::

::: example A 45° angle in a square {#ex-fortyfive}
$ABCD$ is a square. Points $E$ on $BC$ and $F$ on $CD$ are such that $\angle EAF = 45^\circ$. Prove that $EF = BE + DF$.
::: solution
**Idea:** the lengths $BE$ and $DF$ are on different sides. Rotate triangle $ADF$ about $A$ through $90^\circ$, so that $AD$ lands on $AB$; then $DF$ lands next to $BE$ on one line.

The rotation about $A$ that takes $D$ to $B$ takes $F$ to a point $F'$, with $AF' = AF$, $BF' = DF$ and $\angle ABF' = \angle ADF = 90^\circ$. Since $\angle ABC = 90^\circ$ as well, $F'$ lies on the line $CB$, on the other side of $B$ from $C$. So $EF' = EB + BF' = BE + DF$.

Now compare triangles $F'AE$ and $FAE$:

- $AF' = AF$;
- $AE$ is common;
- $\angle F'AE = \angle F'AB + \angle BAE = \angle FAD + \angle BAE = 90^\circ - 45^\circ = 45^\circ = \angle FAE$.

So $\triangle F'AE \cong \triangle FAE$ (SAS), and $EF = EF' = BE + DF$.

A nice consequence: the triangle $CEF$ has perimeter $CE + EF + FC = CE + BE + DF + FC = CB + DC$, twice the side of the square, wherever $E$ and $F$ are (as long as the angle at $A$ is $45^\circ$).
:::
:::

::: example The point at distances 3, 4, 5 {#ex-345}
$P$ is a point inside an equilateral triangle $ABC$ with $PA = 3$, $PB = 4$ and $PC = 5$. Find $\angle APB$.
::: solution
**Idea:** rotate triangle $BPA$ about $B$ through $60^\circ$ so that $A$ goes to $C$. Then the three lengths meet in one triangle.

The rotation about $B$ through $60^\circ$ that takes $A$ to $C$ takes $P$ to a point $P'$. By [[#thm-rotation]]:

- $BP' = BP = 4$ and $\angle PBP' = 60^\circ$, so triangle $BPP'$ is equilateral: $PP' = 4$ and $\angle BP'P = 60^\circ$;
- $CP' = AP = 3$, and $\angle BP'C = \angle BPA$ (the triangles $BPA$ and $BP'C$ are congruent).

Triangle $PP'C$ has sides $PP' = 4$, $P'C = 3$, $PC = 5$, and $3^2 + 4^2 = 5^2$, so by the converse of Pythagoras' theorem it has a right angle at $P'$. Therefore

$$
\angle APB = \angle BP'C = \angle BP'P + \angle PP'C = 60^\circ + 90^\circ = 150^\circ.
$$
:::
:::

::: remark Which rotation?
Look for two equal segments with a common end: the sides $BA$ and $BC$ of the equilateral triangle in [[#ex-345]], the sides $AD$ and $AB$ of the square in [[#ex-fortyfive]]. Rotate about the common end, through the angle between them ($60^\circ$ or $90^\circ$), and take along the triangle that contains the lengths you want to bring together.
:::

::: history
Euclid's *Elements* proves the congruence tests in Book I: SAS is Proposition 4, proved by placing one triangle on top of the other; SSS is Proposition 8; and ASA and AAS together are Proposition 26. Many later mathematicians were uneasy about "moving" a triangle in a proof, and in 1899 David Hilbert, in his *Foundations of Geometry*, simply took a form of SAS as an axiom. Proofs by rotating a triangle, like those in this chapter, are a modern way of using the same idea: a rotation is a "movement" that keeps all lengths and angles.
:::

## Where this leads

Congruence proves the basic facts of every later chapter: Pythagoras' theorem ([[olympiad-geometry-1/pythagoras-problems]]), the equal tangents from a point to a circle ([[olympiad-geometry-1/circle-problems]]), and, with enlargements instead of rotations, similar triangles ([[olympiad-geometry-1/similar-triangles]]). Rotations, reflections and enlargements as tools for proofs are developed in [[olympiad-geometry-2/transformations-in-proofs]], and writing a full proof with congruent triangles is the topic of [[similarity-circles-vectors/geometric-proof]].

::: summary
- Congruent triangles have all sides and angles equal; list the corners in matching order ([[#def-congruent]]).
- Tests: SSS, SAS (the angle between the sides), ASA/AAS, RHS. Not SSA, not AAA ([[#thm-tests]]).
- Auxiliary lines create the triangles you need; **doubling a median** makes two congruent triangles and a parallelogram.
- The midpoint of the hypotenuse is equally far from all three corners ([[#thm-hypotenuse]]).
- A rotation keeps lengths and angles; rotating through $60^\circ$ or $90^\circ$ makes an equilateral or right isosceles triangle $OPP'$ ([[#thm-rotation]]).
- With two equal segments from one point, rotate about that point to bring distant lengths together ([[#ex-fortyfive]], [[#ex-345]]).
:::

## Exercises

::: exercise The kite's angles {level=1 check="90"}
In the kite $ABCD$, $AB = AD$ and $CB = CD$, $\angle BAD = 70^\circ$ and $\angle ABC = 100^\circ$. Find $\angle BCD$ in degrees.
::: solution
By [[#ex-kite]], $\triangle ABC \cong \triangle ADC$, so $\angle ADC = \angle ABC = 100^\circ$. The angles of a quadrilateral add up to $360^\circ$, so $\angle BCD = 360^\circ - 70^\circ - 100^\circ - 100^\circ = 90^\circ$.
:::
:::

::: exercise A median in a right angle {level=1 check="5"}
A right-angled triangle has hypotenuse $10$. How long is the median from the right angle?
::: solution
By [[#thm-hypotenuse]], it is half the hypotenuse: $5$.
:::
:::

::: exercise The 30° triangle with numbers {level=2 check="7"}
In triangle $ABC$, $\angle C = 90^\circ$, $\angle A = 30^\circ$ and $AB = 14$. Find $BC$, and explain why your answer is right.
::: solution
**Idea:** [[#ex-thirty]]. The midpoint $M$ of $AB$ has $MB = MC$ ([[#thm-hypotenuse]]), and $\angle B = 60^\circ$, so triangle $MBC$ is equilateral and $BC = MB = 7$.
:::
:::

::: exercise Equilateral triangles on two sides {level=2}
On the sides $AB$ and $AC$ of a triangle $ABC$, equilateral triangles $ABD$ and $ACE$ are drawn outwards. Prove that $BE = CD$.
::: hint
Which rotation about $A$ takes $D$ to $B$?
:::
::: solution
**Idea:** a $60^\circ$ rotation about $A$ takes $D$ to $B$ and $C$ to $E$, so it takes $DC$ to $BE$. In terms of triangles:

Triangles $DAC$ and $BAE$ have $AD = AB$, $AC = AE$ and $\angle DAC = 60^\circ + \angle BAC = \angle BAE$. So they are congruent (SAS), and $CD = BE$.
:::
:::

::: exercise How long can the median be? {level=2 check="4"}
In triangle $ABC$, $AB = 5$, $AC = 7$, and $AM$ is the median to $BC$. How many whole-number values can the length $AM$ have?
::: hint
Double the median and use the triangle inequality in the new triangle.
:::
::: solution
**Idea:** doubling the median makes a triangle with sides $5$, $7$ and $2AM$.

Extend $AM$ beyond $M$ to $D$ with $MD = AM$. As in [[#thm-hypotenuse]], $\triangle AMC \cong \triangle DMB$, so $BD = AC = 7$. Triangle $ABD$ has sides $AB = 5$, $BD = 7$ and $AD = 2AM$, so by the triangle inequality $7 - 5 < 2AM < 7 + 5$, that is, $1 < AM < 6$. The whole-number values are $2, 3, 4, 5$: there are $4$ of them. (Each of them really occurs: a triangle $ABD$ with sides $5, 7, 2AM$ exists, and from it we can rebuild $ABC$.)
:::
:::

::: exercise A triangle inside a triangle {level=2}
$ABC$ is equilateral. Points $D, E, F$ on the sides $AB, BC, CA$ are chosen with $AD = BE = CF$. Prove that triangle $DEF$ is equilateral.
::: solution
**Idea:** the three corner triangles $ADF$, $BED$, $CFE$ are copies of each other.

Let the side of $ABC$ be $s$ and $AD = BE = CF = t$. Then $AF = s - t$, $BD = s - t$, $CE = s - t$. Triangles $ADF$, $BED$ and $CFE$ each have sides $t$ and $s - t$ with an angle of $60^\circ$ between them, so they are congruent (SAS). Hence their third sides are equal: $DF = ED = FE$, and $DEF$ is equilateral.
:::
:::

::: exercise A point in a square {level=3 check="135"}
$P$ is a point inside the square $ABCD$ with $PA = 1$, $PB = 2$ and $PC = 3$. Find $\angle APB$ in degrees.
::: hint
Copy [[#ex-345]], but rotate triangle $BPA$ about $B$ through $90^\circ$ so that $A$ goes to $C$.
:::
::: solution
**Idea:** a quarter turn about $B$ brings the three lengths into one triangle, as in [[#ex-345]].

The rotation about $B$ through $90^\circ$ that takes $A$ to $C$ takes $P$ to $P'$. Then $BP' = BP = 2$ and $\angle PBP' = 90^\circ$, so $BPP'$ is a right isosceles triangle: $PP'^2 = 2^2 + 2^2 = 8$ and $\angle BP'P = 45^\circ$. Also $CP' = AP = 1$ and $\angle BP'C = \angle BPA$.

In triangle $PP'C$: $PP'^2 + P'C^2 = 8 + 1 = 9 = PC^2$, so the angle at $P'$ is a right angle. Therefore $\angle APB = \angle BP'C = 45^\circ + 90^\circ = 135^\circ$.
:::
:::

::: exercise The side of the square {level=3 check="6"}
In the square $ABCD$, points $E$ on $BC$ and $F$ on $CD$ satisfy $\angle EAF = 45^\circ$, $BE = 3$ and $DF = 2$. Find the side of the square.
::: hint
First find $EF$ using [[#ex-fortyfive]]. Then use Pythagoras' theorem in triangle $CEF$.
:::
::: solution
**Idea:** the rotation argument gives $EF$; the right angle at $C$ gives an equation.

By [[#ex-fortyfive]], $EF = BE + DF = 5$. Let the side be $s$. Then $CE = s - 3$ and $CF = s - 2$, and the angle at $C$ is a right angle, so

$$
(s - 3)^2 + (s - 2)^2 = 25 \quad\Longrightarrow\quad 2s^2 - 10s + 13 = 25 \quad\Longrightarrow\quad s^2 - 5s - 6 = 0 \quad\Longrightarrow\quad (s - 6)(s + 1) = 0.
$$

So $s = 6$. Check: $CE = 3$, $CF = 4$, $EF = 5$.
:::
:::

::: exercise The converse {level=3}
In triangle $ABC$, the median $AM$ is half as long as the side $BC$. Prove that $\angle BAC = 90^\circ$.
::: hint
Find two isosceles triangles.
:::
::: solution
**Idea:** $MA = MB = MC$ gives two isosceles triangles, and an angle chase finishes it — the converse of [[#thm-hypotenuse]].

Since $MB = MC = \frac12 BC = MA$, triangles $MAB$ and $MAC$ are isosceles. Let $\angle B = x$ and $\angle C = y$. Then $\angle MAB = x$ and $\angle MAC = y$ (base angles), so $\angle BAC = x + y$. The angle sum in triangle $ABC$ gives $x + y + (x + y) = 180^\circ$, so $\angle BAC = x + y = 90^\circ$.
:::
:::

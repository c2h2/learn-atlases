On a sunny afternoon a $1.5$ m stick casts a shadow $2$ m long, and at the same moment a tree casts a shadow $12$ m long. How tall is the tree? The sun's rays are parallel, so the stick with its shadow and the tree with its shadow make two triangles of the same shape — one is an enlargement of the other. The tree's shadow is $6$ times longer, so the tree is $6$ times taller: $9$ m.

Triangles of the same shape but different sizes are called **similar**, and they are the main source of **ratios** in geometry. In this chapter we use them in three ways that competitions love: parallel lines cutting off proportional pieces, the midpoint theorem, and the angle bisector theorem. And because we already know how to compare areas ([[olympiad-geometry-1/area-methods]]), we can prove the key facts with areas.

## Similar triangles

::: definition Similar triangles {#def-similar}
Triangles $ABC$ and $DEF$ are **similar**, written $\triangle ABC \sim \triangle DEF$, if their angles are equal in pairs, $\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$, and their sides are in the same ratio:

$$
\frac{DE}{AB} = \frac{EF}{BC} = \frac{FD}{CA} = k.
$$

The number $k$ is the **scale factor**. As with congruence, the order of the letters says which corners match.
:::

::: theorem Similarity tests {#thm-tests}
Two triangles are similar if:

- **AA**: two angles of one are equal to two angles of the other; or
- **SAS**: two pairs of sides are in the same ratio and the angles between them are equal; or
- **SSS**: all three pairs of sides are in the same ratio.
:::

::: proof
Suppose the second triangle $DEF$ satisfies one of the tests with ratio $k$ (for AA, let $k = DE / AB$). Enlarge triangle $ABC$ by the scale factor $k$. An enlargement multiplies all lengths by $k$ and keeps all angles, so the enlarged triangle $A'B'C'$ is similar to $ABC$, with $A'B' = DE$. Now compare $A'B'C'$ with $DEF$: in the AA case they have a pair of equal sides and the equal angles at its ends (ASA); in the SAS case two equal sides and the angle between (SAS); in the SSS case three equal sides (SSS). So $A'B'C' \cong DEF$, and $DEF$, being a copy of an enlargement of $ABC$, is similar to $ABC$.
:::

The AA test is the one used most: two equal angles are enough (the third angle then matches automatically). So **angle chasing finds similar triangles**, and similar triangles give equations between lengths.

::: example The altitude in a right-angled triangle {#ex-altitude}
In triangle $ABC$, $\angle C = 90^\circ$, and $CH$ is the altitude to the hypotenuse. Prove that $CH^2 = AH \cdot HB$. If $AH = 4$ and $HB = 9$, find $CH$.
::: solution
**Idea:** the altitude cuts the triangle into two triangles similar to it — and to each other.

Let $\angle A = \alpha$. In the right-angled triangle $AHC$, $\angle ACH = 90^\circ - \alpha$. Then $\angle HCB = 90^\circ - \angle ACH = \alpha$. So triangles $AHC$ and $CHB$ have a right angle at $H$ and the equal angles $\angle HAC = \angle HCB = \alpha$: by AA, $\triangle AHC \sim \triangle CHB$. Matching sides,

$$
\frac{CH}{AH} = \frac{HB}{CH} \quad\Longrightarrow\quad CH^2 = AH \cdot HB.
$$

With $AH = 4$ and $HB = 9$: $CH^2 = 36$, so $CH = 6$.
:::
:::

::: widget polygon
points: 0,0; 6,0; 2,3
angles: true
lengths: true
caption: Note the angles and side lengths of this triangle. Now drag the corners to $(0, 0)$, $(12, 0)$ and $(4, 6)$: every length doubles and every angle stays the same — a similar triangle with scale factor $2$. Try $(3, 0)$ and $(1, 1.5)$ for the scale factor $\frac12$.
:::

## Parallel lines cut proportional pieces

::: theorem Intercept theorem {#thm-intercept}
In triangle $ABC$, let $D$ lie on $AB$ and $E$ on $AC$. Then $DE \parallel BC$ if and only if

$$
\frac{AD}{DB} = \frac{AE}{EC}.
$$ {#eq-intercept}

When this holds, $\triangle ADE \sim \triangle ABC$, so also $\dfrac{AD}{AB} = \dfrac{AE}{AC} = \dfrac{DE}{BC}$.
:::

::: proof
**Using areas.** Look at the triangles $DBE$ and $DCE$. They have the same base $DE$, and $DE \parallel BC$ means that $B$ and $C$ are equally far from the line $DE$, so $[DBE] = [DCE]$ ([[olympiad-geometry-1/area-methods#thm-ratio]]). Triangles $ADE$ and $DBE$ have their bases $AD$, $DB$ on one line and the same corner $E$; triangles $ADE$ and $DCE$ have their bases $AE$, $EC$ on one line and the same corner $D$. So

$$
\frac{AD}{DB} = \frac{[ADE]}{[DBE]} = \frac{[ADE]}{[DCE]} = \frac{AE}{EC}.
$$

Conversely, if [[#eq-intercept]] holds, the same equalities read backwards give $[DBE] = [DCE]$, so $DE \parallel BC$.

When $DE \parallel BC$, the corresponding angles give $\angle ADE = \angle ABC$ and $\angle AED = \angle ACB$, so $\triangle ADE \sim \triangle ABC$ (AA), which gives the second set of ratios.
:::

::: corollary Midpoint theorem {#thm-midpoint}
The segment joining the midpoints of two sides of a triangle is parallel to the third side and half as long.
:::

::: proof
If $M$ and $N$ are the midpoints of $AB$ and $AC$, then $AM / MB = 1 = AN / NC$, so $MN \parallel BC$ by [[#thm-intercept]], and $MN / BC = AM / AB = \frac12$.
:::

::: warning Which ratio?
[[#eq-intercept]] compares the pieces of the two sides: $AD : DB = AE : EC$. But the parallel segment $DE$ compares with $BC$ in the ratio $AD : AB$ — the **whole** side, not the piece $DB$. If $AD = 2$ and $DB = 3$, then $DE = \frac25 BC$, not $\frac23 BC$. Write the two similar triangles $ADE$ and $ABC$ down with matching letters before using a ratio.
:::

::: example The trapezium again {#ex-trapezium}
In the trapezium $ABCD$, $AB \parallel CD$, $AB = 15$ and $CD = 10$. The diagonals meet at $O$, and the line through $O$ parallel to the bases meets $AD$ at $E$ and $BC$ at $F$. Find $EF$.
::: solution
**Idea:** $O$ divides each diagonal in the ratio of the bases; then use the intercept theorem in two triangles.

Triangles $AOB$ and $COD$ are similar (AA: alternate angles, $AB \parallel CD$), with ratio $AB : CD = 15 : 10 = 3 : 2$. So $AO : OC = 3 : 2$, that is, $AO = \frac35 AC$, and likewise $BO = \frac35 BD$.

- In triangle $ACD$, $EO \parallel DC$, so $\dfrac{EO}{DC} = \dfrac{AO}{AC} = \dfrac35$, and $EO = 6$.
- In triangle $BCD$, $OF \parallel DC$, so $\dfrac{OF}{DC} = \dfrac{BO}{BD} = \dfrac35$, and $OF = 6$.

So $EF = 12$, and $O$ is its midpoint. In general, with bases $a$ and $b$ the same steps give $EF = \dfrac{2ab}{a + b}$: here $\dfrac{2 \cdot 15 \cdot 10}{25} = 12$.
:::
:::

::: quiz
In triangle $ABC$, $M$ and $N$ are the midpoints of $AB$ and $AC$, and $BC = 14$. The perimeter of triangle $ABC$ is $40$. What is the perimeter of triangle $AMN$?
- [ ] $7$
- [x] $20$
- [ ] $27$
- [ ] $10$
::: solution
By [[#thm-midpoint]], triangle $AMN$ is similar to $ABC$ with scale factor $\frac12$, so all its sides — and its perimeter — are halved: $20$.
:::
:::

## The angle bisector theorem

::: theorem Angle bisector theorem {#thm-bisector}
In triangle $ABC$, let the bisector of angle $A$ meet $BC$ at $D$. Then

$$
\frac{BD}{DC} = \frac{AB}{AC}.
$$ {#eq-bisector}
:::

::: proof
**Using areas again.** First, $D$ is the same distance $h$ from the lines $AB$ and $AC$: if $P$ and $Q$ are the feet of the perpendiculars from $D$ to $AB$ and $AC$, the right-angled triangles $APD$ and $AQD$ have equal angles at $A$ and the common hypotenuse $AD$, so they are congruent (AAS) and $DP = DQ = h$.

Now compute $[ABD] / [ACD]$ in two ways. With bases $BD$ and $DC$ on one line and the common corner $A$, the ratio is $BD / DC$. With bases $AB$ and $AC$ and the equal heights $h$, it is $\frac12 AB \cdot h \,/\, \frac12 AC \cdot h = AB / AC$. So $BD / DC = AB / AC$.
:::

In words: the bisector cuts the opposite side in the ratio of the two sides next to the angle. The longer side gets the longer piece.

::: example Splitting a side {#ex-bisector}
Triangle $ABC$ has $AB = 6$, $AC = 8$ and $BC = 7$. The bisector of angle $A$ meets $BC$ at $D$. Find $BD$ and $DC$.
::: solution
**Idea:** [[#eq-bisector]] gives the ratio; the side $BC$ gives the total.

$BD : DC = 6 : 8 = 3 : 4$, and $BD + DC = 7$, so $BD = 3$ and $DC = 4$.
:::
:::

## Areas of similar figures

::: theorem Areas of similar triangles {#thm-areas}
If two triangles are similar with scale factor $k$, the ratio of their areas is $k^2$.
:::

::: proof
The enlargement by $k$ multiplies every length by $k$, in particular a base and the height belonging to it. So the area $\frac12 \times \text{base} \times \text{height}$ is multiplied by $k \cdot k = k^2$.
:::

::: widget transform2d
matrix: 2,0; 0,2
caption: An enlargement with scale factor $2$ from the origin. Every length doubles, and the unit square becomes a square of area $4 = 2^2$ (the determinant). Change the matrix to $3, 0; 0, 3$: the area is multiplied by $9$. Areas always scale by the square of the length scale factor.
:::

::: example A square in a triangle {#ex-square}
A triangle has base $12$ and height $6$. A square stands on the base, with its two top corners on the other two sides of the triangle. Find the side of the square.
::: solution
**Idea:** the top side of the square cuts off a small triangle at the top that is similar to the whole triangle; compare their bases and heights.

Let the side of the square be $s$. Its top side is parallel to the base, so it cuts off a triangle similar to the whole one ([[#thm-intercept]]), with base $s$ and height $6 - s$. In similar triangles, bases and heights are in the same ratio:

$$
\frac{s}{12} = \frac{6 - s}{6} \quad\Longrightarrow\quad 6s = 72 - 12s \quad\Longrightarrow\quad s = 4.
$$

In general, a triangle with base $b$ and height $h$ holds a square of side $\dfrac{bh}{b + h}$.
:::
:::

::: quiz
Two similar triangles have corresponding sides $4$ and $6$. The smaller has area $20$. What is the area of the larger?
- [ ] $30$
- [x] $45$
- [ ] $36$
- [ ] $40$
::: solution
The scale factor is $\frac64 = \frac32$, so the areas are in the ratio $\left(\frac32\right)^2 = \frac94$. The larger has area $20 \cdot \frac94 = 45$.
:::
:::

::: application Measuring what you cannot reach
Surveyors and map-makers have used similar triangles for thousands of years to find heights and distances they could not measure directly — the height of a building from its shadow, the width of a river from one bank. A pinhole camera works the same way: the image is a small similar copy of the object, upside down, and the ratio of the sizes is the ratio of the distances from the pinhole.
:::

::: history
According to later Greek writers, Thales of Miletus (sixth century BC) measured the height of an Egyptian pyramid by comparing its shadow with the shadow of a stick — the method at the start of this chapter. Book VI of Euclid's *Elements* (around 300 BC) is about similar figures: its Proposition 2 is the intercept theorem, and Proposition 3 is the angle bisector theorem. Euclid proves Proposition 2 with areas of triangles, as we did. The fact that the midpoints of the sides of any quadrilateral form a parallelogram (see the exercises below) is named after the French mathematician Pierre Varignon, who lived around 1700.
:::

## Where this leads

Similar triangles are the foundation of trigonometry ([[trigonometry/right-angled-triangles]]): the ratios of the sides of a right-angled triangle depend only on its angles, because all right-angled triangles with the same angles are similar. In circles, similar triangles give the intersecting chords theorem ([[olympiad-geometry-1/circle-problems]]) and the power of a point ([[olympiad-geometry-2/power-of-a-point]]). The angle bisector theorem returns in [[olympiad-geometry-2/ceva-and-menelaus]], and enlargements as tools for proofs in [[olympiad-geometry-2/transformations-in-proofs]].

::: summary
- Similar triangles have equal angles and proportional sides ([[#def-similar]]); tests AA, SAS, SSS ([[#thm-tests]]). Angle chasing finds them.
- A line parallel to a side cuts the other two sides in the same ratio, and cuts off a similar triangle ([[#thm-intercept]]).
- The segment joining two midpoints is parallel to the third side and half as long ([[#thm-midpoint]]).
- The bisector of angle $A$ cuts $BC$ in the ratio $AB : AC$ ([[#thm-bisector]]).
- Areas of similar figures scale by $k^2$ ([[#thm-areas]]).
- Useful results: $CH^2 = AH \cdot HB$ in a right-angled triangle; the segment through the diagonals of a trapezium is $\frac{2ab}{a + b}$; a square in a triangle has side $\frac{bh}{b + h}$.
:::

## Exercises

::: exercise Shadows {level=1 check="9"}
A post $1.5$ m tall casts a shadow $2$ m long. At the same time a tree casts a shadow $12$ m long. How tall is the tree, in metres?
::: solution
The triangles are similar with scale factor $\frac{12}{2} = 6$, so the tree is $6 \cdot 1.5 = 9$ m tall.
:::
:::

::: exercise A parallel line {level=1 check="15/2"}
In triangle $ABC$, $D$ is on $AB$ and $E$ on $AC$ with $DE \parallel BC$. If $AD = 4$, $DB = 6$ and $AE = 5$, find $EC$.
::: solution
By [[#eq-intercept]], $\dfrac{4}{6} = \dfrac{5}{EC}$, so $EC = \dfrac{30}{4} = 7.5$.
:::
:::

::: exercise The bisector {level=2 check="5"}
Triangle $ABC$ has $AB = 10$, $AC = 6$ and $BC = 8$. The bisector of angle $A$ meets $BC$ at $D$. Find $BD$.
::: solution
By [[#thm-bisector]], $BD : DC = 10 : 6 = 5 : 3$, and $BD + DC = 8$, so $BD = 5$ (and $DC = 3$).
:::
:::

::: exercise Through the crossing {level=2 check="8"}
A trapezium has parallel sides $6$ and $12$. The line through the crossing point of its diagonals, parallel to the bases, meets the other two sides at $E$ and $F$. Find $EF$.
::: solution
**Idea:** follow [[#ex-trapezium]]. The diagonals are divided in the ratio $12 : 6 = 2 : 1$, so each half of $EF$ is $\frac{1}{3} \cdot 12 = 4$ (or $\frac23 \cdot 6 = 4$), and $EF = 8 = \frac{2 \cdot 6 \cdot 12}{18}$.
:::
:::

::: exercise Another square {level=2 check="6"}
A triangle has base $10$ and height $15$. A square stands on the base with its top corners on the other two sides. Find the side of the square.
::: solution
As in [[#ex-square]], $\dfrac{s}{10} = \dfrac{15 - s}{15}$, so $15s = 150 - 10s$ and $s = 6$. (Check with the formula: $\frac{10 \cdot 15}{25} = 6$.)
:::
:::

::: exercise From the hypotenuse {level=2 check="6"}
The altitude from the right angle of a right-angled triangle divides the hypotenuse into pieces of lengths $3$ and $12$. Find the altitude.
::: solution
By [[#ex-altitude]], $h^2 = 3 \cdot 12 = 36$, so $h = 6$.
:::
:::

::: exercise The golden triangle {level=3 check="(sqrt(5)-1)/2"}
Triangle $ABC$ has $AB = AC = 1$ and $\angle A = 36^\circ$. Find $BC$.
::: hint
Draw the bisector of angle $B$. You met this triangle in an exercise of [[olympiad-geometry-1/angle-chasing]].
:::
::: solution
**Idea:** the bisector of $\angle B$ cuts off a smaller triangle with the same angles; similarity gives a quadratic equation.

The base angles are $72^\circ$. Let the bisector of $\angle B$ meet $AC$ at $D$, and let $BC = x$.

- $\angle DBC = 36^\circ$ and $\angle C = 72^\circ$, so $\angle BDC = 72^\circ$: triangle $BDC$ is isosceles with $BD = BC = x$.
- $\angle DBA = 36^\circ = \angle A$, so triangle $ABD$ is isosceles with $AD = BD = x$. Hence $DC = 1 - x$.
- Triangles $BDC$ and $ABC$ have the angles $36^\circ, 72^\circ, 72^\circ$, so they are similar: $\dfrac{DC}{BC} = \dfrac{BC}{AC}$, that is, $\dfrac{1 - x}{x} = \dfrac{x}{1}$.

So $x^2 + x - 1 = 0$, and the positive root is $x = \dfrac{\sqrt5 - 1}{2} \approx 0.618$ — the golden ratio appears.
:::
:::

::: exercise Midpoints of a quadrilateral {level=3}
$ABCD$ is any quadrilateral, and $K, L, M, N$ are the midpoints of $AB, BC, CD, DA$. Prove that $KLMN$ is a parallelogram.
::: hint
Draw the diagonal $AC$ and use the midpoint theorem twice.
:::
::: solution
**Idea:** the midpoint theorem relates both $KL$ and $NM$ to the same diagonal.

In triangle $ABC$, $K$ and $L$ are midpoints of $AB$ and $BC$, so $KL \parallel AC$ and $KL = \frac12 AC$ ([[#thm-midpoint]]). In triangle $ADC$, $N$ and $M$ are the midpoints of $AD$ and $DC$, so $NM \parallel AC$ and $NM = \frac12 AC$. Hence $KL$ and $NM$ are parallel and equal, and a quadrilateral with one pair of opposite sides parallel and equal is a parallelogram.
:::
:::

::: exercise Two poles {level=3 check="2"}
Two vertical poles, $6$ m and $3$ m tall, stand on level ground. A wire runs from the top of each pole to the foot of the other. How high above the ground do the wires cross?
::: hint
Call the crossing height $h$ and the distance between the poles $d$. Use two pairs of similar triangles; $d$ cancels.
:::
::: solution
**Idea:** the crossing point splits the ground distance into two parts; each part is given by a pair of similar triangles, and adding them eliminates $d$.

Let the poles stand at $P$ and $Q$, a distance $d$ apart, with the wires crossing at height $h$ above a point $X$ of the ground, $PX = u$ and $XQ = v$, $u + v = d$. The wire from the top of the $6$ m pole at $P$ to $Q$ gives similar triangles: $\dfrac{h}{6} = \dfrac{v}{d}$. The wire from the top of the $3$ m pole at $Q$ to $P$ gives $\dfrac{h}{3} = \dfrac{u}{d}$. Adding,

$$
\frac{h}{6} + \frac{h}{3} = \frac{u + v}{d} = 1 \quad\Longrightarrow\quad \frac{h}{2} = 1 \quad\Longrightarrow\quad h = 2.
$$

The wires cross $2$ m above the ground, however far apart the poles are. (In general $\frac{1}{h} = \frac1a + \frac1b$; compare [[#ex-trapezium]], where $EF$ is twice this.)
:::
:::

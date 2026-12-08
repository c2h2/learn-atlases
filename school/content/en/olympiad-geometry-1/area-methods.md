A farmer has a field in the shape of a triangle, and wants to split it between two children so that each gets exactly half — with one straight fence from a corner. Where should the fence go? No measuring of angles or areas is needed: run the fence from a corner to the **midpoint** of the opposite side. The two parts have equal bases and the same height, so they have equal areas.

This little idea — compare areas by comparing bases and heights — is one of the most powerful in competition geometry. Areas turn into ratios of lengths, and ratios of lengths turn back into areas; problems about lengths that look impossible can sometimes be solved by quietly working with areas instead. In this chapter we collect the area facts and use them.

## Same height, same base

We write $[ABC]$ for the area of triangle $ABC$, and $[ABCD]$ for the area of a polygon $ABCD$.

::: definition Base and height {#def-height}
Any side of a triangle can be chosen as its **base**. The **height** belonging to that base is the distance from the opposite corner to the line containing the base — the length of the perpendicular from the corner to that line. Then

$$
[ABC] = \tfrac12 \times \text{base} \times \text{height}.
$$ {#eq-area}
:::

The perpendicular may land outside the base (when the triangle has an obtuse angle at an end of the base); the formula still holds. Everything in this chapter grows from [[#eq-area]], and from two simple consequences.

::: theorem Equal heights, equal bases {#thm-ratio}
1. Two triangles with the same height have areas in the ratio of their bases. In particular, if $D$ lies on the side $BC$ of triangle $ABC$, then
$$
\frac{[ABD]}{[ADC]} = \frac{BD}{DC}.
$$ {#eq-split}
2. Triangles $ABC$ and $ABD$ on the same base $AB$, with $C$ and $D$ on the same side of $AB$, have equal areas if and only if $CD \parallel AB$.
:::

::: proof
1. If both heights are $h$, the areas are $\frac12 b_1 h$ and $\frac12 b_2 h$, whose ratio is $b_1 : b_2$. Triangles $ABD$ and $ADC$ have bases $BD$ and $DC$ on the same line $BC$ and the same opposite corner $A$, so they have the same height: the distance from $A$ to $BC$.

2. The two triangles have the same base $AB$, so their areas are equal exactly when their heights are equal, that is, when $C$ and $D$ are at the same distance from the line $AB$. Two points on the same side of a line are at the same distance from it exactly when the line through them is parallel to it.
:::

::: widget plot
f: if(x < 0, 0, if(x < a, 3x/a, if(x < 4, 3(4 - x)/(4 - a), 0))); 3
sliders: a=2:0.5:3.5:0.1
x: -1, 5
y: 0, 4
shade: 0, 4
labels: triangle; parallel line
equal: true
caption: A triangle with base from $0$ to $4$ on the $x$-axis and its top corner at $(a, 3)$ on the line $y = 3$, which is parallel to the base. Move $a$: the shape changes, but base and height stay the same, so the shaded area is always $\frac12 \cdot 4 \cdot 3 = 6$.
:::

::: example A median and a midpoint {#ex-median}
In triangle $ABC$ with area $36$, $D$ is the midpoint of $BC$ and $E$ is the midpoint of $AD$. Find $[EBC]$.
::: solution
**Idea:** split $EBC$ along $ED$ and use [[#eq-split]] twice.

$[ABD] = [ADC] = 18$, because $BD = DC$ (the median $AD$ halves the area). In triangle $ABD$, $E$ is the midpoint of $AD$, so the segment $BE$ halves it: $[EBD] = 9$. In the same way $[EDC] = 9$. So

$$
[EBC] = [EBD] + [EDC] = 18,
$$

half of the whole triangle. (In fact $[EBC] = \frac12[ABC]$ because the height of $E$ above $BC$ is half the height of $A$.)
:::
:::

::: example Two cuts {#ex-two-cuts}
Triangle $ABC$ has area $60$. The point $D$ on $BC$ has $BD : DC = 1 : 2$, and the point $E$ on $AC$ has $AE : EC = 3 : 1$. Find $[ADE]$ and $[CDE]$.
::: solution
**Idea:** work from the whole triangle down, one ratio at a time.

- $[ADC] = \frac{2}{3} \cdot 60 = 40$, because $DC$ is $\frac23$ of $BC$ ([[#eq-split]]).
- In triangle $ADC$, the point $E$ splits the side $AC$ in the ratio $3 : 1$, so $[ADE] = \frac34 \cdot 40 = 30$ and $[CDE] = \frac14 \cdot 40 = 10$.

Check: $[ABD] = 20$, and $20 + 30 + 10 = 60$.
:::
:::

::: quiz
$ABCD$ is a parallelogram with area $50$, and $P$ is any point on the side $CD$. What is $[ABP]$?
- [ ] it depends on where $P$ is
- [x] $25$
- [ ] $50$
- [ ] $12.5$
::: solution
Triangle $ABP$ has base $AB$ and height equal to the distance between the parallel lines $AB$ and $CD$ — the height of the parallelogram. So its area is half the parallelogram's, $25$, wherever $P$ is on $CD$.
:::
:::

## Ratios of areas

The next two rules are [[#thm-ratio]] used twice. They let us compare triangles that share an angle, or share a side.

::: theorem Triangles sharing an angle {#thm-angle}
If $D$ lies on the ray $AB$ and $E$ on the ray $AC$, then

$$
\frac{[ADE]}{[ABC]} = \frac{AD}{AB} \cdot \frac{AE}{AC}.
$$ {#eq-angle}
:::

::: proof
Compare both triangles with $ABE$. Triangles $ADE$ and $ABE$ have their bases $AD$ and $AB$ on the same line and the same corner $E$, so $[ADE] / [ABE] = AD / AB$. Triangles $ABE$ and $ABC$ have bases $AE$ and $AC$ on the same line and the same corner $B$, so $[ABE] / [ABC] = AE / AC$. Multiply the two equations.
:::

::: theorem Triangles sharing a side {#thm-side}
Triangles $ABC$ and $ABD$ share the side $AB$, and the line $CD$ meets the line $AB$ at a point $M$. Then

$$
\frac{[ABC]}{[ABD]} = \frac{CM}{DM}.
$$ {#eq-side}
:::

::: proof
Let $k = CM / DM$. Triangles $ACM$ and $ADM$ have bases $CM$ and $DM$ on the line $CD$ and the same corner $A$, so $[ACM] = k[ADM]$; in the same way $[BCM] = k[BDM]$. If $M$ lies between $A$ and $B$, then $[ABC] = [ACM] + [BCM] = k([ADM] + [BDM]) = k[ABD]$. If $M$ lies outside the segment $AB$, the same works with a difference instead of a sum. (If $M = A$ or $M = B$, [[#eq-split]] gives it directly.)
:::

::: quiz
Triangle $ABC$ has area $40$. $D$ is the midpoint of $AB$, and $E$ is on $AC$ with $AE = \frac14 AC$. What is $[ADE]$?
- [ ] $10$
- [x] $5$
- [ ] $20$
- [ ] $2.5$
::: solution
The triangles share the angle at $A$, so by [[#eq-angle]], $[ADE] = \frac12 \cdot \frac14 \cdot 40 = 5$.
:::
:::

The second rule is useful because it turns a ratio of areas into a ratio of lengths along a line that crosses the common side — and back.

::: example The trapezium {#ex-trapezium}
In the trapezium $ABCD$, $AB \parallel CD$, and the diagonals meet at $O$. If $[AOB] = 4$ and $[COD] = 9$, find the area of the trapezium.
::: solution
**Idea:** the parallel sides give two triangles of equal area; then the ratios along one diagonal give an equation.

- Triangles $ABD$ and $ABC$ have the same base $AB$ and $CD \parallel AB$, so $[ABD] = [ABC]$ ([[#thm-ratio]]). Taking away the common part $AOB$ leaves $[AOD] = [BOC]$. Call this area $x$.
- Along the diagonal $BD$: triangles $AOB$ and $AOD$ have the same corner $A$, so $[AOB] / [AOD] = OB / OD$; triangles $COB$ and $COD$ have the same corner $C$, so $[BOC] / [COD] = OB / OD$ as well.

Hence $\dfrac{4}{x} = \dfrac{x}{9}$, so $x^2 = 36$ and $x = 6$. The trapezium has area $4 + 9 + 6 + 6 = 25$.

Notice that $25 = (\sqrt4 + \sqrt9)^2$. In general, if the two triangles on the parallel sides have areas $p$ and $q$, the trapezium has area $(\sqrt p + \sqrt q)^2$.
:::
:::

::: widget polygon
points: 0,0; 6,0; 5,3; 2,3
diagonals: true
lengths: true
caption: A trapezium with parallel sides $6$ and $3$ and height $3$. The diagonals cross at $O = (\frac{10}{3}, 2)$, two-thirds of the way up. Count on the grid: $[AOB] = \frac12 \cdot 6 \cdot 2 = 6$, $[COD] = \frac12 \cdot 3 \cdot 1 = 1.5$, and each side triangle has area $\sqrt{6 \cdot 1.5} = 3$. Total: $13.5 = \frac12(6 + 3) \cdot 3$. Drag the corners (keep the top and bottom parallel) and check $[AOD] = [BOC]$ again.
:::

::: warning Same height needs the same line
[[#eq-split]] compares triangles whose bases lie on **one line** and which share the **opposite corner**. Two triangles with equal bases somewhere in a figure do not have equal areas unless their heights are equal too. Before writing "the ratio of the areas is the ratio of the bases", say which corner the triangles share and which line their bases lie on.
:::

## Areas as a tool

Sometimes a problem does not mention area at all, and area is still the key. Write the area of one figure in two ways, or split it into pieces, and a relation between lengths appears.

::: example The altitude of a right-angled triangle {#ex-altitude}
A right-angled triangle has legs $3$ and $4$. Find the length of the altitude to the hypotenuse.
::: solution
**Idea:** compute the area twice, with two different bases.

The hypotenuse is $\sqrt{3^2 + 4^2} = 5$. With one leg as base and the other as height, the area is $\frac12 \cdot 3 \cdot 4 = 6$. With the hypotenuse as base and the unknown altitude $h$ as height, the area is $\frac12 \cdot 5 \cdot h$. So $\frac52 h = 6$ and $h = \frac{12}{5} = 2.4$. In general, the altitude to the hypotenuse is $\dfrac{ab}{c}$.
:::
:::

::: example Distances in an equilateral triangle {#ex-viviani}
$P$ is any point inside an equilateral triangle with height $h$. Prove that the sum of the distances from $P$ to the three sides equals $h$.
::: solution
**Idea:** join $P$ to the three corners. The three small triangles fill the big one, and their heights are exactly the three distances.

Let the triangle be $ABC$ with side $a$, and let $P$ be at distances $d_1, d_2, d_3$ from $BC, CA, AB$. The segments $PA, PB, PC$ cut $ABC$ into the triangles $PBC$, $PCA$, $PAB$, with bases $a$ and heights $d_1, d_2, d_3$. So

$$
\tfrac12 a d_1 + \tfrac12 a d_2 + \tfrac12 a d_3 = [ABC] = \tfrac12 a h,
$$

and dividing by $\frac12 a$ gives $d_1 + d_2 + d_3 = h$. The answer does not depend on where $P$ is.
:::
:::

::: intuition Why areas are so useful
Lengths in a figure are tied together in complicated ways, but areas simply **add up**: when a shape is cut into pieces, the areas of the pieces add up to the area of the whole. And the area of a triangle can be computed from any side and its height. So whenever you see a point joined to the corners of a triangle, or a triangle cut by a line from a corner, ask whether adding up areas gives an equation.
:::

::: history
Book I of Euclid's *Elements* (around 300 BC) proves that triangles on the same base and between the same parallels have equal areas (Proposition 37), and the same for parallelograms (Proposition 35) — the facts of [[#thm-ratio]]. In China, Liu Hui's commentary of 263 AD on *The Nine Chapters on the Mathematical Art* explains area formulas by cutting shapes into pieces and moving them around, a method later called the "out–in complementary principle". The result of [[#ex-viviani]] is named after Vincenzo Viviani, a student of Galileo in the seventeenth century.
:::

## Where this leads

Ratios of areas give a proof of the intercept theorem for parallel lines in [[olympiad-geometry-1/similar-triangles]], and of the angle bisector theorem. The trapezium of [[#ex-trapezium]] returns there too. Areas of triangles from two sides and the angle between them come in [[trigonometry/sine-and-cosine-rules]], and the area method is behind Ceva's theorem in [[olympiad-geometry-2/ceva-and-menelaus]].

::: summary
- $[ABC] = \frac12 \times \text{base} \times \text{height}$, for any side as base ([[#def-height]]).
- Same height: areas are in the ratio of the bases; a cut from a corner splits the area in the ratio it splits the opposite side ([[#thm-ratio]]).
- Same base: equal areas exactly when the third corners lie on a line parallel to the base.
- Shared angle: $[ADE] / [ABC] = (AD / AB)(AE / AC)$ ([[#thm-angle]]). Shared side: $[ABC] / [ABD] = CM / DM$ ([[#thm-side]]).
- A trapezium's diagonals make two equal side triangles, with area the square root of the product of the other two ([[#ex-trapezium]]).
- Computing one area in two ways, or as a sum of pieces, turns areas into relations between lengths.
:::

## Exercises

::: exercise The altitude to the hypotenuse {level=1 check="24/5"}
A right-angled triangle has legs $6$ and $8$. Find the length of the altitude to its hypotenuse.
::: solution
The hypotenuse is $10$ and the area is $\frac12 \cdot 6 \cdot 8 = 24$. So $\frac12 \cdot 10 \cdot h = 24$, $h = \frac{24}{5} = 4.8$.
:::
:::

::: exercise A cut from a corner {level=1 check="12"}
Triangle $ABC$ has area $30$, and $D$ on $BC$ has $BD : DC = 2 : 3$. Find $[ABD]$.
::: solution
By [[#eq-split]], $[ABD] : [ADC] = 2 : 3$, so $[ABD] = \frac25 \cdot 30 = 12$.
:::
:::

::: exercise Another trapezium {level=2 check="49"}
In the trapezium $ABCD$ with $AB \parallel CD$, the diagonals meet at $O$, $[AOB] = 9$ and $[COD] = 16$. Find the area of the trapezium.
::: solution
**Idea:** as in [[#ex-trapezium]], $[AOD] = [BOC] = x$ with $9 / x = x / 16$.

So $x^2 = 144$, $x = 12$, and the area is $9 + 16 + 12 + 12 = 49 = (3 + 4)^2$.
:::
:::

::: exercise Cutting two sides {level=2 check="1/3"}
Triangle $ABC$ has area $1$. The point $D$ on $AB$ has $AD = \frac23 AB$, and $E$ is the midpoint of $AC$. Find $[ADE]$.
::: solution
**Idea:** the triangles share the angle at $A$, so use [[#eq-angle]].

$[ADE] = \frac23 \cdot \frac12 \cdot [ABC] = \frac13$.
:::
:::

::: exercise Doubling the sides {level=2 check="7"}
Triangle $ABC$ has area $1$. Extend $AB$ beyond $B$ to $A'$ with $BA' = AB$, extend $BC$ beyond $C$ to $B'$ with $CB' = BC$, and extend $CA$ beyond $A$ to $C'$ with $AC' = CA$. Find the area of triangle $A'B'C'$.
::: hint
Show that $[A'BB'] = 2$. Draw the segment $A'C$ to help.
:::
::: solution
**Idea:** the big triangle is $ABC$ plus three outer triangles; find each one with [[#eq-split]].

Look at the outer triangle $A'BB'$. Draw $A'C$. Triangles $A'BC$ and $ABC$ have equal bases $BA' = AB$ on one line and the same corner $C$, so $[A'BC] = 1$. Triangles $A'CB'$ and $A'BC$ have equal bases $CB' = BC$ on one line and the same corner $A'$, so $[A'CB'] = 1$. Hence $[A'BB'] = 2$. In the same way $[B'CC'] = 2$ and $[C'AA'] = 2$.

The triangle $A'B'C'$ is made of $ABC$ and these three outer triangles, so its area is $1 + 3 \cdot 2 = 7$.
:::
:::

::: exercise The inner triangle {level=3 check="3"}
Triangle $ABC$ has area $21$. Points $D, E, F$ lie on $BC, CA, AB$ with $BD : DC = CE : EA = AF : FB = 1 : 2$. The segments $AD$, $BE$, $CF$ cross at three points that form a small triangle. Find its area.
::: hint
Let $X$ be the point where $AD$ meets $BE$. Use [[#thm-side]] with triangles $BAD$ and $EAD$ to find $BX : XE$, then find $[ABX]$.
:::
::: solution
**Idea:** the small triangle is what is left when the three triangles $ABX$, $BCY$, $CAZ$ (one along each side) are taken away; find their areas with ratios.

Let $X = AD \cap BE$, $Y = BE \cap CF$, $Z = CF \cap AD$.

- $[BAD] = \frac13 \cdot 21 = 7$, since $BD = \frac13 BC$.
- $[CAD] = 14$, and $[EAD] = \frac23 [CAD] = \frac{28}{3}$, since $EA = \frac23 CA$.
- The line $BE$ crosses $AD$ at $X$, so by [[#thm-side]], $BX : XE = [BAD] : [EAD] = 7 : \frac{28}{3} = 3 : 4$.
- $[ABE] = \frac23 \cdot 21 = 14$, and $[ABX] = \frac37 [ABE] = 6$.

The three ratios in the problem are the same "going round" the triangle, so the same calculation gives $[BCY] = 6$ and $[CAZ] = 6$. The triangles $ABX$, $BCY$, $CAZ$ and the small triangle $XYZ$ fill $ABC$ without overlapping, so $[XYZ] = 21 - 18 = 3$: exactly one-seventh of the whole.
:::
:::

::: exercise A point in a parallelogram {level=3}
$P$ is a point inside the parallelogram $ABCD$. Prove that $[PAB] + [PCD] = \frac12[ABCD]$.
::: hint
Use $AB$ and $CD$ as bases. What do the two heights add up to?
:::
::: solution
**Idea:** two triangles on opposite sides, whose heights together make the height of the parallelogram.

Let $h$ be the distance between the parallel lines $AB$ and $CD$, so $[ABCD] = AB \cdot h$. Let $h_1$ and $h_2$ be the distances from $P$ to $AB$ and to $CD$. Since $P$ lies between the two lines on a common perpendicular, $h_1 + h_2 = h$. With $CD = AB$,

$$
[PAB] + [PCD] = \tfrac12 AB \cdot h_1 + \tfrac12 CD \cdot h_2 = \tfrac12 AB (h_1 + h_2) = \tfrac12 AB \cdot h = \tfrac12[ABCD].
$$

So also $[PBC] + [PDA] = \frac12[ABCD]$: the two pairs of opposite triangles have equal total area.
:::
:::

::: exercise When a diagonal bisects the other {level=3}
The diagonals of a convex quadrilateral $ABCD$ meet at $M$. Prove that $M$ is the midpoint of $BD$ if and only if $[ABC] = [ADC]$.
::: solution
**Idea:** triangles $ABC$ and $ADC$ share the side $AC$, and the line $BD$ crosses it at $M$ — exactly the situation of [[#thm-side]].

By [[#eq-side]], $\dfrac{[ABC]}{[ADC]} = \dfrac{BM}{DM}$. The left side equals $1$ exactly when the right side equals $1$, that is, $[ABC] = [ADC]$ exactly when $BM = DM$.
:::
:::

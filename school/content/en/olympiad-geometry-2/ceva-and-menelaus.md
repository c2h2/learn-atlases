In [[olympiad-geometry-2/triangle-centres]] we proved three times that three lines through the corners of a triangle meet at one point — for the medians, the angle bisectors and the altitudes — and each time we needed a different idea. It would be much better to have one test that settles every such question by a calculation. There is one: Ceva's theorem turns "these three lines are concurrent" into "a product of three ratios equals $1$". Its twin, Menelaus' theorem, does the same for "these three points lie on one line".

Concurrency and collinearity are the two most common things an olympiad geometry problem asks you to prove, so these two theorems are basic tools. They also compute lengths: with them you can find where two cevians cross and into what pieces they cut each other.

Throughout, $D$, $E$, $F$ are points on the lines $BC$, $CA$, $AB$, different from the corners, and lengths are ordinary (positive) lengths. Whether a point lies *on a side* or *on its extension* will matter, and we always say which.

## The ratio lemma

Both theorems rest on one observation from [[olympiad-geometry-1/area-methods]]: triangles with the same height have areas in the ratio of their bases.

::: lemma The ratio lemma {#lem-ratio}
Let $D$ be a point of the line $BC$, different from $B$ and $C$. Then
$$
\frac{BD}{DC} = \frac{[ABD]}{[ADC]} = \frac{AB \sin\angle BAD}{AC \sin\angle DAC}.
$$ {#eq-ratio}
:::

::: proof
The triangles $ABD$ and $ADC$ have bases $BD$ and $DC$ on the same line and the same height from $A$, so their areas are in the ratio $BD : DC$. On the other hand, using the area formula $\frac12 xy\sin\theta$ with the common side $AD$,
$$
\frac{[ABD]}{[ADC]} = \frac{\frac12 AB\cdot AD \sin\angle BAD}{\frac12 AC\cdot AD\sin\angle DAC} = \frac{AB\sin\angle BAD}{AC\sin\angle DAC}.
$$
:::

When $AD$ bisects the angle $A$, the sines cancel and we get the angle bisector theorem $BD/DC = c/b$ ([[olympiad-geometry-1/similar-triangles]]). When $AD$ bisects the **exterior** angle at $A$ (and $b \ne c$), $D$ lies on the extension of $BC$, the two angles in [[#eq-ratio]] are $90^\circ + \frac12 A$ and $90^\circ - \frac12 A$, which have the same sine, and again $BD/DC = c/b$. This is the **external angle bisector theorem**.

## Ceva's theorem

::: theorem Ceva's theorem {#thm-ceva}
Let $D$, $E$, $F$ be points on the sides $BC$, $CA$, $AB$ of triangle $ABC$ (strictly between the corners). The cevians $AD$, $BE$, $CF$ are concurrent if and only if
$$
\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = 1.
$$ {#eq-ceva}
:::

::: proof
**If the cevians meet at $P$.** The point $P$ is inside the triangle. By [[#lem-ratio]] applied twice, $\frac{BD}{DC} = \frac{[ABD]}{[ADC]}$ and $\frac{BD}{DC} = \frac{[PBD]}{[PDC]}$. If $\frac{x}{y} = \frac{u}{v} = k$ then also $\frac{x - u}{y - v} = k$, so subtracting gives
$$
\frac{BD}{DC} = \frac{[ABD] - [PBD]}{[ADC] - [PDC]} = \frac{[ABP]}{[CAP]}.
$$
In the same way $\frac{CE}{EA} = \frac{[BCP]}{[ABP]}$ and $\frac{AF}{FB} = \frac{[CAP]}{[BCP]}$. Multiplying, everything cancels and the product is $1$.

**Conversely**, suppose the product is $1$. Let $AD$ and $BE$ meet at $P$, and let the line $CP$ meet $AB$ at $F'$. By the first part, $\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF'}{F'B} = 1$, so $\frac{AF'}{F'B} = \frac{AF}{FB}$. As a point moves from $A$ to $B$ along the side, the ratio of the two pieces increases from $0$ to $\infty$, so it takes each value exactly once. Hence $F' = F$, and $CF$ passes through $P$.
:::

The three ratios go *round the triangle*: from a corner to the point, then from the point to the next corner — $B \to D \to C \to E \to A \to F \to B$. Writing them in this cyclic order is the best way to avoid mistakes.

::: example Medians, bisectors and the Gergonne point {#ex-gergonne}
Use Ceva's theorem to prove that (a) the medians, (b) the internal angle bisectors are concurrent, and (c) the three lines joining each corner to the point where the incircle touches the opposite side are concurrent.
::: solution
**Idea:** in each case compute the three ratios and watch them cancel.

(a) Each ratio is $1$, so the product is $1$.

(b) By the angle bisector theorem, $\frac{BD}{DC} = \frac{c}{b}$, $\frac{CE}{EA} = \frac{a}{c}$, $\frac{AF}{FB} = \frac{b}{a}$, and the product is $\frac{c}{b}\cdot\frac{a}{c}\cdot\frac{b}{a} = 1$.

(c) The tangent lengths from the corners are $AE = AF = s - a$, $BF = BD = s - b$, $CD = CE = s - c$ ([[olympiad-geometry-1/circle-problems]]). So
$$
\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = \frac{s - b}{s - c}\cdot\frac{s - c}{s - a}\cdot\frac{s - a}{s - b} = 1.
$$
The common point in (c) is the **Gergonne point** of the triangle. Without Ceva there is no short proof that it exists.
:::
:::

::: example Finding the third cevian {#ex-third}
In triangle $ABC$, $D$ is on $BC$ with $BD = 2\,DC$, and $E$ is on $CA$ with $CE = 3\,EA$. The cevians $AD$ and $BE$ meet at $P$, and $CP$ meets $AB$ at $F$. If $AB = 14$, find $AF$.
::: solution
**Idea:** [[#eq-ceva]] with two ratios known gives the third.

$\frac{BD}{DC} = 2$ and $\frac{CE}{EA} = 3$, so $2 \cdot 3 \cdot \frac{AF}{FB} = 1$ and $\frac{AF}{FB} = \frac16$. Splitting $14$ in the ratio $1 : 6$ gives $AF = 2$ and $FB = 12$.
:::
:::

::: widget polygon
points: 0,0; 2,0; 8,0; 2,6; 0,8; 0,4
lengths: true
caption: Read this "hexagon" as the triangle $A = (0, 0)$, $B = (8, 0)$, $C = (0, 8)$ with the points $F = (2, 0)$, $D = (2, 6)$, $E = (0, 4)$ on its sides; the six lengths are the six pieces in Ceva's theorem. Here $\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = \frac{8.49}{2.83}\cdot\frac44\cdot\frac26 = 3 \cdot 1 \cdot \frac13 = 1$, and indeed $AD$, $BE$, $CF$ all pass through $\left(\frac87, \frac{24}7\right)$. Drag $F$ along the side to $(4, 0)$: the product becomes $3$, and $CF$ misses the crossing point of the other two.
:::

::: quiz
In triangle $ABC$ the cevians $AD$, $BE$, $CF$ are concurrent, $D$ is the midpoint of $BC$ and $\frac{CE}{EA} = \frac25$. What is $\frac{AF}{FB}$?
- [ ] $\frac25$
- [x] $\frac52$
- [ ] $1$
- [ ] $\frac{10}{7}$
::: solution
$1 \cdot \frac25 \cdot \frac{AF}{FB} = 1$, so $\frac{AF}{FB} = \frac52$. (Then $EF \parallel BC$, since $\frac{AE}{EC} = \frac{AF}{FB} = \frac52$ — a pleasant fact: when one cevian is a median, the other two feet are joined by a line parallel to that side.)
:::
:::

## The trigonometric form

Often the angles at the corners are known rather than the pieces of the sides. Multiplying three copies of [[#eq-ratio]] gives a version of Ceva in terms of angles.

::: theorem Trigonometric Ceva {#thm-trig-ceva}
For points $D$, $E$, $F$ on the sides $BC$, $CA$, $AB$, the cevians $AD$, $BE$, $CF$ are concurrent if and only if
$$
\frac{\sin\angle BAD}{\sin\angle DAC}\cdot\frac{\sin\angle CBE}{\sin\angle EBA}\cdot\frac{\sin\angle ACF}{\sin\angle FCB} = 1.
$$ {#eq-trig-ceva}
:::

::: proof
By [[#lem-ratio]],
$$
\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = \frac{c\sin\angle BAD}{b\sin\angle DAC}\cdot\frac{a\sin\angle CBE}{c\sin\angle EBA}\cdot\frac{b\sin\angle ACF}{a\sin\angle FCB},
$$
and the side lengths cancel. So the product in [[#eq-ceva]] is equal to the product in [[#eq-trig-ceva]], and one is $1$ exactly when the other is. Now apply [[#thm-ceva]].
:::

::: example The symmedian point {#ex-symmedian}
The **symmedian** from $A$ is the reflection of the median $AM_a$ in the angle bisector at $A$; that is, the line $AK$ with $\angle BAK = \angle M_aAC$ and $\angle KAC = \angle BAM_a$. Prove that the three symmedians are concurrent, and that the symmedian from $A$ meets $BC$ at a point $K$ with $\frac{BK}{KC} = \frac{c^2}{b^2}$.
::: solution
**Idea:** reflecting in the bisector swaps the two angles at each corner, which turns each sine ratio upside down.

For the medians, [[#eq-trig-ceva]] holds (they are concurrent):
$$
\frac{\sin\angle BAM_a}{\sin\angle M_aAC}\cdot\frac{\sin\angle CBM_b}{\sin\angle M_bBA}\cdot\frac{\sin\angle ACM_c}{\sin\angle M_cCB} = 1.
$$
For the symmedians, each ratio is the reciprocal of the corresponding ratio for the medians, because the two angles at each corner have been swapped. The product of the reciprocals is $\frac11 = 1$, so the symmedians are concurrent by [[#thm-trig-ceva]]. Their common point is the **symmedian point** (or Lemoine point).

For the ratio, [[#lem-ratio]] for the median gives $1 = \frac{BM_a}{M_aC} = \frac{c \sin\angle BAM_a}{b\sin\angle M_aAC}$, so $\frac{\sin\angle BAM_a}{\sin\angle M_aAC} = \frac{b}{c}$. For the symmedian the angles are swapped:
$$
\frac{BK}{KC} = \frac{c\sin\angle BAK}{b\sin\angle KAC} = \frac{c}{b}\cdot\frac{\sin\angle M_aAC}{\sin\angle BAM_a} = \frac{c}{b}\cdot\frac{c}{b} = \frac{c^2}{b^2}.
$$
:::
:::

::: remark Points outside the triangle
Ceva's theorem also holds when the cevians meet at a point $P$ *outside* the triangle: then exactly two of $D$, $E$, $F$ lie on extensions of the sides and one lies on a side, and the product of the three (positive) ratios is still $1$. The cleanest way to handle all cases at once is with **signed ratios**, where $\frac{BD}{DC}$ is negative when $D$ is outside the segment $BC$; Ceva's condition then reads "product $= +1$" and Menelaus' condition below reads "product $= -1$".
:::

## Menelaus' theorem

::: theorem Menelaus' theorem {#thm-menelaus}
A line not through any corner of triangle $ABC$ meets the lines $BC$, $CA$, $AB$ at $D$, $E$, $F$. Then
$$
\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = 1,
$$ {#eq-menelaus}
and of the three points, either exactly one or all three lie on extensions of the sides. Conversely, if $D$, $E$, $F$ lie on the three side lines, an odd number of them (one or three) on extensions, and [[#eq-menelaus]] holds, then $D$, $E$, $F$ are collinear.
:::

::: proof
Let $\ell$ be the line and let $h_A$, $h_B$, $h_C$ be the distances from $A$, $B$, $C$ to $\ell$; they are positive because $\ell$ misses the corners. Drop perpendiculars from $B$ and $C$ to $\ell$. The two right-angled triangles they form with $D$ are similar (equal angles at $D$, either vertically opposite or the same angle), so $\frac{BD}{DC} = \frac{h_B}{h_C}$. In the same way $\frac{CE}{EA} = \frac{h_C}{h_A}$ and $\frac{AF}{FB} = \frac{h_A}{h_B}$. The product is $1$.

A line crosses the boundary of the triangle in either no points or exactly two sides; correspondingly three or one of $D$, $E$, $F$ lie on extensions.

For the converse, the line $EF$ is not parallel to $BC$ (otherwise $\frac{CE}{EA} = \frac{BF}{FA}$ by the intercept theorem, and the product condition would force $BD = DC$ with $D$ outside the segment, which is impossible), so it meets $BC$ at some $D'$. By the first part, $D'$ satisfies [[#eq-menelaus]] and the same rule about extensions, so $\frac{BD'}{D'C} = \frac{BD}{DC}$, with $D$ and $D'$ both inside or both outside the segment $BC$. A given ratio determines at most one point inside the segment and at most one outside it, so $D' = D$.
:::

::: warning Product 1 is not enough
Both theorems have the same product, so the product alone cannot tell "concurrent" from "collinear". The three midpoints of the sides give product $1$, and the medians through them are concurrent — but the midpoints are certainly not collinear. Always check the position condition: Ceva (in the form [[#thm-ceva]]) needs all three points on the sides; Menelaus needs one or three on the extensions.
:::

::: example External bisectors {#ex-external}
In a triangle with three different side lengths, the external bisector of each angle meets the opposite side line. Prove that the three meeting points are collinear.
::: solution
**Idea:** the external angle bisector theorem gives the three ratios, and all three points are outside the sides — exactly what the converse of Menelaus needs.

Let the external bisectors at $A$, $B$, $C$ meet the lines $BC$, $CA$, $AB$ at $D$, $E$, $F$. (They do meet them: the external bisector at $A$ is parallel to $BC$ only when $b = c$.) By the external angle bisector theorem, $\frac{BD}{DC} = \frac cb$, $\frac{CE}{EA} = \frac ac$, $\frac{AF}{FB} = \frac ba$, all three points lying on extensions. The product is $1$ and the number of points on extensions is three (odd), so by [[#thm-menelaus]] the points $D$, $E$, $F$ are collinear.
:::
:::

::: quiz
A line meets the side $AB$ of a triangle at an inner point $F$ and the side $AC$ at an inner point $E$. Where does it meet the line $BC$?
- [ ] At an inner point of $BC$
- [x] On the extension of $BC$
- [ ] It can be either
- [ ] It cannot meet $BC$
::: solution
A line crosses the boundary of a triangle in at most two sides, and it already crosses $AB$ and $AC$; so it meets the line $BC$ outside the segment (or is parallel to it). This is the "one point outside" case of [[#thm-menelaus]].
:::
:::

## Computing ratios: Menelaus and mass points

Menelaus' theorem is above all a calculating tool: to find how a point $P$ divides a cevian, choose a triangle that has the cevian as a side and a line through $P$ as a transversal.

::: example Where two cevians cross {#ex-cross}
In triangle $ABC$, $D$ is on $BC$ with $BD : DC = 1 : 2$ and $E$ is the midpoint of $CA$. The cevians $AD$ and $BE$ meet at $P$. Find $AP : PD$ and $BP : PE$.
::: solution
**Idea:** for $AP : PD$, look at triangle $ADC$ cut by the line $BPE$; for $BP : PE$, at triangle $BCE$ cut by the line $APD$.

The line $BPE$ meets the side lines of triangle $ADC$ at $B$ (on the extension of $DC$), $E$ (on $CA$) and $P$ (on $AD$). Going round the triangle $D \to C \to A \to D$, [[#eq-menelaus]] reads
$$
\frac{DB}{BC}\cdot\frac{CE}{EA}\cdot\frac{AP}{PD} = 1, \qquad\text{so}\qquad \frac13\cdot 1\cdot\frac{AP}{PD} = 1,
$$
and $AP : PD = 3 : 1$ (here $DB = \frac13 BC$).

The line $APD$ meets the side lines of triangle $BCE$ at $D$ (on $BC$), $A$ (on the extension of $CE$) and $P$ (on $EB$):
$$
\frac{BD}{DC}\cdot\frac{CA}{AE}\cdot\frac{EP}{PB} = 1, \qquad\text{so}\qquad \frac12\cdot 2\cdot\frac{EP}{PB} = 1,
$$
and $BP : PE = 1 : 1$: $P$ is the midpoint of $BE$.
:::
:::

::: intuition Mass points
There is a quick way to get such ratios, borrowed from physics. Put weights at the corners so that each point on a side is the balancing point of the two corners at its ends: a point dividing $BC$ in the ratio $BD : DC = 1 : 2$ balances a weight $2$ at $B$ against a weight $1$ at $C$ (the heavier weight sits nearer). In [[#ex-cross]], put $2$ at $B$ and $1$ at $C$; for $E$ to be the midpoint of $CA$, put $1$ at $A$. Then $D$ carries $2 + 1 = 3$ and $E$ carries $1 + 1 = 2$, and the crossing point $P$ balances $A$ (weight $1$) against $D$ (weight $3$), so $AP : PD = 3 : 1$; it balances $B$ (weight $2$) against $E$ (weight $2$), so $BP : PE = 1 : 1$. The method is a shortcut for Menelaus' theorem (the balancing point of several weights is their weighted average, which is a centroid calculation); use it to find answers fast, and Menelaus to justify them.
:::

::: example The one-seventh triangle {#ex-routh}
On the sides of triangle $ABC$ take $D$, $E$, $F$ with $BD = \frac13 BC$, $CE = \frac13 CA$, $AF = \frac13 AB$. The cevians $AD$, $BE$, $CF$ form a small triangle in the middle. Prove that its area is $\frac17$ of the area of $ABC$.
::: solution
**Idea:** use Menelaus to find where the cevians cut each other, then subtract three triangles whose areas follow from those ratios.

Let $P = AD \cap BE$, $Q = BE \cap CF$, $R = CF \cap AD$.

*Where $BE$ meets $AD$.* In triangle $ADC$ with the line $BPE$: $\frac{DB}{BC}\cdot\frac{CE}{EA}\cdot\frac{AP}{PD} = 1$, that is $\frac13\cdot\frac12\cdot\frac{AP}{PD} = 1$, so $AP : PD = 6 : 1$.

*Where $CF$ meets $AD$.* In triangle $ABD$ with the line $CRF$ ($C$ on the extension of $BD$): $\frac{AF}{FB}\cdot\frac{BC}{CD}\cdot\frac{DR}{RA} = 1$, that is $\frac12\cdot\frac32\cdot\frac{DR}{RA} = 1$, so $AR : RD = 3 : 4$.

So along $AD$ the pieces are $AR : RP : PD = 3 : 3 : 1$. The figure is the same at every corner (the construction is unchanged when we relabel $A \to B \to C \to A$), so each cevian is cut in the ratio $3 : 3 : 1$.

*Areas.* $[ABD] = \frac13[ABC]$ (same height, base $\frac13 BC$), and $AP = \frac67 AD$, so $[ABP] = \frac67\cdot\frac13[ABC] = \frac27[ABC]$. In the same way $[BCQ] = [CAR] = \frac27[ABC]$. The triangles $ABP$, $BCQ$, $CAR$ and the middle triangle $PQR$ fill $ABC$ without overlapping, so
$$
[PQR] = \left(1 - 3\cdot\tfrac27\right)[ABC] = \tfrac17[ABC].
$$
:::
:::

::: widget plot
f: 0*sqrt(x*(6-x)); 6*(6-x)/5 + 0*sqrt((x-1)*(6-x)); 6x + 0*sqrt(x*(1-x)); 6x/13 + 0*sqrt(x*(13/3-x)); -3(x-6)/4 + 0*sqrt((x-2/3)*(6-x)); 12 - 6x + 0*sqrt((x-1)*(2-x))
labels: ; ; ; $AD$; $BE$; $CF$
points: 3.7143,1.7143; 1.4286,3.4286; 1.8571,0.8571
x: -0.5, 6.5
y: -0.5, 6.5
equal: true
caption: The triangle $A = (0, 0)$, $B = (6, 0)$, $C = (1, 6)$ of area $18$ with its three one-third cevians. The marked crossing points $P = \left(\frac{26}7, \frac{12}7\right)$, $Q = \left(\frac{10}7, \frac{24}7\right)$, $R = \left(\frac{13}7, \frac67\right)$ form a triangle of area $\frac{18}7$ — one seventh, as [[#ex-routh]] proves. Hover along $AD$ and check that $R$ and $P$ are at $\frac37$ and $\frac67$ of the way from $A$ to $D = \left(\frac{13}3, 2\right)$.
:::

::: application Mass points in engineering
The rule "the balancing point divides the segment in the inverse ratio of the weights" is Archimedes' law of the lever. Engineers use the same weighted averages to find the centre of mass of a structure from the masses of its parts, and computer graphics uses them (as **barycentric coordinates**: weights at the three corners of a triangle) to place points inside the triangles of a 3D model and blend colours smoothly across them.
:::

::: history
Menelaus of Alexandria, who worked around 100 AD, stated the theorem now named after him in his *Sphaerica*, a book on triangles on the surface of a sphere, where it was a tool for astronomy; the version for flat triangles is used in its proof. Ceva's theorem is named after the Italian mathematician Giovanni Ceva, who published it in 1678 in a book on lines that cut each other. Historians have since found the theorem much earlier, in the eleventh-century work of al-Mu'taman ibn Hud, a king of Zaragoza in Islamic Spain who was also a mathematician.
:::

## Where this leads

Ceva's theorem proves the existence of many more triangle centres — the Nagel point in the exercises, the symmedian point of [[#ex-symmedian]] — and its trigonometric form is the natural tool when angles are known, as in [[olympiad-geometry-2/trig-and-coordinates]]. Menelaus is the standard way to prove collinearity by calculation; in [[olympiad-geometry-2/cyclic-quadrilaterals]] we prove a collinearity (the Simson line) by angles instead, and in [[olympiad-geometry-2/transformations-in-proofs]] the centres of homothety of three circles turn out to be collinear. Vectors give a third route to ratios along cevians ([[similarity-circles-vectors/vector-geometry]]).

::: summary
- The ratio lemma: $\frac{BD}{DC} = \frac{[ABD]}{[ADC]} = \frac{AB\sin\angle BAD}{AC\sin\angle DAC}$ ([[#lem-ratio]]); it contains both angle bisector theorems.
- Ceva: cevians to points on the sides are concurrent exactly when $\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = 1$ ([[#thm-ceva]]); in sines, [[#thm-trig-ceva]].
- Menelaus: points on the three side lines, one or three of them on extensions, are collinear exactly when the same product is $1$ ([[#thm-menelaus]]).
- Write the ratios going round the triangle, and always check the inside/outside condition.
- To find how cevians cut each other, apply Menelaus to a triangle with the cevian as a side; mass points give the same answers quickly.
- Consequences: the Gergonne point, the symmedian point ($BK : KC = c^2 : b^2$), the collinear feet of the external bisectors, the one-seventh triangle.
:::

## Exercises

::: exercise The third ratio {level=1 check="5/6"}
The cevians $AD$, $BE$, $CF$ of triangle $ABC$ are concurrent, with $\frac{BD}{DC} = \frac32$ and $\frac{CE}{EA} = \frac45$. Find $\frac{AF}{FB}$.
::: solution
By [[#thm-ceva]], $\frac32\cdot\frac45\cdot\frac{AF}{FB} = 1$, so $\frac{AF}{FB} = \frac{1}{6/5} = \frac56$.
:::
:::

::: exercise A transversal {level=1 check="2/3"}
A line meets the side $CA$ at $E$ with $\frac{CE}{EA} = \frac12$, the side $AB$ at $F$, and the extension of $BC$ beyond $C$ at $D$ with $\frac{BD}{DC} = 3$. Find $\frac{AF}{FB}$.
::: solution
By [[#thm-menelaus]], $3\cdot\frac12\cdot\frac{AF}{FB} = 1$, so $\frac{AF}{FB} = \frac23$. (One point, $D$, lies on an extension, as it must.)
:::
:::

::: exercise Mass points {level=2 check="4/3"}
In triangle $ABC$, $D$ is on $BC$ with $BD : DC = 3 : 1$ and $E$ is the midpoint of $CA$. The cevians $AD$ and $BE$ meet at $P$. Find $\frac{AP}{PD}$.
::: hint
Menelaus in triangle $ADC$ with the line $BPE$ — or weights $1$ at $B$ and $3$ at $C$.
:::
::: solution
**Idea:** as in [[#ex-cross]], the line $BPE$ cuts the triangle $ADC$.

$DB = \frac34 BC$, so $\frac{DB}{BC} = \frac34$, and $\frac{CE}{EA} = 1$. By [[#thm-menelaus]], $\frac34\cdot 1\cdot\frac{AP}{PD} = 1$, so $\frac{AP}{PD} = \frac43$.

With mass points: weights $1$ at $B$ and $3$ at $C$ balance at $D$ (the heavier $C$ is nearer); $E$ the midpoint of $CA$ needs $3$ at $A$. Then $D$ carries $4$, and $P$ balances $A$ (weight $3$) against $D$ (weight $4$), so $AP : PD = 4 : 3$.
:::
:::

::: exercise Altitudes by trigonometric Ceva {level=2}
Use [[#thm-trig-ceva]] to prove that the altitudes of an acute triangle are concurrent.
::: solution
**Idea:** the angles between an altitude and the sides are complements of the angles of the triangle.

Let $AD$ be the altitude from $A$. In the right-angled triangle $ABD$, $\angle BAD = 90^\circ - B$; in $ADC$, $\angle DAC = 90^\circ - C$. (The triangle is acute, so $D$ lies on the side $BC$.) In the same way $\angle CBE = 90^\circ - C$, $\angle EBA = 90^\circ - A$, $\angle ACF = 90^\circ - A$, $\angle FCB = 90^\circ - B$. The product in [[#eq-trig-ceva]] is
$$
\frac{\cos B}{\cos C}\cdot\frac{\cos C}{\cos A}\cdot\frac{\cos A}{\cos B} = 1,
$$
so the altitudes are concurrent.
:::
:::

::: exercise The Nagel point {level=2}
The excircle opposite $A$ touches $BC$ at $D'$; define $E'$ on $CA$ and $F'$ on $AB$ in the same way, using the excircles opposite $B$ and $C$. Prove that $AD'$, $BE'$, $CF'$ are concurrent.
::: hint
From [[olympiad-geometry-2/triangle-centres]]: $BD' = s - c$ and $CD' = s - b$.
:::
::: solution
**Idea:** the tangent lengths of the excircles make the Ceva product cancel, just as for the Gergonne point.

The tangent from $B$ to the $A$-excircle along the line $AB$ has length $s - c$ (the tangent from $A$ is $s$, and $AB = c$), and the tangents from $B$ are equal, so $BD' = s - c$; in the same way $CD' = s - b$. By the same reasoning for the other excircles, $CE' = s - a$, $E'A = s - c$, $AF' = s - b$, $F'B = s - a$. Hence
$$
\frac{BD'}{D'C}\cdot\frac{CE'}{E'A}\cdot\frac{AF'}{F'B} = \frac{s - c}{s - b}\cdot\frac{s - a}{s - c}\cdot\frac{s - b}{s - a} = 1,
$$
and the cevians are concurrent by [[#thm-ceva]]. Their common point is the **Nagel point**.
:::
:::

::: exercise Ratios add up {level=3}
The cevians $AD$, $BE$, $CF$ of triangle $ABC$ meet at a point $P$ inside it. Prove that
$$
\frac{PD}{AD} + \frac{PE}{BE} + \frac{PF}{CF} = 1.
$$
::: hint
$\frac{PD}{AD}$ is the ratio of the heights of triangles $PBC$ and $ABC$ over the base $BC$.
:::
::: solution
**Idea:** each fraction is an area ratio, and the three small triangles fill the big one.

The distances from $P$ and from $A$ to the line $BC$ are in the ratio $PD : AD$ (similar right-angled triangles with the common angle at $D$). The triangles $PBC$ and $ABC$ share the base $BC$, so $\frac{[PBC]}{[ABC]} = \frac{PD}{AD}$. In the same way $\frac{[PCA]}{[ABC]} = \frac{PE}{BE}$ and $\frac{[PAB]}{[ABC]} = \frac{PF}{CF}$. Adding, and using $[PBC] + [PCA] + [PAB] = [ABC]$, the sum is $1$.
:::
:::

::: exercise A smaller middle triangle {level=3 check="4/13"}
On the sides of triangle $ABC$ take $D$, $E$, $F$ with $BD = \frac14 BC$, $CE = \frac14 CA$, $AF = \frac14 AB$. What fraction of the area of $ABC$ is the triangle formed by $AD$, $BE$, $CF$?
::: hint
Follow [[#ex-routh]]: find $AP : PD$ where $P = AD \cap BE$.
:::
::: solution
**Idea:** the same three steps as [[#ex-routh]]: a Menelaus ratio, the area of one corner triangle, subtraction.

Let $P = AD \cap BE$. In triangle $ADC$ with the line $BPE$, $\frac{DB}{BC} = \frac14$ and $\frac{CE}{EA} = \frac13$, so $\frac14\cdot\frac13\cdot\frac{AP}{PD} = 1$ and $AP : PD = 12 : 1$, that is $AP = \frac{12}{13}AD$.

$[ABD] = \frac14[ABC]$, so $[ABP] = \frac{12}{13}\cdot\frac14[ABC] = \frac{3}{13}[ABC]$. By symmetry the other two corner triangles have the same area, and the middle triangle has area
$$
\left(1 - 3\cdot\tfrac{3}{13}\right)[ABC] = \tfrac{4}{13}[ABC].
$$
:::
:::

::: exercise Tangents at the corners {level=3}
In a triangle $ABC$ with three different side lengths, the tangent to the circumcircle at $A$ meets the line $BC$ at $T_A$; $T_B$ and $T_C$ are defined in the same way. Prove that $T_A$, $T_B$, $T_C$ are collinear.
::: hint
Show that $\frac{BT_A}{T_AC} = \frac{c^2}{b^2}$ using the alternate segment theorem ([[similarity-circles-vectors/circle-theorems]]) and a pair of similar triangles.
:::
::: solution
**Idea:** compute the three ratios with similar triangles, then use the converse of Menelaus.

Say $T_A$ lies beyond $C$ (if it lies beyond $B$, swap the roles of $B$ and $C$). The triangles $T_AAB$ and $T_ACA$ share the angle at $T_A$, and $\angle T_AAC = \angle ABC$ by the alternate segment theorem, that is, $\angle T_AAC = \angle T_ABA$. So $\triangle T_ACA \sim \triangle T_AAB$, and
$$
\frac{T_AC}{T_AA} = \frac{T_AA}{T_AB} = \frac{CA}{AB} = \frac bc.
$$
Multiplying the two equal ratios, $\frac{T_AC}{T_AB} = \frac{b^2}{c^2}$, that is $\frac{BT_A}{T_AC} = \frac{c^2}{b^2}$. In the same way $\frac{CT_B}{T_BA} = \frac{a^2}{c^2}$ and $\frac{AT_C}{T_CB} = \frac{b^2}{a^2}$. The product is $\frac{c^2}{b^2}\cdot\frac{a^2}{c^2}\cdot\frac{b^2}{a^2} = 1$.

Each $T$ lies outside its side: the tangent at $A$ touches the circle only at $A$, while the chord $BC$ lies inside the circle, so the tangent cannot cross the segment $BC$. All three points are on extensions, so they are collinear by [[#thm-menelaus]]. (The line is called the **Lemoine axis** of the triangle.)
:::
:::

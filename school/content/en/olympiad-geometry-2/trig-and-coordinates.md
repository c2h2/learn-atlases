Not every geometry problem gives way to a clever idea. Sometimes the right auxiliary line refuses to appear, and then there is another road: **compute**. Name the lengths and angles, use the sine and cosine rules, or put the figure on a coordinate grid, and grind out the answer. Olympiad students call this "bashing", and it is a perfectly honest method — many official solutions use it — as long as the computation is organised well and kept short.

This chapter collects the formulas that make computing in a triangle efficient: the extended sine rule, four formulas for the area, Stewart's theorem for the length of a cevian, and the distances between the centres. Then it shows how to choose coordinates so that a problem becomes a short calculation rather than a long one, and when computing is a good idea at all. The aim is not to replace geometric insight but to have a reliable second route: a computation can confirm a guess, finish off a problem whose synthetic part is done, or settle a configuration that resists every clever idea.

The notation is as before: sides $a$, $b$, $c$ opposite the angles $A$, $B$, $C$, semiperimeter $s$, area $[ABC]$, circumradius $R$, inradius $r$. The sine and cosine rules themselves are in [[trigonometry/sine-and-cosine-rules]].

## The extended sine rule

::: theorem Extended sine rule {#thm-sine-rule}
In every triangle,
$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R.
$$ {#eq-sine-rule}
:::

::: proof
Let $BB'$ be the diameter of the circumcircle through $B$. Then $\angle BCB' = 90^\circ$ (angle in a semicircle), so in the right-angled triangle $BCB'$, $BC = BB'\sin\angle BB'C = 2R\sin\angle BB'C$.

If $A$ is acute, $A$ and $B'$ are on the same side of $BC$, and $\angle BB'C = \angle BAC = A$ (same arc). If $A$ is obtuse, they are on opposite sides, $ABB'C$ is cyclic and $\angle BB'C = 180^\circ - A$, which has the same sine. If $A = 90^\circ$, $BC$ is itself a diameter and $a = 2R = 2R\sin 90^\circ$. In all cases $a = 2R\sin A$, and the same holds for the other sides.
:::

The point of the extended version is the $2R$: it connects the sides to the circumcircle, and lets us trade every side for a sine. A standard trick is to write $a = 2R\sin A$, $b = 2R\sin B$, $c = 2R\sin C$ and turn a statement about lengths into a trigonometric identity.

::: theorem Area formulas {#thm-area}
The area of triangle $ABC$ is
$$
[ABC] = \tfrac12 ab\sin C = \frac{abc}{4R} = rs = \sqrt{s(s - a)(s - b)(s - c)}.
$$ {#eq-area}
The last expression is **Heron's formula**.
:::

::: proof
The first formula is "half base times height": the height from $A$ to $BC$ is $b\sin C$. Substituting $\sin C = \frac{c}{2R}$ from [[#thm-sine-rule]] gives $\frac{abc}{4R}$. The formula $rs$ was proved in [[olympiad-geometry-1/circle-problems]] (cut the triangle into three triangles with apex $I$).

For Heron's formula, square the first one and use $\sin^2 C = 1 - \cos^2 C$ with the cosine rule $2ab\cos C = a^2 + b^2 - c^2$:
$$
16[ABC]^2 = 4a^2b^2\sin^2 C = 4a^2b^2 - (a^2 + b^2 - c^2)^2.
$$
This is a difference of two squares:
$$
\begin{aligned}
16[ABC]^2 &= \big(2ab - a^2 - b^2 + c^2\big)\big(2ab + a^2 + b^2 - c^2\big) \\
&= \big(c^2 - (a - b)^2\big)\big((a + b)^2 - c^2\big) \\
&= (c - a + b)(c + a - b)(a + b - c)(a + b + c).
\end{aligned}
$$
The four factors are $2(s - a)$, $2(s - b)$, $2(s - c)$ and $2s$, so $16[ABC]^2 = 16\,s(s - a)(s - b)(s - c)$.
:::

::: example Everything about the 5–6–7 triangle {#ex-567}
A triangle has sides $5$, $6$, $7$. Find its area, $r$ and $R$.
::: solution
**Idea:** Heron first; then the other area formulas give the radii.

$s = 9$, so $[ABC] = \sqrt{9\cdot 4\cdot 3\cdot 2} = \sqrt{216} = 6\sqrt6 \approx 14.70$.

$r = \dfrac{[ABC]}{s} = \dfrac{6\sqrt6}{9} = \dfrac{2\sqrt6}{3} \approx 1.633$, and
$$
R = \frac{abc}{4[ABC]} = \frac{210}{24\sqrt6} = \frac{35}{4\sqrt6} = \frac{35\sqrt6}{24} \approx 3.572.
$$
Check Euler's inequality: $R \approx 3.572 \ge 2r \approx 3.266$.
:::
:::

::: widget polygon
points: 0,0; 14,0; 5,12
lengths: true
angles: true
caption: The 13–14–15 triangle with corners $B = (0, 0)$, $C = (14, 0)$, $A = (5, 12)$. Check the extended sine rule: $\frac{14}{\sin 59.49^\circ} \approx \frac{13}{\sin 53.13^\circ} \approx \frac{15}{\sin 67.38^\circ} \approx 16.25 = 2R$. Drag $A$ to $(7, 12)$ or $(2, 6)$ and compute the three ratios again: they always agree, and each equals the diameter of the circle through the corners.
:::

::: quiz
A triangle has $a = 12$ and $A = 30^\circ$. What is its circumradius?
- [ ] $6$
- [x] $12$
- [ ] $24$
- [ ] It depends on the other angles
::: solution
$2R = \frac{a}{\sin A} = \frac{12}{1/2} = 24$, so $R = 12$. The other angles do not matter: every triangle with a side $12$ opposite an angle of $30^\circ$ fits in the same circle.
:::
:::

## Stewart's theorem

::: theorem Stewart's theorem {#thm-stewart}
Let $D$ be a point of the side $BC$ with $BD = m$ and $DC = n$ (so $a = m + n$), and let $AD = d$. Then
$$
b^2 m + c^2 n = a\,(d^2 + mn).
$$ {#eq-stewart}
:::

::: proof
Let $\theta = \angle ADB$; then $\angle ADC = 180^\circ - \theta$, whose cosine is $-\cos\theta$. The cosine rule in triangles $ABD$ and $ADC$ gives
$$
c^2 = d^2 + m^2 - 2dm\cos\theta, \qquad b^2 = d^2 + n^2 + 2dn\cos\theta.
$$
Multiply the first equation by $n$ and the second by $m$, and add: the cosine terms cancel, and
$$
c^2 n + b^2 m = d^2(m + n) + mn(m + n) = a(d^2 + mn).
$$
:::

::: corollary Length of a median {#cor-median}
The median from $A$ has length $m_a$ with
$$
m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}.
$$ {#eq-median}
:::

::: proof
Put $m = n = \frac a2$ in [[#eq-stewart]]: $\frac a2(b^2 + c^2) = a\left(m_a^2 + \frac{a^2}{4}\right)$. Divide by $a$ and rearrange.
:::

::: example A cevian and a median {#ex-stewart}
In triangle $ABC$, $AB = 6$, $AC = 8$, $BC = 7$, and $D$ is on $BC$ with $BD = 3$. Find $AD$ and the length of the median from $A$.
::: solution
**Idea:** substitute into [[#eq-stewart]] and [[#eq-median]] — taking care that $b^2$ is multiplied by $m = BD$, the piece of $BC$ that does not touch the side $b = CA$.

Here $b = 8$, $c = 6$, $a = 7$, $m = 3$, $n = 4$:
$$
64\cdot 3 + 36\cdot 4 = 7(d^2 + 12), \qquad 336 = 7d^2 + 84, \qquad d^2 = 36, \qquad AD = 6.
$$
The median: $m_a^2 = \dfrac{2\cdot 64 + 2\cdot 36 - 49}{4} = \dfrac{151}{4}$, so $m_a = \dfrac{\sqrt{151}}{2} \approx 6.14$.
:::
:::

::: warning Which piece goes with which side?
In Stewart's theorem each side is multiplied by the piece of $BC$ **not** touching it: $b = CA$ (which ends at $C$) is multiplied by $m = BD$ (which ends at $B$), and $c = AB$ by $n = DC$. If you swap them you get a wrong answer that looks plausible. A quick check: when $D = B$ ($m = 0$, $n = a$, $d = c$) the formula must become $c^2 a = a\cdot c^2$ — and it does only with the right pairing.
:::

## Trigonometric computations

Two habits make trigonometric calculations in a triangle short. First, **name the angles, not the lengths**: once the angles are known, every length is $2R$ times a sine, and the sine rule does the rest. Second, **split lengths at the points of contact**: the tangent lengths from the corners to the incircle are $r\cot\frac A2$, $r\cot\frac B2$, $r\cot\frac C2$, because the incentre sees each corner along the angle bisector (in the right-angled triangle formed by $A$, $I$ and a point of contact, the angle at $A$ is $\frac A2$ and the side opposite it is $r$).

::: example The golden triangle {#ex-golden}
In triangle $ABC$, $AB = AC = 1$ and $\angle A = 36^\circ$. The bisector of the angle $B$ meets $AC$ at $D$. Prove that $AD = BD = BC$, find $BC$, and deduce the exact value of $\cos 36^\circ$.
::: solution
**Idea:** angle chasing gives two isosceles triangles; the angle bisector theorem gives an equation; the sine rule turns the answer into a cosine.

The base angles are $\angle B = \angle C = \frac12(180^\circ - 36^\circ) = 72^\circ$, so $\angle ABD = \angle DBC = 36^\circ$.

- In triangle $ABD$, $\angle BAD = \angle ABD = 36^\circ$, so $AD = BD$.
- In triangle $BDC$, $\angle BDC = 180^\circ - 36^\circ - 72^\circ = 72^\circ = \angle BCD$, so $BD = BC$.

Let $BC = x$. Then $AD = x$ and $DC = 1 - x$, and the angle bisector theorem in triangle $ABC$ gives $\frac{AD}{DC} = \frac{AB}{BC}$:
$$
\frac{x}{1 - x} = \frac1x, \qquad x^2 + x - 1 = 0, \qquad x = \frac{\sqrt5 - 1}{2} \approx 0.618.
$$
The sine rule in triangle $ABC$ gives $\frac{x}{\sin 36^\circ} = \frac{1}{\sin 72^\circ} = \frac{1}{2\sin 36^\circ\cos 36^\circ}$, so $x = \frac{1}{2\cos 36^\circ}$ and
$$
\cos 36^\circ = \frac{1}{2x} = \frac{1}{\sqrt5 - 1} = \frac{\sqrt5 + 1}{4} \approx 0.809.
$$
:::
:::

::: example The inradius in terms of the angles {#ex-inradius}
Prove that $r = 4R\sin\frac A2\sin\frac B2\sin\frac C2$, and check it for an equilateral triangle.
::: solution
**Idea:** compute the side $a$ twice — once from the tangent lengths, once from the sine rule.

Let the incircle touch $BC$ at $D$. The tangent lengths are $BD = r\cot\frac B2$ and $DC = r\cot\frac C2$, so
$$
a = r\left(\cot\tfrac B2 + \cot\tfrac C2\right) = r\cdot\frac{\sin\left(\frac B2 + \frac C2\right)}{\sin\frac B2\sin\frac C2} = r\cdot\frac{\cos\frac A2}{\sin\frac B2\sin\frac C2},
$$
using $\cot x + \cot y = \frac{\cos x\sin y + \cos y\sin x}{\sin x\sin y} = \frac{\sin(x + y)}{\sin x\sin y}$ and $\frac B2 + \frac C2 = 90^\circ - \frac A2$. On the other hand, $a = 2R\sin A = 4R\sin\frac A2\cos\frac A2$ by [[#thm-sine-rule]] and the double-angle formula. Equating the two expressions and cancelling $\cos\frac A2$ gives $r = 4R\sin\frac A2\sin\frac B2\sin\frac C2$.

For an equilateral triangle each half-angle is $30^\circ$, so $r = 4R\cdot\frac18 = \frac R2$ — the case of equality in Euler's inequality $R \ge 2r$.
:::
:::

## Distances between the centres

::: proposition The orthocentre in numbers {#prop-oh}
In every triangle, the distance from $A$ to the orthocentre and the distance between the circumcentre and the orthocentre are
$$
AH = 2R\,\lvert\cos A\rvert, \qquad OH^2 = 9R^2 - (a^2 + b^2 + c^2).
$$ {#eq-oh}
:::

::: proof
Put the origin at $O$, so $\lvert\mathbf a\rvert = \lvert\mathbf b\rvert = \lvert\mathbf c\rvert = R$ and $\mathbf h = \mathbf a + \mathbf b + \mathbf c$ ([[olympiad-geometry-2/triangle-centres]]).

For $AH$: $AH = \lvert\mathbf b + \mathbf c\rvert = 2\,OM_a$, where $M_a$ is the midpoint of $BC$. The central angle $\angle BOC$ is $2A$ (or $360^\circ - 2A$), so in the right-angled triangle $OM_aB$ the angle at $O$ is $A$ or $180^\circ - A$, and $OM_a = R\lvert\cos A\rvert$.

For $OH$: from $c^2 = \lvert\mathbf a - \mathbf b\rvert^2 = 2R^2 - 2\,\mathbf a\cdot\mathbf b$ we get $\mathbf a\cdot\mathbf b = R^2 - \frac12 c^2$, and similarly for the other pairs. Then
$$
OH^2 = \lvert\mathbf a + \mathbf b + \mathbf c\rvert^2 = 3R^2 + 2(\mathbf a\cdot\mathbf b + \mathbf b\cdot\mathbf c + \mathbf c\cdot\mathbf a) = 3R^2 + 6R^2 - (a^2 + b^2 + c^2).
$$
:::

::: example Checking with coordinates {#ex-check}
For the 13–14–15 triangle with $B = (0, 0)$, $C = (14, 0)$, $A = (5, 12)$, find $O$ and $H$ by coordinates, and check [[#eq-oh]].
::: solution
**Idea:** two independent computations must agree — a good habit after any bash.

*By coordinates.* $O$ is on $x = 7$; $OB^2 = OA^2$ gives $49 + y^2 = 4 + (y - 12)^2$, so $24y = 99$ and $O = \left(7, \frac{33}{8}\right)$. $H$ is on the altitude $x = 5$ from $A$; the altitude from $B$ is perpendicular to $AC$, whose direction is $(9, -12)$, so it is the line $9x - 12y = 0$, and at $x = 5$, $y = \frac{15}{4}$: $H = \left(5, \frac{15}{4}\right)$. Then
$$
OH^2 = 2^2 + \left(\tfrac{33}{8} - \tfrac{30}{8}\right)^2 = 4 + \tfrac{9}{64} = \tfrac{265}{64}.
$$
*By the formula.* $R = \frac{65}{8}$, so $9R^2 = \frac{38025}{64}$, and $a^2 + b^2 + c^2 = 196 + 225 + 169 = 590 = \frac{37760}{64}$. The difference is $\frac{265}{64}$. 

And $AH = 12 - \frac{15}{4} = \frac{33}{4}$, while $2R\cos A = 2\cdot\frac{65}{8}\cdot\frac{33}{65} = \frac{33}{4}$, using $\cos A = \frac{b^2 + c^2 - a^2}{2bc} = \frac{198}{390} = \frac{33}{65}$.
:::
:::

## Choosing coordinates

Coordinates turn geometry into algebra, and the work needed depends almost entirely on where you put the axes. Some rules of thumb:

- Put the most important point at the **origin** and the most important line on an **axis**. For a triangle, a common choice is $B = (0, 0)$, $C = (a, 0)$, $A = (p, q)$; for a figure with a right angle, put the axes along its arms.
- Use **symmetry**: if the figure is symmetric about a line, make that line the $y$-axis, so points come in pairs $(\pm x, y)$.
- Choose a convenient **scale**: if only ratios matter, take a side of length $1$, $2$ or $6$ to avoid fractions.
- Keep the unknowns few, and write lines as $y = mx + k$ only when they cannot be vertical.
- **Vectors** are often better than coordinates: with the origin at the circumcentre, the corners have equal lengths and $\mathbf h = \mathbf a + \mathbf b + \mathbf c$, as we saw.

The useful formulas are the distance formula, the section formula (the point dividing $PQ$ in the ratio $\lambda : \mu$ is $\frac{\mu P + \lambda Q}{\lambda + \mu}$), the dot product test for perpendicular lines, and the area of a triangle with corners at the origin, $(x_1, y_1)$ and $(x_2, y_2)$, which is $\frac12\lvert x_1y_2 - x_2y_1\rvert$.

::: example A square and a perpendicular {#ex-square}
$ABCD$ is a square, $M$ is the midpoint of $CD$, and $P$ is the foot of the perpendicular from $D$ to the line $AM$. Prove that $BP = AB$.
::: solution
**Idea:** put the square on the grid with side $2$, so the midpoint has whole-number coordinates.

Let $A = (0, 0)$, $B = (2, 0)$, $C = (2, 2)$, $D = (0, 2)$, so $M = (1, 2)$ and the line $AM$ is $y = 2x$, with direction $(1, 2)$. The foot of the perpendicular from $D$ is the projection of $\overrightarrow{AD} = (0, 2)$ onto this direction:
$$
P = \frac{(0, 2)\cdot(1, 2)}{(1, 2)\cdot(1, 2)}(1, 2) = \frac45(1, 2) = \left(\tfrac45, \tfrac85\right).
$$
Then $BP^2 = \left(2 - \frac45\right)^2 + \left(\frac85\right)^2 = \frac{36}{25} + \frac{64}{25} = 4$, so $BP = 2 = AB$.

(A synthetic proof exists — $P$ lies on the circle with diameter $AD$; try to find it — but the coordinate proof needs no idea at all, only a good choice of axes.)
:::
:::

::: example The British flag theorem {#ex-flag}
$ABCD$ is a rectangle and $P$ is any point of the plane. Prove that $PA^2 + PC^2 = PB^2 + PD^2$.
::: solution
**Idea:** axes along two sides of the rectangle; then each square is a sum of two squares of differences.

Let $A = (0, 0)$, $B = (w, 0)$, $C = (w, h)$, $D = (0, h)$ and $P = (x, y)$. Then
$$
\begin{aligned}
PA^2 + PC^2 &= x^2 + y^2 + (x - w)^2 + (y - h)^2, \\
PB^2 + PD^2 &= (x - w)^2 + y^2 + x^2 + (y - h)^2.
\end{aligned}
$$
The two right sides contain exactly the same four terms. (The name comes from the picture of the four segments from $P$, which looks like the diagonal crosses of a flag.)
:::
:::

::: example A circle of Apollonius {#ex-apollonius}
Points $A$ and $B$ are $3$ apart. Find the set of points $P$ with $PA = 2\,PB$.
::: solution
**Idea:** put $A$ at the origin and $B$ on the $x$-axis; square the condition so that no square roots remain.

Let $A = (0, 0)$, $B = (3, 0)$, $P = (x, y)$. The condition $PA^2 = 4\,PB^2$ reads
$$
x^2 + y^2 = 4\big((x - 3)^2 + y^2\big) \iff 3x^2 + 3y^2 - 24x + 36 = 0 \iff (x - 4)^2 + y^2 = 4.
$$
The set is the circle with centre $(4, 0)$ and radius $2$. It crosses the line $AB$ at $(2, 0)$, which divides $AB$ internally in the ratio $2 : 1$, and at $(6, 0)$, which divides it externally in the same ratio — the feet of the internal and external bisectors of the angle $APB$, by the two angle bisector theorems. For any ratio other than $1$ the set is such a circle (a **circle of Apollonius**); for the ratio $1$ it is the perpendicular bisector of $AB$.
:::
:::

::: remark When to compute
A computation is a good choice when the problem is about a *specific* configuration with few free parameters (a square, a triangle with given angles, a point defined by a ratio), and a poor choice when it involves several circles meeting at points that are defined by other circles: then the coordinates become roots of equations, and the algebra explodes. A useful compromise is to do the synthetic part first — find which points are concyclic, which triangles similar — and compute only the last step. Whatever you do, check the result on one concrete example before writing it up.
:::

::: widget plot
f: 0.5*a*b*sin(x)
sliders: a=5:1:8:0.5; b=6:1:8:0.5
x: 0, pi
y: 0, 33
piticks: true
points: 1.5708, 15
labels: area $\frac12 ab\sin C$
caption: The area of a triangle with two sides $a$ and $b$ as a function of the angle $C$ between them (in radians). It is largest — equal to $\frac12 ab$ — when $C = \frac\pi2$; the marked point is the maximum $15$ for $a = 5$, $b = 6$. Triangles with angles $C$ and $\pi - C$ have the same area.
:::

::: application Surveying by triangles
Before satellites, maps were made by **triangulation**: surveyors measured one base line very accurately and then only angles, computing every other distance with the sine rule. The Great Trigonometrical Survey of India in the nineteenth century measured whole chains of triangles across the subcontinent this way, and its computations established the height of the highest mountains in the Himalayas. Heron's formula is still used to compute the area of a field from the three side lengths of the triangles it is divided into.
:::

::: history
Heron of Alexandria gave his formula for the area of a triangle from its three sides in his *Metrica* (first century AD), with a numerical example. The Chinese mathematician Qin Jiushao gave an equivalent formula, his "three sides" rule, in his *Mathematical Treatise in Nine Sections* of 1247. Coordinate geometry was created by René Descartes and Pierre de Fermat in the seventeenth century; Descartes' *La Géométrie* appeared in 1637. Matthew Stewart, a Scottish mathematician, published the theorem now named after him in 1746.
:::

## Where this leads

Computation is the safety net under every olympiad geometry problem; [[olympiad-geometry-2/geometry-problem-solving]] discusses when to bash and when to look for an idea, and solves one famous angle problem with the sine rule. Trigonometric identities used in such calculations are in [[trigonometry/trig-identities]] and [[trigonometry/addition-formulae]]. Beyond this course, **complex numbers** ([[olympiad-algebra-2/complex-numbers-and-roots-of-unity]]) and **barycentric coordinates** (weights at the corners, as in mass points) are the most powerful coordinate systems for triangle geometry.

::: summary
- Extended sine rule: $\frac{a}{\sin A} = 2R$ ([[#thm-sine-rule]]).
- Area: $\frac12 ab\sin C = \frac{abc}{4R} = rs = \sqrt{s(s - a)(s - b)(s - c)}$ ([[#thm-area]]).
- Stewart: $b^2m + c^2n = a(d^2 + mn)$, each side times the piece away from it ([[#thm-stewart]]); median $m_a^2 = \frac14(2b^2 + 2c^2 - a^2)$ ([[#cor-median]]).
- Name the angles: the golden triangle gives $\cos 36^\circ = \frac{\sqrt5 + 1}{4}$ ([[#ex-golden]]), and $r = 4R\sin\frac A2\sin\frac B2\sin\frac C2$ ([[#ex-inradius]]).
- $AH = 2R\lvert\cos A\rvert$ and $OH^2 = 9R^2 - (a^2 + b^2 + c^2)$ ([[#prop-oh]]).
- In coordinates: important point at the origin, important line on an axis, use symmetry and a convenient scale; check a bash with a second method.
:::

## Exercises

::: exercise A circumradius {level=1 check="10"}
A triangle has a side $10$ opposite an angle of $30^\circ$. Find its circumradius.
::: solution
$2R = \frac{10}{\sin 30^\circ} = 20$, so $R = 10$ ([[#thm-sine-rule]]).
:::
:::

::: exercise Heron {level=1 check="12"}
Find the area of the triangle with sides $5$, $5$, $6$.
::: solution
$s = 8$, so the area is $\sqrt{8\cdot 3\cdot 3\cdot 2} = \sqrt{144} = 12$. (Check: the altitude to the side $6$ is $\sqrt{25 - 9} = 4$, and $\frac12\cdot 6\cdot 4 = 12$.)
:::
:::

::: exercise A median {level=2 check="7"}
A triangle has $BC = 8$, $CA = 7$, $AB = 9$. Find the length of the median from $A$.
::: solution
By [[#eq-median]], $m_a^2 = \frac{2\cdot 49 + 2\cdot 81 - 64}{4} = \frac{196}{4} = 49$, so $m_a = 7$.
:::
:::

::: exercise A cevian {level=2 check="5"}
In triangle $ABC$, $BC = 6$, $CA = 7$, $AB = 5$, and $D$ is on $BC$ with $BD = 2$. Find $AD$.
::: solution
**Idea:** Stewart, pairing each side with the piece away from it.

$b = 7$ goes with $m = BD = 2$, and $c = 5$ with $n = DC = 4$: $49\cdot 2 + 25\cdot 4 = 6(d^2 + 8)$, that is $198 = 6d^2 + 48$, so $d^2 = 25$ and $AD = 5$.
:::
:::

::: exercise From $O$ to $H$ {level=2 check="5/2"}
A right-angled triangle has sides $3$, $4$, $5$. Use [[#eq-oh]] to find $OH$, and explain the answer geometrically.
::: solution
$R = \frac52$, so $OH^2 = 9\cdot\frac{25}{4} - (9 + 16 + 25) = \frac{225}{4} - 50 = \frac{25}{4}$ and $OH = \frac52$.

Geometrically: $O$ is the midpoint of the hypotenuse and $H$ is the corner with the right angle, and the midpoint of the hypotenuse is at distance $R = \frac52$ from all three corners.
:::
:::

::: exercise Another circle of Apollonius {level=2 check="3"}
Points $A$ and $B$ are $8$ apart. The points $P$ with $PA = 3\,PB$ form a circle. Find its radius.
::: hint
Follow [[#ex-apollonius]] with $A = (0, 0)$ and $B = (8, 0)$.
:::
::: solution
**Idea:** square the condition and complete the square.

With $P = (x, y)$: $x^2 + y^2 = 9\big((x - 8)^2 + y^2\big)$, that is $8x^2 + 8y^2 - 144x + 576 = 0$, or $x^2 + y^2 - 18x + 72 = 0$. Completing the square, $(x - 9)^2 + y^2 = 9$: a circle with centre $(9, 0)$ and radius $3$.

Check with the two points on the line $AB$: they divide $AB$ in the ratio $3 : 1$ internally and externally, at $x = 6$ and $x = 12$, and the circle on the segment between them as diameter has centre $9$ and radius $3$.
:::
:::

::: exercise Length of an angle bisector {level=3}
The bisector of the angle $A$ meets $BC$ at $D$. Prove that
$$
AD^2 = bc\left(1 - \frac{a^2}{(b + c)^2}\right).
$$
::: hint
By the angle bisector theorem, $BD = \frac{ac}{b + c}$ and $DC = \frac{ab}{b + c}$. Put these into Stewart's theorem.
:::
::: solution
**Idea:** Stewart with the pieces given by the angle bisector theorem.

With $m = \frac{ac}{b + c}$ and $n = \frac{ab}{b + c}$, [[#eq-stewart]] reads
$$
b^2\cdot\frac{ac}{b + c} + c^2\cdot\frac{ab}{b + c} = a\left(d^2 + \frac{a^2bc}{(b + c)^2}\right).
$$
The left side is $\frac{abc(b + c)}{b + c} = abc$. Dividing by $a$: $bc = d^2 + \frac{a^2bc}{(b + c)^2}$, so $d^2 = bc\left(1 - \frac{a^2}{(b + c)^2}\right)$.
:::
:::

::: exercise Perpendicular medians {level=3}
Prove that the medians from $A$ and $B$ of triangle $ABC$ are perpendicular if and only if $a^2 + b^2 = 5c^2$.
::: hint
They meet at the centroid $G$, with $GA = \frac23 m_a$ and $GB = \frac23 m_b$. When is the angle $AGB$ a right angle?
:::
::: solution
**Idea:** the right angle would be at $G$ in the triangle $ABG$, so use Pythagoras and its converse, with the median formula.

The medians are perpendicular exactly when $\angle AGB = 90^\circ$, which by Pythagoras' theorem and its converse happens exactly when $GA^2 + GB^2 = AB^2$, that is $\frac49(m_a^2 + m_b^2) = c^2$. By [[#eq-median]],
$$
m_a^2 + m_b^2 = \frac{2b^2 + 2c^2 - a^2 + 2a^2 + 2c^2 - b^2}{4} = \frac{a^2 + b^2 + 4c^2}{4}.
$$
So the condition is $\frac{a^2 + b^2 + 4c^2}{9} = c^2$, that is $a^2 + b^2 = 5c^2$.
:::
:::

::: exercise A circle through three points of a square {level=3 check="13*sqrt(5)/8"}
$ABCD$ is a square of side $6$, $E$ is the midpoint of $AB$, and $F$ is the point of $BC$ with $BF = 2$. Find the radius of the circle through $D$, $E$, $F$.
::: hint
Find the three side lengths and the area of $DEF$, then use $[DEF] = \frac{xyz}{4R}$.
:::
::: solution
**Idea:** coordinates for the lengths and the area, then the area formula for $R$.

Take $A = (0, 0)$, $B = (6, 0)$, $C = (6, 6)$, $D = (0, 6)$, so $E = (3, 0)$ and $F = (6, 2)$. Then
$$
DE = \sqrt{9 + 36} = \sqrt{45}, \quad EF = \sqrt{9 + 4} = \sqrt{13}, \quad FD = \sqrt{36 + 16} = \sqrt{52}.
$$
With $\overrightarrow{DE} = (3, -6)$ and $\overrightarrow{DF} = (6, -4)$, the area is $\frac12\lvert 3\cdot(-4) - (-6)\cdot 6\rvert = \frac12\cdot 24 = 12$. By [[#eq-area]],
$$
R = \frac{\sqrt{45}\cdot\sqrt{13}\cdot\sqrt{52}}{4\cdot 12} = \frac{\sqrt{45\cdot 13\cdot 52}}{48} = \frac{\sqrt{13^2\cdot 180}}{48} = \frac{13\cdot 6\sqrt5}{48} = \frac{13\sqrt5}{8} \approx 3.63.
$$
:::
:::

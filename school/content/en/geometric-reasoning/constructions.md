Suppose you need to find the exact middle of a plank, or draw a line at exactly $90°$ to a wall on a plan, and all you have is a straight edge and a pair of compasses — no ruler markings, no protractor. It sounds impossible, but it is not. The ancient Greeks made a game of it: which shapes can be drawn **exactly** with only these two tools? Their answers are still the standard methods taught in schools and used in technical drawing, and each one comes with a reason why it works.

In this lesson you will construct triangles from given measurements, bisect line segments and angles, draw perpendiculars and special angles, and see why each method is exact. You will need the angle facts from [[geometric-reasoning/parallel-lines]] and the parts of a circle (centre, radius, arc) from [[angles-and-shapes/circles]].

## The tools and the rules {#sec-tools}

::: definition Construction {#def-construction}
A **construction** is an accurate drawing made with a straight edge (used only to draw straight lines through two points) and a pair of **compasses** (used to draw a circle or an arc with a given centre through a given point, or with a radius copied from a given length). The **construction lines** — arcs and extra lines — are left on the drawing to show the method.
:::

At school you may also use a ruler's markings to measure a given length, and a protractor when a question asks you to draw an angle of a given size. But the bisectors and perpendiculars in this lesson are drawn with compasses, because then they are exact in principle, not only as accurate as a protractor reading.

The key fact behind every compasses construction is this: **every point on an arc is the same distance from its centre**. When two arcs cross, the crossing point is at a known distance from two centres at once. That is what lets compasses fix a point exactly.

::: warning Leave the arcs, and open the compasses wide enough
Never rub out construction arcs: they are the evidence of your method, and without them a correct-looking line gets no credit. When two arcs from different centres must cross, the radius has to be large enough — for the perpendicular bisector of $AB$, more than half of $AB$. If the arcs do not meet, open the compasses wider.
:::

## Constructing triangles {#sec-triangles}

A triangle is fixed by three suitable measurements. How you draw it depends on what you know.

**Three sides (SSS).** To draw a triangle with sides $7$ cm, $5$ cm and $6$ cm:

1. Draw the longest side $AB = 7$ cm with a ruler.
2. Open the compasses to $5$ cm; with the point at $A$, draw an arc above $AB$.
3. Open the compasses to $6$ cm; with the point at $B$, draw an arc crossing the first arc. Call the crossing point $C$.
4. Join $AC$ and $BC$.

$C$ is on the first arc, so $AC = 5$ cm; it is on the second arc, so $BC = 6$ cm. The triangle is exact.

**Two sides and the angle between them (SAS).** Draw one side, measure the angle at one end with a protractor, draw the second side along that arm at the right length, and join up.

**Two angles and the side between them (ASA).** Draw the side, draw the two angles at its ends, and extend the arms until they meet.

Not every three lengths make a triangle. With sides $2$ cm, $3$ cm and $7$ cm the two arcs never meet: $2$ and $3$ together cannot reach across $7$.

::: theorem Triangle inequality {#thm-triangle-ineq}
Three lengths $a \le b \le c$ are the sides of a triangle exactly when $c < a + b$: the longest side is shorter than the other two together.
:::

::: proof
Put the longest side $AB = c$ and draw a circle of radius $a$ about $A$ and a circle of radius $b$ about $B$. A third corner $C$ must lie on both circles.

If $a + b < c$, every point of the first circle is within $a$ of $A$ and every point of the second is within $b$ of $B$; a point on both would give a path $A \to C \to B$ of length $a + b < c$, shorter than the straight line from $A$ to $B$, which is impossible. So the circles do not meet. If $a + b = c$, the circles touch at one point on the segment $AB$ itself, and the "triangle" is flat. If $a + b > c$ (and $c \ge b \ge a$, so also $b < a + c$), the circles cross at two points, one on each side of $AB$, and either gives a triangle.
:::

::: widget plot
f: sqrt(b^2 - x^2); sqrt(a^2 - (x - 6)^2)
sliders: b=5:1:9:0.1; a=4:1:9:0.1
x: -2, 10
y: -1, 9
equal: true
points: 0,0; 6,0
labels: arc of radius $b$ about $A$; arc of radius $a$ about $B$
caption: The base $AB$ is $6$ units long, with $A$ at the origin and $B$ at $(6, 0)$. The two arcs are the possible places for the third corner $C$. Change $a$ and $b$: the arcs cross, and give a triangle, only when $a + b > 6$ (and each of $a$, $b$ is less than $6$ plus the other). Try $a = 2$, $b = 3$.
:::

::: example Which triangles exist? {#ex-which-exist}
Which of these sets of lengths can be the sides of a triangle? (a) $4$ cm, $5$ cm, $8$ cm; (b) $3$ cm, $4$ cm, $8$ cm; (c) $5$ cm, $5$ cm, $10$ cm.
::: solution
Compare the longest side with the sum of the other two ([[#thm-triangle-ineq]]).

(a) $8 < 4 + 5 = 9$: yes, a triangle exists.

(b) $8 > 3 + 4 = 7$: no, the two short sides cannot reach.

(c) $10 = 5 + 5$: no — the arcs touch on the base line and the "triangle" is flat.
:::
:::

## The perpendicular bisector {#sec-perp-bisector}

::: definition Perpendicular bisector {#def-perp-bisector}
The **perpendicular bisector** of a line segment $AB$ is the line that passes through the midpoint of $AB$ and is perpendicular (at $90°$) to $AB$.
:::

**Construction.**

1. Open the compasses to more than half of $AB$.
2. With the point at $A$, draw arcs above and below $AB$.
3. Without changing the radius, put the point at $B$ and draw arcs crossing the first two. Call the crossing points $P$ and $Q$.
4. Draw the straight line through $P$ and $Q$. It is the perpendicular bisector of $AB$; it crosses $AB$ at the midpoint $M$.

Why does this work? Because $P$ and $Q$ are each the same distance from $A$ as from $B$. The proof uses congruent triangles, which have the same shape and size; the facts we need (SSS and SAS) are proved in [[geometric-reasoning/congruence]].

::: theorem Perpendicular bisector construction {#thm-perp-bisector}
In the construction above, the line $PQ$ crosses $AB$ at its midpoint $M$ and at right angles.
:::

::: proof
All four lengths $PA$, $PB$, $QA$, $QB$ equal the radius $r$ of the compasses.

Triangles $APQ$ and $BPQ$ have $AP = BP$, $AQ = BQ$ and the side $PQ$ in common, so they are congruent (SSS). Hence $\angle APQ = \angle BPQ$: the line $PQ$ bisects the angle at $P$.

Now look at triangles $APM$ and $BPM$. They have $AP = BP$, the common side $PM$, and the equal angles $\angle APM = \angle BPM$ between those sides, so they are congruent (SAS). Hence $AM = BM$, so $M$ is the midpoint, and $\angle AMP = \angle BMP$. These two angles lie on the straight line $AB$, so they add up to $180°$, and each is $90°$.
:::

The same argument shows something stronger, which we use in [[geometric-reasoning/loci]]: **every point on the perpendicular bisector of $AB$ is the same distance from $A$ as from $B$**, and no other point is.

::: widget plot
f: sqrt(r^2 - (x + 3)^2); -sqrt(r^2 - (x + 3)^2); sqrt(r^2 - (x - 3)^2); -sqrt(r^2 - (x - 3)^2)
sliders: r=4:2:7:0.1
x: -8, 8
y: -7, 7
equal: true
points: -3,0; 3,0
vlines: 0
labels: arc about $A$ (top); arc about $A$ (bottom); arc about $B$ (top); arc about $B$ (bottom)
caption: $A = (-3, 0)$ and $B = (3, 0)$, so $AB = 6$. Circles of the same radius $r$ about $A$ and $B$ cross on the vertical line $x = 0$, the perpendicular bisector, whatever $r$ is. Make $r$ smaller than $3$, half of $AB$: the circles no longer meet, which is why the compasses must be opened wider than half the segment.
:::

::: quiz
In the perpendicular bisector construction for a segment $AB$ of length $8$ cm, which compasses radius will **not** work?
- [ ] $5$ cm
- [x] $3$ cm
- [ ] $6$ cm
- [ ] $7.5$ cm
::: solution
The radius must be more than half of $AB$, that is, more than $4$ cm. Arcs of radius $3$ cm about $A$ and $B$ do not meet.
:::
:::

## The angle bisector {#sec-angle-bisector}

::: definition Angle bisector {#def-angle-bisector}
The **bisector** of an angle is the line through its vertex that splits it into two equal angles.
:::

**Construction** for the angle at a vertex $O$:

1. With the point at $O$, draw an arc crossing both arms, at $A$ and $B$.
2. With the point at $A$, draw an arc inside the angle. With the same radius and the point at $B$, draw an arc crossing it at $C$.
3. Draw the line $OC$. It bisects the angle.

::: theorem Angle bisector construction {#thm-angle-bisector}
In the construction above, $\angle AOC = \angle BOC$.
:::

::: proof
$OA = OB$ (radii of the first arc), $AC = BC$ (the second and third arcs have the same radius), and $OC$ is common to triangles $OAC$ and $OBC$. So the triangles are congruent (SSS), and their corresponding angles at $O$ are equal: $\angle AOC = \angle BOC$.
:::

The quadrilateral $OACB$ is a kite, and the bisector is its line of symmetry. That is another way to see why the method works.

## Perpendiculars and special angles {#sec-perpendiculars}

**Perpendicular from a point $P$ to a line.** With centre $P$ draw an arc crossing the line at $A$ and $B$. Then $PA = PB$, so $P$ is on the perpendicular bisector of $AB$: construct that bisector, and it passes through $P$. The perpendicular from $P$ meets the line at the point of the line **nearest** to $P$, so its length is the shortest distance from $P$ to the line.

**Perpendicular at a point $P$ on a line.** With centre $P$ mark two points $A$ and $B$ on the line, the same distance from $P$ on either side. Construct the perpendicular bisector of $AB$; it passes through $P$, because $P$ is the midpoint. (Equivalently: bisect the straight angle $APB$ of $180°$.)

**An angle of $60°$.** Draw a line and a point $O$ on it. With centre $O$ draw an arc crossing the line at $A$. With the same radius and centre $A$, draw an arc crossing the first arc at $B$. Then $OA = OB = AB$, so triangle $OAB$ is equilateral, and $\angle AOB = 60°$.

Bisecting gives more angles: $60°$ bisected is $30°$, and again $15°$; the perpendicular gives $90°$, bisected $45°$. Adding constructed angles side by side gives others, such as $90° + 30° = 120°$ or $60° + 15° = 75°$.

::: example Constructing 45° {#ex-45}
Describe how to construct an angle of $45°$ at a point $P$ on a line, and explain why it is exact.
::: solution
1. Construct the perpendicular to the line at $P$, as above. This makes an angle of $90°$ at $P$, exact because it comes from a perpendicular bisector ([[#thm-perp-bisector]]).
2. Bisect this right angle with the angle bisector construction. Each half is $\frac{90°}{2} = 45°$, exactly ([[#thm-angle-bisector]]).
:::
:::

::: example Constructing 75° {#ex-75}
Describe how to construct an angle of $75°$ at a point $O$ on a line $\ell$.
::: solution
$75° = 60° + 15°$, and both pieces can be constructed.

1. Construct an angle of $60°$ at $O$ with an equilateral triangle: arm $OB$.
2. Construct the perpendicular to $\ell$ at $O$: the arm $OD$ makes $90°$ with $\ell$, so the angle $BOD$ between it and $OB$ is $90° - 60° = 30°$.
3. Bisect the angle $BOD$: the bisector $OE$ makes $15°$ with $OB$, so it makes $60° + 15° = 75°$ with $\ell$.
:::
:::

::: example A regular hexagon in a circle {#ex-hexagon}
Construct a regular hexagon whose corners lie on a circle of radius $4$ cm, and find its perimeter.
::: solution
Draw the circle with centre $O$ and radius $4$ cm, and mark a point $A_1$ on it. Without changing the compasses, put the point at $A_1$ and mark where the arc crosses the circle: $A_2$. From $A_2$ mark $A_3$, and so on round the circle. After six steps you are back at $A_1$. Join the six points.

Why it works: each triangle $OA_1A_2$, $OA_2A_3$, … has all three sides $4$ cm, so it is equilateral with a $60°$ angle at $O$. Six such angles make $360°$, so the sixth step lands exactly on $A_1$. All six sides of the hexagon are $4$ cm, and each interior angle is $60° + 60° = 120°$, so the hexagon is regular. Its perimeter is $6 \times 4 = 24$ cm.
:::
:::

::: quiz
Which of these angles can **not** be made by constructing $60°$ and $90°$ and then bisecting and adding?
- [ ] $15°$
- [ ] $105°$
- [x] $20°$
- [ ] $135°$
::: solution
$15° = 60° \div 4$, $105° = 90° + 15°$ and $135° = 90° + 45°$ all come from bisecting and adding. Every angle made this way is a multiple of $15°$ divided by a power of $2$; $20°$ is not of that form. In fact $20°$ cannot be constructed with straight edge and compasses at all, as Pierre Wantzel proved in $1837$.
:::
:::

::: application Technical drawing
Before computer-aided design, engineers and architects drew plans by hand on drawing boards, using these constructions to make perpendiculars, bisect angles and divide lines into equal parts. Drawing programs still offer the same operations — "perpendicular", "midpoint", "bisector" — and compute them by the same geometry.
:::

::: history Euclid's straight edge and compasses
The very first proposition of Euclid's *Elements* (about $300$ BC) is the construction of an equilateral triangle on a given segment, by the two circles we used for $60°$. The Greeks also posed three problems they could not solve with these tools: trisecting any angle, doubling a cube and squaring a circle. They were proved impossible only in the $19$th century — the first two by Pierre Wantzel in $1837$, and squaring the circle by Ferdinand von Lindemann, who proved in $1882$ that $\pi$ is transcendental. Meanwhile, in $1796$, the young Carl Friedrich Gauss found that a regular $17$-gon can be constructed, something nobody had suspected for two thousand years.
:::

## Where this leads {#sec-leads}

The perpendicular bisector and the angle bisector are the key loci in [[geometric-reasoning/loci]], and the congruence facts behind every construction are proved in [[geometric-reasoning/congruence]]. Constructions are also used for scale drawings in [[area-and-volume/scale-and-bearings]], and the bisectors of the three angles of a triangle, which meet at one point, appear in [[olympiad-geometry-1/triangle-facts]].

::: summary
- A construction uses a straight edge and compasses; leave all construction arcs on the drawing.
- Arcs fix points exactly: a point on an arc is a known distance from the centre.
- A triangle is constructed from SSS (compasses), SAS or ASA; three lengths make a triangle only if the longest is less than the sum of the other two.
- Perpendicular bisector of $AB$: equal arcs from $A$ and $B$ (radius more than half $AB$) cross at two points; join them.
- Angle bisector: an arc from the vertex, equal arcs from the two crossing points, join the vertex to where they cross.
- Perpendiculars from or at a point come from the perpendicular bisector; $60°$ comes from an equilateral triangle; bisecting and adding gives $30°$, $45°$, $15°$, $75°$, $120°$ …
- Each method is exact, and the reason is a pair of congruent triangles.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-tri-exists level=1 check="2"}
How many of these sets of lengths can be the sides of a triangle? $\{3, 4, 5\}$, $\{2, 2, 5\}$, $\{6, 6, 6\}$, $\{1, 4, 5\}$.
::: solution
$\{3, 4, 5\}$: $5 < 7$, yes. $\{2, 2, 5\}$: $5 > 4$, no. $\{6, 6, 6\}$: $6 < 12$, yes. $\{1, 4, 5\}$: $5 = 5$, no (flat). Two of the sets make triangles.
:::
:::

::: exercise {#exr-bisect-twice level=1 check="15"}
An angle of $60°$ is constructed and then bisected, and one of the halves is bisected again. What is the size of the smallest angle, in degrees?
::: solution
$60° \div 2 = 30°$, and $30° \div 2 = 15°$.
:::
:::

::: exercise {#exr-sss-steps level=1}
Describe, step by step, how to construct a triangle with sides $8$ cm, $6$ cm and $5$ cm.
::: solution
Draw $AB = 8$ cm. Open the compasses to $6$ cm and draw an arc about $A$; open them to $5$ cm and draw an arc about $B$ crossing the first arc at $C$. Join $AC$ and $BC$. Then $AC = 6$ cm and $BC = 5$ cm. (Starting with the longest side keeps the drawing on the page; any side may be used as the base.)
:::
:::

::: exercise {#exr-third-side level=2 check="11"}
Two sides of a triangle are $5$ cm and $7$ cm. The third side is a whole number of centimetres. What is the largest it can be?
::: solution
If the third side $c$ is the longest, we need $c < 5 + 7 = 12$, so the largest whole number is $11$. (The smallest is $3$, because we also need $7 < 5 + c$.)
:::
:::

::: exercise {#exr-hexagon-perim level=2 check="30"}
A regular hexagon is constructed inside a circle of radius $5$ cm by stepping the compasses round the circle, as in [[#ex-hexagon]]. What is the perimeter of the hexagon, in cm?
::: solution
Each side equals the radius, $5$ cm, so the perimeter is $6 \times 5 = 30$ cm.
:::
:::

::: exercise {#exr-120 level=2}
Describe how to construct an angle of $120°$ at a point $O$ on a straight line, using only straight edge and compasses, and explain why it is $120°$.
::: solution
Construct an angle of $60°$ at $O$ with an equilateral triangle, using one direction of the line as the first arm. The angle on the other side, between the new arm and the other direction of the line, is $180° - 60° = 120°$ (angles on a straight line). Alternatively, construct $60°$ twice, side by side: $60° + 60° = 120°$.
:::
:::

::: exercise {#exr-midpoint-why level=2}
Liam bisects a segment $AB$ by drawing an arc of radius $5$ cm about $A$ and an arc of radius $6$ cm about $B$, and joining the two points where they cross. Explain why his line is not the perpendicular bisector of $AB$.
::: solution
A crossing point $P$ of his arcs has $PA = 5$ cm and $PB = 6$ cm, so $P$ is not the same distance from $A$ as from $B$. Every point on the perpendicular bisector is the same distance from $A$ and $B$, so $P$ is not on it. The two radii must be equal.
:::
:::

::: exercise {#exr-incentre level=3}
The bisectors of two angles of a triangle $ABC$, at $A$ and at $B$, meet at a point $I$. Explain why $I$ is the same distance from all three sides of the triangle. (You may use that a point on an angle bisector is the same distance from both arms; this is proved in [[geometric-reasoning/loci]].)
::: hint
Write down two equal distances, one from each bisector, and combine them.
:::
::: solution
$I$ lies on the bisector of angle $A$, so it is the same distance from the sides $AB$ and $AC$. It lies on the bisector of angle $B$, so it is the same distance from the sides $BA$ and $BC$. So its distances to $AC$, $AB$ and $BC$ are all equal. (It follows that $I$ is also on the bisector of angle $C$: the three angle bisectors of a triangle meet at one point, the centre of the circle that touches all three sides.)
:::
:::

::: exercise {#exr-square-construct level=3}
Describe how to construct a square with side $AB$, using straight edge and compasses only, and explain why the result is a square.
::: hint
Build perpendiculars at $A$ and at $B$, then mark off the length $AB$ on each.
:::
::: solution
1. Construct the perpendicular to $AB$ at $A$ (extend $AB$ beyond $A$ if needed, and use the perpendicular at a point on a line).
2. Open the compasses to the length $AB$; with centre $A$ mark $D$ on the perpendicular.
3. With the same radius, draw arcs about $B$ and about $D$; let them cross at $C$ (on the same side of $AB$ as $D$). Join $BC$ and $DC$.

All four sides $AB$, $BC$, $CD$, $DA$ have the same length, so $ABCD$ is a rhombus, and its angle at $A$ is $90°$. In a rhombus opposite sides are parallel, so the co-interior angles at $A$ and $B$ add up to $180°$ and the angle at $B$ is $90°$; in the same way all four angles are $90°$. A rhombus with right angles is a square.
:::
:::

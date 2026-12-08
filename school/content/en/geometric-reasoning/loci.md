A goat is tied to a post in a field by a rope $5$ metres long. Where can it graze? A new mobile phone mast must be built the same distance from two villages. Where can it go? A lifeboat station wants to know which parts of the coast are closer to it than to the next station along. Each of these questions asks for **all** the points that obey a rule — and the answer is usually a line, a curve or a region that you can draw with the constructions from [[geometric-reasoning/constructions]].

In this lesson you will meet the four standard loci, prove why the two most important ones are the perpendicular bisector and the angle bisector, and shade regions that satisfy several conditions at once.

## What a locus is {#sec-locus}

::: definition Locus {#def-locus}
A **locus** (plural **loci**) is the set of all points that satisfy a given rule. To describe a locus is to find every point that obeys the rule — and only those points.
:::

The word is Latin for "place". You can think of a locus as the path traced out by a point moving so that it always obeys the rule, or as all the possible places for a point that has to obey it.

The simplest locus is the one in the goat question.

::: definition Circle as a locus {#def-circle-locus}
The locus of points at a fixed distance $r$ from a fixed point $O$ is the **circle** with centre $O$ and radius $r$. The points at a distance **less than** $r$ from $O$ are the points inside the circle, and the points at a distance **at most** $r$ are the inside together with the circle itself — a disc.
:::

So the goat can reach every point inside or on a circle of radius $5$ m about the post. If the post is next to a long straight wall, the goat can only reach the half of that disc on its own side of the wall.

Notice that a locus in the plane is usually a line or curve, while "less than" or "at most" conditions give a **region**. In three dimensions the points at a fixed distance from a point form a sphere, not a circle; in this lesson all loci are in a flat plane.

::: quiz
What is the locus of the tip of the minute hand of a clock, during one hour?
- [ ] a straight line
- [x] a circle whose radius is the length of the hand
- [ ] a disc
- [ ] a semicircle
::: solution
The tip is always the same distance — the length of the hand — from the centre of the clock, and in an hour it goes all the way round. So it traces a circle. Only the tip moves along the circle, not the points inside it.
:::
:::

## A fixed distance from a line {#sec-from-line}

The locus of points at a fixed distance $d$ from a **straight line** that goes on for ever is a pair of parallel lines, one on each side, each at distance $d$. (Distance from a line always means the shortest distance, measured along the perpendicular.)

For a line **segment** $AB$ the ends matter. Points beside the segment are at distance $d$ along a perpendicular, giving two segments parallel to $AB$. Points beyond the end $A$ are nearest to $A$ itself, so there the locus is a semicircle of radius $d$ about $A$; likewise at $B$. The whole locus is a running-track shape: two straight sides joined by two semicircles.

::: example The track round a segment {#ex-track}
A straight fence $AB$ is $8$ m long. A dog on a lead must stay exactly $2$ m from the fence (measured to the nearest point of the fence). Describe the locus and find its length.
::: solution
The locus consists of

- two segments, each $8$ m long, parallel to $AB$ and $2$ m from it, one on each side;
- two semicircles of radius $2$ m, centred at $A$ and at $B$, joining the ends of those segments.

The two semicircles together make one full circle of radius $2$ m, of circumference $2\pi \times 2 = 4\pi$ m. So the length of the locus is

$$
8 + 8 + 4\pi = 16 + 4\pi \approx 28.6 \text{ m}.
$$
:::
:::

## Equidistant from two points {#sec-two-points}

Two villages are at $A$ and $B$. Where can a mast go so that it is the same distance from both?

::: theorem Equidistant from two points {#thm-equi-points}
The locus of points that are the same distance from two points $A$ and $B$ is the perpendicular bisector of the segment $AB$.
:::

A locus statement says two things, so the proof has two parts: every point on the line obeys the rule, **and** every point that obeys the rule is on the line.

::: proof
Let $M$ be the midpoint of $AB$ and let $\ell$ be the perpendicular bisector.

*Every point of $\ell$ is equidistant.* Take $P$ on $\ell$ (if $P = M$ there is nothing to prove). In triangles $PMA$ and $PMB$: $MA = MB$, the angles at $M$ are both $90°$, and $PM$ is common. So the triangles are congruent (SAS, see [[geometric-reasoning/congruence]]), and $PA = PB$.

*Every equidistant point is on $\ell$.* Take $P$ with $PA = PB$ (and $P$ not on $AB$; the only point of $AB$ itself with $PA = PB$ is $M$). In triangles $PMA$ and $PMB$: $PA = PB$, $MA = MB$ and $PM$ is common, so they are congruent (SSS). Hence $\angle PMA = \angle PMB$. These angles lie on the straight line $AB$, so each is $90°$. So $PM$ is perpendicular to $AB$ through its midpoint: $P$ is on $\ell$.
:::

The perpendicular bisector divides the plane into two halves. Every point on $A$'s side is **closer to $A$** than to $B$, and every point on $B$'s side is closer to $B$.

::: example Equidistant on a grid {#ex-grid}
$A = (0, 0)$ and $B = (4, 2)$. Find the equation of the locus of points equidistant from $A$ and $B$.
::: solution
The locus is the perpendicular bisector of $AB$ ([[#thm-equi-points]]).

- The midpoint of $AB$ is $\left(\frac{0 + 4}{2}, \frac{0 + 2}{2}\right) = (2, 1)$.
- The gradient of $AB$ is $\frac{2 - 0}{4 - 0} = \frac{1}{2}$, so a perpendicular line has gradient $-2$ (see [[sequences-and-graphs/parallel-and-perpendicular]]).
- The line through $(2, 1)$ with gradient $-2$ is $y - 1 = -2(x - 2)$, that is, $y = -2x + 5$.

Check with the point $(0, 5)$ on this line: its distance from $A$ is $5$, and from $B$ it is $\sqrt{4^2 + 3^2} = \sqrt{25} = 5$. ✓
:::
:::

::: widget plot
f: -(b/a)*(x - a/2) + b/2
sliders: a=4:1:8:0.5; b=2:-4:4:0.5
x: -4, 10
y: -5, 8
equal: true
points: 0,0
labels: points equidistant from $A$ and $B$
caption: $A$ is the origin and $B = (a, b)$. The line is the locus of points equidistant from $A$ and $B$. Move $B$ with the sliders: the line always passes through the midpoint of $AB$ and stays at right angles to it. Points on the same side of the line as the origin are closer to $A$.
:::

## Equidistant from two lines {#sec-two-lines}

Distance from a point to a line is measured along the perpendicular. Which points are the same distance from two lines that cross?

::: theorem Equidistant from two lines {#thm-equi-lines}
The locus of points inside an angle that are the same distance from its two arms is the bisector of the angle. For two whole lines that cross, the locus is the pair of lines that bisect the angles between them; these two bisectors are perpendicular.
:::

::: proof
Let the arms meet at $O$, take a point $P$ inside the angle, and let the perpendiculars from $P$ meet the arms at $X$ and $Y$.

*If $P$ is on the bisector*, then triangles $OPX$ and $OPY$ have a right angle at $X$ and at $Y$, equal angles at $O$, and the common side $OP$. Their third angles are then equal too (the angles of a triangle add up to $180°$), so they are congruent (ASA), and $PX = PY$.

*If $PX = PY$*, then triangles $OPX$ and $OPY$ are right-angled, with the same hypotenuse $OP$ and equal sides $PX = PY$, so they are congruent (RHS). Hence $\angle POX = \angle POY$, and $P$ is on the bisector.

Two crossing lines make four angles; each pair of vertically opposite angles has a bisector, giving two lines. Two neighbouring angles add up to $180°$, so their halves add up to $90°$: the two bisectors are perpendicular.
:::

::: warning Distance means the shortest distance
"$3$ m from a wall" means $3$ m measured at right angles to the wall, the shortest way. A common mistake is to measure along a slanting line, or — for a segment — to forget that beyond the ends the nearest point is the end itself, which gives semicircles, not square corners.
:::

## Regions {#sec-regions}

Most real problems combine several conditions, and the answer is a **region**. The method:

1. Draw each locus that forms a boundary: circles, perpendicular bisectors, angle bisectors, parallel lines.
2. For each condition decide which side of the boundary is wanted: inside or outside the circle, which side of the bisector.
3. Shade, or mark, the part that satisfies **all** the conditions.

Use a **solid** boundary when points on it are included ("at most", "at least", "no more than") and a **dashed** boundary when they are not ("less than", "closer to", "more than"). Many exam questions ask you to shade the *wanted* region; some ask you to shade the *unwanted* part. Read the question carefully, and label your answer $R$.

::: example A pond in a garden {#ex-garden}
A rectangular garden $ABCD$ has $AB = 10$ m and $BC = 6$ m. A pond is to be dug so that it is (i) less than $4$ m from the corner $C$, and (ii) closer to $AB$ than to $CD$. Describe the region where the pond can go.
::: solution
Condition (i): points less than $4$ m from $C$ are inside a circle of radius $4$ m about $C$ — dashed boundary, since "less than" excludes the circle. Inside the garden this is a quarter disc at the corner $C$.

Condition (ii): $AB$ and $CD$ are parallel and $6$ m apart, so the points equidistant from them form the line halfway between, $3$ m from each and parallel to both. Points closer to $AB$ are on $AB$'s side of this line — dashed boundary again.

The region is the part of the quarter disc about $C$ that lies on $AB$'s side of the halfway line: a thin curved strip between $3$ m and $4$ m from the side $CD$, along the side $BC$. It exists because the circle of radius $4$ m reaches past the halfway line, which is $3$ m from $C$.
:::
:::

::: example Coordinates and regions {#ex-coord-region}
Shade, on a grid, the region of points $(x, y)$ that are closer to $A = (1, 0)$ than to $B = (7, 0)$, at most $4$ units from $A$, and above the $x$-axis. Is the point $(3, 3)$ in the region?
::: solution
The perpendicular bisector of $AB$ is the vertical line $x = 4$; points closer to $A$ have $x < 4$ (dashed line). Points at most $4$ from $A$ lie inside or on the circle of radius $4$ about $(1, 0)$ (solid circle). Above the $x$-axis means $y > 0$. The region is the part of the upper half disc about $A$ to the left of $x = 4$.

For $(3, 3)$: $x = 3 < 4$ ✓; its distance from $A$ is $\sqrt{2^2 + 3^2} = \sqrt{13} \approx 3.61 \le 4$ ✓; $y = 3 > 0$ ✓. So $(3, 3)$ is in the region.
:::
:::

::: widget plot
f: sqrt(16 - (x - 1)^2); 0
shade: -3, 4
between: true
x: -5, 9
y: -3, 6
equal: true
vlines: 4
points: 1,0; 7,0; 3,3
labels: at most $4$ from $A$; $x$-axis
caption: The region of [[#ex-coord-region]]: inside the circle of radius $4$ about $A = (1, 0)$, above the $x$-axis and left of the perpendicular bisector $x = 4$ of $A$ and $B = (7, 0)$. The point $(3, 3)$ is inside it.
:::

::: quiz
$A = (0, 0)$ and $B = (10, 0)$. Which point is closer to $B$ than to $A$?
- [ ] $(4, 7)$
- [ ] $(5, 20)$
- [x] $(6, -9)$
- [ ] $(-1, 1)$
::: solution
The perpendicular bisector is $x = 5$, and points with $x > 5$ are closer to $B$. Only $(6, -9)$ has $x > 5$. The point $(5, 20)$ is on the bisector, the same distance from both.
:::
:::

::: application Coverage and nearest stations
If several emergency stations each serve the points nearest to them, the boundaries between their areas are pieces of perpendicular bisectors. The map of these areas is called a Voronoi diagram, and it is used to plan where to put schools, hospitals and mobile phone masts. The circle of points within a fixed distance of a mast is the region it covers.
:::

::: history Loci in Greek geometry
Greek geometers described curves as loci long before coordinates existed. Apollonius of Perga, in his books on conic sections (about $200$ BC), treated the ellipse, parabola and hyperbola through their properties as loci. In the $17$th century René Descartes and Pierre de Fermat showed how to turn a locus rule into an equation in $x$ and $y$, as we did in [[#ex-grid]] — the start of coordinate geometry.
:::

## Where this leads {#sec-leads}

The proofs in this lesson rest on the congruence conditions of [[geometric-reasoning/congruence]]. Loci as equations continue in [[functions-and-graphs/circles-and-coordinate-geometry]], where the circle becomes $x^2 + y^2 = r^2$ through Pythagoras' theorem ([[geometric-reasoning/pythagoras]]). The points where the perpendicular bisectors and angle bisectors of a triangle meet are the centres of its circumscribed and inscribed circles, met in [[olympiad-geometry-1/triangle-facts]].

::: summary
- A locus is the set of all points that obey a rule; "less than" or "at most" rules give regions.
- A fixed distance from a point: a circle. From a line: two parallel lines. From a segment: two parallel segments joined by semicircles.
- Equidistant from two points $A$ and $B$: the perpendicular bisector of $AB$. Points on $A$'s side are closer to $A$.
- Equidistant from two crossing lines: the bisectors of the angles between them.
- Distance to a line is always the perpendicular distance.
- For a region, draw each boundary, decide which side is wanted, and mark the part satisfying all the conditions; solid boundaries are included, dashed ones are not.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-circle-width level=1 check="8"}
The locus of points $4$ cm from a point $P$ is drawn. What is the greatest distance, in cm, between two points of the locus?
::: solution
The locus is a circle of radius $4$ cm. The greatest distance between two points of a circle is its diameter, $8$ cm.
:::
:::

::: exercise {#exr-x-equals level=1 check="5"}
Points are equidistant from $(2, 1)$ and $(8, 1)$. The locus is the line $x = k$. Find $k$.
::: solution
The perpendicular bisector of the horizontal segment from $(2, 1)$ to $(8, 1)$ is vertical through the midpoint $(5, 1)$, so it is $x = 5$, and $k = 5$.
:::
:::

::: exercise {#exr-axes level=1}
Describe the locus of points that are the same distance from the $x$-axis and the $y$-axis.
::: solution
The axes cross at right angles at the origin, so the locus is the pair of lines that bisect the angles between them: the lines $y = x$ and $y = -x$. For example, $(3, 3)$ and $(3, -3)$ are both $3$ from each axis.
:::
:::

::: exercise {#exr-track level=2 check="12 + 4*pi"}
Find the exact length of the locus of points exactly $2$ cm from a line segment $6$ cm long.
::: solution
The locus is two segments of $6$ cm and two semicircles of radius $2$ cm, which together make a circle of circumference $4\pi$ cm. Total: $12 + 4\pi \approx 24.6$ cm.
:::
:::

::: exercise {#exr-lattice level=2 check="13"}
How many points with whole-number coordinates lie at a distance of at most $2$ from the origin?
::: solution
We need $x^2 + y^2 \le 4$ with whole numbers $x$, $y$. Distance $0$: $(0, 0)$, one point. Distance $1$: $(\pm 1, 0)$, $(0, \pm 1)$, four points. Distance $\sqrt{2}$: $(\pm 1, \pm 1)$, four points. Distance $2$: $(\pm 2, 0)$, $(0, \pm 2)$, four points. Points such as $(2, 1)$ have $x^2 + y^2 = 5 > 4$. Total $1 + 4 + 4 + 4 = 13$.
:::
:::

::: exercise {#exr-dog level=2 check="8*pi"}
A dog is tied by a $4$ m lead to a ring in the middle of a long straight wall. It can only be on one side of the wall. Find the exact area, in m², of the region the dog can reach.
::: hint
The area of a circle of radius $r$ is $\pi r^2$.
:::
::: solution
The dog can reach every point within $4$ m of the ring on its side of the wall: half a disc of radius $4$ m. Its area is $\frac{1}{2}\pi \times 4^2 = 8\pi \approx 25.1$ m².
:::
:::

::: exercise {#exr-on-axis level=3 check="13/3"}
$A = (0, 0)$ and $B = (6, 4)$. The point $P$ on the $x$-axis is the same distance from $A$ as from $B$. Find the $x$-coordinate of $P$.
::: hint
Either find the perpendicular bisector, or write $P = (p, 0)$ and set $PA^2 = PB^2$.
:::
::: solution
Let $P = (p, 0)$. Then $PA^2 = p^2$ and $PB^2 = (6 - p)^2 + 4^2$. Setting them equal:

$$
p^2 = 36 - 12p + p^2 + 16,
$$

so $12p = 52$ and $p = \frac{13}{3}$.

Check: $PA = \frac{13}{3}$, and $PB^2 = \left(\frac{5}{3}\right)^2 + 16 = \frac{25 + 144}{9} = \frac{169}{9}$, so $PB = \frac{13}{3}$. ✓
:::
:::

::: exercise {#exr-ladder level=3}
A ladder $4$ m long stands upright against a wall and slides down until it lies flat on the ground, its top always touching the wall and its foot always on the ground. Prove that the midpoint of the ladder moves along an arc of a circle, and give its centre and radius.
::: hint
Let $O$ be the corner where the wall meets the ground. Complete the right-angled triangle formed by the ladder, the wall and the ground to a rectangle.
:::
::: solution
Let the top of the ladder be $T$ on the wall, its foot $F$ on the ground, $O$ the corner, and $M$ the midpoint of $TF$. Triangle $OTF$ has a right angle at $O$. Complete it to a rectangle $OTGF$ by adding the point $G$. The diagonals $OG$ and $TF$ of a rectangle are equal and bisect each other, so they cross at the midpoint $M$ of $TF$, and $OM = \frac{1}{2}OG = \frac{1}{2}TF = 2$ m.

So in every position, $M$ is $2$ m from $O$. As the ladder slides, $M$ moves along a quarter circle with centre $O$ (the corner) and radius $2$ m.
:::
:::

::: exercise {#exr-three-villages level=3}
Three villages are at $A = (0, 0)$, $B = (8, 0)$ and $C = (0, 6)$. A mast is to be the same distance from all three. Find where it should go.
::: hint
The mast lies on the perpendicular bisector of $AB$ **and** on that of $AC$.
:::
::: solution
Equidistant from $A$ and $B$: the line $x = 4$. Equidistant from $A$ and $C$: the line $y = 3$. Both: the point $(4, 3)$. Check: its distance from $A$ is $\sqrt{16 + 9} = 5$, from $B$ it is $\sqrt{16 + 9} = 5$, and from $C$ it is $\sqrt{16 + 9} = 5$. The mast goes at $(4, 3)$, $5$ units from each village — the midpoint of $BC$, which is the centre of the circle through all three villages.
:::
:::

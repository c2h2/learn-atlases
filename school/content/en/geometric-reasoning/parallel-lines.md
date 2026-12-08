Look at a ladder leaning against a wall, the rungs of a climbing frame, or the lines of a notebook crossed by the edge of a ruler laid at a slant. In each picture one straight line cuts across several parallel lines, and the angles it makes repeat over and over: the same angle appears at every rung. Builders, surveyors and carpenters rely on this every day. A carpenter who wants a set of shelves to be parallel only needs to make each one meet the upright at the same angle.

In this lesson you will learn the angle facts for parallel lines, and — just as important — how to **give a reason** for every step when you work out an angle. At the end you will use these facts to prove something you have probably only measured so far: the three angles of every triangle add up to $180°$.

You met angles on a straight line, angles around a point and the names acute, obtuse and reflex in [[angles-and-shapes/angle-facts]]. We start by collecting those facts with their reasons.

## Angle facts with reasons {#sec-facts}

Here are the basic facts. Each has a short name that you write as the reason in a solution.

- **Angles on a straight line add up to $180°$.** A straight line is a half turn.
- **Angles around a point add up to $360°$.** A full turn is $360°$.
- **Vertically opposite angles are equal.** This one we can prove from the first.

::: definition Vertically opposite angles {#def-vert-opp}
When two straight lines cross, they make four angles at the crossing point. The two angles that face each other across the point (not next to each other) are called **vertically opposite angles**.
:::

The word "vertically" here has nothing to do with up and down: it comes from *vertex*, the corner point the two angles share.

::: theorem Vertically opposite angles are equal {#thm-vert-opp}
When two straight lines cross, each pair of vertically opposite angles is equal.
:::

::: proof
Call the four angles, going round the crossing point, $a$, $b$, $c$ and $d$, so that $a$ and $c$ are vertically opposite, and so are $b$ and $d$. The angles $a$ and $b$ lie on one straight line, so $a + b = 180°$. The angles $b$ and $c$ lie on the other straight line, so $b + c = 180°$. Then

$$
a = 180° - b = c.
$$

The same argument with $b$, $c$ and $d$ shows $b = d$.
:::

Notice the shape of that argument. We did not measure anything: we used facts that are true for *every* pair of crossing lines, so the conclusion is true for every pair of crossing lines too. That is what a proof is.

::: example Angles at a crossing {#ex-crossing}
Two straight lines cross. One of the four angles is $38°$. Find the other three, giving reasons.
::: solution
Call the given angle $a = 38°$, and the others $b$, $c$, $d$ going round.

- $b = 180° - 38° = 142°$ (angles on a straight line add up to $180°$).
- $c = 38°$ (vertically opposite to $a$).
- $d = 142°$ (vertically opposite to $b$).

Check: $38 + 142 + 38 + 142 = 360$, as angles around a point should.
:::
:::

::: widget angle
angle: 38
reflex: false
caption: The arms of this angle lie along two crossing lines. Drag the moving arm and watch the angle change. Whatever angle you choose, the angle next to it on the straight line is $180°$ minus it — and the angle opposite is the same as the one you made.
:::

## Parallel lines and a transversal {#sec-parallel}

::: definition Parallel lines and transversal {#def-parallel}
Two straight lines in a plane are **parallel** if they never meet, however far they are extended. We mark parallel lines with matching arrows. A line that crosses two or more other lines is called a **transversal**.
:::

When a transversal crosses two lines, it makes four angles at each crossing — eight in all. Some pairs of these angles have names, because of the position they are in.

::: definition Corresponding, alternate and co-interior angles {#def-pairs}
Let a transversal cross two lines at the points $P$ and $Q$.

- **Corresponding angles** are in the same position at each crossing: for example, both above their line and to the right of the transversal. They make an F shape.
- **Alternate angles** lie between the two lines and on opposite sides of the transversal. They make a Z shape.
- **Co-interior angles** (also called allied angles) lie between the two lines and on the same side of the transversal. They make a C or U shape.
:::

The letters F, Z and C are only a memory aid: the F, Z or C may be stretched, slanted or back to front. In an exam write the proper name — "alternate angles are equal", not "Z angles".

The key fact about parallel lines is one that cannot be proved from the simpler facts above. Euclid took an equivalent statement as one of his starting assumptions, his famous fifth postulate. We take it as our starting point too.

::: axiom Corresponding angles {#ax-corresponding}
If a transversal crosses two parallel lines, then corresponding angles are equal. Conversely, if corresponding angles are equal, the two lines are parallel.
:::

::: intuition Sliding a crossing
Imagine the crossing at $P$ sliding along the transversal, without turning, until it lands on the crossing at $Q$. Because the lines are parallel, the line through $P$ lands exactly on the line through $Q$, and each angle at $P$ lands on the corresponding angle at $Q$. Sliding does not change an angle, so corresponding angles are equal.
:::

From this one fact the other two follow.

::: theorem Alternate angles {#thm-alternate}
If a transversal crosses two parallel lines, then alternate angles are equal.
:::

::: proof
Take a pair of alternate angles: $x$ at $P$ and $y$ at $Q$. Let $z$ be the angle at $P$ vertically opposite to $x$. Then $z$ is in the same position at $P$ as $y$ is at $Q$, so $z$ and $y$ are corresponding angles. Hence

$$
x = z \quad \text{(vertically opposite)}, \qquad z = y \quad \text{(corresponding angles)},
$$

so $x = y$.
:::

::: theorem Co-interior angles {#thm-cointerior}
If a transversal crosses two parallel lines, then co-interior angles add up to $180°$.
:::

::: proof
Take co-interior angles $x$ at $P$ and $w$ at $Q$, both between the lines and on the same side of the transversal. At $Q$, the angle $y$ next to $w$ on the line through $Q$ is alternate to $x$, so $y = x$ by [[#thm-alternate]]. But $y$ and $w$ lie on a straight line, so $y + w = 180°$. Therefore $x + w = 180°$.
:::

Each of these facts works backwards as well. If alternate angles are equal, or co-interior angles add up to $180°$, then the lines are parallel. This is how you **prove** that two lines are parallel.

::: widget plot
f: 0; 3; m*x
sliders: m=1.5:0.3:8:0.1
x: -4, 6
y: -3, 6
equal: true
labels: line 1; line 2 (parallel); transversal
caption: Two parallel lines and a transversal through the origin. Change the slope $m$ of the transversal. The angle it makes with line 1 is the same as the angle it makes with line 2 at the matching corner (corresponding angles), however steep you make it. Find the alternate pair and the co-interior pair at the two crossings.
:::

::: quiz
A transversal crosses two parallel lines. One of the co-interior angles is $65°$. What is the other?
- [ ] $65°$
- [x] $115°$
- [ ] $25°$
- [ ] $295°$
::: solution
Co-interior angles add up to $180°$, so the other is $180° - 65° = 115°$. ($65°$ would be the alternate or corresponding angle.)
:::
:::

::: warning Only for parallel lines
Alternate angles are equal and corresponding angles are equal **only when the lines are parallel**. If a diagram has no parallel arrows and you are not told the lines are parallel, you cannot use these facts. Two lines that are nearly parallel can make alternate angles of $70°$ and $72°$: they look equal in a sketch, but they are not. Never decide that angles are equal because they look equal.
:::

## Writing a solution with reasons {#sec-reasons}

In geometry the answer alone is not enough: each step must come with its reason, written as the name of the fact you used. A good layout is one angle per line, the calculation, and the reason in brackets.

::: example Two steps across parallel lines {#ex-two-steps}
A transversal crosses two parallel lines $AB$ and $CD$. At the upper crossing the angle between the transversal and $AB$, on the right and above, is $72°$. Find the angle $x$ between the transversal and $CD$ on the left and above, at the lower crossing.
::: solution
Let $y$ be the angle at the lower crossing on the right and above. It is in the same position as the $72°$ angle, so

$$
y = 72° \quad \text{(corresponding angles, } AB \parallel CD\text{)}.
$$

The angles $x$ and $y$ lie next to each other on the straight line $CD$, so

$$
x = 180° - 72° = 108° \quad \text{(angles on a straight line)}.
$$

Check with a different fact: $x$ lies between the lines on the left, so it is co-interior with the angle below $AB$ on the left. That angle is vertically opposite the $72°$ angle, so it is $72°$, and indeed $108° + 72° = 180°$. Before using a fact, always check where each angle sits — above or below its line, left or right of the transversal.
:::
:::

::: example Forming an equation {#ex-equation}
A transversal crosses two parallel lines. Two co-interior angles are $(3x + 10)°$ and $(2x + 20)°$. Find $x$ and both angles.
::: solution
Co-interior angles add up to $180°$, so

$$
(3x + 10) + (2x + 20) = 180.
$$

Then $5x + 30 = 180$, so $5x = 150$ and $x = 30$. The angles are $3 \times 30 + 10 = 100°$ and $2 \times 30 + 20 = 80°$. Check: $100 + 80 = 180$.
:::
:::

Sometimes there is no transversal in sight, and you must draw one yourself — usually an extra line parallel to the given ones through a corner of the diagram.

::: example The bent arrow {#ex-bent}
Two parallel lines run left to right. A path goes from a point $A$ on the upper line to a point $B$ between the lines, then on to a point $C$ on the lower line, with $B$ to the right of both $A$ and $C$. The angle between the upper line and $AB$ at $A$ (inside, towards $B$) is $40°$, and the angle between the lower line and $CB$ at $C$ (inside, towards $B$) is $55°$. Find the angle $ABC$.
::: solution
Draw a line through $B$ parallel to the two given lines. It splits the angle $ABC$ into an upper part $p$ and a lower part $q$.

- $p = 40°$ (alternate angles, between the upper line and the new line).
- $q = 55°$ (alternate angles, between the new line and the lower line).

So $\angle ABC = p + q = 40° + 55° = 95°$. The extra line turned one hard angle into two easy alternate angles. This "add a parallel line" trick is worth remembering.
:::
:::

::: application Light and mirrors
A periscope uses two parallel mirrors, each at $45°$ to the tube. Light coming in horizontally is turned down the tube by the top mirror and turned back to horizontal by the bottom mirror. The light leaves travelling in the same direction it came in because the two angles of reflection are alternate angles between the parallel mirrors.
:::

## The angles of a triangle {#sec-triangle}

You have measured the angles of many triangles and found that they add up to about $180°$. Measuring can never show that the sum is *exactly* $180°$ for *every* triangle. Parallel lines can.

::: theorem Angle sum of a triangle {#thm-triangle-sum}
The interior angles of any triangle add up to $180°$.
:::

::: proof
Let the triangle be $ABC$ with angles $a$ at $A$, $b$ at $B$ and $c$ at $C$. Draw the line through $A$ parallel to $BC$. At $A$ this line makes three angles that together form a straight line: on one side an angle $p$, then the triangle's angle $a$, then an angle $q$ on the other side.

- $p = b$ (alternate angles, since the new line is parallel to $BC$, with $AB$ as transversal).
- $q = c$ (alternate angles, with $AC$ as transversal).
- $p + a + q = 180°$ (angles on a straight line).

Substituting, $b + a + c = 180°$.
:::

::: definition Exterior angle {#def-exterior}
If one side of a triangle is extended beyond a corner, the angle between the extended side and the next side is an **exterior angle** of the triangle. The two angles of the triangle at the other corners are its **interior opposite angles**.
:::

::: theorem Exterior angle of a triangle {#thm-exterior}
An exterior angle of a triangle is equal to the sum of the two interior opposite angles.
:::

::: proof
Let the exterior angle at $C$ be $e$, and let the interior angles be $a$, $b$ and $c$. Then $e + c = 180°$ (angles on a straight line) and $a + b + c = 180°$ ([[#thm-triangle-sum]]). Subtracting the first equation from the second gives $a + b - e = 0$, so $e = a + b$.
:::

::: example An isosceles triangle between parallel lines {#ex-isosceles}
In triangle $PQR$, $PQ = PR$ and the angle at $P$ is $46°$. The side $QR$ is extended beyond $R$ to a point $S$. Find the angle $PRS$.
::: solution
The triangle is isosceles with $PQ = PR$, so the base angles at $Q$ and $R$ are equal. Each is

$$
\frac{180° - 46°}{2} = \frac{134°}{2} = 67° \quad \text{(angle sum of a triangle, base angles of an isosceles triangle)}.
$$

The angle $PRS$ is the exterior angle at $R$, so

$$
\angle PRS = 46° + 67° = 113° \quad \text{(exterior angle of a triangle)}.
$$

Check with angles on a straight line: $180° - 67° = 113°$.
:::
:::

::: quiz
An exterior angle of a triangle is $130°$ and one of the interior opposite angles is $50°$. What is the other interior opposite angle?
- [ ] $50°$
- [x] $80°$
- [ ] $130°$
- [ ] $180°$
::: solution
By the exterior angle theorem, $130° = 50° + x$, so $x = 80°$. The third angle of the triangle is $180° - 130° = 50°$, and indeed $50 + 80 + 50 = 180$.
:::
:::

::: remark Flat paper only
The proof of [[#thm-triangle-sum]] used the parallel line through $A$, and so it relies on [[#ax-corresponding]]. On a curved surface such as the Earth there are no parallel "straight lines" in this sense, and the angles of a triangle add up to more than $180°$: a triangle with one corner at the North Pole and two on the equator, a quarter of the way round from each other, has three right angles.
:::

::: history Euclid's fifth postulate
In the *Elements*, written in about $300$ BC, Euclid of Alexandria built geometry from five postulates. The fifth, about when two lines meet, is equivalent to our fact about corresponding angles. For two thousand years mathematicians tried to prove it from the other four, without success. In the $19$th century Nikolai Lobachevsky and János Bolyai showed why: there are consistent geometries in which it is false, and in them the angles of a triangle add up to less than $180°$.
:::

## Where this leads {#sec-leads}

In [[geometric-reasoning/angles-in-polygons]] the triangle angle sum gives the angle sum of every polygon. Parallel lines appear again in [[geometric-reasoning/congruence]], where alternate angles help prove that triangles are congruent, and in [[similarity-circles-vectors/similarity]], where a line parallel to one side of a triangle cuts off a smaller triangle of the same shape. Longer chains of reasons are the subject of [[similarity-circles-vectors/geometric-proof]] and of the competition technique in [[olympiad-geometry-1/angle-chasing]].

::: summary
- Angles on a straight line add up to $180°$; angles around a point add up to $360°$; vertically opposite angles are equal.
- At parallel lines cut by a transversal: corresponding angles are equal, alternate angles are equal, co-interior angles add up to $180°$.
- These facts hold **only** for parallel lines, and work backwards to prove lines parallel.
- Give a reason, using the proper name, for every step.
- If no transversal helps, draw an extra line parallel to the given ones.
- The angles of a triangle add up to $180°$, and an exterior angle equals the sum of the two interior opposite angles.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-vert level=1 check="117"}
Two straight lines cross. One angle is $63°$. Find the size, in degrees, of the angle next to it on the same straight line.
::: solution
Angles on a straight line add up to $180°$, so the angle is $180° - 63° = 117°$.
:::
:::

::: exercise {#exr-alt level=1 check="54"}
A transversal crosses two parallel lines. One angle between the lines is $54°$. What is the alternate angle to it, in degrees?
::: solution
Alternate angles at parallel lines are equal, so the alternate angle is $54°$.
:::
:::

::: exercise {#exr-tri level=1 check="71"}
Two angles of a triangle are $47°$ and $62°$. Find the third angle in degrees.
::: solution
The angles of a triangle add up to $180°$: $180° - 47° - 62° = 71°$.
:::
:::

::: exercise {#exr-cointerior-eq level=2 check="27"}
At two parallel lines cut by a transversal, a pair of co-interior angles are $(4x + 12)°$ and $(2x + 6)°$. Find $x$.
::: solution
Co-interior angles add up to $180°$: $4x + 12 + 2x + 6 = 180$, so $6x + 18 = 180$, $6x = 162$ and $x = 27$. The angles are $120°$ and $60°$.
:::
:::

::: exercise {#exr-corr-eq level=2 check="24"}
At two parallel lines cut by a transversal, a pair of corresponding angles are $(5y - 40)°$ and $(3y + 8)°$. Find $y$.
::: solution
Corresponding angles are equal: $5y - 40 = 3y + 8$. So $2y = 48$ and $y = 24$. Both angles are $80°$.
:::
:::

::: exercise {#exr-exterior level=2 check="36"}
The exterior angle at one corner of a triangle is $108°$. The two interior opposite angles are in the ratio $2 : 1$. Find the smaller of them, in degrees.
::: solution
Let the angles be $2k$ and $k$. By the exterior angle theorem, $2k + k = 108°$, so $3k = 108°$ and $k = 36°$. The angles are $72°$ and $36°$; the smaller is $36°$.
:::
:::

::: exercise {#exr-bent level=2 check="65"}
Two parallel lines run left to right. A path goes from $A$ on the upper line to $B$ between the lines and on to $C$ on the lower line, with $B$ to the right of $A$ and $C$. The angle at $A$ between the upper line and $AB$ (inside, towards $B$) is $28°$, and the angle $ABC$ is $93°$. Find the angle at $C$ between the lower line and $CB$ (inside, towards $B$), in degrees.
::: hint
Draw a line through $B$ parallel to the given lines, as in [[#ex-bent]].
:::
::: solution
The parallel line through $B$ splits $\angle ABC$ into $p = 28°$ (alternate to the angle at $A$) and $q$, which is alternate to the angle at $C$. Since $p + q = 93°$, $q = 65°$, so the angle at $C$ is $65°$.
:::
:::

::: exercise {#exr-quad-proof level=3}
Prove that the angles of any quadrilateral add up to $360°$. (Draw a diagonal.)
::: hint
A diagonal of a convex quadrilateral splits it into two triangles. Which angles of the triangles make up the angles of the quadrilateral?
:::
::: solution
Let the quadrilateral be $ABCD$ (take it convex, so that the diagonal $AC$ lies inside it). The diagonal $AC$ splits it into triangles $ABC$ and $ACD$. The angle of the quadrilateral at $A$ is split into $\angle BAC + \angle CAD$, and the angle at $C$ into $\angle BCA + \angle ACD$. The angles at $B$ and $D$ each belong to one triangle.

So the four angles of the quadrilateral together are exactly the six angles of the two triangles. Each triangle's angles add up to $180°$ ([[#thm-triangle-sum]]), so the total is $2 \times 180° = 360°$. (For a quadrilateral with a reflex angle, use the diagonal from the reflex corner, which lies inside; the same argument works.)
:::
:::

::: exercise {#exr-parallel-proof level=3}
In a quadrilateral $ABCD$, the angles are $\angle A = 75°$, $\angle B = 105°$, $\angle C = 75°$ and $\angle D = 105°$, going round in order. Prove that $AB$ is parallel to $DC$ and that $AD$ is parallel to $BC$.
::: hint
Look at $BC$ as a transversal of $AB$ and $DC$. Which pair of angles is co-interior?
:::
::: solution
Take $BC$ as a transversal crossing the lines $AB$ and $DC$. The angles $\angle B$ and $\angle C$ are inside the quadrilateral and on the same side of $BC$, so they are co-interior. Since $105° + 75° = 180°$, co-interior angles add up to $180°$, and so $AB \parallel DC$ (the converse of [[#thm-cointerior]]).

In the same way, with $AB$ as a transversal of $AD$ and $BC$, the co-interior angles $\angle A$ and $\angle B$ add up to $75° + 105° = 180°$, so $AD \parallel BC$. Both pairs of opposite sides are parallel: $ABCD$ is a parallelogram.
:::
:::

::: exercise {#exr-star level=3 check="180"}
A five-pointed star is drawn by joining every second corner of a pentagon (not necessarily regular). Find the sum, in degrees, of the five angles at the points of the star.
::: hint
Look at one point of the star and the triangle that has it as a corner. Use the exterior angle theorem twice to collect angles into one triangle.
:::
::: solution
Label the corners of the pentagon $A, B, C, D, E$ in order. The star is made of the segments $AC$, $CE$, $EB$, $BD$ and $DA$, and its point angles are $\angle CAD$ at $A$, $\angle EBD$ at $B$, $\angle ACE$ at $C$, $\angle BDA$ at $D$ and $\angle CEB$ at $E$. Let the segment $BE$ cross $AC$ at $P$ and $AD$ at $Q$.

Since $A$, $P$, $C$ lie on a straight line, $\angle APQ$ is an exterior angle of triangle $PCE$, so it equals $\angle PCE + \angle PEC$, that is, the point angles at $C$ and $E$ ([[#thm-exterior]]). Likewise $A$, $Q$, $D$ lie on a straight line, so $\angle AQP$ is an exterior angle of triangle $QBD$ and equals the point angles at $B$ and $D$.

Now in triangle $APQ$,

$$
\angle A + \angle APQ + \angle AQP = 180°,
$$

so $\angle A + (\angle C + \angle E) + (\angle B + \angle D) = 180°$. The five point angles add up to $180°$, whatever the shape of the pentagon.
:::
:::

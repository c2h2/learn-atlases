Mark two points $A$ and $B$ on a circle, then pick a third point $P$ anywhere on the larger arc and measure the angle $APB$. Move $P$ somewhere else on that arc and measure again. You get exactly the same angle, wherever $P$ is. Now take $A$ and $B$ at the two ends of a diameter: the angle is always $90^\circ$.

Circles are full of facts like these, where an angle stays fixed while the points move. They are called the **circle theorems**. In this lesson we name the parts of a circle, state the theorems about angles, chords and tangents, and — most importantly — prove each one from facts about triangles that you already know. Then we use them to find angles, giving a reason for every step, as exams expect.

## The language of circles

You met the centre, radius, diameter and circumference in [[angles-and-shapes/circles]]. The circle theorems need a few more words.

::: definition Chords, arcs, segments and tangents {#def-parts}
Let a circle have centre $O$.

- A **chord** is a straight line segment joining two points on the circle. A diameter is a chord through $O$.
- A chord $AB$ splits the circle into two **arcs**: the **minor arc** (the shorter one) and the **major arc**.
- A chord also splits the disc into two **segments**: the **minor segment** and the **major segment**.
- A **tangent** is a straight line that touches the circle at exactly one point, the **point of contact**.
- An angle $APB$ with $P$ on the circle is an **angle at the circumference**, and the angle $AOB$ is the **angle at the centre**. Both are said to be **subtended** by the arc $AB$ (or by the chord $AB$) that lies opposite them.
:::

::: definition Cyclic quadrilateral {#def-cyclic}
A quadrilateral whose four vertices all lie on one circle is a **cyclic quadrilateral**.
:::

One fact will be used in almost every proof: **all radii of a circle are equal**, so a triangle with two radii as sides, such as $\triangle OAB$, is isosceles, and its base angles are equal ([[geometric-reasoning/congruence]]).

::: widget parametric
fx: r*cos(t)
fy: r*sin(t)
t: 0, 2pi
x: -6, 6
y: -6, 6
sliders: r=5:1:5:0.5
trace: true
caption: A circle is the path of a point that stays the same distance $r$ from the centre. Move $t$ to send the point round: the arrow at the point is its direction of travel, and it is always at right angles to the radius — a first look at [[#thm-tangent]].
:::

## Angles subtended by an arc

The first theorem is the key to most of the others.

::: theorem The angle at the centre {#thm-centre}
The angle subtended by an arc at the centre of a circle is twice the angle it subtends at any point on the remaining part of the circumference:

$$
\angle AOB = 2\,\angle APB.
$$
:::

::: proof
Draw the diameter from $P$ through $O$ and let it meet the circle again at $Q$. Suppose first that $O$ lies inside the angle $APB$.

$OA = OP$ (radii), so $\triangle OAP$ is isosceles and $\angle OAP = \angle OPA$; call this angle $x$. The exterior angle of a triangle equals the sum of the two interior opposite angles, so in $\triangle OAP$

$$
\angle AOQ = \angle OAP + \angle OPA = 2x.
$$

In the same way $OB = OP$, so with $y = \angle OPB = \angle OBP$ we get $\angle BOQ = 2y$. Adding,

$$
\angle AOB = \angle AOQ + \angle QOB = 2x + 2y = 2(x + y) = 2\,\angle APB.
$$

If $O$ lies outside the angle $APB$, the same two isosceles triangles appear, but now $\angle APB = y - x$ and $\angle AOB = 2y - 2x$ (or the other way round), so again $\angle AOB = 2\,\angle APB$. The argument also works when $\angle APB$ is obtuse, as long as $\angle AOB$ is measured as the reflex angle on the side away from $P$.
:::

Two famous results follow at once.

::: corollary The angle in a semicircle {#cor-semicircle}
If $AB$ is a diameter and $P$ is any other point on the circle, then $\angle APB = 90^\circ$.
:::

::: proof
The angle at the centre is the straight angle $\angle AOB = 180^\circ$, so by [[#thm-centre]] $\angle APB = \tfrac12 \times 180^\circ = 90^\circ$.
:::

::: corollary Angles in the same segment {#cor-same-segment}
Angles subtended by the same arc at points on the circumference in the same segment are equal: if $P$ and $Q$ are on the same side of the chord $AB$, then $\angle APB = \angle AQB$.
:::

::: proof
By [[#thm-centre]] both angles are half of the same angle at the centre, $\angle AOB$.
:::

::: example Using the angle at the centre {#ex-centre}
$A$, $B$, $C$ and $D$ are points on a circle with centre $O$. $C$ lies on the major arc $AB$ and $D$ on the minor arc. $\angle AOB = 130^\circ$. Find $\angle ACB$ and $\angle ADB$, giving reasons.
::: solution
$\angle ACB = \tfrac12 \times 130^\circ = 65^\circ$ (angle at the centre is twice the angle at the circumference).

$ACBD$ is a cyclic quadrilateral with $C$ and $D$ opposite each other, so $\angle ADB = 180^\circ - 65^\circ = 115^\circ$ (opposite angles of a cyclic quadrilateral add up to $180^\circ$ — proved in [[#thm-cyclic]] below).

Check with the angle at the centre: $D$ is subtended by the major arc, whose angle at the centre is the reflex angle $360^\circ - 130^\circ = 230^\circ$, and half of that is $115^\circ$.
:::
:::

::: example An angle in a semicircle {#ex-semicircle}
$AB$ is a diameter of a circle and $C$ is a point on the circle with $\angle CAB = 34^\circ$. Find $\angle ABC$.
::: solution
$\angle ACB = 90^\circ$ (angle in a semicircle). The angles of triangle $ABC$ add up to $180^\circ$, so

$$
\angle ABC = 180^\circ - 90^\circ - 34^\circ = 56^\circ.
$$
:::
:::

::: warning Is that really the centre?
[[#thm-centre]] needs the angle at the **centre**, and [[#cor-semicircle]] needs a **diameter**. A chord that looks as if it passes through the centre, or a point marked in the middle of a circle, may not be the centre at all. Only use these theorems when the question tells you that $O$ is the centre, or that $AB$ is a diameter, or you can prove it.
:::

::: quiz
$P$ and $Q$ are on the major arc of the chord $AB$, and $\angle APB = 38^\circ$. What is $\angle AQB$, and what is the angle $AOB$ at the centre $O$?
- [ ] $\angle AQB = 38^\circ$, $\angle AOB = 19^\circ$
- [x] $\angle AQB = 38^\circ$, $\angle AOB = 76^\circ$
- [ ] $\angle AQB = 142^\circ$, $\angle AOB = 76^\circ$
- [ ] $\angle AQB = 76^\circ$, $\angle AOB = 38^\circ$
::: solution
$P$ and $Q$ are in the same segment, so $\angle AQB = \angle APB = 38^\circ$ (angles in the same segment). The angle at the centre is twice this: $76^\circ$.
:::
:::

## Cyclic quadrilaterals

::: theorem Opposite angles of a cyclic quadrilateral {#thm-cyclic}
In a cyclic quadrilateral $ABCD$, opposite angles add up to $180^\circ$:

$$
\angle A + \angle C = 180^\circ \qquad\text{and}\qquad \angle B + \angle D = 180^\circ.
$$
:::

::: proof
Let $O$ be the centre. The angle at $A$ is subtended by the arc $BCD$, and the angle at $C$ by the other arc $BAD$. By [[#thm-centre]] the angles at the centre subtended by these two arcs are $2\angle A$ and $2\angle C$. Together the two arcs make up the whole circle, so these two angles at the centre make a full turn:

$$
2\angle A + 2\angle C = 360^\circ \quad\Longrightarrow\quad \angle A + \angle C = 180^\circ.
$$

The angles of any quadrilateral add up to $360^\circ$, so $\angle B + \angle D = 360^\circ - 180^\circ = 180^\circ$ too.
:::

The **converse** is also true: if the opposite angles of a quadrilateral add up to $180^\circ$, its four vertices lie on a circle. This gives a way to *prove* that four points are concyclic.

::: widget polygon
points: 5,0; 0,5; -4,-3; 3,-4
angles: true
caption: The four corners of this quadrilateral lie on the circle of radius $5$ about the origin, since $3^2 + 4^2 = 5^2$. Its opposite angles are about $108.4^\circ$ and $71.6^\circ$, which add up to $180^\circ$. Drag a corner off the circle (for example to $(4, 4)$) and the opposite angles no longer add up to $180^\circ$.
:::

::: example Angles in a cyclic quadrilateral {#ex-cyclic}
$ABCD$ is a cyclic quadrilateral with $\angle A = 3x$, $\angle C = x + 20^\circ$ and $\angle B = 2x - 5^\circ$. Find $x$ and all four angles.
::: solution
Opposite angles of a cyclic quadrilateral add up to $180^\circ$:

$$
3x + (x + 20^\circ) = 180^\circ \quad\Longrightarrow\quad 4x = 160^\circ \quad\Longrightarrow\quad x = 40^\circ.
$$

So $\angle A = 120^\circ$, $\angle C = 60^\circ$ and $\angle B = 2(40^\circ) - 5^\circ = 75^\circ$, and then $\angle D = 180^\circ - 75^\circ = 105^\circ$ (opposite angles again). Check: $120 + 75 + 60 + 105 = 360$.
:::
:::

## Chords

::: theorem The perpendicular from the centre to a chord {#thm-chord}
The perpendicular from the centre of a circle to a chord bisects the chord. Conversely, the line from the centre to the midpoint of a chord is perpendicular to the chord, and the perpendicular bisector of any chord passes through the centre.
:::

::: proof
Let the chord be $AB$ and let the perpendicular from $O$ meet it at $M$. Triangles $OMA$ and $OMB$ both have a right angle at $M$, their hypotenuses $OA$ and $OB$ are equal (radii), and they share the side $OM$. So they are congruent (RHS), and $AM = MB$.

For the converse, if $M$ is the midpoint, then $OA = OB$, $AM = BM$ and $OM$ is common, so triangles $OMA$ and $OMB$ are congruent (SSS). Hence $\angle OMA = \angle OMB$, and since they add up to $180^\circ$, each is $90^\circ$. So the line $OM$ is the perpendicular bisector of $AB$, and it passes through $O$.
:::

::: example How far is the chord from the centre? {#ex-chord}
A circle has radius $13$ cm. A chord has length $24$ cm. How far is the chord from the centre?
::: solution
Let $M$ be the foot of the perpendicular from the centre $O$ to the chord $AB$. By [[#thm-chord]], $M$ is the midpoint, so $AM = 12$ cm. Triangle $OMA$ has a right angle at $M$ and hypotenuse $OA = 13$ cm, so by Pythagoras

$$
OM = \sqrt{13^2 - 12^2} = \sqrt{169 - 144} = \sqrt{25} = 5 \text{ cm}.
$$
:::
:::

::: application Finding the centre of a circle
To find the centre of a round plate or a circular arch, draw two chords that are not parallel and construct their perpendicular bisectors ([[geometric-reasoning/constructions]]). By [[#thm-chord]] each bisector passes through the centre, so the centre is where they cross. Archaeologists use the same idea to find the size of a whole plate from a broken piece of its rim.
:::

## Tangents

::: theorem Tangent and radius {#thm-tangent}
A tangent to a circle is perpendicular to the radius at the point of contact.
:::

::: proof
Let the tangent touch the circle at $T$, so $OT = r$. Every other point $Q$ of the tangent lies outside the circle (the tangent meets the circle only at $T$), so $OQ > r = OT$. Hence $T$ is the point of the tangent closest to $O$.

Now let $F$ be the foot of the perpendicular from $O$ to the tangent. If $F$ were not $T$, then $\triangle OFT$ would have a right angle at $F$, and its hypotenuse $OT$ would be longer than $OF$ — but $T$ is the closest point, so that is impossible. So $F = T$, and the radius $OT$ is perpendicular to the tangent.
:::

::: theorem Two tangents from a point {#thm-two-tangents}
The two tangents from a point outside a circle to the circle are equal in length, and the line joining the point to the centre bisects the angle between them.
:::

::: proof
Let the tangents from $T$ touch the circle at $A$ and $B$. By [[#thm-tangent]], $\angle OAT = \angle OBT = 90^\circ$. The triangles $OAT$ and $OBT$ have the common hypotenuse $OT$ and $OA = OB$ (radii), so they are congruent (RHS). Hence $TA = TB$ and $\angle OTA = \angle OTB$.
:::

::: example Two tangents {#ex-tangents}
$TA$ and $TB$ are tangents from $T$ to a circle with centre $O$, and $\angle ATB = 48^\circ$. $C$ is a point on the major arc $AB$. Find $\angle AOB$, $\angle ACB$ and $\angle TAB$.
::: solution
$\angle OAT = \angle OBT = 90^\circ$ (tangent perpendicular to radius). The angles of quadrilateral $OATB$ add up to $360^\circ$, so

$$
\angle AOB = 360^\circ - 90^\circ - 90^\circ - 48^\circ = 132^\circ.
$$

$\angle ACB = \tfrac12 \times 132^\circ = 66^\circ$ (angle at the centre is twice the angle at the circumference).

$TA = TB$ (tangents from a point are equal), so $\triangle TAB$ is isosceles and $\angle TAB = \dfrac{180^\circ - 48^\circ}{2} = 66^\circ$. It is no accident that this equals $\angle ACB$: that is the next theorem.
:::
:::

::: theorem The alternate segment theorem {#thm-alternate}
The angle between a tangent and a chord through the point of contact is equal to the angle subtended by the chord at any point in the alternate segment (the segment on the other side of the chord).
:::

::: proof
Let the tangent touch the circle at $A$, let $AB$ be the chord and let $T$ be a point on the tangent, with $\theta = \angle TAB$ an acute angle. Let $C$ be a point on the circle on the other side of $AB$ from $T$. We prove $\angle ACB = \theta$.

Draw the diameter $AD$. Then $\angle DAT = 90^\circ$ (tangent perpendicular to radius), so $\angle DAB = 90^\circ - \theta$. Also $\angle ABD = 90^\circ$ (angle in a semicircle), so in triangle $ABD$

$$
\angle ADB = 180^\circ - 90^\circ - (90^\circ - \theta) = \theta.
$$

Finally $D$ and $C$ are in the same segment of the chord $AB$, so $\angle ACB = \angle ADB = \theta$ (angles in the same segment). If $\theta$ is obtuse, apply this to the angle on the other side of the chord, $180^\circ - \theta$, and use [[#thm-cyclic]].
:::

::: example The alternate segment theorem {#ex-alternate}
$A$, $B$ and $C$ lie on a circle. The line $TA$ is a tangent at $A$, with $T$ on the opposite side of $AB$ from $C$. $\angle TAB = 70^\circ$ and $\angle BAC = 50^\circ$. Find $\angle ACB$ and $\angle ABC$.
::: solution
$\angle ACB = \angle TAB = 70^\circ$ (alternate segment theorem). In triangle $ABC$,

$$
\angle ABC = 180^\circ - 50^\circ - 70^\circ = 60^\circ.
$$
:::
:::

::: warning Name the theorem, not the picture
In an exam, "angles in a circle" or "circle theorem" is not a reason. Write the theorem in full: "angle at the centre is twice the angle at the circumference", "angles in the same segment are equal", "tangent is perpendicular to radius", "alternate segment theorem". And use the alternate segment theorem only with a **tangent** and a chord **from the point of contact**.
:::

::: quiz
$TA$ is a tangent at $A$ and $AB$ is a diameter. What is $\angle TAB$?
- [ ] $45^\circ$
- [x] $90^\circ$
- [ ] $180^\circ$
- [ ] It depends on the circle.
::: solution
A diameter through $A$ is along the radius $OA$, and the tangent at $A$ is perpendicular to the radius. So $\angle TAB = 90^\circ$. This agrees with the alternate segment theorem: the angle in the alternate segment is an angle in a semicircle.
:::
:::

::: widget plot
f: sqrt(25 - x^2); -sqrt(25 - x^2)
x: -6, 6
y: -6, 6
equal: true
points: -5,0; 5,0; 3,4; -4,3; 0,-5
caption: The circle $x^2 + y^2 = 25$ with the diameter from $(-5, 0)$ to $(5, 0)$ and three more points on the circle. Work out the gradients of the lines from $(-5, 0)$ and from $(5, 0)$ to $(3, 4)$: they are $\tfrac12$ and $-2$, whose product is $-1$, so the angle at $(3, 4)$ is a right angle. Do the same for $(-4, 3)$ and $(0, -5)$ — the angle in a semicircle every time.
:::

::: history
Greek tradition credits Thales of Miletus, around $600$ BC, with discovering and proving that the angle in a semicircle is a right angle, which is why the result is often called **Thales' theorem**; what we know of him comes from writers who lived centuries later. Around $300$ BC Euclid gathered the theory of the circle in Book III of his *Elements*. It contains the perpendicular bisector of a chord, the tangent perpendicular to the radius, the angle at the centre, angles in the same segment, cyclic quadrilaterals and the alternate segment theorem — essentially the list in this lesson, with proofs close to ours.
:::

## Where this leads

The circle theorems are the raw material of [[similarity-circles-vectors/geometric-proof]], where they combine with congruent and similar triangles in longer arguments, including the intersecting chords theorem. With coordinates, circles become equations $(x - a)^2 + (y - b)^2 = r^2$ in [[functions-and-graphs/circles-and-coordinate-geometry]], where the tangent–radius fact gives the equation of a tangent. Competition problems with circles are in [[olympiad-geometry-1/circle-problems]] and [[olympiad-geometry-2/cyclic-quadrilaterals]].

::: summary
- The angle at the centre is twice the angle at the circumference subtended by the same arc.
- The angle in a semicircle is $90^\circ$; angles in the same segment are equal.
- Opposite angles of a cyclic quadrilateral add up to $180^\circ$.
- The perpendicular from the centre to a chord bisects the chord, and the perpendicular bisector of a chord passes through the centre.
- A tangent is perpendicular to the radius at the point of contact; the two tangents from an outside point are equal.
- Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.
- Every theorem comes from isosceles triangles of radii, congruent triangles and angle sums — and every step of an answer needs its reason.
:::

## Exercises

::: exercise Angle at the centre {level=1 check="52"}
$A$, $B$ and $C$ lie on a circle with centre $O$, and $C$ is on the major arc $AB$. $\angle AOB = 104^\circ$. Find $\angle ACB$ in degrees.
::: solution
$\angle ACB = \tfrac12 \times 104^\circ = 52^\circ$ (angle at the centre is twice the angle at the circumference).
:::
:::

::: exercise In a semicircle {level=1 check="63"}
$AB$ is a diameter of a circle and $C$ is on the circle. $\angle ABC = 27^\circ$. Find $\angle BAC$ in degrees.
::: solution
$\angle ACB = 90^\circ$ (angle in a semicircle), so $\angle BAC = 180^\circ - 90^\circ - 27^\circ = 63^\circ$ (angles in a triangle).
:::
:::

::: exercise A cyclic quadrilateral {level=1 check="82"}
$PQRS$ is a cyclic quadrilateral with $\angle P = 98^\circ$. Find $\angle R$ in degrees.
::: solution
$\angle R = 180^\circ - 98^\circ = 82^\circ$ (opposite angles of a cyclic quadrilateral add up to $180^\circ$).
:::
:::

::: exercise Length of a tangent {level=2 check="15"}
A circle has centre $O$ and radius $8$ cm. A point $T$ is $17$ cm from $O$. Find the length of a tangent from $T$ to the circle.
::: solution
Let the tangent touch the circle at $A$. Then $\angle OAT = 90^\circ$ (tangent perpendicular to radius), so by Pythagoras $TA = \sqrt{17^2 - 8^2} = \sqrt{289 - 64} = \sqrt{225} = 15$ cm.
:::
:::

::: exercise An isosceles triangle of radii {level=2 check="62"}
$A$, $B$ and $C$ lie on a circle with centre $O$, with $C$ on the major arc $AB$. $\angle OAB = 28^\circ$. Find $\angle ACB$ in degrees.
::: solution
$OA = OB$ (radii), so $\angle OBA = \angle OAB = 28^\circ$ (base angles of an isosceles triangle) and $\angle AOB = 180^\circ - 2 \times 28^\circ = 124^\circ$ (angles in a triangle). Then $\angle ACB = \tfrac12 \times 124^\circ = 62^\circ$ (angle at the centre is twice the angle at the circumference).
:::
:::

::: exercise From the centre angle to the tangents {level=2 check="70"}
$TA$ and $TB$ are tangents from $T$ to a circle with centre $O$, and $\angle AOB = 110^\circ$. Find $\angle ATB$ in degrees.
::: solution
$\angle OAT = \angle OBT = 90^\circ$ (tangent perpendicular to radius). In quadrilateral $OATB$: $\angle ATB = 360^\circ - 90^\circ - 90^\circ - 110^\circ = 70^\circ$.
:::
:::

::: exercise Splitting an angle {level=2 check="105"}
$ABCD$ is a cyclic quadrilateral with diagonal $AC$. $\angle BAC = 35^\circ$ and $\angle CAD = 40^\circ$. Find $\angle BCD$ in degrees.
::: solution
$\angle BAD = \angle BAC + \angle CAD = 35^\circ + 40^\circ = 75^\circ$. Opposite angles of a cyclic quadrilateral add up to $180^\circ$, so $\angle BCD = 180^\circ - 75^\circ = 105^\circ$.
:::
:::

::: exercise Two parallel chords {level=3 check="23"}
A circle has radius $17$ cm. Two parallel chords of lengths $16$ cm and $30$ cm lie on opposite sides of the centre. Find the distance between the chords.
::: hint
Find the distance of each chord from the centre, using [[#thm-chord]] and Pythagoras.
:::
::: solution
The perpendicular from the centre bisects each chord, and since the chords are parallel the two perpendiculars lie along one line through the centre. For the $16$ cm chord, the half-chord is $8$ cm and the distance from the centre is $\sqrt{17^2 - 8^2} = \sqrt{225} = 15$ cm. For the $30$ cm chord, the half-chord is $15$ cm and the distance is $\sqrt{17^2 - 15^2} = \sqrt{64} = 8$ cm. They are on opposite sides of the centre, so the distance between them is $15 + 8 = 23$ cm.
:::
:::

::: exercise A cyclic parallelogram {level=3}
Prove that if a parallelogram is cyclic, it is a rectangle.
::: hint
What do you know about opposite angles of a parallelogram, and of a cyclic quadrilateral?
:::
::: solution
Let $ABCD$ be a parallelogram whose vertices lie on a circle. In a parallelogram opposite angles are equal, so $\angle A = \angle C$. In a cyclic quadrilateral opposite angles add up to $180^\circ$, so $\angle A + \angle C = 180^\circ$. Hence $2\angle A = 180^\circ$ and $\angle A = \angle C = 90^\circ$. In the same way $\angle B = \angle D = 90^\circ$. All four angles are right angles, so $ABCD$ is a rectangle.
:::
:::

::: exercise The exterior angle of a cyclic quadrilateral {level=3}
$ABCD$ is a cyclic quadrilateral and the side $BC$ is extended beyond $C$ to a point $E$. Prove that the exterior angle $\angle DCE$ equals the interior opposite angle $\angle DAB$.
::: solution
$B$, $C$ and $E$ lie on a straight line, so $\angle DCE = 180^\circ - \angle BCD$ (angles on a straight line). Opposite angles of a cyclic quadrilateral add up to $180^\circ$, so $\angle DAB = 180^\circ - \angle BCD$. The two angles are equal to the same thing, so $\angle DCE = \angle DAB$.
:::
:::

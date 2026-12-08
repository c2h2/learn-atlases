A calculator says $\sin 60^\circ = 0.8660254\ldots$, and the digits go on for ever without repeating. Yet this number has a neat exact form, $\dfrac{\sqrt3}{2}$, and so do the sine, cosine and tangent of $30^\circ$ and $45^\circ$. These exact values come from two very familiar shapes, a square and an equilateral triangle, and exam questions expect you to know them and use them without a calculator.

In the second half of this lesson we take trigonometry into three dimensions. A cuboid, a pyramid or a wedge is full of right-angled triangles; the skill is to find the right one, draw it flat, and then use the methods of [[trigonometry/right-angled-triangles]].

## Two special triangles

::: definition The two special triangles {#def-special}
The **half-square** is the right-angled triangle obtained by cutting a square of side $1$ along a diagonal. Its angles are $45^\circ$, $45^\circ$ and $90^\circ$.

The **half-equilateral triangle** is the right-angled triangle obtained by cutting an equilateral triangle of side $2$ along a line of symmetry. Its angles are $30^\circ$, $60^\circ$ and $90^\circ$.
:::

The sides of both triangles follow from Pythagoras' theorem. The half-square has two sides of $1$, so its hypotenuse is $\sqrt{1^2 + 1^2} = \sqrt2$. The half-equilateral triangle has hypotenuse $2$ (a side of the equilateral triangle) and shortest side $1$ (half of the base); its third side, the height of the equilateral triangle, is $\sqrt{2^2 - 1^2} = \sqrt3$.

::: widget polygon
sides: 3
size: 2
symmetry: true
angles: true
lengths: true
caption: An equilateral triangle of side $2$. Turn on the lines of symmetry: each one cuts the triangle into two right-angled triangles with angles $30^\circ$, $60^\circ$ and $90^\circ$ and sides $1$, $\sqrt3$ and $2$.
:::

::: theorem Exact values for 45° {#thm-45}
$$
\sin 45^\circ = \cos 45^\circ = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}, \qquad \tan 45^\circ = 1.
$$
:::

::: proof
In the half-square, from either $45^\circ$ angle the opposite and adjacent sides are both $1$ and the hypotenuse is $\sqrt2$. So $\sin 45^\circ = \dfrac{1}{\sqrt2}$, $\cos 45^\circ = \dfrac{1}{\sqrt2}$ and $\tan 45^\circ = \dfrac11 = 1$. Rationalising the denominator as in [[quadratics/surds]], $\dfrac{1}{\sqrt2} = \dfrac{\sqrt2}{2}$.
:::

::: theorem Exact values for 30° and 60° {#thm-30-60}
$$
\sin 30^\circ = \frac12, \quad \cos 30^\circ = \frac{\sqrt3}{2}, \quad \tan 30^\circ = \frac{1}{\sqrt3} = \frac{\sqrt3}{3},
$$

$$
\sin 60^\circ = \frac{\sqrt3}{2}, \quad \cos 60^\circ = \frac12, \quad \tan 60^\circ = \sqrt3.
$$
:::

::: proof
In the half-equilateral triangle the hypotenuse is $2$. The side of length $1$ is opposite the $30^\circ$ angle (it is half of the base, and the $30^\circ$ angle is at the top), and the side of length $\sqrt3$ is opposite the $60^\circ$ angle. From the $30^\circ$ angle: opposite $1$, adjacent $\sqrt3$, hypotenuse $2$, giving the first line. From the $60^\circ$ angle the opposite and adjacent sides swap, giving the second line.
:::

To these we add the two end values. Picture a right-angled triangle with hypotenuse $1$: as the angle shrinks towards $0^\circ$ the opposite side shrinks to $0$ and the adjacent side grows to $1$, and as the angle grows towards $90^\circ$ the reverse happens. So we take $\sin 0^\circ = 0$, $\cos 0^\circ = 1$, $\sin 90^\circ = 1$, $\cos 90^\circ = 0$, and $\tan 0^\circ = 0$; $\tan 90^\circ$ is undefined, since the adjacent side becomes $0$. In [[trigonometry/trig-graphs]] these values become part of a definition that works for every angle.

| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\dfrac12$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt3}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac12$ | $0$ |
| $\tan\theta$ | $0$ | $\dfrac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | undefined |

::: intuition A pattern to remember
Write the sines as $\dfrac{\sqrt0}{2}, \dfrac{\sqrt1}{2}, \dfrac{\sqrt2}{2}, \dfrac{\sqrt3}{2}, \dfrac{\sqrt4}{2}$: the numbers under the root count $0, 1, 2, 3, 4$. The cosines are the same list backwards, as [[trigonometry/right-angled-triangles#thm-complement]] says they must be, since $\cos\theta = \sin(90^\circ - \theta)$. And every tangent is sine divided by cosine; for example $\tan 60^\circ = \dfrac{\sqrt3/2}{1/2} = \sqrt3$. Better still, learn to sketch the two triangles in a few seconds: then nothing needs to be memorised, and you can rebuild the whole table in an exam even if your memory lets you down.
:::

::: example Exact lengths {#ex-exact-sides}
(a) A right-angled triangle has hypotenuse $10$ cm and an angle of $60^\circ$. Find the exact length of the side opposite the $60^\circ$ angle.

(b) In a right-angled triangle, the side adjacent to an angle of $30^\circ$ is $6$ cm. Find the exact length of the opposite side.
::: solution
(a) $x = 10\sin 60^\circ = 10 \times \dfrac{\sqrt3}{2} = 5\sqrt3$ cm.

(b) $\tan 30^\circ = \dfrac{x}{6}$, so $x = 6\tan 30^\circ = 6 \times \dfrac{\sqrt3}{3} = 2\sqrt3$ cm.
:::
:::

::: example The area of an equilateral triangle {#ex-equilateral}
Show that an equilateral triangle of side $a$ has area $\dfrac{\sqrt3}{4}a^2$, and find the exact area when $a = 6$ cm.
::: solution
Take the base to be one side, of length $a$. The height runs from the top vertex to the midpoint of the base and makes a right-angled triangle with hypotenuse $a$ and a $60^\circ$ angle at the base. The height is opposite that angle, so

$$
\text{height} = a\sin 60^\circ = \frac{\sqrt3}{2}a, \qquad \text{area} = \frac12 \times a \times \frac{\sqrt3}{2}a = \frac{\sqrt3}{4}a^2.
$$

For $a = 6$: area $= \dfrac{\sqrt3}{4} \times 36 = 9\sqrt3$ cm², about $15.6$ cm².
:::
:::

::: warning Surds are not decimals
"Exact" means leave the answer as a surd or a fraction, such as $5\sqrt3$. Writing $8.66$ loses marks when an exact value is asked for. Also take care with the order of operations: $\sin 30^\circ \times 4 = 2$, but $\sin(30^\circ \times 4) = \sin 120^\circ$, a different number.
:::

::: quiz
What is the exact value of $\tan 30^\circ \times \tan 60^\circ$?
- [ ] $\sqrt3$
- [x] $1$
- [ ] $\dfrac{1}{3}$
- [ ] $3$
::: solution
$\tan 30^\circ = \dfrac{1}{\sqrt3}$ and $\tan 60^\circ = \sqrt3$, so the product is $1$. This is no accident: in the half-equilateral triangle, opposite and adjacent swap between the two angles, so the two tangents are reciprocals.
:::
:::

## Lengths in three dimensions

In a 3D problem, the first job is always to find a right-angled triangle that contains the length or angle you want, and to draw it flat on the page. Many such triangles stand upright inside the solid, with one side along the base and one side vertical.

::: theorem Pythagoras in three dimensions {#thm-3d-pythagoras}
A cuboid with length $a$, width $b$ and height $c$ has a **space diagonal** (from a bottom corner to the opposite top corner) of length

$$
d = \sqrt{a^2 + b^2 + c^2}.
$$ {#eq-space-diagonal}
:::

::: proof
Let the bottom face be the rectangle $ABCD$ with $AB = a$ and $BC = b$, and let $G$ be the top corner directly above $C$, so $CG = c$. In the bottom face, triangle $ABC$ has a right angle at $B$, so $AC^2 = a^2 + b^2$. The edge $CG$ is vertical, so it is perpendicular to every line in the bottom face, in particular to $AC$: triangle $ACG$ has a right angle at $C$. Hence

$$
AG^2 = AC^2 + CG^2 = a^2 + b^2 + c^2,
$$

and taking the positive square root gives [[#eq-space-diagonal]].
:::

A cube of side $a$ has space diagonal $\sqrt{3a^2} = a\sqrt3$.

The space diagonal is the longest straight line that fits inside a cuboid. A box $50$ cm by $40$ cm by $30$ cm, for instance, holds a thin rod up to $\sqrt{2500 + 1600 + 900} = \sqrt{5000} \approx 70.7$ cm long, although its longest edge is only $50$ cm. A face diagonal, $\sqrt{50^2 + 40^2} \approx 64.0$ cm, would not be enough: tilting the rod upwards as well as across the box gains the extra length. Notice how the proof used *two* right-angled triangles, one lying flat in the base and one standing upright. That pattern — flat triangle first, then upright triangle — is the plan for almost every 3D problem. The same theorem gives the distance between two points in space: from $(x_1, y_1, z_1)$ to $(x_2, y_2, z_2)$ it is $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$.

## Angles in three dimensions

What is the angle between a sloping line and a flat floor? A line meets a plane at many angles, depending on the direction you measure in, so we need a definition.

::: definition The angle between a line and a plane {#def-line-plane}
Let a line meet a plane at a point $P$, and let $Q$ be another point of the line. Drop a perpendicular from $Q$ to the plane, meeting it at $R$. The line $PR$ is the **projection** of the line onto the plane (its "shadow" with the light directly overhead). The **angle between the line and the plane** is the angle $QPR$ between the line and its projection.
:::

Triangle $PQR$ has a right angle at $R$, so the angle between a line and a plane is always found in a right-angled triangle: the vertical side $QR$ is opposite it, and the projection $PR$ is adjacent.

::: widget polygon
sides: 4
size: 4
diagonals: true
angles: true
caption: The base of a square-based pyramid seen from above. The apex sits above the point where the diagonals cross. Each slant edge projects onto half a diagonal, and each sloping face projects onto the segment from the centre to the midpoint of a side, half the side long.
:::

::: example A diagonal in a cuboid {#ex-cuboid}
A cuboid measures $3$ cm by $4$ cm by $12$ cm high. Find the length of its space diagonal, and the angle between the space diagonal and the base.
::: solution
By [[#thm-3d-pythagoras]], $d = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{169} = 13$ cm.

The projection of the space diagonal onto the base is the diagonal of the base, of length $\sqrt{3^2 + 4^2} = 5$ cm. In the upright triangle formed by the base diagonal, the vertical edge ($12$ cm) and the space diagonal, the angle $\theta$ with the base has opposite $12$ and adjacent $5$:

$$
\tan\theta = \frac{12}{5} \quad\Longrightarrow\quad \theta = \tan^{-1}(2.4) = 67.4^\circ \text{ (to 1 d.p.)}.
$$
:::
:::

::: example A square-based pyramid {#ex-pyramid}
A pyramid has a square base $ABCD$ of side $6$ cm and apex $V$ vertically above the centre $M$ of the base, with $VM = 4$ cm. Find (a) the length of the edge $VA$; (b) the angle between $VA$ and the base; (c) the angle between the face $VAB$ and the base.
::: solution
(a) $M$ is the midpoint of the diagonal $AC$, which has length $\sqrt{6^2 + 6^2} = 6\sqrt2$, so $AM = 3\sqrt2$. Triangle $VMA$ has a right angle at $M$:

$$
VA = \sqrt{(3\sqrt2)^2 + 4^2} = \sqrt{18 + 16} = \sqrt{34} \approx 5.83 \text{ cm}.
$$

(b) The projection of $VA$ onto the base is $MA$. So $\tan\angle VAM = \dfrac{4}{3\sqrt2}$, and the angle is $43.3^\circ$ (to 1 d.p.).

(c) The face $VAB$ meets the base along $AB$. Let $N$ be the midpoint of $AB$. Then $MN = 3$ cm, and both $VN$ and $MN$ are perpendicular to $AB$ (by symmetry), so the angle between the face and the base is angle $VNM$. In the right-angled triangle $VMN$, $\tan\angle VNM = \dfrac43$, so the angle is $53.1^\circ$ (to 1 d.p.). The face is steeper than the edge, because $N$ is closer to the centre than $A$ is.
:::
:::

::: example A wedge {#ex-wedge}
A wedge has a horizontal rectangular base $ABCD$ with $AB = 8$ cm and $BC = 6$ cm. The edges $CE$ and $DF$ are vertical, each $3$ cm long, and the sloping face is the rectangle $ABEF$. Find (a) the length of $AE$; (b) the angle between $AE$ and the base; (c) the angle between the sloping face and the base.
::: solution
(a) $E$ is vertically above $C$, so the projection of $AE$ onto the base is the diagonal $AC = \sqrt{8^2 + 6^2} = 10$ cm. Triangle $ACE$ has a right angle at $C$, so $AE = \sqrt{10^2 + 3^2} = \sqrt{109} \approx 10.4$ cm.

(b) In triangle $ACE$ the angle at $A$ has opposite side $CE = 3$ and adjacent side $AC = 10$, so $\tan\theta = \dfrac{3}{10}$ and $\theta = 16.7^\circ$ (to 1 d.p.).

(c) The sloping face meets the base along $AB$. The edge $BC$ lies in the base and $BE$ lies in the face, and both are perpendicular to $AB$. So the angle between the face and the base is angle $EBC$, with $\tan\angle EBC = \dfrac{3}{6}$, giving $26.6^\circ$ (to 1 d.p.).

The line $AE$ climbs less steeply than the face itself. Of all the lines in a sloping face, the steepest are those perpendicular to the edge where the face meets the base; any other line, like $AE$, runs partly sideways.
:::
:::

::: remark The angle between two planes
Part (c) of [[#ex-pyramid]] and of [[#ex-wedge]] used the standard way to measure the angle between two planes that meet in a line: take a point on the line, draw a line in *each* plane perpendicular to the common line, and measure the angle between those two lines. For a pyramid with its apex above the centre, the lines are the slant height of the face and the segment from the centre to the midpoint of a side.
:::

::: warning Use the right triangle
In part (b) it is tempting to use the triangle $VAB$, which is easy to see in the picture. But that triangle is sloping, not upright, and has no right angle, so SOHCAHTOA does not apply to it. The angle with the base always lives in a vertical triangle whose bottom side lies in the base.
:::

::: application Roofs, ramps and stairs
Builders talk about the **pitch** of a roof, the angle its slope makes with the horizontal; it is exactly the angle between a plane and the horizontal in the sense above. The same calculation, with a vertical height and a horizontal run, is used to check that a wheelchair ramp or a staircase is not too steep, and to work out the length of a diagonal brace in a frame.
:::

::: quiz
A cube has side $2$ cm. What is the length of its space diagonal?
- [ ] $2\sqrt2$ cm
- [x] $2\sqrt3$ cm
- [ ] $6$ cm
- [ ] $4$ cm
::: solution
$\sqrt{2^2 + 2^2 + 2^2} = \sqrt{12} = 2\sqrt3 \approx 3.46$ cm. ($2\sqrt2$ is only the diagonal of a face, and $6$ adds the three edges instead of using Pythagoras.)
:::
:::

::: history
Ptolemy's *Almagest*, written around AD 150, contains a table of chords for every half degree. He did not measure them: he started from exact values obtained from regular polygons drawn in a circle — the hexagon gives the chord of $60^\circ$, the square the chord of $90^\circ$, and the pentagon and decagon of Euclid's *Elements* give the chords of $72^\circ$ and $36^\circ$ — and then used geometric theorems to combine and halve angles. Our exact values for $30^\circ$, $45^\circ$ and $60^\circ$ are the same idea in modern form.
:::

## Where this leads

The exact values are used throughout the rest of the course: in [[trigonometry/trig-graphs]] they give the exact values of sine and cosine for angles such as $150^\circ$ and $225^\circ$, in [[trigonometry/radians]] the same angles reappear as $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$ and $\dfrac{\pi}{3}$, and in [[trigonometry/addition-formulae]] they combine to give exact values such as $\sin 15^\circ$ and $\cos 75^\circ$.

::: summary
- The half-square has sides $1$, $1$, $\sqrt2$; the half-equilateral triangle has sides $1$, $\sqrt3$, $2$.
- $\sin 30^\circ = \cos 60^\circ = \dfrac12$, $\sin 45^\circ = \cos 45^\circ = \dfrac{\sqrt2}{2}$, $\sin 60^\circ = \cos 30^\circ = \dfrac{\sqrt3}{2}$.
- $\tan 30^\circ = \dfrac{\sqrt3}{3}$, $\tan 45^\circ = 1$, $\tan 60^\circ = \sqrt3$; $\tan 90^\circ$ is undefined.
- A cuboid $a \times b \times c$ has space diagonal $\sqrt{a^2 + b^2 + c^2}$.
- The angle between a line and a plane is the angle between the line and its projection onto the plane.
- In 3D problems, find an upright right-angled triangle, draw it flat, then use SOHCAHTOA or Pythagoras.
:::

## Exercises

::: exercise Adding exact values {level=1 check="1"}
Without a calculator, find the exact value of $\sin 30^\circ + \cos 60^\circ$.
::: solution
$\sin 30^\circ = \dfrac12$ and $\cos 60^\circ = \dfrac12$, so the sum is $1$.
:::
:::

::: exercise A half-square {level=1 check="4*sqrt(2)"}
A right-angled triangle has hypotenuse $8$ cm and an angle of $45^\circ$. Find the exact length of the side opposite the $45^\circ$ angle.
::: solution
$x = 8\sin 45^\circ = 8 \times \dfrac{\sqrt2}{2} = 4\sqrt2$ cm.
:::
:::

::: exercise Using tan 60° {level=1 check="5*sqrt(3)"}
In a right-angled triangle the side adjacent to an angle of $60^\circ$ is $5$ cm. Find the exact length of the opposite side.
::: solution
$\tan 60^\circ = \dfrac{x}{5}$, so $x = 5\tan 60^\circ = 5\sqrt3$ cm.
:::
:::

::: exercise A cuboid {level=2 check="7"}
Find the length of the space diagonal of a cuboid measuring $2$ cm by $3$ cm by $6$ cm.
::: solution
$\sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$ cm.
:::
:::

::: exercise A combination {level=2 check="2"}
Find the exact value of $\sin^2 45^\circ + \tan 60^\circ\cos 30^\circ$. (Here $\sin^2 45^\circ$ means $(\sin 45^\circ)^2$.)
::: solution
$\sin^2 45^\circ = \left(\dfrac{\sqrt2}{2}\right)^2 = \dfrac24 = \dfrac12$ and $\tan 60^\circ\cos 30^\circ = \sqrt3 \times \dfrac{\sqrt3}{2} = \dfrac32$. The total is $\dfrac12 + \dfrac32 = 2$.
:::
:::

::: exercise The diagonal of a cube {level=2 check="35.3"}
Find the angle between a space diagonal of a cube and its base, in degrees to $1$ decimal place.
::: solution
Let the side be $a$. The projection of the space diagonal onto the base is a face diagonal, of length $a\sqrt2$, and the vertical edge is $a$. So $\tan\theta = \dfrac{a}{a\sqrt2} = \dfrac{1}{\sqrt2}$ and $\theta = 35.26\ldots^\circ \approx 35.3^\circ$. The answer does not depend on the size of the cube.
:::
:::

::: exercise A regular hexagon {level=3 check="24*sqrt(3)"}
Find the exact area of a regular hexagon of side $4$ cm.
::: hint
Join the centre to the six corners.
:::
::: solution
Joining the centre to the corners divides the hexagon into six triangles. Each has angle $\dfrac{360^\circ}{6} = 60^\circ$ at the centre and two equal sides, so its other angles are $60^\circ$ too: each triangle is equilateral with side $4$. By [[#ex-equilateral]], each has area $\dfrac{\sqrt3}{4} \times 16 = 4\sqrt3$, so the hexagon has area $6 \times 4\sqrt3 = 24\sqrt3$ cm², about $41.6$ cm².
:::
:::

::: exercise A regular tetrahedron {level=3 check="54.7"}
A regular tetrahedron has four faces that are equilateral triangles of side $2$. Its apex lies vertically above the centre $G$ of the base triangle, and $G$ is $\dfrac23$ of the way along each line of symmetry of the base from its vertex. Find the angle between an edge from the apex and the base, in degrees to $1$ decimal place.
::: hint
How long is a line of symmetry of the base? How far is $G$ from a base vertex?
:::
::: solution
A line of symmetry of an equilateral triangle of side $2$ is its height, $\sqrt3$. So the distance from a base vertex $A$ to $G$ is $\dfrac23\sqrt3 = \dfrac{2}{\sqrt3}$. The edge $VA$ from the apex has length $2$ and projects onto $AG$, so in the right-angled triangle $VGA$,

$$
\cos\theta = \frac{AG}{VA} = \frac{2/\sqrt3}{2} = \frac{1}{\sqrt3}, \qquad \theta = \cos^{-1}\left(\frac{1}{\sqrt3}\right) = 54.73\ldots^\circ \approx 54.7^\circ.
$$
:::
:::

::: exercise Two space diagonals {level=3 check="70.5"}
Two space diagonals of a cube cross at its centre. Find the acute angle between them, in degrees to $1$ decimal place.
::: hint
Two opposite edges of the cube and the two diagonals lie in one rectangle. What are its sides?
:::
::: solution
Let the cube have side $a$ and take two opposite parallel edges, for example a bottom edge at the front and a top edge at the back. They are the short sides of a rectangle of size $a$ by $a\sqrt2$ (the long sides are face diagonals), and the diagonals of this rectangle are two space diagonals of the cube. The diagonals of a rectangle bisect each other, so from the centre, half of the short side and half of the long side make a right-angled triangle. If $\varphi$ is the angle between the diagonals that faces a short side,

$$
\tan\frac{\varphi}{2} = \frac{a/2}{a\sqrt2/2} = \frac{1}{\sqrt2}, \qquad \frac{\varphi}{2} = 35.26\ldots^\circ, \qquad \varphi = 70.52\ldots^\circ.
$$

This angle is acute, so the answer is $70.5^\circ$ (the other angle between the lines is $109.5^\circ$).
:::
:::

A radio mast can be heard up to $50$ km away. Which places on a map can hear it? Exactly those within $50$ km of the mast: a disc, bounded by a circle. If the mast is at the origin of a grid measured in kilometres, a place $(x, y)$ is exactly $50$ km away when $\sqrt{x^2 + y^2} = 50$, that is $x^2 + y^2 = 2500$. A circle, a figure from geometry, has become an **equation**, a thing from algebra.

That translation is the heart of **coordinate geometry**, the method René Descartes introduced: describe a shape by an equation, then answer geometric questions by algebra. In this chapter we find the equation of any circle, read off its centre and radius even when the equation is disguised, find tangents and chords, and decide whether a line cuts, touches or misses a circle — with the discriminant from [[quadratics/the-discriminant]].

## Distances in the plane {#sec-distance}

Everything rests on the distance between two points. If $A = (x_1, y_1)$ and $B = (x_2, y_2)$, draw the right-angled triangle with horizontal side $x_2 - x_1$ and vertical side $y_2 - y_1$. By Pythagoras ([[geometric-reasoning/pythagoras]]),

$$
AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.
$$ {#eq-distance}

The **midpoint** of $AB$ is $\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$, the average of the coordinates. And from [[sequences-and-graphs/parallel-and-perpendicular]]: lines with gradients $m_1$ and $m_2$ are perpendicular when $m_1 m_2 = -1$. These three facts are all the tools we need.

## The equation of a circle {#sec-equation}

::: definition Circle {#def-circle}
The **circle** with **centre** $C$ and **radius** $r > 0$ is the set of all points in the plane whose distance from $C$ is $r$.
:::

::: theorem Equation of a circle {#thm-circle}
The circle with centre $(a, b)$ and radius $r$ has equation

$$
(x - a)^2 + (y - b)^2 = r^2.
$$ {#eq-circle}

In particular, the circle with centre the origin and radius $r$ is $x^2 + y^2 = r^2$.
:::

::: proof
By [[#eq-distance]], the distance from $(x, y)$ to $(a, b)$ is $\sqrt{(x - a)^2 + (y - b)^2}$. The point is on the circle exactly when this equals $r$. Both sides are non-negative, so this is the same as their squares being equal: $(x - a)^2 + (y - b)^2 = r^2$.
:::

Notice the signs, exactly as in [[functions-and-graphs/transformations-of-graphs]]: the circle $(x - 3)^2 + (y + 2)^2 = 25$ is the circle $x^2 + y^2 = 25$ translated by $\begin{pmatrix} 3 \\ -2 \end{pmatrix}$, so its centre is $(3, -2)$. Also notice that the right-hand side is $r^2$, not $r$.

A point lies **inside** the circle when its distance from the centre is less than $r$, that is $(x - a)^2 + (y - b)^2 < r^2$, and **outside** when it is greater.

::: example Writing down a circle {#ex-write}
(a) Write down the equation of the circle with centre $(2, -3)$ and radius $5$. (b) Does the point $(5, 1)$ lie on it? (c) Is the point $(4, 0)$ inside or outside?
::: solution
(a) $(x - 2)^2 + (y + 3)^2 = 25$.

(b) $(5 - 2)^2 + (1 + 3)^2 = 9 + 16 = 25$: yes, it lies on the circle.

(c) $(4 - 2)^2 + (0 + 3)^2 = 4 + 9 = 13 < 25$: the point is $\sqrt{13} \approx 3.6$ from the centre, so it is inside.
:::
:::

::: widget parametric
fx: a + r*cos(t)
fy: b + r*sin(t)
t: 0, 2pi
x: -8, 8
y: -8, 8
sliders: a=2:-4:4:0.5; b=-3:-4:4:0.5; r=5:1:6:0.5
trace: true
caption: The circle $(x - a)^2 + (y - b)^2 = r^2$, traced by the point $(a + r\cos t,\ b + r\sin t)$. It starts as the circle of [[#ex-write]]. Move the centre with $a$ and $b$, and change the radius with $r$; the moving point always stays exactly $r$ from the centre.
:::

## Finding the centre and radius {#sec-general}

Expand $(x - 3)^2 + (y + 2)^2 = 25$ and you get $x^2 + y^2 - 6x + 4y - 12 = 0$. Circles are often given in this expanded form, and then the centre and radius are hidden. Completing the square — twice, once in $x$ and once in $y$ — recovers them.

::: theorem The expanded form {#thm-general}
An equation of the form

$$
x^2 + y^2 + 2gx + 2fy + c = 0
$$ {#eq-general}

represents a circle with centre $(-g, -f)$ and radius $\sqrt{g^2 + f^2 - c}$, provided $g^2 + f^2 - c > 0$. If $g^2 + f^2 - c = 0$ it is the single point $(-g, -f)$, and if $g^2 + f^2 - c < 0$ no point satisfies it.
:::

::: proof
Complete the square in $x$ and in $y$: $x^2 + 2gx = (x + g)^2 - g^2$ and $y^2 + 2fy = (y + f)^2 - f^2$. So the equation becomes

$$
(x + g)^2 + (y + f)^2 = g^2 + f^2 - c.
$$

If the right-hand side is positive, this is [[#eq-circle]] with $a = -g$, $b = -f$ and $r^2 = g^2 + f^2 - c$. If it is $0$, the sum of two squares is $0$ only when both are, so $x = -g$ and $y = -f$. If it is negative, no sum of squares can equal it.
:::

Every circle equation has the same coefficient for $x^2$ and $y^2$ (divide through to make it $1$) and no $xy$ term. An equation like $x^2 + 2y^2 = 8$ is not a circle (it is an ellipse).

::: example Completing the square twice {#ex-centre}
Find the centre and radius of the circle $x^2 + y^2 - 6x + 4y - 12 = 0$.
::: solution
Group the terms: $(x^2 - 6x) + (y^2 + 4y) = 12$. Complete each square:

$$
(x - 3)^2 - 9 + (y + 2)^2 - 4 = 12 \quad\Longrightarrow\quad (x - 3)^2 + (y + 2)^2 = 25.
$$

The centre is $(3, -2)$ and the radius is $5$. (With [[#thm-general]]: $2g = -6$, $2f = 4$, $c = -12$, so the centre is $(3, -2)$ and $r = \sqrt{9 + 4 + 12} = 5$.)
:::
:::

::: example When is it a circle? {#ex-condition}
Find the values of $k$ for which $x^2 + y^2 + 8x - 2y + k = 0$ represents a circle.
::: solution
Completing the squares: $(x + 4)^2 - 16 + (y - 1)^2 - 1 + k = 0$, so $(x + 4)^2 + (y - 1)^2 = 17 - k$. This is a circle when $17 - k > 0$, that is $k < 17$; its centre is $(-4, 1)$ and its radius $\sqrt{17 - k}$.
:::
:::

::: warning Signs and the radius
Three slips are common. First, the centre of $(x + 4)^2 + (y - 1)^2 = 9$ is $(-4, 1)$, not $(4, -1)$: the signs inside the brackets are the opposite of the coordinates. Second, the radius is the square root of the right-hand side: here $3$, not $9$. Third, when completing the square, the numbers subtracted ($16$ and $1$ in [[#ex-condition]]) must be moved to the right-hand side with the correct sign: forgetting them gives the wrong radius even though the centre is right.
:::

::: quiz
What are the centre and radius of $x^2 + y^2 + 10y = 0$?
- [ ] centre $(0, 5)$, radius $5$
- [x] centre $(0, -5)$, radius $5$
- [ ] centre $(0, -5)$, radius $25$
- [ ] it is not a circle
::: solution
$x^2 + (y + 5)^2 - 25 = 0$, so $x^2 + (y + 5)^2 = 25$: centre $(0, -5)$, radius $5$. The circle passes through the origin, as the missing constant term shows (put $x = y = 0$).
:::
:::

## Chords, tangents and the circle theorems {#sec-tangents}

Three facts from the geometry of circles ([[similarity-circles-vectors/circle-theorems]]) do most of the work in coordinate problems:

- the **tangent** at a point of a circle is perpendicular to the radius to that point;
- the perpendicular from the centre to a **chord** bisects the chord — so the centre lies on the **perpendicular bisector** of every chord;
- the angle in a semicircle is a right angle — so if $\angle APB = 90°$, then $AB$ is a diameter of the circle through $A$, $P$ and $B$.

In coordinates, each becomes a statement about gradients and midpoints.

::: example A tangent at a point {#ex-tangent}
Find the equation of the tangent to the circle $(x - 3)^2 + (y + 2)^2 = 25$ at the point $P(6, 2)$.
::: solution
First check that $P$ is on the circle: $3^2 + 4^2 = 25$ ✓. The centre is $C(3, -2)$. The gradient of the radius $CP$ is $\dfrac{2 - (-2)}{6 - 3} = \dfrac{4}{3}$. The tangent is perpendicular to it, so its gradient is $-\dfrac{3}{4}$. Through $(6, 2)$:

$$
y - 2 = -\frac{3}{4}(x - 6) \quad\Longrightarrow\quad 4y - 8 = -3x + 18 \quad\Longrightarrow\quad 3x + 4y = 26.
$$

Check: $3 \times 6 + 4 \times 2 = 26$ ✓.
:::
:::

::: example A circle through three points {#ex-three-points}
Find the equation of the circle through $A(2, 1)$, $B(6, 1)$ and $C(2, 7)$.
::: solution
$AB$ is horizontal and $AC$ is vertical, so $\angle BAC = 90°$. By the angle in a semicircle, $BC$ is a diameter. The centre is its midpoint, $\left(\dfrac{6 + 2}{2}, \dfrac{1 + 7}{2}\right) = (4, 4)$, and the radius is half of $BC = \sqrt{16 + 36} = \sqrt{52} = 2\sqrt{13}$, that is $\sqrt{13}$. The circle is

$$
(x - 4)^2 + (y - 4)^2 = 13.
$$

The chord method agrees: the perpendicular bisector of $AB$ is $x = 4$, and that of $AC$ is $y = 4$; the centre lies on both. Check $A$: $(2 - 4)^2 + (1 - 4)^2 = 4 + 9 = 13$ ✓.
:::
:::

For three points without a right angle, the second method always works: find the perpendicular bisectors of two of the chords and solve simultaneously for the point where they meet.

::: example Perpendicular bisectors {#ex-bisectors}
Find the equation of the circle through $P(1, 1)$, $Q(7, 1)$ and $R(5, 5)$.
::: solution
There is no right angle this time ($PR$ has gradient $1$, $QR$ has gradient $-2$, and $PQ$ is horizontal), so we use two chords.

Chord $PQ$: its midpoint is $(4, 1)$ and it is horizontal, so its perpendicular bisector is the vertical line $x = 4$.

Chord $PR$: its midpoint is $(3, 3)$ and its gradient is $\dfrac{5 - 1}{5 - 1} = 1$, so its perpendicular bisector has gradient $-1$: $y - 3 = -(x - 3)$, that is $y = 6 - x$.

The centre lies on both lines: $x = 4$, $y = 6 - 4 = 2$. The radius squared is the squared distance from $(4, 2)$ to $P$: $3^2 + 1^2 = 10$. The circle is $(x - 4)^2 + (y - 2)^2 = 10$.

Check $Q$: $3^2 + (-1)^2 = 10$ ✓. Check $R$: $1^2 + 3^2 = 10$ ✓.
:::
:::

The point where the perpendicular bisectors meet is the **circumcentre** of triangle $PQR$, and the circle is its **circumcircle**. Every triangle has exactly one, because the perpendicular bisectors of two sides of a triangle are never parallel, and their meeting point is the same distance from all three corners.

## Where a line meets a circle {#sec-intersections}

To find where a line meets a circle, substitute the line into the circle's equation. The result is a quadratic equation, and its discriminant decides how many meeting points there are.

::: theorem A line and a circle {#thm-line-circle}
Substitute the equation of a line into the equation of a circle to obtain a quadratic equation in one variable, with discriminant $\Delta$. Then the line

- meets the circle at **two** points (it is a **secant**, and cuts off a chord) if $\Delta > 0$;
- **touches** the circle at one point (it is a **tangent**) if $\Delta = 0$;
- **misses** the circle if $\Delta < 0$.
:::

::: proof
The points where the line and the circle meet are the pairs $(x, y)$ satisfying both equations. Each solution of the quadratic gives one value of $x$ (or of $y$), and the equation of the line then gives the other coordinate, so the meeting points correspond one to one to the real roots. By [[quadratics/the-discriminant#thm-roots]] there are two, one or none according to the sign of $\Delta$. A line meeting a circle at exactly one point is a tangent: any line through a point of the circle other than the tangent there also passes into the inside of the circle, and so crosses it a second time.
:::

::: example Two meeting points {#ex-meet}
Find where the line $y = x + 1$ meets the circle $x^2 + y^2 = 13$.
::: solution
Substitute: $x^2 + (x + 1)^2 = 13$, so $2x^2 + 2x + 1 = 13$, that is $2x^2 + 2x - 12 = 0$, or $x^2 + x - 6 = 0$. Then $(x + 3)(x - 2) = 0$, so $x = 2$ or $x = -3$. Using $y = x + 1$: the points are $(2, 3)$ and $(-3, -2)$. Check: $4 + 9 = 13$ ✓ and $9 + 4 = 13$ ✓.
:::
:::

::: example Tangent lines with a given gradient {#ex-tangent-c}
Find the values of $c$ for which the line $y = x + c$ is a tangent to the circle $x^2 + y^2 = 8$, and the points of contact.
::: solution
Substitute: $x^2 + (x + c)^2 = 8$, so $2x^2 + 2cx + c^2 - 8 = 0$. For a tangent, $\Delta = 0$:

$$
(2c)^2 - 4 \times 2 \times (c^2 - 8) = 4c^2 - 8c^2 + 64 = 64 - 4c^2 = 0,
$$

so $c^2 = 16$ and $c = 4$ or $c = -4$.

For $c = 4$ the repeated root is $x = -\dfrac{2c}{2 \times 2} = -2$, so $y = 2$: the point $(-2, 2)$. For $c = -4$: $x = 2$, $y = -2$, the point $(2, -2)$. Check: $4 + 4 = 8$ ✓. The two points are at opposite ends of a diameter, as they must be for two parallel tangents.
:::
:::

::: widget plot
f: sqrt(8 - x^2); -sqrt(8 - x^2); x + c
x: -5, 5
y: -5, 5
equal: true
sliders: c=0:-6:6:0.25
labels: x^2+y^2=8\ \text{(top)}; x^2+y^2=8\ \text{(bottom)}; y=x+c
caption: The circle $x^2 + y^2 = 8$, drawn as its top and bottom halves, and the line $y = x + c$ of [[#ex-tangent-c]]. For $\lvert c\rvert < 4$ the line cuts a chord; slide $c$ to exactly $4$ or $-4$ and it just touches; beyond that it misses.
:::

::: remark The distance method
There is a second way to decide between the three cases: compare the perpendicular distance $d$ from the centre to the line with the radius $r$. The line cuts the circle if $d < r$, touches it if $d = r$, and misses it if $d > r$. In [[#ex-tangent-c]], the line $y = x + 4$ is at distance $\dfrac{4}{\sqrt{2}} = 2\sqrt{2}$ from the origin, which is exactly the radius $\sqrt{8}$. The discriminant method needs no formula for $d$, which is why it is the standard school method.
:::

::: quiz
Substituting a line into a circle gives $x^2 - 6x + 9 = 0$. What does that tell you?
- [ ] The line misses the circle
- [x] The line is a tangent, touching at $x = 3$
- [ ] The line passes through the centre
- [ ] The line cuts the circle at $x = 3$ and $x = -3$
::: solution
$\Delta = 36 - 36 = 0$, and $x^2 - 6x + 9 = (x - 3)^2$: one repeated root, $x = 3$. The line touches the circle at the point with $x = 3$.
:::
:::

### Two circles {#sec-two-circles}

Two circles with centres $C_1$, $C_2$ and radii $r_1$, $r_2$ are compared through the distance $d = C_1C_2$ between their centres. If $d > r_1 + r_2$ the circles are separate, each outside the other; if $d = r_1 + r_2$ they **touch externally**; if $\lvert r_1 - r_2\rvert < d < r_1 + r_2$ they cross at two points; if $d = \lvert r_1 - r_2\rvert$ they touch internally; and if $d$ is smaller still, one lies inside the other. A sketch of two coins sliding past each other makes all five cases clear. In every case the reasoning is the same as for a line and a circle: compare a distance between centres with the radii, rather than solving two quadratic equations, which is longer and gives no more information about how many meeting points there are.

::: example Touching circles {#ex-two-circles}
Show that the circles $x^2 + y^2 = 25$ and $(x - 8)^2 + (y - 6)^2 = 25$ touch, and find the point where they touch.
::: solution
The centres are $(0, 0)$ and $(8, 6)$, both radii are $5$, and the distance between the centres is $\sqrt{64 + 36} = 10 = 5 + 5$. So the circles touch externally. The point of contact lies on the line of centres, $5$ units from each centre: it is the midpoint of the two centres, $(4, 3)$. Check: $16 + 9 = 25$ ✓ and $(4 - 8)^2 + (3 - 6)^2 = 16 + 9 = 25$ ✓.
:::
:::

::: application Positioning by circles
A satellite navigation receiver works out its distance from several satellites by timing their signals. Each distance puts the receiver on a sphere centred on one satellite; in a flat picture, on a circle. Two circles meet in at most two points, and a third circle picks out the right one — the same algebra as this chapter, solved by a computer many times a second. Earthquake centres are located the same way, from the distances worked out at several measuring stations.
:::

::: history
Apollonius of Perga, around $200$ BC, wrote the *Conics*, a deep study of circles and the other curves cut from a cone, using only geometry. The idea of describing curves by equations came in the 1630s, independently from Pierre de Fermat and from René Descartes, whose *La Géométrie* ($1637$) gave the method its lasting form; the "Cartesian" coordinates are named after him. With coordinates, problems about circles that had needed ingenious constructions could be solved by routine algebra.
:::

## Where this leads {#sec-next}

The same method — substitute and look at the discriminant — works for a line and any curve of degree two, as in [[quadratics/simultaneous-equations]]. Circles described by $x = a + r\cos t$, $y = b + r\sin t$, as in the figure above, are an example of the parametric equations of [[differentiation/implicit-and-parametric]], where tangents to circles are found by calculus instead of by perpendicular radii. The definition of $\cos\theta$ and $\sin\theta$ on the unit circle $x^2 + y^2 = 1$ is the starting point of [[trigonometry/trig-graphs]].

::: summary
- The distance between $(x_1, y_1)$ and $(x_2, y_2)$ is $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.
- The circle with centre $(a, b)$ and radius $r$ is $(x - a)^2 + (y - b)^2 = r^2$.
- To find the centre and radius from $x^2 + y^2 + 2gx + 2fy + c = 0$, complete the square in $x$ and in $y$: centre $(-g, -f)$, radius $\sqrt{g^2 + f^2 - c}$.
- The tangent at a point is perpendicular to the radius there: gradient $-\dfrac{1}{m}$ where $m$ is the gradient of the radius.
- The centre lies on the perpendicular bisector of every chord; a right angle at $P$ means $AB$ is a diameter.
- Substituting a line into a circle gives a quadratic: $\Delta > 0$ two meeting points, $\Delta = 0$ a tangent, $\Delta < 0$ no meeting.
:::

## Exercises

::: exercise Read off the radius {level=1 check="7"}
Find the radius of the circle $(x - 1)^2 + (y + 4)^2 = 49$.
::: solution
$r^2 = 49$, so $r = 7$. (The centre is $(1, -4)$.)
:::
:::

::: exercise A point on a circle {level=1 check="3"}
The point $(4, k)$, with $k > 0$, lies on the circle $x^2 + y^2 = 25$. Find $k$.
::: solution
$16 + k^2 = 25$, so $k^2 = 9$ and $k = 3$ (taking $k > 0$).
:::
:::

::: exercise Expanding an equation {level=1 check="20"}
Write the equation of the circle with centre $(-2, 5)$ and radius $3$ in the form $x^2 + y^2 + px + qy + s = 0$. Enter $s$.
::: solution
$(x + 2)^2 + (y - 5)^2 = 9$ expands to $x^2 + 4x + 4 + y^2 - 10y + 25 = 9$, that is $x^2 + y^2 + 4x - 10y + 20 = 0$. So $s = 20$.
:::
:::

::: exercise Centre and radius {level=2 check="6"}
Find the centre and radius of $x^2 + y^2 - 10x + 6y - 2 = 0$. Enter the radius.
::: solution
$(x - 5)^2 - 25 + (y + 3)^2 - 9 - 2 = 0$, so $(x - 5)^2 + (y + 3)^2 = 36$. The centre is $(5, -3)$ and the radius is $6$.
:::
:::

::: exercise A tangent at a point {level=2 check="25/4"}
Find the equation of the tangent to $x^2 + y^2 = 25$ at the point $(3, 4)$. Enter its $y$-intercept.
::: solution
The radius from $(0, 0)$ to $(3, 4)$ has gradient $\tfrac{4}{3}$, so the tangent has gradient $-\tfrac{3}{4}$: $y - 4 = -\tfrac{3}{4}(x - 3)$, which simplifies to $3x + 4y = 25$. At $x = 0$, $y = \tfrac{25}{4}$.
:::
:::

::: exercise The length of a chord {level=2 check="2*sqrt(5)"}
The line $y = 2x - 5$ meets the circle $x^2 + y^2 = 10$ at $A$ and $B$. Find the length of $AB$ in exact form.
::: solution
$x^2 + (2x - 5)^2 = 10$ gives $5x^2 - 20x + 25 = 10$, so $5x^2 - 20x + 15 = 0$ and $x^2 - 4x + 3 = 0$: $x = 1$ or $x = 3$. The points are $A(1, -3)$ and $B(3, 1)$. Then $AB = \sqrt{2^2 + 4^2} = \sqrt{20} = 2\sqrt{5}$.
:::
:::

::: exercise A given radius {level=2 check="9"}
The equation $x^2 + y^2 + 4x - 6y + k = 0$ represents a circle of radius $2$. Find $k$.
::: solution
$(x + 2)^2 + (y - 3)^2 = 4 + 9 - k = 13 - k$. Radius $2$ needs $13 - k = 4$, so $k = 9$.
:::
:::

::: exercise The length of a tangent {level=3 check="3*sqrt(3)"}
The circle $x^2 + y^2 - 2x - 2y - 7 = 0$ has centre $C$. A tangent is drawn from the point $P(7, 1)$ to touch the circle at $T$. Find the exact length $PT$.
::: hint
Triangle $CTP$ has a right angle at $T$.
:::
::: solution
$(x - 1)^2 + (y - 1)^2 = 7 + 1 + 1 = 9$: centre $C(1, 1)$, radius $3$. Then $CP = \sqrt{36 + 0} = 6$. The tangent is perpendicular to the radius $CT$, so by Pythagoras $PT^2 = CP^2 - CT^2 = 36 - 9 = 27$ and $PT = \sqrt{27} = 3\sqrt{3}$.
:::
:::

::: exercise Tangents of gradient 2 {level=3 check="10"}
Find the values of $c$ for which the line $y = 2x + c$ is a tangent to the circle $x^2 + y^2 = 20$, and the points of contact. Enter the positive value of $c$.
::: hint
Substitute, and set the discriminant of the quadratic in $x$ equal to $0$.
:::
::: solution
$x^2 + (2x + c)^2 = 20$ gives $5x^2 + 4cx + c^2 - 20 = 0$. Then $\Delta = 16c^2 - 20(c^2 - 20) = 400 - 4c^2 = 0$, so $c^2 = 100$ and $c = \pm 10$.

For $c = 10$: $x = -\dfrac{4c}{10} = -4$, $y = 2$, the point $(-4, 2)$. For $c = -10$: the point $(4, -2)$. Check: $16 + 4 = 20$ ✓. The positive value is $c = 10$.
:::
:::

::: exercise The angle in a semicircle {level=3}
Use coordinates to prove the angle in a semicircle theorem: if $A(-r, 0)$ and $B(r, 0)$ are the ends of a diameter of the circle $x^2 + y^2 = r^2$, and $P(p, q)$ is any other point of the circle, then $AP$ is perpendicular to $BP$.
::: hint
Show that the product of the gradients of $AP$ and $BP$ is $-1$, using $p^2 + q^2 = r^2$.
:::
::: solution
Since $P$ is not $A$ or $B$, $q \ne 0$ and $p \ne \pm r$, so both gradients exist: the gradient of $AP$ is $\dfrac{q}{p + r}$ and that of $BP$ is $\dfrac{q}{p - r}$. Their product is

$$
\frac{q}{p + r} \cdot \frac{q}{p - r} = \frac{q^2}{p^2 - r^2}.
$$

Because $P$ is on the circle, $q^2 = r^2 - p^2 = -(p^2 - r^2)$, so the product is $-1$. Hence $AP \perp BP$, and $\angle APB = 90°$.
:::
:::

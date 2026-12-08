Why is a full turn $360^\circ$? The number goes back to the astronomers of ancient Babylon, who counted in sixties, and it is convenient because $360$ has so many factors. But it has nothing to do with the circle itself. If we let the circle choose its own unit of angle, we get the **radian**, and many formulas become simpler: the length of an arc is just radius times angle, and for small angles $\sin\theta$ is almost exactly $\theta$.

Radians are the standard unit for angles in A-level mathematics, in physics and in all of calculus. This lesson defines them, converts between radians and degrees, uses them for arcs and sectors of circles, and finishes with the small-angle approximations, which are the first step towards the calculus of sine and cosine.

## What a radian is

::: definition Radian {#def-radian}
An angle of one **radian** (1 rad) is the angle at the centre of a circle subtended by an arc whose length equals the radius. More generally, an angle at the centre of a circle of radius $r$ measures $\theta$ radians when the arc it cuts off has length $r\theta$.
:::

Since all circles are similar (one is an enlargement of another, and enlarging multiplies the arc and the radius by the same factor), the angle that cuts off an arc equal to the radius is the same in every circle, so the definition does not depend on the circle we draw. One radian is a little less than $60^\circ$: the arc is a bit longer than the chord, which in that case would make an equilateral triangle.

::: widget unitcircle
angle: 1
show: sin
caption: The angle starts at $1$ radian: on a circle of radius $1$ the arc from the $x$-axis to the point is exactly $1$ long, the length of the radius. Drag the point to a half turn: the arc is then half the circumference, $\pi$, so a half turn is $\pi$ radians.
:::

::: theorem Converting between radians and degrees {#thm-convert}
$$
\pi \text{ rad} = 180^\circ.
$$

So to change degrees into radians multiply by $\dfrac{\pi}{180}$, and to change radians into degrees multiply by $\dfrac{180}{\pi}$. In particular $1 \text{ rad} = \dfrac{180^\circ}{\pi} \approx 57.3^\circ$.
:::

::: proof
A full turn at the centre of a circle of radius $r$ cuts off the whole circumference, of length $2\pi r$. By [[#def-radian]], its measure $\theta$ in radians satisfies $r\theta = 2\pi r$, so $\theta = 2\pi$. A full turn is also $360^\circ$, so $2\pi \text{ rad} = 360^\circ$, and halving, $\pi \text{ rad} = 180^\circ$. The conversion factors follow by dividing.
:::

The common angles are best known as fractions of $\pi$:

| degrees | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
|---|---|---|---|---|---|---|---|---|---|---|
| radians | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\dfrac{2\pi}{3}$ | $\dfrac{3\pi}{4}$ | $\dfrac{5\pi}{6}$ | $\pi$ | $\dfrac{3\pi}{2}$ | $2\pi$ |

When an angle is written without a degree sign, it is in radians: $\sin 2$ means the sine of $2$ radians, about $0.909$, while $\sin 2^\circ \approx 0.0349$. All the facts of [[trigonometry/trig-graphs]] carry over with $180^\circ$ replaced by $\pi$: for example $\sin(\pi - \theta) = \sin\theta$, and $\sin\dfrac{\pi}{6} = \dfrac12$.

::: quiz
About how many degrees is one radian?
- [ ] $1^\circ$
- [ ] $3.14^\circ$
- [x] $57.3^\circ$
- [ ] $180^\circ$
::: solution
$1 \text{ rad} = \dfrac{180^\circ}{\pi} \approx 57.3^\circ$. A radian is a fairly large angle: just under $60^\circ$, and there are a little more than $6$ of them ($2\pi \approx 6.28$) in a full turn.
:::
:::

::: example Converting {#ex-convert}
(a) Convert $150^\circ$ and $225^\circ$ to radians, as multiples of $\pi$. (b) Convert $2.4$ radians to degrees. (c) Find the exact value of $\cos\dfrac{5\pi}{4}$.
::: solution
(a) $150 \times \dfrac{\pi}{180} = \dfrac{5\pi}{6}$ and $225 \times \dfrac{\pi}{180} = \dfrac{5\pi}{4}$.

(b) $2.4 \times \dfrac{180}{\pi} = 137.5^\circ$ (to 1 d.p.).

(c) $\dfrac{5\pi}{4} = \pi + \dfrac{\pi}{4}$, that is $225^\circ$, in the third quadrant where cosine is negative. So $\cos\dfrac{5\pi}{4} = -\cos\dfrac{\pi}{4} = -\dfrac{\sqrt2}{2}$.
:::
:::

::: warning Calculator mode
A calculator in degree mode gives $\sin(\pi/6) = 0.00914\ldots$, because it reads $\pi/6 \approx 0.524$ as degrees. If the question is in radians, switch to radian mode (R or RAD on the screen) first. A good habit: check the mode by working out $\sin 90$; it gives $1$ in degree mode and $0.894\ldots$ in radian mode.
:::

## Arcs and sectors

A **sector** is the region between two radii and the arc joining them, like a slice of pizza; in [[area-and-volume/circumference-and-area]] its arc and area were found as fractions of the whole circle. With the angle in radians, both formulas become very short.

::: theorem Arc length and sector area {#thm-sector}
In a circle of radius $r$, a sector with angle $\theta$ radians at the centre has

$$
\text{arc length } s = r\theta \qquad\text{and}\qquad \text{area } A = \frac12r^2\theta.
$$ {#eq-sector}
:::

::: proof
The arc length is the definition of the radian measure. For the area: the whole circle is a sector with angle $2\pi$ and area $\pi r^2$. The area of a sector is proportional to its angle (doubling the angle doubles the slice), so a sector with angle $\theta$ is the fraction $\dfrac{\theta}{2\pi}$ of the circle, and

$$
A = \frac{\theta}{2\pi} \times \pi r^2 = \frac12r^2\theta.
$$
:::

Compare the degree versions, $s = \dfrac{\theta}{360} \times 2\pi r$ and $A = \dfrac{\theta}{360} \times \pi r^2$: the radian forms have no stray factors of $\dfrac{\pi}{180}$. The sector area formula also looks like the area of a triangle, $\tfrac12 \times \text{base} \times \text{height}$, with the arc $r\theta$ as base and the radius $r$ as height — which is what a very thin sector almost is.

::: example A sector {#ex-sector}
A sector of a circle of radius $6$ cm has angle $1.2$ radians. Find its arc length, its perimeter and its area.
::: solution
By [[#thm-sector]], $s = 6 \times 1.2 = 7.2$ cm. The perimeter is the arc plus two radii: $7.2 + 6 + 6 = 19.2$ cm. The area is $\dfrac12 \times 6^2 \times 1.2 = 21.6$ cm².
:::
:::

::: example Finding the angle {#ex-find-angle}
A sector of a circle of radius $5$ cm has area $30$ cm². Find the angle of the sector, in radians, and its arc length.
::: solution
$\dfrac12 \times 5^2 \times \theta = 30$, so $12.5\theta = 30$ and $\theta = 2.4$ radians. The arc length is $5 \times 2.4 = 12$ cm. (In degrees the angle is about $137.5^\circ$, as in [[#ex-convert]].)
:::
:::

A **segment** is the region between a chord and its arc. Its area is the area of the sector minus the area of the triangle formed by the two radii and the chord; that triangle has two sides $r$ with angle $\theta$ between them, so by [[trigonometry/sine-and-cosine-rules#thm-area]] its area is $\tfrac12r^2\sin\theta$.

::: theorem Area of a segment {#thm-segment}
The minor segment cut off by a chord that subtends an angle $\theta$ radians at the centre of a circle of radius $r$ has area

$$
\frac12r^2(\theta - \sin\theta).
$$
:::

::: proof
Area of segment $=$ area of sector $-$ area of triangle $= \tfrac12r^2\theta - \tfrac12r^2\sin\theta = \tfrac12r^2(\theta - \sin\theta)$.
:::

::: example A segment {#ex-segment}
A chord of a circle of radius $10$ cm subtends an angle of $\dfrac{\pi}{3}$ at the centre. Find the exact area of the minor segment, and its value to $3$ significant figures.
::: solution
By [[#thm-segment]],

$$
\text{Area} = \frac12 \times 100 \times \left(\frac{\pi}{3} - \sin\frac{\pi}{3}\right) = 50\left(\frac{\pi}{3} - \frac{\sqrt3}{2}\right) = \frac{50\pi}{3} - 25\sqrt3 \approx 9.06 \text{ cm}^2.
$$
:::
:::

::: remark Major and minor
A chord divides a circle into a smaller **minor** segment and a larger **major** segment, and two radii divide it into a minor and a major sector. If the minor sector has angle $\theta$, the major sector has angle $2\pi - \theta$, and the formulas of [[#thm-sector]] apply to it unchanged: its arc is $r(2\pi - \theta)$ and its area $\tfrac12r^2(2\pi - \theta)$. The major segment is the whole circle minus the minor segment, $\pi r^2 - \tfrac12r^2(\theta - \sin\theta)$. Exam diagrams often shade one of these regions, so read carefully which is meant before calculating.
:::

::: example A region outside a sector {#ex-tangent}
A circle has centre $O$ and radius $5$ cm. The line $PA$ touches the circle at $A$, and the angle $AOP$ is $1.2$ radians. The line $OP$ crosses the circle at $B$. Find the perimeter and the area of the region bounded by $PA$, $PB$ and the arc $AB$.
::: solution
A tangent is perpendicular to the radius at the point of contact, so triangle $OAP$ has a right angle at $A$. With hypotenuse $OP$ and angle $1.2$ at $O$,

$$
PA = 5\tan 1.2 = 12.86\ldots \text{ cm}, \qquad OP = \frac{5}{\cos 1.2} = 13.79\ldots \text{ cm},
$$

so $PB = OP - 5 = 8.79\ldots$ cm. The arc $AB$ is $5 \times 1.2 = 6$ cm. The perimeter is $12.86 + 8.80 + 6 = 27.7$ cm (to 3 s.f.).

The region is the triangle $OAP$ with the sector $OAB$ removed:

$$
\text{Area} = \frac12 \times 5 \times 5\tan 1.2 - \frac12 \times 5^2 \times 1.2 = 12.5(\tan 1.2 - 1.2) = 17.2 \text{ cm}^2 \text{ (to 3 s.f.)}.
$$

Keep the calculator in radian mode throughout: $\tan 1.2$ means the tangent of $1.2$ radians.
:::
:::

::: quiz
A sector has radius $4$ cm and arc length $10$ cm. What is its area?
- [ ] $40$ cm²
- [x] $20$ cm²
- [ ] $10$ cm²
- [ ] $80$ cm²
::: solution
The angle is $\theta = \dfrac{s}{r} = \dfrac{10}{4} = 2.5$ radians, so the area is $\dfrac12 \times 16 \times 2.5 = 20$ cm². In general $A = \dfrac12r^2\theta = \dfrac12rs$, half the radius times the arc.
:::
:::

## Graphs in radians

With $x$ in radians, the graph of $y = \sin x$ has period $2\pi$, zeros at multiples of $\pi$, maxima at $\dfrac{\pi}{2} + 2k\pi$ and minima at $\dfrac{3\pi}{2} + 2k\pi$. The graph of $y = \tan x$ has period $\pi$ and asymptotes at $x = \dfrac{\pi}{2} + k\pi$. In [[trigonometry/trig-graphs#thm-transform]], the period of $y = a\sin(bx) + c$ becomes $\dfrac{2\pi}{b}$.

There is a good reason to prefer radians here. With both axes in the same units, the graph of $y = \sin x$ leaves the origin at an angle of exactly $45^\circ$: its gradient at $0$ is $1$, and near the origin it hugs the line $y = x$. In degrees, the graph would be so flat that at the same scale it would look like a horizontal line.

::: example A wave in radians {#ex-wave}
For $y = 2\sin 3x + 1$ with $x$ in radians, find the period, the range and the first maximum point with $x > 0$.
::: solution
The period is $\dfrac{2\pi}{3}$ and the range is $-1 \le y \le 3$. The first maximum is where $3x = \dfrac{\pi}{2}$, at $\left(\dfrac{\pi}{6}, 3\right)$. The graph repeats every $\dfrac{2\pi}{3}$, so the next maximum is at $x = \dfrac{\pi}{6} + \dfrac{2\pi}{3} = \dfrac{5\pi}{6}$.
:::
:::

::: intuition Why radians are natural
In degrees, the arc of a circle of radius $r$ cut off by an angle $\theta$ is $\dfrac{\pi r\theta}{180}$; in radians it is $r\theta$. Radians measure an angle as a ratio of two lengths, arc over radius, so a radian is a pure number with no unit at all — and that is why we can write $\sin\theta \approx \theta$, comparing an angle with a length on the unit circle. A point moving round the unit circle at unit speed has turned through exactly $t$ radians after time $t$. Every formula that connects angles to distances, speeds or areas is simplest in radians.
:::

::: widget plot
f: sin(x); x; tan(x)
x: -1.5, 1.5
y: -1.5, 1.5
equal: true
labels: y = \sin x; y = x; y = \tan x
caption: Near $x = 0$ (in radians) the graphs of $\sin x$ and $\tan x$ are both very close to the line $y = x$. Zoom in with your eyes on $-0.2 \le x \le 0.2$: the three are almost indistinguishable. This is the small-angle approximation.
:::

## Small-angle approximations

::: theorem Small-angle approximations {#thm-small}
For $\theta$ in radians and close to $0$,

$$
\sin\theta \approx \theta, \qquad \tan\theta \approx \theta, \qquad \cos\theta \approx 1 - \frac{\theta^2}{2}.
$$

More precisely, for $0 < \theta < \dfrac{\pi}{2}$ we have $\sin\theta < \theta < \tan\theta$, and the relative errors in the approximations get smaller and smaller as $\theta$ approaches $0$.
:::

::: proof
Take $0 < \theta < \dfrac{\pi}{2}$ and the unit circle with centre $O$. Let $A = (1, 0)$ and $P = (\cos\theta, \sin\theta)$, and let the tangent to the circle at $A$ meet the line $OP$ at $T = (1, \tan\theta)$. The triangle $OAP$ lies inside the sector $OAP$, which lies inside the triangle $OAT$, so

$$
\frac12 \times 1 \times \sin\theta < \frac12 \times 1^2 \times \theta < \frac12 \times 1 \times \tan\theta,
$$

that is $\sin\theta < \theta < \tan\theta$. Dividing $\sin\theta < \theta$ by $\theta$ and $\theta < \tan\theta = \dfrac{\sin\theta}{\cos\theta}$ by $\theta$ and rearranging,

$$
\cos\theta < \frac{\sin\theta}{\theta} < 1.
$$

As $\theta \to 0$, $\cos\theta \to 1$, so $\dfrac{\sin\theta}{\theta}$ is squeezed towards $1$: $\sin\theta \approx \theta$ with a relative error that tends to $0$. Then $\dfrac{\tan\theta}{\theta} = \dfrac{\sin\theta}{\theta} \cdot \dfrac{1}{\cos\theta}$ tends to $1$ as well.

For cosine, use $\sin^2\theta + \cos^2\theta = 1$, so $(1 - \cos\theta)(1 + \cos\theta) = \sin^2\theta$ and

$$
1 - \cos\theta = \frac{\sin^2\theta}{1 + \cos\theta} \approx \frac{\theta^2}{1 + 1} = \frac{\theta^2}{2}.
$$

The negative angles follow from $\sin(-\theta) = -\sin\theta$, $\tan(-\theta) = -\tan\theta$ and $\cos(-\theta) = \cos\theta$.
:::

How good are they? For $\theta = 0.1$ (about $5.7^\circ$), $\sin 0.1 = 0.09983\ldots$, $\tan 0.1 = 0.10033\ldots$ and $\cos 0.1 = 0.995004\ldots$, against the approximations $0.1$, $0.1$ and $0.995$. The errors are less than $0.4\%$ for sine and tangent and about $0.0004\%$ for cosine. For $\theta = 0.5$ (about $28.6^\circ$) the approximation $\sin\theta \approx \theta$ is still within $5\%$, but $\tan\theta \approx \theta$ is already more than $8\%$ too small, since $\tan 0.5 = 0.546\ldots$. So "small" depends on the accuracy you need; in practice the approximations are used for angles of a few degrees, or as a first step in estimating how a quantity behaves as an angle shrinks towards zero. Notice also that $\cos\theta \approx 1$ would be a much cruder approximation: the term $-\dfrac{\theta^2}{2}$ is what makes it accurate.

::: example Simplifying with small angles {#ex-small}
For small $\theta$, find an approximation to $\dfrac{\sin 3\theta\tan\theta}{1 - \cos 2\theta}$.
::: solution
Replace each function by its approximation, using $3\theta$ and $2\theta$ in place of $\theta$ (these are small too):

$$
\frac{\sin 3\theta\tan\theta}{1 - \cos 2\theta} \approx \frac{3\theta \cdot \theta}{1 - \left(1 - \dfrac{(2\theta)^2}{2}\right)} = \frac{3\theta^2}{2\theta^2} = \frac32.
$$

Check with $\theta = 0.01$: the calculator gives $1.49987\ldots$.
:::
:::

::: warning Radians and squares
The approximations hold only in radians: $\sin 5^\circ$ is about $0.087$, not $5$. Convert first: $5^\circ = \dfrac{\pi}{36} \approx 0.0873$. And in $\cos 2\theta \approx 1 - \dfrac{(2\theta)^2}{2} = 1 - 2\theta^2$, square the whole angle $2\theta$; writing $1 - \dfrac{2\theta^2}{2}$ is a common slip.
:::

::: application Turning wheels
Radians link turning to moving. If a wheel of radius $r$ turns through $\theta$ radians, a point on its rim travels $r\theta$, and so does the bicycle, if the tyre does not slip. A wheel turning at $\omega$ radians per second (its **angular speed**) therefore carries the rim at a speed of $v = r\omega$. A bicycle wheel of radius $0.35$ m turning at $10$ radians per second moves the bicycle at $3.5$ m/s, about $12.6$ km/h. Engineers use the same formula for gears, belts and pulleys.
:::

::: application Pendulums and parallax
The small-angle approximation $\sin\theta \approx \theta$ is used every day in physics. It turns the equation of a swinging pendulum into one that can be solved exactly, which is why a pendulum clock keeps good time as long as the swings are small. Astronomers use it to measure distances to stars: the tiny angle through which a nearby star appears to shift as the Earth moves round its orbit (its parallax) is, in radians, almost exactly the width of the Earth's orbit divided by the distance to the star.
:::

::: history
The idea of measuring an angle by the arc it cuts off on a circle is old: the English mathematician Roger Cotes worked with this natural unit of angle in the early eighteenth century, and Euler's work made sines and cosines functions of arc length on the unit circle. The word *radian* itself is much younger. It first appeared in print in 1873, in examination questions set by James Thomson at Queen's College, Belfast.
:::

## Where this leads

From now on angles in calculus are in radians. The inequality $\sin\theta < \theta < \tan\theta$ and the limit $\dfrac{\sin\theta}{\theta} \to 1$ proved here are exactly what [[differentiation/exponentials-and-trig]] needs to show that the derivative of $\sin x$ is $\cos x$. Before that, [[trigonometry/trig-identities]] and [[trigonometry/trig-equations]] use radians and degrees side by side.

::: summary
- One radian is the angle subtended at the centre by an arc equal to the radius.
- $\pi \text{ rad} = 180^\circ$; multiply by $\dfrac{\pi}{180}$ to go from degrees to radians, by $\dfrac{180}{\pi}$ to go back.
- Arc length $s = r\theta$, sector area $A = \tfrac12r^2\theta$, segment area $\tfrac12r^2(\theta - \sin\theta)$, with $\theta$ in radians.
- In radians, $\sin x$ and $\cos x$ have period $2\pi$, $\tan x$ has period $\pi$, and $a\sin(bx) + c$ has period $\dfrac{2\pi}{b}$.
- For small $\theta$ in radians: $\sin\theta \approx \theta$, $\tan\theta \approx \theta$, $\cos\theta \approx 1 - \dfrac{\theta^2}{2}$.
- Set the calculator to radian mode when angles are in radians.
:::

## Exercises

::: exercise Degrees to radians {level=1 check="5*pi/4"}
Convert $225^\circ$ to radians, giving your answer as a multiple of $\pi$.
::: solution
$225 \times \dfrac{\pi}{180} = \dfrac{225\pi}{180} = \dfrac{5\pi}{4}$.
:::
:::

::: exercise An arc {level=1 check="6"}
Find the length of the arc of a circle of radius $8$ cm cut off by an angle of $0.75$ radians at the centre.
::: solution
$s = r\theta = 8 \times 0.75 = 6$ cm.
:::
:::

::: exercise A sector {level=1 check="2*pi"}
Find the exact area of a sector of radius $4$ cm and angle $\dfrac{\pi}{4}$.
::: solution
$A = \dfrac12 \times 16 \times \dfrac{\pi}{4} = 2\pi$ cm².
:::
:::

::: exercise From the perimeter {level=2 check="4/3"}
A sector of a circle of radius $6$ cm has perimeter $20$ cm. Find its angle in radians.
::: solution
The perimeter is $2r + r\theta = 12 + 6\theta = 20$, so $6\theta = 8$ and $\theta = \dfrac43$.
:::
:::

::: exercise An exact value in radians {level=2 check="-sqrt(3)/2"}
Find the exact value of $\cos\dfrac{7\pi}{6}$.
::: solution
$\dfrac{7\pi}{6} = \pi + \dfrac{\pi}{6}$, which is $210^\circ$, in the third quadrant where cosine is negative. So $\cos\dfrac{7\pi}{6} = -\cos\dfrac{\pi}{6} = -\dfrac{\sqrt3}{2}$.
:::
:::

::: exercise A small-angle limit {level=2 check="1/2"}
Use small-angle approximations to find the value that $\dfrac{1 - \cos x}{x\sin x}$ approaches as $x$ tends to $0$.
::: solution
$\dfrac{1 - \cos x}{x\sin x} \approx \dfrac{x^2/2}{x \cdot x} = \dfrac12$.
:::
:::

::: exercise A segment {level=3 check="6*pi - 9*sqrt(3)"}
A chord of length $6$ cm is drawn in a circle of radius $6$ cm. Find the exact area of the minor segment it cuts off.
::: hint
What kind of triangle do the chord and two radii make?
:::
::: solution
The chord and the two radii form a triangle with three sides of $6$ cm: it is equilateral, so the angle at the centre is $\dfrac{\pi}{3}$. By [[#thm-segment]],

$$
\frac12 \times 36 \times \left(\frac{\pi}{3} - \frac{\sqrt3}{2}\right) = 6\pi - 9\sqrt3 \approx 3.26 \text{ cm}^2.
$$
:::
:::

::: exercise The largest sector {level=3 check="25"}
A sector is to be made with a perimeter of $20$ cm. Show that its area is $A = 10r - r^2$, where $r$ is the radius, and find the largest possible area.
::: hint
Use the perimeter to write $r\theta$ in terms of $r$, then complete the square.
:::
::: solution
The perimeter is $2r + r\theta = 20$, so $r\theta = 20 - 2r$. Then

$$
A = \frac12r^2\theta = \frac12r(r\theta) = \frac12r(20 - 2r) = 10r - r^2.
$$

Completing the square, $A = 25 - (r - 5)^2$, which is largest when $r = 5$, giving $A = 25$ cm². Then $\theta = \dfrac{20 - 10}{5} = 2$ radians, which is less than $2\pi$, so this sector exists.
:::
:::

::: exercise A double inequality {level=3}
Use $\sin\theta < \theta < \tan\theta$ for $0 < \theta < \dfrac{\pi}{2}$ to show that the perimeter of a regular hexagon drawn inside a circle of radius $1$ is less than $2\pi$, and that the perimeter of a regular hexagon drawn around the circle (with each side touching it) is more than $2\pi$.
::: hint
For the inner hexagon, each side is a chord subtending $\dfrac{\pi}{3}$ at the centre; split it in half.
:::
::: solution
Inner hexagon: each side is a chord subtending $\dfrac{\pi}{3}$ at the centre. The perpendicular from the centre bisects it, making a right-angled triangle with hypotenuse $1$ and angle $\dfrac{\pi}{6}$, so half a side is $\sin\dfrac{\pi}{6}$. The perimeter is $12\sin\dfrac{\pi}{6}$, which is less than $12 \times \dfrac{\pi}{6} = 2\pi$.

Outer hexagon: each side touches the circle at its midpoint, and the radius to that point is perpendicular to the side. Half a side is opposite an angle of $\dfrac{\pi}{6}$ at the centre, with adjacent side $1$, so half a side is $\tan\dfrac{\pi}{6}$ and the perimeter is $12\tan\dfrac{\pi}{6}$, which is more than $12 \times \dfrac{\pi}{6} = 2\pi$.

(The values are $6$ and $4\sqrt3 \approx 6.93$, so $3 < \pi < 2\sqrt3 \approx 3.46$. Archimedes used polygons with $96$ sides in the same way to show that $\pi$ lies between $3\tfrac{10}{71}$ and $3\tfrac17$.)
:::
:::

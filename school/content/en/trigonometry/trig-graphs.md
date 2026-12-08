A seat on a Ferris wheel goes up, over the top, down, past the bottom and up again, round and round. If you plot its height against time you get a smooth wave that repeats every turn. Tides, sound, alternating current and the length of daylight through the year all make the same kind of wave. Its mathematical name is a **sine curve**.

But so far $\sin\theta$ has only been defined for angles inside a right-angled triangle, between $0^\circ$ and $90^\circ$. A Ferris wheel turns through $200^\circ$, $360^\circ$, $1000^\circ$. In this lesson we define sine, cosine and tangent for **every** angle, using a circle of radius $1$, and study their graphs: their shapes, their symmetries and how to stretch and shift them.

## Angles of any size

Place the angle at the origin of a coordinate grid, as in [[angles-and-shapes/coordinates]]. Its starting arm lies along the positive $x$-axis, and its other arm turns about the origin.

::: definition Angles of any size {#def-any-angle}
An angle $\theta$ is measured from the positive $x$-axis, **anticlockwise** for a positive angle and **clockwise** for a negative angle. A full turn is $360^\circ$, and an angle such as $400^\circ$ means one full turn and then $40^\circ$ more. The four **quadrants** are numbered anticlockwise: the first quadrant holds angles between $0^\circ$ and $90^\circ$, the second between $90^\circ$ and $180^\circ$, the third between $180^\circ$ and $270^\circ$, and the fourth between $270^\circ$ and $360^\circ$.
:::

## The unit circle

The **unit circle** is the circle of radius $1$ with centre at the origin. As the turning arm sweeps round, it meets the unit circle at a point $P$.

::: definition Sine, cosine and tangent of any angle {#def-unit-circle}
For any angle $\theta$, let $P$ be the point where the arm of $\theta$ meets the unit circle. Then

$$
\cos\theta = x\text{-coordinate of } P, \qquad \sin\theta = y\text{-coordinate of } P,
$$

so $P = (\cos\theta, \sin\theta)$. The tangent is $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$, which is the gradient of the line $OP$; it is undefined when $\cos\theta = 0$, that is for $\theta = 90^\circ, 270^\circ$ and every angle that differs from these by a multiple of $180^\circ$.
:::

::: theorem The new definition agrees with the old one {#thm-agrees}
For an acute angle $\theta$, the values of $\sin\theta$, $\cos\theta$ and $\tan\theta$ given by [[#def-unit-circle]] are the same as those given by SOHCAHTOA in [[trigonometry/right-angled-triangles]].
:::

::: proof
Let $0^\circ < \theta < 90^\circ$ and $P = (x, y)$ on the unit circle, in the first quadrant. Drop a perpendicular from $P$ to the $x$-axis, meeting it at $N = (x, 0)$. Triangle $ONP$ has a right angle at $N$, angle $\theta$ at $O$, hypotenuse $OP = 1$, adjacent side $ON = x$ and opposite side $NP = y$. By SOHCAHTOA, $\sin\theta = \dfrac{y}{1} = y$, $\cos\theta = \dfrac{x}{1} = x$ and $\tan\theta = \dfrac{y}{x}$ — exactly the values of the new definition.
:::

So nothing we have done is lost; we have only extended it. The point $P$ is always on the unit circle, so $x^2 + y^2 = 1$, which gives the identity $\cos^2\theta + \sin^2\theta = 1$ for every angle; it is the subject of [[trigonometry/trig-identities]]. It also shows that $-1 \le \sin\theta \le 1$ and $-1 \le \cos\theta \le 1$ always.

::: widget unitcircle
angle: 5pi/6
show: all
caption: Drag the point round the circle. Its height is $\sin\theta$ and its horizontal position is $\cos\theta$; the graphs beside the circle are drawn as it turns. Notice where each value is positive and negative, and that after a full turn everything repeats. (The figure measures angles in radians: $\pi$ means $180^\circ$, so the starting angle $\frac{5\pi}{6}$ is $150^\circ$.)
:::

### Signs in the four quadrants

The signs of $x$ and $y$ in each quadrant give the signs of cosine and sine; tangent is positive where they agree.

| quadrant | angles | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|---|
| first | $0^\circ$ to $90^\circ$ | $+$ | $+$ | $+$ |
| second | $90^\circ$ to $180^\circ$ | $+$ | $-$ | $-$ |
| third | $180^\circ$ to $270^\circ$ | $-$ | $-$ | $+$ |
| fourth | $270^\circ$ to $360^\circ$ | $-$ | $+$ | $-$ |

Starting in the fourth quadrant and going anticlockwise, the positive ones spell **CAST**: **C**os, **A**ll, **S**in, **T**an. Many students draw the four letters in the quadrants of a little diagram before solving any problem. The diagram also shows how to find the **reference angle**, the acute angle between the arm and the $x$-axis: for an angle $\theta$ between $0^\circ$ and $360^\circ$ it is $\theta$ itself in the first quadrant, $180^\circ - \theta$ in the second, $\theta - 180^\circ$ in the third and $360^\circ - \theta$ in the fourth. Always measure it to the $x$-axis, never to the $y$-axis. The sine, cosine and tangent of $\theta$ are those of the reference angle, up to a sign.

## Symmetries of the circle

The unit circle is symmetric in many ways, and each symmetry gives a rule. All the rules can be checked on the figure above.

::: theorem Related angles {#thm-related}
For every angle $\theta$:

$$
\begin{aligned}
\sin(180^\circ - \theta) &= \sin\theta, & \cos(180^\circ - \theta) &= -\cos\theta, \\
\sin(180^\circ + \theta) &= -\sin\theta, & \cos(180^\circ + \theta) &= -\cos\theta, \\
\sin(-\theta) &= -\sin\theta, & \cos(-\theta) &= \cos\theta, \\
\sin(\theta + 360^\circ) &= \sin\theta, & \cos(\theta + 360^\circ) &= \cos\theta,
\end{aligned}
$$

and $\tan(\theta + 180^\circ) = \tan\theta$, $\tan(-\theta) = -\tan\theta$ wherever $\tan\theta$ is defined.
:::

::: proof
Let $P = (\cos\theta, \sin\theta)$ be the point for $\theta$.

- **Reflection in the $y$-axis** maps $P$ to $(-\cos\theta, \sin\theta)$ and turns the arm of $\theta$ into the arm of $180^\circ - \theta$ (the angle from the negative $x$-axis is still $\theta$). So the point for $180^\circ - \theta$ is $(-\cos\theta, \sin\theta)$, which gives the first line.
- **A half turn about the origin** maps $P$ to $(-\cos\theta, -\sin\theta)$ and adds $180^\circ$ to the angle. This gives the second line.
- **Reflection in the $x$-axis** maps $P$ to $(\cos\theta, -\sin\theta)$ and turns $\theta$ into $-\theta$. This gives the third line.
- **A full turn** brings $P$ back to itself, which gives the fourth line.

For tangent, divide: $\tan(\theta + 180^\circ) = \dfrac{-\sin\theta}{-\cos\theta} = \tan\theta$ and $\tan(-\theta) = \dfrac{-\sin\theta}{\cos\theta} = -\tan\theta$.
:::

With these rules and the exact values of [[trigonometry/exact-values]], the sine, cosine and tangent of many angles can be found exactly. The method: find the **reference angle** (the acute angle between the arm and the $x$-axis), take the value for that acute angle, then choose the sign from the quadrant.

::: example Exact values for larger angles {#ex-exact}
Find the exact values of (a) $\sin 150^\circ$; (b) $\cos 240^\circ$; (c) $\tan 315^\circ$; (d) $\sin(-60^\circ)$; (e) $\cos 495^\circ$.
::: solution
(a) $150^\circ$ is in the second quadrant, with reference angle $30^\circ$; sine is positive there. $\sin 150^\circ = \sin 30^\circ = \dfrac12$.

(b) $240^\circ = 180^\circ + 60^\circ$, third quadrant, where cosine is negative. $\cos 240^\circ = -\cos 60^\circ = -\dfrac12$.

(c) $315^\circ = 360^\circ - 45^\circ$, fourth quadrant, where tangent is negative. $\tan 315^\circ = -\tan 45^\circ = -1$.

(d) $\sin(-60^\circ) = -\sin 60^\circ = -\dfrac{\sqrt3}{2}$.

(e) $495^\circ = 360^\circ + 135^\circ$, so $\cos 495^\circ = \cos 135^\circ$. This is in the second quadrant, reference angle $45^\circ$, cosine negative: $\cos 495^\circ = -\dfrac{\sqrt2}{2}$.
:::
:::

::: quiz
Which of these is equal to $\sin 200^\circ$?
- [ ] $\sin 20^\circ$
- [x] $-\sin 20^\circ$
- [ ] $\cos 20^\circ$
- [ ] $\sin 160^\circ$
::: solution
$200^\circ = 180^\circ + 20^\circ$ is in the third quadrant, with reference angle $20^\circ$, and sine is negative there. So $\sin 200^\circ = -\sin 20^\circ \approx -0.342$. ($\sin 160^\circ = \sin 20^\circ$ is positive, and $\cos 20^\circ$ is a different number altogether.)
:::
:::

## The graphs

Plot the height of $P$ against the angle and you get the graph of $y = \sin x$; plot its horizontal position and you get $y = \cos x$.

::: definition Periodic function, period and amplitude {#def-period}
A function $f$ is **periodic** with **period** $p > 0$ if $f(x + p) = f(x)$ for every $x$, and $p$ is the smallest positive number with this property. For a wave that oscillates between a maximum $M$ and a minimum $m$, the **amplitude** is half the distance between them, $\dfrac{M - m}{2}$.
:::

From [[#thm-related]] and the unit circle:

- $y = \sin x$ has period $360^\circ$, amplitude $1$ and range $-1 \le y \le 1$. It is $0$ at $0^\circ, 180^\circ, 360^\circ, \ldots$, has maxima of $1$ at $90^\circ + 360^\circ k$ and minima of $-1$ at $270^\circ + 360^\circ k$, for whole numbers $k$. It has rotational symmetry about the origin, since $\sin(-x) = -\sin x$.
- $y = \cos x$ has the same shape, period, amplitude and range, but is shifted: its maxima are at $0^\circ, 360^\circ, \ldots$ and its zeros at $90^\circ, 270^\circ, \ldots$. It is symmetric in the $y$-axis, since $\cos(-x) = \cos x$. In fact $\cos x = \sin(x + 90^\circ)$: the cosine graph is the sine graph moved $90^\circ$ to the left.
- $y = \tan x$ has period $180^\circ$ and takes every real value. It is $0$ at $0^\circ, 180^\circ, \ldots$, and has vertical **asymptotes** at $x = 90^\circ, 270^\circ, \ldots$, where $\cos x = 0$: as $x$ approaches $90^\circ$ from below, $\tan x$ grows without limit.

::: widget plot
f: sin(x*pi/180); cos(x*pi/180); tan(x*pi/180)
x: -360, 360
y: -3, 3
labels: y = \sin x; y = \cos x; y = \tan x
vlines: -270; -90; 90; 270
caption: The graphs of $\sin x$, $\cos x$ and $\tan x$ for $-360^\circ \le x \le 360^\circ$, with the asymptotes of $\tan x$ dashed. Find the point where the sine and cosine graphs cross at $x = 45^\circ$: there $\tan x = 1$.
:::

::: intuition Tangent as a gradient
Since $\tan\theta = \dfrac{\sin\theta}{\cos\theta} = \dfrac{y}{x}$, the tangent is the gradient of the arm $OP$. Turn the arm from $0^\circ$ towards $90^\circ$: it gets steeper and steeper, and when it is vertical its gradient is undefined — that is the asymptote. Just past $90^\circ$ the arm slopes the other way, steeply downwards, so $\tan\theta$ is a large negative number. And after half a turn the arm lies along the same line as before, pointing the opposite way, with the same gradient: that is why the tangent repeats every $180^\circ$, not every $360^\circ$. The name has a geometric origin too: $\tan\theta$ is the length cut off on the tangent line $x = 1$ to the unit circle.
:::

::: warning The graphs are curves, not zigzags
Sketch the sine curve with rounded peaks and troughs, and with its steepest parts where it crosses the axis. Joining the points $(0, 0)$, $(90, 1)$, $(180, 0)$ with straight lines gives a zigzag that is wrong between the marked points: for example $\sin 30^\circ = 0.5$, but the zigzag would give $\tfrac13$. Mark the key values on your axes (the zeros, maxima, minima and asymptotes) and draw a smooth curve through them.
:::

## Stretching and shifting

The transformations of graphs from [[functions-and-graphs/transformations-of-graphs]] turn the basic curves into waves of any height, width and level.

::: theorem Amplitude, period and centre line {#thm-transform}
For constants $a \ne 0$, $b > 0$ and $c$, the graph of

$$
y = a\sin(bx) + c
$$

is a wave with amplitude $\lvert a\rvert$, period $\dfrac{360^\circ}{b}$ and **centre line** $y = c$; its range is $c - \lvert a\rvert \le y \le c + \lvert a\rvert$. The same holds for $y = a\cos(bx) + c$.
:::

::: proof
As $x$ increases by $\dfrac{360^\circ}{b}$, $bx$ increases by $360^\circ$, so $\sin(bx)$ repeats; and no smaller positive increase works, since $\sin$ has period $360^\circ$. So the period is $\dfrac{360^\circ}{b}$. The values of $\sin(bx)$ fill the interval from $-1$ to $1$; multiplying by $a$ gives values from $-\lvert a\rvert$ to $\lvert a\rvert$, and adding $c$ moves them to the interval from $c - \lvert a\rvert$ to $c + \lvert a\rvert$. Half the width of this interval is $\lvert a\rvert$, and its middle is $c$.
:::

::: widget plot
f: a*sin(b*x*pi/180) + c; sin(x*pi/180)
x: 0, 360
y: -5, 5
sliders: a=2:-4:4:0.5; b=2:0.5:4:0.5; c=1:-2:2:0.5
labels: y = a\sin(bx) + c; y = \sin x
caption: The wave $y = a\sin(bx) + c$ against $y = \sin x$, for $x$ in degrees. Change $a$ to stretch it vertically (a negative $a$ flips it), $b$ to squeeze it horizontally, and $c$ to move it up and down. Check that the period is always $360^\circ \div b$.
:::

::: example Describing a wave {#ex-describe}
For $y = 3\sin 2x + 1$, state the amplitude, period and range, and find the coordinates of the first maximum for $x > 0$.
::: solution
By [[#thm-transform]] with $a = 3$, $b = 2$, $c = 1$: amplitude $3$, period $\dfrac{360^\circ}{2} = 180^\circ$, range $-2 \le y \le 4$.

The maximum occurs when $\sin 2x = 1$, that is $2x = 90^\circ$, so $x = 45^\circ$. The first maximum is $(45^\circ, 4)$.
:::
:::

Two more transformations complete the picture. Replacing $x$ by $x - d$ moves a graph $d$ units to the **right**, so $y = \sin(x - 30^\circ)$ is the sine curve shifted $30^\circ$ to the right; in the language of waves this horizontal shift is a **phase shift**. And a negative $a$ reflects the wave in its centre line, so that $y = -\cos x$ starts at a minimum instead of a maximum.

::: example A shifted cosine {#ex-shift}
Sketch $y = 2\cos(x + 60^\circ)$ for $0^\circ \le x \le 360^\circ$, giving the coordinates of the points where it meets the axes and of its maximum and minimum points.
::: solution
The graph is $y = \cos x$ moved $60^\circ$ to the **left** and stretched vertically by the factor $2$: amplitude $2$, period $360^\circ$, centre line $y = 0$.

- $y$-axis: at $x = 0$, $y = 2\cos 60^\circ = 1$, so the curve meets it at $(0, 1)$.
- $x$-axis: $\cos(x + 60^\circ) = 0$ when $x + 60^\circ = 90^\circ$ or $270^\circ$, so at $(30^\circ, 0)$ and $(210^\circ, 0)$.
- Minimum: $\cos(x + 60^\circ) = -1$ when $x + 60^\circ = 180^\circ$, at $(120^\circ, -2)$.
- Maximum: $\cos(x + 60^\circ) = 1$ when $x + 60^\circ = 360^\circ$, at $(300^\circ, 2)$.

Starting from $(0, 1)$, the curve falls through $(30^\circ, 0)$ to the minimum, rises through $(210^\circ, 0)$ to the maximum, and ends at $(360^\circ, 1)$, the same height as it started, since $360^\circ$ is one full period.
:::
:::

::: example A Ferris wheel {#ex-ferris}
The height in metres of a seat on a Ferris wheel $t$ minutes after it is at the bottom is modelled by $h = 11 - 10\cos(12t)^\circ$. Find (a) the diameter of the wheel and the height of its hub; (b) how long one turn takes; (c) the height after $5$ minutes; (d) the greatest height and when it first occurs.
::: solution
(a) The amplitude is $10$, so the radius is $10$ m and the diameter $20$ m. The centre line is $h = 11$, so the hub is $11$ m above the ground.

(b) The period is $\dfrac{360^\circ}{12} = 30$ minutes.

(c) $h = 11 - 10\cos 60^\circ = 11 - 10 \times \dfrac12 = 6$ m.

(d) The greatest height is $11 + 10 = 21$ m, when $\cos(12t)^\circ = -1$, that is $12t = 180$, so $t = 15$ minutes — half a turn after the bottom, as it should be.
:::
:::

::: example Two angles with the same sine {#ex-two-solutions}
Use the graph of $y = \sin x$ to find all the angles $x$ with $0^\circ \le x \le 360^\circ$ and $\sin x = \dfrac12$.
::: solution
One solution is $x = 30^\circ$, from the exact values. The sine graph between $0^\circ$ and $180^\circ$ is symmetric about $x = 90^\circ$, so a second solution is $180^\circ - 30^\circ = 150^\circ$. Between $180^\circ$ and $360^\circ$ the sine is negative, so there are no more. The solutions are $30^\circ$ and $150^\circ$. Solving equations like this in general is the subject of [[trigonometry/trig-equations]].
:::
:::

::: application Waves in nature
The height of the tide in a harbour, the voltage of the mains supply (which in Britain completes $50$ cycles every second) and the time of sunrise through the year are all modelled by curves of the form $a\sin(bx) + c$. The amplitude measures the size of the oscillation, the period how long one cycle takes, and the centre line the average level.
:::

::: quiz
What is the period of $y = 4\cos 3x$, with $x$ in degrees?
- [ ] $360^\circ$
- [x] $120^\circ$
- [ ] $1080^\circ$
- [ ] $90^\circ$
::: solution
The period is $\dfrac{360^\circ}{3} = 120^\circ$. The $4$ changes the amplitude, not the period.
:::
:::

::: history
For more than a thousand years, sines and chords were lengths in particular circles, and astronomers' tables gave them for a circle of some large radius, such as $60$ or $3438$ units, to avoid fractions. Leonhard Euler's *Introductio in analysin infinitorum* (1748) treated sine and cosine as functions of a number, measured on a circle of radius $1$ — the unit circle of this lesson — and this is the view that made them central to the study of waves and oscillations.
:::

## Where this leads

The graphs in this lesson have angles in degrees. In [[trigonometry/radians]] the same curves are drawn with angles measured in radians, which is the measure used in calculus. The symmetries of [[#thm-related]] are exactly what is needed to find all solutions of equations such as $\sin x = 0.3$ in [[trigonometry/trig-equations]], and [[trigonometry/addition-formulae]] shows that adding a sine wave and a cosine wave of the same period gives another sine wave.

::: summary
- Angles are measured anticlockwise from the positive $x$-axis; negative angles go clockwise.
- On the unit circle the point for $\theta$ is $(\cos\theta, \sin\theta)$, and $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$; this agrees with SOHCAHTOA for acute angles.
- CAST: in the four quadrants, starting from the fourth and going anticlockwise, cos, all, sin and tan are positive.
- $\sin(180^\circ - \theta) = \sin\theta$, $\cos(-\theta) = \cos\theta$, $\sin(-\theta) = -\sin\theta$, and so on: use a reference angle and the quadrant's sign.
- $\sin x$ and $\cos x$ have period $360^\circ$ and range $[-1, 1]$; $\tan x$ has period $180^\circ$ and asymptotes at $90^\circ + 180^\circ k$.
- $y = a\sin(bx) + c$ has amplitude $\lvert a\rvert$, period $\dfrac{360^\circ}{b}$ and centre line $y = c$.
:::

## Exercises

::: exercise A cosine in the second quadrant {level=1 check="-1/2"}
Find the exact value of $\cos 120^\circ$.
::: solution
$120^\circ = 180^\circ - 60^\circ$, in the second quadrant where cosine is negative, so $\cos 120^\circ = -\cos 60^\circ = -\dfrac12$.
:::
:::

::: exercise A sine in the third quadrant {level=1 check="-sqrt(2)/2"}
Find the exact value of $\sin 225^\circ$.
::: solution
$225^\circ = 180^\circ + 45^\circ$, in the third quadrant where sine is negative, so $\sin 225^\circ = -\sin 45^\circ = -\dfrac{\sqrt2}{2}$.
:::
:::

::: exercise A tangent in the fourth quadrant {level=1 check="-sqrt(3)"}
Find the exact value of $\tan 300^\circ$.
::: solution
$300^\circ = 360^\circ - 60^\circ$, in the fourth quadrant where tangent is negative, so $\tan 300^\circ = -\tan 60^\circ = -\sqrt3$.
:::
:::

::: exercise A period {level=2 check="72"}
Find the period, in degrees, of $y = 2\sin 5x - 3$.
::: solution
By [[#thm-transform]] the period is $\dfrac{360^\circ}{5} = 72^\circ$.
:::
:::

::: exercise A greatest value {level=2 check="7"}
Find the greatest value of $y = 5 - 2\sin x$, and the angle $x$ between $0^\circ$ and $360^\circ$ where it occurs.
::: solution
$y$ is largest when $\sin x$ is smallest, that is $\sin x = -1$, at $x = 270^\circ$. The greatest value is $5 - 2 \times (-1) = 7$.
:::
:::

::: exercise An obtuse angle {level=2 check="-0.8"}
The angle $\theta$ is obtuse and $\sin\theta = 0.6$. Find $\cos\theta$.
::: hint
The point $(\cos\theta, \sin\theta)$ lies on the unit circle $x^2 + y^2 = 1$.
:::
::: solution
$\cos^2\theta + \sin^2\theta = 1$, so $\cos^2\theta = 1 - 0.36 = 0.64$ and $\cos\theta = \pm 0.8$. An obtuse angle is in the second quadrant, where cosine is negative, so $\cos\theta = -0.8$.
:::
:::

::: exercise The tide {level=3 check="4"}
The depth of water in a harbour, in metres, $t$ hours after midnight is modelled by $d = 5 + 3\sin(30t)^\circ$ for $0 \le t \le 12$. For how many hours in this period is the depth more than $6.5$ m?
::: hint
Solve $\sin(30t)^\circ = 0.5$ and use the symmetry of the sine graph.
:::
::: solution
$d > 6.5$ means $3\sin(30t)^\circ > 1.5$, that is $\sin(30t)^\circ > 0.5$. For $0 \le t \le 12$, the angle $30t$ runs from $0^\circ$ to $360^\circ$. The sine is greater than $\dfrac12$ exactly when $30^\circ < 30t < 150^\circ$, by [[#ex-two-solutions]] and the shape of the graph. So $1 < t < 5$: the depth is more than $6.5$ m for $4$ hours, from 1 am to 5 am.
:::
:::

::: exercise A quarter turn {level=3}
Using the unit circle, prove that $\sin(\theta + 90^\circ) = \cos\theta$ and $\cos(\theta + 90^\circ) = -\sin\theta$ for every angle $\theta$.
::: hint
A quarter turn anticlockwise about the origin sends the point $(x, y)$ to $(-y, x)$.
:::
::: solution
A rotation of $90^\circ$ anticlockwise about the origin maps the unit circle to itself, adds $90^\circ$ to every angle, and sends $(x, y)$ to $(-y, x)$ (check with $(1, 0) \mapsto (0, 1)$ and $(0, 1) \mapsto (-1, 0)$). So it sends the point for $\theta$, $(\cos\theta, \sin\theta)$, to the point for $\theta + 90^\circ$, which is therefore $(-\sin\theta, \cos\theta)$. Comparing coordinates, $\cos(\theta + 90^\circ) = -\sin\theta$ and $\sin(\theta + 90^\circ) = \cos\theta$. The second equation says that the cosine graph is the sine graph shifted $90^\circ$ to the left.
:::
:::

::: exercise Matching a graph {level=3 check="5"}
A wave of the form $y = a\cos(bx) + c$, with $a > 0$ and $b > 0$, has a maximum of $8$ at $x = 0^\circ$ and its next minimum, of $-2$, at $x = 60^\circ$. Find $a$, $b$ and $c$, and give the value of $a$.
::: solution
The amplitude is $a = \dfrac{8 - (-2)}{2} = 5$ and the centre line is $c = \dfrac{8 + (-2)}{2} = 3$. From a maximum to the next minimum is half a period, so the period is $120^\circ$ and $b = \dfrac{360^\circ}{120^\circ} = 3$. The wave is $y = 5\cos 3x + 3$; check: at $x = 0^\circ$, $y = 5 + 3 = 8$, and at $x = 60^\circ$, $y = 5\cos 180^\circ + 3 = -2$. The value asked for is $a = 5$.
:::
:::

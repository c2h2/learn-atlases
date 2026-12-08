A ball is thrown straight up. A camera records its height every tenth of a second, and a graph of height against time comes out as a smooth arch. Ask how fast the ball is rising at exactly one second after it was thrown, and the graph seems to have no answer: speed is distance divided by time, and at a single instant no time passes at all. The speedometer in a car faces the same question every moment and still shows a number. Where does that number come from?

For a straight-line graph the answer is the gradient, which is the same everywhere. A curve is steeper in some places than in others, so we need the gradient **at a point**. This lesson builds that idea from chords, the straight lines joining two points of a curve, and shows how chords that get closer and closer to a point settle down to a single line: the tangent. Its gradient is the gradient of the curve, and it is also the instantaneous rate of change that the speedometer shows.

## Gradient of a straight line

Everything starts from the gradient of a straight line, which you met in [[sequences-and-graphs/gradient-and-intercept]].

::: definition Gradient of a straight line {#def-line-gradient}
The **gradient** of the straight line through the points $(x_1, y_1)$ and $(x_2, y_2)$, with $x_1 \ne x_2$, is

$$
m = \frac{\text{change in } y}{\text{change in } x} = \frac{y_2 - y_1}{x_2 - x_1}.
$$
:::

The gradient tells you how many units $y$ goes up for every one unit that $x$ goes across. A positive gradient means the line rises from left to right, a negative gradient means it falls, and a gradient of $0$ means it is horizontal. The line $y = mx + c$ has gradient $m$ wherever you measure it.

When the axes carry quantities with units, the gradient carries units too. On a distance–time graph with distance in metres and time in seconds, the gradient is measured in metres per second: it is a speed. In general the gradient of a graph of $y$ against $x$ is the **rate of change** of $y$ with respect to $x$, as in [[sequences-and-graphs/real-life-graphs]].

## Chords and tangents

Now take a curve, such as the parabola $y = x^2$. Between $x = 1$ and $x = 2$ the curve climbs from $1$ to $4$; between $x = 2$ and $x = 3$ it climbs from $4$ to $9$. It gets steeper as $x$ grows, so no single number describes its steepness. We can still measure an *average* steepness over an interval.

::: definition Chord {#def-chord}
A **chord** of a curve is the straight line segment joining two points on the curve. If the points are $(x_1, y_1)$ and $(x_2, y_2)$, the **gradient of the chord** is $\dfrac{y_2 - y_1}{x_2 - x_1}$: the average rate of change of $y$ between $x_1$ and $x_2$.
:::

::: example The gradient of a chord {#ex-chord}
Find the gradient of the chord of $y = x^2$ joining the points where $x = 1$ and $x = 4$.
::: solution
The points are $(1, 1^2) = (1, 1)$ and $(4, 4^2) = (4, 16)$. The gradient of the chord is

$$
\frac{16 - 1}{4 - 1} = \frac{15}{3} = 5.
$$

On average, $y$ rises $5$ units for each unit of $x$ between $x = 1$ and $x = 4$. The curve itself is less steep than this near $x = 1$ and steeper near $x = 4$.
:::
:::

A chord describes the curve over a stretch. To describe the curve at one point we need a line that touches the curve there and runs in the same direction as the curve.

::: definition Tangent and gradient of a curve {#def-tangent}
The **tangent** to a curve at a point $P$ is the straight line through $P$ that has the same direction as the curve at $P$: close to $P$, the curve and the tangent are almost indistinguishable. The **gradient of the curve at $P$** is the gradient of the tangent at $P$.
:::

Zoom in on a smooth curve near a point and it looks straighter and straighter; under a strong enough magnifying glass it is indistinguishable from a straight line. That straight line is the tangent. This is why it makes sense to talk about the gradient of a curve at a point at all.

You can estimate the gradient at a point by drawing: place a ruler along the curve so that it touches at $P$ without cutting across the curve nearby, draw the line, then read two points on it that are far apart and use [[#def-line-gradient]]. Drawing by eye is never exact, though, and it is hard to tell when the ruler is in the right position. The next section replaces the ruler with a calculation.

::: quiz
On the curve $y = x^2$, at which of these points is the curve steepest?
- [ ] $(1, 1)$
- [ ] $(0, 0)$
- [x] $(-3, 9)$
- [ ] $(2, 4)$
::: solution
Steepness is the size of the gradient, whatever its sign. The parabola is flat at the origin and gets steeper the further you go from $x = 0$ in either direction. Of the four points, $(-3, 9)$ is furthest from the axis of symmetry, so it is steepest — the curve falls steeply there (the gradient turns out to be $-6$).
:::
:::

## Chords getting closer

Here is the key idea. Fix the point $P$ where you want the gradient, take a second point $Q$ on the curve, and work out the gradient of the chord $PQ$. Then slide $Q$ along the curve towards $P$. As $Q$ gets closer, the chord $PQ$ swings round and gets closer and closer to the tangent at $P$, so its gradient gets closer and closer to the gradient of the curve at $P$.

::: widget secant
f: x^2
x0: 1
h: 1.5
x: -1, 3.5
y: -1, 7
caption: The chord joins $(1, 1)$ to the point where $x = 1 + h$. Slide $h$ towards $0$ from either side: the chord turns into the tangent and its gradient $2 + h$ settles down to $2$, the gradient of $y = x^2$ at $x = 1$.
:::

::: example A table of chord gradients {#ex-table}
Estimate the gradient of $y = x^2$ at the point $P(3, 9)$ by finding the gradients of chords from $P$ to nearby points.
::: solution
Take $Q$ at $x = 3 + h$ for several small values of $h$, so $Q = (3 + h, (3+h)^2)$. For $h = 1$, $Q = (4, 16)$ and the chord gradient is $\dfrac{16 - 9}{4 - 3} = 7$. For $h = 0.1$, $Q = (3.1, 9.61)$ and the gradient is $\dfrac{9.61 - 9}{0.1} = 6.1$. Continuing in the same way:

| $h$ | $1$ | $0.1$ | $0.01$ | $0.001$ | $-0.001$ | $-0.01$ | $-0.1$ |
|---|---|---|---|---|---|---|---|
| chord gradient | $7$ | $6.1$ | $6.01$ | $6.001$ | $5.999$ | $5.99$ | $5.9$ |

Each gradient is $6 + h$. As $h$ gets closer to $0$, from either side, the gradients get closer to $6$. The gradient of $y = x^2$ at $(3, 9)$ is $6$.
:::
:::

The table suggests a pattern, and algebra confirms it for every point of the parabola at once.

::: theorem Gradient of y = x² {#thm-square}
For the curve $y = x^2$, the chord from the point where $x = a$ to the point where $x = a + h$ (with $h \ne 0$) has gradient $2a + h$. As $h$ gets closer to $0$ this approaches $2a$, so the gradient of $y = x^2$ at the point $(a, a^2)$ is $2a$.
:::

::: proof
The two ends of the chord are $(a, a^2)$ and $(a + h, (a + h)^2)$. Expanding $(a+h)^2 = a^2 + 2ah + h^2$, the gradient of the chord is

$$
\frac{(a + h)^2 - a^2}{(a + h) - a} = \frac{a^2 + 2ah + h^2 - a^2}{h} = \frac{2ah + h^2}{h} = 2a + h.
$$

We may cancel $h$ because $h \ne 0$: the two points are different. Now $2a + h$ is as close to $2a$ as we like when $h$ is small enough, whether $h$ is positive or negative. The chords approach the tangent, so the gradient of the tangent at $(a, a^2)$ is $2a$.
:::

So the gradient of $y = x^2$ is $2$ at $x = 1$, $6$ at $x = 3$, $0$ at the origin and $-6$ at $x = -3$, which matches the quiz. The gradient is itself a function of $x$: the **gradient function** of $y = x^2$ is $2x$. Finding gradient functions is called **differentiation**, and it is what this whole course is about.

::: warning A chord is not a tangent
The gradient of a chord is an *average* over an interval; it is not the gradient at either end. In [[#ex-chord]] the chord from $x = 1$ to $x = 4$ has gradient $5$, but the curve has gradient $2$ at $x = 1$ and $8$ at $x = 4$. Using a chord gradient in place of a tangent gradient is one of the most common errors in this topic; a chord only gives a good estimate when its two ends are very close together.
:::

::: example The tangent to a parabola {#ex-tangent}
Find the equation of the tangent to $y = x^2$ at the point $(-2, 4)$.
::: solution
By [[#thm-square]] with $a = -2$, the gradient of the curve at $(-2, 4)$ is $2 \times (-2) = -4$. The tangent is the straight line with gradient $-4$ through $(-2, 4)$:

$$
y - 4 = -4\bigl(x - (-2)\bigr) \quad\Longrightarrow\quad y = -4x - 8 + 4 = -4x - 4.
$$

As a check, solve $x^2 = -4x - 4$ to see where the line meets the curve: $x^2 + 4x + 4 = 0$, so $(x + 2)^2 = 0$ and $x = -2$ is a repeated root. The line meets the parabola at just one point, where it touches it, as a tangent to a parabola should.
:::
:::

::: remark Tangents can cross the curve
For a parabola the tangent touches at one point and stays on one side of the curve. That is not part of the definition. The tangent to $y = x^3$ at the origin is the $x$-axis, and the curve crosses from below the axis to above it right at the point of contact. What makes a line the tangent is that it has the direction of the curve at that point, which is exactly what the limit of chords captures.
:::

## Rates of change

A gradient measures how fast one quantity changes when another changes. The gradient of a chord is an **average rate of change**; the gradient of the tangent is an **instantaneous rate of change**, the rate at one instant or one value.

::: definition Average and instantaneous rate of change {#def-rate}
If $y$ depends on $x$, the **average rate of change** of $y$ between $x = a$ and $x = b$ is $\dfrac{y(b) - y(a)}{b - a}$, the gradient of the chord. The **instantaneous rate of change** of $y$ at $x = a$ is the gradient of the curve at $x = a$, the value that average rates over shorter and shorter intervals starting at $a$ approach.
:::

Speed is the most familiar example. A car that covers $90$ km in $1.5$ hours has an average speed of $60$ km/h, but the speedometer shows the instantaneous speed, which may be $0$ at traffic lights and $100$ on a motorway. Other rates of change are all around: the rate at which water fills a bath in litres per minute, the rate at which a population grows in people per year, the rate at which a cost rises in pounds per extra item made.

::: example The speed of a thrown ball {#ex-ball}
A ball is thrown upwards and its height after $t$ seconds is $s = 20t - 5t^2$ metres. Find its average speed between $t = 1$ and $t = 1 + k$, and hence its speed at the instant $t = 1$.
::: solution
At $t = 1$ the height is $20 - 5 = 15$ m. At $t = 1 + k$ the height is

$$
20(1 + k) - 5(1 + k)^2 = 20 + 20k - 5 - 10k - 5k^2 = 15 + 10k - 5k^2.
$$

The average speed over the interval is the change in height divided by the time taken:

$$
\frac{(15 + 10k - 5k^2) - 15}{k} = \frac{10k - 5k^2}{k} = 10 - 5k \quad (k \ne 0).
$$

Over the next second ($k = 1$) the average speed is $5$ m/s; over the next tenth of a second it is $9.5$ m/s; over the next hundredth it is $9.95$ m/s. As $k$ gets closer to $0$ the average speed approaches $10$. At the instant $t = 1$ the ball is rising at $10$ m/s.
:::
:::

::: intuition Zooming in on time
An average over a long interval mixes together fast and slow parts of the motion. Over a very short interval the speed hardly has time to change, so the average over that interval is almost the speed at its start. The instantaneous speed is what these averages approach as the interval shrinks. This is exactly the chord-to-tangent picture, with time on the horizontal axis.
:::

The same method works for other curves. Here is the cubic.

::: theorem Gradient of y = x³ {#thm-cube}
For the curve $y = x^3$, the chord from $x = a$ to $x = a + h$ (with $h \ne 0$) has gradient $3a^2 + 3ah + h^2$, and the gradient of the curve at $(a, a^3)$ is $3a^2$.
:::

::: proof
Expanding, $(a + h)^3 = a^3 + 3a^2h + 3ah^2 + h^3$. The gradient of the chord is

$$
\frac{(a + h)^3 - a^3}{h} = \frac{3a^2h + 3ah^2 + h^3}{h} = 3a^2 + 3ah + h^2.
$$

As $h$ gets closer to $0$, both $3ah$ and $h^2$ get closer to $0$, so the chord gradients approach $3a^2$. This is the gradient of the tangent at $(a, a^3)$.
:::

::: example Gradient of a cubic {#ex-cube}
Find the gradient of $y = x^3$ at the point $(2, 8)$, and the gradient of the chord from $(2, 8)$ to the point where $x = 2.1$.
::: solution
By [[#thm-cube]] with $a = 2$, the chord to $x = 2 + h$ has gradient $3(2)^2 + 3(2)h + h^2 = 12 + 6h + h^2$. With $h = 0.1$ this is $12 + 0.6 + 0.01 = 12.61$. Check directly: $2.1^3 = 9.261$, and $\dfrac{9.261 - 8}{0.1} = 12.61$.

As $h \to 0$ the chord gradient approaches $12$, so the gradient of $y = x^3$ at $(2, 8)$ is $3 \times 2^2 = 12$.
:::
:::

::: widget plot
f: x^3
x: -2.5, 2.5
y: -8, 8
tangent: 1
caption: Drag the point of contact along $y = x^3$. The tangent's gradient is $3a^2$: never negative, $0$ only at the origin, where the tangent is the $x$-axis and the curve crosses it.
:::

::: quiz
A tank is filled so that the volume of water after $t$ minutes is $V$ litres. What does the gradient of the tangent to the graph of $V$ against $t$ at $t = 4$ tell you?
- [ ] The volume of water in the tank after $4$ minutes.
- [ ] The average rate of filling over the first $4$ minutes.
- [x] The rate, in litres per minute, at which water is entering at the instant $t = 4$.
- [ ] The time it takes to fill the tank.
::: solution
The tangent gradient is the instantaneous rate of change of $V$ with respect to $t$, measured in litres per minute. The volume at $t = 4$ is the height of the graph, not its gradient, and the average rate over the first $4$ minutes is the gradient of the chord from $t = 0$ to $t = 4$.
:::
:::

::: application Rates in the real world
Many quantities that newspapers report are gradients. The rate of inflation is the rate of change of prices; a "1 in 10" road sign gives the gradient of the road; the acceleration of a car is the rate of change of its velocity. Economists call the extra cost of making one more item the *marginal cost*, which is the gradient of the cost curve. In each case, a single number describes how steep a graph is at one point — the quantity this course teaches you to calculate.
:::

::: history
In the 1630s Pierre de Fermat found tangents to curves such as parabolas by comparing a point with a nearby point and then letting the difference vanish, an idea very close to the chords of this lesson. Isaac Barrow, Isaac Newton's teacher at Cambridge, also studied tangents with a small "characteristic triangle". In 1665–1666 Newton developed his method of *fluxions*, rates at which quantities flow in time, and in 1684 Gottfried Wilhelm Leibniz published the first account of the differential calculus. Both turned the search for tangents, which had needed new cleverness for every curve, into a routine calculation.
:::

## Where this leads

The calculation in [[#thm-square]] and [[#thm-cube]] — gradient of a chord, simplify, let $h$ approach $0$ — is called differentiation from first principles, and the next chapter, [[differentiation/first-principles]], makes it precise with the language of limits. After that, [[differentiation/power-rule]] turns the results into a rule that gives gradients in one line, and the rest of the course uses gradients to find maximum and minimum values, rates of change in physics in [[mechanics/variable-acceleration]], and areas under curves in [[integration]].

::: summary
- The gradient of a straight line is $\dfrac{y_2 - y_1}{x_2 - x_1}$; on a graph with units it is a rate of change.
- A chord joins two points on a curve; its gradient is the average rate of change between them.
- The tangent at a point has the direction of the curve there; the gradient of the curve at the point is the gradient of the tangent.
- As the second end of a chord slides towards the first, the chord gradients approach the gradient of the tangent.
- For $y = x^2$ the chord from $a$ to $a + h$ has gradient $2a + h$, so the gradient at $x = a$ is $2a$; for $y = x^3$ it is $3a^2$.
- The gradient of the tangent is the instantaneous rate of change, such as the speed at one instant.
:::

## Exercises

::: exercise Average steepness {level=1 check="7"}
Find the gradient of the chord of $y = x^2$ joining the points where $x = 2$ and $x = 5$.
::: solution
The points are $(2, 4)$ and $(5, 25)$, so the gradient is $\dfrac{25 - 4}{5 - 2} = \dfrac{21}{3} = 7$.
:::
:::

::: exercise Gradient on a parabola {level=1 check="-8"}
Use [[#thm-square]] to find the gradient of $y = x^2$ at the point $(-4, 16)$.
::: solution
The gradient at $x = a$ is $2a$, so at $x = -4$ it is $2 \times (-4) = -8$. The curve is falling steeply there.
:::
:::

::: exercise A straight line {level=1 check="-2"}
Find the gradient of the straight line through $(-1, 3)$ and $(3, -5)$. Explain why every chord of this line has the same gradient.
::: solution
The gradient is $\dfrac{-5 - 3}{3 - (-1)} = \dfrac{-8}{4} = -2$. Any chord of a straight line lies along the line itself, so every chord, and the tangent at every point, has gradient $-2$.
:::
:::

::: exercise Chords of a cubic {level=2 check="3"}
For the curve $y = x^3$, find the gradient of the chord from $(1, 1)$ to the point where $x = 1.1$. Write down the gradient of the chord from $(1, 1)$ to the point where $x = 1 + h$, and deduce the gradient of the curve at $(1, 1)$.
::: solution
At $x = 1.1$, $y = 1.331$, so the chord gradient is $\dfrac{1.331 - 1}{0.1} = 3.31$. In general, by [[#thm-cube]] with $a = 1$, the chord to $x = 1 + h$ has gradient $3 + 3h + h^2$ (with $h = 0.1$: $3 + 0.3 + 0.01 = 3.31$, as before). As $h$ approaches $0$ this approaches $3$, so the gradient at $(1, 1)$ is $3$.
:::
:::

::: exercise Filling a tank {level=2 check="20"}
The volume of water in a tank after $t$ minutes is $V = 2t^2$ litres. Show that the average rate of filling between $t = a$ and $t = a + h$ is $4a + 2h$ litres per minute, and find the rate at which the tank is filling at $t = 5$.
::: solution
The average rate is

$$
\frac{2(a + h)^2 - 2a^2}{h} = \frac{2a^2 + 4ah + 2h^2 - 2a^2}{h} = \frac{4ah + 2h^2}{h} = 4a + 2h.
$$

As $h$ approaches $0$ this approaches $4a$. At $t = 5$ the tank is filling at $4 \times 5 = 20$ litres per minute.
:::
:::

::: exercise A tangent line {level=2 check="-9"}
Find the equation of the tangent to $y = x^2$ at the point $(3, 9)$, and state where it crosses the $y$-axis.
::: solution
The gradient at $x = 3$ is $2 \times 3 = 6$. The tangent is $y - 9 = 6(x - 3)$, that is $y = 6x - 9$. It crosses the $y$-axis at $(0, -9)$, so the answer is $y = -9$.
:::
:::

::: exercise Where is the curve flat? {level=3 check="-3/2"}
For the curve $y = x^2 + 3x$, show that the chord from $x = a$ to $x = a + h$ has gradient $2a + 3 + h$. Hence find the value of $x$ at which the tangent to the curve is horizontal.
::: hint
Expand $(a + h)^2 + 3(a + h)$, subtract $a^2 + 3a$ and divide by $h$. A horizontal tangent has gradient $0$.
:::
::: solution
The chord gradient is

$$
\frac{(a + h)^2 + 3(a + h) - (a^2 + 3a)}{h} = \frac{2ah + h^2 + 3h}{h} = 2a + h + 3.
$$

As $h$ approaches $0$ this approaches $2a + 3$, so the gradient of the curve at $x = a$ is $2a + 3$. The tangent is horizontal when $2a + 3 = 0$, that is at $x = -\tfrac32$ — the vertex of the parabola, as you would expect from completing the square: $x^2 + 3x = \left(x + \tfrac32\right)^2 - \tfrac94$.
:::
:::

::: exercise The chord and the midpoint {level=3}
Show that the chord of $y = x^2$ joining the points where $x = p$ and $x = q$ ($p \ne q$) has gradient $p + q$. Deduce that this chord is parallel to the tangent at the point whose $x$-coordinate is halfway between $p$ and $q$.
::: hint
Factorise $q^2 - p^2$ as a difference of two squares.
:::
::: solution
The gradient of the chord is

$$
\frac{q^2 - p^2}{q - p} = \frac{(q - p)(q + p)}{q - p} = p + q,
$$

cancelling $q - p \ne 0$. The point halfway between has $x = \dfrac{p + q}{2}$, and by [[#thm-square]] the tangent there has gradient $2 \times \dfrac{p + q}{2} = p + q$. Two lines with the same gradient are parallel, so the chord is parallel to that tangent.
:::
:::

::: exercise A reciprocal curve {level=3 check="-1/4"}
For the curve $y = \dfrac1x$ and $a > 0$, show that the chord from $x = a$ to $x = a + h$ has gradient $-\dfrac{1}{a(a + h)}$. Hence find the gradient of the curve at $\left(2, \tfrac12\right)$.
::: hint
Put $\dfrac{1}{a + h} - \dfrac1a$ over a common denominator before dividing by $h$.
:::
::: solution
Over a common denominator,

$$
\frac{1}{a + h} - \frac{1}{a} = \frac{a - (a + h)}{a(a + h)} = \frac{-h}{a(a + h)},
$$

and dividing by $h$ gives the chord gradient $-\dfrac{1}{a(a + h)}$. As $h$ approaches $0$ this approaches $-\dfrac{1}{a^2}$. At $a = 2$ the gradient is $-\dfrac14$. It is negative because the curve falls as $x$ increases.
:::
:::

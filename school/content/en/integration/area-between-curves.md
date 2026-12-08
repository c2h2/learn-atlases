A garden designer marks out a flower bed between a curved path and a straight fence. A ship's architect needs the area of the cross-section of a hull between two curved lines. A surveyor knows the width of a field only at a few measured points along its length. Each of these is an area problem, but none is "the area between a curve and the $x$-axis" from [[integration/definite-integrals]].

This lesson extends the method in two directions. First, the area between **two** curves: one subtraction inside the integral handles it, wherever the curves are. Second, the area under a curve when no antiderivative can be found, or when the curve is known only from a table of measurements: the **trapezium rule** replaces the curve by straight-line pieces and gives an estimate that can be made as accurate as we like.

## The area between two curves

Suppose the curve $y = f(x)$ lies above the curve $y = g(x)$ between $x = a$ and $x = b$. The area under the top curve, minus the area under the bottom curve, leaves exactly the region between them. That is the whole idea.

::: theorem Area between two curves {#thm-between}
If $f$ and $g$ are continuous and $f(x) \ge g(x)$ for $a \le x \le b$, the area of the region between the curves $y = f(x)$ and $y = g(x)$ from $x = a$ to $x = b$ is

$$
\int_a^b \bigl(f(x) - g(x)\bigr)\,dx.
$$ {#eq-between}
:::

::: proof
First suppose both curves lie above the $x$-axis. The region under $y = f(x)$ is made up of the region under $y = g(x)$ together with the region between the curves, so

$$
\text{area between} = \int_a^b f(x)\,dx - \int_a^b g(x)\,dx = \int_a^b \bigl(f(x) - g(x)\bigr)\,dx
$$

by rule 4 of [[integration/definite-integrals#thm-props]].

If parts of the curves lie below the axis, choose a constant $k$ so large that $f(x) + k$ and $g(x) + k$ are positive on $[a, b]$ (a continuous function on a closed interval is bounded, so such a $k$ exists). Moving both curves up by $k$ does not change the region's shape or area, and the difference $\bigl(f(x) + k\bigr) - \bigl(g(x) + k\bigr) = f(x) - g(x)$ is unchanged. So [[#eq-between]] holds in every case.
:::

::: intuition Thin vertical strips
Think of the region as a stack of thin vertical strips. At position $x$ the strip runs from the bottom curve up to the top curve, so its height is $f(x) - g(x)$ — "top minus bottom" — and its area is about $\bigl(f(x) - g(x)\bigr)\,dx$. Adding the strips gives the integral. The height of a strip does not depend on where the $x$-axis is, which is why the formula works even when the region is partly or wholly below the axis.
:::

The working always follows the same steps: sketch the curves, find where they intersect (these are usually the limits), decide which curve is on top, then integrate "top minus bottom".

::: example A curve and a line {#ex-between}
Find the area of the region enclosed by the curve $y = 4x - x^2$ and the line $y = x$.
::: solution
**Intersections.** $4x - x^2 = x$ gives $3x - x^2 = 0$, so $x(3 - x) = 0$ and $x = 0$ or $x = 3$.

**Which is on top?** At $x = 1$ the curve gives $3$ and the line gives $1$, so the curve is above the line between the intersections.

**Integrate top minus bottom.**

$$
\int_0^3 \bigl((4x - x^2) - x\bigr)\,dx = \int_0^3 \bigl(3x - x^2\bigr)\,dx = \left[\frac{3x^2}{2} - \frac{x^3}{3}\right]_0^3 = \frac{27}{2} - 9 = \frac92.
$$

Subtracting first and integrating once is shorter than finding the two areas separately, and it reduces the chance of arithmetic slips.
:::
:::

::: widget plot
f: 4x - x^2; x
x: -1, 5
y: -2, 5
shade: 0, 3
between: true
points: 0,0; 3,3
caption: The region of [[#ex-between]], between the parabola $y = 4x - x^2$ and the line $y = x$. Each vertical strip has height (curve) $-$ (line) $= 3x - x^2$, and the shaded area is $\tfrac92$.
:::

::: example A region partly below the axis {#ex-below}
Find the area of the region enclosed by $y = x^2 - 4$ and $y = 2 - x$.
::: solution
**Intersections.** $x^2 - 4 = 2 - x$ gives $x^2 + x - 6 = 0$, so $(x + 3)(x - 2) = 0$ and $x = -3$ or $x = 2$.

**Top curve.** At $x = 0$ the line gives $2$ and the parabola $-4$, so the line is on top.

**Integrate.**

$$
\int_{-3}^{2} \bigl((2 - x) - (x^2 - 4)\bigr)\,dx = \int_{-3}^{2} \bigl(6 - x - x^2\bigr)\,dx = \left[6x - \frac{x^2}{2} - \frac{x^3}{3}\right]_{-3}^{2}.
$$

At $x = 2$: $12 - 2 - \tfrac83 = \tfrac{22}{3}$. At $x = -3$: $-18 - \tfrac92 + 9 = -\tfrac{27}{2}$. So the area is $\tfrac{22}{3} + \tfrac{27}{2} = \tfrac{44 + 81}{6} = \tfrac{125}{6}$.

Part of this region lies below the $x$-axis, yet nothing special had to be done: "top minus bottom" is always positive, whatever the sign of the curves themselves.
:::
:::

::: warning When the curves cross, split the integral
[[#thm-between]] needs one curve to stay on top throughout. If the curves cross between the limits, $f - g$ changes sign, and integrating straight across would subtract one part of the area from the other. Find every intersection, integrate "top minus bottom" separately on each interval, and add the results. If you are unsure which curve is on top, test a value of $x$ in each interval.
:::

::: example Curves that cross {#ex-cubic}
Find the total area enclosed between $y = x^3$ and $y = x$.
::: solution
$x^3 = x$ gives $x(x - 1)(x + 1) = 0$, so the curves meet at $x = -1$, $0$ and $1$, enclosing two regions.

On $(-1, 0)$, test $x = -\tfrac12$: $x^3 = -\tfrac18$ is above $x = -\tfrac12$, so the cubic is on top. On $(0, 1)$, test $x = \tfrac12$: $x = \tfrac12$ is above $x^3 = \tfrac18$, so the line is on top.

$$
\int_{-1}^{0} \bigl(x^3 - x\bigr)\,dx = \left[\frac{x^4}{4} - \frac{x^2}{2}\right]_{-1}^{0} = 0 - \left(\frac14 - \frac12\right) = \frac14,
$$

$$
\int_{0}^{1} \bigl(x - x^3\bigr)\,dx = \left[\frac{x^2}{2} - \frac{x^4}{4}\right]_0^1 = \frac14.
$$

The total area is $\tfrac14 + \tfrac14 = \tfrac12$. Integrating $x^3 - x$ from $-1$ to $1$ in one go would give $0$.
:::
:::

::: quiz
The curves $y = x^2$ and $y = 2x$ meet at $x = 0$ and $x = 2$. Which integral gives the area between them?
- [ ] $\displaystyle\int_0^2 \bigl(x^2 - 2x\bigr)\,dx$
- [x] $\displaystyle\int_0^2 \bigl(2x - x^2\bigr)\,dx$
- [ ] $\displaystyle\int_0^2 \bigl(x^2 + 2x\bigr)\,dx$
- [ ] $\displaystyle\int_0^4 \bigl(2x - x^2\bigr)\,dx$
::: solution
At $x = 1$ the line gives $2$ and the parabola $1$, so the line is on top: the integrand is $2x - x^2$ and the limits are the $x$-values of the intersections, $0$ and $2$. The value is $4 - \tfrac83 = \tfrac43$. The first option gives $-\tfrac43$: the right size with the wrong sign, a sign that top and bottom were swapped.
:::
:::

## Regions with several boundaries

Some regions are bounded by a curve, a line and an axis, and the top or bottom edge changes part of the way across. Split the region with a vertical line at the point where the boundary changes, and add the pieces; often one piece is a triangle or rectangle whose area needs no integration at all.

::: example A curve, a line and the axis {#ex-compound}
Find the area of the region bounded by the curve $y = \sqrt x$, the line $y = 2 - x$ and the $x$-axis.
::: solution
The curve and the line meet where $\sqrt x = 2 - x$. Trying $x = 1$: $\sqrt1 = 1 = 2 - 1$. Since $\sqrt x$ increases and $2 - x$ decreases, this is the only meeting point, $(1, 1)$. The curve meets the axis at $x = 0$ and the line at $x = 2$.

From $x = 0$ to $x = 1$ the top edge is the curve; from $x = 1$ to $x = 2$ it is the line. So

$$
\text{area} = \int_0^1 \sqrt x\,dx + \text{(triangle)} = \left[\tfrac23x^{3/2}\right]_0^1 + \tfrac12 \times 1 \times 1 = \tfrac23 + \tfrac12 = \tfrac76.
$$

The triangle has base from $x = 1$ to $x = 2$ and height $1$.
:::
:::

::: remark Integrating along the y-axis
Some regions are easier to slice horizontally. The region between the curve $x = g(y)$, the $y$-axis and the lines $y = c$ and $y = d$ has area $\displaystyle\int_c^d g(y)\,dy$ when $g(y) \ge 0$: the same idea with the roles of $x$ and $y$ swapped. For example, the region between the curve $x = y^2$ and the $y$-axis from $y = 0$ to $y = 2$ has area $\displaystyle\int_0^2 y^2\,dy = \tfrac83$. The same region could be found with vertical strips, but they would need the curve as $y = \sqrt x$ and a rectangle subtracted.
:::

## The trapezium rule

Many integrals cannot be found exactly. The function $\sqrt{1 + x^3}$ has no antiderivative that can be written with the functions of school mathematics, and a curve drawn from measured data has no formula at all. For these we use a **numerical** method. The simplest good one joins neighbouring points of the curve with straight lines and adds up the areas of the trapezia underneath.

::: theorem The trapezium rule {#thm-trap}
Divide $[a, b]$ into $n$ strips of equal width $h = \dfrac{b - a}{n}$, with ends $x_0 = a,\ x_1 = a + h,\ \ldots,\ x_n = b$, and let $y_k = f(x_k)$. Then

$$
\int_a^b f(x)\,dx \approx \frac h2\Bigl[y_0 + y_n + 2\bigl(y_1 + y_2 + \cdots + y_{n-1}\bigr)\Bigr].
$$ {#eq-trap}
:::

::: proof
The strip from $x_{k-1}$ to $x_k$ is approximated by the trapezium with parallel vertical sides $y_{k-1}$ and $y_k$ and width $h$, whose area is $\dfrac h2(y_{k-1} + y_k)$. Adding the $n$ trapezia,

$$
\frac h2\bigl[(y_0 + y_1) + (y_1 + y_2) + \cdots + (y_{n-1} + y_n)\bigr].
$$

The first and last ordinates $y_0$ and $y_n$ appear once each; every inner ordinate $y_1, \ldots, y_{n-1}$ is a side of two neighbouring trapezia and appears twice. This gives [[#eq-trap]]. (The rule is exact for straight lines; for curves it is an approximation.)
:::

A useful way to remember it: "half the width, times the first plus the last plus twice all the others".

::: example Estimating ln 2 {#ex-trap}
Use the trapezium rule with $4$ strips to estimate $\displaystyle\int_1^2 \frac1x\,dx$, and compare with the exact value $\ln 2$.
::: solution
$h = \dfrac{2 - 1}{4} = 0.25$. Make a table of ordinates:

| $x$ | $1$ | $1.25$ | $1.5$ | $1.75$ | $2$ |
|---|---|---|---|---|---|
| $y = \dfrac1x$ | $1$ | $0.8$ | $0.666\,667$ | $0.571\,429$ | $0.5$ |

Then

$$
\int_1^2 \frac1x\,dx \approx \frac{0.25}{2}\bigl[1 + 0.5 + 2(0.8 + 0.666\,667 + 0.571\,429)\bigr] = 0.125 \times 5.576\,190 = 0.697\,02.
$$

The exact value is $\bigl[\ln x\bigr]_1^2 = \ln 2 = 0.693\,15$, so the estimate is too large by about $0.0039$, an error of about $0.6\%$.
:::
:::

::: warning n strips need n + 1 ordinates
With $n$ strips there are $n + 1$ values $y_0, \ldots, y_n$, because both ends are included. "Use $4$ strips" means $5$ ordinates; "use $5$ ordinates" means $4$ strips and $h = \dfrac{b - a}{4}$. Mixing these up gives the wrong $h$ and a wrong answer. Making a table with the $x$-values first, as in [[#ex-trap]], prevents the mistake. Also keep full calculator accuracy in the ordinates and round only the final answer.
:::

::: widget riemann
f: 1/x
a: 1
b: 2
n: 4
method: trap
caption: The trapezium rule for $\displaystyle\int_1^2 \frac1x\,dx$. Every chord lies above the curve, so the estimate is too large. Increase $n$: doubling the number of strips cuts the error to about a quarter.
:::

### Over-estimate or under-estimate?

In [[#ex-trap]] the curve $y = \dfrac1x$ bends upwards, and each straight top of a trapezium lies above the curve. This is true in general.

::: theorem Error of the trapezium rule {#thm-trap-sign}
If $f''(x) > 0$ on $[a, b]$ (the curve is **convex**, bending upwards), the trapezium rule over-estimates $\displaystyle\int_a^b f(x)\,dx$. If $f''(x) < 0$ (the curve is **concave**, bending downwards), it under-estimates the integral.
:::

::: proof
Suppose $f'' > 0$ on a strip $[p, q]$, and let $L$ be the chord joining the ends of the curve over that strip. Let $d(x) = L(x) - f(x)$; then $d(p) = d(q) = 0$ and $d''(x) = 0 - f''(x) < 0$, so $d$ is a concave function. If $d$ were negative somewhere in $(p, q)$, it would have a minimum below $0$ at an interior point, where $d'' \ge 0$ — impossible since $d'' < 0$ everywhere. So $d \ge 0$: the chord lies on or above the curve across the whole strip, and the trapezium has at least the area under the curve. Adding over all the strips, the estimate is too large. The concave case is the same with the inequalities reversed.
:::

::: example A function with no elementary antiderivative {#ex-root}
Use the trapezium rule with $4$ strips to estimate $\displaystyle\int_0^2 \sqrt{1 + x^3}\,dx$ to $3$ decimal places, and state, with a reason, whether it is an over-estimate or an under-estimate.
::: solution
$h = 0.5$.

| $x$ | $0$ | $0.5$ | $1$ | $1.5$ | $2$ |
|---|---|---|---|---|---|
| $y = \sqrt{1 + x^3}$ | $1$ | $1.060\,660$ | $1.414\,214$ | $2.091\,650$ | $3$ |

$$
\int_0^2 \sqrt{1 + x^3}\,dx \approx \frac{0.5}{2}\bigl[1 + 3 + 2(1.060\,660 + 1.414\,214 + 2.091\,650)\bigr] = 0.25 \times 13.133\,049 = 3.283.
$$

Look at the table: the differences between successive ordinates are $0.06$, $0.35$, $0.68$ and $0.91$, growing steadily, so the curve bends upwards across the interval (one can check $f''(x) > 0$ for $0 < x \le 2$). The chords lie above the curve, so $3.283$ is an over-estimate. (A computer gives $3.241$ to $3$ decimal places.)
:::
:::

::: application Areas from measurements
The trapezium rule needs only the values of the function at equally spaced points, so it works directly on measured data. Engineers estimate the distance a vehicle travels from speed readings, hydrologists estimate the flow of a river from depth measurements taken at equal intervals across it, and doctors estimate the total exposure of a patient to a drug from blood concentrations measured every hour: the "area under the curve" is a standard quantity in medicine. Computers use refinements of the same idea, such as Simpson's rule, to evaluate integrals that have no formula.
:::

::: example Distance from speed readings {#ex-table}
A cyclist's speed is recorded every $10$ seconds:

| $t$ (s) | $0$ | $10$ | $20$ | $30$ | $40$ |
|---|---|---|---|---|---|
| $v$ (m/s) | $0$ | $8$ | $13$ | $15$ | $16$ |

Estimate the distance travelled in the $40$ seconds.
::: solution
The distance is the area under the velocity–time graph, $\displaystyle\int_0^{40} v\,dt$. With $h = 10$ and $4$ strips,

$$
\int_0^{40} v\,dt \approx \frac{10}{2}\bigl[0 + 16 + 2(8 + 13 + 15)\bigr] = 5 \times 88 = 440 \text{ m}.
$$

The speeds increase more and more slowly, so the graph is probably concave and the true distance is likely to be a little more than $440$ m; but without more readings we cannot be sure.
:::
:::

::: quiz
The trapezium rule with $6$ ordinates is used to estimate $\displaystyle\int_0^{2} f(x)\,dx$. What is the strip width $h$?
- [ ] $\dfrac13$
- [x] $0.4$
- [ ] $0.5$
- [ ] $2$
::: solution
$6$ ordinates means $5$ strips, so $h = \dfrac{2 - 0}{5} = 0.4$. The ordinates are at $x = 0,\ 0.4,\ 0.8,\ 1.2,\ 1.6,\ 2$. The answer $\tfrac13$ uses $6$ strips by mistake.
:::
:::

::: history
The idea of approximating a varying quantity by trapezia is very old. In 2016 the historian of astronomy Mathieu Ossendrijver showed that Babylonian astronomers, writing on clay tablets between about 350 and 50 BC, computed how far the planet Jupiter moved along the sky by finding the area of a trapezium under a graph of its daily speed against time — a geometric calculation in an abstract time–speed space that was once thought to have appeared first in fourteenth-century Europe. The more accurate rule that uses parabolas instead of straight lines is named after Thomas Simpson, who published it in 1743, although it was known earlier.
:::

## Where this leads

"Top minus bottom" works for any pair of curves whose antiderivatives we can find, and the next three chapters greatly enlarge that collection: [[integration/integration-by-substitution]], [[integration/integration-by-parts]] and [[integration/standard-integrals]]. Rotating a region about an axis instead of measuring its area gives the volume of a solid, a topic of further mathematics built on the same thin-slice idea. Numerical methods such as the trapezium rule are the starting point of numerical analysis, where much more accurate rules are derived and their errors measured.

::: summary
- The area between $y = f(x)$ (top) and $y = g(x)$ (bottom) from $a$ to $b$ is $\displaystyle\int_a^b \bigl(f(x) - g(x)\bigr)\,dx$, wherever the curves are relative to the axis.
- Find the intersections first; they are usually the limits. Test a point to see which curve is on top.
- If the curves cross between the limits, split the integral there and add the separate areas.
- For regions with several boundaries, split with vertical lines and use triangles or rectangles where possible.
- Trapezium rule: $\displaystyle\int_a^b f(x)\,dx \approx \frac h2\bigl[y_0 + y_n + 2(y_1 + \cdots + y_{n-1})\bigr]$, with $h = \frac{b-a}{n}$ and $n + 1$ ordinates.
- For a convex curve ($f'' > 0$) the trapezium rule over-estimates; for a concave curve ($f'' < 0$) it under-estimates. More strips give a better estimate.
:::

## Exercises

::: exercise A parabola and a line {level=1 check="4/3"}
Find the area of the region enclosed by $y = x^2$ and $y = 2x$.
::: solution
They meet where $x^2 = 2x$, at $x = 0$ and $x = 2$; the line is on top. The area is $\displaystyle\int_0^2 \bigl(2x - x^2\bigr)\,dx = \left[x^2 - \frac{x^3}{3}\right]_0^2 = 4 - \frac83 = \frac43$.
:::
:::

::: exercise A first trapezium rule {level=1 check="2.75"}
Use the trapezium rule with $4$ strips to estimate $\displaystyle\int_0^2 x^2\,dx$. Compare with the exact value.
::: solution
$h = 0.5$; the ordinates at $x = 0, 0.5, 1, 1.5, 2$ are $0,\ 0.25,\ 1,\ 2.25,\ 4$. The estimate is $\dfrac{0.5}{2}\bigl[0 + 4 + 2(0.25 + 1 + 2.25)\bigr] = 0.25 \times 11 = 2.75$. The exact value is $\dfrac83 \approx 2.667$; the estimate is too large because $y = x^2$ is convex.
:::
:::

::: exercise Two parabolas {level=1 check="8/3"}
Find the area enclosed between $y = x^2 + 1$ and $y = 3 - x^2$.
::: solution
$x^2 + 1 = 3 - x^2$ gives $x^2 = 1$, so $x = \pm 1$. At $x = 0$, $3 - x^2 = 3$ is above $x^2 + 1 = 1$. The area is

$$
\int_{-1}^{1} \bigl(2 - 2x^2\bigr)\,dx = \left[2x - \frac{2x^3}{3}\right]_{-1}^{1} = \left(2 - \frac23\right) - \left(-2 + \frac23\right) = \frac83.
$$
:::
:::

::: exercise A parabola below the axis {level=2 check="32/3"}
Find the area of the region enclosed by the curve $y = x^2 - 3x$ and the line $y = x$.
::: solution
$x^2 - 3x = x$ gives $x^2 - 4x = 0$, so $x = 0$ or $x = 4$. At $x = 1$ the line gives $1$ and the curve $-2$, so the line is on top. The area is

$$
\int_0^4 \bigl(x - (x^2 - 3x)\bigr)\,dx = \int_0^4 \bigl(4x - x^2\bigr)\,dx = 32 - \frac{64}{3} = \frac{32}{3}.
$$

Part of the region lies below the $x$-axis, which makes no difference to "top minus bottom".
:::
:::

::: exercise Estimating π {level=2 check="0.7828"}
Use the trapezium rule with $4$ strips to estimate $\displaystyle\int_0^1 \frac{1}{1 + x^2}\,dx$, giving your answer to $4$ decimal places. (The exact value is $\dfrac\pi4$; multiplying your estimate by $4$ gives an estimate of $\pi$.)
::: solution
$h = 0.25$; the ordinates at $x = 0, 0.25, 0.5, 0.75, 1$ are $1,\ \tfrac{16}{17} = 0.941\,176,\ 0.8,\ 0.64,\ 0.5$. The estimate is

$$
0.125\bigl[1 + 0.5 + 2(0.941\,176 + 0.8 + 0.64)\bigr] = 0.125 \times 6.262\,353 = 0.7828.
$$

Then $4 \times 0.782\,794 \approx 3.131$, compared with $\pi \approx 3.142$.
:::
:::

::: exercise Under-estimate {level=2 check="4.646"}
Use the trapezium rule with $3$ strips to estimate $\displaystyle\int_1^4 \sqrt x\,dx$ to $3$ decimal places. Explain why the estimate is too small, and find the exact value.
::: solution
$h = 1$; the ordinates are $1,\ \sqrt2,\ \sqrt3,\ 2$. The estimate is $\dfrac12\bigl[1 + 2 + 2(\sqrt2 + \sqrt3)\bigr] = \dfrac12(3 + 6.292\,529) = 4.646$.

For $y = x^{1/2}$, $y'' = -\tfrac14x^{-3/2} < 0$, so the curve is concave and each chord lies below it: an under-estimate. The exact value is $\left[\tfrac23x^{3/2}\right]_1^4 = \tfrac{16}{3} - \tfrac23 = \tfrac{14}{3} \approx 4.667$.
:::
:::

::: exercise A compound region {level=2 check="5/6"}
Find the area of the region in the first quadrant bounded by the curve $y = x^2$, the line $y = 2 - x$ and the $x$-axis.
::: solution
$x^2 = 2 - x$ gives $x^2 + x - 2 = (x + 2)(x - 1) = 0$; in the first quadrant they meet at $(1, 1)$. The line meets the $x$-axis at $x = 2$. From $0$ to $1$ the top edge is the parabola; from $1$ to $2$ it is the line, giving a triangle of base $1$ and height $1$. The area is

$$
\int_0^1 x^2\,dx + \frac12 = \frac13 + \frac12 = \frac56.
$$
:::
:::

::: exercise Archimedes' parabola rule {level=3}
The line through the points of the parabola $y = x^2$ with $x = \alpha$ and $x = \beta$ (where $\alpha < \beta$) has equation $y = (\alpha + \beta)x - \alpha\beta$. Show that the area between the line and the parabola is $\dfrac{(\beta - \alpha)^3}{6}$.
::: hint
Top minus bottom is $(\alpha + \beta)x - \alpha\beta - x^2 = -(x - \alpha)(x - \beta)$. Substitute $x = \alpha + t$ to simplify the integral.
:::
::: solution
Between $\alpha$ and $\beta$ the line is above the parabola, and top minus bottom is $-(x - \alpha)(x - \beta) = (x - \alpha)(\beta - x)$. Write $d = \beta - \alpha$ and $t = x - \alpha$, so that $\beta - x = d - t$, and $t$ runs from $0$ to $d$ as $x$ runs from $\alpha$ to $\beta$. Shifting the region sideways by $\alpha$ does not change its area, so

$$
\text{area} = \int_0^d t(d - t)\,dt = \left[\frac{dt^2}{2} - \frac{t^3}{3}\right]_0^d = \frac{d^3}{2} - \frac{d^3}{3} = \frac{d^3}{6} = \frac{(\beta - \alpha)^3}{6}.
$$

Check: the region between $y = x^2$ and $y = 2x$ has $\alpha = 0$, $\beta = 2$ and area $\tfrac86 = \tfrac43$, as in the first exercise.
:::
:::

::: exercise Choose the line {level=3 check="6"}
For $k > 0$, the line $y = kx$ and the curve $y = x^2$ enclose a region of area $36$. Find $k$.
::: solution
They meet at $x = 0$ and $x = k$, with the line on top. The area is

$$
\int_0^k \bigl(kx - x^2\bigr)\,dx = \frac{k^3}{2} - \frac{k^3}{3} = \frac{k^3}{6}.
$$

So $\dfrac{k^3}{6} = 36$, $k^3 = 216$ and $k = 6$.
:::
:::

::: exercise How many strips? {level=3 check="13"}
Show that the trapezium rule with $n$ strips gives $\displaystyle\int_0^1 x^2\,dx \approx \frac13 + \frac{1}{6n^2}$, and find the least $n$ for which the error is less than $0.001$.
::: hint
The trapezium estimate is the average of the left-hand and right-hand rectangle sums. Use the formulas for $L_n$ and $R_n$ from [[integration/definite-integrals]].
:::
::: solution
Each trapezium has area $\tfrac h2(y_{k-1} + y_k)$, the average of the left- and right-hand rectangles on that strip, so $T_n = \tfrac12(L_n + R_n)$. With $R_n = \dfrac{(n + 1)(2n + 1)}{6n^2}$ and $L_n = \dfrac{(n - 1)(2n - 1)}{6n^2}$,

$$
T_n = \frac{(2n^2 + 3n + 1) + (2n^2 - 3n + 1)}{12n^2} = \frac{4n^2 + 2}{12n^2} = \frac13 + \frac{1}{6n^2}.
$$

The error is $\dfrac{1}{6n^2} < 0.001$ when $n^2 > \dfrac{1000}{6} \approx 166.7$. Since $12^2 = 144$ and $13^2 = 169$, the least $n$ is $13$. (Notice the error is proportional to $\dfrac{1}{n^2}$: doubling $n$ divides it by $4$.)
:::
:::

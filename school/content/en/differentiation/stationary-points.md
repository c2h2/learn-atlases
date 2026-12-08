Walk along a mountain path and the slope under your feet keeps changing: uphill, downhill, uphill again. At the top of every hill and the bottom of every valley there is a moment when the path is level — neither rising nor falling. On a graph, those level moments are the points where the gradient is zero. They are where a function reaches its highest and lowest values nearby, and finding them is one of the most useful things the derivative can do.

This lesson uses the sign of the derivative to tell where a function is increasing and where it is decreasing, defines **stationary points** as the points where the derivative is zero, and shows two ways to decide whether a stationary point is a maximum, a minimum or neither: looking at the sign of $f'$ on each side, and using the **second derivative**. Along the way we meet points of inflection, where a curve changes the way it bends.

## Increasing and decreasing functions

::: definition Increasing and decreasing {#def-increasing}
A function $f$ is **increasing** on an interval if, for all $x_1 < x_2$ in the interval, $f(x_1) < f(x_2)$: as $x$ goes up, $f(x)$ goes up. It is **decreasing** on the interval if $x_1 < x_2$ implies $f(x_1) > f(x_2)$.
:::

Some textbooks call these *strictly* increasing and decreasing, and allow $f(x_1) \le f(x_2)$ in the definition of "increasing". The distinction rarely matters in practice; what matters is the link with the derivative. If every tangent on an interval slopes upwards, the curve can only climb.

::: theorem The sign of the derivative {#thm-sign}
If $f'(x) > 0$ for every $x$ in an interval, then $f$ is increasing on that interval. If $f'(x) < 0$ for every $x$ in an interval, then $f$ is decreasing on it.
:::

::: proof
Take $x_1 < x_2$ in the interval and look at the chord from $(x_1, f(x_1))$ to $(x_2, f(x_2))$. Slide a line with the same gradient as the chord up or down until it last touches the curve between $x_1$ and $x_2$: it then touches the curve at some point $c$ between them, where it is a tangent. So there is a $c$ with $x_1 < c < x_2$ and

$$
\frac{f(x_2) - f(x_1)}{x_2 - x_1} = f'(c).
$$

This fact — a chord is parallel to the tangent at some point between its ends — is the **mean value theorem**; the sliding argument is the idea behind its proof, which is completed in university analysis. Now if $f' > 0$ throughout the interval, then $f'(c) > 0$, and since $x_2 - x_1 > 0$ we get $f(x_2) - f(x_1) > 0$, so $f(x_1) < f(x_2)$. The decreasing case is the same with the inequalities reversed.
:::

So to find where a function is increasing, solve the inequality $f'(x) > 0$; for decreasing, solve $f'(x) < 0$. When $f'$ is a quadratic, this is a quadratic inequality, solved with a sketch as in [[quadratics/quadratic-inequalities]].

::: example Where is the function increasing? {#ex-increasing}
Find the intervals on which $f(x) = x^3 - 6x^2 + 9x + 1$ is increasing and those on which it is decreasing.
::: solution
$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x - 1)(x - 3)$.

The graph of $f'$ is a U-shaped parabola crossing the $x$-axis at $1$ and $3$. So $f'(x) > 0$ when $x < 1$ or $x > 3$, and $f'(x) < 0$ when $1 < x < 3$.

Hence $f$ is increasing for $x < 1$ and for $x > 3$, and decreasing for $1 < x < 3$. (Including the end points, $f$ is increasing on $x \le 1$ and on $x \ge 3$, and decreasing on $1 \le x \le 3$.)
:::
:::

::: example Increasing everywhere {#ex-always}
Show that $f(x) = x^3 + 3x - 2$ is increasing for all real $x$, and deduce that the equation $x^3 + 3x - 2 = 0$ has exactly one real root.
::: solution
$f'(x) = 3x^2 + 3$. Since $x^2 \ge 0$ for all $x$, $f'(x) \ge 3 > 0$, so by [[#thm-sign]] $f$ is increasing on the whole real line.

An increasing function takes each value at most once, so $f(x) = 0$ has at most one root. There is at least one, because $f(0) = -2 < 0$ and $f(1) = 2 > 0$, and the graph is an unbroken curve. So there is exactly one real root, between $0$ and $1$.
:::
:::

## Stationary points

::: definition Stationary point {#def-stationary}
A point on the curve $y = f(x)$ where $f'(x) = 0$ is a **stationary point**: the tangent there is horizontal. A stationary point is a

- **local maximum** if $f(x)$ is larger there than at all nearby points;
- **local minimum** if $f(x)$ is smaller there than at all nearby points;
- **stationary point of inflection** if it is neither: the curve flattens out momentarily and carries on rising, or carries on falling.

Maxima and minima are together called **turning points**.
:::

"Local" means "compared with nearby points only". A local maximum need not be the largest value of the function overall — there may be a higher hill further along, and the curve may go off to infinity. Exam questions often just say "maximum point" and "minimum point" for local ones.

::: widget plot
f: x^3 + a*x
sliders: a=-3:-4:4:0.5
x: -3, 3
y: -8, 8
tangent: 1
caption: The curve $y = x^3 + ax$ has $\dfrac{dy}{dx} = 3x^2 + a$. Move $a$: for $a < 0$ there are two turning points at $x = \pm\sqrt{-a/3}$, for $a = 0$ they merge into a stationary point of inflection at the origin, and for $a > 0$ there are none. Drag the tangent to find the flat places.
:::

### The first derivative test

Near a local maximum, the curve rises to the top and then falls, so the gradient changes from positive to zero to negative. Near a minimum it goes from negative to zero to positive. At a stationary point of inflection the gradient has the same sign on both sides.

::: theorem First derivative test {#thm-first-test}
Suppose $f'(a) = 0$. Look at the sign of $f'(x)$ for $x$ just less than $a$ and just greater than $a$:

| left of $a$ | right of $a$ | type of stationary point |
|---|---|---|
| $f' > 0$ | $f' < 0$ | local maximum |
| $f' < 0$ | $f' > 0$ | local minimum |
| same sign | same sign | stationary point of inflection |
:::

::: proof
In the first case, by [[#thm-sign]], $f$ is increasing on a small interval to the left of $a$ and decreasing on a small interval to the right. So $f(x) < f(a)$ for $x$ just left of $a$ (the function is still climbing towards $f(a)$) and $f(x) < f(a)$ for $x$ just right of $a$ (it has started to fall). Hence $f(a)$ is larger than at all nearby points: a local maximum. The second case is the same with the inequalities reversed. In the third case $f$ is increasing on both sides (or decreasing on both sides), so there are nearby values both above and below $f(a)$, and the point is neither a maximum nor a minimum.
:::

## The second derivative

Differentiating $f'$ gives a new function, which tells us how the gradient itself is changing.

::: definition Second derivative {#def-second}
The **second derivative** of $f$ is the derivative of $f'$. It is written $f''(x)$ or $\dfrac{d^2y}{dx^2}$, read "d two $y$ by d $x$ squared".
:::

For $y = x^3 - 3x^2 - 9x + 5$, for example, $\dfrac{dy}{dx} = 3x^2 - 6x - 9$ and $\dfrac{d^2y}{dx^2} = 6x - 6$. If $y$ is a displacement and $x$ is time, $\dfrac{dy}{dx}$ is velocity and $\dfrac{d^2y}{dx^2}$ is acceleration, the rate of change of velocity.

At a local minimum the gradient goes from negative through zero to positive: it is increasing, so we expect $f'' > 0$. At a local maximum the gradient is decreasing, so we expect $f'' < 0$. This gives a quicker test than looking at signs on both sides.

::: theorem Second derivative test {#thm-second-test}
Suppose $f'(a) = 0$.

- If $f''(a) > 0$, the stationary point at $x = a$ is a local minimum.
- If $f''(a) < 0$, it is a local maximum.
- If $f''(a) = 0$, the test gives no information: the point may be a maximum, a minimum or a point of inflection, and another method is needed.
:::

::: proof
Suppose $f''(a) > 0$. Assuming, as for all functions in this course, that $f''$ is continuous, $f''(x) > 0$ on a small interval around $a$. By [[#thm-sign]] applied to the function $f'$, the gradient $f'$ is increasing on that interval. Since $f'(a) = 0$, this means $f'(x) < 0$ just to the left of $a$ and $f'(x) > 0$ just to the right. By [[#thm-first-test]] the point is a local minimum. The case $f''(a) < 0$ is the same with signs reversed.

For the third statement it is enough to give examples. The functions $x^4$, $-x^4$ and $x^3$ all have $f'(0) = 0$ and $f''(0) = 0$, but $x = 0$ is a minimum of $x^4$, a maximum of $-x^4$ and a stationary point of inflection of $x^3$.
:::

::: example Finding and classifying stationary points {#ex-classify}
Find the stationary points of $y = x^3 - 3x^2 - 9x + 5$ and determine their nature.
::: solution
$\dfrac{dy}{dx} = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x - 3)(x + 1)$. This is zero when $x = -1$ or $x = 3$.

At $x = -1$: $y = -1 - 3 + 9 + 5 = 10$. At $x = 3$: $y = 27 - 27 - 27 + 5 = -22$.

$\dfrac{d^2y}{dx^2} = 6x - 6$. At $x = -1$ it is $-12 < 0$, so $(-1, 10)$ is a local maximum. At $x = 3$ it is $12 > 0$, so $(3, -22)$ is a local minimum.
:::
:::

::: widget plot
f: x^3 - 3x^2 - 9x + 5; 3x^2 - 6x - 9; 6x - 6
x: -3, 5
y: -30, 25
labels: y; \dfrac{dy}{dx}; \dfrac{d^2y}{dx^2}
points: -1,10; 3,-22
tangent: 0
caption: The curve of [[#ex-classify]] with its first and second derivatives. At the maximum $x = -1$ the gradient graph crosses zero going down and the second derivative is negative; at the minimum $x = 3$ it crosses going up and the second derivative is positive.
:::

::: warning The second derivative test can fail
If $f''(a) = 0$, do **not** conclude that the stationary point is a point of inflection. The function $y = x^4$ has $\dfrac{d^2y}{dx^2} = 12x^2 = 0$ at $x = 0$, yet the origin is a minimum. Whenever the second derivative is zero, go back to the first derivative test and check the sign of $f'$ on each side.
:::

::: example When the second derivative is zero {#ex-zero-second}
Find and classify the stationary points of $y = x^4 - 4x^3$.
::: solution
$\dfrac{dy}{dx} = 4x^3 - 12x^2 = 4x^2(x - 3)$, which is zero at $x = 0$ and $x = 3$. The points are $(0, 0)$ and $(3, 81 - 108) = (3, -27)$.

$\dfrac{d^2y}{dx^2} = 12x^2 - 24x$. At $x = 3$ it is $108 - 72 = 36 > 0$, so $(3, -27)$ is a local minimum.

At $x = 0$ the second derivative is $0$, so the test fails. Use the first derivative test instead: $\dfrac{dy}{dx} = 4x^2(x - 3)$. For $x$ just below $0$, say $x = -0.1$, we have $4x^2 > 0$ and $x - 3 < 0$, so $\dfrac{dy}{dx} < 0$. For $x$ just above $0$, say $x = 0.1$, again $4x^2 > 0$ and $x - 3 < 0$, so $\dfrac{dy}{dx} < 0$. The gradient is negative on both sides: $(0, 0)$ is a stationary point of inflection.
:::
:::

::: quiz
At a stationary point, $f'(a) = 0$ and $f''(a) = 0$. What can you conclude?
- [ ] It is a point of inflection.
- [ ] It is a maximum.
- [x] Nothing yet: another test is needed.
- [ ] It is not a stationary point after all.
::: solution
When the second derivative is zero, the second derivative test gives no information. $x^3$, $x^4$ and $-x^4$ at the origin show that all three types are possible. Check the sign of $f'$ on each side of $a$.
:::
:::

## Concave, convex and points of inflection

The second derivative also describes the shape of a curve. Where $f'' > 0$ the gradient is increasing, so the curve bends upwards like a cup; where $f'' < 0$ it bends downwards like a cap.

::: definition Convex, concave and point of inflection {#def-concave}
A function is **convex** on an interval if $f''(x) \ge 0$ there (its graph bends upwards, and every chord lies above the curve) and **concave** if $f''(x) \le 0$ (it bends downwards, and every chord lies below). A **point of inflection** is a point where the curve changes from convex to concave or from concave to convex; there $f''$ changes sign.
:::

A point of inflection does not have to be stationary. The curve $y = x^3 - 3x^2 - 9x + 5$ of [[#ex-classify]] has $f''(x) = 6x - 6$, which is negative for $x < 1$ and positive for $x > 1$. So it changes from concave to convex at $x = 1$, the point $(1, -6)$, where the gradient is $3 - 6 - 9 = -12$, not zero. A stationary point of inflection is the special case where the tangent at the point of inflection is horizontal.

::: example Points of inflection {#ex-inflection}
Find the points of inflection of $y = x^4 - 4x^3$, and state where the curve is convex.
::: solution
From [[#ex-zero-second]], $\dfrac{d^2y}{dx^2} = 12x^2 - 24x = 12x(x - 2)$. This is a U-shaped parabola in $x$ with roots $0$ and $2$, so it is positive for $x < 0$, negative for $0 < x < 2$ and positive for $x > 2$.

It changes sign at both roots, so there are points of inflection at $x = 0$, the point $(0, 0)$ — the stationary point of inflection found before — and at $x = 2$, the point $(2, 16 - 32) = (2, -16)$, where $\dfrac{dy}{dx} = 32 - 48 = -16 \ne 0$, so it is not stationary.

The curve is convex for $x \le 0$ and for $x \ge 2$, and concave for $0 \le x \le 2$.
:::
:::

::: example A local maximum below a local minimum {#ex-reciprocal}
Find and classify the stationary points of $y = x + \dfrac{4}{x}$.
::: solution
$y = x + 4x^{-1}$, so $\dfrac{dy}{dx} = 1 - 4x^{-2} = 1 - \dfrac{4}{x^2}$. This is zero when $x^2 = 4$, so $x = 2$ or $x = -2$, giving the points $(2, 4)$ and $(-2, -4)$.

$\dfrac{d^2y}{dx^2} = 8x^{-3} = \dfrac{8}{x^3}$. At $x = 2$ it is $1 > 0$: a local minimum. At $x = -2$ it is $-1 < 0$: a local maximum.

Notice that the local maximum value $-4$ is *smaller* than the local minimum value $4$. This is possible because the curve is in two separate pieces, either side of $x = 0$, where the function is undefined. "Local" really does mean local.
:::
:::

::: quiz
For which of these curves is the point $(0, 0)$ a local maximum?
- [ ] $y = x^3$
- [ ] $y = x^2$
- [x] $y = -x^2 - x^4$
- [ ] $y = x^4 - x^2 + x$
::: solution
For $y = -x^2 - x^4$, $\dfrac{dy}{dx} = -2x - 4x^3$, which is $0$ at $x = 0$, and $\dfrac{d^2y}{dx^2} = -2 - 12x^2 = -2 < 0$ there: a maximum. $x^3$ has a stationary point of inflection at the origin, $x^2$ a minimum, and $x^4 - x^2 + x$ has gradient $1$ at $x = 0$, so the origin is not stationary at all.
:::
:::

::: application Reading the economy
News reports often talk about the rate of change of a rate. "Inflation is falling" means prices are still rising, but more slowly: the first derivative of prices is positive while the second is negative, so the graph of prices is concave. A point of inflection in the number of cases during an epidemic — where daily new cases stop increasing and start to decrease — is watched closely, because it is the first sign that the outbreak is slowing down, even though the total is still rising.
:::

::: history
In the 1630s Pierre de Fermat found maxima and minima by a method he called *adequality*: he compared the value of an expression at $x$ with its value at a nearby point $x + e$, treated them as almost equal, divided by $e$ and then let $e$ vanish. For a polynomial this is exactly setting the derivative equal to zero. Long before that, Johannes Kepler, in a book on the volumes of wine barrels (1615), noticed that near the best shape the volume changes very slowly as the proportions change — the observation behind every stationary point.
:::

## Where this leads

Stationary points are the key to [[differentiation/optimisation]], where the function to be made largest or smallest comes from a real problem. Together with intercepts and asymptotes from [[functions-and-graphs/graph-shapes]], they let you sketch curves accurately. In [[mechanics/variable-acceleration]] the second derivative of displacement is acceleration, and later chapters of this course find stationary points of functions involving $e^x$, $\ln x$ and $\sin x$.

::: summary
- $f$ is increasing where $f'(x) > 0$ and decreasing where $f'(x) < 0$.
- Stationary points are where $f'(x) = 0$: local maxima, local minima and stationary points of inflection.
- First derivative test: the sign of $f'$ changes $+ \to -$ at a maximum, $- \to +$ at a minimum, and not at all at a stationary point of inflection.
- The second derivative $f''(x) = \dfrac{d^2y}{dx^2}$ is the derivative of $f'$. At a stationary point, $f'' > 0$ means minimum and $f'' < 0$ means maximum.
- If $f''(a) = 0$ the second derivative test fails; use the first derivative test.
- $f'' \ge 0$: convex; $f'' \le 0$: concave; a point of inflection is where $f''$ changes sign, and it need not be stationary.
:::

## Exercises

::: exercise The vertex of a parabola {level=1 check="2"}
Find the coordinates of the stationary point of $y = x^2 - 6x + 11$ and show that it is a minimum. Give its $y$-coordinate as your answer.
::: solution
$\dfrac{dy}{dx} = 2x - 6 = 0$ at $x = 3$, where $y = 9 - 18 + 11 = 2$. $\dfrac{d^2y}{dx^2} = 2 > 0$, so $(3, 2)$ is a minimum.
:::
:::

::: exercise A cubic's minimum {level=1 check="-16"}
For $f(x) = 2x^3 - 3x^2 - 12x + 4$, find the stationary points and classify them. What is the value of $f$ at the local minimum?
::: solution
$f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1)$, zero at $x = 2$ and $x = -1$. $f''(x) = 12x - 6$: $f''(2) = 18 > 0$, so $x = 2$ is a minimum with $f(2) = 16 - 12 - 24 + 4 = -16$; $f''(-1) = -18 < 0$, so $x = -1$ is a maximum with $f(-1) = -2 - 3 + 12 + 4 = 11$.
:::
:::

::: exercise A local maximum {level=1 check="16"}
Find the local maximum value of $f(x) = 12x - x^3$.
::: solution
$f'(x) = 12 - 3x^2 = 0$ when $x^2 = 4$, so $x = \pm 2$. $f''(x) = -6x$: $f''(2) = -12 < 0$, so $x = 2$ is a maximum, with $f(2) = 24 - 8 = 16$. ($x = -2$ is a minimum, with $f(-2) = -16$.)
:::
:::

::: exercise Three stationary points {level=2 check="-1"}
Find and classify the three stationary points of $y = x^4 - 2x^2$, and state the minimum value of $y$.
::: solution
$\dfrac{dy}{dx} = 4x^3 - 4x = 4x(x - 1)(x + 1)$, zero at $x = -1, 0, 1$. $\dfrac{d^2y}{dx^2} = 12x^2 - 4$: at $x = \pm 1$ it is $8 > 0$, so $(1, -1)$ and $(-1, -1)$ are minima; at $x = 0$ it is $-4 < 0$, so $(0, 0)$ is a maximum. The minimum value of $y$ is $-1$.
:::
:::

::: exercise A root and a line {level=2 check="1"}
Find the stationary point of $y = 2\sqrt{x} - x$ for $x > 0$, show that it is a maximum, and state the maximum value.
::: solution
$y = 2x^{1/2} - x$, so $\dfrac{dy}{dx} = x^{-1/2} - 1$, which is zero when $\sqrt{x} = 1$, $x = 1$, where $y = 2 - 1 = 1$. $\dfrac{d^2y}{dx^2} = -\tfrac12x^{-3/2} = -\tfrac12 < 0$ at $x = 1$, so $(1, 1)$ is a maximum. The maximum value is $1$.
:::
:::

::: exercise An unknown coefficient {level=2 check="-3"}
The curve $y = x^3 + kx^2 + 3$ has a stationary point where $x = 2$. Find $k$, and the nature of the stationary point.
::: solution
$\dfrac{dy}{dx} = 3x^2 + 2kx$. At $x = 2$: $12 + 4k = 0$, so $k = -3$. Then $\dfrac{d^2y}{dx^2} = 6x - 6 = 6 > 0$ at $x = 2$, so it is a minimum (at $(2, -1)$).
:::
:::

::: exercise A stationary point of inflection {level=3 check="6"}
Show that $y = x^3 + 3x^2 + 3x + 7$ has exactly one stationary point, and that it is a stationary point of inflection. Give its $y$-coordinate.
::: hint
Factorise $\dfrac{dy}{dx}$ completely.
:::
::: solution
$\dfrac{dy}{dx} = 3x^2 + 6x + 3 = 3(x + 1)^2$, which is zero only at $x = -1$, where $y = -1 + 3 - 3 + 7 = 6$. Since $3(x + 1)^2 > 0$ for all $x \ne -1$, the gradient is positive on both sides of $x = -1$, so $(-1, 6)$ is a stationary point of inflection. (Here $\dfrac{d^2y}{dx^2} = 6(x + 1) = 0$ at $x = -1$, so the second derivative test alone could not decide; but $\dfrac{d^2y}{dx^2}$ does change sign there.) The curve is $y = (x + 1)^3 + 6$.
:::
:::

::: exercise When does a cubic turn? {level=3}
Prove that the cubic $y = ax^3 + bx^2 + cx + d$, with $a \ne 0$, has two distinct stationary points if and only if $b^2 > 3ac$.
::: hint
Stationary points are the roots of a quadratic. Use its discriminant.
:::
::: solution
$\dfrac{dy}{dx} = 3ax^2 + 2bx + c$, a quadratic in $x$ because $a \ne 0$. Its distinct real roots give the stationary points, and it has two distinct real roots if and only if its discriminant is positive:

$$
(2b)^2 - 4(3a)(c) > 0 \iff 4b^2 > 12ac \iff b^2 > 3ac.
$$

So the cubic has two distinct stationary points exactly when $b^2 > 3ac$. (When $b^2 = 3ac$ there is one, a stationary point of inflection, and when $b^2 < 3ac$ there are none.)
:::
:::

::: exercise Always increasing {level=3}
For which values of the constant $k$ is $f(x) = x^3 - kx$ increasing for all real $x$? Explain your answer, including the boundary case.
::: hint
Look at the smallest value of $f'(x) = 3x^2 - k$.
:::
::: solution
$f'(x) = 3x^2 - k$, whose smallest value is $-k$, at $x = 0$.

If $k < 0$, then $f'(x) \ge -k > 0$ for all $x$, so $f$ is increasing everywhere by [[#thm-sign]].

If $k = 0$, $f(x) = x^3$. Here $f'(0) = 0$, so [[#thm-sign]] does not apply directly, but $f$ is still increasing: if $x_1 < x_2$ then $x_1^3 < x_2^3$. A single stationary point of inflection does not stop a function increasing.

If $k > 0$, then $f'(x) < 0$ for $\lvert x\rvert < \sqrt{k/3}$, so $f$ decreases there.

So $f$ is increasing for all $x$ exactly when $k \le 0$.
:::
:::

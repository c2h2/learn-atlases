A car's speedometer tells you how fast the car is going at each moment. Could you work out from the speedometer alone how far the car has travelled? Differentiation turns a distance into a speed; here we want to go the other way, from the speed back to the distance. In the same way, a scientist may know how fast a population is growing, an engineer how fast water flows into a tank, an economist how the cost of making one more item changes — and each wants the quantity itself, not its rate of change.

Undoing differentiation is called **integration**. This lesson starts with the simplest form of the question: given a derivative, which functions have it? The answer is never a single function but a whole family, and a single known value picks out one member of the family. Along the way we read the rules of [[differentiation/power-rule]] and [[differentiation/exponentials-and-trig]] backwards to integrate powers of $x$, $e^x$, $\dfrac1x$, $\sin x$ and $\cos x$.

## Reversing differentiation

If $F(x) = x^3$, then $F'(x) = 3x^2$. Turned round: a function whose derivative is $3x^2$ is $x^3$. But it is not the only one. The functions $x^3 + 5$, $x^3 - 2$ and $x^3 + \pi$ also have derivative $3x^2$, because the derivative of a constant is zero.

::: definition Antiderivative {#def-antiderivative}
A function $F$ is an **antiderivative** of $f$ on an interval if $F'(x) = f(x)$ for every $x$ in the interval.
:::

So $x^3$, $x^3 + 5$ and $x^3 - 2$ are all antiderivatives of $3x^2$. Adding a constant never changes the derivative; the next rule says that adding a constant is the *only* freedom there is.

::: theorem Antiderivatives differ by a constant {#thm-constant}
If $F$ and $G$ are both antiderivatives of $f$ on an interval, then there is a constant $c$ with $G(x) = F(x) + c$ for every $x$ in the interval.
:::

::: proof
Let $H(x) = G(x) - F(x)$. Then $H'(x) = G'(x) - F'(x) = f(x) - f(x) = 0$ for every $x$ in the interval. A function whose gradient is zero at every point of an interval has a graph with a horizontal tangent everywhere: it can never rise or fall, so it is constant. (At university this step is proved carefully from the *mean value theorem*: if $H(p) \ne H(q)$, some chord of the graph would have a non-zero gradient, and somewhere between $p$ and $q$ the tangent would be parallel to that chord, contradicting $H' = 0$.) So $H(x) = c$ for some constant $c$, which means $G(x) = F(x) + c$.
:::

Because all the antiderivatives are known once one of them is, we give the whole family a single name.

::: definition Indefinite integral {#def-indefinite}
If $F$ is an antiderivative of $f$, the **indefinite integral** of $f$ is the family of all its antiderivatives, written

$$
\int f(x)\,dx = F(x) + c,
$$ {#eq-indefinite}

where $c$ is an arbitrary constant, the **constant of integration**. The function $f(x)$ is the **integrand**, and $dx$ shows that $x$ is the variable we integrate with respect to.
:::

For example, $\displaystyle\int 3x^2\,dx = x^3 + c$. The sign $\int$ and the $dx$ work together like a pair of brackets: whatever stands between them is being integrated. The reason for this curious notation, a stretched letter S, will become clear in [[integration/definite-integrals]], where integrals turn out to be sums.

::: intuition A family of parallel curves
Think of $f(x)$ as a recipe for the gradient at each $x$. An antiderivative is a curve that follows the recipe. If one curve follows it, so does any copy of that curve moved straight up or down, because moving a curve vertically does not change its steepness anywhere. The indefinite integral is the whole stack of these vertical copies, and the constant $c$ says which copy you are on. In the figure below every curve has the same gradient at the same $x$.
:::

::: widget plot
f: x^3/3 - x + c; x^2 - 1
sliders: c=0:-3:3:0.1
x: -3, 3
y: -4, 5
labels: y = \tfrac13x^3 - x + c; \dfrac{dy}{dx} = x^2 - 1
tangent: 1.5
caption: All the curves $y = \tfrac13x^3 - x + c$ have the same derivative $x^2 - 1$. Move the slider $c$: the curve slides up and down, but the tangent at a given $x$ keeps its gradient. Drag the tangent along the curve and compare its gradient with the height of the second graph.
:::

## Integrating powers of x

Differentiating $x^{n+1}$ gives $(n + 1)x^n$: the power goes down by one and the old power becomes a factor. To reverse this, the power must go *up* by one and we must *divide* by the new power.

::: theorem Integrating a power {#thm-power}
For every real number $n \ne -1$,

$$
\int x^n\,dx = \frac{x^{n+1}}{n + 1} + c.
$$ {#eq-power}
:::

::: proof
For $n \ne -1$ the number $n + 1$ is not zero, so $\dfrac{x^{n+1}}{n+1}$ makes sense, and by the power rule

$$
\frac{d}{dx}\left(\frac{x^{n+1}}{n + 1}\right) = \frac{(n + 1)x^{n}}{n + 1} = x^n.
$$

So $\dfrac{x^{n+1}}{n+1}$ is an antiderivative of $x^n$, and by [[#thm-constant]] every antiderivative is this plus a constant.
:::

The case $n = -1$ is excluded because the formula would divide by zero. It is not that $\dfrac1x$ has no antiderivative; it has one, but it is not a power of $x$. We meet it in the last section.

Because differentiation respects sums and constant multiples, so does integration.

::: theorem Sums and constant multiples {#thm-linear}
If $f$ and $g$ have antiderivatives and $k$ is a constant, then

$$
\int \bigl(f(x) + g(x)\bigr)\,dx = \int f(x)\,dx + \int g(x)\,dx, \qquad \int k f(x)\,dx = k\int f(x)\,dx.
$$
:::

::: proof
If $F' = f$ and $G' = g$, then $(F + G)' = F' + G' = f + g$ and $(kF)' = kF' = kf$ by the rules for differentiating sums and multiples. So $F + G$ is an antiderivative of $f + g$ and $kF$ an antiderivative of $kf$. The constants of integration can be collected into a single $c$.
:::

Together these let us integrate any polynomial term by term.

::: example A polynomial {#ex-poly}
Find $\displaystyle\int \bigl(6x^2 - 4x + 5\bigr)\,dx$.
::: solution
Integrate each term with [[#eq-power]]. Remember that $5 = 5x^0$, which integrates to $5x$.

$$
\int \bigl(6x^2 - 4x + 5\bigr)\,dx = 6\cdot\frac{x^3}{3} - 4\cdot\frac{x^2}{2} + 5x + c = 2x^3 - 2x^2 + 5x + c.
$$

Check by differentiating: $\dfrac{d}{dx}\bigl(2x^3 - 2x^2 + 5x + c\bigr) = 6x^2 - 4x + 5$. One constant $c$ is enough for the whole answer.
:::
:::

The rule works for every power except $-1$, including negative and fractional powers. Before using it, every term must be written as a single power of $x$: roots become fractional powers and reciprocals become negative powers, as in [[exponentials-and-logarithms/rational-indices]].

::: example Rewrite first, then integrate {#ex-rewrite}
Find $\displaystyle\int \frac{x^2 + 3}{\sqrt x}\,dx$ for $x > 0$.
::: solution
Split the fraction and write each term as a power:

$$
\frac{x^2 + 3}{\sqrt x} = \frac{x^2}{x^{1/2}} + \frac{3}{x^{1/2}} = x^{3/2} + 3x^{-1/2}.
$$

Now raise each power by one and divide by the new power:

$$
\int \bigl(x^{3/2} + 3x^{-1/2}\bigr)\,dx = \frac{x^{5/2}}{5/2} + 3\cdot\frac{x^{1/2}}{1/2} + c = \frac25x^{5/2} + 6\sqrt x + c.
$$

Dividing by a fraction is multiplying by its reciprocal: dividing by $\tfrac52$ gives the factor $\tfrac25$, and dividing by $\tfrac12$ gives the factor $2$.
:::
:::

::: warning There is no product rule for integrals
The integral of a product is not the product of the integrals. For instance $\displaystyle\int (2x - 1)^2\,dx$ is *not* $(x^2 - x)^2$, found by integrating inside the bracket and then squaring, and it is not $\dfrac{(2x - 1)^3}{3}$ either: differentiating that gives $(2x - 1)^2 \times 2$, twice too much. Expand products and simplify quotients into separate powers before integrating. Later chapters give methods for products that cannot be expanded: [[integration/integration-by-substitution]] and [[integration/integration-by-parts]].
:::

::: example Expanding a bracket {#ex-bracket}
Find $\displaystyle\int (2x - 1)^2\,dx$.
::: solution
Expand: $(2x - 1)^2 = 4x^2 - 4x + 1$. Then

$$
\int \bigl(4x^2 - 4x + 1\bigr)\,dx = \frac43x^3 - 2x^2 + x + c.
$$

Check: the derivative of $\tfrac43x^3 - 2x^2 + x$ is $4x^2 - 4x + 1 = (2x - 1)^2$. (In [[integration/integration-by-substitution]] you will see that $\tfrac16(2x - 1)^3$ is also an antiderivative. It equals $\tfrac43x^3 - 2x^2 + x - \tfrac16$, so it differs from our answer only by a constant, exactly as [[#thm-constant]] predicts.)
:::
:::

::: quiz
Which of these is $\displaystyle\int \frac{4}{x^3}\,dx$?
- [ ] $\dfrac{4}{4x^4} + c$
- [ ] $-\dfrac{12}{x^4} + c$
- [x] $-\dfrac{2}{x^2} + c$
- [ ] $4\ln\lvert x^3\rvert + c$
::: solution
Write $\dfrac{4}{x^3} = 4x^{-3}$. Raising the power by one gives $x^{-2}$, and dividing by $-2$ gives $4 \cdot \dfrac{x^{-2}}{-2} = -2x^{-2} = -\dfrac{2}{x^2}$. Check: $\dfrac{d}{dx}\bigl(-2x^{-2}\bigr) = 4x^{-3}$. The option $-\dfrac{12}{x^4}$ is the *derivative* of $\dfrac{4}{x^3}$, not its integral.
:::
:::

## Finding the constant

An indefinite integral is a family of functions. If we also know one point that the function passes through — a **boundary condition** or **initial condition** — we can find $c$ and pick out the one function we want.

::: example A curve through a given point {#ex-curve}
The gradient of a curve is given by $\dfrac{dy}{dx} = 3x^2 - 4x + 1$, and the curve passes through the point $(2, 5)$. Find the equation of the curve.
::: solution
Integrate:

$$
y = \int \bigl(3x^2 - 4x + 1\bigr)\,dx = x^3 - 2x^2 + x + c.
$$

The point $(2, 5)$ lies on the curve, so $y = 5$ when $x = 2$:

$$
5 = 8 - 8 + 2 + c, \qquad\text{so}\qquad c = 3.
$$

The curve is $y = x^3 - 2x^2 + x + 3$. Check: at $x = 2$ this gives $8 - 8 + 2 + 3 = 5$, as required.
:::
:::

::: application From velocity to position
In mechanics, velocity is the rate of change of displacement, $v = \dfrac{ds}{dt}$, and acceleration is the rate of change of velocity, $a = \dfrac{dv}{dt}$. Integration runs the chain the other way: integrate acceleration to get velocity, then velocity to get displacement. Each integration brings a constant, fixed by the starting velocity or the starting position. This is how a phone's motion sensors estimate how far it has moved, and it is the basis of [[mechanics/variable-acceleration]].
:::

::: example A particle on a line {#ex-velocity}
A particle moves along a straight line. Its velocity at time $t$ seconds is $v = 3t^2 - 12t + 9$ m/s, and at $t = 0$ it is $2$ m from a fixed point $O$. Find its displacement $s$ from $O$ in terms of $t$, and its displacement at the two times when it is momentarily at rest.
::: solution
Since $v = \dfrac{ds}{dt}$,

$$
s = \int \bigl(3t^2 - 12t + 9\bigr)\,dt = t^3 - 6t^2 + 9t + c.
$$

At $t = 0$, $s = 2$, so $c = 2$ and $s = t^3 - 6t^2 + 9t + 2$.

The particle is at rest when $v = 0$: $3t^2 - 12t + 9 = 3(t - 1)(t - 3) = 0$, so $t = 1$ or $t = 3$. Then

$$
s(1) = 1 - 6 + 9 + 2 = 6 \text{ m}, \qquad s(3) = 27 - 54 + 27 + 2 = 2 \text{ m}.
$$

The particle moves out from $2$ m to $6$ m, stops, comes back to $2$ m and stops again before moving off.
:::
:::

The same idea works twice over when a second derivative is known: integrate once to find $f'$, using one condition to fix the first constant, then integrate again, using a second condition.

::: example Two constants {#ex-second}
A function satisfies $f''(x) = 6x + 2$, with $f'(1) = 0$ and $f(0) = 4$. Find $f(x)$.
::: solution
Integrate once: $f'(x) = 3x^2 + 2x + a$. From $f'(1) = 0$: $3 + 2 + a = 0$, so $a = -5$ and $f'(x) = 3x^2 + 2x - 5$.

Integrate again: $f(x) = x^3 + x^2 - 5x + b$. From $f(0) = 4$: $b = 4$. So

$$
f(x) = x^3 + x^2 - 5x + 4.
$$

Two different letters are used for the two constants, because they are found separately and are usually different numbers. As a bonus, the condition $f'(1) = 0$ says the graph has a stationary point at $x = 1$; since $f''(1) = 8 > 0$ it is a minimum, at $(1, 1)$.
:::
:::

Rates of change appear far beyond geometry and mechanics. Whenever a problem says how fast one quantity changes with another, integration recovers the quantity itself, and the given starting value fixes the constant.

::: example Filling a tank {#ex-tank}
Water is poured into an empty tank. After $t$ minutes the volume $V$ litres of water in the tank is increasing at a rate of $\dfrac{dV}{dt} = 12\sqrt t$ litres per minute. Find the volume after $9$ minutes, and the time at which the tank holds $500$ litres.
::: solution
Integrate the rate with respect to $t$:

$$
V = \int 12t^{1/2}\,dt = 12\cdot\frac{t^{3/2}}{3/2} + c = 8t^{3/2} + c.
$$

The tank starts empty, so $V = 0$ when $t = 0$, which gives $c = 0$ and $V = 8t^{3/2}$.

After $9$ minutes, $V = 8 \times 9^{3/2} = 8 \times 27 = 216$ litres.

For $500$ litres: $8t^{3/2} = 500$, so $t^{3/2} = 62.5$ and $t = 62.5^{2/3} \approx 15.7$ minutes. Notice that the flow speeds up as time goes on: the first $216$ litres take $9$ minutes, but the next $284$ litres take less than $7$ minutes.
:::
:::

::: remark The variable after d
The $dx$ or $dt$ at the end of an integral is not decoration: it names the variable. $\displaystyle\int 12\sqrt t\,dt$ treats $t$ as the variable, while $\displaystyle\int 12\sqrt t\,dx$ would treat $12\sqrt t$ as a constant and give $12\sqrt t\,x + c$. In a problem with several letters, always ask which one is changing. Letters that stand for fixed numbers, such as $a$, $k$ or $\pi$, are integrated like any other constant: $\displaystyle\int k x\,dx = \tfrac12kx^2 + c$.
:::

::: quiz
A curve has $\dfrac{dy}{dx} = 2x$ and passes through $(3, 4)$. What is $y$ when $x = 0$?
- [ ] $4$
- [ ] $9$
- [x] $-5$
- [ ] $0$
::: solution
$y = x^2 + c$. At $(3, 4)$: $4 = 9 + c$, so $c = -5$. At $x = 0$, $y = -5$. Without the constant you would answer $0$, which is the value for the wrong member of the family.
:::
:::

## Exponentials, reciprocals and trigonometric functions

Every derivative you know gives an integral by reading it backwards. From [[differentiation/exponentials-and-trig]]: $\dfrac{d}{dx}e^x = e^x$, $\dfrac{d}{dx}\sin x = \cos x$, $\dfrac{d}{dx}\cos x = -\sin x$ and, for $x > 0$, $\dfrac{d}{dx}\ln x = \dfrac1x$.

::: theorem Four standard integrals {#thm-standard}
With $x$ in radians,

$$
\int e^x\,dx = e^x + c, \qquad \int \frac1x\,dx = \ln\lvert x\rvert + c \ \ (x \ne 0),
$$

$$
\int \cos x\,dx = \sin x + c, \qquad \int \sin x\,dx = -\cos x + c.
$$
:::

::: proof
Each answer differentiates to the integrand. For $e^x$, $\sin x$ and $-\cos x$ this is the list above: $\dfrac{d}{dx}(-\cos x) = -(-\sin x) = \sin x$.

For $\dfrac1x$ there are two cases. If $x > 0$, then $\lvert x\rvert = x$ and $\dfrac{d}{dx}\ln x = \dfrac1x$. If $x < 0$, then $\lvert x\rvert = -x > 0$, and by the chain rule

$$
\frac{d}{dx}\ln(-x) = \frac{1}{-x}\times(-1) = \frac1x.
$$

So $\ln\lvert x\rvert$ is an antiderivative of $\dfrac1x$ on each side of $0$.
:::

The modulus sign matters: $\ln x$ is only defined for $x > 0$, but $\dfrac1x$ also makes sense for negative $x$, and there its antiderivative is $\ln(-x)$. Writing $\ln\lvert x\rvert$ covers both cases at once. This is the missing case $n = -1$ of [[#thm-power]].

::: widget plot
f: 1/x; ln(abs(x))
x: -4, 4
y: -3, 3
labels: y = \dfrac1x; y = \ln\lvert x\rvert
tangent: -1
caption: The two branches of $y = \ln\lvert x\rvert$ are mirror images in the $y$-axis. Drag the tangent along the curve: its gradient always equals the height of $y = \dfrac1x$ at the same $x$, negative on the left branch and positive on the right. (The tangent is drawn on the first graph listed, $\dfrac1x$; compare its value with the gradient of the second.)
:::

::: example Mixing the standard integrals {#ex-standard}
Find $\displaystyle\int \left(4e^x - \frac3x + 2\cos x\right)dx$.
::: solution
Using [[#thm-standard]] and [[#thm-linear]],

$$
\int \left(4e^x - \frac3x + 2\cos x\right)dx = 4e^x - 3\ln\lvert x\rvert + 2\sin x + c.
$$

Check: the derivative is $4e^x - \dfrac3x + 2\cos x$.
:::
:::

::: warning Signs with sine and cosine
Differentiating $\cos x$ gives $-\sin x$, so integrating $\sin x$ gives $-\cos x$. It is easy to put the minus sign in the wrong place. The safe habit is to check every trigonometric integral by differentiating: $\dfrac{d}{dx}(-\cos x) = \sin x$ confirms the answer, while $\dfrac{d}{dx}(\cos x) = -\sin x$ shows that $\cos x$ would be wrong. Also, these rules need $x$ in **radians**; in degrees extra factors of $\dfrac{\pi}{180}$ appear.
:::

::: example A trigonometric curve {#ex-trig-curve}
A curve has $\dfrac{dy}{dx} = \sin x + 2x$ and passes through the origin. Find $y$ when $x = \pi$.
::: solution
$y = -\cos x + x^2 + c$. At the origin: $0 = -\cos 0 + 0 + c = -1 + c$, so $c = 1$ and $y = x^2 - \cos x + 1$.

At $x = \pi$: $y = \pi^2 - \cos\pi + 1 = \pi^2 + 1 + 1 = \pi^2 + 2 \approx 11.87$.
:::
:::

::: remark Checking is always possible
Differentiation is a mechanical process: every function built from the standard ones can be differentiated by rules. Integration is not: some innocent-looking functions, such as $e^{-x^2}$ and $\dfrac{\sin x}{x}$, have antiderivatives that cannot be written with the functions of school mathematics at all. That is why integration needs a toolkit of methods, which the rest of this course builds. But checking an integral is always easy: differentiate your answer and see whether you get the integrand back.
:::

::: history
The idea that finding areas and finding tangents are inverse processes was understood by Isaac Barrow, Isaac Newton and Gottfried Wilhelm Leibniz in the second half of the seventeenth century. Leibniz first wrote the integral sign $\int$ in a manuscript of 1675: it is a long letter S, for the Latin *summa*, a sum, because he thought of an integral as a sum of infinitely many thin strips. The word *integral* was first used in print by Jacob Bernoulli in 1690, and Leibniz's $\int\ldots dx$ notation, published in 1686, is the one used all over the world today.
:::

## Where this leads

Indefinite integrals are families of functions. In [[integration/definite-integrals]] the constant disappears: subtracting the values of an antiderivative at two points gives a single number, which turns out to be an area. Products and composite functions that cannot be expanded need [[integration/integration-by-substitution]] and [[integration/integration-by-parts]], and [[integration/standard-integrals]] extends the table of this lesson to $e^{kx}$, $\tan x$ and rational functions. Finding a function from a formula for its derivative is the simplest kind of differential equation, the subject of [[integration/differential-equations]].

::: summary
- An antiderivative of $f$ is a function $F$ with $F' = f$; any two antiderivatives on an interval differ by a constant.
- The indefinite integral $\displaystyle\int f(x)\,dx = F(x) + c$ is the whole family; $c$ is the constant of integration.
- $\displaystyle\int x^n\,dx = \frac{x^{n+1}}{n+1} + c$ for $n \ne -1$: raise the power by one, divide by the new power.
- Integrate sums term by term; constants come out in front. Expand products and split quotients first.
- $\displaystyle\int e^x\,dx = e^x + c$, $\displaystyle\int\frac1x\,dx = \ln\lvert x\rvert + c$, $\displaystyle\int\cos x\,dx = \sin x + c$, $\displaystyle\int\sin x\,dx = -\cos x + c$.
- A known point (boundary condition) fixes the constant; check every answer by differentiating.
:::

## Exercises

::: exercise A polynomial {level=1}
Find $\displaystyle\int \bigl(8x^3 - 6x^2 + 7\bigr)\,dx$.
::: solution
$\displaystyle\int \bigl(8x^3 - 6x^2 + 7\bigr)\,dx = 8\cdot\frac{x^4}{4} - 6\cdot\frac{x^3}{3} + 7x + c = 2x^4 - 2x^3 + 7x + c$.
:::
:::

::: exercise Negative and fractional powers {level=1}
Find $\displaystyle\int \left(\frac{3}{x^2} + 4\sqrt x\right)dx$ for $x > 0$.
::: solution
Write the integrand as $3x^{-2} + 4x^{1/2}$. Then

$$
\int \bigl(3x^{-2} + 4x^{1/2}\bigr)\,dx = 3\cdot\frac{x^{-1}}{-1} + 4\cdot\frac{x^{3/2}}{3/2} + c = -\frac3x + \frac83x^{3/2} + c.
$$
:::
:::

::: exercise Through a point {level=1 check="16"}
A curve has gradient $\dfrac{dy}{dx} = 4x - 3$ and passes through $(1, 6)$. Find the value of $y$ when $x = 3$.
::: solution
$y = 2x^2 - 3x + c$. At $(1, 6)$: $6 = 2 - 3 + c$, so $c = 7$ and $y = 2x^2 - 3x + 7$. At $x = 3$: $y = 18 - 9 + 7 = 16$.
:::
:::

::: exercise Simplify first {level=2}
Find $\displaystyle\int \frac{(x + 2)(x - 3)}{x^2}\,dx$ for $x \ne 0$.
::: hint
Expand the top, then divide each term by $x^2$. One of the terms will be a multiple of $\dfrac1x$.
:::
::: solution
$\dfrac{(x + 2)(x - 3)}{x^2} = \dfrac{x^2 - x - 6}{x^2} = 1 - \dfrac1x - 6x^{-2}$. So

$$
\int \left(1 - \frac1x - 6x^{-2}\right)dx = x - \ln\lvert x\rvert + \frac6x + c,
$$

because $\displaystyle\int -6x^{-2}\,dx = -6\cdot\frac{x^{-1}}{-1} = 6x^{-1}$.
:::
:::

::: exercise Exponential and trigonometric {level=2 check="2*e^pi + 1"}
A function satisfies $f'(x) = 2e^x - \sin x$ and $f(0) = 5$. Find the exact value of $f(\pi)$.
::: solution
$f(x) = 2e^x + \cos x + c$. From $f(0) = 5$: $2 + 1 + c = 5$, so $c = 2$. Then

$$
f(\pi) = 2e^\pi + \cos\pi + 2 = 2e^\pi - 1 + 2 = 2e^\pi + 1 \approx 47.28.
$$
:::
:::

::: exercise From acceleration to position {level=2 check="6"}
A particle moving on a straight line has acceleration $a = 6t - 4$ m/s² at time $t$ seconds. At $t = 0$ its velocity is $3$ m/s and its displacement from $O$ is $0$. Find its displacement, in metres, at $t = 2$.
::: solution
$v = \displaystyle\int (6t - 4)\,dt = 3t^2 - 4t + c_1$, and $v(0) = 3$ gives $c_1 = 3$. Then $s = \displaystyle\int \bigl(3t^2 - 4t + 3\bigr)\,dt = t^3 - 2t^2 + 3t + c_2$, and $s(0) = 0$ gives $c_2 = 0$. At $t = 2$: $s = 8 - 8 + 6 = 6$ m.
:::
:::

::: exercise Find the mistake {level=2}
A student writes $\displaystyle\int x(x + 1)\,dx = \frac{x^2}{2}\left(\frac{x^2}{2} + x\right) + c$. Show by differentiating that this is wrong, and find the correct integral.
::: solution
The student's answer is $\dfrac{x^4}{4} + \dfrac{x^3}{2} + c$, whose derivative is $x^3 + \dfrac32x^2$, not $x(x + 1) = x^2 + x$. Integrating each factor separately and multiplying is not allowed. Expand first: $\displaystyle\int \bigl(x^2 + x\bigr)\,dx = \frac{x^3}{3} + \frac{x^2}{2} + c$, which differentiates to $x^2 + x$.
:::
:::

::: exercise A stationary point fixes both constants {level=3 check="12"}
A function satisfies $f''(x) = 12x^2 - 2$, and its graph has a stationary point at $(1, 2)$. Find $f(x)$, and hence $f(2)$.
::: hint
"Stationary point at $(1, 2)$" gives two conditions: $f'(1) = 0$ and $f(1) = 2$.
:::
::: solution
$f'(x) = 4x^3 - 2x + a$. Since $f'(1) = 0$: $4 - 2 + a = 0$, so $a = -2$.

$f(x) = x^4 - x^2 - 2x + b$. Since $f(1) = 2$: $1 - 1 - 2 + b = 2$, so $b = 4$.

So $f(x) = x^4 - x^2 - 2x + 4$, and $f(2) = 16 - 4 - 4 + 4 = 12$.
:::
:::

::: exercise Two pieces, two constants {level=3 check="3"}
A function $f$ is defined for all $x \ne 0$ and satisfies $f'(x) = \dfrac{1}{x^2}$, with $f(1) = 0$ and $f(-1) = 3$. Find $f(2) + f(-2)$. Explain why this does not contradict [[#thm-constant]].
::: hint
The domain is not one interval but two: $x < 0$ and $x > 0$. The constant can be different on each.
:::
::: solution
On each of the intervals $x > 0$ and $x < 0$, the antiderivatives of $x^{-2}$ are $-\dfrac1x$ plus a constant, but the constants need not be the same on the two intervals. So $f(x) = -\dfrac1x + c_1$ for $x > 0$ and $f(x) = -\dfrac1x + c_2$ for $x < 0$.

From $f(1) = 0$: $-1 + c_1 = 0$, so $c_1 = 1$ and $f(2) = -\tfrac12 + 1 = \tfrac12$.

From $f(-1) = 3$: $1 + c_2 = 3$, so $c_2 = 2$ and $f(-2) = \tfrac12 + 2 = \tfrac52$.

So $f(2) + f(-2) = 3$. [[#thm-constant]] speaks of antiderivatives on *one interval*; its proof uses the fact that a function with zero gradient cannot change value along an unbroken interval. Across the gap at $x = 0$ nothing connects the two pieces, so they can be shifted independently.
:::
:::

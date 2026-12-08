A car drives at a steady $20$ m/s for $30$ seconds. How far does it go? $20 \times 30 = 600$ metres — and on a graph of speed against time, $600$ is the area of the rectangle under the horizontal line $v = 20$. If the speed changes, the graph is a curve, but the distance travelled is still the area under it. So "how far?" becomes "what is the area under a curve?", one of the oldest questions in mathematics.

This lesson answers it. We approximate the area by thin rectangles, define the **definite integral** as the limit of these approximations, and then prove the most important result of the whole course, the **fundamental theorem of calculus**: the area can be found from any antiderivative, the reverse derivative of [[integration/antiderivatives]]. Two ideas that look unrelated — undoing differentiation and adding up thin strips — turn out to be the same.

## Areas from rectangles

Take the region under $y = x^2$ between $x = 0$ and $x = 1$. Its top edge is curved, so no formula from geometry gives its area. But we can trap it between simpler shapes. Cut $[0, 1]$ into $4$ strips of width $\tfrac14$ and on each strip draw a rectangle whose height is the value of $x^2$ at the right-hand end of the strip. Because $x^2$ increases, these rectangles stick out above the curve, so their total area is too big:

$$
R_4 = \frac14\left[\left(\frac14\right)^2 + \left(\frac24\right)^2 + \left(\frac34\right)^2 + \left(\frac44\right)^2\right] = \frac{1 + 4 + 9 + 16}{64} = \frac{30}{64} = 0.46875.
$$

Using left-hand ends instead gives rectangles that sit under the curve and a total that is too small:

$$
L_4 = \frac14\left[0^2 + \left(\frac14\right)^2 + \left(\frac24\right)^2 + \left(\frac34\right)^2\right] = \frac{0 + 1 + 4 + 9}{64} = \frac{14}{64} = 0.21875.
$$

So the area lies between $0.21875$ and $0.46875$. That is a wide range, but thinner strips narrow it down.

::: widget riemann
f: x^2
a: 0
b: 1
n: 4
method: right
caption: Rectangles using right-hand ends over-estimate the area under $y = x^2$. Increase $n$ and watch the total approach the exact area $\tfrac13$. Switch to left-hand ends or midpoints and compare how fast each approaches it.
:::

::: example The limit of the rectangle sums {#ex-limit-sum}
Using the formula $\displaystyle\sum_{k=1}^{n}k^2 = \frac{n(n+1)(2n+1)}{6}$, show that the right-hand rectangle sum $R_n$ for $y = x^2$ on $[0, 1]$ tends to $\tfrac13$ as $n \to \infty$.
::: solution
With $n$ strips each has width $\dfrac1n$, and the right-hand end of strip $k$ is $x = \dfrac kn$, where the height is $\dfrac{k^2}{n^2}$. So

$$
R_n = \sum_{k=1}^{n}\frac1n\cdot\frac{k^2}{n^2} = \frac{1}{n^3}\sum_{k=1}^{n}k^2 = \frac{n(n+1)(2n+1)}{6n^3} = \frac{(n+1)(2n+1)}{6n^2}.
$$

Divide top and bottom by $n^2$:

$$
R_n = \frac{\left(1 + \frac1n\right)\left(2 + \frac1n\right)}{6} \to \frac{1 \times 2}{6} = \frac13 \quad\text{as } n \to \infty.
$$

For $n = 4$ this formula gives $\dfrac{5 \times 9}{96} = \dfrac{45}{96} = 0.46875$, matching the sum above. The left-hand sums tend to $\tfrac13$ as well (see the exercises), so the area, trapped between them, is exactly $\tfrac13$.
:::
:::

This calculation needed a clever formula for $\sum k^2$, from [[sequences-and-proof/sigma-notation]]. For $y = x^5$ or $y = \sin x$ the sums are much harder. The fundamental theorem will make such calculations unnecessary.

## The definite integral

::: definition Definite integral {#def-definite}
Let $f$ be continuous on $[a, b]$. Divide $[a, b]$ into $n$ strips of width $\delta x = \dfrac{b - a}{n}$ and choose a point $x_k$ in the $k$th strip. The **definite integral** of $f$ from $a$ to $b$ is the limit of the sums of the rectangle areas $f(x_k)\,\delta x$:

$$
\int_a^b f(x)\,dx = \lim_{n\to\infty}\sum_{k=1}^{n} f(x_k)\,\delta x.
$$ {#eq-definite}

The numbers $a$ and $b$ are the **lower** and **upper limits** of integration.
:::

For a continuous function the limit exists and does not depend on which point $x_k$ of each strip is used; that is proved at university. When $f(x) \ge 0$, the definite integral is the area between the curve $y = f(x)$, the $x$-axis and the lines $x = a$ and $x = b$.

The notation records the definition. The sign $\int$ is a long S for "sum", $f(x)\,dx$ is the area of a thin rectangle of height $f(x)$ and width $dx$, and the limits say where the sum starts and stops. A definite integral is a **number**, not a family of functions.

## The fundamental theorem of calculus

Now the key idea. Instead of one area, consider the area from $a$ up to a *variable* right-hand edge $x$:

$$
A(x) = \int_a^x f(t)\,dt.
$$

(The letter $t$ inside is a dummy variable; $x$ is now the moving edge.) How fast does $A(x)$ grow as the edge moves to the right?

::: theorem The fundamental theorem of calculus {#thm-ftc}
Let $f$ be continuous on $[a, b]$.

1. The area function $A(x) = \displaystyle\int_a^x f(t)\,dt$ is an antiderivative of $f$: $A'(x) = f(x)$.
2. If $F$ is any antiderivative of $f$, then

$$
\int_a^b f(x)\,dx = F(b) - F(a).
$$ {#eq-ftc}
:::

::: proof
**Part 1.** Move the right-hand edge from $x$ to $x + h$, with $h > 0$ small. The area increases by $A(x + h) - A(x)$, the area of a thin strip of width $h$ under the curve. Let $m_h$ and $M_h$ be the smallest and largest values of $f$ on $[x, x + h]$. The strip contains a rectangle of width $h$ and height $m_h$ and fits inside a rectangle of width $h$ and height $M_h$, so

$$
m_h\,h \le A(x + h) - A(x) \le M_h\,h, \qquad\text{so}\qquad m_h \le \frac{A(x + h) - A(x)}{h} \le M_h.
$$

As $h \to 0$, the interval $[x, x + h]$ shrinks to the single point $x$; because $f$ is continuous, both $m_h$ and $M_h$ tend to $f(x)$. The quotient in the middle is squeezed between them, so it tends to $f(x)$ too. (The same argument works for $h < 0$.) Hence $A'(x) = f(x)$.

**Part 2.** By Part 1, $A$ is an antiderivative of $f$. If $F$ is another, then by [[integration/antiderivatives#thm-constant]], $A(x) = F(x) + c$ for some constant $c$. At $x = a$ the area is zero: $0 = A(a) = F(a) + c$, so $c = -F(a)$. Therefore

$$
\int_a^b f(x)\,dx = A(b) = F(b) - F(a).
$$
:::

::: intuition Why the area grows at rate f(x)
Picture a paint roller moving to the right along the $x$-axis, painting the region under the curve. Its height at position $x$ is $f(x)$. When it moves a tiny distance $dx$ it paints a strip of area about $f(x)\,dx$. So the painted area grows at a rate of $f(x)$ per unit of $x$: a tall roller paints fast, a short one slowly. That is all Part 1 says. Part 2 then follows because the painted area and any antiderivative grow at the same rate, so they differ only by the constant needed to start the painting at zero.
:::

We write $F(b) - F(a)$ with square brackets: $\bigl[F(x)\bigr]_a^b = F(b) - F(a)$. To evaluate a definite integral, find an antiderivative, write it in square brackets with the limits, substitute the upper limit, substitute the lower limit, and subtract. No constant of integration is needed: any $c$ would appear in both $F(b)$ and $F(a)$ and cancel.

::: example Checking the area under y = x² {#ex-check}
Use the fundamental theorem to find $\displaystyle\int_0^1 x^2\,dx$.
::: solution
An antiderivative of $x^2$ is $\dfrac{x^3}{3}$, so

$$
\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac13 - 0 = \frac13.
$$

This agrees with the limit of rectangle sums in [[#ex-limit-sum]], in one line instead of half a page.
:::
:::

::: example A polynomial and a mixture of powers {#ex-evaluate}
Evaluate (a) $\displaystyle\int_1^3 \bigl(x^2 + 1\bigr)\,dx$ and (b) $\displaystyle\int_1^4 \left(3\sqrt x - \frac{2}{x^2}\right)dx$.
::: solution
(a)

$$
\int_1^3 \bigl(x^2 + 1\bigr)\,dx = \left[\frac{x^3}{3} + x\right]_1^3 = (9 + 3) - \left(\frac13 + 1\right) = 12 - \frac43 = \frac{32}{3}.
$$

(b) Write the integrand as $3x^{1/2} - 2x^{-2}$; an antiderivative is $3\cdot\tfrac23x^{3/2} - 2\cdot\dfrac{x^{-1}}{-1} = 2x^{3/2} + \dfrac2x$. So

$$
\int_1^4 \left(3\sqrt x - \frac{2}{x^2}\right)dx = \left[2x^{3/2} + \frac2x\right]_1^4 = \left(16 + \frac12\right) - (2 + 2) = \frac{25}{2}.
$$

Here $4^{3/2} = \bigl(\sqrt4\bigr)^3 = 8$. Put brackets round each substituted value before subtracting, so that every term of the lower value changes sign.
:::
:::

::: warning Subtract the whole lower value
In $\bigl[F(x)\bigr]_a^b$ the entire value $F(a)$ is subtracted. A common slip is to subtract only its first term: in (a) above, writing $12 - \tfrac13 + 1$ instead of $12 - \left(\tfrac13 + 1\right)$ gives $\tfrac{38}{3}$ instead of $\tfrac{32}{3}$. Always write both substituted values in full, in brackets, before simplifying. Another slip is to assume that the lower limit gives zero; it only does when $F(a) = 0$, as for powers of $x$ at $a = 0$.
:::

::: example The area of a parabolic arch {#ex-arch}
Find the area of the region enclosed by the curve $y = 4x - x^2$ and the $x$-axis.
::: solution
First find where the curve meets the axis: $4x - x^2 = x(4 - x) = 0$ at $x = 0$ and $x = 4$. Between these the curve is above the axis (for example $y = 4$ at $x = 2$). So the area is

$$
\int_0^4 \bigl(4x - x^2\bigr)\,dx = \left[2x^2 - \frac{x^3}{3}\right]_0^4 = 32 - \frac{64}{3} = \frac{32}{3} \approx 10.7.
$$

Compare with the rectangle that encloses the arch: width $4$, height $4$ (the maximum), area $16$. The arch fills exactly $\tfrac23$ of it, a fact Archimedes discovered for every parabolic arch.
:::
:::

::: quiz
What is $\displaystyle\int_0^{\pi} \sin x\,dx$?
- [ ] $0$
- [x] $2$
- [ ] $-2$
- [ ] $1$
::: solution
An antiderivative of $\sin x$ is $-\cos x$, so the integral is $\bigl[-\cos x\bigr]_0^\pi = (-\cos\pi) - (-\cos 0) = 1 - (-1) = 2$. One arch of the sine curve has area exactly $2$.
:::
:::

## Properties of definite integrals

The definition makes sense when $a < b$. Two conventions extend it, and they agree with $F(b) - F(a)$ in every case.

::: theorem Rules for definite integrals {#thm-props}
For continuous $f$ and $g$, constants $k$, and any $a$, $b$, $c$:

1. $\displaystyle\int_a^a f(x)\,dx = 0$;
2. $\displaystyle\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$;
3. $\displaystyle\int_a^b f(x)\,dx + \int_b^c f(x)\,dx = \int_a^c f(x)\,dx$;
4. $\displaystyle\int_a^b \bigl(f(x) + g(x)\bigr)\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$ and $\displaystyle\int_a^b kf(x)\,dx = k\int_a^b f(x)\,dx$.
:::

::: proof
Let $F$ be an antiderivative of $f$. Then (1) $F(a) - F(a) = 0$; (2) $F(a) - F(b) = -\bigl(F(b) - F(a)\bigr)$; (3) $\bigl(F(b) - F(a)\bigr) + \bigl(F(c) - F(b)\bigr) = F(c) - F(a)$. For (4), if $G$ is an antiderivative of $g$, then $F + G$ and $kF$ are antiderivatives of $f + g$ and $kf$, and $\bigl(F(b) + G(b)\bigr) - \bigl(F(a) + G(a)\bigr) = \bigl(F(b) - F(a)\bigr) + \bigl(G(b) - G(a)\bigr)$, and similarly for $kF$.
:::

Rule 3 is the algebra of "the area from $a$ to $c$ is the area from $a$ to $b$ plus the area from $b$ to $c$". It is what lets us split an integral at a point where the curve changes, as in the next section.

::: example An unknown limit {#ex-unknown}
Given that $k > 1$ and $\displaystyle\int_1^k (2x + 1)\,dx = 10$, find $k$.
::: solution
$$
\int_1^k (2x + 1)\,dx = \bigl[x^2 + x\bigr]_1^k = \bigl(k^2 + k\bigr) - 2.
$$

Setting this equal to $10$: $k^2 + k - 12 = 0$, so $(k + 4)(k - 3) = 0$ and $k = 3$ or $k = -4$. Since $k > 1$, $k = 3$. Check: $[x^2 + x]_1^3 = 12 - 2 = 10$.
:::
:::

## Signed area

When the curve lies below the $x$-axis, the values $f(x_k)$ in the rectangle sums are negative, so each rectangle contributes a negative amount. The integral still exists, but it counts area below the axis as negative.

::: theorem Area below the axis {#thm-signed}
If $f(x) \le 0$ for $a \le x \le b$, then $\displaystyle\int_a^b f(x)\,dx \le 0$, and the area between the curve and the $x$-axis from $a$ to $b$ is $-\displaystyle\int_a^b f(x)\,dx$. In general the definite integral is the area above the axis minus the area below it.
:::

::: proof
If $f \le 0$, the reflected curve $y = -f(x)$ lies above the axis and encloses a region of exactly the same shape and area. By rule 4 of [[#thm-props]], that area is $\displaystyle\int_a^b \bigl(-f(x)\bigr)\,dx = -\int_a^b f(x)\,dx$. For a curve that crosses the axis, split $[a, b]$ at the crossing points by rule 3; each piece contributes its area with a plus sign if above the axis and a minus sign if below.
:::

::: example Areas that cancel {#ex-signed}
Let $f(x) = x^2 - 4x + 3$. Evaluate $\displaystyle\int_0^3 f(x)\,dx$, and find the total area between the curve and the $x$-axis from $x = 0$ to $x = 3$.
::: solution
An antiderivative is $F(x) = \dfrac{x^3}{3} - 2x^2 + 3x$. Then

$$
\int_0^3 f(x)\,dx = F(3) - F(0) = (9 - 18 + 9) - 0 = 0.
$$

The integral is zero, but there clearly is area. The curve $f(x) = (x - 1)(x - 3)$ crosses the axis at $x = 1$ and $x = 3$: it is above the axis on $[0, 1]$ and below it on $[1, 3]$. Split at $x = 1$:

$$
\int_0^1 f(x)\,dx = F(1) - F(0) = \frac13 - 2 + 3 = \frac43, \qquad \int_1^3 f(x)\,dx = F(3) - F(1) = 0 - \frac43 = -\frac43.
$$

The two pieces cancel in the integral. The total area is $\dfrac43 + \dfrac43 = \dfrac83$.
:::
:::

::: widget plot
f: x^2 - 4x + 3
x: -0.5, 4
y: -1.5, 3.5
shade: 0, 3
points: 1,0; 3,0
caption: The shaded region of [[#ex-signed]]. The piece above the axis on $[0, 1]$ and the piece below it on $[1, 3]$ both have area $\tfrac43$, so the integral from $0$ to $3$ is $0$ while the total area is $\tfrac83$.
:::

::: warning Never integrate straight across a root when you want an area
To find an area, first sketch the curve and find where it crosses the $x$-axis. Integrate separately over each interval between crossings, and add the sizes (absolute values) of the results. Integrating from end to end in one go gives the *signed* area, which can be much smaller than the true area, or even zero, as in [[#ex-signed]].
:::

::: application Displacement and distance
If $v(t)$ is the velocity of a particle on a line, then $\displaystyle\int_{t_1}^{t_2} v(t)\,dt$ is its **displacement**: the change in position, by the fundamental theorem, since position is an antiderivative of velocity. Time spent moving backwards ($v < 0$) counts negatively. The **distance travelled** is the total area between the velocity graph and the time axis, $\displaystyle\int_{t_1}^{t_2} \lvert v(t)\rvert\,dt$, found by splitting at the times when $v = 0$. A runner who goes $400$ m round a track and finishes where she started has displacement $0$ but distance $400$ m.
:::

::: example Displacement and distance {#ex-distance}
A ball is rolled up a long slope. Its velocity up the slope after $t$ seconds is $v = 6 - 2t$ m/s. Find its displacement after $5$ seconds and the total distance it has travelled in that time.
::: solution
The displacement is

$$
\int_0^5 (6 - 2t)\,dt = \bigl[6t - t^2\bigr]_0^5 = 30 - 25 = 5 \text{ m}.
$$

But the ball does not move in one direction throughout: $v = 0$ at $t = 3$, after which $v < 0$ and the ball rolls back down. Split at $t = 3$:

$$
\int_0^3 (6 - 2t)\,dt = 18 - 9 = 9, \qquad \int_3^5 (6 - 2t)\,dt = (30 - 25) - (18 - 9) = -4.
$$

The ball goes $9$ m up the slope and then $4$ m back down, so the distance travelled is $9 + 4 = 13$ m, while it ends $9 - 4 = 5$ m from where it started. On the velocity–time graph these are the triangle above the axis and the triangle below it.
:::
:::

::: quiz
For which of these is $\displaystyle\int_{-1}^{1} f(x)\,dx = 0$?
- [x] $f(x) = x^3$
- [ ] $f(x) = x^2$
- [x] $f(x) = \sin x$
- [ ] $f(x) = \cos x$
::: solution
The graphs of $x^3$ and $\sin x$ have rotational symmetry about the origin: the area below the axis on $[-1, 0]$ exactly matches the area above it on $[0, 1]$, so the signed areas cancel. For $x^2$ the integral is $\tfrac23$ and for $\cos x$ it is $2\sin 1 \approx 1.68$; these curves lie above the axis.
:::
:::

::: remark Integrals over an infinite interval
Sometimes the region is infinitely long, but its area is finite. For $b > 1$,

$$
\int_1^b \frac{1}{x^2}\,dx = \left[-\frac1x\right]_1^b = 1 - \frac1b,
$$

which tends to $1$ as $b \to \infty$. So we write $\displaystyle\int_1^\infty \frac{1}{x^2}\,dx = 1$: an endless region with area exactly $1$. For $\dfrac1x$ the same calculation gives $\ln b$, which grows without limit, so that region has infinite area, even though $\dfrac1x$ also tends to $0$. Such *improper integrals* are studied at university; they are the reason why the series $\sum\frac{1}{n^2}$ adds up to a finite number while $\sum\frac1n$ does not.
:::

::: history
Archimedes, in the third century BC, found the area of a segment of a parabola by filling it with ever smaller triangles and adding up their areas, a geometric series. Mathematicians of the seventeenth century, among them Bonaventura Cavalieri and Pierre de Fermat, found the areas under $y = x^n$ by adding up thin strips. The fundamental theorem, which turns all these sums into a single subtraction, was recognised by Isaac Barrow, Isaac Newton and Gottfried Wilhelm Leibniz. The definition of the integral as a limit of sums came later: Augustin-Louis Cauchy gave it for continuous functions in 1823, and Bernhard Riemann generalised it in 1854, which is why rectangle sums are now called **Riemann sums**.
:::

## Where this leads

With the fundamental theorem, areas become routine. [[integration/area-between-curves]] finds regions bounded by two curves and introduces the trapezium rule for integrals that have no simple antiderivative. The techniques of [[integration/integration-by-substitution]] and [[integration/integration-by-parts]] widen the range of functions whose antiderivatives we can find, and every one of them can then be used to evaluate a definite integral. In mechanics, the area under a velocity–time graph gives the displacement, the basis of [[mechanics/variable-acceleration]].

::: summary
- Rectangle (Riemann) sums $\sum f(x_k)\,\delta x$ approximate the area under a curve; their limit as the strips get thinner is the definite integral $\displaystyle\int_a^b f(x)\,dx$.
- Fundamental theorem: the area function $\displaystyle\int_a^x f(t)\,dt$ has derivative $f(x)$, so $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$ for any antiderivative $F$.
- Write $\bigl[F(x)\bigr]_a^b$, substitute both limits in brackets and subtract; no constant is needed.
- $\displaystyle\int_a^a = 0$, swapping the limits changes the sign, and integrals over adjacent intervals add.
- Area below the $x$-axis counts as negative; for a total area, split at the roots and add the sizes of the pieces.
:::

## Exercises

::: exercise A first definite integral {level=1 check="4"}
Evaluate $\displaystyle\int_1^2 \bigl(3x^2 - 2x\bigr)\,dx$.
::: solution
$\bigl[x^3 - x^2\bigr]_1^2 = (8 - 4) - (1 - 1) = 4$.
:::
:::

::: exercise Powers and roots {level=1 check="19/2"}
Evaluate $\displaystyle\int_1^4 \left(x + \frac{1}{\sqrt x}\right)dx$.
::: solution
An antiderivative of $x + x^{-1/2}$ is $\dfrac{x^2}{2} + 2x^{1/2}$. So

$$
\left[\frac{x^2}{2} + 2\sqrt x\right]_1^4 = (8 + 4) - \left(\frac12 + 2\right) = 12 - \frac52 = \frac{19}{2}.
$$
:::
:::

::: exercise A trigonometric integral {level=1 check="2 + pi"}
Evaluate $\displaystyle\int_0^{\pi} (\sin x + 1)\,dx$, giving an exact answer.
::: solution
$\bigl[-\cos x + x\bigr]_0^\pi = (-\cos\pi + \pi) - (-\cos 0 + 0) = (1 + \pi) - (-1) = 2 + \pi$.
:::
:::

::: exercise The area of a region {level=2 check="125/6"}
Find the area of the region enclosed by the curve $y = 6 + x - x^2$ and the $x$-axis.
::: solution
$6 + x - x^2 = -(x - 3)(x + 2) = 0$ at $x = -2$ and $x = 3$, and the curve is above the axis between them. The area is

$$
\int_{-2}^{3} \bigl(6 + x - x^2\bigr)\,dx = \left[6x + \frac{x^2}{2} - \frac{x^3}{3}\right]_{-2}^{3} = \left(18 + \frac92 - 9\right) - \left(-12 + 2 + \frac83\right) = \frac{27}{2} + \frac{22}{3} = \frac{125}{6}.
$$
:::
:::

::: exercise Part above, part below {level=2 check="8/3"}
Find the total area between the curve $y = x(x - 2)$ and the $x$-axis for $0 \le x \le 3$.
::: solution
The curve crosses the axis at $x = 0$ and $x = 2$; it is below the axis on $(0, 2)$ and above on $(2, 3)$. With $F(x) = \dfrac{x^3}{3} - x^2$:

$$
\int_0^2 x(x - 2)\,dx = \frac83 - 4 = -\frac43, \qquad \int_2^3 x(x - 2)\,dx = (9 - 9) - \left(-\frac43\right) = \frac43.
$$

The total area is $\dfrac43 + \dfrac43 = \dfrac83$ (while $\displaystyle\int_0^3 x(x - 2)\,dx = 0$).
:::
:::

::: exercise Find the limit {level=2 check="2"}
Given that $k > 0$ and $\displaystyle\int_0^k (2x + 3)\,dx = 10$, find $k$.
::: solution
$\bigl[x^2 + 3x\bigr]_0^k = k^2 + 3k = 10$, so $k^2 + 3k - 10 = (k + 5)(k - 2) = 0$. Since $k > 0$, $k = 2$.
:::
:::

::: exercise Using the rules {level=2 check="-10"}
Given $\displaystyle\int_1^4 f(x)\,dx = 7$, $\displaystyle\int_4^6 f(x)\,dx = 3$ and $\displaystyle\int_1^4 g(x)\,dx = -2$, find $\displaystyle\int_1^6 f(x)\,dx + \int_4^1 \bigl(2f(x) - 3g(x)\bigr)\,dx$.
::: solution
By rule 3, $\displaystyle\int_1^6 f = 7 + 3 = 10$. By rules 2 and 4, $\displaystyle\int_4^1 (2f - 3g) = -\bigl(2 \times 7 - 3 \times (-2)\bigr) = -(14 + 6) = -20$. The total is $10 - 20 = -10$.
:::
:::

::: exercise The area under y = x³ from rectangles {level=3 check="1/4"}
Using $\displaystyle\sum_{k=1}^n k^3 = \frac{n^2(n+1)^2}{4}$, show that the right-hand rectangle sums for $y = x^3$ on $[0, 1]$ tend to a limit, and find it. Check your answer with the fundamental theorem.
::: hint
Strip $k$ has width $\dfrac1n$ and height $\left(\dfrac kn\right)^3$.
:::
::: solution
$$
R_n = \sum_{k=1}^n \frac1n\cdot\frac{k^3}{n^3} = \frac{1}{n^4}\cdot\frac{n^2(n + 1)^2}{4} = \frac{(n + 1)^2}{4n^2} = \frac14\left(1 + \frac1n\right)^2 \to \frac14.
$$

The fundamental theorem agrees: $\displaystyle\int_0^1 x^3\,dx = \left[\frac{x^4}{4}\right]_0^1 = \frac14$.
:::
:::

::: exercise Left-hand sums for x² {level=3}
Show that the left-hand rectangle sum for $y = x^2$ on $[0, 1]$ with $n$ strips is $L_n = \dfrac{(n - 1)(2n - 1)}{6n^2}$, that $R_n - L_n = \dfrac1n$, and hence that the area under the curve is exactly $\tfrac13$.
::: hint
The left-hand ends are $x = \dfrac{k}{n}$ for $k = 0, 1, \ldots, n - 1$. Use the formula for $\sum k^2$ with $n - 1$ in place of $n$.
:::
::: solution
$$
L_n = \frac{1}{n^3}\sum_{k=0}^{n-1}k^2 = \frac{1}{n^3}\cdot\frac{(n - 1)n(2n - 1)}{6} = \frac{(n - 1)(2n - 1)}{6n^2}.
$$

With $R_n = \dfrac{(n + 1)(2n + 1)}{6n^2}$ from [[#ex-limit-sum]],

$$
R_n - L_n = \frac{(2n^2 + 3n + 1) - (2n^2 - 3n + 1)}{6n^2} = \frac{6n}{6n^2} = \frac1n.
$$

(This also follows directly: the two sums share all terms except the last rectangle of $R_n$, of area $\frac1n \cdot 1^2$, and the first of $L_n$, of area $0$.) The area $A$ satisfies $L_n \le A \le R_n$ for every $n$. Both sums tend to $\tfrac13$, and the gap $\tfrac1n$ tends to $0$, so $A = \tfrac13$ exactly.
:::
:::

::: exercise Odd functions {level=3}
A function $f$ is **odd** if $f(-x) = -f(x)$ for all $x$. Let $f$ be odd and continuous, with antiderivative $F$. Show that $G(x) = F(-x)$ is also an antiderivative of $f$, and deduce that $\displaystyle\int_{-a}^{a} f(x)\,dx = 0$ for every $a$.
::: hint
Differentiate $F(-x)$ with the chain rule, then use [[integration/antiderivatives#thm-constant]].
:::
::: solution
By the chain rule, $G'(x) = F'(-x) \times (-1) = -f(-x) = -\bigl(-f(x)\bigr) = f(x)$. So $G$ is an antiderivative of $f$, and $F(-x) = F(x) + c$ for some constant $c$ and all $x$. Putting $x = 0$ gives $F(0) = F(0) + c$, so $c = 0$ and $F(-x) = F(x)$ for every $x$. Therefore

$$
\int_{-a}^{a} f(x)\,dx = F(a) - F(-a) = F(a) - F(a) = 0.
$$

Geometrically, the graph of an odd function has rotational symmetry about the origin, so its area below the axis on one side exactly cancels its area above the axis on the other.
:::
:::

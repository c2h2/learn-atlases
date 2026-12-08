In [[differentiation/gradient-of-a-curve]] we found the gradient of $y = x^2$ at $x = a$ by working out the gradient of a chord, $2a + h$, and watching what happens as $h$ "gets closer and closer to $0$". That phrase did a lot of work. We could not simply put $h = 0$ in the original chord gradient: the two ends of the chord would be the same point, and the gradient would become $\frac{0}{0}$, which has no meaning. Yet after the algebra was done, the answer $2a$ was perfectly clear.

This lesson turns that procedure into a definition. We introduce the notation $f(x + h)$ for the second end of the chord, the idea of a **limit** for "the value approached as $h$ gets closer to $0$", and then define the **derivative** of a function as the limit of its chord gradients. Working out a derivative straight from this definition is called **differentiation from first principles**. It is slower than the rules in later chapters, but it is where all those rules come from, and exam questions regularly ask for it.

## The difference quotient

Let $y = f(x)$ be a function and pick a point $P(x, f(x))$ on its graph. Move a small distance $h$ to the right (or left, if $h < 0$) to the point $Q(x + h, f(x + h))$. The change in $x$ from $P$ to $Q$ is $h$, and the change in $y$ is $f(x + h) - f(x)$.

::: definition Difference quotient {#def-quotient}
For a function $f$ and a number $h \ne 0$, the **difference quotient** of $f$ at $x$ is

$$
\frac{f(x + h) - f(x)}{h},
$$

the gradient of the chord from $(x, f(x))$ to $(x + h, f(x + h))$.
:::

A second notation is common in textbooks. The Greek letter $\delta$ ("delta") means "a small change in", so $\delta x$ is a small change in $x$ and $\delta y$ the corresponding change in $y$. Then $\delta x$ plays the part of $h$, and the chord gradient is $\dfrac{\delta y}{\delta x}$. Both notations say the same thing; we will mostly use $h$.

::: example Simplifying a difference quotient {#ex-quotient}
For $f(x) = 3x^2 - 5x + 1$, simplify the difference quotient $\dfrac{f(x + h) - f(x)}{h}$.
::: solution
First work out $f(x + h)$ by replacing every $x$ by $x + h$:

$$
f(x + h) = 3(x + h)^2 - 5(x + h) + 1 = 3x^2 + 6xh + 3h^2 - 5x - 5h + 1.
$$

Subtracting $f(x) = 3x^2 - 5x + 1$, everything without an $h$ cancels:

$$
f(x + h) - f(x) = 6xh + 3h^2 - 5h.
$$

Every remaining term has a factor $h$, so for $h \ne 0$

$$
\frac{f(x + h) - f(x)}{h} = \frac{h(6x + 3h - 5)}{h} = 6x + 3h - 5.
$$
:::
:::

Notice the pattern, which will happen every time: the terms that do not involve $h$ cancel in $f(x + h) - f(x)$, so that $h$ is a common factor and can be cancelled with the denominator. If your terms without $h$ do not all cancel, look for an error in expanding.

## Limits

The simplified difference quotient $6x + 3h - 5$ now makes sense even when $h = 0$, and as $h$ gets closer to $0$ its value gets closer to $6x - 5$. We need words and a symbol for this.

::: definition Limit {#def-limit}
Let $g(h)$ be defined for all $h$ close to $0$, except possibly at $h = 0$ itself. We say that $g(h)$ **tends to** $L$ as $h$ tends to $0$, and write

$$
\lim_{h \to 0} g(h) = L,
$$

if $g(h)$ can be made as close to $L$ as we like by taking $h$ close enough to $0$, but not equal to $0$. The number $L$ is the **limit** of $g(h)$ as $h \to 0$.
:::

The words "but not equal to $0$" are the whole point. A difference quotient is never evaluated at $h = 0$, where it would be $\frac00$; the limit only asks what happens *near* $h = 0$. For example, $g(h) = \dfrac{h^2 + 5h}{h}$ is undefined at $h = 0$, but for every $h \ne 0$ it equals $h + 5$, so $\lim_{h\to0} g(h) = 5$.

Notice also that $h$ may approach $0$ from either side. Positive values of $h$ give chords to points on the right of $P$, negative values give chords to points on the left, and for a limit to exist both kinds of chord must settle on the same value. Most of the time this happens without any fuss, because the simplified quotient (such as $h + 5$) does not care about the sign of $h$. At the end of this lesson we will meet a function where the two sides disagree, and see that it has no derivative at that point.

When an expression in $h$ has no division by $h$ left in it — like $6x + 3h - 5$ — its limit as $h \to 0$ is found by putting $h = 0$. Terms such as $3h$, $h^2$ and $xh^2$ all tend to $0$. We use this freely: we accept without proof the basic facts that limits of sums and constant multiples behave as you would expect, which are proved in a university analysis course.

::: quiz
What is $\displaystyle\lim_{h \to 0} \frac{(2 + h)^2 - 4}{h}$?
- [ ] $0$, because the numerator tends to $0$
- [ ] It does not exist, because it becomes $\frac00$
- [x] $4$
- [ ] $2$
::: solution
For $h \ne 0$, $\dfrac{(2 + h)^2 - 4}{h} = \dfrac{4h + h^2}{h} = 4 + h$, which tends to $4$. The expression is undefined at $h = 0$, but the limit never looks at $h = 0$ itself. It is the gradient of $y = x^2$ at $x = 2$.
:::
:::

## The derivative

::: definition Derivative {#def-derivative}
The **derivative** of $f$ at $x$ is

$$
f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h},
$$ {#eq-derivative}

provided this limit exists. If it does, $f$ is **differentiable** at $x$. The function $f'$ that gives the derivative at each $x$ is the **derived function**, or gradient function, of $f$.
:::

If $y = f(x)$, the derivative is also written $\dfrac{dy}{dx}$, read "d $y$ by d $x$". This is Leibniz's notation and comes from the chord gradient $\dfrac{\delta y}{\delta x}$: as $\delta x \to 0$, the ratio of small changes becomes $\dfrac{dy}{dx}$. It is a single symbol, not a fraction you can cancel, although it often behaves like one. We also write $\dfrac{d}{dx}\bigl(x^2\bigr) = 2x$ for "the derivative of $x^2$ is $2x$". The derivative at a particular point is written $f'(3)$ or $\left.\dfrac{dy}{dx}\right|_{x=3}$.

::: example From first principles {#ex-quadratic}
Find from first principles the derivative of $f(x) = 3x^2 - 5x + 1$, and the gradient of its graph at $x = 2$.
::: solution
By [[#ex-quotient]], for $h \ne 0$,

$$
\frac{f(x + h) - f(x)}{h} = 6x + 3h - 5.
$$

As $h \to 0$, $3h \to 0$, so by [[#eq-derivative]]

$$
f'(x) = \lim_{h \to 0}(6x + 3h - 5) = 6x - 5.
$$

At $x = 2$ the gradient is $f'(2) = 12 - 5 = 7$.
:::
:::

::: warning Do not put h = 0 too early
Two errors are common in first-principles answers. The first is putting $h = 0$ in $\dfrac{f(x + h) - f(x)}{h}$ before simplifying, which gives $\frac00$ and gets nowhere. The second is dropping the word "$\lim$" and writing $6x + 3h - 5 = 6x - 5$, which is false unless $h = 0$. Write the limit sign on every line until the step where you let $h \to 0$, and say in words that the terms in $h$ tend to $0$. Examiners look for this.
:::

::: example Straight lines and constants {#ex-linear}
Find from first principles the derivatives of $f(x) = mx + c$ and of a constant function $g(x) = c$.
::: solution
For $f$:

$$
\frac{f(x + h) - f(x)}{h} = \frac{m(x + h) + c - mx - c}{h} = \frac{mh}{h} = m,
$$

so $f'(x) = \lim_{h\to0} m = m$. Every chord of a straight line lies along the line, so its gradient is $m$ for every $h$, and so is the limit.

For $g$, $g(x + h) - g(x) = c - c = 0$, so every difference quotient is $0$ and $g'(x) = 0$. The graph of a constant is a horizontal line, with gradient $0$ everywhere.
:::
:::

Many textbooks and exam papers write first-principles work in the $\delta$ notation. The steps are the same; only the letters change.

::: example Velocity in δ notation {#ex-delta}
A particle moves along a line so that its displacement from a fixed point after $t$ seconds is $s = 4t^2 + t$ metres. Using $\delta t$ for a small increase in time, find $\dfrac{ds}{dt}$ from first principles and the velocity of the particle when $t = 3$.
::: solution
When $t$ increases to $t + \delta t$, the displacement increases to $s + \delta s$, where

$$
s + \delta s = 4(t + \delta t)^2 + (t + \delta t) = 4t^2 + 8t\,\delta t + 4(\delta t)^2 + t + \delta t.
$$

Subtracting $s = 4t^2 + t$ gives $\delta s = 8t\,\delta t + 4(\delta t)^2 + \delta t$, so

$$
\frac{\delta s}{\delta t} = 8t + 4\,\delta t + 1.
$$

As $\delta t \to 0$, the term $4\,\delta t$ tends to $0$, so

$$
\frac{ds}{dt} = \lim_{\delta t \to 0}\frac{\delta s}{\delta t} = 8t + 1.
$$

The derivative of displacement with respect to time is the velocity. When $t = 3$ the velocity is $8 \times 3 + 1 = 25$ m/s.
:::
:::

::: intuition One number, or a whole function?
There are two ways to read [[#eq-derivative]]. With a fixed number in place of $x$, such as $x = 2$, it gives one number: the gradient of the curve at that point. With $x$ left as a letter, it gives a formula that works at every point at once — the gradient function $f'$. Doing the algebra once with a letter $x$ is far more efficient than repeating it for each point separately, which is why we almost always differentiate "at a general point $x$" and substitute numbers at the end.
:::

## Derivatives of powers

The pattern from the last lesson — $x^2$ has derivative $2x$ and $x^3$ has derivative $3x^2$ — continues for every positive whole-number power. The proof uses the binomial expansion from [[sequences-and-proof/binomial-expansion]].

::: theorem Derivative of xⁿ {#thm-power}
For every positive integer $n$, the derivative of $f(x) = x^n$ is $f'(x) = nx^{n-1}$.
:::

::: proof
By the binomial theorem,

$$
(x + h)^n = x^n + \binom{n}{1}x^{n-1}h + \binom{n}{2}x^{n-2}h^2 + \dots + h^n = x^n + nx^{n-1}h + h^2\,R(x, h),
$$

where $R(x, h)$ collects the remaining terms, each divided by $h^2$: a sum of terms $\binom{n}{k}x^{n-k}h^{k-2}$ with $k \ge 2$, so a polynomial in $x$ and $h$. Hence, for $h \ne 0$,

$$
\frac{(x + h)^n - x^n}{h} = \frac{nx^{n-1}h + h^2R(x, h)}{h} = nx^{n-1} + h\,R(x, h).
$$

As $h \to 0$, $R(x, h)$ tends to the finite value $R(x, 0) = \binom{n}{2}x^{n-2}$, so $h\,R(x, h) \to 0$. Therefore $f'(x) = nx^{n-1}$. (For $n = 1$ there is no $h^2$ term and the derivative of $x$ is $1$, which also fits.)
:::

::: example The derivative of x⁴ {#ex-x4}
Use first principles to show that the derivative of $x^4$ is $4x^3$.
::: solution
From Pascal's triangle, $(x + h)^4 = x^4 + 4x^3h + 6x^2h^2 + 4xh^3 + h^4$. So, for $h \ne 0$,

$$
\frac{(x + h)^4 - x^4}{h} = \frac{4x^3h + 6x^2h^2 + 4xh^3 + h^4}{h} = 4x^3 + 6x^2h + 4xh^2 + h^3.
$$

As $h \to 0$, the terms $6x^2h$, $4xh^2$ and $h^3$ all tend to $0$, so

$$
\frac{d}{dx}\bigl(x^4\bigr) = \lim_{h \to 0}\bigl(4x^3 + 6x^2h + 4xh^2 + h^3\bigr) = 4x^3.
$$
:::
:::

The next rule says that differentiation respects adding functions and multiplying them by constants. It is the reason we can differentiate a polynomial term by term.

::: theorem Sums and constant multiples {#thm-linear}
If $f$ and $g$ are differentiable and $a$ and $b$ are constants, then $af + bg$ is differentiable and

$$
\frac{d}{dx}\bigl(af(x) + bg(x)\bigr) = af'(x) + bg'(x).
$$
:::

::: proof
The difference quotient of $af + bg$ splits into two parts:

$$
\frac{\bigl(af(x + h) + bg(x + h)\bigr) - \bigl(af(x) + bg(x)\bigr)}{h} = a\,\frac{f(x + h) - f(x)}{h} + b\,\frac{g(x + h) - g(x)}{h}.
$$

As $h \to 0$ the first fraction tends to $f'(x)$ and the second to $g'(x)$. The limit of a sum is the sum of the limits, and constant multiples pass through limits, so the whole expression tends to $af'(x) + bg'(x)$.
:::

So, for instance, $3x^2 - 5x + 1$ has derivative $3(2x) - 5(1) + 0 = 6x - 5$, which agrees with [[#ex-quadratic]]. The next chapter, [[differentiation/power-rule]], uses these two theorems to differentiate any polynomial at sight.

## Beyond whole-number powers

First principles works for functions that are not polynomials too; the algebra needs a little more care. Two standard techniques are putting fractions over a common denominator and multiplying by a conjugate.

::: example A reciprocal square {#ex-recip}
Differentiate $f(x) = \dfrac{1}{x^2}$ from first principles, for $x \ne 0$.
::: solution
Put the difference over a common denominator:

$$
\frac{1}{(x + h)^2} - \frac{1}{x^2} = \frac{x^2 - (x + h)^2}{x^2(x + h)^2} = \frac{-2xh - h^2}{x^2(x + h)^2}.
$$

Dividing by $h$,

$$
\frac{f(x + h) - f(x)}{h} = \frac{-2x - h}{x^2(x + h)^2}.
$$

As $h \to 0$, the numerator tends to $-2x$ and the denominator to $x^2 \cdot x^2 = x^4$, so

$$
f'(x) = \frac{-2x}{x^4} = -\frac{2}{x^3}.
$$

This is $nx^{n-1}$ with $n = -2$: the power rule seems to work for negative powers as well.
:::
:::

::: example A square root {#ex-sqrt}
Differentiate $f(x) = \sqrt{x}$ from first principles, for $x > 0$.
::: solution
Multiply the top and bottom of the difference quotient by the conjugate $\sqrt{x + h} + \sqrt{x}$ and use $(p - q)(p + q) = p^2 - q^2$:

$$
\frac{\sqrt{x + h} - \sqrt{x}}{h} = \frac{(x + h) - x}{h\bigl(\sqrt{x + h} + \sqrt{x}\bigr)} = \frac{1}{\sqrt{x + h} + \sqrt{x}}.
$$

As $h \to 0$, $\sqrt{x + h} \to \sqrt{x}$, so

$$
f'(x) = \frac{1}{2\sqrt{x}}.
$$

Since $\sqrt{x} = x^{1/2}$ and $\dfrac{1}{2\sqrt{x}} = \tfrac12x^{-1/2}$, this is again $nx^{n-1}$, now with $n = \tfrac12$.
:::
:::

::: widget secant
f: sqrt(x)
x0: 1
h: 2
x: 0, 4
y: 0, 2.2
caption: Chords of $y = \sqrt{x}$ from $(1, 1)$. As $h \to 0$ their gradients approach $\frac{1}{2\sqrt{1}} = 0.5$. Close to $x = 0$ the curve is very steep, and $\frac{1}{2\sqrt{x}}$ grows without limit.
:::

::: application Derivatives on a computer
When a formula is too complicated to differentiate by hand, or when a function is only known through measurements, computers estimate derivatives straight from the difference quotient with a small but non-zero $h$. For $f(x) = \sqrt{x}$ at $x = 1$, taking $h = 0.001$ gives $\dfrac{\sqrt{1.001} - 1}{0.001} \approx 0.49988$, very close to the exact $0.5$. A better estimate uses a chord centred on the point, $\dfrac{f(x + h) - f(x - h)}{2h}$, whose error shrinks much faster as $h$ gets smaller. But $h$ cannot be made too small: a computer stores numbers to about sixteen significant figures, and when $f(x + h)$ and $f(x)$ agree in almost all of those figures, their difference loses its accuracy. Choosing $h$ well is a real question in numerical analysis — and the exact limit, when we can find it, avoids the problem altogether.
:::

## When there is no derivative

The limit in [[#eq-derivative]] does not always exist. The standard example is the modulus function $f(x) = \lvert x\rvert$ (see [[functions-and-graphs/modulus]]) at $x = 0$. Its graph is a V with a sharp corner at the origin.

For $h > 0$ the difference quotient at $0$ is $\dfrac{\lvert h\rvert - 0}{h} = \dfrac{h}{h} = 1$; for $h < 0$ it is $\dfrac{-h}{h} = -1$. Chords to the right all have gradient $1$, chords to the left all have gradient $-1$, and there is no single number that both approach. So $\lvert x\rvert$ is not differentiable at $0$: the graph has no tangent at the corner.

::: widget secant
f: abs(x)
x0: 0
h: 1
x: -2, 2
y: -0.5, 2
caption: Slide $h$ from $1$ down through $0$ to $-1$. The chord from the corner has gradient $1$ for every positive $h$ and $-1$ for every negative $h$: the chords never settle on one line, so $\lvert x\rvert$ has no derivative at $0$.
:::

::: remark Smooth graphs
A function is differentiable at a point exactly when its graph has a single, non-vertical tangent there. Corners (like $\lvert x\rvert$ at $0$), jumps and vertical tangents (like $\sqrt[3]{x}$ at $0$) are the places where derivatives fail to exist. Away from such points, every function in this course is differentiable, and we will not keep saying so.
:::

::: quiz
Which expression is equal to the gradient of $y = x^5$ at the point where $x = 2$?
- [ ] $\dfrac{(2 + h)^5 - 2^5}{h}$ with $h = 0$
- [x] $\displaystyle\lim_{h\to0}\frac{(2 + h)^5 - 32}{h}$
- [ ] $\displaystyle\lim_{h\to0}\frac{2^5 + h - 32}{h}$
- [ ] $\dfrac{2^5 - 0^5}{2 - 0}$
::: solution
The gradient at $x = 2$ is $f'(2) = \lim_{h\to0}\dfrac{f(2 + h) - f(2)}{h}$ with $f(2 + h) = (2 + h)^5$ and $f(2) = 32$. Putting $h = 0$ directly gives $\frac00$; the third option uses $2^5 + h$ instead of $(2 + h)^5$; the last is the gradient of a chord from the origin. By [[#thm-power]] the value is $5 \times 2^4 = 80$.
:::
:::

::: history
Newton and Leibniz calculated derivatives with "infinitely small" quantities: they divided by a tiny increment and then threw it away as if it were zero. In *The Analyst* (1734) the philosopher George Berkeley pointed out that one cannot have it both ways — the increment cannot be non-zero when we divide by it and zero when we discard it — and called such quantities "ghosts of departed quantities". The answer came in the nineteenth century. Augustin-Louis Cauchy, in his *Cours d'analyse* (1821) and later lectures, based calculus on limits and defined the derivative as the limit of the difference quotient, as in [[#def-derivative]]. Karl Weierstrass later gave the fully precise definition of a limit that university students learn today.
:::

## Where this leads

Every derivative in the rest of the course comes, in the end, from [[#eq-derivative]]. [[differentiation/power-rule]] extends [[#thm-power]] to all powers and puts it to work on tangents and normals; [[differentiation/chain-product-quotient]] proves rules for combining functions, and [[differentiation/exponentials-and-trig]] uses first-principles limits to differentiate $e^x$ and $\sin x$. At university, the limit itself is defined with the precision of $\varepsilon$ and $\delta$.

::: summary
- The difference quotient $\dfrac{f(x + h) - f(x)}{h}$ is the gradient of the chord from $x$ to $x + h$; with small changes it is written $\dfrac{\delta y}{\delta x}$.
- $\lim_{h\to0} g(h) = L$ means $g(h)$ is as close to $L$ as we like for all $h$ close enough to $0$, with $h \ne 0$.
- The derivative is $f'(x) = \dfrac{dy}{dx} = \lim_{h\to0}\dfrac{f(x + h) - f(x)}{h}$.
- First principles: expand $f(x + h)$, subtract $f(x)$, cancel the factor $h$, then let $h \to 0$ — keeping "$\lim$" on each line.
- For positive integers $n$, $\dfrac{d}{dx}(x^n) = nx^{n-1}$; derivatives of sums and constant multiples are sums and constant multiples of derivatives.
- Common denominators and conjugates handle $\frac{1}{x^2}$ and $\sqrt x$; a function with a corner, such as $\lvert x\rvert$ at $0$, has no derivative there.
:::

## Exercises

::: exercise A quadratic from first principles {level=1 check="6"}
Find from first principles the derivative of $f(x) = x^2 + 4x$, and hence the gradient of the curve $y = x^2 + 4x$ at $x = 1$.
::: solution
$f(x + h) - f(x) = (x^2 + 2xh + h^2 + 4x + 4h) - (x^2 + 4x) = 2xh + h^2 + 4h$. So

$$
f'(x) = \lim_{h\to0}\frac{2xh + h^2 + 4h}{h} = \lim_{h\to0}(2x + h + 4) = 2x + 4.
$$

At $x = 1$, $f'(1) = 6$.
:::
:::

::: exercise A falling line {level=1 check="-2"}
Show from first principles that the derivative of $f(x) = 5 - 2x$ is $-2$.
::: solution
$\dfrac{f(x + h) - f(x)}{h} = \dfrac{5 - 2x - 2h - 5 + 2x}{h} = \dfrac{-2h}{h} = -2$ for every $h \ne 0$, so the limit is $-2$.
:::
:::

::: exercise A limit {level=1 check="-3"}
Find $\displaystyle\lim_{h\to0}\frac{h^2 - 3h}{h}$.
::: solution
For $h \ne 0$, $\dfrac{h^2 - 3h}{h} = h - 3$, which tends to $-3$ as $h \to 0$.
:::
:::

::: exercise A cubic {level=2 check="6"}
Find from first principles the derivative of $f(x) = 2x^3$, and evaluate it at $x = -1$.
::: solution
$2(x + h)^3 - 2x^3 = 2(3x^2h + 3xh^2 + h^3) = 6x^2h + 6xh^2 + 2h^3$. Dividing by $h$ gives $6x^2 + 6xh + 2h^2$, which tends to $6x^2$ as $h \to 0$. So $f'(x) = 6x^2$ and $f'(-1) = 6$.
:::
:::

::: exercise A shifted reciprocal {level=2 check="-1/4"}
Find from first principles the derivative of $f(x) = \dfrac{1}{x + 1}$ for $x \ne -1$, and evaluate it at $x = 1$.
::: solution
Over a common denominator,

$$
\frac{1}{x + h + 1} - \frac{1}{x + 1} = \frac{(x + 1) - (x + h + 1)}{(x + h + 1)(x + 1)} = \frac{-h}{(x + h + 1)(x + 1)}.
$$

Dividing by $h$ and letting $h \to 0$ gives $f'(x) = -\dfrac{1}{(x + 1)^2}$. At $x = 1$ this is $-\dfrac14$.
:::
:::

::: exercise Recognise the limit {level=2 check="108"}
The limit $\displaystyle\lim_{h\to0}\frac{(3 + h)^4 - 81}{h}$ is the derivative of a function $f$ at a point $a$. Identify $f$ and $a$, and evaluate the limit.
::: solution
It is $\lim_{h\to0}\dfrac{f(a + h) - f(a)}{h}$ with $f(x) = x^4$ and $a = 3$, since $3^4 = 81$. By [[#thm-power]], $f'(x) = 4x^3$, so the limit is $4 \times 27 = 108$.
:::
:::

::: exercise The fifth power {level=3}
Prove from first principles that the derivative of $x^5$ is $5x^4$.
::: hint
Row $5$ of Pascal's triangle is $1, 5, 10, 10, 5, 1$.
:::
::: solution
$(x + h)^5 = x^5 + 5x^4h + 10x^3h^2 + 10x^2h^3 + 5xh^4 + h^5$. So for $h \ne 0$

$$
\frac{(x + h)^5 - x^5}{h} = 5x^4 + 10x^3h + 10x^2h^2 + 5xh^3 + h^4.
$$

Every term after the first contains a factor $h$ and tends to $0$ as $h \to 0$. Hence $\dfrac{d}{dx}\bigl(x^5\bigr) = 5x^4$.
:::
:::

::: exercise Smooth at the origin {level=3 check="0"}
Let $f(x) = x\lvert x\rvert$. Find $f'(0)$ from the definition, and explain why $f$ is differentiable at $0$ although $\lvert x\rvert$ is not.
::: hint
Write down $\dfrac{f(0 + h) - f(0)}{h}$ and simplify; consider $h > 0$ and $h < 0$ separately if you like.
:::
::: solution
$f(0) = 0$ and $f(h) = h\lvert h\rvert$, so for $h \ne 0$

$$
\frac{f(h) - f(0)}{h} = \frac{h\lvert h\rvert}{h} = \lvert h\rvert.
$$

As $h \to 0$ from either side, $\lvert h\rvert \to 0$, so $f'(0) = 0$. For $\lvert x\rvert$ the right-hand and left-hand chords had gradients $1$ and $-1$, which disagree. Multiplying by $x$ flattens the corner: $f(x) = x^2$ for $x \ge 0$ and $-x^2$ for $x < 0$, and both pieces have gradient $0$ at the origin.
:::
:::

::: exercise The general quadratic {level=3}
Let $f(x) = ax^2 + bx + c$ with $a \ne 0$. Prove from first principles that $f'(x) = 2ax + b$, and deduce that the tangent to the parabola is horizontal exactly at $x = -\dfrac{b}{2a}$.
::: hint
Expand $f(x + h)$ and collect the terms that contain $h$.
:::
::: solution
$f(x + h) - f(x) = a(2xh + h^2) + bh$, so for $h \ne 0$

$$
\frac{f(x + h) - f(x)}{h} = 2ax + ah + b \to 2ax + b \quad \text{as } h \to 0.
$$

The tangent is horizontal when $f'(x) = 0$, that is $2ax + b = 0$, so $x = -\dfrac{b}{2a}$. This is the $x$-coordinate of the vertex found by completing the square in [[quadratics/completing-the-square]].
:::
:::

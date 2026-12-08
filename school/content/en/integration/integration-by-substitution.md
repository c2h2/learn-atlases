How would you find $\displaystyle\int 2x\bigl(x^2 + 1\bigr)^5\,dx$? Expanding $(x^2 + 1)^5$ would give six terms, then each would be multiplied by $2x$ and integrated — possible, but slow. And for $\displaystyle\int x\sqrt{x - 1}\,dx$ or $\displaystyle\int x^2e^{x^3}\,dx$ there is nothing to expand at all. The power rule of [[integration/antiderivatives]] cannot help, because these integrands are products of a composite function with something else.

Yet look at the first one again: $2x$ is exactly the derivative of the inside of the bracket, $x^2 + 1$. That is the fingerprint of the chain rule. Differentiating $\bigl(x^2 + 1\bigr)^6$ gives $6\bigl(x^2 + 1\bigr)^5 \times 2x$, so $\dfrac16\bigl(x^2 + 1\bigr)^6$ is the integral we want. This lesson turns that observation into a method, **integration by substitution**: the chain rule of [[differentiation/chain-product-quotient]] run backwards. It is the most widely used technique of integration.

## Reversing the chain rule

The chain rule says that $\dfrac{d}{dx}F\bigl(g(x)\bigr) = F'\bigl(g(x)\bigr)\,g'(x)$. Read backwards, it gives an integral.

::: theorem The reverse chain rule {#thm-reverse-chain}
If $F$ is an antiderivative of $f$ and $g$ is differentiable, then

$$
\int f\bigl(g(x)\bigr)\,g'(x)\,dx = F\bigl(g(x)\bigr) + c.
$$ {#eq-reverse-chain}
:::

::: proof
By the chain rule, $\dfrac{d}{dx}F\bigl(g(x)\bigr) = F'\bigl(g(x)\bigr)\,g'(x) = f\bigl(g(x)\bigr)\,g'(x)$. So $F\bigl(g(x)\bigr)$ is an antiderivative of the integrand, and by [[integration/antiderivatives#thm-constant]] every antiderivative is this plus a constant.
:::

To use it, look for a function $g(x)$ inside the integrand whose derivative $g'(x)$ also appears as a factor — or appears up to a constant multiple, which can be adjusted. Then integrate as if $g(x)$ were a single letter.

::: example Spotting the inner derivative {#ex-spot}
Find (a) $\displaystyle\int 2x\bigl(x^2 + 1\bigr)^5\,dx$, (b) $\displaystyle\int x^2e^{x^3}\,dx$ and (c) $\displaystyle\int \cos x\sin^2 x\,dx$.
::: solution
(a) The inner function is $g(x) = x^2 + 1$, and its derivative $2x$ is the other factor. The outer function is $u^5$, with antiderivative $\dfrac{u^6}{6}$. So

$$
\int 2x\bigl(x^2 + 1\bigr)^5\,dx = \frac{\bigl(x^2 + 1\bigr)^6}{6} + c.
$$

(b) The inner function is $x^3$, with derivative $3x^2$. We have $x^2$, which is $\tfrac13$ of $3x^2$, so

$$
\int x^2e^{x^3}\,dx = \frac13\int 3x^2e^{x^3}\,dx = \frac13e^{x^3} + c.
$$

(c) Write $\sin^2 x = (\sin x)^2$. The inner function is $\sin x$, whose derivative $\cos x$ is the other factor, and $u^2$ integrates to $\dfrac{u^3}{3}$:

$$
\int \cos x\sin^2 x\,dx = \frac{\sin^3 x}{3} + c.
$$

Check each by differentiating with the chain rule. In (b), $\dfrac{d}{dx}\left(\tfrac13e^{x^3}\right) = \tfrac13e^{x^3}\cdot 3x^2 = x^2e^{x^3}$.
:::
:::

::: warning Only constants can be adjusted
In (b) we fixed a missing factor $3$ by multiplying by $3$ inside and $\tfrac13$ outside. This works only for constants. You cannot fix a missing factor of $x$: $\displaystyle\int e^{x^2}\,dx$ is *not* $\dfrac{e^{x^2}}{2x} + c$, because $\dfrac{1}{2x}$ is not a constant and cannot be moved through the integral sign. (Differentiate $\dfrac{e^{x^2}}{2x}$ with the quotient rule to see that it fails.) In fact $e^{x^2}$ has no antiderivative that can be written with the standard functions.
:::

Two special cases are used so often that they deserve their own names. In the first, the inner function is linear, $g(x) = ax + b$, whose derivative is the constant $a$.

::: corollary Linear inner functions {#thm-linear-inner}
If $F$ is an antiderivative of $f$ and $a \ne 0$, then

$$
\int f(ax + b)\,dx = \frac1a F(ax + b) + c.
$$

For example, $\displaystyle\int (ax + b)^n\,dx = \frac{(ax + b)^{n+1}}{a(n + 1)} + c$ for $n \ne -1$.
:::

::: proof
$\displaystyle\int f(ax + b)\,dx = \frac1a\int f(ax + b)\cdot a\,dx = \frac1a F(ax + b) + c$ by [[#thm-reverse-chain]] with $g(x) = ax + b$ and $g'(x) = a$.
:::

So $\displaystyle\int (3x + 2)^4\,dx = \dfrac{(3x + 2)^5}{3 \times 5} + c = \dfrac{(3x + 2)^5}{15} + c$: raise the power, divide by the new power *and* by the coefficient of $x$.

In the second special case the outer function is $\dfrac1u$, whose antiderivative is $\ln\lvert u\rvert$.

::: corollary Derivative over function {#thm-log}
If $f$ is differentiable and $f(x) \ne 0$, then

$$
\int \frac{f'(x)}{f(x)}\,dx = \ln\bigl\lvert f(x)\bigr\rvert + c.
$$ {#eq-log}
:::

::: proof
This is [[#thm-reverse-chain]] with outer function $\dfrac1u$, whose antiderivative is $\ln\lvert u\rvert$ by [[integration/antiderivatives#thm-standard]], and inner function $g = f$.
:::

Whenever the top of a fraction is the derivative of the bottom (or a constant multiple of it), the integral is a logarithm. For instance $\displaystyle\int \frac{x}{x^2 + 4}\,dx = \frac12\int \frac{2x}{x^2 + 4}\,dx = \frac12\ln\bigl(x^2 + 4\bigr) + c$; no modulus is needed because $x^2 + 4 > 0$.

::: quiz
Which is $\displaystyle\int \frac{3x^2}{x^3 + 5}\,dx$ for $x^3 + 5 > 0$?
- [ ] $\dfrac{x^3}{\frac14x^4 + 5x} + c$
- [x] $\ln\bigl(x^3 + 5\bigr) + c$
- [ ] $3x^2\ln\bigl(x^3 + 5\bigr) + c$
- [ ] $\dfrac{1}{x^3 + 5} + c$
::: solution
The top, $3x^2$, is exactly the derivative of the bottom, $x^3 + 5$, so by [[#thm-log]] the integral is $\ln\bigl(x^3 + 5\bigr) + c$. The first option integrates the top and bottom separately, which is never allowed.
:::
:::

## The method of substitution

Spotting works when the integrand is exactly of the form $f\bigl(g(x)\bigr)g'(x)$. Often it is close but not quite, as in $\displaystyle\int x\sqrt{x - 1}\,dx$, where the inner function $x - 1$ has derivative $1$ but there is an extra factor $x$. The systematic method is to change the variable: introduce a new letter $u$ for the awkward part, and rewrite the whole integral in terms of $u$.

::: theorem Integration by substitution {#thm-subst}
Let $u = g(x)$, where $g$ is differentiable. Then

$$
\int f\bigl(g(x)\bigr)\,g'(x)\,dx = \int f(u)\,du,
$$ {#eq-subst}

where after integrating with respect to $u$ we substitute back $u = g(x)$.
:::

::: proof
If $F$ is an antiderivative of $f$, the right-hand side is $F(u) + c = F\bigl(g(x)\bigr) + c$, and by [[#thm-reverse-chain]] so is the left-hand side.
:::

In practice the rule is used through the shorthand $\dfrac{du}{dx} = g'(x)$, "so" $du = g'(x)\,dx$. Leibniz's notation lets us treat $du$ and $dx$ like quantities that can be multiplied across; [[#thm-subst]] is the guarantee that this always gives the right answer. The steps are:

1. Choose $u$, usually the inside of a bracket, a root or an exponent.
2. Find $\dfrac{du}{dx}$ and use it to replace $dx$ by an expression involving $du$.
3. Rewrite *everything* in terms of $u$, including any leftover $x$, using $u = g(x)$ rearranged.
4. Integrate with respect to $u$.
5. Substitute back to get an answer in terms of $x$.

::: example A leftover x {#ex-leftover}
Use the substitution $u = x - 1$ to find $\displaystyle\int x\sqrt{x - 1}\,dx$.
::: solution
With $u = x - 1$: $\dfrac{du}{dx} = 1$, so $dx = du$. The leftover $x$ is $u + 1$. So

$$
\int x\sqrt{x - 1}\,dx = \int (u + 1)u^{1/2}\,du = \int \bigl(u^{3/2} + u^{1/2}\bigr)\,du = \frac25u^{5/2} + \frac23u^{3/2} + c.
$$

Substituting back,

$$
\int x\sqrt{x - 1}\,dx = \frac25(x - 1)^{5/2} + \frac23(x - 1)^{3/2} + c.
$$

The point of the substitution was to move the awkward root onto a single letter, so that the rest became a sum of powers.
:::
:::

::: example Replacing dx {#ex-replace}
Use the substitution $u = x^2 + 4$ to find $\displaystyle\int \frac{x}{\sqrt{x^2 + 4}}\,dx$.
::: solution
$\dfrac{du}{dx} = 2x$, so $dx = \dfrac{du}{2x}$. Then

$$
\int \frac{x}{\sqrt{u}}\cdot\frac{du}{2x} = \frac12\int u^{-1/2}\,du = \frac12\cdot 2u^{1/2} + c = \sqrt{x^2 + 4} + c.
$$

The $x$ in the numerator cancelled with the $x$ in $\dfrac{du}{2x}$. If after replacing $dx$ some $x$ remains that does not cancel, express it in terms of $u$ as in [[#ex-leftover]]; if that is impossible, the substitution was a poor choice.
:::
:::

::: intuition Stretching the strips
A substitution changes the scale along the horizontal axis. In the integral $\displaystyle\int f(u)\,du$ each thin strip has width $du$; when we go back to $x$, the same strip has width $dx$, and the two are related by $du = g'(x)\,dx$ — the derivative $g'(x)$ is the local stretching factor. The factor $g'(x)$ in the integrand is exactly what compensates for the stretching, so the total area is unchanged. The figures in the next section show two regions with different shapes but the same area.
:::

## Definite integrals by substitution

For a definite integral there is a shortcut: instead of substituting back to $x$ at the end, change the limits to the corresponding values of $u$ at the start.

::: theorem Changing the limits {#thm-subst-def}
If $u = g(x)$, then

$$
\int_a^b f\bigl(g(x)\bigr)\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du.
$$ {#eq-subst-def}
:::

::: proof
Let $F$ be an antiderivative of $f$. By the fundamental theorem and [[#thm-reverse-chain]], the left-hand side is $F\bigl(g(b)\bigr) - F\bigl(g(a)\bigr)$. By the fundamental theorem, the right-hand side is also $F\bigl(g(b)\bigr) - F\bigl(g(a)\bigr)$.
:::

::: example New limits {#ex-limits}
Evaluate $\displaystyle\int_0^1 x\bigl(1 + x^2\bigr)^3\,dx$.
::: solution
Let $u = 1 + x^2$, so $\dfrac{du}{dx} = 2x$ and $x\,dx = \tfrac12\,du$.

**Limits:** when $x = 0$, $u = 1$; when $x = 1$, $u = 2$.

$$
\int_0^1 x\bigl(1 + x^2\bigr)^3\,dx = \int_1^2 \frac12u^3\,du = \left[\frac{u^4}{8}\right]_1^2 = \frac{16}{8} - \frac18 = \frac{15}{8}.
$$

There was no need to return to $x$: the new limits belong to the new variable.
:::
:::

::: widget plot
f: x(1 + x^2)^3
x: -0.3, 2.3
y: -0.5, 8.5
shade: 0, 1
caption: The region under $y = x(1 + x^2)^3$ from $x = 0$ to $x = 1$, the integral of [[#ex-limits]]. Compare it with the next figure: a different shape, but the same area $\tfrac{15}{8}$.
:::

::: widget plot
f: x^3/2
x: -0.3, 2.3
y: -0.5, 8.5
shade: 1, 2
caption: The region under $y = \tfrac12u^3$ from $u = 1$ to $u = 2$ (drawn with the horizontal variable called $x$). The substitution $u = 1 + x^2$ turns the region of the previous figure into this one, and both have area $\tfrac{15}{8}$.
:::

::: warning Change the limits or change back, never neither
After substituting in a definite integral, the old limits are values of $x$, not of $u$. Either change the limits to $u$-values, as in [[#ex-limits]], or substitute back to $x$ before using the original limits. The common mistake is to integrate in $u$ and then put the $x$-limits into the $u$-expression: in [[#ex-limits]] that would give $\left[\tfrac{u^4}{8}\right]_0^1 = \tfrac18$ instead of $\tfrac{15}{8}$. Also make sure every $x$ — including the one in $dx$ — has been replaced before integrating.
:::

::: example A substitution with a leftover x {#ex-definite-leftover}
Use the substitution $u = 2x - 1$ to evaluate $\displaystyle\int_1^5 \frac{x}{\sqrt{2x - 1}}\,dx$.
::: solution
$\dfrac{du}{dx} = 2$, so $dx = \tfrac12\,du$, and $x = \dfrac{u + 1}{2}$. Limits: $x = 1$ gives $u = 1$, and $x = 5$ gives $u = 9$. So

$$
\int_1^5 \frac{x}{\sqrt{2x - 1}}\,dx = \int_1^9 \frac{(u + 1)/2}{u^{1/2}}\cdot\frac12\,du = \frac14\int_1^9 \bigl(u^{1/2} + u^{-1/2}\bigr)\,du.
$$

Then

$$
\frac14\left[\frac23u^{3/2} + 2u^{1/2}\right]_1^9 = \frac14\left[(18 + 6) - \left(\frac23 + 2\right)\right] = \frac14\left(24 - \frac83\right) = \frac14\cdot\frac{64}{3} = \frac{16}{3}.
$$
:::
:::

::: remark Checking a definite integral without differentiating
An indefinite integral can always be checked by differentiating, but after a substitution with changed limits there is no antiderivative in $x$ left to check. Two quick tests catch most mistakes. First, **size**: if the integrand lies between $m$ and $M$ on an interval of length $L$, the integral must lie between $mL$ and $ML$. In [[#ex-definite-leftover]] the integrand $\dfrac{x}{\sqrt{2x - 1}}$ is $1$ at $x = 1$ and $\tfrac53$ at $x = 5$, and it never leaves the range from $1$ to $\tfrac53$ on that interval, so the answer must lie between $4$ and $\tfrac{20}{3}$; the value $\tfrac{16}{3} \approx 5.33$ passes. An answer of $\tfrac{16}{9}$, from forgetting the factor $\tfrac12$ in $dx$ somewhere, would fail at once. Second, **numbers**: a trapezium-rule estimate with a few strips, as in [[integration/area-between-curves]], should be close to the exact answer. Neither test proves the answer right, but both are quick and they catch the commonest slips — a lost constant factor, unchanged limits, or a sign error from limits that come out in reverse order.
:::

::: quiz
The substitution $u = x^2$ is used in $\displaystyle\int_1^3 x e^{x^2}\,dx$. What does the integral become?
- [ ] $\displaystyle\int_1^3 \tfrac12e^{u}\,du$
- [x] $\displaystyle\int_1^9 \tfrac12e^{u}\,du$
- [ ] $\displaystyle\int_1^9 2e^{u}\,du$
- [ ] $\displaystyle\int_1^9 xe^{u}\,du$
::: solution
$du = 2x\,dx$, so $x\,dx = \tfrac12\,du$. The limits $x = 1$ and $x = 3$ become $u = 1$ and $u = 9$. The integral is $\tfrac12\bigl[e^u\bigr]_1^9 = \tfrac12\bigl(e^9 - e\bigr)$. The first option forgets to change the upper limit; the last still contains $x$.
:::
:::

## Substitutions of the form x = g(u)

Sometimes it helps to substitute the other way round, writing $x$ as a function of a new variable. This is common with square roots of $a^2 - x^2$, where the identity $1 - \sin^2\theta = \cos^2\theta$ from [[trigonometry/trig-identities]] removes the root. The rule is the same — replace $dx$ by $\dfrac{dx}{d\theta}\,d\theta$ and change the limits — and the justification is [[#thm-subst-def]] read from right to left.

::: example The area of a quarter circle {#ex-circle}
Use the substitution $x = \sin\theta$ to show that $\displaystyle\int_0^1 \sqrt{1 - x^2}\,dx = \frac\pi4$.
::: solution
With $x = \sin\theta$, $\dfrac{dx}{d\theta} = \cos\theta$, so $dx = \cos\theta\,d\theta$. Limits: $x = 0$ gives $\theta = 0$, and $x = 1$ gives $\theta = \dfrac\pi2$. For $0 \le \theta \le \dfrac\pi2$, $\cos\theta \ge 0$, so $\sqrt{1 - \sin^2\theta} = \cos\theta$. Then

$$
\int_0^1 \sqrt{1 - x^2}\,dx = \int_0^{\pi/2} \cos\theta\cdot\cos\theta\,d\theta = \int_0^{\pi/2} \cos^2\theta\,d\theta.
$$

By the double-angle formula $\cos 2\theta = 2\cos^2\theta - 1$ from [[trigonometry/addition-formulae]], $\cos^2\theta = \tfrac12(1 + \cos 2\theta)$, and by [[#thm-linear-inner]] $\displaystyle\int\cos 2\theta\,d\theta = \tfrac12\sin 2\theta$. So

$$
\int_0^{\pi/2} \tfrac12(1 + \cos 2\theta)\,d\theta = \tfrac12\left[\theta + \tfrac12\sin 2\theta\right]_0^{\pi/2} = \tfrac12\left(\frac\pi2 + 0\right) - 0 = \frac\pi4.
$$

This is right: $y = \sqrt{1 - x^2}$ is the upper half of the unit circle, and the region from $x = 0$ to $x = 1$ is a quarter of a circle of radius $1$, with area $\tfrac14\pi \times 1^2$. Integration has proved the formula for the area of a circle.
:::
:::

A substitution can also remove a root that sits in a denominator. The idea is to let the new variable *be* the root, so that the root disappears and only powers and simple fractions remain.

::: example Getting rid of a root {#ex-root-sub}
Use the substitution $u = \sqrt x$ to evaluate $\displaystyle\int_0^4 \frac{1}{1 + \sqrt x}\,dx$.
::: solution
It is easiest to write the substitution as $x = u^2$ (with $u \ge 0$). Then $\dfrac{dx}{du} = 2u$, so $dx = 2u\,du$. The limits $x = 0$ and $x = 4$ become $u = 0$ and $u = 2$. So

$$
\int_0^4 \frac{1}{1 + \sqrt x}\,dx = \int_0^2 \frac{2u}{1 + u}\,du.
$$

The new integrand is a fraction whose top has the same degree as its bottom. Divide first: $\dfrac{2u}{1 + u} = \dfrac{2(1 + u) - 2}{1 + u} = 2 - \dfrac{2}{1 + u}$. Then

$$
\int_0^2 \left(2 - \frac{2}{1 + u}\right)du = \Bigl[2u - 2\ln(1 + u)\Bigr]_0^2 = (4 - 2\ln 3) - (0 - 2\ln 1) = 4 - 2\ln 3 \approx 1.80.
$$

A quick sanity check: on $[0, 4]$ the integrand falls from $1$ to $\tfrac13$, so the area must lie between $4 \times \tfrac13 \approx 1.33$ and $4 \times 1 = 4$. It does.
:::
:::

::: example An area by substitution {#ex-area}
Find the area of the region between the curve $y = 2xe^{-x^2}$, the $x$-axis and the line $x = 2$, and describe what happens to the area if the line $x = 2$ is moved further and further to the right.
::: solution
For $x \ge 0$ the curve is on or above the axis, so the area is $\displaystyle\int_0^2 2xe^{-x^2}\,dx$. Let $u = -x^2$; then $du = -2x\,dx$, so $2x\,dx = -du$, and the limits $x = 0, 2$ become $u = 0, -4$:

$$
\int_0^{-4} -e^{u}\,du = \int_{-4}^{0} e^{u}\,du = \bigl[e^u\bigr]_{-4}^{0} = 1 - e^{-4} \approx 0.982.
$$

With the line at $x = b$ instead, the same working gives an area of $1 - e^{-b^2}$. As $b$ grows, $e^{-b^2}$ shrinks rapidly to $0$, so the area approaches $1$ but never exceeds it. The infinitely long region under the whole right-hand half of the curve has area exactly $1$, an improper integral of the kind met in [[integration/definite-integrals]].
:::
:::

::: quiz
Which substitution turns $\displaystyle\int \frac{e^x}{\bigl(1 + e^x\bigr)^2}\,dx$ into an integral of a single power?
- [x] $u = 1 + e^x$
- [ ] $u = e^{2x}$
- [ ] $u = x^2$
- [ ] $u = \bigl(1 + e^x\bigr)^2$
::: solution
With $u = 1 + e^x$, $du = e^x\,dx$, which is exactly the numerator. The integral becomes $\displaystyle\int u^{-2}\,du = -u^{-1} + c = -\frac{1}{1 + e^x} + c$. The inner function of the bracket is the natural choice, and its derivative appears as a factor.
:::
:::

### Different-looking answers

Two people can integrate the same function correctly and get answers that look different. Since any two antiderivatives differ by a constant ([[integration/antiderivatives#thm-constant]]), the answers must differ by a constant — and that is a good way to test whether two answers are both right.

::: example Two substitutions, two answers {#ex-two-answers}
Find $\displaystyle\int \sin x\cos x\,dx$ using (a) $u = \sin x$ and (b) $u = \cos x$, and explain why the answers are both correct.
::: solution
(a) $du = \cos x\,dx$, so the integral is $\displaystyle\int u\,du = \frac{u^2}{2} + c = \frac12\sin^2 x + c$.

(b) $du = -\sin x\,dx$, so the integral is $\displaystyle\int -u\,du = -\frac{u^2}{2} + c = -\frac12\cos^2 x + c$.

The two answers differ by $\tfrac12\sin^2 x - \left(-\tfrac12\cos^2 x\right) = \tfrac12\bigl(\sin^2 x + \cos^2 x\bigr) = \tfrac12$, a constant. So they are members of the same family of antiderivatives, with different values of $c$. A third route, writing $\sin x\cos x = \tfrac12\sin 2x$, gives $-\tfrac14\cos 2x + c$, which differs from (a) by the constant $-\tfrac14$, because $\cos 2x = 1 - 2\sin^2 x$. In a definite integral all three give the same number, since the constants cancel.
:::
:::

::: remark Choosing a substitution
There is no rule that always works, but some patterns help. If the derivative of an inner function appears as a factor, use $u = $ the inner function. If there is a root of a linear expression, $\sqrt{ax + b}$, try $u = ax + b$ (or $u = \sqrt{ax + b}$). If there is $\sqrt{a^2 - x^2}$, try $x = a\sin\theta$. In exams the substitution is often given; then the work is in carrying it out carefully. If a substitution makes the integral worse, abandon it and try another — there is no penalty for a false start on rough paper.
:::

::: application Probability and the bell curve
In statistics, probabilities for a continuous quantity are areas under a curve. Moving from a normal distribution with mean $\mu$ and standard deviation $\sigma$ to the standard normal distribution is the substitution $z = \dfrac{x - \mu}{\sigma}$: it stretches and shifts the horizontal axis, and the factor $\dfrac{dz}{dx} = \dfrac1\sigma$ keeps the areas the same. This is why a single table, or a single calculator function, gives probabilities for every normal distribution, as in [[statistical-inference/normal-distribution]].
:::

::: history
Substitution is the method where Leibniz's notation shows its strength. Writing $du = g'(x)\,dx$, as if $du$ and $dx$ were tiny quantities that could be multiplied and divided, makes changing the variable almost automatic, and the method was in use from the first years of the calculus in the 1680s and 1690s. Leibniz chose his notation with great care precisely so that it would do such work for the user. The justification in terms of limits, which shows that the manipulation is always valid, came only in the nineteenth century, with Cauchy's careful treatment of integrals. Newton, who wrote rates of change with dots over letters, had no such convenient symbol for the change of variable, and British mathematicians who kept to his notation through the eighteenth century are often said to have fallen behind their colleagues on the continent for that reason. A good notation, as this chapter shows, is not just a way of writing things down: it can make a hard step easy to remember and easy to carry out.
:::

## Where this leads

Substitution reverses the chain rule; [[integration/integration-by-parts]] reverses the product rule. Together with the standard integrals collected in [[integration/standard-integrals]] — where [[#thm-linear-inner]] and [[#thm-log]] do much of the work — they cover almost every integral at this level. Substitution also appears in [[integration/differential-equations]], whenever an equation has to be rearranged before it can be integrated.

::: summary
- Reverse chain rule: $\displaystyle\int f\bigl(g(x)\bigr)g'(x)\,dx = F\bigl(g(x)\bigr) + c$; look for an inner function whose derivative is a factor. Only constant factors can be adjusted.
- $\displaystyle\int f(ax + b)\,dx = \tfrac1aF(ax + b) + c$, and $\displaystyle\int\frac{f'(x)}{f(x)}\,dx = \ln\lvert f(x)\rvert + c$.
- Substitution: put $u = g(x)$, replace $dx$ using $\dfrac{du}{dx}$, write every $x$ in terms of $u$, integrate, then substitute back.
- For definite integrals, change the limits to values of $u$ and do not return to $x$.
- Substituting $x = g(\theta)$, such as $x = \sin\theta$ for $\sqrt{1 - x^2}$, works the same way.
- Check an indefinite integral by differentiating it.
:::

## Exercises

::: exercise A linear inner function {level=1}
Find $\displaystyle\int (4x - 3)^5\,dx$.
::: solution
By [[#thm-linear-inner]], $\displaystyle\int (4x - 3)^5\,dx = \frac{(4x - 3)^6}{4 \times 6} + c = \frac{(4x - 3)^6}{24} + c$.
:::
:::

::: exercise Spot the derivative {level=1}
Find $\displaystyle\int 3x^2\bigl(x^3 + 2\bigr)^4\,dx$.
::: solution
The factor $3x^2$ is the derivative of $x^3 + 2$, so the integral is $\dfrac{\bigl(x^3 + 2\bigr)^5}{5} + c$.
:::
:::

::: exercise A logarithm {level=1 check="ln(5)/2"}
Evaluate $\displaystyle\int_0^2 \frac{x}{x^2 + 1}\,dx$, giving an exact answer.
::: solution
The top is half the derivative of the bottom, so

$$
\int_0^2 \frac{x}{x^2 + 1}\,dx = \frac12\Bigl[\ln\bigl(x^2 + 1\bigr)\Bigr]_0^2 = \frac12(\ln 5 - \ln 1) = \frac12\ln 5.
$$
:::
:::

::: exercise A leftover x {level=2}
Use the substitution $u = x + 2$ to find $\displaystyle\int x(x + 2)^5\,dx$.
::: solution
$dx = du$ and $x = u - 2$, so

$$
\int (u - 2)u^5\,du = \int \bigl(u^6 - 2u^5\bigr)\,du = \frac{u^7}{7} - \frac{u^6}{3} + c = \frac{(x + 2)^7}{7} - \frac{(x + 2)^6}{3} + c.
$$
:::
:::

::: exercise A definite integral with a root {level=2 check="116/15"}
Use the substitution $u = x + 1$ to evaluate $\displaystyle\int_0^3 x\sqrt{x + 1}\,dx$.
::: solution
$dx = du$, $x = u - 1$, and the limits become $u = 1$ and $u = 4$:

$$
\int_1^4 (u - 1)u^{1/2}\,du = \left[\frac25u^{5/2} - \frac23u^{3/2}\right]_1^4 = \left(\frac{64}{5} - \frac{16}{3}\right) - \left(\frac25 - \frac23\right) = \frac{62}{5} - \frac{14}{3} = \frac{116}{15}.
$$
:::
:::

::: exercise A trigonometric substitution {level=2 check="1/4"}
Evaluate $\displaystyle\int_0^{\pi/2} \sin x\cos^3 x\,dx$.
::: solution
Let $u = \cos x$, so $du = -\sin x\,dx$. The limits $x = 0$ and $x = \tfrac\pi2$ become $u = 1$ and $u = 0$:

$$
\int_1^0 -u^3\,du = \int_0^1 u^3\,du = \frac14,
$$

using rule 2 of [[integration/definite-integrals#thm-props]] to swap the limits and remove the minus sign.
:::
:::

::: exercise A logarithm inside {level=2 check="1/3"}
Use the substitution $u = \ln x$ to evaluate $\displaystyle\int_1^e \frac{(\ln x)^2}{x}\,dx$.
::: solution
$\dfrac{du}{dx} = \dfrac1x$, so $\dfrac{dx}{x} = du$. The limits $x = 1$ and $x = e$ become $u = 0$ and $u = 1$:

$$
\int_0^1 u^2\,du = \frac13.
$$
:::
:::

::: exercise An odd power and a root {level=3 check="2/15"}
Use the substitution $u = 1 - x^2$ to evaluate $\displaystyle\int_0^1 x^3\sqrt{1 - x^2}\,dx$.
::: hint
Write $x^3\,dx = x^2 \cdot x\,dx$. Then $x\,dx = -\tfrac12\,du$ and $x^2 = 1 - u$.
:::
::: solution
$du = -2x\,dx$, so $x\,dx = -\tfrac12\,du$, and $x^2 = 1 - u$. The limits $x = 0$ and $x = 1$ become $u = 1$ and $u = 0$:

$$
\int_1^0 (1 - u)u^{1/2}\left(-\tfrac12\right)du = \frac12\int_0^1 \bigl(u^{1/2} - u^{3/2}\bigr)\,du = \frac12\left(\frac23 - \frac25\right) = \frac12\cdot\frac{4}{15} = \frac{2}{15}.
$$
:::
:::

::: exercise Reflecting the interval {level=3 check="1/110"}
Use the substitution $u = 1 - x$ to show that $\displaystyle\int_0^1 x(1 - x)^9\,dx = \int_0^1 (1 - u)u^9\,du$, and hence evaluate it.
::: hint
Expanding $(1 - x)^9$ would take a long time. After the substitution only two terms remain.
:::
::: solution
With $u = 1 - x$: $dx = -du$, $x = 1 - u$, and the limits $x = 0, 1$ become $u = 1, 0$. So

$$
\int_0^1 x(1 - x)^9\,dx = \int_1^0 (1 - u)u^9(-du) = \int_0^1 \bigl(u^9 - u^{10}\bigr)\,du = \frac{1}{10} - \frac{1}{11} = \frac{1}{110}.
$$
:::
:::

::: exercise The area of a circle {level=3 check="pi"}
Use the substitution $x = 2\sin\theta$ to evaluate $\displaystyle\int_0^2 \sqrt{4 - x^2}\,dx$, and explain the answer geometrically.
::: hint
$\sqrt{4 - 4\sin^2\theta} = 2\cos\theta$ for $0 \le \theta \le \tfrac\pi2$. Then use $\cos^2\theta = \tfrac12(1 + \cos 2\theta)$ as in [[#ex-circle]].
:::
::: solution
$dx = 2\cos\theta\,d\theta$; the limits $x = 0, 2$ become $\theta = 0, \tfrac\pi2$. So

$$
\int_0^{\pi/2} 2\cos\theta\cdot 2\cos\theta\,d\theta = 4\int_0^{\pi/2}\cos^2\theta\,d\theta = 2\left[\theta + \tfrac12\sin 2\theta\right]_0^{\pi/2} = 2\cdot\frac\pi2 = \pi.
$$

The curve $y = \sqrt{4 - x^2}$ is the upper half of the circle of radius $2$ centred at the origin, and the region is a quarter of that circle, with area $\tfrac14\pi \cdot 2^2 = \pi$.
:::
:::

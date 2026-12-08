Try to integrate $x e^x$. There is no bracket to expand and no inner function whose derivative appears as a factor, so neither the power rule nor [[integration/integration-by-substitution]] helps. The same is true of $x\sin x$, $x^2e^{x}$ and $x\ln x$: each is a product of two quite different kinds of function. And what about $\ln x$ on its own? We know its derivative, $\dfrac1x$, but not yet its integral.

Products are handled by the **product rule** when we differentiate, so it is natural to turn that rule round. The result, **integration by parts**, does not finish the job in one step. Instead it trades one integral for another — and if the trade is made well, the new integral is easier than the old one. This lesson proves the formula, shows how to choose the parts so that the trade is a good one, and uses it to integrate $\ln x$, products of powers with exponentials and trigonometric functions, and even products in which the original integral comes back. As always in integration, every answer can be checked by differentiating it, and with parts that check is especially worthwhile, because the method involves several steps and several minus signs where a slip can creep in.

## Reversing the product rule

::: theorem Integration by parts {#thm-parts}
If $u$ and $v$ are differentiable functions of $x$, then

$$
\int u\frac{dv}{dx}\,dx = uv - \int v\frac{du}{dx}\,dx.
$$ {#eq-parts}
:::

::: proof
By the product rule from [[differentiation/chain-product-quotient]],

$$
\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}.
$$

Integrate both sides with respect to $x$. The left-hand side integrates back to $uv$ (an antiderivative of a derivative is the function itself, up to a constant), so

$$
uv = \int u\frac{dv}{dx}\,dx + \int v\frac{du}{dx}\,dx.
$$

Rearranging gives [[#eq-parts]]. The constants of integration can be absorbed into the remaining indefinite integral and written as a single $c$ at the end.
:::

::: intuition Two pieces of a rectangle
Suppose $u$ and $v$ both increase as $x$ runs from $a$ to $b$, and plot the points $(u, v)$ as a curve in a plane with a $u$-axis and a $v$-axis. The big rectangle from the origin to the final point $\bigl(u(b), v(b)\bigr)$ has area $u(b)v(b)$; the small one to the starting point has area $u(a)v(a)$. The L-shaped difference between them is cut by the curve into two pieces: one between the curve and the $v$-axis, of area $\displaystyle\int u\,dv$, and one between the curve and the $u$-axis, of area $\displaystyle\int v\,du$. So the two integrals add up to $\bigl[uv\bigr]_a^b$, which is integration by parts. If one of the two pieces is hard to measure, the formula lets us measure the other piece and subtract it from the difference of the rectangles.
:::

To use the formula, split the integrand into two factors: one is called $u$, and we will **differentiate** it; the other is called $\dfrac{dv}{dx}$, and we will **integrate** it to get $v$. The formula then replaces the original integral by $uv$ minus a new integral, $\displaystyle\int v\dfrac{du}{dx}\,dx$. The whole art lies in choosing the split so that this new integral is simpler.

::: example A power times an exponential {#ex-xex}
Find $\displaystyle\int xe^x\,dx$.
::: solution
Let $u = x$, so that differentiating makes it simpler: $\dfrac{du}{dx} = 1$. Let $\dfrac{dv}{dx} = e^x$, so $v = e^x$. By [[#eq-parts]],

$$
\int xe^x\,dx = xe^x - \int e^x \cdot 1\,dx = xe^x - e^x + c = (x - 1)e^x + c.
$$

Check with the product rule: $\dfrac{d}{dx}\bigl[(x - 1)e^x\bigr] = e^x + (x - 1)e^x = xe^x$.
:::
:::

What if we had chosen the other way round, $u = e^x$ and $\dfrac{dv}{dx} = x$? Then $v = \dfrac{x^2}{2}$ and the formula gives $\dfrac{x^2}{2}e^x - \displaystyle\int\dfrac{x^2}{2}e^x\,dx$. The new integral is *harder* than the original: the power of $x$ went up instead of down. The formula is still true, but it has led us backwards.

::: warning Choosing u the wrong way round
Integration by parts always produces a correct equation, but only a good choice produces progress. Choose $u$ to be the factor that becomes simpler when differentiated (a power of $x$ loses a degree; $\ln x$ becomes $\dfrac1x$) and $\dfrac{dv}{dx}$ to be a factor you can integrate without making it worse ($e^x$, $\sin x$, $\cos x$ stay the same kind of function). If the new integral looks harder than the one you started with, go back and swap.
:::

::: example A power times a cosine {#ex-xcos}
Find $\displaystyle\int x\cos x\,dx$.
::: solution
Let $u = x$, $\dfrac{dv}{dx} = \cos x$. Then $\dfrac{du}{dx} = 1$ and $v = \sin x$. So

$$
\int x\cos x\,dx = x\sin x - \int \sin x\,dx = x\sin x - (-\cos x) + c = x\sin x + \cos x + c.
$$

Watch the two minus signs: the formula subtracts the new integral, and the integral of $\sin x$ is $-\cos x$, so the result has a plus sign. Check: $\dfrac{d}{dx}(x\sin x + \cos x) = \sin x + x\cos x - \sin x = x\cos x$.
:::
:::

::: quiz
To find $\displaystyle\int x\sin 3x\,dx$ by parts, which choice is best?
- [x] $u = x$, $\dfrac{dv}{dx} = \sin 3x$
- [ ] $u = \sin 3x$, $\dfrac{dv}{dx} = x$
- [ ] $u = x\sin 3x$, $\dfrac{dv}{dx} = 1$
- [ ] Parts cannot be used here
::: solution
Differentiating $x$ gives $1$, which makes the new integral simpler, and $\sin 3x$ integrates to $-\tfrac13\cos 3x$ without difficulty. The integral becomes $-\tfrac13x\cos 3x + \tfrac13\displaystyle\int\cos 3x\,dx = -\tfrac13x\cos 3x + \tfrac19\sin 3x + c$. The second choice raises the power of $x$.
:::
:::

## Integrating ln x

The logarithm is the classic case where the trick is to see a product where there seems to be none. Write $\ln x = \ln x \times 1$.

::: theorem The integral of ln x {#thm-ln}
For $x > 0$,

$$
\int \ln x\,dx = x\ln x - x + c.
$$ {#eq-lnx}
:::

::: proof
Let $u = \ln x$ and $\dfrac{dv}{dx} = 1$. Then $\dfrac{du}{dx} = \dfrac1x$ and $v = x$. By [[#eq-parts]],

$$
\int \ln x\,dx = x\ln x - \int x\cdot\frac1x\,dx = x\ln x - \int 1\,dx = x\ln x - x + c.
$$

As a check, $\dfrac{d}{dx}(x\ln x - x) = \ln x + x\cdot\dfrac1x - 1 = \ln x$.
:::

The logarithm must be $u$, not $\dfrac{dv}{dx}$: we do not yet know how to integrate $\ln x$ (that is the question), but we can certainly differentiate it, and differentiating turns it into the much friendlier $\dfrac1x$. The same idea works whenever $\ln x$ is multiplied by a power of $x$.

::: example A power times a logarithm {#ex-xlnx}
Evaluate $\displaystyle\int_1^e x\ln x\,dx$.
::: solution
Let $u = \ln x$ and $\dfrac{dv}{dx} = x$, so $\dfrac{du}{dx} = \dfrac1x$ and $v = \dfrac{x^2}{2}$. Then

$$
\int x\ln x\,dx = \frac{x^2}{2}\ln x - \int \frac{x^2}{2}\cdot\frac1x\,dx = \frac{x^2}{2}\ln x - \frac{x^2}{4} + c.
$$

Using $\ln e = 1$ and $\ln 1 = 0$,

$$
\int_1^e x\ln x\,dx = \left(\frac{e^2}{2} - \frac{e^2}{4}\right) - \left(0 - \frac14\right) = \frac{e^2}{4} + \frac14 = \frac{e^2 + 1}{4} \approx 2.10.
$$

Here the power $x$ is the factor we integrate, against the usual advice, because the alternative would require integrating $\ln x$ times something.
:::
:::

::: widget plot
f: x ln(x) - x; ln(x)
x: 0.05, 5
y: -2, 4
labels: y = x\ln x - x; y = \ln x
tangent: 2
caption: The antiderivative $x\ln x - x$ and the function $\ln x$ itself. Drag the tangent along the first curve and compare its gradient with the height of the second: they are always equal. The antiderivative has a minimum at $x = 1$, where $\ln x$ changes sign, and it is increasing for $x > 1$, where $\ln x > 0$.
:::

### A rough order of preference

A memory aid that works for almost every school integral is to choose $u$ as the first type of function in this list that appears in the integrand:

1. **L**ogarithms, such as $\ln x$;
2. **A**lgebraic functions, such as $x$, $x^2$, $\sqrt x$;
3. **T**rigonometric and **E**xponential functions, such as $\sin x$, $\cos x$, $e^{x}$.

The function earlier in the list becomes simpler when differentiated; the one later in the list is easy to integrate. This is a guide, not a law, and the integral of $\ln x$ itself, where the "other factor" is $1$, shows that it can be applied to hidden products too.

There are exceptions, and they are worth recognising. In $\displaystyle\int x^3e^{x^2}\,dx$ the guide says $u = x^3$, but $e^{x^2}$ cannot be integrated on its own. The way out is to split the product differently: $x^3e^{x^2} = x^2 \cdot xe^{x^2}$. Now take $u = x^2$ and $\dfrac{dv}{dx} = xe^{x^2}$, which *can* be integrated by the reverse chain rule, giving $v = \tfrac12e^{x^2}$. Then

$$
\int x^3e^{x^2}\,dx = \tfrac12x^2e^{x^2} - \int xe^{x^2}\,dx = \tfrac12x^2e^{x^2} - \tfrac12e^{x^2} + c = \tfrac12\bigl(x^2 - 1\bigr)e^{x^2} + c.
$$

The lesson is that the two "parts" do not have to be the obvious factors. Any split works as long as the piece called $\dfrac{dv}{dx}$ can be integrated and the resulting integral is easier than the original.

::: quiz
Which is $\displaystyle\int 2x\ln x\,dx$?
- [ ] $x^2\ln x + c$
- [x] $x^2\ln x - \dfrac{x^2}{2} + c$
- [ ] $2\ln x - 2x + c$
- [ ] $x^2\bigl(x\ln x - x\bigr) + c$
::: solution
Take $u = \ln x$, $\dfrac{dv}{dx} = 2x$, so $v = x^2$: the integral is $x^2\ln x - \displaystyle\int x^2\cdot\frac1x\,dx = x^2\ln x - \frac{x^2}{2} + c$. The first option forgets the second integral; the last integrates the two factors separately and multiplies, which is never allowed.
:::
:::

## Definite integrals by parts

For a definite integral, the $uv$ part is evaluated between the limits, just like any other antiderivative.

::: theorem Parts with limits {#thm-parts-def}
$$
\int_a^b u\frac{dv}{dx}\,dx = \Bigl[uv\Bigr]_a^b - \int_a^b v\frac{du}{dx}\,dx.
$$
:::

::: proof
By the fundamental theorem, $\displaystyle\int_a^b \frac{d}{dx}(uv)\,dx = \bigl[uv\bigr]_a^b$. Integrating the product rule from $a$ to $b$ therefore gives $\bigl[uv\bigr]_a^b = \displaystyle\int_a^b u\frac{dv}{dx}\,dx + \int_a^b v\frac{du}{dx}\,dx$, and rearranging proves the result.
:::

::: example The area under one arch {#ex-xsin}
Find the area of the region between the curve $y = x\sin x$ and the $x$-axis for $0 \le x \le \pi$.
::: solution
On $[0, \pi]$ both $x$ and $\sin x$ are non-negative, so the curve is on or above the axis and the area is $\displaystyle\int_0^\pi x\sin x\,dx$. Let $u = x$, $\dfrac{dv}{dx} = \sin x$, so $\dfrac{du}{dx} = 1$, $v = -\cos x$:

$$
\int_0^\pi x\sin x\,dx = \Bigl[-x\cos x\Bigr]_0^\pi + \int_0^\pi \cos x\,dx = \bigl(-\pi\cos\pi - 0\bigr) + \Bigl[\sin x\Bigr]_0^\pi = \pi + 0 = \pi.
$$

A neat answer: the area is exactly $\pi$.
:::
:::

::: widget plot
f: x*sin(x)
x: -0.5, 7
y: -5, 2.5
shade: 0, pi
caption: The region of [[#ex-xsin]] has area exactly $\pi$. The next arch, from $\pi$ to $2\pi$, lies below the axis; integration by parts shows its area is $3\pi$, and in general the $k$th arch has area $(2k - 1)\pi$.
:::

::: example Parts twice {#ex-twice}
Evaluate $\displaystyle\int_0^1 x^2e^x\,dx$.
::: solution
Let $u = x^2$ and $\dfrac{dv}{dx} = e^x$, so $\dfrac{du}{dx} = 2x$ and $v = e^x$:

$$
\int_0^1 x^2e^x\,dx = \Bigl[x^2e^x\Bigr]_0^1 - \int_0^1 2xe^x\,dx = e - 2\int_0^1 xe^x\,dx.
$$

The new integral still contains a product, but the power of $x$ has dropped from $2$ to $1$. Apply parts again, as in [[#ex-xex]]: $\displaystyle\int_0^1 xe^x\,dx = \Bigl[(x - 1)e^x\Bigr]_0^1 = 0 - (-1) = 1$. So

$$
\int_0^1 x^2e^x\,dx = e - 2 \times 1 = e - 2 \approx 0.718.
$$

In general, $x^n$ times an exponential or a sine or cosine needs parts $n$ times, each application lowering the power by one.
:::
:::

::: warning Keep the brackets with the minus sign
The formula subtracts a whole integral. When that integral is itself worked out by parts, its result must go in brackets: $e - 2\bigl[\,\ldots\,\bigr]$. Losing the brackets changes the sign of later terms, and this is the most frequent error in repeated integration by parts. Writing each application on its own line, with the result of the inner integral copied into brackets, avoids it.
:::

::: example A particle that slows down {#ex-particle}
A small robot moves along a straight track. Its velocity after $t$ seconds is $v = te^{-t/2}$ m/s. Find the distance it travels in the first $4$ seconds, giving an exact answer and a decimal.
::: solution
For $t > 0$ both factors are positive, so the robot never moves backwards and the distance is $\displaystyle\int_0^4 te^{-t/2}\,dt$.

Let $u = t$ and $\dfrac{dv}{dt} = e^{-t/2}$. Then $\dfrac{du}{dt} = 1$ and $v = -2e^{-t/2}$ (integrating $e^{-t/2}$ divides by the coefficient $-\tfrac12$). By [[#thm-parts-def]],

$$
\int_0^4 te^{-t/2}\,dt = \Bigl[-2te^{-t/2}\Bigr]_0^4 + 2\int_0^4 e^{-t/2}\,dt = -8e^{-2} + 2\Bigl[-2e^{-t/2}\Bigr]_0^4 = -8e^{-2} - 4e^{-2} + 4.
$$

So the distance is $4 - 12e^{-2} \approx 2.38$ m.

The velocity rises at first, because of the factor $t$, and then dies away, because of the factor $e^{-t/2}$; it is largest at $t = 2$, where it is $2e^{-1} \approx 0.74$ m/s. Even if the robot ran for ever, the distance would never exceed $4$ m, since the term $-12e^{-2}$ becomes $-2(T + 2)e^{-T/2}$ at time $T$, which tends to $0$.
:::
:::

### Parts or substitution?

Some products can be integrated in more than one way. When both methods work, they must give answers that differ by at most a constant, and comparing them is a good exercise in algebra.

::: example The same integral two ways {#ex-two-ways}
Find $\displaystyle\int x\sqrt{x + 1}\,dx$ (a) by parts and (b) by the substitution $w = x + 1$, and show that the answers agree.
::: solution
(a) Let $u = x$ and $\dfrac{dv}{dx} = (x + 1)^{1/2}$, so $\dfrac{du}{dx} = 1$ and $v = \tfrac23(x + 1)^{3/2}$. Then

$$
\int x\sqrt{x + 1}\,dx = \tfrac23x(x + 1)^{3/2} - \tfrac23\int (x + 1)^{3/2}\,dx = \tfrac23x(x + 1)^{3/2} - \tfrac4{15}(x + 1)^{5/2} + c.
$$

(b) With $w = x + 1$, $dx = dw$ and $x = w - 1$:

$$
\int (w - 1)w^{1/2}\,dw = \tfrac25w^{5/2} - \tfrac23w^{3/2} + c = \tfrac25(x + 1)^{5/2} - \tfrac23(x + 1)^{3/2} + c.
$$

To compare, write the answer to (a) in terms of $w$, using $x = w - 1$:

$$
\tfrac23(w - 1)w^{3/2} - \tfrac4{15}w^{5/2} = \left(\tfrac23 - \tfrac4{15}\right)w^{5/2} - \tfrac23w^{3/2} = \tfrac25w^{5/2} - \tfrac23w^{3/2}.
$$

The two answers are identical. Here the substitution is a little quicker, because it needs no second integral; in exams, when a method is specified you must use it, and otherwise either earns full marks.
:::
:::

::: remark A table for repeated parts
When $u$ is a polynomial that eventually differentiates to zero, repeated integration by parts can be organised in a table. Write $u$ and its successive derivatives in one column, $\dfrac{dv}{dx}$ and its successive integrals in another, then multiply diagonally with alternating signs $+,\ -,\ +,\ \ldots$ until the derivatives reach zero. For $\displaystyle\int x^2e^x\,dx$ the derivatives are $x^2,\ 2x,\ 2,\ 0$ and the integrals are $e^x,\ e^x,\ e^x$, giving $x^2e^x - 2xe^x + 2e^x + c$. This is nothing new — just [[#eq-parts]] applied several times with the bookkeeping done in advance — and it is worth checking against [[#ex-twice]], which gives the same function between the limits $0$ and $1$. Use it only once you are confident with the formula itself, because the table hides the reason for each sign.
:::

## When the integral comes back

Exponentials and sines never get simpler under differentiation or integration: they only cycle. Applying parts twice to $e^x\sin x$ seems to go round in a circle, but the circle can be closed with algebra.

::: example A product that reappears {#ex-cyclic}
Find $\displaystyle\int e^x\sin x\,dx$.
::: solution
Call the integral $I$. Let $u = \sin x$, $\dfrac{dv}{dx} = e^x$, so $\dfrac{du}{dx} = \cos x$ and $v = e^x$:

$$
I = e^x\sin x - \int e^x\cos x\,dx.
$$

Apply parts again to the new integral with $u = \cos x$, $\dfrac{dv}{dx} = e^x$, so $\dfrac{du}{dx} = -\sin x$, $v = e^x$:

$$
\int e^x\cos x\,dx = e^x\cos x - \int e^x(-\sin x)\,dx = e^x\cos x + I.
$$

Substitute back:

$$
I = e^x\sin x - \bigl(e^x\cos x + I\bigr) = e^x\sin x - e^x\cos x - I.
$$

The original integral has reappeared, with a minus sign. Solve for $I$: $2I = e^x(\sin x - \cos x)$, so

$$
\int e^x\sin x\,dx = \frac12e^x(\sin x - \cos x) + c.
$$

Check: $\dfrac{d}{dx}\left[\tfrac12e^x(\sin x - \cos x)\right] = \tfrac12e^x(\sin x - \cos x) + \tfrac12e^x(\cos x + \sin x) = e^x\sin x$. Both times we chose the trigonometric function as $u$; switching to $u = e^x$ in the second step would undo the first step and lead back to $I = I$.
:::
:::

::: quiz
Which integrals need integration by parts (rather than a substitution or a standard result)?
- [x] $\displaystyle\int x e^{2x}\,dx$
- [ ] $\displaystyle\int x e^{x^2}\,dx$
- [x] $\displaystyle\int x^3\ln x\,dx$
- [ ] $\displaystyle\int \frac{\ln x}{x}\,dx$
::: solution
In $\displaystyle\int xe^{x^2}\,dx$ the factor $x$ is half the derivative of the inner function $x^2$, so the reverse chain rule gives $\tfrac12e^{x^2} + c$. In $\displaystyle\int\frac{\ln x}{x}\,dx$, $\dfrac1x$ is the derivative of $\ln x$, so it is $\tfrac12(\ln x)^2 + c$. The other two are products of unrelated functions and need parts. Always look for a substitution first: it is usually quicker when it works.
:::
:::

::: remark When parts does not help
Integration by parts is not a universal key. For $\displaystyle\int \frac{e^x}{x}\,dx$, taking $u = \dfrac1x$ and $\dfrac{dv}{dx} = e^x$ gives $\dfrac{e^x}{x} + \displaystyle\int\frac{e^x}{x^2}\,dx$, which is worse, and the other choice, $u = e^x$ with $\dfrac{dv}{dx} = \dfrac1x$, leads to $\displaystyle\int e^x\ln\lvert x\rvert\,dx$, which is no better. In fact $\dfrac{e^x}{x}$, like $e^{-x^2}$ and $\dfrac{\sin x}{x}$, has no antiderivative made from the standard functions at all, and no amount of cleverness will find one. Such integrals are evaluated numerically, for example with the trapezium rule of [[integration/area-between-curves]], or given names of their own at university. A useful habit: if two or three sensible attempts make the integral more complicated each time, step back and ask whether a different method, or a numerical estimate, is what is needed.
:::

::: application Moments and averages
Integrals of the form $\displaystyle\int x f(x)\,dx$ appear wherever an average position is needed: the centre of mass of a rod whose density varies along it, or the mean of a continuous probability distribution. When $f$ is exponential or trigonometric, integration by parts is the tool. For example, if the time until a component fails has probability density $\lambda e^{-\lambda t}$ for $t \ge 0$, its mean lifetime is $\displaystyle\int_0^\infty t\lambda e^{-\lambda t}\,dt$; parts gives exactly $\dfrac1\lambda$. This is why a component that fails at an average rate of $0.1$ per year lasts $10$ years on average.
:::

::: history
In Leibniz's notation the product rule reads $d(uv) = u\,dv + v\,du$, and he published it in this form in 1684. Integrating both sides at once gives $\displaystyle\int u\,dv = uv - \int v\,du$, the compact form in which integration by parts is still often written. The method became a standard tool in the eighteenth century; repeated integration by parts, as in [[#ex-twice]], leads to the remainder term in Taylor's theorem, which estimates how accurately a polynomial approximates a function.
:::

## Where this leads

Integration by parts completes the pair of methods that reverse the main rules of differentiation: substitution undoes the chain rule, parts undoes the product rule. The table of results grows further in [[integration/standard-integrals]], and all of these methods are used to solve the differential equations of [[integration/differential-equations]]. At university, integration by parts is everywhere: it gives reduction formulae, Taylor's theorem with remainder, and the key step in Fourier series and in many proofs in physics. It also explains a pattern you may already have noticed: whenever a polynomial meets an exponential or a trigonometric function, the answer is the same kind of function multiplied by a polynomial of the same degree, because each application of parts lowers the degree by one while the other factor keeps its form. Knowing the shape of the answer in advance is a powerful check, and it is the starting point of the method of undetermined coefficients for differential equations, which you will meet if you go on to study further mathematics or engineering.

::: summary
- Integration by parts: $\displaystyle\int u\frac{dv}{dx}\,dx = uv - \int v\frac{du}{dx}\,dx$, the product rule integrated.
- Choose $u$ to become simpler when differentiated and $\dfrac{dv}{dx}$ to be easy to integrate; as a guide, logarithms first, then powers, then trigonometric and exponential functions.
- $\displaystyle\int \ln x\,dx = x\ln x - x + c$, by taking $u = \ln x$ and $\dfrac{dv}{dx} = 1$.
- For definite integrals, evaluate $\bigl[uv\bigr]_a^b$ and subtract the definite integral of $v\dfrac{du}{dx}$.
- $x^n$ times $e^x$, $\sin x$ or $\cos x$ needs parts $n$ times; keep the brackets.
- If the original integral reappears, as with $e^x\sin x$, call it $I$ and solve the equation for $I$.
:::

## Exercises

::: exercise An exponential {level=1}
Find $\displaystyle\int xe^{3x}\,dx$.
::: solution
$u = x$, $\dfrac{dv}{dx} = e^{3x}$, so $\dfrac{du}{dx} = 1$ and $v = \tfrac13e^{3x}$ (by [[integration/integration-by-substitution#thm-linear-inner]]). Then

$$
\int xe^{3x}\,dx = \frac13xe^{3x} - \frac13\int e^{3x}\,dx = \frac13xe^{3x} - \frac19e^{3x} + c = \frac19(3x - 1)e^{3x} + c.
$$
:::
:::

::: exercise A sine {level=1}
Find $\displaystyle\int x\sin x\,dx$.
::: solution
$u = x$, $\dfrac{dv}{dx} = \sin x$, so $v = -\cos x$:

$$
\int x\sin x\,dx = -x\cos x + \int\cos x\,dx = -x\cos x + \sin x + c.
$$
:::
:::

::: exercise A definite integral {level=1 check="1"}
Evaluate $\displaystyle\int_0^1 xe^x\,dx$.
::: solution
By [[#ex-xex]], $\displaystyle\int_0^1 xe^x\,dx = \Bigl[(x - 1)e^x\Bigr]_0^1 = 0 - (-1) = 1$.
:::
:::

::: exercise The logarithm {level=2 check="2*ln(2) - 1"}
Evaluate $\displaystyle\int_1^2 \ln x\,dx$ exactly.
::: solution
By [[#thm-ln]], $\Bigl[x\ln x - x\Bigr]_1^2 = (2\ln 2 - 2) - (0 - 1) = 2\ln 2 - 1 \approx 0.386$.
:::
:::

::: exercise Twice with a cosine {level=2 check="pi^2/4 - 2"}
Evaluate $\displaystyle\int_0^{\pi/2} x^2\cos x\,dx$.
::: solution
First, $u = x^2$, $v = \sin x$:

$$
\int_0^{\pi/2} x^2\cos x\,dx = \Bigl[x^2\sin x\Bigr]_0^{\pi/2} - \int_0^{\pi/2} 2x\sin x\,dx = \frac{\pi^2}{4} - 2\int_0^{\pi/2} x\sin x\,dx.
$$

Then $\displaystyle\int_0^{\pi/2} x\sin x\,dx = \Bigl[-x\cos x + \sin x\Bigr]_0^{\pi/2} = (0 + 1) - (0 + 0) = 1$. So the answer is $\dfrac{\pi^2}{4} - 2 \approx 0.467$.
:::
:::

::: exercise A power times a logarithm {level=2 check="(2*e^3 + 1)/9"}
Evaluate $\displaystyle\int_1^e x^2\ln x\,dx$.
::: solution
$u = \ln x$, $\dfrac{dv}{dx} = x^2$, so $\dfrac{du}{dx} = \dfrac1x$ and $v = \dfrac{x^3}{3}$:

$$
\int x^2\ln x\,dx = \frac{x^3}{3}\ln x - \int\frac{x^2}{3}\,dx = \frac{x^3}{3}\ln x - \frac{x^3}{9} + c.
$$

Between $1$ and $e$: $\left(\dfrac{e^3}{3} - \dfrac{e^3}{9}\right) - \left(0 - \dfrac19\right) = \dfrac{2e^3}{9} + \dfrac19 = \dfrac{2e^3 + 1}{9}$.
:::
:::

::: exercise An area {level=2 check="1 - 3*e^(-2)"}
Find the exact area of the region between the curve $y = xe^{-x}$, the $x$-axis and the line $x = 2$.
::: solution
The curve is on or above the axis for $x \ge 0$. With $u = x$, $v = -e^{-x}$:

$$
\int_0^2 xe^{-x}\,dx = \Bigl[-xe^{-x}\Bigr]_0^2 + \int_0^2 e^{-x}\,dx = -2e^{-2} + \Bigl[-e^{-x}\Bigr]_0^2 = -2e^{-2} - e^{-2} + 1 = 1 - 3e^{-2} \approx 0.594.
$$
:::
:::

::: exercise A cycle with cosine {level=3 check="(e^(pi/2) - 1)/2"}
Evaluate $\displaystyle\int_0^{\pi/2} e^x\cos x\,dx$.
::: hint
Follow [[#ex-cyclic]], or use its two lines to show that $\displaystyle\int e^x\cos x\,dx = \tfrac12e^x(\sin x + \cos x) + c$.
:::
::: solution
Let $J = \displaystyle\int e^x\cos x\,dx$. With $u = \cos x$, $v = e^x$: $J = e^x\cos x + \displaystyle\int e^x\sin x\,dx$. With $u = \sin x$, $v = e^x$: $\displaystyle\int e^x\sin x\,dx = e^x\sin x - J$. So $J = e^x\cos x + e^x\sin x - J$, and $J = \tfrac12e^x(\sin x + \cos x) + c$. Then

$$
\int_0^{\pi/2} e^x\cos x\,dx = \tfrac12\Bigl[e^x(\sin x + \cos x)\Bigr]_0^{\pi/2} = \tfrac12\bigl(e^{\pi/2} - 1\bigr) \approx 1.91.
$$
:::
:::

::: exercise A reduction formula {level=3 check="6 - 2*e"}
Let $I_n = \displaystyle\int_0^1 x^ne^x\,dx$ for $n \ge 0$. Show that $I_n = e - nI_{n-1}$ for $n \ge 1$, and use it to find $I_3$ exactly.
::: hint
Take $u = x^n$ and $\dfrac{dv}{dx} = e^x$. Start from $I_0 = e - 1$.
:::
::: solution
With $u = x^n$, $\dfrac{du}{dx} = nx^{n-1}$, $v = e^x$:

$$
I_n = \Bigl[x^ne^x\Bigr]_0^1 - n\int_0^1 x^{n-1}e^x\,dx = e - nI_{n-1},
$$

since $x^ne^x$ is $e$ at $x = 1$ and $0$ at $x = 0$ for $n \ge 1$. Now $I_0 = \bigl[e^x\bigr]_0^1 = e - 1$, so

$$
I_1 = e - (e - 1) = 1, \qquad I_2 = e - 2 \times 1 = e - 2, \qquad I_3 = e - 3(e - 2) = 6 - 2e \approx 0.563.
$$

$I_1$ and $I_2$ agree with [[#ex-xex]] and [[#ex-twice]]. One proof replaces any number of applications of parts.
:::
:::

::: exercise Substitution, then parts {level=3 check="2"}
Use the substitution $x = u^2$ ($u \ge 0$) and then integration by parts to evaluate $\displaystyle\int_0^1 e^{\sqrt x}\,dx$.
::: hint
$dx = 2u\,du$, so the integral becomes $\displaystyle\int_0^1 2ue^u\,du$.
:::
::: solution
With $x = u^2$, $dx = 2u\,du$, and the limits stay $0$ and $1$. So

$$
\int_0^1 e^{\sqrt x}\,dx = \int_0^1 2ue^u\,du = 2\Bigl[(u - 1)e^u\Bigr]_0^1 = 2\bigl(0 - (-1)\bigr) = 2,
$$

using [[#ex-xex]] for the integral of $ue^u$.
:::
:::

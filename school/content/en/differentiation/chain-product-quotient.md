How would you differentiate $y = (3x + 1)^5$ with what you know so far? You could expand the bracket with the binomial theorem into six terms and differentiate each one — slow, and easy to get wrong. For $y = \sqrt{x^2 + 9}$ even that fails: there is no way to multiply out a square root of a sum. And for products such as $x^2(3x - 1)^4$ or quotients such as $\dfrac{x}{x^2 + 1}$, the power rule alone gets us nowhere.

These functions are built from simpler ones by three operations: putting one function inside another, multiplying two functions, and dividing one by another. This lesson proves a rule for each — the **chain rule**, the **product rule** and the **quotient rule** — so that any function built from pieces we can differentiate can itself be differentiated. Together with the derivatives of $e^x$, $\ln x$, $\sin x$ and $\cos x$ in the next chapter, they let you differentiate almost every function you will meet at school.

## The chain rule

A **composite function** is a function of a function, as in [[functions-and-graphs/functions]]. In $y = (3x + 1)^5$, first $x$ is turned into $u = 3x + 1$ (the *inner* function), and then $u$ is turned into $y = u^5$ (the *outer* function).

::: definition Composite function {#def-composite}
If $y = f(u)$ and $u = g(x)$, then $y = f(g(x))$ is a **composite function** of $x$. The function $g$ is the **inner** function and $f$ the **outer** function.
:::

How fast does $y$ change when $x$ changes? If $u$ changes $3$ times as fast as $x$, and $y$ changes $2$ times as fast as $u$, then $y$ changes $3 \times 2 = 6$ times as fast as $x$. Rates of change multiply along a chain.

::: theorem The chain rule {#thm-chain}
If $y$ is a differentiable function of $u$ and $u$ is a differentiable function of $x$, then

$$
\frac{dy}{dx} = \frac{dy}{du} \times \frac{du}{dx}.
$$ {#eq-chain}

In function notation: if $y = f(g(x))$, then $\dfrac{dy}{dx} = f'(g(x))\,g'(x)$.
:::

::: proof
Let $x$ change by a small amount $\delta x$. Then $u$ changes by some amount $\delta u$, and as a result $y$ changes by $\delta y$. Provided $\delta u \ne 0$, ordinary fractions give

$$
\frac{\delta y}{\delta x} = \frac{\delta y}{\delta u} \times \frac{\delta u}{\delta x}.
$$

As $\delta x \to 0$, $\delta u \to 0$ too, because $u$ is a differentiable (so unbroken) function of $x$. So $\dfrac{\delta u}{\delta x} \to \dfrac{du}{dx}$ and $\dfrac{\delta y}{\delta u} \to \dfrac{dy}{du}$, and the limit of the product is the product of the limits. This gives [[#eq-chain]].

This argument is complete whenever $\delta u \ne 0$ for all small $\delta x \ne 0$, which covers the functions in this course. (If $u$ takes its starting value again at points arbitrarily close by, a slightly more careful argument, given in university analysis, is needed; the rule remains true.)
:::

::: intuition Gears
Imagine three gear wheels in a row. If the middle wheel turns $3$ times for each turn of the first, and the last wheel turns $2$ times for each turn of the middle one, then the last wheel turns $6$ times for each turn of the first. The chain rule is the same multiplication for rates of change that vary from point to point: at each $x$, the "gear ratio" $\dfrac{du}{dx}$ of the inner function is multiplied by the gear ratio $\dfrac{dy}{du}$ of the outer function, evaluated at the current value of $u$. That last detail matters: $\dfrac{dy}{du}$ must be worked out at $u = g(x)$, which is why the inside of the bracket is left unchanged.
:::

In practice: differentiate the outer function as if the inner function were a single letter, leaving the inside untouched, then multiply by the derivative of the inside.

::: example A power of a bracket {#ex-bracket}
Differentiate $y = (3x + 1)^5$.
::: solution
Let $u = 3x + 1$, so $y = u^5$. Then

$$
\frac{dy}{du} = 5u^4, \qquad \frac{du}{dx} = 3,
$$

and by the chain rule

$$
\frac{dy}{dx} = 5u^4 \times 3 = 15(3x + 1)^4.
$$

With practice you can skip naming $u$: "five times the bracket to the fourth, times the derivative of the bracket, $3$". Expanding $(3x + 1)^5$ first and differentiating its six terms would give the same result, but with far more work and far more chances to slip.
:::
:::

::: example A square root of a sum {#ex-root}
Find the gradient of $y = \sqrt{x^2 + 9}$ at the point $(4, 5)$.
::: solution
Write $y = (x^2 + 9)^{1/2}$. The outer function is a power $u^{1/2}$ with derivative $\tfrac12u^{-1/2}$, and the inner function $u = x^2 + 9$ has derivative $2x$. So

$$
\frac{dy}{dx} = \tfrac12(x^2 + 9)^{-1/2} \times 2x = \frac{x}{\sqrt{x^2 + 9}}.
$$

At $x = 4$, $\sqrt{16 + 9} = 5$, so the gradient is $\dfrac45$.
:::
:::

::: widget plot
f: sqrt(x^2 + 9); x/sqrt(x^2 + 9)
x: -8, 8
y: -1.5, 9
labels: y = \sqrt{x^2 + 9}; \dfrac{dy}{dx}
tangent: 4
caption: The curve of [[#ex-root]] and its gradient function. Drag the tangent to $x = 4$: its gradient is $0.8$. Far from the origin the curve looks like the lines $y = \pm x$, and the gradient approaches $\pm 1$.
:::

::: warning Do not forget the inner derivative
The most common error with the chain rule is to differentiate only the outer function: writing $\dfrac{d}{dx}(3x + 1)^5 = 5(3x + 1)^4$, without the factor $3$. Check by expanding a simple case: $(3x + 1)^2 = 9x^2 + 6x + 1$ has derivative $18x + 6 = 6(3x + 1)$, which is $2(3x + 1) \times 3$, not $2(3x + 1)$.
:::

::: quiz
What is the derivative of $y = \dfrac{1}{(2x - 1)^3}$?
- [ ] $-\dfrac{3}{(2x - 1)^4}$
- [x] $-\dfrac{6}{(2x - 1)^4}$
- [ ] $\dfrac{1}{3(2x - 1)^2 \cdot 2}$
- [ ] $-\dfrac{6}{(2x - 1)^2}$
::: solution
Write $y = (2x - 1)^{-3}$. The outer derivative is $-3(2x - 1)^{-4}$ and the inner derivative is $2$, so $\dfrac{dy}{dx} = -6(2x - 1)^{-4} = -\dfrac{6}{(2x - 1)^4}$. The first option forgets the inner derivative $2$.
:::
:::

The chain rule can be applied more than once. If a function is built in three layers, the derivative is the product of three rates of change, one for each layer, working from the outside in.

::: example A chain of three links {#ex-three}
Differentiate $y = \sqrt{1 + (2x + 1)^3}$ and find the gradient at $x = 0$.
::: solution
There are three layers: $v = 2x + 1$, then $u = 1 + v^3$, then $y = u^{1/2}$. Their derivatives are

$$
\frac{dy}{du} = \frac{1}{2\sqrt{u}}, \qquad \frac{du}{dv} = 3v^2, \qquad \frac{dv}{dx} = 2.
$$

Multiplying,

$$
\frac{dy}{dx} = \frac{1}{2\sqrt{1 + (2x + 1)^3}} \times 3(2x + 1)^2 \times 2 = \frac{3(2x + 1)^2}{\sqrt{1 + (2x + 1)^3}}.
$$

At $x = 0$, $2x + 1 = 1$ and $\sqrt{1 + 1} = \sqrt2$, so the gradient is $\dfrac{3}{\sqrt2} = \dfrac{3\sqrt2}{2} \approx 2.12$.
:::
:::

::: application The chain rule in machine learning
A neural network is a long chain of simple functions: each layer takes the numbers from the layer before, combines them and passes the result on. To train it, a computer needs the derivative of the final error with respect to every adjustable number deep inside the chain. The method used, called *backpropagation*, is the chain rule applied systematically from the output backwards: the rate of change at each layer is multiplied by the rates of change of all the layers after it, exactly as in [[#ex-three]] but with millions of links. Every time such a system learns from an example, it is doing the calculation of this section on a vast scale.
:::

## Turning the derivative upside down

Sometimes $x$ is given as a function of $y$, as in $x = y^3 + y$, and it is awkward or impossible to rearrange for $y$. The chain rule still gives $\dfrac{dy}{dx}$.

::: theorem Derivative of the inverse {#thm-inverse}
If $x$ is a differentiable function of $y$ with $\dfrac{dx}{dy} \ne 0$, then

$$
\frac{dy}{dx} = \frac{1}{\;\dfrac{dx}{dy}\;}.
$$
:::

::: proof
Think of $y$ as a function of $x$, and $x$ in turn as a function of $y$. Going from $y$ to $x$ and back again gives $y$ itself, whose derivative with respect to $y$ is $1$. By the chain rule,

$$
\frac{dy}{dx} \times \frac{dx}{dy} = \frac{dy}{dy} = 1,
$$

and dividing by $\dfrac{dx}{dy} \ne 0$ gives the result. Geometrically, swapping the roles of $x$ and $y$ reflects the graph in the line $y = x$, which turns a gradient $m$ into $\dfrac1m$.
:::

::: example When x is given in terms of y {#ex-inverse}
A curve has equation $x = y^3 + y$. Find the gradient of the curve at the point where $y = 1$.
::: solution
$\dfrac{dx}{dy} = 3y^2 + 1$, which is $4$ when $y = 1$. So $\dfrac{dy}{dx} = \dfrac14$ there. The point is $(2, 1)$, since $x = 1 + 1 = 2$. Solving $x = y^3 + y$ for $y$ would need the formula for a cubic; we never needed it.
:::
:::

## The product rule

The derivative of a product is not the product of the derivatives: $x \cdot x = x^2$ has derivative $2x$, but $1 \times 1 = 1$. The correct rule has two terms.

::: theorem The product rule {#thm-product}
If $u$ and $v$ are differentiable functions of $x$, then

$$
\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}.
$$ {#eq-product}
:::

::: proof
Write $u(x)$ and $v(x)$ for the two functions. Adding and subtracting $u(x + h)v(x)$,

$$
u(x + h)v(x + h) - u(x)v(x) = u(x + h)\bigl[v(x + h) - v(x)\bigr] + v(x)\bigl[u(x + h) - u(x)\bigr].
$$

Divide by $h$:

$$
\frac{u(x + h)v(x + h) - u(x)v(x)}{h} = u(x + h)\,\frac{v(x + h) - v(x)}{h} + v(x)\,\frac{u(x + h) - u(x)}{h}.
$$

As $h \to 0$, the two difference quotients tend to $v'(x)$ and $u'(x)$, and $u(x + h) \to u(x)$ because a differentiable function has no jumps. So the derivative of $uv$ is $u(x)v'(x) + v(x)u'(x)$.
:::

::: intuition The growing rectangle
Picture $uv$ as the area of a rectangle with sides $u$ and $v$. When $x$ changes a little, the sides grow by $\delta u$ and $\delta v$. The area grows by a strip $u\,\delta v$ along one side, a strip $v\,\delta u$ along the other, and a tiny corner $\delta u\,\delta v$. Divide by $\delta x$ and let $\delta x \to 0$: the corner, a product of two small quantities, disappears, leaving $u\dfrac{dv}{dx} + v\dfrac{du}{dx}$.
:::

::: example A product with a chain inside {#ex-product}
Differentiate $y = x^2(3x - 1)^4$, giving the answer in factorised form.
::: solution
Let $u = x^2$ and $v = (3x - 1)^4$. Then $\dfrac{du}{dx} = 2x$ and, by the chain rule, $\dfrac{dv}{dx} = 4(3x - 1)^3 \times 3 = 12(3x - 1)^3$. By the product rule,

$$
\frac{dy}{dx} = x^2 \cdot 12(3x - 1)^3 + (3x - 1)^4 \cdot 2x.
$$

Both terms contain $2x(3x - 1)^3$. Taking it out:

$$
\frac{dy}{dx} = 2x(3x - 1)^3\bigl[6x + (3x - 1)\bigr] = 2x(3x - 1)^3(9x - 1).
$$

The factorised form shows at once where the gradient is zero: $x = 0$, $x = \tfrac13$ and $x = \tfrac19$.
:::
:::

::: example A stationary point {#ex-product-stationary}
Find the stationary point of $y = x\sqrt{4 - x}$ for $0 < x < 4$.
::: solution
Let $u = x$ and $v = (4 - x)^{1/2}$, so $\dfrac{du}{dx} = 1$ and $\dfrac{dv}{dx} = \tfrac12(4 - x)^{-1/2} \times (-1) = -\dfrac{1}{2\sqrt{4 - x}}$. Then

$$
\frac{dy}{dx} = \sqrt{4 - x} - \frac{x}{2\sqrt{4 - x}} = \frac{2(4 - x) - x}{2\sqrt{4 - x}} = \frac{8 - 3x}{2\sqrt{4 - x}},
$$

putting everything over the common denominator $2\sqrt{4 - x}$. This is zero when $x = \tfrac83$, where $y = \tfrac83\sqrt{\tfrac43} = \tfrac83 \cdot \tfrac{2}{\sqrt3} = \dfrac{16\sqrt3}{9} \approx 3.08$. The numerator $8 - 3x$ is positive before $x = \tfrac83$ and negative after, so by the first derivative test this is a maximum.
:::
:::

## The quotient rule

::: theorem The quotient rule {#thm-quotient}
If $u$ and $v$ are differentiable functions of $x$ and $v \ne 0$, then

$$
\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v\dfrac{du}{dx} - u\dfrac{dv}{dx}}{v^2}.
$$ {#eq-quotient}
:::

::: proof
Write $\dfrac{u}{v} = u \cdot v^{-1}$. By the chain rule, $\dfrac{d}{dx}\bigl(v^{-1}\bigr) = -v^{-2}\dfrac{dv}{dx}$. By the product rule,

$$
\frac{d}{dx}\bigl(u v^{-1}\bigr) = u \cdot\left(-v^{-2}\frac{dv}{dx}\right) + v^{-1}\frac{du}{dx} = \frac{-u\dfrac{dv}{dx}}{v^2} + \frac{v\dfrac{du}{dx}}{v^2},
$$

where the last step writes $v^{-1} = \dfrac{v}{v^2}$. Combining the two fractions gives [[#eq-quotient]].
:::

The quotient rule is really a convenience: every quotient can be differentiated as a product with a negative power, and that is exactly how the proof works. It earns its place because it delivers the answer over a single denominator $v^2$, which is the most useful form when we want to know where the derivative is zero (the numerator) or what sign it has (the denominator $v^2$ is never negative). When you only need the derivative's value at one point, either route is fine.

::: warning The order matters in the quotient rule
Because of the minus sign, the quotient rule is not symmetric: $v\,u' - u\,v'$ is the negative of $u\,v' - v\,u'$. Getting the order wrong changes the sign of every answer, turning maxima into minima. A reliable memory aid: "bottom times derivative of top, minus top times derivative of bottom, all over bottom squared". The product rule, by contrast, can be written in either order.
:::

::: example A rational function {#ex-quotient}
Find the stationary points of $y = \dfrac{x}{x^2 + 1}$ and determine their nature.
::: solution
Let $u = x$, $v = x^2 + 1$, so $u' = 1$ and $v' = 2x$. By the quotient rule,

$$
\frac{dy}{dx} = \frac{(x^2 + 1)\cdot 1 - x \cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}.
$$

The denominator is always positive, so $\dfrac{dy}{dx} = 0$ exactly when $1 - x^2 = 0$, that is $x = \pm 1$. The points are $\left(1, \tfrac12\right)$ and $\left(-1, -\tfrac12\right)$.

The sign of $\dfrac{dy}{dx}$ is the sign of $1 - x^2$: negative for $x < -1$, positive for $-1 < x < 1$, negative for $x > 1$. So $\left(-1, -\tfrac12\right)$ is a minimum and $\left(1, \tfrac12\right)$ a maximum. Using the sign of the numerator here is quicker than finding the second derivative, which would need the quotient rule again.
:::
:::

::: widget plot
f: x/(x^2 + 1); (1 - x^2)/(x^2 + 1)^2
x: -5, 5
y: -1.2, 1.2
labels: y = \dfrac{x}{x^2 + 1}; \dfrac{dy}{dx}
points: 1,0.5; -1,-0.5
caption: The curve of [[#ex-quotient]] (its graph has the $x$-axis as an asymptote at both ends) with its derivative. The derivative is zero at $x = \pm 1$, positive between them and negative outside, so the curve rises from the minimum to the maximum and falls on either side.
:::

::: example A tangent to a rational curve {#ex-quotient-tangent}
Find the equation of the tangent to $y = \dfrac{2x + 3}{x - 1}$ at the point where $x = 2$.
::: solution
At $x = 2$, $y = \dfrac{7}{1} = 7$. With $u = 2x + 3$ and $v = x - 1$,

$$
\frac{dy}{dx} = \frac{(x - 1)\cdot 2 - (2x + 3)\cdot 1}{(x - 1)^2} = \frac{-5}{(x - 1)^2}.
$$

At $x = 2$ the gradient is $-5$, so the tangent is $y - 7 = -5(x - 2)$, that is $y = -5x + 17$.

Notice that $\dfrac{dy}{dx}$ is negative for every $x \ne 1$: the curve falls everywhere, on both sides of its vertical asymptote $x = 1$.
:::
:::

::: quiz
Which rules are needed to differentiate $y = x^3\sqrt{2x + 1}$?
- [ ] The product rule only
- [ ] The chain rule only
- [x] The product rule, with the chain rule for $\sqrt{2x + 1}$
- [ ] The quotient rule
::: solution
The last operation is multiplying $x^3$ by $\sqrt{2x + 1}$, so the product rule comes first. One of the factors is a composite function, $(2x + 1)^{1/2}$, whose derivative $\tfrac12(2x + 1)^{-1/2} \times 2 = \dfrac{1}{\sqrt{2x + 1}}$ needs the chain rule. Altogether $\dfrac{dy}{dx} = 3x^2\sqrt{2x + 1} + \dfrac{x^3}{\sqrt{2x + 1}}$.
:::
:::

## Choosing a method

With three rules available, the first step is to recognise how the function is built. Look at the *last* operation you would carry out to evaluate it for a given $x$: if it is raising a bracket to a power or taking a root, start with the chain rule; if it is multiplying two pieces, the product rule; if dividing, the quotient rule. Then each piece is differentiated in the same way, and the rules nest inside each other as deeply as needed.

Two shortcuts save time. A quotient with a constant numerator, such as $\dfrac{5}{(x^2 + 1)^2}$, is better written as $5(x^2 + 1)^{-2}$ and done by the chain rule. A quotient whose denominator is a single power of $x$, such as $\dfrac{x^3 - 4}{x^2}$, is better split into $x - 4x^{-2}$ and done term by term. And after differentiating, factorise: a factorised derivative shows its zeros and its sign immediately, which is what stationary points and increasing-decreasing questions need.

::: example The same answer two ways {#ex-two-ways}
Differentiate $y = \dfrac{x^3 - 4}{x^2}$ first with the quotient rule and then by splitting the fraction, and check that the answers agree.
::: solution
**Quotient rule.** With $u = x^3 - 4$ and $v = x^2$, $u' = 3x^2$ and $v' = 2x$, so

$$
\frac{dy}{dx} = \frac{x^2 \cdot 3x^2 - (x^3 - 4)\cdot 2x}{x^4} = \frac{3x^4 - 2x^4 + 8x}{x^4} = \frac{x^4 + 8x}{x^4} = 1 + \frac{8}{x^3}.
$$

**Splitting.** $y = \dfrac{x^3}{x^2} - \dfrac{4}{x^2} = x - 4x^{-2}$, so $\dfrac{dy}{dx} = 1 + 8x^{-3} = 1 + \dfrac{8}{x^3}$.

The answers agree, as they must: the rules are consequences of the same definition, so every correct route leads to the same derivative. The second route is shorter, which is why it is worth spotting. Comparing two routes is also an excellent way to check an answer you are unsure of.
:::
:::

::: remark Differentiable functions are continuous
The proof of the product rule used the fact that $u(x + h) \to u(x)$ as $h \to 0$ when $u$ is differentiable. Here is why. For $h \ne 0$,

$$
u(x + h) - u(x) = \frac{u(x + h) - u(x)}{h} \times h.
$$

As $h \to 0$ the first factor tends to the finite number $u'(x)$ and the second to $0$, so the product tends to $0$. A differentiable function therefore cannot jump: its graph is unbroken wherever it has a tangent. The converse is false, as the corner of $\lvert x\rvert$ in [[differentiation/first-principles]] shows.
:::

::: history
Leibniz's paper *Nova methodus pro maximis et minimis* (1684), the first publication of the differential calculus, already contains rules for differentiating sums, products, quotients, powers and roots, written in his $d$ notation: in modern symbols, $d(xv) = x\,dv + v\,dx$. Leibniz's notation makes the chain rule look like cancelling fractions, $\dfrac{dy}{du}\cdot\dfrac{du}{dx} = \dfrac{dy}{dx}$, which is one reason it won over Newton's dots on the continent. The first calculus textbook, Guillaume de l'Hôpital's *Analyse des infiniment petits* (1696), taught these rules to a generation of mathematicians.
:::

## Where this leads

The chain, product and quotient rules apply to every differentiable function, not only to powers. In [[differentiation/exponentials-and-trig]] they combine with the derivatives of $e^x$, $\ln x$, $\sin x$ and $\cos x$, and in [[differentiation/implicit-and-parametric]] the chain rule becomes the main tool. In integration, each rule has a reverse: the chain rule becomes [[integration/integration-by-substitution]] and the product rule becomes [[integration/integration-by-parts]].

::: summary
- Chain rule: if $y = f(u)$ and $u = g(x)$, then $\dfrac{dy}{dx} = \dfrac{dy}{du} \times \dfrac{du}{dx}$; differentiate the outside, keep the inside, multiply by the derivative of the inside.
- $\dfrac{dy}{dx} = 1 \Big/ \dfrac{dx}{dy}$ when $x$ is given as a function of $y$.
- Product rule: $\dfrac{d}{dx}(uv) = u\dfrac{dv}{dx} + v\dfrac{du}{dx}$.
- Quotient rule: $\dfrac{d}{dx}\left(\dfrac uv\right) = \dfrac{v\,u' - u\,v'}{v^2}$; the order of the numerator matters.
- Identify the last operation to choose the rule; constant numerators and single-power denominators have shortcuts.
- Factorise the derivative to find stationary points and the sign of the gradient.
:::

## Exercises

::: exercise A bracket to a power {level=1 check="8"}
Differentiate $y = (2x - 5)^4$ and find the gradient at $x = 3$.
::: solution
$\dfrac{dy}{dx} = 4(2x - 5)^3 \times 2 = 8(2x - 5)^3$. At $x = 3$, $2x - 5 = 1$, so the gradient is $8$.
:::
:::

::: exercise A product {level=1 check="28"}
Use the product rule to differentiate $y = x^2(x + 1)^3$, and evaluate $\dfrac{dy}{dx}$ at $x = 1$.
::: solution
$\dfrac{dy}{dx} = 2x(x + 1)^3 + x^2 \cdot 3(x + 1)^2 = x(x + 1)^2(5x + 2)$. At $x = 1$: $1 \times 4 \times 7 = 28$ (or $2 \times 8 + 3 \times 4 = 28$).
:::
:::

::: exercise A quotient {level=1 check="1/3"}
Differentiate $y = \dfrac{x}{x + 3}$ and find the gradient at the origin.
::: solution
$\dfrac{dy}{dx} = \dfrac{(x + 3)\cdot 1 - x \cdot 1}{(x + 3)^2} = \dfrac{3}{(x + 3)^2}$. At $x = 0$ this is $\dfrac39 = \dfrac13$.
:::
:::

::: exercise A root of a linear function {level=2 check="4/5"}
Find the gradient of $y = \sqrt{1 + 8x}$ at the point where $x = 3$.
::: solution
$y = (1 + 8x)^{1/2}$, so $\dfrac{dy}{dx} = \tfrac12(1 + 8x)^{-1/2} \times 8 = \dfrac{4}{\sqrt{1 + 8x}}$. At $x = 3$, $\sqrt{25} = 5$, so the gradient is $\dfrac45$.
:::
:::

::: exercise x as a function of y {level=2 check="1/4"}
A curve has equation $x = y^2 + 2y$. Find $\dfrac{dy}{dx}$ in terms of $y$, and its value at the point $(3, 1)$.
::: solution
$\dfrac{dx}{dy} = 2y + 2$, so $\dfrac{dy}{dx} = \dfrac{1}{2y + 2}$. At $y = 1$ this is $\dfrac14$.
:::
:::

::: exercise A local minimum {level=2 check="2+2*sqrt(2)"}
Find the $x$-coordinates of the stationary points of $y = \dfrac{x^2 + 1}{x - 1}$, and the value of $y$ at the local minimum.
::: hint
After the quotient rule, the numerator is a quadratic that does not factorise; use the formula.
:::
::: solution
$\dfrac{dy}{dx} = \dfrac{(x - 1)\cdot 2x - (x^2 + 1)}{(x - 1)^2} = \dfrac{x^2 - 2x - 1}{(x - 1)^2}$. This is zero when $x^2 - 2x - 1 = 0$, so $x = 1 \pm \sqrt2$.

The sign of $\dfrac{dy}{dx}$ is that of $x^2 - 2x - 1$, which is negative between the roots and positive outside. So $x = 1 - \sqrt2$ is a maximum and $x = 1 + \sqrt2$ a minimum. There $x^2 = 3 + 2\sqrt2$, so

$$
y = \frac{4 + 2\sqrt2}{\sqrt2} = 2\sqrt2 + 2 \approx 4.83.
$$
:::
:::

::: exercise A neat derivative {level=3}
Show that $\dfrac{d}{dx}\left(\dfrac{x}{\sqrt{x^2 + 1}}\right) = \dfrac{1}{(x^2 + 1)^{3/2}}$.
::: hint
Use the quotient rule, then multiply the top and bottom by $\sqrt{x^2 + 1}$.
:::
::: solution
With $u = x$ and $v = (x^2 + 1)^{1/2}$, $u' = 1$ and $v' = \dfrac{x}{\sqrt{x^2 + 1}}$ (by the chain rule, as in [[#ex-root]]). The quotient rule gives

$$
\frac{\sqrt{x^2 + 1} - \dfrac{x^2}{\sqrt{x^2 + 1}}}{x^2 + 1} = \frac{(x^2 + 1) - x^2}{(x^2 + 1)\sqrt{x^2 + 1}} = \frac{1}{(x^2 + 1)^{3/2}},
$$

after multiplying the top and bottom by $\sqrt{x^2 + 1}$.
:::
:::

::: exercise Roots from the inverse rule {level=3}
Let $q$ be a positive integer and $y = x^{1/q}$ for $x > 0$. Use [[#thm-inverse]] to prove that $\dfrac{dy}{dx} = \dfrac1q x^{\frac1q - 1}$, so that the power rule holds for $n = \dfrac1q$.
::: hint
Then $x = y^q$, and you know how to differentiate a whole-number power.
:::
::: solution
From $y = x^{1/q}$ we get $x = y^q$, so $\dfrac{dx}{dy} = qy^{q-1}$, which is not zero for $y > 0$. By [[#thm-inverse]],

$$
\frac{dy}{dx} = \frac{1}{qy^{q-1}} = \frac1q\bigl(x^{1/q}\bigr)^{1-q} = \frac1q x^{\frac{1-q}{q}} = \frac1q x^{\frac1q - 1}.
$$

Combined with the chain rule, $x^{p/q} = \bigl(x^{1/q}\bigr)^p$ then has derivative $p\bigl(x^{1/q}\bigr)^{p-1} \cdot \dfrac1q x^{\frac1q - 1} = \dfrac pq x^{\frac pq - 1}$, which proves the power rule for every rational power.
:::
:::

::: exercise Two stationary points {level=3 check="8192/3125"}
Find the stationary points of $f(x) = x(x - 2)^4$, determine their nature, and give the local maximum value as an exact fraction.
::: hint
Factorise $f'(x)$ by taking out $(x - 2)^3$.
:::
::: solution
By the product rule, $f'(x) = (x - 2)^4 + x \cdot 4(x - 2)^3 = (x - 2)^3\bigl[(x - 2) + 4x\bigr] = (x - 2)^3(5x - 2)$. Stationary points: $x = \tfrac25$ and $x = 2$.

Signs: for $x < \tfrac25$ both factors are negative, so $f' > 0$; for $\tfrac25 < x < 2$, $(x - 2)^3 < 0$ and $5x - 2 > 0$, so $f' < 0$; for $x > 2$ both are positive, so $f' > 0$. So $x = \tfrac25$ is a local maximum and $x = 2$ a local minimum, with $f(2) = 0$.

The maximum value is $f\left(\tfrac25\right) = \tfrac25\left(-\tfrac85\right)^4 = \tfrac25 \cdot \tfrac{4096}{625} = \tfrac{8192}{3125} \approx 2.62$.
:::
:::

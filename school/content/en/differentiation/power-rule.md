Differentiating from first principles, as in [[differentiation/first-principles]], always works, but it is slow: every new function means expanding, cancelling and taking a limit again. Look back at the answers, though, and a pattern stands out. The derivative of $x^2$ is $2x$, of $x^3$ is $3x^2$, of $x^4$ is $4x^3$, of $\dfrac{1}{x^2} = x^{-2}$ is $-2x^{-3}$, and of $\sqrt{x} = x^{1/2}$ is $\tfrac12x^{-1/2}$. In every case the power comes down in front and the new power is one less.

This lesson states that pattern as a rule, proves it for whole-number powers, and combines it with the rule for sums and constant multiples so that you can differentiate any polynomial, and many other functions, in a line. Then we put derivatives to their first real use: finding the equations of tangents and normals to curves.

## The power rule

::: theorem The power rule {#thm-power-rule}
For every real number $n$,

$$
\frac{d}{dx}\bigl(x^n\bigr) = nx^{n-1},
$$ {#eq-power}

for all $x$ where both sides are defined. In particular, the derivative of a constant is $0$ and the derivative of $x$ is $1$.
:::

::: proof
For positive integers $n$ this is [[differentiation/first-principles#thm-power]], proved with the binomial expansion. A constant $c$ has derivative $0$ because every chord of a horizontal line has gradient $0$; this is the case $n = 0$, since $x^0 = 1$.

For negative integers, write $n = -m$ with $m$ a positive integer, and let $x \ne 0$. Over a common denominator,

$$
\frac{1}{h}\left(\frac{1}{(x + h)^m} - \frac{1}{x^m}\right) = -\frac{(x + h)^m - x^m}{h} \cdot \frac{1}{x^m(x + h)^m}.
$$

As $h \to 0$ the first fraction tends to $mx^{m-1}$, the derivative of $x^m$, and the second tends to $\dfrac{1}{x^{2m}}$. So the limit is

$$
-\frac{mx^{m-1}}{x^{2m}} = -mx^{-m-1} = nx^{n-1}.
$$

For fractional powers such as $n = \tfrac12$ we checked the rule from first principles in [[differentiation/first-principles#ex-sqrt]]; the general case for rational $n$ follows from the chain rule in [[differentiation/chain-product-quotient]], and for every real $n$ from the derivative of $e^x$ in [[differentiation/exponentials-and-trig]]. We use the rule for all $n$ from now on.
:::

::: intuition Why the power comes down
Think of $x^3$ as the volume of a cube with edge $x$. Increase the edge by a small amount $h$. The new cube is the old one with three thin slabs added on three faces, each of area $x^2$ and thickness $h$, plus some tiny pieces along the edges and at a corner whose volumes involve $h^2$ and $h^3$. So the volume grows by about $3x^2h$, and the rate of growth is $3x^2$: the "$3$" counts the faces that grow. In the same way the area $x^2$ of a square grows by two strips of area $xh$, giving $2x$. For $x^n$ the binomial expansion plays the part of the picture: there are $n$ ways to choose which factor of $(x + h)^n$ supplies the single $h$.
:::

Together with the rule for sums and constant multiples, [[differentiation/first-principles#thm-linear]], this lets us differentiate term by term.

::: theorem Differentiating term by term {#thm-terms}
If $a$ and $n$ are constants, $\dfrac{d}{dx}\bigl(ax^n\bigr) = anx^{n-1}$. The derivative of a sum or difference of terms is the sum or difference of their derivatives.
:::

::: proof
By [[differentiation/first-principles#thm-linear]], constants can be taken outside a derivative and derivatives of sums are sums of derivatives. Apply [[#thm-power-rule]] to each power of $x$.
:::

::: example A polynomial {#ex-poly}
Find $\dfrac{dy}{dx}$ when $y = 4x^3 - 2x^2 + 7x - 9$.
::: solution
Differentiate each term: $4x^3$ gives $4 \times 3x^2 = 12x^2$; $-2x^2$ gives $-2 \times 2x = -4x$; $7x$ gives $7$; the constant $-9$ gives $0$. So

$$
\frac{dy}{dx} = 12x^2 - 4x + 7.
$$
:::
:::

Two notations are used side by side, and you should be fluent in both. If the function is given a name, as in $f(x) = 4x^3 - 2x^2 + 7x - 9$, we write its derivative as $f'(x) = 12x^2 - 4x + 7$ and the gradient at $x = 2$ as $f'(2) = 48 - 8 + 7 = 47$. If the curve is given as an equation $y = \dots$, we write $\dfrac{dy}{dx}$. The operation itself is sometimes written $\dfrac{d}{dx}\bigl(\dots\bigr)$, read "the derivative with respect to $x$ of".

## Rewrite first, then differentiate

The power rule needs each term in the form $ax^n$. Roots and reciprocals must be rewritten using the laws of indices from [[exponentials-and-logarithms/rational-indices]]: $\sqrt{x} = x^{1/2}$, $\sqrt[3]{x^2} = x^{2/3}$, $\dfrac{1}{x^3} = x^{-3}$, $\dfrac{5}{\sqrt{x}} = 5x^{-1/2}$. Brackets must be multiplied out, and a fraction with a single term in the denominator split into separate terms.

::: example Roots and reciprocals {#ex-roots}
Differentiate $y = 6\sqrt{x} - \dfrac{3}{x^2} + \dfrac{1}{2x}$.
::: solution
Rewrite every term as a power of $x$:

$$
y = 6x^{1/2} - 3x^{-2} + \tfrac12 x^{-1}.
$$

Now apply the power rule to each term:

$$
\frac{dy}{dx} = 6 \cdot \tfrac12 x^{-1/2} - 3(-2)x^{-3} + \tfrac12(-1)x^{-2} = 3x^{-1/2} + 6x^{-3} - \tfrac12x^{-2}.
$$

In the form of the question this is $\dfrac{dy}{dx} = \dfrac{3}{\sqrt{x}} + \dfrac{6}{x^3} - \dfrac{1}{2x^2}$.
:::
:::

::: warning Take care with constants in denominators
In $\dfrac{1}{2x}$ the $2$ is not raised to any power: $\dfrac{1}{2x} = \tfrac12x^{-1}$, not $2x^{-1}$. Similarly $\dfrac{3}{x^2} = 3x^{-2}$, but $\dfrac{1}{3x^2} = \tfrac13x^{-2}$, whose derivative is $-\tfrac23x^{-3}$, not $\dfrac{1}{6x}$. Rewrite each term carefully *before* differentiating, and only then bring the power down.
:::

::: example Brackets and fractions {#ex-rewrite}
Find $f'(4)$ when $f(x) = \dfrac{x^2 - 4x}{\sqrt{x}}$.
::: solution
Divide each term of the numerator by $\sqrt{x} = x^{1/2}$, subtracting indices:

$$
f(x) = \frac{x^2}{x^{1/2}} - \frac{4x}{x^{1/2}} = x^{3/2} - 4x^{1/2}.
$$

Then

$$
f'(x) = \tfrac32x^{1/2} - 2x^{-1/2} = \tfrac32\sqrt{x} - \frac{2}{\sqrt{x}}.
$$

At $x = 4$, $\sqrt4 = 2$, so $f'(4) = \tfrac32 \times 2 - \tfrac22 = 3 - 1 = 2$.
:::
:::

::: remark Products and quotients are not term by term
It is tempting to differentiate $(x^2 + 1)(x^3 - 2)$ as $2x \cdot 3x^2$. This is wrong: the derivative of a product is **not** the product of the derivatives. For now, multiply out first: $(x^2 + 1)(x^3 - 2) = x^5 + x^3 - 2x^2 - 2$, with derivative $5x^4 + 3x^2 - 4x$. The product and quotient rules in [[differentiation/chain-product-quotient]] handle products directly.
:::

::: quiz
What is the derivative of $y = \dfrac{2}{x^4}$?
- [ ] $\dfrac{1}{2x^3}$
- [ ] $\dfrac{8}{x^3}$
- [x] $-\dfrac{8}{x^5}$
- [ ] $-\dfrac{2}{x^5}$
::: solution
Rewrite $y = 2x^{-4}$. The power rule gives $2 \times (-4)x^{-5} = -8x^{-5} = -\dfrac{8}{x^5}$. The new power is one *less* than $-4$, that is $-5$, not $-3$.
:::
:::

## Gradients at points

The derivative is a gradient function: substitute a value of $x$ to get the gradient there. We can also work backwards: given a gradient, solve $\dfrac{dy}{dx} = m$ to find where the curve has that gradient.

::: example Where the gradient is 9 {#ex-given-gradient}
Find the points on the curve $y = x^3 - 3x^2 + 4$ at which the gradient is $9$.
::: solution
$\dfrac{dy}{dx} = 3x^2 - 6x$. Setting this equal to $9$:

$$
3x^2 - 6x - 9 = 0 \quad\Longrightarrow\quad x^2 - 2x - 3 = 0 \quad\Longrightarrow\quad (x - 3)(x + 1) = 0.
$$

So $x = 3$ or $x = -1$. The $y$-coordinates come from the equation of the *curve*, not the derivative: at $x = 3$, $y = 27 - 27 + 4 = 4$; at $x = -1$, $y = -1 - 3 + 4 = 0$. The points are $(3, 4)$ and $(-1, 0)$.
:::
:::

Conditions on gradients can also be used to find unknown constants in the equation of a curve. Each piece of information gives one equation, so two unknowns need two facts.

::: example Finding unknown coefficients {#ex-unknowns}
The curve $y = ax^3 + bx$ passes through the point $(1, 5)$, and its gradient at that point is $11$. Find the constants $a$ and $b$.
::: solution
The point lies on the curve, so substituting $x = 1$, $y = 5$ into the equation of the curve gives

$$
a + b = 5.
$$

The derivative is $\dfrac{dy}{dx} = 3ax^2 + b$, and the gradient at $x = 1$ is $11$, so

$$
3a + b = 11.
$$

Subtracting the first equation from the second, $2a = 6$, so $a = 3$, and then $b = 2$. The curve is $y = 3x^3 + 2x$. Check: at $x = 1$, $y = 3 + 2 = 5$ and $\dfrac{dy}{dx} = 9 + 2 = 11$. ✓
:::
:::

::: widget plot
f: x^3 - 3x^2 + 4; 3x^2 - 6x
x: -2, 4
y: -6, 12
labels: y = x^3 - 3x^2 + 4; \dfrac{dy}{dx} = 3x^2 - 6x
tangent: 3
hlines: 9
caption: The curve and its gradient function. Drag the tangent along the curve and compare its gradient with the height of the second graph: they agree. The line $y = 9$ meets the gradient graph at $x = -1$ and $x = 3$, the two points of [[#ex-given-gradient]].
:::

::: intuition Reading the gradient graph
Wherever the curve rises, the gradient graph is above the $x$-axis; wherever the curve falls, the gradient graph is below it; and where the curve is momentarily flat, the gradient graph crosses the axis. In the figure, $y = x^3 - 3x^2 + 4$ is flat at $x = 0$ and $x = 2$, exactly where $3x^2 - 6x = 3x(x - 2)$ is zero. These flat points are the subject of [[differentiation/stationary-points]].
:::

## Tangents and normals

At any point of a curve we can draw two special lines: the tangent, which runs along the curve, and the normal, which sticks straight out of it.

::: definition Tangent and normal {#def-normal}
Let $P(x_1, y_1)$ be a point on the curve $y = f(x)$ and $m = f'(x_1)$ the gradient there. The **tangent** at $P$ is the straight line through $P$ with gradient $m$:

$$
y - y_1 = m(x - x_1).
$$ {#eq-tangent}

The **normal** at $P$ is the straight line through $P$ perpendicular to the tangent.
:::

To write down the normal we need the gradient of a line perpendicular to one with gradient $m$. This is the fact from [[sequences-and-graphs/parallel-and-perpendicular]], which we now prove.

::: theorem Perpendicular gradients {#thm-perp}
If a line has gradient $m \ne 0$, every line perpendicular to it has gradient $-\dfrac1m$. Equivalently, two lines with gradients $m_1$ and $m_2$ are perpendicular exactly when $m_1m_2 = -1$.
:::

::: proof
A line with gradient $m$ runs in the direction of the vector $\begin{pmatrix}1\\ m\end{pmatrix}$: one step across, $m$ steps up. Rotating a vector through $90^\circ$ anticlockwise sends $\begin{pmatrix}a\\ b\end{pmatrix}$ to $\begin{pmatrix}-b\\ a\end{pmatrix}$ (the right-angled triangle with legs $a$ and $b$ is turned onto its side). So a perpendicular line runs in the direction $\begin{pmatrix}-m\\ 1\end{pmatrix}$, whose gradient is $\dfrac{1}{-m} = -\dfrac1m$. Then $m \times \left(-\dfrac1m\right) = -1$. Conversely, a line through the same point with gradient $-\dfrac1m$ is this perpendicular line, so the condition $m_1m_2 = -1$ is also sufficient.
:::

So the normal at $P$ has gradient $-\dfrac{1}{f'(x_1)}$, provided $f'(x_1) \ne 0$. If the tangent is horizontal ($f'(x_1) = 0$), the normal is the vertical line $x = x_1$.

Every tangent or normal question follows the same four steps. First find both coordinates of the point $P$, using the equation of the curve if only one coordinate is given. Second, differentiate and substitute the $x$-coordinate of $P$ to get the gradient of the tangent as a *number*. Third, for a normal, turn that number into $-\dfrac1m$. Finally put the point and the gradient into $y - y_1 = m(x - x_1)$ and tidy up into the form the question asks for.

::: warning The gradient must be a number
A tangent is a straight line, so its gradient is a single number. A frequent mistake is to put the whole gradient function into the equation, writing something like $y - 5 = (3x^2 - 2)(x - 2)$, which is not a straight line at all. Substitute the $x$-coordinate of the point into $\dfrac{dy}{dx}$ *first*. A second frequent mistake is to find the $y$-coordinate of a point from $\dfrac{dy}{dx}$ instead of from the equation of the curve.
:::

::: example A tangent and a normal {#ex-tangent-normal}
Find the equations of the tangent and the normal to $y = x^3 - 2x + 1$ at the point $(2, 5)$. Give the normal in the form $ax + by + c = 0$ with integers $a$, $b$, $c$.
::: solution
First check that the point is on the curve: $8 - 4 + 1 = 5$. ✓

$\dfrac{dy}{dx} = 3x^2 - 2$, so at $x = 2$ the gradient of the tangent is $3 \times 4 - 2 = 10$. By [[#eq-tangent]],

$$
y - 5 = 10(x - 2) \quad\Longrightarrow\quad y = 10x - 15.
$$

The normal has gradient $-\dfrac{1}{10}$:

$$
y - 5 = -\tfrac{1}{10}(x - 2).
$$

Multiplying by $10$: $10y - 50 = -x + 2$, so the normal is $x + 10y - 52 = 0$.
:::
:::

::: widget plot
f: x^3 - 2x + 1; 10x - 15; 5 - (x - 2)/10
x: -1, 4
y: -4, 14
equal: true
labels: y = x^3 - 2x + 1; \text{tangent}; \text{normal}
points: 2,5
caption: The tangent and normal at $(2, 5)$. With equal scales on the axes the normal really does look perpendicular to the tangent; their gradients $10$ and $-\tfrac1{10}$ multiply to $-1$.
:::

::: example Where the normal meets the curve again {#ex-normal-again}
The normal to the parabola $y = x^2$ at the point $(1, 1)$ meets the parabola again at $Q$. Find the coordinates of $Q$.
::: solution
$\dfrac{dy}{dx} = 2x = 2$ at $x = 1$, so the normal has gradient $-\tfrac12$ and equation

$$
y - 1 = -\tfrac12(x - 1) \quad\Longrightarrow\quad y = -\tfrac12x + \tfrac32.
$$

Where it meets the parabola, $x^2 = -\tfrac12x + \tfrac32$, so $2x^2 + x - 3 = 0$, that is $(2x + 3)(x - 1) = 0$. The root $x = 1$ is the point $P$ we started from (it must be a root, which is a good check). The other is $x = -\tfrac32$, giving $y = \tfrac94$. So $Q = \left(-\tfrac32, \tfrac94\right)$.
:::
:::

::: quiz
The gradient of a curve at a point $P$ is $-\tfrac23$. What is the gradient of the normal at $P$?
- [ ] $\tfrac23$
- [ ] $-\tfrac32$
- [x] $\tfrac32$
- [ ] $-\tfrac23$
::: solution
The normal is perpendicular to the tangent, so its gradient is $-\dfrac{1}{m} = -\dfrac{1}{-2/3} = \dfrac32$. Check: $-\tfrac23 \times \tfrac32 = -1$.
:::
:::

## Rates of change

Gradients of curves are rates of change, so the power rule also tells us how fast quantities change. When the variables are not $x$ and $y$, the notation adapts: if $A$ depends on $r$, its rate of change is $\dfrac{dA}{dr}$; if a volume $V$ depends on time $t$, its rate of change is $\dfrac{dV}{dt}$. The letter on the bottom always names the quantity that is changing on its own, and the letter on top the quantity whose response we measure. The units of a derivative are the units of the top quantity divided by the units of the bottom one, just as the units of a gradient are units of $y$ per unit of $x$.

::: example The area of a growing circle {#ex-circle}
A circle has radius $r$ cm and area $A = \pi r^2$ cm². Find $\dfrac{dA}{dr}$ and its value when $r = 5$. Interpret the answer.
::: solution
$\pi$ is a constant, so $\dfrac{dA}{dr} = 2\pi r$. When $r = 5$ this is $10\pi \approx 31.4$ cm² per cm.

When the radius is $5$ cm, the area is increasing at about $31.4$ cm² for each extra centimetre of radius: a small increase $\delta r$ in the radius adds roughly $10\pi\,\delta r$ to the area. Notice that $2\pi r$ is the circumference. Growing the radius by a thin amount $\delta r$ adds a thin ring around the edge, whose area is about the length of the edge times its thickness, $2\pi r \times \delta r$.
:::
:::

::: application Marginal cost
A workshop's cost of making $x$ chairs a week is modelled by $C = 2000 + 40x + 0.05x^2$ pounds. Then $\dfrac{dC}{dx} = 40 + 0.1x$ is the **marginal cost**: approximately the extra cost of making one more chair. At $x = 100$ it is £$50$ per chair, compared with £$40$ for the first chairs. Firms compare the marginal cost with the price a chair sells for: as long as an extra chair brings in more than it costs, it pays to make it. This comparison of derivatives is a central idea in economics.
:::

::: history
The three notations for derivatives in use today come from three people. Isaac Newton wrote a dot over a letter, $\dot x$, for the rate of change of a quantity $x$ with time; physicists still use dots for time derivatives. Gottfried Wilhelm Leibniz introduced $dx$ and $dy$ and wrote the derivative as $\dfrac{dy}{dx}$, a ratio of very small changes; his notation spread across continental Europe and proved so convenient that most of calculus is still written in it. Joseph-Louis Lagrange, in his *Théorie des fonctions analytiques* (1797), wrote $f'(x)$ and called it the *derived function* — the origin of our word derivative.
:::

## Where this leads

The power rule and the equations of tangents and normals are used in almost every calculus question. The next chapter, [[differentiation/stationary-points]], solves $f'(x) = 0$ to find where curves turn, and differentiates twice to tell maxima from minima. [[differentiation/chain-product-quotient]] removes the need to multiply out brackets first, and the rule for $x^n$ will come back in reverse in [[integration/antiderivatives]], where we ask which function has a given derivative.

::: summary
- Power rule: $\dfrac{d}{dx}(x^n) = nx^{n-1}$ for every real $n$; constants have derivative $0$.
- Differentiate term by term: $\dfrac{d}{dx}(ax^n) = anx^{n-1}$, and sums give sums.
- Rewrite roots, reciprocals, brackets and fractions as sums of powers $ax^n$ before differentiating.
- Substitute $x$ into $\dfrac{dy}{dx}$ for the gradient at a point; solve $\dfrac{dy}{dx} = m$ to find where the gradient is $m$, and use the curve's equation for $y$.
- Tangent at $(x_1, y_1)$: $y - y_1 = m(x - x_1)$ with $m = f'(x_1)$; normal: gradient $-\dfrac1m$, because perpendicular gradients multiply to $-1$.
- A derivative is a rate of change, such as $\dfrac{dA}{dr} = 2\pi r$ for the area of a circle.
:::

## Exercises

::: exercise A polynomial {level=1 check="16"}
Differentiate $f(x) = 5x^4 - 3x^2 + 2x - 7$ and find $f'(1)$.
::: solution
$f'(x) = 20x^3 - 6x + 2$, so $f'(1) = 20 - 6 + 2 = 16$.
:::
:::

::: exercise A square root {level=1 check="2"}
Find the gradient of the curve $y = 8\sqrt{x}$ at the point where $x = 4$.
::: solution
$y = 8x^{1/2}$, so $\dfrac{dy}{dx} = 4x^{-1/2} = \dfrac{4}{\sqrt{x}}$. At $x = 4$ the gradient is $\dfrac42 = 2$.
:::
:::

::: exercise A reciprocal power {level=1 check="-18"}
Find $\dfrac{dy}{dx}$ for $y = \dfrac{6}{x^3}$ and evaluate it at $x = -1$.
::: solution
$y = 6x^{-3}$, so $\dfrac{dy}{dx} = -18x^{-4} = -\dfrac{18}{x^4}$. At $x = -1$, $x^4 = 1$, so the gradient is $-18$.
:::
:::

::: exercise Expand first {level=2 check="0"}
Let $y = \dfrac{(2x + 1)^2}{x}$. Find $\dfrac{dy}{dx}$ and its value at $x = \tfrac12$.
::: solution
Expanding, $y = \dfrac{4x^2 + 4x + 1}{x} = 4x + 4 + x^{-1}$. So $\dfrac{dy}{dx} = 4 - x^{-2} = 4 - \dfrac{1}{x^2}$. At $x = \tfrac12$, $\dfrac{1}{x^2} = 4$, so $\dfrac{dy}{dx} = 0$: the curve is flat there.
:::
:::

::: exercise A tangent {level=2 check="-10"}
Find the equation of the tangent to $y = x^2 - 5x + 6$ at the point where $x = 4$, and state where it crosses the $y$-axis.
::: solution
At $x = 4$, $y = 16 - 20 + 6 = 2$. $\dfrac{dy}{dx} = 2x - 5 = 3$. The tangent is $y - 2 = 3(x - 4)$, that is $y = 3x - 10$. It crosses the $y$-axis at $(0, -10)$, so the answer is $y = -10$.
:::
:::

::: exercise A normal to a hyperbola {level=2 check="-15"}
Find the equation of the normal to $y = \dfrac{4}{x}$ at the point $(1, 4)$, and the $x$-coordinate of the point where the normal crosses the $x$-axis.
::: solution
$y = 4x^{-1}$, so $\dfrac{dy}{dx} = -4x^{-2} = -4$ at $x = 1$. The normal has gradient $\tfrac14$: $y - 4 = \tfrac14(x - 1)$. Putting $y = 0$: $-16 = x - 1$, so $x = -15$.
:::
:::

::: exercise The least steep point {level=3 check="2"}
For the curve $y = x^3 - 6x^2 + 9x + 2$, find all values of $x$ at which the gradient is $-3$. Show that the gradient is never less than $-3$, and find the equation of the tangent at the point where the gradient is $-3$.
::: hint
Complete the square in $\dfrac{dy}{dx}$.
:::
::: solution
$\dfrac{dy}{dx} = 3x^2 - 12x + 9$. Setting this equal to $-3$: $3x^2 - 12x + 12 = 0$, so $x^2 - 4x + 4 = (x - 2)^2 = 0$, and $x = 2$ is the only solution.

Completing the square, $\dfrac{dy}{dx} = 3(x^2 - 4x) + 9 = 3(x - 2)^2 - 3 \ge -3$, with equality only at $x = 2$. At $x = 2$, $y = 8 - 24 + 18 + 2 = 4$, so the tangent is $y - 4 = -3(x - 2)$, that is $y = -3x + 10$.
:::
:::

::: exercise Two tangents through a point {level=3}
Find the equations of the two tangents to $y = x^2$ that pass through the point $(1, -3)$, which is not on the curve.
::: hint
Write the tangent at a general point $(a, a^2)$ and make it pass through $(1, -3)$.
:::
::: solution
At $(a, a^2)$ the gradient is $2a$, so the tangent is $y - a^2 = 2a(x - a)$, that is $y = 2ax - a^2$. It passes through $(1, -3)$ when $-3 = 2a - a^2$, that is $a^2 - 2a - 3 = 0$, $(a - 3)(a + 1) = 0$. So $a = 3$ or $a = -1$, and the tangents are $y = 6x - 9$ and $y = -2x - 1$.
:::
:::

::: exercise A triangle that never changes {level=3 check="2"}
The tangent to $y = \dfrac1x$ at the point $\left(a, \dfrac1a\right)$, where $a > 0$, meets the axes at $A$ and $B$. Show that the area of triangle $OAB$ is the same for every $a$, and find it.
::: hint
Find where the tangent crosses each axis in terms of $a$.
:::
::: solution
$\dfrac{dy}{dx} = -\dfrac{1}{x^2} = -\dfrac{1}{a^2}$ at $x = a$, so the tangent is

$$
y - \frac1a = -\frac{1}{a^2}(x - a) \quad\Longrightarrow\quad y = -\frac{x}{a^2} + \frac{2}{a}.
$$

It meets the $y$-axis at $B\left(0, \dfrac2a\right)$ and, putting $y = 0$, the $x$-axis at $A(2a, 0)$. The area of triangle $OAB$ is $\tfrac12 \times 2a \times \dfrac2a = 2$, whatever the value of $a$.
:::
:::

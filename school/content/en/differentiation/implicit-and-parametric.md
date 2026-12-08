The circle $x^2 + y^2 = 25$ is one of the simplest curves there is, yet it is not the graph of a function $y = f(x)$: above $x = 3$ there are two points, $(3, 4)$ and $(3, -4)$. A point on the rim of a rolling bicycle wheel traces out a looping arch called a cycloid, whose equation in the form $y = f(x)$ nobody would want to write down. And in many real problems several quantities change at once — the radius and the volume of a balloon being inflated, the height of a ladder sliding down a wall and the distance of its foot from the wall — and what we know is how they are linked, not a formula for one in terms of the other.

All of these situations are handled by the chain rule. This final lesson of the course shows three ways to use it: **parametric differentiation**, for curves where $x$ and $y$ are both given in terms of a third variable; **implicit differentiation**, for curves given by an equation in $x$ and $y$ together; and **connected rates of change**, for quantities that vary together in time.

## Parametric curves

::: definition Parametric equations {#def-parametric}
A curve is given **parametrically** when both coordinates are given as functions of a third variable, the **parameter** (often $t$ or $\theta$):

$$
x = f(t), \qquad y = g(t).
$$

As $t$ varies, the point $(f(t), g(t))$ moves and traces out the curve. Eliminating $t$ gives the **Cartesian equation**, an equation connecting $x$ and $y$ only.
:::

For example, $x = 3\cos t$, $y = 3\sin t$ for $0 \le t < 2\pi$ traces the circle of radius $3$ about the origin, since $x^2 + y^2 = 9(\cos^2t + \sin^2t) = 9$. If $t$ is time, the parametric form tells us not just the shape of the path but where the moving point is at each instant, which a Cartesian equation cannot do.

::: theorem Parametric differentiation {#thm-parametric}
If $x = f(t)$ and $y = g(t)$ are differentiable and $\dfrac{dx}{dt} \ne 0$, then

$$
\frac{dy}{dx} = \frac{\;\dfrac{dy}{dt}\;}{\;\dfrac{dx}{dt}\;}.
$$ {#eq-parametric}
:::

::: proof
Near a point where $\dfrac{dx}{dt} \ne 0$, $x$ is increasing or decreasing in $t$, so $t$ can be regarded as a function of $x$, and $y = g(t)$ as a function of $x$ through $t$. By the chain rule and the rule for inverses from [[differentiation/chain-product-quotient#thm-inverse]],

$$
\frac{dy}{dx} = \frac{dy}{dt}\times\frac{dt}{dx} = \frac{dy}{dt}\times\frac{1}{\;dx/dt\;}.
$$
:::

The answer is in terms of $t$. To find the gradient at a particular point, find the value of $t$ there and substitute. Where $\dfrac{dx}{dt} = 0$ but $\dfrac{dy}{dt} \ne 0$, the point is moving straight up or down for an instant, and the tangent is vertical; where $\dfrac{dy}{dt} = 0$ but $\dfrac{dx}{dt} \ne 0$, the tangent is horizontal. Stationary points of a parametric curve are therefore found by solving $\dfrac{dy}{dt} = 0$, without ever needing the Cartesian equation.

::: example A parabola {#ex-param-parabola}
A curve has parametric equations $x = t^2$, $y = 2t$. Find $\dfrac{dy}{dx}$ in terms of $t$, the equation of the tangent at the point where $t = 2$, and the Cartesian equation of the curve.
::: solution
$\dfrac{dx}{dt} = 2t$ and $\dfrac{dy}{dt} = 2$, so

$$
\frac{dy}{dx} = \frac{2}{2t} = \frac1t \qquad (t \ne 0).
$$

At $t = 2$ the point is $(4, 4)$ and the gradient is $\tfrac12$, so the tangent is $y - 4 = \tfrac12(x - 4)$, that is $y = \tfrac12x + 2$.

From $y = 2t$, $t = \tfrac12y$, and then $x = \tfrac14y^2$: the Cartesian equation is $y^2 = 4x$, a parabola on its side. At $t = 0$ (the origin) $\dfrac{dx}{dt} = 0$ and the formula fails: there the tangent is vertical, the $y$-axis.
:::
:::

::: example A circle {#ex-param-circle}
For the circle $x = 3\cos t$, $y = 3\sin t$, find $\dfrac{dy}{dx}$ and show that the tangent at every point is perpendicular to the radius.
::: solution
$\dfrac{dx}{dt} = -3\sin t$ and $\dfrac{dy}{dt} = 3\cos t$, so

$$
\frac{dy}{dx} = \frac{3\cos t}{-3\sin t} = -\frac{\cos t}{\sin t} \qquad (\sin t \ne 0).
$$

The radius from the origin to $(3\cos t, 3\sin t)$ has gradient $\dfrac{3\sin t}{3\cos t} = \dfrac{\sin t}{\cos t}$ (where $\cos t \ne 0$). The product of the two gradients is $-\dfrac{\cos t}{\sin t}\cdot\dfrac{\sin t}{\cos t} = -1$, so the tangent is perpendicular to the radius, as the circle theorem in [[similarity-circles-vectors/circle-theorems]] says. (At the four points where $\sin t$ or $\cos t$ is zero, one of the two lines is horizontal and the other vertical.)
:::
:::

::: example The cycloid {#ex-cycloid}
A wheel of radius $1$ rolls along the $x$-axis. A point on its rim traces the **cycloid** $x = t - \sin t$, $y = 1 - \cos t$. Find $\dfrac{dy}{dx}$, and the points where the tangent is horizontal.
::: solution
$\dfrac{dx}{dt} = 1 - \cos t$ and $\dfrac{dy}{dt} = \sin t$, so

$$
\frac{dy}{dx} = \frac{\sin t}{1 - \cos t} \qquad (\cos t \ne 1).
$$

The tangent is horizontal where $\sin t = 0$ and $\cos t \ne 1$, that is $t = \pi, 3\pi, 5\pi, \dots$, where $\cos t = -1$ and $y = 2$: the tops of the arches, at $(\pi, 2)$, $(3\pi, 2)$, and so on.

At $t = 0, 2\pi, 4\pi, \dots$ both $\dfrac{dx}{dt}$ and $\dfrac{dy}{dt}$ are zero. These are the moments when the point touches the road: it stops for an instant and then sets off straight upwards. The curve has sharp points there, called **cusps**.
:::
:::

::: widget parametric
fx: t - sin(t)
fy: 1 - cos(t)
t: 0, 4pi
x: -0.5, 13
y: -0.5, 3
caption: The cycloid traced by a point on a rolling wheel, with the velocity vector $\left(\dfrac{dx}{dt}, \dfrac{dy}{dt}\right)$ of the moving point. Its direction is the direction of the tangent, with gradient $\dfrac{dy}{dx}$. Move $t$ to a cusp at $t = 2\pi$: the velocity shrinks to zero there.
:::

::: warning The gradient is not dy/dt
For a parametric curve, $\dfrac{dy}{dt}$ is the rate at which the height changes as the parameter changes, not the gradient of the curve. In [[#ex-param-parabola]], $\dfrac{dy}{dt} = 2$ everywhere, yet the gradient $\dfrac1t$ is different at every point. Always divide by $\dfrac{dx}{dt}$. And to find the gradient at a point given by its coordinates, first work out which value of $t$ gives that point: in [[#ex-param-parabola]] the point $(4, 4)$ needs $2t = 4$, so $t = 2$, and then $x = t^2 = 4$ confirms it.
:::

::: intuition Velocity gives the tangent
If $t$ is time, $\dfrac{dx}{dt}$ and $\dfrac{dy}{dt}$ are the horizontal and vertical speeds of the moving point. In a short time $\delta t$ it moves about $\dfrac{dx}{dt}\,\delta t$ across and $\dfrac{dy}{dt}\,\delta t$ up, so the gradient of its path is the ratio of the two speeds — the $\delta t$ cancels. That is all [[#eq-parametric]] says.
:::

## Implicit differentiation

An equation such as $x^2 + y^2 = 25$ or $x^3 + y^3 = 6xy$ defines $y$ **implicitly**: it does not say "$y = \dots$", but near most points it still pins down $y$ as a function of $x$. We can find $\dfrac{dy}{dx}$ without solving for $y$, by differentiating both sides of the equation with respect to $x$.

The only new step is differentiating a function of $y$ with respect to $x$. Since $y$ depends on $x$, the chain rule applies.

::: theorem Differentiating terms in y {#thm-implicit}
If $y$ is a differentiable function of $x$, then for any differentiable function $f$,

$$
\frac{d}{dx}\bigl(f(y)\bigr) = f'(y)\,\frac{dy}{dx}.
$$ {#eq-implicit}

In particular $\dfrac{d}{dx}(y^n) = ny^{n-1}\dfrac{dy}{dx}$, and by the product rule $\dfrac{d}{dx}(xy) = x\dfrac{dy}{dx} + y$.
:::

::: proof
$f(y)$ is a composite function of $x$, with inner function $y$ and outer function $f$. By the chain rule, its derivative is $f'(y)$ times the derivative of the inner function, $\dfrac{dy}{dx}$. For $xy$, the product rule with $u = x$, $v = y$ gives $x\dfrac{dy}{dx} + y\cdot 1$.
:::

Why is it legitimate to differentiate both sides of an equation? Because the equation is true for every point $(x, y)$ on the curve, the two sides are equal as functions of $x$ along the curve, and two functions that are equal everywhere have equal derivatives. This is quite different from an equation such as $x^2 = 4$, which holds for only two values of $x$ and must not be differentiated.

So: differentiate every term on both sides, writing $\dfrac{dy}{dx}$ each time you differentiate something containing $y$, then collect the $\dfrac{dy}{dx}$ terms on one side and factorise.

::: example The circle again {#ex-circle-implicit}
Find the equation of the tangent to the circle $x^2 + y^2 = 25$ at the point $(3, 4)$.
::: solution
Differentiating both sides with respect to $x$:

$$
2x + 2y\frac{dy}{dx} = 0 \quad\Longrightarrow\quad \frac{dy}{dx} = -\frac{x}{y}.
$$

At $(3, 4)$ the gradient is $-\tfrac34$. The tangent is $y - 4 = -\tfrac34(x - 3)$; multiplying by $4$, $4y - 16 = -3x + 9$, so $3x + 4y = 25$.

The formula $-\dfrac{x}{y}$ works on the top half and the bottom half of the circle at once; solving for $y = \pm\sqrt{25 - x^2}$ would have needed two separate calculations.
:::
:::

::: widget plot
f: sqrt(25 - x^2); -sqrt(25 - x^2)
x: -6, 6
y: -6, 6
equal: true
tangent: 3
points: 3,4
caption: The circle $x^2 + y^2 = 25$ drawn as its two halves. The tangent at $(3, 4)$ has gradient $-\tfrac34$, and at any point of the upper half its gradient is $-\dfrac{x}{y}$: drag it round and watch the gradient become very steep near $(\pm5, 0)$, where $y$ is close to $0$.
:::

::: warning Do not forget dy/dx
The derivative of $y^2$ with respect to $x$ is $2y\dfrac{dy}{dx}$, not $2y$. Writing $2y$ treats $y$ as if it were the variable you are differentiating with respect to. Likewise, $xy$ is a product of two things that both depend on $x$, so its derivative is $x\dfrac{dy}{dx} + y$, not $\dfrac{dy}{dx}$ and not $1 \cdot \dfrac{dy}{dx}$. Constants on the right-hand side, such as $25$, differentiate to $0$.
:::

::: example The folium of Descartes {#ex-folium}
Find the gradient of the curve $x^3 + y^3 = 6xy$ at the point $(3, 3)$.
::: solution
Check that the point is on the curve: $27 + 27 = 54 = 6 \times 9$. ✓ Differentiate both sides, using the product rule on $6xy$:

$$
3x^2 + 3y^2\frac{dy}{dx} = 6y + 6x\frac{dy}{dx}.
$$

Collect the $\dfrac{dy}{dx}$ terms:

$$
\bigl(3y^2 - 6x\bigr)\frac{dy}{dx} = 6y - 3x^2 \quad\Longrightarrow\quad \frac{dy}{dx} = \frac{6y - 3x^2}{3y^2 - 6x} = \frac{2y - x^2}{y^2 - 2x}.
$$

At $(3, 3)$: $\dfrac{dy}{dx} = \dfrac{6 - 9}{9 - 6} = -1$. This curve has a loop, and $(3, 3)$ is its tip on the line $y = x$; the tangent there is perpendicular to that line of symmetry.
:::
:::

::: example A product of x and y {#ex-product-implicit}
Find the equation of the normal to the curve $xy^2 + x^2 = 12$ at the point $(2, 2)$.
::: solution
Differentiate, using the product rule on $xy^2$ (with $\dfrac{d}{dx}y^2 = 2y\dfrac{dy}{dx}$):

$$
y^2 + 2xy\frac{dy}{dx} + 2x = 0 \quad\Longrightarrow\quad \frac{dy}{dx} = -\frac{y^2 + 2x}{2xy}.
$$

At $(2, 2)$: $\dfrac{dy}{dx} = -\dfrac{4 + 4}{8} = -1$. The normal has gradient $1$, so its equation is $y - 2 = x - 2$, that is $y = x$.
:::
:::

::: quiz
What is $\dfrac{d}{dx}\bigl(x^2y\bigr)$?
- [ ] $2x\dfrac{dy}{dx}$
- [ ] $2xy$
- [x] $2xy + x^2\dfrac{dy}{dx}$
- [ ] $x^2\dfrac{dy}{dx}$
::: solution
$x^2y$ is a product of $x^2$ and $y$, both of which depend on $x$. The product rule gives $2x \cdot y + x^2 \cdot \dfrac{dy}{dx}$.
:::
:::

## Connected rates of change

When several quantities change with time and are linked by a formula, their rates of change are linked by the chain rule. If a balloon's volume $V$ depends on its radius $r$, and $r$ depends on time $t$, then $V$ depends on $t$ through $r$.

::: theorem Connected rates of change {#thm-rates}
If $A$ is a differentiable function of $r$ and $r$ is a differentiable function of $t$, then

$$
\frac{dA}{dt} = \frac{dA}{dr}\times\frac{dr}{dt}.
$$
:::

::: proof
This is the chain rule [[differentiation/chain-product-quotient#thm-chain]] with $y = A$, $u = r$ and $x = t$.
:::

In a problem, three things are needed: the rate you are given, the rate you want, and a formula linking the two quantities. Differentiating the formula supplies the third rate in the chain.

::: remark Rates at an instant
In a connected-rates problem, substitute the particular values (such as $r = 5$) only *after* differentiating. The formula $V = \tfrac43\pi r^3$ holds at every moment, so it can be differentiated with respect to time; the statement $r = 5$ holds at one moment only, and differentiating it would wrongly give $\dfrac{dr}{dt} = 0$. A careful solution states the three rates by name first — "given $\dfrac{dV}{dt}$, want $\dfrac{dr}{dt}$, need $\dfrac{dV}{dr}$" — and checks that they chain together with the unwanted variable cancelling, as fractions would. Units are a good check too: cm³ per second divided by cm³ per cm gives cm per second.
:::

::: example Inflating a balloon {#ex-balloon}
Air is pumped into a spherical balloon at a constant $50$ cm³ per second. How fast is the radius increasing when the radius is $5$ cm?
::: solution
We are given $\dfrac{dV}{dt} = 50$ and want $\dfrac{dr}{dt}$ when $r = 5$. The link is $V = \tfrac43\pi r^3$, so $\dfrac{dV}{dr} = 4\pi r^2$, which is $100\pi$ when $r = 5$. By [[#thm-rates]],

$$
\frac{dV}{dt} = \frac{dV}{dr}\times\frac{dr}{dt} \quad\Longrightarrow\quad 50 = 100\pi\frac{dr}{dt} \quad\Longrightarrow\quad \frac{dr}{dt} = \frac{1}{2\pi} \approx 0.159 \text{ cm/s}.
$$

The radius grows more and more slowly as the balloon gets bigger, because the same volume of air is spread over a larger surface. When the radius is $10$ cm, for instance, $\dfrac{dV}{dr} = 400\pi$ and the radius grows at only $\dfrac{1}{8\pi} \approx 0.040$ cm/s, a quarter of the earlier rate. Anyone who has blown up a balloon knows the feeling: the first breaths make a big difference, the later ones much less.
:::
:::

::: example A sliding ladder {#ex-ladder}
A ladder $5$ m long leans against a vertical wall. Its foot slides away from the wall at $0.5$ m/s. How fast is the top sliding down the wall when the foot is $3$ m from the wall?
::: solution
Let the foot be $x$ m from the wall and the top $y$ m up the wall. By Pythagoras, $x^2 + y^2 = 25$ at every moment. Differentiate with respect to time $t$, implicitly:

$$
2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0 \quad\Longrightarrow\quad \frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}.
$$

When $x = 3$, $y = 4$, and $\dfrac{dx}{dt} = 0.5$, so $\dfrac{dy}{dt} = -\tfrac34 \times 0.5 = -0.375$. The top is sliding down at $0.375$ m/s. (As the foot moves further out and $y$ becomes small, the top falls faster and faster.)
:::
:::

::: quiz
The radius of a circular ripple grows at $2$ cm/s. At the moment the radius is $10$ cm, how fast is the area of the circle growing?
- [ ] $4\pi$ cm²/s
- [ ] $20\pi$ cm²/s
- [x] $40\pi$ cm²/s
- [ ] $200\pi$ cm²/s
::: solution
$A = \pi r^2$, so $\dfrac{dA}{dr} = 2\pi r = 20\pi$ at $r = 10$, and $\dfrac{dA}{dt} = \dfrac{dA}{dr}\times\dfrac{dr}{dt} = 20\pi \times 2 = 40\pi \approx 126$ cm²/s.
:::
:::

::: application Rates in medicine and engineering
Connected rates appear wherever quantities are tied together by geometry or physics. A doctor estimating how fast a tumour's volume grows from measurements of its diameter, an engineer working out how fast the water level rises in a reservoir of irregular shape as a river flows in, and an air-traffic controller judging how fast the distance between two aircraft is shrinking all use the chain rule in exactly this form: one rate is measured, a formula links the quantities, and the rate that matters is calculated.
:::

::: history
In 1638 René Descartes proposed the curve $x^3 + y^3 = 3axy$, now called the folium of Descartes, as a test for Pierre de Fermat's method of tangents. The cycloid attracted many of the best mathematicians of the seventeenth century. Christiaan Huygens showed in his *Horologium oscillatorium* (1673) that a bead sliding down an upside-down cycloid reaches the bottom in the same time wherever it starts, and used this to design more accurate pendulum clocks. In 1696 Johann Bernoulli challenged the mathematicians of Europe to find the curve of fastest descent between two points; the answer, found by him, his brother Jakob, Leibniz and Newton, was again the cycloid.
:::

## Where this leads

This lesson completes the differentiation course. Parametric equations return in [[mechanics/variable-acceleration]], where the position of a moving object is a vector given in terms of time and its velocity is found by differentiating each component. Implicit differentiation is the first step towards partial derivatives at university, and connected rates of change lead to the differential equations of [[integration/differential-equations]], where a rate of change is known and the quantity itself must be found.

::: summary
- A parametric curve $x = f(t)$, $y = g(t)$ has gradient $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$, a function of $t$; substitute the value of $t$ at the point.
- Where $\dfrac{dx}{dt} = 0$ and $\dfrac{dy}{dt} \ne 0$ the tangent is vertical; where both are zero there may be a cusp.
- Implicit differentiation: differentiate every term with respect to $x$; $\dfrac{d}{dx}f(y) = f'(y)\dfrac{dy}{dx}$, and use the product rule for terms such as $xy$.
- Collect the $\dfrac{dy}{dx}$ terms, factorise, and divide; the answer may involve both $x$ and $y$.
- Connected rates: $\dfrac{dA}{dt} = \dfrac{dA}{dr}\times\dfrac{dr}{dt}$. Identify the given rate, the wanted rate and the formula linking the quantities.
- Quantities linked by an equation (such as Pythagoras) can be differentiated implicitly with respect to time.
:::

## Exercises

::: exercise A parametric parabola {level=1 check="4"}
A curve is given by $x = 2t$, $y = t^2 - 3$. Find $\dfrac{dy}{dx}$ in terms of $t$ and its value when $t = 4$.
::: solution
$\dfrac{dx}{dt} = 2$, $\dfrac{dy}{dt} = 2t$, so $\dfrac{dy}{dx} = \dfrac{2t}{2} = t$, which is $4$ when $t = 4$.
:::
:::

::: exercise A circle {level=1 check="-2/3"}
Use implicit differentiation to find the gradient of $x^2 + y^2 = 13$ at the point $(2, 3)$.
::: solution
$2x + 2y\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{x}{y} = -\dfrac23$ at $(2, 3)$.
:::
:::

::: exercise A growing square {level=1 check="2"}
The side of a square is increasing at $0.2$ cm/s. How fast is its area increasing when the side is $5$ cm? Give the answer in cm²/s.
::: solution
$A = s^2$, so $\dfrac{dA}{ds} = 2s = 10$ at $s = 5$, and $\dfrac{dA}{dt} = 10 \times 0.2 = 2$ cm²/s.
:::
:::

::: exercise A trigonometric curve {level=2 check="-2"}
A curve has parametric equations $x = \cos t$, $y = \sin 2t$. Find the gradient at the point where $t = \dfrac{\pi}{6}$.
::: solution
$\dfrac{dx}{dt} = -\sin t$ and $\dfrac{dy}{dt} = 2\cos 2t$. At $t = \dfrac\pi6$: $\dfrac{dx}{dt} = -\dfrac12$ and $\dfrac{dy}{dt} = 2\cos\dfrac\pi3 = 1$. So $\dfrac{dy}{dx} = \dfrac{1}{-1/2} = -2$.
:::
:::

::: exercise Implicit with a product {level=2 check="-1/2"}
Find the gradient of the curve $x^2y + y^3 = 10$ at the point $(3, 1)$.
::: solution
Differentiating, with the product rule on $x^2y$: $2xy + x^2\dfrac{dy}{dx} + 3y^2\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{2xy}{x^2 + 3y^2}$. At $(3, 1)$ this is $-\dfrac{6}{9 + 3} = -\dfrac12$.
:::
:::

::: exercise Filling a cone {level=2 check="5/(2*pi)"}
Water is poured at $10$ cm³/s into a cone standing with its vertex downwards. When the depth of water is $h$ cm, the radius of the water surface is $\tfrac12h$ cm. Find the rate at which the depth is increasing when $h = 4$.
::: hint
Write the volume of water in terms of $h$ only.
:::
::: solution
$V = \tfrac13\pi r^2h = \tfrac13\pi\left(\tfrac12h\right)^2h = \dfrac{\pi h^3}{12}$, so $\dfrac{dV}{dh} = \dfrac{\pi h^2}{4} = 4\pi$ at $h = 4$. Then $\dfrac{dh}{dt} = \dfrac{dV/dt}{dV/dh} = \dfrac{10}{4\pi} = \dfrac{5}{2\pi} \approx 0.796$ cm/s.
:::
:::

::: exercise A hyperbola in disguise {level=3 check="5/3"}
A curve is given by $x = t + \dfrac1t$, $y = t - \dfrac1t$ for $t > 0$. Show that its Cartesian equation is $x^2 - y^2 = 4$, and find the gradient at the point where $t = 2$ in two ways: parametrically and implicitly.
::: solution
$x^2 - y^2 = (x - y)(x + y) = \dfrac2t \cdot 2t = 4$.

Parametrically: $\dfrac{dx}{dt} = 1 - \dfrac1{t^2} = \dfrac34$ and $\dfrac{dy}{dt} = 1 + \dfrac1{t^2} = \dfrac54$ at $t = 2$, so $\dfrac{dy}{dx} = \dfrac53$.

Implicitly: $2x - 2y\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = \dfrac{x}{y}$. At $t = 2$, $x = \dfrac52$ and $y = \dfrac32$, giving $\dfrac{5/2}{3/2} = \dfrac53$ again.
:::
:::

::: exercise Exponentials by implicit differentiation {level=3}
Let $a > 0$ and $y = a^x$. By taking natural logarithms of both sides and differentiating implicitly, prove that $\dfrac{dy}{dx} = a^x\ln a$.
::: hint
$\ln y = x\ln a$, and $\ln a$ is a constant.
:::
::: solution
Taking logarithms, $\ln y = x\ln a$. Differentiating both sides with respect to $x$, using [[#eq-implicit]] with $f = \ln$ on the left:

$$
\frac1y\frac{dy}{dx} = \ln a \quad\Longrightarrow\quad \frac{dy}{dx} = y\ln a = a^x\ln a.
$$

This agrees with [[differentiation/exponentials-and-trig#thm-ax]]. Taking logarithms first is a useful technique for any function with the variable in an exponent, such as $x^x$.
:::
:::

::: exercise Horizontal tangents {level=3 check="sqrt(21)/3"}
Find the points on the curve $x^2 + xy + y^2 = 7$ at which the tangent is horizontal. Give the positive $x$-coordinate as your answer.
::: hint
A horizontal tangent needs $\dfrac{dy}{dx} = 0$, so the numerator of your expression for $\dfrac{dy}{dx}$ must vanish. Then use the equation of the curve.
:::
::: solution
Differentiating: $2x + x\dfrac{dy}{dx} + y + 2y\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{2x + y}{x + 2y}$. This is zero when $y = -2x$ (and then $x + 2y = -3x \ne 0$ unless $x = 0$, which is not on the curve with $y = 0$). Substituting into the curve:

$$
x^2 - 2x^2 + 4x^2 = 3x^2 = 7 \quad\Longrightarrow\quad x = \pm\sqrt{\tfrac73} = \pm\frac{\sqrt{21}}{3}.
$$

The points are $\left(\dfrac{\sqrt{21}}{3}, -\dfrac{2\sqrt{21}}{3}\right)$ and $\left(-\dfrac{\sqrt{21}}{3}, \dfrac{2\sqrt{21}}{3}\right)$, the lowest and highest points of this ellipse. The positive $x$-coordinate is $\dfrac{\sqrt{21}}{3} \approx 1.53$.
:::
:::

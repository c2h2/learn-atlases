A population of bacteria doubles every hour. How fast is it growing at the moment it reaches a million? A Ferris wheel turns steadily; how fast is a seat rising as it passes the level of the hub? Neither question can be answered with powers of $x$. Growth and decay are described by exponential functions, and anything that turns or oscillates by sines and cosines. To find their rates of change we need the derivatives of $e^x$, $\ln x$, $\sin x$ and $\cos x$.

This lesson finds those four derivatives from first principles. Two of the results are strikingly simple: $e^x$ is its own derivative, and the derivative of $\sin x$ is $\cos x$ — provided $x$ is measured in radians. Combined with the chain, product and quotient rules of [[differentiation/chain-product-quotient]], they let us differentiate a huge family of functions, find their stationary points and solve problems about growth and oscillation.

## The exponential function

For an exponential function $f(x) = a^x$ with $a > 0$, the difference quotient has a special form, because $a^{x + h} = a^x a^h$:

$$
\frac{a^{x + h} - a^x}{h} = a^x \cdot \frac{a^h - 1}{h}.
$$

The factor $a^x$ does not involve $h$. So the derivative of $a^x$ is $a^x$ multiplied by the constant $\displaystyle\lim_{h\to0}\frac{a^h - 1}{h}$, which is the gradient of $y = a^x$ where it crosses the $y$-axis. For $a = 2$ this constant is about $0.693$; for $a = 3$ it is about $1.099$. Somewhere between $2$ and $3$ there is a base for which it is exactly $1$. That base is the number $e$ of [[exponentials-and-logarithms/e-and-ln]].

::: definition The number e {#def-e}
The number $e \approx 2.71828$ is the base for which the exponential graph crosses the $y$-axis with gradient exactly $1$:

$$
\lim_{h \to 0}\frac{e^h - 1}{h} = 1.
$$ {#eq-e-limit}

The function $e^x$ is the **exponential function**, also written $\exp(x)$.
:::

::: theorem The derivative of eˣ {#thm-exp}
$$
\frac{d}{dx}\bigl(e^x\bigr) = e^x, \qquad\text{and more generally}\qquad \frac{d}{dx}\bigl(e^{kx}\bigr) = ke^{kx}
$$

for every constant $k$.
:::

::: proof
By the factorisation above and [[#eq-e-limit]],

$$
\frac{d}{dx}\bigl(e^x\bigr) = \lim_{h\to0} e^x\cdot\frac{e^h - 1}{h} = e^x \cdot 1 = e^x.
$$

For $e^{kx}$, let $u = kx$. By the chain rule, $\dfrac{d}{dx}e^{u} = e^{u}\cdot\dfrac{du}{dx} = ke^{kx}$.
:::

So the graph of $y = e^x$ has a remarkable property: at every point, its gradient equals its height. Where $y = 1$ the gradient is $1$; where $y = 20$ the gradient is $20$. This is the mathematical form of "the bigger it gets, the faster it grows", which is why $e^x$ describes populations, compound interest and chain reactions.

::: widget plot
f: a^x; ln(a)*a^x
sliders: a=2:1.5:4:0.01
x: -3, 2.5
y: -0.5, 8
labels: y = a^x; \dfrac{dy}{dx} = a^x \ln a
caption: The graph of $a^x$ and its gradient function. For $a = 2$ the gradient graph lies below the curve, for $a = 3$ above. Move the slider until the two graphs coincide: that happens at $a \approx 2.72$, the number $e$.
:::

::: remark Why e is natural
Every exponential function $a^x$ has a derivative proportional to itself; only the constant of proportionality changes with the base. For base $10$ it is about $2.303$, for base $2$ about $0.693$. Choosing base $e$ makes that constant exactly $1$, just as choosing radians makes the derivative of $\sin x$ exactly $\cos x$ with no stray factor of $\dfrac{\pi}{180}$. This is why mathematicians call $e$ and $\ln$ "natural": they are the choices that make calculus tidy. Any other exponential can be rewritten with base $e$ when it needs differentiating.
:::

The same factorisation gives the derivative for any base. Since $a = e^{\ln a}$, we have $a^x = e^{x\ln a}$, which is $e^{kx}$ with $k = \ln a$.

::: theorem Derivative of aˣ {#thm-ax}
For any constant $a > 0$,

$$
\frac{d}{dx}\bigl(a^x\bigr) = a^x\ln a.
$$
:::

::: proof
Write $a^x = e^{(\ln a)x}$ and apply [[#thm-exp]] with $k = \ln a$: the derivative is $(\ln a)e^{(\ln a)x} = a^x\ln a$.
:::

::: example Exponential terms {#ex-exp}
Differentiate $y = 3e^{2x} - 5e^{-x}$ and find the gradient at $x = 0$. Find also the gradient of $y = 2^x$ at $x = 3$.
::: solution
By [[#thm-exp]], $\dfrac{d}{dx}(3e^{2x}) = 6e^{2x}$ and $\dfrac{d}{dx}(-5e^{-x}) = -5 \times (-1)e^{-x} = 5e^{-x}$. So

$$
\frac{dy}{dx} = 6e^{2x} + 5e^{-x},
$$

and at $x = 0$ the gradient is $6 + 5 = 11$.

For $y = 2^x$, [[#thm-ax]] gives $\dfrac{dy}{dx} = 2^x\ln 2$, which at $x = 3$ is $8\ln 2 \approx 5.55$.
:::
:::

::: example A cooling cup of tea {#ex-tea}
The temperature of a cup of tea $t$ minutes after it is poured is modelled by $T = 20 + 70e^{-0.05t}$ degrees Celsius. Find the rate at which the tea is cooling after $10$ minutes, and explain why the rate of cooling gets smaller as time goes on.
::: solution
The constant $20$ has derivative $0$, and by [[#thm-exp]] with $k = -0.05$,

$$
\frac{dT}{dt} = 70 \times (-0.05)e^{-0.05t} = -3.5e^{-0.05t}.
$$

At $t = 10$ this is $-3.5e^{-0.5} \approx -2.12$, so the tea is cooling at about $2.12$ °C per minute. The negative sign says the temperature is falling.

Notice that $70e^{-0.05t} = T - 20$, so $\dfrac{dT}{dt} = -0.05(T - 20)$: the tea cools at a rate proportional to how much hotter it is than the room, at $20$ °C. As the tea approaches room temperature, the difference shrinks, and so does the rate of cooling. This is Newton's law of cooling.
:::
:::

::: warning eˣ is not a power of x
The power rule does not apply to $e^x$: the variable is in the exponent, not the base. Writing $\dfrac{d}{dx}e^{x} = xe^{x - 1}$, or $\dfrac{d}{dx}e^{3x} = 3xe^{3x - 1}$, is a very common error. Compare $x^3$ (variable base, fixed power: derivative $3x^2$) with $3^x$ (fixed base, variable power: derivative $3^x\ln 3$).
:::

## The natural logarithm

The natural logarithm $\ln x$ is the inverse of $e^x$: $y = \ln x$ means $x = e^y$, for $x > 0$. The rule for inverses from [[differentiation/chain-product-quotient#thm-inverse]] gives its derivative at once.

::: theorem The derivative of ln x {#thm-ln}
For $x > 0$,

$$
\frac{d}{dx}(\ln x) = \frac1x.
$$
:::

::: proof
Let $y = \ln x$, so $x = e^y$. Then $\dfrac{dx}{dy} = e^y = x$, and by the rule for the derivative of an inverse,

$$
\frac{dy}{dx} = \frac{1}{\;dx/dy\;} = \frac{1}{x}.
$$
:::

This fills a gap. The power rule gives every power of $x$ as a derivative — $x^2$ from $\tfrac13x^3$, $x^{-2}$ from $-x^{-1}$ — except $x^{-1}$, because $nx^{n-1}$ can never produce $x^{-1}$ (that would need $n = 0$). The function whose derivative is $\dfrac1x$ is the logarithm, which will matter a great deal in [[integration/standard-integrals]].

Combined with the chain rule, $\dfrac{d}{dx}\ln\bigl(f(x)\bigr) = \dfrac{f'(x)}{f(x)}$: the derivative of the inside, over the inside.

The graph of $y = \ln x$ shows the derivative at work. For small $x$ the gradient $\dfrac1x$ is large, so the curve climbs steeply out of its vertical asymptote $x = 0$. As $x$ grows, the gradient shrinks towards zero, so the curve keeps rising but ever more slowly: to go from $\ln x = 10$ to $\ln x = 11$, $x$ must grow from about $22\,000$ to about $60\,000$. Yet the gradient is never zero, so the logarithm has no maximum and increases without limit.

::: example Logarithms {#ex-ln}
Differentiate (a) $y = \ln(x^2 + 1)$; (b) $y = \ln(5x)$; (c) $y = \ln\left(\dfrac{x^3}{\sqrt{x + 1}}\right)$, for $x > 0$.
::: solution
(a) By the chain rule, $\dfrac{dy}{dx} = \dfrac{2x}{x^2 + 1}$.

(b) By the chain rule, $\dfrac{dy}{dx} = \dfrac{5}{5x} = \dfrac1x$. Alternatively, $\ln(5x) = \ln 5 + \ln x$, and $\ln 5$ is a constant. The graphs of $\ln(5x)$ and $\ln x$ differ by a vertical shift, so they have the same gradient everywhere.

(c) Use the laws of logarithms from [[exponentials-and-logarithms/laws-of-logarithms]] *before* differentiating: $y = 3\ln x - \tfrac12\ln(x + 1)$. Then

$$
\frac{dy}{dx} = \frac3x - \frac{1}{2(x + 1)}.
$$

Without the laws of logarithms this would need the chain rule and the quotient rule together.
:::
:::

::: quiz
What is $\dfrac{d}{dx}\ln(2x)$?
- [ ] $\dfrac{2}{x}$
- [x] $\dfrac{1}{x}$
- [ ] $\dfrac{1}{2x}$
- [ ] $2\ln x$
::: solution
$\ln(2x) = \ln 2 + \ln x$, and the constant $\ln 2$ has derivative $0$, so the answer is $\dfrac1x$. The chain rule agrees: $\dfrac{2}{2x} = \dfrac1x$.
:::
:::

## Sine and cosine

From here on, angles are in **radians**, as in [[trigonometry/radians]]. The derivatives of $\sin x$ and $\cos x$ rest on two limits, which say that for small angles $\sin h \approx h$ and $\cos h \approx 1 - \tfrac12h^2$ — the small-angle approximations.

::: lemma Two trigonometric limits {#lem-trig-limits}
With $h$ in radians,

$$
\lim_{h\to0}\frac{\sin h}{h} = 1 \qquad\text{and}\qquad \lim_{h\to0}\frac{\cos h - 1}{h} = 0.
$$
:::

::: proof
Take $0 < h < \tfrac{\pi}{2}$ and a circle of radius $1$ with centre $O$. Let $A = (1, 0)$ and let $P = (\cos h, \sin h)$, so that angle $AOP$ is $h$, and let the tangent to the circle at $A$ meet the line $OP$ at $T = (1, \tan h)$. Triangle $OAP$ lies inside sector $OAP$, which lies inside triangle $OAT$, so their areas satisfy

$$
\tfrac12\sin h < \tfrac12 h < \tfrac12\tan h.
$$

The area of the sector is $\tfrac12 r^2h = \tfrac12h$ — this is where radians are needed. Dividing by $\tfrac12\sin h > 0$ and taking reciprocals,

$$
\cos h < \frac{\sin h}{h} < 1.
$$

As $h \to 0$, $\cos h \to 1$, so $\dfrac{\sin h}{h}$ is squeezed between two quantities that tend to $1$, and it tends to $1$ as well. For $h < 0$, $\dfrac{\sin h}{h} = \dfrac{\sin(-h)}{-h}$, so the same holds.

For the second limit, multiply top and bottom by $\cos h + 1$ and use $\cos^2h - 1 = -\sin^2h$:

$$
\frac{\cos h - 1}{h} = \frac{-\sin^2 h}{h(\cos h + 1)} = -\frac{\sin h}{h}\cdot\frac{\sin h}{\cos h + 1} \to -1 \cdot \frac{0}{2} = 0.
$$
:::

::: theorem Derivatives of sin x and cos x {#thm-sin}
With $x$ in radians,

$$
\frac{d}{dx}(\sin x) = \cos x, \qquad \frac{d}{dx}(\cos x) = -\sin x.
$$
:::

::: proof
By the addition formula $\sin(x + h) = \sin x\cos h + \cos x\sin h$ from [[trigonometry/addition-formulae]],

$$
\frac{\sin(x + h) - \sin x}{h} = \sin x\cdot\frac{\cos h - 1}{h} + \cos x\cdot\frac{\sin h}{h}.
$$

As $h \to 0$, [[#lem-trig-limits]] shows this tends to $\sin x \cdot 0 + \cos x \cdot 1 = \cos x$.

Similarly, $\cos(x + h) = \cos x\cos h - \sin x\sin h$, so

$$
\frac{\cos(x + h) - \cos x}{h} = \cos x\cdot\frac{\cos h - 1}{h} - \sin x\cdot\frac{\sin h}{h} \to -\sin x.
$$
:::

::: widget plot
f: sin(x); cos(x)
x: -2pi, 2pi
y: -1.5, 1.5
piticks: true
labels: y = \sin x; y = \cos x
tangent: 0
caption: Drag the tangent along $y = \sin x$ and compare its gradient with the height of the cosine graph: they match everywhere. The sine curve is steepest (gradient $\pm1$) where it crosses the axis and flat at its peaks, exactly where $\cos x$ is $\pm1$ and $0$.
:::

::: intuition Going round the circle
Picture a point moving anticlockwise round the unit circle at one unit of arc per second, so that after $x$ seconds it is at $(\cos x, \sin x)$ — this is what measuring angles in radians means. Its velocity is always along the tangent, perpendicular to the radius, with speed $1$. The radius points in the direction $(\cos x, \sin x)$, so the tangent direction is that vector turned through a right angle: $(-\sin x, \cos x)$. The horizontal part of the velocity, $-\sin x$, is the rate of change of $\cos x$; the vertical part, $\cos x$, is the rate of change of $\sin x$. The two derivatives in [[#thm-sin]] are this one picture.
:::

::: warning Radians only
The formula $\dfrac{d}{dx}\sin x = \cos x$ is true only when $x$ is in radians. In degrees, the sector in the proof has area $\dfrac{\pi h}{360}$, not $\tfrac12h$, and the derivative of $\sin x^\circ$ is $\dfrac{\pi}{180}\cos x^\circ$. Always switch your calculator to radians for calculus, and convert any angle given in degrees before differentiating. A wrong mode gives answers that look reasonable but are wrong by a factor of about $57$, which is easy to miss in an exam.
:::

By the chain rule, $\dfrac{d}{dx}\sin(kx) = k\cos(kx)$ and $\dfrac{d}{dx}\cos(kx) = -k\sin(kx)$. The quotient rule then gives the derivative of the tangent function.

::: theorem Derivative of tan x {#thm-tan}
$$
\frac{d}{dx}(\tan x) = \sec^2 x = \frac{1}{\cos^2 x}, \qquad \cos x \ne 0.
$$
:::

::: proof
$\tan x = \dfrac{\sin x}{\cos x}$. By the quotient rule and [[#thm-sin]],

$$
\frac{d}{dx}\left(\frac{\sin x}{\cos x}\right) = \frac{\cos x\cdot\cos x - \sin x\cdot(-\sin x)}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x},
$$

using $\sin^2 x + \cos^2 x = 1$ from [[trigonometry/trig-identities]].
:::

::: example The Ferris wheel {#ex-wheel}
A seat on a Ferris wheel is at height $h = 20 - 18\cos\left(\dfrac{\pi t}{10}\right)$ metres after $t$ minutes. Find the rate at which the seat is rising when $t = 5$, and the greatest rate of rising.
::: solution
By the chain rule,

$$
\frac{dh}{dt} = -18 \times \left(-\sin\frac{\pi t}{10}\right) \times \frac{\pi}{10} = \frac{9\pi}{5}\sin\left(\frac{\pi t}{10}\right).
$$

At $t = 5$, $\sin\dfrac{\pi}{2} = 1$, so the seat is rising at $\dfrac{9\pi}{5} \approx 5.65$ metres per minute. At that moment the height is $20 - 18\cos\dfrac{\pi}{2} = 20$ m, the level of the hub, and since $\sin$ is never more than $1$, this is the greatest rate of rising: the seat climbs fastest as it passes the hub and is momentarily level at the top and the bottom.
:::
:::

Differentiating twice shows something special about sine and cosine. If $y = \sin x$, then $\dfrac{dy}{dx} = \cos x$ and $\dfrac{d^2y}{dx^2} = -\sin x = -y$. The same holds for $\cos x$, and with the chain rule, $y = A\sin(\omega t)$ satisfies $\dfrac{d^2y}{dt^2} = -\omega^2y$. The second derivative is a negative multiple of the function itself.

::: application Springs and pendulums
A mass on a spring is pulled back towards its rest position by a force proportional to how far it has been displaced. By Newton's second law the acceleration, which is the second derivative of the displacement, is then a negative multiple of the displacement: $\dfrac{d^2y}{dt^2} = -\omega^2 y$. As we have just seen, $y = A\sin(\omega t)$ has exactly this property, so the mass oscillates like a sine wave, a motion called **simple harmonic motion**. Small swings of a pendulum, the vibrations of a guitar string and the alternating current in the mains supply are all described by the same equation, which is why sines and cosines are everywhere in physics.
:::

## Combinations

With the chain, product and quotient rules, these derivatives combine freely. The method does not change: identify the last operation, apply the matching rule, and differentiate each piece with the table of standard derivatives — $x^n$, $e^{kx}$, $\ln x$, $\sin kx$, $\cos kx$ and $\tan x$. Then simplify, taking out common factors, because the questions that follow (where is the gradient zero? where is it positive?) need a factorised answer.

::: example A trigonometric maximum {#ex-sin-cos}
Find the stationary points of $y = \sin x + \cos x$ for $0 \le x \le 2\pi$, and their nature.
::: solution
$\dfrac{dy}{dx} = \cos x - \sin x$, which is zero when $\sin x = \cos x$, that is $\tan x = 1$ (dividing by $\cos x$ is safe here, since $\cos x = 0$ would force $\sin x = \pm 1 \ne \cos x$). In the interval, $x = \dfrac{\pi}{4}$ or $x = \dfrac{5\pi}{4}$.

$\dfrac{d^2y}{dx^2} = -\sin x - \cos x = -y$. At $x = \dfrac\pi4$, $y = \dfrac{\sqrt2}{2} + \dfrac{\sqrt2}{2} = \sqrt2$, so $\dfrac{d^2y}{dx^2} = -\sqrt2 < 0$: a maximum. At $x = \dfrac{5\pi}{4}$, $y = -\sqrt2$ and $\dfrac{d^2y}{dx^2} = \sqrt2 > 0$: a minimum.

This agrees with the identity $\sin x + \cos x = \sqrt2\sin\left(x + \dfrac\pi4\right)$ from [[trigonometry/addition-formulae]], a sine wave of amplitude $\sqrt2$.
:::
:::

::: example A product with an exponential {#ex-x2e}
Find and classify the stationary points of $y = x^2e^{-x}$.
::: solution
By the product rule,

$$
\frac{dy}{dx} = 2xe^{-x} + x^2\cdot(-e^{-x}) = xe^{-x}(2 - x).
$$

Since $e^{-x} > 0$ for every $x$, the gradient is zero only when $x = 0$ or $x = 2$. The points are $(0, 0)$ and $(2, 4e^{-2})$.

The sign of $\dfrac{dy}{dx}$ is the sign of $x(2 - x)$: negative for $x < 0$, positive for $0 < x < 2$, negative for $x > 2$. So $(0, 0)$ is a minimum and $\left(2, \dfrac{4}{e^2}\right) \approx (2, 0.541)$ is a maximum.
:::
:::

::: remark Exponentials are never zero
In [[#ex-x2e]] the factor $e^{-x}$ was simply discarded when solving $\dfrac{dy}{dx} = 0$. This is safe because $e^{u} > 0$ for every real $u$, so it can never make a product zero. Take out exponential factors early: it makes the remaining equation much simpler. Never divide by a factor that might be zero, such as $x$ or $\cos x$, without checking that case separately.
:::

::: example A logarithm over x {#ex-lnx}
Show that the greatest value of $y = \dfrac{\ln x}{x}$ for $x > 0$ is $\dfrac1e$.
::: solution
By the quotient rule,

$$
\frac{dy}{dx} = \frac{x\cdot\dfrac1x - \ln x\cdot 1}{x^2} = \frac{1 - \ln x}{x^2}.
$$

This is zero when $\ln x = 1$, that is $x = e$, where $y = \dfrac{\ln e}{e} = \dfrac1e$. For $x < e$, $\ln x < 1$, so $\dfrac{dy}{dx} > 0$; for $x > e$, $\dfrac{dy}{dx} < 0$. So the function increases up to $x = e$ and decreases after it, and its greatest value is $\dfrac1e \approx 0.368$.

A surprising consequence: since $e < 3 < \pi$ and the function decreases beyond $e$, we have $\dfrac{\ln 3}{3} > \dfrac{\ln \pi}{\pi}$, so $\pi\ln 3 > 3\ln\pi$, that is $3^{\pi} > \pi^3$.
:::
:::

::: example A tangent to a trigonometric curve {#ex-trig-tangent}
Find the equation of the tangent to $y = e^{2x}\sin x$ at the origin.
::: solution
By the product rule, $\dfrac{dy}{dx} = 2e^{2x}\sin x + e^{2x}\cos x = e^{2x}(2\sin x + \cos x)$. At $x = 0$ this is $1 \times (0 + 1) = 1$. The curve passes through $(0, 0)$, so the tangent is $y = x$.
:::
:::

::: quiz
What is $\dfrac{d}{dx}\cos(3x^2)$?
- [ ] $-\sin(6x)$
- [ ] $-3\sin(3x^2)$
- [x] $-6x\sin(3x^2)$
- [ ] $6x\sin(3x^2)$
::: solution
The outer function is $\cos$, with derivative $-\sin$, evaluated at the inside $3x^2$; the inner derivative is $6x$. So the derivative is $-\sin(3x^2)\times 6x = -6x\sin(3x^2)$.
:::
:::

::: application Growth rates
If a quantity follows $N = N_0e^{kt}$, then $\dfrac{dN}{dt} = kN$: its rate of growth is proportional to its size, with $k$ the growth rate per unit time. A bacterial culture that doubles every hour has $e^{k} = 2$, so $k = \ln 2 \approx 0.693$ per hour, and when the population is a million it is growing at about $693\,000$ bacteria per hour. Radioactive decay, cooling and the charging of a capacitor follow the same law with $k < 0$. This equation, $\dfrac{dN}{dt} = kN$, is the first differential equation in [[integration/differential-equations]].
:::

::: history
John Napier published the first table of logarithms in 1614, to turn multiplication into addition for astronomers and navigators. The number $e$ emerged during the following century in problems on compound interest and on the area under the hyperbola $y = \dfrac1x$. Leonhard Euler's *Introductio in analysin infinitorum* (1748) set out the exponential and logarithmic functions as inverses of each other, used the letter $e$, and treated sine and cosine as functions of a number rather than as lengths in a triangle — the point of view that makes $\dfrac{d}{dx}\sin x = \cos x$ possible.
:::

## Where this leads

The derivatives in this lesson are the last pieces needed for school differentiation. [[differentiation/implicit-and-parametric]] uses them for curves given by equations in $x$ and $y$ together, and for parametric curves such as circles and cycloids. In [[integration/standard-integrals]] each derivative is turned round to give an integral, and in [[integration/differential-equations]] the property $\dfrac{d}{dx}e^{kx} = ke^{kx}$ solves the equations of growth and decay.

::: summary
- $\dfrac{d}{dx}e^{x} = e^{x}$ and $\dfrac{d}{dx}e^{kx} = ke^{kx}$; $e$ is the base for which $\lim_{h\to0}\dfrac{e^h - 1}{h} = 1$.
- $\dfrac{d}{dx}a^x = a^x\ln a$, because $a^x = e^{x\ln a}$.
- $\dfrac{d}{dx}\ln x = \dfrac1x$ for $x > 0$, and $\dfrac{d}{dx}\ln f(x) = \dfrac{f'(x)}{f(x)}$; simplify with the laws of logarithms first.
- With $x$ in radians: $\dfrac{d}{dx}\sin x = \cos x$, $\dfrac{d}{dx}\cos x = -\sin x$, $\dfrac{d}{dx}\tan x = \sec^2 x$.
- These rest on $\dfrac{\sin h}{h} \to 1$ and $\dfrac{\cos h - 1}{h} \to 0$, proved by comparing areas.
- Combine with the chain, product and quotient rules; factors $e^{u}$ are never zero.
:::

## Exercises

::: exercise An exponential and a power {level=1 check="3"}
Differentiate $y = e^{3x} + 4x^2$ and find the gradient at $x = 0$.
::: solution
$\dfrac{dy}{dx} = 3e^{3x} + 8x$, which is $3$ at $x = 0$.
:::
:::

::: exercise A logarithm {level=1 check="5/2"}
Find the gradient of $y = 5\ln x$ at $x = 2$.
::: solution
$\dfrac{dy}{dx} = \dfrac5x = \dfrac52$ at $x = 2$.
:::
:::

::: exercise Sine and cosine {level=1 check="2"}
Differentiate $y = \sin 2x + \cos x$ and find the gradient at $x = 0$.
::: solution
$\dfrac{dy}{dx} = 2\cos 2x - \sin x$, which is $2 - 0 = 2$ at $x = 0$.
:::
:::

::: exercise A product {level=2 check="3*e^2"}
Find the gradient of $y = xe^{2x}$ at $x = 1$, giving an exact answer.
::: solution
$\dfrac{dy}{dx} = e^{2x} + 2xe^{2x} = e^{2x}(1 + 2x)$. At $x = 1$ this is $3e^2 \approx 22.2$.
:::
:::

::: exercise Logarithm of a quadratic {level=2 check="1/2"}
Find the gradient of $y = \ln(x^2 + 3)$ at $x = 1$.
::: solution
$\dfrac{dy}{dx} = \dfrac{2x}{x^2 + 3} = \dfrac{2}{4} = \dfrac12$ at $x = 1$.
:::
:::

::: exercise A tangent line {level=2 check="-1"}
Find the equation of the tangent to $y = e^x\cos x$ at the point where $x = 0$, and the $x$-coordinate of the point where it crosses the $x$-axis.
::: solution
At $x = 0$, $y = 1$. $\dfrac{dy}{dx} = e^x\cos x - e^x\sin x = e^x(\cos x - \sin x)$, which is $1$ at $x = 0$. The tangent is $y = x + 1$, crossing the $x$-axis at $x = -1$.
:::
:::

::: exercise The minimum of x ln x {level=2 check="-1/e"}
Find the minimum value of $y = x\ln x$ for $x > 0$.
::: solution
$\dfrac{dy}{dx} = \ln x + x\cdot\dfrac1x = \ln x + 1$, zero when $\ln x = -1$, so $x = e^{-1}$. $\dfrac{d^2y}{dx^2} = \dfrac1x > 0$, so it is a minimum, with $y = e^{-1}\ln e^{-1} = -\dfrac1e \approx -0.368$.
:::
:::

::: exercise The cosine from first principles {level=3}
Prove that $\dfrac{d}{dx}(\cos x) = -\sin x$ in a different way, by writing $\cos x = \sin\left(\dfrac{\pi}{2} - x\right)$ and using the chain rule.
::: hint
You also need $\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$.
:::
::: solution
Let $u = \dfrac{\pi}{2} - x$, so $\cos x = \sin u$ and $\dfrac{du}{dx} = -1$. By the chain rule and [[#thm-sin]],

$$
\frac{d}{dx}(\cos x) = \cos u \cdot (-1) = -\cos\left(\frac{\pi}{2} - x\right) = -\sin x.
$$
:::
:::

::: exercise A damped oscillation {level=3 check="exp(-pi/4)*sqrt(2)/2"}
Find the greatest value of $y = e^{-x}\sin x$ for $0 \le x \le \pi$.
::: hint
Factorise the derivative, and remember that $e^{-x}$ is never zero.
:::
::: solution
$\dfrac{dy}{dx} = -e^{-x}\sin x + e^{-x}\cos x = e^{-x}(\cos x - \sin x)$, zero when $\tan x = 1$, so $x = \dfrac{\pi}{4}$ in the interval. At the end points $y = 0$, and at $x = \dfrac\pi4$,

$$
y = e^{-\pi/4}\sin\frac{\pi}{4} = \frac{\sqrt2}{2}e^{-\pi/4} \approx 0.322,
$$

which is positive, so it is the greatest value (by comparing with the end values, as in [[differentiation/optimisation]]).
:::
:::

::: exercise Steepness of a tangent graph {level=3 check="6"}
Find the gradient of $y = \tan 3x$ at $x = \dfrac{\pi}{12}$, and explain why the graph of $y = \tan 3x$ has no stationary points.
::: solution
By the chain rule and [[#thm-tan]], $\dfrac{dy}{dx} = 3\sec^2 3x = \dfrac{3}{\cos^2 3x}$. At $x = \dfrac{\pi}{12}$, $3x = \dfrac\pi4$ and $\cos^2\dfrac\pi4 = \dfrac12$, so the gradient is $6$. Since $\cos^2 3x \le 1$ wherever it is defined, $\dfrac{dy}{dx} \ge 3 > 0$: the gradient is never zero, so there are no stationary points, and the graph rises on every branch.
:::
:::

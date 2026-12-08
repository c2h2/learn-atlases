The temperature in a city rises and falls through the day roughly like a sine curve; a radioactive sample decays like $e^{-kt}$; the concentration of a medicine in the blood can be described by a fraction of polynomials. To find totals and averages for any of these we need to integrate functions such as $\sin 3x$, $e^{-0.2t}$, $\tan x$, $\sin^2 x$ and $\dfrac{5x + 1}{(x - 1)(x + 2)}$. None of them is in the short table of [[integration/antiderivatives]].

This lesson completes the table. Almost nothing in it is new in principle: each result is a derivative read backwards, combined with the two shortcuts of [[integration/integration-by-substitution]] — a linear function inside, and a derivative over its function. What is new is the preparation. A trigonometric identity can turn a square that cannot be integrated into a sum that can, and splitting a fraction into **partial fractions**, as in [[functions-and-graphs/partial-fractions]], turns one hard fraction into several easy logarithms. Knowing which rewriting to try is the skill this lesson builds.

## Exponentials and reciprocals of linear functions

By [[integration/integration-by-substitution#thm-linear-inner]], replacing $x$ by $ax + b$ inside a function divides its integral by $a$. Applied to the standard integrals, this gives a family of results used constantly.

::: theorem Linear functions inside {#thm-exp-linear}
For constants $a \ne 0$, $b$ and $k \ne 0$:

$$
\int e^{kx}\,dx = \frac1ke^{kx} + c, \qquad \int e^{ax + b}\,dx = \frac1ae^{ax + b} + c,
$$

$$
\int \frac{1}{ax + b}\,dx = \frac1a\ln\lvert ax + b\rvert + c, \qquad \int a^x\,dx = \frac{a^x}{\ln a} + c \quad (a > 0,\ a \ne 1).
$$
:::

::: proof
The first three follow from [[integration/integration-by-substitution#thm-linear-inner]] with $F(u) = e^u$ and $F(u) = \ln\lvert u\rvert$. For the last, write $a^x = e^{x\ln a}$, which is $e^{kx}$ with $k = \ln a \ne 0$. So $\displaystyle\int a^x\,dx = \frac{e^{x\ln a}}{\ln a} + c = \frac{a^x}{\ln a} + c$. Each can be checked by differentiating with the chain rule.
:::

::: example A mixture {#ex-mixture}
Find $\displaystyle\int \left(e^{2x} + \frac{3}{2x - 1} + 5^x\right)dx$, and evaluate $\displaystyle\int_0^{\ln 2} e^{3x}\,dx$.
::: solution
Term by term, with [[#thm-exp-linear]]:

$$
\int \left(e^{2x} + \frac{3}{2x - 1} + 5^x\right)dx = \frac12e^{2x} + \frac32\ln\lvert 2x - 1\rvert + \frac{5^x}{\ln 5} + c.
$$

For the definite integral, $e^{3\ln 2} = \bigl(e^{\ln 2}\bigr)^3 = 2^3 = 8$, so

$$
\int_0^{\ln 2} e^{3x}\,dx = \left[\frac13e^{3x}\right]_0^{\ln 2} = \frac13(8 - 1) = \frac73.
$$
:::
:::

::: warning Divide by the coefficient, and watch its sign
The commonest slip is to forget the factor $\dfrac1a$: $\displaystyle\int\frac{1}{2x - 1}\,dx$ is $\tfrac12\ln\lvert 2x - 1\rvert + c$, not $\ln\lvert 2x - 1\rvert + c$. When the coefficient of $x$ is negative, the factor is negative too: $\displaystyle\int \frac{1}{3 - x}\,dx = -\ln\lvert 3 - x\rvert + c$, and $\displaystyle\int e^{-x}\,dx = -e^{-x} + c$. Remember also that the shortcut is for *linear* insides only: $\displaystyle\int e^{x^2}\,dx$ is not $\dfrac{e^{x^2}}{2x}$.
:::

::: quiz
What is $\displaystyle\int_0^{2} e^{-x/2}\,dx$?
- [x] $2 - 2e^{-1}$
- [ ] $\tfrac12 - \tfrac12e^{-1}$
- [ ] $1 - e^{-1}$
- [ ] $2e^{-1} - 2$
::: solution
The coefficient of $x$ is $-\tfrac12$, so $\displaystyle\int e^{-x/2}\,dx = -2e^{-x/2}$. Then $\bigl[-2e^{-x/2}\bigr]_0^2 = -2e^{-1} + 2 = 2 - 2e^{-1} \approx 1.26$. Multiplying by $-\tfrac12$ instead of dividing gives the second option.
:::
:::

::: widget plot
f: e^(k*x); e^(k*x)/k
sliders: k=1:-2:2:0.1
x: -3, 3
y: -2, 8
labels: y = e^{kx}; y = \tfrac1ke^{kx}
tangent: 0.5
caption: The function $e^{kx}$ and its antiderivative $\tfrac1ke^{kx}$. Move the slider: for $k > 1$ the antiderivative lies below the function, for $0 < k < 1$ above it, and for negative $k$ it turns upside down, because dividing by a negative $k$ flips the sign. At $k = 1$ the two graphs coincide. (Avoid $k = 0$, where there is no antiderivative of this form.)
:::

## Trigonometric functions

Reading the derivatives of [[differentiation/exponentials-and-trig]] backwards, and allowing a linear function inside, gives the trigonometric integrals. All of them assume $x$ is in radians.

::: theorem Trigonometric integrals {#thm-trig}
For a constant $k \ne 0$:

$$
\int \sin kx\,dx = -\frac1k\cos kx + c, \qquad \int \cos kx\,dx = \frac1k\sin kx + c, \qquad \int \sec^2 kx\,dx = \frac1k\tan kx + c,
$$

$$
\int \tan x\,dx = \ln\lvert\sec x\rvert + c.
$$
:::

::: proof
The first three are the derivatives $\dfrac{d}{dx}\cos x = -\sin x$, $\dfrac{d}{dx}\sin x = \cos x$ and $\dfrac{d}{dx}\tan x = \sec^2 x$ read backwards, with [[integration/integration-by-substitution#thm-linear-inner]] for the factor $\dfrac1k$.

For $\tan x$, write $\tan x = \dfrac{\sin x}{\cos x} = -\dfrac{-\sin x}{\cos x}$. The numerator $-\sin x$ is the derivative of the denominator $\cos x$, so by [[integration/integration-by-substitution#thm-log]]

$$
\int \tan x\,dx = -\ln\lvert\cos x\rvert + c = \ln\left\lvert\frac{1}{\cos x}\right\rvert + c = \ln\lvert\sec x\rvert + c,
$$

using the law $-\ln A = \ln\dfrac1A$ from [[exponentials-and-logarithms/laws-of-logarithms]].
:::

::: example Sines, cosines and tangents {#ex-trig}
Find (a) $\displaystyle\int \bigl(\sec^2 2x + 6\sin 3x\bigr)\,dx$ and (b) $\displaystyle\int_0^{\pi/4} \tan x\,dx$.
::: solution
(a) By [[#thm-trig]],

$$
\int \bigl(\sec^2 2x + 6\sin 3x\bigr)\,dx = \frac12\tan 2x - 2\cos 3x + c.
$$

(b)

$$
\int_0^{\pi/4} \tan x\,dx = \Bigl[\ln\lvert\sec x\rvert\Bigr]_0^{\pi/4} = \ln\sqrt2 - \ln 1 = \frac12\ln 2 \approx 0.347,
$$

since $\sec\dfrac\pi4 = \dfrac{1}{\cos(\pi/4)} = \sqrt2$ and $\sec 0 = 1$.
:::
:::

### The average value of a function

Integrals of sines and cosines often appear when we want an average of something that goes up and down. The average of finitely many numbers is their sum divided by how many there are; for a function, the sum becomes an integral and the count becomes the length of the interval.

::: definition Mean value of a function {#def-mean}
The **mean value** of a continuous function $f$ on the interval $[a, b]$ is

$$
\bar f = \frac{1}{b - a}\int_a^b f(x)\,dx.
$$

It is the height of the rectangle on $[a, b]$ that has the same area as the region under the curve.
:::

::: example An average daytime temperature {#ex-temperature}
On a spring day the temperature $t$ hours after midnight is modelled by $T = 15 - 5\cos\left(\dfrac{\pi t}{12}\right)$ °C. Find the mean temperature (a) over the whole day and (b) between 06:00 and 18:00.
::: solution
By [[#thm-trig]] with $k = \dfrac{\pi}{12}$, $\displaystyle\int \cos\left(\frac{\pi t}{12}\right)dt = \frac{12}{\pi}\sin\left(\frac{\pi t}{12}\right) + c$.

(a) Over $0 \le t \le 24$ the sine term is $\sin 2\pi - \sin 0 = 0$, so

$$
\bar T = \frac{1}{24}\left[15t - \frac{60}{\pi}\sin\left(\frac{\pi t}{12}\right)\right]_0^{24} = \frac{1}{24}(360 - 0) = 15 \text{ °C}.
$$

Over a whole cycle the cosine averages to zero, as its graph is as much below the axis as above it.

(b) Over $6 \le t \le 18$, $\sin\left(\dfrac{18\pi}{12}\right) - \sin\left(\dfrac{6\pi}{12}\right) = \sin\dfrac{3\pi}{2} - \sin\dfrac\pi2 = -1 - 1 = -2$. So

$$
\bar T = \frac{1}{12}\left[15 \times 12 - \frac{60}{\pi}\times(-2)\right] = 15 + \frac{10}{\pi} \approx 18.2 \text{ °C}.
$$

The daytime average is higher, because the warmest part of the day, $T = 20$ °C at $t = 12$, lies in the middle of that interval.
:::
:::

## Using identities first

Some trigonometric functions cannot be integrated as they stand but become easy after an identity. The most important are the squares $\sin^2 x$ and $\cos^2 x$. Neither is the derivative of anything obvious, and the reverse chain rule does not apply, because no factor $\cos x$ or $\sin x$ is left over. The double-angle formulae of [[trigonometry/addition-formulae]] remove the squares.

::: theorem Squares of sine and cosine {#thm-squares}
$$
\int \sin^2 x\,dx = \frac x2 - \frac14\sin 2x + c, \qquad \int \cos^2 x\,dx = \frac x2 + \frac14\sin 2x + c.
$$
:::

::: proof
From $\cos 2x = 1 - 2\sin^2 x = 2\cos^2 x - 1$ we get

$$
\sin^2 x = \tfrac12(1 - \cos 2x), \qquad \cos^2 x = \tfrac12(1 + \cos 2x).
$$

Integrating term by term with [[#thm-trig]], $\displaystyle\int \tfrac12(1 - \cos 2x)\,dx = \tfrac12x - \tfrac14\sin 2x + c$, and similarly for $\cos^2 x$.
:::

::: widget plot
f: sin(x)^2; (1 - cos(2x))/2; 1/2
x: -0.5, 6.8
y: -0.3, 1.3
shade: 0, pi
piticks: true
labels: \sin^2 x; \tfrac12(1 - \cos 2x); y = \tfrac12
caption: The graphs of $\sin^2 x$ and $\tfrac12(1 - \cos 2x)$ lie exactly on top of each other: they are the same function. The curve oscillates evenly about the line $y = \tfrac12$, so over $[0, \pi]$ the shaded area is the same as that of a rectangle of height $\tfrac12$, namely $\tfrac\pi2$.
:::

::: intuition Why the answer contains x/2
Since $\sin^2 x + \cos^2 x = 1$ for every $x$, the two squares share out the value $1$ between them. Over a long stretch, by symmetry, neither can take more than the other on average, so each must average $\tfrac12$. That is the term $\dfrac x2$ in both integrals: the steady part, growing at rate $\tfrac12$. The extra term $\pm\tfrac14\sin 2x$ is the wobble on top, which never grows beyond $\tfrac14$ in size, and it has opposite signs for the two squares, so that the two integrals add up to $x$, the integral of $1$.
:::

::: quiz
What is $\displaystyle\int_0^{2\pi} \cos^2 3x\,dx$?
- [ ] $0$
- [x] $\pi$
- [ ] $2\pi$
- [ ] $\dfrac\pi3$
::: solution
$\cos^2 3x = \tfrac12(1 + \cos 6x)$, and $\cos 6x$ goes through six whole cycles on $[0, 2\pi]$, so its integral is $0$. What remains is $\displaystyle\int_0^{2\pi}\tfrac12\,dx = \pi$. The average value of a squared sine or cosine over whole cycles is always $\tfrac12$, whatever the frequency.
:::
:::

::: example An average value {#ex-average}
Evaluate $\displaystyle\int_0^{\pi/2} \sin^2 x\,dx$.
::: solution
By [[#thm-squares]],

$$
\int_0^{\pi/2} \sin^2 x\,dx = \left[\frac x2 - \frac14\sin 2x\right]_0^{\pi/2} = \left(\frac\pi4 - \frac14\sin\pi\right) - 0 = \frac\pi4.
$$

The interval has length $\dfrac\pi2$, so the average value of $\sin^2 x$ over it is $\dfrac{\pi/4}{\pi/2} = \dfrac12$, as the figure suggests.
:::
:::

::: warning sin² x is not a power you can raise
It is tempting to integrate $\sin^2 x$ like a power, writing $\dfrac{\sin^3 x}{3}$. But that is the integral of $\sin^2 x\cos x$, because differentiating $\dfrac{\sin^3 x}{3}$ produces the extra factor $\cos x$ from the chain rule. Without that factor, use the double-angle identity. In the same way, $\displaystyle\int \tan^2 x\,dx$ is not $\dfrac{\tan^3 x}{3}$; use $\tan^2 x = \sec^2 x - 1$ from [[trigonometry/trig-identities]], which gives $\tan x - x + c$.
:::

::: application Mains electricity
The voltage of mains electricity varies like $V = V_0\sin(2\pi ft)$, where $f$ is the frequency (50 cycles per second in the UK). Its mean value over a cycle is zero, yet it clearly delivers power. The power in a heater is proportional to $V^2$, so what matters is the mean of $\sin^2$, which by the double-angle identity is exactly $\tfrac12$ over each cycle. The **root mean square** voltage, $\sqrt{\text{mean of }V^2} = \dfrac{V_0}{\sqrt2}$, is the steady voltage that would deliver the same power. The familiar figure of $230$ volts is this root mean square value; the peak voltage is about $230\sqrt2 \approx 325$ volts.
:::

Other identities help in the same way: $\sin x\cos x = \tfrac12\sin 2x$; $\tan^2 x = \sec^2 x - 1$; and the product formulae turn a product such as $\sin 3x\cos x$ into a sum. The aim is always to reach a sum of functions of the form $\sin kx$, $\cos kx$, $\sec^2 kx$ or a constant.

::: example A product of a sine and a cosine {#ex-product}
Evaluate $\displaystyle\int_0^{\pi/4} 2\sin 3x\cos x\,dx$.
::: solution
From the addition formulae, $\sin(A + B) + \sin(A - B) = 2\sin A\cos B$. With $A = 3x$ and $B = x$:

$$
2\sin 3x\cos x = \sin 4x + \sin 2x.
$$

So

$$
\int_0^{\pi/4} \bigl(\sin 4x + \sin 2x\bigr)\,dx = \left[-\frac14\cos 4x - \frac12\cos 2x\right]_0^{\pi/4} = \left(\frac14 - 0\right) - \left(-\frac14 - \frac12\right) = 1,
$$

using $\cos\pi = -1$, $\cos\dfrac\pi2 = 0$ and $\cos 0 = 1$.
:::
:::

## Derivative over function

The rule $\displaystyle\int \frac{f'(x)}{f(x)}\,dx = \ln\lvert f(x)\rvert + c$ from [[integration/integration-by-substitution#thm-log]] deserves a second look, because it is hiding in many integrals that do not look like logarithms at first. We used it above for $\tan x$. Whenever the integrand is a fraction, check whether the top is a constant multiple of the derivative of the bottom.

::: example Spotting a logarithm {#ex-log}
Find (a) $\displaystyle\int \frac{2x + 3}{x^2 + 3x + 1}\,dx$, (b) $\displaystyle\int \cot x\,dx$ and (c) $\displaystyle\int_0^{\ln 3} \frac{e^x}{e^x + 1}\,dx$.
::: solution
(a) The derivative of $x^2 + 3x + 1$ is $2x + 3$, exactly the numerator, so the integral is $\ln\bigl\lvert x^2 + 3x + 1\bigr\rvert + c$.

(b) $\cot x = \dfrac{\cos x}{\sin x}$, and $\cos x$ is the derivative of $\sin x$, so $\displaystyle\int\cot x\,dx = \ln\lvert\sin x\rvert + c$.

(c) The derivative of $e^x + 1$ is $e^x$, so

$$
\int_0^{\ln 3} \frac{e^x}{e^x + 1}\,dx = \Bigl[\ln\bigl(e^x + 1\bigr)\Bigr]_0^{\ln 3} = \ln 4 - \ln 2 = \ln 2.
$$
:::
:::

## Partial fractions

A fraction such as $\dfrac{5x + 1}{(x - 1)(x + 2)}$ does not fit any rule so far: the top is not a multiple of the derivative of the bottom. But in [[functions-and-graphs/partial-fractions]] we learned to split such a fraction into simpler ones whose denominators are the factors. Each of those integrates to a logarithm.

::: theorem Integrating with partial fractions {#thm-pf}
If $a \ne b$, then

$$
\int \frac{1}{(x - a)(x - b)}\,dx = \frac{1}{a - b}\ln\left\lvert\frac{x - a}{x - b}\right\rvert + c.
$$

More generally, a proper fraction whose denominator is a product of distinct linear factors integrates to a sum of logarithms, one for each factor.
:::

::: proof
Look for constants with $\dfrac{1}{(x - a)(x - b)} = \dfrac{A}{x - a} + \dfrac{B}{x - b}$, that is, $1 = A(x - b) + B(x - a)$. Putting $x = a$ gives $A = \dfrac{1}{a - b}$; putting $x = b$ gives $B = \dfrac{1}{b - a} = -\dfrac{1}{a - b}$. So

$$
\int \frac{1}{(x - a)(x - b)}\,dx = \frac{1}{a - b}\bigl(\ln\lvert x - a\rvert - \ln\lvert x - b\rvert\bigr) + c = \frac{1}{a - b}\ln\left\lvert\frac{x - a}{x - b}\right\rvert + c.
$$

The general statement follows in the same way: the partial fractions $\dfrac{A}{px + q}$ each integrate to $\dfrac Ap\ln\lvert px + q\rvert$ by [[#thm-exp-linear]].
:::

::: example Distinct linear factors {#ex-pf}
Evaluate $\displaystyle\int_2^4 \frac{5x + 1}{(x - 1)(x + 2)}\,dx$, giving the answer as a single logarithm.
::: solution
**Split.** $\dfrac{5x + 1}{(x - 1)(x + 2)} = \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$ means $5x + 1 = A(x + 2) + B(x - 1)$. At $x = 1$: $6 = 3A$, so $A = 2$. At $x = -2$: $-9 = -3B$, so $B = 3$.

**Integrate.** On $[2, 4]$ both $x - 1$ and $x + 2$ are positive, so the modulus signs can be dropped:

$$
\int_2^4 \left(\frac{2}{x - 1} + \frac{3}{x + 2}\right)dx = \Bigl[2\ln(x - 1) + 3\ln(x + 2)\Bigr]_2^4 = (2\ln 3 + 3\ln 6) - (2\ln 1 + 3\ln 4).
$$

**Simplify** with the laws of logarithms: $2\ln 3 + 3\ln 6 - 3\ln 4 = \ln 9 + \ln\dfrac{216}{64} = \ln\left(9 \times \dfrac{27}{8}\right) = \ln\dfrac{243}{8} \approx 3.41$.
:::
:::

When the denominator has a repeated factor, the partial fractions include a term such as $\dfrac{C}{(x - 1)^2}$. That one does not give a logarithm: it is a power, $C(x - 1)^{-2}$, which integrates to $-\dfrac{C}{x - 1}$.

::: example A repeated factor {#ex-repeated}
Given that $\dfrac{3x + 1}{(x + 1)(x - 1)^2} = -\dfrac{1}{2(x + 1)} + \dfrac{1}{2(x - 1)} + \dfrac{2}{(x - 1)^2}$, evaluate $\displaystyle\int_2^3 \frac{3x + 1}{(x + 1)(x - 1)^2}\,dx$.
::: solution
Integrate the three terms separately:

$$
\int_2^3 \ldots\,dx = \left[-\frac12\ln(x + 1) + \frac12\ln(x - 1) - \frac{2}{x - 1}\right]_2^3.
$$

At $x = 3$: $-\tfrac12\ln 4 + \tfrac12\ln 2 - 1$. At $x = 2$: $-\tfrac12\ln 3 + 0 - 2$. Subtracting,

$$
\tfrac12\bigl(\ln 2 + \ln 3 - \ln 4\bigr) + 1 = \tfrac12\ln\tfrac32 + 1 \approx 1.20.
$$

(Check the given split by putting the three fractions over the common denominator $2(x + 1)(x - 1)^2$: the numerator is $-(x - 1)^2 + (x + 1)(x - 1) + 4(x + 1) = 6x + 2$, which is $2(3x + 1)$.)
:::
:::

::: remark Improper fractions: divide first
Partial fractions need a **proper** fraction, with the degree of the top less than the degree of the bottom. If not, divide first. For example $\dfrac{x^2 + 1}{x^2 - 1} = 1 + \dfrac{2}{x^2 - 1} = 1 + \dfrac{1}{x - 1} - \dfrac{1}{x + 1}$, so $\displaystyle\int \frac{x^2 + 1}{x^2 - 1}\,dx = x + \ln\left\lvert\frac{x - 1}{x + 1}\right\rvert + c$. Forgetting the division gives an answer with no $x$ term, which is wrong for large $x$, where the integrand is close to $1$.
:::

::: example Three fractions that look alike {#ex-three}
Find (a) $\displaystyle\int \frac{2x}{x^2 - 1}\,dx$, (b) $\displaystyle\int \frac{2}{x^2 - 1}\,dx$ and (c) $\displaystyle\int \frac{2x^3}{x^2 - 1}\,dx$.
::: solution
The three denominators are the same, but each fraction needs a different method.

(a) The top, $2x$, is the derivative of the bottom. So the integral is $\ln\bigl\lvert x^2 - 1\bigr\rvert + c$.

(b) The top is a constant, not a multiple of $2x$, so the logarithm rule does not apply. Use partial fractions: $\dfrac{2}{(x - 1)(x + 1)} = \dfrac{1}{x - 1} - \dfrac{1}{x + 1}$, so the integral is $\ln\lvert x - 1\rvert - \ln\lvert x + 1\rvert + c = \ln\left\lvert\dfrac{x - 1}{x + 1}\right\rvert + c$.

(c) The fraction is improper (degree $3$ over degree $2$), so divide first: $2x^3 = 2x(x^2 - 1) + 2x$, so $\dfrac{2x^3}{x^2 - 1} = 2x + \dfrac{2x}{x^2 - 1}$. The second part is (a) again, so the integral is $x^2 + \ln\bigl\lvert x^2 - 1\bigr\rvert + c$.

The lesson: before reaching for partial fractions, check whether the fraction is improper and whether the top is the derivative of the bottom. Both checks take seconds and can save a lot of work.
:::
:::

::: quiz
Which is $\displaystyle\int \frac{1}{x(x + 1)}\,dx$ for $x > 0$?
- [ ] $\ln x \cdot \ln(x + 1) + c$
- [x] $\ln\dfrac{x}{x + 1} + c$
- [ ] $\ln\bigl(x^2 + x\bigr) + c$
- [ ] $\dfrac{1}{x^2 + x} + c$
::: solution
$\dfrac{1}{x(x + 1)} = \dfrac1x - \dfrac{1}{x + 1}$, so the integral is $\ln x - \ln(x + 1) + c = \ln\dfrac{x}{x + 1} + c$. The third option would be right only if the top were $2x + 1$, the derivative of $x^2 + x$.
:::
:::

::: application Integrals for growth that levels off
Many quantities grow quickly at first and then level off: a population limited by food, the spread of a rumour, sales of a new product. A common model, the **logistic** equation, leads to the integral $\displaystyle\int \frac{1}{P(M - P)}\,dP$, where $M$ is the level at which growth stops. Partial fractions split it into $\dfrac1M\left(\dfrac1P + \dfrac{1}{M - P}\right)$, two logarithms. This is the main reason partial fractions are taught alongside integration, and the model is solved in [[integration/differential-equations]].
:::

### A strategy for any integral

Faced with an unfamiliar integral, ask the following questions in order.

1. Is it a standard form, perhaps with a linear function inside? Use [[#thm-exp-linear]] or [[#thm-trig]].
2. Can it be simplified first — expanded, split into separate powers, or rewritten with an identity?
3. Is it of the form $f'(x)\,g\bigl(f(x)\bigr)$ or $\dfrac{f'(x)}{f(x)}$? Use the reverse chain rule.
4. Is it a rational function? Divide if improper, then use partial fractions.
5. Is it a product of unrelated functions, or $\ln x$? Use integration by parts.
6. If nothing works, try a substitution, or estimate the integral numerically.

The order matters because the early questions are quick to answer and lead to short solutions, while parts and substitution take longer. Many exam questions are designed so that one look at the integrand, asking these questions, tells you the method.

::: example Choosing the method {#ex-choose}
Decide on a method for each integral, and carry it out: (a) $\displaystyle\int x\cos\bigl(x^2\bigr)\,dx$, (b) $\displaystyle\int x\cos x\,dx$, (c) $\displaystyle\int \cos^2 x\sin x\,dx$, (d) $\displaystyle\int \frac{x + 1}{x^2 - x}\,dx$.
::: solution
(a) The factor $x$ is half the derivative of the inner function $x^2$: reverse chain rule. $\displaystyle\int x\cos\bigl(x^2\bigr)\,dx = \tfrac12\sin\bigl(x^2\bigr) + c$.

(b) A power times a cosine, with no inner function: parts, with $u = x$. As in [[integration/integration-by-parts]], the answer is $x\sin x + \cos x + c$.

(c) The factor $\sin x$ is minus the derivative of $\cos x$: reverse chain rule with $u = \cos x$. $\displaystyle\int \cos^2 x\sin x\,dx = -\tfrac13\cos^3 x + c$. No identity is needed here, unlike $\displaystyle\int \cos^2 x\,dx$ on its own.

(d) A proper rational function whose top is not a multiple of the derivative of the bottom ($2x - 1$): partial fractions. $\dfrac{x + 1}{x(x - 1)} = \dfrac{A}{x} + \dfrac{B}{x - 1}$ with $x + 1 = A(x - 1) + Bx$; $x = 0$ gives $A = -1$ and $x = 1$ gives $B = 2$. So the integral is $-\ln\lvert x\rvert + 2\ln\lvert x - 1\rvert + c = \ln\dfrac{(x - 1)^2}{\lvert x\rvert} + c$.

Notice how (a) and (b), and (c) and $\displaystyle\int\cos^2 x\,dx$, look similar but need different methods: the deciding question is always whether the derivative of an inner function is present as a factor.
:::
:::

::: remark Modulus signs in logarithms
The modulus in $\ln\lvert ax + b\rvert$ matters only when the expression inside can be negative on the interval of integration. For a definite integral, check the sign of the inside on the whole interval: if it is positive throughout, drop the modulus; if it is negative throughout, write $\ln(-(ax + b))$ or keep the modulus. An interval on which the inside passes through zero is not allowed at all, because the integrand $\dfrac{1}{ax + b}$ is then infinite inside the interval and the integral does not exist in the ordinary sense. For example $\displaystyle\int_{-1}^{1}\frac1x\,dx$ is *not* $\ln 1 - \ln 1 = 0$: the region on each side of $x = 0$ has infinite area.
:::

::: history
The connection between areas and logarithms was discovered before calculus. In 1647 Grégoire de Saint-Vincent showed that the areas under the hyperbola $y = \dfrac1x$ have a remarkable property: when the distances along the axis grow in geometric progression, the areas under the curve grow in arithmetic progression. For instance, the area from $a$ to $ab$ equals the area from $1$ to $b$, so the area from $1$ to $ab$ is the area from $1$ to $a$ plus the area from $1$ to $b$. In 1649 his student Alphonse Antonio de Sarasa pointed out that this is exactly the property $\log(ab) = \log a + \log b$ of a logarithm. In modern language they had found that $\displaystyle\int_1^x \frac1t\,dt = \ln x$: the natural logarithm is the area under a hyperbola.
:::

## Where this leads

With the table of this lesson, together with substitution and parts, you can integrate almost every function met in school mathematics. The next chapter, [[integration/differential-equations]], uses these integrals to solve equations about rates of change: the exponential integrals for growth and decay, the logarithms for cooling, and partial fractions for logistic growth. In mechanics, trigonometric integrals describe objects that oscillate, and at university these methods are extended to inverse trigonometric functions, hyperbolic functions and integrals in several variables. Computer algebra systems can now find most of these integrals in an instant, but they work by the same ideas — recognising standard forms, simplifying, splitting fractions — organised into systematic algorithms. Knowing the methods yourself lets you check what a machine tells you, recognise when an answer is simpler than it looks, and spot when a problem has no neat answer at all and a numerical estimate is the right thing to ask for.

::: summary
- $\displaystyle\int e^{kx}\,dx = \tfrac1ke^{kx} + c$, $\displaystyle\int\frac{1}{ax + b}\,dx = \tfrac1a\ln\lvert ax + b\rvert + c$ and $\displaystyle\int a^x\,dx = \frac{a^x}{\ln a} + c$: divide by the coefficient of $x$.
- $\displaystyle\int\sin kx\,dx = -\tfrac1k\cos kx$, $\displaystyle\int\cos kx\,dx = \tfrac1k\sin kx$, $\displaystyle\int\sec^2 kx\,dx = \tfrac1k\tan kx$, $\displaystyle\int\tan x\,dx = \ln\lvert\sec x\rvert$ (plus $c$, in radians).
- For $\sin^2 x$ and $\cos^2 x$ use $\cos 2x = 1 - 2\sin^2 x = 2\cos^2 x - 1$; for $\tan^2 x$ use $\sec^2 x - 1$; turn products into sums.
- If the top of a fraction is a multiple of the derivative of the bottom, the integral is a logarithm.
- For rational functions: divide if improper, split into partial fractions, integrate each to a logarithm or a power.
- Simplify answers with the laws of logarithms.
:::

## Exercises

::: exercise Exponential and cosine {level=1}
Find $\displaystyle\int \bigl(e^{4x} - 6\cos 3x\bigr)\,dx$.
::: solution
$\displaystyle\int \bigl(e^{4x} - 6\cos 3x\bigr)\,dx = \frac14e^{4x} - 2\sin 3x + c$.
:::
:::

::: exercise A cosine with exact values {level=1 check="sqrt(3)/4"}
Evaluate $\displaystyle\int_0^{\pi/6} \cos 2x\,dx$ exactly.
::: solution
$\left[\tfrac12\sin 2x\right]_0^{\pi/6} = \tfrac12\sin\dfrac\pi3 = \tfrac12\cdot\dfrac{\sqrt3}{2} = \dfrac{\sqrt3}{4}$.
:::
:::

::: exercise A reciprocal {level=1 check="2*ln(3)"}
Evaluate $\displaystyle\int_0^1 \frac{4}{2x + 1}\,dx$ exactly.
::: solution
$\bigl[2\ln(2x + 1)\bigr]_0^1 = 2\ln 3 - 2\ln 1 = 2\ln 3$.
:::
:::

::: exercise Tangent squared {level=2 check="1 - pi/4"}
Evaluate $\displaystyle\int_0^{\pi/4} \tan^2 x\,dx$.
::: solution
$\tan^2 x = \sec^2 x - 1$, so the integral is $\bigl[\tan x - x\bigr]_0^{\pi/4} = 1 - \dfrac\pi4 \approx 0.215$.
:::
:::

::: exercise Cosine squared {level=2 check="pi/2"}
Evaluate $\displaystyle\int_0^{\pi} \cos^2 x\,dx$.
::: solution
By [[#thm-squares]], $\left[\dfrac x2 + \dfrac14\sin 2x\right]_0^\pi = \dfrac\pi2$.
:::
:::

::: exercise Two linear factors {level=2 check="ln(4/3)"}
Evaluate $\displaystyle\int_3^4 \frac{1}{(x - 1)(x - 2)}\,dx$ as a single logarithm.
::: solution
$\dfrac{1}{(x - 1)(x - 2)} = \dfrac{1}{x - 2} - \dfrac{1}{x - 1}$ (by [[#thm-pf]] with $a = 2$, $b = 1$). So the integral is

$$
\left[\ln\frac{x - 2}{x - 1}\right]_3^4 = \ln\frac23 - \ln\frac12 = \ln\frac43.
$$
:::
:::

::: exercise A hidden logarithm {level=2 check="ln(2)"}
Evaluate $\displaystyle\int_0^{\pi/3} \frac{\sin x}{\cos x}\,dx$ exactly.
::: solution
The integrand is $\tan x$, so the integral is $\Bigl[\ln\lvert\sec x\rvert\Bigr]_0^{\pi/3} = \ln 2 - \ln 1 = \ln 2$, since $\sec\dfrac\pi3 = \dfrac{1}{1/2} = 2$.
:::
:::

::: exercise A repeated factor {level=3 check="1 + ln(2/3)/2"}
Express $\dfrac{x + 5}{(x + 1)^2(x + 3)}$ in partial fractions and hence evaluate $\displaystyle\int_0^1 \frac{x + 5}{(x + 1)^2(x + 3)}\,dx$.
::: hint
Write it as $\dfrac{A}{x + 1} + \dfrac{B}{(x + 1)^2} + \dfrac{C}{x + 3}$. Put $x = -1$ and $x = -3$, then compare the coefficients of $x^2$.
:::
::: solution
$x + 5 = A(x + 1)(x + 3) + B(x + 3) + C(x + 1)^2$. At $x = -1$: $4 = 2B$, so $B = 2$. At $x = -3$: $2 = 4C$, so $C = \tfrac12$. Coefficients of $x^2$: $0 = A + C$, so $A = -\tfrac12$. So the integral is

$$
\int_0^1 \left(-\frac{1}{2(x + 1)} + \frac{2}{(x + 1)^2} + \frac{1}{2(x + 3)}\right)dx = \left[-\tfrac12\ln(x + 1) - \frac{2}{x + 1} + \tfrac12\ln(x + 3)\right]_0^1.
$$

At $x = 1$: $-\tfrac12\ln 2 - 1 + \tfrac12\ln 4$. At $x = 0$: $0 - 2 + \tfrac12\ln 3$. The difference is $1 + \tfrac12(\ln 4 - \ln 2 - \ln 3) = 1 + \tfrac12\ln\tfrac23 \approx 0.797$.
:::
:::

::: exercise A product of squares {level=3 check="pi/16"}
Evaluate $\displaystyle\int_0^{\pi/2} \sin^2 x\cos^2 x\,dx$.
::: hint
$\sin x\cos x = \tfrac12\sin 2x$, so the integrand is $\tfrac14\sin^2 2x$. Then use the double-angle formula again, with $2x$ in place of $x$.
:::
::: solution
$\sin^2 x\cos^2 x = \tfrac14\sin^2 2x = \tfrac14\cdot\tfrac12(1 - \cos 4x) = \tfrac18(1 - \cos 4x)$. So

$$
\int_0^{\pi/2} \tfrac18(1 - \cos 4x)\,dx = \tfrac18\left[x - \tfrac14\sin 4x\right]_0^{\pi/2} = \tfrac18\cdot\frac\pi2 = \frac{\pi}{16},
$$

since $\sin 2\pi = 0$.
:::
:::

::: exercise The integral of sec x {level=3}
Show that $\displaystyle\int \sec x\,dx = \ln\lvert\sec x + \tan x\rvert + c$.
::: hint
Multiply the top and bottom of $\sec x$ by $\sec x + \tan x$, and recall that $\dfrac{d}{dx}\sec x = \sec x\tan x$.
:::
::: solution
$$
\sec x = \frac{\sec x(\sec x + \tan x)}{\sec x + \tan x} = \frac{\sec^2 x + \sec x\tan x}{\sec x + \tan x}.
$$

The derivative of the denominator is $\sec x\tan x + \sec^2 x$, exactly the numerator. So by the derivative-over-function rule, $\displaystyle\int\sec x\,dx = \ln\lvert\sec x + \tan x\rvert + c$. (Check by differentiating: $\dfrac{\sec x\tan x + \sec^2 x}{\sec x + \tan x} = \sec x$.)
:::
:::

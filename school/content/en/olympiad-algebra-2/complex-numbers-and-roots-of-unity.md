Take the binomial coefficients $\binom{10}{0}, \binom{10}{1}, \dots, \binom{10}{10}$ and add only those whose lower index is a multiple of $3$: $\binom{10}{0} + \binom{10}{3} + \binom{10}{6} + \binom{10}{9}$. Here it is easy to add the four numbers: $1 + 120 + 210 + 10 = 341$. But for $\binom{100}{0} + \binom{100}{3} + \dots + \binom{100}{99}$ adding is hopeless, and yet there is a short exact formula. It comes from an unexpected place: the numbers $z$ with $z^3 = 1$, two of which are not real.

Complex numbers began as a trick for solving cubic equations and became one of the most useful tools in mathematics. For olympiad algebra they do three jobs: they let every polynomial split into linear factors, they turn rotations and trigonometry into multiplication, and their roots of unity pick out every third (or every $n$-th) term of a sum. This chapter starts from the beginning — no earlier knowledge of complex numbers is assumed — and ends with these applications.

## Complex numbers

::: definition Complex numbers {#def-complex}
A **complex number** is an expression $z = a + bi$ with real numbers $a$ and $b$, where $i$ is a new number with $i^2 = -1$. The number $a$ is the **real part** and $b$ the **imaginary part** of $z$. Complex numbers are added and multiplied like polynomials in $i$, replacing $i^2$ by $-1$:

$$
(a + bi) + (c + di) = (a + c) + (b + d)i, \qquad (a + bi)(c + di) = (ac - bd) + (ad + bc)i.
$$

The **conjugate** of $z = a + bi$ is $\bar z = a - bi$, and its **modulus** is $\lvert z\rvert = \sqrt{a^2 + b^2}$. The set of complex numbers is written $\C$.
:::

We picture $a + bi$ as the point $(a, b)$ of a plane, the **complex plane** or Argand diagram. Real numbers lie on the horizontal axis, and $\lvert z\rvert$ is the distance from $z$ to the origin. Conjugation is reflection in the real axis, and $z\bar z = (a + bi)(a - bi) = a^2 + b^2 = \lvert z\rvert^2$, a real number. That is how we divide: multiply top and bottom by the conjugate of the denominator.

$$
\frac{1}{3 + 4i} = \frac{3 - 4i}{(3 + 4i)(3 - 4i)} = \frac{3 - 4i}{25}, \qquad (2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i.
$$

::: intuition Why allow a square root of $-1$?
For centuries, $\sqrt{-1}$ was regarded as nonsense — "impossible" or "imaginary", which is where the name comes from. It was accepted because it is *useful* and *consistent*: calculations that pass through complex numbers give correct real answers, and the rules of arithmetic (commutative, associative, distributive laws) all still hold. The extension from real to complex numbers is like the earlier extensions from whole numbers to fractions, or from positive to negative numbers: each new kind of number makes some equation solvable — here $x^2 + 1 = 0$ — and, as Gauss proved, after this step *every* polynomial equation is solvable. What we lose is order: there is no sensible way to say that one complex number is bigger than another, so inequalities only make sense for real numbers and for moduli.
:::

::: theorem Conjugates and moduli {#thm-conj}
For all complex numbers $z$ and $w$: $\;\overline{z + w} = \bar z + \bar w$, $\;\overline{zw} = \bar z\,\bar w$, and $\lvert zw\rvert = \lvert z\rvert\,\lvert w\rvert$.
:::

::: proof
Let $z = a + bi$, $w = c + di$. The first rule is clear. For the second, $zw = (ac - bd) + (ad + bc)i$, so $\overline{zw} = (ac - bd) - (ad + bc)i$, while $\bar z\,\bar w = (a - bi)(c - di) = (ac - bd) - (ad + bc)i$: the same. Then

$$
\lvert zw\rvert^2 = zw\,\overline{zw} = z\bar z\, w\bar w = \lvert z\rvert^2 \lvert w\rvert^2,
$$

and taking square roots gives the third rule.
:::

::: theorem Conjugate roots {#thm-conj-roots}
If a polynomial $P$ has **real** coefficients and $P(z) = 0$, then $P(\bar z) = 0$. So the non-real roots of a real polynomial come in conjugate pairs.
:::

::: proof
Write $P(x) = \sum a_k x^k$ with real $a_k$, so $\bar a_k = a_k$. By [[#thm-conj]], $\overline{z^k} = \bar z^k$ and conjugation passes through sums and products, so

$$
P(\bar z) = \sum a_k \bar z^k = \overline{\sum a_k z^k} = \overline{P(z)} = \bar 0 = 0.
$$
:::

::: example Completing the roots {#ex-conj-roots}
One root of $x^3 - 6x^2 + 13x - 10 = 0$ is $2 + i$. Find the others.
::: solution
**Idea:** conjugate roots give a second root at once; Vieta gives the third.

The coefficients are real, so $2 - i$ is also a root ([[#thm-conj-roots]]). By Vieta the product of the three roots is $10$, and $(2 + i)(2 - i) = 4 + 1 = 5$, so the third root is $2$. Check with the sum: $(2 + i) + (2 - i) + 2 = 6$, as Vieta requires. So $x^3 - 6x^2 + 13x - 10 = (x - 2)(x^2 - 4x + 5)$.
:::
:::

::: quiz
What is $\lvert(1 + 2i)(2 - i)\rvert$?
- [ ] $3$
- [x] $5$
- [ ] $\sqrt5$
- [ ] $25$
::: solution
By [[#thm-conj]], $\lvert(1 + 2i)(2 - i)\rvert = \lvert 1 + 2i\rvert\,\lvert 2 - i\rvert = \sqrt5 \cdot \sqrt5 = 5$. Directly: $(1 + 2i)(2 - i) = 2 - i + 4i - 2i^2 = 4 + 3i$, with modulus $\sqrt{16 + 9} = 5$.
:::
:::

## Polar form and De Moivre's theorem

A point of the plane can also be given by its distance $r$ from the origin and the angle $\theta$ that the line to it makes with the positive real axis. So every non-zero complex number can be written as

$$
z = r(\cos\theta + i\sin\theta), \qquad r = \lvert z\rvert > 0,
$$

the **polar form**; $\theta$ is an **argument** of $z$ (defined up to adding multiples of $2\pi$). For example, $1 + i = \sqrt2\left(\cos\frac\pi4 + i\sin\frac\pi4\right)$ and $i = \cos\frac\pi2 + i\sin\frac\pi2$.

::: theorem Multiplication in polar form and De Moivre's theorem {#thm-demoivre}
If $z = r(\cos\alpha + i\sin\alpha)$ and $w = s(\cos\beta + i\sin\beta)$, then

$$
zw = rs\left(\cos(\alpha + \beta) + i\sin(\alpha + \beta)\right).
$$

Multiplying complex numbers multiplies their moduli and adds their arguments. In particular, for every integer $n \ge 0$,

$$
\left(\cos\theta + i\sin\theta\right)^n = \cos n\theta + i\sin n\theta.
$$ {#eq-demoivre}
:::

::: proof
Multiply out and use the addition formulae ([[trigonometry/addition-formulae]]):

$$
\begin{aligned}
(\cos\alpha + i\sin\alpha)(\cos\beta + i\sin\beta) &= (\cos\alpha\cos\beta - \sin\alpha\sin\beta) + i(\sin\alpha\cos\beta + \cos\alpha\sin\beta) \\
&= \cos(\alpha + \beta) + i\sin(\alpha + \beta).
\end{aligned}
$$

Multiplying by $rs$ gives the first statement. [[#eq-demoivre]] follows by induction on $n$: it is true for $n = 0$, and if $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$, then multiplying by $\cos\theta + i\sin\theta$ and using the first statement gives $\cos(n + 1)\theta + i\sin(n + 1)\theta$.
:::

So multiplication by $\cos\theta + i\sin\theta$ is a **rotation** by $\theta$ about the origin, and multiplication by any $z$ is a rotation combined with a scaling by $\lvert z\rvert$. Powers $z, z^2, z^3, \dots$ turn by equal angles and grow (or shrink) by equal factors. This is the real reason $i^2 = -1$: multiplying by $i$ turns the plane through a right angle, and doing it twice turns it through a half-turn, which sends every number $x$ to $-x$. It also explains [[#thm-conj]] geometrically: the modulus of a product is the product of the scaling factors. Polar form is best for multiplying, dividing and taking powers; Cartesian form $a + bi$ is best for adding. Good solutions switch between the two as needed.

::: widget parametric
fx: r^t*cos(a*t)
fy: r^t*sin(a*t)
t: 0, 10
sliders: r=1.1:0.8:1.25:0.01; a=0.6:0:3.14:0.01
x: -6, 6
y: -6, 6
caption: The powers $z^n$ of $z = r(\cos a + i\sin a)$ lie on this spiral at $t = n = 0, 1, 2, \dots$; move the point along the curve and stop at whole numbers of $t$. Each step turns by the angle $a$ and multiplies the distance from the origin by $r$. With $r = 1$ the spiral becomes the unit circle: powers of a number of modulus $1$ never grow or shrink.
:::

::: example A large power {#ex-power}
Compute $(1 + i)^{10}$.
::: solution
**Idea:** in polar form a power is one multiplication of the angle.

$1 + i = \sqrt2\left(\cos\frac\pi4 + i\sin\frac\pi4\right)$, so by De Moivre

$$
(1 + i)^{10} = (\sqrt2)^{10}\left(\cos\frac{10\pi}{4} + i\sin\frac{10\pi}{4}\right) = 32\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right) = 32i,
$$

since $\frac{10\pi}{4} = 2\pi + \frac\pi2$. Check another way: $(1 + i)^2 = 2i$, so $(1 + i)^{10} = (2i)^5 = 32i^5 = 32i$.
:::
:::

::: example A triple-angle formula {#ex-triple}
Use De Moivre's theorem to express $\cos 3\theta$ in terms of $\cos\theta$.
::: solution
**Idea:** expand $(\cos\theta + i\sin\theta)^3$ in two ways and compare real parts.

Write $c = \cos\theta$, $s = \sin\theta$. By the binomial theorem,

$$
(c + is)^3 = c^3 + 3c^2(is) + 3c(is)^2 + (is)^3 = (c^3 - 3cs^2) + i(3c^2 s - s^3).
$$

By [[#eq-demoivre]] this equals $\cos 3\theta + i\sin 3\theta$. Comparing real parts and using $s^2 = 1 - c^2$:

$$
\cos 3\theta = c^3 - 3c(1 - c^2) = 4\cos^3\theta - 3\cos\theta.
$$

The imaginary parts give $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ in the same way.
:::
:::

::: warning Arguments are only defined up to $2\pi$
The angles $\frac{\pi}{2}$ and $\frac{5\pi}{2}$ describe the same complex number. This is harmless for multiplying, but it matters when taking roots: "the" square root of $\cos\theta + i\sin\theta$ could be $\cos\frac\theta2 + i\sin\frac\theta2$ or, using the angle $\theta + 2\pi$, its negative. De Moivre's theorem is safe for whole-number powers; for roots, list all the possible angles, as in the next section.
:::

## Roots of unity

::: definition Roots of unity {#def-roots-unity}
A complex number $z$ with $z^n = 1$ is an **$n$-th root of unity**. Let

$$
\omega = \cos\frac{2\pi}{n} + i\sin\frac{2\pi}{n}.
$$
:::

::: theorem The $n$-th roots of unity {#thm-roots-unity}
For each $n \ge 1$:

1. The $n$-th roots of unity are exactly the $n$ different numbers $1, \omega, \omega^2, \dots, \omega^{n-1}$, and they are the corners of a regular $n$-gon inscribed in the unit circle.
2. $x^n - 1 = (x - 1)(x - \omega)(x - \omega^2)\cdots(x - \omega^{n-1})$.
3. For every integer $m$, $\;1 + \omega^m + \omega^{2m} + \dots + \omega^{(n-1)m}$ equals $n$ if $n$ divides $m$, and $0$ otherwise.
:::

::: proof
1. By De Moivre, $(\omega^k)^n = \cos 2\pi k + i\sin 2\pi k = 1$, so each $\omega^k$ is an $n$-th root of unity. They lie on the unit circle at angles $0, \frac{2\pi}{n}, \dots, \frac{2\pi(n-1)}{n}$, which are different points spaced equally round the circle: the corners of a regular $n$-gon. A polynomial of degree $n$ has at most $n$ roots ([[olympiad-algebra-2/polynomials-and-roots#thm-at-most-n]], which holds for complex numbers with the same proof), so there are no others.
2. The $n$ different numbers $\omega^k$ are roots of the monic polynomial $x^n - 1$ of degree $n$; by the factor theorem it is the product of the $x - \omega^k$.
3. Let $u = \omega^m$. If $n \mid m$, then $u = 1$ and the sum is $n$ ones. Otherwise $u \ne 1$ (the angle $\frac{2\pi m}{n}$ is not a multiple of $2\pi$), and the geometric series gives

$$
1 + u + \dots + u^{n-1} = \frac{u^n - 1}{u - 1} = 0,
$$

because $u^n = (\omega^n)^m = 1$.
:::

::: remark Roots of any complex number
The same idea solves $z^n = a$ for any non-zero complex $a = R(\cos\varphi + i\sin\varphi)$: one solution is $z_0 = \sqrt[n]{R}\left(\cos\frac{\varphi}{n} + i\sin\frac{\varphi}{n}\right)$, and the others are $z_0\omega, z_0\omega^2, \dots, z_0\omega^{n-1}$ — a regular $n$-gon on the circle of radius $\sqrt[n]{R}$. For example, $8i = 8\left(\cos\frac\pi2 + i\sin\frac\pi2\right)$, so the cube roots of $8i$ have modulus $2$ and arguments $\frac\pi6$, $\frac\pi6 + \frac{2\pi}{3} = \frac{5\pi}{6}$ and $\frac\pi6 + \frac{4\pi}{3} = \frac{3\pi}{2}$: they are $\sqrt3 + i$, $-\sqrt3 + i$ and $-2i$. (Check the last: $(-2i)^3 = -8i^3 = 8i$.)
:::

In particular the $n$ roots of unity add up to $0$ (the case $m = 1$, for $n \ge 2$). Geometrically, the corners of a regular polygon centred at the origin balance: their centre of mass is the centre.

::: widget parametric
fx: (1 - (n*t/(2*pi) - floor(n*t/(2*pi))))*cos(2*pi*floor(n*t/(2*pi))/n) + (n*t/(2*pi) - floor(n*t/(2*pi)))*cos(2*pi*(floor(n*t/(2*pi)) + 1)/n)
fy: (1 - (n*t/(2*pi) - floor(n*t/(2*pi))))*sin(2*pi*floor(n*t/(2*pi))/n) + (n*t/(2*pi) - floor(n*t/(2*pi)))*sin(2*pi*(floor(n*t/(2*pi)) + 1)/n)
t: 0, 2pi
sliders: n=6:3:12:1
x: -1.4, 1.4
y: -1.4, 1.4
equal: true
caption: The regular $n$-gon whose corners are the $n$-th roots of unity $1, \omega, \dots, \omega^{n-1}$, starting from $1$ on the positive real axis. Change $n$ with the slider. The polygon is symmetric under a rotation by $\frac{2\pi}{n}$ — which is multiplication by $\omega$ — and that symmetry is why the corners add up to $0$.
:::

The case $n = 3$ appears more than any other. With $\omega = \cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3} = -\frac12 + \frac{\sqrt3}{2}i$, the cube roots of unity are $1, \omega, \omega^2$, and

$$
\omega^3 = 1, \qquad 1 + \omega + \omega^2 = 0, \qquad \omega^2 = \bar\omega = \frac1\omega.
$$ {#eq-omega}

Every calculation with $\omega$ uses these facts: reduce powers modulo $3$, and replace $1 + \omega$ by $-\omega^2$ or $\omega + \omega^2$ by $-1$.

::: widget plot
f: sqrt(1 - x^2); -sqrt(1 - x^2)
x: -1.6, 1.6
y: -1.2, 1.2
equal: true
points: 1,0; -0.5,sqrt(3)/2; -0.5,-sqrt(3)/2
labels: |z| = 1; |z| = 1
caption: The cube roots of unity $1$, $\omega = -\frac12 + \frac{\sqrt3}{2}i$ and $\omega^2 = -\frac12 - \frac{\sqrt3}{2}i$ on the unit circle: an equilateral triangle. The two non-real ones are mirror images in the real axis, so $\omega^2 = \bar\omega$, and their real parts $-\frac12$ cancel the $1$, so $1 + \omega + \omega^2 = 0$.
:::

Both facts in [[#eq-omega]] can also be read off from algebra: $\omega$ is a root of $x^3 - 1 = (x - 1)(x^2 + x + 1)$ but not of $x - 1$, so it is a root of $x^2 + x + 1$; the other root is $\bar\omega$ by [[#thm-conj-roots]], and also $\omega^2$, because $(\omega^2)^2 + \omega^2 + 1 = \omega + \omega^2 + 1 = 0$.

::: example Calculating with $\omega$ {#ex-omega}
Let $\omega$ be a non-real cube root of unity. Compute $(1 - \omega + \omega^2)(1 + \omega - \omega^2)$.
::: solution
**Idea:** use $1 + \omega + \omega^2 = 0$ to collapse each bracket to a single power.

$1 + \omega^2 = -\omega$, so $1 - \omega + \omega^2 = -2\omega$. Similarly $1 + \omega = -\omega^2$, so $1 + \omega - \omega^2 = -2\omega^2$. The product is $4\omega^3 = 4$.
:::
:::

::: example A remainder {#ex-remainder}
Find the remainder when $x^{2026}$ is divided by $x^2 + x + 1$.
::: solution
**Idea:** as in [[olympiad-algebra-2/polynomials-and-roots#ex-huge-power]], substitute the roots of the divisor — which are now $\omega$ and $\omega^2$.

Write $x^{2026} = (x^2 + x + 1)Q(x) + ax + b$. The roots of $x^2 + x + 1$ are $\omega$ and $\omega^2$ by [[#eq-omega]]. Since $2026 = 3 \cdot 675 + 1$, $\omega^{2026} = \omega$ and $(\omega^2)^{2026} = \omega^{4052} = \omega^{2}$ (as $4052 = 3 \cdot 1350 + 2$). So

$$
a\omega + b = \omega, \qquad a\omega^2 + b = \omega^2.
$$

Subtracting, $a(\omega - \omega^2) = \omega - \omega^2$, so $a = 1$ and then $b = 0$. The remainder is $x$. (Directly: $x^{2026} - x = x(x^{2025} - 1)$, and $x^3 - 1 = (x - 1)(x^2 + x + 1)$ divides $x^{2025} - 1 = (x^3)^{675} - 1$.)
:::
:::

::: quiz
What is $\omega^{100} + \omega^{200}$, where $\omega$ is a non-real cube root of unity?
- [ ] $2$
- [ ] $0$
- [x] $-1$
- [ ] $\omega$
::: solution
$100 = 3 \cdot 33 + 1$ and $200 = 3 \cdot 66 + 2$, so the sum is $\omega + \omega^2 = -1$.
:::
:::

## Roots of unity in problems

Part 3 of [[#thm-roots-unity]] says that averaging $\omega^{km}$ over $k$ gives $1$ when $n \mid m$ and $0$ otherwise: it is a switch that is "on" exactly for multiples of $n$. Problems that ask about every second, third or $n$-th term of a sum, about remainders modulo $n$, or about the corners of a regular polygon are the natural places to try roots of unity, even when no complex number appears in the question. Applied to a polynomial, it picks out the coefficients whose index is a multiple of $n$.

::: theorem Roots of unity filter {#thm-filter}
Let $P(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_N x^N$ and let $\omega$ be as in [[#def-roots-unity]]. Then

$$
\sum_{n \,\mid\, j} c_j = \frac{P(1) + P(\omega) + P(\omega^2) + \dots + P(\omega^{n-1})}{n},
$$

the sum on the left being over the indices $j$ that are multiples of $n$.
:::

::: proof
$\sum_{k=0}^{n-1} P(\omega^k) = \sum_{k=0}^{n-1} \sum_j c_j \omega^{kj} = \sum_j c_j \left(\sum_{k=0}^{n-1}\omega^{kj}\right)$. By [[#thm-roots-unity]] the inner sum is $n$ when $n \mid j$ and $0$ otherwise, so the total is $n \sum_{n \mid j} c_j$.
:::

::: example Every third binomial coefficient {#ex-filter}
Find $\binom{10}{0} + \binom{10}{3} + \binom{10}{6} + \binom{10}{9}$ using the filter, and give the formula for any $N$ in place of $10$.
::: solution
**Idea:** apply [[#thm-filter]] with $n = 3$ to $P(x) = (1 + x)^N$, whose coefficients are the binomial coefficients.

$P(1) = 2^N$, $P(\omega) = (1 + \omega)^N = (-\omega^2)^N$ and $P(\omega^2) = (1 + \omega^2)^N = (-\omega)^N$. For $N = 10$: $(-\omega^2)^{10} = \omega^{20} = \omega^2$ and $(-\omega)^{10} = \omega^{10} = \omega$. So

$$
\binom{10}{0} + \binom{10}{3} + \binom{10}{6} + \binom{10}{9} = \frac{2^{10} + \omega^2 + \omega}{3} = \frac{1024 - 1}{3} = 341,
$$

matching $1 + 120 + 210 + 10$. In general the sum is $\frac13\left(2^N + (-\omega^2)^N + (-\omega)^N\right)$, and the last two terms add up to $(-1)^N\left(\omega^{2N} + \omega^N\right)$, which is $2(-1)^N$ when $3 \mid N$ and $(-1)^{N+1}$ otherwise. For $N = 100$ it is $-1$, so $\binom{100}{0} + \binom{100}{3} + \dots + \binom{100}{99} = \frac{2^{100} - 1}{3}$ — the formula promised at the start of the chapter.
:::
:::

::: theorem A product over the roots of unity {#thm-product}
For $n \ge 2$, $\;(1 - \omega)(1 - \omega^2)\cdots(1 - \omega^{n-1}) = n$.
:::

::: proof
By [[#thm-roots-unity]], $x^n - 1 = (x - 1)\prod_{k=1}^{n-1}(x - \omega^k)$. Dividing by $x - 1$,

$$
\prod_{k=1}^{n-1}(x - \omega^k) = \frac{x^n - 1}{x - 1} = 1 + x + x^2 + \dots + x^{n-1}
$$

as polynomials. Putting $x = 1$ gives $\prod (1 - \omega^k) = n$.
:::

::: example Distances in a regular polygon {#ex-distances}
A regular $n$-gon is inscribed in a circle of radius $1$. Prove that the product of the distances from one corner to all the other $n - 1$ corners is $n$.
::: solution
**Idea:** place the polygon in the complex plane so that its corners are the roots of unity; then distances are moduli.

Put the corners at $1, \omega, \dots, \omega^{n-1}$ (rotate the picture so that the chosen corner is $1$). The distance from $1$ to $\omega^k$ is $\lvert 1 - \omega^k\rvert$, so by [[#thm-conj]] and [[#thm-product]],

$$
\prod_{k=1}^{n-1}\lvert 1 - \omega^k\rvert = \left\lvert\prod_{k=1}^{n-1}(1 - \omega^k)\right\rvert = \lvert n\rvert = n.
$$

For a square: the distances are $\sqrt2$, $2$, $\sqrt2$, with product $4$. For a regular hexagon: $1$, $\sqrt3$, $2$, $\sqrt3$, $1$, with product $6$.
:::
:::

::: application Signals and the fast Fourier transform
Roots of unity are at the heart of signal processing. A sound sampled at $n$ moments is turned into its frequencies by the discrete Fourier transform, which evaluates a polynomial at the $n$-th roots of unity — exactly the sums in [[#thm-filter]]. The fast Fourier transform does this in about $n\log n$ steps instead of $n^2$, by splitting the roots of unity into halves again and again, and it runs inside every phone, music file and medical scanner.
:::

::: history
Gerolamo Cardano's formula for cubics (1545) sometimes required square roots of negative numbers, and Rafael Bombelli's *Algebra* (1572) showed how to calculate with them. Abraham de Moivre found the theorem that bears his name in the early eighteenth century, and Leonhard Euler's *Introductio in analysin infinitorum* (1748) linked the exponential function with sine and cosine. Caspar Wessel (1799) and Jean-Robert Argand (1806) described complex numbers as points of a plane. In 1796 the young Carl Friedrich Gauss used the 17th roots of unity to show that a regular 17-gon can be constructed with straight edge and compasses, a problem that had been open since the geometers of ancient Greece.
:::

## Where this leads

Complex roots complete the theory of [[olympiad-algebra-2/polynomials-and-roots]]: over $\C$ every polynomial splits into linear factors, so Vieta's formulas always apply. Complex characteristic roots explain the periodic and oscillating sequences of [[olympiad-algebra-2/recurrences]]. The roots of unity filter is a basic tool of [[olympiad-combinatorics-2/generating-functions]], and complex coordinates are a method for geometry problems in their own right; for the trigonometry behind the polar form see [[trigonometry/addition-formulae]].

::: summary
- Complex numbers $a + bi$ with $i^2 = -1$ are points of a plane; $\bar z = a - bi$, $\lvert z\rvert = \sqrt{a^2 + b^2}$, $z\bar z = \lvert z\rvert^2$. Conjugation and modulus respect products ([[#thm-conj]]).
- Non-real roots of real polynomials come in conjugate pairs ([[#thm-conj-roots]]).
- In polar form, multiplication multiplies moduli and adds arguments; $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$ ([[#thm-demoivre]]). Expanding and comparing parts gives multiple-angle formulas.
- The $n$-th roots of unity $\omega^k$ are the corners of a regular $n$-gon; $x^n - 1 = \prod(x - \omega^k)$; $\sum_k \omega^{km}$ is $n$ or $0$ ([[#thm-roots-unity]]).
- For $n = 3$: $\omega^3 = 1$ and $1 + \omega + \omega^2 = 0$. Substitute $\omega$, $\omega^2$ to find remainders on division by $x^2 + x + 1$.
- The filter $\frac1n\sum_k P(\omega^k)$ adds the coefficients of $P$ with index divisible by $n$ ([[#thm-filter]]); and $\prod_{k=1}^{n-1}(1 - \omega^k) = n$ ([[#thm-product]]).
:::

## Exercises

::: exercise A modulus {level=1 check="5*sqrt(5)"}
Find $\lvert(3 + 4i)(1 - 2i)\rvert$.
::: solution
By [[#thm-conj]], $\lvert(3 + 4i)(1 - 2i)\rvert = \lvert 3 + 4i\rvert\,\lvert 1 - 2i\rvert = 5\sqrt5$. Directly: $(3 + 4i)(1 - 2i) = 3 - 6i + 4i + 8 = 11 - 2i$, and $\sqrt{121 + 4} = \sqrt{125} = 5\sqrt5$.
:::
:::

::: exercise A sixth power {level=1 check="64"}
Compute $(1 + \sqrt3\,i)^6$.
::: solution
**Idea:** polar form. $\lvert 1 + \sqrt3\,i\rvert = \sqrt{1 + 3} = 2$ and the argument is $\frac\pi3$, so $1 + \sqrt3\,i = 2\left(\cos\frac\pi3 + i\sin\frac\pi3\right)$. By De Moivre, $(1 + \sqrt3\,i)^6 = 64(\cos 2\pi + i\sin 2\pi) = 64$.
:::
:::

::: exercise Recovering a coefficient {level=2 check="1"}
The equation $x^3 + ax^2 + bx + 10 = 0$, with real $a$ and $b$, has the root $1 + 2i$. Find $b$.
::: solution
**Idea:** conjugate pair plus Vieta. Since the coefficients are real, $1 - 2i$ is also a root; $(1 + 2i)(1 - 2i) = 5$. The product of the three roots is $-10$, so the third root is $r = -2$. Then $b$ is the sum of the products of pairs:

$$
b = (1 + 2i)(1 - 2i) + r\left[(1 + 2i) + (1 - 2i)\right] = 5 + (-2)(2) = 1.
$$

Check: $(x^2 - 2x + 5)(x + 2) = x^3 + x + 10$, so $a = 0$ and $b = 1$.
:::
:::

::: exercise A product with $\omega$ {level=2 check="3"}
Let $\omega$ be a non-real cube root of unity. Compute $(2 + \omega)(2 + \omega^2)$.
::: solution
Expand: $4 + 2\omega^2 + 2\omega + \omega^3 = 4 + 2(\omega + \omega^2) + 1 = 4 - 2 + 1 = 3$. (Another view: $(x - \omega)(x - \omega^2) = x^2 + x + 1$, and at $x = -2$ this is $4 - 2 + 1 = 3$.)
:::
:::

::: exercise Every third coefficient {level=2 check="170"}
Find $\binom90 + \binom93 + \binom96 + \binom99$ with the roots of unity filter, and check your answer by adding.
::: solution
**Idea:** [[#thm-filter]] with $P(x) = (1 + x)^9$ and $n = 3$. $P(\omega) = (-\omega^2)^9 = -\omega^{18} = -1$ and $P(\omega^2) = (-\omega)^9 = -\omega^9 = -1$. So the sum is $\frac{512 - 1 - 1}{3} = 170$. Check: $1 + 84 + 84 + 1 = 170$.
:::
:::

::: exercise The cosine of 72° {level=3 check="(sqrt(5)-1)/4"}
Use the fifth roots of unity to find the exact value of $\cos\frac{2\pi}{5}$.
::: hint
With $\omega = \cos\frac{2\pi}5 + i\sin\frac{2\pi}5$, put $c_1 = \omega + \omega^4$ and $c_2 = \omega^2 + \omega^3$. Find $c_1 + c_2$ and $c_1c_2$.
:::
::: solution
**Idea:** group the roots in conjugate pairs; the pair sums are real and are roots of a quadratic.

Since $\omega^4 = \bar\omega$, $c_1 = \omega + \bar\omega = 2\cos\frac{2\pi}{5}$; similarly $c_2 = 2\cos\frac{4\pi}{5}$. By [[#thm-roots-unity]], $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$, so $c_1 + c_2 = -1$. And

$$
c_1c_2 = (\omega + \omega^4)(\omega^2 + \omega^3) = \omega^3 + \omega^4 + \omega^6 + \omega^7 = \omega^3 + \omega^4 + \omega + \omega^2 = -1.
$$

So $c_1$ and $c_2$ are the roots of $t^2 + t - 1 = 0$, that is, $\frac{-1 \pm \sqrt5}{2}$. Since $\cos\frac{2\pi}{5} > 0$, $c_1 = \frac{-1 + \sqrt5}{2}$, and

$$
\cos\frac{2\pi}{5} = \frac{\sqrt5 - 1}{4} \approx 0.309.
$$
:::
:::

::: exercise A heptagon {level=3 check="448"}
A regular heptagon is inscribed in a circle of radius $2$. Find the product of the distances from one corner to the other six.
::: solution
**Idea:** scale [[#ex-distances]]. In a circle of radius $1$ the product of the six distances is $7$. Enlarging by the factor $2$ multiplies each of the six distances by $2$, so the product is $2^6 \cdot 7 = 448$.
:::
:::

::: exercise A divisibility test {level=3}
Let $n$ be a positive integer. Prove that $x^2 + x + 1$ divides $x^{2n} + x^n + 1$ if and only if $n$ is not a multiple of $3$.
::: hint
$x^2 + x + 1 = (x - \omega)(x - \omega^2)$ with $\omega \ne \omega^2$. Compute $\omega^{2n} + \omega^n + 1$ for $n$ modulo $3$.
:::
::: solution
**Idea:** a polynomial divides another when its roots are roots of the other; here the roots are $\omega$ and $\omega^2$.

Let $Q(x) = x^{2n} + x^n + 1$. Since $x^2 + x + 1 = (x - \omega)(x - \omega^2)$ with two different roots, it divides $Q$ exactly when $Q(\omega) = Q(\omega^2) = 0$ (by the factor theorem twice). As $Q$ has real coefficients and $\omega^2 = \bar\omega$, $Q(\omega^2) = \overline{Q(\omega)}$, so it is enough to check $Q(\omega) = 0$. Using $\omega^3 = 1$:

- if $n \equiv 0 \pmod 3$: $Q(\omega) = 1 + 1 + 1 = 3 \ne 0$;
- if $n \equiv 1 \pmod 3$: $Q(\omega) = \omega^2 + \omega + 1 = 0$;
- if $n \equiv 2 \pmod 3$: $Q(\omega) = \omega^4 + \omega^2 + 1 = \omega + \omega^2 + 1 = 0$.

So $x^2 + x + 1$ divides $Q$ exactly when $3 \nmid n$.
:::
:::

::: exercise A sum of reciprocals {level=3 check="3"}
Let $\omega = \cos\frac{2\pi}{7} + i\sin\frac{2\pi}{7}$. Compute $\displaystyle\sum_{k=1}^{6}\frac{1}{1 - \omega^k}$.
::: hint
Pair the term for $k$ with the term for $7 - k$; note $\omega^{7-k} = \overline{\omega^k}$.
:::
::: solution
**Idea:** pair each root with its conjugate; each pair turns out to sum to $1$.

For $z = \omega^k$ ($1 \le k \le 6$), $\lvert z\rvert = 1$, $z \ne 1$, and $\omega^{7-k} = \bar z$. Then

$$
\frac{1}{1 - z} + \frac{1}{1 - \bar z} = \frac{(1 - \bar z) + (1 - z)}{(1 - z)(1 - \bar z)} = \frac{2 - z - \bar z}{1 - z - \bar z + z\bar z} = \frac{2 - z - \bar z}{2 - z - \bar z} = 1,
$$

using $z\bar z = 1$ (and $2 - z - \bar z = 2 - 2\cos\frac{2\pi k}{7} > 0$). The six terms form three such pairs ($k = 1, 6$; $2, 5$; $3, 4$), so the sum is $3$. In general the same argument gives $\frac{n - 1}{2}$ for the $n$-th roots of unity.
:::
:::

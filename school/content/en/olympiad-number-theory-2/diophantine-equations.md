The right-angled triangle with sides $3$, $4$, $5$ has been known for thousands of years. So have $5, 12, 13$ and $8, 15, 17$. Are there infinitely many right-angled triangles with whole-number sides, and can we write all of them down? Change the equation slightly and the questions get harder. The numbers $1$, $36$ and $1225$ are both perfect squares and triangular numbers ($36 = 1 + 2 + \dots + 8$, $1225 = 1 + 2 + \dots + 49$); finding more of them leads to the equation $x^2 - 2y^2 = 1$, whose solutions grow like powers of $3 + 2\sqrt2$. And some equations, such as $x^4 + y^4 = z^2$, have no positive solutions at all — which we can prove by showing that any solution would produce a smaller one, for ever.

In [[olympiad-number-theory-1/integer-equations]] we solved equations by factorising, bounding and looking at remainders. This chapter adds three classical methods: **parametrisation**, which writes down every solution of an equation with infinitely many; **Pell's equation**, where one solution generates all the others; and **infinite descent**, which proves that there are no solutions.

## Pythagorean triples

::: definition Pythagorean triples {#def-triple}
A **Pythagorean triple** is a triple of positive integers $(x, y, z)$ with $x^2 + y^2 = z^2$. It is **primitive** if $\gcd(x, y, z) = 1$.
:::

Every triple is a multiple of a primitive one: dividing $(6, 8, 10)$ by $\gcd = 2$ gives $(3, 4, 5)$. In a primitive triple, $x$ and $y$ are coprime (a prime dividing both would divide $z^2$, hence $z$), and they have opposite parity: they cannot both be even, and if both were odd then $z^2 = x^2 + y^2 \equiv 2 \pmod 4$, which is impossible for a square ([[olympiad-number-theory-1/parity-and-squares]]). So we may assume $x$ odd and $y$ even.

The key tool is a fact about squares and coprime numbers.

::: lemma Coprime factors of a square {#lem-square}
If $a$ and $b$ are coprime positive integers and $ab$ is a perfect square, then $a$ and $b$ are both perfect squares.
:::

::: proof
In the prime factorisation of $ab$ every exponent is even. Since $a$ and $b$ share no prime, each prime of $ab$ comes entirely from $a$ or entirely from $b$, with the same even exponent. So all exponents in $a$ and in $b$ are even, and both are squares.
:::

::: theorem All primitive Pythagorean triples {#thm-triples}
The primitive Pythagorean triples with $y$ even are exactly

$$
x = m^2 - n^2, \qquad y = 2mn, \qquad z = m^2 + n^2,
$$ {#eq-triples}

where $m > n > 0$ are coprime integers of opposite parity. Different pairs $(m, n)$ give different triples.
:::

::: proof
*These are primitive triples.* $(m^2 - n^2)^2 + (2mn)^2 = m^4 + 2m^2n^2 + n^4 = (m^2 + n^2)^2$. With $m, n$ of opposite parity, $x$ and $z$ are odd. If a prime $p$ divided $x$ and $z$, it would be odd and divide $z + x = 2m^2$ and $z - x = 2n^2$, hence $m$ and $n$, contradicting $\gcd(m, n) = 1$.

*Every primitive triple has this form.* Let $(x, y, z)$ be primitive with $x$ odd, $y$ even. Then $z$ is odd and

$$
y^2 = z^2 - x^2 = (z - x)(z + x).
$$

Both $z - x$ and $z + x$ are even; write $z + x = 2u$, $z - x = 2v$ with $u > v > 0$. Then $\left(\frac y2\right)^2 = uv$. Any common divisor of $u$ and $v$ divides $u + v = z$ and $u - v = x$, so $\gcd(u, v) = 1$. By [[#lem-square]], $u = m^2$ and $v = n^2$ for positive integers $m > n$ with $\gcd(m, n) = 1$. Then $z = u + v = m^2 + n^2$, $x = u - v = m^2 - n^2$, and $y = 2\sqrt{uv} = 2mn$. Finally $m$ and $n$ have opposite parity, since $z = m^2 + n^2$ is odd.

*Different pairs give different triples*, because $m^2 = \frac{z + x}{2}$ and $n^2 = \frac{z - x}{2}$ are determined by the triple.
:::

So $(m, n) = (2, 1)$ gives $(3, 4, 5)$, $(3, 2)$ gives $(5, 12, 13)$, $(4, 1)$ gives $(15, 8, 17)$, $(4, 3)$ gives $(7, 24, 25)$ and $(5, 2)$ gives $(21, 20, 29)$.

::: widget plot
f: sqrt(1 - x^2); t*(x + 1)
x: -1.2, 1.2
y: -0.2, 1.2
sliders: t=0.5:0:1:0.05
equal: true
labels: unit circle; line of slope $t$ through $(-1, 0)$
caption: A geometric view of [[#thm-triples]]. The line through $(-1, 0)$ with slope $t$ meets the unit circle again at $\left(\frac{1 - t^2}{1 + t^2}, \frac{2t}{1 + t^2}\right)$. For a rational slope $t = \frac nm$ this point is $\left(\frac{m^2 - n^2}{m^2 + n^2}, \frac{2mn}{m^2 + n^2}\right)$ — a Pythagorean triple divided by its hypotenuse. Try $t = 0.5$ (the triple $3, 4, 5$) and $t = 0.4$ ($21, 20, 29$).
:::

::: example Area equals perimeter {#ex-area-perimeter}
Find all right-angled triangles with whole-number sides whose area equals their perimeter.
::: solution
**Idea:** eliminate the hypotenuse and factorise, as in the rectangle trick of [[olympiad-number-theory-1/integer-equations]].

Let the legs be $a, b$ and the hypotenuse $c$. We need $\frac{ab}{2} = a + b + c$, so $c = \frac{ab}{2} - a - b$. Squaring and using $c^2 = a^2 + b^2$:

$$
\frac{a^2b^2}{4} + a^2 + b^2 - a^2b - ab^2 + 2ab = a^2 + b^2,
$$

that is, $\frac{a^2b^2}{4} - a^2 b - ab^2 + 2ab = 0$. Dividing by $\frac{ab}{4}$: $ab - 4a - 4b + 8 = 0$, so $(a - 4)(b - 4) = 8$. Since $c > 0$ forces $\frac{ab}{2} > a + b$, both legs exceed $2$, and then the factors are $> -2$; a product $8$ of factors greater than $-2$ must have both factors positive. So $\{a - 4, b - 4\} = \{1, 8\}$ or $\{2, 4\}$, giving the triangles $(5, 12, 13)$ and $(6, 8, 10)$. Check: $\frac{5 \cdot 12}{2} = 30 = 5 + 12 + 13$ and $\frac{6 \cdot 8}{2} = 24 = 6 + 8 + 10$.
:::
:::

::: quiz
Which pair $(m, n)$ in [[#eq-triples]] gives the primitive triple $(33, 56, 65)$?
- [ ] $(8, 1)$
- [x] $(7, 4)$
- [ ] $(8, 7)$
- [ ] $(9, 4)$
::: solution
$m^2 = \frac{65 + 33}{2} = 49$ and $n^2 = \frac{65 - 33}{2} = 16$, so $(m, n) = (7, 4)$; check $2 \cdot 7 \cdot 4 = 56$.
:::
:::

## Infinite descent

Many equations have no solutions in positive integers, and the cleanest proofs use a simple fact.

::: theorem The principle of infinite descent {#thm-descent}
There is no infinite strictly decreasing sequence of positive integers. Consequently, if from every positive solution of an equation we can construct another positive solution that is smaller (in some positive integer measure), then the equation has no positive solutions.
:::

::: proof
A strictly decreasing sequence of positive integers starting at $N$ has at most $N$ terms, since each term is at least $1$ less than the one before. For the second statement, suppose there were a solution, and choose one for which the measure is as small as possible (every non-empty set of positive integers has a smallest element). The construction produces a solution with a smaller measure — a contradiction.
:::

In practice we write: "take a solution with $z$ as small as possible", and derive a smaller one. The smaller solution usually comes from dividing by a common factor that a remainder argument forces.

::: example x² + y² = 3z² {#ex-3z2}
Find all integer solutions of $x^2 + y^2 = 3z^2$.
::: solution
**Idea:** modulo $3$ the equation forces $3 \mid x$ and $3 \mid y$, then $3 \mid z$, so dividing by $3$ gives a smaller solution.

Clearly $(0, 0, 0)$ is a solution. Suppose there is another; then $z \neq 0$ (if $z = 0$ then $x^2 + y^2 = 0$, so $x = y = 0$). Choose a solution with $\lvert z \rvert \ge 1$ as small as possible.

Squares are $\equiv 0$ or $1 \pmod 3$. Since $x^2 + y^2 \equiv 0 \pmod 3$, the only possibility is $x^2 \equiv y^2 \equiv 0$, so $3 \mid x$ and $3 \mid y$. Write $x = 3x_1$, $y = 3y_1$: then $9(x_1^2 + y_1^2) = 3z^2$, so $z^2 = 3(x_1^2 + y_1^2)$, and $3 \mid z$. Writing $z = 3z_1$: $x_1^2 + y_1^2 = 3z_1^2$. This is a solution with $1 \le \lvert z_1 \rvert < \lvert z \rvert$, a contradiction. So the only solution is $(0, 0, 0)$.
:::
:::

::: remark Descent and irrationality
The same argument shows that $\sqrt 3$ is irrational: $\sqrt3 = \frac{a}{b}$ would give $a^2 = 3b^2$, a solution of $x^2 + y^2 = 3z^2$ with $y = 0$. The classic proof that $\sqrt 2$ is irrational in [[sequences-and-proof/proof-by-contradiction]] is also a descent in disguise.
:::

The most famous descent is Fermat's own, for fourth powers. It combines descent with the parametrisation of Pythagorean triples.

::: theorem Fermat: x⁴ + y⁴ = z² {#thm-fermat-4}
There are no positive integers $x, y, z$ with $x^4 + y^4 = z^2$. In particular, $x^4 + y^4 = z^4$ has no solutions in positive integers.
:::

::: proof {collapsed}
Suppose there are solutions, and take one with $z$ as small as possible.

*Step 1: $\gcd(x, y) = 1$.* If a prime $p$ divided $x$ and $y$, then $p^4 \mid z^2$, so $p^2 \mid z$, and $(x/p, y/p, z/p^2)$ would be a smaller solution.

*Step 2: parametrise.* Now $(x^2)^2 + (y^2)^2 = z^2$ with $\gcd(x^2, y^2) = 1$ is a primitive Pythagorean triple. Swapping $x, y$ if necessary, $x$ is odd and $y$ even, and by [[#thm-triples]]

$$
x^2 = m^2 - n^2, \qquad y^2 = 2mn, \qquad z = m^2 + n^2,
$$

with $m > n > 0$ coprime of opposite parity.

*Step 3: parametrise again.* From $x^2 + n^2 = m^2$ with $x$ odd: if $m$ were even and $n$ odd, then $x^2 + n^2 \equiv 2 \pmod 4$, while $m^2 \equiv 0$. So $m$ is odd and $n$ even, and $(x, n, m)$ is a primitive triple (as $\gcd(m, n) = 1$). By [[#thm-triples]] again, $n = 2rs$ and $m = r^2 + s^2$ with $r, s$ coprime and positive.

*Step 4: three squares.* Now $y^2 = 2mn = 4mrs$, so $\left(\frac y2\right)^2 = m r s$. The numbers $r$ and $s$ are coprime, and $m = r^2 + s^2$ is coprime to both (a prime dividing $m$ and $r$ would divide $s^2$). By [[#lem-square]], applied twice, $r = u^2$, $s = v^2$ and $m = w^2$ for positive integers $u, v, w$. Substituting into $m = r^2 + s^2$:

$$
u^4 + v^4 = w^2.
$$

*Step 5: it is smaller.* $w \le w^2 = m \le m^2 < m^2 + n^2 = z$. So $(u, v, w)$ is a solution with $w < z$, contradicting the choice of $z$.

If $x^4 + y^4 = z^4$ had a solution, then $(x, y, z^2)$ would solve $x^4 + y^4 = Z^2$, which is impossible.
:::

::: warning Descent needs a strictly smaller positive solution
Check both words. If the new solution can be $0$ (for instance $z_1 = 0$), the descent may stop at a genuine trivial solution, as in [[#ex-3z2]] where $(0,0,0)$ is a solution. And if the new solution is only "not larger", the sequence may stay constant for ever. Always say which positive quantity decreases.
:::

## Pell's equation

Now an equation with infinitely many solutions that are **not** given by a polynomial formula.

::: definition Pell's equation {#def-pell}
Let $d$ be a positive integer that is not a perfect square. **Pell's equation** is

$$
x^2 - dy^2 = 1,
$$

to be solved in integers. The solution $(1, 0)$ is **trivial**. Among the solutions with $x, y > 0$, the one with the smallest value of $x + y\sqrt d$ is the **fundamental solution** $(x_1, y_1)$.
:::

For $d = 2$ the fundamental solution is $(3, 2)$: $9 - 8 = 1$. For $d = 3$ it is $(2, 1)$, and for $d = 5$ it is $(9, 4)$. The key is to treat $x + y\sqrt d$ as a single number: $x^2 - dy^2 = (x + y\sqrt d)(x - y\sqrt d)$. Because $\sqrt d$ is irrational, a number $a + b\sqrt d$ with integers $a, b$ determines $a$ and $b$.

::: theorem Solutions multiply {#thm-pell-product}
If $(a, b)$ and $(c, e)$ satisfy $x^2 - dy^2 = 1$, then so does $(ac + dbe,\ ae + bc)$, the pair defined by

$$
(a + b\sqrt d)(c + e\sqrt d) = (ac + dbe) + (ae + bc)\sqrt d.
$$

In particular, if $(x_1, y_1)$ is a solution, then for every $k \ge 1$ the integers $x_k, y_k$ defined by $x_k + y_k\sqrt d = (x_1 + y_1\sqrt d)^k$ give a solution.
:::

::: proof
Expanding shows **Brahmagupta's identity**

$$
(a^2 - db^2)(c^2 - de^2) = (ac + dbe)^2 - d(ae + bc)^2.
$$

If both factors on the left are $1$, so is the right side. The second statement follows by induction on $k$.
:::

For $d = 2$: $(3 + 2\sqrt2)^2 = 17 + 12\sqrt2$, $(3 + 2\sqrt2)^3 = 99 + 70\sqrt2$, $(3 + 2\sqrt 2)^4 = 577 + 408\sqrt2$. Multiplying $x_k + y_k\sqrt2$ by $3 + 2\sqrt2$ gives the recurrence $x_{k+1} = 3x_k + 4y_k$, $y_{k+1} = 2x_k + 3y_k$.

::: theorem All solutions of Pell's equation {#thm-pell}
Let $(x_1, y_1)$ be the fundamental solution of $x^2 - dy^2 = 1$. Then the solutions with $x, y > 0$ are exactly the pairs $(x_k, y_k)$, $k \ge 1$, with

$$
x_k + y_k\sqrt d = (x_1 + y_1\sqrt d)^k.
$$ {#eq-pell}
:::

::: proof
By [[#thm-pell-product]] these are solutions. Conversely, let $(x, y)$ be a solution with $x, y > 0$ and put $\alpha = x + y\sqrt d$ and $u = x_1 + y_1\sqrt d$. Then $\alpha \ge u > 1$ by the choice of $u$, so there is a $k \ge 1$ with $u^k \le \alpha < u^{k+1}$. Note that $u^{-1} = x_1 - y_1\sqrt d$, since $(x_1 + y_1\sqrt d)(x_1 - y_1\sqrt d) = 1$. So

$$
\beta = \alpha\, u^{-k} = (x + y\sqrt d)(x_1 - y_1\sqrt d)^k = a + b\sqrt d
$$

for some integers $a, b$, and $a^2 - db^2 = 1$ by Brahmagupta's identity (the conjugate $x_1 - y_1 \sqrt d$ also gives "norm" $1$). Moreover $1 \le \beta < u$.

Suppose $\beta > 1$. Then $\beta^{-1} = a - b\sqrt d$ lies between $0$ and $1$, so $a = \frac{\beta + \beta^{-1}}{2} > 0$ and $b\sqrt d = \frac{\beta - \beta^{-1}}{2} > 0$. Thus $(a, b)$ is a solution with $a, b > 0$ and $a + b\sqrt d = \beta < u$, contradicting the minimality of the fundamental solution. Hence $\beta = 1$, that is, $\alpha = u^k$, and $(x, y) = (x_k, y_k)$.
:::

It is a theorem of Lagrange that **every** such equation (with $d$ not a square) has a non-trivial solution; we shall use this without proof. The fundamental solution can be surprisingly large: for $d = 61$ it is $x = 1\,766\,319\,049$, $y = 226\,153\,980$.

::: example Square triangular numbers {#ex-square-triangular}
Find the first four positive integers that are both perfect squares and triangular numbers.
::: solution
**Idea:** completing the square turns $\frac{n(n+1)}{2} = m^2$ into a Pell equation.

$\frac{n(n+1)}{2} = m^2$ means $n^2 + n = 2m^2$. Multiply by $4$ and add $1$:

$$
(2n + 1)^2 = 8m^2 + 1, \qquad\text{that is,}\qquad X^2 - 2Y^2 = 1 \ \text{ with } X = 2n + 1,\ Y = 2m.
$$

By [[#thm-pell]] the positive solutions are $(3, 2), (17, 12), (99, 70), (577, 408), \dots$. All have $X$ odd and $Y$ even (by the recurrence $X' = 3X + 4Y$, $Y' = 2X + 3Y$, the parities are preserved), so each gives $n = \frac{X - 1}{2}$ and $m = \frac{Y}{2}$:

| $(X, Y)$ | $(3, 2)$ | $(17, 12)$ | $(99, 70)$ | $(577, 408)$ |
|---|---|---|---|---|
| $n$ | $1$ | $8$ | $49$ | $288$ |
| $m^2$ | $1$ | $36$ | $1225$ | $41616$ |

So the first four square triangular numbers are $1$, $36$, $1225$ and $41616 = 204^2 = 1 + 2 + \dots + 288$.
:::
:::

::: widget plot
f: sqrt((x^2 - 1)/2)
x: 1, 20
y: 0, 14
points: 1,0; 3,2; 17,12
caption: The branch of the hyperbola $x^2 - 2y^2 = 1$ with $x, y \ge 0$. Its only integer points with $x \le 20$ are $(1, 0)$, $(3, 2)$ and $(17, 12)$; the next is $(99, 70)$. The integer points get further apart by a factor of about $3 + 2\sqrt 2 \approx 5.83$ each time, which is why a computer search finds so few.
:::

::: example x² − 2y² = −1 {#ex-negative-pell}
Show that $x^2 - 2y^2 = -1$ has infinitely many positive solutions, but $x^2 - 3y^2 = -1$ has none.
::: solution
**Idea:** for $d = 2$ multiply one solution by solutions of the "$+1$" equation; for $d = 3$ look modulo $3$.

$(1, 1)$ solves $x^2 - 2y^2 = -1$. By Brahmagupta's identity, multiplying $1 + \sqrt 2$ by $(3 + 2\sqrt 2)^k$ multiplies the value $x^2 - 2y^2$ by $1^k$, so it stays $-1$. This gives $(7, 5)$, $(41, 29)$, $(239, 169)$, …: infinitely many, since $x$ grows each time.

For $x^2 - 3y^2 = -1$, reduce modulo $3$: $x^2 \equiv -1 \equiv 2$. But squares are $\equiv 0$ or $1 \pmod 3$, so there are no solutions.
:::
:::

::: quiz
Given that $(9, 4)$ is the fundamental solution of $x^2 - 5y^2 = 1$, what is the next solution?
- [ ] $(18, 8)$
- [ ] $(81, 16)$
- [x] $(161, 72)$
- [ ] $(89, 40)$
::: solution
$(9 + 4\sqrt5)^2 = 81 + 72\sqrt5 + 16 \cdot 5 = 161 + 72\sqrt5$. Check: $161^2 - 5 \cdot 72^2 = 25921 - 25920 = 1$.
:::
:::

::: history
Pythagorean triples are very old: a Babylonian clay tablet from around 1800 BC, known as Plimpton 322, contains numbers belonging to triples as large as $(12709, 13500, 18541)$, and Euclid's *Elements* (around 300 BC) explains how to produce them. Diophantus of Alexandria studied many equations of this kind in his *Arithmetica*. In 628 Brahmagupta discovered the identity used in [[#thm-pell-product]] and used it to solve equations $x^2 - dy^2 = 1$, and around 1150 Bhāskara II described the *chakravāla* ("cyclic") method, which finds the fundamental solution; he solved the case $d = 61$. In Europe Pierre de Fermat challenged other mathematicians with the same equations in 1657 and proved the case $n = 4$ of his "last theorem" by infinite descent. Euler named the equation after John Pell by mistake, and Lagrange proved in 1768 that it always has a non-trivial solution.
:::

## Where this leads

Descent returns in [[olympiad-number-theory-2/nt-problem-solving]] in the form of **Vieta jumping**, where a quadratic equation turns one solution into a smaller one. Pell's equation is solved in general by continued fractions, and its solutions satisfy linear recurrences of the kind studied in [[olympiad-algebra-2/recurrences]]. Which numbers are sums of two squares — the next question after Pythagorean triples — depends on the primes $p \equiv 1 \pmod 4$, which appear in [[olympiad-number-theory-2/quadratic-residues]].

::: summary
- Primitive Pythagorean triples are exactly $(m^2 - n^2, 2mn, m^2 + n^2)$ with $m > n > 0$ coprime of opposite parity ([[#thm-triples]]); the proof factorises $y^2 = (z - x)(z + x)$ and uses that coprime factors of a square are squares ([[#lem-square]]).
- **Infinite descent**: if every positive solution yields a strictly smaller positive one, there are none ([[#thm-descent]]). The smaller solution often comes from dividing by a prime that a remainder argument forces.
- $x^4 + y^4 = z^2$ has no positive solutions ([[#thm-fermat-4]]), so neither does $x^4 + y^4 = z^4$.
- **Pell's equation** $x^2 - dy^2 = 1$: solutions multiply by Brahmagupta's identity, and all positive solutions are $(x_1 + y_1\sqrt d)^k$ ([[#thm-pell]]).
- Quadratic equations in two variables can often be turned into a Pell equation by completing the square.
:::

## Exercises

::: exercise Small primitive triples {level=1 check="5"}
How many primitive Pythagorean triples $(x, y, z)$ with $x < y$ have $z < 30$?
::: solution
By [[#thm-triples]], $z = m^2 + n^2 < 30$ with $m > n > 0$ coprime of opposite parity: $(2, 1) \to 5$, $(3, 2) \to 13$, $(4, 1) \to 17$, $(4, 3) \to 25$, $(5, 2) \to 29$. ($(5, 4)$ gives $41$, too big; $(3,1)$ and $(5,1)$ have the same parity.) So there are $5$: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$, $(20,21,29)$.
:::
:::

::: exercise A fundamental solution {level=1 check="9"}
Find the fundamental solution of $x^2 - 5y^2 = 1$ and give its value of $x$.
::: solution
Try $y = 1, 2, 3, 4$: $5y^2 + 1 = 6, 21, 46, 81$. The first square is $81 = 9^2$, at $y = 4$. So the fundamental solution is $(9, 4)$, and $x = 9$.
:::
:::

::: exercise Triangles with a leg of 15 {level=2 check="4"}
How many right-angled triangles with whole-number sides have a leg of length $15$?
::: hint
$c^2 - b^2 = 225$.
:::
::: solution
**Idea:** if $15$ is a leg, the other leg $b$ and hypotenuse $c$ satisfy $(c - b)(c + b) = 225$.

Both factors are odd (their product is odd), and $0 < c - b < c + b$. The pairs are $(1, 225)$, $(3, 75)$, $(5, 45)$, $(9, 25)$ (the pair $(15, 15)$ would give $b = 0$). They give $(b, c) = (112, 113)$, $(36, 39)$, $(20, 25)$, $(8, 17)$. So there are $4$ triangles.
:::
:::

::: exercise The fifth square triangular number {level=2 check="1413721"}
Find the fifth positive integer that is both a perfect square and a triangular number.
::: solution
**Idea:** continue the table of [[#ex-square-triangular]] with the recurrence $X' = 3X + 4Y$, $Y' = 2X + 3Y$.

From $(577, 408)$: $X = 3 \cdot 577 + 4 \cdot 408 = 3363$, $Y = 2 \cdot 577 + 3 \cdot 408 = 2378$. Then $m = 1189$ and $m^2 = 1\,413\,721$; also $n = 1681$ and $\frac{1681 \cdot 1682}{2} = 1\,413\,721$.
:::
:::

::: exercise Sums of two squares and 7 {level=2}
Prove that the only integer solution of $x^2 + y^2 = 7z^2$ is $(0, 0, 0)$.
::: hint
List the squares modulo $7$.
:::
::: solution
**Idea:** descent, as in [[#ex-3z2]], with modulus $7$.

The squares modulo $7$ are $0, 1, 4, 2$ (from $0, \pm1, \pm2, \pm3$). Two of them add to $0 \pmod 7$ only as $0 + 0$: the sums $1+1, 1+4, 1+2, 4+4, 4+2, 2+2$ are $2, 5, 3, 1, 6, 4$. So $7 \mid x$ and $7 \mid y$; then $49 \mid 7z^2$, so $7 \mid z^2$ and $7 \mid z$. Dividing by $7$ gives the solution $(x/7, y/7, z/7)$. If there were a solution with $z \neq 0$, take one with $\lvert z \rvert$ smallest; this produces one with $0 < \lvert z/7 \rvert < \lvert z \rvert$, a contradiction. If $z = 0$, then $x = y = 0$.
:::
:::

::: exercise A cubic descent {level=3}
Prove that the only integer solution of $x^3 + 2y^3 + 4z^3 = 0$ is $(0, 0, 0)$.
::: hint
Show $x$ is even, then substitute $x = 2x_1$ and look at what the equation says about $y$.
:::
::: solution
**Idea:** the equation cycles: $x$ even makes $y$ even, which makes $z$ even, which gives a smaller solution.

$x^3 = -2y^3 - 4z^3$ is even, so $x$ is even: $x = 2x_1$. Then $8x_1^3 + 2y^3 + 4z^3 = 0$, that is, $y^3 + 2z^3 + 4x_1^3 = 0$. This has the same shape with the variables rotated, so $y$ is even, $y = 2y_1$, and $z^3 + 2x_1^3 + 4y_1^3 = 0$; then $z = 2z_1$ and $x_1^3 + 2y_1^3 + 4z_1^3 = 0$. So $(x/2, y/2, z/2)$ is again a solution.

If a solution other than $(0, 0, 0)$ existed, choose one with $\lvert x \rvert + \lvert y \rvert + \lvert z \rvert$ as small as possible (and positive). Halving gives a solution with half that sum, still positive — a contradiction.
:::
:::

::: exercise Pythagorean triples and 60 {level=3}
Prove that $xyz$ is divisible by $60$ for every Pythagorean triple $(x, y, z)$.
::: hint
It is enough to treat primitive triples (why?). Use [[#eq-triples]] and work modulo $4$, $3$ and $5$.
:::
::: solution
**Idea:** $60 = 4 \cdot 3 \cdot 5$; check each factor on the formula $(m^2 - n^2)(2mn)(m^2 + n^2)$.

Every triple is $k$ times a primitive one, and then $xyz$ is $k^3$ times the primitive product, so it suffices to treat primitive triples $x = m^2 - n^2$, $y = 2mn$, $z = m^2 + n^2$.

- **$4$:** one of $m, n$ is even, so $4 \mid 2mn$.
- **$3$:** if $3 \mid m$ or $3 \mid n$, then $3 \mid y$. Otherwise $m^2 \equiv n^2 \equiv 1 \pmod 3$, so $3 \mid m^2 - n^2 = x$.
- **$5$:** if $5 \mid mn$, then $5 \mid y$. Otherwise $m^2, n^2 \in \{1, 4\} \pmod 5$ (squares of $\pm 1, \pm 2$). If $m^2 \equiv n^2$ then $5 \mid x$; if not, one is $1$ and the other $4$, so $5 \mid m^2 + n^2 = z$.

Since $4$, $3$ and $5$ are pairwise coprime and each divides $xyz$, so does $60$. (The bound is sharp: $3 \cdot 4 \cdot 5 = 60$.)
:::
:::

::: exercise Consecutive legs {level=3}
Find all right-angled triangles with whole-number sides whose legs are consecutive integers, $n$ and $n + 1$, with $n \le 1000$.
::: hint
$n^2 + (n+1)^2 = z^2$ becomes $(2n + 1)^2 - 2z^2 = -1$. Use [[#ex-negative-pell]].
:::
::: solution
**Idea:** complete the square to reach the negative Pell equation of [[#ex-negative-pell]].

$n^2 + (n + 1)^2 = z^2$ means $2n^2 + 2n + 1 = z^2$; multiply by $2$: $4n^2 + 4n + 2 = 2z^2$, that is, $(2n + 1)^2 - 2z^2 = -1$. So $X = 2n + 1$ and $z$ solve $X^2 - 2z^2 = -1$.

All positive solutions of $X^2 - 2z^2 = -1$ are $(1, 1), (7, 5), (41, 29), (239, 169), (1393, 985), \dots$, that is, $X + z\sqrt2 = (1 + \sqrt2)(3 + 2\sqrt2)^{j}$ with $j \ge 0$. Indeed, if $\alpha = X + z\sqrt2$ is a positive solution, then $\alpha(1 + \sqrt2) = (X + 2z) + (X + z)\sqrt2$ has positive coefficients and value $(-1)(-1) = 1$ by Brahmagupta's identity, so by [[#thm-pell]] it equals $(3 + 2\sqrt2)^k$ for some $k \ge 1$. Since $(1 + \sqrt2)^2 = 3 + 2\sqrt2$, this gives $\alpha = (1 + \sqrt2)^{2k-1} = (1 + \sqrt 2)(3 + 2\sqrt2)^{k-1}$.

The values $X = 7, 41, 239, 1393$ give $n = 3, 20, 119, 696$ (and $X = 1$ gives $n = 0$, no triangle). So the triangles with $n \le 1000$ are

$$
(3, 4, 5), \quad (20, 21, 29), \quad (119, 120, 169), \quad (696, 697, 985).
$$

Check the last: $696^2 + 697^2 = 484416 + 485809 = 970225 = 985^2$.
:::
:::

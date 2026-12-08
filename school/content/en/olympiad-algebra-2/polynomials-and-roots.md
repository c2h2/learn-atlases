The equation $x^2 - 7x + 10 = 0$ has roots $2$ and $5$. Their sum is $7$ and their product is $10$ — exactly the numbers in the equation. That is no accident, and it goes much further. Without solving anything, we can say that the three roots of $x^3 - 2x^2 + 3x - 4 = 0$ add up to $2$, and with a few more lines that the sum of their squares is $-2$. A sum of squares that is negative? Then the roots cannot all be real — and we have learned that without finding a single one of them.

Olympiad problems about polynomials rarely ask you to solve an equation. They ask about the roots: their sum, their squares, whether one of them is an integer, what remainder a division leaves. This chapter collects the tools for such questions: the remainder and factor theorems, Vieta's formulas, and the theorems about integer and rational roots.

## Division, remainders and factors

::: definition Polynomial {#def-polynomial}
A **polynomial** in $x$ is an expression $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ with numbers $a_0, \dots, a_n$ (the **coefficients**). If $a_n \ne 0$, the polynomial has **degree** $n$, $a_n$ is its **leading coefficient**, and the polynomial is **monic** when $a_n = 1$. A number $r$ with $P(r) = 0$ is a **root** of $P$.
:::

Just as $17 = 5 \cdot 3 + 2$, a polynomial can be divided by another with a remainder: for any polynomials $P$ and $D$ with $D \ne 0$ there are polynomials $Q$ (the quotient) and $R$ (the remainder) with $P = DQ + R$ and either $R = 0$ or $\deg R < \deg D$. Long division of polynomials, or comparing coefficients, finds them. When $D = x - a$ has degree $1$, the remainder is a constant, and there is a shortcut for it.

::: theorem Remainder and factor theorems {#thm-remainder}
Let $P$ be a polynomial and $a$ a number.

1. The remainder when $P(x)$ is divided by $x - a$ is $P(a)$.
2. $x - a$ is a factor of $P(x)$ if and only if $P(a) = 0$.
:::

::: proof
1. Divide: $P(x) = (x - a)Q(x) + R$, where $R$ is a constant because its degree is less than $1$. Put $x = a$: $P(a) = 0 \cdot Q(a) + R = R$.
2. $x - a$ is a factor exactly when the remainder is $0$, which by part 1 means $P(a) = 0$.
:::

::: theorem A polynomial has at most as many roots as its degree {#thm-at-most-n}
A non-zero polynomial of degree $n$ has at most $n$ different roots. Consequently, if two polynomials of degree at most $n$ take the same values at $n + 1$ different points, they are equal.
:::

::: proof
By induction on $n$. A polynomial of degree $0$ is a non-zero constant and has no roots. Suppose the claim holds for degree $n - 1$, and let $P$ have degree $n$. If $P$ has no roots we are done. Otherwise let $r$ be a root; by [[#thm-remainder]], $P(x) = (x - r)Q(x)$ with $\deg Q = n - 1$. Any other root $s \ne r$ gives $0 = (s - r)Q(s)$ with $s - r \ne 0$, so $Q(s) = 0$. By the induction hypothesis $Q$ has at most $n - 1$ roots, so $P$ has at most $n$.

For the second part, if $P$ and $Q$ have degree at most $n$ and agree at $n + 1$ points, then $P - Q$ has degree at most $n$ and $n + 1$ roots, so it cannot be a non-zero polynomial: $P - Q = 0$.
:::

The second part is surprisingly strong: a polynomial is completely fixed by a few of its values. It is behind many short solutions.

::: example A cubic through three points {#ex-cubic-points}
A monic cubic $P$ has $P(1) = 1$, $P(2) = 2$ and $P(3) = 3$. Find $P(4)$.
::: solution
**Idea:** the values look like the values of $x$, so study $P(x) - x$, which has three known roots.

$P(x) - x$ is a monic cubic (subtracting $x$ does not change the $x^3$ term) with roots $1$, $2$ and $3$. By [[#thm-remainder]] each of $x - 1$, $x - 2$, $x - 3$ is a factor, and comparing degrees and leading coefficients,

$$
P(x) - x = (x - 1)(x - 2)(x - 3).
$$

So $P(4) = 4 + 3 \cdot 2 \cdot 1 = 10$. Notice the trap: the "obvious" guess $P(4) = 4$ would need $P(x) = x$, which is not a cubic.
:::
:::

::: example A huge power {#ex-huge-power}
Find the remainder when $x^{100}$ is divided by $x^2 - 3x + 2$.
::: solution
**Idea:** we cannot do the long division, but we know the *shape* of the remainder, and the roots of the divisor make the quotient disappear.

The divisor has degree $2$, so the remainder has the form $ax + b$:

$$
x^{100} = (x^2 - 3x + 2)Q(x) + ax + b.
$$

Now $x^2 - 3x + 2 = (x - 1)(x - 2)$. Put $x = 1$: $1 = a + b$. Put $x = 2$: $2^{100} = 2a + b$. Subtracting, $a = 2^{100} - 1$, and then $b = 1 - a = 2 - 2^{100}$. The remainder is

$$
(2^{100} - 1)x + 2 - 2^{100}.
$$
:::
:::

::: quiz
What is the remainder when $x^3 + 2x^2 - 5x + 1$ is divided by $x + 3$?
- [ ] $1$
- [x] $7$
- [ ] $-5$
- [ ] $43$
::: solution
Dividing by $x + 3 = x - (-3)$, the remainder is $P(-3) = -27 + 18 + 15 + 1 = 7$.
:::
:::

## Vieta's formulas

If a monic quadratic has roots $r$ and $s$, the factor theorem gives $x^2 + bx + c = (x - r)(x - s) = x^2 - (r + s)x + rs$, so $r + s = -b$ and $rs = c$. The same expansion works in every degree.

::: theorem Vieta's formulas {#thm-vieta}
If $P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_0$, with $a_n \ne 0$, factorises as $a_n(x - r_1)(x - r_2)\cdots(x - r_n)$, then

$$
\sum_i r_i = -\frac{a_{n-1}}{a_n}, \qquad \sum_{i<j} r_i r_j = \frac{a_{n-2}}{a_n}, \qquad \dots, \qquad r_1 r_2 \cdots r_n = (-1)^n \frac{a_0}{a_n}.
$$

In general, the sum of all products of $k$ different roots equals $(-1)^k a_{n-k}/a_n$. For a cubic $ax^3 + bx^2 + cx + d$ with roots $p$, $q$, $r$:

$$
p + q + r = -\frac{b}{a}, \qquad pq + qr + rp = \frac{c}{a}, \qquad pqr = -\frac{d}{a}.
$$ {#eq-vieta3}
:::

::: proof
Expand $(x - r_1)(x - r_2)\cdots(x - r_n)$. Each term of the expansion comes from choosing, in each bracket, either $x$ or $-r_i$. Terms with $x^{n-k}$ come from choosing $-r_i$ in exactly $k$ brackets; their sum is $(-1)^k x^{n-k}$ times the sum of all products of $k$ different roots. So the coefficient of $x^{n-k}$ in $a_n(x - r_1)\cdots(x - r_n)$ is $(-1)^k a_n$ times that sum. Comparing with the coefficient $a_{n-k}$ of $P$ gives the formula.
:::

The sums in Vieta's formulas are called the **elementary symmetric polynomials** of the roots. Any expression that does not change when the roots are swapped — the sum of the squares, the sum of the reciprocals — can be written in terms of them, and so in terms of the coefficients. The two most useful rewritings are

$$
p^2 + q^2 + r^2 = (p + q + r)^2 - 2(pq + qr + rp), \qquad \frac1p + \frac1q + \frac1r = \frac{pq + qr + rp}{pqr}.
$$

::: example Squares of roots {#ex-squares-of-roots}
Let $p$, $q$, $r$ be the roots of $x^3 - 2x^2 + 3x - 4 = 0$. Find $p^2 + q^2 + r^2$ and $\frac1p + \frac1q + \frac1r$. Are all three roots real?
::: solution
**Idea:** never find the roots; rewrite what is asked in terms of the symmetric sums.

By [[#eq-vieta3]] with $a = 1$, $b = -2$, $c = 3$, $d = -4$: $p + q + r = 2$, $pq + qr + rp = 3$, $pqr = 4$. So

$$
p^2 + q^2 + r^2 = 2^2 - 2 \cdot 3 = -2, \qquad \frac1p + \frac1q + \frac1r = \frac{3}{4}.
$$

If all three roots were real, the sum of their squares would be $\ge 0$. It is $-2$, so at least one root is not real. (A cubic always has at least one real root, so in fact one root is real and two are not — they are complex, see [[olympiad-algebra-2/complex-numbers-and-roots-of-unity]].)
:::
:::

::: example A new equation from an old one {#ex-new-equation}
The roots of $x^2 - 3x + 1 = 0$ are $\alpha$ and $\beta$. Find a quadratic equation whose roots are $\alpha^2$ and $\beta^2$.
::: solution
**Idea:** a monic quadratic is fixed by the sum and the product of its roots, and both can be computed from Vieta.

$\alpha + \beta = 3$ and $\alpha\beta = 1$. The new roots have sum $\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = 9 - 2 = 7$ and product $\alpha^2\beta^2 = (\alpha\beta)^2 = 1$. The equation is $x^2 - 7x + 1 = 0$.
:::
:::

For higher powers there is a neat recurrence. Each root of $x^2 - x - 1 = 0$ satisfies $x^2 = x + 1$, so multiplying by $x^{n-2}$, $x^n = x^{n-1} + x^{n-2}$. Adding this for both roots $\alpha$, $\beta$ and writing $s_n = \alpha^n + \beta^n$:

$$
s_n = s_{n-1} + s_{n-2}, \qquad s_0 = 2, \quad s_1 = \alpha + \beta = 1.
$$

So $s_2 = 3$, $s_3 = 4$, $s_4 = 7$, $s_5 = 11$: we have found $\alpha^5 + \beta^5 = 11$ without ever writing $\frac{1 \pm \sqrt5}{2}$. These **power sums** obey the same recurrence as the powers themselves; [[olympiad-algebra-2/recurrences]] studies such recurrences in general.

::: remark Do the roots always exist?
Vieta's formulas assume that $P$ splits into $n$ linear factors. Over the real numbers this can fail: $x^2 + 1$ has no real roots at all. The **fundamental theorem of algebra** says that over the complex numbers every polynomial of degree $n \ge 1$ does split into $n$ linear factors (some of them possibly repeated). So Vieta's formulas always hold if the roots are counted with repetition and complex roots are allowed — and, as in [[#ex-squares-of-roots]], they can be used to *detect* non-real roots without knowing anything about complex numbers.
:::

::: warning Signs and leading coefficients
Vieta's formulas alternate in sign and are divided by the leading coefficient. For $2x^3 - 6x^2 + 5x + 8$ the sum of the roots is $+3$, not $-6$ or $6$, and the product is $-\frac{8}{2} = -4$, not $8$. A safe habit: write the monic version first, $x^3 - 3x^2 + \frac52 x + 4$, and remember the pattern "$-$, $+$, $-$, …" for the sums of $1, 2, 3, \dots$ roots at a time. Also, Vieta needs *all* $n$ roots, counted with repetition and including non-real ones.
:::

::: widget plot
f: (x - a)(x - b)(x - c)
sliders: a=-1:-3:3:0.5; b=1:-3:3:0.5; c=2:-3:3:0.5
x: -4, 4
y: -10, 10
labels: (x-a)(x-b)(x-c)
caption: The cubic with roots $a$, $b$, $c$ crosses the $x$-axis exactly at the slider values. Its constant term, the height where it crosses the $y$-axis, is $-abc$: set $a = -1$, $b = 1$, $c = 2$ and read off $2$. Move a root through $0$ and watch the $y$-intercept pass through $0$ as well.
:::

::: quiz
The roots of $x^3 - 5x^2 + 2x + 8 = 0$ are $p$, $q$, $r$. What is $pq + qr + rp$?
- [ ] $-5$
- [x] $2$
- [ ] $5$
- [ ] $-8$
::: solution
By Vieta, $pq + qr + rp = \frac{c}{a} = \frac{2}{1} = 2$. (The sum of the roots is $5$ and their product is $-8$.)
:::
:::

## Integer and rational roots

When the coefficients are integers, the roots are tightly controlled by divisibility.

::: theorem Rational root theorem {#thm-rational-root}
Let $P(x) = a_n x^n + \dots + a_1 x + a_0$ have integer coefficients, $a_n \ne 0$, $a_0 \ne 0$. If $\frac{p}{q}$ is a root written in lowest terms, then $p$ divides $a_0$ and $q$ divides $a_n$. In particular, an integer root of a monic polynomial with integer coefficients divides the constant term.
:::

::: proof
Substitute $x = \frac pq$ and multiply by $q^n$:

$$
a_n p^n + a_{n-1}p^{n-1}q + \dots + a_1 p q^{n-1} + a_0 q^n = 0.
$$

Every term except the last contains the factor $p$, so $p$ divides $a_0 q^n$. Since $p$ and $q$ have no common factor, neither do $p$ and $q^n$, so $p$ divides $a_0$. In the same way every term except the first contains $q$, so $q$ divides $a_n p^n$, and hence $q$ divides $a_n$.
:::

The theorem gives a finite list of candidates. Testing them, and dividing by each factor found, often solves a cubic or quartic completely.

::: example Solving a cubic {#ex-solve-cubic}
Solve $2x^3 - 3x^2 - 11x + 6 = 0$.
::: solution
**Idea:** list the rational candidates, test them, then factorise.

Any rational root $\frac pq$ has $p \mid 6$ and $q \mid 2$: the candidates are $\pm1, \pm2, \pm3, \pm6, \pm\frac12, \pm\frac32$. Trying them: $P(1) = -6$, $P(-1) = 12$, $P(3) = 54 - 27 - 33 + 6 = 0$. So $x - 3$ is a factor, and comparing coefficients,

$$
2x^3 - 3x^2 - 11x + 6 = (x - 3)(2x^2 + 3x - 2) = (x - 3)(2x - 1)(x + 2).
$$

The roots are $3$, $\frac12$ and $-2$. Check with Vieta: their sum is $\frac32 = -\frac{-3}{2}$ and their product is $-3 = -\frac{6}{2}$.
:::
:::

::: widget plot
f: 2x^3 - 3x^2 - 11x + 6
x: -3, 4
y: -20, 25
points: -2,0; 0.5,0; 3,0
labels: 2x^3 - 3x^2 - 11x + 6
caption: The cubic of [[#ex-solve-cubic]] with its three roots marked. A graph shows roughly where the roots are, which tells you which candidates from the rational root theorem are worth testing first; the theorem and the factor theorem then make the answer exact.
:::

::: remark How many candidates?
The list of candidates can be long — for $12x^3 + \dots + 30$ there are dozens — so prune it before testing. The signs of the coefficients help: if all coefficients are positive, no positive number can be a root. Values already computed help too: by [[#lem-differences]] below, if an integer $r$ were a root, then $r - 1$ would divide $P(r) - P(1) = -P(1)$, which rules out many integer candidates at once. And once one root is found, divide it out and work with the smaller quotient.
:::

::: example A proof of irrationality {#ex-irrational}
Prove that $\sqrt2 + \sqrt3$ is irrational.
::: solution
**Idea:** find a polynomial with integer coefficients that has $\sqrt2 + \sqrt3$ as a root, and check that it has no rational roots.

Let $x = \sqrt2 + \sqrt3$. Then $x^2 = 5 + 2\sqrt6$, so $x^2 - 5 = 2\sqrt6$ and $(x^2 - 5)^2 = 24$, that is,

$$
x^4 - 10x^2 + 1 = 0.
$$

By [[#thm-rational-root]], a rational root of this monic polynomial must be an integer dividing $1$, so $\pm1$. But $1 - 10 + 1 = -8 \ne 0$ (and $-1$ gives the same value). So $x^4 - 10x^2 + 1$ has no rational roots, and $\sqrt2 + \sqrt3$, which is a root, is irrational.
:::
:::

A second divisibility fact is just as useful, and its proof is one line.

::: lemma Differences of values {#lem-differences}
If $P$ has integer coefficients and $a$, $b$ are different integers, then $a - b$ divides $P(a) - P(b)$.
:::

::: proof
$P(a) - P(b) = \sum_k a_k (a^k - b^k)$, and each $a^k - b^k = (a - b)(a^{k-1} + a^{k-2}b + \dots + b^{k-1})$ is a multiple of $a - b$.
:::

::: example An impossible polynomial {#ex-impossible}
Is there a polynomial $P$ with integer coefficients such that $P(1) = 2$ and $P(3) = 5$?
::: solution
**Idea:** [[#lem-differences]] links two values through the difference of the inputs.

If there were, $3 - 1 = 2$ would divide $P(3) - P(1) = 3$, which it does not. So no such polynomial exists. (Without the condition on the coefficients there is one: $P(x) = \frac32 x + \frac12$.)
:::
:::

::: application Polynomials in computing
Because a polynomial of degree $n$ is fixed by $n + 1$ values ([[#thm-at-most-n]]), a message can be stored as the coefficients of a polynomial and sent as *more* than $n + 1$ of its values: any $n + 1$ values that arrive undamaged rebuild the whole polynomial. Error-correcting codes of this kind (Reed–Solomon codes) protect data on QR codes, DVDs and space probes. The same fact is used in secret sharing: a secret is the constant term of a polynomial, each person gets one value, and only a large enough group can reconstruct it.
:::

::: history
The cubic equation was solved in sixteenth-century Italy, and Gerolamo Cardano published the formula in his *Ars Magna* in 1545. François Viète, a French lawyer and mathematician, used letters for known as well as unknown quantities and studied how the roots of an equation are related to its coefficients; the formulas carry his name in its Latin form, Vieta. In 1629 Albert Girard stated the relations between roots and coefficients for equations of any degree and suggested that an equation of degree $n$ has exactly $n$ roots if "impossible" ones are counted too. That statement, the fundamental theorem of algebra, was proved by Carl Friedrich Gauss in his doctoral thesis of 1799.
:::

## Where this leads

Power sums of roots satisfy recurrences, which [[olympiad-algebra-2/recurrences]] solves with the characteristic equation — itself a polynomial. Polynomials whose roots are not real need [[olympiad-algebra-2/complex-numbers-and-roots-of-unity]], where the roots of $x^n - 1$ turn out to be the corners of a regular polygon. Comparing coefficients and counting roots reappear among the strategies of [[olympiad-algebra-2/algebra-problem-solving]]. Divisibility arguments like [[#lem-differences]] belong to number theory: see [[olympiad-number-theory-2/modular-arithmetic]].

::: summary
- The remainder of $P(x)$ on division by $x - a$ is $P(a)$; $x - a$ is a factor exactly when $P(a) = 0$ ([[#thm-remainder]]).
- A non-zero polynomial of degree $n$ has at most $n$ roots, so two polynomials of degree $\le n$ that agree at $n + 1$ points are equal ([[#thm-at-most-n]]).
- For a remainder on division by a polynomial of degree $d$, write it as a general polynomial of degree $< d$ and substitute the roots of the divisor.
- Vieta: the sums of products of the roots, $1, 2, \dots, n$ at a time, are $-\frac{a_{n-1}}{a_n}, \frac{a_{n-2}}{a_n}, \dots, (-1)^n \frac{a_0}{a_n}$ ([[#thm-vieta]]). Any symmetric expression in the roots can be written in terms of them.
- Power sums of roots satisfy the same recurrence as the powers of a single root.
- A rational root $\frac pq$ of an integer polynomial has $p \mid a_0$ and $q \mid a_n$ ([[#thm-rational-root]]); and $a - b$ divides $P(a) - P(b)$ ([[#lem-differences]]).
:::

## Exercises

::: exercise Sum of squares {level=1 check="19"}
The roots of $x^2 - 5x + 3 = 0$ are $\alpha$ and $\beta$. Find $\alpha^2 + \beta^2$.
::: solution
**Idea:** rewrite $\alpha^2 + \beta^2$ with the sum and product. By Vieta $\alpha + \beta = 5$ and $\alpha\beta = 3$, so $\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = 25 - 6 = 19$.
:::
:::

::: exercise A remainder {level=1 check="7"}
Find the remainder when $x^3 - 4x + 7$ is divided by $x - 2$.
::: solution
By the remainder theorem the remainder is $P(2) = 8 - 8 + 7 = 7$.
:::
:::

::: exercise Squares of three roots {level=2 check="-1"}
The roots of $x^3 - 3x^2 + 5x - 1 = 0$ are $p$, $q$, $r$. Find $p^2 + q^2 + r^2$. What does the answer tell you about the roots?
::: solution
**Idea:** symmetric sums from Vieta. Here $p + q + r = 3$ and $pq + qr + rp = 5$, so $p^2 + q^2 + r^2 = 9 - 10 = -1$. A sum of squares of real numbers cannot be negative, so the roots are not all real: one is real and two are non-real.
:::
:::

::: exercise All rational roots {level=2}
Solve $3x^3 - 4x^2 - 5x + 2 = 0$.
::: solution
**Idea:** the rational root theorem gives candidates $\pm1, \pm2, \pm\frac13, \pm\frac23$. Testing, $P(-1) = -3 - 4 + 5 + 2 = 0$, so $x + 1$ is a factor:

$$
3x^3 - 4x^2 - 5x + 2 = (x + 1)(3x^2 - 7x + 2) = (x + 1)(3x - 1)(x - 2).
$$

The roots are $-1$, $\frac13$ and $2$. Check: their sum is $\frac43 = -\frac{-4}{3}$ and their product is $-\frac23 = -\frac{2}{3}$, as Vieta says.
:::
:::

::: exercise Powers of two {level=2 check="15"}
A polynomial $P$ of degree at most $3$ has $P(0) = 1$, $P(1) = 2$, $P(2) = 4$ and $P(3) = 8$. Find $P(4)$.
::: hint
The binomial coefficient $\binom{x}{k} = \frac{x(x-1)\cdots(x-k+1)}{k!}$ is a polynomial in $x$ of degree $k$, and $2^m = \binom m0 + \binom m1 + \dots + \binom mm$.
:::
::: solution
**Idea:** guess a polynomial with the right values, then use uniqueness ([[#thm-at-most-n]]).

Let $Q(x) = \binom x0 + \binom x1 + \binom x2 + \binom x3$, a polynomial of degree $3$. For $m = 0, 1, 2, 3$, $\binom mk = 0$ when $k > m$, so $Q(m) = \binom m0 + \dots + \binom mm = 2^m$. So $P$ and $Q$ agree at four points and have degree at most $3$; hence $P = Q$, and

$$
P(4) = \binom40 + \binom41 + \binom42 + \binom43 = 1 + 4 + 6 + 4 = 15.
$$

Not $16$: the polynomial imitates $2^x$ only at the four given points.
:::
:::

::: exercise Roots in arithmetic progression {level=2 check="11"}
The roots of $x^3 - 6x^2 + kx - 6 = 0$ form an arithmetic progression. Find $k$.
::: solution
**Idea:** write the roots as $m - d$, $m$, $m + d$ and use the sum.

Their sum is $3m = 6$, so $m = 2$ is a root: $8 - 24 + 2k - 6 = 0$, giving $k = 11$. Check: $x^3 - 6x^2 + 11x - 6 = (x - 1)(x - 2)(x - 3)$, with roots $1, 2, 3$ in arithmetic progression.
:::
:::

::: exercise Odd values {level=3}
$P$ has integer coefficients, and $P(0)$ and $P(1)$ are both odd. Prove that $P$ has no integer roots.
::: hint
Every integer $n$ is even or odd. Compare $P(n)$ with $P(0)$ or $P(1)$ using [[#lem-differences]].
:::
::: solution
**Idea:** the parity of $P(n)$ depends only on the parity of $n$.

Let $n$ be an integer. If $n$ is even, then $n - 0$ divides $P(n) - P(0)$ by [[#lem-differences]] (for $n = 0$ there is nothing to prove), so $P(n) - P(0)$ is even, and $P(n)$ has the same parity as $P(0)$: odd. If $n$ is odd, then $n - 1$ is even and divides $P(n) - P(1)$ (for $n = 1$ again nothing to prove), so $P(n)$ is odd like $P(1)$. Either way $P(n)$ is odd, so $P(n) \ne 0$.
:::
:::

::: exercise Integer roots {level=3 check="16"}
Find all integers $a$ for which $x^2 + ax + 2a = 0$ has two integer roots (possibly equal). Give the sum of all such $a$.
::: hint
If the roots are $r$ and $s$, then $r + s = -a$ and $rs = 2a$. Eliminate $a$ and factorise.
:::
::: solution
**Idea:** eliminate the parameter with Vieta, then factorise the resulting equation in integers.

With integer roots $r$, $s$: $r + s = -a$ and $rs = 2a = -2(r + s)$, so $rs + 2r + 2s = 0$ and, adding $4$ to both sides,

$$
(r + 2)(s + 2) = 4.
$$

The factor pairs of $4$ are $(1, 4), (2, 2), (4, 1), (-1, -4), (-2, -2), (-4, -1)$, giving $\{r, s\} = \{-1, 2\}, \{0, 0\}, \{-3, -6\}, \{-4, -4\}$ and $a = -(r + s) = -1, 0, 9, 8$. Check: $x^2 - x - 2 = (x - 2)(x + 1)$, $x^2$, $x^2 + 9x + 18 = (x + 3)(x + 6)$, $x^2 + 8x + 16 = (x + 4)^2$. The values are $a \in \{-1, 0, 8, 9\}$, with sum $16$.
:::
:::

::: exercise Fifth powers of roots {level=3 check="5"}
The roots of $x^3 - x - 1 = 0$ are $p$, $q$, $r$. Find $p^5 + q^5 + r^5$.
::: hint
Each root satisfies $x^3 = x + 1$, so $x^n = x^{n-2} + x^{n-3}$. Let $s_n = p^n + q^n + r^n$.
:::
::: solution
**Idea:** power sums satisfy the same recurrence as the powers.

Multiplying $x^3 = x + 1$ by $x^{n-3}$ gives $x^n = x^{n-2} + x^{n-3}$ for each root; adding over the three roots, $s_n = s_{n-2} + s_{n-3}$. The starting values come from Vieta ($p + q + r = 0$, $pq + qr + rp = -1$): $s_0 = 3$, $s_1 = 0$, $s_2 = 0^2 - 2(-1) = 2$. Then

$$
s_3 = s_1 + s_0 = 3, \qquad s_4 = s_2 + s_1 = 2, \qquad s_5 = s_3 + s_2 = 5.
$$

So $p^5 + q^5 + r^5 = 5$.
:::
:::

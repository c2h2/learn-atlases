A rectangle has whole-number sides, and its area (in square centimetres) is equal to its perimeter (in centimetres). What can its sides be? If the sides are $x$ and $y$, we need $xy = 2x + 2y$. With real numbers there are infinitely many answers — choose any $x > 2$ and solve for $y$. With whole numbers there are only three: $3 \times 6$, $4 \times 4$ and $6 \times 3$. How can we be sure we have found them all?

The trick is to rewrite the equation as a product: $xy - 2x - 2y + 4 = 4$, that is,

$$
(x - 2)(y - 2) = 4.
$$

Now $x - 2$ and $y - 2$ are integers whose product is $4$, and $4$ has only a few factorisations. That is the main idea of this chapter: an equation whose unknowns must be whole numbers often becomes easy once it is written as **product $=$ fixed number**. We also learn two other tools — bounding the unknowns, and looking at remainders — and how to combine all three.

## Equations in integers

::: definition Diophantine equation {#def-diophantine}
An equation in which the unknowns are required to be integers (or positive integers) is called a **Diophantine equation**. To **solve** it means to find *all* its solutions and to prove that there are no others.
:::

The second sentence matters. "I found $3 \times 6$ and $4 \times 4$" is not a solution of the rectangle problem; a solution must explain why nothing else works. In [[olympiad-number-theory-1/gcd-and-euclid]] we solved the linear equations $ax + by = c$ completely. Here we turn to equations with products and squares.

The basic fact behind the factorising method is that a non-zero integer can be split into two factors in only finitely many ways.

::: theorem Finitely many factor pairs {#thm-factor-pairs}
Let $N \neq 0$ be an integer. The pairs of integers $(u, v)$ with $uv = N$ are exactly the pairs $(d, N/d)$ where $d$ runs through the positive and negative divisors of $N$. If $N > 0$, there are $d(N)$ pairs of positive integers and $2d(N)$ pairs of integers in total.
:::

::: proof
If $uv = N$, then $u \neq 0$ and $u \mid N$, and $v = N/u$ is determined by $u$. Conversely each divisor $d$ of $N$ (positive or negative) gives the pair $(d, N/d)$. For $N > 0$, positive pairs correspond to the $d(N)$ positive divisors ([[olympiad-number-theory-1/primes-and-divisors]]), and for each positive pair $(d, N/d)$ there is exactly one negative pair $(-d, -N/d)$, giving $2d(N)$ in all.
:::

## Factorising: product equals a constant

To turn an equation like $xy = 2x + 2y$ into a product, add the right constant to both sides — much like completing the square.

::: theorem The rectangle trick {#thm-rectangle}
For all numbers $x$, $y$, $a$, $b$, $c$:

$$
xy + ax + by = c \iff (x + b)(y + a) = c + ab.
$$ {#eq-rectangle}
:::

::: proof
Expand: $(x + b)(y + a) = xy + ax + by + ab$. So $(x + b)(y + a) = c + ab$ exactly when $xy + ax + by + ab = c + ab$, that is, when $xy + ax + by = c$.
:::

The name comes from the picture: $(x + b)(y + a)$ is the area of an $(x + b) \times (y + a)$ rectangle, cut into an $x \times y$ part, two strips $ax$ and $by$, and a corner $ab$. The corner is the constant we add.

::: example Area equals perimeter {#ex-rectangle}
Find all rectangles with whole-number sides whose area equals their perimeter.
::: solution
**Idea:** move everything to one side and use [[#eq-rectangle]] with $a = b = -2$.

$xy = 2x + 2y$ becomes $xy - 2x - 2y = 0$, so $(x - 2)(y - 2) = 0 + 4 = 4$.

Since $x, y \ge 1$, the factors satisfy $x - 2 \ge -1$ and $y - 2 \ge -1$. The factor pairs of $4$ are $(1, 4), (2, 2), (4, 1)$ and $(-1, -4), (-2, -2), (-4, -1)$ ([[#thm-factor-pairs]]). The negative pairs all contain a number below $-1$, so they are impossible. The positive pairs give

$$
(x, y) = (3, 6),\ (4, 4),\ (6, 3).
$$

Check: $3 \cdot 6 = 18 = 2(3 + 6)$ and $4 \cdot 4 = 16 = 2(4 + 4)$.
:::
:::

::: widget plot
f: 2x/(x - 2)
x: 2.2, 12
y: 0, 12
points: 3,6; 4,4; 6,3
caption: The real solutions of $xy = 2x + 2y$ with $x > 2$ form the curve $y = \dfrac{2x}{x - 2}$, a hyperbola. Only three of its points have whole-number coordinates, marked here. As $x$ grows, $y$ approaches $2$ from above, so for $x > 6$ the value of $y$ lies strictly between $2$ and $3$ and cannot be a whole number.
:::

::: example Unit fractions {#ex-unit-fractions}
In how many ways can $\frac{1}{6}$ be written as $\frac{1}{x} + \frac{1}{y}$ with positive integers $x$ and $y$? (Count $(x, y)$ and $(y, x)$ separately when $x \neq y$.)
::: solution
**Idea:** clear the fractions, then factorise.

Multiplying $\frac1x + \frac1y = \frac16$ by $6xy$ gives $6y + 6x = xy$, that is, $xy - 6x - 6y = 0$, and by [[#eq-rectangle]]

$$
(x - 6)(y - 6) = 36.
$$

Since $\frac{1}{x} < \frac{1}{6}$, we have $x > 6$, and likewise $y > 6$, so both factors are positive. Each positive divisor $d$ of $36$ gives one solution $x = 6 + d$, $y = 6 + 36/d$. As $36 = 2^2 \cdot 3^2$ has $d(36) = 3 \cdot 3 = 9$ divisors, there are **$9$ solutions**:

$$
(7, 42),\ (8, 24),\ (9, 18),\ (10, 15),\ (12, 12),\ (15, 10),\ (18, 9),\ (24, 8),\ (42, 7).
$$
:::
:::

::: warning Do not forget negative factors
When the unknowns are integers (not only positive integers), the factors may be negative, and every negative factor pair must be checked too. For instance $(x - 2)(y - 2) = 4$ in *integers* also has the solutions $(1, -2)$, $(0, 0)$ and $(-2, 1)$, from the pairs $(-1, -4)$, $(-2, -2)$, $(-4, -1)$. Always say which range the unknowns have, and use it to rule pairs in or out, as in [[#ex-rectangle]].
:::

## Differences of squares and powers

The other factorisation that appears constantly is $m^2 - n^2 = (m - n)(m + n)$. Combined with parity ([[olympiad-number-theory-1/parity-and-squares]]: the two factors have the same parity) it cuts the cases down quickly.

::: example When is n² + 20 a square? {#ex-plus-20}
Find all positive integers $n$ for which $n^2 + 20$ is a perfect square.
::: solution
**Idea:** set $n^2 + 20 = m^2$ and factorise the difference of squares.

$m^2 - n^2 = 20$ with $m > n \ge 1$, so $(m - n)(m + n) = 20$ with $0 < m - n < m + n$. The two factors have the same parity, and their product $20$ is even, so both are even. The factor pairs of $20$ with both factors even and the first smaller are only $(2, 10)$. Then $m - n = 2$, $m + n = 10$, so $m = 6$, $n = 4$. Check: $16 + 20 = 36 = 6^2$. The only answer is $n = 4$.
:::
:::

When one side is a power of a prime, the factors must be powers of that prime too — by unique factorisation, each factor can only contain that prime.

::: example Powers of two {#ex-powers-of-2}
Find all positive integers $x$ and $y$ with $2^x + 1 = y^2$.
::: solution
**Idea:** $y^2 - 1$ factorises, and the factors must be powers of $2$ that differ by $2$.

$2^x = y^2 - 1 = (y - 1)(y + 1)$. Both factors are positive (as $2^x \ge 2$, $y \ge 2$) and divide $2^x$, so by unique factorisation each is a power of $2$: $y - 1 = 2^s$, $y + 1 = 2^t$ with $s < t$. Their difference is $2^t - 2^s = 2$. If $s \ge 2$, the left side is a multiple of $4$, impossible; $s = 0$ gives $2^t = 3$, impossible. So $s = 1$, $2^t = 4$, and $y - 1 = 2$, $y + 1 = 4$: $y = 3$, $2^x = 8$, $x = 3$. The only solution is $(x, y) = (3, 3)$: $2^3 + 1 = 9 = 3^2$.
:::
:::

::: quiz
How many pairs of positive integers $(m, n)$ satisfy $m^2 - n^2 = 45$?
- [ ] $1$
- [ ] $2$
- [x] $3$
- [ ] $6$
::: solution
$(m - n)(m + n) = 45$ with $0 < m - n < m + n$: the pairs are $(1, 45)$, $(3, 15)$, $(5, 9)$, all odd, as they must be. They give $(m, n) = (23, 22)$, $(9, 6)$, $(7, 2)$. So there are $3$ pairs.
:::
:::

## Bounding: making the search finite

Sometimes no factorisation is in sight, but **inequalities** limit the unknowns to a few values, which can then be checked one by one. A good first step is to order the unknowns, which is allowed when the equation is symmetric.

::: example Three unit fractions {#ex-three-fractions}
Find all positive integers $x \le y \le z$ with $\dfrac{1}{x} + \dfrac{1}{y} + \dfrac{1}{z} = 1$.
::: solution
**Idea:** the smallest unknown carries the largest fraction, so it cannot be too large.

Since $x \le y \le z$, $\frac1x \ge \frac1y \ge \frac1z$, so $1 = \frac1x + \frac1y + \frac1z \le \frac3x$, giving $x \le 3$. Also $x \ge 2$, because $\frac1x < 1$.

- $x = 2$: $\frac1y + \frac1z = \frac12$, with $y \le z$. Then $\frac12 \le \frac2y$, so $y \le 4$, and $y > 2$. $y = 3$ gives $\frac1z = \frac16$, $z = 6$; $y = 4$ gives $z = 4$.
- $x = 3$: $\frac1y + \frac1z = \frac23$ with $3 \le y \le z$, so $\frac23 \le \frac2y$, $y \le 3$. Then $y = 3$, $z = 3$.

The solutions are $(2, 3, 6)$, $(2, 4, 4)$ and $(3, 3, 3)$ (and their rearrangements if order is not required).
:::
:::

::: intuition Why ordering helps
Ordering $x \le y \le z$ does not lose any solutions of a symmetric equation — every solution can be rearranged into this order — but it gives free inequalities. In [[#ex-three-fractions]] it turned "three unknowns, infinitely many possibilities" into a list of five small cases.
:::

## Using remainders

The third tool proves that an equation has **no** solutions, or that its solutions are special, by working modulo a well-chosen number.

::: theorem Reduction modulo n {#thm-reduction}
If integers $x_1, \dots, x_k$ satisfy a polynomial equation with integer coefficients, then they satisfy the same equation modulo every $n \ge 2$. Consequently, if the congruence has no solution modulo some $n$, the equation has no integer solution.
:::

::: proof
If $P(x_1, \dots, x_k) = Q(x_1, \dots, x_k)$, then the difference is $0$, which is divisible by every $n$, so $P \equiv Q \pmod n$. Since congruences respect $+$ and $\times$ ([[olympiad-number-theory-1/congruences]]), the values modulo $n$ depend only on the remainders of $x_1, \dots, x_k$, so only finitely many cases need checking. If none of them works, the equation cannot hold.
:::

The art is in choosing the modulus. Good choices: $3$, $4$ or $8$ when there are squares ([[olympiad-number-theory-1/parity-and-squares]]); $9$ or $7$ when there are cubes; $10$ when last digits are involved; a number that makes some terms vanish.

::: example Sums of factorials {#ex-factorials}
Find all positive integers $n$ for which $1! + 2! + \dots + n!$ is a perfect square.
::: solution
**Idea:** from $5!$ on, every factorial ends in $0$, so the last digit of the sum is fixed — and it is not a possible last digit of a square.

$n = 1$: $1 = 1^2$. $n = 2$: $3$, not a square. $n = 3$: $9 = 3^2$. $n = 4$: $33$, not a square.

For $n \ge 5$: each $k!$ with $k \ge 5$ contains the factors $2$ and $5$, so it is $\equiv 0 \pmod{10}$. Hence $1! + \dots + n! \equiv 33 \equiv 3 \pmod{10}$: the sum ends in $3$. A square ends in $0, 1, 4, 5, 6$ or $9$, never $3$. So the answers are $n = 1$ and $n = 3$.
:::
:::

::: example Choosing the modulus {#ex-mod-choice}
Show that $x^2 - 3y^2 = 2$ and $x^2 + y^2 = 4z + 3$ have no integer solutions.
::: solution
**Idea:** pick the modulus that makes a term disappear.

For $x^2 - 3y^2 = 2$, work modulo $3$: the term $3y^2$ vanishes, leaving $x^2 \equiv 2 \pmod 3$. But squares are $\equiv 0$ or $1 \pmod 3$. No solutions.

For $x^2 + y^2 = 4z + 3$, work modulo $4$: the right side is $\equiv 3$, while $x^2 + y^2 \equiv 0, 1$ or $2$. No solutions.
:::
:::

::: remark Three tools together
Real problems often need all three tools: a remainder argument to cut down the cases, a factorisation to reduce to finitely many possibilities, and bounding to finish. When you meet a new equation, ask in turn: *Can I factorise? Can I bound? What happens modulo $2$, $3$, $4$, $8$, $9$?*
:::

::: history
Diophantus of Alexandria, probably in the third century AD, wrote the *Arithmetica*, a collection of problems asking for rational solutions of equations; equations in integers are named after him. In the margin of his copy of the *Arithmetica*, Pierre de Fermat wrote around 1637 that $x^n + y^n = z^n$ has no solutions in positive integers when $n > 2$, and that he had a marvellous proof which the margin was too small to contain. For $n = 4$ Fermat's own method of infinite descent gives a proof; the general statement, "Fermat's Last Theorem", was finally proved by Andrew Wiles in 1994, with a key step completed jointly with Richard Taylor. In 1900 David Hilbert asked for a general method to decide whether any Diophantine equation has a solution; in 1970 Yuri Matiyasevich completed the proof that no such method can exist.
:::

## Where this leads

Equations in integers are a central theme of the second number theory course: [[olympiad-number-theory-2/diophantine-equations]] treats Pell's equation, Pythagorean triples and infinite descent, and [[olympiad-number-theory-2/nt-problem-solving]] combines all the tools of both courses on full competition problems.

::: summary
- A Diophantine equation asks for integer solutions; solving it means finding **all** solutions and proving there are no others ([[#def-diophantine]]).
- Rewrite as **product $=$ constant**: $xy + ax + by = c \iff (x + b)(y + a) = c + ab$ ([[#thm-rectangle]]); a non-zero constant has finitely many factor pairs ([[#thm-factor-pairs]]).
- Check negative factor pairs too, unless the range of the unknowns rules them out.
- $m^2 - n^2 = (m-n)(m+n)$ with both factors of the same parity; if a product is a power of a prime, every factor is a power of that prime.
- Order the unknowns of a symmetric equation and use inequalities to bound them.
- An equation with no solution modulo some $n$ has no integer solution ([[#thm-reduction]]); choose $n$ to make terms vanish or to use the remainders of squares.
:::

## Exercises

::: exercise A difference of squares {level=1 check="2"}
How many pairs of positive integers $(x, y)$ satisfy $x^2 - y^2 = 15$?
::: solution
$(x - y)(x + y) = 15$ with $0 < x - y < x + y$: the pairs are $(1, 15)$ and $(3, 5)$, giving $(x, y) = (8, 7)$ and $(4, 1)$. There are $2$ pairs.
:::
:::

::: exercise No solutions modulo 3 {level=1}
Prove that $x^2 = 3y + 2$ has no integer solutions.
::: solution
Modulo $3$ the equation says $x^2 \equiv 2$. Squares are $\equiv 0$ or $1 \pmod 3$, so by [[#thm-reduction]] there are no solutions.
:::
:::

::: exercise Product and sum {level=2 check="4"}
How many pairs of positive integers $(x, y)$ satisfy $xy = 2x + 3y$?
::: hint
Use [[#thm-rectangle]]: $xy - 2x - 3y = 0$.
:::
::: solution
**Idea:** the rectangle trick, then use the ranges of the factors.

$xy - 2x - 3y = 0$ becomes $(x - 3)(y - 2) = 6$. Since $x, y \ge 1$, $x - 3 \ge -2$ and $y - 2 \ge -1$. The negative factor pairs of $6$ are $(-1,-6)$, $(-2,-3)$, $(-3,-2)$, $(-6,-1)$, and each has $x - 3 < -2$ or $y - 2 < -1$, so none is allowed. The positive pairs $(1, 6), (2, 3), (3, 2), (6, 1)$ give $(4, 8), (5, 5), (6, 4), (9, 3)$. There are $4$ pairs.
:::
:::

::: exercise Unit fractions again {level=2 check="15"}
How many ordered pairs of positive integers $(x, y)$ satisfy $\dfrac{1}{x} + \dfrac{1}{y} = \dfrac{1}{12}$?
::: solution
**Idea:** as in [[#ex-unit-fractions]]. The equation becomes $(x - 12)(y - 12) = 144$ with both factors positive (since $x, y > 12$). So the solutions correspond to the positive divisors of $144 = 2^4\cdot 3^2$, of which there are $5 \cdot 3 = 15$.
:::
:::

::: exercise An integer fraction {level=2 check="6"}
For how many integers $n$ is $\dfrac{n + 7}{n - 2}$ an integer?
::: hint
$\dfrac{n+7}{n-2} = 1 + \dfrac{9}{n - 2}$.
:::
::: solution
**Idea:** split off the whole part, leaving a constant over a variable.

$\dfrac{n + 7}{n - 2} = \dfrac{(n - 2) + 9}{n - 2} = 1 + \dfrac{9}{n-2}$, which is an integer exactly when $n - 2$ divides $9$: $n - 2 \in \{\pm 1, \pm 3, \pm 9\}$. So $n \in \{3, 1, 5, -1, 11, -7\}$: $6$ integers.
:::
:::

::: exercise A square plus a bit {level=2}
Find all positive integers $x$, $y$ with $x^2 = y^2 + 2y + 13$.
::: hint
Complete the square on the right: $y^2 + 2y + 13 = (y + 1)^2 + 12$.
:::
::: solution
**Idea:** complete the square, then factorise a difference of squares.

$x^2 - (y + 1)^2 = 12$, so $(x - y - 1)(x + y + 1) = 12$. The second factor is positive, so the first is too, and it is smaller. Both factors have the same parity and their product is even, so both are even: the only such pair is $(2, 6)$. Then $x - y - 1 = 2$, $x + y + 1 = 6$, so $x = 4$, $y = 1$. Check: $16 = 1 + 2 + 13$. The only solution is $(4, 1)$.
:::
:::

::: exercise A prime puzzle {level=3 check="3"}
Find all primes $p$ for which $p^2 + 2$ is also prime.
::: hint
Look at $p^2 + 2$ modulo $3$.
:::
::: solution
**Idea:** squares modulo $3$. If $p \neq 3$, then $3 \nmid p$, so $p^2 \equiv 1 \pmod 3$ and $p^2 + 2 \equiv 0 \pmod 3$. Since $p^2 + 2 > 3$, it is a multiple of $3$ greater than $3$, hence not prime. For $p = 3$: $p^2 + 2 = 11$, prime. The only answer is $p = 3$.
:::
:::

::: exercise Powers of 2 and 3 {level=3}
Find all positive integers $x$, $y$ with $2^x - 3^y = 1$.
::: hint
Look modulo $3$ to show that $x$ is even, then factorise $2^x - 1$.
:::
::: solution
**Idea:** remainders first, then a factorisation into two powers of $3$ that differ by $2$.

Modulo $3$: $2^x = 3^y + 1 \equiv 1$. Since $2 \equiv -1 \pmod 3$, $2^x \equiv (-1)^x$, which is $1$ only when $x$ is even. Write $x = 2k$. Then

$$
3^y = 2^{2k} - 1 = (2^k - 1)(2^k + 1).
$$

Both factors are positive divisors of $3^y$, so both are powers of $3$, and they differ by $2$. Two powers of $3$ that differ by $2$ must be $1$ and $3$ (if both were at least $3$, both would be multiples of $3$, and so would their difference $2$). So $2^k - 1 = 1$, $k = 1$, $x = 2$, and $3^y = 3$, $y = 1$. The only solution is $(x, y) = (2, 1)$: $4 - 3 = 1$.
:::
:::

::: exercise Twice the perimeter {level=3}
A rectangle with whole-number sides has area equal to *twice* its perimeter. Find all possibilities.
::: solution
**Idea:** the rectangle trick, now with a larger constant.

$xy = 2 \cdot 2(x + y) = 4x + 4y$, so $(x - 4)(y - 4) = 16$. Since $x, y \ge 1$, each factor is at least $-3$; a negative pair with product $16$ would need a factor of size at least $4$, so both factors are positive. The divisors of $16$ are $1, 2, 4, 8, 16$, giving

$$
(x, y) = (5, 20),\ (6, 12),\ (8, 8),\ (12, 6),\ (20, 5).
$$

Check: $6 \cdot 12 = 72 = 2 \cdot 2(6 + 12) = 72$.
:::
:::

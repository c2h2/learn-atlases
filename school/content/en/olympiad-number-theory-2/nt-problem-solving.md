An olympiad number theory problem rarely says which theorem to use. "Find all primes $p$ such that $2^p + p^2$ is prime." "Prove that $n$ never divides $2^n - 1$ for $n > 1$." "Find all positive integers $x, y$ with $2^x + 1 = 3^y$." Each of these takes a few lines once the right idea is found, and none of them can be done by calculation alone. The skill is in finding the idea.

This chapter is about that skill. We meet only one small new result — the tools are the ones from this course and from [[olympiad-number-theory-1]] — but we look at how strong solvers choose a tool. Each section describes one strategy and shows it at work on two or three problems: **experiment first**, **choose the modulus**, **the smallest prime divisor**, **size against divisibility**, **Vieta jumping**, and **construction**. At the end there is a checklist to run through when you are stuck.

## Experiment first

Before trying to prove anything, compute small cases. They show what the answer is likely to be, and often *why*: a pattern in the remainders suggests the modulus to use.

::: example 2ᵖ + p² {#ex-2p-p2}
Find all primes $p$ for which $2^p + p^2$ is prime.
::: solution
**Experiment.** $p = 2$: $4 + 4 = 8$, not prime. $p = 3$: $8 + 9 = 17$, prime. $p = 5$: $32 + 25 = 57 = 3 \cdot 19$. $p = 7$: $128 + 49 = 177 = 3 \cdot 59$. $p = 11$: $2048 + 121 = 2169 = 3 \cdot 723$. The factor $3$ keeps appearing — so work modulo $3$.

**Proof.** Let $p > 3$. Then $3 \nmid p$, so $p^2 \equiv 1 \pmod 3$ ([[olympiad-number-theory-1/parity-and-squares]]). Also $p$ is odd and $2 \equiv -1$, so $2^p \equiv -1 \pmod 3$. Hence $2^p + p^2 \equiv 0 \pmod 3$, and since $2^p + p^2 > 3$, it is not prime. Together with the small cases, the only answer is $p = 3$.
:::
:::

::: example A prime triple {#ex-prime-triple}
Find all primes $p$ for which $p$, $p + 10$ and $p + 14$ are all prime.
::: solution
**Experiment.** $p = 3$: $3, 13, 17$ — all prime. $p = 7$: $17$ and $21$ — no. $p = 13$: $23$ and $27$ — no. The failures are multiples of $3$.

**Proof.** Modulo $3$, the three numbers are $p$, $p + 1$, $p + 2$ (since $10 \equiv 1$ and $14 \equiv 2$), which cover all three remainders. So one of them is divisible by $3$; being prime, it must equal $3$. As $p + 10$ and $p + 14$ are larger than $3$, it must be $p = 3$, and this works.
:::
:::

::: remark What the experiment is for
In both problems the small cases did two jobs: they produced the answer ($p = 3$) and they pointed to the proof (the recurring factor $3$). A good habit: compute until you see a pattern, then ask *why* the pattern holds — the "why" is usually the proof.
:::

## Choose the modulus

When an equation has no solutions, or only a few, a well-chosen modulus often shows it. The art is the choice:

- squares: work modulo $3$, $4$, $5$, $8$, or a prime $p$ for which the other side is a non-residue ([[olympiad-number-theory-2/quadratic-residues]]);
- cubes: modulo $7$ or $9$, where cubes are only $0$ and $\pm 1$;
- an exponential $a^n$: a modulus in which $a$ has a small order, so that $a^n$ takes few values ([[olympiad-number-theory-2/fermat-and-euler#thm-order]]);
- a term you want to remove: a modulus that divides it.

::: example Three cubes {#ex-cubes}
Prove that $x^3 + y^3 + z^3 = 2030$ has no integer solutions.
::: solution
**Idea:** cubes take only three values modulo $9$, so sums of three cubes miss some remainders.

Modulo $9$, $x \equiv 0, \pm 1, \pm 2, \pm 3, \pm 4$ gives $x^3 \equiv 0, \pm 1, \pm 8, \pm 27, \pm 64$, that is, $0, \pm 1, \mp 1, 0, \pm 1$. So every cube is $\equiv 0, 1$ or $-1 \pmod 9$. A sum of three of them lies between $-3$ and $3$, so it is $\equiv 0, \pm 1, \pm 2, \pm 3$ — never $\pm 4$. But $2030 = 225 \cdot 9 + 5 \equiv 5 \equiv -4 \pmod 9$. So there are no solutions.

(Modulo $7$ cubes are also $0, \pm 1$, but there sums of three cubes reach every remainder, so $7$ would not have worked. Part of the art is trying a second modulus when the first one fails.)
:::
:::

::: example 3ˣ − 2ʸ = 1 {#ex-3x-2y}
Find all positive integers $x, y$ with $3^x - 2^y = 1$.
::: solution
**Idea:** modulo $4$ decides the parity of $x$; then a difference of squares finishes.

If $y = 1$: $3^x = 3$, so $x = 1$. Let $y \ge 2$. Then $3^x = 2^y + 1 \equiv 1 \pmod 4$. Since $3 \equiv -1 \pmod 4$, $3^x \equiv (-1)^x$, so $x$ is even, $x = 2k$. Now

$$
2^y = 3^{2k} - 1 = (3^k - 1)(3^k + 1).
$$

Both factors are powers of $2$ (unique factorisation) and they differ by $2$, so they are $2$ and $4$. Hence $3^k = 3$, $k = 1$, $x = 2$, and $2^y = 8$, $y = 3$. The solutions are $(x, y) = (1, 1)$ and $(2, 3)$: $3 - 2 = 1$ and $9 - 8 = 1$.
:::
:::

::: quiz
To prove that $x^2 = 5y^2 + 3$ has no integer solutions, which modulus works at once?
- [ ] $2$
- [ ] $3$
- [ ] $4$
- [x] $5$
::: solution
Modulo $5$ the equation says $x^2 \equiv 3$, but squares modulo $5$ are only $0, 1, 4$: no solutions. The other moduli allow some remainders: modulo $2$ and modulo $4$, $x$ even and $y$ odd gives $0 \equiv 5 + 3 = 8 \equiv 0$; modulo $3$, $x \equiv y \equiv 0$ gives $0 \equiv 3 \equiv 0$. So they cannot rule the equation out.
:::
:::

## The smallest prime divisor

Problems of the form "$n$ divides $a^n - 1$" or "$n$ divides $a^n + 1$" mix the number $n$ with the exponent $n$. The standard trick is to look at the **smallest prime divisor** $p$ of $n$: the order of $a$ modulo $p$ divides $p - 1$, and $p - 1$ has no prime factor in common with $n$, because every prime factor of $n$ is at least $p$. One small result helps with such problems.

::: theorem GCD of powers minus one {#thm-gcd-powers}
For integers $a \ge 2$ and $m, n \ge 1$,

$$
\gcd(a^m - 1,\ a^n - 1) = a^{\gcd(m, n)} - 1.
$$
:::

::: proof
**Idea:** Euclid's algorithm on the numbers runs in step with Euclid's algorithm on the exponents.

Let $m > n$. Then $a^m - 1 - a^{m-n}(a^n - 1) = a^{m-n} - 1$, so any common divisor of $a^m - 1$ and $a^n - 1$ divides $a^{m-n} - 1$, and conversely. Hence

$$
\gcd(a^m - 1, a^n - 1) = \gcd(a^{m-n} - 1, a^n - 1).
$$

This is the subtraction step of Euclid's algorithm ([[olympiad-number-theory-1/gcd-and-euclid]]) applied to the exponents $(m, n) \to (m - n, n)$. Repeating it until the exponents are equal, they end at $\gcd(m, n)$, and $\gcd(a^g - 1, a^g - 1) = a^g - 1$ with $g = \gcd(m, n)$. (If $m = n$ there is nothing to do.)
:::

For example $\gcd(2^{60} - 1, 2^{84} - 1) = 2^{12} - 1 = 4095$. The same argument modulo a prime gives the order version: if $a^m \equiv 1$ and $a^n \equiv 1 \pmod p$, then $a^{\gcd(m, n)} \equiv 1$.

::: lemma The smallest prime divisor {#lem-smallest}
Let $n > 1$, let $p$ be the smallest prime divisor of $n$, and let $a$ be an integer with $p \nmid a$. If $a^n \equiv 1 \pmod p$, then $a \equiv 1 \pmod p$.
:::

::: proof
Let $d = \ord_p(a)$. Since $a^n \equiv 1$ and $a^{p-1} \equiv 1$ (Fermat), $d$ divides both $n$ and $p - 1$ ([[olympiad-number-theory-2/fermat-and-euler#thm-order]]). Every prime factor of $n$ is at least $p$, and every prime factor of $p - 1$ is less than $p$, so $\gcd(n, p - 1) = 1$. Hence $d = 1$, that is, $a \equiv 1 \pmod p$.
:::

::: example n never divides 2ⁿ − 1 {#ex-n-2n}
Prove that $n \nmid 2^n - 1$ for every integer $n > 1$.
::: solution
**Idea:** let $p$ be the smallest prime divisor of $n$ and look at the order of $2$ modulo $p$.

Suppose $n > 1$ and $n \mid 2^n - 1$. Then $n$ is odd, so its smallest prime divisor $p$ is odd, and $p \nmid 2$. From $2^n \equiv 1 \pmod p$, [[#lem-smallest]] gives $2 \equiv 1 \pmod p$, so $p \mid 1$ — impossible. So no $n > 1$ works.
:::
:::

::: widget sequence
a: mod(2^n - 1, n)
N: 40
start: 1
caption: The remainder of $2^n - 1$ on division by $n$, for $n = 1, \dots, 40$. It is $0$ only at $n = 1$, as [[#ex-n-2n]] proves. For prime $n$ the remainder is always $1$ — that is Fermat's theorem in the form $2^n \equiv 2$.
:::

::: example Prime divisors of 2ᵖ + 1 {#ex-2p-plus-1}
Let $p > 3$ be prime. Prove that every prime divisor $q$ of $2^p + 1$ is either $3$ or $\equiv 1 \pmod{2p}$. Check this for $2^7 + 1 = 129 = 3 \cdot 43$.
::: solution
**Idea:** pin down the order of $2$ modulo $q$ from $2^p \equiv -1$.

$q$ is odd, and $2^p \equiv -1 \pmod q$, so $2^{2p} \equiv 1$. Thus $d = \ord_q(2)$ divides $2p$, so $d \in \{1, 2, p, 2p\}$. $d = 1$ is impossible; $d = p$ would give $2^p \equiv 1$, so $-1 \equiv 1$ and $q = 2$, impossible. If $d = 2$, then $q \mid 2^2 - 1 = 3$, so $q = 3$. Otherwise $d = 2p$, and $2p \mid q - 1$ by Fermat.

For $p = 7$: $43 = 3 \cdot 14 + 1$. Similarly $2^{11} + 1 = 3 \cdot 683$ with $683 = 31 \cdot 22 + 1$.
:::
:::

## Size against divisibility

Divisibility gives inequalities: if $a \mid b$ and $b \neq 0$, then $\lvert a \rvert \le \lvert b \rvert$. And the exact power of a prime in a number (from LTE, [[olympiad-number-theory-2/prime-powers]]) usually grows like a logarithm, much more slowly than the number itself. Playing these against each other leaves only small cases.

::: example A divisibility of polynomials {#ex-n2-plus-2}
Find all positive integers $n$ such that $n^2 + 2$ divides $n^4 + 5$.
::: solution
**Idea:** divide the polynomials; the remainder is a constant, which the divisor must divide — and a large divisor cannot divide a small constant.

$n^4 + 5 = (n^2 + 2)(n^2 - 2) + 9$. So $n^2 + 2 \mid n^4 + 5$ if and only if $n^2 + 2 \mid 9$. The divisors of $9$ are $1, 3, 9$, and $n^2 + 2 \ge 3$, so $n^2 + 2 = 3$ or $9$: $n^2 = 1$ or $7$. Only $n = 1$ works. Check: $3 \mid 6$.
:::
:::

::: example 2ˣ + 1 = 3ʸ {#ex-2x-3y}
Find all positive integers $x, y$ with $2^x + 1 = 3^y$.
::: solution
**Idea:** LTE gives the exact power of $3$ in $2^x + 1$; it is at most about $\log_3 x$, while $2^x + 1$ is huge.

Modulo $3$, $2^x + 1 \equiv (-1)^x + 1$, which is $0$ only for odd $x$. So $x$ is odd, and by the "$+$" form of LTE ([[olympiad-number-theory-2/prime-powers#thm-lte]], with $3 \mid 2 + 1$):

$$
y = v_3(2^x + 1) = v_3(2 + 1) + v_3(x) = 1 + v_3(x).
$$

Since $3^{v_3(x)} \le x$, this gives $3^y = 3 \cdot 3^{v_3(x)} \le 3x$, so $2^x + 1 \le 3x$. This holds for $x = 1$ ($3 \le 3$), $x = 2$ and $x = 3$ ($9 \le 9$), but not for $x \ge 4$: $2^x + 1$ more than doubles at each step while $3x$ grows by $3$, and at $x = 4$ already $17 > 12$. With $x$ odd, $x \in \{1, 3\}$, giving $(x, y) = (1, 1)$ and $(3, 2)$: $3 = 3$ and $9 = 9$.
:::
:::

::: widget plot
f: 2^x + 1; 3x
x: 0, 6
y: 0, 40
labels: $2^x + 1$; $3x$
points: 1,3; 3,9
caption: The exponential $2^x + 1$ against the line $3x$. They meet at $x = 1$ and $x = 3$, and from then on the exponential is far above the line. In [[#ex-2x-3y]] divisibility forced $2^x + 1 \le 3x$, so only $x \le 3$ survived.
:::

## Vieta jumping

When an equation is quadratic in each unknown, a solution $(a, b)$ produces a second one. If $a$ is a root of $X^2 - kbX + (b^2 + c) = 0$, the other root is, by Vieta's formulas ([[olympiad-algebra-2/polynomials-and-roots]]),

$$
a' = kb - a = \frac{b^2 + c}{a}.
$$

The first expression shows that $a'$ is an **integer**; the second shows that it is **positive** (when $b^2 + c > 0$) and often **smaller** than $a$. Starting from a solution with the smallest sum $a + b$, "jumping" to $(a', b)$ gives a contradiction — infinite descent ([[olympiad-number-theory-2/diophantine-equations#thm-descent]]) in a new form.

::: lemma Vieta jumping {#lem-vieta}
Let $k$ and $c$ be integers, and let $a, b$ be positive integers with

$$
a^2 + b^2 + c = kab \quad\text{and}\quad b^2 + c > 0.
$$

Then $a' = kb - a = \dfrac{b^2 + c}{a}$ is a positive integer, and $(a', b)$ is again a solution.
:::

::: proof
As a quadratic in $X$, $X^2 - kbX + (b^2 + c) = 0$ has the root $X = a$. By Vieta's formulas its two roots have sum $kb$ and product $b^2 + c$, so the other root is $a' = kb - a$, an integer, and also $a' = \frac{b^2 + c}{a} > 0$. Being a root, it satisfies $a'^2 + b^2 + c = ka'b$.
:::

::: example x² + y² = kxy {#ex-vieta-k}
Find all positive integers $k$ for which $x^2 + y^2 = kxy$ has a solution in positive integers.
::: solution
**Idea:** take a solution with $x + y$ minimal and jump.

$k = 2$ works: $x = y = 1$. Conversely, fix $k$ and suppose there are solutions; take one with $x + y$ as small as possible, and by symmetry $x \ge y$.

Suppose $x > y$. As a quadratic in $X$, $X^2 - kyX + y^2 = 0$ has the root $x$; the other root is $x' = ky - x = \frac{y^2}{x}$. It is an integer (first form), positive (second form), and $x' = \frac{y^2}{x} < \frac{y \cdot x}{x} = y \le x$. So $(x', y)$ is a solution in positive integers with $x' + y < x + y$, contradicting minimality.

Hence $x = y$, and $2x^2 = kx^2$ gives $k = 2$. So $k = 2$ is the only value.
:::
:::

::: example An integer quotient {#ex-vieta-3}
Let $a, b$ be positive integers such that $k = \dfrac{a^2 + b^2 + 1}{ab}$ is an integer. Prove that $k = 3$.
::: solution
**Idea:** fix $k$, take the solution with $a + b$ minimal and jump; the jumping stops only at $a = b = 1$.

Fix such a $k$ and, among all pairs $(a, b)$ of positive integers with $a^2 + b^2 + 1 = kab$, take one with $a + b$ minimal, and $a \ge b$.

The equation $X^2 - kbX + (b^2 + 1) = 0$ has the root $a$, so the other root $a' = kb - a = \frac{b^2 + 1}{a}$ is a positive integer, and $(a', b)$ is again a solution. If $a > b$, then $a \ge b + 1$, so $a^2 \ge b^2 + 2b + 1 > b^2 + 1$, which gives $a' = \frac{b^2+1}{a} < a$ — a solution with smaller sum, a contradiction. Hence $a = b$, and $kb^2 = 2b^2 + 1$, so $b^2 \mid 1$, $b = 1$, and $k = 3$.
:::
:::

::: warning Check that the new solution is allowed
Vieta jumping works only if the new root is in the same set as the old one — here, a **positive** integer — and strictly smaller in the chosen measure. In [[#ex-vieta-k]] positivity came from $x' = y^2/x$; with a minus sign, such as $X^2 - kbX + (b^2 - 1)$, the other root could be $0$ or negative, and that case must be handled separately.
:::

## Construction

"Prove that there exist …" or "prove that there are infinitely many …" asks for a construction. Two tools from this course produce numbers with prescribed properties: the Chinese remainder theorem (prescribe remainders) and LTE (control prime powers exactly).

::: example Consecutive numbers that are not prime powers {#ex-no-prime-powers}
Prove that for every $k$ there are $k$ consecutive positive integers, none of which is a power of a prime.
::: solution
**Idea:** make each number divisible by two different primes, using the Chinese remainder theorem.

Take $2k$ different primes $p_1, q_1, p_2, q_2, \dots, p_k, q_k$. The numbers $p_1 q_1, \dots, p_k q_k$ are pairwise coprime, so by [[olympiad-number-theory-2/chinese-remainder-theorem#thm-crt]] there is a positive integer $x$ with

$$
x \equiv -i \pmod{p_i q_i}, \qquad i = 1, \dots, k.
$$

Then $x + i$ is divisible by the two different primes $p_i$ and $q_i$, so it is not a prime power, for each $i = 1, \dots, k$. The numbers $x + 1, \dots, x + k$ are the required ones.
:::
:::

::: example Infinitely many n with n ∣ 2ⁿ + 1 {#ex-3k}
Prove that $n \mid 2^n + 1$ for every $n = 3^k$, $k \ge 0$.
::: solution
**Idea:** for $n = 3^k$ the only prime is $3$, and LTE counts its power in $2^n + 1$ exactly.

For $k = 0$: $1 \mid 3$. For $k \ge 1$, $n = 3^k$ is odd and $3 \mid 2 + 1$, so by LTE

$$
v_3(2^{3^k} + 1) = v_3(3) + v_3(3^k) = 1 + k \ge k.
$$

So $3^k \mid 2^{3^k} + 1$. (There are other such $n$, such as $171 = 9 \cdot 19$; but the powers of $3$ already give infinitely many.)
:::
:::

::: intuition A checklist for when you are stuck
1. **Small cases.** Compute; guess the answer; look for a recurring factor.
2. **Parity and small moduli.** Try $2, 3, 4, 8, 9$, then primes where a term has a small order or a square is a non-residue.
3. **Factorise.** Differences of squares and powers, $\gcd$ of the factors, coprime factors of a square.
4. **Primes and orders.** Take a prime divisor — often the smallest — and use $\ord_p(a) \mid p - 1$.
5. **Exact powers.** Legendre, Kummer, LTE.
6. **Size.** Divisibility implies inequality; exponentials beat polynomials.
7. **Descent or Vieta jumping** for "no solutions" or "all solutions come from one".
8. **Construction** with the Chinese remainder theorem for "there exist".

Write down what you have proved after each attempt; partial results often combine.
:::

::: history
Pierre de Fermat believed that all the numbers $2^{2^n} + 1$ are prime; they are for $n = 0, 1, 2, 3, 4$ ($3, 5, 17, 257, 65537$). In 1732 Leonhard Euler showed that $2^{32} + 1$ is divisible by $641$. The order argument of [[#ex-2p-plus-1]] explains how to search: every prime divisor of $2^{32} + 1$ must be $\equiv 1 \pmod{64}$, and $641 = 10 \cdot 64 + 1$. Another story ends in [[#ex-3x-2y]]: in 1844 Eugène Catalan conjectured that $3^2 - 2^3 = 1$ is the only case of two perfect powers (with exponents at least $2$) that differ by $1$. This was proved by Preda Mihăilescu in 2002 — over a century and a half later, with methods far beyond this course.
:::

## Where this leads

These strategies are the same in every area of olympiad mathematics: compare [[olympiad-algebra-2/algebra-problem-solving]] and [[olympiad-combinatorics-2/combinatorics-problem-solving]]. At the level of the International Mathematical Olympiad, number theory problems combine several of the ideas above in one solution — an order argument followed by LTE, or a Chinese remainder construction checked with quadratic residues. The way to get there is practice: work through problem collections such as those in the references of this course, and for every problem you solve, write down in one sentence the idea that made it work.

::: summary
- **Experiment first**: small cases give the answer and point to the modulus.
- **Choose the modulus** to make terms vanish or to use the few values of squares, cubes and powers; if one modulus fails, try another.
- **Smallest prime divisor**: $\ord_p(a)$ divides both $n$ and $p - 1$, and $\gcd(n, p - 1) = 1$; also $\gcd(a^m - 1, a^n - 1) = a^{\gcd(m,n)} - 1$ ([[#thm-gcd-powers]]).
- **Size against divisibility**: $a \mid b \ne 0$ gives $\lvert a \rvert \le \lvert b \rvert$; exact prime powers (LTE) grow slowly.
- **Vieta jumping**: the other root $kb - a = \frac{b^2 + c}{a}$ is an integer and often smaller — descend.
- **Construction**: the Chinese remainder theorem prescribes remainders; LTE controls prime powers exactly.
:::

## Exercises

::: exercise Prime triple again {level=1 check="3"}
Find the only prime $p$ such that $p + 4$ and $p + 8$ are also prime.
::: solution
Modulo $3$, $p$, $p + 4$, $p + 8$ are $p$, $p + 1$, $p + 2$, so one of them is divisible by $3$ and hence equal to $3$. It must be $p = 3$, and $3, 7, 11$ are all prime.
:::
:::

::: exercise A gcd of powers {level=1 check="4095"}
Find $\gcd(2^{60} - 1,\ 2^{84} - 1)$.
::: solution
By [[#thm-gcd-powers]], it is $2^{\gcd(60, 84)} - 1 = 2^{12} - 1 = 4095$.
:::
:::

::: exercise Sophie Germain's identity {level=2 check="1"}
Find all positive integers $n$ for which $n^4 + 4$ is prime. Give the sum of all such $n$.
::: hint
$n^4 + 4 = (n^2 + 2)^2 - (2n)^2$.
:::
::: solution
**Idea:** factorise as a difference of squares, then use size: a prime has no factorisation into two factors bigger than $1$.

$n^4 + 4 = (n^2 + 2)^2 - 4n^2 = (n^2 - 2n + 2)(n^2 + 2n + 2)$. The second factor is at least $5$. So $n^4 + 4$ can be prime only if the first factor is $1$: $n^2 - 2n + 2 = (n - 1)^2 + 1 = 1$, so $n = 1$. Then $n^4 + 4 = 5$ is prime. The only $n$ is $1$.
:::
:::

::: exercise Euler's factor {level=2}
Prove that $641 \mid 2^{32} + 1$, using $641 = 5 \cdot 2^7 + 1 = 5^4 + 2^4$.
::: hint
From the first form, $5 \cdot 2^7 \equiv -1 \pmod{641}$. Raise to the fourth power and use the second form.
:::
::: solution
**Idea:** compute modulo $641$ using both ways of writing it, so that no big number appears.

From $641 = 5 \cdot 2^7 + 1$: $5 \cdot 2^7 \equiv -1$, so $5^4 \cdot 2^{28} \equiv (-1)^4 = 1 \pmod{641}$. From $641 = 5^4 + 2^4$: $5^4 \equiv -2^4$. Substituting, $-2^4 \cdot 2^{28} \equiv 1$, that is, $-2^{32} \equiv 1$, so $2^{32} + 1 \equiv 0 \pmod{641}$.
:::
:::

::: exercise Primes in a Pell-like equation {level=2}
Find all pairs of primes $(p, q)$ with $p^2 - 2q^2 = 1$.
::: solution
**Idea:** parity, then the remainders of odd squares modulo $8$.

$p^2 = 2q^2 + 1$ is odd, so $p$ is odd and $p^2 \equiv 1 \pmod 8$. Then $2q^2 = p^2 - 1 \equiv 0 \pmod 8$, so $4 \mid q^2$ and $q$ is even: $q = 2$. Then $p^2 = 9$, $p = 3$. The only pair is $(3, 2)$.
:::
:::

::: exercise A chain of solutions {level=3}
Show that $x^2 + y^2 + 1 = 3xy$ has infinitely many solutions in positive integers, and find all solutions with $x \le y \le 100$.
::: hint
From a solution $(x, y)$ with $x \le y$, the other root in the first variable gives $(y, 3y - x)$. Conversely, [[#ex-vieta-3]] shows how to jump down.
:::
::: solution
**Idea:** Vieta jumping upwards produces new solutions; jumping downwards shows there are no others.

*Up.* If $(x, y)$ is a solution, then fixing $y$ the quadratic $X^2 - 3yX + (y^2 + 1) = 0$ has roots $x$ and $3y - x$, so $(3y - x, y)$ is a solution — rearranged, $(y, 3y - x)$. If $x \le y$, then $3y - x \ge 2y > y$, so the new pair is larger. Starting from $(1, 1)$: $(1, 2), (2, 5), (5, 13), (13, 34), (34, 89), (89, 233), \dots$, infinitely many.

*Down.* Let $(x, y)$ be any solution with $x \le y$, $y \ge 2$. In [[#ex-vieta-3]] we saw that the other root $y' = 3x - y = \frac{x^2 + 1}{y}$ is a positive integer, and $y' < y$ when $y > x$. (Here $y = x$ is impossible unless $x = 1$, since $x^2 \mid 1$.) Also $y' \le x$: otherwise $x^2 + 1 = y y' \ge (x+1)^2$, false. So $(y', x)$ is a smaller solution with $y' \le x$, and repeating, we reach $(1, 1)$. Reversing the steps, every solution is in the chain above.

With $x \le y \le 100$: $(1, 1), (1, 2), (2, 5), (5, 13), (13, 34), (34, 89)$ — six solutions. These are alternate Fibonacci numbers.
:::
:::

::: exercise Prime divisors of 2ⁿ + 1 for odd n {level=3}
Let $n > 1$ be odd. Prove that the smallest prime divisor of $2^n + 1$ is $3$.
::: hint
$3 \mid 2^n + 1$ for odd $n$. The question is whether a smaller prime could divide it.
:::
::: solution
**Idea:** the only prime smaller than $3$ is $2$, and the number is odd — then show $3$ divides it.

$2^n + 1$ is odd, so $2$ does not divide it. And for odd $n$, $2^n + 1 \equiv (-1)^n + 1 = 0 \pmod 3$. So $3$ is a prime divisor, and as $2$ is not, it is the smallest.

A harder companion: if $n > 1$ is odd and $n \mid 2^n + 1$, then $3 \mid n$. Proof: let $p$ be the smallest prime divisor of $n$; $2^{2n} \equiv 1 \pmod p$, so $\ord_p(2) \mid \gcd(2n, p - 1) = 2$ (all prime factors of $n$ are $\ge p$, and $p - 1$ is even). So $p \mid 2^2 - 1 = 3$, and $p = 3$.
:::
:::

::: exercise Powers of 3 dividing a sum {level=3 check="5"}
Find the largest integer $k$ such that $3^k$ divides $2^{81 \cdot 7} + 1$, and explain why the factor $7$ in the exponent does not matter.
::: solution
**Idea:** LTE with the odd exponent $n = 81 \cdot 7 = 567$.

$3 \mid 2 + 1$ and $n = 567$ is odd, so $v_3(2^{567} + 1) = v_3(3) + v_3(567) = 1 + 4 = 5$, since $567 = 3^4 \cdot 7$. So $k = 5$. The factor $7$ is coprime to $3$, so it contributes nothing to $v_3(n)$ — this is Step 1 of the proof of LTE.
:::
:::

::: exercise No prime powers in a row {level=3}
Find the smallest $x > 0$ given by the construction of [[#ex-no-prime-powers]] with $k = 2$ and the primes $p_1 q_1 = 2 \cdot 3$, $p_2 q_2 = 5 \cdot 7$, and check that $x + 1$ and $x + 2$ are not prime powers.
::: solution
**Idea:** solve $x \equiv -1 \pmod 6$ and $x \equiv -2 \pmod{35}$.

$x = 35t - 2 \equiv -1 \pmod 6$: since $35 \equiv -1 \pmod 6$, this says $-t - 2 \equiv -1$, so $t \equiv -1 \equiv 5 \pmod 6$. The smallest positive choice is $t = 5$, giving $x = 173$. Then $x + 1 = 174 = 6 \cdot 29$ and $x + 2 = 175 = 35 \cdot 5$; neither is a prime power, since each has at least two different prime factors. (Smaller pairs exist — for example $14, 15$ — but the construction works for every $k$.)
:::
:::

An old Chinese arithmetic book, the *Sunzi Suanjing* (孙子算经), asks: *There are some things whose number is unknown. Counted by threes, two are left over; counted by fives, three are left over; counted by sevens, two are left over. How many things are there?* In modern notation we want $x$ with

$$
x \equiv 2 \pmod 3, \qquad x \equiv 3 \pmod 5, \qquad x \equiv 2 \pmod 7.
$$

The book's answer is $23$: indeed $23 = 7 \cdot 3 + 2 = 4 \cdot 5 + 3 = 3 \cdot 7 + 2$. But $23 + 105 = 128$ works too, and so does $23 + 105k$ for every $k$, because $105 = 3 \cdot 5 \cdot 7$ is a multiple of all three moduli. Is that the complete list? Does such a system always have a solution? And how can we find it without trial and error?

The answers form the **Chinese remainder theorem** (in Chinese, 孙子定理, "Sunzi's theorem"). It says that remainders modulo coprime numbers can be chosen independently, and that together they determine the number. This makes it a construction tool — "find a number with these properties" — and a way to split a problem modulo $n$ into easier problems modulo the prime powers of $n$.

## Two congruences at once

Start with two conditions, $x \equiv 2 \pmod 3$ and $x \equiv 3 \pmod 5$. The numbers $\equiv 3 \pmod 5$ are $3, 8, 13, 18, \dots$; checking them modulo $3$ gives remainders $0, 2, 1, 0, \dots$, so $x = 8$ works, and the solutions are $8, 23, 38, \dots$ — every $15$th number. In general:

::: theorem The Chinese remainder theorem {#thm-crt}
Let $m_1, m_2, \dots, m_k$ be pairwise coprime positive integers and $M = m_1 m_2 \cdots m_k$. For any integers $a_1, \dots, a_k$ the system

$$
x \equiv a_1 \pmod{m_1}, \quad x \equiv a_2 \pmod{m_2}, \quad \dots, \quad x \equiv a_k \pmod{m_k}
$$ {#eq-system}

has a solution, and any two solutions are congruent modulo $M$. So the solutions form exactly one residue class modulo $M$.
:::

::: proof
*Uniqueness.* If $x$ and $y$ are both solutions, then $m_i \mid x - y$ for every $i$. The $m_i$ are pairwise coprime, so their product $M$ divides $x - y$ (by unique factorisation, or by applying Euclid's lemma repeatedly). So $x \equiv y \pmod M$. Conversely, anything congruent to a solution modulo $M$ is again a solution.

*Existence.* Let $M_i = M / m_i$, the product of all the moduli except $m_i$. Then $\gcd(M_i, m_i) = 1$, so $M_i$ has an inverse $y_i$ modulo $m_i$ ([[olympiad-number-theory-2/modular-arithmetic#thm-inverse]]). Put

$$
x = a_1 M_1 y_1 + a_2 M_2 y_2 + \dots + a_k M_k y_k.
$$ {#eq-crt-formula}

Modulo $m_1$, every term except the first contains the factor $m_1$ (inside $M_2, \dots, M_k$), so $x \equiv a_1 M_1 y_1 \equiv a_1 \cdot 1 = a_1 \pmod{m_1}$. In the same way $x \equiv a_i \pmod{m_i}$ for every $i$.
:::

::: remark A counting proof of existence
Existence also follows from uniqueness by counting. Send each $x \in \{0, 1, \dots, M-1\}$ to its list of remainders $(x \bmod m_1, \dots, x \bmod m_k)$. By uniqueness, different $x$ give different lists. There are $M$ numbers and exactly $m_1 m_2 \cdots m_k = M$ possible lists, so every list is hit: every system has a solution. This proof is short but gives no method; formula [[#eq-crt-formula]] gives one.
:::

::: example Sunzi's problem by the formula {#ex-sunzi}
Solve $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$, $x \equiv 2 \pmod 7$ using [[#eq-crt-formula]].
::: solution
**Idea:** build one number for each modulus that is $\equiv 1$ modulo that modulus and $\equiv 0$ modulo the others.

$M = 105$, and $M_1 = 35$, $M_2 = 21$, $M_3 = 15$.

- $35 \equiv 2 \pmod 3$, with inverse $y_1 = 2$ (as $2 \cdot 2 = 4 \equiv 1$). So $M_1 y_1 = 70$: it is $\equiv 1 \pmod 3$ and $\equiv 0 \pmod{5}$ and $\pmod 7$.
- $21 \equiv 1 \pmod 5$, so $y_2 = 1$ and $M_2 y_2 = 21$.
- $15 \equiv 1 \pmod 7$, so $y_3 = 1$ and $M_3 y_3 = 15$.

Then $x = 2 \cdot 70 + 3 \cdot 21 + 2 \cdot 15 = 140 + 63 + 30 = 233 \equiv 233 - 210 = 23 \pmod{105}$. The solutions are $x = 23 + 105k$; the smallest positive one is $23$.

The three numbers $70, 21, 15$ depend only on the moduli, so the same work solves every system modulo $3, 5, 7$: $x \equiv 70a_1 + 21a_2 + 15a_3 \pmod{105}$. This is the content of a famous Chinese rhyme for the problem.
:::
:::

::: widget euclid
mode: crt
system: 2 mod 3; 3 mod 5; 2 mod 7
caption: Sunzi's system solved by the Chinese remainder theorem. Change the remainders — every choice has exactly one solution between $0$ and $104$. Then try moduli that are not coprime, such as `1 mod 4; 2 mod 6`, to see what can go wrong.
:::

::: quiz
How many integers $x$ with $0 \le x < 1001$ satisfy $x \equiv 3 \pmod 7$, $x \equiv 5 \pmod{11}$ and $x \equiv 0 \pmod{13}$?
- [ ] $0$
- [x] $1$
- [ ] $3$
- [ ] $13$
::: solution
$7$, $11$ and $13$ are pairwise coprime and $7 \cdot 11 \cdot 13 = 1001$, so by [[#thm-crt]] there is exactly one solution modulo $1001$, hence exactly one in $0 \le x < 1001$.
:::
:::

## Successive substitution

For hand calculation it is usually quicker to solve the congruences one at a time: write the general solution of the first, substitute it into the second, and so on.

::: example Three moduli by substitution {#ex-substitution}
Find all $x$ with $x \equiv 3 \pmod 4$, $x \equiv 5 \pmod 9$ and $x \equiv 4 \pmod 7$.
::: solution
**Idea:** each step turns one congruence into a linear congruence for a new unknown.

From the first condition, $x = 4k + 3$. Substituting into the second: $4k + 3 \equiv 5 \pmod 9$, so $4k \equiv 2 \pmod 9$. The inverse of $4$ modulo $9$ is $7$ ($28 = 27 + 1$), so $k \equiv 14 \equiv 5 \pmod 9$: $k = 9j + 5$ and $x = 4(9j + 5) + 3 = 36j + 23$.

Substituting into the third: $36j + 23 \equiv 4 \pmod 7$. As $36 \equiv 1$ and $23 \equiv 2$, this says $j + 2 \equiv 4$, so $j \equiv 2 \pmod 7$: $j = 7i + 2$ and

$$
x = 36(7i + 2) + 23 = 252i + 95.
$$

So $x \equiv 95 \pmod{252}$. Check: $95 = 23 \cdot 4 + 3 = 10 \cdot 9 + 5 = 13 \cdot 7 + 4$.
:::
:::

::: example The basket of eggs {#ex-eggs}
A basket of eggs is counted out $2, 3, 4, 5$ or $6$ at a time, and each time one egg is left over; counted out $7$ at a time, none are left over. What is the smallest possible number of eggs?
::: solution
**Idea:** five of the conditions say the same thing — the number is one more than a common multiple — so first reduce them to one congruence.

$x \equiv 1$ modulo each of $2, 3, 4, 5, 6$ means that $x - 1$ is a multiple of each of them, that is, of $\operatorname{lcm}(2, 3, 4, 5, 6) = 60$. So the conditions are

$$
x \equiv 1 \pmod{60}, \qquad x \equiv 0 \pmod 7.
$$

These moduli are coprime. Write $x = 60k + 1$; then $60k + 1 \equiv 4k + 1 \equiv 0 \pmod 7$, so $4k \equiv -1 \equiv 6$, and multiplying by $2$ (the inverse of $4$ modulo $7$), $k \equiv 12 \equiv 5 \pmod 7$. The smallest is $k = 5$, giving $x = 301$. Check: $301 = 7 \cdot 43$, and $300$ is divisible by $2, 3, 4, 5, 6$.
:::
:::

::: warning Do not multiply moduli that share a factor
The five conditions modulo $2, 3, 4, 5, 6$ in [[#ex-eggs]] are **not** a system with modulus $2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 = 720$: the moduli are not pairwise coprime, and the solutions repeat every $60$, not every $720$. [[#thm-crt]] needs pairwise coprime moduli. When they are not, either replace the conditions by conditions modulo prime powers (here $4$, $3$ and $5$) or use the next theorem.
:::

## Moduli that are not coprime

When the moduli share a factor, the conditions may contradict each other: $x \equiv 1 \pmod 4$ says $x$ is odd, $x \equiv 2 \pmod 6$ says it is even. The test is whether the remainders agree on the common part.

::: theorem Two congruences with any moduli {#thm-crt-general}
Let $g = \gcd(m, n)$. The system $x \equiv a \pmod m$, $x \equiv b \pmod n$ has a solution if and only if $g \mid a - b$. In that case the solutions form exactly one residue class modulo $\operatorname{lcm}(m, n)$.
:::

::: proof
*Necessity.* If $x$ is a solution, then $g \mid m \mid x - a$ and $g \mid n \mid x - b$, so $g$ divides $(x - b) - (x - a) = a - b$.

*Sufficiency.* The solutions of the first congruence are $x = a + mt$. Substituting into the second gives $mt \equiv b - a \pmod n$. By [[olympiad-number-theory-2/modular-arithmetic#thm-linear]], this linear congruence is solvable exactly when $\gcd(m, n) = g$ divides $b - a$, and then $t$ is determined modulo $n/g$. So $t = t_0 + (n/g)s$, and $x = a + mt_0 + \frac{mn}{g}s$. Since $\frac{mn}{g} = \operatorname{lcm}(m, n)$, the solutions form one class modulo $\operatorname{lcm}(m, n)$.
:::

::: example Compatible conditions {#ex-compatible}
Solve $x \equiv 5 \pmod{12}$, $x \equiv 11 \pmod{18}$.
::: solution
**Idea:** check compatibility with $g = \gcd(12, 18) = 6$, then search one period of length $\operatorname{lcm} = 36$.

$11 - 5 = 6$ is divisible by $6$, so by [[#thm-crt-general]] there is exactly one solution modulo $36$. The numbers $\equiv 5 \pmod{12}$ below $36$ are $5, 17, 29$; modulo $18$ they are $5, 17, 11$. So $x \equiv 29 \pmod{36}$.

(If the second condition were $x \equiv 10 \pmod{18}$, there would be no solution: $10 - 5 = 5$ is not divisible by $6$. Indeed the first condition makes $x \equiv 5 \pmod 6$, the second $x \equiv 4 \pmod 6$.)
:::
:::

::: application The sixty-year cycle
The traditional Chinese calendar names years by pairing one of $10$ "heavenly stems" with one of $12$ "earthly branches", both advancing by one each year. Year $x$ gets stem $x \bmod 10$ and branch $x \bmod 12$. If the moduli were coprime, all $10 \cdot 12 = 120$ pairs would occur. But $\gcd(10, 12) = 2$, so by [[#thm-crt-general]] a stem and a branch can meet only if their numbers have the same parity, and the pattern repeats after $\operatorname{lcm}(10, 12) = 60$ years: only $60$ of the $120$ pairs are ever used. This is the sixty-year cycle (六十甲子). A cycle of $7$ weekdays and $12$ months, by contrast, would use all $84$ pairs, since $\gcd(7, 12) = 1$.
:::

::: quiz
A system $x \equiv a \pmod{10}$, $x \equiv b \pmod{12}$ is chosen with $a, b$ random. Which statements are true?
- [x] It has a solution exactly when $a$ and $b$ have the same parity.
- [ ] When it has a solution, the solution is unique modulo $120$.
- [x] When it has a solution, the solution is unique modulo $60$.
- [ ] It always has a solution, because $10$ and $12$ are both even.
::: solution
By [[#thm-crt-general]] with $g = \gcd(10, 12) = 2$: solvable exactly when $2 \mid a - b$, and then unique modulo $\operatorname{lcm}(10, 12) = 60$, not $120$ — the solutions repeat every $60$.
:::
:::

## The theorem as a tool

The Chinese remainder theorem says that "$x$ modulo $M$" and "the list of remainders of $x$ modulo $m_1, \dots, m_k$" carry exactly the same information. This has three standard uses.

**1. Split the modulus.** To compute something modulo $1000$, compute it modulo $8$ and modulo $125$ — often much easier — and combine.

::: example The last three digits of 2¹⁰⁰ {#ex-2-100}
Find the last three digits of $2^{100}$.
::: solution
**Idea:** Euler's theorem does not apply modulo $1000$ because $2$ is not coprime to $1000$. Split $1000 = 8 \cdot 125$.

- Modulo $8$: $2^{100}$ is a multiple of $2^3$, so $2^{100} \equiv 0$.
- Modulo $125$: $\gcd(2, 125) = 1$ and $\varphi(125) = 100$, so $2^{100} \equiv 1$ by [[olympiad-number-theory-2/fermat-and-euler#thm-euler]].

Now solve $x \equiv 0 \pmod 8$, $x \equiv 1 \pmod{125}$: $x = 125k + 1 \equiv 5k + 1 \equiv 0 \pmod 8$, so $5k \equiv 7$, and since $5 \cdot 5 = 25 \equiv 1 \pmod 8$, $k \equiv 35 \equiv 3$. So $x = 376$. The last three digits of $2^{100}$ are $376$.
:::
:::

**2. Count solutions.** A polynomial congruence modulo $m_1 m_2$ (coprime) holds exactly when it holds modulo $m_1$ and modulo $m_2$, and by [[#thm-crt]] each pair of solutions (one modulo $m_1$, one modulo $m_2$) glues to exactly one solution modulo $m_1 m_2$.

::: theorem Solutions multiply {#thm-count}
Let $f$ be a polynomial with integer coefficients and let $N(m)$ be the number of solutions of $f(x) \equiv 0 \pmod m$ among $0, 1, \dots, m-1$. If $\gcd(m_1, m_2) = 1$, then $N(m_1 m_2) = N(m_1)\,N(m_2)$.
:::

::: proof
Since $m_1$ and $m_2$ are coprime, $m_1 m_2 \mid f(x)$ exactly when $m_1 \mid f(x)$ and $m_2 \mid f(x)$. Also $f(x) \bmod m_i$ depends only on $x \bmod m_i$. So $x$ is a solution modulo $m_1 m_2$ exactly when $x \bmod m_1$ is one of the $N(m_1)$ solutions modulo $m_1$ and $x \bmod m_2$ is one of the $N(m_2)$ solutions modulo $m_2$. By [[#thm-crt]] each of the $N(m_1) N(m_2)$ choices of a pair corresponds to exactly one $x$ in $\{0, \dots, m_1 m_2 - 1\}$.
:::

For example $x^2 \equiv 1$ has two solutions modulo each of the primes $3$, $5$, $7$ ($x \equiv \pm 1$; see the exercises of [[olympiad-number-theory-2/modular-arithmetic]]), so it has $2 \cdot 2 \cdot 2 = 8$ solutions modulo $105$. The same argument, with $f(x) = x$ and "coprime" in place of "root", proves $\varphi(m_1 m_2) = \varphi(m_1)\varphi(m_2)$ again.

**3. Construct numbers.** Since remainders modulo coprime numbers can be prescribed independently, we can build numbers with several properties at once.

::: example Consecutive numbers with square factors {#ex-squares}
Prove that for every $k$ there are $k$ consecutive positive integers, each divisible by the square of some prime. Find three such numbers using $4$, $9$ and $25$.
::: solution
**Idea:** give each of the consecutive numbers its own prime square, and let the Chinese remainder theorem find the starting point.

Let $p_1, \dots, p_k$ be $k$ different primes. Their squares $p_1^2, \dots, p_k^2$ are pairwise coprime, so by [[#thm-crt]] there is a positive $x$ with

$$
x \equiv 0 \pmod{p_1^2}, \quad x \equiv -1 \pmod{p_2^2}, \quad \dots, \quad x \equiv -(k-1) \pmod{p_k^2}.
$$

Then $p_1^2 \mid x$, $p_2^2 \mid x + 1$, …, $p_k^2 \mid x + k - 1$, as required.

For $k = 3$ with $4, 9, 25$: $x \equiv 0 \pmod 4$ and $x \equiv -1 \pmod 9$ give $x = 4t$ with $4t \equiv 8 \pmod 9$, so $t \equiv 2 \pmod 9$ and $x \equiv 8 \pmod{36}$. Then $x = 36s + 8 \equiv -2 \pmod{25}$ means $11s \equiv -10 \equiv 15 \pmod{25}$; the inverse of $11$ modulo $25$ is $16$ ($176 = 7 \cdot 25 + 1$), so $s \equiv 240 \equiv 15 \pmod{25}$ and $x = 36 \cdot 15 + 8 = 548$. Indeed $548 = 4 \cdot 137$, $549 = 9 \cdot 61$, $550 = 25 \cdot 22$.
:::
:::

::: intuition A grid picture
For coprime $m$ and $n$, write the numbers $0, 1, \dots, mn - 1$ into an $m \times n$ grid, putting $x$ in row $x \bmod m$ and column $x \bmod n$. Counting $0, 1, 2, \dots$ walks diagonally down and to the right, wrapping round the edges. The Chinese remainder theorem says that this walk visits every cell exactly once before it returns to the start — which fails when $m$ and $n$ share a factor (try a $4 \times 6$ grid: the walk returns after only $12$ steps).
:::

::: history
The problem of "things whose number is unknown" comes from the *Sunzi Suanjing*, a Chinese arithmetic book whose author is known only as Master Sun and whose date is uncertain — it was written some time between the third and fifth centuries AD. The book solves only this one example, with the numbers $70$, $21$ and $15$ used in [[#ex-sunzi]]. A complete general method, the "great extension method of finding one" (大衍求一术), was given by Qin Jiushao in his *Mathematical Treatise in Nine Sections* of 1247. In Europe the theorem was put in its general modern form by Gauss in the *Disquisitiones Arithmeticae* (1801). The name "Chinese remainder theorem" is a later Western one.
:::

## Where this leads

Splitting a modulus into prime powers is the first step of most problems about squares modulo $n$ in [[olympiad-number-theory-2/quadratic-residues]], and of many problems in [[olympiad-number-theory-2/nt-problem-solving]], where the construction trick of [[#ex-squares]] produces numbers with prescribed divisors. In university algebra the theorem becomes a statement about rings: the remainders modulo $mn$ behave exactly like pairs of remainders modulo $m$ and modulo $n$.

::: summary
- For **pairwise coprime** moduli $m_1, \dots, m_k$, the system $x \equiv a_i \pmod{m_i}$ always has a solution, unique modulo $M = m_1 \cdots m_k$ ([[#thm-crt]]).
- Formula: $x = \sum a_i M_i y_i$ with $M_i = M/m_i$ and $y_i \equiv M_i^{-1} \pmod{m_i}$ ([[#eq-crt-formula]]); by hand, successive substitution is usually faster.
- For any moduli, $x \equiv a \pmod m$, $x \equiv b \pmod n$ is solvable if and only if $\gcd(m, n) \mid a - b$, and the solution is unique modulo $\operatorname{lcm}(m, n)$ ([[#thm-crt-general]]).
- Several conditions $x \equiv r$ modulo different numbers combine into one modulo their lcm.
- Uses: split a modulus into coprime parts (e.g. $1000 = 8 \cdot 125$); multiply solution counts ([[#thm-count]]); construct numbers with prescribed remainders.
:::

## Exercises

::: exercise Two conditions {level=1 check="17"}
Find the smallest positive integer $x$ with $x \equiv 1 \pmod 4$ and $x \equiv 2 \pmod 5$.
::: solution
The numbers $\equiv 1 \pmod 4$ are $1, 5, 9, 13, 17, \dots$, with remainders $1, 0, 4, 3, 2$ modulo $5$. The first with remainder $2$ is $17$. By [[#thm-crt]] the solutions are $x \equiv 17 \pmod{20}$, and $17$ is the smallest positive one.
:::
:::

::: exercise Incompatible conditions {level=1}
Show that no integer satisfies both $x \equiv 3 \pmod 6$ and $x \equiv 4 \pmod 8$.
::: solution
$\gcd(6, 8) = 2$ does not divide $4 - 3 = 1$, so by [[#thm-crt-general]] there is no solution. Directly: the first condition makes $x$ odd, the second makes it even.
:::
:::

::: exercise One less than a multiple {level=2 check="59"}
Find the smallest positive integer that leaves remainder $2$ on division by $3$, remainder $3$ on division by $4$ and remainder $4$ on division by $5$.
::: solution
**Idea:** each remainder is one less than the divisor, so the number is $\equiv -1$ modulo each.

$x \equiv -1 \pmod 3$, $\pmod 4$ and $\pmod 5$, so $x + 1$ is a multiple of $\operatorname{lcm}(3, 4, 5) = 60$. The smallest positive $x$ is $59$.
:::
:::

::: exercise Different moduli {level=2 check="27"}
Find the smallest positive $x$ with $x \equiv 7 \pmod{10}$ and $x \equiv 12 \pmod{15}$.
::: solution
**Idea:** [[#thm-crt-general]] with $g = \gcd(10, 15) = 5$.

$12 - 7 = 5$ is divisible by $5$, so there is one solution modulo $\operatorname{lcm}(10, 15) = 30$. The numbers $\equiv 7 \pmod{10}$ below $30$ are $7, 17, 27$, with remainders $7, 2, 12$ modulo $15$. So $x \equiv 27 \pmod{30}$ and the answer is $27$.
:::
:::

::: exercise Last three digits {level=2 check="649"}
Find the last three digits of $7^{2026}$.
::: hint
Work modulo $8$ and modulo $125$. For the second, $\varphi(125) = 100$.
:::
::: solution
**Idea:** split $1000 = 8 \cdot 125$ and combine with the Chinese remainder theorem.

Modulo $8$: $7 \equiv -1$, so $7^{2026} \equiv 1$.

Modulo $125$: $\varphi(125) = 100$ and $2026 \equiv 26 \pmod{100}$, so $7^{2026} \equiv 7^{26}$. Squaring: $7^2 = 49$, $7^4 = 2401 \equiv 26$, $7^8 \equiv 676 \equiv 51$, $7^{16} \equiv 2601 \equiv 101$. Then $7^{26} = 7^{16} \cdot 7^8 \cdot 7^2 \equiv 101 \cdot 51 \cdot 49$; $101 \cdot 51 = 5151 \equiv 26$ and $26 \cdot 49 = 1274 \equiv 24 \pmod{125}$.

Combine: $x = 125k + 24 \equiv 5k \equiv 1 \pmod 8$ (as $24 \equiv 0$), so $k \equiv 5 \pmod 8$ and $x = 625 + 24 = 649$. The last three digits are $649$. (A shortcut: $7^4 = 2401$, and $(1 + 2400)^5 \equiv 1 + 5 \cdot 2400 \equiv 1 \pmod{1000}$, so $7^{20} \equiv 1$ and $7^{2026} \equiv 7^6 = 117649$.)
:::
:::

::: exercise Idempotents modulo 210 {level=2 check="16"}
How many $x \in \{0, 1, \dots, 209\}$ satisfy $x^2 \equiv x \pmod{210}$?
::: solution
**Idea:** $210 = 2 \cdot 3 \cdot 5 \cdot 7$, and [[#thm-count]] multiplies the counts.

Modulo a prime $p$, $x^2 \equiv x$ means $p \mid x(x - 1)$, so $x \equiv 0$ or $1$: exactly $2$ solutions. By [[#thm-count]] (applied three times), modulo $210$ there are $2^4 = 16$ solutions.
:::
:::

::: exercise Square, cube and fifth power {level=3 check="2^15*3^10*5^6"}
Find the smallest positive integer $n$ such that $\frac{n}{2}$ is a perfect square, $\frac{n}{3}$ is a perfect cube and $\frac{n}{5}$ is a perfect fifth power.
::: hint
Write $n = 2^a 3^b 5^c$ (other primes only make $n$ larger). Each condition is a congruence for each exponent.
:::
::: solution
**Idea:** "is a square / cube / fifth power" is a condition on the exponents modulo $2$, $3$, $5$; each exponent solves its own small Chinese remainder problem.

Any other prime factor would have to appear with an exponent divisible by $2$, $3$ and $5$, so leaving it out makes $n$ smaller; take $n = 2^a 3^b 5^c$. The conditions are:

- $\frac n2$ a square: $a - 1, b, c$ even;
- $\frac n3$ a cube: $a, b - 1, c$ multiples of $3$;
- $\frac n5$ a fifth power: $a, b, c - 1$ multiples of $5$.

So $a \equiv 1 \pmod 2$, $a \equiv 0 \pmod{15}$: smallest $a = 15$. $b \equiv 1 \pmod 3$, $b \equiv 0 \pmod{10}$: smallest $b = 10$. $c \equiv 1 \pmod 5$, $c \equiv 0 \pmod 6$: smallest $c = 6$. Hence

$$
n = 2^{15} \cdot 3^{10} \cdot 5^{6}.
$$

Check: $\frac n2 = (2^7 3^5 5^3)^2$, $\frac n3 = (2^5 3^3 5^2)^3$, $\frac n5 = (2^3 3^2 5)^5$.
:::
:::

::: exercise Square roots of 1 modulo an odd number {level=3}
Let $n$ be odd with exactly $k$ different prime factors. Prove that $x^2 \equiv 1 \pmod n$ has exactly $2^k$ solutions modulo $n$.
::: hint
First show that modulo an odd prime power $p^a$ the only solutions are $\pm 1$: $p$ cannot divide both $x - 1$ and $x + 1$.
:::
::: solution
**Idea:** solve modulo each prime power, then multiply the counts with [[#thm-count]].

Let $p^a$ be an odd prime power and $x^2 \equiv 1 \pmod{p^a}$, so $p^a \mid (x - 1)(x + 1)$. If $p$ divided both factors, it would divide their difference $2$, impossible for odd $p$. So all the factors $p$ lie in one of them: $p^a \mid x - 1$ or $p^a \mid x + 1$, that is, $x \equiv \pm 1 \pmod{p^a}$. These are two different solutions, since $1 \not\equiv -1 \pmod{p^a}$ for odd $p$. So $N(p^a) = 2$.

Writing $n = p_1^{a_1} \cdots p_k^{a_k}$ with pairwise coprime prime powers, [[#thm-count]] gives $N(n) = 2 \cdot 2 \cdots 2 = 2^k$. (For $n = 105$: $8$ solutions, as found above. For even $n$ the count is different: modulo $8$ there are $4$ square roots of $1$.)
:::
:::

::: exercise Four consecutive numbers {level=3 check="29348"}
Using the squares $4, 9, 25, 49$ in that order, find the smallest positive $x$ such that $4 \mid x$, $9 \mid x + 1$, $25 \mid x + 2$ and $49 \mid x + 3$.
::: hint
Continue [[#ex-squares]]: you already know $x \equiv 548 \pmod{900}$ from the first three conditions.
:::
::: solution
**Idea:** successive substitution, starting from the three-modulus answer.

From [[#ex-squares]], the first three conditions give $x \equiv 548 \pmod{900}$, so $x = 900t + 548$. We need $900t + 548 \equiv -3 \pmod{49}$. Now $900 = 18 \cdot 49 + 18 \equiv 18$ and $548 = 11 \cdot 49 + 9 \equiv 9$, so $18t + 9 \equiv -3$, that is, $18t \equiv -12 \pmod{49}$. Since $\gcd(6, 49) = 1$, we may divide by $6$ (multiply by its inverse): $3t \equiv -2 \equiv 47 \pmod{49}$. The inverse of $3$ is $33$ ($99 = 2 \cdot 49 + 1$), so $t \equiv 33 \cdot 47 = 1551 = 31 \cdot 49 + 32 \equiv 32 \pmod{49}$. Then

$$
x = 900 \cdot 32 + 548 = 29348.
$$

Check: $29348 = 4 \cdot 7337$, $29349 = 9 \cdot 3261$, $29350 = 25 \cdot 1174$, $29351 = 49 \cdot 599$.
:::
:::

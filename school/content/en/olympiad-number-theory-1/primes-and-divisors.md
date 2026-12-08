A school corridor has $100$ lockers, numbered $1$ to $100$, all closed. One hundred students walk past in turn. The first opens every locker. The second changes every second locker ($2, 4, 6, \dots$): open ones are closed, closed ones opened. The third changes every third locker, and so on, until the hundredth student changes only locker $100$. Which lockers are open at the end?

Locker $12$ is changed by students $1, 2, 3, 4, 6$ and $12$ — exactly the **divisors** of $12$. It is changed six times, so it ends closed. A locker ends open exactly when its number has an *odd* number of divisors. Which numbers are those? To answer such questions we need to understand how a number is built from its prime factors. That is the subject of this chapter: primes, the unique way every number splits into primes, and formulas that count divisors and add them up.

## Primes, the building blocks

::: definition Prime and composite numbers {#def-prime}
A whole number $p > 1$ is **prime** if its only positive divisors are $1$ and $p$. A whole number $n > 1$ that is not prime is **composite**: it can be written $n = ab$ with $1 < a, b < n$. The number $1$ is neither prime nor composite.
:::

The primes begin $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \dots$; $2$ is the only even prime. Why is $1$ not called prime? Because then factorisations would not be unique: $6 = 2\cdot 3 = 1 \cdot 2 \cdot 3 = 1 \cdot 1 \cdot 2 \cdot 3$. Leaving out $1$ keeps the main theorem of this chapter clean.

::: theorem Every number has a prime divisor {#thm-prime-divisor}
Every whole number $n > 1$ is divisible by at least one prime; in fact its smallest divisor greater than $1$ is prime. If $n$ is composite, it has a prime divisor $p$ with $p \le \sqrt{n}$.
:::

::: proof
Let $d$ be the smallest divisor of $n$ with $d > 1$ (there is one, since $n$ itself is such a divisor). If $d$ were composite, $d = ab$ with $1 < a < d$, then $a \mid d$ and $d \mid n$ would give $a \mid n$, and $a$ would be a smaller divisor greater than $1$. So $d$ is prime.

If $n$ is composite, write $n = ab$ with $1 < a \le b < n$. Then $a^2 \le ab = n$, so $a \le \sqrt n$, and the smallest prime divisor of $a$ is a prime divisor of $n$ that is at most $a \le \sqrt n$.
:::

This gives the standard primality test: to check whether $n$ is prime, try dividing by the primes $p \le \sqrt n$ only.

::: example Is it prime? {#ex-test}
Decide whether $409$ and $391$ are prime.
::: solution
$\sqrt{409} \approx 20.2$, so we only need the primes $2, 3, 5, 7, 11, 13, 17, 19$. None divides $409$: it is odd, its digit sum $13$ is not a multiple of $3$, it does not end in $0$ or $5$, and $409 = 7\cdot 58 + 3 = 11\cdot 37 + 2 = 13\cdot 31 + 6 = 17 \cdot 24 + 1 = 19 \cdot 21 + 10$. So $409$ is prime.

$\sqrt{391} \approx 19.8$. Trying the primes in order, $391 = 17 \cdot 23$, so $391$ is composite. A quicker way to see it: $391 = 400 - 9 = 20^2 - 3^2 = (20-3)(20+3)$.
:::
:::

::: widget sieve
mode: sieve
n: 120
caption: The sieve of Eratosthenes. Each prime crosses out its multiples. Only the primes $2, 3, 5, 7$ are needed: since $11^2 = 121 > 120$, every composite number up to $120$ has a prime divisor at most $7$ — exactly [[#thm-prime-divisor]].
:::

## There are infinitely many primes

The primes thin out as numbers grow — there are $25$ primes below $100$ but only $21$ between $100$ and $200$. Do they ever stop? Euclid's answer, more than two thousand years old, is one of the most famous proofs in mathematics.

::: theorem Euclid's theorem {#thm-euclid}
There are infinitely many prime numbers.
:::

::: proof
Take any finite list of primes $p_1, p_2, \dots, p_k$. We show that there is a prime not on the list. Consider

$$
N = p_1 p_2 \cdots p_k + 1.
$$

By [[#thm-prime-divisor]], $N$ has a prime divisor $p$. If $p$ were one of the $p_i$, then $p$ would divide both $N$ and $p_1p_2\cdots p_k$, hence their difference $1$, which is impossible. So $p$ is a new prime. Since no finite list contains all the primes, there are infinitely many.
:::

::: warning N itself need not be prime
A common mistake is to think that $p_1 p_2 \cdots p_k + 1$ is always prime. It is not: $2\cdot3\cdot5\cdot7\cdot11\cdot13 + 1 = 30\,031 = 59 \cdot 509$. The proof only needs *some* prime divisor of $N$, and that divisor is new.
:::

::: widget sieve
mode: count
n: 1000
caption: The number of primes up to $x$, written $\pi(x)$, compared with $x/\ln x$. The staircase never stops climbing (Euclid), but it climbs more and more slowly.
:::

Primes never stop, but there are long gaps between them.

::: example A run of composite numbers {#ex-gap}
Find five consecutive whole numbers, none of which is prime. Then show that for every $n$ there are $n$ consecutive composite numbers.
::: solution
**Idea:** $k!$ is divisible by every number from $2$ to $k$, so adding $2, 3, \dots, k$ to it produces numbers with a known divisor.

Take $6! = 720$ and the numbers $722, 723, 724, 725, 726$. Then $2 \mid 720 + 2$, $3 \mid 720 + 3$, $4 \mid 720 + 4$, $5 \mid 720 + 5$, $6 \mid 720 + 6$, and each number is bigger than its divisor, so all five are composite.

In general, the $n$ numbers $(n+1)! + 2,\ (n+1)! + 3,\ \dots,\ (n+1)! + (n+1)$ are composite, because $j \mid (n+1)!$ and $j \mid j$ give $j \mid (n+1)! + j$ for $2 \le j \le n+1$. (There are smaller examples: $24, 25, 26, 27, 28$ already work. The point of the construction is that it works for *every* $n$.)
:::
:::

## Unique factorisation

Splitting a composite number again and again must stop, because the factors get smaller. For example $360 = 36 \cdot 10 = 6\cdot6\cdot2\cdot5 = 2\cdot3\cdot2\cdot3\cdot2\cdot5 = 2^3\cdot 3^2 \cdot 5$. If you start with $360 = 8 \cdot 45$ you reach the same primes. That this always happens is the most important fact about whole numbers.

::: theorem Fundamental theorem of arithmetic {#thm-fta}
Every whole number $n > 1$ can be written as a product of primes,

$$
n = p_1^{a_1}\, p_2^{a_2} \cdots p_k^{a_k}, \qquad p_1 < p_2 < \dots < p_k \text{ prime},\ a_i \ge 1,
$$ {#eq-factorisation}

and this **prime factorisation** is unique: apart from the order of the factors there is only one way to do it.
:::

::: proof {collapsed}
*Existence.* Suppose some numbers have no factorisation into primes, and let $n$ be the smallest. Then $n$ is not prime (a prime is its own factorisation), so $n = ab$ with $1 < a, b < n$. Both $a$ and $b$ are smaller than $n$, so they have factorisations; putting them together gives one for $n$, a contradiction.

*Uniqueness.* Suppose some numbers have two different factorisations, and let $n$ be the smallest:

$$
n = p_1 p_2 \cdots p_r = q_1 q_2 \cdots q_s,
$$

with $p_1 \le \dots \le p_r$ and $q_1 \le \dots \le q_s$ primes. No prime appears in both lists: otherwise we could cancel it and get a smaller number with two different factorisations. In particular $p_1 \neq q_1$; say $p_1 < q_1$. Now consider

$$
m = n - p_1 q_2 \cdots q_s = (q_1 - p_1)\, q_2 \cdots q_s = p_1\,(p_2\cdots p_r - q_2 \cdots q_s).
$$

Then $0 < m < n$, so $m$ has only one factorisation. The right-hand form shows that $p_1$ appears in it. In the middle form, factorise $q_1 - p_1$ into primes (if $q_1 - p_1 = 1$, there is nothing to factorise) and add $q_2, \dots, q_s$: this is the factorisation of $m$, so $p_1$ must appear in it. Since $p_1$ is none of the $q_i$, it appears in the factorisation of $q_1 - p_1$, so $p_1 \mid q_1 - p_1$, and therefore $p_1 \mid q_1$. But $q_1$ is prime and $1 < p_1 < q_1$, a contradiction. So no number has two different factorisations.
:::

Unique factorisation lets us read divisibility straight off the exponents.

::: corollary Divisors from the factorisation {#cor-divisors}
If $n = p_1^{a_1}\cdots p_k^{a_k}$, the positive divisors of $n$ are exactly the numbers $p_1^{b_1}\cdots p_k^{b_k}$ with $0 \le b_i \le a_i$ for each $i$. In particular, if a prime $p$ divides a product $ab$, then $p \mid a$ or $p \mid b$.
:::

::: proof
If $d \mid n$, write $n = de$. Factorising $d$ and $e$ and multiplying gives a factorisation of $n$; by uniqueness it is $p_1^{a_1}\cdots p_k^{a_k}$. So $d$ uses only the primes $p_i$, each with an exponent at most $a_i$. Conversely, each such product clearly divides $n$. For the last statement: the prime $p$ appears in the factorisation of $ab$, which is the factorisation of $a$ followed by that of $b$; so it appears in one of them.
:::

::: quiz
$n = 2^4 \cdot 3^2 \cdot 7$. Which of these divides $n$?
- [x] $2^3 \cdot 7$
- [ ] $2^5 \cdot 3$
- [x] $3^2 \cdot 2$
- [ ] $3 \cdot 5$
::: solution
By [[#cor-divisors]], a divisor may use only the primes $2, 3, 7$ with exponents at most $4, 2, 1$. $2^3\cdot 7$ and $2 \cdot 3^2$ qualify. $2^5 \cdot 3$ has too many $2$s, and $3 \cdot 5$ uses the prime $5$, which does not divide $n$.
:::
:::

## Counting and adding divisors

[[#cor-divisors]] turns counting divisors into counting choices of exponents.

::: theorem Number and sum of divisors {#thm-d-sigma}
Let $n = p_1^{a_1}\cdots p_k^{a_k}$. The number of positive divisors of $n$ is

$$
d(n) = (a_1 + 1)(a_2 + 1)\cdots(a_k + 1),
$$ {#eq-d}

and the sum of the positive divisors of $n$ is

$$
\sigma(n) = (1 + p_1 + \dots + p_1^{a_1})\cdots(1 + p_k + \dots + p_k^{a_k}) = \frac{p_1^{a_1+1}-1}{p_1 - 1}\cdots\frac{p_k^{a_k+1}-1}{p_k - 1}.
$$ {#eq-sigma}
:::

::: proof
A divisor is fixed by choosing each exponent $b_i$ from $0, 1, \dots, a_i$ — that is $a_i + 1$ choices — and different choices give different numbers by unique factorisation. Multiplying the numbers of choices gives [[#eq-d]].

For the sum, multiply out the product of brackets in [[#eq-sigma]]. Each term of the expansion takes one power $p_i^{b_i}$ from each bracket, so the terms are exactly the products $p_1^{b_1}\cdots p_k^{b_k}$ — every divisor once. The second form uses $1 + p + \dots + p^a = \dfrac{p^{a+1}-1}{p-1}$, which is [[olympiad-number-theory-1/divisibility-proofs]]'s factorisation $p^{a+1} - 1 = (p-1)(p^a + \dots + p + 1)$.
:::

::: example Divisors of 360 {#ex-360}
How many positive divisors does $360$ have, and what is their sum?
::: solution
$360 = 2^3 \cdot 3^2 \cdot 5$. By [[#eq-d]], $d(360) = (3+1)(2+1)(1+1) = 24$. By [[#eq-sigma]],

$$
\sigma(360) = (1+2+4+8)(1+3+9)(1+5) = 15 \cdot 13 \cdot 6 = 1170.
$$
:::
:::

::: example The smallest number with 12 divisors {#ex-12-divisors}
Find the smallest whole number with exactly $12$ positive divisors.
::: solution
**Idea:** [[#eq-d]] turns the condition into "a product of $(a_i + 1)$'s equals $12$"; list the ways and use the smallest primes with the largest exponents.

The ways to write $12$ as a product of factors greater than $1$ are $12$, $6\cdot 2$, $4 \cdot 3$, $3\cdot2\cdot2$. For each, the smallest number puts the biggest exponent on $2$, the next on $3$, and so on:

| $12 = $ | exponents | smallest $n$ |
|---|---|---|
| $12$ | $11$ | $2^{11} = 2048$ |
| $6\cdot 2$ | $5, 1$ | $2^5\cdot 3 = 96$ |
| $4\cdot 3$ | $3, 2$ | $2^3 \cdot 3^2 = 72$ |
| $3 \cdot 2 \cdot 2$ | $2, 1, 1$ | $2^2\cdot3\cdot5 = 60$ |

The smallest is $60$. Its divisors are $1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60$ — twelve of them.
:::
:::

Now the lockers. Locker $n$ ends open exactly when $d(n)$ is odd.

::: theorem Odd number of divisors {#thm-odd-d}
$d(n)$ is odd if and only if $n$ is a perfect square.
:::

::: proof
By [[#eq-d]], $d(n) = (a_1+1)\cdots(a_k+1)$ is odd exactly when every $a_i + 1$ is odd, that is, every exponent $a_i$ is even. And $n = p_1^{a_1}\cdots p_k^{a_k}$ with all $a_i$ even is the square of $p_1^{a_1/2}\cdots p_k^{a_k/2}$; conversely, squaring a number doubles all its exponents.
:::

::: example The lockers {#ex-lockers}
How many lockers are open at the end of the story at the start of this chapter?
::: solution
Locker $n$ is changed once for each divisor of $n$, starting closed. It ends open exactly when it is changed an odd number of times, so by [[#thm-odd-d]] exactly when $n$ is a perfect square. The squares up to $100$ are $1, 4, 9, \dots, 100$, so **$10$ lockers** are open.

There is also a pairing explanation: the divisors of $n$ come in pairs $d \leftrightarrow n/d$, such as $2 \leftrightarrow 18$ for $n = 36$. Only when $d = n/d$, that is $d^2 = n$, is a divisor paired with itself — and that happens only for squares.
:::
:::

## Primes in factorials

How many zeros does $100!$ end with? Each zero comes from a factor $10 = 2 \cdot 5$, and there are far more $2$s than $5$s in $100!$, so we need to count the factors $5$.

::: theorem Legendre's formula {#thm-legendre}
For a prime $p$, the exponent of $p$ in the prime factorisation of $n!$ is

$$
\left\lfloor \frac{n}{p} \right\rfloor + \left\lfloor \frac{n}{p^2} \right\rfloor + \left\lfloor \frac{n}{p^3} \right\rfloor + \cdots,
$$ {#eq-legendre}

where $\lfloor x \rfloor$ is the whole-number part of $x$. The sum stops once $p^j > n$.
:::

::: proof
The exponent of $p$ in $n! = 1 \cdot 2 \cdots n$ is the total of the exponents of $p$ in the numbers $1, \dots, n$. A number that is divisible by $p^j$ but not $p^{j+1}$ contributes $j$; count it once for each of $p, p^2, \dots, p^j$ that divides it. So the total is (how many of $1..n$ are divisible by $p$) $+$ (how many are divisible by $p^2$) $+ \cdots$, and the multiples of $p^j$ up to $n$ are $p^j, 2p^j, \dots$, of which there are $\lfloor n / p^j \rfloor$.
:::

::: example Zeros at the end of 100! {#ex-zeros}
How many zeros does $100!$ end with? What is the exponent of $2$ in $50!$?
::: solution
By [[#eq-legendre]] the exponent of $5$ in $100!$ is $\lfloor 100/5\rfloor + \lfloor 100/25 \rfloor = 20 + 4 = 24$ ($125 > 100$, so we stop). The exponent of $2$ is much bigger, so $100!$ contains $10^{24}$ but not $10^{25}$: it ends in **$24$ zeros**.

The exponent of $2$ in $50!$ is $25 + 12 + 6 + 3 + 1 = 47$ (dividing by $2, 4, 8, 16, 32$).
:::
:::

::: history
Euclid's *Elements* (around 300 BC) contains both the proof that there are infinitely many primes (Book IX, Proposition 20) and the fact that a prime dividing a product divides one of the factors (Book VII). Eratosthenes of Cyrene, in the third century BC, is credited with the sieve for listing primes. Perfect numbers such as $6$ and $28$, equal to the sum of their divisors other than themselves, were studied by the Greeks too: Euclid showed that $2^{k-1}(2^k - 1)$ is perfect whenever $2^k - 1$ is prime. Unique factorisation was used for centuries before Carl Friedrich Gauss stated and proved it carefully in his *Disquisitiones Arithmeticae* (1801).
:::

## Where this leads

Unique factorisation is used in nearly every chapter that follows. In [[olympiad-number-theory-1/gcd-and-euclid]] we compute greatest common divisors and least common multiples, both from factorisations and — much faster — without them; in [[olympiad-number-theory-1/parity-and-squares]] the fact that squares have even exponents becomes a powerful tool; and in [[olympiad-number-theory-2/prime-powers]] Legendre's formula is used to study binomial coefficients.

::: summary
- A prime has exactly two positive divisors; every $n > 1$ has a prime divisor, and a composite $n$ has one at most $\sqrt n$ ([[#thm-prime-divisor]]).
- There are infinitely many primes: $p_1\cdots p_k + 1$ has a prime divisor not on the list ([[#thm-euclid]]).
- Every $n > 1$ is a product of primes in exactly one way ([[#thm-fta]]); divisors are the products of the same primes with smaller or equal exponents ([[#cor-divisors]]).
- If a prime divides $ab$, it divides $a$ or $b$.
- For $n = p_1^{a_1}\cdots p_k^{a_k}$: $d(n) = (a_1+1)\cdots(a_k+1)$ and $\sigma(n) = \prod (1 + p_i + \dots + p_i^{a_i})$ ([[#thm-d-sigma]]).
- $d(n)$ is odd exactly for perfect squares ([[#thm-odd-d]]).
- The exponent of $p$ in $n!$ is $\lfloor n/p\rfloor + \lfloor n/p^2 \rfloor + \cdots$ ([[#thm-legendre]]).
:::

## Exercises

::: exercise Counting divisors {level=1 check="30"}
How many positive divisors does $720$ have?
::: solution
$720 = 2^4\cdot 3^2 \cdot 5$, so by [[#eq-d]] $d(720) = 5 \cdot 3 \cdot 2 = 30$.
:::
:::

::: exercise A hidden factorisation {level=1 check="23"}
Find the smallest prime factor of $667$.
::: hint
$667$ is close to $676 = 26^2$.
:::
::: solution
$667 = 676 - 9 = 26^2 - 3^2 = (26 - 3)(26 + 3) = 23 \cdot 29$. Trying $2, 3, 5, 7, 11, 13, 17, 19$ shows none of them divides $667$, so the smallest prime factor is $23$.
:::
:::

::: exercise Sum of divisors {level=2 check="465"}
Find the sum of all positive divisors of $200$.
::: solution
$200 = 2^3 \cdot 5^2$, so by [[#eq-sigma]] $\sigma(200) = (1+2+4+8)(1+5+25) = 15 \cdot 31 = 465$.
:::
:::

::: exercise Zeros of a factorial {level=2 check="31"}
How many zeros does $125!$ end with?
::: solution
By [[#eq-legendre]] the exponent of $5$ in $125!$ is $\lfloor 125/5 \rfloor + \lfloor 125/25 \rfloor + \lfloor 125/125 \rfloor = 25 + 5 + 1 = 31$. There are more $2$s than $5$s, so $125!$ ends in $31$ zeros.
:::
:::

::: exercise Square divisors {level=2 check="12"}
How many positive divisors of $3600$ are perfect squares?
::: hint
A square has only even exponents.
:::
::: solution
**Idea:** combine [[#cor-divisors]] (which exponents are allowed) with [[#thm-odd-d]]'s description of squares (all exponents even).

$3600 = 2^4 \cdot 3^2 \cdot 5^2$. A square divisor is $2^{b}3^{c}5^{e}$ with $b \in \{0, 2, 4\}$, $c \in \{0, 2\}$, $e \in \{0, 2\}$: that is $3 \cdot 2 \cdot 2 = 12$ divisors.
:::
:::

::: exercise Ten divisors {level=2 check="48"}
Find the smallest positive integer with exactly $10$ positive divisors.
::: solution
**Idea:** as in [[#ex-12-divisors]]. $10 = 10$ or $5 \cdot 2$, giving exponents $9$ or $4, 1$. The candidates are $2^9 = 512$ and $2^4\cdot 3 = 48$, so the answer is $48$. (Its divisors: $1, 2, 3, 4, 6, 8, 12, 16, 24, 48$.)
:::
:::

::: exercise Exactly three divisors {level=3}
Find all whole numbers that have exactly three positive divisors.
::: solution
**Idea:** $3$ is prime, so [[#eq-d]] leaves only one shape.

If $d(n) = (a_1+1)\cdots(a_k+1) = 3$, then, since $3$ is prime, there is only one bracket and it equals $3$: $k = 1$ and $a_1 = 2$. So $n = p^2$ for a prime $p$. Conversely $p^2$ has the three divisors $1, p, p^2$. The answer: exactly the squares of primes, $4, 9, 25, 49, 121, \dots$
:::
:::

::: exercise Mersenne numbers {level=3}
Prove that if $2^n - 1$ is prime, then $n$ is prime. Is the converse true?
::: hint
If $n = ab$, write $2^n - 1 = (2^a)^b - 1$ and use the rule for $x^b - y^b$.
:::
::: solution
**Idea:** a factorisation of $n$ gives a factorisation of $2^n - 1$.

Suppose $n$ is not prime. If $n = 1$, $2^1 - 1 = 1$ is not prime. Otherwise $n = ab$ with $1 < a, b < n$. Then $2^n - 1 = (2^a)^b - 1^b$ is divisible by $2^a - 1$ (by the rule $x - y \mid x^b - y^b$ of [[olympiad-number-theory-1/divisibility-proofs]]), and $1 < 2^a - 1 < 2^n - 1$ because $1 < a < n$. So $2^n - 1$ is composite. Hence if $2^n - 1$ is prime, $n$ is prime.

The converse is false: $11$ is prime but $2^{11} - 1 = 2047 = 23 \cdot 89$.
:::
:::

::: exercise Never prime {level=3}
Prove that $n^4 + 4$ is composite for every whole number $n > 1$.
::: hint
Add and subtract $4n^2$ to make a difference of two squares.
:::
::: solution
**Idea:** complete the square, then use $A^2 - B^2 = (A - B)(A + B)$.

$$
n^4 + 4 = (n^4 + 4n^2 + 4) - 4n^2 = (n^2 + 2)^2 - (2n)^2 = (n^2 - 2n + 2)(n^2 + 2n + 2).
$$

For $n > 1$ the smaller factor is $n^2 - 2n + 2 = (n-1)^2 + 1 \ge 2$, and the larger factor is less than $n^4 + 4$ (since the smaller factor is at least $2$). So $n^4 + 4$ is a product of two whole numbers greater than $1$, and is composite. For example $3^4 + 4 = 85 = 5 \cdot 17$.
:::
:::

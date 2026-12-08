How many zeros are there at the end of $1000!$? What is the highest power of $3$ that divides $10^{81} - 1$? Is the middle binomial coefficient $\binom{100}{50}$ divisible by $3$, by $5$, by $7$? Each question asks for the **exact** power of a prime in a large number — far too large to factorise directly. Yet each has a short answer: $249$ zeros, $3^6$, and "yes, no, no".

This chapter collects the tools for such questions. We name the exponent of a prime in a number, prove Legendre's formula for factorials and its elegant form in base $p$, read off the prime powers in binomial coefficients from the carries in an addition (Kummer's theorem), and prove the **lifting-the-exponent lemma**, which gives the exact power of $p$ in $x^n - y^n$. These are among the most used facts in olympiad number theory, especially in problems of the form "find all $n$ such that $p^n$ divides …".

## The exponent of a prime

::: definition The p-adic valuation {#def-valuation}
Let $p$ be a prime and $n \neq 0$ an integer. The **exponent of $p$ in $n$**, written $v_p(n)$, is the largest integer $k \ge 0$ with $p^k \mid n$. (It is also called the $p$-adic valuation of $n$.)
:::

So $v_2(40) = 3$, $v_5(40) = 1$, $v_3(40) = 0$, and $v_p(n)$ is just the exponent of $p$ in the prime factorisation of $n$. "Exactly $p^k$ divides $n$" means $v_p(n) = k$.

::: theorem Rules for valuations {#thm-valuation}
For non-zero integers $a$ and $b$:

1. $v_p(ab) = v_p(a) + v_p(b)$, and $v_p(a^n) = n\,v_p(a)$.
2. If $a + b \neq 0$, then $v_p(a + b) \ge \min\bigl(v_p(a), v_p(b)\bigr)$, with **equality** when $v_p(a) \neq v_p(b)$.
:::

::: proof
1. Write $a = p^{s}a'$ and $b = p^{t}b'$ with $p \nmid a'$, $p \nmid b'$. Then $ab = p^{s+t}a'b'$, and $p \nmid a'b'$ because $p$ is prime. So $v_p(ab) = s + t$. The power rule follows by repeating.

2. Say $s \le t$. Then $a + b = p^s(a' + p^{t-s}b')$, so $p^s \mid a + b$. If $s < t$, then $a' + p^{t-s}b' \equiv a' \not\equiv 0 \pmod p$, so the exponent is exactly $s$.
:::

The equality case in part 2 is used constantly: for example $v_2(2^{10} + 12) = v_2(2^{10} + 2^2 \cdot 3) = 2$, since the exponents $10$ and $2$ differ.

## Legendre's formula

We met this formula in [[olympiad-number-theory-1/primes-and-divisors]]; here it is with the notation of this chapter.

::: theorem Legendre's formula {#thm-legendre}
For a prime $p$ and $n \ge 1$,

$$
v_p(n!) = \left\lfloor \frac{n}{p} \right\rfloor + \left\lfloor \frac{n}{p^2} \right\rfloor + \left\lfloor \frac{n}{p^3} \right\rfloor + \cdots
$$ {#eq-legendre}

(the sum is finite: the terms are $0$ once $p^k > n$).
:::

::: proof
**Idea:** count each factor $p$ once in each "layer".

By [[#thm-valuation]], $v_p(n!) = \sum_{m=1}^{n} v_p(m)$. A number $m$ with $v_p(m) = j$ should be counted $j$ times; count it once for each $k = 1, \dots, j$, that is, once for each power $p^k$ that divides it. So

$$
v_p(n!) = \sum_{k \ge 1} \#\{m \le n : p^k \mid m\} = \sum_{k \ge 1} \left\lfloor \frac{n}{p^k} \right\rfloor,
$$

because the multiples of $p^k$ up to $n$ are $p^k, 2p^k, \dots, \lfloor n/p^k \rfloor p^k$.
:::

::: example Zeros at the end of 1000! {#ex-1000}
How many zeros does $1000!$ end with?
::: solution
**Idea:** each final zero is a factor $10 = 2 \cdot 5$, and there are fewer $5$s than $2$s.

$v_5(1000!) = 200 + 40 + 8 + 1 = 249$ and $v_2(1000!) = 500 + 250 + 125 + 62 + 31 + 15 + 7 + 3 + 1 = 994$. The number of zeros is $\min(249, 994) = 249$.
:::
:::

::: example The largest power of 12 in 100! {#ex-12}
Find the largest $k$ such that $12^k$ divides $100!$.
::: solution
**Idea:** $12 = 2^2 \cdot 3$ is not prime, so count each prime separately and see which one runs out first.

$v_2(100!) = 50 + 25 + 12 + 6 + 3 + 1 = 97$ and $v_3(100!) = 33 + 11 + 3 + 1 = 48$. Each factor $12$ uses two $2$s and one $3$. The $2$s allow $\lfloor 97/2 \rfloor = 48$ factors and the $3$s allow $48$. So $k = \min(48, 48) = 48$.
:::
:::

::: warning Legendre's formula is for primes
$\lfloor n/12 \rfloor + \lfloor n/144 \rfloor + \cdots$ does **not** give the power of $12$ in $n!$: for $n = 100$ it gives $8 + 0 = 8$, far below the true $48$, because a factor $12$ can be built from a $4$ in one number and a $3$ in another. For a composite base, factorise it into primes, apply [[#thm-legendre]] to each prime, and take the minimum of $\lfloor v_p(n!)/e \rfloor$ over the primes $p^e$ in the base.
:::

::: intuition Layers of a staircase
Draw the numbers $1, \dots, n$ in a row and put a stack of $v_p(m)$ blocks on each $m$. Legendre's formula counts the blocks layer by layer instead of stack by stack: the bottom layer has a block on every multiple of $p$, the next layer on every multiple of $p^2$, and so on. Counting rows instead of columns is the same "double counting" that appears throughout combinatorics.
:::

## Legendre's formula in base p

There is a neater way to add up [[#eq-legendre]]. Write $n$ in base $p$ ([[olympiad-number-theory-1/digits-and-bases]]): $n = a_k p^k + \dots + a_1 p + a_0$ with digits $0 \le a_i \le p - 1$, and let $s_p(n) = a_0 + a_1 + \dots + a_k$ be its **digit sum in base $p$**.

::: theorem Legendre's formula with digits {#thm-legendre-digits}
$$
v_p(n!) = \frac{n - s_p(n)}{p - 1}.
$$ {#eq-digits}
:::

::: proof
Dividing by $p^j$ and rounding down deletes the last $j$ digits: $\left\lfloor n/p^j \right\rfloor = a_k p^{k-j} + \dots + a_{j+1}p + a_j$. Adding over $j = 1, \dots, k$, the digit $a_i$ contributes $a_i(p^{i-1} + p^{i-2} + \dots + 1) = a_i \cdot \frac{p^i - 1}{p - 1}$. So

$$
v_p(n!) = \sum_{i=0}^{k} a_i\, \frac{p^i - 1}{p - 1} = \frac{\sum a_i p^i - \sum a_i}{p - 1} = \frac{n - s_p(n)}{p - 1}.
$$
:::

For $p = 2$ this says $v_2(n!) = n - s_2(n)$, where $s_2(n)$ is the number of ones in the binary form of $n$. For example $2026 = 11111101010_2$ has eight ones, so $v_2(2026!) = 2018$.

::: example 2ⁿ never divides n! {#ex-2n}
Prove that $2^n \nmid n!$ for every $n \ge 1$, and find all $n$ with $2^{n-1} \mid n!$.
::: solution
**Idea:** with [[#eq-digits]], both questions are about the number of binary ones.

$v_2(n!) = n - s_2(n)$, and $s_2(n) \ge 1$ for $n \ge 1$, so $v_2(n!) \le n - 1 < n$ and $2^n \nmid n!$.

$2^{n-1} \mid n!$ means $n - s_2(n) \ge n - 1$, that is, $s_2(n) \le 1$: $n$ has a single binary one. So $2^{n-1} \mid n!$ exactly when $n$ is a power of $2$. (Check: $4! = 24 = 2^3 \cdot 3$, while $v_2(6!) = v_2(720) = 4 < 5$.)
:::
:::

::: widget sequence
a: sum(floor(n/2^k), k, 1, 12)
N: 64
start: 1
caption: The exponent $v_2(n!)$ for $n = 1, \dots, 64$. It stays just below the line $n$: the gap is exactly the number of binary ones of $n$, by [[#eq-digits]]. The gap is $1$ — the largest possible value — exactly at the powers of two $1, 2, 4, 8, 16, 32, 64$.
:::

::: remark How big is v_p(n!)?
Since $1 \le s_p(n)$, [[#eq-digits]] gives the bounds

$$
\frac{n}{p - 1} - \log_p(n) - 1 \;\le\; v_p(n!) \;<\; \frac{n}{p - 1}
$$

(the digit sum is at most $(p - 1)$ times the number of digits). So $v_p(n!)$ is roughly $\frac{n}{p-1}$: about $n$ factors $2$, $\frac n4$ factors $5$, $\frac n6$ factors $7$. The upper bound alone is often enough in problems: for example, $p^{n} \nmid n!$ for every prime $p$ and every $n \ge 1$, since $v_p(n!) < \frac{n}{p-1} \le n$.
:::

::: widget plot
f: floor(x/5) + floor(x/25) + floor(x/125); x/4
x: 0, 200
labels: $v_5(n!)$; $n/4$
caption: The number of factors $5$ in $n!$ (a staircase) against the line $n/4$. The staircase always stays below the line, and the gap is $s_5(n)/4$. It jumps by $1$ at multiples of $5$, by $2$ at multiples of $25$ (such as $n = 25, 50, 75$) and by $3$ at $n = 125$.
:::

## Prime powers in binomial coefficients

Since $\binom{m+n}{m} = \frac{(m+n)!}{m!\,n!}$, Legendre's formula gives $v_p\binom{m+n}{m}$ as a difference. Ernst Kummer noticed that this difference counts something simple.

::: theorem Kummer's theorem {#thm-kummer}
For a prime $p$ and $m, n \ge 0$, $v_p\binom{m+n}{m}$ equals the number of **carries** when $m$ and $n$ are added in base $p$.
:::

::: proof
By [[#eq-legendre]],

$$
v_p\binom{m+n}{m} = \sum_{k \ge 1} \left( \left\lfloor \frac{m+n}{p^k} \right\rfloor - \left\lfloor \frac{m}{p^k} \right\rfloor - \left\lfloor \frac{n}{p^k} \right\rfloor \right).
$$

Write $m = q_1 p^k + r_1$ and $n = q_2 p^k + r_2$ with $0 \le r_1, r_2 < p^k$; then $m + n = (q_1 + q_2)p^k + (r_1 + r_2)$ with $0 \le r_1 + r_2 < 2p^k$. So the $k$-th bracket equals $\left\lfloor \frac{r_1 + r_2}{p^k} \right\rfloor$, which is $1$ if $r_1 + r_2 \ge p^k$ and $0$ otherwise. But $r_1$ and $r_2$ are the numbers formed by the last $k$ digits of $m$ and $n$, and $r_1 + r_2 \ge p^k$ says exactly that adding those last $k$ digits overflows: there is a carry from position $k-1$ into position $k$. So the sum counts the carries.
:::

::: example The middle binomial coefficient {#ex-100-50}
Which of the primes $2$, $3$, $5$, $7$ divide $\binom{100}{50}$, and to which powers?
::: solution
**Idea:** add $50 + 50$ in each base and count carries ([[#thm-kummer]]).

- Base $2$: $50 = 110010_2$. Doubling shifts the digits left; a carry happens at each digit $1$, so there are $3$ carries: $v_2 = 3$.
- Base $3$: $50 = 1212_3$. Adding $1212 + 1212$ from the right: $2 + 2 = 4 = 11_3$ (write $1$, carry), $1 + 1 + 1 = 3 = 10_3$ (carry), $2 + 2 + 1 = 5 = 12_3$ (carry), $1 + 1 + 1 = 10_3$ (carry). Four carries: $v_3 = 4$, and the sum is $10201_3 = 100$.
- Base $5$: $50 = 200_5$, and $200 + 200 = 400$ with no carry: $5 \nmid \binom{100}{50}$.
- Base $7$: $50 = 101_7$, and $101 + 101 = 202$ with no carry: $7 \nmid \binom{100}{50}$.

So $2^3$ and $3^4$ divide $\binom{100}{50}$ exactly, and $5$ and $7$ do not divide it at all.
:::
:::

::: corollary Central binomial coefficients {#cor-central}
For $n \ge 1$, $v_2\binom{2n}{n} = s_2(n)$, the number of ones in the binary form of $n$. In particular $\binom{2n}{n}$ is always even, and it is $\equiv 2 \pmod 4$ exactly when $n$ is a power of $2$.
:::

::: proof
Adding $n + n$ in binary shifts the digits one place to the left: at every position where $n$ has a digit $1$, the column sum is $1 + 1$ (plus any incoming carry), which is at least $2$, so there is a carry out; where $n$ has a $0$, the column sum is $0 + 0$ plus at most $1$, so no carry. The number of carries is therefore the number of ones of $n$, and [[#thm-kummer]] finishes the proof. Alternatively, by [[#eq-digits]], $v_2\binom{2n}{n} = (2n - s_2(2n)) - 2(n - s_2(n)) = s_2(n)$, since $s_2(2n) = s_2(n)$.
:::

::: quiz
For a prime $p$ and $1 \le k \le p - 1$, how many carries occur when $k$ and $p - k$ are added in base $p$?
- [ ] $0$, so $p \nmid \binom{p}{k}$
- [x] $1$, so $p$ divides $\binom{p}{k}$ exactly once
- [ ] $k$, so $p^k \mid \binom pk$
::: solution
$k$ and $p - k$ are single digits in base $p$ whose sum is $p = 10_p$: exactly one carry. So $v_p\binom{p}{k} = 1$ — the fact used in the second proof of Fermat's little theorem in [[olympiad-number-theory-2/fermat-and-euler]].
:::
:::

::: warning Floor of a sum
The proof of [[#thm-kummer]] used $\lfloor x + y \rfloor - \lfloor x \rfloor - \lfloor y \rfloor \in \{0, 1\}$. It is **not** true that $\lfloor x + y \rfloor = \lfloor x \rfloor + \lfloor y \rfloor$ in general: $\lfloor 0.6 + 0.6 \rfloor = 1$ but $\lfloor 0.6 \rfloor + \lfloor 0.6 \rfloor = 0$. That extra $1$ is exactly a carry.
:::

## Lifting the exponent

Now differences of powers. How often does $3$ divide $10^{81} - 1$? Since $x - y$ divides $x^n - y^n$, we know $9 \mid 10^{81} - 1$, but the exact power is a different matter. The answer is given by a lemma that every olympiad student uses, known by the initials **LTE**.

::: theorem Lifting the exponent (odd primes) {#thm-lte}
Let $p$ be an **odd** prime and $x, y$ integers with $p \mid x - y$, $p \nmid x$ and $p \nmid y$. Then for every $n \ge 1$,

$$
v_p(x^n - y^n) = v_p(x - y) + v_p(n).
$$ {#eq-lte}

If moreover $n$ is odd and $p \mid x + y$, then $v_p(x^n + y^n) = v_p(x + y) + v_p(n)$.
:::

::: proof
We use the factorisation $x^n - y^n = (x - y)\,S_n$ with $S_n = x^{n-1} + x^{n-2}y + \dots + y^{n-1}$.

*Step 1: if $p \nmid n$, then $v_p(x^n - y^n) = v_p(x - y)$.* Since $y \equiv x \pmod p$, each of the $n$ terms of $S_n$ is $\equiv x^{n-1}$, so $S_n \equiv n x^{n-1} \not\equiv 0 \pmod p$. Hence $v_p(S_n) = 0$.

*Step 2: $v_p(x^p - y^p) = v_p(x - y) + 1$.* Write $y = x + t$ with $p \mid t$. By the binomial expansion, $y^i = (x + t)^i \equiv x^i + i x^{i-1} t \pmod{p^2}$, because the remaining terms contain $t^2$. So, modulo $p^2$,

$$
S_p = \sum_{i=0}^{p-1} x^{p-1-i} y^i \equiv \sum_{i=0}^{p-1}\left(x^{p-1} + i x^{p-2} t\right) = p\,x^{p-1} + \frac{p(p-1)}{2}\, x^{p-2} t.
$$

As $p$ is odd, $\frac{p-1}{2}$ is an integer, so the last term is $p \cdot \frac{p-1}{2} \cdot x^{p-2} t$, divisible by $p^2$ because $p \mid t$. Hence $S_p \equiv p x^{p-1} \pmod{p^2}$, and since $p \nmid x$, $v_p(S_p) = 1$.

*Step 3: general $n$.* Write $n = p^a m$ with $p \nmid m$. Apply Step 2 to $x, y$, then to $x^p, y^p$ (which again satisfy the hypotheses), and so on $a$ times: $v_p(x^{p^a} - y^{p^a}) = v_p(x - y) + a$. Then Step 1 with $x^{p^a}, y^{p^a}$ and exponent $m$ adds nothing. So $v_p(x^n - y^n) = v_p(x - y) + a$.

For the second statement, replace $y$ by $-y$: as $n$ is odd, $x^n - (-y)^n = x^n + y^n$.
:::

::: example Powers of 3 in 10⁸¹ − 1 {#ex-10-81}
Find the largest $k$ with $3^k \mid 10^{81} - 1$.
::: solution
**Idea:** $x = 10$, $y = 1$, $p = 3$: the hypotheses hold since $3 \mid 10 - 1$ and $3 \nmid 10, 1$.

By [[#eq-lte]], $v_3(10^{81} - 1) = v_3(9) + v_3(81) = 2 + 4 = 6$. So $k = 6$. (Note that $10^{81} - 1 = 999\dots9$, eighty-one nines, is $9$ times the repunit with $81$ ones, so this also says that the repunit is divisible by $3^4$ but not $3^5$.)
:::
:::

::: example A family of exact divisibilities {#ex-2-3k}
Prove that $3^{k+1}$ divides $2^{3^k} + 1$ exactly (that is, $3^{k+2}$ does not) for every $k \ge 0$.
::: solution
**Idea:** the "$+$" form of LTE, with $x = 2$, $y = 1$ and the odd exponent $n = 3^k$.

$3 \mid 2 + 1$ and $3 \nmid 2$, $3 \nmid 1$, so $v_3(2^{3^k} + 1) = v_3(3) + v_3(3^k) = 1 + k$. Check for $k = 1$: $2^3 + 1 = 9 = 3^2$; for $k = 2$: $2^9 + 1 = 513 = 27 \cdot 19$.
:::
:::

For $p = 2$ the formula [[#eq-lte]] is false: $v_2(3^2 - 1) = v_2(8) = 3$, but $v_2(3 - 1) + v_2(2) = 2$. Step 2 failed because $\frac{p - 1}{2}$ is not an integer. The correct version has an extra term.

::: theorem Lifting the exponent for p = 2 {#thm-lte-2}
Let $x, y$ be odd and $n$ even. Then

$$
v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1.
$$

If $n$ is odd, $v_2(x^n - y^n) = v_2(x - y)$.
:::

::: proof
*Odd $n$:* as in Step 1 above, $S_n$ is a sum of $n$ odd terms, which is odd.

*Even $n$:* write $n = 2^a m$ with $a \ge 1$, $m$ odd. Repeatedly factorising differences of squares,

$$
x^{2^a} - y^{2^a} = (x - y)(x + y)(x^2 + y^2)(x^4 + y^4)\cdots(x^{2^{a-1}} + y^{2^{a-1}}).
$$

For $j \ge 1$, $x^{2^j}$ and $y^{2^j}$ are odd squares, so each is $\equiv 1 \pmod 4$ ([[olympiad-number-theory-1/parity-and-squares]]) and their sum is $\equiv 2 \pmod 4$: each of the $a - 1$ factors $x^{2^j} + y^{2^j}$ contributes exactly one $2$. Hence $v_2(x^{2^a} - y^{2^a}) = v_2(x - y) + v_2(x + y) + a - 1$. Finally $x^n - y^n = X^m - Y^m$ with the odd numbers $X = x^{2^a}$, $Y = y^{2^a}$ and odd $m$, which by the odd case has the same $2$-exponent as $X - Y$.
:::

::: example 3¹⁰²⁴ − 1 {#ex-3-1024}
Find $v_2(3^{1024} - 1)$.
::: solution
By [[#thm-lte-2]] with $x = 3$, $y = 1$, $n = 1024 = 2^{10}$: $v_2(3^{1024} - 1) = v_2(2) + v_2(4) + 10 - 1 = 1 + 2 + 9 = 12$.
:::
:::

::: example A huge exponent {#ex-smallest-n}
Find the smallest positive integer $n$ such that $2^{2026}$ divides $3^n - 1$.
::: solution
**Idea:** LTE turns the condition into an inequality for $v_2(n)$.

If $n$ is odd, $v_2(3^n - 1) = v_2(3 - 1) = 1 < 2026$ by [[#thm-lte-2]]. If $n$ is even, $v_2(3^n - 1) = 1 + 2 + v_2(n) - 1 = 2 + v_2(n)$. We need $2 + v_2(n) \ge 2026$, that is, $2^{2024} \mid n$. The smallest such $n$ is $2^{2024}$.

Without LTE we would only know, from Euler's theorem, that $n = \varphi(2^{2026}) = 2^{2025}$ works; LTE shows that half of it is enough and that nothing smaller is.
:::
:::

::: quiz
What is $v_5(6^{125} - 1)$?
- [ ] $1$
- [ ] $3$
- [x] $4$
- [ ] $125$
::: solution
LTE with $p = 5$, $x = 6$, $y = 1$: $5 \mid 6 - 1$ and $5 \nmid 6$, so $v_5(6^{125} - 1) = v_5(5) + v_5(125) = 1 + 3 = 4$.
:::
:::

::: warning Check the hypotheses of LTE
LTE needs $p \mid x - y$ **and** $p \nmid x, y$. If $p \nmid x - y$, there is nothing to lift: by Fermat, $p$ may still divide $x^n - y^n$ (for example $7 \mid 2^3 - 1$ although $7 \nmid 2 - 1$); then first pass to $x^d - y^d$ with $d$ the order, and apply LTE to that. If $p \mid x$ and $p \mid y$, take out the common factors first. And for $p = 2$, use [[#thm-lte-2]].
:::

::: history
The formula for the power of a prime in $n!$ is named after Adrien-Marie Legendre, who included it in his work on number theory around 1800. In 1852 Ernst Kummer, studying binomial coefficients, proved that the power of $p$ in $\binom{m+n}{m}$ is the number of carries when $m$ and $n$ are added in base $p$. Édouard Lucas found in 1878 a related rule for $\binom{n}{k}$ modulo a prime, which explains the fractal patterns in Pascal's triangle coloured by remainders. The name "lifting the exponent" for [[#thm-lte]] is a modern one, from olympiad training.
:::

## Where this leads

LTE is the standard tool for equations such as $x^n - y^n = p^k$ and for problems "find all $n$ such that $p^k \mid a^n - 1$"; several appear in [[olympiad-number-theory-2/nt-problem-solving]]. Kummer's theorem explains the patterns of odd and even entries in Pascal's triangle from [[olympiad-combinatorics-1/paths-and-pascal]]. Legendre's formula also gives quick proofs that certain fractions of factorials are integers: to show that $\frac{(2m)!\,(2n)!}{m!\,n!\,(m+n)!}$ is an integer, it is enough to check that every prime appears in the numerator at least as often as in the denominator, which reduces to an inequality between floor functions. And valuations are the language of much of university number theory, where $v_p$ leads to the $p$-adic numbers, a number system in which high powers of $p$ count as small.

::: summary
- $v_p(n)$ is the exponent of $p$ in $n$; $v_p(ab) = v_p(a) + v_p(b)$, and $v_p(a + b) = \min$ when the two valuations differ ([[#thm-valuation]]).
- **Legendre:** $v_p(n!) = \sum_k \lfloor n/p^k \rfloor = \frac{n - s_p(n)}{p - 1}$ ([[#thm-legendre]], [[#thm-legendre-digits]]); in particular $v_2(n!) = n - (\text{binary ones of } n)$.
- **Kummer:** $v_p\binom{m+n}{m}$ is the number of carries when adding $m$ and $n$ in base $p$ ([[#thm-kummer]]).
- **LTE** (odd $p$, $p \mid x - y$, $p \nmid xy$): $v_p(x^n - y^n) = v_p(x - y) + v_p(n)$ ([[#thm-lte]]).
- **LTE for $2$** ($x, y$ odd, $n$ even): $v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1$ ([[#thm-lte-2]]).
:::

## Exercises

::: exercise Zeros of 2026! {level=1 check="505"}
How many zeros does $2026!$ end with?
::: solution
$v_5(2026!) = 405 + 81 + 16 + 3 = 505$, and there are more factors $2$ than $5$, so $2026!$ ends in $505$ zeros.
:::
:::

::: exercise Twos in 50! {level=1 check="47"}
Find $v_2(50!)$ in two ways.
::: solution
Legendre: $25 + 12 + 6 + 3 + 1 = 47$. Digits: $50 = 110010_2$ has three ones, so $v_2(50!) = 50 - 3 = 47$.
:::
:::

::: exercise Threes in a binomial coefficient {level=2 check="4"}
Find $v_3\binom{100}{50}$ using Legendre's formula, and compare with [[#ex-100-50]].
::: solution
$v_3(100!) = 33 + 11 + 3 + 1 = 48$ and $v_3(50!) = 16 + 5 + 1 = 22$. So $v_3\binom{100}{50} = 48 - 2 \cdot 22 = 4$, matching the four carries found in [[#ex-100-50]].
:::
:::

::: exercise Powers of 7 {level=2 check="4"}
Find the largest $k$ such that $7^k$ divides $8^{343} - 1$.
::: solution
**Idea:** LTE with $p = 7$, $x = 8$, $y = 1$ ($7 \mid 8 - 1$, $7 \nmid 8$).

$v_7(8^{343} - 1) = v_7(7) + v_7(343) = 1 + 3 = 4$.
:::
:::

::: exercise Powers of 2 {level=2 check="10"}
Find $v_2(5^{256} - 1)$.
::: solution
**Idea:** [[#thm-lte-2]] with $x = 5$, $y = 1$, $n = 256 = 2^8$.

$v_2(5 - 1) + v_2(5 + 1) + v_2(256) - 1 = 2 + 1 + 8 - 1 = 10$.
:::
:::

::: exercise Primes between n and 2n {level=2}
Prove that the product of all primes $p$ with $n < p \le 2n$ divides $\binom{2n}{n}$.
::: solution
**Idea:** each such prime appears in $(2n)!$ but not in $(n!)^2$.

For a prime $p$ with $n < p \le 2n$: $p \le 2n < 2p$, so by Legendre $v_p((2n)!) = \lfloor 2n/p \rfloor = 1$ (higher terms vanish because $p^2 > 2n$ for $n \ge 2$; for $n = 1$ the only prime is $2$ and $\binom21 = 2$). And $v_p(n!) = 0$ since $p > n$. So $v_p\binom{2n}{n} = 1 - 0 - 0 = 1$. As distinct primes each dividing a number have their product dividing it, the product of these primes divides $\binom{2n}{n}$.

(This, together with $\binom{2n}{n} < 4^n$, is the first step in the proof that the product of the primes up to $n$ is less than $4^n$.)
:::
:::

::: exercise Rows of odd numbers {level=3}
Find all $n \ge 1$ such that every binomial coefficient $\binom{n}{k}$, $0 \le k \le n$, is odd.
::: hint
By Kummer, $\binom nk$ is odd if and only if adding $k$ and $n - k$ in binary has no carries.
:::
::: solution
**Idea:** "no carries for every split of $n$" forces every binary digit of $n$ to be $1$.

By [[#thm-kummer]] with $p = 2$, $\binom{n}{k}$ is odd exactly when $k + (n - k)$ in binary has no carries, that is, when the binary ones of $k$ are among the binary ones of $n$ (each digit of $n$ is then the sum of the corresponding digits of $k$ and $n - k$, without overflow).

If $n = 2^m - 1 = 11\dots1_2$, every $k \le n$ has its ones among the ones of $n$, so all $\binom nk$ are odd. If $n$ is not of this form, it has a binary digit $0$ at some position below its leading $1$, say at position $j$. Take $k = 2^j < n$. Then $k$ has a one where $n$ has a zero, so adding $k$ and $n - k$ must produce a carry, and $\binom{n}{2^j}$ is even. So the answer is $n = 2^m - 1$: $1, 3, 7, 15, \dots$
:::
:::

::: exercise When 2ⁿ divides 3ⁿ − 1 {level=3}
Find all positive integers $n$ with $2^n \mid 3^n - 1$.
::: hint
Separate odd and even $n$, and use [[#thm-lte-2]]. Compare $n$ with $2 + v_2(n)$.
:::
::: solution
**Idea:** LTE gives the exact power of $2$, which grows only like $\log_2 n$ while the requirement grows like $n$.

If $n$ is odd, $v_2(3^n - 1) = v_2(3 - 1) = 1$, so we need $n \le 1$: $n = 1$ works ($2 \mid 2$).

If $n$ is even, $v_2(3^n - 1) = v_2(2) + v_2(4) + v_2(n) - 1 = 2 + v_2(n)$. We need $n \le 2 + v_2(n)$. Write $n = 2^a m$ with $a \ge 1$ and $m$ odd: $2^a m \le 2 + a$. Since $2^a \ge a + 1$ with equality only for $a = 1$, this requires $m = 1$ and $2^a \le a + 2$, so $a = 1$ or $a = 2$: $n = 2$ ($3^2 - 1 = 8$, $4 \mid 8$) and $n = 4$ ($3^4 - 1 = 80 = 16 \cdot 5$, $16 \mid 80$). For $a \ge 3$, $2^a \ge 8 > a + 2$.

So $n \in \{1, 2, 4\}$.
:::
:::

::: exercise A coefficient with one carry {level=3 check="1"}
Find $v_3\binom{2026}{1000}$.
::: hint
$2026 = 2210001_3$ and $1000 = 1101001_3$.
:::
::: solution
**Idea:** Kummer: count the carries in $1000 + 1026$ in base $3$.

$1000 = 1101001_3$ ($729 + 243 + 27 + 1$) and $1026 = 1102000_3$ ($729 + 243 + 54$). Adding from the right:

| position | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|---|
| $1000$ | 1 | 1 | 0 | 1 | 0 | 0 | 1 |
| $1026$ | 1 | 1 | 0 | 2 | 0 | 0 | 0 |
| sum | 2 | 2 | 1 | 0 | 0 | 0 | 1 |

At position $3$, $1 + 2 = 3 = 10_3$: write $0$, carry $1$, so position $4$ gets $0 + 0 + 1 = 1$. No other position overflows. One carry, so $v_3\binom{2026}{1000} = 1$, and the sum is $2210001_3 = 1458 + 486 + 81 + 1 = 2026$, as it should be.
:::
:::

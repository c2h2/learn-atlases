Today is Monday. What day of the week will it be in $1000$ days? You do not need a calendar: the days of the week repeat every $7$ days, and $1000 = 7 \cdot 142 + 6$, so after $142$ full weeks we are back on a Monday, and $6$ more days bring us to **Sunday**. Only the remainder $6$ mattered; the $142$ weeks did not.

This is the idea of the whole chapter. In many problems — days of the week, last digits, divisibility — only remainders matter, and we can throw away whole multiples of some number $n$ at every step. Calculating this way is called **arithmetic modulo $n$**. It turns questions like "what is the last digit of $7^{2026}$?" or "what is the remainder when $2^{100}$ is divided by $7$?" into a few lines of work.

## Congruence

::: definition Congruence modulo n {#def-congruence}
Let $n \ge 2$ be a whole number. Two integers $a$ and $b$ are **congruent modulo $n$**, written

$$
a \equiv b \pmod n,
$$

if $n \mid a - b$. The number $n$ is called the **modulus**.
:::

For example $17 \equiv 2 \pmod 5$ because $5 \mid 15$; $1000 \equiv 6 \pmod 7$; $-1 \equiv 9 \pmod{10}$; and $38 \equiv 0 \pmod{19}$, since "$\equiv 0 \pmod n$" just means "is a multiple of $n$". Think of a clock with $n$ hours: congruent numbers land on the same hour.

::: theorem Same remainder {#thm-same-remainder}
$a \equiv b \pmod n$ if and only if $a$ and $b$ leave the same remainder on division by $n$. Every integer is congruent to exactly one of $0, 1, \dots, n-1$ (its remainder).
:::

::: proof
Write $a = qn + r$ and $b = q'n + r'$ with $0 \le r, r' \le n - 1$. Then $a - b = (q - q')n + (r - r')$. If $r = r'$, this is a multiple of $n$. Conversely, if $n \mid a - b$, then $n \mid r - r'$; but $-(n-1) \le r - r' \le n - 1$, and the only multiple of $n$ in that range is $0$, so $r = r'$. The second sentence follows: $a \equiv r \pmod n$ for its remainder $r$, and no two of $0, 1, \dots, n-1$ are congruent.
:::

Remainders are always taken in the range $0$ to $n - 1$, also for negative numbers: $-13 = 5\cdot(-3) + 2$, so $-13$ leaves remainder $2$ on division by $5$, and $-13 \equiv 2 \pmod 5$.

::: widget modular
n: 7
mode: clock
a: 3
caption: Clock arithmetic modulo $7$ — the days of the week. Adding $7$ goes once round the clock and lands in the same place, so numbers that differ by a multiple of $7$ are congruent. Change $n$ to $12$ for an ordinary clock.
:::

## Calculating with congruences

Congruences can be added, subtracted and multiplied just like equations. This is what makes them powerful.

::: theorem Congruences respect + and × {#thm-arith}
If $a \equiv b \pmod n$ and $c \equiv d \pmod n$, then

$$
a + c \equiv b + d, \qquad a - c \equiv b - d, \qquad ac \equiv bd, \qquad a^k \equiv b^k \pmod n
$$

for every whole number $k \ge 1$.
:::

::: proof
We know $n \mid a - b$ and $n \mid c - d$. For sums, $(a + c) - (b + d) = (a - b) + (c - d)$ is a sum of multiples of $n$; differences are the same. For products, the trick is to add and subtract $bc$:

$$
ac - bd = (ac - bc) + (bc - bd) = (a - b)c + b(c - d),
$$

again a sum of multiples of $n$. Applying the product rule $k - 1$ times to $a \equiv b$ with itself gives $a^k \equiv b^k$.
:::

So in any calculation made of $+$, $-$ and $\times$, we may replace any number by anything congruent to it — usually its remainder, or a small negative number.

::: example Remainders without big numbers {#ex-product}
Find the remainder of $2026 \cdot 2027 \cdot 2028$ on division by $7$.
::: solution
$2023 = 7 \cdot 289$, so $2026 \equiv 3$, $2027 \equiv 4$, $2028 \equiv 5 \pmod 7$. By [[#thm-arith]],

$$
2026 \cdot 2027 \cdot 2028 \equiv 3 \cdot 4 \cdot 5 = 60 = 56 + 4 \equiv 4 \pmod 7.
$$

The remainder is $4$ — and we never multiplied the large numbers.
:::
:::

::: example The divisibility rules in one line {#ex-rules}
Use congruences to prove the rules for $9$ and $11$ from [[olympiad-number-theory-1/divisibility-proofs]].
::: solution
**Idea:** reduce the base $10$ first, then every power of it follows by [[#thm-arith]].

Since $10 \equiv 1 \pmod 9$, every power $10^j \equiv 1^j = 1 \pmod 9$, so

$$
\overline{a_k\dots a_1a_0} = a_k 10^k + \dots + a_1 10 + a_0 \equiv a_k + \dots + a_1 + a_0 \pmod 9.
$$

Since $10 \equiv -1 \pmod{11}$, $10^j \equiv (-1)^j$, so the number is $\equiv a_0 - a_1 + a_2 - \cdots \pmod{11}$. The proofs that took half a page before now take one line each.
:::
:::

::: quiz
Which of these are true?
- [x] $100 \equiv 2 \pmod 7$
- [x] $-1 \equiv 12 \pmod{13}$
- [ ] $25 \equiv 4 \pmod 6$
- [x] $3^{10} \equiv 1 \pmod{8}$
::: solution
$100 - 2 = 98 = 7 \cdot 14$: true. $12 - (-1) = 13$: true. $25 - 4 = 21$, which is not a multiple of $6$: false ($25 \equiv 1 \pmod 6$). $3^2 = 9 \equiv 1 \pmod 8$, so $3^{10} = (3^2)^5 \equiv 1^5 = 1 \pmod 8$: true.
:::
:::

::: warning You cannot always divide
Congruences can be multiplied, but **not divided** in general. For example $2 \cdot 3 \equiv 2 \cdot 8 \pmod{10}$ (both are $\equiv 6$), but $3 \not\equiv 8 \pmod{10}$. Cancelling the $2$ fails because $2$ and $10$ share a factor. You *may* cancel a factor that is coprime to the modulus — see [[#thm-cancel]].
:::

## Last digits and large powers

The last digit of a number is its remainder modulo $10$, and the last two digits form its remainder modulo $100$. To find the remainder of a huge power, look for a small power that is $\equiv 1$ (or $\equiv -1$); after that the powers repeat in a cycle.

::: example The last digit of 7^2026 {#ex-last-digit}
Find the last digit of $7^{2026}$.
::: solution
**Idea:** find a power of $7$ that is $\equiv 1 \pmod{10}$; then the powers repeat.

Modulo $10$: $7^1 \equiv 7$, $7^2 = 49 \equiv 9$, $7^3 \equiv 9 \cdot 7 = 63 \equiv 3$, $7^4 \equiv 3 \cdot 7 = 21 \equiv 1$. So the last digits repeat with period $4$: $7, 9, 3, 1, 7, 9, 3, 1, \dots$ Since $2026 = 4 \cdot 506 + 2$,

$$
7^{2026} = (7^4)^{506} \cdot 7^2 \equiv 1^{506} \cdot 49 \equiv 9 \pmod{10}.
$$

The last digit is $9$.
:::
:::

::: widget modular
n: 10
mode: powers
a: 7
caption: The powers of $7$ modulo $10$, that is, the last digits of $7, 49, 343, 2401, \dots$. They repeat every $4$ steps. Try $a = 2$, $3$, $4$ and $9$: the cycle of last digits always has length $1$, $2$ or $4$.
:::

::: example Powers of 2 modulo 7, and a negative trick {#ex-powers}
(a) Find the remainder when $2^{100}$ is divided by $7$. (b) Find the last two digits of $99^{99}$.
::: solution
(a) $2^3 = 8 \equiv 1 \pmod 7$. Since $100 = 3\cdot 33 + 1$, $2^{100} = (2^3)^{33}\cdot 2 \equiv 1 \cdot 2 = 2 \pmod 7$. The remainder is $2$.

(b) **Idea:** $99$ is close to $100$, so use a *negative* representative. $99 \equiv -1 \pmod{100}$, so $99^{99} \equiv (-1)^{99} = -1 \equiv 99 \pmod{100}$. The last two digits are $99$.
:::
:::

::: example Last two digits {#ex-last-two}
Find the last two digits of $3^{2026}$.
::: solution
**Idea:** work modulo $100$ and look for a power of $3$ that is $\equiv 1$; squaring step by step keeps the numbers small.

$3^4 = 81 \equiv -19 \pmod{100}$. Then $3^8 \equiv (-19)^2 = 361 \equiv 61$, $3^{16} \equiv 61^2 = 3721 \equiv 21$, and $3^{20} = 3^{16}\cdot 3^4 \equiv 21 \cdot 81 = 1701 \equiv 1 \pmod{100}$.

So powers of $3$ repeat modulo $100$ with period dividing $20$. As $2026 = 20 \cdot 101 + 6$,

$$
3^{2026} \equiv 3^6 = 729 \equiv 29 \pmod{100}.
$$

The last two digits are $29$.
:::
:::

::: remark Where the cycles come from
Why must the powers of $a$ modulo $n$ repeat at all? There are only $n$ possible remainders, so among $a^1, a^2, \dots, a^{n+1}$ two are congruent, and from then on the sequence repeats. When $\gcd(a, n) = 1$ the cycle even returns to $1$. How long the cycle can be is the subject of Fermat's little theorem and Euler's theorem, in [[olympiad-number-theory-2/fermat-and-euler]].
:::

## Proving divisibility with congruences

In [[olympiad-number-theory-1/divisibility-proofs]] we proved statements such as "$6 \mid n^3 - n$ for every $n$" by clever factorising. Congruences give a second method that needs no cleverness at all: since only the remainder of $n$ matters, check every remainder.

::: corollary Polynomials respect congruences {#cor-poly}
Let $P(x)$ be a polynomial with integer coefficients. If $a \equiv b \pmod n$, then $P(a) \equiv P(b) \pmod n$. Consequently, to prove that $n \mid P(k)$ for **every** integer $k$, it is enough to check $k = 0, 1, \dots, n - 1$.
:::

::: proof
$P(a)$ is built from $a$ and integer constants using only $+$, $-$ and $\times$ (a power $a^j$ is repeated multiplication). By [[#thm-arith]], replacing $a$ by the congruent number $b$ at every place gives a congruent result. For the second statement: every integer $k$ is congruent to its remainder $r \in \{0, 1, \dots, n-1\}$ by [[#thm-same-remainder]], so $P(k) \equiv P(r) \equiv 0$.
:::

This is the **method of cases**: a statement about infinitely many integers becomes a finite table. It works best when the modulus is small.

::: example Checking every remainder {#ex-cases}
Prove that $3 \mid n^3 + 2n$ for every integer $n$.
::: solution
**Idea:** by [[#cor-poly]] only $n \bmod 3$ matters, so check three cases.

- $n \equiv 0$: $n^3 + 2n \equiv 0 + 0 = 0$.
- $n \equiv 1$: $n^3 + 2n \equiv 1 + 2 = 3 \equiv 0$.
- $n \equiv 2$: $n^3 + 2n \equiv 8 + 4 = 12 \equiv 0$.

In every case $n^3 + 2n \equiv 0 \pmod 3$. (A factorising proof also exists: $n^3 + 2n = (n^3 - n) + 3n$, and $3 \mid n^3 - n$. Both methods are worth knowing; cases are more mechanical, factorising is shorter.)
:::
:::

Powers can be handled in the same spirit: reduce each base separately, then find each cycle.

::: example Two cycles at once {#ex-two-cycles}
Prove that $13 \mid 2^{70} + 3^{70}$.
::: solution
**Idea:** compute each power modulo $13$ separately, using a small power that is $\pm 1$.

*Powers of 2.* $2^6 = 64 = 65 - 1 \equiv -1 \pmod{13}$, so $2^{12} \equiv 1$. Since $70 = 12 \cdot 5 + 10$, $2^{70} \equiv 2^{10} = 2^6 \cdot 2^4 \equiv -16 \equiv -3 \pmod{13}$.

*Powers of 3.* $3^3 = 27 = 26 + 1 \equiv 1 \pmod{13}$. Since $70 = 3\cdot 23 + 1$, $3^{70} \equiv 3$.

Adding: $2^{70} + 3^{70} \equiv -3 + 3 = 0 \pmod{13}$. Notice the value of a negative representative: $-3$ is easier to work with than $10$.
:::
:::

::: quiz
By [[#cor-poly]], how many values of $n$ must be checked to prove that $5 \mid n^5 - n$ for every integer $n$?
- [ ] Infinitely many: every integer
- [x] Five: $n = 0, 1, 2, 3, 4$
- [ ] One: $n = 5$
- [ ] Two: one even and one odd $n$
::: solution
Only the remainder of $n$ modulo $5$ matters, and there are five remainders. (Checking them: $0$, $0$, $30$, $240$, $1020$ are all multiples of $5$, so $5 \mid n^5 - n$ always — a special case of Fermat's little theorem.)
:::
:::

## Dividing modulo n

Division is the one operation that needs care. It works exactly when the number we divide by is coprime to the modulus.

::: theorem Cancellation and inverses {#thm-cancel}
Let $\gcd(a, n) = 1$. Then:

1. If $ax \equiv ay \pmod n$, then $x \equiv y \pmod n$.
2. There is an integer $a'$ with $aa' \equiv 1 \pmod n$, called an **inverse** of $a$ modulo $n$.
3. The congruence $ax \equiv b \pmod n$ has a solution, $x \equiv a'b$, and it is unique modulo $n$.
:::

::: proof
1. $n \mid a(x - y)$ and $\gcd(a, n) = 1$, so $n \mid x - y$ by Euclid's lemma ([[olympiad-number-theory-1/gcd-and-euclid]]).
2. By Bézout's identity there are integers $a'$ and $m$ with $aa' + nm = 1$, so $aa' \equiv 1 \pmod n$.
3. $a(a'b) = (aa')b \equiv b$, so $x = a'b$ is a solution. If $x$ and $y$ are both solutions, $ax \equiv ay$, and part 1 gives $x \equiv y$.
:::

::: example Solving a linear congruence {#ex-linear}
Solve $7x \equiv 3 \pmod{11}$.
::: solution
**Idea:** find the inverse of $7$ modulo $11$, then multiply both sides by it.

Small multiples of $7$ modulo $11$: $7 \cdot 8 = 56 = 55 + 1 \equiv 1$. So $8$ is the inverse of $7$. Multiplying both sides by $8$:

$$
x \equiv 8 \cdot 7x \equiv 8 \cdot 3 = 24 \equiv 2 \pmod{11}.
$$

Check: $7 \cdot 2 = 14 \equiv 3 \pmod{11}$. The solutions are $x = 2 + 11t$: $\dots, -9, 2, 13, 24, \dots$ For larger numbers, find the inverse with the extended Euclidean algorithm.
:::
:::

::: widget modular
n: 11
mode: inverses
a: 7
caption: Inverses modulo $11$: each non-zero remainder is paired with the one it multiplies to $1$. Every remainder $1$ to $10$ has a partner, because $11$ is prime. Change $n$ to $12$: now only $1, 5, 7, 11$ — the numbers coprime to $12$ — have inverses.
:::

This also explains the multiplier $13$ in the warm-up problem about $2x + 3y$ and $9x + 5y$ in [[olympiad-number-theory-1/divisibility-proofs]]: we needed $2k \equiv 9 \pmod{17}$. The inverse of $2$ modulo $17$ is $9$ (as $18 \equiv 1$), so $k \equiv 9 \cdot 9 = 81 \equiv 13 \pmod{17}$.

::: application Check digits
Many identification numbers end with a **check digit** chosen so that some weighted sum of the digits is $\equiv 0$ modulo a fixed number. The old ten-digit book numbers (ISBN-10) used modulo $11$: if the digits are $d_1, d_2, \dots, d_{10}$, then $10d_1 + 9d_2 + 8d_3 + \dots + 2d_9 + 1\cdot d_{10} \equiv 0 \pmod{11}$, with the letter X standing for a check value of $10$. If a single digit is mistyped, the sum changes by (weight) $\times$ (error), and since $11$ is prime and both factors lie between $1$ and $10$, the change is not a multiple of $11$ — so the error is always detected. Swapping two neighbouring digits is detected too. This is [[#thm-cancel]] at work in everyday life.
:::

::: history
Remainder problems are very old. The Chinese *Sunzi Suanjing* contains the problem of a number that leaves remainder $2$ on division by $3$, remainder $3$ on division by $5$ and remainder $2$ on division by $7$, the starting point of the Chinese remainder theorem. Pierre de Fermat, in a letter of 1640, stated the theorem about $a^p - a$ now called Fermat's little theorem, and Leonhard Euler proved and extended it in the 18th century. The notation $a \equiv b \pmod n$ and the systematic arithmetic of congruences were introduced by Carl Friedrich Gauss in *Disquisitiones Arithmeticae* (1801), written when he was in his early twenties; he chose the sign $\equiv$ because of the close analogy with equality.
:::

## Where this leads

Congruences are the everyday language of number theory from now on. In [[olympiad-number-theory-1/digits-and-bases]] they explain digit sums; in [[olympiad-number-theory-1/parity-and-squares]] we look at squares modulo $3$, $4$ and $8$ to prove that equations have no solutions; and in [[olympiad-number-theory-2/modular-arithmetic]] and [[olympiad-number-theory-2/fermat-and-euler]] we find out exactly how long the cycles of powers are.

::: summary
- $a \equiv b \pmod n$ means $n \mid a - b$, which is the same as "same remainder on division by $n$" ([[#def-congruence]], [[#thm-same-remainder]]).
- Congruences can be added, subtracted, multiplied and raised to powers ([[#thm-arith]]): replace numbers by small remainders at every step.
- Negative representatives such as $99 \equiv -1 \pmod{100}$ often make powers trivial.
- For a big power, find a small power $\equiv 1$ (or $-1$); then split the exponent by division with remainder.
- The last digit is the remainder mod $10$; the last two digits, the remainder mod $100$.
- Dividing is allowed only by numbers coprime to $n$; then $ax \equiv b$ has exactly one solution modulo $n$ ([[#thm-cancel]]).
:::

## Exercises

::: exercise A square modulo 7 {level=1 check="2"}
Find the remainder of $2026^2$ on division by $7$.
::: solution
$2026 = 7 \cdot 289 + 3$, so $2026 \equiv 3$ and $2026^2 \equiv 9 \equiv 2 \pmod 7$.
:::
:::

::: exercise A last digit {level=1 check="9"}
Find the last digit of $3^{2026}$.
::: solution
The last digits of $3, 9, 27, 81, 243, \dots$ repeat as $3, 9, 7, 1$ ($3^4 = 81 \equiv 1 \pmod{10}$). Since $2026 = 4\cdot 506 + 2$, $3^{2026} \equiv 3^2 = 9 \pmod{10}$.
:::
:::

::: exercise A big power modulo 13 {level=2 check="1"}
Find the remainder when $5^{100}$ is divided by $13$.
::: solution
**Idea:** look for a power of $5$ that is $\pm 1$. $5^2 = 25 = 26 - 1 \equiv -1 \pmod{13}$, so $5^{100} = (5^2)^{50} \equiv (-1)^{50} = 1$. The remainder is $1$.
:::
:::

::: exercise An inverse {level=2 check="11"}
Find the smallest positive integer $x$ with $5x \equiv 4 \pmod{17}$.
::: solution
**Idea:** multiply by the inverse of $5$. Since $5 \cdot 7 = 35 = 34 + 1$, the inverse of $5$ modulo $17$ is $7$. So $x \equiv 7 \cdot 4 = 28 \equiv 11 \pmod{17}$. Check: $5\cdot 11 = 55 = 51 + 4$.
:::
:::

::: exercise Two last digits {level=2 check="49"}
Find the number formed by the last two digits of $7^{2026}$.
::: solution
**Idea:** $7^4 = 2401 \equiv 1 \pmod{100}$, so the powers of $7$ modulo $100$ repeat every $4$ steps. As $2026 = 4\cdot 506 + 2$, $7^{2026} \equiv 7^2 = 49 \pmod{100}$. The last two digits are $49$.
:::
:::

::: exercise Ten billion days {level=2}
Today is Wednesday. What day of the week will it be in $10^{10}$ days?
::: hint
Work modulo $7$: $10 \equiv 3$, and find a small power of $3$ that is $\equiv 1$ or $\equiv -1$.
:::
::: solution
**Idea:** only $10^{10} \bmod 7$ matters. $10 \equiv 3 \pmod 7$, and $3^3 = 27 \equiv -1$, so $3^6 \equiv 1$. Then $10^{10} \equiv 3^{10} = 3^6 \cdot 3^4 \equiv 3^4 = 81 \equiv 4 \pmod 7$. Four days after Wednesday is **Sunday**.
:::
:::

::: exercise Never a multiple of 5 {level=3}
Prove that $n^2 + n + 1$ is never divisible by $5$.
::: hint
There are only five cases for $n$ modulo $5$.
:::
::: solution
**Idea:** a statement about all integers $n$ modulo $5$ needs checking for only five remainders, by [[#thm-same-remainder]] and [[#thm-arith]].

| $n \bmod 5$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $n^2 + n + 1 \bmod 5$ | $1$ | $3$ | $7 \equiv 2$ | $13 \equiv 3$ | $21 \equiv 1$ |

The value is never $\equiv 0 \pmod 5$, so $5 \nmid n^2 + n + 1$ for every integer $n$.
:::
:::

::: exercise A sum of powers {level=3 check="1"}
Find the remainder when $1 + 2 + 2^2 + 2^3 + \dots + 2^{99}$ is divided by $7$.
::: hint
First add up the sum: it equals $2^{100} - 1$.
:::
::: solution
**Idea:** simplify before reducing. The sum is a geometric series: $1 + 2 + \dots + 2^{99} = 2^{100} - 1$ (each power of $2$ is one more than the sum of all smaller ones). From [[#ex-powers]], $2^{100} \equiv 2 \pmod 7$, so the sum is $\equiv 2 - 1 = 1$. The remainder is $1$.

(Alternatively, group the $100$ terms as $33$ blocks $2^{3j}(1 + 2 + 4) = 7 \cdot 2^{3j}$ plus the last term $2^{99} = (2^3)^{33} \equiv 1$.)
:::
:::

::: exercise A divisibility for all n {level=3}
Prove that $9 \mid 4^n + 15n - 1$ for every whole number $n \ge 1$.
::: hint
Work modulo $9$. The powers of $4$ repeat with period $3$, and $15n \equiv 6n$.
:::
::: solution
**Idea:** both parts of the expression repeat modulo $9$ with period $3$ in $n$, so three cases are enough.

Modulo $9$: $4^1 = 4$, $4^2 = 16 \equiv 7$, $4^3 \equiv 28 \equiv 1$, so $4^n$ depends only on $n \bmod 3$. Also $15n - 1 \equiv 6n - 1$, and if $n = 3k + r$ then $6n = 18k + 6r \equiv 6r$. So write $n = 3k + r$:

| $r$ | $4^n \equiv$ | $6n - 1 \equiv$ | sum $\equiv$ |
|---|---|---|---|
| $0$ | $1$ | $-1$ | $0$ |
| $1$ | $4$ | $5$ | $9 \equiv 0$ |
| $2$ | $7$ | $11$ | $18 \equiv 0$ |

In every case $4^n + 15n - 1 \equiv 0 \pmod 9$.
:::
:::

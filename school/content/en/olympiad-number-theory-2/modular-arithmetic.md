A clock face has $60$ minute marks, numbered $0$ to $59$. A hand starts at $0$ and jumps forward $17$ marks at a time. Will it ever land on every mark? And after how many jumps does it first land on mark $1$? After $k$ jumps the hand is at the remainder of $17k$ on division by $60$, so the second question asks for a solution of

$$
17k \equiv 1 \pmod{60}.
$$

The answer turns out to be $k = 53$: $17 \cdot 53 = 901 = 15 \cdot 60 + 1$. If the hand jumped $18$ marks at a time instead, it would only ever visit the multiples of $6$ and could never reach mark $1$. What makes $17$ different from $18$ is that $17$ has no common factor with $60$.

In [[olympiad-number-theory-1/congruences]] we learned to add, subtract and multiply remainders, and saw that division is allowed only by numbers coprime to the modulus. This chapter turns that into a complete theory. We treat the remainders modulo $n$ as a number system of their own, find inverses quickly with Euclid's algorithm, solve every linear congruence $ax \equiv b \pmod n$ — including the cases with no solution or several — and compute huge powers modulo $n$ in a few steps. These are the basic moves of every later chapter.

## Residue classes and complete residue systems

Modulo $n$, an integer matters only through its remainder. It is useful to give the set of all integers with a given remainder a name.

::: definition Residue classes {#def-residue}
Let $n \ge 2$. The **residue class** of $a$ modulo $n$ is the set of all integers congruent to $a$:

$$
\{\dots, a - 2n, a - n, a, a + n, a + 2n, \dots\}.
$$

There are exactly $n$ residue classes modulo $n$, the classes of $0, 1, \dots, n-1$. A set of $n$ integers is a **complete residue system** modulo $n$ if it contains exactly one number from each class — equivalently, if its $n$ members are pairwise incongruent modulo $n$.
:::

So $\{0, 1, 2, 3, 4\}$ is a complete residue system modulo $5$, and so are $\{-2, -1, 0, 1, 2\}$ and $\{5, 11, 17, 23, 29\}$ (remainders $0, 1, 2, 3, 4$). Choosing a convenient system is a standard trick: the symmetric system $\{-2, \dots, 2\}$ makes squares easy, since $(\pm 1)^2 = 1$ and $(\pm 2)^2 = 4$.

The first real theorem of the chapter answers the clock question. Multiplying a complete residue system by a number coprime to $n$ shuffles the classes, but loses none of them.

::: theorem Multiplying a complete residue system {#thm-shuffle}
Let $\gcd(a, n) = 1$ and let $b$ be any integer. If $r_1, r_2, \dots, r_n$ is a complete residue system modulo $n$, then so is

$$
ar_1 + b,\ ar_2 + b,\ \dots,\ ar_n + b.
$$
:::

::: proof
There are $n$ numbers, so it is enough to show that no two of them are congruent. Suppose $ar_i + b \equiv ar_j + b \pmod n$. Subtracting $b$ gives $ar_i \equiv ar_j$, so $n \mid a(r_i - r_j)$. Since $\gcd(a, n) = 1$, Euclid's lemma ([[olympiad-number-theory-1/gcd-and-euclid]]) gives $n \mid r_i - r_j$, so $r_i \equiv r_j$, and therefore $i = j$, because the $r$'s are pairwise incongruent. So the $n$ new numbers are pairwise incongruent, and $n$ pairwise incongruent numbers form a complete residue system.
:::

::: example The jumping hand {#ex-hand}
On the $60$-mark clock, a hand jumps $a$ marks at a time, starting from $0$. Show that it visits every mark if $a = 17$, and find how many different marks it visits if $a = 18$.
::: solution
**Idea:** the positions after $0, 1, \dots, 59$ jumps are $0, a, 2a, \dots, 59a$ modulo $60$ — the complete residue system $\{0, 1, \dots, 59\}$ multiplied by $a$.

For $a = 17$, $\gcd(17, 60) = 1$, so by [[#thm-shuffle]] the numbers $0, 17, 34, \dots, 59 \cdot 17$ are a complete residue system modulo $60$: the first $60$ positions are all different, and every mark is visited.

For $a = 18$, every position $18k$ is a multiple of $\gcd(18, 60) = 6$, and $60$ is a multiple of $6$ too, so the remainder of $18k$ on division by $60$ is also a multiple of $6$. Conversely, writing $18k = 6 \cdot 3k$ and using that $\gcd(3, 10) = 1$, [[#thm-shuffle]] modulo $10$ shows that $3k$ runs through all classes modulo $10$, so $18k$ reaches every multiple of $6$ below $60$. The hand visits exactly the $10$ marks $0, 6, 12, \dots, 54$. In general it visits $60 / \gcd(a, 60)$ marks.
:::
:::

::: widget modular
n: 12
mode: multiply
caption: The multiplication table modulo $12$. Rows for $1, 5, 7, 11$ — the numbers coprime to $12$ — contain every remainder exactly once, as [[#thm-shuffle]] says. The row of $4$ contains only $0, 4, 8$. Try $n = 13$: since $13$ is prime, every row except the row of $0$ is a rearrangement.
:::

::: quiz
Which of these sets are complete residue systems modulo $6$?
- [x] $\{6, 7, 8, 9, 10, 11\}$
- [ ] $\{0, 2, 4, 6, 8, 10\}$
- [x] $\{0, 5, 10, 15, 20, 25\}$
- [x] $\{-3, -2, -1, 0, 1, 2\}$
::: solution
The first set has remainders $0, 1, \dots, 5$. The second contains only even numbers, so it misses the odd classes. The third is $5 \cdot \{0, 1, 2, 3, 4, 5\}$ with $\gcd(5, 6) = 1$, so it is complete by [[#thm-shuffle]] (remainders $0, 5, 4, 3, 2, 1$). The fourth is six consecutive integers, which always form a complete system.
:::
:::

## Inverses

In ordinary arithmetic, dividing by $a$ is multiplying by $1/a$, the number whose product with $a$ is $1$. Modulo $n$ the same role is played by an inverse.

::: definition Inverse modulo n {#def-inverse}
An integer $a'$ is an **inverse of $a$ modulo $n$** if $aa' \equiv 1 \pmod n$. We then write $a' \equiv a^{-1} \pmod n$.
:::

For example $3 \cdot 5 = 15 \equiv 1 \pmod 7$, so $5$ is an inverse of $3$ modulo $7$; and $17 \cdot 53 \equiv 1 \pmod{60}$, so $53$ is an inverse of $17$ modulo $60$. Note that $a^{-1}$ here is an integer, not the fraction $1/a$.

::: theorem When an inverse exists {#thm-inverse}
The integer $a$ has an inverse modulo $n$ if and only if $\gcd(a, n) = 1$. The inverse is then unique modulo $n$: any two inverses of $a$ are congruent.
:::

::: proof
If $\gcd(a, n) = 1$, Bézout's identity ([[olympiad-number-theory-1/gcd-and-euclid]]) gives integers $x, y$ with $ax + ny = 1$. Reading this modulo $n$, the term $ny$ vanishes: $ax \equiv 1 \pmod n$, so $x$ is an inverse.

Conversely, suppose $aa' \equiv 1 \pmod n$, that is, $aa' - 1 = nk$ for some integer $k$. Any common divisor $d$ of $a$ and $n$ divides $aa' - nk = 1$, so $d = 1$.

For uniqueness, let $a'$ and $a''$ both be inverses. Then

$$
a' \equiv a'(aa'') = (a'a)a'' \equiv a'' \pmod n.
$$
:::

The proof is also a method. Euclid's algorithm, run backwards, produces the Bézout coefficients, and the coefficient of $a$ is the inverse.

::: example The inverse of 37 modulo 100 {#ex-inverse-37}
Find the inverse of $37$ modulo $100$.
::: solution
**Idea:** run Euclid's algorithm on $100$ and $37$, then substitute backwards to write $1$ as a combination of $100$ and $37$.

$$
\begin{aligned}
100 &= 2 \cdot 37 + 26 \\
37 &= 1 \cdot 26 + 11 \\
26 &= 2 \cdot 11 + 4 \\
11 &= 2 \cdot 4 + 3 \\
4 &= 1 \cdot 3 + 1
\end{aligned}
$$

Now work upwards, each time replacing the smaller remainder:

$$
\begin{aligned}
1 &= 4 - 3 = 4 - (11 - 2 \cdot 4) = 3 \cdot 4 - 11 \\
&= 3(26 - 2 \cdot 11) - 11 = 3 \cdot 26 - 7 \cdot 11 \\
&= 3 \cdot 26 - 7(37 - 26) = 10 \cdot 26 - 7 \cdot 37 \\
&= 10(100 - 2 \cdot 37) - 7 \cdot 37 = 10 \cdot 100 - 27 \cdot 37.
\end{aligned}
$$

So $37 \cdot (-27) \equiv 1 \pmod{100}$, and the inverse is $-27 \equiv 73$. Check: $37 \cdot 73 = 2701 = 27 \cdot 100 + 1$.
:::
:::

::: widget euclid
a: 100
b: 37
mode: extended
caption: The extended Euclidean algorithm for $100$ and $37$. The last row writes $\gcd(100, 37) = 1$ as $10 \cdot 100 - 27 \cdot 37$, so $-27 \equiv 73$ is the inverse of $37$ modulo $100$. Try $a = 60$, $b = 17$ to solve the clock puzzle, or $a = 60$, $b = 18$ to see why it fails.
:::

For small moduli a quicker way is often to look for a multiple of $n$ that is one less than a multiple of $a$: for the inverse of $7$ modulo $30$, the multiples $30, 60, 90$ give $91 = 7 \cdot 13$, so $7 \cdot 13 \equiv 1 \pmod{30}$.

::: warning Zero divisors
When $\gcd(a, n) = d > 1$, the number $a$ is not only without an inverse — it is a **zero divisor**: $a \cdot \frac{n}{d} = \frac{a}{d} \cdot n \equiv 0 \pmod n$ although neither factor is $\equiv 0$. For instance $4 \cdot 3 = 12 \equiv 0 \pmod{12}$. So the rule "if a product is $0$, a factor is $0$" **fails** modulo a composite number. It holds modulo a prime $p$: if $p \mid ab$, then $p \mid a$ or $p \mid b$.
:::

::: remark Arithmetic modulo a prime
When $n = p$ is prime, every number not divisible by $p$ is coprime to $p$, so every non-zero class has an inverse. The remainders modulo $p$ then behave like the rational numbers: we can add, subtract, multiply and divide by anything non-zero. A number system with these properties is called a **field**, and the field of remainders modulo $p$ is written $\mathbb{Z}_p$ or $\mathbb{F}_p$. Much of olympiad number theory is about primes precisely because of this.
:::

::: widget modular
n: 11
mode: inverses
a: 3
caption: Inverses modulo $11$. Every non-zero remainder has exactly one partner, and the partners pair up; only $1$ and $10 \equiv -1$ are their own inverses. Try $n = 12$ to see the numbers that have no inverse.
:::

## Linear congruences

Now we can solve every congruence of the form $ax \equiv b \pmod n$. If $\gcd(a, n) = 1$, multiplying by the inverse of $a$ gives the unique answer $x \equiv a^{-1} b$. When $a$ and $n$ have a common factor, there may be no solutions or several.

::: theorem Linear congruences {#thm-linear}
Let $d = \gcd(a, n)$. The congruence

$$
ax \equiv b \pmod n
$$ {#eq-linear}

has a solution if and only if $d \mid b$. In that case it has exactly $d$ solutions modulo $n$: if $x_0$ is one solution, all solutions are

$$
x \equiv x_0 + k\,\frac{n}{d} \pmod n, \qquad k = 0, 1, \dots, d - 1.
$$
:::

::: proof
*Necessity.* If $ax - b = ny$, then $d$ divides $a$ and $n$, so it divides $ax - ny = b$.

*Sufficiency and counting.* Suppose $d \mid b$ and write $a = da_1$, $b = db_1$, $n = dn_1$ with $\gcd(a_1, n_1) = 1$. Then $n \mid ax - b$ means $dn_1 \mid d(a_1 x - b_1)$, that is, $n_1 \mid a_1 x - b_1$. So [[#eq-linear]] is equivalent to

$$
a_1 x \equiv b_1 \pmod{n_1}.
$$

Since $\gcd(a_1, n_1) = 1$, this has exactly one solution modulo $n_1$, namely $x \equiv x_0 \equiv a_1^{-1} b_1 \pmod{n_1}$ ([[#thm-inverse]]). The integers $x \equiv x_0 \pmod{n_1}$ are $x_0 + kn_1$ for all integers $k$, and modulo $n = dn_1$ these fall into exactly $d$ classes, given by $k = 0, 1, \dots, d - 1$: two of them, $x_0 + kn_1$ and $x_0 + k'n_1$ with $0 \le k, k' \le d-1$, are congruent modulo $dn_1$ only if $d \mid k - k'$, that is, only if $k = k'$.
:::

The proof gives the method: **divide $a$, $b$ and $n$ by $d$, solve the reduced congruence with an inverse, then list the $d$ solutions modulo $n$.**

::: example A congruence with several solutions {#ex-12x}
Solve $12x \equiv 18 \pmod{30}$.
::: solution
**Idea:** [[#thm-linear]] with $d = \gcd(12, 30) = 6$.

Since $6 \mid 18$, there are solutions, exactly $6$ of them modulo $30$. Dividing everything by $6$ gives $2x \equiv 3 \pmod 5$. The inverse of $2$ modulo $5$ is $3$ ($2 \cdot 3 = 6 \equiv 1$), so $x \equiv 3 \cdot 3 = 9 \equiv 4 \pmod 5$. Modulo $30$ the solutions are

$$
x \equiv 4,\ 9,\ 14,\ 19,\ 24,\ 29 \pmod{30}.
$$

Check one: $12 \cdot 9 = 108 = 3 \cdot 30 + 18$. By contrast $12x \equiv 20 \pmod{30}$ has no solutions at all, as $6 \nmid 20$.
:::
:::

::: example The last two digits of a product {#ex-02}
Find the smallest positive integer $n$ such that $2026n$ ends in the digits $02$. Is there an $n$ for which $2026n$ ends in $01$?
::: solution
**Idea:** "ends in $02$" means $\equiv 2 \pmod{100}$; reduce $2026$ first and then use [[#thm-linear]].

$2026 \equiv 26 \pmod{100}$, so we need $26n \equiv 2 \pmod{100}$. Here $d = \gcd(26, 100) = 2$ and $2 \mid 2$, so there are two solutions modulo $100$. Dividing by $2$: $13n \equiv 1 \pmod{50}$. Since $13 \cdot 27 = 351 = 7 \cdot 50 + 1$, the inverse of $13$ modulo $50$ is $27$, so $n \equiv 27 \pmod{50}$, that is, $n \equiv 27$ or $77 \pmod{100}$. The smallest is $n = 27$: indeed $2026 \cdot 27 = 54702$.

For $01$ we would need $26n \equiv 1 \pmod{100}$, and $\gcd(26, 100) = 2 \nmid 1$: impossible. (Directly: $2026n$ is even, so it cannot end in $1$.)
:::
:::

::: quiz
How many solutions modulo $24$ does $16x \equiv 8 \pmod{24}$ have?
- [ ] $0$
- [ ] $1$
- [x] $8$
- [ ] $16$
::: solution
$d = \gcd(16, 24) = 8$ and $8 \mid 8$, so by [[#thm-linear]] there are $8$ solutions. Dividing by $8$: $2x \equiv 1 \pmod 3$, so $x \equiv 2 \pmod 3$, giving $x \equiv 2, 5, 8, 11, 14, 17, 20, 23 \pmod{24}$.
:::
:::

## Fast powers

Many problems ask for $a^k \bmod n$ with an enormous exponent. Multiplying by $a$ again and again takes $k - 1$ steps — hopeless for $k = 10^{100}$, and slow even for $k = 1000$. The way out is to square.

::: algorithm Repeated squaring {#alg-squaring}
To compute $a^k \bmod n$:

1. Write $k$ in binary: $k = 2^{e_1} + 2^{e_2} + \dots + 2^{e_s}$ with $e_1 > e_2 > \dots > e_s \ge 0$.
2. Compute $a, a^2, a^4, a^8, \dots, a^{2^{e_1}}$ modulo $n$, each by squaring the previous one and reducing.
3. Multiply together the powers $a^{2^{e_j}}$ that appear in step 1, reducing after each product.
:::

The method needs at most $e_1$ squarings and $s - 1 \le e_1$ further multiplications, and $e_1 \le \log_2 k$. So even for $k = 10^{100}$, about $2 \log_2 10^{100} \approx 665$ multiplications of numbers smaller than $n$ suffice. This is how computers handle the powers used in internet encryption.

::: example 5 to the 77th modulo 101 {#ex-squaring}
Find the remainder when $5^{77}$ is divided by $101$.
::: solution
**Idea:** $77 = 64 + 8 + 4 + 1$ in binary ($1001101_2$), so we need $5^{64}$, $5^8$, $5^4$ and $5$.

Square repeatedly modulo $101$:

| power | $5^1$ | $5^2$ | $5^4$ | $5^8$ | $5^{16}$ | $5^{32}$ | $5^{64}$ |
|---|---|---|---|---|---|---|---|
| value mod $101$ | $5$ | $25$ | $625 \equiv 19$ | $361 \equiv 58$ | $3364 \equiv 31$ | $961 \equiv 52$ | $2704 \equiv 78$ |

Then

$$
5^{77} = 5^{64} \cdot 5^{8} \cdot 5^{4} \cdot 5 \equiv 78 \cdot 58 \cdot 19 \cdot 5 \pmod{101}.
$$

Step by step: $78 \cdot 58 = 4524 = 44 \cdot 101 + 80$, so $\equiv 80$; $80 \cdot 19 = 1520 = 15 \cdot 101 + 5$, so $\equiv 5$; and $5 \cdot 5 = 25$. The remainder is $25$, after $6$ squarings and $3$ multiplications instead of $76$ multiplications.
:::
:::

::: widget modular
n: 41
mode: powers
a: 5
caption: Powers of $5$ modulo $41$. The sequence $5, 25, 2, 10, \dots$ returns to $1$ after $20$ steps and then repeats, and $20$ divides $41 - 1 = 40$. Change $a$ and $n$ and look for the length of the cycle: in [[olympiad-number-theory-2/fermat-and-euler]] we prove that, for a prime $n$, the cycle length always divides $n - 1$.
:::

::: application Check digits
The ten-digit book number ISBN-10 $d_1 d_2 \dots d_{10}$ is chosen so that

$$
10d_1 + 9d_2 + 8d_3 + \dots + 2d_9 + 1 \cdot d_{10} \equiv 0 \pmod{11},
$$

with $d_{10}$ allowed to be "X" for $10$. If one digit is mistyped, the sum changes by $w(d - d')$, where the weight $w$ is between $1$ and $10$ and $0 < \lvert d - d' \rvert \le 10$; as $11$ is prime and divides neither factor, it does not divide the change, and the error is detected. Swapping two neighbouring digits $d_i \ne d_{i+1}$ changes the sum by $\pm(d_i - d_{i+1})$, again not a multiple of $11$. This works because every weight is a unit modulo the prime $11$. The newer ISBN-13 uses weights $1, 3, 1, 3, \dots$ modulo $10$; it catches every single wrong digit (since $\gcd(3, 10) = 1$) but misses swaps of neighbours that differ by $5$, because $2 \cdot 5 \equiv 0 \pmod{10}$.
:::

::: history
Carl Friedrich Gauss introduced the notation $a \equiv b \pmod n$ in his *Disquisitiones Arithmeticae* (1801), and with it the habit of treating remainders as numbers in their own right. The problem of solving linear congruences is much older. The Indian astronomer Aryabhata (born 476) described the *kuṭṭaka*, the "pulveriser", a procedure of repeated division for solving $ax + by = c$, and in 1247 Qin Jiushao's *Mathematical Treatise in Nine Sections* (数书九章) gave the "great extension method of finding one" (大衍求一术), whose central step finds a number $x$ with $ax \equiv 1$ modulo a given number — an inverse, computed by a version of Euclid's algorithm.
:::

## Where this leads

Inverses and complete residue systems are the ingredients of the proof of Fermat's little theorem in [[olympiad-number-theory-2/fermat-and-euler]]: multiplying the system $1, 2, \dots, p-1$ by $a$ only shuffles it. Several linear congruences with different moduli are solved together by [[olympiad-number-theory-2/chinese-remainder-theorem]]. And the warning about zero divisors becomes a tool in [[olympiad-number-theory-2/quadratic-residues]], where we use that a polynomial modulo a prime cannot have more roots than its degree.

::: summary
- A **complete residue system** modulo $n$ has one number from each of the $n$ classes ([[#def-residue]]); multiplying it by $a$ with $\gcd(a, n) = 1$ and adding $b$ gives another one ([[#thm-shuffle]]).
- $a$ has an inverse modulo $n$ if and only if $\gcd(a, n) = 1$; it is unique and comes from Bézout's identity, found by Euclid's algorithm run backwards ([[#thm-inverse]]).
- If $\gcd(a, n) > 1$, $a$ is a zero divisor; modulo a prime there are none, and every non-zero class can be divided by.
- $ax \equiv b \pmod n$ is solvable if and only if $d = \gcd(a, n)$ divides $b$, and then it has exactly $d$ solutions modulo $n$ ([[#thm-linear]]): divide by $d$, invert, list.
- Compute $a^k \bmod n$ by repeated squaring, using the binary digits of $k$ ([[#alg-squaring]]); about $2\log_2 k$ multiplications are enough.
:::

## Exercises

::: exercise An inverse {level=1 check="13"}
Find the inverse of $7$ modulo $30$, as a number between $0$ and $29$.
::: solution
We need $7x \equiv 1 \pmod{30}$. Among $31, 61, 91$, the number $91 = 7 \cdot 13$ is a multiple of $7$, so $7 \cdot 13 = 91 = 3 \cdot 30 + 1 \equiv 1$. The inverse is $13$. (Euclid's algorithm gives the same: $30 = 4 \cdot 7 + 2$, $7 = 3 \cdot 2 + 1$, so $1 = 7 - 3(30 - 4 \cdot 7) = 13 \cdot 7 - 3 \cdot 30$.)
:::
:::

::: exercise Counting solutions {level=1 check="3"}
How many solutions modulo $15$ does $6x \equiv 9 \pmod{15}$ have?
::: solution
$d = \gcd(6, 15) = 3$ and $3 \mid 9$, so by [[#thm-linear]] there are exactly $3$ solutions. Dividing by $3$: $2x \equiv 3 \pmod 5$, so $x \equiv 4 \pmod 5$, and the solutions are $x \equiv 4, 9, 14 \pmod{15}$.
:::
:::

::: exercise The clock puzzle {level=2 check="25"}
On the $60$-mark clock of the introduction, the hand starts at $0$ and jumps $17$ marks at a time. After how many jumps (between $1$ and $60$) does it first land on mark $5$?
::: solution
**Idea:** solve $17k \equiv 5 \pmod{60}$ by multiplying by the inverse of $17$.

From the introduction, $17 \cdot 53 \equiv 1 \pmod{60}$, so $k \equiv 53 \cdot 5 = 265 = 4 \cdot 60 + 25 \equiv 25 \pmod{60}$. The only $k$ between $1$ and $60$ is $25$. Check: $17 \cdot 25 = 425 = 7 \cdot 60 + 5$.
:::
:::

::: exercise Units modulo 36 {level=2 check="12"}
How many of the numbers $0, 1, 2, \dots, 35$ have an inverse modulo $36$?
::: solution
**Idea:** by [[#thm-inverse]], exactly those coprime to $36 = 2^2 \cdot 3^2$, that is, divisible by neither $2$ nor $3$.

Among $0, \dots, 35$ there are $18$ even numbers, $12$ multiples of $3$, and $6$ multiples of $6$, so $18 + 12 - 6 = 24$ are divisible by $2$ or $3$. That leaves $36 - 24 = 12$: the numbers $1, 5, 7, 11, 13, 17, 19, 23, 25, 29, 31, 35$.
:::
:::

::: exercise Repeated squaring {level=2 check="100"}
Use repeated squaring to find the remainder of $2^{50}$ on division by $101$.
::: hint
$50 = 32 + 16 + 2$.
:::
::: solution
**Idea:** square up to $2^{32}$, then multiply the three powers needed.

Modulo $101$: $2^2 = 4$, $2^4 = 16$, $2^8 = 256 \equiv 54$, $2^{16} \equiv 54^2 = 2916 = 28 \cdot 101 + 88 \equiv 88$, $2^{32} \equiv 88^2 = 7744 = 76 \cdot 101 + 68 \equiv 68$. Then

$$
2^{50} = 2^{32} \cdot 2^{16} \cdot 2^2 \equiv 68 \cdot 88 \cdot 4.
$$

$68 \cdot 88 = 5984 = 59 \cdot 101 + 25 \equiv 25$, and $25 \cdot 4 = 100$. The remainder is $100$, that is, $2^{50} \equiv -1 \pmod{101}$. (In [[olympiad-number-theory-2/quadratic-residues]] we will see why the answer had to be $\pm 1$.)
:::
:::

::: exercise Numbers equal to their squares {level=2 check="4"}
How many $x \in \{0, 1, \dots, 34\}$ satisfy $x^2 \equiv x \pmod{35}$?
::: hint
$35 \mid x(x - 1)$. Each of the primes $5$ and $7$ must divide $x$ or $x - 1$.
:::
::: solution
**Idea:** split the condition over the prime factors of $35$, using that a prime dividing a product divides a factor.

$x^2 \equiv x$ means $35 \mid x(x-1)$, which means $5 \mid x(x - 1)$ and $7 \mid x(x - 1)$. So $x \equiv 0$ or $1 \pmod 5$, and $x \equiv 0$ or $1 \pmod 7$. That gives four combinations:

- $x \equiv 0 \pmod 5$ and $x \equiv 0 \pmod 7$: $x = 0$;
- $x \equiv 1 \pmod 5$ and $x \equiv 1 \pmod 7$: $x = 1$;
- $x \equiv 0 \pmod 5$ and $x \equiv 1 \pmod 7$: among $0, 5, 10, 15, \dots$ the first that is $1$ more than a multiple of $7$ is $x = 15$;
- $x \equiv 1 \pmod 5$ and $x \equiv 0 \pmod 7$: among $0, 7, 14, 21, \dots$ the first that is $\equiv 1 \pmod 5$ is $x = 21$.

Each combination has exactly one solution between $0$ and $34$ (two solutions of the same combination would differ by a multiple of both $5$ and $7$, hence of $35$). So there are $4$: $0, 1, 15, 21$. Check: $15^2 = 225 = 6 \cdot 35 + 15$ and $21^2 = 441 = 12 \cdot 35 + 21$. This is a first glimpse of [[olympiad-number-theory-2/chinese-remainder-theorem]].
:::
:::

::: exercise Square roots of 1 modulo a prime {level=3}
Let $p$ be a prime. Prove that $x^2 \equiv 1 \pmod p$ holds only for $x \equiv 1$ and $x \equiv -1 \pmod p$. Show by an example that this is false modulo $8$ and modulo $15$.
::: hint
Factorise $x^2 - 1$ and use the warning about zero divisors.
:::
::: solution
**Idea:** modulo a prime, a product is $0$ only if a factor is $0$.

$x^2 \equiv 1$ means $p \mid x^2 - 1 = (x - 1)(x + 1)$. Since $p$ is prime, $p \mid x - 1$ or $p \mid x + 1$, that is, $x \equiv 1$ or $x \equiv -1 \pmod p$. Both of these do work.

Modulo $8$: $1^2, 3^2 = 9, 5^2 = 25, 7^2 = 49$ are all $\equiv 1$, so there are four square roots of $1$. Modulo $15$: $4^2 = 16 \equiv 1$, although $4 \not\equiv \pm 1 \pmod{15}$ (here $(4 - 1)(4 + 1) = 15$: each factor contains one of the primes). The proof breaks down exactly because $8$ and $15$ have zero divisors.
:::
:::

::: exercise Powers return to 1 {level=3}
Let $\gcd(a, n) = 1$. Prove that there is an integer $k \ge 1$ with $a^k \equiv 1 \pmod n$.
::: hint
Look at $a, a^2, \dots, a^{n+1}$: there are only $n$ classes. Then cancel, using the inverse of $a$.
:::
::: solution
**Idea:** pigeonhole to find a repeat, then cancel the common powers of $a$ with its inverse.

The $n + 1$ numbers $a^1, a^2, \dots, a^{n+1}$ lie in only $n$ residue classes, so two of them are congruent: $a^i \equiv a^j \pmod n$ with $1 \le i < j \le n + 1$. Since $\gcd(a, n) = 1$, $a$ has an inverse $a'$ modulo $n$ ([[#thm-inverse]]). Multiplying both sides by $(a')^i$ and using $a'a \equiv 1$ repeatedly gives $1 \equiv a^{j - i} \pmod n$. So $k = j - i \ge 1$ works.

(Without $\gcd(a, n) = 1$ this fails: the powers of $2$ modulo $4$ are $2, 0, 0, \dots$ and never $1$.) The smallest such $k$ is called the order of $a$, studied in [[olympiad-number-theory-2/fermat-and-euler]].
:::
:::

::: exercise Swapped digits {level=3}
A code word $d_1 d_2 \dots d_6$ of decimal digits is valid when $d_1 + 2d_2 + 3d_3 + 4d_4 + 5d_5 + 6d_6 \equiv 0 \pmod{7}$. Show that this code detects every single wrong digit, except that it cannot always tell $0$ from $7$, $1$ from $8$ or $2$ from $9$, and that it detects every swap of two neighbouring different digits unless they differ by $7$.
::: solution
**Idea:** compute how the weighted sum changes, and ask when the change is a multiple of the prime $7$.

If digit $d_i$ is replaced by $d_i'$, the sum changes by $i(d_i' - d_i)$. Here $1 \le i \le 6$, so $7 \nmid i$; as $7$ is prime, $7 \mid i(d_i' - d_i)$ only if $7 \mid d_i' - d_i$. For digits $0$–$9$ with $d_i' \neq d_i$ that means $\lvert d_i' - d_i \rvert = 7$: the pairs $\{0, 7\}$, $\{1, 8\}$, $\{2, 9\}$. Every other single error changes the sum by a non-multiple of $7$ and is detected.

If $d_i$ and $d_{i+1}$ are swapped, the sum changes by

$$
\bigl(i d_{i+1} + (i + 1) d_i\bigr) - \bigl(i d_i + (i+1) d_{i+1}\bigr) = d_i - d_{i+1},
$$

which is a multiple of $7$ only if $\lvert d_i - d_{i+1} \rvert = 7$ (or $0$, which is no swap at all). So every other swap of neighbours is detected. The weakness comes from using the modulus $7$, smaller than the number of possible digits; ISBN-10 uses $11$ for this reason.
:::
:::

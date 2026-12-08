Take the prime $7$ and raise each of $1, 2, 3, 4, 5, 6$ to the power $6$, keeping only the remainder modulo $7$:

$$
1^6 = 1, \quad 2^6 = 64 = 9\cdot 7 + 1, \quad 3^6 = 729 = 104 \cdot 7 + 1, \quad 4^6 = 4096 = 585 \cdot 7 + 1, \ \dots
$$

Every one of them leaves remainder $1$, and so do $5^6$ and $6^6$. Try the prime $11$ with exponent $10$, or $13$ with exponent $12$: the same thing happens. This is **Fermat's little theorem**, the most used theorem in olympiad number theory. It tells us at once that $3^{2026}$ leaves remainder $3$ on division by $11$, that $n^7 - n$ is always a multiple of $42$, and much more.

In this chapter we prove Fermat's theorem, extend it to every modulus with Euler's totient function, and then sharpen it with the idea of the **order** of a number: the exact length of the cycle of its powers. Orders are the key to a whole family of competition problems about which primes can divide numbers like $2^n - 1$ or $n^4 + 1$.

## Fermat's little theorem

::: theorem Fermat's little theorem {#thm-fermat}
Let $p$ be a prime and $a$ an integer not divisible by $p$. Then

$$
a^{p-1} \equiv 1 \pmod p.
$$ {#eq-fermat}

Equivalently, $a^p \equiv a \pmod p$ for **every** integer $a$.
:::

::: proof
**Idea:** multiplying $1, 2, \dots, p-1$ by $a$ only rearranges them modulo $p$, so the two products are congruent.

The numbers $0, 1, \dots, p-1$ form a complete residue system modulo $p$. Since $\gcd(a, p) = 1$, so do $0, a, 2a, \dots, (p-1)a$, by [[olympiad-number-theory-2/modular-arithmetic#thm-shuffle]]. In both systems the number $0$ is the one divisible by $p$, so the remaining numbers $a, 2a, \dots, (p-1)a$ are congruent, in some order, to $1, 2, \dots, p-1$. Multiplying each list together:

$$
a \cdot 2a \cdot 3a \cdots (p-1)a \equiv 1 \cdot 2 \cdot 3 \cdots (p-1) \pmod p,
$$

that is, $a^{p-1}(p-1)! \equiv (p-1)! \pmod p$. None of $1, \dots, p-1$ is divisible by $p$, so neither is $(p-1)!$ (as $p$ is prime), and we may cancel it — multiply by its inverse. This leaves $a^{p-1} \equiv 1$.

For the second form: if $p \nmid a$, multiply [[#eq-fermat]] by $a$; if $p \mid a$, both sides of $a^p \equiv a$ are $\equiv 0$.
:::

::: remark A second proof
The form $a^p \equiv a$ can also be proved by induction on $a \ge 0$. The binomial coefficients $\binom{p}{k} = \frac{p!}{k!(p-k)!}$ with $1 \le k \le p-1$ are multiples of $p$, because $p$ divides the numerator but not the denominator. So by the binomial expansion ([[sequences-and-proof/binomial-expansion]]), $(a + 1)^p \equiv a^p + 1 \pmod p$. If $a^p \equiv a$, then $(a+1)^p \equiv a + 1$, and the induction runs from $0^p = 0$. Negative $a$ follow because $a \equiv a + kp$ for a large $k$.
:::

The theorem is used in two ways: to **reduce exponents** (powers of $a$ modulo $p$ repeat with period dividing $p - 1$), and to replace $a^p$ by $a$ in polynomial expressions.

::: example A power modulo 11 {#ex-mod-11}
Find the remainder when $3^{2026}$ is divided by $11$.
::: solution
**Idea:** by Fermat, $3^{10} \equiv 1 \pmod{11}$, so only the exponent modulo $10$ matters.

$2026 = 10 \cdot 202 + 6$, so

$$
3^{2026} = (3^{10})^{202} \cdot 3^6 \equiv 1^{202} \cdot 3^6 = 729 \pmod{11}.
$$

$729 = 66 \cdot 11 + 3$, so the remainder is $3$.
:::
:::

::: example A divisibility for all n {#ex-42}
Prove that $42 \mid n^7 - n$ for every integer $n$.
::: solution
**Idea:** $42 = 2 \cdot 3 \cdot 7$; prove divisibility by each prime with Fermat, then combine (distinct primes dividing a number means their product divides it).

- Modulo $7$: $n^7 \equiv n$ is [[#thm-fermat]] with $p = 7$.
- Modulo $3$: Fermat gives $n^3 \equiv n$, so $n^7 = n^3 \cdot n^3 \cdot n \equiv n \cdot n \cdot n = n^3 \equiv n$.
- Modulo $2$: $n^2 \equiv n$, so $n^7 \equiv n$ by the same kind of reduction (or: $n^7$ and $n$ have the same parity).

So $2$, $3$ and $7$ all divide $n^7 - n$. They are distinct primes, so by unique factorisation their product $42$ divides it too.
:::
:::

::: warning The converse is false
Fermat's theorem says: $p$ prime $\Rightarrow$ $a^{p-1} \equiv 1$. The converse — "if $2^{n-1} \equiv 1 \pmod n$, then $n$ is prime" — is **false**. The smallest counterexample is $n = 341 = 11 \cdot 31$: one can check that $2^{340} \equiv 1 \pmod{341}$. Worse, $561 = 3 \cdot 11 \cdot 17$ satisfies $a^{560} \equiv 1 \pmod{561}$ for **every** $a$ coprime to $561$; such numbers are called **Carmichael numbers**. A failed Fermat test proves that $n$ is composite, but a passed test proves nothing.
:::

::: quiz
What is the remainder of $2^{100}$ on division by $13$?
- [ ] $1$
- [x] $3$
- [ ] $9$
- [ ] $12$
::: solution
By Fermat, $2^{12} \equiv 1 \pmod{13}$. $100 = 12 \cdot 8 + 4$, so $2^{100} \equiv 2^4 = 16 \equiv 3$.
:::
:::

## Euler's totient function

For a composite modulus $n$, Fermat's theorem fails as it stands, even when $a$ is coprime to $n$: $3^4 = 81 \equiv 1 \pmod{10}$, so $3^{9} = (3^4)^2 \cdot 3 \equiv 3 \not\equiv 1 \pmod{10}$, and $5^{8} \equiv 7 \pmod 9$. The right exponent is given by counting the numbers that have inverses.

::: definition Euler's totient function {#def-phi}
For $n \ge 1$, **Euler's totient** $\varphi(n)$ is the number of integers $k$ with $1 \le k \le n$ and $\gcd(k, n) = 1$. A set of $\varphi(n)$ integers that are coprime to $n$ and pairwise incongruent modulo $n$ is called a **reduced residue system** modulo $n$.
:::

So $\varphi(1) = 1$, $\varphi(10) = 4$ (the numbers $1, 3, 7, 9$), $\varphi(12) = 4$ ($1, 5, 7, 11$), and $\varphi(p) = p - 1$ for a prime $p$. By [[olympiad-number-theory-2/modular-arithmetic#thm-inverse]], $\varphi(n)$ is exactly the number of classes modulo $n$ that have an inverse.

::: theorem Computing φ {#thm-phi}
1. For a prime $p$ and $k \ge 1$: $\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1)$.
2. If $\gcd(m, n) = 1$, then $\varphi(mn) = \varphi(m)\varphi(n)$.
3. Consequently, if $n = p_1^{k_1} \cdots p_r^{k_r}$, then

$$
\varphi(n) = n \left(1 - \frac{1}{p_1}\right)\left(1 - \frac{1}{p_2}\right) \cdots \left(1 - \frac{1}{p_r}\right).
$$ {#eq-phi}
:::

::: proof
1. A number is coprime to $p^k$ exactly when it is not a multiple of $p$. Among $1, \dots, p^k$ the multiples of $p$ are $p, 2p, \dots, p^{k-1} \cdot p$, which is $p^{k-1}$ numbers. So $\varphi(p^k) = p^k - p^{k-1}$.

2. Write $1, 2, \dots, mn$ in a table with $m$ columns: column $r$ ($1 \le r \le m$) holds $r, r + m, r + 2m, \dots, r + (n-1)m$. A number is coprime to $mn$ exactly when it is coprime to both $m$ and $n$.
   - All numbers in column $r$ are $\equiv r \pmod m$, so they are coprime to $m$ exactly when $\gcd(r, m) = 1$. That happens in $\varphi(m)$ columns.
   - In each column, the $n$ numbers $r + km$ ($k = 0, \dots, n-1$) form a complete residue system modulo $n$, by [[olympiad-number-theory-2/modular-arithmetic#thm-shuffle]] (since $\gcd(m, n) = 1$). So exactly $\varphi(n)$ of them are coprime to $n$.

   Altogether $\varphi(m) \cdot \varphi(n)$ numbers are coprime to $mn$.

3. The prime powers $p_i^{k_i}$ are pairwise coprime, so by 2 and 1,
   $\varphi(n) = \prod p_i^{k_i}\bigl(1 - \frac{1}{p_i}\bigr) = n \prod \bigl(1 - \frac{1}{p_i}\bigr)$.
:::

::: example φ of 360 {#ex-phi-360}
Compute $\varphi(360)$, and say what it counts.
::: solution
$360 = 2^3 \cdot 3^2 \cdot 5$, so by [[#eq-phi]]

$$
\varphi(360) = 360 \cdot \frac{1}{2} \cdot \frac{2}{3} \cdot \frac{4}{5} = 96.
$$

Equivalently, $\varphi(8)\varphi(9)\varphi(5) = 4 \cdot 6 \cdot 4 = 96$. It counts the numbers from $1$ to $360$ divisible by none of $2$, $3$, $5$ — for example, the fractions $\frac{k}{360}$ with $1 \le k \le 360$ that are already in lowest terms.
:::
:::

::: warning φ is not multiplicative for every pair
$\varphi(mn) = \varphi(m)\varphi(n)$ needs $\gcd(m, n) = 1$. For example $\varphi(4) = 2$, but $\varphi(2)\varphi(2) = 1$. Always split $n$ into **coprime** parts, such as its prime powers.
:::

## Euler's theorem

The proof of Fermat's theorem works for any modulus if we multiply only the numbers that have inverses.

::: theorem Euler's theorem {#thm-euler}
If $\gcd(a, n) = 1$, then

$$
a^{\varphi(n)} \equiv 1 \pmod n.
$$
:::

::: proof
Let $r_1, r_2, \dots, r_{\varphi(n)}$ be the numbers between $1$ and $n$ that are coprime to $n$. Each $ar_i$ is coprime to $n$ too, and the $ar_i$ are pairwise incongruent: if $ar_i \equiv ar_j$, multiplying by the inverse of $a$ gives $r_i \equiv r_j$. So the $\varphi(n)$ numbers $ar_1, \dots, ar_{\varphi(n)}$ are congruent, in some order, to $r_1, \dots, r_{\varphi(n)}$. Multiplying:

$$
a^{\varphi(n)} \, r_1 r_2 \cdots r_{\varphi(n)} \equiv r_1 r_2 \cdots r_{\varphi(n)} \pmod n.
$$

The product $r_1 \cdots r_{\varphi(n)}$ is coprime to $n$, so it has an inverse, and cancelling it gives $a^{\varphi(n)} \equiv 1$. For $n = p$ prime, $\varphi(p) = p - 1$ and this is Fermat's theorem.
:::

::: example Last two digits {#ex-last-two}
Find the last two digits of $3^{2026}$.
::: solution
**Idea:** work modulo $100$ with Euler: $\varphi(100) = 100 \cdot \frac12 \cdot \frac45 = 40$, and $\gcd(3, 100) = 1$, so $3^{40} \equiv 1 \pmod{100}$.

$2026 = 40 \cdot 50 + 26$, so $3^{2026} \equiv 3^{26} \pmod{100}$. By repeated squaring modulo $100$: $3^2 = 9$, $3^4 = 81$, $3^8 \equiv 81^2 = 6561 \equiv 61$, $3^{16} \equiv 61^2 = 3721 \equiv 21$. Then $3^{26} = 3^{16} \cdot 3^8 \cdot 3^2 \equiv 21 \cdot 61 \cdot 9$. Now $21 \cdot 61 = 1281 \equiv 81$ and $81 \cdot 9 = 729 \equiv 29$. The last two digits are $29$.
:::
:::

::: warning Check the gcd first
Euler's theorem needs $\gcd(a, n) = 1$. For example $\varphi(10) = 4$, but $2^4 = 16 \not\equiv 1 \pmod{10}$ — no power of $2$ ends in $1$. When $a$ shares a factor with $n$, split $n$ into coprime parts (such as $4$ and $25$ for $n = 100$) and treat each part separately; [[olympiad-number-theory-2/chinese-remainder-theorem]] then puts the answers together.
:::

## The order of an element

Euler's exponent $\varphi(n)$ always works, but it is often not the smallest. For example $\varphi(7) = 6$, yet $2^3 = 8 \equiv 1 \pmod 7$ already. The smallest exponent carries the real information.

::: definition Order {#def-order}
Let $\gcd(a, n) = 1$. The **order** of $a$ modulo $n$, written $\ord_n(a)$, is the smallest positive integer $d$ with $a^d \equiv 1 \pmod n$.
:::

The order exists by Euler's theorem. For example $\ord_7(2) = 3$ ($2, 4, 1$), $\ord_7(3) = 6$ ($3, 2, 6, 4, 5, 1$), $\ord_7(6) = 2$ ($6 \equiv -1$, $36 \equiv 1$) and $\ord_{10}(3) = 4$ ($3, 9, 7, 1$).

::: theorem The order divides every exponent that works {#thm-order}
Let $d = \ord_n(a)$. Then for every integer $k \ge 0$:

$$
a^k \equiv 1 \pmod n \iff d \mid k.
$$

In particular $d \mid \varphi(n)$, and for a prime $p \nmid a$, $\ord_p(a) \mid p - 1$.
:::

::: proof
If $k = dq$, then $a^k = (a^d)^q \equiv 1$. Conversely, suppose $a^k \equiv 1$ and divide $k$ by $d$: $k = dq + r$ with $0 \le r < d$. Then

$$
1 \equiv a^k = (a^d)^q a^r \equiv a^r \pmod n.
$$

Since $r < d$ and $d$ is the *smallest* positive exponent giving $1$, $r$ cannot be positive; so $r = 0$ and $d \mid k$. The last statement follows by taking $k = \varphi(n)$ ([[#thm-euler]]), and $\varphi(p) = p - 1$.
:::

[[#thm-order]] turns "$a^k \equiv 1$" into a divisibility statement about exponents. The typical olympiad use: if $a^k \equiv 1$ and $a^m \equiv 1$, then $\ord(a)$ divides both $k$ and $m$, hence $\gcd(k, m)$.

::: example Divisors of a Mersenne number {#ex-mersenne}
Let $q$ be an odd prime. Prove that every prime divisor $p$ of $2^q - 1$ satisfies $p \equiv 1 \pmod{2q}$. Check this for $2^{11} - 1 = 2047$.
::: solution
**Idea:** find the order of $2$ modulo $p$ from two divisibility facts.

Since $p \mid 2^q - 1$, $p$ is odd and $2^q \equiv 1 \pmod p$. So $d = \ord_p(2)$ divides $q$ by [[#thm-order]]. As $q$ is prime, $d = 1$ or $d = q$; but $d = 1$ would mean $2 \equiv 1 \pmod p$, impossible. So $d = q$. Also $d \mid p - 1$ by Fermat, so $q \mid p - 1$. Finally $p - 1$ is even and $q$ is odd, so $2q \mid p - 1$.

For $q = 11$: $2047 = 23 \cdot 89$, and indeed $23 = 22 + 1$ and $89 = 4 \cdot 22 + 1$. Knowing this, a search for divisors of $2^q - 1$ only needs to try primes of the form $2qk + 1$.
:::
:::

::: example A tower of powers {#ex-tower}
Find the last two digits of $7^{7^7}$ (that is, $7$ to the power $7^7$).
::: solution
**Idea:** find the order of $7$ modulo $100$; then only the exponent $7^7$ modulo that order matters.

$7^2 = 49$ and $7^4 = 49^2 = 2401 \equiv 1 \pmod{100}$, so $\ord_{100}(7) \mid 4$ — in fact it equals $4$, since $49 \not\equiv 1$. So we need $7^7 \bmod 4$: as $7 \equiv -1 \pmod 4$, $7^7 \equiv (-1)^7 \equiv 3 \pmod 4$. Writing $7^7 = 4m + 3$,

$$
7^{7^7} = (7^4)^m \cdot 7^3 \equiv 7^3 = 343 \equiv 43 \pmod{100}.
$$

The last two digits are $43$. Using $\varphi(100) = 40$ would also work, but needs $7^7 \bmod 40$; the order gave a smaller modulus.
:::
:::

::: example Plus one or minus one {#ex-plus-minus}
For which positive integers $n$ is $2^n - 1$ divisible by $7$? For which is $2^n + 1$ divisible by $7$?
::: solution
**Idea:** the powers of $2$ modulo $7$ run in a cycle of length $\ord_7(2) = 3$; list one cycle and read off the answers.

$2^1 \equiv 2$, $2^2 \equiv 4$, $2^3 \equiv 1 \pmod 7$, and then the cycle $2, 4, 1$ repeats. So $7 \mid 2^n - 1 \iff 2^n \equiv 1 \iff 3 \mid n$, by [[#thm-order]].

For the second question we would need $2^n \equiv -1 \equiv 6 \pmod 7$. But the only values of $2^n$ modulo $7$ are $2, 4, 1$, so $7 \nmid 2^n + 1$ for every $n$.

The general lesson: $a^n \equiv -1 \pmod p$ is possible only if $\ord_p(a)$ is even. Indeed, if $a^n \equiv -1$ then $a^{2n} \equiv 1$, so the order $d$ divides $2n$ but not $n$; that forces $d$ to be even.
:::
:::

::: intuition Orders as cycles
Picture the powers $1, a, a^2, a^3, \dots$ modulo $n$ as a walk round a circle of $d = \ord_n(a)$ stations, returning to $1$ after every $d$ steps. Landing on $1$ after $k$ steps means walking a whole number of laps, that is, $d \mid k$. Fermat's and Euler's theorems say that $p - 1$ or $\varphi(n)$ steps are always a whole number of laps — but a lap may be much shorter.
:::

::: quiz
Which of these are possible values of $\ord_{11}(a)$ for some $a$ not divisible by $11$?
- [x] $1$
- [x] $5$
- [ ] $3$
- [x] $10$
::: solution
The order divides $\varphi(11) = 10$, so it is one of $1, 2, 5, 10$. All of these occur: $\ord(1) = 1$, $\ord(10) = 2$, $\ord(3) = 5$ (since $3^5 = 243 = 22 \cdot 11 + 1$) and $\ord(2) = 10$. The order $3$ is impossible because $3 \nmid 10$.
:::
:::

::: widget modular
n: 13
mode: powers
a: 2
caption: Powers of $a$ modulo $13$. For $a = 2$ the cycle has length $12$, the largest possible: every non-zero remainder appears. Try $a = 3$ (order $3$), $a = 5$ (order $4$) and $a = 12$ (order $2$): every order divides $12$, as [[#thm-order]] says.
:::

A number $g$ with $\ord_p(g) = p - 1$, whose powers run through all non-zero remainders modulo $p$, is called a **primitive root** modulo $p$. For example $2$ is a primitive root modulo $13$, and $3$ is one modulo $7$. It is a theorem of Gauss that **every prime has a primitive root**; we shall not need its proof, which is longer.

::: application Decimal periods and secret codes
The decimal expansion of $\frac{1}{n}$, for $n$ coprime to $10$, repeats with period exactly $\ord_n(10)$: for $\frac17 = 0.\overline{142857}$ the period is $6 = \ord_7(10)$, and for $\frac{1}{13} = 0.\overline{076923}$ it is again $6$. Euler's theorem is also the mathematics behind the RSA cryptosystem, published by Rivest, Shamir and Adleman in 1977: a message $m$ is encrypted as $m^e \bmod N$ with $N = pq$ a product of two large secret primes, and decrypted by raising to a power $d$ with $ed \equiv 1 \pmod{\varphi(N)}$, so that $(m^e)^d = m \cdot (m^{\varphi(N)})^k \equiv m$. Computing $d$ requires $\varphi(N) = (p-1)(q-1)$, which seems to require factorising $N$.
:::

::: history
Pierre de Fermat stated the little theorem in a letter to Frénicle de Bessy in 1640, without proof. Gottfried Wilhelm Leibniz wrote down a proof that was never published in his lifetime, and the first published proof was given by Leonhard Euler in 1736. Euler returned to the theorem several times; in a paper published in 1763 he introduced the function now called $\varphi(n)$ and proved the general theorem $a^{\varphi(n)} \equiv 1 \pmod n$. The symbol $\varphi$ itself was introduced later, by Gauss, who in the *Disquisitiones Arithmeticae* (1801) also studied orders systematically and proved that every prime has a primitive root.
:::

## Where this leads

The order of an element is the main tool for problems such as "for which $n$ does $n \mid 2^n + 1$?" in [[olympiad-number-theory-2/nt-problem-solving]]. Euler's theorem combined with [[olympiad-number-theory-2/chinese-remainder-theorem]] handles moduli that share a factor with the base. Fermat's theorem is the starting point of [[olympiad-number-theory-2/quadratic-residues]]: raising to the power $\frac{p-1}{2}$ instead of $p - 1$ tells us whether a number is a square modulo $p$. And in [[olympiad-number-theory-2/prime-powers]] the lifting-the-exponent lemma tells us exactly how many times a prime divides $a^n - 1$.

::: summary
- **Fermat:** for a prime $p \nmid a$, $a^{p-1} \equiv 1 \pmod p$; and $a^p \equiv a$ for all $a$ ([[#thm-fermat]]). The proof multiplies $1, \dots, p-1$ by $a$, which only shuffles them.
- $\varphi(n)$ counts $1 \le k \le n$ coprime to $n$; $\varphi(p^k) = p^{k-1}(p-1)$, $\varphi$ is multiplicative on coprime numbers, and $\varphi(n) = n\prod(1 - \frac1p)$ ([[#thm-phi]]).
- **Euler:** $a^{\varphi(n)} \equiv 1 \pmod n$ when $\gcd(a, n) = 1$ ([[#thm-euler]]). Check the gcd first.
- The **order** $\ord_n(a)$ is the smallest $d \ge 1$ with $a^d \equiv 1$; $a^k \equiv 1 \iff \ord_n(a) \mid k$, so the order divides $\varphi(n)$ and $p - 1$ ([[#thm-order]]).
- To reduce a huge exponent, reduce it modulo the order (or modulo $\varphi(n)$).
- The converse of Fermat is false: $341$ and $561$ pass the test without being prime.
:::

## Exercises

::: exercise A power modulo 13 {level=1 check="1"}
Find the remainder of $5^{2028}$ on division by $13$.
::: solution
By Fermat, $5^{12} \equiv 1 \pmod{13}$, and $2028 = 12 \cdot 169$. So $5^{2028} = (5^{12})^{169} \equiv 1$. The remainder is $1$.
:::
:::

::: exercise Totient of 1000 {level=1 check="400"}
Compute $\varphi(1000)$.
::: solution
$1000 = 2^3 \cdot 5^3$, so $\varphi(1000) = 1000 \cdot \frac12 \cdot \frac45 = 400$. (Or $\varphi(8)\varphi(125) = 4 \cdot 100 = 400$.)
:::
:::

::: exercise Fractions in lowest terms {level=2 check="16"}
How many of the fractions $\frac{1}{60}, \frac{2}{60}, \dots, \frac{59}{60}$ are already in lowest terms?
::: solution
**Idea:** $\frac{k}{60}$ is in lowest terms exactly when $\gcd(k, 60) = 1$; that is what $\varphi$ counts. (The number $60$ itself is not coprime to $60$, so it does not matter that $\frac{60}{60}$ is missing from the list.)

$60 = 2^2 \cdot 3 \cdot 5$, so $\varphi(60) = 60 \cdot \frac12 \cdot \frac23 \cdot \frac45 = 16$.
:::
:::

::: exercise Last two digits {level=2 check="9"}
Find the last two digits of $13^{2026}$ (as a number from $0$ to $99$).
::: solution
**Idea:** Euler modulo $100$ reduces the exponent modulo $40$; then square repeatedly.

$\gcd(13, 100) = 1$ and $\varphi(100) = 40$; $2026 = 40 \cdot 50 + 26$, so $13^{2026} \equiv 13^{26} \pmod{100}$. Modulo $100$: $13^2 = 169 \equiv 69$, $13^4 \equiv 69^2 = 4761 \equiv 61$, $13^8 \equiv 61^2 = 3721 \equiv 21$, $13^{16} \equiv 21^2 = 441 \equiv 41$. Then $13^{26} = 13^{16} \cdot 13^8 \cdot 13^2 \equiv 41 \cdot 21 \cdot 69$; $41 \cdot 21 = 861 \equiv 61$ and $61 \cdot 69 = 4209 \equiv 9$. The last two digits are $09$.
:::
:::

::: exercise An order {level=2 check="8"}
Find $\ord_{17}(2)$.
::: solution
**Idea:** the order divides $16$, so only $1, 2, 4, 8, 16$ need testing.

$2^1 = 2$, $2^2 = 4$, $2^4 = 16 \equiv -1$, so $2^8 \equiv 1 \pmod{17}$. None of $1, 2, 4$ works, so by [[#thm-order]] the order is a divisor of $8$ that is not a divisor of $4$: it is $8$.
:::
:::

::: exercise A double tower {level=2 check="2"}
Find the remainder when $2^{2^{2026}}$ is divided by $7$.
::: hint
$\ord_7(2) = 3$. What is $2^{2026}$ modulo $3$?
:::
::: solution
**Idea:** reduce the exponent modulo the order of $2$.

$2^3 = 8 \equiv 1 \pmod 7$, so $\ord_7(2) = 3$, and only $2^{2026} \bmod 3$ matters. As $2 \equiv -1 \pmod 3$, $2^{2026} \equiv (-1)^{2026} = 1 \pmod 3$. Writing $2^{2026} = 3m + 1$: $2^{2^{2026}} = (2^3)^m \cdot 2 \equiv 2 \pmod 7$.
:::
:::

::: exercise φ is even {level=2}
Prove that $\varphi(n)$ is even for every $n \ge 3$.
::: hint
Pair $k$ with $n - k$.
:::
::: solution
**Idea:** the numbers coprime to $n$ come in pairs $\{k, n-k\}$.

$\gcd(k, n) = \gcd(n - k, n)$, since any common divisor of $k$ and $n$ divides $n - k$, and vice versa. So $k \mapsto n - k$ maps the numbers in $\{1, \dots, n-1\}$ coprime to $n$ to themselves. A number is paired with itself only if $k = n - k$, that is, $n = 2k$; but then $\gcd(k, n) = k$, which is $1$ only if $k = 1$, $n = 2$. For $n \ge 3$ there are no fixed points, so the coprime numbers split into pairs, and $\varphi(n)$ is even.
:::
:::

::: exercise Repunits {level=3}
Let $p$ be a prime other than $2$, $3$ and $5$. Prove that $p$ divides the number $11\dots1$ consisting of $p - 1$ ones.
::: hint
Nine times that number is $10^{p-1} - 1$.
:::
::: solution
**Idea:** the repunit is $\frac{10^{p-1} - 1}{9}$; Fermat handles the numerator, and $p \ne 3$ handles the $9$.

$\underbrace{11\dots1}_{p-1} = 1 + 10 + \dots + 10^{p-2} = \dfrac{10^{p-1} - 1}{9}$. Since $p \ne 2, 5$, $p \nmid 10$, so by Fermat $p \mid 10^{p-1} - 1 = 9 \cdot \underbrace{11\dots1}_{p-1}$. Since $p \ne 3$, $p \nmid 9$, so $p$ (being prime) divides the repunit. For example $7 \mid 111111 = 7 \cdot 15873$.
:::
:::

::: exercise Primes dividing n⁴ + 1 {level=3}
Let $n$ be an integer and $p$ an odd prime with $p \mid n^4 + 1$. Prove that $p \equiv 1 \pmod 8$.
::: hint
Show that $\ord_p(n) = 8$.
:::
::: solution
**Idea:** $n^4 \equiv -1$ pins down the order of $n$ exactly, and the order divides $p - 1$.

$p \nmid n$ (otherwise $p \mid 1$). From $n^4 \equiv -1 \pmod p$ we get $n^8 \equiv 1$, so $d = \ord_p(n)$ divides $8$ ([[#thm-order]]): $d \in \{1, 2, 4, 8\}$. If $d$ were $1$, $2$ or $4$, then $d \mid 4$ and $n^4 \equiv 1$; together with $n^4 \equiv -1$ this gives $1 \equiv -1$, so $p \mid 2$, impossible for odd $p$. Hence $d = 8$, and $8 \mid p - 1$ by [[#thm-order]]. For example $2^4 + 1 = 17$ and $3^4 + 1 = 82 = 2 \cdot 41$, with $17 = 2 \cdot 8 + 1$ and $41 = 5 \cdot 8 + 1$.
:::
:::

::: exercise Euler fails, the answer survives {level=3 check="76"}
Find the last two digits of $2026^{2026}$.
::: hint
$\gcd(2026, 100) \ne 1$, so treat the remainders modulo $4$ and modulo $25$ separately.
:::
::: solution
**Idea:** Euler's theorem does not apply because $2026$ is even, so split $100 = 4 \cdot 25$ into coprime parts.

Modulo $4$: $2026 \equiv 2$, and $2^{2026}$ is a multiple of $4$, so $2026^{2026} \equiv 0 \pmod 4$.

Modulo $25$: $2026 = 81 \cdot 25 + 1 \equiv 1$, so $2026^{2026} \equiv 1 \pmod{25}$.

The numbers from $0$ to $99$ that are $\equiv 1 \pmod{25}$ are $1, 26, 51, 76$; the only multiple of $4$ among them is $76$. Since a number modulo $100$ is determined by its remainders modulo $4$ and $25$ (two numbers with the same remainders differ by a multiple of $4$ and of $25$, hence of $100$), the last two digits are $76$.
:::
:::

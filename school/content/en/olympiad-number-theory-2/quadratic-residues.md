Square the numbers $1, 2, \dots, 10$ and take remainders modulo $11$:

$$
1,\ 4,\ 9,\ 5,\ 3,\ 3,\ 5,\ 9,\ 4,\ 1.
$$

Only five different remainders appear — $1, 3, 4, 5, 9$ — each exactly twice, and the list is symmetric, because $(11 - x)^2 \equiv x^2$. So modulo $11$, exactly half of the non-zero remainders are squares. The other half, $2, 6, 7, 8, 10$, are not: there is no whole number whose square ends in remainder $2$ on division by $11$.

In [[olympiad-number-theory-1/parity-and-squares]] we used the squares modulo $3$, $4$ and $8$ to prove that equations have no solutions. This chapter answers the question for every prime modulus: which numbers are squares modulo $p$? We count them, find a quick test (**Euler's criterion**), decide exactly when $-1$ is a square, and on the way prove **Wilson's theorem**, a surprising formula for $(p - 1)!$ modulo $p$. The payoff is a set of facts about numbers like $n^2 + 1$ that olympiad problems use again and again.

Throughout, $p$ is an odd prime.

## Squares modulo a prime

::: definition Quadratic residues {#def-qr}
Let $a$ be an integer not divisible by $p$. If $x^2 \equiv a \pmod p$ has a solution, $a$ is a **quadratic residue** modulo $p$; otherwise $a$ is a **quadratic non-residue**. The **Legendre symbol** records which:

$$
\left(\frac{a}{p}\right) = \begin{cases} \phantom{-}1 & \text{if } a \text{ is a quadratic residue mod } p, \\ -1 & \text{if } a \text{ is a non-residue mod } p, \\ \phantom{-}0 & \text{if } p \mid a. \end{cases}
$$
:::

So $\left(\frac{3}{11}\right) = 1$ (as $5^2 = 25 \equiv 3$) and $\left(\frac{2}{11}\right) = -1$. The symbol depends only on $a$ modulo $p$.

::: theorem Half are squares {#thm-half}
Modulo an odd prime $p$, there are exactly $\frac{p-1}{2}$ quadratic residues among $1, 2, \dots, p - 1$, namely the remainders of

$$
1^2,\ 2^2,\ \dots,\ \left(\tfrac{p-1}{2}\right)^2,
$$

which are all different. Each quadratic residue has exactly two square roots modulo $p$, of the form $\pm x$.
:::

::: proof
Every non-zero $x$ is congruent to $\pm k$ for some $k \in \{1, \dots, \frac{p-1}{2}\}$, and $(-k)^2 = k^2$; so every quadratic residue is one of $1^2, \dots, \left(\frac{p-1}{2}\right)^2$.

These are different: if $j^2 \equiv k^2$ with $1 \le j, k \le \frac{p-1}{2}$, then $p \mid (j - k)(j + k)$. As $2 \le j + k \le p - 1$, $p \nmid j + k$; so $p \mid j - k$, and $j = k$. Hence there are exactly $\frac{p-1}{2}$ residues.

If $x^2 \equiv a$, then $(-x)^2 \equiv a$ too, and $x \not\equiv -x$ (as $p$ is odd and $p \nmid x$). If also $y^2 \equiv a$, then $p \mid (y - x)(y + x)$, so $y \equiv \pm x$. So there are exactly two roots.
:::

::: widget modular
n: 11
mode: multiply
caption: The multiplication table modulo $11$. The squares sit on the diagonal: $1, 4, 9, 5, 3, 3, 5, 9, 4, 1$ — five residues, each twice. Try $n = 13$ (residues $1, 3, 4, 9, 10, 12$) and $n = 7$ (residues $1, 2, 4$). Can you see which primes have $p - 1$ on the diagonal?
:::

How do residues and non-residues multiply? Using the shuffle idea from [[olympiad-number-theory-2/modular-arithmetic#thm-shuffle]] we get a clean rule.

::: theorem Products of residues {#thm-product}
For $a, b$ not divisible by $p$:

$$
\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right).
$$

In words: residue $\times$ residue $=$ residue, residue $\times$ non-residue $=$ non-residue, and non-residue $\times$ non-residue $=$ residue.
:::

::: proof
*Residue times residue.* If $a \equiv x^2$ and $b \equiv y^2$, then $ab \equiv (xy)^2$.

*Residue times non-residue.* If $a \equiv x^2$ and $ab \equiv z^2$, then $b \equiv (z x^{-1})^2$ would be a residue. So if $b$ is a non-residue, $ab$ is a non-residue.

*Non-residue times non-residue.* Let $a$ be a non-residue. Multiplying the $\frac{p-1}{2}$ residues by $a$ gives $\frac{p-1}{2}$ different remainders (as $a$ has an inverse), all non-residues by the previous case. There are only $\frac{p-1}{2}$ non-residues, so $a \cdot (\text{residue})$ runs through all of them. Now if $b$ is also a non-residue and $ab$ were a non-residue, then $ab \equiv ar$ for some residue $r$, and cancelling $a$ gives $b \equiv r$, a residue — a contradiction. So $ab$ is a residue.
:::

::: example Which numbers are squares modulo 13? {#ex-13}
List the quadratic residues modulo $13$, and use them to decide whether $x^2 \equiv 10 \pmod{13}$ and $x^2 \equiv 5 \pmod{13}$ have solutions.
::: solution
**Idea:** by [[#thm-half]] it is enough to square $1, \dots, 6$.

$1, 4, 9, 16 \equiv 3, 25 \equiv 12, 36 \equiv 10$. So the residues are $1, 3, 4, 9, 10, 12$, and the non-residues are $2, 5, 6, 7, 8, 11$.

$10$ is a residue: $x \equiv \pm 6$, that is, $x \equiv 6$ or $7 \pmod{13}$. $5$ is a non-residue, so $x^2 \equiv 5 \pmod{13}$ has no solution. Consistent with [[#thm-product]]: $10 = 2 \cdot 5$ is a product of two non-residues.
:::
:::

::: quiz
Modulo $13$ the non-residues are $2, 5, 6, 7, 8, 11$. Which of these numbers are quadratic residues modulo $13$?
- [x] $2 \cdot 7 = 14$
- [ ] $3 \cdot 5 = 15$
- [x] $6 \cdot 11 = 66$
- [x] $4 \cdot 10 = 40$
::: solution
By [[#thm-product]]: $14$ is non-residue $\times$ non-residue, so a residue ($14 \equiv 1$). $15$ is residue $\times$ non-residue, so a non-residue ($15 \equiv 2$). $66$ is non-residue $\times$ non-residue, a residue ($66 \equiv 1$). $40$ is residue $\times$ residue, a residue ($40 \equiv 1$).
:::
:::

::: remark Squares modulo composite numbers
For a composite modulus, combine primes with [[olympiad-number-theory-2/chinese-remainder-theorem]]: for coprime $m$ and $n$, $a$ is a square modulo $mn$ exactly when it is a square modulo $m$ and modulo $n$. For example $x^2 \equiv 4 \pmod{15}$ has the four solutions $x \equiv 2, 7, 8, 13$, one for each choice of $\pm 2$ modulo $3$ and $\pm 2$ modulo $5$; and $11$ is not a square modulo $15$, because $11 \equiv 2 \pmod 3$ is not a square modulo $3$.
:::

## Wilson's theorem

Before the test for residues, a beautiful fact about factorials, proved by the same pairing idea.

::: theorem Wilson's theorem {#thm-wilson}
For every prime $p$,

$$
(p - 1)! \equiv -1 \pmod p.
$$ {#eq-wilson}

Conversely, if $n \ge 2$ and $(n - 1)! \equiv -1 \pmod n$, then $n$ is prime.
:::

::: proof
For $p = 2$: $1! = 1 \equiv -1 \pmod 2$. Let $p$ be odd.

**Idea:** pair each number with its inverse; most pairs multiply to $1$.

Each $a \in \{1, \dots, p-1\}$ has exactly one inverse $a'$ in the same set ([[olympiad-number-theory-2/modular-arithmetic#thm-inverse]]), and $(a')' = a$. A number is its own inverse when $a^2 \equiv 1$, that is, $a \equiv \pm 1$ (only $1$ and $p - 1$), since $p \mid (a - 1)(a + 1)$. So the numbers $2, 3, \dots, p - 2$ split into $\frac{p-3}{2}$ pairs $\{a, a'\}$ with $aa' \equiv 1$. Multiplying everything:

$$
(p-1)! = 1 \cdot (p - 1) \cdot \prod_{\text{pairs}} aa' \equiv 1 \cdot (-1) \cdot 1 = -1 \pmod p.
$$

*Converse.* If $n$ is composite, it has a divisor $d$ with $1 < d < n$. Then $d$ is one of the factors of $(n - 1)!$, so $d \mid (n - 1)!$. If $(n-1)! \equiv -1 \pmod n$, then also $d \mid (n-1)! + 1$, so $d \mid 1$ — a contradiction.
:::

For $p = 7$: $6! = 720 = 103 \cdot 7 - 1$. In the proof the pairs are $\{2, 4\}$ and $\{3, 5\}$, with $2 \cdot 4 = 8 \equiv 1$ and $3 \cdot 5 = 15 \equiv 1$.

::: example Part of a factorial {#ex-97}
Find the remainder of $97!$ on division by $101$.
::: solution
**Idea:** complete $97!$ to $100!$, which Wilson's theorem knows, using small negative numbers for the missing factors.

$101$ is prime, so $100! \equiv -1 \pmod{101}$. Also $100! = 97! \cdot 98 \cdot 99 \cdot 100 \equiv 97! \cdot (-3)(-2)(-1) = -6 \cdot 97!$. Hence $-6 \cdot 97! \equiv -1$, that is, $6 \cdot 97! \equiv 1 \pmod{101}$, and $97!$ is the inverse of $6$. Since $6 \cdot 17 = 102 \equiv 1$, we get $97! \equiv 17 \pmod{101}$.
:::
:::

::: remark Wilson's theorem as a primality test
By the converse part of [[#thm-wilson]], "$n$ is prime if and only if $n \mid (n-1)! + 1$" is a perfect test for primes. It is useless in practice: computing $(n-1)! \bmod n$ needs about $n$ multiplications, far more than trial division by the numbers up to $\sqrt n$. Its value is in proofs, where it turns a statement about a prime into an identity between products — as in the proof of [[#thm-minus-one]] below, where pairing $k$ with $p - k$ evaluates half of the factorial.
:::

::: quiz
What is the remainder of $15!$ on division by $17$?
- [ ] $0$
- [x] $1$
- [ ] $15$
- [ ] $16$
::: solution
By Wilson, $16! \equiv -1 \pmod{17}$. But $16! = 15! \cdot 16 \equiv 15! \cdot (-1)$, so $-15! \equiv -1$ and $15! \equiv 1$.
:::
:::

## Euler's criterion

Listing all squares is slow for large $p$. Euler found a test by a single power — computable by repeated squaring. We need one fact about polynomials modulo a prime.

::: lemma Lagrange: few roots {#lem-lagrange}
Let $f(x) = c_d x^d + \dots + c_1 x + c_0$ have integer coefficients with $p \nmid c_d$. Then $f(x) \equiv 0 \pmod p$ has at most $d$ solutions modulo $p$.
:::

::: proof
Induction on $d$. For $d = 0$, $f = c_0 \not\equiv 0$ has no roots. Suppose the claim holds for degree $d - 1$ and that $f$, of degree $d$, has a root $r$. Since $x^k - r^k = (x - r)(x^{k-1} + \dots + r^{k-1})$, subtracting $f(r) \equiv 0$ gives

$$
f(x) \equiv f(x) - f(r) = \sum_k c_k (x^k - r^k) = (x - r)\,g(x) \pmod p,
$$

where $g$ has integer coefficients, degree $d - 1$ and leading coefficient $c_d$. If $s \not\equiv r$ is another root, then $p \mid (s - r) g(s)$ and $p \nmid s - r$, so $g(s) \equiv 0$ — here we use that $p$ is prime. By induction $g$ has at most $d - 1$ roots, so $f$ has at most $d$.
:::

::: theorem Euler's criterion {#thm-euler-criterion}
For $a$ not divisible by the odd prime $p$,

$$
a^{\frac{p-1}{2}} \equiv \left(\frac{a}{p}\right) \pmod p.
$$ {#eq-euler-criterion}

That is, $a^{(p-1)/2} \equiv 1$ if $a$ is a quadratic residue and $\equiv -1$ if it is not.
:::

::: proof
*Residues.* If $a \equiv b^2$, then $a^{(p-1)/2} \equiv b^{p-1} \equiv 1$ by Fermat's little theorem ([[olympiad-number-theory-2/fermat-and-euler#thm-fermat]]).

*Non-residues.* By the first part, the $\frac{p-1}{2}$ residues are all roots of $x^{(p-1)/2} - 1 \equiv 0$. By [[#lem-lagrange]] this polynomial has at most $\frac{p-1}{2}$ roots, so the residues are **all** its roots, and a non-residue $a$ satisfies $a^{(p-1)/2} \not\equiv 1$. But $\left(a^{(p-1)/2}\right)^2 = a^{p-1} \equiv 1$, so $a^{(p-1)/2} \equiv \pm 1$ (the only square roots of $1$ modulo a prime). Hence $a^{(p-1)/2} \equiv -1$.
:::

::: example Is 2026 a square modulo 101? {#ex-2026}
Decide whether $x^2 \equiv 2026 \pmod{101}$ has a solution.
::: solution
**Idea:** Euler's criterion with repeated squaring.

$2026 = 20 \cdot 101 + 6$, so we test $a = 6$ and need $6^{50} \bmod 101$. Squaring modulo $101$: $6^2 = 36$, $6^4 \equiv 36^2 = 1296 \equiv 84$, $6^8 \equiv 84^2 = 7056 \equiv 87$, $6^{16} \equiv 87^2 = 7569 \equiv 95$, $6^{32} \equiv 95^2 = 9025 \equiv 36$. With $50 = 32 + 16 + 2$:

$$
6^{50} \equiv 36 \cdot 95 \cdot 36 \pmod{101}.
$$

$36 \cdot 95 = 3420 = 33 \cdot 101 + 87 \equiv 87$, and $87 \cdot 36 = 3132 = 31 \cdot 101 + 1 \equiv 1$. So $6^{50} \equiv 1$, and by [[#thm-euler-criterion]] $2026$ **is** a square modulo $101$. (Indeed $39^2 = 1521 = 15 \cdot 101 + 6$.)
:::
:::

::: example Square roots when p ≡ 3 (mod 4) {#ex-root-formula}
Let $p \equiv 3 \pmod 4$ and let $a$ be a quadratic residue modulo $p$. Show that $x = a^{(p+1)/4}$ is a square root of $a$, and use it to find a square root of $5$ modulo $19$.
::: solution
**Idea:** square $x$ and use Euler's criterion for the extra factor.

Since $p \equiv 3 \pmod 4$, $\frac{p+1}{4}$ is an integer. Then

$$
x^2 = a^{\frac{p+1}{2}} = a \cdot a^{\frac{p-1}{2}} \equiv a \cdot 1 = a \pmod p
$$

by [[#thm-euler-criterion]]. For $p = 19$, $a = 5$: $\frac{p+1}{4} = 5$ and $5^5 = 5^4 \cdot 5 \equiv 17 \cdot 5 = 85 = 4 \cdot 19 + 9 \equiv 9$. Check: $9^2 = 81 = 4 \cdot 19 + 5$. So the square roots of $5$ modulo $19$ are $\pm 9$. For $p \equiv 1 \pmod 4$ there is no such simple formula, and finding square roots needs a cleverer algorithm.
:::
:::

::: widget modular
n: 23
mode: powers
a: 5
caption: Powers of $a$ modulo $23$. Look at the $11$th power, $a^{(23-1)/2}$: for $a = 5$ it is $22 \equiv -1$, so $5$ is a non-residue; for $a = 2$ it is $1$, so $2$ is a residue ($5^2 = 25 \equiv 2$). This is Euler's criterion. A non-residue never has an order dividing $11$.
:::

::: warning Euler's criterion needs p ∤ a
If $p \mid a$, then $a^{(p-1)/2} \equiv 0$, which is neither $1$ nor $-1$; the criterion is only about numbers coprime to $p$. Also, the test answers *whether* a square root exists, not *what* it is — finding the root is a separate (and harder) problem.
:::

## When is −1 a square?

Euler's criterion with $a = -1$ gives a complete answer at once.

::: theorem The square roots of −1 {#thm-minus-one}
For an odd prime $p$, $-1$ is a quadratic residue modulo $p$ if and only if $p \equiv 1 \pmod 4$. In that case

$$
\left(\left(\tfrac{p-1}{2}\right)!\right)^2 \equiv -1 \pmod p.
$$ {#eq-root}
:::

::: proof
By [[#thm-euler-criterion]], $\left(\frac{-1}{p}\right) \equiv (-1)^{(p-1)/2}$, which is $1$ when $\frac{p-1}{2}$ is even, that is, when $p \equiv 1 \pmod 4$, and $-1$ when $p \equiv 3 \pmod 4$. (Two values that are each $\pm 1$ and congruent modulo $p > 2$ are equal.)

For the explicit root, pair each factor $k$ of $(p-1)!$ with $p - k \equiv -k$:

$$
-1 \equiv (p-1)! = \prod_{k=1}^{(p-1)/2} k\,(p - k) \equiv \prod_{k=1}^{(p-1)/2} (-k^2) = (-1)^{\frac{p-1}{2}} \left(\left(\tfrac{p-1}{2}\right)!\right)^2,
$$

using Wilson's theorem. When $p \equiv 1 \pmod 4$, $(-1)^{(p-1)/2} = 1$, which gives [[#eq-root]].
:::

For $p = 13$: $6! = 720 = 55 \cdot 13 + 5$, and $5^2 = 25 \equiv -1 \pmod{13}$. Since $x^2 \equiv -1 \pmod p$ means $p \mid x^2 + 1$, the theorem says:

::: corollary Prime divisors of n² + 1 {#cor-n2-plus-1}
Every odd prime divisor of $n^2 + 1$ is $\equiv 1 \pmod 4$.
:::

::: proof
If $p$ is odd and $p \mid n^2 + 1$, then $p \nmid n$ and $n^2 \equiv -1 \pmod p$, so $-1$ is a quadratic residue, and $p \equiv 1 \pmod 4$ by [[#thm-minus-one]].
:::

::: example Infinitely many primes of the form 4k + 1 {#ex-infinite}
Prove that there are infinitely many primes $p \equiv 1 \pmod 4$.
::: solution
**Idea:** Euclid's argument ([[olympiad-number-theory-1/primes-and-divisors]]) with $n^2 + 1$ in place of $n + 1$.

Suppose $p_1, \dots, p_k$ were all the primes $\equiv 1 \pmod 4$. Let $N = (2p_1 p_2 \cdots p_k)^2 + 1$. $N$ is odd and greater than $1$, so it has an odd prime divisor $q$. By [[#cor-n2-plus-1]], $q \equiv 1 \pmod 4$, so $q$ is one of the $p_i$. But then $q$ divides both $N$ and $N - 1 = (2p_1 \cdots p_k)^2$, hence divides $1$ — impossible. So the list is never complete.
:::
:::

::: example An equation with no solutions {#ex-4xy}
Prove that $4xy - x - y = z^2$ has no solutions in positive integers.
::: solution
**Idea:** multiply by $4$ and factorise, so that a number $\equiv 3 \pmod 4$ divides something of the form $m^2 + 1$.

Multiplying by $4$ and adding $1$: $16xy - 4x - 4y + 1 = 4z^2 + 1$, that is,

$$
(4x - 1)(4y - 1) = (2z)^2 + 1.
$$

The number $4x - 1 \ge 3$ is $\equiv 3 \pmod 4$. A product of numbers that are all $\equiv 1 \pmod 4$ is $\equiv 1 \pmod 4$, so $4x - 1$ has a prime divisor $q \equiv 3 \pmod 4$ (it is odd, so $2$ is not a divisor). Then $q \mid (2z)^2 + 1$, contradicting [[#cor-n2-plus-1]]. So there are no solutions.
:::
:::

::: remark Two more facts, without proof
Similar but longer arguments show that $\left(\frac{2}{p}\right) = 1$ exactly when $p \equiv \pm 1 \pmod 8$ (so $2$ is a square modulo $7$, $17$, $23$, $31$, … but not modulo $3$, $5$, $11$, $13$, …), and the **law of quadratic reciprocity**: for distinct odd primes $p$ and $q$, $\left(\frac{p}{q}\right) = \left(\frac{q}{p}\right)$ unless both are $\equiv 3 \pmod 4$, in which case $\left(\frac{p}{q}\right) = -\left(\frac{q}{p}\right)$. With these, any Legendre symbol can be computed by hand quickly; for example $\left(\frac{6}{101}\right) = \left(\frac{2}{101}\right)\left(\frac{3}{101}\right) = (-1)\left(\frac{101}{3}\right) = (-1)\left(\frac{2}{3}\right) = 1$, agreeing with [[#ex-2026]].
:::

::: application Sums of two squares
Fermat stated, and Euler proved, that a prime $p$ is a sum of two squares exactly when $p = 2$ or $p \equiv 1 \pmod 4$: $5 = 1 + 4$, $13 = 4 + 9$, $17 = 1 + 16$, $29 = 4 + 25$. One direction is a remainder check (a sum of two squares is never $\equiv 3 \pmod 4$); the other starts from [[#thm-minus-one]]: a solution of $x^2 \equiv -1 \pmod p$ can be turned into $p = a^2 + b^2$. This is the starting point of the theory of which numbers are sums of two, three or four squares.
:::

::: history
Wilson's theorem was published by Edward Waring in 1770, who credited his student John Wilson with discovering it; neither of them could prove it, and Joseph-Louis Lagrange gave the first proof in 1771. Euler studied quadratic residues and found the criterion that bears his name. Adrien-Marie Legendre introduced his symbol in 1798, in his *Essai sur la théorie des nombres*, and attempted a proof of quadratic reciprocity. The first complete proof was given by Carl Friedrich Gauss, who found it in 1796, while still a teenager, and published it in the *Disquisitiones Arithmeticae* in 1801; he later gave several more proofs, calling the result the "fundamental theorem" of the subject.
:::

## Where this leads

Quadratic residues settle many Diophantine equations: an equation of the form $x^2 = \dots$ has no solution as soon as the right side is a non-residue modulo some prime. In [[olympiad-number-theory-2/nt-problem-solving]] we use [[#cor-n2-plus-1]] and Euler's criterion on full problems. A typical pattern: to show that an equation $x^2 = f(y)$ has no integer solutions, look for a prime $p$ for which $f(y)$ only takes non-residue values modulo $p$, whatever $y$ is. The bigger story — quadratic reciprocity, sums of two and four squares, and the generalisation of the Legendre symbol to all moduli (the Jacobi symbol) — is the opening of a university course in number theory, and quadratic residues are also used in cryptography and in the design of error-correcting codes.

::: summary
- Modulo an odd prime $p$, exactly half of $1, \dots, p - 1$ are quadratic residues: the squares of $1, \dots, \frac{p-1}{2}$ ([[#thm-half]]).
- The Legendre symbol is multiplicative: non-residue $\times$ non-residue $=$ residue ([[#thm-product]]).
- **Wilson:** $(p - 1)! \equiv -1 \pmod p$, and this characterises primes ([[#thm-wilson]]).
- A polynomial of degree $d$ has at most $d$ roots modulo a prime ([[#lem-lagrange]]).
- **Euler's criterion:** $a^{(p-1)/2} \equiv \left(\frac ap\right) \pmod p$ ([[#thm-euler-criterion]]).
- $-1$ is a square modulo $p$ exactly when $p \equiv 1 \pmod 4$ ([[#thm-minus-one]]); so odd prime divisors of $n^2 + 1$ are $\equiv 1 \pmod 4$ ([[#cor-n2-plus-1]]).
:::

## Exercises

::: exercise Sum of the residues {level=1 check="39"}
Find the sum of the quadratic residues modulo $13$ among $1, 2, \dots, 12$.
::: solution
From [[#ex-13]] the residues are $1, 3, 4, 9, 10, 12$, with sum $39$. (Notice $39 = 3 \cdot 13$: for $p \equiv 1 \pmod 4$, $r$ is a residue exactly when $p - r$ is, so the residues pair up into sums $p$.)
:::
:::

::: exercise Wilson for 23 {level=1 check="1"}
Find the remainder of $21!$ on division by $23$.
::: solution
By Wilson, $22! \equiv -1 \pmod{23}$. And $22! = 21! \cdot 22 \equiv 21! \cdot (-1)$, so $21! \equiv 1$.
:::
:::

::: exercise A square root of −1 {level=2 check="13"}
Use [[#eq-root]] to find a number $x$ between $0$ and $16$ with $x^2 \equiv -1 \pmod{17}$; give the value of $8!$ modulo $17$.
::: solution
**Idea:** $17 \equiv 1 \pmod 4$, so $x = 8! \bmod 17$ works.

Modulo $17$: $1 \cdot 2 \cdot 3 \cdot 4 = 24 \equiv 7$; $7 \cdot 5 = 35 \equiv 1$; $1 \cdot 6 = 6$; $6 \cdot 7 = 42 \equiv 8$; $8 \cdot 8 = 64 \equiv 13$. So $8! \equiv 13$, and indeed $13^2 = 169 = 10 \cdot 17 - 1 \equiv -1$. (The other root is $17 - 13 = 4$: $4^2 = 16 \equiv -1$.)
:::
:::

::: exercise A squared factorial {level=2 check="100"}
Find the remainder of $(50!)^2$ on division by $101$.
::: solution
**Idea:** $101 \equiv 1 \pmod 4$ and $50 = \frac{101 - 1}{2}$, so [[#eq-root]] applies directly.

$(50!)^2 \equiv -1 \equiv 100 \pmod{101}$.
:::
:::

::: exercise Non-residues and 5 {level=2}
Use Euler's criterion to decide whether $x^2 \equiv 5 \pmod{19}$ has a solution, and if so find one.
::: solution
**Idea:** compute $5^9 \bmod 19$.

$5^2 = 25 \equiv 6$, $5^4 \equiv 36 \equiv 17 \equiv -2$, $5^8 \equiv 4$, so $5^9 \equiv 20 \equiv 1 \pmod{19}$. By [[#thm-euler-criterion]], $5$ is a residue. Searching the squares of $1, \dots, 9$ modulo $19$: $1, 4, 9, 16, 6, 17, 11, 7, 5$ — so $9^2 = 81 = 4 \cdot 19 + 5$, and $x \equiv \pm 9$, that is, $x \equiv 9$ or $10 \pmod{19}$.
:::
:::

::: exercise Sums of two squares and primes 3 mod 4 {level=3}
Let $p \equiv 3 \pmod 4$ be prime and suppose $p \mid x^2 + y^2$. Prove that $p \mid x$ and $p \mid y$.
::: hint
If $p \nmid y$, multiply by the square of the inverse of $y$.
:::
::: solution
**Idea:** dividing by $y^2$ turns the condition into "$-1$ is a square modulo $p$".

Suppose $p \nmid y$, and let $y'$ be the inverse of $y$ modulo $p$. Multiplying $x^2 + y^2 \equiv 0$ by $y'^2$ gives $(xy')^2 + 1 \equiv 0$, so $(xy')^2 \equiv -1 \pmod p$. Then $-1$ is a quadratic residue, which contradicts [[#thm-minus-one]] for $p \equiv 3 \pmod 4$. Hence $p \mid y$, and then $p \mid x^2$, so $p \mid x$.

Consequence: in $x^2 + y^2 = n$, every prime $\equiv 3 \pmod 4$ dividing $n$ divides $x$ and $y$, so it appears in $n$ to an even power. For example $21 = 3 \cdot 7$ is not a sum of two squares.
:::
:::

::: exercise The product of the residues {level=3}
Let $p$ be an odd prime. Prove that the product of the quadratic residues among $1, \dots, p-1$ is $\equiv 1 \pmod p$ if $p \equiv 3 \pmod 4$, and $\equiv -1 \pmod p$ if $p \equiv 1 \pmod 4$.
::: hint
By [[#thm-half]] the product of the residues is congruent to $\left(\left(\frac{p-1}{2}\right)!\right)^2$. Use the identity in the proof of [[#thm-minus-one]].
:::
::: solution
**Idea:** the product is a square of a half-factorial, which Wilson's theorem evaluates.

By [[#thm-half]] the residues are $1^2, 2^2, \dots, \left(\frac{p-1}{2}\right)^2$ in some order, so their product is $\equiv P^2$ with $P = \left(\frac{p-1}{2}\right)!$. In the proof of [[#thm-minus-one]] we showed $-1 \equiv (-1)^{(p-1)/2} P^2$, so $P^2 \equiv (-1)^{(p+1)/2}$. If $p \equiv 3 \pmod 4$, $\frac{p+1}{2}$ is even and the product is $\equiv 1$; if $p \equiv 1 \pmod 4$, it is odd and the product is $\equiv -1$. Check: modulo $7$, $1 \cdot 2 \cdot 4 = 8 \equiv 1$; modulo $13$, $1 \cdot 3 \cdot 4 \cdot 9 \cdot 10 \cdot 12 = 12960 = 997 \cdot 13 - 1 \equiv -1$.
:::
:::

::: exercise A converse of Wilson {level=3}
Prove that for every composite $n > 4$, $(n - 1)! \equiv 0 \pmod n$. What happens for $n = 4$?
::: hint
Let $q$ be the smallest prime factor of $n$. Treat $n = q^2$ separately.
:::
::: solution
**Idea:** find the factors of $n$ among $1, 2, \dots, n - 1$, as two different numbers.

Let $q$ be the smallest prime factor of $n$.

- If $n \ne q^2$, put $a = q$ and $b = n/q$. Then $b \ge q$ (every prime factor of $b$ is at least $q$) and $b \ne q$, so $1 < a < b < n$. Both $a$ and $b$ are among $1, \dots, n - 1$ and they are different, so $ab = n$ divides $(n-1)!$.
- If $n = q^2$, then $q > 2$ because $n > 4$, so $2q < q^2 = n$. Then $q$ and $2q$ are different numbers among $1, \dots, n - 1$, so $q \cdot 2q = 2n$ divides $(n - 1)!$, and so does $n$.

For $n = 4$: $3! = 6 \equiv 2 \pmod 4$, the only exception. Together with Wilson's theorem: $(n-1)! \bmod n$ is $n - 1$ for primes, $2$ for $n = 4$, and $0$ for every other composite $n$.
:::
:::

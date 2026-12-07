An RSA public key is a number $N = pq$ that anyone may read, and the private key can be computed in a moment by anyone who knows $p$. The security of every RSA key therefore rests on a question that is easy to state: how long does it take to factor $N$? [[cryptography/number-theory#def-factoring]] stated the assumption that it takes too long. This chapter looks at what is actually known: the algorithms that factor integers, from trial division to the number field sieve, and how the running time of the last one decides that RSA moduli must have thousands of bits where elliptic-curve keys have hundreds.

The second half of the chapter is about a more common kind of failure. Most RSA keys broken in deployed systems were not broken by a general factoring algorithm, but because the primes were badly chosen, because two keys shared a prime, because the private exponent was too small, or because the padding around the message let an attacker use the decrypting server as an oracle. Each explains a rule that implementations and standards now follow. All the numbers in the chapter are toys of a few digits, small enough to check by hand or with a few lines of Python, and real code should use a vetted library.

## Factoring by search

The simplest method, **trial division**, divides $N$ by $2, 3, 5, \dots$ until a divisor is found. If $N = pq$ with $p \le q$ then $p \le \sqrt N$, so at most $\sqrt N$ divisions are needed. For a $2048$-bit modulus that is roughly $2^{1024}$ steps. Its cost depends on the size of the smallest prime factor. The next method depends on something else: how close together the two factors are.

### Fermat's method and close primes

Every odd $N = pq$ is a difference of two squares:
$$
N = \left(\frac{p + q}{2}\right)^2 - \left(\frac{q - p}{2}\right)^2 .
$$
Pierre de Fermat proposed searching for this representation directly.

::: algorithm Fermat's factoring method {#alg-fermat}
Input: an odd composite $N$ that is not a perfect square.

1. Set $a \gets \lceil \sqrt N\, \rceil$.
2. Compute $t \gets a^2 - N$. If $t$ is a perfect square $b^2$, output the factors $a - b$ and $a + b$ and stop.
3. Otherwise set $a \gets a + 1$ and go to step 2.
:::

::: proposition Cost of Fermat's method {#prop-fermat}
For $N = pq$ with $p < q$ odd primes, [[#alg-fermat]] tests at most
$$
\frac{(q - p)^2}{8\sqrt N} + 1
$$
values of $a$.
:::

::: proof
The loop runs from $\lceil\sqrt N\,\rceil$ and stops at the latest at $a = (p+q)/2$, so the number of values tested is at most $(p+q)/2 - \sqrt N + 1$. Now
$$
\frac{p + q}{2} - \sqrt{pq} = \frac{(\sqrt q - \sqrt p)^2}{2} = \frac{(q - p)^2}{2(\sqrt q + \sqrt p)^2} .
$$
By the inequality between the arithmetic and geometric means, $(\sqrt q + \sqrt p)^2 \ge 4\sqrt{pq} = 4\sqrt N$, which gives the bound.
:::

For two independent random primes of equal length $q - p$ is of the order of $\sqrt N$, and the method is no better than trial division. But if $q - p < 2N^{1/4}$ the bound is below $2$: the very first value of $a$ succeeds.

::: example Fermat's method on a toy modulus {#ex-fermat}
Factor $N = 10541$ by [[#alg-fermat]].
::: solution
$\sqrt{10541} \approx 102.7$, so we start at $a = 103$.

| $a$ | $a^2 - N$ | perfect square? |
|---|---|---|
| $103$ | $68$ | no |
| $104$ | $275$ | no |
| $105$ | $484 = 22^2$ | yes |

So $N = (105 - 22)(105 + 22) = 83 \cdot 127$. The bound of [[#prop-fermat]] is $44^2 / (8 \cdot 102.7) + 1 \approx 3.4$; three values were tested.
:::
:::

For random primes of $1024$ bits the gap $q - p$ is almost always close to $2^{1023}$ and Fermat's method is hopeless. It becomes dangerous when a key generator takes a shortcut, such as taking $q$ to be the next prime after $p$; in 2022 Hanno Böck reported keys from a library used in some printers that could be factored in this way. The defence is a rule in the key-generation standard: FIPS 186 requires $\lvert p - q\rvert > 2^{n/2 - 100}$ for an $n$-bit modulus, which a correct generator violates with probability about $2^{-100}$.

## Methods that exploit a special prime

Two algorithms published by John Pollard in the 1970s build numbers that are congruent modulo the unknown prime $p$ and then extract $p$ with a greatest common divisor ([[cryptography/number-theory#alg-egcd]]).

### Pollard's p − 1 method

By Fermat's little theorem ([[cryptography/number-theory#cor-euler-fermat]]), $a^{p-1} \equiv 1 \pmod p$ whenever $p \nmid a$, and hence $a^{M} \equiv 1 \pmod p$ for every multiple $M$ of $p - 1$. If we can guess a multiple of $p - 1$ without knowing $p$, then $p$ divides $a^M - 1$ and $\gcd(a^M - 1, N)$ is a multiple of $p$. A multiple can be guessed when $p - 1$ is **smooth**.

::: definition Smooth number {#def-smooth}
A positive integer is **$B$-smooth** if all its prime factors are at most $B$, and **$B$-powersmooth** if all the prime powers dividing it are at most $B$.
:::

::: algorithm Pollard's p − 1 method {#alg-pm1}
Input: a composite $N$ and a bound $B$.

1. Set $a \gets 2$.
2. For $j = 2, 3, \dots, B$: set $a \gets a^{j} \bmod N$. (After this step, $a = 2^{j!} \bmod N$.)
3. Compute $g \gets \gcd(a - 1, N)$. If $1 < g < N$, output $g$. Otherwise report failure (and try a larger $B$ if $g = 1$, or a smaller one if $g = N$).
:::

If $p - 1$ is $B$-powersmooth then $p - 1$ divides $B!$, so $2^{B!} \equiv 1 \pmod p$ and $p \mid g$. The method succeeds when this happens for one prime factor of $N$ and not for the other, at a cost of about $B \log B$ modular multiplications whatever the size of $p$.

::: example The p − 1 method {#ex-pm1}
Apply [[#alg-pm1]] with $B = 7$ to $N = 196607$.
::: solution
Raising $a = 2$ to the powers $2, 3, \dots, 7$ in turn modulo $N$ gives $4$, $64$, $65621$, $55647$, $163595$ and finally $2^{7!} \bmod N = 53468$, and $\gcd(53467, N) = 421$. So $N = 421 \cdot 467$. The reason is that $421 - 1 = 420 = 2^2\cdot 3\cdot 5\cdot 7$ divides $7! = 5040$, while $467 - 1 = 2 \cdot 233$ would need $B \ge 233$.
:::
:::

This method once led standards to require **strong primes**, for which $p - 1$ has a large prime factor. The requirement has lost most of its force, because Hendrik Lenstra's **elliptic-curve method** (ECM, 1987) replaces $\Z_p^*$ by the group of points of a random elliptic curve modulo $p$, whose order is a different number near $p$ for each curve: if one order is not smooth, the next may be. No special form of $p$ protects against ECM. What protects is size: the largest factors found by ECM have about $80$ decimal digits, far below the $1024$-bit primes of an RSA key.

### Pollard's rho method

The second idea needs no special property of $p$. Iterate a function that behaves like a random map, such as $f(x) = x^2 + 1 \bmod N$. Modulo the unknown prime $p$ the sequence takes only $p$ values, so by the birthday bound ([[cryptography/hash-mac#thm-birthday]]) two of its terms agree modulo $p$ after about $\sqrt{\pi p/2}$ steps. If $x_i \equiv x_j \pmod p$ but $x_i \ne x_j$ modulo $N$, then $\gcd(x_i - x_j, N)$ is a proper factor.

Storing all the terms would cost too much memory. Because $f$ is a polynomial, once the sequence modulo $p$ repeats it cycles for ever; its shape, a tail leading into a loop, is the letter $\rho$ of the name. Floyd's cycle-finding trick detects the loop with two values, a "tortoise" $x_i$ and a "hare" $x_{2i}$, compared at every step. The expected running time is $O(\sqrt p) = O(N^{1/4})$ modular multiplications with constant memory (a heuristic estimate, since $x^2 + 1$ is not a random function, but one that matches experiments).

For example, on $N = 10541$ with $x_0 = 2$ the tortoise and hare are $7155$ and $2009$ at the fifth step, and $\gcd(7155 - 2009, N) = \gcd(5146, 10541) = 83$, in line with $\sqrt{83} \approx 9$.

The same collision idea, applied to discrete logarithms, is the best known attack on well-chosen elliptic curves ([[applied-cryptography/generic-discrete-log]]).

## Congruent squares

Every modern general-purpose factoring algorithm generalises Fermat's idea: it is enough to find squares that are *congruent* modulo $N$.

::: lemma Congruent squares give a factor {#lem-squares}
Let $N$ be an odd composite. If $x^2 \equiv y^2 \pmod N$ and $x \not\equiv \pm y \pmod N$, then $\gcd(x - y, N)$ is a proper factor of $N$.
:::

::: proof
$N$ divides $x^2 - y^2 = (x - y)(x + y)$. If $\gcd(x - y, N) = N$ then $x \equiv y$, which is excluded. If $\gcd(x - y, N) = 1$ then $N$ divides $x + y$, so $x \equiv -y$, also excluded. Hence the gcd lies strictly between $1$ and $N$.
:::

For $N = pq$, each square coprime to $N$ has four square roots modulo $N$ (two modulo $p$ combined with two modulo $q$ by [[cryptography/number-theory#thm-crt]]). If $x$ and $y$ come from a process that does not "know" which root it has, the lemma applies with probability $1/2$.

The method for finding congruent squares, which goes back to Maurice Kraitchik in the 1920s, has two stages.

1. **Collect relations.** Choose a **factor base** of small primes, and look for values $x$ for which $x^2 \bmod N$ (or a small representative such as $x^2 - N$ for $x$ near $\sqrt N$) is smooth over the factor base. Record the exponent vector of each.
2. **Linear algebra.** Find a set of relations whose exponent vectors add up to a vector with all entries even. The product of the right-hand sides is then a square $y^2$, the product of the left-hand sides is a square $x^2$, and $x^2 \equiv y^2 \pmod N$.

With $k$ primes in the factor base, any $k + 1$ relations contain such a dependency, and Gaussian elimination modulo $2$ finds it.

::: example Combining relations {#ex-dixon}
Factor $N = 13081$ using the factor base $\{2, 3, 5\}$ and values $x^2 - N$ for $x$ a little above $\sqrt N \approx 114.4$.
::: solution
Keeping the values of $x^2 - N$ for $x \le 151$ that factor over $\{2, 3, 5\}$ gives, among others:

| $x$ | $x^2 - N$ | factorisation | exponents mod 2 |
|---|---|---|---|
| $116$ | $375$ | $3 \cdot 5^3$ | $(0, 1, 1)$ |
| $119$ | $1080$ | $2^3\cdot 3^3 \cdot 5$ | $(1, 1, 1)$ |
| $123$ | $2048$ | $2^{11}$ | $(1, 0, 0)$ |
| $133$ | $4608$ | $2^9 \cdot 3^2$ | $(1, 0, 0)$ |
| $151$ | $9720$ | $2^3 \cdot 3^5 \cdot 5$ | $(1, 1, 1)$ |

(We leave out $x = 115$, where $x^2 - N = 144$ is already a square: Fermat's method, which works only because the toy primes are close.) None of the five values is a square, but the rows for $119$ and $151$ have the same vector:
$$
(119 \cdot 151)^2 \equiv 1080 \cdot 9720 = 2^6\cdot 3^8 \cdot 5^2 = (2^3 \cdot 3^4 \cdot 5)^2 = 3240^2 \pmod N .
$$
With $x = 119 \cdot 151 \bmod N = 4888$ and $y = 3240$ we get $\gcd(4888 - 3240, 13081) = \gcd(1648, 13081) = 103$, and $N = 103 \cdot 127$.

Not every dependency works: the rows for $116$, $119$ and $123$ give $x = 10443$ and $y = 2638$ with $x + y = N$, so the gcd is $1$ and one tries another.
:::
:::

### The quadratic sieve and L-notation

Carl Pomerance's **quadratic sieve** (1981) makes relations cheap to find. It uses $Q(x) = x^2 - N$ for $x$ near $\sqrt N$, whose values are only about $\sqrt N$ in size and so much more likely to be smooth than random residues, and it finds the smooth ones without trial division: a prime $p$ dividing $Q(x)$ divides $Q(x + p), Q(x + 2p), \dots$, so one walks through an array in steps of $p$, as in the sieve of Eratosthenes, adding $\log p$ at each position, and inspects the positions with large totals.

The smoothness bound $B$ is a trade-off between the frequency of smooth values and the number of relations needed. The probability that a number of size $X$ is $B$-smooth is roughly $u^{-u}$ with $u = \ln X / \ln B$, and optimising $B$ leads to running times of a particular shape.

::: definition L-notation {#def-L}
For $0 \le \alpha \le 1$ and $c > 0$,
$$
L_N[\alpha, c] = \exp\!\big((c + o(1))\,(\ln N)^{\alpha}(\ln\ln N)^{1 - \alpha}\big) .
$$
:::

$L_N[1, c] = N^{c + o(1)}$ is exponential in the input length $\ln N$, and $L_N[0, c] = (\ln N)^{c + o(1)}$ is polynomial; values of $\alpha$ in between are **subexponential**. Trial division and rho are $L_N[1, 1/2]$ and $L_N[1, 1/4]$. The quadratic sieve runs, heuristically, in time $L_N[1/2, 1]$; a version of it factored the $129$-digit challenge RSA-129 in 1994.

### The number field sieve

The **number field sieve** (NFS), developed around 1990 from an idea of Pollard, reduces $\alpha$ from $1/2$ to $1/3$. We describe only its shape. One chooses a polynomial $f$ of small degree $d$ (five or six for numbers of current interest) and an integer $m$ with $f(m) \equiv 0 \pmod N$. Let $\theta$ be a complex root of $f$; sending $\theta \mapsto m$ defines a ring homomorphism from $\Z[\theta]$ to $\Z_N$. The algorithm sieves for pairs of small integers $(a, b)$ such that two numbers are smooth at once: the integer $a - bm$, and the norm $b^d f(a/b)$ of the algebraic number $a - b\theta$. Linear algebra modulo $2$ selects pairs for which the product of the $a - bm$ is a square in $\Z$ and the product of the $a - b\theta$ is a square in the number field; the homomorphism turns the two squares into a congruence $x^2 \equiv y^2 \pmod N$.

The gain comes from the size of the numbers that must be smooth. In the quadratic sieve they are about $N^{1/2}$; in the NFS, with the degree chosen well, they are about $\exp\!\big((\ln N)^{2/3}(\ln\ln N)^{1/3}\big)$, which is smaller than any fixed power of $N$. The heuristic running time for a general integer is
$$
L_N\!\left[\tfrac13, \sqrt[3]{64/9}\,\right], \qquad \sqrt[3]{64/9} \approx 1.923 .
$$
In a real factorisation most of the processor time goes into sieving, which is easily distributed over many machines; the linear algebra, on a sparse matrix with hundreds of millions of rows, is the stage that is hardest to distribute.

::: widget plot
f: 1.923*(x*ln(2))^(1/3)*ln(x*ln(2))^(2/3)/ln(2); (x*ln(2))^(1/2)*ln(x*ln(2))^(1/2)/ln(2); x/4
x: 128, 4096
y: 0, 220
labels: \text{NFS } L[1/3, 1.923]; \text{QS } L[1/2, 1]; \text{rho } N^{1/4}
points: 1024,86.8; 2048,116.9; 3072,138.7
caption: The base-2 logarithm of the cost of factoring an $x$-bit modulus by the number field sieve, the quadratic sieve and Pollard's rho, with the $o(1)$ terms set to zero. The line for rho leaves the plot almost at once. Notice how flat the NFS curve becomes: the dots mark $1024$, $2048$ and $3072$ bits, and doubling the modulus from $1024$ to $2048$ bits adds only about $30$ bits to the exponent.
:::

Setting $o(1) = 0$ in the formula gives $2^{86.8}$ for a $1024$-bit modulus, $2^{116.9}$ for $2048$ bits and $2^{138.7}$ for $3072$ bits. These are not operation counts, because the $o(1)$ term is not zero at these sizes; they serve to extrapolate from factorisations that have been carried out. [[applied-cryptography/security-levels]] shows how they become key-size tables.

### Factoring records

The public record of what has been factored is the firmest evidence we have. RSA-768 ($768$ bits) was factored in December 2009 by a team led by Thorsten Kleinjung. RSA-240 ($795$ bits) was announced as factored in December 2019 and RSA-250 ($829$ bits) in February 2020, both by Fabrice Boudot, Pierrick Gaudry, Aurore Guillevic, Nadia Heninger, Emmanuel Thomé and Paul Zimmermann, who described the computations in a 2020 paper; RSA-250 took roughly 2,700 core-years. As far as the public record shows, RSA-250 is still the largest RSA challenge factored as of 2026. The formula puts a $1024$-bit modulus at about $2^{7.6} \approx 200$ times the cost of RSA-250, a large but not absurd amount of computing, which is why standards have disallowed $1024$-bit RSA since the early 2010s although no such factorisation is public.


## RSA in use

An RSA deployment exposes more than a modulus: exponents, ciphertexts, many keys made by the same generator, and servers that react to what they decrypt. We use the notation of [[cryptography/public-key#def-rsa]]: $N = pq$, $ed \equiv 1 \pmod{\phi(N)}$, and textbook encryption $c = m^e \bmod N$.

### One modulus, several exponents

Suppose an organisation gives all its users the same modulus $N$ with different exponent pairs $(e_i, d_i)$. Two things go wrong. First, any user can factor $N$ from their own pair, since $e_id_i - 1$ is a multiple of $\phi(N)$, which suffices to find a non-trivial square root of $1$ by the argument behind Miller–Rabin ([[cryptography/number-theory#lem-sqrt-one]]). Second, even an outsider can read a message sent to two users.

If $m$ is encrypted with textbook RSA under coprime exponents $e_1$ and $e_2$ and the same $N$, the extended Euclidean algorithm gives integers with $e_1u + e_2v = 1$, and then
$$
c_1^{u} c_2^{v} = m^{e_1u + e_2v} = m \pmod N ,
$$
with no private key and no factoring (a negative power is a power of the inverse). For $N = 3233$, $e_1 = 17$, $e_2 = 7$ and ciphertexts $c_1 = 2183$, $c_2 = 1844$: $u = -2$, $v = 5$, $c_1^{-1} = 2454$, and $m = 2454^2 \cdot 1844^5 \bmod N = 2270 \cdot 3037 \bmod N = 1234$. This is the **common-modulus attack**.

The defence is that a modulus belongs to exactly one key pair, and that messages are padded with fresh randomness.

### Small public exponents and Håstad's broadcast attack

Small public exponents make encryption and verification fast. [[cryptography/public-key]] showed that with $e = 3$ a message $m < N^{1/3}$ is recovered by an integer cube root. Johan Håstad observed in 1985 that the same thing happens to a full-size message sent to several recipients.

::: proposition Håstad's broadcast attack {#prop-hastad}
Let $N_1, \dots, N_e$ be pairwise coprime moduli and $0 \le m < \min_i N_i$. From the $e$ textbook ciphertexts $c_i = m^e \bmod N_i$, the message $m$ can be computed in polynomial time.
:::

::: proof
By the Chinese remainder theorem there is a unique $C$ with $0 \le C < N_1\cdots N_e$ and $C \equiv c_i \pmod{N_i}$ for all $i$, and it is computed efficiently. The integer $m^e$ satisfies the same congruences and $m^e < N_1 \cdots N_e$ because $m < N_i$ for each $i$. By uniqueness $C = m^e$ as integers, and $m$ is the integer $e$-th root of $C$.
:::

::: example Broadcasting with e = 3 {#ex-hastad}
The same $m$ is sent with $e = 3$ to three recipients with moduli $2491$, $4189$ and $7387$; the ciphertexts are $1713$, $1899$ and $7066$. Find $m$.
::: solution
The product of the moduli is $M = 77{,}081{,}860{,}213$. With $M_i = M/N_i$, the cofactors are $30{,}944{,}143$, $18{,}401{,}017$ and $10{,}434{,}799$, and their inverses modulo $2491$, $4189$ and $7387$ are $1223$, $3554$ and $4880$. Then
$$
C = \sum_i c_i M_i (M_i^{-1} \bmod N_i) \bmod M = 7{,}988{,}005{,}999 = 1999^3 ,
$$
so $m = 1999$: an integer cube root, with no modular arithmetic left.
:::
:::

Håstad showed more: the attack still works if each recipient's message is a different *known* polynomial of $m$, such as $m$ with the recipient's name attached, given enough recipients. Deterministic padding does not help; randomised padding does. With proper padding $e = 3$ is not known to be insecure, but the margin for error is thin, and the usual choice is $e = 65537 = 2^{16} + 1$.

### Coppersmith's theorem

Small-exponent attacks have a common core, found by Don Coppersmith in 1996. Solving polynomial equations modulo a number of unknown factorisation is hard in general (extracting an $e$-th root is the RSA problem itself), but *small* solutions can be found.

::: theorem Coppersmith {#thm-coppersmith}
Let $N$ be an integer of unknown factorisation and $f \in \Z[x]$ a monic polynomial of degree $d$. All integers $x_0$ with
$$
f(x_0) \equiv 0 \pmod N \quad\text{and}\quad \lvert x_0\rvert < N^{1/d}
$$
can be found in time polynomial in $\log N$ and $d$.
:::

We do not prove it, but the idea is short. If a polynomial $h$ with *small* integer coefficients has $h(x_0) \equiv 0 \pmod{N^k}$ and $x_0$ is small, then $\lvert h(x_0)\rvert < N^k$, so $h(x_0) = 0$ over the integers, where roots are easy to find. Polynomials with the root $x_0$ modulo $N^k$ are plentiful (all integer combinations of $N^{k - j} x^i f(x)^j$); their coefficient vectors form a **lattice**, and the LLL algorithm finds a short vector in it. [[applied-cryptography/signature-failures]] introduces lattices and LLL with a worked example. The theorem and its relatives explain several attacks at once.

- **Stereotyped messages.** Suppose $e = 3$ and $m = B + x_0$, where $B$ is a known template ("Your password for today is …") and the unknown part $x_0$ is shorter than a third of the modulus. Then $f(x) = (B + x)^3 - c$ is monic of degree $3$ with the small root $x_0$ modulo $N$. Padding with too few random bits fails in the same way.
- **Partial key exposure.** A variant finds small roots modulo an unknown *factor* of $N$. Coppersmith used it to factor $N = pq$ in polynomial time given the most significant half of the bits of $p$, and Dan Boneh, Glenn Durfee and Yair Frankel showed in 1998 that for small $e$ a quarter of the least significant bits of $d$ suffice to reconstruct $d$. A side channel that leaks a fraction of an RSA key leaks the key.

The defence is randomised padding whose output is unpredictable across the whole block ([[cryptography/public-key#def-oaep]]), so that the attacker never has a polynomial with a small unknown.

### Small private exponents: Wiener's attack

Signing costs an exponentiation by $d$, which is as long as $N$. It is tempting to speed up a slow device by choosing a small $d$ first and computing $e$ from it. Michael Wiener showed in 1990 that this reveals the key.

::: theorem Wiener {#thm-wiener}
Let $N = pq$ with $q < p < 2q$, and let $ed \equiv 1 \pmod{\phi(N)}$ with $e < \phi(N)$ and $d < \tfrac13 N^{1/4}$. Then $d$ is the denominator of one of the convergents of the continued fraction of $e/N$, and so $d$ and the factorisation of $N$ can be computed from $(N, e)$ in polynomial time.
:::

::: proof
Write $ed = 1 + k\phi(N)$ with $k$ a positive integer. Since $e < \phi(N)$ we have $k\phi(N) < ed < d\phi(N)$, so $k < d$; and $\gcd(k, d) = 1$ because $ed - k\phi(N) = 1$. Next, $N - \phi(N) = p + q - 1$, and from $q < p < 2q$ we get $(p + q)^2 = N(p/q + q/p + 2) < 4.5N$, so $0 < N - \phi(N) < 3\sqrt N$. Now
$$
\left\lvert \frac{e}{N} - \frac{k}{d} \right\rvert = \frac{\lvert ed - kN\rvert}{Nd} = \frac{\lvert 1 - k(N - \phi(N))\rvert}{Nd} < \frac{3k\sqrt N}{Nd} = \frac{3k}{d\sqrt N} < \frac{3}{\sqrt N} .
$$
The hypothesis $d < \tfrac13N^{1/4}$ gives $2d^2 < \tfrac29\sqrt N$, so $\frac{1}{2d^2} > \frac{9}{2\sqrt N} > \frac{3}{\sqrt N}$. Therefore $\lvert e/N - k/d\rvert < 1/(2d^2)$. A classical theorem of Legendre states that a fraction $k/d$ in lowest terms satisfying this inequality is a convergent of the continued fraction of $e/N$. There are $O(\log N)$ convergents, computed by the Euclidean algorithm. For each candidate $k/d$, the value $\phi' = (ed - 1)/k$ is tested: if it is an integer and $x^2 - (N - \phi' + 1)x + N$ has integer roots, those roots are $p$ and $q$.
:::

::: example Wiener's attack on a toy key {#ex-wiener}
A public key is $N = 99{,}799{,}811$, $e = 75{,}695{,}045$. Find $d$ and the factors of $N$.
::: solution
The Euclidean algorithm on $e$ and $N$ gives the quotients $0, 1, 3, 7, \dots$ and hence the convergents $0/1$, $1/1$, $3/4$, $22/29$. We test each as $k/d$. For $1/1$, $\phi' = e - 1$ gives $s = N - \phi' + 1 = 24{,}104{,}768$, and $s^2 - 4N$ is not a square. For $3/4$, $(4e - 1)/3$ is not an integer. For $22/29$, $\phi' = (29e - 1)/22 = 99{,}779{,}832$ and $s = 19{,}980$, with $s^2 - 4N = 1156 = 34^2$. So $p$ and $q$ are $(19980 \pm 34)/2 = 10007$ and $9973$, and $d = 29$, found with four divisions. Here $\tfrac13N^{1/4} \approx 33.3$, so $d$ is within the range of the theorem.
:::
:::

::: widget euclid
a: 99799811
b: 75695045
mode: extended
caption: The Euclidean algorithm on $N$ and $e$ from [[#ex-wiener]]. The first quotients are $1, 3, 7$, and the coefficients in the table are, up to sign, the numerators and denominators of the convergents of $e/N$: look for the row containing $22$ and $29$. Try $63423271$ and $60650503$ from the exercises, and find the denominator $23$.
:::

Boneh and Durfee extended the range in 1999, using Coppersmith's method, to $d < N^{0.292}$. The defence is to generate keys the normal way round: fix $e = 65537$, choose the primes, and compute $d$, which is then as long as $\phi(N)$ with overwhelming probability. The legitimate way to speed up private-key operations is the Chinese remainder theorem; its own pitfall is in [[applied-cryptography/signature-failures]].

### Shared primes and batch GCD

Factoring one modulus is hard, but finding a common factor of two moduli is easy: it is their gcd. If two RSA keys anywhere share one prime, both are broken by anyone who notices. With good randomness this never happens, since there are about $2^{1014}$ primes of $1024$ bits. In 2012 two research groups examined the RSA public keys visible on the internet and found that it happens regularly. Nadia Heninger, Zakir Durumeric, Eric Wustrow and Alex Halderman, in "Mining your Ps and Qs", collected the keys of millions of TLS and SSH hosts and were able to compute the private keys of about half a percent of the TLS hosts, because their moduli shared a prime with another host's. Almost all the affected keys came from embedded devices that generated them on first boot, before the operating system had collected enough entropy ([[applied-cryptography/randomness]]): two devices produced the same first prime and diverged only afterwards.

A gcd for every pair among $n$ moduli is far too many for $n$ in the millions. The **batch GCD** algorithm, due to Daniel Bernstein, runs in time close to linear in the total size of the input. It multiplies all the moduli together in a **product tree** to get $P = \prod_i N_i$, then pushes $P$ back down a **remainder tree** to obtain $P \bmod N_i^2$ for every $i$. Finally
$$
g_i = \gcd\!\left(N_i,\ \frac{P \bmod N_i^2}{N_i}\right) = \gcd\!\Big(N_i,\ \prod_{j \ne i} N_j\Big),
$$
which is greater than $1$ exactly when $N_i$ shares a prime with some other modulus.

::: example Batch GCD on eight toy moduli {#ex-batch-gcd}
Eight toy "keys" are collected: $2491, 4189, 7387, 3233, 13081, 11021, 5767, 9797$. Find those that share a prime.
::: solution
```python
from math import gcd, prod

def batch_gcd(moduli):
    tree = [moduli]                          # product tree, leaves first
    while len(tree[-1]) > 1:
        row = tree[-1]
        tree.append([prod(row[i:i + 2]) for i in range(0, len(row), 2)])
    rems = tree.pop()                        # [P], the product of all moduli
    for row in reversed(tree):               # remainder tree, root to leaves
        rems = [rems[i // 2] % (n * n) for i, n in enumerate(row)]
    return [gcd(r // n, n) for r, n in zip(rems, moduli)]

moduli = [2491, 4189, 7387, 3233, 13081, 11021, 5767, 9797]   # toy keys
print(prod(moduli))
for n, g in zip(moduli, batch_gcd(moduli)):
    print(n, g, n // g if 1 < g < n else "")
```

```console
$ python3 batch_gcd.py
2029845106613782017858260855771
2491 53 47
4189 1 
7387 1 
3233 53 61
13081 103 127
11021 103 107
5767 1 
9797 1 
```

Four of the eight keys fall: $2491 = 47 \cdot 53$ and $3233 = 53 \cdot 61$ share $53$, and $13081 = 103 \cdot 127$ and $11021 = 103 \cdot 107$ share $103$. The other four are untouched. If a modulus shared *both* its primes with others, $g_i$ would equal $N_i$, and pairwise gcds among the few suspect keys would separate the factors.
:::
:::

The defence is in key generation, not key size: seed the generator from the operating system's entropy source, and do not generate long-term keys at first boot of a device with no entropy.

### Structured primes: ROCA

A related failure became public in 2017. Matúš Nemec, Marek Sýs, Petr Švenda, Dušan Klinec and Vashek Matyáš found that a widely used smartcard and trusted-platform-module library generated primes of the special form
$$
p = k \cdot M + (65537^{a} \bmod M),
$$
where $M$ is the product of the first several dozen primes and only $k$ and $a$ are secret. This left each prime with far less entropy than its length suggests, and it made $N \bmod M$ a power of $65537$, which anyone can test from the public key. Given that structure, a variant of Coppersmith's method factors the modulus. The authors called it "the return of Coppersmith's attack" (ROCA) and estimated the cost for an affected $2048$-bit key at around a hundred processor-years. Many identity cards and hardware tokens had to be rekeyed: a certified hardware module can still contain a flawed generator.

### Padding oracles: Bleichenbacher's attack

The last attack uses the behaviour of a server. The encryption padding of PKCS #1 v1.5 formats a message $M$ for a modulus of $k$ bytes as
$$
\texttt{00}\ \|\ \texttt{02}\ \|\ \text{at least eight random non-zero bytes}\ \|\ \texttt{00}\ \|\ M ,
$$
and encrypts the resulting integer $m$ with textbook RSA. A receiver decrypts and checks the format. Let $B = 2^{8(k - 2)}$; a plaintext that begins with the bytes $\texttt{00 02}$ lies in the interval $2B \le m < 3B$.

In 1998 Daniel Bleichenbacher considered a server that reveals, by an error message or otherwise, whether a submitted ciphertext decrypts to something starting with $\texttt{00 02}$. Textbook RSA is multiplicative: for any $s$ the attacker chooses, $c' = c \cdot s^e \bmod N$ is the encryption of $m s \bmod N$. If the oracle accepts $c'$, the attacker learns that
$$
2B \le ms - rN < 3B \quad\text{for some integer } r ,
$$
which confines $m$ to a union of short intervals. Choosing further multipliers adaptively, the set of possible $m$ shrinks to a single value. Bleichenbacher estimated about a million queries for a $1024$-bit key, hence the nickname "million-message attack". The result is the decryption of one chosen ciphertext (or one signature with the server's key) without the private key leaving the server. The decryption oracle of the CCA definition ([[cryptography/public-key#def-pke]]) turns out to be a realistic model of a network server.

TLS used this padding for its RSA key exchange. The countermeasure adopted was to make the oracle silent: on a padding failure the server substitutes a random secret and carries on. This is hard to get right, and differences in error codes or timing re-opened the oracle repeatedly, as late as the ROBOT study of 2017.

Three design changes remove the problem instead of hiding it.

- **RSA-OAEP** ([[cryptography/public-key#def-oaep]]) is proved secure against chosen-ciphertext attacks in the random-oracle model: a ciphertext not produced by honest encryption is rejected without revealing anything, provided the implementation makes all failures indistinguishable.
- **RSA-KEM** avoids padding altogether. The sender chooses a uniformly random integer $r$ in $\{0, \dots, N - 1\}$, sends $c = r^e \bmod N$, and derives the symmetric key as a hash of $r$. Every ciphertext is valid, so there is nothing for an oracle to report, and $r$ has no small unknown part.
- **TLS 1.3** (2018) removed RSA key transport from the protocol. Key agreement is always ephemeral Diffie–Hellman, and an RSA key is used only to sign ([[cryptography/protocols#ex-tls]]). A server that never decrypts with its long-term key cannot be a decryption oracle.

::: warning A large modulus does not make an RSA deployment secure
The common-modulus and broadcast attacks, Wiener's attack, shared primes and padding oracles work as well against $4096$-bit keys as against $2048$-bit ones. Key length protects against the number field sieve and nothing else; the rest depends on how primes are generated, how messages are padded and what the decrypting party reveals.
:::

::: quiz
A server decrypts RSA PKCS #1 v1.5 ciphertexts and returns "bad padding" or "bad message" depending on which check fails. The operators plan to switch from a $2048$-bit to a $4096$-bit key to fix the problem. What will this achieve?

- [ ] It defeats the attack, because the interval $[2B, 3B)$ becomes too large to search.
- [ ] It makes the attack impossible, because $4096$-bit moduli cannot be factored.
- [x] Almost nothing: the attack uses the oracle, not the factorisation, and needs only moderately more queries for a larger modulus.
- [ ] It converts the scheme into RSA-OAEP.
::: solution
The attack narrows the plaintext interval using the server's answers and never attempts to factor $N$. The fix is to remove the oracle: OAEP or a KEM with indistinguishable failures, or no RSA decryption at all, as in TLS 1.3.
:::
:::

::: history
Fermat described his difference-of-squares method in a letter of 1643. John Pollard published the $p - 1$ method in 1974 and the rho method in 1975; John Dixon analysed a random-squares algorithm in 1981, the year Carl Pomerance invented the quadratic sieve, and Hendrik Lenstra's elliptic-curve method appeared in 1987. Pollard circulated the idea of the number field sieve in 1988; the 1993 volume *The Development of the Number Field Sieve* collected the algorithm. Gustavus Simmons described the common-modulus problem in 1983, Johan Håstad the broadcast attack in 1985, Michael Wiener the small-exponent attack in 1990 and Don Coppersmith his theorem in 1996. Daniel Bleichenbacher's padding-oracle attack was presented at CRYPTO 1998; Dan Boneh's 1999 survey "Twenty years of attacks on the RSA cryptosystem" is the standard short account.
:::

## Where this leads

[[applied-cryptography/security-levels]] turns the running time $L_N[1/3, 1.923]$ and the generic $\sqrt q$ cost for elliptic curves ([[applied-cryptography/generic-discrete-log]]) into comparable security levels and key sizes. [[applied-cryptography/signature-failures]] uses lattices and LLL to recover ECDSA keys from biased nonces and shows how one faulty RSA-CRT signature factors a modulus; [[applied-cryptography/randomness]] and [[applied-cryptography/side-channels]] take up weak key generation and timing oracles. On a quantum computer Shor's algorithm factors in polynomial time: see [[cryptography/post-quantum]].

::: summary
- **Special-purpose methods** find a factor when the primes are badly chosen: **Fermat's method** when $p$ and $q$ are close ([[#prop-fermat]]), **Pollard's $p - 1$** when $p - 1$ is smooth ([[#alg-pm1]]), and **rho** in about $\sqrt p$ steps for any $p$.
- **General-purpose methods** find **congruent squares** ([[#lem-squares]]) from smooth relations and linear algebra modulo $2$: the quadratic sieve in $L_N[1/2, 1]$ and the **number field sieve** in $L_N[1/3, 1.923]$ ([[#def-L]]). The largest RSA challenge factored publicly, as of 2026, is **RSA-250** ($829$ bits, 2020).
- **Misuse breaks RSA without factoring**: a shared modulus, small $e$ with the same or related messages ([[#prop-hastad]]), small unknowns in a polynomial ([[#thm-coppersmith]]), a small private exponent ([[#thm-wiener]]).
- **Bad key generation** gives shared primes, found by **batch GCD** ([[#ex-batch-gcd]]), or structured primes (ROCA). Leaking part of a private key leaks all of it.
- **Padding oracles** (Bleichenbacher, 1998) decrypt through a server's error behaviour. OAEP, RSA-KEM and removing RSA key transport (TLS 1.3) eliminate the oracle.
- Use $e = 65537$, well-seeded standard prime generation, one modulus per key, vetted randomised padding, and at least $2048$ bits.
:::

## Exercises

::: exercise Fermat's method {level=1 check="181"}
Factor $N = 35657$ by [[#alg-fermat]]. (Enter the smaller prime factor.)
::: solution
$\sqrt{35657} \approx 188.8$, so $a = 189$ and $a^2 - N = 35721 - 35657 = 64 = 8^2$. Hence $N = (189 - 8)(189 + 8) = 181 \cdot 197$, at the first step.
:::
:::

::: exercise The p − 1 method {level=1 check="61"}
Apply [[#alg-pm1]] with $B = 5$ to $N = 1403$. (Enter the factor found.)
::: solution
$a$ takes the values $2^2 = 4$, $4^3 = 64$, $64^4 \bmod 1403 = 142$ and $142^5 \bmod 1403 = 794$, and $\gcd(793, 1403) = 61$. So $1403 = 23 \cdot 61$. Here $60 = 2^2 \cdot 3 \cdot 5$ divides $5!$, while $23 - 1 = 2 \cdot 11$ would need $B \ge 11$.
:::
:::

::: exercise A common modulus {level=1 check="2024"}
A message is sent with textbook RSA to two users with $N = 3233$ and exponents $e_1 = 7$, $e_2 = 11$; the ciphertexts are $c_1 = 172$ and $c_2 = 2429$. Recover $m$, using $7\cdot(-3) + 11 \cdot 2 = 1$ and $172^{-1} \equiv 1109 \pmod{3233}$. (Enter $m$.)
::: solution
$m = c_1^{-3} c_2^{2} \bmod N$. $1109^3 \bmod 3233 = 3222$ and $2429^2 \bmod 3233 = 3049$, so $m = 3222 \cdot 3049 \bmod 3233 = 2024$.
:::
:::

::: exercise A shared prime {level=2 check="83"}
Two devices publish the moduli $10541$ and $7387$. Find their common prime with the Euclidean algorithm and factor both. (Enter the common prime.)
::: solution
$10541 = 1\cdot 7387 + 3154$; $7387 = 2 \cdot 3154 + 1079$; $3154 = 2 \cdot 1079 + 996$; $1079 = 1\cdot 996 + 83$; $996 = 12 \cdot 83$. The gcd is $83$, so $10541 = 83 \cdot 127$ and $7387 = 83 \cdot 89$.
:::
:::

::: exercise Wiener's attack {level=2 check="7919"}
For the toy key $N = 63{,}423{,}271$, $e = 60{,}650{,}503$, the convergents of $e/N$ begin $0/1$, $1/1$, $21/22$, $22/23$. Find $d$ and factor $N$ as in [[#ex-wiener]]. (Enter the smaller prime.)
::: solution
For $1/1$: $\phi' = e - 1$ gives $s = 2{,}772{,}770$ and $s^2 - 4N$ is not a square. For $21/22$: $22e - 1 \equiv 3 \pmod{21}$, not divisible. For $22/23$: $\phi' = (23e - 1)/22 = 63{,}407{,}344$, $s = N - \phi' + 1 = 15{,}928$ and $s^2 - 4N = 8100 = 90^2$, so the primes are $(15928 \pm 90)/2 = 8009$ and $7919$, and $d = 23$.
:::
:::

::: exercise Related messages {level=2}
With $e = 3$, two messages $m$ and $m + 1$ are encrypted to $c_1 = m^3$ and $c_2 = (m+1)^3$ modulo $N$. Show that $m \equiv (c_2 + 2c_1 - 1)(c_2 - c_1 + 2)^{-1} \pmod N$ when the inverse exists, and check it for $N = 3233$, $c_1 = 770$, $c_2 = 314$.
::: solution
Modulo $N$, $c_2 - c_1 + 2 = 3m^2 + 3m + 3$ and $c_2 + 2c_1 - 1 = 3m^3 + 3m^2 + 3m = m(3m^2 + 3m + 3)$. Dividing gives $m$. Numerically, $(314 + 1540 - 1)\cdot(314 - 770 + 2)^{-1} = 1853 \cdot (-454)^{-1} \equiv 1000 \pmod{3233}$, and indeed $1000^3 \bmod 3233 = 770$. This is the simplest case of the Franklin–Reiter attack (1996); randomised padding destroys the relation.
:::
:::

::: exercise Why batch GCD is correct {level=3}
Let $P = \prod_j N_j$. Prove that $\gcd\big(N_i, (P \bmod N_i^2)/N_i\big) = \gcd\big(N_i, \prod_{j\ne i} N_j\big)$, and explain why the algorithm reduces modulo $N_i^2$ and not modulo $N_i$.
::: solution
Write $P = N_iQ$ with $Q = \prod_{j \ne i}N_j$, and $Q = tN_i + r$ with $0 \le r < N_i$. Then $P = tN_i^2 + rN_i$ with $0 \le rN_i < N_i^2$, so $P \bmod N_i^2 = rN_i$ and the quotient by $N_i$ is $r = Q \bmod N_i$. Finally $\gcd(N_i, Q \bmod N_i) = \gcd(N_i, Q)$, by the first step of Euclid's algorithm. Reducing modulo $N_i$ would give $0$ for every $i$; the square keeps exactly $Q \bmod N_i$.
:::
:::

::: exercise Implement Pollard's rho {level=3}
Write `rho(N)` using Floyd's cycle finding with $f(x) = x^2 + c$, returning a factor and the number of steps, and retrying with another $c$ if the gcd is $N$. Run it on toy moduli with primes of about $2$, $3$, $4$ and $6$ decimal digits and compare the step counts with $\sqrt p$.
::: solution
```python
from math import gcd

def rho(N, c=1):
    x = y = 2
    steps = 0
    while True:
        x = (x * x + c) % N                  # tortoise: one step
        y = (y * y + c) % N                  # hare: two steps
        y = (y * y + c) % N
        steps += 1
        g = gcd(abs(x - y), N)
        if g == N:                           # cycle closed modulo both primes
            return rho(N, c + 1)             # retry with another polynomial
        if g > 1:
            return g, steps

for N in (10541, 196607, 99799811, 1000036000099):    # toy moduli
    print(N, *rho(N))
```

```console
$ python3 rho.py
10541 83 5
196607 467 19
99799811 10007 40
1000036000099 1000033 478
```

The step counts $5, 19, 40, 478$ track $\sqrt p \approx 9, 21, 100, 1000$ up to a small constant: the work grows like $N^{1/4}$, far out of reach for the $308$-digit primes of a $2048$-bit modulus.
:::
:::

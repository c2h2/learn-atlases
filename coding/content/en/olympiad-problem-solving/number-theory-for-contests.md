How many whole numbers from $1$ to $N$ are divisible by $3$ or by $5$? For $N = 20$ you can list them — $3, 5, 6, 9, 10, 12, 15, 18, 20$, nine numbers — and a loop up to $N$ would count them for any $N$ up to about $10^7$. But contest problems like to set $N = 10^{18}$, and no loop will ever reach that. The problem has to be solved with *arithmetic*: there are $\lfloor N/3 \rfloor$ multiples of $3$ and $\lfloor N/5 \rfloor$ multiples of $5$, and the multiples of $15$ have been counted twice, so the answer is $\lfloor N/3 \rfloor + \lfloor N/5 \rfloor - \lfloor N/15 \rfloor$. That is three divisions, whatever $N$ is.

This is the typical flavour of number theory in contests: a small amount of mathematics turns an impossible loop into a formula or a fast algorithm. The ideas needed are few and old — divisibility, primes, the greatest common divisor, and arithmetic with remainders — and this chapter covers the ones that appear again and again: trial division and factorisation in $O(\sqrt n)$, the **sieve of Eratosthenes**, **Euclid's algorithm**, **modular arithmetic** (including why so many problems say "print the answer modulo $10^9 + 7$"), and **fast exponentiation**, which also gives modular division through Fermat's little theorem. The mathematics behind them is developed more fully in [School Maths Atlas](/a/school/); here we concentrate on using it correctly and quickly in programs.

## Divisibility and counting {#sec-divisibility}

::: definition Divisibility {#def-divides}
For integers $a$ and $b$ with $a \neq 0$, **$a$ divides $b$**, written $a \mid b$, if $b = ka$ for some integer $k$; then $a$ is a **divisor** of $b$ and $b$ is a **multiple** of $a$. In Python, $a \mid b$ exactly when `b % a == 0`.
:::

The multiples of $d$ among $1, 2, \dots, N$ are $d, 2d, \dots, kd$ with $kd \le N$, so there are exactly $\lfloor N/d \rfloor$ of them — `N // d` in Python. Counting numbers with *several* properties combines such counts by **inclusion–exclusion**: $\lvert A \cup B \rvert = \lvert A \rvert + \lvert B \rvert - \lvert A \cap B \rvert$, and a number is a multiple of both $3$ and $5$ exactly when it is a multiple of $15$.

::: example Multiples of 3 or 5 {#ex-multiples}
Count the integers from $1$ to $N$ divisible by $3$ or $5$, for $N = 20$ and $N = 10^{18}$.
::: solution
```python
def count_3_or_5(n):
    return n // 3 + n // 5 - n // 15     # inclusion-exclusion

print(count_3_or_5(20), count_3_or_5(10**18))
print(sum(1 for x in range(1, 21) if x % 3 == 0 or x % 5 == 0))
```

Output:

```text
9 466666666666666667
9
```

For $N = 20$: $6 + 4 - 1 = 9$, matching the list and the brute-force count in the last line. For $N = 10^{18}$ the formula takes three divisions. Python's integers have no size limit, so $10^{18}$ is no problem; in C++ it needs the 64-bit type `long long` ([[olympiad-problem-solving/from-python-to-cpp]]).
:::
:::

In general, the multiples of both $a$ and $b$ are the multiples of their **least common multiple** $\operatorname{lcm}(a, b)$, which is $ab$ only when $a$ and $b$ share no factor. For $4$ and $6$, the common multiples are $12, 24, \dots$, not $24, 48, \dots$. We compute the lcm with Euclid's algorithm in [[#sec-gcd]].

## Primes and factorisation {#sec-primes}

::: definition Prime number {#def-prime}
An integer $p \ge 2$ is **prime** if its only positive divisors are $1$ and $p$; an integer $n \ge 2$ that is not prime is **composite**. Every integer $n \ge 2$ can be written as a product of primes, $n = p_1^{e_1} p_2^{e_2} \cdots p_k^{e_k}$, in exactly one way apart from the order of the factors (the fundamental theorem of arithmetic).
:::

To test whether $n$ is prime, or to find its factors, we do not need to try every number below $n$.

::: theorem Trial division up to the square root {#thm-sqrt}
If $n \ge 2$ is composite, then it has a divisor $d$ with $2 \le d \le \sqrt n$. Consequently, $n$ is prime if no integer $d$ with $2 \le d \le \sqrt n$ divides it.
:::

::: proof
If $n$ is composite, $n = ab$ with $2 \le a \le b$. If $a$ were greater than $\sqrt n$, then $b \ge a > \sqrt n$ too, and $ab > \sqrt n \cdot \sqrt n = n$, a contradiction. So $a \le \sqrt n$ is the required divisor.
:::

So testing $n \le 10^{12}$ needs at most $10^6$ trial divisions — about a tenth of a second in Python. Factorising uses the same bound: divide out each factor as it is found, and whatever is left above $\sqrt{\text{(what remains)}}$ at the end must be a single prime.

::: example Factorising and counting divisors {#ex-factorise}
Write a function that factorises $n$ by trial division, and use it to count the divisors of $360$. Factorise $1234567890$, $999999000001$ and $10^9 + 7$.
::: solution
A divisor of $n = p_1^{e_1} \cdots p_k^{e_k}$ is $p_1^{f_1} \cdots p_k^{f_k}$ with each $0 \le f_i \le e_i$ — there are $e_i + 1$ choices for each exponent — so $n$ has $(e_1 + 1)(e_2 + 1)\cdots(e_k + 1)$ divisors.

```python
def factorise(n):
    """Return the prime factorisation of n >= 2 as a list of (prime, exponent)."""
    factors = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            e = 0
            while n % d == 0:
                n //= d
                e += 1
            factors.append((d, e))
        d += 1
    if n > 1:
        factors.append((n, 1))           # what is left is a prime
    return factors

def count_divisors(n):
    total = 1
    for p, e in factorise(n):
        total *= e + 1
    return total

print(factorise(360), count_divisors(360))
print(factorise(1234567890))
print(factorise(999999000001))
print(factorise(1000000007))
```

Output:

```text
[(2, 3), (3, 2), (5, 1)] 24
[(2, 1), (3, 2), (5, 1), (3607, 1), (3803, 1)]
[(999999000001, 1)]
[(1000000007, 1)]
```

$360 = 2^3 \cdot 3^2 \cdot 5$ has $4 \cdot 3 \cdot 2 = 24$ divisors (a loop over $1..360$ confirms it). $999\,999\,000\,001$ and $10^9 + 7$ are prime: the loop tried every $d$ up to their square roots, about $10^6$ and $31\,623$, and found nothing. The test `d * d <= n` avoids floating-point square roots, whose rounding can be wrong for large $n$. The loop only ever finds primes as divisors: by the time it reaches a composite $d$, all of $d$'s prime factors have already been divided out of $n$.
:::
:::

### The sieve of Eratosthenes

When a problem needs *all* the primes up to some bound — to answer many questions, or to loop over primes — testing each number separately is wasteful. The **sieve** finds them all at once.

::: algorithm Sieve of Eratosthenes {#alg-sieve}
**Input:** $n \ge 2$. **Output:** for each $x \le n$, whether $x$ is prime.

```text
mark every number 2..n as "prime"
for p = 2, 3, ... while p · p ≤ n
    if p is marked "prime" then
        mark p·p, p·p + p, p·p + 2p, ..., up to n as "composite"
```
:::

Crossing out starts at $p^2$ because every smaller multiple $kp$ with $k < p$ has a prime factor smaller than $p$ and was crossed out already; the outer loop stops at $\sqrt n$ by [[#thm-sqrt]]. The total work is $\sum_{p \le \sqrt n} n/p$, which is $O(n \log \log n)$ — for practical purposes, linear.

::: widget sieve
mode: sieve
n: 100
caption: The sieve of Eratosthenes on $2..100$. Run it and watch: each prime crosses out its multiples, starting from its square — $2$ from $4$, $3$ from $9$, $5$ from $25$, $7$ from $49$. After $7$ there is nothing left to do, because $11^2 = 121 > 100$: every number still standing is prime. There are $25$ primes below $100$.
:::

::: example A fast sieve in Python {#ex-sieve}
Implement the sieve so that it handles $n = 10^7$ quickly, and count the primes up to $10^6$ and $10^7$.
::: solution
A plain double loop in Python would cross out numbers one at a time, about $2.5 \times 10^7$ steps for $n = 10^7$. Python can do the crossing out much faster with **slice assignment** on a `bytearray`, which runs in C.

```python
def sieve(n):
    """is_prime[x] for 0 <= x <= n."""
    is_prime = bytearray([1]) * (n + 1)
    is_prime[0] = is_prime[1] = 0
    p = 2
    while p * p <= n:
        if is_prime[p]:
            # cross out p*p, p*p + p, ...; smaller multiples are already crossed out
            is_prime[p * p::p] = bytes(len(range(p * p, n + 1, p)))
        p += 1
    return is_prime

primes = [x for x, flag in enumerate(sieve(50)) if flag]
print(primes)
print(sum(sieve(10**6)), sum(sieve(10**7)))
```

Output:

```text
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
78498 664579
```

There are $78\,498$ primes up to a million and $664\,579$ up to ten million; the whole program ran in about $0.1$ seconds. `bytes(k)` is a block of $k$ zero bytes, and `len(range(p * p, n + 1, p))` is exactly the number of positions in the slice. A `bytearray` uses one byte per number — $10$ MB for $n = 10^7$, against $80$ MB for a Python list of references.
:::
:::

A small change to the sieve makes it even more useful. Instead of recording only *whether* each number is prime, record its **smallest prime factor**. Then any number up to the bound can be factorised by repeatedly dividing by its smallest prime factor — no trial division at all.

::: example Factorising many numbers {#ex-spf}
A problem gives $2 \times 10^5$ numbers, each at most $10^6$, and needs the prime factorisation of every one. Trial division would cost up to $1000$ steps per number, $2 \times 10^8$ in all. Build a smallest-prime-factor table instead, and factorise $360$, $999\,983$ and $720\,720$ with it.
::: solution
```python
def smallest_factors(n):
    """spf[x] = the smallest prime dividing x, for 2 <= x <= n."""
    spf = list(range(n + 1))
    p = 2
    while p * p <= n:
        if spf[p] == p:                          # p is prime
            for m in range(p * p, n + 1, p):
                if spf[m] == m:                  # not yet given a smaller factor
                    spf[m] = p
        p += 1
    return spf

spf = smallest_factors(10**6)

def factorise_fast(x):
    factors = []
    while x > 1:
        p = spf[x]
        factors.append(p)
        x //= p
    return factors

print(factorise_fast(360), factorise_fast(999983), factorise_fast(720720))
```

Output:

```text
[2, 2, 2, 3, 3, 5] [999983] [2, 2, 2, 2, 3, 3, 5, 7, 11, 13]
```

A number that is never crossed out keeps $\mathit{spf}[x] = x$, which marks it as prime — so $999\,983$, the largest prime below a million, comes back as itself. Because each prime $p$ only claims numbers that no smaller prime has claimed, $\mathit{spf}[m]$ really is the *smallest* prime factor. Each division at least halves $x$, so factorising one number takes at most $\log_2 10^6 \approx 20$ steps, and $2 \times 10^5$ numbers take about $4 \times 10^6$. Building the table took a quarter of a second; it uses a Python list of a million entries, which is fine for $10^6$ but would be heavy for $10^7$.
:::
:::

## Greatest common divisors {#sec-gcd}

::: definition Greatest common divisor {#def-gcd}
The **greatest common divisor** $\gcd(a, b)$ of integers $a, b$, not both $0$, is the largest integer dividing both. The **least common multiple** $\operatorname{lcm}(a, b)$ of positive integers is the smallest positive integer divisible by both, and $\gcd(a, b) \cdot \operatorname{lcm}(a, b) = ab$.
:::

Factorising both numbers would give the gcd, but it is slow for large numbers. Euclid's algorithm needs no factorisation at all.

::: theorem Euclid's step {#thm-euclid}
For integers $a \ge 0$ and $b > 0$, $\gcd(a, b) = \gcd(b, a \bmod b)$. Repeating the step until the second number is $0$ gives $\gcd(a, 0) = a$, after $O(\log \min(a, b))$ steps.
:::

::: proof
Write $a = qb + r$ with $r = a \bmod b$. Any common divisor of $a$ and $b$ divides $r = a - qb$; any common divisor of $b$ and $r$ divides $a = qb + r$. So the pairs $(a, b)$ and $(b, r)$ have exactly the same common divisors, and in particular the same greatest one.

For the number of steps: after two steps the pair $(a, b)$ becomes $(r, b \bmod r)$, and the first number has at least halved. Indeed, if $b \le a/2$ then $r < b \le a/2$; if $b > a/2$ then $q = 1$ and $r = a - b < a/2$. Halving can happen only $O(\log a)$ times.
:::

::: example Euclid's algorithm by hand {#ex-gcd}
Find $\gcd(3780, 1386)$ and $\operatorname{lcm}(3780, 1386)$, printing each pair along the way.
::: solution
```python
def gcd(a, b):
    while b:
        print(a, b)
        a, b = b, a % b
    return a

g = gcd(3780, 1386)
print("gcd =", g, " lcm =", 3780 // g * 1386)
```

Output:

```text
3780 1386
1386 1008
1008 378
378 252
252 126
gcd = 126  lcm = 41580
```

The remainders are $3780 - 2 \cdot 1386 = 1008$, $1386 - 1008 = 378$, $1008 - 2 \cdot 378 = 252$, $378 - 252 = 126$, and $252 = 2 \cdot 126$ leaves $0$. Writing the lcm as `a // g * b` divides *before* multiplying, which keeps the intermediate value small — it matters in C++, where `a * b` could overflow even when the lcm itself fits. In real programs use `math.gcd` and `math.lcm` (Python 3.9+), which accept several arguments: `math.lcm(12, 18, 30)` is $180$.
:::
:::

::: widget euclid
a: 3780
b: 1386
mode: gcd
caption: Euclid's algorithm on $3780$ and $1386$, as a table of divisions and as squares tiling a rectangle: each step cuts the largest possible squares off the rectangle, and the side of the last, smallest square is $\gcd = 126$. Try two consecutive Fibonacci numbers such as $89$ and $55$: every quotient is $1$, so the algorithm takes as many steps as it possibly can for numbers of that size.
:::

The gcd turns up in surprising places. The jug puzzle of [[olympiad-problem-solving/graph-problems#ex-jugs]] can measure exactly the multiples of $\gcd(a, b)$ up to the larger capacity; a fraction $p/q$ is in lowest terms when $\gcd(p, q) = 1$; and the number of lattice points on the segment from $(0, 0)$ to $(x, y)$ is $\gcd(x, y) + 1$.

::: quiz
Three buses leave the station together at 8:00. They return every $12$, $18$ and $30$ minutes. When do all three next leave together?
- [ ] 8:60, that is 9:00, since $12 + 18 + 30 = 60$
- [x] 11:00, since $\operatorname{lcm}(12, 18, 30) = 180$ minutes
- [ ] 20:00 four days later, since $12 \cdot 18 \cdot 30 = 6480$ minutes
::: solution
They are together at every common multiple of the three periods, and the first is $\operatorname{lcm}(12, 18, 30)$. With $12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$, $30 = 2 \cdot 3 \cdot 5$, the lcm takes each prime to its highest power: $2^2 \cdot 3^2 \cdot 5 = 180$ minutes, three hours. The product $6480$ is a common multiple, but not the least.
:::
:::

## Modular arithmetic {#sec-modular}

Many counting problems have answers far too large to print: the number of routes across a $1000 \times 1000$ grid has almost $600$ digits. So the statement asks for the answer **modulo** a fixed number, usually the prime $p = 10^9 + 7$ (or $998\,244\,353$): print the remainder when the answer is divided by $p$. The point is that we can compute this remainder *without ever computing the huge answer*, because remainders behave well under addition and multiplication.

::: definition Congruence modulo $m$ {#def-congruence}
For a positive integer $m$, integers $a$ and $b$ are **congruent modulo $m$**, written $a \equiv b \pmod m$, if $m \mid a - b$ — equivalently, if they leave the same remainder on division by $m$. In Python, `a % m` is the remainder in $0, 1, \dots, m - 1$, even when $a$ is negative.
:::

::: theorem Arithmetic with remainders {#thm-mod-rules}
If $a \equiv a' \pmod m$ and $b \equiv b' \pmod m$, then $a + b \equiv a' + b'$, $a - b \equiv a' - b'$ and $ab \equiv a'b' \pmod m$. So in any calculation built from $+$, $-$ and $\times$, every intermediate result may be replaced by its remainder modulo $m$ without changing the final remainder.
:::

::: proof
Write $a' = a + km$ and $b' = b + lm$. Then $a' + b' = (a + b) + (k + l)m$ and $a' - b' = (a - b) + (k - l)m$, which differ from $a + b$ and $a - b$ by multiples of $m$. For the product, $a'b' = ab + (al + bk + klm)m$, which differs from $ab$ by a multiple of $m$ too.
:::

So the rule is: **reduce after every addition, subtraction and multiplication**. We did exactly this in the route-counting DP of [[olympiad-problem-solving/dynamic-programming-problems#ex-routes]]. Python would compute the huge numbers anyway (more and more slowly, as they grow); in C++, reducing is essential, because otherwise the numbers overflow. With $p = 10^9 + 7$, the product of two remainders is less than $p^2 \approx 1.0 \times 10^{18}$, which fits in a signed 64-bit integer (up to about $9.2 \times 10^{18}$) — one reason for this particular choice of $p$. That it is prime matters for division, as we see next.

::: warning Division does not survive reduction
[[#thm-mod-rules]] covers $+$, $-$ and $\times$, but **not division**. $\binom{20}{10} = \frac{20!}{10!\,10!} = 184\,756$, but if you reduce $20!$ modulo $p = 10^9 + 7$ first, you get $146\,326\,063$, and dividing that by $10!^2$ gives $0$ — nonsense ([[#ex-mod-division]]). Division modulo $p$ must be done by multiplying by an **inverse**, which the next section computes. A second trap, in C++ and Java but not Python: the remainder of a negative number is negative (`-7 % 3` is `-1` in C++, `2` in Python), so after a subtraction write `((a - b) % m + m) % m`.
:::

## Fast exponentiation and inverses {#sec-power}

Many problems need $a^e \bmod m$ for huge $e$, such as $e = 10^{18}$. Multiplying $e$ times is impossible. **Fast exponentiation** (also called exponentiation by squaring, or binary exponentiation) needs only about $2\log_2 e$ multiplications, and it is the algorithm behind [[algorithms-2/divide-and-conquer]]'s fast powers.

::: algorithm Fast modular exponentiation {#alg-fastpow}
**Input:** integers $a$, $e \ge 0$ and $m \ge 1$. **Output:** $a^e \bmod m$.

```text
result = 1,  base = a mod m
while e > 0
    if e is odd then result = result · base mod m
    base = base · base mod m          // base runs through a, a², a⁴, a⁸, ...
    e = ⌊e / 2⌋
return result
```
:::

*Why it works:* write $e$ in binary, $e = \sum_i b_i 2^i$. Then $a^e = \prod_{i : b_i = 1} a^{2^i}$; the loop produces $a^{2^i}$ in `base` at step $i$ and multiplies it into `result` exactly when bit $i$ is $1$. There is one iteration per binary digit of $e$, so $O(\log e)$ iterations: $60$ for $e = 10^{18}$. Python's built-in `pow(a, e, m)` does the same thing and is the one to use in contests; it is worth knowing the algorithm for C++ and for adapting it (to matrices, for instance).

```python
MOD = 10**9 + 7

def power(base, exp, mod):
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:                      # this binary digit of exp is 1
            result = result * base % mod
        base = base * base % mod         # base^1, base^2, base^4, base^8, ...
        exp >>= 1
    return result

print(power(3, 13, 1000), 3**13 % 1000)
print(power(2, 10**18, MOD), pow(2, 10**18, MOD))
inv3 = power(3, MOD - 2, MOD)            # Fermat: 3^(p-2) is the inverse of 3
print(inv3, 3 * inv3 % MOD)
```

Output:

```text
323 323
719476260 719476260
333333336 1
```

The last line needs explaining. To "divide by $3$" modulo $p$, we multiply by a number $x$ with $3x \equiv 1 \pmod p$, the **modular inverse** of $3$. Fermat's little theorem gives a formula for it.

::: theorem Fermat's little theorem {#thm-fermat}
If $p$ is prime and $p \nmid a$, then $a^{p-1} \equiv 1 \pmod p$. Consequently $a^{p-2}$ is the inverse of $a$ modulo $p$: $a \cdot a^{p-2} \equiv 1 \pmod p$.
:::

::: proof
The numbers $a, 2a, 3a, \dots, (p-1)a$ leave different, non-zero remainders modulo $p$: if $ia \equiv ja$ then $p \mid (i - j)a$, and since the prime $p$ does not divide $a$ it divides $i - j$, which forces $i = j$ for $1 \le i, j \le p - 1$; and none is $\equiv 0$, for the same reason. So their remainders are $1, 2, \dots, p - 1$ in some order, and multiplying all of them together,

$$
a^{p-1} \cdot (p-1)! \equiv (p-1)! \pmod p.
$$

$(p-1)!$ is not divisible by $p$ (a prime dividing a product divides one of the factors, all of which are smaller than $p$), so it has an inverse by the same argument, and cancelling it gives $a^{p-1} \equiv 1$.
:::

Above, $3^{p-2} \bmod p = 333\,333\,336$, and indeed $3 \cdot 333\,333\,336 = 1\,000\,000\,008 \equiv 1$. An inverse exists only when $\gcd(a, p) = 1$; for a composite modulus, inverses come from the *extended* Euclidean algorithm instead, and Python 3.8+ provides them as `pow(a, -1, m)`.

::: widget modular
n: 11
mode: powers
a: 2
caption: Powers modulo the prime $11$. Each row lists $a, a^2, a^3, \dots$ modulo $11$; in every row, $a^{10} \equiv 1$, as Fermat's little theorem says, and so the column before it, $a^9$, holds the inverse of $a$. Check one: $2^9 = 512 = 46 \cdot 11 + 6$, and $2 \cdot 6 = 12 \equiv 1$. Some rows (such as $2$) reach every non-zero remainder before returning to $1$; others repeat sooner.
:::

::: example Binomial coefficients modulo a prime {#ex-binom}
Many counting problems need $\binom{n}{k} \bmod p$ for many pairs with $n \le 10^6$. Precompute factorials and inverse factorials so that each binomial coefficient takes $O(1)$. Compute $\binom{10}{3}$, $\binom{1998}{999}$ and $\binom{10^6}{500\,000}$ modulo $10^9 + 7$.
::: solution
$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$, so we need the factorials modulo $p$ and the inverses of factorials. Computing $n + 1$ inverses with Fermat would cost $O(n \log p)$; a neater way computes only the last one with Fermat and the rest by $\frac{1}{(i-1)!} = \frac{i}{i!}$.

```python
MOD = 10**9 + 7

def make_tables(n):
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv_fact = [1] * (n + 1)
    inv_fact[n] = pow(fact[n], MOD - 2, MOD)     # one inverse by Fermat ...
    for i in range(n, 0, -1):
        inv_fact[i - 1] = inv_fact[i] * i % MOD  # ... and the rest by 1/(i-1)! = i/i!
    return fact, inv_fact

fact, inv_fact = make_tables(10**6)

def binom(n, k):
    if k < 0 or k > n:
        return 0
    return fact[n] * inv_fact[k] % MOD * inv_fact[n - k] % MOD

print(binom(10, 3), binom(1998, 999), binom(10**6, 500000))
```

Output:

```text
120 965601742 996692777
```

All three agree with `math.comb` reduced modulo $p$. The second number is the count of routes across a $1000 \times 1000$ grid from [[olympiad-problem-solving/dynamic-programming-problems#ex-routes]], now computed by a formula instead of a table. Building the tables takes $O(n)$ — half a second for $n = 10^6$ — and each coefficient is then three multiplications. This works because $p > n$: no factorial up to $n!$ is divisible by $p$, so every one has an inverse.
:::
:::

::: quiz
Which of these may you safely compute by reducing modulo $p = 10^9 + 7$ at every step?
- [x] The number of routes through a grid, by adding the counts from above and from the left
- [x] $a^{e}$ by repeated squaring
- [ ] The average of $n$ numbers, as (sum mod $p$) divided by $n$ with `//`
- [ ] Whether a count is larger than $10^9$
::: solution
Sums and products survive reduction ([[#thm-mod-rules]]). Ordinary division does not: an average modulo $p$ (if a problem asked for one) would use the inverse of $n$. And a remainder tells you nothing about the *size* of the true number — $10^9 + 8$ reduces to $1$ — so a comparison must be made on the true values.
:::
:::

::: history Fermat, Euclid and Eratosthenes
The algorithms of this chapter are among the oldest in mathematics. Euclid's algorithm appears in Book VII of his *Elements*, written around 300 BC, as a way to find the greatest common measure of two numbers by repeated subtraction. The sieve is attributed to Eratosthenes of Cyrene, the librarian of Alexandria in the third century BC, best remembered for measuring the size of the Earth. Pierre de Fermat stated his "little theorem" in a letter to Bernard Frénicle de Bessy in 1640, without proof; the first published proof was given by Leonhard Euler in 1736. Three centuries later, fast exponentiation and Fermat's theorem are at the heart of public-key cryptography, and they are used every time a browser opens a secure connection.
:::

## Where this leads {#sec-next}

Number theory in olympiads goes much further: the extended Euclidean algorithm and linear congruences, the Chinese remainder theorem, Euler's totient function ([[#ex-phi]]), counting with Möbius inversion, and matrix exponentiation, which computes the $10^{18}$-th Fibonacci number modulo $p$ with the algorithm of [[#alg-fastpow]] applied to $2 \times 2$ matrices. Modular arithmetic underpins the counting DPs of [[olympiad-problem-solving/dynamic-programming-problems]], and in C++ ([[olympiad-problem-solving/from-python-to-cpp]]) you must manage the integer sizes that Python handles silently.

::: summary
- There are $\lfloor N/d \rfloor$ multiples of $d$ in $1..N$; combine counts by inclusion–exclusion, using the lcm for "multiple of both".
- Trial division up to $\sqrt n$ tests primality and factorises in $O(\sqrt n)$; the number of divisors is $\prod (e_i + 1)$.
- The sieve of Eratosthenes finds all primes up to $n$ in $O(n \log \log n)$; in Python, cross out with slice assignment on a `bytearray`.
- Euclid's algorithm, $\gcd(a, b) = \gcd(b, a \bmod b)$, takes $O(\log \min(a, b))$ steps; $\operatorname{lcm}(a, b) = a / \gcd(a, b) \cdot b$.
- Reduce modulo $m$ after every $+$, $-$, $\times$; never divide reduced numbers directly.
- Fast exponentiation computes $a^e \bmod m$ in $O(\log e)$; use `pow(a, e, m)` in Python.
- For a prime $p$, the inverse of $a$ is $a^{p-2} \bmod p$ (Fermat); precomputed factorials and inverse factorials give $\binom{n}{k} \bmod p$ in $O(1)$.
:::

## Exercises

::: exercise Multiples up to 1000 {level=1 check="467"}
How many integers from $1$ to $1000$ are divisible by $3$ or $5$? (Enter the count.)
::: solution
$\lfloor 1000/3 \rfloor + \lfloor 1000/5 \rfloor - \lfloor 1000/15 \rfloor = 333 + 200 - 66 = 467$.
:::
:::

::: exercise Euclid by hand {level=1 check="18"}
Use Euclid's algorithm to find $\gcd(252, 198)$, and then $\operatorname{lcm}(252, 198)$. (Enter the gcd.)
::: solution
$252 = 1 \cdot 198 + 54$; $198 = 3 \cdot 54 + 36$; $54 = 1 \cdot 36 + 18$; $36 = 2 \cdot 18 + 0$. So $\gcd = 18$, and $\operatorname{lcm} = 252 / 18 \cdot 198 = 14 \cdot 198 = 2772$.
:::
:::

::: exercise A last digit {level=1 check="9"}
What is the last digit of $7^{222}$? Work it out by hand, then check with `pow(7, 222, 10)`. (Enter the digit.)
::: solution
The last digit is $7^{222} \bmod 10$. The powers of $7$ end in $7, 9, 3, 1, 7, 9, \dots$, repeating every $4$. Since $222 = 4 \cdot 55 + 2$, the last digit is the same as that of $7^2 = 49$: it is $9$. `pow(7, 222, 10)` returns `9`.
:::
:::

::: exercise Find the bug {#ex-mod-division level=2}
A student computes $\binom{20}{10} \bmod (10^9 + 7)$ like this and gets $0$. Explain the error and fix it.

```python
MOD = 10**9 + 7
f = [1] * 21
for i in range(1, 21):
    f[i] = f[i - 1] * i % MOD
print(f[20] // (f[10] * f[10]))
```
::: solution
The factorials are reduced modulo $p$, which is right for products, but then the program *divides* reduced numbers. $f[20] = 20! \bmod p = 146\,326\,063$, which is smaller than $10!^2 \approx 1.3 \times 10^{13}$, so the integer division gives $0$. Division must become multiplication by an inverse:

```python
print(f[20] * pow(f[10] * f[10], MOD - 2, MOD) % MOD)
```

This prints `184756`, the correct value of $\binom{20}{10}$ (which is smaller than $p$, so its remainder is itself).
:::
:::

::: exercise Counting divisors {level=2 check="30"}
How many positive divisors does $720$ have? Use the factorisation, and check with a loop. (Enter the number.)
::: solution
$720 = 2^4 \cdot 3^2 \cdot 5$, so it has $(4 + 1)(2 + 1)(1 + 1) = 30$ divisors. The check `sum(1 for d in range(1, 721) if 720 % d == 0)` also gives $30$. For $n$ up to $10^{12}$ the loop would be too slow, but factorising by trial division takes at most $10^6$ steps.
:::
:::

::: exercise The sum of primes {level=2 check="76127"}
Use the sieve of [[#ex-sieve]] to find the sum of all primes below $1000$. (Enter the sum.)
::: solution
```python
is_prime = sieve(1000)
print(sum(x for x in range(1000) if is_prime[x]))
```

```text
76127
```

The $168$ primes below $1000$ add up to $76\,127$. With `sieve(2 * 10**6)` the same line sums the primes below two million in well under a second.
:::
:::

::: exercise A large binomial coefficient {level=3 check="149033233"}
Compute $\binom{100\,000}{50\,000} \bmod (10^9 + 7)$ with the method of [[#ex-binom]]. (Enter the remainder.)
::: solution
With tables up to $n = 100\,000$, `binom(100000, 50000)` returns $149\,033\,233$; `math.comb(100000, 50000) % (10**9 + 7)` agrees, although computing the exact $30\,101$-digit number takes it noticeably longer. The method needs $p > n$ so that none of the factorials is divisible by $p$; for $n \ge p$, Lucas's theorem is the tool.
:::
:::

::: exercise Numbers sharing no factor {#ex-phi level=3 check="400000000000"}
Euler's totient $\varphi(n)$ counts the integers from $1$ to $n$ that share no factor with $n$ (that is, $\gcd(x, n) = 1$). For example $\varphi(12) = 4$: the numbers $1, 5, 7, 11$. Using $\varphi(n) = n \prod_{p \mid n} \left(1 - \frac{1}{p}\right)$ over the distinct primes dividing $n$, write an $O(\sqrt n)$ function and compute $\varphi(10^{12})$. (Enter the value.)
::: solution
Factorise by trial division, and for each distinct prime $p$ remove the fraction $1/p$ of what remains, using only integers:

```python
def phi(n):
    """Euler's totient: how many of 1..n share no factor with n."""
    result = n
    d = 2
    while d * d <= n:
        if n % d == 0:
            while n % d == 0:
                n //= d
            result -= result // d        # remove the multiples of the prime d
        d += 1
    if n > 1:
        result -= result // n
    return result

print(phi(12), phi(10**12), phi(999999000001))
```

```text
4 400000000000 999999000000
```

$10^{12} = 2^{12} \cdot 5^{12}$, so $\varphi(10^{12}) = 10^{12} \cdot \frac12 \cdot \frac45 = 4 \times 10^{11}$. For the prime $999\,999\,000\,001$, every smaller positive number shares no factor with it, so $\varphi = p - 1$. The formula is inclusion–exclusion again: remove the multiples of each prime factor, add back the multiples of each pair, and so on — the product expands to exactly that sum. `result // d` is exact because `result` is still divisible by $d$ at that point.
:::
:::

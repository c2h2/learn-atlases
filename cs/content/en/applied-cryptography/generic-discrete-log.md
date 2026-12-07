On the toy curve $W\colon y^2 = x^3 - 3x + 15$ over $\F_{103}$ of [[applied-cryptography/elliptic-curve-arithmetic]], with base point $G = (2, 29)$ of prime order $n = 113$, someone publishes the point $Q = (12, 70)$ as a public key. The private key is the integer $k$ with $Q = kG$. Finding it is the **elliptic-curve discrete-logarithm problem** (ECDLP), the instance for curves of the problem defined in [[cryptography/number-theory#def-dlog]]. With $113$ points we can simply try every $k$. A deployed curve has about $2^{256}$ points, and the question that fixes that number is: how much better than trying every $k$ can an attacker do?

This chapter answers the question for **generic** algorithms, those that use nothing about the group except its operation. They need about $\sqrt n$ operations: we develop baby-step giant-step, the Pohlig–Hellman reduction, Pollard's rho and kangaroo methods and their parallel versions, and then prove that no generic algorithm can do better. The square-root law is why a 256-bit curve is said to give 128-bit security. Every algorithm is run here on $W$ or on a curve with ten thousand points, where it finishes instantly; they are shown so that the parameter choices of real systems make sense, and the same arithmetic on a real curve is out of reach by the margin computed at the end of the chapter.

## Exhaustive search and baby-step giant-step

Let $G$ generate a group of order $n$, written additively, and let $Q = kG$ with $0 \le k < n$. **Exhaustive search** computes $G, 2G, 3G, \dots$ until $Q$ appears: about $n/2$ additions on average, and no memory.

The first improvement trades memory for time. Let $m = \lceil \sqrt n\, \rceil$ and write $k = im + j$ with $0 \le i, j < m$. Then $Q - i(mG) = jG$: a point reachable from $Q$ by a few "giant steps" of size $m$ equals one of the first $m$ multiples of $G$.

::: algorithm Baby-step giant-step {#alg-bsgs}
1. **Baby steps.** Store $jG$ with its index $j$ in a hash table, for $j = 0, 1, \dots, m - 1$.
2. **Giant steps.** Compute $S = -mG$. Set $Y \gets Q$. For $i = 0, 1, \dots, m - 1$: if $Y$ is in the table with index $j$, return $k = im + j$; otherwise $Y \gets Y + S$.
:::

It always succeeds, using at most $2m \approx 2\sqrt n$ group operations and a table of $\sqrt n$ points. [[cryptography/number-theory#ex-bsgs]] ran it in $\Z_{23}^*$; here it is on a curve.

::: example Baby-step giant-step on the toy curve {#ex-bsgs-curve}
Find $k$ with $Q = (12, 70) = kG$ on $W$, using $m = 11$.
::: solution
*Baby steps* $jG$ for $j = 0, \dots, 10$:
$$
\mathcal O,\ (2, 29),\ (29, 100),\ (97, 34),\ (6, 25),\ (96, 65),\ (21, 47),\ (7, 53),\ (47, 64),\ (19, 15),\ (31, 7).
$$
*Giant steps.* $11G = (50, 82)$, so $S = -11G = (50, 21)$. Starting from $Q$ and adding $S$ repeatedly:

| $i$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $Q - 11iG$ | $(12, 70)$ | $(57, 7)$ | $(0, 85)$ | $(8, 20)$ | $(53, 1)$ | $(33, 3)$ | $(45, 57)$ | $(31, 7)$ |

The point $(31, 7)$ is in the table with $j = 10$. So $k = 7 \cdot 11 + 10 = 87$, in agreement with [[applied-cryptography/elliptic-curve-arithmetic#ex-naf]], where $87G = (12, 70)$ was computed. The search took $11 + 7$ additions instead of up to $112$.
:::
:::

For a group of order $2^{256}$ the method would need $2^{128}$ operations *and* a table of $2^{128}$ points. The table is the more hopeless of the two: all the storage ever manufactured is of the order of $2^{80}$ bits. If generic attacks needed that much memory, far smaller groups would be safe. They do not, as Pollard showed; but first we must deal with groups whose order is not prime.

## Pohlig–Hellman: only the largest prime factor counts

::: theorem Pohlig–Hellman reduction {#thm-ph}
Let $G$ generate a group of order $n = \prod_i p_i^{e_i}$. A discrete logarithm in the group can be computed from $e_i$ discrete logarithms in a group of prime order $p_i$, for each $i$, together with $O(\sum_i e_i \log n)$ further group operations. With a square-root algorithm for each prime-order subgroup, the total cost is $O\big(\sum_i e_i(\log n + \sqrt{p_i})\big)$ group operations.
:::

::: proof
Let $Q = kG$. First let $r$ be a prime dividing $n$ exactly once. The point $G_r = (n/r)G$ has order $r$, and
$$
(n/r)\,Q = k\,(n/r)\,G = k\,G_r = (k \bmod r)\,G_r ,
$$
because multiples of $G_r$ depend only on the scalar modulo $r$. So one discrete logarithm in the subgroup of order $r$ gives $k \bmod r$. If instead $r^e$ divides $n$ exactly, write $k \bmod r^e = k_0 + k_1r + \dots + k_{e-1}r^{e-1}$ in base $r$. Multiplying $Q$ by $n/r$ kills every term but the first and gives $k_0$ as above. Then $Q' = Q - k_0G$ has logarithm divisible by $r$, and $(n/r^2)Q' = k_1G_r$ gives $k_1$; continuing gives all $e$ digits, each from one logarithm in the subgroup of order $r$. Finally the values $k \bmod p_i^{e_i}$ determine $k \bmod n$ by the Chinese remainder theorem ([[cryptography/number-theory#thm-crt]]).
:::

::: example A smooth group order {#ex-ph}
The curve $E'\colon y^2 = x^3 - 3x + 48$ over $\F_{103}$ has $105 = 3 \cdot 5 \cdot 7$ points, and $P = (1, 47)$ generates it. Find $k$ with $Q = (52, 27) = kP$.
::: solution
Project into each subgroup by multiplying by $105/r$.

- $r = 3$: $35P = (31, 44)$ and $35Q = (31, 59) = -(31, 44) = 2 \cdot (31, 44)$. So $k \equiv 2 \pmod 3$.
- $r = 5$: $21P = (63, 53)$, whose multiples are $(63, 53), (9, 82), (9, 21), (63, 50)$; and $21Q = (9, 21)$, the third. So $k \equiv 3 \pmod 5$.
- $r = 7$: $15P = (72, 23)$, with multiples $(72, 23), (77, 67), (85, 48), (85, 55), (77, 36), (72, 80)$; and $15Q = (77, 36)$, the fifth. So $k \equiv 5 \pmod 7$.

The Chinese remainder theorem gives $k = 68$ (check: $68 = 3 \cdot 22 + 2 = 5 \cdot 13 + 3 = 7 \cdot 9 + 5$). At most $2 + 4 + 6 = 12$ comparisons were needed, in groups of size $3$, $5$ and $7$; the group of $105$ elements offered no more resistance than its largest prime factor.
:::
:::

::: widget euclid
mode: crt
system: 2 mod 3; 3 mod 5; 5 mod 7
caption: The last step of [[#ex-ph]]: the three residues of the secret determine it modulo $3 \cdot 5 \cdot 7 = 105$. Change the residues to $1 \bmod 3$, $4 \bmod 5$, $3 \bmod 7$ to solve [[#exr-crt]]. Each congruence was obtained by a search in a tiny subgroup; the recombination costs almost nothing, which is why a group whose order is a product of small primes gives no security however large it is.
:::

The defence is a parameter choice: **the group order must have a large prime factor $n$, and security is measured by that factor alone.** Standard curves have prime order ($h = 1$) or a tiny cofactor ($h = 4$ or $8$), and all secrets live in the subgroup of prime order $n$. The same reasoning is behind safe primes in finite-field Diffie–Hellman. From now on, $n$ is prime.

::: quiz
A curve over a 256-bit prime field has $2^{20} \cdot 3^{10} \cdot q$ points, where $q$ is a 220-bit prime, and a protocol uses a generator of the whole group. Roughly how many group operations does a discrete logarithm cost?

- [ ] About $2^{128}$, since the group has about $2^{256}$ elements.
- [x] About $2^{110}$, the square root of the largest prime factor.
- [ ] About $2^{220}$.
- [ ] About $2^{10}$, the square root of $2^{20}$.
::: solution
By [[#thm-ph]] the cost is dominated by one square-root computation in the subgroup of order $q$: about $\sqrt{2^{220}} = 2^{110}$. The factors $2^{20}$ and $3^{10}$ contribute only $20 + 10$ trivial logarithms in groups of order $2$ and $3$. The size of the field is irrelevant to generic attacks; the largest prime factor of the group order is what counts.
:::
:::

## Pollard's rho

John Pollard's idea (1978) is to find the square-root collision without storing the table. Take a walk through the group in which each point is a known combination $R_i = u_iG + v_iQ$, and the next point depends only on the current one: $R_{i+1} = f(R_i)$. The group is finite, so the walk must eventually revisit a point, and from then on it cycles: a tail leading into a loop, the shape of the letter $\rho$. A repeated point $R_i = R_j$ with $i \ne j$ gives
$$
u_iG + v_iQ = u_jG + v_jQ \quad\Longrightarrow\quad k \equiv (u_i - u_j)(v_j - v_i)^{-1} \pmod n ,
$$
provided $v_i \not\equiv v_j$; the inverse exists because $n$ is prime.

### How long until a point repeats

::: theorem Birthday bound for a random walk {#thm-birthday}
Let $x_0, x_1, x_2, \dots$ be chosen independently and uniformly from a set of $n$ elements, and let $T$ be the number of elements drawn before the first repetition. Then, as $n \to \infty$,
$$
\E[T] \approx \sqrt{\pi n/2} \approx 1.2533\sqrt n .
$$
:::

::: proof
The first $j$ elements are distinct with probability
$$
\Prob[T \ge j] = \prod_{i=1}^{j-1}\Big(1 - \frac in\Big) \approx \exp\Big(-\sum_{i=1}^{j-1} \frac in\Big) = e^{-j(j-1)/2n} \approx e^{-j^2/2n},
$$
using $1 - x \approx e^{-x}$ for small $x$. For a non-negative integer variable, $\E[T] = \sum_{j \ge 1}\Prob[T \ge j]$, and approximating the sum by an integral,
$$
\E[T] \approx \int_0^\infty e^{-x^2/2n}\,\mathrm dx = \sqrt{\frac{\pi n}{2}} ,
$$
the Gaussian integral $\int_0^\infty e^{-x^2/2\sigma^2}\,\mathrm dx = \sigma\sqrt{\pi/2}$ with $\sigma^2 = n$. The approximations can be made rigorous, with an error that is bounded as $n$ grows.
:::

A walk $R_{i+1} = f(R_i)$ with $f$ a *random function* visits fresh uniform points until its first repetition, so the theorem applies to it: the tail and the cycle together have expected length $\sqrt{\pi n/2}$. Real walks use a simple $f$ that is only approximately random.

::: widget plot
f: 1 - exp(-x^2/(2*n))
x: 0, 60
y: 0, 1
sliders: n=113:50:1000:1
hlines: 0.5
labels: 1 - e^{-x^2/2n}
caption: The probability that a random walk in a group of order $n$ has repeated a point within $x$ steps. For $n = 113$ it passes one half near $x = 12.5 \approx 1.18\sqrt n$, and the mean is $\sqrt{\pi n/2} \approx 13.3$ steps. Slide $n$ up to $1000$: multiplying the group order by nine multiplies the work only by three. This is the whole reason elliptic-curve keys need twice as many bits as the security level they offer.
:::

::: algorithm Pollard's rho with Floyd's cycle detection {#alg-rho}
Split the group into three sets $S_0, S_1, S_2$ of about equal size by an easily computed rule, and define $f$ on $R = uG + vQ$ by
$$
f(R) = \begin{cases} R + G & (u \gets u + 1) & R \in S_0,\\ 2R & (u \gets 2u,\ v \gets 2v) & R \in S_1,\\ R + Q & (v \gets v + 1) & R \in S_2, \end{cases}
$$
with $u, v$ reduced modulo $n$. Start a "tortoise" and a "hare" at the same point $R_0$. Repeatedly advance the tortoise by one step and the hare by two; when they meet, $R_i = R_{2i}$, and $k$ follows from the two pairs $(u, v)$.
:::

Floyd's method needs no table at all — two points and their coefficients — because once both runners are in the cycle the hare gains one position per step and must land on the tortoise. They meet at the first $i$ that is at least the tail length and a multiple of the cycle length, which is at most tail plus cycle.

::: example A rho walk on the toy curve {#ex-rho}
On $W$ with $Q = (12, 70)$, put $R = (x, y)$ in $S_{x \bmod 3}$ and start at $R_0 = G$ (so $u = 1$, $v = 0$). Follow the walk and recover $k$.
::: solution
Each row gives $R_i = u_iG + v_iQ$ and the rule that produces the next point.

| $i$ | $R_i$ | $u_i$ | $v_i$ | $x \bmod 3$ | next |
|---|---|---|---|---|---|
| 0 | $(2, 29)$ | 1 | 0 | 2 | $+Q$ |
| 1 | $(78, 92)$ | 1 | 1 | 0 | $+G$ |
| 2 | $(17, 6)$ | 2 | 1 | 2 | $+Q$ |
| 3 | $(3, 62)$ | 2 | 2 | 0 | $+G$ |
| 4 | $(54, 6)$ | 3 | 2 | 0 | $+G$ |
| 5 | $(0, 85)$ | 4 | 2 | 0 | $+G$ |
| 6 | $(61, 78)$ | 5 | 2 | 1 | double |
| 7 | $(42, 69)$ | 10 | 4 | 0 | $+G$ |
| 8 | $(60, 16)$ | 11 | 4 | 0 | $+G$ |
| 9 | $(45, 57)$ | 12 | 4 | 0 | $+G$ |
| 10 | $(64, 48)$ | 13 | 4 | 1 | double |
| 11 | $(94, 72)$ | 26 | 8 | 1 | double |
| 12 | $(78, 92)$ | 52 | 16 | | |

$R_{12} = R_1$: a tail of length $1$ and a cycle of length $11$, against the $13.3$ predicted by [[#thm-birthday]]. The collision says $52G + 16Q = G + Q$, so
$$
k = (1 - 52)(16 - 1)^{-1} = -51 \cdot 15^{-1} \equiv -51 \cdot 98 \equiv 87 \pmod{113},
$$
using $15 \cdot 98 = 1470 = 13 \cdot 113 + 1$. Floyd's method would not see $R_1 = R_{12}$ directly; it stops at $i = 11$, the first multiple of $11$, where the tortoise holds $R_{11} = 26G + 8Q$ and the hare $R_{22} = 4G + 68Q$ (the same point, one lap later). Then $k = (26 - 4)(68 - 8)^{-1} = 22 \cdot 60^{-1} = 22 \cdot 81 \equiv 87$ again.
:::
:::

::: widget graph
nodes: R0; R1; R2; R3; R4; R5; R6; R7; R8; R9; R10; R11
edges: R0>R1; R1>R2; R2>R3; R3>R4; R4>R5; R5>R6; R6>R7; R7>R8; R8>R9; R9>R10; R10>R11; R11>R1
algorithm: none
caption: The walk of [[#ex-rho]] as a graph: every point has exactly one successor, so a walk can only run into a cycle and stay there. Drag the nodes to see the $\rho$: here the tail is the single step from $R_0$ and the loop has eleven points. Two different walks that ever reach a common point follow the same path afterwards, the fact that parallel collision search exploits.
:::

### Distinguished points and parallel search

Rho as described cannot use many processors well: $m$ independent walks, each waiting for *its own* cycle, finish only $\sqrt m$ times sooner. In 1994 Paul van Oorschot and Michael Wiener gave the method used in every large computation since. Call a point **distinguished** if it has an easily tested rare property, say that its $x$-coordinate ends in $t$ zero bits, so that a fraction $\theta = 2^{-t}$ of points qualify. Every processor starts from a random $R = uG + vQ$, walks with the same function $f$ until it reaches a distinguished point, reports that point with its $(u, v)$ to a central table, and starts again. When two walks from different starting points touch, they merge and arrive at the *same* distinguished point, and the table detects it.

All walks together behave like one random sample of the group, so a collision is expected after about $\sqrt{\pi n/2}$ steps in total. With $m$ processors the elapsed time is
$$
\frac{1}{m}\sqrt{\frac{\pi n}{2}} + \frac{1}{\theta} \quad \text{steps},
$$
the second term being the walk from the collision to the next distinguished point. The speed-up is linear in $m$, and the table holds only about $\theta\sqrt{\pi n/2}$ points: $\theta$ trades memory against overhead.

::: example Collision search with distinguished points {#ex-dp}
Measure the method on the curve $y^2 = x^3 - 3x + 7$ over $\F_{10007}$, which has prime order $n = 10193$, using an **adding walk** $R \mapsto R + M_j$ over $16$ fixed random combinations $M_j = u_jG + v_jQ$, and distinguished points with $x \equiv 0 \pmod 8$.
::: solution
```python
import math, random
p, a, b = 10007, -3, 7            # toy curve y^2 = x^3 - 3x + 7 over F_10007
G, n = (2, 3), 10193              # base point; the group order n is prime

def add(P, Q):                    # affine addition; None is the point at infinity
    if P is None: return Q
    if Q is None: return P
    (x1, y1), (x2, y2) = P, Q
    if x1 == x2 and (y1 + y2) % p == 0: return None
    lam = (3*x1*x1 + a) * pow(2*y1, -1, p) if P == Q else (y2 - y1) * pow(x2 - x1, -1, p)
    x3 = (lam*lam - x1 - x2) % p
    return x3, (lam*(x1 - x3) - y1) % p

def mul(k, P):
    R = None
    for bit in bin(k)[2:]:
        R = add(R, R)
        if bit == "1": R = add(R, P)
    return R

def rho(Q, rng, r=16, theta=8):   # r-adding walk, distinguished points: x % theta == 0
    coef = [(rng.randrange(n), rng.randrange(n)) for _ in range(r)]
    M = [(u, v, add(mul(u, G), mul(v, Q))) for u, v in coef]
    table, steps = {}, 0
    while True:                   # each pass is one walk (one "processor")
        u, v = rng.randrange(n), rng.randrange(n)
        R = add(mul(u, G), mul(v, Q))
        for _ in range(20 * theta):               # give up on a walk that is too long
            if R is not None and R[0] % theta == 0: break
            uj, vj, Mj = M[(R[0] if R else 0) % r]
            R, u, v, steps = add(R, Mj), (u + uj) % n, (v + vj) % n, steps + 1
        else: continue
        if R in table and (table[R][1] - v) % n:  # two walks reached the same point
            u2, v2 = table[R]
            return (u - u2) * pow(v2 - v, -1, n) % n, steps
        table[R] = (u, v)

rng = random.Random(2026)
runs = [rho(mul(k, G), rng) + (k,) for k in (rng.randrange(1, n) for _ in range(500))]
print(all(found == k for found, _, k in runs),
      sum(s for _, s, _ in runs) / len(runs), round(math.sqrt(math.pi * n / 2), 1))
```

```console
$ python3 rho.py
True 141.728 126.5
```

All $500$ logarithms are found, after $142$ steps on average against $\sqrt{\pi n/2} = 126.5$. The excess is mostly the $1/\theta = 8$ steps from a collision to the next distinguished point, with a little more from abandoned walks and from a 16-branch walk not being perfectly random. Exhaustive search would average about $5000$ steps. The walks ran one after another here, but nothing connects them except the table, so they could equally run on separate machines.
:::
:::

Two refinements matter in practice. Edlyn Teske showed (2001) that adding walks with about $20$ branches behave much more like random functions than the original three-way rule. And because $-R = (x, -y)$ is free to compute, the walk can be defined on the pairs $\{R, -R\}$ instead of on points — the **negation map**. The search space halves to $n/2$ classes, and the expected work falls by a factor $\sqrt 2$, to about $\sqrt{\pi n/4} \approx 0.886\sqrt n$ additions. The walk then tends to fall into tiny "fruitless" cycles such as $R \to -R - M \to R$, which must be detected and escaped; done carefully, most of the $\sqrt 2$ survives. Curves with extra efficiently computable symmetries, such as Koblitz curves, give correspondingly larger constant-factor savings. None of these changes the exponent.

## Kangaroos for an interval

Sometimes the attacker knows more: that $k$ lies in an interval $[a, b]$ of width $w = b - a$ much smaller than $n$, because a key was generated with too few random bits, or part of it has leaked. Baby-step giant-step adapts at once ($2\sqrt w$ operations, $\sqrt w$ memory). Pollard's **kangaroo** (or lambda) method does it with almost no memory.

::: algorithm Pollard's kangaroo method {#alg-kangaroo}
Fix jump sizes $s(R)$ depending on the point $R$, with mean about $\sqrt w / 2$, so that a jump is $R \mapsto R + s(R)\,G$.

1. The **tame** kangaroo starts at $T = bG$ and makes $N$ jumps, adding up the distance $d_T$ it has travelled. Its final position, $(b + d_T)G$, is the **trap**.
2. The **wild** kangaroo starts at $Q = kG$ and jumps by the same rule, adding up its distance $d_W$. If it reaches the trap, then $k + d_W = b + d_T$ and $k = b + d_T - d_W$. If $d_W$ exceeds $w + d_T$ it has passed the trap: start again with different jump sizes.
:::

Both kangaroos move forwards along the same number line of logarithms, and the jump depends only on the current point. So if the wild kangaroo ever lands on a point of the tame one's path, it follows that path to the trap; the two paths join like the strokes of a $\lambda$. With well-chosen parameters the expected cost is about $2\sqrt w$ group operations, and the method parallelises with distinguished points just as rho does.

::: example A kangaroo hunt {#ex-kangaroo}
On $W$, suppose it is known that $80 \le k \le 100$ for $Q = (12, 70)$. Use jumps $s(R) = 2^{x \bmod 3} \in \{1, 2, 4\}$ and $N = 5$ tame jumps.
::: solution
*Tame.* From $100G = (92, 46)$ ($92 \bmod 3 = 2$, jump $4$): $(19, 88)$ at distance $4$, then $(7, 50)$ at $6$, $(96, 38)$ at $8$, $(6, 78)$ at $9$, and $(97, 69)$ at $10$. The trap is $(97, 69) = 110G$, with $d_T = 10$.

*Wild.* From $Q = (12, 70)$: $(78, 92)$ at distance $1$, $(17, 6)$ at $2$, $(60, 87)$ at $6$, $(42, 34)$ at $7$, $(22, 20)$ at $8$, $(67, 69)$ at $10$, $(24, 45)$ at $12$, and then $(92, 46)$ at $13$ — the tame kangaroo's starting point. From here the wild one repeats the tame path, reaching the trap $(97, 69)$ at $d_W = 13 + 10 = 23$.

So $k = 100 + 10 - 23 = 87$. An interval this short is too small to show a saving ($5 + 13$ jumps for $21$ candidates); the gain appears as $w$ grows ([[#exr-kangaroo]]).
:::
:::

The defence is to leave no interval to hunt in: private keys and nonces must be uniform over the *whole* range $[1, n - 1]$. A 256-bit key whose top $192$ bits are zero, or known, lies in an interval of width $2^{64}$ and falls to about $2^{33}$ operations; [[applied-cryptography/randomness]] and [[applied-cryptography/signature-failures]] describe how such things happen.

## The square-root barrier is real: a lower bound

Could a cleverer generic algorithm beat $\sqrt n$? To make the question precise, model a **generic algorithm** as one that never sees group elements, only meaningless labels for them.

::: definition Generic group model {#def-generic}
Let $p$ be prime and $\sigma\colon \Z_p \to S$ a uniformly random injective map into a set $S$ of bit strings; $\sigma(a)$ is the **label** of the group element $aG$. A generic algorithm is given $\sigma(1)$ and $\sigma(x)$ for a uniform secret $x \in \Z_p$, and may query an oracle that, given two labels $\sigma(a)$ and $\sigma(b)$ it already holds and a sign, returns $\sigma(a \pm b)$. Its cost is the number $m$ of queries.
:::

Baby-step giant-step, Pohlig–Hellman, rho and the kangaroo are all generic: they add points and compare them for equality, nothing else.

::: theorem Generic lower bound (Nechaev 1994, Shoup 1997) {#thm-shoup}
A generic algorithm that makes at most $m$ oracle queries in a group of prime order $p$ outputs the discrete logarithm $x$ with probability at most
$$
\frac{1}{p}\binom{m + 2}{2} + \frac 1p = O\Big(\frac{m^2}{p}\Big).
$$
So success with constant probability requires $m = \Omega(\sqrt p)$ group operations.
:::

::: proof
(Sketch.) Every label the algorithm holds is $\sigma$ of a known linear expression in the unknown: it starts with the polynomials $F_1 = 1$ and $F_2 = X$ in $\Z_p[X]$, and a query on the labels of $F_i, F_j$ produces the label of $F_i \pm F_j$. After $m$ queries it holds at most $m + 2$ polynomials of degree at most $1$, standing for the elements $F_i(x)$.

Replace the real oracle by a simulator that has not chosen $x$ at all: it works with the polynomials themselves, giving two of them the same label exactly when they are *identical as polynomials*, and a fresh random label otherwise. The simulation differs from the real game only if, for the real $x$, two distinct polynomials collide: $F_i(x) = F_j(x)$ with $F_i \ne F_j$. But $F_i - F_j$ is a non-zero polynomial of degree at most $1$ and has at most one root, so for a uniform $x$ each pair collides with probability at most $1/p$. There are at most $\binom{m+2}{2}$ pairs, so the two games differ with probability at most $\binom{m+2}{2}/p$.

In the simulated game the labels are independent of $x$, which can be chosen after the algorithm has produced its output; the output is then correct with probability $1/p$. Adding the two bounds gives the claim.
:::

The proof says something intuitive: random labels carry no information, so a generic algorithm learns about $x$ only when two of its points *coincide*, and with $m$ points there are only about $m^2/2$ chances for that. Combined with [[#thm-ph]], a group whose order has largest prime factor $p$ has generic security $\Theta(\sqrt p)$: rho is optimal up to a constant.

::: warning What the lower bound does not say
[[#thm-shoup]] is a statement about algorithms that ignore how group elements are represented. It does not say that the discrete-logarithm problem in any actual group is hard. In $\Z_p^*$, elements are integers that can be factored into small primes, and index calculus exploits this to run in subexponential time ([[cryptography/number-theory]]). For some elliptic curves the coordinates give a way in as well ([[applied-cryptography/special-curve-attacks]]). And a quantum computer running Shor's algorithm is not a generic classical algorithm ([[cryptography/post-quantum]]). The belief that a well-chosen curve is "as hard as a generic group" is an assumption supported by decades of failed attempts, not a theorem.
:::

## Many targets, precomputation and records

Two variations change the constants enough to matter when parameters are chosen.

**Many targets.** If $L$ public keys in the same group are attacked together, the distinguished points collected for one help with the others. Kuhn and Struik (2001) showed that all $L$ logarithms can be found in about $\sqrt{2nL}$ operations in total (for $L$ not too large) rather than $L\sqrt{\pi n/2}$: the average cost per key falls like $1/\sqrt L$.

**Precomputation.** An attacker who expects to face many keys on one standard curve can prepare a table of $T$ distinguished points with known logarithms, at a one-time cost of about $\sqrt{nT}$ operations; afterwards each logarithm costs about $\sqrt{n/T}$. With $T = n^{1/3}$ the preparation is $n^{2/3}$ and each key then costs $n^{1/3}$. For a 256-bit group that preparation is about $2^{171}$ operations, far beyond any attacker, but for smaller groups it is a reason not to cut margins finely. The same economics — prepare once per group, then break individual keys cheaply — applies, with index calculus in place of rho, to finite-field Diffie–Hellman with a widely shared prime ([[applied-cryptography/security-levels]]).

**What has been done.** The published record for a prime-field curve was set in July 2009, when Joppe Bos, Marcelo Kaihara, Thorsten Kleinjung, Arjen Lenstra and Peter Montgomery solved an ECDLP on the 112-bit curve secp112r1 using parallel rho with distinguished points on a cluster of some 200 PlayStation 3 game consoles, over about six months. Earlier milestones were the Certicom challenge curves over 109-bit fields, solved in 2002 (prime field) and 2004 (binary field) by distributed volunteer efforts, and later computations on FPGA clusters reached binary-curve groups of roughly 113 to 118 bits around 2014–2016. As far as the published record known to us goes, no ECDLP in a group of 130 bits or more had been solved by generic methods at the time of writing.

::: example From the record to a real curve {#ex-scale}
The 2009 computation attacked a group of about $2^{112}$ elements. By what factor is P-256, whose group order is about $2^{256}$, harder for the same algorithm? What about a 160-bit curve?
::: solution
Rho costs about $\sqrt{\pi n/4}$ additions with the negation map, so the ratio of costs is $\sqrt{2^{256}/2^{112}} = 2^{72}$, ignoring that each addition on a longer field is also several times slower. Half a year on 200 consoles is at most $100$ console-years; the same method on a 256-bit curve would take about $100 \cdot 2^{72} \approx 5 \times 10^{23}$ console-years. A 160-bit curve is $2^{24} \approx 1.7 \times 10^7$ times harder than the record: about $2 \times 10^9$ console-years of 2009, which is why 160-bit curves, once standard, are no longer considered adequate against large adversaries, while 256 bits leaves an enormous margin against *generic* attacks.
:::
:::

That margin is what a curve offers if nothing better than rho exists for it. Whether something better exists for a particular curve is the subject of the next chapter, and what to make of a warning about a curve that comes without a published attack is examined in [[applied-cryptography/p256-2026]].

::: history
Daniel Shanks described baby-step giant-step around 1971, in work on class groups. Stephen Pohlig and Martin Hellman published their reduction in 1978 (it was found independently by Roland Silver), and in the same year John Pollard introduced both the rho and the kangaroo methods for "index computation", adapting the rho method he had invented for factoring in 1975. Robert Floyd's cycle-finding idea is from the late 1960s, and distinguished points were suggested by Ronald Rivest in the early 1980s for another purpose. Van Oorschot and Wiener's parallel collision search appeared in 1994, with the journal version in 1999. V. I. Nechaev proved a square-root lower bound for generic algorithms in 1994, and Victor Shoup gave the formulation and proof used here in 1997.
:::

## Where this leads

[[applied-cryptography/special-curve-attacks]] turns to the non-generic attacks: curves on which pairings, $p$-adic lifts or Weil descent beat the square root, and inputs that push a computation into a small group where Pohlig–Hellman applies. [[applied-cryptography/security-levels]] converts operation counts like those of this chapter into "bits of security" and compares them with factoring. [[applied-cryptography/signature-failures]] shows that a few leaked nonce bits reduce a signature key to a lattice problem, a far more effective use of partial information than the kangaroo.

::: summary
- **Baby-step giant-step** ([[#alg-bsgs]]) finds a discrete logarithm in $2\sqrt n$ operations but needs $\sqrt n$ memory.
- **Pohlig–Hellman** ([[#thm-ph]]) reduces a group of composite order to its prime-order subgroups: only the **largest prime factor** of the order gives security.
- **Pollard's rho** ([[#alg-rho]]) needs negligible memory and about $\sqrt{\pi n/2}$ steps, by the birthday bound ([[#thm-birthday]]); the **negation map** saves a factor $\sqrt 2$.
- **Distinguished points** make the search parallel with linear speed-up; this is how all record computations work.
- **Kangaroos** ([[#alg-kangaroo]]) find a logarithm known to lie in an interval of width $w$ in about $2\sqrt w$ steps, so secrets must be uniform over the whole range.
- In the **generic group model** no algorithm does better than $\Omega(\sqrt p)$ ([[#thm-shoup]]); this is a statement about generic algorithms, not about any actual group.
- The published prime-field record is **112 bits** (2009); a 256-bit curve is $2^{72}$ times harder for the same method.
:::

## Exercises

::: exercise Reading the tables {level=1 check="76"}
Using the baby steps and giant steps of [[#ex-bsgs-curve]], find the discrete logarithm of the point $(57, 7)$ on $W$. (Enter it.)
::: solution
$(57, 7) = Q - 11G$ is the giant step $i = 1$, so its logarithm is $87 - 11 = 76$. (Running the algorithm from $(57, 7)$ reaches $(31, 7) = 10G$ after six giant steps: $6 \cdot 11 + 10 = 76$.)
:::
:::

::: exercise Recombining residues {#exr-crt level=1 check="94"}
On $E'$ of [[#ex-ph]], another target gives $k \equiv 1 \pmod 3$, $k \equiv 4 \pmod 5$ and $k \equiv 3 \pmod 7$. Find $k$ modulo $105$. (Enter it.)
::: solution
Numbers that are $3 \bmod 7$ and $4 \bmod 5$: $24, 59, 94$; of these $94 = 3 \cdot 31 + 1$ is $1 \bmod 3$. So $k = 94$.
:::
:::

::: exercise The size of the square root {level=1 check="128"}
For a group of prime order $n \approx 2^{256}$, compute $\log_2\sqrt{\pi n/2}$. (Enter it to the nearest integer.)
::: solution
$\log_2 \sqrt{\pi n/2} = 128 + \tfrac12\log_2(\pi/2) = 128 + 0.33 = 128.3$, so about $2^{128}$ steps; the negation map lowers this to $2^{127.8}$. The constants are worth a fraction of a bit: the security level is half the bit length of $n$.
:::
:::

::: exercise From a collision to a key {level=2 check="80"}
A rho walk on $W$ for some target $Q'$ finds $40G + 3Q' = 9G + 50Q'$. Find the logarithm of $Q'$, given $47^{-1} \equiv 101 \pmod{113}$. (Enter it.)
::: solution
$31G = 47Q'$, so $k = 31 \cdot 47^{-1} = 31 \cdot 101 = 3131 = 27 \cdot 113 + 80 \equiv 80 \pmod{113}$.
:::
:::

::: exercise Pohlig–Hellman in a group of order 16 {level=2 check="11"}
In $\Z_{17}^*$, $g = 3$ has order $16 = 2^4$. Find $x$ with $3^x \equiv 7$ one binary digit at a time, as in the proof of [[#thm-ph]]. (Enter $x$.) Use $3^{-1} \equiv 6$.
::: solution
Write $x = x_0 + 2x_1 + 4x_2 + 8x_3$; the subgroup of order $2$ is $\{1, -1\}$. $7^8 \equiv -1$, so $x_0 = 1$. Remove it: $h_1 = 7 \cdot 3^{-1} = 42 \equiv 8$, and $8^4 \equiv -1$, so $x_1 = 1$. Remove it: $h_2 = 8 \cdot 3^{-2} = 8 \cdot 36 \equiv 16$, and $16^2 \equiv 1$, so $x_2 = 0$. Finally $16^1 \equiv -1$, so $x_3 = 1$. Hence $x = 1 + 2 + 8 = 11$. Four one-bit questions replaced a search among $16$ exponents: a group of order $2^e$ offers no security at all.
:::
:::

::: exercise Why independent walks are wasteful {level=2}
Explain why running $m$ independent copies of rho, each with its own function and waiting for its own cycle, gives a speed-up of only about $\sqrt m$, whereas distinguished points give $m$.
::: solution
By [[#thm-birthday]] one walk of length $j$ has succeeded with probability about $1 - e^{-j^2/2n}$. For $m$ independent walks, all fail with probability $e^{-mj^2/2n}$, the same as one walk of length $j\sqrt m$: the elapsed time falls only by $\sqrt m$. Collisions are between *pairs* of points, and independent walks waste every pair made of points from different walks. With a common function and a shared table of distinguished points, all $mj$ points form one sample with about $(mj)^2/2$ useful pairs, so a collision arrives after about $\sqrt{\pi n/2}$ steps in total and the elapsed time falls by $m$.
:::
:::

::: exercise A rigorous birthday estimate {level=3}
With $T$ as in [[#thm-birthday]], prove that $\Prob[T \ge j] \le e^{-j(j-1)/2n}$ for every $j \ge 1$, and deduce $\E[T] \le \sqrt{\pi n/2} + 1$.
::: solution
Since $1 - x \le e^{-x}$ for all real $x$, $\Prob[T \ge j] = \prod_{i=1}^{j-1}(1 - i/n) \le \exp(-\sum_{i=1}^{j-1} i/n) = e^{-j(j-1)/2n}$. As $j(j - 1) \ge (j - 1)^2$,
$$
\E[T] = \sum_{j \ge 1}\Prob[T \ge j] \le \sum_{j \ge 1} e^{-(j-1)^2/2n} = 1 + \sum_{i \ge 1} e^{-i^2/2n} \le 1 + \int_0^\infty e^{-x^2/2n}\,\mathrm dx = 1 + \sqrt{\pi n/2},
$$
because $e^{-x^2/2n}$ is decreasing, so each term $e^{-i^2/2n}$ is at most the integral over $[i - 1, i]$.
:::
:::

::: exercise Implement the kangaroo method {#exr-kangaroo level=3}
With `add`, `mul`, `G` and `random` from [[#ex-dp]], implement [[#alg-kangaroo]] with jump sizes that are powers of two, and measure it on the interval $4000 \le k \le 5000$.
::: solution
```python
def kangaroo(Q, lo, hi, rng):          # finds k with Q = kG, given lo <= k <= hi
    w, r = hi - lo, 1
    while (2**r - 1) / r < w**0.5 / 2: r += 1      # jumps 1, 2, ..., 2^(r-1): mean about sqrt(w)/2
    J = [(2**j, mul(2**j, G)) for j in range(r)]
    salt = rng.randrange(r)
    jump = lambda R: J[((R[0] if R else 0) + salt) % r]
    T, dT, steps = mul(hi, G), 0, 0
    for _ in range(2 * int(w**0.5)):               # the tame kangaroo sets a trap
        d, M = jump(T); T, dT, steps = add(T, M), dT + d, steps + 1
    W, dW = Q, 0
    while dW <= w + dT:                            # the wild kangaroo
        if W == T: return hi + dT - dW, steps
        d, M = jump(W); W, dW, steps = add(W, M), dW + d, steps + 1
    return None, steps                             # missed the trap: retry with other jumps

rng = random.Random(7)
lo, hi = 4000, 5000
res = [(k, kangaroo(mul(k, G), lo, hi, rng)) for k in (rng.randrange(lo, hi + 1) for _ in range(300))]
print(sum(f == k for k, (f, s) in res), sum(f is None for k, (f, s) in res),
      round(sum(s for k, (f, s) in res) / len(res), 1))
```

```console
$ python3 kangaroo.py
296 4 156.6
```

Of $300$ random keys, $296$ are found at the first attempt and $4$ hunts miss the trap (they would be repeated with a different `salt`); the average is $157$ jumps, against about $500$ for a search through the interval. This simple version costs about $5\sqrt w$; tuned versions with distinguished points approach $2\sqrt w$. The memory used is one point.
:::
:::

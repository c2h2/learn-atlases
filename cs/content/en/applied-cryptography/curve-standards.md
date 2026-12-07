Two programs that want to agree on a key by elliptic-curve Diffie–Hellman must first agree on a curve. They do not negotiate its equation. One of them sends a number, such as `0x0017` in TLS, which means "the curve everybody calls secp256r1", and both look the equation up in a table compiled into their libraries. A handful of such tables, written between 1999 and 2016, define the curves behind most deployed public-key cryptography. Someone chose every number in them, and a user is entitled to ask who chose, how, and what stopped the chooser from picking a curve that only they know how to attack.

This chapter is about that question. We work through the way the NIST curve P-256 was generated and examine what its "verifiably random" generation proves and leaves open. We then tell the story of the seeds behind the NIST curves, whose origin was undocumented for a quarter of a century and was traced in October 2026, and compare the other families in use. The arithmetic is assumed from [[applied-cryptography/elliptic-curve-arithmetic]]; the attacks that the selection criteria exclude are explained in [[applied-cryptography/generic-discrete-log]] and [[applied-cryptography/special-curve-attacks]]. All programs here are toy illustrations for the reader's own machine; real code should take its curves from a vetted library.

## What a standard fixes

::: definition Domain parameters {#def-domain}
The **domain parameters** of an elliptic-curve system over a prime field are a tuple $(p, a, b, G, n, h)$, where

- $p$ is a prime, defining the field $\F_p$;
- $a, b \in \F_p$ define the curve $E\colon y^2 = x^3 + ax + b$ with $4a^3 + 27b^2 \ne 0$;
- $G \in E(\F_p)$ is the **base point**;
- $n$ is the order of $G$, a prime;
- $h = \#E(\F_p)/n$ is the **cofactor**.

A standard may add a **seed** from which some of the parameters were derived. For curves given in Montgomery or Edwards form the pair $(a, b)$ is replaced by the coefficients of that form.
:::

A private key is an integer $d$ with $1 \le d < n$ and the public key is $Q = dG$. Everything else is shared by all users. Review and constant-time engineering can therefore be concentrated on a few curves, and a flaw in one of them is a flaw for everyone at once.

**NIST** published fifteen curves in FIPS 186-2 (2000): five over prime fields (P-192, P-224, P-256, P-384, P-521), and ten over binary fields. The curves came from the NSA, and several had appeared in the banking standard ANSI X9.62. The current documents are FIPS 186-5 and SP 800-186, both of February 2023, which keep P-256, P-384 and P-521, add Curve25519 and Curve448 with the signature scheme EdDSA, and deprecate the binary curves. **SECG**, an industry consortium led by Certicom, published SEC 2 (2000), the source of the names `secp256r1` (the same curve as P-256, which ANSI calls `prime256v1`) and `secp256k1`. The **IETF**, advised by its research group CFRG, published RFC 7748 (2016) for the Diffie–Hellman functions X25519 and X448 and RFC 8032 (2017) for EdDSA.

## How P-256 is defined

P-256 is the curve $y^2 = x^3 - 3x + b$ over $\F_p$ with

$$
p = 2^{256} - 2^{224} + 2^{192} + 2^{96} - 1 ,
$$

and with $b$, $G$ and $n$ given in the standard as 256-bit constants. The cofactor is $h = 1$: the number of points $n$ is itself prime. Each of these choices has a reason.

### The prime

Field multiplication dominates the cost of every point operation, and a large part of it is the reduction of a double-length product modulo $p$. For a general prime this needs a Montgomery or Barrett reduction. For a prime of special form it needs only additions.

::: definition Solinas prime {#def-solinas}
A **Solinas prime**, or **generalised Mersenne prime**, is a prime of the form $p = f(2^w)$, where $f$ is a polynomial of low degree with a few coefficients, all in $\set{-1, 0, 1}$, and $w$ is a multiple of the word size of the target machines.
:::

The name is that of Jerome Solinas of the NSA, who described the family in 1999. The five NIST primes are of this kind: $2^{192} - 2^{64} - 1$, $2^{224} - 2^{96} + 1$, the prime of P-256 above (with $w = 32$), $2^{384} - 2^{128} - 2^{96} + 2^{32} - 1$, and the Mersenne prime $2^{521} - 1$. The equation $p = f(2^w)$ gives a congruence that rewrites the high words of a number in terms of low ones.

::: proposition Reduction modulo the P-192 prime {#prop-p192}
Let $p = 2^{192} - 2^{64} - 1$ and let $c = \sum_{i=0}^{5} c_i 2^{64i}$ with $0 \le c_i < 2^{64}$. Write $(u_2, u_1, u_0)$ for $u_2 2^{128} + u_1 2^{64} + u_0$. Then
$$
c \equiv (c_2, c_1, c_0) + (0, c_3, c_3) + (c_4, c_4, 0) + (c_5, c_5, c_5) \pmod p .
$$
:::

::: proof
Put $T = 2^{64}$, so that $p = T^3 - T - 1$ and $T^3 \equiv T + 1 \pmod p$. Multiplying by $T$ repeatedly, $T^4 \equiv T^2 + T$ and $T^5 \equiv T^3 + T^2 \equiv T^2 + T + 1$. Substituting into $c = c_5T^5 + c_4T^4 + c_3T^3 + c_2T^2 + c_1T + c_0$ and collecting the coefficients of $T^2$, $T$ and $1$ gives
$$
c \equiv (c_2 + c_4 + c_5)T^2 + (c_1 + c_3 + c_4 + c_5)T + (c_0 + c_3 + c_5) ,
$$
which is the sum of the four three-word numbers in the statement.
:::

The sum is below $4 \cdot 2^{192}$, so at most three subtractions of $p$ finish the job, with no multiplication or division (and, in real code, without a data-dependent loop: [[applied-cryptography/side-channels]]).

The P-256 prime works in the same way with $T = 2^{32}$ and the congruence $T^8 \equiv T^7 - T^6 - T^3 + 1$; because its polynomial has more terms and mixed signs, the reduction adds and subtracts nine eight-word numbers. [[#exr-solinas]] does a small case by hand.

Might a structured prime help an attacker? For discrete logarithms in the multiplicative group of $\F_p$ it does, because the number field sieve runs faster for primes of special form. No comparable effect is known for the elliptic-curve group over $\F_p$, where the best published algorithms do not look at the form of $p$ at all ([[applied-cryptography/generic-discrete-log]]).

### The coefficient a = −3 and the cofactor

With $a = -3$ the expression $3x^2 + a$ in the doubling formula factorises in Jacobian coordinates as $3(X - Z^2)(X + Z^2)$, which saves field operations in every doubling ([[applied-cryptography/elliptic-curve-arithmetic]]). Little is lost: a large fraction of all curves over $\F_p$ are isomorphic to one with $a = -3$.

The requirement $h = 1$ means that every point other than $\mathcal O$ has the large prime order $n$, so there are no small subgroups for an attacker to use. It also excludes the Montgomery and Edwards forms, whose orders are divisible by $4$.

### The coefficient b: a hash of a seed

That leaves $b$, which determines the curve. A coefficient chosen freely by an intelligence agency invites the suspicion that it was chosen to be weak. The answer adopted in ANSI X9.62 and FIPS 186 was to derive $b$ from the output of a hash function, and to publish the input.

::: algorithm Verifiably random curve over a prime field (ANSI X9.62, FIPS 186) {#alg-vr}
Input: a prime $p$ of $t$ bits; here $a = -3$. Let $s = \lfloor (t - 1)/160 \rfloor$ and $v = t - 160s$.

1. Choose a 160-bit string $\mathit{seed}$, and let $z$ be the integer it represents.
2. Compute $W_0$: the $v$ rightmost bits of $\text{SHA-1}(\mathit{seed})$, with the leftmost of them set to $0$.
3. For $i = 1, \dots, s$ compute $W_i = \text{SHA-1}\big((z + i) \bmod 2^{160}\big)$, the argument written as a 160-bit string.
4. Let $r$ be the integer with binary representation $W_0 \,\|\, W_1 \,\|\, \cdots \,\|\, W_s$. It has at most $t - 1$ bits, so $r < p$.
5. If $r = 0$ or $4r + 27 \equiv 0 \pmod p$, go to step 1.
6. Find $b$ with $r\,b^2 \equiv a^3 = -27 \pmod p$. If $-27/r$ is not a square, go to step 1.
7. Compute $N = \#E(\F_p)$ for $E\colon y^2 = x^3 - 3x + b$. If $N$ is not prime, or the curve fails the tests against known attacks ($N \ne p$, and $p^k \not\equiv 1 \pmod N$ for all small $k$), go to step 1.
8. Output $\mathit{seed}$, $b$ and $N$; choose a base point $G$.

To *verify* a published $(\mathit{seed}, b)$, repeat steps 2 to 4 and check that $r\,b^2 \equiv -27 \pmod p$.
:::

The quantity hashed into existence is not $b$ itself but $r = a^3/b^2$, which determines the $j$-invariant of the curve; for $a = -3$ it fixes $b$ up to sign. Step 7 relies on point counting by Schoof's algorithm and its refinements. Its two tests exclude anomalous curves ($N = p$) and curves of small embedding degree, which have efficient special attacks ([[applied-cryptography/special-curve-attacks]]).

::: example Verifying the seed of P-256 {#ex-p256-seed}
The standard gives, for P-256, the seed `c49d3608 86e70493 6a6678e1 139d26b7 819f7e90` and a 256-bit value of $b$. Carry out the verification of [[#alg-vr]].
::: solution
Here $t = 256$, so $s = \lfloor 255/160 \rfloor = 1$ and $v = 256 - 160 = 96$: the value $r$ consists of $95$ bits of one hash followed by all $160$ bits of a second.

```python
import hashlib
p = 2**256 - 2**224 + 2**192 + 2**96 - 1
seed = bytes.fromhex("c49d360886e704936a6678e1139d26b7819f7e90")
b = 0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b

t = p.bit_length()                 # 256
s = (t - 1) // 160                 # 1 extra hash block
v = t - 160 * s                    # 96 bits taken from the first hash
sha = lambda x: int.from_bytes(hashlib.sha1(x).digest(), "big")
z = int.from_bytes(seed, "big")
r = sha(seed) % 2**(v - 1)         # rightmost v bits, top one cleared
for i in range(1, s + 1):
    r = (r << 160) | sha(((z + i) % 2**160).to_bytes(20, "big"))
print(hex(r))
print(r * b * b % p == p - 27)     # r*b^2 = a^3 = -27 (mod p)
```

```console
$ python3 p256_seed.py
0x7efba1662985be9403cb055c75d4f7e0ce8d84a9c5114abcaf3177680104fa0d
True
```

The published $b$ is determined by the published seed, and anyone can check it: that is all that "verifiable" means. The program does not tell us where the twenty bytes of the seed came from.
:::
:::

### A toy curve generated the same way

To run the whole procedure we need a field small enough to count points by trying every $x$. Take the Mersenne prime $p = 2^{13} - 1 = 8191$. It has $t = 13$ bits, so $s = 0$ and $r$ is the $12$ rightmost bits of a single hash. Since $p \equiv 3 \pmod 4$, a square root of a square $u$ is $u^{(p+1)/4}$.

::: example Generating a verifiably random toy curve {#ex-toy-vr}
Run [[#alg-vr]] over $\F_{8191}$ with the seeds $0, 1, 2, \dots$ written as 160-bit strings, and report the curves accepted among the first $400$ seeds.
::: solution
```python
import hashlib
p, a = 8191, -3                          # toy field: 2^13 - 1, with p = 3 (mod 4)
SQ = {x * x % p for x in range(p)}       # the squares of F_p

def is_prime(n):
    return n > 1 and all(n % d for d in range(2, int(n**0.5) + 1))

def order(b):                            # count points by trying every x
    return 1 + sum(2 if (f := (x**3 + a*x + b) % p) in SQ and f else (f == 0)
                   for x in range(p))

def candidate(i):
    seed = i.to_bytes(20, "big")                     # a 160-bit seed
    H = int.from_bytes(hashlib.sha1(seed).digest(), "big")
    r = H % 2**12                                    # 13 rightmost bits, top one cleared
    if r == 0 or (4 * r + 27) % p == 0:
        return None
    b2 = -27 * pow(r, -1, p) % p                     # need r*b^2 = a^3 = -27
    if b2 not in SQ:
        return None
    b = pow(b2, (p + 1) // 4, p)                     # a square root of b2
    n = order(b)
    if not is_prime(n) or n == p:                    # prime order, not anomalous
        return None
    if any(pow(p, k, n) == 1 for k in range(1, 21)): # embedding degree > 20
        return None
    return r, b, n

found = [(i, *c) for i in range(400) if (c := candidate(i))]
print(len(found), found[:3])
```

```console
$ python3 toy_vr.py
15 [(4, 1369, 4885, 8293), (42, 1922, 6934, 8179), (88, 2629, 5452, 8081)]
```

The first accepted seed is $4$: it gives $r = 1369$ and $b = 4885$, and the curve $y^2 = x^3 - 3x + 4885$ over $\F_{8191}$ has $8293$ points, a prime. Check the defining relation by hand: $1369 \cdot 4885^2 \equiv 8164 = 8191 - 27 \pmod{8191}$. The trace of Frobenius is $t = p + 1 - n = -101$, inside Hasse's bound $2\sqrt p \approx 181$.

Only $15$ of $400$ seeds survive; over the first $4000$ seeds, $1917$ fail the square test, $1946$ have an order that is not prime, $4$ have a small embedding degree and $132$ are accepted, about one in thirty. The proportion of prime orders falls roughly like $1/\ln p$, so a search at 256 bits examines hundreds or thousands of seeds.
:::
:::

## What "verifiably random" proves

The verification in [[#ex-p256-seed]] establishes one fact: whoever published the curve did not write down $b$ directly, since obtaining a *particular* $b$ would mean inverting SHA-1. A designer who knew of one specific weak curve could not have steered the procedure to it.

It does not establish that the curve was the first one tried. The designer controls the seed, and step 7 discards most seeds for legitimate reasons. Nothing in the published record distinguishes "the first seed that passed the public tests" from "the first seed that passed the public tests and one private test as well".

::: proposition How many seeds reach a rare class {#prop-seeds}
Suppose a fraction $\varepsilon$ of the curves that pass the public tests have some secret property, and that the hash behaves like a random function. Then among $M$ accepted curves the probability that at least one has the property is $1 - (1 - \varepsilon)^M$, which is at least $1 - e^{-\varepsilon M}$. The expected number of accepted curves examined before the first hit is $1/\varepsilon$.
:::

::: proof
Under the assumption, each accepted curve has the property independently with probability $\varepsilon$. The probability that none of $M$ does is $(1 - \varepsilon)^M \le e^{-\varepsilon M}$, since $1 - \varepsilon \le e^{-\varepsilon}$. The index of the first hit is geometrically distributed with parameter $\varepsilon$, with mean $1/\varepsilon$.
:::

This is the **"million seeds" objection**, put forcefully by Daniel Bernstein and Tanja Lange and others after 2013: a designer who knew a class of weak curves containing one curve in a million could try a million seeds and publish the first that landed in the class, together with a perfectly valid verification.

::: widget plot
f: 1 - exp(-2^(x - d))
x: 0, 60
y: 0, 1.05
sliders: d=20:5:55:1
labels: \text{probability that one of } 2^x \text{ accepted curves is in a class of density } 2^{-d}
caption: [[#prop-seeds]] as a picture: the horizontal axis is $\log_2$ of the number of accepted curves examined, and $d$ sets the density $2^{-d}$ of the secret class. The graph is a sharp threshold at $x = d$. At $d = 20$ a search of $2^{20}$ curves succeeds with probability $1 - 1/e \approx 0.63$. Move $d$ to $50$: the threshold moves to $2^{50}$ curves, out of reach at seconds per point count. The objection is strong exactly when the hypothetical weak class is large.
:::

The toy shows the mechanism. Suppose the designer of [[#ex-toy-vr]] wants a private property that one accepted curve in sixteen has, and take as a visible stand-in "the hexadecimal form of $b$ ends in `D`". Continuing the search, the fifteenth accepted curve, at seed $390$, has $b = 5757 = \texttt{0x167D}$. The designer publishes "seed $390$, $b = 5757$" and every verifier confirms that $b$ follows from the seed. The verification is correct and proves nothing about the property, because it cannot see the seeds that were discarded.

How large could a secret weak class be? The counter-argument, made in detail by Neal Koblitz and Alfred Menezes, is that the objection needs a class that is at once large enough to be hit by a feasible search, unknown to the public then, and still undiscovered after decades in which researchers found the other special classes within a few years of looking. A weakness of *every* curve would not be a matter of seed selection at all. Most cryptographers find such a class implausible; none can prove its absence.

The objection has a constructive form. In 2014 Bernstein, Chou, Chuengsatiansup, Hülsing, Lambooij, Lange, Niederhagen and van Vredendaal published "How to manipulate curve standards: a white paper for the black hat", known as the **BADA55** paper. They generated curves by procedures in the style of the existing standards, each with a plausible justification, whose constants contain the hexadecimal string `BADA55`. The demonstration covered "nothing up my sleeve" seeds taken from constants such as $\pi$ and $e$ as well: the freedom then lies in which constant, which hash, which encoding and which order of operations.

::: definition Rigidity {#def-rigid}
A curve-generation procedure is **rigid** to the extent that the published design criteria determine the curve, leaving the designer no choices that could be used to search. A **nothing-up-my-sleeve number** is a constant whose origin is so simple that it is implausible that it was selected for a hidden purpose.
:::

Rigidity is a matter of degree: even for "the smallest parameter satisfying these public conditions", freedom remains in the list of conditions.

::: quiz
A standard publishes a curve with a seed and a hash-based derivation of $b$ that anyone can check. Which statement does the check justify?

- [ ] The curve was the first one the designers tried.
- [ ] The curve has no weakness known to the designers.
- [x] The designers did not choose the value of $b$ freely; they could only choose among the curves that seeds lead to.
- [ ] The seed was generated by a secure random number generator.
::: solution
The hash prevents aiming at a particular $b$. It says nothing about how many seeds were tried, why this one was kept, or how the seed was produced. By [[#prop-seeds]], selecting among seeds reaches any class of curves of density $2^{-k}$ after about $2^k$ accepted curves.
:::
:::

## The seeds of the NIST curves

### A riddle from 2000

The standards say nothing about how the seeds of the NIST curves were produced. After the Dual_EC_DRBG affair of 2013 ([[applied-cryptography/randomness]]), in which constants supplied by the same agency turned out to matter a great deal, the gap attracted attention. Koblitz and Menezes discussed it in "A Riddle Wrapped in an Enigma" (2016). Jerome Solinas of the NSA reportedly said that the seeds were hashes of humorous phrases. In 2023 Filippo Valsorda organised a bounty for finding the phrases. Solinas died in 2023.

### The explanation published in October 2026

On 16 October 2026 Anthropic's Frontier Red Team published [a post](https://www.anthropic.com/research/ecdsa-curve-origins) reporting a different origin. What follows is taken from that post as summarised for this course, with its own wording in quotation marks; consult the post itself for the details.

- **The finding.** The seeds of P-192, P-224, P-256, P-384 and P-521 were "the output of the C library's `lrand48` random-number generator, seeded with a Unix timestamp". They were not hashes of phrases.
- **How it was found.** According to the post, the finding was made by the language model Claude, which guessed that a weak random-number generator of the 1990s had been used, noticed that the top bit of every 32-bit word was zero in several seeds, and recovered the truncated 48-bit state of the generator by lattice reduction (the LLL algorithm). In the post's words, "Each recovered 48-bit state regenerates all 160 bits of its seed".
- **The search loop.** A loop drew $20$ bytes for each candidate seed, and P-256 needed $1{,}842$ iterations.
- **Binary curves.** The seeds of four binary curves (B-233, B-283, B-409 and B-571) are also explained; their timestamps, when doubled, give 17 April 1998. The seed of B-163 "remains unexplained", and the base points of P-224, P-256, P-384 and P-521 are not explained.
- **The post's assessment.** "This is not a cryptographic break, new attack, or weakness in the ECDSA curves." It adds that "this makes us more confident the curves were chosen without any backdoors or intentional weaknesses", and that "There is no action to be taken". The bounty of 36,864 US dollars was donated to the Internet Security Research Group.

Two comments of our own, which are not claims of the post. First, zero top bits are what one would expect of this generator: `lrand48` returns a non-negative 31-bit value, and such a value stored in a 32-bit word has its top bit clear. Second, the base point is the least worrying parameter to leave unexplained, for the reason proved in [[#exr-basepoint]]: the difficulty of discrete logarithms in a group of prime order does not depend on the generator chosen.

::: warning A seed with a mundane origin is not a weak curve
A timestamp-seeded library generator would be a disaster in key generation ([[applied-cryptography/randomness]]). A curve seed is different in kind. It is public by design, so there is nothing for an attacker to predict, and the security of P-256 rests on the difficulty of discrete logarithms on the curve that the seed leads to, which is the same curve whatever the story of the seed. Knowing how the seed was drawn tells an attacker nothing about anyone's private key. The finding concerns *provenance*, the "how was it chosen" question of this chapter, and the post's own assessment is that it makes deliberate manipulation less likely. It has no connection with the advisories of December 2026 discussed in [[applied-cryptography/p256-2026]].
:::

### Why a truncated generator can be unwound

`lrand48` is a **linear congruential generator** with a 48-bit state:
$$
X_{i+1} = (a X_i + c) \bmod 2^{48}, \qquad a = \texttt{0x5DEECE66D}, \quad c = \texttt{0xB},
$$
and each call returns the top $31$ bits of the new state, $\lfloor X_{i+1} / 2^{17} \rfloor$. The function `srand48` builds the initial state from a 32-bit argument by appending the fixed 16 bits `0x330E`. Hiding the low $17$ bits looks like protection, but the recurrence is linear. Writing each state as (known output) $\cdot\, 2^{17}$ + (unknown below $2^{17}$), consecutive outputs give linear congruences whose unknowns are small integers, and finding small solutions of linear congruences is what lattice reduction does. [[applied-cryptography/randomness]] works this out in two dimensions and [[applied-cryptography/signature-failures]] introduces LLL for more. When whole outputs are available the hidden part is short enough to search directly, as the next example shows; lattices are needed when fewer bits of each output are visible.

::: example Recovering the state of lrand48 {#ex-lrand48}
A program seeds `srand48` and prints three outputs of `lrand48`. Recover the state from the first two and confirm it with the third.
::: solution
The state after the first call is $y_1 \cdot 2^{17} + \ell$ with $0 \le \ell < 2^{17}$. Try all $131\,072$ values of $\ell$ and keep those whose next output is $y_2$.

```python
A, C, MASK = 0x5DEECE66D, 0xB, 2**48 - 1

def srand48(seed):                     # the C library's seeding rule
    return ((seed & 0xFFFFFFFF) << 16) | 0x330E

def step(x):
    return (A * x + C) & MASK

x = srand48(1234567890)                # an arbitrary 32-bit seed
outs = []
for _ in range(3):
    x = step(x)
    outs.append(x >> 17)               # lrand48 returns the top 31 bits
print(outs)

hits = [s for low in range(2**17)
        if step(s := (outs[0] << 17) | low) >> 17 == outs[1]]
print(len(hits), hex(hits[0]))
s = hits[0]
print(step(step(s)) >> 17 == outs[2])          # predicts the third output
prev = (s - C) * pow(A, -1, 2**48) & MASK      # run the generator backwards
print(hex(prev), prev >> 16)
```

```console
$ python3 lrand48_toy.py
[2120065315, 1085175761, 269241159]
1 0xfcbb42465101
True
0x499602d2330e 1234567890
```

The outputs agree with those of the C library for the same seed. Exactly one of the $2^{17}$ candidates is consistent with the second output. Because $a$ is odd it is invertible modulo $2^{48}$, so the generator also runs backwards, and one step back exposes the initial state with its tell-tale `330E` and the 32-bit seed.

This demonstration illustrates the kind of structure the 2026 report describes. It is not a reconstruction of how the NIST seeds were laid out, which the summary we rely on does not specify.
:::
:::

## Other families of curves

### secp256k1

SEC 2 lists, beside the "random" curve `secp256r1`, a **Koblitz curve** `secp256k1`: $y^2 = x^3 + 7$ over $\F_p$ with $p = 2^{256} - 2^{32} - 977$, of prime order. There is no seed. With $a = 0$ the curve has the extra symmetry $(x, y) \mapsto (\beta x, y)$, where $\beta$ is a cube root of unity in $\F_p$; this map is an **endomorphism** that acts on the group as multiplication by a constant $\lambda$. Gallant, Lambert and Vanstone showed in 2001 how to use it to split a scalar multiplication into two of half the length, a substantial saving. The same symmetry speeds up Pollard's rho by a small constant factor, worth less than one bit. Bitcoin adopted secp256k1 in 2009 and many later cryptocurrencies followed; it is rare elsewhere.

### Brainpool

A working group of German industry and government (ECC Brainpool) published curves from $160$ to $512$ bits in 2005; RFC 5639 (2010) made them widely available. Their design answers two complaints about the NIST curves. The seeds are taken from the digits of $\pi$ and $e$, through a documented SHA-1 procedure, and not chosen freely. And the primes are themselves pseudo-random, with no Solinas structure, out of caution about special primes. The price is speed. Brainpool curves are used in German and other European government systems, for example in electronic identity documents.

### Curve25519 and Curve448

Daniel Bernstein's **Curve25519** (2006) started from the implementation and worked back to the curve. It is the Montgomery curve
$$
y^2 = x^3 + 486662\,x^2 + x \quad \text{over } \F_p, \qquad p = 2^{255} - 19 ,
$$
with cofactor $8$ and a subgroup of prime order just above $2^{252}$. Its design goals correspond to failures seen in practice.

- **A ladder.** The Diffie–Hellman function X25519 uses the $x$-only Montgomery ladder, which performs the same operations for every scalar ([[applied-cryptography/side-channels]]).
- **Completeness.** The equivalent twisted Edwards curve, used by the signature scheme **Ed25519** (2011), has an addition law with no exceptional cases.
- **Twist security.** An $x$-only ladder accepts any 32-byte string, including $x$-coordinates that belong to the quadratic twist. The twist of Curve25519 has order $4$ times a prime, so such inputs gain the sender nothing.
- **Rigidity.** The coefficient $486662$ is, in Bernstein's account, the smallest value of $A$ for which $(A - 2)/4$ is an integer and both the curve and its twist have order equal to a small cofactor times a prime, after two smaller candidates were set aside for a stated technical reason.

**Curve448** (Mike Hamburg, 2015) applies the same approach at a higher level, over the prime $2^{448} - 2^{224} - 1$ with cofactor $4$. RFC 7748 specifies both curves for key exchange and RFC 8032 specifies Ed25519 and Ed448.

### National and special-purpose curves

**FRP256v1** was published by the French agency ANSSI in 2011, and **SM2** by the Chinese State Cryptography Administration in 2010. Both are prime-order Weierstrass curves over 256-bit primes (the SM2 prime is a Solinas prime), with the same structure as P-256, and each is required in certain national settings.

**Pairing-friendly curves**, such as the BN and BLS12-381 families, deliberately have a small embedding degree (typically $12$) so that a bilinear pairing into a finite field can be computed, which supports aggregatable signatures and many zero-knowledge proof systems. Their security depends on discrete logarithms in that finite field as well as on the curve, and they are not interchangeable with the curves in this chapter.

## Criteria and comparison

In 2013 Bernstein and Lange published **SafeCurves**, a list of criteria and a table judging the standard curves against them. The criteria fall into two groups.

*ECDLP security.* The cost of Pollard's rho must be high; the curve must not be anomalous or have a small embedding degree; the complex-multiplication discriminant must be large; and the generation must be rigid ([[#def-rigid]]).

*"ECC security"*, meaning security of implementations that a curve makes easy or hard. The curve should support a ladder; its twist should have nearly prime order; it should have complete addition formulas; and its points should be encodable as uniform-looking strings.

::: definition Twist security {#def-twist}
A curve $E$ over $\F_p$ with $N$ points is **twist-secure** if the order $2p + 2 - N$ of its quadratic twist has a large prime factor, comparable in size to that of $N$, so that a point of the twist submitted in place of a point of $E$ reveals little about a secret scalar.
:::

::: example P-256 against the criteria {#ex-criteria}
Using the published $p$ and $n$ of P-256, evaluate the ECDLP criteria and the twist.
::: solution
- $n$ is a 256-bit prime and $h = 1$. Pollard's rho needs about $\sqrt{\pi n/4} \approx 2^{127.8}$ group operations.
- $n \ne p$, so the curve is not anomalous.
- $p^k \not\equiv 1 \pmod n$ for every $k \le 1000$: no small embedding degree.
- The trace is $t = p + 1 - n$, and $t^2 - 4p$ is a negative number of $258$ bits: no small complex-multiplication discriminant in sight.
- The twist has $2p + 2 - n = 3 \cdot 5 \cdot 13 \cdot 179 \cdot q$ points, with $q$ a prime of $241$ bits. The twist is close to prime order, and P-256 is twist-secure.
- Rigidity: $p$ and $a$ are explained; $b$ comes from a seed that was unexplained until 2026.

So P-256 passes every criterion that concerns the hardness of its discrete logarithm. In the SafeCurves table it fails rigidity and the implementation criteria (ladder, completeness, uniform encoding).
:::
:::

The table was influential and remains disputed, for three reasons. It mixes two different things, and "unsafe" in its headline sense often meant "harder to implement safely", not "has a weaker discrete logarithm". Some of its implementation objections have been answered: Renes, Costello and Batina gave complete addition formulas for prime-order Weierstrass curves in 2016. And the curves it favours have a hazard of their own: a cofactor of $8$ means that points of small order exist, protocols that assumed a prime-order group have been broken by them, and the Ristretto construction (RFC 9496, 2023) was devised to build a prime-order group on top of Curve25519. Each family moves risk around: prime-order Weierstrass curves put the burden on implementers of the arithmetic, and cofactor curves put it on designers of protocols.

| Curve | Field prime | Form | Cofactor | Level (bits) | Typical use (as of 2026) |
|---|---|---|---|---|---|
| P-256 (secp256r1) | $2^{256} - 2^{224} + 2^{192} + 2^{96} - 1$ | Weierstrass, $a = -3$, seeded $b$ | $1$ | $128$ | TLS, certificates, passkeys, secure hardware |
| P-384 | $2^{384} - 2^{128} - 2^{96} + 2^{32} - 1$ | as P-256 | $1$ | $192$ | CA keys, government systems |
| P-521 | $2^{521} - 1$ | as P-256 | $1$ | $256$ | rare |
| secp256k1 | $2^{256} - 2^{32} - 977$ | Weierstrass, $y^2 = x^3 + 7$ | $1$ | $128$ | Bitcoin and other blockchains |
| brainpoolP256r1 | pseudo-random, 256 bits | Weierstrass, seeded from $\pi$, $e$ | $1$ | $128$ | European government systems |
| Curve25519 / Ed25519 | $2^{255} - 19$ | Montgomery / twisted Edwards | $8$ | about $126$ | TLS key exchange, SSH, messaging |
| Curve448 / Ed448 | $2^{448} - 2^{224} - 1$ | Montgomery / Edwards | $4$ | $224$ | rare |
| FRP256v1 | pseudo-random, 256 bits | Weierstrass, $a = -3$ | $1$ | $128$ | French government systems |
| SM2 | $2^{256} - 2^{224} - 2^{96} + 2^{64} - 1$ | Weierstrass, $a = -3$ | $1$ | $128$ | Chinese national standards |

"Level" is the generic one: half the bit length of the subgroup order, on the assumption that nothing better than Pollard's rho applies ([[applied-cryptography/security-levels]]). Shares of deployment change and depend on who measures. As of 2026, key exchange on the web is mostly X25519, increasingly inside the hybrid X25519MLKEM768 ([[applied-cryptography/post-quantum-migration]]). Certificates differ, because the rules for publicly trusted certificates admit only the NIST curves and RSA: an analysis by Bitsight of certificate-transparency logs for April and May 2026 found ECDSA P-256 keys in $43.05\%$ of $100$ million certificates and P-384 in $7.48\%$. P-256 is also the curve built into most secure hardware and into WebAuthn. That concentration is the background to [[applied-cryptography/p256-2026]].

::: history
The special attacks that shaped the selection criteria came in the 1990s: the pairing transfer of Menezes, Okamoto and Vanstone (1993) and the anomalous-curve attack of Semaev, Satoh and Araki, and Smart (1998–1999). ANSI X9.62 (1999) defined verifiably random generation; NIST published its curves in 1999 and in FIPS 186-2 (2000), and SECG published SEC 2 in 2000. Brainpool followed in 2005, Curve25519 in 2006 and Ed25519 in 2011. The Dual_EC_DRBG revelations of 2013 turned the provenance of constants into a public question; SafeCurves appeared that year, and the CFRG chose Curve25519 and Curve448 for the IETF (RFC 7748, 2016). FIPS 186-5 admitted the Edwards curves in 2023. The origin of the NIST seeds was reported in October 2026.
:::

## Where this leads

[[applied-cryptography/generic-discrete-log]] derives the square-root cost that the "level" column assumes, and [[applied-cryptography/special-curve-attacks]] explains the attacks behind each exclusion test. [[applied-cryptography/security-levels]] turns attack costs into bit levels. [[applied-cryptography/p256-2026]] is a case study of the most widely deployed curve of this chapter under an unexplained warning, and [[applied-cryptography/cryptographic-agility]] asks how to build systems whose curve can be changed.

::: summary
- A curve standard fixes **domain parameters** $(p, a, b, G, n, h)$ shared by all users ([[#def-domain]]).
- P-256 uses a **Solinas prime** for reduction by additions ([[#prop-p192]]), $a = -3$ for fast doubling, prime order, and a coefficient $b$ derived by SHA-1 from a published seed ([[#alg-vr]], [[#ex-p256-seed]]).
- **Verifiably random** generation proves that $b$ was not chosen directly. It does not prove that the seed was the first tried: a class of density $2^{-k}$ is reached after about $2^k$ accepted curves ([[#prop-seeds]]). **Rigid** procedures ([[#def-rigid]]) reduce that freedom; the BADA55 paper shows how much can remain.
- The seeds of the NIST prime curves were reported in October 2026 to be outputs of `lrand48` seeded with a timestamp. The report states that this is not a weakness: a curve seed is public, and the curve is unchanged.
- A truncated linear congruential generator leaks its state ([[#ex-lrand48]]).
- secp256k1, Brainpool, Curve25519 and Curve448 make different trade-offs between speed, rigidity, prime order and ease of safe implementation; the **SafeCurves** criteria separate ECDLP security from implementation security, and P-256 passes the former ([[#ex-criteria]]).
:::

## Exercises

::: exercise Hash blocks for P-384 {level=1 check="3"}
In [[#alg-vr]] for the 384-bit prime of P-384, compute $s$ and $v$. How many SHA-1 computations produce $r$? (Enter the number of SHA-1 computations.)
::: solution
$t = 384$, so $s = \lfloor 383/160 \rfloor = 2$ and $v = 384 - 320 = 64$. The value $r$ is $63$ bits of $\text{SHA-1}(\mathit{seed})$ followed by two full hashes, of $z + 1$ and $z + 2$: three computations, giving $63 + 320 = 383$ bits.
:::
:::

::: exercise A Solinas prime by hand {#exr-solinas level=1 check="49"}
The number $239 = 2^8 - 2^4 - 1$ is prime. Use the congruence $2^8 \equiv 2^4 + 1 = 17 \pmod{239}$ to reduce $50\,000$ modulo $239$ without dividing by $239$. (Enter the residue.)
::: solution
Split at $2^8$ and replace the high part by $17$ times itself. $50\,000 = 195 \cdot 256 + 80 \equiv 195 \cdot 17 + 80 = 3395$. Again: $3395 = 13 \cdot 256 + 67 \equiv 13 \cdot 17 + 67 = 288$. Again: $288 = 1 \cdot 256 + 32 \equiv 17 + 32 = 49$. Since $49 < 239$ we are done, and indeed $50\,000 = 209 \cdot 239 + 49$.
:::
:::

::: exercise The twist of the toy curve {level=1 check="8091"}
The toy curve of [[#ex-toy-vr]] over $\F_{8191}$ has $8293$ points. How many points has its quadratic twist, and is the curve twist-secure in the sense of [[#def-twist]]? (Enter the number of points of the twist.)
::: solution
$2p + 2 - N = 16\,384 - 8293 = 8091 = 3^2 \cdot 29 \cdot 31$. The largest prime factor is $31$, so the twist consists entirely of points of small order, and the curve is not twist-secure: an $x$-only implementation that accepted twist points would let a sender learn a secret scalar modulo $9$, $29$ and $31$ ([[applied-cryptography/special-curve-attacks]]). [[#alg-vr]] does not test the twist.
:::
:::

::: exercise The cost of a search {level=2 check="30"}
Suppose that at some field size one seed in $800$ passes the public tests, and that a hypothetical secret class contains a fraction $2^{-20}$ of the curves that pass. How many seeds must a manipulating designer expect to hash? (Enter $\log_2$ of the expected number, rounded to the nearest integer.)
::: solution
By [[#prop-seeds]] the designer expects to examine $2^{20}$ accepted curves, and each accepted curve costs $800$ seeds on average: $800 \cdot 2^{20} \approx 8.4 \times 10^8 \approx 2^{29.6}$, so the answer is $30$. Half fail the square test at once. Such a computation was feasible in the late 1990s, which is why the argument turns on whether a class of that density could have stayed undiscovered.
:::
:::

::: exercise How much does one output hide? {level=2 check="131072"}
A single output of `lrand48` is known. How many 48-bit states are consistent with it? After a second consecutive output is known, how many are expected to remain? (Enter the first number.)
::: solution
One output fixes the top $31$ bits of the state and leaves the low $17$ free: $2^{17} = 131\,072$ states. Each wrong candidate produces the right second output with probability $2^{-31}$, so about $2^{17} \cdot 2^{-31} = 2^{-14}$ wrong candidates survive: the state is almost always unique, as in [[#ex-lrand48]]. A state that came from `srand48` with a timestamp is weaker still: a year contains fewer than $2^{25}$ seconds, so every initial state for that year can be tried.
:::
:::

::: exercise Sorting the criteria {level=2}
For each property, say whether it concerns the hardness of the discrete logarithm on the curve or the safety of implementations and protocols, and whether P-256 and Curve25519 have it: (a) large prime subgroup order; (b) embedding degree not small; (c) cofactor $1$; (d) Montgomery ladder available; (e) near-prime twist order; (f) parameters fully explained by public criteria.
::: solution
(a) ECDLP; both. (b) ECDLP; both. (c) Protocol safety; P-256 yes, Curve25519 no ($h = 8$). (d) Implementation safety; Curve25519 yes, P-256 not in Montgomery form. (e) Implementation and protocol safety, relevant when points are not validated; both ([[#ex-criteria]]). (f) Provenance, which bears on ECDLP only through the possibility of a hidden weak class; Curve25519 yes to a high degree, P-256 not for $b$. The properties on which the two curves differ are not about the difficulty of the discrete logarithm.
:::
:::

::: exercise The base point does not matter {#exr-basepoint level=3}
Let $\langle G \rangle$ be a group of prime order $n$ and $G'$ another generator. Prove that an algorithm solving discrete logarithms to the base $G'$ solves them to the base $G$ with two calls. Explain why this argument does not cover Dual_EC_DRBG.
::: solution
Given $Q$, we want $d$ with $Q = dG$. Call the algorithm on $Q$ and on $G$ to obtain $u, w$ with $Q = uG'$ and $G = wG'$. Since $G \ne \mathcal O$ and $n$ is prime, $w \not\equiv 0$ and $w$ is invertible modulo $n$; then $G' = w^{-1}G$ and $Q = uw^{-1}G$, so $d = uw^{-1} \bmod n$. The problem is therefore equally hard for every base point.

Dual_EC_DRBG uses *two* points $P$ and $Q$, and its trapdoor is the discrete logarithm of one to the base of the other ([[applied-cryptography/randomness]]). Whoever chooses both points can know that relation. A single base point has no such relation to hide.
:::
:::

::: exercise Different conventions, different curves {level=3}
Modify the program of [[#ex-toy-vr]] to use SHA-256 in place of SHA-1, keeping everything else. Which curve is accepted first? What does the comparison say about "nothing up my sleeve" procedures?
::: solution
Replace `hashlib.sha1` by `hashlib.sha256`; the $12$ rightmost bits of the digest are used as before.

```console
$ python3 toy_vr_sha256.py
[(58, 3909, 3197, 8269), (95, 708, 3558, 8167)]
```

The first accepted seed is now $58$, giving $y^2 = x^3 - 3x + 3197$ with $8269$ points, where SHA-1 gave seed $4$ and $b = 4885$. Both procedures are equally defensible, and so would be others: seeds counted from $1$, little-endian encodings, the leftmost bits of the hash. Each yields a different "first" curve, so a designer who may choose the convention after seeing the results has a search space of the kind exploited in the BADA55 paper. Rigidity requires that the conventions be fixed, and seen to be fixed, before any curve is computed.
:::
:::

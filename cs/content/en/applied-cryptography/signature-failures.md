In December 2010 a group of researchers showed that the master key used to sign software for a popular games console could be computed from two signed files with a few lines of school algebra. The signature scheme was ECDSA on a standard curve, and nothing was wrong with either. The signer had used the same "random" number for every signature. This chapter is about failures of that kind: signature schemes that are secure in the sense of [[cryptography/signatures#def-sig]] and are nevertheless broken in the field, because a nonce repeats or leaks a few bits, because a fault disturbs one computation, or because a verifier forgets to check that a number is not zero.

We take ECDSA as defined in [[cryptography/signatures#alg-ecdsa]] and do not repeat it: a private key $d$, a public key $Q = dG$ on a curve whose base point $G$ has prime order $n$, and for a message with hash $z$ a signature $(r, s)$ with $r = x(kG) \bmod n$ and $s = k^{-1}(z + rd) \bmod n$. The mathematics we need is linear algebra modulo $n$ and, for biased nonces, lattices, which are introduced from scratch. Every computation uses toy curves and toy keys, small enough to check by hand or with a few lines of Python. Each failure is followed by the design change that removes it; those changes are the real subject of the chapter.

## The nonce is a second private key

Rearranging the signing equation gives
$$
sk \equiv z + rd \pmod n .
$$ {#eq-sign}
For one signature this is one linear equation in two unknowns, $k$ and $d$; everything else is public. Each new signature adds one equation and one new unknown nonce, so the system never becomes solvable, provided the nonces are independent and uniformly distributed. Any extra information about the nonces changes that.

::: proposition What a nonce reveals {#prop-nonce}
Let $(r, s)$ and $(r', s')$ be ECDSA signatures on hashes $z$ and $z'$ under the same key $d$.

1. If the nonce $k$ of one signature is known, then $d = (sk - z)\,r^{-1} \bmod n$.
2. If both were made with the same nonce and $s \ne s'$, then $r = r'$, $k = (z - z')(s - s')^{-1} \bmod n$, and $d$ follows from part 1.
3. More generally, if $k' = \alpha k + \beta \bmod n$ for known $\alpha, \beta$, the two instances of [[#eq-sign]] are two linear equations in $k$ and $d$, which have a unique solution unless their determinant vanishes.
:::

::: proof
Part 1 solves [[#eq-sign]] for $d$; $r$ is invertible because $1 \le r < n$ and $n$ is prime. For part 2, equal nonces give equal points $kG$ and so equal $r$. Subtracting $s'k \equiv z' + rd$ from $sk \equiv z + rd$ gives $(s - s')k \equiv z - z'$. For part 3, substitute $k' = \alpha k + \beta$ into the second equation to get the system $sk - rd \equiv z$, $s'\alpha k - r'd \equiv z' - s'\beta$.
:::

So the nonce must be exactly as secret as the private key, and it must be just as unpredictable.

::: example A repeated nonce on a toy curve {#ex-repeat}
On the toy curve $y^2 = x^3 + 2x + 2$ over $\Z_{17}$ with $G = (5, 1)$ of order $n = 19$ ([[cryptography/signatures#ex-ecdsa]]), a signer produces the signatures $(9, 4)$ on `update 1` (toy hash $z_1 = 14$) and $(9, 13)$ on `update 2` ($z_2 = 2$). Recover the private key.
::: solution
The two values of $r$ are equal, which betrays the repeated nonce. By [[#prop-nonce]],
$$
k = (z_1 - z_2)(s_1 - s_2)^{-1} = 12 \cdot (-9)^{-1} = 12 \cdot 10^{-1} = 12 \cdot 2 = 24 \equiv 5 \pmod{19},
$$
using $-9 \equiv 10$ and $10 \cdot 2 = 20 \equiv 1$. Then
$$
d = (s_1k - z_1)\,r^{-1} = (20 - 14)\cdot 9^{-1} = 6 \cdot 17 = 102 \equiv 7 \pmod{19},
$$
since $9 \cdot 17 = 153 = 8 \cdot 19 + 1$. Check: $5G = (9, 16)$, so $r = 9$, and $7G = (0, 6)$ is the public key of the earlier chapter. Two public signatures and four modular operations give the key.
:::
:::

This is what happened to the console. At the Chaos Communication Congress of December 2010, the group fail0verflow reported that the PlayStation 3's code signing used a constant where ECDSA requires a fresh random $k$; every pair of signed files gave the system of [[#ex-repeat]]. It happened again in 2013, when a flaw in the random number generator of a mobile operating system caused some Bitcoin wallets to repeat nonces, and coins were stolen. Part 3 of the proposition matters too: nonces produced by a counter or a linear congruential generator are related by known equations and fall the same way.

## Biased and partially known nonces

A nonce does not have to repeat to be dangerous. Suppose each nonce is a little too small: its top few bits are always zero, because the generator produced too few random bytes, or because a timing measurement revealed the nonce's length. No single signature reveals anything, and no two are related by a known equation. But each carries a little information about $d$, and with enough of them the key is determined. The tool for extracting it is a lattice.

### From signatures to the hidden number problem

Multiply [[#eq-sign]] by $s^{-1}$. With the public values $t_i = r_is_i^{-1} \bmod n$ and $a_i = z_is_i^{-1} \bmod n$, the $i$-th signature says
$$
k_i \equiv a_i + t_i d \pmod n .
$$ {#eq-hnp}
The $t_i$ behave like random numbers, and the unknown multiple $t_id$ is "hidden" behind them. If we know that every $k_i$ is small, we know that $a_i + t_id \bmod n$ is small for each $i$, which is a strong constraint on $d$.

::: definition Hidden number problem {#def-hnp}
Let $n$ be a prime and $B < n$ a bound. Given pairs $(t_i, a_i)$ for $i = 1, \dots, m$, with the $t_i$ uniform in $\Z_n$, such that $(a_i + t_i d) \bmod n < B$ for a fixed unknown $d \in \Z_n$, the **hidden number problem** (HNP) is to find $d$.
:::

Dan Boneh and Ramarathnam Venkatesan introduced the problem in 1996, to prove that the most significant bits of a Diffie–Hellman secret are as hard to compute as the whole secret. Nick Howgrave-Graham and Nigel Smart (2001) and Phong Nguyen and Igor Shparlinski (2002) turned it round into an attack on DSA and ECDSA with partially known nonces. If $B = n/2^{\ell}$, each signature leaks $\ell$ bits, so one expects $d$ to be determined once $m\ell$ exceeds $\log_2 n$ by a small margin.

### Lattices and LLL

::: definition Lattice {#def-lattice}
The **lattice** generated by linearly independent vectors $b_1, \dots, b_m \in \mathbb{R}^m$ is the set $L = \set{c_1b_1 + \dots + c_mb_m : c_i \in \Z}$ of their *integer* combinations. The $b_i$ form a **basis** of $L$; the absolute value of the determinant of the matrix with rows $b_i$ is the same for every basis and is written $\det L$. The length of a shortest non-zero vector of $L$ is $\lambda_1(L)$.
:::

A lattice has many bases, and they differ greatly in quality. In two dimensions, the vectors $(201, 37)$ and $(1648, 297)$ generate the same lattice as $(1, 32)$ and $(40, 1)$; the second basis consists of short, nearly orthogonal vectors, and the first hides them. Finding a shortest vector is hard in high dimension (the basis of the lattice cryptography in [[cryptography/post-quantum]]), but in the moderate dimensions that occur here an approximation suffices, and it can be computed in polynomial time.

::: theorem Lenstra, Lenstra and Lovász, 1982 {#thm-lll}
There is an algorithm (**LLL**) that, given a basis of a lattice $L$ of dimension $m$ with rational entries, computes in polynomial time a **reduced** basis whose first vector satisfies $\lVert b_1\rVert \le 2^{(m - 1)/2}\,\lambda_1(L)$.
:::

LLL generalises Euclid's algorithm. It keeps the Gram–Schmidt orthogonalisation $b_1^*, \dots, b_m^*$ of the current basis, with coefficients $\mu_{k,j} = \langle b_k, b_j^*\rangle / \langle b_j^*, b_j^*\rangle$, and repeats two steps. **Size reduction** subtracts from $b_k$ the nearest-integer multiple $\lfloor \mu_{k,j}\rceil\, b_j$ of each earlier vector, as Euclid's algorithm subtracts a multiple of the smaller number from the larger. The **Lovász condition** $\lVert b_k^*\rVert^2 \ge (\delta - \mu_{k,k-1}^2)\lVert b_{k-1}^*\rVert^2$, with $\delta = 3/4$, tests whether $b_{k-1}$ and $b_k$ are in a sensible order; if not, they are swapped and the algorithm steps back. The factor $2^{(m-1)/2}$ is a worst-case guarantee; in small dimensions LLL usually finds a shortest vector. The following implementation uses exact rational arithmetic and recomputes the orthogonalisation each time, which is slow but short; real work uses optimised libraries.

```python
from fractions import Fraction

def dot(u, v):
    return sum(x * y for x, y in zip(u, v))

def gram_schmidt(B):
    Bs, mu = [], []
    for b in B:
        row = [dot(b, c) / dot(c, c) for c in Bs]
        Bs.append([x - sum(m * c[i] for m, c in zip(row, Bs))
                   for i, x in enumerate(b)])
        mu.append(row)
    return Bs, mu

def lll(B, delta=Fraction(3, 4)):
    B = [[Fraction(x) for x in b] for b in B]
    k = 1
    while k < len(B):
        for j in range(k - 1, -1, -1):           # size-reduce b_k
            q = round(gram_schmidt(B)[1][k][j])
            B[k] = [x - q * y for x, y in zip(B[k], B[j])]
        Bs, mu = gram_schmidt(B)
        if dot(Bs[k], Bs[k]) >= (delta - mu[k][k - 1] ** 2) * dot(Bs[k - 1], Bs[k - 1]):
            k += 1                               # Lovasz condition holds
        else:
            B[k], B[k - 1] = B[k - 1], B[k]      # swap and step back
            k = max(k - 1, 1)
    return B
```

Called on the two-dimensional basis above, `lll([[201, 37], [1648, 297]])` returns the rows $(1, 32)$ and $(40, 1)$.

### The lattice for the hidden number problem

::: proposition A short vector that contains the key {#prop-hnp-lattice}
Given an HNP instance $(t_i, a_i)_{i \le m}$ with bound $B$, let $L$ be the lattice of dimension $m + 2$ generated by the rows of
$$
\begin{pmatrix}
n & & & & \\
 & \ddots & & & \\
 & & n & & \\
t_1 & \cdots & t_m & B/n & \\
a_1 & \cdots & a_m & & B
\end{pmatrix}
$$
(blank entries are zero). Then $L$ contains the vector $v = (k_1, \dots, k_m,\ dB/n,\ B)$, where $k_i = (a_i + t_id) \bmod n$, and $\lVert v\rVert < B\sqrt{m + 2}$. Moreover $\det L = n^{m-1}B^2$.
:::

::: proof
Take $d$ times the row of the $t_i$, plus the row of the $a_i$, minus $c_i$ times the $i$-th row, where $c_i$ is the integer with $a_i + t_id - c_in = k_i$. The result is $v$. Each of its $m + 2$ entries is at most $B$ in absolute value: $0 \le k_i < B$ by assumption and $dB/n < B$ because $d < n$. The matrix is triangular, so the determinant is the product of its diagonal entries, $n^m \cdot (B/n) \cdot B$.
:::

Why should LLL find $v$? A "typical" lattice of dimension $m + 2$ has no non-zero vectors much shorter than $(\det L)^{1/(m+2)} = (n^{m-1}B^2)^{1/(m+2)}$. Our $v$ has length about $B$, which is smaller than that as soon as $B^m$ is well below $n^{m-1}$, that is, when $m\ell > \log_2 n$ for $B = n/2^\ell$: the same count as before. A vector that short is exceptional, and lattice reduction brings it to the front. One other short vector is always present, $(0, \dots, 0, B, 0)$, which is $n$ times the $t$-row minus $t_i$ times each of the first rows; it carries no information, so we look in the reduced basis for a row ending in $\pm B$.

::: example Recovering a toy key from short nonces {#ex-hnp}
On the toy curve $y^2 = x^3 - 3x + 10$ over $\Z_{65521}$, the point $G = (1, 724)$ has prime order $n = 65183$, a $16$-bit number. A signer with public key $Q = (33314, 20932)$ uses nonces of only $10$ bits, $k_i < B = 2^{10}$, so the top six bits of every nonce are zero. Four signatures are observed, with $(z, r, s)$ equal to $(12013, 16495, 47222)$, $(28323, 14388, 28725)$, $(13952, 2211, 51649)$ and $(50090, 5261, 3325)$. Find the private key.
::: solution
All four values of $r$ differ, so no nonce repeats. Four signatures leak $4 \cdot 6 = 24 > 16$ bits. We build the lattice of [[#prop-hnp-lattice]], of dimension $6$, and reduce it with the `lll` function above.

```python
from fractions import Fraction
from lll import lll                          # the listing above, saved as lll.py

n, B = 65183, 2**10                          # group order; every nonce is below B
sigs = [(12013, 16495, 47222), (28323, 14388, 28725),     # (z, r, s)
        (13952, 2211, 51649), (50090, 5261, 3325)]
m = len(sigs)
t = [r * pow(s, -1, n) % n for z, r, s in sigs]           # k_i = a_i + t_i d
a = [z * pow(s, -1, n) % n for z, r, s in sigs]
print(t, a)
rows = [[n * (i == j) for j in range(m)] + [0, 0] for i in range(m)]
rows += [t + [Fraction(B, n), 0], a + [0, B]]
for v in lll(rows):
    for sign in (1, -1):                     # look for (k_1..k_m, dB/n, B)
        if sign * v[-1] == B and all(0 < sign * x < B for x in v[:m]):
            print([int(sign * x) for x in v[:m]], int(sign * v[-2] * n / B) % n)
```

```console
$ python3 hnp.py
[47911, 89, 52598, 3099] [39038, 13943, 19996, 9719]
[823, 67, 1001, 412] 31337
```

The reduced basis contains the row $(823, 67, 1001, 412, \ 31337 \cdot 1024/65183, \ 1024)$: the four nonces, and the private key $d = 31337$ in the fifth coordinate. One checks that $31337\,G = (33314, 20932) = Q$. The attack used only public signatures and the knowledge that the nonces were short; a search over the $65183$ possible keys would be quicker on this toy, but the dimension of the lattice depends only on the number of signatures, not on the size of $n$: for a $256$-bit curve and nonces of $160$ bits, four signatures and the same six-dimensional lattice suffice.
:::
:::

::: widget plot
f: 256/x; 384/x; 521/x
x: 1, 16
y: 0, 300
labels: n \approx 2^{256}; n \approx 2^{384}; n \approx 2^{521}
points: 9,58
caption: The information count $m \approx \log_2 n / \ell$: the number of signatures after which $\ell$ known bits per nonce determine the key, for group orders of $256$, $384$ and $521$ bits. In practice a few more are needed. The dot is the 2024 case described in the text: nine known bits per nonce on a $521$-bit curve, about $58$ signatures. Notice how quickly the curves fall: a leak of one byte per nonce breaks a $256$-bit key with a few dozen signatures.
:::

Real leaks of this kind have come from two sources. The first is the generator. The original DSA standard derived $k$ by reducing a $160$-bit random string modulo the $160$-bit prime $q$, which makes small values slightly more likely; Bleichenbacher showed in 2001 that this bias was exploitable in principle, and the standard was changed. In 2024 Fabian Bäumer and Marcus Brinkmann found that the SSH client PuTTY generated nonces for the curve P-521 from a $512$-bit hash output, so that the top $9$ bits of every $521$-bit nonce were zero; about $60$ signatures were enough to recover a key. The second source is a side channel. If scalar multiplication takes time proportional to the bit length of $k$, a timing measurement reveals how many leading zero bits each nonce has (the Minerva and TPM-Fail results of 2019 recovered keys from certified smart cards and security chips this way); [[applied-cryptography/side-channels]] treats the leak itself. With less than one bit per signature, lattices give way to a Fourier-analysis method of Bleichenbacher that needs far more signatures but tolerates tiny biases.

The defences follow. A nonce must be uniform on $\{1, \dots, n - 1\}$: generate it by rejection sampling, or reduce a random string at least $64$ bits longer than $n$, never by truncating or padding to a convenient length. And the computation of $kG$ and of $k^{-1}$ must take the same time for every $k$.

## Deterministic and hedged nonces

The failures so far share a cause: the signer needed fresh, uniform, secret randomness at every signature, and did not have it. The definition of security does not require this. A signature scheme may be deterministic, and the nonce only has to be unpredictable to others and different for different messages. A pseudorandom function of the message, keyed with the private key, has both properties ([[cryptography/computational-security#def-prf]]).

**RFC 6979** (Thomas Pornin, 2013) specifies this for DSA and ECDSA: $k$ is the output of an HMAC-based generator seeded with the private key $d$ and the message hash $z$. The same message always gets the same nonce and hence the same signature, which is harmless; different messages get nonces that look independent and uniform to anyone without $d$. Signing needs no random number generator, verifiers notice no difference, and implementations can be tested against fixed vectors. The PlayStation and wallet failures could not have happened with it.

Determinism has a cost of its own, which appears below: a fault during signing, or a side channel averaged over many identical runs, gets a repeatable target. The current recommendation is therefore **hedged** signing, in which the nonce is derived from the private key, the message *and* fresh randomness, $k = \mathrm{PRF}_d(z \,\|\, \rho)$. If the generator producing $\rho$ is good, the signature is randomised; if it is broken or even constant, the scheme falls back to the deterministic one and the nonce is still unpredictable. Hedging is the default mode of the post-quantum signature standard ML-DSA and is used by the Schnorr signatures of Bitcoin (BIP 340).

## EdDSA design choices

EdDSA, introduced by Daniel Bernstein, Niels Duif, Tanja Lange, Peter Schwabe and Bo-Yin Yang in 2011 and standardised in RFC 8032, is a Schnorr signature ([[cryptography/signatures#def-schnorr]]) on a twisted Edwards curve; Ed25519 is the instance at the $128$-bit level. Its authors had the ECDSA failures in front of them, and each feature answers one.

- **A deterministic nonce is part of the definition.** The private key is a seed; hashing it gives a scalar $a$ and a secret prefix. The nonce is $r = H(\text{prefix} \,\|\, M)$, the commitment $R = rB$ for the base point $B$, and $S = r + H(R \,\|\, A \,\|\, M)\cdot a \bmod L$, where $A = aB$ is the public key and $L$ the group order.
- **No bias.** $H$ is SHA-512, whose $512$-bit output is reduced modulo the $253$-bit $L$; the result is uniform to within a negligible error, with no rejection loop to get wrong.
- **No inversion.** The Schnorr equation is linear in $r$ and $a$; there is no $k^{-1}$ to compute in constant time, and the verification equation $SB = R + hA$ has a security proof in the random-oracle model.
- **The public key is hashed.** Including $A$ in the challenge binds a signature to one key.
- **Complete formulas.** The Edwards addition law has no exceptional cases, so one branch-free formula handles all inputs ([[applied-cryptography/elliptic-curve-arithmetic]]).
- **Fixed encodings.** Points and signatures have one canonical byte encoding, and RFC 8032 requires verifiers to reject $S \ge L$.

Two pitfalls remain. The curve has cofactor $8$, and implementations differ in whether they verify $SB = R + hA$ or $8SB = 8R + 8hA$, so a few maliciously constructed signatures are accepted by some libraries and rejected by others, which matters when verifiers must agree. And a signing function that takes the public key as a separate argument can be made to sign the same message under two different values of $A$: the nonce $r$ is the same and the challenge differs, which is [[#prop-nonce]] again. Libraries were corrected for this in 2022; the public key must be derived from, or stored with, the private key.

## Malleability

A scheme is strongly unforgeable if nobody can produce even a new *signature* on an already signed message ([[cryptography/signatures#def-sig]]). ECDSA is not: if $(r, s)$ is valid, so is $(r, n - s)$ ([[cryptography/signatures#ex-ecdsa-malleable]]). In [[#ex-repeat]], $(9, 4)$ and $(9, 15)$ both verify for `update 1`. Encodings add more freedom: a lenient parser may accept the same integers with leading zero bytes or non-minimal length fields, and an EdDSA verifier that omits the range check accepts $S + L$.

Nobody is impersonated by this, but it is harmful wherever software treats the signature bytes as an identifier. Bitcoin transactions were originally identified by a hash that covered their signatures, so a third party could change a transaction's identifier in transit without invalidating it, and software that tracked payments by identifier lost track of them. The network responded with strict encoding rules (BIP 66, 2015), the **low-$s$** rule, which accepts only the one of $s$ and $n - s$ that is at most $n/2$, and finally a transaction format whose identifier does not cover signatures. The same applies to replay caches and deduplication tables keyed on signature bytes. The rules are: identify a signed object by a hash of the *message*; require canonical encodings; normalise $s$ where the protocol defines low-$s$.

## Fault attacks

A **fault attack** makes a device compute incorrectly once, by a voltage glitch, a laser pulse or overheating (or, with no attacker at all, a failing memory cell), and then uses the wrong output.

### Faults in deterministic signatures

With deterministic nonces, signing the same message twice gives the same $k$. Suppose the second run is disturbed after the nonce has been derived. In a Schnorr-type scheme a fault in the computation of the challenge gives $s' = k + e'x$ with the old $k$ and a new challenge $e' \ne e$; together with the correct $s = k + ex$ this is special soundness ([[cryptography/signatures#lem-special-soundness]]), and $x = (s - s')(e - e')^{-1}$. In the toy group of [[cryptography/signatures#ex-schnorr]] (order $11$, key $x = 7$), the correct signature on `hello` with $k = 5$ is $(e, s) = (2, 8)$; a faulty run with $e' = 9$ outputs $s' = 5 + 63 \equiv 2$, and
$$
x = (8 - 2)(2 - 9)^{-1} = 6 \cdot 4^{-1} = 6 \cdot 3 = 18 \equiv 7 \pmod{11} .
$$
Deterministic ECDSA is affected in the same way (see the exercises). Such attacks were demonstrated on Ed25519 implementations in embedded devices in 2017 and 2018. The defences are hedged nonces, which make the two runs use different $k$, and checking the signature before releasing it.

### RSA with the Chinese remainder theorem

RSA signing is usually done modulo $p$ and $q$ separately, which is about four times faster: compute $s_p = m^{d \bmod (p-1)} \bmod p$ and $s_q = m^{d \bmod (q-1)} \bmod q$, and combine them into the unique $s$ modulo $N$ with those residues. Here $m$ is the padded hash that is signed.

::: proposition One faulty RSA-CRT signature factors the modulus {#prop-rsa-fault}
Suppose a fault changes $s_q$ to a value $s_q' \not\equiv s_q \pmod q$ while $s_p$ is computed correctly, and let $s'$ be the resulting signature. Then $\gcd(s'^{\,e} - m, N) = p$.
:::

::: proof
Modulo $p$ the signature is correct, $s' \equiv s_p \equiv m^d$, so $s'^{\,e} \equiv m \pmod p$ and $p$ divides $s'^{\,e} - m$. Modulo $q$, raising to the power $e$ is a bijection on $\Z_q$ (as $\gcd(e, q - 1) = 1$), and $s_q$ is the unique $e$-th root of $m$; since $s' \equiv s_q' \not\equiv s_q$, we have $s'^{\,e} \not\equiv m \pmod q$. So exactly one of the two primes divides $s'^{\,e} - m$.
:::

Dan Boneh, Richard DeMillo and Richard Lipton published the attack in 1997 in a form that compares a correct and a faulty signature, $\gcd(s - s', N) = p$; Arjen Lenstra observed that the faulty one alone suffices when $m$ is known.

::: example The gcd trick {#ex-rsa-fault}
The toy key $N = 3233 = 61 \cdot 53$, $e = 17$, $d = 2753$ signs $m = 1234$ with the CRT. During the computation modulo $53$ a bit flips. What does an observer of the faulty signature learn?
::: solution
The correct half-signatures are $s_p = 1234^{53} \bmod 61 = 48$ and $s_q = 1234^{49} \bmod 53 = 28$ (the exponents are $2753 \bmod 60$ and $2753 \bmod 52$), which combine to $s = 1512$; indeed $1512^{17} \bmod 3233 = 1234$. Suppose the fault yields $s_q' = 29$. The CRT then gives $s' = 2732$, which is $48$ modulo $61$ and $29$ modulo $53$. An observer who knows $m$ computes
$$
s'^{\,17} \bmod 3233 = 746, \qquad 746 - 1234 = -488 = -8 \cdot 61, \qquad \gcd(488, 3233) = 61 .
$$
One invalid signature and one gcd factor the modulus.
:::
:::

::: widget euclid
a: 3233
b: 488
caption: The gcd of [[#ex-rsa-fault]]: Euclid's algorithm on $N = 3233$ and $\lvert s'^{\,e} - m\rvert = 488$ ends with $61$, one of the two secret primes. Replace $488$ by $549$, the value that arises from the faulty signature $s' = 3098$ in the exercises, and the same prime appears. For a $2048$-bit modulus the computation is just as immediate.
:::

This is not confined to laboratories. Surveys of TLS and SSH servers on the internet, published in 2015 and 2023, found devices that occasionally emitted faulty RSA signatures, through hardware errors or software bugs, and whose private keys could be computed from them by a passive observer. The defence is cheap: **verify the signature before releasing it**. With $e = 65537$ the check costs a small fraction of the signing time, and a signature that fails it is discarded, never sent.

## Failures of verification

A signer who makes a mistake loses one key. A verifier that makes a mistake accepts forgeries under every key, and nothing in the forged signatures needs to be secret or clever.

::: example The signature (0, 0) {#ex-zero}
ECDSA verification ([[cryptography/signatures#alg-ecdsa]]) begins by checking $1 \le r, s < n$. Suppose an implementation omits the check, computes inverses as $s^{n-2} \bmod n$, and represents the point at infinity by the coordinates $(0, 0)$. What does it do with the "signature" $(r, s) = (0, 0)$?
::: solution
$w = 0^{n-2} \bmod n = 0$: Fermat's formula returns $0$ for the non-invertible input instead of failing. Then $u_1 = zw = 0$ and $u_2 = rw = 0$, so $X = 0\cdot G + 0 \cdot Q = \mathcal{O}$, whatever the message hash $z$ and the public key $Q$. The stored $x$-coordinate of $\mathcal O$ is $0$, and the final comparison $x(X) \equiv r$ reads $0 = 0$. The signature is accepted for every message and every key. On the toy curve with $n = 19$: $0^{17} \bmod 19 = 0$, and the exercises confirm the result in code. Either of the two checks in the specification, the range check or $X \ne \mathcal O$, stops it.
:::
:::

In essence this happened in 2022. The ECDSA verification code of the Java platform had been rewritten for release 15, and the range check on $r$ and $s$ was lost. From that release in 2020 until the bug (CVE-2022-21449), reported by Neil Madden, was fixed in April 2022, affected Java versions accepted an all-zero signature as valid for any message under any ECDSA key, which covered signed tokens, signed documents and TLS handshakes. Madden called such forgeries "psychic signatures".

The pattern is common. In 2006 Bleichenbacher showed that verifiers of RSA PKCS #1 v1.5 signatures that did not check that the padded hash fills the whole block could be fooled, for public exponent $3$, by a number built to have the right leading bytes and an exact integer cube root, with no private key involved. In 2020 a flaw in a widely used operating system's certificate validation (CVE-2020-0601) accepted elliptic-curve certificates that specified their own curve parameters, so that an attacker could keep a trusted authority's public key $Q$ but choose a base point $G'$ for which they knew the logarithm of $Q$. Skipping the check that a received point lies on the curve belongs to the same family ([[applied-cryptography/special-curve-attacks]]).

A verifier is a parser followed by a predicate, and every clause of the specification is there because its absence is a forgery. Implement every check, reject everything not in canonical form, and test with invalid inputs as well as valid ones.

::: warning Valid signatures prove nothing about the signer's nonces
Every signature produced with a repeated, biased or leaking nonce verifies correctly. No test of the signatures' validity, and no interoperability test, will reveal the problem; the first visible symptom is the loss of the key. Nonce generation has to be right by construction (deterministic or hedged derivation, uniform over the full range, constant-time arithmetic) and checked by review and by statistical tests on the nonces themselves in a test build.
:::

::: quiz
A signing service uses ECDSA on a $256$-bit curve. Its nonces are uniform $256$-bit values, but a timing side channel reveals to an observer the top $4$ bits of each nonce. About how many signatures does the observer need to determine the private key, by the information count?

- [ ] Two, as with a repeated nonce.
- [x] Roughly $256/4 = 64$, plus a few.
- [ ] About $2^{4} = 16$.
- [ ] About $2^{128}$; four bits are too few to matter.
::: solution
Each signature gives an instance of [[#eq-hnp]] in which $k_i$ is known to within a factor $2^4$, that is, $4$ bits of information about the $256$-bit key. About $64$ signatures determine it, and lattice reduction in dimension about $70$ finds it; published attacks have used leaks of this size. No nonce repeats and every signature is valid.
:::
:::

::: quiz
A hardware token signs with deterministic nonces (RFC 6979) and never repeats a nonce for different messages. Which threat does this *not* address?

- [ ] A random number generator that returns the same value after every power-up.
- [ ] A generator whose output is biased.
- [x] An attacker who can make the token sign the same message twice and disturb the second computation.
- [ ] Two different messages receiving the same nonce.
::: solution
Deterministic derivation removes the generator from signing, so its failures no longer matter. But it guarantees that the same message gets the same nonce, so a correct and a faulty signature on one message share $k$ and reveal the key. Hedged nonces and verify-before-release address this.
:::
:::

::: history
Arjen Lenstra, Hendrik Lenstra and László Lovász published the LLL algorithm in 1982, as part of a method for factoring polynomials. Dan Boneh and Ramarathnam Venkatesan defined the hidden number problem in 1996; Nick Howgrave-Graham and Nigel Smart applied lattices to DSA with partially known nonces in 2001, and Phong Nguyen and Igor Shparlinski gave a rigorous analysis in 2002. The fault attack on RSA-CRT was announced by Boneh, Richard DeMillo and Richard Lipton at Bellcore in 1996 and published in 1997. The PlayStation 3 key was recovered in 2010; Ed25519 appeared in 2011, RFC 6979 in 2013 and RFC 8032 in 2017. The "psychic signatures" bug in Java was disclosed in 2022 and the biased P-521 nonces in PuTTY in 2024.
:::

## Where this leads

[[applied-cryptography/side-channels]] explains how timing, cache and power measurements produce the partial nonce information that this chapter turned into keys, and how constant-time code prevents it. [[applied-cryptography/randomness]] examines the generators whose failures caused repeated nonces and shared RSA primes. Lattice reduction returns in [[applied-cryptography/factoring-and-rsa#thm-coppersmith]], where it finds small roots of polynomials, and, as a hard problem instead of a tool, in the lattice-based signatures of [[cryptography/post-quantum]] and [[applied-cryptography/post-quantum-migration]]; ML-DSA signs with hedged randomness for the reasons given here.

::: summary
- In ECDSA, $sk \equiv z + rd$ ([[#eq-sign]]): a **known, repeated or linearly related nonce** gives the private key by linear algebra ([[#prop-nonce]]).
- **Partially known or biased nonces** give a **hidden number problem** ([[#def-hnp]]); the key appears in a short vector of a lattice ([[#prop-hnp-lattice]]) that **LLL** finds once the leaked bits exceed the key length ([[#ex-hnp]]).
- **Deterministic nonces** (RFC 6979, EdDSA) remove the dependence on a random number generator; **hedged** nonces also resist faults and broken generators.
- **EdDSA** builds the fixes into the scheme: derived nonces, no bias, no inversion, complete formulas, canonical encodings.
- ECDSA signatures are **malleable**; never identify an object by its signature bytes, and apply low-$s$ and strict encoding rules.
- A **fault** in a deterministic signature or in RSA-CRT reveals the key ([[#prop-rsa-fault]]); verify every signature before releasing it.
- **Verifiers** must perform every check in the specification; omitting the range check makes $(0, 0)$ a universal forgery ([[#ex-zero]]).
:::

## Exercises

::: exercise A leaked nonce {level=1 check="7"}
On the toy curve of [[#ex-repeat]] ($n = 19$), the signature $(r, s) = (7, 15)$ on a message with hash $z = 6$ was made with the nonce $k = 10$, which has leaked. Compute the private key. (Enter $d$.)
::: solution
By [[#prop-nonce]], $d = (sk - z)r^{-1} = (150 - 6)\cdot 7^{-1} \pmod{19}$. $144 \equiv 11$ and $7^{-1} = 11$ (as $77 = 4 \cdot 19 + 1$), so $d = 121 \equiv 7$.
:::
:::

::: exercise Low-s normalisation {level=1 check="6"}
With $n = 19$, the signature $(9, 13)$ is valid. Which value of $s$ does the low-$s$ rule require? (Enter it.)
::: solution
The two valid values are $13$ and $19 - 13 = 6$; the rule keeps the one that is at most $n/2 = 9.5$, so $s = 6$. A verifier enforcing the rule rejects $(9, 13)$, and each message and nonce then has exactly one acceptable signature.
:::
:::

::: exercise A second faulty signature {level=1 check="61"}
For the key of [[#ex-rsa-fault]] and $m = 1234$, another faulty signature is $s' = 3098$, and $3098^{17} \bmod 3233 = 685$. Which prime does it reveal? (Enter it.)
::: solution
$685 - 1234 = -549 = -9 \cdot 61$, and $\gcd(549, 3233) = 61$, since $3233 = 61 \cdot 53$ and $53 \nmid 549$. The fault was again in the half modulo $53$; a fault in the half modulo $61$ would reveal $53$.
:::
:::

::: exercise Counting signatures {level=1 check="58"}
A client derives nonces for a curve of order $n \approx 2^{521}$ from a $512$-bit hash output, so the top $9$ bits of each nonce are zero. By the information count, how many signatures determine the key? (Enter $\lceil 521/9 \rceil$.)
::: solution
Each signature leaks $9$ bits, and $521/9 \approx 57.9$, so $58$ signatures carry enough information; the published attack on this bug used about $60$. The fix is to derive the nonce from a string longer than $n$ (or by rejection sampling), so that no bit is predictable.
:::
:::

::: exercise Consecutive nonces {level=2 check="7"}
On the toy curve ($n = 19$), a signer uses a counter: the nonce $k$ for hash $z_1 = 14$ gives the signature $(9, 4)$, and the nonce $k + 1$ for hash $z_2 = 8$ gives $(16, 1)$. Recover $d$. (Enter it.)
::: solution
By [[#eq-sign]], $4k \equiv 14 + 9d$ and $1\cdot(k + 1) \equiv 8 + 16d$. The second gives $k \equiv 7 + 16d$; substituting, $28 + 64d \equiv 14 + 9d$, so $55d \equiv -14$, that is $17d \equiv 5 \pmod{19}$. As $17 \cdot 9 = 153 \equiv 1$, $d \equiv 45 \equiv 7$, and then $k = 7 + 112 = 119 \equiv 5$. No nonce repeated and the two values of $r$ differ; a known relation was enough.
:::
:::

::: exercise A fault in deterministic ECDSA {level=2}
A device signs the same hash $z$ twice with the same deterministic nonce $k$. The first run outputs a correct $(r, s)$. In the second a fault corrupts $r$ after $kG$ is computed, and the device outputs $(r', s')$ with $s' = k^{-1}(z + r'd)$. Derive a formula for $d$, and check it on the toy curve with $z = 14$, $(r, s) = (9, 4)$ and $(r', s') = (11, 3)$.
::: solution
From $sk \equiv z + rd$ and $s'k \equiv z + r'd$, multiply the first by $s'$ and the second by $s$ and subtract: $0 \equiv z(s' - s) + d(s'r - sr')$, so
$$
d \equiv z(s' - s)(sr' - s'r)^{-1} \pmod n .
$$
Numerically, $14 \cdot (3 - 4) \cdot (44 - 27)^{-1} = -14 \cdot 17^{-1} = 5 \cdot 9 = 45 \equiv 7 \pmod{19}$. The faulty signature is invalid, so a device that verifies before releasing would have withheld it.
:::
:::

::: exercise Known low bits {level=3}
Suppose that instead of the top bits, the $\ell$ least significant bits of each nonce are known: $k_i = 2^{\ell}k_i' + c_i$ with $c_i$ known and $0 \le k_i' < n/2^{\ell}$. Show that this is again an instance of the hidden number problem.
::: solution
Substitute into [[#eq-hnp]]: $2^{\ell}k_i' + c_i \equiv a_i + t_id$. Since $n$ is odd, $2^{\ell}$ is invertible modulo $n$; with $u = 2^{-\ell} \bmod n$,
$$
k_i' \equiv u(a_i - c_i) + (ut_i)\,d \pmod n .
$$
This is [[#eq-hnp]] with $a_i' = u(a_i - c_i) \bmod n$ and $t_i' = ut_i \bmod n$, and the unknown $k_i'$ is below $B = n/2^{\ell}$. The lattice of [[#prop-hnp-lattice]] applies unchanged. Any known contiguous block of bits can be handled in a similar way, which is why no part of a nonce may leak.
:::
:::

::: exercise A verifier with and without its checks {level=3}
Implement ECDSA verification on the toy curve with public key $Q = (0, 6)$, representing the point at infinity as $(0, 0)$ and computing inverses by Fermat's formula, with a flag that enables the range check and the check $X \ne \mathcal O$. Test it on a valid signature, an invalid one and $(0, 0)$.
::: solution
```python
p, a, n = 17, 2, 19                          # toy curve y^2 = x^3 + 2x + 2: insecure
G, Q = (5, 1), (0, 6)                        # base point and public key 7G
O = (0, 0)                                   # the point at infinity, encoded as (0, 0)

def add(P, R):
    if P == O: return R
    if R == O: return P
    if P[0] == R[0] and (P[1] + R[1]) % p == 0: return O
    if P == R: lam = (3 * P[0] ** 2 + a) * pow(2 * P[1], -1, p) % p
    else:      lam = (R[1] - P[1]) * pow(R[0] - P[0], -1, p) % p
    x = (lam * lam - P[0] - R[0]) % p
    return (x, (lam * (P[0] - x) - P[1]) % p)

def mul(k, P):
    R = O
    for bit in bin(k)[2:]:                   # double and add: fine for a toy
        R = add(R, R)
        if bit == "1": R = add(R, P)
    return R

def verify(z, r, s, strict):
    if strict and not (1 <= r < n and 1 <= s < n):
        return False
    w = pow(s, n - 2, n)                     # "inverse" by Fermat: maps 0 to 0
    X = add(mul(z * w % n, G), mul(r * w % n, Q))
    if strict and X == O:
        return False
    return X[0] % n == r

for z, r, s in ((14, 9, 4), (14, 9, 5), (14, 0, 0), (3, 0, 0)):
    print(z, r, s, verify(z, r, s, strict=False), verify(z, r, s, strict=True))
```

```console
$ python3 verify.py
14 9 4 True True
14 9 5 False False
14 0 0 True False
3 0 0 True False
```

Both verifiers agree on honest inputs, which is why ordinary testing does not find the bug; the lenient one accepts $(0, 0)$ for every hash. Real verification belongs in a vetted library.
:::
:::

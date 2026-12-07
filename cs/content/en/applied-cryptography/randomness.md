Every key, nonce, salt and blinding value in this course begins as random bits. The definitions of [[cryptography/computational-security]] assume those bits are uniform and unknown to the adversary, and the proofs say nothing if they are not. In practice a computer is a deterministic machine that must find unpredictability somewhere (in interrupt timings, in electrical noise) and stretch it into the gigabytes of random bytes that a busy server consumes. When that process fails, nothing looks wrong: the keys have the right length and pass every test of format. They are simply drawn from a set small enough to search.

This chapter is about how systems obtain randomness and how they have failed to. We make "unpredictable" precise with min-entropy, describe entropy sources and the deterministic generators that expand a seed, and look at what operating systems offer. Then we study the failures, from Netscape in 1995 through the Debian OpenSSL bug and weak embedded keys to Dual_EC_DRBG, a standardised generator whose design admits a trapdoor, and we show on toy parameters why a truncated linear congruential generator is predictable. All experiments use toy generators written for the lesson; real code should take its random bytes from the operating system.

## What cryptography needs from randomness

Random values are used in three ways, with different requirements.

- **Secret keys and nonces that must stay secret** (an AES key, an ECDSA nonce, a blinding factor) must be unpredictable: no adversary should guess them with probability noticeably better than $2^{-n}$ for an $n$-bit security level.
- **Public values that must not repeat** (a CTR or GCM nonce, a salt) need uniqueness; unpredictability may not matter, and a counter can be better than a random number.
- **Public values that must be unpredictable in advance** (a CBC initialisation vector, a protocol challenge) may be revealed once used.

Statistical quality, the property simulation needs, is not on the list. A generator can produce perfectly uniform-looking output and be useless for cryptography, because its state can be reconstructed from its output. An example is given in [[#sec-lcg]].

::: definition Min-entropy {#def-min-entropy}
Let $X$ be a random variable with finitely many values. Its **Shannon entropy** is $H(X) = -\sum_x \Prob[X = x]\log_2 \Prob[X = x]$, and its **min-entropy** is
$$
H_\infty(X) = -\log_2 \max_x \Prob[X = x] .
$$
:::

::: proposition Min-entropy measures guessing {#prop-guess}
An adversary who knows the distribution of $X$ and makes one guess succeeds with probability at most $2^{-H_\infty(X)}$, and with $q$ guesses with probability at most $q \cdot 2^{-H_\infty(X)}$. Moreover $H_\infty(X) \le H(X)$.
:::

::: proof
Any single guess $x$ is correct with probability $\Prob[X = x] \le \max_x \Prob[X = x] = 2^{-H_\infty(X)}$, and the events that the first, second, … guess is correct are disjoint, so their probabilities add. For the inequality, every value has $\Prob[X = x] \le 2^{-H_\infty(X)}$, so $-\log_2 \Prob[X = x] \ge H_\infty(X)$; Shannon entropy is the average of the left side over $X$.
:::

Shannon entropy describes the average case and min-entropy the worst case, and it is the worst case an attacker goes for.

::: example Two entropies of one key {#ex-entropies}
A flawed generator outputs the all-zero 128-bit key with probability $1/2$ and a uniform 128-bit key otherwise. Compute both entropies. Then do the same for 4-digit PINs where $10\%$ of users choose 1234 and the rest choose uniformly among the other $9{,}999$.
::: solution
*Key.* The most likely value is the zero key, with probability just over $1/2$, so $H_\infty \approx 1$ bit: one guess breaks half of all keys. The Shannon entropy is about $1 + \tfrac12 \cdot 128 = 65$ bits (one bit for the choice of branch, plus half the time 128 bits), which sounds respectable and means nothing for security.

*PIN.* $H_\infty = -\log_2 0.1 = 3.32$ bits, against $\log_2 10^4 = 13.29$ for uniform PINs and a Shannon entropy of $12.43$ bits. An attacker allowed three tries succeeds against $10\%$ of cards with the first one.
:::
:::

::: widget plot
f: -(x*log2(x) + (1-x)*log2(1-x)); -log2(max(x, 1-x))
x: 0.01, 0.99
y: 0, 1.05
labels: H(X); H_\infty(X)
vlines: 0.75
caption: Shannon entropy and min-entropy of one biased bit that is 1 with probability $x$. They agree only at $x = 1/2$ (one bit) and at the ends. At $x = 0.75$, marked, the bit has $0.81$ bits of Shannon entropy and only $0.415$ bits of min-entropy, so a 256-bit key needs at least $256/0.415 \approx 617$ such bits. Entropy estimates for cryptography must use the lower curve.
:::

The working rule is that a key for $n$-bit security must come from at least $n$ bits of min-entropy. A passphrase of words chosen uniformly from a list of $7{,}776$ has $\log_2 7776 = 12.92$ bits per word, so a 128-bit key needs $10$ words; a memorable phrase chosen by a person has far less than its length suggests.

## Entropy sources and conditioning

A deterministic computer gets unpredictability from physical processes it cannot fully model. Operating systems collect the timing of interrupts from disks, network cards and input devices, measured with a high-resolution counter whose low bits vary unpredictably. Hardware provides dedicated sources: circuits that amplify thermal noise or sample free-running oscillators, exposed on x86 processors since about 2012 through the `RDRAND` and `RDSEED` instructions and present in most security chips. The standard model of an **entropy source** (NIST SP 800-90B) has three parts: a **noise source**; **health tests** that run continuously and raise an alarm if the source gets stuck or grossly biased; and optional **conditioning**.

Raw noise is neither uniform nor independent. Conditioning (or **extraction**) turns many weakly random bits into fewer nearly uniform ones. The oldest method is due to von Neumann (1951).

::: proposition Von Neumann's extractor {#prop-vn}
Let $b_1, b_2, \dots$ be independent bits, each equal to 1 with the same unknown probability $p \in (0, 1)$. Read them in non-overlapping pairs; output $0$ for the pair $01$, $1$ for the pair $10$, and nothing for $00$ or $11$. The output bits are independent and uniform, and each pair yields an output with probability $2p(1-p)$.
:::

::: proof
The pair $01$ has probability $(1-p)p$ and the pair $10$ has probability $p(1-p)$: the same. So conditioned on a pair producing output, it is $0$ or $1$ with probability $1/2$ each. Different pairs use disjoint, independent input bits, so the outputs are independent. A pair produces output with probability $2p(1-p)$.
:::

The proof needs independence and a constant bias, which real noise lacks, and the yield is at most one bit per four. Modern systems instead feed the raw samples through a cryptographic hash or a block-cipher-based compression function: if the input has at least, say, $2n$ bits of min-entropy and the hash behaves like a random function, the $n$-bit output is indistinguishable from uniform. The hash also lets a system **mix** several sources safely: the result is unpredictable if *any one* input is, which is why the sound way to use a hardware generator you do not fully trust is to hash it together with other sources and not to use it alone ([[#exr-xor]]).

The hard part is knowing how much min-entropy the input contains. No test can measure it from samples alone (a sequence may be perfectly predictable to someone who knows how it was made), so estimates rest on a physical model of the source and are deliberately conservative.

## Deterministic random bit generators

Physical entropy arrives slowly, a few hundred to a few thousand bits per second on an ordinary machine. Applications want far more. The bridge is the pseudorandom generator of [[cryptography/computational-security#def-prg]], extended to keep state, produce output on demand and absorb new entropy.

::: definition DRBG and its security goals {#def-drbg}
A **deterministic random bit generator** (DRBG) has a secret state $S$ and three operations: $\mathsf{Instantiate}(\mathit{seed})$ sets $S$ from a seed with enough min-entropy; $\mathsf{Generate}$ returns output and replaces $S$ by a new state; $\mathsf{Reseed}(\mathit{entropy})$ mixes fresh entropy into $S$. We ask for:

- **Pseudorandomness**: if the seed is unknown, the output is computationally indistinguishable from uniform.
- **Forward security** (backtracking resistance): an adversary who learns $S$ at some time cannot distinguish *earlier* outputs from uniform.
- **Backward security** (prediction resistance, or recovery): after a compromise of $S$, a reseed with enough fresh entropy makes later outputs unpredictable again.
:::

Forward security requires the state update to be one-way: if the next state were an invertible function of the current one, a stolen state could be run backwards. Backward security cannot be had from computation alone; it needs new entropy, and it needs that entropy in a single sufficient dose. If a compromised generator is reseeded with 8 fresh bits at a time and produces output in between, the adversary tests the $256$ possibilities against each output and keeps up indefinitely. Good designs accumulate entropy in a pool and reseed only with at least 128 bits at once.

NIST SP 800-90A standardises three constructions, which differ in the primitive used:

- **Hash_DRBG** holds a counter-like value $V$ and outputs $\mathrm{Hash}(V), \mathrm{Hash}(V+1), \dots$, then updates $V$ by hashing.
- **HMAC_DRBG** holds a key $K$ and a value $V$; output blocks are the chain $V \gets \mathrm{HMAC}_K(V)$, and after each request $K$ and $V$ are replaced using HMAC under the old key.
- **CTR_DRBG** holds a block-cipher key and counter, outputs the cipher in counter mode ([[cryptography/block-ciphers#thm-ctr-cpa]]), and after each request uses further counter blocks as the new key and counter.

Operating-system generators mostly follow the last pattern with a stream cipher. The design known as **fast key erasure** keeps a ChaCha20 key; each request runs the cipher, uses the first 32 bytes of keystream as the next key, hands the rest to the caller, and wipes the old key. One-wayness of the update is then the pseudorandomness of the cipher.

::: example A toy HMAC-based generator {#ex-hmac-drbg}
Implement the structure of HMAC_DRBG with HMAC-SHA-256 ([[cryptography/hash-mac#def-hmac]]) and show that it is deterministic, that reseeding changes the stream, and where forward security comes from.
::: solution
```python
import hmac, hashlib

class HmacDrbg:                            # structure of HMAC_DRBG (SP 800-90A), simplified
    def __init__(self, seed):
        self.K, self.V = bytes(32), b"\x01" * 32
        self._update(seed)

    def _h(self, data):
        return hmac.new(self.K, data, hashlib.sha256).digest()

    def _update(self, data=b""):           # mix data into (K, V), one-way
        self.K = self._h(self.V + b"\x00" + data); self.V = self._h(self.V)
        if data:
            self.K = self._h(self.V + b"\x01" + data); self.V = self._h(self.V)

    def reseed(self, entropy):
        self._update(entropy)

    def generate(self, n):
        out = b""
        while len(out) < n:
            self.V = self._h(self.V); out += self.V
        self._update()                     # new K, V: old state is unrecoverable
        return out[:n]

g = HmacDrbg(b"toy seed: 32 bytes would come from the OS")
print(g.generate(8).hex(), g.generate(8).hex())
g2 = HmacDrbg(b"toy seed: 32 bytes would come from the OS")
print(g2.generate(8).hex())                # same seed, same output: deterministic
g2.reseed(b"fresh entropy")
print(g2.generate(8).hex())                # diverges after reseeding
```

```console
$ python3 drbg.py
c28b3266e9c09c25 21d14f7e21140f58
c28b3266e9c09c25
b251fcef4d7fa516
```

Two instances with the same seed produce the same bytes: all the unpredictability is in the seed. After `generate`, the key $K$ under which the output was computed has been overwritten by $\mathrm{HMAC}_K(V \,\|\, \texttt{00})$; recovering the old $K$ from the new state means inverting HMAC, so a later compromise does not reveal earlier output. The listing omits parts of the standard (reseed counter, request limits) and is for study only.
:::
:::

::: quiz
A server's DRBG state is copied by an attacker at noon. The DRBG is forward-secure and is reseeded from the kernel with 256 bits of entropy at 12:05. Which outputs can the attacker predict or reconstruct?

- [ ] Everything generated before noon and until 12:05.
- [x] Only what is generated between noon and the reseed at 12:05.
- [ ] Everything, since a DRBG is deterministic.
- [ ] Nothing, since the state is not the key.
::: solution
Forward security protects outputs generated before the compromise, because the state update is one-way. From noon the attacker can run the generator forward and predict every output, until fresh entropy it does not know is mixed in. The reseed at 12:05, being a single dose of 256 bits, restores unpredictability.
:::
:::

## Operating-system interfaces

The kernel is the right place for the generator: it sees the hardware events, it can protect the state from applications, and one well-reviewed implementation serves everyone. As of 2026 the main interfaces are these.

- **Linux**: the `getrandom()` system call (since kernel 3.17, 2014) returns bytes from the kernel's ChaCha20-based generator and, by default, blocks only until the generator has been seeded once after boot. `/dev/urandom` returns the same stream but never blocks, even before seeding. `/dev/random` used to block whenever an internal "entropy estimate" ran low; since kernel 5.6 (2020) it behaves like `getrandom()`.
- **BSD systems and macOS** provide `getentropy()` and `arc4random()`; **Windows** provides `BCryptGenRandom`, built on an AES-based CTR_DRBG.

Language libraries wrap these: `secrets` and `os.urandom` in Python, `crypto/rand` in Go, `java.security.SecureRandom`, `crypto.getRandomValues` in browsers. The general-purpose generators (`rand()`, `random.random()`, `Math.random()`, the Mersenne Twister) are built for speed and statistics and must never produce a key or nonce.

The old advice to prefer a blocking device because entropy is "used up" by output was a misunderstanding: once a DRBG holds 256 unknown bits, its output is good for any realistic amount of data. The real problem is the moment *before* that.

::: warning The boot-time entropy problem
A generator is only dangerous when it has never been seeded, and that is exactly the state of a device at first boot. An embedded router or a freshly cloned virtual machine has no keyboard, no disk seek noise and no saved seed file, and its boot sequence is nearly identical on every unit. If it generates its long-term keys in the first seconds of life from a non-blocking interface, thousands of units draw from almost the same state. Use an interface that waits for initial seeding (`getrandom()`), carry a seed file across reboots, provide a hardware noise source, and delay key generation until the generator reports that it is ready. Cloned and restored virtual machines have the reverse problem, a *duplicated* state, and must be reseeded on resumption.
:::

## How generators have failed

The failures below have one shape. The algorithm that consumed the randomness was sound; the seed had far less min-entropy than its length; nothing visible went wrong until someone counted the possibilities.

**Netscape, 1995.** The first widely used SSL implementation seeded its generator from the time of day, the process ID and the parent process ID. Ian Goldberg and David Wagner, then graduate students, reverse-engineered the procedure and observed that these quantities are largely known or guessable: the time in seconds is public, the process IDs are small numbers, and only the microseconds are really uncertain. By their estimate the seed had at most about 47 bits of unpredictability and, for an attacker with an account on the same machine, around 20, so session keys could be found in minutes or less. Time and process identifiers are not entropy.

**Debian OpenSSL, 2006–2008.** In September 2006 a Debian maintainer removed two lines from the OpenSSL package because a memory checker reported that they read uninitialised memory. One of those lines was the call that mixed all incoming seed material into the generator's pool. After the change, the only value that still varied between runs was the process ID. Luciano Bello discovered the problem in May 2008 (CVE-2008-0166). For twenty months, every key generated on Debian and its derivatives, including Ubuntu, had been drawn from a set that could be listed in advance.

::: example Counting the Debian keys {#ex-debian}
On the affected systems the process ID ranged from $1$ to $32{,}767$. How many distinct keys could the generator produce for a given architecture, key type and key size? How does that compare with the intended security of a 2048-bit RSA key, and what could an attacker do?
::: solution
The generator's output was a deterministic function of the process ID (and of fixed properties of the platform, such as word size and byte order), so there were at most $32{,}767$ keys of each kind: under $15$ bits of min-entropy where the key was supposed to offer about $112$ bits of security. Lists of all the possible SSH and TLS key pairs for the common sizes were generated within days. With such a list, an attacker finds the private key for a public key by table lookup, and can log in wherever a weak public key is authorised.

The damage went further than keys *generated* on Debian. DSA signatures need a secret nonce, so a strong DSA key that had merely been *used* on an affected machine was exposed through its predictable nonces, by the calculation of [[cryptography/signatures#ex-nonce-reuse]]. The repair was to regenerate every key and to blocklist the known weak ones.
:::
:::

**Android and Bitcoin, 2013.** In August 2013 the Bitcoin developers warned that wallets on Android were at risk: the platform's `SecureRandom` implementation could fail to seed itself properly, so different signatures were made with the same ECDSA nonce. Repeated nonces show as repeated $r$ values on the public blockchain, and two such signatures give the private key by simple algebra. Coins were stolen from affected addresses before the applications and the platform were fixed. Deterministic nonces (RFC 6979, EdDSA), treated in [[applied-cryptography/signature-failures]], remove signing's dependence on the generator.

**Shared primes in embedded devices, 2012.** Two teams (Heninger, Durumeric, Wustrow and Halderman; and Lenstra and co-authors) collected millions of RSA public keys from TLS and SSH servers across the Internet and computed greatest common divisors between them. Two honestly generated moduli share a prime with negligible probability; yet the first team recovered private keys for about $0.5\%$ of the TLS hosts in their scan. The cause was the boot-time problem of the warning above, in routers, firewalls and other headless devices. A device with almost no entropy generates the same first prime $p$ as its siblings; by the time it generates the second prime some entropy (a packet arrival, a clock tick) has trickled in, and the $q$ values differ. Then $N_1 = pq_1$ and $N_2 = pq_2$, and $\gcd(N_1, N_2) = p$ factors both. With toy numbers: $\gcd(10403, 10807) = 101$, so $10403 = 101 \cdot 103$ and $10807 = 101 \cdot 107$. A batch algorithm computes the gcds for millions of keys in hours ([[applied-cryptography/factoring-and-rsa]]).

::: widget plot
f: 1 - exp(-2^(2*x - b - 1))
x: 0, 24
y: 0, 1
sliders: b=16:8:48:1
labels: \Pr[\text{two devices share a seed}]
hlines: 0.5
caption: The probability that at least two of $2^x$ devices start from the same generator state, when each has only $b$ bits of entropy at the moment it generates its key (the birthday bound of [[cryptography/hash-mac#thm-birthday]]). With $b = 16$ a collision is likely among a few hundred devices. Each extra bit of entropy moves the curve right by only half a bit, so a manufacturer shipping a million units ($x \approx 20$) needs well over 40 bits before collisions become rare.
:::

## Dual_EC_DRBG: a generator with a trapdoor

The 2006 edition of NIST SP 800-90 contained a fourth generator, **Dual_EC_DRBG**, based on elliptic curves. It is studied today because its structure allows whoever chose its constants to predict its output.

The generator uses a NIST curve such as P-256 and two fixed points $P$ and $Q$ given in the standard. Its state is an integer $s$. To produce output it computes
$$
s \gets x(sP), \qquad r \gets x(sQ),
$$
where $x(\cdot)$ is the $x$-coordinate of a point, and outputs $r$ with its top 16 bits removed (30 bytes of 32). The security argument is that recovering $s$ from $sQ$ is a discrete logarithm problem.

Now suppose someone knows an integer $d$ with $P = dQ$. Since $Q$ generates a group of prime order, such a $d$ always exists; the question is only whether anybody knows it. Given one output block, that person guesses the 16 missing bits ($2^{16}$ candidates), reconstructs the point $R = sQ$ from its $x$-coordinate, and computes
$$
dR = d(sQ) = s(dQ) = sP ,
$$
whose $x$-coordinate is the generator's *next state*. From then on every output is predictable. Dan Shumow and Niels Ferguson pointed this out in a short talk in 2007. The standard did not say how $P$ and $Q$ had been chosen. Generating $Q$ verifiably at random (by hashing a public string to a point, say) would have shown that nobody knew $d$.

::: example The trapdoor on a toy curve {#ex-dualec}
On the toy curve $y^2 = x^3 + x + 24$ over $\Z_{1019}$, which has prime order $1009$, let $Q = (4, 85)$ and $P = 123\,Q$, and let the generator output the low 8 bits of each 10-bit value $x(sQ)$. Show that someone who knows $d = 123$ predicts the output stream from one output. (The group law is that of [[applied-cryptography/elliptic-curve-arithmetic]].)
::: solution
```python
p, a, b, n = 1019, 1, 24, 1009          # toy curve y^2 = x^3 + x + 24, prime order n

def add(P, Q):                          # affine addition; None is the point at infinity
    if P is None: return Q
    if Q is None: return P
    (x1, y1), (x2, y2) = P, Q
    if x1 == x2 and (y1 + y2) % p == 0: return None
    lam = (3*x1*x1 + a) * pow(2*y1, -1, p) if P == Q else (y2 - y1) * pow(x2 - x1, -1, p)
    x3 = (lam*lam - x1 - x2) % p
    return x3, (lam*(x1 - x3) - y1) % p

def mul(k, P):
    R = None
    while k:
        if k & 1: R = add(R, P)
        P, k = add(P, P), k >> 1
    return R

def lift(x):                            # a point with this x-coordinate, if any
    r = (x**3 + a*x + b) % p
    y = pow(r, (p + 1) // 4, p)         # square root, valid since p = 3 mod 4
    return (x, y) if y*y % p == r else None

Q = lift(4)
d = 123                                 # the designer's secret
P = mul(d, Q)                           # published constants: P and Q

def dual_ec(s, count):                  # state s; each output keeps 8 of 10 bits
    out = []
    for _ in range(count):
        s = mul(s, P)[0]                # next state = x(s P)
        out.append(mul(s, Q)[0] & 0xFF) # output = low bits of x(s Q)
    return out

o = dual_ec(777, 5)
print("outputs:", o)
for hi in range(4):                     # guess the 2 truncated bits of the first output
    R = lift(o[0] + (hi << 8))
    if R:
        s = mul(d, R)[0]                # d (s Q) = s P, whose x is the next state
        print(hi, mul(s, Q)[0] & 0xFF, dual_ec(s, 3))
```

```console
$ python3 dual_ec_toy.py
outputs: [129, 10, 77, 221, 30]
0 10 [77, 221, 30]
3 85 [138, 251, 51]
```

The secret seed $777$ is never used by the last loop. Two of the four guesses for the missing bits give a point on the curve. For the guess $0$, multiplying by $d$ yields a state that reproduces the second output, $10$, and then the rest of the stream; the guess $3$ is rejected by the second output. Without $d$, getting from $R = sQ$ to $sP$ is a Diffie–Hellman problem. In the real generator there are $2^{16}$ guesses and about 30 bytes of output are needed to confirm one, which a single TLS handshake nonce nearly supplies.
:::
:::

In September 2013, newspapers reporting on documents disclosed by Edward Snowden wrote that the NSA had worked to insert a weakness into a 2006 NIST standard, which was identified as Dual_EC_DRBG. NIST advised against using the generator and removed it from the standard in 2015. No party has published the value $d$, so the existence of a trapdoor key remains an inference from the design and the reports.

The clearest demonstration came from elsewhere. In December 2015 Juniper Networks announced that it had found unauthorised code in ScreenOS, the operating system of its NetScreen firewalls. ScreenOS used Dual_EC_DRBG with a point $Q$ of Juniper's own choosing. Analysis by Checkoway and co-authors (2016) showed that the unauthorised change had replaced that $Q$ with another, so that whoever made the change, knowing the corresponding $d$, could passively decrypt VPN traffic; and that a second generator meant to post-process the output did not in fact do so.

## Linear congruential generators {#sec-lcg}

The generators in standard libraries are designed for simulation. The simplest is the **linear congruential generator** (LCG)
$$
x_{i+1} = a x_i + c \bmod m .
$$
If the whole state is output, one value predicts all later ones when $a$, $c$, $m$ are known, and a few values reveal unknown parameters by linear algebra ([[#exr-lcg]]). Libraries therefore output only the high bits of the state. The C function `lrand48`, for example, has a 48-bit state with $m = 2^{48}$ and returns the top 31 bits, hiding 17.

Truncation does not help. Write $x_i = 2^k y_i + z_i$, where $y_i$ is the output and $0 \le z_i < 2^k$ the hidden part. Two consecutive outputs give
$$
z_2 \equiv a z_1 + t \pmod m, \qquad t = a\,2^k y_1 + c - 2^k y_2 ,
$$
with $t$ known. The pairs $(e_1, e_2)$ with $e_2 \equiv a e_1 \pmod m$ form a **lattice** $L$ in the plane, spanned by $(1, a)$ and $(0, m)$, and the solutions $(z_1, z_2)$ of the congruence are the points of the shifted lattice $(0, t) + L$. The true hidden parts are the solution lying in the small box $[0, 2^k)^2$.

::: proposition Uniqueness of the small solution {#prop-lcg}
If every non-zero vector of $L$ is longer than $\sqrt 2 \cdot 2^k$, then the congruence $z_2 \equiv a z_1 + t \pmod m$ has at most one solution with $0 \le z_1, z_2 < 2^k$.
:::

::: proof
Let $(z_1, z_2)$ and $(z_1', z_2')$ be two solutions in the box. Subtracting the congruences, $z_2 - z_2' \equiv a(z_1 - z_1') \pmod m$, so the difference is a vector of $L$. Each of its coordinates is less than $2^k$ in absolute value, so its length is less than $\sqrt 2 \cdot 2^k$. By hypothesis it must be the zero vector.
:::

A lattice of determinant $m$ in the plane typically has shortest vector of length about $\sqrt m$, so the condition holds roughly when $2^k < \sqrt{m/2}$: when fewer than half the bits are hidden. Finding the solution is a closest-vector problem, which in two dimensions is solved exactly by reducing the basis (the Lagrange–Gauss algorithm, a two-dimensional relative of Euclid's) and rounding. With more outputs the lattice has more dimensions and tolerates more hidden bits (Frieze, Håstad, Kannan, Lagarias and Shamir, 1988); the same technique reappears in the attacks on biased ECDSA nonces in [[applied-cryptography/signature-failures]].

::: example Recovering a truncated LCG state {#ex-lcg}
A toy generator has $m = 2^{20}$, $a = 677733$, $c = 12345$ and outputs the top 12 bits of each state. From two consecutive outputs, recover the full 20-bit state.
::: solution
```python
from fractions import Fraction
m, a, c = 1 << 20, 677733, 12345        # toy LCG x' = a x + c mod 2^20; output = top 12 bits

def reduce2(u, v):                      # Lagrange-Gauss reduction of a 2-D lattice basis
    while True:
        if u[0]**2 + u[1]**2 > v[0]**2 + v[1]**2: u, v = v, u
        q = round(Fraction(u[0]*v[0] + u[1]*v[1], u[0]**2 + u[1]**2))
        if q == 0: return u, v
        v = (v[0] - q*u[0], v[1] - q*u[1])

def closest(u, v, w):                   # Babai rounding: lattice vector near w
    det = u[0]*v[1] - u[1]*v[0]
    i = round(Fraction(w[0]*v[1] - w[1]*v[0], det))
    j = round(Fraction(u[0]*w[1] - u[1]*w[0], det))
    return (i*u[0] + j*v[0], i*u[1] + j*v[1])

x1 = 0xBEEF5                            # secret state
x2 = (a*x1 + c) % m
y1, y2 = x1 >> 8, x2 >> 8               # what the observer sees
u, v = reduce2((1, a), (0, m))          # lattice of pairs (e1, e2) with e2 = a e1 mod m
t = (a*(y1 << 8) + c - (y2 << 8)) % m   # known: z2 = a z1 + t (mod m), 0 <= z1, z2 < 256
w = (-128, t - 128)                     # particular solution (0, t), recentred on the box
l = closest(u, v, w)
z1, z2 = -l[0], t - l[1]
print(u, v, t)
print(z1, z2, hex((y1 << 8) + z1), (y1 << 8) + z1 == x1)
```

```console
$ python3 lcg_toy.py
(82, -422) (2361, 637) 679225
245 226 0xbeef5 True
```

The reduced basis has shortest vector $(82, -422)$, of length about $430$, which exceeds $\sqrt 2 \cdot 256 \approx 362$, so by [[#prop-lcg]] the solution in the box is unique. The code looks for the point of $(0, t) + L$ nearest the centre $(128, 128)$ of the box and finds $z_1 = 245 = \texttt{0xF5}$, $z_2 = 226$: the hidden low bytes. Knowing $x_1$ gives every later output. Here $2^8$ guesses would also have worked; the lattice method is the one that scales.
:::
:::

This is not only a classroom matter. According to a report published in October 2026 and discussed in [[applied-cryptography/curve-standards]], the long-unexplained seeds from which the NIST prime curves were derived appear to have been successive outputs of `lrand48` seeded with a timestamp.

## Statistical tests and their limits

Test suites such as the NIST SP 800-22 battery, Diehard and TestU01 check a sequence for departures from uniformity: the balance of zeros and ones, the lengths of runs, the frequencies of patterns, correlations. They catch a broken noise source or a gross implementation error. They cannot certify a generator, because unpredictability is a statement about what an *adversary* can compute, not about the output's statistics.

::: example Two generators and two tests {#ex-tests}
Apply the monobit test and the runs test to a million bits from (a) SHA-256 applied to the counter $0, 1, 2, \dots$ and (b) the lowest bit of the LCG of [[#ex-lcg]].
::: solution
```python
import hashlib, math

def monobit_z(bits):                    # (ones - n/2) / sqrt(n/4); |z| < 3 passes
    return (sum(bits) - len(bits) / 2) / math.sqrt(len(bits) / 4)

def runs_z(bits):                       # number of runs, compared with (n + 1) / 2
    n = len(bits)
    runs = 1 + sum(bits[i] != bits[i + 1] for i in range(n - 1))
    return (runs - (n + 1) / 2) / math.sqrt((n - 1) / 4)

def sha_counter(nbytes):                # SHA-256 of 0, 1, 2, ...: no secret at all
    out = b"".join(hashlib.sha256(str(i).encode()).digest() for i in range(nbytes // 32))
    return [(byte >> k) & 1 for byte in out for k in range(8)]

def lcg_low_bit(n, x=1):                # lowest bit of x' = 677733 x + 12345 mod 2^20
    bits = []
    for _ in range(n):
        x = (677733 * x + 12345) % (1 << 20)
        bits.append(x & 1)
    return bits

for name, bits in (("sha256(counter)", sha_counter(125_024)), ("LCG low bit", lcg_low_bit(1_000_000))):
    print(f"{name:16} n = {len(bits)}  monobit z = {monobit_z(bits):+.2f}  runs z = {runs_z(bits):+.2f}")
```

```console
$ python3 tests.py
sha256(counter)  n = 1000192  monobit z = -0.33  runs z = +0.44
LCG low bit      n = 1000000  monobit z = +0.00  runs z = +1000.00
```

Generator (b) passes the monobit test perfectly and fails the runs test spectacularly: with $a$ and $c$ odd, its low bit alternates $0, 1, 0, 1, \dots$, exactly balanced and completely predictable. One test passed proves little. Generator (a) passes both, and would pass every test in every suite, yet it contains no secret at all: anyone can compute its output. Tests detect some bad generators; they never show that a generator is good.
:::
:::

## Practical rules

1. **Get random bytes from the operating system** (`getrandom`, `secrets`, `crypto/rand`), through an interface that waits for initial seeding. Never use a general-purpose generator for secrets, and never seed from time, process IDs or other guessable values.
2. **Do not write your own generator.** A userspace generator, if unavoidable, must be reseeded after `fork` and after a virtual machine is cloned or resumed.
3. **Generate long-term keys late**, after the system has entropy, and on devices without good sources provision a per-device seed at manufacture.
4. **Reduce dependence on randomness** where a design allows: deterministic signature nonces, misuse-resistant encryption ([[applied-cryptography/symmetric-cryptanalysis]]), counters for values that need only be unique.
5. **Prefer constants with a verifiable origin.** Unexplained parameters ask for trust that an explanation would make unnecessary.

::: quiz
A firmware image generates its TLS key on first boot by seeding the C library's `rand()` with the current time in seconds and the device's serial number. The output passes a statistical test suite. Why is the key weak?

- [ ] Because `rand()` output fails statistical tests.
- [ ] Because the key is too short.
- [x] Because the seed is guessable: boot times lie in a small range and serial numbers are structured, so an attacker can enumerate seeds and regenerate the key.
- [ ] Because TLS keys must come from a hardware generator.
::: solution
The key's min-entropy is at most that of the seed. A manufacturing window of a few months is about $2^{23}$ seconds, and a serial number is often printed on the case or sequential, so the search is small. Statistical quality is irrelevant once the seed can be guessed.
:::
:::

::: history
John von Neumann's remark of 1951 that anyone who considers arithmetical methods of producing random digits is "in a state of sin" came with his extractor of [[#prop-vn]]. Blum and Micali (1982) and Yao (1982) defined pseudorandom generators by unpredictability, replacing statistical tests with computational indistinguishability. Goldberg and Wagner's analysis of Netscape (1995–96) was the first widely noticed failure in practice; Yarrow (1999) and Fortuna (2003) introduced the entropy pooling and reseeding policies that operating systems still follow. The Debian bug (2008), the Internet-wide key surveys (2012) and the Dual_EC_DRBG affair (2007–2015) turned random number generation from an afterthought into a reviewed component with a single trusted source per system.
:::

## Where this leads

[[applied-cryptography/signature-failures]] shows that ECDSA is the scheme most sensitive to its generator: nonces that are repeated, or merely biased by a bit or two, reveal the private key through the same lattice methods as [[#ex-lcg]]. [[applied-cryptography/curve-standards]] takes up verifiable constants and the origin of the NIST curve seeds, and [[applied-cryptography/side-channels]] the blinding and masking that consume fresh randomness at run time.

::: summary
- Cryptographic randomness means **unpredictability**, measured by **min-entropy**; an adversary's guessing probability is at most $2^{-H_\infty}$, and Shannon entropy can be much larger ([[#def-min-entropy]], [[#prop-guess]], [[#ex-entropies]]).
- An **entropy source** is a noise source with health tests and conditioning; hashing extracts near-uniform bits and safely mixes sources ([[#prop-vn]]).
- A **DRBG** stretches a seed; it should be forward-secure through a one-way state update and recover from compromise by reseeding with enough entropy at once ([[#def-drbg]], [[#ex-hmac-drbg]]).
- Use the **operating system's generator** through an interface that waits for seeding; the dangerous moment is first boot.
- The classic failures (**Netscape**, **Debian OpenSSL**, **Android**, **shared RSA primes**) were all seeds with far less entropy than their length ([[#ex-debian]]).
- **Dual_EC_DRBG** lets anyone who knows $d$ with $P = dQ$ compute the next state from one output ([[#ex-dualec]]); unexplained constants are a risk.
- **Truncated LCGs** are recovered by lattice methods ([[#prop-lcg]], [[#ex-lcg]]), and **statistical tests** cannot establish unpredictability ([[#ex-tests]]).
:::

## Exercises

::: exercise A loaded die {level=1 check="1"}
A die shows 6 with probability $1/2$ and each other face with probability $1/10$. What is the min-entropy of one roll, in bits? (Enter the number.)
::: solution
The most likely outcome has probability $1/2$, so $H_\infty = -\log_2(1/2) = 1$ bit. The Shannon entropy is $\tfrac12 \cdot 1 + \tfrac12 \log_2 10 \approx 2.16$ bits, and a fair die has $\log_2 6 \approx 2.58$.
:::
:::

::: exercise Words for a key {level=1 check="20"}
How many words drawn uniformly and independently from a list of $7{,}776$ are needed for a passphrase with at least 256 bits of min-entropy? (Enter the number.)
::: solution
Each word contributes $\log_2 7776 = 12.92$ bits, and $256/12.92 = 19.8$, so $20$ words. Independence and uniformity matter: words chosen by a person to form a sentence have much less.
:::
:::

::: exercise Yield of von Neumann's extractor {level=2 check="90"}
A noise source produces independent bits that are 1 with probability $0.9$. How many output bits does [[#prop-vn]] give on average from $1{,}000$ input bits? (Enter the number.) Compare with the min-entropy of the input.
::: solution
There are $500$ pairs, each producing output with probability $2 \cdot 0.9 \cdot 0.1 = 0.18$: $90$ bits on average. The input has $-\log_2 0.9 = 0.152$ bits of min-entropy per bit, $152$ in total, so the extractor recovers a little over half of what is there, in exchange for needing no knowledge of the bias.
:::
:::

::: exercise Shared primes {level=2 check="101"}
Two devices publish the RSA moduli $N_1 = 10403$ and $N_2 = 10807$. Compute $\gcd(N_1, N_2)$ with Euclid's algorithm and factor both. (Enter the common prime.)
::: solution
$10807 - 10403 = 404$; $10403 = 25 \cdot 404 + 303$; $404 = 303 + 101$; $303 = 3 \cdot 101$. The gcd is $101$, so $N_1 = 101 \cdot 103$ and $N_2 = 101 \cdot 107$. Neither owner did anything wrong individually; the fault is the shared generator state.
:::
:::

::: exercise Colliding seeds {level=2 check="7.6"}
A device model has 16 bits of entropy at first boot, and $1{,}000$ units are deployed. What is the expected number of pairs of units with identical initial state? (Enter the number to one decimal place.)
::: solution
There are $\binom{1000}{2} = 499{,}500$ pairs, each colliding with probability $2^{-16}$: $499{,}500/65{,}536 \approx 7.6$ pairs. The probability of at least one collision is $1 - e^{-7.6} \approx 0.9995$.
:::
:::

::: exercise An LCG with unknown parameters {#exr-lcg level=2 check="15"}
A generator $x_{i+1} = ax_i + c \bmod 101$ outputs its full state: $5, 95, 92, 82$. Find $a$ and $c$ and predict the next output. (Enter the next output.)
::: solution
Subtracting consecutive equations removes $c$: $x_2 - x_1 \equiv a(x_1 - x_0)$, that is $-3 \equiv 98 \equiv 90a \pmod{101}$. Since $90^{-1} \equiv 55$ (as $90 \cdot 55 = 4950 = 49 \cdot 101 + 1$), $a = 98 \cdot 55 \bmod 101 = 37$. Then $c = x_1 - ax_0 = 95 - 185 \equiv 11$. Check: $37 \cdot 92 + 11 = 3415 = 33 \cdot 101 + 82$. The next output is $37 \cdot 82 + 11 = 3045 \equiv 15 \pmod{101}$.
:::
:::

::: exercise Mixing sources cannot hurt {#exr-xor level=3}
Let $X$ be uniform on $\{0,1\}^n$ and let $Y$ be any random variable on $\{0,1\}^n$ independent of $X$, possibly chosen by an adversary. Prove that $X \oplus Y$ is uniform and independent of $Y$. Why does the conclusion fail if $Y$ may depend on $X$, and what does that say about combining a hardware generator with other sources?
::: solution
For any $y$ and $z$, $\Prob[X \oplus Y = z \mid Y = y] = \Prob[X = z \oplus y \mid Y = y] = \Prob[X = z \oplus y] = 2^{-n}$, using independence for the middle step. So conditioned on every value of $Y$ the sum is uniform, which is the statement that $X \oplus Y$ is uniform and independent of $Y$.

If $Y$ may depend on $X$, take $Y = X$: then $X \oplus Y = 0$. So a malicious source that can observe the other inputs before producing its own can cancel them. Mixing by hashing all inputs together, with the suspect source unable to see the pool, avoids relying on any single source; using one hardware instruction alone as the generator gives its designer the position of $Y = X$.
:::
:::

::: exercise Enumerating a small seed space {level=3}
Write a toy key generator whose only seed is a process ID between $1$ and $32{,}767$, in the manner of the Debian flaw, and a program that, given only a public fingerprint of the key, recovers the process ID. What is the cost, and what would change it?
::: solution
```python
import hashlib, random

def toy_keygen(pid):                       # the flaw: the process ID is the only seed
    rng = random.Random(pid)
    return rng.getrandbits(64)             # stands in for a private key

def fingerprint(key):                      # stands in for the public key
    return hashlib.sha256(key.to_bytes(8, "big")).hexdigest()[:16]

target = fingerprint(toy_keygen(21187))    # all the observer sees
table = {fingerprint(toy_keygen(pid)): pid for pid in range(1, 32768)}
print(len(table), table[target])
```

```console
$ python3 small_seed.py
32767 21187
```

The table has one entry per possible seed and is built once; after that each key is identified by a lookup. The cost is proportional to the number of seeds, $2^{15}$ here, whatever the length of the key. Only more min-entropy in the seed changes it: each additional unknown bit doubles the table, and at 128 bits the enumeration is infeasible.
:::
:::

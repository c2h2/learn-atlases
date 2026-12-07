A security proof treats a cryptographic algorithm as a function: inputs go in, outputs come out, and the adversary sees only what the definition allows. A real device computing that function also takes a certain time, draws a certain current, and leaves traces in caches shared with other programs. None of this appears in the proof, and all of it can depend on the key. In 1996 Paul Kocher showed that the time taken by a modular exponentiation is enough to recover an RSA or Diffie–Hellman private key, without breaking any mathematical assumption. Information that an implementation reveals through its physical behaviour, and not through its specified outputs, is called a **side channel**.

This chapter explains how side channels arise and how implementations are written to close them. We work through Kocher's timing attack on a simulated toy leak and survey the main channels conceptually: remote timing, caches, power, and the length of an ECDSA nonce. The second half is about defences: **constant-time programming**, the Montgomery ladder, blinding, masking and testing. Every demonstration runs on a simulation written for the lesson, with a 16-bit modulus and a counter in place of a clock; nothing here measures real software. The aim is to recognise the vulnerable pattern and write the fixed one.

## The leakage model

::: definition Side channel and leakage {#def-leakage}
Let an implementation compute $y = f(k, x)$ for a secret $k$ and an input $x$ that the adversary knows or chooses. A **side channel** is an observable $L$ outside the specified output $y$: running time, the sequence of memory addresses touched, power drawn, electromagnetic emission. We model it as
$$
L = \ell(k, x) + \eta ,
$$
where $\ell$ is a deterministic **leakage function** fixed by the implementation and the hardware, and $\eta$ is measurement noise independent of $k$. The implementation is **constant-time** with respect to $L$ if $\ell(k, x)$ does not depend on $k$: for all secrets $k, k'$ and every public input $x$, $\ell(k, x) = \ell(k', x)$.
:::

"Constant-time" is a term of art. It does not mean that every call takes the same time, only that the time and the other observables are a function of public values alone: encrypting a longer message may take longer, because the length is public. Nor does noise make a leak safe. If $\ell$ depends on $k$, the mean of $L$ depends on $k$, and a mean can be estimated to any precision by averaging.

::: proposition Averaging defeats noise {#prop-averaging}
Suppose the leakage has mean $\mu$ or $\mu + \delta$, depending on a secret bit, and each measurement adds independent noise of variance $\sigma^2$. An adversary who compares the average of $n$ measurements with $\mu + \delta/2$ errs with probability at most $4\sigma^2/(n\delta^2)$.
:::

::: proof
The measurements are independent with variance $\sigma^2$, so their average $\bar L$ has variance $\sigma^2/n$ and mean $\mu$ or $\mu + \delta$. The decision is wrong only if $\bar L$ lies at least $\delta/2$ from its mean, and by Chebyshev's inequality $\Prob[\abs{\bar L - \E \bar L} \ge \delta/2] \le (\sigma^2/n)/(\delta/2)^2 = 4\sigma^2/(n\delta^2)$.
:::

So the number of measurements needed grows like $(\sigma/\delta)^2$: a signal one hundred times smaller than the noise needs on the order of $10^4$ to $10^5$ measurements, which a networked adversary can often collect in minutes.

::: widget plot
f: sqrt(n)/(s*sqrt(2*pi))*exp(-n*x^2/(2*s^2)); sqrt(n)/(s*sqrt(2*pi))*exp(-n*(x-1)^2/(2*s^2))
x: -4, 5
sliders: n=1:1:400:1; s=3:0.5:10
labels: \text{secret bit } 0; \text{secret bit } 1
vlines: 0.5
caption: The distribution of the average of $n$ timing measurements when a secret bit shifts the mean by $\delta = 1$ and each measurement has noise of standard deviation $s$. With $n = 1$ the curves overlap almost completely. Increase $n$: they narrow like $s/\sqrt n$ and separate at the threshold $0.5$. Raise $s$, and the $n$ needed grows like $s^2$ ([[#prop-averaging]]).
:::

The leak itself is usually a small, ordinary piece of code. The left-to-right exponentiation of [[cryptography/number-theory#alg-modexp]] squares for every exponent bit and multiplies only `if bit:` is set. The total number of operations therefore reveals how many 1 bits the exponent has, its **Hamming weight**: a 16-bit exponent that takes the minimum time has a single 1 bit after the leading one, which leaves 15 candidates out of $2^{15}$. Anything that observes the individual steps reveals the bits themselves.

## Kocher's timing attack

Kocher's insight was that the total time is enough, provided the time of each step depends on its operands, and in multi-precision arithmetic it does. A common case is **Montgomery multiplication**, which replaces division by $N$ with shifts and ends with a conditional correction: if the intermediate result is at least $N$, subtract $N$. This **extra reduction** happens for some operands and not for others. Its cost is tiny, but it is a deterministic function of the operands.

The adversary knows the input $m$ of each exponentiation and measures its total time $T = \sum_j t_j + \eta$, where $t_j$ is the time of the $j$-th squaring or multiplication. Suppose the leading exponent bits $d_0, \dots, d_{i-1}$ are already known. The adversary can then replay the computation up to that point for each $m$ and knows the intermediate value exactly. For each of the two possible values of the next bit $d_i$, it can compute what the following operation would be and whether it would need an extra reduction. One of the two predictions is about an operation that the device really performed.

::: proposition A correct guess reduces the variance {#prop-kocher}
Let $T = \sum_{j=1}^{s} t_j$, where the step times $t_j$ are independent random variables (over the choice of input) with variance $v$ each, and let $\hat t$ be a predicted step time. If the prediction is correct, $\hat t = t_j$ for some $j$, then $\Var(T - \hat t) = (s-1)v$. If $\hat t$ is the time of an operation that never happened, independent of all $t_j$ and also of variance $v$, then $\Var(T - \hat t) = (s+1)v$.
:::

::: proof
Variances of independent variables add. In the first case $T - \hat t = \sum_{j' \ne j} t_{j'}$ is a sum of $s - 1$ independent terms. In the second, $T - \hat t$ is a sum of the $s$ terms $t_j$ and the independent term $-\hat t$, and $\Var(-\hat t) = v$.
:::

The two hypotheses differ by a relative gap of $2/s$ in variance, which a few thousand samples can detect, for *each bit separately*. That is the heart of the attack. Exhaustive search over a $b$-bit exponent costs $2^b$; the timing attack makes $b$ binary decisions, each a small statistical test. A wrong decision shows itself: every later prediction is then of an operation that never happened, and the signal vanishes.

An equivalent test, due to Dhem and co-authors (1998), is easier to see in a simulation. Split the inputs into two groups according to whether the predicted operation would need an extra reduction. If the prediction describes a real operation, the "slow" group's mean time is larger; if not, the two means agree.

::: example A simulated timing leak, bit by bit {#ex-kocher-sim}
Simulate the attack on a toy device: a 16-bit modulus, a 16-bit secret exponent, Montgomery multiplication with the extra reduction, and a "clock" that counts extra reductions and adds Gaussian noise of standard deviation $1$. Recover the exponent bits from $4{,}000$ pairs (input, total time).
::: solution
The experiment is one Python file that models both the device and the analysis.

```python
import random, statistics
N, R = 64513, 1 << 16                 # toy 16-bit modulus (odd), Montgomery radix
Ninv = pow(-N, -1, R)

def mont(a, b):                       # Montgomery product and "was it slow?"
    t = a * b
    u = (t + (t * Ninv % R) * N) >> 16
    return (u - N, 1) if u >= N else (u, 0)     # operand-dependent extra step

def exp_time(m, bits):                # left-to-right square-and-multiply
    x, mm, t = R % N, m * R % N, 0    # t counts the extra subtractions
    for b in bits:
        x, e = mont(x, x); t += e
        if b:
            x, e = mont(x, mm); t += e
    return x, t

rng = random.Random(1)
d = [1] + [rng.randrange(2) for _ in range(15)]        # the secret exponent
msgs = [rng.randrange(1, N) for _ in range(4000)]
times = [exp_time(m, d)[1] + rng.gauss(0, 1) for m in msgs]   # noisy totals

def gap(prefix):                      # does the next squaring's cost show up?
    slow, fast = [], []
    for m, T in zip(msgs, times):
        x, _ = exp_time(m, prefix)
        (slow if mont(x, x)[1] else fast).append(T)
    return statistics.mean(slow) - statistics.mean(fast)

known = [1]
for i in range(1, 15):
    g0, g1 = gap(known + [0]), gap(known + [1])
    known.append(int(g1 > g0))
    if i <= 4: print(i, f"{g0:+.2f} {g1:+.2f}", known[-1])
print(known, known == d[:15])
```

```console
$ python3 timing_sim.py
1 +0.53 +0.02 0
2 +0.67 -0.11 0
3 -0.22 +0.59 1
4 +0.57 +0.05 0
[1, 0, 0, 1, 0, 1, 1, 1, 1, 0, 0, 1, 0, 1, 1] True
```

For each bit position the analysis extends the known prefix by a 0 and by a 1, replays the arithmetic, and predicts whether the *next squaring* would need the extra reduction. Under the right hypothesis the slow group is slower by roughly half a unit; under the wrong one the gap is near zero. The output shows the two gaps for the first four positions, then all recovered bits; the secret `d` is used only in the final comparison. The last bit has no following squaring; an analyst would try both values.

The totals in this run have variance about $5.3$. A difference of two group means over $n$ samples has standard error about $2\sigma/\sqrt n = 2\sqrt{5.3}/\sqrt{4000} \approx 0.07$, so a gap of $0.6$ stands eight standard errors clear. With 400 samples it would be under three, and some bits would be decided wrongly.
:::
:::

The simulated device has two faults: the `if b:` in `exp_time` makes the *sequence* of operations depend on the key, and the `if u >= N` in `mont` makes the *time of one operation* depend on its operands. The analysis above uses only the second, so removing the first alone would not help.

### Remote timing

In 2003 David Brumley and Dan Boneh showed that timing attacks do not need a device on a laboratory bench. Their target was the RSA private-key operation of a widely used TLS library, which used the Chinese remainder theorem and Montgomery multiplication. For a ciphertext $c$ just below a multiple of the secret prime $q$, the value $c \bmod q$ is large, and just above it, small; this changes the number of extra reductions by a measurable amount. By timing the server's replies to chosen ciphertexts they recovered the bits of $q$ from the top down, across a local network, with on the order of a million queries. With half the bits of a factor the rest follows by Coppersmith's method ([[applied-cryptography/factoring-and-rsa]]).

Network jitter is noise in the sense of [[#def-leakage]], so [[#prop-averaging]] applies: it raises the number of queries and does not remove the leak. The immediate response, base blinding, is described below and has been the default in mainstream RSA implementations since.

## Cache attacks on table lookups

A second channel, with much finer resolution, is the processor's **cache**. Memory is slow, so processors keep recently used memory in a small fast store organised in **lines** of, typically, 64 bytes. An access to a cached line takes around a nanosecond; an access to an uncached line takes tens to hundreds. The cache is shared: between processes on a core and, at its last level, between all the cores of a chip. One program can therefore learn which lines another has recently touched. If the *address* of a memory access depends on a secret, so does the cache state.

The classic case is software AES. As [[cryptography/block-ciphers]] describes, an AES round applies the S-box to each byte and then mixes columns. Fast software implementations merged these steps into four tables $T_0, \dots, T_3$, each with 256 entries of four bytes, so that a round became sixteen table lookups and some XORs. In the first round the lookups are at the indices
$$
x_i = p_i \oplus k_i , \qquad i = 0, \dots, 15,
$$
where $p_i$ is a plaintext byte and $k_i$ a key byte. A table of $256 \times 4$ bytes occupies 16 cache lines, each holding 16 consecutive entries, so the line a lookup touches is the top four bits of $x_i$.

::: example From a cache line to key bits {#ex-cache-line}
An observer learns that during the encryption of a plaintext with byte $p_0 = \texttt{0x3A}$, the first-round lookup in $T_0$ touched cache line $9$ of the table. What does that say about $k_0$? How much of a 128-bit key can first-round observations give?
::: solution
Line $9$ holds entries $\texttt{0x90}$ to $\texttt{0x9F}$, so the top nibble of $x_0 = p_0 \oplus k_0$ is $\texttt{9}$, and the top nibble of $k_0$ is $\texttt{3} \oplus \texttt{9} = \texttt{A}$. The low four bits select the entry within the line and are invisible at this granularity. The same holds for each of the 16 key bytes, so first-round observations give at most $16 \times 4 = 64$ of the 128 key bits. The remaining 64 are too many to search, but second-round lookups depend on combinations of key bytes and reveal them in turn, which is how the published attacks proceed.
:::
:::

Two papers from 2005 established this line of attack. Daniel J. Bernstein showed that the *total* time of an AES encryption correlated with the values $p_i \oplus k_i$, and recovered a key from a server he had set up for the purpose by comparing its timing profile with that of an identical machine with a known key. Dag Arne Osvik, Adi Shamir and Eran Tromer described attacks in which a process on the same machine observes the cache directly: in their **Prime+Probe** technique the observer fills cache sets with its own data, lets the victim run, and then times its own accesses to see which sets were displaced.

The defence is to stop indexing memory with secrets. For AES this is now mostly done in hardware: processors have had AES instructions since about 2010 on x86 and later on ARM, which compute a round in fixed time without tables. Where they are absent, implementations use **bitslicing**, which computes the S-box as a fixed circuit of logical operations, or a cipher designed without lookups, such as ChaCha20. Windowed exponentiation that looks up precomputed values by key bits leaks in the same way unless every lookup reads the whole table.

## Power analysis

A smart card or a hardware wallet is in the adversary's hands, and its power supply can be measured with an oscilloscope while it works. In CMOS logic, power is drawn mainly when bits change, so the instantaneous current is correlated with the data being processed: to a first approximation with the Hamming weight of the value on a bus, or the number of bits that flip in a register.

**Simple power analysis** (SPA) reads the sequence of operations from a single trace. In square-and-multiply, a squaring and a multiplication usually have visibly different shapes, so the trace spells out the exponent. The same applies to double-and-add on an elliptic curve.

**Differential power analysis** (DPA), published by Kocher, Joshua Jaffe and Benjamin Jun in 1999, works even when no single trace shows anything. It is the statistical method of [[#ex-kocher-sim]] applied to power. Record many traces with known inputs, and pick an intermediate value that depends on the input and a small part of the key: for AES, one bit of the S-box output $S(p_0 \oplus k_0)$, which involves one key byte. For each of the 256 guesses of $k_0$, compute that bit for every trace, split the traces into two groups by its value, and subtract the group averages. For the correct guess the groups really differ in what the device computed at some instant, and the difference shows a spike there; for wrong guesses the split is essentially random and the difference is flat. Sixteen such experiments recover the key.

Constant-time code does not stop DPA, because the *data* still influences the power when the sequence of operations is fixed. The defences are blinding and masking, below, which make intermediate values unpredictable.

## Leakage from the length of a nonce

The most damaging timing leaks of recent years involved a quantity that looks harmless: the bit length of a number. Recall from [[cryptography/signatures#alg-ecdsa]] that an ECDSA signature uses a fresh secret nonce $k$ with $1 \le k < n$ and computes $kG$. A scalar multiplication loop that starts at the top set bit of $k$ runs for as many iterations as $k$ has bits, so a nonce with $\ell$ leading zero bits finishes $\ell$ iterations early.

::: example How much a short nonce leaks {#ex-nonce-length}
A signer uses a 256-bit group order and a double-and-add loop over the significant bits of $k$. An observer times $10{,}000$ signatures. About how many have a nonce with at least 4 leading zero bits, and why does that matter?
::: solution
A uniform nonce has its top $\ell$ bits all zero with probability about $2^{-\ell}$. For $\ell = 4$ that is $1/16$, so about $625$ signatures. Each took at least 4 of 256 iterations fewer, about $1.6\%$ less time, so they are the fastest in the sample, and for each the observer knows $k < 2^{252}$.

The signing equation $s = k^{-1}(z + rd) \bmod n$ then says that $k = s^{-1}z + s^{-1}r\,d \bmod n$ is unusually small, with $s^{-1}z$ and $s^{-1}r$ public. Many such statements about one private key $d$ form an instance of the **hidden number problem**, which lattice reduction solves ([[applied-cryptography/signature-failures]]). Each signature contributes about 4 bits of information about a 256-bit key, so $64$ is the information-theoretic minimum and practical attacks use somewhat more. The observer has 625.
:::
:::

In 2019 two research groups reported exactly this leak in certified hardware. **Minerva** (Jancar, Sedláček, Švenda and Sys) found it in a family of smart cards and in several software libraries; **TPM-Fail** (Moghimi, Sunar, Eisenbarth and Heninger) found it in a firmware TPM and a hardware TPM chip. In both, the time of an ECDSA signature depended on the bit length of the nonce, and private keys were recovered from the timings of a few thousand signatures or so by lattice methods. The devices had passed formal security evaluations: such code contains no visible `if (secret)`, only a loop bound.

The fixes are simple once the problem is seen. Use a scalar multiplication with a fixed number of iterations, such as the ladder below; or fix the scalar's length by replacing $k$ with $k + n$ or $k + 2n$, whichever has exactly one more bit than $n$, which does not change $kG$.

::: warning Constant-time is a property of the whole computation
A signature is safe only if *every* step that handles the nonce or the key is free of secret-dependent timing: the scalar multiplication, but also the modular inversion $k^{-1}$, the reduction of $k$ modulo $n$, the conversion of numbers to bytes, and the generation of $k$ itself. Published attacks have used each of these. A single early exit undoes an otherwise careful design.
:::

### Speculative execution

Modern processors execute instructions **speculatively**, before knowing whether a branch will be taken, and discard the results if the guess was wrong. The architectural state is rolled back, but the cache is not. The **Spectre** attacks, published in 2018 by Kocher and others, train the branch predictor so that the victim speculatively performs a memory access it would never make in a correct execution, at an address that depends on secret data, and then recover the secret through the cache. Constant-time code is necessary here but not sufficient, since the leaking accesses lie on paths the program never architecturally takes. Mitigations are shared between hardware, operating systems and compilers, and as of 2026 new variants are still being published.

## Constant-time programming

The defence against timing and cache channels is a programming discipline with three rules. For every value that is secret or derived from a secret:

1. **No secret-dependent branches.** No `if`, loop bound, early return or short-circuit operator may depend on it. Both outcomes are computed, and the result is chosen arithmetically.
2. **No secret-dependent memory addresses.** It must not be used as an array index or pointer offset. Lookups either scan the whole table or are replaced by computation.
3. **No variable-time instructions on secrets.** Division and modulo take a data-dependent time on most processors; multiplication does on some small ones. Use additions, logical operations and shifts by public amounts, and check the target processor's documentation for the rest.

The rules apply to the machine code, not the source. A compiler may turn a branch-free expression back into a branch if it judges that faster, so constant-time libraries inspect the generated code, use assembly for critical primitives, and test the result.

The basic tool is a **mask**: a word that is all ones or all zeros according to a secret bit, used with AND, OR and XOR to select between values.

::: example Comparison and selection without branches {#ex-ct-primitives}
A server checks a 32-byte authentication tag ([[cryptography/hash-mac#def-mac]]) with an early-exit loop. Explain the leak, and write constant-time comparison and selection in C.
::: solution
The early-exit comparison returns at the first differing byte, so its running time tells a client how many leading bytes of a submitted tag were correct. Each byte can then be found separately with at most 256 guesses, so a forgery takes at most $32 \times 256 = 8{,}192$ guesses (each repeated to average out noise) in place of $2^{256}$. The fixed version accumulates all the differences and inspects them once.

```c
#include <stdint.h>
#include <stddef.h>

/* Vulnerable: returns at the first mismatch, so time reveals its position. */
int leaky_equal(const uint8_t *a, const uint8_t *b, size_t n) {
    for (size_t i = 0; i < n; i++)
        if (a[i] != b[i]) return 0;
    return 1;
}

/* Fixed: always reads all n bytes; no branch depends on the data. */
int ct_equal(const uint8_t *a, const uint8_t *b, size_t n) {
    uint8_t diff = 0;
    for (size_t i = 0; i < n; i++)
        diff |= (uint8_t)(a[i] ^ b[i]);
    return (int)(1 & ((uint32_t)diff - 1) >> 8);   /* 1 iff diff == 0 */
}

/* bit must be 0 or 1. Returns a if bit == 1, b if bit == 0, with no branch. */
uint32_t ct_select(uint32_t bit, uint32_t a, uint32_t b) {
    uint32_t mask = (uint32_t)0 - bit;             /* 0x00000000 or 0xFFFFFFFF */
    return (a & mask) | (b & ~mask);
}

```

In `ct_equal`, `diff` is zero exactly when all bytes agree, and bit 8 of the 32-bit value `diff - 1` is 1 exactly in that case ([[#exr-ct-equal]]). A test program with $a = (1,2,3,4)$ and $b = (1,2,9,4)$ prints `1 0` for `ct_equal(a, a, 4)` and `ct_equal(a, b, 4)`, and `111 222` for `ct_select(1, 111, 222)` and `ct_select(0, 111, 222)`. A table lookup `table[secret]` is made safe in the same style: read *every* entry and keep the wanted one with a mask computed from a branch-free equality test, at the cost of $n$ reads in place of one. In real code use the library's functions (such as `CRYPTO_memcmp` or `hmac.compare_digest`).
:::
:::

### The Montgomery ladder

Selection and swapping remove branches from a given algorithm. For exponentiation and scalar multiplication there is a better starting point: an algorithm whose sequence of operations is the same for every key by construction.

::: algorithm Montgomery ladder {#alg-ladder}
Input: a group element $g$ and a scalar $k = (k_{b-1} \dots k_0)_2$ of a fixed public length $b$ (leading zeros allowed). Output: $g^k$.

1. $R_0 \gets 1$, $R_1 \gets g$.
2. For $i = b-1$ down to $0$:
    1. conditionally swap $(R_0, R_1)$ if $k_i = 1$;
    2. $R_1 \gets R_0 \cdot R_1$, then $R_0 \gets R_0^2$;
    3. conditionally swap $(R_0, R_1)$ if $k_i = 1$.
3. Return $R_0$.
:::

::: proposition The ladder is correct and regular {#prop-ladder}
After the iteration for bit $i$, $R_0 = g^{\lfloor k/2^i \rfloor}$ and $R_1 = R_0 \cdot g$. In particular the algorithm returns $g^k$. It performs exactly $b$ multiplications, $b$ squarings and $2b$ conditional swaps, whatever the value of $k$.
:::

::: proof
Write $u_i = \lfloor k/2^i \rfloor$, so $u_b = 0$ and $u_i = 2u_{i+1} + k_i$. The claim is $(R_0, R_1) = (g^{u_i}, g^{u_i + 1})$ after iteration $i$; initially $(R_0, R_1) = (1, g) = (g^{u_b}, g^{u_b+1})$. Suppose the claim holds with $u = u_{i+1}$ before iteration $i$.

If $k_i = 0$ there are no swaps, and step 2 gives $R_1 = g^u g^{u+1} = g^{2u+1}$ and $R_0 = g^{2u}$; since $u_i = 2u$, the claim holds.

If $k_i = 1$, after the first swap $(R_0, R_1) = (g^{u+1}, g^u)$; step 2 gives $R_1 = g^{2u+1}$ and $R_0 = g^{2u+2}$; the second swap gives $(g^{2u+1}, g^{2u+2})$; since $u_i = 2u+1$, the claim holds.

By induction $R_0 = g^{u_0} = g^k$ at the end. Each of the $b$ iterations does one multiplication, one squaring and two conditional swaps, and $k_i$ is used only through the swaps.
:::

The invariant $R_1 = R_0 \cdot g$ has a second use. On an elliptic curve in Montgomery form, the $x$-coordinates of $2P$ and of $P + Q$ can be computed from the $x$-coordinates of $P$, $Q$ and $P - Q$ alone, and in the ladder the difference of the two running points is always the base point. This is how X25519 computes a Diffie–Hellman value from $x$-coordinates only, with one fixed formula per bit ([[applied-cryptography/elliptic-curve-arithmetic]]). Peter Montgomery introduced the ladder in 1987, to speed up factoring.

::: example The ladder on a toy group {#ex-ladder}
Compute $2^{13} \bmod 1019$ with [[#alg-ladder]] using $b = 4$ bits, and implement the ladder with an arithmetic conditional swap.
::: solution
$13 = 1101_2$. Start with $(R_0, R_1) = (1, 2)$.

The pair $(R_0, R_1)$ becomes $(2, 4)$, $(8, 16)$, $(64, 128)$ and $(40, 80)$, holding the exponents $(1,2)$, $(3,4)$, $(6,7)$, $(13,14)$: indeed $2^{13} = 8192 = 8 \cdot 1019 + 40$. Every step used one multiplication and one squaring.

```python
p = 1019                                   # toy prime: insecure

def cswap(bit, a, b):                      # arithmetic swap, no branch on bit
    mask = -bit                            # 0 or -1 (all ones)
    t = mask & (a ^ b)
    return a ^ t, b ^ t

def ladder(g, k, nbits):                   # g^k mod p, same steps for every k
    r0, r1 = 1, g                          # invariant: r1 = r0 * g
    for i in reversed(range(nbits)):
        bit = (k >> i) & 1
        r0, r1 = cswap(bit, r0, r1)
        r1 = r0 * r1 % p                   # one multiplication ...
        r0 = r0 * r0 % p                   # ... and one squaring, always
        r0, r1 = cswap(bit, r0, r1)
    return r0

print(ladder(2, 13, 4), all(ladder(3, k, 10) == pow(3, k, p) for k in range(1024)))
```

```console
$ python3 ladder.py
40 True
```

The listing shows the *structure* of constant-time code. It is not itself constant-time: Python's integers have variable length and its `%` is a division. Real implementations use fixed-width limbs and reduction by additions and masks.
:::
:::

A regular sequence of operations helps only if each operation is itself regular. On Weierstrass curves the textbook addition formulas have special cases (adding a point to itself, to its negative, or to the point at infinity) that need different code and so reintroduce branches. **Complete addition formulas** are single formulas valid for all inputs: Edwards curves have had them since 2007, and Renes, Costello and Batina gave efficient complete formulas for prime-order Weierstrass curves such as P-256 in 2016.

### Blinding

Constant-time code removes the dependence of the sequence of operations on the secret. **Blinding** removes the other thing that [[#ex-kocher-sim]] and DPA need: the adversary's ability to predict intermediate values from known inputs.

**Base blinding** for RSA: to compute $c^d \bmod N$, choose a random $r$ coprime to $N$, compute $c' = c \cdot r^e \bmod N$ and $m' = (c')^d \bmod N$, and return $m = m' \cdot r^{-1} \bmod N$. It is correct because $(c\,r^e)^d = c^d r^{ed} = c^d r$. The exponentiation acts on $c'$, which the adversary cannot compute without $r$, so it cannot predict a single extra reduction. [[#exr-blinding]] works a toy case.

**Scalar blinding** for elliptic curves: to compute $kP$ where $P$ has order $n$, choose a random $r$ of, say, 64 bits and compute $(k + rn)P$. The result is the same because $nP = \mathcal O$, but the bits processed differ in every execution, so information from many traces does not add up. **Randomised projective coordinates** (multiplying $X$, $Y$, $Z$ by a random field element, which does not change the point) do the same for the intermediate points.

### Masking

Against power analysis the systematic defence is **masking**, a form of secret sharing ([[cryptography/protocols#def-shamir]]) applied inside one device. Each sensitive variable $x$ is replaced by **shares**: in first-order Boolean masking, a pair $(x_1, x_2)$ with $x_1$ uniformly random and $x_2 = x \oplus x_1$. Each share alone is uniformly distributed whatever $x$ is, so the leakage of any single intermediate value says nothing about $x$.

The computation is then carried out on shares without ever recombining them. Linear operations are easy: $x \oplus y$ is shared as $(x_1 \oplus y_1,\ x_2 \oplus y_2)$. Non-linear operations need fresh randomness. For an AND gate, with a fresh random bit $r$,
$$
z_1 = x_1 y_1 \oplus r, \qquad z_2 = \bigl((r \oplus x_1 y_2) \oplus x_2 y_1\bigr) \oplus x_2 y_2 ,
$$
gives $z_1 \oplus z_2 = (x_1 \oplus x_2)(y_1 \oplus y_2) = xy$, and the bracketing matters ([[#exr-masked-and]]). Ishai, Sahai and Wagner (2003) generalised this to $t + 1$ shares secure against an adversary who observes any $t$ intermediate values. Masking is costly, and physical effects such as glitches can recombine shares in ways the model does not capture, so masked implementations are also evaluated in the laboratory.

### Testing for leaks

How does one know that code is constant-time? Reading the source is not enough, as the certified devices above show. Two ideas are widely used.

The first is **taint tracking**. Adam Langley's `ctgrind` (2010) observed that a memory checker which tracks uninitialised data already implements the constant-time rules: declare the key "uninitialised", and the checker reports every branch and every memory address that depends on it, since those are exactly the uses of uninitialised data it warns about.

The second is **statistical testing**, as in `dudect` (Reparaz, Balasch and Verbauwhede, 2017). Run the code many times on two classes of inputs, typically one fixed input and random inputs, and test whether the two distributions of execution time differ, using Welch's $t$-statistic
$$
t = \frac{\bar x_A - \bar x_B}{\sqrt{s_A^2/n_A + s_B^2/n_B}} .
$$
A value of $\abs t$ above about $4.5$ is taken as evidence of a leak. If the classes have mean times $1000.0$ and $1000.5$ ns, both with standard deviation $10$ ns, then $10^4$ measurements per class give $t = 0.5/\sqrt{2 \cdot 100/10^4} \approx 3.5$, which is inconclusive, and $10^5$ per class give $t \approx 11.2$, a clear detection. The limit of the method is that passing proves nothing: a leak may need more samples, or inputs outside the classes tried.

::: quiz
Which of these lines, operating on a secret 32-bit value `s`, complies with the constant-time rules on a typical processor?

- [ ] `if (s & 1) x = a; else x = b;`
- [ ] `x = sbox[s & 0xFF];`
- [ ] `x = y % s;`
- [x] `x = (a & (0 - (s & 1))) | (b & ~(0 - (s & 1)));`
::: solution
The first branches on a secret bit, the second uses secret bits as a memory index, and the third divides by a secret, which takes a data-dependent time on most processors. The fourth builds a mask from the secret bit and selects with logical operations only, provided the compiler does not convert it back into a branch, which is why the generated code is checked.
:::
:::

::: history
Security agencies studied compromising emanations from cipher machines from the 1940s onward. The open literature begins with Paul Kocher's 1996 paper on timing attacks against Diffie–Hellman, RSA and DSS, followed in 1999 by differential power analysis from Kocher, Joshua Jaffe and Benjamin Jun, which forced the smart-card industry to redesign its products. Brumley and Boneh made timing attacks remote in 2003; Bernstein, and Osvik, Shamir and Tromer, opened the study of cache attacks in 2005. Bernstein's Curve25519 (2006) was designed so that the simple implementation is the constant-time one, an approach that has shaped most later designs. Spectre and Meltdown (2018) showed that the processor itself could be the channel.
:::

## Where this leads

Side channels supply the partial information that other attacks complete. [[applied-cryptography/signature-failures]] shows how a few leaked nonce bits per signature become a lattice problem that returns the private key, and treats fault attacks, the active counterpart of these passive leaks. [[applied-cryptography/factoring-and-rsa]] covers padding oracles, where the channel is an error message. [[applied-cryptography/randomness]] takes up the generation of the nonces and blinding values that the defences consume.

::: summary
- A **side channel** is an observable (time, cache state, power) outside the specified output; code is **constant-time** if the observable depends only on public values ([[#def-leakage]]).
- Noise does not protect a leak: the measurements needed grow only like $(\sigma/\delta)^2$ ([[#prop-averaging]]), and attacks proceed bit by bit or byte by byte, not by exhaustive search ([[#prop-kocher]], [[#ex-kocher-sim]]).
- **Timing** leaks come from secret-dependent branches and operand-dependent arithmetic; **cache** leaks from secret-dependent addresses such as AES table lookups ([[#ex-cache-line]]); **power** leaks from the data itself.
- The **bit length of an ECDSA nonce**, leaked through signing time, is enough to recover the private key by lattice methods ([[#ex-nonce-length]]).
- **Constant-time rules**: no secret-dependent branches, memory addresses or variable-time instructions; use masks to select and compare ([[#ex-ct-primitives]]).
- The **Montgomery ladder** performs the same operations for every scalar ([[#alg-ladder]], [[#prop-ladder]]); complete formulas remove special cases.
- **Blinding** and **masking** make intermediate values unpredictable, the defence against power analysis. Taint tracking and statistical tests look for leaks; passing a test is not a proof.
:::

## Exercises

::: exercise Counting operations {level=1 check="23"}
A square-and-multiply loop processes the 16-bit exponent $\texttt{1011001110001011}_2$, starting from the leading bit with $x = m$ (so the leading bit costs nothing). How many modular multiplications, counting squarings, does it perform? (Enter the number.)
::: solution
There are 15 bits after the leading one, each costing a squaring. The exponent has nine 1 bits, eight of them after the leading bit, each costing a multiplication. Total $15 + 8 = 23$.
:::
:::

::: exercise A cache line and a key nibble {level=1 check="14"}
In a table-based AES with 64-byte cache lines and 4-byte table entries, the first-round lookup for plaintext byte $p_5 = \texttt{0xC4}$ touches line $2$ of its table. What is the top nibble of key byte $k_5$? (Enter it as a decimal number.)
::: solution
The top nibble of $p_5 \oplus k_5$ is the line number $\texttt{2}$, so the top nibble of $k_5$ is $\texttt{C} \oplus \texttt{2} = \texttt{E} = 14$.
:::
:::

::: exercise Samples needed {level=1 check="4000000"}
A secret bit changes a response time by $\delta = 0.5$ ns, and the measurement noise has standard deviation $\sigma = 50$ ns. Using the bound of [[#prop-averaging]], how many measurements guarantee an error probability of at most $0.01$? (Enter the number.)
::: solution
We need $4\sigma^2/(n\delta^2) \le 0.01$, so $n \ge 4 \cdot 2500/(0.01 \cdot 0.25) = 4{,}000{,}000$. Chebyshev's inequality is pessimistic, and with Gaussian noise far fewer suffice; either way the number is within reach of an automated client.
:::
:::

::: exercise A branch-free conditional subtraction {level=2}
The function `mont` in [[#ex-kocher-sim]] ends with "if $u \ge N$, subtract $N$". Write a C function that returns $u - N$ if $u \ge N$ and $u$ otherwise, for $0 \le u < 2N < 2^{31}$, with no branch, and explain why it is correct.
::: solution
```c
uint32_t ct_reduce_once(uint32_t u, uint32_t N) {
    uint32_t t = u - N;                         /* wraps around if u < N */
    uint32_t mask = (uint32_t)0 - (t >> 31);    /* all ones iff u < N */
    return (u & mask) | (t & ~mask);
}
```

If $u \ge N$ then $t = u - N < N < 2^{31}$, so its top bit is 0, the mask is zero and the function returns $t$. If $u < N$ the subtraction wraps to $2^{32} - (N - u) \ge 2^{31}$; the top bit is 1, the mask is all ones and the function returns $u$. With $N = 64513$ the inputs $70000$, $64513$ and $123$ give $5487$, $0$ and $123$.
:::
:::

::: exercise Tracing the ladder {level=2 check="860"}
Use [[#alg-ladder]] with $b = 4$ to compute $3^{11} \bmod 1019$, giving $(R_0, R_1)$ after each iteration. (Enter the result.)
::: solution
$11 = 1011_2$, starting from $(1, 3)$. Bit 1: swap to $(3, 1)$, compute $R_1 = 3$, $R_0 = 9$, swap back: $(3, 9)$. Bit 0: $R_1 = 27$, $R_0 = 9$: $(9, 27)$. Bit 1: swap to $(27, 9)$, $R_1 = 243$, $R_0 = 729$, swap: $(243, 729)$. Bit 1: swap to $(729, 243)$; $R_1 = 729 \cdot 243 = 177147 = 173 \cdot 1019 + 860$, $R_0 = 729^2 = 531441 = 521 \cdot 1019 + 542$; swap: $(860, 542)$. The result is $860$, and the exponents after each step were $(1,2)$, $(2,3)$, $(5,6)$, $(11,12)$.
:::
:::

::: exercise Blinding by hand {#exr-blinding level=2 check="1234"}
With the toy key $N = 3233$, $e = 17$, $d = 2753$ of [[cryptography/public-key#ex-rsa]], a device decrypts $c = 2183$ using the blinding factor $r = 5$. Given $5^{17} \bmod 3233 = 3086$, $2399^{2753} \bmod 3233 = 2937$ and $5^{-1} \bmod 3233 = 1940$, carry out the blinded decryption. (Enter the plaintext.)
::: solution
$c' = 2183 \cdot 3086 \bmod 3233 = 2399$. The device computes $m' = 2399^{2753} \bmod 3233 = 2937$. Then $m = 2937 \cdot 1940 \bmod 3233 = 1234$. Check: $m' = m r = 6170 = 3233 + 2937$.
:::
:::

::: exercise Why the comparison result is correct {#exr-ct-equal level=3}
Prove that for an 8-bit value `diff`, the C expression `1 & ((uint32_t)diff - 1) >> 8` equals $1$ if `diff` is $0$ and $0$ otherwise. Then explain why `return diff == 0;` would be a poor replacement in a constant-time library although it computes the same value.
::: solution
In C, `>>` binds more tightly than `&`, so the expression is bit 8 of the 32-bit value $v = \mathit{diff} - 1 \bmod 2^{32}$. If $\mathit{diff} = 0$, then $v = 2^{32} - 1$, all of whose bits are 1, so the result is 1. If $1 \le \mathit{diff} \le 255$, then $0 \le v \le 254 < 2^8$, so bit 8 of $v$ is 0.

The expression `diff == 0` is correct, and many compilers implement it without a branch. But the language does not promise that: a compiler may use a conditional jump, particularly when the result feeds an `if` in the caller after inlining. The arithmetic form gives the compiler less opportunity. The caller's own branch on the result reveals only the accept-or-reject bit, which is public.
:::
:::

::: exercise A masked AND gate {#exr-masked-and level=3}
For first-order Boolean masking with $x = x_1 \oplus x_2$, $y = y_1 \oplus y_2$ and a fresh uniform bit $r$, verify that $z_1 = x_1y_1 \oplus r$ and $z_2 = ((r \oplus x_1y_2) \oplus x_2y_1) \oplus x_2y_2$ satisfy $z_1 \oplus z_2 = xy$. Then show that the intermediate value $r \oplus x_1 y_2$ is uniform and independent of $(x, y)$, while $x_1y_2 \oplus x_2y_1$, which a careless ordering would compute, is not.
::: solution
$z_1 \oplus z_2 = x_1y_1 \oplus r \oplus r \oplus x_1y_2 \oplus x_2y_1 \oplus x_2y_2 = (x_1 \oplus x_2)(y_1 \oplus y_2) = xy$, as the two copies of $r$ cancel.

The bit $r$ is uniform and independent of everything else, so $r \oplus w$ is uniform and independent of $(x, y)$ for any $w$ computed from the shares; this covers $r \oplus x_1y_2$ and the next intermediate, $(r \oplus x_1 y_2) \oplus x_2y_1$.

Now take $w = x_1y_2 \oplus x_2y_1$ with $x_2 = x \oplus x_1$ and $y_2 = y \oplus y_1$, where $x_1, y_1$ are uniform and independent. Then $w = x_1(y \oplus y_1) \oplus (x \oplus x_1)y_1 = x_1 y \oplus x y_1$, as the two terms $x_1y_1$ cancel. If $x = y = 0$ then $w = 0$ always; if $x = 1, y = 0$ then $w = y_1$, which is 1 with probability $1/2$. The distribution of $w$ depends on the secrets, so a single probe on it leaks: observing $w = 1$ proves $(x, y) \ne (0, 0)$. The order of operations in a masked gate is part of its security.
:::
:::

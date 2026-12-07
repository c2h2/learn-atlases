[[cryptography/block-ciphers]] and [[cryptography/hash-mac]] built encryption and authentication on the assumption that AES is a pseudorandom permutation and SHA-256 is collision-resistant. Nobody can prove either. What supports the assumptions is cryptanalysis: decades of attempts to break these primitives and their predecessors, the techniques those attempts produced, and designs made to resist the techniques by a measurable margin.

This chapter covers the main techniques. For block ciphers: differential and linear cryptanalysis, worked in full on a toy cipher with a 4-bit S-box, and the way AES bounds both; meet-in-the-middle attacks, which explain the strength of triple DES; and birthday attacks on short blocks. For hash functions: length extension and the collision attacks that ended MD5 and SHA-1. For modes: what happens when a nonce is reused in CTR and GCM. The toy cipher has an 8-bit block, so that every table and count can be recomputed in seconds; real systems should use standard primitives through vetted libraries.

## What counts as an attack

::: definition Attack, distinguisher, key recovery {#def-attack}
An **attack** on a block cipher with $k$-bit keys and $n$-bit blocks is an algorithm that, given access to the cipher under an unknown key, achieves some goal faster than the generic methods. Its **goal** is one of: a **distinguisher**, which tells the cipher from a random permutation ([[cryptography/computational-security#def-prp]]); **key recovery**; or something in between, such as decrypting one block. Its **model** says what the attacker gets: known plaintexts, chosen plaintexts, chosen ciphertexts, or keys related in a chosen way. Its **cost** has three parts: **data** (texts needed), **time** (measured in cipher evaluations) and **memory**.
:::

The generic methods set the baseline. Exhaustive key search takes $2^k$ time with a couple of known plaintexts; a full codebook takes $2^n$ data. A cipher is called **broken**, in the academic sense, when some attack beats these on all counts, even if its cost is $2^{120}$ and it will never be run. For hash functions with $n$-bit output the baselines are $2^{n/2}$ for collisions (the birthday bound, [[cryptography/hash-mac#thm-birthday]]) and $2^n$ for preimages.

A distinguisher may seem harmless, but it is usually the first step to key recovery: guess part of the last round key, undo the last round on the ciphertexts, and use the distinguisher on the remaining rounds to tell whether the guess was right. Both worked attacks below follow this plan. Designers study **reduced-round** versions: if the best attack reaches 7 of 10 rounds, the remaining three are the **security margin**.

## A toy cipher

Our example is a substitution–permutation network on 8-bit blocks. Its S-box is the 4-bit permutation
$$
S = (\texttt{E, 4, D, 1, 2, F, B, 8, 3, A, 6, C, 5, 9, 0, 7}),
$$
meaning $S(\texttt{0}) = \texttt{E}$, $S(\texttt{1}) = \texttt{4}$ and so on (the first row of the first DES S-box, a common choice for teaching). A round XORs an 8-bit round key into the state, applies $S$ to each nibble, and then applies the bit permutation $P$ that rotates the byte left by two positions, so that each S-box sends two output bits to each S-box of the next round. There are three rounds, the last without $P$, and a final key addition: four independent round keys $k_0, \dots, k_3$.

Both attacks start from tables that describe the S-box.

::: definition Difference distribution and linear approximation tables {#def-tables}
For an S-box $S$ on $m$ bits, the **difference distribution table** (DDT) has entries
$$
\mathrm{DDT}[a][b] = \#\{x : S(x) \oplus S(x \oplus a) = b\},
$$
the number of inputs for which input difference $a$ produces output difference $b$. Writing $a \cdot x$ for the parity of the bits of $x$ selected by the mask $a$, the **linear approximation table** (LAT) has entries
$$
\mathrm{LAT}[a][b] = \#\{x : a \cdot x = b \cdot S(x)\} - 2^{m-1} ,
$$
so that the equation $a \cdot x = b \cdot S(x)$ holds with probability $\tfrac12 + \varepsilon$ where the **bias** is $\varepsilon = \mathrm{LAT}[a][b]/2^m$.
:::

::: example Computing the tables {#ex-tables}
Compute the DDT and LAT of the toy S-box.
::: solution
```python
S = [0xE, 4, 0xD, 1, 2, 0xF, 0xB, 8, 3, 0xA, 6, 0xC, 5, 9, 0, 7]     # toy 4-bit S-box
par = lambda v: bin(v).count("1") & 1                                # parity of the bits of v

# DDT[a][b] = number of x with S(x) ^ S(x ^ a) == b
DDT = [[sum(S[x] ^ S[x ^ a] == b for x in range(16)) for b in range(16)] for a in range(16)]
# LAT[a][b] = (number of x with a.x == b.S(x)) - 8
LAT = [[sum(par(a & x) == par(b & S[x]) for x in range(16)) - 8 for b in range(16)] for a in range(16)]

print("   0123456789ABCDEF     0 1 2 3 4 5 6 7 8 9 A B C D E F")
for a in range(1, 16):
    print(f"{a:X}  " + "".join(f"{v:x}" for v in DDT[a]) + "    " + "".join(f"{v:+d}" for v in LAT[a]))
print(max(max(r) for r in DDT[1:]), max(abs(v) for r in LAT[1:] for v in r[1:]))
```

```console
$ python3 tables.py
   0123456789ABCDEF     0 1 2 3 4 5 6 7 8 9 A B C D E F
1  0002000202404200    +0+0-2-2+0+0-2+6+2+2+0+0+2+2+0+0
2  0002062202000020    +0+0-2-2+0+0-2-2+0+0+2+2+0+0-6+2
3  0020200004202004    +0+0+0+0+0+0+0+0+2-6-2-2+2+2-2-2
4  0002006002042000    +0+2+0-2-2-4-2+0+0-2+0+2+2-4+2+0
5  0400022000402002    +0-2-2+0-2+0+4+2-2+0-4+2+0-2-2+0
6  0004040000002222    +0+2-2+4+2+0+0+2+0-2+2+4-2+0+0-2
7  0022202002200004    +0-2+0+2+2-4+2+0-2+0+2+0+4+2+0+2
8  0000002200040422    +0+0+0+0+0+0+0+0-2+2+2-2+2-2-2-6
9  0200200420222000    +0+0-2-2+0+0-2-2-4+0-2+2+0+4+2-2
A  0220000060020040    +0+4-2+2-4+0+2-2+2+2+0+0+2+2+0+0
B  0080020200000202    +0+4+0-4+4+0+4+0+0+0+0+0+0+0+0+0
C  0200222000020600    +0-2+4-2-2+0+2+0+2+0+2+4+0+2+0-2
D  0400000420202020    +0+2+2+0-2+4+0+2-4-2+2+0+2+0+0+2
E  0024200060000020    +0+2+2+0-2-4+0+2-2+0+0-2-4+2-2+0
F  0200600004020020    +0-2-4-2-2+0+2+0+0-2+4-2-2+0+2+0
8 6
```

Rows are input differences (left block) or input masks (right block), columns are output differences or masks; row 0 is omitted, being $16$ or $+8$ in column 0 and zero elsewhere. The left block reads, for instance, $\mathrm{DDT}[\texttt{B}][\texttt{2}] = 8$: an input difference $\texttt{B}$ gives output difference $\texttt{2}$ for half of all inputs. The right block reads $\mathrm{LAT}[\texttt{1}][\texttt{7}] = +6$: the parity of input bit 0 equals the parity of output bits 0, 1, 2 for $14$ of the $16$ inputs. For a random function all non-trivial DDT entries would be near $1$ and LAT entries near $0$; the large entries are what the attacks use.
:::
:::

::: proposition Structure of the DDT {#prop-ddt}
For any S-box on $m$ bits, each row of the DDT sums to $2^m$, every entry is even, and row $0$ is zero except for $\mathrm{DDT}[0][0] = 2^m$. If $S$ is a permutation, column $0$ is also zero except for that entry.
:::

::: proof
Each input $x$ is counted in exactly one column of row $a$, namely $b = S(x) \oplus S(x \oplus a)$, so the row sums to $2^m$. For $a \ne 0$, the inputs $x$ and $x \oplus a$ are distinct and give the same $b$, so the inputs counted in an entry come in pairs. For $a = 0$ the difference is always $0$. If $S$ is a permutation and $a \ne 0$ then $S(x) \ne S(x \oplus a)$, so $b = 0$ never occurs.
:::

## Differential cryptanalysis

Differential cryptanalysis follows the XOR **difference** of two encryptions through the cipher. Differences have one decisive property: key addition does not change them, since $(x \oplus k) \oplus (x' \oplus k) = x \oplus x'$. Linear layers map differences deterministically: $P(x) \oplus P(x') = P(x \oplus x')$. Only the S-boxes behave probabilistically, and the DDT says how. An S-box whose input difference is non-zero is called **active**.

A **differential characteristic** is a sequence of differences, one per round, and its probability is estimated by multiplying the probabilities of the S-box transitions it requires. (This treats the rounds as independent, which is exact when round keys are independent and uniform and is used as a heuristic otherwise.)

::: example A two-round characteristic {#ex-characteristic}
Find a characteristic through the first two rounds of the toy cipher starting from the plaintext difference $\texttt{B0}$, and its probability.
::: solution
*Round 1.* The key addition leaves the difference $\texttt{B0}$. The high S-box has input difference $\texttt{B}$, and the DDT gives output difference $\texttt{2}$ with probability $8/16$; the low S-box has difference $0$ and is inactive. After the S-boxes the difference is $\texttt{20} = 0010\,0000_2$, and $P$ rotates it to $1000\,0000_2 = \texttt{80}$.

*Round 2.* Again only the high S-box is active, with input difference $\texttt{8}$. Row $\texttt{8}$ of the DDT offers $\texttt{8} \to \texttt{D}$ with probability $4/16$. After the S-boxes the difference is $\texttt{D0} = 1101\,0000_2$, which $P$ rotates to $0100\,0011_2 = \texttt{43}$.

So the characteristic is $\texttt{B0} \to \texttt{20} \to \texttt{80} \to \texttt{D0} \to \texttt{43}$ with probability $\tfrac{8}{16} \cdot \tfrac{4}{16} = \tfrac18$: of all pairs of plaintexts with difference $\texttt{B0}$, about one in eight has difference $\texttt{43}$ at the input of the third round. For a random permutation that would be one in $255$. An exhaustive count over all 256 plaintexts confirms the fraction $1/8$ for this cipher.
:::
:::

Pairs that follow the characteristic are **right pairs**. To recover the last round key $k_3$, take many chosen-plaintext pairs with difference $\texttt{B0}$. For each guess $g$ of $k_3$ and each ciphertext pair $(c, c')$, undo the final key addition and the last S-box layer, and test whether the difference comes out as $\texttt{43}$:
$$
S^{-1}(c \oplus g) \oplus S^{-1}(c' \oplus g) \stackrel{?}{=} \texttt{43} .
$$
With the correct key this holds for every right pair, about one pair in eight. With a wrong key the decrypted values are effectively unrelated to the real state and the test passes rarely. The guess with the highest count wins.

::: example Recovering the last round key {#ex-diff-attack}
Simulate the attack with 64 chosen pairs under a random unknown key.
::: solution
```python
import random
S = [0xE, 4, 0xD, 1, 2, 0xF, 0xB, 8, 3, 0xA, 6, 0xC, 5, 9, 0, 7]
Sinv = [S.index(v) for v in range(16)]
sub = lambda x: S[x >> 4] << 4 | S[x & 15]
unsub = lambda x: Sinv[x >> 4] << 4 | Sinv[x & 15]
rot = lambda x: (x << 2 | x >> 6) & 0xFF           # the bit permutation P

def encrypt(x, k):                                 # 3 rounds, 4 round keys
    x = rot(sub(x ^ k[0]))
    x = rot(sub(x ^ k[1]))
    return sub(x ^ k[2]) ^ k[3]

rng = random.Random(2026)
key = [rng.randrange(256) for _ in range(4)]       # unknown to the analysis below
pairs = []
for _ in range(64):                                # chosen plaintext pairs, difference B0
    x = rng.randrange(256)
    pairs.append((encrypt(x, key), encrypt(x ^ 0xB0, key)))

count = [sum(unsub(c ^ g) ^ unsub(d ^ g) == 0x43 for c, d in pairs) for g in range(256)]
ranked = sorted(range(256), key=lambda g: -count[g])
print([(hex(g), count[g]) for g in ranked[:5]], hex(key[3]))
```

```console
$ python3 diff_attack.py
[('0x72', 9), ('0x70', 7), ('0xe2', 6), ('0x10', 3), ('0x12', 3)] 0x72
```

The analysis uses only the ciphertext pairs. The correct value $k_3 = \texttt{72}$ scores $9$, close to the expected $64/8 = 8$. The runners-up differ from it in one nibble only, where a wrong guess can still pass the test by chance; most guesses score $0$ to $3$. With $k_3$ known the last round can be removed and the attack repeated on a two-round cipher. On a real cipher the guessed part would be a few S-boxes' worth of key bits, and the data about $c/p$ pairs for a characteristic of probability $p$, with $c$ a small constant.
:::
:::

The data requirement shows what a designer must achieve: every characteristic over all but a round or two of the cipher must have probability below $2^{-n}$, so that not even the full codebook contains a right pair. That takes S-boxes with small DDT entries and a linear layer that forces many S-boxes to be active. Eli Biham and Adi Shamir published the method in 1990 and showed that DES resists it better than slightly modified variants do: their attack on the full 16 rounds needs about $2^{47}$ chosen plaintexts. Don Coppersmith of the IBM design team later confirmed that the DES S-boxes had been chosen in the 1970s with this attack in mind.

## Linear cryptanalysis

Linear cryptanalysis, introduced by Mitsuru Matsui in 1993, uses known plaintexts only. It looks for a linear equation over the bits of the plaintext, the ciphertext (or an inner state) and the key that holds with probability different from $1/2$. Key addition is again harmless: $a \cdot (x \oplus k) = a \cdot x \oplus a \cdot k$, and $a \cdot k$ is a fixed unknown bit. A bit permutation carries a mask on its input to the permuted mask on its output. For an S-box, the LAT gives the bias of each approximation. To chain approximations across rounds we need the bias of an XOR of several approximately balanced bits.

::: lemma Piling-up lemma {#lem-piling-up}
Let $X_1, \dots, X_n$ be independent bits with $\Prob[X_i = 0] = \tfrac12 + \varepsilon_i$. Then
$$
\Prob[X_1 \oplus \dots \oplus X_n = 0] = \tfrac12 + 2^{n-1}\prod_{i=1}^{n} \varepsilon_i .
$$
:::

::: proof
For a bit $X$ with $\Prob[X = 0] = \tfrac12 + \varepsilon$, the random sign $(-1)^X$ has expectation $(\tfrac12 + \varepsilon) - (\tfrac12 - \varepsilon) = 2\varepsilon$. Signs turn XOR into multiplication: $(-1)^{X_1 \oplus \dots \oplus X_n} = \prod_i (-1)^{X_i}$. The expectation of a product of independent variables is the product of the expectations, so
$$
\E\bigl[(-1)^{X_1 \oplus \dots \oplus X_n}\bigr] = \prod_{i=1}^n 2\varepsilon_i = 2^n \prod_{i=1}^n \varepsilon_i .
$$
If the XOR is $0$ with probability $\tfrac12 + \varepsilon$, the left side is $2\varepsilon$. Hence $\varepsilon = 2^{n-1}\prod_i \varepsilon_i$.
:::

Two consequences: if any one of the bits is exactly balanced ($\varepsilon_i = 0$), so is the XOR; and since $\abs{2\varepsilon_i} \le 1$, each additional approximation can only shrink the bias.

::: example A two-round linear approximation {#ex-linear}
Chain two S-box approximations through the first two rounds of the toy cipher, starting from the plaintext mask $\texttt{B0}$, and compare the predicted bias with an exact count.
::: solution
*Round 1.* The mask $\texttt{B0}$ involves only the high S-box, with input mask $\texttt{B}$. Row $\texttt{B}$ of the LAT has an entry $+4$ in column $\texttt{4}$: bias $\varepsilon_1 = 4/16 = 1/4$. The output mask $\texttt{40} = 0100\,0000_2$ is rotated by $P$ to $0000\,0001_2 = \texttt{01}$.

*Round 2.* Now only the low S-box is involved, with input mask $\texttt{1}$; row $\texttt{1}$ has the entry $+6$ in column $\texttt{7}$: $\varepsilon_2 = 6/16 = 3/8$.

Writing $v$ for the state after the second S-box layer, the two approximations add up to
$$
\texttt{B0} \cdot x \;\oplus\; \texttt{07} \cdot v \;=\; \texttt{B0} \cdot k_0 \oplus \texttt{01} \cdot k_1 ,
$$
because the intermediate mask bits cancel and only key bits remain on the right. By [[#lem-piling-up]] the bias is $2 \cdot \tfrac14 \cdot \tfrac38 = \tfrac{3}{16}$: over all 256 plaintexts, the left side should be $0$ for $128 + 48 = 176$ of them if the key bit on the right is $0$, and for $80$ if it is $1$. An exact count ([[#exr-linear]]) gives $176$ or $80$ for every key tried, according to that key bit.
:::
:::

The approximation gives a distinguisher for two rounds, and one bit of key information from the direction of the deviation. For key recovery it is used like the differential: guess the last round key, decrypt one round, and count how often the equation holds; the correct guess shows the largest deviation from one half. Detecting a bias $\varepsilon$ needs on the order of $1/\varepsilon^2$ known plaintexts, by the same statistics as the averaging argument of [[applied-cryptography/side-channels]]. Matsui's attack on DES used about $2^{43}$ known plaintexts and was carried out experimentally in 1994, the first experimental cryptanalysis of the full cipher. DES had not been designed against it.

::: widget plot
f: -2*((x - 1) + x*log2(e))
x: 1, 30
y: 0, 200
sliders: e=0.25:0.0625:0.375:0.0625
labels: \log_2 (1/\varepsilon^2)
hlines: 8; 128
caption: The base-2 logarithm of the known plaintexts needed by a linear attack, $1/\varepsilon^2$ with $\varepsilon = 2^{x-1}e^x$ from the piling-up lemma, when the approximation passes through $x$ active S-boxes each of bias $e$. With $e = 0.25$, two active S-boxes need $2^6$ texts, within the $2^8$ codebook of the toy cipher (lower line). Set $e = 0.0625 = 2^{-4}$, the largest bias of the AES S-box: at the $25$ active S-boxes that four AES rounds guarantee, the requirement exceeds the $2^{128}$ codebook (upper line).
:::

## How AES bounds both attacks

The two attacks suggest two design criteria, which Joan Daemen and Vincent Rijmen made the organising principle of AES under the name **wide trail strategy**.

First, the S-box. The AES S-box (inversion in $\mathrm{GF}(2^8)$ followed by an affine map, [[cryptography/block-ciphers#ex-gf256]]) has the best known tables for an 8-bit permutation: every non-trivial DDT entry is at most $4$, so each active S-box contributes a probability of at most $4/256 = 2^{-6}$, and every LAT entry has absolute value at most $16$, a bias of at most $2^{-4}$.

Second, the linear layer. MixColumns has **branch number** $5$: for any non-zero input difference to a column, the number of non-zero bytes in the input plus the number in the output is at least $5$. Combined with ShiftRows, which spreads each column over four columns, this gives a theorem: every differential or linear trail over four consecutive rounds of AES has at least $25$ active S-boxes.

The bound follows by multiplication. A four-round differential characteristic has probability at most $(2^{-6})^{25} = 2^{-150}$, far below $2^{-128}$. A four-round linear trail has bias at most $2^{24} \cdot (2^{-4})^{25} = 2^{-76}$, needing more than $2^{128}$ texts. AES-128 has ten rounds. These are bounds on single trails, not proofs of security (several trails can add up, and other attacks exist), but they explain why, a quarter of a century after its selection, the best known key-recovery attacks on full AES in the single-key model improve on exhaustive search by a factor of only about four. Our toy cipher, by contrast, lets a trail pass through a single S-box per round, because a bit permutation has the smallest possible branch number.

## Meet-in-the-middle attacks

When DES's 56-bit key became too short, the obvious fix was to encrypt twice with two keys: $c = E_{k_2}(E_{k_1}(p))$, for 112 key bits. Diffie and Hellman observed in 1977 that this gains almost nothing. Given a known pair $(p, c)$, the middle value can be computed from both ends:
$$
E_{k_1}(p) = D_{k_2}(c) .
$$
Compute $E_{k_1}(p)$ for all $2^{56}$ values of $k_1$ and store them in a table; then compute $D_{k_2}(c)$ for each $k_2$ and look it up. Every match is a candidate key pair. The cost is $2 \cdot 2^{56} = 2^{57}$ cipher operations and $2^{56}$ table entries, in place of $2^{112}$.

::: example False matches in double encryption {#ex-mitm}
For double DES, how many candidate key pairs survive one known plaintext pair, and how many pairs are needed to identify the key?
::: solution
There are $2^{112}$ key pairs, and a wrong pair matches a given 64-bit middle value with probability $2^{-64}$, so about $2^{112 - 64} = 2^{48}$ false candidates survive along with the right one. Testing each candidate on a second known pair $(p', c')$ leaves a false one with probability $2^{-64}$ again: $2^{48 - 64} = 2^{-16}$ expected survivors. Two pairs suffice, with $2^{48}$ extra trial encryptions, which is negligible beside $2^{57}$.
:::
:::

This is why the standard construction was **triple DES**, $c = E_{k_3}(D_{k_2}(E_{k_1}(p)))$. With three independent keys it has 168 key bits, but the meet-in-the-middle attack still applies: tabulate the single encryption on one side ($2^{56}$) and run through both keys of the double operation on the other ($2^{112}$). Its strength is therefore about $112$ bits, not $168$. The two-key variant ($k_3 = k_1$) is weaker still when the attacker has many known plaintexts. Composing components adds their strengths only if no intermediate value can be computed independently from both sides.

## Birthday attacks and short blocks

Some attacks need no weakness in the cipher at all, only a block that is too short. Among $q$ random $n$-bit values a collision is likely once $q \approx 2^{n/2}$. In CBC mode with a 64-bit block cipher, after about $2^{32}$ blocks under one key two ciphertext blocks will coincide, $c_i = c_j$. Since $c_i = E_k(p_i \oplus c_{i-1})$ and $E_k$ is a permutation, the inputs must coincide too:
$$
p_i \oplus p_j = c_{i-1} \oplus c_{j-1} .
$$
The attacker learns the XOR of two plaintext blocks; if one is known, the other is revealed.

In 2016 Karthikeyan Bhargavan and Gaëtan Leurent turned this into the **Sweet32** attack on triple DES in TLS and Blowfish in OpenVPN. A web page makes the victim's browser send the same secret cookie in millions of requests over one long-lived connection, interleaved with known text; after several hundred gigabytes, enough collisions have occurred between a cookie block and a known block to recover the cookie. $2^{32}$ blocks of 8 bytes is only 32 GiB. The response was to retire 64-bit block ciphers from protocols and to limit the data encrypted per key. With 128-bit blocks the same bound sits at $2^{64}$ blocks, but it still exists, which is why standards cap the amount of data under one AES-GCM key.

::: widget plot
f: 1 - exp(-2^(2*x - n - 1))
x: 0, 70
y: 0, 1
sliders: n=64:32:128:32
vlines: 32
labels: \Pr[\text{block collision}]
caption: The probability of at least one collision among $2^x$ ciphertext blocks of $n$ bits. For $n = 64$ the curve rises around $x = 32$ (marked), which is 32 GiB of data. Move $n$ to $128$ and the rise moves to $x = 64$. The key length does not appear in the formula at all.
:::

## Attacks on hash functions

### Length extension

The Merkle–Damgård construction ([[cryptography/hash-mac#alg-md]]) pads the message, cuts it into blocks, and feeds the blocks one by one through a compression function, starting from a fixed initial value; the final chaining value is the hash. That last fact is the weakness. A hash value $H(m)$ *is* the internal state after processing $m$ and its padding, so anyone who knows $H(m)$ and the length of $m$ can continue the computation and obtain
$$
H(m \,\|\, \mathrm{pad}(m) \,\|\, x)
$$
for any suffix $x$, without knowing $m$. This breaks the tempting MAC $t = H(k \,\|\, m)$.

::: example Extending a toy Merkle–Damgård MAC {#ex-length-ext}
Build a toy Merkle–Damgård hash with a 32-bit state and show that a valid tag for $k \,\|\, m$ yields a valid tag for a longer message, without $k$.
::: solution
```python
import hashlib

def f(h, block):                               # toy compression function, 32-bit state
    return hashlib.sha256(h + block).digest()[:4]

def pad(n):                                    # 0x80, zeros, then the length n in one byte
    return b"\x80" + bytes(-(n + 2) % 8) + bytes([n])

def toy_md(msg, h=bytes(4), prior=0):          # Merkle-Damgard over 8-byte blocks
    data = msg + pad(prior + len(msg))
    for i in range(0, len(data), 8):
        h = f(h, data[i:i + 8])
    return h

key, msg = b"k3y!secret", b"amount=10"
tag = toy_md(key + msg)                        # naive MAC: H(key || msg)

# The forger knows msg, tag and len(key), but not key.
glue = pad(len(key) + len(msg))                # the padding the MAC computation used
ext = b"&amount=9999"
forged = toy_md(ext, h=tag, prior=len(key) + len(msg) + len(glue))
print(tag.hex(), forged.hex(), len(glue))
print(forged == toy_md(key + msg + glue + ext))     # the check the verifier would do
```

```console
$ python3 length_ext.py
6e87e7a4 1a8b0bef 5
True
```

The forger restarts the hash from the state `tag` and processes only the extension, telling the padding routine how many bytes came before. The result is the correct tag of `key + msg + glue + ext`, a message that ends in `&amount=9999`. The compression function was never attacked; the flaw is in how the construction exposes its state. The same works against MD5, SHA-1, SHA-256 and SHA-512 used this way.
:::
:::

The defences are structural. **HMAC** ([[cryptography/hash-mac#def-hmac]]) hashes twice, $H(k_o \,\|\, H(k_i \,\|\, m))$, so the value an attacker could extend is hidden inside an outer hash under a key. Truncated variants such as SHA-512/256 output only part of the state. **SHA-3** uses the sponge construction, whose output reveals at most half of a large internal state, and has a keyed mode of its own (KMAC).

### Collisions in MD5 and SHA-1

A hash function with $n$-bit output cannot have more than $n/2$ bits of collision resistance. MD5 (128 bits) and SHA-1 (160 bits) turned out to have much less, through differential cryptanalysis applied to the compression function: find a difference in the message blocks whose effect on the internal state cancels with useful probability, then search for a message pair that follows the path.

- **MD5.** In 2004 Xiaoyun Wang and co-authors announced collisions for MD5, found with about an hour of computation; later improvements brought this down to seconds. In 2007 Marc Stevens, Arjen Lenstra and Benne de Weger extended the attack to **chosen-prefix** collisions, where two *different, meaningful* prefixes are completed to colliding messages. In 2008 this produced a rogue certificate-authority certificate from a CA that still signed with MD5, and in 2012 the Flame malware was found to carry a forged code-signing certificate made with a chosen-prefix MD5 collision.
- **SHA-1.** Wang, Yin and Yu showed in 2005 that SHA-1 collisions cost about $2^{69}$ operations, well under the generic $2^{80}$. In 2017 Stevens and co-authors published the first actual collision, two PDF files with the same SHA-1 hash (**SHAttered**), at a cost of about $2^{63}$ SHA-1 computations. In 2020 Gaëtan Leurent and Thomas Peyrin demonstrated a chosen-prefix collision for a comparable cost and used it to forge a PGP key certification.

Collision resistance is what hash-and-sign needs ([[cryptography/signatures#thm-hash-sign]]): if two documents collide, a signature on one is a signature on the other. So collisions break certificates, signed software and any protocol that signs a transcript hash. They do not directly give preimages (finding a message with a given hash remains infeasible for both functions) and they do not break HMAC, whose security rests on weaker properties of the compression function. So HMAC-SHA-1 in old protocols was a lesser emergency than SHA-1 signatures; [[applied-cryptography/cryptographic-agility]] tells how slowly the retirements went.

::: warning Attacks only get better
MD5 went from "a weakness in the compression function" (1993–96) to practical collisions (2004) to forged certificates (2008). SHA-1 went from a theoretical $2^{69}$ (2005) to a public collision (2017). In both cases the function stayed in use for many years after the first result, because the early attacks were called "academic". Plan the migration when the first theoretical break appears, and keep the academic and practical senses of "broken" apart when judging urgency.
:::

## Nonce reuse in stream and authenticated encryption

CTR mode and every stream cipher encrypt as $c = m \oplus \mathit{KS}(k, N)$, with a keystream determined by the key and the nonce $N$. If two messages use the same key and nonce, the keystreams are identical and
$$
c \oplus c' = m \oplus m' ,
$$
the two-time pad of [[cryptography/perfect-secrecy]]. Known or guessable parts of one message reveal the corresponding parts of the other, and redundancy in natural-language or protocol data usually lets both be separated.

In **GCM** the damage is greater, because the authentication fails too. GCM computes its tag by evaluating a polynomial whose coefficients are the ciphertext blocks at a secret point $H = E_k(0)$ in the field $\mathrm{GF}(2^{128})$, and then masking the result with a value $s_N$ derived from the key and the nonce:
$$
t = c_1 H^{\ell+1} + \dots + c_\ell H^2 + \mathit{len} \cdot H + s_N .
$$
The mask is what hides $H$. If a nonce is used twice, the masks are equal and cancel in the sum of the two tags, leaving a polynomial equation in $H$ with known coefficients. Its roots are few and can be computed, and with $H$ the attacker can forge tags for modified messages. Antoine Joux described this in 2006 and called it the **forbidden attack**.

::: example The forbidden attack on a toy polynomial MAC {#ex-forbidden}
A toy authenticator works modulo the prime $251$: for a two-block message $(c_1, c_2)$ the tag is $t = c_1 H^2 + c_2 H + s_N \bmod 251$, with secret $H$ and a secret mask $s_N$ per nonce. Under one nonce an observer sees $(10, 20)$ with tag $37$ and $(10, 5)$ with tag $137$. Recover $H$ and forge a tag for $(99, 1)$ under that nonce.
::: solution
Subtracting the two tag equations cancels $s_N$ and the equal first blocks: $37 - 137 \equiv (20 - 5)H$, that is $15H \equiv 151 \pmod{251}$. Since $15 \cdot 67 = 1005 = 4 \cdot 251 + 1$, $15^{-1} = 67$ and $H = 151 \cdot 67 \bmod 251 = 77$.

Then $H^2 = 5929 \equiv 156$, and the mask follows from the first message: $s_N = 37 - (10 \cdot 156 + 20 \cdot 77) = 37 - (54 + 34) \equiv 200$. The forged tag for $(99, 1)$ is $99 \cdot 156 + 77 + 200 \equiv 133 + 277 \equiv 159 \pmod{251}$.

Had the messages differed in both blocks, the equation would have been quadratic in $H$, with up to two roots to test. Knowledge of $H$ also outlasts the nonce: for any captured message under *any* nonce, the attacker can change the ciphertext and adjust the tag by the difference of the two polynomials, without knowing that message's mask.
:::
:::

Nonce reuse happens in practice: counters reset after a restart, or virtual machines are cloned. A 2016 Internet-wide scan by Böck and co-authors found TLS servers that repeated GCM nonces. The systematic defence is **misuse-resistant authenticated encryption**. In the **SIV** construction of Rogaway and Shrimpton (2006), the encryption is made in two passes: a PRF of the nonce, the associated data and the *whole plaintext* produces a synthetic initialisation vector, which serves both as the authentication tag and as the nonce for CTR encryption. If a nonce is repeated with a different message, the synthetic value differs, so the keystreams are unrelated; the only thing revealed is whether two messages under the same nonce were identical. AES-SIV (RFC 5297) and AES-GCM-SIV (RFC 8452) are standardised; the price is that the message is processed twice.

### RC4 biases

The stream cipher RC4 (1987) shows how statistical cryptanalysis ends a primitive. Its keystream is not uniform: Mantin and Shamir showed in 2001 that the second output byte is zero with probability about $2/256$, twice the proper value, and many further biases were found. The same year Fluhrer, Mantin and Shamir exploited weak keys in the way WEP used RC4, which broke Wi-Fi encryption outright. In 2013 AlFardan and co-authors used single-byte biases to recover plaintext sent repeatedly over TLS, and RFC 7465 prohibited RC4 in TLS in 2015.

::: quiz
A service authenticates API requests with `tag = SHA-256(secret || request)`. Which statement is correct?

- [ ] It is secure because SHA-256 is collision-resistant.
- [ ] It is insecure because SHA-256 collisions can be found.
- [x] It is insecure because of length extension: from one valid request and tag, an attacker can compute a valid tag for that request followed by padding and data of its choice.
- [ ] It is secure as long as the secret has 256 bits.
::: solution
Collision resistance is not the property a MAC needs, and no collision for SHA-256 is known. The problem is that the tag is the full internal state of a Merkle–Damgård hash, which can be continued. HMAC-SHA-256 fixes it; so does SHA-3 or a truncated hash, but the standard answer is HMAC.
:::
:::

::: history
Differential cryptanalysis was published by Eli Biham and Adi Shamir in 1990, though IBM's designers had known the idea, which they called the T-attack, when they built DES in the mid-1970s, and had kept it confidential at the NSA's request. Mitsuru Matsui's linear cryptanalysis followed in 1993. The two methods shaped the AES competition (1997–2000): Rijndael's wide trail strategy was designed around provable bounds against both. For hash functions, Hans Dobbertin's attacks on MD4 and on the compression function of MD5 in the mid-1990s gave early warning, and Wang's 2004–05 results on MD5 and SHA-1 prompted the public competition that selected Keccak as SHA-3 in 2012.
:::

## Where this leads

[[applied-cryptography/security-levels]] turns attack costs into bits of security and makes precise the difference between a certificational break and a practical one. [[applied-cryptography/cryptographic-agility]] studies the retirements of MD5, SHA-1, RC4 and triple DES as engineering projects, and [[applied-cryptography/randomness]] covers the generation of nonces.

::: summary
- An **attack** is measured by its goal, its model and its data, time and memory against the generic baselines; a cipher is academically broken when any attack beats them ([[#def-attack]]).
- **Differential cryptanalysis** traces XOR differences through the cipher using the DDT, multiplying S-box probabilities along a characteristic, and recovers last-round key bits by counting right pairs ([[#ex-characteristic]], [[#ex-diff-attack]]).
- **Linear cryptanalysis** chains biased linear approximations from the LAT with the **piling-up lemma**, and needs about $1/\varepsilon^2$ known plaintexts ([[#lem-piling-up]], [[#ex-linear]]).
- **AES** bounds both: an S-box with small table entries and a linear layer forcing at least 25 active S-boxes in four rounds.
- **Meet-in-the-middle** makes double encryption no stronger than single and gives triple DES about 112 bits ([[#ex-mitm]]); **birthday collisions** limit a 64-bit block to far less than $2^{32}$ blocks per key (Sweet32).
- **Length extension** breaks $H(k \,\|\, m)$ on Merkle–Damgård hashes ([[#ex-length-ext]]); HMAC and SHA-3 resist. **MD5 and SHA-1 collisions** break signatures but not HMAC or preimage resistance.
- **Nonce reuse** reveals $m \oplus m'$ in CTR and the authentication key in GCM ([[#ex-forbidden]]); SIV modes limit the damage.
:::

## Exercises

::: exercise Expected right pairs {level=1 check="24"}
In the toy S-box, $\mathrm{DDT}[\texttt{F}][\texttt{4}] = 6$ and $\mathrm{DDT}[\texttt{1}][\texttt{C}] = 4$. A two-round characteristic of the toy cipher uses these two transitions and no other active S-box. Among the $256$ ordered plaintext pairs $(x, x \oplus \Delta)$ with the right input difference, how many are expected to follow it? (Enter the number.)
::: solution
The probability is $\tfrac{6}{16} \cdot \tfrac{4}{16} = \tfrac{3}{32}$, so $256 \cdot 3/32 = 24$ pairs are expected. The characteristic is $\texttt{F0} \to \texttt{40} \to \texttt{01} \to \texttt{0C} \to \texttt{30}$, whose output difference lies in one nibble.
:::
:::

::: exercise Piling up three approximations {level=1 check="0.03125"}
Three independent linear approximations have biases $1/4$, $1/4$ and $1/8$. What is the bias of their XOR? (Enter it as a decimal.) About how many known plaintexts does a distinguisher based on it need?
::: solution
$2^{2} \cdot \tfrac14 \cdot \tfrac14 \cdot \tfrac18 = \tfrac{1}{32} = 0.03125$. The data needed is on the order of $1/\varepsilon^2 = 1024$ known plaintexts.
:::
:::

::: exercise Data before a block collision {level=1 check="32"}
A 64-bit block cipher in CBC mode encrypts 8-byte blocks. How many gibibytes of data correspond to $2^{32}$ blocks, where the collision probability is about $0.39$? (Enter the number.)
::: solution
$2^{32} \cdot 8 = 2^{35}$ bytes $= 2^{35}/2^{30} = 32$ GiB, an amount a fast connection carries in minutes to hours. For a 128-bit block the corresponding figure is $2^{64} \cdot 16 = 2^{68}$ bytes.
:::
:::

::: exercise Meet in the middle on a small cipher {level=2 check="3"}
A cipher with 16-bit blocks and 20-bit keys is used in double encryption with two independent keys. How many false key pairs are expected to survive the meet-in-the-middle test on one known pair, and how many known pairs are needed before the expected number of false survivors drops below one? (Enter the number of pairs.)
::: solution
There are $2^{40}$ key pairs, each matching a 16-bit middle value with probability $2^{-16}$: $2^{24}$ false survivors after one pair, $2^{8}$ after two, $2^{-8}$ after three. So $3$ pairs.
:::
:::

::: exercise A repeated nonce {level=2 check="123"}
In the toy authenticator of [[#ex-forbidden]], two messages under one nonce are $(7, 100)$ with tag $27$ and $(7, 90)$ with tag $52$. Find $H$. (Enter the number.) You may use $10 \cdot 226 = 2260 = 9 \cdot 251 + 1$.
::: solution
Subtracting, $27 - 52 \equiv (100 - 90)H$, so $10H \equiv -25 \equiv 226 \pmod{251}$. The hint gives $10^{-1} = 226$, so $H = 226^2 \bmod 251 = 51076 - 203 \cdot 251 = 123$. One repetition of a nonce has revealed the long-term authentication key.
:::
:::

::: exercise Why HMAC resists extension {level=2}
In [[#ex-length-ext]] the forger continued the hash from the tag. Explain precisely which step fails if the tag is instead $H(k_o \,\|\, H(k_i \,\|\, m))$, and why the "secret suffix" MAC $H(m \,\|\, k)$, which also resists extension, is still a poor design.
::: solution
The forger can still extend the outer hash, obtaining $H(k_o \,\|\, h \,\|\, \mathrm{pad} \,\|\, x)$ for the inner hash value $h$. But a valid tag for another message $m'$ is $H(k_o \,\|\, h')$ with $h' = H(k_i \,\|\, m')$: the outer input must be exactly $k_o$ followed by one hash value, with nothing after it, so the extended value is not the tag of any message. And the inner hash value $h$, which the forger would need in order to extend the *inner* computation, is never revealed.

For $H(m \,\|\, k)$ the key comes last, so extension does not apply. But a collision $H(m) = H(m')$ of the unkeyed hash, found offline for messages of equal length, gives the same internal state before the key is absorbed and hence $H(m \,\|\, k) = H(m' \,\|\, k)$: a tag on $m$ is a forgery on $m'$. The MAC is then only as strong as the hash's collision resistance, which for MD5 is nothing.
:::
:::

::: exercise Affine S-boxes are useless {level=3}
Let $S(x) = Mx \oplus c$ be an affine map on $m$ bits, with $M$ an invertible binary matrix. Prove that each row of its DDT contains a single non-zero entry, equal to $2^m$, and that every LAT entry is $0$ or $\pm 2^{m-1}$. What does this mean for a cipher built from such S-boxes?
::: solution
*DDT.* $S(x) \oplus S(x \oplus a) = Mx \oplus c \oplus Mx \oplus Ma \oplus c = Ma$ for every $x$. So input difference $a$ always gives output difference $Ma$: the entry $\mathrm{DDT}[a][Ma]$ is $2^m$ and the rest of the row is zero.

*LAT.* $b \cdot S(x) = b \cdot Mx \oplus b \cdot c = (M^{\mathsf T} b) \cdot x \oplus b \cdot c$. So $a \cdot x \oplus b \cdot S(x) = (a \oplus M^{\mathsf T} b) \cdot x \oplus b \cdot c$. If $a = M^{\mathsf T} b$ this is the constant $b \cdot c$: the equation holds for all $x$ or for none, giving the entry $+2^{m-1}$ or $-2^{m-1}$. Otherwise it is a non-constant linear function of $x$ plus a constant, which is balanced, and the entry is $0$.

With such S-boxes every characteristic has probability $1$ and every round has approximations of bias $\pm\tfrac12$. In fact the whole cipher is then an affine map of the plaintext for each key, $c = Ap \oplus b_k$, and a handful of known plaintexts determine it by linear algebra. Non-linearity of the S-box is the only source of strength in an SPN, and the DDT and LAT measure how far an S-box is from affine.
:::
:::

::: exercise Verify the linear approximation {#exr-linear level=3}
Write a program that, for several random keys of the toy cipher, counts over all 256 plaintexts how often $\texttt{B0} \cdot x = \texttt{07} \cdot v$, where $v$ is the state after the second S-box layer, and prints the key bit $\texttt{B0} \cdot k_0 \oplus \texttt{01} \cdot k_1$ beside each count. Explain the output and say how an attacker without access to $v$ would use the approximation.
::: solution
```python
import random
S = [0xE, 4, 0xD, 1, 2, 0xF, 0xB, 8, 3, 0xA, 6, 0xC, 5, 9, 0, 7]
sub = lambda x: S[x >> 4] << 4 | S[x & 15]
rot = lambda x: (x << 2 | x >> 6) & 0xFF
par = lambda v: bin(v).count("1") & 1

rng = random.Random(5)
for trial in range(6):
    k0, k1 = rng.randrange(256), rng.randrange(256)
    v2 = lambda x: sub(rot(sub(x ^ k0)) ^ k1)          # state after two S-box layers
    agree = sum(par(0xB0 & x) == par(0x07 & v2(x)) for x in range(256))
    print(agree, par(0xB0 & k0) ^ par(0x01 & k1))
```

```console
$ python3 linear_check.py
176 0
176 0
176 0
176 0
80 1
176 0
```

The count is $176 = 128 + 48$ when the key bit is $0$ and $80 = 128 - 48$ when it is $1$: a bias of $\pm 48/256 = \pm 3/16$, as the piling-up lemma predicted in [[#ex-linear]].

An attacker sees plaintexts and ciphertexts, not $v$. Since $c = S(P(v) \oplus k_2) \oplus k_3$, guessing $k_3$ and inverting the last S-box layer gives $P(v) \oplus k_2$, whose masked parity differs from that of $v$ only by a fixed key bit. For each guess of the relevant part of $k_3$ the attacker counts agreements over the known plaintexts; the correct guess gives a count far from half, in one direction or the other, and wrong guesses give counts near half. This is Matsui's second algorithm.
:::
:::

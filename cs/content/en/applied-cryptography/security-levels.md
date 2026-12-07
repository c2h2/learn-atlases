A product sheet says "128-bit security". A news headline says a hash function has been "broken". A standard says that a $3072$-bit RSA key and a $256$-bit elliptic-curve key are "equivalent". Each of these statements compresses a great deal of analysis into one number or one word, and each is easy to misread. A system described as broken may be in no practical danger for decades; a system with no known practical attack may already be unfit for new designs; and two key sizes are equivalent only with respect to particular algorithms and a particular way of counting their cost.

This chapter makes the vocabulary precise. We define what a security level is, look at the different ways of counting the cost of an attack, and work out with explicit arithmetic why $2^{80}$ operations are within the reach of a large organisation and $2^{128}$ are not. We then derive the key-size tables that standards publish from the running times of the best known attacks, separate the cryptanalyst's meaning of "broken" from practical key recovery using the history of MD5, SHA-1, RC4 and small RSA and Diffie–Hellman moduli, and finally ask how the numbers would move if an attack improved. That last calculation is deliberately hypothetical, and is labelled as such. The chapter uses the attack costs established in [[applied-cryptography/generic-discrete-log]] and [[applied-cryptography/factoring-and-rsa]].

## What a security level measures

For an ideal cipher with a $k$-bit key, the only attack is to try keys. An attacker who tries $t$ keys finds the right one with probability $t/2^k$, and the expected work to find it is about $2^{k-1}$ trials. This is the yardstick against which everything else is measured.

::: definition Security level {#def-bits}
A scheme has **$\lambda$-bit security** against a class of attacks if every known attack in the class that runs in time $t$ and succeeds with probability $\epsilon$ has $t/\epsilon \ge 2^{\lambda}$, where time is counted in units comparable to one evaluation of a block cipher. Equivalently, breaking it costs at least as much as exhaustive search for a $\lambda$-bit key.
:::

Four features of the definition deserve attention.

- **It is about known attacks.** A security level is a statement about the state of cryptanalysis on the day it is made, not a theorem. For almost no deployed primitive is a lower bound proved.
- **It trades time against success probability.** A $128$-bit level does not say that an attacker with $2^{80}$ operations gets nothing; it says they succeed with probability about $2^{-48}$. The ratio $t/\epsilon$ is what matters.
- **The unit is coarse.** One "operation" may be a cipher evaluation, a hash, an elliptic-curve addition or a step of a sieve, and these differ in cost by factors of thousands. Security levels are therefore meaningful to within a few bits, and a difference between $127$ and $128$ is noise.
- **It depends on the attack model.** A level may assume a bound on the data available to the attacker, on memory, or on the number of keys under attack at once.

::: proposition Guessing against many targets {#prop-guess}
Suppose $T$ independent uniformly random $k$-bit keys are in use, and an attacker makes $t$ guesses, each of which can be tested against all $T$ keys. The probability that at least one key is found is at most $tT/2^{k}$.
:::

::: proof
A fixed guess equals a fixed uniformly random key with probability $2^{-k}$. There are $tT$ pairs of a guess and a key, and by the union bound the probability that some pair matches is at most $tT \cdot 2^{-k}$.
:::

::: example Time, success probability and targets {#ex-tradeoff}
An attacker can afford $2^{80}$ trial encryptions. What is their chance of recovering (a) one particular AES-128 key, (b) at least one of $2^{32}$ AES-128 keys for which they hold a known plaintext block encrypted under each, (c) one particular AES-256 key?
::: solution
By [[#prop-guess]]: (a) $2^{80}/2^{128} = 2^{-48}$, about $3.6 \times 10^{-15}$. (b) At most $2^{80} \cdot 2^{32}/2^{128} = 2^{-16}$, about one in $65{,}000$: the attacker encrypts the known block under each guessed key and looks the result up in a table of the $2^{32}$ target ciphertexts, so every guess is tested against all targets at once. (c) $2^{80}/2^{256} = 2^{-176}$. The level of AES-128 in the single-target model is $128$ bits; with $2^{32}$ targets it is effectively $96$ bits for the weakest of them. We return to this in the last section.
:::
:::

## Counting the cost of an attack

"Operations" is the simplest cost measure and often not the right one.

**Memory.** An attack that needs $2^{64}$ steps and negligible storage is very different from one that needs $2^{64}$ steps and $2^{64}$ stored values with fast random access. This is why the low-memory versions of collision search matter: Pollard's rho and the parallel collision search of van Oorschot and Wiener find discrete logarithms and hash collisions with the same number of steps as the table-based methods and almost no memory. Conversely the matrix step of the number field sieve needs a large, tightly connected machine, and is a real bottleneck.

**Time on a clock.** $2^{80}$ operations on one processor core take longer than the age of the universe; on $2^{30}$ cores they take $2^{30}$ times less, if the attack parallelises. Exhaustive search, rho and sieving do; some steps of other attacks do not.

**Area times time.** A cost model that charges for the size of the machine multiplied by how long it runs captures both of the above, and penalises attacks whose memory must communicate across long wires. In this model some textbook trade-offs lose their advantage, and estimates for the number field sieve change by several bits.

**Money and energy.** In the end an attacker pays for hardware and electricity, and this gives the most concrete calibration of all.

::: example Why 80 bits are within reach and 128 are not {#ex-energy}
Estimate the time, energy and electricity cost of $2^{80}$, $2^{96}$, $2^{112}$ and $2^{128}$ hash evaluations, under the following stated assumptions, which are orders of magnitude for the mid-2020s: (i) the largest publicly known special-purpose computation, the Bitcoin mining network, performs about $10^{21} \approx 2^{70}$ hash operations per second; (ii) efficient special-purpose hardware spends about $2 \times 10^{-11}$ joules per hash; (iii) electricity costs $0.05$ USD per kilowatt-hour; (iv) the world's annual primary energy consumption is about $6 \times 10^{20}$ J.
::: solution
A year has $3.16 \times 10^7 \approx 2^{24.9}$ seconds, so by (i) the network performs about $2^{94.7}$ operations per year. One kilowatt-hour is $3.6 \times 10^6$ J.

| operations | time at $10^{21}$ per second | energy at $2\times10^{-11}$ J each | electricity cost | share of world energy |
|---|---|---|---|---|
| $2^{80} \approx 1.2\times10^{24}$ | $20$ minutes | $2.4 \times 10^{13}$ J $= 6.7$ GWh | about $340{,}000$ USD | negligible |
| $2^{96} \approx 7.9\times10^{28}$ | $2.5$ years | $1.6 \times 10^{18}$ J | about $22$ billion USD | $0.3\%$ of one year |
| $2^{112} \approx 5.2\times10^{33}$ | $165{,}000$ years | $1.0 \times 10^{23}$ J | about $1.4 \times 10^{15}$ USD | $173$ years |
| $2^{128} \approx 3.4\times10^{38}$ | $1.1\times10^{10}$ years | $6.8 \times 10^{27}$ J | about $10^{20}$ USD | $11$ million years |

So $2^{80}$ is a modest project for an organisation with special-purpose hardware: hours, and the electricity bill of a small factory. $2^{96}$ would occupy the largest computation on Earth for years and cost as much as a large national programme. $2^{112}$ exceeds the world's energy supply by two orders of magnitude, and $2^{128}$ by seven.

Better hardware changes the picture less than one might hope. By Landauer's principle an irreversible bit operation at temperature $T$ dissipates at least $k_BT\ln 2$, about $2.9 \times 10^{-21}$ J at room temperature. If a hash evaluation needs on the order of $2^{15}$ such operations, then $2^{128}$ hashes need at least $3 \times 10^{22}$ J, about $50$ years of the world's present energy use, even on hardware at the thermodynamic limit. The same bound for $2^{256}$ exceeds the total energy the Sun will radiate in its lifetime by many orders of magnitude.
:::
:::

The assumptions matter more than the decimals. A different hash rate or energy price moves each row by a few bits; nothing plausible moves $2^{128}$ into reach. This is the reasoning behind three thresholds that recur in standards: **$80$ bits** was the target of the 1990s and is now regarded as broken in the practical sense (the first SHA-1 collision, at about $2^{63}$ operations, was computed in 2017, and the Bitcoin network performs $2^{80}$ hashes every twenty minutes); **$112$ bits** is the level at which standards are retiring algorithms during the 2020s and 2030s; **$128$ bits** is the general-purpose level, chosen to be far out of reach with a margin for progress.

## Comparing different systems

A security level lets us compare systems whose keys have nothing in common. For each we take the best known attack and ask how large the parameter must be for that attack to cost $2^\lambda$.

**Symmetric ciphers and hashes.** With no attack better than search, a $k$-bit key gives $k$ bits. A hash function with $n$-bit output gives $n$ bits against preimages and, by the birthday bound ([[cryptography/hash-mac#thm-birthday]]), $n/2$ bits against collisions.

**Elliptic curves.** For a well-chosen curve whose group has prime order $q$, the best known attack is Pollard's rho, at about $0.886\sqrt q$ group operations ([[applied-cryptography/generic-discrete-log]]). A curve of $b$ bits therefore gives $b/2$ bits: the cost is exponential in the key size, with exponent one half.

**RSA and finite-field Diffie–Hellman.** The number field sieve factors $N$, and computes discrete logarithms modulo a prime $p$ of the same size, in time $L_N[1/3, 1.923]$ ([[applied-cryptography/factoring-and-rsa#def-L]]). The cost is subexponential, growing roughly like the cube root of the key length in the exponent, so that every additional bit of security costs more key than the last.

::: example Calibrating the number field sieve {#ex-calibrate}
Use the factorisation of RSA-768 (about $2000$ core-years on $2.2$ GHz processors, completed in 2009) to turn the asymptotic formula into estimates for larger moduli.
::: solution
Let $\ell(b) = \log_2 L_N[1/3, 1.923]$ for a $b$-bit $N$ with the $o(1)$ set to zero: $\ell(768) = 76.5$, $\ell(1024) = 86.8$, $\ell(2048) = 116.9$, $\ell(3072) = 138.7$, $\ell(7680) = 203.0$, $\ell(15360) = 269.4$. The recorded effort was $2000 \times 3.16\times10^7 \times 2.2\times10^9 \approx 1.4\times10^{20} \approx 2^{66.9}$ processor cycles, so the formula overestimates by $76.5 - 66.9 = 9.6$ bits at this size. Assuming the same correction elsewhere (the standard extrapolation, and an assumption) gives:

| modulus bits | $1024$ | $2048$ | $3072$ | $7680$ | $15360$ |
|---|---|---|---|---|---|
| estimated $\log_2$ cycles | $77.2$ | $107.3$ | $129.1$ | $193.4$ | $259.8$ |
| NIST security level | $80$ | $112$ | $128$ | $192$ | $256$ |

The agreement with the published table is closer than the method deserves: a processor cycle is not a cipher evaluation, memory is ignored, and the correction is fitted at one point. But it shows where the table comes from, and that $1024$-bit RSA sits about $2^{10}$ times above a computation that was done in 2009.
:::
:::

The table below is the one in NIST Special Publication 800-57 Part 1, which most other standards follow closely.

| security level | symmetric cipher | RSA or finite-field modulus | elliptic-curve group order |
|---|---|---|---|
| $112$ | 3-key Triple DES | $2048$ | $224$ |
| $128$ | AES-128 | $3072$ | $256$ |
| $192$ | AES-192 | $7680$ | $384$ |
| $256$ | AES-256 | $15360$ | $512$ to $521$ |

The elliptic-curve column is twice the first column, as the square-root rule says. The RSA column grows much faster: doubling the level from $128$ to $256$ multiplies the modulus by five. That is why RSA is rarely used above $4096$ bits and why systems aiming at $192$ bits or more use curves.

::: quiz
A designer notes that RSA-3072 and the curve P-256 are both rated at $128$ bits and concludes that they will always stand or fall together. Why is this wrong?

- [ ] RSA-3072 is actually much stronger, because its key is longer.
- [x] The two ratings rest on different algorithms for different problems, and progress on one need not affect the other.
- [ ] P-256 is actually much stronger, because no subexponential attack applies.
- [ ] The ratings include a quantum attacker for one and not the other.
::: solution
The equivalence means only that the best known classical attack on each costs about $2^{128}$ today. One rating comes from the number field sieve and the other from Pollard's rho. An improvement in sieving would lower RSA's level and leave the curve untouched, and the reverse holds for an advance on the elliptic-curve discrete logarithm. Against a large quantum computer both fall together, because Shor's algorithm solves both problems.
:::
:::

## What "broken" means

Cryptanalysts and engineers use the word differently, and most confusion about the state of an algorithm comes from that.

::: definition Broken, in two senses {#def-broken}
A primitive designed for $\lambda$-bit security is **broken in the cryptanalytic sense** when an attack is published that costs less than $2^\lambda$ in the model of the design: fewer than $2^k$ operations to recover a $k$-bit key, fewer than $2^{n/2}$ to find a collision in an $n$-bit hash. It is **broken in the practical sense** when an attack has been, or plainly could be, carried out against real uses with resources that some attacker has.
:::

The first sense is a statement about the design claim: something in the structure can be exploited, however slightly. It says nothing by itself about danger. The best known key-recovery attack on full AES-128, the biclique attack of 2011, costs about $2^{126.1}$ encryptions. AES-128 is "broken" by the definition and exactly as safe as before; nobody proposes to retire it for that reason. In the other direction, DES was never broken by more than a modest factor in the cryptanalytic sense, but its $56$-bit key was searched exhaustively in 1998 by a machine costing under $250{,}000$ US dollars. It was practically dead by design.

Between the two senses lies the important region: attacks that are far from practical when published and that move. The record is consistent.

| primitive | first cryptanalytic break | practical break | retirement |
|---|---|---|---|
| MD5 (collisions, design $2^{64}$) | 2004: collisions in about an hour | 2008: forged certificate authority; 2012: forged code-signing certificate used by malware | still being removed in the 2010s |
| SHA-1 (collisions, design $2^{80}$) | 2005: $2^{69}$, not carried out | 2017: first collision, about $2^{63}$; 2020: chosen-prefix collisions | certificates stopped 2016–2017; NIST retirement set for 2030 |
| RC4 | 2001: biased keystream, WEP keys recovered | 2013: plaintext recovery in TLS from many sessions | prohibited in TLS in 2015 |
| RSA, $512$ bits | (number field sieve applies) | 1999: factored; by 2015, a few hours of rented computing | "export" keys exploited in 2015 |
| RSA, $768$ bits | | 2009: factored, about $2000$ core-years | |
| Diffie–Hellman, $512$ and $1024$ bits | (number field sieve applies) | 2015: $512$-bit broken in the Logjam work; $1024$-bit estimated to be within reach of a state | $2048$ bits and above required since |

Three patterns stand out. First, attacks improve and never get worse: the SHA-1 estimate fell from $2^{69}$ to $2^{63}$ before anyone ran it, and twelve years separated the first analysis from the first collision. Second, a break is usually of one property. MD5 and SHA-1 lost collision resistance; no practical preimage attack on either is known, and HMAC with them is not known to be forgeable. Whether a use is affected depends on which property it needs ([[cryptography/hash-mac]]). Third, the gap between the two senses is the time available for migration, and it has repeatedly been wasted: the certificate forgery of 2008 used an MD5 collision four years after collisions became easy.

The Diffie–Hellman row adds a twist. The expensive part of the number field sieve for discrete logarithms depends only on the prime $p$, not on the particular key exchange. The Logjam authors (2015) observed that a large fraction of servers used one of a handful of standard $512$-bit and $1024$-bit primes. After a precomputation for one prime, taking about a week for $512$ bits on an academic cluster, each individual key exchange using that prime could be broken in about a minute. They estimated that the corresponding precomputation for a $1024$-bit prime, though enormous, was within the means of a national agency, and would pay for itself across millions of connections. A parameter can thus be broken in the practical sense for one attacker and not for others.

::: quiz
A paper shows how to find collisions in a $256$-bit hash function with $2^{120}$ operations and $2^{100}$ bits of memory. Which description is accurate?

- [ ] The function is unbroken, because $2^{120}$ operations are infeasible.
- [ ] The function must be removed from all products immediately, because it is broken.
- [x] The function is broken in the cryptanalytic sense (the design claim is $2^{128}$) and not in the practical sense; it should not be chosen for new designs, and its users should plan a migration.
- [ ] Only its preimage resistance is affected.
::: solution
The attack beats the birthday bound of $2^{128}$, so the design claim fails and the structure has an exploitable weakness. Nobody can run it. The history of MD5 and SHA-1 says that such attacks tend to improve, so the sensible response is orderly replacement, not panic and not indifference. Nothing is implied about preimages.
:::
:::

## Security margin

Because attacks improve, designers do not set parameters at the edge of the best known attack. The distance between what has been broken and what is deployed is the **security margin**, and it comes in several forms.

- **Rounds.** Symmetric primitives repeat a round function. The best published key-recovery attacks on AES-128 reach $7$ of its $10$ rounds; practical collision attacks on SHA-256 reach about half of its $64$ steps. The unbroken rounds are the margin.
- **Parameter size.** A $3072$-bit modulus stands about $2^{60}$ above the largest factorisation ever carried out. Choosing the $192$-bit or $256$-bit row of the table where $128$ would do is a margin against better algorithms.
- **Time.** Data encrypted today may be recorded and attacked later, so the level must hold for as long as the data must stay secret plus the time a migration would take. For signatures only the period of validity matters, since a signature cannot be forged retrospectively once it is no longer accepted.

Margin costs performance, and designs differ in how much they buy. It cannot be computed, only judged from how well the problem has been studied and how its attacks have progressed.

## How an improved attack would move the numbers

Suppose an attack improves. How much of a system's security is lost depends on what kind of improvement it is, and the arithmetic is worth doing once.

A **constant-factor** improvement, even a large one, costs few bits: an attack $1000$ times faster removes $10$ bits. An improvement in the **constant of an L-function** costs more. The special number field sieve, which applies to moduli of special algebraic form, replaces $1.923$ by $1.526$; by the formula of [[#ex-calibrate]] this lowers a $1024$-bit modulus by about $18$ bits and a $2048$-bit one by about $24$, which is why primes and moduli of special form are avoided, and why a $1024$-bit discrete logarithm modulo a specially constructed prime could be computed by an academic team in 2016. An improvement in the **exponent** changes everything.

::: example Three scalings for elliptic curves, one real and two hypothetical {#ex-scalings}
For curves with group orders of $256$, $384$ and $521$ bits, compute the security level under (a) the square-root cost of the best known attack, (b) a hypothetical attack costing the cube root of the group order, and (c) a hypothetical subexponential attack costing $L_q[1/2, 1]$ or $L_q[1/3, 1.923]$. **Only (a) corresponds to a published algorithm.** No classical attack with the cost of (b) or (c) is known for elliptic curves over prime fields, and for generic groups the square-root bound is provably optimal.
::: solution
For (a) and (b) the level is $b/2$ and $b/3$ for a $b$-bit order. For (c), evaluate the L-function at $q = 2^b$ with $o(1) = 0$.

| group order (bits) | (a) square root | (b) cube root, hypothetical | (c) $L_q[1/2, 1]$, hypothetical | (c) $L_q[1/3, 1.923]$, hypothetical |
|---|---|---|---|---|
| $256$ | $128$ | $85.3$ | $43.7$ | $46.7$ |
| $384$ | $192$ | $128$ | $55.6$ | $56.2$ |
| $521$ | $260.5$ | $173.7$ | $66.5$ | $64.4$ |

Under (b), a $256$-bit curve would fall to about $85$ bits, in the range that [[#ex-energy]] found to be within reach of a large organisation; a $384$-bit curve would be exactly at the $128$-bit level, and a $521$-bit curve comfortably above it. A larger curve is therefore a complete answer to a change of exponent from $1/2$ to $1/3$: the cure is to multiply the key size by $3/2$, at the price of field operations that are roughly $(3/2)^2$ times slower and scalar multiplications roughly $(3/2)^3 \approx 3.4$ times slower.

Under (c) no standard curve survives, and enlarging the curve hardly helps: the $521$-bit curve is only some $20$ bits better than the $256$-bit one. To reach $128$ bits against an $L[1/3, 1.923]$ attack the group order would need about $3000$ bits, as for RSA, and elliptic curves would lose the advantage for which they are used.
:::
:::

::: widget plot
f: x/2; x/3; c*(x*ln(2))^(1/3)*ln(x*ln(2))^(2/3)/ln(2)
x: 128, 1024
y: 0, 300
sliders: c=1.923:1:3:0.001
labels: \sqrt{q}\ \text{(known)}; \sqrt[3]{q}\ \text{(hypothetical)}; L_q[1/3, c]\ \text{(hypothetical for curves)}
points: 256,128; 384,192; 521,260.5; 256,85.3; 384,128; 521,173.7
caption: Security level in bits against the size $x$ of the group order in bits, under the three scalings of [[#ex-scalings]]. The upper line is the square-root cost of the best known attack on a well-chosen curve; the dots on it are the $256$-, $384$- and $521$-bit curves. The middle line is a hypothetical cube-root attack, with the same three curves marked: notice that the $384$-bit curve lands exactly where the $256$-bit curve stands today. The bottom curve is a subexponential cost $L_q[1/3, c]$, which is real for RSA and finite-field Diffie–Hellman (read $x$ as the modulus length) and purely hypothetical for curves. Notice how flat it is: extra key length buys almost nothing. Move $c$ to see how a change in the constant shifts the whole curve.
:::

How plausible is any of this? For generic algorithms, which use only the group operation, Victor Shoup proved in 1997 that $\sqrt q$ steps are necessary, so an improvement must exploit the structure of the curve. That has happened for special families: curves that pairings map into small finite fields, anomalous curves, and curves over some extension fields, where index-calculus methods apply ([[applied-cryptography/special-curve-attacks]]). There is also a precedent for a sudden change of exponent: in 2013 and 2014 the discrete logarithm problem in finite fields of *small characteristic*, long thought to cost $L[1/3]$, was shown to be solvable in quasi-polynomial time, which ended the use of pairings over such fields. For elliptic curves over prime fields, three decades of work have improved only the constant of the square-root attack. The table is not a prediction. It shows what a defender should ask on hearing that an algorithm has been "weakened": is the change in a constant, in an exponent, or in the shape of the function, and which parameter sets, if any, restore the level?

**Quantum computers.** The two main quantum algorithms illustrate the same distinction. Grover's algorithm searches $2^k$ keys in about $2^{k/2}$ sequential quantum operations: a change of exponent, answered by doubling the key (AES-256), and in practice milder than it sounds, because the computation parallelises badly and each step is costly. Shor's algorithm solves factoring and discrete logarithms, including those on elliptic curves, in polynomial time: a change of shape, which no increase in key size answers. The response is to replace the algorithms, and [[cryptography/post-quantum]] describes how.

## Parameter choices in standards

Standards turn these considerations into lists. NIST's guidance allows the $112$-bit level for existing systems during the 2020s, treats $128$ bits as the baseline for new ones, and proposed, in a 2024 draft, to retire the quantum-vulnerable public-key algorithms altogether during the 2030s. The United States National Security Agency's suites for national security systems show a different attitude to margin.

- **CNSA 1.0** (announced in 2015) used a single level for all classifications: AES-256, SHA-384, elliptic-curve Diffie–Hellman and ECDSA on the curve P-384, and RSA or finite-field Diffie–Hellman with moduli of at least $3072$ bits. P-256 and AES-128, though rated at $128$ bits, were not included.
- **CNSA 2.0** (announced in 2022) keeps AES-256 and SHA-384 or SHA-512, and replaces the public-key algorithms by post-quantum ones at their largest parameter sets, ML-KEM-1024 and ML-DSA-87, with the hash-based signatures LMS and XMSS for firmware; the transition is scheduled in stages into the early 2030s.

In terms of this chapter, the 1.0 suite sits at about $192$ bits against known classical attacks, and by [[#ex-scalings]] it would keep $128$ bits even against a cube-root attack on curves. The published documents state requirements, not reasons, so that reading is our arithmetic and not their rationale. The 2.0 suite answers a change of shape in the only way possible.

## Many targets and precomputation

The single-target level is the one usually quoted, but attackers of deployed systems face millions of keys at once.

::: example Multi-target effects {#ex-multi}
Compare the effect of $T = 2^{40}$ simultaneous targets on (a) exhaustive search for AES-128 keys, (b) Pollard's rho on a $256$-bit curve, (c) finite-field Diffie–Hellman with one shared $2048$-bit prime.
::: solution
(a) By [[#prop-guess]], each guess can be tested against all targets, so the first key falls after about $2^{128}/2^{40} = 2^{88}$ work. The level against "break some key" is $88$ bits, uncomfortably close to the feasible region of [[#ex-energy]]. With AES-256 it is $216$ bits.

(b) Discrete logarithms behave differently. Finding all $T$ logarithms in a group of order $q$ costs about $\sqrt{Tq}$ operations in total instead of $T\sqrt q$, so the cost per key falls to $\sqrt{q/T} = 2^{108}$; but the *first* key still costs about $\sqrt q = 2^{128}$, because a single instance can be re-randomised into many, so having many gives no shortcut to one. A $256$-bit curve does not drop below its level through multiple targets alone.

(c) As with Logjam, the dominant cost depends only on the prime: one precomputation of roughly the full number-field-sieve cost (rated $2^{112}$ for $2048$ bits), then a much cheaper computation per target. Sharing the prime does not lower the cost of the first break, but every later one is nearly free, which changes the economics for the attacker. Larger primes, or elliptic-curve groups, where no comparable precomputation is known at feasible cost, remove the concern.
:::
:::

The defences are to choose the level with the number of targets in mind (one reason for the preference for $256$-bit symmetric keys), and to separate targets with salts and per-session randomness so that one unit of attacker work cannot be tested against all of them.

::: warning "Broken" is not "keys are being recovered", and "no practical attack" is not "fit for new designs"
When an algorithm is reported broken, ask four questions before reacting. Which property is affected (collisions or preimages, confidentiality or authenticity)? What does the attack cost, in which model, and has it been run? Which parameter sets are affected, and does a larger one restore the level? Who could carry it out today, and how fast have similar attacks improved? Equally, the absence of a practical attack does not justify keeping a primitive whose margin has gone: MD5 and SHA-1 show that the interval between the first crack and real forgeries is a few years, and migrations take longer.
:::

::: history
Key-size comparisons became systematic with Arjen Lenstra and Eric Verheul's paper "Selecting cryptographic key sizes" (2001), which extrapolated attack costs and hardware progress to recommend parameters by year. NIST first published its equivalence table in SP 800-57 in 2005. The practical benchmarks came from computations: the Electronic Frontier Foundation's DES search machine (1998), the factorisations of RSA-155 (1999) and RSA-768 (2009), the MD5 collisions of Xiaoyun Wang and colleagues (2004), the SHA-1 collision of Marc Stevens and colleagues (2017) and the Logjam study (2015). Victor Shoup's lower bound for generic algorithms dates from 1997.
:::

## Where this leads

[[applied-cryptography/p256-2026]], the case study near the end of the course, applies this chapter's questions to the curve P-256. [[applied-cryptography/cryptographic-agility]] is about the engineering needed to act on a change of security level: knowing where each algorithm is used, and being able to replace it. [[applied-cryptography/post-quantum-migration]] covers the transition that Shor's algorithm makes necessary, and [[applied-cryptography/symmetric-cryptanalysis]] the attacks behind the symmetric rows of the tables above.

::: summary
- **$\lambda$-bit security** means that every known attack has time over success probability at least $2^\lambda$ ([[#def-bits]]). It is a statement about known attacks, in coarse units, in a stated model.
- Cost can be counted in operations, memory, wall-clock time, area times time, or money and energy. With explicit assumptions, **$2^{80}$ is hours of work for a large organisation and $2^{128}$ exceeds the world's energy supply by many orders of magnitude** ([[#ex-energy]]).
- Curves cost $\sqrt q$ to attack and RSA and finite-field Diffie–Hellman cost $L[1/3, 1.923]$, which gives the equivalences $112/2048/224$, $128/3072/256$, $192/7680/384$ and $256/15360/521$.
- **Broken** means, to a cryptanalyst, any attack faster than the design claim ([[#def-broken]]); practical breaks follow years later, and that interval is the time to migrate.
- **Security margin** is the distance between what is attacked and what is deployed: rounds, key size, and time.
- A constant-factor improvement costs a few bits; a **change of exponent** is answered by a larger parameter; a **change to subexponential or polynomial cost** is answered only by replacing the algorithm ([[#ex-scalings]], hypothetical for prime-field curves).
- With many targets, key search gets easier in proportion ([[#prop-guess]]); discrete logarithms mainly get cheaper per key, and shared finite-field primes invite precomputation.
:::

## Exercises

::: exercise Seconds for 80 bits {level=1 check="1024"}
A computation performs $2^{70}$ operations per second. How many seconds do $2^{80}$ operations take? (Enter the number.)
::: solution
$2^{80}/2^{70} = 2^{10} = 1024$ seconds, about $17$ minutes. Each further bit doubles this: $2^{96}$ takes $2^{26}$ seconds, a little over two years.
:::
:::

::: exercise A hypothetical cube-root attack {level=1 check="384"}
If an attack on elliptic curves costing the cube root of the group order existed (none is known), how many bits would the group order need for $128$-bit security? (Enter the number.)
::: solution
The level would be $b/3$, so $b = 3 \cdot 128 = 384$ bits, the size of the curve P-384. Under the known square-root attack the same curve gives $192$ bits.
:::
:::

::: exercise Hash output and collisions {level=1 check="192"}
What collision-security level does an ideal hash function with $384$-bit output give? (Enter the number of bits.)
::: solution
By the birthday bound, collisions cost about $2^{384/2} = 2^{192}$ evaluations: $192$ bits, matching a $384$-bit curve and AES-192. This is why suites at the $192$-bit level pair SHA-384 with P-384. Against preimages the level is $384$ bits.
:::
:::

::: exercise Sensitivity to the assumptions {level=2}
Redo the $2^{96}$ row of [[#ex-energy]] assuming hardware ten times more efficient ($2 \times 10^{-12}$ J per operation) and electricity at $0.03$ USD per kilowatt-hour. By how many bits does this move the boundary of what a given budget buys?
::: solution
Energy: $7.9 \times 10^{28} \times 2 \times 10^{-12} = 1.6 \times 10^{17}$ J $= 4.4 \times 10^{10}$ kWh, costing about $1.3$ billion USD instead of $22$ billion. The cost fell by a factor of $17 \approx 2^{4.1}$, so a fixed budget reaches about four bits further. Even a thousandfold improvement moves the boundary by only ten bits, which is why the gap between $2^{96}$ and $2^{128}$ is robust.
:::
:::

::: exercise From 768 to 1024 bits {level=2}
Using $\ell(768) = 76.5$ and $\ell(1024) = 86.8$ from [[#ex-calibrate]], estimate the cost of factoring a $1024$-bit modulus in core-years, given $2000$ core-years for RSA-768. How long would a million cores need? State one reason the estimate is rough.
::: solution
The ratio is $2^{86.8 - 76.5} = 2^{10.3} \approx 1260$, so about $2.5$ million core-years, or two and a half years on a million cores, ignoring everything but processor time. It is rough because the $o(1)$ term changes with size, because the matrix step needs far more memory at $1024$ bits and does not distribute like sieving, and because hardware and implementations have improved since 2009. The order of magnitude, large but within the means of a well-funded organisation, is the basis for having retired $1024$-bit RSA.
:::
:::

::: exercise Which sense of "broken"? {level=2}
Classify each as a cryptanalytic break, a practical break, or neither: (a) key recovery on full AES-128 in $2^{126.1}$ encryptions; (b) a SHA-1 collision computed with about $2^{63}$ operations; (c) exhaustive search of a $128$-bit key in $2^{128}$ operations; (d) factoring $512$-bit RSA moduli in hours on rented machines.
::: solution
(a) Cryptanalytic only: below the claim of $2^{128}$, but far beyond any computation. (b) Practical: it was carried out, and chosen-prefix collisions followed; uses that need collision resistance, such as certificates, are forgeable. (c) Neither: it meets the design claim exactly. (d) Practical; note that the algorithm, the number field sieve, never changed. The parameter was too small, which is a failure of margin, not a new attack.
:::
:::

::: exercise The general exponent {level=3}
Suppose the best attack on a group of order $q$ costs $q^{1/c}$ for a constant $c \ge 2$. (a) Show that $\lambda$-bit security needs a group order of $c\lambda$ bits. (b) Taking the cost of a scalar multiplication as proportional to the cube of the bit length, find the slowdown relative to $c = 2$ at a fixed security level, for $c = 3$ and $c = 4$. (c) For which $c$ would a $521$-bit curve fall below $128$ bits?
::: solution
(a) A $b$-bit order has $q \approx 2^b$ and attack cost $2^{b/c}$; setting $b/c = \lambda$ gives $b = c\lambda$. (b) The bit length grows by the factor $c/2$, so the slowdown is $(c/2)^3$: $3.4$ for $c = 3$ and $8$ for $c = 4$. (c) $521/c < 128$ when $c > 4.07$. So any improvement to a fixed root of $q$ leaves elliptic curves usable with larger parameters at a polynomial cost in speed; only a subexponential attack, for which $b$ must grow faster than linearly in $\lambda$, removes their advantage over RSA. All of this is hypothetical: the known exponent is $c = 2$.
:::
:::

::: exercise Tabulating the scalings {level=3}
Write a program that prints, for group orders or moduli of $256$, $384$, $521$, $1024$, $2048$, $3072$, $7680$ and $15360$ bits, the security level under square-root, cube-root, $L[1/2, 1]$ and $L[1/3, 1.923]$ scaling (with $o(1) = 0$). Which columns apply to which real systems?
::: solution
```python
from math import log

def L_bits(bits, alpha, c):                  # log2 of L_N[alpha, c] with o(1) = 0
    ln_n = bits * log(2)
    return c * ln_n ** alpha * log(ln_n) ** (1 - alpha) / log(2)

C = (64 / 9) ** (1 / 3)                      # number field sieve constant
print("bits   sqrt   cbrt  L[1/2,1]  L[1/3,1.923]")
for bits in (256, 384, 521, 1024, 2048, 3072, 7680, 15360):
    print(f"{bits:5d} {bits/2:6.1f} {bits/3:6.1f} {L_bits(bits, 1/2, 1):8.1f} "
          f"{L_bits(bits, 1/3, C):10.1f}")
```

```console
$ python3 levels.py
bits   sqrt   cbrt  L[1/2,1]  L[1/3,1.923]
  256  128.0   85.3     43.7       46.7
  384  192.0  128.0     55.6       56.2
  521  260.5  173.7     66.5       64.4
 1024  512.0  341.3     98.5       86.8
 2048 1024.0  682.7    146.4      116.9
 3072 1536.0 1024.0    184.3      138.7
 7680 3840.0 2560.0    308.3      203.0
15360 7680.0 5120.0    453.3      269.4
```

The square-root column applies to elliptic curves (the first three rows) and the last column to RSA and finite-field Diffie–Hellman (the last five rows, before the calibration of [[#ex-calibrate]]). The $L[1/2, 1]$ column is the quadratic sieve, superseded for large moduli. The cube-root column corresponds to no known attack on either family.
:::
:::

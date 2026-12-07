The standards exist: since August 2024 there have been approved post-quantum algorithms for key establishment and for signatures ([[cryptography/post-quantum]]). What remains is the larger job of replacing the public-key cryptography in every protocol, certificate, device and archive that uses it, while those systems keep running and while the old and new algorithms have to coexist. This chapter is about that job: which parts are urgent and why, what changes when a key-encapsulation mechanism takes the place of Diffie–Hellman, what a hybrid key exchange guarantees and what it does not, why signatures are the hard part, and how the arithmetic of bytes and round trips decides what is deployed.

We assume the algorithms themselves, learning with errors and hash-based signatures, from [[cryptography/post-quantum]], and the handshake, certificates and byte counts of [[applied-cryptography/tls-and-pki-in-practice]]. Statements about deployment are dated; they describe the position in 2026 and will change.

## Why migrate before the attack exists

Shor's algorithm solves factoring and discrete logarithms, in finite fields and on elliptic curves, in polynomial time on a quantum computer ([[cryptography/post-quantum]]). No machine able to run it against real key sizes is publicly known to exist in 2026. Two facts make that less reassuring than it sounds.

The first is **harvest now, decrypt later**. An adversary can record encrypted traffic today and keep it. The recording contains the public values of the key exchange, so when a quantum computer becomes available the adversary computes the session keys and reads everything. Confidentiality is attacked retroactively: what matters is how long the data must stay secret, measured from the day it was sent.

The second is that migrations are slow. Replacing an algorithm across an organisation, let alone the Internet, has historically taken a decade or more ([[applied-cryptography/cryptographic-agility]]).

::: definition Mosca's inequality {#def-mosca}
Let $x$ be the number of years for which data must remain confidential (its **shelf life**), $y$ the number of years needed to migrate the systems that protect it, and $z$ the number of years until an adversary has a quantum computer able to break the current algorithms. If
$$x + y > z,$$
then some data will be exposed while it still needs protection.
:::

The reasoning is a timeline. Data encrypted with the old algorithm at time $t \le y$ must stay secret until $t + x$ and becomes readable at time $z$. The last such data is sent at $t = y$, so there is exposure exactly when $y + x > z$, and a datum sent at time $t$ is exposed for $\max(0,\ t + x - z)$ years.

::: example Mosca's inequality with numbers {#ex-mosca}
A hospital must keep records confidential for $x = 25$ years and estimates $y = 5$ years to migrate. A payments processor has $x = 1$ (card numbers are reissued) and $y = 5$. Evaluate both for $z = 15$ and for $z = 30$, and find for the hospital how long a record sent today, and one sent on the last day of the migration, would be exposed if $z = 15$.
::: solution
| | $x + y$ | $z = 15$ | $z = 30$ |
|---|---|---|---|
| hospital | $30$ | $30 > 15$: exposed | $30 > 30$ fails: just safe |
| processor | $6$ | $6 > 15$ fails: safe | safe |

For the hospital with $z = 15$: a record sent today ($t = 0$) is readable from year $15$ and needed secrecy until year $25$, so it is exposed for $10$ years. A record sent at $t = 5$ is exposed from year $15$ to year $30$, for $15$ years. Every record sent under the old algorithm is exposed, including those already sent, and nothing done later can protect a recording that an adversary already holds.

Nobody knows $z$. The inequality is useful because of what it does not depend on: the hospital is exposed for any $z < 30$, a claim few would bet against, while the processor's confidentiality is safe unless $z < 6$. The processor's signatures and certificates are another matter, treated below.
:::
:::

::: widget plot
f: max(0, x + m - z)
x: 0, 40
y: 0, 40
sliders: m=5:0:15; z=15:5:40
labels: \text{exposure of the last record} = \max(0,\ x + y - z)
caption: Years of exposure of the last record sent under the old algorithm, as a function of its shelf life $x$, for migration time $y$ (slider $m$) and arrival time $z$. The line leaves zero at $x = z - y$. Move $m$: every year of migration delay shifts the whole line one year to the left, exposing data with a shorter shelf life. Move $z$: optimism about the arrival date helps only data whose shelf life is short.
:::

For signatures the reasoning is different. A signature forged in the future does not change the past: a handshake that was authenticated in 2026 stays authenticated. What matters is whether a forged signature would be *accepted* after time $z$. The quantity playing the role of $x$ is the time for which verifiers go on trusting the key: $90$ days for a leaf certificate, but twenty years for a root of trust burned into a device.

## The standards and their sizes

NIST published three standards in August 2024: FIPS 203 (**ML-KEM**, a lattice-based key-encapsulation mechanism), FIPS 204 (**ML-DSA**, lattice-based signatures) and FIPS 205 (**SLH-DSA**, stateless hash-based signatures). Their mathematics is in [[cryptography/post-quantum]]; for deployment the first thing to know is their size in bytes.

| scheme | public key | ciphertext or signature | role |
|---|---|---|---|
| X25519 | $32$ | $32$ | key exchange |
| ML-KEM-512 | $800$ | $768$ | KEM |
| ML-KEM-768 | $1184$ | $1088$ | KEM |
| ML-KEM-1024 | $1568$ | $1568$ | KEM |
| ECDSA P-256 | $65$ | $64$ | signature |
| RSA-2048 | $256$ | $256$ | signature |
| ML-DSA-44 | $1312$ | $2420$ | signature |
| ML-DSA-65 | $1952$ | $3309$ | signature |
| ML-DSA-87 | $2592$ | $4627$ | signature |
| SLH-DSA-SHA2-128s | $32$ | $7856$ | signature |
| SLH-DSA-SHA2-128f | $32$ | $17\,088$ | signature |

Every ML-KEM shared secret is $32$ bytes. The three ML-KEM and three ML-DSA parameter sets target increasing security levels ([[applied-cryptography/security-levels]]); ML-KEM-768 and ML-DSA-65 are the middle ones. The lattice schemes are fast, with key generation, encapsulation and decapsulation each costing about as much as an elliptic-curve operation or less, so the cost of the migration is almost entirely in the sizes: a public key or ciphertext about $35$ times larger than X25519, and signatures $40$ to $250$ times larger than ECDSA.

## KEMs in place of Diffie–Hellman

Diffie–Hellman and a KEM both end with two parties sharing a secret, but they have different shapes, and protocols designed around the first do not always accept the second without change.

A **KEM** has three algorithms: $\mathsf{KeyGen}$ outputs $(ek, dk)$; $\mathsf{Encaps}(ek)$ outputs a ciphertext $c$ and a shared secret $k$; $\mathsf{Decaps}(dk, c)$ outputs $k$. In a handshake the client runs $\mathsf{KeyGen}$ and sends $ek$; the server runs $\mathsf{Encaps}$ and returns $c$; the client runs $\mathsf{Decaps}$. Compare Diffie–Hellman, where each side sends $g^x$ or $g^y$ and both compute $g^{xy}$.

- **The roles are asymmetric.** In Diffie–Hellman the two messages are of the same kind and can be sent in either order or simultaneously. With a KEM the second message depends on the first, so there is an initiator and a responder. TLS 1.3 already has this shape, which is why ML-KEM fits into `key_share` with no change to the message flow.
- **There is no non-interactive key exchange.** Two parties who each know the other's long-term Diffie–Hellman public key share a secret without exchanging any message. Protocols that use this, such as the static-key handshake patterns of the Noise framework used by WireGuard, or the initial key agreement of messaging protocols with prekeys, have to be redesigned around encapsulation to a long-term key, which costs an extra ciphertext.
- **Key reuse needs chosen-ciphertext security.** ML-KEM is designed to be IND-CCA secure, so that a decapsulation key can be reused. In TLS the key pair is ephemeral anyway, which keeps forward secrecy: once $dk$ is deleted, a recorded $c$ cannot be decapsulated by anyone.
- **The responder contributes through encapsulation randomness only.** The server does not have a key pair in the exchange at all.

::: example The same handshake with a KEM {#ex-kem-flow}
Rewrite the key-exchange part of a TLS 1.3 handshake with ML-KEM-768 alone in place of X25519. State who computes what, the bytes each side sends, and what must be deleted for forward secrecy.
::: solution
1. Client: $(ek, dk) \gets \mathsf{KeyGen}()$. Sends `ClientHello` with `key_share` $= ek$, $1184$ bytes (X25519: $32$).
2. Server: $(c, k) \gets \mathsf{Encaps}(ek)$. Sends `ServerHello` with `key_share` $= c$, $1088$ bytes (X25519: $32$). It now holds $k$ and derives the handshake keys.
3. Client: $k \gets \mathsf{Decaps}(dk, c)$, and derives the same keys. The rest of the handshake, with certificate, `CertificateVerify` and `Finished`, is unchanged, and the transcript hash covers $ek$ and $c$.

For forward secrecy the client deletes $dk$ and both sides delete $k$ after the key schedule has run. The server has no long-term or ephemeral decapsulation key to protect. Note the dependency: the server cannot prepare its share before it has seen $ek$, whereas with Diffie–Hellman it could have generated $g^y$ in advance.
:::
:::

## Hybrid key exchange

ML-KEM is new. Its underlying problem has been studied for some two decades, far less than factoring, and the summer of 2022 saw two candidates from the same standardisation process (Rainbow and SIKE) broken outright by classical attacks. Its implementations are newer still. On the other side, elliptic-curve Diffie–Hellman is mature but falls to Shor's algorithm, and it would be unwise to assume that classical cryptanalysis stands still either ([[applied-cryptography/p256-2026]] discusses the advisories of December 2026). A **hybrid** key exchange runs one of each and derives the session key from both secrets, so that an attacker must break both.

::: definition Combiner {#def-combiner}
Let two key-establishment schemes produce shared secrets $k_1$ and $k_2$ and public transcripts $\tau_1$, $\tau_2$ (the shares or ciphertexts exchanged). A **combiner** derives the session key as
$$K = \mathsf{KDF}(k_1 \,\|\, k_2,\ \tau)$$
where $\tau$ contains $\tau_1$ and $\tau_2$ and $\mathsf{KDF}$ is a key-derivation function. The combiner is **robust** if $K$ is indistinguishable from random to any efficient attacker who sees $\tau$, whenever at least one of the two component schemes is secure, even if the other is completely broken.
:::

In TLS 1.3 the group **X25519MLKEM768** is exactly this. The client's share is an ML-KEM-768 encapsulation key followed by an X25519 public key, $1184 + 32 = 1216$ bytes; the server's is an ML-KEM-768 ciphertext followed by an X25519 public key, $1088 + 32 = 1120$ bytes. The two $32$-byte secrets are concatenated and fed into the TLS key schedule at the point where the Diffie–Hellman value normally enters ([[cryptography/protocols#def-hkdf]]), and every key derived afterwards also depends on the transcript hash, which covers both shares.

::: theorem A hash combiner is robust in the random-oracle model {#thm-combiner}
Let $K = H(k_1 \,\|\, k_2 \,\|\, \tau)$ with $H$ a random oracle and $k_1$, $k_2$ of fixed length. Suppose that no efficient algorithm, given $\tau$ *and* $k_1$, outputs $k_2$ with probability more than $\varepsilon$. Then an attacker who makes at most $q$ queries to $H$ distinguishes $K$ from a uniformly random string with advantage at most $q\,\varepsilon$, even if it knows $k_1$. The same holds with the roles of $k_1$ and $k_2$ exchanged.
:::

::: proof
Because $H$ is a random oracle, $K$ is uniformly random and independent of everything the attacker sees unless the attacker queries $H$ at the exact point $k_1 \,\|\, k_2 \,\|\, \tau$. So its advantage is at most the probability $\delta$ that it makes that query. Build an algorithm $B$ that is given $\tau$ and $k_1$: it runs the attacker, answering oracle queries with random values, picks one of the at most $q$ queries at random, and outputs the part of it in the position of $k_2$. With probability at least $\delta / q$ it picks the critical query and outputs $k_2$. By hypothesis $\delta / q \le \varepsilon$, so $\delta \le q\,\varepsilon$. $\blacksquare$
:::

The proof never used any property of the first scheme: $k_1$ may be known to the attacker, chosen by the attacker, or the output of a broken algorithm.

::: example A toy hybrid, with one half broken {#ex-hybrid}
Combine a Diffie–Hellman exchange in a toy group of $2039$ elements with a second $32$-byte secret standing in for an ML-KEM shared secret. Break the toy group by exhaustive search and see what the attacker has gained.
::: solution
The group is small enough for the discrete logarithm to be found by trying every exponent, which stands in here for any break of the classical component. This is an illustration on toy parameters; real code must use a vetted library.

```python
import hashlib, hmac

p, g = 2039, 7                       # toy group: far too small to be secure
a, b = 1234, 777                     # client's and server's ephemeral exponents
A, B = pow(g, a, p), pow(g, b, p)    # public shares, seen by the attacker
k_ec = pow(B, a, p).to_bytes(2, "big")             # classical shared secret
k_pq = hashlib.sha256(b"stand-in for an ML-KEM shared secret").digest()

def combine(k_pq, k_ec, transcript):               # extract from the concatenation
    salt = hashlib.sha256(transcript).digest()
    return hmac.new(salt, k_pq + k_ec, hashlib.sha256).hexdigest()[:16]

transcript = b"ClientHello|ServerHello|%d|%d" % (A, B)
key = combine(k_pq, k_ec, transcript)

x = next(x for x in range(p) if pow(g, x, p) == A) # break the toy group by search
k_ec_found = pow(B, x, p).to_bytes(2, "big")
print("shares", A, B, " exponent found", x, " classical secret recovered:", k_ec_found == k_ec)
print("session key      ", key)
print("attacker's guess ", combine(bytes(32), k_ec_found, transcript))
```

```console
$ python3 hybrid.py
shares 24 2012  exponent found 1234  classical secret recovered: True
session key       df3b2a2ac77a89f9
attacker's guess  b871395b5e0669fd
```

The attacker recovers the classical secret completely and is no closer to the session key: it would still have to guess the other $32$ bytes, and by [[#thm-combiner]] each guess costs one evaluation of the hash. Exchanging the roles gives the other half of the guarantee: an attacker who could break the post-quantum component but has no quantum computer is stopped by the Diffie–Hellman half.
:::
:::

### What "secure if either holds" means, precisely

The slogan needs four qualifications.

1. **It is a statement about the confidentiality of the session key.** It says nothing about authentication. The server's certificate and its `CertificateVerify` signature are not hybrid in X25519MLKEM768, and an active attacker who can forge the signature can impersonate the server whatever the key exchange is. Hybrid key exchange defends against recording and later decryption, which is the urgent threat.
2. **"Either" refers to the two components actually combined.** X25519MLKEM768 is secure if X25519 *or* ML-KEM-768 holds. A hybrid of P-256 with ML-KEM-768 is secure if P-256 or ML-KEM-768 holds, so if one came to doubt P-256 specifically, that hybrid would rest on ML-KEM alone. A hybrid buys insurance only against failures of the components in it.
3. **It assumes the combiner is sound.** The key derivation must mix both secrets and bind the transcript. Simply XORing two secrets is not robust against active attacks (see the exercises).
4. **It is about algorithms, not implementations.** A hybrid contains twice as much code. A memory-safety bug in the parser for either share, or a side channel in either implementation when keys are reused, is a break of the whole, so a hybrid is weaker than either component against implementation failure.

::: quiz
A server negotiates X25519MLKEM768 and authenticates with an ECDSA P-256 certificate. In 2040 an adversary with a large quantum computer wants to exploit (i) a recording of a 2026 session with this server, and (ii) a live session in 2040, the server's configuration being unchanged. Which is correct?

- [ ] Both are protected, because the key exchange is hybrid.
- [ ] Neither is protected, because the certificate is classical.
- [x] The 2026 recording stays confidential, but in 2040 the adversary can forge the server's signature and impersonate it in a live session.
- [ ] The recording can be decrypted, but live sessions are safe.
::: solution
The recorded session's keys depend on the ML-KEM secret, which Shor's algorithm does not recover, and a signature forged in 2040 cannot alter a handshake completed in 2026. In 2040, however, the adversary can compute the P-256 private key from the certificate, sign its own transcript and sit in the middle of new connections; the hybrid key exchange then runs with the adversary. This is the reason for the order of migration: key exchange first, authentication before a quantum computer exists.
:::
:::

## Authentication and the size of signatures

A TLS handshake with one intermediate certificate and two certificate-transparency receipts carries five signatures and two public keys ([[applied-cryptography/tls-and-pki-in-practice#ex-bytes]]): $450$ bytes with ECDSA P-256. Replace every one with ML-DSA-44 and the total is
$$5 \times 2420 + 2 \times 1312 = 14\,724 \text{ bytes},$$
and with ML-DSA-65 it is $5 \times 3309 + 2 \times 1952 = 20\,449$. A TCP server may send only its initial congestion window, commonly about $14\,600$ bytes, before it must wait for an acknowledgement, so either total costs an extra round trip on every new connection, and experiments with larger handshake messages have exposed network equipment that mishandles them. SLH-DSA, at $7856$ bytes or more per signature, is out of the question for this use.

::: widget plot
f: 2420*x + 2624; 3309*x + 3904; 64*x + 130
x: 0, 8
y: 0, 32000
hlines: 14600
vlines: 5
labels: \text{ML-DSA-44}; \text{ML-DSA-65}; \text{ECDSA P-256}
caption: Bytes of signatures and public keys in a server's flight as a function of the number $x$ of signatures it carries, with two public keys. The horizontal line is an initial congestion window of $14\,600$ bytes and the vertical line marks today's five signatures. ECDSA is barely visible at the bottom. With ML-DSA the only way to stay below the line is to send fewer signatures: at most four with ML-DSA-44 and three with ML-DSA-65, before counting anything else in the certificates.
:::

Simply substituting algorithms does not work, then, and the responses change the structure of the PKI: omitting intermediates that the client already knows, compressing certificates, schemes with shorter signatures (a standard based on Falcon, with signatures of several hundred bytes, is in preparation), and a redesign of the certificate itself.

### Merkle tree certificates

Three of the five signatures exist to convince the client that a CA issued the certificate and that it was publicly logged. **Merkle tree certificates**, under development at the IETF as of 2026, deliver both facts with hashes. The idea in outline:

1. A CA collects the certificates it issues during a period into a Merkle tree and signs the tree head, so one signature covers the whole batch. The tree is itself the public log.
2. Clients obtain current tree heads *in advance*, through their software-update channel, after the heads have been checked by transparency services. The expensive signatures are verified once, outside any handshake.
3. In a handshake, the server sends its public key, the certificate contents and an **inclusion proof** to a tree head the client already holds ([[applied-cryptography/tls-and-pki-in-practice#thm-inclusion]]). No CA signature and no separate receipts are sent.

For a batch of about a million certificates the proof is $20$ hashes, $640$ bytes. The handshake then carries one public key, one `CertificateVerify` signature and the proof: with ML-DSA-44, $1312 + 2420 + 640 = 4372$ bytes in place of $14\,724$. The costs are a delay between requesting a certificate and being able to use it in this form, a dependence on clients having fresh tree heads (those that do not need a conventional, larger certificate as a fallback), and a more complicated system. The security argument changes little: an inclusion proof is as hard to forge as a collision in the hash function, and hash functions are not threatened by Shor's algorithm. Chrome's announcement of 3 December 2026 points to Merkle tree certificates as its route to post-quantum authentication ([[applied-cryptography/p256-2026]]).

::: example Round trips for a server's flight {#ex-flights}
Assume $1500$ bytes of non-cryptographic content in the server's flight and a window of $10 \times 1460$ bytes. Compute the size of the flight and the number of windows needed for conventional chains with ECDSA P-256, ML-DSA-44 and ML-DSA-65, and for Merkle tree certificates with a $20$-hash proof.
::: solution
```python
SIZES = {"ECDSA P-256": (65, 64), "ML-DSA-44": (1312, 2420), "ML-DSA-65": (1952, 3309)}
WINDOW = 10 * 1460                   # initial congestion window in bytes

def flight(scheme, mtc_hashes=None, other=1500):
    pk, sig = SIZES[scheme]
    if mtc_hashes is None:           # leaf + intermediate, 2 SCTs, CertificateVerify
        crypto = 2 * pk + 5 * sig
    else:                            # leaf key, CertificateVerify, inclusion proof
        crypto = pk + sig + 32 * mtc_hashes
    total = crypto + other
    return crypto, total, -(-total // WINDOW)      # ceiling division

for name, h in [("ECDSA P-256", None), ("ML-DSA-44", None), ("ML-DSA-65", None),
                ("ML-DSA-44", 20), ("ML-DSA-65", 20)]:
    c, t, w = flight(name, h)
    print(f"{name:12} {'MTC ' if h else 'X.509'} crypto {c:6} total {t:6} windows {w}")
```

```console
$ python3 flights.py
ECDSA P-256  X.509 crypto    450 total   1950 windows 1
ML-DSA-44    X.509 crypto  14724 total  16224 windows 2
ML-DSA-65    X.509 crypto  20449 total  21949 windows 2
ML-DSA-44    MTC  crypto   4372 total   5872 windows 1
ML-DSA-65    MTC  crypto   5901 total   7401 windows 1
```

A second window means that the server waits one round-trip time, perhaps $50$ ms on a long path, before it can finish sending, on every full handshake. The Merkle-tree form brings the flight back to roughly three times its present size and within one window. The $1500$ bytes of other content is a round figure; the conclusion does not depend on it.
:::
:::

## Beyond the web

**SSH.** OpenSSH has used a hybrid key exchange by default since 2022 and made a hybrid of X25519 with ML-KEM-768 its default in 2025. As on the web, key exchange has moved and authentication has not: host keys and user keys are still mostly classical signature keys. SSH's habit of trusting a host key on first use and keeping it for years makes those keys long-lived, and their replacement will be slow.

**IPsec.** The first message of an IKEv2 exchange should fit in one UDP datagram, which a large encapsulation key may not. The standardised approach (RFC 9370, 2023) keeps the classical exchange in the first message and adds further key exchanges afterwards, inside the already encrypted channel, mixing every secret into the keys: a hybrid by construction. An older stopgap (RFC 8784, 2020) mixes a pre-shared symmetric key into the derivation.

**WireGuard** fixes one set of algorithms with no negotiation, and its handshake uses static Diffie–Hellman keys in the non-interactive way described above, so a KEM cannot simply be dropped in. Its design provides for an optional $32$-byte pre-shared key mixed into every handshake; if that key is distributed securely, recorded traffic stays confidential against a quantum adversary.

**Code and firmware signing** is the place where authentication is urgent. A device shipped in 2026 with a verification key in read-only memory may still be checking updates in 2046, and the key cannot be replaced. That is a long $x$ in the sense of [[#def-mosca]], applied to signatures. For this use, hash-based signatures are attractive because their security rests only on the hash function, verification is fast, and large signatures hardly matter on a firmware image of megabytes.

- **Stateful** schemes, LMS (RFC 8554) and XMSS (RFC 8391), approved by NIST in SP 800-208 (2020), are Merkle trees of one-time signature keys ([[cryptography/post-quantum#def-lamport]]). Signatures are roughly $1.5$ to $3$ KB. A tree of height $h$ can sign exactly $2^h$ messages, and the signer must keep a counter of which one-time keys have been used.
- **Stateless** SLH-DSA needs no counter, at the price of signatures of $7856$ bytes or more and slow signing.

::: warning A stateful key must never go back in time
With LMS or XMSS, signing two different messages with the same one-time key gives a forger enough to sign other messages; this is the failure of one-time signatures from [[cryptography/post-quantum]], not a theoretical nicety. The counter is therefore part of the private key and must advance, durably, *before* each signature is released. Restoring a signing machine from a backup, cloning a virtual machine, or running two replicas of a signing service from the same key all rewind or fork the counter. This is why the standards expect such keys to live in hardware that cannot be cloned, and why stateful schemes suit a few carefully controlled signers (firmware, root CAs) and not general-purpose use. If you cannot guarantee the state, use a stateless scheme.
:::

::: example Sizing a firmware-signing key {#ex-lms}
A manufacturer signs firmware for a product line that will be supported for $20$ years, with at most two releases a week, and wants a single LMS tree. What height is needed, and what happens if the build system is restored from last week's backup?
::: solution
Two releases a week for $20$ years is $2 \times 52 \times 20 = 2080$ signatures. A tree of height $10$ offers $2^{10} = 1024$, which is too few; height $15$ offers $32\,768$, enough with a factor of $15$ in reserve for re-signing and mistakes. A taller tree makes the inclusion path in each signature longer by $32$ bytes per level and key generation slower, since all $2^h$ leaves must be computed once.

If the system is restored from a backup taken two signatures ago, its counter points at one-time keys that have already signed released firmware. The next release would reuse one, and anyone holding both signed images could forge a signature on a malicious image that every device would accept, with no way to revoke the key in the field. The defence is procedural: the counter lives in a hardware module that only moves forward, or the signer reserves a block of indices and durably records the reservation before using any of them, so that a restored system skips ahead and never repeats.
:::
:::

## The order of migration

The United States National Security Agency's **CNSA 2.0** suite (announced in 2022) gives one government's answer to "what should replace what" for National Security Systems: ML-KEM-1024 for key establishment, ML-DSA-87 for signatures, the stateful hash-based LMS and XMSS for software and firmware signing, with AES-256 and SHA-384 or SHA-512. It sets target dates by class of product, with firmware and software signing first, and completion by 2035, and it does not require hybrids. Its predecessor, CNSA 1.0, is the set of classical algorithms at the higher strength: ECDH and ECDSA on P-384, RSA of at least $3072$ bits, AES-256, SHA-384. On 2 December 2026 the NSA published an advisory urging the owners of National Security Systems to accelerate that transition immediately; the advisory describes no attack ([[applied-cryptography/p256-2026]] discusses it, as of 7 December 2026).

Outside that setting, the order followed by the Internet as a whole is the one this chapter has argued for.

1. **Key exchange first.** The threat is retroactive ([[#def-mosca]]). The change involves only the two endpoints, is negotiated per connection, costs about $2.3$ KB, and is reversible if something breaks. Protection is immediate: every connection that negotiates the hybrid is protected from that moment. Mozilla reported on 3 December 2026 that X25519MLKEM768, offered by Firefox since October 2024, was used in $52\%$ of Firefox's TLS handshakes.
2. **Long-lived signatures next**: firmware roots, code-signing roots, and documents that must be verifiable for decades. The keys cannot be rotated later, so the choice made at manufacture is final.
3. **Certificates and online authentication last**, but before a quantum computer exists. A forged signature is useful only in real time. This step involves CAs, logs, root programmes, hardware modules and every client, and it needs new structures to carry the signatures.

There is a further asymmetry in step 3. Adding a post-quantum key exchange helps as soon as two parties use it. Adding a post-quantum signature helps nobody until verifiers *stop accepting* the classical ones: as long as a client accepts an ECDSA chain for a site, an attacker who can forge ECDSA presents one, and the site's new ML-DSA certificate is beside the point ([[applied-cryptography/tls-and-pki-in-practice#prop-downgrade]] assumed every accepted signature algorithm unforgeable). Authentication is secured by a removal, and removals are what take a decade ([[applied-cryptography/cryptographic-agility]]).

::: quiz
A company deploys ML-DSA certificates on all its servers in 2027 but, for compatibility, its clients continue to accept RSA and ECDSA certificates for those servers. What has it gained against a future quantum adversary?

- [ ] Full protection, since the servers now have post-quantum certificates.
- [x] Readiness but no security: an adversary able to forge RSA or ECDSA can still present a classical chain that the clients accept.
- [ ] Protection of recorded sessions against later decryption.
- [ ] Nothing at all, not even operational experience.
::: solution
Authentication is as strong as the weakest algorithm the verifier accepts for that identity. The deployment is valuable preparation, since it exercises the tooling and reveals what breaks, but the security benefit arrives when clients refuse classical chains. Recorded sessions are protected by the key exchange, not by the certificate.
:::
:::

::: history
Peter Shor published his algorithms in 1994. Michele Mosca's inequality dates from the mid-2010s, when the NSA also first announced (2015) that it would move to quantum-resistant algorithms. NIST opened its post-quantum competition in 2016; Google began experiments with hybrid key exchange in TLS in 2016, at first with other lattice schemes. Stateful hash-based signatures were standardised as XMSS (RFC 8391, 2018) and LMS (RFC 8554, 2019). CNSA 2.0 was announced in 2022, the year NIST made its selections and in which Rainbow and SIKE were broken. FIPS 203, 204 and 205 were published in August 2024, by which time browsers had begun to enable hybrid key exchange by default.
:::

## Where this leads

[[applied-cryptography/p256-2026]] examines an episode in which the advice of this chapter was suddenly given with urgency and without a published reason. [[applied-cryptography/cryptographic-agility]] generalises from this one migration to the design of systems in which algorithms can be replaced at all. The quantum algorithms themselves are in [[quantum-computing]].

::: summary
- **Harvest now, decrypt later** makes confidentiality a retroactive problem. By **Mosca's inequality**, data is exposed if shelf life plus migration time exceeds the time to a quantum computer ([[#def-mosca]], [[#ex-mosca]]).
- ML-KEM-768 has a $1184$-byte key and a $1088$-byte ciphertext; ML-DSA-44 has a $1312$-byte key and a $2420$-byte signature. The schemes are fast; the cost is size.
- A **KEM** has an initiator and a responder and offers no non-interactive key exchange, so it fits TLS 1.3 directly but not every protocol ([[#ex-kem-flow]]).
- A **hybrid** derives the key from both secrets and the transcript; a hash combiner is robust if either component is hard to break ([[#def-combiner]], [[#thm-combiner]]). The guarantee covers confidentiality, the components actually used, and algorithms, not authentication or implementations.
- Five ML-DSA signatures overflow the initial congestion window ([[#ex-flights]]); **Merkle tree certificates** replace CA signatures in the handshake by an inclusion proof.
- Firmware and code signing use hash-based signatures; **stateful** schemes must never reuse a one-time key ([[#ex-lms]]).
- Migrate key exchange first, long-lived signatures next, online authentication last; authentication is secured only when classical signatures are no longer accepted.
:::

## Exercises

::: exercise Mosca's inequality {level=1 check="2"}
An archive must keep documents confidential for $x = 10$ years and needs $y = 4$ years to migrate. If a quantum computer arrives in $z = 12$ years, for how many years is the last document sent under the old algorithm exposed? (Enter the number of years.)
::: solution
The last document is sent at $t = 4$ and must stay secret until year $14$; it becomes readable in year $12$, so it is exposed for $x + y - z = 2$ years. A document sent today needs secrecy only until year $10$ and is not exposed at all.
:::
:::

::: exercise Shares of a larger hybrid {level=1 check="3330"}
The group SecP384r1MLKEM1024 combines ECDH on P-384, whose public key is an uncompressed point of $97$ bytes, with ML-KEM-1024. How many bytes of key share does the client send, and how many the server? (Enter the sum.)
::: solution
The client sends a P-384 point and an ML-KEM-1024 encapsulation key, $97 + 1568 = 1665$ bytes. The server sends a P-384 point and a ciphertext, $97 + 1568 = 1665$ bytes. The sum is $3330$ bytes, against $1216 + 1120 = 2336$ for X25519MLKEM768.
:::
:::

::: exercise A chain at the middle level {level=1 check="6029"}
A server uses an ML-DSA-65 key and a Merkle tree certificate whose batch contains $2^{24}$ certificates. How many bytes of public key, signature and inclusion proof does its flight carry? (Enter the number of bytes.)
::: solution
One public key, $1952$; one `CertificateVerify` signature, $3309$; and $24$ hashes of $32$ bytes, $768$. Total $6029$ bytes, compared with $20\,449$ for a conventional chain with five ML-DSA-65 signatures and two keys.
:::
:::

::: exercise An uncertain arrival date {level=2 check="0.75"}
Suppose $z$ is uniformly distributed between $10$ and $30$ years, and a system has $x = 20$ and $y = 5$. What is the probability that Mosca's inequality $x + y > z$ holds? (Enter the probability.)
::: solution
The inequality holds when $z < 25$. For $z$ uniform on $[10, 30]$ this has probability $(25 - 10)/(30 - 10) = 0.75$. Halving the migration time to $y = 2.5$ lowers it only to $0.625$; halving the shelf life to $x = 10$ lowers it to $0.25$. When $x$ is large, deciding what really needs to stay secret for so long matters more than migrating faster.
:::
:::

::: exercise Which half is protecting you? {level=2}
For each scenario say whether the session key of a recorded X25519MLKEM768 handshake remains secret, and which assumption is doing the work. (a) A large quantum computer is built. (b) A classical algorithm is found that solves discrete logarithms on Curve25519. (c) A classical attack on the lattice problem behind ML-KEM-768 is found. (d) A bug in a server's ML-KEM implementation makes it use all-zero encapsulation randomness. (e) Both (b) and (c).
::: solution
(a) Secret: Shor's algorithm recovers the X25519 secret, and ML-KEM carries the security. (b) Secret, by ML-KEM. (c) Secret against attackers without a quantum computer, by X25519. (d) The ML-KEM secret is then a function of public values, so that half contributes nothing; the key is still secret against a classical attacker because of X25519, and exposed to a quantum one. The hybrid has turned an implementation failure from a total break into a loss of post-quantum protection. (e) Not secret: a hybrid is only as strong as its stronger component.
:::
:::

::: exercise The lifetime of a stateful key {level=2 check="1638"}
A signing service holds one LMS key with a tree of height $15$ and signs $20$ artefacts a day. After how many whole days is the key exhausted? (Enter the number of days.)
::: solution
The tree has $2^{15} = 32\,768$ one-time keys; $32\,768 / 20 = 1638.4$, so the key is exhausted during day $1639$, after $1638$ whole days, about four and a half years. A service signing thousands of artefacts a day would need a multi-level tree or a stateless scheme.
:::
:::

::: exercise Protection that arrives too late {level=2}
A vendor ships devices that verify firmware with an ECDSA key in read-only memory and plans to "add ML-DSA verification in a later firmware update". Explain why this plan fails against the adversary it is meant for, and what the vendor should ship instead.
::: solution
The update that adds ML-DSA verification is itself authenticated by the ECDSA key. An adversary able to forge ECDSA signatures can sign its own "update", and the device will install it; it can also simply continue to present ECDSA-signed images, since the device's immutable first stage accepts them for ever. The root of trust is the weakest algorithm that the immutable code accepts, and it cannot be strengthened from above.

The device must ship with a post-quantum verification key, or a hash of one, in its immutable stage from the start: typically a hash-based signature (LMS, XMSS or SLH-DSA), possibly alongside the classical one with *both* required to verify. Requiring both, and not either, is what makes it a hybrid.
:::
:::

::: exercise XOR is not a robust combiner {level=3}
Consider the combined KEM whose ciphertext is $(c_1, c_2)$ and whose key is $K = k_1 \oplus k_2$. Suppose the second KEM is IND-CCA secure, and the first is completely broken: anyone can compute $k_1$ from $c_1$, and can produce a fresh valid ciphertext $c_1'$ with known key $k_1'$. Show that the combined KEM is not IND-CCA secure, and explain how hashing the ciphertexts into the key derivation, as in [[#def-combiner]], removes the attack.
::: solution
In the IND-CCA game the adversary receives a challenge $(c_1^*, c_2^*)$ and a string that is either $K^* = k_1^* \oplus k_2^*$ or random, and may ask for the decapsulation of any ciphertext other than the challenge. It produces $c_1' \ne c_1^*$ with known $k_1'$ and asks for the decapsulation of $(c_1', c_2^*)$, which is a different ciphertext and so is allowed. The answer is $k_1' \oplus k_2^*$, from which it computes $k_2^* = (k_1' \oplus k_2^*) \oplus k_1'$. It computes $k_1^*$ from $c_1^*$ using the break, and so $K^*$ exactly, winning with certainty. The security of the second KEM was never contradicted: the combined scheme leaked $k_2^*$ through its own decapsulation oracle.

With $K = H(k_1 \,\|\, k_2 \,\|\, c_1 \,\|\, c_2)$, the query $(c_1', c_2^*)$ returns $H(k_1' \,\|\, k_2^* \,\|\, c_1' \,\|\, c_2^*)$, a value of the random oracle at a different point from the challenge's, which reveals nothing about $k_2^*$ or $K^*$. In TLS the transcript hash plays this role, and the keys are ephemeral, so no decapsulation oracle is offered across sessions in the first place.
:::
:::

::: exercise Compare deployment options {level=3}
Extend the listing of [[#ex-flights]] to report, for each option, the number of packets of at most $1460$ bytes in the server's flight, and add an option in which the intermediate certificate is omitted from a conventional ML-DSA-44 chain because the client already has it (one public key and one signature fewer). Does omitting the intermediate bring the flight within one window?
::: solution
```python
from flights import SIZES, WINDOW

def report(label, crypto, other=1500):
    total = crypto + other
    print(f"{label:28} total {total:6} packets {-(-total // 1460):2} windows {-(-total // WINDOW)}")

pk, sig = SIZES["ML-DSA-44"]
report("X.509, with intermediate", 2 * pk + 5 * sig)
report("X.509, intermediate omitted", 1 * pk + 4 * sig)
report("Merkle tree certificate", pk + sig + 32 * 20)
```

```console
$ python3 options.py
X.509, with intermediate     total  16224 packets 12 windows 2
X.509, intermediate omitted  total  12492 packets  9 windows 1
Merkle tree certificate      total   5872 packets  5 windows 1
```

(The import first repeats the output of `flights.py`, omitted here.) Omitting the intermediate removes $1312 + 2420 = 3732$ bytes and brings this flight just inside one window, with nine packets out of ten; a second intermediate, a third receipt or a longer list of names would push it out again. The Merkle-tree form leaves a comfortable margin, which is why the structural change is preferred to trimming.
:::
:::

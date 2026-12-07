A proof that the TLS 1.3 handshake is a secure authenticated key exchange says nothing about which parameters a particular client and server will end up using, whether the certificate presented was issued to the right party, or what happens when a certificate authority's key is stolen. Those questions are settled by machinery around the handshake: a negotiation between parties running different software, and a public-key infrastructure in which a few hundred organisations vouch for hundreds of millions of keys. Most practical failures of TLS have been failures of this machinery, not of a cipher.

This chapter assumes the handshake of TLS 1.3 from [[cryptography/protocols]] and certificate chains from [[cryptography/signatures]]. It covers negotiation and the downgrade attacks that exploit it, then the Web PKI as operated in 2026: chains, issuance, certificate transparency, revocation and root programmes. It ends by counting the bytes of a handshake, the constraint that shapes [[applied-cryptography/post-quantum-migration]]. Attacks are described at the level of the published papers, for the sake of the defences they motivated.

## Negotiation in TLS 1.3

The first message of the handshake, the `ClientHello`, is a list of offers. Four decide the cryptography.

- **Version.** The extension `supported_versions` lists the protocol versions the client accepts. The old version field is frozen at the value for TLS 1.2, because many middleboxes rejected values they did not recognise; a feature that can no longer change because deployed equipment depends on it is said to be **ossified**.
- **Cipher suite.** In TLS 1.3 a suite names only the AEAD and the hash used by HKDF, for example `TLS_AES_128_GCM_SHA256` (code point `0x1301`), `TLS_AES_256_GCM_SHA384` (`0x1302`) and `TLS_CHACHA20_POLY1305_SHA256` (`0x1303`). Earlier versions bundled key exchange and signature algorithm into the suite, giving hundreds of combinations.
- **Group.** `supported_groups` lists the key-exchange groups the client accepts in order of preference, such as `x25519` (`0x001D`), `secp256r1` (`0x0017`), `secp384r1` (`0x0018`) and the hybrid `X25519MLKEM768` (`0x11EC`). The extension `key_share` carries ephemeral public keys for one or two of them, a guess at what the server will pick.
- **Signature algorithm.** `signature_algorithms` lists the schemes the client will accept in the server's `CertificateVerify` and in certificates, such as `ecdsa_secp256r1_sha256` (`0x0403`), `rsa_pss_rsae_sha256` (`0x0804`) and `ed25519` (`0x0807`).

The server chooses one value from each list by its own policy and answers with a `ServerHello`. If it chooses a group for which the client sent no share, it replies instead with a **`HelloRetryRequest`** naming the group, and the client sends a second `ClientHello` with a share for it, at the cost of a round trip.

::: definition Negotiation and downgrade {#def-downgrade}
Let the client support a set $C$ of parameter choices and the server a set $S$, and let $\mathsf{pref}(C, S) \in C \cap S$ be the choice the server's policy makes when it sees the client's true offer. A handshake is **downgraded** if both parties complete it with another choice $w \in C \cap S$ because an attacker altered or suppressed messages. A protocol is **downgrade-resistant** if no efficient attacker can cause this except with negligible probability, while the honest parties' long-term keys are uncompromised.
:::

If the best choice in $C \cap S$ is itself weak, that is a configuration problem that no protocol can fix.

::: example A handshake with a retry {#ex-hrr}
A client supports `X25519MLKEM768`, `x25519` and `secp256r1` in that order, and to keep its first message small sends a `key_share` only for `x25519`. Trace the handshake with (a) a server whose policy is "use the client's first group that I support, among those it sent a share for", and (b) a server whose policy is "use my most-preferred group that the client supports", with preference order `X25519MLKEM768`, `x25519`. Both servers support all three groups.
::: solution
(a) The only share present is for `x25519`, so the server selects it. The handshake takes one round trip and has no post-quantum protection, even though both sides support it.

(b) The server selects `X25519MLKEM768` and, finding no share, sends `HelloRetryRequest`. The client's second `ClientHello` holds a hybrid share ($1216$ bytes); the server answers with its own ($1120$ bytes). The handshake takes two round trips. The signed transcript covers both `ClientHello` messages and the retry request, so an attacker cannot forge or remove the retry.

Nothing in (a) is an attack: the server's policy traded strength for speed. A server that cares about a group must prefer it even at the cost of a retry, and a client that cares must send a share for it at once.
:::
:::

## Downgrade attacks

Every version of SSL and TLS before 1.3 was attacked through its negotiation. Four attacks from 2014–2016 show the range of mechanisms.

**POODLE** (Möller, Duong and Kotowicz, 2014) attacked SSL 3.0, whose CBC padding was not covered by the MAC, so that the server's accept-or-reject behaviour revealed a byte of a cookie in about $256$ requests. Almost no server still needed SSL 3.0, but browsers retried failed handshakes with a lower version, to work around faulty servers, and an attacker on the path could cause those failures and so choose the version. The retry logic lay outside the protocol and was not authenticated at all.

**FREAK** (Beurdouche and others, 2015) and **Logjam** (Adrian and others, 2015) exploited "export-grade" suites, limited to 512-bit RSA or Diffie–Hellman keys under United States export rules of the 1990s and still enabled on many servers twenty years later. In FREAK, a state-machine bug made several client libraries accept a temporary 512-bit RSA key they had not asked for, and such a modulus could be factored in hours ([[applied-cryptography/factoring-and-rsa]]). Logjam needed no bug. In TLS 1.2 and earlier, the server's signature on its ephemeral Diffie–Hellman parameters covered the nonces and the parameters, but not the suites offered or chosen. An attacker could rewrite the client's offer to request export-grade Diffie–Hellman, pass the server's signed 512-bit parameters to a client that believed it was doing ordinary Diffie–Hellman, compute the discrete logarithm, and then forge the `Finished` messages that should have exposed the tampering. This was feasible in real time because most of the number field sieve's work depends only on the prime, and a few 512-bit primes served a large fraction of servers: after about a week of precomputation per prime, each logarithm took about a minute ([[applied-cryptography/security-levels]]).

**DROWN** (Aviram and others, 2016) crossed protocol versions. A server that still accepted SSL 2.0 with the same RSA key as a TLS server could be used as a Bleichenbacher padding oracle to decrypt recorded TLS sessions that had used RSA key transport. About a third of HTTPS servers were affected at disclosure.

Three lessons generalise. In Logjam the integrity of the negotiation rested on a MAC keyed by the negotiated exchange, so the weakest acceptable option protected the choice among all options. A key shared between two protocols or versions is exposed to the weaker of them. And behaviour outside the protocol, such as retrying, is attack surface.

### What TLS 1.3 does about it

TLS 1.3 defends in three ways. It **removes** the weak options: no export suites, no RSA key transport, no CBC, and only a short list of named groups. It **authenticates the negotiation with the long-term key**: the server's `CertificateVerify` signature covers a hash of the entire transcript, including every offer and every choice, with a context string that prevents its reuse in another protocol. And it **marks downgrades to older versions**: a TLS 1.3 server that negotiates TLS 1.2 ends its `ServerHello` random value with the ASCII bytes `DOWNGRD` and `0x01`. That value is signed in the older versions' ephemeral key exchanges, so a TLS 1.3 client that sees the marker knows that its offer of 1.3 was removed.

::: proposition Downgrade resistance of the TLS 1.3 handshake {#prop-downgrade}
Suppose a client completes a full TLS 1.3 handshake, accepting a `CertificateVerify` signature under the public key of an honest server. If the signature scheme is existentially unforgeable and the transcript hash is collision resistant, then except with negligible probability the server sent that signature in a session in which it saw exactly the client's `ClientHello` messages and sent exactly the `ServerHello` the client received. In particular the version, suite, group and signature algorithm are $\mathsf{pref}(C, S)$ for the client's true offer $C$.
:::

::: proof
The client verifies the signature against the hash $h$ of its own view of the transcript. The server's key is not compromised, so by unforgeability the server itself signed a message containing $h$, except with negligible probability. The server signs only the hash of its own view; if that view differed from the client's in any byte, two transcripts would hash to $h$, a collision. So the views are equal, and they include every `ClientHello`, any retry request and the `ServerHello`. $\blacksquare$
:::

The hypothesis matters: every signature algorithm the client accepts from this server must be unforgeable *during the handshake*. A weak *group* cannot be forced on two honest TLS 1.3 parties, but a weak *signature algorithm* that the client still accepts lets an attacker impersonate the server outright. That asymmetry decides what to retire first in [[applied-cryptography/cryptographic-agility]].

::: quiz
A TLS 1.2 client and server both support a strong ephemeral Diffie–Hellman suite and, for old clients, a 512-bit export suite. Why did the `Finished` messages not prevent Logjam?

- [ ] `Finished` messages did not cover the `ClientHello` in TLS 1.2.
- [x] The `Finished` MAC key is derived from the negotiated key exchange, and the attacker, having computed the 512-bit discrete logarithm, knew that key and could forge both MACs.
- [ ] The server's certificate was not checked.
::: solution
`Finished` covers the whole transcript, but its key comes from the Diffie–Hellman value, which the attacker could compute in a 512-bit group. A check keyed by the output of a negotiation cannot protect that negotiation against an attacker who can break its weakest outcome. TLS 1.3 adds a signature over the transcript under the certificate key.
:::
:::

### 0-RTT and replay

Resumption with a pre-shared key lets a client send **0-RTT** application data in its first flight, under a key derived from the ticket alone ([[cryptography/protocols]]). The server has contributed nothing fresh, so nothing distinguishes that flight from a copy of it. An attacker who records a 0-RTT request such as `POST /transfer?amount=100` cannot read or alter it, but can send it again, to the same server or to another that shares the ticket key, and the transfer happens twice. Servers can make tickets single-use, record recent `ClientHello` values, and reject flights whose claimed ticket age disagrees with their clock, but none of these is complete in a large distributed deployment. The real defence is in the application: 0-RTT is for requests that are safe to repeat, and an HTTP server can refuse early data for a particular request with status 425 (Too Early), making the client retry after the handshake.

## Certificates and chains in practice

A certificate in the Web PKI is an X.509 structure ([[cryptography/signatures]]) containing a subject public key, the names it is valid for, a validity interval, the issuer's name, extensions, and the issuer's signature over all of that. Three kinds of key appear, and they sign different things.

| key | held | signs | typical lifetime |
|---|---|---|---|
| **root** CA key | offline, in a hardware security module, used in audited ceremonies | intermediate CA certificates, and revocation lists for them | $15$–$25$ years |
| **intermediate** CA key | online, in a hardware security module | leaf certificates, and revocation information for them | several years |
| **leaf** key | on the web server or its TLS terminator | one thing only: the transcript of each handshake, in `CertificateVerify` | at most $398$ days, usually $90$ or fewer |

The root's self-signed certificate is not sent; the client has it in its **trust store**, and trust in a root comes from its presence there, not from its self-signature.

### Building and validating a path

The client must do two things that are often confused. **Path building** is a search for a sequence of certificates from the leaf to some root in the trust store, each one's issuer matching the next one's subject. There can be several candidates, because one CA key may appear in more than one certificate: a new root is commonly **cross-signed** by an older root, so that clients without the new root can still reach one they trust. **Path validation** then checks a candidate: every signature and validity interval, that every certificate except the leaf is marked as a CA (*basic constraints*), key usages, names and revocation. **Name constraints** in a CA certificate restrict the names for which it and everything below it may issue: an intermediate constrained to `example.org` cannot produce a certificate for `bank.example` that validates. **Validity** bounds the time, on the client's clock.

::: example Two paths to two roots {#ex-path}
A CA has a new root key $R_2$ and an old root key $R_1$. It issues: a self-signed certificate for $R_2$; a cross-certificate for $R_2$'s key signed by $R_1$; an intermediate $I$ signed by $R_2$; and a leaf for `shop.example` signed by $I$. A new phone has $R_2$ in its trust store; an old phone that no longer receives updates has only $R_1$. The server sends the leaf, $I$ and the cross-certificate. What path does each phone build? What happens when the $R_1$ certificate expires?
::: solution
The new phone builds leaf → $I$ → $R_2$ and ignores the cross-certificate. The old phone finds the cross-certificate whose subject is $R_2$ and issuer $R_1$, and builds leaf → $I$ → $R_2$ → $R_1$. Both paths use the same signature on $I$ and the same key to check it; what differs is where trust in $R_2$'s key comes from.

When the $R_1$ certificate expires, the old phone's path fails and it can no longer connect. The new phone is unaffected, provided its software tries the short path. Software that built only the first path it found, reached the expired root and gave up caused real outages when a widely used cross-signing root expired in 2021: a client must try the other candidate paths before failing.
:::
:::

::: widget graph
nodes: Leaf; Inter; NewRoot; OldRoot
edges: Leaf>Inter; Inter>NewRoot; NewRoot>OldRoot
algorithm: dfs
start: Leaf
caption: The certificates of [[#ex-path]] as a graph, with an arrow from each certificate to its issuer. Step through the search from the leaf: a client that trusts `NewRoot` stops there, while one that trusts only `OldRoot` follows the cross-certificate one step further.
:::

### Why a CA key is worth more than a leaf key

A stolen **leaf** key lets the attacker impersonate one site to clients whose traffic it can intercept, until the certificate expires or revocation takes effect. It does not decrypt past sessions, because TLS 1.3 key exchange is ephemeral. The owner alone can repair the damage, with a new key and certificate.

A stolen or computed **CA** key lets the attacker sign a certificate for *any* name. The forgery happens offline and leaves no trace at the CA; a hardware security module protects a key from theft but not from an attacker who derives the private key from the public key by cryptanalysis. The forgeries work for as long as clients trust the CA key, which for a root is decades. And the repair is not in the CA's hands: every client's trust store must be updated, and every honest site under that CA needs a new certificate from elsewhere.

So when an algorithm is weakened, CA keys come before leaf keys. This is the reasoning behind the response of December 2026 described below and in [[applied-cryptography/p256-2026]].

## Issuance and domain validation

Almost all Web PKI certificates are **domain-validated**: the CA checks only that the applicant controls the domain name, usually through the automated **ACME** protocol (RFC 8555, 2019).

::: algorithm ACME issuance with a domain-validation challenge {#alg-acme}
1. The applicant's ACME client creates an **account key pair** and registers it with the CA; every later request is signed with it.
2. The client submits an **order** for names, for example `shop.example`.
3. For each name the CA returns **challenges**, each with a random token. The client proves control of the name by publishing a value derived from the token and a hash of its account public key: at a fixed path on port 80 of the name (**HTTP-01**), in a `TXT` record at `_acme-challenge.<name>` (**DNS-01**), or in a special self-signed certificate on port 443 (**TLS-ALPN-01**).
4. The CA retrieves the value from several network vantage points and checks the domain's `CAA` records, which list the CAs allowed to issue for it.
5. The client generates the **leaf key pair** and sends a certificate signing request signed with the leaf private key, proving possession.
6. The CA submits a precertificate to transparency logs, embeds their receipts, signs the certificate with its intermediate key and returns it.
:::

Domain validation proves that at one moment, someone who could answer for the name over the network, or edit its DNS zone, wanted a certificate. An attacker who briefly controls the DNS, or hijacks routes to the site, can pass the challenge; checking from several vantage points, required of public CAs since 2025, defeats a localised routing attack. What compensates is detection: the certificate must be logged publicly, where the true owner can see it.

## Certificate transparency

A CA that is compromised or careless will not announce the fact. **Certificate transparency** (CT; RFC 6962, 2013) does not prevent misissuance; it makes issuance public, so that misissuance is discovered. The major browsers reject a certificate unless it carries **signed certificate timestamps** (SCTs), usually two or three: each is a log's signed promise to include the certificate within about 24 hours. The **logs** are run by several independent operators, and domain owners run **monitors** that read every entry and raise an alarm when a certificate appears for a name they watch.

A promise is useful only if breaking it can be detected. Each log is an append-only list organised as a Merkle tree ([[cryptography/hash-mac]]), and it periodically publishes a **signed tree head**: the number of entries and the root hash. Two kinds of short proof let anyone check the log against its tree heads.

::: definition The Merkle tree hash of a log {#def-mth}
Let $H$ be SHA-256 and let $D = (d_0, \dots, d_{n-1})$ be the list of entries. The **Merkle tree hash** is defined recursively: for one entry, $\mathrm{MTH}(d_0) = H(\mathtt{0x00} \,\|\, d_0)$; for $n > 1$, with $k$ the largest power of two strictly less than $n$,
$$\mathrm{MTH}(D) = H\bigl(\mathtt{0x01} \,\|\, \mathrm{MTH}(d_0, \dots, d_{k-1}) \,\|\, \mathrm{MTH}(d_k, \dots, d_{n-1})\bigr).$$
An **inclusion proof** (audit path) for $d_m$ is the list of sibling hashes on the path from its leaf to the root. A **consistency proof** between sizes $m < n$ is a list of subtree hashes from which both the root of the first $m$ entries and the root of all $n$ can be recomputed.
:::

The prefix bytes separate the two uses of $H$; without them, two concatenated hashes could be presented as a 64-byte "entry" that was never logged (see the exercises).

::: example A log with six entries {#ex-merkle}
Build the tree for six entries `cert0`, …, `cert5`, give the inclusion proof for `cert2`, and give consistency proofs from tree size $4$ and from tree size $3$ to size $6$.
::: solution
With $n = 6$ the split is at $4$. Write $a, \dots, f$ for the six leaf hashes, $g = H(\mathtt{01}\|a\|b)$, $h = H(\mathtt{01}\|c\|d)$, $i = H(\mathtt{01}\|e\|f)$, $k = H(\mathtt{01}\|g\|h)$, and the root $r_6 = H(\mathtt{01}\|k\|i)$.

```python
import hashlib

def H(b): return hashlib.sha256(b).digest()
def leaf(d): return H(b"\x00" + d)            # leaf prefix 0x00
def node(l, r): return H(b"\x01" + l + r)     # interior prefix 0x01

def split(n):                                 # largest power of two < n
    k = 1
    while 2 * k < n: k *= 2
    return k

def mth(D):                                   # Merkle tree hash of a list
    if len(D) == 1: return leaf(D[0])
    k = split(len(D))
    return node(mth(D[:k]), mth(D[k:]))

def path(m, D):                               # audit path for leaf m
    if len(D) == 1: return []
    k = split(len(D))
    if m < k: return path(m, D[:k]) + [mth(D[k:])]
    return path(m - k, D[k:]) + [mth(D[:k])]

def root_from_path(m, n, h, proof):           # recompute the root from leaf hash h
    if n == 1: return h
    k = split(n)
    if m < k: return node(root_from_path(m, k, h, proof[:-1]), proof[-1])
    return node(proof[-1], root_from_path(m - k, n - k, h, proof[:-1]))

D = [b"cert%d" % i for i in range(6)]
s = lambda h: h.hex()[:8]
print("leaves", [s(leaf(d)) for d in D])
print("root6 ", s(mth(D)), " root4", s(mth(D[:4])))
p = path(2, D)
print("path for leaf 2:", [s(h) for h in p])
print("verifies:", root_from_path(2, 6, leaf(D[2]), p) == mth(D))
print("wrong leaf:", root_from_path(2, 6, leaf(b"evil"), p) == mth(D))
```

```console
$ python3 merkle.py
leaves ['985fcc27', '0854fe6f', '0ca789af', '364383f2', 'defb1c10', 'aa26a36d']
root6  04235308  root4 3a716343
path for leaf 2: ['364383f2', 'b3a3aee4', '8aa06873']
verifies: True
wrong leaf: False
```

**Inclusion.** The path for `cert2` is $(d, g, i)$. The verifier computes $c = H(\mathtt{00}\|\texttt{cert2})$, $h = H(\mathtt{01}\|c\|d)$, $k = H(\mathtt{01}\|g\|h)$ and $H(\mathtt{01}\|k\|i)$, and compares with the signed root $r_6$.

**Consistency from $4$ to $6$.** The old root $r_4 = k$ is a subtree of the new tree, so the proof is the single hash $i$: the verifier checks $H(\mathtt{01}\|k\|i) = r_6$.

**Consistency from $3$ to $6$.** The old root $r_3 = H(\mathtt{01}\|g\|c)$ is not a node of the new tree, because entry $2$ has acquired a sibling. The proof is $(c, d, g, i)$: the verifier checks $H(\mathtt{01}\|g\|c) = r_3$ and $H(\mathtt{01}\|H(\mathtt{01}\|g\|H(\mathtt{01}\|c\|d))\|i) = r_6$. Both use the same $g$ and $c$, so the new tree begins with the old entries.
:::
:::

::: theorem Soundness and size of inclusion proofs {#thm-inclusion}
An inclusion proof in a tree of $n$ entries contains at most $\lceil \log_2 n \rceil$ hashes. If an efficient adversary can output a list $D$ of $n$ entries with root $r = \mathrm{MTH}(D)$, an index $m$, a value $d' \ne d_m$ and a path that verifies $d'$ at position $m$ against $r$, then it can output a collision for $H$.
:::

::: proof
*Size.* Each step of the recursion adds one hash and passes to a subtree with at most $\max(k, n - k) = k$ entries, where $k < n \le 2k$. A tree with $n \le 2^t$ entries therefore yields at most $t$ hashes, by induction on $t$.

*Soundness.* Compare the verification of $d'$ with the honest computation of $r$, from the root downwards along the path to position $m$, whose shape is fixed by $m$ and $n$. Both end in $r$. At each level both apply $H$ to an input beginning with $\mathtt{0x01}$: if the inputs differ we have a collision, and if they are equal the computations agree on the hash of the child containing position $m$, and we descend. At the bottom they agree on the leaf hash, so $H(\mathtt{00}\|d') = H(\mathtt{00}\|d_m)$ with $d' \ne d_m$, a collision. $\blacksquare$
:::

Consistency proofs are also logarithmic and sound by a similar argument. Together the proofs hold a log to a single append-only list: a log that shows different trees to a browser and to a monitor must sign two tree heads with no consistency proof between them, and those signatures are transferable evidence of misbehaviour. So an intruder who misuses a CA key must either log the forged certificate, exposing it within a day, or compromise log keys as well.

::: widget plot
f: 32*ceil(x)
x: 0, 32
y: 0, 1100
labels: 32\lceil\log_2 n\rceil \text{ bytes}
points: 2.585,96; 10,320; 20,640; 30,960
caption: The size in bytes of an inclusion proof in a log of $n$ entries with a 32-byte hash, plotted against $x = \log_2 n$. The marked points are the six-entry tree of [[#ex-merkle]] ($96$ bytes), about a thousand entries ($2^{10}$, $320$ bytes), about a million ($2^{20}$, $640$) and about a thousand million ($2^{30}$, $960$). A proof among a million entries is about a quarter the size of one ML-DSA-44 signature, the observation behind the Merkle tree certificates of [[applied-cryptography/post-quantum-migration]].
:::

## Revocation

A certificate sometimes has to stop being trusted before it expires, because its key leaked or it should not have been issued. The difficulty is getting the CA's statement to every client in time.

- A **certificate revocation list** (CRL) is a signed list of revoked serial numbers. It is complete, but for a large CA runs to many megabytes, too much to fetch during a handshake.
- The **online certificate status protocol** (OCSP) returns a signed answer about one certificate, valid for a few days. It tells the CA which sites a user visits, and it fails open: browsers proceed when the responder is unreachable, so an attacker on the path simply blocks the query.
- **OCSP stapling** has the server send its own recent OCSP response in the handshake. An attacker with a stolen key simply does not staple, unless the certificate has the rarely used "must staple" extension.
- **Pushed revocation sets.** Browser vendors collect CRLs and push a compressed summary. **CRLite** (Larisch and others, 2017) uses the complete list of certificates from CT to encode the revoked set as a cascade of Bloom filters with no false positives among known certificates, in a few megabytes. Checking is local, private and hard-fail.
- **Short lifetimes.** If certificates live for days, expiry does the work of revocation.

The trend as of 2026 is towards the last two. The CA/Browser Forum has made CRLs mandatory and OCSP optional, and its schedule lowers the maximum certificate lifetime from $398$ days to $200$, then $100$, then $47$ days by 2029.

::: example Exposure after a key compromise {#ex-exposure}
A leaf key is stolen at a moment uniformly distributed over the certificate's lifetime $L$, and revocation never reaches browsers. For how long is the key usable on average, for $L = 398$, $90$, $47$ and $6$ days? Compare with a stapled OCSP response valid for $7$ days.
::: solution
The remaining validity $L - t$ has mean $L/2$ and maximum $L$:

| lifetime $L$ (days) | expected exposure | worst case |
|---|---|---|
| $398$ | $199$ | $398$ |
| $90$ | $45$ | $90$ |
| $47$ | $23.5$ | $47$ |
| $6$ | $3$ | $6$ |

An attacker who obtained a "good" OCSP response just before revocation can replay it for up to $7$ days, so a six-day certificate gives exposure no worse than OCSP at its best, with no revocation infrastructure. The cost is that issuance must be fully automated.
:::
:::

## Root programmes and distrust

Each major browser or operating-system vendor (Mozilla, Google, Apple, Microsoft) runs a **root programme** that decides which roots are in its trust store. The **CA/Browser Forum**, a voluntary body of CAs and browser vendors founded in 2005, votes on the **Baseline Requirements** for publicly trusted CAs: validation methods, permitted algorithms and key sizes, maximum lifetimes, key protection, revocation deadlines. CAs are audited against them annually. Enforcement lies with the root programmes, which can distrust a CA and can impose requirements unilaterally.

**DigiNotar, 2011.** An intruder took control of the issuance systems of this Dutch CA and issued several hundred fraudulent certificates, including one for Google's domains that was used to intercept users in Iran. It was noticed in August 2011 because Chrome had the expected keys for Google's sites built in. DigiNotar had detected the intrusion weeks earlier without disclosing it. Browsers removed its roots within days, and the company was bankrupt within a month.

**Symantec, 2017–2018.** One of the largest CAs was found to have issued certificates without proper validation and to have delegated issuance to partners it did not supervise. No key was compromised; its account of its own issuance could not be relied on. Because much of the web used its certificates, Chrome and Mozilla announced a staged distrust in 2017: certificates issued before a cut-off date stopped working in spring 2018 and the rest in autumn 2018, while the business was sold to another CA that re-issued the certificates.

The pattern recurs: distrust of a large CA is announced months ahead, staged, and enforced by a browser update.

::: warning A padlock does not mean the site is who you think it is
A valid chain and a completed handshake establish that the other party controls a key that some trusted CA certified for the *domain name in the address bar*, by a check of network control at the time of issuance. They do not establish that the domain belongs to the organisation the user has in mind, or that the site is honest. Nor does HTTPS hide which site is visited: the server's name is sent in the clear unless Encrypted Client Hello is in use.
:::

## Algorithms, key sizes and the size of a handshake

The Baseline Requirements allow two families of key in certificates: RSA with a modulus of at least $2048$ bits, and ECDSA on the NIST curves P-256, P-384 and P-521 ([[applied-cryptography/curve-standards]]), with SHA-2 hashes. Ed25519 is not permitted in publicly trusted certificates as of 2026, although TLS supports it. Leaf keys have mostly been RSA-2048 or ECDSA P-256, and CA keys RSA-2048 to RSA-4096 or ECDSA P-256 or P-384. An analysis by Bitsight of certificate transparency logs for April–May 2026 found ECDSA P-256 keys in $43.05\%$ of $100$ million certificates and P-384 in $7.48\%$. Key exchange is separate from the certificate: X25519, P-256 and, increasingly, the hybrid X25519MLKEM768.

On 3 December 2026 the Chrome security team announced that, as of 15 March 2027, Chrome intends to stop trusting CA keys that use ECDSA P-256; sites whose chains include such a CA key will need certificates from a CA that does not use P-256. Leaf keys are not rejected, though operators are encouraged to move them as well and to adopt hybrid key exchange. The announcement names no attack, and as of 7 December 2026 no attack on P-256 has been published. [[applied-cryptography/p256-2026]] sets out what is and is not known; this paragraph will go out of date. The announcement has the shape this chapter has described: CA keys before leaf keys, a date months ahead, enforcement through the root programme.

The cost of any change of algorithm in the PKI is measured in bytes on the wire.

::: example The cryptographic bytes of a handshake {#ex-bytes}
A server sends a leaf certificate and one intermediate; the leaf carries two SCTs. Count the public keys and signatures the server sends during a TLS 1.3 handshake, and total their sizes when every key is (a) ECDSA P-256, (b) RSA-2048 with P-256 SCTs. Add the key shares for X25519 and for X25519MLKEM768.
::: solution
The server sends two public keys (leaf and intermediate) and five signatures: the intermediate's on the leaf, the root's on the intermediate, two SCTs, and `CertificateVerify`.

A P-256 public key is an uncompressed point of $65$ bytes and a signature is two $32$-byte integers (DER encoding adds $6$ to $8$ bytes). An RSA-2048 key is essentially its $256$-byte modulus, and a signature is $256$ bytes.

| object | (a) P-256 | (b) RSA-2048 |
|---|---|---|
| leaf public key | $65$ | $256$ |
| signature on leaf | $64$ | $256$ |
| two SCTs | $128$ | $128$ |
| intermediate public key | $65$ | $256$ |
| signature on intermediate | $64$ | $256$ |
| `CertificateVerify` | $64$ | $256$ |
| **total** | $450$ | $1408$ |

Names, extensions, log identifiers and framing add more than this: a whole certificate is typically one to two kilobytes, so the server's flight is roughly $2$ to $5$ KB. For key exchange, X25519 adds $32$ bytes in each direction, and X25519MLKEM768 adds $1216$ bytes to the `ClientHello` and $1120$ to the `ServerHello` ([[cryptography/post-quantum]]), which pushes the `ClientHello` beyond a single packet of about $1500$ bytes.

A TCP sender may transmit only its initial congestion window, commonly ten segments or about $14\,600$ bytes, before waiting for an acknowledgement. Today's server flight fits easily. The same seven objects with ML-DSA-44 total $5 \times 2420 + 2 \times 1312 = 14\,724$ bytes, which already exceeds that window; [[applied-cryptography/post-quantum-migration]] takes up the consequences.
:::
:::

::: history
Netscape released SSL 2.0 in 1995 and SSL 3.0 in 1996; the IETF standardised TLS 1.0 in 1999, TLS 1.2 in 2008 and TLS 1.3 in 2018. The CA/Browser Forum was founded in 2005 and adopted the first Baseline Requirements in 2011. The DigiNotar breach of 2011 prompted Ben Laurie, Adam Langley and Emilia Kasper to propose certificate transparency (RFC 6962, 2013), which Chrome required for all newly issued certificates from 2018. POODLE (2014), FREAK and Logjam (2015) and DROWN (2016) shaped the design of TLS 1.3. ACME was developed for the automated CA Let's Encrypt, which began issuing in 2015.
:::

## Where this leads

[[applied-cryptography/post-quantum-migration]] replaces the key shares and, eventually, the signatures and keys of [[#ex-bytes]] with post-quantum ones. [[applied-cryptography/p256-2026]] studies a root-programme decision made under incomplete information. [[applied-cryptography/cryptographic-agility]] treats negotiation, trust-store updates and certificate lifetimes as the means by which an ecosystem replaces an algorithm.

::: summary
- TLS 1.3 negotiates version, cipher suite, group and signature algorithm from lists in the `ClientHello`; a `HelloRetryRequest` costs a round trip when the client sent no share for the server's chosen group ([[#ex-hrr]]).
- A **downgrade** makes the parties agree on something other than the server's choice for the client's true offer ([[#def-downgrade]]). POODLE, FREAK, Logjam and DROWN exploited unauthenticated fallback, export-grade options, negotiation protected only by the negotiated key, and keys shared across versions.
- TLS 1.3 removes weak options and signs the whole transcript with the certificate key, giving downgrade resistance while every accepted signature algorithm is unforgeable ([[#prop-downgrade]]). 0-RTT data can be replayed.
- Roots sign intermediates, intermediates sign leaves, leaf keys sign transcripts. A CA key compromise is worse than a leaf compromise in scope (any name), duration (years), detectability (offline forgery) and repair (every trust store).
- ACME automates **domain validation**, which proves control of the name over the network at one moment ([[#alg-acme]]).
- **Certificate transparency** logs every certificate in Merkle trees; SCTs, inclusion proofs of at most $\lceil\log_2 n\rceil$ hashes and consistency proofs make logs auditable ([[#def-mth]], [[#thm-inclusion]]).
- Revocation by CRL and OCSP is unreliable; pushed sets such as CRLite and short lifetimes replace it ([[#ex-exposure]]).
- Root programmes enforce the rules by distrust. A server's flight today carries a few hundred bytes of keys and signatures ([[#ex-bytes]]).
:::

## Exercises

::: exercise Counting round trips and bytes {level=1 check="2496"}
Client A sends key shares for `x25519` ($32$ bytes) and `X25519MLKEM768` ($1216$ bytes) in its first `ClientHello`. Client B sends only `x25519`, receives a `HelloRetryRequest` for the hybrid group, and sends a second `ClientHello` containing only that share. How many bytes of key shares does each send in total, and in how many round trips? (Enter the sum of the two byte totals.)
::: solution
A sends $1248$ bytes in one round trip. B sends $32$ and then $1216$, also $1248$, over two round trips. The sum is $2496$: guessing wrong costs time, and guessing generously costs $1216$ bytes on every connection to a server that would have chosen X25519 anyway.
:::
:::

::: exercise The size of an inclusion proof {level=1 check="992"}
A log holds $1.5 \times 10^9$ certificates. What is the maximum size in bytes of an inclusion proof with SHA-256? (Enter the number of bytes.)
::: solution
By [[#thm-inclusion]] the proof has at most $\lceil \log_2 (1.5 \times 10^9) \rceil$ hashes. Since $2^{30} \approx 1.07 \times 10^9 < 1.5 \times 10^9 \le 2^{31}$, that is $31$ hashes, or $31 \times 32 = 992$ bytes.
:::
:::

::: exercise A longer chain {level=1 check="867"}
A server sends a leaf and two intermediates, all with ECDSA P-384 keys (public key $97$ bytes, signature $96$ bytes before encoding). The leaf carries three SCTs signed with P-256 ($64$ bytes each). Following [[#ex-bytes]], how many bytes of public keys and signatures does the server send? (Enter the total.)
::: solution
Public keys: leaf and two intermediates, $3 \times 97 = 291$. P-384 signatures: on the leaf, on the first intermediate, on the second intermediate (by the root), and `CertificateVerify`, $4 \times 96 = 384$. SCTs: $3 \times 64 = 192$. Total $291 + 384 + 192 = 867$ bytes.
:::
:::

::: exercise Proof shapes in unbalanced trees {level=2}
In the notation of [[#ex-merkle]], give the inclusion proof for `cert4` (a) in the tree of six entries and (b) in the tree of the first five entries, with the verifier's computation in each case.
::: solution
(a) `cert4` is in the right subtree $\{4, 5\}$; its path is $(f, k)$. The verifier computes $i = H(\mathtt{01}\|e\|f)$ and checks $H(\mathtt{01}\|k\|i) = r_6$.

(b) With five entries the split is again at $4$ and the right subtree is the single leaf $e$, so the path is $(k)$ alone and the check is $H(\mathtt{01}\|k\|e) = r_5$. Entries of one tree can have proofs of different lengths: here one hash for entry $4$ and three for entries $0$–$3$.
:::
:::

::: exercise Renewal does not shorten exposure {level=2 check="60"}
A site uses $90$-day certificates and replaces each with a new one when it is $60$ days old, always generating a new key. An attacker steals the key in use at a moment uniformly distributed in time. Revocation is ineffective. What is the expected number of days for which the attacker can use the stolen key with its certificate? (Enter the number of days.)
::: solution
At the moment of theft the certificate in use has an age uniformly distributed on $[0, 60]$ days, with mean $30$. It remains valid until day $90$ of its life whether or not the site has moved on to a new one, so the expected remaining validity is $90 - 30 = 60$ days. The exposure is set by the validity period written in the certificate, not by how long the site used it.
:::
:::

::: exercise The first level of a filter cascade {level=2 check="1.26"}
A Bloom filter storing $r$ elements with false-positive probability $p$ needs about $1.44\,\log_2(1/p)$ bits per element. In a simplified CRLite, the first filter stores $r = 10^6$ revoked certificates with $p = 1/128$, among $10^8$ unrevoked ones. (a) How large is it in megabytes ($10^6$ bytes)? (b) How many unrevoked certificates does it wrongly report, and how does the cascade correct that? (Enter the answer to (a).)
::: solution
(a) $1.44 \times 7 = 10.08$ bits per element, so $1.008 \times 10^7$ bits, or $1.26$ MB.

(b) About $10^8 / 128 = 781\,250$. Because CT lists every valid certificate, the builder knows exactly which ones they are and stores them in a second filter: a certificate in filters one and two is treated as *not* revoked. The second filter's false positives among the revoked set go into a third, and so on until a level has none. The levels shrink geometrically, and the result is exact for every certificate known when the cascade was built.
:::
:::

::: exercise Why the prefix bytes are needed {level=3}
Suppose a log computed leaf hashes as $H(d)$ and interior hashes as $H(\ell \,\|\, r)$, without the prefixes of [[#def-mth]]. For the two-entry log $(d_0, d_1)$ with root $r$, exhibit an "entry" different from $d_0$ and $d_1$ with a valid inclusion proof against $r$, and explain why the prefixes prevent it.
::: solution
Let $a = H(d_0)$, $b = H(d_1)$, so $r = H(a \,\|\, b)$. The 64-byte string $d^* = a \,\|\, b$ has leaf hash $H(d^*) = r$, so it verifies as the only entry of a one-entry tree with root $r$ and an empty proof. In any tree, the concatenation of two sibling hashes can likewise be presented as a leaf where their parent is. The verifier accepts an entry that was never logged, with no collision in $H$.

With the prefixes, accepting $d^*$ in place of an interior node requires $H(\mathtt{00} \,\|\, d^*) = H(\mathtt{01} \,\|\, a \,\|\, b)$, a collision between different inputs. The signed tree head also fixes $n$ and hence the shape of every path, which is what the proof of [[#thm-inclusion]] uses; the prefixes protect even a verifier that is careless about the shape.
:::
:::

::: exercise Implement consistency proofs {level=3}
Extend the listing of [[#ex-merkle]] with `consistency(m, D)`, by this recursion on a sublist of $n$ entries with a flag saying whether the verifier already knows the old root: if $m = n$, return nothing when the flag is set and the subtree's hash otherwise; else split at $k$ and recurse into the left half (appending the right half's hash) if $m \le k$, or into the right half with the flag cleared (appending the left half's hash). Print the proofs from sizes $4$, $3$, $2$ and $5$ to $6$, and verify the one from $3$.
::: solution
```python
from merkle import leaf, node, mth, split, D, s

def subproof(m, D, whole):
    n = len(D)
    if m == n: return [] if whole else [mth(D)]
    k = split(n)
    if m <= k: return subproof(m, D[:k], whole) + [mth(D[k:])]
    return subproof(m - k, D[k:], False) + [mth(D[:k])]

def consistency(m, D): return subproof(m, D, True)

for m in (4, 3, 2, 5):
    print(m, [s(h) for h in consistency(m, D)])

c, d, g, i = consistency(3, D)
print(node(g, c) == mth(D[:3]), node(node(g, node(c, d)), i) == mth(D))
```

```console
$ python3 consistency.py
4 ['8aa06873']
3 ['0ca789af', '364383f2', 'b3a3aee4', '8aa06873']
2 ['12f2e4d3', '8aa06873']
5 ['defb1c10', 'aa26a36d', '3a716343']
True True
```

(The import first repeats the output of `merkle.py`, omitted here.) The proofs match the hand calculations: $(i)$ from $4$; $(c, d, g, i)$ from $3$; $(h, i)$ from $2$; and $(e, f, k)$ from $5$. This teaching code recomputes subtree hashes from scratch; real clients should use a maintained CT library.
:::
:::

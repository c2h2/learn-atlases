In 1996 Hans Dobbertin found collisions in the compression function of MD5, and cryptographers began advising against it. In 2004 Xiaoyun Wang and her colleagues produced full collisions. In 2008 a team of researchers used a collision to obtain a certificate that made them a certificate authority trusted by every browser, from a CA that was still signing with MD5. In 2012 the Flame malware was found to have used a new MD5 collision to forge a code-signing certificate. Sixteen years passed between the first warning and the last of these events, and at no point was a replacement unavailable: SHA-1 and later SHA-2 existed throughout.

Every algorithm in this course has, or will have, a date after which it should not be used. The earlier chapters explain why algorithms weaken; this one is about the engineering and organisational problem of replacing them. We define cryptographic agility and count its costs, look at how to find out what cryptography a system contains, study why past retirements took so long, set out design rules that make replacement possible and the cases in which it is not, and then give a staged plan and a simple quantitative model for responding when an algorithm is weakened. The chapter draws on negotiation and the Web PKI from [[applied-cryptography/tls-and-pki-in-practice]] and on [[applied-cryptography/security-levels]] for what "weakened" means.

## What agility is, and what it costs

::: definition Cryptographic agility {#def-agility}
A system has **cryptographic agility** to the extent that its cryptographic algorithms, parameters and keys can be replaced without redesigning the system and without interrupting its service. Replacement has three parts: **introducing** a new algorithm, **migrating** existing keys, data and peers to it, and **removing** the old algorithm, so that it is no longer accepted.
:::

Agility is needed at several layers at once. A library can offer a new algorithm long before a protocol can negotiate it, and a protocol can negotiate it long before the certificates, hardware modules, stored data and counterparties of a real deployment can use it. The slowest layer sets the pace.

The usual mechanism is **negotiation**: each party lists what it supports and they settle on a common choice, as in TLS. Negotiation makes introduction easy. It does not by itself achieve removal, and it has costs.

- **Negotiation is attack surface.** Every option that both sides still accept is a possible target of a downgrade ([[applied-cryptography/tls-and-pki-in-practice#def-downgrade]]). FREAK and Logjam exploited options that had been obsolete for fifteen years and were still negotiable.
- **Letting the message choose the algorithm is dangerous.** If a verifier reads an algorithm identifier from an incoming message and obeys it, the sender chooses how the message is checked. Token formats have suffered a whole class of failures of this kind: a "none" algorithm accepted as valid, or a public key intended for signature verification used as the key of a MAC because the header said so.
- **Options multiply.** With $v$ versions, $k$ key exchanges, $s$ signature schemes and $c$ ciphers there are up to $v \cdot k \cdot s \cdot c$ combinations, most of which nobody tests. Earlier versions of TLS had several hundred cipher suites.
- **Unused flexibility decays.** An extension point that is never exercised stops working, because middleboxes and careless implementations come to depend on the values they have always seen. TLS could not use its own version field to introduce version 1.3 for this reason. The countermeasure, known as GREASE, is to send random unknown values routinely so that intolerance is discovered at once.

These costs have led some designers to the opposite position: fix one set of algorithms per protocol version, with no negotiation, and replace the whole version if anything breaks. WireGuard is built this way. The trade is real. A protocol without negotiation has no downgrade attacks and a small test matrix, but replacing an algorithm then means deploying a new version to every endpoint, which is feasible when one party controls all the endpoints and very hard in an open ecosystem. The useful distinction is not between "agile" and "rigid" but between flexibility that is exercised and bounded, a short list of well-tested options with a working procedure for removing one, and flexibility that merely accumulates.

::: proposition Security under negotiation is set by what is accepted {#prop-weakest}
Let a verifier accept signatures under any algorithm in a set $A$ for a given identity, and let $\mathrm{cost}(a)$ be the cost of forging under algorithm $a$ during the protocol. Then an active attacker can impersonate that identity at cost $\min_{a \in A} \mathrm{cost}(a)$, whatever algorithm the honest party prefers or uses.
:::

::: proof
The attacker does not relay the honest party's messages; it speaks in its place. It chooses the algorithm $a^* \in A$ that is cheapest to forge, produces a credential and signature under $a^*$, and presents them. The verifier accepts, because $a^* \in A$ and the signature verifies. Nothing sent by the honest party is involved, so its preferences and its own stronger keys have no effect. $\blacksquare$
:::

For confidentiality against an attacker who only records, the position is better: with a downgrade-resistant handshake ([[applied-cryptography/tls-and-pki-in-practice#prop-downgrade]]) the strength of a session is that of the algorithm it actually negotiated. The consequence is the central fact of this chapter. For key exchange, introducing a better algorithm protects each session that uses it. For authentication, only *removal* of the weaker algorithm from $A$ improves security.

::: quiz
A service adds support for a stronger signature algorithm and makes it the default, but continues to accept an older, weakened one "for compatibility". Against an attacker who can forge the older algorithm, the service's authentication is:

- [ ] As strong as the new algorithm, since it is the default.
- [x] As weak as the older algorithm, since the attacker chooses which accepted algorithm to forge.
- [ ] Somewhere between the two, in proportion to how many clients have upgraded.
- [ ] Unaffected, because the attacker cannot influence negotiation.
::: solution
By [[#prop-weakest]] the attacker presents a forgery under the weakest algorithm in the accepted set. Defaults and preferences govern what honest parties do with each other; they do not constrain an impersonator. The fraction of upgraded clients matters only for deciding when removal has become affordable.
:::
:::

## Knowing what you have

Nobody can replace an algorithm they do not know they are using. The first task in any transition, and usually the longest, is a **cryptographic inventory**.

::: definition Cryptographic bill of materials {#def-cbom}
A **cryptographic bill of materials** (CBOM) is a machine-readable inventory of the cryptographic assets of a system. For each asset it records at least: the **algorithm and parameters** (for example ECDSA with P-256 and SHA-256); the **function** (key establishment, signature, encryption, hashing, random generation); the **protocol or format** that carries it; where the **key** is generated and stored and how long it lives; what it **protects** and for how long that must remain protected; who **owns** it; and how it can be **replaced**.
:::

Software bill-of-materials formats have been extended to carry this information (CycloneDX has done so since 2024). The entries come from several sources, none complete on its own: scanning source code and binaries for calls to cryptographic libraries; observing handshakes on the network to see what is actually negotiated; certificate inventories, for which certificate transparency logs provide an external check; key-management systems and hardware modules; and questionnaires to suppliers, for the cryptography inside purchased products.

The last three fields of the definition are the ones that scanning cannot fill in and that decide priorities. An inventory that lists algorithms without lifetimes and replaceability says what is present but not what is urgent.

::: example An inventory, classified {#ex-inventory}
A fictional company, Northgate Devices, makes network-connected sensors. Its inventory has six entries. For each, state the function, how long a break would matter, and how it can be replaced.

1. Sensors verify firmware with an ECDSA P-256 public key stored in read-only memory; sensors are supported for $15$ years.
2. The public website uses $90$-day ECDSA P-256 certificates from a public CA, issued automatically.
3. Sensors report to the cloud over TLS 1.3 with X25519 key exchange.
4. An internal CA with an RSA-2048 root, valid for $10$ more years, issues the sensors' client certificates.
5. Customer exports are archived encrypted with AES-256 under keys wrapped with RSA-2048; the archives must stay confidential for $10$ years.
6. Passwords are stored with a salted memory-hard hash.
::: solution
| | function | a break matters for | replacement |
|---|---|---|---|
| 1 | signature, trust anchor | $15$ years, the life of the devices | none in the field; new hardware revisions only |
| 2 | signature, leaf | at most $90$ days per certificate | automatic at the next renewal |
| 3 | key establishment | as long as the reports are sensitive, retroactively | firmware update to add a hybrid group |
| 4 | signature, trust anchor | $10$ years unless rotated | new root pushed to devices by firmware update; a project of a year or two |
| 5 | key establishment (wrapping) | $10$ years | re-wrap the AES keys under a new algorithm, for copies the company controls |
| 6 | hashing | not affected by public-key cryptanalysis | not needed |

Entries 1 and 4 are trust anchors, 3 and 5 are confidentiality with a long tail, 2 is short-lived, and 6 is not public-key cryptography at all and is listed so that nobody wastes effort on it. Entry 1 is the one that cannot be repaired and entry 2 is the one that repairs itself, though a casual observer would name the website first.
:::
:::

## How long retirements take

The history of retired algorithms is consistent, and it is not encouraging.

| algorithm | weakness known | practical attack demonstrated | removed from the web |
|---|---|---|---|
| MD5 in certificates | 1996 (compression function), 2004 (collisions) | 2008 (rogue CA certificate) | around 2008–2012; exploited again in 2012 |
| SHA-1 in certificates | 2005 (collision attack in theory) | 2017 (first collision, "SHAttered") | no new certificates from 2016; browsers rejected them in early 2017 |
| RC4 in TLS | 2001 (key-schedule weaknesses), 2013 (biases exploitable in TLS) | 2013–2015 | prohibited by RFC 7465 in 2015; removed from browsers in 2016 |
| export-grade suites | weak by design in the 1990s; export rules relaxed in 2000 | 2015 (FREAK, Logjam) | 2015 |
| 1024-bit RSA | 512 bits factored in 1999, 768 bits in 2009 | none public at 1024 bits | disallowed for certificates from 2014 |

::: example Reading the SHA-1 timeline {#ex-sha1}
Using the table and the following dates, compute how long each phase of the SHA-1 retirement took, and identify what ended each phase. In 2005 Wang, Yin and Yu announced a collision attack faster than brute force. In 2011 NIST's transition guidance deprecated SHA-1 for signatures. In 2014 the CA/Browser Forum set 1 January 2016 as the last date for issuing SHA-1 certificates, and browser vendors announced that they would reject them from early 2017. On 23 February 2017 Stevens and others published the first collision.
::: solution
| phase | years | ended by |
|---|---|---|
| theoretical attack to official deprecation | 2005–2011: $6$ | a standards body's guidance |
| deprecation to a binding deadline | 2011–2014: $3$ | browser vendors, who can enforce |
| deadline announced to issuance stopped | 2014–2016: $2$ | the deadline |
| issuance stopped to rejection by browsers | 2016–2017: $1$ | the deadline |
| **total** | $12$ | |

The whole retirement took twelve years, and the first nine produced almost no change in what was deployed: guidance without enforcement moved little. Things moved once the parties with the power to break connections set dates. The margin at the end was a matter of weeks: browsers began rejecting SHA-1 certificates in January 2017 and the collision was published in February. The retirement of MD5 lost the same race, since the rogue certificate of 2008 was obtained from a CA that was still using it.

Outside the Web PKI, SHA-1 lasted longer still, wherever it was built into a format with no identifier for the hash function, as in the object names of version-control repositories.
:::
:::

Why so slow? The same causes recur.

1. **The tail of old clients.** Devices that are never updated keep speaking the old algorithm, and servers keep it enabled to serve them.
2. **The benefit is collective and the cost is individual.** A site that disables an old algorithm loses some visitors today and gains security that it shares with everyone. Each operator waits for the others.
3. **"Theoretical" attacks do not motivate.** Until a collision or a recovered key is exhibited, the risk is easy to discount; yet [[applied-cryptography/security-levels]] shows that attacks only improve.
4. **Insecurity is invisible and breakage is not.** An accepted weak algorithm causes no error message. Removing it does.
5. **The algorithm was built in.** Formats with no algorithm identifier, keys in read-only memory and long-lived trust anchors cannot be changed by configuration.

::: widget plot
f: 0.5^(x/h)
x: 0, 15
y: 0, 1
sliders: h=1.5:0.5:4
hlines: 0.1; 0.01
labels: \text{fraction not yet updated} = 2^{-t/h}
caption: A simple model of the tail: if the population of clients that still need an old algorithm halves every $h$ years, the fraction remaining after $t$ years is $2^{-t/h}$. The horizontal lines mark $10\%$ and $1\%$. With $h = 1.5$ years it takes $1.5\log_2 100 \approx 10$ years to fall to $1\%$, and $1\%$ of the users of a large service is still too many to cut off casually. Lengthen the half-life with the slider, as for embedded devices, and the tail outlasts the horizon. This is a model, not a measurement.
:::

What ended each retirement was the same too: a party with enforcement power, in practice the browser vendors through their root programmes and release schedules, announced a date; usage was measured, so that the size of the tail was known and not feared; warnings were staged before failures; and, more than once, a public demonstration of the attack removed the remaining objections.

## Designing for replacement

The design rules below are each cheap at the time a format or protocol is designed and very expensive to add afterwards.

**Identify the algorithm, and authenticate the identifier.** Every stored or transmitted cryptographic object (ciphertext, signature, key, hash) should say which algorithm and parameters produced it, in a field that is itself covered by the signature or MAC. Without an identifier there is no way to tell old objects from new ones during a transition.

**Bind each key to one algorithm, and let the verifier's policy decide.** The identifier in a message tells the verifier what the sender did; it must not tell the verifier what to accept. A key is registered for exactly one algorithm, and a list held by the verifier says which algorithms are still acceptable. Removing an algorithm is then one change to that list.

**Version the format.** A version number at the front of every message, checked strictly, lets a later design change anything, including where the algorithm identifiers are.

**Make rotation routine.** A system that replaces its keys every few weeks has, as a side effect, a tested path for replacing them with keys of a different algorithm. Short-lived credentials also bound the damage of any compromise ([[applied-cryptography/tls-and-pki-in-practice#ex-exposure]]). A key that has never been rotated should be assumed impossible to rotate until it has been done.

**Give trust anchors an update path.** A trust anchor is a key that is trusted without being certified by another. Decide at design time how it will be replaced: through a signed software update, by cross-signing from the old anchor to the new, or by provisioning more than one anchor of different algorithms from the start. The update channel must not depend only on the algorithm it may one day have to replace.

**Use hybrids during transitions.** Combining an old and a new algorithm so that both must be broken ([[applied-cryptography/post-quantum-migration#def-combiner]]) allows the new one to be deployed before it is fully trusted.

**Plan the removal.** Measure the use of each algorithm, announce dates, and have a tested switch for disabling one.

::: example A verifier that follows the rules {#ex-policy}
Write a toy verifier for authenticated update messages in which the key determines the algorithm, a policy list says which algorithms are accepted, and the algorithm named in the message is checked but never obeyed. Test it with a good message, a message under a retired algorithm, and an "algorithm confusion" message that names a weaker algorithm for a current key.
::: solution
HMAC with two hash functions stands in for two signature algorithms; this is a toy illustration of the control flow, not a design to copy.

```python
import hashlib, hmac

KEYS = {"k1": ("hmac-md5", b"old shared key"),        # key id -> (algorithm, key)
        "k2": ("hmac-sha256", b"new shared key")}
POLICY = {"hmac-sha256"}                              # algorithms the verifier accepts
HASH = {"hmac-md5": hashlib.md5, "hmac-sha256": hashlib.sha256}

def tag(alg, key, body): return hmac.new(key, body, HASH[alg]).hexdigest()

def verify(msg):
    alg, key = KEYS[msg["kid"]]                       # the key decides the algorithm
    if msg["alg"] != alg: return "reject: algorithm does not match key"
    if alg not in POLICY: return "reject: algorithm retired by policy"
    ok = hmac.compare_digest(tag(alg, key, msg["body"]), msg["tag"])
    return "accept" if ok else "reject: bad tag"

body = b"v2|install build 1041"
good = {"kid": "k2", "alg": "hmac-sha256", "body": body, "tag": tag("hmac-sha256", KEYS["k2"][1], body)}
old = {"kid": "k1", "alg": "hmac-md5", "body": body, "tag": tag("hmac-md5", KEYS["k1"][1], body)}
confused = dict(good, alg="hmac-md5", tag=tag("hmac-md5", KEYS["k2"][1], body))
for name, m in [("good", good), ("old", old), ("confused", confused)]:
    print(f"{name:9}", verify(m))
```

```console
$ python3 policy.py
good      accept
old       reject: algorithm retired by policy
confused  reject: algorithm does not match key
```

The old message is correctly formed and correctly authenticated and is still refused, because the policy list no longer contains its algorithm: removal is one edit. The confused message asks to be verified with a weaker algorithm under the current key, and is refused before any cryptography is done.
:::
:::

## Where keys cannot be rotated

Some things cannot be replaced by any procedure, and the only remedy is to choose well at the start.

- **Firmware roots of trust.** A verification key in read-only memory lives as long as the device. If its algorithm is broken, anyone can sign firmware the device accepts, and an update cannot help because the update is verified by the broken key ([[applied-cryptography/post-quantum-migration]]).
- **Long-lived signatures.** A signed contract or a timestamped software release must be verifiable for decades. Verification later means trusting the algorithm later. The remedy is to renew the evidence while the old algorithm is still sound: a trusted timestamp under a stronger algorithm, applied over the document and its old signature, shows that the old signature existed before forgery became feasible.
- **Blockchains.** Ownership of an asset is the ability to sign under a key that is fixed by the asset's address. There is no authority that can re-issue keys; migrating to a new signature algorithm requires every owner to move their assets with a transaction signed under the old one, and assets whose owners do not act, or whose public keys are already visible on the chain, stay exposed.
- **Archived ciphertext.** Data in your own archive can be re-encrypted. A copy that an adversary recorded cannot: it is encrypted, for ever, under whatever was used at the time. This is the harvest-now-decrypt-later problem, and the only defence is to have used a strong key exchange before the recording was made.

## Responding to a weakened algorithm

Suppose credible evidence appears that an algorithm in use is weaker than believed. The response is a staged plan, and its order comes from the earlier chapters.

::: algorithm Staged response to a weakened algorithm {#alg-response}
1. **Establish what is known.** Separate what has been published or stated by a named source from what has been inferred. Find out which algorithms and parameters are affected, whether the attack is practical or a reduction in margin, and what it costs ([[applied-cryptography/security-levels]]). Record what is *not* known.
2. **Consult the inventory.** List every use of the affected algorithm with its function, lifetime and replaceability ([[#def-cbom]]).
3. **Triage by exposure**, in this order:
    1. signatures under long-lived trust anchors (roots, intermediates, firmware and code-signing roots);
    2. key establishment protecting data with a long shelf life;
    3. short-lived signature keys (leaf certificates, tokens);
    4. everything else.
4. **Introduce** the replacement wherever it is not yet supported, as a hybrid where that is possible, and prefer it.
5. **Migrate** keys, certificates and stored data, in triage order.
6. **Remove**: stop accepting the weakened algorithm, on an announced date, starting with trust anchors.
7. **Measure** that it is gone, and keep the inventory current.
:::

The triage order deserves justification, because intuition tends to reverse it.

Trust anchors come first for the reasons given in [[applied-cryptography/tls-and-pki-in-practice]]. A forged signature under a CA key can be produced offline at any time once the private key can be computed from the public key, it certifies any name, a hardware security module does nothing to prevent it, and by [[#prop-weakest]] it works for as long as verifiers accept that key. The exposure lasts until every verifier has removed the anchor.

Key establishment comes second. An attack on it is passive and retroactive, which is serious, but two things soften it: only data with a long shelf life is at stake, and a hybrid key exchange already in use continues to protect sessions as long as its other component holds.

Short-lived signature keys come third. A leaf certificate's key must be attacked within the certificate's validity, at most $90$ days for most of the web, and the attacker must also be on the network path of a victim. The repair is the ordinary renewal.

The events of December 2026 followed this order. On 2 December 2026 the NSA advised the owners of National Security Systems to accelerate immediately their move to post-quantum cryptography, describing no attack; commentators inferred, without confirmation, that 256-bit elliptic curves were concerned, and as of 7 December 2026 no attack on P-256 has been published. Chrome announced that from 15 March 2027 it intends to stop trusting CA keys that use ECDSA P-256, while not rejecting P-256 leaf keys, and encouraged operators to adopt the hybrid X25519MLKEM768 for key exchange, which Firefox will also continue to prefer. That is step 3 exactly: trust anchors with a date, key exchange through a hybrid, leaf keys by encouragement. [[applied-cryptography/p256-2026]] gives the details, the sources and the uncertainties; this paragraph will go out of date.

::: warning Supporting the new algorithm is not retiring the old one
Transition plans often end at "all our systems now support the new algorithm". For key exchange that may be nearly enough. For signatures it achieves nothing until verifiers refuse the old algorithm ([[#prop-weakest]]): an impersonator does not use your new certificate. The last step of the plan, removal, is the one with the security benefit, and it is the one most often postponed because it is the only step that can break something. A second mistake under pressure is to improvise: switching to an unreviewed algorithm or a home-made construction in a hurry is far more likely to cause a break than the weakness that prompted it. Move to standardised algorithms through vetted libraries.
:::

## A quantitative risk model

Triage can be made quantitative with a model simple enough to argue about.

::: definition Exposure window and expected loss {#def-risk}
For an asset, let the **exposure window** $W$ be the time from now until the last moment at which a break of its algorithm would cause loss:
- for a signature key that verifiers will stop accepting when migration completes, $W = T_m$, the time to migrate;
- for a trust anchor that cannot be removed from verifiers, $W$ is the remaining life of those verifiers;
- for key establishment protecting data with shelf life $x$, $W = T_m + x$.

Let $T_a$ be the unknown time at which a practical attack becomes available to an adversary, and $I$ the loss if the asset is compromised. The **expected loss** is $\Pr[T_a < W] \cdot I$. If the attack arrives at a constant rate $\lambda$ per year, then $\Pr[T_a < W] = 1 - e^{-\lambda W}$.
:::

This is Mosca's inequality ([[applied-cryptography/post-quantum-migration#def-mosca]]) with an uncertain $z$ and with signatures included. The rate $\lambda$ is a judgement, not a measurement: a planning assumption such as "a $2\%$ chance per year", to be revised when evidence arrives.

::: widget plot
f: 1 - exp(-r*x)
x: 0, 20
y: 0, 1
sliders: r=0.05:0.01:0.5
hlines: 0.5
labels: \Pr[T_a < W] = 1 - e^{-\lambda W}
caption: The probability that an attack arrives within an exposure window of $W$ years (horizontal axis) when it arrives at rate $\lambda$ per year (slider $r$). At $\lambda = 0.05$ a window of $15$ years is breached with probability about $0.53$ and a window of $90$ days with probability about $0.01$. Raise the rate to $0.5$, as one might after a credible warning, and every window longer than a few years is nearly certain to be breached, so that only short windows still discriminate.
:::

::: example Ranking five assets {#ex-risk}
Northgate Devices estimates windows and impacts (in arbitrary units) for five assets: its firmware root ($W = 15$, $I = 10$), internal CA root ($W = 2$, the time to rotate it; $I = 8$), VPN key exchange protecting data for ten years with one year to migrate ($W = 11$, $I = 5$), a code-signing key ($W = 1$, $I = 6$) and its TLS leaf certificates ($W = 0.75$, $I = 2$). Rank them by expected loss for $\lambda = 0.02$ and for $\lambda = 0.5$.
::: solution
```python
from math import exp

# name, window W in years during which a break causes loss, impact (arbitrary units)
ASSETS = [("firmware root in ROM",         15.0, 10),
          ("internal CA root",              2.0,  8),
          ("VPN key exchange, 10 y data",  11.0,  5),
          ("code-signing key",              1.0,  6),
          ("TLS leaf certificates",         0.75, 2)]

def table(rate):                       # rate: assumed chance per year of a practical break
    rows = [(n, 1 - exp(-rate * w), i) for n, w, i in ASSETS]
    rows.sort(key=lambda r: -r[1] * r[2])
    print(f"rate {rate}/year")
    for n, p, i in rows:
        print(f"  {n:28} P(loss) {p:5.2f}  expected loss {p * i:5.2f}")

table(0.02)
table(0.5)
```

```console
$ python3 risk.py
rate 0.02/year
  firmware root in ROM         P(loss)  0.26  expected loss  2.59
  VPN key exchange, 10 y data  P(loss)  0.20  expected loss  0.99
  internal CA root             P(loss)  0.04  expected loss  0.31
  code-signing key             P(loss)  0.02  expected loss  0.12
  TLS leaf certificates        P(loss)  0.01  expected loss  0.03
rate 0.5/year
  firmware root in ROM         P(loss)  1.00  expected loss  9.99
  internal CA root             P(loss)  0.63  expected loss  5.06
  VPN key exchange, 10 y data  P(loss)  1.00  expected loss  4.98
  code-signing key             P(loss)  0.39  expected loss  2.36
  TLS leaf certificates        P(loss)  0.31  expected loss  0.63
```

Three things can be read off. The asset that cannot be rotated leads under both assumptions, and no effort spent now changes its window: its risk was fixed when the hardware was designed. At a low rate, long-shelf-life confidentiality ranks second, which is the ordinary post-quantum planning position. At a high rate, the rotatable trust anchor overtakes it, because long windows have saturated near certainty and the differences are now among the short ones, where migrating faster still changes the outcome. This is the quantitative form of the triage order in [[#alg-response]]. The leaf certificates are last throughout.

The absolute numbers mean little, since $\lambda$ and the impacts are guesses. The ranking, and how it moves with $\lambda$, is the useful output.
:::
:::

### Governance

None of this happens without someone responsible for it. The organisational practices that recur in guidance on the subject are few. Cryptography is treated as an inventoried asset with a named **owner** for each entry. A written **policy** classifies each algorithm as acceptable, deprecated (allowed for existing uses, with an end date) or disallowed, in the manner of NIST's transition guidance, and the list is reviewed on a schedule. **Procurement** requires that purchased products state their cryptography and can change it. **Exceptions** are recorded and expire. **Drills** exercise the rare operations, such as rotating a root, before they are needed in earnest. And progress is **measured**, by the fraction of connections or signatures still using each deprecated algorithm, because a transition that is not measured is assumed, wrongly, to be finished.

::: history
The retirements in this chapter span three decades: MD5 from Dobbertin's 1996 result to the Flame forgery of 2012; DES from the brute-force machine built by the Electronic Frontier Foundation in 1998 to the adoption of AES in 2001; SHA-1 from the 2005 attack of Wang, Yin and Yu to the collision of Stevens, Bursztein, Karpman, Albertini and Markov in 2017; RC4, prohibited in TLS in 2015. The IETF published guidelines on algorithm agility as RFC 7696 in 2015, the year in which FREAK and Logjam showed the price of options that are never removed, and David Benjamin's GREASE mechanism against ossification became RFC 8701 in 2020. The post-quantum transition, which began in earnest with the standards of 2024, is the first to be planned across the whole Internet before an attack exists.
:::

## Where this leads

This chapter closes the course. Its plan of response is applied to a live case in [[applied-cryptography/p256-2026]]; the measure of weakness it relies on is developed in [[applied-cryptography/security-levels]]; and the organisational side of security, of which cryptographic governance is one part, is the subject of [[security]].

::: summary
- **Agility** is the ability to introduce, migrate to and remove algorithms without redesign ([[#def-agility]]). Negotiation gives introduction cheaply but adds attack surface, and unused flexibility ossifies.
- Authentication is as strong as the weakest algorithm a verifier **accepts** ([[#prop-weakest]]); only removal improves it.
- A **cryptographic bill of materials** records each asset's algorithm, function, lifetime, owner and replaceability ([[#def-cbom]], [[#ex-inventory]]).
- Past retirements took a decade or more: SHA-1 took twelve years from theoretical attack to rejection, and finished weeks before the first collision ([[#ex-sha1]]). Deadlines set by parties able to enforce them ended each one.
- Design for replacement: authenticated algorithm identifiers, keys bound to one algorithm, verifier-side policy, versioned formats, routine rotation, update paths for trust anchors, hybrids ([[#ex-policy]]).
- Firmware roots, long-lived signatures, blockchain keys and recorded ciphertext cannot be rotated; the choice at the start is final.
- Respond to a weakened algorithm in stages: facts, inventory, triage (trust anchors, then key exchange, then leaf keys), introduce, migrate, remove, measure ([[#alg-response]]).
- Expected loss is $\Pr[T_a < W] \cdot I$ with exposure window $W$ ([[#def-risk]], [[#ex-risk]]); the ranking matters more than the numbers.
:::

## Exercises

::: exercise The size of the test matrix {level=1 check="180"}
A protocol supports $3$ versions, $4$ key-exchange groups, $3$ signature algorithms and $5$ ciphers, all independently negotiable. How many combinations are there? (Enter the number.)
::: solution
$3 \times 4 \times 3 \times 5 = 180$. Adding one option to each list gives $4 \times 5 \times 4 \times 6 = 480$. TLS 1.3 reduced the product by cutting each list to a few entries and by removing whole dimensions.
:::
:::

::: exercise The length of a tail {level=1 check="8.64"}
The population of clients that need a deprecated algorithm halves every $2$ years. After how many years is it down to $5\%$? (Enter the number of years to two decimal places.)
::: solution
Solve $2^{-t/2} = 0.05$: $t = 2\log_2 20 = 8.64$ years.
:::
:::

::: exercise One probability {level=1 check="0.39"}
With an attack rate of $\lambda = 0.1$ per year, what is the probability that an asset with an exposure window of $5$ years is compromised? (Enter the probability to two decimal places.)
::: solution
$1 - e^{-0.1 \times 5} = 1 - e^{-0.5} = 0.39$.
:::
:::

::: exercise How fast must a migration be? {level=2 check="2.1"}
A signature key will stop being accepted as soon as migration completes, so its window is $W = T_m$. With $\lambda = 0.05$ per year, what is the longest migration time for which the probability of compromise stays at or below $0.1$? (Enter the number of years to one decimal place.)
::: solution
We need $1 - e^{-0.05\,T_m} \le 0.1$, so $T_m \le -\ln(0.9)/0.05 = 2.1$ years. For the same target with $\lambda = 0.5$ the answer is $0.21$ years, about eleven weeks, which is the kind of deadline that browser vendors set when they act on a warning.
:::
:::

::: exercise Triage {level=2}
A company learns of credible but unpublished evidence that the signature algorithm S, which it uses everywhere, is weakened; its key exchange is already a hybrid that does not involve S. Order the following for action and justify the order: (a) the $60$-day leaf certificates of its website; (b) its private root CA with key type S, trusted by $40\,000$ managed laptops; (c) the S verification key in the boot ROM of a product still in development; (d) signed session tokens valid for one hour; (e) the S key that signs its software releases, verified by an updater that also checks a second signature under a hash-based scheme.
::: solution
First (c): it is not yet shipped, so it is the one unrotatable anchor that can still be changed at no cost, and after shipping it could never be. Second (b): a trust anchor accepted by every laptop for any name; start the rotation to a new root under another algorithm at once and plan the date on which the old root is removed from the laptops. Third (a): windows of at most $60$ days, repaired by renewal under the new chain as soon as (b) allows. Fourth (d): one-hour windows; change the token algorithm at the next release. Last (e): the updater requires *both* signatures, so a forgery under S alone is not accepted, and this is the hybrid doing its job; schedule the replacement of S there without urgency.

Key exchange needs no action because S is not involved. Throughout, the facts should be kept in view: the evidence is unpublished, so the plan should favour steps that are cheap to take and cheap to have taken if the warning proves exaggerated, which all of the above are.
:::
:::

::: exercise A format with no identifier {level=2}
A storage system names every object by the SHA-1 hash of its content, with no field saying which hash function was used, and millions of stored references contain those names. Explain why moving to SHA-256 is hard, and outline a migration.
::: solution
The name is the only link between a reference and its object, and it has a fixed length and no identifier, so software cannot tell an old name from a new one, and every tool, index and stored reference assumes $20$ bytes. Changing the function changes every name, which invalidates every reference, including those inside objects that are themselves hashed (so the change cascades) and those inside signed objects, whose signatures would no longer verify.

A workable migration: (1) introduce a new object format with an explicit version or algorithm identifier, under which names are SHA-256 hashes; (2) keep a bidirectional translation table between old and new names so that old references still resolve; (3) let new and old formats coexist, converting stores one at a time, with tools accepting both on input and writing the new; (4) re-sign signed objects in the new format while the old function is still collision-resistant enough to trust the old signatures; (5) finally refuse to create and then to accept old-format names. Meanwhile, detecting inputs that show the patterns of known collision attacks reduces the immediate risk. The steps are those of [[#alg-response]], and the years they take are the price of the missing identifier.
:::
:::

::: exercise Requiring both signatures {level=3}
A verifier accepts a message only if it carries valid signatures under *both* of two schemes with independent keys. Prove that an attacker who can forge under scheme 1 at will, but cannot forge under scheme 2 except with probability $\varepsilon$, makes the verifier accept a new message with probability at most $\varepsilon$. Contrast this with a verifier that accepts *either* signature, and say which of the two describes a client that accepts both classical and post-quantum certificates.
::: solution
Suppose an attacker $F$ makes the both-verifier accept a message $m$ that the honest signer never signed, with probability $\delta$. Build a forger $F_2$ against scheme 2 alone: it generates a key pair for scheme 1 itself, runs $F$, answers each of $F$'s requests for a signed message by signing with its own scheme-1 key and asking its scheme-2 signing oracle, and outputs the scheme-2 component of $F$'s final forgery. Whenever $F$ succeeds, that component is a valid scheme-2 signature on a message never submitted to the oracle, so $F_2$ succeeds with probability at least $\delta$. Hence $\delta \le \varepsilon$. The argument gives $F$ everything about scheme 1, even its private key, so a total break of scheme 1 does not help.

For the either-verifier, [[#prop-weakest]] applies: the attacker forges under scheme 1 and is accepted with certainty. A client that accepts a classical chain *or* a post-quantum chain for the same site is the either-verifier, and its security is that of the weaker family. A hybrid in the useful sense is the both-verifier; "supporting both" during a transition is the either-verifier, and becomes secure only when the weaker option is removed.
:::
:::

::: exercise Where does effort pay? {level=3}
Using the assets of [[#ex-risk]] with $\lambda = 0.1$, compute for each asset the reduction in expected loss obtained by halving its exposure window, and rank the assets by that reduction. For which asset is the computed gain unobtainable, and what does that imply?
::: solution
```python
from math import exp
from risk import ASSETS

rate = 0.1
gains = []
for name, w, impact in ASSETS:
    before = (1 - exp(-rate * w)) * impact
    after = (1 - exp(-rate * w / 2)) * impact
    gains.append((before - after, name, before, after))
for gain, name, before, after in sorted(gains, reverse=True):
    print(f"{name:28} {before:5.2f} -> {after:5.2f}  gain {gain:5.2f}")
```

```console
$ python3 halve.py
firmware root in ROM          7.77 ->  5.28  gain  2.49
VPN key exchange, 10 y data   3.34 ->  2.12  gain  1.22
internal CA root              1.45 ->  0.76  gain  0.69
code-signing key              0.57 ->  0.29  gain  0.28
TLS leaf certificates         0.14 ->  0.07  gain  0.07
```

(The import first repeats the output of `risk.py`, omitted here.) The largest gain is for the firmware root, and it cannot be had: the window is the life of devices already in the field, which no migration shortens. The only ways to realise it are to retire devices early or to have designed the root differently, for instance with a second anchor of another algorithm. For the VPN, the window is $1 + 10$ years, and halving it would mean cutting the shelf life of the data, since the migration itself is only one year of it; the practical step is a hybrid key exchange now, which removes future sessions from the calculation altogether. The internal CA root is where ordinary effort, rotating in one year and not two, buys the most that can actually be bought.
:::
:::

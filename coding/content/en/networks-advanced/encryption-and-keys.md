You are in a café, on its free Wi-Fi, buying a book online. Everything your laptop sends travels by radio to the café's router and then across a dozen networks you know nothing about. Anyone in the café with the right software could record every packet; so could anyone with access to the routers on the way. Yet you type your card number without a second thought — and you are right to, because the connection is encrypted. Here is the puzzle. Encryption needs a **key** that both ends know and nobody else does. Your laptop has never met the shop's server before. Every message they could use to agree on a key is sent in public, in front of the very people they want to keep out. How can two strangers agree on a secret while everyone listens?

For thousands of years this looked impossible: every cipher, from Caesar's to the machines of the Second World War, needed the key to be shared in advance, by a messenger or a codebook. In the 1970s it was solved, and the solution — **public-key cryptography** — is what makes online shopping, banking, messaging and software updates safe. In [[networks-and-security/encryption-basics]] you met ciphers as puzzles and saw why the Caesar cipher is easy to break. This chapter explains how real encryption works by its ideas, using numbers small enough to check by hand: **symmetric** encryption and the **key exchange problem**; the **Diffie–Hellman** key exchange; **RSA**, with a public key for locking and a private key for unlocking; **hash functions**; **digital signatures**; **certificates**; and how **TLS** puts them all together every time you see `https`.

## Symmetric encryption

::: definition Symmetric encryption {#def-symmetric}
An **encryption algorithm** (cipher) turns readable **plaintext** into unreadable **ciphertext** using a **key**; the matching **decryption** algorithm turns the ciphertext back into plaintext using a key. In **symmetric** encryption the **same** secret key is used to encrypt and to decrypt, so sender and receiver must both have it and must keep it from everyone else.
:::

A good cipher is designed so that its security rests entirely on the key: the algorithm itself is published and studied by experts, and knowing it does not help an attacker who lacks the key. This idea, stated by Auguste Kerckhoffs in 1883, is why the ciphers we trust are public standards that have survived years of attack, rather than secret inventions.

The Caesar cipher is symmetric: the key is the shift, and the receiver shifts back by the same amount. It fails Kerckhoffs's test immediately, because there are only $25$ possible keys. An attacker who knows the method simply tries them all — a **brute-force** attack.

::: widget caesar
text: WKH SDUN DW IRXU
shift: 3
mode: decrypt
brute: true
title: Breaking a Caesar cipher by brute force
caption: The list shows every possible decryption of the ciphertext. Only one line is English. With $25$ keys, a person can do this in a minute and a computer in a microsecond. Now imagine the list had $2^{128}$ lines — about $3.4 \times 10^{38}$ — and no way to shorten it: that is what a modern cipher's key space looks like.
:::

Modern symmetric ciphers work on bits, not letters. The idea can be seen in the simplest bitwise operation, **exclusive or** (XOR, $\oplus$): $0 \oplus 0 = 0$, $0 \oplus 1 = 1$, $1 \oplus 0 = 1$, $1 \oplus 1 = 0$. XOR with a key bit flips the plaintext bit when the key bit is $1$ and leaves it alone when it is $0$; XOR with the same key again flips it back, because $(m \oplus k) \oplus k = m$.

```python
def xor_bytes(data, key):
    """Combine each byte of data with the matching byte of key (the key repeats if shorter)."""
    return bytes(d ^ key[i % len(key)] for i, d in enumerate(data))

key = bytes([0x5A, 0x13, 0xC7, 0x2E])          # a 32-bit key both sides know
plaintext = "PARK 4PM".encode("ascii")

ciphertext = xor_bytes(plaintext, key)
print(ciphertext.hex(" "))
print(xor_bytes(ciphertext, key).decode("ascii"))   # the same operation undoes itself
```

Output:

```text
0a 52 95 65 7a 27 97 63
PARK 4PM
```

::: warning Toy ciphers are not secure
The repeating-key XOR above, like the Caesar cipher and the small-number RSA later in this chapter, is for **understanding only**. A repeating key leaks patterns: if two bytes of plaintext four places apart are equal, so are their ciphertext bytes, and an attacker who guesses a few letters of the plaintext recovers the key. Real encryption uses carefully designed standard algorithms, such as **AES** (the Advanced Encryption Standard, with $128$- or $256$-bit keys), through well-tested libraries. Designing your own cipher, or implementing a standard one yourself, is one of the classic ways to build a system that looks secure and is not.
:::

How large must a key be? Every extra bit doubles the number of keys an attacker must try.

::: example How long would brute force take? {#ex-brute-force}
Suppose an attacker can test a million million ($10^{12}$) keys per second. How long would it take to try every key of length (a) $56$ bits (the old DES standard), (b) $64$ bits, (c) $128$ bits?
::: solution
The number of seconds is $2^k / 10^{12}$.

(a) $2^{56} \approx 7.2 \times 10^{16}$, so $7.2 \times 10^4$ seconds $\approx 0.83$ days — less than a day. DES is broken by brute force.

(b) $2^{64} \approx 1.8 \times 10^{19}$, so $1.8 \times 10^{7}$ seconds $\approx 214$ days — within reach of a well-funded attacker with many machines.

(c) $2^{128} \approx 3.4 \times 10^{38}$, so $3.4 \times 10^{26}$ seconds $\approx 1.1 \times 10^{19}$ years — almost a billion times the age of the universe. Even a million times more computing power changes nothing that matters.

Checked in Python:

```python
for bits in [56, 64, 128]:
    days = 2 ** bits / 10 ** 12 / 86400
    print(bits, "bits:", f"{days:.3g} days = {days / 365.25:.3g} years")
```

Output:

```text
56 bits: 0.834 days = 0.00228 years
64 bits: 214 days = 0.585 years
128 bits: 3.94e+21 days = 1.08e+19 years
```
:::
:::

Symmetric ciphers like AES are very fast — a laptop can encrypt gigabytes per second — so they carry almost all of the world's encrypted data. Their one great weakness is the key itself.

### The key exchange problem

Before two people can use a symmetric cipher, they must share a key, secretly. That is hard in two ways. **First contact**: your laptop and a shop's server have never met, and every message between them crosses the public internet. **Scale**: if every pair in a group needs its own key, the number of keys grows quickly — a class of $30$ needs $30 \times 29 / 2 = 435$ keys, and the internet has billions of devices.

## Agreeing a key in public: Diffie–Hellman

The first solution, published in 1976, lets two parties create a shared secret by exchanging messages that anyone may read. It uses **modular arithmetic** — arithmetic with remainders, "clock arithmetic" — where $x \bmod p$ is the remainder when $x$ is divided by $p$.

::: algorithm Diffie–Hellman key exchange {#alg-dh}
```text
// Public, agreed in advance or sent in the open: a large prime p and a base g.
1. Alice picks a secret number a.  She sends  A = g^a mod p.
2. Bob   picks a secret number b.  He  sends  B = g^b mod p.
3. Alice computes  K = B^a mod p.
4. Bob   computes  K = A^b mod p.
// Both now hold the same K. The secrets a and b were never sent.
```
:::

::: theorem The two keys are equal {#thm-dh}
In [[#alg-dh]], Alice and Bob compute the same number: $B^a \bmod p = A^b \bmod p = g^{ab} \bmod p$.
:::

::: proof
Taking remainders can be done at any stage of a multiplication without changing the final remainder, so $(g^b \bmod p)^a \bmod p = (g^b)^a \bmod p = g^{ba} \bmod p$. In the same way $A^b \bmod p = (g^a)^b \bmod p = g^{ab} \bmod p$. Since $ab = ba$, the two are equal.
:::

::: example Diffie–Hellman with small numbers {#ex-dh}
Take $p = 23$, $g = 5$. Alice's secret is $a = 6$ and Bob's is $b = 15$. Carry out the exchange.
::: solution
Alice sends $A = 5^6 \bmod 23$. Since $5^2 = 25 \equiv 2$, $5^6 = (5^2)^3 \equiv 2^3 = 8$. So $A = 8$.

Bob sends $B = 5^{15} \bmod 23 = 19$ (the figure below lists all the powers of $5$).

Alice computes $19^6 \bmod 23$ and Bob computes $8^{15} \bmod 23$. Both get $2$. Python's three-argument `pow(x, y, m)` computes $x^y \bmod m$ efficiently:

```python
p, g = 23, 5                       # public: a prime and a base, known to everyone

a = 6                              # Alice's secret, never sent
b = 15                             # Bob's secret, never sent

A = pow(g, a, p)                   # Alice sends A = g^a mod p
B = pow(g, b, p)                   # Bob sends B = g^b mod p
print("Sent in public: A =", A, " B =", B)

alice_key = pow(B, a, p)           # Alice computes B^a mod p
bob_key = pow(A, b, p)             # Bob computes A^b mod p
print("Alice's key:", alice_key, " Bob's key:", bob_key)
```

Output:

```text
Sent in public: A = 8  B = 19
Alice's key: 2  Bob's key: 2
```

An eavesdropper sees $p = 23$, $g = 5$, $A = 8$ and $B = 19$. To find the key she needs $a$ or $b$: the number $a$ with $5^a \bmod 23 = 8$. With $p = 23$ she can try all $22$ possibilities. With a prime of over $600$ digits, as used in practice, no known method can do it in any reasonable time.
:::
:::

::: widget modular
n: 23
mode: powers
a: 5
title: Powers of 5 modulo 23
caption: The row for $5$ lists $5^1, 5^2, \dots \bmod 23$: $5, 2, 10, 4, 20, 8, \dots$ Find $A = 8$ in it: it is in position $6$, which is Alice's secret. Notice that the powers jump around without any visible pattern, and that every number from $1$ to $22$ appears exactly once — so for a huge prime, finding the position of a given number means searching an enormous, patternless list.
:::

Going forwards, from $a$ to $g^a \bmod p$, is fast even for huge numbers (by repeated squaring). Going backwards, from $g^a \bmod p$ to $a$, is the **discrete logarithm problem**, and for well-chosen large primes nobody knows a fast method. Diffie–Hellman's security rests on this one-way property. Today's systems usually use the same idea on **elliptic curves**, which give the same security with much smaller numbers.

## Public-key encryption

Diffie–Hellman agrees a key, but it is not by itself a way to send someone an encrypted message. The idea of **public-key** (asymmetric) encryption goes further.

::: definition Public-key encryption {#def-public-key}
In **public-key** or **asymmetric** encryption each person has a **key pair**: a **public key**, which they publish for anyone to use, and a matching **private key**, which they keep secret. Anything encrypted with the public key can be decrypted only with the private key. Knowing the public key does not make it feasible to work out the private key.
:::

Think of a padlock that anyone can snap shut, but only you have the key to open. You hand out open padlocks (your public key) to everyone; anyone who wants to send you something puts it in a box and snaps one of your padlocks on it; only you can open the box. Nobody needed to share a secret with you in advance.

The most famous public-key system is **RSA**, named after its inventors Rivest, Shamir and Adleman. Its security rests on another one-way problem: multiplying two large primes is easy, but splitting their product back into the two primes — **factoring** — is, as far as anyone knows, infeasible when the primes have hundreds of digits.

::: algorithm RSA with small numbers {#alg-rsa}
```text
// Making a key pair
1. Choose two different primes p and q.        Compute n = p × q.
2. Compute φ = (p − 1) × (q − 1).
3. Choose e with 1 < e < φ sharing no factor with φ.
4. Find d with  e × d mod φ = 1.
   Public key: (n, e).   Private key: d  (and p, q, φ are destroyed or kept secret).

// Encrypting a message m, a number with 0 ≤ m < n
   c = m^e mod n           (anyone can do this with the public key)
// Decrypting
   m = c^d mod n           (needs the private key d)
```
:::

```python
# Making a key pair (toy sizes: real primes have over 300 digits each)
p, q = 13, 19
n = p * q                          # 247, part of the public key
phi = (p - 1) * (q - 1)            # 216, kept secret
e = 5                              # public exponent: shares no factor with phi
d = pow(e, -1, phi)                # private exponent: e * d leaves remainder 1 when divided by phi
print("public key (n, e) =", (n, e), " private key d =", d)

m = 42                             # the message, a number smaller than n
c = pow(m, e, n)                   # anyone can encrypt with the public key
print("ciphertext:", c)
print("decrypted:", pow(c, d, n))  # only the holder of d can decrypt
```

Output:

```text
public key (n, e) = (247, 5)  private key d = 173
ciphertext: 74
decrypted: 42
```

`pow(e, -1, phi)` asks Python for the **inverse** of $e$ modulo $\varphi$: the number $d$ with $ed \bmod \varphi = 1$. Check: $5 \times 173 = 865 = 4 \times 216 + 1$.

::: theorem RSA decryption recovers the message {#thm-rsa}
With $n, e, d$ made as in [[#alg-rsa]], $(m^e)^d \bmod n = m$ for every message $0 \le m < n$.
:::

::: proof
Because $ed \bmod \varphi = 1$, we can write $ed = 1 + k\varphi$ for some whole number $k$. A theorem of Euler (a generalisation of Fermat's little theorem) says that if $m$ shares no factor with $n$, then $m^{\varphi} \bmod n = 1$. So

$$
m^{ed} = m^{1 + k\varphi} = m \times \left(m^{\varphi}\right)^k \equiv m \times 1^k = m \pmod n .
$$

The rare messages that share a factor with $n$ (multiples of $p$ or $q$) also work, by applying the same argument modulo $p$ and modulo $q$ separately; we will not need the details.
:::

::: example Why the private key stays private {#ex-rsa-security}
An attacker knows the public key $(n, e) = (247, 5)$. How could she find $d$, and why does that fail for real keys?
::: solution
To find $d$ she needs $\varphi = (p-1)(q-1)$, and for that she needs $p$ and $q$. For $n = 247$ she can try dividing by $2, 3, 5, 7, 11, 13$ and find $247 = 13 \times 19$ at once; then $\varphi = 216$ and $d = 173$, exactly as the key owner computed it.

A real RSA modulus has at least $2048$ bits — about $617$ decimal digits. Trial division would need around $10^{308}$ divisions, and even the best known factoring methods, run on all the world's computers, could not factor it in any useful time. So the public key can be published, but the private key cannot be worked out from it.
:::
:::

Public-key encryption is much slower than symmetric encryption — thousands of times slower for RSA — and RSA can only encrypt a number smaller than $n$. So it is almost never used to encrypt whole messages. Instead, systems use **hybrid encryption**: public-key methods (RSA, or more often Diffie–Hellman) are used once to agree a random symmetric key, and then the fast symmetric cipher encrypts the actual data.

::: quiz
Sam wants to send Priya a message that only Priya can read. Which key does Sam encrypt it with?
- [ ] Sam's private key
- [ ] Sam's public key
- [x] Priya's public key
- [ ] Priya's private key
::: solution
Anyone may use Priya's **public** key, and only Priya's **private** key can decrypt what it locks — so only Priya can read the message. Sam's keys play no part in keeping it secret. (Encrypting with a *private* key is the idea behind signatures, below: it proves who sent something, but anyone with the public key can undo it, so it hides nothing.)
:::
:::

## Hash functions

The next tool is not encryption at all, although it is often confused with it.

::: definition Cryptographic hash function {#def-hash}
A **hash function** turns an input of any length into a short fixed-length output, the **hash** or **digest**. A **cryptographic** hash function such as SHA-256 (with a $256$-bit output) also has these properties:

- **deterministic**: the same input always gives the same hash;
- **avalanche**: changing the input slightly changes about half of the output bits, unpredictably;
- **one-way** (preimage resistant): given a hash, it is infeasible to find an input that produces it;
- **collision resistant**: it is infeasible to find two different inputs with the same hash.
:::

```python
import hashlib

for text in ["Meet at the park at 4pm", "Meet at the park at 5pm", "meet at the park at 4pm"]:
    digest = hashlib.sha256(text.encode("utf-8")).hexdigest()
    print(digest[:32], "...", text)
print(len(hashlib.sha256(b"x" * 1_000_000).hexdigest()) * 4, "bits, even for a million-byte input")
```

Output (the first $32$ of the $64$ hexadecimal digits of each hash):

```text
3ca5763d67dd2a4903e143b4a370e695 ... Meet at the park at 4pm
0848bd2c1f4594482b69b0bc3ae72265 ... Meet at the park at 5pm
7a0a48b9ef0750e842b82a18f2958124 ... meet at the park at 4pm
256 bits, even for a million-byte input
```

One changed character gives a completely different hash. Uses include:

- **Integrity checks.** A download site publishes the SHA-256 hash of a file; after downloading, you compute the hash yourself and compare. BitTorrent checks every piece this way ([[networks-advanced/client-server-and-peer-to-peer]]).
- **Storing passwords.** A website should never store your password, only a hash of it (made deliberately slow, and with a random **salt** added for each user — see [[networks-advanced/network-security]]). When you sign in, it hashes what you typed and compares.
- **Digital signatures**, next.

::: warning Hashing is not encryption
Encryption is designed to be **reversed** by someone with the key; a hash is designed so that **nobody** can reverse it — there is no key. "The passwords are encrypted" and "the passwords are hashed" are very different claims: encrypted passwords can be decrypted by anyone who steals the key, while properly hashed passwords cannot be turned back into passwords at all, only guessed one at a time.
:::

## Digital signatures

Encryption keeps a message secret. Often we need something different: to know **who** sent a message and that **nobody has changed it**. A software update, for example, is not secret, but your computer must be sure it really comes from the company that made the software.

::: definition Digital signature {#def-signature}
A **digital signature** is a value computed from a message and the signer's **private key**, which anyone can check using the signer's **public key**. A valid signature shows that the message was signed by the holder of the private key (**authentication**), that it has not been changed since (**integrity**), and that the signer cannot later deny signing it (**non-repudiation**). With RSA: to sign, compute the hash $h$ of the message and $s = h^d \bmod n$; to verify, check that $s^e \bmod n$ equals the hash of the message received.
:::

The keys are used the opposite way round from encryption: the private key **creates** the signature, so only its owner can sign; the public key **checks** it, so everyone can verify.

```python
import hashlib

n, e, d = 247, 5, 173              # the toy key pair from before; d is the signer's secret

def toy_hash(text):
    """SHA-256 of the text, reduced to a number smaller than n (only because n is tiny)."""
    return int(hashlib.sha256(text.encode("utf-8")).hexdigest(), 16) % n

def sign(text):
    return pow(toy_hash(text), d, n)              # uses the PRIVATE key

def verify(text, signature):
    return pow(signature, e, n) == toy_hash(text)  # uses the PUBLIC key

message = "Pay the canteen 20 pounds"
s = sign(message)
print("hash:", toy_hash(message), " signature:", s)
print("genuine message verifies:", verify(message, s))
print("altered message verifies:", verify("Pay the canteen 90 pounds", s))
```

Output:

```text
hash: 211  signature: 243
genuine message verifies: True
altered message verifies: False
```

Changing "20" to "90" changes the hash, so the old signature no longer matches. Forging a signature for the new message would need $d$. (With our tiny $n$ the hash is squeezed into $247$ values, so by chance about one altered message in $247$ would still match; real signatures use the full $256$-bit hash and $2048$-bit keys, where that chance is negligible.)

## Certificates and TLS

Public keys solve the key-sharing problem, but they create a new one: **whose** public key is this? If an attacker sitting between you and your bank — a **man-in-the-middle** — can replace the bank's public key with her own as it travels to you, you will encrypt your messages to her. She decrypts them, reads them, re-encrypts them with the bank's real key and passes them on, and neither side notices. Diffie–Hellman on its own has the same weakness: you agree a key perfectly — with the attacker.

::: definition Certificate and certificate authority {#def-certificate}
A **digital certificate** is a small document that states a domain name (such as `www.example.org`) and its owner's **public key**, with dates of validity, all **signed** by a **certificate authority** (CA) — an organisation that checks that whoever asked for the certificate really controls that domain. Browsers and operating systems come with a built-in list of trusted **root** CAs and their public keys. A certificate is trusted if it is signed by a trusted CA, or by an intermediate CA whose own certificate leads, by a **chain of signatures**, back to a trusted root.
:::

Now the man-in-the-middle fails. She can send you her own public key, but she cannot produce a CA's signature on a certificate saying that her key belongs to your bank's domain, because she does not have the CA's private key. Your browser checks the chain of signatures and the domain name, and refuses the connection — that is the full-page warning browsers show for a certificate error.

**TLS** (Transport Layer Security) is the protocol that combines all of these tools. It sits between TCP and the application: HTTPS is HTTP over TLS, and email, messaging and many other protocols use it too.

::: algorithm The TLS 1.3 handshake, simplified {#alg-tls}
```text
1. Client → Server: "Hello": the cipher suites I support, a random number,
                     and my Diffie–Hellman public value (key share).
2. Server → Client: "Hello": the cipher suite chosen, a random number,
                     and the server's Diffie–Hellman public value.
   Both sides now compute the same shared secret, and derive symmetric keys from it.
   Everything from here on is encrypted.
3. Server → Client: its certificate (chain);
                     a signature, made with the certificate's private key,
                     over all the handshake messages so far;
                     a "Finished" check value.
4. Client:           checks the certificate chain up to a trusted root and the domain name,
                     checks the signature with the certificate's public key,
                     sends its own "Finished".
5. Both:             send application data (the HTTP requests and responses),
                     encrypted and integrity-protected with a fast symmetric cipher such as AES.
```
:::

Each tool does one job. **Diffie–Hellman** agrees a fresh secret over the public network. The **certificate** says which public key belongs to the domain, vouched for by a CA. The **signature** over the handshake proves that the server holds that certificate's private key, and that nobody has tampered with the messages — so the Diffie–Hellman values really came from the genuine server, defeating the man-in-the-middle. **Symmetric encryption** then carries the data quickly, with a built-in integrity check on every record. Because the Diffie–Hellman secrets are thrown away after each connection, recording today's traffic and stealing the server's private key next year still does not reveal today's messages: a property called **forward secrecy**.

::: example What does an eavesdropper learn? {#ex-eavesdropper}
A student visits `https://www.example.org/results?id=4471` on café Wi-Fi. Someone else in the café records every packet. What can the eavesdropper learn, and what not?
::: solution
**Can learn:** the student's device and the server's IP address (from IP headers); that the port is $443$; the domain name `www.example.org` (from the DNS lookup if it is unencrypted, and in most connections from the name the client sends at the start of TLS so that the server can choose the right certificate); when the connection happened and roughly how much data flowed each way.

**Cannot learn:** the path `/results`, the query `id=4471`, any cookies or headers, the page content or anything typed into forms — all of that is inside the encrypted TLS records. Nor can the eavesdropper change any of it without detection.
:::
:::

::: history
Ciphers are ancient, but for most of history every one of them depended on sharing a key in advance. In 1976 Whitfield Diffie and Martin Hellman published "New Directions in Cryptography", describing the key exchange in this chapter and the idea of public-key cryptography. In 1977 Ron Rivest, Adi Shamir and Leonard Adleman at MIT found a practical way to do public-key encryption and signatures: RSA. In 1997 the British government revealed that its codebreaking agency GCHQ had discovered both ideas earlier and kept them secret: James Ellis described the possibility of "non-secret encryption" in 1970, Clifford Cocks found a scheme equivalent to RSA in 1973, and Malcolm Williamson found the equivalent of Diffie–Hellman in 1974. On the symmetric side, the US standard DES (1977), with its $56$-bit key, was eventually broken by brute force and replaced by AES, chosen in an open international competition; the winning design, Rijndael, by the Belgian cryptographers Joan Daemen and Vincent Rijmen, became the standard in 2001.
:::

## Where this leads

These tools appear throughout [[networks-advanced/network-security]]: TLS defends against interception, certificates against impersonation, and salted hashes protect stored passwords. One caution for the future: a large enough **quantum computer** could factor big numbers and solve discrete logarithms efficiently, breaking RSA and Diffie–Hellman, so new "post-quantum" public-key methods based on different hard problems are already being rolled out alongside them. The mathematics behind all of this — modular arithmetic, Euler's theorem, why the hard problems are hard — is developed at university level in [Computer Science Atlas: public-key cryptography](/a/cs/lesson.php?c=cryptography&l=public-key) and [Computer Science Atlas: digital signatures](/a/cs/lesson.php?c=cryptography&l=signatures).

::: summary
- **Symmetric** encryption uses one shared secret key to encrypt and decrypt (AES); it is fast, but the key must be shared first: the **key exchange problem**. Security must rest on the key, not on keeping the algorithm secret, and keys must be long enough to defeat brute force ($128$ bits or more).
- **Diffie–Hellman**: Alice sends $g^a \bmod p$, Bob sends $g^b \bmod p$, both compute $g^{ab} \bmod p$; an eavesdropper would have to solve the discrete logarithm problem.
- **Public-key** (asymmetric) encryption: encrypt with the receiver's **public** key, decrypt with their **private** key. **RSA**: $n = pq$, $ed \bmod (p-1)(q-1) = 1$, $c = m^e \bmod n$, $m = c^d \bmod n$; its security rests on the difficulty of factoring $n$. In practice it is combined with symmetric encryption (**hybrid** encryption).
- A **cryptographic hash** (SHA-256) is a fixed-size, one-way, collision-resistant fingerprint; it is not encryption. Uses: integrity checks, password storage, signatures.
- A **digital signature** is made with the signer's **private** key and checked with their **public** key; it gives authentication, integrity and non-repudiation.
- A **certificate** binds a domain name to a public key, signed by a **certificate authority**. **TLS** uses Diffie–Hellman to agree keys, certificates and signatures to authenticate the server, and symmetric encryption for the data.
:::

## Exercises

::: exercise Keys for a class {level=1 check="435"}
Each pair of students in a class of $30$ wants its own symmetric key so that they can message privately. How many keys are needed? (Enter the number.) How many key pairs would be needed with public-key encryption?
::: solution
Every pair needs a key: $\binom{30}{2} = \dfrac{30 \times 29}{2} = 435$ keys, each of which must somehow be shared secretly. With public-key encryption each student needs only one key pair — $30$ pairs — and the $30$ public keys can be published openly.
:::
:::

::: exercise Which key? {level=1}
Alex wants to (a) send Bea a secret message; (b) publish a homework answer sheet so that everyone can check it really came from Alex. In each case, which key is used to create the ciphertext or signature, and which to decrypt or verify?
::: solution
(a) Encrypt with **Bea's public key**; Bea decrypts with **Bea's private key**. (b) Sign with **Alex's private key**; anyone verifies with **Alex's public key**. The sheet itself is not secret, so it need not be encrypted at all.
:::
:::

::: exercise Hash or encryption? {level=1}
For each situation, say whether hashing or encryption is the right tool, and why: (a) a website storing users' passwords; (b) a laptop protecting the files on its disk in case it is stolen; (c) checking that a downloaded installer is the genuine file; (d) sending a private message.
::: solution
(a) **Hashing** (salted and slow): the website only needs to check a typed password against what it stored, never to recover the password, so a one-way function is right — and a stolen database then reveals no passwords directly. (b) **Encryption**: the owner needs the files back, so the transformation must be reversible with a key (the key protected by the owner's password). (c) **Hashing**: compare the hash of the file you received with the one published by the maker (better still, check the maker's digital signature, which also proves who published it). (d) **Encryption**, so that the receiver can read it but nobody else can.
:::
:::

::: exercise Diffie–Hellman by hand {level=2 check="13"}
With the public values $p = 23$ and $g = 5$, Alice chooses $a = 9$ and Bob chooses $b = 4$. Find the numbers they send and the shared key. (Use the list of powers of $5$ in the figure. Enter the shared key.)
::: solution
From the list of powers of $5 \bmod 23$ ($5, 2, 10, 4, 20, 8, 17, 16, 11, 9, \dots$): Alice sends $A = 5^9 \bmod 23 = 11$ and Bob sends $B = 5^4 \bmod 23 = 4$.

Alice computes $B^a = 4^9 \bmod 23$. Since $4 = 5^4$, this is $5^{36} = 5^{22} \cdot 5^{14} \equiv 5^{14}$ (because $5^{22} \equiv 1$), and the $14$th power in the list is $13$. Bob computes $A^b = 11^4 \bmod 23 = (5^9)^4 = 5^{36} \equiv 13$ in the same way. The shared key is $13$. Check in Python: `pow(4, 9, 23)` and `pow(11, 4, 23)` both give `13`.
:::
:::

::: exercise RSA by hand {level=2 check="27"}
Make an RSA key pair from $p = 5$, $q = 11$ and $e = 3$. Find $n$, $\varphi$ and $d$; then encrypt the message $m = 9$ and decrypt the result. (Enter $d$.)
::: solution
$n = 5 \times 11 = 55$; $\varphi = 4 \times 10 = 40$. We need $3d \bmod 40 = 1$: $3 \times 27 = 81 = 2 \times 40 + 1$, so $d = 27$.

Encrypt: $c = 9^3 \bmod 55 = 729 \bmod 55$. $55 \times 13 = 715$, so $c = 14$.

Decrypt: $14^{27} \bmod 55 = 9$, which `pow(14, 27, 55)` confirms. The message is recovered.
:::
:::

::: exercise Find the bug {level=2}
A student's RSA program prints `decrypted: 1` instead of `decrypted: 42`. The only change from the chapter's program is one line:

```python
d = pow(e, -1, n)
```

Explain the mistake and why it breaks decryption.
::: solution
The private exponent must be the inverse of $e$ modulo $\varphi = (p-1)(q-1) = 216$, not modulo $n = 247$. `pow(5, -1, 247)` is $99$ (since $5 \times 99 = 495 = 2 \times 247 + 1$), but $5 \times 99 = 495 = 2 \times 216 + 63$, so $ed \bmod \varphi = 63 \ne 1$. The proof of [[#thm-rsa]] needs $ed = 1 + k\varphi$; with the wrong $d$, $(m^e)^d$ is not $m$, and here it happens to come out as $1$. The fix is `d = pow(e, -1, phi)`, giving $d = 173$. (The mistake is also a clue to why $\varphi$ must stay secret: anyone who knows it can compute $d$.)
:::
:::

::: exercise The man in the middle {level=3}
(a) Explain, step by step, how an attacker who can intercept and change all messages between Alice and Bob can read their conversation if they use Diffie–Hellman with no certificates or signatures. (b) Explain exactly which step of the TLS handshake in [[#alg-tls]] stops this attack, and why the attacker cannot get round it.
::: solution
(a) Mallory, in the middle, picks her own secrets $m_1$ and $m_2$. When Alice sends $A = g^a$, Mallory keeps it and sends Bob $M_1 = g^{m_1}$ instead. When Bob sends $B = g^b$, Mallory keeps it and sends Alice $M_2 = g^{m_2}$. Alice computes the key $M_2^{a} = g^{a m_2}$, which Mallory also computes as $A^{m_2}$; Bob computes $M_1^{b} = g^{b m_1}$, which Mallory computes as $B^{m_1}$. Alice and Bob each share a key — with Mallory. Every message Alice sends, Mallory decrypts with one key, reads (or changes), re-encrypts with the other key and forwards to Bob, and vice versa. The exchange looks normal to both.

(b) Step 3: the server sends its **certificate** and a **signature over the handshake messages**, including the Diffie–Hellman values that both sides saw, made with the private key matching the certificate. In the attack, the client saw Mallory's value $M_2$, not the server's. To make a valid signature over a handshake containing $M_2$, Mallory needs the private key of the certificate for the real domain, which only the server has. If she presents a certificate for her own key instead, it either names the wrong domain or is not signed by a CA the browser trusts, so step 4 fails and the browser shows a warning. She cannot create a CA signature either, because she lacks the CA's private key.
:::
:::

::: exercise Longer keys {level=3}
(a) An attacker can test $10^{15}$ keys per second. Show that doubling a key's length from $64$ to $128$ bits does far more than double the time needed to try every key: compute both times. (b) Explain why the time to break RSA does **not** grow in the same way with key length, and why RSA keys are therefore much longer ($2048$ bits) than AES keys ($128$ bits) for similar security.
::: solution
(a) $2^{64} / 10^{15} \approx 1.8 \times 10^4$ seconds $\approx 5$ hours. $2^{128} / 10^{15} \approx 3.4 \times 10^{23}$ seconds $\approx 1.1 \times 10^{16}$ years. Doubling the length **squares** the number of keys ($2^{128} = (2^{64})^2$), so the time is multiplied by $2^{64} \approx 1.8 \times 10^{19}$, not by $2$.

(b) For a good symmetric cipher the best attack is brute force, so the time grows like $2^k$ for a $k$-bit key. RSA's private key is not found by trying keys but by **factoring** $n$, and factoring algorithms are much cleverer than trying every possible divisor: the time they need grows far more slowly than $2^k$ as the number of bits $k$ of $n$ increases. To push factoring out of reach, $n$ must be very long; a $2048$-bit RSA key is usually reckoned to give security roughly comparable to a $112$-bit symmetric key, and $3072$ bits to match $128$ bits. (Elliptic-curve keys of about $256$ bits give $128$-bit security, which is one reason they are now preferred.)
:::
:::

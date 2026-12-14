In class, you pass a note to a friend three desks away. It goes through four other people's hands on the way, and any of them could open it and read it. You could fold it tighter, or write "PRIVATE" on the outside, but that would not stop anyone curious. What you really want is a note that *anyone* can hold but only your friend can **read**.

That is exactly the situation of data on a network. In [[networks-and-security/threats]] we saw that packets cross many routers and radio links, and that anyone who controls one of them, or receives the Wi-Fi signal, could read an unprotected message — the threat called **interception**. We cannot stop packets passing through other people's equipment; that is how the internet works. What we can do is make the packets unreadable to everyone except the intended receiver. That is **encryption**, and it was the answer to interception in the table of defences in [[networks-and-security/defences]].

In this chapter we start with ciphers that are thousands of years old and that you can work with a pencil: the **Caesar cipher**, the **substitution cipher** and a cipher with a keyword. They are fun puzzles, and breaking them teaches the two big ideas of code-breaking: **trying every key**, and **frequency analysis**. Then we see what modern encryption does differently, and finish with the clever idea that lets your browser agree a secret key with a website it has never met. If you wrote a Caesar cipher in [[python-2/string-processing]], you already have the main program; this chapter is about why it is weak, and what strong encryption needs instead.

## The language of secret messages {#sec-words}

::: definition Encryption, plaintext, ciphertext and key {#def-encryption}
**Encryption** turns a readable message, the **plaintext**, into an unreadable one, the **ciphertext**, using a method called a **cipher** and a secret value called the **key**. **Decryption** turns the ciphertext back into the plaintext, and needs the right key.
:::

The cipher is the *method*; the key is the *secret setting* of the method. A door lock is a good picture: everyone knows how locks work and anyone can buy the same model, but your door is only opened by your key.

::: warning Puzzles, not protection
The ciphers in the first half of this chapter can be broken in seconds, as you will see — by hand, never mind by a computer. Use them for puzzles, treasure hunts and learning, **never** to protect anything that matters. Real programs protect data with modern ciphers provided by well-tested, widely used libraries, written and checked by experts; making up your own encryption for real use is a well-known mistake, even for professionals.
:::

## The Caesar cipher {#sec-caesar}

::: algorithm Caesar cipher {#alg-caesar}
The key is a whole number $k$ from 1 to 25, the **shift**.

1. To **encrypt**, replace each letter by the letter $k$ places further on in the alphabet, wrapping round from Z back to A. Leave spaces and punctuation as they are.
2. To **decrypt**, shift each letter $k$ places **back**.

Numbering the letters A = 0, B = 1, …, Z = 25, a letter at position $p$ becomes the letter at position $(p + k) \bmod 26$, where $\bmod$ means "the remainder after dividing by 26".
:::

With shift 3, A becomes D, B becomes E, …, W becomes Z, and then X wraps round to A, Y to B and Z to C. The remainder after dividing by 26 does the wrapping: Z is 25, and $(25 + 3) \bmod 26 = 28 \bmod 26 = 2$, which is C. (Arithmetic that wraps round like a clock is called **modular arithmetic**.)

::: widget caesar
text: MEET AT THE GATE
shift: 3
mode: encrypt
title: The Caesar cipher wheel
caption: The outer ring is the plain alphabet and the inner ring the cipher alphabet, turned by the shift. Encrypt the message, then switch to decrypt with the same shift to get it back. Type your own message, and try shift 13: encrypting twice with shift 13 gives back the original. Why?
:::

::: example The Caesar cipher in Python {#ex-caesar}
Encrypt `MEET AT THE GATE` with shift 3 and decrypt it again.
::: solution
```python
def caesar(text, shift):
    result = ""
    for ch in text:
        if "A" <= ch <= "Z":
            position = ord(ch) - ord("A")
            new_position = (position + shift) % 26
            result = result + chr(new_position + ord("A"))
        else:
            result = result + ch
    return result

secret = caesar("MEET AT THE GATE", 3)
print(secret)
print(caesar(secret, -3))
print(caesar("SEE YOU AT LUNCH", 7))
```

Output:

```text
PHHW DW WKH JDWH
MEET AT THE GATE
ZLL FVB HA SBUJO
```

`ord(ch) - ord("A")` turns a capital letter into its position 0–25, `% 26` wraps round, and `chr(... + ord("A"))` turns the position back into a letter. Decrypting is encrypting with the negative shift: Python's `%` always gives an answer from 0 to 25, even for negative numbers, so `(0 - 3) % 26` is 23 and A goes back to X. Characters that are not capital letters — here spaces — are copied unchanged.
:::
:::

## Breaking Caesar: try every key {#sec-brute}

Suppose you intercept `ZLL FVB HA SBUJO` and do not know the shift. How many shifts could it be? Only **25** (a shift of 26 or 0 changes nothing). So try them all.

::: definition Brute-force attack {#def-brute}
A **brute-force attack** on a cipher tries **every possible key** until one gives a sensible plaintext. It always works in the end; the only question is how long it takes, which depends on the number of possible keys.
:::

::: example Trying all 25 shifts {#ex-brute}
Decrypt `ZLL FVB HA SBUJO` with every possible shift and find the message.
::: solution
```python
def caesar(text, shift):
    result = ""
    for ch in text:
        if "A" <= ch <= "Z":
            result = result + chr((ord(ch) - ord("A") + shift) % 26 + ord("A"))
        else:
            result = result + ch
    return result

secret = "ZLL FVB HA SBUJO"
for shift in range(1, 26):
    print(shift, caesar(secret, -shift))
```

Output:

```text
1 YKK EUA GZ RATIN
2 XJJ DTZ FY QZSHM
3 WII CSY EX PYRGL
4 VHH BRX DW OXQFK
5 UGG AQW CV NWPEJ
6 TFF ZPV BU MVODI
7 SEE YOU AT LUNCH
8 RDD XNT ZS KTMBG
9 QCC WMS YR JSLAF
10 PBB VLR XQ IRKZE
11 OAA UKQ WP HQJYD
12 NZZ TJP VO GPIXC
13 MYY SIO UN FOHWB
14 LXX RHN TM ENGVA
15 KWW QGM SL DMFUZ
16 JVV PFL RK CLETY
17 IUU OEK QJ BKDSX
18 HTT NDJ PI AJCRW
19 GSS MCI OH ZIBQV
20 FRR LBH NG YHAPU
21 EQQ KAG MF XGZOT
22 DPP JZF LE WFYNS
23 COO IYE KD VEXMR
24 BNN HXD JC UDWLQ
25 AMM GWC IB TCVKP
```

Only one line is English: shift **7** gives `SEE YOU AT LUNCH`. A person can spot it in a few seconds, and a computer could too, by checking which line contains common English words. With just 25 keys, the Caesar cipher offers no real protection at all.
:::
:::

The cipher wheel can do the same: here it starts with the list of all shifts already shown.

::: widget caesar
text: XLI QIIXMRK MW EX RSSR
shift: 1
mode: decrypt
brute: true
title: Brute force
caption: An intercepted message, decrypted with all 25 shifts at once. Find the one line that is English — that is the key. Then type a message of your own, encrypt it with any shift on the first wheel above, and paste the result here: the brute-force list breaks it immediately.
:::

::: quiz
Why can a Caesar cipher be broken by brute force so quickly?
- [ ] Because the shift is always 3
- [x] Because there are only 25 possible keys to try
- [ ] Because spaces are not encrypted
- [ ] Because computers can read any cipher
::: solution
There are only 25 useful shifts, so trying all of them takes seconds by hand. (Leaving spaces in does help a code-breaker too, by showing the word lengths, but even without spaces the 25 tries would find the message.) Computers cannot read every cipher: as we will see, a cipher with enough keys cannot be brute-forced in any reasonable time.
:::
:::

## More keys: the substitution cipher {#sec-substitution}

The obvious fix is to have far more keys. In a **substitution cipher**, the key is a whole **mixed-up alphabet**: each letter can be replaced by *any* other, not just one a fixed distance along. For example:

```text
plain:  ABCDEFGHIJKLMNOPQRSTUVWXYZ
cipher: QWERTYUIOPASDFGHJKLZXCVBNM
```

With this key, `MEET` becomes `DTTZ`. How many keys are there now?

::: theorem Keys of a substitution cipher {#thm-substitution}
The number of possible keys of a substitution cipher on 26 letters is
$$
26! = 26 \times 25 \times 24 \times \dots \times 2 \times 1 \approx 4 \times 10^{26}.
$$
:::

::: proof
A key says which cipher letter replaces A, which replaces B, and so on, and no two plain letters may share a cipher letter (or decryption would be impossible). There are 26 choices for A's replacement. Whichever is chosen, 25 letters are left for B, then 24 for C, and so on, down to 1 for Z. Multiplying the choices gives $26 \times 25 \times \dots \times 1$, written $26!$ ("26 factorial"). Python's `math.factorial(26)` gives 403,291,461,126,605,635,584,000,000, which is about $4 \times 10^{26}$. (Strictly, one of these keys leaves every letter unchanged, but one key out of $4 \times 10^{26}$ makes no difference.)
:::

A computer trying a billion keys a second would need about **13 billion years** to try them all — roughly the age of the universe. Brute force is hopeless. So is the substitution cipher secure? No! It was broken more than a thousand years ago, by a completely different method.

## Breaking ciphers by counting letters {#sec-frequency}

In English, letters are not used equally often. **E** is the most common letter in most English texts, followed by T, A, O, I, N, S and H; letters such as J, Q, X and Z are rare. A simple cipher replaces every E with the same cipher letter every time, so that cipher letter will be the most common one in the ciphertext. The disguise changes the letters but not their **frequencies**.

::: definition Frequency analysis {#def-frequency}
**Frequency analysis** breaks a cipher by counting how often each symbol appears in the ciphertext and matching the most common symbols with the most common letters of the language (E, T, A, O, … in English), then using common words and patterns to fill in the rest.
:::

::: example Breaking a Caesar cipher by counting {#ex-frequency}
This message was encrypted with a Caesar cipher whose shift we do not know:

`DRO DBOKCEBO SC RSNNOX EXNOB DRO DRSBN DBOO LOCSNO DRO YVN QBOOX QKDO. WOOD WO DROBO KD COFOX.`

Find the most common letter, assume it stands for E, work out the shift and decrypt — without trying every key.
::: solution
```python
secret = "DRO DBOKCEBO SC RSNNOX EXNOB DRO DRSBN DBOO LOCSNO DRO YVN QBOOX QKDO. WOOD WO DROBO KD COFOX."
counts = {}
for ch in secret:
    if "A" <= ch <= "Z":
        counts[ch] = counts.get(ch, 0) + 1
most = max(counts, key=counts.get)
print("most common letter:", most, "appears", counts[most], "times")
shift = (ord(most) - ord("E")) % 26
print("if it stands for E, the shift is", shift)
plain = ""
for ch in secret:
    if "A" <= ch <= "Z":
        plain = plain + chr((ord(ch) - ord("A") - shift) % 26 + ord("A"))
    else:
        plain = plain + ch
print(plain)
```

Output:

```text
most common letter: O appears 21 times
if it stands for E, the shift is 10
THE TREASURE IS HIDDEN UNDER THE THIRD TREE BESIDE THE OLD GREEN GATE. MEET ME THERE AT SEVEN.
```

`counts.get(ch, 0)` gives the count so far, or 0 for a letter not seen yet. `max(counts, key=counts.get)` finds the key of the dictionary with the largest count. O appears 21 times, far more than any other letter; O is 10 places after E, so the shift is 10, and decrypting with it gives English straight away.

For a **substitution** cipher, counting gives a good guess for E and T, and then patterns finish the job: a one-letter word is A or I, a common three-letter word is probably THE (and its middle letter is H), a doubled letter is often EE, LL, SS or OO. It is like a crossword: each letter found makes the next easier. With a few sentences of ciphertext, a patient person can break it by hand.
:::
:::

Step through the counting part on a short ciphertext and watch the dictionary grow.

::: widget tracer
code: secret = "PHHW PH" | counts = {} | for ch in secret: |     if ch != " ": |         counts[ch] = counts.get(ch, 0) + 1 | print(counts)
vars: ch; counts
caption: Counting letters with a dictionary. Each letter is a key and its count the value; `counts.get(ch, 0)` is 0 the first time a letter is seen. H ends up most common: in this tiny message, `PHHW PH` (MEET ME with shift 3), H stands for E. With longer messages the counts become much more reliable.
:::

::: warning "Nobody will ever work out my secret method"
Many people who invent a cipher think it is safe because nobody else knows how it works. History says otherwise: methods leak, are guessed or are worked out from the ciphertext, and a cipher that is only safe while its method is secret is broken for ever the moment the method is known. In the nineteenth century the cryptographer Auguste Kerckhoffs set out the principle that modern cryptography follows: **a cipher should stay secure even if everything about it except the key is public.** That is why the ciphers that protect the web are published in full, studied by experts all over the world, and trusted precisely because nobody has found a way to break them.
:::

## Hiding the frequencies: more than one shift {#sec-vigenere}

Frequency analysis works because each plaintext letter is always replaced by the **same** cipher letter. A better idea is to change the shift from letter to letter, using a **keyword**: with the keyword `KEY`, the first letter is shifted by K (10), the second by E (4), the third by Y (24), then K again, and so on. This is called the **Vigenère cipher**, after a sixteenth-century French writer, although it was described earlier by others.

::: example A keyword cipher {#ex-vigenere}
Encrypt `MEET ME AT NOON` with the keyword `KEY`, and decrypt it again.
::: solution
The variable `k` counts the letters encrypted so far, and `keyword[k % len(keyword)]` cycles through the keyword K, E, Y, K, E, Y, … ; `direction` is 1 to encrypt and −1 to decrypt.

```python
def vigenere(text, keyword, direction):
    result = ""
    k = 0
    for ch in text:
        if "A" <= ch <= "Z":
            shift = ord(keyword[k % len(keyword)]) - ord("A")
            new = (ord(ch) - ord("A") + direction * shift) % 26
            result = result + chr(new + ord("A"))
            k = k + 1
        else:
            result = result + ch
    return result

secret = vigenere("MEET ME AT NOON", "KEY", 1)
print(secret)
print(vigenere(secret, "KEY", -1))
```

Output:

```text
WICD QC KX LYSL
MEET ME AT NOON
```

Look at the three E's of the plaintext: they became I, C and C. And the two O's of NOON became Y and S. The same plaintext letter turns into different cipher letters, so simply counting letters no longer reveals E.
:::
:::

For about three hundred years the Vigenère cipher was called "the indecipherable cipher". But it has a weakness: the keyword **repeats**. If the keyword has 3 letters, then letters 1, 4, 7, … all use the same shift — they form a Caesar cipher on their own, which frequency analysis can break. In the nineteenth century code-breakers, including Charles Babbage and Friedrich Kasiski, found ways to work out the length of the keyword from repeated patterns in the ciphertext, and the cipher fell.

## What modern encryption does differently {#sec-modern}

Every cipher in this chapter has been broken. Modern ciphers, such as **AES**, which protects most of the data on the internet and on phones today, are built to avoid every weakness we have met:

- **An enormous number of keys.** A 128-bit key has $2^{128} \approx 3.4 \times 10^{38}$ possible values — nearly a million million times more than a substitution cipher. Brute force would take far longer than the age of the universe, even with every computer on Earth working together. (Many systems use 256-bit keys, which square that number.)
- **No patterns.** Modern ciphers work on blocks of bits rather than single letters, and mix every bit of the key and the plaintext together through many rounds, so that the ciphertext looks completely random. Changing a single bit of the plaintext or the key changes about half the bits of the ciphertext. There are no letter frequencies left to count.
- **Public methods.** Following Kerckhoffs's principle, AES was chosen in an open, worldwide competition (it was announced as a standard in 2001), and has been studied by cryptographers ever since. Only the key is secret.

All of these are **symmetric** ciphers: the same key encrypts and decrypts, so the sender and the receiver must both have it. And that raises the hardest problem of all.

::: definition Symmetric encryption and the key-sharing problem {#def-symmetric}
In **symmetric encryption** the same key is used to encrypt and to decrypt. The **key-sharing problem** is that sender and receiver must somehow agree on the key **before** they can communicate secretly — but if they could already send a secret safely, they would not need encryption.
:::

Your browser has never met your bank's server. Every message they exchange crosses the same networks as everyone else's. How can they agree on a key without an eavesdropper learning it?

### The padlock idea

Here is a way to send a locked box to someone you have never met, when every message is seen by others. Your friend sends you an **open padlock** that only they have the key to. Anyone can see the padlock on the way — it doesn't matter. You put your secret in a box, snap the padlock shut and send the box. Now nobody, not even you, can open it — except your friend, who has the only key.

This is the idea of **public-key cryptography**, published in 1976. Each website has a pair of keys: a **public key** that it gives to everyone, like the open padlock, and a **private key** that it never shares, like the padlock's key. Something locked with the public key can only be unlocked with the private key. The mathematics that makes such pairs possible — numbers that are easy to multiply but very hard to split apart — is the subject of [[networks-advanced/encryption-and-keys]].

::: example What happens when you connect with HTTPS {#ex-https}
In outline, how do your browser and a website use these ideas to protect a connection?
::: solution
1. The browser connects to the website, and the website sends its **public key**, inside a **certificate**: a document, checked by an organisation that browsers trust, saying "this public key really belongs to this domain". This stops a fake website from simply sending its own key.
2. The browser and the website use public-key methods to agree on a fresh, random **symmetric key** for this connection only. An eavesdropper sees every message of this conversation, but still cannot work out the key.
3. From then on, everything — the pages, your password, your card number — is encrypted with a fast **symmetric** cipher such as AES, using that key.
4. When the connection ends, the key is thrown away; next time, a new one is made.

Public-key methods are much slower than symmetric ones, so they are used only for step 2; the symmetric cipher does the bulk of the work. This combination is called **TLS**, and it is the "S" in HTTPS.
:::
:::

Remember the warning in [[networks-and-security/protocols-and-layers]]: all of this proves that the connection is private and that you are talking to the owner of that **domain**. It does not prove that the owner is honest — which is why checking the domain, as in [[networks-and-security/threats#ex-domain]], still matters.

::: quiz
Which **two** statements about modern encryption are true?
- [x] Its methods are published, and only the key is kept secret
- [ ] It is secure because nobody knows how it works
- [x] It has so many possible keys that trying them all is impossible in practice
- [ ] It uses the same shift for every letter, like Caesar
::: solution
Modern ciphers follow Kerckhoffs's principle — the methods are public and studied by experts, and only the key is secret — and their keys (128 bits or more) are far too many to brute-force. They work on bits, not letters, and leave no patterns such as letter frequencies.
:::
:::

::: history
Julius Caesar, according to the Roman historian Suetonius, wrote private letters with each letter replaced by the one three places later in the alphabet. Substitution ciphers like his were used for centuries, until the ninth century, when the scholar **al-Kindi**, working in Baghdad, wrote a manuscript on deciphering secret messages. It contains the earliest known description of **frequency analysis**: count the letters of the ciphertext, compare with the letter frequencies of the language, and match them up. From then on, any cipher that replaced each letter with the same symbol every time could be broken. The contest between code-makers and code-breakers continued — through the Vigenère cipher, to the Enigma machines of the Second World War, broken by Polish and then British code-breakers at Bletchley Park — until the published, key-based ciphers and public-key cryptography of the 1970s.
:::

## Where this leads {#sec-leads}

[[networks-advanced/encryption-and-keys]] explains the mathematics behind public keys with small numbers you can check by hand — the Diffie–Hellman key exchange and RSA — together with hash functions, digital signatures and certificates, and how TLS fits them together. [[networks-advanced/network-security]] shows how encryption protects networks against interception and tampering. The arithmetic of wrapping round, $(p + k) \bmod 26$, is modular arithmetic, which turns up all over computing, from hash tables ([[data-structures/hash-tables]]) to the checksums that detect errors in data.

::: summary
- **Encryption** turns **plaintext** into **ciphertext** using a **cipher** (the method) and a **key** (the secret); **decryption** needs the key.
- The **Caesar cipher** shifts every letter by $k$: position $p$ becomes $(p + k) \bmod 26$. With only 25 keys, a **brute-force** attack breaks it at once.
- A **substitution cipher** has $26! \approx 4 \times 10^{26}$ keys, too many to brute-force, but **frequency analysis** breaks it: E, T, A, O are the most common English letters, and the disguise does not change frequencies.
- A **keyword (Vigenère) cipher** uses changing shifts to hide frequencies, but its repeating keyword lets it be broken too.
- **Kerckhoffs's principle**: security must depend only on the key, not on keeping the method secret. Never use home-made ciphers for real; use well-tested libraries.
- Modern ciphers like **AES** have $2^{128}$ or more keys and leave no patterns. They are **symmetric**, so keys must be shared; **public-key cryptography** (the open-padlock idea) solves that, and HTTPS combines both.
:::

## Exercises

::: exercise Encrypt by hand {level=1}
Encrypt `CAT` with a Caesar shift of 3. Then encrypt `ZEBRA CROSSING` with the same shift.
::: solution
C → F, A → D, T → W: **`FDW`**. For the second, remember to wrap round: Z → C, E → H, B → E, R → U, A → D, … giving **`CHEUD FURVVLQJ`**. You can check both on the cipher wheel or with `caesar` from [[#ex-caesar]].
:::
:::

::: exercise Decrypt by hand {level=1}
Decrypt `KHOOR` given that it was encrypted with a Caesar shift of 3.
::: solution
Shift each letter 3 places back: K → H, H → E, O → L, O → L, R → O, giving **`HELLO`**.
:::
:::

::: exercise How many keys? {level=1 check="25"}
How many different shifts are worth trying when breaking a Caesar cipher on the 26-letter alphabet? (Enter the number.)
::: solution
**25**: the shifts 1 to 25. A shift of 0 (or 26) leaves the message unchanged, and a shift of 27 is the same as a shift of 1.
:::
:::

::: exercise Break it {level=2}
Use brute force — the brute-force wheel above, or the program in [[#ex-brute]] — to decrypt `XLI QIIXMRK MW EX RSSR`. What was the shift?
::: solution
The shift was **4**: the message is `THE MEETING IS AT NOON`. In the brute-force list, it is the only line that reads as English.
:::
:::

::: exercise Count the letters {level=2 check="3"}
What does this program print? How many times does the most common letter appear? (Enter that number.)

```python
secret = "PHHW PH"
counts = {}
for ch in secret:
    if ch != " ":
        counts[ch] = counts.get(ch, 0) + 1
print(counts)
```
::: solution
```text
{'P': 2, 'H': 3, 'W': 1}
```

The most common letter is H, which appears **3** times. `PHHW PH` is `MEET ME` with shift 3, so H stands for E — frequency analysis works even on this tiny message, although with so few letters it would often fail.
:::
:::

::: exercise Fix the wrap-around {level=2}
This version of the Caesar cipher prints `]HEUD FURVVLQJ` for `ZEBRA CROSSING` with shift 3. Explain the bug and fix it.

```python
def caesar(text, shift):
    result = ""
    for ch in text:
        if "A" <= ch <= "Z":
            result = result + chr(ord(ch) + shift)
        else:
            result = result + ch
    return result

print(caesar("ZEBRA CROSSING", 3))
```
::: solution
`chr(ord(ch) + shift)` just moves 3 places along the table of character codes. For A to W that lands on another capital letter, but Z (code 90) becomes code 93, which is `]`. The program needs to wrap round: work with the position 0–25, take the remainder after dividing by 26, and turn it back into a letter.

```python
def caesar(text, shift):
    result = ""
    for ch in text:
        if "A" <= ch <= "Z":
            result = result + chr((ord(ch) - ord("A") + shift) % 26 + ord("A"))
        else:
            result = result + ch
    return result

print(caesar("ZEBRA CROSSING", 3))
```

```text
CHEUD FURVVLQJ
```

Testing with letters near the end of the alphabet — the edge case — is how bugs like this are caught.
:::
:::

::: exercise Digits in 26! {level=3 check="27"}
Use Python to find $26!$ and the number of digits it has. Compare it with $2^{128}$, the number of keys of a 128-bit cipher: which is bigger, and roughly how many times? (Enter the number of digits of $26!$.)
::: solution
```python
import math
f = math.factorial(26)
print(f, len(str(f)))
print(2 ** 128, len(str(2 ** 128)))
print(2 ** 128 // f)
```

```text
403291461126605635584000000 27
340282366920938463463374607431768211456 39
843762885458
```

$26!$ has **27** digits; $2^{128}$ has 39, and is about 840 thousand million times bigger. But remember the lesson of this chapter: the number of keys is not the whole story. The substitution cipher has plenty of keys and is still broken easily, by frequency analysis. A strong cipher needs a huge number of keys **and** no patterns.
:::
:::

::: exercise Decrypt a keyword cipher {level=3}
A friend sends you `DFLRI GQEEYV`, encrypted with the keyword cipher of [[#ex-vigenere]] and the keyword `CODE`. Decrypt it with the program. Then explain why sending the keyword in the same message as the ciphertext would make the cipher useless.
::: solution
Using `vigenere` from [[#ex-vigenere]]:

```python
print(vigenere("DFLRI GQEEYV", "CODE", -1))
```

```text
BRING SNACKS
```

The keyword is the **key**. By Kerckhoffs's principle we assume that anyone who intercepts the message knows the method; if the key travels with it, they can decrypt it exactly as the receiver does. The key must reach the receiver some other, safe way — which is the key-sharing problem, and the reason public-key cryptography was such an important discovery.
:::
:::

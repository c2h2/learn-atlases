Zara wants to pass a note to her best friend across the classroom. But notes get dropped, and notes get read by the wrong people. So instead of writing MEET AT THE GATE, she writes:

```text
PHHW DW WKH JDWH
```

Anyone who picks it up sees nonsense. But her friend knows the trick: move every letter **three places back** in the alphabet. P goes back to M, H goes back to E, and the message appears. Zara has used one of the oldest tricks for keeping a message secret. It is more than two thousand years old, and it is named after a Roman general.

In this chapter we learn to make and break this kind of secret code. It is a puzzle, and a good one. But we will also find out why it is **not** safe for real secrets, and how the computers that protect bank cards and messages do much better.

## Codes and ciphers {#sec-codes}

We have already met lots of ways of turning letters into something else: Leo's A = 1, B = 2 code, ASCII numbers, bits. Those are not secret: their whole point is that everyone knows them. Secret writing is different. The message is changed so that only the right person can change it back.

::: definition Encrypt, decrypt and key {#def-encrypt}
To **encrypt** a message is to change it so that people who are not meant to read it cannot understand it. The changed message is called the **ciphertext**; the original is the **plaintext**. To **decrypt** is to turn the ciphertext back into the plaintext. A method for encrypting is called a **cipher**, and the secret piece of information needed to decrypt is the **key**.
:::

You will also hear people call any kind of secret writing a "code", and that is fine in everyday talk. But **Morse code** and **ASCII** are codes that are not secret at all: they just turn letters into signals or numbers that everyone can look up. A **cipher** is meant to keep a secret, and it needs a key.

## The Caesar cipher {#sec-caesar}

Zara's method is called the **Caesar cipher**. Every letter is moved the same number of places along the alphabet. That number is the **shift**, and it is the key.

::: algorithm Caesar cipher {#alg-caesar}
To **encrypt** with a shift of $k$:

1. Take the first letter of the message.
2. Count $k$ places **forward** along the alphabet. If you go past Z, carry on from A.
3. Write down the letter you land on.
4. Do the same for every other letter. Leave spaces and punctuation as they are.

To **decrypt**, do the same but count $k$ places **backward** (going back past A carries on from Z).
:::

It helps to write the alphabet with the shifted alphabet underneath. For a shift of 3:

| plain | A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| cipher | D | E | F | G | H | I | J | K | L | M | N | O | P |

| plain | N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| cipher | Q | R | S | T | U | V | W | X | Y | Z | A | B | C |

To encrypt, find each letter in the **plain** row and write the letter under it. To decrypt, find each letter in the **cipher** row and write the letter above it.

::: example Encrypting CAT {#ex-cat}
Encrypt the word **CAT** with a shift of 3.

::: solution
- C: count three forward: D, E, **F**.
- A: B, C, **D**.
- T: U, V, **W**.

The ciphertext is **FDW**.
:::
:::

::: example Decrypting a message {#ex-khoor}
A friend sends **KHOOR** and tells you the shift is 3. What does it say?

::: solution
Count three places **back** for each letter (or find it in the cipher row of the table and read the letter above):

- K: J, I, **H**.
- H: G, F, **E**.
- O: N, M, **L**.
- O again: **L**.
- R: Q, P, **O**.

The message is **HELLO**.
:::
:::

Try it with the cipher wheel. The outer ring is the plain alphabet and the inner ring is the shifted one.

::: widget caesar
text: Meet me at noon
shift: 3
caption: With a shift of 3, every letter of the outer ring lines up with the letter three places later on the inner ring. Find M on the outer ring: which letter is under it? Type your own message, then change the shift and watch the ciphertext change. Switch to decrypt and type in a friend's secret message.
:::

## Going round the corner {#sec-wrap}

What happens at the end of the alphabet? There is nothing after Z, so we go back round to A, as if the alphabet were written round the edge of a clock. With a shift of 3, X becomes A, Y becomes B and Z becomes C.

::: example Wrapping round {#ex-zoo}
Encrypt **ZOO** with a shift of 3.

::: solution
- Z: count three forward. After Z comes A, then B, then **C**.
- O: P, Q, **R**.
- O again: **R**.

The ciphertext is **CRR**.
:::
:::

Here is the same idea with numbers. Give each letter a number from 0 to 25: A is 0, B is 1, … Z is 25. (This is a different numbering from ASCII; the cipher only needs the 26 letters.) Then a shift is just adding, on a clock with 26 numbers instead of 12.

::: widget modular
n: 26
mode: clock
a: 25
caption: A clock with 26 places, one for each letter: 0 is A, 1 is B, … 25 is Z. It starts at a = 25, which is Z, and adds b = 3, the shift. The pointer goes past the top, back to 0, and lands on 2, which is C. That is why Z becomes C. Move a to 7 (H) and see where a shift of 3 lands: 10, which is K.
:::

::: quiz
With a shift of 2, what does the letter Y become?
- [ ] W
- [ ] Z
- [x] A
- [ ] B
::: solution
Count two forward from Y: Z, then round the corner to **A**.
:::
:::

## How many keys are there? {#sec-keys}

With a shift of 26, every letter goes all the way round the alphabet and lands back on itself, so the "secret" message is the same as the plain one. A shift of 27 is the same as a shift of 1, a shift of 28 the same as 2, and so on. So the only useful shifts are 1, 2, 3, … 25.

::: theorem A Caesar cipher has only 25 keys {#thm-25-keys}
There are only **25** different Caesar ciphers, with shifts 1 to 25. And decrypting with a shift of $k$ is the same as **encrypting** with a shift of $26 - k$.
:::

::: proof
Shifting by 26 takes every letter all the way round the alphabet, back to where it started, so it changes nothing. That means any shift bigger than 25 does the same as a shift between 0 and 25, and a shift of 0 does nothing at all. That leaves 25 useful shifts.

Going $k$ places back is the same as going $26 - k$ places forward, because $k$ back and then $26$ forward ends up at the same letter as $26 - k$ forward, and $26$ forward is a full trip round. For example, 3 back from D is A, and 23 forward from D is also A.
:::

25 keys sounds like quite a lot. It isn't. Anyone who finds your message can try **every** shift, one after another, until words appear. This is called a **brute force** attack: no cleverness, just trying everything.

::: example Breaking a cipher by trying every shift {#ex-brute}
You find a note that says **XLI GEX**. You don't know the shift. What does it say?

::: solution
Try decrypting with shift 1, 2, 3, … and stop when it makes sense:

| shift | decrypted |
|---|---|
| 1 | WKH FDW |
| 2 | VJG ECV |
| 3 | UIF DBU |
| 4 | **THE CAT** |

With a shift of **4**, the note says **THE CAT**. We only needed four tries. Even if we had been unlucky and the shift had been 25, trying all 25 takes a person a few minutes and a computer far less than a second.
:::
:::

::: widget caesar
text: XLI GEX
shift: 4
mode: decrypt
brute: true
caption: The list shows the note XLI GEX decrypted with every one of the 25 shifts. Only one line makes sense. Type in a message encrypted with a shift you don't know (ask a friend to make one) and find its line in the list.
:::

There is a second way to break a Caesar cipher that works even without trying every shift. In English, the letter **E** is used far more than any other letter. So in a long ciphertext, the letter that appears most often is probably E in disguise. If the most common letter is H, then E was moved to H, which is a shift of 3. This is called **frequency analysis**: "frequency" means how often something happens.

::: warning A Caesar cipher does not keep a real secret
The Caesar cipher is a fun puzzle, but it is **not secure**. There are only 25 keys, so anyone can try them all, and the most common letters give the key away. Use it for games and notes, never for anything that really matters, such as a password or where you live.

Real secrets, like bank card numbers and private messages, are protected by **modern encryption**, which computers do for you. Its keys are huge numbers with so many possibilities that trying them all would take every computer in the world longer than the age of the universe. Those methods were designed by experts and tested by many people for years. Even professional programmers do not invent their own ciphers for real secrets: they use well-tested tools.
:::

::: history
The Roman writer **Suetonius** tells us that **Julius Caesar**, more than two thousand years ago, wrote secret letters by replacing each letter with the one **three** places further along the alphabet. That is why the shift cipher carries his name. For hundreds of years ciphers like it were hard to break, until about **1,200 years ago**, when the Arab scholar **al-Kindi**, working in Baghdad, wrote a book describing **frequency analysis**: count how often each symbol appears in the secret message and match the most common ones to the most common letters of the language. It is the oldest known description of the method, and it breaks the Caesar cipher in moments.
:::

## Try it yourself

**Make a cipher wheel.** Draw two circles on card, one a little smaller than the other. Divide the edge of each into 26 equal parts (a grown-up can help with a protractor: each part is a little under 14 degrees) and write the alphabet round both. Push a split pin through the middle of both circles so that the small one can turn. Turn the inner wheel to set the shift, and you are ready to send secret messages.

**Code breakers.** Each player writes a short sentence, encrypts it with a secret shift and swaps it with another player. Who can break the other's message first? Try it with long sentences too, and use frequency analysis: count the letters and look for the disguised E.

**Shift ladder.** Encrypt the same word with every shift from 1 to 25, one under the other. Look down each column of your ladder: what pattern do you see?

## Where this leads

The Caesar cipher works because letters are numbers that we can add to, as in [[binary-and-data/letters-as-numbers]]. When you are older, [[data-representation/characters-and-unicode]] writes a Caesar cipher as a Python program using the letters' ASCII codes. You will meet passwords and how to keep accounts safe in [[safe-online]], and [[networks-and-security]] and [[networks-advanced/encryption-and-keys]] explain the ideas behind the modern encryption that really does keep secrets.

::: summary
- To **encrypt** is to scramble a message so that only the right person can read it; to **decrypt** is to unscramble it. The secret needed to decrypt is the **key**.
- The **Caesar cipher** moves every letter the same number of places along the alphabet. The number (the **shift**) is the key.
- After Z we go round to A again, as on a clock with 26 places.
- To decrypt, shift backwards. Shifting back by $k$ is the same as shifting forward by $26 - k$.
- There are only **25** useful shifts, so trying them all (**brute force**) breaks the cipher quickly. Counting the most common letters (**frequency analysis**) breaks it too.
- The Caesar cipher is a puzzle, **not** a safe way to keep secrets. Real secrets are protected by modern, well-tested encryption.
:::

## Exercises

::: exercise A shift of 1 {level=1}
Encrypt the word **DOG** with a shift of 1.

::: solution
Each letter moves one place forward: D → E, O → P, G → H. The ciphertext is **EPH**.
:::
:::

::: exercise Something cold {level=1}
Decrypt **LFH**. The shift is 3.

::: solution
Count three places back for each letter: L → I, F → C, H → E. The message is **ICE**.
:::
:::

::: exercise Counting keys {level=1 check="25"}
How many useful shifts does a Caesar cipher have? (Enter the number.)

::: solution
**25**: shifts 1 to 25. A shift of 0 or 26 leaves every letter where it is, and bigger shifts repeat smaller ones.
:::
:::

::: exercise Round the corner {level=2}
Encrypt **YES** with a shift of 4.

::: solution
- Y: Z, A, B, **C** (we go round the corner after Z).
- E: F, G, H, **I**.
- S: T, U, V, **W**.

The ciphertext is **CIW**.
:::
:::

::: exercise Forward instead of back {level=2 check="16"}
A message was encrypted with a shift of 10. You can only count forwards on your cipher wheel. What forward shift decrypts it? (Enter the number.)

::: solution
Going back 10 is the same as going forward 26 − 10 = **16**. For example, encrypting S with shift 10 gives C, and C shifted forward by 16 is S again.
:::
:::

::: exercise Break it {level=2}
Break this message by trying shifts, starting with 1: **UIF TVO**.

::: solution
Shift 1 back: U → T, I → H, F → E, T → S, V → U, O → N. The message is **THE SUN**, with a shift of 1. We were lucky and the first try worked!
:::
:::

::: exercise The disguised E {level=3}
This message was made with a Caesar cipher:

```text
QIIX QI LIVI EX XLVII
```

Count the letters. Which appears most often? Use it to guess the shift, then decrypt the message.

::: solution
The letter **I** appears 7 times, far more than any other (X appears 3 times). In English E is the most common letter, so I is probably E in disguise. From E to I is 4 places forward (F, G, H, I), so the shift is probably **4**.

Decrypting with shift 4 (four places back) gives **MEET ME HERE AT THREE**. The guess was right. Frequency analysis works best on long messages; in a very short one, the most common letter may not be E.
:::
:::

::: exercise Twice as safe? {level=3}
Sam encrypts a message with a shift of 3, and then encrypts the result again with a shift of 5. He thinks it is now twice as hard to break. Is he right? What single shift does the same as both together?

::: solution
He is **not** right. Moving every letter 3 places and then 5 more is the same as moving it **8** places in one go. For example, HELLO with shift 3 is KHOOR, and KHOOR with shift 5 is PMTTW, which is also what HELLO becomes with a single shift of 8.

So the double cipher is just another Caesar cipher, with one of the same 25 keys, and brute force breaks it just as quickly. Doing a weak cipher twice does not make it strong.
:::
:::

::: exercise Shift 13 {level=3}
Encrypt **HELLO** with a shift of 13. Then encrypt your answer with a shift of 13 again. What do you notice, and why does it happen?

::: solution
HELLO with shift 13 gives **URYYB** (H → U, E → R, L → Y, O → B). Encrypting URYYB with shift 13 again gives **HELLO**: we are back where we started.

That is because 13 + 13 = 26, a full trip round the alphabet. So with a shift of 13, encrypting and decrypting are the same thing. This cipher has a nickname, **ROT13** ("rotate by 13"), and people have used it online to hide puzzle answers and film spoilers. It hides text from a quick glance, but it keeps no secrets at all.
:::
:::

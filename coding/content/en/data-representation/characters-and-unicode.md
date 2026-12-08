Lin sends her cousin a message: `Hi 你好 😀`. A second later it appears on a phone on the other side of the world, every character exactly right — English letters, Chinese characters, a space and a smiling face. Yet the message travelled as nothing but bits. Somewhere along the way each character was turned into a number, the number into bits, and then back again on the other phone. For that to work, both phones must agree on exactly which number stands for which character.

You met the idea that letters can be numbers in [[binary-and-data/letters-as-numbers]]. In this chapter we look at the agreements — called **character sets** — that make it work: the original ASCII code for English, the problems it caused for the rest of the world, and **Unicode**, the single code that now covers every writing system, including Chinese and emoji. We will use Python's `ord` and `chr` to move between characters and codes, and see why "the length of a string" and "the number of bytes it takes" are not always the same.

## Character sets {#sec-char-sets}

::: definition Character set {#def-char-set}
A **character set** is a list of characters together with a unique number, called a **character code** (or **code point**), for each one. A computer stores a piece of text as the sequence of the codes of its characters. The sender and the receiver must use the same character set, or the text will come out wrong.
:::

A character is anything that can appear in text: a letter (`A`, `é`, `中`), a digit (`7`), a punctuation mark (`!`), a space, a symbol (`€`, `😀`), and even invisible **control characters** such as "new line" and "tab", which tell the screen or printer what to do rather than showing anything.

The number of bits needed for each code depends on how many characters the set contains: by [[data-representation/binary-and-denary#thm-values]], $n$ bits give $2^n$ different codes. A set for the 26 capital letters alone would need 5 bits ($2^5 = 32$). Add lower-case letters, digits and punctuation, and you need 7 bits ($2^7 = 128$). Every writing system in the world needs far more.

## ASCII {#sec-ascii}

::: definition ASCII {#def-ascii}
**ASCII** (the American Standard Code for Information Interchange) is a character set of 128 characters with codes 0 to 127, so each code fits in **7 bits**. It contains the English letters in upper and lower case, the digits 0–9, punctuation, the space, and 33 control characters (codes 0–31 and 127).
:::

You do not need to memorise the whole table, but a few codes are worth knowing, because the rest follow from them:

| characters | codes (denary) | codes (hex) |
|---|---|---|
| control characters (new line is 10) | 0–31 | 00–1F |
| space | 32 | 20 |
| digits `0`–`9` | 48–57 | 30–39 |
| capital letters `A`–`Z` | 65–90 | 41–5A |
| small letters `a`–`z` | 97–122 | 61–7A |

The letters are in alphabetical order with consecutive codes, so if you know that `A` is 65 you can work out that `E` is $65 + 4 = 69$ and `Z` is $65 + 25 = 90$. The same goes for the digits and the small letters.

::: example Codes for a message {#ex-hi}
Find the ASCII codes of the characters in `Hi!`, in denary and in 8-bit binary.
::: solution
`H` is the 8th letter, so its code is $65 + 7 = 72$. `i` is the 9th letter, so $97 + 8 = 105$. `!` is 33 (look it up in a table, or ask Python). In Python, `ord(ch)` gives the code of a character:

```python
for ch in "Hi!":
    print(ch, ord(ch), format(ord(ch), "08b"))
```

Output:

```text
H 72 01001000
i 105 01101001
! 33 00100001
```

So the three characters are stored as the 24 bits `01001000 01101001 00100001`. In practice each 7-bit ASCII code is stored in a full byte, with a 0 in front.
:::
:::

::: widget binary
bits: 8
value: 65
ascii: true
caption: The byte holds 65, the ASCII code for A. Press +1 to step through the alphabet. Now find the code for a: switch on the 32 bit. Every small letter is its capital plus 32, so this one switch changes the case of any letter. Then try 48 to 57 to see the digit characters.
:::

### Patterns in the ASCII table

The designers of ASCII placed the characters carefully, and the layout has useful properties.

- **Upper and lower case differ by 32.** `A` is 65 and `a` is 97; `M` is 77 and `m` is 109. In binary, 32 is a single bit (the one with place value 32), so changing the case of a letter just flips one bit: `A` is `01000001` and `a` is `01100001`.
- **The digit characters are not the numbers.** The character `7` has code 55, not 7. To turn a digit character into its number, subtract the code of `0`: $55 - 48 = 7$. This is what Python's `int("7")` does for you.
- **Comparisons follow the codes.** Computers compare text character by character using the codes, so "alphabetical order" is really "order of codes". Since every capital letter (65–90) comes before every small letter (97–122), `"Zebra"` comes *before* `"apple"`.

::: example ord and chr {#ex-ord-chr}
Python's `chr(n)` does the opposite of `ord`: it gives the character with code `n`. Predict the output of this program.

```python
print(chr(65), chr(97), chr(48))
print(ord("a") - ord("A"))
print(ord("7"), ord("7") - ord("0"))
print("Zebra" < "apple")
print(sorted(["banana", "Apple", "cherry", "apple"]))
```
::: solution
Output:

```text
A a 0
32
55 7
True
['Apple', 'apple', 'banana', 'cherry']
```

The first line turns codes into characters (code 48 is the *character* `0`). The second line shows the gap of 32 between the cases. The third line shows that the character `7` has code 55, and that subtracting the code of `0` gives the number 7. `"Zebra" < "apple"` is `True` because `Z` (90) is less than `a` (97): Python compares the first characters, finds them different, and stops. `sorted` puts `"Apple"` before `"apple"` for the same reason.
:::
:::

::: quiz
The capital letter `G` has ASCII code $47_{16}$. What is the code of the small letter `g` in hex?
- [ ] $4F_{16}$
- [ ] $57_{16}$
- [x] $67_{16}$
- [ ] $77_{16}$
::: solution
A small letter is its capital plus 32, and $32 = 20_{16}$. So `g` is $47_{16} + 20_{16} = 67_{16}$, which is 103 in denary. In hex the case change is easy to see: capitals start with 4 or 5, small letters with 6 or 7.
:::
:::

Because letters have consecutive codes, we can do arithmetic on them. A **Caesar cipher** — which you may have met in [[binary-and-data/secret-codes]] — replaces every letter by the letter a fixed number of places later in the alphabet, wrapping round from Z to A.

::: example A Caesar cipher with ord and chr {#ex-caesar}
Encrypt `HELLO` with a shift of 3.
::: solution
For each letter we find its position in the alphabet (0 for A up to 25 for Z) by subtracting 65, add the shift, wrap round with `% 26`, and turn the position back into a letter by adding 65.

```python
message = "HELLO"
shift = 3
secret = ""
for ch in message:
    code = ord(ch) - 65
    code = (code + shift) % 26
    secret = secret + chr(code + 65)
print(secret)
```

Output:

```text
KHOOR
```

`H` is position 7, plus 3 is 10, which is `K`; `O` is position 14, plus 3 is 17, which is `R`. A letter near the end, such as `Y` (24), gives $(24 + 3) \bmod 26 = 1$, which is `B`: the `% 26` makes the alphabet wrap round. This program only handles capital letters; [[#exr-decode]] extends it.
:::
:::

::: widget caesar
text: HELLO
shift: 3
caption: The outer ring is the ordinary alphabet and the inner ring is shifted by 3, so H becomes K, as in the program. Type your own message and change the shift. Then switch on Try all shifts: with only 25 possible keys, anyone can break a Caesar cipher in seconds, which is why real messages use modern encryption instead.
:::

::: warning The character 7 is not the number 7
A digit typed by a user or read from a file arrives as a *character*, with a code from 48 to 57. Treating it as a number gives strange results: in Python, `"7" * 2` is `"77"`, not 14, and `"7" + "1"` is `"71"`. Convert with `int` before doing arithmetic, and remember that `ord("7")` is 55, not 7. The same idea explains why sorting numbers stored as text goes wrong: `"10"` comes before `"9"`, because the character `1` (49) comes before `9` (57).
:::

## Beyond English {#sec-beyond}

128 characters are enough for English, but not for French (`é`, `ç`), German (`ß`), Russian, Arabic, Hindi or Chinese. In the 1980s many countries and companies extended ASCII to 8 bits, using codes 128–255 for extra letters. But 256 codes are still far too few for everyone, so different regions used *different* extensions: the same code meant `é` in one, a Greek letter in another and a Cyrillic letter in a third. Chinese needs thousands of characters, so China's national standard GB 2312 (1980) used two bytes per character. Text written in one system and read in another came out as gibberish, and a document could not easily mix languages.

The solution was to start again with one character set for everyone.

::: definition Unicode {#def-unicode}
**Unicode** is a single character set that aims to give every character of every writing system — living or historical — its own unique number, called its **code point**. Code points are written as `U+` followed by at least four hex digits, and run from U+0000 to U+10FFFF, room for more than a million characters. The first 128 code points are the same as ASCII.
:::

| character | description | code point | denary |
|---|---|---|---|
| `A` | Latin capital A | U+0041 | 65 |
| `é` | e with acute accent | U+00E9 | 233 |
| `ß` | German sharp s | U+00DF | 223 |
| `中` | Chinese "middle" | U+4E2D | 20013 |
| `😀` | grinning face emoji | U+1F600 | 128512 |

As of 2026 Unicode contains about 150,000 characters, covering over 150 scripts, more than 90,000 Chinese, Japanese and Korean characters, mathematical symbols and emoji. New emoji are added most years, which is why a new emoji may show up as an empty box on an older phone: the phone does not yet know that code point.

Because Unicode starts with ASCII, Python's `ord` and `chr` work for every character: `ord("中")` is 20013 and `chr(20013)` is `中`.

## Encodings: from code points to bytes {#sec-encodings}

A character set says which *number* each character has. But there is a second question: how is that number written as *bytes* in a file or a message? Code points go up to U+10FFFF, which needs 21 bits, but most text uses only small code points, and spending four bytes on every English letter would quadruple the size of every file. So Unicode comes with several **encodings**.

::: definition UTF-8 {#def-utf8}
An **encoding** is a rule for turning code points into bytes and back. **UTF-8** is the most widely used Unicode encoding: it uses **1 byte** for each ASCII character (code points up to 127), **2 bytes** for code points up to U+07FF (most European, Greek, Cyrillic, Arabic and Hebrew letters), **3 bytes** up to U+FFFF (most Chinese, Japanese and Korean characters) and **4 bytes** for the rest, including emoji.
:::

UTF-8 has a clever property: an ASCII file is already a valid UTF-8 file, byte for byte, so old English text did not need to change. It is the standard encoding of the web and of Python source files. Other encodings exist: **UTF-16** uses 2 or 4 bytes per character and **UTF-32** always uses 4.

::: example How many bytes? {#ex-bytes}
For each character of `Aé中😀`, find its code point and the number of bytes it takes in UTF-8. Then find the length and UTF-8 size of Lin's message `Hi 你好 😀`.
::: solution
In Python, `text.encode("utf-8")` gives the bytes of a string in UTF-8, and `len` counts them.

```python
for ch in "Aé中😀":
    print(ch, ord(ch), hex(ord(ch)), len(ch.encode("utf-8")))
```

Output:

```text
A 65 0x41 1
é 233 0xe9 2
中 20013 0x4e2d 3
😀 128512 0x1f600 4
```

For Lin's message:

```python
text = "Hi 你好 😀"
print(len(text))
print(len(text.encode("utf-8")))
print(text.encode("utf-8"))
```

Output:

```text
7
14
b'Hi \xe4\xbd\xa0\xe5\xa5\xbd \xf0\x9f\x98\x80'
```

The string has 7 characters (`H`, `i`, space, `你`, `好`, space, `😀`), but in UTF-8 it takes $1 + 1 + 1 + 3 + 3 + 1 + 4 = 14$ bytes. The last line shows the bytes themselves: ASCII characters are shown as themselves, and every other byte as `\x` followed by two hex digits — `你` is the three bytes `e4 bd a0`.
:::
:::

::: quiz
How many bytes does the word `你好吗` take in UTF-8?
- [ ] 3
- [ ] 6
- [x] 9
- [ ] 12
::: solution
Each of these Chinese characters has a code point between U+0800 and U+FFFF, so UTF-8 uses 3 bytes for each: $3 \times 3 = 9$ bytes. (`len("你好吗")` is 3, because Python counts characters, not bytes.)
:::
:::

When text is decoded with the wrong encoding, each byte or group of bytes is read as the wrong character, and the result is a jumble of symbols such as `Ã©` where `é` should be. This even has a name, *mojibake*, from a Japanese word meaning "character transformation". The fix is never to guess: files, web pages and emails state their encoding, and today that encoding is almost always UTF-8.

## How big is a piece of text? {#sec-size}

Since every character has a code of a fixed number of bits (in ASCII) or a known number of bytes (in UTF-8), we can work out how much storage text needs.

::: theorem Size of a text {#thm-text-size}
If each character takes $b$ bits, a text of $n$ characters takes $n \times b$ bits. In 8-bit ASCII (or UTF-8 with only ASCII characters) that is $n$ bytes.
:::

::: proof
Each character is stored as one code of $b$ bits, one after another, so the codes of $n$ characters take $n$ lots of $b$ bits.
:::

So `Hello, world!` — 13 characters — takes $13 \times 7 = 91$ bits in 7-bit ASCII and 13 bytes (104 bits) when each code is stored in a byte. A 100,000-word novel, at about 6 characters per word, is roughly 600 KB ([[data-representation/units-of-storage]]). The same novel in Chinese takes 3 bytes per character in UTF-8, though Chinese needs fewer characters than English needs letters to say the same thing.

::: history
ASCII was first published in 1963 by the American Standards Association, so that teleprinters and computers made by different companies could exchange text; lower-case letters were added in its 1967 revision. In 1980 China published the national standard GB 2312, which gave two-byte codes to 6,763 simplified Chinese characters. Many such national codes grew up side by side, until the first version of the **Unicode Standard** was published in 1991, aiming to replace them all. In 1992 Ken Thompson and Rob Pike designed UTF-8, which kept every ASCII file valid; by the end of the 2000s it had become the most common encoding on the web.
:::

## Where this leads

Strings in Python 3 are Unicode, so everything in [[python-1/strings]] and [[python-2/string-processing]] works for any language. Characters stored as codes are also what [[data-representation/compression]] compresses, and what [[networks-and-security]] encrypts — with far stronger methods than the Caesar cipher. In [[databases-and-sql]] and on [[web-pages]], declaring the encoding as UTF-8 is one of the first things you will do.

::: summary
- A **character set** gives every character a unique number, its **code**; text is stored as the codes of its characters, and sender and receiver must use the same set.
- **ASCII** has 128 characters (7 bits): `0`–`9` are 48–57, `A`–`Z` are 65–90, `a`–`z` are 97–122, space is 32. Capitals and small letters differ by 32, a single bit.
- The digit character `7` (code 55) is not the number 7. Text compares by codes, so capitals sort before small letters.
- **Unicode** gives a code point (U+0000 to U+10FFFF) to every character of every writing system, including Chinese and emoji; its first 128 code points are ASCII.
- An **encoding** turns code points into bytes. **UTF-8** uses 1 byte for ASCII, 2–3 for most other scripts (3 for most Chinese characters) and 4 for emoji.
- In Python, `ord(ch)` gives the code, `chr(n)` gives the character, and `len(text.encode("utf-8"))` gives the size in bytes.
:::

## Exercises

::: exercise A code {level=1 check="67"}
What is the ASCII code of the capital letter `C`? (Enter the number.)
::: solution
`A` is 65, so `C`, two letters later, is 67.
:::
:::

::: exercise A character {level=1}
What does `print(chr(100))` display?
::: solution
`d`. Small letters start at `a` = 97, so 100 is three letters later: `d`.
:::
:::

::: exercise Small letters {level=1 check="109"}
Given that `a` is 97, what is the code of `m`? (Enter the number.)
::: solution
`m` is the 13th letter, 12 places after `a`, so its code is $97 + 12 = 109$.
:::
:::

::: exercise Predict the output {level=2}
What does this program print?

```python
print(ord("9") - ord("0"))
print("9" * 2)
print("9" < "10")
```
::: solution
```text
9
99
False
```

The first line turns the digit character into its number. The second repeats the *string* `"9"`. The third compares strings character by character: `"9"` (code 57) against `"1"` (code 49); since 57 > 49, `"9"` is *greater*, so the answer is `False`, even though the number 9 is less than 10.
:::
:::

::: exercise Bits for a message {level=2 check="14000"}
A message of 2000 characters is stored in 7-bit ASCII. How many bits does it need? (Enter the number.)
::: solution
$2000 \times 7 = 14{,}000$ bits. (Stored one code per byte it would need 16,000 bits, which is 2000 bytes.)
:::
:::

::: exercise Find the bug {level=2}
Ravi wrote a program to change a message to lower case by adding 32 to every code. For `"MEET AT 2PM"` it prints `meet@at@Rpm`. Explain the output and fix the program.

```python
message = "MEET AT 2PM"
result = ""
for ch in message:
    result = result + chr(ord(ch) + 32)
print(result)
```
::: solution
Adding 32 is right for capital letters, but the program does it to *every* character. The space (32) becomes code 64, which is `@`, and the digit `2` (50) becomes code 82, which is `R`. The fix is to change only characters from `A` to `Z`:

```python
message = "MEET AT 2PM"
result = ""
for ch in message:
    if "A" <= ch <= "Z":
        result = result + chr(ord(ch) + 32)
    else:
        result = result + ch
print(result)
```

Output:

```text
meet at 2pm
```

The comparison `"A" <= ch <= "Z"` works because it compares codes. (Python's own `message.lower()` does all this, and handles letters such as `É` too.)
:::
:::

::: exercise Decode a message {level=3 #exr-decode}
Write a program that decodes the Caesar message `KHOOR ZRUOG`, which was made with a shift of 3, leaving spaces unchanged.
::: solution
To decode, subtract the shift instead of adding it. The `% 26` still wraps round correctly, because in Python the result of `%` with a positive divisor is never negative: `(0 - 3) % 26` is 23, so `A` decodes to `X`.

```python
secret = "KHOOR ZRUOG"
shift = 3
plain = ""
for ch in secret:
    if "A" <= ch <= "Z":
        code = (ord(ch) - 65 - shift) % 26
        plain = plain + chr(code + 65)
    else:
        plain = plain + ch
print(plain)
```

Output:

```text
HELLO WORLD
```
:::
:::

::: exercise Sorting names {level=3}
(a) Predict the output of `print(sorted(["banana", "Apple", "cherry", "apple", "Zoo"]))` and explain the order. (b) The program `print(sorted(["banana", "Apple", "cherry", "apple", "Zoo"], key=str.lower))` sorts ignoring case. What does it print, and why do `Apple` and `apple` stay in that order?
::: solution
(a) Output:

```text
['Apple', 'Zoo', 'apple', 'banana', 'cherry']
```

Strings are compared by the codes of their characters, and every capital letter (65–90) comes before every small letter (97–122). So both words starting with capitals come first, `Apple` before `Zoo`, followed by the small-letter words in alphabetical order.

(b) Output:

```text
['Apple', 'apple', 'banana', 'cherry', 'Zoo']
```

`key=str.lower` makes `sorted` compare the lower-case version of each word, so `Zoo` is compared as `zoo` and goes last. `Apple` and `apple` both become `apple`, so they count as equal; Python's sort keeps equal items in the order they were in the original list, and `Apple` came first.
:::
:::

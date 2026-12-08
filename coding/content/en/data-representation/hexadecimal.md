Here are two ways of writing down the same colour — a bright sky blue — as a web page stores it:

```text
000111101001000011111111
#1E90FF
```

The first is the colour as the computer holds it: 24 bits. The second is how a web designer types it. Both say exactly the same thing, but the second is six characters long instead of twenty-four, and much easier to read aloud, copy and check. It is written in **hexadecimal**, base 16. In this chapter we learn its sixteen digits, convert between hexadecimal, denary and binary, and see why programmers use it everywhere from colour codes to error messages.

You will need the binary place values from [[data-representation/binary-and-denary]], and in particular the fact that 4 bits can make 16 different patterns.

## Sixteen digits {#sec-digits}

Base 10 needs ten digits and base 2 needs two, so base 16 needs sixteen. We have only ten digit symbols, 0 to 9, so hexadecimal borrows the first six letters of the alphabet for the values ten to fifteen.

::: definition Hexadecimal {#def-hex}
**Hexadecimal** (often shortened to **hex**) is the base-16 number system. Its sixteen digits are 0–9 and A–F, where A = 10, B = 11, C = 12, D = 13, E = 14 and F = 15. Each position has a place value sixteen times the one to its right: 1, 16, 256, 4096, ….
:::

| denary | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hex | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | A | B | C | D | E | F |
| binary | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 |

It is worth learning this table — especially the letters. A useful trick: A is 10, and the others follow in order, so you only need to count on from 10. Small letters (`a`–`f`) mean the same as capitals; `ff` and `FF` are the same number.

To show that a number is in hex we write a subscript 16, as in $2F_{16}$, or put `0x` in front, as in `0x2F` — the form used in Python and many other languages. Colour codes on the web use a `#` instead, as in `#1E90FF`. Without a marker, 10 could be ten, two or sixteen, so always make the base clear.

Counting in hex works as in any base: after 9 comes A, B, C, D, E, F, and then the units column is full, so the next number is $10_{16}$ — one sixteen and no units, which is 16 in denary. After $1F_{16}$ (31) comes $20_{16}$ (32), and after $FF_{16}$ (255) comes $100_{16}$ (256).

## Hexadecimal and denary {#sec-hex-denary}

Converting hex to denary works exactly like binary to denary, with place values 1, 16, 256, … instead of 1, 2, 4, ….

::: algorithm Hexadecimal to denary {#alg-hex-to-den}
```text
write the place values 1, 16, 256, 4096, ... above the digits, starting from the RIGHT
total ← 0
for each hex digit:
    total ← total + (value of the digit) × (its place value)
output total
```
:::

::: example Converting 2F and 7E8 to denary {#ex-hex-to-den}
Convert $2F_{16}$ and $7E8_{16}$ to denary.
::: solution
For $2F_{16}$ the place values are 16 and 1, and F is worth 15:

$$
2F_{16} = 2 \times 16 + 15 \times 1 = 32 + 15 = 47.
$$

For $7E8_{16}$ the place values are 256, 16 and 1, and E is worth 14:

$$
7E8_{16} = 7 \times 256 + 14 \times 16 + 8 \times 1 = 1792 + 224 + 8 = 2024.
$$
:::
:::

For the other direction, the most convenient method is repeated division — this time by 16. Each remainder is a number from 0 to 15, which we write as one hex digit.

::: algorithm Denary to hexadecimal {#alg-den-to-hex}
```text
digits ← "0123456789ABCDEF"
hex ← ""
while number > 0:
    put digits[number mod 16] at the FRONT of hex
    number ← number div 16
output hex
```
:::

::: example Converting 200 and 2024 to hexadecimal {#ex-den-to-hex}
Convert 200 and 2024 to hexadecimal.
::: solution
For 200: $200 \div 16 = 12$ remainder $8$, and $12 \div 16 = 0$ remainder 12. The remainders, last first, are 12 and 8, and 12 is the digit C. So $200 = C8_{16}$. Check: $12 \times 16 + 8 = 192 + 8 = 200$.

For 2024 we let Python do the divisions, using a string of the sixteen digits to turn each remainder into a symbol: `digits[14]` is `"E"`.

```python
digits = "0123456789ABCDEF"
n = 2024
hex_text = ""
while n > 0:
    hex_text = digits[n % 16] + hex_text
    n = n // 16
print(hex_text)
```

Output:

```text
7E8
```

By hand: $2024 \div 16 = 126$ remainder 8; $126 \div 16 = 7$ remainder 14 (E); $7 \div 16 = 0$ remainder 7. Reading the remainders from last to first gives 7E8, which matches [[#ex-hex-to-den]].
:::
:::

For two-digit hex numbers — which is what you will meet most — there is a quick mental method: the left digit counts sixteens and the right digit counts units. So $C8_{16}$ is "12 sixteens and 8", and to go from 200 to hex you ask "how many whole sixteens in 200?" (12, making 192) "and how many left over?" (8).

## Hexadecimal and binary {#sec-hex-binary}

The real reason programmers love hex is how neatly it fits with binary. Four bits make $2^4 = 16$ patterns — exactly one for each hex digit. So every hex digit stands for a group of four bits, and we can convert by swapping groups, with no arithmetic on the whole number at all. A group of four bits is called a **nibble** (half a byte), and a byte is exactly two hex digits.

::: theorem One hex digit for every four bits {#thm-nibble}
To convert binary to hexadecimal, split the bits into groups of four starting from the right (adding zeros at the front of the leftmost group if needed) and replace each group by its hex digit. To convert hexadecimal to binary, replace each hex digit by its four bits.
:::

::: proof
Take a byte with bits $b_7 b_6 \dots b_0$. Its value is
$$
(8b_7 + 4b_6 + 2b_5 + b_4) \times 16 + (8b_3 + 4b_2 + 2b_1 + b_0),
$$
because the place values 128, 64, 32, 16 of the left four bits are 16 times 8, 4, 2, 1. Each bracket is a number from 0 to 15 — the value of one nibble — so the left nibble is the sixteens digit and the right nibble is the units digit. The same argument works for longer numbers, because 256 is $16 \times 16$, 4096 is $16 \times 256$, and so on: each group of four bits lines up with exactly one hex place.
:::

::: example Binary to hex and back {#ex-hex-binary}
(a) Convert $10110110_2$ to hexadecimal. (b) Convert $3A_{16}$ to 8-bit binary.
::: solution
(a) Split into nibbles: `1011` `0110`. From the table, $1011_2 = 11 = B$ and $0110_2 = 6$. So $10110110_2 = B6_{16}$. Check through denary: $10110110_2 = 182$ and $B6_{16} = 11 \times 16 + 6 = 182$.

(b) Replace each digit by four bits: $3 = 0011$ and $A = 1010$. So $3A_{16} = 00111010_2$. Note that the 3 becomes `0011`, not `11`: each digit must give **exactly four** bits, or the bits after it slide into the wrong places.

In Python the nibble method looks like this:

```python
bits = "10110110"
digits = "0123456789ABCDEF"
left = int(bits[0:4], 2)
right = int(bits[4:8], 2)
print(left, right)
print(digits[left] + digits[right])
```

Output:

```text
11 6
B6
```
:::
:::

::: widget binary
bits: 8
value: 182
hex: true
caption: The switches show 182, which is B6 in hex. Watch the hex value while you change only the right-hand four switches: only the second hex digit changes. Now change only the left four: only the first digit changes. Try to make 0x3A, 0xFF and 0x80 by thinking in nibbles, without converting through denary.
:::

::: warning Dropping the zeros inside a nibble
When converting hex to binary, every hex digit must become four bits, including leading zeros. $3A_{16}$ is `0011 1010`, not `11 1010` — writing `111010` gives 58 only by luck of where the zeros fell, and for $A3_{16}$ the mistake is fatal: `1010 0011` is 163, but `1010 11` would be read as 43. In the other direction, group the bits **from the right**: `101101` is `10 1101`, so pad it to `0010 1101`, which is $2D_{16}$ — not `1011 01`.
:::

::: quiz
What is $11101001_2$ in hexadecimal?
- [ ] 9E
- [x] E9
- [ ] 149
- [ ] D9
::: solution
Split into nibbles: `1110` is 14 = E and `1001` is 9. So the answer is E9. (9E has the nibbles swapped; check: $E9_{16} = 14 \times 16 + 9 = 233$, and $11101001_2 = 128 + 64 + 32 + 8 + 1 = 233$.)
:::
:::

## Why programmers use hexadecimal {#sec-why}

Hex is not a different way of *storing* data — the computer still holds bits. It is a different way of *writing* them down for people. It has three advantages over binary:

- **It is shorter.** Every hex digit replaces four bits, so a byte takes two characters instead of eight, and a 32-bit number takes eight instead of thirty-two.
- **It is easier to read and copy without mistakes.** Try copying `1101011010111001` and then `D6B9`. Long rows of 0s and 1s are easy to misread or miscount; a few hex digits are not.
- **It converts to binary instantly.** Unlike denary, each hex digit corresponds to a fixed group of bits, so you can see which bits are on just by looking. In denary, 200 and 201 look almost the same, but you cannot tell from "200" which bits are set without working it out.

Here are some places you will meet hexadecimal.

**Colour codes.** A colour on a screen is a mixture of red, green and blue light, each with a brightness from 0 to 255 — one byte each ([[binary-and-data/colour-codes]]). Web pages write a colour as `#` followed by six hex digits: two for red, two for green and two for blue. `#FF0000` is full red with no green or blue; `#FFFFFF` is all three at full, which is white; `#000000` is black. You will use these in [[web-pages]] and look at them more closely in [[data-representation/images]].

**Memory addresses.** Each byte in a computer's memory has a numbered address, and debugging tools show addresses and memory contents in hex, such as `0x7FFE0010`. Because the numbers are long, the short form matters.

**Network hardware addresses.** Every network adapter has a MAC address of six bytes, written as twelve hex digits in pairs, such as `3C:22:FB:0A:19:7E` ([[how-the-internet-works]]).

**Character codes.** Unicode, the code for the characters of every writing system, numbers its characters in hex: the Chinese character 中 is U+4E2D ([[data-representation/characters-and-unicode]]).

**Error codes.** When a program or operating system crashes, it often reports an error number in hex, because it is really a pattern of bits that the programmers who wrote it can read.

::: example Reading a colour code {#ex-colour}
What amounts of red, green and blue make the colour `#1E90FF`? Check with Python.
::: solution
Split the six digits into three pairs: `1E`, `90`, `FF`.

- Red: $1E_{16} = 1 \times 16 + 14 = 30$.
- Green: $90_{16} = 9 \times 16 + 0 = 144$.
- Blue: $FF_{16} = 15 \times 16 + 15 = 255$.

So the colour has a little red, a fair amount of green and full blue — a bright sky blue.

```python
code = "#1E90FF"
red = int(code[1:3], 16)
green = int(code[3:5], 16)
blue = int(code[5:7], 16)
print(red, green, blue)
```

Output:

```text
30 144 255
```

The slices skip the `#` at index 0 and take two characters each; `int(text, 16)` reads them as hex. Joining the three bytes in binary gives the 24 bits at the start of the chapter: `00011110` `10010000` `11111111`.
:::
:::

::: example Reading a memory dump {#ex-dump}
A debugging tool shows six bytes from a computer's memory, written in hex as programmers usually see them:

```text
48 65 6C 6C 6F 21
```

The programmer suspects these bytes are text, stored with one character code per byte. Convert each byte to denary and find the characters, using the fact (from [[binary-and-data/letters-as-numbers]]) that `chr(65)` is `"A"`, `chr(97)` is `"a"`, and `chr(33)` is `"!"`.
::: solution
Each pair of hex digits is one byte:

| hex | working | denary | character |
|---|---|---|---|
| 48 | $4 \times 16 + 8$ | 72 | H |
| 65 | $6 \times 16 + 5$ | 101 | e |
| 6C | $6 \times 16 + 12$ | 108 | l |
| 6C | $6 \times 16 + 12$ | 108 | l |
| 6F | $6 \times 16 + 15$ | 111 | o |
| 21 | $2 \times 16 + 1$ | 33 | ! |

72 is 7 places after 65, so it is the eighth capital letter, H; 101 is 4 places after 97, so it is e; and so on. The bytes spell `Hello!`. A short program confirms it:

```python
memory = "48 65 6C 6C 6F 21"
for pair in memory.split():
    code = int(pair, 16)
    print(pair, code, chr(code))
```

Output:

```text
48 72 H
65 101 e
6C 108 l
6C 108 l
6F 111 o
21 33 !
```

`split()` cuts the string at the spaces into a list of six two-character strings. Notice that in hex every byte takes exactly two characters, so a dump lines up in neat columns; in denary the same bytes would take two or three digits each, and in binary eight. You will see why the capital letters all start with 4 or 5 in hex, and the small letters with 6 or 7, in [[data-representation/characters-and-unicode]].
:::
:::

### Choosing a route

You now have two ways to convert between hex and denary: directly, with place values 16 and 1, or through binary, with nibbles. For small numbers the binary route is often the safer one, because each step is a look-up in the table rather than a multiplication. To turn 198 into hex, for instance, you can write $198 = 128 + 64 + 4 + 2 = 11000110_2$, split it into `1100` and `0110`, and read off C and 6: $C6_{16}$. For larger numbers, such as 2024, repeated division by 16 is quicker. Whichever route you take, check your answer by going back the other way.

## Hexadecimal in Python {#sec-python}

Python has built-in tools for hex, just as it does for binary.

```python
print(hex(200))
print(int("C8", 16))
print(format(182, "02X"))
print(0x2F)
```

Output:

```text
0xc8
200
B6
47
```

- `hex(n)` gives the hex form of `n` as a string starting with `0x`, using small letters.
- `int(text, 16)` reads a string as a hex number. It accepts small or capital letters.
- `format(n, "02X")` gives the hex form with capital letters, padded to at least 2 digits; `"x"` instead of `"X"` gives small letters. This is the one to use for colour codes, where each part must be exactly two digits.
- A number written `0x2F` in a program is just the number 47.

::: quiz
Which colour is `#00FF00`?
- [ ] black
- [ ] red
- [x] bright green
- [ ] white
::: solution
The pairs are `00` (no red), `FF` (full green) and `00` (no blue), so the colour is pure, bright green.
:::
:::

::: history
Early computers were not consistent about how their bits were grouped, and programmers often wrote binary in **octal** (base 8), where each digit stands for three bits. When IBM announced its System/360 computers in 1964, it made the 8-bit byte the basic unit of memory. A byte splits neatly into two groups of four bits but not into groups of three, so System/360 programmers wrote memory contents in hexadecimal, and as 8-bit bytes became standard across the industry, so did hex. Octal has not quite disappeared: in Python, `0o17` is an octal number (15).
:::

## Where this leads

Hex appears throughout the rest of this course: in byte values in [[data-representation/units-of-storage]], in Unicode code points in [[data-representation/characters-and-unicode]], and in the colour codes and file contents of [[data-representation/images]]. In [[computer-architecture/assembly-language]] memory addresses and machine code instructions are written in hex, and in [[web-pages]] you will choose colours for a page with six-digit hex codes.

::: summary
- **Hexadecimal** is base 16, with digits 0–9 and A–F (A = 10, …, F = 15) and place values 1, 16, 256, 4096, ….
- Write hex with `0x` (`0x2F`), a subscript ($2F_{16}$) or, for colours, a `#`.
- **Hex to denary:** multiply each digit by its place value and add. **Denary to hex:** divide by 16 repeatedly and read the remainders from last to first.
- **One hex digit = four bits (a nibble)**; a byte is two hex digits. Convert by swapping groups of four bits, grouping from the right and always writing all four bits of each digit.
- Hex is a shorter, less error-prone way for people to write binary; the computer still stores bits.
- It is used for colour codes, memory addresses, MAC addresses, Unicode code points and error codes. In Python: `hex(n)`, `int(text, 16)`, `format(n, "02X")`.
:::

## Exercises

::: exercise Hex to denary {level=1 check="77"}
Convert $4D_{16}$ to denary. (Enter the number.)
::: solution
$4 \times 16 + 13 = 64 + 13 = 77$, since D is 13.
:::
:::

::: exercise Binary to hex {level=1}
Convert $10011110_2$ to hexadecimal.
::: solution
Nibbles `1001` and `1110` are 9 and 14 (E), so the answer is $9E_{16}$. Check: $9 \times 16 + 14 = 158$, and $128 + 16 + 8 + 4 + 2 = 158$.
:::
:::

::: exercise Hex to binary {level=1}
Convert $7C_{16}$ to 8-bit binary.
::: solution
$7 = 0111$ and $C = 12 = 1100$, so $7C_{16} = 01111100_2$. (That is 124.)
:::
:::

::: exercise The biggest four digits {level=2 check="65535"}
What is the largest number that can be written with four hex digits, in denary? (Enter the number.)
::: solution
$FFFF_{16}$. Four hex digits are 16 bits, so the largest value is $2^{16} - 1 = 65535$. Or directly: $15 \times 4096 + 15 \times 256 + 15 \times 16 + 15 = 61440 + 3840 + 240 + 15 = 65535$.
:::
:::

::: exercise Find the bug {level=2}
Priya's program should print the denary value of the hex number `2F`, but it stops with an error. What is the error, and how should the program be fixed?

```python
code = "2F"
print(int(code))
```
::: solution
`int` reads text as **denary** unless told otherwise, and `F` is not a denary digit, so Python stops with

```text
ValueError: invalid literal for int() with base 10: '2F'
```

The fix is to give the base: `print(int(code, 16))`, which prints `47`. Note that with `code = "25"` the bug would be hidden: `int("25")` gives 25 with no error, but the hex number 25 is really 37.
:::
:::

::: exercise Memory addresses {level=2 check="8"}
A computer uses 32-bit memory addresses. How many hex digits does it take to write one address? (Enter the number of digits.)
::: solution
Each hex digit stands for 4 bits, so 32 bits need $32 \div 4 = 8$ hex digits, for example `0x7FFE0010`.
:::
:::

::: exercise Make a colour code {level=3}
Write a program that stores the red, green and blue amounts of a colour in three variables and prints its web colour code with `#` and capital letters. Show the output for red 255, green 165, blue 0, and say what colour it is. Why must you use `"02X"` and not just `"X"`?
::: solution
```python
red = 255
green = 165
blue = 0
print("#" + format(red, "02X") + format(green, "02X") + format(blue, "02X"))
```

Output:

```text
#FFA500
```

Full red with a fair amount of green and no blue is orange. Each colour must take exactly two digits so that a reader knows where each part starts. With `"X"`, a blue of 0 would be written `0` instead of `00`, giving `#FFA50` — only five digits, which is not a valid colour code. Small values such as 10 (`A` instead of `0A`) cause the same problem in the middle of the code.
:::
:::

::: exercise Why not denary? {level=3}
A programmer looks at a byte in memory and needs to know whether bit 4 (place value 16) is set. Explain why this is easy if the byte is written as $5C_{16}$, but harder if it is written as 92. Is bit 4 set?
::: solution
Each hex digit shows four bits directly. The 16s place value is the lowest bit of the *left* nibble, so we only need to look at the digit 5 = `0101`: its last bit is 1, so bit 4 is set. The whole byte is `0101 1100`.

From 92 we would have to convert the whole number to binary first ($92 = 64 + 16 + 8 + 4$), because a denary digit does not correspond to any fixed group of bits — the 9 and the 2 in 92 each depend on all eight bits. That is exactly why programmers who work with bits write them in hex.
:::
:::

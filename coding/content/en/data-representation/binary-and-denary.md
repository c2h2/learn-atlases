A school hall has a row of eight light switches on the wall, and the caretaker has a habit: instead of writing down which lights to leave on overnight, she writes a single number. "Tonight it's 182," she says, and her assistant flicks exactly the right switches. How can one number describe eight on-or-off switches? And how could anyone turn 182 back into a pattern of switches without trying every possibility?

The answer is **binary**, the number system computers use for everything they store. You may already have counted in binary with dot cards in [[binary-and-data/counting-in-binary]]. In this chapter we make the method exact. We will see why the ordinary numbers we write are built on tens, why a computer's numbers are built on twos, how to convert in both directions with a reliable step-by-step method, and how many different values a row of bits can hold. Every later chapter of this course — hexadecimal, storage units, arithmetic, negative numbers, text, pictures and sound — rests on what you learn here.

## Place value in denary {#sec-denary}

Before we look at binary, it helps to look closely at the numbers you already know. We write numbers using ten digits, 0 to 9, and the position of a digit tells us what it is worth. In 365, the 3 does not mean three: it means three hundreds.

::: definition Denary and place value {#def-denary}
**Denary** (also called **decimal** or **base 10**) is the number system that uses the ten digits 0–9. Each position in a number has a **place value** ten times the place value of the position to its right: 1, 10, 100, 1000, and so on. The value of the number is found by multiplying each digit by its place value and adding the results.
:::

So 365 means

$$
365 = 3 \times 100 + 6 \times 10 + 5 \times 1.
$$

The place values 1, 10, 100, 1000 are the powers of ten: $10^0 = 1$, $10^1 = 10$, $10^2 = 100$, $10^3 = 1000$. When a column is "full" — when we have counted past 9 in it — we write 0 there and carry 1 to the next column on the left. That is why 9 + 1 is written 10: no ones and one ten.

There is nothing magic about ten. Humans probably chose it because we have ten fingers. A system built on a different number works in exactly the same way, with a different set of digits and different place values.

## Binary: place value with twos {#sec-binary}

A computer is built from millions of tiny electronic switches. Each one is either off or on — there is no reliable "halfway" — so the natural digits for a computer are 0 (off) and 1 (on). A number system with only two digits is base 2, or binary.

::: definition Binary and bits {#def-binary}
**Binary** (base 2) is the number system that uses only the digits 0 and 1. Each binary digit is called a **bit** (short for *binary digit*). Each position has a place value **twice** the place value of the position to its right: 1, 2, 4, 8, 16, 32, 64, 128, and so on. The value of a binary number is the sum of the place values of the positions that hold a 1.
:::

The place values are the powers of two, $2^0 = 1$, $2^1 = 2$, $2^2 = 4$, up to $2^7 = 128$ for the eighth bit. For a group of 8 bits — a **byte** — the place values are:

| place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| power of 2 | $2^7$ | $2^6$ | $2^5$ | $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ |

The bit on the far right, worth 1, is called the **least significant bit** (LSB), because changing it changes the number least. The bit on the far left is the **most significant bit** (MSB). When it could be unclear which base a number is in, we write the base as a small subscript: $1011_2$ is binary and $1011_{10}$ is denary. In Python, a binary number is written with `0b` in front, as in `0b1011`.

Counting in binary works just like counting in denary, except that a column is full after 1 instead of after 9. So $0, 1, 10, 11, 100, 101, 110, 111, 1000, \dots$ are the binary numbers for 0 to 8. Adding 1 to $111_2$ fills every column, so each one resets to 0 and a 1 is carried into a new column: $1000_2$, which is 8.

## From binary to denary {#sec-bin-to-den}

To find the value of a binary number, we write the place values above the bits and add up the place values that have a 1 underneath.

::: algorithm Binary to denary {#alg-bin-to-den}
```text
write the place values 1, 2, 4, 8, ... above the bits, starting from the RIGHT
total ← 0
for each bit:
    if the bit is 1:
        total ← total + its place value
output total
```
:::

The most important detail is the direction: the place values start with 1 at the **right-hand** end. A binary number may have any number of bits, so the left-hand bit can be worth 8, or 128, or 1024 — you only know once you have counted from the right.

::: example Converting 1011 and 10110110 {#ex-bin-to-den}
Convert $1011_2$ and $10110110_2$ to denary.
::: solution
For $1011_2$, four bits, the place values from the right are 1, 2, 4, 8:

| place value | 8 | 4 | 2 | 1 |
|---|---|---|---|---|
| bit | 1 | 0 | 1 | 1 |

The 1s are under 8, 2 and 1, so the value is $8 + 2 + 1 = 11$.

For $10110110_2$, eight bits:

| place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| bit | 1 | 0 | 1 | 1 | 0 | 1 | 1 | 0 |

The value is $128 + 32 + 16 + 4 + 2 = 182$. So the caretaker's number 182 means: switches 1, 3, 4, 6 and 7 (counting from the left) on, the others off.
:::
:::

We can write the same algorithm in Python. The program below walks along the bits from right to left, using `reversed`, and doubles the place value each time.

```python
bits = "10110110"
total = 0
place = 1
for bit in reversed(bits):
    if bit == "1":
        total = total + place
    place = place * 2
print(total)
```

Output:

```text
182
```

The bits are stored as a string, so we compare each one with the string `"1"`. Change the first line to any other string of 0s and 1s and the program converts that instead.

::: widget binary
bits: 8
value: 0
hex: false
caption: Each switch is one bit, with its place value above it. Click switches to make 182 (128 + 32 + 16 + 4 + 2) and check the denary value shown. Then try to make 255 and 1: which switches do you need? Finally press +1 a few times starting from 0 and watch how the carries ripple to the left, exactly like counting in denary.
:::

## From denary to binary {#sec-den-to-bin}

Going the other way needs a little more thought. There are two common methods. Both give the same answer, so use the one you find clearer — and check with the other when you are unsure.

### Method 1: take away the largest place value

::: algorithm Denary to binary by subtraction {#alg-subtract}
```text
write the place values 128, 64, 32, 16, 8, 4, 2, 1 (or more, if needed)
for each place value, from the largest to the smallest:
    if place value ≤ number:
        write 1 under it
        number ← number − place value
    otherwise:
        write 0 under it
```
:::

::: example Converting 200 by subtraction {#ex-subtract}
Convert 200 to 8-bit binary.
::: solution
We work along the place values from the left, keeping track of what is left over.

| place value | does it fit? | bit | left over |
|---|---|---|---|
| 128 | 128 ≤ 200, yes | 1 | 200 − 128 = 72 |
| 64 | 64 ≤ 72, yes | 1 | 72 − 64 = 8 |
| 32 | 32 ≤ 8, no | 0 | 8 |
| 16 | 16 ≤ 8, no | 0 | 8 |
| 8 | 8 ≤ 8, yes | 1 | 8 − 8 = 0 |
| 4 | no | 0 | 0 |
| 2 | no | 0 | 0 |
| 1 | no | 0 | 0 |

Reading the bit column from top to bottom gives $200 = 11001000_2$. Check: $128 + 64 + 8 = 200$. Once the left-over amount reaches 0, every remaining bit is 0.
:::
:::

### Method 2: divide by 2 again and again

The second method needs no table of place values, which makes it a good method for a program.

::: algorithm Denary to binary by repeated division {#alg-divide}
```text
bits ← ""            (an empty string)
while number > 0:
    remainder ← number mod 2      (0 if even, 1 if odd)
    put remainder at the FRONT of bits
    number ← number div 2         (halve, ignoring any half)
output bits
```
:::

Why does this work? The remainder when a number is divided by 2 tells us whether it is odd or even — and the last bit of a binary number is 1 exactly when the number is odd, because every other place value is even. So the first remainder is the last bit. Halving the number (and throwing away the half) shifts every bit one place to the right, so the next remainder is the next bit, and so on. The bits come out from right to left, which is why each new one goes at the *front*.

::: example Converting 77 by repeated division {#ex-divide}
Convert 77 to binary with [[#alg-divide]], and show a trace table.
::: solution
```python
n = 77
bits = ""
while n > 0:
    remainder = n % 2
    bits = str(remainder) + bits
    n = n // 2
    print(n, remainder, bits)
print("Binary:", bits)
```

Output:

```text
38 1 1
19 0 01
9 1 101
4 1 1101
2 0 01101
1 0 001101
0 1 1001101
Binary: 1001101
```

In Python, `%` gives the remainder and `//` divides and drops anything after the point. The program prints one line per pass of the loop, which gives us a trace table:

| pass | `n` before | `remainder` | `n` after | `bits` |
|---|---|---|---|---|
| 1 | 77 | 1 | 38 | `1` |
| 2 | 38 | 0 | 19 | `01` |
| 3 | 19 | 1 | 9 | `101` |
| 4 | 9 | 1 | 4 | `1101` |
| 5 | 4 | 0 | 2 | `01101` |
| 6 | 2 | 0 | 1 | `001101` |
| 7 | 1 | 1 | 0 | `1001101` |

So $77 = 1001101_2$. Check with place values: $64 + 8 + 4 + 1 = 77$. As an 8-bit byte we add a 0 at the front: $01001101_2$.
:::
:::

Adding zeros at the front, called **padding**, does not change the value of a number — just as 0365 is still three hundred and sixty-five. Computers store numbers in fixed-size groups of bits, so a byte that holds 77 really does contain `01001101`.

::: warning Reading from the wrong end
The most common slip in binary is to start the place values at the left: reading $1011_2$ as $1 + 0 + 4 + 8 = 13$ instead of $8 + 0 + 2 + 1 = 11$. The place value 1 always belongs to the **rightmost** bit. A second common slip is in repeated division: the first remainder is the *last* bit, so writing the remainders in the order you find them gives the bits backwards (77 would come out as `1011001`, which is 89). Always check a conversion by converting back.
:::

::: quiz
What is $100110_2$ in denary?
- [ ] 25
- [x] 38
- [ ] 50
- [ ] 100110
::: solution
Six bits, so the place values from the left are 32, 16, 8, 4, 2, 1. The 1s are under 32, 4 and 2, so the value is $32 + 4 + 2 = 38$. The answer 25 comes from reading the place values from the wrong end ($1 + 8 + 16$).
:::
:::

## Python can check your work {#sec-python}

Python has built-in tools for binary, so you can check any conversion in a second.

```python
print(bin(77))
print(int("1001101", 2))
print(format(77, "08b"))
print(0b1011 + 1)
```

Output:

```text
0b1001101
77
01001101
12
```

- `bin(n)` gives the binary form of `n` as a string, starting with `0b`.
- `int(text, 2)` reads a string of bits as a base-2 number and gives its denary value.
- `format(n, "08b")` gives the binary form padded with zeros to 8 digits, with no `0b`. Change `08` to `04` or `16` for other widths.
- A number written as `0b1011` in a program is just the number 11; Python prints it in denary.

Use these to *check* your answers, not to replace working them out. In a test you will have only a pencil, and later chapters need you to understand what the bits mean, not just what Python prints.

## How many values can n bits hold? {#sec-how-many}

How many different patterns can a row of bits make? With one bit there are 2 patterns: 0 and 1. With two bits there are 4: 00, 01, 10, 11. With three bits there are 8. Each extra bit doubles the number.

::: theorem The number of values of n bits {#thm-values}
A group of $n$ bits has $2^n$ different patterns. Used for whole numbers starting at 0, it can hold every number from $0$ to $2^n - 1$.
:::

::: proof
Each new bit can be 0 or 1, and either choice can go with every pattern of the bits before it. So adding a bit doubles the number of patterns: 1 bit gives 2, 2 bits give $2 \times 2 = 4$, 3 bits give $4 \times 2 = 8$, and $n$ bits give $2 \times 2 \times \dots \times 2 = 2^n$. Counting from 0 uses up the patterns on $0, 1, 2, \dots$; since 0 uses one of them, the largest number is one less than the number of patterns, $2^n - 1$. You can also see this directly: the largest pattern is all 1s, and $11111111_2 + 1 = 100000000_2 = 2^8$, so $11111111_2 = 2^8 - 1 = 255$.
:::

```python
for bits in range(1, 9):
    print(bits, "bits:", 2 ** bits, "values, 0 to", 2 ** bits - 1)
```

Output:

```text
1 bits: 2 values, 0 to 1
2 bits: 4 values, 0 to 3
3 bits: 8 values, 0 to 7
4 bits: 16 values, 0 to 15
5 bits: 32 values, 0 to 31
6 bits: 64 values, 0 to 63
7 bits: 128 values, 0 to 127
8 bits: 256 values, 0 to 255
```

So one byte can hold 256 different values, 0 to 255 — a number you will see again and again, for example in colour codes ([[data-representation/images]]) and character codes ([[data-representation/characters-and-unicode]]).

The theorem also answers the opposite question: *how many bits do I need?* To give every item its own pattern, we need the smallest $n$ with $2^n$ at least the number of items.

::: example How many bits for a school register? {#ex-how-many-bits}
A school has 300 students and wants to give each one a different ID number in binary. What is the smallest number of bits that will do?
::: solution
We need $2^n \ge 300$. Going up the powers of two: $2^8 = 256$ is too small (only 256 different IDs), and $2^9 = 512$ is enough. So 9 bits are needed. With 9 bits the IDs can run from 0 to 511, so there is room for 212 more students before the school needs a tenth bit.
:::
:::

::: example Why are the place values powers of two? {#ex-why-powers}
Explain why a binary number ending in 0 is always even, and what happens to a number's value when we put an extra 0 on the right-hand end: for example $1011_2$ becomes $10110_2$.
::: solution
Every place value except the last is even (2, 4, 8, …), and a sum of even numbers is even. So the value is even when the last bit (worth 1) is 0, and odd when it is 1 — you can tell whether a binary number is odd by looking only at its last bit.

Putting a 0 on the end moves every bit one place to the left, so each 1 now stands under a place value twice as big. The whole value doubles: $1011_2 = 11$ becomes $10110_2 = 22$. This is the binary version of the denary rule "put a 0 on the end to multiply by 10", and it is the idea behind the binary shifts in [[data-representation/binary-arithmetic]].
:::
:::

::: quiz
What is the largest number that can be stored in 6 bits?
- [ ] 6
- [ ] 32
- [x] 63
- [ ] 64
::: solution
6 bits give $2^6 = 64$ patterns, for the numbers 0 to 63. The largest is $111111_2 = 32 + 16 + 8 + 4 + 2 + 1 = 63$. The answer 64 is the number of *values*, but one of them is 0.
:::
:::

## Why computers use binary {#sec-why}

If humans find denary easier, why don't computers use it too? The reason is reliability. An electronic circuit that must tell apart only two states — a voltage that is high or low, a tiny magnet pointing one way or the other, a spot on a disc that reflects light or does not — is simple to build and hard to confuse, even when the signal is a little noisy. A circuit that had to tell apart ten different voltage levels would make mistakes whenever a voltage drifted slightly. Two states also match logic perfectly: true and false, yes and no, which is why the logic gates of [[computer-hardware]] can do arithmetic on bits.

The price is length. 182 needs three denary digits but eight bits, and a number in the millions needs more than twenty bits. Long strings of 0s and 1s are tiring for humans to read and copy, which is why programmers often write binary in a shorter form called hexadecimal — the subject of the next chapter.

::: history
The German mathematician Gottfried Wilhelm Leibniz published an explanation of binary arithmetic in 1703. He showed how to write every number with only 0 and 1 and how to add, subtract and multiply in base 2, and he compared it with the patterns of broken and unbroken lines in the hexagrams of the ancient Chinese *Book of Changes* (Yijing). Leibniz had no machine that could use binary; that had to wait more than two centuries, for electronic computers whose switches really do have just two states.
:::

## Where this leads

Hexadecimal, in [[data-representation/hexadecimal]], is a short way of writing binary, with one symbol for every four bits. [[data-representation/units-of-storage]] counts bits and bytes on a much larger scale, and [[data-representation/binary-arithmetic]] adds binary numbers and shifts them left and right. In [[data-representation/negative-numbers]] the leftmost bit takes on a new job, to show the sign. Later, [[computer-architecture]] shows how circuits made of logic gates add binary numbers in hardware.

::: summary
- **Denary** is base 10 with place values 1, 10, 100, …; **binary** is base 2 with digits 0 and 1 and place values 1, 2, 4, 8, 16, 32, 64, 128, ….
- A **bit** is one binary digit; a **byte** is 8 bits. The place value 1 belongs to the **rightmost** bit (the LSB).
- **Binary to denary:** add the place values of the bits that are 1.
- **Denary to binary:** subtract the largest place value that fits, again and again; or divide by 2 repeatedly and read the remainders from last to first.
- $n$ bits have $2^n$ patterns and hold whole numbers from 0 to $2^n - 1$; one byte holds 0 to 255.
- Computers use binary because two states are reliable to build and to tell apart. Check every conversion by converting back, or with `bin`, `int(text, 2)` and `format(n, "08b")` in Python.
:::

## Exercises

::: exercise Binary to denary {level=1 check="42"}
Convert $101010_2$ to denary. (Enter the number.)
::: solution
Six bits, place values 32, 16, 8, 4, 2, 1. The 1s are under 32, 8 and 2, so the value is $32 + 8 + 2 = 42$.
:::
:::

::: exercise Denary to binary {level=1}
Convert 99 to an 8-bit binary number.
::: solution
By subtraction: 128 does not fit, so the first bit is 0. $99 - 64 = 35$, $35 - 32 = 3$, 16, 8 and 4 do not fit, $3 - 2 = 1$, $1 - 1 = 0$. The bits are under 64, 32, 2 and 1:

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

So $99 = 01100011_2$. Check: $64 + 32 + 2 + 1 = 99$; in Python, `format(99, "08b")` gives `'01100011'`.
:::
:::

::: exercise Counting patterns {level=1 check="64"}
How many different values can be stored in 6 bits? (Enter the number.)
::: solution
$2^6 = 64$: the numbers 0 to 63.
:::
:::

::: exercise Predict the output {level=2 check="100"}
The binary-to-denary program from this chapter is run with its first line changed to `bits = "1100100"`. What does it print? (Enter the number.)
::: solution
The program adds the place values of the 1 bits. `1100100` has seven bits, place values 64, 32, 16, 8, 4, 2, 1, and the 1s are under 64, 32 and 4. So it prints `100`.
:::
:::

::: exercise Find the bug {level=2}
Sam's program is meant to convert 77 to binary, but it prints `1011001`. Find the mistake, explain why it gives this answer, and fix it.

```python
n = 77
bits = ""
while n > 0:
    bits = bits + str(n % 2)
    n = n // 2
print(bits)
```
::: solution
The line `bits = bits + str(n % 2)` puts each new remainder at the **end** of the string. The first remainder is the last bit of the answer, so the bits come out in reverse order: `1001101` backwards is `1011001`. The fix is to put each new bit at the front:

```python
    bits = str(n % 2) + bits
```

With this change the program prints `1001101`, which is 77. Sam's wrong answer, $1011001_2$, is 89 — a reminder to check every conversion by converting back.
:::
:::

::: exercise A thousand students {level=2 check="10"}
A computer must give each of 1000 students a different binary ID. What is the smallest number of bits it can use? (Enter the number of bits.)
::: solution
$2^9 = 512$ is too few, and $2^{10} = 1024$ is enough. So 10 bits are needed.
:::
:::

::: exercise A table of 4-bit numbers {level=3}
Write a program that prints every number from 0 to 15 next to its 4-bit binary form, one per line. Then look at the right-hand bit column of your output, and the column next to it. Describe the patterns you see, and explain them.
::: solution
```python
for n in range(16):
    print(n, format(n, "04b"))
```

Output:

```text
0 0000
1 0001
2 0010
3 0011
4 0100
5 0101
6 0110
7 0111
8 1000
9 1001
10 1010
11 1011
12 1100
13 1101
14 1110
15 1111
```

The rightmost bit goes 0, 1, 0, 1, …: it is 1 exactly for the odd numbers. The next column goes 0, 0, 1, 1, 0, 0, 1, 1, …: it changes every 2 numbers. The column after that changes every 4 numbers and the left column every 8. Each column has a place value twice the one on its right, so it takes twice as long to "fill up" and flip. This is the same carrying pattern as on a car's mileage counter, but with only two digits per wheel.
:::
:::

::: exercise The largest number {level=3}
(a) Use binary addition with carries (as in counting) to explain why $11111111_2 + 1 = 100000000_2$. (b) Use this to show that the largest number in $n$ bits is $2^n - 1$. (c) What is the smallest number that needs 9 bits?
::: solution
(a) Adding 1 to the rightmost 1 makes 2, which is written 0 with a carry of 1. That carry meets the next 1, makes 2 again, and so on: every column becomes 0 and the final carry starts a ninth column. The result is 1 followed by eight 0s.

(b) The same thing happens with $n$ ones: adding 1 gives a 1 followed by $n$ zeros, and that number has a single 1 under the place value $2^n$. So the all-ones number is one less, $2^n - 1$. Since all ones is the largest pattern of $n$ bits, $2^n - 1$ is the largest number they can hold.

(c) Every number up to 255 fits in 8 bits, so the smallest that needs 9 bits is $256 = 100000000_2$.
:::
:::

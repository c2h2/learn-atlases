Imagine an old arcade game that keeps the level number in a single byte. Level 1, level 2, … level 254, level 255 — and then the player finishes level 255 and the game adds 1. The answer, 256, needs nine bits, but the game has only eight. The ninth bit falls off the end, and the byte now holds 0. Depending on how the game was written, the player might find themselves back at the start, or on a level full of garbled graphics.

To understand what went wrong, we need to know how a computer adds. In this chapter we add binary numbers column by column with carries, exactly as you add denary numbers on paper. We then see what happens when the answer is too big for the bits available — **overflow** — and finish with **binary shifts**, a very fast way for a computer to multiply and divide by 2, 4, 8 and other powers of two.

You will need binary place values and conversions from [[data-representation/binary-and-denary]].

## Adding bits {#sec-adding-bits}

Adding denary numbers on paper rests on a small table of facts (3 + 5 = 8, 7 + 6 = 13, …) and the rule "if a column comes to 10 or more, write the units and carry 1". Binary addition works the same way, but the table of facts is tiny, because each digit is 0 or 1.

::: theorem The rules of binary addition {#thm-rules}
When adding bits in one column (including any carry coming in), there are only four possible totals:

| bits added | total | write | carry |
|---|---|---|---|
| 0 + 0 | 0 | 0 | 0 |
| 0 + 1 or 1 + 0 | 1 | 1 | 0 |
| 1 + 1 | 2 = $10_2$ | 0 | 1 |
| 1 + 1 + 1 (with a carry in) | 3 = $11_2$ | 1 | 1 |
:::

::: proof
In one column we add two bits and possibly a carry of 1, so the total is 0, 1, 2 or 3. In binary these are 0, 1, 10 and 11. The right-hand digit stays in this column and the left-hand digit (0 or 1) is carried into the next column, worth twice as much — exactly as in denary, where a column total of 13 means "write 3, carry 1".
:::

The commonest slip is to write "2" in a column. There is no digit 2 in binary: 1 + 1 is $10_2$, so you write 0 and carry 1.

::: algorithm Adding two binary numbers {#alg-add}
```text
line up the numbers on the right, padding with zeros so they have the same length
carry ← 0
for each column, from RIGHT to LEFT:
    total ← top bit + bottom bit + carry          (0, 1, 2 or 3)
    write (total mod 2) under this column
    carry ← total div 2
if carry = 1 at the end, write it in a new column on the left
```
:::

::: example Adding 53 and 30 {#ex-add-easy}
Add $00110101_2$ and $00011110_2$, and check the answer in denary.
::: solution
We write the carries in a row above the numbers as they happen.

| | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| carries | | 1 | 1 | 1 | 1 | | | |
| | 0 | 0 | 1 | 1 | 0 | 1 | 0 | 1 |
| + | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 |
| = | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 1 |

Working from the right: $1 + 0 = 1$; $0 + 1 = 1$; $1 + 1 = 10$, write 0 carry 1; $0 + 1 + 1 = 10$, write 0 carry 1; $1 + 1 + 1 = 11$, write 1 carry 1; $1 + 0 + 1 = 10$, write 0 carry 1; $0 + 0 + 1 = 1$; $0 + 0 = 0$.

The answer is $01010011_2$. Check: $00110101_2 = 53$, $00011110_2 = 30$, and $01010011_2 = 64 + 16 + 2 + 1 = 83 = 53 + 30$.
:::
:::

We can turn [[#alg-add]] into a program that adds two 8-bit strings and reports every column. The `for` loop counts `i` down from 7 to 0, so it visits the characters of the strings from the right-hand end.

::: example A program that adds like you do {#ex-add-program}
Use a program to add $01101101_2$ (109) and $00111011_2$ (59), printing the sum, the bit written and the carry for each column.
::: solution
```python
a = "01101101"
b = "00111011"
result = ""
carry = 0
for i in range(7, -1, -1):
    total = int(a[i]) + int(b[i]) + carry
    result = str(total % 2) + result
    carry = total // 2
    print("column", 7 - i, "sum", total, "bit", total % 2, "carry", carry)
print(a, "+", b, "=", result, "carry out:", carry)
```

Output:

```text
column 0 sum 2 bit 0 carry 1
column 1 sum 2 bit 0 carry 1
column 2 sum 2 bit 0 carry 1
column 3 sum 3 bit 1 carry 1
column 4 sum 2 bit 0 carry 1
column 5 sum 3 bit 1 carry 1
column 6 sum 2 bit 0 carry 1
column 7 sum 1 bit 1 carry 0
01101101 + 00111011 = 10101000 carry out: 0
```

Column 0 is the rightmost (place value 1). This addition has a carry out of almost every column — a good one to try by hand and compare. The answer $10101000_2 = 128 + 32 + 8 = 168$, and $109 + 59 = 168$. The last column produced no carry, so the answer fits in 8 bits.
:::
:::

::: warning Losing track of the carries
When many carries happen in a row, it is easy to forget one, especially in a column where you are adding $1 + 1 + 1$. Always write the carry above the next column as soon as you make it, then cross it off when you use it. And always check by converting both numbers and the answer to denary: if the denary sum does not match, find the first column (from the right) where your working differs from a careful redo.
:::

::: quiz
What is $1011_2 + 0110_2$?
- [ ] $1101_2$
- [ ] $1121_2$
- [x] $10001_2$
- [ ] $1111_2$
::: solution
$11 + 6 = 17$, and $17 = 10001_2$. Column by column from the right: $1 + 0 = 1$; $1 + 1 = 10$, write 0 carry 1; $0 + 1 + 1 = 10$, write 0 carry 1; $1 + 0 + 1 = 10$, write 0 carry 1; the final carry makes a fifth column. $1121_2$ is not a binary number at all, and $1111_2$ ignores the carries.
:::
:::

## Overflow {#sec-overflow}

A computer stores numbers in a fixed number of bits — often 8, 16, 32 or 64. An 8-bit store can hold only 0 to 255 ([[data-representation/binary-and-denary#thm-values]]). If an addition produces a carry out of the leftmost column, the true answer needs one more bit than there is room for.

::: definition Overflow {#def-overflow}
**Overflow** happens when the result of a calculation is too large to fit in the number of bits available. In unsigned binary addition, overflow is shown by a carry out of the most significant bit. The extra bit is lost, so the bits that are stored give a wrong answer.
:::

Processors do notice: they set a single bit called an **overflow flag** (or carry flag) when it happens, and a careful program checks it. But if the program ignores the flag, it carries on with the wrong number.

::: example 200 + 100 in 8 bits {#ex-overflow}
Add $11001000_2$ (200) and $01100100_2$ (100) in 8 bits. What is stored?
::: solution
The carries run into a ninth column: the true sum is $100101100_2 = 300$. Only the right-hand 8 bits are kept, $00101100_2 = 44$. Python can show what happens, using `% 256` to keep only the lowest 8 bits (the remainder when dividing by $256 = 2^8$):

```python
a = 200
b = 100
total = a + b
stored = total % 256
print(format(a, "08b"), "+", format(b, "08b"))
print("true answer:", total, format(total, "b"))
print("stored in 8 bits:", stored, format(stored, "08b"))
if total > 255:
    print("overflow!")
```

Output:

```text
11001000 + 01100100
true answer: 300 100101100
stored in 8 bits: 44 00101100
overflow!
```

The stored answer, 44, is the true answer minus 256: the lost ninth bit was worth 256. This is the arcade game's problem: $255 + 1$ in 8 bits gives $256 - 256 = 0$.
:::
:::

Python's own whole numbers never overflow — they grow to as many bits as they need, which is why we had to use `% 256` to imitate an 8-bit store. Many other languages, and the hardware itself, use fixed sizes, and overflow bugs are real. Programmers avoid them by choosing a size big enough for every value the program could meet (a 32-bit number holds values over four billion), and by checking for overflow where it could happen.

### Overflow in the real world

You have probably seen overflow away from computers. A car's mileage counter with five wheels reads 99999 and then, one mile later, 00000: the carry out of the leftmost wheel has nowhere to go. A digital clock that shows minutes and seconds goes from 59:59 to 00:00. In each case the counter is not broken — it has simply run out of digits.

In computers the effects can be more serious, because a program may go on to use the wrong number without anyone noticing. A well-known example is the **year 2038 problem**. Many computer systems have counted time as the number of seconds since the start of 1 January 1970, stored in 32 bits. One of those bits is used for the sign (the next chapter explains how), so the largest count is $2^{31} - 1 = 2{,}147{,}483{,}647$ seconds, which is reached on 19 January 2038. One second later such a counter overflows, and a system that still uses it would think the date had jumped back to 1901. Most modern systems have already moved to 64-bit counters, which will not overflow for billions of years — the fix for overflow is nearly always "use more bits", decided early enough.

::: widget binary
bits: 8
value: 250
hex: false
shifts: true
caption: The byte holds 250. Press +1 six times and watch the carries ripple to the left; on the last press the answer, 256, does not fit and the byte overflows to 0. Then set the byte to 22 and press Shift left: every bit moves one place left and the value doubles. Shift right halves it. What happens to a 1 that is shifted off either end?
:::

## Binary shifts {#sec-shifts}

In denary, putting a 0 on the end of a number multiplies it by 10, and taking the last digit off divides by 10 (throwing away the remainder): 365 becomes 3650, or 36. The same trick works in binary, with 2 instead of 10, and computers can do it very fast because it only moves bits sideways.

::: definition Logical shift {#def-shift}
A **logical shift left** by $n$ places moves every bit $n$ places to the left; the $n$ bits that move off the left-hand end are lost, and $n$ zeros come in on the right. A **logical shift right** by $n$ places moves every bit $n$ places to the right; the bits that move off the right-hand end are lost, and zeros come in on the left.
:::

::: theorem Shifts multiply and divide by powers of 2 {#thm-shift}
For a whole number $x$ stored in unsigned binary:

- a shift left by $n$ places gives $x \times 2^n$, as long as no 1 bit is lost off the left-hand end;
- a shift right by $n$ places gives $x \div 2^n$ rounded down — the whole-number part, with the remainder thrown away.
:::

::: proof
Each bit is worth its place value. Moving a bit one place left puts it under a place value twice as large, so every 1 bit is worth twice as much and the total doubles. Shifting by $n$ places doubles $n$ times, which is multiplying by $2^n$. If a 1 bit falls off the left end, its value is lost and the result is wrong: that is overflow again.

Moving a bit one place right halves its value. The rightmost bit, worth 1, has nowhere to go and is lost: that bit was the remainder when dividing by 2. So one right shift gives the halved value rounded down, and $n$ right shifts divide by $2^n$, rounding down.
:::

::: example Shifting 22 {#ex-shift}
$22 = 00010110_2$. Shift it left by 2 places and right by 2 places, and check with Python's shift operators `<<` and `>>`.
::: solution
Left by 2: `00010110` becomes `01011000` — two zeros come in on the right and the two left-hand zeros fall off. $01011000_2 = 64 + 16 + 8 = 88 = 22 \times 4$.

Right by 2: `00010110` becomes `00000101`. The two right-hand bits, 1 and 0, fall off. $00000101_2 = 5$, and $22 \div 4 = 5.5$, rounded down to 5.

```python
x = 22
print(x << 1, x << 2, x << 3)
print(x >> 1, x >> 2, x >> 3)
print(format(x, "08b"), format(x << 2, "08b"), format(x >> 2, "08b"))
```

Output:

```text
44 88 176
11 5 2
00010110 01011000 00000101
```

`x << n` shifts left by `n` places and `x >> n` shifts right. Shifting left by 1, 2 and 3 multiplies by 2, 4 and 8; shifting right divides by 2, 4 and 8 and rounds down: $22 \div 8 = 2.75$ gives 2.
:::
:::

::: example When a shift loses bits {#ex-shift-lose}
(a) What is $23 = 00010111_2$ shifted right by one place? (b) What is $192 = 11000000_2$ shifted left by one place in 8 bits?
::: solution
(a) `00010111` becomes `00001011`, which is 11. The lost 1 on the right was the remainder: $23 = 2 \times 11 + 1$. So $23 \gg 1 = 11$, not 11.5 — a right shift on whole numbers can never give a fraction.

(b) `11000000` becomes `10000000` = 128 in 8 bits. The true answer, 384, needs nine bits, and the left-hand 1 (worth 256) fell off the end: $384 - 256 = 128$. In Python, which never runs out of bits, we must imitate the byte with `% 256`:

```python
x = 192
shifted = (x << 1) % 256
print(format(x, "08b"), "->", format(shifted, "08b"), shifted)
```

Output:

```text
11000000 -> 10000000 128
```

A left shift that pushes a 1 off the end has overflowed, exactly like an addition that does not fit.
:::
:::

Shifts are useful far beyond multiplying by 2. Any multiplication can be built from shifts and additions: $x \times 10 = x \times 8 + x \times 2$, which is "shift left 3, shift left 1, and add". Early computers without multiplication circuits worked exactly like this, and processors still use shifts to pick out groups of bits, such as the red, green and blue bytes of a colour.

::: quiz
What is $01101000_2$ shifted right by 3 places, in denary?
- [ ] 104
- [ ] 26
- [x] 13
- [ ] 832
::: solution
Shifting right by 3 divides by $2^3 = 8$. $01101000_2 = 64 + 32 + 8 = 104$, and $104 \div 8 = 13$. In bits: `01101000` becomes `00001101`, which is $8 + 4 + 1 = 13$. The three bits lost on the right were all 0, so there is no remainder.
:::
:::

::: history
In 1937 George Stibitz, a mathematician at Bell Telephone Laboratories, took some telephone relays home and built a small circuit on his kitchen table that added two binary digits and lit lamps to show the answer. It became known as the "Model K", K for kitchen. Bell Labs went on to build Stibitz's Complex Number Calculator, completed in 1940, which used relays to do arithmetic on complex numbers. The rules it used were the rules of [[#thm-rules]]: the same four facts that every processor's adder circuit still follows today.
:::

## Where this leads

Adding positive numbers is only half the story. In [[data-representation/negative-numbers]] we represent negative numbers in a way — two's complement — that lets the same addition circuit subtract as well, and meet a second kind of overflow. In [[computer-architecture/adders-and-flip-flops]] you will build the adder from logic gates: one **full adder** for each column, taking in two bits and a carry, giving out a sum bit and a carry, exactly like one row of the trace in [[#ex-add-program]].

::: summary
- Binary addition works column by column from the right, with carries: $0 + 0 = 0$, $0 + 1 = 1$, $1 + 1 = 10$ (write 0, carry 1), $1 + 1 + 1 = 11$ (write 1, carry 1).
- Always check an addition by converting to denary.
- **Overflow** happens when a result is too big for the bits available; in unsigned addition it shows as a carry out of the leftmost bit, which is lost. In 8 bits, the stored answer is the true answer minus 256.
- A **logical shift left** by $n$ places multiplies by $2^n$ (unless a 1 falls off the left); a **logical shift right** by $n$ places divides by $2^n$, rounding down.
- In Python, `<<` and `>>` shift; `% 256` keeps the lowest 8 bits to imitate a byte.
:::

## Exercises

::: exercise A small sum {level=1}
Add $0101_2$ and $0011_2$. Give the answer in binary and check it in denary.
::: solution
From the right: $1 + 1 = 10$, write 0 carry 1; $0 + 1 + 1 = 10$, write 0 carry 1; $1 + 0 + 1 = 10$, write 0 carry 1; $0 + 0 + 1 = 1$. The answer is $1000_2 = 8$, and $5 + 3 = 8$.
:::
:::

::: exercise An 8-bit sum {level=1}
Add $00101101_2$ and $00110110_2$. Give the answer in binary and denary.
::: solution
$00101101_2 = 45$ and $00110110_2 = 54$. Column by column from the right: $1+0 = 1$; $0+1 = 1$; $1+1 = 10$ (0, carry 1); $1+0+1 = 10$ (0, carry 1); $0+1+1 = 10$ (0, carry 1); $1+1+1 = 11$ (1, carry 1); $0+0+1 = 1$; $0+0 = 0$. The answer is $01100011_2 = 64 + 32 + 2 + 1 = 99 = 45 + 54$.
:::
:::

::: exercise Shift left {level=1 check="52"}
$00001101_2$ is shifted left by 2 places. What is the result in denary? (Enter the number.)
::: solution
`00001101` becomes `00110100`, which is $32 + 16 + 4 = 52$. Check: the original is 13, and $13 \times 4 = 52$.
:::
:::

::: exercise Overflow {level=2 check="17"}
$10110110_2$ and $01011011_2$ are added in an 8-bit store. What denary number is stored? (Enter the number.)
::: solution
$182 + 91 = 273$, which is $100010001_2$ — nine bits. The ninth bit (worth 256) is lost, so the store holds $00010001_2 = 17 = 273 - 256$. Overflow has happened.
:::
:::

::: exercise Shift right {level=2 check="12"}
What is 96 shifted right by 3 places? (Enter the number.)
::: solution
$96 = 01100000_2$. Shifting right by 3 places gives `00001100` = 12, which is $96 \div 8$. No 1s were lost, so there is no rounding.
:::
:::

::: exercise Find the bug {level=2}
Leo wrote this program to add two 4-bit numbers column by column. For `0101` + `0011` it prints `0110` instead of `1000`. Find the bug and fix it.

```python
a = "0101"
b = "0011"
result = ""
carry = 0
for i in range(3, -1, -1):
    total = int(a[i]) + int(b[i])
    result = str(total % 2) + result
    carry = total // 2
print(result)
```
::: solution
The program works out `carry` in each column but never uses it: the line `total = int(a[i]) + int(b[i])` adds only the two bits. Each column therefore forgets the carry from the column before. The fix is

```python
    total = int(a[i]) + int(b[i]) + carry
```

With this change, the program prints `1000`. (To report overflow too, print `carry` after the loop: a final carry of 1 means the answer needed a fifth bit.)
:::
:::

::: exercise Multiplying by 10 with shifts {level=3 check="130"}
A processor with no multiply instruction computes $x \times 10$ as `(x << 3) + (x << 1)`. Explain why this works, and work it out for $x = 13$. (Enter the result.)
::: solution
`x << 3` is $x \times 8$ and `x << 1` is $x \times 2$, so the sum is $8x + 2x = 10x$. For $x = 13$: $13 \times 8 = 104$ and $13 \times 2 = 26$, and $104 + 26 = 130$.

```python
x = 13
print((x << 3) + (x << 1))
```

Output:

```text
130
```

The same idea works for any number: write it as a sum of powers of two ($10 = 8 + 2$), shift once for each, and add.
:::
:::

::: exercise Three numbers and a level counter {level=3}
(a) Add $00101101_2 + 00110110_2 + 00011011_2$ by first adding two of them and then adding the third. (b) A game stores the level number in one byte and adds 1 at the end of each level. A player starts on level 1 and completes 300 levels. Which level number is stored at the end, and why?
::: solution
(a) From the earlier exercise, $00101101_2 + 00110110_2 = 01100011_2$ (99). Adding $00011011_2$ (27): from the right, $1+1 = 10$ (0, carry 1); $1+1+1 = 11$ (1, carry 1); $0+0+1 = 1$; $0+1 = 1$; $0+1 = 1$; $1+0 = 1$; $1+0 = 1$; $0+0 = 0$. The answer is $01111110_2 = 126 = 45 + 54 + 27$.

(b) The true level would be $1 + 300 = 301$, but a byte holds only 0 to 255. Each time the counter passes 255 it overflows to 0, losing 256. So the byte holds $301 - 256 = 45$. The player has really reached level 301, but the game thinks it is level 45 — the kind of bug the chapter opened with.
:::
:::

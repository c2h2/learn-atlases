A weather station on a mountain records the temperature every hour: 3 °C, 1 °C, −2 °C, −7 °C. A bank account goes overdrawn by £20. A game character falls below sea level. Negative numbers are everywhere, and on paper we show them with a minus sign. But a computer's memory holds only bits — 0s and 1s — and there is no third symbol for "minus". So how does a computer store −7?

In this chapter we look at two answers. The first, **sign and magnitude**, is the one most people would invent, and we will see why computers do not use it. The second, **two's complement**, looks strange at first but has a wonderful property: the same addition circuit that adds positive numbers, from [[data-representation/binary-arithmetic]], gives the right answers for negative numbers too — and can subtract. We will convert numbers to and from two's complement, subtract by adding a negative, find the range of numbers that 8 bits can hold, and learn to spot overflow.

## Sign and magnitude {#sec-sign-magnitude}

The most obvious idea is to give up one bit to show the sign, just as we write a minus sign in front of a number.

::: definition Sign and magnitude {#def-sign-magnitude}
In **sign and magnitude**, the most significant (leftmost) bit is the **sign bit**: 0 for positive and 1 for negative. The remaining bits hold the size of the number (its **magnitude**) in ordinary binary.
:::

In 8 bits, $+5$ is `00000101` and $-5$ is `10000101`: the same seven bits for 5, with a different sign bit. With seven bits for the magnitude, the largest size is 127, so 8-bit sign and magnitude holds −127 to +127.

This is easy to read, but it has two problems.

1. **There are two zeros.** `00000000` is $+0$ and `10000000` is $-0$. A program that tests whether a number is zero must check for both patterns, and one of the 256 patterns is wasted.
2. **Ordinary binary addition gives wrong answers.** Add $+5$ and $-5$ with the method of [[data-representation/binary-arithmetic#alg-add]]: `00000101` + `10000101` = `10001010`, which in sign and magnitude means $-10$. The right answer is 0. To add signed numbers, a computer using sign and magnitude would need extra circuits that compare the signs, decide whether to add or subtract the magnitudes, and work out the sign of the answer.

Computers want something better: a way of writing negative numbers so that plain binary addition simply works.

## Two's complement {#sec-twos}

The idea of two's complement is to change the place value of the leftmost bit. Instead of being worth $+128$, it is worth $-128$.

::: definition Two's complement {#def-twos}
In 8-bit **two's complement**, the place values are

| place value | −128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|

and the value of a pattern is the sum of the place values of its 1 bits, as usual. In general, with $n$ bits, the most significant bit is worth $-2^{n-1}$ and the others have their usual positive place values.
:::

So the leftmost bit still tells you the sign — if it is 1, the large negative place value outweighs everything else, and the number is negative — but the rest of the bits are *not* simply the size of the number. Some examples:

- `00000101` = $4 + 1 = 5$. (Positive numbers look exactly as in ordinary binary.)
- `11111011` = $-128 + 64 + 32 + 16 + 8 + 2 + 1 = -5$.
- `11111111` = $-128 + 127 = -1$.
- `10000000` = $-128$.
- `01111111` = $64 + 32 + 16 + 8 + 4 + 2 + 1 = 127$.

::: example Reading a two's complement number {#ex-read}
What number does the 8-bit two's complement pattern `10110110` stand for? Check with Python.
::: solution
The left bit is 1, so the number is negative. Using the place values:

| −128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 1 | 1 | 0 | 1 | 1 | 0 |

$$
-128 + 32 + 16 + 4 + 2 = -128 + 54 = -74.
$$

In Python, we can read the pattern as an ordinary unsigned number and then, if the sign bit is 1, subtract 256 (the leftmost bit was counted as $+128$, but should be $-128$, a difference of 256):

```python
bits = "10110110"
value = int(bits, 2)
if bits[0] == "1":
    value = value - 256
print(value)
```

Output:

```text
-74
```

The unsigned value is 182, and $182 - 256 = -74$.
:::
:::

::: theorem The range of two's complement {#thm-range}
With $n$ bits, two's complement holds every whole number from $-2^{n-1}$ to $2^{n-1} - 1$, each with exactly one pattern. For 8 bits the range is −128 to 127.
:::

::: proof
The smallest value comes from making the negative place value count and all the positive ones not count: `1000…0` $= -2^{n-1}$. The largest comes from the opposite: `0111…1` $= 2^{n-1} - 1$ (all the positive place values, by [[data-representation/binary-and-denary#thm-values]] with $n-1$ bits). From $-2^{n-1}$ to $2^{n-1} - 1$ there are $2^{n-1} + 2^{n-1} = 2^n$ whole numbers, and there are $2^n$ patterns. Every pattern gives a number in this range, and different patterns give different numbers (the positive bits of a pattern with sign bit 0 make a number from 0 to $2^{n-1} - 1$, and with sign bit 1 a number from $-2^{n-1}$ to $-1$), so every number in the range has exactly one pattern. In particular there is only one zero, `000…0`.
:::

Notice that the range is not symmetrical: there is one more negative number than positive ones. −128 fits in 8 bits, but +128 does not. For 16 bits the range is −32,768 to 32,767, and for 32 bits it is about −2.1 billion to +2.1 billion.

::: widget binary
bits: 8
value: -5
mode: signed
caption: In signed mode the leftmost switch is worth −128. The byte shows −5, which is 11111011. Find the patterns for −1, −128 and 127. Then press +1 starting from −3 and watch the number pass through zero: the bits roll over from 11111111 to 00000000 just as an unsigned byte does at 255. What happens if you press +1 at 127?
:::

## Converting a negative number to two's complement {#sec-convert}

To write a negative number in two's complement, we could search for place values that add up to it, but there is a much quicker method.

::: algorithm Negating a number in two's complement {#alg-negate}
```text
write the positive number in binary, padded to the full number of bits (e.g. 8)
invert every bit: change each 0 to 1 and each 1 to 0
add 1 (using binary addition, with carries)
```
The same steps turn a negative number back into the positive one.
:::

::: example Writing −45 in 8 bits {#ex-minus-45}
Write −45 in 8-bit two's complement.
::: solution
1. Write +45 in 8 bits: $45 = 32 + 8 + 4 + 1$, so `00101101`.
2. Invert every bit: `11010010`.
3. Add 1: `11010010` + `00000001` = `11010011`.

So −45 is `11010011`. Check with place values: $-128 + 64 + 16 + 2 + 1 = -45$. ✓

Python's remainder operator gives the same pattern directly: for a negative `n`, `n % 256` is `n + 256`, which is the unsigned value of its two's complement pattern.

```python
for n in [5, -5, 45, -45, 127, -128, -1]:
    print(n, format(n % 256, "08b"))
```

Output:

```text
5 00000101
-5 11111011
45 00101101
-45 11010011
127 01111111
-128 10000000
-1 11111111
```
:::
:::

There is also a shortcut that many people find faster on paper: **copy the bits from the right up to and including the first 1, then invert all the bits to the left of it.** For 45 = `00101101` the first 1 from the right is the last bit, so we keep that `1` and invert the rest: `1101001` + `1` → `11010011`. For 20 = `00010100`, keep `100` and invert `00010` to `11101`, giving `11101100`, which is −20.

Why does "invert and add 1" work? Here is the reason.

::: theorem Invert and add 1 gives the negative {#thm-negate}
If $x$ is an 8-bit pattern and $\bar x$ is the pattern with every bit inverted, then in 8-bit two's complement $\bar x + 1$ stands for $-x$.
:::

::: proof
Add $x$ and $\bar x$ bit by bit. In every column exactly one of the two bits is 1, so every column gives 1 with no carry: $x + \bar x = 11111111$, which in two's complement is $-1$. So $\bar x = -1 - x$, and adding 1 gives $\bar x + 1 = -x$. (The same argument works for any number of bits.)
:::

::: warning Forgetting a step, or the padding
Three mistakes are common. **Inverting without adding 1** gives a number one too small: inverting `00101101` gives `11010010`, which is −46, not −45. (This "invert only" system is called *ones' complement*, and it has two zeros, like sign and magnitude.) **Inverting before padding** gives nonsense: 45 is `101101`, and inverting that gives `010010` — a positive number — because the leading zeros, which become the 1s at the front, were missing. Always pad to the full 8 bits first. And **reading a two's complement pattern as unsigned** turns −45 into 211: before you read a pattern, check whether it is signed or unsigned.
:::

::: quiz
What is −1 in 8-bit two's complement?
- [ ] `10000001`
- [ ] `10000000`
- [x] `11111111`
- [ ] `11111110`
::: solution
+1 is `00000001`; inverting gives `11111110` and adding 1 gives `11111111`. Check: $-128 + 127 = -1$. `10000001` is −1 in sign and magnitude, but in two's complement it is $-128 + 1 = -127$; `11111110` is the result of forgetting to add 1, and is −2.
:::
:::

## Subtracting by adding {#sec-subtract}

Here is the payoff. To work out $a - b$, a computer works out $a + (-b)$: it negates $b$ with [[#alg-negate]] and then *adds*, using the same adder it uses for every other sum. Any carry out of the leftmost bit is simply thrown away.

::: example 45 − 30 {#ex-subtract}
Work out $45 - 30$ in 8-bit two's complement.
::: solution
45 is `00101101`. For −30: 30 is `00011110`, inverted `11100001`, plus 1 gives `11100010`. Now add:

| | −128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| + | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 |
| = | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |

There is a carry out of the leftmost column, which is discarded. The 8 bits left are `00001111` = 15, and indeed $45 - 30 = 15$.

```python
a = 45
b = -30
pattern_a = a % 256
pattern_b = b % 256
total = (pattern_a + pattern_b) % 256
print(format(pattern_a, "08b"), "+", format(pattern_b, "08b"), "=", format(total, "08b"))
if total >= 128:
    total = total - 256
print(total)
```

Output:

```text
00101101 + 11100010 = 00001111
15
```

The program imitates an 8-bit adder: it adds the two unsigned patterns, keeps the lowest 8 bits with `% 256` (throwing away the carry), and reads the result as two's complement.
:::
:::

Why is throwing away the carry correct? Working with the unsigned patterns, −30 is stored as $256 - 30 = 226$. So the adder computes $45 + 226 = 271 = 256 + 15$, and dropping the carry removes exactly the 256, leaving 15. In two's complement, a carry out of the leftmost bit is not a sign of an error.

## Overflow with signed numbers {#sec-overflow}

Two's complement can still overflow: an answer outside −128 to 127 cannot be stored in 8 bits.

::: example 100 + 50 {#ex-signed-overflow}
Add 100 and 50 in 8-bit two's complement. What goes wrong?
::: solution
```python
a = 100
b = 50
total = (a + b) % 256
print(format(a, "08b"), "+", format(b, "08b"), "=", format(total, "08b"))
if total >= 128:
    total = total - 256
print(total)
```

Output:

```text
01100100 + 00110010 = 10010110
-106
```

The true answer, 150, is bigger than 127. The sum `10010110` has its leftmost bit set, so it reads as $-128 + 16 + 4 + 2 = -106$: two positive numbers have added up to a negative one. There was *no* carry out of the leftmost bit this time, so the carry does not show this kind of overflow.
:::
:::

::: theorem Spotting signed overflow {#thm-signed-overflow}
When two numbers are added in two's complement, overflow has happened exactly when both numbers have the same sign and the result has the opposite sign. Adding a positive and a negative number can never overflow.
:::

::: proof
If one number is from 0 to 127 and the other from −128 to −1, their sum lies between −128 and 126, which always fits, so there is no overflow. If both are positive, the true sum is between 0 and 254; it fits exactly when it is at most 127, and if it is 128 or more, the stored bits are the true sum read with $-128$ instead of $+128$ for the top bit, which is the true sum minus 256 — a negative number. Similarly, two negative numbers have a true sum from −256 to −2; if it is below −128, the stored result is the true sum plus 256, which is zero or positive. In each case the result has the wrong sign exactly when overflow has happened.
:::

Processors check exactly this: they set an **overflow flag** when the sign rule is broken, separate from the **carry flag** used for unsigned numbers.

::: quiz
In 8-bit two's complement, which of these additions overflows?
- [ ] 60 + (−90)
- [ ] (−60) + (−60)
- [x] 70 + 70
- [ ] 127 + (−128)
::: solution
70 + 70 = 140, which is more than 127, so it overflows (the stored result is $140 - 256 = -116$). 60 + (−90) and 127 + (−128) add numbers of opposite signs, which can never overflow; their answers are −30 and −1. (−60) + (−60) = −120, which is within the range.
:::
:::

::: history
Early computers tried all three ideas. Some used sign and magnitude, which matched how people write numbers. Others, including the CDC 6600 supercomputer of 1964, used ones' complement (invert without adding 1), which makes negation very quick but has two zeros. IBM's System/360, announced the same year, used two's complement for whole numbers, and over the following decades two's complement won everywhere because a single adder handles positive numbers, negative numbers and subtraction. Today practically every processor uses it, and the C++ programming language has required it since its 2020 standard. Python is unusual: its whole numbers can grow to any size, so in Python, unlike in an 8-bit store, 127 + 1 really is 128.
:::

## Where this leads

Whole numbers are not enough for measurements such as 3.75 or −0.001. [[computer-architecture/floating-point]] stores numbers with fractional parts as a **mantissa** and an **exponent**, both written in two's complement. In [[computer-architecture/adders-and-flip-flops]] you will build the adder that does the additions of this chapter, and in [[computer-architecture/assembly-language]] you will see the overflow and carry flags used to make decisions in a program.

::: summary
- **Sign and magnitude** uses the leftmost bit for the sign and the rest for the size. It has two zeros, and ordinary binary addition gives wrong answers with it.
- In **two's complement** the leftmost bit has a negative place value: −128 in 8 bits, $-2^{n-1}$ in $n$ bits. Positive numbers look as in ordinary binary; a leftmost 1 means negative.
- $n$ bits hold $-2^{n-1}$ to $2^{n-1} - 1$; 8 bits hold −128 to 127, with one zero.
- To negate a number: pad it to the full width, **invert every bit, then add 1**.
- To **subtract**, add the negative and discard any carry out of the leftmost bit.
- **Overflow** in two's complement: two numbers of the same sign give a result of the opposite sign.
- In Python, `format(n % 256, "08b")` gives the 8-bit pattern of `n`; to read a pattern, subtract 256 if its leftmost bit is 1.
:::

## Exercises

::: exercise Read a pattern {level=1 check="-127"}
What denary number does the 8-bit two's complement pattern `10000001` stand for? (Enter the number.)
::: solution
$-128 + 1 = -127$. (In sign and magnitude the same pattern would mean −1, which shows why you must know which system is in use.)
:::
:::

::: exercise Write a negative number {level=1}
Write −20 in 8-bit two's complement.
::: solution
20 is `00010100`. Inverted: `11101011`. Add 1: `11101100`. Check: $-128 + 64 + 32 + 8 + 4 = -20$. ✓
:::
:::

::: exercise The smallest number {level=1 check="-128"}
What is the smallest number that can be stored in 8-bit two's complement? (Enter the number.)
::: solution
−128, the pattern `10000000`.
:::
:::

::: exercise Subtract by adding {level=2 check="-25"}
Work out $20 - 45$ by adding 20 and −45 in 8-bit two's complement. Show the bits, and give the answer in denary. (Enter the denary answer.)
::: solution
20 is `00010100` and −45 is `11010011` (from [[#ex-minus-45]]). Adding from the right: $0+1 = 1$; $0+1 = 1$; $1+0 = 1$; $0+0 = 0$; $1+1 = 10$ (0, carry 1); $0+0+1 = 1$; $0+1 = 1$; $0+1 = 1$. The result is `11100111`, with no carry out. Reading it: $-128 + 64 + 32 + 4 + 2 + 1 = -25$, and $20 - 45 = -25$. ✓
:::
:::

::: exercise Did it overflow? {level=2}
Add −70 and −80 in 8-bit two's complement. Show the bits, say what is stored, and explain how you can tell that overflow has happened.
::: solution
−70 is `10111010` and −80 is `10110000`. Adding gives `1 01101010`; the carry out of the leftmost bit is discarded, leaving `01101010` = 106. Two negative numbers have given a positive answer, so by [[#thm-signed-overflow]] overflow has happened: the true answer, −150, is below −128. (Note that 106 = −150 + 256.)
:::
:::

::: exercise Find the bug {level=2}
Kai wants a program that prints the 8-bit two's complement pattern for −45. His program prints `11010010`. What is wrong, and how can it be fixed?

```python
n = 45
bits = format(n, "08b")
flipped = ""
for b in bits:
    if b == "0":
        flipped = flipped + "1"
    else:
        flipped = flipped + "0"
print(flipped)
```
::: solution
The program inverts the bits of 45 but forgets to add 1, so it prints the ones' complement. `11010010` is $-128 + 64 + 16 + 2 = -46$, one less than intended. One fix is to add 1 after inverting, for example by turning the pattern into a number and back:

```python
value = (int(flipped, 2) + 1) % 256
print(format(value, "08b"))
```

which prints `11010011`. A simpler fix is to replace the whole program by `print(format(-45 % 256, "08b"))`.
:::
:::

::: exercise From 4 bits to 8 bits {level=3}
In 4-bit two's complement, −6 is `1010`. (a) Check this. (b) Write −6 in 8-bit two's complement. (c) Explain why you can always widen a two's complement number by copying its leftmost bit into the new places on the left (this is called *sign extension*).
::: solution
(a) In 4 bits the place values are −8, 4, 2, 1, so `1010` is $-8 + 2 = -6$. ✓

(b) 6 is `00000110`, inverted `11111001`, plus 1: `11111010`. This is the 4-bit pattern with four extra 1s on the left.

(c) For a positive number the new bits are 0s, which add nothing. For a negative number, compare the old top bit with the new ones. In 4 bits the top bit is worth −8. In 8 bits the five left-hand bits (the four new ones and the old top bit), all 1, are worth $-128 + 64 + 32 + 16 + 8 = -8$. So the new 1s together with the old top bit are worth exactly what the old top bit was worth on its own, and the number does not change. The same is true for any widths.
:::
:::

::: exercise Why not sign and magnitude? {level=3}
Add $+5$ and $-3$ using ordinary binary addition on 8 bits, (a) with both numbers in sign and magnitude and (b) with both in two's complement. Which system gives the right answer?
::: solution
(a) +5 is `00000101` and −3 is `10000011`. Adding gives `10001000`, which in sign and magnitude means −8. Wrong.

(b) +5 is `00000101` and −3 is `11111101`. Adding gives `1 00000010`; discarding the carry leaves `00000010` = 2. Right: $5 - 3 = 2$.

Two's complement gives the correct answer with no extra work, which is why computers use it. Sign and magnitude would need circuits that look at the signs and subtract the smaller magnitude from the larger.
:::
:::

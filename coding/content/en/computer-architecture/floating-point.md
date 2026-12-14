Type `0.1 + 0.2` into Python and it answers `0.30000000000000004`. This is not a bug in Python: the same thing happens in JavaScript, Java, C and on almost every computer in the world. The reason is that the computer stores numbers in binary, and in binary the number $0.1$ cannot be written exactly, any more than $\frac{1}{3}$ can be written exactly as a decimal. The computer stores the nearest number it can, and the tiny difference shows up when the results are printed in full.

In [[data-representation/binary-arithmetic]] and [[data-representation/negative-numbers]] you met whole numbers in binary, including negative numbers in two's complement. This chapter extends binary to numbers with fractional parts. We begin with **fixed point**, where the binary point sits in a fixed place, then move on to **floating point**, where a number is stored as a mantissa and an exponent, like scientific notation. We will convert in both directions, **normalise** numbers, work out the range and precision of a format, and measure the errors that rounding causes — and learn why programmers never test whether two floating point numbers are exactly equal.

## Fixed point binary

In denary, the places after the decimal point are worth $\frac{1}{10}$, $\frac{1}{100}$, $\frac{1}{1000}$, …; in binary, the places after the **binary point** are worth $\frac{1}{2}$, $\frac{1}{4}$, $\frac{1}{8}$, $\frac{1}{16}$, ….

::: definition Fixed point binary {#def-fixed-point}
In a **fixed point** representation, a fixed number of the bits come before the binary point and the rest after it. The place values continue the pattern of halving to the right: $\ldots, 4, 2, 1, \tfrac12, \tfrac14, \tfrac18, \ldots$ In a **two's complement** fixed point number, the leftmost place value is negative, exactly as for whole numbers.
:::

::: example Fixed point to denary {#ex-fixed}
Convert to denary the 8-bit fixed point numbers with four bits before the binary point: (a) $0110.1100$, unsigned; (b) $1010.1000$, two's complement.
::: solution
(a)

| $8$ | $4$ | $2$ | $1$ | . | $\frac12$ | $\frac14$ | $\frac18$ | $\frac1{16}$ |
|---|---|---|---|---|---|---|---|---|
| 0 | 1 | 1 | 0 | . | 1 | 1 | 0 | 0 |

$4 + 2 + \frac12 + \frac14 = 6.75$.

(b) In two's complement the leftmost place is worth $-8$: $1010.1000 = -8 + 2 + \frac12 = -5.5$.
:::
:::

Fixed point is simple and fast — arithmetic is just integer arithmetic with the point remembered — and it is used in many small embedded systems and for money (stored as whole numbers of pence or cents). Its weakness is the fixed trade-off between **range** and **precision**. With 8 bits and 4 after the point, the smallest step is $\frac{1}{16}$ and the largest unsigned value is $15.9375$. Move the point left and the steps get finer but the largest value shrinks; move it right and the opposite happens. A single fixed point format cannot store both the mass of an electron and the mass of the Sun.

### Fractions that binary cannot store

Converting a denary fraction to binary is done by repeated doubling: double the fraction; the whole-number part ($0$ or $1$) is the next bit; keep the fractional part and repeat.

::: example Converting 0.1 to binary {#ex-tenth}
Write $0.1$ in binary.
::: solution
| fraction | doubled | bit |
|---|---|---|
| 0.1 | 0.2 | 0 |
| 0.2 | 0.4 | 0 |
| 0.4 | 0.8 | 0 |
| 0.8 | 1.6 | 1 |
| 0.6 | 1.2 | 1 |
| 0.2 | 0.4 | 0 |
| 0.4 | 0.8 | 0 |
| 0.8 | 1.6 | 1 |
| 0.6 | 1.2 | 1 |

The fraction $0.2$ has appeared again, so the pattern repeats for ever: $0.1 = 0.0\,0011\,0011\,0011\ldots_2$. Any fixed number of bits can store only an approximation to $0.1$.
:::
:::

::: theorem Which fractions are exact in binary {#thm-exact}
A fraction $\frac{p}{q}$ in lowest terms has a binary representation with finitely many bits after the point if and only if $q$ is a power of $2$.
:::

::: proof
If $q = 2^k$, then $\frac{p}{2^k}$ is the whole number $p$ shifted $k$ places to the right, which has at most $k$ bits after the point. Conversely, suppose $x = \frac{p}{q}$ has $k$ bits after the point. Then $2^k x$ is a whole number $n$, so $\frac{p}{q} = \frac{n}{2^k}$, and $p \cdot 2^k = n q$. Since the fraction is in lowest terms, $q$ shares no factor with $p$, so $q$ divides $2^k$ and is therefore a power of $2$.
:::

So $0.75 = \frac34$ and $0.375 = \frac38$ are exact, but $0.1 = \frac{1}{10}$, $0.2 = \frac15$ and $\frac13$ are not, because $10$, $5$ and $3$ are not powers of $2$. This is the root of the `0.1 + 0.2` surprise.

## Floating point

Scientists write very large and very small numbers in **standard form**: the speed of light is $3.00 \times 10^8$ m/s and the mass of an electron is $9.11 \times 10^{-31}$ kg. The digits ($3.00$, $9.11$) carry the precision; the power of ten carries the size. Floating point does the same in binary.

::: definition Floating point representation {#def-float}
A **floating point** number is stored as two parts, the **mantissa** $m$ and the **exponent** $e$, and represents the value

$$
m \times 2^{e}.
$$

In the format used in this chapter (and in AQA and OCR exam questions), both parts are in two's complement. The exponent is a whole number. The mantissa is a fixed point number with the binary point **just after the first bit**, so its first bit is worth $-1$ and the following bits $\frac12, \frac14, \frac18, \ldots$ Unless stated otherwise, our examples use an 8-bit mantissa and a 4-bit exponent.
:::

Think of the exponent as an instruction to **move the binary point**: a positive exponent $e$ moves it $e$ places to the right, a negative exponent moves it to the left. The point "floats", which gives the representation its name.

::: example Floating point to denary {#ex-float-to-denary}
Convert the floating point numbers (a) mantissa $0.1011000$, exponent $0011$; (b) mantissa $1.0100000$, exponent $0010$ to denary.
::: solution
(a) The exponent $0011$ is $3$. Move the point 3 places right: $0.1011000 \to 0101.1000$, which is $4 + 1 + \frac12 = 5.5$. Or with place values: the mantissa is $\frac12 + \frac18 + \frac1{16} = 0.6875$, and $0.6875 \times 2^3 = 5.5$.

(b) The exponent $0010$ is $2$. The mantissa $1.0100000$ is $-1 + \frac14 = -0.75$, so the value is $-0.75 \times 2^2 = -3$. Moving the point instead: $1.0100000 \to 101.00000$, a two's complement number whose leftmost place is now worth $-4$: $-4 + 1 = -3$.

A short Python function does the same calculation, and is a good way to check answers:

```python
def twos(bits):
    """Value of a two's complement bit string."""
    value = int(bits, 2)
    if bits[0] == "1":
        value -= 2 ** len(bits)
    return value

def decode(mantissa, exponent):
    """Mantissa: two's complement with the binary point after the first bit."""
    m = twos(mantissa) / 2 ** (len(mantissa) - 1)
    e = twos(exponent)
    return m * 2 ** e

print(decode("01011000", "0011"))
print(decode("10100000", "0010"))
print(decode("01100110", "1101"))
print(decode("01111111", "0111"), decode("01000000", "1000"))
```

Output:

```text
5.5
-3.0
0.099609375
127.0 0.001953125
```

The last three values anticipate the rest of the chapter: $0.099609375$ is the closest this format can get to $0.1$, and $127$ and $0.001953125$ are its largest value and its smallest positive normalised value.
:::
:::

### Normalisation

The same number can be written in floating point in several ways. In standard form, $3.00 \times 10^8$ and $0.300 \times 10^9$ are equal, but the first is preferred. In binary floating point, $5.5$ is $0.1011000 \times 2^{3}$, but also $0.0101100 \times 2^{4}$ and $0.0010110 \times 2^{5}$. The second and third waste bits of the mantissa on leading zeros, which hold no information, and the third has lost nothing yet only because $5.5$ happens to need few bits.

::: definition Normalised floating point {#def-normalised}
A floating point number is **normalised** when the first two bits of its mantissa are different: $0.1\ldots$ for a positive number, $1.0\ldots$ for a negative number. Equivalently, the mantissa $m$ satisfies $\frac12 \le m < 1$ or $-1 \le m < -\frac12$.
:::

Normalisation has two benefits: it gives each number a **single** representation, and it gives the **greatest precision** possible, because no bit of the mantissa is wasted repeating the sign. (Zero cannot be normalised and is represented specially, usually by an all-zero mantissa.)

::: algorithm Normalising a floating point number {#alg-normalise}
```text
1. Count the places k the mantissa must move LEFT so that its first two bits differ:
       positive: shift until it starts 01   (e.g. 0.0010110 → 0.1011000, k = 2)
       negative: shift until it starts 10   (e.g. 1.1101000 → 1.0100000, k = 2)
   (shifting left fills the right-hand end with 0s)
2. Subtract k from the exponent, so that the value is unchanged
```
:::

Shifting the mantissa left multiplies it by $2^k$; subtracting $k$ from the exponent divides by $2^k$; the two cancel, so the value is the same.

::: example Normalising {#ex-normalise}
Normalise (a) mantissa $0.0101100$, exponent $0101$; (b) mantissa $1.1101000$, exponent $0011$. Check that the values have not changed.
::: solution
(a) Positive, starts $00$. Shift left one place: $0.1011000$. Exponent $5 - 1 = 4 = 0100$. Value before: $0.34375 \times 2^5 = 11$. After: $0.6875 \times 2^4 = 11$. ✓

(b) Negative, starts $11$. Shift left two places: $1.0100000$. Exponent $3 - 2 = 1 = 0001$. Value before: $1.1101000 = -1 + \frac12 + \frac14 + \frac1{16} = -0.1875$, times $2^3$ gives $-1.5$. After: $-0.75 \times 2^1 = -1.5$. ✓

For negative numbers, the leading $1$s play the part of leading $0$s: $1.1101$ and $1.01$ (shifted) represent the same pattern of significant bits, just as $-0.1875 = -\frac{3}{16}$ and $-0.75 = -\frac{3}{4}$ differ only by a power of two.
:::
:::

::: quiz
Which of these 8-bit mantissas are normalised?
- [ ] $0.0110000$
- [x] $1.0110000$
- [x] $0.1100000$
- [ ] $1.1100000$
::: solution
A normalised mantissa starts $01$ (positive) or $10$ (negative). $1.0110000$ and $0.1100000$ qualify. $0.0110000$ (positive, starts $00$) and $1.1100000$ (negative, starts $11$) each waste a bit and could be shifted left one place.
:::
:::

### Converting denary to floating point

::: algorithm Denary to normalised floating point {#alg-to-float}
```text
1. Write the absolute value of the number in fixed point binary
2. Move the binary point so that the number reads 0.1…;
   the exponent is the number of places the point moved LEFT
   (negative if it moved right)
3. Fill the mantissa to its full width with 0s (or round, if there are too many bits)
4. If the number is negative, take the two's complement of the whole mantissa
   (invert every bit and add 1 in the last place); the exponent is unchanged
5. Write the exponent in two's complement with the exponent's number of bits
```
:::

::: example Converting 12.75 and −12.75 {#ex-to-float}
Represent $12.75$ and $-12.75$ as normalised floating point numbers with an 8-bit mantissa and a 4-bit exponent.
::: solution
**Step 1.** $12.75 = 8 + 4 + \frac12 + \frac14 = 1100.11_2$.

**Step 2.** To read $0.110011$, the point moves 4 places left, so the exponent is $4$.

**Step 3.** Mantissa $0.1100110$ (eight bits including the sign bit). **Step 5.** Exponent $0100$.

So $12.75$ is mantissa $01100110$, exponent $0100$.

**For $-12.75$**, step 4: invert $0.1100110$ to get $1.0011001$, add $1$ in the last place: $1.0011010$. The exponent is still $0100$. Check: $1.0011010 = -1 + \frac18 + \frac1{16} + \frac1{64} = -0.796875$, and $-0.796875 \times 2^4 = -12.75$. ✓ The negative mantissa starts $10$, so it is normalised.
:::
:::

## Range, precision and rounding

The two parts of a floating point number do different jobs.

::: theorem Range and precision {#thm-range-precision}
In a floating point format, the number of bits in the **mantissa** determines the **precision** (how many significant bits a value can have), and the number of bits in the **exponent** determines the **range** (how large and how small the values can be). For a fixed total number of bits, increasing one decreases the other.
:::

::: proof
The exponent only moves the point; it does not change the pattern of significant bits, so the number of significant bits that can be stored is set by the mantissa alone. Conversely, the size of the largest and smallest values is set by the largest and smallest powers of two available, $2^{e_{\max}}$ and $2^{e_{\min}}$, and with $k$ exponent bits in two's complement, $e$ runs from $-2^{k-1}$ to $2^{k-1} - 1$: each extra exponent bit roughly doubles $e_{\max}$, squaring the largest value. A fixed total means a bit added to one part is taken from the other.
:::

::: example The limits of an 8 + 4 format {#ex-limits}
With an 8-bit mantissa and a 4-bit exponent, normalised, find the largest positive value, the smallest positive value, and the most negative value.
::: solution
The exponent runs from $1000 = -8$ to $0111 = 7$.

- **Largest:** biggest mantissa, biggest exponent: $0.1111111 \times 2^7 = \frac{127}{128} \times 128 = 127$.
- **Smallest positive (normalised):** smallest normalised positive mantissa, smallest exponent: $0.1000000 \times 2^{-8} = \frac12 \times \frac1{256} = \frac1{512} \approx 0.00195$.
- **Most negative:** $1.0000000 \times 2^7 = -1 \times 128 = -128$.

A result larger than $127$ causes **overflow**; a non-zero result closer to zero than $\frac{1}{512}$ causes **underflow**, and is usually replaced by $0$. Compare a 12-bit integer, whose range is $-2048$ to $2047$ in steps of exactly $1$: floating point gives up range and exactness at the top in exchange for being able to store small fractions.
:::
:::

The representable numbers are not evenly spaced. Between $\frac12$ and $1$, an 8-bit mantissa allows steps of $\frac{1}{128}$; between $64$ and $128$, the same mantissa bits are scaled by $2^7$, and the steps are $1$. The gaps double every time the exponent goes up by one. Floating point keeps the **relative** precision roughly constant — about the same number of significant bits for every size of number — rather than the absolute precision.

::: widget floatline
p: 4
emin: -2
emax: 3
value: 5.3
caption: All the non-negative values of a tiny floating point format with 4 significant bits, on a number line. (This figure uses the IEEE layout described below — a sign bit and a significand $1.xxx$ — rather than a two's complement mantissa, but the spacing is the same.) Notice that the gaps double at each power of two. The value 5.3 cannot be stored: watch it round to the nearest representable number. Try a value between 0 and 1, and then one near the top of the range, and compare the size of the rounding error.
:::

### Measuring rounding errors

When a value cannot be stored exactly, it is **rounded** (to the nearest representable value) or **truncated** (extra bits simply cut off). Either way there is an error.

::: definition Absolute and relative error {#def-error}
If the true value is $x$ and the stored value is $\tilde{x}$, the **absolute error** is $\lvert x - \tilde{x}\rvert$ and the **relative error** is $\dfrac{\lvert x - \tilde{x}\rvert}{\lvert x\rvert}$, often given as a percentage.
:::

::: example Storing 0.1 {#ex-error}
Store $0.1$ as a normalised floating point number with an 8-bit mantissa and a 4-bit exponent, truncating extra bits. Find the stored value and the absolute and relative errors.
::: solution
From [[#ex-tenth]], $0.1 = 0.000110011001\ldots_2$. To read $0.1100110011\ldots$, the point moves 3 places **right**, so the exponent is $-3 = 1101$. Truncating the mantissa to 8 bits gives $0.1100110$. The stored value is

$$
0.1100110_2 \times 2^{-3} = \left(\tfrac12 + \tfrac14 + \tfrac1{32} + \tfrac1{64}\right) \times \tfrac18 = 0.796875 \times 0.125 = 0.099609375 .
$$

Absolute error: $0.1 - 0.099609375 = 0.000390625$. Relative error: $0.000390625 / 0.1 = 0.00390625 \approx 0.39\%$.

Python's own floats are far more precise, but the principle is the same. `Fraction` shows the exact value Python stores for $0.1$:

```python
from fractions import Fraction
import math

print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(math.isclose(0.1 + 0.2, 0.3))
print(Fraction(0.1))
print(f"{0.1:.25f}")
```

Output:

```text
0.30000000000000004
False
True
3602879701896397/36028797018963968
0.1000000000000000055511151
```

The stored value is a fraction whose denominator is $2^{55}$, a little *more* than $0.1$; with $0.2$ also stored slightly high, the rounded sum lands on the number just above the one nearest $0.3$. `math.isclose` checks whether two floats are equal to within a small relative tolerance — by default, about nine significant digits.
:::
:::

::: warning Never test floats with ==
Because almost every floating point result is rounded, two calculations that "should" give the same number often differ in the last bit. The test `0.1 + 0.2 == 0.3` is `False`, and a loop such as `x = 0.0` / `while x != 1.0: x = x + 0.1` never stops: after ten additions `x` is `0.9999999999999999`, which is not equal to `1.0`, and after that it only gets further away. Compare with a tolerance (`math.isclose(a, b)` or `abs(a - b) < 1e-9`), count with integers and divide at the end, and for money, store whole numbers of pence or use Python's `decimal` module.
:::

Rounding errors are usually tiny, but they **accumulate**. Adding $0.1$ a million times in single precision does not give $100\,000$; subtracting two nearly equal numbers can wipe out almost all the correct digits (**cancellation**); and an error in a value that is used again and again grows with every use.

::: application The Patriot missile clock
In the Gulf War of 1991, a Patriot missile battery at Dhahran in Saudi Arabia failed to intercept an incoming missile, which killed 28 soldiers. The system counted time in tenths of a second as an integer, and converted it to seconds by multiplying by $0.1$ stored in a 24-bit fixed point register. The stored $0.1$ was too small by about $0.000000095$. That error is negligible once, but multiplied by the number of tenths of a second in 100 hours of continuous running it had grown to about $0.34$ seconds, during which the incoming missile travelled more than half a kilometre, and the system looked for it in the wrong place. The fix, a software update, arrived the day after the attack.
:::

## IEEE 754: floating point in real computers

Real computers use the floating point formats of the **IEEE 754** standard. They differ in detail from the exam format above:

- a separate **sign bit** and a mantissa (called the **significand**) stored as a magnitude, not in two's complement;
- normalised significands of the form $1.xxx\ldots$, with the leading $1$ not stored at all (a free extra bit of precision);
- the exponent stored with a **bias** (a fixed number added to it) instead of in two's complement;
- special patterns for $0$, $\pm\infty$ and "not a number" (NaN), and **subnormal** numbers that fill the gap near zero.

| format | total bits | sign | exponent | stored significand | significant decimal digits | largest value |
|---|---|---|---|---|---|---|
| single precision (`float` in C) | 32 | 1 | 8 | 23 | about 7 | about $3.4 \times 10^{38}$ |
| double precision (Python `float`) | 64 | 1 | 11 | 52 | about 15–16 | about $1.8 \times 10^{308}$ |

The ideas are exactly those of this chapter: a mantissa for precision, an exponent for range, normalisation for uniqueness and precision, and rounding for every result that does not fit. The standard also fixes *how* results are rounded, so that the same calculation gives the same answer on every computer that follows it.

::: history
Konrad Zuse's Z3, completed in Berlin in 1941, already used binary floating point numbers, with a mantissa and an exponent, in its relay arithmetic unit. For the next forty years every manufacturer chose its own format and its own rules for rounding, so the same program could give different answers on different machines. In the late 1970s a committee of the Institute of Electrical and Electronics Engineers, strongly shaped by William Kahan of the University of California, Berkeley, designed a common standard; IEEE 754 was published in 1985 and is followed by almost every processor made since. Kahan received the Turing Award in 1989 for this work.
:::

## Where this leads

Floating point arithmetic is done in the processor by a **floating point unit**, an ALU for mantissas and exponents ([[computer-architecture/processor-architecture]]). In programming, the lessons of this chapter — never compare floats for equality, beware of accumulated error, use integers or decimals for money — apply in every language. The mathematics of rounding error, and how to design calculations that keep it small, is the subject of numerical analysis: see the [Computer Science Atlas](/a/cs/) for more.

::: summary
- Places after the binary point are worth $\frac12, \frac14, \frac18, \ldots$; a fraction is exact in binary only if its denominator (in lowest terms) is a power of $2$, so $0.1$ is not.
- Fixed point keeps the binary point in one place: simple and fast, but with a fixed trade-off between range and precision.
- Floating point stores a mantissa $m$ and an exponent $e$ for the value $m \times 2^e$; in exam formats both are two's complement, with the mantissa's point after its first bit.
- A normalised mantissa starts $01$ (positive) or $10$ (negative): one representation per number and maximum precision. Normalise by shifting the mantissa left $k$ places and subtracting $k$ from the exponent.
- More mantissa bits give more precision; more exponent bits give more range; the spacing between values doubles at each power of two.
- Absolute error $= \lvert x - \tilde x\rvert$; relative error $= \lvert x - \tilde x\rvert / \lvert x\rvert$. Errors accumulate, so never compare floats with `==`.
- Real computers use IEEE 754: sign bit, biased exponent, hidden leading 1; Python's `float` is double precision, about 15–16 significant digits.
:::

## Exercises

::: exercise Fixed point {level=1 check="6.75"}
Convert the unsigned fixed point number $0110.1100$ (four bits before the point) to denary. (Enter the number.)
::: solution
$4 + 2 + \frac12 + \frac14 = 6.75$. (This is the number of [[#ex-fixed]]; check that you can also write $6.75$ back in binary: $6 = 110$, $0.75 = 0.11$.)
:::
:::

::: exercise Floating point to denary {level=1 check="2.375"}
A floating point number has mantissa $0.1001100$ and exponent $0010$. What is its value in denary? (Enter the number.)
::: solution
The exponent is $2$: move the point two places right, $0.1001100 \to 010.01100 = 2 + \frac14 + \frac18 = 2.375$. Or: mantissa $\frac12 + \frac1{16} + \frac1{32} = 0.59375$, times $4$ gives $2.375$.
:::
:::

::: exercise A negative value {level=1 check="-10"}
A floating point number has mantissa $1.0110000$ and exponent $0100$. What is its value? Is it normalised? (Enter the value.)
::: solution
Mantissa: $-1 + \frac14 + \frac18 = -0.625$. Exponent: $4$. Value: $-0.625 \times 16 = -10$. The mantissa starts $10$, so it is normalised.
:::
:::

::: exercise Denary to floating point {level=2}
Represent (a) $19.5$ and (b) $-0.3125$ as normalised floating point numbers with an 8-bit mantissa and a 4-bit exponent.
::: solution
(a) $19.5 = 10011.1_2$. The point moves 5 places left to give $0.100111$, so the exponent is $5 = 0101$. Mantissa $0.1001110$. Answer: $01001110$, $0101$. Check: $0.1001110 = 0.609375$, times $32$ is $19.5$. ✓

(b) $0.3125 = \frac{5}{16} = 0.0101_2$. The point moves 1 place **right** to give $0.101$, so the exponent is $-1 = 1111$. Mantissa for $+0.3125$: $0.1010000$. Two's complement for the negative: invert to $1.0101111$, add $1$: $1.0110000$. Answer: $10110000$, $1111$. Check: $1.0110000 = -1 + \frac14 + \frac18 = -0.625$, times $2^{-1}$ is $-0.3125$. ✓
:::
:::

::: exercise Normalise {level=2}
Normalise the floating point number with mantissa $0.0011010$ and exponent $0110$, and give its value.
::: solution
The mantissa starts $00$ and must move 2 places left to start $01$: $0.1101000$. The exponent becomes $6 - 2 = 4 = 0100$. Value: $0.1101_2 = 0.8125$, times $2^4$: $13$. Before normalising: $0.0011010_2 = 0.203125$, times $2^6 = 13$. ✓ Same value, but the normalised form has two more bits free for precision.
:::
:::

::: exercise Find the bug {level=2}
This program is meant to print $0.0, 0.1, 0.2, \ldots, 1.0$ and stop. Explain why it never stops, and fix it.

```python
x = 0.0
while x != 1.0:
    print(x)
    x = x + 0.1
```
::: solution
After ten additions of the stored value of $0.1$, `x` is `0.9999999999999999`, not `1.0`, because every addition is rounded. The test `x != 1.0` is still true, and from then on `x` only moves further from $1.0$, so the loop never ends. Fix it by counting with an integer and computing `x` from it:

```python
for i in range(11):
    x = i / 10
    print(x)
```

Now there is no accumulated error — each `x` is a single division, correctly rounded — and the loop stops after exactly 11 values, the last being `1.0`. Using `while x < 1.05:` would also stop, but counting with integers is clearer and more reliable.
:::
:::

::: exercise Error in storing a value {level=3 check="0.000390625"}
Using an 8-bit mantissa and a 4-bit exponent, with truncation, what is the absolute error when $0.1$ is stored? Then find the absolute error when $0.2$ is stored. Explain the relationship. (Enter the absolute error for $0.1$.)
::: solution
From [[#ex-error]], $0.1$ is stored as $0.099609375$, an absolute error of $0.000390625$.

$0.2 = 0.00110011\ldots_2$, which normalises to $0.1100110 \times 2^{-2}$ (the same mantissa, exponent one larger), stored as $0.19921875$: an absolute error of $0.00078125$, twice as large. The *relative* error is the same, $0.39\%$, because $0.2$ is exactly twice $0.1$ and the stored values have the same mantissa: multiplying by $2$ only changes the exponent. Absolute errors scale with the size of the number; relative errors depend only on the mantissa.
:::
:::

::: exercise Choosing a format {level=3}
A designer has 12 bits for a floating point number. Compare format A (8-bit mantissa, 4-bit exponent) with format B (6-bit mantissa, 6-bit exponent): give the largest positive value of each and the gap between $1$ and the next representable number above it. Which would you choose for measuring distances in a game world from a few centimetres to thousands of kilometres, in metres?
::: solution
**A:** exponents $-8$ to $7$; largest $0.1111111 \times 2^7 = 127$. Near $1$: $1 = 0.1000000 \times 2^1$, and the next number is $0.1000001 \times 2^1 = 1.015625$, a gap of $\frac{1}{64} = 0.015625$.

**B:** exponents $-32$ to $31$; largest $0.11111 \times 2^{31} = \frac{31}{32} \times 2^{31} = 2\,080\,374\,784$. Near $1$: $1 = 0.10000 \times 2^1$, the next is $0.10001 \times 2^1 = 1.0625$, a gap of $\frac1{16} = 0.0625$.

A cannot store even $1000$ m ($127$ is its limit), so it is ruled out. B reaches billions and its smallest values are tiny, so it covers centimetres to thousands of kilometres — but with only 5 bits after the mantissa's point, positions are coarse: around $100$ km from the origin ($2^{16} < 100\,000 < 2^{17}$, so the exponent is $17$) neighbouring values are $2^{17-5} = 4096$ m apart. In practice neither would do: games use at least 32-bit floats, which have 24 significant bits *and* a large range. The exercise shows the trade-off of [[#thm-range-precision]]: B buys range with precision.
:::
:::

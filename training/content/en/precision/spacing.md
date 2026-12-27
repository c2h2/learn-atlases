A diagnostic printout shows a nonzero gradient and a nonzero learning rate. The optimizer even reports a requested change of 0.002. Load the stored parameter after the step and it is still exactly one. Before blaming the update code, find the two numbers that the destination format can actually store on either side of the requested result.

The lab models positive normal binary numbers with a chosen number of fraction bits. It begins at a power of two and considers small positive increments, keeping the entire experiment within one exponent interval. There is no simulated overflow, subnormal region or stochastic rounding in this figure.

## Read the binary grid {#section-1}

::: definition Fraction bits and spacing {#spacing-1}
A normal value between $2^e$ inclusive and $2^{e+1}$ exclusive can be written as $2^e(1+j2^{-b})$ for integers $0\le j<2^b$ in a format with $b$ fraction bits. The leading one is implicit. The distance between adjacent grid points in this interval is one unit in the last place, or **ULP**, measured here in the upward direction.
:::

$$
\Delta=2^{e-b}.
$$

::: example Locate the first two points {#ex-spacing-1}
Take $e=0$ and $b=7$. Which two values surround 1.002?
::: solution
The spacing is $2^{-7}=0.0078125$. The two values are 1 and 1.0078125. Their midpoint is 1.00390625. A request for 1.002 lies closer to one and therefore leaves the stored parameter unchanged.
:::
:::

::: definition Round to nearest with ties to even {#spacing-2}
Choose the closer representable neighbour. At an exact midpoint choose the neighbour whose retained significand has an even least significant integer coefficient. In this lab the starting grid index is even, so a request at exactly half an upward ULP returns the starting value.
:::

::: example Count the effective update {#ex-spacing-2}
Change to ten fraction bits at the same starting weight. What becomes of the 0.002 increment?
::: solution
The spacing is $1/1024$. The request spans 2.048 grid steps, which rounds to two. The actual increment is $2/1024=0.001953125$, a small downward discrepancy that survives only because there are enough fraction bits.
:::
:::

## Separate relative and absolute size {#section-2}

::: theorem Relative resolution at a power of two {#spacing-3}
Suppose an increment is a fixed nonnegative fraction $r$ of the starting weight $2^e$. Within the same exponent interval the number of upward grid steps requested equals $r2^b$. Changing the starting exponent alone leaves that count unchanged.
:::

::: proof
Divide the requested increment $r2^e$ by the spacing $2^{e-b}$. The factor $2^e$ cancels. In contrast, a fixed absolute increment crosses fewer steps when the exponent grows. State which experiment you are running before interpreting a stationary arrow.
:::

::: widget spacing
bits: 7
power: 0
amount: 2
caption: At seven fraction bits and increment 2 thousandths, move the exponent from 0 to 5. Watch the spacing change while the requested marker stays at 0.256 ULP. Compare with ten fraction bits. Now return to seven and try increments of 3.9 and 4.0 thousandths to locate the first rounding transition.
:::

::: application Compare direct storage and a master copy in Python
Construct a classroom quantizer for positive numbers using the local grid. Apply the same small increment repeatedly. In one loop round after every addition. In the other keep a higher-precision master value and round only the value sent to the simulated forward computation.
:::

```python
from math import floor, log2
def store(x, bits):
    step = 2.0**(floor(log2(x))-bits)
    return round(x/step)*step
direct = master = 1.
for t in range(1, 6):
    direct = store(direct+0.002, 7)
    master += 0.002
    print(t, direct, store(master, 7))
assert direct == 1. and store(master, 7) > 1.
assert store(1+2**-8, 7) == 1.
```

The master copy crosses the first midpoint after two increments. The low-precision view moves in visible steps while the master retains the accumulated change. The direct copy starts each attempt from exactly one, so the small increments never accumulate in that path.

## Inspect the boundary itself {#section-3}

::: example Going down from one {#ex-spacing-3}
With seven fraction bits, what is the immediate predecessor of one in this model?
::: solution
Just below one the exponent is $-1$. The spacing there is $2^{-8}$, so the predecessor is 0.99609375. It is twice as close to one as the next point above it. A symmetric estimate around a power of two needs both spacings.
:::
:::

::: example Two ways to lose a step {#ex-spacing-4}
A gradient is well represented before the optimizer is called, yet a parameter addition rounds away. Will multiplying the training loss by a scale and undoing it before the optimizer solve this by itself?
::: solution
After unscaling, the same tiny requested addition reaches the same destination grid. Loss scaling addresses small intermediate gradients. A higher-precision accumulation or parameter state addresses this separate storage problem.
:::
:::

::: warning
The number of fraction bits is only one property of a real format. Also document the exponent range, treatment of subnormals, accumulator precision and every point where casting occurs. The diagram models a single rounding near the stated positive weight.
:::

::: history Examining bfloat16 (2019)
Kalamkar and collaborators examined a 16-bit format with a larger exponent field and shorter fraction than binary16. Its trade-off is visible when an update is small relative to a weight. See [A Study of BFLOAT16 for Deep Learning Training](https://arxiv.org/abs/1905.12322).
:::

::: quiz
At starting value one, which change makes the upward grid spacing half as large?

- [ ] Double the requested increment.
- [x] Add one fraction bit.
- [ ] Remove one fraction bit.
::: solution
The spacing contains the factor $2^{-b}$, which halves when $b$ increases by one.
:::
:::

::: summary
- Count fraction bits separately from the leading bit.
- Compare an update with the local spacing.
- Check the two sides of an exponent boundary.
- Trace where rounding enters a repeated update.
:::

## Exercises {#exercises}

::: exercise {#try-spacing-1 level=1 check="1/8"}
With $e=0$ and $b=3$, what is the upward spacing?
::: solution
Use $2^{-3}=0.125$.
:::
:::

::: exercise {#try-spacing-2 level=1 check="32/125"}
How many grid steps does a relative increment of 0.002 span at seven fraction bits?
::: solution
Multiply 0.002 by 128 to get 0.256.
:::
:::

::: exercise {#try-spacing-3 level=1 check="2"}
How many upward steps are stored for a request of 2.048 ULP?
::: solution
Round to the nearest integer, two.
:::
:::

::: exercise {#try-spacing-4 level=2 check="1/4"}
With $e=5$ and $b=7$, find the upward spacing.
::: solution
Subtract the exponents to get $2^{-2}=0.25$.
:::
:::

::: exercise {#try-spacing-5 level=2}
Which way does a request at 1.5 grid steps from an even starting index round?
::: solution
The neighbours have relative indices one and two. The second has an even retained coefficient, so it rounds to two steps.
:::
:::

::: exercise {#try-spacing-6 level=2}
Why inspect the stored weight and the proposed update separately?
::: solution
A valid optimizer computation may propose a change below the storage resolution. Logging only gradients and the proposed change would miss its disappearance.
:::
:::

::: exercise {#try-spacing-7 level=3}
Determine how many constant increments of 0.001 a high-precision master starting at one needs before its seven-bit rounded view first changes.
::: hint
Compare their total with the upward midpoint.
:::
::: solution
Three increments give 0.003, below 0.00390625. Four give 0.004, above it. The first visible move is on step four.
:::
:::

::: exercise {#try-spacing-8 level=3}
Explain why increasing the exponent range alone cannot resolve a small relative increment near one.
::: solution
The normalized numbers immediately above one all have exponent zero. Their separation depends only on the fraction width. More exponents extend the available magnitudes elsewhere without adding points in this interval.
:::
:::

A training trace contains two gradients that both matter. The smaller is $2^{-26}$ and the larger is eight. Storing the first directly in binary16 can turn it into zero. Multiplying everything by a large power of two brings it back, yet multiplying by too much pushes the second outside the finite range. You need an interval of possible scales, not simply the largest one available.

We will use the range of IEEE binary16 as summarized in [Train with Mixed Precision](https://docs.nvidia.com/deeplearning/performance/mixed-precision-training/index.html). The lab assumes round-to-nearest with ties to even, preserved subnormals and exact powers of two for the small input. The displayed range test concerns two representative values. An actual backward pass has many other intermediate values to inspect.

## Identify the three boundaries {#section-1}

::: definition Normal and subnormal values {#lossscale-1}
A positive **normal** binary16 number has a leading one in its significand and a minimum normal exponent of $-14$. The smallest positive normal is $2^{-14}$. Smaller **subnormal** values use a fixed absolute spacing of $2^{-24}$. The smallest positive subnormal is one such step above zero.
:::

::: example Pin down the low end {#ex-lossscale-1}
What happens to exact inputs $2^{-24}$, $2^{-25}$ and $2^{-26}$ under the stated rounding rule?
::: solution
The first is represented exactly. The second lies halfway between zero and the smallest subnormal. The even coefficient is zero, so it rounds to zero. The third is even closer to zero. The lab’s integer powers let us classify this boundary unambiguously.
:::
:::

::: definition Loss scale {#lossscale-2}
A **loss scale** $S=2^p$ multiplies the scalar objective before the backward pass. For a constant scale the chain rule multiplies the corresponding derivatives by $S$. Divide them back by $S$ in adequate precision before using the gradients for an optimizer update or comparing their norms with an unscaled limit.
:::

::: example Pin down the high end {#ex-lossscale-2}
Why is a scaled maximum of 65,536 too large?
::: solution
The largest finite binary16 value is $(2-2^{-10})2^{15}=65{,}504$. The value 65,536 is $2^{16}$ and overflows the format. The diagram marks the approximate upper boundary at exponent sixteen and tests the actual scaled maximum against 65,504.
:::
:::

## Solve the scale interval {#section-2}

::: theorem Feasible powers for normal storage {#lossscale-3}
If the smallest desired nonzero magnitude is exactly $2^s$ and the largest is $G>0$, a sufficient range for keeping both within finite normal magnitudes is the integer interval below. It may be empty.
:::

$$
-14-s\le p\le\left\lfloor\log_2(65504/G)\right\rfloor.
$$

::: proof
For the small value require $2^{s+p}\ge2^{-14}$ and compare exponents. For the large value require $G2^p\le65504$, divide by $G$ and take a base-two logarithm. Round the upper bound down because only integral powers are available. To permit subnormal storage of the small power instead, replace $-14$ by $-24$.
:::

::: widget lossscale
power: 12
small: -26
large: 8
caption: Set the small exponent to −26 and the maximum to 8. Sweep powers 1, 2, 11, 12 and 13. Identify the first nonzero small value, the first normal small value and the first overflowing maximum. At power 12 change the maximum to 16. What happens to the feasible normal interval?
:::

::: example One workable normal scale {#ex-lossscale-3}
What interval results at the defaults?
::: solution
The small gradient requires $p\ge12$. The large gradient gives $p\le\lfloor\log_2(8188)\rfloor=12$. At this single common power the values become $2^{-14}$ and 32,768. At 13 the maximum reaches 65,536. Raising the original maximum to sixteen makes the normal interval empty.
:::
:::

::: application Inspect actual casts in Python
Convert a pair of scaled values to NumPy half precision and test for finite results. Convert back to higher precision before dividing. The example deliberately suppresses conversion warnings inside this short probe while testing the outcome explicitly.
:::

```python
import numpy as np
g = np.array([2.**-26, 8.])
for p in (1, 2, 11, 12, 13):
    with np.errstate(over="ignore", under="ignore"):
        half = (g*(2**p)).astype(np.float16)
    finite = bool(np.isfinite(half).all())
    recovered = half.astype(np.float64)/(2**p) if finite else None
    if p == 12:
        assert np.array_equal(recovered, g)
    print(p, half.astype(float).tolist(), finite)
```

A finite flag can still accompany a zeroed small value. Test the nonzero coverage of representative gradients separately. Increasing the scale after values have already rounded to zero cannot reconstruct their original magnitudes.

## Decide whether an update may proceed {#section-3}

::: example An overflow on one replica {#ex-lossscale-4}
A synchronous run detects an infinite scaled gradient on one worker. The other replicas see finite values. How should a coordinated skip policy behave?
::: solution
Combine the finite-status decisions before applying the step. Under this policy every replica skips the same update, discards the affected accumulated gradients and adjusts the scale consistently. Preserve the previous weights and moments. Record the attempted batch and the successful-update counter separately.
:::
:::

::: warning
Keep the same scale across contributions that are added before unscaling. Different hardware paths may flush subnormals to zero. A scale chosen from the two endpoint magnitudes cannot guarantee that every internal multiplication and reduction stays finite. Inspect intermediate tensors when the interval test and training trace disagree.
:::

::: history Mixed precision training (2017)
Micikevicius and collaborators described a combination of half-precision operations, higher-precision accumulation and loss scaling. Each part addresses a different numerical issue. See [Mixed Precision Training](https://arxiv.org/abs/1710.03740).
:::

::: quiz
Why undo scaling before clipping against the original norm limit?

- [x] Scaling multiplies the norm by the same positive factor.
- [ ] Scaling changes only the sign.
- [ ] The norm is always unchanged.
::: solution
A fixed threshold applied to the scaled norm can shrink gradients that were already within the intended limit.
:::
:::

::: summary
- Name the smallest normal, smallest subnormal and finite maximum.
- Solve both endpoint inequalities.
- Test finite status and nonzero coverage separately.
- Coordinate skips and record the scale.
:::

## Exercises {#exercises}

::: exercise {#try-lossscale-1 level=1 check="-14"}
What is the base-two exponent of the smallest positive normal binary16 value?
::: solution
The exponent is negative fourteen.
:::
:::

::: exercise {#try-lossscale-2 level=1 check="2"}
At what power does $2^{-26}$ first reach the smallest positive subnormal?
::: solution
Solve $-26+p=-24$ to obtain two.
:::
:::

::: exercise {#try-lossscale-3 level=1 check="12"}
At what power does that value become normal?
::: solution
Solve $-26+p=-14$ to obtain twelve.
:::
:::

::: exercise {#try-lossscale-4 level=2 check="32768"}
A gradient of eight is scaled by $2^{12}$. What is the result?
::: solution
Multiply eight and 4,096 to get 32,768.
:::
:::

::: exercise {#try-lossscale-5 level=2 check="11"}
For a maximum of sixteen, find the largest allowed integral power under the finite-limit test.
::: solution
At power eleven the result is 32,768. Twelve gives 65,536, so eleven is the maximum.
:::
:::

::: exercise {#try-lossscale-6 level=2}
Why can a finite scaled gradient still need investigation?
::: solution
Zero is finite. Underflow may have erased some small entries without producing an infinity or invalid number.
:::
:::

::: exercise {#try-lossscale-7 level=3}
At $s=-36$ and $G=64$, can one power keep the small value nonzero without exceeding the maximum?
::: hint
Compare the subnormal lower bound and finite upper bound.
:::
::: solution
The lower bound is twelve and the upper bound is nine. No common power works. Consider higher precision along the affected paths and remeasure the range.
:::
:::

::: exercise {#try-lossscale-8 level=3}
Two microbatches used scales 64 and 128 and the gradients were added before a single division by 128. What is the effective sum?
::: solution
It is $g_1/2+g_2$. The first contribution is underweighted. Recover separate unscaled values if available or recompute the accumulation consistently.
:::
:::

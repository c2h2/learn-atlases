An evaluation pipeline adds 256 identical, exactly representable losses to a running total of one. The result is still one. A second implementation sums the 256 contributions in a separate buffer and then adds the original one. It reports 1.0625. Both pipelines saw all 257 inputs in the same format. The difference appeared between additions.

In exact arithmetic the sum is independent of grouping. A floating-point accumulator must repeatedly map intermediate results back to a finite grid of representable values. The lab gives the accumulator a limited fraction width but allows the exponent to grow or shrink as needed. All inputs are positive.

## Locate the first missing contribution {#section-1}

::: definition Rounded accumulation {#sum-1}
Write $\mathrm{fl}_b(x)$ for rounding to the nearest binary value with $b$ fraction bits and ties to even. A **rounded accumulator** starting at $s_0$ follows $s_j=\mathrm{fl}_b(s_{j-1}+u_j)$. The next addition receives the rounded result of the previous one.
:::

::: example A lost quarter-step {#ex-sum-1}
Set $b=10$ and consider adding $u=2^{-12}$ to one. What fraction of the next grid interval does the increment span?
::: solution
Above one the spacing is $2^{-10}$. The ratio $2^{-12}/2^{-10}$ is one quarter. The exact result lies closer to one than to the next representable value, so the increment vanishes in storage.
:::
:::

::: theorem Stagnation under a repeated small increment {#sum-2}
If a fixed positive $u$ satisfies $\mathrm{fl}_b(s+u)=s$, then repeating that operation any finite number of times from $s$ leaves the stored accumulator unchanged, even when the exact total increase exceeds many local grid steps.
:::

::: proof
The first addition returns $s$. The second therefore receives the same operands and returns $s$ again. Induction repeats the argument for every remaining addition. There is no separate state carrying the fractional part discarded on the previous step.
:::

::: example Count all the lost steps {#ex-sum-2}
How many local grid steps should 256 increments of $2^{-12}$ add at one?
::: solution
Their exact sum is $256/4096=1/16$. Dividing by the spacing $1/1024$ gives 64 grid steps. The correct total 1.0625 is itself representable. The rounding path prevented the accumulator from ever reaching that representable answer.
:::
:::

## Change the reduction order {#section-2}

::: definition Small-first reduction {#sum-3}
Collect the small inputs into their own partial sum starting from zero and combine with the larger value only once at the end. This **small-first** strategy can preserve contributions because the local grid is finer near a smaller partial sum. The partial sum itself still has finite precision.
:::

::: widget sum
power: -12
count: 256
bits: 10
caption: Set increment exponent −12, count 256 and fraction bits 10. Compare the flat blue trace with the orange trace and exact reference. The orange trace shows the result you would obtain by combining the partial sum with one at each possible stopping point. Reduce the fraction bits to five and inspect the new plateau.
:::

::: example Why ten bits work here {#ex-sum-3}
Can the partial sum of 256 identical increments be built exactly with ten fraction bits?
::: solution
Every partial sum is an integer from one through 256 times $2^{-12}$. Each such integer needs at most nine significant binary digits, and the format has eleven including the implicit leading bit. Scaling by a power of two changes only the exponent. The final addition gives 1.0625 exactly.
:::
:::

::: application Emulate the accumulator in Python
Use the exponent of each positive intermediate result to recompute its own grid spacing. Round the sum after every operation. Print the small-only accumulator too, which reveals losses hidden by the last addition of one.
:::

```python
from math import floor, log2
def rounded(x,b):
    step = 2.**(floor(log2(x))-b)
    return round(x/step)*step
def compare(b, n=256, u=2.**-12):
    a, small = 1., 0.
    for _ in range(n):
        a = rounded(a+u, b)
        small = rounded(small+u, b)
    return a, rounded(1+small,b), 1+n*u, small
assert compare(10)[:3] == (1., 1.0625, 1.0625)
for b in (5, 7, 10, 11, 12):
    print(b, compare(b))
```

At eleven fraction bits each direct addition is exactly a half-step above one. Ties go to the even starting point, so adding one extra fraction bit to the default makes no difference to that path. At twelve bits each increment occupies a whole local step.

## Identify a second rounding boundary {#section-3}

::: example Why five bits can defeat both methods {#ex-sum-4}
At five fraction bits, what stops the small-first sum after 64 terms?
::: solution
The partial sum reaches $64\times2^{-12}=2^{-6}$. Its next spacing is $2^{-11}$, so each new increment is half a step and rounds away at this even index. Adding the retained $2^{-6}$ to one then encounters a second midpoint, since the spacing there is $2^{-5}$. The stored total is again one.
:::
:::

::: application A cancellation test for a reduction kernel
Use ten fraction bits and three exactly representable inputs, $2048$, $1$ and $-2048$. At 2048 the next larger representable number is 2050. Ties to even round 2049 back to 2048, so the written order gives zero. Add the two large terms first and the result is one. Both orders use the same operands and two additions. Keep this signed case beside the all-positive loss test when checking sums of gradient contributions.
:::

::: warning
Actual kernels may use wider accumulators, tree reductions or fused operations. Compare the specified arithmetic path before predicting a run’s error from its input format. With mixed signs, cancellation can make a small absolute discrepancy large relative to the final sum. Rounding order alone can explain a difference between two runs.
:::

::: history Mixed storage and accumulation
The training recipe studied in [Mixed Precision Training](https://arxiv.org/abs/1710.03740) assigns higher precision to accumulation in important operations. The grid experiment explains why a wider accumulator can matter even when every individual input is exactly representable in the narrower format.
:::

::: quiz
Which observation specifically diagnoses loss during a reduction?

- [ ] The exact final value exceeds all possible magnitudes.
- [x] All inputs and the exact total are representable, yet different summation orders give different results.
- [ ] Two input lists contain different values.
::: solution
The second case isolates intermediate rounding with input values held fixed.
:::
:::

::: summary
- Specify accumulator precision and rounding order.
- Test the first lost increment.
- Compare a partial sum with the direct sum.
- Inspect whether a later combination hides earlier losses.
:::

## Exercises {#exercises}

::: exercise {#try-sum-1 level=1 check="256"}
How many equal additions are made at the defaults?
::: solution
The count control is 256.
:::
:::

::: exercise {#try-sum-2 level=1 check="1/4"}
At ten fraction bits, how many upward grid steps at one does $2^{-12}$ span?
::: solution
Divide by $2^{-10}$ to get 0.25.
:::
:::

::: exercise {#try-sum-3 level=1 check="1/16"}
Sum 256 increments of $2^{-12}$ exactly.
::: solution
The product is $1/16=0.0625$.
:::
:::

::: exercise {#try-sum-4 level=2 check="64"}
How many ten-bit grid steps above one equal that total increment?
::: solution
Multiply 0.0625 by 1,024 to get 64.
:::
:::

::: exercise {#try-sum-5 level=2 check="12"}
What minimum fraction width makes $2^{-12}$ one whole step at one?
::: solution
Set $2^{-b}=2^{-12}$ to obtain twelve.
:::
:::

::: exercise {#try-sum-6 level=2}
Why does summing small values first sometimes help?
::: solution
The partial sum can use a smaller exponent, giving a finer absolute grid. Several contributions then become one larger input to the final addition.
:::
:::

::: exercise {#try-sum-7 level=3}
How many rounds of equal-size pairwise summation combine 256 small inputs?
::: hint
Each round halves the count.
:::
::: solution
Eight rounds suffice because $2^8=256$. For identical powers of two and enough exponent range, each doubling along this balanced tree is exact.
:::
:::

::: exercise {#try-sum-8 level=3}
How would you test whether a changed worker count affects reported loss through summation order?
::: solution
Freeze the per-target costs and their IDs. Pool the same values with the two worker groupings and compare with a high-precision reference. Verify equal counts first so a dropped example cannot masquerade as rounding.
:::
:::

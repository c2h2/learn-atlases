Two replays show the same loss to four decimal places for sixteen updates. At update eighteen a comparison test fails. Does the failure tell you where to begin looking? An early difference can grow for many steps before it crosses a chosen threshold. A change of input identifier is meaningful even when the rounded losses happen to match.

This lesson separates three questions. When did an exact field first change? When did two stored numerical values first differ at all? When did the difference violate the tolerance promised by the experiment? We will design a trace that can answer all three without assuming the last question diagnoses the first cause.

## Decide which fields must match {#section-1}

::: definition Discrete replay contract {#drift-1}
A discrete trace records ordered document occurrences, token identifiers, masks, shapes, accepted-update counters and configuration choices. For a test of identical execution inputs, these fields require exact agreement. Equal totals alone cannot establish that two batches have the same contents.
:::

::: definition Numerical tolerance {#drift-2}
For a finite measured value $x$ and a finite reference $y$, one common convention accepts a result when $\lvert x-y\rvert\le a+r\lvert y\rvert$, with nonnegative absolute tolerance $a$ and relative tolerance $r$. The lab isolates the absolute term by setting $r=0$. It uses $a=10^q$ for slider exponent $q$.
:::

::: example Compare two scales {#ex-drift-1}
Choose $a=10^{-6}$ and $r=10^{-4}$. Is an absolute difference of 0.001 acceptable near reference values zero and 100?
::: solution
Near zero the allowance is just $10^{-6}$ at a zero reference, so the difference fails. At 100 the allowance is $0.010001$, so it passes. Choosing which quantity serves as reference is part of this rule.
:::
:::

::: example Check a changed example {#ex-drift-2}
Two batches have equal length and loss. The ordered IDs are $[5,7,9]$ and $[5,9,7]$. Which comparison should fail?
::: solution
The exact sequence fails at the second position. The multisets match and a symmetric reduction could yield identical loss. Verify whether the experiment promised the same order, then inspect packing and any transformations tied to row positions.
:::
:::

## Locate the first threshold crossing {#section-2}

::: theorem First crossing in a doubling trace {#drift-3}
In our constructed example the absolute difference is zero before step $k$, begins at $d>0$ and doubles after every subsequent update. For tolerance $a>0$, the first violation occurs at the smallest nonnegative integer offset $j$ for which $d\,2^j>a$.
:::

$$
j=\max\left(0,\left\lfloor\log_2(a/d)\right\rfloor+1\right).
$$

::: proof
Take logarithms of the strict inequality. The exponent must be greater than $\log_2(a/d)$. The smallest integer strictly larger than a real value is its floor plus one. Clamp at zero to exclude times before the difference starts. A trace ending before step $k+j$ has no observed violation.
:::

::: example Find the default alarm {#ex-drift-3}
Let $k=8$, $d=10^{-8}$ and $a=10^{-5}$. Which update first crosses the line?
::: solution
The ratio is 1,000. Nine doublings multiply by 512 and ten by 1,024. Update seventeen has difference $5.12\times10^{-6}$ while eighteen reaches $1.024\times10^{-5}$. The latter fails ten updates after the first numeric gap.
:::
:::

::: widget drift
step: 8
mode: 0
tolerance: -5
caption: Keep the divergence step at eight and switch Data changed to one. The example now starts with a 0.01 gap and an ID difference. Raise the tolerance exponent to negative two. Predict why the ID alarm and the numerical threshold crossing occur at distinct updates. The logarithmic display draws exact zeros at its plotting floor.
:::

::: application Scan a trace in Python
Use the stored differences directly to avoid introducing subtraction error into this demonstration. Record the earliest discrete change, nonzero difference and strict tolerance violation. The sentinel for no observation is distinct from a valid update index.
:::

```python
def inspect_trace(k, changed, tol):
    start = 0.01 if changed else 1e-8
    gaps = {i: 0. if i<k else start*2**(i-k) for i in range(1,21)}
    first = lambda t: next((i for i,v in gaps.items() if v>t),None)
    return (k if changed else None, first(0), first(tol))
a = inspect_trace(8,False,1e-5)
b = inspect_trace(8,True,0.01)
assert a == (None,8,18) and b == (8,8,9)
print(a,b,inspect_trace(18,False,1e-5))
```

Equality with the tolerance passes, so the changed-data case first exceeds its 0.01 threshold one update after the ID change. A late numerical drift may never be flagged within the twenty recorded updates. This finite observation window belongs in the report.

## Narrow the investigation {#section-3}

::: example Use a matched boundary {#ex-drift-4}
Exact fields agree through ten updates. A forward activation differs at update eleven and the gradient first differs at the same update. Which operation deserves the first comparison?
::: solution
Restore the state before eleven. Verify the inputs, then compare layer outputs in execution order with the same random choices. A forward discrepancy can propagate to the gradient. Begin with the earliest mismatched operation and inspect its operands before assigning a cause.
:::
:::

::: warning
A real error need not double or even grow monotonically. Binary search on a single current value can miss an earlier transient mismatch. Check for nonfinite values explicitly. Choose tolerances from the precision, scale, measured baseline variability and intended use before comparing candidate implementations.
:::

::: history Specify the environment
The 2024 project [OLMo](https://arxiv.org/abs/2402.00838) made training artifacts available for study. When reconstructing a particular run, pair such records with an environment description. The guidance in [Reproducibility](https://docs.pytorch.org/docs/stable/notes/randomness.html) discusses how reproducibility expectations depend on the platform and release.
:::

::: quiz
A replay first violates tolerance at eighteen. What can be inferred without the earlier trace?

- [ ] Every previous value was exactly equal
- [ ] The input changed at eighteen
- [x] A monitored numerical difference first exceeded the threshold at eighteen
::: solution
A threshold locates an alarm. Its cause and first nonzero difference may be earlier.
:::
:::

::: summary
- Compare discrete fields exactly.
- Define the numerical reference and tolerance.
- Report the first gap separately from the first violation.
- Trace the earliest disagreement in execution order.
:::

## Exercises {#exercises}

::: exercise {#try-drift-1 level=1 check="8"}
At the defaults, when does the numerical gap start?
::: solution
The chosen divergence step is eight.
:::
:::

::: exercise {#try-drift-2 level=1 check="10"}
How many doublings are needed to exceed a factor of 1,000?
::: solution
Ten give 1,024 while nine give only 512.
:::
:::

::: exercise {#try-drift-3 level=1 check="18"}
Find the first default alarm step.
::: solution
Add ten to eight to obtain eighteen.
:::
:::

::: exercise {#try-drift-4 level=2 check="9"}
With a data change at eight and tolerance 0.01, find the first violation.
::: solution
The gap equals the limit at eight and doubles to 0.02 at nine.
:::
:::

::: exercise {#try-drift-5 level=2 check="4"}
A gap starts at one and the tolerance is eight. How many doublings until strict violation?
::: solution
Three doublings reach eight. A fourth gives sixteen, strictly larger.
:::
:::

::: exercise {#try-drift-6 level=2}
Why is an absolute tolerance useful near zero?
::: solution
A purely relative allowance collapses to zero at a zero reference. A justified absolute term can cover small rounding effects near zero.
:::
:::

::: exercise {#try-drift-7 level=3}
When can a binary search for the first mismatch be valid?
::: hint
Construct a predicate about a whole prefix.
:::
::: solution
Ask whether any mismatch occurred up to a given index. This predicate remains true after its first true index. If prefixes can be checked reliably, binary search can locate that transition even when individual errors subside.
:::
:::

::: exercise {#try-drift-8 level=3}
If all inputs and counters agree, can you conclude the remaining difference is harmless?
::: solution
No. Compare its magnitude, location and downstream effect with a predefined numerical contract. Inspect precision choices, operation ordering, kernel configuration and possible implementation mistakes before interpreting its significance.
:::
:::

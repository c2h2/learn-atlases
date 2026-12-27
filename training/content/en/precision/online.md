A decoder processes a long attention row in tiles. The first four scores fit in fast memory. The next four arrive and one of them is much larger than anything seen so far. The previous tile has already been discarded. Can you recover exactly how much of the final probability belongs to the first tile without loading its scores again?

The answer rests on saving a scale alongside each partial sum. We will derive the merge for the softmax denominator and then apply the same reasoning to the weighted values. All identities in the derivation are exact over real numbers. Rounding in actual arithmetic depends on the order of operations.

## Summarize a tile {#section-1}

::: definition Local maximum and shifted sum {#online-1}
For a nonempty group $A$ of visible finite logits, store its largest score $m_A$ and the sum $s_A$ of exponentials after subtracting that largest score. This **tile summary** keeps each exponential at most one. The unshifted mass is represented symbolically as $e^{m_A}s_A$.
:::

$$
\begin{gathered}m_A=\max_{i\in A} z_i,\\[3pt] s_A=\sum_{i\in A}\exp(z_i-m_A).\end{gathered}
$$

::: example Read the old tile {#ex-online-1}
The first four scores are $[1,2,0,-1]$. What two numbers should survive after their tile leaves memory?
::: solution
The maximum is two. The shifted scores are $[-1,0,-2,-3]$, so the sum is $e^{-1}+1+e^{-2}+e^{-3}\approx1.553002$. The pair records total probability mass up to a common scale. It cannot reconstruct the four individual scores.
:::
:::

::: definition Common-scale factors {#online-2}
When the second tile $B$ is available, take $m=\max(m_A,m_B)$. A **rescaling factor** converts each tile’s shifted quantities into units of the new maximum. It is $a=e^{m_A-m}$ for the first tile and $b=e^{m_B-m}$ for the second. At least one equals one.
:::

## Merge without reconstructing the full row {#section-2}

::: theorem Online normalization invariant {#online-3}
After combining disjoint tiles, the pair $(m,s)$ with $s=as_A+bs_B$ is the same summary that would have been computed from their union. The first tile’s final probability share is $as_A/s$. Reusing the pair allows a row of many tiles to be processed incrementally.
:::

::: proof
Multiply a single old exponential by its rescaling factor. The exponents add and $m_A$ cancels. The result is $\exp(z_i-m)$, precisely the exponential required under the new maximum. Apply the same argument to the second tile and sum. After the merge all terms have a common reference point.
:::

::: example A larger maximum arrives {#ex-online-2}
At the defaults, later scores $[3,-2,1,0]$ receive a shift of four. How strongly should the first tile be rescaled?
::: solution
The new scores are $[7,2,5,4]$ with maximum seven. The first maximum is two, so $a=e^{-5}\approx0.006738$ while $b=1$. The combined shifted sum is about 1.20232. The first tile retains about 0.8703% of total probability.
:::
:::

::: widget online
cut: 4
shift: 4
caption: At first tile size 4, compare later shifts +4 and −4. Watch which scale factor becomes one and which tile dominates. Set the shift to zero before moving the cut. Now the global maximum and shifted sum should remain fixed despite changes to the first tile’s probability share.
:::

::: example Two local averages hide different scales {#ex-online-3}
Tile A has one logit zero and value two. Tile B has one logit $\ln3$ and value ten. What is the correct combined output?
::: solution
Each tile alone assigns unit probability to its only entry. Their local averages are two and ten. Globally the masses are in ratio one to three, so the output is $(2+3\times10)/4=8$. A plain average would give six.
:::
:::

::: application Merge a weighted numerator in Python
Each tile additionally stores $u_A=\sum_i\exp(z_i-m_A)v_i$ over its own indices. Rescale it by exactly the same factor as the denominator. Verify the final weighted value against a direct reference for all seven cuts of the same input row.
:::

```python
import numpy as np
z = np.array([1.,2.,0.,-1.,7.,2.,5.,4.])
v = np.arange(8, dtype=float)
def tile(x, values):
    m = x.max()
    w = np.exp(x-m)
    return m, w.sum(), w @ values
m, s, u = tile(z,v)
for cut in range(1,len(z)):
    a, sa, ua = tile(z[:cut],v[:cut])
    b, sb, ub = tile(z[cut:],v[cut:])
    ra, rb = np.exp([a-max(a,b), b-max(a,b)])
    result = (ra*ua+rb*ub)/(ra*sa+rb*sb)
    assert np.isclose(result, u/s)
    print(cut, round(float(result), 6))
```

In the code the eight scores are frozen after applying the default shift. In the lab a nonzero shift applies to whichever entries lie to the right of the current cut. Changing the cut with a nonzero shift therefore edits the scores as well as the partition.

## Know what the summary retains {#section-3}

::: example Add vector-valued contents {#ex-online-4}
If each value has 64 coordinates, how many scalar statistics per query suffice for a running forward mixture of visible entries?
::: solution
Keep the maximum, shifted denominator and 64 coordinates of the weighted numerator. These 66 scalars describe the running result, excluding the current tile, indices and working storage. Divide by the final denominator to get the output vector.
:::
:::

::: warning
Empty or fully masked tiles require a branch that skips them or initializes from the first valid tile. Subtracting two negative infinities cannot serve as an identity. A compact forward summary does not store individual probabilities. A backward pass may need to recompute local quantities.
:::

::: history Attention as an input-output problem (2022)
FlashAttention reorganised the order of exact attention computations to reduce traffic between levels of memory. Local softmax statistics make this reordering possible. See [FlashAttention](https://arxiv.org/abs/2205.14135).
:::

::: quiz
Which quantity must be rescaled when a new maximum is larger?

- [ ] Only the incoming logits
- [ ] Only the old denominator
- [x] Both the old shifted denominator and its matching weighted numerator
::: solution
Both sums use the previous maximum as their reference. Rescaling only one changes their ratio.
:::
:::

::: summary
- Retain a maximum with every shifted sum.
- Align both tiles to a common reference.
- Rescale the weighted numerator too.
- Hold scores fixed when testing changes in tile size.
:::

## Exercises {#exercises}

::: exercise {#try-online-1 level=1 check="2"}
What is the largest score in the first default tile?
::: solution
The largest of 1, 2, 0 and negative one is two.
:::
:::

::: exercise {#try-online-2 level=1 check="7"}
What global maximum results from the default later shift?
::: solution
The score three becomes seven, the largest entry.
:::
:::

::: exercise {#try-online-3 level=1 check="1"}
What is the rescaling factor for a tile whose maximum equals the global maximum?
::: solution
The exponent difference is zero, giving one.
:::
:::

::: exercise {#try-online-4 level=2 check="8"}
For values two and ten with masses one and three, compute the mixed value.
::: solution
Divide 32 by four to get eight.
:::
:::

::: exercise {#try-online-5 level=2 check="66"}
How many running scalars are needed with 64-component values under this scheme?
::: solution
Add a maximum and denominator to the 64 numerator components to get 66.
:::
:::

::: exercise {#try-online-6 level=2}
Why are local maxima alone insufficient to compare tile masses?
::: solution
A tile can have many entries close to its maximum or only one. The shifted sum records this additional mass.
:::
:::

::: exercise {#try-online-7 level=3}
Show that the two-tile merge is associative in exact arithmetic over nonempty groups.
::: hint
Describe the meaning of the merged pair independently of the path taken.
:::
::: solution
Each merge produces the maximum of its union and the sum of all terms measured against that maximum. Both parenthesizations therefore yield the same summary of the three-tile union. Rounding can break bitwise equality.
:::
:::

::: exercise {#try-online-8 level=3}
How could you validate a masked implementation with a fully forbidden first tile?
::: solution
Use a row with finite valid entries in a later tile. Compare to a direct calculation over just those entries. Verify that the first tile is ignored without generating invalid intermediates, then test the separately specified behavior of a row with no valid entries.
:::
:::

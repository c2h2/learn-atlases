One position in a report needs a number held at an earlier position. A reader could address that earlier position directly. An attention head instead assigns a distribution over permitted positions, then forms a weighted average of the information available there. A large weight and a large returned value are two different things.

For one small head use four scalar keys $[1,0,-1,2]$ paired with scalar values $[2,5,8,1]$. At first the query sits at position two. The final key would score highly for a positive query, but that position lies in the future. We will keep its value on the page so that an accidental contribution is easy to spot.

## Separate addressing from content {#section-1}

::: definition Query, key and value {#causal-1}
A **query** $q$ describes the current request. A **key** $k_j$ at position $j$ supplies a vector to compare with it. A **value** $v_j$ is the content to mix if that position receives weight. Queries and keys require matching widths for their dot product. The value width can differ.
:::

::: definition Masked scaled softmax {#causal-2}
Divide each allowed dot product by a positive divisor $s$. Exponentiate and normalize over the visible set $A$. Give every forbidden key zero weight. The usual scaled dot-product rule sets $s=\sqrt{d_k}$ for key width $d_k$. The lab exposes $s$ independently so you can see how it affects sharpness.
:::

$$
\begin{gathered}a_j=\frac{\exp(q^\top k_j/s)}{\sum_{\ell\in A}\exp(q^\top k_\ell/s)}\quad(j\in A),\\[3pt] o=\sum_{j\in A}a_jv_j.\end{gathered}
$$

::: example Compute a single row {#ex-causal-1}
Use $q=1$, divisor two and last visible key two. Find the three visible scores and weights.
::: solution
The scores are $0.5,0,-0.5$. Their exponentials are approximately $1.6487,1,0.6065$. Divide each by the sum 3.2552 to obtain $0.5065,0.3072,0.1863$. The fourth score never enters the denominator.
:::
:::

::: example Mix the values {#ex-causal-2}
Which position contributes the largest single term to the scalar output?
::: solution
The products are approximately $1.0130,1.5360,1.4906$. Position one contributes the most even though position zero has the largest weight. Using unrounded probabilities, the output is about 4.03953. Report the product when discussing a value’s direct additive contribution.
:::
:::

## Check two invariants {#section-2}

::: theorem Convex range of a head output {#causal-3}
For any nonempty visible set with finite scores, each scalar component of the weighted sum lies between the minimum and maximum visible values of that component. This applies before any output projection or residual addition.
:::

::: proof
Every weight is nonnegative and their sum is one by normalization. Multiply the lower bound on each value by its corresponding weight and sum the inequalities. The common lower bound remains unchanged. Repeating with the upper bound gives the other side. The same argument holds coordinate by coordinate.
:::

::: widget causal
row: 2
q: 1
divisor: 2
caption: Keep the last visible key at 2 and the divisor at 2. Change the query from 1 to 0 and then to −1. Predict the midpoint output and the reversal of the outer weights. Return to 1, allow key 3 and check how the previously hidden value pulls the mixture toward one.
:::

::: example Flip the query {#ex-causal-3}
For the first three keys, why do the outputs for $q=1$ and $q=-1$ sum to ten at a common divisor?
::: solution
The outer weights exchange and the middle weight is unchanged. The two outer values sum to ten and twice the middle value is also ten. After combining the two weighted sums the result is ten times the sum of the weights, exactly ten.
:::
:::

::: application Change a hidden value in Python
Use only the allowed prefix when computing the denominator. Modify the fourth value by a large amount and verify that the earlier row is invariant. Then expose the fourth key to check the control on the unmodified data.
:::

```python
import numpy as np
def attend(q, last, values, scale=2):
    keys = np.array([1.,0.,-1.,2.])[:last+1]
    score = q*keys/scale
    weights = np.exp(score-score.max())
    weights /= weights.sum()
    return float(weights @ values[:last+1])
v = np.array([2.,5.,8.,1.])
assert attend(1,2,v) == attend(1,2,[2,5,8,999])
assert np.isclose(attend(1,2,v)+attend(-1,2,v), 10)
print([round(attend(q,r,v), 5) for q,r in [(1,2),(0,2),(-1,2),(1,3)]])
```

The last result is about 2.65638. With all keys visible, the fourth entry now receives about 45.5% of the weight. Its content is one, so its admission lowers the average even though its addressing score is highest.

## Choose a scale deliberately {#section-3}

::: example Why a square root? {#ex-causal-4}
Assume the coordinate products of a query and key are independent with mean zero and variance one. For 64 coordinates, what scale restores unit variance to their sum?
::: solution
The sum has variance 64 and standard deviation eight. Dividing by eight divides the variance by 64. The calculation motivates a scale for a starting model. Actual learned features can be correlated and have different magnitudes.
:::
:::

::: application Extend a cached prefix by two tokens
A cache already contains positions zero through four. A single call now evaluates queries for positions five and six against all seven keys. Draw the resulting two by seven mask. Row zero of the call may use six keys, row one all seven. A triangular mask anchored at local column zero would leave only one and two. Compare both new outputs with the final two rows of a full seven-token pass using the same positions and weights.
:::

::: warning
Setting a forbidden logit to zero before exponentiation still gives it weight because $\exp(0)=1$. Exclude forbidden columns from normalization or mask them appropriately in the score space. An all-masked row has no ordinary probability distribution and needs an explicit handling rule.
:::

::: history Scaled dot-product attention (2017)
The Transformer combined several attention heads with position-wise networks and residual connections. This organisation supplies a useful shape checklist for a decoder implementation. See [Attention Is All You Need](https://arxiv.org/abs/1706.03762).
:::

::: quiz
When exactly one key is visible and its score is finite, how does the divisor affect the attention output?

- [ ] A larger divisor halves the value.
- [ ] A smaller divisor amplifies the value.
- [x] The sole value is returned unchanged.
::: solution
The same exponential appears in numerator and denominator, giving unit weight.
:::
:::

::: summary
- Score allowed keys with a query.
- Normalize over exactly the visible set.
- Multiply by values before attributing contributions.
- Check the range and a masked intervention.
:::

## Exercises {#exercises}

::: exercise {#try-causal-1 level=1 check="3"}
How many visible keys are there when the last index is two?
::: solution
Indices zero, one and two give three.
:::
:::

::: exercise {#try-causal-2 level=1 check="5"}
At zero query, what is the mean of the first three values?
::: solution
Equal weights give $(2+5+8)/3=5$.
:::
:::

::: exercise {#try-causal-3 level=1 check="2"}
With last index zero, what is the output at any finite query and positive scale?
::: solution
The single value is two.
:::
:::

::: exercise {#try-causal-4 level=2 check="8"}
What is the conventional divisor for key width 64?
::: solution
The square root of 64 is eight.
:::
:::

::: exercise {#try-causal-5 level=2 check="4"}
For zero query with all four keys visible, calculate the output.
::: solution
The four values sum to sixteen, averaging four.
:::
:::

::: exercise {#try-causal-6 level=2}
What happens to the weights if you double the query and the positive divisor together?
::: solution
Every score stays fixed, so the normalized weights and the value mixture stay fixed.
:::
:::

::: exercise {#try-causal-7 level=3}
Show that adding a common constant to all visible scores preserves the result.
::: solution
Factor its exponential from both numerator and denominator. The common factor cancels. This justifies subtracting the maximum before exponentiation in the example.
:::
:::

::: exercise {#try-causal-8 level=3}
A head output lies outside the range of its visible values. Where should you look?
::: solution
Check the tensor immediately before projection and residual addition. Verify the value axis, masking, normalization and any weight dropout. A later learned projection or rescaled dropout can legitimately violate the original convex-range condition.
:::
:::

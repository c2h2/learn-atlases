Eight readers study the same set of reports. Each asks a different question. Do they each need their own complete index of past entries, or can a group share an index while still asking different questions? In a decoder the answer changes how many key and value vectors must be computed for a token and kept for later generation.

We will keep eight query heads throughout the experiment. Each query head has width $k$. Set model width $d=8k$, give keys and values the same head width and omit projection biases. A switch changes how many independent key–value pairs of heads serve those queries.

## Follow one query to its group {#section-1}

::: definition Grouped-query attention {#heads-1}
In **grouped-query attention** there are $H$ query heads and $G$ key–value heads of each kind. For equal groups, $G$ divides $H$. Each group of $H/G$ queries uses the same key tensor and the same value tensor. Queries within a group retain separate projections and compute their own attention weights.
:::

::: definition Head assignment {#heads-2}
Number query heads from zero. Under the lab’s contiguous grouping, the key–value group for head $h$ is the integer part of $h/(H/G)$. The case $G=H$ gives separate key and value heads for every query. The case $G=1$ is called multi-query attention.
:::

::: example Trace head six {#ex-heads-1}
With exponent one on the control, what does query six read? What changes at exponent two?
::: solution
The number of pairs is $2^1=2$, giving groups of four. Queries zero through three use pair zero and four through seven use pair one, including query six. At $2^2=4$ pairs, the group size is two. Queries six and seven now share pair three.
:::
:::

::: example Same values, different mixtures {#ex-heads-2}
Two queries in one group see keys $1,-1$ and corresponding values zero and ten. Use scalar queries one and negative one with divisor one. Must the two outputs agree?
::: solution
For query one, the second key gets probability $1/(1+e^2)$, giving an output near 1.192. Reversing the query reverses the probabilities, giving about 8.808. Sharing the stored content leaves room for different retrieval patterns.
:::
:::

## Budget the projections {#section-2}

::: theorem Key and value weight count {#heads-3}
At fixed width $d$ and head width $k$, the two projections together use $2dGk$ weights. Their parameter saving relative to separate key–value heads is $1-G/H$. This fraction applies only to the key and value matrices.
:::

::: proof
Each projection maps a vector of length $d$ to $G$ contiguous vectors of length $k$. Its matrix has $d$ rows and $Gk$ columns. Double the count for the two kinds of projection. Divide by the same expression evaluated at $G=H$ and subtract the resulting fraction from one.
:::

::: widget heads
exponent: 1
width: 64
caption: Set head width to 64 and the exponent to 1. Identify the destination of every line leaving the upper eight boxes. Save the comparison and move the exponent to 3. Predict how the count changes. Then halve head width and look at both the model width and the projection count.
:::

::: example A denominator trap {#ex-heads-3}
Use width 512 with eight query heads and two grouped pairs of width 64. What share of the four attention projection matrices is saved?
::: solution
The separate version uses $4d^2=1{,}048{,}576$ weights. Grouped keys and values use 131,072, while queries and output still use $2d^2=524{,}288$. The new sum is 655,360. Saving 75% of key and value weights saves 37.5% of these four matrices together.
:::
:::

::: application Print the assignment and costs in Python
Compute the mapping without expanding any stored key or value vectors. Verify that each group receives exactly the same number of queries. Compare the full attention projection count with the key–value count alone.
:::

```python
H, k = 8, 64
d = H*k
for G in (1, 2, 4, 8):
    group = [h//(H//G) for h in range(H)]
    assert all(group.count(g) == H//G for g in range(G))
    kv = 2*d*G*k
    total = 2*d*d + kv
    print(group, kv, total, 1-total/(4*d*d))
```

The last column gives the fraction saved over all four projections. Run the calculation with $k=32$ and derive the factor of four in absolute counts. Both the width of each head and the input size of each projection have halved.

## Count stored vectors separately {#section-3}

::: example Size a one-layer cache {#ex-heads-4}
One sequence contains 2,048 positions. At two bytes per scalar, two key–value pairs and head width 64, how much memory holds the cached keys and values for one layer?
::: solution
There are $2048\times2\times2\times64$ scalars, counting both kinds. At two bytes each this is 1,048,576 bytes or one MiB. Eight separate pairs would need four MiB. Multiply by active sequences and layers before adding overhead.
:::
:::

::: application A test that catches a permuted cache
Prepare one visible position with two value groups. Give the first group a scalar value of 3 and the second a value of 7. With four ordered query heads sharing in contiguous pairs, inspect the outputs before the final projection. They must be $(3,3,7,7)$ because one key gets all the probability. A trace of $(3,7,3,7)$ points to alternating group indices. The tensor shapes and the total stored bytes look correct in both cases.
:::

::: warning
Logical sharing need not give the same physical saving if an implementation explicitly repeats cached vectors. Profile the allocated arrays and memory transfers. There are still eight query-specific attention distributions, so reducing key–value heads alone cannot promise a proportional speed increase.
:::

::: history Grouped-query attention (2023)
Ainslie and colleagues placed grouped sharing between separate key–value heads and one shared pair. Different query heads can use the same bank of keys and values. See [Grouped-query attention](https://arxiv.org/abs/2305.13245).
:::

::: quiz
What is shared by query heads in one group?

- [ ] Their entire query projection
- [x] The keys and values available for addressing
- [ ] Their final attention probabilities
::: solution
Different query vectors can assign different weights to the same keys.
:::
:::

::: summary
- Map each query to a key–value group.
- Specify which widths are fixed.
- Separate projection, cache and score counts.
- Inspect actual memory behavior.
:::

## Exercises {#exercises}

::: exercise {#try-heads-1 level=1 check="2"}
What value of $G$ corresponds to exponent one?
::: solution
Two to the power one gives two.
:::
:::

::: exercise {#try-heads-2 level=1 check="4"}
How many queries share each of two groups when there are eight queries?
::: solution
Divide eight by two to get four.
:::
:::

::: exercise {#try-heads-3 level=1 check="512"}
Find model width for eight heads of width 64.
::: solution
The product is 512.
:::
:::

::: exercise {#try-heads-4 level=2 check="131072"}
How many key and value matrix weights at $d=512,G=2,k=64$?
::: solution
Use $2\times512\times2\times64=131{,}072$.
:::
:::

::: exercise {#try-heads-5 level=2 check="75/2"}
Give the percentage saved over all four matrices in the default example.
::: solution
The reduction is 393,216 out of 1,048,576, or 37.5%.
:::
:::

::: exercise {#try-heads-6 level=2}
Could eight queries be split into three equal groups?
::: solution
No integer group size works because three does not divide eight. An unequal assignment needs a separately specified mapping.
:::
:::

::: exercise {#try-heads-7 level=3}
Derive the total four-projection saving for arbitrary equal groups when $d=Hk$.
::: hint
Divide $2d^2+2dGk$ by $4d^2$.
:::
::: solution
The retained fraction is $(1+G/H)/2$, so the saving is $(1-G/H)/2$. A feed-forward network would further dilute this fraction at block level.
:::
:::

::: exercise {#try-heads-8 level=3}
Test a grouped implementation against an explicit reference.
::: solution
Expand each key and value pair to the indices given by the assignment, compute ordinary per-query attention with the same mask, and compare each head before output projection. Use distinct queries within each group to catch accidental sharing of weights.
:::
:::

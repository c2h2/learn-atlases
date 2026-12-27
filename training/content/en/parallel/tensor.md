On a whiteboard, write $XW=Y$ and draw a vertical line through $W$. Then erase the line and draw it horizontally. Both drawings divide the same number of weights between two workers. In the first, the workers produce different coordinates of the answer. In the second, they produce different contributions to every coordinate.

Take $X$ to contain $m$ token rows with 512 features each. Multiply on the right by a matrix $W$ of shape $512\times1024$. This orientation fixes the meaning of a row split. A framework storing weights transposed may use different labels for the identical operation. Always state the contraction dimension.

## Split independent outputs {#section-1}

::: definition Output-column partition {#tensor-1}
Divide the columns of $W$ into $p$ contiguous groups. Worker $j$ owns $W_j$, receives a complete copy of $X$ and forms $Y_j=XW_j$. The output feature blocks occupy disjoint column ranges. Concatenating them in the original order reconstructs $Y$.
:::

$$
X[W_1\ \cdots\ W_p]=[XW_1\ \cdots\ XW_p].
$$

::: example Inspect the four-way split {#ex-tensor-1}
With 32 rows and four partitions, list the local shapes and the result size per rank.
::: solution
Every rank sees a $32\times512$ input and a $512\times256$ weight block. Each result has $32\times256=8192$ entries, or 16 KiB at two bytes per entry. There are 131,072 learned scalars locally. The output blocks can stay distributed if the next operation accepts them.
:::
:::

::: example Apply a nonlinearity {#ex-tensor-2}
Worker A returns two features $[-1,2]$ and B returns $[3,-4]$. Can each apply a rectifier before anything moves?
::: solution
Rectification replaces each negative value by zero independently. Local outputs are $[0,2]$ and $[3,0]$. Their concatenation is the same as rectifying the full vector. A normalization across all features would instead need a shared statistic.
:::
:::

## Split a dot product {#section-2}

::: definition Input-row partition {#tensor-2}
Divide the features of $X$ into column blocks $X_j$ and split $W$ along the matching input rows into blocks $U_j$. Each rank forms a full-shaped partial output $Z_j=X_jU_j$. All ranks address the same output coordinates, so a sum is required to recover the full result.
:::

::: theorem Partition of the contraction index {#tensor-3}
Any disjoint partition of the inner index set into groups $I_j$ gives the same matrix product in exact arithmetic if every input feature belongs to precisely one matched pair of blocks.
:::

$$
\begin{aligned}Y_{ab}&=\sum_{k=1}^{512} X_{ak}W_{kb}\\[3pt] &=\sum_{j=1}^p\sum_{k\in I_j}X_{ak}W_{kb}\\[3pt] &=\sum_{j=1}^p(Z_j)_{ab}.\end{aligned}
$$

::: proof
Every scalar product in the original dot product occurs exactly once in the grouped expression. Grouping those terms by rank defines each local multiplication. Additions across ranks finish the dot product. Changing the feature order on only one side would pair unrelated coordinates and break the identity.
:::

::: example Compare temporary outputs {#ex-tensor-3}
At the same four-way split, how much space is needed for one local partial product?
::: solution
Each worker multiplies a $32\times128$ input by a $128\times1024$ weight block. It holds 32,768 output entries, or 64 KiB at two bytes each. The local weight count is unchanged. Summing partial products restores the answer, while concatenating them would give four times too many features.
:::
:::

::: widget tensor
power: 2
tokens: 32
mode: 0
caption: In the lab set the exponent to two for four partitions. Toggle Split input from zero to one. Watch the division lines in $X$ and $W$ and the readout for partial output. Increase the exponent once. Which mode makes each local result narrower as more workers join?
:::

::: application Test both layouts in Python
Use small integer arrays to avoid rounding differences. Partition on the indicated axes, compute each worker's product independently and reconstruct the full answer by the correct collective. The equality check compares all entries rather than just their sum.
:::

```python
import numpy as np
X = np.arange(12).reshape(3,4)-5
W = np.arange(24).reshape(4,6)%7-3
blocks = [X @ b for b in np.split(W,2,axis=1)]
partials = [u @ v for u,v in zip(np.split(X,2,axis=1),
                                    np.split(W,2,axis=0))]
col = np.concatenate(blocks, axis=1)
row = np.sum(partials, axis=0)
assert np.array_equal(col, X@W) and np.array_equal(row, X@W)
print(blocks[0].shape, partials[0].shape, row[0].tolist())
```

A local column block has shape $(3,3)$ in this test. A local row-partition contribution has shape $(3,6)$. A shape assertion alone cannot establish which original features reached a worker, so keep the numerical comparison in the test.

## Place the next operation {#section-3}

::: example Decide where to rectify {#ex-tensor-4}
Two partial values at one coordinate are $-3$ and $2$. Does rectifying each before reduction give the desired result?
::: solution
Their sum is $-1$ and the correct rectified result is zero. Rectifying before summation yields $0+2=2$. For input partitions, the nonlinearity must wait until it sees the complete coordinate.
:::
:::

::: application Coordinate two adjacent layers
Let the first matrix expand 512 features to 1,024. Follow each local column product with an elementwise activation. Split the input rows of the next matrix according to these same 256-feature groups. Every rank now has exactly the input slice its second multiplication needs. Only the sum of the new partial products is required to restore a complete result.
:::

::: warning
Adding one replicated bias on each worker before summing $p$ partials multiplies the intended bias by $p$. Apply the full bias once after the sum or distribute it deliberately. During backward, gradients of replicated inputs may also need a sum even when the forward output remained partitioned.
:::

::: history Splitting Transformer layers (2019)
Megatron-LM described arrangements of tensor partitions within a Transformer that exploit the order of linear and nonlinear operations. The location of reductions matters. See [Megatron-LM](https://arxiv.org/abs/1909.08053).
:::

::: quiz
A second matrix consumes exactly the distributed output feature blocks of the first. What pairs naturally?

- [ ] Two complete output gathers
- [x] A column split followed by a matching row split
- [ ] Two unrelated permutations of feature indices
::: solution
Each rank can use its local block immediately and then sum the second product's contributions.
:::
:::

::: summary
- Specify the orientation of the weight matrix.
- Concatenate distinct output coordinates.
- Sum partial dot products before nonlinear operations.
- Inspect the next layer before gathering.
:::

## Exercises {#exercises}

::: exercise {#try-tensor-1 level=1 check="4"}
How many partitions does exponent two represent?
::: solution
Two to the second power gives four.
:::
:::

::: exercise {#try-tensor-2 level=1 check="256"}
How many output features per rank with four column partitions?
::: solution
Divide 1,024 by four to obtain 256.
:::
:::

::: exercise {#try-tensor-3 level=1 check="128"}
How many matching input features per rank with four row partitions?
::: solution
Divide 512 by four to obtain 128.
:::
:::

::: exercise {#try-tensor-4 level=2 check="131072"}
Count the local weights with four equal partitions.
::: solution
The product $512\times1024$ divided by four gives 131,072.
:::
:::

::: exercise {#try-tensor-5 level=2 check="32768"}
Count local partial output entries with 32 rows and an input split.
::: solution
Each rank addresses all 1,024 outputs for 32 rows, giving 32,768 entries.
:::
:::

::: exercise {#try-tensor-6 level=2}
Why may a column-sharded result need no immediate communication?
::: solution
A pointwise operation or matched row-sharded next layer can consume local features in their original partition.
:::
:::

::: exercise {#try-tensor-7 level=3}
Derive the replicated input gradient when $Y_j=XW_j$ and local output gradients are $G_j$.
::: hint
Use linearity of the differential across all feature blocks.
:::
::: solution
Every block contributes $G_j W_j^\top$ to the same input shape. Sum these arrays over ranks to recover the full input gradient.
:::
:::

::: exercise {#try-tensor-8 level=3}
Could a reduction return only a slice of the complete output to each rank?
::: solution
Yes. A reduce-scatter can sum the partial products while assigning disjoint final slices. It helps when the next consumer accepts that partition and the slice order matches its expectations.
:::
:::

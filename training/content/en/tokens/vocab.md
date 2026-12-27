A colleague doubles the vocabulary and points to shorter input sequences. Your memory estimate has grown by tens of millions of learned numbers. Another colleague ties the output weights to the input table and expects the time to score each token to halve. Put the two claims on separate sheets of paper. One concerns how many numbers must be stored. The other concerns what happens every time a prediction is made.

The lab isolates the two large vocabulary tables of a decoder. It then pairs their exact size with a deliberately assumed curve for how many bytes one token covers. The first result follows from tensor shapes. The second is a scenario you should replace with measurements for a real design.

## Read one row and score all rows {#section-1}

::: definition Input embedding table {#vocab-1}
For a vocabulary of $V$ IDs and a model width $d$, the **input embedding** is a matrix $E$ with $V$ rows and $d$ columns. Reading ID $i$ selects row $E_i$. A repeated ID reuses that row wherever the token occurs. Positional information is accounted for separately.
:::

::: definition Tied output projection {#vocab-2}
A full output projection scores each candidate $v$ with a dot product between a hidden vector $h$ and a row $W_v$. With **weight tying**, $W$ and $E$ refer to the same learned matrix. This requires compatible dimensions, the same ID ordering and a training implementation that combines contributions from both uses.
:::

$$
z_v=h^\top W_v,\qquad v=0,\ldots,V-1.
$$

::: example Count the default table {#ex-vocab-1}
How many parameters does a vocabulary of 32 Ki need at width 768?
::: solution
Here one Ki means 1,024 entries. With $V=32{,}768$, the input table contains $32{,}768\times768=25{,}165{,}824$ numbers. At two bytes each, the table alone occupies 50,331,648 bytes or exactly 48 MiB.
:::
:::

::: theorem Unique matrix parameters {#vocab-3}
Excluding biases, normalization and any projections between differing widths, separate input and output tables contain $2Vd$ learned scalars. Tying leaves $Vd$ distinct scalars. A full dense output still produces $V$ scores at every predicted position in either case.
:::

::: proof
Count the $d$ coordinates in each of $V$ rows. When the arrays are distinct the counts add. With a shared array, using its transpose for multiplication changes which index varies along a dimension but introduces no second set of learned numbers. Each candidate still needs its own score.
:::

## Couple the vocabulary to sequence length {#section-2}

::: example Compare equal storage {#ex-vocab-2}
Which settings at fixed width give the same number of matrix parameters as an untied 32 Ki vocabulary?
::: solution
A tied 64 Ki vocabulary has exactly the same count, 50,331,648 at width 768. Its output must score twice as many alternatives per position. Fewer positions may offset part of that cost.
:::
:::

The lab’s coverage assumption uses vocabulary size $k$ measured in Ki. It adds 0.4 byte per token on each doubling over the illustrated range. The source file has one million bytes, using decimal MB. Boundary markers and fractional end effects are ignored.

$$
\begin{gathered}b(k)=2+0.4\log_2(k/4),\\[3pt] T(k)\approx\frac{10^6}{b(k)}.\end{gathered}
$$

::: widget vocab
size: 32
dim: 768
tie: 1
caption: At 32 Ki and 768, save the untied case with the switch at zero. Double the size and set tying to one. Compare the parameter readouts before looking at the curve heights because the vertical scale adjusts. Compare estimated tokens per MB, then hold the size fixed and halve the width.
:::

::: example Measure the hypothetical trade {#ex-vocab-3}
How many positions does the lab save when moving from 32 Ki to 64 Ki?
::: solution
Coverage goes from 3.2 to 3.6 bytes per token. Estimated token counts fall from 312,500 to about 277,778, a reduction near 11.1%. The number of output scores per file scales by $2(3.2/3.6)$, about 1.78, under this full projection.
:::
:::

::: application Separate weights from scores in Python
Calculate both counts for the equal-storage designs. The scoring count assumes every position is projected against the full vocabulary. A memory-efficient implementation may avoid storing every score at once.
:::

```python
from math import log2
def plan(k, tied, width=768):
    v = 1024*k
    weights = v*width*(1 if tied else 2)
    tokens = 1e6/(2+0.4*log2(k/4))
    return weights, tokens, tokens*v
a = plan(32, False)
b = plan(64, True)
assert a[0] == b[0] and b[1] < a[1] and b[2] > a[2]
for w, t, z in (a, b):
    print(w, round(t), round(z/1e9, 3))
```

The final column counts billions of scalar scores over the file. It excludes attention, feed-forward layers and all training-state traffic. Time a representative update to see how much of the actual work those projections consume.

## Replace the assumed curve {#section-3}

::: example Design a measurement sheet {#ex-vocab-4}
A new tokenizer reduces the total number of tokens, yet readers of one script complain that long passages are cut off. What would you add to the report?
::: solution
Measure tokens per document and bytes per token separately by language and document type. Count the fraction crossing the actual context limit after prompt markers are included. Compare difficult tails as well as the pooled mean.
:::
:::

::: warning
Parameter storage excludes gradients, optimizer moments and transient logits. Weight sharing also changes learning because a row receives gradients from both uses. Re-evaluate validation performance when tying tables, even if the storage target is met exactly.
:::

::: history The output matrix as an embedding
Press and Wolf analyzed the output matrix as a representation of vocabulary items in [Using the Output Embedding to Improve Language Models](https://arxiv.org/abs/1608.05859). Compare their discussion of shared-row updates with the simple storage count here.
:::

::: quiz
What must still happen for a full output projection after tying?

- [ ] An extra trainable table must be allocated.
- [ ] The vocabulary must halve.
- [x] Every candidate receives a score at each predicted position.
::: solution
Sharing reuses parameters while preserving the number of candidate scores.
:::
:::

::: summary
- Count distinct learned arrays.
- Distinguish binary vocabulary units from decimal file sizes.
- Measure token density on representative text.
- Benchmark storage, throughput and quality separately.
:::

## Exercises {#exercises}

::: exercise {#try-vocab-1 level=1 check="32768"}
Convert 32 Ki entries to a count.
::: solution
Multiply by 1,024 to obtain 32,768.
:::
:::

::: exercise {#try-vocab-2 level=1 check="48"}
How many MiB does one default table occupy with two bytes per weight?
::: solution
Divide 50,331,648 by $2^{20}$ to get 48.
:::
:::

::: exercise {#try-vocab-3 level=1 check="16/5"}
What is the assumed coverage at 32 Ki?
::: solution
Three doublings above four yield $2+3(0.4)=3.2$ bytes per token.
:::
:::

::: exercise {#try-vocab-4 level=2 check="312500"}
Estimate text tokens for one decimal MB at 3.2 bytes each.
::: solution
Divide one million by 3.2 to get 312,500.
:::
:::

::: exercise {#try-vocab-5 level=2}
How does doubling width alone affect a table at fixed vocabulary?
::: solution
It doubles the length of every row and doubles parameter storage at fixed precision. The lab assumes coverage is independent of width.
:::
:::

::: exercise {#try-vocab-6 level=2}
Why can an extra input-only control ID complicate weight tying?
::: solution
The two tables may no longer have the same row count or output semantics. Specify a common mapping and a rule to exclude unavailable outputs, or share only a compatible subset.
:::
:::

::: exercise {#try-vocab-7 level=3}
At what change in coverage would doubling the vocabulary leave total dense score count unchanged?
::: hint
Write total scores as $BV/b$ for fixed bytes $B$.
:::
::: solution
Coverage must also double so the number of positions halves. The assumed curve falls short of that condition.
:::
:::

::: exercise {#try-vocab-8 level=3}
Sketch a test for accidentally untied parameters that begin with identical values.
::: solution
Apply a controlled update through the input use alone and verify the output reads the changed row. Also count distinct parameter objects in the optimizer. Equality of the values before the update cannot establish shared storage.
:::
:::

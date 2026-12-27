In a tiny five-word decoder, token 2 appears twice in the input. Does the model store two copies of its embedding? Does it assign token 2 the same probability at those two positions? And can token 4 receive a learning signal even when it never appeared in this input? We can answer all three questions with a table small enough to draw on a card.

The lab studies a tied table. Its five rows in ID order are $(1,0)$, $(0,1)$, $(1,1)$, $(-1,0)$ and $(0.5,-1)$. The entered hidden state stands for the result of processing a prefix. Keeping it under manual control lets us separate the act of looking up a token from that of scoring every possible successor.

## Trace the two directions {#section-1}

::: definition Row lookup {#lookup-1}
An integer ID selects a row of a learned matrix $E$ of shape $V\times d$. For a batch of indices with shape $B\times T$, the **lookup** returns a tensor of shape $B\times T\times d$. The integer labels are addresses. Arithmetic distance between two IDs has no inherent relationship to similarity between their vectors.
:::

::: example Trace repeated IDs {#ex-lookup-1}
The input is `[2, 0, 2]`. What leaves the lookup, before adding positions or processing context?
::: solution
It gives the three rows $(1,1),(1,0),(1,1)$. A single learned row supplies the first and third vectors. A later position-dependent operation or different visible prefix can turn these initially identical vectors into different hidden states.
:::
:::

::: definition Logit and probability {#lookup-2}
A **logit** is a real score before normalization. For a hidden column vector $h$ of width $d$ the tied output scores are $z=Eh$ without bias. A softmax turns the $V$ scores into probabilities by dividing each positive exponential by the sum of all exponentials.
:::

$$
p_i=\frac{\exp(z_i)}{\sum_{v=0}^{V-1}\exp(z_v)}.
$$

::: example Score one prefix {#ex-lookup-2}
The hidden state is $(1,0.5)$. Compute the five logits and identify the highest probability.
::: solution
Dot each row with the hidden state to obtain $1,0.5,1.5,-1,0$. Row two wins with probability about 0.4387. The maximum can win while receiving less than half the probability because four other choices also receive mass.
:::
:::

## Compare options without the denominator {#section-2}

::: theorem Pairwise log odds {#lookup-3}
For two vocabulary rows $i$ and $j$ scored by the same hidden state, the logarithm of their probability ratio equals the hidden vector’s dot product with the difference between those rows. This gives a direct geometric test for a tie.
:::

$$
\ln\frac{p_i}{p_j}=z_i-z_j=(E_i-E_j)^\top h.
$$

::: proof
In the ratio of softmax probabilities the common positive denominator cancels. Taking a logarithm removes the remaining exponential. Expand the two dot products and collect their common vector $h$. A hidden state perpendicular to the row difference produces equal probabilities.
:::

::: widget lookup
token: 2
first: 1
second: 0.5
caption: At hidden coordinates 1 and 0.5 select row 2. Move only the selected row to 0 and compare all the bars. Now lower the Y coordinate to zero. Which two top rows tie? Continue toward negative Y and watch the line at which row 4 overtakes row 0.
:::

::: example Find the boundary analytically {#ex-lookup-3}
With the X coordinate fixed at one, when does row four beat row zero?
::: solution
Row four scores $0.5-y$ and row zero always scores one. Equality occurs at $y=-0.5$. Any smaller Y makes row four win this pair. The other rows still need checking before declaring the global winner.
:::
:::

::: application Test both uses in Python and NumPy
Gather repeated rows using integer indexing, project a hidden vector and check a probability ratio. The code uses a two-dimensional array for the table and a one-dimensional vector for the hidden state. Subtracting the largest score keeps the exponentials bounded.
:::

```python
import numpy as np
E = np.array([[1,0],[0,1],[1,1],[-1,0],[0.5,-1]])
x = E[[2,0,2]]
h = np.array([1., 0.5])
z = E @ h
p = np.exp(z-z.max())
p /= p.sum()
assert np.array_equal(x[0], x[2])
assert np.isclose(np.log(p[2]/p[0]), (E[2]-E[0]) @ h)
print(x.tolist(), z.tolist(), p.round(4).tolist())
```

Change the selected IDs but leave $h$ alone. The lookup changes, while the score vector stays fixed. In a complete decoder, $h$ would be computed from those inputs, so the same edit could change every logit. The figure intentionally holds that dependency open for inspection.

## Account for learning through both uses {#section-3}

::: example A row absent from the input {#ex-lookup-4}
For the default state suppose token two is the target. Does row four get an output-side gradient from negative log likelihood?
::: solution
The derivative with respect to an incorrect logit equals its predicted probability. Row four has probability about 0.0979. Its direct row gradient is therefore about $0.0979(1,0.5)$ even without an input lookup. The loss course derives the logit derivative.
:::
:::

::: warning
When a tied row participates in multiple lookups and a projection, combine all its gradient contributions before updating the single parameter. An assignment that overwrites earlier repeated IDs loses information. The Harbour project uses separate embedding and readout matrices, so its two gradient arrays stay distinct.
:::

::: history Tying input and output vocabularies (2016)
Press and Wolf investigated the relationship between an input embedding and the matrix used for prediction. Sharing them changed the parameter count and the learning signal reaching each row. See [Using the Output Embedding to Improve Language Models](https://arxiv.org/abs/1608.05859).
:::

::: quiz
Which action in this lab changes the highlight without changing the distribution?

- [ ] Changing the X coordinate
- [x] Selecting a different row with both coordinates fixed
- [ ] Changing both coordinates to zero
::: solution
The selected row is a probe of an already computed score vector.
:::
:::

::: summary
- Treat IDs as addresses.
- Track the lookup and projection shapes separately.
- Read odds from row differences.
- Accumulate every contribution to a shared parameter.
:::

## Exercises {#exercises}

::: exercise {#try-lookup-1 level=1 check="10"}
How many learned scalars are in the illustrated tied table?
::: solution
Five rows of two coordinates give ten.
:::
:::

::: exercise {#try-lookup-2 level=1 check="3/2"}
At the default state find the logit for row two.
::: solution
The row $(1,1)$ gives $1+0.5=1.5$.
:::
:::

::: exercise {#try-lookup-3 level=1 check="1/5"}
With $h=(0,0)$ what probability goes to row three?
::: solution
All five logits vanish so each gets one fifth, or 0.2.
:::
:::

::: exercise {#try-lookup-4 level=2 check="-1/2"}
At X equal to one, find the Y coordinate for a tie between rows zero and four.
::: solution
Solve $1=0.5-y$ to obtain $-0.5$.
:::
:::

::: exercise {#try-lookup-5 level=2}
A batch of three sequences of four IDs uses this table. What is the lookup shape?
::: solution
The two input axes are preserved and a final axis of width two is appended. The shape is $3\times4\times2$.
:::
:::

::: exercise {#try-lookup-6 level=2}
Why can two occurrences of a word receive different successor distributions?
::: solution
Their contextual states can differ after position information and earlier tokens are processed. The same output matrix acts on different hidden vectors.
:::
:::

::: exercise {#try-lookup-7 level=3}
Does doubling a nonzero hidden vector change the winner in this bias-free model?
::: solution
Every logit doubles, preserving order and any ties. Log probability ratios also double. The distribution generally sharpens even though the winning index is unchanged.
:::
:::

::: exercise {#try-lookup-8 level=3}
Two lookup positions using ID two receive gradients $(1,2)$ and $(3,-1)$. A projection adds $(-2,4)$ directly to row two. Find its combined gradient.
::: hint
Group all paths ending at the same learned row.
:::
::: solution
Add coordinates to obtain $(1+3-2,2-1+4)=(2,5)$. One optimizer entry should receive this sum.
:::
:::

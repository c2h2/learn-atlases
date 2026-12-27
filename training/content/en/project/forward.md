Select blue in the project, train the full model and pause at a recorded update. The word `flag` is the last visible clue. One row of the attention display puts most of its weight on the earlier `blue`. The other is much more diffuse. Where did those numbers come from, and which parts of the model have not yet entered the calculation?

The lesson lab uses saved values from update 240 of the full training run with seed 17. Follow the NumPy function `run` from input IDs to the 27 output probabilities. This decoder has exactly one attention layer, two heads, channel width sixteen and a 32-unit hidden feedforward layer. It operates on eleven input positions.

## Account for the twelve arrays {#section-1}

::: definition Embedding and position sum {#forward-1}
For token ID $x_i$ at position $i$, the initial residual vector is $h_i=E_{x_i}+P_i$. The learned token table $E$ has shape $27\times16$. The learned position table $P$ has shape $11\times16$. A word occurring twice shares a token row but receives two different position vectors.
:::

::: example Count every scalar {#ex-forward-1}
Verify the advertised 3,136 parameters using the arrays in `initialise`.
::: solution
The two input tables contribute 432 and 176. The separate readout contributes 432. Query, key, value and output projections contribute $4\times256=1024$. The up and down matrices add $512+512=1024$. Three normalization gains add 48. Summing $432+176+432+1024+1024+48$ gives 3,136. There are no learned biases.
:::
:::

::: definition Head coordinates {#forward-2}
RMS normalization rescales each input row before the three projections. Reshape the resulting sixteen features as two groups of eight without mixing positions. A single head computes the dot product of an eight-coordinate query and key and divides by $\sqrt8$. A batch of $B$ reports therefore has an attention tensor of shape $[B,2,11,11]$.
:::

## Read one causal row {#section-2}

::: theorem Future invariance for an input prefix {#forward-3}
Holding the model fixed, changing input tokens strictly after row $r$ leaves all output distributions through row $r$ unchanged. For this decoder the head weight $A_{ij}$ is computed only over indices $j\le i$, and it is zero for $j>i$.
:::

$$
\begin{gathered}A_{ij}=\frac{\exp(q_i^\top k_j/\sqrt8)}{\sum_{u=0}^{i}\exp(q_i^\top k_u/\sqrt8)}\quad(j\le i),\\[3pt] c_i=\sum_{j=0}^{i} A_{ij}v_j.\end{gathered}
$$

::: proof
Through the first normalization and projections each row depends on its own token and position alone. The masked sum uses only that row and preceding rows. Concatenating heads, projecting their contexts, adding a residual, applying the normalized tanh feedforward network and projecting to vocabulary scores are all local to a row. No later operation introduces a dependency on a future row.
:::

::: example Compare heads for blue {#ex-forward-2}
At row nine in the reference run, how much attention falls on the earlier colour at position two?
::: solution
Head zero gives position two about 14.16%. Its strongest key is row nine itself with about 18.81%. Head one gives position two about 95.58%. Both give position ten exactly zero, despite position ten also containing `blue` in the complete report.
:::
:::

::: widget forward
head: 0
row: 9
colour: 1
caption: Set query position to zero and check the only legal key. Move to nine with flag ID one. Switch heads, then choose flag ID two without moving the query. Predict whether head one's strongest key stays at the earlier colour. The bars are measured attention weights, separate from the word probabilities in the project.
:::

::: application Change only the future in Python
Use `harbour.py` and `measurements.json` from the examples folder. Compare two copies of one report in a single forward pass of the initialized model. Replace the answer token only in the second copy. Separately read the two trained heads in the published measurement. The invariance test holds for any fixed weights.
:::

```python
from pathlib import Path
import json, numpy as np
import harbour as hb
rows = np.array([hb.report(2,2,0,1)]*2)
rows[1,10] = hb.ID["red"]
out = hb.run(hb.initialise(),rows)
np.testing.assert_allclose(out["prob"][0,:10], out["prob"][1,:10], atol=1e-13)
assert not np.allclose(out["prob"][0,10],out["prob"][1,10])
record = json.loads(Path("measurements.json").read_text())
heads = np.array(record["attention"])[1,:,9,:]
assert (heads[:,10] == 0).all() and np.allclose(heads.sum(1),1)
print(heads.argmax(1).tolist(), heads[:,2].round(6).tolist())
```

The code reports strongest key indices nine and two. The first test compares distributions. If you compare the loss at row nine instead, the target has changed from blue to red, so the loss can change even though every probability is identical.

## Connect the heads to a word {#section-3}

::: example Follow the residual path {#ex-forward-3}
After each head returns eight numbers, how does row nine produce a distribution over 27 words?
::: solution
Join the two contexts into sixteen numbers and multiply by `out`. Add the initial row vector. Normalize, project to 32, apply tanh and project back to sixteen. Add this result to the residual, normalize once more and apply the independent $16\times27$ readout. Softmax across those 27 scores yields the word probabilities.
:::
:::

::: example Find a counterexample to the visual story {#ex-forward-4}
For jade, flag ID two, does the trained head one need its largest weight on the first colour to predict the correct word?
::: solution
The weight at position two is only about 15.90%. The largest is about 36.92% on position nine. The full model still assigns about 98.86% probability to jade on this probe. Values, both heads and the remaining path matter.
:::
:::

::: warning
A weight in the attention diagram is a coefficient on a vector. That vector can point in different directions and the output projection can amplify or suppress it. To test the effect of a head, compare outputs under a specified intervention. The next experiments keep the input and changes explicit.
:::

::: history A decoder with masked attention (2017)
The original Transformer description included a mask for decoder self-attention. The harbour project keeps this causal restriction while using a much smaller architecture without an encoder. See [Attention Is All You Need](https://arxiv.org/abs/1706.03762).
:::

::: quiz
Which quantity can change at query nine if only input position ten is edited in a complete report that also supplies targets?

- [ ] The computed query vector
- [ ] The attention weights
- [x] The loss assigned to the new target
::: solution
The distribution depends on the prefix, while selecting a different target reads a different entry of that distribution.
:::
:::

::: summary
- Reconcile every parameter with an array shape.
- Read attention by head, query and key.
- Test prefix invariance on distributions.
- Follow the full residual path before interpreting a prediction.
:::

## Exercises {#exercises}

::: exercise {#try-forward-1 level=1 check="8"}
How many coordinates belong to each head?
::: solution
Sixteen divided by two is eight.
:::
:::

::: exercise {#try-forward-2 level=1 check="176"}
How many parameters belong to the position table?
::: solution
Eleven rows of sixteen give 176.
:::
:::

::: exercise {#try-forward-3 level=1 check="10"}
How many keys can row nine use, including itself?
::: solution
Rows zero through nine provide ten keys.
:::
:::

::: exercise {#try-forward-4 level=2 check="66"}
Count the legal query-key pairs for one head on one complete input.
::: solution
Sum one through eleven to obtain $11\times12/2=66$.
:::
:::

::: exercise {#try-forward-5 level=2 check="3136"}
Add the scalar counts of all twelve arrays.
::: solution
Input tables 608, projections 1,024, feedforward 1,024, gains 48 and readout 432 sum to 3,136.
:::
:::

::: exercise {#try-forward-6 level=2}
Why can a change to position ten alter the distribution at row ten?
::: solution
The mask includes its own diagonal. Row ten uses the edited embedding and can attend to its own value.
:::
:::

::: exercise {#try-forward-7 level=3}
How would you test every future-mask boundary with this model?
::: hint
Vary a different suffix for every prefix length.
:::
::: solution
Make paired inputs retaining all tokens through query $r$. Change later tokens to other valid IDs and compare every output row through $r$. Repeat across queries, multiple inputs and both initial and trained weights.
:::
:::

::: exercise {#try-forward-8 level=3}
Why can replacing a value vector change a prediction without changing the attention matrix?
::: solution
Scores use queries and keys. With these fixed, the coefficients remain fixed. A new value changes the vector mixture and may change its downstream projection into vocabulary scores.
:::
:::

Put two independent records in a shared row. The first ends with the word `blue`. The second begins with a question whose answer happens to be blue. A left-to-right decoder can now read an unintended hint. Its prediction never looks into the future. The hint lies in the past of the wrong record.

The distinction becomes visible when you draw attention as a matrix. A row identifies the position asking a question. A column identifies a position offering information. You should be able to justify every allowed cell using both time and record membership.

## Read a permission matrix {#section-1}

::: definition Causal visibility {#segments-1}
At a zero-based query row $i$, ordinary **causal attention** permits key columns $j$ with $j\le i$. The diagonal is allowed because this row already knows its own input token and predicts the following one. In this chapter all positions are real, with no padding.
:::

::: definition Isolated causal visibility {#segments-2}
Let $s(i)$ give the independent record ID at position $i$. **Isolated attention** requires both causal order and the same record ID. Apply the rule at every mixing layer. An allowed cell can receive attention mass. Its actual weight still depends on learned scores.
:::

$$
M_{ij}=\mathbf{1}\{j\le i\}\mathbf{1}\{s(j)=s(i)\}.
$$

::: example Mark a row by hand {#ex-segments-1}
The second record starts at position five. At row eight, what is visible before and after isolation?
::: solution
Without isolation the model sees keys zero through eight, nine in all. With isolation it sees keys five, six, seven and eight, four in all. Five earlier keys vanish. Both rows still see the diagonal at eight.
:::
:::

::: example Inspect the start of a record {#ex-segments-2}
Set the query equal to the cut. What information is available to an isolated row there?
::: solution
Only its own input. With a beginning marker this row can predict the first ordinary token using a learned distribution over starts. If the first input is already a word, the corresponding first prediction is about the second word.
:::
:::

## Count the blocked paths {#section-2}

::: theorem Two-block identity {#segments-3}
Split a valid sequence of length $n$ at $c$, so the first record occupies $c$ positions and the second $n-c$. Isolation removes exactly $c(n-c)$ otherwise legal causal query–key pairs. Every removed pair has its query in the later record.
:::

::: proof
Each of the later $n-c$ queries has all $c$ earlier keys in its causal past. These pairs form one rectangle below the diagonal. In the other direction all cross-record pairs were already forbidden by time order. The remaining two triangles have the expected combined size.
:::

$$
\begin{gathered}\frac{n(n+1)}{2}-c(n-c)\\[3pt] =\frac{c(c+1)}{2}+\frac{(n-c)(n-c+1)}{2}.\end{gathered}
$$

::: widget segments
cut: 5
row: 8
isolate: 1
caption: Keep the cut at 5 and row at 8. Switch isolation off, save a comparison and switch it on. Move the row to 4, 5 and 11. Read the crossing count in both modes. With isolation on, count the pale rectangle and predict which cut would make it largest.
:::

::: example Account for a twelve-token row {#ex-segments-3}
At a cut of five, how many matrix cells remain allowed?
::: solution
The full causal triangle has $12\times13/2=78$ cells. The forbidden rectangle covers $5\times7=35$. There are 43 allowed cells, equivalent to a triangle of 15 and another of 28.
:::
:::

::: application Test isolation by intervention in Python
Use an attention head with identical scores on all visible keys. Its output is the mean of their scalar values. Change only values belonging to the first record. A query in the second must remain unchanged under isolation and should change in the deliberately unprotected control.
:::

```python
def head(values, row, cut, isolated):
    ids = [j for j in range(row+1)
           if not isolated or (j < cut) == (row < cut)]
    return sum(values[j] for j in ids)/len(ids)
a = list(range(12))
b = [x+90 if j < 5 else x for j,x in enumerate(a)]
for isolated in (False, True):
    old, new = [head(v, 8, 5, isolated) for v in (a,b)]
    assert (old == new) == isolated
    print(isolated, old, new)
```

With isolation the output remains 6.5, the mean of five through eight. Without it the output increases by $5\times90/9=50$. This control shows that the example can actually detect the missing mask.

## Verify the rest of the model {#section-3}

::: example A leak through an earlier layer {#ex-segments-4}
Suppose only the last attention layer is isolated. Could the first record still influence the output of the second?
::: solution
Yes. Earlier layers may already have written information from A into the hidden states of B. A late mask allows reading those states. Apply isolation throughout and repeat an end-to-end comparison of logits while changing A alone.
:::
:::

::: application Trace the gradient across the join
Pack the token lists $[a,b,c]$ and $[d,e]$ with no separator and train on shifted labels. Four next-token pairs appear. The middle pair asks the state at $c$ to predict $d$, although neither record contains that transition. Print the row indices accepted by the loss. With positions starting at zero they should be 0, 1 and 3. Now give the second record its own start token. Training its start state to predict $d$ adds a useful pair without making $c$ a clue.
:::

::: warning
Masking attention has no direct effect on the next-token label at the last position of a record. Ignore the boundary target separately. For equivalence with stand-alone records, also match position IDs, padding behavior and evaluation mode. Zeroing a forbidden probability after normalization requires proper renormalization of what remains.
:::

::: history Sharing a storage row
The packing study [Efficient Sequence Packing without Cross-contamination](https://arxiv.org/abs/2107.02027) treats attention isolation as a condition for placing separate examples together. Its distinction between storage and information flow is exactly what the two triangles display.
:::

::: quiz
The second record starts at five. With isolated causal attention, can row four read key five?

- [ ] Yes, because the records are adjacent.
- [ ] Yes, because five is the new beginning.
- [x] No, it is both later and part of another record.
::: solution
Causal order alone excludes key five for this query.
:::
:::

::: summary
- Read matrix rows as queries and columns as keys.
- Enforce both time order and record membership.
- Count the removed rectangle.
- Change one record to test the other end to end.
:::

## Exercises {#exercises}

::: exercise {#try-segments-1 level=1 check="9"}
Without isolation how many keys can row eight see?
::: solution
Include zero and eight for nine keys.
:::
:::

::: exercise {#try-segments-2 level=1 check="4"}
With cut five and isolation, how many keys can row eight see?
::: solution
Count five through eight to obtain four.
:::
:::

::: exercise {#try-segments-3 level=1 check="1"}
How many keys can the first row of an isolated record see?
::: solution
Only its own position, so one.
:::
:::

::: exercise {#try-segments-4 level=2 check="35"}
Count the pairs removed by cut five in length twelve.
::: solution
Multiply five by seven to obtain 35.
:::
:::

::: exercise {#try-segments-5 level=2 check="36"}
What is the largest removable rectangle over one cut of twelve positions?
::: solution
Balance the lengths at six and six. Their product is 36.
:::
:::

::: exercise {#try-segments-6 level=2}
Why can position numbers still differ after attention isolation?
::: solution
A packed record may start at global position five while its isolated reference begins at zero. Learned absolute position vectors will then differ unless positions are reset.
:::
:::

::: exercise {#try-segments-7 level=3}
Extend the allowed-cell count to records of lengths three, four and five.
::: hint
Each record supplies its own triangle.
:::
::: solution
The combined count is $3(4)/2+4(5)/2+5(6)/2=31$. The remaining 47 cells of the causal triangle would cross boundaries.
:::
:::

::: exercise {#try-segments-8 level=3}
A packed and an independent model disagree on B. How would you isolate the cause?
::: solution
First compare token and position IDs, then embeddings, per-layer attention permissions, hidden states and finally logits with random effects disabled. The earliest differing tensor identifies the first operation worth inspecting.
:::
:::

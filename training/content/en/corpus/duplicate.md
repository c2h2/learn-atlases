Two dispatches read “the red boat waits at pier two in fog” and “the tan boat waits at pier two in fog”. They differ by one word. If the task is predicting the next phrase, they provide nearly the same observations. If the task is locating the red boat, the colour change matters. A duplicate detector should give a reviewer evidence about the overlap and its location.

Begin with lowercase words separated by spaces and keep the original texts for inspection. This chapter uses exact equality inside small windows. There is no learned representation or external service between the text and the final score. You can reconstruct the entire comparison on paper.

## Slide a fixed window {#section-1}

::: definition Word shingle {#duplicate-1}
A **shingle** of width $k$ is a consecutive sequence of $k$ words. Move the window one word at a time. A length-$n$ report offers $\max(0,n-k+1)$ windows. Collecting these sequences into a set discards both duplicate occurrences and their starting positions.
:::

::: example Mark the disturbed windows {#ex-duplicate-1}
Take width two. Which windows in the first dispatch are absent from the second after changing red to tan?
::: solution
The pairs `the red` and `red boat` disappear. Their replacements are `the tan` and `tan boat`. The remaining six pairs are shared, beginning with `boat waits` and ending with `in fog`. Each report has eight distinct pairs.
:::
:::

::: definition Jaccard similarity {#duplicate-2}
For shingle sets $A$ and $B$ with a nonempty union, the **Jaccard similarity** is the proportion of distinct shingles in their union that occur in both. A value of one means identical sets. Store the common windows as evidence alongside the number.
:::

$$
J(A,B)=\frac{\lvert A\cap B\rvert}{\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert}.
$$

::: example Decide at the boundary {#ex-duplicate-2}
Does a detector flag the two dispatches at a threshold of 60% with width two?
::: solution
The union has $8+8-6=10$ pairs. Six are common, so $J=6/10=0.6$. The lab flags equality. A detector requiring a strict excess would send this pair down a different path.
:::
:::

## Quantify the effect of one change {#section-2}

::: theorem Bound on disturbed windows {#duplicate-3}
Changing a word at zero-based position $j$ can affect at most $k$ windows of width $k$. For $1\le k\le n$, valid starting indices for the affected windows run from $\max(0,j-k+1)$ through $\min(j,n-k)$ inclusive.
:::

::: proof
A window beginning at $i$ contains the changed word exactly when $i\le j\le i+k-1$. Solving for $i$ gives $k$ possible integers before boundary clipping. Intersect these with the legal starts from zero to $n-k$. Near the first and last words this intersection becomes smaller.
:::

::: widget duplicate
width: 2
edits: 1
threshold: 60
caption: Hold the replacement count at one and the threshold at 60%. Compare widths one, two and three. Count the orange bars touching the changed word. Now select two replacements at width two. Verify the shared-window count before reading the similarity. Change only the threshold and observe what remains fixed.
:::

::: example Change a boundary word {#ex-duplicate-3}
At width three, compare replacing the first word with replacing the second. Assume every changed window is new and all windows within each report are distinct.
::: solution
Seven windows exist. The first word affects only one, so $J=6/8=0.75$. The second affects two, giving $J=5/9$, about 0.556. The number of edited words alone cannot predict the score.
:::
:::

::: application Print the disagreement in Python
Construct sets of tuples so word boundaries are explicit. Print the counts across all five widths and inspect the pairs removed from the first report. The check ties the code to the hand calculation.
:::

```python
def shingles(text, k):
    words = text.split()
    return {tuple(words[i:i+k]) for i in range(len(words)-k+1)}
a = "the red boat waits at pier two in fog"
b = a.replace("red", "tan")
for k in range(1, 6):
    x, y = shingles(a, k), shingles(b, k)
    common, union = len(x & y), len(x | y)
    print(k, common, union, round(common/union, 4))
    if k == 2:
        assert (common, union) == (6, 10)
        print(sorted(x-y))
```

Sorting makes the explanation stable across Python sessions. Try a report consisting entirely of the same word. The observed set size will now be much smaller than the count of windows. Keep a separate position list if a reviewer must locate every matching passage.

## From a pair to a decision {#section-3}

::: example Follow a chain {#ex-duplicate-4}
Suppose three documents have feature sets $\{a,b\}$, $\{a,b,c\}$ and $\{b,c\}$. A reviewer groups pairs at or above 0.6. Must the endpoints meet the threshold?
::: solution
Both adjacent similarities are $2/3$, while the endpoints share just $b$ among three features, giving $1/3$. Grouping a connected chain keeps relatives together across splits but may merge distinct material. Review the endpoints before discarding representatives.
:::
:::

::: application Check the size of a recurring footer
Suppose each report contributes eight distinct word pairs from its body and the same twelve from a standard footer. Take two bodies with no pair in common and no pairs shared with the footer. Their sets intersect in twelve pairs and have 28 in the union. A threshold of 0.4 joins them on the strength of the footer alone. Mark the template span, repeat the comparison without it and record the change from $12/28$ to zero.
:::

::: warning
When both texts are shorter than the window, the union is empty. Send that case to a stated short-text rule. Also inspect common boilerplate and local copied passages, which can respectively inflate and hide overlap in a whole-document score.
:::

::: history Long repeated passages (2021)
Lee and colleagues investigated duplication at both document and substring scales. Their experiments connected repetition with memorisation and contamination of evaluation material. See [Deduplicating Training Data Makes Language Models Better](https://arxiv.org/abs/2107.06499).
:::

::: quiz
A detector reports identical width-one sets. Which conclusion follows?

- [ ] The two texts have the same length.
- [ ] The words occur in the same order.
- [x] The distinct normalized words are the same.
::: solution
Set membership loses order and occurrence counts. Even a repeated word can leave the set unchanged.
:::
:::

::: summary
- State the normalization and window width.
- Count distinct shared and union features.
- Inspect the positions behind a score.
- Separate grouping for a split from deciding what to delete.
:::

## Exercises {#exercises}

::: exercise {#try-duplicate-1 level=1 check="8"}
Count width-two windows in nine words.
::: solution
There are $9-2+1=8$ starts.
:::
:::

::: exercise {#try-duplicate-2 level=1 check="7"}
Count width-three windows in nine words.
::: solution
Subtract two from nine to get seven.
:::
:::

::: exercise {#try-duplicate-3 level=1 check="1"}
How many width-three windows contain the last word of a nine-word report?
::: solution
Only the final window ends there, so one.
:::
:::

::: exercise {#try-duplicate-4 level=2 check="3/5"}
Two sets each contain eight elements with six shared. Compute Jaccard similarity.
::: solution
The union has ten elements. Six divided by ten is 0.6.
:::
:::

::: exercise {#try-duplicate-5 level=2 check="4"}
In the lab at width two, how many shared pairs remain after replacing red and two?
::: solution
Each change affects two different windows. Four of the original eight remain.
:::
:::

::: exercise {#try-duplicate-6 level=2}
Give two sequences with the same word set but different counts.
::: solution
`red blue` and `red red blue` both yield the set containing red and blue. Their lengths differ.
:::
:::

::: exercise {#try-duplicate-7 level=3}
A short answer is copied into a much longer document. Propose another overlap measure.
::: solution
Divide the count of shared shingles by the count in the short answer, provided it is nonzero. This directional containment can reach one while whole-document Jaccard remains small.
:::
:::

::: exercise {#try-duplicate-8 level=3}
Why keep original case and punctuation after comparing normalized forms?
::: solution
Normalization can collapse different names, identifiers or expressions into the same sequence. A reviewer needs the original context to decide whether the shared evidence is meaningful and which text, if any, should be excluded.
:::
:::

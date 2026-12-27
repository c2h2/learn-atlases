Eight documents arrive with token lengths 8, 5, 7, 4, 6, 3, 2 and 9. The trainer accepts rectangular arrays, and you would like each row filled as tightly as possible. A beautifully packed row can still train the wrong task if the final token of one document predicts the opening token of its neighbour.

We will account for three quantities that are easily confused in a throughput report. A row has allocated storage, a number of real tokens and a number of scored prediction pairs. They can all differ. In this exercise each document stays intact and includes any boundary tokens it needs.

## Fit the pieces into rows {#section-1}

::: definition First-fit packing {#packing-1}
Take documents in a specified order. Put each into the earliest existing block with enough unused space. If no such block exists, open one. This **first-fit** rule never moves a document already placed. The lab’s longest-first switch reorders the inputs by decreasing length before the same placement rule runs.
:::

::: example Place the first six documents {#ex-packing-1}
At block length 16 with the switch off, which document fills the first block?
::: solution
Lengths 8 and 5 leave three slots there. Length 7 opens block two. Lengths 4 and 6 cannot both join 7, so 4 stays in block two and 6 opens block three. Length 3 then fits exactly into the first block. It need not follow the most recently placed document.
:::
:::

::: definition Occupancy and padding {#packing-2}
With $K$ blocks of width $W$ and $N$ real tokens, **occupancy** is $N/(KW)$ and the padding count is $KW-N$. A pad occupies an allocated slot without supplying a real input token. A final document token is real even when its own next-token prediction is ignored.
:::

::: example Compare with separate rows {#ex-packing-2}
At width 16, the final first-fit blocks have lengths 16, 13 and 15. What is saved relative to giving each document its own row?
::: solution
Eight separate rows allocate 128 positions for 44 real tokens, leaving 84 pads. Three packed rows allocate 48 with four pads. Packing saves 80 positions and reaches $44/48\approx91.7\%$ occupancy.
:::
:::

## Keep the intended labels {#section-2}

::: theorem Prediction count under independent records {#packing-3}
For $D$ nonempty documents with total length $N$, scoring every within-document adjacent pair once yields exactly $N-D$ targets, regardless of how whole documents are grouped into blocks.
:::

::: proof
A document of length $n_i$ contributes $n_i-1$ pairs. Sum that expression across documents. Each start lacks an in-document predecessor, removing exactly one target per document. Reordering or placing documents into shared storage preserves the sum when the boundaries travel with the data.
:::

$$
\begin{aligned}\sum_{i=1}^{D}(n_i-1)&=N-D\\[3pt] &=44-8=36.\end{aligned}
$$

::: widget packing
width: 16
sort: 0
caption: Keep the input order and set width to 11. Record padding. Turn on longest first and inspect which lengths meet in each row. All padding should disappear, yet the prediction count stays at 36. Try width 16 again and identify one document that changed rows without changing its labels.
:::

::: application Inspect a packed label mask in Python
Represent a real slot by its original document number and a padding slot by a negative sentinel. A pair counts only if both identifiers agree and are real. This test catches both training across a boundary and accidental training on padding.
:::

```python
def pack(width, longest):
    sizes = [8,5,7,4,6,3,2,9]
    items = list(enumerate(sizes))
    if longest:
        items.sort(key=lambda r: -r[1])
    rows = []
    for doc, n in items:
        assert 0 < n <= width
        for row in rows:
            if len(row)+n <= width:
                row.extend([doc]*n)
                break
        else:
            rows.append([doc]*n)
    padded = [r+[-1]*(width-len(r)) for r in rows]
    valid = sum(x == y and x >= 0 for r in padded for x,y in zip(r,r[1:]))
    assert valid == sum(sizes)-len(sizes)
    return len(rows), len(rows)*width-sum(sizes), valid
for w in (11, 16):
    print(w, pack(w, False), pack(w, True))
```

The tuples report block count, padding and scored targets. Compare the two five-element input prefixes in the original and sorted orders. Which early choice leaves a gap that a later item cannot fill?

::: example Count invented transitions {#ex-packing-3}
At width 16, what happens if a developer scores every adjacent pair of real positions within each packed block, skipping only padding?
::: solution
There are $44-3=41$ such pairs because three rows each lack a successor at their end. Five extra events correspond to boundaries between documents sharing rows. Compare the document numbers of both ends before including a pair.
:::
:::

## Check what an efficiency figure promises {#section-3}

::: example Prove a particular packing is optimal {#ex-packing-4}
At width 11 the longest-first placement is $9+2$, $8+3$, $7+4$, $6+5$. Can any packing use fewer blocks?
::: solution
The 44 tokens need at least $\lceil44/11\rceil=4$ blocks. This layout attains the lower bound. The argument certifies this instance only. A first-fit heuristic can leave unusable gaps on other inputs.
:::
:::

::: warning
A label mask controls which predictions train the model. An attention mask controls which earlier inputs can influence each prediction. Protecting both may also require resetting document-relative position IDs. Compare a packed run against separate evaluation of the same documents before claiming equivalent learning.
:::

::: history Packing without cross-contamination (2021)
Krell and colleagues described packing short sequences into shared storage with attention constrained to the original examples. The authors measured how much padding this removed. See [Efficient Sequence Packing without Cross-contamination](https://arxiv.org/abs/2107.02027).
:::

::: quiz
A row contains two independent documents of lengths six and four, with no padding. How many prediction pairs should it supply?

- [ ] Ten
- [ ] Nine
- [x] Eight
::: solution
The first contributes five pairs and the second three. The transition joining them is excluded.
:::
:::

::: summary
- Separate allocated, occupied and scored positions.
- Trace the first block with room.
- Preserve document IDs through sorting.
- Test label and attention isolation independently.
:::

## Exercises {#exercises}

::: exercise {#try-packing-1 level=1 check="44"}
Sum the eight example lengths.
::: solution
The first four total 24 and the last four total twenty, giving 44.
:::
:::

::: exercise {#try-packing-2 level=1 check="4"}
How many positions are unused in three blocks of 16 holding 44 tokens?
::: solution
Capacity 48 minus 44 gives four.
:::
:::

::: exercise {#try-packing-3 level=1 check="36"}
Count independent targets for eight documents containing 44 tokens in all.
::: solution
Subtract eight document starts to get 36.
:::
:::

::: exercise {#try-packing-4 level=2 check="5"}
With three nonempty packed blocks, how many cross-document transitions appear among the real neighbours?
::: solution
Eight documents minus three first documents gives five boundaries within blocks.
:::
:::

::: exercise {#try-packing-5 level=2 check="11"}
For width 11 and original order, five blocks are used. Find the padding.
::: solution
Five times eleven minus 44 gives eleven.
:::
:::

::: exercise {#try-packing-6 level=2}
Does perfect occupancy imply every position is a scored target?
::: solution
No. A nonempty document still loses its initial target without an internal predecessor. Four perfectly filled blocks here contain only 36 scored targets among 44 real tokens.
:::
:::

::: exercise {#try-packing-7 level=3}
Give a counterexample to the claim that longest-first always attains the capacity bound.
::: hint
Consider items each longer than half a block.
:::
::: solution
Three items of length six in width ten have total eighteen, giving a lower bound of two blocks. Each needs a separate block, so three are necessary even with optimal ordering.
:::
:::

::: exercise {#try-packing-8 level=3}
A long document is split without overlap at a block boundary. How can you preserve the missing adjacent target?
::: solution
Carry the last token of the previous block into the next as context for the first new target, or provide the label separately at the previous block’s final prediction. Check that no target is scored twice. Preserving a whole longer context requires additional machinery.
:::
:::

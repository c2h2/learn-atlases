A sign painter needs to spell `dockside` using a box of preprinted pieces. A single long piece fits the whole word and costs eight credits. Two shorter pieces cost three credits each. Buying the longest available piece first is convenient, but today it would waste two credits. How can a tokenizer find the cheapest complete spelling without trying every possible string of purchases?

We will replace the sign with a string of eight letters. Give each vocabulary entry a fixed cost and require exact coverage in the original order, with neither gaps nor overlaps. This turns segmentation into a shortest-path problem with a particularly helpful direction of travel.

## Build the graph of choices {#section-1}

::: definition Segmentation lattice {#segment-1}
Place boundaries at offsets zero through $n$ for a string of length $n$. Draw an edge from $i$ to $j$ whenever the piece occupying the half-open slice $[i,j)$ belongs to the vocabulary. The resulting **lattice** represents every valid encoding as a path from zero to $n$. Require every piece to consume at least one character.
:::

::: example Draw the outgoing edges {#ex-segment-1}
The vocabulary is `do`, `ck`, `dock`, `si`, `de`, `side` and `dockside`. Which edges leave zero and which leave four?
::: solution
From zero you can reach 2, 4 or 8 by using `do`, `dock` or `dockside`. From four you can reach 6 or 8 with `si` or `side`. The full lattice has five complete paths because the unsplit edge competes with two ways to spell each half.
:::
:::

::: definition Additive unigram cost {#segment-2}
A **unigram** model assigns each piece a score independent of its neighbours. When the path weight is a product of piece probabilities $p(u)$, taking the negative logarithm turns it into a sum of costs $c(u)=-\ln p(u)$. The lab uses adjustable teaching costs directly. They need not define a normalized probability table.
:::

::: example Compare complete candidates {#ex-segment-2}
At the defaults, `dock` and `side` each cost three. Each two-letter piece costs two. What do the five encodings cost?
::: solution
In figure order the totals are 8, 6, 7, 7 and 8. The two four-letter pieces win. Although two choices tie at seven, neither is optimal. A tie counter must count only paths attaining the minimum.
:::
:::

## Save one answer per boundary {#section-2}

::: theorem Optimal prefix recurrence {#segment-3}
Let $D(j)$ be the cheapest way to spell the prefix ending at boundary $j$. Start with $D(0)=0$. For every other boundary minimize over edges ending there. A minimum over no reachable predecessor is infinite.
:::

$$
D(j)=\min_{(i,j)\ \mathrm{edge}}\{D(i)+c(x[i:j])\}.
$$

::: proof
Consider the last piece of an optimal path to $j$. If the earlier path to $i$ were more expensive than $D(i)$, swapping in a cheaper prefix would improve the whole path because the final piece has a fixed cost. That contradicts optimality. Every candidate predecessor lies to the left, so one forward pass suffices.
:::

::: example Compute a three-way tie {#ex-segment-3}
Set `dock` to four and `dockside` to seven. How many cheapest complete encodings reach the end?
::: solution
The prefix `dock` costs four either directly or through `do + ck`. Adding `side` gives two paths costing seven. The whole word gives a third. Using `si + de` would add four to the prefix and lose by one.
:::
:::

::: widget segment
dock: 3
whole: 8
caption: Begin at the defaults and save a comparison. Raise the prefix cost to 5 while keeping the whole at 8. Identify the new winner and read the best-prefix value. Move to 4 and 7 to reproduce the tie. Lower only the whole-word cost by 0.1 and check which green bars vanish.
:::

::: application Recover a path in Python
Store a predecessor and piece whenever a lower cost is found. The array of scores tells you the price. Traversing the predecessor links in reverse tells you what to buy. This version retains the first equal-cost winner encountered.
:::

```python
text = "dockside"
cost = {"do":2,"ck":2,"dock":3,"si":2,"de":2,"side":3,"dockside":8}
d = [0] + [float("inf")]*len(text)
prev = {}
for j in range(1, len(d)):
    for piece, price in cost.items():
        i = j-len(piece)
        if i >= 0 and text[i:j] == piece and d[i]+price < d[j]:
            d[j], prev[j] = d[i]+price, (i, piece)
j, path = len(text), []
assert j in prev
while j:
    j, piece = prev[j]
    path.append(piece)
path.reverse()
assert "".join(path) == text and sum(cost[p] for p in path) == d[-1]
print(d[-1], path)
```

Remove `side` from the dictionary and repeat. The suffix is still reachable through two smaller pieces. Remove both `side` and `de` while keeping the whole word. Only the long edge can complete the spelling now, even though several shorter prefixes are reachable.

## Know when the state needs more memory {#section-3}

::: example Add a transition price {#ex-segment-4}
A printer charges an extra five when `side` follows the single piece `dock`. Will a table keeping only the cheapest prefix at position four still suffice?
::: solution
At default costs the single prefix costs three and the split prefix four. The first now completes for eleven using `side` and the second for seven. Losing the second prefix hides that candidate. Store the previous piece in the state when continuation depends on it.
:::
:::

::: warning
An unreachable end requires an explicit policy such as byte fallback with specified costs. Never follow a missing predecessor silently. The best path also differs from the total probability of all valid paths, which requires summing their weights.
:::

::: history More than one segmentation (2018)
Kudo described subword regularisation using alternative segmentations, including sampling from a unigram model. The best path is just one possible encoding of a sentence. See [Subword regularization](https://arxiv.org/abs/1804.10959).
:::

::: quiz
Which quantity does a predecessor link supply?

- [ ] The size of the training corpus
- [x] The earlier boundary used by a selected path
- [ ] The sum of all path probabilities
::: solution
The link identifies the edge used to enter the current boundary and allows backtracking.
:::
:::

::: summary
- Represent pieces as forward edges.
- Use fixed additive costs for the simple recurrence.
- Store choices for reconstruction.
- Check ties, unreachable ends and context dependence.
:::

## Exercises {#exercises}

::: exercise {#try-segment-1 level=1 check="9"}
How many boundaries occur in an eight-letter string including both ends?
::: solution
There are eight intervals and nine boundaries.
:::
:::

::: exercise {#try-segment-2 level=1 check="5"}
How many valid paths appear in the figure?
::: solution
Four combinations of halves and one whole edge give five.
:::
:::

::: exercise {#try-segment-3 level=1 check="6"}
What is the cheapest default price?
::: solution
Use `dock` and `side` for three each, totaling six.
:::
:::

::: exercise {#try-segment-4 level=2 check="3"}
How many optimal paths exist at settings 4 and 7?
::: solution
Two prefix choices plus the whole edge give three.
:::
:::

::: exercise {#try-segment-5 level=2 check="4"}
Set the cost of `dock` to eight. What does the cheapest prefix of length four cost?
::: solution
The two pieces `do` and `ck` cost two each, totaling four.
:::
:::

::: exercise {#try-segment-6 level=2}
Why disallow a zero-length piece?
::: solution
It creates an edge from a boundary to itself. A simple forward recurrence then depends on the very state it is computing.
:::
:::

::: exercise {#try-segment-7 level=3}
How would you count all optimal encodings without storing them individually?
::: solution
Keep a path count at each boundary, initialized to one at zero. Replace the count by the predecessor count on a strict improvement and add that count on a tie. Ignore unreachable predecessors.
:::
:::

::: exercise {#try-segment-8 level=3}
What is the time cost once a lattice with $E$ edges and $n+1$ vertices is built?
::: solution
Visit each vertex and each incoming edge once. The forward pass takes $O(n+E)$ time with constant-time arithmetic. Generating candidate edges and comparing text are separate costs.
:::
:::

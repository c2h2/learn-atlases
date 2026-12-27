A port authority has a stack of slips containing just four distinct words. A reader already knows individual letters. Which longer pieces would let the reader represent this particular stack with fewer symbols? Try choosing one frequent pair, writing the stack again and asking the same question. Watch how each decision changes the candidates for the next round.

We use the ASCII words `port`, `ports`, `fort` and `sort`. Each letter occupies one byte, so letter pairs and byte pairs coincide at the start. Words are separate units with no end marker in this exercise. Real tokenizers can make different choices about boundaries, whitespace and the initial alphabet.

## Count occurrences in the current representation {#section-1}

::: definition Weighted pair count {#merges-1}
A **pair count** is the number of adjacent occurrences of two current symbols in order. For a word type seen $f$ times, count each adjacent occurrence within that word $f$ times. Repeated word types can be kept once in memory with their frequencies attached.
:::

::: example Resolve the first tie {#ex-merges-1}
With two extra copies of `port`, frequencies are 4, 3, 2 and 1 in word-list order. Which pair wins in the lab?
::: solution
Every word has `o r` and `r t`, so both counts are ten. The lab compares tied pair labels in ascending lexical order and selects `o r`. The competing `p o` appears only in the first two types and scores seven.
:::
:::

::: definition Ordered merge rule {#merges-2}
A **merge** creates one new symbol representing the concatenation of a chosen adjacent pair. Replace matching pairs from left to right without using an occurrence twice in the same pass. Store the rules in the order learned. Later rules may name the output of earlier ones.
:::

::: example Recount from scratch {#ex-merges-2}
What is the representation of `ports` after the first two merges? Why can the old count for `r t` no longer be used?
::: solution
First obtain `p or t s`. The letter `r` now lives inside a larger symbol, so the old adjacent pair disappears. The new `or t` pair occurs ten times across the stack and wins the next round. The plural becomes `p ort s`.
:::
:::

## Track how much work was saved {#section-2}

::: theorem Exact length reduction {#merges-3}
For word type $j$ with frequency $f_j$, let $m_j$ be the number of actual non-overlapping replacements made in a pass. The weighted total symbol count falls by $\sum_j f_jm_j$. A raw pair count can exceed this saving.
:::

::: proof
Each replacement consumes two current symbols and emits one, saving exactly one position. The disjoint replacements have no shared positions, so their savings add. Multiplying by frequency accounts for the physical copies represented by one stored word type.
:::

::: example Audit three rounds {#ex-merges-3}
The initial stack uses $4(4)+3(5)+2(4)+1(4)=43$ symbols. How many remain after three rounds?
::: solution
The first two passes each save ten. The third joins `p ort` in the first two word types, saving seven. The remaining total is $43-10-10-7=16$. Count four single-symbol ports, three two-symbol plurals, two two-symbol forts and one two-symbol sort.
:::
:::

::: widget merges
rounds: 3
copies: 2
caption: Set extra copies to 2 and step from zero to three merges. Confirm each running total. Continue to eight requested merges and compare the number actually performed. Set extra copies to zero and predict which counts change before looking at the word rows.
:::

::: application Learn the rules in Python
Store a token list for each word and scan all adjacent pairs at every pass. The tie key sorts on negative count first and the pair itself second. After applying a rule, rejoin each representation to check that it still spells the original word.
:::

```python
from collections import Counter
freq = {"port":4, "ports":3, "fort":2, "sort":1}
pieces = {w:list(w) for w in freq}
for step in range(8):
    counts = Counter()
    for w, xs in pieces.items():
        for pair in zip(xs, xs[1:]):
            counts[pair] += freq[w]
    if not counts:
        break
    pick = min(counts, key=lambda k: (-counts[k], k))
    for w, xs in pieces.items():
        out, i = [], 0
        while i < len(xs):
            size = 2 if tuple(xs[i:i+2]) == pick else 1
            out.append("".join(xs[i:i+size]))
            i += size
        assert "".join(out) == w
        pieces[w] = out
    print(pick, sum(freq[w]*len(pieces[w]) for w in freq))
```

The loop ends after six useful rules because each word is now a single symbol. Every further reduction would require a change to the boundary policy. The starter alphabet and the rule list together determine which strings can be represented and how.

## Test a troublesome run of letters {#section-3}

::: example Three adjacent copies {#ex-merges-4}
How many `a a` pairs are counted in `a a a`, and how many replacements fit?
::: solution
There are two pairs starting at indices zero and one. They share the middle symbol. A left-to-right pass produces `aa a`, saving one position. Reporting two saved positions would make the length ledger inconsistent.
:::
:::

::: warning
Learning rules on evaluation text lets its frequencies affect the representation. Freeze the vocabulary and merge order before the comparison. Keep the same normalization and boundary policy at inference. A greedy choice at one step gives no guarantee of the globally shortest segmentation after a fixed number of rules.
:::

::: history Subword merges for rare words (2015)
Sennrich, Haddow and Birch adapted byte-pair encoding to subword segmentation in neural translation. Their merge rules gave a way to compose less familiar words from known pieces. See [Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/abs/1508.07909).
:::

::: quiz
After merging `o r`, which pair must be counted as a new candidate in `fort`?

- [ ] `o r`
- [ ] `r t`
- [x] `or t`
::: solution
The representation is now `f or t`. The current symbols determine adjacency.
:::
:::

::: summary
- Weight pairs by word frequency.
- Specify tie breaking and word boundaries.
- Recount after each pass.
- Verify both reconstruction and actual length savings.
:::

## Exercises {#exercises}

::: exercise {#try-merges-1 level=1 check="10"}
How many word occurrences appear at the default settings?
::: solution
Add four, three, two and one to get ten.
:::
:::

::: exercise {#try-merges-2 level=1 check="7"}
How many initial `p o` occurrences are there at the defaults?
::: solution
The two eligible types occur four and three times, making seven.
:::
:::

::: exercise {#try-merges-3 level=1 check="33"}
What is the weighted length immediately after the first merge?
::: solution
Subtract ten from 43 to obtain 33.
:::
:::

::: exercise {#try-merges-4 level=2 check="16"}
How many symbols remain after three merges at the defaults?
::: solution
Subtract ten, ten and seven from 43 to get sixteen.
:::
:::

::: exercise {#try-merges-5 level=2 check="2"}
How many replacements fit into a run of five identical letters when pairing adjacent copies once?
::: solution
Take two disjoint pairs and leave the fifth letter single, giving two replacements.
:::
:::

::: exercise {#try-merges-6 level=2}
Why are the words stored with frequencies instead of physically repeating every copy?
::: solution
The count is linear in identical occurrences. Multiplication reproduces the same pair histogram with fewer repeated scans.
:::
:::

::: exercise {#try-merges-7 level=3}
Encode `forts` using the six learned lab rules. Assume all input letters are known.
::: hint
Follow the rules in their learned order.
:::
::: solution
The first two rules create `ort`. Neither port rule applies to an initial f. The fort rule produces `fort s`. There is no rule joining that final pair.
:::
:::

::: exercise {#try-merges-8 level=3}
Propose a regression test for a change in tie handling.
::: solution
Keep a corpus with equal counts for `o r` and `r t`, store the expected first pair and record intermediate token sequences. A final decoded-text comparison alone can pass even when all intermediate IDs changed.
:::
:::

The first word is always `ferry`. The next might be `amber`, `blue`, `jade` or `red`. A port, a time and a post number follow. Seven positions after the first colour, the model reads `flag`. Its job now is to predict the colour it saw earlier. We can test that particular ability separately from all the other words it must predict.

Open the CPU project above and inspect the initial prediction before training. The browser and the Python implementation use the same synthetic reports. This chapter builds the corpus by enumeration. The purpose of the artificial grammar is that we can account for every example, every withheld route and each prediction target.

## Read one complete example {#section-1}

::: definition Harbour grammar {#reports-1}
Choose a port $p$ and post $s$ from zero through five, and a time and colour each from zero through three. Place their words into a fixed frame. Insert the same colour twice. Add start and end markers. Together the seven fixed symbols and twenty field words form a vocabulary of 27 distinct tokens.
:::

`<bos> ferry blue via south at dawn post three flag blue <eos>`

::: example Translate the indices {#ex-reports-1}
The example uses `report(2, 2, 0, 1)`. Why does the post appear as `three` while its identifier is two?
::: solution
The callable uses zero-based positions in the port, post, time and colour lists. Post index two selects the third word, `three`. The final vocabulary ID is different again. The word `three` has vocabulary ID 23 and appears at sequence position eight, which the model predicts from row seven.
:::
:::

::: definition Shifted targets {#reports-2}
One report contains twelve tokens including both markers. The input contains positions zero through ten. Target row $i$ holds the token at position $i+1$. The loss averages eleven prediction errors per report. With a causal mask, row nine can see the earlier colour at two and the word `flag` at nine, while the repeated answer at ten remains hidden.
:::

::: example Count predictions per update {#ex-reports-2}
An update draws 24 reports with replacement. How many supervised predictions does it use, and how many ask for the repeated colour?
::: solution
There are $24\times11=264$ targets. Exactly 24 are repeated colours, one per sampled report, even if two draws pick the same row. Thus the copying task accounts for one eleventh of the terms in the training mean.
:::
:::

## Reserve combinations before making variants {#section-2}

::: theorem Balanced route split {#reports-3}
Assign the entire route $(p,s)$ by the residue $(p+s)\bmod6$. Residues zero through three are training, four is validation and five is the reserved test. Every individual port and every individual post appears in every partition. A route never appears in two partitions.
:::

::: proof
Fix a port. Adding that port modulo six permutes the six post indices, so each residue occurs exactly once. There are six choices of port, giving six routes per residue. By symmetry fixing a post yields the same coverage. Each route admits four times and four colours. All sixteen variants inherit the same assignment because neither field occurs in the residue rule.
:::

$$
\begin{gathered}N_{\rm train}=4\cdot6\cdot16=384,\\[3pt] N_{\rm valid}=N_{\rm test}=6\cdot16=96.\end{gathered}
$$

::: example Move one post {#ex-reports-3}
Keep port two. Compare post IDs one, two and three. Which route does the workshop use in the colour probe?
::: solution
The residues are three, four and five. These routes belong to training, validation and test respectively. The colour probe uses post two at dawn. The lesson lab opens at post three, so move left one cell to inspect the workshop route.
:::
:::

::: widget reports
port: 2
post: 3
colour: 1
caption: At the initial port and post, change the flag ID across its four values. The two printed colour words should always match and the split should stay fixed. Sweep the post ID instead, count how many cells in this row belong to training and verify the proof again in a different column.
:::

## Audit the generated arrays {#section-3}

::: application Enumerate all reports in Python
Run this in the extracted examples folder beside `harbour.py`. Inspect the route pairs at token positions four and eight, test disjointness and check the earlier and repeated colour for every generated row. No training is required for this audit.
:::

```python
import harbour as hb
from collections import Counter
parts = hb.datasets()
seen_routes = set()
for name, rows in parts.items():
    routes = Counter(map(tuple, rows[:, [4,8]]))
    assert seen_routes.isdisjoint(routes)
    seen_routes.update(routes)
    assert set(routes.values()) == {16}
    assert (rows[:,2] == rows[:,10]).all()
    print(name, rows.shape, len(routes), rows[:,1:].size)
assert len(seen_routes) == 36
print(" ".join(hb.WORDS[j] for j in hb.report(2,2,0,1)))
```

The training array has shape $(384,12)$ and 4,224 shifted targets. Validation and test each have 1,056 targets. This code checks the design of the test inputs without selecting a checkpoint by test performance.

::: example Derive a grammar benchmark {#ex-reports-4}
If one report is drawn uniformly from the 384 training possibilities, what is the ideal expected negative log probability per target for a predictor that knows this distribution?
::: solution
Each full report has probability $1/384$. The chain of correct conditional probabilities multiplies to that number. The expected sum of negative log probabilities is $\ln384$ nats, or about 0.541 per target after division by eleven. This benchmark depends on the specified distribution.
:::
:::

::: warning
A predictor assigning zero mass to every unseen route can be optimal on the training distribution and fail badly on a withheld route. The fixed grammar makes generalization to recombined fields measurable. It does not test unseen words, free-form syntax or factual knowledge about ports.
:::

::: history A deliberately small language setting (2023)
The TinyStories study explored the relationship between simpler text and the capabilities of small models. The harbour task narrows the language further to a grammar that can be enumerated completely. See [TinyStories](https://arxiv.org/abs/2305.07759).
:::

::: quiz
Which exact item is withheld by this split?

- [ ] Every appearance of the port word `south`
- [ ] Every appearance of the colour `blue`
- [x] A particular ordered port and post combination
::: solution
The modular rule groups combinations. Each field value separately appears throughout the partitions.
:::
:::

::: summary
- Enumerate all fields and markers.
- Check each target shift by position.
- Assign routes before expanding time and colour.
- Describe what the split can measure.
:::

## Exercises {#exercises}

::: exercise {#try-reports-1 level=1 check="36"}
How many distinct port and post pairs exist?
::: solution
Six ports times six posts gives 36.
:::
:::

::: exercise {#try-reports-2 level=1 check="16"}
How many reports share a route?
::: solution
Four times of day multiplied by four colours gives sixteen.
:::
:::

::: exercise {#try-reports-3 level=1 check="576"}
How many reports are generated in total?
::: solution
Multiply 36 by sixteen to obtain 576.
:::
:::

::: exercise {#try-reports-4 level=2 check="4224"}
How many training targets appear in one complete enumeration?
::: solution
Multiply 384 by eleven to obtain 4,224.
:::
:::

::: exercise {#try-reports-5 level=2 check="9"}
Which zero-based query row predicts the second colour?
::: solution
The answer is at position ten, so query nine predicts it.
:::
:::

::: exercise {#try-reports-6 level=2}
Why is a random report-level split unsuitable for the stated question?
::: solution
Different times or colours on the same route could reach both training and evaluation. A held-out report would then need no new route combination.
:::
:::

::: exercise {#try-reports-7 level=3}
For a fixed port, derive the possible training post count and its uniform conditional entropy in nats.
::: hint
Use the four training residues.
:::
::: solution
Exactly four post indices yield those residues. Under uniform training reports each has probability one quarter given the port, and the conditional entropy is $\ln4$.
:::
:::

::: exercise {#try-reports-8 level=3}
Give a split that would test a different, more demanding question about colours.
::: solution
Reserve every report containing one particular colour and define how its vocabulary entry is available. No training example then teaches the input or output use of that colour. This evaluates behavior on an unseen value and can no longer isolate recombination of known route fields.
:::
:::

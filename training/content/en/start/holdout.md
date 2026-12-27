A ferry route appears in sixteen reports. The colour and time change, but the port and post keep returning as a pair. A random shuffle puts some reports in training and their relatives in the exam. A good score could now mean “I recognize this route.” What if the real question was about a route absent from the archive?

A split is a statement about the population you hope to predict. A familiar route on a new day, a new combination of known locations and an entirely new port are three different exams. An exact string comparison alone cannot tell you which one you built.

## Define what must travel together {#section-1}

::: definition Family key {#holdout-1}
A **family key** identifies examples that must remain together for a specific claim. For unseen routes choose the ordered pair of port and post. For unseen authors choose an author identifier. Define it on the original record and pass it to every excerpt or augmented version.
:::

::: definition Three roles for data {#holdout-2}
Training examples determine weights. Validation examples guide choices such as model size and stopping time. An untouched **test set** estimates performance after those choices have been fixed. Once test results influence further choices, the same numbers cannot serve as an independent final estimate for the revised procedure.
:::

::: example Make two keys {#ex-holdout-1}
Compare `south / three / dawn / blue` with `south / three / dusk / jade`. Which proposed split would keep them together?
::: solution
Both share the route key `(south, three)`. A report-level key including time and colour would separate them. A port key also keeps them together but additionally locks every other south route into that partition.
:::
:::

## Calculate the risk of a relative {#section-2}

::: theorem Conditional overlap {#holdout-3}
Assign each row independently to training with probability $a$ and otherwise to a holdout. In a family of size $m$, let $H$ denote the event that a designated row is held out. Let $L$ mean at least one other row in that family enters training. Then
:::

$$
P(L\mid H)=1-(1-a)^{m-1}.
$$

::: proof
Conditioning fixes only the designated row. Each of the remaining $m-1$ relatives must avoid training for there to be no overlap. Independence lets us multiply their probabilities. Subtracting this one way to avoid overlap from one counts every way for at least one relative to enter training.
:::

::: example Inspect a particular exam paper {#ex-holdout-2}
Consider a held-out member of a four-row family with 80% training probability. What is the chance of a training relative?
::: solution
All three other rows avoid training with probability $0.2^3=0.008$. A training relative therefore exists with probability 0.992. This is a probability of exposure. It does not tell us how much the model exploits it.
:::
:::

::: example Inspect a random family {#ex-holdout-3}
Before picking any held-out row, what is the probability that the four-row family spans both partitions?
::: solution
Exclude the cases all train and all holdout. Compute $1-0.8^4-0.2^4=0.5888$. Entirely training families count in this experiment even though their members can never appear as exam papers.
:::
:::

::: widget holdout
copies: 4
share: 80
caption: With four reports and an 80% training share, compare Split rows (99.2%) with Family split in two (58.88%). Change family size to one, then ten. Return to four and move the training share from 50% toward 90%. Explain why the conditional risk rises as the unconditional chance of a split family falls.
:::

::: application Enumerate the split decisions in Python
With four independent rows there are only sixteen assignment patterns. Weight each pattern by its own probability. Compare the fraction of all probability mass spanning both groups with the corresponding fraction restricted to patterns that hold out the first row.
:::

```python
from itertools import product
from math import prod, isclose
a, m = 0.8, 4
mass = {r: prod(a if b else 1-a for b in r)
        for r in product([0, 1], repeat=m)}
both = sum(w for r, w in mass.items() if 0 < sum(r) < m)
joint = sum(w for r, w in mass.items() if not r[0] and any(r))
risk = joint / (1-a)
assert isclose(risk, 1-(1-a)**(m-1))
print(round(both, 4), round(risk, 4))
```

Change $a$ to 0.2 and compare. Swapping the train and holdout labels leaves the whole-family event unchanged. The condition that the first row is held out breaks this symmetry for the second question.

## Audit the split you actually made {#section-3}

::: example Count the project routes {#ex-holdout-4}
Six ports and six posts give 36 routes. Assign residues of the port-plus-post sum modulo six, using four residues for training and one each for validation and test. How many examples enter each?
::: solution
Each port sees each residue exactly once across six posts. The partitions contain 24, 6 and 6 routes. Multiplying each by sixteen time-colour combinations gives 384, 96 and 96 reports. Every port appears in all three.
:::
:::

::: warning
The independent formula changes under fixed-size sampling. Group splitting guarantees zero shared keys only under the key you chose. Check for aliases, duplicate source files, overlapping time windows and features computed using future records. Record row counts and distinct-key intersections after every transformation.
:::

::: history Selection has its own error (2010)
Cawley and Talbot demonstrated how fitting a model selection criterion can bias performance estimates. Searching many settings changes what a winning validation score means. See [Selection bias in model evaluation](https://jmlr.org/papers/v11/cawley10a.html).
:::

::: quiz
What claim does a route-disjoint split with all ports present directly test?

- [ ] Performance on ports never seen before
- [x] Performance on new port–post combinations
- [ ] Performance after learning a new vocabulary
::: solution
The pairing is new, while each part of the pair can have appeared during training.
:::
:::

::: summary
- Tie the family key to a claim.
- Distinguish conditional and family-wide overlap.
- Assign before producing derivatives.
- Check membership and counts after processing.
:::

## Exercises {#exercises}

::: exercise {#try-holdout-1 level=1 check="36"}
How many routes can six ports and six posts form?
::: solution
There are $6\times6=36$ ordered combinations.
:::
:::

::: exercise {#try-holdout-2 level=1 check="0"}
For a singleton family, what is the probability of a training relative given a held-out row?
::: solution
No relatives exist, so it is zero.
:::
:::

::: exercise {#try-holdout-3 level=1 check="4/5"}
At training share 80%, what is the conditional risk for two rows?
::: solution
One relative remains, so its training probability is 0.8.
:::
:::

::: exercise {#try-holdout-4 level=2 check="7/8"}
At a half share and size four, what is the family-wide split probability?
::: solution
Remove two outcomes each of probability $1/16$, giving $14/16=0.875$.
:::
:::

::: exercise {#try-holdout-5 level=2 check="96"}
How many reports belong to one residue in the project?
::: solution
Six routes times sixteen variants give 96.
:::
:::

::: exercise {#try-holdout-6 level=2}
Why can disjoint document IDs still give repeated text in two partitions?
::: solution
Different documents can quote the same source or mirror each other. Group the shared material before splitting or quantify the overlap separately.
:::
:::

::: exercise {#try-holdout-7 level=3}
A single large family supplies half the rows. Can row counts alone describe test coverage?
::: solution
No. Publish both row-weighted accuracy and an average over families, together with family sizes. A row-weighted result gives that large family half the influence.
:::
:::

::: exercise {#try-holdout-8 level=3}
Exactly two of four rows are selected uniformly for training. All four belong to one family. What assumption fails in the lab formula?
::: solution
Selection is dependent. Once one row is held out, two of the three remaining rows must train, so overlap is certain. Independent assignment with probability one half would instead allow all three to be held out.
:::
:::

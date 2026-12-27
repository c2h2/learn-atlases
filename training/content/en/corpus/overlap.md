Two versions of a benchmark report 62% and 55% accuracy for the same model. The first contains a set of questions found in a training archive. The second excludes those questions. A headline says that memorization added seven percentage points. The arithmetic may be right, yet the explanation requires another experiment.

An overlap audit has two jobs. Document exactly what matched and calculate how much that subset influences the reported result. Keep a separate question open about how the model would have performed had the material never been used. That alternative training history is absent from a single evaluation run.

## Specify what counts as a match {#section-1}

::: definition Evaluation overlap {#overlap-1}
An **overlap flag** records that a particular evaluation item satisfies a declared matching procedure against a specified data version. Possible evidence includes a complete identical prompt, a long answer passage or a distinctive shared example. Keep the matching spans, transformations and source IDs for review.
:::

::: example Review two snippets {#ex-overlap-1}
Every question begins “Choose one answer below.” One training page contains that instruction. Another contains the full question, options and answer key for a single item. Should both trigger the same disposition?
::: solution
The instruction is a common template and supplies little item-specific evidence. The full match reveals the requested decision. Preserve the evidence types separately and describe whether each counts in the main overlap subset.
:::
:::

::: definition Unmatched subset {#overlap-2}
The **unmatched subset** contains items for which the procedure found no evidence meeting the rule. A failed exact search cannot exclude paraphrases, translations or unexamined data sources. Give the rule and its coverage alongside any score labelled clean.
:::

## Reconstruct the headline number {#section-2}

::: theorem Mixture identity {#overlap-3}
Let $q$ be the proportion of matched items, $a$ the accuracy on the unmatched subset and $b$ the accuracy on matches. When items count equally and both subsets are present, the total score $S$ and its gap from $a$ obey
:::

$$
\begin{gathered}S=(1-q)a+qb,\\[3pt] S-a=q(b-a).\end{gathered}
$$

::: proof
Out of $N$ items, $(1-q)N$ contribute at rate $a$ and $qN$ at rate $b$. Sum the correct counts and divide by $N$. Subtract the baseline $a$ and collect terms. This argument applies to expected correct counts as well, in which case intermediate values may be fractional.
:::

::: example Recover the seven points {#ex-overlap-2}
In a hundred questions, twenty overlap and eighteen of those are correct. The model answers 44 of the other eighty correctly. Compare the two published numbers.
::: solution
The unmatched score is $44/80=55\%$ and the matched score $18/20=90\%$. All items yield $(44+18)/100=62\%$. The subset difference of 35 points contributes $0.20\times35=7$ points to the headline.
:::
:::

::: widget overlap
shared: 20
clean: 55
seen: 90
caption: Keep unmatched accuracy at 55% and overlap accuracy at 90%. Move the overlap count from 20 to 40 and predict the gap before reading it. Then set the two accuracies equal. Finally set unmatched accuracy to 80% and overlap accuracy to 60%. Explain why the gap changes sign.
:::

::: example A negative gap {#ex-overlap-3}
Forty of a hundred items overlap. Their accuracy is 60% against 80% elsewhere. What would dropping them do?
::: solution
The combined expectation is $0.4\times0.6+0.6\times0.8=0.72$. Dropping them raises the reported accuracy to 80%. The matched questions may be more difficult or may belong to a different subject.
:::
:::

::: application Audit the item counts in Python
Construct a tiny item-level result list. The first entry in each pair indicates the audit decision, the second the prediction outcome. Compute the aggregate by two different routes so an incorrect denominator shows up immediately.
:::

```python
from fractions import Fraction
items = [(0,1)]*44 + [(0,0)]*36 + [(1,1)]*18 + [(1,0)]*2
def accuracy(rows):
    return Fraction(sum(y for _, y in rows), len(rows))
matched = [r for r in items if r[0]]
other = [r for r in items if not r[0]]
q = Fraction(len(matched), len(items))
a, b = accuracy(other), accuracy(matched)
assert accuracy(items) - a == q*(b-a)
print(float(a), float(b), float(accuracy(items)), float(q*(b-a)))
```

Relabel two matched successes as unmatched and recompute without changing any predictions. The headline remains fixed but both subset results move. A match rule can change the interpretation of a frozen score.

## Investigate the alternative explanations {#section-3}

::: example Bound an unknown subset {#ex-overlap-4}
A curator knows that 10% of items matched and that unmatched accuracy is 70%. The matched score was never recorded. Bound the overall accuracy.
::: solution
Allow the missing rate to range from zero to one. The overall score lies from $0.9\times0.7=0.63$ through $0.63+0.10=0.73$. A narrower bound would require additional evidence about matched items.
:::
:::

::: application Correct two disputed matches
Of the original twenty matched items, reviewers decide that two share only a boilerplate instruction. Both were answered correctly. Move the items with their outcomes. The matched group now scores $16/18$, and the unmatched group scores $46/82$, about 56.1%. The full score stays at 62%. Correcting a detector can move the reported clean score by over a point without changing a single model prediction. Keep the two item IDs in the audit record.
:::

::: warning
Removing evaluation items changes the exam. A causal test of training exposure would compare matched training runs with and without the material, equalize other resources, keep the exam fixed and repeat across seeds. Also distinguish an item present in a source archive from one actually reached by the training sampler.
:::

::: history Looking at repeated passages
The experiments in [Deduplicating Training Data Makes Language Models Better](https://arxiv.org/abs/2107.06499) motivate checking for repeated substrings as well as whole-document matches. A page with new surrounding commentary can still contain an entire evaluation answer.
:::

::: quiz
A detector finds zero matches in a hundred items. Which statement is warranted?

- [ ] All questions are guaranteed to be unseen.
- [ ] The matched subset has zero accuracy.
- [x] This audit found no matches under its recorded rule.
::: solution
There are no observations for a matched accuracy estimate. A missed form of overlap remains possible.
:::
:::

::: summary
- Store evidence for each match.
- Publish both subset sizes and results.
- Distinguish percentage points from relative gains.
- Separate score decomposition from a causal test.
:::

## Exercises {#exercises}

::: exercise {#try-overlap-1 level=1 check="80"}
Twenty of a hundred overlap. How many are unmatched?
::: solution
Subtract twenty from a hundred to get eighty.
:::
:::

::: exercise {#try-overlap-2 level=1 check="90"}
Eighteen of twenty matched items are correct. Give the percentage number.
::: solution
The fraction is 0.9, or 90%.
:::
:::

::: exercise {#try-overlap-3 level=1 check="7"}
What is the gap in percentage points between 62% and 55%?
::: solution
Subtract 55 from 62 to obtain seven points.
:::
:::

::: exercise {#try-overlap-4 level=2 check="14"}
Forty percent overlap with a 35-point subset difference. Find the overall gap in points.
::: solution
Multiply 0.40 by 35 to get fourteen.
:::
:::

::: exercise {#try-overlap-5 level=2}
Why can a gap of zero coexist with many matches?
::: solution
The two subsets can have equal accuracy. Their difference then vanishes whatever their sizes.
:::
:::

::: exercise {#try-overlap-6 level=2}
A detector matches the same item to five training pages. How many benchmark items enter the overlap count?
::: solution
One. Retain all five evidence records but aggregate by the distinct evaluation ID for the stated score.
:::
:::

::: exercise {#try-overlap-7 level=3}
Derive the matched accuracy if $S=0.74$, $a=0.70$ and $q=0.20$.
::: hint
Rearrange the gap identity.
:::
::: solution
Use $b=a+(S-a)/q=0.70+0.04/0.20=0.90$. A value outside zero to one would signal incompatible inputs or weighting.
:::
:::

::: exercise {#try-overlap-8 level=3}
Design an audit for overlap concentrated in one subject.
::: solution
Compute counts and accuracies within each subject. Compare subject-matched items of similar difficulty and report the effect of holding subject weights fixed. A large aggregate gap could otherwise arise from different subject mixtures alone.
:::
:::

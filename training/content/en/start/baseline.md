Suppose a system guesses the next word correctly in seven reports out of ten. Is that impressive? If seven of the ten targets were `red`, a clerk could have matched it by saying the same thing each time. If the same system was also certain that `jade` would never appear, a single new report might make its probability estimates unusable.

Build a modest opponent first. Choose an information limit, count its evidence and score its predictions on exactly the decisions the learned system will face. This makes the phrase “beats a baseline” precise enough to check.

## Make a table for one context {#section-1}

::: definition Conditional frequency {#baseline-1}
For a context $c$, let $n(c,v)$ count training events in which token $v$ follows $c$. A **bigram baseline** takes just the last visible token as its context. It keeps one row of counts per predecessor and may make different predictions after `post` and `flag`.
:::

::: example Read a row {#ex-baseline-1}
In a three-colour exercise, `flag` precedes red six times, blue three times and jade zero times. Estimate their probabilities from raw counts.
::: solution
Divide by the nine events in that row. The results are $2/3$, $1/3$ and zero. Counting every token in the training set in the denominator would answer a different question about joint occurrence.
:::
:::

::: definition Surprisal {#baseline-2}
For a realized outcome with predicted probability $p$, its **surprisal** is $-\ln p$ measured in nats. This is the loss for a single correct label. Assigning probability one costs zero. As the assigned probability approaches zero the cost grows without bound.
:::

::: example Meet a new colour {#ex-baseline-2}
What happens when a held-out report ends in jade?
::: solution
The raw table pays infinite log loss. It also guesses red and earns zero accuracy on this case. A rival assigning 0.20 to jade but still guessing red gets the same accuracy and a finite loss of about 1.609 nats.
:::
:::

## Give each option some initial mass {#section-2}

::: theorem Additive smoothing {#baseline-3}
Let $K$ be the size of a fixed set of possible successors, $n_v$ the counts in this row and $N$ their sum. Add the same positive pseudocount $\alpha$ to each cell. The resulting distribution gives every option a positive probability, even for a wholly unseen context.
:::

$$
p_v=\frac{n_v+\alpha}{N+K\alpha}.
$$

::: proof
The adjusted counts sum to $N+K\alpha$, which is strictly positive. Dividing through by this sum normalizes the row. For $N>0$ rewrite the formula as a weighted average of the raw distribution and the uniform distribution. The raw weight is $N/(N+K\alpha)$, so the table relies more heavily on data in a busy row.
:::

::: widget baseline
red: 6
blue: 3
smooth: 1
caption: Leave red at 6 and blue at 3. With additive count 1, confirm the denominator 12 and jade loss $\ln 12$. Compare with additive count 0.1. Then set both observed counts to zero and change the smoothing again. Explain why the bars now stay equal.
:::

::: application Score a tiny evaluation set in Python
Freeze the table before reading evaluation colours. This function returns both the probabilities and the mean cost of a fixed evaluation sequence. Vary only the pseudocount to see which observed events pay for protecting the unseen one.
:::

```python
from math import log, isclose
def evaluate(alpha):
    counts = [6, 3, 0]
    z = sum(counts) + len(counts) * alpha
    p = [(n + alpha) / z for n in counts]
    labels = [0, 0, 1, 2]
    assert isclose(sum(p), 1) and min(p) > 0
    return p, -sum(log(p[i]) for i in labels) / len(labels)
for a in (0.1, 1, 3):
    print(a, evaluate(a))
```

The most likely token stays red for all three choices. The average loss changes because every assigned probability matters. Tuning on this sequence turns it into validation data. Keep a different sample for a final estimate.

## Choose a fair opponent {#section-3}

::: example Check the candidate set {#ex-baseline-3}
How does a pseudocount of one affect jade when a predictor must consider all 27 words, with the same nine observations?
::: solution
The denominator becomes $9+27=36$. Jade now receives $1/36$, one third of its earlier mass. Document whether impossible outputs were masked. Requiring one system alone to spread mass over 27 choices makes a probability comparison difficult to interpret.
:::
:::

::: example A four-way tie {#ex-baseline-4}
In the complete harbour grammar, four colours follow `flag` equally often. What can a fixed tie break achieve on 96 equally balanced examples?
::: solution
It chooses one colour on every report and gets 24 right. A hand-coded rule reading the earlier colour would get all 96. These two controls bracket the copying problem and explain why a bigram win alone cannot establish a novel discovery.
:::
:::

::: warning
Never update the counts with held-out labels during a fixed-table comparison. If adaptation is part of the intended task, specify the reveal order and give each contender the same opportunity to adapt.
:::

::: history Extending a short history
The context window in [A Neural Probabilistic Language Model](https://jmlr.org/papers/v3/bengio03a.html) provides a useful way to classify baselines. Compare the information available after one word with the evidence available after several, then ask how each predictor shares information between contexts.
:::

::: quiz
Which change alone can alter log loss while leaving the top prediction unchanged?

- [x] Redistribute probability among the lower-ranked outcomes, including the realized one.
- [ ] Rename every colour consistently in predictions and labels.
- [ ] Write the rows in reverse order before averaging the same costs.
::: solution
The first change can move probability onto or away from the correct answer without changing the winner.
:::
:::

::: summary
- Count per context.
- Specify the candidate vocabulary and tie break.
- Normalize after adding pseudocounts.
- Compare accuracy and probability loss on frozen examples.
:::

## Exercises {#exercises}

::: exercise {#try-baseline-1 level=1 check="9"}
Count the followers in the raw lab row with six red and three blue flags.
::: solution
Add the two counts and zero jade to obtain nine.
:::
:::

::: exercise {#try-baseline-2 level=1 check="12"}
Add one to each of the three cells. What is the new total?
::: solution
Nine real events plus three pseudocounts give twelve.
:::
:::

::: exercise {#try-baseline-3 level=1 check="1/4"}
In a wholly unseen context with four choices and equal positive smoothing, what probability goes to each?
::: solution
Each adjusted count is one quarter of their sum, giving 0.25.
:::
:::

::: exercise {#try-baseline-4 level=2 check="3/4"}
What weight does the raw table retain at $N=9,K=3,\alpha=1$?
::: solution
Divide nine by twelve to get 0.75.
:::
:::

::: exercise {#try-baseline-5 level=2}
Why does symmetric smoothing preserve the ranking of two unequal counts?
::: solution
The same positive offset is added to both and they are divided by the same positive denominator. Their order is preserved.
:::
:::

::: exercise {#try-baseline-6 level=2}
Express the change in jade loss from three to 27 candidates in the example.
::: solution
The probability falls by a factor of three, so the loss rises by $\ln 3$ nats.
:::
:::

::: exercise {#try-baseline-7 level=3}
A bigram model gets 90% on an apparently balanced flag task. Which records would you inspect?
::: solution
Group by the exact predecessor ID and inspect label counts within each group. Whitespace variants or hidden punctuation may encode the colour. Also check for an accidentally visible answer and a metric computed over routine words.
:::
:::

::: exercise {#try-baseline-8 level=3}
Propose a stronger control that does not use any learned weights.
::: solution
Read the token after `ferry` and emit it at the flag decision. Test the rule on varying route and time fields. Report that it uses explicit knowledge of the grammar, which may be unavailable in a different application.
:::
:::

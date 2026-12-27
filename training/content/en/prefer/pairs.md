A report says that the blue ferry reaches post three at dawn. The question asks for the post. Answer A says `Post three.` Answer B says `The blue ferry reaches post three at dawn.` Both are accurate. One clerk values brevity and another wants enough context to recognise the boat. Which answer should become the preferred example?

Before collecting votes, write the request the model will actually receive. A short answer may suit a narrow display. A self-contained sentence may suit a printed handover sheet. A pair label becomes interpretable when its prompt, evaluation rule and presentation order travel with it.

## Preserve the judgement that was made {#section-1}

::: definition Comparison record {#pairs-1}
A **comparison record** contains a prompt, two candidate identities, the displayed order, the review rule and a judgement. Keep a prompt-family identifier for related items. A reviewer may choose the first candidate, the second, a tie or an explicit inability to judge. Convert displayed positions back to candidate identities before aggregating wins.
:::

::: definition Tie and split vote {#pairs-2}
An **explicit tie** is one reviewer's decision that the two responses are equivalent under the rubric. A **split vote** is disagreement among decisive reviewers. Missing evidence can also make an item unjudgeable. Preserve these categories separately because each suggests a different repair to the collection process.
:::

::: example Three records with the same average {#ex-pairs-1}
For one prompt two people both select tie. For another, one selects A and one selects B. A third has two missing reviews. Can you give them the same label?
::: solution
Half-credit for each tie gives the first two prompts an average A score of one half. Only the second contains decisive disagreement. The third has no observations and its mean is undefined. Keep the raw votes and examine the reasons before constructing a training target.
:::
:::

## Reverse the display order {#section-2}

The lab fixes twenty decisive votes in each order. Let $f$ be A's wins when shown first, $s$ its wins when shown second and $t$ additional explicit ties pooled across orders. Ties are extra votes in the combined row. Their individual presentation orders are unavailable in this aggregate.

::: theorem Balanced win rate and order gap {#pairs-3}
The decisive win rate $D$, signed order gap $G$ in percentage points and half-tie score $H$ for A are
:::

$$
\begin{gathered}D=\frac{f+s}{40},\\[3pt] G=100\left(\frac{f}{20}-\frac{s}{20}\right),\\[3pt] H=\frac{f+s+t/2}{40+t}.\end{gathered}
$$

::: proof
Each decisive order contributes the same denominator, so averaging its two win fractions gives the pooled decisive fraction. Subtraction instead retains the direction of the order difference. Adding $t$ half-credit votes contributes $t/2$ to A's score and $t$ to the number judged. This pulls the combined score toward one half whenever the decisive result is unequal.
:::

::: widget pairs
first: 15
second: 9
ties: 4
caption: Set A wins when first to 15, A wins when second to 9 and Extra ties to 4. Predict a 30-point order gap. Swap the two win settings and keep ties fixed. Which sign changes? Then increase ties to twelve. Watch the half-tie score while checking the decisive denominator.
:::

::: example Reconcile the three readouts {#ex-pairs-2}
At the starting settings what fraction prefer A, and how strongly does order appear associated with the choice?
::: solution
A wins 24 of 40 decisive comparisons, or 60%. Within order the rates are 75% and 45%, a gap of 30 percentage points. Including half-credit for four ties yields $26/44$, about 59.09%. Report all three results with their sample sizes.
:::
:::

::: example An identical pooled result {#ex-pairs-3}
Replace 15 and 9 by 12 and 12. What changes?
::: solution
The decisive fraction and the half-tie score stay the same. The order gap becomes zero. The original summary of 60% alone cannot distinguish an apparent first-position advantage from equal observed rates across orders.
:::
:::

::: application Recover candidate identities in Python
The code uses zero for a vote for the first displayed answer and one for the second. Decode votes under each order before counting. Keep explicit ties separate until the final report.
:::

```python
orders = [("A", "B"), ("B", "A")]
votes = [[0]*15 + [1]*5, [0]*11 + [1]*9]
wins = [sum(order[pos] == "A" for pos in row) for order, row in zip(orders, votes)]
def report(f, s, ties):
    return (f+s)/40, 5*(f-s), (f+s+ties/2)/(40+ties)
d, gap, half = report(*wins, 4)
print(wins, d, gap, half)
assert wins == [15, 9] and gap == 30
assert report(9, 15, 4) == (d, -gap, half)
```

A counter that simply tallies first-position votes would report 26 of 40 and attach that number to the wrong question. Here the clerk wants the preference for a particular response, even when the screen positions change. Save both identities and the visible order so either analysis can be reconstructed.

## Design the next review {#section-3}

::: example A confounded comparison {#ex-pairs-4}
All first-position A reviews use short morning reports. All second-position A reviews use complex night reports. Can the measured gap establish an order effect?
::: solution
Report difficulty and order vary together. Randomise presentation within comparable prompt families, balance reviewer assignments and record order-specific tie counts. Analyse the same task mix in each arm. Separate repeated judgements of one item from independent prompt families when estimating uncertainty.
:::
:::

::: warning
The lab fixes decisive counts and pools ties. It cannot reveal whether one order produced more ties, how many reviewers changed their minds or whether a 30-point difference will persist. Half-credit is a reporting choice. A pairwise training loss needs a stated policy for ties and abstentions.
:::

::: history Comparing two behaviours (2017)
Christiano and colleagues used human comparisons between short behaviour segments to learn a reward. The comparison interface became part of the learning system. See [Deep reinforcement learning from human preferences](https://arxiv.org/abs/1706.03741).
:::

::: quiz
A reviewer chooses the second displayed answer when the order is B then A. Which candidate wins?

- [ ] B
- [x] A
- [ ] Neither
::: solution
Decode the vote using the recorded order before aggregating.
:::
:::

::: summary
- Record the task, rubric, identities and display order.
- Separate explicit ties, disagreements and missing reviews.
- Report decisive and half-tie denominators.
- Treat an order gap as evidence to investigate.
:::

## Exercises {#exercises}

::: exercise {#try-pairs-1 level=1 check="24"}
A wins 15 times first and 9 times second. How many decisive wins does A have?
::: solution
Add the two counts to get 24.
:::
:::

::: exercise {#try-pairs-2 level=1 check="16"}
How many decisive wins remain for B out of 40?
::: solution
Subtract 24 from 40 for 16.
:::
:::

::: exercise {#try-pairs-3 level=1 check="44"}
Add four explicit ties. How many judgements enter the half-tie denominator?
::: solution
Forty decisive votes plus four ties give 44.
:::
:::

::: exercise {#try-pairs-4 level=2 check="-30"}
With nine wins first and fifteen second, find the signed order gap in percentage points.
::: solution
Compute $5(9-15)=-30$.
:::
:::

::: exercise {#try-pairs-5 level=2 check="50"}
If A wins twenty decisive votes and there are eight ties, find the half-tie score in percent.
::: solution
A earns 24 points in 48 reviews, or 50%.
:::
:::

::: exercise {#try-pairs-6 level=2}
Why preserve a distinct abstention label?
::: solution
A lack of evidence differs from judging two acceptable answers equivalent. Counting an abstention as a tie can hide defective prompts.
:::
:::

::: exercise {#try-pairs-7 level=3}
A report shows 60% decisive wins and a 20-point order gap under the lab design. Recover the two A win counts.
::: hint
Write equations for their sum and difference.
:::
::: solution
Their sum is 24 and their difference is four. Solving gives fourteen wins first and ten second.
:::
:::

::: exercise {#try-pairs-8 level=3}
Two prompts have the same number of A and B votes. One team proposes discarding both. What evidence would you inspect first?
::: solution
Read the rubric, reasons, order assignments and missing-data flags. A genuine ambiguity can call for a revised prompt, while two groups with different preferences may warrant separate evaluation. Preserve the original judgements for audit.
:::
:::

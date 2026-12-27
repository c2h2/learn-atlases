A harbour clerk writes `ferry blue via south at dawn post three flag blue`. Cover the last word. A reader can recover it by looking back to the boat’s colour. Now cover the first occurrence of `blue` instead. The clerk could have chosen any of four colours. The two printed words are identical. The evidence available when predicting them differs completely.

This first experiment asks a question that can save an entire training run. At which position is the model supposed to answer, and which input could accidentally give that answer away? Work through a single report by hand before trusting a batch of millions.

## Lay out the events {#section-1}

::: definition Token and vocabulary {#target-1}
A **token** is a unit the model reads or predicts. The **vocabulary** assigns an integer ID to each available unit. For these reports we choose one token per word, plus a beginning marker `<bos>` and an end marker `<eos>`. Real text encoders may split one word into several tokens, so counting printed words generally gives a different length.
:::

::: definition Causal prefix {#target-2}
At zero-based position $i$ the **prefix** available to a causal predictor is the ordered sequence $x_0,\ldots,x_i$. The target for this row is $x_{i+1}$. A target can become an input to the following row after it has become part of that row’s past.
:::

::: example Begin the report {#ex-target-1}
After adding both markers, what does row 0 contain, and what should it predict?
::: solution
Row 0 has only `<bos>`. The first target is `ferry`. In the classroom grammar every report begins that way, so a constant guess can do well on this event while failing every test of colour memory.
:::
:::

::: example Locate the useful question {#ex-target-2}
Count the identifiers in the marked sentence. Which prediction tests whether the model can use a colour eight positions before the final colour?
::: solution
The first colour is at 2, `flag` at 9, the repeated colour at 10 and the end marker at 11. Row 9 predicts the token at 10 from positions 0 through 9. Row 10 already sees the repeated colour and predicts the end marker.
:::
:::

## Make the shift exactly once {#section-2}

::: theorem Adjacent training pairs {#target-3}
An independent record of $N\ge2$ tokens supplies $N-1$ adjacent next-token targets if every possible row is scored once and pairs never cross records. The final scored row has index $N-2$.
:::

::: proof
Pair each token except the last with its successor. Each successor belongs to exactly one such pair. There are $N-1$ of them because the beginning token has no predecessor within the record. Writing the left and right columns separately gives the input and label arrays below.
:::

$$
\begin{gathered}X=(x_0,\ldots,x_{N-2}),\\[3pt] Y=(x_1,\ldots,x_{N-1}).\end{gathered}
$$

::: widget target
length: 8
pos: 3
caption: The lab abbreviates the printed tokens to fit one line. Set length to 12 and the prediction index to 9. Identify the earlier blue token and the orange target. Shorten the record to 10 without changing the row. Predict why the answer becomes “Ignored” even though `flag` is still present.
:::

::: application Trace the alignment in Python
Run this with no external libraries. Use a string with both markers so a printout shows the boundary cases. The assertions describe the intended experiment independently of any network implementation.
:::

```python
words = "<bos> ferry blue via south at dawn post three flag blue <eos>".split()
inputs, targets = words[:-1], words[1:]
assert len(inputs) == len(targets) == 11
assert inputs[9] == "flag" and targets[9] == words[2]
for row in (0, 1, 9, 10):
    print(row, inputs[:row+1], "->", targets[row])
```

Change the first colour to `jade` only. The second assertion fails because the two labels now disagree. That failure identifies a broken report under this grammar. It says nothing yet about a model’s ability to learn from correct reports.

## Separate access from success {#section-3}

::: example A score that is too good {#ex-target-3}
A developer reports perfect predictions immediately after copying the input array into the label array. What shortcut can the model exploit?
::: solution
At every position the correct label is now the currently visible token. A system that simply echoes the last input scores perfectly. Print row 1. A correct copy task here predicts the first colour after `ferry`, where the target is still uncertain.
:::
:::

::: warning
Shifting labels controls what is scored. A separate causal attention mask controls what a row can see when the network processes many positions at once. Check both. An implementation that applies a second shift inside the loss can silently train a two-token lookahead.
:::

::: example A batch denominator {#ex-target-4}
A batch contains 24 complete reports. How many ordinary targets and how many final-colour targets enter their respective averages?
::: solution
Each record contributes eleven ordinary predictions, for 264 in total. Exactly one per record tests the repeated colour, giving 24. Report both averages. Improving one particular decision can have only a small effect on a mean across all positions.
:::
:::

::: history A neural probability model for language (2003)
Bengio and colleagues published a model that learned distributed word representations while predicting a word from a preceding context. A finite history made the conditional probability concrete. See [A Neural Probabilistic Language Model](https://jmlr.org/papers/v3/bengio03a.html).
:::

::: quiz
A length-eight record has positions 0 through 7. Which row predicts its final token?

- [ ] 7
- [x] 6
- [ ] 8
::: solution
Row 6 sees through position 6 and supplies the label at position 7. There is no position 8 in this record.
:::
:::

::: summary
- State the prediction row and its target separately.
- Include boundary markers when counting.
- Shift once and mask future access.
- Measure the task of interest alongside the full-sequence average.
:::

## Exercises {#exercises}

::: exercise {#try-target-1 level=1 check="11"}
How many adjacent pairs come from twelve marked tokens?
::: solution
Every token except the first is a successor. There are eleven.
:::
:::

::: exercise {#try-target-2 level=1 check="9"}
Which zero-based row predicts a colour at position 10?
::: solution
Use the predecessor row, $10-1=9$.
:::
:::

::: exercise {#try-target-3 level=1 check="6"}
What is the last valid prediction index for eight tokens?
::: solution
Subtract two from eight to get six.
:::
:::

::: exercise {#try-target-4 level=2 check="264"}
A batch has 24 reports with eleven labels each. Count scored events.
::: solution
Multiply 24 by 11 to get 264.
:::
:::

::: exercise {#try-target-5 level=2}
A record is truncated immediately after `flag`. Why keep the token but omit its prediction?
::: solution
It is still a target of the previous row. Its own successor lies outside the stored example.
:::
:::

::: exercise {#try-target-6 level=2}
Design a unit test for double shifting.
::: solution
Use three distinct tokens A B C. Assert that row zero is scored against B and row one against C. Comparing row zero to C exposes a second shift.
:::
:::

::: exercise {#try-target-7 level=3}
How can you test for future access without training a model to convergence?
::: hint
Change a suffix while holding an earlier prefix fixed.
:::
::: solution
In deterministic evaluation mode compare logits at the last unchanged prefix position. Any systematic difference beyond numerical tolerance demands an explanation. Equal logits on one pair alone do not establish full correctness.
:::
:::

::: exercise {#try-target-8 level=3}
Two independent reports each have twelve tokens. Why does naively concatenating them create an extra pair?
::: solution
The joint length of 24 produces 23 adjacent pairs, whereas separate records produce 22. The additional label follows the first end marker and predicts the next beginning marker. Mask that event when the definition requires independent records.
:::
:::

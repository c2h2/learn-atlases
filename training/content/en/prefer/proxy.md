The harbour team's automatic reviewer gives higher scores to answers that begin with a confident summary. The reader learns to supply longer introductions. By the tenth checkpoint its score has climbed steadily, yet a separate group of clerks reports that the post number is getting harder to find. Which measurement should decide when to stop?

Use an invented score curve to study one way an optimisation target can drift away from the intended task. Then design a checkpoint review that would remain credible if the ratings were noisy and each independent judgement cost time. The lab's green marker knows the whole curve in advance. A team making a live decision lacks that information.

## Name the measure that drives training {#section-1}

::: definition Proxy reward {#proxy-1}
A **proxy reward** is a measurable stand-in for a desired outcome. It may be a model fitted on earlier preferences or a hand-built rule. A policy that receives credit for an accidental feature can learn to produce more of that feature. Check which behaviours drive a rising score before interpreting it as task improvement.
:::

::: definition Independent review {#proxy-2}
An **independent review** measures a candidate using evidence that does not directly supply its optimisation signal. For the harbour task a reviewer can check the post against the source report and time how quickly a reader finds it. Record the rubric, prompt mix and uncertainty. A second measure may also contain errors.
:::

::: example Change what receives credit {#ex-proxy-1}
The requested output is a post number. A rule awards an extra point whenever a response opens with a summary. What minimal pair tests whether that addition helps?
::: solution
Keep the correct post number and all other facts fixed. Compare the number alone with the same number following a redundant opening. Blind the reader to the expected reward, randomise order and record both retrieval time and accuracy. A higher rule score can coexist with a slower search.
:::
:::

## Locate the turning point {#section-2}

In the lab the checkpoint index $t$ ranges from zero through twenty. Proxy score $P$ increases by two points each step. Independent rating $R$ follows it at first but pays a growing discrepancy controlled by a positive mismatch coefficient $a$. These abstract points share a scale by construction.

$$
\begin{gathered}P(t)=50+2t,\\[3pt] R(t)=50+2t-\frac{at^2}{10}.\end{gathered}
$$

::: theorem Best reviewed checkpoint {#proxy-3}
The continuous maximum of $R$ lies at $t=10/a$ before restricting the range. On the integer grid from zero to twenty, select the closest available checkpoint to that position. If two are equally close they have equal theoretical ratings.
:::

::: proof
Put $h=10/a$. Completing the square gives $R(t)=50+h-\frac{(t-h)^2}{h}$. The last term subtracts a positive multiple of squared distance from the peak. We can also inspect one step at a time. Set $\Delta_t=R(t+1)-R(t)$. Subtracting the two ratings gives $\Delta_t=2-\frac{a(2t+1)}{10}$. Once this becomes negative, another proxy gain comes with a lower independent rating under the lab assumptions.
:::

::: widget proxy
penalty: 1.5
step: 10
caption: Set Proxy mismatch to 1.5 and move Checkpoint through 6, 7, 8 and 10. Predict the best integer location before checking the green marker. Keep checkpoint 10 and reduce mismatch to 1. Now try 0.5 and explain why the highest reviewed point reaches the right boundary.
:::

::: example A small advantage at the top {#ex-proxy-2}
At mismatch 1.5 how much better is checkpoint seven than six according to the exact formula?
::: solution
The continuous maximum is at $10/1.5\approx6.667$. Ratings at six and seven are 56.60 and 56.65. The difference is only 0.05 points. A live panel with ordinary measurement variability might not distinguish them. Report the small difference before arguing for the later candidate.
:::
:::

::: example A large late disagreement {#ex-proxy-3}
Compare checkpoints ten and twenty at the same mismatch. What does each score say?
::: solution
At ten the proxy is 70 and the independent score is 55. At twenty the proxy is 90 and the independent score is 30. Optimising the proxy through this interval gains twenty points while losing twenty-five on the other measure. The gap at twenty is sixty points.
:::
:::

::: application Compare a retrospective and an online rule in Python
Evaluate every candidate to locate the retrospective maximum. Then simulate checking sequentially and stopping after two consecutive declines, retaining the best checkpoint observed so far. The retrospective curve is available only for this synthetic check.
:::

```python
mismatch = 1.5
proxy = [50 + 2*t for t in range(21)]
ratings = [p - mismatch*t*t/10 for t, p in enumerate(proxy)]
best = max(range(len(ratings)), key=ratings.__getitem__)
kept = 0
for t in range(1, len(ratings)):
    if ratings[t] > ratings[kept]:
        kept = t
    if t >= 2 and ratings[t] < ratings[t-1] < ratings[t-2]:
        break
print(best, t, kept, ratings[kept], proxy[t])
assert (best, t, kept) == (7, 9, 7)
assert ratings[20] < ratings[0] and proxy[20] > proxy[0]
```

The stopping time is nine while the selected candidate is seven. Save both numbers. Try adding a small temporary dip early in the ratings and see whether the sequential rule still finds the same candidate. Two declines are a teaching choice that requires calibration before it can guide a real run.

## Protect a final check {#section-3}

::: example A test set becomes a selection set {#ex-proxy-4}
The team rates all twenty-one checkpoints on the same supposedly final examples and publishes the highest mean. What role did those examples actually play?
::: solution
They selected the checkpoint. Noise can lift the winning mean even when several candidates are equivalent. Treat the examples as validation data, freeze the selection procedure and evaluate the retained candidate on a fresh set of independent prompt families.
:::
:::

::: intuition Write the decision before the next run
Specify the review interval, number of prompt families, blinding procedure, minimum useful difference and acceptable regression on rare routes. Choose what to do when ratings are effectively tied. For example, retain the earlier checkpoint if quality is indistinguishable and it preserves earlier skills. Keep original review notes and record which disagreements triggered an investigation.
:::

::: warning
The smooth quadratic is an illustration. Real independent ratings can jump, saturate or disagree across groups. An apparent reversal may reflect sampling noise, a changed task mix or an imperfect review rubric. Confirm the pattern on matched examples before assigning a cause.
:::

::: history Measuring proxy overoptimisation (2022)
Gao and collaborators studied the divergence between an optimised reward and a separate reference score in controlled experiments. Gains in the proxy could outlast gains on the other measure. See [Scaling Laws for Reward Model Overoptimization](https://arxiv.org/abs/2210.10760).
:::

::: quiz
When does the code first stop, and which checkpoint does it retain?

- [ ] It stops at seven and retains nine.
- [x] It stops at nine and retains seven.
- [ ] It stops at twenty and retains twenty.
::: solution
The first two declines after seven are visible only once checkpoint nine has been reviewed.
:::
:::

::: summary
- Track an independent outcome beside the proxy.
- Distinguish a best observed checkpoint from the time of stopping.
- Inspect uncertainty near a flat peak.
- Reserve untouched examples for final evaluation.
:::

## Exercises {#exercises}

::: exercise {#try-proxy-1 level=1 check="50"}
What score do both curves give at checkpoint zero?
::: solution
Both start at fifty.
:::
:::

::: exercise {#try-proxy-2 level=1 check="70"}
What is the proxy at checkpoint ten?
::: solution
Add twenty to fifty for seventy.
:::
:::

::: exercise {#try-proxy-3 level=1 check="15"}
With mismatch 1.5 at checkpoint ten, how far apart are the scores in points?
::: solution
The discrepancy is $1.5(100)/10=15$.
:::
:::

::: exercise {#try-proxy-4 level=2 check="5"}
Find the continuous peak location for mismatch two.
::: solution
Divide ten by two for five.
:::
:::

::: exercise {#try-proxy-5 level=2 check="20"}
At mismatch 0.5, which available integer checkpoint has the highest independent rating?
::: solution
The continuous maximum occurs at twenty, the last available point.
:::
:::

::: exercise {#try-proxy-6 level=2}
Why can the selected checkpoint precede the stopping time?
::: solution
Later measurements may supply evidence that the earlier candidate was better. Retaining a copy allows the selection rule to return to it.
:::
:::

::: exercise {#try-proxy-7 level=3}
For mismatch 1.5, find the first positive integer checkpoint at which the independent rating falls strictly below the starting rating.
::: hint
Factor the difference from fifty.
:::
::: solution
For $t>0$, require $2-0.15t<0$, or $t>13.333\ldots$. Checkpoint fourteen is the first, with rating 48.6.
:::
:::

::: exercise {#try-proxy-8 level=3}
Reviewers know which candidate has the larger proxy score and consistently prefer it. How would you test that influence?
::: solution
Blind a fresh group to proxy values and checkpoint identities. Randomise display order on matched prompts, preserve ties and compare the pattern with the informed panel. Keep final evaluation separate from the panel used to redesign the rubric.
:::
:::

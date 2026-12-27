You have a trained checkpoint, two learning curves and a surprising result from removing an attention head. Someone asks whether the model understands harbour reports. A useful answer starts with a claim precise enough that another person could repeat the experiment and decide whether the claim holds.

Our final claim concerns the single word following `flag`. We report the fixed full-data run at update 240. The earlier comparison found a different checkpoint preferable for whole-report validation loss. Write down that distinction now, before interpreting the reserved-route results.

## Freeze a reproducible protocol {#section-1}

::: definition Run record {#report-1}
A **run record** associates a result with its inputs, code, initialization, training order, optimization settings, stopping rule, metric and evaluation split. For this project keep the generated grammar, route rule, source files, Python and NumPy versions, seed 17, constant rate 0.009, Adam factors 0.9 and 0.98, 24 sampled reports per update and the final step count.
:::

::: definition Reserved-route accuracy {#report-2}
For every test report, take the largest probability across all 27 words at query row nine. Compare that word to position ten, then average the indicator of agreement. There are six test routes with sixteen reports each. Identify a route by port index $p$ and post index $5-p$.
:::

::: example Audit route membership {#ex-report-1}
Why is there only one reserved test post for a given port?
::: solution
The indices each range from zero to five. Their sum ranges from zero to ten, so the only possible sum congruent to five modulo six is five itself. Solving for the post gives $5-p$. For port two the reserved post is three, corresponding to the word `four`.
:::
:::

## Build a meaningful baseline {#section-2}

::: theorem Constant-choice bound on balanced flags {#report-3}
A predictor that always chooses the same word after `flag` can score at most four hits on a complete test route. The bound applies even if the predictor chooses a different constant colour for each route. Choosing one of the colours always attains the bound on that route.
:::

::: proof
Each route crosses four times of day with four equally represented colours. Exactly four reports carry any particular colour. A non-colour word matches none. Summing four hits over six routes gives at most 24 of 96 for this family. The model can exceed the bound because it sees the earlier colour separately for every report.
:::

::: example Reconstruct the bigram {#ex-report-2}
What word does the most frequent follower of `flag` select on the training partition?
::: solution
All 384 reports contain one occurrence of `flag` followed by a colour. Each colour appears there 96 times. The implementation breaks a count tie by taking the smallest vocabulary ID, so the bigram chooses amber. Its score on each test route is four out of sixteen.
:::
:::

::: example Compare the unigram {#ex-report-3}
Why is the independent unigram score zero even though the colour classes are balanced?
::: solution
The unigram counts all shifted training targets. Several fixed words including the end marker occur 384 times each. Each colour word occurs 192 times, counting its two appearances. The smallest ID among the leaders belongs to the end marker. That prediction is always wrong for the colour slot.
:::
:::

::: widget report
route: 2
baseline: 1
caption: Select test port two and compare the two bars. Switch Use bigram baseline from one to zero. The blue model bar should stay fixed. Sweep all six ports, read each post index and verify both the route formula and the change in total additional correct answers.
:::

## Reproduce and report the measurement {#section-3}

::: application Train and score the fixed run in Python
Start in the extracted examples folder. This final cell runs all 240 updates on your CPU, rebuilds both baselines from the training rows and compares route totals with the published record. The assertions check accounting. A measured score difference is printed for investigation across environments.
:::

```python
import json
from pathlib import Path
import harbour as hb
data = hb.datasets()
model, history = hb.train(data["train"],data["valid"])
routes = hb.test_by_route(model,data["train"],data["test"])
published = json.loads(Path("measurements.json").read_text())
totals = {k: sum(row[k] for row in routes)
          for k in ("model","bigram","unigram","n")}
assert history[-1]["step"] == 240 and totals["n"] == 96
assert totals["bigram"] == 24 and totals["unigram"] == 0
gap = totals["model"]-sum(row["model"] for row in published["test"])
print(totals, "difference", gap)
print("Test loss", round(hb.metrics(model,data["test"])["loss"],6))
```

The reference result is 96, 24 and zero correct flag words for the trained model, bigram and unigram. The complete-report test loss is about 0.781416 nats per target. A correct flag prediction on every report still leaves uncertainty in several other fields.

::: example Draft the main result {#ex-report-4}
Write a two-sentence result with a denominator, a comparator and a limit on its interpretation.
::: solution
“On six reserved combinations of familiar port and post words, the final one-block decoder predicted all 96 repeated flags correctly. The training bigram predicted 24 correctly, a difference of 72 reports within this enumerated grammar.” Then state separately that a direct rule reading position two would also achieve full marks without training.
:::
:::

::: warning
These are exhaustive counts for one finite task and one fitted run. The 96 reports share six routes and a single template. Treating them as independent draws from all possible languages would produce misleading uncertainty estimates. The published test is now visible. Use fresh reserved groups for future model selection studies.
:::

::: history Making an experiment inspectable
The 2023 work [Pythia](https://arxiv.org/abs/2304.01373) provided a collection of models across scales and training times. This project is far smaller. Its source, batch plan, intermediate measurements and final scoring code let another reader ask how a reported result was obtained.
:::

::: quiz
What does the direct rule that copies position two demonstrate?

- [ ] The trained model cannot solve the task
- [ ] The test set must contain training routes
- [x] This task has a simple solution and a perfect score supports a narrow claim
::: solution
A direct rule exploits the fixed grammar. The learned model's score alone cannot distinguish every possible way of implementing that rule.
:::
:::

::: summary
- State the full training protocol and test boundary.
- Construct baselines from training rows.
- Report counts per route and in aggregate.
- Distinguish a narrow copying result from broader capabilities.
:::

## Exercises {#exercises}

::: exercise {#try-report-1 level=1 check="6"}
How many reserved port and post combinations are scored?
::: solution
One for each of six ports gives six.
:::
:::

::: exercise {#try-report-2 level=1 check="3"}
Which post index pairs with port two on test?
::: solution
Subtract two from five to get three.
:::
:::

::: exercise {#try-report-3 level=1 check="4"}
How many correct answers does a fixed colour give on one route?
::: solution
That colour appears at each of four times, giving four.
:::
:::

::: exercise {#try-report-4 level=2 check="72"}
How many more answers does the reference model get right than the bigram?
::: solution
Subtract 24 from 96 to obtain 72.
:::
:::

::: exercise {#try-report-5 level=2 check="75"}
Find the difference in accuracy in percentage points.
::: solution
The model scores 100% and the bigram 25%. The difference is 75 percentage points.
:::
:::

::: exercise {#try-report-6 level=2}
Why is the fixed unigram a weaker comparator than the bigram here?
::: solution
It ignores the preceding word and always predicts an end marker. The bigram recognizes the context after `flag` and at least chooses a valid colour.
:::
:::

::: exercise {#try-report-7 level=3}
Can you infer how the update-80 checkpoint would score on the reserved routes from the validation curves?
::: hint
Consider which input groups produced those curves.
:::
::: solution
No. The validation routes are different combinations. A new measurement would be required. Consulting that result to switch the reported checkpoint would turn this test comparison into selection.
:::
:::

::: exercise {#try-report-8 level=3}
Propose a follow-up that tests copying at variable distances.
::: solution
Define a new grammar with several intervening phrases and sufficient position capacity. Balance colour and distance, reserve specified combinations before training, compare a fixed-position rule with a content-aware rule and report per-distance accuracy on the new groups.
:::
:::

A colleague trains on twelve reports and announces the lowest final training loss in the project. Another trains on 384 reports and predicts the withheld reports more accurately by average loss. Both finish with all 96 validation flags correct. We have three observations and three different ways to judge a result.

Before looking at the curves, decide which result you want. Are you choosing a model to assign probability to complete new reports, one to recall the repeated colour, or one to debug whether training can fit a few examples? Keep the question fixed while you inspect the records.

## Match the budgets {#section-1}

::: definition Controlled subset comparison {#overfit-1}
The full run uses all 384 training reports. The small run takes the first twelve rows after a fixed permutation generated with seed 101. Both runs start from the same initial parameters with seed 17, use Adam at rate 0.009 and sample 24 reports with replacement at each of 240 updates. Validation always uses the same 96 reports.
:::

::: example Count exposure {#ex-overfit-1}
How many report draws and how many supervised target occurrences are processed in each run? What changes per distinct training row?
::: solution
Each processes $240\times24=5760$ draws and 63,360 targets. Under uniform sampling the expected number of draws per available row is fifteen for the full split and 480 for the subset. These are expectations. The recorded sample order determines each actual count.
:::
:::

::: definition Generalization gap {#overfit-2}
At one recorded update define the gap as validation loss minus training loss, both measured over their entire respective sets. Each loss is a mean negative log probability per target in nats. A widening positive gap while training loss falls is evidence of overfitting relative to this validation distribution.
:::

::: example Compare the final records {#ex-overfit-2}
Use the measured values at update 240. Which gap is larger?
::: solution
For the full run, $0.78780-0.56247\approx0.22533$. For twelve examples, $1.58994-0.23958\approx1.35036$. Training on the tiny sample makes its own rows highly predictable. Its validation loss is roughly twice the full run's validation loss despite both flag accuracies reaching 100%.
:::
:::

::: widget overfit
small: 0
step: 80
caption: Keep Small subset at zero. Compare updates 80 and 240 and track the orange curve. Switch to the subset and find the lowest recorded validation loss. Write down its update number and the flag accuracy at that update. Check whether the same update optimizes both metrics.
:::

## Separate the eleven contributions {#section-2}

::: theorem Decomposition by prediction row {#overfit-3}
Every validation report has eleven scored targets. Let $L_j$ be the mean loss at query row $j$ over all validation reports. A difference between two total mean losses is the average of their eleven row-specific differences.
:::

$$
L^{(b)}-L^{(a)}=\frac{1}{11}\sum_{j=0}^{10}\left(L^{(b)}_j-L^{(a)}_j\right).
$$

::: proof
Both checkpoints are evaluated on identical reports and each row has equal sample count. Expand each total as a sum over reports and positions divided by $96\times11$. Exchange the summation order and subtract per position. With different masks or variable sequence lengths the position means would require weights proportional to their valid counts.
:::

::: example Find the difficult word {#ex-overfit-3}
Compare validation loss at row seven in the full run. What is its contribution to the change from update 80 to 240?
::: solution
Predicting the post number after `post` goes from about 1.87342 to 3.98217 nats. Its contribution to the mean change is $2.10875/11\approx0.19170$. The observed total rises by about 0.18446. Improvements elsewhere partly offset this one worsening prediction.
:::
:::

::: application Inspect the recorded losses in Python
Read `measurements.json` in the examples folder. Find the minimum recorded validation loss for each run, then verify the change in the full model by adding the row contributions. Keep every recorded row so that a favorable target cannot hide the rest.
:::

```python
import json, numpy as np
from pathlib import Path
record = json.loads(Path("measurements.json").read_text())
for key in ("full","small"):
    best = min(record[key], key=lambda r:r["valid"]["loss"])
    print(key,best["step"],round(best["valid"]["copy"],5))
runs = {r["step"]:r["valid"] for r in record["full"]}
start, end = runs[80], runs[240]
delta = np.array(end["position"])-np.array(start["position"])
assert np.isclose(delta.mean(), end["loss"]-start["loss"])
assert delta.argmax() == 7 and delta[9] < 0
print(delta.round(5).tolist())
```

In the live project select **Loss by target**, row seven, after finishing the full run. Move the review slider between 80 and 240. Repeat for row nine. Its colour loss improves from about 0.03510 to 0.00927 even while the whole-report score deteriorates.

## Choose the checkpoint that answers the question {#section-3}

::: example Select for complete reports {#ex-overfit-4}
Among the recorded points, which weights minimize validation loss on all positions? How does this compare with flag accuracy on the tiny run?
::: solution
The full run reaches its recorded minimum at 80 with about 0.60335. The small run reaches its own minimum at 50 with about 0.89180. Its flag accuracy then is 84.375%, or 81 of 96. Later it predicts all flags correctly while assigning less probability to other required words.
:::
:::

::: intuition A plausible explanation for row seven
The training set contains four posts for each port. The validation post for that port is always absent. Learning a sharper conditional preference for training routes can improve the training loss at this position while penalizing validation routes. Check this explanation by examining the conditional distributions on several ports, with the remaining fields fixed.
:::

::: warning
Two runs at one initialization do not establish a typical effect size. The small subset also changes which words and routes appear and how often examples repeat. To estimate variability, repeat paired initializations and draw multiple predefined subsets. Keep the reserved test outside that selection loop.
:::

::: history Controlled comparisons of data (2024)
DataComp-LM defined shared training and evaluation conditions for studying data choices. The harbour exercise similarly fixes the update budget and records exactly which examples can change. See [DataComp-LM](https://arxiv.org/abs/2406.11794).
:::

::: quiz
The full run has perfect validation flag accuracy at both updates. What can still change?

- [ ] No validation metric can change
- [ ] The number of held-out labels must increase
- [x] The probabilities on those flags and every other target
::: solution
Top-one accuracy uses only which word ranks first. Log loss also measures the probability assigned to each correct target.
:::
:::

::: summary
- Match update and draw counts.
- Evaluate on a common validation set.
- Break the loss down by predicted field.
- Select metrics and checkpoints before consulting a reserved test.
:::

## Exercises {#exercises}

::: exercise {#try-overfit-1 level=1 check="5760"}
Find the number of report draws per run.
::: solution
Multiply 240 by 24 to obtain 5,760.
:::
:::

::: exercise {#try-overfit-2 level=1 check="63360"}
Find the target occurrences per run.
::: solution
Multiply 5,760 by eleven to obtain 63,360.
:::
:::

::: exercise {#try-overfit-3 level=1 check="15"}
Find the expected draw count per full training report.
::: solution
Divide 5,760 by 384 to obtain fifteen.
:::
:::

::: exercise {#try-overfit-4 level=2 check="480"}
Find the analogous expected count per small training report.
::: solution
Divide 5,760 by twelve to obtain 480.
:::
:::

::: exercise {#try-overfit-5 level=2 check="81"}
At update 50 the subset's validation flag accuracy is 84.375%. Find its correct count.
::: solution
Multiply 0.84375 by 96 to obtain 81.
:::
:::

::: exercise {#try-overfit-6 level=2}
Why can the best recorded point differ from the best actual update?
::: solution
Measurements occur every ten updates. A lower value might occur between two recorded points. The report can claim only the minimum over the observed grid.
:::
:::

::: exercise {#try-overfit-7 level=3}
Estimate the combined contribution of the ten positions other than row seven to the mean change from 80 to 240.
::: hint
Subtract the row-seven contribution from the total.
:::
::: solution
The result is about $0.18446-0.19170=-0.00724$ nats per target. The remaining positions taken together slightly improved.
:::
:::

::: exercise {#try-overfit-8 level=3}
What extra comparison could separate subset composition from the number of distinct reports?
::: solution
Construct several subsets of the same size, including a balanced selection over colours and ports. Train on paired seeds and report variability across subsets separately from variability across initializations.
:::
:::

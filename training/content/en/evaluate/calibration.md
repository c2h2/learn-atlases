A model answers a multiple-choice question about a harbour report and attaches confidence 0.95 to its chosen route. The answer is wrong. Should the evaluator mark this as evidence that the model exaggerates its confidence? Save the event, then look for many other predictions carrying a similar claim. Even a reliable 95 percent group will contain mistakes.

Restrict this evaluation to questions with one agreed correct choice. Save a confidence value and a binary correctness flag for every question. If the system produces free text, first specify what the confidence refers to and how a correct answer will be recognised. A token probability and the probability of an entire answer being correct are different quantities.

## Turn probabilities into counts {#section-1}

::: definition Top-choice calibration {#calibration-1}
Let $C$ be the confidence attached to the selected answer and $Y$ equal one if that answer is correct and zero otherwise. Ideal **calibration** means $\mathbb E[Y\mid C]=C$ on the target population. For a group of predictions with confidence 0.8, this calls for an average success rate of 0.8 over repeated observations.
:::

::: definition Reliability diagram {#calibration-2}
Partition predictions into disjoint confidence bins. In bin $j$, compute the mean confidence $c_j$, observed accuracy $a_j$ and count $n_j$. Plot $(c_j,a_j)$. Points below the diagonal have lower observed accuracy than claimed. Use the actual mean of the confidences in a bin, since a bin midpoint can represent none of the predictions accurately.
:::

::: example A high-confidence warning {#ex-calibration-1}
Sixty predictions have mean confidence 0.95. Only 48 succeed. Find the observed rate, signed accuracy gap and the difference in counts.
::: solution
Accuracy is $48/60=0.8$. Accuracy minus confidence is $-0.15$, or minus 15 percentage points. The confidence sum predicts $60(0.95)=57$ correct in expectation. The observed count is nine below that sum.
:::
:::

## Weight the discrepancies {#section-2}

::: theorem Binned expected calibration error {#calibration-3}
With $N=\sum_j n_j>0$, the empirical expected calibration error, or ECE, is the count-weighted mean absolute bin gap. It is at least the absolute difference between total accuracy and mean confidence for the same observations.
:::

$$
\widehat{\operatorname{ECE}}=\frac{1}{N}\sum_{j:n_j>0} n_j\lvert a_j-c_j\rvert .
$$

::: proof
The signed difference across the full set is $\sum_j n_j(a_j-c_j)/N$. Taking absolute values after summation allows positive and negative deviations to offset each other. By the triangle inequality its magnitude cannot exceed the sum of the absolute contributions. Skip empty bins, whose means are undefined and whose weights would be zero.
:::

::: example Rebuild the four blue points {#ex-calibration-2}
The lab confidences are 20, 45, 70 and 95 percent. Accuracies start at 25, 40, 70 and 80 percent with counts 40, 60, 40 and 60. Calculate ECE.
::: solution
The absolute differences in equivalent correct counts are $2,3,0,9$. Divide their sum 14 by the total 200, giving 0.07. Overall accuracy is $110/200=55\%$ and mean confidence $120/200=60\%$. Their five-point separation is smaller than the seven-point ECE.
:::
:::

::: widget calibration
error: -15
size: 60
caption: Keep the last-bin gap at minus 15 points. Move its count from 60 down to 20 and up to 200. Predict which point changes size while keeping its coordinates. Reset the count to 60 and set the gap to zero. Explain why the displayed ECE still exceeds zero.
:::

::: application Compare two summaries in Python
Store each bin as a count, a confidence mean and a number correct. Compare the sum of absolute discrepancies with the result of cancelling signs first. The checks use counts so every observed rate is reproducible.
:::

```python
from math import isclose
bins = [(40, .20, 10), (60, .45, 24), (40, .70, 28), (60, .95, 48)]
differences = [correct - n * conf for n, conf, correct in bins]
observations = sum(row[0] for row in bins)
ece = sum(abs(d) for d in differences) / observations
signed_gap = sum(differences) / observations
print(differences, round(ece, 3), round(signed_gap, 3))
assert isclose(ece, .07) and isclose(signed_gap, -.05)
assert ece >= abs(signed_gap)
```

Replace the last correct count by 57 to put that point on the diagonal. The remaining discrepancy is $5/200=0.025$. When testing that variant, update both numerical assertions. The inequality still holds. In the interactive model some settings describe idealised rates that need not correspond to whole counts in a finite sample.

## Inspect what the bins conceal {#section-3}

::: example A perfect-looking merged bin {#ex-calibration-3}
Two equal groups both claim 70 percent confidence. Their accuracies are 50 and 90 percent. What does their shared bin show?
::: solution
It shows 70 percent accuracy, hence zero discrepancy. If the groups correspond to different report languages, separate checks reveal gaps of opposite sign and twenty points each. Aggregate calibration can hide group-specific errors even at identical confidence.
:::
:::

::: example A constant predictor {#ex-calibration-4}
A system is correct on 60 of 100 questions and always reports confidence 0.6. Is the confidence useful for deciding which questions need review?
::: solution
Its only bin matches perfectly on this sample. All predictions receive the same priority, so the score gives no ranking for review. Test discrimination and review workload alongside calibration.
:::
:::

::: warning
Small samples move points away from the diagonal even for a calibrated model. Wide bins can hide local differences. Record the bin boundaries, counts and population. Fit a recalibration rule on a development partition and measure it again on unused examples. Reusing the same labels for both steps can make the improvement look too large.
:::

::: history Measuring reliability (2017)
Guo and colleagues investigated neural classifier confidence in [On Calibration of Modern Neural Networks](https://proceedings.mlr.press/v70/guo17a.html). For a broader evaluation setting, compare how [Holistic Evaluation of Language Models](https://arxiv.org/abs/2211.09110) places calibration alongside other measures.
:::

::: quiz
Which point indicates overconfidence on the observed examples?

- [ ] Confidence 0.6 and accuracy 0.8
- [x] Confidence 0.8 and accuracy 0.6
- [ ] Confidence 0.6 and accuracy 0.6
::: solution
The claimed probability exceeds the observed success rate by twenty percentage points.
:::
:::

Use [[evaluate/paired]] to keep the same evaluation items together while comparing two systems.

::: summary
- State the confidence event.
- Plot mean claims against observed frequencies.
- Weight absolute gaps by sample count.
- Check subgroups, resolution and finite-sample variation.
:::

## Exercises {#exercises}

::: exercise {#try-calibration-1 level=1 check="45"}
A bin has 50 predictions at mean confidence 0.9. Find the expected correct count implied by those claims.
::: solution
Multiply $50(0.9)=45$.
:::
:::

::: exercise {#try-calibration-2 level=1 check="-10"}
A group claims 80 percent and achieves 70 percent. Find accuracy minus confidence in points.
::: solution
Subtract $70-80=-10$.
:::
:::

::: exercise {#try-calibration-3 level=1 check="2"}
A bin has 20 percent of the samples and an absolute gap of ten points. Find its contribution to ECE in points.
::: solution
Its weighted contribution is $0.2(10)=2$ points.
:::
:::

::: exercise {#try-calibration-4 level=2}
Two bins contain 30 and 70 examples with absolute gaps of 20 and 10 points. Compute ECE.
::: solution
The weighted result is $0.3(20)+0.7(10)=13$ percentage points.
:::
:::

::: exercise {#try-calibration-5 level=2}
What is the signed aggregate gap for equally sized groups with gaps of plus and minus twelve points? What is ECE?
::: solution
The signed mean is zero. Averaging absolute gaps yields twelve points.
:::
:::

::: exercise {#try-calibration-6 level=2}
A bin contains probabilities 0.6, 0.6 and 0.9 and two correct answers. Locate its reliability point.
::: solution
Mean confidence is 0.7 and accuracy is $2/3$. Plot $(0.7,0.667)$ approximately.
:::
:::

::: exercise {#try-calibration-7 level=3}
Prove that merging two bins cannot increase empirical ECE for fixed predictions and weights.
::: hint
Use the signed sums of count discrepancies.
:::
::: solution
Write their discrepancies as $d_1,d_2$ in equivalent counts. Before merging their numerator contribution is $\lvert d_1\rvert+\lvert d_2\rvert$. Afterwards it is $\lvert d_1+d_2\rvert$, at most the former by the triangle inequality. Total count stays fixed.
:::
:::

::: exercise {#try-calibration-8 level=3}
An evaluator tries ten bin layouts and reports only the smallest ECE. How should a comparison be redesigned?
::: hint
Fix the measurement rule before looking at the final results.
:::
::: solution
Specify common bin boundaries and inclusion rules on development data. Report counts, a reliability diagram and sensitivity to a small prespecified set of resolutions. Evaluate the selected procedure on independent data so the minimum over layouts is no longer the headline.
:::
:::

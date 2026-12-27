A model assigns a probability of 0.8 to a tile containing a star. The next tile does contain a star. Does that confirm the probability was correct? One observation cannot establish a frequency. A useful probability claim concerns what happens across many comparable predictions, and the way those predictions are grouped can strongly affect the apparent quality of the claim. We will examine forty cases and keep the individual outcomes fixed while changing the reported probabilities.

## Group predictions into a reliability diagram

:::definition Probability calibration
A binary probability forecast is **calibrated** when the conditional positive rate satisfies $\Pr(Y=1\mid P=p)=p$ over the relevant prediction distribution. In a finite sample group nearby reported probabilities into bins. Plot each nonempty bin's mean probability on the horizontal axis and its observed positive fraction vertically. The diagonal indicates agreement at that level of grouping.
:::

:::definition Binned calibration error
For a bin $b$ with $n_b$ samples let $\bar p_b$ denote mean probability and $\bar y_b$ the fraction positive. The lab's **expected calibration error** is the empirical sum $\mathrm{ECE}=\sum_{b:n_b>0}(n_b/N)\lvert\bar p_b-\bar y_b\rvert$. This is a frequency-weighted absolute difference, using the probability of a designated positive class throughout.
:::

:::definition Binary Brier score
For individual forecasts $p_i$ and outcomes $y_i$ equal to zero or one, the **Brier score** used here is the mean squared probability error $\sum_i(p_i-y_i)^2/N$. Smaller is better. It uses the original prediction of each example and is independent of the plotting bins. Some multiclass definitions sum over all class coordinates and yield a different numerical scale.
:::

:::theorem The expected squared error rewards the true probability
When an event occurs with probability $q$, the expected binary Brier score for a constant forecast $p$ equals $(p-q)^2+q(1-q)$ and is uniquely minimised at $p=q$.
:::

:::proof
Condition on the outcome. A positive occurs with probability $q$ and contributes $(1-p)^2$. A negative occurs with probability $1-q$ and contributes $p^2$. Their weighted sum expands to $p^2-2pq+q$. Add and subtract $q^2$ to complete the square. The remaining term $q(1-q)$ is independent of the forecast.
:::

:::example A trustworthy forecast still has error
Suppose eight of ten comparable tiles contain stars. Evaluate the empirical Brier score of a constant prediction 0.8 and compare it with 0.6.
:::solution
At 0.8 the mean is $[8(0.2)^2+2(0.8)^2]/10=0.16$. At 0.6 it is $[8(0.4)^2+2(0.6)^2]/10=0.20$. Matching the observed frequency leaves irreducible variation within this group, even though its binned calibration gap is zero.
:::
:::

## Rebuild the forty forecasts

At unit temperature the lab creates four predictions at each probability 0.05, 0.15 and so on up to 0.95. In these ten groups the observed positive counts are $(1,0,1,1,2,2,3,2,3,3)$. The number of forecasts at every original value is fixed, so each group carries one tenth of the sample weight. The diagram's dot size grows with the number of forecasts entering that bin.

:::widget reliability
title: A reliability diagram
temp: 1
bins: 5
caption: Hold temperature at one and compare two, five and ten equal-width bins. Record both ECE and Brier at each setting. Then return to five bins and increase temperature to two. Follow the change in distribution of the bin counts and ask why only one of the two scores improved.
:::

:::example Five equal-width bins
Reconstruct ECE for the initial five bins.
:::solution
The mean probabilities are $(0.1,0.3,0.5,0.7,0.9)$ and the observed fractions $(0.125,0.25,0.5,0.625,0.75)$. Every bin contains eight predictions. The absolute gaps are 0.025, 0.05, zero, 0.075 and 0.15. Multiplying their sum 0.30 by the common weight 0.2 gives ECE 0.06.
:::
:::

:::example A coarse bin can hide two errors
At two bins, examine the twenty predictions below 0.5. Are all five constituent groups well calibrated?
:::solution
Their overall mean prediction is 0.25 and five outcomes are positive, also 0.25. The coarse gap vanishes. Yet the 0.05 group contains one positive out of four and the 0.15 group none. Their discrepancies partly cancel inside the wider bin. ECE for the full data changes from 0.05 at two bins to 0.12 at ten, with Brier unchanged at 0.2075.
:::
:::

:::example A temperature change
The lab turns a base probability $p$ into $p_T=1/[1+((1-p)/p)^{1/T}]$. At $T=2$, what happens to a base probability of 0.9 and to the metrics?
:::solution
The odds against the event are $1/9$. Taking their square root yields $1/3$, so the new probability is 0.75. Across the actual forty forecasts, Brier falls slightly to about 0.20653 while five-bin ECE rises to about 0.06268. The change also moves predictions between bins. The two objectives need not rank transformations identically.
:::
:::

Calibration can be excellent while discrimination is weak. A system predicting the same empirical positive fraction on every case has zero grouped error on the sample used to calculate that fraction. It offers no ordering of examples for a limited review budget. Assess both probability reliability and ranking or decision quality on an independent test. Fit any temperature on separate validation observations before drawing the final test diagram.

:::warning Small groups have noisy observed rates
With four observations a single outcome change moves a rate by 0.25. Empty bins provide no evidence and are omitted from the weighted sum. Show bin counts, report bin definitions and test how conclusions change under alternative plausible partitions. A global reliability plot can also conceal opposing errors in bright and dim scenes.
:::

:::history Scoring probabilistic forecasts (1950)
Brier described checking probability forecasts using squared differences between reported probabilities and observed outcomes. The binary convention here records only the squared error for the designated positive-class probability.
:::

:::quiz
If only the number of plotting bins changes, which score remains exactly unchanged?
- [x] The individual binary Brier score averaged over the sample
- [ ] The binned absolute error for every possible partition
- [ ] The observed rate of each bin
:::solution
Brier uses individual probabilities and outcomes before any binning.
:::
:::

## Where this leads

Compare conditional performance under a new scene mix in [[evaluation/shift]].

:::summary
- Compare mean probabilities with observed positive rates.
- Calibration gaps can cancel inside broad bins.
- Inspect discrimination as well as reliability.
:::

## Exercises

:::exercise {level=1 check="0.25"}
Four predictions yield one positive. Find the observed fraction.
:::solution
The ratio is $1/4=0.25$.
:::
:::

:::exercise {level=1 check="0.04"}
Find squared error for probability 0.8 and outcome one.
:::solution
Square $0.8-1=-0.2$ to obtain 0.04.
:::
:::

:::exercise {level=1 check="0.03"}
A bin has weight 0.2 and gap 0.15. Find its ECE contribution.
:::solution
Multiply $0.2(0.15)=0.03$.
:::
:::

:::exercise {level=2}
What is the observed fraction in the highest initial five-bin group?
:::solution
The last two original groups have three positives each. Six of eight gives 0.75.
:::
:::

:::exercise {level=2}
What does positive temperature scaling do to the order of binary probabilities?
:::solution
The transformation increases strictly with the original probability for positive temperature. The ranking stays fixed, even as bin membership changes.
:::
:::

:::exercise {level=2}
A bin predicts 0.7 on average and observes 0.5 positives. Is it above the diagonal?
:::solution
It lies below the diagonal because the vertical coordinate 0.5 is less than the horizontal 0.7. Probabilities are too high on average there.
:::
:::

:::exercise {level=3}
Show that merging two bins cannot increase the weighted absolute calibration error for fixed predictions.
:::hint
Write the signed contribution before taking absolute values.
:::
:::solution
Let signed gaps be $g_1,g_2$ and weights $w_1,w_2$. The merged contribution is $\lvert w_1g_1+w_2g_2\rvert$, at most $w_1\lvert g_1\rvert+w_2\lvert g_2\rvert$ by the triangle inequality.
:::
:::

:::exercise {level=3}
A constant forecaster uses the overall positive rate of the lab set. Find its empirical Brier score and compare with the original scores.
:::hint
Use the squared-error decomposition at $p=q$.
:::
:::solution
The positive count is eighteen of forty, so $q=0.45$. Its Brier score is $0.45(0.55)=0.2475$. This exceeds 0.2075 even though the constant predictor has zero overall calibration gap on this set.
:::
:::

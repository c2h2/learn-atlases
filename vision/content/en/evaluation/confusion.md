A camera sorts painted tiles for a craft display. A positive prediction sends a tile to a second inspection because the printed pattern may be incomplete. An unnecessary inspection takes one unit of effort. Missing an incomplete pattern costs four units when the display must be rearranged. Two thresholds can send different tiles to inspection, make the same number of correct decisions and still incur very different costs. We need the four counts behind the accuracy value.

## Separate the two kinds of error

:::definition Confusion matrix
A binary **confusion matrix** cross-tabulates actual and predicted labels. The lab's upper row contains actual positives and its first column contains predicted positives. A true positive (TP) is a correct alert, a false negative (FN) a missed positive, a false positive (FP) an unnecessary alert and a true negative (TN) a correctly dismissed negative. A score at least equal to the threshold triggers an alert.
:::

:::definition Precision, recall and specificity
**Precision** is $\mathrm{TP}/(\mathrm{TP}+\mathrm{FP})$, the fraction of alerts that are correct. **Recall** is $\mathrm{TP}/(\mathrm{TP}+\mathrm{FN})$, the fraction of actual positives found. **Specificity** is $\mathrm{TN}/(\mathrm{TN}+\mathrm{FP})$, the fraction of actual negatives correctly dismissed. When a denominator is zero, report the convention used for an unavailable rate.
:::

The twelve scores in descending order are 0.92, 0.84, 0.78, 0.70, 0.65, 0.61, 0.54, 0.48, 0.41, 0.35, 0.23 and 0.12. The actual positives occupy ranks one, two, four, five, seven and nine. The ordering is useful because reducing the threshold lets candidates enter the predicted-positive set one at a time, except for ties. Nothing changes between two consecutive observed scores.

:::example Read the initial threshold
At threshold 0.5, count the four outcomes, precision, recall and accuracy.
:::solution
The first seven scores trigger alerts. Five are correct and two false. One of six actual positives is missed and four of six negatives are dismissed. Precision is $5/7\approx71.4\%$, recall $5/6\approx83.3\%$ and accuracy $(5+4)/12=75\%$. The total cost is $4(1)+2=6$.
:::
:::

:::widget confusion
title: Threshold and decision cost
threshold: 0.5
miss: 4
caption: The dashed line marks the threshold. Blue dots are actual positives and orange dots actual negatives. Move from 0.5 to 0.45, then 0.40. For each step identify the newly included score and its label before reading total cost. Reset and increase the miss cost to ten. Which counts change when only the cost changes?
:::

:::example Same accuracy, different burden
Compare thresholds 0.50 and 0.40 at a miss cost of four. What happens at the intermediate 0.45?
:::solution
At 0.45 a negative scoring 0.48 becomes an alert, raising cost to seven. At 0.40 the true positive scoring 0.41 joins it, removing the only miss and reducing cost to three. The final matrix has six TP, zero FN, three FP and three TN. Accuracy returns to nine correct out of twelve, with half the original cost.
:::
:::

## Choose an action when probabilities are reliable

:::theorem Cost threshold for calibrated probabilities
Suppose a score $p$ is the true conditional probability of a positive. If a false alert costs $c_f>0$, a miss costs $c_m>0$ and correct decisions cost zero, predicting positive minimises expected cost when $p\ge c_f/(c_f+c_m)$, allowing either choice at equality.
:::

:::proof
Predicting positive incurs a cost only for a true negative-class item, with probability $1-p$. Its expected cost is $c_f(1-p)$. Predicting negative has expected cost $c_m p$. The first is no greater when $c_f-c_f p\le c_m p$. Rearranging and dividing by the sum of the costs gives the threshold.
:::

:::example A probability of one quarter
A separate calibrated model assigns probability 0.25 to an incomplete tile. With costs one and four, should we inspect it?
:::solution
Inspection has expected error cost $1(0.75)=0.75$ and dismissal $4(0.25)=1$. Inspection is preferable. The threshold formula gives $1/(1+4)=0.2$, also choosing inspection. The lab's twelve ranking scores are illustrative and have no guarantee of this probability interpretation.
:::
:::

:::example No alerts
Set the threshold to one. What is precision, and why is it displayed differently from recall?
:::solution
No sample reaches one. Precision is $0/0$, which the lab displays as unavailable. Recall is $0/6=0$ because there are six actual positives. The six true negatives give 50 percent accuracy and six misses cost 24. Reporting only accuracy would hide the complete failure to find positives.
:::
:::

For an empirical threshold search, calculate costs at every distinct validation score and include the option of no alerts. Store both the counts and the cost assumptions. If deployment contains many more ordinary tiles than validation, false alarms may dominate even at an unchanged false-positive rate. Reweight the two conditional rates for a plausible class mix and recalculate the expected workload. A second check is whether the number of alerts fits the actual inspection capacity.

Score order and probability accuracy play different roles in this study. Any strictly increasing remapping preserves the ranked list and can reproduce the same set of achievable decisions by transforming the threshold with it. But the numerical value 0.2 need no longer describe a one-in-five chance. This is why a threshold chosen from a measured validation curve and one derived from probability theory can disagree.

:::warning The illustrative cost has narrow scope
The lab charges one unit per false alert and a chosen amount per missed positive. It assigns zero cost to correct inspections and omits delays, fixed setup costs and limited capacity. Altering those assumptions changes the action rule. Select the operating point on validation data and keep it fixed for the final test.
:::

:::history Comparing operating points
Tom Fawcett's 2006 [introduction to ROC analysis](https://www.math.ucdavis.edu/~saito/data/roc/fawcett-roc.pdf) relates confusion-matrix rates to the operating points obtained by thresholding a scoring classifier.
:::

:::quiz
Only the miss cost changes while scores and threshold stay fixed. Which quantity can change?
- [ ] Recall
- [x] Total cost
- [ ] Number of predicted positives
:::solution
The confusion matrix stays fixed, while its cost weights change.
:::
:::

## Where this leads

Inspect the probability assumption in [[evaluation/reliability]].

:::summary
- Read the matrix axes before identifying the four counts.
- A cost model can distinguish thresholds tied on accuracy.
- A probability-based action threshold assumes calibrated scores.
:::

## Exercises

:::exercise {level=1 check="5"}
At the initial threshold how many true positives are there?
:::solution
Five true positives occur among the first seven predictions.
:::
:::

:::exercise {level=1 check="6"}
One miss costs four and two false alarms cost one each. Find total cost.
:::solution
Add $4+2=6$.
:::
:::

:::exercise {level=1 check="0.2"}
Find the calibrated threshold for false cost one and miss cost four.
:::solution
The ratio is $1/(1+4)=0.2$.
:::
:::

:::exercise {level=2}
Find specificity at the initial settings.
:::solution
Four of six negatives are correctly dismissed, giving $4/6=2/3$.
:::
:::

:::exercise {level=2}
At threshold 0.8 compute precision and recall.
:::solution
Only scores 0.92 and 0.84 pass. Both are positive, so precision is one and recall $2/6=1/3$.
:::
:::

:::exercise {level=2}
At threshold zero, how many false positives occur?
:::solution
All twelve are predicted positive, including all six actual negatives.
:::
:::

:::exercise {level=3}
Prove lowering the threshold cannot reduce recall for a fixed nonempty set of positives. Can it reduce precision?
:::hint
Consider inclusion of the two alert sets.
:::
:::solution
Every previously predicted positive remains positive, so TP cannot fall and the number of actual positives is fixed. Precision can fall if a negative joins, as at the step from 0.5 to 0.45 in the lab.
:::
:::

:::exercise {level=3}
A new batch has 100 positives and 900 negatives. Recall is 0.8 and false-positive rate 0.1. Compute precision and total cost at miss cost four.
:::hint
Recover the counts within each class before forming precision.
:::
:::solution
There are 80 TP, 20 FN and 90 FP. Precision is $80/(80+90)\approx0.4706$. Total cost is $4(20)+90=170$. The large negative group contributes many alerts despite a modest false-positive rate.
:::
:::

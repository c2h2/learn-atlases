Two versions of a tile classifier are evaluated on exactly the same eight scenes. The new version improves average accuracy by two percentage points. It also loses on several scenes. A single pooled number cannot tell us how strongly the apparent improvement depends on which scenes happened to be included. We can investigate that question by redrawing the observed scenes with replacement, keeping both model results together whenever a scene is drawn.

## Specify the quantity being estimated

:::definition Paired scene difference
For independent scene $i$, let $d_i$ be the new model's accuracy minus the old model's accuracy in percentage points. The statistic $\bar d=\sum_i d_i/n$ gives each of $n$ scenes the same weight. An accuracy change from 80 to 84 percent is four percentage points, equivalent to a relative increase of five percent. These units answer different questions.
:::

:::definition Paired bootstrap replicate
A **bootstrap replicate** samples $n$ scene indices independently with replacement from the $n$ observed indices. Compute the mean difference on that resampled list. Some scenes can appear several times and others may be absent. Using the same index for both models preserves the fact that their results were observed under the same conditions.
:::

:::theorem Centring of the bootstrap mean
Conditional on the observed differences and uniform resampling, the expected bootstrap mean is $\bar d$. Its conditional variance is $\sum_i(d_i-\bar d)^2/n^2$.
:::

:::proof
One draw equals any observed $d_i$ with probability $1/n$ for that index. Its expectation is $\bar d$ and its variance is $\sum_i(d_i-\bar d)^2/n$. The replicate averages $n$ independent draws from this empirical distribution. Averaging preserves their common expectation and divides the single-draw variance by $n$. This is a calculation within the resampling model, conditional on the supplied data.
:::

:::example Recover the observed difference
The first eight base differences in the lab are $(4,-3,6,-5,-1,7,-2,2)$. Add the initial one-point gain to each. Find the resulting list and average.
:::solution
The differences become $(5,-2,7,-4,0,8,-1,3)$. Their sum is sixteen, giving a mean of two points. Four scenes improve, three decline and one is unchanged. Improvement in the mean leaves considerable variation between scenes.
:::
:::

:::example One replicate by hand
Number the eight scenes from one. Draw indices $(1,1,2,4,4,6,7,8)$. What mean does this replicate contribute?
:::solution
The resampled differences are $(5,5,-2,-4,-4,8,-1,3)$. They sum to ten and the mean is 1.25 percentage points. Repeated scene four has twice its original influence while scenes three and five contribute nothing to this replicate.
:::
:::

## Read a percentile interval carefully

:::widget bootstrap
title: Paired scene bootstrap
count: 8
gain: 1
seed: 7
caption: Keep eight scenes and added gain one. The lab draws 2000 bootstrap means, plots their histogram and marks zero with a dashed line. The orange line marks the observed mean. Change the random seed and compare the percentile endpoints with the unchanged observed mean. Return to seed seven and add two more points of common gain.
:::

:::example Reconstruct the displayed interval
At seed seven with the initial eight scenes, how does the lab form its nominal 95 percent interval?
:::solution
The lab sorts the 2000 means and takes the 50th and 1950th entries counting from one. This fixed order-statistic convention yields endpoints −1 and 4.875 percentage points. The observed two-point improvement is compatible with substantial sampling variation in this exercise. The interval includes zero. Other percentile interpolation conventions can differ slightly.
:::
:::

:::example Shift every pair equally
Raise the common gain from one to three while keeping the scene count and seed fixed. Predict every change to the interval.
:::solution
Every scene difference increases by two and the same index lists are drawn again. Each resampled mean therefore increases by two, preserving the ordering. The observed mean becomes four and the interval becomes $[1,6.875]$. Its width stays 5.875 percentage points. The fraction of nonpositive replicates can change because zero stayed fixed.
:::
:::

The first six scenes give $(4,-3,6,-5,-1,7)$. The next six give $(-2,2,6,-2,-6,3)$. The scene-count control takes a prefix of this list before adding the common gain. Increasing the count therefore changes both sample size and the particular distribution of observed effects. The interval need not shrink at every step. Adding a scene on which the new model performs especially badly can increase the estimated spread.

Pairing matters because a difficult scene may depress both models' scores together. For random scores $A$ and $B$ on the same scene, $\operatorname{Var}(A-B)=\operatorname{Var}(A)+\operatorname{Var}(B)-2\operatorname{Cov}(A,B)$. Drawing the model results independently would remove this covariance term. If the two accuracies rise and fall together, ignoring the pairing can exaggerate variability in their difference. A related error is resampling individual pixels as if they were unrelated scenes.

A useful evaluation report names the split, the independent unit, both frozen models, the chosen metric and the reference population. Include the individual scene differences beside their average, then state the resampling scheme, interval convention and replicate count. A reader can then ask whether the improvement is practically large enough and whether the data represent the lighting, texture and camera variation expected in the next collection.

:::warning Resampling cannot repair an unrepresentative test
The nominal coverage of a percentile interval can be poor for few independent scenes, skewed effects or dependent groups. The lab's fraction of nonpositive replicates describes its empirical resampling distribution. It is neither a posterior probability of no improvement nor a formal test against a null model. More replicates reduce simulation noise while the observed sample remains just as small.
:::

:::history The bootstrap (1979)
Efron introduced a resampling framework for estimating sampling distributions from the observed data. Sampling scene indices keeps the comparison tied to the unit about which we want to generalise.
:::

:::quiz
What must stay together when resampling here?
- [ ] All predictions from different scenes with equal scores
- [ ] Only the winning model's result
- [x] Both models' results for the same scene
:::solution
The comparison retains the within-scene association by drawing a shared index.
:::
:::

## Where this leads

Return to [[evaluation/splits]] to design the next independent group of scenes, or revisit [[detection/average-precision]] to decide which metric to recompute for every resample.

:::summary
- Define the independent sampling unit and target average.
- Draw each scene with its paired measurements intact.
- Report the measured effect together with its uncertainty and limitations.
:::

## Exercises

:::exercise {level=1 check="2"}
Find the mean difference when eight scene differences sum to sixteen.
:::solution
Divide sixteen by eight to obtain two.
:::
:::

:::exercise {level=1 check="8"}
How many indices does each replicate draw for eight scenes?
:::solution
Sample the original count of eight with replacement.
:::
:::

:::exercise {level=1 check="5.875"}
Find the width of $[-1,4.875]$ in percentage points.
:::solution
Subtracting −1 from 4.875 gives 5.875.
:::
:::

:::exercise {level=2}
Why can a scene appear more than once in a replicate?
:::solution
After each draw the same index remains available. Independent draws can therefore select it repeatedly.
:::
:::

:::exercise {level=2}
Does changing the resampling seed change the observed arithmetic mean?
:::solution
No. The original differences are fixed. The seed changes simulated index lists and can alter the percentile estimates.
:::
:::

:::exercise {level=2}
If two equally weighted scenes have differences −2 and six, list the possible means of size-two resamples.
:::solution
Drawing the first twice gives −2, one of each gives two and the second twice gives six. Their probabilities are one quarter, one half and one quarter.
:::
:::

:::exercise {level=3}
Compute the conditional standard deviation of a bootstrap mean for the initial eight differences.
:::hint
Use the conditional variance derived above.
:::
:::solution
Squared deviations from two are $9,16,25,36,4,36,9,1$, summing to 136. The conditional variance is $136/64=2.125$. Its square root is about 1.458 percentage points.
:::
:::

:::exercise {level=3}
A scene has 100 images and another has ten. Describe a paired bootstrap for an image-weighted accuracy difference while retaining scenes as the independent units.
:::hint
Recompute the weighted statistic from the resampled counts.
:::
:::solution
Draw scene indices with replacement. For every selected scene include both models' counts of correct images and that scene's image count. Divide the difference of summed correct counts by the summed image count for each replicate. This gives a ratio whose denominator can vary across replicates. Two groups still offer very limited evidence.
:::
:::

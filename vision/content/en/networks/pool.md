Two image patches produce the same total edge response. One contains a single strong edge, the other a broad region of weaker responses. A later layer can treat them as identical or different depending on how it combines nearby activations. A one-pixel shift can also move a peak across a pooling boundary and change the output abruptly. We will examine these effects on a row short enough to calculate without software.

## Rectify first

:::definition Rectified linear unit
A **ReLU** applies $r(z)=\max(0,z)$ separately to every score. Its output is zero for negative inputs and equal to the input for positive ones. A bias added before this operation can switch which positions are active. The derivative is zero on the negative side and one on the positive side. At zero the two one-sided derivatives disagree.
:::

:::definition Local pooling
**Max pooling** reports the largest activation in a window. **Average pooling** reports the arithmetic mean. In this chapter a window contains two consecutive entries and advances by two. Each pair therefore produces one output, reducing a length-eight row to four. Neither operation adds adjustable weights under these definitions.
:::

:::example A strong response versus a broad response
Compare windows $(6,0)$ and $(3,3)$ after rectification. What can each pooling rule distinguish?
:::solution
Both means are three. The maxima are six and three, so the maximum distinguishes a concentrated high response from the broader one here. Neither rule can distinguish $(6,0)$ from $(0,6)$ in the same window. Within-window location has been discarded.
:::
:::

:::theorem ReLU commutes with a maximum
For every nonempty finite window, $\max_i r(z_i)=r(\max_i z_i)$. With a mean, the corresponding relationship is generally an inequality, $\operatorname{mean}_i r(z_i)\ge r(\operatorname{mean}_i z_i)$.
:::

:::proof
Choose an entry attaining the maximum. ReLU is nondecreasing, so its value at that entry is at least every other rectified value. For the average, each rectified entry is at least zero and at least its original value. The rectified mean is consequently at least both zero and the original mean, hence at least their maximum.
:::

:::example The order of operations
Apply mean pooling and ReLU in both orders to $(-4,6)$. Compare the result with max pooling in either order.
:::solution
Rectifying first gives $(0,6)$ and mean three. Averaging first gives one, which stays one after rectification. For the maximum either order yields six. The difference in the mean comes from whether the negative contribution can cancel part of the positive one.
:::
:::

## Translate the row and compare outputs

Our unshifted responses are $(-2,1,5,0,-2,3,2,-1)$. The lab applies a circular shift to the right, then a common bias, then ReLU and finally the selected pooling operation. A circular shift wraps a departing value around to the other end. No sample is cropped or introduced, so any difference between the pooled rows comes from how existing samples are grouped.

:::widget pool
title: Activation and pooling
shift: 1
bias: 0
mean: 0
caption: Compare offsets zero, one and two with bias zero and maximum pooling. Follow the peak of five through the pairs. Then choose average pooling and repeat. The final readout sums the absolute differences between corresponding pooled entries, with the same bias used for both the shifted and unshifted rows.
:::

:::example A shift of one
Compute both rows of maximum-pooled outputs at the default offset one and explain the displayed change.
:::solution
The original rectified row is $(0,1,5,0,0,3,2,0)$, giving maxima $(1,5,3,2)$. Shifting one position right gives $(0,0,1,5,0,0,3,2)$ after rectification, with maxima $(0,5,0,3)$. The absolute differences add to $1+0+3+1=5$.
:::
:::

:::example Average pooling at the same shift
Compute the corresponding average-pooled rows. Does the change become zero?
:::solution
The original means are $(0.5,2.5,1.5,1)$. The shifted means are $(0,3,0,2.5)$. The absolute change is $0.5+0.5+1.5+1.5=4$. The total of the four means remains 5.5 because every original activation appears exactly once, but its distribution across windows changes.
:::
:::

During learning the two reductions send different information backwards. If an upstream loss derivative equals eight at the output of a two-entry mean, each input activation receives four. For a maximum with a unique winner, that winner receives eight and the other entry zero. Equal maxima require an explicit convention for assigning derivatives. A preceding ReLU can further block the derivative at negative scores, making the observed gradient sparse.

A two-pixel shift is special in this example. Because the stride is two and the domain wraps around, entire pairs move together and each pooled row shifts by one output cell. Comparing the rows at fixed indices can still give a large discrepancy. First decide whether the desired behaviour is an unchanged class decision or a translated spatial response. A localisation model generally needs to retain information about where a feature moved.

:::warning A smaller grid can alias
A two-point average attenuates some high frequencies but cannot remove all frequencies above the new sampling limit. A maximum is nonlinear and can be sensitive to isolated noise peaks. The amount of shift sensitivity depends on the pattern, padding and stride. The single example cannot establish a universal preference for one rule.
:::

:::history Large-scale image classification (2012)
Krizhevsky, Sutskever and Hinton reported a deep convolutional network trained to classify images in the ImageNet challenge. Rectified activations and pooling helped shape the feature hierarchy examined in this family of architectures.
:::

:::quiz
Two entries exchange places inside a single pooling window. Which reduction stays unchanged?
- [x] Both maximum and mean
- [ ] Only the maximum
- [ ] Neither reduction
:::solution
Both functions are symmetric in their inputs.
:::
:::

## Where this leads

Trace dependencies across many layers in [[networks/receptive]].

:::summary
- ReLU clips negative responses to zero.
- Pooling discards within-window order.
- Stride determines which translations align with output cells.
:::

## Exercises

:::exercise {level=1 check="0"}
Find $r(-3)$.
:::solution
The maximum of zero and −3 is zero.
:::
:::

:::exercise {level=1 check="4"}
How many disjoint pairs fill an eight-entry row?
:::solution
Divide eight by two to obtain four.
:::
:::

:::exercise {level=1 check="2.5"}
Find the mean of $(5,0)$.
:::solution
The sum five divided by two gives 2.5.
:::
:::

:::exercise {level=2}
What is the pooled maximum of $(-3,-1)$ after ReLU?
:::solution
Both are clipped to zero. The maximum is zero.
:::
:::

:::exercise {level=2}
Find the offset-two maximum-pooled row with zero bias.
:::solution
Shift the original pooled sequence one place right cyclically to get $(2,1,5,3)$.
:::
:::

:::exercise {level=2}
An upstream derivative of six reaches the average of three activations. What does each receive?
:::solution
Each derivative is one third of six, or two.
:::
:::

:::exercise {level=3}
Find the condition for a two-entry average to commute with ReLU exactly.
:::hint
Separate the possible signs.
:::
:::solution
If both entries are nonnegative or both nonpositive, direct substitution gives equality. With one strictly positive and one strictly negative, rectifying first removes a strictly negative contribution and leaves a strictly positive mean, making the inequality strict. A zero entry is included in the equal cases.
:::
:::

:::exercise {level=3}
Prove that changing every activation in a window by at most $\epsilon$ changes its maximum by at most $\epsilon$.
:::hint
Bound all new values above and track the old winner below.
:::
:::solution
Each new value is at most the old maximum plus $\epsilon$, so the new maximum obeys the same upper bound. The old winning value remains at least the old maximum minus $\epsilon$ after the change, giving the lower bound.
:::
:::

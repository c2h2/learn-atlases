A printer makes two test cards from exactly 32 dark squares and 32 bright ones. One has a single stripe across the middle, the other a checkerboard. Which card will a camera find easier to focus on? Their intensity histograms are identical. Any answer about edges or spatial frequency needs evidence that a histogram has already discarded.

## Counting values once

:::definition Intensity histogram
For an image of $N$ pixels with integer values from 0 to $L-1$, the **histogram** $h_k$ counts how many pixels have value $k$. The empirical fraction at that level is $p_k=h_k/N$. The fractions sum to one, making images of different sizes comparable on the same scale.
:::

Start with an array of counters initialised to zero. For each valid pixel read its value and increment the corresponding counter. If a mask excludes part of the image, leave those samples out of both the counts and the denominator. Check the sum before normalising. Counting black pixels is easy to get wrong when a program uses zero for invalid data as well as for black.

:::example A masked row
The row is $(0,2,0,1,2,2)$. The first position is outside the image footprint. Compute the normalised histogram for levels 0, 1 and 2.
:::solution
The valid row has five entries. Its counts are $(1,1,3)$, giving fractions $(0.2,0.2,0.6)$. Treating the excluded zero as black would instead give a black fraction of one third.
:::
:::

:::definition Image moments
The **first raw moment** $m=\sum_k kp_k$ is the mean. The **second central moment** $v=\sum_k(k-m)^2p_k$ is the population variance. Its square root is a contrast measure in the same units as the image. Here the entire set of valid pixels is the population we want to describe.
:::

:::theorem A histogram determines every pointwise average
For any function $g$ applied independently to each pixel, the average output is $\sum_k g(k)p_k$. In particular the variance equals $\sum_k k^2p_k-m^2$.
:::

:::proof
In the sum of transformed values, the term $g(k)$ occurs exactly $h_k$ times. Group equal terms and divide by $N$. For the variance take $g(k)=(k-m)^2$. Expanding gives the second raw moment minus $2m\sum_k kp_k$ plus $m^2\sum_k p_k$. The two sums are $m$ and one.
:::

:::example Two grey inks
One quarter of a card has value 192 and the rest has value 32. What mean and variance do you predict?
:::solution
The mean is $32+0.25(160)=72$. A dark square differs by −40 and a bright one by 120. The variance is $0.75(40^2)+0.25(120^2)=4800$ in squared code units.
:::
:::

## Putting location back into the test

Compare every pixel with the one directly to its right and the one directly below it, wherever those neighbours exist. Add the absolute differences. This quantity, a discrete form of anisotropic total variation, responds to the number of transitions and their contrast. Each horizontal or vertical pair contributes once. A rotation through a quarter turn does not change the sum on a complete rectangular grid.

:::widget histogram
title: Patterns with a shared histogram
count: 32
high: 192
step: 2
caption: Set bright count to 32 and permutation to zero. Save the readings, then change only the permutation. Explain why the bars and the first two readings stay fixed. Now reduce the bright count to 16 and check the two-ink calculation above.
:::

:::example Counting transitions without a computer
At permutation zero, 32 bright cells fill the top four rows of an eight-by-eight card. What is the neighbour sum for levels 32 and 192?
:::solution
Every horizontal pair agrees. Only eight vertical pairs cross the dividing line. Each contributes 160, giving $8(160)=1280$. A fully alternating checkerboard would contribute $2(8)(7)(160)=17920$.
:::
:::

:::example Predicting an edit
The two equal-area inks pass through a curve that changes 32 to 50 and 192 to 210. Does contrast measured by standard deviation change?
:::solution
Both levels rise by 18. The mean also rises by 18, leaving every deviation unchanged. The standard deviation stays at 80 code units, even though the whole card looks lighter.
:::
:::

:::warning A bin can hide information too
With a floating-point image, intervals usually replace exact values. Grouping the whole range into sixteen bins loses the exact locations of values within each bin. Replacing them by bin centres then gives only an approximation to the mean. If widths differ, use probability density per unit width when interpreting bar area as mass.
:::

:::history Comparing colours across images
Swain and Ballard used colour histograms for image indexing in their 1991 paper [Color Indexing](https://www.cs.utexas.edu/~dana/Swain1.pdf). Moving an object within a picture can leave many of its colour counts intact, a useful property for a coarse search.
:::

:::quiz
What can be computed exactly from an ungrouped intensity histogram?
- [ ] The longest edge
- [x] The fraction above a threshold
- [ ] The upper-left pixel
:::solution
Sum the fractions belonging to levels above the threshold. The other two quantities depend on position.
:::
:::

## Where this leads

Decide what to do with sparse values near black and white in [[colour/stretch]].

:::summary
- Normalise by the number of valid samples.
- An exact histogram supports any pointwise average.
- Neighbour relationships require spatial data.
:::

## Exercises

:::exercise {level=1 check="16"}
An eight-by-eight card is one quarter bright. How many bright cells are there?
:::solution
There are $64/4=16$.
:::
:::

:::exercise {level=1 check="112"}
Equal numbers of pixels take values 32 and 192. Find the mean.
:::solution
The average of the levels is $(32+192)/2=112$.
:::
:::

:::exercise {level=1 check="80"}
Give the standard deviation of that equal mixture.
:::solution
Every value is 80 from the mean, so the root mean square deviation is 80.
:::
:::

:::exercise {level=2}
Find the mean for counts $(4,3,1)$ at levels 0, 1 and 2.
:::solution
The sum is $0+3+2=5$ over eight samples, giving $5/8=0.625$.
:::
:::

:::exercise {level=2}
Describe what happens to the histogram if a single image is copied four times into a larger canvas with no gaps.
:::solution
Every count quadruples. The denominator also quadruples, leaving normalised fractions unchanged.
:::
:::

:::exercise {level=2}
Write two four-pixel rows with the same histogram but different sums of adjacent absolute differences.
:::solution
Rows $(0,0,1,1)$ and $(0,1,0,1)$ have two of each value. Their sums of changes are one and three.
:::
:::

:::exercise {level=3}
Derive the variance of values $a,b$ when the fraction of $b$ is $q$. At which fraction is variance largest for distinct levels?
:::hint
Subtract the mean from each level before squaring.
:::
:::solution
The mean is $a+q(b-a)$. The deviations are $-q(b-a)$ and $(1-q)(b-a)$. Their weighted mean square is $q(1-q)(b-a)^2$. Since $q(1-q)=1/4-(q-1/2)^2$, the maximum occurs at $q=1/2$.
:::
:::

:::exercise {level=3}
Explain why the lab can multiply the position number by any odd number and take the remainder modulo 64 without losing or repeating a position.
:::hint
Consider two indices that might be mapped to the same remainder.
:::
:::solution
An odd multiplier has no factor in common with 64 except one. Equal remainders would force the difference of the original indices to be divisible by 64. Two distinct indices between 0 and 63 cannot satisfy that condition.
:::
:::

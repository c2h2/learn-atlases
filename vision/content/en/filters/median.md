A scan of a railway diagram contains bright specks on dark paper. Most are isolated defects. A few lie along the narrow white lines representing track. A median filter removes almost every speck and also erases an entire branch of the line. To see why, take a pencil and count how many pixels in a small square support the structure you want to keep.

## A decision by rank

:::definition Impulse noise
In a simple **salt-and-pepper model** each sample is independently replaced by the lowest or highest possible intensity with total probability $p$. Conditional on a replacement, the two extremes are equally likely. This is a model for scattered gross errors. A corrupted pixel can differ greatly from the original regardless of its local brightness.
:::

:::definition Median filter
Collect an odd number $n=2m+1$ of values around the output position, sort them in ascending order and return value number $m+1$ when counting from one. A **median filter** repeats this operation over the image, always reading from the unmodified source. The chosen value actually occurs within its window.
:::

:::example A bright defect on grey paper
A three-by-three window has eight samples of 44 and one of 255. Compare the mean and median.
:::solution
The mean is $(8(44)+255)/9\approx67.44$. The median is the fifth ordered sample, 44. If the bright sample were even larger the median would still be 44 while the mean would continue to rise.
:::
:::

The arithmetic mean minimises the sum of squared residuals in a window. The median minimises the sum of their absolute values. The distinction is visible in the cost of moving an estimate by one unit. For an absolute loss each sample to the left pulls equally towards the left, however far away it lies. The same reasoning applies on the right.

:::theorem Why the middle wins
For an odd ordered sample $x_1\le\cdots\le x_{2m+1}$, the sum $\sum_i\lvert x_i-t\rvert$ is minimised at $t=x_{m+1}$.
:::

:::proof
Pair the smallest value with the largest, the next smallest with the next largest, and continue inwards. For a pair $a\le b$ the sum of distances from $t$ to its endpoints is at least $b-a$. Equality holds throughout the interval between them. Every such interval contains the median. Choosing it minimises all paired costs at once and makes the remaining middle distance zero.
:::

:::example A genuine thin line
In a clean three-by-three patch, the middle column has value 215 and both outer columns have value 44. Which feature survives the median?
:::solution
Sorted values begin with six copies of 44. The fifth is still 44. Every interior point of a straight one-pixel vertical line has this neighbourhood, so the line disappears. The mean would leave a faint response of 101.
:::
:::

## Comparing the cost of losing structure

:::widget median
title: Mean versus median
noise: 14
radius: 1
caption: The simulated target is a bright disc and a one-pixel line on dark grey. Start with zero impulse rate. Check both mean absolute errors against the untouched source. Raise the rate to 14 percent, save the readings and enlarge the radius. Count lost detail on the line separately from the error across the whole image.
:::

For this controlled experiment the clean reference is known. Mean absolute error adds the magnitude of every pixel error and divides by the number of pixels. A narrow feature contributes little to this total. In the 48-by-48 clean image the line occupies just one column. Erasing the entire column while preserving everything else gives an error of only $171/48\approx3.56$.

:::example A boundary that does survive
A vertical step separates 44 on the left and 215 on the right. What does a centred three-by-three median do at the first bright column, far from other boundaries?
:::solution
Two columns belong to the bright half, giving six bright votes against three dark. The output stays 215. The last dark column has six dark votes, so this ideal aligned step keeps its position.
:::
:::

:::example A local guarantee
A five-by-five window originally contains a single grey. How many arbitrary replacements can it tolerate while guaranteeing the original median?
:::solution
It needs 13 original values to form a strict majority. Up to 12 arbitrary changes leave that majority. Thirteen replacements all set to the same different number can change the result.
:::
:::

:::warning The footprint matters
A thin ridge can survive a vertical one-dimensional median and vanish under a square window. At an image edge the lab repeats the nearest sample, giving it extra votes. Repetition also makes the independence assumption inappropriate for the extended window. Do not transfer a probability calculation for independent sites to duplicated values.
:::

:::history From running medians to images
John Tukey used running medians in exploratory data analysis in the 1970s. In two dimensions the ordering of the values still works, while the choice of which neighbours enter the list becomes a geometric decision.
:::

:::quiz
Which property holds for an odd-window median of scalar values?
- [ ] It is a fixed weighted sum
- [ ] It always preserves thin lines
- [x] It returns a value from the window
:::solution
Ordering and selecting one entry guarantees that the output occurred in the input window.
:::
:::

## Where this leads

Explore a filter that compares each neighbour with the centre in [[filters/bilateral]].

:::summary
- A median selects by rank and minimises absolute loss.
- A strict majority of identical samples fixes the result.
- A low global error can hide the loss of a narrow feature.
:::

## Exercises

:::exercise {level=1 check="7"}
Find the median of $(7,2,255,7,4)$.
:::solution
The ordered list is $(2,4,7,7,255)$, so the middle is 7.
:::
:::

:::exercise {level=1 check="13"}
Give the one-based median rank in a five-by-five window.
:::solution
Of 25 entries the middle one is number 13.
:::
:::

:::exercise {level=1 check="171"}
What absolute error results when 215 is replaced by 44?
:::solution
The magnitude is $215-44=171$.
:::
:::

:::exercise {level=2}
A three-by-three window contains four zeros, one 40 and four values of 255. Compute the median and mean.
:::solution
The fifth entry is 40. The mean is $(40+4(255))/9\approx117.78$.
:::
:::

:::exercise {level=2}
Why may the median still succeed after a majority of samples are replaced in a constant patch?
:::solution
If replacements fall on both sides of the original level, neither side alone may reach a majority. An original value can still occupy the central rank.
:::
:::

:::exercise {level=2}
Compare a horizontal and vertical three-tap median on the bright vertical line in the clean target.
:::solution
Horizontally the two dark neighbours win. Vertically all three samples are bright away from the ends, so the line survives.
:::
:::

:::exercise {level=3}
Disprove linearity using the two windows $(1,0,0)$ and $(0,1,0)$.
:::hint
Test additivity by adding the two input windows pointwise.
:::
:::solution
Their separate medians both vanish. Their sum $(1,1,0)$ has median one. The median of the sum differs from the sum of medians, violating additivity.
:::
:::

:::exercise {level=3}
Three independent samples of a constant dark region each turn white with probability 0.1. Find the probability that their median is white.
:::hint
Count the ways exactly two samples can change.
:::
:::solution
White wins with exactly two replacements or all three. The probability is $3(0.1)^2(0.9)+(0.1)^3=0.028$.
:::
:::

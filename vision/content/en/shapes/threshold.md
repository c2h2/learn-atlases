A tray of dark washers rests on a light sheet. A camera records a spread of greys because some washers are scratched and part of the sheet is in shadow. To measure a washer’s area, we first need a decision for every pixel. One way to make that decision is to ask which split of the histogram produces the tightest two groups. This gives an objective that can be checked on a handful of samples before applying it to the whole image.

## State the decision rule

:::definition Binary threshold
For ordered integer levels, a **threshold** $t$ divides the pixels into a lower class with $I\le t$ and an upper class with $I>t$. This convention includes equality in the lower class. Either class may be called foreground, depending on what is being measured.
:::

Let $w_0,w_1$ be the fractions of all pixels in each class and $m_0,m_1$ their mean greys. Reject candidates with an empty class. A class containing only a single pixel is allowed, but its tiny weight limits the influence of its mean on the score. Take care to use population fractions throughout so that the results are independent of the image size.

:::definition Otsu’s between-class variance
For each candidate compute $B(t)=w_0w_1(m_0-m_1)^2$. **Otsu’s method** chooses a threshold that maximises this quantity. The experiment returns the smallest maximising threshold when several candidates tie.
:::

:::example A tray with six readings
Take the values $(0,1,1,4,5,5)$ and try $t=1$. What is the score?
:::solution
Each class contains half the pixels. The class means are $2/3$ and $14/3$, four units apart. Thus $B=(1/2)(1/2)4^2=4$. Cuts at 2 and 3 give precisely the same assignment because these bins are empty.
:::
:::

## Why separating means tightens groups

:::theorem Variance decomposition
If the image has population variance $V$ and the two classes have variances $V_0,V_1$, then $V=w_0V_0+w_1V_1+B(t)$. The threshold maximising the final term minimises the weighted sum of the first two terms.
:::

:::proof
Let $m$ be the overall mean. In class $j$, expand $(I-m)^2=((I-m_j)+(m_j-m))^2$. The cross term averages to zero because the class average of $I-m_j$ vanishes. The result is $V_j+(m_j-m)^2$. Weight by the class proportions and add. Since $m=w_0m_0+w_1m_1$, the sum of the squared mean shifts reduces to $w_0w_1(m_0-m_1)^2$. The overall variance stays fixed as the threshold moves.
:::

:::example Testing an extreme cut
For the six readings, move the threshold to zero. Does isolating the darkest sample improve separation?
:::solution
The low group contains zero alone. The remaining five sum to 16 and have mean 3.2. The score is $(1/6)(5/6)(3.2)^2\approx1.422$, well below four. The dark outlier is insufficient to justify this cut.
:::
:::

## Scanning all candidate thresholds

The lab uses counts $(8,23,12,h,2,8,18,9)$ on levels zero to seven. The upper bars show the histogram, coloured by the current manual split. Lower bars show the between-class score for every cut. The green bar marks the optimum. The two plots use different scales because one counts pixels and the other measures squared intensity differences.

:::widget threshold
title: Between-class variance
cut: 3
level: 10
caption: Save the default split. Keep the middle-bin count at ten and move the cut from three to four. Identify exactly which samples move. Next set the middle count to zero and compare cuts two and three. Finally raise the count to forty and inspect the competing scores at three and four.
:::

:::example The initial class balance
At $h=10$ and $t=3$, compute both means without listing all 90 pixels.
:::solution
The lower four bins contain 53 samples with weighted sum $23+24+30=77$. The other 37 have sum $8+40+108+63=219$. Thus the means are $77/53$ and $219/37$. Substitution gives $B\approx4.8289$.
:::
:::

:::example Two nearly equal scores
At $h=40$, the two leading scores are about 3.25518 at three and 3.25574 at four. What changes in the output?
:::solution
Threshold four wins. The two pixels at level four move to the lower class, increasing its count from 83 to 85. The objective difference is tiny, yet either pixel could be a bridge connecting two regions in the actual picture.
:::
:::

:::warning The best split may follow the lighting
A global histogram contains no location information. On an unevenly lit tray, shadowed paper may share grey levels with the washers. The maximum score can separate lit and shaded areas. Check a few known foreground and background patches, inspect the mask in place and compare with local thresholding if illumination drifts appreciably.
:::

:::history Selecting a threshold (1979)
Otsu published a histogram criterion that selects a threshold by separating the means of two weighted classes. The same criterion can be evaluated using cumulative counts and cumulative sums of intensities, which makes an exhaustive search practical.
:::

:::quiz
A histogram has no pixels at level five. What happens when the last lower bin moves from four to five, assuming both classes stay nonempty?
- [ ] Every pixel changes class
- [x] Both the score and mask stay fixed
- [ ] The score necessarily increases
:::solution
No sample crosses the decision boundary, so all class statistics are unchanged.
:::
:::

## Where this leads

Repair small holes and test thin bridges in [[shapes/morphology]].

:::summary
- Write down which class receives the threshold value.
- Maximising between-class variance minimises weighted within-class variance.
- Inspect the spatial mask even when the histogram split looks decisive.
:::

## Exercises

:::exercise {level=1 check="3"}
With $t=2$, how many values in $(0,1,2,3,4)$ lie in the lower class?
:::solution
The lower class contains 0, 1 and 2, giving three.
:::
:::

:::exercise {level=1 check="9"}
Two equally weighted classes have means 2 and 8. Give the between-class variance.
:::solution
The product is $0.25(6^2)=9$.
:::
:::

:::exercise {level=1 check="4"}
Total variance is 10 and between-class variance is 6. Give the weighted within-class variance.
:::solution
Subtracting leaves $10-6=4$.
:::
:::

:::exercise {level=2}
A lower class contains six zeros and two values of four. Compute its mean.
:::solution
The sum is eight over eight pixels, giving one.
:::
:::

:::exercise {level=2}
Can a constant image have a valid two-class threshold under the stated rule?
:::solution
No. Every occupied pixel has the same value, so one side of every possible split is empty.
:::
:::

:::exercise {level=2}
Explain how duplicating an image without changing its intensities affects the optimal cut.
:::solution
Both class counts and the total increase proportionally. Means and fractions stay fixed. The full score curve is unchanged.
:::
:::

:::exercise {level=3}
Show what happens to the score for the same pixel assignment under $I'=aI+b$ with $a>0$ and no clipping or rounding.
:::hint
Track the mean difference and the two fractions separately.
:::
:::solution
Both class means receive the offset, which cancels in their difference. The difference scales by $a$ while weights remain fixed. The score is multiplied by $a^2$, preserving the ranking of corresponding splits.
:::
:::

:::exercise {level=3}
Given counts $h_k$, outline how to score every threshold in linear time in the number of bins.
:::hint
The upper class is the complement of the lower class.
:::
:::solution
Precompute total count and total intensity. Sweep levels upward, adding $h_k$ and $kh_k$ to two accumulators. Obtain upper-class totals by subtraction. Each nonempty split then needs constant work for two means, two fractions and a score.
:::
:::

A smooth painted panel meets a darker panel at a straight seam. A Gaussian blur reduces fine fluctuations in the paint, but it also spreads each colour across the seam. Can a filter learn which neighbours are on the same side using the intensity values themselves? The bilateral filter asks two questions about each neighbour. How far away is it, and how different is it from the pixel being estimated?

## Two kinds of closeness

:::definition Spatial and range kernels
At a location $p$ and neighbour $q$, write $d$ for their spatial distance and $\delta=I(q)-I(p)$ for their intensity difference. The **spatial weight** is $S=\exp(-d^2/(2\sigma_s^2))$. The **range weight** is $R=\exp(-\delta^2/(2\sigma_r^2))$. The first width is measured in pixels, the second in intensity units.
:::

:::definition Bilateral estimate
Over a finite neighbourhood including $p$, multiply the two weights to obtain $w_{pq}=SR$. The **bilateral output** is the weighted average $B(p)=\sum_q w_{pq}I(q)/\sum_q w_{pq}$. The denominator is recomputed at every location because the pattern of intensities changes.
:::

The centre has zero distance and zero intensity difference. Its unnormalised weight is one, so the sum of weights is always positive. A neighbour can have a tiny contribution even when it is very close. Increasing the spatial width alone will do little for a neighbour whose range weight has already almost vanished.

:::example Comparing two equally distant neighbours
The centre is 50. One adjacent pixel is 55 and the other 100. Let the range width be 10. Compare the unnormalised weights.
:::solution
The spatial factors are equal and cancel in the ratio. The range factors are $e^{-0.125}\approx0.8825$ and $e^{-12.5}\approx0.00000373$. Even the adjacent pixel on the second side has almost no influence.
:::
:::

## A calculation at a clean step

:::theorem Contribution across a two-level boundary
Suppose the centre and all samples on its side have value $a$. The other side has value $a+h$. Let $U,V$ be the sums of spatial weights on the two sides respectively. The change at the centre is $hVr/(U+Vr)$ where $r=\exp(-h^2/(2\sigma_r^2))$.
:::

:::proof
Same-side intensity differences vanish, leaving their weights unchanged. Each opposite-side weight acquires the common range factor $r$. The numerator is $aU+(a+h)Vr$. Subtracting $a$ from the normalised result removes the terms $a(U+Vr)$ and leaves the claimed change.
:::

:::example Comparing with spatial smoothing alone
Use $a=40$, $h=60$, $U=3$, $V=2$ and $\sigma_r=30$. What is the change at the centre?
:::solution
Without range weighting the shift would be $60(2)/5=24$. Now $r=e^{-2}\approx0.1353$, leaving a shift of $60(2)(0.1353)/(3+0.2706)\approx4.97$. The output is about 44.97.
:::
:::

:::widget bilateral
title: Spatial and range weights
space: 2
range: 30
contrast: 100
caption: The orange number is the centre of an eleven-sample row. The bars beneath it are normalised weights. Save the default output, increase the range width to 180 and inspect the total weight across the edge. Then restore the default width and lower the step height to 10. Explain the two different routes to weaker edge protection.
:::

This row includes small irregularities on either side of the step. The centre is 55, while the next sample to its right at the default step is 145. Their difference is 90. Using the step height of 100 in every range factor would be inaccurate. Compute each actual difference before deciding how much of the opposite half contributes.

:::example A nearly isolated impulse
Take a three-pixel row $(40,200,40)$ and a range width of 20. Should the filter remove the bright centre?
:::solution
Both neighbours have factor $e^{-32}$ before spatial attenuation. Their combined effect is negligible next to the centre weight one. The output stays near 200. The centre used to assess similarity is itself corrupted.
:::
:::

:::example Changing the unit of intensity
A pipeline rescales all byte values to the unit interval. How should a range width of 30 change?
:::solution
Use $30/255\approx0.11765$. This preserves every ratio $\delta/\sigma_r$. Spatial distances are unchanged, so the spatial width stays fixed. Keeping the old range width would make almost all normalised colours look alike.
:::
:::

An instructive control uses the same spatial width on two copies of a patch, one with twice the contrast of the other. If the range width is also doubled on the second copy, all normalised weights match. Keeping that width fixed instead can produce a much sharper boundary on the high-contrast copy. This dependence on the values makes the bilateral filter nonlinear.

:::warning Similarity can be misleading
Texture, shadows and noise can all produce large local differences on a single surface. Conversely, two distinct surfaces may have almost identical grey values. The bilateral filter uses no explicit model of material or geometry. Evaluate it on both weak true edges and unwanted fluctuations, and compare the effect on narrow features.
:::

:::history Bilateral filtering (1998)
Tomasi and Manduchi described combining spatial closeness and similarity of values to smooth grey and colour images. The two widths provide separate controls for the scale of spatial mixing and the intensity differences accepted as similar.
:::

:::quiz
If $\sigma_r$ increases without limit at fixed support, which filter remains?
- [ ] A median
- [x] A normalised spatial Gaussian
- [ ] A maximum filter
:::solution
Every range factor approaches one, leaving the spatial factors to be normalised.
:::
:::

## Where this leads

Compare these adaptive weights with the signed detail added in [[filters/sharpen]].

:::summary
- The two widths have different units.
- Normalise the actual weights at each output.
- A corrupted centre can reject the neighbours needed to repair it.
:::

## Exercises

:::exercise {level=1 check="1"}
Give the unnormalised weight of the centre.
:::solution
Both exponents are zero, so the product is one.
:::
:::

:::exercise {level=1 check="50"}
A constant row has value 50. What does any bilateral average return?
:::solution
The numerator is 50 times the weight sum, giving 50 after division.
:::
:::

:::exercise {level=1 check="0.2"}
Opposite-side weights total 0.5 before normalisation and same-side weights total 2. Find the normalised opposite share.
:::solution
Divide $0.5$ by $2+0.5$ to get 0.2.
:::
:::

:::exercise {level=2}
A neighbour lies two spatial widths away with identical intensity. Give its weight.
:::solution
The range factor is one and the spatial factor is $e^{-2}\approx0.1353$.
:::
:::

:::exercise {level=2}
At a clean step of height 80, the opposite side has normalised weight 0.15. What is the change?
:::solution
The shift is $80(0.15)=12$ intensity units towards the other side.
:::
:::

:::exercise {level=2}
Explain the effect of adding 15 to every sample without clipping.
:::solution
Every difference is unchanged, so all weights stay fixed. The normalised output also gains 15.
:::
:::

:::exercise {level=3}
Find the positive intensity difference giving a range factor of one half.
:::hint
Apply a natural logarithm.
:::
:::solution
Taking logs gives $\delta^2/(2\sigma_r^2)=\log 2$. The positive solution is $\sigma_r\sqrt{2\log 2}\approx1.177\sigma_r$.
:::
:::

:::exercise {level=3}
Can a bilateral output exceed the largest input in its window? Prove your answer.
:::hint
Bound each weighted term separately.
:::
:::solution
Let the maximum be $M$. Every $w_{pq}I(q)\leq w_{pq}M$ because weights are nonnegative. Sum and divide by the positive weight total to obtain $B(p)\le M$. The same argument bounds it below by the minimum.
:::
:::

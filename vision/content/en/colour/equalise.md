A photograph of a clay pot has hundreds of slightly different greys across its shaded side and just a few bright highlights. A straight stretch devotes most of its output range to the empty gap between these groups. What if the output interval assigned to a set of greys depended on how many pixels used them? To answer, we need a running count and a careful distinction between continuous and discrete data.

## Turning intensity into rank

:::definition Cumulative distribution
Let $h_i$ count pixels at level $i$ and $N=\sum_i h_i$. The **empirical cumulative distribution function** is $F(i)=\sum_{j\le i}h_j/N$. It gives the fraction with intensity at or below $i$. Each step in $F$ has height equal to the fraction at the corresponding level.
:::

:::definition Global histogram equalisation
A **global equalisation map** uses the same cumulative distribution everywhere. For $L$ output levels the lab sends $i$ to $T(i)=\lfloor (L-1)F(i)+1/2\rfloor$. This version rounds half upwards and includes the first occupied bin in the running count. Some implementations subtract the first nonzero cumulative value and rescale.
:::

:::example Three shades of clay
For counts $(2,5,1)$ at levels 0, 1 and 2, compute the running fractions and the map to five output levels.
:::solution
There are eight pixels. Running counts 2, 7 and 8 give fractions 0.25, 0.875 and 1. Multiplying by 4 yields 1, 3.5 and 4. Rounding sends the three levels to 1, 4 and 4. Six pixels now share the brightest output.
:::
:::

The continuous version explains the name of the procedure. Imagine a random variable $X$ for which a randomly selected point has intensity distribution $F$. The transformed variable $U=F(X)$ reports where that intensity sits in its distribution. Half of the area should lie below its median, whatever the shape of the original density.

:::theorem Continuous rank transform
If $F$ is continuous and strictly increasing over the support interval of $X$, then $F(X)$ is uniform on the unit interval.
:::

:::proof
For any $u$ strictly between zero and one there is a unique quantile $x_u$ with $F(x_u)=u$. Strict increase makes the events $F(X)\leq u$ and $X\leq x_u$ identical. Their probability is $F(x_u)=u$. This is precisely the cumulative distribution of a uniform variable. A jump in an empirical distribution breaks the step that requires every quantile value to be attained.
:::

## Every tie travels together

:::example Reconstructing the lab histogram
Start with counts $(3,9,16,4,2)$ and eight output levels. Locate the empty bins after mapping.
:::solution
The cumulative counts are 3, 12, 28, 32 and 34. Multiplication by $7/34$ and rounding gives $(1,2,6,7,7)$. Thus the counts are $(0,3,9,0,0,0,16,6)$. The empty levels are 0, 3, 4 and 5.
:::
:::

:::widget equalise
title: A cumulative intensity map
middle: 16
bins: 8
caption: Read the input counts from left to right. Keep the middle count at 16 and change output levels from eight to twelve. Which of the old ties split? Reduce the middle count to one. Notice that several mapped positions can move even though only one input bin was edited.
:::

:::example A map that cannot be flat
Can a deterministic five-level map send 100 pixels into groups of exactly 20 if 37 inputs share one value?
:::solution
All 37 tied pixels move together. At least one output group must contain 37 or more. A system that splits the group needs another variable, such as location or a random decision, in addition to intensity.
:::
:::

:::example Preserving the first level
Use counts $(2,5,1)$ again and the alternative rule $T_0(i)=\operatorname{round}(4(F(i)-F(0))/(1-F(0)))$. How does the result change?
:::solution
Subtracting 0.25 and dividing by 0.75 gives $(0,5/6,1)$. The map becomes $(0,3,4)$. The lowest level is now black and the two upper levels remain separate. If the image were constant, the denominator would vanish.
:::
:::

A global map depends on the surrounding scene. Crop the pot tightly and the same patch of clay can move to another brightness because the proportions of background and highlights have changed. Measuring material differences across images requires consistent calibration. For visual inspection, show the original beside the equalised rendering and record the chosen map.

:::warning Local contrast has a price
A local histogram can reveal detail hidden by a global mapping. In a nearly flat tile most of the count sits in a narrow band of noise. Stretching that band can make noise prominent. Limiting bin counts before redistributing them and interpolating neighbouring tile maps can reduce this effect and visible seams.
:::

:::history Adapting to neighbourhoods
Pizer and colleagues examined regional methods and their variants in a [1987 article on adaptive histogram equalisation](https://cir.nii.ac.jp/crid/1361981471392443904). The [scikit-image comparison](https://scikit-image.org/docs/stable/auto_examples/color_exposure/plot_equalize.html) shows global and local operations side by side.
:::

:::quiz
Why does the lab output sometimes have an empty lowest bin?
- [ ] The input must contain negative pixels
- [ ] The algorithm removes black pixels
- [x] The first cumulative mass already rounds above zero
:::solution
The lab uses the full first jump in the cumulative distribution.
:::
:::

## Where this leads

See why remapping colour channels independently can be risky in [[colour/balance]].

:::summary
- The empirical distribution advances in jumps.
- A global grey-level map sends all ties to one output.
- The rounding convention and handling of the first bin affect the result.
:::

## Exercises

:::exercise {level=1 check="0.75"}
For counts $(3,3,2)$, find the cumulative fraction at level 1.
:::solution
The first two bins contain six of eight samples, giving 0.75.
:::
:::

:::exercise {level=1 check="7"}
Where does the highest occupied input map with eight output levels?
:::solution
The cumulative fraction is one, giving $7(1)=7$.
:::
:::

:::exercise {level=1 check="2"}
For five outputs, where does cumulative mass 0.4 map?
:::solution
Compute $4(0.4)=1.6$ and round to 2.
:::
:::

:::exercise {level=2}
Find the four-level map for counts $(1,1,2)$ under the lab rule.
:::solution
Fractions $(0.25,0.5,1)$ give scaled positions $(0.75,1.5,3)$, hence $(1,2,3)$.
:::
:::

:::exercise {level=2}
What happens to a constant image under the lab rule?
:::solution
Its only occupied level has cumulative fraction one. It becomes uniformly white. No variation can appear.
:::
:::

:::exercise {level=2}
Show that doubling every input count preserves the map.
:::solution
Both each cumulative count and the total double. Their ratios stay fixed, as do the rounded positions.
:::
:::

:::exercise {level=3}
Prove that this map cannot reverse the intensity order of two pixels.
:::hint
Track the sign of each extra count.
:::
:::solution
For $i<j$, the extra cumulative mass from $i+1$ to $j$ is nonnegative. Hence $F(i)\le F(j)$. Positive scaling and nearest rounding with a common tie rule are nondecreasing, so $T(i)\le T(j)$. Equality is possible.
:::
:::

:::exercise {level=3}
With counts $(3,9,16,4,2)$ and twelve outputs, can the last two input levels be distinguished? Compute their assigned indices.
:::hint
Use eleven gaps for twelve output levels.
:::
:::solution
The last two fractions are $32/34$ and 1. Multiplying by 11 gives approximately 10.35 and 11. Rounding yields 10 and 11. A merger across different inputs disappears, while the pixels within each input remain tied.
:::
:::

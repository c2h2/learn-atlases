The side of a miniature train carries a repeating pattern of windows. A stereo algorithm can line up almost every window with its neighbour and still obtain a very convincing image match. One window has a painted sticker. How large a patch must the algorithm compare before that detail changes the decision? The answer depends on where the patch sits, which disparities it tests and whether all its pixels really move together.

## Keep the entire cost curve

:::definition Matching cost volume
For a rectified image pair, assign a number $C(x,y,d)$ to each reference pixel and each trial disparity. This three-dimensional **cost volume** stores evidence for many possible shifts before selecting one. A simple entry is the absolute intensity difference $\lvert L(x,y)-R(x-d,y)\rvert$. Lower means a better intensity match under the assumed alignment.
:::

:::definition Aggregation support
A **support window** specifies which neighbours contribute to a joint decision. In a single row with radius $r$ our sum of absolute differences is $A_x(d)=\sum_{i=-r}^r\lvert L(x+i)-R(x-d+i)\rvert$. All entries use the same disparity. For a fixed valid support minimising this sum and minimising its average give the same ranking.
:::

:::example Sign and position
The left patch at columns 9 to 11 is $(30,90,40)$. At right columns 6 to 8 the values are $(32,84,43)$. Which disparity compares them, and what is the cost?
:::solution
The patch centres are ten and seven. The disparity is three. The three absolute differences are two, six and three, totalling eleven. Keeping the sign convention visible helps avoid searching on the wrong side of a reference pixel.
:::
:::

:::theorem Exact periodic ambiguity
Suppose $R(j)=L(j+d_0)$ and the sampled left signal is periodic with period $p$ over every required position. Then trials $d=d_0+mp$ for integer $m$ produce the same zero cost whenever their support is valid.
:::

:::proof
At each offset $i$ the right sample becomes $L(x+i-d+d_0)=L(x+i-mp)$. By periodicity this equals $L(x+i)$, so every absolute difference vanishes. Enlarging the window while the pattern continues to repeat adds only more zeros. A genuinely different feature somewhere in the support can break this equality.
:::

## One bright exception in a row

The lab uses a 48-pixel circular strip. Its left row cycles through $(55,125,173,80)$ from index zero, except that column 18 contains 242 in place of 173. The right row is shifted by exactly four pixels. The circular indexing ensures every candidate has the same number of samples, including the few trials near the boundary. Ordinary photographs would need an explicit valid-region rule instead.

:::widget costs
title: A stereo cost curve
x: 21
radius: 2
d: 4
caption: Set reference column 21 and vary radius from zero to three. The orange rectangles compare the selected windows and green dots mark all minima. At each radius count the minima and list their disparities. Then move to column 31 and try the largest radius. Check whether the brighter exception is ever useful there.
:::

:::example A default tie
With centre 21 and radius two, why do disparities zero and four both cost zero, but eight costs 69?
:::solution
Left indices 19 to 23 give $(80,55,125,173,80)$. Trial zero compares the repeated pattern four places later and trial four compares the identical source indices. Trial eight uses left indices 15 to 19 through the right image. Column 18 contributes $\lvert242-173\rvert=69$. All other samples agree.
:::
:::

:::example Extending the evidence
At radius three, compute the costs for trials zero, four and eight at the same centre.
:::solution
The reference now includes the bright marker at index 18. Trial zero misses it for a cost of 69. Trial four aligns it exactly for zero. Trial eight misses it at its true position and adds it at another, giving $69+69=138$. The remaining shifts disagree with the ordinary pattern as well.
:::
:::

:::example A larger window crosses a boundary
Five foreground pixels have individual costs zero at disparity eight and 20 at disparity two. Seven background pixels have the opposite costs. Which disparity wins for the whole patch?
:::solution
At eight, background pixels contribute 140. At two, foreground pixels contribute 100. The larger support favours the background even if the reference centre lies on the foreground. A support chosen with image boundaries in mind may help, provided intensity edges follow depth boundaries.
:::
:::

Compare the best cost with the best alternative outside a small neighbourhood of its disparity. A small difference warns that a distant hypothesis competes well. Also inspect the absolute cost. Two terrible matches can have a large gap. If comparing windows of different sizes, divide by the valid sample count and impose a minimum coverage requirement. Otherwise a nearly empty patch could win simply because it accumulated little error.

:::warning A low score is evidence about appearance
The lab assumes exact intensities and one shift across the whole row. Reflections, exposure differences, textureless areas and occlusion all weaken the interpretation of absolute differences. The green markers include ties. Choosing the first minimum would invent a preference for smaller disparities without introducing any new evidence.
:::

:::history Combining costs along paths (2008)
Hirschmüller’s journal article described semiglobal matching, which aggregates stereo costs along multiple directions through an image. The single-row experiment makes it possible to inspect the raw evidence before such aggregation.
:::

:::quiz
A perfectly periodic texture fills every available window. What can a larger local window guarantee?
- [x] Several equal minima may remain
- [ ] A unique match always appears
- [ ] The true disparity becomes zero
:::solution
More samples of the same repetition may preserve the ambiguity.
:::
:::

## Where this leads

Check whether a selected match exists in both directions in [[stereo/occlusion]].

:::summary
- Keep multiple disparity hypotheses until the evidence separates them.
- The support window assumes one common shift.
- Larger support can resolve repetition or cross a depth boundary.
:::

## Exercises

:::exercise {level=1 check="11"}
How many samples in a one-dimensional radius-five window?
:::solution
There are five on either side and one at the centre, giving eleven.
:::
:::

:::exercise {level=1 check="17"}
At $x=21$ with trial four, find the right window centre.
:::solution
Subtract four to obtain 17.
:::
:::

:::exercise {level=1 check="69"}
Find the absolute cost between 242 and 173.
:::solution
The difference is 69.
:::
:::

:::exercise {level=2}
At column 21 and radius zero, list the zero-cost trials.
:::solution
Trials zero, four and eight each find value 125.
:::
:::

:::exercise {level=2}
Explain why trial four always costs zero in this lab.
:::solution
The right signal is defined by $R(j)=L(j+4)$ with circular indices. Thus $R(x+i-4)=L(x+i)$ at every offset.
:::
:::

:::exercise {level=2}
A window has total cost 45 across nine samples. Another has cost 30 across five. Which has the smaller mean?
:::solution
The first mean is five and the second six. The first has lower average error despite the larger total.
:::
:::

:::exercise {level=3}
Derive a running update from $A_x(d)$ to $A_{x+1}(d)$ with fixed radius and valid samples.
:::hint
Compare the endpoints of neighbouring windows.
:::
:::solution
Let $c_j=\lvert L(j)-R(j-d)\rvert$. Remove the departing term $c_{x-r}$ and add $c_{x+r+1}$. The update is $A_{x+1}(d)=A_x(d)-c_{x-r}+c_{x+r+1}$. Interior terms cancel.
:::
:::

:::exercise {level=3}
At reference 31 and radius five, explain why all three shifts zero, four and eight tie despite the special marker.
:::hint
Write the right samples using their source indices.
:::
:::solution
The left window spans 26 through 36. The extreme comparison windows in left-source coordinates span 22 through 32 and 30 through 40. None contains 18, so all sampled stretches are perfectly periodic.
:::
:::

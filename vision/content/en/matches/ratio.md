Two shelves are lined with identical blue-and-white tiles. In the first photograph a small chip distinguishes one tile near the end. In the second photograph the chip is just outside the crop. A matching routine still returns a nearest descriptor. There is always a closest one in a nonempty finite list, even when the photographed tile is absent. The next closest candidate helps us decide how seriously to take that result.

## Two distances for one decision

:::definition Nearest and second-nearest neighbours
Given a query descriptor $q$ and at least two candidate descriptors, order their distances from the query. Denote the smallest by $d_1$ and the next by $d_2$. They belong to distinct entries in the candidate set. Equal distances are permitted and are important evidence of ambiguity.
:::

Choose a distance appropriate to the representation. For the two real coordinates in the lab, Euclidean distance provides a geometric picture. A binary string usually calls for the disagreement count in [[matches/comparisons]]. In either case the ordering of distances gives the candidate list. Their numerical ratios can behave quite differently, so an acceptable threshold for one representation needs testing on another.

:::definition Match ratio test
For a chosen threshold $0<\tau\le1$, accept the nearest entry when $d_1<\tau d_2$. If $d_2>0$, this is equivalent to $d_1/d_2<\tau$. The inequality is strict. A smaller threshold demands a clearer separation from the runner-up.
:::

:::example The query at the centre
The initial query is $(3,3)$. Its two closest candidates are $(4,3)$ and $(2.5,4)$. Should the nearest survive a threshold of 0.75?
:::solution
The distances are one and $\sqrt{0.25+1}=\sqrt{1.25}\approx1.118$. Their ratio is about 0.8944. Since this exceeds 0.75 the result is rejected, despite a uniquely closest point.
:::
:::

:::example A near tie beside repeated patterns
Two candidate descriptors are $(7,4)$ and $(7.6,4.1)$. Place a query at their midpoint. What decision follows for any threshold up to one?
:::solution
The midpoint is $(7.3,4.05)$. Both distances are $\sqrt{0.3^2+0.05^2}$. If these are the two closest entries, the ratio is one and the strict test rejects them. Their absolute distances are small but provide no preference.
:::
:::

## A geometric interpretation

:::theorem An acceptance disc for two fixed candidates
For candidates $A,B$ in a Euclidean plane and $0<\tau<1$, the region satisfying $\lVert q-A\rVert<\tau\lVert q-B\rVert$ is an open disc. Its centre is $(A-\tau^2 B)/(1-\tau^2)$ and its radius is $\tau\lVert A-B\rVert/(1-\tau^2)$.
:::

:::proof
Square the nonnegative distances and move terms to the left. The quadratic coefficient of $\lVert q\rVert^2$ is $1-\tau^2$ and the linear term is $-2q^\mathsf{T}(A-\tau^2B)$. Divide by the positive quadratic coefficient. Completing the square around the stated centre leaves a squared radius $\tau^2\lVert A-B\rVert^2/(1-\tau^2)^2$. The strict inequality excludes the boundary.
:::

:::widget ratio
title: A match ratio test
x: 3
y: 3
ratio: 0.75
caption: The orange dot is the query. Solid and dashed segments join it to the first two neighbours. Keep the threshold at 0.75. Move from $(3,3)$ towards $(4,3)$ in tenths and find the first accepted sample. Next compare $(7.3,4)$ and $(7.3,4.1)$ near the close pair. Watch the identity of the nearest point change.
:::

With more than two candidates, accepting a particular entry means it must satisfy the inequality against every other entry. The nearest competing entry is the hardest one to beat. This observation lets us test only the first two distances after searching the full list. It also explains why an approximate search that accidentally misses a close competitor can return a misleadingly low ratio.

:::example Squared distances in software
A system stores squared Euclidean distances 4 and 6.25. A colleague applies the cutoff 0.75 directly to their ratio. What changes?
:::solution
The true distances are 2 and 2.5, with ratio 0.8, so the intended rule rejects. The squared ratio is 0.64, which passes the mistaken rule. For squared distances the equivalent threshold is $0.75^2=0.5625$.
:::
:::

:::example An apparently decisive but poor match
A query’s two leading distances are 90 and 180. Is the first necessarily good?
:::solution
The ratio is 0.5 and passes a 0.75 test. Both distances could be enormous for the descriptor’s normal operating scale. The ratio measures relative separation. A separate absolute cutoff calibrated on known examples or a geometric check can reject implausible assignments.
:::
:::

:::warning Handling exact duplicates
If two entries both equal the query, $d_2$ is zero and division gives an undefined quotient. The strict product test rejects the tie without division. At the opposite extreme a single candidate has no runner-up. Mark that case separately. The lab’s fixed candidates are distinct, so the zero-denominator case cannot occur there.
:::

:::history Distinctive keypoints (2004)
Lowe’s article on scale-invariant keypoints connected local orientation histograms with a comparison of nearest and second-nearest matches. The test evaluates a descriptor against the available alternatives. A new image collection can change those alternatives even if the query is fixed.
:::

:::quiz
All descriptor coordinates are multiplied by ten. What happens to the positive-distance ratio under Euclidean measurement?
- [ ] It multiplies by ten
- [ ] It divides by ten
- [x] It stays fixed
:::solution
Both Euclidean distances scale by ten, so their ratio is invariant.
:::
:::

## Where this leads

Test whether the surviving proposals agree on one geometric model in [[matches/consensus]].

:::summary
- Compare the nearest match with its nearest competitor.
- A ratio threshold is tied to the distance convention.
- Relative distinctiveness alone cannot establish correctness.
:::

## Exercises

:::exercise {level=1 check="0.4"}
The first two distances are two and five. Give their ratio.
:::solution
The quotient $2/5$ is 0.4.
:::
:::

:::exercise {level=1 check="0.64"}
A Euclidean ratio threshold is 0.8. Give the equivalent squared-distance threshold.
:::solution
Square 0.8 to obtain 0.64.
:::
:::

:::exercise {level=1 check="5"}
Find the distance from $(1,2)$ to $(4,6)$.
:::solution
The displacement is $(3,4)$ with length five.
:::
:::

:::exercise {level=2}
A ratio is exactly 0.75. Does it pass the lab’s default test?
:::solution
No. The rule requires a strictly smaller ratio.
:::
:::

:::exercise {level=2}
Why can adding extra candidates reverse a previous acceptance even if the nearest point is unchanged?
:::solution
A new runner-up can have a smaller distance than the earlier second candidate. The denominator falls and the ratio grows.
:::
:::

:::exercise {level=2}
Can lowering the threshold recover a rejected match with the same distances?
:::solution
No. Lowering the threshold reduces the right side of the strict test and makes acceptance harder.
:::
:::

:::exercise {level=3}
On a line with candidates at zero and six and threshold one half, find the open interval of queries accepted for zero.
:::hint
Use the acceptance-disc expression in one dimension.
:::
:::solution
The acceptance centre is $-1.5/0.75=-2$ and radius $3/0.75=4$. Thus the interval is $(-6,2)$. Both endpoints give equal ratios at the cutoff and are excluded.
:::
:::

:::exercise {level=3}
Two query points both choose one candidate under a ratio test. Describe a mutual-nearest check that can break the conflict and one limitation.
:::hint
Reverse the two sets and search again.
:::
:::solution
Search from the candidate back into the query set. With unique distances retain only the query it chooses as nearest. This enforces reciprocity but can still pair two wrong descriptors if each is the other’s nearest available alternative.
:::
:::

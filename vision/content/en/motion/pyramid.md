A painted dot moves thirteen pixels between two images. A local alignment method searches just two pixels on either side of its current guess. Starting at zero, a single pass appears hopeless. Make the images smaller and the displacement shrinks along with them. A sequence of small searches can now recover the large displacement, provided that the dot remains recognisable and the estimate is transported between coordinate systems correctly.

## Relate pixels at neighbouring scales

:::definition Gaussian image pyramid
A **Gaussian pyramid** starts at the original image, level zero. Each higher level is smoothed to suppress high frequencies before sampling at a lower rate. Here each spatial dimension loses a factor of two per level. A translation of $D$ pixels at full resolution becomes $D/2^j$ pixels at level $j$ under matched coordinate conventions.
:::

:::definition Residual displacement
Suppose the estimate at a coarser level is $e_{j+1}$ in that level's pixels. At level $j$ the starting guess is $2e_{j+1}$. The **residual** is the true displacement in the current units minus that guess. A local solver estimates a correction $\delta_j$ within radius $r$ and returns $e_j=2e_{j+1}+\delta_j$.
:::

:::example Convert the units
A coarser image is one quarter the original width. The estimated translation is three pixels there. What starting guess belongs at the next level and at full scale before any correction?
:::solution
At half resolution the same physical shift occupies six pixels. At full resolution it occupies twelve. The conversion concerns a displacement vector. A shared offset in the coordinate origins of the two images cancels when taking their difference.
:::
:::

:::theorem Maximum reach of one search per level
With $L$ levels, initial estimate zero and corrections of magnitude at most $r$ at every level, the final estimated displacement has magnitude at most $r(2^L-1)$ full-resolution pixels.
:::

:::proof
Unroll the recurrence to obtain $e_0=\delta_0+2\delta_1+\cdots+2^{L-1}\delta_{L-1}$. Taking absolute values and bounding each correction yields $r(1+2+\cdots+2^{L-1})$. Doubling the sum and subtracting the original leaves $2^L-1$. The bound is attainable in the arithmetic model by taking every correction to be positive $r$.
:::

## Inspect the search at every level

The lab deliberately isolates the coordinate arithmetic. At each level it knows the true scaled shift and picks the integer inside the blue interval closest to that target. It rounds half-integers towards the larger integer. If the desired integer lies outside the interval, the nearest endpoint becomes the estimate. The orange ring represents the unrounded position. This ideal choice separates limits imposed by the search window from failures of image matching.

:::widget pyramid
title: Coarse-to-fine alignment
shift: 13
levels: 3
radius: 2
caption: Set true motion to thirteen, levels to three and radius to two. Read the three estimates from top to bottom. Identify the first level at which the continuous target lies inside the search interval. Then increase true motion to fifteen. Finally add a fourth level and check whether the extra reach is needed at the last level.
:::

:::example Thirteen pixels in three searches
Follow the initial settings through the pyramid. Can the finest level succeed if the coarsest target is already outside its search window?
:::solution
At quarter scale the target is 3.25. The first interval runs from −2 to two and the estimate stops at two. At half scale the start is four, the target 6.5 and the maximum available six. At full resolution the start is twelve and interval ten through fourteen contains thirteen. The final residual vanishes despite both earlier limits.
:::
:::

:::example One pixel beyond reach
Keep three levels and radius two. What happens to motion fifteen?
:::solution
The largest possible estimates are two, six and fourteen. Each is selected at its level because the target lies beyond the upper endpoint. The final estimate misses by one pixel. The bound $2(2^3-1)=14$ predicts this failure without examining image content.
:::
:::

:::example A wrong coarse match
Suppose the true shift is thirteen but a repeated stripe produces estimate one at quarter scale. Can the last two searches with radius two repair it?
:::solution
The next level starts at two and can reach four. The finest level then starts at eight and can reach ten. Even the best remaining corrections leave at least three pixels of error. A wrong early decision is magnified as the estimate moves through the pyramid.
:::
:::

In an image implementation, first compare smoothed versions of the two frames at the coarsest usable scale. Warp the second image by the current prediction before estimating its residual. Interpolate a spatially varying flow field when moving to the next finer grid and multiply the displacement values by two. These are distinct operations. Resizing the flow array alone changes where vectors are stored but leaves their length in the wrong pixel units.

:::warning Additional levels can remove the feature
A two-pixel dot may disappear after repeated smoothing and subsampling. Fine textures can merge into a broad repeated pattern and neighbouring motions can mix at a boundary. The reach formula is a limit on the chosen search schedule. It cannot guarantee that real image evidence favours a correct candidate, or describe a solver taking several updates at each level.
:::

:::history Pyramidal registration in practice
Jean-Yves Bouguet's [implementation note](https://graphics.stanford.edu/courses/cs448a-00-fall/bouget00.pdf) describes a pyramidal Lucas–Kanade method, including how estimates propagate from coarse images into finer ones.
:::

:::quiz
A two-pixel estimate at half resolution becomes what starting value at full resolution?
- [x] Four pixels
- [ ] Two pixels
- [ ] One pixel
:::solution
The same physical shift occupies twice as many pixels along each doubled dimension.
:::
:::

## Where this leads

Use a predictive model to combine successive measurements in [[motion/tracking]].

:::summary
- Suppress fine detail before reducing sample density.
- Scale displacement values as well as their grid.
- Search reach is a necessary condition for this schedule to recover a shift.
:::

## Exercises

:::exercise {level=1 check="4"}
A shift of 16 pixels appears how large at quarter resolution?
:::solution
Divide by four to obtain four pixels.
:::
:::

:::exercise {level=1 check="15"}
Find reach with four levels and radius one.
:::solution
The geometric sum is $1+2+4+8=15$.
:::
:::

:::exercise {level=1 check="8"}
The coarse estimate is three and next correction two. Find the refined estimate.
:::solution
Double three and add two to get eight.
:::
:::

:::exercise {level=2}
With one level and radius three, what residual remains for shift nine?
:::solution
The best available estimate is three, so the residual is six.
:::
:::

:::exercise {level=2}
Why is smoothing used before decimation?
:::solution
High frequencies beyond the coarser sampling limit can fold into misleading low-frequency patterns. Smoothing attenuates those components.
:::
:::

:::exercise {level=2}
Compute the lab estimates for shift five, three levels and radius two.
:::solution
The targets are 1.25, 2.5 and five. Starting at zero, two and six gives estimates one, three and five under the tie rule.
:::
:::

:::exercise {level=3}
What minimum number of levels permits a 25-pixel shift with radius two in this arithmetic model?
:::hint
Compare consecutive powers of two with the required reach.
:::
:::solution
Require $2(2^L-1)\ge25$, so $2^L\ge13.5$. Three levels reach fourteen and four reach thirty. Four is the minimum, and the ideal estimates are two, six, thirteen and 25.
:::
:::

:::exercise {level=3}
If a fixed estimate $a$ is obtained at level $j$, bound all possible final estimates with the same remaining radius $r$.
:::hint
Separate the inherited contribution from the unchosen corrections.
:::
:::solution
The inherited estimate becomes $2^j a$ at full resolution. Remaining corrections contribute at most $r(1+\cdots+2^{j-1})=r(2^j-1)$ in either direction. Subtract and add this amount to the inherited value.
:::
:::

A photograph of a test target contains a smooth disc beside a panel of fine vertical stripes. You want to reduce small fluctuations without changing a broad grey background. A square average gives every neighbour in its window the same weight. A Gaussian gives nearby samples more influence and makes that influence decrease smoothly with distance. There is also a way to evaluate a large Gaussian filter without visiting the whole square for every output.

## From a bell to a finite row

:::definition Sampled Gaussian kernel
For a width parameter $\sigma>0$ in pixels and an integer radius $r$, assign preliminary weights $g_j=\exp(-j^2/(2\sigma^2))$ for $-r\le j\le r$. The **normalised weights** are $k_j=g_j/\sum_{i=-r}^r g_i$. Their sum is one and reflection about zero leaves the array unchanged.
:::

Two choices have entered the calculation. The parameter controls how rapidly the bell falls, while the radius decides where it stops. Normalise after choosing the support. Otherwise the missing tails reduce the contribution of a constant background, which can make repeated filtering produce an unexpected drift in brightness.

:::example A three-tap Gaussian
Use $\sigma=1$ and radius one. Find the weights to three decimal places and evaluate the centre of the row $(0,100,0)$.
:::solution
The unnormalised side values are $e^{-1/2}\approx0.60653$. Divide $(0.60653,1,0.60653)$ by 2.21306 to get about $(0.274,0.452,0.274)$. The central impulse therefore contributes about 45.19 before rounding.
:::
:::

:::definition Effective width
Treat the normalised one-dimensional weights as a distribution on offsets. Its mean is zero by symmetry. The **effective width** is its standard deviation $\sigma_{\rm eff}=\sqrt{\sum_j j^2 k_j}$. Sampling on a grid and discarding tails can both change this value relative to the requested width.
:::

:::example A narrow support
How wide is the preceding three-tap kernel according to its actual weights?
:::solution
Only the two side samples have nonzero squared distance, so the variance is about $2(0.274)=0.548$. The standard deviation is about 0.740 pixels. The specified value one describes the continuous bell used to generate the coefficients.
:::
:::

## Two directions, one result

:::theorem Separability on a rectangular support
The two-dimensional Gaussian formed from the same width on each axis, sampled on a square support and normalised there, has weights $K_{ij}=k_i k_j$. Its output can be obtained by filtering each row and then each column.
:::

:::proof
The exponent contains $-(i^2+j^2)/(2\sigma^2)$, so the preliminary weight is $g_i g_j$. Summing over the square gives $(\sum_i g_i)(\sum_j g_j)$ because both indices range independently. Division produces the stated product. Grouping the double sum $\sum_j k_j\sum_i k_i A[y+j,x+i]$ evaluates horizontal sums first. The result holds at boundaries with compatible extensions in both passes.
:::

:::example Nine taps on each axis
Count multiplications per output with a radius-four filter on a large image. Ignore the setup cost of constructing a kernel.
:::solution
The square contains $9^2=81$ weights. Filtering all rows takes nine products per pixel, as does filtering all columns. The total of 18 is smaller by a factor of 4.5. Actual runtime also depends on data movement and the temporary array.
:::
:::

:::widget gaussian
title: A separable Gaussian
sigma: 1.2
radius: 3
caption: Compare the original and filtered targets. The small square shows relative weights and the bars show the one-dimensional kernel. Set width to four pixels and hold it fixed. Move radius from one to eight. Read the effective width and the two operation counts. Which marks survive on the striped panel?
:::

The lab repeats boundary samples and keeps floating-point values between passes. A practical verification is to place a single bright impulse well inside a black array. The nonzero outputs reproduce the kernel up to the impulse amplitude. A second test with a constant input checks normalisation and the boundary rule. These tests catch different mistakes, so run both before comparing natural photographs.

:::example A separable binomial approximation
Use $(1,2,1)/4$ on both axes. What output appears at the centre of a dark patch containing one central impulse of 160?
:::solution
The horizontal pass leaves 80 at the centre. The vertical pass multiplies by one half again to leave 40. The two-dimensional central weight is $1/4$. Each diagonal neighbour receives $160/16=10$.
:::
:::

:::warning A circular cutoff changes the algebra
A rule retaining only offsets inside a disc couples the coordinates. Near the top row, fewer horizontal offsets survive than at the centre. The normalising sum need no longer factor and two fixed one-dimensional passes generally implement a different filter. Rounding the intermediate image to bytes can also spoil exact agreement.
:::

:::history Scale-space filtering (1983)
Witkin described following features across progressively smoothed versions of a signal. The effective width gives a way to record the scale actually achieved by a finite numerical kernel.
:::

:::quiz
What happens as $\sigma$ becomes very large at a fixed radius of two?
- [ ] Only the centre survives
- [ ] The support grows without bound
- [x] The five row weights approach equal values
:::solution
Every exponent approaches zero, so the preliminary weights approach one before normalisation.
:::
:::

## Where this leads

Investigate the opposite problem of isolated extremes in [[filters/median]], then revisit scale in [[features/scale]].

:::summary
- Width controls decay while radius fixes support.
- Normalise the actual finite kernel.
- Separable passes reduce the multiplication count from square to linear in the side length.
:::

## Exercises

:::exercise {level=1 check="7"}
Find the number of taps for radius three.
:::solution
There are $2(3)+1=7$ offsets.
:::
:::

:::exercise {level=1 check="14"}
How many products per output do two seven-tap passes use?
:::solution
Each pass uses seven, giving 14 in all.
:::
:::

:::exercise {level=1 check="0.25"}
A separable square kernel has central row and column factors both equal to 0.5. Give its centre weight.
:::solution
Their product is $0.5^2=0.25$.
:::
:::

:::exercise {level=2}
Compute the effective variance of the row $(1,2,1)/4$.
:::solution
Only the outer positions contribute. The second moment is $1/4+1/4=1/2$ pixel squared.
:::
:::

:::exercise {level=2}
What does a normalised Gaussian return on a constant value of 71 with repeated boundaries?
:::solution
Each window contains only 71. Multiplication by a unit weight sum preserves 71 everywhere.
:::
:::

:::exercise {level=2}
A separable implementation returns smaller values than the direct computation only at image corners. What would you inspect first?
:::solution
Compare padding in both directions and whether the second pass extends the intermediate result consistently. A test with constant nonzero input exposes zero padding immediately.
:::
:::

:::exercise {level=3}
Show why a radius-one normalised sampled Gaussian can never attain effective width one.
:::hint
Bound the second moment using the available offsets.
:::
:::solution
The centre has positive weight and the side weights sum to less than one. The second moment equals that side sum because the only squared offsets are zero and one. Its square root is therefore below one.
:::
:::

:::exercise {level=3}
Derive the variance of two consecutive normalised symmetric one-dimensional blurs far from boundaries.
:::hint
Treat convolution as the distribution of a sum of independent offsets.
:::
:::solution
Regard the offsets as independent random variables $I,J$ with the two kernels as probability masses. The composite offset is $I+J$. Its mean is zero. In the second moment the cross term $2E[I]E[J]$ vanishes, leaving the sum of the two variances.
:::
:::

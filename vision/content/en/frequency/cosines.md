A block of sixty-four sky pixels might contain almost the same grey in every cell. Another block of the same size contains the boundary between a roof and the sky. Storing one constant could describe the first block quite well and fail badly on the second. A cosine transform gives both blocks the same vocabulary of patterns. Quantisation then determines which of those patterns survive.

## A basis for eight samples

:::definition Orthonormal DCT-II
For indices $j,k=0,\ldots,7$, let $T_{0j}=1/\sqrt8$ and $T_{kj}=\tfrac12\cos(\pi(2j+1)k/16)$ for $k>0$. These eight rows form an orthonormal basis. The **discrete cosine transform** of a column $x$ is $Tx$. Its inverse is $T^\mathsf{T}$.
:::

Each row samples a cosine at the centres of eight intervals. The constant first row measures the common level. Later rows change sign more often. Unlike the complex exponentials used for a periodic DFT, these cosines correspond to an even extension across the boundary half a sample beyond either end. This can avoid a large artificial jump between the first and last samples of a smooth ramp.

:::definition Block transform and DC coefficient
Subtract 128 from every byte in an eight-by-eight block to obtain a signed array $A$. Apply the same transform along each dimension to obtain $C=TAT^\mathsf{T}$. The **DC coefficient** $C_{00}$ is the projection onto a constant block. The other 63 coefficients describe variation along one or both axes.
:::

:::example A constant sky
A block contains 64 copies of byte 140. What is its transform after level shifting?
:::solution
The shifted value is 12. Each term contributing to DC is multiplied by $1/\sqrt8$ twice. Thus $C_{00}=64(12)/8=96$. Every other basis has at least one direction orthogonal to a constant, so its coefficient vanishes.
:::
:::

:::theorem Transform error and pixel error
With the stated orthonormal convention, the sum of squared coefficient errors equals the sum of squared reconstruction errors before pixel clipping and rounding. In particular, if only one coefficient changes by $d$, the block root mean squared error is $\lvert d\rvert/8$.
:::

:::proof
For an error vector $v$, the squared length after an inverse pass is $(T^\mathsf{T}v)^\mathsf{T}(T^\mathsf{T}v)=v^\mathsf{T}TT^\mathsf{T}v=v^\mathsf{T}v$. Each inverse pass preserves the total squared length by applying this identity to all columns or all rows. The second pass therefore preserves the same total. Divide $d^2$ by 64 pixels and take a square root for the special case.
:::

## Deciding what to keep

The lab visits coefficients along alternating diagonals of increasing row-plus-column index, starting at DC. It keeps a chosen prefix of that scan and sets later entries to zero. For each retained coefficient it stores a rounded multiple of one common step $q$. Equivalently, encode the integer $\operatorname{round}(C_{uv}/q)$ and multiply it by $q$ at reconstruction. At exact halves the simulation rounds towards positive infinity.

:::example An eligible coefficient can vanish
With step 24, which of $(51,-32,11,-10)$ survive if all four positions are visited?
:::solution
The quantised integer indices are $(2,-1,0,0)$. The reconstructed coefficients are $(48,-24,0,0)$. Two visited coefficients have become zero, so the count of nonzero values is smaller than the scan length.
:::
:::

:::widget cosines
title: Block cosine coding
step: 24
keep: 12
caption: The central panel distinguishes positive and negative retained coefficients with warm and cool colours. Set the kept count to one and predict the uniform grey from the quantised DC. Then raise it to 64 while keeping step 24. Finally reduce the step to one and inspect the byte error.
:::

:::example Decoding a DC-only block
The lab’s quantised DC is −96. What byte should appear everywhere when it alone is retained?
:::solution
The constant basis contributes $-96/8=-12$ to each shifted pixel. Adding back 128 gives 116. A single coefficient recovers the approximate block average and loses the diagonal boundary completely.
:::
:::

:::example A budget for two errors
Dropping two coefficients creates errors of 24 and −32, with every other coefficient exact. Estimate pixel RMSE before clipping.
:::solution
The squared error sum is $24^2+32^2=1600$. Its mean over the block is 25 and the root mean square is 5. The signs do not cancel because the basis patterns are orthogonal.
:::
:::

:::warning Counting coefficients is different from counting bits
A real encoder may use frequency-dependent quantisation tables, predict DC from neighbouring blocks and code runs of zeros. The position and magnitude of each retained term affect the bit count. The lab measures reconstruction error and nonzero count in one greyscale block. It omits entropy coding, colour conversion and interactions between block boundaries.
:::

:::history The discrete cosine transform (1974)
Ahmed, Natarajan and Rao described the discrete cosine transform and studied its ability to concentrate signal energy. The later [T.81 specification](https://www.itu.int/rec/T-REC-T.81/en) describes how block transforms and quantisation enter a complete still-image coding process.
:::

:::quiz
Which step irreversibly merges two distinct coefficients in this model?
- [x] Quantisation to the same multiple
- [ ] Subtracting 128 in signed arithmetic
- [ ] An exact orthonormal transform
:::solution
Two coefficients falling in one quantisation cell decode to the same representative.
:::
:::

## Where this leads

Contrast a fixed transform with a learned spatial filter in [[networks/conv-layer]].

:::summary
- The DC coefficient is eight times the shifted block mean.
- Orthonormal transforms preserve squared error before rounding.
- Quantisation and scan truncation can remove different terms.
:::

## Exercises

:::exercise {level=1 check="64"}
How many coefficients does the full eight-by-eight transform contain?
:::solution
One per basis pattern gives $8(8)=64$.
:::
:::

:::exercise {level=1 check="0"}
A constant byte block has value 128. Give the shifted DC coefficient.
:::solution
Subtracting 128 leaves zeros, so DC is zero.
:::
:::

:::exercise {level=1 check="3"}
One coefficient is changed by 24. Find the unrounded pixel RMSE.
:::solution
The result is $24/8=3$.
:::
:::

:::exercise {level=2}
With step 10, find the stored integer and decoded coefficient for −26.
:::solution
The nearest integer to −2.6 is −3. Reconstruction multiplies by ten to give −30.
:::
:::

:::exercise {level=2}
A block mean is 133. What DC should be measured before quantisation?
:::solution
Subtract 128 and multiply the remaining five by eight, giving 40.
:::
:::

:::exercise {level=2}
What kind of pattern is represented by a coefficient with vertical index zero and positive horizontal index?
:::solution
The vertical basis is constant. Each row repeats a horizontal cosine, producing vertical bands.
:::
:::

:::exercise {level=3}
If all 64 coefficients are quantised with step $q$ and none truncated, bound the unrounded pixel RMSE.
:::hint
Apply the scalar half-step bound and the transform identity.
:::
:::solution
Every coefficient error has magnitude at most $q/2$. The squared sum is at most $64(q/2)^2$. Preservation of squared error gives pixel RMSE at most $q/2$ before storage.
:::
:::

:::exercise {level=3}
Without quantisation, suppose exactly six coefficients may be retained. Which choice minimises squared reconstruction error?
:::hint
Compare two choices differing in a single exchanged term.
:::
:::solution
The error is the sum of squares of the discarded coefficients. Keeping the six largest magnitudes minimises it. Exchanging a smaller kept coefficient for a larger discarded one strictly lowers the error unless their magnitudes tie.
:::
:::

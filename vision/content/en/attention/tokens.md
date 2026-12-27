Divide a photograph of a tiled floor into square pieces and lay the pieces along a row. A sequence model can now read them, provided we specify how every square becomes a vector and how the model learns where the square came from. A surprisingly consequential choice occurs before the first attention calculation. Doubling the side of each square quarters the sequence length and can reduce the number of pairwise scores by a factor of sixteen.

## A fixed order inside and between patches

:::definition Patch token
Divide an $H$ by $W$ image with $C$ channels into non-overlapping square patches of side $P$, assuming both spatial dimensions are divisible by $P$. Each patch contains $P^2C$ scalar entries. Flatten them in an agreed order and apply a shared linear projection with bias to obtain a vector of length $D$. This vector represents one image **token**.
:::

:::definition Row-major ordering
Number patch rows and columns from zero. With $n_x=W/P$ patch columns, patch $(i,j)$ at column $i$, row $j$ receives sequence index $t=jn_x+i$. To invert this mapping take the remainder of $t$ divided by $n_x$ for the column and the integer quotient for the row. A network also needs a convention for the channel order inside each patch.
:::

:::example The first four samples
A single-channel two by two patch has top row $(3,8)$ and lower row $(5,1)$. Flatten it in row-major order and project with weights $(1,0,-1,0)$ and bias two.
:::solution
The vector is $(3,8,5,1)$ and the projected scalar is $3-5+2=0$. Flattening by columns would give $(3,5,8,1)$ and the same stored weights would yield −3. Input layout is therefore part of the definition of a learned projection.
:::
:::

:::theorem Dense pair count
The sequence has $N=HW/P^2$ patch tokens. One dense attention head comparing every query token to every key token computes $N^2=(HW)^2/P^4$ scalar scores, including self-pairs. This count excludes extra special tokens.
:::

:::proof
There are $H/P$ patch rows and $W/P$ columns. Multiplying gives $N$. Each of $N$ queries has $N$ potential keys, so count ordered pairs, including both directions for two different patches. Doubling $P$ divides $N$ by four when divisibility still holds. Squaring this new token count divides the score count by sixteen.
:::

## Follow a patch through the grid

:::widget tokens
title: Image patches as tokens
power: 2
patch: 2
caption: The source image is 64 by 64 with one channel. The first slider sets the base-two logarithm of patch side, so values one through four mean sides two, four, eight and sixteen. The second slider visits the first sixteen tokens. Compare the orange square, its enlargement and the strip of entries flattened row by row. Try token 15 at every side length.
:::

:::example Locate the selected token
At patch side four and token index two, find the source coordinates and the number of samples in the flattened patch.
:::solution
There are sixteen patch columns. Index two lies at patch column two and row zero. It contains source columns eight through eleven and rows zero through three, giving sixteen entries. The displayed mean near 33.66 summarises this particular patch. The full row of sixteen entries contains more information than that mean.
:::
:::

:::example A change in token budget
Compare patch sides four and sixteen on the same lab image. What changes in the total number of flattened entries?
:::solution
Side four gives 256 tokens, each with sixteen entries, and 65536 scores per head. Side sixteen gives sixteen tokens, each with 256 entries, and 256 scores. Both arrangements contain exactly 4096 raw entries. Rearrangement itself preserves all the image samples. The later projection determines which combinations can survive.
:::
:::

:::example Projection parameters and storage
An RGB image of size 224 by 224 uses patch side sixteen and embedding dimension 384. Count tokens, projection parameters with bias and entries in one attention score matrix.
:::solution
The grid is fourteen by fourteen, giving 196 tokens. Each raw patch has $16^2(3)=768$ entries. The shared projection contains $768(384)+384=295296$ parameters. A score matrix has $196^2=38416$ entries. Appending one extra classification token would increase that matrix to $197^2=38809$ entries.
:::
:::

The shared patch projection can be implemented by the layer from [[networks/conv-layer]] with kernel size $P$ by $P$, stride $P$ and $D$ output channels. Each filter's flattened weights become one row of the embedding projection. This equivalence gives a useful test for two implementations. Copy the weights, disable padding, feed a ramp with distinct channel values and compare every token after matching the output order. A mismatch often points to how the channel and spatial axes were flattened.

A large patch can contain a small mark whose location matters. If a projection collapses the patch to its mean, translating the mark within that square leaves the token unchanged as long as its total intensity stays constant. More projection channels can encode direction, texture or position within a patch. Separate position information is still useful for distinguishing otherwise identical patches in different parts of the image.

:::warning Pair count is only part of the cost
Dense attention also computes projected queries, keys and values, combines values and often applies a further feature transformation. Some implementations avoid storing the whole score matrix at once. The lab counts mathematical score entries for one head. It cannot predict actual memory traffic, runtime or accuracy, and it assumes tile boundaries align exactly with the image edges.
:::

:::history Patches as a sequence (2020)
The Vision Transformer preprint described feeding a sequence of projected image patches to a Transformer encoder for classification. The patch sequence gives the encoder a regular input structure while keeping the initial projection local to each square.
:::

:::quiz
If patch side doubles while image dimensions stay fixed and divisible, what fraction of the original dense scores remains?
- [ ] One half
- [x] One sixteenth
- [ ] One quarter
:::solution
The token count falls by four and the pair count by sixteen.
:::
:::

## Where this leads

Compute a single row of attention in [[attention/attention-map]].

:::summary
- Fix the order of spatial and channel entries.
- A shared projection turns each raw patch into a token.
- Dense pair counts grow quadratically with sequence length.
:::

## Exercises

:::exercise {level=1 check="64"}
Find the number of patches for a 64 by 64 image at side eight.
:::solution
Eight rows times eight columns gives 64.
:::
:::

:::exercise {level=1 check="48"}
Find the raw vector length for an RGB patch of side four.
:::solution
There are sixteen pixels with three channels each, giving 48.
:::
:::

:::exercise {level=1 check="256"}
How many scores for sixteen query and sixteen key tokens?
:::solution
The ordered pairs number $16^2=256$.
:::
:::

:::exercise {level=2}
At side sixteen in the lab where is token 15?
:::solution
With four patch columns the quotient and remainder of fifteen by four are both three. It is the bottom-right square.
:::
:::

:::exercise {level=2}
What happens to the dense score count if both image dimensions double at fixed patch side?
:::solution
The number of patches quadruples. Squaring gives sixteen times as many scores.
:::
:::

:::exercise {level=2}
Can a mean distinguish patches $(1,3)$ and $(2,2)$?
:::solution
Both means are two. A difference projection with weights $(1,-1)$ separates them, yielding −2 and zero.
:::
:::

:::exercise {level=3}
Show that the number of multiply operations for all patch projections is independent of $P$ at fixed $H,W,C,D$ under the stated assumptions.
:::hint
Multiply operations per patch by patch count.
:::
:::solution
Each of $HW/P^2$ patches uses $P^2CD$ multiplications in a direct dense projection. Their product is $HWCD$. The number of stored projection parameters still grows with the patch area.
:::
:::

:::exercise {level=3}
An image has dimensions 65 by 63 and patch side eight. If padding is only at the bottom and right, how many new cells and tokens are needed?
:::hint
Round each dimension to its next multiple of eight.
:::
:::solution
Round up to 72 by 64. The added area is $4608-4095=513$ cells. The patch grid is nine by eight, giving 72 tokens. Record the padding extent before mapping predictions back to the original image.
:::
:::

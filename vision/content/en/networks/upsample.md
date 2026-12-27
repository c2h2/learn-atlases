A network has reduced an image to a coarse five by five activation map. Its next task is to place predictions back on a finer spatial grid. Suppose every coarse value is one and every learned weight is temporarily set to one. We might expect a flat fine image. A repeating pattern of bright and dark cells can appear even in this deliberately uniform test. The pattern records how often the reconstruction windows overlap.

## Scatter a contribution from each input

:::definition Transposed convolution
Represent a linear strided convolutional layer without bias as $y=Ax$. Its **transposed convolution** is the map $z\mapsto A^\mathsf{T}z$. For each coarse entry, distribute its value times the corresponding kernel weights to the fine positions used by that row of $A$. Add the contributions when two or more windows cover a common position.
:::

:::definition Overlap count
The **overlap count** at an output position is the number of input windows covering it, independent of their values. With a constant unit input and all-one kernel this count is exactly the output. With other weights, each position receives a weighted sum that can vary even if the count is constant.
:::

:::example A short matrix
A length-three all-one filter with stride two sums entries zero to two and two to four of a length-five row. Apply the transpose to coarse values $(2,3)$.
:::solution
The first row of $A$ is $(1,1,1,0,0)$ and the second $(0,0,1,1,1)$. The transpose action adds twice the first pattern to three times the second, producing $(2,2,5,3,3)$. The centre receives both contributions.
:::
:::

:::theorem Output length without cropping
With $n$ coarse sites, stride $s$, kernel width $k$, unit dilation, no padding and no output padding, the fine output length is $(n-1)s+k$.
:::

:::proof
The first contribution begins at index zero and occupies $k$ entries. Subsequent windows begin at $s,2s,\ldots,(n-1)s$. The last entry reached by the final window is $(n-1)s+k-1$. Counting the grid from zero adds one to that largest index, including any uncovered positions between windows.
:::

## Find the origin of a checkerboard

:::widget upsample
title: Upsampling and overlap
stride: 2
size: 3
gap: 1
caption: Turn off the highlighted centre input to make every coarse entry one. At stride two compare kernel widths two, three and four. Read the maximum overlap and number of uncovered positions, then inspect the central area separately from the borders. Switch the centre input back on. It increases from one to two, adding one kernel footprint to the uniform-input result.
:::

:::example Default coverage
Find the one-dimensional overlap pattern with five inputs, stride two and kernel width three. Extend it to the square case.
:::solution
The intervals begin at zero, two, four, six and eight. Counting their coverage gives $(1,1,2,1,2,1,2,1,2,1,1)$. The square output has side eleven. At each position the horizontal and vertical counts multiply. Some interior cells receive four contributions, neighbours receive two and others just one.
:::
:::

:::example One stronger input
At the same settings restore the central input to two. Why does the peak rise from four to five while the maximum overlap remains four?
:::solution
The central coarse site has indices $(2,2)$. Its window covers fine indices four through six in both dimensions. The extra unit adds one to every covered response, including positions previously receiving four. No new window was created, so the overlap counts remain unchanged.
:::
:::

:::example Holes between windows
Set stride to four and kernel width to two. How many fine sites have no input contribution at all?
:::solution
The output side is $4(4)+2=18$. Five disjoint windows of length two cover ten positions along each axis. Their square product covers 100 of 324 fine sites. The remaining 224 have zero overlap. Changing the weights cannot fill these locations in this layer alone.
:::
:::

Away from boundaries, an infinite regular sequence of windows separates output positions into phases according to their index modulo the stride. A length-four kernel at stride two includes two taps in each phase, whereas a length-three kernel has two in one phase and one in the other. Even when the counts agree, unequal sums of learned weights in the phases can make a constant input produce a periodic output. Inspect both the counts and the phase sums.

A useful comparison constructs a fine map by nearest or bilinear interpolation and then applies a unit-stride convolution. Try a constant field, a single impulse and a sloping ramp as inputs to both designs. The constant reveals periodic gain, the impulse shows alignment and support, and the ramp reveals shifts near boundaries. Keep the output geometry fixed across comparisons so that a change in image size cannot masquerade as a reconstruction improvement.

:::warning The transpose does not generally recover the input
A strided forward layer can discard many degrees of freedom. If two fine inputs produce identical coarse activations, applying the same transpose to those activations cannot recover both original images. The transpose is defined by an inner-product identity. Restoring missing detail requires additional evidence or learned assumptions about likely fine structure.
:::

:::history A characteristic reconstruction artefact
Odena, Dumoulin and Olah's 2016 article [Deconvolution and Checkerboard Artifacts](https://distill.pub/2016/deconv-checkerboard/) examines uneven overlap and compares ways to reduce visible periodic patterns in generated images.
:::

:::quiz
In the uniform-input experiment with unit kernel weights, what equals the output response?
- [ ] The stride alone
- [ ] The number of output pixels
- [x] The local overlap count
:::solution
Each covering window contributes exactly one unit.
:::
:::

## Where this leads

Interpret spatial predictions as object locations in [[detection/boxes]].

:::summary
- Transposition distributes and adds contributions.
- Stride and kernel shape determine spatial coverage.
- Check periodic gain and boundary alignment separately.
:::

## Exercises

:::exercise {level=1 check="11"}
Find the side length for five inputs, stride two and kernel width three.
:::solution
Compute $4(2)+3=11$.
:::
:::

:::exercise {level=1 check="4"}
At default settings find the largest overlap count.
:::solution
Two windows per axis combine into four contributions.
:::
:::

:::exercise {level=1 check="0"}
At stride two and kernel width two find the number of uncovered sites.
:::solution
Adjacent windows exactly meet, so no site is uncovered.
:::
:::

:::exercise {level=2}
In one dimension apply an all-one width-two transpose at stride two to $(1,4,2)$.
:::solution
The windows are disjoint and give $(1,1,4,4,2,2)$.
:::
:::

:::exercise {level=2}
Why might a stride-two width-four kernel still produce stripes on a constant input?
:::solution
Even and odd kernel taps can have different sums. Each phase then receives a different gain despite the same overlap count.
:::
:::

:::exercise {level=2}
Compare border and interior overlap for width four and stride two along one axis.
:::solution
The first two positions have one contributor, while interior positions can have two. The last two again have one.
:::
:::

:::exercise {level=3}
Prove that the sum of all output entries in the unpadded two-dimensional lab is $k^2$ times the sum of the inputs.
:::hint
Count contributions by their source.
:::
:::solution
Each input contributes its value at exactly $k^2$ sites. Summing output entries counts all these additions, regardless of overlap. Thus the total is $k^2\sum_{i,j}x_{ij}$. At default settings this is $9(26)=234$.
:::
:::

:::exercise {level=3}
Verify the transpose identity with the first matrix example, fine input $(1,2,3,4,5)$ and coarse vector $(2,3)$.
:::hint
Compute both inner products independently.
:::
:::solution
The forward sums are six and twelve, whose dot product with $(2,3)$ is 48. The fine input dotted with $(2,2,5,3,3)$ gives $2+4+15+12+15=48$. Thus $\langle Ax,z\rangle=\langle x,A^\mathsf{T}z\rangle$ here.
:::
:::

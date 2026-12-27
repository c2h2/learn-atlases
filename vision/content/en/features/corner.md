Place a small square window on a page of printed graph paper. In an empty cell you can move the window a little in any direction and the image barely changes. On a long vertical rule, a vertical movement still changes very little. At the intersection of two rules even a small displacement in either direction changes the patch. We can turn this experiment into a numerical test using the gradients inside the window.

## What moves when a patch shifts?

:::definition Local displacement cost
For a small displacement $d=(u,v)^\mathsf{T}$, define the **patch cost** $E(d)=\sum_p w_p[I(p+d)-I(p)]^2$ over sample positions $p$ inside a window. The nonnegative weights $w_p$ may favour points near the centre. The neighbouring image is sampled by interpolation when the displacement is fractional.
:::

:::definition Structure tensor
Write $g_p=(I_x(p),I_y(p))^\mathsf{T}$. The **structure tensor** is the weighted sum $M=\sum_p w_p g_p g_p^\mathsf{T}$. It is a symmetric two-by-two matrix. Each gradient contributes its squared horizontal and vertical components to the diagonal and its component product to the off-diagonal.
:::

$$
M=\begin{bmatrix}\sum w I_x^2&\sum w I_xI_y\\\sum w I_xI_y&\sum w I_y^2\end{bmatrix}.
$$

:::theorem The weakest direction of change
To first order in the intensity differences, $E(d)\approx d^\mathsf{T}Md$. The minimum of this quadratic expression over unit directions is the smaller eigenvalue of $M$.
:::

:::proof
Linearise each difference as $g_p^\mathsf{T}d$. Squaring gives $d^\mathsf{T}g_pg_p^\mathsf{T}d$. Summing with the weights yields the quadratic form. In orthonormal eigenvector coordinates a unit direction has components $(\cos\theta,\sin\theta)$. The expression becomes $\lambda_1\cos^2\theta+\lambda_2\sin^2\theta$, a weighted mean of the eigenvalues. It reaches the smaller one by pointing along its eigenvector.
:::

:::example Two opposite gradients
An image patch has two equally weighted gradient samples $(4,0)$ and $(-4,0)$ with weights one. Does the evidence cancel?
:::solution
Each contributes 16 to the horizontal diagonal. Their sum is $\operatorname{diag}(32,0)$. The ordinary vector sum would vanish. The matrix records a strong horizontal change and a zero vertical one because it accumulates squared projections.
:::
:::

:::example A slanted edge
One gradient is $(3,4)$ and has unit weight. Both diagonal entries are positive. Is the patch constrained in both directions?
:::solution
The entries are 9 and 16 with off-diagonal 12. The determinant is $9(16)-12^2=0$. The vector $(-4,3)$ has zero projection onto the gradient. One eigenvalue vanishes and the other equals the trace, 25.
:::
:::

## From two eigenvalues to one score

:::definition Harris response
The **Harris score** is $R=\det M-k(\operatorname{tr} M)^2$ for a chosen positive constant $k$. The determinant rewards two nonzero eigenvalues, while the trace penalty makes an extremely unequal pair less attractive. The magnitude also depends on intensity units, window weights and derivative scale.
:::

:::widget corner
title: The structure tensor
gx: 8
gy: 6
k: 0.05
caption: The left patch illustrates two crossing steps. The lab uses one gradient from each, $(g_x,0)$ and $(0,g_y)$, both with weight one. The polar curve plots the quadratic cost for a unit displacement in each direction. Set vertical strength to zero. Which displacement becomes invisible? Restore it and match both strengths.
:::

:::example The default response
Compute the two eigenvalues and $R$ at $g_x=8,g_y=6,k=0.05$.
:::solution
The matrix is diagonal with entries 64 and 36. The determinant is 2304 and the trace is 100. Thus $R=2304-0.05(100)^2=1804$. The least sensitive unit direction costs 36 in the model.
:::
:::

:::example Weak support on the second axis
Keep $g_x=8$ and reduce $g_y$ to one. Does a nonzero second eigenvalue guarantee a positive Harris score?
:::solution
The eigenvalues are 64 and one. With the same $k$, $R=64-0.05(65)^2=-147.25$. The score rejects this highly unequal pair even though both axes carry some information.
:::
:::

In a full detector the matrix is accumulated at many window centres. A corner can produce a cluster of large responses. Threshold the scores and retain local maxima in a neighbourhood appropriate to the scale of the expected features. To compare two images taken under different lighting, remember that doubling all image intensities doubles gradients, quadruples matrix entries and multiplies the score by sixteen.

A useful numerical check starts with a non-diagonal matrix. Take diagonal entries 13 and 13 with both cross terms equal to 12. Projection along the unit direction parallel to $(1,1)$ gives a cost of 25. The perpendicular direction parallel to $(1,-1)$ costs only one. The matching diagonal entries might suggest balance if the cross terms were ignored. Inspecting the complete matrix reveals strong preference for one orientation. The polar curve in the lab would rotate if these off-diagonal terms were added to its model.

The larger and smaller costs differ by a factor of twenty-five in this example.

:::warning Local distinctiveness has a limited range
Many intersections on identical graph paper have almost the same neighbourhood. Each can constrain a small displacement in two directions, yet a search across a large area can confuse different intersections. A good response also depends on the chosen window containing enough samples from both sides. Use separate checks for repeatability and ambiguity during matching.
:::

:::history A corner and edge detector (1988)
Harris and Stephens used a matrix of local image derivatives to distinguish corner-like and edge-like regions. The same local matrix appears in small-motion estimation, where a weak direction makes a linear system sensitive to noise.
:::

:::quiz
Which eigenvalue pair best constrains an arbitrary small displacement if the criterion is the weakest direction?
- [ ] $(100,0)$
- [ ] $(80,2)$
- [x] $(35,31)$
:::solution
The third pair has the largest minimum eigenvalue, 31.
:::
:::

## Where this leads

Reuse the matrix in [[motion/lucas-kanade]] or choose a feature size in [[features/scale]].

:::summary
- Summing outer products retains opposing gradients.
- The smaller eigenvalue measures the least constrained direction.
- The Harris score depends on contrast as well as orientation diversity.
:::

## Exercises

:::exercise {level=1 check="25"}
Find the trace of a matrix with eigenvalues 9 and 16.
:::solution
Add them to obtain 25.
:::
:::

:::exercise {level=1 check="144"}
Find its determinant.
:::solution
Multiply $9(16)=144$.
:::
:::

:::exercise {level=1 check="0"}
A patch has constant intensity. Give its weakest directional cost.
:::solution
All gradients vanish, so the minimum cost is zero.
:::
:::

:::exercise {level=2}
One gradient is $(2,-3)$. Give its outer product.
:::solution
The diagonal entries are 4 and 9, while both off-diagonal entries are −6.
:::
:::

:::exercise {level=2}
Find the Harris score for eigenvalues 10 and 10 at $k=0.05$.
:::solution
It is $100-0.05(20)^2=80$.
:::
:::

:::exercise {level=2}
Explain why a global brightness offset has no effect under the stated gradient model.
:::solution
A constant offset disappears in each derivative, so the outer products and their weighted sum stay fixed.
:::
:::

:::exercise {level=3}
At fixed trace $S$ show which nonnegative eigenvalue pair maximises the Harris response.
:::hint
Complete the square in the determinant.
:::
:::solution
The trace penalty stays constant. The product $\lambda(S-\lambda)=S^2/4-(\lambda-S/2)^2$ is largest at $\lambda=S/2$. Equal eigenvalues therefore maximise the response.
:::
:::

:::exercise {level=3}
Show that rotating every gradient by the same orthogonal matrix $Q$ preserves the Harris response when the weights stay fixed.
:::hint
Factor the common rotation out of the weighted sum.
:::
:::solution
The new tensor is $\sum w(Qg)(Qg)^\mathsf{T}=QMQ^\mathsf{T}$. Because $Q^\mathsf{T}=Q^{-1}$ this is a similarity transformation. It preserves eigenvalues, hence determinant, trace and score. Discrete image resampling can introduce additional changes.
:::
:::

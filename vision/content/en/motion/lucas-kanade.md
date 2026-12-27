Draw a small square around the corner of a moving card. One edge supplies information about horizontal motion and the other about vertical motion. Move the square along a straight edge and the second piece of evidence disappears. A local flow estimator exploits precisely this difference. It assumes neighbouring samples share a motion, measures how well their gradient equations agree, and uses the spread of their directions to decide whether the answer is trustworthy.

## Stack the local equations

:::definition Patch motion model
Within a small **patch** suppose every valid sample has the same unknown velocity $w=(u,v)^\mathsf{T}$. For sample $i$, the brightness constraint gives the row equation $g_i^\mathsf{T}w=b_i$, where $g_i=(I_{x,i},I_{y,i})^\mathsf{T}$ and $b_i=-I_{t,i}$. Stack the transposed gradients in a matrix $G$ and the readings in a vector $b$. A two-component solution may have to accommodate dozens of noisy equations.
:::

:::definition Structure tensor of a patch
The two by two matrix $M=G^\mathsf{T}G=\sum_i g_i g_i^\mathsf{T}$ summarises spatial gradient strength by direction. A small eigenvalue identifies a direction of weak constraint. Both eigenvalues large indicate substantial variation along two independent directions. This is the same matrix used to reason about the quality of a corner in [[features/corner]].
:::

:::theorem Normal equations for local least squares
A velocity minimising $\lVert Gw-b\rVert^2$ satisfies $G^\mathsf{T}Gw=G^\mathsf{T}b$. It is unique if the gradient rows span the plane.
:::

:::proof
Expand the squared norm into $w^\mathsf{T}Mw-2w^\mathsf{T}G^\mathsf{T}b+b^\mathsf{T}b$. Its derivative with respect to $w$ is $2Mw-2G^\mathsf{T}b$. Setting it to zero gives the equations. For any nonzero direction $h$, $h^\mathsf{T}Mh=\lVert Gh\rVert^2$ is positive exactly when no such direction is perpendicular to every row. Full column rank therefore gives a strictly convex objective with a unique minimum.
:::

:::example One reading per axis
Two exact gradient rows are $(2,0)$ and $(0,3)$, with readings four and −3. Find the velocity and the tensor.
:::solution
The equations give $2u=4$ and $3v=-3$, so $w=(2,-1)^\mathsf{T}$. The tensor is diagonal with entries four and nine. Both directions are constrained. Increasing only the first gradient would improve the strength of the horizontal constraint alone.
:::
:::

## Two lines approaching parallel

The lab uses two unit gradient rows, $(1,0)$ and $(\cos\theta,\sin\theta)$. The true motion is $(1,1)$ and only the second reading contains an added error $e$. Consequently $u=1$ and $\cos\theta\,u+\sin\theta\,v=\cos\theta+\sin\theta+e$. At any positive displayed angle, solving leaves $v=1+e/\sin\theta$. A tiny reading error can move the intersection a long distance along the first constraint.

:::widget lucas-kanade
title: A patch flow solve
angle: 45
error: 0.1
caption: Keep the second reading error at 0.1 and reduce the separation from 90 through 45 to five degrees. Read the error gain and the determinant beneath the plot. The velocity plot uses positive vertical velocity upwards and rescales as the intersection recedes. At zero separation try both zero and nonzero error.
:::

:::example Forty-five degrees
At 45 degrees and error 0.1, compute the estimated vertical velocity and determinant of $M$.
:::solution
Since $\sin45^\circ=\sqrt{2}/2$, the velocity is $1+0.1\sqrt{2}\approx1.141$. Here $\det G=\sin\theta$, so $\det M=(\det G)^2=0.5$. The fit exactly satisfies both measured equations despite being displaced from the true velocity.
:::
:::

:::example Five degrees
What does the same error do at five degrees? Can the residual of the two measured equations warn us here?
:::solution
The gain is $1/\sin5^\circ\approx11.47$. The vertical estimate is about 2.147, more than twice the true value. Both equations still intersect, giving zero fitting residual. The determinant about 0.0076 reveals a weakly constrained direction for these unit rows.
:::
:::

:::example An overdetermined patch
Three rows $(1,0),(0,1),(1,0)$ have readings one, two and three. What least-squares result combines all three?
:::solution
The tensor is diagonal with entries two and one. The right side is $(4,2)^\mathsf{T}$. Solve to obtain $(2,2)$. The horizontal readings disagree equally in opposite directions and their squared residuals sum to two. With known unequal noise levels one could weight the more reliable observations more heavily.
:::
:::

In an iterative registration procedure, sample the second image at the current predicted locations, form the remaining brightness differences, estimate a small correction and update the warp. Stop when the correction is small compared with a pixel or after a stated iteration limit. Check that the residual actually decreased and that enough samples remained inside both images. A small step can also occur when the patch contains almost no texture.

:::warning A corner can straddle two moving objects
The tensor describes available spatial evidence. It cannot certify that all samples share one physical motion. Near an independently moving boundary, well-spread gradients can support incompatible velocities. Inspect residual structure, try a smaller support and compare estimates across scales. For numerical work use a stable least-squares solver and monitor the smallest singular value. Explicitly inverting an ill-conditioned matrix can magnify numerical errors.
:::

:::history Iterative registration (1981)
Lucas and Kanade proposed iteratively aligning images using spatial intensity gradients, with an application to stereo vision. The two-row calculation isolates the conditioning of one local update within that iterative procedure.
:::

:::quiz
With two identical gradient rows and contradictory readings, what remains true?
- [ ] A unique exact solution exists
- [x] A least-squares solution leaves one direction free
- [ ] Both velocity components must vanish
:::solution
Only one projection of velocity enters the objective.
:::
:::

## Where this leads

Extend the capture range using [[motion/pyramid]].

:::summary
- Stack gradient equations only where a common motion makes sense.
- Independent directions support a unique local solution.
- Judge residual size together with conditioning.
:::

## Exercises

:::exercise {level=1 check="1"}
At separation 90 degrees find the error gain.
:::solution
The sine is one, giving unit gain.
:::
:::

:::exercise {level=1 check="0.25"}
At separation 30 degrees find the determinant of the lab tensor.
:::solution
The squared sine is $0.5^2=0.25$.
:::
:::

:::exercise {level=1 check="1.4"}
At 30 degrees and reading error 0.2, find $v$.
:::solution
Use $1+0.2/0.5=1.4$.
:::
:::

:::exercise {level=2}
Two readings of $u$ are two and six. Find the unweighted least-squares estimate.
:::solution
Their arithmetic mean is four. The derivative $2(u-2)+2(u-6)$ vanishes there.
:::
:::

:::exercise {level=2}
Do two opposite gradients constrain two independent directions?
:::solution
No. One row is a negative multiple of the other, so their span is one-dimensional.
:::
:::

:::exercise {level=2}
For zero angle and error 0.1, find the least-squares horizontal estimate and describe $v$.
:::solution
Average one and 1.1 to get 1.05. No term depends on $v$, so every vertical value minimises the objective at that horizontal estimate.
:::
:::

:::exercise {level=3}
Find the eigenvalues of the lab tensor for separations between zero and 90 degrees.
:::hint
Use the characteristic polynomial of a two by two matrix.
:::
:::solution
The trace is two and determinant $\sin^2\theta$. Solving $\lambda^2-2\lambda+\sin^2\theta=0$ gives $1\pm\cos\theta$. The smaller tends to zero as directions align.
:::
:::

:::exercise {level=3}
Derive the weighted solution for two horizontal readings $a,b$ with positive weights three and one.
:::hint
Differentiate the weighted sum of squared residuals.
:::
:::solution
Minimise $3(u-a)^2+(u-b)^2$. Differentiating yields $6(u-a)+2(u-b)=0$, so $u=(3a+b)/4$. This changes the relative influence of the readings without adding a vertical constraint.
:::
:::

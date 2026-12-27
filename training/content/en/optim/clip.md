A gradient has components three and four. A teammate proposes a limit of two and changes each component to two. The result looks smaller on both axes. Its length is still about 2.83, and it now points in a different direction. If the intended bound concerns the length of the complete update signal, which operation should be used?

We will compare two legitimate constraints, identify which one a training configuration describes and apply it at the right point in a multi-batch update. The diagram works with two coordinates. The same length calculation can cover millions of coordinates spread across several arrays.

## A circle and a square {#section-1}

::: definition Global norm clipping {#clip-1}
For a finite gradient vector $g$ and positive limit $R$, keep the original vector when its Euclidean norm is at most $R$. Otherwise multiply every coordinate by the same factor $R/\lVert g\rVert_2$. Treat the zero vector separately so no division by zero is evaluated.
:::

$$
\begin{gathered}C_R(g)=g\,\min\!\left(1,\frac{R}{\lVert g\rVert_2}\right)\;(g\ne0),\\[3pt] C_R(0)=0.\end{gathered}
$$

::: definition Component clipping {#clip-2}
Clamp each coordinate independently to the interval $[-R,R]$. In two dimensions the allowed region is a square. This bounds the maximum absolute coordinate, also known as the infinity norm. A point near a corner of that square lies outside the circle of radius $R$.
:::

::: example Trace both projections {#ex-clip-1}
With $g=(3,4)$ and $R=2$, what are the two outputs?
::: solution
The Euclidean length is five, giving a global multiplier of 0.4 and a clipped vector $(1.2,1.6)$. The component clamp returns $(2,2)$ of length $\sqrt8$. Compare the vertical-to-horizontal ratio. The first preserves $4/3$ and the second changes it to one.
:::
:::

::: example Find a misleadingly safe pair {#ex-clip-2}
Set both components to 1.5 at the same limit of two. Does the component rule activate?
::: solution
Neither component exceeds two, so the square accepts the point unchanged. Its Euclidean norm is $\sqrt{4.5}\approx2.1213$, which activates the global rule. Both globally clipped coordinates become $\sqrt2$.
:::
:::

## Preserve the closest feasible direction {#section-2}

::: theorem Projection onto a Euclidean ball {#clip-3}
Among all vectors $u$ with $\lVert u\rVert_2\le R$, the vector $C_R(g)$ minimizes Euclidean distance to $g$. For a nonzero input it preserves direction and caps length. The result concerns the gradient supplied to the optimizer.
:::

::: proof
If the input is already feasible it achieves distance zero. Otherwise the triangle inequality gives $\lVert g-u\rVert_2\ge\lVert g\rVert_2-\lVert u\rVert_2\ge\lVert g\rVert_2-R$. Taking $u$ along $g$ with length exactly $R$ attains both inequalities. This gives the common scaling factor in the definition.
:::

::: widget clip
x: 3
y: 4
max: 2
caption: Compare the arrows for $(3,4)$ and $(1.5,1.5)$ at limit 2. Keep X at 3 and move Y through zero into negative values. Watch the angle of the blue vector. Try the origin and verify that the displayed multiplier remains finite and both outputs are zero.
:::

::: application Move clipping across an average in Python
Use two equal-size microbatches with gradients of very different size. Compute their mean first and then clip. Compare with clipping each independently before averaging. The example is designed so direction changes as well as magnitude.
:::

```python
import numpy as np
def clip(g, limit=2.):
    size = np.linalg.norm(g)
    return g if size <= limit else g*(limit/size)
u, v = np.array([10.,0.]), np.array([-2.,2.])
late = clip((u+v)/2)
early = (clip(u)+clip(v))/2
assert np.isclose(np.linalg.norm(late), 2)
assert not np.allclose(early, late)
print(late.round(5).tolist(), early.round(5).tolist())
```

The unmodified mean points along $(4,1)$. The early-clipped average points more strongly upward because the large horizontal contribution was greatly reduced before cancellation. Log the unclipped norm at the chosen stage so a change in batch grouping can be diagnosed.

## Place the operation in an update {#section-3}

::: example Combine disjoint shards {#ex-clip-3}
Two disjoint gradient slices have local norms three and four. If the global limit is two, which multiplier should each shard apply?
::: solution
Add squared norms and take the square root to obtain five. Both shards use 0.4. Clipping each local norm to two would produce a combined length $\sqrt8$. Count each distinct parameter coordinate once, especially when copies are replicated.
:::
:::

::: example Account for loss scaling {#ex-clip-4}
An arithmetic scheme temporarily multiplies all gradients by 128. The true norm is one and the desired limit is two. What happens if the unadjusted threshold is applied too early?
::: solution
The scaled norm is 128. Clipping to two and later dividing by 128 leaves a norm of $2/128=0.015625$. Correctly unscaling first leaves the original unit norm below the threshold.
:::
:::

::: application Measure the actual parameter change
A norm limit of one sends gradient $(3,4)$ to $(0.6,0.8)$. Suppose the next operation multiplies the two coordinates by 10 and 0.1, then applies a learning rate of 0.01. The resulting step has magnitudes 0.06 and 0.0008. Its length exceeds 0.01 even though the clipped gradient has length one. When a training trace shows a jump, plot the norm before clipping, its multiplier and the norm of the applied parameter change together.
:::

::: warning
For a global mean-gradient policy, combine all contributions with the intended weighting, undo any temporary loss scaling and handle nonfinite values before applying the norm rule. Momentum, adaptive division and direct weight decay can all alter the final parameter displacement. A bound on the incoming gradient alone cannot certify its length.
:::

::: history Bounding a gradient norm (2012)
Pascanu and colleagues analysed exploding gradients in recurrent networks and described a norm-based clipping rule. The input to the update changes when the norm exceeds a threshold. See [On the difficulty of training Recurrent Neural Networks](https://arxiv.org/abs/1211.5063).
:::

::: quiz
Which vector lies inside the component box of limit two but outside the Euclidean ball of radius two?

- [ ] $(1,1)$
- [x] $(2,2)$
- [ ] $(0,2)$
::: solution
Both coordinates satisfy the individual limit, yet the combined length is $\sqrt8$.
:::
:::

::: summary
- State which norm is bounded.
- Distinguish a gradient limit from a parameter-step limit.
- Resolve averaging and scaling before global clipping.
- Audit disjoint coordinates once.
:::

## Exercises {#exercises}

::: exercise {#try-clip-1 level=1 check="5"}
Find the length of $(3,4)$.
::: solution
The square root of nine plus sixteen is five.
:::
:::

::: exercise {#try-clip-2 level=1 check="2/5"}
What multiplier gives that vector length two?
::: solution
Divide two by five to obtain 0.4.
:::
:::

::: exercise {#try-clip-3 level=1 check="6/5"}
Find the first coordinate after global clipping in the default case.
::: solution
Three times 0.4 is 1.2.
:::
:::

::: exercise {#try-clip-4 level=2 check="8"}
What is the squared length after independently clamping $(3,4)$ to limit two?
::: solution
The two squared coordinates contribute four each, for eight.
:::
:::

::: exercise {#try-clip-5 level=2 check="1/64"}
A norm of two is divided by 128. What remains?
::: solution
Divide to obtain 0.015625.
:::
:::

::: exercise {#try-clip-6 level=2}
Why specify the zero-vector behavior explicitly?
::: solution
The direction of zero is undefined. Keeping it unchanged avoids division by zero while satisfying the constraint exactly.
:::
:::

::: exercise {#try-clip-7 level=3}
In $d$ dimensions what is the largest Euclidean norm of a vector whose absolute coordinates are bounded by $R$?
::: hint
Sum the upper bounds on squared coordinates.
:::
::: solution
Each contributes at most $R^2$, so the length is at most $\sqrt d R$. A corner where every coordinate has magnitude $R$ attains it.
:::
:::

::: exercise {#try-clip-8 level=3}
Design telemetry to detect an excessively small clipping limit.
::: solution
Record the pre-clipping norm distribution, fraction of updates clipped, scale factors, post-optimizer displacement and validation progress at matched token counts. Persistent severe shrinking motivates a controlled comparison of limits while checking for incorrectly scaled inputs.
:::
:::

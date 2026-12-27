An engineer doubles every input coordinate of a residual block and predicts that its entire output must double. A second engineer points to a normalization layer and predicts that the output will stay the same. Trace two paths on the diagram. The branch receives a normalized vector while the bypass carries the original scale. Each prediction describes part of the story.

We will work through one position by hand, then place the calculation back in a complete decoder block. The four-component lab simplifies the branch to a scalar gain. A separate parameter readout compares two full feed-forward designs of width 256. The two scales let us inspect numerical behavior and memory cost independently.

## Normalize across channels {#section-1}

::: definition Root mean square normalization {#block-1}
For a feature vector $x$ of width $d$ at one position, compute the square root of the mean of its squared coordinates plus a small positive $\epsilon$. Divide the vector by this scale and optionally multiply each coordinate by a learned gain. **RMSNorm** keeps the mean contribution in the squared magnitude.
:::

$$
\begin{gathered}r(x)=\sqrt{\epsilon+\frac1d\sum_i x_i^2},\\[3pt] N(x)_i=g_i x_i/r(x).\end{gathered}
$$

::: example Locate the normalization axis {#ex-block-1}
A tensor has shape $24\times11\times16$ with axes batch, time and channel. How many separate scales does a per-token RMSNorm compute?
::: solution
Each of 24 reports contributes eleven positions. Compute 264 scales, each from sixteen coordinates. A learned vector of sixteen gains can be shared across all these positions. Averaging across time would couple the current token to other tokens.
:::
:::

::: example Calculate the default scale {#ex-block-2}
The input is twice $(-2,-1,1,2)$. Use unit gains and $\epsilon=10^{-5}$. What appears at the input to the branch?
::: solution
The vector is $(-4,-2,2,4)$. Its mean square is $(16+4+4+16)/4=10$. Divide by $\sqrt{10.00001}$ to get approximately $(-1.265,-0.632,0.632,1.265)$. The first two signs are preserved.
:::
:::

## Add the bypass {#section-2}

::: definition Pre-normalized residual branch {#block-2}
In a **pre-normalized** block a transformation $F$ receives $N(x)$ and its output is added to the original stream, $y=x+F(N(x))$. The sum requires matching outer shapes. Inside $F$ the representation can temporarily change width or mix information across positions.
:::

::: theorem Positive scaling of the simplified branch {#block-3}
With fixed gains, $\epsilon=0$, nonzero $x$ and positive $a$, the normalized vector satisfies $N(ax)=N(x)$. For a fixed branch this implies $y(ax)-y(x)=(a-1)x$. With positive epsilon this relation is approximate when the mean square greatly exceeds epsilon in both cases.
:::

::: proof
Squaring the scaled input multiplies the mean square by $a^2$. Taking the root contributes exactly $a$ for positive $a$, which cancels the scale in the numerator. The two identical branch outputs then cancel in the difference between residual sums. The bypass alone contributes the change.
:::

::: widget block
gain: 2
branch: 0.5
hidden: 512
caption: Use branch gain 0.5. Compare input scales 1 and 2, watching all three rows. Set branch gain to zero to isolate the bypass and then to −1 to inspect cancellation. Change the feed-forward width. Which values change without moving any of the four displayed coordinates?
:::

::: application Check a pre-normalized addition in Python
Use the same four coordinates and epsilon as the lab. Compare the normalized branches within a small tolerance, then compare the actual residual outputs. Test a constant vector as well, where a mean-subtracting procedure would behave differently.
:::

```python
import numpy as np
def norm(x):
    return x/np.sqrt(np.mean(x*x, axis=-1, keepdims=True)+1e-5)
x = np.array([-2.,-1.,1.,2.])
assert np.allclose(norm(x), norm(2*x), atol=3e-6, rtol=0)
assert np.all(norm(np.ones(4)) > 0.99)
for gain in (1, 2):
    z = gain*x
    print(norm(z).round(4).tolist(), (z+0.5*norm(z)).round(4).tolist())
```

Feed the zero vector into the same function. The epsilon keeps the denominator positive and the result stays zero. For very small vectors the epsilon dominates, so positive scaling of the input can noticeably alter the normalized branch.

## Restore the full block {#section-3}

::: example A two-stage residual {#ex-block-3}
The project uses attention followed by a position-wise network. Where should the second normalization read its input?
::: solution
First form $u=x+\mathrm{Attention}(N_1(x))$. Then form $v=u+\mathrm{FFN}(N_2(u))$. The second branch receives the updated stream $u$. Feeding it the original $x$ would bypass the just-computed attention information on that path.
:::
:::

::: example Budget a gate {#ex-block-4}
Compare a plain and gated feed-forward network at outer width 256 and hidden width 512, excluding biases.
::: solution
A plain map projects up and down, using $2(256)(512)=262{,}144$ weights. A gated map adds a second up projection and combines its features by elementwise multiplication, totaling 393,216. The Harbour project instead uses the plain version with widths sixteen and 32 and a tanh nonlinearity.
:::
:::

::: application Start a branch at zero
Write the residual result as $y=x+Wh(x)$ and initialise every entry of the final matrix $W$ to zero. The first forward pass returns $x$. For incoming gradient $u$, the derivative with respect to $W$ is $u h(x)^\top$, which can already be nonzero. The signal into $h$ through this branch is $W^\top u=0$. Check those two gradients separately before diagnosing a silent branch. An update of $W$ can let earlier weights receive a signal on the next batch.
:::

::: warning
A residual connection preserves a direct path for signals. It cannot guarantee well-scaled activations across many blocks. Log the norms of the bypass, branch and sum at several depths. A small sum can result from cancellation between two large, opposing inputs.
:::

::: history Root mean square normalisation (2019)
Zhang and Sennrich studied a normalisation that rescales features using their root mean square without first subtracting a mean. This distinction matters on vectors with a common offset. See [Root Mean Square Layer Normalization](https://arxiv.org/abs/1910.07467).
:::

::: quiz
Which operation must match the original stream width?

- [ ] Every internal feed-forward activation
- [ ] The number of query heads
- [x] The branch output at the residual addition
::: solution
Componentwise addition needs matching feature axes. An intermediate projection can be wider.
:::
:::

::: summary
- Normalize within each position.
- Track the bypass separately from the branch.
- Read the updated stream before the next branch.
- Count the extra projection in a gate.
:::

## Exercises {#exercises}

::: exercise {#try-block-1 level=1 check="10"}
Find the mean square of $(-4,-2,2,4)$.
::: solution
Sum the squares to get forty and divide by four to obtain ten.
:::
:::

::: exercise {#try-block-2 level=1 check="264"}
How many scales for 24 examples of eleven positions?
::: solution
Each position needs one, giving 264.
:::
:::

::: exercise {#try-block-3 level=1 check="2"}
How many matrix projections does the illustrated plain feed-forward network use?
::: solution
One expands and one contracts, giving two.
:::
:::

::: exercise {#try-block-4 level=2 check="393216"}
Find gated weight count at widths 256 and 512.
::: solution
Three matrices contribute $3\times256\times512=393{,}216$.
:::
:::

::: exercise {#try-block-5 level=2 check="1024"}
Count plain feed-forward weights in the small Harbour block at widths 16 and 32.
::: solution
Multiply two by sixteen by 32 to obtain 1,024.
:::
:::

::: exercise {#try-block-6 level=2}
Why does a vector of equal positive coordinates remain nonzero after RMSNorm with unit gains?
::: solution
It is divided by its positive root mean square with epsilon. No centering step removes its common coordinate.
:::
:::

::: exercise {#try-block-7 level=3}
Show how a negative scalar branch can cancel the input in the lab.
::: hint
Express the branch as a multiple of $x$.
:::
::: solution
With unit gains the sum is $(1+b/r)x$. A branch gain $b=-r$ makes it zero when that gain is allowed. Rounding the control may leave a small remainder.
:::
:::

::: exercise {#try-block-8 level=3}
A plain layer has hidden width 768. What gated width gives the same matrix count at the same outer width?
::: solution
Equate $2d(768)=3dh$. Cancel $d$ and solve for $h=512$. Matching weight count does not ensure the same activation storage or runtime.
:::
:::

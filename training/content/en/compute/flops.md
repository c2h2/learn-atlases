A training proposal quadruples context length while promising the same number of tokens per day. Parameter count is unchanged. Does that settle the question? Dense projections apply the same matrices to each position, but attention also compares pairs of positions. Counting these two kinds of work separately gives a useful first check.

Our accounting model uses $L$ layers of full multi-head attention and an ordinary two-matrix feedforward network of width $4d$. This differs from the gated layer in the parameter lesson. We count multiply and add as two floating-point operations, even if one instruction performs both. Ignore small elementwise terms, input lookup, vocabulary scoring and optimizer work for the moment.

## Count one matrix multiplication {#section-1}

::: definition Multiply-add convention {#flops-1}
For output $Y=XW$ with $X$ of shape $m\times k$ and $W$ of shape $k\times r$, the usual leading estimate is $2mkr$ FLOPs. It counts $k$ multiply-adds for each output entry. An exact scalar dot product starting from the first product could omit the first addition.
:::

::: example Price the backward pass {#ex-flops-1}
Why does training a fully active projection often use six operations per weight per input row in this estimate?
::: solution
The forward multiplication costs $2mkr$. Given an upstream derivative $G$, form $GW^\top$ and $X^\top G$ for the two derivatives. Each has the same leading count. Three products total $6mkr$. Divide by $m$ rows and $kr$ weights to get six.
:::
:::

::: definition Repeated projection weights {#flops-2}
Four attention projections contribute $4d^2$ weights per layer. Two maps between widths $d$ and $4d$ contribute another $8d^2$. The projection subtotal $P_{\rm proj}=12Ld^2$ excludes the products between different positions because those products have no independent learned matrices.
:::

## Add all pairs of positions {#section-2}

::: theorem Full-square estimate {#flops-3}
For a sequence of $n$ rows, counting the entire attention square in both directions of differentiation, the main training work per sequence is the sum of a linear and a quadratic term.
:::

$$
\begin{gathered}F(n)\approx 72Lnd^2+12Ln^2d,\\[3pt] \frac{F_{\rm pairs}}{F_{\rm proj}}=\frac{n}{6d}.\end{gathered}
$$

::: proof
Per head of width $d_h$, computing the score matrix from queries and keys costs $2n^2d_h$ forward operations. Mixing values costs the same. Summing over heads replaces $d_h$ by $d$. Tripling for forward and both input derivatives, then multiplying by $L$, gives the second term. For the first, multiply $P_{\rm proj}$ by $6n$.
:::

::: example Inspect a default sequence {#ex-flops-2}
Take $L=16$, $d=1024$, $n=2048$. How much work does a projection-only estimate miss?
::: solution
The 201,326,592 projection weights cost about 1.208 GFLOP per token. Pairs add about 0.403 GFLOP per token, one third of the projection term and one quarter of the combined work. A sequence therefore takes about 3.299 TFLOP under these assumptions.
:::
:::

::: widget flops
dim: 1024
length: 2048
layers: 16
caption: With width 1,024 find the first context where the two cost bars are equal. Double the layer count. Predict which of the ratio and sequence cost will change. Next set context to 8,192 while restoring sixteen blocks. Compare the sequence total to the initial 2,048 case.
:::

::: application Compare equal token budgets in Python
Set a total of 32,768 positions. Count the work for an integral number of sequences at each length, then separate the reduction in sequence count from the extra work within each one.
:::

```python
def sequence_flops(n, d=1024, layers=16):
    dense = 72*layers*n*d*d
    pairs = 12*layers*n*n*d
    return dense+pairs
costs = []
for n in (2048,4096,8192):
    count, remainder = divmod(32768,n)
    assert remainder == 0
    work = count*sequence_flops(n)
    costs.append(work)
    print(n, count, round(work/1e12, 4))
assert 4*costs[-1] == 7*costs[0]
```

The longest batch has one quarter as many sequences and consumes 1.75 times the estimated arithmetic of the shortest batch. Padding, masked targets and machine utilization can further change the measured cost per supervised target.

::: example Explain the sevenfold change {#ex-flops-3}
Why does one 8,192-position sequence cost about 23.090 TFLOP, seven times the default?
::: solution
Let the original pair term be one unit. The projection term is three units. Quadrupling length makes these sixteen and twelve respectively. The combined 28 units divided by the original four gives seven.
:::
:::

## Account for the kernel and the objective {#section-3}

::: example Replace the square with a triangle {#ex-flops-4}
How many score positions can an ideal causal implementation visit at length 2,048 if the diagonal is included?
::: solution
The first row has one legal key and the last has 2,048. Their arithmetic series sums to 2,098,176 legal pairs, just over half of 4,194,304. Only the pair term benefits directly from skipping the upper triangle.
:::
:::

::: application Translate a counter reading
Imagine the default sequence finishes in 12 milliseconds on a device. Our stated work divided by elapsed time gives about 275 TFLOP per second on that accounting convention. If a colleague counts a multiply-add as one operation the headline halves, even though both analysts watched the same computation for the same time.
:::

::: warning
A mask applied after an ordinary square multiplication may leave the full arithmetic intact. Recomputing intermediates during backward adds work. Large vocabulary scoring can also matter. State whether a reported rate uses theoretical model FLOPs or the operations actually issued by the hardware.
:::

::: history Fitting power laws (2020)
Kaplan and collaborators measured how language model loss varied with model size, dataset size and compute. The fit describes experiments within a particular training regime. See [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361).
:::

::: quiz
At what context length do the two leading terms coincide under the square convention?

- [ ] $d$
- [ ] $3d$
- [x] $6d$
::: solution
Cancel $12Lnd$ from the two expressions to obtain $6d=n$.
:::
:::

::: summary
- Write the multiply-add convention.
- Separate learned projections from position pairs.
- Fix tokens or sequences before comparing lengths.
- State omitted operations when reporting throughput.
:::

## Exercises {#exercises}

::: exercise {#try-flops-1 level=1 check="2"}
How many FLOPs are assigned to a multiply-add here?
::: solution
One multiplication plus one addition gives two.
:::
:::

::: exercise {#try-flops-2 level=1 check="6"}
Find the leading training cost per active projection weight per row.
::: solution
Three matrix multiplications at two operations per contribution give six.
:::
:::

::: exercise {#try-flops-3 level=1 check="6144"}
At width 1,024 find the crossover length.
::: solution
Six times 1,024 is 6,144.
:::
:::

::: exercise {#try-flops-4 level=2 check="4"}
At fixed width and depth, by which factor does the pair cost per sequence grow when length doubles?
::: solution
The term is quadratic in length, so it quadruples.
:::
:::

::: exercise {#try-flops-5 level=2 check="7/4"}
At equal total positions find the work ratio of the longest and shortest Python cases.
::: solution
Each long sequence costs seven times as much and there are four times fewer. Divide seven by four.
:::
:::

::: exercise {#try-flops-6 level=2}
How would a tied vocabulary projection affect arithmetic?
::: solution
Even a shared table must score the hidden rows. Include roughly $6nVd$ for a fully differentiated dense output multiplication, with other loss operations counted separately.
:::
:::

::: exercise {#try-flops-7 level=3}
Derive the per-token cost for the previous lesson's gated projections under this convention.
::: hint
Substitute its distinct per-block matrix sizes.
:::
::: solution
Four square projections plus three $3d^2$ matrices give $13d^2$ per block. The projection part becomes $78Ld^2$ per token, with the same full-square pair term $12Lnd$.
:::
:::

::: exercise {#try-flops-8 level=3}
Why might observed runtime grow by less than the predicted ratio?
::: solution
A larger matrix may achieve a higher fraction of device throughput, fixed launch costs can be amortized and some kernels skip forbidden pairs. Profile equal useful token counts before inferring a change in the model mathematics.
:::
:::

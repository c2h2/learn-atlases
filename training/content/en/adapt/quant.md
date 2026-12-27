The harbour team wants to adapt a reader with seven billion frozen weights. At four bits per weight the first estimate is 3.5 GB. A colleague reserves exactly that much storage and discovers the plan leaves nowhere to put the scales that explain the codes, much less the trainable adapter. Build a ledger that shows each missing item.

Work in decimal units throughout the lab. One billion parameters means $10^9$ entries, one million means $10^6$ and one GB means $10^9$ bytes. The estimate covers three persistent allocations. We will treat temporary memory and the numerical quality of the adapted reader as separate measurements.

## Read a block of codes {#section-1}

::: definition Quantised base {#quant-1}
A **quantised base** stores each frozen weight using a code from a limited set. A four-bit code offers sixteen possible indices. In a simple lookup scheme, code $k$ refers to a level $v_k$ and a block scale $s$ reconstructs the approximation $s v_k$. The same code can represent different values in different blocks.
:::

::: definition Block metadata {#quant-2}
The lab gives each block of up to $G$ weights one four-byte scale. This **block metadata** is stored in addition to the codes. Assume a fixed shared lookup table, no per-block zero point, and no alignment padding beyond packing pairs of codes into bytes. Count the last partial block if there is one.
:::

::: example One code in two places {#ex-quant-1}
An illustrative code refers to level 0.5. Its block has scale 2 while a second block has scale 0.25. Which two approximate weights would the same code reconstruct?
::: solution
The first gives $2\times0.5=1$. The second gives $0.25\times0.5=0.125$. A file of packed indices without the corresponding scales cannot distinguish those values. This tiny example assumes a lookup containing that level.
:::
:::

## Add trainable state to the estimate {#section-2}

Give each trainable adapter scalar sixteen bytes in this scenario. One possible accounting uses four bytes each for a floating-point weight, its gradient and two optimiser moment estimates. Different training systems may keep additional copies or use other precisions. Declare the accounting before comparing totals.

::: theorem Persistent byte estimate {#quant-3}
Let $N$ count base weights and $M$ count trainable scalars. With block exponent $p$, set $G=2^p$. The estimated persistent bytes $B$ and effective bits per base weight $b$ are
:::

$$
\begin{gathered}B=\lceil N/2\rceil+4\lceil N/G\rceil+16M,\\[3pt] b=\frac{8(\lceil N/2\rceil+4\lceil N/G\rceil)}{N}.\end{gathered}
$$

::: proof
Two four-bit codes fit in a byte. Round up for an odd final weight. Divide the base count by block size, round up again and charge four bytes per block. Add sixteen bytes for every trainable scalar. The per-base figure omits adapter state. For full blocks of even size it simplifies to $4+32/G$ bits.
:::

::: widget quant
size: 7
power: 6
adapter: 16
caption: Use Base parameters 7 B, Block size log2 6 and Trainable parameters 16 M. Predict 64 weights per block and 4.5 bits per base weight. Increase the exponent to 7. Only the scale bar should shrink. Double the adapter count and identify the separate cost that grows.
:::

::: example Reconcile the initial budget {#ex-quant-2}
What total does the lab predict for seven billion base weights, block size 64 and sixteen million trainable scalars?
::: solution
Codes cost 3.5 GB. The 109375000 scales cost 0.4375 GB. Adapter state costs 0.256 GB. The sum is 4.1935 GB, already 0.6935 GB above the original code-only estimate. There is still no allowance here for activations.
:::
:::

::: example Watch the final block {#ex-quant-3}
A separate toy tensor has 129 weights, block size 64 and no adapter. How many bytes does this packing need?
::: solution
Codes need 65 bytes, including one unused half-byte. Three blocks need twelve bytes of scales. The total is 77 bytes. Applying a full-block average to this tiny tensor would miss the unusually expensive one-weight tail.
:::
:::

::: application Rebuild the ledger in Python
Count bytes with integer arithmetic until the final display. Verify an odd tensor first to catch implementations that discard a final partial block. Then compare the two block sizes in the lab.
:::

```python
def ledger(n, group, trained):
    codes = (n + 1) // 2
    scales = 4 * ((n + group - 1) // group)
    state = 16 * trained
    return codes, scales, state
assert ledger(129, 64, 0) == (65, 12, 0)
for group in (64, 128):
    parts = ledger(7_000_000_000, group, 16_000_000)
    print(group, parts, sum(parts) / 10**9)
    if group == 64:
        assert sum(parts) == 4_193_500_000
```

At group size 128 the total becomes 3.97475 GB. The saving comes entirely from fewer scales. Test tensors separately when a real format starts a fresh block for each tensor. Rounding the global parameter count once can undercount several small tails.

## Follow the computation as well as the storage {#section-3}

::: example Do four-bit weights imply four-bit gradients? {#ex-quant-4}
A colleague proposes four-bit arithmetic for every operation because the storage ledger says four bits. What else must the training plan specify?
::: solution
An implementation can reconstruct frozen weights into a wider computation type as needed, multiply inputs by those approximations and propagate derivatives to an adapter. Specify the compute and accumulation types, the precision of trainable state and which parameters are frozen. The stored index width alone determines none of those choices.
:::
:::

::: intuition Test the new representation
Compare a held-out batch on the original frozen base and its quantised copy before fitting an adapter. Record logit differences, answer accuracy and changes on rare report forms. Then measure peak memory over a complete forward, backward and optimiser step at the intended sequence length. Repeat with a larger block. Fewer scales can make a wider range of weights share one scale and change reconstruction errors.
:::

::: warning
This is a simplified storage model. Actual formats may compress the scales themselves, leave some layers unquantised or allocate workspace during computation. A total below the available memory is only a preliminary feasibility check.
:::

::: history A quantised base for fine-tuning (2023)
The QLoRA study backpropagated through a frozen four-bit representation into trainable low-rank adapters. Storage precision and arithmetic precision became separate design decisions. See [QLoRA](https://arxiv.org/abs/2305.14314).
:::

::: quiz
Which item doubles if the adapter count doubles while the base and block size stay fixed?

- [ ] Code bytes
- [ ] Scale bytes
- [x] Adapter state bytes
::: solution
The term $16M$ is proportional to trainable count. The other terms use base count and packing.
:::
:::

::: summary
- Count packed codes and block scales separately.
- Round partial groups upward.
- Declare the state cost per trainable scalar.
- Measure peak memory and validation quality independently.
:::

## Exercises {#exercises}

::: exercise {#try-quant-1 level=1 check="16"}
How many possible indices fit in four bits?
::: solution
There are $2^4=16$ possibilities.
:::
:::

::: exercise {#try-quant-2 level=1 check="64"}
What block size corresponds to exponent six?
::: solution
Compute $2^6=64$.
:::
:::

::: exercise {#try-quant-3 level=1 check="65"}
How many bytes hold 129 packed four-bit codes?
::: solution
Round 64.5 upward to 65.
:::
:::

::: exercise {#try-quant-4 level=2 check="17/4"}
For full blocks of 128, find bits per base weight including scales.
::: solution
Compute $4+32/128=4.25$.
:::
:::

::: exercise {#try-quant-5 level=2 check="256"}
How many decimal MB are used by sixteen million trainable scalars under this ledger?
::: solution
Multiply sixteen million by sixteen bytes and divide by one million for 256 MB.
:::
:::

::: exercise {#try-quant-6 level=2}
Why might the same four-bit index decode differently in two blocks?
::: solution
The stored scales can differ, multiplying a shared lookup level by different factors.
:::
:::

::: exercise {#try-quant-7 level=3}
A budget of 4.5 decimal GB uses the initial 4.1935 GB ledger. Compute what remains and explain why it cannot guarantee a successful step.
::: hint
Identify memory that varies with sequence length.
:::
::: solution
Only 0.3065 GB remains. Activations, temporary workspaces and allocator overhead may exceed it. Measure a representative complete step before committing to the configuration.
:::
:::

::: exercise {#try-quant-8 level=3}
Two separate tensors each contain 65 weights. Each starts a new block and byte. Compare their total with a single 130-weight tensor at block size 64 and no adapter.
::: solution
Each separate tensor costs $33+8=41$ bytes, together 82. The combined tensor costs $65+12=77$ bytes. Separate packing uses one extra code byte and one extra scale.
:::
:::

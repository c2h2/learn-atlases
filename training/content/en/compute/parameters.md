Two engineers open the same model. One counts the parameters by adding the entries in a diagram of the network. The other enumerates the arrays registered with the optimizer. They disagree by exactly 16,777,216 scalars. Before looking for a software error, check whether two boxes on the diagram point to the same table.

We will build a dimension sheet for a particular decoder. All learned quantities are trainable. The vocabulary contains $V$ entries, each residual vector has width $d$ and there are $L$ distinct blocks. Each block has full multi-head attention and a gated feedforward layer with hidden width $3d$. There are no biases or learned position tables.

## Follow a weight through two uses {#section-1}

::: definition Tied input and output table {#parameters-1}
A **tied embedding** uses a single $V\times d$ array both for looking up token vectors and for scoring a hidden vector against every vocabulary row. Transposition changes the indexing of the second operation. Updates from both uses accumulate into one underlying set of numbers.
:::

::: example Reconcile the count {#ex-parameters-1}
The vocabulary has 32 Ki entries and each vector has 512 coordinates. What happens if the output table is initialized to the same values but is an independent copy?
::: solution
There are $32\times1024=32{,}768$ rows. Each table contributes 16,777,216 scalars. An independent copy adds that entire amount. Initial numerical equality cannot keep the arrays tied as their gradients change.
:::
:::

::: definition Per-block projections {#parameters-2}
Queries, keys and values each have total width $d$ when concatenated across heads. With a width-preserving output projection that gives four square matrices. The feedforward path has separate gate and value maps from $d$ to $3d$, followed by a map back to $d$ after elementwise multiplication.
:::

::: example Partition the heads {#ex-parameters-2}
At width 512, use eight heads of width 64. How many query weights does this create per block?
::: solution
Each head maps 512 inputs to 64 outputs, or 32,768 weights. Eight heads give 262,144. Storing them as one large matrix gives exactly the same result. A second multiplication by the head count would charge for eight copies.
:::
:::

## Add the small terms {#section-2}

::: theorem Distinct parameter count {#parameters-3}
Give every block two RMS normalization gains, each a vector of length $d$. Include one final gain before scoring. The closed form for the number of learned scalars is then
:::

$$
P=Vd+4Ld^2+9Ld^2+(2L+1)d.
$$

::: proof
Each of the three feedforward matrices contains $3d^2$ entries. Gate multiplication introduces no learned scalars. Add the four attention matrices and replicate this entire collection across distinct blocks. Normalization contributes two vectors per block and one outside the stack. The tied table also lives outside the repeated region.
:::

::: example Audit a small model {#ex-parameters-3}
Compute the total at $d=512$, $L=12$ and $V=32{,}768$. How far would the estimate $13Ld^2$ miss?
::: solution
Attention has 12,582,912 weights and the feedforward matrices have 28,311,552. Add 12,800 gains and 16,777,216 table entries for 57,684,480 in all. The shortcut misses 16,790,016 scalars, just over 29% of the total.
:::
:::

::: widget parameters
dim: 512
layers: 12
vocab: 32
caption: Start at the defaults. Read the printed counts because the bars rescale with each change. Predict which count will double if vocabulary alone goes from 32 to 64 Ki. Restore the original and double width instead. The attention and feedforward counts should quadruple. Use the table share to see which change has made the vocabulary relatively cheaper.
:::

::: application Enumerate shapes in Python
Represent the input and output as two references to one persistent object. Keep all shapes in a registry keyed by parameter identity. Checking the explicit list against the formula catches a missing final scale or an accidental double count.
:::

```python
from math import prod
d, L, V = 512, 12, 32768
uses = {"input": "table", "output": "table"}
shapes = {key: (V,d) for key in uses.values()}
for i in range(L):
    for name in ("q","k","v","o"):
        shapes[i,name] = (d,d)
    shapes[i,"gate"] = shapes[i,"up"] = (d,3*d)
    shapes[i,"down"] = (3*d,d)
    shapes[i,"gain1"] = shapes[i,"gain2"] = (d,)
shapes["final"] = (d,)
count = sum(prod(s) for s in shapes.values())
assert count == V*d + 13*L*d*d + (2*L+1)*d
print(len(shapes), count)
```

The registry has 110 keys. Identical shape tuples under different keys represent independent tensors here. In a live framework, inspect parameter identities and shared storage before deciding how to construct those keys.

## Price a proposed change {#section-3}

::: example Choose between two expansions {#ex-parameters-4}
A team has room for 20 million additional scalars. Can it double the vocabulary or double the number of blocks at the original width?
::: solution
Doubling the vocabulary adds 16,777,216 and fits. Doubling depth adds $12(13d^2+2d)=40{,}906{,}752$, exceeding the allowance. Neither option changes the final gain. The two edits address different modeling needs, so capacity alone cannot decide which to pursue.
:::
:::

::: application Freeze the table
The parameter registry also lets you keep a second total for trainable scalars. Mark the table read-only and leave all other arrays trainable. The stored count remains 57,684,480, but the optimizer now has just 40,907,264 scalars to update. Check both input and output uses before declaring the shared object frozen.
:::

::: warning
Adapting this count to grouped key and value heads requires rewriting the shapes for those two projections. A vocabulary padded for hardware alignment also changes the allocated array. Check the actual layer definitions before attributing a difference to rounding in a model name.
:::

::: history From a name to a design sheet
The 2023 paper [LLaMA](https://arxiv.org/abs/2302.13971) reports dimensions for several model scales. Use its tables to practice replacing assumed dimensions with published ones. The specific gated width and tying rule in this chapter describe our example decoder.
:::

::: quiz
Which change alone adds no learned weights to this decoder?

- [ ] Untying the output
- [x] Increasing the number of full attention heads while keeping their total width fixed
- [ ] Adding a distinct block
::: solution
The four projections remain square. A new block or independent output introduces new arrays.
:::
:::

::: summary
- Inventory distinct arrays by identity.
- Separate fixed and repeated terms.
- Verify hidden widths and normalization vectors.
- Distinguish design capacity from runtime memory.
:::

## Exercises {#exercises}

::: exercise {#try-parameters-1 level=1 check="1536"}
Find the hidden width at $d=512$.
::: solution
Three times 512 is 1,536.
:::
:::

::: exercise {#try-parameters-2 level=1 check="25"}
Count the gain vectors in twelve blocks plus the final normalization.
::: solution
Two per block gives 24 and one more gives 25.
:::
:::

::: exercise {#try-parameters-3 level=1 check="262144"}
How many entries are in one square projection at width 512?
::: solution
Multiply $512^2$ to obtain 262,144.
:::
:::

::: exercise {#try-parameters-4 level=2 check="12800"}
How many gain scalars are present at the defaults?
::: solution
The 25 vectors each contain 512 entries, for 12,800.
:::
:::

::: exercise {#try-parameters-5 level=2 check="524288"}
What is the cost of adding 1,024 vocabulary rows at width 512 with tying?
::: solution
There is only one table, so $1024\times512=524{,}288$.
:::
:::

::: exercise {#try-parameters-6 level=2}
Explain why changing the context length leaves this count fixed.
::: solution
Position handling uses no learned table here and sequence length only changes how often the same matrices are used.
:::
:::

::: exercise {#try-parameters-7 level=3}
Generalize the formula to a hidden width $h$ and separate key and value widths $k$ each.
::: hint
Count the query and output matrices first.
:::
::: solution
Those two total $2d^2$. Keys and values add $2dk$ and the gated layer adds $3dh$. The total becomes $Vd+L(2d^2+2dk+3dh+2d)+d$.
:::
:::

::: exercise {#try-parameters-8 level=3}
What if every block reuses the same weights and gains?
::: solution
Count its arrays once, giving $Vd+13d^2+3d$. The computation still applies the block $L$ times, so arithmetic and parameter count have different dependence on depth.
:::
:::

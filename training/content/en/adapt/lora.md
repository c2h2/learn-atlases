Two harbour offices want the same underlying report reader with different local conventions. One asks for a short flag label and the other for a complete sentence. The team would like to keep one copy of the base reader and store a small set of changes for each office. How small can an update be while still moving several outputs together?

Start with a single linear layer. Work with column vectors, count scalar entries and leave biases out. The lab compares two ways to parameterise a change to this layer. It does not measure whether either update learns the new convention on held-out reports.

## Draw the two paths to the output {#section-1}

::: definition Frozen base {#lora-1}
Let $W_0$ have $o$ rows and $i$ columns. The **frozen base** maps an input $x$ of length $i$ to $W_0x$ of length $o$. Its entries remain fixed during these updates. The base still participates in the forward computation, and derivatives with respect to the input may still pass through it.
:::

::: definition Low-rank adapter {#lora-2}
A **low-rank adapter** learns two matrices $A$ of shape $r\times i$ and $B$ of shape $o\times r$. A fixed scalar $c$ sets the scale of their contribution. The first factor compresses the input to $r$ coordinates and the second expands them into an output correction. A common convention sets $c=\alpha/r$.
:::

$$
\begin{gathered}y=W_0x+cB(Ax),\\[3pt] \Delta W=cBA.\end{gathered}
$$

::: example Follow an input {#ex-lora-1}
For input width 512, output width 1024 and rank 8, what are the shapes of the factors and the two intermediate outputs?
::: solution
$A$ has shape $8\times512$, so $Ax$ contains eight coordinates. $B$ has shape $1024\times8$, expanding those eight numbers to 1024 corrections. They can be added elementwise to the 1024 outputs of the original layer.
:::
:::

## Count trainable entries and possible directions {#section-2}

::: theorem Trainable count and rank bound {#lora-3}
A dense update has $io$ entries. The factors contain $r(i+o)$ trainable entries, and the rank of their product cannot exceed $\min(r,i,o)$. For positive dimensions the factor count is strictly smaller than the dense count exactly when
:::

$$
r<\frac{io}{i+o}.
$$

::: proof
Count $ri$ entries in $A$ and $or$ in $B$. Add them and divide the desired inequality by $i+o$. To see the rank bound, every correction is a linear combination of the $r$ columns of $B$. The input and output dimensions give two further upper bounds. Dependent columns or a zero scale can lower the realised rank. The full adapted matrix can still have high rank because it includes $W_0$.
:::

::: widget lora
input: 512
output: 1024
rank: 8
caption: Set Input width 512, Output width 1024 and Rank 8. Predict the factor count before reading it. Double Rank and compare the fraction. Then set both widths to 128 and try ranks 63, 64 and 65. Locate where the parameter saving disappears.
:::

::: example A small fraction of one layer {#ex-lora-2}
How many entries are trained at the first settings? Can we call that the trainable fraction of the whole reader?
::: solution
The factors use $8(512+1024)=12288$ entries. The dense update uses 524288. The ratio is 2.34375%. This denominator counts one dense matrix. For a whole model total all selected factors and any other trained parameters, and state whether the denominator includes adapters.
:::
:::

::: example Equal count, unequal freedom {#ex-lora-3}
For a square 128 by 128 layer and rank 64, compare the two counts and decide whether every dense update is representable.
::: solution
Both counts are 16384. Yet a diagonal update with 128 nonzero diagonal entries has rank 128. A product through 64 coordinates cannot reproduce it. Counting stored scalars alone does not describe the set of possible functions.
:::
:::

::: application Verify the two paths in Python
Use a three-input, two-output layer with rank one and unit scale. Compute the correction separately. Then merge it into a new dense matrix and compare the resulting outputs. Keep the original matrix available for switching adapters.
:::

```python
def dot(u, v):
    assert len(u) == len(v)
    return sum(a*b for a, b in zip(u, v))
base = [[1, 0, 2], [0, 1, -1]]
a, b = [2, -1, 1], [2, -1]
x = [1, 2, 3]
z = dot(a, x)
branch = [dot(row, x) + weight*z for row, weight in zip(base, b)]
merged = [[w + scale*v for w, v in zip(row, a)] for row, scale in zip(base, b)]
combined = [dot(row, x) for row in merged]
print(z, merged, branch, combined)
assert branch == combined == [13, -4]
```

Both paths use the same input and give the same integer result. In floating-point arithmetic compare to a stated tolerance. Requantising a merged matrix introduces another approximation, so repeat the comparison after any change of representation used for deployment.

## Check the first update {#section-3}

::: example Start without changing the base output {#ex-lora-4}
Why initialise $A$ with small random values and $B$ with zeros? What would happen if both started at zero?
::: solution
Either initialisation makes $BA$ zero. For output gradient $g$, the data gradient for $B$ is $cg(Ax)^\top$ and that for $A$ is $cB^\top gx^\top$. With random $A$, the first can be nonzero immediately. With both factors zero, both data gradients vanish and ordinary gradient descent cannot start this branch.
:::
:::

::: intuition Pick a defensible comparison
Train rank four and rank eight adapters on identical demonstrations and targeted layers. Log the scale convention, optimiser, number of supervised tokens and random seeds. Confirm initial outputs match the base. Compare held-out flag decisions in both harbours and the memory used during an actual update. A wider adapter may help one office and leave the other unchanged.
:::

::: warning
Freezing parameters saves some gradient and optimiser storage. It leaves the base weights in memory and can still require substantial activations for backpropagation. The trainable fraction alone cannot predict peak memory, throughput or the rank that will validate best.
:::

::: history Low-rank adaptation (2021)
Hu and collaborators introduced LoRA, freezing the original matrix and training a pair of smaller factors that represent its update. The rank describes the change rather than the base matrix. See [LoRA](https://arxiv.org/abs/2106.09685).
:::

::: quiz
Which matrix necessarily has rank at most eight with rank-eight factors?

- [ ] The frozen base
- [ ] The complete adapted weight
- [x] The update $cBA$
::: solution
All corrections pass through an eight-dimensional space. The base need not do so.
:::
:::

::: summary
- Draw both factor shapes before counting.
- Compare $r(i+o)$ with $io$.
- Apply the rank bound to the correction.
- Test initial and merged outputs separately.
:::

## Exercises {#exercises}

::: exercise {#try-lora-1 level=1 check="4096"}
For $i=512,r=8$, how many entries are in $A$?
::: solution
Multiply eight by 512 for 4096.
:::
:::

::: exercise {#try-lora-2 level=1 check="8192"}
For $o=1024,r=8$, how many entries are in $B$?
::: solution
Multiply 1024 by eight for 8192.
:::
:::

::: exercise {#try-lora-3 level=1 check="8"}
What is the largest possible rank of this update?
::: solution
The narrowest dimension is eight.
:::
:::

::: exercise {#try-lora-4 level=2 check="24576"}
Double rank eight to sixteen with the same widths. Find the new factor count.
::: solution
Compute $16(512+1024)=24576$.
:::
:::

::: exercise {#try-lora-5 level=2 check="63"}
For a 128 by 128 layer, find the largest integer rank with strictly fewer factor entries than dense entries.
::: solution
The inequality gives $r<64$, so choose 63.
:::
:::

::: exercise {#try-lora-6 level=2}
Can the correction have rank zero at a configured rank of eight?
::: solution
Yes. Setting $B=0$ makes every correction vanish regardless of the configured width.
:::
:::

::: exercise {#try-lora-7 level=3}
Two offices use separate rank-eight adapters on the same 512 to 1024 layer. Count stored scalar weights with one shared base and compare with two independent dense matrices.
::: hint
Count the frozen matrix only once.
:::
::: solution
Shared storage is $524288+2(12288)=548864$ scalars. Two full matrices require 1048576 scalars. This comparison assumes identical storage precision.
:::
:::

::: exercise {#try-lora-8 level=3}
If $B$ doubles and $A$ halves, what happens to the forward correction and why can optimisation still differ?
::: solution
The scalar factors cancel in the product. Gradients for each factor depend on the other factor separately, so their magnitudes change. Equal forward maps can take different parameter steps at a fixed learning rate.
:::
:::

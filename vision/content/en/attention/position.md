Lay eight grey tiles on a narrow shelf. A query tile asks which other tiles have a similar appearance. If we shuffle the shelf and follow the same query tile to its new position, a calculation based entirely on tile content gives exactly the same weighted answer. But if the task is to describe the tile's immediate neighbourhood, a shuffle ought to matter. Position information tells a model which rearrangements should affect the result.

## Moving a query and moving a slot

:::definition Permutation equivariance
Let a permutation matrix $P$ reorder the rows of a token sequence $X$. A sequence function $f$ is **permutation equivariant** when $f(PX)=Pf(X)$. Moving a particular token to another index moves its output to the corresponding index without changing the output vector attached to that token. An aggregate such as the mean of the output rows can then be invariant to the permutation.
:::

:::definition Relative position bias
A **relative bias** changes the attention score for a pair according to their spatial relationship. The lab uses a simple penalty $-\lambda\lvert i-j\rvert$ for a query at index $i$ and key at index $j$. A larger positive $\lambda$ discourages distant keys. This particular bias ignores direction, so keys an equal number of steps to the left and right incur equal penalties.
:::

:::theorem Content-only self-attention follows permutations
For shared rowwise projections, full attention and no position information, $\operatorname{Attn}(PX)=P\operatorname{Attn}(X)$.
:::

:::proof
The reordered projections are $PQ,PK,PV$. Ignoring the common scale, their score matrix is $PQK^\mathsf{T}P^\mathsf{T}$, which reorders both rows and columns of the original. Rowwise softmax respects those reorderings because permuting a row leaves the sum of exponentials unchanged. If the original weight matrix is $A$, the new output is $PAP^\mathsf{T}PV=PAV$ using $P^\mathsf{T}P=I$.
:::

:::example A two-token shelf
The first query assigns weights $(0.7,0.3)$ to scalar values $(2,5)$. Swap the two tokens and follow the original query. Compute the content-only output before and after.
:::solution
Initially the result is $0.7(2)+0.3(5)=2.9$. After swapping, the weights follow their keys and become $(0.3,0.7)$ in the new order. The output is $0.3(5)+0.7(2)=2.9$. Reading the original array index would refer to a different query.
:::
:::

## A finite shelf with a wraparound shift

Indices zero through three hold $(0.1,0.5,0.8,0.2)$. The remaining four hold $(0.95,0.65,0.35,0.15)$. Query $i$ assigns logit $z_{ij}=2x_i x_j-\lambda\lvert i-j\rvert$, normalises across keys with softmax and averages the contents using those weights. A cyclic shift moves the tiles through the ends of the shelf. Distances are still measured along the ordinary finite shelf, so a tile wrapping around can acquire very different neighbours.

:::widget position
title: Position-aware attention
query: 2
shift: 1
strength: 0.7
caption: Set the query to index two and distance penalty to zero. Sweep the cyclic shift and follow the orange outline. The query tile moves with its content. Restore penalty 0.7 and compare shifts one and six. Identify a key whose distance from the query changed across the boundary and one whose distance was preserved.
:::

:::example Content competes with proximity
Before the shift, compare the query's self-score with the score of the brightest tile at index four, first without a penalty and then at 0.7.
:::solution
The query value is 0.8. Its self-score is $2(0.8)^2=1.28$. The brighter tile starts at $2(0.8)(0.95)=1.52$. Its separation of two reduces the second score to $1.52-1.4=0.12$. Self-attention now favours the query's own content over that distant bright tile.
:::
:::

:::example The tile crossing an endpoint
Shift right by one. What happens to the tile originally at index seven with value 0.15?
:::solution
The query goes from two to three. The tile at seven goes to zero, changing its distance from five to three. The content score stays 0.24, but the penalised score changes from $0.24-3.5=-3.26$ to $0.24-2.1=-1.86$. Its unnormalised weight increases by $e^{1.4}\approx4.06$ times. All normalised weights must be recomputed.
:::
:::

:::example Compare the returned values
What should the lab read for query two at shifts one and six with penalty 0.7? Compare against content alone.
:::solution
Normalising the eight original scores gives output about 0.6766. Shift one increases the influence of a dark tile and produces 0.6683. Shift six places the query at zero and changes the output to about 0.7354. With the penalty removed both shifts retain the common value about 0.6049.
:::
:::

In a two-dimensional image the index of a flattened token mixes row and column information. At the end of a patch row, the next index belongs to the first column of the following row. These two patches can be far apart on the image even though their indices differ by one. A position model can use separate horizontal and vertical offsets or attach a vector to each grid location before attention. Choose the geometry that reflects the intended relationship between patches.

:::warning Relative distance depends on boundary conditions
The laboratory shift wraps contents while the distance penalty treats the two ends as far apart. On a circular domain one might use the shorter of the two paths around the ring. That alternative preserves every pairwise distance under cyclic shifts. A position-aware network can therefore remain equivariant to some rearrangements even though a general permutation changes its response.
:::

:::history Relative positions in attention
Shaw, Uszkoreit and Vaswani's 2018 paper [Self-Attention with Relative Position Representations](https://aclanthology.org/N18-2074/) introduced learned representations of relative position. The distance penalty here illustrates the idea of pair-dependent geometry with a simpler scalar rule.
:::

:::quiz
At zero distance penalty, which comparison tests permutation equivariance?
- [ ] Compare arbitrary output rows
- [ ] Keep the index fixed even if its content changes
- [x] Compare outputs for the same moved query token
:::solution
Equivariance moves the output with its input token.
:::
:::

## Where this leads

Compare representations from paired images in [[attention/contrastive]].

:::summary
- Track token identity separately from array position.
- Full content-only attention is permutation equivariant under the stated assumptions.
- Choose a distance model that respects the image layout and boundary.
:::

## Exercises

:::exercise {level=1 check="3"}
Where does query index two land after shift one?
:::solution
Add one to obtain three.
:::
:::

:::exercise {level=1 check="0"}
Where does it land after shift six in the eight-token row?
:::solution
Eight modulo eight equals zero.
:::
:::

:::exercise {level=1 check="1.4"}
Find the penalty magnitude at separation two and strength 0.7.
:::solution
Multiply $2(0.7)=1.4$.
:::
:::

:::exercise {level=2}
At zero penalty find the initial self-score of query index two.
:::solution
Compute $2(0.8)^2=1.28$.
:::
:::

:::exercise {level=2}
Does the penalty distinguish left from right for equal distances?
:::solution
No. It uses an absolute value. A signed displacement term could encode direction.
:::
:::

:::exercise {level=2}
For a four-column patch grid, compare positions of sequence indices three and four.
:::solution
They are at $(3,0)$ and $(0,1)$. Their grid distance is $\sqrt{10}$ despite being consecutive indices.
:::
:::

:::exercise {level=3}
Derive a distance on eight cyclic positions that preserves the bias under every cyclic shift.
:::hint
Measure both routes around a ring.
:::
:::solution
Use $d(i,j)=\min(\lvert i-j\rvert,8-\lvert i-j\rvert)$. A common shift preserves both directed differences modulo eight, so the shorter distance is unchanged. The score matrix then permutes with the content.
:::
:::

:::exercise {level=3}
Find the strength at which the original brightest tile first ties query two's self-score.
:::hint
The self-score does not incur a distance penalty.
:::
:::solution
Set $1.52-2\lambda=1.28$. Solving gives $\lambda=0.12$. Below this value the brighter patch scores higher. The slider moves in tenths, so the switch is observed between 0.1 and 0.2.
:::
:::

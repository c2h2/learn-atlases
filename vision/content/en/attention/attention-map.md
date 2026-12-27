Four image patches each carry a short description and a number representing a local measurement. A fifth vector asks which descriptions match its current needs. Once it assigns weights, it receives an average of the measurements. This separation between deciding where to look and deciding what to return is central to attention. A patch can attract most of the weight while sending a small number, or attract little weight while sending a large one.

## Score keys and aggregate values

:::definition Query, key and value
For one output location a **query** $q$ is compared with each **key** $k_i$. Both vectors have length $d$. Each key is paired with a **value** $v_i$ whose dimension can differ from $d$. In self-attention the queries, keys and values are usually computed from the same sequence using separate learned projections. The lab exposes the projected quantities directly.
:::

:::definition Scaled dot-product attention
For temperature $T>0$ set $z_i=q^\mathsf{T}k_i/(\sqrt d\,T)$, then $a_i=\exp(z_i)/\sum_j\exp(z_j)$. The output is $o=\sum_i a_i v_i$. The familiar scale $1/\sqrt d$ accounts for the accumulation of many products. Our additional temperature is a control for studying how concentrated the weights become.
:::

:::theorem One attention output is a convex combination
For finite scores without other operations, every weight is positive and their sum is one. Consequently any scalar output lies between the smallest and largest transmitted values. For vector values the output lies within their convex hull.
:::

:::proof
Exponentiation gives positive terms and division by the common sum makes their normalised sum one. If $m\le v_i\le M$ then $a_i m\le a_i v_i\le a_i M$. Adding over $i$ yields $m\le o\le M$. For vectors the definition of a convex combination is exactly a sum with nonnegative coefficients that total one.
:::

## Inspect a row of four weights

The four lab keys point east, north, west and south in a mathematical coordinate plane. Their components in order A through D are $(1,0),(0,1),(-1,0),(0,-1)$. Their scalar values are $(0.2,0.9,0.45,0.7)$. The circle locations encode keys, their brightness encodes values and their radii increase with attention weights. The orange arrow shows the query on a separate drawing scale.

:::example Compute the initial logits
For query $(1,2)$ at unit temperature, find the scores and predict which key receives the most weight.
:::solution
The dot products are $(1,2,-1,-2)$. Divide by $\sqrt2$ because each key has two components. The scores are approximately $(0.707,1.414,-0.707,-1.414)$. B receives the largest weight. Its associated value of 0.9 did not enter this score computation.
:::
:::

:::example Return a measurement
Use the initial scores to compute the output. How closely does it approach the largest value?
:::solution
Applying the normalisation of [[learning/softmax]] gives weights approximately $(0.2949,0.5981,0.0717,0.0353)$. Multiply by the respective values and add to obtain $0.0590+0.5383+0.0323+0.0247\approx0.6543$ after rounding. Full precision gives about 0.6542. Other patches contribute just over forty percent of the weight, lowering the result from 0.9.
:::
:::

:::widget attention-map
title: A single attention query
x: 1
y: 2
temp: 1
caption: Set the query to zero and compare circle sizes. Return to $(1,2)$ and change temperature from three to 0.25 while monitoring B's bar and the output. Next set the query to $(-2,-2)$ and lower temperature again. Explain why this second experiment cannot isolate one key, even with a much sharper distribution.
:::

:::example A neutral query
Find the output at $q=(0,0)$ and any positive temperature.
:::solution
Every dot product vanishes, so all exponentials equal one. Each weight is one quarter. The output is $(0.2+0.9+0.45+0.7)/4=0.5625$. A zero query can transmit a nonzero measurement because the values remain present.
:::
:::

:::example Two equally good keys
For $q=(-2,-2)$, what happens in the low-temperature limit? Compare with unit temperature.
:::solution
C and D both attain dot product two. They share the limiting weight equally, giving output $(0.45+0.7)/2=0.575$. At temperature one their weights are about 0.4721 each and the output about 0.5736. The equal scores persist at every positive temperature.
:::
:::

To understand the scale factor, imagine independent query and key coordinates of mean zero and variance one. Each product then has mean zero and variance one. If products across dimensions are independent, their sum has variance $d$. Dividing by $\sqrt d$ restores unit variance under this simplified model. Learned coordinates can be correlated and may have different norms, so the argument motivates a scale without guaranteeing a particular distribution.

A complete attention layer usually calculates many rows in parallel and may use several heads with different projections. Each head can aggregate a different feature from the same sequence. Concatenating their results and applying another learned projection can produce outputs outside the range of the original scalar values. The convex bound applies to the weighted average at one head before subsequent projections or shortcut additions.

:::warning Attention weights have a limited interpretation
A large weight indicates a large share of this particular averaging operation. The effect on the final answer also depends on value vectors and later computations. To study influence, compare outputs under carefully defined input changes and examine multiple heads. This diagram alone cannot establish why a complete classifier chose a particular label.
:::

:::history Attention as a sequence model (2017)
The Transformer paper described a sequence model built around attention layers and position information. The dot-product weights shown here isolate one operation within a larger sequence-processing block.
:::

:::quiz
With fixed query and keys, change only one value. What happens to the weights in this experiment?
- [ ] They all become zero
- [ ] The largest weight must move
- [x] They stay unchanged
:::solution
Only keys, query and temperature enter the scoring formula.
:::
:::

## Where this leads

Add information about where a patch came from in [[attention/position]].

:::summary
- Use equal dimensions for queries and keys.
- Normalise scores across the available keys.
- Values determine what the weighted average transmits.
:::

## Exercises

:::exercise {level=1 check="0.25"}
Find each weight for four equal scores.
:::solution
Each receives one fourth, or 0.25.
:::
:::

:::exercise {level=1 check="0.5625"}
Find the lab output at zero query.
:::solution
Average the four values to get 0.5625.
:::
:::

:::exercise {level=1 check="-2"}
Find the raw dot product between query $(1,2)$ and key D.
:::solution
Key D is $(0,-1)$, giving −2.
:::
:::

:::exercise {level=2}
At $q=(1,0)$ which keys tie for second place?
:::solution
B and D have dot product zero. A scores one and C scores −1 before scaling.
:::
:::

:::exercise {level=2}
What happens if both query components and temperature are doubled?
:::solution
Every logit is unchanged because its numerator and denominator both double. The weights and output remain the same.
:::
:::

:::exercise {level=2}
Increase B's value by 0.1 at the default weights. Estimate the output change.
:::solution
Its contribution rises by $0.1(0.5981)\approx0.0598$, and no other contribution changes.
:::
:::

:::exercise {level=3}
Let one scalar value $v_j$ equal the current output. Show that increasing only its logit leaves the output unchanged.
:::hint
Group the other entries into one weighted mean.
:::
:::solution
The weighted average of the remaining values must also equal $v_j$ because the full average does and $a_j<1$. Changing just its logit rescales the remaining weights proportionally. Their normalised average stays fixed, and combining it with $v_j$ again gives $v_j$.
:::
:::

:::exercise {level=3}
Derive the sensitivity of a scalar attention output to logit $z_j$ with all values fixed.
:::hint
Differentiate the unnormalised weighted sum and its normaliser.
:::
:::solution
Write $o=\sum_i e^{z_i}v_i/\sum_i e^{z_i}$. Differentiating the quotient with respect to $z_j$ gives $a_jv_j-a_jo=a_j(v_j-o)$. A high weight can have little effect when its value is close to the current average.
:::
:::

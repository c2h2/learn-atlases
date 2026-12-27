A cook tests two pancake batters, A and B. Eight times, one spoonful of each goes into the same pan. Batter B produces thicker pancakes on average. Then the cook remembers putting B near the warm centre on six of the eight rounds. Which part of the difference belongs to the recipe?

## Compare within a round {#section-1}

::: definition Matched pair {#paired-1}
A **matched pair** contains one observation under each treatment sharing a circumstance that might otherwise vary. Here each round supplies one A and one B in the same pan at the same time. Measure both heights at the same delay after cooking.
:::

::: definition Signed difference {#paired-2}
Define the response in each pair as the height of B minus the height of A, in millimetres. Use this order even if B is on the cooler spot. Positive means B is thicker. A negative value carries information that would be lost by taking absolute values.
:::

::: example A common shift {#ex-paired-1}
In one round A is 15 mm and B is 19 mm. Suppose a change shared by that round adds 2 mm to both. What happens to the difference?
::: solution
Originally $19-15=4$ mm. Afterwards $21-17=4$ mm. Subtraction removes a common additive shift. A change affecting only one spot survives.
:::
:::

## A position can imitate a recipe {#section-2}

In the diagram, A on the cooler spot starts at 15 mm. Give B a recipe effect $d$ mm wherever it sits. Give whichever pancake sits on the warmer spot an additional $h$ mm. The two effects add and the warm position can also have a negative effect. Actual observations would include variation beyond these two terms.

::: theorem Mean gap across eight pairs {#paired-3}
If B receives the warm position in $k$ rounds, its average advantage from position alone is $(2k/8-1)h$. Add the recipe contribution to predict the observed mean difference $\bar{D}$.
:::

$$
\bar{D}=\frac{k(d+h)+(8-k)(d-h)}8=d+\left(\frac{2k}{8}-1\right)h.
$$

::: proof
With B warm, the difference is $(15+d+h)-15=d+h$. With A warm it is $(15+d)-(15+h)=d-h$. Count how many times each occurs. Adding the eight differences and dividing by eight gives the expression.
:::

::: example The six-round advantage {#ex-paired-2}
Use $d=1$, $h=3$ and $k=6$. Find the mean gap.
::: solution
Six pairs give $1+3=4$ mm. Two give $1-3=-2$ mm. Their mean is $(24-4)/8=2.5$ mm. Only 1 mm comes from the recipe. The position bias contributes the other 1.5 mm.
:::
:::

::: widget paired
effect: 1
hot: 3
share: 6
caption: Read each column as a pair. Save the six-warm case, then move the warm count to four. Keep the recipe effect fixed while varying the position effect through positive and negative settings. Which result stays constant?
:::

::: example An apparent reversal {#ex-paired-3}
Move B to the warm spot only twice while retaining the opening effects. Does it still win?
::: solution
The position bias becomes $-1.5$ mm. The observed difference is $1-1.5=-0.5$ mm. B appears thinner despite a positive recipe effect in the model.
:::
:::

::: quiz
Which assignment cancels any constant additive position effect over eight pairs?

- [ ] B always warm
- [x] B warm in four pairs
- [ ] B warm in the final pair only
::: solution
At four pairs the coefficient multiplying $h$ is zero.
:::
:::

## Turn balance into a protocol {#section-3}

::: example Assign positions before pouring {#ex-paired-4}
How should the cook schedule a repeat?
::: solution
Prepare four assignments with B warm and four with A warm, then shuffle their order. Weigh equal portions, fix the reading time and retain every signed pair difference. Shuffling avoids deliberately putting all warm B assignments early while the batter is fresh.
:::
:::

::: warning
If B reacts to the hot spot more strongly than A, there is a recipe-by-position interaction. Report separate comparisons at each position. The diagram assumes a common position effect and illustrates no sampling noise.
:::

::: history A cup of tea as an experiment (1935)
In The Design of Experiments, Fisher described a test of whether a taster could distinguish the order in which milk and tea were poured. The allocation of cups determines the possible guesses.
:::

::: summary
- Pair the recipes within a pan round.
- Use the same subtraction order.
- Common additive shifts cancel within pairs.
- Balance positions and randomise their order.
- Look for different responses to position before pooling.
:::

## Exercises {#exercises}

::: exercise {#try-paired-1 level=1 check="3"}
A is 14 mm and B is 17 mm. Find the signed difference in mm.
::: solution
Compute $17-14=3$.
:::
:::

::: exercise {#try-paired-2 level=1 check="-2"}
A is 18 mm and B is 16 mm. Find the signed difference in mm.
::: solution
Preserve the order, $16-18=-2$.
:::
:::

::: exercise {#try-paired-3 level=1 check="4"}
How many times should B take the warmer position for exact balance in eight rounds?
::: solution
Half of eight is four.
:::
:::

::: exercise {#try-paired-4 level=2 check="2"}
For $h=4$ and $k=6$, find the position bias in mm.
::: solution
Compute $(12/8-1)4=2$ mm.
:::
:::

::: exercise {#try-paired-5 level=2 check="-3"}
Find the mean difference in mm for $d=1$, $h=4$, $k=0$.
::: solution
B is always cooler, so $d-h=1-4=-3$ mm.
:::
:::

::: exercise {#try-paired-6 level=2 check="1"}
The observed mean is 2.5 mm and the known bias is 1.5 mm. Find the recipe contribution in mm.
::: solution
Subtract bias to get $2.5-1.5=1$ mm.
:::
:::

::: exercise {#try-paired-7 level=3}
B-warm pairs average 5 mm and A-warm pairs average $-1$ mm. Recover both effects under the model.
::: hint
Add the equations $d+h=5$ and $d-h=-1$.
:::
::: solution
Their sum gives $2d=4$, so $d=2$ mm. Substitution gives $h=3$ mm. Each effect has a distinct interpretation.
:::
:::

::: exercise {#try-paired-8 level=3}
The cook weighs one batch per recipe but measures each pancake at five points. Are there five independent recipe trials per pancake?
::: hint
Identify the unit that received the treatment.
:::
::: solution
No. Those readings describe variation across one pancake. Average them by a prespecified rule, retain the round pairing and make independent batches to study variation between mixes.
:::
:::

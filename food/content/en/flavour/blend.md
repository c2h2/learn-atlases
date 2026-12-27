Two jugs on a drinks table have the same sugar-to-acid ratio. One tastes vivid and the other seems watery. The recipe writer copied the ratio into a new notebook but left out the amount of water. What information disappeared?

## Start with grams {#section-1}

Use two imaginary juices. In each 100 g, juice A carries 12 g sugar and 0.5 g of a specified acid. Juice B carries 6 g sugar and 1.5 g of the same acid. Make 100 g of mixed juice first. Any plain water goes in afterwards.

::: definition Blend fraction {#blend-1}
The **blend fraction** $x$ is the mass of A divided by the mass of both juices together, before adding water. If the jug starts with 30 g A and 70 g B, $x=0.30$. The B fraction is $1-x$.
:::

::: theorem Two ingredient balances {#blend-2}
To find the grams of sugar $S$ and acid $D$ contributed by 100 g of blended juice, count each ingredient across both sources. The same blend fraction weights each calculation.
:::

$$
S=12x+6(1-x)=6+6x,\qquad D=0.5x+1.5(1-x)=1.5-x.
$$

::: proof
Each gram of A brings 0.12 g sugar. There are $100x$ grams of A, contributing $12x$ grams. Repeat with $100(1-x)$ grams of B. The same reasoning works for the acid because mixing conserves both masses in our model.
:::

::: example Half and half {#ex-blend-1}
Combine equal masses of the juices. Find both ingredient masses.
::: solution
Fifty grams of A contributes 6 g sugar and 0.25 g acid. Fifty grams of B contributes 3 g sugar and 0.75 g acid. The totals are 9 g sugar and 1 g acid.
:::
:::

## What survives dilution {#section-2}

::: definition Sugar-to-acid ratio {#blend-3}
The **mass ratio** $R=S/D$ tells how many grams of sugar accompany each gram of acid. With $W$ grams of water, the two mass fractions become $S/(100+W)$ and $D/(100+W)$. Dividing these fractions cancels the common denominator.
:::

::: example Two jugs, one ratio {#ex-blend-2}
Add 100 g water to the equal blend. Compare concentrations before and after.
::: solution
Sugar falls from 9% to 4.5% and acid from 1% to 0.5%. Both ratios are nine to one. The same ratio describes many possible pairs of concentrations.
:::
:::

::: widget blend
fruit: 50
water: 0
caption: Keep juice A at 50 g. Save the blend and increase the water. Follow the two concentration bars and the mass ratio below them. Their scales differ, so equal bar lengths would mean different percentages.
:::

::: example Why averaging ratios fails {#ex-blend-3}
A alone has ratio 24 and B alone has ratio 4. Why does an equal blend give 9 instead of 14?
::: solution
B brings three times the acid mass of A. The two ratios therefore receive different acid weights. Compute $(24\times0.25+4\times0.75)/1=9$. Adding the ingredient masses directly is usually simpler.
:::
:::

::: quiz
Which change can raise the sugar-to-acid ratio of the equal blend?

- [ ] Adding plain water
- [ ] Removing half after stirring
- [x] Replacing some B with A
::: solution
A supplies more sugar and less acid per gram. Water and proportional removal leave the ratio alone.
:::
:::

## Design a comparison {#section-3}

::: example One target, two decisions {#ex-blend-4}
Find a 100 g juice blend with ratio 12 and then bring its sugar fraction to 5%.
::: solution
Solve $6+6x=12(1.5-x)$ to get $x=2/3$. This gives 10 g sugar and about 0.833 g acid. For 5% sugar the total must be 200 g. Add 100 g water. The exact blend lies between slider settings.
:::
:::

::: warning
Acid mass fraction and pH are different measurements. The latter depends on hydrogen ion activity, which also depends on acid identity and buffering. Sweetness and sourness can influence each other in perception. The model predicts composition only.
:::

::: history A name for umami (1908)
Kikunae Ikeda identified glutamate as a source of the savoury taste of kombu broth. A specific compound helped make a sensory description testable.
:::

::: summary
- Count sugar and acid in grams first.
- Use the same blending weights for both.
- Water lowers both fractions while preserving their ratio.
- Avoid an unweighted average of component ratios.
- Record concentrations as well as the ratio.
:::

## Exercises {#exercises}

::: exercise {#try-blend-1 level=1 check="24"}
What is the mass ratio in A alone?
::: solution
Divide $12/0.5=24$.
:::
:::

::: exercise {#try-blend-2 level=1 check="4"}
What is the mass ratio in B alone?
::: solution
Divide $6/1.5=4$.
:::
:::

::: exercise {#try-blend-3 level=1 check="75"}
Use 25 g A in a 100 g blend. Find grams of B.
::: solution
The remaining $100-25=75$ g is B.
:::
:::

::: exercise {#try-blend-4 level=2 check="7.5"}
Find the grams of sugar in that blend.
::: solution
Substitute $x=0.25$ to obtain $6+6\times0.25=7.5$ g.
:::
:::

::: exercise {#try-blend-5 level=2 check="6"}
Find the ratio for that blend.
::: solution
Acid weighs $1.5-0.25=1.25$ g. Divide $7.5/1.25=6$.
:::
:::

::: exercise {#try-blend-6 level=2 check="5"}
Add 50 g water to that 100 g blend. Find the sugar percentage.
::: solution
The 7.5 g of sugar in 150 g gives 5%.
:::
:::

::: exercise {#try-blend-7 level=3}
Can water and these two juices alone yield a ratio above 24?
::: hint
Bound sugar and acid separately for 100 g of juice.
:::
::: solution
Sugar cannot exceed 12 g and acid cannot fall below 0.5 g. Their ratio is at most 24. Water leaves that limit unchanged.
:::
:::

::: exercise {#try-blend-8 level=3}
Find a blend with 1.2 g acid and a final sugar percentage of 3%.
::: hint
Find $x$ before the water addition.
:::
::: solution
Set $1.5-x=1.2$, so $x=0.30$. Sugar weighs 7.8 g. At 3% the total must be $7.8/0.03=260$ g. Use 30 g A, 70 g B and 160 g water.
:::
:::

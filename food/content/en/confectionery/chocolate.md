Two thin tiles made from the same chocolate have cooled on the same tray. One releases cleanly, shines under a lamp and snaps in two. The other bends and looks streaky. The ingredient list gives no clue to the difference. How did the cocoa butter become solid?

## One fat, several arrangements {#section-1}

::: definition Polymorphism {#chocolate-1}
**Polymorphism** is the ability of a substance to form several crystal structures. Cocoa butter contains a mixture of fats whose molecules can pack in different ways. Different arrangements can melt differently and give the finished chocolate different mechanical properties.
:::

::: definition Tempering {#chocolate-2}
**Tempering** guides the formation and distribution of cocoa butter crystals through controlled heating, cooling and mixing. Chocolate makers commonly aim to encourage form V crystals, associated with gloss and a clean snap in a well-made bar. Appearance depends on mould finish and storage too.
:::

One way to supply organised starting points is to introduce pieces of previously tempered chocolate. A surviving crystal offers a surface on which more molecules can arrange themselves. The seed pieces also carry sugar, cocoa solids and fat that may melt. We need to separate these masses.

::: example The mass printed on the scale {#ex-chocolate-1}
Add 50 g of seed chocolate to 200 g of a melted base. What fraction of the blend came from the pieces?
::: solution
The blend weighs 250 g. The pieces supply $50/250=20\%$ of the blend. This figure includes every ingredient in the pieces, so it overstates the amount of seed crystals.
:::
:::

## Count what survives {#section-2}

::: theorem An illustrative seed budget {#chocolate-3}
Suppose 32% of the added chocolate is candidate seed fat. Let $s$ be grams of pieces added and $p$ the fraction of that fat still present as useful seed crystals at the observation point. The base initially contributes no such seeds. The surviving fraction of the entire blend is $f$.
:::

$$
f=\frac{0.32\,s\,p}{200+s}.
$$

::: proof
There are two successive selections. Of $s$ grams first select $0.32s$ grams of fat. Of that amount keep the fraction $p$. Any seed fat that melts remains in the blend, so all $s$ grams still contribute to the denominator.
:::

::: example The default tile {#ex-chocolate-2}
At 40% survival, how much of the 50 g addition remains as seed fat?
::: solution
Candidate fat weighs $0.32\times50=16$ g. Of that, $16\times0.40=6.4$ g survives. Dividing by 250 g gives a blend fraction of 2.56%.
:::
:::

::: widget chocolate
seeds: 50
solid: 40
caption: Save the default tile. Lower survival to zero without changing the mass added. The diamonds disappear while blend mass stays fixed. Reset, double the pieces and compare the change in mass with the change in percentage.
:::

::: example Twice the pieces {#ex-chocolate-3}
At 100 g added and 40% survival, does the final seed fraction double?
::: solution
The surviving mass doubles to 12.8 g, but the blend now weighs 300 g. The fraction is about 4.27%. Twice 2.56% would require 5.12%. The extra mass in the denominator matters.
:::
:::

::: quiz
At fixed piece mass, what halves the model seed fraction?

- [ ] Doubling the number of fragments with the same total mass
- [x] Halving the survival fraction
- [ ] Changing the shape of the mould
::: solution
Survival enters as a simple multiplier. Fragment size and mould geometry are outside the formula.
:::
:::

## What the thermometer misses {#section-3}

::: example Two routes to the same temperature {#ex-chocolate-4}
Two mixtures end at the same measured temperature after different cooling histories. Must their surviving crystal fractions match?
::: solution
A reading at one instant cannot reveal how many crystals melted at an earlier stage or how many grew afterwards. The diagram treats survival as an input. A prediction would need a model of crystal formation and melting over time.
:::
:::

::: warning
The diamonds represent mass in coarse steps. They do not show real crystals or identify a polymorph. The assumed 32% and the survival control are for calculation practice. The model cannot certify temper or prescribe a temperature programme.
:::

::: history Cocoa butter crystal forms (1966)
R. L. Wille and E. S. Lutton published a six-form classification of cocoa butter. The form numbers used by chocolate makers help them describe the effect of tempering.
:::

::: summary
- Crystal packing affects texture.
- Seed chocolate includes ingredients other than cocoa butter.
- Multiply candidate fat by its surviving fraction.
- Keep melted fat in the blend mass.
- Temperature history matters to crystallisation.
:::

## Exercises {#exercises}

::: exercise {#try-chocolate-1 level=1 check="280"}
Add 80 g pieces to the base. Find blend grams.
::: solution
The sum is $200+80=280$ g.
:::
:::

::: exercise {#try-chocolate-2 level=1 check="8"}
At 32%, how many grams of candidate fat are in 25 g pieces?
::: solution
Multiply $25\times0.32=8$ g.
:::
:::

::: exercise {#try-chocolate-3 level=1 check="4"}
Half of those 8 g survives. How many grams is that?
::: solution
Half of eight is four.
:::
:::

::: exercise {#try-chocolate-4 level=2 check="3.2"}
At 50 g pieces and 50% survival, find the surviving percentage of the blend.
::: solution
Eight grams out of 250 gives a fraction of $8/250=0.032$, or 3.2%.
:::
:::

::: exercise {#try-chocolate-5 level=2 check="75"}
Of 16 g candidate fat, 12 g remains. Find survival as a percentage.
::: solution
Divide $12/16=0.75$, or 75%.
:::
:::

::: exercise {#try-chocolate-6 level=2 check="0"}
How many grams survive if all the seed fat melts?
::: solution
The survival multiplier is zero. The fat still counts towards the blend's mass.
:::
:::

::: exercise {#try-chocolate-7 level=3}
With 50% survival, how many grams of pieces would give 4% surviving seed fat in this model?
::: hint
Remember that the mass of the addition changes the denominator.
:::
::: solution
Solve $0.16s=0.04(200+s)$. This gives $0.12s=8$ and $s\approx66.67$ g, between two slider settings.
:::
:::

::: exercise {#try-chocolate-8 level=3}
Can a 50 g addition yield a blend with 8% surviving seed fat?
::: hint
Test the upper bound at complete survival.
:::
::: solution
Even all 16 g of candidate fat would give $16/250=6.4\%$. Reaching 8% would require 20 g surviving, more than the available fat.
:::
:::

Two sealed jars contain the same amount of a fragrant compound. One holds a clear water-based liquid and the other a layer of oil above water. Imagine drawing a millilitre of air from each jar. Does each sample carry the same amount of the compound?

## Share a molecule among three phases {#section-1}

::: definition Headspace {#aroma-1}
The **headspace** is the gas above the contents of a container. A volatile substance can travel from the food into this gas and back again. At equilibrium molecules still cross the boundaries, while the average amount in each phase stays steady.
:::

::: definition Partition coefficient {#aroma-2}
A **partition coefficient** is a ratio of equilibrium concentrations in two phases. In this model the water concentration is $C$ micrograms per millilitre, oil concentration is $KC$ and air concentration is $0.1C$. The coefficient $K$ compares equal volumes of oil and water at a fixed temperature.
:::

::: example A small oil layer can dominate {#ex-aroma-1}
A jar contains 80 mL water, 20 mL oil and 100 mL air. At $K=10$, how much aroma is in oil relative to water?
::: solution
Each millilitre of oil holds ten times as much. There are only a quarter as many millilitres of oil, so the amount ratio is $10\times20/80=2.5$. Concentration and amount give different ratios.
:::
:::

## Fit one milligram into the jar {#section-2}

::: theorem Conservation across phases {#aroma-3}
Fix the total at 1 mg, or 1,000 micrograms. Use $W$, $O$ and $H$ for water, oil and headspace volumes in millilitres. The two liquids always total 100 mL. Each phase holds its volume times its concentration.
:::

$$
1000=CW+KCO+0.1CH,\qquad C=\frac{1000}{W+KO+0.1H}.
$$

::: proof
Regard 1 mL oil as holding as much aroma as $K$ mL water and 1 mL air as holding as much as 0.1 mL water. The denominator counts the equivalent millilitres of water. Divide the total amount by that capacity to find $C$.
:::

::: example Read the gas sample {#ex-aroma-2}
Use the opening oil jar. Find the amount in one millilitre of air and the share in the entire headspace.
::: solution
The denominator is $80+200+10=290$. Air concentration is $100/290\approx0.3448$ micrograms per millilitre. The 100 mL headspace contains about 34.48 micrograms, or 3.45% of the total.
:::
:::

::: widget aroma
oil: 20
affinity: 10
air: 100
caption: Save the oil jar and set oil to zero. Compare the amount per mL of air. Reset and increase headspace to 400 mL. Watch the purple bar and the concentration move in opposite directions.
:::

::: example Replace oil with water {#ex-aroma-3}
At 100 mL headspace, what happens if all 100 mL of liquid is water?
::: solution
The denominator falls to $100+10=110$. The air now holds about 0.9091 micrograms per millilitre. The same total aroma gives a richer gas sample because the high-affinity oil is gone.
:::
:::

## A larger space for gas {#section-3}

::: example More in total, less per breath {#ex-aroma-4}
Return to the 20 mL oil case and increase the headspace to 400 mL. Compare with the first gas sample.
::: solution
The denominator becomes $80+200+40=320$. Air holds 0.3125 micrograms per millilitre, less than before. Four hundred millilitres now contain 125 micrograms in all, much more than 34.48.
:::
:::

::: quiz
What happens if $K=1$ and some water is replaced by an equal volume of oil?

- [ ] The air concentration doubles
- [x] It stays fixed
- [ ] All aroma enters the oil
::: solution
The sum $W+KO$ stays at 100 mL, so at fixed headspace the denominator stays fixed.
:::
:::

::: warning
Opening the jar removes gas and disturbs equilibrium. A real aroma contains many molecules with different affinities and odour thresholds. A prediction for one compound in a sealed jar cannot tell us how strongly a whole dish will smell over time.
:::

::: history A family of smell receptors (1991)
Linda Buck and Richard Axel reported a large gene family encoding candidate odour receptors. Distinguishing odours involves patterns of receptor activity.
:::

::: summary
- Name the liquid and gas volumes.
- Specify which way a partition ratio is defined.
- Multiply concentration by volume for each amount.
- Conserve the total across phases.
- Distinguish headspace amount from concentration in a sample.
:::

## Exercises {#exercises}

::: exercise {#try-aroma-1 level=1 check="1000"}
How many micrograms are in 1 mg?
::: solution
A milligram contains one thousand micrograms.
:::
:::

::: exercise {#try-aroma-2 level=1 check="65"}
The liquid has 35 mL of oil. How many mL of water remain?
::: solution
Subtract $100-35=65$ mL.
:::
:::

::: exercise {#try-aroma-3 level=1 check="18"}
At $C=3$ and $K=6$, find oil concentration in micrograms per mL.
::: solution
Multiply $KC=6\times3=18$.
:::
:::

::: exercise {#try-aroma-4 level=2 check="200"}
Compute the denominator for 50 mL water, 50 mL oil, $K=2$ and 500 mL air in a larger jar.
::: solution
Add $50+100+50=200$ equivalent mL.
:::
:::

::: exercise {#try-aroma-5 level=2 check="0.5"}
Use that denominator to find micrograms per mL of air.
::: solution
Water concentration is $1000/200=5$. Air concentration is one tenth of this, or 0.5.
:::
:::

::: exercise {#try-aroma-6 level=2 check="25"}
The same 500 mL headspace holds what percentage of the total?
::: solution
It holds $500\times0.5=250$ micrograms out of 1,000, or 25%.
:::
:::

::: exercise {#try-aroma-7 level=3}
How much oil gives equal amounts in water and oil at $K=4$?
::: hint
Set $KO=W$ and use the liquid volume constraint.
:::
::: solution
Solve $4O=100-O$ to get 20 mL oil and 80 mL water. Headspace volume does not affect this equality.
:::
:::

::: exercise {#try-aroma-8 level=3}
Double the total compound in a sealed jar while keeping every volume and coefficient fixed. Which shares change?
::: hint
Consider the numerator in each concentration.
:::
::: solution
Every concentration doubles and every phase amount doubles. Dividing by the doubled total leaves each share unchanged, within the assumed linear model.
:::
:::

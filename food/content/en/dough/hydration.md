The dumpling maker's notebook says “water 50%”. An assistant weighs 300 g water for a 600 g batch of wrappers. The resulting dough is far wetter than expected. Both people thought they knew what half meant. They divided by different masses.

## Pick a reference mass {#section-1}

::: definition Baker's percentage {#hydration-1}
A **baker's percentage** expresses an ingredient's mass relative to the total flour mass. Flour is always listed at 100%. When several flours are blended, add their masses first to find the reference amount.
:::

::: definition Hydration {#hydration-2}
For a dough of flour and water only, let $F$ denote flour mass and $W$ added water. The **hydration** written as a percentage is $100W/F$. This describes the formula and does not measure all the water already present in the flour.
:::

::: example The maker's recipe {#ex-hydration-1}
Read 50% hydration for 400 g flour. What fraction of the resulting dough is added water?
::: solution
Water is $0.50\times400=200$ g. The dough weighs 600 g. Added water occupies $200/600=1/3$ of the total mass, about 33.33%. The two baker's percentages add to 150%.
:::
:::

::: example The assistant's recipe {#ex-hydration-2}
What hydration results from making the same total mass half water?
::: solution
The remaining 300 g is flour. The ratio $300/300$ is one, so the hydration is 100%. To make this dough 50% hydration without removing water, it would take another 300 g flour.
:::
:::

::: widget hydration
flour: 400
water: 50
caption: Save 400 g flour at 50%. The top bars each use flour as their reference. The lower bar fills the same width for every batch. Move only the flour control, then only hydration. Which change affects the split in the lower bar?
:::

## Count wrappers first {#section-2}

::: theorem Work backwards from dough mass {#hydration-3}
Write the hydration as a decimal $h$ so that $W=hF$. If each of $n$ wrappers uses $p$ grams and there is no loss, the target mass is $M=np$. Divide the total by $1+h$ to get flour, then find water by subtraction.
:::

$$
M=(1+h)F,\qquad F=\frac{np}{1+h},\qquad W=M-F.
$$

::: proof
Start with $F$ grams of flour. Each gram is accompanied by $h$ grams of water, so each flour gram produces $1+h$ grams of dough. The number of flour grams required is therefore the target dough mass divided by this yield per gram.
:::

::: example Three trays of twelve {#ex-hydration-3}
Plan for 36 wrappers weighing 12 g each at 50% hydration.
::: solution
The total is $36\times12=432$ g. Divide by 1.5 to obtain 288 g flour and subtract from 432 to find 144 g water. The check is $144/288=0.5$.
:::
:::

::: quiz
A new batch doubles the flour and the added water. Which quantity stays fixed?

- [ ] Number of full wrappers
- [ ] Mass of water
- [x] Hydration
::: solution
Both numerator and denominator grow by the same factor, leaving the ratio unchanged.
:::
:::

## Leave room for the bench {#section-3}

::: example A small offcut {#ex-hydration-4}
Mix 350 g flour at 52% hydration. How many complete 12 g portions can be cut?
::: solution
Add $350\times0.52=182$ g water to get 532 g dough. Forty-four portions use 528 g. The remaining 4 g cannot make another full portion. A 6 g handling loss would leave 526 g, enough for only 43.
:::
:::

To compare two doughs, use flour from the same bag. Record how much water reaches the bowl, the mixing and resting intervals, and the flour used for dusting. Roll equal masses to the same diameter. Note the force needed and whether the disc springs back after lifting the pin.

::: warning
Equal hydration can give different handling properties. Flour composition, water temperature and resting time affect how a sheet stretches. A count based on mass alone cannot tell whether a wrapper will seal around a filling.
:::

::: history Washing wheat flour (1745)
Jacopo Beccari’s account of separating a cohesive portion from wheat flour appeared in print. A bowl of dough contains components with very different behaviour in water.
:::

::: summary
- Flour is the reference for baker's percentages.
- Compare added water with flour for hydration.
- Compare water with total mass for its dough fraction.
- Divide the target mass by one plus decimal hydration.
- Round complete portions down.
:::

## Exercises {#exercises}

::: exercise {#try-hydration-1 level=1 check="180"}
At 60% hydration with 300 g flour, how many grams of water are added?
::: solution
Take $0.60\times300=180$ g.
:::
:::

::: exercise {#try-hydration-2 level=1 check="55"}
Give the hydration percentage of 220 g water with 400 g flour.
::: solution
Divide $220/400=0.55$, or 55%.
:::
:::

::: exercise {#try-hydration-3 level=1 check="50"}
How many complete 12 g wrappers fit in 600 g dough?
::: solution
Divide $600/12=50$.
:::
:::

::: exercise {#try-hydration-4 level=2 check="480"}
Find the grams of flour for 720 g dough at 50%.
::: solution
The total is 1.5 times the flour, giving $720/1.5=480$ g.
:::
:::

::: exercise {#try-hydration-5 level=2 check="37.5"}
At 60% hydration what percentage of the dough is added water?
::: solution
For each 100 g flour there are 60 g water in 160 g dough. The fraction is 37.5%.
:::
:::

::: exercise {#try-hydration-6 level=2 check="42"}
A 520 g dough loses 10 g on the bench. Find the number of full 12 g portions.
::: solution
Of 510 g left, 42 portions use 504 g and 6 g remains.
:::
:::

::: exercise {#try-hydration-7 level=3}
Two flours contribute 240 g and 160 g. Hydration is 55% and 30 g of the water is held back. Find the first water addition.
::: hint
Work with the combined flour mass.
:::
::: solution
Water totals $0.55\times400=220$ g. Subtract the reserve to get a first addition of 190 g.
:::
:::

::: exercise {#try-hydration-8 level=3}
A dough of 400 g flour and 200 g water picks up 8 g dusting flour. How much more water would restore the original ratio?
::: hint
Apply the ratio just to the newly added flour.
:::
::: solution
The extra 8 g flour calls for 4 g water. The restored ratio is $204/408=0.5$. The way that water is incorporated may still affect the sheet.
:::
:::

A bowl starts with 200 mL of cream. After whisking, it holds 500 mL of foam. One cook says the volume gained 150%. Another says the foam is 60% air. Both can be right, even with exactly the same set of measurements.

## A gas dispersed in cream {#section-1}

Whisking brings air into the liquid and divides it into bubbles. Proteins can collect at the boundaries. In whipped dairy cream, partially joined fat droplets also help support the bubbles. As the structure forms, a spoonful can stand up where the plain liquid would have spread.

::: definition Overrun {#foam-1}
**Overrun** compares volume gained with the original volume of unwhipped base $B$. Assume that the increase $A$ is air volume and that no liquid has drained away. As a decimal the overrun is $O=A/B$. It can exceed one.
:::

::: definition Air volume fraction {#foam-2}
The **air fraction** $\phi$ compares the volume of air with the entire foam, giving $\phi=A/(A+B)$. A finite quantity of air mixed with a positive volume of base always gives a fraction below one.
:::

::: example Reconcile the two cooks {#ex-foam-1}
Find the two percentages for the opening bowl.
::: solution
Air occupies $500-200=300$ mL. Compare with the original 200 mL to get $300/200=1.5$, or 150% overrun. Compare instead with the final 500 mL to get $300/500=0.60$, or 60% air.
:::
:::

::: widget foam
base: 200
air: 300
caption: Save the opening bowl with Compare. Move added air to 200 mL while leaving the base at 200 mL. Now double both volumes. Compare the percentages with the heights of the two columns.
:::

## Convert between descriptions {#section-2}

::: theorem Two fractions and a density ratio {#foam-3}
Assume the mass of incorporated air is negligible. The ratio of foam density to base density is the liquid volume fraction $1-\phi$. Overrun and air fraction then relate to the same relative density.
:::

$$
\phi=\frac{O}{1+O},\quad O=\frac{\phi}{1-\phi},\quad \frac{\rho_{\rm foam}}{\rho_{\rm base}}=\frac{1}{1+O}.
$$

::: proof
Divide both parts of $A/(A+B)$ by $B$ to obtain $O/(1+O)$. For a common mass $m$, divide the two densities, $m/(A+B)$ and $m/B$. The mass cancels, leaving $B/(A+B)$.
:::

::: example A recipe asks for 75% air {#ex-foam-2}
How much overrun is required?
::: solution
The remaining liquid fraction is 25%. Divide $0.75/0.25=3$, or 300% overrun. Each original cup becomes four cups in this ideal calculation.
:::
:::

::: example A level cup on the scales {#ex-foam-3}
An equal-volume cup contains 98 g unwhipped cream or 49 g foam after subtracting the cup. Estimate air fraction.
::: solution
Equal volumes turn the mass ratio $49/98=0.5$ into the density ratio. The liquid occupies half the foam volume. Air accounts for the other 50%.
:::
:::

::: quiz
What does 100% overrun mean?

- [ ] All the foam is air
- [x] The final volume is double the starting volume
- [ ] The final mass doubles
::: solution
The added volume equals the original volume. Air and liquid each account for half the final volume.
:::
:::

## Observe what happens on standing {#section-3}

::: example A shrinking bowl {#ex-foam-4}
The initial 500 mL foam settles to 400 mL with all 200 mL of base still in the foam. Find the new overrun.
::: solution
There are 200 mL of air left. Dividing by the original 200 mL gives 100% overrun. A fall of 100 mL in volume has removed one third of the original air volume.
:::
:::

::: warning
Do not compress the foam to fill a measuring cup. Take equal volumes gently and weigh them promptly. If liquid drains into a pool, weigh the pool separately. A scoop taken only from the top may no longer represent the batch.
:::

::: history Motion as a measuring tool (1905)
Albert Einstein related Brownian diffusion to temperature, viscosity and particle size. Watching many tiny displacements can reveal a physical property of a dispersion.
:::

::: summary
- Compare expansion with starting volume for overrun.
- Compare air with finished volume for air fraction.
- Use decimal fractions in the conversion.
- Equal-volume mass ratios give density ratios.
- Account for drainage and compression.
:::

## Exercises {#exercises}

::: exercise {#try-foam-1 level=1 check="150"}
A 250 mL base becomes 400 mL. How many mL of air entered?
::: solution
Subtract $400-250=150$ mL.
:::
:::

::: exercise {#try-foam-2 level=1 check="60"}
Find the overrun percentage for that batch.
::: solution
Divide $150/250=0.60$, or 60%.
:::
:::

::: exercise {#try-foam-3 level=1 check="37.5"}
Find the air percentage of the finished batch.
::: solution
Use the final denominator, $100\times150/400=37.5$.
:::
:::

::: exercise {#try-foam-4 level=2 check="300"}
A 120 mL base reaches 150% overrun. Find final mL.
::: solution
Add $1.5\times120=180$ mL air to obtain 300 mL.
:::
:::

::: exercise {#try-foam-5 level=2 check="40"}
Air accounts for 60% of a foam. If a cup of base weighs 100 g, find grams per identical cup of foam.
::: solution
The liquid fraction is 40%, giving 40 g.
:::
:::

::: exercise {#try-foam-6 level=2 check="25"}
A cup holds 80 g base or 64 g foam. Find the overrun percentage.
::: solution
The density ratio is 0.8. Take $1/0.8-1=0.25$, or 25%.
:::
:::

::: exercise {#try-foam-7 level=3}
Mix 100 mL of foam with 50% air and 200 mL with 20% air without losing bubbles. Find the combined air fraction.
::: hint
Add air volumes before dividing.
:::
::: solution
Air totals $50+40=90$ mL across 300 mL. The combined share is 30%. An ordinary average would ignore the unequal portions.
:::
:::

::: exercise {#try-foam-8 level=3}
The opening bowl drains 40 mL of liquid into a separate pool without losing air. Find the air fraction in the foam above the pool.
::: hint
Remove drainage from the denominator.
:::
::: solution
The remaining foam contains 160 mL base and 300 mL air. Air occupies $300/460$, about 65.2% of that foam, despite no new air entering.
:::
:::

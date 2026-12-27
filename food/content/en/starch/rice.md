The lid comes off a pot of rice. The surface looks dry, yet the rice now weighs much more than it did before cooking. In a second pot a shallow pool remains. Does the wetter-looking pot necessarily contain heavier grains?

## Sort the added water {#section-1}

::: definition Starting mass {#rice-1}
Begin with 150 g of uncooked rice as weighed. This includes whatever water the grains already contained. We track only water added after this weighing. If rinsing leaves drops among the grains, those drops belong to the added water too.
:::

::: definition Retained and free water {#rice-2}
Call the water that stays with the grains after a specified drain **retained water**. The separate liquid recovered in the drain is **free water** in this experiment. Some water on the grain surfaces will count as retained. The measurement depends on the draining method.
:::

::: example The lid and the scales {#ex-rice-1}
A pot receives 260 g of water and loses 30 g to the room. Find the mass still in the pot, excluding the pan and lid.
::: solution
Of the added water, $260-30=230$ g remains. Adding 150 g rice gives 380 g. That number counts any liquid between grains as well as the grains themselves.
:::
:::

## Give the model a limit {#section-2}

As starch in a grain heats in the presence of water, its granules can swell and lose some of their ordered structure. The texture changes. The amount a batch retains depends on the grain, the heating history and the way water reaches the interior. A single limit lets us study the bookkeeping before tackling these details.

::: theorem A capped water balance {#rice-3}
For this imaginary batch suppose the most added water the drained grains can hold is 220 g. Let $A$ be water added and $L$ the loss. The available mass $W=A-L$ splits into retained mass $R$ and free mass $F$.
:::

$$
R=\min(W,220),\qquad F=W-R.
$$

::: proof
Below the cap, every available gram can stay with the grains, so $R=W$ and $F=0$. Above the cap, $R$ stays at 220 and every further gram enters the pool. At exactly 220 g the two descriptions agree. This is why the drained mass curve has a corner there.
:::

::: example Separate the first pot {#ex-rice-2}
How much of the 380 g should be weighed as drained rice?
::: solution
The model retains 220 of the available 230 g. The rice weighs $150+220=370$ g. The other 10 g is free liquid. Recombining the two portions returns the 380 g total.
:::
:::

::: widget rice
added: 260
lost: 30
caption: Save the first pot with Compare. Keep losses at 30 g. Step the water added down through 260, 250 and 240 g, then up to 300 g. Identify where the drained mass stops responding to another spoonful.
:::

::: example A wet-looking pot {#ex-rice-3}
Compare the 260 g addition with a 300 g addition at identical loss.
::: solution
Both reach the limit, so both have 370 g drained rice. The second has $300-30-220=50$ g free water. Its extra 40 g all appears in the pool.
:::
:::

::: quiz
At 200 g added and 30 g lost, what happens to 5 additional grams if the loss stays fixed?

- [ ] They all collect in a pool
- [x] They all increase the drained mass
- [ ] They all evaporate
::: solution
Only 170 g was available before the addition. There is space below the 220 g cap.
:::
:::

## Compare kitchens fairly {#section-3}

::: example An overlooked rinse {#ex-rice-4}
The scale reads 170 g after rinsing the original rice. A further 220 g goes in and 30 g escapes. Assume no solids washed away. Predict the drained mass.
::: solution
The rinse added 20 g. Total added is 240 g, leaving 210 g available. All is retained for a final 360 g. Omitting the rinse would understate the prediction by 20 g.
:::
:::

::: warning
The sharp corner at 220 g is a teaching assumption. It supplies neither a recommended rice ratio nor a test for texture. In a real comparison keep the variety, starting mass and drain interval fixed, and check for dry matter in the discarded liquid.
:::

::: history A blue colour from starch (1814)
Jean-Jacques Colin and Henri-François Gaultier de Claubry reported the colour produced by iodine in the presence of starch. A change in colour became a useful analytical sign.
:::

::: summary
- Define the first weighing.
- Count the water left by rinsing.
- Subtract vapour that escapes.
- Split remaining water between grains and pool.
- Keep the draining method the same.
:::

## Exercises {#exercises}

::: exercise {#try-rice-1 level=1 check="200"}
Add 240 g and lose 40 g. How many grams remain of the addition?
::: solution
Subtract $240-40=200$ g.
:::
:::

::: exercise {#try-rice-2 level=1 check="370"}
What is the maximum drained mass in grams in the model?
::: solution
The starting 150 g plus 220 g retained gives 370 g.
:::
:::

::: exercise {#try-rice-3 level=1 check="0"}
With 180 g available, how much free water is there in grams?
::: solution
All 180 g fits under the cap, so the pool is empty.
:::
:::

::: exercise {#try-rice-4 level=2 check="250"}
At a loss of 30 g, what is the smallest addition in grams that reaches the cap?
::: solution
Replace the loss and supply the full capacity, $30+220=250$ g.
:::
:::

::: exercise {#try-rice-5 level=2 check="60"}
Add 320 g and lose 40 g. Find the free water in grams.
::: solution
Of 280 g available, 220 g stays with the grains and 60 g remains free.
:::
:::

::: exercise {#try-rice-6 level=2 check="35"}
The whole contents weigh 355 g after 240 g was added. Find the loss in grams.
::: solution
The starting total was 390 g. Subtract 355 to get a loss of 35 g.
:::
:::

::: exercise {#try-rice-7 level=3}
Drained rice weighs 350 g. A separate pool weighs 15 g. Is this pair consistent with the model?
::: hint
Infer retention first.
:::
::: solution
The rice retained 200 g, below the cap. The model requires zero pool there. Check the assumed capacity, the drain method and whether all grains had access to the water.
:::
:::

::: exercise {#try-rice-8 level=3}
Two trials give 370 g drained rice each. Can we recover how much water each lost?
::: hint
Construct two sets of inputs.
:::
::: solution
Adding 250 g and losing 30 g or adding 300 g and losing 60 g both fill the grains to the limit. The loss is undetermined without further measurements.
:::
:::

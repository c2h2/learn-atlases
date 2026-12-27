A cook moves a hot pan to an unheated stand and tips in a small bowl of cool vegetables. Two people argue about what will happen. One points to the heavy metal pan. The other points to all the water inside the vegetables. Which has more influence on the final temperature?

## Compare whole objects {#section-1}

::: definition Heat capacity {#pan-1}
The **heat capacity** $C=mc$ of a whole object tells us how many joules it takes to warm that object by one degree. A cold object with a large heat capacity can take up a lot of energy while warming only slightly.
:::

Use a model metal with specific heat 500 J per kilogram per degree and a watery ingredient with specific heat 4 J per gram per degree. Watch the mass units. A kilogram of this ingredient needs eight times as much energy per degree as a kilogram of this metal.

::: example The surprising tie {#ex-pan-1}
Which has the larger heat capacity, a 2 kg pan or 250 g of the ingredient?
::: solution
The pan has $2\times500=1000$ J per degree. The food has $250\times4=1000$ J per degree. They tie despite a large difference in mass.
:::
:::

## Find the meeting point {#section-2}

::: definition Thermal equilibrium {#pan-2}
Objects in **thermal equilibrium** have no net heat flow between them. In this model the entire pan and all the food eventually reach one temperature $T$. We ignore the stand, air, evaporation and any other source of energy.
:::

::: theorem Energy balance after contact {#pan-3}
Let $A$ be the heat capacity of the pan at 95 °C and $B$ that of the ingredient at 15 °C. Heat lost by the pan equals heat gained by the food. Collect terms containing $T$ to obtain a weighted average.
:::

$$
A(95-T)=B(T-15),\qquad T=\frac{95A+15B}{A+B}.
$$

::: proof
Expanding the balance gives $95A-AT=BT-15B$. Put both terms containing $T$ together to get $(A+B)T=95A+15B$. Because $A$ and $B$ are positive, the result always lies between the starting temperatures. This gives a quick check on the arithmetic.
:::

::: example Halfway between {#ex-pan-2}
Find the common temperature and energy exchanged for the tied pair.
::: solution
Equal weights give $(95+15)/2=55$ °C. The pan drops 40 degrees and releases $1000\times40=40000$ J. The food warms by 40 degrees and absorbs exactly 40 kJ.
:::
:::

::: widget pan
metal: 2
food: 250
caption: Save the tied pair, then slide the food mass to 500 g. Follow the point where the lines meet. The lines connect starting and final readings. Their slopes do not measure the speed of heating.
:::

::: example A crowded pan {#ex-pan-3}
Double the food while keeping the 2 kg pan. Which side undergoes the larger temperature change?
::: solution
The food now has twice the heat capacity of the pan. The balance gives $T=(95+2\times15)/3\approx41.67$ °C. The pan cools by 53.33 degrees and the food warms by just 26.67.
:::
:::

::: quiz
Suppose both masses double. Which quantity doubles?

- [ ] The final temperature
- [ ] The fall in pan temperature
- [x] The energy exchanged
::: solution
The heat capacities double together. Their ratio stays fixed so the temperature changes stay fixed too.
:::
:::

## What a second batch changes {#section-3}

::: example A fresh start for each half {#ex-pan-4}
Split the 500 g into two lots and restore the empty pan to 95 °C before the second. Compare total heat delivered to the food.
::: solution
Each lot takes 40 kJ, giving 80 kJ in all. The single crowded batch takes about 53.33 kJ. Restoring the pan supplies extra energy between batches. Without that step the second lot meets a cooler pan.
:::
:::

::: warning
A real pan on a burner receives energy throughout cooking. Wet surfaces also shed water and the pan can be hotter in the middle. The meeting point alone cannot predict browning or safe doneness. See [[confectionery/brown|the wet surface model]] for a different energy budget.
:::

::: history A question about heat engines (1824)
Sadi Carnot examined how a temperature difference can drive a machine. Cooking poses a related accounting question about the energy delivered to food.
:::

::: summary
- Multiply specific heat by the whole mass.
- Use compatible mass units.
- Balance the two heat transfers.
- The final temperature lies nearer the larger heat capacity's starting temperature.
- Record reheating between batches.
:::

## Exercises {#exercises}

::: exercise {#try-pan-1 level=1 check="750"}
Find the heat capacity of a 1.5 kg pan in joules per degree.
::: solution
Multiply $1.5\times500=750$.
:::
:::

::: exercise {#try-pan-2 level=1 check="125"}
How many grams of food match a 1 kg pan's heat capacity?
::: solution
The pan has 500 J per degree. Divide by 4 to obtain 125 g.
:::
:::

::: exercise {#try-pan-3 level=1 check="20"}
A 2 kg pan drops 20 degrees. How many kilojoules does it release?
::: solution
It releases $1000\times20=20000$ J, or 20 kJ.
:::
:::

::: exercise {#try-pan-4 level=2 check="75"}
Pan capacity is three times food capacity. Find $T$ in degrees Celsius.
::: solution
Weight the hot starting point three times, $(3\times95+15)/4=75$.
:::
:::

::: exercise {#try-pan-5 level=2 check="35"}
Reverse that ratio. What is $T$ now?
::: solution
The cold starting point gets three times the weight, $(95+3\times15)/4=35$ °C.
:::
:::

::: exercise {#try-pan-6 level=2 check="4"}
How heavy a pan in kilograms would balance 500 g food at 55 °C?
::: solution
The target is halfway, so capacities must match. Divide $500\times4$ by 500 to obtain 4 kg.
:::
:::

::: exercise {#try-pan-7 level=3}
Remove the first 250 g lot from the 2 kg pan at equilibrium and immediately replace it with fresh food of the same mass at 15 °C. Predict the second final temperature.
::: hint
The pan starts the second contact at 55 °C.
:::
::: solution
The capacities still match. Their new average is $(55+15)/2=35$ °C. The second lot receives 20 kJ.
:::
:::

::: exercise {#try-pan-8 level=3}
A measured final temperature exceeds both starting readings. Which assumption requires investigation?
::: hint
Examine the weights in the formula.
:::
::: solution
Two positive weights can only give a value between the readings. Look for a continuing heat source, an unmeasured hot region or a faulty probe.
:::
:::

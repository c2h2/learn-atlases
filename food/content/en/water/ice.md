Put 60 g of ice in one glass of tea and 60 g of liquid water in another. Both additions start at 0 °C. Once stirred and left to reach equilibrium in insulated glasses, the drinks can end up at strikingly different temperatures. The difference is hidden in the change of state.

## Spend the energy in order {#section-1}

::: definition Latent heat of fusion {#ice-1}
The **specific latent heat of fusion** is the energy needed to melt a unit mass of solid at its melting point. Take $L=334$ J per gram for ice. During melting at ordinary pressure, ice and water can coexist near 0 °C while energy continues to enter.
:::

::: definition Available energy {#ice-2}
Imagine cooling 250 g of unsweetened tea from $T$ degrees Celsius to zero. Treat it as water with specific heat $c=4.18$ J per gram per degree. This gives a budget of $E=250cT$ joules. Ignore heat from the glass and the room.
:::

::: example First check the bill for melting {#ex-ice-1}
Can tea at 25 °C melt 60 g of ice at 0 °C?
::: solution
Cooling the tea to zero would release $250\times4.18\times25=26125$ J. Melting the ice takes $60\times334=20040$ J. The tea has enough energy with 6,085 J to spare.
:::
:::

::: theorem Two possible endings {#ice-3}
For $m$ grams of ice, compare $E$ with $mL$. If $E<mL$, only $E/L$ grams melt and the mixture settles at zero degrees. Otherwise all the ice melts and the excess energy warms the combined liquid mass.
:::

$$
T_{\rm final}=\frac{E-mL}{(250+m)c}\quad\text{if } E\ge mL.
$$

::: proof
Cooling the tea to zero is an imaginary path for the energy balance. When all the ice melts, the same final state can be calculated by spending $mL$ joules at zero and then sharing $E-mL$ over both liquids. If that remainder would be negative, the energy runs out during the melting step.
:::

::: example Reunite the liquids {#ex-ice-2}
Find the final temperature with 60 g ice.
::: solution
Share the 6,085 J among all $250+60=310$ g. Divide by $310\times4.18$ to obtain approximately 4.7 °C. The melted ice has to warm along with the tea.
:::
:::

::: widget ice
tea: 25
ice: 60
caption: Save 25 °C tea with 60 g ice. Move the ice control slowly from 75 g to 100 g. Watch the two bars exchange places in length. Which reading begins to change once the final temperature reaches zero?
:::

## Explain the ice left behind {#section-2}

::: example A larger handful {#ex-ice-3}
How much of a 100 g addition remains solid at equilibrium in the same tea?
::: solution
The available energy melts $26125/334\approx78.22$ g. Subtract from 100 g to get about 21.78 g ice left. The liquid now contains only the portion that actually melted.
:::
:::

::: quiz
The glass still holds ice at equilibrium. A little more heat arrives from the room. What happens first in this model?

- [ ] The tea immediately rises to 5 °C
- [x] Some more ice melts
- [ ] More water freezes
::: solution
At the melting point the added energy can reduce the solid mass while temperature remains steady.
:::
:::

## Compare the two drinks {#section-3}

::: example Cold water instead {#ex-ice-4}
Find the result of adding 60 g of liquid water at zero to the original 25 °C tea.
::: solution
There is no melting cost. Divide all 26,125 J by $310\times4.18$ to obtain about 20.2 °C. The drinks have the same liquid mass after the ice melts, yet one is about 15.5 degrees cooler.
:::
:::

::: warning
Freezer ice often starts below zero. It must warm before melting. Crushed ice presents more surface for heat transfer and can melt faster, while identical masses at the same starting temperature have the same melting budget. Timing and equilibrium answer different questions.
:::

::: history A reference at the triple point (1954)
An international decision assigned 273.16 kelvins to the triple point of water. The modern kelvin has since acquired a definition based on the Boltzmann constant.
:::

::: summary
- Choose zero degrees as the reference.
- Compare tea energy with melting energy.
- If ice remains, calculate the melted mass.
- If all melts, warm the combined mass.
- Distinguish melting rate from final equilibrium.
:::

## Exercises {#exercises}

::: exercise {#try-ice-1 level=1 check="3340"}
How many joules melt 10 g ice already at zero?
::: solution
Multiply $10\times334=3340$ J.
:::
:::

::: exercise {#try-ice-2 level=1 check="20"}
How many grams melt with 6,680 J at zero degrees?
::: solution
Divide $6680/334=20$ g.
:::
:::

::: exercise {#try-ice-3 level=1 check="10450"}
How many joules can 250 g tea at 10 °C release by cooling to zero?
::: solution
Multiply $250\times4.18\times10=10450$ J.
:::
:::

::: exercise {#try-ice-4 level=2 check="0"}
Will the final temperature in °C exceed zero when 50 g ice joins that 10 °C tea? Enter the temperature.
::: solution
Melting all would require 16,700 J. Since the tea offers only 10,450 J, ice remains and the temperature is 0 °C.
:::
:::

::: exercise {#try-ice-5 level=2 check="20"}
What final temperature in °C results from adding 50 g liquid water at zero to 250 g tea at 24 °C?
::: solution
Equal specific heats give the weighted average $250\times24/300=20$ °C.
:::
:::

::: exercise {#try-ice-6 level=2 check="350"}
After 100 g ice fully melts in a glass of 250 g tea, how many grams of liquid are present?
::: solution
Both masses are now liquid. Add them to get 350 g.
:::
:::

::: exercise {#try-ice-7 level=3}
At what starting temperature could the tea just melt 100 g ice with no warming left over?
::: hint
Equate the bar lengths.
:::
::: solution
Solve $250\times4.18T=33400$ to find about 31.96 °C. The slider brackets this point at 31 and 32 °C.
:::
:::

::: exercise {#try-ice-8 level=3}
A prediction gives a negative temperature after adding ice at zero to warm tea. Diagnose the calculation.
::: hint
Check which branch of the balance was used.
:::
::: solution
The all-liquid formula was used with insufficient energy. Replace it by the partial-melt calculation. The temperature stays at zero and some ice survives.
:::
:::

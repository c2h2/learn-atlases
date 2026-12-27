A traveller sees a rolling boil in an open pot and reads a thermometer in the low nineties. Back home the same thermometer usually read close to 100 °C. Before blaming the instrument, ask how hard the air was pressing on the water in each kitchen.

## A bubble has to hold its shape {#section-1}

Water molecules can leave the surface of a cool glass. A bubble of water vapour inside the glass faces a different challenge. The surrounding liquid squeezes it. If the vapour pressure is too low, a large vapour bubble collapses instead of growing through the liquid.

::: definition Saturation vapour pressure {#boil-1}
The **saturation vapour pressure** $p_s$ is the equilibrium pressure of a substance's vapour in contact with its liquid at a given temperature. Warm water has a higher $p_s$ than cool water. The orange curve shows this relation for pure water.
:::

::: definition Ambient pressure {#boil-2}
The **ambient pressure** $p_a$ here is the pressure of the air over an open pot, measured in kilopascals. A standard atmosphere is 101.325 kPa. Air pressure generally falls as elevation increases and also varies with weather.
:::

::: theorem A boiling point on the graph {#boil-3}
For a shallow open pot, estimate the boiling temperature by solving $p_s(T_b)=p_a$. This neglects extra pressure at depth, surface tension in tiny bubbles and the details of how bubbles first form.
:::

::: proof
At the crossing, a large bubble of pure water vapour can balance the surrounding pressure in the simplified model. As the ambient pressure falls, the required vapour pressure falls with it. Since the saturation curve rises with temperature throughout this range, the new crossing must lie to the left of the old one.
:::

::: example A kitchen at 80 kPa {#ex-boil-1}
Can pure water at 90 °C sustain boiling at this pressure in the model?
::: solution
Read about 70.6 kPa on the orange curve. The blue line lies 9.4 kPa higher. The water is below its boiling point, though evaporation can continue at the surface.
:::
:::

::: widget boil
pressure: 80
temp: 90
caption: Leave water at 90 °C. Save 80 kPa with Compare and lower the pressure to 70 kPa. Watch where the green intersection passes the dark temperature marker. Now raise the temperature alone. Which point stays put?
:::

## Read the crossing in either direction {#section-2}

::: example Keep temperature fixed {#ex-boil-2}
At roughly what pressure would 95 °C water be at its boiling point?
::: solution
Set the temperature marker to 95 °C. Its vapour pressure is about 84.8 kPa. The nearest half-kilopascal setting is 85 kPa, giving a boiling point of about 95.1 °C.
:::
:::

::: example Keep pressure fixed {#ex-boil-3}
Find the boiling temperature at 80 kPa. Then compare with 100 kPa.
::: solution
Follow the blue line to the green crossing. The first reading is 93.4 °C. At 100 kPa the crossing moves right to 99.6 °C. The difference is about 6.2 degrees.
:::
:::

::: quiz
What changes when the blue line moves down while the orange curve stays fixed?

- [ ] The boiling point rises
- [x] The boiling point falls
- [ ] The water stops evaporating
::: solution
A lower horizontal line crosses the rising curve at a lower temperature.
:::
:::

## Behind the approximation {#section-3}

The diagram approximates the Clausius–Clapeyron relation with a constant heat of vaporisation over a short temperature range. For readers who want to reproduce the orange curve, use absolute temperature $T$ in kelvins and pressure in kPa. The exponential is chosen to pass through the standard boiling point.

$$
p_s(T)=101.325\exp\!\left[4890\left(\frac1{373.15}-\frac1T\right)\right].
$$

::: example Check a reference point {#ex-boil-4}
Substitute 100 °C into the formula.
::: solution
Add 273.15 to get 373.15 K. The two reciprocals cancel. Since $\exp(0)=1$, the result is 101.325 kPa. The graph rounds its displayed readings.
:::
:::

::: warning
A marker above the boiling point shows where a chosen temperature lies on the curve. It does not predict a stable open pot at that temperature. During steady boiling, extra energy largely goes into producing vapour. Dissolved substances also change the boiling point.
:::

::: history The name degree Celsius (1948)
The General Conference on Weights and Measures adopted the name degree Celsius for the degree formerly called centigrade.
:::

::: summary
- Evaporation can occur below boiling.
- Read vapour pressure at the chosen temperature.
- Match it to ambient pressure to estimate boiling.
- Use kelvins in the exponential.
- Consider dissolved material and measuring precision.
:::

## Exercises {#exercises}

::: exercise {#try-boil-1 level=1 check="363.15"}
Convert 90 °C to kelvins.
::: solution
Add 273.15 to obtain 363.15 K.
:::
:::

::: exercise {#try-boil-2 level=1 check="101.325"}
Give standard atmospheric pressure in kPa.
::: solution
One standard atmosphere is 101.325 kPa.
:::
:::

::: exercise {#try-boil-3 level=1 check="9.4"}
Use 70.6 kPa at 90 °C. How many kPa below 80 is that?
::: solution
Subtract $80-70.6=9.4$ kPa.
:::
:::

::: exercise {#try-boil-4 level=2 check="89.8"}
Read the boiling point at 70 kPa to one decimal in °C.
::: solution
The green marker gives roughly 89.8 °C.
:::
:::

::: exercise {#try-boil-5 level=2}
At 90 kPa the boiling point reads 96.7 °C. Would 95 °C water be above or below it?
::: solution
The selected water is about 1.7 degrees below the predicted boiling point.
:::
:::

::: exercise {#try-boil-6 level=2}
Why might two kitchens on one mountain give slightly different readings?
::: solution
Pressure varies with elevation and weather. Dissolved material and thermometer calibration are additional possibilities.
:::
:::

::: exercise {#try-boil-7 level=3}
Compare the effect on boiling point of going from 60 to 70 kPa with going from 90 to 100 kPa.
::: hint
Read four intersections.
:::
::: solution
The first change gives about $89.8-85.7=4.1$ degrees. The second gives about $99.6-96.7=2.9$ degrees. The curve steepens so an equal pressure change spans fewer degrees.
:::
:::

::: exercise {#try-boil-8 level=3}
Rearrange the curve to find $T_b$ given pressure $p$.
::: hint
Take the natural logarithm of a pressure ratio.
:::
::: solution
Divide by 101.325 and take logarithms. This gives $1/T_b=1/373.15-\ln(p/101.325)/4890$. Invert to get kelvins and subtract 273.15 for Celsius.
:::
:::

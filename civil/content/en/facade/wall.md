At dusk, a thermometer reads 20 °C inside the reading room and 5 °C outside. Where in the wall does most of the temperature drop occur? The thickest layer is a tempting guess. To check it we need one more property of each material.

Consider a broad piece of wall away from corners, windows and fixings. Hold both air temperatures constant until the profile settles. Heat flows perpendicular to the wall, the layers are in perfect contact and there are no internal heat sources. This deliberately simple section lets us account for every degree of the drop.

## Replace thickness with resistance

:::definition Thermal conductivity
**Thermal conductivity** $k$ measures how readily a material conducts heat under a temperature gradient. Use watts per metre kelvin. For the same gradient, larger $k$ gives a larger heat flux.
:::

:::definition Thermal resistance per unit area
For a uniform layer of thickness $t$ metres, the **thermal resistance per unit area** is $R=t/k$ in m²·K/W. We also assign effective surface resistances for heat exchange between air and wall on each side.
:::

:::theorem The drops add in series
Under the stated steady conditions the outward heat flux $q$ is the air temperature difference divided by the sum of all resistances. The temperature drop across resistance $R_i$ is $qR_i$.
:::

:::proof
With no heat accumulating or escaping sideways, the same watts cross every square metre in every layer. The layer relation $q=k\Delta T_i/t$ gives $\Delta T_i=qR_i$. Adding the drops from air to air cancels intermediate temperatures and leaves $q\sum_iR_i$.
:::

$$
q=\frac{T_{\rm in}-T_{\rm out}}{\sum_i R_i},\qquad \dot Q=qA
$$

:::example Thinner yet more resistive
Compare 200 mm of masonry with $k=0.8$ and 80 mm of insulation with $k=0.04$. Use these illustrative values throughout.
:::solution
In metres the thicknesses are 0.20 and 0.08. Their resistances are $0.20/0.8=0.25$ and $0.08/0.04=2$ m²·K/W. The thinner layer contributes eight times the resistance.
:::
:::

## Follow the temperature line

Going outwards we encounter an inside surface resistance of 0.13, masonry, external insulation and an outside surface resistance of 0.04, all resistances in m²·K/W. The two surface values are assumptions for this drawing. Dashed segments stand for heat exchange at the boundaries. Their widths carry no physical scale.

:::widget wall
thick: 80
outside: 5
area: 12
caption: Keep the outside air at 5 °C and the area at 12 m². Move the insulation thickness from zero to 80 mm. Follow the dot at the outer face of the masonry. Then vary area while holding the layers fixed.
:::

:::example From flux to watts
How many watts cross the illustrated wall at 80 mm insulation?
:::solution
The four resistances add to $0.13+0.25+2+0.04=2.42$. A difference of 15 °C equals 15 K. Divide to get $q=15/2.42\approx6.20$ W/m². Multiply the unrounded value by 12 for about 74.38 W.
:::
:::

:::example A hidden interface
Find the temperature where the masonry meets the external insulation.
:::solution
From inside air to that point, resistance is $0.13+0.25=0.38$. The drop is $q(0.38)\approx2.36$ K. Subtract from 20 °C for an interface at about 17.64 °C.
:::
:::

:::quiz
Double the wall area while holding every other input fixed. What doubles?
- [ ] Heat flux
- [ ] The drop across the insulation
- [x] Heat transfer rate in watts
:::solution
Flux is per square metre. Twice the area carries twice the power with the same local temperature profile.
:::
:::

:::example Diminishing changes
Does a second 80 mm save the same power as the first?
:::solution
At zero thickness the model gives $180/0.42\approx428.57$ W. At 80 mm it gives 74.38 W and at 160 mm about 40.72 W. Equal resistance additions have smaller effects as the denominator grows.
:::
:::

:::warning What the section leaves out
No prediction here covers air leakage, moisture, thermal bridges or daily heating cycles. Even a warm interface in this model cannot settle a question about condensation or the suitability of an assembly.
:::

:::history
Joseph Fourier’s [Analytical Theory of Heat](https://mathshistory.st-andrews.ac.uk/Extras/Grattan-Guinness_books/) appeared in 1822. Its mathematical treatment of conduction connects temperature gradients with the flow of heat.
:::

:::summary
- Divide thickness in metres by conductivity.
- Include both surface resistances when using air temperatures.
- Multiply heat flux by area to get power.
- A layer’s resistance sets its share of the temperature drop.
:::

## Exercises

:::exercise Thickness units {level=1 check="0.12"}
Express 120 mm in metres.
:::solution
Divide by 1,000 to obtain 0.12 m.
:::
:::

:::exercise Another layer {level=1 check="3"}
Find the resistance of 0.12 m at $k=0.04$ in m²·K/W.
:::solution
Divide $0.12/0.04=3$.
:::
:::

:::exercise Flux to power {level=1 check="50"}
A wall carries 5 W/m² across 10 m². Give power in watts.
:::solution
Multiply $5(10)=50$ W.
:::
:::

:::exercise A local drop {level=2 check="10"}
Heat flux is 5 W/m² through an insulation layer of resistance 2 m²·K/W. Find the temperature drop in kelvin.
:::solution
The drop is $qR=5(2)=10$ K.
:::
:::

:::exercise Recover a temperature {level=2 check="8"}
Inside air is 20 °C. At 5 W/m² with total resistance 2.4 m²·K/W, what is the outside temperature in °C for outward flow?
:::solution
The drop is 12 K. Outside air is $20-12=8$ °C.
:::
:::

:::exercise Count energy {level=2 check="1.8"}
A steady 75 W passes for 24 hours. How many kilowatt-hours is this?
:::solution
Convert to 0.075 kW and multiply by 24 to get 1.8 kWh.
:::
:::

:::exercise Swap the layers {level=3}
Place the 80 mm insulation inside the masonry in the arithmetic model. What changes at their interface and in total power?
:::hint
Keep the inside surface resistance first.
:::
:::solution
The sum of resistances stays 2.42 so power remains 74.38 W. The resistance before the interface becomes $0.13+2=2.13$. Its temperature is now $20-(15/2.42)(2.13)\approx6.80$ °C.
:::
:::

:::exercise Two parallel patches {level=3}
Six square metres have resistance 2 and six more have resistance 1 in the same units. With a common 10 K difference, can one use the arithmetic mean resistance?
:::hint
Calculate each patch separately first.
:::
:::solution
The first patch passes $6(10/2)=30$ W and the second 60 W, totalling 90 W. Using 1.5 would give $12(10/1.5)=80$ W. Parallel areas share the temperature difference and their powers add.
:::
:::

A kettle filled for one cup clicks off sooner than the same kettle filled for several cups. A fixed timer would have trouble this morning. How can a simple switch know when different amounts of water are boiling? Follow the energy into the water, then follow a little of the water towards the switch.

## How much energy reaches the water?

Current passes through a resistive element. The element warms and transfers energy through its casing or the metal base into the water. Warmer water rises, cooler water replaces it near the heated surface and circulation spreads energy throughout the kettle. We approximate the water with one uniform temperature.

:::definition Specific heat capacity {#def-capacity}
The **specific heat capacity** $c$ is the energy required per kilogram for a one-degree rise in temperature under the stated conditions. Use approximately 4.18 kilojoules per kilogram per degree Celsius for liquid water. For mass $m$ and temperature rise $\Delta T$, the heat gain is $Q=mc\Delta T$.
:::

:::example One kilogram
The diagram starts at 20 °C and assumes boiling at 100 °C. Find the heat absorbed by 1 kg of water up to that point.
:::solution
The rise is $100-20=80$ °C. Multiply $1\times4.18\times80=334.4$ kJ. This covers warming the liquid up to boiling. Converting a substantial quantity of it to steam would take additional energy.
:::
:::

:::definition Heating efficiency {#def-efficiency}
Define $\eta$ as the fraction of electrical energy drawn during the warm-up that reaches the water as heat. Other energy warms the vessel and its surroundings or escapes with vapour. The **useful heating power** for steady electrical input $P$ is approximated by $\eta P$.
:::

:::theorem An estimate of heating time {#the-time}
If $Q$ is in joules and $P$ in watts, the estimated time to reach the chosen boiling point is $t=Q/(\eta P)$ seconds. Electrical energy drawn is $Q/\eta$.
:::

:::proof
One watt supplies one joule per second. In time $t$ the element receives $Pt$ joules and the water gains the fraction $\eta Pt$. Set this equal to $Q$ and solve first for $t$, then for the product $Pt$.
:::

:::widget kettle
title: Why does a kettle click off?
amount: 1
watts: 1800
eff: 85
caption: Save the initial reading with Compare. Reduce the water mass to 0.50 kg. Then reset, keep 1 kg and raise power to 2400 W. Which change reduces both time and electrical energy? Use Play to identify the steam route near the handle. The animation shows the mechanism at boiling.
:::

:::example Read the clock
With 1800 W input and 85% efficiency, estimate the warm-up time for 1 kg.
:::solution
The useful power is $1800\times0.85=1530$ W. Convert 334.4 kJ to 334400 J before dividing. The time is $334400/1530\approx218.6$ s, about 3 minutes 39 seconds.
:::
:::

:::quiz
Which change halves the model time while preserving its electrical energy for a fixed water mass and temperature rise?
- [ ] Halve the efficiency
- [x] Double power at unchanged efficiency
- [ ] Double power and halve efficiency
:::solution
The useful power doubles while the required heat and the fraction delivered remain the same.
:::
:::

:::example Compare with an energy meter
Find electrical energy in kWh for the original setting. What if input power rises to 2400 W at the same efficiency?
:::solution
The input is $334.4/0.85\approx393.4$ kJ. One kWh is 3600 kJ, so both cases require about 0.1093 kWh. The higher power shortens the time to about 163.9 s.
:::
:::

## What makes the click?

In a traditional automatic kettle, boiling produces a sustained flow of steam. A passage directs some towards a temperature-sensitive switch. Steam condensing there releases heat. The switch may use a curved bimetal disc made from two bonded metals that expand by different amounts. Heating can make the disc snap to another shape and trip a mechanism that opens the electrical contacts. The element then stops drawing current.

:::example A later click
A hypothetical measurement finds a further 3 s at 1800 W between the onset of sustained boiling and the click. How much electrical energy is that?
:::solution
Multiply $1800\times3=5400$ J, or 5.4 kJ. Some energy can turn water to vapour while the liquid stays close to boiling temperature. This interval lies outside the lab’s warm-up prediction.
:::
:::

:::warning Boiling point and switch design vary
Boiling occurs when the liquid’s vapour pressure reaches the local pressure. At lower atmospheric pressure, the boiling temperature is lower. The figure keeps its 20 to 100 °C interval fixed. Its constant efficiency also hides the effect of heating the kettle body, particularly for a small fill. Other appliances use electronic temperature sensors and different control logic.
:::

:::quiz
Why can the same traditional switch serve two different fills?
- [x] Sustained steam signals boiling for either fill
- [ ] Both fills need the same heat
- [ ] The switch counts the seconds
:::solution
The water mass changes the delay before sustained steam reaches the switch.
:::
:::

:::history An automatic kettle (1955)
A [Russell Hobbs kettle](https://collection.sciencemuseumgroup.org.uk/objects/co8419734/electric-kettle-electric-kettle) from around 1955 survives in the Science Museum Group collection. A modern [cutaway explanation](https://www.explainthatstuff.com/how-electric-kettles-work.html) traces a steam-operated switch.
:::

## Where this leads

Follow electrical work through a different thermal machine in [[climate/fridge]].

:::summary
- Water heat gain depends on mass and temperature rise.
- Only the useful fraction of input power heats the water.
- At fixed efficiency, greater power shortens the wait for the same task.
- Steam can carry the boiling signal to a mechanical switch.
:::

## Exercises

:::exercise Temperature interval {level=1 check="80"}
How many Celsius degrees separate 20 °C and 100 °C?
:::solution
Subtract 20 from 100 to obtain 80 degrees.
:::
:::

:::exercise Half a kilogram {level=1 check="167.2"}
How many kJ warm 0.50 kg of water by 80 °C?
:::solution
Use $0.50\times4.18\times80=167.2$ kJ.
:::
:::

:::exercise Useful input {level=1 check="1600"}
Find useful watts at 2000 W and 80% efficiency.
:::solution
Multiply 2000 by 0.80 to get 1600 W.
:::
:::

:::exercise Time to boil {level=2 check="209"}
At useful power 1600 W, how many seconds are needed to deliver 334.4 kJ?
:::solution
Divide 334400 J by 1600 W to obtain 209 s.
:::
:::

:::exercise Electrical energy {level=2 check="418"}
At 80% efficiency, how many electrical kJ supply 334.4 kJ to the water?
:::solution
Calculate $334.4/0.80=418$ kJ.
:::
:::

:::exercise Meter units {level=2 check="0.1"}
A 1.8 kW element runs for 200 s. Find electricity used in kWh.
:::solution
There are $200/3600$ hours, so the product is 0.10 kWh.
:::
:::

:::exercise A warmer start {level=3}
Starting water is 40 °C. Compare the heating time with a 20 °C start at the same mass, efficiency, power and 100 °C target.
:::hint
The figure fixes its starting temperature. Vary the rise on paper.
:::
:::solution
The rises are 60 and 80 degrees. The warmer start takes $60/80=0.75$ of the original time in this model.
:::
:::

:::exercise Infer an efficiency {level=3}
A 2 kW element runs for 200 s while 1 kg of water rises from 20 to 100 °C. Estimate the fraction reaching the water and the other energy.
:::hint
Compare heat gained with power times time.
:::
:::solution
Input energy is 400 kJ. Water gains 334.4 kJ, so the fraction is 0.836 and the difference is 65.6 kJ. A measurement of the kettle body would help explain part of the difference.
:::
:::

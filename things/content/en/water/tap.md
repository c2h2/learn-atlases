A single lever moves sideways to change the temperature and lifts to increase the flow. Inside the tap there are two supply passages and one spout. How could the stream become twice as strong without changing temperature? And why might the temperature change when someone turns on a tap in another room?

## Look inside the mixer

In one common design, moving the handle shifts a cartridge so that openings overlap the supply ports by different amounts. Each opening restricts the flow from its pipe. Both streams meet and mix on the way out. The pressure available at each inlet also affects its flow. Our diagram starts with those two resulting flow rates, which you can change independently.

:::definition Volume flow rate {#def-flow}
The **volume flow rate** is the volume crossing a section of pipe per unit time. Write $q_w$ for the warm rate and $q_c$ for the cool rate, both in litres per minute. Under steady flow, with no leaks or storage and nearly constant water density, the outlet rate is $q=q_w+q_c$.
:::

:::example One minute of mixing
The warm branch supplies 3 L/min and the cool branch supplies 5 L/min. How much comes out in 15 seconds?
:::solution
Together they supply 8 L/min. Fifteen seconds is one quarter of a minute. The outlet delivers 2 L, including 0.75 L from the warm branch.
:::
:::

:::definition Warm fraction {#def-fraction}
For a positive total flow, the warm fraction $s=q_w/(q_w+q_c)$ is the share of water coming from the warm supply. The remaining fraction $1-s$ comes from the cool supply. In the lab their inlet temperatures are fixed at 45 °C and 15 °C.
:::

:::widget tap
title: How does a mixer tap work?
hot: 3
cool: 5
caption: Select Compare at 3 and 5 L/min. Halve both rates to 1.5 and 2.5. Look for a reading that changes and two that stay fixed. Press Play to follow each branch, then close both inlets. What should an outlet temperature mean now?
:::

:::quiz
Which two settings give the same warm fraction?
- [ ] 3 and 5, then 4 and 6
- [x] 3 and 5, then 1.5 and 2.5
- [ ] 3 and 5, then 5 and 3
:::solution
Scaling both rates by the same factor preserves their ratio. Adding the same number to each generally changes it.
:::
:::

## Follow the heat

:::theorem The mixed temperature {#the-balance}
For the same liquid with approximately constant density and specific heat, negligible heat exchange with the tap and complete mixing, the outlet temperature is $T=sT_w+(1-s)T_c$. With the lab supplies this simplifies to $T=15+30s$ in degrees Celsius.
:::

:::proof
Consider one minute of flow. The warm water gives up heat proportional to $q_w(T_w-T)$. The cool water gains heat proportional to $q_c(T-T_c)$. The same density and specific heat multiply both terms. Cancel them, equate heat lost and gained, and collect the terms containing $T$. Dividing by the total flow gives the weighted mean.
:::

:::example Why the outlet is cooler than 30 °C
Find the temperature at the original 3 and 5 L/min.
:::solution
The warm share is $3/8=0.375$. The outlet is $15+30\times0.375=26.25$ °C. The display rounds to one decimal place. The result lies closer to 15 °C because the cool stream is larger.
:::
:::

:::example Set a target
In the model, choose flows giving 33 °C at 5 L/min.
:::solution
Solve $s=(33-15)/30=0.60$. The warm branch supplies $0.60\times5=3$ L/min and the other supplies 2 L/min. Check by substituting both rates into the weighted mean.
:::
:::

:::example A change elsewhere
At 3 L/min in each branch the supply is evenly mixed. Suppose a pressure change cuts only the cool rate to 1 L/min. Predict both outlet readings.
:::solution
The total falls from 6 to 4 L/min. The warm share rises to three quarters. The outlet changes from 30 °C to $15+30(3/4)=37.5$ °C even though the inlet temperatures have stayed fixed.
:::
:::

:::warning Allow for the water already in the pipe
A thermometer near a real spout can take time to settle. Water already in the pipe arrives first. The tap body exchanges heat with the passing water. A thermostatic mixer can also adjust its internal openings as conditions change. A handle position alone supplies too little information for our flow calculation.
:::

:::quiz
Both flows have fallen to zero. Which outlet temperature should the model report?
- [ ] 0 °C
- [ ] 30 °C
- [x] No flowing outlet to measure
:::solution
The warm fraction would require division by zero. Water remaining in the tap may have a temperature of its own.
:::
:::

:::history A single handle for two supplies
Al Moen’s work on the [mixing cartridge](https://assets.moen.com/shared/pressreleases/canada/2009jan_1255duralastrelease-ca.pdf) helped bring two supplies under one handle. The temperature calculation uses the same [heat balance](https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry) as mixing water in a calorimeter.
:::

## Where this leads

Use the volume balance in a closed pair of cylinders in [[water/jack]], then revisit heat transfer in [[climate/kettle]].

:::summary
- At steady flow, inlet volume rates add to the outlet rate.
- For two streams of water, the larger stream has more weight in the temperature average.
- Scaling both rates together changes total flow while preserving the mixture.
- There is no outgoing stream temperature if both inlets close.
:::

## Exercises

:::exercise Add the flows {level=1 check="7"}
Two branches supply 2.5 and 4.5 L/min. Find total L/min.
:::solution
The total is $2.5+4.5=7$ L/min.
:::
:::

:::exercise Warm share {level=1 check="25"}
One litre per minute is warm and three are cool. Give the warm percentage.
:::solution
One out of four gives 25%.
:::
:::

:::exercise Equal flows {level=1 check="30"}
With equally large positive streams at 45 and 15 °C, find the mixed temperature in °C.
:::solution
The two equal weights give $(45+15)/2=30$ °C.
:::
:::

:::exercise More cool water {level=2 check="25"}
At the lab temperatures, mix 2 L/min warm and 4 L/min cool. Find °C.
:::solution
The warm fraction is one third. Add one third of 30 to 15 to get 25 °C.
:::
:::

:::exercise Choose the warm rate {level=2 check="4"}
For an outlet of 35 °C at 6 L/min, find the warm rate in L/min at the lab temperatures.
:::solution
The required share is $20/30=2/3$. Two thirds of 6 gives 4 L/min.
:::
:::

:::exercise Fill a jug {level=2 check="5"}
At 7.5 L/min, how many litres emerge in 40 s?
:::solution
Forty seconds is two thirds of a minute. Multiply by 7.5 to get 5 L.
:::
:::

:::exercise A missing reading {level=3}
The lab outlet is 27 °C. The cool branch supplies 6 L/min. Find the warm rate and total.
:::hint
Find the cool fraction from the temperature.
:::
:::solution
The warm fraction is $12/30=0.4$. Cool water is 60%, so total flow is $6/0.6=10$ L/min. The warm rate is 4 L/min.
:::
:::

:::exercise Test a claim {level=3}
A mixer supplied only at 15 and 45 °C is claimed to give a steady 48 °C output. Can the model explain it?
:::hint
Find the range of a weighted mean with nonnegative weights.
:::
:::solution
The required fraction would be $33/30=1.1$, outside the interval from zero to one. Check the inlet readings, the extra heat sources and whether the observation was steady.
:::
:::

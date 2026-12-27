One side of a refrigerator keeps a carton cold. The back or side panel can feel warm. The machine has to release the energy that leaked into the cabinet, plus the energy used to move it. Trace a closed loop around the machine to see how those quantities add up.

## Follow the refrigerant

:::definition Refrigerant and heat exchangers {#def-fluid}
A **refrigerant** is a working fluid that circulates through the cooling circuit. The **evaporator** absorbs heat from the cold space while refrigerant boils at low pressure. The **condenser** releases heat to the room as refrigerant cools and condenses at higher pressure.
:::

Start on the blue side of the drawing. The evaporating refrigerant is colder than the air around the shelves, so heat flows into it. The vapour travels to the compressor at the top. Work done compressing the vapour raises its pressure and temperature. It can now release heat to the warmer room because the discharge is hotter still.

Follow the right-hand coil down to the warm liquid leaving the condenser. A narrow expansion device at the bottom restricts the flow. The pressure falls and some of the refrigerant evaporates, cooling the remaining mixture. The mixture returns to the evaporator to take in more heat. These four components allow heat to flow locally from warmer material to cooler material on both sides.

:::widget fridge
title: Why is the back of a fridge warm?
cool: 180
work: 90
caption: Press Play and trace the circuit from the compressor to the room coil, through the expansion device and back through the cold coil. Select Compare at 180 W removed and 90 W of electrical input. Increase just the input to 120 W. Which side releases the extra 30 W?
:::

:::quiz
Which component takes in low-pressure vapour and needs work to raise its pressure?
- [ ] The condenser
- [x] The compressor
- [ ] The expansion device
:::solution
Compression supplies work to the vapour before heat is released to the room.
:::
:::

## Draw a boundary around the machine

:::theorem Heat leaving the warm side {#the-energy}
Let $C$ be the rate of heat extraction from the cabinet and $P$ the electrical input, both in watts. For steady cyclic operation with negligible net energy storage, the heat release rate to the room is $H=C+P$.
:::

:::proof
Over an interval $t$ containing complete cycles, heat $Ct$ and work $Pt$ enter the system. Heat $Ht$ leaves it. The refrigerant returns to its starting state, so the energy in equals the energy out. Divide through by the common time.
:::

:::example Balance three readings
The cold side removes 180 W and the electrical input is 90 W. How much heat reaches the room each second?
:::solution
The release rate is $180+90=270$ W. Each second the room receives 270 J. Of those, 180 J came through the cold side and 90 J entered as electrical work.
:::
:::

:::definition Cooling coefficient of performance {#def-cop}
The **cooling coefficient of performance**, or COP, is the heat removed from the cold space per unit work supplied over the same interval. For steady rates it is $C/P$. The ratio can exceed one because the refrigerant collects energy from the cabinet.
:::

:::example The same cooling for more work
Compare the two settings from the experiment at 180 W cooling.
:::solution
At 90 W input the cooling COP is $180/90=2$. At 120 W input the COP is 1.5, and heat release rises to 300 W. The same cooling now requires more work.
:::
:::

:::example A quarter-hour cycle
The machine runs continuously at the initial rates for 15 minutes. Give the three energies in watt-hours.
:::solution
Multiply each power by 0.25 hours. The cabinet loses 45 Wh, electricity supplies 22.5 Wh and the room receives 67.5 Wh. The balance holds for these totals too.
:::
:::

## Open the door in the model

:::example One shared room
Suppose both coils exchange heat with the same closed room and rates stay at 180 and 90 W. What is the net effect?
:::solution
The evaporator removes 180 W from the room while the condenser returns 270 W. The room gains 90 W overall. The cooling and its return cancel in this larger energy balance.
:::
:::

:::warning A balance cannot predict every operating point
The two sliders specify rates independently so their effects are visible. In an actual machine, temperatures, refrigerant properties and compressor behaviour constrain which combinations are possible. Opening a door changes airflow and the time the compressor runs. A brief flow of cold air near the door can coexist with net heating of the room.
:::

:::quiz
A refrigerator has a cooling COP of 3. How much heat reaches the room per joule of electrical work in this model?
- [ ] 1 J
- [ ] 3 J
- [x] 4 J
:::solution
The cold side supplies 3 J of heat and the electrical input contributes 1 J more.
:::
:::

:::history A circulating working fluid (1834)
Jacob Perkins patented a [vapour-compression machine](https://www.asme.org/about-asme/engineering-history/landmarks/274-perkins-vapor-compression-cycle-for-refrigeration) in England in 1834. A closed loop allowed repeated cooling with the same working fluid. The modern [energy balance](https://openstax.org/books/university-physics-volume-2/pages/4-3-refrigerators-and-heat-pumps) also describes a heat pump.
:::

## Where this leads

Decide when a heating system should switch on and off in [[climate/thermostat]].

:::summary
- The evaporator absorbs heat and the condenser releases it.
- The compressor raises pressure and the expansion device lowers it.
- Heat released equals heat removed plus work supplied over a complete cycle.
- Cooling COP compares heat removed with electrical work.
:::

## Exercises

:::exercise Warm coil {level=1 check="210"}
The cabinet loses 150 W and the motor draws 60 W. How many watts reach the room?
:::solution
The two rates sum to 210 W.
:::
:::

:::exercise A ratio {level=1 check="2.5"}
Find the cooling COP for 150 W removed and 60 W input.
:::solution
The ratio $150/60$ is 2.5.
:::
:::

:::exercise Missing input {level=1 check="80"}
The cold coil absorbs 200 W and the warm coil releases 280 W. Find electrical input in watts.
:::solution
Subtract the cold rate from the warm one to get 80 W.
:::
:::

:::exercise Cooling rate {level=2 check="240"}
Input power is 80 W and cooling COP is 3. Find heat extraction in watts.
:::solution
Multiply 80 by 3 to obtain 240 W.
:::
:::

:::exercise A half hour {level=2 check="45"}
A 90 W compressor runs for half an hour. Find its energy input in Wh.
:::solution
Multiply 90 W by 0.5 hours to get 45 Wh.
:::
:::

:::exercise A shared space {level=2 check="70"}
Both coils exchange heat with one room. With 210 W cooling and 70 W input, give net room heating in watts.
:::solution
Subtract 210 W removed from 280 W returned. The net is 70 W.
:::
:::

:::exercise Heating instead {level=3}
For the original 180 W cooling and 90 W input, define a heating COP as heat delivered to the room divided by input power. Derive its relation to cooling COP.
:::hint
Substitute the warm-side energy balance into the numerator.
:::
:::solution
Heating COP is $270/90=3$. Generally $(C+P)/P=C/P+1$. It exceeds cooling COP by one under the same boundary assumptions.
:::
:::

:::exercise Cycling compressor {level=3}
A machine removes 180 W and draws 90 W when running, but operates for only 20 minutes per hour. Other loads are negligible. What are the hourly average cooling and electrical powers?
:::hint
Average each rate over the complete hour.
:::
:::solution
It runs for one third of the hour. The average rates are 60 W removed and 30 W drawn. Their ratio is still 2 because both decrease together.
:::
:::

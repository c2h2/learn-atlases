The phone still says 75% after you close a game, yet its estimate of the time left jumps from three hours to six. How can both readings be reasonable? The percentage tells us something about the store. The time estimate also depends on how fast the phone expects to draw from it.

## Find the two numbers on the label

:::definition Charge capacity {#def-charge}
An **ampere-hour** (Ah) is the charge that passes when one ampere flows for one hour. One ampere is one coulomb per second, so 1 Ah is 3600 coulombs. A milliampere-hour (mAh) is one thousandth of an ampere-hour. The rated charge capacity describes a discharge under specified conditions.
:::

During discharge, chemical processes in a cell maintain a voltage between its terminals. With a load connected, charge moves through the circuit and the cell supplies electrical energy. A volt describes one joule transferred per coulomb. A device drawing the same amount of charge at a higher voltage receives more energy.

:::definition Nominal voltage and energy {#def-nominal}
The **nominal voltage** is a representative value for a cell or pack whose actual voltage changes during discharge. Multiplying the nominal voltage in volts by rated charge in ampere-hours gives an estimate of stored energy in **watt-hours** (Wh). One watt-hour is 3600 joules.
:::

:::example A phone label
A battery lists 4000 mAh and 3.8 V. Estimate its full energy.
:::solution
First convert 4000 mAh to 4 Ah. Multiplication gives $3.8\times4=15.2$ Wh. Multiplying by 3600 also gives the estimate 54720 J.
:::
:::

:::example Similar labels, different stores
Two packs each state 3000 mAh. One is rated at 3.8 V and the other at 7.6 V. Compare their nominal energies.
:::solution
Each has 3 Ah of charge capacity. The estimates are 11.4 and 22.8 Wh. The higher voltage doubles the energy associated with each unit of charge.
:::
:::

:::quiz
Which pair allows a direct estimate in watt-hours?
- [ ] Amperes and seconds
- [x] Volts and ampere-hours
- [ ] Volts and percent remaining
:::solution
A volt times an ampere gives watts. Keeping the hour in the capacity gives watt-hours.
:::
:::

## From percentage to hours

A battery gauge can track current over time to estimate how much charge has left or returned. It can also use voltage, temperature and a model of how much charge the cell can deliver now. A displayed percentage is an estimate. In our first calculation we treat this fraction of charge as the same fraction of the nominal energy.

:::theorem Time at a steady load {#the-runtime}
With remaining energy $E$ in Wh and a constant battery draw $P$ in watts, ideal runtime is $t=E/P$ hours. In the figure, a charge rating $C$ in mAh and a displayed fraction $s$ give $E=3.8(C/1000)s$.
:::

:::proof
A draw of $P$ watts consumes $P$ watt-hours in one hour. After $t$ hours it has consumed $Pt$ watt-hours. Equating this to the available energy gives the time. A varying load requires the average power over the interval of interest.
:::

:::widget battery
title: What does a battery percentage mean?
capacity: 4000
level: 75
power: 3
caption: Select Compare at 75% and 3 W. Double the draw to 6 W. Look at the battery and the time blocks separately. Try 100% and 0.5 W and read the hours per block before counting.
:::

:::example Read the initial setting
Estimate the time at 75% of 15.2 Wh with a draw of 3 W. What changes at 6 W?
:::solution
The remaining energy is $15.2\times0.75=11.4$ Wh. At 3 W it lasts 3.8 hours, or 3 hours 48 minutes. At 6 W the same energy lasts 1.9 hours.
:::
:::

:::example A changing afternoon
Start with 11.4 Wh. A call uses 4 W for 15 minutes. The phone then averages 2 W. How long does the whole session last?
:::solution
The call takes $4\times0.25=1$ Wh. The remaining 10.4 Wh lasts 5.2 hours at 2 W. Include the call itself for a total of 5.45 hours, or 5 hours 27 minutes.
:::
:::

:::warning Which side of the converter?
The figure uses power at the battery. A converter delivering 3 W to a circuit at 90% efficiency draws about 3.33 W from the cell. Temperature, age, internal resistance and a device’s cutoff voltage can also change usable capacity. Real gauges use more detailed [battery models](https://www.ti.com/lit/wp/slpy002/slpy002.pdf).
:::

:::quiz
The screen dims and the indicated percentage stays fixed. Why might the predicted runtime increase?
- [x] The expected power draw fell
- [ ] The cell gained extra charge
- [ ] A watt-hour changed size
:::solution
A lower draw consumes the same remaining energy over a longer interval.
:::
:::

:::history A sustained source (1800)
Alessandro Volta described his pile in a [letter to Joseph Banks](https://catalogues.royalsociety.org/CalmView/Record.aspx?id=L%26P%2F11%2F137&src=CalmView.Catalog). The ability to sustain current made the duration of a source a practical experimental question.
:::

## Where this leads

Explore one way a display changes its average draw in [[power/dimmer]].

:::summary
- A capacity in mAh measures charge.
- Nominal voltage converts an ampere-hour rating into an energy estimate.
- A runtime estimate requires the expected load at the battery.
- Add energy use over separate activities before predicting the time left.
:::

## Exercises

:::exercise Convert the label {level=1 check="2.5"}
How many ampere-hours are 2500 mAh?
:::solution
Divide by 1000 to get 2.5 Ah.
:::
:::

:::exercise Another phone {level=1 check="19"}
Estimate full energy in Wh for 5000 mAh at 3.8 V.
:::solution
Five ampere-hours times 3.8 V gives 19 Wh.
:::
:::

:::exercise A quarter left {level=1 check="4.75"}
A 19 Wh battery displays 25%. Estimate remaining watt-hours.
:::solution
A quarter of 19 is 4.75 Wh.
:::
:::

:::exercise Time remaining {level=2 check="1.9"}
At a steady battery draw of 2.5 W, how many hours will 4.75 Wh last?
:::solution
Divide 4.75 by 2.5 to get 1.9 hours.
:::
:::

:::exercise Read a percentage change {level=2 check="30"}
A 15 Wh store supplies 3 W for 90 minutes. How many percentage points does its ideal gauge lose?
:::solution
Energy used is $3\times1.5=4.5$ Wh. The fraction $4.5/15=0.30$ corresponds to 30 percentage points.
:::
:::

:::exercise Count coulombs {level=2 check="3600"}
A current of 0.5 A flows for two hours. How many coulombs pass?
:::solution
Two hours is 7200 s. Multiply by 0.5 A to obtain 3600 C.
:::
:::

:::exercise Unequal time shares {level=3}
A device spends 10 minutes of each hour at 6 W and the remaining 50 minutes at 1.2 W. A full battery has 12 Wh. How many complete one-hour cycles can it supply?
:::hint
Find the energy consumed in one complete hour.
:::
:::solution
Each hour costs $6/6+1.2(5/6)=2$ Wh. The battery covers six complete cycles. Averaging the two power readings equally would give too much weight to the short activity.
:::
:::

:::exercise An efficient converter {level=3}
The battery holds 10 Wh. A converter delivers a steady 4 W to the device at 80% efficiency. How long can it run with no other load?
:::hint
The device receives only a fraction of the input.
:::
:::solution
Input power equals $4/0.8=5$ W. The battery lasts $10/5=2$ hours. The missing 1 W is lost in conversion.
:::
:::

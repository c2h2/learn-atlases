A car slows to rest. Its electrical display says that the battery has accepted energy. Someone divides the available energy by the time taken and finds exactly the battery’s permitted charging power. Surely all the available energy should fit. The graph shows why part of it still escapes.

Return to the idea of the lift drive absorbing work in [[machines/lift]]. An electric vehicle can use a motor as a generator. The turning wheels do mechanical work on the machine, and some of that energy reaches the battery. To account for the rest we need to distinguish how much energy arrives from how quickly it arrives.

## The energy budget

:::definition Translational kinetic energy
The **translational kinetic energy** of mass $m$ travelling at speed $v$ is $E=mv^2/2$. Use kilograms and metres per second for joules. We take $m=1500$ kg throughout the diagram and omit rotating parts, air resistance and changes of elevation.
:::

:::definition Charge power limit
The **charge power limit** $L$ caps how quickly the store can accept energy at each instant. One kilowatt sustained for one second transfers one kilojoule. Assume a fixed 80% conversion efficiency before applying this cap. These invented inputs serve the experiment.
:::

:::example Begin at 72 km/h
What is available from the moving car, and how much could reach the store without a power limit?
:::solution
Convert the speed to 20 m/s. The motion holds $1500(20^2)/2=300000$ J or 300 kJ. Conversion leaves $0.8(300)=240$ kJ available to the store.
:::
:::

## Why the power starts high

:::theorem The triangle under steady deceleration
When speed falls uniformly from $v$ to zero over time $T$, the potential charging power before the cap falls linearly from $P_0=2(0.8E)/T$ to zero. Here $E$ is in kJ, $T$ in seconds and $P_0$ in kW.
:::

:::proof
Constant deceleration requires a constant total retarding force in the model. Mechanical power removed equals that force times the current speed, so it falls linearly with speed. Applying a constant efficiency keeps the triangular shape. Its area $P_0T/2$ must equal $0.8E$.
:::

:::example Compare the mean and the peak
The 72 km/h example lasts six seconds. What powers correspond to the available 240 kJ?
:::solution
The mean is $240/6=40$ kW. A triangle of that mean height starts at twice the mean, or 80 kW. The battery faces more than 40 kW throughout the first three seconds before limiting.
:::
:::

:::widget regen
title: Can a car recover all its braking energy?
speed: 72
seconds: 6
limit: 40
caption: Select 72 km/h, 6 s and 40 kW. Locate the part of the orange triangle above the dashed line. Choose Compare, increase the limit to 80 kW, then return to 40 kW and change the time to 12 s. Compare the areas using the energy readings.
:::

:::example Cut off the peak
At the initial settings how much energy enters the battery?
:::solution
For three seconds the store accepts 40 kW, giving 120 kJ. For the next three seconds power falls from 40 kW to zero, giving another $3(40)/2=60$ kJ. The total is 180 kJ, or 60% of the original motion energy. The 120 kJ remainder includes both sources of loss.
:::
:::

A shortcut works at any setting. Define $r=\min(1,L/P_0)$. The lost triangle above the cap is a fraction $1-r$ of the full triangle in both width and height. Its area is therefore a fraction $(1-r)^2$ of the whole. Subtract it from the available energy.

$$
E_{\rm stored}=0.8E\big[1-(1-r)^2\big]=0.8E(2r-r^2)
$$

:::quiz
Why can a 40 kW limit lose energy when the potential mean is exactly 40 kW?
- [ ] A kilowatt is larger than a kilojoule.
- [ ] The limit acts only after the stop.
- [x] The early power exceeds the limit and there is no buffer.
:::solution
Unused capacity late in the event cannot recover energy already diverted earlier in this model.
:::
:::

:::example Two ways to fit the triangle
Why do the two altered settings in the experiment store the same energy?
:::solution
At six seconds an 80 kW limit admits the full triangle. At twelve seconds the peak itself falls to 40 kW. Both deliver 240 kJ. The initial kinetic energy and conversion assumption are unchanged.
:::
:::

:::warning A charge limit cannot specify a stop
The Lab prescribes the speed change. It assumes any unserved braking demand is met elsewhere. Real vehicles can blend friction braking with regeneration, and battery acceptance and motor capability vary. This energy sketch supplies no driving or brake-setting instructions.
:::

:::history A production hybrid in 1997
[Toyota's 1997 Prius announcement](https://global.toyota/en/detail/7905316) describes a car combining a petrol engine and an electric motor. The [US Department of Energy’s overview](https://www.energy.gov/cmei/femp/articles/electric-vehicle-technology-overview-federal-fleet-training) explains regenerative braking in electrified vehicles. The Lab uses independent illustrative values.
:::

In [[streets/queue]] the same distinction between an average rate and a momentary demand turns up at a checkout. There, excess arrivals can wait.

:::summary
- Convert speed before squaring.
- Read energy as the area under a power graph.
- Apply a power limit at every instant.
- Keep conversion and clipping losses separate.
:::

## Exercises

:::exercise Starting speed {level=1 check="20"}
What is 72 km/h in m/s?
:::solution
Divide by 3.6 for 20 m/s.
:::
:::

:::exercise Half speed {level=1 check="75"}
The 1,500 kg car moves at 10 m/s. Find kinetic energy in kJ.
:::solution
The result is $1500(10^2)/2000=75$ kJ after conversion.
:::
:::

:::exercise Before the limit {level=1 check="60"}
Apply 80% efficiency to 75 kJ. How many kJ remain available?
:::solution
Multiply $0.8(75)=60$ kJ.
:::
:::

:::exercise Find the peak {level=2 check="30"}
A triangular profile contains 60 kJ over four seconds. Give peak power in kW.
:::solution
Solve $4P_0/2=60$ to get 30 kW.
:::
:::

:::exercise A second half-height cap {level=2 check="45"}
Limit the preceding 30 kW peak to 15 kW. How many kJ are stored?
:::solution
The small triangle loses one quarter of the original area. Three quarters of 60 gives 45 kJ.
:::
:::

:::exercise No charging {level=2 check="0"}
Set the power limit to zero at any nonzero speed. How many kJ enter storage?
:::solution
The admitted power is zero for the entire interval, so its area is zero.
:::
:::

:::exercise A tighter limit {level=3}
In the 72 km/h, six-second run, reduce the limit to 20 kW. Find both stored energy and its fraction of initial kinetic energy.
:::hint
Separate the fraction of the triangle from the fraction of initial motion energy.
:::
:::solution
The ratio $r=20/80=1/4$. Stored energy is $240(1-9/16)=105$ kJ. Divide by the initial 300 kJ to get 35%.
:::
:::

:::exercise Two totals, different meanings {level=3}
Ten identical initial Lab events each store 180 kJ. Express the total in kWh and explain why this cannot give the extra distance a vehicle will travel.
:::hint
A kilowatt-hour is a kilowatt sustained for 3,600 seconds.
:::
:::solution
The sum is 1,800 kJ. One kWh is 3,600 kJ, so this is 0.5 kWh. Extra range depends on future energy use per unit distance and discharge losses, neither supplied here.
:::
:::

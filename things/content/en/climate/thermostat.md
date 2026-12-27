The room has reached 21 °C, the temperature printed on the thermostat. The heater continues to run. Later in the evening the display reads 21 °C again, and this time the heater stays off. Before assuming a faulty sensor, ask which way the temperature was moving a minute ago.

## Two temperatures and one bit of memory

:::definition Set point and switching band {#def-band}
In this model the **set point** $S$ is the centre of a band of full width $B$. The lower threshold is $L=S-B/2$ and the upper threshold is $U=S+B/2$. A heating controller starts the heater at or below $L$ and stops it at or above $U$.
:::

:::definition Hysteresis {#def-memory}
A controller with **hysteresis** uses different thresholds for the two directions of switching. Between them, it remembers its previous state. This lets small fluctuations near the centre pass without starting and stopping the heater repeatedly.
:::

:::example Read a band correctly
The set point is 21 °C and the full band is 2 °C. At which temperatures do the two switches occur?
:::solution
Half the width is 1 °C. The heater starts at 20 °C while cooling and stops at 22 °C while warming. The temperature span between these events is exactly 2 °C in the switching rule.
:::
:::

:::example One reading, two states
At 21.5 °C the heater was last switched on at 20 °C and has yet to reach 22 °C. What if the same reading comes just after cooling from 22 °C?
:::solution
In the first case it keeps heating. In the second it stays off until the lower boundary is reached. A single temperature inside the band is insufficient to reconstruct the command.
:::
:::

:::quiz
Which change alone forces a running heater to switch off under this rule?
- [ ] Reaching the centre from below
- [x] Reaching the upper threshold
- [ ] Dropping slightly inside the band
:::solution
The controller preserves its state inside the band. A rising temperature must reach the upper threshold to turn heating off.
:::
:::

## Build a room one step at a time

The diagram models a room with a single temperature $T$ and a constant outdoor temperature $T_o$. With no heat loss the heater could raise the room by 0.7 °C per minute. The room loses 0.02 °C per minute for each degree warmer it is than outdoors. These are illustrative rates chosen to show several cycles in an hour.

:::theorem The next six seconds {#the-step}
Write $u=1$ for heating and $u=0$ for off. Every 0.1 minute the lab updates the room by $\Delta T=0.1[0.7u-0.02(T-T_o)]$ degrees Celsius.
:::

:::proof
Subtract the loss rate from the heating rate to find the net change per minute. Treat that rate as constant for the next tenth of a minute. Add the result to the current temperature, check the switching rule again and repeat. Six hundred such steps span one hour.
:::

:::example Start the simulation
The room starts at the lower threshold, 20 °C, with 8 °C outside. What happens in the first step?
:::solution
The heater switches on immediately. Loss is $0.02(20-8)=0.24$ °C per minute. Net warming is $0.70-0.24=0.46$ °C per minute. After six seconds the temperature is $20+0.046=20.046$ °C.
:::
:::

:::widget thermostat
title: Why does a thermostat wait?
centre: 21
band: 2
outside: 8
caption: Choose Compare at the initial settings. The orange regions mark heating. Reduce the full band from 2 to 1 °C. Compare starts, minutes of heating and final temperature. Reset and lower the outside temperature to 0 °C. Which change has the larger effect on total heating time?
:::

:::example Count starts and minutes separately
Compare the default band of 2 °C with the narrower 1 °C band at the same 21 °C centre and 8 °C outdoors.
:::solution
The default trace has five starts, including the start at time zero, and 23 minutes on. The narrower band gives ten starts and 23.1 minutes on. Twice as many starts have produced almost the same total operating time.
:::
:::

## Why the outside temperature matters

Near 21 °C with 8 °C outside, the room loses about $0.02\times13=0.26$ °C per minute. To balance that loss, heating at 0.7 °C per minute would need to run for $0.26/0.7\approx37\%$ of the time. At 0 °C outside the corresponding estimate rises to 60 percent. The default band then gives 36 minutes on during the simulated hour.

:::warning An hour can end mid-cycle
Each run starts at its own lower threshold. A wider band changes that starting temperature. A run may also end while heating or cooling, so the stored energy can differ between runs. The six-second numerical steps permit slight overshoot of a threshold. Real rooms have uneven temperatures, sensor delays, sunlight and equipment constraints beyond the model.
:::

:::quiz
For a heater drawing constant power while on, which reading directly determines electricity used in this model?
- [ ] Number of starts
- [ ] Final room temperature
- [x] Total time heating
:::solution
Multiply the heater’s input power by its total on-time. Startup losses are outside this model.
:::
:::

:::history A classroom signal (1883)
Warren Johnson obtained an [1883 patent](https://www.johnsoncontrols.com/about-us/history/our-founder) for a device that could signal a temperature change to a building attendant. Today a simple [hysteresis controller](https://users.ece.cmu.edu/~koopman/lectures/ece348/22_controls_handouts.pdf) can make the switching decision directly.
:::

## Where this leads

Compare this feedback-controlled on-time with the prescribed pulse width in [[power/dimmer]]. Reverse the heating logic to think about the compressor in [[climate/fridge]].

:::summary
- The set point lies halfway between this model’s thresholds.
- Inside the band, the previous command remains in force.
- Heat loss grows with the indoor-to-outdoor temperature difference.
- Starts and total heating time answer different questions.
:::

## Exercises

:::exercise Lower limit {level=1 check="19"}
At set point 20 °C and full width 2 °C, give the lower threshold in °C.
:::solution
Subtract half the width, giving 19 °C.
:::
:::

:::exercise Upper limit {level=1 check="23.5"}
At set point 22 °C and full width 3 °C, give the upper threshold in °C.
:::solution
Add 1.5 to 22 to get 23.5 °C.
:::
:::

:::exercise Count intervals {level=1 check="600"}
How many six-second updates fit into an hour?
:::solution
Divide 3600 seconds by six to obtain 600.
:::
:::

:::exercise A cooling step {level=2 check="-0.03"}
The heater stays off at 22 °C with 7 °C outside. Give the signed temperature change in °C during one step.
:::solution
The loss rate is 0.30 °C per minute. In 0.1 minute the change is −0.03 °C.
:::
:::

:::exercise A heating step {level=2 check="0.05"}
The heater stays on at 20 °C with 10 °C outside. Give the change in °C over one step.
:::solution
Net warming is $0.70-0.20=0.50$ °C per minute, giving 0.05 °C in six seconds.
:::
:::

:::exercise Use the on-time {level=2 check="0.6"}
A 1.5 kW heater operates for 24 minutes of an hour. How many kWh does it consume?
:::solution
Its running time is 0.4 hours. The product $1.5\times0.4=0.6$ kWh.
:::
:::

:::exercise Decode a sequence {level=3}
A controller starts off with thresholds 20 and 22 °C. The successive readings are 21, 20, 21, 22 and 21 °C. List the command after each reading.
:::hint
Carry the previous state forward inside the band.
:::
:::solution
The commands are off, on, on, off, off. The centre reading has different outcomes because the last crossed threshold differs.
:::
:::

:::exercise A long-run estimate {level=3}
Suppose the room’s mean temperature is 22 °C, outdoors stays at 8 °C and the room finishes at its starting temperature. Estimate what fraction of the interval requires heating.
:::hint
Balance accumulated heating with accumulated loss.
:::
:::solution
Mean loss is $0.02(22-8)=0.28$ °C per minute. For zero net temperature change the heater must supply the same average, so the fraction is $0.28/0.7=0.4$, or 40%.
:::
:::

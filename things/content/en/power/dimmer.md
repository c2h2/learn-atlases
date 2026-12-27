Two desk lamps use identical light-emitting diodes. During every pulse each diode carries 20 milliamperes. One lamp nevertheless delivers twice as much light over a minute. Put a clock beside the current trace. How long does each diode spend delivering light?

## Read one pulse

An LED emits light when electric current passes through its semiconductor junction in the forward direction. A driver regulates that current. One way to dim a lamp is to set a lower current. Another is to switch a fixed current on and off, changing the proportion of time for which it flows. The figure explores the second method.

:::definition Period and frequency {#def-period}
The **period** $T$ is the time from the start of one pulse to the start of the next. The repetition **frequency** $f$ counts complete periods per second in hertz. Expressed in milliseconds the period is $T_{\rm ms}=1000/f$.
:::

:::definition Duty cycle {#def-duty}
A rectangular pulse has an on-time $t_{\rm on}$, also called the **pulse width**. The fraction $D=t_{\rm on}/T$ is the **duty cycle**. Controlling light by changing this width at a fixed period is pulse-width modulation, or PWM.
:::

:::example Read the driver
Find the on-time and off-time at 400 Hz and 40% duty.
:::solution
The period is $1000/400=2.5$ ms. The on-time is $0.40\times2.5=1$ ms. The remaining 1.5 ms is the off-time. Four periods fit in the 10 ms plot.
:::
:::

:::widget dimmer
title: How can a flashing LED look dimmer?
duty: 40
freq: 400
caption: Choose Compare at 40% and 400 Hz. Raise frequency to 800 Hz and count the high sections. Compare pulse width and mean current with the saved values. Next change duty to 20% while keeping 800 Hz.
:::

:::quiz
At fixed duty, doubling the frequency has which effect on each pulse?
- [ ] It doubles the current height
- [ ] It doubles the width
- [x] It halves the width
:::solution
The period halves. The same fraction of that shorter period also halves.
:::
:::

## Measure what passes in a whole cycle

:::theorem Average current for rectangular pulses {#the-average}
With current $I_{\rm on}$ during the pulse and zero otherwise, the mean over complete cycles is $\bar I=D I_{\rm on}$.
:::

:::proof
The charge through the LED in one cycle is $I_{\rm on}t_{\rm on}$ when time is in seconds. The constant current carrying this much charge in the full period is that amount divided by $T$. This leaves the fraction $D$.
:::

:::example Change one control
At the peak of 20 mA, compare 40% duty at 400 and 800 Hz.
:::solution
Both average $20\times0.4=8$ mA. At 800 Hz each on-time is 0.5 ms. Twice as many pulses, each carrying half the charge, pass the same total charge per second.
:::
:::

:::example Two lamps
One lamp uses 25% duty and one 50%. Estimate how long each LED emits over a minute and compare light output.
:::solution
The totals are 15 s and 30 s. If emission turns on promptly and the light output while on is identical, the second lamp emits twice the total light over the minute.
:::
:::

## A brief glimpse can be misleading

During rapid switching a viewer may experience a fairly steady light. A camera exposure covering a fraction of a period can still record one bright instant or a dark interval. Compare those short measurements with the average over complete periods. The lamp icon in the figure represents the duty setting and stays still so you can inspect the trace.

:::example A cropped window
At 250 Hz and 50% duty the plot begins at the start of a pulse. What fraction of its first 10 ms is high?
:::solution
Each 4 ms period has 2 ms high. Two full periods contribute 4 ms. The last 2 ms shows another entire high section, so the visible fraction is 60%. The full-cycle mean current remains 10 mA.
:::
:::

:::warning Where the approximation ends
A real driver takes time to turn the current on and off. A very short pulse may never reach the intended peak. Light output also depends on temperature. Perceived brightness can change differently from measured light output. The model supplies a mean current and makes no universal prediction about visible flicker.
:::

:::quiz
A meter reads an average of 10 mA. What could produce this reading?
- [ ] Only steady 10 mA
- [x] Steady 10 mA or equal times at 0 and 20 mA
- [ ] Only steady 20 mA
:::solution
A single average discards the timing of the charge flow.
:::
:::

:::history Visible semiconductor light (1962)
Nick Holonyak Jr developed a [practical visible LED](https://ece.illinois.edu/about/history/hall-of-fame/leds) in 1962. Modern [LED drivers](https://www.ti.com/document-viewer/lit/html/SSZTAG3/GUID-57F217CE-69A5-4616-BB22-B4735A4E4F19) can vary both the on-current and the time spent conducting.
:::

## Where this leads

Follow another load whose current changes during operation in [[power/motor]]. For short exposures, visit [[cameras/shutter]].

:::summary
- Frequency sets the number of periods per second.
- Duty cycle sets the fraction of each period spent on.
- Mean current is peak current times duty for ideal rectangular pulses starting from zero.
- A partial cycle changes the average over a short observation window.
:::

## Exercises

:::exercise Pulse spacing {level=1 check="5"}
Find the period in milliseconds at 200 Hz.
:::solution
Use $1000/200=5$ ms.
:::
:::

:::exercise Read a trace {level=1 check="25"}
An LED conducts for 1 ms in every 4 ms. Find duty as a percentage.
:::solution
The fraction is $1/4$, or 25%.
:::
:::

:::exercise Average current {level=1 check="12"}
At 20 mA peak and 60% duty, find the mean current in mA.
:::solution
Multiply 20 by 0.6 to obtain 12 mA.
:::
:::

:::exercise A narrow pulse {level=2 check="0.75"}
At 400 Hz and 30% duty, find the pulse width in ms.
:::solution
Thirty percent of 2.5 ms is 0.75 ms.
:::
:::

:::exercise Choose the setting {level=2 check="35"}
At 20 mA peak, which duty percentage gives a mean of 7 mA?
:::solution
Divide 7 by 20 to get 0.35, or 35%.
:::
:::

:::exercise Count complete periods {level=2 check="8"}
How many periods of an 800 Hz signal fit in 10 ms?
:::solution
Multiply $800\times0.010=8$.
:::
:::

:::exercise Same width, twice the rate {level=3}
Keep the pulse width at 1 ms while changing frequency from 400 to 800 Hz. Find the two mean currents at 20 mA peak.
:::hint
Divide the unchanged width by each new period.
:::
:::solution
The periods are 2.5 and 1.25 ms. The corresponding duties are 40% and 80%, giving 8 and 16 mA respectively.
:::
:::

:::exercise A camera glimpse {level=3}
The 20 mA lamp runs at 500 Hz and 25% duty. A camera exposes for 0.5 ms. What are the extremes of mean LED current over that exposure?
:::hint
Slide the exposure window along one pulse.
:::
:::solution
The period is 2 ms, with 0.5 ms on and 1.5 ms off. The exposure can fit wholly within either part. Its average can therefore range from 0 to 20 mA, although the cycle mean is 5 mA.
:::
:::

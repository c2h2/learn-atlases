Two watches show the same time on the first morning of a journey. Thirty days later, one is almost 39 seconds ahead of the other. Neither watch has skipped a visible second. How can a difference too small to see between two successive ticks build up to most of a minute?

## Making a second by counting

:::definition Crystal oscillator
A **quartz crystal oscillator** combines a vibrating quartz resonator with an electronic circuit that sustains the oscillation. Quartz is piezoelectric. An applied voltage can deform the crystal slightly, and mechanical strain can produce an electrical signal. Feedback through the circuit replaces energy lost along the way.
:::

A common nominal frequency in watches is 32768 hertz. Such a quick vibration would be awkward to follow with a mechanical hand. The circuit counts complete cycles and advances the displayed seconds after a fixed number of them. This gives a convenient way to connect a microscopic vibration with an interval you can read on a dial.

:::example A convenient integer
What makes the number 32768 convenient for an electronic counter?
:::solution
Because $32768=2^{15}$. A stage that produces one output cycle for every two input cycles divides frequency by two. Fifteen such stages turn a nominal 32768 Hz signal into a one-cycle-per-second signal.
:::
:::

:::definition Offset and rate error
The **offset** is the watch reading minus a reference reading at the same instant. A positive offset means the watch is ahead. The **fractional frequency error** is $(f-f_0)/f_0$, where $f_0$ is the nominal frequency. One part per million, written 1 ppm, means a fractional difference of $10^{-6}$.
:::

## Accumulating a rate error

:::theorem Drift at constant frequency
For a constant error of $p$ ppm, the actual frequency is $f=f_0(1+p/10^6)$. After $t$ reference seconds the offset is $b(t)=b_0+tp/10^6$, where $b_0$ is the initial offset in seconds.
:::

:::proof
The oscillator completes $ft$ cycles. The divider treats every $f_0$ cycles as one second, so the watch advances by $ft/f_0$ seconds. Subtract the true elapsed time $t$ and add the starting offset. This calculation tracks the continuous timing of the underlying oscillator. A display that changes once a second also has a rounding effect.
:::

:::example Fifteen extra cycles per million
A 32768 Hz crystal runs at +15 ppm. What is its frequency, and how much does the watch gain in one day?
:::solution
The excess is $32768(15/10^6)=0.49152$ Hz. The actual frequency is 32768.49152 Hz. A day has 86400 seconds in this model. Multiplying by $15/10^6$ gives a gain of 1.296 seconds per day.
:::
:::

:::widget quartz
title: Why do two clocks drift apart?
error: 15
days: 30
caption: Keep the error at +15 ppm and set 30 days. Press Compare, change to −15 ppm and watch the direction of the offset. Then try +40 ppm over 90 days. Use the total offset reading to count complete minutes that the long hand has passed.
:::

The two dials show a reference instant at the top and the displacement from it. The long hand makes a turn every 60 seconds of offset, and the shorter hand a turn every hour of offset. A hand just past the top can represent several completed turns.

:::example Checking the monthly discrepancy
Does the +15 ppm watch explain the opening comparison with an accurate reference?
:::solution
Multiply the daily gain by 30. The offset becomes $1.296(30)=38.88$ seconds. A watch at −15 ppm would lose the same amount, putting the two imperfect watches 77.76 seconds apart after a month of 30 days.
:::
:::

## Measuring the rate without trusting the start

:::example Two comparisons with a reference
A watch starts 3 seconds behind. After ten days it is 5.64 seconds ahead. Estimate its frequency error.
:::solution
The offset changed by $5.64-(-3)=8.64$ seconds. Divide by $10(86400)$ and multiply by one million. The watch is running at +10 ppm. Resetting its display would remove the current offset while preserving this rate error.
:::
:::

:::warning Real rates change
Temperature and ageing can change a crystal’s frequency. If a watch spends half a day with one error and the rest with another, calculate a separate gain or loss for each period and add them. The experiment assumes a constant frequency, zero initial offset and an exact reference. It illustrates accumulated error without predicting the accuracy of a particular watch.
:::

:::quiz
A watch is always exactly seven seconds ahead when compared to a reference. What does that evidence suggest over the comparison interval?
- [ ] A gain of seven seconds each day
- [ ] A frequency error of seven ppm
- [x] A fixed offset with no measured drift
:::solution
A rate error would change the difference between successive comparisons.
:::
:::

:::history A quartz clock (1927)
Warren Marrison and Joseph Horton built a quartz-controlled clock at Bell Laboratories. Counting oscillations offered a new way to keep time. A stable frequency source still needs a means of counting cycles and presenting elapsed time.
:::

## Where this leads

A few millionths of a second can matter when two clocks time a radio signal. Explore the distance consequence in [[navigation/gps]].

:::summary
- A divider converts many crystal cycles into a clock tick.
- Rate error accumulates in proportion to elapsed time when the rate stays fixed.
- A change in offset reveals an average frequency error.
:::

## Exercises

:::exercise {level=1 check="15"}
How many divide-by-two stages turn 32768 Hz into 1 Hz?
:::solution
Since $32768=2^{15}$, fifteen stages suffice.
:::
:::

:::exercise {level=1 check="0.0864"}
At +1 ppm, how many seconds does a watch gain over a day of 86400 seconds?
:::solution
Multiply $86400$ by $10^{-6}$ to get 0.0864 seconds.
:::
:::

:::exercise {level=1 check="-2"}
A watch shows 58 elapsed seconds while the reference shows 60, with both starting at zero. Find its offset in seconds.
:::solution
Watch minus reference is $58-60=-2$ seconds.
:::
:::

:::exercise {level=2}
A watch runs at −20 ppm for seven days of 86400 seconds. Find the accumulated offset from a synchronised start.
:::solution
It loses $20(7)(86400)/10^6=12.096$ seconds, so the offset is −12.096 seconds.
:::
:::

:::exercise {level=2}
A watch gains 4.32 seconds in five 86400-second days. Estimate its mean rate error in ppm.
:::solution
Use $4.32(10^6)/(5\times86400)=10$ ppm.
:::
:::

:::exercise {level=2}
Two watches start together at +8 and −12 ppm. How far apart are they after one day?
:::solution
The rate difference is 20 ppm. The separation becomes $20(0.0864)=1.728$ seconds.
:::
:::

:::exercise {level=3}
A watch starts 4.32 seconds ahead and runs at −5 ppm. When will it first agree with the reference?
:::hint
Solve for zero total offset, including the initial lead.
:::
:::solution
It loses $5(0.0864)=0.432$ seconds per day. The initial lead disappears after $4.32/0.432=10$ days.
:::
:::

:::exercise {level=3}
For eight hours a watch runs at +30 ppm and for sixteen hours at −6 ppm. Find the average daily rate and total gain over the day.
:::hint
Weight the two rates by their durations.
:::
:::solution
The weighted mean is $(8\times30-16\times6)/24=6$ ppm. The gain is $6(0.0864)=0.5184$ seconds.
:::
:::

The timetable says ten minutes between buses. A bus loses one minute on the way to a stop. When it arrives, more people than usual are waiting. A few extra seconds at the doors put the bus further behind. The next bus finds a shorter queue and leaves more quickly. A small delay has begun to grow on its own.

Draw a repeating twenty-minute pattern containing two buses. The original gaps are ten minutes each. Delay the second bus by $e$ minutes and the gaps become $10+e$ and $10-e$. We will follow this deviation for eight more stops. The period stays fixed by assumption so we can isolate the change in spacing.

## A delay changes boarding time

:::definition Headway and dwell time
A **headway** is the interval between successive buses passing the same point. **Dwell time** is time spent at a stop. The model compares only the part spent boarding passengers. Equal fixed door times on both buses cancel in the difference.
:::

:::definition Holding strength
A **holding rule** adds time to the bus following a short gap to help restore spacing. In this illustration its effect is to subtract $he$ minutes from the next deviation, where $h$ is a fraction. The control marked 30% uses $h=0.30$.
:::

:::theorem One step of the two-bus model
Suppose passengers arrive at rate $a$ per minute and each takes three seconds to board. Before limiting the gap, the new deviation is $e'=(1+0.1a-h)e$. The Lab caps $e'$ at ten minutes so the short gap never becomes negative.
:::

:::proof
The long gap exceeds the short one by $2e$ minutes. It collects $2ae$ extra passengers on average. Their extra boarding time is $2ae(3/60)=0.1ae$ minutes. Add this difference to the old deviation, then subtract the holding correction $he$.
:::

:::example The first crowded stop
With a one-minute delay and two passengers a minute, how large is the difference in boarding times?
:::solution
Over eleven minutes 22 people accumulate. Over nine minutes 18 accumulate. Four extra people add twelve seconds, or 0.2 minutes. Without holding, the next pair of gaps is 11.2 and 8.8 minutes.
:::
:::

:::widget buses
title: Why do buses arrive in pairs?
delay: 1
arrivals: 2
hold: 0
caption: Set delay to 1 minute, arrivals to 2 per minute and holding to zero. Read the two curves from stop 0 to stop 8. Choose Compare, raise holding to 20% and then to 30%. Check whether the two curves separate, stay parallel or converge.
:::

:::example Eight stops without correction
Why has the short gap fallen below six minutes by the final stop?
:::solution
With $a=2$ and $h=0$, the multiplier is 1.2 at every stop. Starting from one minute, eight multiplications give $1.2^8\approx4.30$ minutes of deviation. The two headways are about 14.30 and 5.70 minutes.
:::
:::

:::quiz
With two arrivals per minute, which holding strength keeps a small nonzero deviation unchanged in the model?
- [ ] 0%
- [ ] 10%
- [x] 20%
:::solution
The extra boarding term contributes $0.2e$. A correction of $0.2e$ exactly offsets that increase.
:::
:::

## Waiting depends on the distribution of gaps

Suppose people turn up uniformly through the cycle at one stop and can board the next bus. A gap of $b$ minutes contains a fraction $b/20$ of arrivals. Those people wait $b/2$ minutes on average. Weight each of the two conditional means by its share of passengers.

$$
\overline W=\frac{(10+e)^2+(10-e)^2}{40}=5+\frac{e^2}{20}
$$

:::example Waiting at the last stop
Find the expected wait at stop eight for the original uncorrected case.
:::solution
Substitute the unrounded deviation. The result is $5+(1.2^8)^2/20\approx5.92$ minutes. The mean of the headways is still ten minutes. More passengers experience the long gap than the short one.
:::
:::

:::example A converging pair
Repeat the calculation with 30% holding. Why does the graph now narrow?
:::solution
The multiplier falls to $1+0.2-0.3=0.9$. Each stop removes one tenth of the remaining deviation. After eight stops the deviation is about 0.43 minutes and the expected wait about 5.01 minutes. The graph omits time spent by people already on a held bus.
:::
:::

:::warning What happens at zero gap?
At the cap the two departures coincide. The graph simply prevents one curve crossing the other. It cannot describe overtaking, capacity limits, queues left behind or how the two departures might separate later. The multiplier describes this particular feedback experiment.
:::

:::history Holding by headway (2009)
Carlos Daganzo’s [2009 study of bus bunching](https://its.berkeley.edu/node/4645) considers holding times based on real-time headways. Our two-gap recurrence is a separate classroom illustration of why such feedback can matter.
:::

At the next intersection a signal may hold a bus for part of a cycle. [[streets/signals]] puts those interruptions on a time–distance diagram.

:::summary
- A longer headway collects more waiting passengers.
- Convert boarding seconds to minutes before adding.
- A multiplier below one shrinks deviations in this model.
- Long gaps carry more weight in a random passenger’s wait.
:::

## Exercises

:::exercise The complementary gap {level=1 check="8"}
The longer gap is 12 minutes in a twenty-minute cycle. How many minutes is the shorter one?
:::solution
Subtract $20-12=8$ minutes.
:::
:::

:::exercise People at the stop {level=1 check="18"}
At three arrivals per minute, how many people arrive on average during six minutes?
:::solution
Rate times time gives $3(6)=18$ people.
:::
:::

:::exercise Seconds at the door {level=1 check="24"}
Eight additional people board at three seconds each. How many extra seconds are needed?
:::solution
Eight times three gives 24 seconds.
:::
:::

:::exercise Compute the multiplier {level=2 check="1.1"}
At three arrivals per minute and 20% holding, what is the deviation multiplier?
:::solution
Use $1+0.3-0.2=1.1$.
:::
:::

:::exercise Two stops {level=2 check="2.88"}
A delay of two minutes grows by a factor of 1.2 at each stop. Give the deviation after two stops in minutes.
:::solution
Multiply twice to get $2(1.2)^2=2.88$ minutes.
:::
:::

:::exercise Weight the wait {level=2 check="5.8"}
The repeating gaps are 14 and 6 minutes. Find mean wait in minutes for uniform passenger arrivals.
:::solution
The deviation is four minutes. Use $5+4^2/20=5.8$ minutes.
:::
:::

:::exercise Find the first cap {level=3}
Set initial delay to three minutes, arrivals to five per minute and holding to zero. At which stop does the short gap first reach zero?
:::hint
Begin the count at stop zero.
:::
:::solution
The multiplier is 1.5. Deviations at stops one and two are 4.5 and 6.75. Stop three would give 10.125, so the cap limits it to ten and the short gap becomes zero.
:::
:::

:::exercise The control trade-off {level=3}
Suppose shorter passenger waits save 45 passenger-minutes at a stop, while 30 people onboard a bus each spend an extra two minutes being held. What does a combined time account show?
:::hint
Use the same passenger-time unit for both groups.
:::
:::solution
The onboard increase is $30(2)=60$ passenger-minutes. Subtracting the saving leaves an increase of 15 passenger-minutes for these two groups. Other stops and transfers would also matter in a route study.
:::
:::

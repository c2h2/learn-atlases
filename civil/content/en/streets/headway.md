A sign at the market stop promises six buses an hour. You arrive without consulting a timetable and often wait longer than five minutes. Another service also runs six buses an hour, yet feels easier to use. The difference could come entirely from where the departures fall within the hour.

Draw departures at minutes 0, 6 and 20. Repeat that pattern every twenty minutes, so the next departure is at 26. The bus at 20 starts the next cycle. Assume that an arriving passenger boards the first bus available, that every bus has space, and that a passenger arriving exactly at departure boards immediately.

## Weight the intervals by time

:::definition Headway
A **headway** is the interval between consecutive vehicles at a specified point. The repeating pair here has lengths $h$ and $20-h$ minutes. Their arithmetic mean is always ten minutes.
:::

:::definition Random arrival
A **random arrival** in this model is equally likely in any two equal lengths of time. A passenger therefore lands in a gap of length $h$ with probability $h/20$. The individual arrival slider samples whole minutes while the mean uses continuous time.
:::

:::theorem Average wait from two triangles
For two repeating gaps of $h_1$ and $h_2$ minutes summing to 20, the average wait of a random arrival is $(h_1^2+h_2^2)/40$ minutes.
:::

:::proof
In a gap of length $h_i$ the remaining wait falls steadily from almost $h_i$ to zero. The triangle under that line has area $h_i^2/2$. Add both triangle areas and divide by the full 20 minutes. Exact departure instants have zero duration and do not affect the mean.
:::

:::example Just miss a bus
With departures at 0, 6 and 20, compare arrivals at minutes 5, 6 and 7.
:::solution
At minute 5 the wait is one minute. Minute 6 gives zero under our boarding rule. At minute 7 the next bus is at minute 20, so the wait jumps to 13 minutes.
:::
:::

:::widget headway
first: 6
minute: 3
caption: Set the first gap to 6. Move the red marker across minute 6. Compare its height with the dashed mean line. Change the first gap to 10 and compare the combined area under the two triangles.
:::

:::example The long gap gets more passengers
Of 100 independent random arrivals, how many do we expect in the 14-minute gap?
:::solution
The gap occupies 70% of the cycle, so we expect 70 arrivals there. The other 30 fall in the shorter gap on average. The two gaps have very different weights.
:::
:::

:::example Check by passenger averages
Find mean wait for the 6 and 14 minute pattern without drawing triangles.
:::solution
In the short gap passengers wait three minutes on average, in the long gap seven. Weight these by 0.3 and 0.7. The mean is $0.3(3)+0.7(7)=5.8$ minutes, or 5 minutes 48 seconds.
:::
:::

## The cost of a deviation

Write the two gaps as $10-a$ and $10+a$. Squaring them gives terms in $a$ that cancel and two equal terms in $a^2$ that add. This exposes a penalty that grows with the square of the deviation.

$$
\overline W=\frac{(10-a)^2+(10+a)^2}{40}=5+\frac{a^2}{20}
$$

:::quiz
Which pair minimises average waiting for uniform arrivals over a twenty-minute cycle?
- [x] 10 and 10
- [ ] 8 and 12
- [ ] 2 and 18
:::solution
A squared deviation cannot be negative. It vanishes when the two gaps are equal.
:::
:::

:::example A small adjustment
Move the middle departure from minute 6 to minute 8. What is gained?
:::solution
The deviation falls from four minutes to two. The excess drops from 0.8 to 0.2 minutes. Mean wait falls by 0.6 minutes, or 36 seconds per random passenger.
:::
:::

:::warning Passengers may plan around the service
A school bell, an incoming train or a reliable timetable can concentrate arrivals. A crowded vehicle can leave people behind. In those situations collect passenger arrival and boarding times before applying this random-arrival estimate.
:::

:::history
In 1974 [Curitiba introduced dedicated busways](https://brtguide.itdp.org/branch/master/guide/why-brt/performance). Set the timetable beside the cross-section in [[streets/street]] to distinguish space allocated to a service from its spacing in time.
:::

:::summary
- Mark actual departures at the stop.
- Long gaps attract a larger share of random arrivals.
- Average the triangular wait areas over time.
- Equal spacing minimises mean wait under these assumptions.
:::

## Exercises

:::exercise Find the second gap {level=1 check="13"}
The first gap lasts 7 minutes in the 20-minute cycle. How long is the second in minutes?
:::solution
The remaining time is $20-7=13$ minutes.
:::
:::

:::exercise Before departure {level=1 check="4"}
The next bus is at minute 9 and you arrive at minute 5. How many minutes do you wait?
:::solution
Subtract $9-5=4$ minutes.
:::
:::

:::exercise Probability {level=1 check="60"}
What percentage of random arrivals fall in a 12-minute gap of a 20-minute cycle?
:::solution
The gap takes $12/20=0.6$, or 60% of the cycle.
:::
:::

:::exercise An uneven pair {level=2 check="6.25"}
Give mean wait in minutes for alternating 5 and 15 minute gaps.
:::solution
The mean is $(25+225)/40=6.25$ minutes.
:::
:::

:::exercise Add passenger time {level=2 check="80"}
For 100 random passengers, how many expected passenger-minutes are saved by changing 6 and 14 to 10 and 10?
:::solution
Each passenger saves 0.8 minutes in expectation. Multiply by 100 for 80 passenger-minutes.
:::
:::

:::exercise A mirrored pattern {level=2}
What changes for the mean and for a passenger at minute 7 if the 6 and 14 gaps are reversed?
:::solution
The mean remains 5.8 minutes because the squared terms swap. The passenger now waits until minute 14, seven minutes instead of thirteen.
:::
:::

:::exercise Stay within a target {level=3}
Which whole-minute first gaps in the lab give a mean wait of at most 5.45 minutes?
:::hint
Express the first gap as ten plus a deviation.
:::
:::solution
The excess must satisfy $a^2/20\leq0.45$, hence $a^2\leq9$. The first gap can be any integer from 7 to 13 inclusive.
:::
:::

:::exercise One train arrives {level=3}
Half of passengers now arrive exactly at minute 7 and the other half remain uniform. Find the new mean for departures at 0, 6 and 20.
:::hint
Separate the two arrival populations.
:::
:::solution
The transfer group waits 13 minutes each. Uniform arrivals still average 5.8. Weight by equal passenger shares to obtain $(13+5.8)/2=9.4$ minutes.
:::
:::

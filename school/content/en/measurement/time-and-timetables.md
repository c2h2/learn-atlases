The film starts at "7:45". Is that in the morning or the evening? A train ticket says the train leaves at $19:45$. Is that the same time? And if the film lasts $1$ hour $50$ minutes, when does it finish? In this lesson we learn the two ways of writing times, the 12-hour and the 24-hour clock, how to work out how long something takes, and how to read a timetable.

## Units of time {#sec-units}

::: definition Units of time {#def-time-units}
$$
\begin{aligned}
1\text{ minute} &= 60\text{ seconds} \\
1\text{ hour} &= 60\text{ minutes} \\
1\text{ day} &= 24\text{ hours} \\
1\text{ week} &= 7\text{ days}
\end{aligned}
$$
A year has $365$ days, or $366$ days in a leap year ([[measuring/days-months-years]]).
:::

Notice that time does **not** go up in tens like metres and centimetres. There are $60$ minutes in an hour, not $100$. This makes time calculations different from other measures, so we must take care.

::: example Minutes and hours {#ex-convert}
(a) How many minutes are in $3$ hours $20$ minutes?
(b) Write $135$ minutes in hours and minutes.
::: solution
(a) $3$ hours is $3 \times 60 = 180$ minutes. Add the $20$ minutes: $180 + 20 = 200$ minutes.

(b) How many whole hours are in $135$ minutes? $2 \times 60 = 120$, and $3 \times 60 = 180$ is too many, so $2$ whole hours. Minutes left: $135 - 120 = 15$. So $135$ minutes is $2$ hours $15$ minutes.
:::
:::

::: warning Hours are not decimals
$1.5$ hours is **not** $1$ hour $50$ minutes. Half an hour is $30$ minutes, so $1.5$ hours is $1$ hour $30$ minutes. In the same way, $2.25$ hours is $2$ hours $15$ minutes, because a quarter of an hour is $15$ minutes. And typing $11.10 - 8.35$ into a calculator gives $2.75$, which is not the right time difference: the calculator thinks there are $100$ minutes in an hour.
:::

## The 12-hour and 24-hour clocks {#sec-clocks}

A clock face shows the numbers $1$ to $12$, and the hour hand goes round **twice** a day. So "$7:45$" happens twice: once in the morning and once in the evening. We write **am** for times from midnight to noon and **pm** for times from noon to midnight. This is the **12-hour clock**.

::: definition The 24-hour clock {#def-24-hour}
The **24-hour clock** counts the hours of the day from $0$ to $23$, starting at midnight. Times are written with four digits: two for the hour and two for the minutes, such as $07:45$ or $19:45$. Midnight is $00:00$, and one minute before midnight is $23:59$.
:::

Timetables, phones, ovens and many digital clocks use the 24-hour clock, because each time of day has only one way of being written.

::: theorem Changing between the clocks {#thm-24-hour}
- For **am** times, the hours stay the same: $7:45$ am is $07:45$. The only exception is the hour after midnight: $12:20$ am is $00:20$.
- For **pm** times, **add $12$** to the hours: $7:45$ pm is $19:45$. The only exception is the hour after noon: $12:20$ pm is $12:20$.
- To go back from the 24-hour clock, take $12$ away from any hour of $13$ or more and write pm.
:::

::: proof
In the morning the hour hand goes once round the clock and the 24-hour clock counts the same hours, from $0$ up to $11$. By noon, $12$ hours of the day have gone by. So in the afternoon, the 24-hour clock has counted the $12$ morning hours **plus** the hours shown on the clock face: $7$ pm is $12 + 7 = 19$ hours after midnight.
:::

::: widget clock
time: 19:45
snap: 5
digital: true
caption: The clock shows $7:45$ pm, which is $19:45$ on the 24-hour clock. Drag the minute hand round to $9$ o'clock in the evening: what does the 24-hour clock show? Then set the clock to quarter past four in the afternoon. What is that on the 24-hour clock?
:::

::: example Changing clocks {#ex-clocks}
(a) Write $3:20$ pm and $8:05$ am in 24-hour time.
(b) Write $16:05$ and $00:30$ in 12-hour time.
::: solution
(a) $3:20$ pm: add $12$ to the hour, $3 + 12 = 15$, so it is $15:20$. $8:05$ am stays the same, written with four digits: $08:05$.

(b) $16:05$: the hour is more than $12$, so take $12$ away: $16 - 12 = 4$. It is $4:05$ pm. $00:30$ is half an hour after midnight: $12:30$ am.
:::
:::

::: quiz
Which 24-hour time is a quarter to ten at night?
- [ ] $09:45$
- [x] $21:45$
- [ ] $22:15$
::: solution
A quarter to ten is $9:45$. At night it is pm, so add $12$ to the hours: $9 + 12 = 21$. The time is $21:45$.
:::
:::

## How long does it take? {#sec-durations}

The length of time from a start time to an end time is called a **duration**. The safest way to find it is to **count on** from the start time, in friendly steps.

::: theorem Counting on to find a duration {#thm-count-on}
To find the time from a start time to an end time:

1. count on from the start time to the next o'clock;
2. count on whole hours, until the last o'clock before the end time;
3. count on the minutes left to the end time;
4. add up the steps.
:::

::: proof
The steps join up end to end on a time line, from the start time to the end time without gaps, so together they make the whole duration. Stopping at each o'clock means we never have to work across an hour boundary, so we never need to remember that an hour has $60$ minutes and not $100$.
:::

::: example A school trip {#ex-trip}
A coach leaves school at $08:35$ and arrives at the museum at $11:10$. How long is the journey?
::: solution
Count on along a time line:

- $08:35$ to $09:00$ is $25$ minutes;
- $09:00$ to $11:00$ is $2$ hours;
- $11:00$ to $11:10$ is $10$ minutes.

Total: $2$ hours and $25 + 10 = 35$ minutes. The journey takes $2$ hours $35$ minutes.
:::
:::

::: widget numberline
range: 0, 160
step: 10
start: 0
jumps: +25; +60; +60; +10
stepwise: true
caption: The coach journey as a time line of minutes after $08:35$. Press **Next hop**: $25$ minutes to $09:00$, an hour to $10:00$, another hour to $11:00$, and $10$ minutes to $11:10$. Where do you land? $155$ minutes is $2$ hours $35$ minutes.
:::

::: example Through midnight {#ex-night}
A night train leaves at $22:40$ and arrives at $06:15$ the next morning. How long is the journey?
::: solution
- $22:40$ to $23:00$ is $20$ minutes;
- $23:00$ to $00:00$ (midnight) is $1$ hour;
- $00:00$ to $06:00$ is $6$ hours;
- $06:00$ to $06:15$ is $15$ minutes.

Total: $1 + 6 = 7$ hours and $20 + 15 = 35$ minutes, so $7$ hours $35$ minutes.
:::
:::

To find an **end time**, count on in the same way. A film starting at $19:45$ and lasting $1$ hour $50$ minutes: $19:45$ plus $1$ hour is $20:45$; then $15$ minutes takes us to $21:00$, and the other $35$ minutes to $21:35$. The film ends at $21:35$.

## Reading timetables {#sec-timetables}

A **timetable** is a table of times. Each **column** is one bus or train, and each **row** is one stop. Read down a column to follow one bus on its journey.

| Stop | Bus 1 | Bus 2 | Bus 3 |
|---|---|---|---|
| Park Road | $08:15$ | $09:05$ | $09:50$ |
| Market Square | $08:32$ | $09:22$ | $10:07$ |
| Library | $08:41$ | $09:31$ | $10:16$ |
| Railway Station | $08:58$ | $09:48$ | $10:33$ |

::: example Catching the right bus {#ex-timetable}
Ella lives near Park Road. She has to be at the railway station by $10:00$.
(a) Which is the latest bus she can catch?
(b) How long does that bus take from Park Road to the station?
::: solution
(a) Look along the "Railway Station" row for times before $10:00$: Bus 1 gets there at $08:58$, Bus 2 at $09:48$, Bus 3 at $10:33$, which is too late. The latest bus she can catch is Bus 2, leaving Park Road at $09:05$.

(b) Count on from $09:05$ to $09:48$: that is $43$ minutes (from $5$ minutes past to $48$ minutes past the same hour, $48 - 5 = 43$).
:::
:::

::: quiz
Using the timetable, how long does Bus 3 take from Market Square to the Library?
- [x] $9$ minutes
- [ ] $11$ minutes
- [ ] $19$ minutes
::: solution
Bus 3 is at Market Square at $10:07$ and at the Library at $10:16$. From $10:07$ to $10:16$ is $16 - 7 = 9$ minutes.
:::
:::

::: history Railway time
Until the 1840s, every town in Britain set its clocks by the Sun, so noon in Bristol came about ten minutes after noon in London. With fast trains, this made timetables very confusing. In 1840 the Great Western Railway began to use London time at all its stations, and the other railways soon did the same. In 1880 a law made Greenwich Mean Time the legal time for the whole of Great Britain.
:::

::: note For parents and teachers
Durations are one of the hardest topics at this stage, mainly because of the $60$ minutes in an hour. Draw a time line with o'clock times marked and let the child count on in steps, as in [[#thm-count-on]]. Practise with real timetables, cooking times and TV schedules: "We leave at $10:40$ and it takes $50$ minutes. When do we arrive?" Expect the calculator mistake (treating hours as decimals) and confusion over $12$ noon and $12$ midnight.
:::

## Where this leads {#sec-leads}

Durations are part of many problems with several steps ([[measurement/measurement-problems]]). Later you will use time to work out speeds, such as kilometres per hour ([[ratio-and-proportion/rates-and-compound-measures]]), and plot how things change over time on line graphs ([[charts-and-averages/line-graphs]]).

::: summary
- $60$ seconds $= 1$ minute, $60$ minutes $= 1$ hour, $24$ hours $= 1$ day.
- The 12-hour clock uses am and pm; the 24-hour clock counts hours from $00$ to $23$.
- For pm times (except $12$ noon to $1$ pm), add $12$ to the hours to get 24-hour time.
- Find durations by counting on: to the next o'clock, then whole hours, then the minutes left.
- Do not treat times as decimals: $1.5$ hours is $1$ hour $30$ minutes.
- In a timetable, each column is one bus or train; read down it.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-hours level=1 check="180"}
How many minutes are in $3$ hours?
::: solution
$3 \times 60 = 180$ minutes.
:::
:::

::: exercise {#exr-seconds level=1 check="4"}
How many minutes is $240$ seconds?
::: solution
$60$ seconds make $1$ minute, so $240 \div 60 = 4$ minutes.
:::
:::

::: exercise {#exr-convert-clocks level=1}
Write these in 24-hour time: (a) $5:30$ pm, (b) $9:15$ am, (c) $11:50$ pm.
::: solution
(a) $5 + 12 = 17$, so $17:30$. (b) $09:15$. (c) $11 + 12 = 23$, so $23:50$.
:::
:::

::: exercise {#exr-mins level=2 check="160"}
How many minutes are in $2$ hours $40$ minutes?
::: solution
$2 \times 60 = 120$, and $120 + 40 = 160$ minutes.
:::
:::

::: exercise {#exr-film level=2 check="105"}
A film starts at $14:50$ and ends at $16:35$. How many minutes long is it?
::: solution
Count on: $14:50$ to $15:00$ is $10$ minutes, $15:00$ to $16:00$ is $60$ minutes, $16:00$ to $16:35$ is $35$ minutes. Total: $10 + 60 + 35 = 105$ minutes (which is $1$ hour $45$ minutes).
:::
:::

::: exercise {#exr-timetable level=2 check="26"}
Use the timetable in this lesson. How many minutes does Bus 1 take from Market Square to the Railway Station?
::: solution
Bus 1 is at Market Square at $08:32$ and at the station at $08:58$. That is $58 - 32 = 26$ minutes.
:::
:::

::: exercise {#exr-sleep level=2 check="565"}
Tom goes to sleep at $21:45$ and wakes up at $07:10$. How many minutes does he sleep?
::: solution
$21:45$ to $22:00$ is $15$ minutes. $22:00$ to $07:00$ is $9$ hours $= 540$ minutes. $07:00$ to $07:10$ is $10$ minutes. Total: $15 + 540 + 10 = 565$ minutes, which is $9$ hours $25$ minutes.
:::
:::

::: exercise {#exr-lessons level=3 check="9"}
A course has $12$ swimming lessons, each $45$ minutes long. How many hours of swimming is that altogether?
::: solution
$12 \times 45 = 540$ minutes. Since $60$ minutes make an hour, $540 \div 60 = 9$ hours. (Or: every $4$ lessons make $4 \times 45 = 180$ minutes $= 3$ hours, and $12$ lessons are $3$ lots of $4$, so $3 \times 3 = 9$ hours.)
:::
:::

::: exercise {#exr-slow-clock level=3 check="48"}
A clock loses $2$ minutes every hour. It is set to the right time at $12:00$ noon. How many minutes slow is it at $12:00$ noon the next day?
::: solution
From noon to noon the next day is $24$ hours. The clock loses $2$ minutes in each hour, so it loses $24 \times 2 = 48$ minutes.
:::
:::

::: exercise {#exr-same-digits level=3 check="3"}
A digital clock shows 24-hour times from $00:00$ to $23:59$. How many times in a day does it show four digits that are all the same?
::: hint
The minutes can only go up to $59$, and the hours only up to $23$.
:::
::: solution
For all four digits to be the same, the hours must be $00$, $11$ or $22$, which gives $00:00$, $11:11$ and $22:22$. Hours like $33$ or $44$ do not exist. So it happens $3$ times a day.
:::
:::

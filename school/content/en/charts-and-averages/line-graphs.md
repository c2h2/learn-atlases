Sam put a thermometer in the shade in the garden and read it every two hours, from eight o'clock in the morning to six o'clock in the evening. The temperature went up in the morning and down again in the evening. A bar chart could show the six readings, but it would not show the *change* very well. For things that change over time, such as the temperature, the height of a plant or the water in a bath, we use a **line graph**. In this lesson we learn to read line graphs, to estimate values between the readings, and to compare two lines on the same graph.

## What a line graph shows {#sec-line}

Here are Sam's readings:

| time | 8:00 | 10:00 | 12:00 | 14:00 | 16:00 | 18:00 |
|---|---|---|---|---|---|---|
| temperature (°C) | $9$ | $12$ | $16$ | $18$ | $15$ | $11$ |

::: definition Line graph {#def-line-graph}
A **line graph** shows how something changes over time. Time goes along the bottom, on the **horizontal axis**. The thing being measured goes up the side, on the **vertical axis**. Each reading is drawn as a point, and the points are joined in order by straight lines.
:::

To draw a point, find the time on the bottom scale, go straight up until you are level with the value on the side scale, and mark the point there. For 10:00 and $12$ °C, go up from 10:00 until you are level with $12$.

::: widget plot
f: 9*max(0, 1 - abs(x - 8)/2) + 12*max(0, 1 - abs(x - 10)/2) + 16*max(0, 1 - abs(x - 12)/2) + 18*max(0, 1 - abs(x - 14)/2) + 15*max(0, 1 - abs(x - 16)/2) + 11*max(0, 1 - abs(x - 18)/2)
x: 8, 18
y: 0, 20
points: 8,9; 10,12; 12,16; 14,18; 16,15; 18,11
labels: \text{temperature (°C)}
caption: Sam's temperature readings. Along the bottom is the time of day (from $8$ to $18$ o'clock), up the side the temperature in °C. Hover over the line between the dots: what does the graph suggest the temperature was at 11:00?
:::

::: example Reading Sam's graph {#ex-read}
What was the highest temperature, and at what time was it read? How much did the temperature rise from 8:00 to 12:00?
::: solution
The highest point is at 14:00, level with $18$ on the scale. The highest reading was $18$ °C, at 14:00.

At 8:00 it was $9$ °C and at 12:00 it was $16$ °C. $16 - 9 = 7$, so it rose by $7$ °C.
:::
:::

## Going up, going down {#sec-rise}

The shape of the line tells a story before we read any numbers. Sam's line goes up all morning, reaches a peak in the early afternoon, then goes down.

::: theorem Reading the slope of the line {#thm-slope}
On a line graph whose readings are equally spaced in time:

- a line going **up** from left to right means the value is increasing;
- a line going **down** means the value is decreasing;
- a flat line means the value stays the same;
- the **steeper** the line, the faster the change.
:::

::: proof
Each piece of line joins two readings taken the same time apart, two hours for Sam. Going up means the second reading is bigger than the first. A steeper piece climbs more for the same distance along, so the value changed by more in the same time. A flat piece goes up by nothing, so the two readings are equal.
:::

::: example The biggest rise and fall {#ex-biggest}
Between which two readings did the temperature rise the most? Between which two did it fall the most?
::: solution
Work out each change, using $+$ for a rise and $-$ for a fall:

| from → to | 8 → 10 | 10 → 12 | 12 → 14 | 14 → 16 | 16 → 18 |
|---|---|---|---|---|---|
| change (°C) | $+3$ | $+4$ | $+2$ | $-3$ | $-4$ |

The biggest rise is $4$ °C, from 10:00 to 12:00. The biggest fall is $4$ °C, from 16:00 to 18:00. On the graph, these are the two steepest pieces of line.
:::
:::

::: quiz
Between which two readings did the temperature go down?
- [ ] 12:00 and 14:00
- [x] 14:00 and 16:00
- [ ] 8:00 and 10:00
::: solution
From 14:00 to 16:00 the line goes down, from $18$ °C to $15$ °C. In the other two pairs it goes up.
:::
:::

## Reading between the points {#sec-between}

Sam did not read the thermometer at 11:00. But the temperature did not jump from $12$ to $16$ at noon; it climbed bit by bit. So the line between the points gives a good **estimate**.

::: theorem Estimating between readings {#thm-between}
To estimate a value between two readings, find the time on the bottom scale, go up to the line, then across to the scale on the side. Halfway in time between two readings, the line is halfway between the two values.
:::

::: proof
The two points are joined by a straight line, and a straight line climbs at a steady rate. So when we have gone half of the way along, we have also climbed half of the way up. From $12$ to $16$ is a climb of $4$, and half of $4$ is $2$, so halfway the line is at $12 + 2 = 14$.
:::

::: example The temperature at 11:00 {#ex-eleven}
Estimate the temperature at 11:00. At about what time was it $17$ °C?
::: solution
11:00 is halfway between 10:00 ($12$ °C) and 12:00 ($16$ °C). Halfway between $12$ and $16$ is $14$, so the temperature was about $14$ °C.

$17$ °C is between $16$ (at 12:00) and $18$ (at 14:00), exactly halfway. Halfway between 12:00 and 14:00 is 13:00. It was about $17$ °C at 13:00. (It was also about $17$ °C once in the afternoon, between 14:00 and 16:00, as the temperature fell again.)
:::
:::

::: warning When not to join the points
Joining the points only makes sense when the value changes smoothly between the readings. For favourite fruits, or the number of goals in each football match, there is nothing *between* the points: there is no "match two and a half". Use a bar chart for data like that. And remember that values read between points are estimates: if a cloud passed at 11:00, the real temperature could have been a little lower.
:::

::: example Drawing a line graph of a candle {#ex-candle}
A candle is $20$ cm tall when it is lit. Every $10$ minutes its height is measured: $20$, $17$, $14$, $11$ and $8$ cm. Describe how to draw the line graph, and estimate the height after $25$ minutes.
::: solution
Time goes along the bottom: $0$, $10$, $20$, $30$, $40$ minutes. Height goes up the side, from $0$ to $20$ cm in steps of $2$. Plot the points $(0, 20)$, $(10, 17)$, $(20, 14)$, $(30, 11)$, $(40, 8)$ and join them with a ruler. Give the graph a title, such as "Height of a burning candle".

The candle gets $3$ cm shorter every $10$ minutes, so all the points lie on one straight line. $25$ minutes is halfway between $20$ ($14$ cm) and $30$ ($11$ cm). Halfway between $14$ and $11$ is $12.5$. After $25$ minutes the candle is about $12.5$ cm tall.
:::
:::

## Two lines on one graph {#sec-two}

Two line graphs can share the same axes, so that we can compare them. Priya grew two bean plants, A and B, and measured them each week.

| week | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| plant A (cm) | $2$ | $4$ | $7$ | $11$ | $13$ | $14$ |
| plant B (cm) | $5$ | $6$ | $7$ | $8$ | $10$ | $11$ |

::: widget plot
f: 2*max(0, 1 - abs(x)) + 4*max(0, 1 - abs(x - 1)) + 7*max(0, 1 - abs(x - 2)) + 11*max(0, 1 - abs(x - 3)) + 13*max(0, 1 - abs(x - 4)) + 14*max(0, 1 - abs(x - 5)); 5*max(0, 1 - abs(x)) + 6*max(0, 1 - abs(x - 1)) + 7*max(0, 1 - abs(x - 2)) + 8*max(0, 1 - abs(x - 3)) + 10*max(0, 1 - abs(x - 4)) + 11*max(0, 1 - abs(x - 5))
x: 0, 5
y: 0, 16
labels: \text{plant A}; \text{plant B}
points: 0,2; 1,4; 2,7; 3,11; 4,13; 5,14; 0,5; 1,6; 3,8; 4,10; 5,11
caption: The heights of Priya's two bean plants, in cm, week by week. Where do the two lines cross? Which line is steeper between weeks $2$ and $3$, and what does that tell you?
:::

::: example Comparing the plants {#ex-plants}
When were the two plants the same height? Which plant grew more over the five weeks?
::: solution
The lines cross at week $2$, where both plants are $7$ cm tall. Before that B was taller; after that A was taller.

Plant A grew from $2$ cm to $14$ cm: $14 - 2 = 12$ cm. Plant B grew from $5$ cm to $11$ cm: $11 - 5 = 6$ cm. Plant A grew more, twice as much as B. You can see this on the graph: A's line is steeper for most of the time.
:::
:::

::: quiz
In which week did plant A grow the most?
- [ ] from week $1$ to week $2$
- [x] from week $2$ to week $3$
- [ ] from week $4$ to week $5$
::: solution
The changes for A are $+2$, $+3$, $+4$, $+2$, $+1$. The biggest is $+4$ cm, from week $2$ to week $3$, where A's line is steepest.
:::
:::

::: application Line graphs around us
Weather forecasts show the temperature through the day as a line graph. Nurses chart a patient's temperature, and health visitors keep a baby's weight on a growth chart, a line graph that shows at a glance whether the baby is growing well.
:::

::: history The first line graphs of numbers
In $1786$ the Scottish engineer William Playfair published *The Commercial and Political Atlas*, with line graphs showing how much England bought from and sold to other countries over many years. Years went along the bottom and money up the side, just like our graphs. Before Playfair, numbers like these were almost always printed only in tables.
:::

::: note For parents and teachers
Line graphs are worth making from real measurements: the temperature outside each hour, a bean plant's height each day, the water left in a glass on a sunny windowsill. Let the child choose the scales, plot the points and join them with a ruler. Common mistakes are an uneven time scale (for example 8, 10, 12, then 16 spaced as if equal), reading from the wrong axis, and joining points for data that has nothing in between. Ask "what was happening between the readings?" to explain why the line is only an estimate.
:::

## Where this leads {#sec-leads}

Plotting points uses coordinates ([[angles-and-shapes/coordinates]]). Graphs whose points lie on a straight line, like the candle, lead to straight-line graphs in algebra ([[sequences-and-graphs/coordinates-and-lines]]), and a line graph can mislead if its scale is chosen badly ([[charts-and-averages/interpreting-data]]).

::: summary
- A **line graph** shows how something changes over time: time goes along the bottom, the value up the side.
- Each reading is a point; the points are joined in order with straight lines.
- Up means increasing, down means decreasing, flat means no change; steeper means faster.
- Values between the readings can be **estimated** from the line: halfway in time is halfway between the values.
- Only join the points when the value really changes smoothly between readings.
- Two lines on one graph can be compared; where they cross, the two values are equal.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-four level=1 check="15"}
What was the temperature in Sam's garden at 16:00, in °C?
::: solution
The point at 16:00 is level with $15$. It was $15$ °C.
:::
:::

::: exercise {#exr-rise level=1 check="9"}
By how many degrees did the temperature rise from 8:00 to 14:00?
::: solution
$9$ °C at 8:00 and $18$ °C at 14:00. $18 - 9 = 9$ degrees.
:::
:::

::: exercise {#exr-b4 level=1 check="10"}
How tall was plant B in week $4$, in cm?
::: solution
The table and the graph show $10$ cm.
:::
:::

::: exercise {#exr-seventeen level=2 check="13"}
Estimate the temperature at 17:00, in °C.
::: solution
17:00 is halfway between 16:00 ($15$ °C) and 18:00 ($11$ °C). Halfway between $15$ and $11$ is $13$. About $13$ °C.
:::
:::

::: exercise {#exr-candle level=2 check="50"}
The candle in [[#ex-candle]] keeps burning in the same way, $3$ cm every $10$ minutes. After how many minutes is it $5$ cm tall?
::: solution
After $40$ minutes it is $8$ cm. $10$ minutes later it is $8 - 3 = 5$ cm. So after $50$ minutes.
:::
:::

::: exercise {#exr-gap level=2 check="3"}
How much taller was plant A than plant B in week $5$, in cm?
::: solution
$14 - 11 = 3$ cm.
:::
:::

::: exercise {#exr-evening level=3 check="21"}
From 16:00 to 18:00 the temperature fell from $15$ °C to $11$ °C. If it kept falling at the same speed, at what time (on the 24-hour clock, in whole hours) would it reach $5$ °C?
::: hint
How many degrees did it fall each hour?
:::
::: solution
It fell $4$ degrees in $2$ hours, which is $2$ degrees each hour. From $11$ °C at 18:00: $9$ °C at 19:00, $7$ °C at 20:00, $5$ °C at 21:00. So at about **21:00**. This is only a guess: in real life the temperature usually falls more slowly late at night, so the line cannot just be continued for ever.
:::
:::

::: exercise {#exr-at-least level=3 check="4"}
Priya measured her plants $6$ times (weeks $0$ to $5$). At how many of these measurements was plant A at least as tall as plant B?
::: hint
"At least as tall" includes being the same height.
:::
::: solution
Compare week by week: week $0$: $2 < 5$; week $1$: $4 < 6$; week $2$: $7 = 7$; week $3$: $11 > 8$; week $4$: $13 > 10$; week $5$: $14 > 11$. A was at least as tall in weeks $2$, $3$, $4$ and $5$: **$4$** measurements.
:::
:::

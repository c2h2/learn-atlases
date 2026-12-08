Sam sets off on a bike ride, stops at a café, rides on to a lake and then comes home. A friend who was not there can learn the whole story — how far, how fast, how long the stop was, which part was quickest — from a single graph of Sam's distance from home against time. Graphs like this turn up everywhere: on the screen of a fitness watch, in a bank's table of exchange rates, on a taxi meter, in a science experiment. In each one the **gradient** has a meaning, and reading it is the main skill of this lesson.

You will need the gradient of a line and the meaning of $m$ and $c$ in $y = mx + c$ from [[sequences-and-graphs/gradient-and-intercept]], and the metric units of [[measurement/units-and-converting]].

## Distance–time graphs {#sec-distance-time}

::: definition Distance–time graph {#def-distance-time}
A **distance–time graph** shows how far an object is from a fixed starting point as time goes on. Time goes on the horizontal axis and distance on the vertical axis.
:::

::: theorem The gradient is the speed {#thm-gradient-speed}
On a distance–time graph, a straight section shows travel at a constant speed, and its gradient is that speed. A horizontal section means the object is not moving. A section sloping downwards means the object is coming back towards the start; its speed is the size of the gradient.
:::

::: proof
Speed is distance travelled divided by the time taken. Between two points on a straight section, the change in distance (the rise) divided by the change in time (the run) is exactly the gradient. A straight section has the same gradient everywhere ([[sequences-and-graphs/gradient-and-intercept#thm-same-gradient]]), so over any part of it, long or short, the same distance is covered per hour: the speed is constant. A horizontal section has gradient $0$: the distance does not change, so the object is still. On a downward section the distance from the start is decreasing, so the object is heading back; the rise is negative, and the distance covered per unit of time is the size of the gradient.
:::

::: example Reading a journey {#ex-journey}
Sam's ride (shown in the figure below): Sam leaves home at noon and rides $15$ km in the first hour. Sam then stops at a café for half an hour, rides on to a lake $27$ km from home, arriving at $2{:}30$ pm, and rides straight home, arriving at $4$ pm. Find Sam's speed on each part of the journey, and the average speed for the whole trip.
::: solution
Measure time $t$ in hours after noon.

- $t = 0$ to $1$: $15$ km in $1$ hour. Gradient $\frac{15}{1} = 15$: speed $15$ km/h.
- $t = 1$ to $1.5$: the graph is horizontal at $15$ km. Sam is resting.
- $t = 1.5$ to $2.5$: from $15$ km to $27$ km, so $12$ km in $1$ hour: $12$ km/h.
- $t = 2.5$ to $4$: from $27$ km back to $0$ km in $1.5$ hours. Gradient $\frac{0 - 27}{4 - 2.5} = \frac{-27}{1.5} = -18$. The negative sign means Sam is coming home; the speed is $18$ km/h. This is the steepest section, so it is the fastest part.

The whole trip is $27$ km out and $27$ km back, $54$ km in total, in $4$ hours. The average speed is $\frac{54}{4} = 13.5$ km/h.
:::
:::

::: widget plot
f: if(x < 1, 15*x, if(x < 1.5, 15, if(x < 2.5, 15 + 12*(x - 1.5), 27 - 18*(x - 2.5))))
x: 0, 4
y: 0, 30
points: 1,15; 1.5,15; 2.5,27; 4,0
caption: Sam's distance from home (km) against time (hours after noon) from [[#ex-journey]]. Find the four sections: two going out, one resting, one coming back. Which section is steepest, and what does that tell you? Read off how far from home Sam was at $3$ pm.
:::

::: definition Average speed {#def-average-speed}
The **average speed** for a journey is

$$
\text{average speed} = \frac{\text{total distance travelled}}{\text{total time taken}},
$$

including any time spent stopped.
:::

::: warning The average speed is not the average of the speeds
In [[#ex-journey]] the speeds while moving were $15$, $12$ and $18$ km/h, whose mean is $15$ km/h — but the average speed was $13.5$ km/h. The mean of the speeds ignores both the rest and the fact that the parts took different times. Always use total distance divided by total time.
:::

::: warning A graph is not a map
A line going up on a distance–time graph does not mean going uphill, and a line going down does not mean going downhill: the graph shows **distance from the start**, not height or direction on a map. A horizontal line is not a flat road — it is a stop.
:::

::: quiz
On a distance–time graph, a straight section goes from $(2, 30)$ to $(2.5, 40)$, with time in hours and distance in km. What is the speed on this section?
- [ ] $10$ km/h
- [ ] $5$ km/h
- [x] $20$ km/h
- [ ] $16$ km/h
::: solution
The gradient is $\frac{40 - 30}{2.5 - 2} = \frac{10}{0.5} = 20$, so the speed is $20$ km/h: $10$ km in half an hour.
:::
:::

## Conversion graphs {#sec-conversion}

A **conversion graph** changes a measurement in one unit into another unit: miles into kilometres, pounds into another currency, litres into gallons.

::: theorem Conversion graphs through the origin {#thm-conversion}
If $1$ unit of the first kind equals $k$ units of the second kind, and both units measure from the same zero, then $x$ units of the first kind equal $y = kx$ units of the second. The conversion graph is a straight line through the origin with gradient $k$.
:::

::: proof
One unit of the first kind is $k$ of the second, so $x$ units are $x$ times as much: $y = kx$. This is $y = mx + c$ with $m = k$ and $c = 0$, so by [[sequences-and-graphs/gradient-and-intercept#thm-ymxc]] it is a straight line with gradient $k$ crossing the $y$-axis at $0$ — through the origin. That also makes sense directly: $0$ of one unit is $0$ of the other.
:::

::: example Miles and kilometres {#ex-miles}
$5$ miles is approximately $8$ km. Draw a conversion graph, and use it to convert (a) $25$ miles to km, (b) $100$ km to miles.
::: solution
$1$ mile is approximately $\frac{8}{5} = 1.6$ km, so the graph is the line $y = 1.6x$, with miles $x$ across and kilometres $y$ up. It passes through $(0, 0)$, $(5, 8)$ and $(50, 80)$.

(a) Go up from $25$ on the miles axis to the line, then across: $y = 1.6 \times 25 = 40$ km.

(b) Go across from $100$ on the kilometres axis to the line, then down: $1.6x = 100$, so $x = \frac{100}{1.6} = 62.5$ miles.
:::
:::

::: widget plot
f: 1.6*x
x: 0, 60
y: 0, 100
points: 5,8; 25,40; 50,80
caption: The conversion graph $y = 1.6x$ from miles (across) to kilometres (up). The marked points are $5$ miles $= 8$ km, $25$ miles $= 40$ km and $50$ miles $= 80$ km. Use the graph to estimate $60$ km in miles, then check by dividing by $1.6$.
:::

Not every conversion goes through the origin. Temperature scales have different zeros: $0\,°\mathrm{C}$, where water freezes, is $32\,°\mathrm{F}$ on the Fahrenheit scale, and $100\,°\mathrm{C}$, where water boils, is $212\,°\mathrm{F}$.

::: example Celsius and Fahrenheit {#ex-temperature}
Find the equation of the conversion line from Celsius $C$ to Fahrenheit $F$, and convert $20\,°\mathrm{C}$ to Fahrenheit.
::: solution
The line passes through $(0, 32)$ and $(100, 212)$. Its gradient is $\frac{212 - 32}{100 - 0} = \frac{180}{100} = 1.8$, and its intercept is $32$. So

$$
F = 1.8C + 32.
$$

For $C = 20$: $F = 36 + 32 = 68$, so $20\,°\mathrm{C}$ is $68\,°\mathrm{F}$. The gradient says each degree Celsius is $1.8$ degrees Fahrenheit; the intercept says the scales do not start at the same place, so doubling a Celsius temperature does **not** double the Fahrenheit one.
:::
:::

## Rates of change {#sec-rates}

Speed is one example of a much more general idea.

::: definition Rate of change {#def-rate}
When one quantity $y$ depends on another quantity $x$, the **rate of change** of $y$ with respect to $x$ is the change in $y$ for each unit change in $x$. On a straight-line graph it is the gradient. Its units are "units of $y$ per unit of $x$": kilometres per hour, pounds per kilogram, litres per minute.
:::

On a graph of the form $y = mx + c$ the two numbers tell a story: $m$ is the rate of change, and $c$ is the starting value, when $x = 0$.

::: example A taxi fare {#ex-taxi}
A taxi charges a fixed fee of £$3$ plus £$1.50$ per kilometre. Write a formula for the cost £$C$ of a journey of $d$ km, explain the gradient and intercept of its graph, and find the length of a journey that costs £$18$.
::: solution
$C = 1.5d + 3$. The gradient $1.5$ is the rate of change of cost with distance: £$1.50$ per kilometre. The intercept $3$ is the cost of a journey of $0$ km — the fixed fee you pay just for getting in.

For a cost of £$18$: $1.5d + 3 = 18$, so $1.5d = 15$ and $d = 10$ km.
:::
:::

::: example A tank draining {#ex-tank}
A tank holds $600$ litres of water. A valve is opened and the water drains at a steady rate; after $8$ minutes there are $360$ litres left. Find the rate of change and an equation for the volume $V$ litres after $t$ minutes. When will the tank be empty?
::: solution
The rate of change is $\frac{360 - 600}{8 - 0} = \frac{-240}{8} = -30$ litres per minute: the volume falls by $30$ litres every minute. The graph starts at $600$, so

$$
V = 600 - 30t.
$$

The tank is empty when $V = 0$: $30t = 600$, so $t = 20$ minutes. The graph is a straight line from $(0, 600)$ down to $(20, 0)$.
:::
:::

Real-life graphs are not always straight. If you pour water at a steady rate into a vase that is wide at the bottom and narrow at the top, the water level rises slowly at first and faster later, because each litre has less room to spread out. The graph of depth against time is a curve that gets steeper. Where a graph is curved, the rate of change itself is changing.

::: quiz
Water is poured at a steady rate into a tall cylinder (the same width all the way up). Which graph of depth against time is correct?
- [x] a straight line through the origin
- [ ] a curve getting steeper
- [ ] a curve getting less steep
- [ ] a horizontal line
::: solution
Each second adds the same volume, and in a cylinder each litre raises the level by the same height. So the depth rises at a constant rate: a straight line, starting at $0$.
:::
:::

::: application Graphs in science and everyday life
Rates of change are behind many familiar numbers: a speed in km/h, a price in £ per kg, a phone tariff in pence per minute, a heart rate in beats per minute, a car's fuel use in litres per $100$ km. Scientists plot their measurements and read the gradient: the gradient of a distance–time graph is speed, and the gradient of a speed–time graph is acceleration, which you will meet in [[mechanics/kinematics]].
:::

::: history Playfair's graphs
Graphs of real data are younger than you might think. In $1786$ the Scottish engineer William Playfair published *The Commercial and Political Atlas*, in which he showed England's trade with other countries year by year as lines on a grid — one of the first line graphs of real data. He argued that a picture lets the eye take in at once a pattern that would be hard to see in a table of numbers. Playfair is also credited with inventing the bar chart and, in a later book, the pie chart.
:::

## Where this leads {#sec-leads}

A conversion graph is a picture of **direct proportion**, which is studied in [[ratio-and-proportion/direct-proportion]]; speed, density and other rates are in [[ratio-and-proportion/rates-and-compound-measures]]. When the graph is curved, the rate of change at a single instant is the gradient of the curve, the starting idea of [[differentiation/gradient-of-a-curve]]. Distance–time and speed–time graphs come back in [[mechanics/kinematics]].

::: summary
- On a distance–time graph, the gradient is the speed: straight means constant speed, flat means stopped, downward means coming back.
- Average speed $=$ total distance $\div$ total time (including stops) — not the mean of the speeds.
- A conversion graph between units with the same zero is a straight line through the origin, $y = kx$.
- When the zeros differ (like °C and °F), the line has an intercept: $F = 1.8C + 32$.
- On any straight-line graph, the gradient is a rate of change ("per") and the intercept is the starting value.
- A curved graph means the rate of change is changing: steeper means faster.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-car-speed level=1 check="80"}
A car travels $120$ km in $1.5$ hours at a constant speed. On a distance–time graph, what is the gradient of its line, in km/h?
::: solution
Gradient $= \frac{120}{1.5} = 80$. The car's speed is $80$ km/h.
:::
:::

::: exercise {#exr-miles level=1 check="48"}
Using $5$ miles $= 8$ km, convert $30$ miles to kilometres.
::: solution
$1$ mile $= 1.6$ km, so $30$ miles $= 30 \times 1.6 = 48$ km.
:::
:::

::: exercise {#exr-taxi level=1 check="14.5"}
A taxi charges £$2.50$ plus £$1.20$ per kilometre. How much, in pounds, does a $10$ km journey cost?
::: solution
$2.50 + 1.20 \times 10 = 2.50 + 12 = 14.50$, so the journey costs £$14.50$.
:::
:::

::: exercise {#exr-walk level=2 check="6"}
Mia walks $3$ km from home to a park in $45$ minutes, sits in the park for $15$ minutes, and walks home in $30$ minutes. Sketch the distance–time graph. Find her speed on the way home in km/h, and her average speed for the whole outing.
::: solution
The graph rises from $(0, 0)$ to $(45, 3)$ (time in minutes), is flat to $(60, 3)$, and falls to $(90, 0)$.

On the way home she walks $3$ km in $30$ minutes $= 0.5$ hours, so her speed is $\frac{3}{0.5} = 6$ km/h.

The whole outing is $6$ km in $90$ minutes $= 1.5$ hours, so her average speed is $\frac{6}{1.5} = 4$ km/h.
:::
:::

::: exercise {#exr-celsius level=2 check="95"}
Use $F = 1.8C + 32$ to convert $35\,°\mathrm{C}$ to Fahrenheit, and $50\,°\mathrm{F}$ to Celsius.
::: solution
$F = 1.8 \times 35 + 32 = 63 + 32 = 95$, so $35\,°\mathrm{C} = 95\,°\mathrm{F}$.

For $50\,°\mathrm{F}$: $1.8C + 32 = 50$, so $1.8C = 18$ and $C = 10$. So $50\,°\mathrm{F} = 10\,°\mathrm{C}$.
:::
:::

::: exercise {#exr-phone level=2 check="33"}
The monthly cost of a phone plan is a straight-line graph through $(0, 8)$ and $(100, 18)$, where the first coordinate is minutes of calls and the second is the cost in pounds. Find the cost per minute and the fixed charge, and the cost in pounds of a month with $250$ minutes of calls.
::: solution
Gradient: $\frac{18 - 8}{100 - 0} = 0.1$, so calls cost £$0.10$, that is $10$p, per minute. The intercept, £$8$, is the fixed monthly charge. The cost is $C = 0.1m + 8$, and for $m = 250$: $C = 25 + 8 = 33$ pounds.
:::
:::

::: exercise {#exr-tank level=2 check="15"}
A water butt contains $40$ litres. Rain fills it at a steady rate, and after $6$ minutes it holds $64$ litres. It overflows when it holds $100$ litres. After how many minutes will it overflow?
::: solution
The rate is $\frac{64 - 40}{6} = 4$ litres per minute, so $V = 40 + 4t$. It overflows when $40 + 4t = 100$, so $4t = 60$ and $t = 15$ minutes.
:::
:::

::: exercise {#exr-same-temp level=3 check="-40"}
At which temperature do the Celsius and Fahrenheit scales show the same number?
::: hint
On the conversion graph, this is where the line $F = 1.8C + 32$ meets the line $F = C$.
:::
::: solution
We need $C = 1.8C + 32$. Subtract $1.8C$: $-0.8C = 32$, so $C = -40$. Check: $1.8 \times (-40) + 32 = -72 + 32 = -40$. ✓ So $-40\,°\mathrm{C} = -40\,°\mathrm{F}$.
:::
:::

::: exercise {#exr-catch-up level=3 check="10/3"}
A runner leaves a starting point at $10$ km/h. Twelve minutes later a cyclist sets off from the same point along the same road at $25$ km/h. How far from the start, in km, does the cyclist catch the runner?
::: hint
Twelve minutes is $0.2$ hours. Write each person's distance from the start in terms of $t$, the time in hours since the runner left, and find when they are equal. On a graph, this is where two lines cross.
:::
::: solution
After $t$ hours the runner is $10t$ km from the start. The cyclist has been riding for $t - 0.2$ hours, so is $25(t - 0.2) = 25t - 5$ km from the start (for $t \ge 0.2$).

They are level when $10t = 25t - 5$, so $15t = 5$ and $t = \frac{1}{3}$ hour ($20$ minutes after the runner left). The distance is $10 \times \frac{1}{3} = \frac{10}{3} = 3\tfrac{1}{3}$ km.

Check: the cyclist rides for $\frac{1}{3} - \frac{1}{5} = \frac{2}{15}$ hours at $25$ km/h, which is $\frac{50}{15} = \frac{10}{3}$ km. ✓
:::
:::

::: exercise {#exr-vase level=3}
Water is poured at a steady rate into a flask shaped like a cone standing on its base (wide at the bottom, narrow at the top). Describe the graph of the depth of water against time, and explain your answer. How would the graph differ for the same cone turned upside down (point at the bottom)?
::: solution
At the bottom the flask is wide, so each litre spreads over a large area and raises the level only a little: the graph starts with a gentle slope. Higher up the flask is narrower, so each litre raises the level more: the graph gets steeper and steeper. The graph is a curve, starting at the origin, that gets steeper as time goes on.

For the upside-down cone, the bottom is narrow, so the level rises quickly at first, and slows down as the cone widens. The graph starts steep and gets less steep. In both cases the rate of change of depth is not constant, so neither graph is a straight line.
:::
:::

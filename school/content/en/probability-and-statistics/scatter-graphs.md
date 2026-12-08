Do students who revise for longer get higher marks? Do older cars sell for less? Are tall people's feet bigger? Each of these questions is about **two** quantities measured on the same people or objects, and whether they are linked. To answer them you collect pairs of values and plot each pair as a point. The pattern of the points — a rising band, a falling band or a shapeless cloud — tells you about the link, and a line drawn through the points lets you make estimates.

In this lesson you will draw and read scatter graphs, describe correlation, draw a line of best fit through the mean point and use it to estimate values, and learn the most important warning in all of statistics: a correlation does not prove that one thing causes another.

## Plotting pairs of data {#sec-plotting}

Ten students recorded how many hours they revised for a test (marked out of $100$) and the mark they got.

| Hours $x$ | $1$ | $2$ | $2$ | $3$ | $4$ | $4$ | $5$ | $6$ | $7$ | $8$ |
|---|---|---|---|---|---|---|---|---|---|---|
| Mark $y$ | $35$ | $40$ | $48$ | $45$ | $55$ | $52$ | $60$ | $62$ | $70$ | $73$ |

::: definition Scatter graph {#def-scatter}
Data in which each item gives a **pair** of values $(x, y)$ are called **bivariate** data. A **scatter graph** (or scatter diagram) shows bivariate data by plotting one point $(x, y)$ for each pair, with one variable on each axis. The points are not joined up.
:::

Plotting the revision data gives ten points that climb from bottom left to top right. Students who revised longer tended to get higher marks — not always (the student with $2$ hours and $48$ marks beat the student with $3$ hours and $45$), but as a general trend.

::: widget regression
points: 1,35; 2,40; 2,48; 3,45; 4,55; 4,52; 5,60; 6,62; 7,70; 8,73
degree: 1
residuals: false
x: 0, 10
y: 0, 100
caption: The revision data as a scatter graph, with a line of best fit. The points form a narrow rising band: strong positive correlation. Drag a point upwards or downwards and watch the line tilt to follow the data. Drag several points far from the line and the band becomes a cloud — the correlation gets weaker.
:::

## Correlation {#sec-correlation}

::: definition Correlation {#def-correlation}
**Correlation** describes how the points of a scatter graph follow a straight-line trend.

- **Positive correlation**: as one variable increases, the other tends to increase. The points rise from left to right.
- **Negative correlation**: as one variable increases, the other tends to decrease. The points fall from left to right.
- **No correlation**: there is no straight-line trend; the points are scattered without pattern.

The correlation is **strong** when the points lie close to a straight line and **weak** when they are loosely scattered about it.
:::

::: example Describing correlation {#ex-describe}
What kind of correlation would you expect between

(a) the height and the shoe size of adults;

(b) the outdoor temperature and the number of hot drinks sold by a café;

(c) the house number of a family and the height of the tallest person in the house?
::: solution
(a) **Positive** correlation: taller people tend to have bigger feet. It is not perfect — some tall people have small feet — so it is not a very strong correlation.

(b) **Negative** correlation: on warmer days the café tends to sell fewer hot drinks.

(c) **No** correlation: house numbers are given out along the street and have nothing to do with people's heights.
:::
:::

::: quiz
On a scatter graph, the points fall from top left to bottom right and lie very close to a straight line. How would you describe the correlation?
- [ ] Weak positive
- [ ] Strong positive
- [ ] Weak negative
- [x] Strong negative
::: solution
Falling from left to right means negative; lying close to a line means strong.
:::
:::

::: remark Correlation is about straight-line trends
Two quantities can be strongly linked without being correlated in this sense. The height of a ball thrown into the air rises and then falls with time: the points form an arch, there is a perfect pattern, but no straight-line trend. Always look at the graph, not just at a description.
:::

## Lines of best fit {#sec-best-fit}

::: definition Line of best fit {#def-best-fit}
A **line of best fit** is a straight line drawn on a scatter graph that follows the trend of the points as closely as possible, with roughly as many points above it as below it. It is only drawn when there is a correlation. It should pass through the **mean point** $(\bar{x}, \bar{y})$, where $\bar{x}$ is the mean of the $x$-values and $\bar{y}$ the mean of the $y$-values.
:::

Why the mean point? The next rule shows that a line through the mean point balances the points, in the same way as the mean balances a single list of numbers ([[probability-and-statistics/averages-and-spread#thm-balance]]).

::: theorem Lines through the mean point balance the data {#thm-mean-point}
For each point $(x_i, y_i)$ of a scatter graph and a line, call $y_i - (\text{height of the line at } x_i)$ the **vertical deviation** of the point from the line (positive above the line, negative below). If a straight line passes through the mean point $(\bar{x}, \bar{y})$, then the vertical deviations of the points from the line add up to zero, whatever the gradient of the line.
:::

::: proof
A line with gradient $m$ through $(\bar{x}, \bar{y})$ has height $\bar{y} + m(x - \bar{x})$ at $x$. The vertical deviation of the point $(x_i, y_i)$ is

$$
y_i - \bar{y} - m(x_i - \bar{x}).
$$

Adding these for all $n$ points gives

$$
\big[(y_1 - \bar{y}) + \dots + (y_n - \bar{y})\big] - m\big[(x_1 - \bar{x}) + \dots + (x_n - \bar{x})\big].
$$

Each bracket is a sum of deviations from a mean, which is zero by [[probability-and-statistics/averages-and-spread#thm-balance]]. So the total is $0 - m \times 0 = 0$.
:::

So a line through the mean point is "fair": the total amount by which points lie above it equals the total amount by which points lie below it. To draw a line of best fit by eye, plot the mean point first, then turn a ruler about it until it follows the band of points.

::: example Drawing and using a line of best fit {#ex-revision}
For the revision data:

(a) find the mean point;

(b) a line of best fit through the mean point also passes through $(0, 33)$. Find its equation;

(c) estimate the mark of a student who revised for $4.5$ hours.
::: solution
(a) $\bar{x} = \frac{1 + 2 + 2 + 3 + 4 + 4 + 5 + 6 + 7 + 8}{10} = \frac{42}{10} = 4.2$ and $\bar{y} = \frac{35 + 40 + 48 + 45 + 55 + 52 + 60 + 62 + 70 + 73}{10} = \frac{540}{10} = 54$. The mean point is $(4.2, 54)$.

(b) The gradient is $\frac{54 - 33}{4.2 - 0} = \frac{21}{4.2} = 5$, and the line crosses the $y$-axis at $33$, so its equation is $y = 5x + 33$ (see [[sequences-and-graphs/gradient-and-intercept]]). The gradient means: each extra hour of revision goes with about $5$ more marks.

(c) $y = 5 \times 4.5 + 33 = 22.5 + 33 = 55.5$. The estimated mark is about $55$ or $56$.
:::
:::

You can also read estimates straight off the graph: go up from $4.5$ on the $x$-axis to the line, then across to the $y$-axis.

::: definition Interpolation and extrapolation {#def-extrapolation}
Using a line of best fit to estimate a value **inside** the range of the data is **interpolation**. Using it **outside** the range of the data is **extrapolation**.
:::

::: example When estimates go wrong {#ex-extrapolate}
Use the line $y = 5x + 33$ to "predict" the mark of a student who revises for $15$ hours. Is the prediction sensible?
::: solution
$y = 5 \times 15 + 33 = 108$. This is impossible: the test is out of $100$. The data only went up to $8$ hours, and there is no reason for the straight-line trend to continue far beyond it — marks must level off below $100$. This is extrapolation, and it is unreliable.
:::
:::

::: warning Do not trust extrapolation
Interpolation is usually reasonable when the correlation is strong. Extrapolation assumes the trend carries on where you have no data, and trends often change: children grow at a steady rate for years, but a line through their heights would predict giants by the age of $50$. Only extrapolate a little way, if at all, and say that the estimate is unreliable.
:::

::: quiz
A line of best fit is drawn through a scatter graph of $x$ from $10$ to $50$. Which estimate is interpolation?
- [x] The value of $y$ when $x = 35$
- [ ] The value of $y$ when $x = 60$
- [ ] The value of $y$ when $x = 0$
- [ ] The value of $y$ when $x = 100$
::: solution
Only $x = 35$ lies inside the range of the data, $10$ to $50$. The others are extrapolation.
:::
:::

## Outliers {#sec-outliers}

A point that lies far away from the pattern of the others is an **outlier**. It may be a mistake in recording, or a real but unusual case — a student who revised for $6$ hours but was ill on the day of the test.

::: example Spotting an outlier {#ex-outlier}
An eleventh student revised for $6$ hours and scored $20$ marks. How does this point fit the scatter graph, and what should you do with it?
::: solution
The line $y = 5x + 33$ predicts about $5 \times 6 + 33 = 63$ marks for $6$ hours. The actual mark, $20$, is $43$ below the line — far further from it than any other point. It is an outlier.

First find out why: if it was a recording mistake, correct it; if the student was ill, the point does not tell you about the link between revision and marks, and it is reasonable to leave it out when drawing the line, saying that you did so. A line forced through an outlier fits the other points badly.
:::
:::

::: widget regression
points: 1,35; 2,40; 2,48; 3,45; 4,55; 4,52; 5,60; 6,62; 7,70; 8,73; 6,20
degree: 1
residuals: true
x: 0, 10
y: 0, 100
caption: The revision data with the outlier $(6, 20)$ added. The fitted line is dragged down towards it and fits the other ten points worse: the vertical lines (the deviations from the line) are longer. Drag the outlier up to about $(6, 63)$, back into the band, and the line returns to the trend.
:::

## Correlation is not cause {#sec-cause}

A strong correlation shows that two quantities tend to change together. It does **not** show that one causes the other.

::: example Drinks and sunburn {#ex-cause}
Over a summer, a town records the number of cold drinks sold each day and the number of people treated for sunburn. The scatter graph shows strong positive correlation. Does buying cold drinks cause sunburn?
::: solution
No. Both quantities are higher on hot, sunny days. The weather is a **third factor** that causes both: sun makes people thirsty and burns their skin. Banning cold drinks would not reduce sunburn. The correlation is real, but the link between the two variables goes through the weather.
:::
:::

::: warning Correlation does not prove causation
When two quantities are correlated, there are several possible explanations: $x$ causes $y$; $y$ causes $x$; a third factor causes both; or the correlation is a coincidence. A scatter graph alone cannot tell them apart. To show cause, scientists run controlled experiments, changing one thing at a time. Revision probably does improve marks — but students who revise more may also attend more lessons, and the scatter graph cannot separate the two.
:::

::: application Correlation in medicine
In the $1950$s, studies by Richard Doll and Austin Bradford Hill found a strong link between smoking and lung cancer. Because correlation alone does not prove cause, researchers spent years ruling out third factors and gathering other kinds of evidence before it was accepted that smoking causes lung cancer. Careful reasoning about correlation and cause has saved millions of lives.
:::

::: history Regression and correlation
The English scientist Francis Galton studied how the heights of children are related to the heights of their parents. Plotting the data, he noticed that children of very tall parents tend to be tall, but on average less extreme than their parents; in $1886$ he called this **regression** towards the mean. In $1888$ he introduced **correlation** as a measure of how closely two quantities are related. That is why the line of best fit computed by a calculator is still called the **regression line**.
:::

## Where this leads {#sec-leads}

The line of best fit drawn by eye has an exact version, the least-squares regression line, and the strength of correlation can be measured by a number between $-1$ and $1$, the correlation coefficient; both are in [[statistical-inference/correlation-and-regression]]. Straight lines and their equations are studied in [[sequences-and-graphs/gradient-and-intercept]].

::: summary
- A **scatter graph** plots pairs of values $(x, y)$ as points, not joined.
- **Positive correlation**: both increase together; **negative**: one increases as the other decreases; **none**: no straight-line trend. Close to a line means **strong**.
- A **line of best fit** follows the trend and passes through the **mean point** $(\bar{x}, \bar{y})$; the vertical deviations from such a line add to zero.
- Use the line to estimate: **interpolation** (inside the data) is fairly reliable, **extrapolation** (outside) is not.
- An **outlier** is a point far from the pattern; find out why before deciding what to do with it.
- **Correlation does not prove causation**: a third factor or coincidence may explain it.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-types level=1}
State the type of correlation you would expect between:

(a) the age of a child and their reading ability;

(b) the number of hours a phone is used and the percentage of battery left;

(c) a person's shoe size and the number of letters in their first name.
::: solution
(a) Positive: older children tend to read better.

(b) Negative: the more it is used, the less battery is left.

(c) No correlation: the two have nothing to do with each other.
:::
:::

::: exercise {#exr-read-line level=1 check="24"}
A line of best fit has equation $y = 2x + 10$. Use it to estimate $y$ when $x = 7$.
::: solution
$y = 2 \times 7 + 10 = 14 + 10 = 24$.
:::
:::

::: exercise {#exr-mean-point level=1}
Find the mean point of the pairs $(2, 5)$, $(4, 9)$, $(6, 10)$, $(8, 16)$.
::: solution
$\bar{x} = \frac{2 + 4 + 6 + 8}{4} = \frac{20}{4} = 5$ and $\bar{y} = \frac{5 + 9 + 10 + 16}{4} = \frac{40}{4} = 10$. The mean point is $(5, 10)$.
:::
:::

::: exercise {#exr-car level=2 check="6.75"}
The ages of $8$ used cars (in years) and their values (in thousands of pounds) have mean point $(4.5, 9)$. A line of best fit through the mean point has gradient $-1.5$.

(a) Find the equation of the line.

(b) Estimate the value of a $6$-year-old car, in thousands of pounds.
::: solution
(a) The line is $y = -1.5x + c$. It passes through $(4.5, 9)$, so $9 = -1.5 \times 4.5 + c = -6.75 + c$, giving $c = 15.75$. The equation is $y = -1.5x + 15.75$.

(b) $y = -1.5 \times 6 + 15.75 = -9 + 15.75 = 6.75$, so about £$6750$.
:::
:::

::: exercise {#exr-hours-needed level=2 check="7"}
Using the line $y = 5x + 33$ for the revision data, estimate how many hours a student would need to revise to score $68$ marks.
::: solution
Solve $5x + 33 = 68$: $5x = 35$, so $x = 7$ hours. This is inside the range of the data, so it is interpolation.
:::
:::

::: exercise {#exr-umbrellas level=2}
A shop finds a strong positive correlation between the number of umbrellas it sells each day and the number of people who arrive late at a nearby school. A newspaper says: "Umbrellas make children late." Explain why this conclusion is not justified, and suggest a better explanation.
::: solution
Correlation does not prove causation. A third factor, rainy weather, probably causes both: on rainy days more people buy umbrellas, and traffic is slower so more children are late. Buying an umbrella does not make anyone late.
:::
:::

::: exercise {#exr-find-c level=3 check="8"}
A line of best fit passes through the mean point $(6, 20)$ and through the point $(10, 28)$. Its equation is $y = mx + c$. Find $c$.
::: solution
Gradient $m = \frac{28 - 20}{10 - 6} = \frac{8}{4} = 2$. Then $20 = 2 \times 6 + c$, so $c = 8$. The equation is $y = 2x + 8$.
:::
:::

::: exercise {#exr-plant level=3}
A seedling's height $h$ cm was measured every week for $6$ weeks, and a line of best fit gave $h = 2t + 5$, where $t$ is the time in weeks. Use the line to "predict" the height after $5$ years ($260$ weeks), and explain whether you trust the answer.
::: solution
$h = 2 \times 260 + 5 = 525$ cm, more than $5$ metres. This is extrapolation far beyond the data ($6$ weeks). Plants do not keep growing at the same rate: growth slows and stops, and many plants live less than a year. The prediction is not reliable.
:::
:::

::: exercise {#exr-shifted-line level=3}
A line passes through the mean point of $n$ data points, so its vertical deviations add to zero ([[#thm-mean-point]]). The line is now moved up by $d$ units without changing its gradient. Prove that the vertical deviations from the new line add up to $-nd$, and explain why this means a line of best fit should go through the mean point.
::: hint
Each point's vertical deviation changes by the same amount.
:::
::: solution
Raising the line by $d$ raises its height at every $x$ by $d$, so each vertical deviation $y_i - (\text{height of line})$ decreases by $d$. There are $n$ points, so the total decreases by $nd$, from $0$ to $-nd$. If $d > 0$ the points are, in total, below the line; if $d < 0$ they are, in total, above it. Only with $d = 0$ — the line through the mean point — are the points balanced on both sides, which is what a line of best fit should do.
:::
:::

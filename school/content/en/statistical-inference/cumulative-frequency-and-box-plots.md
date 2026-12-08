Two classes sit the same test. Class A has a mean of $58$ marks and class B a mean of $57$. Are the classes much the same? Not necessarily. In class A the marks may run from $30$ to $90$, with a handful of very strong and very weak students; in class B almost everyone may have scored between $50$ and $65$. A single average hides all of this. To compare data sets honestly you need to know how the values are **spread out**, and the range — the gap between the largest and smallest value — is too easily thrown off by one unusual value.

This lesson introduces a more robust way to describe spread: the **quartiles**, which cut the data into four equal parts, and the **interquartile range**, the spread of the middle half. You will draw **box plots**, which show a whole data set in five numbers and make comparisons easy; **cumulative frequency graphs**, which find the median and quartiles of large grouped data sets; and **histograms** with unequal class widths, where the area of a bar — not its height — shows the frequency.

## Quartiles and the interquartile range {#sec-quartiles}

The median splits an ordered list of data into two halves (see [[probability-and-statistics/averages-and-spread]]). Splitting each half again gives the quartiles.

::: definition Quartiles and interquartile range {#def-quartiles}
Arrange $n$ data values in order of size.

- The **median** $Q_2$ is the middle value: the $\frac{n+1}{2}$th value (the mean of the two middle values when $n$ is even).
- The **lower quartile** $Q_1$ is the median of the lower half of the data, and the **upper quartile** $Q_3$ is the median of the upper half. When $n$ is odd, the median itself is left out of both halves.
- The **interquartile range** is $\text{IQR} = Q_3 - Q_1$.

About a quarter of the data lie below $Q_1$, half below $Q_2$ and three quarters below $Q_3$. The IQR is the width of the middle half of the data.
:::

::: example Quartiles of a small data set {#ex-journey}
Eleven students recorded the time, in minutes, of their journey to school:

$$
5, \ 8, \ 9, \ 12, \ 14, \ 15, \ 18, \ 20, \ 22, \ 25, \ 45.
$$

Find the median, the quartiles, the interquartile range and the range.
::: solution
The data are already in order and $n = 11$. The median is the $\frac{11 + 1}{2} = 6$th value: $Q_2 = 15$.

Leaving out the median, the lower half is $5, 8, 9, 12, 14$, with median $Q_1 = 9$. The upper half is $18, 20, 22, 25, 45$, with median $Q_3 = 22$.

$$
\text{IQR} = 22 - 9 = 13 \text{ minutes}, \qquad \text{range} = 45 - 5 = 40 \text{ minutes}.
$$

The single long journey of $45$ minutes makes the range three times the IQR. The IQR does not notice it at all: change $45$ to $90$ and the IQR is still $13$.
:::
:::

::: remark Different conventions
Calculators, spreadsheets and textbooks do not all agree on how to find quartiles of a small data set: some use the $\frac{n+1}{4}$th and $\frac{3(n+1)}{4}$th values, some interpolate between values, some include the median in both halves. For small data sets the answers can differ slightly; for large data sets they are almost the same. In an exam, use the method you have been taught and show it.
:::

The IQR is **resistant**: a few extreme values cannot change it much, because it only looks at the middle half. That is why the IQR is used to decide which values count as unusually extreme.

::: definition Outlier {#def-outlier}
A common rule calls a value an **outlier** if it is more than $1.5$ interquartile ranges beyond the nearer quartile, that is, if it is

$$
\text{less than } Q_1 - 1.5 \times \text{IQR} \qquad\text{or}\qquad \text{greater than } Q_3 + 1.5 \times \text{IQR}.
$$
:::

For the journeys, $Q_3 + 1.5 \times \text{IQR} = 22 + 19.5 = 41.5$, so the $45$-minute journey is an outlier; $Q_1 - 1.5 \times \text{IQR} = 9 - 19.5 < 0$, so there is no outlier at the bottom. An outlier is not automatically a mistake. Perhaps that student lives in the next village. Check it, and decide in context whether to keep it.

The next rule explains what happens to the quartiles when every value is converted to new units — from minutes to seconds, or from degrees Celsius to Fahrenheit.

::: theorem Quartiles under a change of units {#thm-coding}
Suppose every data value $x$ is replaced by $y = ax + b$, where $a > 0$ and $b$ are constants. Then the median and quartiles of the $y$-values are $aQ_1 + b$, $aQ_2 + b$ and $aQ_3 + b$, and the interquartile range of the $y$-values is $a \times \text{IQR}$.
:::

::: proof
Because $a > 0$, the map $x \mapsto ax + b$ keeps the order of values: if $x_1 < x_2$ then $ax_1 + b < ax_2 + b$. So the $k$th smallest $y$-value is $a$ times the $k$th smallest $x$-value, plus $b$. The median and quartiles are found from positions in the ordered list (or as the mean of two neighbouring values, and the mean of $ax_1 + b$ and $ax_2 + b$ is $a$ times the mean of $x_1$ and $x_2$, plus $b$). So each one is transformed in the same way. Finally,

$$
(aQ_3 + b) - (aQ_1 + b) = a(Q_3 - Q_1).
$$

Adding $b$ moves every value along without changing the gaps between them; multiplying by $a$ stretches every gap by the factor $a$.
:::

## Box plots {#sec-box-plots}

::: definition Box plot {#def-box-plot}
A **box plot** (or box-and-whisker diagram) is drawn over a scale. A **box** runs from the lower quartile to the upper quartile, with a line across it at the median. **Whiskers** run from the box out to the smallest and largest values. If outliers are shown, the whiskers stop at the most extreme values that are not outliers, and each outlier is marked with a cross.
:::

The five numbers used — smallest value, $Q_1$, median, $Q_3$, largest value — are called the **five-number summary**. A box plot shows at a glance where the middle half of the data lies (the box), where the centre is (the median line) and how far the tails reach (the whiskers). For the journeys, the box runs from $9$ to $22$ with a line at $15$, the left whisker reaches $5$, the right whisker reaches $25$, and a cross marks the outlier at $45$.

The shape of a box plot also shows **skew**. If the median is nearer the lower quartile ($Q_2 - Q_1 < Q_3 - Q_2$) the upper part of the data is more spread out and the distribution has **positive skew** (a long tail to the right, like incomes or journey times). If the median is nearer the upper quartile, the skew is **negative**. Equal gaps suggest a **symmetrical** distribution.

::: example Comparing two classes {#ex-compare}
The test marks of two classes have these five-number summaries:

| | min | $Q_1$ | median | $Q_3$ | max |
|---|---|---|---|---|---|
| class A | $32$ | $48$ | $57$ | $66$ | $85$ |
| class B | $40$ | $52$ | $55$ | $59$ | $78$ |

Compare the marks of the two classes.
::: solution
Compare an average and a spread, and say what each comparison means.

- **Average**: the median of class A ($57$) is higher than the median of class B ($55$), so on average class A did slightly better.
- **Spread**: the IQR of class A is $66 - 48 = 18$ and of class B is $59 - 52 = 7$. The marks in class B are much more consistent; class A has a wider mix of strong and weak results.

The ranges ($53$ and $38$) point the same way, but the IQR is the better measure because it is not affected by one extreme student.
:::
:::

::: warning Compare like with like, and in context
A comparison needs **two** statements — one about an average, one about spread — and each must be interpreted in the context ("class B's marks were more consistent"), not just stated ("B has a smaller IQR"). Do not compare the median of one data set with the mean of another, or the IQR of one with the range of the other.
:::

::: quiz
A box plot has $Q_1 = 20$, median $= 24$ and $Q_3 = 40$. What does this suggest about the data?
- [ ] Negative skew
- [ ] A symmetrical distribution
- [x] Positive skew
- [ ] An outlier below $20$
::: solution
$Q_2 - Q_1 = 4$ is much smaller than $Q_3 - Q_2 = 16$: the values above the median are much more spread out than those below, which is positive skew.
:::
:::

## Cumulative frequency {#sec-cumulative}

For a large data set given in a grouped frequency table, the individual values are lost and we cannot count positions directly. Instead we **estimate** the median and quartiles from a graph.

::: definition Cumulative frequency {#def-cumulative}
The **cumulative frequency** up to a value $x$ is the number of data values less than or equal to $x$: the running total of the frequencies. A **cumulative frequency graph** plots the cumulative frequency at the **upper end** of each class, starting from $0$ at the lower end of the first class, and joins the points with straight lines or a smooth curve.
:::

The points are plotted at the upper class boundaries because only there do we know the exact running total: by the end of a class, every value in it has been counted.

The times taken by $120$ runners to complete a $5$ km fun run are shown below.

| time $t$ (minutes) | frequency | cumulative frequency |
|---|---|---|
| $15 < t \le 20$ | $6$ | $6$ |
| $20 < t \le 25$ | $18$ | $24$ |
| $25 < t \le 30$ | $36$ | $60$ |
| $30 < t \le 35$ | $32$ | $92$ |
| $35 < t \le 40$ | $20$ | $112$ |
| $40 < t \le 50$ | $8$ | $120$ |

The points to plot are $(15, 0)$, $(20, 6)$, $(25, 24)$, $(30, 60)$, $(35, 92)$, $(40, 112)$ and $(50, 120)$.

::: widget plot
f: if(x < 20, 6(x - 15)/5, if(x < 25, 6 + 18(x - 20)/5, if(x < 30, 24 + 36(x - 25)/5, if(x < 35, 60 + 32(x - 30)/5, if(x < 40, 92 + 20(x - 35)/5, 112 + 8(x - 40)/10)))))
x: 15, 50
y: 0, 125
points: 20,6; 25,24; 30,60; 35,92; 40,112; 50,120
hlines: 30; 60; 90
labels: cumulative frequency
caption: The cumulative frequency graph of the fun-run times, with the points joined by straight lines. The horizontal lines are at $30$, $60$ and $90$ — a quarter, a half and three quarters of $120$. Follow each one across to the graph and down to the time axis to read off $Q_1$, the median and $Q_3$. The graph is steepest where the frequencies are largest, between $25$ and $35$ minutes.
:::

To read the median from the graph, go across from half of the total frequency; for the quartiles, from a quarter and three quarters of it. With large data sets we use $\frac{n}{2}$, $\frac{n}{4}$ and $\frac{3n}{4}$ rather than $\frac{n+1}{2}$ and so on — the difference is far smaller than the accuracy of any reading from a graph.

::: example Median and quartiles from cumulative frequency {#ex-fun-run}
For the fun-run data, estimate (a) the median, (b) the interquartile range, (c) the number of runners who took $28$ minutes or less.
::: solution
Read the graph, or calculate along the straight-line segments (which is what the graph does).

(a) Half of $120$ is $60$, and the cumulative frequency reaches $60$ exactly at $t = 30$. Median $\approx 30$ minutes.

(b) $Q_1$: a quarter of $120$ is $30$. The cumulative frequency is $24$ at $25$ minutes and $60$ at $30$ minutes, so $30$ is $\frac{30 - 24}{60 - 24} = \frac{6}{36}$ of the way along that segment:

$$
Q_1 \approx 25 + \frac{6}{36} \times 5 \approx 25.8.
$$

$Q_3$: three quarters of $120$ is $90$, between $60$ (at $30$ minutes) and $92$ (at $35$ minutes):

$$
Q_3 \approx 30 + \frac{30}{32} \times 5 \approx 34.7.
$$

So $\text{IQR} \approx 34.7 - 25.8 = 8.9$ minutes.

(c) At $t = 28$, three fifths of the way through the class $25 < t \le 30$:

$$
24 + \frac{3}{5} \times 36 = 24 + 21.6 = 45.6,
$$

so about $46$ runners took $28$ minutes or less.
:::
:::

::: remark Estimates, not exact values
Joining the points with straight lines assumes that the values are spread evenly within each class. That is rarely exactly true, so every value read from a cumulative frequency graph is an **estimate**. Say so in your answer.
:::

## Histograms and frequency density {#sec-histograms}

A bar chart of grouped data works well when every class has the same width. In the fun-run table the last class, $40 < t \le 50$, is twice as wide as the others. If we drew its bar with height $8$, the eye would see a bar of twice the width and read it as twice as many runners. A **histogram** fixes this by making the **area** of each bar show its frequency.

::: definition Frequency density and histogram {#def-histogram}
For a class of grouped continuous data,

$$
\text{frequency density} = \frac{\text{frequency}}{\text{class width}}.
$$ {#eq-density}

A **histogram** draws, for each class, a bar from the lower to the upper class boundary, with height equal to the frequency density. There are no gaps between the bars, because the data are continuous.
:::

::: theorem Area shows frequency {#thm-area}
In a histogram, the area of each bar equals the frequency of its class, and the total area equals the total frequency.
:::

::: proof
A bar has width equal to the class width $w$ and height equal to the frequency density $\frac{f}{w}$. Its area is $w \times \frac{f}{w} = f$, the frequency. Adding over all the bars, the total area is the sum of all the frequencies.
:::

For the fun run the frequency densities are $\frac{6}{5} = 1.2$, $\frac{18}{5} = 3.6$, $\frac{36}{5} = 7.2$, $\frac{32}{5} = 6.4$, $\frac{20}{5} = 4$ and, for the wide last class, $\frac{8}{10} = 0.8$.

::: widget plot
f: if(x <= 20, 1.2, if(x <= 25, 3.6, if(x <= 30, 7.2, if(x <= 35, 6.4, if(x <= 40, 4, 0.8)))))
x: 15, 50
y: 0, 8
shade: 15, 50
labels: frequency density
caption: The histogram of the fun-run times: the height of each bar is the frequency density, so the area of each bar is the number of runners in that class. The last bar is wide and low: $10 \times 0.8 = 8$ runners. The total shaded area is $120$, the number of runners. Compare the shape with the cumulative frequency graph: where the histogram is tall, the cumulative frequency graph is steep.
:::

::: example Reading a histogram {#ex-apples}
A histogram shows the masses of some apples:

| mass $m$ (grams) | $100 < m \le 120$ | $120 < m \le 130$ | $130 < m \le 140$ | $140 < m \le 160$ |
|---|---|---|---|---|
| frequency density | $0.5$ | $2.0$ | $1.8$ | $0.6$ |

(a) How many apples are there?

(b) Estimate the number of apples with masses between $125$ g and $145$ g.
::: solution
(a) Frequency $=$ frequency density $\times$ class width:

$$
20 \times 0.5 + 10 \times 2.0 + 10 \times 1.8 + 20 \times 0.6 = 10 + 20 + 18 + 12 = 60.
$$

There are $60$ apples.

(b) Take the part of each bar between $125$ and $145$, assuming the apples are spread evenly within each class:

- from $125$ to $130$: $5 \times 2.0 = 10$;
- from $130$ to $140$: $10 \times 1.8 = 18$;
- from $140$ to $145$: $5 \times 0.6 = 3$.

About $10 + 18 + 3 = 31$ apples.
:::
:::

::: warning Height is not frequency
On a histogram with unequal class widths, the tallest bar is not necessarily the class with the most values: it is the class where the values are most **crowded**. To read a frequency, always multiply the height by the width. And when you draw a histogram, label the vertical axis "frequency density", never "frequency".
:::

::: quiz
On a histogram, the class $20 < x \le 50$ has frequency density $1.5$. What is its frequency?
- [ ] $1.5$
- [ ] $20$
- [x] $45$
- [ ] $75$
::: solution
The class width is $50 - 20 = 30$, so the frequency is $30 \times 1.5 = 45$.
:::
:::

::: example Estimating the median from a table {#ex-interpolate}
Without drawing a graph, use the fun-run table to estimate the median by **linear interpolation**, and check that it agrees with the histogram.
::: solution
The median is the $60$th value. The cumulative frequencies show that $24$ runners finished in $25$ minutes or less and $60$ in $30$ minutes or less, so the $60$th runner is at the very end of the class $25 < t \le 30$: median $\approx 25 + \frac{60 - 24}{36} \times 5 = 30$ minutes.

On the histogram, the area to the left of $t = 30$ is $5 \times 1.2 + 5 \times 3.6 + 5 \times 7.2 = 6 + 18 + 36 = 60$, exactly half of the total area $120$. The median is the value that splits the area of a histogram in half.
:::
:::

::: application Growth charts
The growth charts used by health visitors to follow babies' weights and heights are built from close relatives of the quartiles, the **percentiles**: the $25$th percentile is the lower quartile, the $50$th the median and the $75$th the upper quartile. The lines on the chart show, for each age, the weights below which given percentages of healthy babies lie — for example $2\%$, $25\%$, $50\%$, $75\%$ and $98\%$. A baby who stays near the same line is growing steadily, whichever line it is.
:::

::: history Ogives, histograms and box plots
Francis Galton drew cumulative frequency curves in the $1870$s and called them **ogives**, after the curved shape of an arch in architecture; he also popularised quartiles and percentiles. Karl Pearson introduced the word **histogram** in his lectures in the $1890$s. The box plot is much younger: the American statistician John Tukey made it popular in his book *Exploratory Data Analysis* ($1977$), as a quick way to draw a data set by hand.
:::

## Where this leads {#sec-leads}

The area idea in a histogram is the key to continuous probability: in [[statistical-inference/normal-distribution]] probabilities are areas under a smooth curve, which is what a histogram of a huge data set with very narrow classes would look like. Box plots and quartiles return whenever you compare samples, for example in [[statistical-inference/sampling]].

::: summary
- The **quartiles** $Q_1$, $Q_2$, $Q_3$ split ordered data into four equal parts; the **interquartile range** $Q_3 - Q_1$ is the spread of the middle half and is not affected by extreme values.
- An **outlier** is a value more than $1.5 \times \text{IQR}$ below $Q_1$ or above $Q_3$.
- A **box plot** shows the five-number summary; the position of the median in the box shows skew.
- When comparing data sets, compare an average **and** a spread, and interpret both in context.
- A **cumulative frequency graph** plots running totals at upper class boundaries; read the median at $\frac{n}{2}$ and the quartiles at $\frac{n}{4}$ and $\frac{3n}{4}$ (estimates).
- In a **histogram**, height $=$ frequency density $=$ frequency $\div$ class width, so **area** shows frequency.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-iqr-odd level=1 check="7"}
Find the interquartile range of $3, 5, 7, 8, 10, 12, 15$.
::: solution
There are $7$ values, so the median is the $4$th, $8$. The lower half $3, 5, 7$ has median $Q_1 = 5$; the upper half $10, 12, 15$ has median $Q_3 = 12$. $\text{IQR} = 12 - 5 = 7$.
:::
:::

::: exercise {#exr-density level=1 check="4.5"}
The class $20 < x \le 30$ has frequency $45$. Find its frequency density.
::: solution
Frequency density $= \frac{45}{30 - 20} = \frac{45}{10} = 4.5$.
:::
:::

::: exercise {#exr-read-box level=1 check="12"}
A box plot shows a smallest value of $12$, lower quartile $18$, median $23$, upper quartile $30$ and largest value $41$. Find the interquartile range.
::: solution
$\text{IQR} = 30 - 18 = 12$. (The range is $41 - 12 = 29$.)
:::
:::

::: exercise {#exr-iqr-even level=2 check="7"}
Find the interquartile range of $2, 4, 4, 5, 7, 8, 9, 11, 12, 15$.
::: solution
There are $10$ values, so the median is the mean of the $5$th and $6$th: $\frac{7 + 8}{2} = 7.5$. The lower half $2, 4, 4, 5, 7$ has median $Q_1 = 4$; the upper half $8, 9, 11, 12, 15$ has median $Q_3 = 11$. $\text{IQR} = 11 - 4 = 7$.
:::
:::

::: exercise {#exr-fence level=2 check="50"}
A data set has $Q_1 = 20$ and $Q_3 = 32$. Find the value above which a data value counts as an outlier, and decide whether $52$ is an outlier.
::: solution
$\text{IQR} = 12$, so the upper limit is $Q_3 + 1.5 \times 12 = 32 + 18 = 50$. Since $52 > 50$, it is an outlier.
:::
:::

::: exercise {#exr-bar-frequency level=2 check="36"}
On a histogram, the bar for the class $10 < x \le 25$ has height $2.4$. How many values are in this class?
::: solution
Frequency $=$ width $\times$ frequency density $= 15 \times 2.4 = 36$.
:::
:::

::: exercise {#exr-over-37 level=3 check="20"}
Use the fun-run table to estimate how many runners took more than $37$ minutes.
::: hint
First estimate how many took $37$ minutes or less, assuming times are spread evenly within each class.
:::
::: solution
By $35$ minutes the cumulative frequency is $92$. The class $35 < t \le 40$ holds $20$ runners, and $37$ is $\frac{2}{5}$ of the way through it, so about $\frac{2}{5} \times 20 = 8$ more finished by $37$ minutes: $92 + 8 = 100$. So about $120 - 100 = 20$ runners took more than $37$ minutes.
:::
:::

::: exercise {#exr-fahrenheit level=3 check="9"}
The daily maximum temperatures in a town over a month have an interquartile range of $5$ °C. Temperatures are converted to Fahrenheit with $F = 1.8C + 32$. Find the interquartile range in °F, and explain why the $32$ makes no difference.
::: solution
By [[#thm-coding]] with $a = 1.8$ and $b = 32$, the IQR becomes $1.8 \times 5 = 9$ °F. Adding $32$ moves both quartiles up by $32$, so their difference is unchanged; only the stretch by $1.8$ changes the spread.
:::
:::

::: exercise {#exr-scale level=3 check="30"}
On a histogram, the bar for $10 < x \le 20$ is $3$ cm tall and represents $15$ people. The bar for $20 < x \le 50$ is $2$ cm tall, drawn with the same horizontal scale of $1$ cm for $5$ units of $x$. How many people does it represent?
::: hint
Area is proportional to frequency. Work out the areas of both bars in cm².
:::
::: solution
The first bar is $\frac{10}{5} = 2$ cm wide and $3$ cm tall, area $6$ cm², for $15$ people: $2.5$ people per cm². The second bar is $\frac{30}{5} = 6$ cm wide and $2$ cm tall, area $12$ cm², so it represents $12 \times 2.5 = 30$ people.
:::
:::

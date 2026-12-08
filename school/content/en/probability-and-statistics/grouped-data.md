A football club records how many goals its team scores in each of $20$ matches. Writing out twenty numbers is fine, but a club with records for $2000$ matches, or a scientist who measures $500$ plants, needs a better way to organise data. The answer is a **frequency table**: instead of listing every value, you list each value (or each group of values) once, with the number of times it occurs.

In this lesson you will find averages from frequency tables, group data into classes when there are many different values, **estimate** the mean of grouped data and see exactly how good that estimate is, and draw frequency polygons to compare two data sets at a glance.

## Frequency tables {#sec-frequency}

::: definition Frequency table {#def-frequency}
The **frequency** of a value is the number of times it occurs in a data set. A **frequency table** lists each value $x$ next to its frequency $f$. The total of the frequencies, $\sum f$, is the number of values $n$.
:::

The symbol $\sum$ (the Greek capital letter sigma) means "add up": $\sum f$ is the sum of all the frequencies, and $\sum fx$ is the sum of all the products $f \times x$.

Here are the goals scored by the team in $20$ matches:

| Goals $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Frequency $f$ | $4$ | $7$ | $5$ | $3$ | $1$ |

The table says that the team scored no goals in $4$ matches, one goal in $7$ matches, and so on. To find the mean you need the total number of goals. The $7$ matches with one goal give $7 \times 1 = 7$ goals, the $5$ matches with two goals give $5 \times 2 = 10$ goals, and so on.

::: theorem The mean of a frequency table {#thm-freq-mean}
For a frequency table with values $x$ and frequencies $f$,

$$
\text{mean} = \frac{\sum fx}{\sum f}.
$$ {#eq-freq-mean}
:::

::: proof
The value $x$ occurs $f$ times, so in the sum of all the data it contributes $x + x + \dots + x$ ($f$ times), which is $fx$. Adding these contributions for every row gives the sum of all the data, $\sum fx$. The number of values is the total frequency $\sum f$. By the definition of the mean ([[probability-and-statistics/averages-and-spread#def-mean]]), the mean is $\frac{\sum fx}{\sum f}$.
:::

::: example Averages from a frequency table {#ex-goals}
Find the mean, median, mode and range of the goals in the table above.
::: solution
Add a column (here a row) of $fx$:

| Goals $x$ | $0$ | $1$ | $2$ | $3$ | $4$ | Total |
|---|---|---|---|---|---|---|
| Frequency $f$ | $4$ | $7$ | $5$ | $3$ | $1$ | $20$ |
| $fx$ | $0$ | $7$ | $10$ | $9$ | $4$ | $30$ |

**Mean** $= \frac{30}{20} = 1.5$ goals per match.

**Median.** There are $20$ values, so the median is halfway between the $10$th and $11$th. Count through the table: the values $0$ fill positions $1$ to $4$, and the values $1$ fill positions $5$ to $11$. Both the $10$th and $11$th values are $1$, so the median is $1$ goal.

**Mode.** The highest frequency is $7$, for $1$ goal, so the mode is $1$.

**Range** $= 4 - 0 = 4$ goals.
:::
:::

::: warning Divide by the total frequency, not by the number of rows
A common mistake is to add the $fx$ row and divide by $5$ (the number of different values) to get $30 \div 5 = 6$. Another is to add the frequencies and divide by $5$. The mean is the total of all the data, $\sum fx$, divided by **how many values there are**, $\sum f = 20$. A good check: the mean must lie between the smallest and largest values, here $0$ and $4$; the answer $6$ cannot be right.
:::

::: warning The mode is a value, not a frequency
The mode of the goals is $1$ (the value with the highest frequency), not $7$ (the highest frequency itself).
:::

## Grouping data {#sec-grouping}

When the data have many different values — test marks, heights, times — a table with one row per value would be almost as long as the list. Instead the values are put into groups.

::: definition Grouped frequency table and classes {#def-grouped}
In a **grouped frequency table** the values are sorted into **classes** (groups) that do not overlap and between them cover every value; the table gives the frequency of each class. The class with the highest frequency is the **modal class**. The **midpoint** of a class is the number halfway between its lower and upper boundaries.
:::

For **discrete** data (whole numbers, such as marks) the classes are written $10$–$19$, $20$–$29$, …. For **continuous** data (measurements such as time or length) they are written with inequalities, $10 \le t < 20$, $20 \le t < 30$, …, so that a value such as $20$ belongs to exactly one class. Classes of equal width make tables easier to read and compare.

::: example Making a grouped table {#ex-marks}
These are the marks out of $50$ of $20$ students:

$$
23, 41, 35, 18, 29, 44, 31, 27, 38, 12, 33, 26, 47, 36, 21, 30, 39, 25, 34, 42
$$

Put them in a grouped frequency table with classes $10$–$19$, $20$–$29$, $30$–$39$ and $40$–$49$, and find the modal class.
::: solution
Go through the list once, making a tally mark in the right class for each mark (see [[sorting/tally-charts]]), then count the tallies:

| Mark | Tally | Frequency |
|---|---|---|
| $10$–$19$ | II | $2$ |
| $20$–$29$ | IIII I | $6$ |
| $30$–$39$ | IIII III | $8$ |
| $40$–$49$ | IIII | $4$ |

The frequencies add to $2 + 6 + 8 + 4 = 20$, so no mark was missed. The modal class is $30$–$39$.
:::
:::

Grouping makes the shape of the data easy to see, but it throws information away: from the table alone you can no longer tell whether the two marks in the $10$–$19$ class were $10$ and $11$ or $18$ and $19$. That is why the mean of grouped data can only be **estimated**.

::: widget chart
data: 0–10=3; 10–20=7; 20–30=11; 30–40=6; 40–50=3
type: bar
xlabel: Homework time (minutes)
ylabel: Frequency
caption: Time spent on homework by $30$ students, grouped in $10$-minute classes ($0$–$10$ means $0 \le t < 10$, and so on). The modal class, $20 \le t < 30$, has the tallest bar. Switch to the pie chart: the modal class takes more than a third of the circle, $\frac{11}{30}$ of it.
:::

## Estimating the mean {#sec-estimate}

Since we do not know the values inside each class, we pretend that every value in a class sits at its midpoint. Then [[#thm-freq-mean]] gives an **estimate of the mean**:

$$
\text{estimated mean} = \frac{\sum f \times (\text{midpoint})}{\sum f}.
$$ {#eq-est-mean}

::: example Estimating the mean homework time {#ex-homework}
The table shows the time $t$ minutes that $30$ students spent on homework. Estimate the mean time, and find the modal class and the class that contains the median.

| Time $t$ (minutes) | $0 \le t < 10$ | $10 \le t < 20$ | $20 \le t < 30$ | $30 \le t < 40$ | $40 \le t < 50$ |
|---|---|---|---|---|---|
| Frequency $f$ | $3$ | $7$ | $11$ | $6$ | $3$ |
::: solution
The midpoints are $5, 15, 25, 35, 45$. Multiply each by its frequency:

| Midpoint $x$ | $5$ | $15$ | $25$ | $35$ | $45$ | Total |
|---|---|---|---|---|---|---|
| $f$ | $3$ | $7$ | $11$ | $6$ | $3$ | $30$ |
| $fx$ | $15$ | $105$ | $275$ | $210$ | $135$ | $740$ |

Estimated mean $= \frac{740}{30} \approx 24.7$ minutes.

The modal class is $20 \le t < 30$, with frequency $11$.

The median is halfway between the $15$th and $16$th values. Running totals of the frequencies are $3$, $3 + 7 = 10$, $10 + 11 = 21$: the first $10$ values are below $20$ minutes and the $11$th to $21$st values are in $20 \le t < 30$. So the median lies in the class $20 \le t < 30$.
:::
:::

How far from the truth can this estimate be? The next rule gives an exact answer.

::: theorem Bounds for the mean of grouped data {#thm-bounds}
The true mean of grouped data lies between

$$
\frac{\sum f \times (\text{lower boundary})}{\sum f} \quad\text{and}\quad \frac{\sum f \times (\text{upper boundary})}{\sum f}.
$$

If all the classes have the same width $w$, the estimated mean from midpoints is exactly halfway between these bounds.
:::

::: proof
Every value is at least the lower boundary of its class, so the sum of the $f$ values in a class is at least $f \times (\text{lower boundary})$. Adding over all classes, the sum of all the data is at least $\sum f \times (\text{lower boundary})$; dividing by $n = \sum f$ gives the lower bound for the mean. In the same way every value is at most the upper boundary, which gives the upper bound.

If every class has width $w$, then each midpoint is $\text{lower boundary} + \frac{w}{2}$ and each upper boundary is $\text{lower boundary} + w$. So the estimate is the lower bound plus $\frac{w}{2}$ (by the same argument as [[probability-and-statistics/averages-and-spread#thm-shift]]), and the upper bound is the lower bound plus $w$. The estimate is halfway.
:::

For the homework times, the lower bound is $\frac{3 \times 0 + 7 \times 10 + 11 \times 20 + 6 \times 30 + 3 \times 40}{30} = \frac{590}{30} \approx 19.7$ and the upper bound is $\frac{890}{30} \approx 29.7$. The true mean lies between about $19.7$ and $29.7$ minutes, and our estimate, $24.7$, is in the middle. Narrower classes give tighter bounds.

::: example How good is the estimate? {#ex-marks-estimate}
Use the grouped table of [[#ex-marks]] to estimate the mean mark, and compare it with the true mean of the $20$ marks.
::: solution
For whole-number marks the class $10$–$19$ contains $10, 11, \dots, 19$, and its midpoint is $\frac{10 + 19}{2} = 14.5$. The other midpoints are $24.5$, $34.5$ and $44.5$.

$$
\text{estimated mean} = \frac{2 \times 14.5 + 6 \times 24.5 + 8 \times 34.5 + 4 \times 44.5}{20} = \frac{29 + 147 + 276 + 178}{20} = \frac{630}{20} = 31.5.
$$

The true marks add up to $631$, so the true mean is $\frac{631}{20} = 31.55$. The estimate is very close — the values above and below the midpoints of each class have nearly cancelled out.
:::
:::

::: quiz
In a grouped table, $8$ parcels have a mass in the class $2 \le m < 4$ kg and $2$ parcels are in the class $4 \le m < 6$ kg. What is the estimated mean mass?
- [ ] $4$ kg
- [x] $3.4$ kg
- [ ] $17$ kg
- [ ] $3$ kg
::: solution
Midpoints $3$ and $5$: $\frac{8 \times 3 + 2 \times 5}{10} = \frac{34}{10} = 3.4$ kg. The answer $4$ kg is the average of the two midpoints, which ignores the fact that most parcels are in the lighter class; $17$ divides by $2$ rows instead of $10$ parcels.
:::
:::

::: remark Why "estimate"?
Always say "estimated mean" for grouped data, and do not give the answer to more accuracy than it deserves: $24.7$ minutes is sensible, $24.666\ldots$ suggests a precision the table does not have. The range of grouped data can only be estimated too: for the homework times it is at most $50 - 0 = 50$ minutes.
:::

## Frequency polygons {#sec-polygons}

A bar chart of a grouped table shows one data set clearly, but two bar charts on top of each other are hard to read. A frequency polygon is lighter.

::: definition Frequency polygon {#def-polygon}
A **frequency polygon** for a grouped frequency table is drawn by plotting, for each class, the point (midpoint of the class, frequency) and joining neighbouring points with straight lines.
:::

The polygon joins the midpoints of the tops of the bars of the bar chart. Do not join the first point back to the last, and do not draw lines beyond the first and last points.

::: example Comparing two classes {#ex-polygons}
Class B also recorded their homework times:

| Time $t$ (minutes) | $0 \le t < 10$ | $10 \le t < 20$ | $20 \le t < 30$ | $30 \le t < 40$ | $40 \le t < 50$ |
|---|---|---|---|---|---|
| Class A | $3$ | $7$ | $11$ | $6$ | $3$ |
| Class B | $1$ | $4$ | $9$ | $10$ | $6$ |

Describe how to draw the frequency polygons, and compare the two classes.
::: solution
For class A plot $(5, 3)$, $(15, 7)$, $(25, 11)$, $(35, 6)$, $(45, 3)$ and join them in order; for class B plot $(5, 1)$, $(15, 4)$, $(25, 9)$, $(35, 10)$, $(45, 6)$ and join them.

Class B's polygon lies to the right of class A's: its modal class is $30 \le t < 40$ instead of $20 \le t < 30$. Its estimated mean is $\frac{1 \times 5 + 4 \times 15 + 9 \times 25 + 10 \times 35 + 6 \times 45}{30} = \frac{910}{30} \approx 30.3$ minutes, compared with about $24.7$ for class A. On average, class B spent longer on homework.
:::
:::

::: widget plot
f: if(x < 15, 3 + 0.4(x - 5), if(x < 25, 7 + 0.4(x - 15), if(x < 35, 11 - 0.5(x - 25), 6 - 0.3(x - 35)))); if(x < 15, 1 + 0.3(x - 5), if(x < 25, 4 + 0.5(x - 15), if(x < 35, 9 + 0.1(x - 25), 10 - 0.4(x - 35))))
x: 5, 45
y: 0, 12
labels: Class A; Class B
points: 5,3; 15,7; 25,11; 35,6; 45,3; 5,1; 15,4; 25,9; 35,10; 45,6
caption: Frequency polygons of the homework times of the two classes, plotted at the class midpoints $5, 15, 25, 35, 45$. Class B's peak is further right: its students tend to spend longer on homework. Comparing polygons is fair here because both classes have $30$ students; for groups of different sizes, compare their shapes and averages rather than the heights.
:::

::: application Grouped data in science and government
Censuses publish populations in age groups ($0$–$4$, $5$–$9$, …) rather than as millions of individual ages, and doctors compare a child's height with grouped data from thousands of children. Grouping keeps people's exact data private and makes huge data sets readable; the price is that averages can only be estimated — with known bounds, as [[#thm-bounds]] shows.
:::

::: history Tables of the living and the dead
In $1662$ John Graunt, a London shopkeeper, published *Natural and Political Observations upon the Bills of Mortality*. He collected the weekly lists of burials in London and counted them by cause and by year, building tables of frequencies from which he drew conclusions about the whole city — for example, that more boys than girls are born. His book is often seen as the beginning of statistics about populations.
:::

## Where this leads {#sec-leads}

Running totals of frequencies, which we used to find the median class, become **cumulative frequency** graphs in [[statistical-inference/cumulative-frequency-and-box-plots]]; there you will estimate the median and quartiles of grouped data and draw histograms for classes of different widths. Frequency polygons for very large data sets become smooth curves, such as the bell curve of [[statistical-inference/normal-distribution]].

::: summary
- A **frequency table** lists each value $x$ with its frequency $f$; the number of values is $\sum f$.
- Mean of a frequency table $= \frac{\sum fx}{\sum f}$; the mode is the value with the highest frequency, not the frequency itself.
- For many different values, group them into **classes** that do not overlap; the class with the highest frequency is the **modal class**.
- Estimate the mean of grouped data with midpoints: $\frac{\sum f \times \text{midpoint}}{\sum f}$. It is only an estimate.
- The true mean lies between the means calculated with lower and upper class boundaries.
- Find the class containing the median with running totals of the frequencies.
- A **frequency polygon** joins the points (midpoint, frequency); it makes two data sets easy to compare.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-siblings level=1 check="0.95"}
$20$ students were asked how many brothers and sisters they have.

| Siblings | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| Frequency | $6$ | $10$ | $3$ | $1$ |

Find the mean number of siblings.
::: solution
$\sum fx = 6 \times 0 + 10 \times 1 + 3 \times 2 + 1 \times 3 = 0 + 10 + 6 + 3 = 19$ and $\sum f = 20$. The mean is $\frac{19}{20} = 0.95$.
:::
:::

::: exercise {#exr-shoes level=1 check="5"}
The shoe sizes of $20$ people are:

| Size | $3$ | $4$ | $5$ | $6$ | $7$ |
|---|---|---|---|---|---|
| Frequency | $2$ | $5$ | $8$ | $4$ | $1$ |

Find the median shoe size.
::: solution
The median is halfway between the $10$th and $11$th values. Running totals: $2$, $7$, $15$, …: sizes $3$ and $4$ fill positions $1$ to $7$, and size $5$ fills positions $8$ to $15$. Both the $10$th and $11$th values are $5$, so the median is size $5$.
:::
:::

::: exercise {#exr-midpoint level=1 check="155"}
What is the midpoint of the class $150 \le h < 160$ (heights in cm)?
::: solution
Halfway between $150$ and $160$: $\frac{150 + 160}{2} = 155$ cm.
:::
:::

::: exercise {#exr-apples level=2 check="120"}
The masses of $40$ apples are shown in the table. Estimate the mean mass, in grams.

| Mass $m$ (g) | $80 \le m < 100$ | $100 \le m < 120$ | $120 \le m < 140$ | $140 \le m < 160$ |
|---|---|---|---|---|
| Frequency | $6$ | $13$ | $16$ | $5$ |
::: solution
Midpoints $90, 110, 130, 150$. $\sum fx = 6 \times 90 + 13 \times 110 + 16 \times 130 + 5 \times 150 = 540 + 1430 + 2080 + 750 = 4800$. Estimated mean $= \frac{4800}{40} = 120$ g.
:::
:::

::: exercise {#exr-median-class level=2}
For the apples in [[#exr-apples]], find the modal class and the class that contains the median.
::: solution
The modal class is $120 \le m < 140$ (frequency $16$). The median is halfway between the $20$th and $21$st values. Running totals are $6$, $19$, $35$, $40$: the $20$th to $35$th values lie in $120 \le m < 140$, so the median is in that class.
:::
:::

::: exercise {#exr-polygon level=2}
Write down the points you would plot to draw a frequency polygon for the apples in [[#exr-apples]], and say why the estimated mean of grouped data is only an estimate.
::: solution
Plot $(90, 6)$, $(110, 13)$, $(130, 16)$, $(150, 5)$ and join neighbouring points with straight lines.

The table does not show the actual masses, only how many lie in each class. The estimate assumes every apple in a class has the midpoint mass, which is not exactly true, so the estimated mean may differ from the true mean.
:::
:::

::: exercise {#exr-missing-freq level=3 check="2"}
The table shows some data with an unknown frequency $k$. The mean of the data is $2.5$. Find $k$.

| Value $x$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| Frequency $f$ | $3$ | $k$ | $5$ | $2$ |
::: hint
Write $\sum fx$ and $\sum f$ in terms of $k$, and use mean $= \frac{\sum fx}{\sum f}$.
:::
::: solution
$\sum fx = 3 + 2k + 15 + 8 = 26 + 2k$ and $\sum f = 10 + k$. So

$$
\frac{26 + 2k}{10 + k} = 2.5 \quad\Rightarrow\quad 26 + 2k = 25 + 2.5k \quad\Rightarrow\quad 1 = 0.5k \quad\Rightarrow\quad k = 2.
$$

Check: $\sum fx = 30$, $\sum f = 12$, mean $= 2.5$. ✓
:::
:::

::: exercise {#exr-lowest-mean level=3 check="6"}
In a grouped table, $4$ times are in the class $0 \le t < 10$ minutes and $6$ times are in the class $10 \le t < 20$ minutes. What is the smallest value the true mean could have? (Give the bound from [[#thm-bounds]].)
::: solution
Use the lower boundaries: $\frac{4 \times 0 + 6 \times 10}{10} = \frac{60}{10} = 6$ minutes. Every time is at least its lower boundary, so the true mean is at least $6$ minutes.
:::
:::

::: exercise {#exr-width level=3}
A grouped table has classes of equal width $w$. Explain why the true mean and the estimated mean can never differ by more than $\frac{w}{2}$.
::: hint
Use both parts of [[#thm-bounds]].
:::
::: solution
By [[#thm-bounds]], the true mean lies between the lower bound $L$ and the upper bound $L + w$, and the estimated mean is exactly halfway, at $L + \frac{w}{2}$. Any number in the interval from $L$ to $L + w$ is within $\frac{w}{2}$ of its middle point $L + \frac{w}{2}$. So the true mean differs from the estimate by at most $\frac{w}{2}$. For the homework times, with $w = 10$, the estimate $24.7$ minutes is within $5$ minutes of the true mean.
:::
:::

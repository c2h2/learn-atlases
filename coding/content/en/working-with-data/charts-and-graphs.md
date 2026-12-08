The council has its numbers: 4 pupils walk, 3 cycle, 3 come by bus and 2 by car, and the longest journeys are all by bus. Now it has to present them at an assembly, to 300 people who will look at the screen for ten seconds each. A table of numbers will not survive ten seconds. A well-chosen chart will: one glance shows which bar is longest, which line goes up, which slice is biggest. Our eyes compare lengths and spot trends far faster than they read digits.

The same power makes charts dangerous. A chart can make a small difference look huge, hide a fall, or suggest a pattern that is not there — sometimes by accident, sometimes on purpose. In this chapter we learn which kind of chart suits which kind of data, how to draw and label one properly in a spreadsheet (and a quick one in Python), and how to spot the tricks that make charts mislead. The mathematics of drawing bar charts, pie charts and line graphs by hand is in [School Maths Atlas: charts and averages](/a/school/lesson.php?c=charts-and-averages&l=bar-charts-and-tables); here we focus on choosing, making and reading them.

## A picture of data {#sec-picture}

::: definition Chart {#def-chart}
A **chart** (or **graph**) shows data as a picture, using lengths, positions, angles or areas to stand for values, so that patterns and comparisons can be seen at a glance. The data it shows is called a **series**; a chart may show one series or several.
:::

Different charts suit different questions. The four you will use most are:

- A **bar chart** compares values for separate **categories**: a bar for each travel type, its length showing how many pupils. The bars are separate, with gaps between them, and can be in any order.
- A **line graph** shows how a value **changes over time** (or another continuous quantity): points for each month's rainfall, joined by lines, so the rises and falls are easy to follow.
- A **pie chart** shows how a **whole is split into parts**: each slice's angle is proportional to its share of the total.
- A **scatter graph** shows the **relationship between two numerical variables**: one point for each record, its position set by the two values — a pupil's distance from school across, their journey time up.

There is also the **histogram**, which looks like a bar chart but shows **grouped numerical data** — how many journeys took 0–9 minutes, 10–19 minutes, and so on — with the bars touching because the groups follow on from each other. It is covered in [School Maths Atlas: grouped data](/a/school/lesson.php?c=probability-and-statistics&l=grouped-data).

::: theorem Choosing a chart {#thm-choose}
| your data and question | chart |
|---|---|
| comparing amounts for separate categories | bar chart |
| how one value changes over time | line graph |
| how a whole is shared out (few parts, adding to a meaningful total) | pie chart |
| whether two numerical values are related | scatter graph |
| how numerical values are spread out | histogram |
:::

::: proof
Each chart uses a visual feature that matches the structure of the data. Categories have no order and no "in between", so separate bars, compared by length, suit them. Time is ordered and continuous, so joining points by a line, whose slope shows the rate of change, makes sense — and would be meaningless between "walk" and "bus". Angles of slices only mean something if the slices make up a whole: a pie of answers that do not add up to a total shows nothing. A relationship needs both values of each record shown together, which is what a point's two coordinates do. Grouped numbers are ordered with no gaps, which is why histogram bars touch.
:::

::: example Which chart? {#ex-which}
Choose a chart for each: (a) the number of pupils in each of five after-school clubs; (b) the temperature at noon every day in March; (c) how the school's £600 budget was spent, in four categories; (d) each pupil's hours of sleep and their reaction-time score.

::: solution
(a) **Bar chart**: the clubs are separate categories, and we want to compare their sizes. (b) **Line graph**: one value changing over time; the line shows warm and cold spells. (c) **Pie chart**: four parts of one whole, £600; each slice shows a share of the budget (a bar chart would also work and makes exact comparisons easier). (d) **Scatter graph**: two numerical values for each pupil, and the question is whether they are related.
:::
:::

## Bar charts and pie charts {#sec-bar-pie}

A bar chart is the most useful chart of all, because lengths are what our eyes compare best. A quick one can even be drawn in text by a program, as in [[python-1/lists]]:

```python
options = ["walk", "cycle", "bus", "car"]
counts = [4, 3, 3, 2]
for i in range(len(options)):
    print(f"{options[i]:<6}|" + "##" * counts[i] + f" {counts[i]}")
```

Output:

```text
walk  |######## 4
cycle |###### 3
bus   |###### 3
car   |#### 2
```

Each bar is two `#` characters per pupil, starting from the same edge `|` — that common starting line is what makes the lengths comparable. The bars are horizontal here because text is easier to write sideways; in a spreadsheet you can choose vertical bars (often called a **column chart**) or horizontal ones.

In a pie chart the whole circle, 360°, stands for the total, so each category's slice has angle

$$
\text{angle} = \frac{\text{frequency}}{\text{total}} \times 360^\circ .
$$ {#eq-angle}

::: example Pie chart angles {#ex-pie}
Work out the angles of the slices for the travel survey: walk 4, cycle 3, bus 3, car 2.

::: solution
The total is $4 + 3 + 3 + 2 = 12$ pupils, so each pupil is worth $360 \div 12 = 30^\circ$.

```python
options = ["walk", "cycle", "bus", "car"]
counts = [4, 3, 3, 2]
total = sum(counts)
for i in range(len(options)):
    angle = counts[i] / total * 360
    print(f"{options[i]:<6}{counts[i]:3}  {angle:5.1f} degrees")
```

Output:

```text
walk    4  120.0 degrees
cycle   3   90.0 degrees
bus     3   90.0 degrees
car     2   60.0 degrees
```

Check: $120 + 90 + 90 + 60 = 360$. A spreadsheet works out the angles itself; you only give it the frequencies. Notice how hard it would be to see from the pie alone that walk (120°) is exactly twice car (60°): we judge angles far less accurately than lengths. Pie charts are best with few slices and when the message is "this part is about a quarter of the whole".
:::
:::

## Line graphs and scatter graphs {#sec-line-scatter}

A line graph has time along the horizontal axis (the **x-axis**), in order and with equal steps, and the value up the vertical axis (the **y-axis**). The points are joined because the value really did pass through the times in between: the temperature did not jump from 9 °C at noon on Monday to 12 °C at noon on Tuesday, it changed gradually. Several series can share one line graph — this year's rainfall and last year's, in two colours with a **legend** saying which is which — which makes it easy to compare them month by month.

A scatter graph has one point per record. The values are **not** joined, because the records are separate people or things, and their order in the table means nothing. What we look for is the overall shape of the cloud of points.

::: widget regression
points: 0.5,8; 0.8,12; 1.0,10; 1.2,15; 1.5,20; 2.0,18; 2.5,22; 3.0,25; 4.0,30; 5.0,35
residuals: false
x: 0, 6
y: 0, 40
caption: A scatter graph of ten pupils' distance from school (km, across) and journey time (minutes, up). The points rise from left to right: pupils who live further away generally take longer. The line is the straight line that fits the points best, and r (near 1 here) measures how closely they follow it — see [[working-with-data/asking-questions-of-data]]. Drag the point at 2 km upwards, as if that pupil walked while everyone else cycled or took the bus: does the pattern survive one unusual point?
:::

When the points rise from left to right, the two values show a **positive correlation**: as one increases, the other tends to increase. When they fall, the correlation is **negative**; when they form a shapeless cloud, there is **no correlation**. Scatter graphs are the starting point for investigations — and, as the last chapter of this course explains, a correlation on its own does not show that one thing causes the other.

::: quiz
A shop records the number of umbrellas it sells each day for a year. Which chart best shows how sales vary through the year?
- [ ] a pie chart of sales per month
- [x] a line graph of sales per week
- [ ] a scatter graph of sales against the day of the week
- [ ] a bar chart with one bar per day
::: solution
The question is about change over time, so a line graph suits it; weekly totals smooth out day-to-day noise and leave 52 points, which a line graph shows clearly. A pie of twelve months would make the shares hard to compare and hide the order of the months. A bar chart with 365 bars would be unreadable.
:::
:::

## Making a chart in a spreadsheet {#sec-making}

::: algorithm Making a chart {#alg-chart}
```text
1. Decide the question the chart must answer, and choose the chart type.
2. Select the data, including the headings: for one series, the column
   of category names and the column of values (hold Ctrl to select two
   columns that are not next to each other).
3. Insert → Chart, and choose the type.
4. Add a title, axis titles with units, and a legend if there is more
   than one series.
5. Check the axes: where does the y-axis start, and are the steps equal?
6. Check the chart against the table: does the longest bar belong to
   the largest value?
```
:::

For the tuck shop of [[working-with-data/formulas-and-functions]], select `A1:A5` (the items) and, holding Ctrl, `D1:D5` (the takings), and insert a column chart: four bars, labelled Apple, Flapjack, Juice and Toast. Because the chart is linked to the cells, changing a value in the table changes the chart at once — the bar for flapjacks grows when the five extra sales are added.

::: theorem What every chart needs {#thm-labels}
1. A **title** that says what the chart shows (and where and when, if it matters).
2. **Axis titles with units** ("Journey time (minutes)"), and labels on every bar or category.
3. A **scale** with equal steps, starting at zero for bar charts.
4. A **legend** whenever there is more than one series.
5. The **source** of the data ("Travel survey of 12 pupils, November 2026").
:::

The default chart a spreadsheet draws often has a title that just repeats a column heading, no axis titles at all, and a legend that says "Series 1". Fixing these takes a minute and is the difference between a picture and a piece of information.

::: example Improving a default chart {#ex-improve}
A spreadsheet's default chart for the travel survey has the title "Pupils", no axis titles, a legend "Pupils" and bars in the order walk, cycle, bus, car. What would you change?

::: solution
- **Title**: "How 12 pupils travel to school" — say what the bars mean and how many people the data is about.
- **Axis titles**: "Travel" under the categories and "Number of pupils" beside the values.
- **Legend**: with one series it adds nothing; delete it.
- **Order**: for categories with no natural order, sorting the bars from largest to smallest (walk, cycle, bus, car — here cycle and bus tie) makes the ranking clear at a glance. Sort the table before making the chart.
- **Source**: "School council travel survey, November 2026".
- Check that the value axis starts at 0 and goes up in whole numbers: you cannot have half a pupil.
:::
:::

## Charts that mislead {#sec-mislead}

A chart can be perfectly accurate — every value correct — and still give the wrong impression. Learning the common tricks protects you when you read charts in the news and on social media, and keeps your own charts honest.

**Cutting the axis.** A bar's length is meant to be proportional to its value. If the y-axis starts at 45 instead of 0, a bar for 48 is 3 units tall and a bar for 52 is 7 units tall: a difference of 4 percentage points looks like "more than twice as much".

::: example Two charts of one vote {#ex-cut-axis}
In a school vote, Plan A got 48% and Plan B 52%. Draw text bar charts of the result twice: once with bars starting from 0, and once with bars starting from 45.

::: solution
```python
names = ["Plan A", "Plan B"]
votes = [48, 52]
print("Bars from 0:")
for i in range(len(names)):
    print(f"{names[i]} {votes[i]}% " + "#" * (votes[i] // 4))
print("Bars from 45:")
for i in range(len(names)):
    print(f"{names[i]} {votes[i]}% " + "#" * (votes[i] - 45))
```

Output:

```text
Bars from 0:
Plan A 48% ############
Plan B 52% #############
Bars from 45:
Plan A 48% ###
Plan B 52% #######
```

Both charts show the same two numbers. The first, with bars that start at zero (one `#` for every 4%), shows an almost even vote. The second makes Plan B look like a landslide.
:::
:::

On a line graph or scatter graph, the axis does not have to start at zero — it should fit the data so that the changes can be seen. But the *choice* of range still changes the story. Compare these two figures: they show exactly the same five values, the percentage of pupils who walk to school in five successive years.

::: widget regression
points: 1,50; 2,51; 3,52; 4,52.5; 5,53
residuals: false
x: 0.5, 5.5
y: 0, 60
caption: Percentage of pupils walking to school (up) in years 1 to 5 (across), with the y-axis from 0 to 60. The rise from 50% to 53% is real but gentle: about three pupils in a hundred, over five years.
:::

::: widget regression
points: 1,50; 2,51; 3,52; 4,52.5; 5,53
residuals: false
x: 0.5, 5.5
y: 49.5, 53.5
caption: The same five values with the y-axis from 49.5 to 53.5. Now the line climbs steeply across the whole graph, and a headline could say "walking to school soars". Compare the numbers under the two graphs: the fitted line and r are identical, because the data is identical. Only the picture changed.
:::

Other common tricks:

- **Uneven scales.** Labels 0, 10, 20, 50, 100 on equally spaced gridlines squash the large values together. Always check that equal steps on the axis are equal amounts.
- **Pictures and 3D.** If one bag of money stands for £1 million, a bag twice as *tall* for £2 million is also twice as *wide* and looks four times as big. 3D bars and tilted pies distort lengths and angles in the same way: slices at the front of a 3D pie look larger.
- **Choosing the time range.** A line graph that starts just after a big fall and shows only the recovery can make a bad year look like a good one. Ask what happened before the chart begins.
- **Shares that do not add up.** A pie chart of "what pupils like about school", where each pupil could tick several answers, has slices adding to more than 100% — a pie chart cannot show that honestly; use a bar chart.
- **Missing context.** "Cycle thefts up 100%!" may mean from 1 to 2. Look for the actual numbers and the size of the group.

::: quiz
A news site shows a line graph of a town's population, with the y-axis running from 52,000 to 53,000. The line rises steeply from 52,100 to 52,900 over ten years. Which statement is fair?
- [ ] The population has grown enormously.
- [ ] The graph is wrong, because the axis does not start at 0.
- [x] The population grew by 800, about 1.5%, over ten years; the axis range makes the rise look steep.
- [ ] Nothing can be said without a pie chart.
::: solution
A line graph may start its axis above zero, so the graph is not wrong — but the reader must read the numbers. The rise is $52{,}900 - 52{,}100 = 800$ people, and $800 \div 52{,}100 \approx 1.5\%$ over ten years: real, but small. The steepness of the line comes from the narrow range of the axis.
:::
:::

::: warning Trusting the shape and skipping the numbers
The eye reads the shape first — the tallest bar, the steepest line — and the axes last, if at all. That is exactly what misleading charts rely on. Before believing any chart, read in this order: the **title** (what is it about?), the **axes** (what do they measure, where do they start, are the steps even?), the **numbers** (how big is the difference really?), and the **source** (who collected the data, and who made the chart?). A chart without a source and without labelled axes should not be trusted at all.
:::

::: history
The Scottish engineer and economist **William Playfair** invented most of the charts we use today. His *Commercial and Political Atlas* of 1786 used line graphs to show England's imports and exports over eighty years, and a bar chart of Scotland's trade with other countries; in 1801 he published the first known pie chart. He argued that a chart lets the reader grasp in a moment what a table would take hours to show. Half a century later, **Florence Nightingale** returned from nursing soldiers in the Crimean War convinced that most of the deaths she had seen were caused by disease in dirty, overcrowded hospitals, not by wounds. In 1858 she published diagrams of her own design — sometimes called "rose" or "coxcomb" diagrams, with a wedge for each month — showing the deaths from preventable disease as huge blue wedges beside much smaller ones for wounds. They helped persuade the government to reform army hospitals, and she became the first woman elected to the Royal Statistical Society. Both understood that a chart is an argument, and that it must be honest to be convincing.
:::

## Try it yourself

1. In a spreadsheet, make a bar chart of the travel survey frequencies (walk 4, cycle 3, bus 3, car 2), and give it everything listed in [[#thm-labels]].
2. Make a pie chart of the same data, and compare: which shows more clearly that walking is twice as common as travelling by car?
3. Type twelve months of made-up (or real local) rainfall data, and draw a line graph. Then change the vertical axis to start at a high value instead of 0 (look for **Format Axis** and **Minimum**), and see how the story changes.
4. Find a chart in a newspaper, magazine or website. Check it against [[#thm-labels]] and the list of tricks above, and write two sentences on whether it is fair.
5. If you planned your own survey, sketch which chart you would use for each question.

## Where this leads

[[working-with-data/cleaning-data]] shows how one wrong value — a 500-minute journey typed for a 50-minute one — can wreck a chart, and how to find it. [[working-with-data/asking-questions-of-data]] uses scatter graphs to look for relationships and asks what a correlation does and does not prove. In Python, the `matplotlib` library draws real charts from lists of numbers; you will meet it once the basics of [[python-2]] are secure. Line graphs and scatter graphs are studied mathematically in [School Maths Atlas: scatter graphs](/a/school/lesson.php?c=probability-and-statistics&l=scatter-graphs), and charts of how a model's error falls as it learns appear in [[ai-and-machine-learning]].

::: summary
- A **chart** turns values into lengths, positions, angles or areas so that patterns can be seen quickly.
- **Bar chart** for comparing categories; **line graph** for change over time; **pie chart** for parts of a whole (angle = frequency ÷ total × 360°); **scatter graph** for the relationship between two numerical values; **histogram** for grouped numerical data.
- Every chart needs a **title**, **axis titles with units**, an even **scale**, a **legend** for more than one series, and the **source**.
- In a spreadsheet: select the data with headings, insert the chart, then fix the title, axes and legend; the chart updates when the data changes.
- Charts mislead through **cut axes**, **uneven scales**, **pictures and 3D**, a **chosen time range**, shares that do not add to a whole, and missing numbers. Read the title, axes, numbers and source before believing the shape.
:::

## Exercises

::: exercise Pick the chart {level=1}
Which type of chart would you use for each? (a) The heights of a sunflower measured every week for ten weeks. (b) The favourite colours of 30 pupils. (c) The share of a day spent sleeping, at school, eating and on everything else. (d) The arm span and height of each pupil in a class.

::: solution
(a) Line graph — one value changing over time. (b) Bar chart — comparing categories. (c) Pie chart — parts of a whole (24 hours). (d) Scatter graph — two numerical values for each pupil; we would expect a strong positive correlation.
:::
:::

::: exercise A slice of the pie {level=1 check="108"}
In a survey of 60 people, 18 chose swimming as their favourite sport. What angle should the swimming slice of a pie chart have, in degrees? (Enter the number of degrees.)

::: solution
Using [[#eq-angle]]: $\frac{18}{60} \times 360^\circ = 0.3 \times 360^\circ = 108^\circ$. (Equivalently, each person is worth $360 \div 60 = 6^\circ$, and $18 \times 6 = 108$.)
:::
:::

::: exercise What is missing? {level=1}
A chart has the title "Results", bars labelled A, B, C and D, a y-axis with numbers 0 to 40 but no title, and a legend that says "Series 1". List what should be added or changed.

::: solution
The title should say what the results are, about whom and when ("Points scored by each house, sports day 2026"). The bars should have meaningful labels, or a key saying what A to D are. The y-axis needs a title with units ("Points"). The legend should be removed (there is only one series) or renamed. A source should be given. Check also that the y-axis starts at 0, as it seems to.
:::
:::

::: exercise Predict the chart {level=2}
What does this program print? Write the output exactly, including spaces.

```python
days = ["Mon", "Tue", "Wed"]
rain = [6, 0, 9]
for i in range(len(days)):
    print(days[i], "*" * (rain[i] // 3), rain[i])
```

::: solution
```text
Mon ** 6
Tue  0
Wed *** 9
```

Each star stands for 3 mm. `6 // 3` is 2 stars, `9 // 3` is 3. For Tuesday, `"*" * 0` is the empty string, but `print` still puts a space between each of its three values, so there are two spaces between `Tue` and `0`. A 0 bar is still drawn as "nothing" — which is correct: a bar chart must be able to show zero.
:::
:::

::: exercise A dramatic chart {level=2}
An advert shows a bar chart of "customer satisfaction" for two phone companies: 91% and 94%. The y-axis runs from 90% to 95%, and the second bar is four times the height of the first. Explain how this misleads, and draw (in words) a fair version.

::: solution
Starting the axis at 90% means the bars show only the part above 90: 1 unit and 4 units. So the bars suggest the second company is four times as good, when the difference is 3 percentage points: 91 against 94, about 3% more. A fair bar chart starts the axis at 0%: the bars are then 91 and 94 units tall and look almost the same, which is the truth. It would also be fair to ask how "satisfaction" was measured, how many customers were asked and who did the survey — the advert's makers have a reason to exaggerate.
:::
:::

::: exercise Lines between favourites {level=2}
Sam drew a line graph of his class's favourite fruits: apple 7, banana 4, grape 9, kiwi 2, with the points joined. What is wrong, and what should he draw instead?

::: solution
Joining points says that the values in between mean something, as they do for time: halfway between Monday and Tuesday is a real moment. Halfway between "banana" and "grape" is nothing, and the order of the fruits is arbitrary — put them in a different order and the line goes up and down differently, though the data has not changed. The slopes of the lines suggest trends that do not exist. A bar chart is right for categories (with the bars perhaps sorted from most to least popular).
:::
:::

::: exercise Scaled bars {level=3}
Write a program that draws a text bar chart of `fruits = ["apple", "banana", "grapes", "kiwi"]` with `counts = [12, 30, 18, 6]`, scaled so that the longest bar is exactly 20 characters, whatever the numbers are. Show the output.

::: solution
Scale every count by the same factor, $20 \div \text{largest}$, so the largest becomes 20 and the others keep their proportions:

```python
fruits = ["apple", "banana", "grapes", "kiwi"]
counts = [12, 30, 18, 6]
longest = max(counts)
for i in range(len(fruits)):
    bar = counts[i] * 20 // longest
    print(f"{fruits[i]:<7}{counts[i]:3} " + "#" * bar)
```

Output:

```text
apple   12 ########
banana  30 ####################
grapes  18 ############
kiwi     6 ####
```

Multiplying before dividing (`counts[i] * 20 // longest`) keeps the result accurate: $12 \times 20 = 240$, and $240 // 30 = 8$. Writing `counts[i] // longest * 20` would give 0 for every bar except the longest, because `12 // 30` is 0. The bars start from zero and keep their proportions, so the chart is honest; showing the counts beside the bars lets readers check.
:::
:::

::: exercise Twice as big? {level=3 check="4"}
A poster shows a picture of a cow for a farm with 100 cows, and a picture twice as tall and twice as wide for a farm with 200 cows. How many times larger does the second picture's **area** look? (Enter the number.) Why does this mislead, and what would be fair?

::: solution
Doubling both the height and the width multiplies the area by $2 \times 2 = 4$. The second farm has twice as many cows, but its picture covers four times the space, so the eye sees "four times as big". A fair pictogram either repeats the same-sized picture (one cow picture for every 20 cows: 5 pictures against 10), or uses bars whose lengths are proportional to the numbers.
:::
:::

A poster in a shop window shows a line graph that shoots up steeply: "Our sales are rocketing!" Look closer at the scale on the side and you see that it starts at $94$, not at $0$. The sales went from $95$ to $99$: they grew a little, not a lot. Charts are a quick way to show data, but a chart can give the wrong impression even when every number on it is true. In this lesson we put together everything from this course: we answer questions from tables and charts step by step, choose the right chart for the data, and learn to spot charts that mislead.

## Answering questions from data {#sec-questions}

Before answering a question from a chart or table, read it properly:

1. **Title**: what is it about? When and where was the data collected?
2. **Labels**: what is along the bottom, what is up the side, what is in each row and column?
3. **Scale and units**: what is one division worth ([[charts-and-averages/bar-charts-and-tables]])? Are the numbers in mm, °C, pounds, people?
4. Then decide which numbers the question needs, work it out, and answer in a sentence.

Here is the rainfall in two towns for the first six months of one year, in millimetres (mm).

| month | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| Town A (mm) | $60$ | $45$ | $50$ | $40$ | $35$ | $40$ |
| Town B (mm) | $80$ | $70$ | $55$ | $30$ | $25$ | $10$ |

::: example Reading the rainfall table {#ex-rain}
In which month was the difference between the two towns biggest, and how big was it?
::: solution
Find the difference for each month (bigger take away smaller):

| month | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| difference (mm) | $20$ | $25$ | $5$ | $10$ | $10$ | $30$ |

The biggest difference was in **June**: Town A had $40$ mm and Town B $10$ mm, a difference of $30$ mm.
:::
:::

::: example The same mean, a different story {#ex-same-mean}
Find the mean monthly rainfall of each town ([[charts-and-averages/the-mean]]). Does the mean tell the whole story?
::: solution
Town A: $60 + 45 + 50 + 40 + 35 + 40 = 270$, and $270 \div 6 = 45$ mm.

Town B: $80 + 70 + 55 + 30 + 25 + 10 = 270$, and $270 \div 6 = 45$ mm.

The means are the same, $45$ mm, but the towns are very different. Town A has about the same rain every month: all its months are within $15$ mm of the mean. Town B is very wet in winter and very dry by June. A mean on its own hides how spread out the numbers are.
:::
:::

::: widget chart
data: Jan=80; Feb=70; Mar=55; Apr=30; May=25; Jun=10
type: bar
switch: false
mean: true
edit: true
xlabel: Month
ylabel: Rainfall (mm)
caption: Town B's rainfall, with the mean of $45$ mm as a dashed line. Use the steppers to make it look like Town A ($60$, $45$, $50$, $40$, $35$, $40$). The mean line stays at $45$, but the bars look completely different.
:::

::: theorem Compare fairly {#thm-fair}
To compare two groups of different sizes, compare **fractions**, **percentages** or **means**, not totals.
:::

::: proof
A bigger group usually has bigger totals just because it is bigger. Turning each total into a fraction of its group, a percentage, or an amount for each member (a mean) works out what one group would look like if it were the same size as the other, so the size of the group no longer gets in the way.
:::

::: example Who cycles more? {#ex-fair}
In Class Oak, $12$ of the $30$ children cycle to school. In Class Ash, $10$ of the $20$ children cycle. In which class do children cycle more?
::: solution
More children cycle in Oak ($12$ against $10$), but Oak is a bigger class.

Oak: $\frac{12}{30} = \frac{2}{5} = 40\%$. Ash: $\frac{10}{20} = \frac{1}{2} = 50\%$.

A bigger part of Class Ash cycles: $50\%$ against $40\%$.
:::
:::

::: quiz
Team X scored $60$ points in $6$ games. Team Y scored $45$ points in $3$ games. Which team scored more points per game?
- [ ] Team X
- [x] Team Y
- [ ] They are the same.
::: solution
X: $60 \div 6 = 10$ points per game. Y: $45 \div 3 = 15$ points per game. Team Y scored fewer points altogether but more per game.
:::
:::

## Choosing the right chart {#sec-choose}

Each kind of chart in this course is good at answering a different question.

| chart | use it for | example |
|---|---|---|
| bar chart | comparing how many in each group | favourite fruits of a class |
| line graph | something that changes over time | the temperature each hour |
| pie chart | parts of one whole | how a day is spent |
| table | exact numbers, or data sorted two ways | a timetable, a two-way table |

::: example Which chart? {#ex-choose}
Which chart would you use for each of these? (a) The height of a sunflower every week for $10$ weeks. (b) The number of children in each of $5$ after-school clubs. (c) What fraction of a school's money is spent on books, on heating and on everything else.
::: solution
(a) A **line graph**: the height changes smoothly over time, and the line shows how fast it grows.

(b) A **bar chart**: the clubs are separate groups, and we want to compare how many are in each.

(c) A **pie chart**: the three parts make up one whole, the school's money, and the question is about fractions of it.
:::
:::

## Misleading charts {#sec-misleading}

::: definition Misleading chart {#def-misleading}
A chart is **misleading** if it gives a wrong impression of the data, even when the numbers on it are true. Charts can mislead by accident or on purpose.
:::

The most common trick is a scale that does not start at $0$. Here are the same sales figures drawn twice.

::: widget plot
f: 95*max(0, 1 - abs(x - 1)) + 96*max(0, 1 - abs(x - 2)) + 97*max(0, 1 - abs(x - 3)) + 96*max(0, 1 - abs(x - 4)) + 98*max(0, 1 - abs(x - 5)) + 99*max(0, 1 - abs(x - 6))
x: 1, 6
y: 94, 100
points: 1,95; 2,96; 3,97; 4,96; 5,98; 6,99
caption: The poster's graph: oranges sold each week for $6$ weeks, with a scale from $94$ to $100$. The line seems to shoot up.
:::

::: widget plot
f: 95*max(0, 1 - abs(x - 1)) + 96*max(0, 1 - abs(x - 2)) + 97*max(0, 1 - abs(x - 3)) + 96*max(0, 1 - abs(x - 4)) + 98*max(0, 1 - abs(x - 5)) + 99*max(0, 1 - abs(x - 6))
x: 1, 6
y: 0, 100
points: 1,95; 2,96; 3,97; 4,96; 5,98; 6,99
caption: The same numbers with a scale from $0$ to $100$. The line is nearly flat: sales went up by only $4$, from $95$ to $99$.
:::

::: theorem Bars compare fairly only from zero {#thm-zero}
The lengths of bars show how many times bigger one number is than another only if the scale starts at $0$. If the scale starts higher, small differences look big.
:::

::: proof
If the scale starts at $0$, a bar for $98$ is $98$ units long and a bar for $96$ is $96$ units long, almost the same. If the scale starts at $95$, the bottom $95$ units of every bar are cut off. Then the bar for $98$ is only $3$ units long and the bar for $96$ only $1$ unit long, so one bar looks $3$ times as long as the other, although $98$ is only a little more than $96$.
:::

::: example A cut-off scale {#ex-axis}
A bar chart shows that $96$ children chose milk and $98$ chose water, but its scale starts at $95$. How many times as tall does the water bar look? How many more children really chose water?
::: solution
Above $95$, the milk bar shows $96 - 95 = 1$ unit and the water bar $98 - 95 = 3$ units. The water bar looks $3$ times as tall.

Really, only $98 - 96 = 2$ more children chose water: the two drinks were almost equally popular.
:::
:::

::: example Pictures that grow {#ex-picture}
An advert shows two pictures of a carton of juice. Last year's sales are a carton $2$ cm wide and $3$ cm tall. This year's sales, which are twice as big, are shown by a carton $4$ cm wide and $6$ cm tall. Why is this misleading?
::: solution
Doubling the width **and** the height makes the picture much bigger than twice the size. The small picture covers about $2 \times 3 = 6$ square centimetres; the big one about $4 \times 6 = 24$ square centimetres ([[measurement/area]]). That is $24 \div 6 = 4$ times as much of the page, so the eye sees sales four times as big, not twice as big. A fair picture would make only the height double, or use two cartons side by side.
:::
:::

::: warning Who was asked?
A chart can be drawn perfectly and still mislead because of the data in it. A survey about favourite sports asked only at a swimming club will find that swimming is very popular. Before trusting a chart, ask: who or what was counted, how many, and could the way they were chosen change the answer? Other things to look out for: missing labels or units, uneven steps on a scale, and pie charts whose percentages do not add up to $100\%$.
:::

::: quiz
A bar chart's scale starts at $40$. The bars show $45$ and $50$. How many times as tall does the $50$ bar look?
- [x] $2$ times
- [ ] about the same
- [ ] $5$ times
::: solution
Above $40$, the bars show $45 - 40 = 5$ and $50 - 40 = 10$ units. $10$ is twice $5$, so the $50$ bar looks twice as tall, though $50$ is only a little more than $45$.
:::
:::

::: history How to lie with statistics
In $1954$ the American writer Darrell Huff published a short book called *How to Lie with Statistics*. With funny cartoons, it showed how charts with cut-off scales, pictures that grow in two directions and carefully chosen averages can fool people. It was written to help readers spot these tricks, and it is still read today.
:::

::: note For parents and teachers
Collect real charts from newspapers, leaflets and packaging, and talk about them: what is the chart about, what does the scale start at, who was asked? Children enjoy drawing a "sneaky" version of a fair chart, and it teaches them a lot. When answering questions from data, insist on a full-sentence answer with units. Common mistakes: comparing totals of groups of different sizes, and reading the shape of a graph without looking at its scale.
:::

## Where this leads {#sec-leads}

Comparing data with averages and spread continues in [[probability-and-statistics/averages-and-spread]], and graphs that show a link between two things, such as height and arm span, are in [[probability-and-statistics/scatter-graphs]]. Percentages, used here to compare fairly, are in [[decimals-and-percentages/percentages]].

::: summary
- Before answering from a chart, read the title, the labels, the scale and the units.
- Answer in a sentence, with units, and check the answer makes sense.
- Use a bar chart to compare groups, a line graph for change over time, a pie chart for parts of a whole, and a table for exact numbers.
- Compare groups of different sizes with fractions, percentages or means, not totals.
- A mean on its own can hide how spread out the data is.
- A scale that does not start at $0$ makes small differences look big; pictures that grow in two directions exaggerate.
- Ask who or what was counted before trusting a chart.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-march level=1 check="50"}
How much rain fell in Town A in March, in mm?
::: solution
The table shows $50$ mm.
:::
:::

::: exercise {#exr-total-b level=1 check="270"}
How much rain fell in Town B from January to June altogether, in mm?
::: solution
$80 + 70 + 55 + 30 + 25 + 10 = 270$ mm.
:::
:::

::: exercise {#exr-pie-sum level=1 check="105"}
A pie chart has three sectors labelled $50\%$, $30\%$ and $25\%$. What do the percentages add up to? Can the chart be right?
::: solution
$50 + 30 + 25 = 105$, so they add up to $105\%$. A whole pie is $100\%$, so at least one label must be wrong.
:::
:::

::: exercise {#exr-cutoff level=2 check="3"}
A bar chart's scale starts at $90$. One bar shows $92$ and another shows $96$. How many times as tall does the $96$ bar look as the $92$ bar?
::: solution
Above $90$: $92 - 90 = 2$ units and $96 - 90 = 6$ units. $6 \div 2 = 3$, so it looks $3$ times as tall, although $96$ is only $4$ more than $92$.
:::
:::

::: exercise {#exr-which-chart level=2}
Which chart would you use to show (a) the number of visitors to a park on each of $4$ days of a fair; (b) how the length of a shadow changes during one day; (c) how a class of $30$ children is split between $3$ teams?
::: solution
(a) A bar chart: separate days, comparing how many. (b) A line graph: the length changes smoothly over time. (c) A pie chart: three parts of one whole class. (A bar chart would also work for (c), but the pie shows the parts of the whole best.)
:::
:::

::: exercise {#exr-walk-percent level=2 check="50"}
A headline says: "Twice as many children walk to Hill School as to River School!" At Hill School, $60$ of the $300$ children walk. At River School, $30$ of the $60$ children walk. What percentage of River School's children walk? Is the headline fair?
::: solution
River: $\frac{30}{60} = \frac{1}{2} = 50\%$. Hill: $\frac{60}{300} = \frac{1}{5} = 20\%$. The headline's numbers are true ($60$ is twice $30$), but a much bigger part of River School walks: $50\%$ against $20\%$. The headline compares totals of very different-sized schools, so it gives the wrong impression.
:::
:::

::: exercise {#exr-picture level=3 check="9"}
A picture of a bag of apples is made $3$ times as wide and $3$ times as tall to show that sales have tripled. How many times as much space on the page does the big picture take?
::: hint
Think of the picture as a rectangle. What happens to its area?
:::
::: solution
If the small picture is $w$ wide and $h$ tall, its area is $w \times h$. The big one is $3w$ wide and $3h$ tall, with area $3w \times 3h = 9 \times w \times h$. It takes $9$ times as much space, so sales look $9$ times as big instead of $3$ times.
:::
:::

::: exercise {#exr-july level=3 check="52"}
In July it also rained in Town A. The mean rainfall of Town A for the seven months from January to July was $46$ mm. How much rain fell in July, in mm?
::: hint
Use total $=$ mean $\times$ how many. The total for January to June was $270$ mm.
:::
::: solution
Total for seven months: $46 \times 7 = 322$ mm. January to June: $270$ mm. July: $322 - 270 = 52$ mm.
:::
:::

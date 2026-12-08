Eight students time their walk to school, in minutes:

$$
12, \quad 15, \quad 8, \quad 20, \quad 15, \quad 10, \quad 14, \quad 26
$$

What is a "typical" walk? You could add up the times and share them out equally, you could put them in order and pick the middle one, or you could pick the time that comes up most often. These are three different **averages**, and they do not always agree. A typical value is only half the story, though: two groups can have the same average but very different amounts of variation. In this lesson you will meet the mean, the median and the mode, measure spread with the range, see why the rules about them work, and learn how to choose the right average for a question.

## Three averages {#sec-averages}

A list of values collected to answer a question is called **data**, and one list of values is a **data set**. An **average** is a single number that represents the whole data set.

::: definition Mean {#def-mean}
The **mean** of a data set is the sum of the values divided by the number of values:

$$
\text{mean} = \frac{\text{sum of the values}}{\text{number of values}}.
$$ {#eq-mean}

If the values are $x_1, x_2, \dots, x_n$, the mean is written $\bar{x}$ ("$x$ bar"): $\bar{x} = \dfrac{x_1 + x_2 + \dots + x_n}{n}$.
:::

The mean is the value everyone would get if the total were **shared out equally** (see [[charts-and-averages/the-mean]]).

::: definition Median and mode {#def-median-mode}
The **median** is the middle value when the data are written in order of size. If there are $n$ values, it is the value in position $\frac{n+1}{2}$; when $n$ is even, this position falls halfway between two values, and the median is the number halfway between them (their mean).

The **mode** (or **modal value**) is the value that occurs most often. A data set can have more than one mode, or none at all if every value occurs equally often.
:::

::: example The three averages of the walking times {#ex-walk}
Find the mean, median and mode of the walking times $12, 15, 8, 20, 15, 10, 14, 26$.
::: solution
**Mean.** The sum is $12 + 15 + 8 + 20 + 15 + 10 + 14 + 26 = 120$ and there are $8$ values, so the mean is $120 \div 8 = 15$ minutes.

**Median.** Write the times in order:

$$
8, \ 10, \ 12, \ 14, \ 15, \ 15, \ 20, \ 26.
$$

There are $8$ values, so the median is in position $\frac{8+1}{2} = 4.5$, halfway between the $4$th value ($14$) and the $5$th value ($15$). The median is $\frac{14 + 15}{2} = 14.5$ minutes.

**Mode.** $15$ appears twice and every other time once, so the mode is $15$ minutes.
:::
:::

::: warning Put the data in order first
The median is the middle of the **ordered** list. The middle of the list as it was written, $12, 15, 8, \mathbf{20}, \mathbf{15}, 10, 14, 26$, would give $\frac{20 + 15}{2} = 17.5$, which is wrong. Always sort the values before you look for the middle — and count them, so that you know where the middle is.
:::

::: widget chart
data: Ali=12; Ben=15; Cara=8; Dev=20; Ella=15; Finn=10; Gus=14; Hana=26
type: bar
switch: false
mean: true
edit: true
xlabel: Student
ylabel: Minutes
caption: The walking times with the mean drawn as a dashed line at $15$. Some bars stick up above the line and some fall short. Use the steppers to change Hana's time from $26$ to $6$: the total falls by $20$, so the mean falls by $20 \div 8 = 2.5$ to $12.5$. The median only moves from $14.5$ to $13$ — one value can move the mean a long way but the median only a little.
:::

::: quiz
What is the median of $7, 3, 9, 3, 5$?
- [ ] $9$
- [ ] $3$
- [x] $5$
- [ ] $5.4$
::: solution
In order: $3, 3, 5, 7, 9$. There are $5$ values, so the median is the $\frac{5+1}{2} = 3$rd value, $5$. The answer $9$ is the middle of the unsorted list, $3$ is the mode and $5.4$ is the mean ($27 \div 5$).
:::
:::

## Working with the mean {#sec-mean}

Turning the definition of the mean round gives a very useful rule.

::: theorem Total from the mean {#thm-total}
For any data set,

$$
\text{sum of the values} = \text{mean} \times \text{number of values}.
$$ {#eq-total}
:::

::: proof
By [[#eq-mean]], the mean is the sum divided by $n$. Multiplying both sides by $n$ gives $\text{mean} \times n = \text{sum}$.
:::

So if you know the mean and how many values there are, you know the total — even if you do not know the values themselves. This is how missing values are found.

::: example A missing score {#ex-missing}
Zara has five test scores. Their mean is $14$. Four of the scores are $12$, $15$, $17$ and $11$. What is the fifth score?
::: solution
By [[#thm-total]], the five scores add up to $14 \times 5 = 70$. The four known scores add up to $12 + 15 + 17 + 11 = 55$. So the fifth score is $70 - 55 = 15$.

Check: $12 + 15 + 17 + 11 + 15 = 70$ and $70 \div 5 = 14$. ✓
:::
:::

::: example Combining two groups {#ex-combine}
In a maths test, class A has $20$ students with a mean mark of $64$, and class B has $10$ students with a mean mark of $70$. Find the mean mark of all $30$ students.
::: solution
Use totals, not means. The marks of class A add up to $20 \times 64 = 1280$; the marks of class B add up to $10 \times 70 = 700$. Together, $30$ students scored $1280 + 700 = 1980$ marks, so the mean is

$$
\frac{1980}{30} = 66.
$$
:::
:::

::: warning You cannot average two averages
It is tempting to say that the mean of the two classes is $\frac{64 + 70}{2} = 67$. That would be right only if both classes had the same number of students. Class A is twice as large, so it pulls the combined mean closer to its own mean, $64$. To combine groups, go back to the totals with [[#thm-total]].
:::

The mean has a lovely physical meaning. Imagine the values as equal weights placed along a ruler. The mean is the point where the ruler balances.

::: theorem The mean is the balance point {#thm-balance}
If each value is compared with the mean, the **deviations** $x_1 - \bar{x}, \; x_2 - \bar{x}, \; \dots, \; x_n - \bar{x}$ add up to zero. In words: the total amount by which values lie above the mean equals the total amount by which values lie below it.
:::

::: proof
Add the deviations and collect the $n$ copies of $\bar{x}$:

$$
(x_1 - \bar{x}) + (x_2 - \bar{x}) + \dots + (x_n - \bar{x}) = (x_1 + x_2 + \dots + x_n) - n\bar{x}.
$$

By [[#thm-total]], $x_1 + x_2 + \dots + x_n = n\bar{x}$, so the right-hand side is $n\bar{x} - n\bar{x} = 0$.
:::

For the walking times, with mean $15$, the deviations are $-3, 0, -7, 5, 0, -5, -1, 11$. Those below add to $-16$ and those above add to $+16$.

::: widget numberline
range: 0, 30
step: 2
points: 8; 10; 12; 14; 15; 20; 26
drag: 15
snap: 0.5
caption: The walking times on a number line (two students took $15$ minutes). The draggable point sits at the mean, $15$: the distances to the values on its left add to $7 + 5 + 3 + 1 = 16$, and the distances to the values on its right add to $5 + 11 = 16$. Drag the point to the median, $14.5$, and the two sides no longer balance.
:::

::: intuition Sharing and balancing
Two pictures of the mean are worth keeping. **Sharing:** pour all the values into one pot and share them equally — each person gets the mean. **Balancing:** put the values on a seesaw — the mean is where it balances. Both pictures say that a single very large value drags the mean towards it, because it puts a lot into the pot, or a heavy weight far out on the seesaw.
:::

## Measuring spread {#sec-spread}

An average does not tell you how much the values vary. The simplest measure of this is the range.

::: definition Range {#def-range}
The **range** of a data set is the largest value minus the smallest value:

$$
\text{range} = \text{largest value} - \text{smallest value}.
$$

A small range means the values are close together (consistent); a large range means they are spread out.
:::

The walking times have range $26 - 8 = 18$ minutes. The range is a single number: it is "$18$ minutes", not "from $8$ to $26$".

::: example Who is more consistent? {#ex-compare}
Two basketball players scored these points in five games.

| Game | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| Asha | $12$ | $15$ | $14$ | $13$ | $16$ |
| Bea | $5$ | $22$ | $9$ | $24$ | $10$ |

Compare the two players using the mean and the range.
::: solution
Asha: sum $12 + 15 + 14 + 13 + 16 = 70$, mean $70 \div 5 = 14$, range $16 - 12 = 4$.

Bea: sum $5 + 22 + 9 + 24 + 10 = 70$, mean $70 \div 5 = 14$, range $24 - 5 = 19$.

On average the two players score the same, $14$ points a game. But Asha's range is much smaller, so she is far more **consistent**; Bea sometimes scores a lot and sometimes very little.
:::
:::

When you compare two data sets, always make **two** comparisons: one of an average ("on average, … scored more") and one of the spread ("… was more consistent, because the range was smaller"). In [[statistical-inference/cumulative-frequency-and-box-plots]] you will meet the interquartile range, a measure of spread that is not upset by one extreme value.

What happens to the averages and the range if every value changes in the same way?

::: theorem Adding the same number to every value {#thm-shift}
If the same number $c$ is added to every value of a data set, the mean, the median and the mode all increase by $c$, and the range does not change.
:::

::: proof
**Mean.** The new sum is $(x_1 + c) + \dots + (x_n + c) = (x_1 + \dots + x_n) + nc$. Dividing by $n$ gives $\bar{x} + c$.

**Median and mode.** Adding $c$ to every value does not change their order, so the middle value is still the middle value, now $c$ larger. Equal values stay equal, so the most common value is still the most common, now $c$ larger.

**Range.** The largest and smallest values both increase by $c$, so their difference is $(\text{largest} + c) - (\text{smallest} + c) = \text{largest} - \text{smallest}$, unchanged.
:::

For example, if every student in [[#ex-walk]] takes $3$ minutes longer because of roadworks, the mean becomes $18$, the median $17.5$, the mode $18$, and the range stays $18$.

::: quiz
The mean of five numbers is $9$. What is the mean if every number is increased by $4$?
- [ ] $9$
- [ ] $11$
- [x] $13$
- [ ] $29$
::: solution
By [[#thm-shift]], the mean also increases by $4$: $9 + 4 = 13$. (The answer $29$ adds $4 \times 5 = 20$ to the mean instead of to the total.)
:::
:::

## Choosing an average {#sec-choosing}

Each average has strengths and weaknesses.

| Average | Good because | Weak because |
|---|---|---|
| Mean | uses every value | is pulled a long way by an extreme value |
| Median | is not upset by extreme values | ignores most of the values |
| Mode | works for non-numbers (colours, shoe sizes) | may not exist, or there may be several |

A value that is far from the others is called an **outlier**. Outliers can be mistakes (someone typed $260$ for $26$) or genuine but unusual values.

::: example Wages in a café {#ex-wages}
The weekly pay of the six people who work in a small café is

$$
£380, \quad £400, \quad £400, \quad £420, \quad £440, \quad £1500.
$$

The £$1500$ is the owner's. Find the mean, median and mode. Which average best describes a typical worker's pay?
::: solution
Mean: $\frac{380 + 400 + 400 + 420 + 440 + 1500}{6} = \frac{3540}{6} =$ £$590$.

Median: the values are in order and there are $6$, so the median is halfway between the $3$rd and $4$th: $\frac{400 + 420}{2} =$ £$410$.

Mode: £$400$.

The mean, £$590$, is more than five of the six people earn: it is pulled up by the outlier, £$1500$. The median, £$410$, sits in the middle of what the workers actually earn, so it describes typical pay best. The mode is close too, but it depends on just two people having the same pay.
:::
:::

::: remark Which average for which data?
For **categories** (favourite colour, type of pet) only the mode makes sense: you cannot add colours or put them in order. A shop ordering shoes wants the mode, the most common size. For **measurements with an outlier**, such as wages or house prices, the median is usually the fairest. For data **without outliers**, where every value matters, such as a set of test marks, the mean is usually best.
:::

::: application Averages in the news
News reports usually give the **median** income or house price, not the mean. A few very large incomes push the mean far above what most people earn, while the median is the income of the person in the middle. When you see "the average", it is worth asking which average is meant — the choice can change the story.
:::

::: history Taking the mean
Greek mathematicians in the school of Pythagoras already studied the arithmetic mean, $\frac{a+b}{2}$, alongside other kinds of mean. For a long time, though, astronomers who measured the same star several times were unsure whether to trust one careful measurement or to combine them. In $1755$ the English mathematician Thomas Simpson published an argument that taking the mean of several observations reduces the effect of errors. Today, averaging repeated measurements is one of the first things any scientist does.
:::

## Where this leads {#sec-leads}

With many values it helps to group them first: [[probability-and-statistics/grouped-data]] shows how to estimate the mean from a grouped frequency table. The mean point of two data sets is the anchor of a line of best fit in [[probability-and-statistics/scatter-graphs]]. In [[statistical-inference/cumulative-frequency-and-box-plots]] the median is joined by the quartiles, which give a better measure of spread than the range.

::: summary
- The **mean** is the sum of the values divided by the number of values; sum $=$ mean $\times$ number of values.
- The **median** is the middle value of the **ordered** data, in position $\frac{n+1}{2}$; the **mode** is the most common value.
- The **range** (largest $-$ smallest) measures spread: a small range means consistent data.
- The deviations from the mean add up to zero: the mean is the balance point.
- Adding $c$ to every value adds $c$ to the mean, median and mode and leaves the range unchanged.
- To combine groups, add their totals; do not average their means.
- Outliers pull the mean but hardly move the median; for categories use the mode.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-mean level=1 check="6"}
Find the mean of $4, 7, 9, 3, 7$.
::: solution
The sum is $4 + 7 + 9 + 3 + 7 = 30$ and there are $5$ values, so the mean is $30 \div 5 = 6$.
:::
:::

::: exercise {#exr-median level=1 check="9.5"}
Find the median of $13, 7, 9, 21, 4, 10$.
::: solution
In order: $4, 7, 9, 10, 13, 21$. There are $6$ values, so the median is halfway between the $3$rd and $4$th values: $\frac{9 + 10}{2} = 9.5$.
:::
:::

::: exercise {#exr-range level=1 check="11"}
The midday temperatures on five days were $-3$°C, $5$°C, $2$°C, $-1$°C and $8$°C. Find the range, in °C.
::: solution
The largest value is $8$ and the smallest is $-3$, so the range is $8 - (-3) = 11$°C.
:::
:::

::: exercise {#exr-sixth level=2 check="10"}
The mean of six numbers is $8$. Five of them are $5, 9, 11, 6, 7$. Find the sixth number.
::: solution
The six numbers add up to $6 \times 8 = 48$. The five known numbers add up to $5 + 9 + 11 + 6 + 7 = 38$. The sixth is $48 - 38 = 10$.
:::
:::

::: exercise {#exr-heights level=2 check="153"}
In a class, $12$ boys have a mean height of $150$ cm and $18$ girls have a mean height of $155$ cm. Find the mean height of the whole class, in cm.
::: solution
Total height of the boys: $12 \times 150 = 1800$ cm. Total height of the girls: $18 \times 155 = 2790$ cm. The $30$ students together: $1800 + 2790 = 4590$ cm, so the mean is $4590 \div 30 = 153$ cm.
:::
:::

::: exercise {#exr-choose level=2}
For each situation say which average (mean, median or mode) is most suitable, and why.

(a) A shoe shop deciding which size to order most of.

(b) The typical price of a house in a street where one house is a mansion.

(c) A student's average mark over ten tests, all between $55$ and $80$.
::: solution
(a) The **mode**: the shop wants the most common size; a mean size such as $6.7$ may not even exist.

(b) The **median**: the mansion is an outlier that would pull the mean far above what a typical house costs.

(c) The **mean**: there are no outliers, and the mean uses every mark.
:::
:::

::: exercise {#exr-puzzle level=3 check="11"}
Five whole numbers have mean $6$, median $5$, mode $4$ and range $7$. Find the five numbers. What is the largest of them?
::: hint
Write the numbers in order as $a, b, 5, d, e$. Where can the $4$s be?
:::
::: solution
In order the numbers are $a \le b \le 5 \le d \le e$, with median $5$ in the middle. The mode is $4$, so $4$ must occur at least twice; values $4$ can only be in the first two places, so $a = b = 4$. The range is $7$ and the smallest value is $4$, so $e = 4 + 7 = 11$. The sum is $5 \times 6 = 30$, so $d = 30 - 4 - 4 - 5 - 11 = 6$.

The numbers are $4, 4, 5, 6, 11$, and the largest is $11$. Check: mean $30 \div 5 = 6$, median $5$, mode $4$, range $11 - 4 = 7$. ✓
:::
:::

::: exercise {#exr-removed level=3 check="11.5"}
The mean of ten numbers is $7$. One number is removed, and the mean of the nine numbers left is $6.5$. Which number was removed?
::: solution
The ten numbers add up to $10 \times 7 = 70$. The nine left add up to $9 \times 6.5 = 58.5$. The number removed is $70 - 58.5 = 11.5$.
:::
:::

::: exercise {#exr-scale level=3}
Every value of a data set is multiplied by the same positive number $k$ (for example, lengths in metres are changed to centimetres, with $k = 100$). Prove that the mean, the median and the range are all multiplied by $k$.
::: hint
Follow the proof of [[#thm-shift]].
:::
::: solution
**Mean.** The new sum is $kx_1 + kx_2 + \dots + kx_n = k(x_1 + x_2 + \dots + x_n)$. Dividing by $n$ gives $k\bar{x}$.

**Median.** Since $k > 0$, multiplying by $k$ keeps the order of the values ($a < b$ gives $ka < kb$), so the value in the middle stays in the middle and becomes $k$ times as large.

**Range.** The largest and smallest values become $k \times \text{largest}$ and $k \times \text{smallest}$, and their difference is $k(\text{largest} - \text{smallest})$, $k$ times the old range.
:::
:::

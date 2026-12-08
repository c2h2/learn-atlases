Twenty-four children voted for the fruit they would like at break time. We could draw a bar chart of the votes. But suppose the question is "did more than half the class choose apples?" A bar chart does not show halves very well. A **pie chart** does: it shows the whole class as a whole circle, and each fruit as a slice of it. In this lesson we learn to read pie charts as fractions, to work out the angles of the slices, and to draw a pie chart with a protractor.

## Slices of a whole {#sec-slices}

::: definition Pie chart and sector {#def-pie}
A **pie chart** is a circle cut into slices from the centre, one slice for each group. A slice is called a **sector**. The whole circle stands for the whole total, and each sector shows what part of the total its group is.
:::

::: widget chart
data: apples=9; bananas=6; pears=5; grapes=4
type: pie
edit: true
caption: The fruit votes of $24$ children. Which fruit has the biggest sector? Use the steppers to give apples $12$ votes and bananas $3$: what fraction of the circle are apples now? Switch to a bar chart: the bars show *how many*, the pie shows *what part of the whole*.
:::

::: theorem A sector is a fraction of the whole {#thm-fraction}
If a sector is a certain fraction of the circle, then its group is the same fraction of the total. For example, a sector that is half the circle stands for half of the total.
:::

::: proof
The pie is drawn so that every single item gets an equal small slice, all the same size. A group with $6$ items out of $24$ gets $6$ of the $24$ equal small slices, which is $\frac{6}{24} = \frac{1}{4}$ of the circle. In the same way, any group gets the same fraction of the circle as its fraction of the total.
:::

::: example Halves and quarters {#ex-sport}
$40$ children chose their favourite sport. On the pie chart, football takes up half of the circle, swimming a quarter, and tennis and running an eighth each. How many children chose each sport?
::: solution
Use fractions of the total $40$ ([[fractions/fractions-of-quantities]]):

- football: $\frac{1}{2}$ of $40 = 40 \div 2 = 20$;
- swimming: $\frac{1}{4}$ of $40 = 40 \div 4 = 10$;
- tennis: $\frac{1}{8}$ of $40 = 40 \div 8 = 5$;
- running: also $\frac{1}{8}$ of $40 = 5$.

Check: $20 + 10 + 5 + 5 = 40$, the whole class.
:::
:::

Pie charts are often labelled with percentages ([[decimals-and-percentages/percentages]]). The whole circle is $100\%$; half is $50\%$ and a quarter is $25\%$.

::: example Reading percentages {#ex-percent}
A pie chart shows how $200$ people travel to work. The sector for "bus" is labelled $25\%$ and the sector for "train" is labelled $15\%$. How many people travel by bus, and how many by train?
::: solution
$25\%$ is a quarter: $200 \div 4 = 50$ people travel by bus.

$1\%$ of $200$ is $200 \div 100 = 2$, so $15\%$ is $15 \times 2 = 30$ people travel by train.
:::
:::

::: quiz
On a pie chart of $60$ pets, the sector for cats is one third of the circle. How many cats are there?
- [ ] $30$
- [x] $20$
- [ ] $3$
::: solution
One third of $60$ is $60 \div 3 = 20$.
:::
:::

## Angles in a pie chart {#sec-angles}

To draw a pie chart, or to read one with no fractions marked, we use angles. The angles around the centre of a circle make a whole turn, $360^\circ$ ([[angles-and-shapes/angles-and-turns]]).

::: theorem The angle of a sector {#thm-angle}
For a pie chart of a total:
$$
\text{degrees for each item} = 360^\circ \div \text{total}, \qquad \text{angle of a sector} = \text{number in the group} \times \text{degrees for each item}.
$$ {#eq-angle}
All the angles of the sectors add up to $360^\circ$.
:::

::: proof
The whole circle, $360^\circ$, has to be shared equally among all the items in the total, so each item gets $360^\circ \div \text{total}$. A group gets that many degrees for each of its items. Every item is in exactly one group, so adding all the sectors gives back the whole $360^\circ$.
:::

::: example Angles for the fruit votes {#ex-angles}
Work out the angles of the pie chart of the fruit votes: apples $9$, bananas $6$, pears $5$, grapes $4$.
::: solution
The total is $9 + 6 + 5 + 4 = 24$ children.

Each child gets $360^\circ \div 24 = 15^\circ$.

| fruit | votes | angle |
|---|---|---|
| apples | $9$ | $9 \times 15^\circ = 135^\circ$ |
| bananas | $6$ | $6 \times 15^\circ = 90^\circ$ |
| pears | $5$ | $5 \times 15^\circ = 75^\circ$ |
| grapes | $4$ | $4 \times 15^\circ = 60^\circ$ |
| total | $24$ | $360^\circ$ |

Check: $135 + 90 + 75 + 60 = 360$. Bananas have exactly $90^\circ$, a right angle, which is a quarter of the circle, and $6$ is a quarter of $24$.
:::
:::

::: example Drawing the pie chart {#ex-draw}
Draw the pie chart of the fruit votes.
::: solution
1. Draw a circle with a pair of compasses and mark its centre. Draw a line from the centre straight up to the edge: this is the starting line.
2. Put the centre of the protractor on the centre of the circle and its zero line on the starting line. Measure $135^\circ$ and draw a line from the centre to the edge. This gives the apples sector.
3. Use the line you just drew as the new starting line. Measure $90^\circ$ for bananas and draw the next line.
4. Measure $75^\circ$ from that line for pears. What is left should be $60^\circ$, for grapes: measure it as a check.
5. Label each sector (or colour them and add a key) and give the chart a title.
:::
:::

::: widget angle
angle: 135
snap: 5
turn: true
caption: The apples sector is $135^\circ$. Turn the arm and read the protractor: $135^\circ$ is three eighths of a whole turn, just as $9$ votes are three eighths of $24$. Now find $90^\circ$, the bananas sector.
:::

Reading a pie chart with angles works the other way round: divide the angle by the degrees for each item.

::: example From an angle to a number {#ex-angle-number}
A pie chart shows the favourite colours of $60$ people. The sector for green has an angle of $72^\circ$. How many people chose green?
::: solution
Each person gets $360^\circ \div 60 = 6^\circ$.

Green has $72^\circ$, and $72 \div 6 = 12$. So $12$ people chose green.

Another way: $72^\circ$ is $\frac{72}{360} = \frac{1}{5}$ of the circle, and $\frac{1}{5}$ of $60$ is $12$.
:::
:::

::: quiz
A pie chart shows $30$ children. How many degrees does each child get?
- [ ] $30^\circ$
- [ ] $10^\circ$
- [x] $12^\circ$
::: solution
$360^\circ \div 30 = 12^\circ$ for each child.
:::
:::

::: warning Two pie charts with different totals
A pie chart shows fractions, not numbers. At Hill School, $120$ children are asked how they get to school, and half of the pie is "walk". At River School, $360$ children are asked, and only a third of the pie is "walk". River's walk sector is smaller, but more children walk there: $\frac{1}{3}$ of $360 = 120$, while $\frac{1}{2}$ of $120 = 60$. To compare numbers between two pie charts, you must know both totals.
:::

::: intuition Pie or bar?
Use a pie chart when the question is about parts of one whole: "what fraction of my day do I spend asleep?" Use a bar chart when you want to compare how many there are in each group, especially when there are many groups or the totals are different. Pie charts with lots of thin slices are very hard to read.
:::

::: history Pie charts and a famous nurse
The Scottish engineer William Playfair drew some of the first pie charts in his book *The Statistical Breviary* in $1801$. In $1858$ Florence Nightingale, the nurse famous for her work in army hospitals during the Crimean War, drew circular diagrams cut into twelve sectors, one for each month. They showed that far more soldiers had died of diseases than of their wounds, and helped persuade the government to make hospitals cleaner.
:::

::: note For parents and teachers
A paper plate cut into equal slices is a good start: with $8$ slices, $3$ slices are $\frac{3}{8}$ of the plate. Drawing pie charts needs a protractor and some patience; choose totals that divide $360$ nicely ($12$, $18$, $20$, $24$, $30$, $36$, $40$, $60$, $72$, $90$). Expect mistakes when measuring from the wrong zero on the protractor, and when children use the number in a group as the angle. Always check that the angles add up to $360^\circ$.
:::

## Where this leads {#sec-leads}

Deciding which chart to use for a set of data, and spotting pie charts that mislead, are part of [[charts-and-averages/interpreting-data]]. Sectors of circles return in geometry, where their area and arc length are worked out ([[area-and-volume/circumference-and-area]]), and pie charts are used again with probabilities ([[probability-and-statistics/probability-scale]]).

::: summary
- A **pie chart** shows the parts of a whole as **sectors** of a circle.
- A sector is the same fraction of the circle as its group is of the total.
- The whole circle is $360^\circ$; each item gets $360^\circ \div \text{total}$.
- The angle of a sector is the number in the group times the degrees for each item; all the angles add up to $360^\circ$.
- To read a sector, divide its angle by the degrees for each item, or find its fraction of the total.
- A pie chart shows fractions, not numbers: two pie charts with different totals cannot be compared by the sizes of their sectors.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-quarter level=1 check="10"}
A pie chart shows the $40$ books on a shelf. A quarter of the circle is for poetry books. How many poetry books are there?
::: solution
$\frac{1}{4}$ of $40 = 40 \div 4 = 10$ poetry books.
:::
:::

::: exercise {#exr-per-item level=1 check="12"}
A pie chart is drawn for $30$ people. How many degrees does each person get?
::: solution
$360 \div 30 = 12$ degrees for each person.
:::
:::

::: exercise {#exr-right-angle level=1 check="9"}
A pie chart shows $36$ children. The sector for "dogs" is a right angle. How many children chose dogs?
::: solution
A right angle is $90^\circ$, a quarter of the circle. $\frac{1}{4}$ of $36 = 9$ children.
:::
:::

::: exercise {#exr-red level=2 check="126"}
In a class of $20$ children, $7$ chose red as their favourite colour. What is the angle of the red sector, in degrees?
::: solution
Each child gets $360^\circ \div 20 = 18^\circ$. Red: $7 \times 18^\circ = 126^\circ$.
:::
:::

::: exercise {#exr-120 level=2 check="30"}
A pie chart shows $90$ people. One sector has an angle of $120^\circ$. How many people does it stand for?
::: solution
Each person gets $360^\circ \div 90 = 4^\circ$. $120 \div 4 = 30$ people. (Or: $120^\circ$ is a third of $360^\circ$, and a third of $90$ is $30$.)
:::
:::

::: exercise {#exr-missing-angle level=2 check="120"}
A pie chart has three sectors. Two of them are $150^\circ$ and $90^\circ$. What is the angle of the third sector, in degrees?
::: solution
All the angles add up to $360^\circ$. $150 + 90 = 240$, and $360 - 240 = 120^\circ$.
:::
:::

::: exercise {#exr-percent level=2 check="70"}
A pie chart shows what $200$ children do after school. The sector for "sport" is labelled $35\%$. How many children is that?
::: solution
$1\%$ of $200$ is $2$. $35\%$ is $35 \times 2 = 70$ children.
:::
:::

::: exercise {#exr-cats-dogs level=3 check="8"}
A pie chart shows $72$ animals at a rescue centre. The dogs sector is $100^\circ$ and the cats sector is $140^\circ$. How many more cats than dogs are there?
::: hint
First find how many degrees each animal gets.
:::
::: solution
Each animal gets $360^\circ \div 72 = 5^\circ$. Dogs: $100 \div 5 = 20$. Cats: $140 \div 5 = 28$. There are $28 - 20 = 8$ more cats than dogs. (Quicker: the cats sector is $40^\circ$ bigger, and $40 \div 5 = 8$.)
:::
:::

::: exercise {#exr-total level=3 check="60"}
On a pie chart, a sector of $54^\circ$ stands for $9$ people. How many people does the whole pie chart show?
::: hint
How many degrees does one person get?
:::
::: solution
$9$ people get $54^\circ$, so one person gets $54 \div 9 = 6^\circ$. The whole circle is $360^\circ$, so the chart shows $360 \div 6 = 60$ people.
:::
:::

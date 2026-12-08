The school library wants to know which days are busiest. Each afternoon the librarian writes down how many books were borrowed. After one week she has five numbers, and she wants to show them to the whole school in a way that can be understood in a few seconds. A **bar chart** does that. In this lesson we learn to read the scale on a bar chart carefully, to draw our own bar charts, and to read and fill in tables, including tables with rows *and* columns.

## Reading a scale {#sec-scale}

In a block diagram ([[sorting/block-diagrams]]) every block stands for one thing. With bigger numbers that would need far too many blocks, so a bar chart has a number line up the side instead.

::: definition Scale {#def-scale}
The **scale** of a chart is the number line along its side. It starts at $0$ and goes up in equal steps. Only some marks have numbers written next to them; the marks in between are still there and still have values.
:::

On many scales there are small marks, called **divisions**, between the numbered marks. Before reading a chart, work out what one division is worth.

::: theorem What one division is worth {#thm-division}
Take two numbered marks next to each other. Then
$$
\text{one division} = \text{difference between the numbers} \div \text{number of divisions between them}.
$$ {#eq-division}
:::

::: proof
The marks on a scale are equally spaced, so the gap between two numbered marks is cut into equal pieces. If the numbers are $0$ and $10$ and there are $5$ equal pieces between them, the $10$ is shared equally among $5$ pieces, so each piece is $10 \div 5 = 2$. Counting along, the marks are $0, 2, 4, 6, 8, 10$.
:::

::: example Finding the value of a division {#ex-division}
A scale is numbered $0$, $20$, $40$, $60$, and there are $4$ divisions between each pair of numbers. What is one division worth? A bar ends $3$ divisions above $40$. What does it show?
::: solution
The difference between two numbered marks is $20 - 0 = 20$. There are $4$ divisions, so one division is $20 \div 4 = 5$.

The bar ends $3$ divisions above $40$: $40 + 3 \times 5 = 40 + 15 = 55$.

Counting along also works: $40, 45, 50, 55$. The bar shows $55$.
:::
:::

::: widget numberline
range: 0, 100
step: 10
drag: 35
snap: 5
caption: A scale numbered in tens, lying on its side. The point is halfway between $30$ and $40$, at $35$. Drag it to other halfway places, such as between $60$ and $70$. What numbers do you get?
:::

::: quiz
A scale is numbered $0$, $50$, $100$, $150$, with $5$ divisions between each pair of numbers. What is one division worth?
- [ ] $5$
- [x] $10$
- [ ] $50$
::: solution
The difference between two numbered marks is $50$, cut into $5$ equal divisions: $50 \div 5 = 10$.
:::
:::

::: warning Counting divisions, not numbers
A common mistake is to count each division as $1$, whatever the scale. On a scale numbered $0, 10, 20$ with $5$ divisions between the numbers, a bar that ends $2$ divisions above $10$ shows $14$, not $12$. Always work out the value of one division first.
:::

## Bar charts {#sec-bars}

::: definition Bar chart {#def-bar}
A **bar chart** shows how many there are in each group using bars. Every bar is the same width and starts from $0$. The length of the bar, read on the scale, gives the number. A good bar chart has a **title**, a **label** on each axis and a scale with equal steps.
:::

The library's week, as a bar chart:

::: widget chart
data: Mon=35; Tue=50; Wed=25; Thu=40; Fri=60
type: bar
switch: false
edit: true
xlabel: Day
ylabel: Books borrowed
caption: Books borrowed from the school library in one week. Read each bar by looking straight across from its top to the scale. Use the steppers to change a day: what happens to the scale when one bar becomes much taller?
:::

::: example Reading the library chart {#ex-library}
On which day were the most books borrowed? How many more books were borrowed on Friday than on Wednesday? How many were borrowed in the whole week?
::: solution
The tallest bar is Friday's, at $60$. The most books were borrowed on **Friday**.

Wednesday's bar is at $25$. $60 - 25 = 35$, so $35$ more books were borrowed on Friday.

For the week, add all the bars: $35 + 50 + 25 + 40 + 60$. Group them to make it quicker: $35 + 25 = 60$, $50 + 40 = 90$, and $60 + 90 + 60 = 210$. The library lent $210$ books.
:::
:::

To draw a bar chart, the first job is choosing the scale. The scale must reach past the biggest number, but if it goes up in steps that are too big, the bars are short and hard to read.

::: example Choosing a scale {#ex-choose}
Some children counted birds in a park: $14$ pigeons, $23$ sparrows, $8$ robins and $31$ starlings. The graph paper is $10$ squares high. Which scale should they use: $1$, $2$, $5$ or $10$ birds for each square?
::: solution
The biggest number is $31$, so the scale must reach at least $31$ within the $10$ squares.

- $1$ bird a square reaches only $10$. Too small.
- $2$ birds a square reaches $20$. Too small.
- $5$ birds a square reaches $50$. This works: $31$ starlings is $6$ squares and a bit.
- $10$ birds a square reaches $100$, so all the bars would fit in the bottom third. It works, but the bars are short and hard to compare.

The best choice is **$5$ birds for each square**, numbered $0, 5, 10, 15, \dots, 50$.
:::
:::

::: remark Bars across or up
Bars can go up the page or across it; both are bar charts. When the group names are long ("came by bicycle"), bars going across leave more room to write them.
:::

## Tables and two-way tables {#sec-tables}

Data is often written in a **table** before a chart is drawn. A table of counts, with a name and a number on each row, is called a **frequency table**: the **frequency** is how often something happens.

Sometimes we sort the same people in two ways at once. Two classes, Oak and Ash, were asked how they came to school.

| | walk | car | bus | total |
|---|---|---|---|---|
| Class Oak | $12$ | $8$ | $6$ | $26$ |
| Class Ash | $9$ | $10$ | $8$ | $27$ |
| total | $21$ | $18$ | $14$ | $53$ |

::: definition Two-way table {#def-two-way}
A **two-way table** sorts the same group of people or things in two different ways: one way along the rows and the other down the columns. Each box, called a **cell**, counts the things that belong to one row *and* one column. Often there is a total at the end of each row and at the bottom of each column.
:::

In the table above, the cell in the Ash row and the bus column says $8$: eight children in Class Ash came by bus.

::: theorem Totals in a two-way table {#thm-totals}
In a two-way table:

- the numbers in a row add up to the row total;
- the numbers in a column add up to the column total;
- the row totals and the column totals both add up to the same **grand total**.
:::

::: proof
Every child is counted in exactly one cell. Adding along a row counts all the children of that class once. Adding down a column counts all the children who travel that way once. Adding the row totals counts every child once, and so does adding the column totals, so both give the number of children altogether. In our table, $26 + 27 = 53$ and $21 + 18 + 14 = 53$.
:::

::: example Reading a two-way table {#ex-read-table}
Use the table. How many children came by car altogether? How many children in Class Oak did **not** walk?
::: solution
Car altogether is the total of the car column: $8 + 10 = 18$.

Class Oak has $26$ children, and $12$ of them walked. $26 - 12 = 14$ did not walk. Check: $8$ came by car and $6$ by bus, and $8 + 6 = 14$.
:::
:::

::: example Filling in a two-way table {#ex-fill}
Some cells of this table about pets are missing. Fill them in.

| | pet | no pet | total |
|---|---|---|---|
| Class Oak | $15$ | $A$ | $26$ |
| Class Ash | $B$ | $13$ | $27$ |
| total | $C$ | $D$ | $53$ |
::: solution
Use one row or column at a time, each with only one missing number.

- Oak row: $15 + A = 26$, so $A = 26 - 15 = 11$.
- Ash row: $B + 13 = 27$, so $B = 27 - 13 = 14$.
- Pet column: $C = 15 + 14 = 29$.
- No-pet column: $D = 11 + 13 = 24$.

Check with [[#thm-totals]]: $29 + 24 = 53$, the grand total.
:::
:::

::: quiz
In the travel table, which statement is true?
- [ ] More children in Class Oak came by bus than by car.
- [x] More children walked than came by car.
- [ ] Class Oak has more children than Class Ash.
::: solution
Walk has a total of $21$ and car $18$, so more walked. In Class Oak, $6$ came by bus and $8$ by car, and Oak has $26$ children while Ash has $27$.
:::
:::

::: application Tables in real life
Bus and train timetables, league tables in sport, the nutrition table on a food packet and the times tables are all tables. A two-way table is how a shop might record which sizes and colours of T-shirt it has sold: sizes along the rows, colours down the columns.
:::

::: history Tables on clay
About $3800$ years ago, scribes in Babylonia, in what is now Iraq, wrote numbers in rows and columns on tablets of soft clay. They made multiplication tables and tables to help with dividing. One famous tablet, called Plimpton 322, has four columns of numbers in neat rows. Bar charts are much newer: one of the first was printed by the Scottish engineer William Playfair in $1786$.
:::

::: note For parents and teachers
Before reading any chart, get into the habit of asking three questions: what is it about (the title), what do the axes show (the labels), and what is one division worth (the scale)? The most frequent mistake is to count each small division as $1$. For two-way tables, children often add the wrong cells; ask them to put a finger on the row and another on the column first. Squared paper is ideal for drawing bar charts. Line graphs, in [[charts-and-averages/line-graphs]], use the same kind of scale.
:::

## Where this leads {#sec-leads}

Scales like these are used on every graph: in [[charts-and-averages/line-graphs]] they go along the bottom as well as up the side. Two-way tables return when listing outcomes in probability ([[probability-and-statistics/listing-outcomes]]), and frequency tables with groups of values are in [[probability-and-statistics/grouped-data]].

::: summary
- The **scale** of a chart starts at $0$ and goes up in equal steps.
- One division is worth the difference between two numbered marks divided by the number of divisions between them.
- A **bar chart** shows each group as a bar; read it by looking across from the top of the bar to the scale.
- Choose a scale that reaches past the biggest number but still makes the bars tall enough to compare.
- A **two-way table** sorts things in two ways, with rows and columns.
- The cells in a row add to the row total, and the cells in a column add to the column total; both sets of totals add to the grand total.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-div level=1 check="2"}
A scale is numbered $0$, $10$, $20$, $30$, with $5$ divisions between each pair of numbers. What is one division worth?
::: solution
$10 \div 5 = 2$. Each division is worth $2$.
:::
:::

::: exercise {#exr-tue-wed level=1 check="25"}
In the library bar chart, how many more books were borrowed on Tuesday than on Wednesday?
::: solution
Tuesday $50$, Wednesday $25$. $50 - 25 = 25$ more books.
:::
:::

::: exercise {#exr-walk level=1 check="21"}
In the travel table for Oak and Ash, how many children walked to school altogether?
::: solution
$12 + 9 = 21$ children walked. This is the total at the bottom of the walk column.
:::
:::

::: exercise {#exr-275 level=2 check="275"}
A scale is numbered $0$, $100$, $200$, $300$, with $4$ divisions between each pair of numbers. A bar ends $3$ divisions above $200$. What number does it show?
::: solution
One division is $100 \div 4 = 25$. Three divisions are $3 \times 25 = 75$. The bar shows $200 + 75 = 275$.
:::
:::

::: exercise {#exr-target level=2 check="40"}
The library hoped that $250$ books would be borrowed in the week. How many fewer than this were borrowed?
::: solution
The week's total was $210$ ([[#ex-library]]). $250 - 210 = 40$ fewer books.
:::
:::

::: exercise {#exr-swim level=2 check="11"}
This two-way table shows children at a sports club at the weekend. How many children went swimming on Saturday?

| | Saturday | Sunday | total |
|---|---|---|---|
| football | $14$ | | $23$ |
| swimming | | $12$ | |
| total | $25$ | | $46$ |
::: solution
The Saturday column: football $14$ and swimming make $25$, so swimming on Saturday is $25 - 14 = 11$.

Check the rest: football on Sunday is $23 - 14 = 9$; swimming total is $11 + 12 = 23$; Sunday total is $9 + 12 = 21$; and $25 + 21 = 46$ and $23 + 23 = 46$, matching the grand total.
:::
:::

::: exercise {#exr-half-square level=3 check="30"}
On a bar chart each square of the graph paper stands for $4$ children. A bar is $7$ and a half squares tall. How many children does it show?
::: hint
Work out what half a square stands for.
:::
::: solution
$7$ squares stand for $7 \times 4 = 28$ children. Half a square stands for $4 \div 2 = 2$ children. Altogether $28 + 2 = 30$ children.
:::
:::

::: exercise {#exr-choir level=3 check="9"}
There are $40$ children in a group. $22$ sing in the choir, and $15$ of those also play an instrument. Altogether $24$ children play an instrument. How many children do neither? Use a two-way table with the rows "choir" and "not choir" and the columns "instrument" and "no instrument".
::: hint
Fill in the choir row first, then the instrument column, then the grand total.
:::
::: solution
| | instrument | no instrument | total |
|---|---|---|---|
| choir | $15$ | $7$ | $22$ |
| not choir | $9$ | $9$ | $18$ |
| total | $24$ | $16$ | $40$ |

Choir row: $22 - 15 = 7$ sing but play no instrument. Instrument column: $24 - 15 = 9$ play but do not sing. Not-choir row total: $40 - 22 = 18$, so children who do neither are $18 - 9 = 9$. Check the no-instrument column: $7 + 9 = 16$ and $24 + 16 = 40$.
:::
:::

::: exercise {#exr-scale-choice level=3 check="50"}
A bar chart is to show these numbers of visitors: $120$, $340$, $205$ and $90$. The scale has $10$ squares. Which scale works: $10$, $20$ or $50$ visitors for each square? Give the number of visitors for each square.
::: hint
How far up does each scale reach with $10$ squares?
:::
::: solution
With $10$ squares, $10$ a square reaches $100$, $20$ a square reaches $200$, and $50$ a square reaches $500$. The biggest number is $340$, so only **$50$ visitors for each square** fits. The bar for $340$ is $340 \div 50 = 6.8$ squares tall.
:::
:::

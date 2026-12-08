Let's build towers! Each child in a class tells us how they came to school today. For each child who walked, we put a brick on the "walk" tower. For each child who came by car, a brick on the "car" tower. Soon we can see which tower is tallest without counting at all. A chart made of towers like this is a **block diagram**.

## Block diagrams {#sec-blocks}

::: definition Block diagram {#def-block}
A **block diagram** shows numbers with columns of blocks. Each group has a column. There is one block for each thing, and all the blocks are the same size. The columns all start from the same line at the bottom.
:::

Here is how 16 children came to school:

::: widget chart
data: walk=7; car=4; bus=3; bike=2
type: block
xlabel: How we came to school
ylabel: Children
caption: How we came to school. One block stands for 1 child. Which column is the tallest? Switch to the pictogram and the tally chart: the numbers stay the same, only the picture changes.
:::

::: example Reading a block diagram {#ex-read}
How many children came by bus? Which way of coming to school was the most popular?
::: solution
Count the blocks in the bus column: 1, 2, 3. **3** children came by bus.

The tallest column is "walk", with 7 blocks. Walking was the **most popular**.
:::
:::

::: quiz
Which way to school was the least popular?
- [ ] walk
- [ ] bus
- [x] bike
::: solution
The shortest column is "bike", with only 2 blocks. Fewer children came by bike than any other way.
:::
:::

## Comparing columns {#sec-compare}

::: theorem Taller means more {#thm-taller}
In a block diagram, the tallest column is the biggest group and the shortest column is the smallest group. To find **how many more** one group has, count the blocks that stick up above the shorter column.
:::

::: proof
Every block is the same size and every column starts on the same line. So a column with more blocks is taller, one block higher for each extra thing. Put a ruler across the top of the shorter column: the blocks above the ruler are the extra ones. Counting them is the same as working out the bigger number take away the smaller one.
:::

::: example How many more walked? {#ex-more}
How many more children walked than came by car?
::: solution
Walk has 7 blocks. Car has 4 blocks. Look across from the top of the car column: there are 3 walk blocks above it.

Check with a subtraction: $7 - 4 = 3$. **3** more children walked.
:::
:::

::: example How many fewer? {#ex-fewer}
How many fewer children came by bike than by bus?
::: solution
Bus has 3 blocks and bike has 2. The bus column has 1 block above the top of the bike column.

$3 - 2 = 1$. **1** fewer child came by bike.
:::
:::

::: warning Blocks must be the same size
If some blocks are bigger than others, a column can look tall even though it has fewer blocks. If one column starts higher up, it looks taller than it is. In a fair block diagram all the blocks are the same size and every column starts on the bottom line. When you draw one, squared paper helps.
:::

## Totals {#sec-totals}

::: theorem Add the columns for the total {#thm-total}
Each thing we counted is one block in one column. So the number of things altogether is the number of blocks in all the columns added together.
:::

::: proof
Each child gave one answer, so each child is one block, in the column of their answer. No child is in two columns, and no child is missing. So counting all the blocks counts every child once.
:::

::: example How many children altogether? {#ex-total}
How many children are in the block diagram altogether?
::: solution
Add the columns: $7 + 4 + 3 + 2$.

$7 + 3 = 10$. $4 + 2 = 6$. $10 + 6 = 16$.

There are **16** children.
:::
:::

## Bar charts {#sec-bars}

When the numbers get bigger, counting blocks one by one takes a long time. So we draw a solid **bar** instead, and put numbers up the side.

::: definition Bar chart {#def-bar}
A **bar chart** shows numbers with bars. The numbers go up the side in a line called the **scale**. To read a bar, look across from the top of the bar to the scale.
:::

Fern picked apples every day for a week. Here are her apples as a bar chart:

::: widget chart
data: Mon=6; Tue=10; Wed=4; Thu=8; Fri=12
type: bar
edit: true
xlabel: Day
ylabel: Apples
caption: Apples picked by Fern. Look across from the top of each bar to the numbers on the side. Use the steppers to change a day, and watch its bar grow or shrink.
:::

::: example Reading a bar chart {#ex-bar}
On which day did Fern pick the most apples? How many more did she pick on Tuesday than on Monday?
::: solution
The tallest bar is Friday's: it reaches 12. She picked the most apples on **Friday**.

Tuesday's bar reaches 10 and Monday's reaches 6. $10 - 6 = 4$. She picked **4** more on Tuesday.
:::
:::

Sometimes the scale counts in twos: 0, 2, 4, 6, … Then a bar can stop **halfway** between two numbers. Halfway between 6 and 8 is 7.

::: widget numberline
range: 0, 12
step: 2
drag: 7
snap: 1
caption: A scale that counts in twos, lying on its side. Drag the point to a place halfway between two numbers. What number is it? Try halfway between 2 and 4, and halfway between 10 and 12.
:::

::: history The first bar charts
More than 200 years ago, in 1786, a Scottish engineer called **William Playfair** printed a book full of charts. One of them was a bar chart, one of the first ever printed. Before that, numbers were usually shown only in tables.
:::

::: note For parents and teachers
Build real block diagrams first: interlocking cubes or bricks, one per vote, stood in towers on a line. Then colour squares on squared paper. Ask both "how many more?" and "how many fewer?", which children find harder. The move from blocks (count each one) to bars (read the scale) is a big step; next comes [[sorting/asking-questions]], where children collect their own data. Bar charts with bigger scales come in [[charts-and-averages/bar-charts-and-tables]].
:::

::: summary
- A **block diagram** has a column of blocks for each group, one block for each thing.
- All the blocks are the same size, and every column starts on the same line.
- The tallest column is the biggest group; the shortest is the smallest.
- To find how many more, count the blocks above the shorter column, or take away.
- Add all the columns to find how many altogether.
- A **bar chart** uses bars and a **scale**; read across from the top of the bar.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-walk level=1 check="7"}
In the "how we came to school" block diagram, how many children walked?
::: solution
The walk column has **7** blocks.
:::
:::

::: exercise {#exr-car-bike level=1 check="6"}
How many children came by car or by bike?
::: solution
Car 4, bike 2. $4 + 2 = 6$.
:::
:::

::: exercise {#exr-wed level=1 check="4"}
In Fern's bar chart, how many apples did she pick on Wednesday?
::: solution
Wednesday's bar reaches **4**.
:::
:::

::: exercise {#exr-walk-bike level=2 check="5"}
How many more children walked than came by bike?
::: solution
Walk 7, bike 2. $7 - 2 = 5$.
:::
:::

::: exercise {#exr-fern-total level=2 check="40"}
How many apples did Fern pick in the whole week (Monday to Friday)?
::: solution
$6 + 10 + 4 + 8 + 12$. $6 + 4 = 10$. $10 + 10 = 20$. $8 + 12 = 20$. $20 + 20 = 40$ apples.
:::
:::

::: exercise {#exr-halfway level=2 check="9"}
A scale counts in twos. A bar stops halfway between 8 and 10. What number does it show?
::: solution
The number halfway between 8 and 10 is **9**.
:::
:::

::: exercise {#exr-new-child level=3 check="17"}
A new child joins the class and comes to school by bus. One block is added to the bus column. How many children are in the block diagram now, and how many came by bus?
::: hint
There were 16 children. Give the number of children altogether as your answer.
:::
::: solution
Altogether: $16 + 1 = 17$ children. By bus: $3 + 1 = 4$ children. Now bus and car both have 4 blocks, so their columns are the same height.
:::
:::

::: exercise {#exr-mystery level=3 check="5"}
A block diagram shows 15 children's favourite colours. Red has 4 blocks, blue has 6 blocks, and the green column is covered by a sticker. How many blocks are in the green column?
::: hint
All the columns together make 15.
:::
::: solution
Red and blue: $4 + 6 = 10$. $15 - 10 = 5$. The green column has **5** blocks.
:::
:::

::: exercise {#exr-two-days level=3}
Fern picked exactly 10 apples on two days put together. Which two days?
::: hint
Look for two bars that add up to 10.
:::
::: solution
Monday 6 and Wednesday 4: $6 + 4 = 10$. The days are **Monday and Wednesday**. (Tuesday alone is 10, but that is only one day. No other two days work: every other pair adds up to more than 10.)
:::
:::

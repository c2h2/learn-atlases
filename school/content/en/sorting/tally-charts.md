Let's sit by the window and count the cars that go past. A red car! A blue car! Another red car! They go by so fast. It is hard to keep all the numbers in your head. Here is a trick: each time a car goes past, draw a little line. At the end, count the lines. These little lines are called **tally marks**.

## Tally marks {#sec-marks}

::: definition Tally mark {#def-tally}
A **tally mark** is a short line we draw for each thing we count: one thing, one line.
:::

Three cars go past. We draw three lines: $|||$.

Tally marks are quick to draw. We do not need to know the number yet. We only need one line each time a thing goes past.

::: example Counting birds {#ex-birds}
Lily sees birds land on the fence. Each time, she draws a tally mark. At the end she has $||||\;||$. How many birds landed?
::: solution
Count the lines, one at a time: 1, 2, 3, 4, 5, 6. So **6** birds landed.
:::
:::

## Gates of five {#sec-gates}

A long row of lines is hard to count. So we draw tally marks in groups of five.

::: definition Gate of five {#def-gate}
Draw 4 lines. For the 5th thing, draw a line **across** the 4 lines: $\cancel{||||}$. This group of 5 is called a **gate**. Then start a new group.
:::

So the number 7 looks like this: $\cancel{||||}\;||$. One gate is 5, and 2 more lines make 7.

::: theorem Count the gates in fives {#thm-fives}
To read tally marks, count the gates in fives: 5, 10, 15, … Then count on the single lines in ones.
:::

::: proof
Each gate has 4 lines and 1 line across. That is $4 + 1 = 5$ marks, one for each of 5 things. So each gate stands for 5 things, and we can count the gates in fives, as in [[counting/counting-in-steps]]. Each line left over stands for 1 more thing.
:::

::: example Reading tally marks {#ex-read}
How many is $\cancel{||||}\;\cancel{||||}\;|||$?
::: solution
There are 2 gates and 3 lines.

Count the gates in fives: 5, 10. Then count on the lines in ones: 11, 12, 13.

The answer is **13**.
:::
:::

Here are the jumps for that example on a number line: two jumps of 5, then three jumps of 1.

::: widget numberline
range: 0, 15
start: 0
jumps: +5; +5; +1; +1; +1
stepwise: true
caption: Press Next hop to count $\cancel{||||}\;\cancel{||||}\;|||$. Each gate is a jump of 5, each line a jump of 1. Where do you land?
:::

::: example Writing a number in tally marks {#ex-write}
Show 17 with tally marks.
::: solution
Count in fives: 5, 10, 15. That is 3 gates. $15 + 2 = 17$, so we need 2 more lines.

$$
\cancel{||||}\;\cancel{||||}\;\cancel{||||}\;||
$$
:::
:::

::: quiz
How many is $\cancel{||||}\;\cancel{||||}\;\cancel{||||}\;\cancel{||||}$?
- [ ] 4
- [ ] 16
- [x] 20
::: solution
There are 4 gates. Count in fives: 5, 10, 15, 20. So it is 20.
:::
:::

::: warning Four lines, then across
The line across is the **5th** mark. Some children draw 5 lines and then a line across, so each gate has 6 marks. Draw 4 lines up and down, then the 5th goes across. Count the marks in a gate: there must be 5.
:::

::: remark Tallies in China
In China people often keep a tally with the character 正. It takes 5 strokes to write, so each finished 正 stands for 5, just like a gate.
:::

## Tally charts {#sec-charts}

::: definition Tally chart {#def-tally-chart}
A **tally chart** is a table for counting. It has one row for each group. We draw a tally mark in the right row for each thing. A last column can show the **total** for each row as a number.
:::

Ben watched birds in the garden for one morning. Here is his tally chart.

| Bird | Tally | Total |
|---|---|---|
| sparrow | $\cancel{\vert\vert\vert\vert}\;\vert\vert\vert$ | 8 |
| robin | $\vert\vert\vert$ | 3 |
| pigeon | $\cancel{\vert\vert\vert\vert}\;\cancel{\vert\vert\vert\vert}\;\vert\vert$ | 12 |
| blackbird | $\cancel{\vert\vert\vert\vert}$ | 5 |

::: widget chart
data: sparrow=8; robin=3; pigeon=12; blackbird=5
type: tally
edit: true
xlabel: Bird
caption: Ben's tally chart. Use the steppers to add a bird to a row and watch a new gate start after every 4 lines. Press Block to see the same counts as blocks.
:::

::: example Reading Ben's chart {#ex-ben}
Which bird did Ben see most often? Which bird did he see least often?
::: solution
Look at the totals: 8, 3, 12 and 5. The biggest number is 12, so he saw **pigeons** most often. The smallest number is 3, so he saw **robins** least often.

You can also see it in the tally marks: the pigeon row is the longest, and the robin row is the shortest.
:::
:::

::: theorem The totals add up to everything we counted {#thm-total}
Every thing we counted has one tally mark in one row. So if we add the totals of all the rows, we get the number of things we counted.
:::

::: proof
Each bird that Ben saw got one mark, in the row of its kind. No bird got two marks, and no bird was missed. So all the marks together are one mark for each bird, and adding the rows counts them all.
:::

::: example How many birds altogether? {#ex-altogether}
How many birds did Ben see altogether?
::: solution
Add the totals: $8 + 3 + 12 + 5$.

$8 + 12 = 20$. $3 + 5 = 8$. $20 + 8 = 28$.

Ben saw **28** birds.
:::
:::

::: quiz
In Ben's chart, how many more pigeons than sparrows did he see?
- [x] 4
- [ ] 8
- [ ] 20
::: solution
12 pigeons and 8 sparrows. $12 - 8 = 4$. He saw 4 more pigeons.
:::
:::

::: history Tally marks long ago
People have kept tallies for a very long time. A bone about 20,000 years old, found at Ishango in Africa, has groups of notches cut into it, and many people think they are tally marks. In England, for hundreds of years, money owed to the king was recorded with notches cut on wooden **tally sticks**.
:::

::: note For parents and teachers
Tallying is a quick way to record while something is happening: cars passing, birds at a feeder, pieces of fruit in a bowl, or votes for a game. Let the child draw the marks while you call out the things. The most common mistakes are drawing 5 lines before the line across, and losing count when reading long tallies: encourage counting the gates first, in fives. In [[sorting/pictograms]] we show counts with pictures instead.
:::

::: summary
- A **tally mark** is one line for each thing we count.
- We draw tally marks in **gates of five**: 4 lines, then a 5th line across.
- To read a tally, count the gates in fives, then count on the single lines in ones.
- A **tally chart** has a row for each group, with the tally and the total.
- The totals of all the rows add up to everything we counted.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-read-1 level=1 check="4"}
How many is $||||$?
::: solution
Count the lines: 1, 2, 3, 4. It is **4**.
:::
:::

::: exercise {#exr-read-2 level=1 check="8"}
How many is $\cancel{||||}\;|||$?
::: solution
1 gate is 5. Count on 3: 6, 7, 8. It is **8**.
:::
:::

::: exercise {#exr-read-3 level=1 check="15"}
How many is $\cancel{||||}\;\cancel{||||}\;\cancel{||||}$?
::: solution
3 gates. Count in fives: 5, 10, 15. It is **15**.
:::
:::

::: exercise {#exr-gates level=2 check="2"}
How many gates do you draw to show 12?
::: solution
Count in fives: 5, 10. The next five would be 15, which is too many. So 12 is 2 gates and 2 more lines. You draw **2** gates.
:::
:::

::: exercise {#exr-robin-blackbird level=2 check="8"}
Use Ben's tally chart. How many robins and blackbirds did he see altogether?
::: solution
3 robins and 5 blackbirds. $3 + 5 = 8$.
:::
:::

::: exercise {#exr-one-more level=2 check="13"}
Ben sees one more pigeon and adds a tally mark to the pigeon row. What is the new total for pigeons?
::: solution
The old total was 12. $12 + 1 = 13$. The new mark is a line next to the 2 single lines, so now the row shows 2 gates and 3 lines: $10 + 3 = 13$.
:::
:::

::: exercise {#exr-next-gate level=3 check="2"}
Zoe's tally shows $\cancel{||||}\;||||$. One more thing comes, and she draws its mark. How many gates does she have now?
::: hint
The second group already has 4 lines. What does the 5th mark of a group look like?
:::
::: solution
The new mark is the 5th of the second group, so it goes **across** the 4 lines and makes a gate. Now she has **2** gates and no single lines.

Check: before, she had $5 + 4 = 9$. After, she has $9 + 1 = 10$, and 2 gates are 5, 10.
:::
:::

::: exercise {#exr-weather level=3 check="9"}
Tom kept a tally of the weather for 30 days. He had 14 sunny days and 7 rainy days. The other days were cloudy. How many days were cloudy?
::: hint
The totals add up to all 30 days.
:::
::: solution
Sunny and rainy: $14 + 7 = 21$ days. All the days: 30. Cloudy: $30 - 21 = 9$ days.
:::
:::

::: exercise {#exr-votes level=3 check="3"}
A class votes for a game. Tag gets $\cancel{||||}\;\cancel{||||}\;|$ and Hide and seek gets $\cancel{||||}\;|||$. How many more votes did Tag get?
::: hint
Turn each tally into a number first.
:::
::: solution
Tag: 2 gates and 1 line, $10 + 1 = 11$. Hide and seek: 1 gate and 3 lines, $5 + 3 = 8$.

$11 - 8 = 3$. Tag got **3** more votes.
:::
:::

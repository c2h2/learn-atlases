A class is planning a fruit snack for the end of term. The teacher wants to buy the fruit that most children like. But which fruit is that? Guessing is no good. The teacher needs to **find out**.

So she asks a question: "What is your favourite fruit?" Twenty-four children answer. Now she has twenty-four answers. How can she see which fruit is most popular, without getting in a muddle?

In this lesson we learn how to collect answers, count them with a **tally chart** and show them in a **pictogram**: a picture that tells you at a glance which answer came most often. Computers do this every day with millions of answers.

## Asking a question {#sec-ask}

The answers we collect have a special name.

::: definition Data {#def-data}
**Data** is information that we collect, such as the answers to a question, or what the weather was like each day. Each answer is one piece of data.
:::

A good question for collecting data has a short list of answers to choose from, like "Apple, banana, strawberry or orange?". Then every answer fits into a group, just like sorting in [[patterns-and-pictures/sorting-into-groups]].

## Tally charts {#sec-tally}

When answers come in one by one, writing a number is tricky: we would have to rub it out and change it each time. Instead we make a little line, called a **tally mark**, for every answer.

::: definition Tally chart {#def-tally}
A **tally chart** is a table with one row for each answer. Each time someone gives that answer, we draw one short line, a **tally mark**, in its row.
:::

Lots of lines are hard to count. So every **fifth** mark is drawn **across** the four before it. That makes a little bundle of five, called a **gate**:

$$
\vert\vert\vert\vert \;\text{ is four, and }\; \cancel{\vert\vert\vert\vert} \;\text{ is five.}
$$

Then we count the gates in fives (5, 10, 15 …) and add the single marks at the end.

::: algorithm Making a tally chart {#alg-tally}
1. Write each possible answer in its own row.
2. Take the next answer and find its row.
3. Draw one tally mark in that row. If it is the fifth mark, draw it across the four before it.
4. Cross off the answer you just used, so you do not count it twice.
5. If there are answers left, go back to step 2.
6. Count each row: the gates in fives, then the single marks.
:::

::: example How do we come to school? {#ex-travel}
Twenty children were asked "How do you come to school?". Here are their answers, in the order they were given:

walk, car, walk, bus, walk, bike, car, walk, walk, bus, car, walk, bike, walk, car, walk, bus, walk, car, walk

Make a tally chart.

::: solution
We go through the answers one at a time, making a mark and crossing each answer off. At the end the chart looks like this:

| answer | tally | how many |
|---|---|---|
| walk | $\cancel{\vert\vert\vert\vert}\;\cancel{\vert\vert\vert\vert}$ | 10 |
| car | $\cancel{\vert\vert\vert\vert}$ | 5 |
| bus | $\vert\vert\vert$ | 3 |
| bike | $\vert\vert$ | 2 |

Walking has two gates: 5, 10. Car has one gate: 5. Bus and bike have only single marks.

Let's check that no answer was lost: $10 + 5 + 3 + 2 = 20$. Twenty children, twenty marks.
:::
:::

That check works for every tally chart.

::: theorem Every answer makes one mark {#thm-total}
If each answer makes exactly one tally mark, then all the counts added together equal the number of answers.
:::

::: proof
Every answer goes into one row and makes one mark. No answer makes two marks, and no mark is made without an answer. So there are exactly as many marks as answers.
:::

If the counts add up to the wrong number, an answer was missed or counted twice. That is a bug, and the cure is to count again.

::: example Something is missing {#ex-missing}
Mia asked 15 friends "Do you have a pet?" Her tally chart says:

| answer | tally | how many |
|---|---|---|
| yes | $\cancel{\vert\vert\vert\vert}\;\vert\vert\vert$ | 8 |
| no | $\cancel{\vert\vert\vert\vert}\;\vert$ | 6 |

Is her chart right?

::: solution
We add the counts: $8 + 6 = 14$. But Mia asked **15** friends. One answer is missing! Every answer should make one mark ([[#thm-total]]), so one friend's answer never made a mark.

The chart cannot tell us which row is short. Mia has to ask again, or go back through her list of answers and check each one. This time she ticks every answer as she marks it, so that nothing is skipped.
:::
:::

::: quiz
How many does this tally show? $\cancel{\vert\vert\vert\vert}\;\vert\vert\vert$
- [ ] 7
- [x] 8
- [ ] 4
::: solution
One gate is 5, and three single marks make $5 + 3 = 8$.
:::
:::

## Pictograms {#sec-pictogram}

A tally chart is good for collecting. A **picture** is better for seeing which answer won.

::: definition Pictogram {#def-pictogram}
A **pictogram** shows data with little pictures. Each row has a picture for every answer of that kind, all the same size and lined up, so the longest row shows the most popular answer.
:::

::: example The fruit pictogram {#ex-fruit}
Here are the class's answers about fruit, as a pictogram. Each ● is one child.

| fruit | children |
|---|---|
| apple | ● ● ● ● ● ● ● |
| banana | ● ● ● ● ● |
| strawberry | ● ● ● ● ● ● ● ● ● |
| orange | ● ● ● |

Which fruit is most popular? How many more children chose strawberry than banana? How many children answered?

::: solution
- The longest row is **strawberry**, with 9 children. It is the most popular, so the teacher buys strawberries.
- Strawberry has 9 and banana has 5. The strawberry row sticks out by 4 pictures: $9 - 5 = 4$, so **4** more children chose strawberry.
- Altogether $7 + 5 + 9 + 3 = 24$ children answered.
:::
:::

Here is the same pictogram made of coloured squares, one square for each child.

::: widget pixels
width: 10
height: 4
palette: white; green; yellow; red; orange
image: 1111111000; 2222200000; 3333333330; 4440000000
view: none
caption: The fruit answers as rows of squares: green apples (7), yellow bananas (5), red strawberries (9) and orange oranges (3). Two new children join the class and both choose orange. Choose orange and add their squares to the orange row. Is strawberry still the most popular?
:::

::: warning Pictures must be the same size and lined up
Imagine someone drew big pictures for oranges and tiny pictures for strawberries. The orange row might *look* longer, even with fewer pictures in it! Or the pictures in one row might start further to the right than the others.

In a fair pictogram every picture is the **same size**, and every row **starts in the same place**. Then the length of a row really shows how many, and you can trust your eyes.
:::

## When one picture means two {#sec-key}

If lots of people answer, a pictogram can get very long. Then one picture can stand for more than one answer. A **key** tells you how many.

::: definition Key {#def-key}
The **key** of a pictogram says how many answers each picture stands for, such as "● = 2 days". Always read the key first!
:::

::: example The weather for two weeks {#ex-weather}
For 14 days, a class wrote down the weather at lunchtime. Here is their pictogram.

Key: ● = 2 days, and ◐ (half a picture) = 1 day.

| weather | days |
|---|---|
| sunny | ● ● ● |
| cloudy | ● ● ◐ |
| rainy | ● ◐ |

How many days were sunny, cloudy and rainy?

::: solution
We read the key first: each ● is 2 days and each ◐ is 1 day.

- Sunny: 3 whole pictures, so $2 + 2 + 2 = 6$ days.
- Cloudy: 2 whole and a half, so $2 + 2 + 1 = 5$ days.
- Rainy: 1 whole and a half, so $2 + 1 = 3$ days.

Check: $6 + 5 + 3 = 14$, which is two weeks. If we forgot the key, we would think there were only 3 sunny days, and the answers would add up to far less than 14.
:::
:::

::: intuition For the grown-up
Collecting data, counting it and showing it in a chart is the everyday work of computers: votes, surveys, sales, step counters, weather stations. A tally chart is a **count** for each group, and the check that the counts add up to the number of answers is the same check a programmer makes. Pictograms are also taught in school mathematics at this age (see the School Maths Atlas); here the emphasis is on asking a clear question, recording carefully and checking the totals. Later, in [[working-with-data]], children do the same with spreadsheets and bar charts.
:::

::: history
In the **1920s** in Vienna, **Otto Neurath** and his team designed a way of showing numbers with rows of small, simple pictures, all the same size: one little person for a number of people, one little car for a number of cars. They called it Isotype, and in **1936** Neurath explained it in a short book called *International Picture Language*. The pictograms in your school books, and many signs at stations and airports, come from ideas like theirs.
:::

## Try it yourself

**Family survey.** Choose a question with four answers, such as "Which is your favourite: cats, dogs, rabbits or fish?". Ask as many people as you can: family, friends, neighbours. Keep a tally chart. Then draw a pictogram with one picture for each person.

**Car colours.** On a walk or from a window, keep a tally of the colours of the cars that go past: red, blue, white, black and "other". Which colour wins?

**Weather watch.** Every day for two weeks, draw a picture of the weather at lunchtime. At the end, make a pictogram. Were there more sunny days or rainy days?

## Where this leads

In [[patterns-and-pictures/putting-in-order]] we put things in order, such as the rows of a pictogram from most to least. Later, in [[working-with-data]], children collect much more data and let a spreadsheet do the counting.

::: summary
- **Data** is information we collect, such as answers to a question.
- A **tally chart** has one mark for each answer; every fifth mark crosses the four before it to make a gate.
- Count tallies in fives, then add the single marks.
- All the counts together equal the number of answers; if not, something was missed or counted twice.
- A **pictogram** shows data with pictures; the longest row is the most popular answer.
- Pictures must be the same size and lined up, and you must read the **key** first.
:::

## Exercises

::: exercise Count the tally {level=1 check="8"}
How many does this tally show? $\cancel{\vert\vert\vert\vert}\;\vert\vert\vert$ (Enter the number.)

::: solution
One gate is 5, and 3 more marks: $5 + 3 = 8$.
:::
:::

::: exercise Draw a tally {level=1}
Draw the tally for 6, and the tally for 12.

::: solution
- 6 is one gate and one mark: $\cancel{\vert\vert\vert\vert}\;\vert$
- 12 is two gates and two marks: $\cancel{\vert\vert\vert\vert}\;\cancel{\vert\vert\vert\vert}\;\vert\vert$
:::
:::

::: exercise Least popular {level=1}
Look at the fruit pictogram in [[#ex-fruit]]. Which fruit was chosen by the fewest children?

::: solution
**Orange**: it has the shortest row, with 3 pictures.
:::
:::

::: exercise Strawberry or apple {level=2 check="2"}
In the fruit pictogram, how many more children chose strawberry than apple? (Enter the number.)

::: solution
Strawberry has 9 and apple has 7: $9 - 7 = 2$. **2** more children chose strawberry.
:::
:::

::: exercise Walkers and riders {level=2 check="10"}
In [[#ex-travel]], how many children did **not** walk to school? (Enter the number.)

::: solution
The children who came by car, bus or bike: $5 + 3 + 2 = 10$. Or: 20 children, and 10 walked, so $20 - 10 = 10$ did not.
:::
:::

::: exercise Favourite colours {level=2 check="5"}
Twelve children said their favourite colour: red, blue, red, green, blue, red, yellow, red, blue, green, red, blue. Make a tally chart. How many children chose the most popular colour? (Enter the number.)

::: solution
| colour | tally | how many |
|---|---|---|
| red | $\cancel{\vert\vert\vert\vert}$ | 5 |
| blue | $\vert\vert\vert\vert$ | 4 |
| green | $\vert\vert$ | 2 |
| yellow | $\vert$ | 1 |

Red is the most popular, with **5**. Check: $5 + 4 + 2 + 1 = 12$.
:::
:::

::: exercise Reading the key {level=3 check="9"}
In a pictogram the key says ● = 2 children. The row for "football" is ● ● ● ● ◐ (four whole pictures and a half). How many children chose football? (Enter the number.)

::: solution
Four whole pictures are $2 + 2 + 2 + 2 = 8$ children, and half a picture is 1 child. So **9** children chose football.
:::
:::

::: exercise Your own survey {level=3}
Away from the screen. Ask at least ten people one question with three or four answers. Keep a tally chart, then draw a pictogram. Check that your counts add up to the number of people you asked. Write one sentence about what your pictogram shows.

::: solution
For the grown-up: help your child choose a question with a short list of answers, and an "other" row if needed. The most important habits are crossing off or ticking each answer as it is counted, and the final check (counts add up to the number of people asked). A good sentence uses the data: "Most people chose dogs: 5 out of 12." If the totals do not match, count again together: that is finding a bug.
:::
:::

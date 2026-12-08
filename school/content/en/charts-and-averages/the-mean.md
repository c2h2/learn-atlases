Amy has $3$ marbles, Ben has $5$, Cleo has $7$ and Dan has $9$. That does not seem fair, so they put all their marbles into one bag and share them out again, equally. How many does each child get now? There are $3 + 5 + 7 + 9 = 24$ marbles and $4$ children, so each gets $24 \div 4 = 6$. That number, $6$, is called the **mean** of $3$, $5$, $7$ and $9$. The mean is one kind of **average**: a single number that describes a whole set of numbers. In this lesson we learn to find the mean, to see why it works, and to use it to answer questions.

## Sharing out equally {#sec-sharing}

::: definition The mean {#def-mean}
The **mean** of a set of numbers is the amount each would have if the total were shared out equally among them. It is found by adding all the numbers and dividing by how many numbers there are.
:::

::: theorem How to find the mean {#thm-mean}
$$
\text{mean} = \frac{\text{total of all the numbers}}{\text{how many numbers there are}}.
$$ {#eq-mean}
:::

::: proof
Build a tower of cubes for each number: towers of $3$, $5$, $7$ and $9$ cubes. To make them fair, move cubes from the tall towers onto the short ones until every tower is the same height. Moving cubes does not change how many cubes there are altogether, the total. So in the end there are the same number of towers, all equal, holding the total between them; each tower has total $\div$ number of towers cubes. Here $24 \div 4 = 6$.
:::

::: widget chart
data: Amy=3; Ben=5; Cleo=7; Dan=9
type: block
mean: true
edit: true
xlabel: Child
ylabel: Marbles
caption: The dashed line is the mean, $6$. Imagine moving the blocks above the line into the gaps below it: they fill the gaps exactly. Use the steppers to give Dan $13$ marbles. The total goes up by $4$; what happens to the mean?
:::

::: example The mean of some test scores {#ex-scores}
Five children took a spelling test. Their scores were $7$, $9$, $6$, $10$ and $8$. Find the mean score.
::: solution
Total: $7 + 9 + 6 + 10 + 8 = 40$.

There are $5$ scores.

Mean: $40 \div 5 = 8$. The mean score is $8$.
:::
:::

::: example Money raised for charity {#ex-money}
Four friends raised money for charity: £$4.50$, £$7$, £$3.50$ and £$9$. What is the mean amount?
::: solution
Total: $4.50 + 3.50 = 8$, and $8 + 7 + 9 = 24$, so £$24$.

Mean: $24 \div 4 = 6$. The mean amount raised is £$6$.

None of the friends raised exactly £$6$. The mean does not have to be one of the numbers.
:::
:::

::: example A mean that is not a whole number {#ex-decimal}
In four games, a team scored $3$, $4$, $4$ and $6$ points. Find the mean.
::: solution
Total: $3 + 4 + 4 + 6 = 17$. Mean: $17 \div 4 = 4.25$ ([[written-methods/long-division]]).

You cannot score $4.25$ points in a game, but the mean can still be $4.25$: it tells us that the team scored a little over $4$ points a game, on average.
:::
:::

::: quiz
What is the mean of $2$, $8$ and $5$?
- [ ] $15$
- [x] $5$
- [ ] $8$
::: solution
Total $2 + 8 + 5 = 15$, and there are $3$ numbers: $15 \div 3 = 5$. ($15$ is the total, not the mean.)
:::
:::

::: warning Zeros count
On Monday Leo read $4$ books, on Tuesday $0$, on Wednesday $2$, and on Thursday $0$. The total is $6$, but there were $4$ days, so the mean is $6 \div 4 = 1.5$ books a day, not $6 \div 2 = 3$. A zero adds nothing to the total, but it is still one of the numbers, so it still counts when you divide.
:::

## The mean is a balance point {#sec-balance}

Look at the marbles again with the mean line at $6$. Amy is $3$ below the line and Ben is $1$ below; Cleo is $1$ above and Dan is $3$ above. The amounts below add to $4$ and the amounts above add to $4$.

::: theorem Above and below the mean {#thm-balance}
The amounts by which the numbers are bigger than the mean always add up to the same as the amounts by which the numbers are smaller than the mean.
:::

::: proof
When the towers are levelled, the cubes that stick up above the mean are exactly the cubes that are moved into the gaps below it. Every gap is filled and no cube is left over, so the number of cubes above the line equals the number of empty spaces below it.
:::

This gives a handy check. For the spelling scores in [[#ex-scores]], with mean $8$: $9$ and $10$ are $1$ and $2$ above, which makes $3$; $7$ and $6$ are $1$ and $2$ below, which also makes $3$. The mean balances.

::: intuition A see-saw
Put each number on a long plank at its place on a number line, like children sitting on a see-saw. The mean is the point where you would put the support to make the plank balance.
:::

## Using the mean {#sec-using}

If we know the mean and how many numbers there are, we can find the total without knowing the numbers.

::: theorem The total from the mean {#thm-total}
$$
\text{total} = \text{mean} \times \text{how many numbers there are}.
$$ {#eq-total}
:::

::: proof
The mean is the amount each would get if the total were shared equally. Putting all the equal shares back together gives the total again, and that is the mean added up once for each number: mean $\times$ how many numbers.
:::

::: example A missing number {#ex-missing}
The mean of five numbers is $8$. Four of the numbers are $6$, $9$, $5$ and $10$. What is the fifth number?
::: solution
The total of all five numbers is $8 \times 5 = 40$ by [[#thm-total]].

The four numbers we know add up to $6 + 9 + 5 + 10 = 30$.

So the fifth number is $40 - 30 = 10$.

Check: $(6 + 9 + 5 + 10 + 10) \div 5 = 40 \div 5 = 8$.
:::
:::

::: example One more test {#ex-new}
Mia's mean score in four tests is $7$. In her fifth test she scores $12$. What is her mean score for the five tests?
::: solution
Total of the first four tests: $7 \times 4 = 28$.

Add the fifth test: $28 + 12 = 40$.

New mean: $40 \div 5 = 8$. The high score pulled the mean up from $7$ to $8$.
:::
:::

::: example Which team did better? {#ex-teams}
Team Red played $5$ games and scored $3$, $5$, $2$, $6$ and $4$ goals. Team Blue played $4$ games and scored $6$, $2$, $5$ and $7$ goals. Which team scored more goals per game?
::: solution
Both teams scored $20$ goals altogether, so the totals do not tell them apart. But Blue played fewer games.

Red: $20 \div 5 = 4$ goals per game. Blue: $20 \div 4 = 5$ goals per game.

Team Blue scored more goals per game. The mean lets us compare groups of different sizes fairly.
:::
:::

::: quiz
Six children have a mean of $5$ stickers each. How many stickers do they have altogether?
- [ ] $11$
- [x] $30$
- [ ] $6$
::: solution
Total = mean × how many: $5 \times 6 = 30$ stickers.
:::
:::

::: remark Other averages
The mean is not the only average. The **median** is the middle number when the numbers are put in order, and the **mode** is the number that appears most often. For $3$, $4$, $4$, $6$ the mode is $4$. These averages are compared in [[probability-and-statistics/averages-and-spread]].
:::

::: application The mean in everyday life
Weather reports give the mean rainfall in a month, a cricket batter's average is a kind of mean, and a car's "miles per gallon" or "kilometres per litre" is worked out like a mean. Whenever someone says "on average", they very often mean the mean.
:::

::: history Means in ancient Greece
Ancient Greek mathematicians wrote about three kinds of mean: the arithmetic mean, the geometric mean and the harmonic mean. Archytas of Tarentum, about $2400$ years ago, described them in his work on music. The arithmetic mean is the one in this lesson; its full name is still "arithmetic mean".
:::

::: note For parents and teachers
Start with real objects: towers of interlocking cubes, piles of coins or marbles, and level them out by hand before writing any sums. Then link the levelling to "add them all and divide". Expect children to forget to divide, to divide by the wrong number (especially when there are zeros), and to think the mean must be a whole number or one of the values. Using the mean backwards (total = mean × number) is the step that needs most practice.
:::

## Where this leads {#sec-leads}

In [[charts-and-averages/interpreting-data]] the mean is used to compare and answer questions from data. Later, the mean, median, mode and range are put side by side in [[probability-and-statistics/averages-and-spread]], and the mean of data in groups is estimated in [[probability-and-statistics/grouped-data]].

::: summary
- The **mean** is the amount each would get if the total were shared out equally.
- Mean $=$ total $\div$ how many numbers there are.
- The mean does not have to be one of the numbers, or a whole number.
- Zeros add nothing to the total but still count as numbers.
- The amounts above the mean balance the amounts below it.
- Total $=$ mean $\times$ how many numbers: use it to find a missing number or a new mean.
- Means let us compare groups of different sizes fairly.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-246 level=1 check="4"}
Find the mean of $2$, $4$ and $6$.
::: solution
Total $2 + 4 + 6 = 12$. $12 \div 3 = 4$.
:::
:::

::: exercise {#exr-tens level=1 check="25"}
Find the mean of $10$, $20$, $30$ and $40$.
::: solution
Total $100$. $100 \div 4 = 25$.
:::
:::

::: exercise {#exr-pocket level=1 check="5"}
Four children have £$3$, £$5$, £$7$ and £$5$. What is the mean amount, in pounds?
::: solution
Total £$20$. $20 \div 4 = 5$, so £$5$.
:::
:::

::: exercise {#exr-zeros level=2 check="2"}
In five days, a hen laid $3$, $0$, $5$, $0$ and $2$ eggs. What is the mean number of eggs a day?
::: solution
Total $3 + 0 + 5 + 0 + 2 = 10$. There are $5$ days (the zeros count): $10 \div 5 = 2$ eggs a day.
:::
:::

::: exercise {#exr-half level=2 check="7.5"}
Find the mean of $6$, $7$, $9$ and $8$.
::: solution
Total $30$. $30 \div 4 = 7.5$.
:::
:::

::: exercise {#exr-stickers level=2 check="54"}
Six children have a mean of $9$ stickers each. How many stickers do they have altogether?
::: solution
Total $=$ mean $\times$ number $= 9 \times 6 = 54$ stickers.
:::
:::

::: exercise {#exr-fourth level=3 check="9"}
The mean of four numbers is $6$. Three of them are $5$, $8$ and $2$. What is the fourth number?
::: hint
First find the total of all four numbers.
:::
::: solution
Total: $6 \times 4 = 24$. The three known numbers add to $5 + 8 + 2 = 15$. The fourth is $24 - 15 = 9$.
:::
:::

::: exercise {#exr-new-child level=3 check="6"}
Ten children have a mean of $5$ marbles each. A new child joins with $16$ marbles. What is the mean number of marbles of the eleven children now?
::: hint
Find the total before and after the new child joins.
:::
::: solution
Before: total $5 \times 10 = 50$. After: $50 + 16 = 66$ marbles and $11$ children. New mean: $66 \div 11 = 6$.
:::
:::

::: exercise {#exr-largest level=3 check="27"}
Three different whole numbers, each at least $1$, have a mean of $10$. What is the largest that the biggest of them can be?
::: hint
What is their total? To make one number as big as possible, make the other two as small as possible.
:::
::: solution
The total is $10 \times 3 = 30$. The two smaller numbers must be different whole numbers, at least $1$, so the smallest they can be is $1$ and $2$, which add to $3$. Then the biggest is $30 - 3 = 27$. Check: $(1 + 2 + 27) \div 3 = 30 \div 3 = 10$.
:::
:::

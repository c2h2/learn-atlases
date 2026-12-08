A teacher wanted a quiet lesson, so she told the class: "Add up all the numbers from 1 to 100." She expected the job to take an hour. After a few moments a small boy put down his slate with one number on it: $5050$. It was right.

This famous story is told about Carl Friedrich Gauss, who grew up to be one of the greatest mathematicians. Whether or not it happened exactly like that, his trick is real, and it is beautiful. In this lesson we learn it and use it to add any long list of evenly spaced numbers in one short calculation.

## The pairing trick {#sec-pairing}

Let us start smaller: $1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10$.

Pair the first number with the last, the second with the second last, and so on:
$$
(1 + 10) + (2 + 9) + (3 + 8) + (4 + 7) + (5 + 6).
$$
Every pair makes $11$! There are $5$ pairs, so the total is $5 \times 11 = 55$.

::: example Gauss's sum {#ex-gauss}
Work out $1 + 2 + 3 + \dots + 100$.
::: solution
Pair the ends: $1 + 100 = 101$, $2 + 99 = 101$, $3 + 98 = 101$, and so on, down to $50 + 51 = 101$.

The $100$ numbers make $50$ pairs, each worth $101$. So the total is $50 \times 101 = 5050$.

(Use the $101$ trick from [[olympiad-calculation/clever-multiplying]]: $50 \times 101 = 5000 + 50$.)
:::
:::

::: theorem Adding 1 to n {#thm-gauss}
$$
1 + 2 + 3 + \dots + n = \frac{n \times (n + 1)}{2}.
$$ {#eq-gauss}
In words: multiply the last number by the next number, then halve.
:::

::: proof
Build a staircase of dots: $1$ dot in the first row, $2$ in the next, up to $n$ in the last. It holds $1 + 2 + \dots + n$ dots. Make a second, equal staircase, turn it upside down and fit it against the first. Together they make a rectangle with $n$ rows, and every row has $n + 1$ dots (a row of the first staircase with $k$ dots meets a row of the second with $n + 1 - k$). The rectangle holds $n \times (n + 1)$ dots, and each staircase is half of it.
:::

::: widget array
rows: 10
cols: 11
max: 12
rotate: false
caption: A 10 by 11 rectangle holds 110 dots. Imagine a zigzag line cutting it into two staircases: 1, 2, …, 10 dots on one side and 10, 9, …, 1 on the other. Each staircase is half: 55 dots. Change the rows to 4 and the columns to 5: 1 + 2 + 3 + 4 is half of 20.
:::

::: widget sequence
a: n
N: 20
mode: both
caption: The dots show the numbers 1, 2, 3, … and the running totals 1, 3, 6, 10, 15, … Read off the total of 1 to 10 (it should be 55) and of 1 to 20 (it should be 210, which is 20 × 21 ÷ 2).
:::

::: quiz
What is $1 + 2 + 3 + \dots + 20$?
- [ ] $200$
- [x] $210$
- [ ] $420$
::: solution
By [[#eq-gauss]]: $20 \times 21 \div 2 = 420 \div 2 = 210$. If you said $420$, you forgot to halve: $20 \times 21$ counts every number twice.
:::
:::

## Evenly spaced lists {#sec-arithmetic}

The trick works for more than $1, 2, 3, \dots$. What matters is that the numbers go up in **equal steps**.

::: definition Arithmetic sequence {#def-arithmetic}
A list of numbers that goes up (or down) by the same amount each time is an **arithmetic sequence**. The amount is the **step** (also called the common difference). For example, $3, 7, 11, 15, \dots$ is an arithmetic sequence with step $4$.
:::

Before we add such a list, we need to know how many numbers it has.

::: theorem How many numbers? {#thm-count}
In an arithmetic sequence,
$$
\text{number of terms} = (\text{last} - \text{first}) \div \text{step} + 1.
$$ {#eq-count}
:::

::: proof
To go from the first number to the last we take equal steps, and $(\text{last} - \text{first}) \div \text{step}$ tells us how many steps. The numbers sit at both ends of every step, like posts in a fence: $3$ gaps need $4$ posts. So there is always one more number than steps.
:::

::: widget numberline
range: 0, 20
step: 1
points: 3; 7; 11; 15; 19
start: 3
jumps: +4; +4; +4; +4
stepwise: true
caption: The sequence 3, 7, 11, 15, 19 with step 4. Count the hops (4) and count the dots (5): always one more dot than hops.
:::

::: warning Do not forget the + 1
How many numbers are there from $11$ to $30$? Many people say $30 - 11 = 19$. But $19$ is the number of **steps**. Count a tiny case to check: from $1$ to $3$ there are $3$ numbers, but $3 - 1 = 2$. The right answer is $19 + 1 = 20$ numbers.
:::

::: example Counting a sequence {#ex-count}
How many numbers are in the list $3, 7, 11, 15, \dots, 99$?
::: solution
First $3$, last $99$, step $4$. The steps: $(99 - 3) \div 4 = 96 \div 4 = 24$. The numbers: $24 + 1 = 25$.
:::
:::

## Adding an arithmetic sequence {#sec-adding}

::: theorem Sum of an arithmetic sequence {#thm-sum}
$$
\text{sum} = (\text{first} + \text{last}) \times \text{number of terms} \div 2.
$$ {#eq-sum}
:::

::: proof
Write the list forwards, and underneath write it backwards. In each column, the top number goes up by the step and the bottom number goes down by the step, so every column has the same total: first $+$ last. There are as many columns as terms. The two rows together make $(\text{first} + \text{last}) \times \text{number of terms}$, and each row is half of that.
:::

::: example A long sum with step 4 {#ex-sum-4}
Work out $3 + 7 + 11 + \dots + 99$.
::: solution
From [[#ex-count]] there are $25$ numbers. First $+$ last $= 3 + 99 = 102$.

Sum $= 102 \times 25 \div 2 = 51 \times 25 = 1275$.

(Halve the even number first: $102 \div 2 = 51$. Then $51 \times 25 = 50 \times 25 + 25 = 1275$.)
:::
:::

::: example Seats in a theatre {#ex-theatre}
A theatre has $15$ rows. The front row has $20$ seats and each row has $2$ more seats than the row in front. How many seats are there?
::: solution
The rows make an arithmetic sequence: first $20$, step $2$, $15$ terms.

The last row has $14$ steps more than the first: $20 + 14 \times 2 = 48$ seats.

Total: $(20 + 48) \times 15 \div 2 = 68 \times 15 \div 2 = 34 \times 15 = 510$ seats.
:::
:::

::: example Odd numbers make squares {#ex-odd}
Work out $1 + 3 + 5 + \dots + 19$.
::: solution
First $1$, last $19$, step $2$: number of terms $= (19 - 1) \div 2 + 1 = 10$.

Sum $= (1 + 19) \times 10 \div 2 = 100$.

Notice $100 = 10 \times 10$. Try smaller lists: $1 + 3 = 4$, $1 + 3 + 5 = 9$, $1 + 3 + 5 + 7 = 16$. The sum of the first $n$ odd numbers is $n \times n$, a square number. Picture it: each odd number is an L-shape that wraps round a square to make the next square.
:::
:::

::: quiz
What is $2 + 4 + 6 + \dots + 20$?
- [x] $110$
- [ ] $100$
- [ ] $220$
::: solution
There are $10$ numbers and first $+$ last $= 22$. Sum $= 22 \times 10 \div 2 = 110$. Another way: it is $2 \times (1 + 2 + \dots + 10) = 2 \times 55 = 110$.
:::
:::

::: remark The middle number
When a list has an **odd** number of terms, there is a middle term, and it equals $(\text{first} + \text{last}) \div 2$. Then the sum is the middle number times the number of terms. For example $7 + 8 + 9 + 10 + 11 = 9 \times 5 = 45$.
:::

::: application Handshakes
Eight friends meet, and every friend shakes hands with every other friend once. How many handshakes? The first friend shakes $7$ hands. The second has already shaken hands with the first, so only $6$ new ones. The third has $5$ new ones, and so on, down to $0$ for the last friend. The total is $7 + 6 + 5 + 4 + 3 + 2 + 1 = 7 \times 8 \div 2 = 28$ handshakes. Sports leagues use the same sum to count how many matches are played when every team meets every other team once.
:::

::: history Gauss and his schoolroom
Carl Friedrich Gauss was born in Germany in 1777. The story of the sum $1 + 2 + \dots + 100$ was told by people who knew him late in his life, so the details may have grown in the telling. What is certain is that he became one of the greatest mathematicians who ever lived. Much earlier, about 3,600 years ago, the Egyptian Rhind papyrus already had a problem about sharing loaves in amounts that go up in equal steps: an arithmetic sequence.
:::

::: note For parents and teachers
Build the staircase with cubes or draw it on squared paper, then build a second one and fit them together: the rectangle is the whole argument. Most mistakes come from counting terms: children forget the $+1$, or forget to halve. Always test the formula on a short list you can add by hand, such as $1 + 2 + 3 + 4 = 10$. Sequences return in [[sequences-and-graphs/sequences]] and, with algebra, in [[sequences-and-proof/arithmetic-sequences]].
:::

## Where this leads

The numbers $1, 3, 6, 10, 15, \dots$ are called **triangle numbers**, because they make triangles of dots. Gauss's sum appears all over mathematics: in counting handshakes in [[olympiad-counting-logic/ways-of-counting]], in the patterns of [[early-algebra/number-patterns]] and in the sums of [[sequences-and-proof/arithmetic-sequences]].

::: summary
- Pair the first and last numbers: every pair has the same total.
- $1 + 2 + \dots + n = n \times (n + 1) \div 2$, so $1 + 2 + \dots + 100 = 5050$.
- An **arithmetic sequence** goes up by the same **step** each time.
- Number of terms $= (\text{last} - \text{first}) \div \text{step} + 1$. Do not forget the $+1$.
- Sum $= (\text{first} + \text{last}) \times \text{number of terms} \div 2$.
- The first $n$ odd numbers add up to $n \times n$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-to-20 level=1 check="210"}
Work out $1 + 2 + 3 + \dots + 20$.
::: solution
Pair the ends: $1 + 20 = 21$, $2 + 19 = 21$, … There are $10$ pairs, so the sum is $10 \times 21 = 210$.
:::
:::

::: exercise {#exr-evens level=1 check="110"}
Work out $2 + 4 + 6 + \dots + 20$.
::: solution
There are $10$ numbers. First $+$ last $= 2 + 20 = 22$. Sum $= 22 \times 10 \div 2 = 110$.
:::
:::

::: exercise {#exr-count level=2 check="31"}
How many numbers are in the list $5, 8, 11, \dots, 95$?
::: solution
Step $3$. The steps from $5$ to $95$: $(95 - 5) \div 3 = 90 \div 3 = 30$. There is one more number than steps: $31$.
:::
:::

::: exercise {#exr-sum-3 level=2 check="1550"}
Work out $5 + 8 + 11 + \dots + 95$.
::: solution
From the previous exercise there are $31$ numbers. First $+$ last $= 100$. Sum $= 100 \times 31 \div 2 = 1550$.
:::
:::

::: exercise {#exr-11-30 level=2 check="410"}
Work out $11 + 12 + 13 + \dots + 30$.
::: solution
The number of terms is $30 - 11 + 1 = 20$. First $+$ last $= 41$. Sum $= 41 \times 20 \div 2 = 410$.

Another way: $(1 + \dots + 30) - (1 + \dots + 10) = 465 - 55 = 410$.
:::
:::

::: exercise {#exr-staircase level=3 check="12"}
Mia builds a staircase of blocks: $1$ block in the first step, $2$ in the second, and so on. She uses $78$ blocks altogether. How many steps does her staircase have?
::: hint
You need $n \times (n + 1) \div 2 = 78$, so $n \times (n + 1) = 156$. Which two neighbouring numbers multiply to $156$?
:::
::: solution
The blocks are $1 + 2 + \dots + n = n \times (n + 1) \div 2$. So $n \times (n + 1) = 2 \times 78 = 156$.

Try neighbouring numbers: $11 \times 12 = 132$ (too small), $12 \times 13 = 156$. So $n = 12$ steps. The idea is to run Gauss's rule backwards.
:::
:::

::: exercise {#exr-clock level=3 check="156"}
A clock strikes once at 1 o'clock, twice at 2 o'clock, and so on up to 12 times at 12 o'clock. It strikes only on the hour. How many times does it strike in a whole day of 24 hours?
::: hint
How many times does it go round from 1 to 12 in a day?
:::
::: solution
In 12 hours it strikes $1 + 2 + \dots + 12 = 12 \times 13 \div 2 = 78$ times. A day has two lots of 12 hours, so it strikes $2 \times 78 = 156$ times.
:::
:::

::: exercise {#exr-two-digit level=3 check="4905"}
What is the total of all the two-digit numbers, $10 + 11 + 12 + \dots + 99$?
::: hint
Count the numbers carefully first.
:::
::: solution
There are $99 - 10 + 1 = 90$ two-digit numbers. First $+$ last $= 10 + 99 = 109$. Sum $= 109 \times 90 \div 2 = 109 \times 45 = 4905$.

(Halve the even number: $90 \div 2 = 45$, and $109 \times 45 = 100 \times 45 + 9 \times 45 = 4500 + 405 = 4905$.)
:::
:::

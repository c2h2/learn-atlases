How many eggs are in $7$ boxes of $8$? How many pencils in $12$ packs of $6$? You could count in eights or sixes, but if you **know** the answers, $56$ and $72$, you have them in a second. The times tables up to $12 \times 12$ are the most useful facts in all of arithmetic: every written method for multiplying and dividing uses them. In this lesson we look at the patterns in the tables, and at tricks for working out any fact you have forgotten.

## The multiplication square {#sec-square}

::: definition Multiplication square {#def-square}
A **multiplication square** is a grid with the numbers $1$ to $12$ along the top and down the side. The box in row $a$ and column $b$ holds the product $a \times b$. A **product** is the answer to a multiplication.
:::

Here is the top-left corner of the square, up to $6 \times 6$:

| $\times$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $1$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| $2$ | $2$ | $4$ | $6$ | $8$ | $10$ | $12$ |
| $3$ | $3$ | $6$ | $9$ | $12$ | $15$ | $18$ |
| $4$ | $4$ | $8$ | $12$ | $16$ | $20$ | $24$ |
| $5$ | $5$ | $10$ | $15$ | $20$ | $25$ | $30$ |
| $6$ | $6$ | $12$ | $18$ | $24$ | $30$ | $36$ |

Each row is one times table. The row for $4$ reads $4, 8, 12, 16, 20, 24$: the **multiples** of $4$. Look along the diagonal from the top left: $1, 4, 9, 16, 25, 36$. These are the **square numbers**, a number times itself.

## Turning round: a × b = b × a {#sec-commutative}

Look at the square again. Row $3$ and column $3$ hold the same numbers. The square is a mirror image of itself across the diagonal.

::: theorem Order does not matter in multiplying {#thm-commutative}
For any two numbers, $a \times b = b \times a$. For example $7 \times 8 = 8 \times 7 = 56$.
:::

::: proof
Make an array of dots with $7$ rows of $8$. That is $7 \times 8$ dots. Now turn it round by a quarter turn. It has $8$ rows of $7$, which is $8 \times 7$. Turning it round does not add or take away any dots, so $7 \times 8 = 8 \times 7$.
:::

::: widget array
rows: 7
cols: 8
max: 12
splitter: false
caption: This array shows $7 \times 8$. Press **Turn round**: now it shows $8 \times 7$. Did the number of dots change? Change the rows and columns and try other pairs.
:::

This rule halves the work of learning the tables. Once you know $3 \times 9 = 27$, you also know $9 \times 3 = 27$.

::: quiz
You know that $6 \times 12 = 72$. What is $12 \times 6$?
- [ ] $612$
- [x] $72$
- [ ] $18$
::: solution
Turning round does not change a product, so $12 \times 6 = 6 \times 12 = 72$.
:::
:::

## Building tables from tables you know {#sec-building}

Most tables can be built from the easy ones: $2$, $5$ and $10$.

::: theorem Doubling tables {#thm-doubling}
The $4$ times table is double the $2$ times table, and the $8$ times table is double the $4$ times table. In the same way the $6$ table is double the $3$ table, and the $12$ table is double the $6$ table.
:::

::: proof
$4$ is $2 + 2$, so $4$ groups of a number are $2$ groups and $2$ more groups: double $2$ groups. For example $4 \times 7$ is double $2 \times 7$, which is double $14$, or $28$. Doubling again gives $8 \times 7 = 56$.
:::

::: example Using doubles {#ex-double}
Work out $8 \times 6$ by doubling.
::: solution
$8 = 2 \times 2 \times 2$, so double $6$ three times:

Double $6$ is $12$ (that is $2 \times 6$).

Double $12$ is $24$ (that is $4 \times 6$).

Double $24$ is $48$ (that is $8 \times 6$).

So $8 \times 6 = 48$.
:::
:::

::: theorem Splitting a times table {#thm-split}
A fact can be split into two easier facts and the answers added. For example
$$
7 \times 6 = 5 \times 6 + 2 \times 6 = 30 + 12 = 42.
$$
:::

::: proof
Make an array with $7$ rows of $6$ dots and draw a line under row $5$. Above the line are $5$ rows of $6$, which is $30$ dots. Below it are $2$ rows of $6$, which is $12$ dots. All the dots together are $30 + 12 = 42$, so $7 \times 6 = 42$.
:::

::: widget array
rows: 7
cols: 6
max: 12
split: 5
rotate: false
caption: The line splits $7 \times 6$ into $5 \times 6$ and $2 \times 6$. Move the split line. Does the total ever change? Try $8 \times 7$ split into $5 \times 7$ and $3 \times 7$.
:::

::: example The 12 times table {#ex-twelve}
Work out $12 \times 6$.
::: solution
Split $12$ into $10 + 2$: $10 \times 6 = 60$ and $2 \times 6 = 12$. Add: $60 + 12 = 72$.

So $12 \times 6 = 72$.
:::
:::

## Patterns in the 9 and 11 times tables {#sec-patterns}

::: theorem The 9 times table {#thm-nine}
To multiply a number by $9$, multiply it by $10$ and take the number away once. For example $9 \times 7 = 70 - 7 = 63$. In the answers up to $9 \times 10$, the tens digit goes up by $1$ and the ones digit goes down by $1$ each time, and the digits add up to $9$.
:::

::: proof
$9$ groups are $1$ group fewer than $10$ groups. So $9 \times 7$ is $10 \times 7$, which is $70$, with one $7$ taken away: $63$. Each time you add another $9$, you add $10$ and take away $1$: the tens digit goes up and the ones digit goes down. So the digit sum stays the same: $0 + 9$, $1 + 8$, $2 + 7$, and so on are all $9$.
:::

::: example Nine times seven {#ex-nine}
Work out $9 \times 7$ in two ways.
::: solution
**Ten times, take one:** $10 \times 7 = 70$, and $70 - 7 = 63$.

**Digit pattern:** the answers to the $9$ times table start $09, 18, 27, 36, 45, 54, 63, \dots$; the seventh is $63$. Check: $6 + 3 = 9$. ✓
:::
:::

The $11$ times table has a pattern too: $11 \times 1$ up to $11 \times 9$ give $11, 22, 33, \dots, 99$, the same digit twice. Then $11 \times 10 = 110$, $11 \times 11 = 121$ and $11 \times 12 = 132$. For these, use $11 \times 12 = 10 \times 12 + 1 \times 12 = 120 + 12 = 132$.

::: warning Patterns only help if you check them
The "same digit twice" pattern stops after $11 \times 9$: $11 \times 12$ is not $1212$, it is $132$. If you are not sure, split the fact into easier facts, as in [[#thm-split]].
:::

::: quiz
Which way works for $9 \times 12$?
- [x] $10 \times 12 - 12 = 120 - 12 = 108$
- [ ] $9 \times 10 + 2 = 92$
- [ ] $9 + 12 = 21$
::: solution
$9$ groups of $12$ are $10$ groups of $12$ with one group taken away: $120 - 12 = 108$. In the second answer, $9 \times 12$ should be split as $9 \times 10 + 9 \times 2 = 90 + 18 = 108$; the $2$ must be multiplied by $9$ as well.
:::
:::

## Using the tables to divide {#sec-dividing}

Every times-table fact gives two division facts. Since $7 \times 8 = 56$, we know $56 \div 8 = 7$ and $56 \div 7 = 8$.

::: example A division from a times fact {#ex-divide}
Work out $84 \div 12$.
::: solution
Ask: "How many twelves make $84$?" Go through the $12$ times table: $12, 24, 36, 48, 60, 72, 84$. That is $7$ twelves, so $12 \times 7 = 84$.

So $84 \div 12 = 7$.
:::
:::

::: history Why learn up to 12?
People have written down times tables for a very long time. Clay tablets from ancient Babylon, about $4000$ years old, hold multiplication tables, and a Chinese times table written on bamboo strips around $305$ BC has been found too. In Britain children learned tables up to $12 \times 12$ partly because of money: until 15 February 1971 there were $12$ pence in a shilling, so shopkeepers multiplied by $12$ all the time. The $12$ table is still useful: there are $12$ months in a year, $12$ hours on a clock face and $12$ things in a dozen.
:::

::: note For parents and teachers
Aim for quick recall, but build understanding first: a child who can rebuild $7 \times 8$ from $5 \times 8 + 2 \times 8$ is never stuck. Learn the tables in families (2, 4, 8; 3, 6, 12; 5 and 10; then 9 and 11; 7 last) and point out that thanks to $a \times b = b \times a$ there are only $78$ different facts in the $12 \times 12$ square. Five minutes a day of quick-fire questions, chanting or card games beats an hour once a week. The facts children find hardest are usually $6 \times 7$, $6 \times 8$, $7 \times 8$ and $8 \times 12$.
:::

## Where this leads {#sec-leads}

The tables are the engine of every written method that follows: [[written-methods/short-multiplication]], [[written-methods/long-multiplication]], [[written-methods/short-division]] and [[written-methods/long-division]]. Rows of the multiplication square are the multiples in [[factors-and-primes/multiples]], and the diagonal holds the [[factors-and-primes/square-and-cube-numbers|square numbers]].

::: summary
- The multiplication square shows every fact from $1 \times 1$ to $12 \times 12$; each row is a times table.
- $a \times b = b \times a$: turn an array round. So there are only half as many facts to learn.
- The $4$ and $8$ tables are doubles of the $2$ and $4$ tables; the $6$ and $12$ tables are doubles of the $3$ and $6$ tables.
- Split a hard fact into easy ones: $7 \times 6 = 5 \times 6 + 2 \times 6$.
- $9 \times n = 10 \times n - n$, and $12 \times n = 10 \times n + 2 \times n$.
- Every times fact gives two division facts: $7 \times 8 = 56$, so $56 \div 8 = 7$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-six-seven level=1 check="42"}
Work out $6 \times 7$.
::: solution
Split $6$ into $5 + 1$: $5 \times 7 = 35$ and $1 \times 7 = 7$, so $6 \times 7 = 35 + 7 = 42$.
:::
:::

::: exercise {#exr-nine-eight level=1 check="72"}
Work out $9 \times 8$.
::: solution
$10 \times 8 = 80$, and take away one $8$: $80 - 8 = 72$. Check: $7 + 2 = 9$. ✓
:::
:::

::: exercise {#exr-eleven level=1 check="77"}
Work out $11 \times 7$.
::: solution
$10 \times 7 + 1 \times 7 = 70 + 7 = 77$.
:::
:::

::: exercise {#exr-twelve-eight level=2 check="96"}
A dozen is $12$. How many eggs are in $8$ dozen?
::: solution
$8 \times 12 = 8 \times 10 + 8 \times 2 = 80 + 16 = 96$ eggs.
:::
:::

::: exercise {#exr-missing level=2 check="12"}
Find the missing number: $\square \times 7 = 84$.
::: solution
Count in sevens: $7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84$. That is $12$ sevens, so the missing number is $12$. Check: $12 \times 7 = 70 + 14 = 84$. ✓
:::
:::

::: exercise {#exr-split-sum level=2 check="90"}
Work out $4 \times 9 + 6 \times 9$ without working out each part first.
::: hint
How many nines are there altogether?
:::
::: solution
$4$ nines and $6$ more nines make $10$ nines. So the answer is $10 \times 9 = 90$. (Check: $36 + 54 = 90$. ✓)
:::
:::

::: exercise {#exr-twelves level=3 check="6"}
In the $12 \times 12$ multiplication square, how many boxes hold the number $12$?
::: hint
Find all the pairs of numbers from $1$ to $12$ that multiply to make $12$. Remember that $3 \times 4$ and $4 \times 3$ are different boxes.
:::
::: solution
The pairs are $1 \times 12$, $2 \times 6$, $3 \times 4$, $4 \times 3$, $6 \times 2$ and $12 \times 1$. Each is a different box, so $12$ appears $6$ times.
:::
:::

::: exercise {#exr-facts level=3 check="78"}
The $12 \times 12$ square has $144$ boxes. If you count $a \times b$ and $b \times a$ as the same fact, how many different facts are there to learn?
::: hint
The boxes on the diagonal ($1 \times 1$, $2 \times 2$, …) have no partner. Every other box has a mirror partner.
:::
::: solution
There are $12$ boxes on the diagonal. The other $144 - 12 = 132$ boxes come in mirror pairs, which makes $132 \div 2 = 66$ pairs. So there are $12 + 66 = 78$ different facts.
:::
:::

"I am thinking of two numbers. They add up to $10$. What are they?" This time there is not just one answer. They could be $3$ and $7$, or $5$ and $5$, or $1$ and $9$... When a puzzle has **two** unknowns, there are often many pairs of numbers that fit. In this lesson we learn to find **all** of them by listing them in a careful order, and we see how a second clue can pick out just one pair.

## Many answers {#sec-many}

::: definition Solution pair {#def-pair}
When an equation has two unknowns, such as $a + b = 10$, a **solution** is a **pair** of numbers, one for each letter, that makes the equation true. For example $a = 3$, $b = 7$ is a solution of $a + b = 10$.
:::

For $a + b = 10$, the pairs $a = 3$, $b = 7$ and $a = 7$, $b = 3$ are different solutions, because $a$ and $b$ have swapped. In a story, whether swapping matters depends on the story: $3$ apples and $7$ pears is not the same as $7$ apples and $3$ pears.

A table is the best way to show the pairs:

| $a$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $b$ | $10$ | $9$ | $8$ | $7$ | $6$ | $5$ | $4$ | $3$ | $2$ | $1$ | $0$ |

With whole numbers from $0$ upwards, there are $11$ solution pairs. As $a$ goes up by $1$, $b$ goes down by $1$: the total stays $10$.

::: example Apples and pears {#ex-fruit}
Jo buys $7$ pieces of fruit, some apples and some pears, with at least one of each. List all the possibilities.
::: solution
Let $a$ be the number of apples and $p$ the number of pears. Then $a + p = 7$, with $a$ and $p$ at least $1$.

Go through $a = 1, 2, 3, \ldots$ in order and work out $p = 7 - a$ each time:

| apples $a$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| pears $p$ | $6$ | $5$ | $4$ | $3$ | $2$ | $1$ |

We stop at $a = 6$, because $a = 7$ would leave no pears. There are $6$ possibilities.
:::
:::

## Listing systematically {#sec-systematic}

When you try pairs at random, it is easy to miss one or to write one twice. A **system** avoids both.

::: algorithm Listing all the pairs {#alg-list}
To find every solution pair of an equation with two unknowns:

1. Choose one unknown and try its possible values **in order**: $0, 1, 2, \ldots$ (or from the smallest allowed value).
2. For each value, work out what the other unknown must be, and keep the pair if it is allowed (a whole number, not too big, and so on).
3. Stop when the first unknown is too big for any pair to work.
:::

::: theorem The system finds every pair once {#thm-every-pair}
If you list the values of the first unknown in order and work out the second each time, you find **every** solution pair, and **none twice**.
:::

::: proof
Every solution has some value of the first unknown, and that value is on your list, because you went through all the possible values one by one. When you reach it, you work out the second unknown, so you find that solution. No value of the first unknown is tried twice, so no pair is written twice.
:::

::: example Spending exactly 60p {#ex-stickers}
Stickers cost $5$p each and badges cost $20$p each. Leo wants to spend exactly $60$p. In how many ways can he do it?
::: solution
Let $s$ be the number of stickers and $b$ the number of badges. Then $5s + 20b = 60$.

Go through the badges in order, because there are fewer of them. Each time, the rest of the money goes on stickers:

| badges $b$ | money on badges | money left | stickers $s$ |
|---|---|---|---|
| $0$ | $0$p | $60$p | $12$ |
| $1$ | $20$p | $40$p | $8$ |
| $2$ | $40$p | $20$p | $4$ |
| $3$ | $60$p | $0$p | $0$ |

$4$ badges would cost $80$p, which is too much, so we stop. There are $4$ ways.
:::
:::

::: example Rectangles with area 24 {#ex-rectangles}
A rectangle has whole-number sides (in cm) and area $24$ cm². What could its length and width be? Count a $4 \times 6$ and a $6 \times 4$ rectangle as the same shape.
::: solution
Length $\times$ width $= 24$. Go through the widths $1, 2, 3, \ldots$ and check whether $24$ divides exactly:

| width | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| length | $24$ | $12$ | $8$ | $6$ | no | $4$ |

From width $6$ on we only meet the same rectangles turned round ($6 \times 4$ is $4 \times 6$), so we stop once the width is bigger than the length. The rectangles are $1 \times 24$, $2 \times 12$, $3 \times 8$ and $4 \times 6$: $4$ shapes. These are the factor pairs of $24$ ([[factors-and-primes/factors]]).
:::
:::

::: widget array
rows: 4
cols: 6
max: 12
rotate: true
caption: An array of $24$ dots: $4$ rows of $6$. Change the rows to $3$: how many columns make $24$ again? Try $2$ rows. Press Turn round: the same $24$ dots, the same rectangle turned round.
:::

::: warning Do not stop too early, or too late
When pairs are found by guessing, some are always missing. Write them in a table in order, and you can see a gap at once. Also decide at the start whether swapped pairs count as different. In [[#ex-fruit]] they do ($2$ apples and $5$ pears is not $5$ apples and $2$ pears). In [[#ex-rectangles]] they do not, and counting them twice would give the wrong answer.
:::

::: quiz
How many ways can you make $20$p with only $2$p and $5$p coins?
- [ ] $2$
- [x] $3$
- [ ] $4$
::: solution
List the $5$p coins in order: $0$ fives leave $20$p, which is $10$ twos ✓; $1$ five leaves $15$p, not possible with twos; $2$ fives leave $10$p, $5$ twos ✓; $3$ fives leave $5$p, not possible; $4$ fives make $20$p with $0$ twos ✓. That is $3$ ways.
:::
:::

## Two clues together {#sec-two-clues}

One equation with two unknowns usually has many solutions. A **second** clue can pick out one of them.

::: theorem Two clues {#thm-two-clues}
If two unknowns must fit two clues, list the pairs that fit the **first** clue, then test each one in the **second** clue. The pairs that pass both tests are the solutions.
:::

::: proof
A solution must fit both clues. Every pair that fits the first clue is on the list ([[#thm-every-pair]]), so every solution is on it too. Testing each listed pair with the second clue keeps exactly the pairs that fit both.
:::

::: example Sum and difference {#ex-sum-difference}
Two numbers add up to $15$. One is $3$ more than the other. What are they?
::: solution
List pairs (bigger, smaller) that add up to $15$, and find their difference:

| bigger | $8$ | $9$ | $10$ | $11$ |
|---|---|---|---|---|
| smaller | $7$ | $6$ | $5$ | $4$ |
| difference | $1$ | $3$ | $5$ | $7$ |

The difference must be $3$, so the numbers are $9$ and $6$. Check: $9 + 6 = 15$ ✓ and $9 - 6 = 3$ ✓.

There is a shortcut too: take away the difference, $15 - 3 = 12$, and share what is left equally: $6$ each. So the smaller number is $6$ and the bigger is $6 + 3 = 9$ ([[olympiad-word-problems/sum-and-difference]]).
:::
:::

::: widget plot
f: 15 - x; x - 3
x: 0, 15
y: 0, 15
labels: bigger $+$ smaller $= 15$; bigger $-$ smaller $= 3$
points: 9,6
caption: Along the bottom is the bigger number, up the side the smaller one. The first line shows every pair that adds up to $15$; the second shows every pair whose difference is $3$. Only one point is on both lines: $(9, 6)$. Hover over each line and check some pairs.
:::

::: example Chickens and rabbits {#ex-chickens}
In a farmyard there are chickens and rabbits. Together they have $10$ heads and $28$ legs. How many of each are there?
::: solution
Every animal has one head, so chickens $+$ rabbits $= 10$. A chicken has $2$ legs and a rabbit $4$, so $2 \times \text{chickens} + 4 \times \text{rabbits} = 28$.

List the pairs for the first clue and count the legs:

| rabbits | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| chickens | $10$ | $9$ | $8$ | $7$ | $6$ | $5$ |
| legs | $20$ | $22$ | $24$ | $26$ | $28$ | $30$ |

Each extra rabbit (and one chicken fewer) adds $2$ legs. $28$ legs needs $4$ rabbits and $6$ chickens. Check: $6 \times 2 + 4 \times 4 = 12 + 16 = 28$ ✓.
:::
:::

::: quiz
Two numbers multiply to $24$ and add up to $11$. What is the smaller number?
- [ ] $2$
- [x] $3$
- [ ] $4$
::: solution
The pairs that multiply to $24$ are $1$ and $24$, $2$ and $12$, $3$ and $8$, $4$ and $6$. Their sums are $25$, $14$, $11$ and $10$. Only $3$ and $8$ add up to $11$, so the smaller number is $3$.
:::
:::

::: history Pheasants and rabbits
Puzzles with two unknowns are very old. The Chinese book *The Nine Chapters on the Mathematical Art*, put together about $2000$ years ago, has a whole chapter on problems with several unknowns, solved with counting rods laid out in a table. A later Chinese book, the *Sunzi Suanjing*, has a famous puzzle: pheasants and rabbits are in one cage, with $35$ heads and $94$ feet; how many of each are there? The answer is $23$ pheasants and $12$ rabbits. In China this kind of puzzle is still called "chickens and rabbits in one cage".
:::

::: note For parents and teachers
Encourage tables from the start: a table in order is the most useful tool in this lesson, and in many puzzles later on. Coins, building bricks and toy animals make good real-life versions. Expect children to stop after finding one answer, or to find answers at random and miss some; ask "How do you know you have found them all?" The idea of trying one value after another also leads to trial and improvement, and later to drawing graphs of two unknowns.
:::

## Where this leads {#sec-leads}

The pairs that fit one equation make a straight line on a graph, and two clues together give the point where two lines meet ([[sequences-and-graphs/solving-with-graphs]]). Listing possibilities carefully is the start of counting: see [[olympiad-counting-logic/ways-of-counting]]. And there is a famous quick method for the farmyard puzzle in [[olympiad-word-problems/chickens-and-rabbits]].

::: summary
- An equation with two unknowns, such as $a + b = 10$, usually has many **solution pairs**.
- Show the pairs in a table, going through the values of one unknown **in order**.
- Listing in order finds every pair and none twice; stop when the first unknown gets too big.
- Decide at the start whether swapped pairs count as different.
- A second clue picks out the pairs that fit both: list for the first clue, then test with the second.
- Sum and difference: take away the difference, halve what is left to get the smaller number.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-count-pairs level=1 check="10"}
$a$ and $b$ are whole numbers from $0$ upwards, and $a + b = 9$. How many solution pairs are there? (Count $a = 2$, $b = 7$ and $a = 7$, $b = 2$ as different.)
::: solution
$a$ can be $0, 1, 2, \ldots, 9$, and each time $b = 9 - a$ is a whole number from $0$ to $9$. That is $10$ pairs.
:::
:::

::: exercise {#exr-one-known level=1 check="7"}
$x + y = 20$ and $x = 13$. What is $y$?
::: solution
$13 + y = 20$, so $y = 20 - 13 = 7$.
:::
:::

::: exercise {#exr-sum-diff level=1 check="8"}
Two numbers add up to $12$ and their difference is $4$. What is the bigger number?
::: solution
Take away the difference: $12 - 4 = 8$. Share equally: $8 \div 2 = 4$ is the smaller number. The bigger is $4 + 4 = 8$. Check: $8 + 4 = 12$ ✓ and $8 - 4 = 4$ ✓.
:::
:::

::: exercise {#exr-area-36 level=2 check="5"}
How many different rectangles with whole-number sides (in cm) have an area of $36$ cm²? Count a rectangle and the same one turned round as one shape.
::: solution
List the widths in order and keep those that divide $36$ exactly: $1 \times 36$, $2 \times 18$, $3 \times 12$, $4 \times 9$, $6 \times 6$. Width $5$ does not divide $36$, and after $6$ the rectangles repeat turned round. So there are $5$ rectangles (one of them is a square).
:::
:::

::: exercise {#exr-coins level=2 check="4"}
In how many ways can you pay exactly $30$p using only $5$p and $10$p coins? (You may use just one kind of coin.)
::: solution
List the $10$p coins in order. Each time, the rest is paid in $5$p coins:

| $10$p coins | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| money left | $30$p | $20$p | $10$p | $0$p |
| $5$p coins | $6$ | $4$ | $2$ | $0$ |

$4$ tens would be $40$p, too much. So there are $4$ ways.
:::
:::

::: exercise {#exr-product-sum level=2 check="3"}
Two whole numbers multiply to $36$ and add up to $15$. What is the smaller number?
::: solution
The pairs that multiply to $36$ are $1, 36$; $2, 18$; $3, 12$; $4, 9$; $6, 6$. Their sums are $37, 20, 15, 13, 12$. Only $3$ and $12$ add up to $15$, so the smaller number is $3$.
:::
:::

::: exercise {#exr-farm level=2 check="5"}
A farmer has chickens and sheep: $12$ animals with $34$ legs altogether. How many sheep are there?
::: solution
If all $12$ were chickens, there would be $12 \times 2 = 24$ legs. There are $34 - 24 = 10$ legs more. Each sheep has $2$ more legs than a chicken, so there are $10 \div 2 = 5$ sheep (and $7$ chickens).

Check: $7 \times 2 + 5 \times 4 = 14 + 20 = 34$ ✓, and $7 + 5 = 12$ ✓.
:::
:::

::: exercise {#exr-2a3b level=3 check="6"}
$a$ and $b$ are whole numbers from $0$ upwards, and $2a + 3b = 30$. How many solution pairs are there?
::: hint
$2a$ is always even and $30$ is even. What does that tell you about $3b$, and so about $b$?
:::
::: solution
$2a$ is even and $30$ is even, so $3b = 30 - 2a$ is even too, which means $b$ must be even. List the even values of $b$:

| $b$ | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ |
|---|---|---|---|---|---|---|
| $3b$ | $0$ | $6$ | $12$ | $18$ | $24$ | $30$ |
| $a = (30 - 3b) \div 2$ | $15$ | $12$ | $9$ | $6$ | $3$ | $0$ |

$b = 12$ would make $3b = 36$, too big. So there are $6$ pairs.
:::
:::

::: exercise {#exr-times-three level=3 check="15"}
Two numbers add up to $20$, and one of them is $3$ times the other. What is the bigger number?
::: hint
Think of the smaller number as $1$ part. How many equal parts make $20$?
:::
::: solution
The smaller number is $1$ part and the bigger is $3$ parts, so together they are $4$ equal parts. $20 \div 4 = 5$, so the smaller number is $5$ and the bigger is $3 \times 5 = 15$.

Check: $5 + 15 = 20$ ✓ and $15 = 3 \times 5$ ✓.
:::
:::

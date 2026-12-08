Roll two dice and add the scores. Is a total of $7$ more likely than a total of $12$? Many board games depend on the answer. With one dice, every score from $1$ to $6$ is equally likely, and the probability of an event is found by counting ([[probability-and-statistics/probability-scale#def-equally]]). With two dice, the totals $2, 3, \dots, 12$ are **not** equally likely — and the only safe way to find their probabilities is to list every outcome of the two dice, without missing any or counting any twice.

In this lesson you will list outcomes systematically, organise them in two-way tables, and count them without listing at all with the product rule — which also tells you how many PIN codes, outfits or meals are possible.

## Listing outcomes systematically {#sec-listing}

::: definition Sample space {#def-sample-space}
The **sample space** of an experiment is the list (or set) of all its possible outcomes. For an experiment with several parts, each outcome records the result of every part, for example $(\text{H}, 4)$ for "heads on the coin, $4$ on the dice".
:::

The key word is **systematic**: list the outcomes in an order that makes it clear none is missing. A good method is to fix the first part and run through every possibility for the second, then move to the next possibility for the first part.

::: example A coin and a dice {#ex-coin-dice}
A fair coin is tossed and a fair dice is rolled. List the sample space, and find the probability of getting heads and an even number.
::: solution
Fix the coin first, then run through the dice:

$$
\begin{aligned}
&(\text{H},1),\ (\text{H},2),\ (\text{H},3),\ (\text{H},4),\ (\text{H},5),\ (\text{H},6),\\
&(\text{T},1),\ (\text{T},2),\ (\text{T},3),\ (\text{T},4),\ (\text{T},5),\ (\text{T},6).
\end{aligned}
$$

There are $12$ outcomes, all equally likely. Heads and an even number: $(\text{H},2)$, $(\text{H},4)$, $(\text{H},6)$, which is $3$ outcomes. So the probability is $\frac{3}{12} = \frac14$.
:::
:::

::: example Arranging three letters {#ex-arrange}
In how many different orders can the letters A, B and C be written? List them.
::: solution
Choose the first letter, then list the orders of the other two:

- starting with A: ABC, ACB;
- starting with B: BAC, BCA;
- starting with C: CAB, CBA.

There are $6$ orders. There are $3$ choices for the first letter, then $2$ for the second, then $1$ for the last: $3 \times 2 \times 1 = 6$.
:::
:::

::: warning Order matters when the objects are different
With two coins, "one head and one tail" is **two** outcomes, HT and TH, not one. It is tempting to list the outcomes as "two heads, two tails, one of each" — three outcomes — and give each probability $\frac13$. But these three are not equally likely. Imagine the coins are different colours, a red one and a blue one: then HT (red heads, blue tails) and TH (red tails, blue heads) are clearly different, and the four outcomes HH, HT, TH, TT are equally likely. So $P(\text{one of each}) = \frac24 = \frac12$.
:::

## Two-way tables {#sec-tables}

::: definition Two-way table {#def-two-way}
For an experiment with two parts, a **two-way table** (also called a **sample space diagram**) shows every outcome at once: the possibilities for the first part label the rows, those for the second part label the columns, and each cell is one outcome. A cell may show the pair itself or a number worked out from it, such as a total.
:::

If each part is fair and the two parts do not affect each other, every cell of the table is equally likely, so probabilities can be found by counting cells. Two dice rolled together, or a coin and a spinner, behave like this.

::: example The total of two dice {#ex-two-dice}
Two fair dice are rolled and the scores are added. Find $P(\text{total} = 7)$, $P(\text{total} \ge 10)$ and $P(\text{a double})$. Which total is most likely?
::: solution
Make a table with the first dice down the side and the second along the top; each cell holds the total.

| $+$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
| $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ |
| $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |

There are $6 \times 6 = 36$ equally likely cells.

A total of $7$ appears $6$ times (the diagonal from bottom left to top right), so $P(7) = \frac{6}{36} = \frac16$.

A total of $10$ or more: three $10$s, two $11$s and one $12$, so $6$ cells: $P(\text{total} \ge 10) = \frac{6}{36} = \frac16$.

A double is $(1,1), (2,2), \dots, (6,6)$, the other diagonal: $P(\text{double}) = \frac{6}{36} = \frac16$.

$7$ appears more often than any other total, so it is the most likely total. A total of $12$ appears only once: $P(12) = \frac{1}{36}$. So a total of $7$ is six times as likely as a total of $12$.
:::
:::

::: quiz
Two fair dice are rolled. What is the probability that the total is $8$?
- [ ] $\frac{1}{11}$
- [ ] $\frac{1}{6}$
- [x] $\frac{5}{36}$
- [ ] $\frac{4}{36}$
::: solution
In the table, $8$ appears at $(2,6), (3,5), (4,4), (5,3), (6,2)$: $5$ of the $36$ cells. The answer $\frac{1}{11}$ treats the $11$ totals $2, \dots, 12$ as equally likely, which they are not.
:::
:::

::: example A spinner and a dice {#ex-product-table}
A fair four-sided spinner numbered $1$ to $4$ is spun and a fair dice is rolled. The two numbers are multiplied. Find the probability that the product is even.
::: solution
| $\times$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $1$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| $2$ | $2$ | $4$ | $6$ | $8$ | $10$ | $12$ |
| $3$ | $3$ | $6$ | $9$ | $12$ | $15$ | $18$ |
| $4$ | $4$ | $8$ | $12$ | $16$ | $20$ | $24$ |

There are $4 \times 6 = 24$ cells. Count the odd products: $1, 3, 5$ in the first row and $3, 9, 15$ in the third row, $6$ in all. So $24 - 6 = 18$ products are even, and $P(\text{even}) = \frac{18}{24} = \frac34$.

A product is odd only when **both** numbers are odd, which explains why only the odd rows and odd columns give odd products.
:::
:::

::: widget chart
data: 0=6; 1=10; 2=8; 3=6; 4=4; 5=2
type: bar
xlabel: Difference between the two dice
ylabel: Number of outcomes out of 36
caption: For two dice, the difference "larger score minus smaller score" counted over all $36$ cells of the table. A difference of $1$ is the most likely, $P = \frac{10}{36}$; a difference of $5$ needs a $1$ and a $6$ and has $P = \frac{2}{36}$. The bars add up to $36$. Switch to the pie chart to see each difference as a fraction of all outcomes.
:::

## The product rule for counting {#sec-product}

The two-way table for two dice has $6$ rows and $6$ columns, so $6 \times 6 = 36$ cells. This is true in general, and it lets us count outcomes without listing them.

::: theorem The product rule {#thm-product}
If a first choice can be made in $m$ ways, and for each of these a second choice can be made in $n$ ways, then the two choices together can be made in $m \times n$ ways.
:::

::: proof
Make a two-way table with one row for each of the $m$ ways of making the first choice and one column for each of the $n$ ways of making the second. Every pair of choices is exactly one cell, and every cell is one pair of choices. A table with $m$ rows of $n$ cells has $m \times n$ cells.
:::

::: theorem The product rule for several choices {#thm-product-many}
If a sequence of $k$ choices can be made in $n_1$, $n_2$, …, $n_k$ ways respectively (the number of ways for each choice not depending on what was chosen before), then all the choices together can be made in $n_1 \times n_2 \times \dots \times n_k$ ways.
:::

::: proof
Treat the first two choices together as one choice: by [[#thm-product]], it can be made in $n_1 n_2$ ways. Combining this with the third choice, again by [[#thm-product]], gives $(n_1 n_2) \times n_3$ ways. Carrying on one choice at a time, after the $k$-th choice there are $n_1 n_2 \cdots n_k$ ways.
:::

::: example Choosing a meal {#ex-meal}
A café offers $3$ starters, $4$ main courses and $2$ desserts. How many different three-course meals can you choose? If you choose at random, what is the probability of getting the one meal you like best?
::: solution
By [[#thm-product-many]], there are $3 \times 4 \times 2 = 24$ different meals. Only one is your favourite, so the probability of getting it at random is $\frac{1}{24}$.
:::
:::

::: example PIN codes {#ex-pin}
A PIN code has $4$ digits, each from $0$ to $9$; digits may repeat.

(a) How many PIN codes are there?

(b) How many have four **different** digits?

(c) A thief guesses one PIN code at random. What is the probability it is right?
::: solution
(a) Each digit can be chosen in $10$ ways: $10 \times 10 \times 10 \times 10 = 10\,000$ codes.

(b) The first digit can be any of $10$, the second any of the $9$ others, the third any of the remaining $8$, the last any of $7$: $10 \times 9 \times 8 \times 7 = 5040$ codes.

(c) One of $10\,000$ equally likely codes is right: $P = \frac{1}{10\,000} = 0.0001$.
:::
:::

In (b) the **number** of ways for each choice stays the same ($9$ for the second digit, whatever the first was), even though **which** digits are available changes. That is all the product rule needs. The same reasoning counts arrangements: $4$ people can stand in a line in $4 \times 3 \times 2 \times 1 = 24$ ways, just as A, B, C had $3 \times 2 \times 1 = 6$ orders in [[#ex-arrange]].

::: warning Add or multiply?
Multiply when you make one choice **and then** another (a starter **and** a main course). Add when you make **one** choice from separate groups (a starter **or** a dessert, if you only have one course): $3 + 2 = 5$ ways. Asking "and then?" or "or?" tells you which to use.
:::

::: quiz
A password is one capital letter (A to Z) followed by two digits (0 to 9). How many passwords are possible?
- [ ] $46$
- [ ] $260$
- [x] $2600$
- [ ] $520$
::: solution
$26$ choices for the letter, then $10$ for each digit: $26 \times 10 \times 10 = 2600$. Adding ($26 + 10 + 10 = 46$) would count single choices, not combinations.
:::
:::

::: widget distribution
dist: binomial
params: n=3, p=0.5
caption: Three fair coins have $2 \times 2 \times 2 = 8$ equally likely outcomes: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT. The bars show the probability of $0, 1, 2, 3$ heads: $\frac18, \frac38, \frac38, \frac18$. Change $n$ to $4$ coins ($16$ outcomes) and see the middle bar grow. (You will study this distribution in [[statistical-inference/binomial-distribution]].)
:::

::: application How strong is a password?
Security experts use the product rule to measure passwords. A $4$-digit PIN has $10^4 = 10\,000$ possibilities; a password of $8$ characters, each chosen from $62$ letters and digits (a–z, A–Z, 0–9), has $62^8$, which is more than $200$ million million. A computer trying a billion passwords a second would need days to try them all — and adding one more character multiplies the time by $62$.
:::

::: history Counting dice throws
Gamblers have long known that some totals of dice come up more often than others. In the $1500$s the Italian doctor and mathematician Gerolamo Cardano wrote a book on games of chance in which he counts the outcomes of throws of two and three dice in exactly this way, treating each dice as distinct. Galileo, too, was asked why a total of $10$ with three dice turns up slightly more often than a total of $9$, and explained it by listing the $6 \times 6 \times 6 = 216$ outcomes.
:::

## Where this leads {#sec-leads}

Listing outcomes is the basis of all the probability you will meet. When the outcomes of two parts are not equally likely, tree diagrams take over from two-way tables in [[statistical-inference/conditional-probability]]. Counting arrangements and selections leads to the binomial coefficients of [[sequences-and-proof/binomial-expansion]], and to many clever counting puzzles in [[olympiad-combinatorics-1/permutations-and-combinations]].

::: summary
- The **sample space** is the list of all possible outcomes; list systematically (fix the first part, run through the second).
- For two parts, a **two-way table** shows every outcome as one cell.
- Outcomes like HT and TH are different; "one of each" counts both.
- The totals of two dice are not equally likely: $7$ has probability $\frac16$, $12$ only $\frac{1}{36}$.
- **Product rule**: $m$ ways and then $n$ ways give $m \times n$ ways; for several choices multiply them all.
- Multiply for "and then", add for "or".
:::

## Exercises {#sec-exercises}

::: exercise {#exr-two-coins level=1 check="1/2"}
Two fair coins are tossed. List the sample space, and find the probability of getting one head and one tail.
::: solution
The outcomes are HH, HT, TH, TT, all equally likely. One head and one tail: HT and TH, so $P = \frac24 = \frac12$.
:::
:::

::: exercise {#exr-outfits level=1 check="15"}
Leo has $5$ shirts and $3$ pairs of trousers. How many different outfits of one shirt and one pair of trousers can he make?
::: solution
By the product rule, $5 \times 3 = 15$ outfits.
:::
:::

::: exercise {#exr-double-six level=1 check="1/36"}
Two fair dice are rolled. What is the probability that both show $6$?
::: solution
Only one of the $36$ cells of the table is $(6, 6)$, so $P = \frac{1}{36}$.
:::
:::

::: exercise {#exr-product-12 level=2 check="5/24"}
For the spinner and dice of [[#ex-product-table]], find the probability that the product is greater than $12$.
::: solution
From the table, the products greater than $12$ are $15$ and $18$ (row $3$) and $16$, $20$, $24$ (row $4$): $5$ cells out of $24$. $P = \frac{5}{24}$.
:::
:::

::: exercise {#exr-plates level=2 check="676000"}
A code is made of $2$ letters (A to Z) followed by $3$ digits (0 to 9); letters and digits may repeat. How many codes are possible?
::: solution
$26 \times 26 \times 10 \times 10 \times 10 = 676 \times 1000 = 676\,000$.
:::
:::

::: exercise {#exr-at-most-one level=2 check="4/9"}
Two fair dice are rolled. Find the probability that the two scores differ by at most $1$.
::: solution
Difference $0$ (a double): $6$ cells. Difference $1$: $(1,2), (2,3), (3,4), (4,5), (5,6)$ and the same pairs the other way round, $10$ cells. In total $16$ of $36$ cells, so $P = \frac{16}{36} = \frac49$.
:::
:::

::: exercise {#exr-different-digits level=3 check="60"}
How many three-digit numbers can be made from the digits $1, 2, 3, 4, 5$ if no digit may be used twice?
::: solution
Without repeats: $5$ choices for the hundreds digit, then $4$ for the tens, then $3$ for the units: $5 \times 4 \times 3 = 60$.

(If digits could repeat, there would be $5 \times 5 \times 5 = 125$ numbers.)
:::
:::

::: exercise {#exr-three-coins level=3 check="3/8"}
Three fair coins are tossed. Find the probability of exactly two heads. Mo says: "There can be $0$, $1$, $2$ or $3$ heads, so the probability of two heads is $\frac14$." Explain Mo's mistake.
::: hint
List all the outcomes, treating the coins as first, second and third.
:::
::: solution
By the product rule there are $2 \times 2 \times 2 = 8$ equally likely outcomes: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT. Exactly two heads: HHT, HTH, THH, so $P = \frac38$.

Mo listed the **numbers** of heads, but these are not equally likely: $0$ heads happens in only $1$ way (TTT), while $2$ heads happens in $3$ ways. Counting only works with equally likely outcomes.
:::
:::

::: exercise {#exr-sevens level=3}
Explain, using the two-way table, why exactly one cell in each row of the two-dice table has total $7$, and deduce $P(\text{total} = 7) = \frac16$ without counting the cells one by one.
::: solution
In the row where the first dice shows $a$ (with $1 \le a \le 6$), the total is $7$ exactly when the second dice shows $7 - a$. Since $a$ is between $1$ and $6$, so is $7 - a$, and it is one definite value: exactly one cell in the row. With $6$ rows, there are $6$ cells with total $7$ out of $36$, so $P = \frac{6}{36} = \frac16$. (For any other total some rows have no such cell: for a total of $12$ only the row $a = 6$ works.)
:::
:::

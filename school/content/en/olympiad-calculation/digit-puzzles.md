Someone did a sum on a piece of paper and then spilt juice on it. Two digits have been washed away:

$$
\begin{array}{rcc} & 4 & \square \\ + & \square & 7 \\ \hline & 9 & 2 \end{array}
$$

Can you find the lost digits? You do not need to guess. Each column of a sum leaves clues, and if we follow the clues in the right order, the digits have nowhere to hide. In this lesson we become digit detectives: we solve missing-digit sums and **letter puzzles**, where every letter stands for a secret digit.

## Missing digits in a sum {#sec-missing}

::: definition Missing-digit puzzle {#def-missing-digit}
A **missing-digit puzzle** is a written calculation in columns where some digits are hidden by boxes. Each box holds one digit from $0$ to $9$. The leading (first) digit of a number is never $0$.
:::

The best place to start is usually the **ones column**, because nothing is carried into it. Then move left one column at a time, remembering the carries.

::: theorem The carry is small {#thm-carry}
When you add two numbers, the carry from one column to the next is always $0$ or $1$.
:::

::: proof
In one column we add two digits and perhaps a carry. The biggest we can get is $9 + 9 + 1 = 19$. That is less than $20$, so at most one ten moves to the next column. The carry is $1$ or nothing.
:::

::: example The spilt juice {#ex-juice}
Find the missing digits in the sum above: $4\square + \square 7 = 92$.
::: solution
**Ones column.** The top box plus $7$ ends in $2$. The only digit that works is $5$, because $5 + 7 = 12$. Write $2$ and carry $1$.

**Tens column.** $4 + \square + 1 = 9$ (the $1$ is the carry). So $\square = 4$.

The sum is $45 + 47 = 92$. Check by adding: yes.
:::
:::

::: widget placevalue
number: 45
places: 3
caption: Here is 45. Add 47 by pressing + on the tens 4 times and on the ones 7 times. Watch the ones: when they pass 9, ten ones become one ten. That is the carry. Do you reach 92?
:::

Subtraction puzzles work the same way, but instead of carrying we may need to **exchange** (borrow) a ten.

::: example A subtraction with two boxes {#ex-subtract}
Find the missing digits: $8\square 2 - 34\square = 475$.
$$
\begin{array}{rccc} & 8 & \square & 2 \\ - & 3 & 4 & \square \\ \hline & 4 & 7 & 5 \end{array}
$$
::: solution
**Ones column.** $2 - \square$ should end in $5$. No digit does that unless we exchange: $12 - \square = 5$, so $\square = 7$. We borrowed $1$ ten from the tens column.

**Tens column.** The top digit has lost $1$. Now $(\square - 1) - 4$ should end in $7$. That needs an exchange again: $(\square - 1) + 10 - 4 = 7$, so $\square - 1 = 1$ and $\square = 2$.

**Hundreds column.** $8$ has lost $1$: $7 - 3 = 4$. That matches.

The calculation is $822 - 347 = 475$. Check: $475 + 347 = 822$.
:::
:::

::: warning Do not forget the carry
In [[#ex-juice]] some people write $4 + \square = 9$ and get $\square = 5$, which makes $45 + 57 = 102$. The $1$ carried from the ones column was forgotten. After every column, ask: "Did this column make a carry (or need an exchange)?" and write it down small.
:::

::: quiz
Find the missing digit: $3\square + 46 = 81$.
- [ ] $3$
- [x] $5$
- [ ] $4$
::: solution
Ones: $\square + 6$ ends in $1$, so $\square + 6 = 11$ and $\square = 5$, carry $1$. Tens: $3 + 4 + 1 = 8$. It matches: $35 + 46 = 81$.
:::
:::

## Letter puzzles {#sec-letters}

::: definition Letter puzzle (cryptarithm) {#def-cryptarithm}
In a **letter puzzle**, or **cryptarithm**, each letter stands for a digit. The same letter always means the same digit, and different letters mean different digits. A number never starts with $0$.
:::

When we write $AB$, we mean a two-digit number with tens digit $A$ and ones digit $B$, **not** $A \times B$. Place value tells us its size.

::: theorem Place value of letters {#thm-place-letters}
The two-digit number $AB$ is worth $10 \times A + B$. So a number and its **reverse** add up to a multiple of $11$:
$$
AB + BA = 11 \times (A + B).
$$
:::

::: proof
$AB$ is $A$ tens and $B$ ones; $BA$ is $B$ tens and $A$ ones. Together that is $A + B$ tens and $A + B$ ones. Each ten and one together make $11$, so the total is $A + B$ lots of $11$. For example $47 + 74 = 121 = 11 \times 11$, and $4 + 7 = 11$.
:::

::: example A number and its reverse {#ex-reverse}
$AB + BA = 132$, and $A$ is $2$ more than $B$. Find $AB$.
::: solution
By [[#thm-place-letters]], $11 \times (A + B) = 132$, so $A + B = 132 \div 11 = 12$.

Two digits that add to $12$ and differ by $2$: they are $7$ and $5$. Since $A$ is bigger, $A = 7$ and $B = 5$.

So $AB = 75$. Check: $75 + 57 = 132$.
:::
:::

::: example One digit added {#ex-ab-b}
Solve $AB + B = BA$.
$$
\begin{array}{rcc} & A & B \\ + & & B \\ \hline & B & A \end{array}
$$
::: solution
Adding a one-digit number changes the tens digit by at most $1$ (the carry). The tens digit changes from $A$ to $B$, so $B = A + 1$ and there **must** be a carry.

Ones column: $B + B$ must end in $A$ and make a carry, so $B + B = 10 + A$. Put $B = A + 1$: $2A + 2 = 10 + A$, so $A = 8$ and $B = 9$.

Check: $89 + 9 = 98$. Yes!
:::
:::

::: remark The first digit of a longer answer
If two numbers with the same number of digits add up to a number with one **more** digit, the new first digit is $1$. For example two two-digit numbers make at most $99 + 99 = 198$, so a three-digit answer starts with $1$. This is often the first clue in a letter puzzle.
:::

::: quiz
$AB + BA = 99$. What is $A + B$?
- [x] $9$
- [ ] $11$
- [ ] $18$
::: solution
$AB + BA = 11 \times (A + B) = 99$, so $A + B = 99 \div 11 = 9$. For example $27 + 72 = 99$ and $54 + 45 = 99$.
:::
:::

## Missing digits in a product {#sec-product}

In multiplication puzzles the ones column is again the place to start: the ones digit of a product depends only on the ones digits being multiplied.

::: example Find every answer {#ex-two-answers}
Find all ways to fill the boxes: $4\square \times 6 = 2\square 2$.
::: solution
**Ones column.** $\square \times 6$ ends in $2$. Go through the six times table: $6, 12, 18, 24, 30, 36, 42, 48, 54$. Those ending in $2$ are $12 = 2 \times 6$ and $42 = 7 \times 6$. So the first box is $2$ or $7$.

Try both: $42 \times 6 = 252$ and $47 \times 6 = 282$. Both have the form $2\square 2$!

So there are **two** answers: $42 \times 6 = 252$ and $47 \times 6 = 282$.
:::
:::

::: warning Look for every answer
Once a puzzle solver finds one answer, it is tempting to stop. But some puzzles have more than one, as [[#ex-two-answers]] shows. Go through every possible digit for each box, not just the first one that works.
:::

::: example A reversing puzzle {#ex-reverse-4}
Find the four-digit number $ABCD$ with $ABCD \times 4 = DCBA$.
::: solution
**First digit.** $ABCD \times 4$ still has four digits, so $ABCD$ is less than $2500$, and $A$ is $1$ or $2$.

**Ones column.** $A$ is the ones digit of $4 \times D$, and four times anything is even. So $A = 2$.

**$D$.** $4 \times D$ ends in $2$: $D = 3$ ($12$) or $D = 8$ ($32$). But $DCBA$ is at least $4 \times 2000 = 8000$, so $D = 8$. The ones column makes $32$: carry $3$.

**$B$.** The answer starts with $8 = 4 \times 2$, so nothing may be carried into the thousands column. That means $4 \times B$ (plus its carry) is less than $10$, so $B$ is $0$, $1$ or $2$.

**Tens column.** $4 \times C + 3$ must end in $B$. Since $4 \times C$ is even, $4 \times C + 3$ is odd, so $B$ is odd: $B = 1$. Then $4 \times C + 3$ ends in $1$, so $4 \times C$ ends in $8$: $C = 2$ or $C = 7$.

**Hundreds column.** $4 \times B + \text{carry} = 4 + \text{carry}$ must be $C$. With $C = 7$: $4 \times 7 + 3 = 31$ gives carry $3$, and $4 + 3 = 7$. It works! ($C = 2$ fails: $4 \times 2 + 3 = 11$ gives carry $1$, and $4 + 1 = 5$, not $2$.)

So $ABCD = 2178$, and $2178 \times 4 = 8712$.
:::
:::

::: history SEND + MORE = MONEY
Letter puzzles became popular through the English puzzle writer Henry Dudeney. In 1924 he published the most famous one of all: $\text{SEND} + \text{MORE} = \text{MONEY}$. Its only answer is $9567 + 1085 = 10652$. Notice that $M = 1$, just as the remark about longer answers predicts.
:::

::: note For parents and teachers
Make your own puzzles: do a real sum, then cover some digits with small sticky notes and swap with the child. Insist on starting at the ones column and writing carries down; most errors are forgotten carries or exchanges. Ask the child to check every answer by doing the whole calculation. Letter puzzles are the first taste of algebra: $AB = 10 \times A + B$ is how [[olympiad-number-theory-1/digits-and-bases]] studies digits.
:::

## Where this leads

Writing $AB$ as $10 \times A + B$ turns a puzzle into an equation, and that is a big idea. You will use it in [[olympiad-number-theory-1/digits-and-bases]] and to prove divisibility rules in [[factors-and-primes/divisibility]]. Puzzles where numbers must fit together also return in the next chapter, [[olympiad-calculation/magic-squares]].

::: summary
- Start at the **ones column**, then move left, writing every carry or exchange.
- When adding two numbers, a carry is always $0$ or $1$.
- In a **letter puzzle** the same letter is the same digit, different letters are different digits, and no number starts with $0$.
- $AB$ means $10 \times A + B$, and $AB + BA = 11 \times (A + B)$.
- If the answer has one more digit than the numbers added, its first digit is $1$.
- Look for **every** answer, and check each one by doing the calculation.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-plus level=1 check="5"}
Find the missing digit: $3\square + 46 = 81$.
::: solution
Ones: $\square + 6$ ends in $1$, so $\square + 6 = 11$ and $\square = 5$ with a carry. Tens: $3 + 4 + 1 = 8$. Check: $35 + 46 = 81$.
:::
:::

::: exercise {#exr-minus level=1 check="67"}
Fill both boxes: $\square 7 - 2\square = 38$. What is the top number?
::: solution
Ones: $7 - \square$ should end in $8$. We must exchange: $17 - \square = 8$, so the second box is $9$.

Tens: the top digit has lost $1$, and $(\square - 1) - 2 = 3$, so the first box is $6$.

The top number is $67$. Check: $67 - 29 = 38$.
:::
:::

::: exercise {#exr-reverse-143 level=2 check="85"}
$AB + BA = 143$ and $A - B = 3$. What is the number $AB$?
::: solution
$11 \times (A + B) = 143$, so $A + B = 13$. Two digits with sum $13$ and difference $3$: $A = 8$, $B = 5$. So $AB = 85$. Check: $85 + 58 = 143$.
:::
:::

::: exercise {#exr-aaa level=2 check="3"}
$A + AA + AAA = 369$. Which digit is $A$?
::: solution
$AA = 11 \times A$ and $AAA = 111 \times A$. So the left side is $(1 + 11 + 111) \times A = 123 \times A$. Then $A = 369 \div 123 = 3$. Check: $3 + 33 + 333 = 369$.
:::
:::

::: exercise {#exr-times-3 level=2 check="132"}
Fill the boxes: $4\square \times 3 = 1\square 2$. What is the product?
::: solution
Ones: $\square \times 3$ ends in $2$. In the three times table only $12 = 4 \times 3$ ends in $2$. So the first box is $4$, and $44 \times 3 = 132$. The product is $132$ (the second box is $3$). Only one digit works, so this answer is the only one.
:::
:::

::: exercise {#exr-difference level=3 check="83"}
$AB - BA = 45$ and $A + B = 11$. What is $AB$?
::: hint
Show that $AB - BA = 9 \times (A - B)$.
:::
::: solution
$AB - BA = (10A + B) - (10B + A) = 9A - 9B = 9 \times (A - B)$. So $9 \times (A - B) = 45$ and $A - B = 5$.

With $A + B = 11$: $A = 8$, $B = 3$. Check: $83 - 38 = 45$. The idea is to turn the letters into place value.
:::
:::

::: exercise {#exr-cdc level=3 check="121"}
In $AB + BA = CDC$, different letters are different digits. What is the three-digit number $CDC$?
::: hint
$CDC$ is a multiple of $11$, and it starts and ends with the same digit.
:::
::: solution
$AB + BA = 11 \times (A + B)$, and $A + B$ is at most $9 + 8 = 17$. For a three-digit answer the product must be at least $100$, so $A + B$ is between $10$ and $17$. The candidates are $110, 121, 132, 143, 154, 165, 176, 187$.

Only $121$ starts and ends with the same digit. So $CDC = 121$, with $A + B = 11$, for example $38 + 83 = 121$ or $47 + 74 = 121$.
:::
:::

::: exercise {#exr-biggest level=3 check="1173"}
Put the digits $1, 2, 3, 4, 5, 6$ in the boxes, each once, to make the sum $\square\square\square + \square\square\square$ as large as possible. What is the largest sum?
::: hint
A digit in the hundreds column is worth $100$ times as much as in the ones column.
:::
::: solution
The two hundreds digits count $100$ times each, the tens digits $10$ times, the ones digits once. So the biggest digits go to the hundreds: $6$ and $5$; then $4$ and $3$ to the tens; $2$ and $1$ to the ones.

For example $642 + 531 = 1173$. Any arrangement with the same digits in each column gives the same total: $1100 + 70 + 3 = 1173$.
:::
:::

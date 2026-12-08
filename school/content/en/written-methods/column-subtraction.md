A shop has $532$ apples. It sells $178$ of them. How many apples are left? We need $532 - 178$. Just like adding, we can subtract big numbers by writing them in columns and working one column at a time. But there is a new problem: in the ones column we must take $8$ away from $2$. In this lesson we learn what to do about that.

## Subtracting in columns {#sec-columns}

::: definition Column subtraction {#def-column-subtraction}
In **column subtraction** we write the larger number on top and the number we take away underneath, with ones under ones, tens under tens and hundreds under hundreds. Then we subtract each column, starting with the **ones** on the right, always taking the bottom digit away from the top digit.
:::

::: example No exchanging {#ex-no-exchange}
Work out $586 - 243$.
::: solution
$$
\begin{array}{cccc}
 & 5 & 8 & 6 \\
- & 2 & 4 & 3 \\
\hline
 & 3 & 4 & 3
\end{array}
$$

Ones: $6 - 3 = 3$. Tens: $8 - 4 = 4$. Hundreds: $5 - 2 = 3$.

So $586 - 243 = 343$.
:::
:::

## Exchanging {#sec-exchanging}

In $532 - 178$ the ones column asks for $2 - 8$. We cannot take $8$ ones away from $2$ ones. But the number $532$ has more ones hidden inside its tens!

::: definition Exchanging {#def-exchange}
**Exchanging** (also called **borrowing** or **decomposition**) means taking $1$ from a column and changing it into $10$ of the next column to the right: $1$ ten becomes $10$ ones, or $1$ hundred becomes $10$ tens. We exchange when a top digit is too small to take the bottom digit away.
:::

::: theorem Exchanging does not change the number {#thm-exchange}
After exchanging, the top number looks different but has the same value. For example
$$
532 = 5 \text{ hundreds} + 3 \text{ tens} + 2 \text{ ones} = 5 \text{ hundreds} + 2 \text{ tens} + 12 \text{ ones}.
$$
:::

::: proof
Picture $532$ as place-value blocks: $5$ hundred flats, $3$ ten rods and $2$ small cubes. Take one ten rod and break it into $10$ small cubes. Now there are $2$ ten rods and $2 + 10 = 12$ cubes. No blocks were added or thrown away, so the total is still $532$. Only the way the blocks are sorted has changed.
:::

::: widget placevalue
number: 532
places: 3
regroup: true
caption: This is 532. Use the exchange button to break 1 ten into 10 ones: now there are 2 tens and 12 ones, and the number is still 532. Now take away 8 ones. Then exchange 1 hundred for 10 tens and take away 7 tens and 1 hundred. What is left?
:::

::: example Exchanging twice {#ex-532}
The shop has $532$ apples and sells $178$. How many are left?
::: solution
**Ones:** $2 - 8$ cannot be done. Exchange $1$ ten for $10$ ones: the $3$ tens become $2$ tens, and the $2$ ones become $12$ ones. Now $12 - 8 = 4$.

**Tens:** $2 - 7$ cannot be done. Exchange $1$ hundred for $10$ tens: the $5$ hundreds become $4$ hundreds, and the $2$ tens become $12$ tens. Now $12 - 7 = 5$.

**Hundreds:** $4 - 1 = 3$.

In writing, we cross out each digit that changes and write what that column holds now, small, above it:

$$
\begin{array}{cccc}
 & \overset{4}{\cancel{5}} & \overset{12}{\cancel{3}} & \overset{12}{\cancel{2}} \\
- & 1 & 7 & 8 \\
\hline
 & 3 & 5 & 4
\end{array}
$$

There are $354$ apples left.
:::
:::

::: warning Do not take the smaller digit from the bigger one
In $532 - 178$ it is tempting to say "$2 - 8$ is hard, so do $8 - 2 = 6$". Doing that in every column gives $446$, which is wrong. The bottom number is always taken away from the top number. When the top digit is too small, **exchange**; never swap the digits round.
:::

::: quiz
In $63 - 27$ we exchange in the ones column. What does $63$ become?
- [ ] $6$ tens and $13$ ones
- [x] $5$ tens and $13$ ones
- [ ] $5$ tens and $3$ ones
::: solution
One of the $6$ tens is changed into $10$ ones, so there are $5$ tens and $3 + 10 = 13$ ones. Then $13 - 7 = 6$ and $5 - 2 = 3$, so $63 - 27 = 36$.
:::
:::

## Exchanging across a zero {#sec-zero}

Sometimes the column next door is empty: it has a $0$. Then we have to go one more column to the left.

::: example A zero in the tens {#ex-403}
Work out $403 - 167$.
::: solution
**Ones:** $3 - 7$ cannot be done, so we need a ten. But there are $0$ tens! So first exchange $1$ hundred for $10$ tens: $4$ hundreds become $3$ hundreds and $0$ tens become $10$ tens. Now exchange $1$ of those tens for $10$ ones: $10$ tens become $9$ tens and $3$ ones become $13$ ones.

The top number is now $3$ hundreds, $9$ tens and $13$ ones, which is still $300 + 90 + 13 = 403$.

$$
\begin{array}{cccc}
 & \overset{3}{\cancel{4}} & \overset{9}{\cancel{0}} & \overset{13}{\cancel{3}} \\
- & 1 & 6 & 7 \\
\hline
 & 2 & 3 & 6
\end{array}
$$

Ones: $13 - 7 = 6$. Tens: $9 - 6 = 3$. Hundreds: $3 - 1 = 2$.

So $403 - 167 = 236$.
:::
:::

::: example Change from £10 {#ex-change}
Ayesha buys a game for £3.65 and pays with a £10 note. How much change does she get?
::: solution
In pence: £10 is $1000$p and £3.65 is $365$p. Work out $1000 - 365$.

There are no ones, no tens and no hundreds to exchange, so we exchange all the way from the thousands: $1000$ becomes $9$ hundreds, $9$ tens and $10$ ones.

$$
\begin{array}{ccccc}
 & \cancel{1} & \overset{9}{\cancel{0}} & \overset{9}{\cancel{0}} & \overset{10}{\cancel{0}} \\
- & & 3 & 6 & 5 \\
\hline
 & & 6 & 3 & 5
\end{array}
$$

Ones: $10 - 5 = 5$. Tens: $9 - 6 = 3$. Hundreds: $9 - 3 = 6$.

Her change is $635$p, which is £6.35.
:::
:::

## Checking with addition {#sec-checking}

::: theorem Addition undoes subtraction {#thm-inverse}
If $a - b = c$, then $c + b = a$. So you can check a subtraction by adding the answer to the number you took away. You should get back the number you started with.
:::

::: proof
Start with $a$ apples and take $b$ of them away. There are $c$ apples left. Now put the $b$ apples back: you have all $a$ apples again. So $c + b = a$.
:::

::: example Check a subtraction {#ex-check}
Check that $532 - 178 = 354$.
::: solution
Add the answer and the number taken away: $354 + 178$.

Ones: $4 + 8 = 12$, write $2$, carry $1$. Tens: $5 + 7 + 1 = 13$, write $3$, carry $1$. Hundreds: $3 + 1 + 1 = 5$.

We get $532$, the number we started with, so the subtraction is right.
:::
:::

::: remark Columns or counting up?
Columns are not always the best way. For $2001 - 1998$ there is a lot of exchanging across zeros, but counting up from $1998$ gives $2 + 1 = 3$ at once (see [[written-methods/mental-strategies#ex-count-up]]). Look at the numbers before you choose a method.
:::

::: quiz
Kai works out $700 - 245$ and gets $455$. Which check is right?
- [x] $455 + 245 = 700$, so Kai is right
- [ ] $700 + 245 = 945$, so Kai is wrong
- [ ] $455 - 245 = 210$, so Kai is wrong
::: solution
To check a subtraction, add the answer to the number that was taken away: $455 + 245 = 700$. That is the starting number, so $700 - 245 = 455$ is correct.
:::
:::

::: history Two ways to subtract
The method in this lesson, exchanging, is also called **decomposition**, because we break up (decompose) a ten into ones. In the past many schools taught a different written method called **equal addition**: instead of breaking up a ten from the top number, you add $10$ to the top digit and add $1$ ten to the bottom number as well ("borrow and pay back"). Adding the same amount to both numbers does not change the difference, so both methods give the same answers.
:::

::: note For parents and teachers
Exchanging is the written record of breaking a ten into ones; do it with real blocks or coins (swap a 10p coin for ten 1p coins) before using the written method. The classic mistakes are taking the smaller digit from the larger one in each column, forgetting to reduce the digit exchanged from, and getting lost when the next column is a zero. Ask the child to check every answer by adding; this makes subtraction and addition reinforce each other. If a subtraction has numbers that are close together, praise the child for counting up instead.
:::

## Where this leads {#sec-leads}

Exchanging comes back in [[written-methods/short-division]], where leftover hundreds are exchanged for tens. Subtracting decimals in columns is in [[decimals-and-percentages/calculating-with-decimals]], and subtraction below zero is in [[place-value/negative-numbers]].

::: summary
- Write the larger number on top, line up the ones, and subtract from right to left.
- Always take the bottom digit away from the top digit.
- If the top digit is too small, **exchange**: change $1$ from the next column into $10$.
- Exchanging does not change the number: $532 = 5$ hundreds $+ 2$ tens $+ 12$ ones.
- If the next column holds $0$, exchange from further left first.
- Check by adding: if $a - b = c$, then $c + b = a$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-simple level=1 check="533"}
Work out $875 - 342$.
::: solution
Ones: $5 - 2 = 3$. Tens: $7 - 4 = 3$. Hundreds: $8 - 3 = 5$. So the answer is $533$.
:::
:::

::: exercise {#exr-two-digit level=1 check="37"}
Work out $64 - 27$ in columns.
::: solution
Ones: $4 - 7$ cannot be done. Exchange $1$ ten: $5$ tens and $14$ ones. $14 - 7 = 7$. Tens: $5 - 2 = 3$. So $64 - 27 = 37$.

Check: $37 + 27 = 64$. ✓
:::
:::

::: exercise {#exr-one-exchange level=1 check="316"}
Work out $452 - 136$.
::: solution
Ones: $2 - 6$ cannot be done. Exchange $1$ ten: $4$ tens and $12$ ones. $12 - 6 = 6$. Tens: $4 - 3 = 1$. Hundreds: $4 - 1 = 3$. So the answer is $316$.
:::
:::

::: exercise {#exr-two-exchanges level=2 check="273"}
Work out $731 - 458$.
::: solution
Ones: $1 - 8$ cannot be done. Exchange a ten: $2$ tens and $11$ ones. $11 - 8 = 3$.

Tens: $2 - 5$ cannot be done. Exchange a hundred: $6$ hundreds and $12$ tens. $12 - 5 = 7$.

Hundreds: $6 - 4 = 2$. So the answer is $273$.

Check: $273 + 458 = 731$. ✓
:::
:::

::: exercise {#exr-zeros level=2 check="353"}
Work out $600 - 247$.
::: solution
There are no ones or tens, so exchange from the hundreds: $600$ becomes $5$ hundreds, $9$ tens and $10$ ones.

Ones: $10 - 7 = 3$. Tens: $9 - 4 = 5$. Hundreds: $5 - 2 = 3$. So the answer is $353$.
:::
:::

::: exercise {#exr-four-digit level=2 check="3127"}
Work out $5003 - 1876$.
::: solution
Ones: $3 - 6$ cannot be done, and the tens and hundreds are $0$. Exchange from the thousands: $5003$ becomes $4$ thousands, $9$ hundreds, $9$ tens and $13$ ones.

Ones: $13 - 6 = 7$. Tens: $9 - 7 = 2$. Hundreds: $9 - 8 = 1$. Thousands: $4 - 1 = 3$. So the answer is $3127$.

Check: $3127 + 1876 = 5003$. ✓
:::
:::

::: exercise {#exr-make-5000 level=3 check="2154"}
What number must be added to $2846$ to make $5000$?
::: hint
"What must be added" is a subtraction in disguise.
:::
::: solution
We need $5000 - 2846$. Exchange from the thousands: $5000$ becomes $4$ thousands, $9$ hundreds, $9$ tens and $10$ ones.

Ones: $10 - 6 = 4$. Tens: $9 - 4 = 5$. Hundreds: $9 - 8 = 1$. Thousands: $4 - 2 = 2$. So the answer is $2154$.

Check: $2846 + 2154 = 5000$. ✓
:::
:::

::: exercise {#exr-start-number level=3 check="743"}
Mo thinks of a number and takes away $287$. The answer is $456$. What was Mo's number?
::: hint
Use [[#thm-inverse]]: addition undoes subtraction.
:::
::: solution
If Mo's number minus $287$ is $456$, then $456 + 287$ is Mo's number.

Ones: $6 + 7 = 13$, write $3$, carry $1$. Tens: $5 + 8 + 1 = 14$, write $4$, carry $1$. Hundreds: $4 + 2 + 1 = 7$. Mo's number is $743$.

Check: $743 - 287 = 456$. ✓
:::
:::

::: exercise {#exr-reverse level=3 check="693"}
Take the number $952$, reverse its digits to get $259$, and work out $952 - 259$.
::: hint
You will need to exchange in the ones column and in the tens column.
:::
::: solution
Ones: $2 - 9$ cannot be done. Exchange a ten: $4$ tens and $12$ ones. $12 - 9 = 3$.

Tens: $4 - 5$ cannot be done. Exchange a hundred: $8$ hundreds and $14$ tens. $14 - 5 = 9$.

Hundreds: $8 - 2 = 6$. So $952 - 259 = 693$.

A surprise to explore: try other three-digit numbers whose first digit is bigger than the last. The answer is always in the $99$ times table ($693 = 7 \times 99$).
:::
:::

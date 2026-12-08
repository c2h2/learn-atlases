Today is Monday. What day of the week will it be in $100$ days?

You could count on a calendar, day by day, for $100$ days. But the days of the week repeat every $7$ days: after $7$ days it is Monday again, after $14$ days Monday again, and so on. So all we really need to know is how many days are **left over** after the full weeks. That leftover is a **remainder**, and in this lesson we use remainders to predict anything that repeats: days of the week, patterns of beads, and even the last digit of enormous numbers.

## Remainders {#sec-remainders}

::: definition Remainder {#def-remainder}
When we share a number into equal groups, the **remainder** is what is left over that cannot make another full group. We write
$$
23 \div 7 = 3 \text{ r } 2, \qquad \text{because } 23 = 3 \times 7 + 2.
$$
Here $3$ is the **quotient** (how many full groups) and $2$ is the remainder.
:::

::: widget array
mode: divide
total: 23
group: 7
caption: 23 counters are put into groups of 7. How many full groups? How many are left over? Change the number of counters to 28, then 29, then 30. Watch the remainder go 0, 1, 2 …
:::

::: theorem The remainder is smaller than the divisor {#thm-smaller}
When dividing by a number $d$, the remainder is always one of $0, 1, 2, \dots, d - 1$. So dividing by $7$ gives only $7$ possible remainders: $0$ to $6$.
:::

::: proof
If $7$ or more counters were left over, we could make one more full group of $7$. So whatever is left over at the end is fewer than $7$.
:::

::: example 100 days from Monday {#ex-100-days}
Today is Monday. What day will it be in $100$ days?
::: solution
$100 \div 7 = 14 \text{ r } 2$, because $14 \times 7 = 98$ and $100 - 98 = 2$.

After $98$ days ($14$ full weeks) it is Monday again. Then $2$ more days: Tuesday, Wednesday.

In $100$ days it will be **Wednesday**.
:::
:::

::: widget modular
n: 7
mode: clock
caption: A clock with 7 hours: one for each day of the week, with 0 for Monday. Start at 0 and go round 100 steps. Since 98 steps are 14 whole turns, you end 2 steps past 0. Try other numbers of days.
:::

::: quiz
What is the remainder when $47$ is divided by $6$?
- [ ] $7$
- [x] $5$
- [ ] $1$
::: solution
$6 \times 7 = 42$ and $47 - 42 = 5$. So $47 \div 6 = 7 \text{ r } 5$. The answer $7$ is the quotient, not the remainder. A remainder of $7$ is impossible anyway: it is bigger than $6$.
:::
:::

## Repeating patterns {#sec-cycles}

::: definition Cycle {#def-cycle}
A pattern that repeats the same block again and again has a **cycle**. The number of items in the block is the **length of the cycle**. The days of the week have a cycle of length $7$.
:::

::: theorem Finding a place in a cycle {#thm-cycle}
In a pattern with a cycle of length $k$, to find the item in place $n$, divide $n$ by $k$. If the remainder is $r$, the item is the same as item $r$ of the block. If the remainder is $0$, it is the **last** item of the block.
:::

::: proof
Each full block uses up $k$ places. After the full blocks we start a new block from its beginning, and the remainder tells us how far into that new block we go. A remainder of $0$ means place $n$ is exactly the end of a full block, so it is the block's last item.
:::

::: example A bead necklace {#ex-beads}
Beads are threaded in the order red, red, blue, yellow, red, red, blue, yellow, … What colour is the 50th bead? How many red beads are in the first $50$?
::: solution
The block is red, red, blue, yellow: cycle length $4$.

$50 \div 4 = 12 \text{ r } 2$. So the 50th bead is the 2nd bead of a block: **red**.

The first $48$ beads are $12$ full blocks with $2$ red beads each: $24$ red. Beads $49$ and $50$ are the start of a new block: red, red. So there are $24 + 2 = 26$ red beads.
:::
:::

::: warning Remainder 0 means the end, not the start
What colour is the 48th bead? $48 \div 4 = 12 \text{ r } 0$. Some people say "remainder $0$, so the first colour: red". But the 48th bead finishes the 12th block, so it is the **last** colour: yellow. Check a small case: the 4th bead is yellow, and $4 \div 4 = 1 \text{ r } 0$.
:::

## Last digits {#sec-last-digits}

What is the last digit of $2^{50}$, that is, $2$ multiplied by itself $50$ times? The number has $16$ digits, far too many to work out by hand. But we only want the last one.

::: theorem Last digits multiply {#thm-last-digit}
The last digit of a product depends only on the last digits of the numbers being multiplied. For example $37 \times 48$ ends in the same digit as $7 \times 8 = 56$: it ends in $6$.
:::

::: proof
In column multiplication, the ones column of the answer only gets the product of the two ones digits. Everything else (tens times ones, tens times tens, and so on) is a whole number of tens, and tens never change the ones digit. Check: $37 \times 48 = 1776$.
:::

So to follow the last digit of $2, 4, 8, 16, 32, 64, \dots$ we only need to keep the last digit and double it each time:

| power | $2^1$ | $2^2$ | $2^3$ | $2^4$ | $2^5$ | $2^6$ | $2^7$ | $2^8$ |
|---|---|---|---|---|---|---|---|---|
| last digit | $2$ | $4$ | $8$ | $6$ | $2$ | $4$ | $8$ | $6$ |

The last digits go round a cycle of length $4$: $2, 4, 8, 6$.

::: example The last digit of a giant {#ex-2-50}
What is the last digit of $2^{50}$?
::: solution
The last digits repeat $2, 4, 8, 6$: cycle length $4$.

$50 \div 4 = 12 \text{ r } 2$, so $2^{50}$ is in place $2$ of the cycle. The last digit is **4**.
:::
:::

::: example Powers of 3 {#ex-3-100}
What is the last digit of $3^{100}$?
::: solution
Last digits: $3$, $9$, then $9 \times 3 = 27$ ends in $7$, then $7 \times 3 = 21$ ends in $1$, then $1 \times 3 = 3$ again. The cycle is $3, 9, 7, 1$, length $4$.

$100 \div 4 = 25 \text{ r } 0$. Remainder $0$ means the **last** item of the cycle: $1$.

So $3^{100}$ ends in **1**.
:::
:::

::: widget modular
n: 10
mode: powers
a: 3
caption: Powers worked out "on a clock of 10", which keeps only the last digit. Look along the row for 3: 3, 9, 7, 1, 3, 9, 7, 1, … Then look at the row for 2 and the row for 7. How long is each cycle?
:::

::: quiz
What is the last digit of $7^{20}$?
- [x] $1$
- [ ] $7$
- [ ] $9$
::: solution
Last digits of powers of $7$: $7$, $49 \to 9$, $9 \times 7 = 63 \to 3$, $3 \times 7 = 21 \to 1$, then $7$ again. Cycle length $4$. $20 \div 4 = 5 \text{ r } 0$: the last item, $1$.
:::
:::

## Remainders of sums {#sec-sums}

Remainders also combine nicely when we add.

::: example Marbles in bags {#ex-marbles}
Three bags hold $23$, $45$ and $38$ marbles. All the marbles are tipped out and put in groups of $7$. How many are left over?
::: solution
Instead of adding first, find each remainder: $23 = 3 \times 7 + 2$, $45 = 6 \times 7 + 3$, $38 = 5 \times 7 + 3$.

The full groups stay full. Only the leftovers $2 + 3 + 3 = 8$ need thinking about, and $8 = 7 + 1$ makes one more group with $1$ left over.

So $1$ marble is left over. Check: $23 + 45 + 38 = 106 = 15 \times 7 + 1$.
:::
:::

The same idea works for any divisor: to find the remainder of a sum, add the remainders and take the remainder of that.

::: history Sunzi's puzzle
The Chinese book *Sunzi Suanjing* (Master Sun's Mathematical Manual), written some time between the 3rd and 5th centuries, asks: a number leaves remainder $2$ when divided by $3$, remainder $3$ when divided by $5$ and remainder $2$ when divided by $7$; what is it? Its answer is $23$. Puzzles of this kind led to an important result now called the Chinese remainder theorem. In 1801 Carl Friedrich Gauss wrote a great book in which calculating with remainders became a main part of number theory.
:::

::: note For parents and teachers
Use real calendars, a box of beads or a set of counters. Ask the child to predict, then check by counting the short cases. Expect two mistakes: confusing the quotient with the remainder, and treating remainder $0$ as the first item of a cycle. Writing out one full cycle in a table, as in the powers of $2$, makes the pattern visible. Remainders are studied further in [[olympiad-number-theory-1/congruences]].
:::

## Where this leads

Remainders are the heart of number theory. In [[factors-and-primes/divisibility]] you will see that a number is divisible by $3$ exactly when its digit sum is, which is a fact about remainders. Mathematicians write "$100$ leaves remainder $2$ when divided by $7$" as $100 \equiv 2 \pmod 7$, and in [[olympiad-number-theory-1/congruences]] you will calculate with this as with ordinary numbers.

::: summary
- $23 \div 7 = 3 \text{ r } 2$ because $23 = 3 \times 7 + 2$. The remainder is always smaller than the divisor.
- Days of the week repeat every $7$ days: only the remainder after dividing by $7$ matters.
- In a **cycle** of length $k$, place $n$ matches place $r$, where $r$ is the remainder of $n \div k$. Remainder $0$ means the **last** item.
- The last digit of a product depends only on the last digits.
- Last digits of powers repeat in cycles, such as $2, 4, 8, 6$.
- The remainder of a sum is the remainder of the sum of the remainders.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-47 level=1 check="5"}
What is the remainder when $47$ is divided by $6$?
::: solution
$6 \times 7 = 42$, and $47 - 42 = 5$. The remainder is $5$.
:::
:::

::: exercise {#exr-123 level=1 check="2"}
The pattern $1, 2, 3, 1, 2, 3, 1, 2, 3, \dots$ goes on and on. What is the 20th number?
::: solution
The cycle is $1, 2, 3$, length $3$. $20 \div 3 = 6 \text{ r } 2$, so the 20th number is the 2nd of the cycle: $2$.
:::
:::

::: exercise {#exr-142857 level=2 check="8"}
The digits $142857$ are written again and again: $142857142857142857\dots$ What is the 100th digit?
::: solution
The cycle has length $6$. $100 \div 6 = 16 \text{ r } 4$, because $16 \times 6 = 96$. So the 100th digit is the 4th digit of the block $1, 4, 2, 8, 5, 7$: it is $8$.
:::
:::

::: exercise {#exr-7-20 level=2 check="1"}
What is the last digit of $7^{20}$?
::: solution
Last digits of the powers of $7$ go $7, 9, 3, 1$ and repeat: cycle length $4$. $20 \div 4 = 5 \text{ r } 0$, so we take the last item of the cycle: $1$.
:::
:::

::: exercise {#exr-pattern-sum level=2 check="73"}
The pattern $1, 2, 3, 4, 1, 2, 3, 4, \dots$ goes on and on. What is the total of the first $30$ numbers?
::: solution
One block $1, 2, 3, 4$ adds to $10$. $30 \div 4 = 7 \text{ r } 2$: seven full blocks make $70$, then the next two numbers are $1$ and $2$. Total $70 + 1 + 2 = 73$.
:::
:::

::: exercise {#exr-remainder-1 level=3 check="61"}
Find the smallest whole number bigger than $1$ that leaves remainder $1$ when divided by $2$, by $3$, by $4$, by $5$ and by $6$.
::: hint
Take $1$ away from the number. What can you say about what is left?
:::
::: solution
If the number leaves remainder $1$ each time, then the number minus $1$ leaves remainder $0$: it is in the $2$, $3$, $4$, $5$ and $6$ times tables. The smallest such number (other than $0$) is $60$, because a multiple of $4$ and $5$ is a multiple of $20$, and the first multiple of $20$ that is also a multiple of $3$ is $60$; and $60$ is also a multiple of $2$ and $6$.

So the number is $60 + 1 = 61$. Check: $61 = 30 \times 2 + 1 = 20 \times 3 + 1 = 15 \times 4 + 1 = 12 \times 5 + 1 = 10 \times 6 + 1$.
:::
:::

::: exercise {#exr-sum-powers level=3 check="0"}
What is the last digit of $3^1 + 3^2 + 3^3 + \dots + 3^{20}$?
::: hint
The last digits of the powers repeat $3, 9, 7, 1$. What do four of them add to?
:::
::: solution
Only last digits matter for the last digit of a sum, too. The last digits of the $20$ powers are $3, 9, 7, 1$ repeated $5$ times. One block adds to $3 + 9 + 7 + 1 = 20$, which ends in $0$. Five blocks add to $100$, which ends in $0$.

So the last digit is $0$.
:::
:::

::: exercise {#exr-sunzi level=3 check="23"}
Find the smallest whole number that leaves remainder $2$ when divided by $3$, remainder $3$ when divided by $5$ and remainder $2$ when divided by $7$.
::: hint
List the numbers that leave remainder $2$ when divided by $7$: $2, 9, 16, 23, \dots$ Test each one.
:::
::: solution
Numbers with remainder $2$ when divided by $7$: $2, 9, 16, 23, 30, \dots$

Test them with $3$: $2 \div 3 = 0 \text{ r } 2$ yes; $9$ no; $16 \div 3 = 5 \text{ r } 1$ no; $23 \div 3 = 7 \text{ r } 2$ yes.

Test the ones that pass with $5$: $2 \div 5$ leaves $2$, no. $23 \div 5 = 4 \text{ r } 3$, yes!

So the number is $23$: Sunzi's answer. The idea is to list the numbers that fit one clue and test them against the others, starting with the biggest divisor so the list is short.
:::
:::

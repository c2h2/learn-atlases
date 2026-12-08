A frog sits at $0$ on a number line. Every hop takes it exactly $3$ steps forward. Where does it land? At $3$, then $6$, then $9$, $12$, $15$ … These landing spots are the 3 times table. Could the frog ever land on $20$? Could it land on $300$?

In this lesson we look at the numbers in a times table from a new side. We call them **multiples**, find out how to tell whether a number is a multiple, and find numbers that are in two times tables at once.

## What a multiple is {#sec-multiple}

::: definition Multiple {#def-multiple}
A **multiple** of a whole number is what you get when you multiply it by a whole number. The multiples of $3$ are

$$
3 \times 1 = 3,\quad 3 \times 2 = 6,\quad 3 \times 3 = 9,\quad 3 \times 4 = 12,\quad \dots
$$

They are the numbers in the 3 times table, and they go on for ever.
:::

So the multiples of a number are its times table that never stops. The 3 times table on a times-table chart stops at $3 \times 12 = 36$, but the multiples of 3 carry on: $39, 42, 45, \dots$, all the way to $300$, $3000$ and beyond.

::: widget numberline
range: 0, 30
step: 1
start: 0
jumps: +3; +3; +3; +3; +3; +3; +3; +3; +3; +3
stepwise: true
caption: Press Next hop to make the frog jump in 3s. Every landing spot is a multiple of 3. Does the frog ever land on 20? Which multiples of 3 are odd?
:::

::: example The first multiples of 7 {#ex-first-7}
Write down the first six multiples of $7$. What is the tenth multiple of $7$?
::: solution
Count in 7s, or multiply $7$ by $1, 2, 3, 4, 5, 6$:

$$
7,\quad 14,\quad 21,\quad 28,\quad 35,\quad 42.
$$

The tenth multiple is $7 \times 10 = 70$. We do not need to write down all ten: the tenth multiple is always the number times $10$.
:::
:::

::: remark Zero and the number itself
Every number is a multiple of itself, because $7 \times 1 = 7$. Some books also count $0 = 7 \times 0$ as a multiple. In this course, when we list multiples we start from the number itself.
:::

::: quiz
Which of these is a multiple of $4$?
- [ ] $14$
- [ ] $22$
- [x] $28$
- [ ] $30$
::: solution
Count in 4s: $4, 8, 12, 16, 20, 24, 28, 32$. Only $28$ is in the list: $28 = 4 \times 7$.
:::
:::

## Is it a multiple? {#sec-test}

For small numbers we can count in steps. For bigger numbers, counting takes too long. Instead, we divide.

::: theorem Testing for a multiple {#thm-test}
A number is a multiple of $a$ exactly when it divides by $a$ with **no remainder**.
:::

::: proof
Dividing $50$ by $6$ means putting $50$ counters into groups of $6$. If no counters are left over, the counters make a whole number of groups of $6$, so the number is $6 \times$ (number of groups): a multiple of 6. If some are left over, the number lies between two multiples of $6$ and is not one of them.
:::

::: widget array
mode: divide
total: 50
group: 6
caption: $50$ counters put into groups of $6$. There are $8$ groups and $2$ left over, so $50$ is not a multiple of $6$. Change the number of counters to $48$ or $54$: now nothing is left over.
:::

::: example Multiple or not? {#ex-test}
(a) Is $84$ a multiple of $7$? (b) Is $50$ a multiple of $6$?
::: solution
(a) $84 \div 7$: $7 \times 10 = 70$, and $84 - 70 = 14 = 7 \times 2$. So $84 = 7 \times 12$, with no remainder. Yes, $84$ is a multiple of $7$.

(b) $6 \times 8 = 48$ and $6 \times 9 = 54$. $50$ is between them, so $50 \div 6 = 8$ remainder $2$. No, $50$ is not a multiple of $6$.
:::
:::

There is a second useful fact. If you put two piles of 3s together, you still have a pile of 3s.

::: theorem Adding multiples {#thm-add}
If you add two multiples of a number, the answer is also a multiple of that number. The same is true if you subtract the smaller from the larger.
:::

::: proof
$12$ is four 3s and $15$ is five 3s. Put them together and you have nine 3s: $12 + 15 = 27 = 3 \times 9$. Joining groups of 3 always gives groups of 3, with none left over. Taking away some whole groups of 3 also leaves only whole groups of 3.
:::

::: example Big multiples from small ones {#ex-big}
Is $3036$ a multiple of $3$?
::: solution
Split it up: $3036 = 3000 + 36$. Now $3000 = 3 \times 1000$ is a multiple of $3$, and $36 = 3 \times 12$ is a multiple of $3$. By [[#thm-add]], their sum is a multiple of $3$ too: $3036 = 3 \times 1012$.
:::
:::

::: warning A multiple of 3 does not have to end in 3
Children sometimes think the multiples of $3$ are the numbers that end in $3$, such as $13$ and $23$. But $13 = 3 \times 4 + 1$ and $23 = 3 \times 7 + 2$: neither is a multiple of $3$. The last digit tells you about multiples of $2$, $5$ and $10$ only. For $3$ there is a different test, which you will meet in [[factors-and-primes/divisibility]].
:::

## Common multiples {#sec-common}

A second frog hops in 4s. Where do both frogs land?

- Frog A (3s): $3, 6, 9, \mathbf{12}, 15, 18, 21, \mathbf{24}, 27, 30, 33, \mathbf{36}, \dots$
- Frog B (4s): $4, 8, \mathbf{12}, 16, 20, \mathbf{24}, 28, 32, \mathbf{36}, \dots$

Both frogs land on $12$, $24$ and $36$.

::: definition Common multiple {#def-common}
A **common multiple** of two numbers is a number that is a multiple of both. The smallest one is the **lowest common multiple**, or **LCM**.

The common multiples of $3$ and $4$ are $12, 24, 36, 48, \dots$, and the LCM of $3$ and $4$ is $12$.
:::

::: widget numberline
range: 0, 36
step: 1
points: 12; 24; 36
start: 0
jumps: +4; +4; +4; +4; +4; +4; +4; +4; +4
stepwise: true
caption: The dots mark the common multiples of $3$ and $4$. Press Next hop to make the frog jump in 4s. It lands on every dot. Count in 3s too: do you also land on every dot?
:::

::: example The LCM of 6 and 8 {#ex-lcm}
Find the lowest common multiple of $6$ and $8$.
::: solution
List the multiples of the larger number, $8$, and stop at the first one that is also a multiple of $6$:

- $8$: $8 \div 6$ leaves $2$. No.
- $16$: $16 \div 6$ leaves $4$. No.
- $24$: $24 = 6 \times 4$. Yes.

The LCM of $6$ and $8$ is $24$. Starting with the larger number is quicker, because its multiples grow faster.
:::
:::

Is there always a common multiple? Yes, and here is one you can always find.

::: theorem The product is a common multiple {#thm-product}
For any two whole numbers $a$ and $b$, the product $a \times b$ is a common multiple of $a$ and $b$.
:::

::: proof
$a \times b$ is $b$ lots of $a$, so it is a multiple of $a$. Turn the array round: it is also $a$ lots of $b$, so it is a multiple of $b$. For $3$ and $4$: a $3 \times 4$ array has $12$ dots, made of rows of $4$ and also of columns of $3$.
:::

The product is a common multiple, but not always the lowest. For $3$ and $4$ the product $12$ is the LCM. For $6$ and $8$ the product is $48$, but the LCM is only $24$.

::: example Two buses {#ex-bus}
A red bus leaves the bus station every $4$ minutes and a blue bus every $10$ minutes. Both leave together at 9:00. When do they next leave together?
::: solution
We need the LCM of $4$ and $10$. Multiples of $10$: $10, 20, \dots$ Is $10$ a multiple of $4$? No ($10 \div 4$ leaves $2$). Is $20$? Yes, $20 = 4 \times 5$.

So the LCM is $20$, and the buses next leave together $20$ minutes later, at 9:20.
:::
:::

::: quiz
What is the lowest common multiple of $5$ and $6$?
- [ ] $11$
- [ ] $15$
- [x] $30$
- [ ] $60$
::: solution
Multiples of $6$: $6, 12, 18, 24, 30$. The first one that is also a multiple of $5$ is $30$. ($60$ is a common multiple too, but not the lowest; $11$ is the sum, not a multiple.)
:::
:::

::: application Repeating patterns
A gardener plants a row of flowers: every 2nd plant is red and every 3rd plant is tall. Which plants are tall and red? Plants number $6, 12, 18, \dots$, the common multiples of $2$ and $3$. Any two patterns that repeat (traffic lights, lighthouses, days of the week) line up again after a common multiple of their lengths.
:::

::: history The cycle of sixty
For about two thousand years, the Chinese calendar has named the years with a cycle of two kinds of names: $10$ "heavenly stems" and $12$ "earthly branches". Each year takes the next name from both lists. The pair of names you start with comes round again only after a common multiple of $10$ and $12$, and the first one is $60$. So the Chinese calendar repeats every $60$ years.
:::

::: note For parents and teachers
Count in steps out loud while walking or bouncing a ball, and colour the multiples of 2, 3, 4 or 5 on a 100 square to see the patterns (columns for 2, 5 and 10, diagonals for 3). The most common mistakes are mixing up "multiple" and "factor" (the next chapter), and adding the two numbers instead of finding a common multiple. Ask "is your answer in both times tables?" to check an LCM.
:::

## Where this leads {#sec-leads}

The next chapter, [[factors-and-primes/factors]], turns multiples round: if $12$ is a multiple of $3$, then $3$ is a factor of $12$. Common multiples are how we find a common denominator in [[fractions/adding-and-subtracting-fractions]], and later you will find LCMs quickly from prime factors in [[integers-and-powers/hcf-and-lcm]].

::: summary
- The multiples of a number are its times table, going on for ever: $7, 14, 21, 28, \dots$
- The $n$th multiple of $a$ is $a \times n$.
- A number is a multiple of $a$ when it divides by $a$ with no remainder.
- Adding or subtracting two multiples of $a$ gives another multiple of $a$.
- A common multiple is in both times tables; the lowest one is the LCM.
- The product $a \times b$ is always a common multiple, but not always the lowest.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-fifth level=1 check="40"}
What is the fifth multiple of $8$?
::: solution
$8 \times 5 = 40$. (Counting in 8s: $8, 16, 24, 32, 40$.)
:::
:::

::: exercise {#exr-which level=1 check="42"}
Which of these numbers is a multiple of $6$: $34$, $42$, $50$?
::: solution
$6 \times 7 = 42$, so $42$ is a multiple of $6$. $34 \div 6 = 5$ remainder $4$, and $50 \div 6 = 8$ remainder $2$, so neither of those is.
:::
:::

::: exercise {#exr-lcm-3-5 level=1 check="15"}
Find the lowest common multiple of $3$ and $5$.
::: solution
Multiples of $5$: $5, 10, 15$. The first that is also a multiple of $3$ is $15$.
:::
:::

::: exercise {#exr-count-5 level=2 check="10"}
How many multiples of $5$ are there from $1$ to $50$?
::: solution
They are $5 \times 1, 5 \times 2, \dots, 5 \times 10$, that is $5, 10, 15, 20, 25, 30, 35, 40, 45, 50$. There are $10$ of them.
:::
:::

::: exercise {#exr-after-100 level=2 check="105"}
What is the smallest multiple of $7$ that is bigger than $100$?
::: solution
$7 \times 14 = 98$, which is less than $100$. The next multiple is $98 + 7 = 105$. So the answer is $105 = 7 \times 15$.
:::
:::

::: exercise {#exr-lcm-6-8 level=2 check="24"}
Find the lowest common multiple of $6$ and $8$ without looking back at the lesson.
::: solution
Multiples of $8$: $8, 16, 24$. $8 \div 6$ and $16 \div 6$ leave remainders; $24 = 6 \times 4$. The LCM is $24$.
:::
:::

::: exercise {#exr-lights level=2 check="30"}
Two lights flash together. Then one flashes every $6$ seconds and the other every $10$ seconds. After how many seconds do they next flash together?
::: solution
We need the LCM of $6$ and $10$. Multiples of $10$: $10, 20, 30$. $10$ and $20$ are not multiples of $6$; $30 = 6 \times 5$ is. They flash together again after $30$ seconds.
:::
:::

::: exercise {#exr-36 level=3 check="72"}
I am a number between $50$ and $100$. I am a multiple of $4$ and a multiple of $9$. What number am I?
::: hint
Find the LCM of $4$ and $9$ first. Every common multiple is a multiple of it.
:::
::: solution
Multiples of $9$: $9, 18, 27, 36$. The first that is a multiple of $4$ is $36 = 4 \times 9$. The common multiples of $4$ and $9$ are $36, 72, 108, \dots$ Only $72$ is between $50$ and $100$.
:::
:::

::: exercise {#exr-3-or-5 level=3 check="14"}
How many numbers from $1$ to $30$ are multiples of $3$ or of $5$ (or of both)?
::: hint
Count the multiples of 3, then the multiples of 5. Which numbers have you counted twice?
:::
::: solution
Multiples of $3$ up to $30$: $3, 6, \dots, 30$, that is $10$ numbers. Multiples of $5$ up to $30$: $5, 10, \dots, 30$, that is $6$ numbers. The numbers $15$ and $30$ are in both lists, so they were counted twice. The total is $10 + 6 - 2 = 14$.
:::
:::

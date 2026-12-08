Tom has £5 in his money box. Every Saturday he puts in another £3. After one week he has £8, then £11, then £14. Without counting week by week, can you tell how much he will have after $10$ weeks? Or when he will first have more than £50? In this lesson we look at lists of numbers that grow by the same amount each time, and we learn to describe them with a **rule**. That rule lets us jump far ahead without writing out every number.

## Sequences and terms {#sec-sequences}

::: definition Sequence and term {#def-sequence}
A **sequence** is a list of numbers in order. Each number in the list is a **term**. The first term is in position $1$, the second term in position $2$, and so on. Three dots "$\ldots$" at the end mean the sequence carries on.
:::

Tom's money makes the sequence
$$
5,\ 8,\ 11,\ 14,\ 17,\ \ldots
$$
The first term is $5$, the second term is $8$ and the fourth term is $14$. We often put a sequence in a table, with the positions on top:

| position | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| term | $5$ | $8$ | $11$ | $14$ | $17$ |

You already know some sequences very well. Counting in $2$s gives $2, 4, 6, 8, \ldots$, and the $5$ times table gives $5, 10, 15, 20, \ldots$ ([[counting/counting-in-steps]]).

## The step: a term-to-term rule {#sec-step}

In Tom's sequence, each term is $3$ more than the one before. We say the sequence goes up in **steps** of $3$.

::: definition Step and term-to-term rule {#def-step}
When every term of a sequence is the same amount more (or less) than the term before it, that amount is the **step** of the sequence. The rule "add $3$" (or "subtract $7$") that takes you from one term to the next is called the **term-to-term rule**.
:::

To find the step, subtract each term from the next one. To continue the sequence, keep adding the step.

::: widget numberline
range: 0, 30
start: 4
jumps: +5; +5; +5; +5; +5
stepwise: true
caption: The sequence $4, 9, 14, 19, 24, 29$ on a number line. Press Next hop to add one step at a time. Every hop has the same length, $5$: that is what makes the step the same.
:::

::: example Continuing a sequence {#ex-continue}
Write the next three terms of $4, 9, 14, 19, \ldots$
::: solution
Find the gaps between the terms: $9 - 4 = 5$, $14 - 9 = 5$ and $19 - 14 = 5$. The step is always $5$, so the rule is "add $5$".

Next three terms: $19 + 5 = 24$, then $24 + 5 = 29$, then $29 + 5 = 34$.
:::
:::

A sequence can also go **down**. Then each term is smaller than the one before, and the rule is "subtract".

::: example A sequence that goes down {#ex-down}
Write the next three terms of $50, 43, 36, 29, \ldots$
::: solution
The gaps: $50 - 43 = 7$, $43 - 36 = 7$, $36 - 29 = 7$. Each term is $7$ less than the one before, so the rule is "subtract $7$".

Next three terms: $29 - 7 = 22$, then $22 - 7 = 15$, then $15 - 7 = 8$.
:::
:::

::: warning Check every gap, not only the first one
Look at $2, 4, 8, 16, \ldots$ The first gap is $2$, so it is tempting to say "add $2$" and write $18$ next. But the next gaps are $4$ and $8$: the gaps are not the same! In this sequence each term is **double** the one before, so the next term is $32$. Before you use a step, check that **all** the gaps you can see are equal.
:::

::: quiz
What is the next term of $13, 21, 29, 37, \ldots$?
- [ ] $44$
- [x] $45$
- [ ] $47$
::: solution
The gaps are $21 - 13 = 8$, $29 - 21 = 8$ and $37 - 29 = 8$, so the step is $8$. The next term is $37 + 8 = 45$.
:::
:::

## Jumping ahead {#sec-jump}

Adding the step again and again works, but it is slow if we want the $100$th term. Let's look at how far each term is from the first one.

| position | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| term of $4, 9, 14, \ldots$ | $4$ | $4 + 5$ | $4 + 5 + 5$ | $4 + 5 + 5 + 5$ | $4 + 5 + 5 + 5 + 5$ |
| number of steps added | $0$ | $1$ | $2$ | $3$ | $4$ |

The number of steps is always **one less than the position**.

::: theorem Jumping to any term {#thm-jump}
In a sequence that goes up by the same step each time,
$$
\text{term in position } n = \text{first term} + (n - 1) \times \text{step}.
$$ {#eq-jump}
If the sequence goes down, subtract $(n - 1) \times \text{step}$ instead.
:::

::: proof
Think of the hops on the number line. To reach the term in position $2$ we make $1$ hop from the first term; to reach position $3$ we make $2$ hops. To reach position $n$ we make $n - 1$ hops, because the first term needs no hop at all. Each hop has the same length, the step, so $n - 1$ hops add $(n - 1) \times \text{step}$.
:::

::: example The 10th term {#ex-tenth}
Find the $10$th term of $4, 9, 14, 19, \ldots$
::: solution
The first term is $4$ and the step is $5$. The $10$th term is $10 - 1 = 9$ steps after the first:
$$
4 + 9 \times 5 = 4 + 45 = 49.
$$
:::
:::

::: quiz
What is the $20$th term of $2, 5, 8, 11, \ldots$?
- [ ] $60$
- [ ] $62$
- [x] $59$
::: solution
The first term is $2$ and the step is $3$. The $20$th term is $19$ steps after the first: $2 + 19 \times 3 = 2 + 57 = 59$. (The answer $62$ comes from adding $20$ steps instead of $19$.)
:::
:::

## A rule using the times table {#sec-times-table}

There is a second way to jump ahead. Put the sequence $4, 9, 14, 19, \ldots$ next to the $5$ times table, because its step is $5$:

| position | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| $5$ times table | $5$ | $10$ | $15$ | $20$ |
| our sequence | $4$ | $9$ | $14$ | $19$ |

Every term is $1$ less than the times-table number above it. So the term in position $n$ is $5 \times n - 1$. This is a **position-to-term rule**: it goes straight from the position to the term.

::: theorem The times-table rule {#thm-times-table}
If a sequence goes up by a step $d$ each time, then every term is the $d$ times table number for its position, plus or minus the same fixed number. To find the fixed number, compare the first term with $d \times 1 = d$.
:::

::: proof
The $d$ times table, $d, 2d, 3d, \ldots$, also goes up in steps of $d$. Two sequences with the same step climb together, hop for hop, so the gap between them never changes. Whatever the gap is at position $1$, it is the same at every position.
:::

::: widget sequence
a: d*n + b
sliders: d=5:1:10:1; b=-1:-5:10:1
N: 12
caption: The terms of the sequence "$d$ times the position, add $b$", plotted against their positions. It starts as $5n - 1$: the sequence $4, 9, 14, \ldots$ Make $d$ bigger: the dots climb more steeply. Change $b$: the whole row of dots moves up or down, but the steps stay the same.
:::

::: example Matchstick squares {#ex-matchsticks}
Ruby makes a row of squares from matchsticks. One square needs $4$ sticks. Two squares side by side need $7$ sticks, and three squares need $10$ sticks. How many sticks does she need for $20$ squares?
::: solution
The sequence of sticks is $4, 7, 10, \ldots$, with step $3$: each new square shares one side with the square before it, so it needs only $3$ new sticks.

Compare with the $3$ times table: $3, 6, 9, \ldots$ Each term is $1$ more. So
$$
\text{sticks} = 3 \times \text{number of squares} + 1.
$$
For $20$ squares: $3 \times 20 + 1 = 61$ sticks.

Check with [[#thm-jump]]: $4 + 19 \times 3 = 4 + 57 = 61$. ✓
:::
:::

::: example Is it in the sequence? {#ex-in-sequence}
The sequence $3, 7, 11, 15, \ldots$ goes on for ever. Is $100$ one of its terms? Is $99$?
::: solution
The step is $4$. Compare with the $4$ times table $4, 8, 12, 16, \ldots$: each term is $1$ less. So every term is **one less than a multiple of $4$**.

$100$ is a multiple of $4$ ($4 \times 25$), so it is not one less than a multiple of $4$: $100$ is **not** in the sequence.

$99 = 100 - 1 = 4 \times 25 - 1$, so $99$ **is** in the sequence, at position $25$.
:::
:::

::: example Tom's savings {#ex-tom}
Tom starts with £5 and adds £3 every Saturday. How much does he have after $10$ Saturdays? After how many Saturdays does he first have more than £50?
::: solution
After $1$ Saturday he has £8, after $2$ Saturdays £11: the step is £3, and after $s$ Saturdays he has $5 + 3 \times s$ pounds (the starting £5 plus $s$ lots of £3).

After $10$ Saturdays: $5 + 3 \times 10 = 35$, so £35.

For more than £50, the £3 coins must add up to more than $50 - 5 = 45$ pounds. $45 \div 3 = 15$, and $15$ Saturdays give exactly $5 + 45 = 50$ pounds: not **more** than £50. So he needs $16$ Saturdays, when he has $5 + 48 = 53$ pounds.
:::
:::

::: remark Other kinds of pattern
Not every pattern has a fixed step. The square numbers $1, 4, 9, 16, 25, \ldots$ have gaps $3, 5, 7, 9, \ldots$, the odd numbers ([[factors-and-primes/square-and-cube-numbers]]). Doubling gives $1, 2, 4, 8, 16, \ldots$ In the sequence $1, 1, 2, 3, 5, 8, 13, \ldots$ each term is the sum of the two before it. Always look at the gaps first: they tell you a lot about a pattern.
:::

::: history Pebble patterns
In ancient Greece, about $2500$ years ago, the followers of the thinker Pythagoras arranged pebbles in patterns. Pebbles in a triangle make $1, 3, 6, 10, \ldots$ (the **triangular numbers**), and pebbles in a square make $1, 4, 9, 16, \ldots$ (the **square numbers**). They studied how each pattern grows from the one before, which is exactly what we do with sequences today.
:::

::: note For parents and teachers
Build sequences with real objects: matchsticks, building bricks, coins in a money box. Ask "How many more each time?" and "Why?" The most common mistake is adding $n$ steps instead of $n - 1$ to reach position $n$; a number line with hops, or counting the gaps between fence posts, helps a lot. A second mistake is assuming a step from the first two terms only. Next comes [[early-algebra/missing-numbers]], where an unknown number hides in a box.
:::

## Where this leads {#sec-leads}

The rule "$5 \times n - 1$" is our first formula with a letter in it; formulas come back in [[early-algebra/formulas-in-words]]. Later you will write it as $5n - 1$ and call it the **$n$th term** ([[sequences-and-graphs/sequences]]). Adding up all the terms of a sequence with a fixed step has a famous shortcut: see [[olympiad-calculation/gauss-sums]].

::: summary
- A **sequence** is a list of numbers in order; each number is a **term**, and each term has a position.
- If every gap between terms is the same, that gap is the **step**; "add the step" is the term-to-term rule.
- Check every gap before you decide what the step is.
- The term in position $n$ is the first term plus $(n - 1)$ steps: one less step than the position.
- A sequence with step $d$ is the $d$ times table moved up or down by a fixed number, such as $5 \times n - 1$.
- A rule like that tells you whether a number is in the sequence, and where.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-next level=1 check="34"}
What is the next term of $6, 13, 20, 27, \ldots$?
::: solution
The gaps are $13 - 6 = 7$, $20 - 13 = 7$ and $27 - 20 = 7$, so the step is $7$. The next term is $27 + 7 = 34$.
:::
:::

::: exercise {#exr-down level=1 check="45"}
What is the next term of $81, 72, 63, 54, \ldots$?
::: solution
Each term is $9$ less than the one before ($81 - 72 = 9$, and so on). The next term is $54 - 9 = 45$.
:::
:::

::: exercise {#exr-gap level=1 check="22"}
One term is missing: $12, 17, \square, 27, 32$. What is it?
::: solution
From $27$ to $32$ is a step of $5$, and from $12$ to $17$ is also $5$. So the missing term is $17 + 5 = 22$. Check: $22 + 5 = 27$. ✓
:::
:::

::: exercise {#exr-fifteenth level=2 check="49"}
Find the $15$th term of $7, 10, 13, 16, \ldots$
::: solution
The first term is $7$ and the step is $3$. The $15$th term is $14$ steps after the first: $7 + 14 \times 3 = 7 + 42 = 49$.
:::
:::

::: exercise {#exr-thirtieth level=2 check="178"}
Find the $30$th term of $4, 10, 16, 22, \ldots$ by comparing it with a times table.
::: solution
The step is $6$, so compare with the $6$ times table $6, 12, 18, 24, \ldots$: each term is $2$ less. The term in position $n$ is $6 \times n - 2$, so the $30$th term is $6 \times 30 - 2 = 180 - 2 = 178$.
:::
:::

::: exercise {#exr-triangles level=2 check="51"}
Matchstick triangles are put in a row, each new triangle sharing a side with the one before. One triangle needs $3$ sticks, two need $5$ and three need $7$. How many sticks are needed for $25$ triangles?
::: solution
The sequence $3, 5, 7, \ldots$ has step $2$. Compare with the $2$ times table $2, 4, 6, \ldots$: each term is $1$ more. So sticks $= 2 \times \text{triangles} + 1$, and for $25$ triangles $2 \times 25 + 1 = 51$ sticks.
:::
:::

::: exercise {#exr-which-position level=3 check="33"}
In the sequence $4, 7, 10, 13, \ldots$, which position has the term $100$?
::: hint
How many steps of $3$ does it take to get from $4$ to $100$?
:::
::: solution
From the first term $4$ to $100$ is $100 - 4 = 96$. With steps of $3$, that is $96 \div 3 = 32$ steps. The term after $32$ steps is in position $32 + 1 = 33$.

Check: $4 + 32 \times 3 = 4 + 96 = 100$. ✓
:::
:::

::: exercise {#exr-savers level=3 check="4"}
Ella has £20 and saves £4 every week. Sam has £8 and saves £7 every week. After how many weeks do they have the same amount?
::: hint
Write both sequences in a table, week by week. How much does Sam catch up each week?
:::
::: solution
Each week Sam saves $7 - 4 = 3$ pounds more than Ella, so he catches up £3 a week. At the start Ella is $20 - 8 = 12$ pounds ahead. Sam catches up £12 in $12 \div 3 = 4$ weeks.

Check in a table:

| weeks | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Ella | $20$ | $24$ | $28$ | $32$ | $36$ |
| Sam | $8$ | $15$ | $22$ | $29$ | $36$ |

After $4$ weeks both have £36.
:::
:::

::: exercise {#exr-last-positive level=3 check="2"}
The sequence $100, 93, 86, 79, \ldots$ goes down by $7$ each time. What is the last term that is still above zero?
::: hint
How many sevens can you take away from $100$ and still have something left?
:::
::: solution
We take away $7$ again and again. $14 \times 7 = 98$ and $15 \times 7 = 105$. Taking away $14$ sevens leaves $100 - 98 = 2$; taking away one more would give $2 - 7$, which is below zero. So the last term above zero is $2$.
:::
:::

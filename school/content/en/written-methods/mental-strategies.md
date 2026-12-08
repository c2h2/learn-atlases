You are at the shop with £1. You want a book for 46p and a pencil for 19p. Do you have enough money? You do not need paper or a calculator to find out. With a few clever tricks you can work it out in your head in a few seconds. Working out an answer in your head is called **mental calculation**, and the tricks are called **mental strategies**. In this lesson we learn four of them.

## Partitioning {#sec-partitioning}

::: definition Partitioning {#def-partition}
**Partitioning** a number means splitting it into parts that are easy to work with, usually its hundreds, tens and ones. For example, $47 = 40 + 7$ and $358 = 300 + 50 + 8$.
:::

To add two numbers in your head, partition both of them. Add the tens, add the ones, then put the two answers together.

::: example Adding by partitioning {#ex-partition-add}
Work out $47 + 35$ in your head.
::: solution
Split both numbers into tens and ones: $47 = 40 + 7$ and $35 = 30 + 5$.

Add the tens: $40 + 30 = 70$.

Add the ones: $7 + 5 = 12$.

Put them together: $70 + 12 = 82$.

So $47 + 35 = 82$.
:::
:::

For subtracting, it is usually easier to partition only the number you take away. Take away the tens first, then the ones.

::: example Subtracting by partitioning {#ex-partition-sub}
Work out $63 - 28$.
::: solution
Split only the $28$: $28 = 20 + 8$.

Take away the tens: $63 - 20 = 43$.

Take away the ones: $43 - 8 = 35$.

So $63 - 28 = 35$.
:::
:::

::: warning Do not partition both numbers when you subtract
It is tempting to work out $63 - 28$ as "$60 - 20 = 40$ and $3 - 8$ …" and then get stuck, or to write $8 - 3 = 5$ and get $45$. That is wrong: we must take away $8$ from the number, not take $3$ away from $8$. Keep the first number whole and take away the parts of the second number one at a time.
:::

::: quiz
Which is the right way to partition $56 + 27$?
- [x] $50 + 20 = 70$ and $6 + 7 = 13$, so the answer is $83$
- [ ] $50 + 20 = 70$ and $6 + 7 = 13$, so the answer is $713$
- [ ] $56 + 20 = 76$, so the answer is $76$
::: solution
Add the tens, add the ones, then add the two answers: $70 + 13 = 83$. Writing $713$ puts the numbers side by side instead of adding them. And $56 + 20$ adds only the tens of $27$; we still need to add the $7$ ones: $76 + 7 = 83$.
:::
:::

## Compensating {#sec-compensating}

Adding $19$ looks hard. Adding $20$ is easy. So add $20$, and then take back the $1$ you added too many.

::: definition Compensating {#def-compensate}
**Compensating** means changing a number to a nearby friendly number (such as a multiple of 10 or 100), doing the calculation, and then **adjusting** the answer to make up for the change.
:::

::: theorem Adding or taking away a near multiple of 10 {#thm-compensate}
To add $19$, add $20$ and then take away $1$. To take away $19$, take away $20$ and then add $1$. The same works for $29$, $39$, $99$, $198$ and any number just below a friendly number.
:::

::: proof
$19$ is $1$ less than $20$. If you add $20$, you have added $1$ too many, so you take $1$ away again. If you take away $20$, you have taken away $1$ too many, so you give $1$ back. Look at the hops on the number line below: one big hop of $20$ and one small hop back land on the same place as $19$ steps of $1$.
:::

::: widget numberline
range: 40, 70
start: 46
jumps: +20; -1
stepwise: true
caption: Start at 46. Press **Next hop**: a big hop of 20 lands on 66. Press again: a small hop back of 1 lands on 65. So $46 + 19 = 65$. Can you see why the small hop goes **back**?
:::

::: example Adding 19 {#ex-add-19}
You have a book for 46p and a pencil for 19p. How much do they cost together? Is £1 enough?
::: solution
Work out $46 + 19$. Add $20$: $46 + 20 = 66$. That is $1$ too many, so take $1$ away: $66 - 1 = 65$.

Together they cost 65p. £1 is 100p, so yes, £1 is enough, with 35p left over.
:::
:::

::: example Taking away 29 {#ex-sub-29}
Work out $83 - 29$.
::: solution
Take away $30$: $83 - 30 = 53$. We took away $1$ too many, so add $1$ back: $53 + 1 = 54$.

So $83 - 29 = 54$.
:::
:::

::: warning Which way to adjust?
When you **take away** $30$ instead of $29$, you took away too much, so you must **add** $1$ back. Many people take away another $1$ by mistake and get $83 - 29 = 52$. Ask yourself: "Did I take away too much or too little?"
:::

## Near doubles {#sec-near-doubles}

You probably know lots of doubles: double $6$ is $12$, double $25$ is $50$, double $35$ is $70$. We can use them to add two numbers that are almost the same.

::: theorem Near doubles {#thm-near-double}
If two numbers are next to each other, like $35$ and $36$, their sum is double the smaller number plus $1$. So $35 + 36 = 70 + 1 = 71$.
:::

::: proof
Build two towers of cubes, one with $35$ cubes and one with $36$. The taller tower is a copy of the shorter one with $1$ extra cube on top. So together they are two towers of $35$, which is double $35$, plus the $1$ extra cube.
:::

::: example Near doubles {#ex-near-double}
Work out $48 + 47$.
::: solution
The numbers are next to each other. Double the larger one: $48 + 48 = 96$. But $47$ is $1$ less than $48$, so take away $1$: $96 - 1 = 95$.

(Or double the smaller one: $47 + 47 = 94$, then add $1$: $95$. Both ways give the same answer.)
:::
:::

## Using facts you already know {#sec-known-facts}

If you know $3 + 4 = 7$, you also know many more facts at once.

::: theorem Scaling a known fact {#thm-known-fact}
If $3 + 4 = 7$, then $30 + 40 = 70$ and $300 + 400 = 700$. If $7 \times 6 = 42$, then $70 \times 6 = 420$. The digits do the same thing; only their place changes.
:::

::: proof
$30 + 40$ is $3$ tens add $4$ tens. That is $7$ tens, which is $70$. In the same way, $300 + 400$ is $3$ hundreds add $4$ hundreds, which is $7$ hundreds. And $70 \times 6$ is $6$ lots of $7$ tens, which is $42$ tens, or $420$.
:::

::: example Using a known fact {#ex-known-fact}
Work out $800 - 300$ and $90 \times 4$.
::: solution
$8 - 3 = 5$, so $8$ hundreds take away $3$ hundreds is $5$ hundreds: $800 - 300 = 500$.

$9 \times 4 = 36$, so $9$ tens times $4$ is $36$ tens: $90 \times 4 = 360$.
:::
:::

Another known fact is useful for subtracting numbers that are **close together**. The difference between two numbers is the gap between them, so you can count up from the smaller one.

::: example Counting up {#ex-count-up}
Work out $402 - 397$.
::: solution
Taking away $397$ step by step would be slow. The numbers are close, so count up from $397$ to $402$: $397$ to $400$ is $3$, and $400$ to $402$ is $2$. That is $3 + 2 = 5$.

So $402 - 397 = 5$.
:::
:::

::: quiz
Which strategy is the quickest for $250 + 251$?
- [ ] Count on in ones from $250$
- [x] Near doubles: double $250$ is $500$, then add $1$
- [ ] Count up from $251$
::: solution
The numbers are next to each other, so use near doubles: $250 + 250 = 500$, and $500 + 1 = 501$.
:::
:::

::: remark Choose your strategy
There is more than one good way to work out most sums. For $38 + 39$ you could partition ($30 + 30 = 60$, $8 + 9 = 17$, so $77$), use near doubles (double $38$ is $76$, add $1$: $77$) or compensate ($38 + 40 = 78$, take away $1$: $77$). Choose the way that feels quickest for those numbers, then check with a different way.
:::

::: history Calculating without paper
For thousands of years most people calculated without writing anything down. In ancient China people moved counting rods on a board, and later beads on an abacus. In Japan many children still train on the abacus, called the soroban, until they can picture the beads in their heads and calculate without it. This is called *anzan*, which means "calculating in the head".
:::

::: note For parents and teachers
Little and often is best: two or three mental questions in the car or at the shop are worth more than a long worksheet. Ask "How did you do it?" and share your own method; hearing a second way is how children learn new strategies. Expect mistakes in adjusting after compensating (taking away 1 instead of adding 1), and support them with a quick sketch of the number line. When numbers get too big to hold in the head, the written methods in [[written-methods/column-addition]] take over, but mental strategies stay useful for estimating and checking.
:::

## Where this leads {#sec-leads}

Mental strategies work best with numbers up to about $100$, or with numbers that have friendly digits. For bigger numbers we write the calculation down in columns: see [[written-methods/column-addition]] and [[written-methods/column-subtraction]]. Rounding to estimate an answer is in [[place-value/rounding]], and many more clever calculation tricks are in [[olympiad-calculation/clever-adding]].

::: summary
- **Partitioning**: split numbers into tens and ones and add the parts. For subtracting, split only the number you take away.
- **Compensating**: change a number to a friendly one, then adjust. To add $19$, add $20$ and take away $1$.
- When you take away too much, add some back; when you add too much, take some away.
- **Near doubles**: $35 + 36$ is double $35$ plus $1$.
- **Known facts**: $3 + 4 = 7$ tells you $30 + 40 = 70$ and $300 + 400 = 700$.
- For numbers close together, find the difference by counting up.
- There is often more than one way: choose one, and check with another.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-partition level=1 check="59"}
Work out $34 + 25$ by partitioning.
::: solution
Tens: $30 + 20 = 50$. Ones: $4 + 5 = 9$. Together: $50 + 9 = 59$.
:::
:::

::: exercise {#exr-add-19 level=1 check="75"}
Work out $56 + 19$ by compensating.
::: solution
$56 + 20 = 76$. We added $1$ too many, so take it away: $76 - 1 = 75$.
:::
:::

::: exercise {#exr-near-double level=1 check="51"}
Work out $25 + 26$ using near doubles.
::: solution
Double $25$ is $50$. $26$ is $1$ more than $25$, so add $1$: $50 + 1 = 51$.
:::
:::

::: exercise {#exr-subtract level=2 check="34"}
Work out $72 - 38$.
::: solution
Partition the $38$: $72 - 30 = 42$, then $42 - 8 = 34$.

Or compensate: $72 - 40 = 32$; we took away $2$ too many, so add $2$ back: $34$.
:::
:::

::: exercise {#exr-known-fact level=2 check="320"}
You know that $8 \times 4 = 32$. Use it to work out $80 \times 4$.
::: solution
$80$ is $8$ tens, so $80 \times 4$ is $8 \times 4 = 32$ tens, which is $320$.
:::
:::

::: exercise {#exr-add-99 level=2 check="244"}
Work out $145 + 99$.
::: solution
$145 + 100 = 245$. We added $1$ too many, so take it away: $245 - 1 = 244$.
:::
:::

::: exercise {#exr-count-up level=3 check="5"}
Work out $503 - 498$ without using columns.
::: hint
The two numbers are very close. Count up from the smaller one.
:::
::: solution
Count up from $498$: $498$ to $500$ is $2$, and $500$ to $503$ is $3$. So the difference is $2 + 3 = 5$.
:::
:::

::: exercise {#exr-three level=3 check="117"}
Work out $38 + 39 + 40$ in your head.
::: hint
The middle number is $39$. Can you move $1$ from one number to another?
:::
::: solution
Move $1$ from the $40$ to the $38$: the sum becomes $39 + 39 + 39$, which is $3 \times 39$. And $3 \times 40 = 120$, so $3 \times 39 = 120 - 3 = 117$.

Or add in steps: $38 + 39$ is near doubles, $76 + 1 = 77$; then $77 + 40 = 117$.
:::
:::

::: exercise {#exr-mistake level=3 check="45"}
Sam works out $64 - 19$ like this: "$64 - 20 = 44$, and then take away $1$ more, so $43$." What mistake did Sam make, and what is the right answer?
::: hint
Did taking away $20$ take away too much or too little?
:::
::: solution
Taking away $20$ takes away $1$ too many, so Sam must **add** $1$ back, not take $1$ more away. The right answer is $44 + 1 = 45$.

Check: $45 + 19 = 64$. ✓
:::
:::

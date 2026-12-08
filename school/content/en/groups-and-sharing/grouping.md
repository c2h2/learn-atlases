There are 15 children in the playground. They want to play a game in teams of 5. How many teams can they make? This is a different question from sharing. We know how big each group is, and we want to find **how many groups**. In this lesson we learn about **grouping**.

## Making groups of the same size {#sec-groups}

::: definition Grouping {#def-grouping}
**Grouping** means putting things into groups of a given size and counting **how many groups** we can make.
:::

Let's put the 15 children into teams of 5. Take 5 children for the first team, then 5 more for the second team, then 5 more for the third. No children are left.

There are **3 teams**.

::: widget array
mode: divide
total: 15
group: 5
maxtotal: 30
caption: 15 dots in groups of 5 make 3 groups. Change the size of the groups to 3. How many groups now? Then try groups of 2. What happens?
:::

Grouping is also dividing. "How many 5s in 15?" is written $15 \div 5$:

$$
15 \div 5 = 3
$$

So $15 \div 5$ can mean "15 shared between 5" **or** "how many groups of 5 in 15". Both give the answer 3.

::: example Pairs of socks {#ex-socks}
Dan has 12 socks. How many pairs can he make?
::: solution
A pair is a group of 2. We need $12 \div 2$: how many 2s in 12?

Count in 2s, one finger for each pair: 2, 4, 6, 8, 10, 12. That is 6 fingers.

So $12 \div 2 = 6$. Dan can make **6 pairs**.
:::
:::

## Hopping back on a number line {#sec-hopping}

We can also find how many groups by taking away the same number again and again, until nothing is left. Count the hops.

::: widget numberline
range: 0, 20
start: 20
jumps: -5; -5; -5; -5
stepwise: true
caption: Start at 20. Each hop takes away a group of 5. Press **Next hop** until you reach 0. How many hops? So how many 5s are in 20?
:::

::: example Eggs in boxes {#ex-eggs}
There are 18 eggs. A small box holds 6 eggs. How many boxes are needed?
::: solution
How many 6s in 18? Take away 6s until nothing is left:

$18 - 6 = 12$, $12 - 6 = 6$, $6 - 6 = 0$.

That is 3 hops. So $18 \div 6 = 3$. **3 boxes** are needed.
:::
:::

::: quiz
How many groups of 10 are in 50?
- [ ] $10$
- [x] $5$
- [ ] $40$
::: solution
Count in 10s: 10, 20, 30, 40, 50. That is 5 tens. So $50 \div 10 = 5$.
:::
:::

## Dividing undoes multiplying {#sec-undo}

::: theorem Dividing is the opposite of multiplying {#thm-opposite}
If $3 \times 5 = 15$, then $15 \div 5 = 3$ and $15 \div 3 = 5$. Dividing undoes multiplying.
:::

::: proof
Make an array of 3 rows of 5. That is $3 \times 5 = 15$ dots. Now start with the 15 dots and put them into groups of 5: each row is one group, so there are 3 groups, and $15 \div 5 = 3$. Put them into groups of 3 instead: each column is one group, and there are 5 columns, so $15 \div 3 = 5$.
:::

So one array gives us four facts. We call them a **fact family**:

$$
3 \times 5 = 15 \qquad 5 \times 3 = 15 \qquad 15 \div 5 = 3 \qquad 15 \div 3 = 5
$$

::: example Use a times fact {#ex-times-fact}
Work out $35 \div 5$.
::: solution
How many 5s make 35? Think of the 5 times table: $7 \times 5 = 35$.

So $35 \div 5 = 7$.
:::
:::

::: example A fact family {#ex-family}
Write the fact family for $2 \times 10 = 20$.
::: solution
Turn it round: $10 \times 2 = 20$.

Undo it: $20 \div 10 = 2$ and $20 \div 2 = 10$.

The four facts are $2 \times 10 = 20$, $10 \times 2 = 20$, $20 \div 10 = 2$ and $20 \div 2 = 10$.
:::
:::

::: theorem Sharing and grouping give the same answer {#thm-same}
"12 shared between 3" and "how many 3s in 12" both have the answer $12 \div 3 = 4$.
:::

::: proof
Lay 12 counters out as 3 rows of 4. Each row is one person's share: 3 people get 4 each. Each column is a group of 3: there are 4 columns. The same 12 counters show both answers, so both are 4.
:::

## When some are left over {#sec-left-over}

Sometimes the groups do not come out exactly.

::: definition Left over {#def-left-over}
If there are not enough things to make one more full group, the things that are left are **left over**. They are called the **remainder**.
:::

::: example Cars in toy boxes {#ex-left-over}
There are 13 toy cars. Each toy box holds 5 cars. How many boxes can be filled? How many cars are left over?
::: solution
Make groups of 5: 5, 10. A third group would need 15 cars, but we only have 13.

So **2 boxes** are filled, and $13 - 10 = 3$ cars are **left over**.
:::
:::

::: warning Do not count the leftovers as a group
With 13 cars in boxes of 5, the answer is 2 full boxes, not 3. The 3 cars left over do not fill a box. Always check: $2 \times 5 = 10$, and $10 + 3 = 13$.
:::

::: quiz
11 apples are put into bags of 2. How many are left over?
- [x] $1$
- [ ] $2$
- [ ] $5$
::: solution
5 bags of 2 use 10 apples. $11 - 10 = 1$ apple is left over.
:::
:::

::: history Dividing in ancient Egypt
Egyptian scribes divided by thinking about multiplying. To find how many 8s are in 24, they asked: "What must I multiply 8 by to make 24?" Then they doubled and added 8s until they reached 24. Problems worked this way are written in the Rhind papyrus, which is about 3500 years old.
:::

::: note For parents and teachers
Grouping ("how many 5s in 20?") is the second meaning of division, and the one children most often find surprising. Act it out: make teams, pack eggs into boxes, put socks in pairs. Then link every division to a times fact; fact families written on cards are a good game. Expect children to count a part-filled group as a full one. The remainders met here are explored properly in [[written-methods/short-division]].
:::

## Where this leads {#sec-leads}

Choosing between multiplying and dividing in a story comes in [[groups-and-sharing/multiplying-word-problems]]. Dividing bigger numbers, with remainders, comes in [[written-methods/short-division]].

::: summary
- **Grouping** means making groups of a given size and counting how many groups.
- "How many 5s in 15?" is $15 \div 5 = 3$.
- We can find it by counting in 5s, or by hopping back in 5s to 0.
- Dividing undoes multiplying: $3 \times 5 = 15$, so $15 \div 5 = 3$ and $15 \div 3 = 5$.
- One array gives a **fact family** of four facts.
- Sharing and grouping give the same answer.
- Things that do not make a full group are **left over**.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-twos level=1 check="4"}
How many groups of 2 are in 8?
::: solution
Count in 2s: 2, 4, 6, 8. That is 4 groups. So $8 \div 2 = 4$.
:::
:::

::: exercise {#exr-tens level=1 check="3"}
Work out $30 \div 10$.
::: solution
How many 10s in 30? 10, 20, 30: that is 3. So $30 \div 10 = 3$.
:::
:::

::: exercise {#exr-fives level=1 check="4"}
How many 5p coins make 20p?
::: solution
Count in 5s: 5, 10, 15, 20. That is 4 coins. So $20 \div 5 = 4$.
:::
:::

::: exercise {#exr-teams level=2 check="5"}
There are 25 children. They make teams of 5. How many teams?
::: solution
Count in 5s: 5, 10, 15, 20, 25. That is 5 teams. Check: $5 \times 5 = 25$.
:::
:::

::: exercise {#exr-pairs level=2 check="7"}
How many pairs can you make from 14 shoes?
::: solution
$14 \div 2$: double 7 is 14, so there are 7 pairs.
:::
:::

::: exercise {#exr-family level=2 check="2"}
$2 \times 5 = 10$. Use this to work out $10 \div 5$.
::: solution
Dividing undoes multiplying. 2 groups of 5 make 10, so there are 2 fives in 10: $10 \div 5 = 2$.
:::
:::

::: exercise {#exr-left-over level=3 check="2"}
17 marbles are put into bags of 5. How many marbles are left over?
::: hint
How many full bags can you make? How many marbles do they use?
:::
::: solution
Count in 5s: 5, 10, 15. A fourth bag would need 20, which is too many. So 3 full bags use 15 marbles, and $17 - 15 = 2$ marbles are left over.
:::
:::

::: exercise {#exr-boxes level=3 check="4"}
Pens come in boxes of 10. Mr Khan needs 35 pens. How many boxes must he buy?
::: hint
3 boxes are not enough. Why?
:::
::: solution
3 boxes hold $3 \times 10 = 30$ pens, which is 5 too few. 4 boxes hold 40 pens, which is enough. So he must buy 4 boxes (and 5 pens will be spare).
:::
:::

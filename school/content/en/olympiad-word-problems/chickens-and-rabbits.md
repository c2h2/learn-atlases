A farmer keeps chickens and rabbits in one yard. She counts $20$ heads and $56$ legs. How many chickens and how many rabbits are there?

In [[early-algebra/two-unknowns]] a puzzle like this was solved by listing every possible pair in a table. That always works, but the table can get long. This chapter teaches a famous shortcut, the **assumption method**: pretend all the animals are chickens, see how many legs are missing, and fix the mistake one animal at a time. It is so well known in China that the whole family of puzzles is named after it: chickens and rabbits in one cage.

## Pretend they are all chickens {#sec-assume}

::: definition The assumption method {#def-assumption}
In the **assumption method** we pretend that every object is of the same kind, work out the total this pretend answer would give, compare it with the real total, and then swap objects from one kind to the other until the total is right.
:::

Here is the method on the farmyard.

1. **Pretend.** Suppose all $20$ animals are chickens. Then there are $20 \times 2 = 40$ legs.
2. **Compare.** The real number is $56$, so $56 - 40 = 16$ legs are missing.
3. **Swap.** Change one chicken into a rabbit: the heads stay at $20$, and the legs go up by $4 - 2 = 2$.
4. **Count the swaps.** To make up $16$ legs we need $16 \div 2 = 8$ swaps. So there are $8$ rabbits and $20 - 8 = 12$ chickens.

Check: $12 \times 2 + 8 \times 4 = 24 + 32 = 56$ legs ✓ and $12 + 8 = 20$ heads ✓.

::: widget numberline
range: 38, 58
step: 2
start: 40
jumps: +2; +2; +2; +2; +2; +2; +2; +2
stepwise: true
points: 40; 56
caption: Start at $40$ legs, when all $20$ animals are chickens. Each press of Next hop turns one chicken into a rabbit and adds $2$ legs. Count the hops it takes to reach $56$: that is the number of rabbits.
:::

::: theorem Every swap changes the total by the same amount {#thm-swap}
Suppose there are two kinds of object, the small kind worth $a$ each and the big kind worth $b$ each, and $N$ objects worth $T$ altogether. Pretend all of them are the small kind. Then

$$
\text{number of the big kind} = (T - N \times a) \div (b - a).
$$ {#eq-swap}
:::

::: proof
If all $N$ objects were the small kind, they would be worth $N \times a$. The real total $T$ is bigger by $T - N \times a$. Changing one object from the small kind to the big kind keeps the number of objects at $N$ and adds $b - a$ to the total, the same amount every time. So the number of changes needed, which is the number of objects of the big kind, is $(T - N \times a) \div (b - a)$.
:::

::: warning Which animal did you find?
When you pretend that **all are chickens**, the number of swaps is the number of **rabbits**, not chickens: each swap made one rabbit. Many people find $8$ and then call it the chickens. Always ask, "what did each swap make?", and finish with a check of heads and legs.
:::

You can also pretend they are all rabbits. Then there are $20 \times 4 = 80$ legs, which is $80 - 56 = 24$ too many. Each swap from rabbit to chicken takes away $2$ legs, so we need $24 \div 2 = 12$ swaps: $12$ chickens. The same answer, found from the other side.

::: quiz
A yard has $10$ heads and $32$ legs, all chickens and rabbits. If you pretend they are all chickens, how many legs are missing?
- [ ] $10$
- [x] $12$
- [ ] $16$
- [ ] $22$
::: solution
$10$ chickens have $20$ legs, and $32 - 20 = 12$ legs are missing. Each swap adds $2$, so there are $6$ rabbits and $4$ chickens. Check: $8 + 24 = 32$ ✓.
:::
:::

## Lift a leg {#sec-lift}

There is a second, very old trick. Ask every animal to stand on half of its legs: each chicken lifts one foot, each rabbit lifts two.

::: theorem Halving the legs {#thm-halve}
For chickens and rabbits, the number of rabbits is half the number of legs take away the number of heads.
:::

::: proof
After the animals lift half their feet, there are half as many feet on the ground: for the farmyard, $56 \div 2 = 28$. Now each chicken stands on $1$ foot and each rabbit on $2$. If every animal stood on just $1$ foot, there would be one foot per head, $20$ feet. The extra feet, $28 - 20 = 8$, are the rabbits' second feet: one for each rabbit. So there are $8$ rabbits.
:::

::: example Halving on a bigger farm {#ex-halve}
A farm has $50$ chickens and rabbits with $140$ legs altogether. How many rabbits are there?
::: solution
**Idea:** lift a leg. Half the legs: $140 \div 2 = 70$. Take away the heads: $70 - 50 = 20$ rabbits. So there are $50 - 20 = 30$ chickens.

Check: $30 \times 2 + 20 \times 4 = 60 + 80 = 140$ ✓.
:::
:::

## The same idea in other stories {#sec-other}

The assumption method works whenever there are two kinds of thing, a total number of things, and a total of something else. Legs can become wheels, coins or prices.

::: example Coins in a purse {#ex-coins}
Jo has $12$ coins, all $5$p and $2$p coins, worth $45$p altogether. How many $5$p coins does she have?
::: solution
**Idea:** "chickens" are $2$p coins, "rabbits" are $5$p coins.

- Pretend all $12$ are $2$p coins: $24$p.
- Missing: $45 - 24 = 21$p.
- Changing a $2$p coin into a $5$p coin adds $3$p, so we need $21 \div 3 = 7$ changes.

Jo has $7$ coins of $5$p and $5$ coins of $2$p. Check: $35 + 10 = 45$p ✓.
:::
:::

::: example Tickets for a show {#ex-tickets}
$30$ tickets for a show were sold. An adult ticket costs £$8$ and a child ticket £$5$. The tickets cost £$186$ altogether. How many adult tickets were sold?
::: solution
**Idea:** pretend every ticket is a child ticket, then swap.

- All child tickets: $30 \times 5 = 150$ pounds.
- Missing: $186 - 150 = 36$ pounds.
- Each swap from child to adult adds £$3$: $36 \div 3 = 12$ swaps.

So $12$ adult tickets and $18$ child tickets were sold. Check: $12 \times 8 + 18 \times 5 = 96 + 90 = 186$ ✓.
:::
:::

::: widget chart
data: adult tickets=12; child tickets=18
type: bar
switch: true
xlabel: Ticket
ylabel: Number sold
caption: The answer to the tickets problem. Switch to a pie chart: the two parts make all $30$ tickets. Work out the money from each bar: $12 \times 8$ and $18 \times 5$.
:::

## Points won and points lost {#sec-penalties}

In a harder kind of problem, one sort of thing **takes away** from the total. The method is the same; only the size of a swap changes.

::: example A quiz with penalties {#ex-quiz}
A quiz has $20$ questions and Mia answers all of them. She gets $5$ points for each right answer and loses $2$ points for each wrong one. She scores $72$ points. How many answers did she get right?
::: solution
**Idea:** pretend all the answers are right, then swap.

- All right: $20 \times 5 = 100$ points.
- That is $100 - 72 = 28$ points too many.
- Changing one right answer into a wrong one loses the $5$ points **and** takes off $2$ more: the score drops by $5 + 2 = 7$.
- Number of wrong answers: $28 \div 7 = 4$.

Mia got $20 - 4 = 16$ right. Check: $16 \times 5 - 4 \times 2 = 80 - 8 = 72$ ✓.
:::
:::

::: quiz
In the quiz above, why does one wrong answer change the score by $7$ and not by $2$?
- [ ] Because there are $7$ wrong answers.
- [x] Because the $5$ points for a right answer are lost and another $2$ are taken away.
- [ ] Because $5 + 2 = 7$ is the score for each question.
::: solution
Swapping a right answer for a wrong one does two things: the $5$ points disappear and the penalty of $2$ is taken off. Together the score goes down by $7$.
:::
:::

::: history Pheasants and rabbits in one cage
The *Mathematical Classic of Master Sun* (*Sunzi Suanjing*), a Chinese book written some time between the 3rd and 5th centuries, asks: pheasants and rabbits share one cage; there are $35$ heads and $94$ feet; how many of each are there? Its method is the "lift a leg" idea: halve the feet to get $47$, take away the $35$ heads, and $12$ rabbits are left; so there are $23$ pheasants. In China this type of puzzle is still called "chickens and rabbits in one cage".
:::

::: note For parents and teachers
Act it out first: line up $20$ toy animals as "chickens" with $2$ craft sticks each for legs, then hand out $2$ more sticks at a time to turn chickens into rabbits until all the sticks are used. The method should be said aloud in four words: pretend, compare, swap, count. Expect the child to mix up which animal they have found; ask "what did each swap make?" Once the method is secure, the same problems can be solved with algebra in [[expressions-and-equations/linear-equations]].
:::

## Where this leads {#sec-leads}

The assumption method is a way of solving two equations with two unknowns without writing letters. Later you will solve them by algebra ([[quadratics/simultaneous-equations]]) or by drawing two lines and finding where they cross ([[sequences-and-graphs/solving-with-graphs]]). The idea of "pretend, then correct" appears again in [[olympiad-word-problems/surplus-and-shortage]].

::: summary
- **Assumption method**: pretend all objects are one kind, compare with the real total, then swap.
- Every swap changes the total by the **same** amount, the difference between the two kinds.
- Number of the other kind $=$ (real total $-$ pretend total) $\div$ (change per swap).
- Pretending "all chickens" finds the **rabbits**.
- Lift a leg: rabbits $=$ half the legs $-$ heads.
- With penalties, one swap changes the score by the points gained **plus** the points lost.
- Always check both totals at the end.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-10-32 level=1 check="6"}
There are chickens and rabbits in a yard: $10$ heads and $32$ legs. How many rabbits are there?
::: solution
**Idea:** pretend all are chickens: $20$ legs, so $12$ are missing. Each swap adds $2$ legs, so there are $12 \div 2 = 6$ rabbits (and $4$ chickens). Check: $8 + 24 = 32$ ✓.
:::
:::

::: exercise {#exr-bikes level=1 check="4"}
In a playground there are $9$ bicycles and tricycles with $22$ wheels altogether. How many tricycles are there?
::: solution
**Idea:** pretend all are bicycles: $18$ wheels, so $4$ are missing. Changing a bicycle into a tricycle adds $1$ wheel, so there are $4$ tricycles (and $5$ bicycles). Check: $10 + 12 = 22$ ✓.
:::
:::

::: exercise {#exr-spiders level=2 check="5"}
A box holds $18$ spiders and beetles. A spider has $8$ legs and a beetle has $6$. There are $118$ legs. How many spiders are in the box?
::: solution
**Idea:** pretend all are beetles: $18 \times 6 = 108$ legs, so $10$ are missing. Each swap from beetle to spider adds $2$, so there are $5$ spiders and $13$ beetles. Check: $40 + 78 = 118$ ✓.
:::
:::

::: exercise {#exr-50p level=2 check="4"}
Sam has $16$ coins, all $10$p and $50$p coins, worth £$3.20$ altogether. How many $50$p coins does he have?
::: solution
**Idea:** work in pence, $320$p. Pretend all are $10$p: $160$p, so $160$p is missing. Each swap adds $40$p, so there are $160 \div 40 = 4$ coins of $50$p and $12$ of $10$p. Check: $200 + 120 = 320$ ✓.
:::
:::

::: exercise {#exr-hits level=2 check="11"}
In a throwing game you score $10$ points for a hit and lose $5$ points for a miss. Leo throws $15$ times and scores $90$ points. How many hits did he get?
::: solution
**Idea:** pretend all $15$ throws were hits: $150$ points, $60$ too many. Turning a hit into a miss changes the score by $10 + 5 = 15$, so there were $60 \div 15 = 4$ misses and $11$ hits. Check: $110 - 20 = 90$ ✓.
:::
:::

::: exercise {#exr-upside-down level=3 check="14"}
There are $30$ chickens and rabbits. The rabbits have $24$ more legs altogether than the chickens. How many rabbits are there?
::: hint
Pretend all $30$ are chickens. How much does one swap change "rabbit legs minus chicken legs"?
:::
::: solution
**Idea:** the assumption method still works when the total is a difference. If all are chickens, rabbit legs $-$ chicken legs $= 0 - 60$: the chickens are $60$ ahead. Each swap gives the rabbits $4$ more legs and takes $2$ from the chickens, so it changes the difference by $6$ in the rabbits' favour. From $60$ behind to $24$ ahead is a change of $84$, so there are $84 \div 6 = 14$ rabbits and $16$ chickens. Check: $56 - 32 = 24$ ✓.
:::
:::

::: exercise {#exr-geese-goats level=3 check="10"}
A farm has ducks, geese and goats: $40$ heads and $100$ legs. There are twice as many ducks as geese. How many geese are there?
::: hint
Ducks and geese both have $2$ legs. Treat them as one kind of animal first.
:::
::: solution
**Idea:** the birds all have $2$ legs, so it is a chickens and rabbits problem with "birds" and goats. Pretend all $40$ are birds: $80$ legs, $20$ missing, $2$ per swap: $10$ goats and $30$ birds. Now share the birds as in [[olympiad-word-problems/sum-and-multiple]]: ducks $2$ units, geese $1$ unit, $3$ units $= 30$, so there are $10$ geese (and $20$ ducks). Check: $60 + 40 = 100$ legs ✓.
:::
:::

::: exercise {#exr-vases level=3 check="2"}
A carrier delivers $40$ vases. He is paid $50$p for every vase delivered safely, but must pay £$2$ for every vase he breaks. He ends up with £$15$. How many vases did he break?
::: hint
Work in pence. What happens to his pay when one safe vase becomes a broken one?
:::
::: solution
**Idea:** pretend no vase broke: $40 \times 50 = 2000$p. He has $1500$p, so $500$p less. A broken vase loses the $50$p **and** costs $200$p, so each one changes the pay by $250$p. He broke $500 \div 250 = 2$ vases. Check: $38 \times 50 - 2 \times 200 = 1900 - 400 = 1500$p ✓.
:::
:::

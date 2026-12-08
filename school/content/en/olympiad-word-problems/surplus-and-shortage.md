A teacher hands out stickers to a group of children. If she gives each child $5$ stickers, she has $8$ stickers left over. If she gives each child $7$ stickers, she is $4$ stickers short. How many children are there, and how many stickers does she have?

Two ways of sharing the same pile, one with something left over and one with something missing: this is a **surplus and shortage problem**. It is one of the oldest problem types in the world: a whole chapter of an ancient Chinese maths book is about it. The method is to compare the two ways of sharing.

## Left over and missing {#sec-words}

::: definition Surplus and shortage {#def-surplus}
When things are shared out, a **surplus** is the number left over after everyone has their share. A **shortage** is the number missing: how many more would be needed for everyone to get the full share.
:::

In the sticker story the first sharing has a surplus of $8$ and the second a shortage of $4$. The number of stickers is the same both times; only the share per child changes.

Here is the key thought. Start with the first sharing: every child has $5$ stickers and $8$ are left over. Now try to give every child $2$ more, to reach $7$ each. The $8$ spare stickers are used up and $4$ more would be needed. So the extra $2$ per child needs $8 + 4 = 12$ stickers altogether, and $12 \div 2 = 6$ children.

The stickers: $6 \times 5 + 8 = 38$. Check the second sharing: $6 \times 7 = 42$, which is $4$ more than $38$ ✓.

::: widget array
rows: 7
cols: 6
split: 5
max: 12
steppers: false
rotate: false
splitter: false
caption: Each column is one child, each dot a sticker in the second sharing ($7$ each). Above the line: the first sharing, $5$ each, $30$ stickers. Below the line: the $2$ extra per child, $12$ stickers. Those $12$ are the $8$ left over plus the $4$ that are missing.
:::

## The surplus and shortage rule {#sec-rule}

::: theorem One surplus, one shortage {#thm-surplus-shortage}
If sharing with $a$ each leaves a surplus $s$, and sharing with $b$ each (with $b$ bigger than $a$) gives a shortage $t$, then

$$
\text{number of people} = (s + t) \div (b - a).
$$ {#eq-surplus-shortage}
:::

::: proof
Go from the first sharing to the second. Each person gets $b - a$ more, so all the people together need (people) $\times (b - a)$ more things. Those extra things use up the surplus $s$, and then $t$ more are still missing. So (people) $\times (b - a) = s + t$, and dividing by $b - a$ gives the number of people.
:::

Once you know the number of people, find the number of things from either sharing: people $\times\, a + s$, or people $\times\, b - t$. Working it out both ways is a built-in check.

::: example Buying together {#ex-buying}
Some friends club together to buy a present. If each pays £$8$, they have £$3$ too much. If each pays £$7$, they are £$4$ short. How many friends are there, and what does the present cost?
::: solution
**Idea:** paying £$8$ each instead of £$7$ each turns a shortage of £$4$ into a surplus of £$3$: a swing of $4 + 3 = 7$ pounds.

- Each friend pays £$1$ more, and together that is £$7$ more. So there are $7 \div 1 = 7$ friends.
- The present costs $7 \times 8 - 3 = 53$ pounds.

Check: $7 \times 7 + 4 = 49 + 4 = 53$ ✓.
:::
:::

::: widget numberline
range: 28, 44
step: 2
start: 30
jumps: +8; +4
points: 30; 38; 42
caption: The sticker problem on a number line. $30$ is what $5$ each needs, $38$ is what the teacher has, $42$ is what $7$ each needs. The first hop is the surplus ($8$), the second hop the shortage ($4$). Together they are the $12$ that $2$ more each would need.
:::

::: quiz
Sharing nuts with $4$ each leaves $3$ over; with $6$ each, $5$ more nuts are needed. How many children are sharing?
- [ ] $2$
- [x] $4$
- [ ] $8$
::: solution
The swing is $3 + 5 = 8$ nuts, and each child gets $6 - 4 = 2$ more. So there are $8 \div 2 = 4$ children (and $4 \times 4 + 3 = 19$ nuts).
:::
:::

## Two surpluses or two shortages {#sec-both}

Sometimes both sharings leave something over, or both fall short. The idea is the same, but now we **subtract**.

::: theorem Both surplus, or both shortage {#thm-both}
If sharing with $a$ each and with $b$ each (with $b$ bigger than $a$) both leave a surplus, $s_1$ and then a smaller $s_2$, then people $= (s_1 - s_2) \div (b - a)$. If both give a shortage, $t_1$ and then a bigger $t_2$, then people $= (t_2 - t_1) \div (b - a)$.
:::

::: proof
Going from $a$ each to $b$ each, the people together need (people) $\times (b - a)$ more things. With two surpluses, those extra things come out of the surplus, which drops from $s_1$ to $s_2$: so they are $s_1 - s_2$. With two shortages, they make the shortage grow from $t_1$ to $t_2$: so they are $t_2 - t_1$. Divide by $b - a$ in each case.
:::

::: example Apples for everyone {#ex-apples}
If each child gets $4$ apples, $20$ apples are left. If each child gets $6$ apples, $4$ apples are left. How many children and apples are there?
::: solution
**Idea:** both sharings have a surplus. Giving $2$ more each uses up $20 - 4 = 16$ apples, so there are $16 \div 2 = 8$ children.

Apples: $8 \times 4 + 20 = 52$. Check: $8 \times 6 + 4 = 48 + 4 = 52$ ✓.
:::
:::

::: example Seeds in pots {#ex-seeds}
Lily plants seeds in pots. To put $6$ seeds in every pot she would need $4$ more seeds. To put $8$ seeds in every pot she would need $14$ more seeds. How many pots and seeds does she have?
::: solution
**Idea:** both sharings have a shortage. Putting $2$ more seeds in each pot makes the shortage grow by $14 - 4 = 10$, so there are $10 \div 2 = 5$ pots.

Seeds: $5 \times 6 - 4 = 26$. Check: $5 \times 8 - 14 = 40 - 14 = 26$ ✓.
:::
:::

::: warning Add or subtract?
With one surplus and one shortage, the swing **adds**: $8 + 4$. With two surpluses (or two shortages), it **subtracts**: $20 - 4$. Draw a number line with the real amount on it: if it lies between the two "needed" amounts, add; if both needed amounts are on the same side of it, subtract.
:::

::: quiz
If each monkey gets $5$ bananas, $7$ more bananas are needed. If each gets $3$, $1$ more banana is needed. How many monkeys are there?
- [ ] $2$
- [x] $3$
- [ ] $4$
::: solution
Both are shortages, so subtract: $7 - 1 = 6$, and each monkey gets $5 - 3 = 2$ more. So there are $6 \div 2 = 3$ monkeys (and $3 \times 3 - 1 = 8$ bananas).
:::
:::

## Hidden surpluses and shortages {#sec-hidden}

In competition problems the surplus or shortage is often hidden in words like "one bench was empty" or "finished two days early". Turn the words into a surplus or a shortage first.

::: example Children on benches {#ex-benches}
A class sits on benches. If $4$ children sit on each bench, $6$ children have no seat. If $5$ children sit on each bench, all the benches but one are full and one bench is empty. How many benches and children are there?
::: solution
**Idea:** here the **benches** are the "people" and the children are the "things" shared out. One empty bench means $5$ more children would be needed to fill every bench: a shortage of $5$.

- $4$ per bench: surplus of $6$ children. $5$ per bench: shortage of $5$ children.
- Benches $= (6 + 5) \div (5 - 4) = 11$.
- Children $= 11 \times 4 + 6 = 50$.

Check: with $5$ per bench, $10$ full benches hold $50$ children and the $11$th is empty ✓.
:::
:::

::: history Excess and deficit
*The Nine Chapters on the Mathematical Art*, the great Chinese book of maths put together about $2{,}000$ years ago, has a whole chapter called "excess and deficit". It opens with people buying something together: if each pays $8$, there are $3$ too many; if each pays $7$, there are $4$ too few. That is the problem in [[#ex-buying]], with $7$ people and a price of $53$. The same method travelled west through Arabic mathematics, and Fibonacci taught it in his *Liber Abaci* in $1202$ as the method of two false guesses.
:::

::: note For parents and teachers
Act out a small version with counters: share $14$ counters among $3$ cups, first $3$ each (some left), then $5$ each (some missing), and talk about where the extra counters went. The hardest part is translating words like "one bench empty" or "two days early" into a shortage or a surplus; ask the child to say in a sentence how many more things would be needed. The same ideas lead to equations with the unknown on both sides ([[expressions-and-equations/linear-equations]]).
:::

## Where this leads {#sec-leads}

Each surplus and shortage problem is an equation: in the sticker problem, $5n + 8 = 7n - 4$. Solving it by algebra is in [[expressions-and-equations/linear-equations]]. The "try two answers and compare how wrong they are" idea grows into a numerical method for solving hard equations, and the "compare two situations" idea returns in [[olympiad-word-problems/journeys]].

::: summary
- A **surplus** is how many are left over; a **shortage** is how many are missing.
- Compare the two sharings: the difference per person times the number of people equals the swing.
- One surplus, one shortage: people $= (s + t) \div (b - a)$.
- Two surpluses or two shortages: subtract instead of add.
- Find the number of things from either sharing, and check with the other.
- Turn words like "one bench empty" or "two days early" into a shortage or surplus first.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-3-5 level=1 check="4"}
If each child gets $3$ marbles, $5$ marbles are left over. If each child gets $5$ marbles, $3$ more marbles are needed. How many children are there?
::: solution
**Idea:** one surplus and one shortage, so add: $5 + 3 = 8$. Each child gets $2$ more, so there are $8 \div 2 = 4$ children (and $17$ marbles).
:::
:::

::: exercise {#exr-pencils level=1 check="32"}
If each child gets $6$ pencils, $2$ are left over. If each child gets $4$ pencils, $12$ are left over. How many pencils are there?
::: solution
**Idea:** two surpluses, so subtract: $12 - 2 = 10$, and $6 - 4 = 2$ more each. So there are $5$ children and $5 \times 6 + 2 = 32$ pencils. Check: $5 \times 4 + 12 = 32$ ✓.
:::
:::

::: exercise {#exr-price level=2 check="70"}
A group of friends buys a kite together. If each pays £$9$, they pay £$11$ too much. If each pays £$6$, they are £$16$ short. How many pounds does the kite cost?
::: solution
**Idea:** a swing of $11 + 16 = 27$ pounds comes from paying £$3$ more each, so there are $9$ friends. The kite costs $9 \times 9 - 11 = 70$ pounds. Check: $9 \times 6 + 16 = 70$ ✓.
:::
:::

::: exercise {#exr-bananas level=2 check="18"}
If each monkey gets $7$ bananas, $10$ more bananas are needed. If each gets $5$ bananas, $2$ more are needed. How many bananas are there?
::: solution
**Idea:** two shortages, so subtract: $10 - 2 = 8$, and $7 - 5 = 2$ per monkey. So there are $4$ monkeys and $4 \times 7 - 10 = 18$ bananas. Check: $4 \times 5 - 2 = 18$ ✓.
:::
:::

::: exercise {#exr-coaches level=2 check="285"}
A school trip goes by coach. If $45$ students sit in each coach, $15$ students are left without a seat. If $50$ sit in each coach, the last coach has $15$ empty seats and the others are full. How many students are going on the trip?
::: solution
**Idea:** coaches are the "people". $15$ empty seats is a shortage of $15$ students. Coaches $= (15 + 15) \div (50 - 45) = 6$. Students $= 6 \times 45 + 15 = 285$. Check: $6 \times 50 - 15 = 285$ ✓.
:::
:::

::: exercise {#exr-two-empty level=3 check="35"}
If $3$ children sit on each bench, $8$ children have no seat. If $5$ sit on each bench, two benches are left empty and all the others are full. How many children are there?
::: hint
How many more children would be needed to fill the two empty benches?
:::
::: solution
**Idea:** two empty benches are a shortage of $2 \times 5 = 10$ children. Benches $= (8 + 10) \div (5 - 3) = 9$. Children $= 9 \times 3 + 8 = 35$. Check: $7$ full benches of $5$ hold $35$ ✓.
:::
:::

::: exercise {#exr-pages level=3 check="280"}
Kai has a number of days to read a book. If he reads $15$ pages a day, he still has $40$ pages left when the time is up. If he reads $20$ pages a day, he finishes $2$ days early. How many pages does the book have?
::: hint
"Finishing $2$ days early" at $20$ pages a day means he could have read how many more pages in the time?
:::
::: solution
**Idea:** the days are the "people" and the pages are shared out. At $15$ a day there is a surplus of $40$ pages. At $20$ a day, the $2$ spare days could hold $40$ more pages: a shortage of $40$. Days $= (40 + 40) \div (20 - 15) = 16$. Pages $= 16 \times 15 + 40 = 280$. Check: $280 \div 20 = 14$ days, which is $2$ days early ✓.
:::
:::

::: exercise {#exr-last-child level=3 check="82"}
Some children share stickers. If each gets $6$, there are $16$ left over. If each gets $8$, every child gets $8$ except the last one, who gets only $2$. How many stickers are there?
::: hint
How many stickers short is the second sharing?
:::
::: solution
**Idea:** the last child is $8 - 2 = 6$ stickers short, so the second sharing has a shortage of $6$. Children $= (16 + 6) \div (8 - 6) = 11$. Stickers $= 11 \times 6 + 16 = 82$. Check: $10 \times 8 + 2 = 82$ ✓.
:::
:::

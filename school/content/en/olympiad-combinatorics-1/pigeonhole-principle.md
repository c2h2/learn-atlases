In any group of $13$ people, two of them were born in the same month. We do not know which two, or which month — but we can be completely certain that such a pair exists. The reason is simple: there are only $12$ months, and if every month had at most one of the $13$ people, we would have at most $12$ people.

This is the **pigeonhole principle**: if more pigeons than pigeonholes fly into the holes, some hole gets at least two pigeons. It may sound too obvious to be useful. In fact it is one of the sharpest tools in competition mathematics, because it proves that something **must exist** without our having to find it. The whole art lies in deciding what the pigeons are and what the holes are. You met the basic idea in [[olympiad-counting-logic/pigeonhole]]; this chapter states it in general and shows how to use it on harder problems.

## The principle

::: theorem The pigeonhole principle {#thm-php}
If more than $n$ objects are put into $n$ boxes, then at least one box contains at least two objects.
:::

::: proof
Suppose not: every box contains at most one object. Then the total number of objects is at most $1 + 1 + \dots + 1 = n$. But there are more than $n$ objects — a contradiction. So some box has at least two.
:::

Notice the shape of the proof: assume the opposite and count. It is a **proof by contradiction**, and almost every pigeonhole argument is one in disguise.

::: example Differences divisible by 5 {#ex-diff5}
Prove that among any $6$ whole numbers, there are two whose difference is divisible by $5$.
::: solution
**Idea:** the boxes are the possible remainders on division by $5$.

Every whole number leaves one of the $5$ remainders $0, 1, 2, 3, 4$ when divided by $5$. Put each of the $6$ numbers into the box of its remainder. There are $6$ numbers and only $5$ boxes, so by [[#thm-php]] two of the numbers, say $a$ and $b$, have the same remainder $r$. Then $a = 5p + r$ and $b = 5q + r$ for some whole numbers $p, q$, and $a - b = 5(p - q)$ is divisible by $5$.

The number $6$ cannot be lowered: $0, 1, 2, 3, 4$ are five numbers with no difference divisible by $5$.
:::
:::

The last remark matters. A good pigeonhole answer often comes with an **example showing the bound is best possible** — here, $5$ numbers are not enough. In "how many must you take to be sure" questions, the example is half of the answer.

::: example Socks in the dark {#ex-socks}
A drawer contains $10$ black socks and $10$ white socks. In the dark, how many socks must you take out to be sure of having (a) a pair of the same colour, (b) a pair of black socks?
::: solution
**Idea:** think about the unluckiest possible draw.

(a) The boxes are the $2$ colours. With $3$ socks, two must share a colour by [[#thm-php]]. With $2$ socks you might be unlucky and get one of each. So the answer is $3$.

(b) Now the colours are no help: the unluckiest draw takes all $10$ white socks first. Then the next $2$ socks are both black. So you need $10 + 2 = 12$ socks, and $11$ are not enough (all $10$ white and $1$ black).
:::
:::

::: quiz
How many people must be in a room to be certain that two of them have the same birthday (day and month)?
- [ ] $32$
- [ ] $365$
- [ ] $366$
- [x] $367$
::: solution
There are $366$ possible birthdays, counting 29 February. With $366$ people every birthday could be different, but with $367$ two must share one. (Probability is another story: with just $23$ people a shared birthday is more likely than not — see [[olympiad-combinatorics-1/probability-puzzles]].)
:::
:::

## The general form

If $13$ people share $4$ rooms, some room has at least $4$ people: with at most $3$ in each, there would be at most $12$. In general:

::: theorem The general pigeonhole principle {#thm-php-general}
If more than $kn$ objects are put into $n$ boxes, then some box contains at least $k + 1$ objects. Equivalently, if $N$ objects are put into $n$ boxes, some box contains at least $\left\lceil \dfrac{N}{n} \right\rceil$ objects, where $\lceil x \rceil$ means $x$ rounded **up** to a whole number.
:::

::: proof
Suppose every box contains at most $k$ objects. Then there are at most $k + k + \dots + k = kn$ objects, which contradicts "more than $kn$". So some box has at least $k + 1$.

For the second form: the boxes contain $N$ objects altogether, so their *average* is $\frac{N}{n}$, and some box has at least the average (if every box had less than the average, the total would be less than $N$). A box holds a whole number of objects, so that box holds at least $\frac{N}{n}$ rounded up.
:::

::: intuition Dealing cards
Imagine dealing the objects into the boxes like cards: one to each box in turn, round and round. After $k$ full rounds each box has $k$ objects and you have used $kn$ of them. If there is even one object left, it starts round $k + 1$, and that box now has $k + 1$. Any other way of placing the objects only makes the fullest box fuller. Dealing evenly is the "unluckiest" placement — and it still leaves a box with $\lceil N/n \rceil$.
:::

::: widget array
mode: divide
total: 13
group: 4
maxtotal: 40
caption: $13$ objects dealt into groups of $4$: three full groups and $1$ left over. Read it the other way round: dealing $13$ objects evenly into $4$ boxes gives $3$ each and one more somewhere, so some box has $\lceil 13/4 \rceil = 4$. Change the total and the group size and predict the fullest box each time.
:::

::: example A school assembly {#ex-assembly}
A school has $1000$ pupils. Show that at least $3$ of them share a birthday, and find the largest number $k$ for which you can be sure that $k$ pupils share a birthday.
::: solution
**Idea:** the boxes are the $366$ possible birthdays; use [[#thm-php-general]].

$\frac{1000}{366} \approx 2.73$, so some birthday is shared by at least $\lceil 2.73 \rceil = 3$ pupils. We cannot promise $4$: the $1000$ pupils could be spread with $3$ on each of $268$ days and $2$ on each of the other $98$ days, since $3 \times 268 + 2 \times 98 = 804 + 196 = 1000$, and then no birthday has $4$. So $k = 3$.
:::
:::

::: warning The principle says "at least", not "exactly"
The pigeonhole principle tells you that *some* box has *at least* $\lceil N/n \rceil$ objects. It does not say which box, it does not say every box has that many, and it does not say any box has exactly that many. In [[#ex-assembly]] there could be a day with $1000$ birthdays and every other day empty. Also be careful with the rounding: with $N = 12$ objects in $4$ boxes, $\lceil 12/4 \rceil = 3$, not $4$ — "more than $kn$" is needed to get $k + 1$.
:::

## Choosing the boxes

In the problems so far, the boxes were handed to us — months, colours, remainders. In harder problems, finding the right boxes **is** the solution.

::: example Five points in a square {#ex-points}
Five points are placed inside a square of side $2$. Prove that two of them are at most $\sqrt2$ apart.
::: solution
**Idea:** cut the square into $4$ smaller squares; they are the boxes.

Divide the square into $4$ squares of side $1$ by joining the midpoints of opposite sides. Every point lies in (at least) one small square — a point on a dividing line can be put in either. With $5$ points and $4$ small squares, two points lie in the same small square by [[#thm-php]]. Two points in a square of side $1$ are at most as far apart as the ends of its diagonal, which has length $\sqrt{1^2 + 1^2} = \sqrt2$. So these two points are at most $\sqrt2$ apart.

The result is best possible: with $4$ points at the corners of the big square and the fifth at its centre, the closest pairs are exactly $\sqrt2$ apart.
:::
:::

::: example A run that adds to a multiple {#ex-runs}
Ten whole numbers $a_1, a_2, \dots, a_{10}$ are written in a row. Prove that some block of one or more **neighbouring** numbers, $a_i + a_{i + 1} + \dots + a_j$, has a sum divisible by $10$.
::: solution
**Idea:** look at the running totals. The pigeons are the totals and the boxes are their remainders on division by $10$.

Let $S_1 = a_1$, $S_2 = a_1 + a_2$, …, $S_{10} = a_1 + \dots + a_{10}$. If one of these ten totals is divisible by $10$, it is the sum of the block $a_1, \dots, a_j$ and we are done.

Otherwise each of the $10$ totals has one of the $9$ remainders $1, 2, \dots, 9$. By [[#thm-php]] two of them, say $S_i$ and $S_j$ with $i < j$, have the same remainder. Then $S_j - S_i$ is divisible by $10$. But

$$
S_j - S_i = a_{i + 1} + a_{i + 2} + \dots + a_j,
$$

a block of neighbouring numbers. Done. (The same argument works for any $n$ numbers and divisibility by $n$.)
:::
:::

::: remark How to find the boxes
Ask: *what do two objects in the same box have in common that would finish the problem?* If you need two numbers with a difference divisible by $5$, put numbers with the same remainder together. If you need two points close together, put nearby points together — cut the region into small pieces. If you need a block with a sum divisible by $n$, notice that a block sum is a difference of two running totals. Then count: the number of objects should be more than the number of boxes.
:::

::: quiz
At least how many whole numbers must you choose to be sure that two of them have a difference divisible by $7$?
- [ ] $7$
- [x] $8$
- [ ] $14$
- [ ] $15$
::: solution
There are $7$ possible remainders on division by $7$, so $8$ numbers are enough by [[#thm-php]]. Seven are not: $0, 1, \dots, 6$ have no difference divisible by $7$.
:::
:::

## Friends and strangers

Pigeonhole arguments shine in problems about groups of people, where "friend" can be any relationship that works both ways (if Ada is Ben's friend, Ben is Ada's friend).

::: theorem Equal numbers of friends {#thm-friends}
In any group of $n \ge 2$ people, two of them have the same number of friends within the group.
:::

::: proof
Each person has between $0$ and $n - 1$ friends in the group: $n$ possible numbers for $n$ people, so the pigeonhole principle does not apply yet. But the numbers $0$ and $n - 1$ cannot both occur. If someone has $n - 1$ friends, they are friends with *everyone*, so nobody has $0$ friends. So the $n$ people's numbers of friends lie among only $n - 1$ values — either $0, \dots, n - 2$ or $1, \dots, n - 1$ — and by [[#thm-php]] two people have the same number.
:::

::: example Three friends or three strangers {#ex-ramsey}
Six people meet. Any two of them are either friends or strangers. Prove that there are three of them who are all friends with each other, or three who are all strangers to each other.
::: solution
**Idea:** focus on one person and use the pigeonhole principle on the other five.

Pick one person, Ada. Each of the other $5$ is either her friend or a stranger to her: $5$ people in $2$ boxes, so by [[#thm-php-general]] at least $\lceil 5/2 \rceil = 3$ of them are in the same box. Suppose three people, Ben, Cara and Dev, are all Ada's friends. (The case of three strangers is the same with the words swapped.)

- If any two of Ben, Cara and Dev are friends — say Ben and Cara — then Ada, Ben and Cara are three mutual friends.
- If no two of them are friends, then Ben, Cara and Dev are three mutual strangers.

Either way we are done. The number $6$ is the smallest that works: five people sitting round a table, each a friend of exactly their two neighbours, have no three mutual friends and no three mutual strangers.
:::
:::

::: widget graph
nodes: Ada; Ben; Cara; Dev; Eve; Finn
edges: Ada-Ben; Ada-Cara; Ada-Dev; Ben-Eve; Cara-Finn; Dev-Eve; Eve-Finn
algorithm: none
caption: Six people, with a line joining each pair of friends; every missing line is a pair of strangers. Ada has three friends, Ben, Cara and Dev, and no two of them are friends — so Ben, Cara and Dev are three mutual strangers, as [[#ex-ramsey]] predicts. Drag the people around and look for three mutual strangers or three mutual friends.
:::

::: history
The principle has been used for centuries, but it is usually named after the German mathematician Peter Gustav Lejeune Dirichlet, who used it in 1834 in his work on number theory. In German it is the *Schubfachprinzip* ("drawer principle"), in French the *principe des tiroirs*, and in Chinese it is often called the drawer principle (抽屉原理) too. The friends-and-strangers problem of [[#ex-ramsey]] is the first case of Ramsey theory, named after the English mathematician Frank Ramsey, who proved in 1930 that any large enough structure must contain an orderly piece of a given size.
:::

## Where this leads

The pigeonhole principle returns throughout the course: in [[olympiad-combinatorics-1/invariants]] we prove that things are impossible, here we proved that things must exist, and the two ideas often work together. Remainders as boxes lead to [[olympiad-number-theory-2/modular-arithmetic]]. "Consider the largest or the smallest" — a close cousin of the pigeonhole principle — is [[olympiad-combinatorics-2/extremal-principle]], and friendships as networks of dots and lines are studied in [[olympiad-combinatorics-2/graph-theory]].

::: summary
- **Pigeonhole principle** ([[#thm-php]]): more than $n$ objects in $n$ boxes put two objects in some box.
- **General form** ([[#thm-php-general]]): $N$ objects in $n$ boxes put at least $\lceil N/n \rceil$ objects in some box.
- The proofs are by contradiction: assume every box is small and count.
- The art is **choosing the boxes**: remainders, colours, pieces of a region, values that a quantity can take, running totals.
- For "how many to be sure" questions, also give the unluckiest case to show the number cannot be lowered.
- It proves existence without finding the object: it says *some* box, never *which* box.
:::

## Exercises

::: exercise Three colours of sock {level=1 check="4"}
A drawer holds many red, blue and green socks. How many must you take out in the dark to be sure of a pair of the same colour?
::: solution
**Idea:** $3$ colours are $3$ boxes. With $4$ socks two share a colour; with $3$ you might get one of each. So $4$.
:::
:::

::: exercise Birthday months {level=1 check="9"}
In a group of $100$ people, what is the largest number $k$ such that you can be sure that $k$ of them were born in the same month?
::: solution
**Idea:** [[#thm-php-general]]. $\lceil 100/12 \rceil = \lceil 8.33 \rceil = 9$, so some month has at least $9$. And $9$ cannot be improved: $4$ months with $9$ people and $8$ months with $8$ make $36 + 64 = 100$ people with no month holding $10$. So $k = 9$.
:::
:::

::: exercise Two red socks {level=2 check="13"}
A drawer holds $5$ red, $7$ blue and $4$ green socks. How many must you take out in the dark to be sure of two red socks?
::: solution
**Idea:** the unluckiest draw. You could take all $7$ blue and all $4$ green socks first, and then $1$ red: $12$ socks with only one red. The next sock must be red. So $7 + 4 + 2 = 13$ socks are needed, and they are enough, because among any $13$ socks at most $11$ are not red.
:::
:::

::: exercise Sum or difference {level=2}
Prove that among any $7$ whole numbers, there are two whose sum or difference is divisible by $10$.
::: hint
Use the last digits, but put the last digits $1$ and $9$ into the same box. Which other pairs of digits go together?
:::
::: solution
**Idea:** boxes that each contain a remainder and its "partner" adding to $10$.

Sort the numbers by their last digit (their remainder on division by $10$) into these $6$ boxes:

$$
\{0\},\quad \{5\},\quad \{1, 9\},\quad \{2, 8\},\quad \{3, 7\},\quad \{4, 6\}.
$$

With $7$ numbers and $6$ boxes, two numbers $a$ and $b$ are in the same box by [[#thm-php]]. If they have the same last digit, $a - b$ ends in $0$, so it is divisible by $10$. If they have different last digits in the same box, those digits add up to $10$, so $a + b$ ends in $0$. Either way we are done.
:::
:::

::: exercise Points in a square {level=2}
$51$ points are placed in a square of side $1$ m. Prove that some $3$ of them lie inside a square of side $20$ cm.
::: solution
**Idea:** cut the big square into small squares and use the general form.

Cut the square into a $5 \times 5$ grid of squares of side $20$ cm: $25$ boxes. With $51 > 2 \times 25$ points, [[#thm-php-general]] puts at least $3$ points in one small square (a point on a dividing line can be put in either square).
:::
:::

::: exercise Pairs adding to 21 {level=3 check="11"}
What is the smallest number of different whole numbers you must choose from $1, 2, \dots, 20$ to be sure that two of them add up to $21$?
::: hint
Which pairs of numbers add up to $21$?
:::
::: solution
**Idea:** the boxes are the pairs that add up to $21$.

The numbers $1$ to $20$ split into the $10$ pairs $\{1, 20\}, \{2, 19\}, \dots, \{10, 11\}$, each adding to $21$. If you choose $11$ numbers, two come from the same pair by [[#thm-php]], and they add to $21$. With $10$ numbers you can fail: $1, 2, \dots, 10$ contain no two adding to $21$ (the largest sum is $19$). So the answer is $11$.
:::
:::

::: exercise One divides another {level=3}
$101$ different numbers are chosen from $1, 2, \dots, 200$. Prove that one of them divides another.
::: hint
Every whole number can be written as $2^k \times m$ with $m$ odd. How many possible values does $m$ have?
:::
::: solution
**Idea:** the boxes are the odd parts.

Write each chosen number as $2^k \times m$, where $m$ is odd (divide by $2$ as long as you can; what is left is $m$). Since the number is at most $200$, $m$ is one of the $100$ odd numbers $1, 3, 5, \dots, 199$. With $101$ chosen numbers and $100$ possible odd parts, two of them have the same odd part by [[#thm-php]]: say $2^k m$ and $2^l m$ with $k < l$ (they are different numbers, so $k \ne l$). Then the second is $2^{l - k}$ times the first, so the first divides the second.

(The number $101$ is best possible: $101, 102, \dots, 200$ are $100$ numbers none of which divides another, since twice the smallest is already more than $200$.)
:::
:::

::: exercise Sums in a grid {level=3}
Each square of a $5 \times 5$ grid contains one of the numbers $-1$, $0$ or $1$. Prove that among the $12$ sums of the $5$ rows, the $5$ columns and the $2$ main diagonals, two are equal.
::: solution
**Idea:** the boxes are the possible values of a sum.

Each sum adds $5$ numbers, each between $-1$ and $1$, so it is a whole number from $-5$ to $5$. That is $11$ possible values. There are $12$ sums, so by [[#thm-php]] two of them have the same value.
:::
:::

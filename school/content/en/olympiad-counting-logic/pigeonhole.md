Here is a bold claim: in any group of 13 children, at least two have their birthdays in the same month. We do not know their birthdays. We do not know which month. And yet we can be completely sure. How? There are only 12 months. If each child took a different month, the 12 months would be used up after 12 children, and the 13th child would have to share. This simple idea is called the **pigeonhole principle**, and it solves some surprisingly hard puzzles.

## More pigeons than holes {#sec-principle}

Imagine pigeons flying home to a row of pigeonholes, one bird or more in each hole, or none.

::: definition Pigeons and boxes {#def-boxes}
In a pigeonhole puzzle, the **pigeons** are the things we place (children, socks, numbers) and the **boxes** (or pigeonholes) are the groups they can go into (months, colours, remainders). Every pigeon goes into exactly one box.
:::

::: theorem The pigeonhole principle {#thm-php}
If there are more pigeons than boxes, then at least one box holds **at least two** pigeons.
:::

::: proof
Suppose no box held two pigeons. Then every box would hold at most one pigeon, and the number of pigeons would be at most the number of boxes. But there are more pigeons than boxes. So that cannot be: some box must hold at least two.
:::

::: example Birthdays {#ex-birthdays}
A school has 400 pupils. Explain why at least two of them have the same birthday (the same day and month).
::: solution
The pigeons are the 400 pupils. The boxes are the days of the year. Counting 29 February there are 366 possible birthdays.

$400 > 366$: more pigeons than boxes. So some day is the birthday of at least two pupils.
:::
:::

::: warning "At least two", not "exactly two"
The principle tells us that **some** box has **at least** two pigeons. It does not say which box, and it does not say that every box is used. Maybe all 13 children were born in May! The principle only promises that a shared month exists.
:::

## Think of the worst case {#sec-worst}

Many puzzles ask: "How many must you take to be **sure**?" To answer, imagine you are as unlucky as possible.

::: definition Worst case {#def-worst}
The **worst case** is the unluckiest way things could happen. If you are sure of something even in the worst case, you are sure of it in every case.
:::

::: example Socks in the dark {#ex-socks}
A drawer holds 10 red socks and 10 blue socks, all mixed up. The room is dark. How many socks must you take out to be sure of having a matching pair?
::: solution
The boxes are the 2 colours.

Worst case: your first 2 socks are one red and one blue. No pair yet.

The 3rd sock is red or blue, so it matches one of them. With 3 socks (pigeons) and 2 colours (boxes), two socks must share a colour.

**3** socks are enough, and 2 are not always enough. So the answer is 3.
:::
:::

::: example Marbles in a bag {#ex-marbles}
A bag holds 5 red, 4 green and 3 yellow marbles. Without looking, how many must you take out to be sure of getting

(a) two marbles of the same colour?
(b) three marbles of the same colour?
(c) at least one green marble?
::: solution
(a) Worst case: one of each colour, 3 marbles, no match. The next marble must match. **4** marbles.

(b) Worst case: two of each colour, $2 + 2 + 2 = 6$ marbles. The 7th must make three of one colour. **7** marbles.

(c) Worst case: you take every marble that is not green first: $5 + 3 = 8$ marbles. The next one must be green. **9** marbles.
:::
:::

::: widget array
mode: divide
total: 13
group: 12
caption: Share 13 children among 12 months, one child per month in turn: one full round of 12, and 1 child left over who must go into a month that already has someone. Change the number of children to 25: two full rounds and 1 left over, so some month has 3.
:::

::: quiz
A box has black and white counters, lots of each. How many must you take, without looking, to be sure of two of the **same** colour?
- [ ] 2
- [x] 3
- [ ] 4
::: solution
2 counters could be one black and one white. With 3 counters and only 2 colours, two must share a colour.
:::
:::

## More than two in a box {#sec-general}

What if there are many more pigeons than boxes?

::: theorem The pigeonhole principle, stronger form {#thm-php-k}
If more than $k \times (\text{number of boxes})$ pigeons go into the boxes, then at least one box holds at least $k + 1$ pigeons.
:::

::: proof
Suppose every box held at most $k$ pigeons. Then there would be at most $k \times (\text{number of boxes})$ pigeons altogether. But there are more than that. So some box holds at least $k + 1$.
:::

::: example A class of 25 {#ex-25}
Show that in a class of 25 children at least 3 have birthdays in the same month.
::: solution
The boxes are the 12 months. If every month had at most 2 birthdays, there would be at most $2 \times 12 = 24$ children. But there are 25. So some month has at least **3** birthdays.
:::
:::

::: example Test marks {#ex-marks}
30 children take a test marked out of 10, so the possible marks are $0, 1, 2, \dots, 10$. What is the largest number of children we can be sure got the same mark?
::: solution
There are 11 possible marks: 11 boxes.

$2 \times 11 = 22 < 30$, so some mark was given to at least 3 children.

Could it be that no mark was given to 4 children? Yes: $3 \times 11 = 33$ is more than 30, so the marks can be spread with at most 3 each (for example 3 children on each of 8 marks and 2 on each of the other 3: $24 + 6 = 30$). So we can be sure of **3**, but not of 4.
:::
:::

## Choosing clever boxes {#sec-clever}

In harder puzzles the boxes are not given. The art is to invent them.

::: example Pairs that add to 11 {#ex-pairs}
You pick 6 different numbers from 1 to 10. Show that two of them add up to 11.
::: solution
Make 5 boxes, each holding two numbers that add to 11:
$$
\{1, 10\},\ \{2, 9\},\ \{3, 8\},\ \{4, 7\},\ \{5, 6\}.
$$
Every number from 1 to 10 is in exactly one box. You picked 6 numbers and there are only 5 boxes, so two of your numbers are in the same box. Those two add up to 11.

(With 5 numbers it can fail: pick $1, 2, 3, 4, 5$.)
:::
:::

::: example Even sums {#ex-even}
Show that among any 3 whole numbers you can find two whose sum is even.
::: solution
Use 2 boxes: **odd** and **even**. Three numbers in two boxes, so two of them are in the same box: both odd or both even.

odd $+$ odd is even, and even $+$ even is even. So those two have an even sum.
:::
:::

::: remark What makes a good box
A good box gathers things that "work together": pairs that make 11, numbers with the same remainder, points in the same small square. If any two pigeons in one box give you what you want, the pigeonhole principle finishes the job.
:::

::: history A drawer principle
The principle is often named after the German mathematician **Peter Gustav Lejeune Dirichlet**, who used it in his work on numbers in the 1800s. In German it is called the "drawer principle", and in Chinese it is called 抽屉原理, which also means "drawer principle": if you put more objects than drawers, some drawer holds two.
:::

::: note For parents and teachers
Play it with real objects: put 5 boxes on the table and ask the child to place 6 toys so that no box has two. They soon see why it is impossible. For "how many to be sure" puzzles, always ask "what is the unluckiest thing that could happen?" The common mistake is to give an answer that is *possible* rather than *certain*, for example "2 socks, if you are lucky". The general form and harder uses are in [[olympiad-combinatorics-1/pigeonhole-principle]].
:::

## Where this leads {#sec-next}

The pigeonhole principle returns, with harder boxes, in [[olympiad-combinatorics-1/pigeonhole-principle]]. Boxes made of remainders connect it to [[olympiad-calculation/remainders]] and later to [[olympiad-number-theory-1/congruences]].

::: summary
- **Pigeonhole principle:** more pigeons than boxes means some box holds at least two.
- Stronger form: more than $k \times$ boxes pigeons means some box holds at least $k + 1$.
- "How many to be sure?": imagine the **worst case**, then add one.
- The principle says a shared box **exists**, not which one.
- In hard puzzles, invent the boxes: pairs, colours, odd and even, remainders.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-gloves level=1 check="3"}
A drawer has black socks and white socks, lots of each. How many must you take in the dark to be sure of a matching pair?
::: solution
2 socks could be one of each colour. With 3 socks and 2 colours, two socks share a colour. So **3**.
:::
:::

::: exercise {#exr-weekdays level=1 check="8"}
What is the smallest number of children such that two of them must have been born on the same day of the week?
::: solution
There are 7 days of the week. 7 children could all be born on different days, but with 8 children (8 pigeons, 7 boxes) two must share a day. So **8**.
:::
:::

::: exercise {#exr-three-same level=2 check="7"}
A bag holds 6 red, 6 blue and 6 green balls. How many must you take without looking to be sure of three balls of the same colour?
::: solution
Worst case: two of each colour, $2 \times 3 = 6$ balls. The next ball makes three of one colour. **7** balls.
:::
:::

::: exercise {#exr-two-blue level=2 check="14"}
In the same bag (6 red, 6 blue, 6 green), how many must you take to be sure of getting **two blue** balls?
::: solution
Worst case: you take all 12 balls that are not blue first. Then you need 2 more, which must be blue. $12 + 2 = 14$ balls.
:::
:::

::: exercise {#exr-fifty level=2 check="5"}
50 children are at a party. What is the largest number we can be sure share a birthday month?
::: solution
$4 \times 12 = 48 < 50$, so some month has at least 5 birthdays.

We cannot be sure of 6: the 50 birthdays could be spread with 5 children in each of 2 months and 4 in each of the other 10 ($10 + 40 = 50$). So the answer is **5**.
:::
:::

::: exercise {#exr-tiles level=2 check="5"}
A square garden of 2 metres by 2 metres is split into four squares of 1 metre by 1 metre. What is the smallest number of birds that must land in the garden to be sure that two land in the same small square? No bird lands exactly on a dividing line.
::: solution
The 4 small squares are the boxes. 4 birds could land one in each square. With 5 birds and 4 squares, two share a square. So **5**.
:::
:::

::: exercise {#exr-sum-21 level=3 check="11"}
You choose different numbers from 1 to 20. How many must you choose to be sure that two of them add up to 21?
::: hint
Pair the numbers up: $1 + 20$, $2 + 19$, …
:::
::: solution
Make 10 boxes: $\{1, 20\}, \{2, 19\}, \dots, \{10, 11\}$. Each pair adds to 21.

With 10 numbers you might take one from each box (for example $1, 2, \dots, 10$) and no two add to 21. With 11 numbers and 10 boxes, two are in the same box, and they add to 21. So **11**.
:::
:::

::: exercise {#exr-diff-5 level=3 check="6"}
How many whole numbers must you choose to be sure that two of them have a difference that is a multiple of 5?
::: hint
Use the remainders when you divide by 5 as boxes.
:::
::: solution
The remainder on dividing by 5 is $0, 1, 2, 3$ or $4$: 5 boxes. Two numbers with the same remainder differ by a multiple of 5 (for example $17$ and $42$ both leave 2, and $42 - 17 = 25$).

5 numbers might all have different remainders, such as $0, 1, 2, 3, 4$. With 6 numbers, two share a remainder. So **6**.
:::
:::

::: exercise {#exr-explain level=3}
There are 5 children in a room. Explain why at least two of them have the same number of friends in the room. (Friendship goes both ways, and nobody is their own friend.)
::: hint
Each child has between 0 and 4 friends in the room. Can someone have 0 friends while someone else has 4?
:::
::: solution
Each child has 0, 1, 2, 3 or 4 friends in the room: that looks like 5 boxes for 5 children, which is not enough.

But 0 and 4 cannot both happen: a child with 4 friends is friends with **everyone**, so nobody can have 0 friends. So either nobody has 0 friends or nobody has 4. Either way only 4 boxes can be used, and with 5 children in 4 boxes two children have the same number of friends.
:::
:::

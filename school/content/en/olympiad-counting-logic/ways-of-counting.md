Mia is packing for a holiday. She takes 3 T-shirts (red, blue and green) and 2 pairs of shorts (black and white). Every morning she puts on one T-shirt and one pair of shorts. How many different outfits can she make? You could dress a paper doll in every outfit and count. But there is a much faster way, and it works even when there are hundreds of outfits. In this lesson we learn the two big rules of counting: one for "this **or** that" and one for "this **and then** that".

## This or that {#sec-or}

Let's start with an easier puzzle. At the school fair you may choose **one** prize: there are 3 different toy cars and 4 different puzzles on the table. How many choices do you have?

You can pick a car (3 ways) **or** a puzzle (4 ways). The cars and the puzzles are different things, so nothing is counted twice: $3 + 4 = 7$ choices.

::: definition Ways {#def-ways}
A **way** (or a **choice**) is one complete answer to the question "what happens?". Two ways are different if the result is different. Counting the ways means counting every possible result exactly once.
:::

::: theorem The addition principle {#thm-add}
If something can be done in one of several **separate** groups of ways, with no way in two groups, then the number of ways is the **sum** of the sizes of the groups. With $a$ ways of one kind **or** $b$ ways of another kind, there are
$$
a + b \text{ ways.}
$$ {#eq-add}
:::

::: proof
Put all the ways in a line: first the $a$ ways of the first kind, then the $b$ ways of the second kind. Each way appears in the line exactly once, because no way belongs to both groups. Counting along the line gives $a$ and then $b$ more, so $a + b$ altogether.
:::

::: example Getting to the park {#ex-park}
From Sam's house to the park there are 2 bus routes, 3 walking paths and 1 cycle track. Sam uses one of them. In how many ways can Sam get to the park?
::: solution
A trip uses a bus route **or** a walking path **or** the cycle track. These are separate groups: no trip is in two of them.

By the addition principle: $2 + 3 + 1 = 6$ ways.
:::
:::

::: warning Separate groups only
The addition principle needs groups that do **not** overlap. If 5 children like football and 4 like tennis, there may not be 9 children who like a sport: a child who likes both is counted twice. Counting with overlaps needs one more step, in [[olympiad-counting-logic/overlaps]].
:::

## This and then that {#sec-and}

Back to Mia's suitcase. To make an outfit she makes **two** choices, one after the other: first a T-shirt, **and then** a pair of shorts.

Let's list them in rows, one row for each T-shirt:

| T-shirt | with black shorts | with white shorts |
|---|---|---|
| red | red + black | red + white |
| blue | blue + black | blue + white |
| green | green + black | green + white |

There are 3 rows and 2 outfits in each row, so $3 \times 2 = 6$ outfits.

::: widget array
rows: 3
cols: 2
rotate: false
caption: Each row is a T-shirt and each column is a pair of shorts, so each dot is one outfit. Add a row for a yellow T-shirt, or a column for a third pair of shorts. How many outfits now?
:::

::: theorem The multiplication principle {#thm-mult}
If a job is done in two steps, with $a$ ways to do the first step **and then** $b$ ways to do the second step (whatever happened in the first step), then the job can be done in
$$
a \times b \text{ ways.}
$$ {#eq-mult}
The same works for more steps: with $a$, $b$ and $c$ ways for three steps there are $a \times b \times c$ ways.
:::

::: proof
Make a table like Mia's: one row for each of the $a$ first choices. Each row holds the $b$ ways to finish the job. That is $a$ rows of $b$, which is $a \times b$, just like an array of dots. For a third step, each of these $a \times b$ ways can be finished in $c$ ways: $a \times b$ groups of $c$.
:::

::: example A lunch menu {#ex-menu}
The café offers 2 starters (soup or salad), 3 main courses and 2 fruit puddings. A meal has one of each. How many different meals are there?
::: solution
Three steps: choose a starter **and then** a main course **and then** a pudding.

By the multiplication principle: $2 \times 3 \times 2 = 12$ meals.
:::
:::

::: example Odd digits only {#ex-odd-digits}
How many three-digit numbers have only odd digits?
::: solution
The odd digits are $1, 3, 5, 7, 9$: there are 5 of them.

Build the number one digit at a time: the hundreds digit (5 ways), **and then** the tens digit (5 ways), **and then** the units digit (5 ways). Digits may repeat, as in $555$.

$5 \times 5 \times 5 = 125$ numbers.
:::
:::

::: quiz
A sandwich is made with one kind of bread (white or brown) and one filling (cheese, egg, tomato or ham). How many different sandwiches are there?
- [ ] 6
- [x] 8
- [ ] 16
::: solution
Choose the bread **and then** the filling: $2 \times 4 = 8$. Adding ($2 + 4 = 6$) would count choosing bread *or* a filling, but a sandwich needs both.
:::
:::

## Tree diagrams {#sec-tree}

Sometimes we want to *see* every way, not only count them. A tree diagram does both.

::: definition Tree diagram {#def-tree}
A **tree diagram** starts at one point. For the first step, draw one branch for each choice. From the end of each branch, draw one branch for each choice of the next step, and so on. Each path from the start to an end of the tree is one way, so the number of ends is the number of ways.
:::

::: example Three coins {#ex-coins}
You toss a coin three times and write down H for heads or T for tails each time. How many different results are there?
::: solution
Draw the tree. The first toss gives 2 branches, H and T. From each of them, the second toss gives 2 more branches: HH, HT, TH, TT. From each of those, the third toss gives 2 more:

HHH, HHT, HTH, HTT, THH, THT, TTH, TTT.

There are 8 ends, so there are **8** results. The multiplication principle agrees: $2 \times 2 \times 2 = 8$.
:::
:::

::: widget graph
nodes: Start@0,3.5; H@1,5.5; T@1,1.5; HH@2,6.5; HT@2,4.5; TH@2,2.5; TT@2,0.5; HHH@3,7; HHT@3,6; HTH@3,5; HTT@3,4; THH@3,3; THT@3,2; TTH@3,1; TTT@3,0
edges: Start-H; Start-T; H-HH; H-HT; T-TH; T-TT; HH-HHH; HH-HHT; HT-HTH; HT-HTT; TH-THH; TH-THT; TT-TTH; TT-TTT
caption: The tree for three coin tosses. Follow a path from Start to the right-hand side with your finger: each path is one result. Count the 8 ends.
:::

::: intuition When the choices change
A tree also works when the choices at a step depend on what happened before. Then the branches are not all the same size, and we add up the ends instead of multiplying.
:::

## Mixing the two rules {#sec-mix}

Real puzzles often need both rules: split the ways into separate cases (add), and count each case in steps (multiply).

::: example Roads between three towns {#ex-roads}
There are 3 roads from Ashby to Brook and 2 roads from Brook to Carlton. There is also 1 road straight from Ashby to Carlton. In how many ways can you drive from Ashby to Carlton without going through any town twice?
::: solution
There are two separate cases.

- **Through Brook:** choose a road to Brook (3 ways) and then a road to Carlton (2 ways): $3 \times 2 = 6$ ways.
- **Straight there:** 1 way.

The cases do not overlap, so add: $6 + 1 = 7$ ways.
:::
:::

::: example Numbers without repeats {#ex-no-repeat}
How many three-digit numbers can you make from the digits $0, 1, 2, 3$ if no digit is used twice?
::: solution
Start with the hardest step. The hundreds digit cannot be $0$, so it has 3 choices: $1$, $2$ or $3$.

The tens digit can be any of the 3 digits not used yet (now $0$ is allowed). The units digit can be either of the 2 digits left.

$3 \times 3 \times 2 = 18$ numbers.
:::
:::

::: remark Start with the fussy step
In [[#ex-no-repeat]] we chose the hundreds digit first because it has a special rule (not $0$). Doing the fussiest step first keeps the later steps simple.
:::

::: quiz
How many two-digit numbers have a tens digit of $1$ or $2$ and a units digit of $5$, $6$ or $7$?
- [ ] 5
- [x] 6
- [ ] 9
::: solution
Choose the tens digit (2 ways) and then the units digit (3 ways): $2 \times 3 = 6$. They are $15, 16, 17, 25, 26, 27$.
:::
:::

::: history The art of combinations
People have counted choices for a very long time. In 1666 the German thinker **Gottfried Wilhelm Leibniz**, who was then only about twenty, published a work in Latin on "the art of combinations": how to count all the ways of arranging and choosing things. Later he became one of the inventors of calculus.
:::

::: note For parents and teachers
Make the first examples real: lay out 3 T-shirts and 2 pairs of shorts (or toy clothes) and let the child build every outfit before learning the rule. Then ask "and then?" or "or?" for each new puzzle: "and then" means multiply, "or" means add. The commonest mistakes are adding when the steps happen one after the other, and forgetting special rules such as "a number cannot start with 0". These two rules are the base of the next chapter, [[olympiad-counting-logic/arrangements]].
:::

## Where this leads {#sec-next}

The multiplication principle counts orders of things and prize lists in [[olympiad-counting-logic/arrangements]]. When groups overlap, the addition principle needs a correction: see [[olympiad-counting-logic/overlaps]]. Later, these rules become the counting of permutations and combinations in [[olympiad-combinatorics-1/permutations-and-combinations]] and the counting of outcomes in probability, in [[probability-and-statistics/listing-outcomes]].

::: summary
- **Addition principle:** $a$ ways **or** $b$ separate ways gives $a + b$ ways.
- **Multiplication principle:** $a$ ways **and then** $b$ ways gives $a \times b$ ways; for three steps, $a \times b \times c$.
- A **tree diagram** shows every way as a path; the number of ends is the number of ways.
- Hard puzzles split into separate cases (add) and count each case in steps (multiply).
- Do the fussiest step first, for example "the first digit cannot be $0$".
:::

## Exercises {#sec-exercises}

::: exercise {#exr-hats level=1 check="12"}
Leo has 4 woolly hats and 3 scarves. He wears one hat and one scarf. How many different ways can he dress for the snow?
::: solution
Choose a hat **and then** a scarf, so multiply: $4 \times 3 = 12$ ways.
:::
:::

::: exercise {#exr-books level=1 check="8"}
A library shelf has 5 different story books and 3 different comics. Zoe borrows **one** of them. How many choices does she have?
::: solution
She takes a story book **or** a comic; no book is both. Add: $5 + 3 = 8$ choices.
:::
:::

::: exercise {#exr-coin-dice level=2 check="12"}
You toss a coin and roll an ordinary dice numbered 1 to 6. How many different results are there, such as "heads and 4"?
::: solution
The coin has 2 results **and then** the dice has 6: $2 \times 6 = 12$ results. A tree with 2 branches, each splitting into 6, has 12 ends.
:::
:::

::: exercise {#exr-even-digits level=2 check="20"}
How many two-digit numbers have two even digits?
::: solution
The tens digit cannot be $0$, so it is $2$, $4$, $6$ or $8$: 4 ways. The units digit can be $0, 2, 4, 6$ or $8$: 5 ways.

$4 \times 5 = 20$ numbers.
:::
:::

::: exercise {#exr-routes level=2 check="8"}
There are 2 paths from the farm to the bridge and 3 paths from the bridge to the mill. There are also 2 paths from the farm to the mill that do not go near the bridge. How many ways are there to walk from the farm to the mill without visiting a place twice?
::: solution
Two separate cases. Over the bridge: $2 \times 3 = 6$ ways. Not over the bridge: 2 ways. Add: $6 + 2 = 8$ ways.
:::
:::

::: exercise {#exr-four-digits level=3 check="24"}
How many three-digit numbers can you make from the digits $1, 2, 3, 4$ if no digit is used twice?
::: hint
How many choices for the first digit? How many are left for the second?
:::
::: solution
Hundreds digit: 4 choices. Tens digit: any of the 3 not used yet. Units digit: either of the 2 left.

$4 \times 3 \times 2 = 24$ numbers.
:::
:::

::: exercise {#exr-flags level=3 check="36"}
A flag has 3 horizontal stripes. Each stripe is red, white, blue or green, and two stripes that touch must have different colours (the top and bottom stripes do not touch, so they may match). How many different flags are there?
::: hint
Colour the stripes from the top. How many colours can the middle stripe have?
:::
::: solution
Top stripe: 4 colours. Middle stripe: any colour except the top one, 3 ways. Bottom stripe: any colour except the middle one, 3 ways (it may be the same as the top).

$4 \times 3 \times 3 = 36$ flags.
:::
:::

::: exercise {#exr-ten-pence level=3 check="10"}
In how many ways can you pay exactly 10p using 1p, 2p and 5p coins? (Only the number of each coin matters, not the order.)
::: hint
Split into cases by the number of 5p coins: 2, 1 or 0.
:::
::: solution
Split into separate cases and add.

- Two 5p coins: that is 10p already. 1 way.
- One 5p coin: 5p is left to pay with 2p and 1p coins. It can use 0, 1 or 2 coins of 2p, and 1p coins make up the rest. 3 ways.
- No 5p coin: 10p from 2p and 1p coins. It can use 0, 1, 2, 3, 4 or 5 coins of 2p. 6 ways.

$1 + 3 + 6 = 10$ ways.
:::
:::

::: exercise {#exr-digit-sum level=3 check="6"}
How many three-digit numbers have digits that add up to $3$?
::: hint
Sort by the hundreds digit, which can be $1$, $2$ or $3$.
:::
::: solution
Sort into cases by the hundreds digit.

- Hundreds digit $3$: the other digits add to $0$: $300$. 1 number.
- Hundreds digit $2$: the other digits add to $1$: $210$, $201$. 2 numbers.
- Hundreds digit $1$: the other digits add to $2$: $120$, $111$, $102$. 3 numbers.

$1 + 2 + 3 = 6$ numbers.
:::
:::

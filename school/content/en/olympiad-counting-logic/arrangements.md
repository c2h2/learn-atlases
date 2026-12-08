Ava, Ben and Cal run a race. Nobody ties. In how many different orders can they finish? Ava could win, or Ben, or Cal, and for each winner there are two ways for the others to come second and third. Here are all of them: ABC, ACB, BAC, BCA, CAB, CBA. That is 6 orders. Now five friends meet at a party and everyone shakes hands with everyone else once. How many handshakes are there? Is it the same kind of puzzle? In this lesson we count **orders**, and then we learn what to do when the order does **not** matter.

## Putting things in a row {#sec-row}

::: definition Arrangement {#def-arrangement}
An **arrangement** of some things is a way of putting them in order: in a row, in a queue, or first, second, third. Two arrangements are different if some place holds a different thing.
:::

To count arrangements, fill the places one at a time and use the multiplication principle from [[olympiad-counting-logic/ways-of-counting]].

::: theorem Arranging everything in a row {#thm-row}
Different things can be put in a row in
$$
n \times (n - 1) \times \dots \times 2 \times 1
$$ {#eq-row}
ways, where $n$ is the number of things. Mathematicians write this product as $n!$ and say "$n$ **factorial**". So $3! = 3 \times 2 \times 1 = 6$ and $4! = 4 \times 3 \times 2 \times 1 = 24$.
:::

::: proof
Fill the places from left to right. Any of the $n$ things can go first. Then $n - 1$ things are left for the second place, then $n - 2$ for the third, and so on, until only 1 thing is left for the last place. Each step has that many choices whatever happened before, so by the multiplication principle we multiply them all.
:::

::: example A queue of four {#ex-queue}
Four children line up for the slide. In how many different orders can they stand?
::: solution
First place: 4 choices. Second place: 3 children left. Third place: 2 left. Last place: 1 left.

$4 \times 3 \times 2 \times 1 = 24$ orders.
:::
:::

::: example Medals {#ex-medals}
Seven runners take part in a race. In how many ways can the gold, silver and bronze medals be given out? (Nobody ties.)
::: solution
This time we fill only 3 places, not 7.

Gold: any of the 7 runners. Silver: any of the 6 others. Bronze: any of the 5 left.

$7 \times 6 \times 5 = 210$ ways.
:::
:::

::: quiz
How many different "words" (they need not make sense) can you make by putting the letters of CAT in a row?
- [ ] 3
- [x] 6
- [ ] 9
::: solution
3 choices for the first letter, 2 for the second, 1 for the last: $3 \times 2 \times 1 = 6$. They are CAT, CTA, ACT, ATC, TCA, TAC.
:::
:::

## Handshakes {#sec-handshakes}

Five friends meet and every two of them shake hands once. Each person shakes 4 hands, and there are 5 people, so is the answer $5 \times 4 = 20$? Let's draw it. Put the 5 friends as dots and draw a line for each handshake.

::: widget graph
nodes: Ava@0,1; Ben@0.95,0.31; Cal@0.59,-0.81; Dan@-0.59,-0.81; Eve@-0.95,0.31
edges: Ava-Ben; Ava-Cal; Ava-Dan; Ava-Eve; Ben-Cal; Ben-Dan; Ben-Eve; Cal-Dan; Cal-Eve; Dan-Eve
caption: Each line is one handshake. Count the lines: there are 10, not 20. Each person has 4 lines, but each line has two ends.
:::

When we said "5 people shake 4 hands each", every handshake was counted **twice**: Ava–Ben was counted once for Ava and once for Ben. So the true number is half of 20, which is 10.

::: theorem The handshake rule {#thm-handshake}
If $n$ people each shake hands once with every other person, the number of handshakes is
$$
\frac{n \times (n - 1)}{2}.
$$ {#eq-handshake}
:::

::: proof
Each of the $n$ people shakes $n - 1$ hands, which gives $n \times (n - 1)$. But every handshake has two people in it, so it was counted twice, once for each of them. Halving gives the true number.
:::

::: example A football league {#ex-league}
Ten teams play in a league. Each team plays every other team once. How many matches are played?
::: solution
A match is like a handshake between two teams. By [[#thm-handshake]], with $n = 10$:
$$
\frac{10 \times 9}{2} = \frac{90}{2} = 45 \text{ matches.}
$$
:::
:::

::: example Working backwards {#ex-backwards}
At a party there were 28 handshakes, and every two guests shook hands once. How many guests were there?
::: solution
We need $n \times (n - 1) \div 2 = 28$, so $n \times (n - 1) = 56$. Two whole numbers next to each other that multiply to 56: $8 \times 7 = 56$. So there were **8** guests.

Check: $8 \times 7 \div 2 = 28$. ✓
:::
:::

::: example Diagonals of a hexagon {#ex-hexagon}
A **diagonal** of a shape joins two corners that are not next to each other. How many diagonals does a hexagon have?
::: solution
From each of the 6 corners, lines go to the other 5 corners. Two of them are sides (to the neighbours), so 3 are diagonals. That gives $6 \times 3 = 18$, but each diagonal was counted from both of its ends. So there are $18 \div 2 = 9$ diagonals.
:::
:::

::: widget polygon
sides: 6
diagonals: true
caption: A hexagon with all its diagonals. From each corner, 3 diagonals go out. Count all 9. Try 5 sides and then 8 sides: can you predict the number first?
:::

## Choosing a team {#sec-teams}

A handshake is really a **choice of 2 people**, where the order does not matter: "Ava and Ben" is the same handshake as "Ben and Ava". The same idea counts teams.

::: definition Choice (or selection) {#def-choice}
A **choice** (or **selection**) of some things from a group is a set of things where the order does not matter. Choosing Ava, Ben and Cal is the same team as choosing Cal, Ava and Ben.
:::

::: theorem Counting choices {#thm-choose}
To count the ways to choose some things when the order does not matter:

1. count the ways to pick them **in order**;
2. divide by the number of orders of the things chosen.
:::

::: proof
Every team can be picked in order in the same number of ways: a team of 3 can be picked in $3 \times 2 \times 1 = 6$ orders. So the ordered count counts every team the same number of times. Dividing by that number counts every team once.
:::

::: example A team of three {#ex-team}
Five children want to play, but the boat holds only 3. In how many ways can the 3 sailors be chosen?
::: solution
In order: $5 \times 4 \times 3 = 60$ ways.

Each team of 3 appears in $3 \times 2 \times 1 = 6$ of these orders.

So there are $60 \div 6 = 10$ teams.

There is a nice check: choosing 3 to go in the boat is the same as choosing the 2 who stay behind, and that is like handshakes among 5 people: $5 \times 4 \div 2 = 10$. ✓
:::
:::

::: warning Does the order matter?
Before you count, ask: does it matter **who** is first? Choosing a captain and a vice-captain from 5 children: order matters (Ava as captain with Ben as vice is not the same as the other way round), so $5 \times 4 = 20$ ways. Choosing 2 children to carry the bag: order does not matter, so $20 \div 2 = 10$ ways. Mixing these up is the most common mistake.
:::

::: example Glued together {#ex-glued}
Five children sit on a bench. Ava and Ben want to sit next to each other. How many seating orders are there?
::: solution
Glue Ava and Ben together into one "double child". Now there are 4 things to arrange: the pair and the other 3 children. That gives $4 \times 3 \times 2 \times 1 = 24$ orders.

But inside the pair, Ava can be on the left or on the right: 2 ways.

$24 \times 2 = 48$ orders.
:::
:::

::: quiz
Six children each send one birthday card to every other child in the group. How many cards are sent?
- [ ] 15
- [x] 30
- [ ] 36
::: solution
Here order **matters**: Ava sending to Ben is a different card from Ben sending to Ava. Each of the 6 children sends 5 cards: $6 \times 5 = 30$. (If they shook hands instead, it would be $30 \div 2 = 15$.)
:::
:::

::: history Choosing flavours
About the year 1150 the Indian mathematician **Bhaskara II** wrote *Lilavati*, a book of arithmetic full of puzzles. It gives rules for counting the ways to choose some things from a group, such as choosing flavours to mix in a dish.
:::

::: note For parents and teachers
Act the puzzles out: line up toys and swap them, or let family members really shake hands while someone tallies. Ask "does the order matter?" every time; children often say yes for handshakes until they see that Ava–Ben and Ben–Ava are one handshake. Expect $5 \times 4 = 20$ for handshakes among 5 people, and let the drawing correct it. The factorial and the "choose" numbers come back in [[olympiad-combinatorics-1/permutations-and-combinations]].
:::

## Where this leads {#sec-next}

Arrangements are called **permutations** and choices are called **combinations**; [[olympiad-combinatorics-1/permutations-and-combinations]] gives them names and formulas, and [[olympiad-combinatorics-1/paths-and-pascal]] finds the choice numbers in Pascal's triangle. Drawings of dots and lines like the handshake picture are called graphs, and they appear again in [[olympiad-combinatorics-2]].

::: summary
- An **arrangement** puts things in order; $n$ things can be arranged in $n! = n \times (n - 1) \times \dots \times 1$ ways.
- To fill only some places (gold, silver, bronze from 7), multiply just that many choices: $7 \times 6 \times 5$.
- **Handshakes** among $n$ people: $n \times (n - 1) \div 2$, because each one is counted twice.
- A **choice** (team) ignores order: count in order, then divide by the number of orders of the team.
- Always ask first: does the order matter?
- Things that must stay together can be glued into one, then unglued.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-toys level=1 check="6"}
In how many orders can you put a teddy, a robot and a ball in a row on a shelf?
::: solution
3 choices for the first place, 2 for the second, 1 for the last: $3 \times 2 \times 1 = 6$.
:::
:::

::: exercise {#exr-six-hands level=1 check="15"}
Six children each shake hands once with every other child. How many handshakes are there?
::: solution
Each child shakes 5 hands: $6 \times 5 = 30$. Every handshake was counted twice, so there are $30 \div 2 = 15$.
:::
:::

::: exercise {#exr-podium level=2 check="120"}
Six dogs run in a race. In how many ways can the first, second and third places be filled? (Nobody ties.)
::: solution
Order matters. First: 6 choices, second: 5, third: 4. $6 \times 5 \times 4 = 120$ ways.
:::
:::

::: exercise {#exr-star level=2 check="24"}
How many different arrangements of the letters of STAR are there (they need not be real words)?
::: solution
Four different letters in a row: $4 \times 3 \times 2 \times 1 = 24$.
:::
:::

::: exercise {#exr-fruit level=2 check="15"}
A fruit bowl holds an apple, a pear, a banana, a plum, an orange and a peach. Rosa picks 2 fruits for her lunch box. How many different pairs can she pick?
::: solution
In order: $6 \times 5 = 30$. A pair does not depend on the order (apple and pear is the same as pear and apple), so each pair was counted twice: $30 \div 2 = 15$ pairs.
:::
:::

::: exercise {#exr-45-hands level=3 check="10"}
At a meeting every two people shook hands once. There were 45 handshakes. How many people were at the meeting?
::: hint
$n \times (n - 1)$ must be $2 \times 45$.
:::
::: solution
$n \times (n - 1) \div 2 = 45$, so $n \times (n - 1) = 90$. Two neighbouring whole numbers that multiply to 90 are $10$ and $9$. So there were **10** people. Check: $10 \times 9 \div 2 = 45$.
:::
:::

::: exercise {#exr-octagon level=3 check="20"}
How many diagonals does an octagon (8 sides) have?
::: hint
From each corner, how many lines to other corners are not sides?
:::
::: solution
From each corner there are 7 other corners; 2 of them are neighbours (joined by sides), so 5 diagonals start there. $8 \times 5 = 40$ counts every diagonal from both ends, so there are $40 \div 2 = 20$ diagonals.
:::
:::

::: exercise {#exr-books-3 level=3 check="35"}
Seven different books are on a shelf. In how many ways can you choose 3 of them to take on holiday?
::: hint
Count in order first. Then ask how many orders each set of 3 books has.
:::
::: solution
In order: $7 \times 6 \times 5 = 210$. Each set of 3 books can be picked in $3 \times 2 \times 1 = 6$ orders, so each set was counted 6 times. $210 \div 6 = 35$ ways.
:::
:::

::: exercise {#exr-apart level=3 check="72"}
Five children sit on a bench. Ava and Ben must **not** sit next to each other. How many seating orders are there?
::: hint
Count all orders, then take away the ones where they are together, from [[#ex-glued]].
:::
::: solution
All orders: $5 \times 4 \times 3 \times 2 \times 1 = 120$. Orders with Ava and Ben together: 48 ([[#ex-glued]]). Every order is either "together" or "apart", so the number apart is $120 - 48 = 72$.

Counting what you do **not** want and taking it away is a powerful trick; it is called **complementary counting**.
:::
:::

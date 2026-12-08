A bike lock has a four-digit code, each digit from $0$ to $9$. How many codes contain at least one $7$?

You could try to count them directly: codes with a $7$ in the first place, codes with a $7$ in the second place, … but then a code like $7717$ is counted three times, and sorting that out is a mess. Turn the question round instead. There are $10^4 = 10\,000$ codes altogether, and the codes with **no** $7$ have $9$ choices for each digit, so there are $9^4 = 6561$ of them. Every other code has at least one $7$: that is $10\,000 - 6561 = 3439$ codes.

That trick — count what you do not want and subtract — is called **complementary counting**. In this chapter we collect it together with the other workhorses of competition counting: splitting into cases, gluing objects together, putting objects into gaps, and the beautiful method of stars and bars. Each is simple on its own; the art is in choosing the right one, and you will learn that by doing many problems.

## Splitting into cases

When a problem has several different situations, count each situation separately and add.

::: theorem The addition principle {#thm-add}
If every outcome falls into exactly one of several cases, and the cases have $a$, $b$, $c$, … outcomes, then the total number of outcomes is $a + b + c + \cdots$.
:::

::: proof
Each outcome is counted in exactly one case: it is not missed (every outcome falls into some case) and not counted twice (no outcome falls into two cases). So adding the case counts counts each outcome exactly once.
:::

The two conditions in the rule are the whole difficulty of casework: the cases must **cover everything** and **not overlap**. The safest way to make sure is to split by the value of one well-chosen quantity — the number of some coin, the largest side, the first digit — because every outcome has exactly one value of it.

::: example Making 50p {#ex-coins}
In how many ways can you make $50$p using $5$p, $10$p and $20$p coins? (Only the numbers of each coin matter, not their order.)
::: solution
**Idea:** split into cases by the number of $20$p coins, the biggest coin, because that leaves the fewest cases.

- *No $20$p coins:* we must make $50$p from $5$p and $10$p. The number of $10$p coins can be $0, 1, 2, 3, 4$ or $5$, and the rest is made up with $5$p coins: $6$ ways.
- *One $20$p coin:* $30$p is left; $0$ to $3$ coins of $10$p: $4$ ways.
- *Two $20$p coins:* $10$p is left; $0$ or $1$ coin of $10$p: $2$ ways.

Three $20$p coins would be too much. By [[#thm-add]] the total is $6 + 4 + 2 = 12$ ways.
:::
:::

::: example Triangles with whole-number sides {#ex-triangles}
How many different triangles have whole-number side lengths and perimeter $12$? (Triangles with the same three side lengths count as the same.)
::: solution
**Idea:** list the sides in order $a \le b \le c$, so that each triangle is written exactly once, and split by the largest side $c$.

A triangle exists exactly when the two shorter sides add up to more than the longest: $a + b > c$. Since $a + b = 12 - c$, this means $12 - c > c$, so $c < 6$. Also $c$ is the largest of three numbers adding to $12$, so $c \ge 4$. So $c = 4$ or $c = 5$.

- $c = 5$: $a + b = 7$ with $a \le b \le 5$: $(2, 5)$ and $(3, 4)$. Two triangles: $(2, 5, 5)$ and $(3, 4, 5)$.
- $c = 4$: $a + b = 8$ with $a \le b \le 4$: only $(4, 4)$. One triangle: $(4, 4, 4)$.

So there are $3$ triangles.
:::
:::

::: warning Overlapping cases
If the cases overlap, adding counts some outcomes twice. "Numbers from $1$ to $100$ that are even, plus numbers that are multiples of $3$" gives $50 + 33 = 83$, but $6, 12, 18, \dots$ were counted in both cases. Either choose cases that cannot overlap (split by a single quantity), or correct for the overlap as in [[#rem-ie]].
:::

## Counting the complement

::: theorem Complementary counting {#thm-complement}
If there are $N$ outcomes altogether, and $M$ of them have some property, then $N - M$ do **not** have it.
:::

::: proof
Every outcome either has the property or does not, never both. By [[#thm-add]] with these two cases, $N = M + (\text{number without the property})$. Subtract $M$.
:::

The rule is almost too simple to state; its power is in noticing *when* to use it. The signal words are **at least one**, **not all**, **some … are different**: the complement of "at least one $7$" is "no $7$ at all", which the multiplication principle counts at once.

::: example At least one 7 {#ex-seven}
How many four-digit numbers (from $1000$ to $9999$) contain at least one digit $7$?
::: solution
**Idea:** count the four-digit numbers with no $7$ and subtract from all four-digit numbers.

There are $9999 - 1000 + 1 = 9000$ four-digit numbers. Those with no $7$: the first digit is one of $1, \dots, 9$ except $7$ ($8$ choices), and each other digit one of $0, \dots, 9$ except $7$ ($9$ choices each). That is $8 \times 9 \times 9 \times 9 = 5832$. So the answer is $9000 - 5832 = 3168$.
:::
:::

::: example A committee with at least one girl {#ex-girl}
A group has $4$ girls and $5$ boys. How many committees of $3$ contain at least one girl?
::: solution
**Idea:** the complement of "at least one girl" is "all boys".

All committees: $\binom{9}{3} = 84$. All-boy committees: $\binom{5}{3} = 10$. So $84 - 10 = 74$ committees contain at least one girl.

Casework gives the same: exactly one girl $\binom41\binom52 = 40$, exactly two $\binom42\binom51 = 30$, exactly three $\binom43 = 4$, and $40 + 30 + 4 = 74$.
:::
:::

::: warning "Choose one first" overcounts
A tempting wrong method for [[#ex-girl]]: "make sure there is a girl by choosing one first ($4$ ways), then choose the other two members from the remaining $8$ people ($\binom82 = 28$ ways): $4 \times 28 = 112$." This is too big, because a committee with two girls, say Ada, Beth and Carl, is counted twice — once with Ada as "the girl chosen first" and once with Beth. A committee with three girls is counted three times. Indeed $40 + 2 \times 30 + 3 \times 4 = 112$. When you see "at least one", reach for the complement.
:::

::: quiz
A coin is tossed $5$ times and the sequence of heads and tails is written down. How many sequences contain at least one head?
- [ ] $5$
- [ ] $16$
- [x] $31$
- [ ] $32$
::: solution
There are $2^5 = 32$ sequences, and exactly one of them (TTTTT) has no head. So $32 - 1 = 31$.
:::
:::

::: remark Two overlapping properties {#rem-ie}
When we want outcomes with *neither* of two properties $A$ and $B$, the complement is "$A$ or $B$", and to count that we must not count the overlap twice:

$$
\#(A \text{ or } B) = \#A + \#B - \#(A \text{ and } B).
$$

For the numbers $1$ to $100$: $50$ are even, $33$ are multiples of $3$, and $16$ are both (the multiples of $6$). So $50 + 33 - 16 = 67$ are even or a multiple of $3$, and $100 - 67 = 33$ are neither. This is the **inclusion–exclusion principle** from [[olympiad-counting-logic/overlaps]]; its general form is in [[olympiad-combinatorics-2/inclusion-exclusion]].
:::

::: widget venn
sets: 2
expr: (A | B)'
labels: A; B
caption: Let $A$ be the even numbers from $1$ to $100$ and $B$ the multiples of $3$. The shaded region is *neither $A$ nor $B$*: the complement of $A \cup B$. Type `A | B` to see the region counted by $\#A + \#B - \#(A \cap B)$, and `A & B` for the overlap that would otherwise be counted twice.
:::

## Together and apart: gluing and gaps

Many problems ask for arrangements in which certain objects must sit **together**, or must **not** sit together. Each has its own trick.

::: algorithm Gluing {#alg-glue}
To count arrangements in which certain objects are next to each other: glue them into one block, count the arrangements of the block and the other objects, then multiply by the number of arrangements inside the block.
:::

::: algorithm Gaps {#alg-gaps}
To count arrangements in which no two of certain objects are next to each other: first arrange the other objects; then place the special objects into the gaps between them and at the two ends, at most one per gap.
:::

Why the gap method works: if each special object sits in a different gap, there is at least one ordinary object between any two of them, so no two are neighbours; and every arrangement with no two special objects together arises in exactly one way from this process (read off the ordinary objects in order, and which gaps the special ones occupy).

::: example Side by side {#ex-glue}
Six people stand in a row. In how many orders can they stand (a) if Ada and Ben must stand next to each other, (b) if they must not?
::: solution
**Idea:** glue for (a); complement of (a) for (b).

(a) Glue Ada and Ben into one block. Now there are $5$ "objects" — the block and the other $4$ people — arranged in $5! = 120$ ways. Inside the block, the order is AB or BA: $2$ ways. Total $2 \times 120 = 240$.

(b) All orders: $6! = 720$. Subtract those in (a): $720 - 240 = 480$.
:::
:::

::: example No two girls together {#ex-gaps}
$5$ boys and $3$ girls stand in a row. In how many ways can they stand if no two girls are next to each other?
::: solution
**Idea:** arrange the boys first, then drop the girls into the gaps.

The boys stand in a row in $5! = 120$ ways. They make $6$ gaps: one before the first boy, four between boys, one after the last:

$$
\_\ B\ \_\ B\ \_\ B\ \_\ B\ \_\ B\ \_
$$

The $3$ girls must go into $3$ different gaps, and the girls are different people, so the order matters: ${}^6P_3 = 6 \times 5 \times 4 = 120$ ways. By the multiplication principle the answer is $120 \times 120 = 14\,400$.
:::
:::

## Sharing out identical objects: stars and bars

In how many ways can $10$ identical apples be shared among $3$ children (some children may get none)? Since the apples are identical, a sharing is just a list of three numbers adding to $10$, such as $(3, 0, 7)$. Here is a wonderful way to see these lists. Draw the $10$ apples as stars in a row, and put $2$ bars among them to split the row into three parts — the first child's, the second's and the third's:

$$
\star\star\star \mid\ \mid \star\star\star\star\star\star\star \quad\longleftrightarrow\quad (3, 0, 7).
$$

Every sharing gives exactly one such row of $10$ stars and $2$ bars, and every such row gives exactly one sharing. And a row of $12$ symbols, $2$ of which are bars, is fixed by choosing the $2$ places for the bars: $\binom{12}{2} = 66$ ways.

::: theorem Stars and bars {#thm-stars}
The number of ways to share $n$ identical objects among $k$ people (some may get none) — equivalently, the number of solutions of $x_1 + x_2 + \dots + x_k = n$ in whole numbers $x_i \ge 0$ — is

$$
\binom{n + k - 1}{k - 1}.
$$ {#eq-stars}

If every person must get at least one object, the number is $\dbinom{n - 1}{k - 1}$.
:::

::: proof
Match each solution with a row of $n$ stars and $k - 1$ bars: $x_1$ stars, a bar, $x_2$ stars, a bar, …, a bar, $x_k$ stars. Different solutions give different rows, and every row of $n$ stars and $k - 1$ bars comes from a solution (count the stars between the bars). So the solutions are counted by the rows. A row has $n + k - 1$ places, and it is fixed by choosing which $k - 1$ of them hold bars: $\binom{n + k - 1}{k - 1}$ ways.

If everyone must get at least one, first give each person one object. That leaves $n - k$ objects to share freely among $k$ people, in $\binom{(n - k) + k - 1}{k - 1} = \binom{n - 1}{k - 1}$ ways.
:::

For the apples with every child getting at least one: $\binom{9}{2} = 36$ ways.

::: intuition Why we do not divide
The apples are identical, but the children are not: $(3, 0, 7)$ and $(7, 0, 3)$ are different sharings. Stars and bars counts *ordered* lists of numbers. If the people were identical too — if we only cared about the sizes of the piles, like the sides of the triangles in [[#ex-triangles]] — the answer would be different, and casework is usually the way to go.
:::

::: example Digits adding to 5 {#ex-digit-sum}
How many three-digit numbers have digits that add up to $5$?
::: solution
**Idea:** a three-digit number is a solution of $a + b + c = 5$ with $a \ge 1$ (the first digit) and $b, c \ge 0$. Fix the condition $a \ge 1$ by a substitution.

Every digit is at most $5$ here, so the condition "a digit is at most $9$" never bites. Put $a' = a - 1 \ge 0$. Then $a' + b + c = 4$ with all three unknowns $\ge 0$. By [[#thm-stars]] with $n = 4$, $k = 3$ there are $\binom{6}{2} = 15$ solutions, so $15$ numbers: $104, 113, 122, 131, 140, 203, \dots, 500$.
:::
:::

::: quiz
In how many ways can $7$ identical stickers be shared among $4$ children if every child gets at least one?
- [ ] $35$
- [x] $20$
- [ ] $84$
- [ ] $120$
::: solution
Give each child one sticker first; $3$ are left to share freely among $4$ children: $\binom{3 + 3}{3} = \binom{6}{3} = 20$. Equivalently $\binom{7 - 1}{4 - 1} = \binom63 = 20$.
:::
:::

::: remark Choosing a technique
A rough guide. *"At least one"* or *"not all"*: try the complement. *A few different situations*: split into cases by one quantity. *"Together"*: glue. *"Not next to each other"*: gaps. *Identical objects into different boxes*, or *whole-number solutions of a sum*: stars and bars. And in every problem: check your method on a small case you can list by hand.
:::

::: history
The general formula for the number of combinations, $\binom{n}{r} = \frac{n(n - 1) \cdots (n - r + 1)}{1 \cdot 2 \cdots r}$, appears in the *Ganita-sara-sangraha* of the Indian mathematician Mahavira, written around 850. The name "stars and bars" for the method of [[#thm-stars]] became widely known through William Feller's textbook *An Introduction to Probability Theory and Its Applications* (1950), where it is used to count the ways of putting indistinguishable balls into cells — a question that matters in physics, where some particles behave exactly like identical balls.
:::

## Where this leads

Complementary counting and casework are the daily bread of the probability questions in [[olympiad-combinatorics-1/probability-puzzles]]. The idea behind stars and bars — matching what we want to count, one to one, with something easier — returns in [[olympiad-combinatorics-1/paths-and-pascal]], where selections become paths, and is developed in [[olympiad-combinatorics-2/double-counting]]. Overlaps of three or more properties are handled by [[olympiad-combinatorics-2/inclusion-exclusion]].

::: summary
- **Casework** ([[#thm-add]]): split into cases that cover everything and do not overlap, ideally by the value of a single quantity, and add.
- **Complement** ([[#thm-complement]]): for "at least one", count "none" and subtract from the total. Choosing "one first" overcounts.
- **Gluing**: objects that must be together form one block; multiply by the arrangements inside it.
- **Gaps**: for "no two together", arrange the others first and place the special objects into different gaps.
- **Stars and bars** ([[#thm-stars]]): $n$ identical objects among $k$ people in $\binom{n + k - 1}{k - 1}$ ways, or $\binom{n - 1}{k - 1}$ if each gets at least one.
- Always check a method on a small case.
:::

## Exercises

::: exercise At least one head {level=1 check="63"}
A coin is tossed $6$ times. How many of the possible sequences of heads and tails contain at least one head?
::: solution
**Idea:** complement. There are $2^6 = 64$ sequences, and only TTTTTT has no head, so $64 - 1 = 63$.
:::
:::

::: exercise Friends together {level=1 check="10080"}
In how many ways can $8$ people stand in a row if two particular friends must stand next to each other?
::: solution
**Idea:** glue the friends into one block. The block and the other $6$ people make $7$ objects: $7! = 5040$ orders. The friends can stand in $2$ orders within the block: $2 \times 5040 = 10\,080$.
:::
:::

::: exercise A repeated digit {level=2 check="252"}
How many three-digit numbers have at least two equal digits?
::: solution
**Idea:** the complement of "at least two equal digits" is "all three digits different".

There are $900$ three-digit numbers. Those with three different digits: $9$ choices for the first digit (not $0$), $9$ for the second (not the first), $8$ for the third: $9 \times 9 \times 8 = 648$. So $900 - 648 = 252$ numbers have a repeated digit.
:::
:::

::: exercise Triangles with perimeter 15 {level=2 check="7"}
How many different triangles have whole-number side lengths and perimeter $15$?
::: solution
**Idea:** as in [[#ex-triangles]], write the sides as $a \le b \le c$ and split by $c$.

We need $a + b > c$, that is $15 - c > c$, so $c \le 7$; and $c \ge 5$ because $c$ is the largest of three numbers adding to $15$.

- $c = 7$: $a + b = 8$, $a \le b \le 7$: $(1, 7), (2, 6), (3, 5), (4, 4)$ — $4$ triangles.
- $c = 6$: $a + b = 9$, $a \le b \le 6$: $(3, 6), (4, 5)$ — $2$ triangles.
- $c = 5$: $a + b = 10$, $a \le b \le 5$: $(5, 5)$ — $1$ triangle.

Total $4 + 2 + 1 = 7$.
:::
:::

::: exercise Marbles in boxes {level=2 check="455"}
In how many ways can $12$ identical marbles be put into $4$ different boxes (boxes may stay empty)?
::: solution
**Idea:** stars and bars with $n = 12$ stars and $k - 1 = 3$ bars: $\binom{15}{3} = \dfrac{15 \times 14 \times 13}{6} = 455$.
:::
:::

::: exercise At least two each {level=3 check="120"}
How many solutions does $a + b + c = 20$ have in whole numbers with $a, b, c \ge 2$?
::: hint
Put $a' = a - 2$, and similarly for $b$ and $c$.
:::
::: solution
**Idea:** give each unknown its minimum first, then share the rest freely.

With $a' = a - 2$, $b' = b - 2$, $c' = c - 2$, all $\ge 0$, the equation becomes $a' + b' + c' = 14$. By [[#thm-stars]] there are $\binom{14 + 2}{2} = \binom{16}{2} = 120$ solutions.
:::
:::

::: exercise No neighbours {level=3 check="56"}
In how many ways can three numbers be chosen from $1, 2, \dots, 10$ so that no two of the chosen numbers are consecutive?
::: hint
Think of the $7$ numbers *not* chosen as boys standing in a row, and the $3$ chosen ones as girls who must go into different gaps.
:::
::: solution
**Idea:** the gaps method, for identical objects.

Write the ten numbers in order and mark the chosen ones. The $7$ unchosen numbers form a row with $8$ gaps (including the two ends); no two chosen numbers are consecutive exactly when they lie in different gaps, at most one per gap. The chosen numbers have no order of their own (their position in the row decides which number each is), so we only choose which $3$ of the $8$ gaps are used: $\binom{8}{3} = 56$.

*Another view:* if the chosen numbers are $a < b < c$, then $a < b - 1 < c - 2$ are three *different* numbers from $1$ to $8$, and every choice of three different numbers from $1$ to $8$ arises this way. So again $\binom83 = 56$.
:::
:::

::: exercise A fair limit {level=3 check="21"}
In how many ways can $10$ identical apples be shared among $3$ children so that no child gets more than $5$?
::: hint
Count all sharings, then the ones in which some child gets $6$ or more. Can two children both get $6$ or more?
:::
::: solution
**Idea:** complement plus stars and bars.

All sharings: $\binom{12}{2} = 66$. Sharings in which the first child gets at least $6$: give her $6$ first, then share the remaining $4$ freely among $3$: $\binom{6}{2} = 15$. The same for the second and the third child. No sharing has two children with $6$ or more, since $6 + 6 > 10$, so these $3 \times 15 = 45$ "bad" sharings are all different. The answer is $66 - 45 = 21$.
:::
:::

::: exercise Boys and girls alternate {level=2 check="1152"}
$4$ boys and $4$ girls stand in a row so that boys and girls alternate. In how many ways can they stand?
::: solution
**Idea:** first decide the pattern, then fill the places of each kind.

The row is either BGBGBGBG or GBGBGBGB: $2$ patterns. In either pattern the boys fill their $4$ places in $4! = 24$ ways and the girls theirs in $24$ ways. Total $2 \times 24 \times 24 = 1152$.
:::
:::

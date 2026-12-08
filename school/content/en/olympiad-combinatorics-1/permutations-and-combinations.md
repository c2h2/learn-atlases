Eight runners line up for a race. How many different ways can the gold, silver and bronze medals be awarded? And if, instead, the coach simply picks three of the eight runners for a relay squad, how many different squads are possible?

The two questions sound almost the same, but they have different answers: $336$ and $56$. In the first, *order matters* — Ada winning gold and Ben silver is different from Ben gold and Ada silver. In the second it does not — the squad {Ada, Ben, Cara} is one squad, however you list it. Learning to see which kind of question you are facing, and counting both kinds without listing, is the first skill of combinatorics. This chapter builds it from one simple idea: multiplication.

## Counting by multiplying

Suppose you have $3$ T-shirts and $4$ pairs of shorts. For each T-shirt there are $4$ choices of shorts, so there are $3 \times 4 = 12$ outfits. Drawn as a grid — T-shirts as rows, shorts as columns — the outfits are the $12$ dots of a $3 \times 4$ array.

::: theorem The multiplication principle {#thm-mult}
If a task is done in stages, the first stage can be done in $a$ ways, and *whatever happens in the first stage* the second can be done in $b$ ways, then the whole task can be done in $a \times b$ ways. The same holds for more stages: $a \times b \times c \times \cdots$.
:::

::: proof
List the ways as a table: one row for each of the $a$ choices at the first stage, and in each row the $b$ ways to finish. Every way of doing the task appears exactly once, in the row of its first choice. There are $a$ rows of $b$ entries, so $a \times b$ in total. For more stages, apply the same argument again: the first two stages together are one stage with $ab$ ways, and so on.
:::

::: widget array
rows: 3
cols: 4
caption: Each dot is one outfit: the row is the T-shirt, the column is the pair of shorts. Change the numbers of rows and columns and see that the number of outfits is always rows × columns. Press *Turn round* — listing by shorts first gives the same count.
:::

The words "whatever happens in the first stage" matter. The *number* of choices at the second stage must not depend on the first choice, even though the choices themselves may. When we choose a captain and then a vice-captain from $11$ players, the list of possible vice-captains changes with the captain, but there are always $10$ of them, so there are $11 \times 10 = 110$ ways.

::: definition Factorial {#def-factorial}
For a whole number $n \ge 1$, **$n$ factorial** is the product

$$
n! = n \times (n - 1) \times (n - 2) \times \cdots \times 2 \times 1.
$$

We also define $0! = 1$.
:::

The first few are $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$, and they grow very fast: $10! = 3\,628\,800$. A useful habit is to notice that $n! = n \times (n - 1)!$, so for example $\dfrac{10!}{8!} = 10 \times 9 = 90$ — never work out both factorials in full.

::: theorem Arranging everything {#thm-arrange}
$n$ different objects can be arranged in a row in exactly $n!$ ways.
:::

::: proof
Fill the places one at a time. The first place can hold any of the $n$ objects; whatever is chosen, the second place can hold any of the $n - 1$ that are left; then $n - 2$, and so on, until the last place has $1$ object left for it. By [[#thm-mult]] the number of arrangements is $n \times (n - 1) \times \cdots \times 1 = n!$.
:::

The value $0! = 1$ fits this rule: there is exactly one way to arrange nothing — do nothing. It will also make the formulas below work without exceptions.

::: example Numbers with different digits {#ex-digits}
How many four-digit numbers have four different digits?
::: solution
**Idea:** fill the digits from left to right and multiply, dealing with the awkward place first.

The first digit cannot be $0$, so it has $9$ choices. The second digit can be anything except the first digit: $9$ choices (now $0$ is allowed). The third has $8$ choices and the fourth $7$. By [[#thm-mult]] the answer is

$$
9 \times 9 \times 8 \times 7 = 4536.
$$

Notice the order of thinking: if we had started with the last digit, the number of choices for the first digit would depend on whether $0$ had already been used — and the multiplication principle would not apply directly. **Deal with the restricted place first.**
:::
:::

## Permutations: order matters

Back to the medals. Gold can go to any of $8$ runners, silver to any of the other $7$, bronze to any of the remaining $6$: $8 \times 7 \times 6 = 336$ ways. This is the start of $8!$, stopped after three factors.

::: definition Permutation {#def-perm}
An ordered arrangement of $r$ objects chosen from $n$ different objects is a **permutation** of $r$ from $n$. Their number is written ${}^nP_r$ (also $P(n, r)$).
:::

::: theorem Counting permutations {#thm-perm}
For $0 \le r \le n$,

$$
{}^nP_r = n \times (n - 1) \times \cdots \times (n - r + 1) = \frac{n!}{(n - r)!}.
$$ {#eq-perm}
:::

::: proof
There are $r$ places to fill in order. The first has $n$ choices, the second $n - 1$, …, the $r$th has $n - (r - 1) = n - r + 1$ choices, because $r - 1$ objects are already used. Multiply by [[#thm-mult]]. For the second form, multiply top and bottom by $(n - r)!$: the product $n (n - 1) \cdots (n - r + 1) \cdot (n - r)!$ is the whole of $n!$.
:::

So ${}^8P_3 = \frac{8!}{5!} = 336$. With $r = n$ we get ${}^nP_n = \frac{n!}{0!} = n!$, as in [[#thm-arrange]] — which is one reason for defining $0! = 1$.

::: example Round the table {#ex-round}
In how many ways can $6$ people sit around a round table, if only the order around the table matters (turning everyone one seat round gives the same seating)?
::: solution
**Idea:** fix one person to remove the turning, or count rows and divide.

*Method 1.* Seat Ada first. Because turning does not count, it does not matter where she sits: every seating can be turned until she is in the seat by the window. The other $5$ people then fill the $5$ remaining seats, going clockwise from Ada, in $5! = 120$ ways.

*Method 2.* If the seats were numbered there would be $6! = 720$ seatings. Each round seating appears $6$ times among them (once for each turn), so there are $\frac{720}{6} = 120$.

Both methods give $120$. In general, $n$ people can sit around a round table in $(n - 1)!$ ways.
:::
:::

::: quiz
A club with $10$ members elects a chair, a secretary and a treasurer (three different people). How many outcomes are possible?
- [ ] $30$
- [ ] $120$
- [x] $720$
- [ ] $1000$
::: solution
The jobs are different, so order matters: ${}^{10}P_3 = 10 \times 9 \times 8 = 720$. ($120$ would count only *which three* people get a job, not who does what.)
:::
:::

## Combinations: order does not matter

Now the relay squad: $3$ runners from $8$, with no positions. Each squad of three, say {Ada, Ben, Cara}, appears in the list of $336$ podiums exactly $3! = 6$ times — once for each way of handing out gold, silver and bronze to those three. So the number of squads is $\frac{336}{6} = 56$.

::: definition Combination {#def-comb}
A selection of $r$ objects from $n$ different objects, in which order does not matter, is a **combination** of $r$ from $n$. The number of combinations is written $\dbinom{n}{r}$ (said "$n$ choose $r$"), also ${}^nC_r$.
:::

::: theorem Counting combinations {#thm-comb}
For $0 \le r \le n$,

$$
\binom{n}{r} = \frac{{}^nP_r}{r!} = \frac{n!}{r!\,(n - r)!}.
$$ {#eq-comb}
:::

::: proof
Count the ordered selections (permutations) of $r$ from $n$ in two ways. Directly, there are ${}^nP_r$ of them. Alternatively, first choose *which* $r$ objects — $\binom{n}{r}$ ways — and then arrange them in order — $r!$ ways. By [[#thm-mult]], ${}^nP_r = \binom{n}{r} \times r!$. Divide by $r!$ and use [[#eq-perm]].
:::

This "count the same thing in two ways" is one of the most powerful ideas in combinatorics, and we will meet it again and again. In practice, work out $\binom{n}{r}$ as a short product over a short product: $\binom{10}{3} = \dfrac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$.

::: theorem Symmetry {#thm-symmetry}
$\dbinom{n}{r} = \dbinom{n}{n - r}$.
:::

::: proof
Choosing the $r$ objects that are **in** a selection is the same as choosing the $n - r$ objects that are **left out**: each selection of $r$ matches exactly one set of $n - r$ left-overs, and the other way round. So the two numbers count the same choices. (The formula [[#eq-comb]] shows it too: swapping $r$ and $n - r$ only swaps the two factorials underneath.)
:::

So $\binom{20}{18} = \binom{20}{2} = \frac{20 \times 19}{2} = 190$ — much less work than it looks.

::: warning Did order matter?
Before counting, ask: *if I swapped two of the chosen things, would I have a different outcome?* If yes, use permutations; if no, use combinations. A common mistake is to count a team "choose the first member, then the second, then the third" — $10 \times 9 \times 8$ — and forget that this counts every team $3! = 6$ times. The opposite mistake is to use $\binom{10}{3}$ for three *different* prizes. Look also for mixed problems: "choose a team of $5$ and then a captain from the team" is $\binom{n}{5} \times 5$.
:::

::: example Handshakes and lines {#ex-handshakes}
(a) At a meeting of $10$ people everyone shakes hands with everyone else once. How many handshakes are there?
(b) $10$ points are drawn on a circle. How many triangles have all three corners among these points?
::: solution
**Idea:** a handshake is a pair of people, a triangle is a set of three points; neither has an order.

(a) Each handshake is a choice of $2$ people from $10$: $\binom{10}{2} = \frac{10 \times 9}{2} = 45$. Check another way: each person shakes $9$ hands, giving $10 \times 9 = 90$, but this counts every handshake twice (once by each person), so $45$.

(b) Any three of the points form a triangle (no three points of a circle lie on a line), and different sets of three give different triangles. So there are $\binom{10}{3} = 120$.
:::
:::

::: example A committee with conditions {#ex-committee}
A class has $7$ boys and $5$ girls. How many committees of $3$ can be formed with exactly $2$ girls?
::: solution
**Idea:** choose the girls and the boys separately, then multiply.

The $2$ girls can be chosen in $\binom{5}{2} = 10$ ways and the $1$ boy in $\binom{7}{1} = 7$ ways. Any choice of girls goes with any choice of boy, so by [[#thm-mult]] there are $10 \times 7 = 70$ committees.
:::
:::

You can read many values of $\binom{n}{r}$ from Pascal's triangle, which we study in [[olympiad-combinatorics-1/paths-and-pascal]]: row $n$ (counting from row $0$ at the top) lists $\binom{n}{0}, \binom{n}{1}, \dots, \binom{n}{n}$.

::: widget pascal
rows: 11
mod: 2
caption: Pascal's triangle. Row $n$, counted from $0$, lists $\binom{n}{0}, \binom{n}{1}, \dots, \binom{n}{n}$. Find $\binom{10}{3} = 120$ and $\binom{8}{3} = 56$ (the relay squads), and check the symmetry of each row. Hover over an entry to see how it is built from the two above it.
:::

## Arrangements with repeated objects

How many different "words" can be made from the letters of BANANA? If the six letters were all different there would be $6! = 720$ arrangements. But the three As are identical: swapping them around gives the same word. Likewise the two Ns.

::: theorem Arrangements with repeats {#thm-repeats}
If $n$ objects consist of $a$ identical objects of one kind, $b$ identical objects of a second kind, …, $k$ of the last kind (with $a + b + \dots + k = n$), then the number of different arrangements in a row is

$$
\frac{n!}{a!\, b! \cdots k!}.
$$ {#eq-repeats}
:::

::: proof
Give the identical objects temporary labels, so that all $n$ are different ($A_1, A_2, A_3$ for the As, and so on). Now there are $n!$ arrangements. Each arrangement *without* labels comes from exactly $a!\,b! \cdots k!$ labelled arrangements, because the labels of the first kind can be put on its $a$ positions in $a!$ ways, those of the second kind in $b!$ ways, and so on (multiplication principle). So the number of unlabelled arrangements is $n!$ divided by $a!\,b! \cdots k!$.
:::

For BANANA: $\dfrac{6!}{3!\,2!\,1!} = \dfrac{720}{12} = 60$.

::: example A long word {#ex-mississippi}
How many arrangements are there of the letters of MISSISSIPPI?
::: solution
**Idea:** count each letter, then use [[#eq-repeats]].

There are $11$ letters: one M, four Is, four Ss and two Ps. So the number of arrangements is

$$
\frac{11!}{1!\,4!\,4!\,2!} = \frac{39\,916\,800}{24 \times 24 \times 2} = \frac{39\,916\,800}{1152} = 34\,650.
$$

*Another view:* choose the $4$ places for the Is ($\binom{11}{4}$ ways), then $4$ of the remaining $7$ places for the Ss ($\binom{7}{4}$), then $2$ of the last $3$ for the Ps ($\binom{3}{2}$); the M goes in the last place. That gives $330 \times 35 \times 3 = 34\,650$ again.
:::
:::

::: remark Combinations are arrangements with repeats
Choosing $r$ people from $n$ is the same as writing a row of $r$ letters Y (yes) and $n - r$ letters N (no) under the list of names. By [[#thm-repeats]] the number of such rows is $\frac{n!}{r!\,(n - r)!}$ — exactly $\binom{n}{r}$. This "Y and N" picture will be very useful in the next chapters: it turns selections into words, and words into paths.
:::

::: quiz
How many different arrangements are there of the letters of LEVEL?
- [ ] $120$
- [ ] $60$
- [x] $30$
- [ ] $20$
::: solution
Five letters with two Ls and two Es: $\frac{5!}{2!\,2!\,1!} = \frac{120}{4} = 30$.
:::
:::

::: example Rectangles in a grid {#ex-rectangles}
A $3 \times 3$ square grid is drawn (it has $4$ horizontal and $4$ vertical lines). How many rectangles of any size can be found in it, with sides along the grid lines?
::: solution
**Idea:** do not count rectangles by size; count what *determines* a rectangle.

Every rectangle is fixed by its two horizontal sides and its two vertical sides. The horizontal sides are two of the $4$ horizontal lines, chosen in $\binom{4}{2} = 6$ ways (order does not matter: the higher one is the top). Similarly the vertical sides in $6$ ways. Each pair of choices gives exactly one rectangle, and each rectangle comes from exactly one pair of choices, so there are $6 \times 6 = 36$ rectangles.

Counting by size confirms it: $9$ of size $1 \times 1$, $6 + 6$ of sizes $1 \times 2$ and $2 \times 1$, $3 + 3$ of sizes $1 \times 3$ and $3 \times 1$, $4$ of size $2 \times 2$, $2 + 2$ of sizes $2 \times 3$ and $3 \times 2$, and $1$ of size $3 \times 3$: $9 + 12 + 6 + 4 + 4 + 1 = 36$.
:::
:::

The key move in [[#ex-rectangles]] — matching each object with something easier to count, one to one — is called a **bijection**. It is a favourite idea of competition problems, and we use it again in [[olympiad-combinatorics-1/counting-techniques]].

::: history
Rules for counting choices are very old. Ancient Indian writers on medicine and on poetry counted combinations of tastes and patterns of long and short syllables. The mathematician Bhaskara II, in his arithmetic book the *Lilavati* (about 1150), stated rules for permutations and combinations and solved problems with them. In Europe, Jacob Bernoulli's *Ars Conjectandi* ("The art of conjecturing", published in 1713, after his death) gave a systematic account of permutations and combinations as the foundation of the theory of probability. The notation $n!$ was introduced by the French mathematician Christian Kramp in 1808.
:::

## Where this leads

The next chapter, [[olympiad-combinatorics-1/counting-techniques]], adds the tools for harder counts: complements, cases, gluing and gaps, and stars and bars. In [[olympiad-combinatorics-1/paths-and-pascal]] the numbers $\binom{n}{r}$ appear as paths on a grid and as the entries of Pascal's triangle, and in [[sequences-and-proof/binomial-expansion]] as the coefficients of $(a + b)^n$. Counting equally likely outcomes is the basis of [[olympiad-combinatorics-1/probability-puzzles]]. Later, [[olympiad-combinatorics-2/double-counting]] turns "count the same thing in two ways" into a method of proof.

::: summary
- **Multiplication principle**: stages with $a$, $b$, $c$, … choices give $a \times b \times c \times \cdots$ outcomes, provided the *number* of choices at each stage does not depend on earlier choices. Deal with restricted places first.
- $n$ different objects can be arranged in a row in $n!$ ways, and around a round table in $(n - 1)!$ ways.
- **Permutations** (order matters): ${}^nP_r = \frac{n!}{(n - r)!}$.
- **Combinations** (order does not matter): $\binom{n}{r} = \frac{n!}{r!\,(n - r)!}$, found by dividing the permutations by $r!$. Symmetry: $\binom{n}{r} = \binom{n}{n - r}$.
- With repeated objects: $\frac{n!}{a!\,b! \cdots}$ arrangements.
- Count what determines an object (a bijection), and check answers by counting a second way.
:::

## Exercises

::: exercise Books on a shelf {level=1 check="720"}
In how many ways can $6$ different books be arranged on a shelf?
::: solution
By [[#thm-arrange]], $6! = 720$.
:::
:::

::: exercise Choosing a team {level=1 check="126"}
In how many ways can a team of $4$ be chosen from $9$ players?
::: solution
Order does not matter, so $\binom{9}{4} = \dfrac{9 \times 8 \times 7 \times 6}{4 \times 3 \times 2 \times 1} = \dfrac{3024}{24} = 126$.
:::
:::

::: exercise The word LETTER {level=2 check="180"}
How many different arrangements are there of the letters of LETTER?
::: solution
**Idea:** six letters with repeats: two Es and two Ts (L and R once each). By [[#thm-repeats]], $\dfrac{6!}{2!\,2!} = \dfrac{720}{4} = 180$.
:::
:::

::: exercise A mixed committee {level=2 check="150"}
A committee of $4$ is to be chosen from $6$ boys and $5$ girls, with $2$ boys and $2$ girls. How many committees are possible?
::: solution
**Idea:** choose the boys and the girls separately and multiply. $\binom{6}{2} \times \binom{5}{2} = 15 \times 10 = 150$.
:::
:::

::: exercise Diagonals {level=2 check="35"}
How many diagonals does a polygon with $10$ sides have?
::: solution
**Idea:** every pair of corners is joined either by a side or by a diagonal.

There are $\binom{10}{2} = 45$ pairs of corners. Of these, $10$ are sides, so $45 - 10 = 35$ are diagonals. (In general an $n$-gon has $\binom{n}{2} - n = \frac{n(n - 3)}{2}$ diagonals.)
:::
:::

::: exercise Rectangles on a bigger grid {level=3 check="100"}
How many rectangles, of any size, can be found in a $4 \times 4$ square grid?
::: hint
As in [[#ex-rectangles]]: how many horizontal grid lines are there?
:::
::: solution
**Idea:** a rectangle is determined by two of the horizontal lines and two of the vertical lines.

A $4 \times 4$ grid has $5$ horizontal and $5$ vertical lines. So there are $\binom{5}{2} \times \binom{5}{2} = 10 \times 10 = 100$ rectangles.
:::
:::

::: exercise Not side by side {level=3 check="480"}
Seven people sit around a round table. In how many ways can they sit (turnings counted as the same) if Ada and Ben must **not** sit next to each other?
::: hint
Count all seatings, then the seatings in which Ada and Ben are neighbours.
:::
::: solution
**Idea:** it is easier to count the seatings we do *not* want and subtract.

All seatings: $(7 - 1)! = 6! = 720$. Seatings with Ada and Ben together: seat Ada (turnings do not matter); Ben sits on her left or her right ($2$ ways); the other $5$ people fill the remaining $5$ seats in $5! = 120$ ways. That gives $2 \times 120 = 240$. So the answer is $720 - 240 = 480$.
:::
:::

::: exercise A committee and its chair {level=3}
Prove that $r\dbinom{n}{r} = n\dbinom{n - 1}{r - 1}$ for $1 \le r \le n$, by counting the same thing in two ways.
::: hint
Count the ways to choose a committee of $r$ people from $n$, *with one of its members as chair*.
:::
::: solution
**Idea:** count committees-with-a-chair in two orders.

*First the committee, then the chair:* choose the $r$ members in $\binom{n}{r}$ ways, then one of them as chair in $r$ ways. That gives $r\binom{n}{r}$.

*First the chair, then the rest:* choose the chair from all $n$ people in $n$ ways, then the other $r - 1$ members from the remaining $n - 1$ people in $\binom{n - 1}{r - 1}$ ways. That gives $n\binom{n - 1}{r - 1}$.

Both count the same set of committees-with-a-chair, so they are equal. (You can also check it with [[#eq-comb]]: both sides equal $\frac{n!}{(r - 1)!\,(n - r)!}$.)
:::
:::

::: exercise Peaceful rooks {level=2 check="40320"}
In how many ways can $8$ rooks be placed on an $8 \times 8$ chessboard so that no two attack each other (no two in the same row or column)?
::: solution
**Idea:** there must be exactly one rook in each row; then choose its column.

With $8$ rooks and no two in a row, each row has exactly one rook. The rook in the first row can be in any of $8$ columns, the rook in the second row in any of the $7$ columns not yet used, and so on. So there are $8! = 40\,320$ ways. (Each placement is a permutation of the columns.)
:::
:::

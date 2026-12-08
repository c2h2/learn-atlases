A school runs a number of clubs. Each of its $30$ students belongs to exactly $3$ clubs, and each club has exactly $10$ members. How many clubs are there?

There is no list of clubs, and we do not need one. Count the **memberships** — pairs (student, club) where the student is in the club. Counting student by student, there are $30 \times 3 = 90$ memberships. Counting club by club, there are $10$ memberships per club, so $10c$ in all, where $c$ is the number of clubs. Both counts describe the same $90$ pairs, so $10c = 90$ and $c = 9$.

That is **double counting**: count one collection in two different ways and set the answers equal. Its partner is the **bijection**: to count a set, match it one-to-one with another set that is easier to count. Together they turn many hopeless-looking counts into a single line, and they prove identities that would take pages of algebra. This chapter shows both methods and the standard ways to use them.

## Bijections

::: definition Bijection {#def-bijection}
A **bijection** between sets $A$ and $B$ is a rule $f$ that assigns to every element $a$ of $A$ an element $f(a)$ of $B$ so that
- different elements of $A$ go to different elements of $B$ (**one-to-one**), and
- every element of $B$ is $f(a)$ for some $a$ (**onto**).

Equivalently, $f$ has an **inverse**: a rule $g$ from $B$ back to $A$ that undoes it, $g(f(a)) = a$ and $f(g(b)) = b$.
:::

::: theorem The bijection principle {#thm-bijection}
If there is a bijection between two finite sets $A$ and $B$, then $\lvert A\rvert = \lvert B\rvert$.
:::

::: proof
List the elements of $A$ as $a_1, a_2, \dots, a_n$, where $n = \lvert A\rvert$. Because $f$ is one-to-one, $f(a_1), \dots, f(a_n)$ are $n$ different elements of $B$, so $\lvert B\rvert \ge n$. Because $f$ is onto, every element of $B$ appears in this list, so $\lvert B\rvert \le n$. Hence $\lvert B\rvert = n$.
:::

In practice the work is to *find* the bijection and then to check it really is one, usually by describing the inverse. The art is in choosing a set $B$ that is easy to count: words made of letters, binary strings, paths on a grid, or subsets of a set.

::: example Subsets and binary strings {#ex-subsets}
Show that a set with $n$ elements has exactly $2^n$ subsets.
::: solution
**Idea:** describe each subset by a string of yes/no answers.

Number the elements $1, 2, \dots, n$. Match a subset $S$ with the string of $n$ binary digits whose $i$th digit is $1$ if $i \in S$ and $0$ if not. For $n = 4$, the subset $\{1, 3, 4\}$ becomes $1011$ and the empty set becomes $0000$.

Different subsets give different strings, and every string comes from a subset (read off the positions of the $1$s): this is a bijection. A binary string of length $n$ has $2$ choices for each digit, so there are $2^n$ strings, and by [[#thm-bijection]] there are $2^n$ subsets.
:::
:::

The next problem is a classic in which a direct count is awkward, but a clever bijection makes it straightforward.

::: example No two neighbours {#ex-no-neighbours}
In how many ways can we choose $3$ numbers from $1, 2, \dots, 10$ so that no two of the chosen numbers are consecutive?
::: solution
**Idea:** squeeze the gaps out. Write a choice in increasing order, $a < b < c$, with $b \ge a + 2$ and $c \ge b + 2$. Send it to
$$
(a,\; b - 1,\; c - 2).
$$
Because $b \ge a + 2$ we get $b - 1 \ge a + 1 > a$, and similarly $c - 2 > b - 1$; also $c - 2 \le 8$. So the image is three *different* numbers from $1, \dots, 8$, in increasing order — an ordinary $3$-element subset of $\{1, \dots, 8\}$.

The inverse adds the gaps back: from $x < y < z$ in $\{1, \dots, 8\}$ form $(x,\, y + 1,\, z + 2)$, which has gaps of at least $2$ and largest element at most $10$. So the map is a bijection, and the answer is
$$
\binom{8}{3} = 56.
$$
:::
:::

The same argument works in general.

::: theorem Choosing without neighbours {#thm-no-neighbours}
The number of ways to choose $k$ numbers from $1, 2, \dots, n$ with no two consecutive is $\dbinom{n - k + 1}{k}$.
:::

::: proof
Write the choice as $a_1 < a_2 < \dots < a_k$ with $a_{i+1} \ge a_i + 2$, and send it to $(a_1, a_2 - 1, a_3 - 2, \dots, a_k - (k - 1))$. Consecutive terms of the image differ by $(a_{i+1} - i) - (a_i - (i - 1)) = a_{i+1} - a_i - 1 \ge 1$, so they are increasing, and the last is at most $n - k + 1$: the image is a $k$-element subset of $\{1, \dots, n - k + 1\}$. Adding $i - 1$ back to the $i$th smallest element of any such subset gives a valid choice, so this is a bijection, and the count is $\binom{n-k+1}{k}$.
:::

::: example Stars and bars as a bijection {#ex-stars}
How many solutions does $x_1 + x_2 + x_3 + x_4 = 7$ have in non-negative integers?
::: solution
**Idea:** write a solution as a row of $7$ stars and $3$ bars.

The solution $(2, 0, 4, 1)$ becomes $\star\star \mid \;\mid \star\star\star\star \mid \star$: the bars separate the stars into four groups whose sizes are $x_1, x_2, x_3, x_4$. Conversely, any row of $7$ stars and $3$ bars, in any order, can be read as a solution. So solutions correspond one-to-one with rows of $10$ symbols of which $3$ are bars, and there are
$$
\binom{10}{3} = 120
$$
of them. In general $x_1 + \dots + x_k = n$ has $\binom{n + k - 1}{k - 1}$ solutions in non-negative integers.
:::
:::

::: quiz
How many subsets of $\{1, 2, \dots, 7\}$ contain the number $1$?
- [ ] $32$
- [x] $64$
- [ ] $128$
- [ ] $21$
::: solution
Removing $1$ is a bijection between the subsets that contain $1$ and all the subsets of $\{2, \dots, 7\}$. There are $2^6 = 64$ of those.
:::
:::

::: warning A rule that is not a bijection
Before using [[#thm-bijection]], check both halves. A rule that sends two different objects to the same image *over-counts* the smaller set; a rule that misses some images *under-counts* it. The safest check is to write down the inverse map and confirm that it always lands back in the first set — in [[#ex-no-neighbours]] the inverse had to produce gaps of at least $2$ and a largest number at most $10$, and it does.
:::

## Counting in two ways

::: theorem Double counting {#thm-double-counting}
Let $A$ and $B$ be finite sets and let $R$ be a set of pairs $(a, b)$ with $a \in A$ and $b \in B$. For $a \in A$ let $r(a)$ be the number of pairs in $R$ with first entry $a$, and for $b \in B$ let $c(b)$ be the number with second entry $b$. Then
$$
\sum_{a \in A} r(a) = \lvert R\rvert = \sum_{b \in B} c(b).
$$ {#eq-double}
:::

::: proof
Each pair $(a, b)$ in $R$ has exactly one first entry, so grouping the pairs by their first entry counts each pair exactly once: the left-hand sum is $\lvert R\rvert$. The same argument, grouping by the second entry, shows that the right-hand sum is $\lvert R\rvert$ too.
:::

::: intuition Rows and columns
Draw a table with a row for each $a \in A$ and a column for each $b \in B$, and put a tick in the cell $(a, b)$ when the pair is in $R$. Then $r(a)$ is the number of ticks in a row, $c(b)$ the number in a column, and [[#eq-double]] says that adding up the row totals or the column totals gives the same grand total — the number of ticks.
:::

The art is in choosing *what to count*. In the clubs problem we counted pairs (student, club). In the next example we count pairs (person, handshake).

::: example The handshake lemma {#ex-handshake}
At a party some pairs of people shake hands. Show that the sum, over all the people, of the number of hands each person shook is twice the number of handshakes. Can $9$ people each shake hands with exactly $5$ others?
::: solution
**Idea:** count pairs (person, handshake the person took part in).

Each handshake has exactly two people in it, so there are $2h$ pairs, where $h$ is the number of handshakes. Counting person by person gives $\sum d_i$, where $d_i$ is the number of hands person $i$ shook. By [[#thm-double-counting]], $\sum d_i = 2h$, which is even.

If $9$ people each shook $5$ hands, the sum would be $9 \times 5 = 45$, which is odd. So this cannot happen.
:::
:::

::: widget graph
nodes: A; B; C; D; E; F; G
edges: A-B; A-C; A-D; B-C; B-E; C-F; D-E; D-G; E-F; F-G
algorithm: none
caption: Seven people and ten handshakes. Count the lines at each dot and add the seven numbers: you get $20 = 2 \times 10$, as the handshake lemma says. Drag the dots to untangle the picture — the counts do not change.
:::

Double counting also proves identities. A **combinatorial proof** of an identity finds a set that the left-hand side counts in one way and the right-hand side counts in another.

::: example A committee with a chair {#ex-chair}
Prove that $k\dbinom{n}{k} = n\dbinom{n - 1}{k - 1}$ for $1 \le k \le n$, and deduce that
$$
\sum_{k=1}^{n} k\binom{n}{k} = n\,2^{n-1}.
$$
::: solution
**Idea:** count committees with a chair in two ways.

From $n$ people we choose a committee of $k$ people and one of its members as chair.
- Choose the committee first ($\binom{n}{k}$ ways), then its chair ($k$ ways): $k\binom{n}{k}$.
- Choose the chair first ($n$ ways), then the other $k - 1$ members from the remaining $n - 1$ people: $n\binom{n-1}{k-1}$.

Both count the same set of (committee, chair) pairs, so they are equal.

For the sum, count all pairs (committee of any size, chair) in two ways. Adding the first count over all $k$ gives $\sum_k k\binom{n}{k}$. Alternatively, choose the chair ($n$ ways), and then decide for each of the other $n - 1$ people whether they are on the committee ($2^{n-1}$ ways). So the sum is $n\,2^{n-1}$. For $n = 4$: $4 + 12 + 12 + 4 = 32 = 4 \times 8$.
:::
:::

::: widget pascal
rows: 12
mod: 2
caption: Row $n$ of Pascal's triangle holds $\binom{n}{0}, \dots, \binom{n}{n}$; its sum is $2^n$ because both count the subsets of an $n$-element set ([[#ex-subsets]]). Hover over the entries to see the identities, and look for the symmetry $\binom{n}{k} = \binom{n}{n-k}$ — the bijection "take the complement".
:::

::: example Vandermonde's sum of squares {#ex-squares}
Prove that $\dbinom{n}{0}^2 + \dbinom{n}{1}^2 + \dots + \dbinom{n}{n}^2 = \dbinom{2n}{n}$.
::: solution
**Idea:** count committees of $n$ chosen from $n$ girls and $n$ boys, sorted by how many girls they contain.

The right-hand side counts the ways of choosing $n$ people from the $2n$. A committee with exactly $k$ girls has $n - k$ boys: there are $\binom{n}{k}$ ways to choose the girls and $\binom{n}{n-k}$ ways to choose the boys. Every committee has some number $k$ of girls, between $0$ and $n$, so
$$
\binom{2n}{n} = \sum_{k=0}^{n}\binom{n}{k}\binom{n}{n-k} = \sum_{k=0}^{n}\binom{n}{k}^2,
$$
using $\binom{n}{n-k} = \binom{n}{k}$. For $n = 3$: $1 + 9 + 9 + 1 = 20 = \binom{6}{3}$.
:::
:::

::: quiz
At a contest, each of $8$ problems was solved by exactly $6$ students, and each student solved exactly $4$ problems. How many students were there?
- [ ] $10$
- [x] $12$
- [ ] $24$
- [ ] $32$
::: solution
Count pairs (student, problem the student solved): by problems $8 \times 6 = 48$, by students $4s$. So $4s = 48$ and $s = 12$.
:::
:::

## Averages by double counting

A powerful use of double counting is to find an **average** without knowing the individual values: the total of a quantity over all objects is often easy to find by counting the other way.

::: example Fixed points on average {#ex-fixed}
A **fixed point** of a permutation of $1, 2, \dots, n$ is a number that stays in its own place. On average, over all $n!$ permutations, how many fixed points does a permutation have?
::: solution
**Idea:** count pairs (permutation, fixed point) by the fixed point instead.

Fix a number $i$. The permutations that keep $i$ in its place are the permutations of the other $n - 1$ numbers, so there are $(n-1)!$ of them. Hence the number of pairs is $n \times (n-1)! = n!$. Dividing by the number of permutations, the average number of fixed points is $n!/n! = 1$ — whatever $n$ is.

Check for $n = 3$: the six permutations $123, 132, 213, 231, 312, 321$ have $3, 1, 1, 0, 0, 1$ fixed points, a total of $6$ and an average of $1$.
:::
:::

::: example Points inside a polygon {#ex-diagonals}
A convex polygon with $n$ vertices has all its diagonals drawn, and no three diagonals meet at one point inside it. How many intersection points of diagonals lie inside the polygon?
::: solution
**Idea:** match each crossing point with a set of four vertices.

Two diagonals that cross inside the polygon have four different endpoints, and these are four vertices of the polygon. Conversely, any four vertices form a convex quadrilateral, and *exactly one* pair of its diagonals — the two diagonals of the quadrilateral — crosses inside. Because no three diagonals pass through a point, different sets of four vertices give different crossing points. So crossing points correspond one-to-one with $4$-element subsets of the vertices, and there are $\binom{n}{4}$ of them. For a hexagon, $\binom{6}{4} = 15$.
:::
:::

::: remark Choosing what to count
When a problem gives you information "per person" and "per club", "per row" and "per column", or "per vertex" and "per edge", it is asking to be double counted: count the incidences (pairs) both ways. When it asks for an average, find the total by counting the other way. When it asks for a count with an awkward condition, look for a bijection that removes the condition, as in [[#ex-no-neighbours]].
:::

::: application Checking a design
Statisticians who test, say, $7$ fertilisers in plots of $3$ use designs in which every fertiliser appears equally often and every two fertilisers are tested together equally often. Double counting immediately decides whether such a design can exist: with $b$ plots, counting (fertiliser, plot) pairs gives $7r = 3b$, and counting (pair of fertilisers, plot) incidences gives $\binom{7}{2}\lambda = 3b$. The smallest solution, $b = 7$, $r = 3$, $\lambda = 1$, really exists: it is the famous design that also describes the seven lines of a seven-point geometry.
:::

::: history
The handshake lemma is in Leonhard Euler's paper of 1736 on the bridges of Königsberg, where he observed that the numbers of bridges at the regions of the town add up to twice the number of bridges. Bijections took on new importance in the 1870s, when Georg Cantor used them to compare the sizes of infinite sets and showed that some infinite sets are larger than others. Today "find a bijective proof" is a standard challenge in combinatorics: for many identities, mathematicians have searched for a matching that explains them, not just an algebraic verification.
:::

## Where this leads

Bijections reappear in [[olympiad-combinatorics-2/generating-functions]], where the Catalan numbers count brackets, paths and triangulations — different-looking sets that are all in bijection. Double counting over-counts on purpose; [[olympiad-combinatorics-2/inclusion-exclusion]] corrects over-counts exactly. The handshake lemma is the first theorem of [[olympiad-combinatorics-2/graph-theory]], and double counting is one of the main tools of [[olympiad-combinatorics-2/combinatorics-problem-solving]]. The binomial coefficients themselves are studied in [[sequences-and-proof/binomial-expansion]].

::: summary
- A **bijection** matches two sets one-to-one; bijective sets have the same size ([[#thm-bijection]]). Check a bijection by writing down its inverse.
- Useful targets: binary strings (subsets), words in two letters (paths, stars and bars), and subsets of a smaller set.
- Choosing $k$ of $1, \dots, n$ with no two consecutive: $\binom{n-k+1}{k}$ ways ([[#thm-no-neighbours]]).
- **Double counting** ([[#thm-double-counting]]): count the pairs of a relation by rows and by columns and set the answers equal.
- The **handshake lemma**: the degrees add up to twice the number of handshakes.
- A **combinatorial proof** of an identity counts one set in two ways, as in $k\binom{n}{k} = n\binom{n-1}{k-1}$ and $\sum\binom{n}{k}^2 = \binom{2n}{n}$.
- To find an **average**, find the total by counting the other way.
:::

## Exercises

::: exercise Handshakes {level=1 check="30"}
At a meeting of $12$ people, each person shakes hands with exactly $5$ others. How many handshakes are there?
::: solution
**Idea:** the handshake lemma. Counting (person, handshake) pairs, the total of the numbers of handshakes is $12 \times 5 = 60$, and this is twice the number of handshakes. So there are $60/2 = 30$ handshakes.
:::
:::

::: exercise Teams {level=1 check="10"}
Each of $40$ students plays in exactly $2$ teams, and each team has exactly $8$ players. How many teams are there?
::: solution
**Idea:** count (student, team) pairs both ways. By students there are $40 \times 2 = 80$ pairs; by teams there are $8t$. So $8t = 80$ and $t = 10$.
:::
:::

::: exercise Spaced out {level=2 check="126"}
In how many ways can $4$ numbers be chosen from $1, 2, \dots, 12$ so that no two of them are consecutive?
::: solution
**Idea:** the squeezing bijection of [[#thm-no-neighbours]]. Send $a_1 < a_2 < a_3 < a_4$ to $a_1, a_2 - 1, a_3 - 2, a_4 - 3$, a $4$-element subset of $\{1, \dots, 9\}$; this is a bijection. The answer is $\binom{9}{4} = 126$.
:::
:::

::: exercise Positive solutions {level=2 check="84"}
How many solutions does $a + b + c + d = 10$ have in **positive** integers?
::: hint
Put $a = a' + 1$ and so on.
:::
::: solution
**Idea:** a bijection with non-negative solutions. Setting $a' = a - 1$, $b' = b - 1$, $c' = c - 1$, $d' = d - 1$ matches positive solutions of $a + b + c + d = 10$ with non-negative solutions of $a' + b' + c' + d' = 6$. By stars and bars ([[#ex-stars]]) with $6$ stars and $3$ bars there are $\binom{9}{3} = 84$.
:::
:::

::: exercise Sum of all subset sums {level=2 check="672"}
For each subset of $\{1, 2, 3, 4, 5, 6\}$ (including the empty set, whose sum is $0$) add up its elements. What is the total of all these $64$ sums?
::: solution
**Idea:** count by elements instead of by subsets. The total is the sum, over all pairs (subset, element of the subset), of the element. A fixed element $i$ lies in exactly $2^5 = 32$ subsets (choose freely whether each of the other $5$ elements is in). So the total is $32 \times (1 + 2 + \dots + 6) = 32 \times 21 = 672$.
:::
:::

::: exercise Nested pairs {level=3 check="243"}
How many ordered pairs $(A, B)$ of subsets of $\{1, 2, 3, 4, 5\}$ satisfy $A \subseteq B$?
::: hint
For each element, how many possibilities are there for its position relative to $A$ and $B$?
:::
::: solution
**Idea:** a bijection with strings in three letters. For each element $i$ exactly one of three things is true: $i \in A$ (and then $i \in B$), $i \in B$ but $i \notin A$, or $i \notin B$. Write the letter $a$, $b$ or $c$ accordingly. This gives a string of length $5$ in the letters $a, b, c$, and every such string comes from exactly one pair ($A$ is the set of positions of $a$, $B$ the positions of $a$ or $b$). So the number of pairs is $3^5 = 243$.
:::
:::

::: exercise Crossing diagonals {level=3 check="210"}
All the diagonals of a convex decagon ($10$ sides) are drawn, and no three meet at a point inside it. How many crossing points lie inside the decagon?
::: solution
**Idea:** the bijection of [[#ex-diagonals]]. Each crossing point is the crossing of the two diagonals of a quadrilateral formed by $4$ of the vertices, and each set of $4$ vertices gives exactly one crossing point. So there are $\binom{10}{4} = 210$ crossing points.
:::
:::

::: exercise The hockey stick {level=3}
Prove by double counting that for $0 \le k \le n$,
$$
\binom{k}{k} + \binom{k+1}{k} + \dots + \binom{n}{k} = \binom{n+1}{k+1}.
$$
::: hint
Count the $(k+1)$-element subsets of $\{1, 2, \dots, n + 1\}$, sorted by their largest element.
:::
::: solution
**Idea:** classify subsets by their largest element.

The right-hand side counts the $(k+1)$-element subsets of $\{1, \dots, n + 1\}$. Every such subset has a largest element $m$, and $m$ is at least $k + 1$ (it has $k$ smaller elements in the set) and at most $n + 1$. If the largest element is $m$, the other $k$ elements are chosen from $\{1, \dots, m - 1\}$, which can be done in $\binom{m-1}{k}$ ways. Adding over $m = k + 1, \dots, n + 1$ counts every subset exactly once:
$$
\binom{n+1}{k+1} = \sum_{m=k+1}^{n+1}\binom{m-1}{k} = \binom{k}{k} + \binom{k+1}{k} + \dots + \binom{n}{k}.
$$
On Pascal's triangle the terms on the left run down a diagonal and the sum sits just below the end, like the blade of a hockey stick.
:::
:::

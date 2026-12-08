You open an olympiad paper and find a combinatorics problem unlike anything you have seen. There is no formula to apply and no chapter it obviously belongs to. What now?

Combinatorics rewards a small set of habits more than any amount of memorised theory. Try small cases, and be suspicious of the pattern you see. Ask whether the problem is really about counting something twice, about a quantity that never changes, or about an extreme object. For "how large can it be?" questions, remember that the answer has **two** halves — a bound and an example. Use induction when a problem of size $n$ contains a problem of size $n - 1$. Colour things. And write the solution so that a stranger could check every step. This chapter works through each of these habits on olympiad-style problems, using the tools of the whole course.

## Small cases and their traps

The first thing to do with almost any problem is to **try it for small values** — $n = 1, 2, 3, 4$ — and list everything. Small cases show what the problem is really asking, suggest the answer, and often suggest the proof as well. But a pattern from small cases is a *guess*, never a proof.

::: example Cutting a circle {#ex-circle}
Mark $n$ points on a circle and join every pair by a chord, choosing the points so that no three chords meet at one point inside the circle. Into how many regions is the disc divided?
::: solution
**Idea:** small cases, a tempting wrong guess, and then a real argument.

Drawing the first cases gives $1, 2, 4, 8, 16$ regions for $n = 1, 2, 3, 4, 5$. Surely the answer is $2^{n-1}$? But for $n = 6$ a careful drawing shows $31$ regions, not $32$. The pattern was a coincidence.

Here is a proof of the correct formula. Draw the chords one at a time. When a new chord is drawn and crosses $k$ of the chords already present, at $k$ different points, it passes through $k + 1$ existing regions and cuts each of them in two: the number of regions goes up by $1 + k$. Adding up over all the chords, starting from $1$ region,
$$
\text{regions} = 1 + (\text{number of chords}) + (\text{number of crossing points}).
$$
There are $\binom{n}{2}$ chords, and by the bijection of [[olympiad-combinatorics-2/double-counting]] (each crossing point corresponds to the $4$ endpoints of its two chords) there are $\binom{n}{4}$ crossing points. So the disc is cut into
$$
1 + \binom{n}{2} + \binom{n}{4}
$$
regions. For $n = 1, \dots, 7$ this gives $1, 2, 4, 8, 16, 31, 57$.
:::
:::

::: warning Patterns can lie
$1, 2, 4, 8, 16$ looks like the powers of $2$, but the next term is $31$. Five terms agreeing with a guess is evidence, not proof. Use small cases to *find* the answer, then prove it by a general argument. In a competition, a correct answer with no proof earns little; a proof is what is marked.
:::

::: widget sequence
a: 1 + binom(n, 2) + binom(n, 4)
N: 12
mode: terms
caption: The number of regions for $n = 1, 2, \dots, 12$ points. The first five terms are $1, 2, 4, 8, 16$, then the sequence goes $31, 57, 99, \dots$ and grows like $n^4/24$, far slower than the powers of $2$.
:::

::: example Regions made by lines {#ex-lines}
Into how many regions do $n$ lines divide the plane, if no two are parallel and no three pass through one point?
::: solution
**Idea:** small cases suggest a recurrence; the recurrence has a reason.

With $0, 1, 2, 3$ lines there are $1, 2, 4, 7$ regions: the differences are $1, 2, 3$. Why? The $n$th line crosses each of the earlier $n - 1$ lines at different points, which cut it into $n$ pieces. Each piece splits one existing region in two. So if $R_n$ is the number of regions, $R_n = R_{n-1} + n$, and
$$
R_n = 1 + (1 + 2 + \dots + n) = 1 + \frac{n(n+1)}{2}.
$$
For $n = 4$: $1 + 10 = 11$.
:::
:::

## Bound and construction

Many olympiad problems ask for the **largest** (or smallest) possible value of something. A complete answer always has two parts:

1. **Bound**: prove that the quantity can never be larger than some number $N$.
2. **Construction**: give an example in which it equals $N$.

Without the bound you do not know that a better example is impossible; without the construction you do not know that the bound can be reached. Each half alone is worth very little.

::: example Peaceful kings {#ex-kings}
What is the largest number of kings that can be placed on an $8 \times 8$ chessboard so that no two attack each other? (A king attacks the up to eight squares around it, including diagonally.)
::: solution
**Idea:** a pigeonhole bound with $2 \times 2$ blocks, and a matching construction.

**Bound.** Divide the board into $16$ blocks of $2 \times 2$ squares. Any two squares of one block touch (along a side or at a corner), so each block holds at most one king. Hence there are at most $16$ kings.

**Construction.** Place a king in the bottom-left square of each block — the squares in odd-numbered rows and odd-numbered columns. Two such squares are at least $2$ apart in some direction, so no two of these kings attack each other.

So the answer is $16$.
:::
:::

The most famous bound-and-construction theorem of graph theory says how many edges a graph can have without containing a triangle.

::: theorem Mantel's theorem {#thm-mantel}
A graph with $n$ vertices and no triangle has at most $\dfrac{n^2}{4}$ edges. The complete bipartite graph — split the vertices into groups of sizes $\lfloor n/2\rfloor$ and $\lceil n/2\rceil$ and join every vertex of one group to every vertex of the other — has no triangle and $\lfloor n^2/4\rfloor$ edges, so this bound is the best possible.
:::

::: proof
**Bound.** Let the graph have $e$ edges and degrees $d(v)$. If $uv$ is an edge, then $u$ and $v$ have no common neighbour (that would make a triangle), so their neighbourhoods are disjoint sets of vertices and $d(u) + d(v) \le n$. Add this over all $e$ edges. On the left, each vertex $v$ appears once for each of its $d(v)$ edges, contributing $d(v) \cdot d(v)$ — a double counting:
$$
\sum_{v} d(v)^2 = \sum_{uv \text{ an edge}}\bigl(d(u) + d(v)\bigr) \le ne.
$$
By the inequality between the quadratic and arithmetic means (or Cauchy–Schwarz), $\sum d(v)^2 \ge \frac{1}{n}\bigl(\sum d(v)\bigr)^2 = \frac{(2e)^2}{n}$, using the handshake lemma. So $\frac{4e^2}{n} \le ne$, which gives $e \le \frac{n^2}{4}$.

**Construction.** In the complete bipartite graph every edge goes between the groups, and among any three vertices two are in the same group and therefore not adjacent: there is no triangle. It has $\lfloor n/2\rfloor \cdot \lceil n/2\rceil = \lfloor n^2/4\rfloor$ edges.
:::

::: widget graph
nodes: A; B; C; X; Y; Z
edges: A-X; A-Y; A-Z; B-X; B-Y; B-Z; C-X; C-Y; C-Z
algorithm: colour
caption: The complete bipartite graph on $3 + 3$ vertices: $9 = 6^2/4$ edges and no triangle, so Mantel's bound is reached. Run the colouring — two colours suffice. Add any edge inside one side in your mind (say A–B): it makes triangles with every vertex on the other side.
:::

::: quiz
What is the largest number of edges in a graph with $7$ vertices and no triangle?
- [ ] $10$
- [x] $12$
- [ ] $14$
- [ ] $21$
::: solution
By [[#thm-mantel]], at most $\lfloor 49/4\rfloor = 12$, and the complete bipartite graph on $3 + 4$ vertices has $3 \times 4 = 12$ edges and no triangle.
:::
:::

## Induction

When a problem of size $n$ contains a problem of size $n - 1$ (or $n/2$), **induction** is the natural tool: assume the smaller case, and build the larger one out of it.

::: theorem Trominoes on a damaged board {#thm-tromino}
For every $n \ge 1$, a $2^n \times 2^n$ board with any one square removed can be tiled exactly by L-shaped trominoes (pieces made of three squares in an L).
:::

::: proof
Induction on $n$. For $n = 1$ the board is $2 \times 2$, and removing any one square leaves an L-tromino.

Suppose the statement holds for $2^{n-1} \times 2^{n-1}$ boards, and take a $2^n \times 2^n$ board with one square removed. Cut it into four quarters of size $2^{n-1} \times 2^{n-1}$. The removed square lies in one quarter. Place one tromino at the centre of the board so that it covers one square of each of the **other three** quarters — the three squares at the centre corner of those quarters form an L. Now each of the four quarters has exactly one square that is missing or covered, so by the induction hypothesis each can be tiled with trominoes. Together with the central tromino this tiles the whole board.
:::

::: intuition Make the problem self-similar
The trick of the central tromino is typical: the induction hypothesis talks about boards with **one** missing square, so we arranged for each quarter to have exactly one. When an induction seems not to fit, ask what extra square, edge or condition you could add to turn the pieces into smaller copies of the original problem. Sometimes it helps to prove a *stronger* statement, because the stronger induction hypothesis gives you more to work with.
:::

::: example Coins on a scale {#ex-coins}
Among $3^n$ coins one is fake and lighter than the others, which all weigh the same. Show that $n$ weighings on a balance (without weights) are enough to find it.
::: solution
**Idea:** induction by thirds.

For $n = 1$, put one coin on each pan: if they balance, the third coin is fake; otherwise the lighter pan holds it. Suppose $n - 1$ weighings suffice for $3^{n-1}$ coins. With $3^n$ coins, split them into three groups of $3^{n-1}$ and weigh two groups against each other. If one pan is lighter, the fake is there; if they balance, it is in the third group. Either way one weighing reduces the problem to $3^{n-1}$ coins, which need $n - 1$ more weighings by the induction hypothesis: $n$ in all.

(A bound also exists: each weighing has $3$ outcomes, so $n$ weighings distinguish at most $3^n$ possibilities. So with $3^n + 1$ coins, $n$ weighings are not always enough.)
:::
:::

## Averaging and colouring

Two more ideas solve a great many problems.

::: theorem The averaging principle {#thm-averaging}
Among finitely many real numbers, at least one is greater than or equal to their average, and at least one is less than or equal to it. If the numbers are integers and the average is not an integer, some number is at least the average rounded up.
:::

::: proof
If every number were smaller than the average $A$, their sum would be smaller than (number of terms) $\times A$, which is the sum — a contradiction. The second statement is the same argument the other way round. If the numbers are integers, a number that is at least $A$ is at least $\lceil A\rceil$.
:::

This is the pigeonhole principle in another form. The skill is to choose *what* to average.

::: example Three in a row {#ex-three}
The numbers $1, 2, \dots, 10$ are placed around a circle in some order. Prove that some three neighbouring numbers have a sum of at least $17$.
::: solution
**Idea:** average the ten sums of three neighbours.

There are $10$ groups of three neighbouring numbers (one starting at each position). Every number belongs to exactly $3$ groups, so the ten group sums add up to $3 \times (1 + 2 + \dots + 10) = 165$. Their average is $16.5$. By [[#thm-averaging]] some group sum is at least $16.5$, and since sums are integers, at least $17$.
:::
:::

Colourings, met in [[olympiad-combinatorics-1/invariants]], remain the main tool for tiling problems: colour the board so that each tile covers a fixed mixture of colours, then compare with the board. The exercises include an example where the colouring gives a parity contradiction.

::: remark Writing up a solution
An olympiad solution is marked on whether it *proves* the answer. A good write-up states the answer first; then gives the key idea in a sentence ("Consider a longest path", "Count pairs (person, club) in two ways"); then the argument, with every case covered and every claim justified; and for a "largest" problem it clearly separates the bound from the construction. Define your notation, number the cases, and when you use a known theorem, say which one. Read it back as a sceptical stranger would.
:::

::: application Combinatorics behind computing
The questions of this course are the everyday questions of computer science. How many steps does an algorithm take (recurrences and generating functions)? Does it always stop (monovariants)? What is the best possible network, schedule or code (bounds and constructions)? Turán's generalisation of Mantel's theorem, for example, is a basic tool in the analysis of networks, and the bound in [[#ex-coins]] — each test has only a few outcomes, so few tests cannot tell many cases apart — is the information-theory argument behind the limits on how fast any comparison-based sorting can be.
:::

::: history
George Pólya's book *How to Solve It* (1945) set out the habits of a problem solver — understand the problem, look at special cases, find a related problem, look back at the solution — and is still read by olympiad students today. Willem Mantel published his theorem on triangle-free graphs in 1907, and Pál Turán extended it in 1941 to graphs without a complete subgraph of any given size, founding extremal graph theory. The tromino theorem [[#thm-tromino]] was proved by Solomon Golomb, who introduced the name "polyomino" in 1953. Paul Erdős and George Szekeres proved their theorem on increasing and decreasing subsequences, which appears in the exercises, in 1935.
:::

## Where this leads

This chapter completes the olympiad combinatorics course; every earlier chapter supplied one of the tools — [[olympiad-combinatorics-2/double-counting]], [[olympiad-combinatorics-2/generating-functions]], [[olympiad-combinatorics-2/inclusion-exclusion]], [[olympiad-combinatorics-2/graph-theory]], [[olympiad-combinatorics-2/extremal-principle]] and [[olympiad-combinatorics-2/monovariants]]. The same habits work in the other olympiad areas: see [[olympiad-algebra-2/algebra-problem-solving]], [[olympiad-number-theory-2/nt-problem-solving]] and [[olympiad-geometry-2/geometry-problem-solving]]. The mean inequality used for Mantel's theorem is in [[olympiad-algebra-2/classical-inequalities]], and induction itself in [[sequences-and-proof/proof-by-induction]].

::: summary
- **Small cases** suggest answers and proofs, but patterns can lie ($1, 2, 4, 8, 16, 31$): always prove the guess.
- A "largest possible" answer needs a **bound** and a **construction** — kings on a chessboard, Mantel's theorem $e \le n^2/4$ ([[#thm-mantel]]).
- **Induction** works when a problem contains a smaller copy of itself; arrange the pieces to match the hypothesis, as with the central tromino ([[#thm-tromino]]).
- **Averaging** ([[#thm-averaging]]): some value is at least the average; choose cleverly what to average.
- **Colourings** turn tiling problems into counting problems.
- Write solutions that state the answer, the key idea and a complete argument.
:::

## Exercises

::: exercise Peaceful rooks {level=1 check="8"}
What is the largest number of rooks that can be placed on an $8 \times 8$ chessboard so that no two attack each other (a rook attacks along its row and column)?
::: solution
**Idea:** bound and construction. **Bound:** each of the $8$ rows holds at most one rook, so there are at most $8$. **Construction:** rooks on one long diagonal: no two share a row or a column. The answer is $8$.
:::
:::

::: exercise Five points {level=1 check="16"}
Five points on a circle are joined by all possible chords, with no three chords meeting at a point inside. How many regions are formed?
::: solution
**Idea:** the formula of [[#ex-circle]]: $1 + \binom52 + \binom54 = 1 + 10 + 5 = 16$.
:::
:::

::: exercise No triangles on nine vertices {level=2 check="20"}
What is the largest number of edges a graph with $9$ vertices can have if it contains no triangle?
::: solution
**Idea:** Mantel's theorem with its construction. The bound is $\lfloor 81/4\rfloor = 20$ (the number of edges is a whole number at most $20.25$). The complete bipartite graph on $4 + 5$ vertices has $4 \times 5 = 20$ edges and no triangle. The answer is $20$.
:::
:::

::: exercise Kings on a larger board {level=2 check="25"}
What is the largest number of kings on a $10 \times 10$ board, no two attacking each other?
::: solution
**Idea:** as in [[#ex-kings]]. The board splits into $25$ blocks of $2 \times 2$, each holding at most one king, so there are at most $25$; kings on all squares with an odd row number and an odd column number give $25$ peaceful kings.
:::
:::

::: exercise Ten lines {level=2 check="56"}
Ten lines are drawn in the plane, no two parallel and no three through one point. Into how many regions do they divide the plane?
::: solution
**Idea:** the recurrence of [[#ex-lines]]. $R_{10} = 1 + \frac{10 \times 11}{2} = 1 + 55 = 56$.
:::
:::

::: exercise Monotone subsequences {level=3}
Prove that any sequence of $10$ different real numbers contains an increasing subsequence of length $4$ or a decreasing subsequence of length $4$. (A subsequence keeps the original order but may skip terms.)
::: hint
Label each term $a_k$ with the pair $(i_k, d_k)$: the lengths of the longest increasing and longest decreasing subsequences **ending** at $a_k$. Show that different terms get different labels.
:::
::: solution
**Idea:** labels and the pigeonhole principle.

Give the term $a_k$ the label $(i_k, d_k)$ as in the hint. Take two terms $a_j$, $a_k$ with $j < k$. If $a_j < a_k$, then any increasing subsequence ending at $a_j$ can be extended by $a_k$, so $i_k \ge i_j + 1$. If $a_j > a_k$, then similarly $d_k \ge d_j + 1$. Either way the labels of $a_j$ and $a_k$ differ.

Suppose there were no monotone subsequence of length $4$. Then every $i_k$ and $d_k$ is one of $1, 2, 3$, so there are at most $3 \times 3 = 9$ different labels. But there are $10$ terms with $10$ different labels — a contradiction. (The same argument shows that $n^2 + 1$ numbers always contain a monotone subsequence of length $n + 1$: this is the Erdős–Szekeres theorem.)
:::
:::

::: exercise Ts and a square {level=3}
Prove that an $8 \times 8$ board cannot be tiled by $15$ T-shaped tetrominoes (three squares in a row with one more square attached to the middle one) and one $2 \times 2$ square.
::: hint
Colour the board like a chessboard. How many black squares does each piece cover?
:::
::: solution
**Idea:** a chessboard colouring and a parity argument.

Colour the board in the usual way: $32$ black and $32$ white squares. The $2 \times 2$ square always covers $2$ black and $2$ white squares. A T-tetromino covers its middle square and three squares around it: the three neighbours of the middle square all have the opposite colour to it, so the T covers $3$ squares of one colour and $1$ of the other. For each piece, let its score be (black covered) $-$ (white covered): the square scores $0$ and each T scores $+2$ or $-2$.

A tiling of the board would have total score $32 - 32 = 0$. But the total is the sum of $15$ numbers $\pm 2$, that is $2 \times$ (a sum of $15$ numbers $\pm 1$). A sum of an odd number of odd numbers is odd, so it is not $0$, and the total score is not $0$. So no such tiling exists.
:::
:::

::: exercise No divisors {level=3 check="10"}
What is the largest number of elements of $\{1, 2, \dots, 20\}$ that can be chosen so that no chosen number divides another chosen number?
::: hint
Write every number as $2^a \times m$ with $m$ odd. How many possible values of $m$ are there?
:::
::: solution
**Idea:** bound by pigeonholes named by odd parts, and a construction from the top half.

**Bound.** Write each number from $1$ to $20$ as $2^a m$ with $m$ odd; $m$ is one of the $10$ odd numbers $1, 3, \dots, 19$. Two numbers with the same odd part, $2^a m$ and $2^b m$ with $a < b$, satisfy $2^a m \mid 2^b m$. So a good set contains at most one number for each odd part: at most $10$ numbers.

**Construction.** Take $11, 12, \dots, 20$. If one of them divided a different one, the larger would be at least twice the smaller, so at least $22$ — impossible.

The answer is $10$.
:::
:::

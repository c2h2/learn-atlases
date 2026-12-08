In the eighteenth century the town of Königsberg had seven bridges joining the two banks of its river and two islands. People asked whether one could take a walk that crossed every bridge exactly once. Leonhard Euler saw that the shapes of the islands, the lengths of the bridges and the route of the walk inside each piece of land do not matter at all. All that matters is **which pieces of land are joined by which bridges**: four dots and seven lines. With that picture he settled the question in a few lines — and graph theory was born.

A **graph** is that picture: dots, some of them joined by lines. It is the natural language for anything made of objects and connections — people and friendships, towns and roads, computers and cables, exams and clashes. This chapter introduces the basic words and the four results every olympiad student should know: the handshake lemma, the edge count of a tree, Euler's theorem on walks, and colouring.

## Graphs and degrees

::: definition Graph {#def-graph}
A **graph** consists of a finite set of **vertices** and a set of **edges**, each edge joining two different vertices; two vertices are joined by at most one edge. Vertices joined by an edge are **adjacent** (or neighbours). The **degree** $d(v)$ of a vertex $v$ is the number of edges at $v$.
:::

If we allow several edges between the same two vertices (as with the Königsberg bridges) we speak of a **multigraph**; the results of this chapter about degrees and Euler walks hold for multigraphs too. A graph in which every two vertices are adjacent is a **complete graph** $K_n$; it has $\binom{n}{2}$ edges and every degree is $n - 1$.

::: theorem The handshake lemma {#thm-handshake}
In every graph, the sum of the degrees of all the vertices is twice the number of edges:
$$
\sum_{v} d(v) = 2e.
$$
Consequently, the number of vertices of odd degree is even.
:::

::: proof
Count the pairs (vertex, edge at that vertex) in two ways. Each edge has two ends, so there are $2e$ pairs; vertex by vertex, there are $\sum d(v)$ pairs. So $\sum d(v) = 2e$ is even. The vertices of even degree contribute an even amount to this sum, so the vertices of odd degree contribute an even amount too; a sum of odd numbers is even only when there is an even number of them.
:::

::: example Who has the same number of friends? {#ex-same-degree}
Show that at any party with at least two people, two of the people have the same number of friends at the party. (Friendship is mutual.)
::: solution
**Idea:** degrees, and the pigeonhole principle.

Let there be $n \ge 2$ people; make each person a vertex and each friendship an edge. Every degree is one of $0, 1, \dots, n - 1$: $n$ possible values for $n$ people. But $0$ and $n - 1$ cannot both occur: a person with $n - 1$ friends is friends with everybody, so nobody has $0$ friends. So the $n$ degrees take at most $n - 1$ different values, and by the pigeonhole principle two people have the same degree.
:::
:::

::: example A degree sequence {#ex-degree-seq}
Is there a graph with six vertices whose degrees are $5, 5, 4, 3, 2, 1$?
::: solution
**Idea:** the sum is even, so the handshake lemma allows it — look more closely.

The sum is $20$, which is even, so [[#thm-handshake]] does not rule it out. But the two vertices of degree $5$ are each adjacent to *all* the other five vertices. Then every other vertex is adjacent to both of them, so every degree is at least $2$ — and the vertex of degree $1$ is impossible. No such graph exists.
:::
:::

::: warning The handshake lemma is necessary, not sufficient
An even degree sum is needed for a graph to exist, but it does not guarantee one, as [[#ex-degree-seq]] shows. To prove that a graph with given properties exists, draw one (or describe it exactly).
:::

::: quiz
A graph has $10$ vertices, each of degree $3$. How many edges does it have?
- [ ] $30$
- [x] $15$
- [ ] $13$
- [ ] It cannot exist
::: solution
By the handshake lemma $2e = 10 \times 3 = 30$, so $e = 15$. (Such a graph exists: the famous Petersen graph is one.)
:::
:::

## Paths, cycles and trees

A **walk** is a sequence of vertices in which each is adjacent to the next; a **path** is a walk with no repeated vertex. A **cycle** is a walk that returns to its start, with at least three vertices and no other repetition. A graph is **connected** if every two vertices are joined by a path.

::: definition Tree {#def-tree}
A **tree** is a connected graph with no cycles. A **leaf** of a tree is a vertex of degree $1$.
:::

Family trees, the folders on a computer and the branches of a knockout tournament are all trees. The key fact about trees is their number of edges.

::: theorem Edges of a tree {#thm-tree}
Every tree with at least two vertices has at least two leaves, and every tree with $n$ vertices has exactly $n - 1$ edges.
:::

::: proof
**Leaves.** Take a longest path $v_1v_2\dots v_k$ in the tree (there is one, because the tree is finite and has an edge). If $v_1$ had a neighbour $w$ other than $v_2$, then either $w$ is on the path, and $v_1 \dots w\, v_1$ would be a cycle, or $w$ is not on the path, and $w\,v_1v_2\dots v_k$ would be a longer path. Both are impossible, so $d(v_1) = 1$. The same argument shows that $d(v_k) = 1$.

**Edges.** Use induction on $n$. A tree with $1$ vertex has $0$ edges. Let $n \ge 2$ and suppose every tree with $n - 1$ vertices has $n - 2$ edges. A tree $T$ with $n$ vertices has a leaf $v$. Removing $v$ and its one edge leaves a graph that has no cycles and is still connected (a path between two other vertices never passes through a vertex of degree $1$). So it is a tree with $n - 1$ vertices and $n - 2$ edges, and $T$ has $n - 1$ edges.
:::

::: example Counting leaves {#ex-leaves}
A tree has $5$ vertices of degree $3$, and every other vertex is a leaf. How many leaves does it have?
::: solution
**Idea:** combine the handshake lemma with [[#thm-tree]].

Let there be $L$ leaves. Then there are $n = 5 + L$ vertices and $n - 1 = 4 + L$ edges. The degree sum is $5 \times 3 + L \times 1 = 15 + L$, and by the handshake lemma it equals $2(4 + L) = 8 + 2L$. So $15 + L = 8 + 2L$, giving $L = 7$.

:::
:::

::: remark Counting labelled trees
How many different trees are there on the vertices $1, 2, \dots, n$? For $n = 3$ there are $3$ (choose the middle vertex), and for $n = 4$ there are $16$. The general answer, **Cayley's formula**, is $n^{n-2}$. It has many beautiful proofs; one of them is a bijection between trees and sequences of length $n - 2$ with entries from $1$ to $n$.
:::

## Euler trails and circuits

::: definition Euler trail and circuit {#def-euler}
An **Euler trail** in a (multi)graph is a walk that uses every edge exactly once. An **Euler circuit** is an Euler trail that ends where it started.
:::

Drawing a figure "without lifting the pencil and without going over any line twice" means finding an Euler trail.

::: theorem Euler's theorem {#thm-euler}
Let $G$ be a connected (multi)graph with at least one edge.
- $G$ has an Euler circuit if and only if every vertex has even degree.
- $G$ has an Euler trail that is not a circuit if and only if exactly two vertices have odd degree; the trail then starts at one of them and ends at the other.
:::

::: proof
**Necessity.** Follow an Euler trail. Each time it passes *through* a vertex it uses two edges there, one in and one out. So every vertex other than the start and the end uses its edges in pairs and has even degree. If the trail is a circuit, the first and last edges pair up at the start as well, so all degrees are even; otherwise the start and end have odd degree and all the others even.

**Sufficiency for circuits.** Suppose all degrees are even. Among all closed walks that use no edge twice, take a longest one, $W$. (There is at least one: walk from a vertex along unused edges; whenever you enter a vertex other than the start you have used an odd number of its edges, so an unused one remains, and since the graph is finite you must get stuck — which can only happen back at the start.) Suppose $W$ misses some edge. Because $G$ is connected, some vertex $u$ on $W$ has an edge not in $W$. Delete the edges of $W$: every degree drops by an even number, so all degrees are still even. By the same argument as before, there is a closed walk $W'$ from $u$ in the remaining edges. Following $W$ to $u$, then going round $W'$, then finishing $W$ gives a longer closed walk without repeated edges — a contradiction. So $W$ uses every edge: it is an Euler circuit.

**Sufficiency for trails.** If exactly two vertices $a$ and $b$ have odd degree, add an extra edge $ab$. Now all degrees are even, so there is an Euler circuit; it uses the extra edge once, and removing it leaves an Euler trail from $a$ to $b$.
:::

::: example The bridges of Königsberg {#ex-konigsberg}
In Königsberg, one island was joined to each bank by two bridges and to the other island by one, the other island was joined to each bank by one bridge. Is there a walk crossing each bridge exactly once?
::: solution
**Idea:** compute the degrees of the four land masses.

The first island has $2 + 2 + 1 = 5$ bridges, each bank has $2 + 1 = 3$, and the second island has $1 + 1 + 1 = 3$. All four land masses have odd degree. An Euler trail allows at most two vertices of odd degree, so by [[#thm-euler]] there is no such walk.
:::
:::

::: example The house in one stroke {#ex-house}
A child's drawing of a house is a square with both diagonals and a triangular roof on top: $5$ corners and $8$ lines. Can it be drawn in one stroke? Where must you start?
::: solution
**Idea:** degrees again.

The two bottom corners each meet the bottom side, a vertical side and a diagonal: degree $3$. The two top corners of the square meet the top side, a vertical side, a diagonal and a roof line: degree $4$. The top of the roof has degree $2$. Exactly two vertices have odd degree, so there is an Euler trail, and it must start at one bottom corner and end at the other. One trail, labelling the bottom corners $A, B$, the top corners $C, D$ and the roof $E$: $A\,B\,D\,C\,E\,D\,A\,C\,B$.
:::
:::

::: widget graph
nodes: A; B; C; D; E
edges: A-B; A-C; A-D; A-E; B-C; B-D; B-E; C-D; C-E; D-E
algorithm: euler
start: A
caption: The complete graph $K_5$: every vertex has degree $4$, which is even, so it has an Euler circuit. Step through the algorithm to watch it trace all $10$ edges and return to A. Delete an edge in your head: which two vertices become odd, and where must a trail then start?
:::

::: quiz
What is the smallest number of strokes needed to draw a connected figure with exactly $8$ vertices of odd degree?
- [ ] $2$
- [x] $4$
- [ ] $8$
- [ ] $1$
::: solution
Each stroke is a trail, and a trail has at most two odd-degree ends, while every odd vertex must be the end of some stroke. So at least $8/2 = 4$ strokes are needed. Four are enough: add $3$ extra edges pairing up six of the odd vertices, draw the Euler trail between the last two, and cut it at the extra edges.
:::
:::

## Colouring

::: definition Colouring and chromatic number {#def-colouring}
A **(proper) colouring** of a graph gives each vertex a colour so that adjacent vertices have different colours. The **chromatic number** $\chi(G)$ is the smallest number of colours needed. A graph with $\chi(G) \le 2$ is called **bipartite**: its vertices split into two groups with every edge going between the groups.
:::

Colouring is the mathematics of avoiding clashes. If the vertices are exams and an edge means "some student takes both", a colouring is a timetable in which no student has two exams at once, and $\chi(G)$ is the smallest number of exam sessions.

::: theorem The greedy bound {#thm-greedy}
If every vertex of a graph $G$ has degree at most $\Delta$, then $G$ can be coloured with $\Delta + 1$ colours: $\chi(G) \le \Delta + 1$.
:::

::: proof
Colour the vertices one at a time, in any order, giving each the first of the colours $1, 2, \dots, \Delta + 1$ that none of its already coloured neighbours has. A vertex has at most $\Delta$ neighbours, so they use at most $\Delta$ colours, and at least one of the $\Delta + 1$ colours is always free. Adjacent vertices never get the same colour, because the later one of the two avoids the colour of the earlier.
:::

The bound is reached by complete graphs ($K_n$ needs $n$ colours and has $\Delta = n - 1$) and by cycles of odd length, but for most graphs far fewer colours are enough. Two colours are enough exactly when there is no odd cycle.

::: theorem Bipartite graphs {#thm-bipartite}
A graph is bipartite if and only if it has no cycle of odd length.
:::

::: proof
**Only if.** In a $2$-colouring, the colours alternate along any cycle, so after an odd number of steps we would be on the other colour — but a cycle returns to its start. So every cycle has even length.

**If.** It is enough to colour each connected piece separately, so let $G$ be connected with no odd cycle. Pick a vertex $r$ and colour each vertex $v$ red or blue according to whether the shortest path from $r$ to $v$ has even or odd length. Suppose an edge $uv$ joined two vertices of the same colour. Then a shortest path from $r$ to $u$, the edge $uv$, and a shortest path from $v$ back to $r$ make a closed walk of odd length (even $+ 1 +$ even, or odd $+ 1 +$ odd). A closed walk of odd length always contains an odd cycle: if it repeats a vertex, it splits at that vertex into two shorter closed walks whose lengths add to an odd number, so one of them is odd, and we repeat until no vertex repeats. This contradicts the assumption, so the colouring is proper.
:::

::: widget graph
nodes: A; B; C; D; E; F; G
edges: A-B; B-C; C-D; D-E; E-A; F-A; F-B; F-C; F-D; F-E; G-C; G-D
algorithm: colour
caption: Greedy colouring, step by step. The outer cycle A B C D E has odd length, so it alone needs $3$ colours; F is joined to all five, so it needs a fourth. Try dragging the vertices, and think about whether a different order of colouring could ever use fewer than $4$ colours here.
:::

::: example Six people {#ex-ramsey}
Show that among any six people there are three who all know each other or three who are all strangers to each other. Is the same true for five people?
::: solution
**Idea:** colour the edges of $K_6$ and look at one vertex.

Draw the six people as the vertices of $K_6$ and colour each edge red if the two people know each other and blue if not. We must find a triangle with all three edges the same colour.

Pick a person $P$. $P$ has $5$ edges, so by the pigeonhole principle at least $3$ of them have the same colour, say red, to $X$, $Y$ and $Z$. If any of the edges $XY$, $XZ$, $YZ$ is red, it forms a red triangle with $P$. If none is red, then $XYZ$ is a blue triangle. Either way we are done (and the same argument works if the three edges are blue).

For five people it is false: seat them round a table and let each person know exactly their two neighbours. The "know" edges form a $5$-cycle and the "strangers" edges form another $5$-cycle (the pentagram), and neither contains a triangle.
:::
:::

::: application Maps and frequencies
Colour a map so that countries sharing a border get different colours: make each country a vertex and join neighbours, and you are colouring a graph drawn in the plane. The **four colour theorem** says four colours always suffice. The same mathematics assigns radio frequencies to transmitters (nearby transmitters must use different frequencies) and registers to variables in a computer program (variables in use at the same time need different registers).
:::

::: history
Euler's solution of the Königsberg problem, presented in 1736, is regarded as the first paper in graph theory, although he drew no graphs: he argued with the numbers of bridges at each piece of land. Trees were studied in the nineteenth century by Gustav Kirchhoff, in electrical networks, and by Arthur Cayley, who counted them and used them to describe molecules; Cayley's formula $n^{n-2}$ appeared in 1889. The question whether four colours suffice for every map was raised by Francis Guthrie in 1852, and resisted proof until 1976, when Kenneth Appel and Wolfgang Haken proved it with the help of a long computer check — the first major theorem whose proof relied on a computer.
:::

## Where this leads

Graphs are everywhere in the rest of this course. The longest-path argument in [[#thm-tree]] is an example of [[olympiad-combinatorics-2/extremal-principle]], where tournaments (graphs with directed edges) also appear. In [[olympiad-combinatorics-2/monovariants]] a process on a graph is shown to stop, and in [[olympiad-combinatorics-2/combinatorics-problem-solving]] we find the largest number of edges a graph can have without a triangle. The handshake lemma came from [[olympiad-combinatorics-2/double-counting]] and first appeared in [[olympiad-combinatorics-1/invariants]].

::: summary
- A **graph** is vertices and edges; the **degree** of a vertex counts its edges.
- **Handshake lemma** ([[#thm-handshake]]): $\sum d(v) = 2e$, so the number of odd vertices is even. It is necessary but not sufficient for a graph to exist.
- A **tree** is connected with no cycles; it has at least two leaves and exactly $n - 1$ edges ([[#thm-tree]]).
- **Euler's theorem** ([[#thm-euler]]): a connected graph has an Euler circuit iff all degrees are even, and an Euler trail iff $0$ or $2$ degrees are odd.
- **Colouring**: $\chi(G) \le \Delta + 1$ by the greedy method ([[#thm-greedy]]); a graph is $2$-colourable iff it has no odd cycle ([[#thm-bipartite]]).
- Among six people there are always three mutual friends or three mutual strangers.
:::

## Exercises

::: exercise Counting edges {level=1 check="20"}
A graph has $10$ vertices, each of degree $4$. How many edges does it have?
::: solution
**Idea:** the handshake lemma. $2e = 10 \times 4 = 40$, so $e = 20$.
:::
:::

::: exercise A tree with fifteen vertices {level=1 check="14"}
A road network joins $15$ villages so that there is exactly one route (without going back on itself) between any two villages. How many roads are there?
::: solution
**Idea:** recognise a tree. A network with exactly one route between any two villages is connected (there is a route) and has no cycle (a cycle would give two routes between two of its villages). So it is a tree, and by [[#thm-tree]] it has $15 - 1 = 14$ roads.
:::
:::

::: exercise Leaves again {level=2 check="6"}
A tree has $4$ vertices of degree $3$, $2$ vertices of degree $2$, and all its other vertices are leaves. How many leaves does it have?
::: solution
**Idea:** handshake lemma plus $e = n - 1$. With $L$ leaves there are $n = 6 + L$ vertices and $5 + L$ edges. The degree sum is $12 + 4 + L = 16 + L = 2(5 + L) = 10 + 2L$, so $L = 6$.
:::
:::

::: exercise Strokes for K6 {level=2 check="3"}
What is the smallest number of strokes (without going over any line twice) needed to draw all $15$ edges of the complete graph $K_6$?
::: solution
**Idea:** count odd vertices. Every vertex of $K_6$ has degree $5$, so all $6$ vertices are odd. Each stroke has at most $2$ odd ends and every odd vertex is an end of some stroke, so at least $3$ strokes are needed. Three suffice: add two extra edges, joining two pairs of odd vertices; now exactly two vertices are odd, so by [[#thm-euler]] there is an Euler trail; removing the two extra edges cuts it into $3$ strokes.
:::
:::

::: exercise A wheel {level=2 check="4"}
A **wheel** has a centre joined to every vertex of a cycle of $7$ rim vertices. What is its chromatic number?
::: solution
**Idea:** odd cycle plus a vertex joined to all of it. The rim is a cycle of odd length $7$, which is not bipartite ([[#thm-bipartite]]), so it needs $3$ colours. The centre is adjacent to every rim vertex, so it needs a colour not used on the rim: at least $4$. Four suffice: colour the rim $1, 2, 1, 2, 1, 2, 3$ and the centre $4$. So $\chi = 4$.
:::
:::

::: exercise Many edges force a cycle {level=3}
Prove that a graph with $n$ vertices and at least $n$ edges contains a cycle.
::: hint
If there is no cycle, each connected piece is a tree. Count its edges.
:::
::: solution
**Idea:** a graph without cycles is a collection of trees, and trees have few edges.

Suppose the graph has no cycle. Split it into its connected pieces, with $n_1, n_2, \dots, n_c$ vertices, where $n_1 + \dots + n_c = n$ and $c \ge 1$. Each piece is connected and has no cycle, so it is a tree, with $n_i - 1$ edges by [[#thm-tree]] (a single vertex counts as a tree with $0$ edges). The total number of edges is $(n_1 - 1) + \dots + (n_c - 1) = n - c \le n - 1$. This contradicts having at least $n$ edges, so there is a cycle.
:::
:::

::: exercise No bridges {level=3}
An edge of a connected graph is a **bridge** if removing it disconnects the graph. Prove that if every vertex of a connected graph has even degree, then no edge is a bridge.
::: hint
After removing a bridge $uv$, look at the piece containing $u$ on its own and apply the handshake lemma to it.
:::
::: solution
**Idea:** a bridge would leave a piece with exactly one odd vertex.

Suppose $uv$ is a bridge. Remove it; the graph falls into pieces, and $u$ and $v$ lie in different pieces (otherwise a path from $u$ to $v$ would still connect everything). Look at the piece $H$ containing $u$. In $H$ the degree of $u$ is $d(u) - 1$, which is odd, while every other vertex of $H$ keeps its even degree (it was not an end of the removed edge). So $H$, a graph in its own right, has exactly one vertex of odd degree, contradicting [[#thm-handshake]]. Hence there is no bridge.
:::
:::

::: exercise Leaves from a big vertex {level=3}
Prove that a tree with a vertex of degree $k$ has at least $k$ leaves.
::: hint
Write the degree sum in two ways: it is $2(n - 1)$, and it is at least (the big degree) $+$ (the leaves) $+ 2 \times$ (all the other vertices).
:::
::: solution
**Idea:** the handshake lemma and [[#thm-tree]] together bound the number of leaves.

Let the tree have $n$ vertices, $L$ leaves and a vertex $v$ of degree $k \ge 2$ (for $k = 1$ the claim follows from [[#thm-tree]]). The other $n - 1 - L$ vertices are not leaves, so each has degree at least $2$ (no vertex of a tree with an edge has degree $0$). The degree sum is $2e = 2(n - 1)$, so
$$
2(n - 1) \ge k + L + 2(n - 1 - L) = 2(n - 1) + k - L.
$$
Hence $L \ge k$. A star — one centre joined to $k$ leaves — shows the bound cannot be improved.
:::
:::

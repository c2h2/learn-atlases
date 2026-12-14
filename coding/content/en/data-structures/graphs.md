A map app is asked for the quickest way from the station to the library. A social network suggests "people you may know". A school's timetabling program must make sure that no pupil has two exams at once. A sixth-former planning her courses needs to know which ones must come before which. These problems look nothing alike, but underneath they are the same: there are some **things** — bus stops, people, exams, courses — and some **connections** between pairs of them — bus routes, friendships, shared pupils, prerequisites. Every question is a question about the pattern of connections.

A structure made of things and connections is called a **graph**. Trees ([[data-structures/trees]]) are graphs of a special kind, in which there is exactly one route between any two nodes; a general graph may have many routes, or none, and may go round in circles. Graphs are the most general structure in this course, and the most widely used outside it: road and rail networks, the internet, electricity grids, molecules, the links between web pages and the dependencies between the parts of a program are all graphs.

In this chapter we learn the vocabulary of graphs, meet directed and weighted graphs, and compare the two standard ways of storing a graph in a program — the **adjacency matrix** and the **adjacency list** — and then use them to model real problems. The algorithms that *search* graphs, find shortest routes and much more come in Algorithms 2.

## Vertices and edges

::: definition Graph {#def-graph}
A **graph** $G = (V, E)$ consists of a set $V$ of **vertices** (also called nodes) and a set $E$ of **edges**, each edge joining a pair of different vertices. In an **undirected** graph an edge $\{u, v\}$ joins $u$ and $v$ both ways. Two vertices joined by an edge are **adjacent**, or **neighbours**. The **degree** of a vertex is the number of edges that meet it.
:::

We write $|V|$ for the number of vertices and $|E|$ for the number of edges; in formulas about cost, $V$ and $E$ on their own usually mean these numbers. Here is a small graph we will use as a running example, with five vertices and six edges:

$$
V = \{A, B, C, D, E\}, \qquad E = \{AB,\ AC,\ BC,\ BD,\ CE,\ DE\} .
$$

$B$ has neighbours $A$, $C$ and $D$, so its degree is $3$. A graph is just this information — which pairs are joined. How the graph is drawn, where the dots go and whether the lines are straight, carries no meaning at all.

Moving around a graph has its own words. A **path** is a sequence of vertices in which each is adjacent to the next, such as $A, B, D, E$; its **length** is its number of edges, here $3$. A **cycle** is a path of at least three edges that returns to its start without repeating an edge, such as $A, B, C, A$. A graph is **connected** if there is a path between every pair of vertices. In this language:

::: theorem Trees are graphs {#thm-tree-graph}
A **tree** is a connected graph with no cycles. A connected graph with $n$ vertices is a tree exactly when it has $n - 1$ edges.
:::

We proved in [[data-structures/trees#thm-edges]] that a tree with $n$ nodes has $n - 1$ edges; the converse, that a connected graph with $n - 1$ edges cannot contain a cycle, is proved in courses on graph theory. A connected graph with more edges than that must contain at least one cycle — and so offers at least two different routes between some pair of vertices. That is what makes graphs harder to work with than trees: an algorithm walking around a graph must remember where it has been, or it may go round a cycle for ever.

There is a simple fact connecting degrees and edges, sometimes called the **handshake lemma**: if everybody at a party shakes some hands, the total number of hands shaken is twice the number of handshakes.

::: theorem Degrees and edges {#thm-handshake}
In any undirected graph, the sum of the degrees of all the vertices equals $2|E|$. In particular, the number of vertices of odd degree is even.
:::

::: proof
Each edge $\{u, v\}$ adds $1$ to the degree of $u$ and $1$ to the degree of $v$, so it contributes exactly $2$ to the sum of all the degrees. Adding up over all edges, the sum is $2|E|$. This is an even number; the vertices of even degree contribute an even amount to it, so the vertices of odd degree must also contribute an even amount, which needs an even number of them.
:::

In the running example the degrees are $A{:}\,2$, $B{:}\,3$, $C{:}\,3$, $D{:}\,2$, $E{:}\,2$, which add up to $12 = 2 \times 6$, and there are two vertices of odd degree.

## Directed and weighted graphs

Many connections only go one way. A one-way street can be driven along in one direction only; on a social network, you can follow someone who does not follow you back; a course can be a prerequisite of another, but not the other way round.

::: definition Directed graph {#def-digraph}
In a **directed graph** (or **digraph**), each edge is an ordered pair $(u, v)$, drawn as an arrow from $u$ to $v$; it allows travel from $u$ to $v$ but not back (unless there is also an edge $(v, u)$). The **out-degree** of a vertex is the number of edges leaving it, and its **in-degree** the number arriving at it.
:::

Other connections come with a number attached: the length of a road, the travel time between two stops, the cost of a flight, the bandwidth of a network link.

::: definition Weighted graph {#def-weighted}
A **weighted graph** has a number, its **weight**, attached to each edge. The **weight of a path** is the sum of the weights of its edges.
:::

A graph can be both directed and weighted — a map of one-way streets with their lengths — and the definitions combine in the obvious way. Here is a weighted, undirected graph of the bus routes in a small town, with the travel time in minutes on each edge.

::: widget graph
nodes: Station@0,2; Market@2,3; School@2,1; Park@4,3; Library@4,1
edges: Station-Market:4; Station-School:7; Market-School:2; Market-Park:6; School-Library:3; Park-Library:5
algorithm: dijkstra
start: Station
caption: Bus routes with travel times in minutes. Find the quickest route from Station to Library by eye first. The direct-looking route Station → School → Library takes 7 + 3 = 10 minutes, but Station → Market → School → Library takes 4 + 2 + 3 = 9. Then step through: the figure runs Dijkstra's shortest-path algorithm, which you will meet in Algorithms 2, and finds the quickest time from Station to every stop.
:::

A tree is a graph, and so is a linked list (a path); a graph is the general case of every linked structure in this course. The question now is how to store one.

## The adjacency matrix

Number the vertices $0$ to $n - 1$. The simplest way to record which pairs are joined is a table with a row and a column for each vertex.

::: definition Adjacency matrix {#def-matrix}
The **adjacency matrix** of a graph with vertices numbered $0$ to $n - 1$ is the $n \times n$ table $M$ in which $M[i][j] = 1$ if there is an edge from vertex $i$ to vertex $j$, and $0$ if there is not. For a weighted graph, $M[i][j]$ holds the weight of the edge, and a special value (such as $0$, `None` or $\infty$) marks a missing edge.
:::

For an undirected graph each edge $\{i, j\}$ sets both $M[i][j]$ and $M[j][i]$, so the matrix is **symmetric**: it reads the same when reflected in its main diagonal. A directed graph's matrix need not be.

::: example The running example as a matrix {#ex-matrix}
Build the adjacency matrix of the running example from its list of edges, print it, test whether $B$–$D$ and $A$–$E$ are edges, and list the neighbours of $C$.
::: solution
A Python dictionary turns each vertex name into its row and column number.

```python
vertices = ["A", "B", "C", "D", "E"]
edges = [("A", "B"), ("A", "C"), ("B", "C"), ("B", "D"), ("C", "E"), ("D", "E")]

index = {v: i for i, v in enumerate(vertices)}      # vertex name -> row/column number
n = len(vertices)
matrix = [[0] * n for _ in range(n)]
for u, v in edges:
    matrix[index[u]][index[v]] = 1
    matrix[index[v]][index[u]] = 1                  # undirected: both directions

print("  " + " ".join(vertices))
for v in vertices:
    print(v, " ".join(str(x) for x in matrix[index[v]]))

print(matrix[index["B"]][index["D"]] == 1, matrix[index["A"]][index["E"]] == 1)
row = matrix[index["C"]]
print([vertices[j] for j in range(n) if row[j] == 1])
```

Output:

```text
  A B C D E
A 0 1 1 0 0
B 1 0 1 1 0
C 1 1 0 0 1
D 0 1 0 0 1
E 0 0 1 1 0
True False
['A', 'B', 'E']
```

The matrix is symmetric, and its diagonal is all $0$ because no vertex is joined to itself. Each row sums to the vertex's degree. Testing for an edge is a single lookup, $O(1)$. Listing the neighbours of $C$, though, means reading all $n$ entries of its row, $O(V)$, even though $C$ has only three neighbours. Note the list comprehension that builds the rows: `[[0] * n] * n` would repeat one row $n$ times ([[data-structures/arrays-and-lists]]).
:::
:::

In the figure, a directed graph — who follows whom on a small social network — is shown both as arrows and as its adjacency matrix. Click entries of the matrix to add or remove edges.

::: widget relation
set: ava; ben; chloe; dev; eli
pairs: ava,ben; ava,chloe; ben,chloe; chloe,ava; chloe,dev; eli,chloe; eli,dev
name: F
caption: "ava F ben" means ava follows ben: row ava, column ben holds a 1. The matrix is not symmetric, because following is one-way — ava and chloe follow each other, but nobody follows eli back. Click entries to add the missing reverse edges one by one and watch the "symmetric" property: it becomes true exactly when every edge goes both ways, that is, when the graph could be drawn as an undirected graph.
:::

## The adjacency list

Most graphs that arise in practice are **sparse**: each vertex is joined to only a few others. A road junction meets three or four roads, not the other ten thousand junctions of the country. For such graphs the adjacency matrix is mostly zeros, and it wastes both memory and time.

::: definition Adjacency list {#def-adj-list}
The **adjacency list** representation stores, for each vertex, a list of its neighbours (for a directed graph, the vertices its edges lead to). For a weighted graph, each entry holds the neighbour together with the weight of the edge.
:::

In Python the natural form is a dictionary mapping each vertex to a list (or set) of its neighbours, so vertices can be named by strings instead of numbers ([[data-structures/hash-tables]]).

::: example The running example as adjacency lists {#ex-adj-list}
Build the adjacency lists of the running example from its edges, test the same two edges, and work out every degree.
::: solution
```python
edges = [("A", "B"), ("A", "C"), ("B", "C"), ("B", "D"), ("C", "E"), ("D", "E")]

graph = {}
for u, v in edges:
    graph.setdefault(u, []).append(v)
    graph.setdefault(v, []).append(u)              # undirected: both directions

for v in sorted(graph):
    print(v, graph[v])
print("D" in graph["B"], "E" in graph["A"])
degrees = {v: len(graph[v]) for v in graph}
print(degrees, sum(degrees.values()))
```

Output:

```text
A ['B', 'C']
B ['A', 'C', 'D']
C ['A', 'B', 'E']
D ['B', 'E']
E ['C', 'D']
True False
{'A': 2, 'B': 3, 'C': 3, 'D': 2, 'E': 2} 12
```

`setdefault(u, [])` returns `graph[u]`, first creating an empty list if `u` is new. Each undirected edge appears twice, once in each end's list, so the lists hold $2|E| = 12$ entries altogether — the handshake lemma again. Listing the neighbours of a vertex now takes time proportional to its degree, and the degree is just the length of its list. Testing for an edge with `in` searches one list, $O(\text{degree})$; storing **sets** of neighbours instead of lists would make that $O(1)$ on average.
:::
:::

## Matrix or list?

The two representations store the same information, so the choice is about cost.

::: theorem Costs of the two representations {#thm-representations}
For a graph with $V$ vertices and $E$ edges:

| | adjacency matrix | adjacency list |
|---|---|---|
| memory | $O(V^2)$ | $O(V + E)$ |
| is there an edge from $u$ to $v$? | $O(1)$ | $O(\text{degree of } u)$ |
| list the neighbours of $u$ | $O(V)$ | $O(\text{degree of } u)$ |
| visit every edge | $O(V^2)$ | $O(V + E)$ |
| add an edge | $O(1)$ | $O(1)$ |
| add a vertex | $O(V^2)$ (rebuild the table) | $O(1)$ |
:::

::: proof
The matrix has $V^2$ entries whatever the number of edges; testing an entry is an index into a list of lists, and listing neighbours or visiting every edge means reading whole rows. Adding a vertex needs a new row and a new column, which in a fixed-size table means building a bigger one. The lists hold one entry per edge (two for an undirected edge) plus one list per vertex, so $O(V + E)$ memory; the neighbours of $u$ are exactly its list, of length equal to its degree, and visiting every edge means reading every list. Adding an edge appends to one or two lists, and adding a vertex adds one empty list to a dictionary.
:::

How many edges can a graph have? In an undirected graph without loops or repeated edges, each of the $V$ vertices can be joined to at most $V - 1$ others, and each edge is counted from both ends, so
$$
|E| \le \frac{V(V-1)}{2} .
$$
A graph with close to this many edges is called **dense**; one with far fewer — a number of edges proportional to $V$, say — is **sparse**. The rule of thumb follows:

- Use an **adjacency list** for sparse graphs, which means most real graphs: road maps, social networks, the web, and almost every contest problem ([[olympiad-problem-solving/graph-problems]]). Algorithms that visit every edge, such as the graph searches of [[algorithms-2/graph-search]], then run in $O(V + E)$ time.
- Use an **adjacency matrix** for small or dense graphs, or when the main question is "are $u$ and $v$ joined?", asked over and over. It is also convenient in exam questions and on paper, and it allows some algorithms that work with whole rows and columns at once.

::: example Memory for a road map {#ex-memory}
A road map has $100\,000$ junctions and $150\,000$ two-way roads. Roughly how many entries does each representation need?
::: solution
The matrix needs $100\,000^2 = 10^{10}$ entries. Even at one bit per entry that is $10^{10}$ bits, about $1.25$ gigabytes, and almost all of them are $0$: each junction has on average $2 \times 150\,000 / 100\,000 = 3$ neighbours, so only $300\,000$ of the ten billion entries are $1$.

The adjacency lists need one list per junction and $2 \times 150\,000 = 300\,000$ entries in all: about $400\,000$ things to store. The list representation is about $25\,000$ times smaller, and listing a junction's neighbours reads $3$ entries instead of $100\,000$.
:::
:::

::: quiz
For which of these graphs is an adjacency matrix a sensible choice? Select all that apply.
- [x] the $12$ teams of a league, with an edge between every two teams that have played each other this season, near the end of the season
- [ ] the $2$ billion accounts of a social network, with an edge for each friendship
- [x] a graph of $30$ vertices in which the program constantly asks whether two given vertices are joined
- [ ] the pages of the web, with an edge for each link
::: solution
The league is small and dense — near the end of a season almost every pair of teams has played — so a $12 \times 12$ table is ideal. The $30$-vertex graph is small, and the $O(1)$ edge test is exactly what is needed. The social network and the web are enormous and sparse: each account or page is linked to a few hundred others at most, so a matrix would be almost entirely zeros and far too large to store.
:::
:::

## Modelling with graphs

The hard part of using graphs is often not the algorithm but the **modelling**: deciding what the vertices and edges should be, whether the edges are directed, and what their weights mean. Once a problem has been turned into a graph, a whole library of known algorithms becomes available.

A reusable class keeps the details in one place. This one stores an undirected weighted graph as a **dictionary of dictionaries**: `adj[u][v]` is the weight of the edge from `u` to `v`, so testing for an edge and finding its weight are both $O(1)$ on average.

```python
class Graph:
    """An undirected, weighted graph stored as a dictionary of dictionaries."""
    def __init__(self):
        self.adj = {}                       # vertex -> {neighbour: weight}

    def add_vertex(self, v):
        if v not in self.adj:
            self.adj[v] = {}

    def add_edge(self, u, v, weight=1):
        self.add_vertex(u)
        self.add_vertex(v)
        self.adj[u][v] = weight
        self.adj[v][u] = weight

    def has_edge(self, u, v):
        return u in self.adj and v in self.adj[u]

    def neighbours(self, v):
        return list(self.adj[v])

    def weight(self, u, v):
        return self.adj[u][v]
```

::: algorithm Weight of a route {#alg-route-weight}
Given a route as a list of vertices $r_0, r_1, \dots, r_k$:
```text
FUNCTION RouteWeight(G, route)
    total ← 0
    FOR i ← 0 TO LENGTH(route) - 2
        IF NOT G.HasEdge(route[i], route[i + 1]) THEN
            RETURN "no such route"
        ENDIF
        total ← total + G.Weight(route[i], route[i + 1])
    ENDFOR
    RETURN total
ENDFUNCTION
```
:::

::: example The bus map {#ex-bus-map}
Store the bus map of the figure in a `Graph`, together with a depot that has no routes yet. List the stops next to Market, check whether School and Park are directly joined, and find the time of the route Station, Market, School, Library.
::: solution
```python
# minutes by bus between stops
town = Graph()
for u, v, minutes in [("Station", "Market", 4), ("Station", "School", 7),
                      ("Market", "School", 2), ("Market", "Park", 6),
                      ("School", "Library", 3), ("Park", "Library", 5)]:
    town.add_edge(u, v, minutes)
town.add_vertex("Depot")                    # a stop with no routes yet

print(town.neighbours("Market"))
print(town.has_edge("School", "Park"), town.weight("Library", "School"))
route = ["Station", "Market", "School", "Library"]
print(sum(town.weight(route[i], route[i + 1]) for i in range(len(route) - 1)))
print({v: len(town.adj[v]) for v in town.adj})
```

Output:

```text
['Station', 'School', 'Park']
False 3
9
{'Station': 2, 'Market': 3, 'School': 3, 'Park': 2, 'Library': 2, 'Depot': 0}
```

The route takes $4 + 2 + 3 = 9$ minutes, the [[#alg-route-weight]] calculation with the error check left out because we know the route exists. The depot is a vertex of degree $0$: the graph is not connected, and no route can reach it. Without the explicit `add_vertex`, it would not be in the graph at all — a vertex that appears in no edge is easy to lose (Exercise 5).
:::
:::

Here are some other models, each with a decision to make.

- **A social network.** Vertices are people. Friendship is mutual, so edges are undirected; *following* is not, so a follower graph is directed. A suggestion of "people you may know" looks for vertices two edges away.
- **Course prerequisites.** Vertices are courses, with a directed edge from each course to the courses that need it. There must be no directed cycle — no course can be its own prerequisite, even indirectly — and a valid order in which to take the courses is a **topological order** ([[algorithms-2/graph-search]]).
- **An exam timetable.** Vertices are exams, with an edge between two exams that share a pupil. Exams joined by an edge must be in different slots; giving each vertex a "colour" (a slot) so that neighbours differ is called **graph colouring**.
- **A maze or a game board.** Vertices are squares and edges join squares you can move between. Such graphs are rarely stored: the neighbours of a square are *computed* when needed from the grid ([[olympiad-problem-solving/graph-problems]]).
- **The internet.** Vertices are routers and computers, edges are links, and the weights may be delays or capacities ([[how-the-internet-works]]).

::: example Friends of friends {#ex-friends}
Store a small friendship network as a dictionary of **sets**. Find the friends that Ava and Eli have in common, and suggest new friends for Dev: people who are friends of Dev's friends, but not Dev or Dev's existing friends.
::: solution
Sets make both questions one-liners: `&` is intersection, `|` union and `-` difference.

```python
friends = {
    "Ava": {"Ben", "Chloe", "Dev"},
    "Ben": {"Ava", "Chloe", "Eli"},
    "Chloe": {"Ava", "Ben", "Dev", "Eli"},
    "Dev": {"Ava", "Chloe"},
    "Eli": {"Ben", "Chloe"},
}
print(sorted(friends["Ava"] & friends["Eli"]))         # friends they share
suggest = set()
for f in friends["Dev"]:
    suggest |= friends[f]                              # friends of Dev's friends
suggest -= friends["Dev"] | {"Dev"}                    # ...who are not already friends
print(sorted(suggest))
```

Output:

```text
['Ben', 'Chloe']
['Ben', 'Eli']
```

Ava's friends are Ben, Chloe and Dev; Eli's are Ben and Chloe; they share Ben and Chloe. Dev's friends, Ava and Chloe, between them know Ava, Ben, Chloe, Dev and Eli; removing Dev and his friends leaves Ben and Eli. These are exactly the vertices at distance $2$ from Dev. Finding the vertices at *every* distance is breadth-first search, the first algorithm of [[algorithms-2/graph-search]].
:::
:::

::: warning An undirected edge must be stored twice
In adjacency lists, an undirected edge between $u$ and $v$ must appear in **both** lists: $v$ in $u$'s list and $u$ in $v$'s. Adding it only to $u$'s list silently turns the graph into a directed one, in which $v$ cannot get back to $u$ — and a search that starts at $v$ will miss parts of the graph, with no error message. Write a single `add_edge` function that always updates both ends, use it everywhere, and check the handshake lemma (the list lengths should add up to $2|E|$) as a quick test.
:::

::: history
Graph theory began with a puzzle. The city of Königsberg in Prussia (now Kaliningrad) was built around an island in the river Pregel, with seven bridges joining the island and the banks. Its citizens asked whether a walk could cross every bridge exactly once. In 1736 Leonhard Euler showed that it could not, by a new kind of argument: he reduced the city to its four land masses and the bridges between them — a graph, although the word did not yet exist — and observed that a walk using each bridge once enters and leaves every land mass it passes through, using its bridges in pairs; so at most two land masses (the start and the end) could have an odd number of bridges. In Königsberg all four did. The word "graph" in this sense was introduced by James Joseph Sylvester in 1878. In 1959 Edsger Dijkstra published his shortest-path algorithm, which now runs, in improved forms, inside every route planner.
:::

## Where this leads

This chapter has been about storing graphs; Algorithms 2 is about computing with them. [[algorithms-2/graph-search]] explores a graph with breadth-first search, using a queue ([[data-structures/queues]]), and depth-first search, using a stack ([[data-structures/stacks]]), to find routes, connected components and cycles. [[algorithms-2/shortest-paths]] adds weights and a priority queue to obtain Dijkstra's algorithm, and [[algorithms-2/greedy-algorithms]] finds the cheapest network joining all the vertices (a minimum spanning tree). The hardest problems in computer science, such as finding the shortest tour that visits every city, are graph problems too ([[algorithms-2/intractable-problems]]). Every structure in this course — arrays for matrices, hash tables for dictionaries of neighbours, lists for adjacency lists, stacks and queues for searching, priority queues for weighted searching — comes together in graph algorithms.

::: summary
- A **graph** has **vertices** and **edges**; in an **undirected** graph edges go both ways, in a **directed** graph they are arrows, and in a **weighted** graph they carry numbers such as distances or times.
- The **degree** of a vertex is its number of edges; the degrees add up to $2|E|$ (the handshake lemma). A **tree** is a connected graph with no cycles, and has $|V| - 1$ edges.
- An **adjacency matrix** is a $V \times V$ table: $O(1)$ edge tests but $O(V^2)$ memory and $O(V)$ to list neighbours. Undirected graphs give symmetric matrices.
- An **adjacency list** gives each vertex a list of its neighbours: $O(V + E)$ memory and $O(\text{degree})$ to list neighbours. In Python, a dictionary of lists, sets or dictionaries (for weights).
- Use lists for **sparse** graphs (most real ones) and a matrix for small or **dense** graphs; an undirected graph has at most $V(V-1)/2$ edges.
- **Modelling** — choosing the vertices, the edges, their direction and their weights — turns maps, networks, timetables and prerequisites into graph problems. Store each undirected edge in both lists.
:::

## Exercises

Exercises 1 and 2 use the undirected graph with vertices $P, Q, R, S, T, U$ and edges $PQ$, $PR$, $QR$, $QS$, $RS$, $RT$, $ST$, $SU$, $TU$.

::: exercise Degrees {level=1 check="9"}
Write down the degree of every vertex of the graph above, and check the handshake lemma. How many edges does the graph have? (Enter the number of edges.)
::: solution
$P{:}\,2$ ($Q, R$), $Q{:}\,3$ ($P, R, S$), $R{:}\,4$ ($P, Q, S, T$), $S{:}\,4$ ($Q, R, T, U$), $T{:}\,3$ ($R, S, U$), $U{:}\,2$ ($S, T$). The degrees add up to $2 + 3 + 4 + 4 + 3 + 2 = 18 = 2 \times 9$, so there are $9$ edges, as listed. Two vertices, $Q$ and $T$, have odd degree — an even number, as the lemma requires.
:::
:::

::: exercise Two representations {level=1}
Write the adjacency matrix (in the order $P, Q, R, S, T, U$) and the adjacency lists of the graph above. How many $1$s does the matrix contain, and how many entries do the lists contain altogether?
::: solution
```text
  P Q R S T U
P 0 1 1 0 0 0
Q 1 0 1 1 0 0
R 1 1 0 1 1 0
S 0 1 1 0 1 1
T 0 0 1 1 0 1
U 0 0 0 1 1 0
```

Adjacency lists: $P{:}\ Q, R$; $Q{:}\ P, R, S$; $R{:}\ P, Q, S, T$; $S{:}\ Q, R, T, U$; $T{:}\ R, S, U$; $U{:}\ S, T$.

Both contain $18 = 2 \times 9$ entries: each undirected edge is recorded twice, once from each end. The matrix also stores $36 - 18 = 18$ zeros.
:::
:::

::: exercise A directed graph {level=1}
Draw, or describe in words, the directed graph with this adjacency matrix (rows are "from", columns are "to", in the order $P, Q, R, S$), give its adjacency lists, and give the in-degree and out-degree of each vertex.

```text
  P Q R S
P 0 1 0 1
Q 0 0 1 0
R 0 0 0 1
S 1 0 0 0
```
::: solution
The edges are $P \to Q$, $P \to S$, $Q \to R$, $R \to S$, $S \to P$. Adjacency lists: $P{:}\ Q, S$; $Q{:}\ R$; $R{:}\ S$; $S{:}\ P$. Out-degrees (row sums): $P{:}\,2$, $Q{:}\,1$, $R{:}\,1$, $S{:}\,1$. In-degrees (column sums): $P{:}\,1$, $Q{:}\,1$, $R{:}\,1$, $S{:}\,2$. Both sets add up to $5$, the number of edges: each arrow leaves one vertex and arrives at one.

The conversion in code:

```python
def matrix_to_lists(names, matrix):
    graph = {}
    for i in range(len(names)):
        graph[names[i]] = [names[j] for j in range(len(names)) if matrix[i][j] != 0]
    return graph

names = ["P", "Q", "R", "S"]
m = [[0, 1, 0, 1],
     [0, 0, 1, 0],
     [0, 0, 0, 1],
     [1, 0, 0, 0]]
print(matrix_to_lists(names, m))
```

```text
{'P': ['Q', 'S'], 'Q': ['R'], 'R': ['S'], 'S': ['P']}
```
:::
:::

::: exercise As many edges as possible {level=2 check="1225"}
What is the largest number of edges an undirected graph with $50$ vertices can have (no edge from a vertex to itself, and at most one edge between two vertices)? How many entries would its adjacency matrix have? (Enter the number of edges.)
::: solution
Every pair of vertices can be joined once: $\frac{50 \times 49}{2} = 1225$ edges. The matrix has $50^2 = 2500$ entries; for this **complete** graph all of them are $1$ except the $50$ on the diagonal. For a dense graph like this, the matrix wastes nothing.
:::
:::

::: exercise Find the bug {level=2}
This program builds the adjacency lists of an undirected graph, but `graph["D"]` raises a `KeyError`, and a search from `C` cannot reach `A`. Explain both problems and fix them.

```python
edges = [("A", "B"), ("A", "C"), ("B", "D")]
graph = {"A": [], "B": [], "C": []}
for u, v in edges:
    graph[u].append(v)
```
::: solution
First, each edge is added only to the list of its first vertex, so the graph is really **directed**: $A \to C$ exists but $C \to A$ does not, so nothing can be reached from `C`. Second, the dictionary was created by hand with keys `A`, `B` and `C` only; `D` appears only as the *second* vertex of an edge, so it never gets a list of its own (and if the edge had been written `("D", "B")`, the line `graph[u].append(v)` would have crashed). Fix both by adding every edge to both ends and creating lists as needed:

```python
graph = {}
for u, v in edges:
    graph.setdefault(u, []).append(v)
    graph.setdefault(v, []).append(u)
```

Now `graph` is `{'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A'], 'D': ['B']}`, and the list lengths add up to $6 = 2 \times 3$, as the handshake lemma says they should. (A vertex with *no* edges at all would still be missing; add such vertices explicitly, as `add_vertex` does in the `Graph` class.)
:::
:::

::: exercise Followers {level=2}
A social network stores who follows whom as a directed graph in a dictionary of lists. Write a program that prints, for each person, how many people they follow (out-degree) and how many follow them (in-degree), and lists the pairs who follow each other. Use the data below.

```python
follows = {                     # who follows whom: a directed graph
    "ava": ["ben", "chloe"],
    "ben": ["chloe"],
    "chloe": ["ava", "dev"],
    "dev": [],
    "eli": ["chloe", "dev"],
}
```
::: solution
The out-degree is the length of a person's list. The in-degree needs one pass over **every** list, counting how often each person appears.

```python
followers = {person: 0 for person in follows}
for person in follows:
    for other in follows[person]:
        followers[other] += 1          # an edge person -> other
for person in follows:
    print(f"{person:6} follows {len(follows[person])}, followed by {followers[person]}")
mutual = [(a, b) for a in follows for b in follows[a] if a < b and a in follows[b]]
print(mutual)
```

Output:

```text
ava    follows 2, followed by 1
ben    follows 1, followed by 1
chloe  follows 2, followed by 3
dev    follows 0, followed by 2
eli    follows 2, followed by 0
[('ava', 'chloe')]
```

Counting all in-degrees reads every edge once: $O(V + E)$. Out-degrees are immediate from adjacency lists, but in-degrees are not — if a program often needs "who follows me?", it should also store the **reverse** lists. (In an adjacency matrix the in-degree is a column sum, $O(V)$.) The test `a < b` reports each mutual pair once instead of twice.
:::
:::

::: exercise The bridges of Königsberg {level=3}
Euler's argument shows that a connected graph has a walk that uses every edge exactly once only if it has $0$ or $2$ vertices of odd degree (and in fact this condition is also enough). Write a function that returns the vertices of odd degree from a list of edges (an edge may appear more than once). Use it on Königsberg — land masses $N$ and $S$ (the banks), $I$ (the island) and $E$ (the eastern land), with bridges $N$–$I$ twice, $S$–$I$ twice, $N$–$E$, $S$–$E$ and $I$–$E$ — and on the "house" drawing with edges $AB$, $BC$, $CD$, $DA$, $AC$, $BE$, $CE$. Which can be traced without lifting your pen or going over a line twice, and where must you start?
::: solution
```python
def odd_vertices(edges):
    degree = {}
    for u, v in edges:
        degree[u] = degree.get(u, 0) + 1
        degree[v] = degree.get(v, 0) + 1
    return sorted(v for v in degree if degree[v] % 2 == 1)

# Königsberg: N and S are the river banks, I the island, E the eastern land
bridges = [("N", "I"), ("N", "I"), ("S", "I"), ("S", "I"), ("N", "E"), ("S", "E"), ("I", "E")]
print(odd_vertices(bridges))
house = [("A", "B"), ("B", "C"), ("C", "D"), ("D", "A"), ("A", "C"), ("B", "E"), ("C", "E")]
print(odd_vertices(house))
```

Output:

```text
['E', 'I', 'N', 'S']
['A', 'B']
```

In Königsberg the degrees are $N{:}\,3$, $S{:}\,3$, $I{:}\,5$, $E{:}\,3$: all four are odd, so no such walk exists — Euler's result. The house has degrees $A{:}\,3$, $B{:}\,3$, $C{:}\,4$, $D{:}\,2$, $E{:}\,2$: exactly two odd vertices, so it *can* be drawn in one stroke, but only by starting at $A$ and finishing at $B$ (or the reverse). One such walk is $A, D, C, E, B, C, A, B$, which uses each of the seven edges once. Every vertex you pass *through* uses its edges in pairs (one in, one out), which is why only the two ends of the walk may have odd degree. (Königsberg's graph has repeated edges — two bridges between the same pair of land masses — so it is a *multigraph*; Euler's argument does not mind.)
:::
:::

::: exercise Is it a tree? {level=3}
Write `is_tree(graph)`, which decides whether an undirected graph, given as a dictionary of adjacency lists, is a tree, using [[#thm-tree-graph]]: it must have exactly $|V| - 1$ edges **and** be connected. To check connectivity, visit every vertex reachable from one starting vertex using a stack ([[data-structures/stacks]]) and a set of vertices already seen. Test it on a path $B, A, C, D$, and on a graph with a triangle $A, B, C$ and a separate vertex $D$. Why are both conditions needed?
::: solution
```python
def is_tree(graph):
    """graph: dict vertex -> list of neighbours (undirected)."""
    vertices = list(graph)
    if not vertices:
        return True
    edges = sum(len(graph[v]) for v in vertices) // 2
    if edges != len(vertices) - 1:
        return False
    seen = {vertices[0]}
    stack = [vertices[0]]
    while stack:                                # visit everything reachable
        v = stack.pop()
        for w in graph[v]:
            if w not in seen:
                seen.add(w)
                stack.append(w)
    return len(seen) == len(vertices)            # connected?

t = {"A": ["B", "C"], "B": ["A"], "C": ["A", "D"], "D": ["C"]}
c = {"A": ["B", "C"], "B": ["A", "C"], "C": ["B", "A"], "D": []}
print(is_tree(t), is_tree(c))
```

Output:

```text
True False
```

The second graph has $4$ vertices and $3$ edges, so the edge count alone would wrongly accept it; but the search from $A$ reaches only $A$, $B$, $C$, never $D$, so it is not connected. Conversely, a connected graph with too many edges, such as the triangle on its own, contains a cycle. Both conditions are needed. The edge count uses the handshake lemma; the search visits each vertex once and reads each list once, so `is_tree` takes $O(V + E)$ time. This search is depth-first search, studied properly in [[algorithms-2/graph-search]].
:::
:::

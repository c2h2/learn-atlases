A new pupil has a map of the school showing which rooms are joined by corridors and doors. She wants to know three things: can she get from the library to the sports hall at all; if so, what is the route through the **fewest** doors; and, for a fire drill, is every room connected to the exits? A map like this is a **graph** ([[data-structures/graphs]]): the rooms are vertices and the corridors are edges. All three questions are answered by *searching* the graph — starting from one vertex and systematically finding every vertex that can be reached from it.

The last chapter traversed trees. A graph is harder in one way: a tree has exactly one route from the root to each node, but a graph can have many routes to a vertex, and cycles that lead back to where you started. A search that does not keep track of where it has been can go round a cycle for ever, or process the same vertex again and again. The fix is simple — remember which vertices have been **visited** — and with it the two tree traversals of [[algorithms-2/tree-traversal]] become the two fundamental graph algorithms: **breadth-first search** (BFS), which uses a queue and explores the graph in rings of increasing distance, and **depth-first search** (DFS), which uses a stack or recursion and plunges as deep as it can before backing up. This chapter develops both, measures their cost, and uses them to find routes, count the pieces of a graph and detect cycles.

## Graphs as adjacency lists

We will store graphs as **adjacency lists**: a Python dictionary that maps each vertex to the list of its neighbours. For an undirected graph, each edge appears twice, once in the list of each end. Here is the graph we will use throughout the chapter, with eight vertices and ten edges.

```python
graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D", "E"],
    "D": ["B", "C", "F"],
    "E": ["C", "F", "G"],
    "F": ["D", "E", "H"],
    "G": ["E", "H"],
    "H": ["F", "G"],
}
```

The neighbour lists are in alphabetical order. That is only a convention, but it matters: a search examines neighbours in the order they are listed, so a different order gives a different (equally correct) visiting order. Exam questions usually say "take neighbours in alphabetical order", and so does the interactive figure.

::: definition Reachable vertices and graph search {#def-reachable}
A vertex $v$ is **reachable** from a vertex $s$ if there is a **path** from $s$ to $v$: a sequence of vertices $s = u_0, u_1, \dots, u_k = v$ in which each consecutive pair is joined by an edge (following the arrows, in a directed graph). The **length** of the path is its number of edges, $k$. A **graph search** from $s$ is an algorithm that visits every vertex reachable from $s$ exactly once. It keeps a set of **visited** (or **discovered**) vertices so that no vertex is processed twice.
:::

## Breadth-first search

Breadth-first search explores outwards from the start like a ripple on a pond. First it finds all the neighbours of the start — the vertices at distance $1$. Then all *their* new neighbours, at distance $2$. Then distance $3$, and so on. To process vertices in the order they were found, it keeps them in a **queue**.

::: algorithm Breadth-first search {#alg-bfs}
```text
PROCEDURE BFS(G, s)
    dist[s] ← 0
    parent[s] ← null
    queue ← empty queue
    enqueue s
    WHILE queue is not empty
        u ← dequeue
        FOR each neighbour v of u
            IF v has not been discovered THEN
                dist[v] ← dist[u] + 1
                parent[v] ← u
                enqueue v
            ENDIF
        ENDFOR
    ENDWHILE
ENDPROCEDURE
```
A vertex counts as **discovered** as soon as it has a `dist` value; it is marked at the moment it joins the queue, not when it leaves.
:::

BFS also records, for each vertex $v$, the vertex `parent[v]` from which it was first discovered. Following parents back from any vertex leads to the start, and reversing that gives a route from the start to the vertex.

```python
from collections import deque

def bfs(graph, start):
    """Visit every vertex reachable from start; return distances and parents."""
    dist = {start: 0}
    parent = {start: None}
    queue = deque([start])
    while queue:
        u = queue.popleft()
        for v in graph[u]:
            if v not in dist:            # first time we have seen v
                dist[v] = dist[u] + 1
                parent[v] = u
                queue.append(v)
        print(f"visit {u}  queue: {list(queue)}")
    return dist, parent

def path_to(parent, v):
    path = []
    while v is not None:                 # follow the parents back to the start
        path.append(v)
        v = parent[v]
    return path[::-1]

dist, parent = bfs(graph, "A")
print(dist)
print(path_to(parent, "H"))
```

Output:

```text
visit A  queue: ['B', 'C']
visit B  queue: ['C', 'D']
visit C  queue: ['D', 'E']
visit D  queue: ['E', 'F']
visit E  queue: ['F', 'G']
visit F  queue: ['G', 'H']
visit G  queue: ['H']
visit H  queue: []
{'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 2, 'F': 3, 'G': 3, 'H': 4}
['A', 'B', 'D', 'F', 'H']
```

::: widget graph
nodes: A@0,1; B@1,2; C@1,0; D@2,1; E@2,-1; F@3,0; G@3,-2; H@4,-1
edges: A-B; A-C; B-D; C-D; C-E; D-F; E-F; E-G; F-H; G-H
algorithm: bfs
start: A
caption: Breadth-first search from $A$ on the chapter's graph, taking neighbours in alphabetical order. Step through and compare with the program's output: the queue under the picture matches the printed queues, and the label $d$ on each vertex is its distance from $A$. The blue edges form the **BFS tree**; click $H$ to see the route $A \to B \to D \to F \to H$ of $4$ edges. Then change the start vertex to $E$ and predict the distances before you step.
:::

::: example Tracing BFS {#ex-bfs-trace}
Trace [[#alg-bfs]] from $A$ on the chapter's graph in a table, and explain why the route it finds to $H$ has the fewest possible edges.
::: solution
| visit $u$ | newly discovered (with dist) | queue afterwards |
|---|---|---|
| $A$ | $B$ (1), $C$ (1) | $B, C$ |
| $B$ | $D$ (2) | $C, D$ |
| $C$ | $E$ (2) — $D$ already discovered | $D, E$ |
| $D$ | $F$ (3) | $E, F$ |
| $E$ | $G$ (3) — $F$ already discovered | $F, G$ |
| $F$ | $H$ (4) | $G, H$ |
| $G$ | none — $H$ already discovered | $H$ |
| $H$ | none | empty |

The vertices leave the queue in order of distance: first $A$ (distance $0$), then $B, C$ (distance $1$), then $D, E$ ($2$), then $F, G$ ($3$), then $H$ ($4$). $H$ was discovered from $F$, $F$ from $D$, $D$ from $B$, and $B$ from $A$, giving the route $A, B, D, F, H$.

Could there be a shorter route? Any route to $H$ must arrive from a neighbour of $H$, which is $F$ or $G$, both at distance $3$; so every route to $H$ has at least $3 + 1 = 4$ edges. (There is a second route with $4$ edges, $A, C, E, G, H$; BFS reports whichever it found first.)
:::
:::

The argument at the end of this example works in general, and it is the most important fact about BFS.

::: theorem BFS finds shortest paths {#thm-bfs-shortest}
When BFS from $s$ finishes, every vertex $v$ reachable from $s$ has been visited, and `dist[v]` is the length of a shortest path from $s$ to $v$ — the fewest edges on any path. Following `parent` links back from $v$ gives such a shortest path.
:::

::: proof
Write $\delta(v)$ for the true shortest distance from $s$ to $v$. The heart of the proof is the claim: **vertices leave the queue in order of their `dist` values, and the queue holds at most two different `dist` values at any time, $d$ and $d + 1$, with all the $d$'s in front.** This holds at the start (only $s$, with $0$), and it is maintained: removing the front vertex $u$, with value $d$, and adding its new neighbours at the back with value $d + 1$ keeps the queue in this form.

Now we show `dist[v]` $= \delta(v)$ by induction on $\delta(v)$. For $\delta(v) = 0$, $v = s$ and `dist[s]` $= 0$. Suppose $\delta(v) = k \ge 1$, and let $u$ be the vertex before $v$ on some shortest path, so $\delta(u) = k - 1$; by the induction hypothesis `dist[u]` $= k - 1$. `dist[v]` is never less than $\delta(v)$, because the parent links always trace back an actual path of length `dist[v]`. And `dist[v]` cannot be more than $k$: when $u$ was taken from the queue, either $v$ was not yet discovered — and then it got `dist[u]` $+ 1 = k$ — or $v$ had already been discovered from some vertex that left the queue no later than $u$, so with a `dist` value at most $k - 1$, giving `dist[v]` $\le k$. So `dist[v]` $= k$. Every reachable vertex has a finite $\delta(v)$, so every reachable vertex is discovered.
:::

"Shortest" here means fewest edges. If the edges have different lengths — roads of different distances, journeys of different times — BFS is no longer enough; [[algorithms-2/shortest-paths]] deals with that case.

::: warning Mark vertices when they join the queue
A common mistake is to mark a vertex as visited only when it is **taken out** of the queue. Then a vertex can be added to the queue several times — once from each of its neighbours that is processed before it — and it is processed several times. On the chapter's graph, that version visits $A, B, C, D, D, E, F, F, F, G, H, H, H, H$: $14$ visits instead of $8$, and on large graphs with many routes the waste grows enormously. Mark a vertex as discovered at the moment you add it to the queue, as [[#alg-bfs]] does. (And never forget the visited check altogether: on a graph with a cycle, the search would then run for ever.)
:::

## Depth-first search

Depth-first search explores the way you might explore a cave: keep going forward into unexplored passages as long as you can, and when you reach a dead end — a vertex all of whose neighbours have been visited — back up to the most recent junction with an unexplored passage. The natural way to write it is recursively, exactly like a pre-order traversal of a tree but with a visited set.

::: algorithm Depth-first search {#alg-dfs}
```text
PROCEDURE DFS(G, u)                    // visited starts empty
    add u to visited
    Visit(u)
    FOR each neighbour v of u
        IF v is not in visited THEN
            DFS(G, v)
        ENDIF
    ENDFOR
ENDPROCEDURE
```
:::

```python
def dfs(graph, u, visited, order):
    visited.add(u)
    order.append(u)
    for v in graph[u]:
        if v not in visited:
            dfs(graph, v, visited, order)

order = []
dfs(graph, "A", set(), order)
print(order)
```

Output:

```text
['A', 'B', 'D', 'C', 'E', 'F', 'H', 'G']
```

::: example Tracing DFS {#ex-dfs-trace}
Trace [[#alg-dfs]] from $A$, showing which call is active and how the search backs up.
::: solution
| step | action | call stack (path from $A$) |
|---|---|---|
| 1 | visit $A$; first unvisited neighbour is $B$ | $A$ |
| 2 | visit $B$; its neighbours are $A$ (visited) and $D$ | $A, B$ |
| 3 | visit $D$; $B$ is visited, $C$ is not | $A, B, D$ |
| 4 | visit $C$; $A$, $D$ visited, so go to $E$ | $A, B, D, C$ |
| 5 | visit $E$; $C$ visited, so go to $F$ | $A, B, D, C, E$ |
| 6 | visit $F$; $D$, $E$ visited, so go to $H$ | $A, B, D, C, E, F$ |
| 7 | visit $H$; $F$ visited, so go to $G$ | $A, B, D, C, E, F, H$ |
| 8 | visit $G$; $E$ and $H$ visited: dead end | $A, B, D, C, E, F, H, G$ |
| 9 | back up through $H$, $F$, $E$ (only $G$ was left unvisited there, and it is now done), $C$, $D$, $B$, $A$ | empty |

The visiting order is $A, B, D, C, E, F, H, G$. Unlike BFS, DFS reached $C$ — a neighbour of $A$ — only fourth, by a long route $A, B, D, C$. The edges along which it discovered new vertices form the **DFS tree**: here a single long path. DFS paths are generally *not* shortest paths.
:::
:::

::: widget graph
nodes: A@0,1; B@1,2; C@1,0; D@2,1; E@2,-1; F@3,0; G@3,-2; H@4,-1
edges: A-B; A-C; B-D; C-D; C-E; D-F; E-F; E-G; F-H; G-H
algorithm: dfs
start: A
caption: Depth-first search from $A$ on the same graph. The two numbers on each vertex are its **discovery** and **finishing** times: a vertex is finished when the search backs up out of it for the last time. The stack under the picture is the chain of active calls — the current path from $A$. Notice how DFS runs along the long path $A, B, D, C, E, F, H, G$, then finishes the vertices in reverse. Compare with the breadth-first figure: same graph, same start, completely different tree.
:::

### DFS with an explicit stack

As with trees, the recursion can be replaced by a stack — useful because Python's recursion limit (about $1000$ by default) is easily exceeded on a large graph such as a maze of a million squares. The simplest correct version pushes all unvisited neighbours and skips a vertex popped a second time.

```python
def dfs_stack(graph, start):
    visited = set()
    order = []
    stack = [start]
    while stack:
        u = stack.pop()
        if u in visited:
            continue                     # already reached another way
        visited.add(u)
        order.append(u)
        for v in reversed(graph[u]):     # push in reverse so the first
            if v not in visited:         # neighbour is popped first
                stack.append(v)
        print(f"visit {u}  stack: {stack}")
    return order

print(dfs_stack(graph, "A"))
```

Output:

```text
visit A  stack: ['C', 'B']
visit B  stack: ['C', 'D']
visit D  stack: ['C', 'F', 'C']
visit C  stack: ['C', 'F', 'E']
visit E  stack: ['C', 'F', 'G', 'F']
visit F  stack: ['C', 'F', 'G', 'H']
visit H  stack: ['C', 'F', 'G', 'G']
visit G  stack: ['C', 'F', 'G']
['A', 'B', 'D', 'C', 'E', 'F', 'H', 'G']
```

Here a vertex is marked when it is **popped**, not when it is pushed, so the same vertex can be on the stack more than once (look at $C$ and $F$). That is deliberate: marking on push would give a different order that is not a true depth-first order. The leftover entries `C`, `F`, `G` at the end are popped, found to be visited already, and skipped, which is why no more lines are printed. The stack can hold up to one entry per edge, so its size is $O(E)$ rather than $O(V)$; that is the price of the simplicity.

## The cost of searching

::: theorem Cost of BFS and DFS {#thm-search-cost}
On a graph with $V$ vertices and $E$ edges stored as adjacency lists, BFS and DFS from one start vertex take $O(V + E)$ time. With an adjacency matrix they take $O(V^2)$ time.
:::

::: proof
Each vertex is visited at most once (the visited set sees to that), and when a vertex is visited its neighbour list is scanned once. The total work is therefore a constant for each vertex plus a constant for each entry in every neighbour list. In an undirected graph each edge appears in two lists, so the lists have $2E$ entries in total (in a directed graph, $E$). Altogether $O(V + E)$. With an adjacency matrix, finding the neighbours of a vertex means reading its whole row of $V$ entries, whatever its degree, so the total is $O(V \cdot V) = O(V^2)$.
:::

$O(V + E)$ is called **linear time** for graphs: it is proportional to the size of the input, since just reading the graph takes that long. You cannot do better. For a road map with a million junctions and three million road segments, BFS does a few million steps — a fraction of a second. Graphs that come from the real world (maps, social networks, the web) usually have far fewer than $V^2$ edges, which is why adjacency lists are the normal choice.

::: quiz
A graph has $V = 1000$ vertices and $E = 3000$ edges. Roughly how many neighbour checks does a BFS make with an adjacency list, and with an adjacency matrix?
- [ ] about $3000$ with either
- [x] about $6000$ with the list, about $1\,000\,000$ with the matrix
- [ ] about $1\,000\,000$ with either
- [ ] about $6000$ with the matrix, about $1\,000\,000$ with the list
::: solution
With adjacency lists, each undirected edge appears in two lists, so the search reads about $2E = 6000$ neighbour entries (plus $V = 1000$ vertex visits). With a matrix it reads a whole row of $1000$ entries for each of the $1000$ vertices: $V^2 = 1\,000\,000$ checks, most of them finding no edge. Sparse graphs strongly favour lists.
:::
:::

## What graph search can answer

The same two algorithms, slightly adapted, solve many different problems.

### Shortest routes in unweighted graphs and grids

BFS gives the fewest-moves answer to any puzzle whose positions form a graph with one move per edge. A maze on squared paper is a graph in disguise: each open square is a vertex, joined to the open squares above, below, left and right. We do not even need to build the adjacency lists — the neighbours can be worked out when they are needed.

::: example Fewest moves through a maze {#ex-maze}
Find the fewest moves from `S` to `E` in this maze, moving one square up, down, left or right at a time and never into a wall `#`.

```text
S.#.....
.##.###.
....#...
#.#...#.
..#.#.#E
```
::: solution
```python
from collections import deque

maze = [
    "S.#.....",
    ".##.###.",
    "....#...",
    "#.#...#.",
    "..#.#.#E",
]

def shortest_moves(maze):
    rows, cols = len(maze), len(maze[0])
    for r in range(rows):
        for c in range(cols):
            if maze[r][c] == "S":
                start = (r, c)
    dist = {start: 0}
    queue = deque([start])
    while queue:
        r, c = queue.popleft()
        if maze[r][c] == "E":
            return dist[(r, c)]
        for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nr, nc = r + dr, c + dc
            if (0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] != "#"
                    and (nr, nc) not in dist):
                dist[(nr, nc)] = dist[(r, c)] + 1
                queue.append((nr, nc))
    return -1                              # the exit cannot be reached

print(shortest_moves(maze))
```

Output:

```text
13
```

One shortest route goes down the left edge to row $2$, right along row $2$ to column $3$, down to row $3$, right to column $5$, up to row $2$, right along row $2$ to column $7$, and down to `E`: $2 + 3 + 1 + 2 + 1 + 2 + 2 = 13$ moves. The route over the top — up column $3$ to row $0$, along row $0$ and down the right-hand edge — takes $15$ moves. BFS stops as soon as `E` leaves the queue: by [[#thm-bfs-shortest]] its distance is already final. The vertices are tuples `(row, column)`, and the dictionary `dist` doubles as the visited set.
:::
:::

### Connected components

An undirected graph may fall into separate pieces with no edges between them — groups of friends who do not know anyone in the other groups, or islands on a map. Each piece is a **connected component**: a largest set of vertices each reachable from every other.

::: example Counting components {#ex-components}
Count the connected components of the friendship graph in which Ana is friends with Ben, Ben with Cy, Dev with Eli, and Fay has no friends in the group yet.
::: solution
Search from every vertex that has not yet been visited; each such search discovers exactly one whole component, so the number of searches started is the number of components. Either BFS or DFS will do; this version uses a stack.

```python
def count_components(graph):
    visited = set()
    components = 0
    for start in graph:
        if start not in visited:
            components += 1              # start is in a new component
            stack = [start]
            visited.add(start)
            while stack:                 # search everything reachable from it
                u = stack.pop()
                for v in graph[u]:
                    if v not in visited:
                        visited.add(v)
                        stack.append(v)
    return components

friends = {
    "Ana": ["Ben"], "Ben": ["Ana", "Cy"], "Cy": ["Ben"],
    "Dev": ["Eli"], "Eli": ["Dev"],
    "Fay": [],
}
print(count_components(friends))
```

Output:

```text
3
```

The components are $\{\text{Ana}, \text{Ben}, \text{Cy}\}$, $\{\text{Dev}, \text{Eli}\}$ and $\{\text{Fay}\}$. The searches together still take $O(V + E)$ time, because each vertex is visited once over all of them. (This search marks vertices when they are pushed, so its visiting order is not a strict depth-first order — but for counting components, any order will do.)
:::
:::

### Detecting cycles

In an undirected graph, DFS finds a cycle exactly when it meets an edge to a vertex that is already visited **and is not the vertex it just came from** (its parent in the DFS tree). Such an edge closes a loop: there is already a tree path between its two ends.

```python
def has_cycle(graph):
    """True if the undirected graph contains a cycle."""
    visited = set()

    def dfs(u, parent):
        visited.add(u)
        for v in graph[u]:
            if v not in visited:
                if dfs(v, u):
                    return True
            elif v != parent:            # an edge back to an earlier vertex
                return True
        return False

    for s in graph:
        if s not in visited and dfs(s, None):
            return True
    return False

tree = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A"], "D": ["B"]}
loop = {"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B"]}
print(has_cycle(tree), has_cycle(loop))
```

Output:

```text
False True
```

For **directed** graphs — "course X must be taken before course Y", "task P depends on task Q" — the test is different: a cycle exists exactly when DFS finds an edge to a vertex that is still on the current path (still on the stack of active calls). Such a cycle means the tasks can never all be scheduled ([[#exr-directed-cycle]]). When there is no cycle, the reverse of the order in which DFS *finishes* the vertices is a valid order to do the tasks in — a **topological order** — which is how build tools and spreadsheets decide what to compute first.

## BFS or DFS?

| | breadth-first search | depth-first search |
|---|---|---|
| data structure | queue | stack (or recursion) |
| order | by distance from the start, ring by ring | as deep as possible, then back up |
| shortest paths (fewest edges) | yes | no |
| time | $O(V + E)$ | $O(V + E)$ |
| memory | the queue: up to a whole "ring" of vertices | the stack: up to the length of the current path |
| typical uses | fewest moves, nearest first, levels in a network | components, cycles, topological order, mazes and puzzles explored exhaustively |

For questions that only ask *whether* a vertex is reachable, or *how many* components there are, both are fine. For **shortest** routes in an unweighted graph, use BFS. For the structure of a graph — cycles, dependencies, the order of tasks — DFS's discovery and finishing times are the right tool.

::: quiz
Which search, started at your own profile, finds everyone within two "friend-of-a-friend" steps of you in a social network, before anyone further away?
- [x] breadth-first search
- [ ] depth-first search
- [ ] both, in the same order
- [ ] neither: it needs Dijkstra's algorithm
::: solution
BFS visits vertices in order of distance — all friends (distance $1$), then all friends of friends (distance $2$) — so it can stop as soon as it would go beyond distance $2$. DFS might follow a chain of friends ten steps long before returning to a direct friend. Dijkstra's algorithm is only needed when edges have different weights.
:::
:::

::: history
Graph searching is far older than computers. In the nineteenth century the French mathematician Charles Pierre Trémaux described a method for escaping from any maze by marking passages with chalk — in modern terms, a depth-first search. Breadth-first search was published by Edward F. Moore in 1959 ("The shortest path through a maze"), and independently by C. Y. Lee in 1961, who used it to route the wires on circuit boards; Konrad Zuse had described a similar method in his unpublished thesis work of 1945. Depth-first search as a tool for efficient graph algorithms was established by Robert Tarjan and John Hopcroft in the early 1970s; their linear-time algorithms based on DFS, including one for testing whether a graph can be drawn without crossing edges, earned them the Turing Award in 1986.
:::

## Where this leads

BFS treats every edge as one step. When edges have lengths — kilometres, minutes, costs — the next chapter, [[algorithms-2/shortest-paths]], replaces BFS's queue with a **priority queue** to obtain Dijkstra's algorithm, and adds a heuristic to obtain A*. Graph searches are among the most common tools in programming contests, where grids, mazes and puzzle states are disguised graphs ([[olympiad-problem-solving/graph-problems]]). And at university, DFS's discovery and finishing times are the basis of linear-time algorithms for strongly connected components and many other problems ([Computer Science Atlas: graph search](/a/cs/lesson.php?c=algorithms&l=graph-search)).

::: summary
- A **graph search** from $s$ visits every vertex reachable from $s$ exactly once, using a **visited** set to avoid going round cycles.
- **Breadth-first search** uses a **queue** and visits vertices in order of distance; it finds paths with the **fewest edges** ([[#thm-bfs-shortest]]), recovered by following `parent` links.
- **Depth-first search** uses **recursion** or a **stack**, going as deep as possible before backing up; its paths are not shortest in general.
- Both take $O(V + E)$ time with adjacency lists, $O(V^2)$ with an adjacency matrix.
- In BFS, mark a vertex when it **joins** the queue; forgetting the visited check entirely makes the search loop for ever on a cycle.
- Applications: fewest moves in mazes and puzzles (BFS), connected components (either), cycle detection and task ordering (DFS).
:::

## Exercises

Exercises 1–3 use this undirected graph, with neighbours taken in alphabetical order: edges $P$–$Q$, $P$–$R$, $Q$–$S$, $R$–$S$, $R$–$T$, $S$–$U$, $T$–$U$.

::: exercise BFS by hand {level=1}
Carry out a breadth-first search from $P$. Give the order in which the vertices leave the queue and the contents of the queue after each one.
::: solution
| visit | newly discovered | queue afterwards |
|---|---|---|
| $P$ | $Q$, $R$ | $Q, R$ |
| $Q$ | $S$ | $R, S$ |
| $R$ | $T$ ($S$ already discovered) | $S, T$ |
| $S$ | $U$ | $T, U$ |
| $T$ | none ($U$ already discovered) | $U$ |
| $U$ | none | empty |

Order: $P, Q, R, S, T, U$.
:::
:::

::: exercise DFS by hand {level=1}
Carry out a recursive depth-first search from $P$ on the same graph. Give the visiting order.
::: solution
From $P$ go to $Q$ (first neighbour), from $Q$ to $S$ ($P$ is visited), from $S$ to $R$ (first unvisited neighbour; $Q$ is visited), from $R$ to $T$ ($P$ and $S$ visited), from $T$ to $U$. Then every vertex is visited and the calls return.

Order: $P, Q, S, R, T, U$. Running `dfs` from this chapter on the graph prints `['P', 'Q', 'S', 'R', 'T', 'U']`.
:::
:::

::: exercise Distance {level=1 check="3"}
What is the length (number of edges) of the shortest path from $P$ to $U$ in the same graph, and which route does BFS find? (Enter the length.)
::: solution
BFS gives $U$ distance $3$: it was discovered from $S$ (distance $2$), which was discovered from $Q$ (distance $1$). The route is $P, Q, S, U$. Another shortest route is $P, R, S, U$ (or $P, R, T, U$); none is shorter, since $U$'s neighbours $S$ and $T$ are both at distance $2$.
:::
:::

::: exercise Find the bug {level=2}
This BFS is meant to print each reachable vertex once. On the chapter's graph from $A$ it prints `A B C D D E F F F G H H H H`. Explain why, and fix it.

```python
def bfs_bug(graph, start):
    visited = set()
    queue = deque([start])
    while queue:
        u = queue.popleft()
        visited.add(u)
        print(u, end=" ")
        for v in graph[u]:
            if v not in visited:
                queue.append(v)
```
::: solution
A vertex is marked as visited only when it leaves the queue. While it is waiting in the queue, it is still "not visited", so every other neighbour that is processed in the meantime adds it again. $D$ is added by $B$ and again by $C$; $F$ by $D$ (twice, since $D$ is processed twice) and by $E$; and so on. Each copy is processed when it reaches the front.

Fix: mark a vertex when it is **added**:

```python
def bfs_fixed(graph, start):
    visited = {start}
    queue = deque([start])
    while queue:
        u = queue.popleft()
        print(u, end=" ")
        for v in graph[u]:
            if v not in visited:
                visited.add(v)
                queue.append(v)
```

Now it prints `A B C D E F G H`.
:::
:::

::: exercise Matrix or lists? {level=2 check="2500"}
A road map has $V = 10\,000$ junctions and $E = 15\,000$ roads (undirected). Using $V^2$ neighbour checks for BFS with an adjacency matrix and $V + 2E$ with adjacency lists, how many times more checks does the matrix need? (Enter the ratio.)
::: solution
Matrix: $V^2 = 10\,000^2 = 100\,000\,000$ checks. Lists: $V + 2E = 10\,000 + 30\,000 = 40\,000$. The ratio is $100\,000\,000 / 40\,000 = 2500$. Road maps are sparse — each junction meets only a few roads — so almost all of the matrix's entries say "no road here", and reading them is wasted work.
:::
:::

::: exercise Islands {level=2 check="4"}
In this map, `#` is land and `.` is water. Two land squares belong to the same island if they share a side. Write a program that counts the islands, and give the count. (Enter the number of islands.)

```text
##..#
#...#
..#..
.###.
#....
```
::: solution
Each island is a connected component of the grid graph whose vertices are the land squares. Search from every land square not yet seen, and count the searches.

```python
grid = [
    "##..#",
    "#...#",
    "..#..",
    ".###.",
    "#....",
]

def count_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "#" and (r, c) not in seen:
                islands += 1
                stack = [(r, c)]
                seen.add((r, c))
                while stack:
                    y, x = stack.pop()
                    for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                        ny, nx = y + dy, x + dx
                        if (0 <= ny < rows and 0 <= nx < cols
                                and grid[ny][nx] == "#" and (ny, nx) not in seen):
                            seen.add((ny, nx))
                            stack.append((ny, nx))
    return islands

print(count_islands(grid))
```

Output:

```text
4
```

The islands are the three squares at the top left, the two squares at the top right, the T-shape of four squares in the middle (the square in row $2$ touches the middle of the three in row $3$), and the single square at the bottom left. Squares that touch only at a corner are not joined.
:::
:::

::: exercise Cycles in directed graphs {#exr-directed-cycle level=3}
A sixth-form timetable lists which courses must be taken before others: Maths before Physics and Computing, and Physics and Computing before Engineering. Write a function that decides whether a directed graph has a cycle, using DFS with three colours: **white** (not yet discovered), **grey** (discovered, and its call is still active — it is on the current path) and **black** (finished). Test it on the timetable, then add the mistaken requirement "Engineering before Maths".
::: hint
A cycle exists exactly when DFS meets an edge to a **grey** vertex. An edge to a black vertex is harmless: that vertex was fully explored by an earlier branch.
:::
::: solution
```python
def find_cycle(graph):
    """Return True if the directed graph has a cycle (a vertex reachable from itself)."""
    WHITE, GREY, BLACK = 0, 1, 2            # unseen, on the current path, finished
    colour = {u: WHITE for u in graph}

    def dfs(u):
        colour[u] = GREY
        for v in graph[u]:
            if colour[v] == GREY:           # v is on the current path: a cycle
                return True
            if colour[v] == WHITE and dfs(v):
                return True
        colour[u] = BLACK
        return False

    return any(colour[u] == WHITE and dfs(u) for u in graph)

courses = {"Maths": ["Physics", "Computing"], "Physics": ["Engineering"],
           "Computing": ["Engineering"], "Engineering": []}
print(find_cycle(courses))
courses["Engineering"].append("Maths")      # a mistake in the timetable
print(find_cycle(courses))
```

Output:

```text
False
True
```

In the first graph, DFS goes Maths → Physics → Engineering (black), backs up, then Maths → Computing → Engineering, which is already black: not a cycle, just two routes to the same course. The undirected test ("visited and not the parent") would wrongly report a cycle here. After the change, DFS goes Maths → Physics → Engineering → Maths, and Maths is grey — still on the current path — so Maths must come before itself: a cycle, and no timetable can satisfy the rules.
:::
:::

::: exercise Splitting into two teams {level=3}
A class must be split into two teams so that no two pupils who have argued are on the same team (the "arguments" are the edges of a graph). Explain how BFS can do this or show that it is impossible, and test your method on a square ($A$–$B$–$C$–$D$–$A$) and a triangle ($A$–$B$–$C$–$A$).
::: solution
Give the start vertex team $0$; whenever BFS discovers a vertex from $u$, give it the opposite team to $u$. If BFS ever finds an edge between two vertices already on the same team, the split is impossible. (Repeat from every unvisited vertex, for graphs in several pieces.)

```python
from collections import deque
def two_colour(graph):
    side = {}
    for s in graph:
        if s in side:
            continue
        side[s] = 0
        queue = deque([s])
        while queue:
            u = queue.popleft()
            for v in graph[u]:
                if v not in side:
                    side[v] = 1 - side[u]
                    queue.append(v)
                elif side[v] == side[u]:
                    return None              # an edge inside one side: impossible
    return side

square = {"A": ["B", "D"], "B": ["A", "C"], "C": ["B", "D"], "D": ["C", "A"]}
triangle = {"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B"]}
print(two_colour(square))
print(two_colour(triangle))
```

Output:

```text
{'A': 0, 'B': 1, 'D': 1, 'C': 0}
None
```

The square splits as $\{A, C\}$ and $\{B, D\}$. The triangle cannot be split: $A$ and $B$ must differ, $A$ and $C$ must differ, so $B$ and $C$ are on the same team — but they argued. In general, a split is possible exactly when the graph has no cycle of odd length; such graphs are called **bipartite**. The method is correct because BFS teams agree with distances: team $=$ distance mod $2$.
:::
:::

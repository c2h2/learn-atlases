A delivery driver has a map of the towns she serves, with the driving time in minutes along each road. She wants the quickest route from the depot to every town on today's list. Breadth-first search from the last chapter would find the routes with the **fewest roads** — but a route through three short country lanes can be much quicker than a route along two long ones. When edges have different lengths, "fewest edges" and "shortest" are different questions, and we need a different algorithm.

This chapter is about the **shortest-path problem** in graphs whose edges carry **weights** — distances, times, costs. Its main algorithm is one of the most famous in computer science: **Dijkstra's algorithm**, which every satellite-navigation system and every internet router uses in some form. We will trace it in a table the way exam boards expect, prove that it is correct, implement it with a priority queue, and see exactly why it fails when some weights are negative. Finally we meet **A-star** (A*), which adds an estimate of the remaining distance to steer the search towards the goal, so that it often examines far fewer vertices — the algorithm behind route-finding in games and maps.

## Weighted graphs and shortest paths

::: definition Weighted graph and shortest path {#def-shortest-path}
In a **weighted graph**, each edge $(u, v)$ has a number $w(u, v)$, its **weight**. The **weight** (or **length**) of a path is the sum of the weights of its edges. A **shortest path** from $s$ to $v$ is a path of least weight among all paths from $s$ to $v$, and that least weight is the **distance** $d(s, v)$. If $v$ cannot be reached from $s$, we say $d(s, v) = \infty$.
:::

Here is the road map we will use. The weights are driving times in minutes; the roads can be used in both directions. In Python we store it as a dictionary of dictionaries: `roads["A"]["B"]` is the weight of the edge from $A$ to $B$.

```python
roads = {
    "A": {"B": 4, "C": 2, "G": 3},
    "B": {"A": 4, "C": 1, "D": 5},
    "C": {"A": 2, "B": 1, "D": 8, "E": 10},
    "D": {"B": 5, "C": 8, "E": 2, "F": 6},
    "E": {"C": 10, "D": 2, "F": 2},
    "F": {"D": 6, "E": 2},
    "G": {"A": 3, "H": 3},
    "H": {"G": 3},
}
```

::: widget graph
nodes: A@1,1; B@3,2; C@3,0; D@5,2; E@5,0; F@7,1; G@0,-0.5; H@-1,-1.5
edges: A-B:4; A-C:2; A-G:3; B-C:1; B-D:5; C-D:8; C-E:10; D-E:2; D-F:6; E-F:2; G-H:3
algorithm: bfs
start: A
caption: Breadth-first search ignores the weights. Step through it from $A$ and click $F$: BFS reports the route $A \to B \to D \to F$, with only $3$ edges but a total time of $4 + 5 + 6 = 15$ minutes. The quickest route, as we shall see, has $5$ edges and takes $12$ minutes. Fewest edges is not the same as shortest.
:::

A shortest path has a useful property: every part of it is itself a shortest path. If the quickest route from $A$ to $F$ passes through $D$, then its first part is a quickest route from $A$ to $D$ — otherwise we could swap in a quicker route to $D$ and get a quicker route to $F$. This is why we can build shortest paths from shortest paths, one vertex at a time.

## Dijkstra's algorithm

Dijkstra's algorithm keeps, for every vertex $v$, a **tentative distance** `dist[v]`: the length of the shortest route to $v$ found *so far*. At the start, `dist[s]` $= 0$ and every other tentative distance is $\infty$. The algorithm repeatedly does two things:

1. **Settle** the unsettled vertex with the smallest tentative distance: declare its distance final.
2. **Relax** the edges leaving it: for each neighbour $v$, check whether going via the newly settled vertex $u$ gives a shorter route, that is, whether `dist[u]` $+\, w(u, v) <$ `dist[v]`; if so, update `dist[v]` and remember $u$ as the previous vertex on the route to $v$.

::: algorithm Dijkstra's algorithm {#alg-dijkstra}
```text
PROCEDURE Dijkstra(G, s)               // all weights must be ≥ 0
    FOR each vertex v
        dist[v] ← ∞
        prev[v] ← null
    ENDFOR
    dist[s] ← 0
    unsettled ← all vertices
    WHILE unsettled contains a vertex with dist < ∞
        u ← the vertex in unsettled with the smallest dist
        remove u from unsettled                    // u is settled: dist[u] is final
        FOR each neighbour v of u that is in unsettled
            IF dist[u] + w(u, v) < dist[v] THEN    // relax the edge (u, v)
                dist[v] ← dist[u] + w(u, v)
                prev[v] ← u
            ENDIF
        ENDFOR
    ENDWHILE
ENDPROCEDURE
```
:::

The idea is that of BFS's ripple, but with the ripple spreading at the speed of the weights: vertices are settled in order of their true distance from the start, nearest first.

::: example Dijkstra's algorithm in a table {#ex-dijkstra-table}
Use [[#alg-dijkstra]] to find the quickest routes from $A$ on the road map. Record the tentative distances after each vertex is settled.
::: solution
Each row shows the tentative distances (and previous vertex) after settling the vertex in the first column; a tick marks a settled vertex, whose value will not change again. When two unsettled vertices tie, we take the one that comes first in the alphabet.

| settled | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ | $G$ | $H$ |
|---|---|---|---|---|---|---|---|---|
| (start) | $0$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| $A$ | $0$ ✓ | $4$ (A) | $2$ (A) | $\infty$ | $\infty$ | $\infty$ | $3$ (A) | $\infty$ |
| $C$ | | $3$ (C) | $2$ ✓ | $10$ (C) | $12$ (C) | $\infty$ | $3$ (A) | $\infty$ |
| $B$ | | $3$ ✓ | | $8$ (B) | $12$ (C) | $\infty$ | $3$ (A) | $\infty$ |
| $G$ | | | | $8$ (B) | $12$ (C) | $\infty$ | $3$ ✓ | $6$ (G) |
| $H$ | | | | $8$ (B) | $12$ (C) | $\infty$ | | $6$ ✓ |
| $D$ | | | | $8$ ✓ | $10$ (D) | $14$ (D) | | |
| $E$ | | | | | $10$ ✓ | $12$ (E) | | |
| $F$ | | | | | | $12$ ✓ | | |

Some steps in words. After settling $A$, the three neighbours get tentative distances $4$, $2$ and $3$. The smallest is $C$ at $2$, so $C$ is settled next; relaxing its edges improves $B$ from $4$ to $2 + 1 = 3$ (the route $A, C, B$ beats the direct road), and gives $D$ and $E$ their first values. $B$ and $G$ now tie at $3$; we settle $B$, which improves $D$ to $3 + 5 = 8$. Later, settling $D$ improves $E$ from $12$ to $8 + 2 = 10$, and settling $E$ improves $F$ from $14$ to $10 + 2 = 12$.

Final distances: $A$ $0$, $B$ $3$, $C$ $2$, $D$ $8$, $E$ $10$, $F$ $12$, $G$ $3$, $H$ $6$. To read off the route to $F$, follow the previous vertices backwards: $F \leftarrow E \leftarrow D \leftarrow B \leftarrow C \leftarrow A$. The quickest route is $A, C, B, D, E, F$, taking $2 + 1 + 5 + 2 + 2 = 12$ minutes.
:::
:::

::: widget graph
nodes: A@1,1; B@3,2; C@3,0; D@5,2; E@5,0; F@7,1; G@0,-0.5; H@-1,-1.5
edges: A-B:4; A-C:2; A-G:3; B-C:1; B-D:5; C-D:8; C-E:10; D-E:2; D-F:6; E-F:2; G-H:3
algorithm: dijkstra
start: A
caption: Dijkstra's algorithm on the road map. Each step settles one vertex and relaxes its edges; the table under the picture grows one row per step, in the same format as the worked example, and the message above it says which edges improved a tentative distance. Check every row against the example. At the end, the blue edges form the **shortest-path tree**: click any vertex to see its quickest route from $A$.
:::

### Why Dijkstra's algorithm is correct

Settling a vertex is a bold claim: that no route found later can be shorter. The claim is safe because all weights are non-negative.

::: theorem Dijkstra's algorithm is correct {#thm-dijkstra}
If every edge weight is non-negative, then whenever Dijkstra's algorithm settles a vertex $u$, its tentative distance `dist[u]` equals the true distance $d(s, u)$. Consequently, when the algorithm ends, `dist[v]` $= d(s, v)$ for every vertex, and following `prev` from $v$ gives a shortest path.
:::

::: proof
Tentative distances are always the lengths of actual routes (each update describes a route: the route to $u$ followed by the edge to $v$), so `dist[v]` $\ge d(s, v)$ at all times.

Suppose, for a contradiction, that some vertex is settled with `dist[u]` $> d(s, u)$, and let $u$ be the **first** such vertex. Take a shortest path $P$ from $s$ to $u$. It starts at $s$, which is settled, and ends at $u$, which is not yet settled at this moment. So somewhere along $P$ there is an edge $(x, y)$ where $x$ is settled and $y$ is not. Because $x$ was settled before $u$, its distance is correct: `dist[x]` $= d(s, x)$. When $x$ was settled, the edge $(x, y)$ was relaxed, so `dist[y]` $\le d(s, x) + w(x, y) = d(s, y)$, the last step because the part of $P$ up to $y$ is a shortest path to $y$. Now, because all weights are **non-negative**, the rest of $P$ from $y$ to $u$ has weight $\ge 0$, so $d(s, y) \le d(s, u)$. Putting this together:

$$
\texttt{dist}[y] \le d(s, y) \le d(s, u) < \texttt{dist}[u].
$$

But the algorithm chose to settle $u$ because it had the **smallest** tentative distance among unsettled vertices, and $y$ is unsettled with a smaller one. This contradiction shows that every vertex is settled with its correct distance.
:::

The step that used non-negative weights is "the rest of the path cannot make it shorter". That is exactly where things go wrong with negative weights, as we shall see.

::: quiz
In the middle of running Dijkstra's algorithm, the unsettled vertices have tentative distances $P$: $7$, $Q$: $\infty$, $R$: $5$, $S$: $9$. Which vertex is settled next, and what does that mean?
- [ ] $Q$, because it has not been reached yet
- [x] $R$: its distance $5$ is now known to be final
- [ ] $S$: the largest value is settled first
- [ ] $P$, because it was discovered first
::: solution
The unsettled vertex with the smallest tentative distance is settled: $R$ with $5$. Any other route to $R$ would have to leave the settled region through some unsettled vertex, all of which are already at least $5$ away (with non-negative weights, the route cannot get shorter after that), so $5$ cannot be beaten.
:::
:::

## Implementing Dijkstra with a priority queue

The slow part of [[#alg-dijkstra]] is "find the unsettled vertex with the smallest `dist`". Scanning all vertices each time costs $O(V)$ per step, $O(V^2)$ in total. A **priority queue** ([[data-structures/queues]]) does better: it hands back its smallest item quickly. Python's `heapq` module provides one, built on a list: `heapq.heappush(heap, item)` adds an item and `heapq.heappop(heap)` removes and returns the smallest, each in $O(\log n)$ time. We store pairs `(distance, vertex)`, which Python compares by distance first.

`heapq` cannot change the priority of an item that is already in the heap. The usual way round this is to push a **new** pair whenever a tentative distance improves, and when an out-of-date pair is popped later, simply skip it ("lazy deletion").

::: example Dijkstra with a heap {#ex-dijkstra-heap}
Implement Dijkstra's algorithm with `heapq`, run it from $A$ on the road map, and recover the quickest route to $F$.
::: solution
```python
import heapq

def dijkstra(graph, start):
    dist = {start: 0}
    prev = {start: None}
    settled = set()
    heap = [(0, start)]                    # (tentative distance, vertex)
    while heap:
        d, u = heapq.heappop(heap)         # the closest unsettled vertex
        if u in settled:
            continue                       # an out-of-date entry: skip it
        settled.add(u)
        print(f"settle {u} at {d}")
        for v, w in graph[u].items():
            if v not in settled and d + w < dist.get(v, float("inf")):
                dist[v] = d + w            # a shorter route to v, via u
                prev[v] = u
                heapq.heappush(heap, (dist[v], v))
    return dist, prev

def route(prev, v):
    path = []
    while v is not None:
        path.append(v)
        v = prev[v]
    return path[::-1]

dist, prev = dijkstra(roads, "A")
print(dict(sorted(dist.items())))
print(route(prev, "F"))
```

Output:

```text
settle A at 0
settle C at 2
settle B at 3
settle G at 3
settle H at 6
settle D at 8
settle E at 10
settle F at 12
{'A': 0, 'B': 3, 'C': 2, 'D': 8, 'E': 10, 'F': 12, 'G': 3, 'H': 6}
['A', 'C', 'B', 'D', 'E', 'F']
```

The program settles the vertices in the same order as the table, finds the same distances, and recovers the route $A, C, B, D, E, F$. (When $B$ and $G$ tie at distance $3$, the heap compares the second items of the pairs and pops `'B'` first, just as our "alphabetical" rule did.)
:::
:::

::: theorem Running time of Dijkstra's algorithm {#thm-dijkstra-time}
With a binary-heap priority queue and adjacency lists, Dijkstra's algorithm takes $O((V + E)\log V)$ time. With a plain array scanned for the minimum, it takes $O(V^2)$ time.
:::

::: proof
*Heap version.* Each relaxation that improves a distance pushes one pair, so there are at most $E$ pushes (in an undirected graph, at most $2E$) plus the first; each pop removes one of these pairs. So there are $O(E)$ heap operations, each costing $O(\log E) = O(\log V)$ (as $E \le V^2$, $\log E \le 2\log V$). Scanning each vertex's neighbour list once costs $O(V + E)$ more. Total $O((V + E)\log V)$.

*Array version.* There are at most $V$ settling steps, each scanning up to $V$ vertices for the minimum: $O(V^2)$. Relaxing all edges once costs $O(E) \le O(V^2)$.
:::

For a road map, where each junction meets only a few roads, $E$ is a small multiple of $V$ and the heap version is far faster: with a million junctions, about $10^6 \times 20$ steps against $10^{12}$. For a dense graph where almost every pair of vertices is joined, $E$ is close to $V^2$ and the simple array version is as good or better.

## Negative weights

Weights are usually distances or times, which are never negative. But some problems have negative weights naturally — a step that *earns* money, for example. Dijkstra's algorithm can then give wrong answers.

::: example Dijkstra fails with a negative edge {#ex-negative}
In the directed graph with edges $S \to A$ of weight $2$, $S \to B$ of weight $3$ and $B \to A$ of weight $-2$, find the distance from $S$ to $A$ with the `dijkstra` function above, and compare it with the truth.
::: solution
```python
neg = {"S": {"A": 2, "B": 3}, "A": {}, "B": {"A": -2}}
print(dijkstra(neg, "S")[0])
```

Output:

```text
settle S at 0
settle A at 2
settle B at 3
{'S': 0, 'A': 2, 'B': 3}
```

Dijkstra's algorithm settles $A$ at distance $2$, because $2 < 3$. But the route $S \to B \to A$ has weight $3 + (-2) = 1$, which is shorter. When $B$ is settled and its edge to $A$ is examined, $A$ is already settled and its distance cannot be changed (and even if it could, any vertices whose routes were built on $A$'s distance would already be wrong). The proof of [[#thm-dijkstra]] breaks at the step "the rest of the path has weight $\ge 0$": here the rest of the path, $B \to A$, has negative weight.
:::
:::

::: warning Do not "fix" negative weights by adding a constant
A tempting idea is to add a large constant to every weight to make them all positive, run Dijkstra, and subtract afterwards. It does not work: a path with $k$ edges has $k$ times the constant added, so the change penalises paths with many edges and can change which path is shortest. In [[#ex-negative]], adding $2$ to every weight makes $S \to A$ cost $4$ and $S \to B \to A$ cost $5 + 0 = 5$, so the wrong route now looks best. For graphs with negative weights, use the **Bellman–Ford algorithm**, which relaxes every edge $V - 1$ times in $O(VE)$ time and can also detect "negative cycles", round which the total weight keeps decreasing for ever, so that no shortest path exists ([Computer Science Atlas: shortest paths](/a/cs/lesson.php?c=algorithms&l=shortest-paths)).
:::

## A*: searching towards the goal

Dijkstra's algorithm finds the distance from the start to *every* vertex. If we only want the route to one particular goal, much of that work is wasted: the ripple spreads equally in all directions, including directly away from the goal. On our road map, Dijkstra's algorithm settles $G$ and $H$ — which are off to one side — before reaching $D$, $E$ and $F$, which lie towards the goal.

**A-star search**, written A*, fixes this by adding an *estimate* of how far each vertex still is from the goal.

::: definition Heuristic and A* search {#def-astar}
A **heuristic** for a goal $t$ is a function $h(v)$ giving an estimate of the distance from $v$ to $t$, with $h(t) = 0$. The heuristic is **admissible** if it never overestimates: $h(v) \le d(v, t)$ for every vertex $v$. **A-star search** (A*) is Dijkstra's algorithm with one change: instead of taking the unsettled vertex with the smallest $g(v)$ — the best known distance from the start, `dist[v]` — it takes the one with the smallest

$$
f(v) = g(v) + h(v),
$$

the estimated length of the best route from the start to the goal *through* $v$. It stops as soon as the goal is taken.
:::

For a map, a natural admissible heuristic is the **straight-line distance** to the goal: no road can be shorter than a straight line. For a grid where you move one square at a time up, down, left or right, it is the **Manhattan distance**, $\lvert \Delta\text{row}\rvert + \lvert \Delta\text{column}\rvert$, because each move changes the row or the column by one.

::: example A* on the road map {#ex-astar}
Use A* to find the quickest route from $A$ to $F$ on the road map, with these estimates of the remaining time to $F$ (each is at most the true time):

| $v$ | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ | $G$ | $H$ |
|---|---|---|---|---|---|---|---|---|
| $h(v)$ | $9$ | $7$ | $8$ | $4$ | $2$ | $0$ | $12$ | $15$ |
::: solution
```python
# estimates of the distance from each town to F (never more than the truth)
h = {"A": 9, "B": 7, "C": 8, "D": 4, "E": 2, "F": 0, "G": 12, "H": 15}

def a_star(graph, start, goal, h):
    g = {start: 0}                          # best known distance from start
    prev = {start: None}
    done = set()
    heap = [(h[start], start)]              # ordered by f = g + h
    while heap:
        f, u = heapq.heappop(heap)
        if u in done:
            continue
        done.add(u)
        print(f"expand {u}: g = {g[u]}, f = {f}")
        if u == goal:
            return g[u]
        for v, w in graph[u].items():
            if v not in done and g[u] + w < g.get(v, float("inf")):
                g[v] = g[u] + w
                prev[v] = u
                heapq.heappush(heap, (g[v] + h[v], v))
    return None

print(a_star(roads, "A", "F", h))
```

Output:

```text
expand A: g = 0, f = 9
expand C: g = 2, f = 10
expand B: g = 3, f = 10
expand D: g = 8, f = 12
expand E: g = 10, f = 12
expand F: g = 12, f = 12
12
```

After expanding $A$, the candidates are $B$ with $f = 4 + 7 = 11$, $C$ with $f = 2 + 8 = 10$ and $G$ with $f = 3 + 12 = 15$. $C$ is expanded and improves $B$ to $g = 3$, $f = 10$. Then $B$, which improves $D$ to $g = 8$, $f = 12$; then $D$, then $E$, then $F$, at which point the answer $12$ is known. $G$, with $f = 15$, never reaches the front of the queue, and $H$ is never even discovered: A* expanded $6$ vertices, against $8$ for Dijkstra's algorithm, and found the same quickest time.
:::
:::

On a small graph the saving is small, but on a large map or grid it can be dramatic, because the heuristic stops the search from spreading in directions that lead away from the goal.

```python
import heapq

grid = [
    "..........",
    "..........",
    "....#.....",
    "S...#....T",
    "....#.....",
    "....#.....",
    "..........",
]

def search(grid, use_heuristic):
    rows, cols = len(grid), len(grid[0])
    find = lambda ch: next((r, c) for r in range(rows) for c in range(cols) if grid[r][c] == ch)
    start, goal = find("S"), find("T")
    def h(cell):                                    # Manhattan distance to T
        return abs(cell[0] - goal[0]) + abs(cell[1] - goal[1]) if use_heuristic else 0
    g = {start: 0}
    done = set()
    heap = [(h(start), start)]
    while heap:
        f, u = heapq.heappop(heap)
        if u in done:
            continue
        done.add(u)
        if u == goal:
            return g[u], len(done)
        r, c = u
        for v in [(r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)]:
            if 0 <= v[0] < rows and 0 <= v[1] < cols and grid[v[0]][v[1]] != "#":
                if v not in done and g[u] + 1 < g.get(v, float("inf")):
                    g[v] = g[u] + 1
                    heapq.heappush(heap, (g[v] + h(v), v))

print("Dijkstra: length %d, %d squares expanded" % search(grid, False))
print("A*:       length %d, %d squares expanded" % search(grid, True))
```

Output:

```text
Dijkstra: length 13, 63 squares expanded
A*:       length 13, 32 squares expanded
```

With $h = 0$, the function is exactly Dijkstra's algorithm. Both searches find a route of $13$ moves round the wall, but Dijkstra's algorithm expands $63$ of the $66$ open squares — almost the whole grid — while A* expands only $32$. On a map of a whole country the difference is between examining millions of junctions and a few thousand.

::: theorem A* finds shortest paths {#thm-astar}
If all weights are non-negative and the heuristic $h$ is admissible, A* returns the length of a shortest path from the start to the goal. With $h(v) = 0$ for every $v$, A* is Dijkstra's algorithm.
:::

::: proof {collapsed}
The second statement is immediate: with $h = 0$, $f = g$.

For the first, suppose A* takes the goal $t$ from the queue with $g(t) > d(s, t)$. Consider a shortest path $P$ from $s$ to $t$; as in the proof of [[#thm-dijkstra]], some vertex $y$ on $P$ is in the queue (discovered but not expanded) with its correct value $g(y) = d(s, y)$, because its predecessor on $P$ has been expanded with the correct value. (Strictly, this needs a slightly stronger property of $h$, called *consistency* — $h(u) \le w(u, v) + h(v)$ for every edge — which guarantees that expanded vertices have correct $g$; the straight-line and Manhattan heuristics are consistent, and so is the table in [[#ex-astar]]. With an admissible but inconsistent heuristic, the version of A* that allows vertices to be re-expanded is still correct.) Then, as $h$ is admissible,

$$
f(y) = d(s, y) + h(y) \le d(s, y) + d(y, t) = d(s, t) < g(t) = f(t),
$$

since $h(t) = 0$. So $y$ has a smaller $f$ than $t$ and would have been taken first — a contradiction.
:::

The heuristic must not overestimate. If it does, A* may be steered away from the best route and stop with a worse one ([[#exr-overestimate]]). And the closer $h$ is to the true remaining distance, the fewer vertices A* expands: with the exact distances as heuristic, it would walk straight along a shortest path.

::: history
Edsger Dijkstra designed his shortest-path algorithm in 1956, as a demonstration for the opening of a new computer, the ARMAC, in Amsterdam: he wanted a problem that non-mathematicians could understand, and chose the shortest route between two Dutch cities. He said later that he worked it out in about twenty minutes while sitting at a café terrace with his fiancée, without pencil and paper. He published it in 1959 in a three-page paper, "A note on two problems in connexion with graphs". A* was developed in 1968 by Peter Hart, Nils Nilsson and Bertram Raphael at the Stanford Research Institute, to plan the movements of Shakey, one of the first mobile robots that could reason about its actions. The Bellman–Ford algorithm for negative weights comes from work by Richard Bellman (1958) and Lester Ford Jr. (1956).
:::

## Where this leads

Shortest paths are everywhere. Internet routers run Dijkstra's algorithm in protocols such as OSPF to decide where to send each packet ([[networks-advanced]]); satellite navigation and online maps use A* and more advanced methods that preprocess the road network so that queries take milliseconds; games use A* to move characters round obstacles. The next chapter, [[algorithms-2/greedy-algorithms]], recognises Dijkstra's algorithm as a **greedy** algorithm — it always settles the closest vertex, and never reconsiders — and asks when such choices are safe. Contest problems often hide a shortest-path problem in a grid or a puzzle ([[olympiad-problem-solving/graph-problems]]). At university you will meet Bellman–Ford, all-pairs shortest paths and more ([Computer Science Atlas: shortest paths](/a/cs/lesson.php?c=algorithms&l=shortest-paths)).

::: summary
- In a **weighted graph**, a **shortest path** minimises the total weight; BFS's "fewest edges" answer can be much longer.
- **Dijkstra's algorithm** repeatedly **settles** the unsettled vertex with the smallest tentative distance and **relaxes** its edges; `prev` links recover the routes.
- It is correct when all weights are **non-negative** ([[#thm-dijkstra]]); with a negative edge it can settle a vertex too early.
- With a binary heap it runs in $O((V + E)\log V)$; with an array scan in $O(V^2)$.
- **A-star** (A*) orders vertices by $f = g + h$, where $h$ estimates the distance to the goal; with an **admissible** heuristic it still finds a shortest path, usually expanding far fewer vertices. $h = 0$ gives Dijkstra.
- Exam tables: one row per settled vertex, tentative distances with previous vertices, ticks for settled ones.
:::

## Exercises

::: exercise Dijkstra by hand {level=1 check="10"}
An undirected graph has edges $P$–$Q$ ($7$), $P$–$R$ ($3$), $R$–$Q$ ($2$), $Q$–$S$ ($4$), $R$–$S$ ($8$), $S$–$T$ ($1$), $R$–$T$ ($12$). Use Dijkstra's algorithm from $P$, recording a table, and find the shortest distance from $P$ to $T$ and the route. (Enter the distance.)
::: solution
| settled | $P$ | $Q$ | $R$ | $S$ | $T$ |
|---|---|---|---|---|---|
| $P$ | $0$ ✓ | $7$ (P) | $3$ (P) | $\infty$ | $\infty$ |
| $R$ | | $5$ (R) | $3$ ✓ | $11$ (R) | $15$ (R) |
| $Q$ | | $5$ ✓ | | $9$ (Q) | $15$ (R) |
| $S$ | | | | $9$ ✓ | $10$ (S) |
| $T$ | | | | | $10$ ✓ |

The distance is $10$, by the route $P, R, Q, S, T$ ($3 + 2 + 4 + 1$). The direct-looking route $P, R, T$ costs $15$. The `dijkstra` function of this chapter settles $P, R, Q, S, T$ at $0, 3, 5, 9, 10$.
:::
:::

::: exercise Relaxing an edge {level=1}
Vertex $u$ has just been settled with `dist[u]` $= 14$. Its neighbours are $x$ (edge weight $3$, tentative distance $20$), $y$ (weight $6$, tentative distance $18$) and $z$ (weight $1$, tentative distance $\infty$). What happens to each tentative distance?
::: solution
- $x$: $14 + 3 = 17 < 20$, so `dist[x]` becomes $17$ and `prev[x]` becomes $u$.
- $y$: $14 + 6 = 20 \ge 18$, so nothing changes; the route already known is better.
- $z$: $14 + 1 = 15 < \infty$, so `dist[z]` becomes $15$ and `prev[z]` becomes $u$.
:::
:::

::: exercise Admissible or not? {level=1}
On a grid where you move one square at a time up, down, left or right, which of these heuristics are admissible for reaching the goal square? (a) $h = 0$; (b) the Manhattan distance; (c) twice the Manhattan distance; (d) the straight-line distance between the squares' centres.
::: solution
(a) Admissible (it never overestimates), but it gives no guidance: A* becomes Dijkstra.

(b) Admissible: every move changes the row or the column by one, so at least $\lvert\Delta\text{row}\rvert + \lvert\Delta\text{column}\rvert$ moves are needed, even without walls.

(c) Not admissible: in an open grid it is twice the true distance.

(d) Admissible: the straight-line distance is never more than the Manhattan distance, which is never more than the true distance. But it is a weaker (smaller) estimate than (b), so A* will usually expand more squares with it.
:::
:::

::: exercise A heuristic that overestimates {#exr-overestimate level=2 check="13"}
Run the `a_star` function of [[#ex-astar]] on the road map with the same heuristic except $h(C) = 20$, which overestimates (the true time from $C$ to $F$ is $10$). What length does it return? (Enter the length.)
::: solution
```python
h2 = dict(h)
h2["C"] = 20
print(a_star(roads, "A", "F", h2))
```

Output:

```text
expand A: g = 0, f = 9
expand B: g = 4, f = 11
expand D: g = 9, f = 13
expand E: g = 11, f = 13
expand F: g = 13, f = 13
13
```

$C$ now looks unattractive ($f = 2 + 20 = 22$) and is never expanded, so the cheap shortcut $A, C, B$ to $B$ is never found. A* reaches $B$ directly with $g = 4$ and returns $13$ by the route $A, B, D, E, F$, one minute worse than the true answer $12$. An overestimating heuristic can hide the best route.
:::
:::

::: exercise Heap or array? {level=2}
A program must run Dijkstra's algorithm on (a) a road network with $V = 1\,000\,000$ junctions and $E = 2\,500\,000$ roads, and (b) a complete graph on $V = 2000$ vertices, where every pair is joined ($E \approx 2\,000\,000$). For each, estimate $(V + E)\log_2 V$ and $V^2$, and say which implementation you would choose.
::: solution
(a) $(V + E)\log_2 V \approx 3.5 \times 10^6 \times 20 = 7 \times 10^7$, while $V^2 = 10^{12}$. The heap is about $14\,000$ times better: use it.

(b) $(V + E)\log_2 V \approx 2 \times 10^6 \times 11 = 2.2 \times 10^7$, while $V^2 = 4 \times 10^6$. The array version is better here, because there is an edge for almost every pair anyway and the heap adds a $\log$ factor to each of them.
:::
:::

::: exercise Why not settle the furthest? {level=2}
A student suggests settling the unsettled vertex with the *largest* finite tentative distance instead of the smallest, "to finish the far-away vertices first". Find a small graph on which this gives a wrong answer.
::: solution
Take $S$–$A$ ($1$), $S$–$B$ ($5$), $A$–$B$ ($1$), with start $S$. After settling $S$, the tentative distances are $A$: $1$ and $B$: $5$. The student's rule settles $B$ at $5$. But the route $S, A, B$ has length $2$. When $A$ is settled later, $B$ is already final, so the answer $5$ is wrong. Settling the smallest is exactly what makes the proof of [[#thm-dijkstra]] work: every other route to that vertex would have to pass through a vertex at least as far away.
:::
:::

::: exercise Counting shortest routes {level=3 check="6"}
Modify Dijkstra's algorithm so that, as well as `dist[v]`, it computes `ways[v]`, the **number** of different shortest paths from the start to $v$ (assume all weights are positive). Test it on a $3 \times 3$ grid of streets, each block of length $1$, from one corner to the opposite corner. (Enter the number of shortest routes.)
::: hint
When relaxing $(u, v)$: if the new route is strictly shorter, $v$ now has exactly as many shortest routes as $u$; if it is exactly as long as the best known, add `ways[u]` to `ways[v]`.
:::
::: solution
```python
import heapq

def count_shortest(graph, start):
    dist = {start: 0}
    ways = {start: 1}
    settled = set()
    heap = [(0, start)]
    while heap:
        d, u = heapq.heappop(heap)
        if u in settled:
            continue
        settled.add(u)
        for v, w in graph[u].items():
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd                 # a strictly shorter route:
                ways[v] = ways[u]            # forget the old ways
                heapq.heappush(heap, (nd, v))
            elif nd == dist[v]:
                ways[v] += ways[u]           # another route of the same length
    return dist, ways

# a 3-by-3 grid of streets, each block of length 1
grid = {}
for r in range(3):
    for c in range(3):
        grid[(r, c)] = {}
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            if 0 <= r + dr < 3 and 0 <= c + dc < 3:
                grid[(r, c)][(r + dr, c + dc)] = 1

dist, ways = count_shortest(grid, (0, 0))
print(dist[(2, 2)], ways[(2, 2)])
```

Output:

```text
4 6
```

The shortest distance is $4$ blocks (two down and two across), and there are $6$ shortest routes — the number of ways to arrange the moves D, D, R, R, which is $\binom{4}{2} = 6$. The method is correct because, with positive weights, every vertex that comes just before $v$ on a shortest path is settled before $v$, so all of their contributions have been added by the time $v$ is settled.
:::
:::

::: exercise $h = 0$ and Manhattan distance {level=3}
(a) Explain why A* with $h(v) = 0$ for all $v$ expands vertices in exactly the same order as Dijkstra's algorithm. (b) Prove that the Manhattan distance is admissible on a grid with walls, where each move goes one square up, down, left or right. (c) In the grid example of this chapter, A* expanded $32$ squares and Dijkstra $63$. Why could no admissible heuristic make A* expand fewer than $14$ squares there?
::: solution
(a) With $h = 0$, $f(v) = g(v)$, so A* always takes the vertex with the smallest tentative distance — which is Dijkstra's rule. The only difference is that A* stops at the goal, while Dijkstra continues to settle the rest.

(b) Each move changes either the row or the column by exactly one, so a route from $(r_1, c_1)$ to $(r_2, c_2)$ needs at least $\lvert r_1 - r_2\rvert$ vertical moves and at least $\lvert c_1 - c_2\rvert$ horizontal moves. Walls can only force extra moves. So the true distance is at least the Manhattan distance, which is what admissible means.

(c) A* must at least expand every square on the route it returns, from `S` to `T` inclusive; a route of $13$ moves visits $14$ squares. Even with a perfect heuristic, those $14$ expansions are needed.
:::
:::

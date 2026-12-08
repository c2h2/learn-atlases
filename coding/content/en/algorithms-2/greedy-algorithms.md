A shop assistant has to give you £2.89 in change and wants to use as few coins as possible. Without thinking about it, she takes the largest coin that is not too big — a £2 coin — then the largest that fits the remaining 89p — a 50p — then 20p, 10p, 5p, 2p and 2p. Seven coins, and no way to do it with fewer. At every step she made the choice that looked best *right now*, and never went back to reconsider.

An algorithm that builds its answer this way — one locally best choice after another, never undoing a choice — is called **greedy**. Greedy algorithms are usually simple to write and fast to run. The catch is that the choice that looks best now is not always part of the best overall answer: with a different set of coins, the shop assistant's method can give more coins than necessary. So every greedy algorithm comes with a question: **is the greedy choice safe?** This chapter shows greedy algorithms that are provably optimal — for scheduling, for connecting a network as cheaply as possible, and (from the last chapter) for shortest paths — and greedy algorithms that fail, and teaches the two skills that tell them apart: proving a greedy choice safe with an **exchange argument**, and finding a **counterexample** when it is not.

## The greedy strategy

Many problems in this chapter are **optimisation problems**: among many possible answers (ways to make change, sets of events, networks of cables), we want one that is best by some measure (fewest coins, most events, least total cost).

::: definition Greedy algorithm {#def-greedy}
A **greedy algorithm** builds a solution step by step. At each step it makes the choice that looks best according to a fixed local rule — the largest coin, the earliest-finishing event, the cheapest edge — adds it to the solution, and never reconsiders it. It is **correct** (or **optimal**) for a problem if, for every input, the solution it builds is a best possible one.
:::

::: algorithm Greedy template {#alg-greedy-template}
```text
FUNCTION Greedy(candidates)
    solution ← empty
    WHILE solution is not complete AND candidates remain
        c ← the best remaining candidate by the greedy rule
        remove c from candidates
        IF adding c to solution keeps it valid THEN
            add c to solution
        ENDIF
    ENDWHILE
    RETURN solution
ENDFUNCTION
```
Often the "best remaining candidate" is found by **sorting** the candidates by the greedy rule once at the start, so many greedy algorithms run in $O(n\log n)$ time, dominated by the sort.
:::

## Making change

The shop assistant's method, in Python:

```python
def greedy_change(amount, coins):
    """Pay amount using the largest coin that fits, again and again."""
    used = []
    for coin in sorted(coins, reverse=True):
        while amount >= coin:
            amount -= coin
            used.append(coin)
    return used

uk = [1, 2, 5, 10, 20, 50, 100, 200]          # coins in pence
print(greedy_change(289, uk))
print(greedy_change(6, [1, 3, 4]))
```

Output:

```text
[200, 50, 20, 10, 5, 2, 2]
[4, 1, 1]
```

For UK coins (and euro coins, and US coins) the greedy method always uses the fewest coins. But the second line shows a coin system where it does not: with coins of $1$, $3$ and $4$, the greedy method pays $6$ as $4 + 1 + 1$, three coins, while $3 + 3$ uses only two. Taking the $4$ looked best, but it left a remainder that the other coins handle badly.

::: example Hunting for counterexamples {#ex-coin-hunt}
For which amounts below $60$ does greedy change fail to use the fewest coins, for the coin systems $\{1, 2, 5, 10, 20, 50\}$, $\{1, 3, 4\}$ and $\{1, 5, 12\}$?
::: solution
To test a greedy algorithm, compare it with a slow method that is certainly right: try every combination of coins and keep the one with fewest coins. (This brute force is far too slow for large amounts, but it is fine for checking small ones.)

```python
from itertools import product

def fewest_coins(amount, coins):
    """The true minimum, by trying every combination (slow, but sure)."""
    best = None
    ranges = [range(amount // c + 1) for c in coins]
    for counts in product(*ranges):
        if sum(k * c for k, c in zip(counts, coins)) == amount:
            if best is None or sum(counts) < best:
                best = sum(counts)
    return best

for coins in [[1, 2, 5, 10, 20, 50], [1, 3, 4], [1, 5, 12]]:
    bad = [a for a in range(1, 60)
           if len(greedy_change(a, coins)) != fewest_coins(a, coins)]
    print(coins, "greedy fails for:", bad[:6])
```

Output:

```text
[1, 2, 5, 10, 20, 50] greedy fails for: []
[1, 3, 4] greedy fails for: [6, 10, 14, 18, 22, 26]
[1, 5, 12] greedy fails for: [15, 16, 20, 21, 27, 28]
```

The UK-style system never fails below $60$. With $\{1, 3, 4\}$, $10$ is paid greedily as $4 + 4 + 1 + 1$ but best as $4 + 3 + 3$. With $\{1, 5, 12\}$, $15$ is paid greedily as $12 + 1 + 1 + 1$ (four coins) but best as $5 + 5 + 5$ (three). Coin systems for which greedy change is always optimal are called **canonical**; real currencies are designed to be canonical. For any coin system, the fewest coins can be found reliably — by dynamic programming, in the next chapter.
:::
:::

This is the pattern for the whole chapter. A greedy rule is a *hypothesis*. One counterexample destroys it; to establish it, we need a proof.

## Scheduling: choosing the most events

The school hall can host one event at a time, and the clubs have sent in their requests, each with a start and finish time. We want to accept **as many events as possible**, with no two overlapping (an event may start at the moment another finishes).

There are several plausible greedy rules: take the shortest event first, or the one that starts earliest, or the one that clashes with fewest others. The rule that works is less obvious: **take the event that finishes first**, then the event that finishes first among those starting after it, and so on. The idea is that an early finish leaves as much of the day free as possible for everything else.

::: algorithm Activity selection: earliest finish first {#alg-activity}
```text
FUNCTION ChooseEvents(events)
    sort events by finish time
    chosen ← empty list
    freeFrom ← -∞                       // the hall is free from this time
    FOR each event e in sorted order
        IF e.start ≥ freeFrom THEN
            append e to chosen
            freeFrom ← e.finish
        ENDIF
    ENDFOR
    RETURN chosen
ENDFUNCTION
```
:::

::: example Booking the school hall {#ex-hall}
Choose as many of these events as possible.

| event | Chess | Drama | Choir | Coding | Debate | Robotics | Art | Band |
|---|---|---|---|---|---|---|---|---|
| start | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
| finish | 11 | 13 | 12 | 14 | 15 | 17 | 16 | 18 |
::: solution
```python
bookings = [("Chess", 9, 11), ("Drama", 10, 13), ("Choir", 11, 12),
            ("Coding", 12, 14), ("Debate", 13, 15), ("Robotics", 14, 17),
            ("Art", 15, 16), ("Band", 16, 18)]

def choose_events(events):
    """Pick as many non-overlapping events as possible: earliest finish first."""
    chosen = []
    free_from = 0                                   # the hall is free from this time
    for name, start, end in sorted(events, key=lambda e: e[2]):
        if start >= free_from:
            chosen.append(name)
            free_from = end
    return chosen

print(choose_events(bookings))
```

Output:

```text
['Chess', 'Choir', 'Coding', 'Art', 'Band']
```

Sorted by finish time, the events are Chess (11), Choir (12), Drama (13), Coding (14), Debate (15), Art (16), Robotics (17), Band (18). Chess is taken (the hall is then busy until 11); Choir starts at 11, so it is taken (busy until 12); Drama starts at 10, too early; Coding starts at 12, taken; Debate starts at 13, too early; Art starts at 15, taken; Robotics starts at 14, too early; Band starts at 16, taken. Five events.

Is five the most possible? Checking every subset of the eight events by brute force ($2^8 = 256$ subsets) confirms that no six of them fit. The "earliest start" rule, by contrast, takes Chess, Choir, Coding and Robotics — only four — because Robotics starts early but runs late and blocks both Art and Band.
:::
:::

Testing on one example is not a proof. Here is the argument that earliest-finish-first is *always* optimal. Its method — take an optimal solution and show that it can be changed, step by step, into the greedy solution without getting worse — is called an **exchange argument**, and it is the standard way to prove greedy algorithms correct.

::: theorem Earliest finish first is optimal {#thm-activity}
For any set of events, [[#alg-activity]] chooses a largest possible set of non-overlapping events.
:::

::: proof
Let $g_1, g_2, \dots, g_k$ be the events chosen by the greedy algorithm, in order, and let $o_1, o_2, \dots, o_m$ be the events of some optimal solution, also in order of time, so $m \ge k$. We show by induction that for each $i \le k$, $g_i$ finishes no later than $o_i$: the greedy algorithm "stays ahead".

For $i = 1$: $g_1$ is the event that finishes earliest of all, so it finishes no later than $o_1$. Suppose $g_{i-1}$ finishes no later than $o_{i-1}$. The event $o_i$ starts after $o_{i-1}$ finishes, so it also starts after $g_{i-1}$ finishes; so $o_i$ was still available when the greedy algorithm chose $g_i$. The greedy algorithm chose the available event that finishes first, so $g_i$ finishes no later than $o_i$.

Now suppose $m > k$. Then $o_{k+1}$ exists, and it starts after $o_k$ finishes, hence after $g_k$ finishes. So $o_{k+1}$ was still available when the greedy algorithm finished — but the algorithm only stops choosing when no available event remains. This contradiction shows $m = k$: the greedy solution is as large as an optimal one.

(As an exchange argument: in the optimal solution we can replace $o_1$ by $g_1$, then $o_2$ by $g_2$, and so on, each time keeping a valid solution of the same size, until it has become the greedy solution.)
:::

The algorithm takes $O(n\log n)$ time for the sort and $O(n)$ for the scan.

::: warning A greedy rule that sounds sensible is not a proof
"Shortest event first" sounds just as reasonable as "earliest finish first", and on the hall bookings above it even happens to find five events. But with three events, 9–14, 13–15 and 14–19, it takes the short 13–15 first, which clashes with both of the others: one event, when two (9–14 and 14–19) were possible. Always try to break a greedy rule with small, awkward examples — or a brute-force checker — before trusting it, and look for a proof before relying on it.
:::

::: quiz
Which greedy rule is guaranteed to choose the most non-overlapping events?
- [ ] Choose the shortest remaining event that fits.
- [ ] Choose the event that starts earliest.
- [x] Choose the event that finishes earliest.
- [ ] Choose the event that overlaps the fewest other events.
::: solution
Earliest finish is optimal ([[#thm-activity]]). Shortest-first fails on 9–14, 13–15, 14–19, and earliest-start fails whenever a long event starts first. "Fewest overlaps" sounds clever and works on many examples, but it too has counterexamples — they just need more events than the others, which is why it fools people.
:::
:::

## Minimum spanning trees

A council wants to connect seven villages to a new fibre-optic network. Cables can be laid along certain routes, each with a cost (in tens of thousands of pounds). Every village must be connected to every other — directly or through other villages — and the total cost should be as small as possible.

::: definition Spanning tree and minimum spanning tree {#def-mst}
Let $G$ be a connected, undirected, weighted graph. A **spanning tree** of $G$ is a set of edges that connects all the vertices and contains no cycle; with $V$ vertices it always has exactly $V - 1$ edges. A **minimum spanning tree** (MST) is a spanning tree whose total weight is as small as possible.
:::

The best network never contains a cycle: if it did, we could remove the most expensive cable in the cycle and every village would still be connected, more cheaply. So the answer is a minimum spanning tree. Two greedy algorithms find one.

::: algorithm Kruskal's algorithm {#alg-kruskal}
```text
FUNCTION Kruskal(G)
    sort the edges of G by weight, cheapest first
    T ← empty set of edges
    FOR each edge (u, v) in sorted order
        IF u and v are not yet connected by edges of T THEN    // no cycle
            add (u, v) to T
        ENDIF
    ENDFOR
    RETURN T
ENDFUNCTION
```
:::

::: algorithm Prim's algorithm {#alg-prim}
```text
FUNCTION Prim(G, s)
    inTree ← {s}
    T ← empty set of edges
    WHILE inTree does not contain every vertex
        (u, v) ← the cheapest edge with u in inTree and v not in inTree
        add v to inTree
        add (u, v) to T
    ENDWHILE
    RETURN T
ENDFUNCTION
```
:::

Kruskal's algorithm grows a **forest**: it considers every edge in order of cost and keeps it unless it would close a cycle, so separate fragments gradually merge into one tree. Prim's algorithm grows a **single tree** from a start vertex, each time adding the cheapest edge that reaches a new vertex — the same pattern as Dijkstra's algorithm, except that it compares single edge weights rather than total distances from the start.

::: example Kruskal's algorithm on the village network {#ex-kruskal}
The possible cables are $A$–$B$ ($6$), $A$–$C$ ($3$), $B$–$C$ ($4$), $B$–$D$ ($2$), $C$–$D$ ($7$), $C$–$E$ ($8$), $D$–$E$ ($5$), $D$–$F$ ($9$), $E$–$F$ ($3$), $E$–$G$ ($6$), $F$–$G$ ($4$). Find a minimum spanning tree with Kruskal's algorithm.
::: solution
To check whether an edge would make a cycle, we keep track of which **group** (connected fragment) each village is in. Two villages are already connected exactly when they are in the same group. Each group has a "leader"; `find` follows links to it, and merging two groups makes one leader point at the other.

```python
cables = [("A", "B", 6), ("A", "C", 3), ("B", "C", 4), ("B", "D", 2),
          ("C", "D", 7), ("C", "E", 8), ("D", "E", 5), ("D", "F", 9),
          ("E", "F", 3), ("E", "G", 6), ("F", "G", 4)]

def kruskal(vertices, edges):
    group = {v: v for v in vertices}          # each village starts in its own group

    def find(v):                              # follow the links to the group's leader
        while group[v] != v:
            v = group[v]
        return v

    tree = []
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        gu, gv = find(u), find(v)
        if gu != gv:                          # different groups: no cycle
            group[gu] = gv                    # merge the two groups
            tree.append((u, v, w))
            print(f"take {u}-{v} ({w})")
        else:
            print(f"skip {u}-{v} ({w}): would make a cycle")
    return tree

tree = kruskal("ABCDEFG", cables)
print("total cost:", sum(w for u, v, w in tree))
```

Output:

```text
take B-D (2)
take A-C (3)
take E-F (3)
take B-C (4)
take F-G (4)
take D-E (5)
skip A-B (6): would make a cycle
skip E-G (6): would make a cycle
skip C-D (7): would make a cycle
skip C-E (8): would make a cycle
skip D-F (9): would make a cycle
total cost: 21
```

After the first three edges there are fragments $\{B, D\}$, $\{A, C\}$, $\{E, F\}$ and $\{G\}$. $B$–$C$ joins the first two; $F$–$G$ adds $G$ to the third; $D$–$E$ joins the two remaining fragments into one tree. That is $6 = V - 1$ edges, so the tree is complete, and every later edge joins two villages that are already connected. The minimum cost is $21$. (A program could stop as soon as it has $V - 1$ edges.)
:::
:::

::: widget graph
nodes: A@0,1; B@2,2; C@1,0; D@3,1; E@4,0; F@5,1; G@6,0
edges: A-B:6; A-C:3; B-C:4; B-D:2; C-D:7; C-E:8; D-E:5; D-F:9; E-F:3; E-G:6; F-G:4
algorithm: kruskal
caption: Kruskal's algorithm on the village network. Step through and watch the edges being considered from cheapest to most expensive: an edge joining two different fragments is kept, and an edge inside one fragment is rejected because it would close a cycle. The final tree costs $21$. Then switch to Prim's algorithm, start it from $A$ and then from $G$: the order in which edges are added changes, but the total does not.
:::

Prim's algorithm on the same network, started at $A$, adds $C$ (by $A$–$C$, $3$), then $B$ ($C$–$B$, $4$), $D$ ($B$–$D$, $2$), $E$ ($D$–$E$, $5$), $F$ ($E$–$F$, $3$) and $G$ ($F$–$G$, $4$): the same six edges, in a different order, again costing $21$. Notice that Prim's algorithm adds the cheap edge $B$–$D$ only third, because it cannot use it until $B$ has joined the tree.

::: widget graph
nodes: A@0,1; B@2,2; C@1,0; D@3,1; E@4,0; F@5,1; G@6,0
edges: A-B:6; A-C:3; B-C:4; B-D:2; C-D:7; C-E:8; D-E:5; D-F:9; E-F:3; E-G:6; F-G:4
algorithm: prim
start: A
caption: Prim's algorithm on the same network, growing one tree from $A$. At each step the candidate edges are those with exactly one end in the tree, and the cheapest of them is added. Compare the order with Kruskal's: $B$–$D$, the cheapest edge of all, is added only third. Change the start vertex and check that the total stays $21$.
:::

### Why the greedy choice is safe

Both algorithms rest on one fact about cheapest edges.

::: theorem The cut property {#thm-cut}
Divide the vertices of a connected weighted graph into two non-empty groups $S$ and $\bar S$. If $e$ is an edge of least weight among the edges with one end in $S$ and the other in $\bar S$, then some minimum spanning tree contains $e$.
:::

::: proof
Take any minimum spanning tree $T$. If it contains $e$, we are done. Otherwise, adding $e = (u, v)$ to $T$ creates exactly one cycle (because $T$ already contains a path from $u$ to $v$). That path starts in $S$ (at $u$) and ends in $\bar S$ (at $v$), so it must cross between the groups somewhere, along some edge $f \ne e$. Now **exchange**: remove $f$ and keep $e$. The result $T'$ is still connected (any route that used $f$ can go round the rest of the cycle instead) and still has $V - 1$ edges, so it is a spanning tree. Its weight is $w(T) - w(f) + w(e) \le w(T)$, because $e$ was a cheapest crossing edge. So $T'$ is also a minimum spanning tree, and it contains $e$.
:::

For Prim's algorithm, take $S$ to be the vertices already in the tree: the edge it adds is a cheapest edge leaving $S$, so by the cut property it is safe. For Kruskal's algorithm, take $S$ to be the fragment containing one end of the edge being added: the edge is the cheapest edge leaving that fragment (every cheaper edge has already been considered and either added or found to lie inside a fragment). Applying this at every step shows that both algorithms build a minimum spanning tree. With sorting (Kruskal) or a heap (Prim), both run in $O(E\log V)$ time.

::: quiz
A graph has edges of weights $1, 2, 3, 4, 5$ forming a cycle on five vertices, and no other edges. What is the weight of its minimum spanning tree?
- [ ] $15$
- [x] $10$
- [ ] $11$
- [ ] $6$
::: solution
A spanning tree of five vertices has four edges. The graph is a single cycle, so removing any one edge gives a spanning tree; to make it as cheap as possible, remove the most expensive edge, $5$. The weight is $1 + 2 + 3 + 4 = 10$. Kruskal's algorithm does exactly this: it takes $1, 2, 3, 4$ and rejects $5$, which would close the cycle.
:::
:::

## When greedy fails: the knapsack problem

A hiker can carry $10$ kg. There are three items she would like to take: a tent ($6$ kg, value $30$), a stove ($5$ kg, value $20$) and a camera ($5$ kg, value $20$). Which items should she pack to carry the most value?

A natural greedy rule is "best value per kilogram first". The tent is worth $5$ per kg and the other two $4$ per kg, so the rule takes the tent first.

::: example Greedy packing {#ex-knapsack}
Apply the rule "best value per kilogram first" to the hiker's items, (a) when items may be cut into parts, (b) when each item must be taken whole. Is the answer optimal in each case?
::: solution
```python
items = [("tent", 6, 30), ("stove", 5, 20), ("camera", 5, 20)]   # (name, kg, value)
capacity = 10

def greedy_fractional(items, capacity):
    total = 0
    for name, weight, value in sorted(items, key=lambda i: i[2] / i[1], reverse=True):
        take = min(weight, capacity)            # all of it, or as much as fits
        total += value * take / weight
        capacity -= take
        print(f"take {take} kg of {name}")
        if capacity == 0:
            break
    return total

def greedy_whole(items, capacity):
    total = 0
    for name, weight, value in sorted(items, key=lambda i: i[2] / i[1], reverse=True):
        if weight <= capacity:                  # whole items only
            capacity -= weight
            total += value
    return total

print(greedy_fractional(items, capacity))
print(greedy_whole(items, capacity))
```

Output:

```text
take 6 kg of tent
take 4 kg of stove
46.0
30
```

(a) If items can be **divided** — say they are bags of rice, flour and sugar, and she can take part of a bag — the greedy rule is optimal: take the tent (value $30$), then $4$ kg of the $5$ kg stove-like item (value $16$), total $46$. This is the **fractional knapsack problem**, and an exchange argument proves the rule correct: any kilogram of a lower-ratio item can be swapped for a kilogram of a higher-ratio one without losing value.

(b) But tents and stoves cannot be cut up. In the **0/1 knapsack problem**, each item is taken whole or not at all. Then the greedy rule takes the tent, after which neither $5$ kg item fits in the remaining $4$ kg: value $30$. Leaving the tent and taking the stove and the camera gives $40$. The greedy choice looked best but spoiled the rest of the packing. No simple greedy rule solves the 0/1 knapsack problem; [[algorithms-2/dynamic-programming]] solves it by considering, systematically, both "take it" and "leave it" for every item.
:::
:::

## Proving and refuting greedy algorithms

Here is a summary of the method.

1. **State the greedy rule** precisely, including how ties are broken.
2. **Try to break it.** Test small, awkward cases: very long or very short items, equal values, items that block others. Better still, write a brute-force solver for tiny inputs and compare the two on thousands of random cases, as in [[#ex-coin-hunt]]. One counterexample is enough to show the rule is wrong.
3. If it survives, **prove it.** The two standard arguments are:
   - **Greedy stays ahead**: show by induction that after each step, the greedy solution is at least as good as any other solution after the same number of steps ([[#thm-activity]]).
   - **Exchange argument**: take any optimal solution that differs from the greedy one, and show that swapping one of its choices for the greedy choice gives a solution that is no worse ([[#thm-cut]]). Repeating the swap turns the optimal solution into the greedy one.

Dijkstra's algorithm, from the last chapter, is a greedy algorithm too: it settles the closest unsettled vertex and never changes its mind. Its proof ([[algorithms-2/shortest-paths#thm-dijkstra]]) is a "stays ahead" argument, and the counterexample with a negative edge shows exactly where the greedy choice stops being safe.

::: history
The first minimum-spanning-tree algorithm was published in 1926 by the Czech mathematician Otakar Borůvka, who was asked to plan an efficient electricity network for southern Moravia. Vojtěch Jarník published the method now called Prim's algorithm in 1930; Joseph Kruskal published his in 1956 and Robert Prim rediscovered Jarník's in 1957 while working at Bell Labs on telephone networks, and Edsger Dijkstra found it again in 1959. Greedy algorithms became a subject in their own right in the 1970s, when Jack Edmonds connected them with a mathematical structure called a *matroid*, which explains exactly which problems a simple greedy rule can solve.
:::

## Where this leads

The failures of greedy algorithms are the starting point of [[algorithms-2/dynamic-programming]]: when the locally best choice can spoil later choices, we must consider every choice — and dynamic programming shows how to do that without exponential cost, solving coin change and the 0/1 knapsack problem exactly. Greedy algorithms remain the first idea to try in programming contests, usually after sorting the input, and proving them with exchange arguments is a core contest skill ([[olympiad-problem-solving/sorting-and-greedy]]). And for many hard problems where no fast exact method is known, a greedy algorithm is the practical way to get a good-enough answer quickly ([[algorithms-2/intractable-problems]]). University courses study greedy algorithms further, including Huffman codes for data compression ([Computer Science Atlas: greedy algorithms](/a/cs/lesson.php?c=algorithms&l=greedy-algorithms)).

::: summary
- A **greedy algorithm** makes the locally best choice at each step and never reconsiders; it is usually simple and fast (often $O(n\log n)$ after sorting).
- Greedy change is optimal for UK coins but not for every coin system: $\{1, 3, 4\}$ pays $6$ as $4 + 1 + 1$ instead of $3 + 3$.
- **Activity selection**: choosing the event that finishes earliest gives the most non-overlapping events ([[#thm-activity]]); shortest-first and earliest-start do not.
- **Minimum spanning trees**: Kruskal (cheapest edge that makes no cycle) and Prim (cheapest edge that reaches a new vertex) are both optimal, by the **cut property** ([[#thm-cut]]).
- The **fractional knapsack** is solved greedily by value per kilogram; the **0/1 knapsack** is not.
- Refute a greedy rule with a **counterexample** (a brute-force checker helps); prove one with **greedy stays ahead** or an **exchange argument**.
:::

## Exercises

::: exercise Change for £1.87 {level=1 check="6"}
How many coins does greedy change use for 187p with UK coins (1p, 2p, 5p, 10p, 20p, 50p, £1, £2)? List them. (Enter the number of coins.)
::: solution
£1 ($87$p left), 50p ($37$p), 20p ($17$p), 10p ($7$p), 5p ($2$p), 2p ($0$). Six coins: `greedy_change(187, uk)` returns `[100, 50, 20, 10, 5, 2]`.
:::
:::

::: exercise A coin counterexample {level=1 check="12"}
A country has coins worth $1$, $6$ and $10$. Find the smallest amount for which greedy change does not use the fewest coins. (Enter the amount.)
::: solution
Greedy is fine up to $11$: for amounts below $6$ only $1$s can be used; from $6$ to $9$ greedy uses one $6$ and some $1$s, which is best; $10$ and $11$ use one $10$ (and a $1$). For $12$, greedy pays $10 + 1 + 1$ (three coins), but $6 + 6$ needs only two. Running the brute-force comparison of [[#ex-coin-hunt]] on $\{1, 6, 10\}$ also gives $12$ as the first failure.
:::
:::

::: exercise Kruskal by hand {level=1 check="11"}
A graph has vertices $P, Q, R, S, T$ and edges $P$–$Q$ ($4$), $P$–$R$ ($1$), $Q$–$R$ ($2$), $Q$–$S$ ($5$), $R$–$S$ ($8$), $R$–$T$ ($6$), $S$–$T$ ($3$). Use Kruskal's algorithm to find a minimum spanning tree, listing the edges taken and rejected. (Enter the total weight.)
::: solution
In order of weight: $P$–$R$ ($1$) take; $Q$–$R$ ($2$) take; $S$–$T$ ($3$) take; $P$–$Q$ ($4$) reject — $P$ and $Q$ are already joined through $R$; $Q$–$S$ ($5$) take — this joins $\{P, Q, R\}$ to $\{S, T\}$. Now there are $4 = V - 1$ edges and we can stop ($R$–$T$ and $R$–$S$ would both make cycles). Total $1 + 2 + 3 + 5 = 11$.
:::
:::

::: exercise Booking a tutor {level=2 check="6"}
A tutor can teach one lesson at a time. The requested lessons are $P$ 9–10, $Q$ 9–12, $R$ 10–11, $S$ 11–13, $T$ 12–14, $U$ 13–14, $V$ 14–16, $W$ 15–17, $X$ 16–17. Use [[#alg-activity]] to find the largest number of lessons she can teach, and which ones. (Enter the number of lessons.)
::: solution
Sorted by finish time: $P$ (10), $R$ (11), $Q$ (12), $S$ (13), $T$ (14), $U$ (14), $V$ (16), $W$ (17), $X$ (17). Take $P$ (free from 10); take $R$ (free from 11); $Q$ starts at 9, too early; take $S$ (free from 13); $T$ starts at 12, too early; take $U$ (free from 14); take $V$ (free from 16); $W$ starts at 15, too early; take $X$. Six lessons: $P, R, S, U, V, X$. A brute-force check of all subsets confirms that $6$ is the maximum.
:::
:::

::: exercise Prim from another start {level=2}
Run Prim's algorithm on the village network of [[#ex-kruskal]], starting from $G$. List the vertices in the order they join the tree, with the edge used, and check the total.
::: solution
From $G$: the edges leaving $\{G\}$ are $G$–$F$ ($4$) and $G$–$E$ ($6$); add $F$ by $F$–$G$ ($4$). Leaving $\{F, G\}$: $E$–$F$ ($3$), $E$–$G$ ($6$), $D$–$F$ ($9$); add $E$ by $E$–$F$ ($3$). Leaving $\{E, F, G\}$: $D$–$E$ ($5$), $C$–$E$ ($8$), $D$–$F$ ($9$); add $D$ by $D$–$E$ ($5$). Then $B$ by $B$–$D$ ($2$); then $C$ by $B$–$C$ ($4$) (cheaper than $C$–$D$, $7$); then $A$ by $A$–$C$ ($3$). Order: $G, F, E, D, B, C, A$, with total $4 + 3 + 5 + 2 + 4 + 3 = 21$ — the same six edges as Kruskal's algorithm. (When all edge weights are different, the minimum spanning tree is unique; here two pairs of weights are equal, but the tree still happens to be unique.)
:::
:::

::: exercise Waiting at the printer {level=3 check="14"}
Four print jobs arrive at once, needing $3$, $8$, $1$ and $5$ minutes. The printer does one job at a time. Each job's **waiting time** is the time before it starts. In which order should the jobs be printed to make the total waiting time as small as possible? Prove that your rule is always optimal, and give the smallest total waiting time here. (Enter the total in minutes.)
::: hint
Compare two jobs printed one after the other. What happens to the total if you swap them?
:::
::: solution
Rule: **shortest job first**. Order $1, 3, 5, 8$: the waiting times are $0$, $1$, $1 + 3 = 4$ and $1 + 3 + 5 = 9$, total $14$.

*Exchange argument.* Take any order in which some job of length $a$ is printed immediately before a shorter job of length $b < a$. Swap them. Jobs before the pair and after the pair wait exactly as long as before (the pair takes $a + b$ minutes either way). Inside the pair, the second job used to wait an extra $a$ minutes; after the swap it waits an extra $b$ minutes. So the total waiting time falls by $a - b > 0$. Hence an order with any longer job immediately before a shorter one is not optimal, and the only orders left — sorted from shortest to longest — are optimal.
:::
:::

::: exercise The 0/1 knapsack, properly {level=3 check="40"}
For the hiker's items in this chapter (tent $6$ kg value $30$, stove $5$ kg value $20$, camera $5$ kg value $20$; capacity $10$ kg), find the best total value when items must be taken whole, by checking every subset. Then give a second set of items for which the rule "most valuable item first" also fails. (Enter the best total value for the hiker.)
::: solution
The subsets that fit are: nothing ($0$), tent ($30$), stove ($20$), camera ($20$), stove + camera ($10$ kg, $40$). The tent with anything else weighs $11$ kg, too much. The best is $40$: stove and camera.

"Most valuable first" fails with capacity $10$ and items $X$ ($10$ kg, value $50$), $Y$ ($5$ kg, $30$), $Z$ ($5$ kg, $30$): it takes $X$ (value $50$) and nothing else fits, but $Y + Z$ gives $60$. In fact every simple greedy rule for the 0/1 knapsack has counterexamples; [[algorithms-2/dynamic-programming]] gives an exact method.
:::
:::

::: exercise Fewest overlaps? {level=2}
A student proposes this rule for booking the hall: "repeatedly take the event that clashes with the fewest remaining events, then remove everything it clashes with". Test it on the three events 9–14, 13–15 and 14–19, and on the eight hall bookings of [[#ex-hall]]. Does passing these tests prove the rule correct?
::: solution
Three events: 9–14 clashes with 13–15 only; 14–19 clashes with 13–15 only; 13–15 clashes with both. The rule takes 9–14 (one clash), removes 13–15, then takes 14–19: two events, the best possible.

Hall bookings: the clash counts are Chess 1 (Drama), Drama 3 (Chess, Choir, Coding), Choir 1 (Drama), Coding 2 (Drama, Debate), Debate 2 (Coding, Robotics), Robotics 3 (Debate, Art, Band), Art 1 (Robotics), Band 1 (Robotics). Breaking ties by time, the rule takes Chess and removes Drama. Recounting among the remaining events, Choir now has no clashes and is taken; then Coding, Art and Band have one clash each, so Coding is taken and Debate removed; then Art is taken and Robotics removed; finally Band. Five events — Chess, Choir, Coding, Art, Band — the best possible.

Passing tests does **not** prove the rule correct. In fact the rule is wrong: there are larger arrangements of events on which it chooses fewer than the maximum (try to construct one, or test it against a brute-force checker on thousands of random cases). Only a proof, like the one in [[#thm-activity]], guarantees correctness for every input; tests can only find mistakes.
:::
:::

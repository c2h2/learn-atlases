A treasure map is a grid of squares. Some squares hold coins, some hold rocks, and you must walk from the top-left square to the bottom-right one, moving only **right** or **down**, collecting the coins on the squares you pass. What is the most you can collect?

Brute force ([[olympiad-problem-solving/brute-force-and-search]]) would try every route. On a grid with $R$ rows and $C$ columns a route makes $R - 1$ moves down and $C - 1$ moves right in some order, so there are $\binom{R + C - 2}{R - 1}$ routes: $10$ on a $3 \times 4$ grid, but about $10^{58}$ on a $100 \times 100$ grid. Greedy ([[olympiad-problem-solving/sorting-and-greedy]]) — "step towards the richer neighbour" — is fast but easily led into a dead end.

Here is the observation that solves it. However you reach a square, the coins you can still collect *from there on* do not depend on how you got there. So for each square we only need to remember **one number**: the most coins with which we can arrive at it. And that number is easy to compute from the same numbers for the square above and the square to the left, because those are the only ways in. Filling in one number per square, row by row, solves the whole problem in $R \times C$ steps.

That is **dynamic programming** (DP): describe the problem by a family of smaller problems, each summed up by one stored value, and compute each value once from values already computed. You met the idea in [[algorithms-2/dynamic-programming]] with Fibonacci numbers, coin change, knapsacks and the longest common subsequence. This chapter is about the skill contests really test: *designing* a DP for a problem you have never seen — choosing what the stored values mean, how they depend on each other, and checking before you code that the table fits in time and memory.

## Designing a dynamic programme {#sec-design}

::: definition State, transition and base case {#def-dp}
A **dynamic programming solution** consists of

1. a set of **states**, each a small tuple of parameters (such as a square $(r, c)$, or "the first $i$ items with capacity $w$"), and for each state a **value** $f(\text{state})$ with a precise meaning in words;
2. a **transition** (recurrence) that computes $f$ of a state from $f$ of "smaller" states;
3. **base cases**: states whose values are known directly; and
4. the **answer**: the state (or the best over several states) that solves the original problem.

The states must be ordered so that every state depends only on states computed before it.
:::

The meaning "in words" is the most important part, and the one beginners skip. "best[r][c] = the most coins we can be holding on arrival at square $(r, c)$, having collected the coin on it" is a definition you can check a transition against; "best[r][c] = the best at $(r, c)$" is not.

::: theorem Cost of a dynamic programme {#thm-dp-cost}
If a DP has $S$ states and computing each state's value from earlier ones takes $O(t)$ time, the total running time is $O(S \cdot t)$, and storing every value takes $O(S)$ memory.
:::

::: proof
Each state is computed exactly once, at a cost of $O(t)$, and looking up an earlier, stored value takes $O(1)$. The table holds one value per state.
:::

[[#thm-dp-cost]] is what lets you check a design against the limits *before* coding, using [[olympiad-problem-solving/reading-problems-and-limits#thm-rule]]. A design with $5000^2 = 2.5 \times 10^7$ states and $O(1)$ transitions is borderline in Python; one with $2.5 \times 10^7$ states and $O(n)$ transitions is hopeless, and you should look for a smaller state or a faster transition.

::: algorithm Designing a DP {#alg-design}
1. **Solve small cases by brute force**, and look at what a solution "remembers" as it goes. What do you need to know about the past to make the future choices correctly?
2. **Define the state and its value in words**, as small as possible.
3. **Write the transition**: consider the *last* choice made (the last move, the last item, the last merge) and take the best (or the sum) over its possibilities.
4. **Fix the base cases and the order** of computation, so that every state's dependencies come first.
5. **Check the cost** with [[#thm-dp-cost]]: states × transition time, and memory.
6. **Code it iteratively** (loops over a table), and test against the brute-force solution on small random inputs.
:::

Step 6 says *iteratively*. Writing the recurrence as a recursive function with memoisation (`functools.lru_cache`) is quicker to get right, and fine for small inputs, but in Python it is slower than loops and runs into the recursion limit of about $1000$ calls ([[olympiad-problem-solving/brute-force-and-search]]). Contest solutions usually fill a table with loops.

## Paths on grids {#sec-grids}

::: example The treasure map {#ex-treasure}
In the grid below, digits are coins, `.` is an empty square and `#` is a rock that cannot be entered. Moving only right or down from the top-left to the bottom-right corner, what is the largest number of coins you can collect?

```text
3.1.2
#2..1
1.#3.
2..1.
```
::: solution
*State:* a square $(r, c)$. *Value:* $\mathit{best}[r][c]$ = the most coins on arrival at $(r, c)$, including its own coins, or $-\infty$ if it cannot be reached. *Transition:* the last move into $(r, c)$ came from above or from the left, so

$$
\mathit{best}[r][c] = \mathit{coins}(r, c) + \max\bigl(\mathit{best}[r-1][c],\ \mathit{best}[r][c-1]\bigr),
$$

where a square outside the grid counts as $-\infty$. *Base case:* $\mathit{best}[0][0]$ = the coins on the start square. *Order:* row by row, left to right, so both dependencies are ready. *Answer:* $\mathit{best}[R-1][C-1]$.

```python
grid = ["3.1.2",
        "#2..1",
        "1.#3.",
        "2..1."]
R, C = len(grid), len(grid[0])
NEG = float("-inf")                    # marks "cannot be reached"
best = [[NEG] * C for _ in range(R)]   # best[r][c] = most coins on arrival at (r, c)
for r in range(R):
    for c in range(C):
        if grid[r][c] == "#":
            continue                   # a rock: stays unreachable
        here = int(grid[r][c]) if grid[r][c].isdigit() else 0
        if r == 0 and c == 0:
            best[r][c] = here          # base case: the start square
            continue
        from_above = best[r - 1][c] if r > 0 else NEG
        from_left = best[r][c - 1] if c > 0 else NEG
        best[r][c] = max(from_above, from_left) + here
print(best[R - 1][C - 1])
for row in best:
    print(" ".join("  -" if v == NEG else f"{v:3}" for v in row))
```

Output:

```text
9
  3   3   4   4   6
  -   5   5   5   7
  -   5   -   8   8
  -   5   5   9   9
```

The best route collects $9$ coins: start on the $3$, step right and then down to the $2$ in row $1$ (total $5$), go along row $1$ to column $3$, down to the $3$ (total $8$), down to the $1$ (total $9$) and right to the corner. A recursive search over all routes gives $9$ too. The rock squares stay at $-\infty$ ("-" in the printout), and adding coins to $-\infty$ keeps it $-\infty$, so unreachable squares never pass on a value. The table has $R \times C$ states with $O(1)$ transitions: a $1000 \times 1000$ map takes $10^6$ steps.
:::
:::

Counting routes uses the same states with a *sum* instead of a maximum. Counts grow exponentially, so contest problems usually ask for the count **modulo** a prime such as $10^9 + 7$; the reasons, and the rules for reducing at every step, are in [[olympiad-problem-solving/number-theory-for-contests]].

::: example Counting routes {#ex-routes}
Count the right/down routes across a grid with rocks, modulo $10^9 + 7$. Test it on a $3 \times 4$ grid without rocks, the same grid with a rock in row $1$, column $1$, and a $1000 \times 1000$ grid without rocks.
::: solution
*Value:* $\mathit{ways}[r][c]$ = the number of routes from the start to $(r, c)$ (modulo $10^9 + 7$). A route to $(r, c)$ ends with a move from above or from the left, and these two sets of routes do not overlap, so $\mathit{ways}[r][c] = \mathit{ways}[r-1][c] + \mathit{ways}[r][c-1]$, with $0$ on rocks and $1$ at the start (the route of no moves).

```python
MOD = 10**9 + 7

def count_routes(grid):
    R, C = len(grid), len(grid[0])
    ways = [[0] * C for _ in range(R)]   # ways[r][c] = routes from (0,0) to (r,c)
    for r in range(R):
        for c in range(C):
            if grid[r][c] == "#":
                ways[r][c] = 0           # nobody can stand on a rock
            elif r == 0 and c == 0:
                ways[r][c] = 1           # base case: the empty route
            else:
                above = ways[r - 1][c] if r > 0 else 0
                left = ways[r][c - 1] if c > 0 else 0
                ways[r][c] = (above + left) % MOD
    return ways[R - 1][C - 1]

print(count_routes(["....", "....", "...."]))
print(count_routes(["....", ".#..", "...."]))
print(count_routes(["." * 1000] * 1000))
```

Output:

```text
10
4
965601742
```

Without rocks, the count is $\binom{R+C-2}{R-1}$: $\binom{5}{2} = 10$ for $3 \times 4$, and $\binom{1998}{999} \bmod (10^9 + 7) = 965601742$ for $1000 \times 1000$, both confirmed with `math.comb`. With the rock, the $2 \times 3 = 6$ routes through it are lost: $10 - 6 = 4$. The $1000 \times 1000$ case took $0.3$ seconds.
:::
:::

::: widget pascal
rows: 10
mod: 2
caption: Pascal's triangle is the route-counting table of a rock-free grid turned on its corner: the apex is the start square, and the entry $k$ places along row $n$ counts the routes to the square $k$ steps down and $n - k$ steps right. Hover over an entry to see its two parents above it — they are the squares "above" and "to the left", and the entry is their sum, exactly the transition of [[#ex-routes]]. The colours show which counts are odd and even.
:::

## Knapsack variants {#sec-knapsack}

In knapsack problems we choose items, each with a **weight** (or cost) and a **value**, subject to a limit on total weight. The state is usually "the items considered so far, and the weight used" — and in contests the first part is dropped by updating a single one-dimensional table in a careful order.

::: example A 0/1 knapsack in one row {#ex-knapsack}
A hiking team can carry $W$ kg of equipment. Items weigh $3, 4, 2, 5$ kg and are worth $30, 50, 15, 60$ points; each item can be taken at most once. Find the most points for $W = 7$, $9$ and $14$.
::: solution
*Two-dimensional design:* $f[i][w]$ = the most value using only the first $i$ items with total weight at most $w$. Item $i$ is either left out, giving $f[i-1][w]$, or taken, giving $f[i-1][w - w_i] + v_i$. Row $i$ depends only on row $i - 1$, so we can keep a single row `best` and update it in place — provided that when we compute `best[w]`, the entry `best[w - weight]` still holds the *old* row's value. Since $w - w_i < w$, we must go through the capacities **from high to low**.

```python
def knapsack(items, capacity):
    """items: (weight, value) pairs, each used at most once."""
    best = [0] * (capacity + 1)        # best[w] = most value with total weight <= w
    for weight, value in items:
        for w in range(capacity, weight - 1, -1):    # downwards: each item once
            best[w] = max(best[w], best[w - weight] + value)
    return best[capacity]

items = [(3, 30), (4, 50), (2, 15), (5, 60)]    # (kg, points)
print(knapsack(items, 7), knapsack(items, 9), knapsack(items, 14))
```

Output:

```text
80 110 155
```

For $7$ kg the best is $3 + 4$ kg ($80$ points), beating $2 + 5$ kg ($75$); for $9$ kg it is $4 + 5$ kg ($110$); with $14$ kg everything fits ($155$). All three agree with trying all $16$ subsets. Time $O(nW)$, memory $O(W)$ — for $n = 100$ items and $W = 10^5$, $10^7$ steps.
:::
:::

::: warning The direction of the inner loop
In the one-row knapsack, looping over the capacities **upwards** (`for w in range(weight, capacity + 1)`) is a different algorithm: when `best[w]` is computed, `best[w - weight]` may already include the current item, so the item can be taken again and again. That is correct for the **unbounded** knapsack, where each item may be used any number of times, and wrong for the 0/1 knapsack. With the items above and $W = 8$, the upward loop answers $100$ (two 4 kg items) instead of $90$ ([[#ex-knap-bug]]). Whenever you squeeze a DP table into fewer rows, check which values each update reads — old or new.
:::

When each item may be used any number of times, the state needs only the amount. This is the coin problem that defeated greedy in [[olympiad-problem-solving/brute-force-and-search]].

::: example Fewest coins {#ex-min-coins}
With coins of $1$, $3$ and $4$ pence (any number of each), find the fewest coins for every amount from $1$ to $12$. Then, with coins of $5$ and $7$ only, find the fewest coins for $23$ and $24$, printing $-1$ if an amount cannot be paid.
::: solution
*Value:* $\mathit{fewest}[a]$ = the fewest coins that make exactly $a$, or $\infty$. The last coin used is some $c \le a$, and the rest makes $a - c$, so $\mathit{fewest}[a] = 1 + \min_{c \le a} \mathit{fewest}[a - c]$, with $\mathit{fewest}[0] = 0$.

```python
def min_coins(coins, amount):
    INF = float("inf")
    fewest = [0] + [INF] * amount      # fewest[a] = fewest coins that make a
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and fewest[a - c] + 1 < fewest[a]:
                fewest[a] = fewest[a - c] + 1
    return fewest[amount] if fewest[amount] < INF else -1

print([min_coins([1, 3, 4], a) for a in range(1, 13)])
print(min_coins([5, 7], 23), min_coins([5, 7], 24))
```

Output:

```text
[1, 2, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3]
-1 4
```

For $6$ the table gives $2$ ($3 + 3$), where greedy took three coins. $23$ cannot be made from $5$s and $7$s ($23 - 7b$ is $23, 16, 9, 2$ for $b = 0, \dots, 3$, none a multiple of $5$), while $24 = 5 + 5 + 7 + 7$. Time $O(A \cdot k)$ for amount $A$ and $k$ coin types.
:::
:::

::: widget graph
nodes: 0@0,0; 1@1,1; 2@2,0; 3@3,1; 4@4,0; 5@5,1; 6@6,0
edges: 0>1:1; 0>3:1; 0>4:1; 1>2:1; 1>4:1; 1>5:1; 2>3:1; 2>5:1; 2>6:1; 3>4:1; 3>6:1; 4>5:1; 5>6:1
algorithm: dijkstra
start: 0
caption: The states of the coin DP for coins $1, 3, 4$ as a graph: an arrow from amount $a$ to $a + c$ for each coin $c$, each costing one coin. Every DP is a walk through a graph like this one — states are vertices, transitions are arrows, and because amounts only increase there are no cycles. Step through: the distance Dijkstra settles at each vertex is $\mathit{fewest}[a]$, and the distance $2$ at vertex $6$ is the route $0 \to 3 \to 6$ that greedy missed. The DP finds the same numbers more cheaply, by visiting the vertices in increasing order.
:::

## Subsequences {#sec-subsequences}

A **subsequence** of a list keeps some of its items in their original order (not necessarily next to each other). Many contest problems ask for the best subsequence, and the natural state is "the best subsequence that *ends* at item $i$".

::: example Longest increasing subsequence {#ex-lis}
Plants stand in a row with heights $5, 2, 8, 6, 3, 6, 9, 7$. Choose as many plants as possible, keeping their order, so that each chosen plant is strictly taller than the one before. How many can you choose?
::: solution
*Value:* $\mathit{len}[i]$ = the length of the longest increasing subsequence that ends with item $i$. Its previous item, if any, is some $a_j$ with $j < i$ and $a_j < a_i$:

$$
\mathit{len}[i] = 1 + \max\{\mathit{len}[j] : j < i,\ a_j < a_i\} \quad (\text{or } 1 \text{ if there is no such } j).
$$

The answer is the largest $\mathit{len}[i]$, since the subsequence may end anywhere.

```python
def lis_quadratic(a):
    n = len(a)
    length = [1] * n           # length[i] = longest increasing run of picks ending at a[i]
    for i in range(n):
        for j in range(i):
            if a[j] < a[i] and length[j] + 1 > length[i]:
                length[i] = length[j] + 1
    return max(length), length

heights = [5, 2, 8, 6, 3, 6, 9, 7]
print(lis_quadratic(heights))
```

Output:

```text
(4, [1, 1, 2, 2, 2, 3, 4, 4])
```

Four plants: for example $2, 3, 6, 9$ or $2, 3, 6, 7$. The design has $n$ states with $O(n)$ transitions, so it is $O(n^2)$: fine for $n \le 5000$, too slow for $n = 2 \times 10^5$.
:::
:::

For large $n$ there is a beautiful $O(n \log n)$ method, which changes the state. Instead of "the best ending at item $i$", keep, for each length $k$, the **smallest possible last item** of an increasing subsequence of length $k$ found so far; call it $\mathit{tails}[k]$.

::: theorem Tails are increasing {#thm-tails}
At every stage, $\mathit{tails}[1] < \mathit{tails}[2] < \dots < \mathit{tails}[L]$, where $L$ is the length of the longest increasing subsequence so far. So a new item $x$ either extends the longest one (if $x > \mathit{tails}[L]$) or improves exactly one entry: the first that is $\ge x$, which binary search finds.
:::

::: proof
An increasing subsequence of length $k + 1$ ending at $\mathit{tails}[k+1]$ contains, in its first $k$ items, an increasing subsequence of length $k$ whose last item is smaller than $\mathit{tails}[k+1]$. So the smallest possible last item of length $k$ is smaller: $\mathit{tails}[k] < \mathit{tails}[k+1]$. When $x$ arrives, it can end a length-$(k+1)$ subsequence exactly when some length-$k$ one ends below $x$, that is when $\mathit{tails}[k] < x$. Let $k + 1$ be the first position with $\mathit{tails}[k+1] \ge x$. Then $x$ can end a subsequence of length $k + 1$ (because $\mathit{tails}[k] < x$) and improves that entry (because $x \le \mathit{tails}[k+1]$), while it cannot end anything longer, since $\mathit{tails}[k+1] \ge x$. Entries before position $k+1$ are already smaller than $x$, so they are unchanged.
:::

```python
from bisect import bisect_left

def lis_fast(a):
    tails = []     # tails[k] = smallest possible last item of an increasing pick of length k+1
    for x in a:
        k = bisect_left(tails, x)      # first tail >= x
        if k == len(tails):
            tails.append(x)            # x extends the longest pick so far
        else:
            tails[k] = x               # x is a smaller ending for length k+1
        print(x, tails)
    return len(tails)

print(lis_fast([5, 2, 8, 6, 3, 6, 9, 7]))
```

Output:

```text
5 [5]
2 [2]
8 [2, 8]
6 [2, 6]
3 [2, 3]
6 [2, 3, 6]
9 [2, 3, 6, 9]
7 [2, 3, 6, 7]
4
```

The list `tails` is not itself a subsequence of the input (at the end it happens to be one, but in general it mixes items from different subsequences); only its *length* is the answer. `bisect_left` makes the subsequence *strictly* increasing; `bisect_right` would allow equal neighbours. We stress-tested `lis_fast` against `lis_quadratic` on $3000$ random lists.

The longest common subsequence of two strings, from [[algorithms-2/dynamic-programming]], is the two-list version: its state is a pair of prefixes $(i, j)$, so $O(nm)$ states with $O(1)$ transitions.

::: quiz
A problem gives two strings of length up to $5000$ and asks for their longest common subsequence, in Python with 256 MB. What is the main risk with the textbook DP?
- [ ] The time: $O(nm)$ is exponential
- [x] The memory: a full table has $2.5 \times 10^7$ entries, which as Python lists is several hundred megabytes
- [ ] Nothing: the textbook DP is always fine
::: solution
$5000 \times 5000 = 2.5 \times 10^7$ entries take at least $200$ MB as Python list references (and more if the numbers are distinct objects). Row $i$ depends only on row $i - 1$, so keeping two rows of $5001$ entries solves the memory problem — if only the length is needed. The time, $2.5 \times 10^7$ simple steps, is also heavy for Python (a few seconds), so this is a problem where C++ ([[olympiad-problem-solving/from-python-to-cpp]]) is the safer choice.
:::
:::

## Interval DP {#sec-interval}

Some problems work on a row of items that are combined step by step: merging neighbouring piles, multiplying a chain of matrices, removing letters from the ends of a string. The natural state is an **interval** $[i, j]$ of the row, and the transition considers where the interval is split — by the last operation, or by what happens to its two ends.

::: example Merging piles {#ex-piles}
A row of sand piles has weights $4, 1, 3, 2, 5$. Two *neighbouring* piles can be merged into one, at a cost equal to the weight of the new pile. Merging continues until one pile is left. What is the smallest total cost?
::: solution
*State:* an interval $i..j$ of the original piles. *Value:* $\mathit{cost}[i][j]$ = the cheapest way to merge piles $i..j$ into one pile. *Transition:* the **last** merge joins a pile made from $i..k$ with a pile made from $k+1..j$, for some $k$ with $i \le k < j$; it costs the total weight of $i..j$, whatever $k$ is. So

$$
\mathit{cost}[i][j] = \min_{i \le k < j} \bigl(\mathit{cost}[i][k] + \mathit{cost}[k+1][j]\bigr) + (a_i + \dots + a_j),
$$

with $\mathit{cost}[i][i] = 0$. Both sub-intervals are *shorter*, so we compute the intervals in order of length. The weight of an interval comes from prefix sums ([[olympiad-problem-solving/prefix-sums-and-two-pointers]]) in $O(1)$.

```python
def merge_cost(piles):
    n = len(piles)
    P = [0] * (n + 1)                      # prefix sums: weight of piles[i..j] in O(1)
    for i, x in enumerate(piles):
        P[i + 1] = P[i] + x
    INF = float("inf")
    cost = [[0] * n for _ in range(n)]     # cost[i][j] = cheapest way to merge piles i..j
    for length in range(2, n + 1):         # shorter intervals first
        for i in range(n - length + 1):
            j = i + length - 1
            best = INF
            for k in range(i, j):          # the last merge joins i..k and k+1..j
                best = min(best, cost[i][k] + cost[k + 1][j])
            cost[i][j] = best + P[j + 1] - P[i]
    return cost[0][n - 1]

print(merge_cost([4, 1, 3, 2]), merge_cost([4, 1, 3, 2, 5]), merge_cost([1, 1, 1, 1]))
```

Output:

```text
20 34 8
```

For $4, 1, 3, 2$: merge $4 + 1$ (cost $5$), merge $3 + 2$ (cost $5$), then $5 + 5$ (cost $10$): $20$ in total. For four piles of $1$, pairing them up costs $2 + 2 + 4 = 8$, while merging them one at a time from the left would cost $2 + 3 + 4 = 9$. A brute-force search over every merge order agreed on $500$ random rows. There are $O(n^2)$ intervals and $O(n)$ split points each, so the DP is $O(n^3)$: fine for $n \le 200$ or so in Python, and $n \le 500$ in C++.
:::
:::

Notice that a greedy rule — "always merge the lightest neighbouring pair" — is tempting here, and it is wrong. On $4, 1, 3, 2, 5$ it merges $1 + 3$, then $4 + 2$, then $4 + 6$, then $10 + 5$, for a total of $4 + 6 + 10 + 15 = 35$, one more than the optimum $34$. The DP needs no such luck.

::: history Richard Bellman and the name "dynamic programming"
Richard Bellman developed dynamic programming in the early 1950s at the RAND Corporation, as a method for problems in which decisions are made in stages, and set it out in his book *Dynamic Programming* in 1957. In his autobiography he explained the name: "programming" meant planning (as in a programme of events, or "linear programming"), and he chose "dynamic" because it suggested change over time — and, he wrote, because it was a word that nobody could object to, at a time when mathematical research was not popular with some of the people who funded it. The name has nothing to do with writing computer programs, which is why it confuses so many students.
:::

## Where this leads {#sec-next}

Dynamic programming is the largest topic in olympiad training, and this chapter is only the start. Bitmask DP combines the subsets of [[olympiad-problem-solving/brute-force-and-search#ex-teams-fast]] with DP, solving the shopping-trip problem for $n \le 18$ in $O(2^n n^2)$ instead of $O(n!)$. DP on trees uses the depth-first search of [[olympiad-problem-solving/graph-problems]]. Counting problems combine DP with the modular arithmetic of [[olympiad-problem-solving/number-theory-for-contests]]. When a Python DP is too slow by a constant factor, the C++ of [[olympiad-problem-solving/from-python-to-cpp]] is usually enough.

::: summary
- A DP is defined by states, each with a value whose meaning you can state in words, a transition from smaller states, base cases and an answer.
- Find the transition by asking about the *last* choice: the last move, the last item, the last merge.
- Cost: states × transition time; memory: one value per state. Check both against the limits before coding.
- Grid paths: $\mathit{best}[r][c]$ from above and left; counting paths gives Pascal's triangle and needs a modulus.
- 0/1 knapsack in one row loops over capacities downwards; the upward loop is the unbounded knapsack.
- Subsequences: "best ending at item $i$" gives $O(n^2)$; the tails array with binary search gives $O(n \log n)$ for the longest increasing subsequence.
- Interval DP computes intervals in order of length and splits each at its last operation: $O(n^3)$.
- Keep only the rows you need when memory is tight, and test against brute force.
:::

## Exercises

::: exercise Routes on a small grid {level=1 check="10"}
How many right/down routes cross a grid of $3$ rows and $4$ columns of squares, from the top-left square to the bottom-right one? Fill in the table of $\mathit{ways}$ by hand. (Enter the number of routes.)
::: solution
The first row and column are all $1$ (only one way to go straight). Each other entry is the sum of the one above and the one to the left:

| | | | |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 1 | 2 | 3 | 4 |
| 1 | 3 | 6 | 10 |

There are $10 = \binom{5}{2}$ routes: each is an arrangement of $2$ downs and $3$ rights.
:::
:::

::: exercise Fewest coins by hand {level=1 check="3"}
Using the table of [[#ex-min-coins]] for coins $1, 3, 4$, how many coins are needed for $10$p, and which coins? (Enter the number of coins.)
::: solution
$\mathit{fewest}[10] = 1 + \min(\mathit{fewest}[9], \mathit{fewest}[7], \mathit{fewest}[6]) = 1 + \min(3, 2, 2) = 3$. Going back through the choices: $10 = 3 + 7$ and $7 = 3 + 4$, so the coins are $4 + 3 + 3$. Greedy would take $4 + 4 + 1 + 1$, four coins.
:::
:::

::: exercise Increasing plants {level=1 check="5"}
Find the length of the longest strictly increasing subsequence of $3, 10, 2, 1, 20, 4, 6, 7, 5, 8$, by hand with the tails method. (Enter the length.)
::: solution
The tails list develops as $[3]$, $[3, 10]$, $[2, 10]$, $[1, 10]$, $[1, 10, 20]$, $[1, 4, 20]$, $[1, 4, 6]$, $[1, 4, 6, 7]$, $[1, 4, 5, 7]$, $[1, 4, 5, 7, 8]$. Its final length is $5$: for example $3, 4, 6, 7, 8$.
:::
:::

::: exercise Find the bug {#ex-knap-bug level=2 check="90"}
A student writes the 0/1 knapsack of [[#ex-knapsack]] with the inner loop `for w in range(weight, capacity + 1):`. With the same four items and capacity $8$, the program prints $100$. What went wrong, and what is the correct answer? (Enter the correct answer.)
::: solution
Going upwards, `best[w - weight]` has already been updated for the current item when `best[w]` reads it, so the item can be used twice: with capacity $8$ the program takes the 4 kg item (50 points) twice. Looping downwards gives the correct 0/1 answer, $90$: the 3 kg and 5 kg items ($30 + 60$). Other choices are worse: $4 + 3$ kg gives $80$, $4 + 2$ kg gives $65$, $5 + 2$ kg gives $75$, and $3 + 4 + \dots$ cannot add anything heavier than $1$ kg.
:::
:::

::: exercise Climbing stairs {level=2 check="274"}
You climb a staircase of $10$ steps, taking $1$, $2$ or $3$ steps at a time. How many different sequences of moves reach the top? Define the state, write the transition and compute the answer. (Enter the number of sequences.)
::: solution
$f[i]$ = the number of ways to reach step $i$. The last move was $1$, $2$ or $3$ steps, so $f[i] = f[i-1] + f[i-2] + f[i-3]$ (terms with a negative index are $0$), and $f[0] = 1$ (the empty sequence).

```python
f = [1] + [0] * 10
for i in range(1, 11):
    f[i] = sum(f[i - s] for s in (1, 2, 3) if i - s >= 0)
print(f)
```

```text
[1, 1, 2, 4, 7, 13, 24, 44, 81, 149, 274]
```

There are $274$ ways. Here the *order* of moves matters ($1 + 2$ and $2 + 1$ are different), so the loop over amounts is outside and the loop over step sizes inside — the reverse of counting coin *combinations*, where the coin loop must be outside.
:::
:::

::: exercise Is it fast enough? {level=2}
For each design, count the states and the transition cost, and decide whether it fits $1$ second in Python. (a) LIS by [[#ex-lis]] with $n = 10^5$. (b) A knapsack with $n = 200$ items and $W = 5 \times 10^4$. (c) Merging piles with $n = 400$.
::: solution
(a) $10^5$ states, $O(n)$ transitions: $\frac{n^2}{2} = 5 \times 10^9$ steps — far too slow; use the tails method, $O(n \log n) \approx 1.7 \times 10^6$. (b) $nW = 10^7$ state updates of $O(1)$: about a second in Python, borderline; in C++ comfortable. (c) About $\frac{n^3}{6} \approx 1.1 \times 10^7$ split points: borderline in Python, a few hundredths of a second in C++.
:::
:::

::: exercise Making a palindrome {level=3 check="4"}
What is the smallest number of letters that must be inserted (anywhere) into `contest` to make it a palindrome? Design an interval DP and implement it. (Enter the number.)
::: hint
Look at the two end letters of the interval $s[i..j]$. If they are equal, they can be the outer pair of the palindrome. If not, one of them must be matched by an inserted letter.
:::
::: solution
$f[i][j]$ = the fewest insertions that make $s[i..j]$ a palindrome. If $s_i = s_j$, then $f[i][j] = f[i+1][j-1]$. Otherwise we insert a copy of one end letter at the other end, and solve the rest: $f[i][j] = 1 + \min(f[i+1][j], f[i][j-1])$. Intervals of length $0$ or $1$ need nothing.

```python
def min_insertions(s):
    n = len(s)
    f = [[0] * n for _ in range(n)]    # f[i][j] = insertions to make s[i..j] a palindrome
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            if s[i] == s[j]:
                f[i][j] = f[i + 1][j - 1] if length > 2 else 0
            else:
                f[i][j] = 1 + min(f[i + 1][j], f[i][j - 1])
    return f[0][n - 1] if n else 0

print(min_insertions("contest"), min_insertions("racecar"), min_insertions("abca"))
```

```text
4 0 1
```

`contest` needs $4$ insertions; one result is `contsestnoc`, which reads the same backwards and contains `c o n t _ e s t` in order. Another way to see the number: the answer is $n$ minus the length of the longest palindromic subsequence. In `contest` only the letter `t` appears twice, so the longest palindromic subsequence has length $3$ (such as `tet`), and $7 - 3 = 4$. The DP has $O(n^2)$ states and $O(1)$ transitions.
:::
:::

::: exercise Splitting into equal halves {level=3 check="124"}
In how many ways can you choose a subset of the numbers $1, 2, \dots, 12$ whose sum is $39$ (half of their total, $78$)? Use a counting knapsack. (Enter the number of subsets.)
::: solution
$\mathit{ways}[s]$ = the number of subsets of the numbers considered so far with sum $s$. Adding a number $x$ either leaves it out or puts it in, so `ways[s] += ways[s - x]`, looping $s$ downwards so that each number is used at most once.

```python
def count_subsets(items, target):
    ways = [1] + [0] * target          # ways[s] = subsets of the items so far with sum s
    for x in items:
        for s in range(target, x - 1, -1):     # downwards: each item at most once
            ways[s] += ways[s - x]
    return ways[target]

print(count_subsets(range(1, 13), 39))
```

```text
124
```

There are $124$ subsets; each split into two equal halves is counted twice (once for each half), so there are $62$ different splits. A brute-force check over all $2^{12} = 4096$ subsets agrees.
:::
:::

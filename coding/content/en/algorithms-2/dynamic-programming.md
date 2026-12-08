Here is the Fibonacci sequence, $0, 1, 1, 2, 3, 5, 8, 13, \dots$, in which each number is the sum of the two before it, written as a recursive Python function, with a counter for the number of calls:

```python
calls = 0

def fib(n):
    global calls
    calls += 1
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

for n in [10, 20, 30]:
    calls = 0
    print(n, fib(n), calls)
```

Output:

```text
10 55 177
20 6765 21891
30 832040 2692537
```

To compute the 30th Fibonacci number, the function calls itself more than two and a half million times. You could do it by hand in thirty additions. The trouble is visible in the first few calls: `fib(30)` calls `fib(29)` and `fib(28)`; but `fib(29)` *also* calls `fib(28)`, which is computed again from scratch; and each of those calls `fib(27)`, and so on. The same small problems are solved over and over, and the repetition doubles (roughly) with every level, so the running time grows exponentially — like $1.6^n$.

**Dynamic programming** is the cure. Its idea fits in one sentence: *solve each subproblem once, remember the answer, and look it up whenever it is needed again.* In [[algorithms-2/divide-and-conquer]] the subproblems were independent, and recursion alone was efficient. In [[algorithms-2/greedy-algorithms]] one choice was enough at each step, when it could be proved safe. Dynamic programming handles the problems in between: those where the best answer is built from best answers to smaller problems, but the smaller problems **overlap** and **no single choice** can be trusted. It turns exponential searches into polynomial-time table filling, and it solves problems the greedy method got wrong — fewest coins for any coin system, and the knapsack problem with whole items — as well as the problem of finding what two pieces of text have in common, which lies behind every "track changes" feature and every DNA comparison.

## Memoisation and tabulation

::: definition Overlapping subproblems and optimal substructure {#def-dp}
A problem has **overlapping subproblems** if a recursive solution solves the same smaller problems many times. It has **optimal substructure** if a best solution to the problem can be built from best solutions to its subproblems. **Dynamic programming** solves problems with both properties by solving each distinct subproblem once and storing its answer in a table.
:::

There are two ways to organise the table.

**Memoisation** (top-down) keeps the recursive function, but before computing anything it checks a dictionary of answers already found; after computing, it stores the answer. The word comes from *memo*, a note to yourself.

```python
memo = {}
calls = 0

def fib(n):
    global calls
    calls += 1
    if n <= 1:
        return n
    if n not in memo:                       # work it out only the first time
        memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

print(fib(30), calls)
print(fib(90))
```

Output:

```text
832040 59
2880067194370816120
```

Fifty-nine calls instead of $2\,692\,537$, and the 90th Fibonacci number — which the plain version would need about $10^{19}$ calls for — appears instantly. Each value from `fib(2)` to `fib(30)` is computed once; every other call finds its answer in `memo` straight away. (Python can do the remembering for you: put `@functools.cache` on the line before `def fib(n):`.)

**Tabulation** (bottom-up) drops the recursion altogether. It fills a table in an order in which every entry's subproblems are already filled in — for Fibonacci, from small $n$ upwards.

```python
def fib_table(n):
    f = [0] * (n + 1)
    if n >= 1:
        f[1] = 1
    for i in range(2, n + 1):               # smaller subproblems first
        f[i] = f[i - 1] + f[i - 2]
    return f[n]

print([fib_table(i) for i in range(11)])
print(fib_table(90))
```

Output:

```text
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
2880067194370816120
```

Both versions take $O(n)$ time. Memoisation is often easier to write, because it follows the recursive definition directly and only computes the subproblems that are actually needed. Tabulation avoids the overhead and the depth limit of recursion (`fib(5000)` with memoisation hits Python's recursion limit), and makes the order of work explicit, which sometimes allows memory to be saved — here only the last two values are ever needed.

::: widget plot
f: 2*((1+sqrt(5))/2)^(x+1)/sqrt(5) - 1; x
x: 0, 30
y: 0, 200
labels: \text{calls of plain recursive } \mathrm{fib}(n); \text{steps with dynamic programming}
caption: The number of calls the plain recursive `fib(n)` makes is $2F_{n+1} - 1$, which grows like $1.618^n$ (the curve, shown here by its smooth approximation), against about $n$ steps with memoisation or a table (the line). The curve leaves the picture just after $n = 10$ (at $177$ calls); at $n = 30$ it is at $2.7$ million. Exponential against linear is the difference dynamic programming makes.
:::

::: algorithm Designing a dynamic programming solution {#alg-dp-recipe}
1. **Define the subproblems.** Write down, in one precise sentence, what each table entry means: "`best[a]` is the fewest coins that make exactly $a$". This is the most important step.
2. **Write the recurrence.** Express each entry in terms of entries for smaller subproblems, by considering every possible **last choice** (the last coin used; whether the last item is taken).
3. **Give the base cases**: the smallest subproblems, answered directly.
4. **Choose an order** in which to fill the table so that every entry's subproblems come before it (or use memoisation and let the recursion find the order).
5. **Read off the answer**, and if the solution itself is wanted (not just its value), **trace back** through the table to recover the choices.
6. **Count the cost**: (number of entries) $\times$ (work per entry) for time, and the table size for memory.
:::

## Coin change, done properly

In [[algorithms-2/greedy-algorithms]] the greedy method paid $10$ with coins $\{1, 3, 4\}$ as $4 + 4 + 1 + 1$ — four coins — when three suffice. Dynamic programming finds the true minimum for any coin system.

**Subproblem.** For each amount $a$ from $0$ up to the target, let `best[a]` be the fewest coins that make exactly $a$ (or $\infty$ if $a$ cannot be made).

**Recurrence.** Think about the *last* coin in a best way to make $a$. If it is a coin $c$, the rest is a best way to make $a - c$ (optimal substructure: if the rest could be made with fewer coins, so could $a$). We do not know which coin is last, so we try them all:

$$
\texttt{best}[a] = 1 + \min_{c \,\in\, \text{coins},\ c \le a} \texttt{best}[a - c], \qquad \texttt{best}[0] = 0.
$$ {#eq-coins}

::: theorem The coin-change recurrence is correct {#thm-coins}
For every amount $a \ge 0$, the value `best[a]` computed by [[#eq-coins]] (in increasing order of $a$, with $\min$ of nothing taken as $\infty$) is the fewest coins that make exactly $a$, or $\infty$ if $a$ cannot be made.
:::

::: proof
By strong induction on $a$. For $a = 0$, no coins are needed, and `best[0]` $= 0$. Let $a \ge 1$ and suppose `best` is correct for every smaller amount.

*No more than the optimum.* If $a$ can be made, take a way with the fewest coins, $k$ of them, and let $c$ be any one of its coins. The other $k - 1$ coins make $a - c$, so the fewest coins for $a - c$ is at most $k - 1$, and by the induction hypothesis `best[a - c]` $\le k - 1$. The recurrence tries $c$, so `best[a]` $\le 1 + (k - 1) = k$.

*No less than the optimum.* The recurrence's value comes from some coin $c$ and equals $1 + $ `best[a - c]`; by the induction hypothesis there really is a way to make $a - c$ with that many coins, and adding $c$ makes $a$. So `best[a]` is the size of an actual way to make $a$, and cannot be less than the fewest.

Both together give equality. (If no coin $c \le a$ leaves a makeable remainder, every term is $\infty$ and so is `best[a]`, correctly.)
:::

This proof has the same shape for every dynamic programming algorithm: the recurrence considers *every* possible last choice, so it cannot miss the best one (optimal substructure guarantees that the rest of a best solution is a best solution of the subproblem), and every value it produces belongs to a real solution.

::: example Fewest coins with $\{1, 3, 4\}$ {#ex-coins}
Fill the table `best[0..10]` for coins $\{1, 3, 4\}$, and find which coins make $10$.
::: solution
```python
def min_coins(amount, coins):
    INF = float("inf")
    best = [0] + [INF] * amount        # best[a] = fewest coins that make exactly a
    last = [0] * (amount + 1)          # last[a] = a coin used in a best way to make a
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and best[a - c] + 1 < best[a]:
                best[a] = best[a - c] + 1
                last[a] = c
    print("best:", best)
    used = []
    while amount > 0:                  # walk back through the table
        used.append(last[amount])
        amount -= last[amount]
    return used

print(min_coins(10, [1, 3, 4]))
```

Output:

```text
best: [0, 1, 2, 1, 1, 2, 2, 2, 2, 3, 3]
[3, 3, 4]
```

| $a$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `best[a]` | 0 | 1 | 2 | 1 | 1 | 2 | 2 | 2 | 2 | 3 | 3 |

A few entries worked by hand with [[#eq-coins]]: `best[6]` $= 1 + \min(\texttt{best}[5], \texttt{best}[3], \texttt{best}[2]) = 1 + \min(2, 1, 2) = 2$, from $3 + 3$. `best[10]` $= 1 + \min(\texttt{best}[9], \texttt{best}[7], \texttt{best}[6]) = 1 + \min(3, 2, 2) = 3$.

To recover the coins, `last[a]` remembers which coin achieved the minimum. `last[10]` is $3$ (the first coin to reach $1 + 2 = 3$), leaving $7$; `last[7]` is $3$, leaving $4$; `last[4]` is $4$, leaving $0$. So $10 = 3 + 3 + 4$, three coins. The table has $A + 1$ entries for a target $A$, each trying $k$ coins: $O(kA)$ time and $O(A)$ memory.
:::
:::

Notice how the table answers the question the greedy method got wrong. Greedy commits to the largest coin; the recurrence *tries every coin as the last one* and keeps the best. Dynamic programming is, in a sense, a brute-force search over all choices — made efficient because the consequences of each choice (`best[a - c]`) have already been worked out once and stored.

::: quiz
With coins $\{1, 3, 4\}$ and the table above, what is `best[8]`, and which coins make it?
- [ ] $3$: $4 + 3 + 1$
- [x] $2$: $4 + 4$
- [ ] $4$: $3 + 3 + 1 + 1$
- [ ] $1$: there is an $8$ coin
::: solution
`best[8]` $= 1 + \min(\texttt{best}[7], \texttt{best}[5], \texttt{best}[4]) = 1 + \min(2, 2, 1) = 2$, using a $4$ and then the best way to make $4$, which is a single $4$. Greedy happens to get this one right too.
:::
:::

## The 0/1 knapsack problem

The hiker of the last chapter can carry $10$ kg, and each item is taken whole or not at all. Greedy by value per kilogram took the tent and got $30$; the best is $40$. Here is how dynamic programming finds it, for any items.

The subproblems need **two** numbers now. Take the items in a fixed order and let

$$
\texttt{best}[i][w] = \text{the greatest total value using only the first } i \text{ items, with total weight at most } w.
$$

**Recurrence.** Consider item $i$, with weight $w_i$ and value $v_i$. Either we **leave** it — then the best is `best[i-1][w]` — or, if it fits, we **take** it — then we gain $v_i$ and have $w - w_i$ capacity left for the first $i - 1$ items. We take the better of the two:

$$
\texttt{best}[i][w] = \begin{cases} \texttt{best}[i-1][w] & \text{if } w_i > w, \\ \max\bigl(\texttt{best}[i-1][w],\ v_i + \texttt{best}[i-1][w - w_i]\bigr) & \text{if } w_i \le w, \end{cases}
$$ {#eq-knapsack}

with base case `best[0][w]` $= 0$ (no items, no value).

::: example The hiker's knapsack {#ex-knapsack-dp}
Fill the table for the tent ($6$ kg, $30$), stove ($5$ kg, $20$) and camera ($5$ kg, $20$) with capacity $10$, and find which items to take.
::: solution
```python
def knapsack(items, capacity):
    """items: list of (name, weight, value). Best total value with weight <= capacity."""
    n = len(items)
    # best[i][w] = best value using only the first i items, with capacity w
    best = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        name, weight, value = items[i - 1]
        for w in range(capacity + 1):
            best[i][w] = best[i - 1][w]                       # leave item i
            if weight <= w:
                take = best[i - 1][w - weight] + value        # take item i
                best[i][w] = max(best[i][w], take)
    for row in best:
        print(row)
    chosen = []                                # trace back which items were taken
    w = capacity
    for i in range(n, 0, -1):
        if best[i][w] != best[i - 1][w]:
            name, weight, value = items[i - 1]
            chosen.append(name)
            w -= weight
    return best[n][capacity], chosen[::-1]

items = [("tent", 6, 30), ("stove", 5, 20), ("camera", 5, 20)]
print(knapsack(items, 10))
```

Output:

```text
[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
[0, 0, 0, 0, 0, 0, 30, 30, 30, 30, 30]
[0, 0, 0, 0, 0, 20, 30, 30, 30, 30, 30]
[0, 0, 0, 0, 0, 20, 30, 30, 30, 30, 40]
(40, ['stove', 'camera'])
```

Row $i$ lists `best[i][0..10]`. Row $1$ (tent only): $30$ once the capacity reaches $6$. Row $2$ (tent, stove): capacity $5$ holds the stove ($20$); from $6$ on, the tent alone ($30$) beats the stove, and the two together would need $11$ kg. Row $3$ (all three): at capacity $10$, taking the camera gives $20 + \texttt{best}[2][5] = 20 + 20 = 40$, which beats leaving it ($30$). So the answer is $40$.

Tracing back: `best[3][10]` $\ne$ `best[2][10]`, so the camera was taken, leaving capacity $5$; `best[2][5]` $\ne$ `best[1][5]`, so the stove was taken, leaving $0$; and `best[1][0]` $=$ `best[0][0]`, so the tent was not. Take the stove and the camera.
:::
:::

The table has $(n + 1)(W + 1)$ entries for $n$ items and capacity $W$, each computed in $O(1)$: $O(nW)$ time and memory. For $100$ items and a capacity of $1000$ that is about $100\,000$ steps, against $2^{100}$ subsets for brute force.

::: quiz
A knapsack table is filled for $20$ items and a capacity of $50$ kg (whole kilograms). How many entries does `best` have, and how much work does each one need?
- [ ] $20 \times 50 = 1000$ entries, each needing a search over all subsets
- [x] $21 \times 51 = 1071$ entries, each needing a constant amount of work
- [ ] $2^{20}$ entries, one for each subset
- [ ] $50$ entries, one for each capacity
::: solution
The table has a row for $i = 0, 1, \dots, 20$ items and a column for $w = 0, 1, \dots, 50$: $21 \times 51 = 1071$ entries. Each entry looks at two earlier entries ("leave" and "take") and takes the larger, a constant amount of work. Compare $2^{20} \approx 10^6$ subsets for brute force.
:::
:::

::: warning Say exactly what a table entry means
Most wrong dynamic programming solutions come from a vague subproblem. "`best[w]` is the best value for weight $w$" — at most $w$, or exactly $w$? Using which items? Each choice gives a different recurrence and different base cases, and mixing two of them gives a program that runs and prints a plausible but wrong number. Write the meaning as a full sentence, in a comment above the table, *before* writing the recurrence; then check that the recurrence and base cases are true for that meaning. A second classic slip is an off-by-one between the table and the list: here `best[i]` refers to the first $i$ items, so item $i$ is `items[i - 1]`.
:::

## Longest common subsequence

A **subsequence** of a string is what remains after deleting some of its characters, without reordering the rest: `PLAT` is a subsequence of `PLANET` (delete `N` and `E`), but `TAP` is not. A **longest common subsequence** (LCS) of two strings is a longest string that is a subsequence of both. LCSs measure how similar two texts are; the `diff` tool that shows the changes between two versions of a program, and programs that compare DNA sequences, are built on this idea.

**Subproblem.** For strings $a$ (length $m$) and $b$ (length $n$), let `L[i][j]` be the length of an LCS of the first $i$ characters of $a$ and the first $j$ characters of $b$.

**Recurrence.** Look at the last characters, $a_i$ and $b_j$. If they are equal, an LCS can end with that character, and the rest is an LCS of the shorter prefixes. If they differ, at least one of them is not in the LCS, so drop one or the other and take the better:

$$
L[i][j] = \begin{cases} 0 & \text{if } i = 0 \text{ or } j = 0, \\ L[i-1][j-1] + 1 & \text{if } a_i = b_j, \\ \max\bigl(L[i-1][j],\ L[i][j-1]\bigr) & \text{if } a_i \ne b_j. \end{cases}
$$ {#eq-lcs}

::: example LCS of PLANET and PLATE {#ex-lcs}
Fill the LCS table for `PLANET` and `PLATE`, and find a longest common subsequence.
::: solution
```python
def lcs(a, b):
    m, n = len(a), len(b)
    # L[i][j] = length of an LCS of a[:i] and b[:j]
    L = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                L[i][j] = L[i - 1][j - 1] + 1          # last letters match: use them
            else:
                L[i][j] = max(L[i - 1][j], L[i][j - 1])  # drop a letter from one word
    # walk back from the bottom-right corner to recover one LCS
    out = []
    i, j = m, n
    while i > 0 and j > 0:
        if a[i - 1] == b[j - 1]:
            out.append(a[i - 1])
            i -= 1
            j -= 1
        elif L[i - 1][j] >= L[i][j - 1]:
            i -= 1
        else:
            j -= 1
    return L, "".join(reversed(out))

L, common = lcs("PLANET", "PLATE")
print(L[-1][-1], common)
```

Output:

```text
4 PLAE
```

The table (rows: prefixes of `PLANET`; columns: prefixes of `PLATE`):

| | | P | L | A | T | E |
|---|---|---|---|---|---|---|
| | 0 | 0 | 0 | 0 | 0 | 0 |
| P | 0 | 1 | 1 | 1 | 1 | 1 |
| L | 0 | 1 | 2 | 2 | 2 | 2 |
| A | 0 | 1 | 2 | 3 | 3 | 3 |
| N | 0 | 1 | 2 | 3 | 3 | 3 |
| E | 0 | 1 | 2 | 3 | 3 | 4 |
| T | 0 | 1 | 2 | 3 | 4 | 4 |

Each entry is filled from the entries above, to the left, and diagonally above-left. Where the row and column letters match (`P`/`P`, `L`/`L`, `A`/`A`, `E`/`E`, `T`/`T`) the entry is one more than its diagonal neighbour; elsewhere it copies the larger of the entries above and to the left. The bottom-right entry, $4$, is the length of an LCS.

The walk back starts at the bottom-right: `T` and `E` differ, and the entry above ($4$) is at least the one to the left, so it moves up; `E`/`E` match, giving `E`, and it moves diagonally; then it moves up past `N` and left past `T`, and matches `A`, `L`, `P`. Reversed: `PLAE`. Another walk would find `PLAT`, which is just as long — an LCS need not be unique. The table has $(m+1)(n+1)$ entries, each $O(1)$: $O(mn)$ time.
:::
:::

## Counting paths

Dynamic programming counts as well as optimises. How many routes are there from the top-left corner of a grid of streets to the bottom-right corner, moving only right or down? Let `P[r][c]` be the number of routes to the corner in row $r$, column $c$. The last step into it came either from above or from the left, so

$$
P[r][c] = P[r-1][c] + P[r][c-1], \qquad \text{with } P = 1 \text{ along the top row and left column}.
$$

::: example Routes across a small grid {#ex-grid-routes}
How many right-and-down routes are there across a grid of $3 \times 3$ blocks, from the top-left junction to the bottom-right one? Fill the table of `P[r][c]` by hand.
::: solution
There are $4 \times 4$ junctions. Every junction in the top row or the left column can be reached in only one way (straight along the edge), so those entries are $1$. Every other entry is the sum of the entry above and the entry to the left:

| | col 0 | col 1 | col 2 | col 3 |
|---|---|---|---|---|
| row 0 | 1 | 1 | 1 | 1 |
| row 1 | 1 | 2 | 3 | 4 |
| row 2 | 1 | 3 | 6 | 10 |
| row 3 | 1 | 4 | 10 | 20 |

There are $20$ routes. As a check: every route consists of $3$ moves right and $3$ moves down in some order, and choosing which $3$ of the $6$ moves go right can be done in $\binom{6}{3} = 20$ ways. A program that tried every route would take time proportional to the number of routes, which grows exponentially with the size of the grid; the table takes one addition per junction.
:::
:::

That is exactly the rule that builds **Pascal's triangle**, turned on its side: the number of routes across an $a \times b$ grid of blocks is the binomial coefficient $\binom{a+b}{a}$. Blocked junctions are handled by setting their count to $0$ ([[#exr-grid]]).

::: widget pascal
rows: 10
mod: 2
caption: Pascal's triangle: every entry is the sum of the two entries above it — the same recurrence as counting routes on a grid, tilted by $45°$. Hover over an entry to see the identity it satisfies. The entry in row $6$, position $3$ (counting from $0$) is $20$, the number of right-and-down routes across a $3 \times 3$ grid of blocks. Each entry is computed once from two others: a table, filled in order, exactly as in dynamic programming. (The colours show which entries are odd.)
:::

::: history
Richard Bellman developed dynamic programming at the RAND Corporation in the early 1950s, for planning problems in which a sequence of decisions is made over time, and set out its theory in his 1957 book *Dynamic Programming*. He explained later that he chose the name partly because "programming" meant planning (as in a programme of work) and "dynamic" suggested change over time — and partly because nobody, not even a hostile official, could object to a word as impressive as "dynamic". The **principle of optimality** at the heart of his work — an optimal plan is made of optimal sub-plans — is the "optimal substructure" of this chapter. The LCS algorithm in its table form became widely known in the 1970s; it underlies the Unix `diff` tool written by Douglas McIlroy and James Hunt in the mid-1970s.
:::

## Where this leads

Dynamic programming is one of the most powerful general techniques in computer science, and one of the most important in programming contests, where designing the subproblems and the recurrence is the whole problem ([[olympiad-problem-solving/dynamic-programming-problems]]). The 0/1 knapsack algorithm has an interesting feature: its running time $O(nW)$ depends on the *size of the number* $W$, not on how many digits it has, so for capacities with dozens of digits it is no longer fast — the knapsack problem is one of the hard problems of [[algorithms-2/intractable-problems]], and dynamic programming only tames it when the numbers are small. University courses go on to sequence alignment, shortest paths between all pairs of vertices, and optimal binary search trees ([Computer Science Atlas: dynamic programming](/a/cs/lesson.php?c=algorithms&l=dynamic-programming)).

::: summary
- **Dynamic programming** applies to problems with **overlapping subproblems** and **optimal substructure**: solve each subproblem once and store the answer.
- **Memoisation** (top-down) adds a dictionary of answers to the recursive function; **tabulation** (bottom-up) fills a table so that each entry's subproblems come first. Both make Fibonacci $O(n)$ instead of exponential.
- Recipe: define the table entry in one precise sentence; write the recurrence by trying every possible **last choice**; give base cases; choose an order; trace back to recover the solution; count entries $\times$ work per entry.
- **Coin change**: `best[a]` $= 1 + \min_c$ `best[a - c]`, $O(kA)$ — correct for every coin system.
- **0/1 knapsack**: `best[i][w]` from "leave item $i$" and "take item $i$", $O(nW)$.
- **Longest common subsequence**: `L[i][j]` from the last characters, $O(mn)$; the walk back recovers the subsequence.
:::

## Exercises

::: exercise Counting calls {level=1 check="25"}
How many times is the plain recursive `fib` (without memoisation) called in total when computing `fib(6)`, including the first call? (Enter the number.)
::: solution
Let $C(n)$ be the number of calls for `fib(n)`. $C(0) = C(1) = 1$ and $C(n) = 1 + C(n-1) + C(n-2)$. So $C(2) = 3$, $C(3) = 5$, $C(4) = 9$, $C(5) = 15$, $C(6) = 25$. The counter in this chapter's program confirms $25$. (In general $C(n) = 2F_{n+1} - 1$; for $n = 6$, $F_7 = 13$ and $2 \times 13 - 1 = 25$.)
:::
:::

::: exercise A coin table {level=1 check="2"}
Fill in `best[0..10]` for the coins $\{1, 5, 6\}$ and give `best[10]`. What does greedy change give for $10$? (Enter `best[10]`.)
::: solution
| $a$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `best[a]` | 0 | 1 | 2 | 3 | 4 | 1 | 1 | 2 | 3 | 4 | 2 |

`best[10]` $= 1 + \min(\texttt{best}[9], \texttt{best}[5], \texttt{best}[4]) = 1 + \min(4, 1, 4) = 2$: two $5$s. Greedy takes a $6$ and then four $1$s: five coins. `min_coins(10, [1, 5, 6])` returns `[5, 5]`.
:::
:::

::: exercise Memo or table? {level=1}
For each statement, say whether it is true of memoisation, of tabulation, or of both. (a) Uses recursion. (b) Computes only the subproblems that are actually needed. (c) Takes $O(n)$ time for the $n$-th Fibonacci number. (d) Can fail with `RecursionError` for large inputs in Python. (e) Needs the programmer to choose an order for the subproblems.
::: solution
(a) Memoisation. (b) Memoisation (tabulation fills the whole table, needed or not). (c) Both. (d) Memoisation, because the recursion is as deep as the chain of subproblems. (e) Tabulation; with memoisation, the recursion discovers the order by itself.
:::
:::

::: exercise Ways to make change {level=2 check="10"}
Count the number of different ways to make $10$p from 1p, 2p and 5p coins, where the order of the coins does not matter ($5 + 5$ and $5 + 2 + 2 + 1$ are two ways). Use a table `ways[a]`, adding one coin type at a time. (Enter the number of ways.)
::: hint
Start with `ways[0] = 1` and all other entries $0$. For each coin $c$, in turn, go through $a = c, c+1, \dots$ and add `ways[a - c]` to `ways[a]`.
:::
::: solution
```python
def ways(amount, coins):
    w = [1] + [0] * amount            # w[a] = ways to make a with the coins seen so far
    for c in coins:
        for a in range(c, amount + 1):
            w[a] += w[a - c]          # ways that use at least one more coin c
    return w[amount]

print(ways(10, [1, 2, 5]))
```

Output:

```text
10
```

After the 1p coin, every amount has one way. After adding 2p, `w[10]` $= 6$ (using zero to five 2p coins). Adding 5p contributes the ways to make $5$ with 1p and 2p ($3$ ways) and the one way to make $0$ (two 5p coins): $6 + 3 + 1 = 10$. Because the coin types are added in an outer loop, each combination is counted once, in the order "all the 1p, then all the 2p, then all the 5p"; swapping the two loops would count orderings ($1 + 2$ and $2 + 1$ separately) instead.
:::
:::

::: exercise Packing for an expedition {level=2 check="65"}
A rucksack holds $7$ kg. The items are: lantern ($3$ kg, value $25$), rope ($2$ kg, $15$), food ($4$ kg, $40$), first-aid kit ($1$ kg, $10$). Fill the knapsack table and find the best total value and a set of items achieving it. (Enter the best value.)
::: solution
Rows `best[i][0..7]` from `knapsack` in [[#ex-knapsack-dp]]:

```text
[0, 0, 0, 0, 0, 0, 0, 0]
[0, 0, 0, 25, 25, 25, 25, 25]
[0, 0, 15, 25, 25, 40, 40, 40]
[0, 0, 15, 25, 40, 40, 55, 65]
[0, 10, 15, 25, 40, 50, 55, 65]
```

The best value is $65$. The trace-back gives lantern and food ($3 + 4 = 7$ kg, $25 + 40 = 65$). Rope, food and first-aid kit ($2 + 4 + 1 = 7$ kg, $15 + 40 + 10 = 65$) is equally good — the table gives the best value, and the trace-back finds one of the sets that achieve it.
:::
:::

::: exercise Routes round roadworks {#exr-grid level=2 check="4"}
In this map, `.` is a junction you may pass through and `#` is closed. Moving only right or down, how many routes are there from the top-left to the bottom-right junction? (Enter the number of routes.)

```text
....
.#..
....
..#.
```
::: solution
Fill `P[r][c]` row by row, with $0$ for closed junctions:

| | col 0 | col 1 | col 2 | col 3 |
|---|---|---|---|---|
| row 0 | 1 | 1 | 1 | 1 |
| row 1 | 1 | 0 | 1 | 2 |
| row 2 | 1 | 1 | 2 | 4 |
| row 3 | 1 | 2 | 0 | 4 |

The answer is $4$. (Without the closures, the corner would have $\binom{6}{3} = 20$ routes.) A brute-force recursive count of all routes agrees.
:::
:::

::: exercise LCS of two words {level=2 check="7"}
Find the length of a longest common subsequence of `ALGORITHM` and `LOGARITHM`, and give one. (Enter the length.)
::: solution
Running `lcs("ALGORITHM", "LOGARITHM")` gives length $7$ and the subsequence `LGRITHM`. By hand: both words end in `RITHM` (five letters), and before that `ALGO` and `LOGA` share at most two letters in order (`LG`, `LO`, `GA`… but not three), so $2 + 5 = 7$. `LORITHM` is another LCS of length $7$.
:::
:::

::: exercise Longest increasing subsequence {level=3 check="4"}
A **longest increasing subsequence** of a list is a longest subsequence whose items strictly increase. Let `best[i]` be the length of the longest increasing subsequence that **ends at** position $i$. Write a recurrence, implement it, and find the answer for `[5, 2, 8, 6, 3, 6, 9, 7]`. What is the running time? (Enter the length.)
::: solution
A longest increasing subsequence ending at $i$ is either just item $i$, or a longest increasing subsequence ending at some earlier $j$ with a smaller item, followed by item $i$:

$$
\texttt{best}[i] = 1 + \max\{\texttt{best}[j] : j < i,\ x_j < x_i\} \quad (\text{or } 1 \text{ if there is no such } j).
$$

The answer is the largest `best[i]` — the subsequence can end anywhere.

```python
def lis(xs):
    best = [1] * len(xs)
    for i in range(len(xs)):
        for j in range(i):
            if xs[j] < xs[i]:
                best[i] = max(best[i], best[j] + 1)
    return max(best)

print(lis([5, 2, 8, 6, 3, 6, 9, 7]))
```

Output:

```text
4
```

The table is `best` $= [1, 1, 2, 2, 2, 3, 4, 4]$; for example $2, 3, 6, 9$ and $2, 3, 6, 7$ have length $4$. There are $n$ entries, each looking at up to $n$ earlier ones: $O(n^2)$. (A cleverer method using binary search achieves $O(n\log n)$.) Notice the subproblem definition "ending **at** position $i$": "the best among the first $i$ items" would not give a recurrence, because to extend a subsequence you need to know its last item.
:::
:::

::: exercise Edit distance {level=3 check="2"}
The **edit distance** between two words is the fewest single-letter insertions, deletions and substitutions that turn one into the other. Let `D[i][j]` be the edit distance between the first $i$ letters of $a$ and the first $j$ letters of $b$. Write a recurrence by considering the last operation, implement it, and find the edit distance from `HORSE` to `HOUSES`. (Enter the distance.)
::: solution
With `D[i][0]` $= i$ (delete everything) and `D[0][j]` $= j$ (insert everything),

$$
D[i][j] = \min\bigl(D[i-1][j] + 1,\ D[i][j-1] + 1,\ D[i-1][j-1] + [a_i \ne b_j]\bigr),
$$

for deleting $a_i$, inserting $b_j$, or matching $a_i$ with $b_j$ (free if they are equal, one substitution otherwise).

```python
def edit(a, b):
    m, n = len(a), len(b)
    D = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        D[i][0] = i
    for j in range(n + 1):
        D[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1,
                          D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
    return D[m][n]

print(edit("HORSE", "HOUSES"))
```

Output:

```text
2
```

Substitute `R` → `U` (`HOUSE`) and insert `S` at the end (`HOUSES`): two operations, and no single operation can do it, since the words differ in length and in their third letter. Spell-checkers use edit distance to suggest the nearest real words to a misspelling.
:::
:::

A PE teacher wants to split a class into two teams for a tug of war. Each pupil has a strength score, and the teacher wants the two teams' total strengths to be as close as possible. With five pupils of strengths $7, 3, 9, 4, 8$ you can probably find a good split by trial and error: $7 + 9 = 16$ against $3 + 4 + 8 = 15$, a difference of $1$. But how do you *know* that no split gives a difference of $0$? And what if there are $20$ pupils?

The honest answer is: try every split. With $n$ pupils, each one goes into team A or team B, so there are $2^n$ ways to choose team A. For $n = 20$ that is $1\,048\,576$ — a large number for a person, a small one for a computer. A program that tries them all, keeping the best, is guaranteed to be right, because it does not depend on any clever idea that might be wrong.

Trying every possibility is called **brute force** or **complete search**. It has a poor reputation, but in contests it is indispensable. When the limits are small — and the limits table of [[olympiad-problem-solving/reading-problems-and-limits#sec-limits]] tells you when they are — it *is* the intended solution. When the limits are large, a brute-force program still scores the small subtasks, and it is the most reliable way to test a fast solution. This chapter teaches how to search systematically: plain loops over candidates, all subsets with bitmasks, all orderings with permutations, recursive **backtracking** that abandons hopeless partial solutions early, and the **stress test** that pits a brute-force program against a fast one.

## Complete search with loops {#sec-loops}

::: definition Complete search {#def-complete-search}
A **complete search** (or **brute-force**) algorithm solves a problem by generating every candidate solution in a **search space** — a set that is certain to contain the answer — and checking each candidate. It is correct as long as the search space really contains every possible answer; its running time is the size of the search space multiplied by the cost of checking one candidate.
:::

Both parts of that definition need thought. The search space must be *complete* (miss one candidate and the program can be wrong), and it should be as *small* as possible (every unnecessary candidate costs time). A good brute-force solution often cuts the search space down by noticing that, once some choices are made, the rest are forced.

::: example Paying with coins {#ex-coins}
In how many ways can you pay exactly $A$ pence using any number of 2p, 5p and 10p coins? Count for $A = 20$, $A = 100$ and $A = 1000$.
::: solution
The obvious search uses three loops, one for the number of each coin. But once the numbers of 10p and 5p coins are chosen, the remainder must be paid in 2p coins, so there is exactly one way to finish if the remainder is even and none if it is odd. Two loops suffice:

```python
def ways(amount):
    count = 0
    for tens in range(amount // 10 + 1):
        for fives in range((amount - 10 * tens) // 5 + 1):
            rest = amount - 10 * tens - 5 * fives
            if rest % 2 == 0:          # the 2p coins are now forced
                count += 1
    return count

print(ways(20), ways(100), ways(1000))
```

Output:

```text
6 66 5151
```

For $A = 20$ the six ways are: two 10p; one 10p and two 5p; one 10p and five 2p; four 5p; two 5p and five 2p; ten 2p. (One 10p and one 5p leave 5p, which cannot be paid in 2p coins, so that choice is not counted.) We checked all three answers against a three-loop version. The two-loop version does about $\frac{A}{10} \times \frac{A}{5} \cdot \frac{1}{2}$ iterations — about $10\,000$ for $A = 1000$ — instead of the three-loop version's $100 \times 200 \times 500 = 10^7$.
:::
:::

The lesson of [[#ex-coins]] generalises: before writing nested loops, ask whether the last variable can be *calculated* from the others instead of searched for. Each variable you calculate removes a factor from the running time.

## All subsets {#sec-subsets}

Many problems ask for the best *selection* from $n$ items: which pupils go in team A, which items go in the bag, which lamps are switched on. Each selection is a **subset** of the items, and there are $2^n$ of them. The neatest way to run through them uses the binary representation of integers.

::: definition Bitmask {#def-bitmask}
Number the items $0, 1, \dots, n-1$. A **bitmask** is an integer $m$ with $0 \le m < 2^n$ that represents the subset containing item $i$ exactly when bit $i$ of $m$ is $1$, that is when $\lfloor m / 2^i \rfloor$ is odd. In Python, `m >> i & 1` is $1$ if item $i$ is in the subset and $0$ if not, and `1 << n` equals $2^n$.
:::

For example, with $n = 4$ the mask $13 = 1101_2$ has bits $0$, $2$ and $3$ set, so it represents the subset $\{0, 2, 3\}$. As $m$ runs through $0, 1, 2, \dots, 2^n - 1$, every pattern of $n$ bits appears exactly once, so `for m in range(1 << n)` visits every subset exactly once — the empty set first ($m = 0$) and the whole set last.

::: example The tug-of-war teams {#ex-teams}
Read $n \le 20$ and the strengths $s_0, \dots, s_{n-1}$, and print the smallest possible difference between the totals of the two teams. Run it on the five pupils of the introduction.
::: solution
If team A has total $a$ and all pupils together have total $S$, team B has $S - a$, and the difference is $\lvert S - 2a \rvert$.

```python
import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [int(x) for x in data[1:1 + n]]
    total = sum(s)
    best = None
    for mask in range(1 << n):             # every subset = team A
        a = 0
        for i in range(n):
            if mask >> i & 1:              # is pupil i in team A?
                a += s[i]
        diff = abs(total - 2 * a)          # |A - B| where B = total - A
        if best is None or diff < best:
            best = diff
    print(best)

main()
```

```console
$ echo "5 7 3 9 4 8" | python3 teams.py
1
```

The total is $31$, which is odd, so no split can be exactly even and $1$ is the best possible. Four masks achieve it: team A $= \{7, 9\}$ or $\{7, 8\}$ and their complements $\{3, 4, 8\}$ and $\{3, 9, 4\}$.

The running time is $O(2^n \cdot n)$: for $n = 20$, about $2 \times 10^7$ steps, which took $1.8$ seconds on our test machine — too slow for a 1-second limit. We fix that next.
:::
:::

The inner loop recomputes each subset's total from scratch. But the total of a subset is the total of a *smaller* subset plus one item. If we remove the lowest item of mask $m$, we get a smaller mask whose total we have already computed.

::: example Subset sums in $O(2^n)$ {#ex-teams-fast}
Improve [[#ex-teams]] so that each subset's total takes $O(1)$ time.
::: solution
In two's complement arithmetic, `mask & -mask` keeps only the lowest $1$ bit of `mask` (for example, $10100_2$ gives $100_2$), and `mask ^ low` removes it.

```python
import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [int(x) for x in data[1:1 + n]]
    total = sum(s)
    sums = [0] * (1 << n)          # sums[mask] = total skill of subset mask
    best = total
    for mask in range(1, 1 << n):
        low = mask & -mask                 # lowest set bit, e.g. 0b10100 -> 0b100
        i = low.bit_length() - 1           # its position
        sums[mask] = sums[mask ^ low] + s[i]
        best = min(best, abs(total - 2 * sums[mask]))
    print(best)

main()
```

```console
$ echo "5 7 3 9 4 8" | python3 teams2.py
1
```

Since `mask ^ low` is smaller than `mask`, its total is already in the list when we need it. The program is $O(2^n)$ in time and memory, and for $n = 20$ it took $0.4$ seconds against $1.8$ for the first version. This is our first taste of the idea behind dynamic programming ([[olympiad-problem-solving/dynamic-programming-problems]]): build each answer from a smaller answer that is already stored.
:::
:::

When the problem asks for subsets of a fixed size $k$, `itertools.combinations(range(n), k)` generates them directly, in increasing order; there are $\binom{n}{k}$ of them.

## All orderings {#sec-permutations}

Some problems ask for the best *order*: the order in which to visit places, schedule jobs or arrange people. The candidates are the **permutations** of the items, and there are $n! = n \times (n-1) \times \dots \times 1$ of them — a number that grows even faster than $2^n$. From the limits table, $n \le 8$, $9$ or $10$ is the sign of a permutation search: $10! = 3\,628\,800$.

::: widget plot
f: 2^x; gamma(x+1); x^3
x: 0, 25
y: 0, 12000000
hlines: 10000000
labels: 2^n; n!; n^3
caption: The number of subsets $2^n$, permutations $n!$ and triples (about $n^3$) against $n$; the horizontal line marks $10^7$, roughly one second of Python. $n!$ shoots past it between $n = 10$ ($3.6 \times 10^6$) and $n = 11$ ($4.0 \times 10^7$), $2^n$ crosses it a little after $n = 23$, and $n^3$ is still tiny at $n = 25$. Problems whose limits are just below these crossing points are inviting a complete search.
:::

::: example The shopping trip {#ex-tour}
You start at home (place $0$), must visit four shops (places $1$ to $4$) in some order, and return home. The table gives the walking time in minutes between places. Find the shortest round trip.

| | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| **0** | 0 | 4 | 7 | 3 | 6 |
| **1** | 4 | 0 | 2 | 5 | 8 |
| **2** | 7 | 2 | 0 | 6 | 3 |
| **3** | 3 | 5 | 6 | 0 | 4 |
| **4** | 6 | 8 | 3 | 4 | 0 |
::: solution
```python
from itertools import permutations

d = [[0, 4, 7, 3, 6],      # d[i][j] = minutes from place i to place j
     [4, 0, 2, 5, 8],      # place 0 is home, places 1-4 are shops
     [7, 2, 0, 6, 3],
     [3, 5, 6, 0, 4],
     [6, 8, 3, 4, 0]]

best, best_order = None, None
for order in permutations(range(1, 5)):
    route = (0,) + order + (0,)
    t = sum(d[route[i]][route[i + 1]] for i in range(len(route) - 1))
    if best is None or t < best:
        best, best_order = t, route
print(best, best_order)
```

Output:

```text
16 (0, 1, 2, 4, 3, 0)
```

The route home → 1 → 2 → 4 → 3 → home takes $4 + 2 + 3 + 4 + 3 = 16$ minutes. The program tried all $4! = 24$ orders; the same route backwards also takes $16$ minutes, but the program keeps the first one it finds because it replaces the best only when `t < best`. The times of the $24$ routes range from $16$ to $32$ minutes, so guessing would be a poor substitute for searching.

This is the travelling salesperson problem ([[algorithms-2/intractable-problems]]), for which no fast algorithm is known. With $n$ shops the search is $O(n! \cdot n)$, fine for $n \le 8$ or so.
:::
:::

::: quiz
A problem gives $n \le 9$ tasks and asks for the order that minimises a penalty, which takes $O(n)$ time to compute for a given order. Is trying every order fast enough in Python, with a 1-second limit?
- [x] Yes: $9! \times 9 \approx 3.3 \times 10^6$ steps
- [ ] No: $9^9 \approx 3.9 \times 10^8$ steps
- [ ] No: $2^9 \times 9!$ steps
::: solution
There are $9! = 362\,880$ orders and each costs about $9$ steps, about $3.3 \times 10^6$ in total — well within $10^7$. $9^9$ would be the number of ways to give each task *any* of $9$ positions, including repeats, which is the wrong search space.
:::
:::

## Backtracking {#sec-backtracking}

Loops over subsets and permutations generate every candidate in full before checking it. Often we can tell much earlier that a partial candidate is hopeless: if the first two queens on a chessboard already attack each other, no way of placing the remaining six can help. **Backtracking** builds candidates one choice at a time and abandons a partial candidate as soon as it cannot be completed.

::: algorithm Backtracking {#alg-backtrack}
**Input:** a problem whose solutions are built from a sequence of choices.

```text
procedure SEARCH(partial)
    if partial is a complete solution then
        record it
        return
    for each choice c that can extend partial do
        if partial + c can still lead to a solution then    // the pruning test
            make choice c                                    // extend
            SEARCH(partial + c)
            undo choice c                                    // backtrack
```

Call `SEARCH(empty)`.
:::

The calls of `SEARCH` form a **search tree**: the root is the empty partial solution, each child adds one choice, and the leaves are complete solutions or dead ends. Backtracking is depth-first search ([[algorithms-2/graph-search]]) on this tree. **Pruning** cuts off a whole subtree whenever the test fails, which is where all the speed comes from.

::: widget graph
nodes: S@3.5,3; A@1.5,2; x@5.5,2; AB@0.5,1; Ax@2.5,1; xB@4.5,1; xx@6.5,1; ABC@0,0; ABx@1,0; AxC@2,0; Axx@3,0; xBC@4,0; xBx@5,0; xxC@6,0; xxx@7,0
edges: S>A; S>x; A>AB; A>Ax; x>xB; x>xx; AB>ABC; AB>ABx; Ax>AxC; Ax>Axx; xB>xBC; xB>xBx; xx>xxC; xx>xxx
algorithm: dfs
start: S
caption: The search tree for choosing a subset of three items A, B, C: at each level we decide one item, taking it (its letter) or leaving it (x). Step through the depth-first search and watch the order in which partial solutions are visited — this is exactly the order of the recursive calls in a backtracking program. The eight leaves are the $2^3$ subsets. Pruning would remove a whole subtree at once: if taking A already makes the bag too heavy, the four leaves under A are never visited.
:::

The classic example is the eight queens puzzle: place $8$ queens on a chessboard so that no two attack each other (share a row, a column or a diagonal).

::: example Counting queen placements {#ex-queens}
Write a backtracking program that counts the ways to place $n$ non-attacking queens on an $n \times n$ board, for $n = 1, \dots, 10$.
::: solution
Each row must contain exactly one queen, so we place the queens row by row and only choose a column for each. Two squares $(r_1, c_1)$ and $(r_2, c_2)$ are on the same diagonal when $r_1 + c_1 = r_2 + c_2$ (one direction) or $r_1 - c_1 = r_2 - c_2$ (the other). Three sets remember which columns and diagonals are taken.

```python
def count_queens(n):
    cols, diag1, diag2 = set(), set(), set()
    solutions = 0

    def place(row):
        nonlocal solutions
        if row == n:                       # all n queens placed
            solutions += 1
            return
        for c in range(n):
            if c in cols or row + c in diag1 or row - c in diag2:
                continue                   # attacked: prune this branch
            cols.add(c); diag1.add(row + c); diag2.add(row - c)
            place(row + 1)
            cols.remove(c); diag1.remove(row + c); diag2.remove(row - c)

    place(0)
    return solutions

print([count_queens(n) for n in range(1, 11)])
```

Output:

```text
[1, 0, 0, 2, 10, 4, 40, 92, 352, 724]
```

There are $92$ solutions for the ordinary chessboard. For $n = 8$, `place` was called only $2057$ times. Compare the alternatives: placing $8$ queens anywhere on $64$ squares gives $\binom{64}{8} \approx 4.4 \times 10^9$ candidates; one queen per row gives $8^8 \approx 1.7 \times 10^7$; one per row and column gives $8! = 40\,320$. Pruning at every row does far better than all of them. We confirmed the counts for $n \le 8$ with a plain search over all permutations.

Notice the three statements after the recursive call: they **undo** the choice, so that the sets describe the current partial board again when the loop tries the next column. Forgetting the undo is the most common backtracking bug ([[#ex-undo]]).
:::
:::

::: warning Recursion depth in Python
CPython stops any recursion deeper than about $1000$ calls with `RecursionError: maximum recursion depth exceeded`. Backtracking over $n \le 20$ choices is nowhere near this, but a recursive search $10^5$ levels deep is — for example, a depth-first search along a long path in [[olympiad-problem-solving/graph-problems]]. You can raise the limit with `sys.setrecursionlimit(10**6)`, but very deep recursion may then crash the interpreter itself, because each call uses memory on the system stack. For deep searches, write the loop with an explicit stack instead.
:::

### Pruning with bounds

The queens program prunes when a constraint is already broken. A second kind of pruning uses a **bound**: a quick estimate of the best that a partial solution could possibly reach. If even that is not good enough, the subtree is skipped.

::: example Subset sum with pruning {#ex-subset-sum}
Given positive integers, decide whether some of them add up to exactly a target $T$. Prune when the running total already exceeds $T$, or when even taking *all* the remaining items cannot reach $T$. Count the calls for the items $8, 6, 7, 5, 3, 10, 9$ with $T = 15$ and $T = 2$.
::: solution
```python
def can_make(items, target):
    items = sorted(items, reverse=True)      # big items first: prune sooner
    suffix = [0] * (len(items) + 1)          # suffix[i] = sum of items[i:]
    for i in range(len(items) - 1, -1, -1):
        suffix[i] = suffix[i + 1] + items[i]
    visited = 0

    def search(i, total):
        nonlocal visited
        visited += 1
        if total == target:
            return True
        if i == len(items) or total > target or total + suffix[i] < target:
            return False                     # dead end: prune
        return search(i + 1, total + items[i]) or search(i + 1, total)

    found = search(0, 0)
    return found, visited

print(can_make([8, 6, 7, 5, 3, 10, 9], 15))
print(can_make([8, 6, 7, 5, 3, 10, 9], 49))
print(can_make([8, 6, 7, 5, 3, 10, 9], 2))
```

Output:

```text
(True, 11)
(False, 1)
(False, 15)
```

For $T = 15$, the sorted items are $10, 9, 8, 7, 6, 5, 3$. The search takes $10$, then tries adding $9$, $8$, $7$ and $6$ in turn — each overshoots and is pruned at once — and finally $10 + 5 = 15$ succeeds, after $11$ calls. For $T = 49$ the first call already sees that all the items together make only $48$. For $T = 2$ every item is too large, and each "take" branch is pruned immediately: $15$ calls instead of the $2^8 - 1 = 255$ nodes of the full tree. The `or` returns as soon as one branch succeeds, so a solution stops the whole search.
:::
:::

Pruning does not change the worst case — there are inputs on which subset sum backtracking still visits exponentially many nodes — but on most inputs it makes an enormous difference. Ordering the choices so that the most constrained or most promising come first (here, the largest items) makes pruning happen higher in the tree, where each cut removes more.

## Brute force as a checker {#sec-stress}

The last use of brute force may be the most valuable. Suppose you have a fast solution that passes the samples but you are not sure it is right. Write a brute-force solution as well — it is short, so it is probably correct — and compare the two on thousands of small random inputs. The first input on which they disagree is a small, concrete bug report.

::: definition Stress test {#def-stress}
A **stress test** runs two solutions of the same problem — a trusted, simple one and a fast one under test — on many randomly generated inputs, compares their outputs, and stops at the first input where they differ, printing it.
:::

The random inputs should be **small** (so that the brute-force solution is fast and a failing case is easy to work through by hand) and drawn from a **small range of values** (so that interesting coincidences — equal values, pairs that hit the target — happen often).

::: example Catching a bug {#ex-stress}
The fast solution of the raffle problem ([[olympiad-problem-solving/reading-problems-and-limits#ex-fast]]) depends on the order of two lines. Stress-test a version with the two lines swapped.
::: solution
```python
import random

def brute(a, k):
    n = len(a)
    return sum(1 for i in range(n) for j in range(i + 1, n) if a[i] + a[j] == k)

def fast(a, k):                     # a buggy version: the two lines are swapped
    seen, count = {}, 0
    for v in a:
        seen[v] = seen.get(v, 0) + 1
        count += seen.get(k - v, 0)
    return count

random.seed(2026)
for test in range(1, 1001):
    n = random.randint(1, 6)
    a = [random.randint(1, 5) for _ in range(n)]
    k = random.randint(2, 10)
    if brute(a, k) != fast(a, k):
        print("test", test, "fails:", n, k, a)
        print("expected", brute(a, k), "got", fast(a, k))
        break
else:
    print("all tests passed")
```

Output:

```text
test 4 fails: 5 2 [1, 1, 3, 1, 4]
expected 3 got 6
```

The failing case is tiny: three $1$s and $K = 2$. The three pairs of $1$s are right, but the buggy version also pairs each $1$ with *itself*, adding $3$ more. (`random.seed` makes the run repeatable: with the same seed you get the same tests.) The `for … else` runs the `else` part only if the loop was not left by `break`. With the two lines in the correct order, the program prints `all tests passed`.
:::
:::

In a contest it is common to keep the two solutions as separate files and a generator as a third, and run them from a small shell loop; the Python version above, with everything in one file, is quicker to set up and works just as well for problems whose solutions are functions.

::: history Eight queens and backtracking
The eight queens puzzle was posed by the chess composer Max Bezzel in a German chess magazine in 1848, and Franz Nauck published all $92$ solutions in 1850; Carl Friedrich Gauss also took an interest in it. More than a century later it became a standard example in computing: Niklaus Wirth used it in 1971 in his paper "Program development by stepwise refinement" to show how a backtracking program can be designed step by step, and Edsger Dijkstra used it in his notes on structured programming. Backtracking itself — the name is usually credited to D. H. Lehmer in the 1950s — remains the basis of programs that solve puzzles such as Sudoku and of the solvers that search for solutions of logical formulas.
:::

## Where this leads {#sec-next}

Brute force recurs in every chapter that follows, as the first solution and as the checker. [[olympiad-problem-solving/sorting-and-greedy]] shows how sorting turns some searches into a single pass, and how to test a greedy rule against brute force before trusting it. The bitmask trick of [[#ex-teams-fast]] and the memoisation of overlapping subtrees grow into [[olympiad-problem-solving/dynamic-programming-problems]]. Depth-first search over a search tree becomes depth-first search over a graph in [[olympiad-problem-solving/graph-problems]], and [[algorithms-2/intractable-problems]] explains why, for some problems, no one has found anything much better than clever search.

::: summary
- A complete search tries every candidate in a search space that is sure to contain the answer; it is correct when the space is complete and fast enough when the space is small.
- Cut the search space by calculating forced choices instead of looping over them.
- Loop over all $2^n$ subsets with bitmasks: `for m in range(1 << n)`, item $i$ is in the subset when `m >> i & 1`. Reuse smaller subsets' results to save a factor of $n$.
- Loop over all $n!$ orders with `itertools.permutations`; this suits $n \le 10$ or so.
- Backtracking builds a solution choice by choice, undoes each choice after exploring it, and prunes partial solutions that break a constraint or cannot beat a bound.
- Python's recursion limit is about $1000$; deep searches need an explicit stack.
- A stress test compares a fast solution with a brute-force one on many small random inputs and prints the first disagreement.
:::

## Exercises

::: exercise How many subsets {level=1 check="1048576"}
How many different teams (including the empty team and the whole class) does [[#ex-teams]] examine when $n = 20$? (Enter the number.)
::: solution
One for each mask $0, 1, \dots, 2^{20} - 1$, so $2^{20} = 1\,048\,576$ subsets.
:::
:::

::: exercise Reading a bitmask {level=1 check="13"}
Items are numbered $0$ to $4$. Which integer mask represents the subset $\{0, 2, 3\}$? (Enter the mask in denary.)
::: solution
Bits $0$, $2$ and $3$ are set: $2^0 + 2^2 + 2^3 = 1 + 4 + 8 = 13$, which is $01101_2$.
:::
:::

::: exercise A before B {level=1 check="12"}
Predict the output of this program, then explain it without listing the orders.

```python
from itertools import permutations
print(sum(1 for p in permutations("ABCD") if p.index("A") < p.index("B")))
```
::: solution
It prints `12`. There are $4! = 24$ orders, and swapping the positions of A and B pairs each order with A before B with exactly one order with B before A. So half of them, $12$, have A first.
:::
:::

::: exercise Find the bug {#ex-undo level=2}
This function should list all orderings of the letters of a string, but it prints `['ABC']`. Explain what goes wrong and fix it.

```python
def orderings(items):
    result, current, used = [], [], set()

    def extend():
        if len(current) == len(items):
            result.append("".join(current))
            return
        for x in items:
            if x not in used:
                used.add(x)
                current.append(x)
                extend()
                current.pop()

    extend()
    return result

print(orderings("ABC"))
```
::: solution
The function undoes half of the choice: it removes `x` from `current` but leaves it in `used`. After the first complete ordering `ABC`, all three letters stay marked as used for ever, so no other branch can extend. Undo the whole choice by adding `used.remove(x)` after `current.pop()`. The output becomes

```text
['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA']
```

(The function assumes the letters are distinct; with repeated letters, `used` should hold positions, not letters.)
:::
:::

::: exercise Distinct digits {level=2 check="738"}
Write a brute-force program that counts the integers from $1$ to $1000$ whose digits are all different (so $12$ counts but $11$ and $1000$ do not). Then check the answer by counting by hand. (Enter the count.)
::: solution
```python
print(sum(1 for x in range(1, 1001) if len(set(str(x))) == len(str(x))))
```

```text
738
```

By hand: $9$ one-digit numbers; $9 \times 9 = 81$ two-digit numbers (the first digit is $1$–$9$, the second any of the other $9$ digits); $9 \times 9 \times 8 = 648$ three-digit numbers; and $1000$ has repeated zeros. Total $9 + 81 + 648 = 738$. Counting by formula and by brute force, and getting the same answer, is a good way to trust both.
:::
:::

::: exercise Coins of 1p, 2p and 5p {level=2 check="541"}
In how many ways can you pay exactly 100p with 1p, 2p and 5p coins? Write a program with two loops, not three. (Enter the number of ways.)
::: solution
Once the numbers of 5p and 2p coins are fixed, the 1p coins make up the rest, which is always possible as long as the rest is not negative.

```python
count = 0
for fives in range(100 // 5 + 1):
    for twos in range((100 - 5 * fives) // 2 + 1):
        count += 1          # the 1p coins are forced
print(count)
```

```text
541
```

For each number $f$ of 5p coins there are $\lfloor (100 - 5f)/2 \rfloor + 1$ choices for the 2p coins, and adding these up for $f = 0, \dots, 20$ gives $541$.
:::
:::

::: exercise Balanced brackets {level=3 check="132"}
A string of brackets is balanced if, reading left to right, the number of `)` never exceeds the number of `(` and the totals are equal at the end. Write a backtracking program that generates all balanced strings with $n$ pairs, pruning any prefix that can no longer be completed. How many are there for $n = 6$? (Enter the count.)
::: hint
A prefix can be extended by `(` if fewer than $n$ have been used, and by `)` if fewer `)` than `(` have been used.
:::
::: solution
```python
def balanced(n):
    out = []

    def build(s, opened, closed):
        if len(s) == 2 * n:
            out.append(s)
            return
        if opened < n:                 # may still open a bracket
            build(s + "(", opened + 1, closed)
        if closed < opened:            # may close one that is open
            build(s + ")", opened, closed + 1)

    build("", 0, 0)
    return out

print(balanced(3))
print(len(balanced(6)))
```

```text
['((()))', '(()())', '(())()', '()(())', '()()()']
132
```

The two tests are the pruning: they only ever produce prefixes that can be completed, so the search never reaches a dead end and does work proportional to the output. Of the $2^{12} = 4096$ strings of length $12$, only $132$ are balanced. (These counts, $1, 2, 5, 14, 42, 132, \dots$, are the Catalan numbers.)
:::
:::

::: exercise Testing a greedy rule {level=3 check="6"}
To pay an amount with as few coins as possible, a greedy rule takes the largest coin that fits, again and again. With coins $1$, $3$ and $4$, find the smallest amount for which greedy does not use the fewest coins, by stress-testing greedy against a brute-force search. (Enter the amount.)
::: solution
```python
def greedy(amount, coins):
    count = 0
    for c in sorted(coins, reverse=True):
        count += amount // c
        amount %= c
    return count

def best(amount, coins):              # brute force: try every coin as the first one
    if amount == 0:
        return 0
    return min(1 + best(amount - c, coins) for c in coins if c <= amount)

coins = [1, 3, 4]
for amount in range(1, 30):
    if greedy(amount, coins) != best(amount, coins):
        print(amount, greedy(amount, coins), best(amount, coins))
        break
```

```text
6 3 2
```

For $6$, greedy takes $4$, then $1$, then $1$ — three coins — but $3 + 3$ uses two. Here the "random" inputs are simply all amounts in order, which finds the *smallest* counterexample. The brute force `best` is exponential, but it is fine for amounts below $30$; [[olympiad-problem-solving/dynamic-programming-problems]] makes it fast.
:::
:::

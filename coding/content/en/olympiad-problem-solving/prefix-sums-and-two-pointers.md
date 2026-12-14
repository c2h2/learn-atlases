A school weather station has recorded the rainfall, in millimetres, on each of $n$ days. Students keep asking questions like "how much rain fell from day 30 to day 75?". With one question you would add up the $46$ numbers. But a contest version of this problem has $n \le 2 \times 10^5$ days and $q \le 2 \times 10^5$ questions, and adding up each range afresh costs up to $n$ steps per question: $4 \times 10^{10}$ steps in the worst case, far beyond the limit of [[olympiad-problem-solving/reading-problems-and-limits#thm-rule]].

The cure is to do a little work *once*, before any question arrives, so that every question takes a single subtraction. The trick is the **prefix sum**, and it is one of the most useful ideas in contest programming — simple enough to learn in ten minutes, and general enough to appear, in disguise, in a large share of problems about arrays.

This chapter develops prefix sums and their mirror image, **difference arrays**, in one and two dimensions, and then a second linear-time idea for arrays: the **two-pointer** technique, in which two positions move through the array, each in one direction only and never turning back, so that the whole scan takes $O(n)$ steps. Its most common form, the **sliding window**, answers questions about the best stretch of consecutive items.

## Prefix sums {#sec-prefix}

::: definition Prefix sums {#def-prefix}
For a list $a_1, a_2, \dots, a_n$, the **prefix sums** are

$$
P_0 = 0, \qquad P_i = a_1 + a_2 + \dots + a_i = P_{i-1} + a_i \quad (1 \le i \le n).
$$

They can be computed in $O(n)$ time with one pass, using the recurrence on the right.
:::

The value $P_0 = 0$, the sum of no items, is not decoration: it is what makes the next rule work for ranges that start at the first item.

::: theorem Range sums from prefix sums {#thm-range}
For $1 \le l \le r \le n$,

$$
a_l + a_{l+1} + \dots + a_r = P_r - P_{l-1}.
$$ {#eq-range}
:::

::: proof
$P_r = (a_1 + \dots + a_{l-1}) + (a_l + \dots + a_r)$, and the first bracket is $P_{l-1}$ (empty, and equal to $P_0 = 0$, when $l = 1$). Subtracting gives the result.
:::

So after $O(n)$ preparation, each range sum takes $O(1)$ time, and $q$ questions take $O(n + q)$ in total instead of $O(nq)$.

::: example Rainfall questions {#ex-rain}
The input gives $n$ and $q$, then the $n$ daily rainfalls, then $q$ lines each holding $l$ and $r$. For each question print the total rainfall on days $l$ to $r$. Run it on $8$ days of rain $4, 0, 7, 2, 0, 0, 5, 3$ with the questions $(1, 8)$, $(3, 5)$ and $(5, 6)$.
::: solution
```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    prefix = [0] * (n + 1)              # prefix[i] = a[1] + ... + a[i]
    for i in range(1, n + 1):
        prefix[i] = prefix[i - 1] + int(data[1 + i])
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        out.append(prefix[r] - prefix[l - 1])
    print("\n".join(map(str, out)))

main()
```

```console
$ printf '8 3\n4 0 7 2 0 0 5 3\n1 8\n3 5\n5 6\n' | python3 rain.py
21
9
0
```

The prefix list is $[0, 4, 4, 11, 13, 13, 13, 18, 21]$. The questions give $P_8 - P_0 = 21$, $P_5 - P_2 = 13 - 4 = 9$ and $P_6 - P_4 = 13 - 13 = 0$. Two details matter for speed in Python: the answers are collected in a list and printed with one `join` (calling `print` $2 \times 10^5$ times is slow), and the input is read all at once.
:::
:::

::: widget sequence
a: 5*sin(n) + 1
N: 30
mode: both
caption: The terms $a_n$ of a list (some positive, some negative) and their running totals $S_n$, which are the prefix sums $P_n$. The sum of any block of consecutive terms $a_l, \dots, a_r$ is the height difference $S_r - S_{l-1}$ between two points of the running-total graph: where the graph climbs, the block between has a positive sum; where it falls, negative. Find the longest stretch over which the running total ends where it started — that block sums to zero.
:::

The picture suggests a second use of prefix sums: questions about *which* ranges have a given sum become questions about *pairs of prefix sums* with a given difference — and pairs with a given difference are what the dictionary method of [[olympiad-problem-solving/reading-problems-and-limits#ex-fast]] counts.

::: example Counting ranges with a given sum {#ex-sum-k}
Count the pairs $l \le r$ for which $a_l + \dots + a_r = k$, for the list $3, 4, -7, 3, 1, 3, 1, -4, -2, -2$ and $k = 7$. The numbers may be negative, and $n$ may be $2 \times 10^5$.
::: solution
By [[#thm-range]], the range $l..r$ sums to $k$ exactly when $P_{l-1} = P_r - k$. So for each $r$ we count the earlier prefix sums $P_0, \dots, P_{r-1}$ equal to $P_r - k$, keeping a dictionary of how often each prefix sum has occurred.

```python
def count_sum_k(a, k):
    seen = {0: 1}          # prefix sum value -> how many times it has occurred
    prefix = 0
    count = 0
    for x in a:
        prefix += x
        count += seen.get(prefix - k, 0)   # earlier prefixes P[l-1] = P[r] - k
        seen[prefix] = seen.get(prefix, 0) + 1
    return count

a = [3, 4, -7, 3, 1, 3, 1, -4, -2, -2]
print(count_sum_k(a, 7))
```

Output:

```text
3
```

The three ranges are $[3, 4]$, $[3, 4, -7, 3, 1, 3]$ and $[3, 1, 3]$; a brute-force check over all $55$ ranges agrees. The dictionary starts with `{0: 1}` for the empty prefix $P_0$, so that ranges starting at the first item are found. The program is $O(n)$. With only non-negative numbers there would be a two-pointer solution too ([[#sec-two-pointers]]), but negative numbers break it; the prefix-sum method works for any integers.
:::
:::

The same idea works for any operation that can be "undone": sums (undone by subtraction), counts ("how many vowels between positions $l$ and $r$?" — keep a prefix count), and exclusive-or (undone by itself). It does *not* work directly for maximum and minimum, which cannot be undone; range-maximum questions need other structures, such as sparse tables and segment trees (see Laaksonen's *Guide to Competitive Programming* in the course references).

::: warning Off by one, and Python's negative indices
Decide once whether your positions are $0$-based or $1$-based, and give the prefix list one more entry than the data, with `prefix[0] = 0`. A common bug builds the list *without* the leading $0$ and computes `P[r-1] - P[l-2]`: for $l = 1$ the index is $-1$, which in most languages would crash but in Python silently means *the last element*, giving a wrong answer with no error ([[#ex-prefix-bug]]). Test every range formula on a range that starts at the first item and one that ends at the last.
:::

## Difference arrays {#sec-difference}

Prefix sums answer many *questions* about a list that does not change. The reverse situation is just as common: many *updates* — "add $v$ to every item from $l$ to $r$" — followed by one look at the final list. Doing each update item by item costs $O(n)$; the **difference array** does it in $O(1)$.

::: definition Difference array {#def-difference}
The **difference array** of $a_1, \dots, a_n$ is $d_1 = a_1$ and $d_i = a_i - a_{i-1}$ for $2 \le i \le n$. The prefix sums of $d$ give back $a$: $d_1 + \dots + d_i = a_i$.
:::

::: theorem Range update in constant time {#thm-diff-update}
Adding $v$ to every $a_i$ with $l \le i \le r$ changes the difference array in only two places: $d_l$ increases by $v$, and $d_{r+1}$ (if $r < n$) decreases by $v$.
:::

::: proof
For $l < i \le r$, both $a_i$ and $a_{i-1}$ increase by $v$, so their difference $d_i$ is unchanged; the same is true for $i < l$ and $i > r + 1$, where neither changes. At $i = l$, only $a_l$ increases, so $d_l$ increases by $v$. At $i = r + 1$, only $a_r$ (the subtracted term) increases, so $d_{r+1}$ decreases by $v$.
:::

So we can start from an all-zero difference array, apply each update with two assignments, and take prefix sums once at the end: $O(n + q)$ in total.

::: example Room bookings {#ex-bookings}
A study room is booked by groups for ranges of days: $3$ people on days $2$–$5$, $1$ person on days $4$–$8$, and $2$ people on days $1$–$3$. How many people use the room on each of days $1$ to $8$?
::: solution
```python
n = 8
bookings = [(2, 5, 3), (4, 8, 1), (1, 3, 2)]    # (first day, last day, people)

d = [0] * (n + 2)              # d[i] = change in the count on day i
for l, r, v in bookings:
    d[l] += v                  # v more people from day l ...
    d[r + 1] -= v              # ... until day r
count, people = 0, []
for day in range(1, n + 1):
    count += d[day]            # prefix sum of d
    people.append(count)
print(d[1:n + 1])
print(people)
```

Output:

```text
[2, 3, 0, -1, 0, -3, 0, 0]
[2, 5, 5, 4, 4, 1, 1, 1]
```

Read $d$ as a list of *changes*: $+2$ on day $1$ (the third group arrives), $+3$ on day $2$, $-1$ on day $4$ (the second group arrives, $+1$, and the third leaves, $-2$), $-3$ on day $6$. The second booking ends on the last day, so its $-1$ goes into the spare entry `d[9]`, which is why the list has $n + 2$ entries. The result matches a direct count, day by day. In a contest with $2 \times 10^5$ bookings of up to $2 \times 10^5$ days each, the direct method would need $4 \times 10^{10}$ steps and the difference array $4 \times 10^5$.
:::
:::

## Prefix sums in two dimensions {#sec-2d}

A map divided into squares records the number of trees in each square. How many trees are in a given rectangle of squares? The prefix-sum idea extends to grids, with one new ingredient: inclusion–exclusion.

::: definition Two-dimensional prefix sums {#def-prefix-2d}
For a grid $g$ with rows $0..R-1$ and columns $0..C-1$, let $P[i][j]$ be the sum of all $g[r][c]$ with $r < i$ and $c < j$ — the rectangle above and to the left of row $i$, column $j$. Then $P[0][j] = P[i][0] = 0$, and

$$
P[i+1][j+1] = g[i][j] + P[i][j+1] + P[i+1][j] - P[i][j].
$$ {#eq-2d-build}
:::

The rectangle "above" ($P[i][j+1]$) and the rectangle "to the left" ($P[i+1][j]$) overlap in the rectangle $P[i][j]$, which [[#eq-2d-build]] would otherwise count twice. The same reasoning, run backwards, gives the sum of any rectangle.

::: theorem Rectangle sums {#thm-rect}
The sum of $g[r][c]$ over $r_1 \le r \le r_2$ and $c_1 \le c \le c_2$ is

$$
P[r_2+1][c_2+1] - P[r_1][c_2+1] - P[r_2+1][c_1] + P[r_1][c_1].
$$
:::

::: proof
$P[r_2+1][c_2+1]$ counts every square in rows $0..r_2$ and columns $0..c_2$. Subtracting $P[r_1][c_2+1]$ removes rows $0..r_1-1$, and subtracting $P[r_2+1][c_1]$ removes columns $0..c_1-1$. The squares in *both* removed parts — rows $0..r_1-1$ and columns $0..c_1-1$ — have now been subtracted twice, so we add $P[r_1][c_1]$ back once. Every square inside the rectangle is counted once, and every square outside it is counted $1 - 1 = 0$ or $1 - 1 - 1 + 1 = 0$ times.
:::

::: example Trees on a map {#ex-trees}
For the grid below, build $P$ and find the number of trees in the whole map, in rows $1$–$2$ and columns $1$–$3$, and in rows $2$–$3$ and columns $0$–$1$ (all $0$-based).

| | col 0 | col 1 | col 2 | col 3 | col 4 |
|---|---|---|---|---|---|
| row 0 | 1 | 0 | 2 | 0 | 1 |
| row 1 | 0 | 3 | 1 | 0 | 0 |
| row 2 | 2 | 0 | 0 | 4 | 1 |
| row 3 | 0 | 1 | 2 | 0 | 3 |
::: solution
```python
g = [[1, 0, 2, 0, 1],
     [0, 3, 1, 0, 0],
     [2, 0, 0, 4, 1],
     [0, 1, 2, 0, 3]]
rows, cols = len(g), len(g[0])
# P[i][j] = sum of g[0..i-1][0..j-1]: an extra row and column of zeros
P = [[0] * (cols + 1) for _ in range(rows + 1)]
for i in range(rows):
    for j in range(cols):
        P[i + 1][j + 1] = g[i][j] + P[i][j + 1] + P[i + 1][j] - P[i][j]

def rect(r1, c1, r2, c2):
    """Sum of g[r][c] for r1 <= r <= r2, c1 <= c <= c2 (0-based, inclusive)."""
    return P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]

print(rect(0, 0, 3, 4), rect(1, 1, 2, 3), rect(2, 0, 3, 1))
for row in P:
    print(row)
```

Output:

```text
21 8 3
[0, 0, 0, 0, 0, 0]
[0, 1, 1, 3, 3, 4]
[0, 1, 4, 7, 7, 8]
[0, 3, 6, 9, 13, 15]
[0, 3, 7, 12, 16, 21]
```

The middle rectangle is $P[3][4] - P[1][4] - P[3][1] + P[1][1] = 13 - 3 - 3 + 1 = 8$, which is $3 + 1 + 0 + 0 + 0 + 4$ counted directly. Building $P$ costs $O(RC)$ and each rectangle $O(1)$. The list comprehension `[[0] * (cols + 1) for _ in range(rows + 1)]` creates separate rows; `[[0] * (cols + 1)] * (rows + 1)` would create one row shared $rows + 1$ times — a classic Python trap.
:::
:::

Difference arrays extend to two dimensions in the same way: to add $v$ to a rectangle, change four corners ($+v$, $-v$, $-v$, $+v$) and take two-dimensional prefix sums at the end.

::: quiz
A grid has $1000 \times 1000$ squares and there are $10^5$ rectangle questions. Roughly how many steps does the prefix-sum method take, compared with adding up each rectangle directly in the worst case?
- [x] About $10^6$ steps to build plus $10^5$ for the questions, against up to $10^{11}$
- [ ] About $10^{11}$ either way, because building $P$ looks at every square for every question
- [ ] About $10^5$, because building $P$ is free
::: solution
Building $P$ visits each of the $10^6$ squares once; each question is then four look-ups. Adding up directly may visit all $10^6$ squares for each of the $10^5$ questions, $10^{11}$ steps.
:::
:::

## Two pointers {#sec-two-pointers}

Prefix sums turn range questions into arithmetic. The second technique of this chapter turns some searches over *pairs of positions* into a single linear scan, by moving two positions through an array in a coordinated way.

Consider a sorted list and a target: is there a pair of items, at different positions, that adds up to the target? Comparing all pairs is $O(n^2)$; binary-searching for each item's partner is $O(n \log n)$. Two pointers do it in $O(n)$.

::: algorithm Two pointers for a pair sum {#alg-pair-sum}
**Input:** a sorted list $a_0 \le \dots \le a_{n-1}$ and a target $T$. **Output:** positions $i < j$ with $a_i + a_j = T$, or "none".

```text
i = 0, j = n − 1
while i < j
    s = a[i] + a[j]
    if s = T then return (i, j)
    if s < T then i = i + 1          // a[i] cannot be in any pair
    else j = j − 1                   // a[j] cannot be in any pair
return none
```
:::

::: theorem The pair-sum scan is correct {#thm-pair-sum}
[[#alg-pair-sum]] finds a pair summing to $T$ whenever one exists, after at most $n - 1$ iterations.
:::

::: proof
*Invariant:* every pair $(p, q)$ with $p < q$ and $a_p + a_q = T$ has $i \le p$ and $q \le j$ — no solution has been skipped. It holds at the start. Suppose it holds and $s = a_i + a_j < T$. For any $q$ with $i < q \le j$, $a_i + a_q \le a_i + a_j < T$, since the list is sorted; so $a_i$ belongs to no solution inside the window, and moving $i$ on skips nothing. Symmetrically, if $s > T$ then $a_p + a_j \ge a_i + a_j > T$ for every $p$ with $i \le p < j$, and $a_j$ can be dropped. Each iteration moves one pointer and $j - i$ starts at $n - 1$ and decreases by $1$ each time, so there are at most $n - 1$ iterations. If a solution exists, the window can never shrink past it, so the loop finds a pair before $i$ meets $j$.
:::

::: example Finding a pair {#ex-pair}
Trace [[#alg-pair-sum]] on the list $2, 5, 8, 11, 13, 17, 20, 26$ with $T = 30$, and run it with $T = 4$ as well.
::: solution
```python
def find_pair(a, target):
    """a is sorted. Return positions i < j with a[i] + a[j] == target, or None."""
    i, j = 0, len(a) - 1
    steps = 0
    while i < j:
        steps += 1
        s = a[i] + a[j]
        if s == target:
            return i, j, steps
        if s < target:
            i += 1          # a[i] is too small even with the largest partner
        else:
            j -= 1          # a[j] is too large even with the smallest partner
    return None

a = [2, 5, 8, 11, 13, 17, 20, 26]
print(find_pair(a, 30))
print(find_pair(a, 4))
```

Output:

```text
(4, 5, 7)
None
```

| step | $i$ | $j$ | $a_i + a_j$ | action |
|---|---|---|---|---|
| 1 | 0 | 7 | $2 + 26 = 28$ | too small: $i$ moves |
| 2 | 1 | 7 | $5 + 26 = 31$ | too big: $j$ moves |
| 3 | 1 | 6 | $5 + 20 = 25$ | too small |
| 4 | 2 | 6 | $8 + 20 = 28$ | too small |
| 5 | 3 | 6 | $11 + 20 = 31$ | too big |
| 6 | 3 | 5 | $11 + 17 = 28$ | too small |
| 7 | 4 | 5 | $13 + 17 = 30$ | found |

For $T = 4$ the only way to make $4$ would use $2$ twice, which is not allowed ($i < j$), so the pointers meet and the answer is `None`. The pair-pointer loop is the same pattern as the boats of [[olympiad-problem-solving/sorting-and-greedy#ex-boats]].
:::
:::

### Sliding windows

In the second form of the technique, both pointers move to the *right*. They mark the two ends of a **window** — a block of consecutive items — that grows at its right end and shrinks at its left end.

::: algorithm Sliding window {#alg-window}
**Input:** a list $a_0, \dots, a_{n-1}$ of **non-negative** numbers and a budget $B$. **Output:** the length of the longest block of consecutive items with total at most $B$.

```text
best = 0, total = 0, left = 0
for right = 0 to n − 1
    total = total + a[right]               // grow the window on the right
    while total > B
        total = total − a[left]            // shrink it from the left
        left = left + 1
    best = max(best, right − left + 1)     // a[left..right] is within budget
return best
```
:::

*Why it is correct.* For each `right`, after the inner loop, `left` is the smallest position for which the block from `left` to `right` is within budget. This relies on the numbers being non-negative: removing items from the left can only lower the total, and extending a block can only raise it. So if a block starting at `left - 1` was too expensive when it ended at some earlier `right`, it is still too expensive now, and `left` never needs to move back. *Why it is $O(n)$.* `right` moves $n$ times and `left` moves at most $n$ times in total over the whole run, so the inner loop runs at most $n$ times *altogether*, even though it is nested inside the outer loop. Counting the total movement of the pointers, rather than multiplying the loop sizes, is the standard way to analyse two-pointer algorithms.

::: example The longest affordable run {#ex-window}
A market stall sells items in a row, priced $4, 2, 1, 3, 6, 1, 1, 2, 5$. You want to buy a run of neighbouring items for at most $B$ pounds. What is the longest run you can buy for $B = 7$, $B = 10$ and $B = 0$?
::: solution
```python
def longest_within(a, budget):
    """Longest run of consecutive items (all >= 0) with total <= budget."""
    best, total, left = 0, 0, 0
    for right in range(len(a)):
        total += a[right]                  # extend the window to the right
        while total > budget:              # too expensive: shrink from the left
            total -= a[left]
            left += 1
        best = max(best, right - left + 1)
    return best

prices = [4, 2, 1, 3, 6, 1, 1, 2, 5]
print(longest_within(prices, 7), longest_within(prices, 10), longest_within(prices, 0))
```

Output:

```text
3 4 0
```

For $B = 7$ a longest run is $2, 1, 3$ (total $6$) — no four neighbours cost $7$ or less. For $B = 10$ it is $4, 2, 1, 3$ or $6, 1, 1, 2$ (total $10$). For $B = 0$ every single item already costs too much; the window becomes empty ($left = right + 1$), its length is $0$, and the answer is $0$. All three answers agree with a brute-force check over all blocks.
:::
:::

::: widget tracer
code: a = [4, 2, 1, 3, 6, 1, 1, 2, 5] | budget = 7 | best = 0 | total = 0 | left = 0 | for right in range(len(a)): |     total = total + a[right] |     while total > budget: |         total = total - a[left] |         left = left + 1 |     best = max(best, right - left + 1) | print(best)
vars: right, left, total, best
table: changes
caption: The sliding window of [[#ex-window]] with budget $7$, one line at a time. In the trace table, `right` goes up by one on every pass of the `for` loop, while `left` only ever goes up, sometimes several times in a row and sometimes not at all. Count how many times `left` changes in the whole run — never more than the length of the list, which is why the nested loops cost $O(n)$ and not $O(n^2)$.
:::

::: quiz
Why does the sliding window of [[#alg-window]] fail if some prices may be negative?
- [ ] Because Python cannot add negative numbers to `total`
- [x] Because removing an item from the left might *increase* the total, so a window that was too expensive could become affordable by growing on the right
- [ ] Because the window could become longer than the list
::: solution
With a negative item, a longer block can be cheaper than a shorter one, so "too expensive now" no longer means "too expensive for every larger block", and the left pointer may need to move back. Problems with negative numbers need prefix sums and other tools — for example, sorting the prefix sums or using a dictionary as in [[#ex-sum-k]].
:::
:::

::: history Summed-area tables
Two-dimensional prefix sums were introduced to computer graphics by Franklin Crow in 1984 under the name **summed-area tables**, as a way to blur and filter textures quickly: the average colour of any rectangle of a texture could be found with four look-ups, whatever the rectangle's size. In 2001 Paul Viola and Michael Jones used the same idea, which they called the **integral image**, in a face detector fast enough to run on video: it compared the brightness of thousands of rectangles in every frame, each in constant time. The one-dimensional idea is much older — running totals are as old as bookkeeping.
:::

## Where this leads {#sec-next}

Prefix sums appear inside many later algorithms: [[olympiad-problem-solving/dynamic-programming-problems]] uses them to compute the cost of an interval in $O(1)$ in interval DP, and to speed up transitions that sum over a range of earlier states. Prefix counts modulo $m$ connect to [[olympiad-problem-solving/number-theory-for-contests]]. When the list *changes* between questions, prefix sums no longer suffice, and data structures such as Fenwick trees and segment trees take over; Laaksonen's *Guide to Competitive Programming* in the references is a good place to learn them next.

::: summary
- Prefix sums $P_0 = 0$, $P_i = P_{i-1} + a_i$ take $O(n)$ to build; then any range sum is $P_r - P_{l-1}$ in $O(1)$.
- "How many ranges have sum $k$?" becomes "how many earlier prefix sums equal $P_r - k$?", counted with a dictionary that starts with $\{0: 1\}$.
- A difference array applies "add $v$ to positions $l..r$" with two changes; one prefix-sum pass at the end gives the final list.
- In two dimensions, build $P$ with inclusion–exclusion and answer any rectangle with four look-ups.
- Two pointers moving towards each other find pairs in a sorted list in $O(n)$; an invariant shows no solution is skipped.
- A sliding window (both pointers moving right) finds the best block of consecutive non-negative items in $O(n)$; analyse it by the total movement of the pointers.
- Watch the indices: a leading $0$ in the prefix list, and no accidental negative indices in Python.
:::

## Exercises

::: exercise A range by hand {level=1 check="0"}
For the list $3, -1, 4, 1, -5, 9$ (positions $1$ to $6$), write out $P_0, \dots, P_6$ and use [[#thm-range]] to find $a_3 + a_4 + a_5$. (Enter the sum.)
::: solution
$P = 0, 3, 2, 6, 7, 2, 11$. Then $a_3 + a_4 + a_5 = P_5 - P_2 = 2 - 2 = 0$, which agrees with $4 + 1 - 5 = 0$.
:::
:::

::: exercise Three updates {level=1 check="6"}
A list of $10$ zeros (positions $1$ to $10$) receives three updates: add $2$ to positions $1$–$6$; add $5$ to positions $4$–$10$; add $-1$ to positions $3$–$4$. Using a difference array, find the final value at position $4$. (Enter the value.)
::: solution
The difference array gets $+2$ at $1$, $-2$ at $7$; $+5$ at $4$, $-5$ at $11$; $-1$ at $3$, $+1$ at $5$. The prefix sums up to position $4$ are $2$, $2$, $2 - 1 = 1$, $1 + 5 = 6$. The final list is $2, 2, 1, 6, 7, 7, 5, 5, 5, 5$, and position $4$ holds $6$ (it is in all three ranges: $2 + 5 - 1$).
:::
:::

::: exercise Four look-ups {level=1 check="11"}
In [[#ex-trees]], use the printed table of $P$ to find the number of trees in rows $1$–$3$ and columns $2$–$4$. (Enter the number.)
::: solution
By [[#thm-rect]] with $r_1 = 1$, $r_2 = 3$, $c_1 = 2$, $c_2 = 4$:

$$
P[4][5] - P[1][5] - P[4][2] + P[1][2] = 21 - 4 - 7 + 1 = 11.
$$

Counting directly, the three rows of the rectangle hold $1 + 0 + 0$, $0 + 4 + 1$ and $2 + 0 + 3$ trees, a total of $11$.
:::
:::

::: exercise Find the bug {#ex-prefix-bug level=2}
This code builds prefix sums without a leading zero. `range_sum(2, 3)` correctly gives $5$, but `range_sum(1, 3)` prints $-2$ instead of $10$, and Python reports no error. Explain and fix.

```python
a = [5, 1, 4, 2]
P = []
total = 0
for x in a:
    total += x
    P.append(total)          # P = [5, 6, 10, 12]

def range_sum(l, r):         # 1-based, inclusive
    return P[r - 1] - P[l - 2]

print(range_sum(2, 3), range_sum(1, 3))
```
::: solution
For $l = 1$ the code reads `P[-1]`, which in Python is the *last* element, $12$, so it computes $10 - 12 = -2$. In C++ the same mistake would read memory before the array — undefined behaviour. Fix it by storing the empty prefix: `P = [0]`, append as before (so $P = [0, 5, 6, 10, 12]$ and `P[i]` is the sum of the first `i` items), and return `P[r] - P[l - 1]`. Then `range_sum(1, 3)` is $10 - 0 = 10$.
:::
:::

::: exercise Divisible ranges {level=2 check="7"}
Count the blocks of consecutive items of $4, 5, 0, -2, -3, 1$ whose sum is divisible by $5$, in $O(n)$ time. (Enter the count.)
::: hint
A block $l..r$ has sum divisible by $5$ exactly when $P_r$ and $P_{l-1}$ leave the same remainder on division by $5$.
:::
::: solution
Count, for each remainder, how many prefix sums so far have it; each new prefix pairs with all earlier prefixes with the same remainder.

```python
def count_divisible(a, k):
    counts = [0] * k           # counts[m] = number of prefixes with P % k == m
    counts[0] = 1              # the empty prefix P[0] = 0
    prefix, total = 0, 0
    for x in a:
        prefix = (prefix + x) % k          # Python's % is never negative for k > 0
        total += counts[prefix]
        counts[prefix] += 1
    return total

print(count_divisible([4, 5, 0, -2, -3, 1], 5))
```

```text
7
```

The prefix sums are $0, 4, 9, 9, 7, 4, 5$, with remainders $0, 4, 4, 4, 2, 4, 0$. Remainder $4$ occurs $4$ times ($\binom{4}{2} = 6$ pairs) and remainder $0$ twice ($1$ pair): $7$ blocks. In C++ the remainder of a negative number is negative, so the line would need `((prefix + x) % k + k) % k`.
:::
:::

::: exercise Pairs with a small sum, in linear time {level=2}
[[olympiad-problem-solving/reading-problems-and-limits]] asked for the number of pairs $i < j$ with $a_i + a_j \le K$, and solved it with sorting and binary search. After sorting, replace the binary searches with two pointers. Check that $4, 1, 6, 3, 2$ with $K = 7$ gives $7$.
::: solution
After sorting, if $a_i + a_j \le K$ then $a_i + a_q \le K$ for every $q$ between $i + 1$ and $j$, so $a_i$ forms $j - i$ pairs with the items up to $j$, and we can move $i$ on. If $a_i + a_j > K$, then $a_j$ is too big for every remaining partner, and we move $j$ down.

```python
def count_at_most(a, k):
    a = sorted(a)
    i, j = 0, len(a) - 1
    count = 0
    while i < j:
        if a[i] + a[j] <= k:
            count += j - i     # a[i] pairs with every a[i+1..j]
            i += 1
        else:
            j -= 1             # a[j] is too big for every remaining partner
    return count

print(count_at_most([4, 1, 6, 3, 2], 7))
```

```text
7
```

The scan is $O(n)$ after the $O(n \log n)$ sort. It agreed with the brute-force double loop on $3000$ random tests.
:::
:::

::: exercise At most two kinds {level=3 check="6"}
A row of fruit trees is described by a string, one letter per tree type: `abaccbcbbad`. You may pick from a block of consecutive trees containing at most two types. Write a sliding-window program for the longest such block. (Enter its length.)
::: solution
Keep a dictionary of how many trees of each type are in the window; when a third type enters, shrink from the left until only two remain.

```python
def longest_two_kinds(s):
    count = {}                     # letter -> how many times it is in the window
    best, left = 0, 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        while len(count) > 2:      # three kinds: shrink from the left
            out = s[left]
            count[out] -= 1
            if count[out] == 0:
                del count[out]
            left += 1
        best = max(best, right - left + 1)
    return best

print(longest_two_kinds("abaccbcbbad"))
```

```text
6
```

The block is `ccbcbb` (positions $3$–$8$). The window works because the condition is monotone: if a block has at most two types, so does every block inside it. Each pointer moves at most $n$ times, so the program is $O(n)$.
:::
:::

::: exercise The best block {level=3 check="10"}
Find the largest sum of a non-empty block of consecutive items of $2, -5, 6, -2, -1, 7, -9, 4$ in $O(n)$ time, using prefix sums. (Enter the largest sum.)
::: hint
The best block ending at position $r$ has sum $P_r - \min_{l < r} P_l$.
:::
::: solution
As we move along, keep the smallest prefix sum seen so far (starting with $P_0 = 0$).

```python
def max_subarray(a):
    best = a[0]
    prefix, smallest = 0, 0        # smallest earlier prefix (P[0] = 0)
    for x in a:
        prefix += x
        best = max(best, prefix - smallest)
        smallest = min(smallest, prefix)
    return best

print(max_subarray([2, -5, 6, -2, -1, 7, -9, 4]))
print(max_subarray([-3, -1, -4]))
```

```text
10
-1
```

The best block is $6, -2, -1, 7$, with sum $10$. The order of the two updates matters: `smallest` is updated *after* it is used, so the block is never empty — for an all-negative list the answer is the largest single item, $-1$, not $0$. (This is equivalent to Kadane's algorithm, written in terms of prefix sums.) A brute-force check over all $36$ blocks gives $10$ as well.
:::
:::

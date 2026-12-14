The heights of six plants in a school greenhouse are $171, 158, 183, 165, 149$ and $162$ millimetres. Which two plants are closest in height? You could compare every pair — there are $15$ — and keep the smallest difference. But if you first write the heights in order, $149, 158, 162, 165, 171, 183$, the answer jumps out: the closest pair must stand next to each other in the sorted list, and the smallest of the five neighbouring gaps is $165 - 162 = 3$.

For six plants the saving is small. For $2 \times 10^5$ plants it is the difference between $2 \times 10^{10}$ comparisons and a sort plus one pass — between failing and passing. Sorting is the single most useful first step in contest programming: it puts related items next to each other, it makes binary search possible, and it is the starting point of most **greedy** algorithms, which build a solution by making the choice that looks best at each step and never reconsidering.

This chapter shows how to use sorting as a first step, how to sort by any order a problem needs, how to **binary search on the answer** when a problem asks for "the largest value that still works", and how to design greedy algorithms — and, just as important, how to prove that a greedy choice is correct with an **exchange argument** before trusting it. You met greedy algorithms in [[algorithms-2/greedy-algorithms]]; here we apply them to contest problems, where a wrong greedy idea is the most common reason for a Wrong Answer.

## Sorting as a first step {#sec-sort-first}

Python's built-in `sorted(xs)` (a new list) and `xs.sort()` (in place) take $O(n \log n)$ time, and in contests you should always use them rather than writing your own sort. They are fast because they are written in C, and they are **stable**: items that compare equal keep their original order.

::: theorem Neighbours in sorted order {#thm-neighbours}
Let $b_1 \le b_2 \le \dots \le b_n$ be a list of numbers in sorted order, with $n \ge 2$. Then the smallest difference between two different positions, $\min_{i < j} (b_j - b_i)$, equals the smallest difference between neighbours, $\min_{1 \le i < n} (b_{i+1} - b_i)$.
:::

::: proof
Every neighbouring difference is one of the differences $b_j - b_i$, so the minimum over all pairs is at most the minimum over neighbours. Conversely, for any $i < j$, the difference $b_j - b_i$ is the sum of the neighbouring differences $(b_{i+1} - b_i) + (b_{i+2} - b_{i+1}) + \dots + (b_j - b_{j-1})$. All of these are $\ge 0$, so the sum is at least any one of them, and in particular at least the smallest neighbouring difference. So the minimum over all pairs is also at least the minimum over neighbours.
:::

::: example The closest plants {#ex-gap}
Read $n$ and $n$ heights, and print the smallest difference between two plants. Run it on the six plants above.
::: solution
```python
import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = sorted(int(x) for x in data[1:1 + n])
    print(min(h[i + 1] - h[i] for i in range(n - 1)))

main()
```

```console
$ echo "6 171 158 183 165 149 162" | python3 gap.py
3
```

The sort costs $O(n \log n)$ and the pass $O(n)$, so the whole program is $O(n \log n)$ — about $3.6 \times 10^6$ steps for $n = 2 \times 10^5$. By [[#thm-neighbours]] the answer is correct. Sorting the values loses the information about which plant was which; if the problem asked for the plants' *positions*, we would sort pairs `(height, position)` instead.
:::
:::

Sorting helps whenever *order does not matter in the question but would help in the answer*: counting distinct values (equal values become neighbours), finding the median, checking whether two lists contain the same items, merging overlapping intervals, or pairing the smallest item of one list with the smallest of another.

## Sorting by a custom key {#sec-key}

Contest problems often specify an unusual order: "rank the teams by points, highest first; break ties by time, lowest first; then alphabetically by name". Python's `sorted` takes a **key** function, applied to each item, and sorts by the keys instead of the items ([[programming-techniques/higher-order-functions]]).

::: definition Lexicographic order of tuples {#def-lex}
Python compares tuples **lexicographically**: $(a_1, a_2, \dots) < (b_1, b_2, \dots)$ when $a_1 < b_1$, or when $a_1 = b_1$ and the rest of the first tuple is smaller than the rest of the second, and so on. A key that returns a tuple therefore sorts by the first component, breaks ties with the second, and so on.
:::

To sort a component in *descending* order while the others stay ascending, negate it (for numbers), or rely on stability and sort several times, least important key first.

::: example A leaderboard {#ex-leaderboard}
Five contestants have names, points and total minutes. Rank them by points (more is better), then by minutes (fewer is better), then by name.
::: solution
```python
results = [("Ravi", 300, 41), ("Mei", 300, 37), ("Ola", 250, 20),
           ("Ben", 300, 37), ("Ana", 250, 55)]
# more points first; then less time; then alphabetical
ranking = sorted(results, key=lambda r: (-r[1], r[2], r[0]))
for place, (name, points, minutes) in enumerate(ranking, start=1):
    print(place, name, points, minutes)
```

Output:

```text
1 Ben 300 37
2 Mei 300 37
3 Ravi 300 41
4 Ola 250 20
5 Ana 250 55
```

The key for Mei is $(-300, 37, \text{"Mei"})$ and for Ben $(-300, 37, \text{"Ben"})$: they tie on the first two components and "Ben" < "Mei" decides. Ola has fewer minutes than anyone, but points come first, so she is fourth. Writing `-r[1]` turns "more points first" into "smaller key first".
:::
:::

Sometimes the order is defined by comparing two items directly rather than by a key — for example "put $a$ before $b$ if the string $a + b$ is larger than $b + a$" ([[#ex-largest]]). Python accepts such a **comparison function** through `functools.cmp_to_key`. The comparison must be consistent (a genuine order), or the sort's result is meaningless.

## Binary search on the answer {#sec-bsearch}

Binary search ([[algorithms-1/binary-search]]) finds a value in a sorted list in $O(\log n)$ steps. Contest problems use the same idea in a more powerful way: to find the *answer itself* when we cannot compute it directly but can easily *check* whether a proposed value works.

Here is a typical problem. A drama club has four ribbons of lengths $23$, $17$, $40$ and $12$ cm. They need $k = 7$ pieces, all of the same whole-number length, cut from the ribbons (leftovers are thrown away; pieces cannot be joined). What is the longest possible length of a piece?

Computing the answer directly is awkward. But *checking* a proposed length $L$ is easy: ribbon $r$ yields $\lfloor r / L \rfloor$ pieces, so the total is $p(L) = \sum \lfloor r_i / L \rfloor$, and $L$ works when $p(L) \ge k$. And the check has a crucial property: if a length works, every shorter length works too.

::: definition Monotone predicate {#def-monotone}
A yes/no question $P(x)$ about integers $x$ is **monotone** (decreasing) if $P(x)$ true implies $P(x')$ true for every $x' < x$. Its values then look like `yes yes … yes no no … no` as $x$ increases, and the **boundary** is the largest $x$ with $P(x)$ true.
:::

::: widget plot
f: floor(23/x) + floor(17/x) + floor(40/x) + floor(12/x)
x: 1, 41
y: 0, 30
hlines: 7
labels: p(L)
caption: The number of pieces $p(L)$ of length $L$ that the four ribbons yield, against $L$. The staircase never goes up as $L$ grows, so the question "is $p(L) \ge 7$?" is monotone: the answer is yes up to $L = 11$ (where $p = 2 + 1 + 3 + 1 = 7$) and no from $L = 12$ on (where $p = 6$). Binary search finds this boundary by evaluating $p$ at only about $\log_2 40 \approx 5$ points instead of all $40$. Imagine the horizontal line moving up to $k = 11$: the boundary moves left to $L = 7$.
:::

::: algorithm Binary search for the largest value that works {#alg-bsearch-answer}
**Input:** a monotone predicate $P$ and bounds $lo \le hi$ with $P(lo)$ true (or $lo$ a safe default). **Output:** the largest $x$ in $[lo, hi]$ with $P(x)$ true.

```text
while lo < hi
    mid = ⌊(lo + hi + 1) / 2⌋          // round up
    if P(mid) then lo = mid            // the answer is mid or larger
    else hi = mid − 1                  // the answer is smaller than mid
return lo
```
:::

*Why it is correct.* The loop keeps the invariant "the answer lies in $[lo, hi]$": if $P(mid)$ holds, then by monotonicity the boundary is at least $mid$; if not, then $P$ is false from $mid$ onwards and the boundary is below $mid$. *Why it stops.* Because $mid$ is rounded up, $lo < mid \le hi$ whenever $lo < hi$, so each iteration makes the interval strictly shorter; it roughly halves it, so there are $O(\log(hi - lo))$ iterations. The rounding matters: with $mid$ rounded down, an interval like $[7, 8]$ would give $mid = 7$, and if $P(7)$ holds the assignment $lo = 7$ changes nothing — an infinite loop ([[#ex-bs-bug]]).

::: widget tracer
code: r = [23, 17, 40, 12] | k = 11 | lo = 0 | hi = 40 | while lo < hi: |     mid = (lo + hi) // 2 |     p = 0 |     for x in r: |         p = p + x // mid |     if p >= k: |         lo = mid |     else: |         hi = mid - 1 | print(lo)
vars: lo, hi, mid, p
table: changes
maxsteps: 300
caption: The ribbon search of [[#ex-ribbons]] with $k = 11$ — but with `mid` rounded **down**. Step through and watch the interval $[lo, hi]$ shrink: $[0, 40]$, $[0, 19]$, $[0, 8]$, $[4, 8]$, $[6, 8]$, $[7, 8]$. Then $mid = 7$ works, `lo = mid` sets `lo` to $7$ again, and nothing changes any more: the tracer stops after 300 steps of a loop that would run for ever. Rounding up, `(lo + hi + 1) // 2`, would test $8$ instead and finish with $lo = hi = 7$.
:::

::: example The longest ribbon pieces {#ex-ribbons}
Implement [[#alg-bsearch-answer]] for the ribbon problem and find the answer for $k = 7$, $k = 11$ and $k = 100$.
::: solution
```python
def pieces(ribbons, length):
    return sum(r // length for r in ribbons)

def longest_piece(ribbons, k):
    lo, hi = 0, max(ribbons)        # pieces(lo) >= k is assumed (length 0 = "no pieces")
    while lo < hi:
        mid = (lo + hi + 1) // 2    # round up, so that lo = mid makes progress
        if pieces(ribbons, mid) >= k:
            lo = mid                # mid works: the answer is mid or more
        else:
            hi = mid - 1            # mid fails: the answer is less than mid
    return lo

ribbons = [23, 17, 40, 12]
print(longest_piece(ribbons, 7), longest_piece(ribbons, 11), longest_piece(ribbons, 100))
print([pieces(ribbons, L) for L in range(5, 12)])
```

Output:

```text
11 7 0
[17, 13, 11, 10, 8, 8, 7]
```

For $k = 100$ no positive length works (the ribbons total only $92$ cm), and the function returns $0$, which the problem would treat as "impossible". Since `mid` is at least $1$ whenever $lo < hi$, the program never divides by $0$. The check costs $O(n)$ and there are about $\log_2(\max r_i)$ checks; with $n = 2 \times 10^5$ ribbons up to $10^9$ cm long, that is about $30 \times 2 \times 10^5 = 6 \times 10^6$ steps. We confirmed the answers by trying every length.
:::
:::

The power of the method is that the check can be anything we can compute quickly — often a greedy algorithm. Recognise the pattern by the phrases "the maximum value such that …", "the minimum time in which …", "the largest possible smallest …".

::: example Spacing the chargers {#ex-chargers}
A street has $n$ possible positions (in metres) for electric-car chargers, and the council will install $k$ of them. To spread them out, it wants the smallest distance between two installed chargers to be as large as possible. Find that distance for positions $1, 2, 8, 4, 9$ with $k = 3$, and for $0, 10, 20, 30, 33, 60$ with $k = 4$.
::: solution
Let $P(g)$ be "we can choose $k$ positions at least $g$ apart". It is monotone: positions $g$ apart are also $g'$ apart for any $g' < g$. To check $P(g)$, sort the positions and go from left to right, installing a charger at the first position and then at every position at least $g$ beyond the last installed one. If this greedy scan installs at least $k$, the answer is yes.

```python
def can_place(pos, k, gap):
    """Greedy: can k chargers be placed at least gap apart? (pos is sorted)"""
    count, last = 1, pos[0]            # always use the first position
    for p in pos[1:]:
        if p - last >= gap:
            count += 1
            last = p
    return count >= k

def best_gap(pos, k):
    pos = sorted(pos)
    lo, hi = 1, pos[-1] - pos[0]       # the answer lies in [lo, hi]
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if can_place(pos, k, mid):
            lo = mid
        else:
            hi = mid - 1
    return lo

print(best_gap([1, 2, 8, 4, 9], 3))
print(best_gap([0, 10, 20, 30, 33, 60], 4))
```

Output:

```text
3
13
```

For the first street, chargers at $1, 4, 8$ (or $1, 4, 9$) are at least $3$ apart; for $g = 4$ the scan takes $1$, then $8$, and runs out. For the second, $g = 13$ gives $0, 20, 33, 60$; with $g = 14$ the scan takes $0, 20$ and must skip $30$ and $33$. *Why the greedy check is right:* among all ways to place chargers $g$ apart, taking the leftmost available position can never hurt, because it leaves the most room for the rest — an argument of exactly the kind formalised in the next section. Both answers agree with a brute-force search over all sets of $k$ positions. Total time: $O(n \log n)$ to sort plus $O(n \log D)$ for the search, where $D$ is the length of the street.
:::
:::

::: quiz
Which of these questions are monotone in $x$, so that binary search on $x$ works?
- [x] "Can all the parcels be delivered within $x$ hours by these vans?"
- [x] "Do at least $k$ numbers in the list exceed $x$?"
- [ ] "Is $x$ a prime number?"
- [ ] "Is $x^2 \bmod 7 = 2$?"
::: solution
More hours never makes delivery impossible, so the first is monotone (increasing: `no … no yes … yes`; binary search for the *smallest* $x$ that works). As $x$ grows, fewer numbers exceed it, so the second is monotone (decreasing). Primes and squares modulo $7$ switch between yes and no irregularly, so binary search would give nonsense.
:::
:::

## Greedy algorithms and exchange arguments {#sec-greedy}

A **greedy algorithm** builds a solution step by step, at each step taking the choice that looks best right now and never undoing it. Greedy algorithms are short and fast — usually a sort followed by a single pass — and that makes them tempting. The trouble is that most greedy ideas are wrong: [[olympiad-problem-solving/brute-force-and-search]] ended with a coin system in which "take the largest coin" fails. A greedy solution is only as good as the argument that it is right.

The most common argument in contest problems is the **exchange argument**.

::: definition Exchange argument {#def-exchange}
An **exchange argument** shows that a greedy choice is safe: take *any* optimal solution that does not make the greedy choice, and show that it can be changed (by exchanging two elements, swapping two neighbours, or similar) into a solution that *does* make the greedy choice and is no worse. Then some optimal solution agrees with the greedy choice, and repeating the argument step by step shows that the whole greedy solution is optimal.
:::

### Shortest job first

A school printer has $n$ jobs waiting; job $i$ takes $t_i$ minutes. Jobs are printed one at a time, and the **completion time** of a job is the moment it finishes. In what order should the jobs be printed to make the total (equivalently, the average) of the completion times as small as possible?

::: theorem Shortest job first is optimal {#thm-spt}
Printing the jobs in increasing order of $t_i$ minimises the total completion time.
:::

::: proof
Take any order in which some job $i$ is printed immediately before a job $j$ with $t_i > t_j$. Let $C$ be the time at which job $i$ starts. Swapping $i$ and $j$ changes only their own completion times — every job before them is unaffected, and every job after them still starts at $C + t_i + t_j$. Before the swap they finish at $C + t_i$ and $C + t_i + t_j$; after it, at $C + t_j$ and $C + t_j + t_i$. The total falls by $(C + t_i) - (C + t_j) = t_i - t_j > 0$. So any order that is not sorted can be strictly improved, and an optimal order — which exists, since there are finitely many orders — must be sorted. All sorted orders give the same total (they differ only in the order of equal times), so every sorted order is optimal.
:::

::: example Five print jobs {#ex-spt}
The jobs take $5, 2, 8, 1, 4$ minutes. Find the smallest total completion time, and compare it with printing them in the given order.
::: solution
Sorted, the times are $1, 2, 4, 5, 8$, so the completion times are the running totals $1, 3, 7, 12, 20$, which sum to $43$. In the given order the completion times are $5, 7, 15, 16, 20$, which sum to $63$. A brute-force search over all $5! = 120$ orders confirms that $43$ is the minimum (and that the worst order, longest first, gives $77$).

```python
from itertools import accumulate
print(sum(accumulate(sorted([5, 2, 8, 1, 4]))))
```

```text
43
```

`accumulate` produces the running totals $1, 3, 7, 12, 20$. The job that is printed first is waited for by all $5$ jobs (including itself), the second by $4$, and so on; the total is $5t_{(1)} + 4t_{(2)} + \dots + 1 \cdot t_{(5)}$, so the shortest job should get the largest multiplier.
:::
:::

### Pairing for boats

The adjacent-swap argument works for ordering problems. For *pairing* problems the exchange is between partners.

::: example Rowing boats {#ex-boats}
A rowing club takes $n$ people across a lake. Each boat holds at most two people, with a total weight of at most $W$. Find the fewest boats needed for weights $70, 50, 80, 50, 40, 90$ kg with $W = 130$, and prove the method correct.
::: solution
**Greedy:** sort the weights. Repeatedly take the heaviest person still on the shore; if the lightest can go with them, send both, otherwise send the heaviest alone.

```python
def boats(weights, limit):
    w = sorted(weights)
    i, j = 0, len(w) - 1           # lightest and heaviest still on the shore
    count = 0
    while i <= j:
        if i < j and w[i] + w[j] <= limit:
            i += 1                 # the lightest goes with the heaviest
        j -= 1                     # the heaviest leaves in this boat
        count += 1
    return count

print(boats([70, 50, 80, 50, 40, 90], 130))
print(boats([70, 50, 80, 50, 40, 90], 100))
```

Output:

```text
3
5
```

With $W = 130$ the boats are $90 + 40$, $80 + 50$, $70 + 50$. With $W = 100$, the people of $90$, $80$ and $70$ kg must each go alone, and the other three need two more boats ($50 + 40$ and $50$): five in all.

**Proof (exchange argument).** Let $h$ be the heaviest and $l$ the lightest person. If $l + h > W$, nobody can share with $h$, so $h$ is alone in *every* solution, and the greedy step agrees. Otherwise, take any optimal solution in which $h$ and $l$ are not together.

- If $h$ shares with $x$ and $l$ with $y$: swap $x$ and $l$. The new boat $h + l$ is fine since $l + h \le W$, and $x + y \le x + h \le W$ because $y \le h$. Same number of boats.
- If $h$ shares with $x$ and $l$ is alone: swap to $h + l$ and $x$ alone — same number.
- If $h$ is alone and $l$ is with $y$: make it $h + l$ and $y$ alone — same number.
- If both are alone: put them together — one boat fewer, impossible for an optimal solution.

So some optimal solution puts $h$ with $l$, exactly as greedy does, and the rest of the people form a smaller instance of the same problem; by induction greedy is optimal on that too. A stress test against a brute-force search on $3000$ random small cases agreed. The running time is $O(n \log n)$ for the sort and $O(n)$ for the loop, which uses the two-pointer technique of [[olympiad-problem-solving/prefix-sums-and-two-pointers]].
:::
:::

::: warning A greedy rule that looks right
"Choose the best-looking option first" is not a proof. Ordering jobs by *deadline* minimises the maximum lateness, but ordering them by *length* does not; pairing the heaviest with the *lightest* is optimal for boats, but pairing each person with the heaviest partner who fits is a different rule that needs its own proof. Before submitting a greedy solution, either write an exchange argument or — at the very least — stress-test it against a brute-force solution on small random inputs ([[olympiad-problem-solving/brute-force-and-search#sec-stress]]). If you cannot find a proof *and* the stress test finds a counterexample, the problem probably needs dynamic programming instead.
:::

::: quiz
Activities have start and finish times, and you want to attend as many non-overlapping ones as possible. Which greedy rule is correct?
- [ ] Repeatedly take the shortest activity that does not overlap those already chosen
- [ ] Repeatedly take the activity that starts first
- [x] Repeatedly take the activity that finishes first
::: solution
Taking the earliest finish leaves as much time as possible for the rest, and an exchange argument proves it optimal ([[algorithms-2/greedy-algorithms]]). Shortest first fails for $[0, 5), [4, 6), [5, 10)$: it takes $[4, 6)$, which blocks both others, while $[0, 5)$ and $[5, 10)$ fit together. Earliest start fails for $[0, 10), [1, 2), [3, 4)$.
:::
:::

::: history Timsort
For most of computing history, programmers wrote their own sorting routines. Today, contest programmers and professionals alike use the sort built into their language. Python's `sorted` uses Timsort, designed by Tim Peters for Python in 2002. It is a hybrid of merge sort and insertion sort that looks for **runs** — stretches of the input that are already in order — and merges them, so it takes $O(n \log n)$ time in the worst case but only $O(n)$ on input that is already sorted. It is stable, which is what makes "sort by the least important key first" work. Java adopted Timsort for sorting objects in 2011, and it is used in many other systems.
:::

## Where this leads {#sec-next}

[[olympiad-problem-solving/prefix-sums-and-two-pointers]] continues where the boat problem stopped: two indices walking along a sorted array solve many pair and window problems in linear time. When greedy fails — as it did for coins $1, 3, 4$ — [[olympiad-problem-solving/dynamic-programming-problems]] considers every choice but stores the results. Dijkstra's algorithm and Kruskal's algorithm in [[olympiad-problem-solving/graph-problems]] are greedy algorithms on graphs, with exchange-style proofs of their own.

::: summary
- Sort first: neighbours in sorted order solve closest-pair, duplicate and grouping questions in $O(n \log n)$.
- Sort by any order with a `key`: tuples give tie-breaks, negation gives descending order, and stability lets you sort by the least important key first.
- Binary search on the answer finds the boundary of a monotone yes/no question with $O(\log(\text{range}))$ checks; round `mid` up when the success branch sets `lo = mid`.
- The check inside a binary search is often a simple greedy scan.
- A greedy algorithm makes the best-looking choice and never undoes it; it needs a proof.
- An exchange argument turns any optimal solution into one that agrees with the greedy choice without making it worse.
- No proof yet? Stress-test the greedy rule against brute force before you trust it.
:::

## Exercises

::: exercise Sorting tuples {level=1}
What does `print(sorted([(3, "b"), (1, "z"), (3, "a")]))` print? Explain.
::: solution
```text
[(1, 'z'), (3, 'a'), (3, 'b')]
```

Tuples compare by their first component, so $(1, \text{"z"})$ comes first even though "z" is the last letter. The two tuples beginning with $3$ tie on the first component, and their second components decide: "a" < "b".
:::
:::

::: exercise The smallest gap {level=1 check="4"}
Find the smallest difference between two of the numbers $40, 13, 27, 52, 9, 31$ by sorting them. (Enter the difference.)
::: solution
Sorted: $9, 13, 27, 31, 40, 52$. The neighbouring gaps are $4, 14, 4, 9, 12$, and the smallest is $4$ (both $13 - 9$ and $31 - 27$). By [[#thm-neighbours]] no other pair can be closer.
:::
:::

::: exercise Boats by hand {level=1 check="4"}
Use the greedy method of [[#ex-boats]] to find the number of boats for weights $60, 30, 45, 75, 20, 55, 40$ with $W = 90$. (Enter the number of boats.)
::: solution
Sorted: $20, 30, 40, 45, 55, 60, 75$. The heaviest, $75$, cannot go with $20$ ($95 > 90$), so it goes alone. Then $60 + 20 = 80$, $55 + 30 = 85$ and $45 + 40 = 85$ share boats. Total $4$ boats. Seven people need at least $\lceil 7/2 \rceil = 4$ boats anyway, so $4$ is clearly optimal here.
:::
:::

::: exercise Find the bug {#ex-bs-bug level=2}
A student writes the ribbon search of [[#ex-ribbons]] like this. For $k = 7$ it prints $11$, but for $k = 11$ it never finishes. Trace it and fix it.

```python
def longest_piece(ribbons, k):
    lo, hi = 0, max(ribbons)
    while lo < hi:
        mid = (lo + hi) // 2
        if pieces(ribbons, mid) >= k:
            lo = mid
        else:
            hi = mid - 1
    return lo
```
::: solution
For $k = 11$: $(lo, hi) = (0, 40)$, $mid = 20$ gives $2$ pieces, so $hi = 19$; $mid = 9$ gives $8$, so $hi = 8$; $mid = 4$ gives $22$, so $lo = 4$; $mid = 6$ gives $13$, so $lo = 6$; $mid = 7$ gives $11$, so $lo = 7$. Now $(lo, hi) = (7, 8)$, $mid = \lfloor 15/2 \rfloor = 7$, which works, so $lo = 7$ — nothing has changed, and the loop repeats for ever. (For $k = 7$ it happens to finish because the last interval is left by the `else` branch.) Fix: round up, `mid = (lo + hi + 1) // 2`. The rule: if the success branch is `lo = mid`, round up; if it is `hi = mid` (searching for the smallest value that works), round down.

There is a second bug waiting: with rounding down, $(lo, hi) = (0, 1)$ would give $mid = 0$ and `r // 0` would raise `ZeroDivisionError`. Rounding up fixes that too.
:::
:::

::: exercise Waiting at the printer {level=2 check="55"}
Five print jobs take $6, 3, 9, 2, 4$ minutes. What is the smallest possible total of their completion times? (Enter the total.)
::: solution
By [[#thm-spt]], print them shortest first: $2, 3, 4, 6, 9$. The completion times are $2, 5, 9, 15, 24$, with total $55$. Equivalently, $5 \cdot 2 + 4 \cdot 3 + 3 \cdot 4 + 2 \cdot 6 + 1 \cdot 9 = 10 + 12 + 12 + 12 + 9 = 55$.
:::
:::

::: exercise Shortest words first {level=2}
Write one line of Python that sorts the list `["pear", "fig", "apple", "kiwi", "date", "plum", "banana"]` by length, breaking ties alphabetically, and give its output.
::: solution
```python
words = ["pear", "fig", "apple", "kiwi", "date", "plum", "banana"]
print(sorted(words, key=lambda s: (len(s), s)))
```

```text
['fig', 'date', 'kiwi', 'pear', 'plum', 'apple', 'banana']
```

The key is a tuple: length first, then the word itself. Alternatively, using stability: `sorted(sorted(words), key=len)` sorts alphabetically first and then by length, and the stable second sort keeps the alphabetical order among words of equal length.
:::
:::

::: exercise The largest number {#ex-largest level=3 check="9534330"}
Arrange the numbers $3, 30, 34, 5, 9$ in a row so that writing them one after another gives the largest possible number. Sorting the numbers as strings in descending order gives $9534303$, which is not the largest. Find a correct ordering rule, implement it, and give the largest number. (Enter it.)
::: hint
Compare two numbers $a$ and $b$ by asking which of the strings $a + b$ and $b + a$ is larger.
:::
::: solution
Put $a$ before $b$ when the string $ab$ is larger than $ba$. String order puts "30" before "3" (it is longer with the same start), but $303 < 330$, so "3" should come first.

```python
from functools import cmp_to_key

def compare(a, b):
    if a + b > b + a:
        return -1          # a should come first
    if a + b < b + a:
        return 1
    return 0

def largest(nums):
    s = sorted(map(str, nums), key=cmp_to_key(compare))
    return "".join(s)

print(largest([3, 30, 34, 5, 9]))
print(largest([12, 121]))
```

```text
9534330
12121
```

The answer is $9534330$. Is this rule a consistent order? It is: $ab > ba$ as strings of equal length is the same as $a \cdot 10^{|b|} + b > b \cdot 10^{|a|} + a$, which rearranges to $\frac{a}{10^{|a|} - 1} > \frac{b}{10^{|b|} - 1}$ (where $|a|$ is the number of digits), so the rule sorts by a single real number and is transitive. An exchange argument then shows that any ordering with a neighbouring pair in the wrong order can be improved by swapping them. We stress-tested the function against all permutations on $2000$ random small lists. (A list of only zeros would give "000", which a careful program prints as "0".)
:::
:::

::: exercise Sharing out the reading {level=3 check="15"}
A book has chapters of $4, 8, 3, 6, 9, 2, 7$ pages, which must be shared among $3$ readers, each reading a block of consecutive chapters. Use binary search on the answer to find the smallest possible number of pages for the busiest reader. (Enter the number of pages.)
::: hint
For a proposed maximum $c$, a greedy scan gives each reader as many chapters as fit within $c$ pages. Is "$c$ pages are enough" monotone?
:::
::: solution
"$c$ pages are enough" is monotone increasing in $c$: a larger allowance never needs more readers. The greedy scan counts the readers needed for allowance $c$; we binary search for the *smallest* $c$ needing at most $3$, so the success branch is `hi = mid` and `mid` rounds down.

```python
def parts_needed(a, cap):
    """Greedy: how many contiguous parts, each with sum <= cap?"""
    parts, current = 1, 0
    for x in a:
        if current + x > cap:
            parts += 1
            current = 0
        current += x
    return parts

def min_largest(a, k):
    lo, hi = max(a), sum(a)
    while lo < hi:
        mid = (lo + hi) // 2       # round down: hi = mid makes progress
        if parts_needed(a, mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo

print(min_largest([4, 8, 3, 6, 9, 2, 7], 3))
```

```text
15
```

The split is $4 + 8 + 3 = 15$, $6 + 9 = 15$, $2 + 7 = 9$. With $c = 14$ the scan gives $4 + 8$, $3 + 6$, $9 + 2$, $7$: four readers. The lower bound $\max a_i$ is needed because no reader can split a chapter; the upper bound $\sum a_i$ always works. A search over all $\binom{6}{2} = 15$ ways to cut the book into three blocks confirms $15$.
:::
:::

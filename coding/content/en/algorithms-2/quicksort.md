A PE teacher wants a class lined up in order of height, quickly and without a tape measure. She picks one pupil — say Sam — and says: "Everyone shorter than Sam, stand on his left; everyone taller, on his right." In a few seconds the class has rearranged itself into two groups with Sam between them. Sam is now standing exactly where he belongs in the final line: everyone to his left is shorter, everyone to his right is taller, and nobody will ever need to cross over him again. The teacher then does the same thing within the left group, and within the right group, until every group has at most one pupil.

That is **quicksort**, one of the most widely used sorting algorithms ever invented. Like merge sort ([[algorithms-2/divide-and-conquer]]) it is a divide-and-conquer algorithm, but it divides the work up the other way round. Merge sort splits the list without looking at it and does the hard work when it *combines* the sorted halves. Quicksort does the hard work when it *divides* — the rearrangement around Sam, called **partitioning** — and then there is nothing left to combine. This chapter shows how partitioning is done in place, traces quicksort step by step, and explains its most interesting feature: on a typical list it is $O(n \log n)$ and among the fastest sorts known, but on an unlucky list it degrades to $O(n^2)$, and how unlucky it can be depends on how the pivot is chosen.

## The idea: pick a pivot and partition

::: definition Pivot and partition {#def-partition}
Given a list and one of its items, the **pivot**, to **partition** the list is to rearrange its items so that every item before the pivot is less than the pivot and every item after it is greater than or equal to the pivot. After partitioning, the pivot is in its **final position**: the position it will have in the sorted list.
:::

The pivot is in its final position because the number of items before it is exactly the number of items smaller than it. If seven of the twenty pupils are shorter than Sam, then Sam is eighth in the final line, and after partitioning he stands eighth.

The shortest way to write quicksort in Python makes the idea clear, at the cost of building new lists:

```python
def quicksort(xs):
    if len(xs) <= 1:
        return xs
    pivot = xs[0]
    smaller = [x for x in xs[1:] if x < pivot]
    larger = [x for x in xs[1:] if x >= pivot]
    return quicksort(smaller) + [pivot] + quicksort(larger)

print(quicksort([33, 10, 55, 71, 29, 3, 18, 42]))
```

Output:

```text
[3, 10, 18, 29, 33, 42, 55, 71]
```

Here the first item, $33$, is the pivot. The list comprehensions split the other items into those less than $33$ (`[10, 29, 3, 18]`) and those at least $33$ (`[55, 71, 42]`). Each part is sorted recursively, and the answer is simply the sorted smaller part, then the pivot, then the sorted larger part — the "combine" step is just putting them side by side.

This version is correct and pleasant to read, but it is not how quicksort is used in practice. It creates new lists at every level, so it needs $O(n)$ extra memory, the very thing that makes merge sort less attractive. The real strength of quicksort is that partitioning can be done **in place**, by swapping items within the list.

## Partitioning in place

There are several ways to partition in place. The one below, usually credited to Nico Lomuto, is the easiest to understand and to prove correct. It uses the **last** item of the part being partitioned as the pivot.

::: algorithm Partition (pivot = last item) {#alg-partition}
```text
FUNCTION Partition(A, lo, hi)          // rearranges A[lo..hi]
    pivot ← A[hi]
    i ← lo                             // A[lo..i-1] are the items found to be < pivot
    FOR j ← lo TO hi - 1
        IF A[j] < pivot THEN
            swap A[i] and A[j]
            i ← i + 1
        ENDIF
    ENDFOR
    swap A[i] and A[hi]                // put the pivot between the two parts
    RETURN i                           // the pivot's final position
ENDFUNCTION
```
:::

Think of the part `A[lo..hi]` as divided into four zones as `j` sweeps from left to right:

| positions | contents |
|---|---|
| `lo` to `i-1` | items already examined that are **less** than the pivot |
| `i` to `j-1` | items already examined that are **at least** the pivot |
| `j` to `hi-1` | items not yet examined |
| `hi` | the pivot |

When `A[j]` is at least the pivot, nothing needs doing: increasing `j` simply makes the second zone one longer. When `A[j]` is less than the pivot, it belongs in the first zone, so it is swapped with the first item of the second zone, at position `i`, and both zones shift along by one. At the end, the unexamined zone is empty, and one last swap moves the pivot from the end to position `i`, between the two zones.

::: example Tracing a partition {#ex-partition-trace}
Partition `[7, 2, 9, 4, 1, 8, 5]` with [[#alg-partition]], showing the list after each value of `j`.
::: solution
```python
def partition(a, lo, hi):
    """Partition a[lo..hi] around the pivot a[hi]; return the pivot's final index."""
    pivot = a[hi]
    i = lo                       # a[lo..i-1] holds the items found to be < pivot
    for j in range(lo, hi):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
        print(f"j={j}  i={i}  {a}")
    a[i], a[hi] = a[hi], a[i]    # put the pivot between the two parts
    return i

a = [7, 2, 9, 4, 1, 8, 5]
p = partition(a, 0, len(a) - 1)
print("pivot now at", p, a)
```

Output:

```text
j=0  i=0  [7, 2, 9, 4, 1, 8, 5]
j=1  i=1  [2, 7, 9, 4, 1, 8, 5]
j=2  i=1  [2, 7, 9, 4, 1, 8, 5]
j=3  i=2  [2, 4, 9, 7, 1, 8, 5]
j=4  i=3  [2, 4, 1, 7, 9, 8, 5]
j=5  i=3  [2, 4, 1, 7, 9, 8, 5]
pivot now at 3 [2, 4, 1, 5, 9, 8, 7]
```

The pivot is $5$. At $j = 0$, $7 \ge 5$: nothing happens. At $j = 1$, $2 < 5$: it is swapped with the $7$ at position $0$, and `i` becomes $1$. $9$ is skipped. $4 < 5$ is swapped with the $7$ now at position $1$; $1 < 5$ is swapped with the $9$ at position $2$; $8$ is skipped. Finally the pivot is swapped with the $7$ at position $3$.

Result: `[2, 4, 1, 5, 9, 8, 7]`. The three items less than $5$ are in front of it, in no particular order, and the three larger items are behind it. $5$ is at position $3$, its place in the sorted list `[1, 2, 4, 5, 7, 8, 9]`. Partitioning used exactly $6$ comparisons — one for each item other than the pivot.
:::
:::

::: theorem Partition is correct {#thm-partition}
`Partition(A, lo, hi)` rearranges `A[lo..hi]` and returns a position $p$ such that every item of `A[lo..p-1]` is less than `A[p]`, every item of `A[p+1..hi]` is at least `A[p]`, and `A[p]` is the original pivot. It makes exactly $hi - lo$ comparisons, so on $m$ items it takes $O(m)$ time and $O(1)$ extra space.
:::

::: proof
The loop invariant is: "at the start of the pass with index $j$, every item of `A[lo..i-1]` is less than the pivot, every item of `A[i..j-1]` is at least the pivot, and `A[hi]` is the pivot". At the start ($j = lo$, $i = lo$) both zones are empty, so it holds. In a pass where `A[j]` $\ge$ pivot, the second zone grows by one at its right end, so the invariant holds for $j + 1$. In a pass where `A[j]` $<$ pivot, swapping `A[i]` and `A[j]` puts this small item at the right end of the first zone and moves the first item of the second zone (if there is one) to position $j$, the new right end of the second zone; after `i` increases, the invariant holds for $j + 1$. Swaps only exchange items of `A[lo..hi-1]`, so the pivot stays at `A[hi]`. When the loop ends, $j = hi$, and the final swap puts the pivot at position $i$, moving `A[i]` (an item $\ge$ pivot, or the pivot itself if the second zone is empty) to the end, still in the second zone. The loop runs $hi - lo$ times with one comparison each, and uses only the variables `pivot`, `i` and `j`.
:::

## Quicksort

With partitioning done, quicksort itself is short.

::: algorithm Quicksort {#alg-quicksort}
```text
PROCEDURE Quicksort(A, lo, hi)         // sorts A[lo..hi] in place
    IF lo < hi THEN                    // two or more items
        p ← Partition(A, lo, hi)
        Quicksort(A, lo, p - 1)
        Quicksort(A, p + 1, hi)
    ENDIF
ENDPROCEDURE
```
To sort a whole list `A` of length $n$, call `Quicksort(A, 0, n - 1)`.
:::

The pivot itself, at position `p`, is excluded from both recursive calls: it is already in its final place. So every call is on a strictly smaller part, and by the reasoning of [[algorithms-2/divide-and-conquer#thm-induction]] quicksort is correct: a part of $0$ or $1$ items is sorted; and if the two parts on either side of the pivot are sorted, then the whole part is sorted, because everything on the left is less than the pivot and everything on the right is at least the pivot.

::: example Quicksort step by step {#ex-quicksort-trace}
Sort `[7, 2, 9, 4, 1, 8, 5]` with [[#alg-quicksort]], printing the list after every partition, and count the comparisons.
::: solution
```python
comparisons = 0

def partition(a, lo, hi):
    global comparisons
    pivot = a[hi]
    i = lo
    for j in range(lo, hi):
        comparisons += 1
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[hi] = a[hi], a[i]
    return i

def quicksort(a, lo, hi):
    """Sort a[lo..hi] in place."""
    if lo < hi:                          # two or more items
        p = partition(a, lo, hi)
        print(f"pivot {a[p]} at {p}: {a}")
        quicksort(a, lo, p - 1)
        quicksort(a, p + 1, hi)

nums = [7, 2, 9, 4, 1, 8, 5]
quicksort(nums, 0, len(nums) - 1)
print(nums, "comparisons:", comparisons)
```

Output:

```text
pivot 5 at 3: [2, 4, 1, 5, 9, 8, 7]
pivot 1 at 0: [1, 4, 2, 5, 9, 8, 7]
pivot 2 at 1: [1, 2, 4, 5, 9, 8, 7]
pivot 7 at 4: [1, 2, 4, 5, 7, 8, 9]
pivot 9 at 6: [1, 2, 4, 5, 7, 8, 9]
[1, 2, 4, 5, 7, 8, 9] comparisons: 12
```

| call on positions | part | pivot | comparisons | part after partition |
|---|---|---|---|---|
| $0..6$ | $[7, 2, 9, 4, 1, 8, 5]$ | $5$ | $6$ | $[2, 4, 1]\ 5\ [9, 8, 7]$ |
| $0..2$ | $[2, 4, 1]$ | $1$ | $2$ | $[\,]\ 1\ [4, 2]$ |
| $1..2$ | $[4, 2]$ | $2$ | $1$ | $[\,]\ 2\ [4]$ |
| $4..6$ | $[9, 8, 7]$ | $7$ | $2$ | $[\,]\ 7\ [8, 9]$ |
| $5..6$ | $[8, 9]$ | $9$ | $1$ | $[8]\ 9\ [\,]$ |

Parts with fewer than two items ($[4]$ at position $2$, $[8]$ at position $5$, and the empty parts) return at once. The total is $6 + 2 + 1 + 2 + 1 = 12$ comparisons. The first pivot, $5$, was ideal — it split the six other items three and three — but the next two pivots, $1$ and $7$, were the smallest items of their parts, so those partitions removed only one item each.
:::
:::

::: widget sorter
list: 7; 2; 9; 4; 1; 8; 5
algorithm: quick
caption: The same list sorted by quicksort with the last item as pivot, exactly as in [[#alg-partition]] and [[#alg-quicksort]]. Step through it: each partition shows the pivot, the boundary between the "smaller" and "not smaller" zones, and every swap, and the counter should reach $12$ comparisons. Then press Reversed or Shuffle and compare the counts — and switch to merge sort or insertion sort on the same list.
:::

## The worst case

Each partition of a part of $m$ items makes $m - 1$ comparisons. How many comparisons quicksort makes altogether therefore depends on how evenly the pivots split the parts. The worst thing that can happen is that every pivot is the smallest (or largest) item of its part, so that one side is empty and the other has $m - 1$ items. And with the last item as pivot, this is exactly what happens when the list is **already sorted**.

::: theorem Worst case of quicksort {#thm-qs-worst}
Quicksort makes at most $n(n-1)/2$ comparisons on a list of $n$ items, and with the last item as pivot it makes exactly this many on a list that is already sorted. So its worst-case time is $\Theta(n^2)$.
:::

::: proof
*Upper bound.* Two items are compared only when one of them is the pivot of the current partition; after that partition the pivot is excluded from all later calls, so the same two items are never compared again. Hence each of the $n(n-1)/2$ pairs of items is compared at most once.

*Sorted input.* If `A[lo..hi]` is sorted, its last item is its largest, so `Partition` finds every other item smaller, leaves them in order, and returns $p = hi$. The call on `A[lo..hi-1]` is again on a sorted part, and the call on `A[hi+1..hi]` is empty. So the parts have sizes $n, n-1, n-2, \dots, 2$, and the comparisons number $(n-1) + (n-2) + \dots + 1 = n(n-1)/2$. In the language of [[algorithms-2/divide-and-conquer#thm-recurrences]], $T(n) = T(n-1) + (n - 1)$, whose solution is $O(n^2)$.
:::

So a perfectly sensible-looking choice of pivot makes quicksort *quadratic on sorted input* — and sorted or nearly sorted input is very common in real life (a list that was sorted yesterday and has had a few names added). The same happens with the first item as pivot, and in reverse order too.

::: warning Quicksort on sorted data can crash, not just slow down
The recursive calls on sorted input go $n$ levels deep. Python allows about $1000$ levels by default, so the in-place quicksort above, with the last item as pivot, stops with `RecursionError` on an already sorted list of $1000$ items, even though merge sort handles a million without trouble. Do not assume that a sorting algorithm's worst case is rare; for the simplest pivot rules it is the commonest input of all. The cure is a better pivot, described below.
:::

## The average case

If the worst case is so bad, why is quicksort so popular? Because on typical input the pivots split the parts reasonably evenly, and then quicksort is very fast. To see how fast, look at what an even split would give: if every pivot split its part exactly in half, the recursion would have $\log_2 n$ levels with fewer than $n$ comparisons on each, as for merge sort, giving about $n \log_2 n$ comparisons.

Pivots are not that lucky, but they do not need to be. Suppose every pivot only split its part in the ratio $1 : 9$. Then the larger part has $\tfrac{9}{10}$ of the items, and after $k$ levels the largest part has at most $(9/10)^k n$ items. That is below $1$ once $k > \log_{10/9} n \approx 21.9 \log_{10} n$; for a million items, about $131$ levels. Each level still does fewer than $n$ comparisons in total, so the whole sort is still $O(n \log n)$ — just with a larger constant. **Any split by a fixed fraction gives $O(n \log n)$**; only splits that peel off a constant number of items at a time are bad.

::: widget plot
f: log(x)/log(1/a); log2(x); x
x: 1, 1000
y: 0, 200
sliders: a=0.9:0.5:0.995:0.005
labels: \text{levels if every split is } a : (1-a); \log_2 n \text{ (perfect halves)}; n \text{ (worst case)}
caption: How deep quicksort's recursion goes on $n$ items if every pivot leaves a fraction $a$ of its part on the larger side. With $a = 0.5$ (perfect halves) the depth is $\log_2 n$, about $10$ for $n = 1000$. Drag $a$ up to $0.9$: the depth grows, to about $66$, but it is still a logarithm — a flat curve — and each level costs at most $n$ comparisons. Only when $a$ is pushed very close to $1$ does the curve approach the straight line $n$ of the worst case.
:::

The precise statement is about **random pivots**: if each pivot is chosen uniformly at random from its part, then — whatever the input — the expected number of comparisons is small.

::: theorem Average case of quicksort {#thm-qs-average}
If every pivot is chosen uniformly at random from the items of its part (or, equivalently, if the input list is in a uniformly random order), the expected number of comparisons quicksort makes on $n$ distinct items is

$$
2(n+1)H_n - 4n, \qquad \text{where } H_n = 1 + \frac12 + \frac13 + \dots + \frac1n,
$$

which is about $1.39\, n\log_2 n$ for large $n$. So the average-case time is $O(n \log n)$.
:::

::: proof {collapsed}
Call the items, in sorted order, $z_1 < z_2 < \dots < z_n$. As noted in the proof of [[#thm-qs-worst]], each pair is compared at most once, so the expected number of comparisons is the sum, over all pairs $i < j$, of the probability that $z_i$ and $z_j$ are compared.

Consider the items $z_i, z_{i+1}, \dots, z_j$: there are $j - i + 1$ of them. As long as no item of this range has been a pivot, they all stay together in the same part. The first time one of them is chosen as pivot, the range is either split apart — if the pivot is strictly between $z_i$ and $z_j$, these two go to different sides and are never compared — or, if the pivot is $z_i$ or $z_j$ itself, the two are compared. Each of the $j - i + 1$ items is equally likely to be the first chosen, so

$$
P(z_i \text{ and } z_j \text{ are compared}) = \frac{2}{j - i + 1}.
$$

Adding up over all pairs, with $d = j - i$ running from $1$ to $n - 1$ and $n - d$ pairs at each distance,

$$
\sum_{d=1}^{n-1} (n - d)\,\frac{2}{d+1} = 2(n+1)H_n - 4n,
$$

(the algebra is a careful rearrangement of the sum). Since $H_n$ is close to $\ln n$, and $\ln n = \ln 2 \cdot \log_2 n \approx 0.693 \log_2 n$, the leading term is $2n\ln n \approx 1.39\, n\log_2 n$.
:::

::: example Sorted input with fixed and random pivots {#ex-random-pivot}
Count the comparisons quicksort makes on the already sorted lists `[0, 1, …, n-1]` for $n = 100, 200, 400, 800$, first with the last item as pivot and then with a random pivot.
::: solution
A random pivot is easy to add: choose a random position in the part, swap that item to the end, and partition as before.

```python
import random

comparisons = 0

def partition(a, lo, hi):
    global comparisons
    pivot = a[hi]
    i = lo
    for j in range(lo, hi):
        comparisons += 1
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[hi] = a[hi], a[i]
    return i

def quicksort(a, lo, hi, random_pivot):
    if lo < hi:
        if random_pivot:
            r = random.randint(lo, hi)          # choose any position at random
            a[r], a[hi] = a[hi], a[r]           # and move that item to the end
        p = partition(a, lo, hi)
        quicksort(a, lo, p - 1, random_pivot)
        quicksort(a, p + 1, hi, random_pivot)

def count(a, random_pivot):
    global comparisons
    comparisons = 0
    quicksort(a, 0, len(a) - 1, random_pivot)
    return comparisons

random.seed(7)
for n in [100, 200, 400, 800]:
    print(n, count(list(range(n)), False), count(list(range(n)), True))
```

Output:

```text
100 4950 659
200 19900 1511
400 79800 3901
800 319600 8375
```

With the fixed pivot the counts are exactly $n(n-1)/2$ ([[#thm-qs-worst]]), and they quadruple each time $n$ doubles. With random pivots they are close to the averages from [[#thm-qs-average]], which are $648$, $1563$, $3669$ and $8434$, and they grow only a little faster than $n$ — at $n = 800$ random pivots need about $38$ times fewer comparisons. (`random.seed(7)` makes the "random" choices the same every time the program runs, so that you get exactly this output; a different seed gives slightly different numbers.)
:::
:::

Random pivots do something subtle. With a fixed rule there are *particular inputs* that are always slow — sorted lists for "last item" — and if those inputs are common, or if someone malicious can choose the input, the program is slow. With random pivots there are no bad inputs, only bad luck, and bad luck on a large list is astronomically unlikely: the chance that a random-pivot quicksort on a million items takes even twice its average time is negligible.

::: quiz
With the **last** item as pivot, which of these lists of $8$ items makes quicksort do the most comparisons?
- [ ] `[5, 2, 7, 1, 8, 3, 6, 4]`
- [x] `[1, 2, 3, 4, 5, 6, 7, 8]`
- [ ] `[8, 1, 7, 2, 6, 3, 5, 4]`
- [ ] All lists of $8$ distinct items need the same number.
::: solution
The sorted list is a worst case: every pivot is the largest item of its part, so the parts shrink by one item at a time and quicksort makes $7 + 6 + \dots + 1 = 28$ comparisons, the maximum possible ([[#thm-qs-worst]]). In the other two lists the first pivot, $4$, splits the other seven items three and four, a good start. Unlike merge sort, quicksort's work really does depend on the arrangement of the input.
:::
:::

## Choosing the pivot

Programmers use several pivot rules, each a compromise between the cost of choosing and the quality of the split.

- **First or last item.** Free to choose, but quadratic on sorted and reverse-sorted lists. Fine for an exam trace; a poor choice for real data.
- **Random item.** Expected $O(n\log n)$ on every input, as above. Costs one random number per partition.
- **Median of three.** Look at the first, middle and last items and use the middle-sized one of the three as pivot. On sorted input this picks the true middle item, giving perfect splits; on random input it makes good splits more likely and reduces the average to about $1.19\,n\log_2 n$ comparisons. There are still (contrived) inputs that make it quadratic.
- **True median.** The median would give perfect halves every time, and it can be found in $O(n)$ time, but the algorithms that guarantee this are slow in practice, so they are rarely used for choosing pivots.

::: example Median of three on sorted input {#ex-median-three}
Which pivot does median-of-three choose for the sorted list `[10, 20, 30, 40, 50, 60, 70, 80, 90]`, and how does the first partition split it? Compare with the last-item rule.
::: solution
The first, middle and last items are $10$, $50$ and $90$ (the middle position is $(0 + 8) \div 2 = 4$). The median of these three is $50$, which is also the median of the whole list. Partitioning around $50$ leaves `[10, 20, 30, 40]` on the left and `[60, 70, 80, 90]` on the right: a perfect split, four and four. Each half is again sorted, so median-of-three again picks its middle, and the recursion is only about $\log_2 9 \approx 3$ levels deep.

With the last-item rule, the pivot would be $90$, the largest item, and the first partition would leave eight items on the left and none on the right: the start of the quadratic worst case.
:::
:::

### Duplicates

There is one more trap. Suppose the list contains many equal items — exam marks out of $10$ for a whole year group, say. With [[#alg-partition]], items *equal* to the pivot all go to the right-hand side. In the extreme case of a list in which every item is the same, every partition puts all the other items on the right, and quicksort is quadratic again: on a list of $1000$ copies of $5$ it makes $499\,500$ comparisons. The standard cure is a **three-way partition**, which divides the part into items less than, equal to, and greater than the pivot, and recurses only on the first and last groups ([[#exr-three-way]]). A list of equal items is then sorted with a single partition.

## Quicksort in practice

Quicksort's popularity comes from properties that Big-O does not show. Its inner loop is tiny — one comparison, sometimes a swap, and an increment — and it walks through the list from left to right, which suits the way computer memory is cached. It sorts in place, needing only $O(\log n)$ extra memory for the recursion on average. In practice, a well-implemented quicksort is often faster than merge sort on arrays of numbers by a useful constant factor, even though both are $O(n\log n)$ on average.

| | merge sort | quicksort |
|---|---|---|
| worst case | $O(n\log n)$ | $O(n^2)$ (rare with a good pivot rule) |
| average case | $O(n\log n)$ | $O(n\log n)$, small constant |
| extra memory | $O(n)$ for merging | $O(\log n)$ on average, for the recursion |
| stable? | yes, if merging takes from the left on ties | no: partitioning can reorder equal items |
| where the work is | combining (merge) | dividing (partition) |

A sort is **stable** if items that compare equal keep their original order. Stability matters when you sort records by one field after another — for example, sorting a class list by surname and then, stably, by form group keeps each form group in surname order. Quicksort's long-distance swaps destroy the original order of equal items.

Real libraries combine the strengths of several algorithms. As of 2026, Python's `sorted` and `list.sort` use **Timsort**-style merging (a merge sort that finds runs already in order and uses insertion sort on short pieces): it is stable and $O(n\log n)$ in the worst case, and very fast on nearly sorted data. Many C++ standard libraries implement `std::sort` as **introsort**: quicksort with median-of-three pivots that switches to heapsort if the recursion gets suspiciously deep, guaranteeing $O(n\log n)$, and to insertion sort for very small parts. Java sorts arrays of numbers with a dual-pivot quicksort and arrays of objects, where stability matters, with a merge sort.

::: quiz
Which property of quicksort is the main reason a library might choose it over merge sort for sorting a huge array of numbers?
- [ ] Its worst case is better.
- [ ] It is stable.
- [x] It sorts in place, using little extra memory, and its simple inner loop is fast.
- [ ] It makes fewer comparisons than merge sort on every input.
::: solution
Merge sort has the better worst case and is stable, so those are arguments *for* merge sort. On average quicksort actually makes somewhat *more* comparisons than merge sort ($1.39\,n\log_2 n$ against at most $n\log_2 n$). Its advantages are practical: in-place partitioning needs no extra array of size $n$, and the partition loop runs very fast on real hardware.
:::
:::

::: history
Tony Hoare invented quicksort in 1959, at the age of 25, while he was a visiting student at Moscow State University working on a program to translate Russian into English: he needed to sort the words of a sentence before looking them up in a dictionary stored on magnetic tape. His first idea was insertion sort, which he realised would be slow; quicksort was the second. He published it as "Algorithm 64: Quicksort" in *Communications of the ACM* in 1961, with a fuller paper in 1962. Hoare's original partition scheme moves two indices towards each other from the ends of the list, and makes fewer swaps than the version in this chapter, which became popular through Jon Bentley's book *Programming Pearls* (1986), where Bentley credits it to Nico Lomuto. Hoare received the Turing Award, computing's highest honour, in 1980.
:::

## Where this leads

Quicksort completes the study of sorting in this course. The partition idea solves a related problem by itself: to find the $k$-th smallest item of a list without sorting it, partition once and recurse into the *one* side that contains position $k$ — **quickselect**, which takes $O(n)$ time on average ([[#exr-quickselect]]). The randomised analysis of [[#thm-qs-average]] is a first taste of **randomised algorithms**, studied at university in [Computer Science Atlas: randomised algorithms](/a/cs/lesson.php?c=algorithms&l=randomised-algorithms). And there is a lower bound to set against all these sorts: any sorting algorithm that works only by comparing items must make about $n\log_2 n$ comparisons in the worst case, so merge sort, and quicksort on average, are as good as comparison sorting can be ([Computer Science Atlas: sorting and selection](/a/cs/lesson.php?c=algorithms&l=sorting-selection)). The next chapter turns from lists to trees, [[algorithms-2/tree-traversal]].

::: summary
- **Quicksort** picks a **pivot**, **partitions** the part so that smaller items are before the pivot and the others after it, and sorts the two sides recursively; the pivot ends in its final position and nothing needs combining.
- [[#alg-partition]] partitions $m$ items in place with $m - 1$ comparisons and $O(1)$ extra memory; its correctness rests on a four-zone loop invariant.
- **Worst case** $O(n^2)$: every pivot is the smallest or largest item, as happens on sorted input with the first- or last-item rule ([[#thm-qs-worst]]).
- **Average case** $O(n\log n)$: with random pivots the expected number of comparisons is about $1.39\,n\log_2 n$ on every input ([[#thm-qs-average]]); any split by a fixed fraction keeps the depth logarithmic.
- Better pivots: random, median of three. Many equal items need a **three-way partition**.
- Quicksort is in place but not stable; merge sort is stable with an $O(n\log n)$ guarantee but needs $O(n)$ extra memory. Library sorts combine several algorithms.
:::

## Exercises

::: exercise One partition {level=1 check="3"}
Partition `[6, 3, 8, 1, 9, 2, 5]` with [[#alg-partition]] (pivot = last item). Write down the list afterwards and the position returned. (Enter the position.)
::: solution
The pivot is $5$. Going through $j = 0$ to $5$: $6$ stays; $3 < 5$ is swapped to position $0$ (list `[3, 6, 8, 1, 9, 2, 5]`, `i` $= 1$); $8$ stays; $1 < 5$ is swapped to position $1$ (`[3, 1, 8, 6, 9, 2, 5]`, `i` $= 2$); $9$ stays; $2 < 5$ is swapped to position $2$ (`[3, 1, 2, 6, 9, 8, 5]`, `i` $= 3$). Finally the pivot is swapped with position $3$:

```text
[3, 1, 2, 5, 9, 8, 6]
```

The function returns $3$: three items are smaller than $5$.
:::
:::

::: exercise Sorted input {level=1 check="45"}
How many comparisons does quicksort with the last item as pivot make on the sorted list `[0, 1, 2, …, 9]` of $10$ items? (Enter the number.)
::: solution
Every pivot is the largest item of its part, so the parts have $10, 9, 8, \dots, 2$ items and the partitions make $9 + 8 + \dots + 1 = 45 = 10 \times 9 / 2$ comparisons.
:::
:::

::: exercise What the first partition tells you {level=1}
After the first partition of a list of $9$ distinct numbers, the pivot is at position $6$. How many of the numbers are smaller than the pivot? Which items are now certainly in their final positions?
::: solution
Six items (positions $0$ to $5$) are smaller than the pivot. Only the pivot is certainly in its final position; the items on each side are in the correct *group* but, in general, not yet in the correct order. (If one side had a single item, that item would also be in its final place.)
:::
:::

::: exercise A full trace {level=2 check="15"}
Trace quicksort ([[#alg-quicksort]], last-item pivot) on `[3, 8, 2, 5, 1, 4, 7, 6]`. Give the pivot and the list after every partition, and the total number of comparisons. (Enter the number of comparisons.)
::: solution
| part (positions) | pivot | comparisons | list afterwards |
|---|---|---|---|
| $0..7$ | $6$ | $7$ | `[3, 2, 5, 1, 4, 6, 7, 8]` |
| $0..4$ | $4$ | $4$ | `[3, 2, 1, 4, 5, 6, 7, 8]` |
| $0..2$ | $1$ | $2$ | `[1, 2, 3, 4, 5, 6, 7, 8]` |
| $1..2$ | $3$ | $1$ | `[1, 2, 3, 4, 5, 6, 7, 8]` |
| $6..7$ | $8$ | $1$ | `[1, 2, 3, 4, 5, 6, 7, 8]` |

The parts `[5]` (position $4$) and `[2]` (position $1$) have one item and need no work. Total $7 + 4 + 2 + 1 + 1 = 15$ comparisons; the program of [[#ex-quicksort-trace]] prints the same five lines and `15`.
:::
:::

::: exercise Choosing a sort {level=2}
For each situation, say whether you would choose merge sort or quicksort (with a random pivot), and why.

(a) Sorting $50$ million numbers on a device with very little spare memory.
(b) Sorting a spreadsheet of pupils by form group, when it is already sorted by surname and the surname order within each form must be kept.
(c) A system that must sort within a fixed time limit every time, for example in an aircraft's control software.
::: solution
(a) Quicksort: it sorts in place with $O(\log n)$ extra memory on average, while merge sort needs an extra array of $n$ items.

(b) Merge sort: it is stable, so pupils with the same form group keep their surname order. Quicksort is not stable.

(c) Merge sort: its worst case is $O(n\log n)$, a guarantee. Random-pivot quicksort is fast with overwhelming probability, but not guaranteed; when a deadline must never be missed, the guarantee matters more than the average. (Introsort, which falls back to heapsort, is another way to get the guarantee.)
:::
:::

::: exercise Many equal items {#exr-three-way level=2}
Explain why quicksort with [[#alg-partition]] makes $499\,500$ comparisons on a list of $1000$ equal items. Then write a **three-way partition** quicksort that groups items less than, equal to and greater than the pivot, and test it on `[3, 5, 1, 5, 3, 5, 2, 5, 3]`.
::: solution
Every item equal to the pivot fails the test `a[j] < pivot`, so all the other items go to the right-hand side: each partition of $m$ items removes only the pivot. The parts have $1000, 999, \dots, 2$ items, giving $999 + 998 + \dots + 1 = 499\,500$ comparisons.

```python
def quicksort3(a, lo, hi):
    """Sort a[lo..hi] in place, grouping items equal to the pivot together."""
    if lo >= hi:
        return
    pivot = a[hi]
    lt, i, gt = lo, lo, hi       # a[lo..lt-1] < pivot, a[lt..i-1] == pivot, a[gt+1..hi] > pivot
    while i <= gt:
        if a[i] < pivot:
            a[lt], a[i] = a[i], a[lt]
            lt += 1
            i += 1
        elif a[i] > pivot:
            a[i], a[gt] = a[gt], a[i]
            gt -= 1
        else:
            i += 1
    quicksort3(a, lo, lt - 1)
    quicksort3(a, gt + 1, hi)

marks = [3, 5, 1, 5, 3, 5, 2, 5, 3]
quicksort3(marks, 0, len(marks) - 1)
print(marks)
big = [5] * 1000
quicksort3(big, 0, 999)
print(big == [5] * 1000)
```

Output:

```text
[1, 2, 3, 3, 3, 5, 5, 5, 5]
True
```

The middle group `a[lt..gt]` holds every copy of the pivot and is never looked at again. On $1000$ equal items the single partition puts all of them in the middle group and both recursive calls are empty, so the sort takes $O(n)$ time. (This scheme is Dijkstra's "Dutch national flag" partition.)
:::
:::

::: exercise Quickselect {#exr-quickselect level=3}
To find the median of a list we do not need to sort it. Partition the list; if the pivot lands at the position $k$ we want, we are done; otherwise continue in the one side that contains position $k$. Write `quickselect(a, k)` using the `partition` function of this chapter, use it to find the median of `[152, 167, 140, 171, 158, 149, 163]`, and explain why its average time is $O(n)$ although its worst case is $O(n^2)$.
::: solution
```python
def quickselect(a, k):
    """Return the item that would be at index k if a were sorted (a is rearranged)."""
    lo, hi = 0, len(a) - 1
    while True:
        p = partition(a, lo, hi)
        if p == k:
            return a[p]
        elif k < p:
            hi = p - 1           # the answer is in the left part
        else:
            lo = p + 1           # the answer is in the right part

heights = [152, 167, 140, 171, 158, 149, 163]
print(quickselect(heights, len(heights) // 2))    # the median
```

Output:

```text
158
```

(The sorted list is `[140, 149, 152, 158, 163, 167, 171]`, whose middle item is $158$.) Unlike quicksort, quickselect continues into only *one* side. If the pivots split reasonably — say the part shrinks to at most $\tfrac34$ of its size — the work is at most $n + \tfrac34 n + (\tfrac34)^2 n + \dots = 4n$, a geometric series, so $O(n)$; with random pivots this happens on average. In the worst case each pivot removes one item and the work is $n + (n-1) + \dots$, which is $O(n^2)$, just as for quicksort.
:::
:::

::: exercise Average for three items {level=3 check="8/3"}
For a list of $3$ distinct items in a random order (all $6$ orders equally likely), what is the expected number of comparisons made by quicksort with the last-item pivot? Work it out by hand and compare with the formula $2(n+1)H_n - 4n$ of [[#thm-qs-average]]. (Enter the expected number as a fraction.)
::: solution
The first partition always makes $2$ comparisons. If the pivot (the last item) is the middle value, both sides have one item and no more comparisons are needed. If the pivot is the smallest or largest value, one side has $2$ items and needs $1$ more comparison. The last item is the middle value in $2$ of the $6$ orders, so the expected number is

$$
2 + \frac46 \times 1 = \frac83 \approx 2.67.
$$

The formula gives $2 \times 4 \times \left(1 + \tfrac12 + \tfrac13\right) - 12 = 8 \times \tfrac{11}{6} - 12 = \tfrac{44}{3} - 12 = \tfrac83$, the same. (Averaging the counts of a program over all six orders also gives exactly $8/3$.)
:::
:::

::: exercise Keeping the stack small {level=3}
On sorted input, the in-place quicksort recurses $n$ levels deep and Python raises `RecursionError` for large $n$. A standard fix is to make a recursive call only for the **smaller** side and handle the larger side with a loop:

```python
def quicksort(a, lo, hi):
    while lo < hi:
        p = partition(a, lo, hi)
        if p - lo < hi - p:              # left side is smaller
            quicksort(a, lo, p - 1)
            lo = p + 1                   # continue with the right side
        else:
            quicksort(a, p + 1, hi)
            hi = p - 1                   # continue with the left side
```

Explain why the depth of recursion is now at most about $\log_2 n$, whatever the pivots. Does this fix the $O(n^2)$ running time on sorted input?
::: solution
Every recursive call is made on the smaller of the two sides, which has at most half of the items of the current part (the two sides together have one item fewer than the part). So each level deeper in the recursion at least halves the size of the part, and after about $\log_2 n$ levels the part is empty or has one item. The larger side is handled by the `while` loop *within the same call*, which uses no extra stack. So the extra memory is $O(\log n)$ in every case.

It does not change the running time. On sorted input each partition still removes only the pivot; the loop simply goes round $n$ times instead of recursing $n$ times, and the comparisons still total $n(n-1)/2$. Memory and time are separate problems: this trick fixes memory, and a good pivot rule fixes time. Introsort uses both.
:::
:::

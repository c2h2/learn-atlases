A PE teacher wants a line of students in order of height, shortest on the left. She does not want to measure everyone and work out the order on paper, so she gives one simple rule: "Look at the person on your right. If they are shorter than you, swap places." Starting from the left, each pair of neighbours checks and swaps if needed. The tallest student, wherever they started, gets swapped rightwards at every check until they reach the right-hand end. Then the whole line does it again, and the second tallest reaches the second place from the end. After enough rounds, the line is in order.

Nobody needed to see the whole line or remember anything; each step only compared two neighbours. That is **bubble sort**, the first sorting algorithm in this course. You sorted cards by swapping neighbours in Clever Algorithms; here we make the method exact, write it in pseudocode and Python, show the list after every pass, count the comparisons and swaps it makes, and add the improvement that lets it stop as soon as the list is sorted. Bubble sort is not fast — you will see why — but it is the easiest sort to understand completely, and it introduces ideas every other sort uses.

## The sorting problem {#sec-problem}

Sorted data is everywhere: leaderboards, alphabetical registers, files listed by date, search results ranked by how useful they are. And sorting is the key that unlocks [[algorithms-1/binary-search]], which only works on sorted lists.

::: definition The sorting problem {#def-sorting}
In the **sorting problem** the input is a list of items that can be compared, and the output is the **same items**, rearranged so that each item is less than or equal to the next. This is **ascending** order (smallest first); **descending** order is the reverse. The output must contain exactly the items of the input — none lost, none added, repeats kept.
:::

All three sorting algorithms in this course — bubble sort, [[algorithms-1/insertion-sort]] and [[algorithms-1/merge-sort]] — solve this same problem and give the same answer. What differs is *how much work* they do, and that is what we shall measure, by counting **comparisons** (checking which of two items is bigger) and **swaps** or **moves** (changing where items are).

## Swapping two items {#sec-swap}

Bubble sort is built on one small operation: swapping two items in a list. It looks trivial, but there is a trap.

::: example The wrong way to swap {#ex-swap-wrong}
What does this program print? It is meant to swap the values of `a` and `b`.

```python
a = 3
b = 8
a = b
b = a
print(a, b)
```
::: solution
```text
8 8
```

After `a = b`, both variables hold 8: the 3 has been overwritten and is lost for ever. Then `b = a` copies 8 back into `b`. To swap, we must keep a copy of one value before overwriting it — just as, to swap the drinks in two full glasses, you need a third, empty glass.
:::
:::

::: algorithm Swapping two items {#alg-swap}
To swap `items[i]` and `items[j]`:

```text
temp ← items[i]
items[i] ← items[j]
items[j] ← temp
```
:::

The variable `temp` is the empty glass. In Python the three lines work exactly as written, and Python also has a one-line swap that does the same job:

```python
items[i], items[j] = items[j], items[i]
```

Python works out *both* values on the right first, and only then stores them on the left, so nothing is overwritten too early. Most other languages do not have this, which is why exam questions expect the three-line version with `temp`.

## One pass {#sec-pass}

::: definition Pass {#def-pass}
A **pass** of bubble sort goes through the list once from the start, comparing each pair of **neighbouring** items — positions 0 and 1, then 1 and 2, then 2 and 3, and so on to the end — and swapping the two whenever they are in the wrong order (the left one bigger than the right one).
:::

::: example The first pass on six numbers {#ex-one-pass}
Carry out one pass of bubble sort on `[5, 2, 8, 1, 9, 3]`, showing the list after each comparison.
::: solution
There are six items, so five pairs of neighbours.

| compare | positions | in order? | list afterwards |
|---|---|---|---|
| 5 and 2 | 0, 1 | no — swap | `[2, 5, 8, 1, 9, 3]` |
| 5 and 8 | 1, 2 | yes | `[2, 5, 8, 1, 9, 3]` |
| 8 and 1 | 2, 3 | no — swap | `[2, 5, 1, 8, 9, 3]` |
| 8 and 9 | 3, 4 | yes | `[2, 5, 1, 8, 9, 3]` |
| 9 and 3 | 4, 5 | no — swap | `[2, 5, 1, 8, 3, 9]` |

Five comparisons, three swaps. The list is not sorted yet, but look at 9: once the pass reached it, it was the biggest item seen so far, so it won every comparison after that and was carried along to the end. Big items rise to the end like bubbles rising in a fizzy drink — which is where the name comes from.

The same pass in Python, printing the list after every comparison:

```python
items = [5, 2, 8, 1, 9, 3]
for i in range(len(items) - 1):
    if items[i] > items[i + 1]:
        items[i], items[i + 1] = items[i + 1], items[i]
    print(items)
```

Output:

```text
[2, 5, 8, 1, 9, 3]
[2, 5, 8, 1, 9, 3]
[2, 5, 1, 8, 9, 3]
[2, 5, 1, 8, 9, 3]
[2, 5, 1, 8, 3, 9]
```

The loop runs `i` from 0 to 4 and compares `items[i]` with `items[i + 1]`, so the last pair compared is positions 4 and 5. That is why the range is `len(items) - 1`, not `len(items)`.
:::
:::

::: widget tracer
code: items = [5, 2, 8, 1] | for i in range(len(items) - 1): |     if items[i] > items[i + 1]: |         temp = items[i] |         items[i] = items[i + 1] |         items[i + 1] = temp | print(items)
vars: i; temp; items
caption: One pass over four items, using the three-line swap with `temp`. Step through the first swap slowly: after `temp = items[i]` the 5 is safe in `temp`; after the next line the list briefly holds two 2s (`[2, 2, 8, 1]`); the third line puts the 5 back from `temp`. Which pairs are swapped in this pass, and where does 8 end up?
:::

What happened to 9 always happens to the largest item, wherever it starts. This is the fact that makes bubble sort work.

::: theorem What a pass achieves {#thm-pass}
After the first pass of bubble sort, the largest item is in the last position. After the second pass, the two largest items are in the last two positions, in order. In general, after pass $k$ the $k$ largest items are in their final places at the end of the list. So a list of $n$ items is sorted after at most $n - 1$ passes.
:::

::: proof
Follow the largest item during the first pass. Before the pass reaches it, it does not move. From the comparison where it is first involved, it is the bigger of every pair it is in, so it is swapped one place to the right each time, until it reaches the last position. The second pass does the same for the largest of the *other* items, which stops when it meets the largest item, because that is bigger; so it ends up second from last. Each pass adds one more item to the sorted block at the end. After $n - 1$ passes the $n - 1$ largest items are in place, and the one item left over must be the smallest, already in the first position.
:::

## The whole algorithm {#sec-algorithm}

Putting passes together gives bubble sort. [[#thm-pass]] also tells us that each pass can be **one comparison shorter** than the last: after pass 1 the last item is already in place, so pass 2 need not compare it, and so on. And if a pass makes **no swaps at all**, every pair of neighbours is in order — so the whole list is sorted and we can stop early. A flag called `swapped` records whether the current pass has swapped anything.

::: algorithm Bubble sort {#alg-bubble}
```text
n ← LEN(items)
swapped ← TRUE
WHILE swapped = TRUE AND n > 1
    swapped ← FALSE
    FOR i ← 0 TO n - 2
        IF items[i] > items[i + 1] THEN
            temp ← items[i]
            items[i] ← items[i + 1]
            items[i + 1] ← temp
            swapped ← TRUE
        ENDIF
    ENDFOR
    n ← n - 1
ENDWHILE
```
:::

Here `n` is the length of the part that is not yet known to be in place. Each pass compares positions 0 and 1 up to positions $n-2$ and $n-1$, then `n` goes down by one. The loop ends when a pass made no swaps, or when only one item is left to consider.

::: example Bubble sort in Python {#ex-bubble-python}
Program [[#alg-bubble]], print the list after each pass, and count the comparisons and swaps for `[5, 2, 8, 1, 9, 3]`.
::: solution
```python
items = [5, 2, 8, 1, 9, 3]
n = len(items)
comparisons = 0
swaps = 0
swapped = True
while swapped and n > 1:
    swapped = False
    for i in range(n - 1):
        comparisons = comparisons + 1
        if items[i] > items[i + 1]:
            items[i], items[i + 1] = items[i + 1], items[i]
            swaps = swaps + 1
            swapped = True
    n = n - 1
    print(items)
print("comparisons:", comparisons, "swaps:", swaps)
```

Output:

```text
[2, 5, 1, 8, 3, 9]
[2, 1, 5, 3, 8, 9]
[1, 2, 3, 5, 8, 9]
[1, 2, 3, 5, 8, 9]
comparisons: 14 swaps: 7
```

| pass | comparisons | list after the pass | in final place |
|---|---|---|---|
| 1 | 5 | `[2, 5, 1, 8, 3, 9]` | 9 |
| 2 | 4 | `[2, 1, 5, 3, 8, 9]` | 8, 9 |
| 3 | 3 | `[1, 2, 3, 5, 8, 9]` | 5, 8, 9 |
| 4 | 2 | `[1, 2, 3, 5, 8, 9]` (no swaps) | all |

The list was already sorted after pass 3, but the algorithm cannot know that until a pass with no swaps proves it, so pass 4 is a checking pass. Total: $5 + 4 + 3 + 2 = 14$ comparisons. `for i in range(n - 1)` gives `i` from 0 to $n - 2$, matching `FOR i ← 0 TO n - 2`.
:::
:::

Watch bubble sort on bars. Each step says which two items are compared and whether they swap; the counters keep score.

::: widget sorter
list: 5; 2; 8; 1; 9; 3
algorithm: bubble
choose: false
caption: Bubble sort on the list of [[#ex-bubble-python]]. Step through the first pass and watch 9 carried to the right. After each pass one more bar turns to its final colour at the right-hand end. At the end the counters should say 14 comparisons and 7 swaps. Then press Reversed to get `9 8 5 3 2 1` and sort again: how many comparisons and swaps now?
:::

::: quiz
What is the list `[4, 3, 2, 1]` after the **first pass** of bubble sort?
- [ ] `[1, 2, 3, 4]`
- [x] `[3, 2, 1, 4]`
- [ ] `[3, 4, 2, 1]`
- [ ] `[1, 4, 3, 2]`
::: solution
Compare 4 and 3: swap, `[3, 4, 2, 1]`. Compare 4 and 2: swap, `[3, 2, 4, 1]`. Compare 4 and 1: swap, `[3, 2, 1, 4]`. The largest item, 4, has bubbled to the end; the rest have each moved only one place to the left. One pass is not enough to sort a list that is in reverse order.
:::
:::

::: warning Going one step too far
A first attempt at a pass often uses `for i in range(len(items)):`. On the last time round, `i` is the last position and `items[i + 1]` is *beyond* the end of the list, so Python stops with `IndexError: list index out of range`. A list of $n$ items has only $n - 1$ pairs of neighbours, so the loop must stop one position early: `range(len(items) - 1)`, or `FOR i ← 0 TO n - 2` in pseudocode. In languages that do not check list positions, the same mistake silently compares with whatever happens to be stored after the list — a much nastier bug.
:::

## How much work? {#sec-cost}

Bubble sort's work depends a lot on the starting order of the list.

**The worst case** is a list in reverse order, such as `[6, 5, 4, 3, 2, 1]`. Every comparison finds a pair in the wrong order, so every comparison is also a swap, and every pass is needed. For 6 items the passes make $5 + 4 + 3 + 2 + 1 = 15$ comparisons and 15 swaps.

**The best case** is a list that is already sorted. The first pass makes $n - 1$ comparisons, finds nothing to swap, and the algorithm stops: 5 comparisons and no swaps for 6 items.

::: theorem Comparisons in bubble sort {#thm-bubble-count}
For a list of $n$ items, bubble sort ([[#alg-bubble]]) makes

- $n - 1$ comparisons and no swaps in the **best case** (a list already in order);
- $(n-1) + (n-2) + \dots + 2 + 1 = \dfrac{n(n-1)}{2}$ comparisons in the **worst case** (a list in reverse order), and the same number of swaps.
:::

::: proof
In the best case the first pass makes $n - 1$ comparisons and no swaps, so `swapped` stays false and the loop ends. In the worst case, the smallest item starts at the end and moves only one place left per pass (a pass carries big items right, but each small item can move left at most once per pass), so it needs all $n - 1$ passes, of lengths $n - 1, n - 2, \dots, 1$. To add these up, write the sum forwards and backwards: each of the $n - 1$ columns adds to $n$, so twice the sum is $n(n-1)$. In reverse order every pair of neighbours compared is out of order, so every comparison is a swap.
:::

That formula is the heart of the matter. Put in some numbers:

| items $n$ | worst case $\frac{n(n-1)}{2}$ |
|---|---|
| 6 | 15 |
| 10 | 45 |
| 100 | 4,950 |
| 1,000 | 499,500 |
| 1,000,000 | 499,999,500,000 |

When the list gets 10 times longer, the work gets about **100 times** bigger, because there are 10 times as many passes and each pass is 10 times as long. A million items need about half a million million comparisons — minutes or hours even for a fast computer, when the sorting method in [[algorithms-1/merge-sort]] needs about twenty million.

::: example Fast and slow lists {#ex-turtles}
Sort `[6, 1, 2, 3, 4, 5]` and `[2, 3, 4, 5, 6, 1]` with the program of [[#ex-bubble-python]]. Both are "nearly sorted", with one item out of place. Why is one so much quicker than the other?
::: solution
For `[6, 1, 2, 3, 4, 5]`:

```text
[1, 2, 3, 4, 5, 6]
[1, 2, 3, 4, 5, 6]
comparisons: 9 swaps: 5
```

For `[2, 3, 4, 5, 6, 1]`:

```text
[2, 3, 4, 5, 1, 6]
[2, 3, 4, 1, 5, 6]
[2, 3, 1, 4, 5, 6]
[2, 1, 3, 4, 5, 6]
[1, 2, 3, 4, 5, 6]
comparisons: 15 swaps: 5
```

In the first list the big 6 is at the wrong end. A big item travels all the way to the right **in a single pass**, so one pass sorts the list and a second confirms it. In the second list the small 1 is at the wrong end, and a small item moves only **one place left per pass**, so it takes five passes to reach the front — as many comparisons as the worst case. People who study sorting call big items that move fast "rabbits" and small items that crawl "turtles". Bubble sort is quick on nearly-sorted lists only if there are no turtles.
:::
:::

The number of swaps has a neat meaning too. Each swap fixes exactly one pair of items that were in the wrong order relative to each other, and creates no new wrong pairs. So bubble sort makes exactly as many swaps as there are **out-of-order pairs** in the starting list. In `[5, 2, 8, 1, 9, 3]` they are (5, 2), (5, 1), (5, 3), (2, 1), (8, 1), (8, 3) and (9, 3) — seven pairs, and seven swaps.

::: quiz
Bubble sort with the early stop sorts a list of 5 items that is in **reverse** order. How many comparisons does it make?
- [ ] 4
- [ ] 5
- [x] 10
- [ ] 25
::: solution
Reverse order is the worst case: passes of 4, 3, 2 and 1 comparisons, $4 + 3 + 2 + 1 = 10 = \frac{5 \times 4}{2}$. A version without the shorter passes would make $4 \times 4 = 16$; 25 would be 5 passes of 5 comparisons, more than any version needs.
:::
:::

::: history
Sorting was one of the first big jobs given to machines. For the 1890 United States census, Herman Hollerith's electric machines read and counted the answers from punched cards, and machines that sorted punched cards into order soon followed; whole offices of them were still sorting data in the 1950s. When electronic computers arrived, the simplest exchange sorts, including the one we now call bubble sort, were among the first methods programmed, and the name "bubble sort" became common in the early 1960s. Experts are not fond of it: Donald Knuth, in *Sorting and Searching* (1973), concluded that bubble sort has little to recommend it except its catchy name and some interesting mathematics. It survives because it is the easiest sort to understand — which is exactly why we start with it.
:::

## Where this leads {#sec-leads}

Bubble sort moves items one place at a time, which is why it is slow. [[algorithms-1/insertion-sort]] keeps the same simple "compare two items" step but moves each item straight to where it belongs in a growing sorted part, and is much better on nearly-sorted lists. [[algorithms-1/merge-sort]] uses a completely different idea and leaves both far behind on long lists. In [[algorithms-1/comparing-algorithms]] we put their comparison counts side by side, and in [[algorithms-2/big-o-notation]] the formula $\frac{n(n-1)}{2}$ is summed up in two characters: $O(n^2)$.

::: summary
- The **sorting problem**: rearrange a list so each item is less than or equal to the next, keeping exactly the same items.
- To swap two items, keep a copy first: `temp ← a`, `a ← b`, `b ← temp` (in Python, also `a, b = b, a`).
- A **pass** of bubble sort compares each pair of neighbours from left to right and swaps them if they are in the wrong order; after pass $k$ the $k$ largest items are in their final places.
- Each pass can be one comparison shorter than the one before, and if a pass makes no swaps the list is sorted and we stop.
- Best case (already sorted): $n - 1$ comparisons, no swaps. Worst case (reverse order): $\frac{n(n-1)}{2}$ comparisons and swaps.
- Ten times as many items means about a hundred times as much work, so bubble sort is too slow for long lists.
- A pass over $n$ items has only $n - 1$ pairs: `range(len(items) - 1)`, or an `IndexError` follows.
:::

## Exercises

::: exercise The first pass {level=1}
Write the list `[6, 2, 9, 4, 1]` after the first pass of bubble sort. How many swaps did the pass make?
::: solution
Compare 6 and 2: swap, `[2, 6, 9, 4, 1]`. 6 and 9: in order. 9 and 4: swap, `[2, 6, 4, 9, 1]`. 9 and 1: swap, `[2, 6, 4, 1, 9]`.

After the first pass: `[2, 6, 4, 1, 9]`, with **3** swaps. The largest item, 9, is now at the end.
:::
:::

::: exercise Comparisons in one pass {level=1 check="7"}
A list has 8 items. How many comparisons does the **first** pass of bubble sort make? (Enter the number.)
::: solution
8 items have **7** pairs of neighbours (positions 0–1, 1–2, …, 6–7), so the first pass makes 7 comparisons.
:::
:::

::: exercise A broken swap {level=1}
This code should swap the first two items of `cards`. What does it print, and how should it be fixed?

```python
cards = [7, 2, 5]
cards[0] = cards[1]
cards[1] = cards[0]
print(cards)
```
::: solution
It prints `[2, 2, 5]`. The first line copies 2 over the 7, which is lost, and the second line copies the 2 back. Fix it with a temporary variable,

```python
cards = [7, 2, 5]
temp = cards[0]
cards[0] = cards[1]
cards[1] = temp
print(cards)
```

which prints `[2, 7, 5]` — or with Python's one-line swap `cards[0], cards[1] = cards[1], cards[0]`.
:::
:::

::: exercise Pass by pass {level=2 check="4"}
Sort `[7, 3, 5, 1, 4]` with [[#alg-bubble]]. Show the list after each pass and say how many passes are made, including the final pass with no swaps. (Enter the number of passes.)
::: solution
| pass | list after the pass | swaps |
|---|---|---|
| 1 | `[3, 5, 1, 4, 7]` | 4 |
| 2 | `[3, 1, 4, 5, 7]` | 2 |
| 3 | `[1, 3, 4, 5, 7]` | 1 |
| 4 | `[1, 3, 4, 5, 7]` | 0 |

**4** passes. The list is sorted after pass 3, and pass 4 confirms it by making no swaps. The comparisons are $4 + 3 + 2 + 1 = 10$ and the swaps $4 + 2 + 1 = 7$ — which, as the chapter showed, is the number of out-of-order pairs in `[7, 3, 5, 1, 4]`.
:::
:::

::: exercise The worst case for ten {level=2 check="45"}
How many comparisons does [[#alg-bubble]] make on a list of 10 items in reverse order? (Enter the number.)
::: solution
The passes make $9 + 8 + 7 + \dots + 1$ comparisons, which is $\frac{10 \times 9}{2} =$ **45**.
:::
:::

::: exercise Largest first {level=2}
Change the Python program of [[#ex-bubble-python]] so that it sorts into **descending** order (largest first), and test it on `[7, 3, 5, 1, 4]`.
::: solution
Only the comparison changes: swap when the left item is **smaller** than the right.

```python
items = [7, 3, 5, 1, 4]
n = len(items)
swapped = True
while swapped and n > 1:
    swapped = False
    for i in range(n - 1):
        if items[i] < items[i + 1]:
            items[i], items[i + 1] = items[i + 1], items[i]
            swapped = True
    n = n - 1
print(items)
```

Output:

```text
[7, 5, 4, 3, 1]
```

Now each pass carries the *smallest* item to the end.
:::
:::

::: exercise Count the swaps without sorting {level=3 check="5"}
Without running bubble sort, work out how many swaps it will make on `[4, 3, 1, 2]` by counting the out-of-order pairs. Then check by sorting it pass by pass. (Enter the number of swaps.)
::: solution
A pair is out of order when the earlier item is bigger. The pairs in `[4, 3, 1, 2]` are: (4, 3) yes, (4, 1) yes, (4, 2) yes, (3, 1) yes, (3, 2) yes, (1, 2) no. That is **5** out-of-order pairs, so 5 swaps.

Check: pass 1 gives `[3, 4, 1, 2]` → `[3, 1, 4, 2]` → `[3, 1, 2, 4]` (3 swaps); pass 2 gives `[1, 3, 2, 4]` → `[1, 2, 3, 4]` (2 swaps); pass 3 compares 1 and 2 and swaps nothing. Total $3 + 2 = 5$ swaps, in $3 + 2 + 1 = 6$ comparisons.
:::
:::

::: exercise Stopping early {level=3 check="9"}
How many comparisons does [[#alg-bubble]] make on `[1, 2, 3, 4, 6, 5]`? How many would a version **without** the early stop make (one that always does all $n - 1$ passes, each one shorter than the last)? (Enter the number for the version with the early stop.)
::: solution
With the early stop: pass 1 makes 5 comparisons and one swap (6 and 5), giving `[1, 2, 3, 4, 5, 6]`; pass 2 makes 4 comparisons and no swaps, so the algorithm stops. Total **9**.

Without the early stop it would carry on with passes of 3, 2 and 1 comparisons, for $5 + 4 + 3 + 2 + 1 = 15$ in total — six wasted comparisons on a list that was already sorted. For a list of a million nearly-sorted items, the flag saves almost all the work. (But remember the turtles of [[#ex-turtles]]: if the out-of-place item is a small one near the end, the early stop cannot help much.)
:::
:::

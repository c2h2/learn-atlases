Two classes have each put their test results in order, best first, and the head of year wants one list for the whole year group. Nobody needs to start sorting again from scratch. Put the two class lists side by side and look at the top of each: the better of those two scores is the best in the whole year, so it goes first in the new list. Cross it off and look again at the two tops. Each look moves one score into the new list, and when one class list runs out, the rest of the other is simply copied across. Combining two sorted lists like this is called **merging**, and it is quick and easy.

Now the clever part. If merging two sorted lists is easy, we can sort a list by splitting it into two halves, sorting each half, and merging them. And how do we sort each half? The same way: split it, sort the quarters, merge. Keep splitting until the pieces have one item each — a list of one item is already sorted — and then merge them back together, pair by pair. This is **merge sort**.

[[algorithms-1/bubble-sort]] and [[algorithms-1/insertion-sort]] need about half a million comparisons for a thousand items in the worst case. Merge sort needs fewer than ten thousand. In this chapter we learn to merge, follow merge sort on a list by hand with the state after every merge, program it in Python, and see where its speed comes from — and what it costs in exchange.

## Merging two sorted lists {#sec-merge}

::: definition Merge {#def-merge}
To **merge** two lists that are each sorted is to combine them into one sorted list containing all their items. Because each list is sorted, the smallest item not yet used is always at the front of one of the two lists, so merging repeatedly compares the two front items and moves the smaller one to the result.
:::

::: algorithm Merging two sorted lists {#alg-merge}
```text
result ← []
i ← 0
j ← 0
WHILE i < LEN(left) AND j < LEN(right)
    IF left[i] ≤ right[j] THEN
        append left[i] to result
        i ← i + 1
    ELSE
        append right[j] to result
        j ← j + 1
    ENDIF
ENDWHILE
append the rest of left, from position i, to result
append the rest of right, from position j, to result
```
:::

`i` and `j` mark the front of what is left of each list. When one list runs out, the loop stops; at that moment everything left in the other list is bigger than everything already in `result`, and it is in order, so it is copied across as it is. (Only one of the last two lines actually adds anything: the list that ran out has nothing left.)

::: example Merging by hand {#ex-merge}
Merge `left = [2, 5, 8, 9]` and `right = [1, 3, 4, 7]`.
::: solution
| `i` | `j` | compare | take | `result` |
|---|---|---|---|---|
| 0 | 0 | 2 and 1 | 1 (right) | `[1]` |
| 0 | 1 | 2 and 3 | 2 (left) | `[1, 2]` |
| 1 | 1 | 5 and 3 | 3 (right) | `[1, 2, 3]` |
| 1 | 2 | 5 and 4 | 4 (right) | `[1, 2, 3, 4]` |
| 1 | 3 | 5 and 7 | 5 (left) | `[1, 2, 3, 4, 5]` |
| 2 | 3 | 8 and 7 | 7 (right) | `[1, 2, 3, 4, 5, 7]` |
| 2 | 4 | `right` is used up: copy 8, 9 | | `[1, 2, 3, 4, 5, 7, 8, 9]` |

Six comparisons for eight items. In Python, printing `result` after each comparison:

```python
left = [2, 5, 8, 9]
right = [1, 3, 4, 7]
result = []
i = 0
j = 0
while i < len(left) and j < len(right):
    if left[i] <= right[j]:
        result.append(left[i])
        i = i + 1
    else:
        result.append(right[j])
        j = j + 1
    print(result)
result = result + left[i:] + right[j:]
print("merged:", result)
```

Output:

```text
[1]
[1, 2]
[1, 2, 3]
[1, 2, 3, 4]
[1, 2, 3, 4, 5]
[1, 2, 3, 4, 5, 7]
merged: [1, 2, 3, 4, 5, 7, 8, 9]
```

`left[i:]` is a **slice**: the part of `left` from position `i` to the end, here `[8, 9]`. `right[j:]` with `j` = 4 is the empty list `[]`. Joining lists with `+` works as it does for strings.
:::
:::

::: theorem The cost of a merge {#thm-merge-cost}
Merging two sorted lists with $n$ items in total makes **at most $n - 1$ comparisons**, and moves each item exactly once.
:::

::: proof
Every comparison moves one item into `result`. The loop stops as soon as one list is used up, which happens at the latest when there is one item left in total (in the other list), so at most $n - 1$ items are moved by comparisons. The remaining items are copied without comparisons. Each item is moved into `result` exactly once, either after a comparison or in the final copy.
:::

The number of comparisons depends on how the two lists interleave. Merging `[1, 2, 3, 4]` with `[5, 6, 7, 8]` takes only 4 comparisons — `left` is used up after its four items have each been compared with 5, and the whole of `right` is copied. Merging `[1, 3, 5, 7]` with `[2, 4, 6, 8]` takes the full 7, because the lists take turns until the very end.

::: warning Don't forget the leftovers
If the two "append the rest" lines are left out, the merge loses items. In [[#ex-merge]] the loop stops when `right` is used up, with 8 and 9 still waiting in `left`, and the result is `[1, 2, 3, 4, 5, 7]` — two items have disappeared, and no error message says so. Checking that the output has as many items as the input is a quick test that catches this. (Writing `WHILE i < LEN(left) OR j < LEN(right)` instead is no fix either: once one list is used up, the comparison reads past its end.)
:::

## Split, then merge {#sec-split}

Merging needs two sorted lists. Merge sort makes them by splitting.

::: definition Merge sort {#def-merge-sort}
**Merge sort** sorts a list in two stages. First the list is **split** in half, and each half split in half again, until every piece contains a single item. Then the pieces are **merged** in pairs, back up in the order they were split, until a single sorted list remains. When a list with an odd number of items is split, one half gets the extra item (in this course, the left half).
:::

::: algorithm Merge sort {#alg-merge-sort}
To merge sort a list:

1. If the list has 0 or 1 items, it is already sorted: stop.
2. Split it into a left half and a right half.
3. Merge sort the left half.
4. Merge sort the right half.
5. Merge the two sorted halves with [[#alg-merge]].
:::

Steps 3 and 4 say "merge sort" inside the description of merge sort. That is not a mistake: each time, the list is half as long, so the halves get smaller and smaller until step 1 stops the process. An algorithm that uses itself on a smaller piece of the problem is called **recursive**; you will write merge sort that way in [[algorithms-2/divide-and-conquer]]. By hand, it is easiest to draw it as a picture: split all the way down, then merge all the way up.

::: example Merge sort by hand {#ex-by-hand}
Sort `[5, 2, 8, 1, 9, 3, 7, 4]` with merge sort, showing every split and every merge.
::: solution
**Splitting** (each line splits every piece of the line above):

```text
[5, 2, 8, 1, 9, 3, 7, 4]
[5, 2, 8, 1]          [9, 3, 7, 4]
[5, 2]   [8, 1]       [9, 3]   [7, 4]
[5] [2]  [8] [1]      [9] [3]  [7] [4]
```

**Merging** (each line merges neighbouring pairs of the line above):

```text
[5] [2]  [8] [1]      [9] [3]  [7] [4]
[2, 5]   [1, 8]       [3, 9]   [4, 7]
[1, 2, 5, 8]          [3, 4, 7, 9]
[1, 2, 3, 4, 5, 7, 8, 9]
```

The comparisons: the four merges of single items take 1 each (4 in total); merging `[2, 5]` with `[1, 8]` takes 3 and `[3, 9]` with `[4, 7]` takes 3 (6 in total); the last merge, `[1, 2, 5, 8]` with `[3, 4, 7, 9]`, takes 7. Altogether $4 + 6 + 7 = 17$ comparisons. Bubble sort could need up to 28 for eight items.
:::
:::

The merging half of the picture is a tree turned upside down: single items at the bottom, joined in pairs at each level, one sorted list at the top.

::: widget graph
nodes: 5@0,0; 2@1,0; 8@2,0; 1@3,0; 9@4,0; 3@5,0; 7@6,0; 4@7,0; 2 5@0.5,1; 1 8@2.5,1; 3 9@4.5,1; 4 7@6.5,1; 1 2 5 8@1.5,2; 3 4 7 9@5.5,2; 1 2 3 4 5 7 8 9@3.5,3
edges: 5>2 5; 2>2 5; 8>1 8; 1>1 8; 9>3 9; 3>3 9; 7>4 7; 4>4 7; 2 5>1 2 5 8; 1 8>1 2 5 8; 3 9>3 4 7 9; 4 7>3 4 7 9; 1 2 5 8>1 2 3 4 5 7 8 9; 3 4 7 9>1 2 3 4 5 7 8 9
caption: The merges of [[#ex-by-hand]] as a tree. Each box is a sorted list, made by merging the two boxes whose arrows point into it. Eight items need three levels of merging, because 8 can be halved three times ($8 \to 4 \to 2 \to 1$). Count the items on each level: every level holds all eight items once, which is why each level of merging costs fewer than eight comparisons.
:::

Now watch it on bars. The figure follows the same splits, merging the left half completely before the right half — the order the recursive description gives — but the merges are the same ones.

::: widget sorter
list: 5; 2; 8; 1; 9; 3; 7; 4
algorithm: merge
caption: Merge sort on the list of [[#ex-by-hand]]. The shaded range is the part being merged; each step compares the two front items and says which one goes next. Check that the comparisons counter ends at 17. Then use the buttons to run bubble sort and insertion sort on the same list and compare their counters. Press Reversed, or Shuffle a few times, and repeat: merge sort's count hardly changes, while the others swing between their best and worst cases.
:::

::: quiz
How many levels of merging does merge sort need for a list of 16 items?
- [ ] 2
- [x] 4
- [ ] 8
- [ ] 15
::: solution
16 can be halved four times: $16 \to 8 \to 4 \to 2 \to 1$. So the splitting has four levels below the whole list, and merging climbs back up through four levels: single items into pairs, pairs into fours, fours into eights, eights into the whole sixteen. (There are 15 *merges* in all — 8 + 4 + 2 + 1 — but only 4 levels.)
:::
:::

## Merge sort in Python {#sec-python}

The picture suggests a way to program merge sort with just loops. Skip the splitting — it only cuts the list into single items, which we have already — and do the merging level by level: merge neighbouring runs of length 1 into runs of 2, then runs of 2 into runs of 4, and so on, doubling the `width` each time until one run covers the whole list. This version is called **bottom-up merge sort**.

::: example Bottom-up merge sort {#ex-bottom-up}
```python
items = [5, 2, 8, 1, 9, 3, 7, 4]
comparisons = 0
width = 1
while width < len(items):
    result = []
    for start in range(0, len(items), 2 * width):
        left = items[start:start + width]
        right = items[start + width:start + 2 * width]
        i = 0
        j = 0
        while i < len(left) and j < len(right):
            comparisons = comparisons + 1
            if left[i] <= right[j]:
                result.append(left[i])
                i = i + 1
            else:
                result.append(right[j])
                j = j + 1
        result = result + left[i:] + right[j:]
    items = result
    width = width * 2
    print(items)
print("comparisons:", comparisons)
```

Explain how it works and give its output.
::: solution
Output:

```text
[2, 5, 1, 8, 3, 9, 4, 7]
[1, 2, 5, 8, 3, 4, 7, 9]
[1, 2, 3, 4, 5, 7, 8, 9]
comparisons: 17
```

The `while` loop runs once per level, with `width` = 1, 2 and 4. On each level the `for` loop visits the start of each pair of runs — `range(0, len(items), 2 * width)` counts in steps of `2 * width` — and slices out a `left` run and the `right` run after it. The inner `while` loop is [[#alg-merge]] exactly. The merged runs are collected in `result`, which becomes the new `items` for the next level. The three printed lines are the three merging lines of [[#ex-by-hand]], read from left to right, and the count of 17 comparisons agrees with our hand count.

For a list whose length is not a power of two, the last run on a level may be shorter, or have no partner at all: then `right` is the empty list and `left` is copied across unchanged. The bottom-up version may pair items up differently from splitting in half, but it sorts the list just as well.
:::
:::

## Why merge sort is fast {#sec-cost}

Count the work level by level. Every level of merging handles each item exactly once, and by [[#thm-merge-cost]] each merge makes fewer comparisons than it has items. So **each level costs fewer than $n$ comparisons**. How many levels are there? As many as the number of times $n$ can be halved until the pieces have one item — the same halving count that made [[algorithms-1/binary-search]] fast.

::: theorem Comparisons in merge sort {#thm-merge-sort-cost}
If a list has $n$ items and $n$ can be halved exactly $k$ times to reach 1 (so $n = 2^k$), merge sort makes fewer than $n \times k$ comparisons, whatever the order of the items.
:::

::: proof
There are $k$ levels of merging. On each level the lists being merged contain all $n$ items between them, each exactly once. A merge of lists with $m$ items in total makes at most $m - 1$ comparisons, so the merges on one level make at most $n$ minus the number of merges on that level — fewer than $n$. Adding up $k$ levels gives fewer than $n \times k$.
:::

For 8 items, $k = 3$, and the bound is 24; we needed 17. The number $k$ is the logarithm to base 2, $\log_2 n$, so merge sort makes about $n \log_2 n$ comparisons at most. Compare that with the $\frac{n(n-1)}{2}$ of bubble sort and insertion sort in the worst case:

| items $n$ | bubble or insertion sort, worst case | merge sort, about $n \log_2 n$ |
|---|---|---|
| 8 | 28 | 24 |
| 16 | 120 | 64 |
| 1,024 | 523,776 | 10,240 |
| 1,000,000 | 499,999,500,000 | about 20,000,000 |

For a handful of items the difference is small, and the simple sorts may even win because they have less bookkeeping. For a million items merge sort does about **25,000 times** less work. That is the difference between a program that takes a second and one that takes about seven hours.

The reason is the same halving that made binary search fast. Bubble sort makes about $n$ passes of about $n$ comparisons each. Merge sort makes only about $\log_2 n$ levels — 20 for a million items — of fewer than $n$ comparisons each. Splitting a problem into halves, solving the halves and combining the answers is a strategy called **divide and conquer**, and it is behind many of the fastest algorithms known.

::: widget plot
f: x*(x-1)/2; x*log2(x)
x: 1, 64
y: 0, 2100
labels: n(n-1)/2 \text{ (bubble, insertion: worst case)}; n\log_2 n \text{ (merge sort)}
caption: Worst-case comparisons for sorting $n$ items, for $n$ up to 64. Below about 8 items the two curves are close. After that the curve for bubble and insertion sort bends upwards ever more steeply, while merge sort's grows only a little faster than a straight line. At $n = 64$ the counts are 2,016 and 384.
:::

### Merge sort is steady {#sec-steady}

Merge sort's work hardly depends on the order of the list, as the next example shows.

::: example Sorted, reversed and mixed {#ex-steady}
Run the program of [[#ex-bottom-up]] on the sorted list `[1, 2, 3, 4, 5, 6, 7, 8]` and the reversed list `[8, 7, 6, 5, 4, 3, 2, 1]`. Compare the comparison counts with the 17 for `[5, 2, 8, 1, 9, 3, 7, 4]` and with insertion sort.
::: solution
Sorted list:

```text
[1, 2, 3, 4, 5, 6, 7, 8]
[1, 2, 3, 4, 5, 6, 7, 8]
[1, 2, 3, 4, 5, 6, 7, 8]
comparisons: 12
```

Reversed list:

```text
[7, 8, 5, 6, 3, 4, 1, 2]
[5, 6, 7, 8, 1, 2, 3, 4]
[1, 2, 3, 4, 5, 6, 7, 8]
comparisons: 12
```

Both need 12: in every merge one list is entirely smaller than the other, so it is used up after half the items and the rest are copied. The mixed list needed 17, which is the most possible for eight items. So merge sort's work stays between 12 and 17 for *every* order of eight different items — it has no really bad inputs.

Insertion sort, by contrast, swings from 7 comparisons (sorted) to 28 (reversed). On an already sorted list it beats merge sort; on a reversed one it needs more than twice as many. Merge sort cannot take advantage of a list that is nearly in order, but it never pays the price of a bad one.
:::
:::

### The price: memory {#sec-memory}

Bubble sort and insertion sort rearrange the items inside the list they are given; apart from a few variables they need no extra memory. They are said to sort **in place**. Merge sort cannot merge in place: the merged result goes into a **new list**, and while the last merge is happening, the two halves and the result together hold every item twice. So merge sort needs extra memory roughly as big as the list itself. For a list of a few thousand numbers that does not matter. For data that only just fits in the computer's memory, it can — one reason why other fast sorts, such as quicksort in [[algorithms-2/quicksort]], are often used instead.

::: quiz
How many comparisons does it take to merge `[1, 2, 3]` with `[4, 5, 6]`?
- [ ] 1
- [x] 3
- [ ] 5
- [ ] 6
::: solution
1 is compared with 4 and taken, then 2 with 4, then 3 with 4. Now `left` is used up, and 4, 5, 6 are copied across with no more comparisons: **3** in all. The most a merge of six items can need is 5 (when the lists interleave, like `[1, 3, 5]` and `[2, 4, 6]`).
:::
:::

::: history
Merge sort is one of the oldest computer algorithms. In 1945, while the EDVAC computer was being designed, John von Neumann wrote a program for it that sorted by merging — one of the first programs ever written for a stored-program computer, and written partly to show that such a machine could do work other than arithmetic. Merging was already familiar from punched-card machines, which could merge two sorted decks of cards into one, and for decades afterwards merge sort was the standard way to sort data stored on magnetic tape, which can only be read from start to end — exactly the way a merge reads its two lists.
:::

## Where this leads {#sec-leads}

Merge sort completes our three sorting algorithms. [[algorithms-1/comparing-algorithms]] puts all of them, and both searches, side by side and asks how to choose. In [[algorithms-2/divide-and-conquer]] merge sort is written as a recursive function, proved correct, and its running time described as $O(n \log n)$; [[algorithms-2/quicksort]] is a different divide-and-conquer sort that splits the list by size rather than by position, and sorts in place. As the history note in [[algorithms-1/insertion-sort]] explained, Python's own `sorted()` merges sorted runs, just like the bottom-up version in this chapter.

::: summary
- **Merging** two sorted lists repeatedly compares the two front items and moves the smaller to the result; when one list is used up, the rest of the other is copied. Merging $n$ items takes at most $n - 1$ comparisons.
- **Merge sort** splits a list in half again and again until every piece has one item, then merges the pieces in pairs, level by level, back into one sorted list.
- Bottom-up merge sort skips the splitting: it merges runs of width 1, 2, 4, … with loops.
- Each level of merging costs fewer than $n$ comparisons, and there are about $\log_2 n$ levels, so merge sort makes about $n \log_2 n$ comparisons at most: about 20 million for a million items, against half a million million for bubble sort.
- Its work hardly depends on the order of the input; it is not faster on nearly-sorted lists.
- It needs extra memory for the merged lists, unlike bubble and insertion sort, which sort in place.
- Never forget to copy the leftovers at the end of a merge.
:::

## Exercises

::: exercise Merge two lists {level=1 check="5"}
Merge `[3, 8, 10]` and `[1, 9, 12]`. Write the result and count the comparisons. (Enter the number of comparisons.)
::: solution
1 < 3: take 1. 3 < 9: take 3. 8 < 9: take 8. 10 > 9: take 9. 10 < 12: take 10. Now `left` is used up; copy 12.

Result `[1, 3, 8, 9, 10, 12]` after **5** comparisons — the most possible for 6 items, because the two lists took turns until the very end.
:::
:::

::: exercise Levels {level=1 check="5"}
A list has 32 items. How many single-item pieces does merge sort split it into, and how many levels of merging are there? (Enter the number of levels.)
::: solution
It is split into **32** pieces of one item. 32 halves five times ($32 \to 16 \to 8 \to 4 \to 2 \to 1$), so there are **5** levels of merging: pieces of 1 into 2, 2 into 4, 4 into 8, 8 into 16, 16 into 32.
:::
:::

::: exercise Four items {level=1}
Show every split and every merge when merge sort sorts `[6, 3, 7, 2]`. How many comparisons are made?
::: solution
```text
[6, 3, 7, 2]
[6, 3]      [7, 2]
[6] [3]     [7] [2]
[3, 6]      [2, 7]
[2, 3, 6, 7]
```

Merging `[6]` and `[3]`: 1 comparison. `[7]` and `[2]`: 1. `[3, 6]` and `[2, 7]`: 2 < 3, take 2; 3 < 7, take 3; 6 < 7, take 6; copy 7 — 3 comparisons. Total **5**.
:::
:::

::: exercise Eight items by hand {level=2}
Sort `[7, 3, 5, 1, 4, 8, 2, 6]` with merge sort. Show the list after each level of merging, and count the comparisons.
::: solution
```text
[7] [3]  [5] [1]      [4] [8]  [2] [6]
[3, 7]   [1, 5]       [4, 8]   [2, 6]
[1, 3, 5, 7]          [2, 4, 6, 8]
[1, 2, 3, 4, 5, 6, 7, 8]
```

Level 1: four merges of 1 comparison each, 4. Level 2: `[3, 7]` with `[1, 5]` takes 3 (1, 3, 5, then copy 7); `[4, 8]` with `[2, 6]` takes 3 (2, 4, 6, then copy 8); 6 in all. Level 3: `[1, 3, 5, 7]` with `[2, 4, 6, 8]` alternates to the end, 7 comparisons. Total $4 + 6 + 7 =$ 17. The program of [[#ex-bottom-up]] with this list prints

```text
[3, 7, 1, 5, 4, 8, 2, 6]
[1, 3, 5, 7, 2, 4, 6, 8]
[1, 2, 3, 4, 5, 6, 7, 8]
comparisons: 17
```
:::
:::

::: exercise Few or many {level=2 check="4"}
Two sorted lists of four items each are merged. What is the smallest possible number of comparisons, and what is the largest? Give an example of each. (Enter the smallest.)
::: solution
**Smallest: 4.** If every item of one list is smaller than every item of the other, as with `[1, 2, 3, 4]` and `[5, 6, 7, 8]`, each of the four small items is compared once with 5, and then the other list is copied without comparisons.

**Largest: 7** ($8 - 1$). If the lists interleave, as with `[1, 3, 5, 7]` and `[2, 4, 6, 8]`, neither runs out until only one item is left.
:::
:::

::: exercise Where did they go? {level=2}
A student's merge leaves out the line `result = result + left[i:] + right[j:]`. What does it give for `left = [2, 5, 8, 9]` and `right = [1, 3, 4, 7]`? What would merge sort then give for `[5, 2, 8, 1]`?
::: solution
The loop stops when `right` is used up, after six items, so the result is `[1, 2, 3, 4, 5, 7]`: the 8 and 9 that were still in `left` are lost.

In merge sort the damage repeats on every level. Merging `[5]` with `[2]` takes 2, then `right` is used up and 5 is lost: `[2]`. Merging `[8]` with `[1]` gives `[1]`. Merging `[2]` with `[1]` gives `[1]`. So "sorting" `[5, 2, 8, 1]` returns `[1]` — three of the four items vanish. Every merge loses at least one item, because the loop always stops with something left in one of the lists.
:::
:::

::: exercise How much faster? {level=3 check="10240"}
For $n = 1024$ items ($1024 = 2^{10}$), use [[#thm-merge-sort-cost]] to give a number that merge sort's comparisons are always below. How many times bigger is bubble sort's worst case? (Enter the bound for merge sort.)
::: solution
1024 halves ten times to reach 1, so $k = 10$ and merge sort makes fewer than $1024 \times 10 =$ **10,240** comparisons. Bubble sort's worst case is $\frac{1024 \times 1023}{2} = 523{,}776$. That is about $523{,}776 / 10{,}240 \approx 51$ times as many. (The exact worst case for merge sort on 1024 items is $10{,}240 - 1024 + 1 = 9{,}217$, so the true gap is even a little bigger.)
:::
:::

::: exercise An odd number of items {level=3 check="7"}
Sort `[9, 4, 7, 1, 5]` with merge sort by splitting in half, giving the left half the extra item when the length is odd. Show every split and merge, and count the comparisons. (Enter the number of comparisons.)
::: solution
```text
[9, 4, 7, 1, 5]
[9, 4, 7]           [1, 5]
[9, 4]   [7]        [1] [5]
[9] [4]
```

Merges, from the bottom:

- `[9]` with `[4]` → `[4, 9]`: 1 comparison.
- `[4, 9]` with `[7]` → `[4, 7, 9]`: 4 < 7, take 4; 9 > 7, take 7; copy 9. 2 comparisons.
- `[1]` with `[5]` → `[1, 5]`: 1 comparison.
- `[4, 7, 9]` with `[1, 5]` → `[1, 4, 5, 7, 9]`: 1 < 4, take 1; 4 < 5, take 4; 7 > 5, take 5; `right` used up, copy 7, 9. 3 comparisons.

Total $1 + 2 + 1 + 3 =$ **7**. (The bottom-up program pairs the items differently for a list of this length — it merges `[9]` with `[4]`, `[7]` with `[1]`, and leaves `[5]` alone until the last level — and makes 8 comparisons; both give the same sorted list.)
:::
:::

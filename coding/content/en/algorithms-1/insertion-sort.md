Watch someone pick up a hand of cards one at a time. They do not wait until all the cards are dealt and then sort them. They keep the cards already in their hand in order, and each time a new card arrives they slide it into its place: past the higher cards, until it sits just after a lower one. When the last card has been picked up, the hand is sorted.

A librarian shelving returned books does the same: the shelf is already in order, and each returned book is pushed in at the right place, with the books after it moving along to make room. Neither the card player nor the librarian ever swaps neighbours over and over like [[algorithms-1/bubble-sort]]; they move each new item **straight to where it belongs**.

This is **insertion sort**. In this chapter we write it in pseudocode and Python, show the list after every pass, and count its comparisons. In the worst case it does as much work as bubble sort. But on lists that are already nearly in order — which in real life is very common — it is far quicker, and that is why insertion sort is still used inside the sorting functions of modern programming languages.

## A sorted part that grows {#sec-idea}

Insertion sort splits the list into two parts: a **sorted part** on the left and an **unsorted part** on the right. At the start the sorted part is just the first item — a list of one item is always sorted. At each step the first item of the unsorted part is taken out and inserted into the correct place in the sorted part, which grows by one.

::: definition Insertion sort {#def-insertion-sort}
**Insertion sort** sorts a list by building a sorted part at the front. On each **pass** it takes the next item after the sorted part, called the **key**, moves every item of the sorted part that is bigger than the key one place to the right, and puts the key into the gap that opens up. After the last pass the sorted part is the whole list.
:::

Moving an item one place to the right to make room is called a **shift**. The heart of the algorithm is inserting one key, so let us look at that first.

::: example Inserting one item {#ex-insert-one}
The first four items of `[3, 7, 12, 18, 9]` are sorted. Insert the key 9 into the sorted part.
::: solution
Take 9 out, leaving a gap at position 4. Then compare 9 with the items of the sorted part **from the right**:

| compare | bigger than 9? | action | list (`_` is the gap) |
|---|---|---|---|
| | | take out the key 9 | `[3, 7, 12, 18, _]` |
| 18 | yes | shift 18 right | `[3, 7, 12, _, 18]` |
| 12 | yes | shift 12 right | `[3, 7, _, 12, 18]` |
| 7 | no | stop; put 9 in the gap | `[3, 7, 9, 12, 18]` |

Three comparisons and two shifts. We stop at 7 without looking at 3: since the sorted part is in order, everything to the left of 7 is smaller than 7, and so smaller than 9 as well. The same steps add a new score to a sorted leaderboard: put it at the end and slide it into place.
:::
:::

Doing this for every item, from the second to the last, gives the whole algorithm.

::: algorithm Insertion sort {#alg-insertion}
```text
FOR i ← 1 TO LEN(items) - 1
    key ← items[i]
    j ← i - 1
    WHILE j ≥ 0 AND items[j] > key
        items[j + 1] ← items[j]
        j ← j - 1
    ENDWHILE
    items[j + 1] ← key
ENDFOR
```
:::

::: widget tracer
code: items = [3, 7, 12, 18, 9] | key = items[4] | j = 3 | while j >= 0 and items[j] > key: |     items[j + 1] = items[j] |     j = j - 1 | items[j + 1] = key | print(items)
vars: key; j; items
caption: The insertion of [[#ex-insert-one]] as Python: one run of the inner loop of the algorithm. Watch `items` while the loop shifts: after the first shift it reads `[3, 7, 12, 18, 18]`, with 18 written twice — that is the "gap". The loop stops when `items[j]` is 7, which is not bigger than the key, and the last assignment drops 9 into position `j + 1` = 2.
:::

`i` is the position of the key, so the sorted part is positions 0 to $i - 1$. `j` walks left through the sorted part. While the item at `j` is bigger than the key, it is shifted one place right (into `j + 1`) and `j` moves left. The loop stops either because `j` has gone past the front of the list (the key is the smallest so far) or because `items[j]` is not bigger than the key — then the gap is at `j + 1`, and the key goes there. The outer loop starts at 1, not 0, because the first item on its own is already a sorted part.

::: example Insertion sort pass by pass {#ex-passes}
Sort `[5, 2, 8, 1, 9, 3]` with insertion sort, showing the list after each pass.
::: solution
In the table the sorted part is in **bold**.

| pass | key | what happens | list after the pass |
|---|---|---|---|
| start | | | **5**, 2, 8, 1, 9, 3 |
| 1 | 2 | 5 > 2, shift; reached the front | **2, 5**, 8, 1, 9, 3 |
| 2 | 8 | 5 < 8, stop at once | **2, 5, 8**, 1, 9, 3 |
| 3 | 1 | shift 8, 5, 2; reached the front | **1, 2, 5, 8**, 9, 3 |
| 4 | 9 | 8 < 9, stop at once | **1, 2, 5, 8, 9**, 3 |
| 5 | 3 | shift 9, 8, 5; 2 < 3, stop | **1, 2, 3, 5, 8, 9** |

Five passes for six items. Keys that are already bigger than everything in the sorted part (8 and 9) cost just one comparison each.
:::
:::

::: theorem What insertion sort keeps true {#thm-insertion}
After pass $i$ of insertion sort, the first $i + 1$ items of the list are the items that were originally in those positions, now in ascending order. So after the last pass, pass $n - 1$, all $n$ items are in order.
:::

::: proof
Before pass 1, the first item alone is in order. Suppose that before some pass the first $i$ items are in order. The pass takes the key from position $i$ and shifts right exactly the items of the sorted part that are bigger than it; these stay in order among themselves. The key goes immediately after the last item that is not bigger than it (or at the front, if there is none), so everything before it is less than or equal to it and everything after it is bigger. The first $i + 1$ items are therefore in order, and no item from further right has been touched. Repeating this for each pass gives the result.
:::

Notice the difference from bubble sort. After a pass of bubble sort, the items at the end are in their **final** places ([[algorithms-1/bubble-sort#thm-pass]]). After a pass of insertion sort, the items at the front are in order **among themselves**, but they may still move: in [[#ex-passes]], 5 was in position 1 after pass 1 and ended in position 3.

## Insertion sort in Python {#sec-python}

The pseudocode translates directly.

```python
items = [5, 2, 8, 1, 9, 3]
for i in range(1, len(items)):
    key = items[i]
    j = i - 1
    while j >= 0 and items[j] > key:
        items[j + 1] = items[j]
        j = j - 1
    items[j + 1] = key
print(items)
```

Output:

```text
[1, 2, 3, 5, 8, 9]
```

`FOR i ← 1 TO LEN(items) - 1` becomes `range(1, len(items))`, which stops just before `len(items)`. To count the work, we split the `while` test in two so that each comparison of an item with the key is counted, including the one that stops the loop.

::: example Counting comparisons and shifts {#ex-count}
Count the comparisons and shifts that insertion sort makes on `[5, 2, 8, 1, 9, 3]`, printing the list after each pass.
::: solution
```python
items = [5, 2, 8, 1, 9, 3]
comparisons = 0
shifts = 0
for i in range(1, len(items)):
    key = items[i]
    j = i - 1
    while j >= 0:
        comparisons = comparisons + 1
        if items[j] > key:
            items[j + 1] = items[j]
            shifts = shifts + 1
            j = j - 1
        else:
            break
    items[j + 1] = key
    print("pass", i, items)
print("comparisons:", comparisons, "shifts:", shifts)
```

Output:

```text
pass 1 [2, 5, 8, 1, 9, 3]
pass 2 [2, 5, 8, 1, 9, 3]
pass 3 [1, 2, 5, 8, 9, 3]
pass 4 [1, 2, 5, 8, 9, 3]
pass 5 [1, 2, 3, 5, 8, 9]
comparisons: 10 shifts: 7
```

Pass by pass the comparisons are 1, 1, 3, 1, 4. Bubble sort needed 14 comparisons on the same list. The 7 shifts equal the 7 swaps bubble sort made: both algorithms fix the same 7 out-of-order pairs, one per move.
:::
:::

Watch it happen. The figure moves the key left by swapping it with each bigger neighbour in turn, which has the same effect as shifting the bigger items right and dropping the key into the gap.

::: widget sorter
list: 5; 2; 8; 1; 9; 3
algorithm: insertion
choose: false
caption: Insertion sort on the list of [[#ex-count]]. The highlighted bar is the key; the line marks the end of the sorted part. Notice how quickly 8 and 9 are dealt with (one comparison each) and how far 1 has to travel. At the end the counters should show 10 comparisons and 7 swaps. Press Reversed and sort again: this is the worst case.
:::

::: quiz
Insertion sort is applied to `[9, 4, 7, 1, 5]`. What is the list after **two** passes?
- [ ] `[1, 4, 7, 9, 5]`
- [x] `[4, 7, 9, 1, 5]`
- [ ] `[4, 9, 7, 1, 5]`
- [ ] `[1, 4, 5, 7, 9]`
::: solution
Pass 1 inserts 4 before 9: `[4, 9, 7, 1, 5]`. Pass 2 inserts 7 between 4 and 9: `[4, 7, 9, 1, 5]`. The first three items are sorted among themselves; 1 and 5 have not been touched yet. (`[1, 4, 7, 9, 5]` is the list after three passes.)
:::
:::

::: warning Keep the key safe
The key must be copied into its own variable **before** any shifting, and the comparisons must use that variable. A tempting shortcut is to compare with `items[i]` instead of `key`:

```python
while j >= 0 and items[j] > items[i]:
```

But the first shift writes into position `i` (when `j + 1` is `i`), so after it `items[i]` no longer holds the key — it holds the item that was just shifted. The loop then compares with the wrong value and stops too early. On `[5, 2, 8, 1, 9, 3]` this version produces `[2, 5, 1, 8, 3, 9]`, which is not sorted. The `temp` variable in a swap and the `key` in insertion sort do the same job: they keep a value safe while its place is overwritten.

Also keep the two tests in the order `j >= 0 and items[j] > key`. Python's `and` checks the right-hand test only if the left one is true, so `items[j]` is never looked at when `j` has gone past the front. (Python would actually accept `items[-1]` — it means the *last* item — so the wrong order may not crash, but it reads an item it should not; in most other languages it reads outside the list.)
:::

## How much work? {#sec-cost}

Each pass of insertion sort makes one comparison for every item it shifts, plus one more for the item that stops it — unless the key travels all the way to the front, when there is nothing left to stop it.

- **Best case: the list is already sorted.** Every key is at least as big as the item before it, so every pass makes exactly one comparison and no shifts: $n - 1$ comparisons in total. This matches bubble sort's best case.
- **Worst case: the list is in reverse order.** Every key is smaller than everything in the sorted part and travels all the way to the front: pass $i$ makes $i$ comparisons and $i$ shifts. The total is $1 + 2 + \dots + (n - 1) = \frac{n(n-1)}{2}$, the same as bubble sort's worst case.

::: theorem Comparisons in insertion sort {#thm-insertion-count}
For a list of $n$ items, insertion sort makes $n - 1$ comparisons in the best case (already sorted) and $\dfrac{n(n-1)}{2}$ comparisons in the worst case (reverse order). The number of shifts always equals the number of out-of-order pairs in the original list.
:::

::: proof
The best and worst cases were counted above. For the shifts: when the key passes an item during a shift, that item was before the key in the list and bigger than it — an out-of-order pair — and after the shift they are in the right order. Two items that were in the right order never pass each other, because the key stops at the first item not bigger than it. So each out-of-order pair is fixed by exactly one shift, and nothing else causes a shift.
:::

So in the worst case insertion sort is no better than bubble sort. The difference is in the many lists that are *nearly* sorted: a leaderboard with one new score, a register with two late joiners, sensor readings that rise steadily with the odd blip.

::: example Bubble sort and insertion sort compared {#ex-compare}
Here are the comparisons each algorithm makes on six lists of six items (bubble sort with the early stop of [[algorithms-1/bubble-sort#alg-bubble]]; the counts come from the programs in this chapter and the last).

| list | bubble sort | insertion sort |
|---|---|---|
| `[1, 2, 3, 4, 5, 6]` (sorted) | 5 | 5 |
| `[1, 2, 3, 4, 6, 5]` | 9 | 6 |
| `[6, 1, 2, 3, 4, 5]` | 9 | 9 |
| `[2, 3, 4, 5, 6, 1]` | 15 | 9 |
| `[5, 2, 8, 1, 9, 3]` | 14 | 10 |
| `[6, 5, 4, 3, 2, 1]` (reverse) | 15 | 15 |

Explain the row `[2, 3, 4, 5, 6, 1]`.
::: solution
For bubble sort, 1 is a "turtle": a small item at the end moves only one place left per pass, so five passes are needed and the count is the worst case, 15.

For insertion sort, the keys 3, 4, 5 and 6 each cost one comparison (each is bigger than the item before it), and then the key 1 is compared with 6, 5, 4, 3 and 2 and goes to the front in **one** pass: $4 + 5 = 9$ comparisons. Insertion sort moves an item as far as it needs to go in a single pass, so one out-of-place item, wherever it is, costs at most about $n$ comparisons. On every list in the table insertion sort does no more work than bubble sort, and it is never worse on any list: both fix the same out-of-order pairs, but insertion sort never wastes a checking pass.
:::
:::

::: quiz
Which list makes insertion sort do the **fewest** comparisons?
- [ ] `[4, 3, 2, 1]`
- [ ] `[1, 4, 3, 2]`
- [x] `[1, 2, 4, 3]`
- [ ] `[3, 1, 4, 2]`
::: solution
`[1, 2, 4, 3]` has only one out-of-order pair, (4, 3). Passes 1 and 2 make one comparison each; pass 3 compares 3 with 4 (shift) and with 2 (stop): $1 + 1 + 2 = 4$ comparisons. `[3, 1, 4, 2]` needs $1 + 1 + 3 = 5$, and `[1, 4, 3, 2]` and `[4, 3, 2, 1]` need 6 each. The fewer out-of-order pairs a list has, the less work insertion sort does.
:::
:::

## Why insertion sort is still used {#sec-uses}

Insertion sort has a list of practical strengths that make up for its slow worst case:

- It is **fast on nearly-sorted data**, which is common in practice.
- It can sort items **as they arrive**, one at a time: each new item is inserted into the list sorted so far, as with the hand of cards. Bubble sort needs the whole list before it starts.
- It sorts **in place**: apart from `key`, `i` and `j`, it needs no extra memory.
- It is **stable**: two equal items stay in the same order as they started, because a key never moves past an item equal to it. That matters when sorting records — sort a class register by form group, and students in the same group stay in alphabetical order.
- For **short lists** (a few dozen items) its simple loop is faster in practice than cleverer algorithms, which do extra bookkeeping.

::: history
The sorting function built into Python, used by `sorted()` and `list.sort()`, is an algorithm called **Timsort**, written by Tim Peters for Python in 2002. It looks for stretches of the list that are already in order, uses insertion sort to extend short stretches to a minimum length (a few dozen items), and then merges the stretches together using the idea of [[algorithms-1/merge-sort]]. Timsort has since been adopted by other languages and systems, including Java for sorting lists of objects. So every time you call `sorted()` in Python, insertion sort is doing part of the job.
:::

## Where this leads {#sec-leads}

Bubble sort and insertion sort both compare items and move them a short way, and both need about $\frac{n^2}{2}$ comparisons in the worst case. To do fundamentally better we need a different idea. [[algorithms-1/merge-sort]] splits the list into halves, sorts the halves and merges them, and on long lists needs a tiny fraction of the comparisons. [[algorithms-1/comparing-algorithms]] then sets the three sorts and two searches side by side and asks which to choose when.

::: summary
- **Insertion sort** grows a sorted part at the front of the list. Each pass takes the next item (the **key**), shifts the bigger items of the sorted part one place right, and drops the key into the gap.
- After pass $i$ the first $i + 1$ items are in order among themselves, but unlike bubble sort they are not yet in their final places.
- The key must be saved in its own variable before shifting, and the loop must test `j >= 0` before `items[j] > key`.
- Best case (already sorted): $n - 1$ comparisons. Worst case (reverse order): $\frac{n(n-1)}{2}$ comparisons. Shifts = out-of-order pairs.
- It is quick on nearly-sorted lists, sorts items as they arrive, uses no extra memory and keeps equal items in order.
- Real sorting functions such as Python's Timsort use insertion sort for short pieces.
:::

## Exercises

::: exercise Pass by pass {level=1}
Sort `[8, 3, 6, 2]` with insertion sort. Write the list after each pass.
::: solution
| pass | key | list after the pass |
|---|---|---|
| 1 | 3 | `[3, 8, 6, 2]` |
| 2 | 6 | `[3, 6, 8, 2]` |
| 3 | 2 | `[2, 3, 6, 8]` |

In pass 3 the key 2 is smaller than everything in the sorted part, so 8, 6 and 3 are all shifted and 2 goes to the front.
:::
:::

::: exercise The best case {level=1 check="9"}
How many comparisons does insertion sort make on a list of 10 items that is already sorted? (Enter the number.)
::: solution
Each of the 9 passes compares the key with the item just before it, finds it is not bigger, and stops: **9** comparisons, no shifts.
:::
:::

::: exercise The sorted part {level=1}
After **three** passes of insertion sort on `[6, 1, 9, 4, 2, 7]`, which items are in the sorted part, and in what order? Which items have not been looked at yet?
::: solution
Pass 1: `[1, 6, 9, 4, 2, 7]`. Pass 2: 9 stays, `[1, 6, 9, 4, 2, 7]`. Pass 3: 4 goes between 1 and 6, `[1, 4, 6, 9, 2, 7]`.

The sorted part is the first four items, **1, 4, 6, 9**. The items 2 and 7 have not been looked at yet. Note that 2 will later be inserted between 1 and 4, so 4, 6 and 9 will all move again: they are in order, but not in their final places.
:::
:::

::: exercise Inside one pass {level=2}
The list `[2, 5, 8, 1, 9, 3]` is about to have pass 3 of insertion sort (the key is 1, at position 3). Make a trace table with columns `j`, `items[j]`, "`items[j] > key`?" and the list after each step.
::: solution
`key` = 1, and `j` starts at 2.

| `j` | `items[j]` | `items[j] > key`? | list afterwards |
|---|---|---|---|
| 2 | 8 | yes — shift | `[2, 5, 8, 8, 9, 3]` |
| 1 | 5 | yes — shift | `[2, 5, 5, 8, 9, 3]` |
| 0 | 2 | yes — shift | `[2, 2, 5, 8, 9, 3]` |
| −1 | — | loop ends (`j ≥ 0` is false) | |

Then `items[j + 1] ← key` puts 1 in position 0: `[1, 2, 5, 8, 9, 3]`. Three comparisons and three shifts. While the shifts happen the list briefly holds two copies of an item; that is fine, because the key is safe in its own variable.
:::
:::

::: exercise Count the comparisons {level=2 check="6"}
How many comparisons does insertion sort make on `[4, 3, 1, 2]`? (Enter the number.)
::: solution
- Pass 1, key 3: compare with 4 (shift), reach the front. 1 comparison. `[3, 4, 1, 2]`.
- Pass 2, key 1: compare with 4 (shift), 3 (shift), reach the front. 2 comparisons. `[1, 3, 4, 2]`.
- Pass 3, key 2: compare with 4 (shift), 3 (shift), 1 (stop). 3 comparisons. `[1, 2, 3, 4]`.

Total **6** comparisons, with 5 shifts — the 5 out-of-order pairs of `[4, 3, 1, 2]`.
:::
:::

::: exercise The last item is never sorted {level=2}
A student's insertion sort uses `for i in range(1, len(items) - 1):`. On `[5, 2, 8, 1, 9, 3]` it prints `[1, 2, 5, 8, 9, 3]`. Explain the output and fix the program.
::: solution
`range(1, len(items) - 1)` is `range(1, 5)`, which gives `i` = 1, 2, 3, 4 and stops before 5. So the last item, 3 at position 5, is never used as a key and stays where it was, while the first five items are sorted correctly. The student has mixed up the pseudocode `FOR i ← 1 TO LEN(items) - 1` (which includes `LEN(items) - 1`) with Python's `range`, which stops one early. The fix is `for i in range(1, len(items)):`, after which the program prints `[1, 2, 3, 5, 8, 9]`.
:::
:::

::: exercise Comparing with the wrong item {level=3}
A student writes the inner loop as `while j >= 0 and items[j] > items[i]:` (everything else as in [[#alg-insertion]]). Trace it on `[4, 3, 1, 2]` and show that it does not sort the list. Explain the bug.
::: solution
- Pass 1 (`i` = 1, key 3): `items[0]` = 4 > `items[1]` = 3, so shift: `[4, 4, 1, 2]`. `j` = −1, stop; put the key at 0: `[3, 4, 1, 2]`. (Correct so far, by luck.)
- Pass 2 (`i` = 2, key 1): `items[1]` = 4 > `items[2]` = 1, shift: `[3, 4, 4, 2]`. Now `items[2]` is **4**, not 1. Next: is `items[0]` = 3 > `items[2]` = 4? No — stop. Put the key at 1: `[3, 1, 4, 2]`.
- Pass 3 (`i` = 3, key 2): `items[2]` = 4 > 2, shift: `[3, 1, 4, 4]`. Is `items[1]` = 1 > `items[3]` = 4? No — stop. Key at 2: `[3, 1, 2, 4]`.

The result `[3, 1, 2, 4]` is not sorted. The first shift copies a bigger item into position `i`, so from then on the loop compares with that bigger item instead of the key, and stops after at most one shift. Using the saved `key` fixes it.
:::
:::

::: exercise Shifts and swaps {level=3 check="7"}
Explain why insertion sort always makes exactly as many shifts as bubble sort makes swaps on the same list. Check it on `[7, 3, 5, 1, 4]` by counting the out-of-order pairs. (Enter the number of shifts.)
::: solution
A bubble sort swap exchanges two neighbours that are out of order: it fixes exactly that one out-of-order pair and changes no other pair's order. An insertion sort shift moves one bigger item past the key: again it fixes exactly one out-of-order pair. Both algorithms finish with no out-of-order pairs left, so each must make exactly one move per out-of-order pair in the starting list.

In `[7, 3, 5, 1, 4]` the out-of-order pairs are (7, 3), (7, 5), (7, 1), (7, 4), (3, 1), (5, 1), (5, 4): **7** of them. The counting programs agree: insertion sort makes 7 shifts (with 9 comparisons), and bubble sort 7 swaps (with 10 comparisons). The comparisons differ because bubble sort spends extra comparisons on its final checking pass and on pairs it has already put in order.
:::
:::

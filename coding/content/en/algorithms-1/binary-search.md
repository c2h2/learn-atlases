Think of a number between 1 and 100, and ask a friend to find it by guessing; after each guess you say "higher", "lower" or "correct". A friend who guesses 1, 2, 3, … might need 100 guesses. A friend who has played before guesses 50 first. Whatever you say, half the numbers are gone. Then 25 or 75, and another half is gone. Seven guesses are always enough.

The same trick finds a word in a paper dictionary. Nobody reads a dictionary from page one: you open it near the middle, see whether your word comes before or after the words on that page, and throw away the half where it cannot be. Both tricks work for the same reason: the numbers, and the words, are **in order**. Knowing the order lets one look rule out half of what is left.

Made precise, this is **binary search**, one of the most important algorithms in computing. In [[algorithms-1/linear-search]] we saw that looking through a million items one by one can take a million comparisons. Binary search on a million *sorted* items never needs more than 20. In this chapter we write binary search in pseudocode and Python, trace its `low`, `high` and `mid` positions step by step, see why the list must be sorted, find out why so few comparisons are needed — and learn why this short algorithm is famous for being easy to get slightly wrong.

## Halving the search {#sec-idea}

::: definition Binary search {#def-binary-search}
**Binary search** finds a target in a list that is **sorted** in ascending order. It keeps track of the part of the list where the target could still be, between positions `low` and `high`. At each step it compares the target with the item in the **middle** of that part:

- if the middle item equals the target, the search is over;
- if the middle item is **smaller** than the target, the target can only be to its right, so the left half (and the middle item) are thrown away;
- if the middle item is **bigger** than the target, the target can only be to its left, so the right half (and the middle item) are thrown away.

If the part becomes empty, the target is not in the list.
:::

The word *binary* means "in two": each step splits what is left into two halves and keeps one. Here is the algorithm in the course's pseudocode.

::: algorithm Binary search {#alg-binary}
```text
low ← 0
high ← LEN(items) - 1
found ← FALSE
WHILE low ≤ high AND found = FALSE
    mid ← (low + high) DIV 2
    IF items[mid] = target THEN
        found ← TRUE
    ELSE IF items[mid] < target THEN
        low ← mid + 1
    ELSE
        high ← mid - 1
    ENDIF
ENDWHILE
IF found = TRUE THEN
    OUTPUT "Found at position", mid
ELSE
    OUTPUT "Not found"
ENDIF
```
:::

Three details carry all the weight.

- `mid ← (low + high) DIV 2` is the position halfway between `low` and `high`, rounded down when there is no exact middle.
- After a comparison the middle item is **also** thrown away — it has been checked — so the new boundaries are `mid + 1` and `mid - 1`, not `mid`.
- The loop runs while `low ≤ high`, that is, while the part still contains at least one item. When `low` passes `high`, the part is empty.

::: example Tracing a successful search {#ex-trace-found}
Trace [[#alg-binary]] on this sorted list of 15 numbers, looking for 67.

| position | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| item | 3 | 7 | 12 | 18 | 23 | 31 | 38 | 45 | 52 | 60 | 67 | 74 | 81 | 88 | 95 |
::: solution
| `low` | `high` | `mid` | `items[mid]` | compared with 67 | what happens |
|---|---|---|---|---|---|
| 0 | 14 | 7 | 45 | smaller | `low ← 8` |
| 8 | 14 | 11 | 74 | bigger | `high ← 10` |
| 8 | 10 | 9 | 60 | smaller | `low ← 10` |
| 10 | 10 | 10 | 67 | equal | `found ← TRUE` |

Output: `Found at position 10`, after **4** comparisons. The part being searched shrank from 15 items to 7 (positions 8–14), then 3 (8–10), then 1 (10–10). Linear search would have needed 11 comparisons to reach position 10.
:::
:::

::: example Tracing a search that fails {#ex-trace-missing}
Using the same list, trace a search for 20, which is not in the list.
::: solution
| `low` | `high` | `mid` | `items[mid]` | compared with 20 | what happens |
|---|---|---|---|---|---|
| 0 | 14 | 7 | 45 | bigger | `high ← 6` |
| 0 | 6 | 3 | 18 | smaller | `low ← 4` |
| 4 | 6 | 5 | 31 | bigger | `high ← 4` |
| 4 | 4 | 4 | 23 | bigger | `high ← 3` |
| 4 | 3 | — | — | loop ends: `4 ≤ 3` is false | |

Output: `Not found`, after **4** comparisons. At the end `low` = 4 and `high` = 3: the part is empty. Notice where the boundaries stopped — between 18 (position 3) and 23 (position 4), which is exactly where 20 would go if we wanted to insert it into the list. Linear search would have needed all 15 comparisons to be sure 20 was missing.
:::
:::

## Binary search in Python {#sec-python}

The Python program follows the pseudocode line by line. It also prints the boundaries at every step, so that we can see the search close in.

::: example The program {#ex-python}
```python
items = [3, 7, 12, 18, 23, 31, 38, 45, 52, 60, 67, 74, 81, 88, 95]
target = 67
low = 0
high = len(items) - 1
found = False
while low <= high and not found:
    mid = (low + high) // 2
    print("low", low, "high", high, "mid", mid, "item", items[mid])
    if items[mid] == target:
        found = True
    elif items[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
if found:
    print("Found at position", mid)
else:
    print("Not found")
```

What does it print, and what does it print if `target` is changed to 20?
::: solution
Output for 67:

```text
low 0 high 14 mid 7 item 45
low 8 high 14 mid 11 item 74
low 8 high 10 mid 9 item 60
low 10 high 10 mid 10 item 67
Found at position 10
```

Output for 20:

```text
low 0 high 14 mid 7 item 45
low 0 high 6 mid 3 item 18
low 4 high 6 mid 5 item 31
low 4 high 4 mid 4 item 23
Not found
```

These are exactly the rows of the two trace tables. `DIV` became `//`, `≤` became `<=`, `ELSE IF` became `elif`, and `found = FALSE` became `not found`.
:::
:::

Run the two searches side by side. The figure below shows linear search on the top row and binary search underneath, on the same list; the dimmed items are the ones each search has ruled out.

::: widget searcher
list: 3; 7; 12; 18; 23; 31; 38; 45; 52; 60; 67; 74; 81; 88; 95
target: 67
method: both
caption: Linear and binary search racing on the same sorted list. For 67, binary search needs 4 checks and linear search 11. Try 95 (the last item) and 3 (the first): which search wins each time? Then try a number marked "not in the list" and watch `low` and `high` cross. Can you find any target for which binary search needs more than 4 checks?
:::

::: quiz
Binary search is looking for 40 in a sorted list. At the moment `low` = 6 and `high` = 11. Which position does it look at next?
- [ ] 5
- [x] 8
- [ ] 9
- [ ] 17
::: solution
`mid = (6 + 11) DIV 2 = 17 DIV 2 = 8` (17 ÷ 2 = 8.5, rounded down). The part has six items, positions 6 to 11, so there is no exact middle; rounding down picks the left one of the two middle positions.
:::
:::

## Why the list must be sorted {#sec-sorted}

Every time binary search throws away half the list, it relies on one fact: if the middle item is smaller than the target, then *everything to its left is smaller too*. That is only true in a sorted list.

::: example Binary search on an unsorted list {#ex-unsorted}
Run binary search for 52 on the **unsorted** list `[31, 7, 52, 18, 3, 45, 12]`. What happens?
::: solution
| `low` | `high` | `mid` | `items[mid]` | compared with 52 | what happens |
|---|---|---|---|---|---|
| 0 | 6 | 3 | 18 | smaller | `low ← 4` |
| 4 | 6 | 5 | 45 | smaller | `low ← 6` |
| 6 | 6 | 6 | 12 | smaller | `low ← 7` |
| 7 | 6 | — | — | loop ends | |

Output: `Not found` — but 52 *is* in the list, at position 2. At the first step the algorithm saw 18 < 52 and threw away positions 0 to 3, assuming they were all smaller than 18. In an unsorted list that assumption is false, and the target was thrown away with them. The program gave no error message; it was simply wrong. **Binary search on an unsorted list can miss items that are there.** Sort the list first, or use linear search.
:::
:::

Binary search also works on words, because words have an order too: Python compares strings alphabetically, letter by letter, so `"apple" < "banana"` is `True`. One catch is that all capital letters come before all lower-case ones (`"Zoe" < "adam"` is `True`), so a list of names must be all in the same case, or compared in the same case, before it can be searched.

::: example Searching a list of words {#ex-words}
Trace binary search for `"mango"` in the alphabetical list `apple, banana, cherry, grape, kiwi, lemon, mango, orange, peach, plum, quince` (positions 0 to 10).
::: solution
| `low` | `high` | `mid` | `items[mid]` | compared with "mango" | what happens |
|---|---|---|---|---|---|
| 0 | 10 | 5 | lemon | comes before | `low ← 6` |
| 6 | 10 | 8 | peach | comes after | `high ← 7` |
| 6 | 7 | 6 | mango | equal | found |

Found at position 6 after 3 comparisons. Running the program of [[#ex-python]] with this list and target, and a `print` line for the same four values, gives

```text
0 10 5 lemon
6 10 8 peach
6 7 6 mango
```

which matches the table.
:::
:::

## How few comparisons? {#sec-count}

Each look at a middle item counts as one **comparison** (in the program it may take two tests, `==` and then `<`, but both are about the same item, so we count one step). After each comparison that does not find the target, the part still to search loses its middle item and one of its halves. A part of $m$ items becomes a part of at most $m \text{ DIV } 2$ items.

::: theorem Comparisons in binary search {#thm-binary-count}
For a sorted list of $n$ items, binary search makes at most as many comparisons as the number of times $n$ can be halved (rounding down) before it reaches 0. Equivalently, the worst case is the smallest number $k$ with $2^k > n$.

| $n$ | 1 | 3 | 7 | 15 | 31 | 63 | 127 | 1,000 | 1,000,000 |
|---|---|---|---|---|---|---|---|---|---|
| worst case | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 10 | 20 |
:::

::: proof
Every comparison that does not find the target replaces a part of $m$ items by a part of at most $m \text{ DIV } 2$ items: the middle item is removed, and the larger of the two sides has at most half of the remaining $m - 1$ items, rounded up, which is $m \text{ DIV } 2$. So after the first comparison at most $n \text{ DIV } 2$ items are left, after the second at most $(n \text{ DIV } 2) \text{ DIV } 2$, and so on. The search cannot go on once the part is empty, so the number of comparisons is at most the number of halvings that take $n$ down to 0. Halving a number $k$ times divides it by $2^k$, and the result rounds down to 0 exactly when $2^k > n$.
:::

A short program does the halving for us.

```python
for n in [15, 100, 1000, 1000000, 1000000000]:
    size = n
    checks = 0
    while size >= 1:
        checks = checks + 1
        size = size // 2
    print(n, checks)
```

Output:

```text
15 4
100 7
1000 10
1000000 20
1000000000 30
```

This is why guessing a number from 1 to 100 never needs more than 7 guesses, and why binary search on a billion sorted items needs at most 30 comparisons, where linear search might need a billion. Doubling the length of the list adds just **one** comparison to binary search, but doubles the work of linear search. Mathematicians call the number of halvings the **logarithm to base 2** of $n$, written $\log_2 n$; you will meet it properly in [[algorithms-1/comparing-algorithms]].

::: example Every target in a list of 15 {#ex-all-targets}
For each of the 15 items in the list of [[#ex-trace-found]], how many comparisons does binary search need to find it? What is the average?
::: solution
The first middle item, 45 at position 7, is found with 1 comparison. The two middles of the halves, 18 and 74 (positions 3 and 11), take 2. The next four middles (positions 1, 5, 9, 13) take 3, and the remaining eight items take 4.

| position | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| comparisons | 4 | 3 | 4 | 2 | 4 | 3 | 4 | 1 | 4 | 3 | 4 | 2 | 4 | 3 | 4 |

Total: $1 \times 1 + 2 \times 2 + 4 \times 3 + 8 \times 4 = 1 + 4 + 12 + 32 = 49$, so the average is $49 / 15 \approx 3.27$. For linear search on 15 items the average is $\frac{15 + 1}{2} = 8$. More than half the items are at the bottom level and need the full 4 comparisons, so for binary search the average is close to the worst case.
:::
:::

::: widget plot
f: x; floor(log2(x)) + 1
x: 1, 64
y: 0, 64
labels: \text{linear search, worst case}; \text{binary search, worst case}
caption: The worst-case number of comparisons for a list of $n$ items, for $n$ from 1 to 64. Linear search is a straight line: 64 items, 64 comparisons. Binary search is a staircase that goes up by one step only when $n$ reaches the next power of two (2, 4, 8, 16, 32, 64): 64 items, 7 comparisons. Imagine the picture stretched to a million items — the line would be a million high, the staircase only 20.
:::

## Getting the boundaries right {#sec-boundaries}

Binary search is short, but every line matters. Change `mid + 1` to `mid`, or `≤` to `<`, and the algorithm still works on most tests — and fails on some.

::: warning Small changes, big bugs
Two mistakes are very common.

**Writing `high ← mid` instead of `high ← mid - 1`.** The middle item is not thrown away, and the part may stop shrinking. Searching `[3, 7, 12, 18]` for 5 goes: `low` 0, `high` 3, `mid` 1 (7 is bigger, `high` ← 1); `mid` 0 (3 is smaller, `low` ← 1); now `low` = `high` = 1, `mid` = 1, 7 is bigger, and `high` ← 1 *again*. Nothing changes, and the loop runs for ever.

**Writing `WHILE low < high` instead of `low ≤ high`.** The loop stops while one item is still left unchecked. Searching `[3, 7, 12, 18]` for 3: `mid` 1, 7 is bigger, `high` ← 0; now `low` = `high` = 0 and `0 < 0` is false, so the loop ends and reports "Not found" — but 3 is at position 0.

The way to catch these is to trace by hand the cases where the part gets down to one or two items, and to test targets that are first, last, missing and smaller or bigger than everything in the list.
:::

::: widget tracer
code: items = [3, 7, 12, 18] | target = 5 | low = 0 | high = len(items) - 1 | found = False | while low <= high and not found: |     mid = (low + high) // 2 |     if items[mid] == target: |         found = True |     elif items[mid] < target: |         low = mid + 1 |     else: |         high = mid | print(found)
vars: low; high; mid
maxsteps: 60
caption: A binary search with the bug `high = mid`, looking for 5, which is not in the list. Step through and find the moment when `low`, `high` and `mid` are all 1 and stop changing: from there the loop goes round and round, and the figure stops it after 60 steps. Change the last line of the loop to `high = mid - 1` in your head: what happens instead? (`high` becomes 0, the condition `low <= high` is false, and the program prints False.)
:::

::: quiz
A sorted list has 100 items. What is the **largest** number of comparisons binary search can need?
- [ ] 6
- [x] 7
- [ ] 10
- [ ] 50
::: solution
Halving 100 repeatedly: 50, 25, 12, 6, 3, 1, 0 — seven halvings to reach 0, so at most **7** comparisons. Equivalently, $2^6 = 64$ is not more than 100 but $2^7 = 128$ is. This is the guess-my-number game: 7 guesses always find a number from 1 to 100.
:::
:::

::: history
Binary search was described in public in 1946, when John Mauchly, one of the builders of the ENIAC computer, explained it in the Moore School Lectures, the first course ever given on electronic computers. It then took many years before versions that worked correctly for every length of list appeared in print. And the story did not end there. In 2006 Joshua Bloch, who had written the binary search in the standard library of the Java language, reported that it could fail on very large arrays: the sum `low + high` could become bigger than the largest number a Java `int` can hold, giving a negative `mid`. The same bug had sat unnoticed for years in textbooks and libraries. Python's whole numbers can grow as large as needed, so the Python version in this chapter does not have this problem.
:::

## Linear or binary? {#sec-choose}

Binary search is far faster on long lists — but only on **sorted** lists. If the data is not sorted, sorting it takes much more work than a single linear search, so for one search of unsorted data linear search is the better choice. If the same list will be searched many times — a dictionary, a phone's contacts, a library catalogue — it pays to sort it once and then use binary search every time. Sorting is the subject of the next three chapters, and [[algorithms-1/comparing-algorithms]] puts the costs side by side.

## Where this leads {#sec-leads}

Sorting comes next: [[algorithms-1/bubble-sort]], [[algorithms-1/insertion-sort]] and [[algorithms-1/merge-sort]], the last of which uses the same idea of splitting into halves. In [[algorithms-2/divide-and-conquer]] binary search is written again as a function that calls itself, and analysed with Big-O notation. The idea of halving also powers binary search trees in [[data-structures]], and the "guess the middle" strategy for finding which version of a program introduced a bug in [[programming-techniques/debugging-strategies]].

::: summary
- **Binary search** finds a target in a **sorted** list by comparing it with the middle item of the part still to search and throwing away the half where it cannot be.
- Keep `low` and `high` as the boundaries of that part; `mid ← (low + high) DIV 2`; then either found, `low ← mid + 1` or `high ← mid - 1`.
- The loop runs while `low ≤ high`; when `low` passes `high`, the part is empty and the target is not there.
- On an **unsorted** list binary search can wrongly report "not found": sort first, or use linear search.
- Each comparison at least halves what is left, so for $n$ items the worst case is the number of halvings that take $n$ to 0: 7 for 100 items, 10 for 1,000, 20 for a million.
- Doubling the list adds one comparison to binary search but doubles the work of linear search.
- Small boundary changes (`high ← mid`, `low < high`) cause infinite loops or missed items: trace the one- and two-item cases.
:::

## Exercises

::: exercise Which lists? {level=1}
On which of these lists can binary search be used directly, without sorting first?

1. `[2, 4, 4, 9, 15, 20]`
2. `[20, 15, 9, 4, 2]`
3. `["ant", "bee", "cat", "dog"]`
4. `[5, 1, 8, 3]`
::: solution
1. **Yes**: sorted in ascending order (repeated values are fine).
2. **Not as written**: it is sorted, but in *descending* order. Binary search as given throws away the wrong half. (It could be adapted by swapping the `<` test, but [[#alg-binary]] as written assumes ascending order.)
3. **Yes**: in alphabetical order.
4. **No**: not sorted.
:::
:::

::: exercise The first middle {level=1 check="4"}
A sorted list has 10 items, at positions 0 to 9. Which position does binary search look at first? (Enter the position.)
::: solution
`mid = (0 + 9) DIV 2 = 9 DIV 2 =` **4**. With an even number of items there is no exact middle, and rounding down picks the left of the two middle positions (4 and 5).
:::
:::

::: exercise Worst case for 31 items {level=1 check="5"}
What is the largest number of comparisons binary search needs on a sorted list of 31 items? (Enter the number.)
::: solution
Halving 31: 15, 7, 3, 1, 0 — five halvings, so at most **5** comparisons. Equivalently $2^5 = 32 > 31$ but $2^4 = 16$ is not. A list of $2^k - 1$ items (1, 3, 7, 15, 31, …) is the longest list that needs only $k$ comparisons.
:::
:::

::: exercise Trace a search {level=2}
Complete a trace table (`low`, `high`, `mid`, `items[mid]`) for binary search for 63 in `[4, 9, 15, 22, 28, 35, 41, 50, 63, 77]`. How many comparisons are made?
::: solution
| `low` | `high` | `mid` | `items[mid]` | what happens |
|---|---|---|---|---|
| 0 | 9 | 4 | 28 | 28 < 63, `low ← 5` |
| 5 | 9 | 7 | 50 | 50 < 63, `low ← 8` |
| 8 | 9 | 8 | 63 | found |

Found at position 8 after **3** comparisons.
:::
:::

::: exercise A missing target {level=2}
Trace binary search for 10 in the same list, `[4, 9, 15, 22, 28, 35, 41, 50, 63, 77]`. What are `low` and `high` when the loop ends, and what do they tell you?
::: solution
| `low` | `high` | `mid` | `items[mid]` | what happens |
|---|---|---|---|---|
| 0 | 9 | 4 | 28 | 28 > 10, `high ← 3` |
| 0 | 3 | 1 | 9 | 9 < 10, `low ← 2` |
| 2 | 3 | 2 | 15 | 15 > 10, `high ← 1` |
| 2 | 1 | — | — | loop ends, `2 ≤ 1` is false |

Not found, after 3 comparisons. At the end `low` = 2 and `high` = 1. The target would belong between position 1 (9) and position 2 (15): `low` is the position where 10 would be inserted to keep the list sorted.
:::
:::

::: exercise Linear versus binary {level=2 check="990"}
A sorted list holds 1,000 items, and we search for a target that is not in it. How many comparisons does linear search make? How many does binary search make at most? How many comparisons does binary search save? (Enter the number saved.)
::: solution
Linear search must check all **1,000** items to be sure. Binary search needs at most **10**: halving 1,000 gives 500, 250, 125, 62, 31, 15, 7, 3, 1, 0 — ten halvings (and $2^{10} = 1024 > 1000$). It saves $1000 - 10 =$ **990** comparisons.
:::
:::

::: exercise Spot the bug {level=3}
A student's binary search uses `WHILE low < high` instead of `WHILE low ≤ high` (everything else is as in [[#alg-binary]]). On the list `[3, 7, 12, 18]`, for which of the targets 3, 7, 12 and 18 does it wrongly report "Not found"? Explain why, and fix it.
::: solution
Trace each target (start `low` = 0, `high` = 3):

- **7**: `mid` = 1, found. Correct.
- **3**: `mid` = 1, 7 > 3, `high ← 0`. Now `low` = `high` = 0 and `0 < 0` is false, so the loop ends: **wrongly "Not found"**.
- **12**: `mid` = 1, 7 < 12, `low ← 2`; `mid` = 2, found. Correct.
- **18**: `mid` = 1, `low ← 2`; `mid` = 2, 12 < 18, `low ← 3`. Now `low` = `high` = 3 and `3 < 3` is false: **wrongly "Not found"**.

When the part has shrunk to exactly one item, `low` = `high`, and that item has not been checked yet. The condition `low < high` stops the loop at that moment. With `low ≤ high` the loop runs once more, checks the last item, and finds 3 and 18 correctly.
:::
:::

::: exercise Average over a small list {level=3 check="17/7"}
A sorted list has 7 items: `[2, 5, 8, 11, 14, 17, 20]`. For each item, how many comparisons does binary search need to find it? What is the average number of comparisons? (Enter the average as a fraction or a decimal.)
::: solution
The first middle (position 3, 11) takes 1 comparison. The middles of the halves (positions 1 and 5: 5 and 17) take 2. The other four items (2, 8, 14, 20) take 3.

| item | 2 | 5 | 8 | 11 | 14 | 17 | 20 |
|---|---|---|---|---|---|---|---|
| comparisons | 3 | 2 | 3 | 1 | 3 | 2 | 3 |

Total $1 + 2 \times 2 + 4 \times 3 = 17$, average $\frac{17}{7} \approx 2.43$. Linear search on the same list averages $\frac{7+1}{2} = 4$.
:::
:::

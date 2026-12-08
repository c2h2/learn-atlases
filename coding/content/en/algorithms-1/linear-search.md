At the end of term, the lost-property box at school is full: forty jumpers, coats and water bottles, all jumbled together. You are looking for your blue water bottle. There is no clever way to do it. You take the items out one at a time and look at each one, until either you find your bottle or the box is empty and you know it is not there.

That is exactly what a computer does when it looks for something in a list that is in no particular order — a contact in an unsorted address book, a product code in a day's sales, a word in a message. The method is called **linear search**, and it is the simplest searching algorithm there is. You met it in Clever Algorithms as searching along a line of cards. In this chapter we write it carefully in pseudocode and Python, trace it, and — for the first time in the course — count exactly how much work an algorithm does, in the best case and in the worst.

## The searching problem {#sec-problem}

Before we write the algorithm, we should say exactly what problem it solves.

::: definition The searching problem {#def-search-problem}
In the **searching problem** we are given a list of items and a **target** value. The output is a **position** (index) at which the target appears in the list, or a message — or a special value such as −1 — saying that the target is not in the list.
:::

Two things in this definition are easy to forget. The target may **not be there**, and the algorithm must say so rather than crash or give a wrong position. And the target may appear **more than once**; the usual job is to find the first place where it appears, but sometimes we want all of them (see [[#sec-variations]]).

::: definition Linear search {#def-linear-search}
**Linear search** (also called **sequential search**) checks the items of a list one at a time, in order from the first, comparing each with the target. It stops as soon as it finds an item equal to the target, and reports that position; if it reaches the end of the list without finding the target, it reports that the target is not there.
:::

Linear search works on **any** list. The items do not have to be in order, and they can be numbers, words or anything else that can be tested for being equal to the target. This is its great strength.

::: algorithm Linear search {#alg-linear}
```text
found ← FALSE
i ← 0
WHILE i < LEN(items) AND found = FALSE
    IF items[i] = target THEN
        found ← TRUE
    ELSE
        i ← i + 1
    ENDIF
ENDWHILE
IF found = TRUE THEN
    OUTPUT "Found at position", i
ELSE
    OUTPUT "Not found"
ENDIF
```
:::

The variable `i` is the position being checked, and `found` is a **flag**: a true/false variable that records whether something has happened yet. The loop has *two* reasons to stop, joined by `AND`: it runs only while there are items left (`i < LEN(items)`) **and** the target has not been found. When the target is found we do not add 1 to `i`, so after the loop `i` is the position of the target.

::: example Linear search in Python {#ex-linear-python}
A class register is stored in the order the students joined the class. Use linear search to find Priya.
::: solution
```python
names = ["Kofi", "Mei", "Sam", "Priya", "Leo", "Ana"]
target = "Priya"
found = False
i = 0
while i < len(names) and not found:
    if names[i] == target:
        found = True
    else:
        i = i + 1
if found:
    print(target, "is at position", i)
else:
    print(target, "is not in the list")
```

Output:

```text
Priya is at position 3
```

Position 3 is the fourth item, because lists are numbered from 0. The search compared the target with "Kofi", "Mei", "Sam" and "Priya" — four comparisons — and never looked at "Leo" or "Ana". Change `target` to `"Zoe"` and the program prints `Zoe is not in the list` after comparing with all six names.

`not found` in Python means the same as `found = FALSE` in the pseudocode, and is the usual way to write it.
:::
:::

### Tracing a linear search

A **trace table** records the value of each variable after each step, so that we can follow an algorithm exactly. For a search, a row per comparison is enough.

::: example A trace table for linear search {#ex-trace}
Trace [[#alg-linear]] with `items = [12, 45, 7, 31, 19, 3]`, first for `target = 31` and then for `target = 50`.
::: solution
**Target 31.**

| `i` | `items[i]` | `items[i] = target`? | `found` |
|---|---|---|---|
| 0 | 12 | no | FALSE |
| 1 | 45 | no | FALSE |
| 2 | 7 | no | FALSE |
| 3 | 31 | **yes** | TRUE |

The loop stops because `found` is TRUE, and the output is `Found at position 3`, after 4 comparisons.

**Target 50.**

| `i` | `items[i]` | `items[i] = target`? | `found` |
|---|---|---|---|
| 0 | 12 | no | FALSE |
| 1 | 45 | no | FALSE |
| 2 | 7 | no | FALSE |
| 3 | 31 | no | FALSE |
| 4 | 19 | no | FALSE |
| 5 | 3 | no | FALSE |
| 6 | — | (loop ends: `6 < 6` is false) | FALSE |

The loop stops because `i` has reached `LEN(items)` = 6. The output is `Not found`, after 6 comparisons: to be sure that 50 is not there, every item had to be checked.
:::
:::

Try it on a longer list. The figure checks the items one by one and counts the checks; choose a different target from the menu, including the ones marked "not in the list".

::: widget searcher
list: 42; 17; 88; 5; 63; 29; 71; 12; 96; 34; 50; 8; 77; 21; 59
target: 12
method: linear
caption: Linear search on 15 numbers in no particular order. Looking for 12 takes 8 checks, because 12 is the eighth item. Which target is found fastest? Which needs the most checks? Now pick a number that is not in the list: how many checks does the search need before it can be sure?
:::

::: quiz
A list holds 50 items in no particular order. Linear search is used to look for a value that is **not** in the list. How many comparisons does it make?
- [ ] 1
- [ ] 25
- [x] 50
- [ ] 51
::: solution
To be certain the target is missing, linear search must compare it with every item, so it makes 50 comparisons. It cannot stop early: the item it has not looked at yet might be the target. (The loop test `i < LEN(items)` is checked a 51st time, but that compares positions, not items; we count only comparisons with the target.)
:::
:::

## A shorter version in Python {#sec-for-break}

The `while` loop with a flag follows the pseudocode exactly, and exam boards often expect it. In Python there is a shorter way to write the same search: a `for` loop that **breaks** out as soon as the target is found. `break` ends the loop immediately, skipping any items that are left.

::: example Counting comparisons with a for loop {#ex-count}
Search `[12, 45, 7, 31, 19, 3]` for 31 and for 50, counting the comparisons, using a `for` loop and `break`. Report −1 for "not found".
::: solution
```python
items = [12, 45, 7, 31, 19, 3]
for target in [31, 50]:
    position = -1
    comparisons = 0
    for i in range(len(items)):
        comparisons = comparisons + 1
        if items[i] == target:
            position = i
            break
    print("target", target, "position", position, "comparisons", comparisons)
```

Output:

```text
target 31 position 3 comparisons 4
target 50 position -1 comparisons 6
```

The outer loop simply runs the search twice, once for each target. `position` starts at −1, a value that can never be a real position, and changes only if the target is found. This is the same trick as the `found` flag: −1 means "not found yet". The counts agree with the trace tables of [[#ex-trace]].
:::
:::

::: widget tracer
code: items = [12, 45, 7, 31, 19, 3] | target = 31 | position = -1 | for i in range(len(items)): |     if items[i] == target: |         position = i |         break | print("position", position)
vars: i; position
caption: The `for` and `break` version, one line at a time. Watch the step where `items[i] == target` is True: `position` becomes 3, `break` runs, and the next step jumps straight to the `print`, so items 19 and 3 are never looked at. Then imagine `target = 50`: the `if` would be False every time and `position` would stay −1.
:::

Python also has linear search built in. `target in items` is `True` or `False`, and `items.index(target)` gives the first position (but stops the program with a `ValueError` if the target is missing). Both work by checking the items one at a time from the start. They are convenient, but they are not free: on a long list they do just as much work as our loop.

::: warning "Not found" inside the loop
Here is a very common first attempt at linear search:

```python
scores = [56, 71, 48, 93, 67, 88]
target = 50
for i in range(len(scores)):
    if scores[i] == target:
        print("Found at", i)
    else:
        print("Not found")
```

Output:

```text
Not found
Not found
Not found
Not found
Not found
Not found
```

The program says "Not found" six times — once for every item that is not the target. And if the target were 93, it would print "Not found" three times, then "Found at 3", then "Not found" twice more. The mistake is deciding "not found" after looking at **one** item. You can only know the target is missing after looking at **all** of them, so the "Not found" message belongs *after* the loop:

```python
scores = [56, 71, 48, 93, 67, 88]
target = 50
position = -1
for i in range(len(scores)):
    if scores[i] == target:
        position = i
        break
if position == -1:
    print("Not found")
else:
    print("Found at", position)
```

Output:

```text
Not found
```
:::

## How much work does linear search do? {#sec-cost}

Searching six items takes no time at all. But a school might have 2,000 students, a shop 50,000 products, a country 60 million people. To compare searching algorithms we count the **comparisons** — the number of times the target is compared with an item — because that is the step that is repeated, and the total work grows with it.

The number of comparisons depends on where the target is. If it is first, one comparison is enough. If it is last, or missing, every item is compared.

::: definition Best case and worst case {#def-cases}
For a list of a given length, the **best case** of an algorithm is an input on which it does the least work, and the **worst case** an input on which it does the most. We describe them by the number of steps (here, comparisons) they need.
:::

::: theorem Comparisons in linear search {#thm-linear-count}
For a list of $n$ items, linear search makes

- **1 comparison in the best case**, when the target is the first item;
- **$n$ comparisons in the worst case**, when the target is the last item or is not in the list;
- if the target is in the list and is equally likely to be at any position, $\dfrac{n+1}{2}$ comparisons **on average** — about half the list.
:::

::: proof
If the target is first found at position $p$ (counting from 0), the search compares it with the items at positions $0, 1, \dots, p$, which is $p + 1$ comparisons. This is smallest, 1, when $p = 0$, and largest, $n$, when $p = n - 1$. If the target is missing, all $n$ items are compared. For the average, the target is at positions $0, 1, \dots, n-1$ equally often, needing $1, 2, \dots, n$ comparisons; the mean of the numbers 1 to $n$ is halfway between the first and the last, $\frac{1 + n}{2}$.
:::

::: example Checking the average by experiment {#ex-average}
For the list `[12, 45, 7, 31, 19, 3, 26, 8]`, search for each item in turn and count the comparisons. Is the average what [[#thm-linear-count]] predicts?
::: solution
```python
items = [12, 45, 7, 31, 19, 3, 26, 8]
total = 0
for target in items:
    comparisons = 0
    for item in items:
        comparisons = comparisons + 1
        if item == target:
            break
    print(target, comparisons)
    total = total + comparisons
print("average:", total / len(items))
```

Output:

```text
12 1
45 2
7 3
31 4
19 5
3 6
26 7
8 8
average: 4.5
```

The list has $n = 8$ items and the formula gives $\frac{8 + 1}{2} = 4.5$, exactly what we measured. The counts go up by one for each position, which is why linear search is called *linear*: the work grows in a straight line with the position of the target, and the worst case grows in a straight line with the length of the list.
:::
:::

That straight line is the real story. The worst case for a list twice as long is twice as many comparisons:

| items in the list, $n$ | worst case | average (target present) |
|---|---|---|
| 10 | 10 | 5.5 |
| 1,000 | 1,000 | 500.5 |
| 1,000,000 | 1,000,000 | 500,000.5 |

A modern computer can do many millions of comparisons a second, so a single search of a million items is quick. But a website answering thousands of searches a second on hundreds of millions of items cannot afford to look at half of them every time. If the list is **sorted**, there is a much faster way, [[algorithms-1/binary-search]], which needs at most 20 comparisons for a million items.

## Variations on linear search {#sec-variations}

The pattern "go through the items one by one and look at each" solves many problems besides "where is it?". Changing what happens when an item matches gives a family of algorithms.

::: example Finding every position {#ex-all}
Find all the positions of the letter `s` in the word `mississippi`.
::: solution
To find *every* match we must not stop at the first one, so there is no `break`: the loop always runs to the end, and each matching position is added to a list.

```python
word = "mississippi"
positions = []
for i in range(len(word)):
    if word[i] == "s":
        positions.append(i)
print(positions)
print(len(positions), "times")
```

Output:

```text
[2, 3, 5, 6]
4 times
```

Strings can be searched just like lists, because `word[i]` is the letter at position `i`. This version always makes `len(word)` = 11 comparisons: when we want all matches, every case is the worst case.
:::
:::

In the same way, keeping a **count** of matches instead of a list of positions counts votes or tallies answers, and comparing with `>` instead of `==` finds the first score above a pass mark. The algorithm of [[algorithms-1/what-makes-an-algorithm#alg-largest]] is a close relative too: it looks at every item once, but remembers the biggest so far instead of a match.

::: quiz
Which of these jobs needs linear search to look at **every** item, even when the list contains what we want?
- [ ] Find the position of the first student called Sam
- [x] Count how many students are called Sam
- [ ] Decide whether anyone scored exactly 100
- [x] Find the positions of all the students called Sam
::: solution
Counting and finding all positions must look at every item, because a match could be anywhere, including at the very end. Finding the *first* Sam, or deciding whether *any* score is 100, can stop at the first match — in the best case after one comparison.
:::
:::

## When is linear search the right choice? {#sec-when}

Linear search is slow on long lists, but it is still used all the time, because it has advantages no cleverer method can match.

- **It works on unsorted data.** Binary search needs the list in order. Sorting a list takes far more work than one linear search, so if you only need to search once, searching the unsorted list directly is quicker.
- **It is short and hard to get wrong.** For a list of a few dozen items it is fast enough, and simple code has fewer bugs.
- **It works on data you can only read in order**, such as a file read line by line, or readings arriving from a sensor one at a time.
- **It needs no extra memory** — only a position variable and a flag.

So the question is never "is linear search good or bad?" but "how long is the list, is it sorted, and how often will we search it?" We come back to this question in [[algorithms-1/comparing-algorithms]].

::: history
Searching is one of the oldest jobs given to computers, and also one of the most studied. In 1973 Donald Knuth published *Sorting and Searching*, the third volume of *The Art of Computer Programming*, which begins its study of searching with sequential search and shows how to make even this simplest algorithm faster. One trick it describes is the **sentinel**: put a copy of the target at the end of the list before searching, so the search is certain to find *something* and the loop no longer needs to test `i < LEN(items)` every time round — one test per step instead of two. If the target is found at that extra last position, it was not really in the list.
:::

## Where this leads {#sec-leads}

The next chapter, [[algorithms-1/binary-search]], searches a *sorted* list by looking at the middle and throwing half the list away at every step — much faster, but harder to get exactly right. Searching through every item to find a match is also the first half of several sorting algorithms: [[algorithms-1/insertion-sort]] searches for the place where each new item belongs. In [[data-structures]] you will meet hash tables, which find an item in about one step by working out where it must be stored instead of searching for it.

::: summary
- The **searching problem**: given a list and a target, output a position of the target or report that it is not there.
- **Linear search** compares the target with each item in turn, from the first, and stops at the first match; it reports "not found" only after checking every item.
- It works on **any** list, sorted or not, and needs no extra memory.
- For $n$ items it makes 1 comparison in the **best case**, $n$ in the **worst case** (target last or missing), and $\frac{n+1}{2}$ on average when the target is present.
- Write it with a `while` loop and a `found` flag, or with `for` and `break`; Python's `in` and `.index()` do the same work for you.
- Decide "not found" only *after* the loop: deciding after one item is a classic bug.
- Changing what happens at a match gives variations: find all positions, count matches, find the first item above a limit.
:::

## Exercises

::: exercise Counting comparisons {level=1 check="5"}
Linear search looks for 19 in `[12, 45, 7, 31, 19, 3]`. How many comparisons does it make? (Enter the number of comparisons.)
::: solution
It compares 19 with 12, 45, 7, 31 and 19, and stops at the match: **5** comparisons. 19 is at position 4, and a target at position $p$ needs $p + 1$ comparisons.
:::
:::

::: exercise Best and worst {level=1 check="200"}
A list has 200 items. How many comparisons does linear search make in the best case? In the worst case? (Enter the worst case.)
::: solution
Best case: **1** (the target is the first item). Worst case: **200** (the target is the last item, or not in the list at all).
:::
:::

::: exercise What is printed? {level=1 check="4"}
What does this program print?

```python
ids = [503, 118, 742, 260, 391, 845, 127, 664]
target = 391
i = 0
while i < len(ids) and ids[i] != target:
    i = i + 1
print(i)
```
::: solution
This is linear search written without a flag: the loop keeps going while there are items left **and** the current item is not the target. It stops when `ids[i]` is 391, at `i = 4`.

Output:

```text
4
```

If the target were missing, `i` would end at 8, the length of the list, and the program would need an `if` after the loop to tell the two cases apart. The order of the two tests matters: `i < len(ids)` is tested first, so `ids[i]` is never looked at when `i` is 8 — Python's `and` stops as soon as the first test is false.
:::
:::

::: exercise Counting votes {level=2}
A class votes for the colour of the new team shirts. The votes are `["red", "blue", "red", "green", "red", "blue", "red"]`. Write a program that counts how many votes `red` got, and say how many comparisons it makes.
::: solution
```python
votes = ["red", "blue", "red", "green", "red", "blue", "red"]
target = "red"
count = 0
for v in votes:
    if v == target:
        count = count + 1
print(target, count)
```

Output:

```text
red 4
```

It makes 7 comparisons, one per vote. Counting needs every item, so there is no `break`. (Python's `votes.count("red")` gives the same answer by doing the same seven comparisons.)
:::
:::

::: exercise Trace a search {level=2}
Complete a trace table for [[#alg-linear]] with `items = ["cat", "dog", "emu", "fox"]` and `target = "emu"`. What is output?
::: solution
| `i` | `items[i]` | match? | `found` |
|---|---|---|---|
| 0 | cat | no | FALSE |
| 1 | dog | no | FALSE |
| 2 | emu | **yes** | TRUE |

The loop stops because `found` is TRUE, with `i` still 2 (when the target is found, `i` is not increased). Output: `Found at position 2`, after 3 comparisons.
:::
:::

::: exercise Fix the search {level=2}
This program should print the position of the first score above 90, or `None above 90`. It prints `None above 90` even though 93 is in the list. Find and fix the bug.

```python
scores = [56, 71, 48, 93, 67, 88]
position = -1
for i in range(len(scores)):
    if scores[i] > 90:
        position = i
    break
if position == -1:
    print("None above 90")
else:
    print("First above 90 at", position)
```
::: solution
The `break` is indented at the level of the `if`, not inside it, so it runs at the end of the **first** iteration whatever happens: the loop only ever looks at 56. Moving `break` inside the `if` makes the loop stop only when a match is found:

```python
scores = [56, 71, 48, 93, 67, 88]
position = -1
for i in range(len(scores)):
    if scores[i] > 90:
        position = i
        break
if position == -1:
    print("None above 90")
else:
    print("First above 90 at", position)
```

```text
First above 90 at 3
```

One level of indentation changes the meaning of a Python program completely, which is why tracing it line by line is the surest way to find bugs like this.
:::
:::

::: exercise The average case {level=3 check="5.5"}
A list has 10 different items, and we search for each of them once, in turn. What is the average number of comparisons per search? Show how you worked it out, and check it with a short program.
::: solution
The searches need 1, 2, 3, …, 10 comparisons. Their total is $1 + 2 + \dots + 10 = 55$, and $55 / 10 =$ **5.5**, which matches $\frac{n + 1}{2}$ with $n = 10$.

```python
n = 10
total = 0
for pos in range(n):
    total = total + (pos + 1)
print(total / n)
```

```text
5.5
```

The target at position `pos` needs `pos + 1` comparisons, so the program adds those up and divides by $n$.
:::
:::

::: exercise The last match {level=3}
Write a linear search that finds the **last** position of a target, by searching from the end of the list backwards. Use it to find 9 in `[4, 9, 2, 9, 5, 9, 1]`, counting comparisons. Why is this faster than searching from the front and remembering the latest match?
::: solution
Start `i` at the last position, `len(items) - 1`, and move backwards until a match is found or `i` drops below 0.

```python
items = [4, 9, 2, 9, 5, 9, 1]
target = 9
i = len(items) - 1
comparisons = 0
while i >= 0 and items[i] != target:
    comparisons = comparisons + 1
    i = i - 1
if i >= 0:
    comparisons = comparisons + 1
print(i, comparisons)
```

Output:

```text
5 2
```

The search compares 9 with 1 (position 6, no) and with 9 (position 5, yes): position 5 after 2 comparisons. (The extra `if` counts the final, successful comparison, which ends the loop without running its body.) Searching from the front and remembering the latest match would have to look at all 7 items, because a later match might always be still to come. Searching from the back can stop at the first match it meets, which is the last one in the list. A result of −1 would mean "not found".
:::
:::

A class has just finished a spelling test, and the teacher has typed the scores into a list:

```python
scores = [14, 18, 9, 20, 15, 11, 17]
```

With what you learnt in [[python-1/lists]] you can already add a score with `append`, loop through the list, and find the total or the highest score. But the teacher wants more. What are the three best scores? What do the scores look like in order? Which scores were entered first, and which last? Is there a perfect 20 anywhere? If we copy the list to try out some changes, will the original stay safe?

Each of these takes a line or two once you know the right tool. This chapter fills in the parts of lists that we skipped the first time: **slices** that take out part of a list, the most useful **list methods**, checking membership with **`in`**, **lists of lists** for grids and tables, and one important surprise — what happens when two variables refer to the *same* list.

## Indexes from both ends, and slices {#sec-slices}

Remember that the items of a list are numbered from 0. Python also lets you count from the **end**, using negative numbers: `scores[-1]` is the last item, `scores[-2]` the one before it, and so on.

| item | 14 | 18 | 9 | 20 | 15 | 11 | 17 |
|---|---|---|---|---|---|---|---|
| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| negative index | −7 | −6 | −5 | −4 | −3 | −2 | −1 |

So `scores[0]` is 14, `scores[6]` and `scores[-1]` are both 17, and `scores[-2]` is 11. Negative indexes save us writing `scores[len(scores) - 1]` to get the last item.

To take out several items at once, we use a **slice**. You met slices of strings in [[python-1/strings]]; lists work in exactly the same way.

::: definition Slice {#def-slice}
The **slice** `items[start:stop]` is a new list containing the items of `items` from index `start` **up to but not including** index `stop`. If `start` is left out, the slice begins at the start of the list; if `stop` is left out, it goes to the end. An optional third number, `items[start:stop:step]`, takes every `step`-th item. Taking a slice never changes the original list.
:::

::: example Slicing the scores {#ex-slices}
Predict each line of output.

```python
scores = [14, 18, 9, 20, 15, 11, 17]
print(scores[1:4])
print(scores[:3])
print(scores[4:])
print(scores[-2:])
print(scores[::2])
print(scores[::-1])
print(scores)
```

::: solution
Output:

```text
[18, 9, 20]
[14, 18, 9]
[15, 11, 17]
[11, 17]
[14, 9, 15, 17]
[17, 11, 15, 20, 9, 18, 14]
[14, 18, 9, 20, 15, 11, 17]
```

- `scores[1:4]` takes indexes 1, 2 and 3 — it stops *before* 4.
- `scores[:3]` is the first three items, and `scores[4:]` is everything from index 4 to the end.
- `scores[-2:]` starts two from the end: the last two items.
- `scores[::2]` takes every second item, starting at index 0 (indexes 0, 2, 4, 6).
- `scores[::-1]` steps backwards through the whole list, so it is the list reversed.
- The last line shows that none of these slices changed `scores`.
:::
:::

::: theorem How many items in a slice {#thm-slice-length}
If `0 <= start <= stop <= len(items)`, the slice `items[start:stop]` contains exactly `stop - start` items. In particular `items[:n]` is the first `n` items and `items[n:]` is everything else, so together they make up the whole list.
:::

::: proof
The slice contains the items with indexes `start`, `start + 1`, …, `stop - 1`. Counting them: from `start` up to `stop - 1` there are `(stop - 1) - start + 1 = stop - start` whole numbers. The slice `items[:n]` holds indexes 0 to `n - 1` and `items[n:]` holds indexes `n` to the end, so every index is in exactly one of them.
:::

This "up to but not including" rule is the same as for `range(start, stop)`, and for the same reason: lengths come out as a simple subtraction, and splitting at a point needs no `+ 1` or `- 1`. Slices are also forgiving. `scores[5:100]` gives `[11, 17]` — the slice stops at the end of the list — whereas `scores[100]` on its own is an `IndexError`.

::: quiz
With `letters = ["a", "b", "c", "d", "e"]`, what is `letters[1:3]`?
- [ ] `["a", "b", "c"]`
- [x] `["b", "c"]`
- [ ] `["b", "c", "d"]`
- [ ] `["c", "d"]`
::: solution
The slice starts at index 1 (`"b"`) and stops *before* index 3, so it has $3 - 1 = 2$ items: `["b", "c"]`.
:::
:::

## List methods {#sec-methods}

A **method** is a function that belongs to a value and is called with a dot: `scores.append(12)`. You have already used `append` and `remove`. Here are the list methods and functions you will use most often. In the table, `items` is any list.

| code | what it does | returns |
|---|---|---|
| `items.append(x)` | adds `x` to the end | `None` |
| `items.insert(i, x)` | puts `x` at index `i`, moving later items along | `None` |
| `items.pop()` | removes the last item | the removed item |
| `items.pop(i)` | removes the item at index `i` | the removed item |
| `items.remove(x)` | removes the first item equal to `x` (error if none) | `None` |
| `items.index(x)` | finds the index of the first `x` (error if none) | a number |
| `items.count(x)` | counts how many items equal `x` | a number |
| `items.sort()` | puts the list in order, smallest first; `items.sort(reverse=True)` for largest first | `None` |
| `items.reverse()` | reverses the order | `None` |
| `len(items)`, `sum(items)`, `min(items)`, `max(items)` | length, total, smallest, largest | a number |
| `sorted(items)` | makes a **new** sorted list, leaving `items` unchanged | a new list |

Look at the last column. Methods such as `append`, `sort` and `reverse` **change the list in place** and return `None`; they do not hand back a new list. `sorted` is the opposite: it leaves the list alone and returns a sorted copy.

::: example The three best scores {#ex-top-three}
Find the three best scores, the lowest score, and the scores in order, without losing the order in which they were entered.

::: solution
```python
scores = [14, 18, 9, 20, 15, 11, 17]
in_order = sorted(scores)
print("In order:", in_order)
print("Lowest:", in_order[0])
best = sorted(scores, reverse=True)
print("Top three:", best[:3])
print("As entered:", scores)
```

Output:

```text
In order: [9, 11, 14, 15, 17, 18, 20]
Lowest: 9
Top three: [20, 18, 17]
As entered: [14, 18, 9, 20, 15, 11, 17]
```

`sorted` gives a new list each time, so `scores` is unchanged — useful here, because the order of entry might matter (it could match the order of names in another list). Sorting largest first and slicing the first three is a neat way to get "the top three".
:::
:::

::: warning sort() gives back None
Because `sort` changes the list in place and returns `None`, this line is a bug:

```python
scores = [14, 18, 9]
scores = scores.sort()
print(scores)
```

Output:

```text
None
```

The list *was* sorted, but then `scores` was set to the value returned by `sort()`, which is `None`, and the sorted list was lost. Write either `scores.sort()` on its own line (to sort the list itself) or `ordered = sorted(scores)` (to get a sorted copy). The same goes for `append`, `insert`, `remove` and `reverse`: never write `items = items.append(x)`.
:::

::: example A queue at the tuck shop {#ex-queue}
Follow the list through each line, then check against the output.

```python
queue = ["Ali", "Bea", "Cal"]
queue.append("Dev")
queue.insert(1, "Eve")
print(queue)
served = queue.pop(0)
print(served, "has been served")
queue.remove("Cal")
print(queue)
print("Bea is at position", queue.index("Bea"))
print(len(queue), "people waiting")
```

::: solution
Output:

```text
['Ali', 'Eve', 'Bea', 'Cal', 'Dev']
Ali has been served
['Eve', 'Bea', 'Dev']
Bea is at position 1
3 people waiting
```

`append` adds Dev at the end. `insert(1, "Eve")` puts Eve at index 1 — just behind Ali — and moves everyone after her one place along. `pop(0)` removes and returns the first person, Ali. `remove("Cal")` takes Cal out (perhaps Cal got bored and left). Finally Bea is at index 1, behind Eve. Python prints lists of strings with single quotes; that is just how a list is displayed.
:::
:::

## Is it in the list? {#sec-in}

The operators `in` and `not in` check whether a value is in a list. They give `True` or `False`, so they are used in `if` and `while` conditions.

```python
scores = [14, 18, 9, 20, 15, 11, 17]
print(20 in scores)
print(13 in scores)
print(13 not in scores)
```

Output:

```text
True
False
True
```

To answer `13 in scores`, Python checks the items one by one from the start until it finds 13 or reaches the end. That is a **linear search**, the same method you could write yourself with a `for` loop. It is fast for a class list, but for a list of a million items, each check can take a million comparisons. The figure shows the idea; the faster **binary search** beside it only works on a sorted list, and you will study it in [[algorithms-1]].

::: widget searcher
list: 14; 18; 9; 20; 15; 11; 17
target: 13
method: linear
caption: This is what `13 in scores` does behind the scenes: it checks each item in turn. Step through it and count the checks. A missing item costs the most, because every item must be checked before Python can answer `False`. Change the target to 14 (found at once) and to 17 (found last).
:::

::: example No duplicates {#ex-no-duplicates}
A teacher types in the names of pupils who have handed in homework, but some names are typed twice. Write a function that returns a new list with each name only once, in the order first seen.

::: solution
```python
def without_duplicates(names):
    result = []
    for name in names:
        if name not in result:
            result.append(name)
    return result

handed_in = ["Kai", "Lin", "Kai", "Max", "Lin", "Kai"]
print(without_duplicates(handed_in))
print(handed_in)
```

Output:

```text
['Kai', 'Lin', 'Max']
['Kai', 'Lin', 'Kai', 'Max', 'Lin', 'Kai']
```

The function builds a new list, adding each name only if it is `not in` the new list yet. The original list is not changed. This pattern — start with an empty list, loop through the old one, and `append` the items you want to keep — is so common that it deserves a name.
:::
:::

::: algorithm Build a new list with a loop {#alg-build}
```text
1. result <- an empty list
2. for each item in the old list:
3.     if the item should be kept (or changed):
4.         append it (or its changed version) to result
5. return result
```
:::

## Lists and functions: two names, one list {#sec-alias}

Here is the surprise promised at the start. Try to predict the output before reading on.

```python
a = [1, 2, 3]
b = a
b.append(4)
print("a:", a)
print("b:", b)
```

Output:

```text
a: [1, 2, 3, 4]
b: [1, 2, 3, 4]
```

We only appended to `b`, yet `a` has changed too. The line `b = a` did **not** make a copy of the list. It made `b` a second name for the *same* list. There is only one list in memory, with two labels on it.

::: definition Alias {#def-alias}
Two variables are **aliases** when they refer to the same list. This happens when one is assigned from the other (`b = a`), and when a list is passed to a function (the parameter and the argument refer to the same list). Any change made to the list through one name — with `append`, `sort`, `items[i] = …` and so on — is seen through the other.
:::

To get a separate list that can be changed safely, make a **copy**: `b = a.copy()`, `b = list(a)` or `b = a[:]` (a slice of the whole list) all make a new list with the same items.

::: example Copy or alias? {#ex-copy}
Predict the output.

```python
original = [5, 3, 8]
alias = original
copy = original.copy()
alias[0] = 99
copy.append(1)
print(original)
print(alias)
print(copy)
```

::: solution
Output:

```text
[99, 3, 8]
[99, 3, 8]
[5, 3, 8, 1]
```

`alias` and `original` are one list, so setting `alias[0]` to 99 changes what `original` shows. `copy` is a different list that started with the same items; appending to it does not affect the other two.
:::
:::

Aliasing matters most with functions. When you pass a list to a function, the function's parameter is an alias for your list. If the function changes the list, your list changes.

::: example A function that changes its argument {#ex-mutate}
Compare these two functions. What does the program print?

```python
def add_bonus(marks):
    for i in range(len(marks)):
        marks[i] = marks[i] + 5

def with_bonus(marks):
    new = []
    for m in marks:
        new.append(m + 5)
    return new

test = [60, 72, 45]
better = with_bonus(test)
print(test, better)
add_bonus(test)
print(test)
```

::: solution
Output:

```text
[60, 72, 45] [65, 77, 50]
[65, 77, 50]
```

`with_bonus` builds and returns a **new** list (the pattern of [[#alg-build]]); `test` is untouched. `add_bonus` returns nothing, but it changes each item of the list it was given — and that list *is* `test`, so `test` itself now holds the new marks.

Both styles are useful. Changing in place saves making a copy of a very long list; returning a new list is safer, because the caller's data is never changed by surprise. Whichever you choose, make it clear: a function that changes its argument should usually return `None` (like `sort`), and its name should say what it does to the list.
:::
:::

How does this fit with [[python-2/scope]]? Assigning to a parameter (`marks = [0, 0, 0]`) only makes the local name point somewhere else, and the caller never notices. But *changing the list itself* (`marks[i] = …`, `marks.append(…)`) changes the one list that both names share.

::: warning A copy of a list is not made by =
`b = a` never copies a list. If you want to change a list while keeping the original, copy it first with `a.copy()`, `list(a)` or `a[:]`. And if a function's job is only to *work something out* from a list, it should not change the list it was given — build a new one or just read it.
:::

## Lists of lists {#sec-grids}

The items of a list can be lists themselves. That is the natural way to store a **grid** (a game board, a seating plan, the pixels of an image) or a **table** (one row per pupil, one column per test).

```python
board = [
    ["X", "O", "X"],
    [" ", "X", "O"],
    ["O", " ", "X"],
]
print(board[0])
print(board[1][2])
print(board[2][0])
```

Output:

```text
['X', 'O', 'X']
O
O
```

`board[1]` is the second row, the list `[" ", "X", "O"]`, and `board[1][2]` is item 2 of that row, `"O"`. Read `board[row][column]` as "first choose the row, then the column". (Python lets a list written in square brackets spread over several lines, which lets the grid be seen at a glance.)

::: example Printing a board {#ex-board}
Write a function that prints a noughts-and-crosses board neatly, then use it to check whether the top-left to bottom-right diagonal is all `X`.

::: solution
```python
def show(board):
    for row in board:
        print(" | ".join(row))

board = [
    ["X", "O", "X"],
    [" ", "X", "O"],
    ["O", " ", "X"],
]
show(board)
diagonal = [board[0][0], board[1][1], board[2][2]]
print(diagonal == ["X", "X", "X"])
```

Output:

```text
X | O | X
  | X | O
O |   | X
True
```

The loop `for row in board` gives one row (a list of three strings) each time. `" | ".join(row)` joins the three strings with `" | "` between them; you will meet `join` properly in [[python-2/string-processing]]. The diagonal cells are those where the row number equals the column number.
:::
:::

To visit every cell of a grid, use a loop inside a loop: the outer loop goes through the rows, the inner loop through the items of one row.

::: example Totals for each pupil {#ex-table}
Three pupils each took three tests. Print each pupil's total and the class total.

::: solution
```python
results = [
    [12, 15, 9],
    [18, 17, 20],
    [7, 11, 14],
]
grand_total = 0
for r in range(len(results)):
    row_total = 0
    for mark in results[r]:
        row_total = row_total + mark
    print("Pupil", r + 1, "total", row_total)
    grand_total = grand_total + row_total
print("Class total", grand_total)
```

Output:

```text
Pupil 1 total 36
Pupil 2 total 55
Pupil 3 total 32
Class total 123
```

`row_total` is set back to 0 at the start of each row; `grand_total` is set to 0 once, before both loops. Getting these starting points in the right place is the main thing to watch in nested loops. (`sum(results[r])` would also total a row, but the loop shows what is happening.)
:::
:::

::: widget tracer
code: results = [[12, 15, 9], [18, 17, 20], [7, 11, 14]] | grand_total = 0 | for row in results: |     row_total = 0 |     for mark in row: |         row_total = row_total + mark |     print(row_total) |     grand_total = grand_total + row_total | print("Class total", grand_total)
vars: row; mark; row_total; grand_total
table: changes
caption: The pupils' table, stepped line by line. Watch `row` take each inner list in turn while `mark` runs through its three numbers. When does `row_total` go back to 0, and how many times does `grand_total` change? Try to predict each printed number before the `print` line runs.
:::

::: quiz
With `grid = [[1, 2, 3], [4, 5, 6]]`, what is `grid[1][0] + grid[0][2]`?
- [ ] 3
- [ ] 5
- [x] 7
- [ ] 9
::: solution
`grid[1]` is `[4, 5, 6]`, so `grid[1][0]` is 4. `grid[0]` is `[1, 2, 3]`, so `grid[0][2]` is 3. The sum is 7.
:::
:::

::: history
Lists have been at the heart of programming since 1958, when John McCarthy at the Massachusetts Institute of Technology designed **Lisp** — short for *LISt Processor* — a language in which both data and the programs themselves are written as lists. Lisp introduced many ideas that Python later took up, including lists that grow and shrink as a program runs, and memory that is cleaned up automatically when a list is no longer needed. Python's own list, with its indexes, slices and methods, was already in the first public version in 1991.
:::

## Try it yourself

Write a short "class register" program.

1. Start with a list of five names, typed in any order.
2. Write a function `add_pupil(names, name)` that appends the name only if it is not already in the list.
3. Print the names in alphabetical order with `sorted`, and check the original order is unchanged.
4. Print the first and last name alphabetically using indexes 0 and −1 of the sorted list.
5. Make a seating plan as a list of lists, two rows of three names, and print it with one row per line. Then swap two pupils by assigning to two cells.

## Where this leads

Lists are the workhorse of Python. In [[python-2/dictionaries]] you will meet a second way of storing many values, looked up by name instead of by position. [[python-2/string-processing]] uses `split` to turn a line of text into a list and `join` to turn it back. In [[algorithms-1]] you will write the searching and sorting algorithms that `in` and `sort` carry out for you, and in [[data-structures/arrays-and-lists]] you will see how lists are stored in memory and why some operations are faster than others.

::: summary
- Negative indexes count from the end: `items[-1]` is the last item.
- A **slice** `items[start:stop]` is a new list of the items from `start` up to but not including `stop`; it has `stop - start` items. `items[::-1]` is the list reversed.
- `append`, `insert`, `pop`, `remove`, `sort` and `reverse` **change the list in place**; most return `None`. `sorted(items)` returns a new sorted list.
- `x in items` and `x not in items` check membership by a **linear search**.
- To filter or change a list without spoiling it, build a new list in a loop and return it.
- `b = a` makes an **alias**, not a copy. A list passed to a function is shared with the caller, so changes the function makes are seen outside. Copy with `a.copy()`, `list(a)` or `a[:]`.
- A **list of lists** stores a grid or table; `grid[row][col]` picks one cell, and nested loops visit them all.
:::

## Exercises

::: exercise Slices {level=1}
With `days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]`, write slices that give: (a) the weekdays Monday to Friday; (b) the weekend; (c) Tuesday, Wednesday and Thursday; (d) every other day starting with Monday.

::: solution
(a) `days[:5]` or `days[0:5]`; (b) `days[5:]` or `days[-2:]`; (c) `days[1:4]`; (d) `days[::2]`, which is `['Mon', 'Wed', 'Fri', 'Sun']`.
:::
:::

::: exercise Predict the list {level=1}
What does this program print?

```python
pets = ["cat", "dog"]
pets.append("fish")
pets.insert(0, "hamster")
pets.remove("dog")
print(pets)
print(pets.pop())
print(pets)
```

::: solution
```text
['hamster', 'cat', 'fish']
fish
['hamster', 'cat']
```

After `append` the list is `['cat', 'dog', 'fish']`; after `insert(0, …)` it is `['hamster', 'cat', 'dog', 'fish']`; after `remove` it is `['hamster', 'cat', 'fish']`. `pop()` removes and returns the last item.
:::
:::

::: exercise Count them {level=1 check="3"}
What does `[2, 7, 2, 9, 2, 7].count(2)` return? (Enter the number.)

::: solution
`3`: the value 2 appears at indexes 0, 2 and 4.
:::
:::

::: exercise The lost list {level=2}
This program should print the names in alphabetical order, but prints `None`. Explain and fix it in two different ways.

```python
names = ["Zoe", "Adam", "Maya"]
names = names.sort()
print(names)
```

::: solution
`sort()` sorts the list in place and returns `None`, and that `None` is then stored in `names`. Fix 1: sort in place and do not assign — `names.sort()` then `print(names)`. Fix 2: use `sorted`, which returns a new list — `print(sorted(names))`. Both print `['Adam', 'Maya', 'Zoe']`.
:::
:::

::: exercise Alias puzzle {level=2 check="4"}
How many items does `x` have at the end? (Enter the number.)

```python
x = [1, 2]
y = x
z = x.copy()
y.append(3)
z.append(4)
x.append(5)
print(len(x))
```

::: solution
`y` is an alias of `x`, so `y.append(3)` adds to `x`. `z` is a copy, so `z.append(4)` does not. Then `x.append(5)`. So `x` is `[1, 2, 3, 5]`, with **4** items.
:::
:::

::: exercise Only the passes {level=2}
Write a function `passes(marks, pass_mark)` that returns a new list of only the marks greater than or equal to `pass_mark`, without changing `marks`. Test it with `[35, 62, 40, 18, 77]` and a pass mark of 40.

::: solution
```python
def passes(marks, pass_mark):
    result = []
    for m in marks:
        if m >= pass_mark:
            result.append(m)
    return result

marks = [35, 62, 40, 18, 77]
print(passes(marks, 40))
print(marks)
```

Output:

```text
[62, 40, 77]
[35, 62, 40, 18, 77]
```

This is [[#alg-build]]. The second line of output shows that the original list is unchanged. Note that 40 is included because of `>=`.
:::
:::

::: exercise Column totals {level=3}
Using the `results` table of [[#ex-table]], write code that prints the total for each **test** (each column), giving `37`, `43` and `43`.

::: solution
```python
results = [
    [12, 15, 9],
    [18, 17, 20],
    [7, 11, 14],
]
for col in range(3):
    total = 0
    for row in results:
        total = total + row[col]
    print("Test", col + 1, "total", total)
```

Output:

```text
Test 1 total 37
Test 2 total 43
Test 3 total 43
```

Now the outer loop goes through the columns and the inner loop through the rows, picking item `col` of each row. $12 + 18 + 7 = 37$, $15 + 17 + 11 = 43$ and $9 + 20 + 14 = 43$.
:::
:::

::: exercise A surprising function {level=3}
Predict the output, and explain why the two lists behave differently.

```python
def reset(items):
    items = []

def clear(items):
    items.clear()

a = [1, 2, 3]
b = [4, 5, 6]
reset(a)
clear(b)
print(a, b)
```

::: solution
```text
[1, 2, 3] []
```

In `reset`, the line `items = []` makes the local name `items` refer to a brand-new empty list. That is an assignment to a local variable: the caller's list `a` is never touched, and the new list is thrown away when the function returns. In `clear`, `items.clear()` is a method call that empties the list `items` refers to — which is the very list `b` refers to. Changing *what a name points to* is private to the function; changing *the list itself* is shared.
:::
:::

A weather station records the temperature at noon every day for a week: 14, 17, 21, 19, 16, 12 and 15 degrees. We want the mean temperature, the warmest day, and how many days were above 15 degrees. With what we know so far, we would need seven variables — `monday`, `tuesday`, … — and a long line to add them up. For a month we would need thirty-one, and for a year three hundred and sixty-five. That cannot be the right way.

In Scratch you solved this with a **list**: one name that holds many items, with blocks to add items, get item 3, and find the length. Python has lists too, and they are one of the most useful things in the language. In this chapter we make lists, pick out items by their position, add and remove items, and — most importantly — use a `for` loop to go through every item, so that the same few lines can add up seven temperatures or seven million. We finish with the standard list jobs: totals, averages, the largest value and counting the items that pass a test.

## Many values under one name {#sec-lists}

::: definition List {#def-list}
A **list** is a value that holds a sequence of other values, called its **items** or **elements**, in order. A list is written with square brackets, with the items separated by commas: `[14, 17, 21]`. The list `[]` with no items is the **empty list**. A list can hold numbers, strings or a mixture, and can grow or shrink while the program runs.
:::

```python
scores = [12, 7, 15, 9]
print(scores)
print(len(scores))
print(scores[0], scores[3], scores[-1])
```

Output:

```text
[12, 7, 15, 9]
4
12 9 9
```

Lists work much like strings ([[python-1/strings]]): `len` gives the number of items, and square brackets pick out an item by its **index**, counting from 0. The first item is `scores[0]`, the last is `scores[3]` — one less than the length — and `scores[-1]` also gives the last item. Asking for `scores[4]` gives `IndexError: list index out of range`.

::: theorem Indices of a list {#thm-list-index}
A list of length `n` has items at indices `0` to `n - 1`. `xs[0]` is the first item, `xs[n - 1]` and `xs[-1]` the last. Negative indices count back from the end, as far as `xs[-n]`; an index outside `-n` to `n - 1` gives an `IndexError`.
:::

There is one big difference from strings. Strings cannot be changed, but **lists can**: you can replace an item by assigning to it.

```python
scores = [12, 7, 15, 9]
scores[1] = 8
print(scores)
```

Output:

```text
[12, 8, 15, 9]
```

::: warning Scratch counts from 1, Python from 0
In Scratch, `item 1 of [scores]` is the first item. In Python, `scores[1]` is the **second** item, and the first is `scores[0]`. This is the same change as for letters of a string, and it causes the same off-by-one errors. When you translate a Scratch list script, subtract one from every item number — or, better, use a `for` loop and avoid indices altogether, as we shall do below.
:::

::: quiz
If `xs = [5, 3, 8, 1]`, what is `xs[2]`?
- [ ] `3`
- [x] `8`
- [ ] `1`
- [ ] an `IndexError`
::: solution
Counting from 0: `xs[0]` is 5, `xs[1]` is 3, `xs[2]` is 8. The list has 4 items, so indices 0 to 3 are all valid.
:::
:::

### Lists and strings side by side

Because lists and strings are both sequences, much of what you learnt about strings works for lists without change. The table sums up what is the same and what is different.

| | string `"abc"` | list `["a", "b", "c"]` |
|---|---|---|
| length | `len(s)` is 3 | `len(xs)` is 3 |
| first item | `s[0]` is `"a"` | `xs[0]` is `"a"` |
| last item | `s[-1]` | `xs[-1]` |
| loop | `for ch in s:` | `for item in xs:` |
| is it there? | `"b" in s` | `"b" in xs` |
| change one item | not allowed | `xs[1] = "z"` |
| items can be | only characters | anything: numbers, strings, even lists |

`list("banana")` turns a string into a list of its characters, `['b', 'a', 'n', 'a', 'n', 'a']`, which can then be changed item by item. Being able to change a list is what makes it useful for data that grows — a shopping list, a high-score table, the readings from a sensor — and it is also the reason for the surprise in [[#sec-alias]].

## Adding and removing items {#sec-methods}

Lists have methods ([[python-1/strings#def-method]]) that change them. Unlike string methods, these change the list itself.

::: definition List methods {#def-list-methods}
For a list `xs`:

| method | what it does | Scratch block |
|---|---|---|
| `xs.append(v)` | adds `v` to the end | `add thing to list` |
| `xs.insert(i, v)` | puts `v` in at index `i`, moving later items along | `insert thing at 1 of list` |
| `xs.remove(v)` | removes the first item equal to `v` | (`delete 1 of list` removes by position) |
| `xs.pop()` | removes the last item and gives it back | |
| `v in xs` | `True` if `v` is one of the items | `list contains thing?` |
:::

::: example Picking a team {#ex-team}
What does this program print?

```python
team = ["Ava", "Ben"]
team.append("Chen")
print(team)
team.insert(0, "Dev")
print(team)
team.remove("Ben")
print(team)
last = team.pop()
print(last, team)
print("Ava" in team, "Ben" in team)
```

::: solution
Output:

```text
['Ava', 'Ben', 'Chen']
['Dev', 'Ava', 'Ben', 'Chen']
['Dev', 'Ava', 'Chen']
Chen ['Dev', 'Ava']
True False
```

`append` puts Chen at the end. `insert(0, "Dev")` puts Dev at index 0, the front, and moves everyone else along one place. `remove("Ben")` finds Ben and takes him out. `pop()` takes the last item, Chen, out of the list and gives it back, so we can store it in `last`. Notice that Python prints the strings in a list with quotes, so you can see where each one starts and ends.
:::
:::

Lists often start empty and are filled by a loop. Here a `while` loop with a sentinel ([[python-1/while-loops]]) collects a shopping list:

```python
shopping = []
item = input("Item (blank to finish): ")
while item != "":
    shopping.append(item)
    item = input("Item (blank to finish): ")
print("You need", len(shopping), "things:")
for thing in shopping:
    print("-", thing)
```

```text
Item (blank to finish): eggs
Item (blank to finish): flour
Item (blank to finish): milk
Item (blank to finish): 
You need 3 things:
- eggs
- flour
- milk
```

Pressing Enter without typing anything gives the empty string `""`, which is the sentinel. The last two lines already use the most important list tool of all.

## Going through a list {#sec-for-list}

::: definition Looping over a list {#def-for-list}
`for item in xs:` runs the block once for each item of the list `xs`, in order, with `item` set to that item. It works exactly like looping over the characters of a string in [[python-1/for-loops-and-range]].
:::

This is what makes lists powerful. The same loop works for a list of 3 items or 3 million; we never need to know the length in advance, and since there are no indices there can be no off-by-one errors.

::: example Total and mean {#ex-mean}
Find the total and the mean of the week's temperatures.

::: solution
```python
temps = [14, 17, 21, 19, 16, 12, 15]
total = 0
for t in temps:
    total = total + t
print("Total:", total)
print("Mean:", total / len(temps))
print(f"Mean: {total / len(temps):.1f}")
```

Output:

```text
Total: 114
Mean: 16.285714285714285
Mean: 16.3
```

This is the running total from [[python-1/while-loops]], now fed by a list: start at 0, add each item. The mean is the total divided by the number of items, and `len(temps)` gives that number, so the program still works if we add an eighth day to the list.
:::
:::

### Finding the largest value

To find the highest temperature, imagine walking past the numbers one at a time, remembering only the highest you have seen so far. Each new number is compared with it; if the new one is higher, it becomes the new "highest so far".

::: algorithm Largest item of a list {#alg-largest}
```text
highest ← first item of the list
for each item in the list:
    if item > highest:
        highest ← item
highest is now the largest item
```
:::

```python
temps = [14, 17, 21, 19, 16, 12, 15]
highest = temps[0]
for t in temps:
    if t > highest:
        highest = t
print("Highest:", highest)
```

Output:

```text
Highest: 21
```

::: widget tracer
code: temps = [14, 17, 21, 19, 16, 12, 15] | highest = temps[0] | for t in temps: |     if t > highest: |         highest = t | print("Highest:", highest)
vars: t; highest
caption: Step through and watch `highest`. It starts at 14, the first item, and changes only twice — to 17 and then to 21. After that, no item is bigger, so the `if` is False every time. Find the step where the loop looks at 19: why does `highest` not change?
:::

::: warning Starting "highest" at 0
It is tempting to start with `highest = 0`. That works for the temperatures above, but try it on a cold week, `[-3, -7, -1, -5]`: no temperature is above 0, so `highest` stays 0 and the program reports a temperature that was never recorded. The correct answer is −1. Starting with the **first item** of the list always works, because the answer must be one of the items.
:::

Python has built-in functions for these common jobs: `sum(temps)` is 114, `max(temps)` is 21, `min(temps)` is 12, and `sorted(temps)` gives a new list in order, `[12, 14, 15, 16, 17, 19, 21]`. Use them freely in your own programs. But knowing how to write the loops yourself matters: the loop can be changed to answer questions the built-in functions cannot, such as *which day* was warmest.

::: example The warmest day {#ex-warmest}
A second list holds the names of the days. Print the warmest day and its temperature.

::: solution
We need the **position** of the largest value, so we loop over indices and remember the index of the best so far:

```python
temps = [14, 17, 21, 19, 16, 12, 15]
days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
best = 0
for i in range(len(temps)):
    if temps[i] > temps[best]:
        best = i
print("Warmest day:", days[best], "with", temps[best], "degrees")
```

Output:

```text
Warmest day: Wed with 21 degrees
```

`best` starts at index 0 (Monday). Whenever the temperature at index `i` beats the one at index `best`, we remember `i`. Because the two lists are in the same order, index 2 in `temps` and index 2 in `days` belong together. Lists kept side by side like this are called **parallel lists**; in [[python-2/dictionaries]] you will meet a tidier way to keep names and values together.
:::
:::

## Counting and choosing {#sec-count}

Another common job is counting the items that pass a test: a counter, a loop and an `if`.

::: example How many passed? {#ex-passed}
A pass is 50 or more. How many of these marks are passes: 72, 38, 55, 91, 47, 60?

::: solution
```python
marks = [72, 38, 55, 91, 47, 60]
passed = 0
for m in marks:
    if m >= 50:
        passed = passed + 1
print(passed, "of", len(marks), "passed")
```

Output:

```text
4 of 6 passed
```

72, 55, 91 and 60 pass. If instead of counting them we wanted to keep them, we would start with `passing = []` and write `passing.append(m)` inside the `if`, building a new list of just the passing marks.
:::
:::

::: example Sorting into two lists {#ex-split}
A teacher wants the passing marks in one list and the others in a second list, so she can plan who needs extra help. Write the program.

::: solution
```python
marks = [72, 38, 55, 91, 47, 60]
passing = []
needs_help = []
for m in marks:
    if m >= 50:
        passing.append(m)
    else:
        needs_help.append(m)
print("Passing:", passing)
print("Needs help:", needs_help)
```

Output:

```text
Passing: [72, 55, 91, 60]
Needs help: [38, 47]
```

Both new lists start empty, and every mark goes into exactly one of them, because `if … else` always chooses exactly one branch. A quick check that nothing was lost: the two lengths, 4 and 2, add up to the length of `marks`, 6. Within each new list the marks keep the order they had in the original. Splitting data into groups by a rule like this is called **filtering**, and it is one of the first steps of almost any data analysis.
:::
:::

::: example A text bar chart {#ex-bar-chart}
Draw the week's temperatures as a bar chart in text, one row per day, so that the warm and cold days stand out.

::: solution
```python
days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
temps = [14, 17, 21, 19, 16, 12, 15]
for i in range(len(days)):
    print(f"{days[i]} {temps[i]:3} " + "#" * (temps[i] - 10))
```

Output:

```text
Mon  14 ####
Tue  17 #######
Wed  21 ###########
Thu  19 #########
Fri  16 ######
Sat  12 ##
Sun  15 #####
```

Each row joins the day, the temperature in a space 3 characters wide (so the bars start in the same column) and a bar made by string repetition. One `#` per degree would give long bars that all look much the same, so the bars start counting at 10 degrees: `temps[i] - 10` hashes. Choosing where a chart's scale starts changes how dramatic the differences look — something to watch for in charts made by other people, too ([[working-with-data]]).
:::
:::

`in` searches a list for us: `"Ava" in team` is `True`. Behind the scenes it checks the items one at a time from the start, stopping when it finds a match or reaches the end. This method is called **linear search**, and for a long list it can take a while.

::: widget searcher
list: Ava; Ben; Chen; Dev; Eli; Fay; Gus; Hana
target: Fay
method: linear
caption: Linear search, as `"Fay" in team` does it. Step through and count the checks: the names are compared from the start until Fay is found at the sixth check. Try a name that is not in the list — every item has to be checked before the answer "no" is certain.
:::

::: quiz
What does this print?

```python
nums = [4]
nums.append(7)
nums.insert(0, 2)
x = nums.pop()
print(x, nums)
```
- [ ] `2 [4, 7]`
- [x] `7 [2, 4]`
- [ ] `7 [4, 2]`
- [ ] `4 [2, 7]`
::: solution
After `append` the list is `[4, 7]`; after `insert(0, 2)` it is `[2, 4, 7]`. `pop()` removes the *last* item, 7, and gives it back, leaving `[2, 4]`.
:::
:::

## Two names, one list {#sec-alias}

In [[python-1/variables-and-values]] we saw that `b = a` copies a number, so changing `a` afterwards does not change `b`. Lists behave differently, and it surprises everyone the first time:

```python
a = [1, 2, 3]
b = a
b.append(4)
print(a)
```

Output:

```text
[1, 2, 3, 4]
```

We changed `b`, but `a` changed too. The reason is that `b = a` does not make a new list: it makes `b` a second name for the **same** list — the "name tag" picture from that chapter. Changing the list through either name changes the one list that both refer to. When you really want a separate copy, ask for one with `a.copy()`:

```python
c = a.copy()
c.append(5)
print(a, c)
```

```text
[1, 2, 3, 4] [1, 2, 3, 4, 5]
```

[[python-2/lists-in-depth]] looks at this more closely. For now, remember: assigning a list to a new name does not copy it.

::: history
Programs have kept many values under one name since the beginning. FORTRAN, in 1957, had **arrays**: numbered rows of values of a fixed size, set when the program was written — ideal for the tables of numbers that scientists worked with. In 1958 John McCarthy at MIT began designing **LISP**, whose name means "list processor" and in which almost everything, even the program itself, is a list that can grow and shrink. Python's lists combine the two ideas: like arrays, any item can be reached quickly by its index; like LISP's lists, they can grow with `append` and shrink with `pop` while the program runs. Scratch has lists too, which is why its block names line up so well with Python's methods.
:::

## Try it yourself

Write a "class survey" program. Ask the user to type in the number of hours of sleep each person in a group had last night, ending with a blank line, and store them in a list. Then print:

1. how many answers there were, and the list itself;
2. the mean, to one decimal place;
3. the most and the least sleep, using your own loops (then check them with `max` and `min`);
4. how many people slept at least 9 hours;
5. a simple bar chart, one row per person, with one `#` for each hour.

Test it with three answers, with one answer, and with no answers at all. With no answers, the mean and the largest value cause errors — find out which, and add an `if` so that the program says "No answers" instead.

## Where this leads

Lists are everywhere from now on. [[python-1/finding-errors]] includes the list bugs you are most likely to meet. [[python-2/lists-in-depth]] adds slices, sorting, lists of lists and more methods, and [[python-2/dictionaries]] stores values by name instead of by position. The searching and sorting algorithms of [[algorithms-1/linear-search]], [[algorithms-1/binary-search]] and [[algorithms-1/bubble-sort]] all work on lists, and data analysis in [[working-with-data]] begins with a list of values and the same total, mean and maximum loops you have written here.

::: summary
- A **list** holds many values in order: `[14, 17, 21]`. `len(xs)` is the number of items; `xs[0]` is the first, `xs[-1]` the last. Indices run from 0 to `len(xs) - 1` — Scratch counts from 1.
- Lists can be changed: `xs[i] = v` replaces an item; `append`, `insert`, `remove` and `pop` add and remove items; `v in xs` checks whether `v` is there.
- `for item in xs:` visits every item in order, with no indices and no off-by-one errors.
- Standard jobs: **total** (start at 0, add each item), **mean** (total / `len`), **largest** (start with the first item, replace when a bigger one is found), **count** (counter and an `if`). `sum`, `max`, `min` and `sorted` do some of these for you.
- Loop over `range(len(xs))` when you need positions, for example to find *where* the largest item is.
- `b = a` makes a second name for the same list; use `a.copy()` for a separate copy.
:::

## Exercises

::: exercise Picking items {level=1}
For `xs = [5, 3, 8, 1]`, give `xs[0]`, `xs[-1]`, `len(xs)` and `xs[2]`. What does `xs[4]` give?

::: solution
`5`, `1`, `4` and `8`. `xs[4]` gives `IndexError: list index out of range`, because the indices of a 4-item list are 0 to 3.
:::
:::

::: exercise After the changes {level=1}
What is in the list after these lines, and what is printed?

```python
pets = ["cat", "dog"]
pets.append("fish")
pets[0] = "rabbit"
pets.remove("dog")
print(pets, len(pets))
```

::: solution
`['rabbit', 'fish'] 2`. After `append` the list is `['cat', 'dog', 'fish']`; replacing index 0 gives `['rabbit', 'dog', 'fish']`; removing `'dog'` leaves `['rabbit', 'fish']`.
:::
:::

::: exercise Mean of a list {level=1 check="8"}
Write a loop to find the total of `[8, 6, 10, 7, 9]` and print the mean. (Enter the mean.)

::: solution
```python
marks = [8, 6, 10, 7, 9]
total = 0
for m in marks:
    total = total + m
print(total, total / len(marks))
```

This prints `40 8.0`: the total is 40 and the mean is $40 \div 5 = 8$. (`sum(marks) / len(marks)` gives the same.)
:::
:::

::: exercise Long words {level=2 check="2"}
Write a program that counts how many words in `["cat", "python", "loop", "list", "variable", "if"]` have more than 4 letters. (Enter the count.)

::: solution
```python
words = ["cat", "python", "loop", "list", "variable", "if"]
count = 0
for w in words:
    if len(w) > 4:
        count = count + 1
print(count)
```

It prints `2`: only "python" (6 letters) and "variable" (8) have more than 4. "loop" and "list" have exactly 4, which is not *more* than 4.
:::
:::

::: exercise The cold week {level=2}
This program reports `0` as the highest temperature of a cold week. Explain the bug, and fix it.

```python
temps = [-3, -7, -1, -5]
highest = 0
for t in temps:
    if t > highest:
        highest = t
print(highest)
```

::: solution
`highest` starts at 0, which is higher than every item, so the `if` is never true and 0 is printed — a value that is not even in the list. Start with the first item instead: `highest = temps[0]`. Then the program prints `-1`, the correct answer (and the same as `max(temps)`).
:::
:::

::: exercise Smallest and where {level=2}
Write a program that finds the lowest temperature in `[14, 17, 21, 19, 16, 12, 15]` and the day it happened, using the parallel list of days from [[#ex-warmest]].

::: solution
```python
temps = [14, 17, 21, 19, 16, 12, 15]
days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
lowest = 0
for i in range(len(temps)):
    if temps[i] < temps[lowest]:
        lowest = i
print("Coldest day:", days[lowest], "with", temps[lowest], "degrees")
```

Output:

```text
Coldest day: Sat with 12 degrees
```

The only changes from the warmest-day program are `<` instead of `>` and the names. `lowest` holds an index, so starting at 0 means "start with the first day", which is safe.
:::
:::

::: exercise Above average {level=3 check="2"}
Write a program that prints every item of `[8, 6, 10, 7, 9]` that is above the mean, and how many there are. (Enter how many.)

::: solution
Two passes through the list are needed: one to find the mean, and a second to compare each item with it.

```python
values = [8, 6, 10, 7, 9]
mean = sum(values) / len(values)
above = []
for v in values:
    if v > mean:
        above.append(v)
print("Mean:", mean)
print("Above the mean:", above, "-", len(above), "items")
```

Output:

```text
Mean: 8.0
Above the mean: [10, 9] - 2 items
```

The mean cannot be known until every item has been seen, which is why one loop is not enough. The value 8 is equal to the mean, not above it.
:::
:::

::: exercise Two names {level=3}
Predict the output, then explain it. How would you change the second line so that `original` is not changed?

```python
original = [1, 2, 3]
changed = original
changed[0] = 99
print(original)
```

::: solution
It prints `[99, 2, 3]`. `changed = original` does not copy the list; it gives the same list a second name. Setting `changed[0]` changes that one list, and `original` refers to it too. Use `changed = original.copy()`; then `original` stays `[1, 2, 3]` and only the copy becomes `[99, 2, 3]`.
:::
:::

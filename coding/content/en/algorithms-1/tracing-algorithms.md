In an exam you are shown eight lines of pseudocode and asked: "What does this algorithm do?" There is no explanation, the variables are called `a` and `b`, and nothing tells you whether it is meant to search, sort, add up or something else. Or a friend sends you a program that "nearly works" and asks you to find the mistake. In both cases you cannot ask the author what they meant. You have to find out what the algorithm *actually does*, step by step, exactly as a computer would.

The tool for this is the **trace table**, which you have been using all through this course: for linear search, for the `low`, `high` and `mid` of binary search, for each pass of a sort. This last chapter of the course makes tracing a skill in its own right. We set out a method for tracing any algorithm, use it on algorithms you have not seen before and work out what they do, and use it to find the errors in algorithms that fail. Tracing by hand is sometimes called a **dry run**, because the algorithm is run on paper rather than on a computer.

## The trace table {#sec-table}

::: definition Trace table {#def-trace-table}
A **trace table** records the state of an algorithm as it runs. It has one column for each variable (and, where useful, for conditions and for output), and a new row each time a value changes. Reading down a column shows the history of one variable; the last value in each column is its value at the end.
:::

A trace table is useful only if it is honest: it must record what the algorithm *says*, not what we expect it to do. The following method keeps it honest.

::: algorithm Tracing an algorithm {#alg-trace}
1. Make a column for every variable, in the order they first appear. Add a column for any condition you need to check (such as `n > 0`) and one for output.
2. Go through the algorithm one line at a time, exactly as written. For an assignment, work out the right-hand side using the **current** values, then write the new value in that variable's column.
3. For a condition (`IF`, `WHILE`, `UNTIL`), work out whether it is true or false with the current values, write it down, and follow the branch it chooses.
4. At the end of a loop body, go back to the loop line and test again; a `FOR` loop moves its variable to the next value first.
5. Start a new row whenever a variable that already has a value in the current row changes again, so that every row is a moment in time.
6. When the algorithm stops, read the output column, and check that the final values make sense.
:::

::: example A first trace {#ex-digits}
Trace this algorithm and say what it outputs.

```text
n ← 4073
total ← 0
WHILE n > 0
    total ← total + n MOD 10
    n ← n DIV 10
ENDWHILE
OUTPUT total
```
::: solution
`n MOD 10` is the remainder when `n` is divided by 10, which is the last digit of `n`; `n DIV 10` divides by 10 and throws away the remainder, which removes the last digit.

| `n` | `total` | `n > 0`? | output |
|---|---|---|---|
| 4073 | 0 | true | |
| 407 | 3 | true | |
| 40 | 10 | true | |
| 4 | 10 | true | |
| 0 | 14 | false | |
| | | | 14 |

Each time round, the last digit of `n` is added to `total` and then removed from `n`: 3, then 7, then 0, then 4. The algorithm **adds up the digits** of a number: $4 + 0 + 7 + 3 = 14$. In Python, with a `print` inside the loop:

```python
n = 4073
total = 0
while n > 0:
    total = total + n % 10
    n = n // 10
    print(n, total)
print(total)
```

Output:

```text
407 3
40 10
4 10
0 14
14
```

The four printed lines are rows 2 to 5 of the table. Adding a `print` of the variables inside a loop is the computer's way of making a trace table for you.
:::
:::

::: widget tracer
code: n = 4073 | total = 0 | while n > 0: |     total = total + n % 10 |     n = n // 10 | print(total)
vars: n; total
table: full
caption: The digit-sum algorithm traced by the computer. With "full" the trace table writes every variable on every step; compare it with the hand trace in [[#ex-digits]], which only starts a new row when a value changes. Before you step, predict how many times the `while` line is tested (once more than the number of digits: 5).
:::

## Working out what an algorithm does {#sec-purpose}

A trace tells us what happens on one input. To work out what an algorithm is *for*, we need to see a pattern. Some habits help:

- **Trace small inputs first**, where the pattern is easy to see — an empty list, one item, two items.
- **Try inputs with a known answer**, such as a list already in order, or numbers whose digit sum you already know.
- **Give the variables meaningful names** once you have a guess: if `a` always holds the biggest item so far, call it `largest` in your notes.
- **Say in one sentence what each variable means** at the end of each loop iteration. When that sentence stays true from one iteration to the next, you have understood the loop.

::: example A mystery algorithm {#ex-mystery}
What does this algorithm do? Trace it with the list `[3, 8, 2, 8, 5, 8, 1]`.

```text
a ← 0
b ← 0
FOR i ← 0 TO LEN(items) - 1
    IF items[i] > a THEN
        a ← items[i]
        b ← 1
    ELSE IF items[i] = a THEN
        b ← b + 1
    ENDIF
ENDFOR
OUTPUT a, b
```
::: solution
| `i` | `items[i]` | `items[i] > a`? | `items[i] = a`? | `a` | `b` |
|---|---|---|---|---|---|
| | | | | 0 | 0 |
| 0 | 3 | true | | 3 | 1 |
| 1 | 8 | true | | 8 | 1 |
| 2 | 2 | false | false | 8 | 1 |
| 3 | 8 | false | true | 8 | 2 |
| 4 | 5 | false | false | 8 | 2 |
| 5 | 8 | false | true | 8 | 3 |
| 6 | 1 | false | false | 8 | 3 |

Output: `8 3`. Look at what the variables mean: `a` is always the **largest item so far** — it changes only when a bigger item appears — and `b` is **how many times that largest item has appeared so far**: it restarts at 1 when a new largest item is found and goes up by 1 each time the same value turns up again. So the algorithm finds the largest item and how many times it occurs: here, 8 appears 3 times.

One more thing to notice: because `a` starts at 0, the algorithm assumes the items are positive. On a list of negative numbers it would output `0 0` — the same mistake as in [[algorithms-1/what-makes-an-algorithm]]. Tracing an awkward input is how we find such limits.
:::
:::

Step through the same algorithm in Python and watch the two variables.

::: widget tracer
code: items = [3, 8, 2, 8, 5, 8, 1] | a = 0 | b = 0 | for x in items: |     if x > a: |         a = x |         b = 1 |     elif x == a: |         b = b + 1 | print(a, b)
vars: x; a; b
caption: The mystery algorithm of [[#ex-mystery]], written with a `for` loop over the items. Find the step where `b` drops back to 1 — that only happens when a new largest value arrives. Then think: what would the output be for `[8, 8, 3, 9]`? (`9 1`: the two 8s stop counting when 9 appears.)
:::

### Tracing an algorithm you have not met {#sec-new}

The same method works on an algorithm you have never seen, even a sorting algorithm. Here is one that is not in this course's chapter list but appears in many exam syllabuses.

::: example An unfamiliar sort {#ex-selection}
Trace this algorithm on `[29, 10, 14, 37, 13]`, showing the list at the end of each pass of the outer loop. What does it do, and how does it work?

```text
n ← LEN(items)
FOR i ← 0 TO n - 2
    smallest ← i
    FOR j ← i + 1 TO n - 1
        IF items[j] < items[smallest] THEN
            smallest ← j
        ENDIF
    ENDFOR
    temp ← items[i]
    items[i] ← items[smallest]
    items[smallest] ← temp
ENDFOR
```
::: solution
The inner loop compares items with `items[smallest]` and moves `smallest` whenever it finds a smaller item, so at the end of the inner loop `smallest` is the **position of the smallest item from position `i` onwards**. The last three lines swap that item into position `i`.

| `i` | items looked at | `smallest` ends at | swap | list after the pass |
|---|---|---|---|---|
| 0 | 29, 10, 14, 37, 13 | 1 (value 10) | positions 0 and 1 | `[10, 29, 14, 37, 13]` |
| 1 | 29, 14, 37, 13 | 4 (value 13) | positions 1 and 4 | `[10, 13, 14, 37, 29]` |
| 2 | 14, 37, 29 | 2 (value 14) | 2 with itself | `[10, 13, 14, 37, 29]` |
| 3 | 37, 29 | 4 (value 29) | positions 3 and 4 | `[10, 13, 14, 29, 37]` |

The algorithm **sorts the list** into ascending order. Each pass finds the smallest item that is not yet in place and swaps it to the front of the unsorted part. It is called **selection sort** — you may have done it with cards in Clever Algorithms as "picking the smallest". Unlike insertion sort, every pass looks at all the remaining items, so it always makes $\frac{n(n-1)}{2}$ comparisons, even on a sorted list; but it makes at most $n - 1$ swaps.

```python
items = [29, 10, 14, 37, 13]
n = len(items)
for i in range(n - 1):
    smallest = i
    for j in range(i + 1, n):
        if items[j] < items[smallest]:
            smallest = j
    items[i], items[smallest] = items[smallest], items[i]
    print(items)
```

Output:

```text
[10, 29, 14, 37, 13]
[10, 13, 14, 37, 29]
[10, 13, 14, 37, 29]
[10, 13, 14, 29, 37]
```
:::
:::

::: widget sorter
list: 29; 10; 14; 37; 13
algorithm: selection
caption: Selection sort on the list of [[#ex-selection]]. Each pass looks through the unsorted part for the smallest item and swaps it into place. Check that the list after each pass matches the table. Then switch to insertion sort and bubble sort on the same list and compare the counters: selection sort makes 10 comparisons, as many as bubble sort and more than insertion sort's 8, but only 3 swaps against their 5.
:::

::: quiz
In the trace of [[#ex-selection]], what is the value of `smallest` just after the inner loop finishes when `i` = 1?
- [ ] 1
- [ ] 2
- [x] 4
- [ ] 13
::: solution
With `i` = 1 the list is `[10, 29, 14, 37, 13]`. `smallest` starts at 1 (value 29), moves to 2 (14 < 29), stays (37 is not smaller than 14), and moves to 4 (13 < 14). It ends at **4**. The answer is a position, not a value: 13 is the value at position 4.
:::
:::

::: warning Trace what it says, not what you expect
The most common tracing mistake is to trace the algorithm you *think* you are looking at instead of the one on the page: reading `<` as `≤`, assuming a `FOR` loop stops one earlier or later than it does, or "knowing" that a sort will produce a sorted list. Another is to use a value from the wrong moment. In

```text
a ← 1
b ← 2
a ← b
b ← a
```

the last line uses the **new** value of `a`, so both end up as 2 — the broken swap of [[algorithms-1/bubble-sort]]. Work out each line from the values in the table at that moment, and write the new value down *before* going on to the next line.
:::

## Finding errors with a trace {#sec-errors}

When an algorithm gives a wrong answer, a trace shows the exact step where its behaviour first differs from what was intended. Staring at the code and hoping to spot the mistake works for short programs on a good day; a trace works every time, because it does not depend on guessing.

::: algorithm Finding an error with a trace {#alg-find-error}
1. Choose a **small input** on which the algorithm gives a wrong answer, and work out by hand what the right answer is.
2. Before tracing, write down what each variable is *supposed* to mean (for example, "`total` is the sum of the items looked at so far").
3. Trace the algorithm with [[#alg-trace]]. After each row, check the values against the meanings from step 2.
4. The **first row** where a value does not match its meaning points to the line just executed: that line, or a condition that led to it, is wrong.
5. Correct that line, then trace again on the same input — and on one or two other awkward inputs — to make sure the fix works and has not broken anything else.
:::

Step 4 is the key: the first wrong row matters, not the last. By the end of a buggy run every variable may be wrong, which tells you little; the first moment things go wrong tells you where.

::: example A sort that loses items {#ex-bad-swap}
A student's bubble sort turns `[3, 1, 2]` into `[1, 1, 2]`. Trace it to find the error.

```text
n ← LEN(items)
FOR p ← 0 TO n - 2
    FOR i ← 0 TO n - 2 - p
        IF items[i] > items[i + 1] THEN
            temp ← items[i]
            items[i] ← items[i + 1]
            items[i + 1] ← items[i]
        ENDIF
    ENDFOR
ENDFOR
```
::: solution
| `p` | `i` | compare | `temp` | `items` |
|---|---|---|---|---|
| | | | | `[3, 1, 2]` |
| 0 | 0 | 3 > 1, true | 3 | `[1, 1, 2]` after `items[0] ← items[1]` |
| | | | | `[1, 1, 2]` after `items[1] ← items[0]` |
| 0 | 1 | 1 > 2, false | | `[1, 1, 2]` |
| 1 | 0 | 1 > 1, false | | `[1, 1, 2]` |

The second row is where it goes wrong. After `items[0] ← items[1]`, position 0 holds 1, so `items[1] ← items[0]` copies that 1 back, and the 3 saved in `temp` is never used. The last line of the swap should be `items[i + 1] ← temp`. The trace makes the bug obvious because `temp` has a value that is never read — a value saved for nothing is a strong hint. In Python, the same broken sort prints `[1, 1, 2]` after both passes:

```python
items = [3, 1, 2]
n = len(items)
for p in range(n - 1):
    for i in range(n - 1 - p):
        if items[i] > items[i + 1]:
            temp = items[i]
            items[i] = items[i + 1]
            items[i + 1] = items[i]
    print(items)
```

Output:

```text
[1, 1, 2]
[1, 1, 2]
```
:::
:::

When tracing to find an error, it helps to choose the input carefully. The best test inputs are **small** (so the trace is short), have a **known answer**, and include the **awkward cases**: an empty list, one item, items that are equal, the target first, last or missing, numbers that are negative or zero. Most bugs live at these edges, as we saw with `low < high` in [[algorithms-1/binary-search]] and with `largest ← 0` in the first chapter.

::: quiz
An algorithm that should add up a list starts with `total ← items[0]` and then adds every item from position 0 to the end. For the list `[6, 8, 10]`, what total does it give?
- [ ] 18
- [ ] 24
- [x] 30
- [ ] 6
::: solution
`total` starts at 6 (the first item) and then 6, 8 and 10 are all added: $6 + 6 + 8 + 10 = 30$. The first item is counted twice. A trace shows it at once: the first row already has `total` = 6 before the loop has added anything. Either start at 0, or start the loop at position 1.
:::
:::

::: history
Programmers talk about "bugs" and "debugging" all the time. A famous page in the logbook of the Harvard Mark II computer, from 9 September 1947, has a real moth taped to it, found trapped in one of the machine's relays, with the note "First actual case of bug being found." Grace Hopper, who worked on the machine, often told the story. The joke in the note is that engineers already called faults "bugs" — Thomas Edison used the word in the 1870s — so here at last was a literal one. The bugs in this chapter are of the other kind, and the oldest method for finding them is still the best: follow the program one step at a time and compare what it does with what it should do.
:::

## Where this leads {#sec-leads}

Tracing is a skill you will use for the rest of your programming life. In [[programming-techniques/debugging-strategies]] it becomes part of a full method for finding bugs, alongside print statements, assertions and debuggers, which are programs that trace other programs for you. In [[programming-techniques/recursion]] trace tables grow a new column for each function call. And the "one sentence that stays true every time round the loop" from this chapter is the beginning of the **loop invariant**, the tool for proving algorithms correct in [[algorithms-2]].

::: summary
- A **trace table** has a column for each variable (and for conditions and output) and a row for each moment a value changes. Tracing by hand is a **dry run**.
- Trace line by line, exactly as written, using the **current** values for every calculation and writing each new value down before moving on.
- To find out what an algorithm does, trace small inputs and inputs with known answers, look for a pattern, and describe what each variable means after each iteration.
- Unfamiliar algorithms, such as selection sort, yield to the same method: trace, look for the pattern, then name it.
- To find an error, trace a small input with a known answer and find the first row where the algorithm does something different from what it should.
- Good test inputs are small, have known answers and include the awkward cases: empty, one item, equal items, first, last, missing, negative.
:::

## Exercises

::: exercise Doubling {level=1 check="64"}
Complete a trace table for this algorithm and give the output.

```text
x ← 1
count ← 0
WHILE x < 50
    x ← x * 2
    count ← count + 1
ENDWHILE
OUTPUT x
```
(Enter the output.)
::: solution
| `x` | `count` | `x < 50`? |
|---|---|---|
| 1 | 0 | true |
| 2 | 1 | true |
| 4 | 2 | true |
| 8 | 3 | true |
| 16 | 4 | true |
| 32 | 5 | true |
| 64 | 6 | false |

Output: **64**. The loop stops the first time `x` is no longer below 50; it ends at the first power of 2 that is at least 50, after 6 doublings.
:::
:::

::: exercise Digit sum {level=1 check="11"}
Trace the algorithm of [[#ex-digits]] with `n ← 506`. What is output? (Enter the output.)
::: solution
| `n` | `total` | `n > 0`? |
|---|---|---|
| 506 | 0 | true |
| 50 | 6 | true |
| 5 | 6 | true |
| 0 | 11 | false |

Output: **11** ($5 + 0 + 6$). The 0 digit adds nothing, but still takes one time round the loop.
:::
:::

::: exercise The first pass {level=1}
Trace the first pass (`i` = 0) of the selection sort in [[#ex-selection]] on `[7, 4, 9, 2, 5]`. What is `smallest` after the inner loop, and what is the list after the swap?
::: solution
`smallest` starts at 0 (value 7). `j` = 1: 4 < 7, so `smallest` ← 1. `j` = 2: 9 < 4? No. `j` = 3: 2 < 4, so `smallest` ← 3. `j` = 4: 5 < 2? No. After the inner loop `smallest` = **3**. Swapping positions 0 and 3 gives `[2, 4, 9, 7, 5]`: the smallest item is now first.
:::
:::

::: exercise What does it do? {level=2}
Trace this algorithm with `word ← "stressed"` and say what it does in general.

```text
result ← ""
FOR i ← 0 TO LEN(word) - 1
    result ← word[i] + result
ENDFOR
OUTPUT result
```
::: solution
Each letter is put **in front of** what has been built so far.

| `i` | `word[i]` | `result` |
|---|---|---|
| 0 | s | s |
| 1 | t | ts |
| 2 | r | rts |
| 3 | e | erts |
| 4 | s | serts |
| 5 | s | sserts |
| 6 | e | esserts |
| 7 | d | desserts |

Output: `desserts`. The algorithm **reverses a string**. Changing the assignment to `result ← result + word[i]` would just copy the word.
:::
:::

::: exercise Swapping ends {level=2}
Trace this algorithm on `[1, 2, 3, 4, 5]`, showing the list after each time round the loop. What does it do?

```text
n ← LEN(items)
FOR i ← 0 TO n DIV 2 - 1
    temp ← items[i]
    items[i] ← items[n - 1 - i]
    items[n - 1 - i] ← temp
ENDFOR
```
::: solution
`n` = 5, so `n DIV 2 - 1` = 1 and the loop runs for `i` = 0 and 1.

| `i` | positions swapped | list afterwards |
|---|---|---|
| 0 | 0 and 4 | `[5, 2, 3, 4, 1]` |
| 1 | 1 and 3 | `[5, 4, 3, 2, 1]` |

It **reverses the list in place**, by swapping the first and last items, then the second and second-to-last, and so on towards the middle. The middle item (3) stays where it is. The loop must stop halfway: if it ran to the end, the second half of the swaps would put everything back again.
:::
:::

::: exercise The average is wrong {level=2}
This algorithm should output the mean of the scores, but for `[6, 8, 10]` it outputs 10. Trace it, find the error and correct it.

```text
total ← scores[0]
FOR i ← 0 TO LEN(scores) - 1
    total ← total + scores[i]
ENDFOR
OUTPUT total / LEN(scores)
```
::: solution
| `i` | `scores[i]` | `total` |
|---|---|---|
| | | 6 |
| 0 | 6 | 12 |
| 1 | 8 | 20 |
| 2 | 10 | 30 |

Output: $30 / 3 = 10$, but the mean of 6, 8 and 10 is 8. The trace shows the problem in the first row: `total` starts at 6 before anything has been added, and then the loop adds the first score again. Correct it with `total ← 0` (or keep `total ← scores[0]` and start the loop at 1). Then `total` ends at 24 and the output is 8.
:::
:::

::: exercise Halving and doubling {level=3 check="234"}
Trace this algorithm with `a ← 13` and `b ← 18`. What does it output, and what does it calculate in general?

```text
total ← 0
WHILE a > 0
    IF a MOD 2 = 1 THEN
        total ← total + b
    ENDIF
    a ← a DIV 2
    b ← b * 2
ENDWHILE
OUTPUT total
```
(Enter the output.)
::: solution
| `a` | `a MOD 2 = 1`? | `total` | new `a` | new `b` |
|---|---|---|---|---|
| 13 | true | 18 | 6 | 36 |
| 6 | false | 18 | 3 | 72 |
| 3 | true | 90 | 1 | 144 |
| 1 | true | 234 | 0 | 288 |

Output: **234**, and $13 \times 18 = 234$. The algorithm **multiplies** `a` by `b` using only halving, doubling and adding. It works because halving `a` reads off its binary digits ($13 = 1101_2 = 8 + 4 + 1$), and the doubled values of `b` are $18 \times 1$, $18 \times 2$, $18 \times 4$, $18 \times 8$: the algorithm adds the ones that match a 1 digit, $18 + 72 + 144 = 18 \times (1 + 4 + 8)$. This method is old enough to be known as "Russian peasant" or "Egyptian" multiplication, and it is close to how computers multiply in binary.
:::
:::

::: exercise The second largest {level=3}
This algorithm should output the second largest item of a list of different numbers.

```text
first ← items[0]
second ← items[0]
FOR i ← 1 TO LEN(items) - 1
    IF items[i] > first THEN
        second ← first
        first ← items[i]
    ENDIF
ENDFOR
OUTPUT second
```

1. Trace it on `[5, 9, 7]` and on `[9, 5, 7]`. Which answer is wrong?
2. Explain the two errors and write a corrected version.
::: solution
1. On `[5, 9, 7]`: `first` = `second` = 5; 9 > 5, so `second` ← 5, `first` ← 9; 7 > 9 is false. Output **5** — but the second largest is 7. On `[9, 5, 7]`: `first` = `second` = 9; 5 and 7 are not bigger than 9, so nothing changes. Output **9** — the largest, not the second largest. **Both answers are wrong**, for different reasons.
2. The first error is that `second` is updated only when a new largest item arrives; an item that is smaller than `first` but bigger than `second` (like 7) is ignored. It needs an `ELSE IF items[i] > second THEN second ← items[i]`. The second error is the start: both variables begin as the same item, so if the first item is the largest, `second` is never set to anything else. Start them from the first two items, in the right order:

```text
IF items[0] > items[1] THEN
    first ← items[0]
    second ← items[1]
ELSE
    first ← items[1]
    second ← items[0]
ENDIF
FOR i ← 2 TO LEN(items) - 1
    IF items[i] > first THEN
        second ← first
        first ← items[i]
    ELSE IF items[i] > second THEN
        second ← items[i]
    ENDIF
ENDFOR
OUTPUT second
```

Now `[5, 9, 7]`, `[9, 5, 7]` both give 7, and `[4, 8, 6, 10]` gives 8. Each test was chosen to put the largest item in a different place — first, middle, last — which is exactly the kind of awkward-case testing that finds bugs like these.
:::
:::

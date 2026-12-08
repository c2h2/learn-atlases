Your program is supposed to work out a gymnast's score: the judges' marks are averaged after throwing away the highest and the lowest. You try it on five marks and it prints $73.3$. The right answer is $60$. You look at the code. It looks fine. You change `range(1, len(marks) - 1)` to `range(0, len(marks) - 1)`, just to see. Now it prints something else, still wrong. You change it back, add a `- 1` somewhere else, and twenty minutes later you have a program that is wrong in three new ways and no idea which change did what.

Everyone who programs has spent an evening like that. Bugs are not a sign that you are bad at programming; they are a normal part of it, and professional programmers spend a large share of their time finding them. What distinguishes experienced programmers is not that they make fewer mistakes but that they find them **systematically**: they treat a bug as a puzzle with evidence, form a precise guess about the cause, and test that guess, instead of changing things at random and hoping. This chapter sets out that method and the tools that support it: tracebacks, trace tables, well-placed prints, assertions, halving the search and the debugger.

## A method for finding bugs {#sec-method}

::: definition Bug, failure and fault {#def-bug}
A **failure** is what you observe: the program crashes, prints a wrong answer or never finishes. A **fault** (or **bug**) is the mistake in the code that causes it. **Debugging** is the process of getting from the failure to the fault and removing it.
:::

The distinction matters because the failure and the fault are often far apart: a wrong value computed on line 12 may not cause any visible trouble until line 80, where it is divided by, printed or used as an index. Debugging is detective work: following the evidence backwards from where the failure appears to where the fault lies.

::: algorithm Systematic debugging {#alg-debugging}
```text
1. REPRODUCE   Find a small input that makes the failure happen every time. Write it down.
2. OBSERVE     Read the error message and traceback, or compare the actual output with
               the expected output. Note exactly what is wrong.
3. HYPOTHESISE Make a precise guess: "the fault is in X, because Y".
4. TEST        Gather evidence for or against the guess: a trace table, a print, an
               assertion, the debugger, or a smaller input. Change nothing else yet.
5. If the evidence refutes the guess, go back to step 3 with what you have learnt.
6. FIX         Make one change that removes the fault.
7. CHECK       Rerun the failing input, then all the earlier tests, to check that the
               fix worked and broke nothing else. Keep the failing input as a new test.
```
:::

The most important rule is hidden in step 4: **change one thing at a time, and only once you know why**. A change made without a reason is not a fix; even if the symptom disappears, you do not know whether the fault is gone or merely hidden.

::: example A wrong answer, step by step {#ex-gymnast}
Debug the gymnastics program from the introduction.

```python
def average_without_extremes(marks):
    """Return the mean of marks after removing one highest and one lowest mark."""
    total = 0
    for i in range(1, len(marks) - 1):
        total = total + marks[i]
    return total / (len(marks) - 2)

print(average_without_extremes([40, 90, 70, 60, 50]))
```
::: solution
**Reproduce and observe.** Output:

```text
73.33333333333333
```

Expected: remove $90$ and $40$, leaving $70, 60, 50$, mean $60$.

**Hypothesise.** $73.3$ is $220 / 3$, and $90 + 70 + 60 = 220$. So the three marks being averaged are $90$, $70$, $60$ — the marks in *positions* $1$, $2$, $3$. Guess: the loop removes the first and last marks in the *list*, not the highest and lowest.

**Test.** A trace table of the loop confirms it: `i` takes the values $1, 2, 3$, and `marks[i]` is $90, 70, 60$. And a second test where the extremes happen to be at the ends, `[40, 60, 70, 50, 90]`, gives the right answer $60.0$ — which explains why the program "worked" when it was first tried.

**Fix.** The loop is only right if the list is sorted first:

```python
def average_without_extremes(marks):
    """Return the mean of marks after removing one highest and one lowest mark."""
    ordered = sorted(marks)
    total = 0
    for i in range(1, len(ordered) - 1):
        total = total + ordered[i]
    return total / (len(ordered) - 2)

print(average_without_extremes([40, 90, 70, 60, 50]))
print(average_without_extremes([40, 60, 70, 50, 90]))
```

Output:

```text
60.0
60.0
```

**Check.** Both inputs now give $60$; we keep `[40, 90, 70, 60, 50]` as a test, since it is the one that exposed the bug. (The function still needs at least three marks — a precondition for its docstring.)
:::
:::

## Reading error messages {#sec-tracebacks}

When the failure is a crash, Python gives you a gift: a traceback naming the exception, its message and the chain of calls that led there ([[programming-techniques/error-handling#ex-traceback]]). Read it from the **bottom**: the last line says *what* went wrong; the line above says *where*; the lines above that say *how the program got there*. If the bottom frames are inside a library (a file you did not write), move up to the last frame in *your* code: that is almost always where the fault is.

The message itself usually points at the cause. These are the most common, with the faults that most often produce them:

| message | usual fault |
|---|---|
| `NameError: name 'totl' is not defined` | a misspelt name, or a variable used before it is assigned or outside its function |
| `TypeError: can only concatenate str (not "int") to str` | joining text and a number: use `str(n)` or an f-string |
| `TypeError: 'NoneType' object is not subscriptable` | a function that prints instead of returning, or a method like `.sort()` that returns `None` |
| `IndexError: list index out of range` | an off-by-one error: a loop to `len(xs)` instead of `len(xs) - 1`, or an empty list |
| `KeyError: 'Year 12'` | a key that was never added, or spelt or capitalised differently |
| `ValueError: invalid literal for int()` | unexpected input: a blank line, a space, a decimal point |
| `IndentationError` / `SyntaxError` | a missing colon or bracket, or mixed indentation; the real mistake is often on the line *before* the one reported |
| `RecursionError: maximum recursion depth exceeded` | a recursive function whose base case is missing or never reached |

::: example A KeyError {#ex-keyerror}
This program counts how many students are in each form. Read the error and find the fault.

```python
forms = ["10A", "10B", "10A", "10C", "10B", "10A"]
counts = {}
for f in forms:
    counts[f] = counts[f] + 1
print(counts)
```
::: solution
Output:

```text
Traceback (most recent call last):
  ...
    counts[f] = counts[f] + 1
KeyError: '10A'
```

The failing line reads `counts[f]` to add one to it, but the first time a form is met it is not in the dictionary yet, so there is nothing to read. The fault is a missing *first case*, not a wrong key. Fix:

```python
forms = ["10A", "10B", "10A", "10C", "10B", "10A"]
counts = {}
for f in forms:
    if f not in counts:
        counts[f] = 0
    counts[f] = counts[f] + 1
print(counts)
```

Output:

```text
{'10A': 3, '10B': 2, '10C': 1}
```

(`counts[f] = counts.get(f, 0) + 1` does the same in one line.)
:::
:::

## Logic errors and trace tables {#sec-trace}

A logic error gives no message: the program runs and gives a wrong answer, or a right answer only for some inputs. Here the main tool is to work out what the program *actually* does, line by line, and compare it with what it *should* do. A **trace table** has a column for each variable (and one for output) and a row for each step; filling it in by hand makes you read every line as the computer does rather than as you meant it.

::: example A vowel counter {#ex-vowels}
`count_vowels("banana")` correctly returns $3$, but a user reports that `count_vowels("apple")` returns $1$. Find the fault with a trace table.

```python
def count_vowels(text):
    count = 0
    for i in range(1, len(text)):
        if text[i] in "aeiou":
            count = count + 1
    return count

print(count_vowels("banana"), count_vowels("apple"), count_vowels("orange"))
```
::: solution
Output:

```text
3 1 2
```

The expected answers are $3$, $2$ and $3$. Trace `"apple"`:

| `i` | `text[i]` | vowel? | `count` |
|---|---|---|---|
| | | | 0 |
| 1 | `p` | no | 0 |
| 2 | `p` | no | 0 |
| 3 | `l` | no | 0 |
| 4 | `e` | yes | 1 |

The first letter, `a` at index $0$, is never looked at: `range(1, len(text))` starts at $1$. Words beginning with a consonant, like `"banana"`, hide the bug, which is why the first test passed. Fix: `range(len(text))` — or, better, loop over the letters directly with `for ch in text:`, which cannot be off by one.
:::
:::

The tracer does the bookkeeping for you. Step through it and watch the trace table being built.

::: widget tracer
code: text = "apple" | count = 0 | for i in range(1, len(text)): |     if text[i] in "aeiou": |         count = count + 1 | print(count)
vars: i; count
caption: The buggy loop on "apple". The first value of `i` is 1, so the "a" at index 0 is skipped and the answer is 1 instead of 2. Imagine changing the range to `range(len(text))` and predict the new trace table before you check it in your editor.
:::

::: warning The off-by-one error
Errors where a loop runs one time too many or too few, or an index is one too high or too low, are so common that they have their own name. In Python, remember that `range(a, b)` includes `a` but **stops before** `b`, that the last index of a list `xs` is `len(xs) - 1`, and that `xs[1:]` drops the *first* item. When you write a loop with indices, check the first and the last time round by hand: what is `i`, and is that the item you want? Better still, loop over the items themselves (`for x in xs`) when you do not need the index.
:::

A loop that never stops is a logic error too. The program does not crash; it just goes on for ever (stop it with **Ctrl+C**, which raises `KeyboardInterrupt` and shows a traceback of where it was). The question to ask is: *which variable should eventually make the condition false, and does it?*

::: widget tracer
code: n = 10 | steps = 0 | while n != 0: |     n = n - 3 |     steps = steps + 1 | print(steps)
vars: n; steps
maxsteps: 40
caption: This loop is meant to count down to zero in threes. Run it: `n` goes 10, 7, 4, 1, −2, … and jumps over 0, so `n != 0` stays true for ever; the tracer stops it after 40 steps. The fix is a condition that cannot be stepped over, `while n > 0:` — the same lesson as the base case in [[programming-techniques/recursion#sec-call-stack]].
:::

## Making the program tell you: prints and assertions {#sec-prints}

For a longer program a full trace table is too much work. Instead, ask the program to report on itself at chosen points. A **debugging print** shows the value of a variable at a moment you choose:

```python
print("DEBUG after loop: total =", total, "count =", count)
```

Three habits make debugging prints far more useful. Label every print, so you know which line produced it. Print `repr(x)` — or use the f-string form `f"{x=}"`, which prints the name and the `repr` of the value — so that a string `'7'` is distinguished from a number `7` and trailing spaces and newlines become visible. And remove the prints (or turn them into proper logging) once the bug is fixed.

```python
name = "Ben \n"
mark = "7"
print(name, mark)
print(f"{name=} {mark=}")
```

Output:

```text
Ben 
 7
name='Ben \n' mark='7'
```

The first line hides both problems; the second shows at once that `name` has a space and a newline at the end and that `mark` is a string.

A debugging print shows you a value and leaves it to you to judge it. An **assertion** states what the value *should* be, and stops the program the moment it is not.

::: definition Assertion {#def-assert}
The statement `assert condition, message` checks that `condition` is true. If it is, nothing happens. If it is false, Python raises `AssertionError` with the message. An assertion documents an assumption the programmer believes is always true at that point — a precondition, a postcondition, or a fact that holds every time round a loop — and checks it while the program runs.
:::

```python
def mean(numbers):
    assert len(numbers) > 0, "mean() needs at least one number"
    return sum(numbers) / len(numbers)

print(mean([3, 4, 8]))
print(mean([]))
```

Output:

```text
5.0
Traceback (most recent call last):
  ...
AssertionError: mean() needs at least one number
```

Assertions catch faults **close to where they happen**. Without the assertion, the empty list would cause a `ZeroDivisionError` — or, in a function that did not divide, a wrong value that might travel through the program and cause a failure far away. Asserting your assumptions turns a long hunt into a short one.

::: warning Assertions are for bugs, not for bad input
Assertions check things that can only be false if *the program* is wrong. They are not the way to validate user input or file contents, which can be wrong without any bug: use `if` and `raise` for those ([[programming-techniques/error-handling#sec-raise]]). One reason is that Python can be run with assertions switched off (`python3 -O`), and then every `assert` is skipped. The other is the message: a user who types `-5` should see "Please type a positive number", not an `AssertionError`.
:::

::: quiz
A function should only ever receive a sorted list from the rest of your program. Which is the best way to check this while debugging?
- [ ] `if xs != sorted(xs): print("oops")`
- [x] `assert xs == sorted(xs), "expected a sorted list"`
- [ ] `try: ... except: pass`
- [ ] Ask the user whether the list is sorted.
::: solution
An unsorted list here can only mean a bug elsewhere in the program, which is exactly what an assertion is for: it stops at once with a clear message. A print is easy to miss and lets the program carry on with bad data; a bare `except` hides errors; and the user has nothing to do with it.
:::
:::

## Narrowing the search by halving {#sec-halving}

When a program is long and the failure appears only at the end, the question is *where* the fault is. Checking every line is slow. Instead, use the idea of binary search ([[algorithms-1]]): check the state of the program **halfway**. If it is already wrong there, the fault is in the first half; if it is still right, it is in the second half. Each check halves the region left to search.

::: algorithm Finding a fault by halving {#alg-halving}
```text
Region ← the whole program (from a point known to be right to the point where it is wrong)
WHILE the region is more than a few lines
    Choose a point in the middle of the region
    Print or assert the values there and compare them with what they should be
    IF they are already wrong THEN
        Region ← the first half
    ELSE
        Region ← the second half
    ENDIF
ENDWHILE
Read the remaining lines carefully: the fault is among them.
```
:::

With $n$ lines in the region, at most about $\log_2 n$ checks are needed: $6$ for a $64$-line region, $10$ for $1000$ lines. The same idea works on *input*: if a 500-line data file makes a program fail, try the first 250 lines, then the half of those that still fails, until you have the smallest input that shows the bug. And on *history*: if the program worked last week and fails today, test a version from halfway between; version control systems have a command (`git bisect`) that organises exactly this search ([[software-projects/version-control]]).

::: example Halving a pipeline {#ex-pipeline}
A program tidies a list of names: strip spaces, make lower case, remove repeats, capitalise, sort alphabetically. The output is in the wrong order. Use halving to find the faulty step.

```python
raw = ["  asha ", "Ben", "chen", "BEN ", "dara", "asha"]

step1 = [name.strip() for name in raw]
step2 = [name.lower() for name in step1]
step3 = []
for name in step2:
    if name not in step3:
        step3.append(name)
step4 = [name.title() for name in step3]
step5 = sorted(step4, reverse=True)
print(step5)
print("after step 3:", step3)
```
::: solution
Output:

```text
['Dara', 'Chen', 'Ben', 'Asha']
after step 3: ['asha', 'ben', 'chen', 'dara']
```

The final list has the right names in reverse order. There are five steps; we check in the middle, after step 3 (the second print line). There the list is correct: four distinct lower-case names. So the fault is in steps 4–5. Halving again, step 4 only changes capitals, which are right in the output; so the fault is in step 5, where `reverse=True` should not be. Two checks have located it, without reading every line in detail. (Here we could have spotted it by eye — but the same two checks work on a 500-line program.)
:::
:::

## The debugger, and explaining to a duck {#sec-debugger}

A **debugger** is a tool that runs your program under your control. Every Python editor used in schools — IDLE, Thonny, VS Code and others — has one (as of 2026). The main ideas are the same everywhere:

- a **breakpoint** marks a line; the program runs normally until it reaches that line, then pauses;
- while paused you can see the value of every variable (a live trace table) and the call stack;
- **step over** runs the current line and pauses at the next one; **step into** goes inside a function being called on the current line; **continue** runs on to the next breakpoint.

You can also start Python's built-in debugger, `pdb`, by writing `breakpoint()` on a line of your program; at the `(Pdb)` prompt, `p total` prints a variable, `n` steps over, `s` steps into and `c` continues. A debugger is the most powerful way to watch a program, but it does not replace thinking: set a breakpoint because you have a hypothesis to test, not in the hope of noticing something.

Finally, a technique with no tools at all. Explain the code, line by line and out loud, to someone else — or, if nobody is around, to a rubber duck on your desk. Saying "and then this loop goes from one to the length of the text, so it looks at …" forces you to state what each line actually does, and very often you hear the bug as you say it. Programmers call this **rubber duck debugging**, and it works far more often than it has any right to.

::: example Aliasing: two names, one list {#ex-alias}
A program keeps the original order of a list and a sorted copy, but after sorting, the "original" has changed too. Find out why.

```python
original = [3, 1, 2]
ordered = original
ordered.sort()
ordered.append(9)
print(original)
```
::: solution
Output:

```text
[1, 2, 3, 9]
```

**Hypothesis:** `ordered = original` does not copy the list; it makes `ordered` a second name for the *same* list ([[python-2/lists-in-depth]]). **Test:** `print(ordered is original)` prints `True`, confirming it. Every change through one name is visible through the other. **Fix:** make a real copy — `ordered = sorted(original)` (a new sorted list) or `ordered = list(original)` and then sort that. The bug is invisible in the line where it happens, which is why checking the hypothesis with `is` (or the debugger, which shows both names pointing to one object) helps.
:::
:::

::: history
On 9 September 1947 the operators of the Harvard Mark II, an electromechanical computer, traced a fault to a moth trapped in one of its relays. They taped the moth into the logbook with the note "First actual case of bug being found". The joke was that *bug* was already an engineers' word for a fault — Thomas Edison used it in the 1870s — and the logbook, now in the Smithsonian's National Museum of American History, became the most famous story about debugging; Grace Hopper, who worked on the Mark II team, told it often. Two years later, at Cambridge, Maurice Wilkes was writing one of the first programs for the EDSAC computer and later recalled realising that a large part of the rest of his life would be spent finding errors in his own programs. Programmers since then have learnt the same lesson, and every tool in this chapter is a way of making that time shorter.
:::

## Where this leads

The best bugs are the ones you catch before anyone runs the program. The next chapter, [[programming-techniques/testing-and-validation]], turns the failing inputs you collect while debugging into automatic tests, and [[programming-techniques/code-quality]] shows how clear names and small functions make bugs both rarer and easier to find. In a coursework project you will be asked to show evidence of testing and debugging as you develop ([[software-projects/testing-strategy]]), and the halving idea returns in [[software-projects/version-control]].

::: summary
- A **failure** is the symptom; a **fault** is its cause in the code. Debug by following evidence from one to the other, not by changing things at random.
- Method: reproduce, observe, hypothesise, test, fix **one** thing, check — and keep the failing input as a test.
- Read a traceback from the bottom: what went wrong, where, and how the program got there. Common messages point to common faults.
- For logic errors, compare what the code does with what it should do: **trace tables**, labelled prints with `repr` or `f"{x=}"`, and the debugger.
- **Assertions** state assumptions and stop the program as soon as one is false — for catching bugs, not for validating input.
- **Halving** finds a fault in about $\log_2 n$ checks, whether you halve the code, the input or the history.
- Watch for off-by-one errors, loops that never end, and two names for one list. Explaining code aloud often reveals the bug.
:::

## Exercises

::: exercise Read the traceback {level=1}
For this traceback, say what went wrong, on which line of which function, and which call led there.

```text
Traceback (most recent call last):
  File "shop.py", line 14, in <module>
    print(receipt(basket))
  File "shop.py", line 9, in receipt
    total = total + price_of(item)
  File "shop.py", line 3, in price_of
    return prices[item]
KeyError: 'banana'
```
::: solution
**What:** `KeyError: 'banana'` — the dictionary `prices` has no entry for `'banana'`. **Where:** line 3, in `price_of`, at `return prices[item]`. **How:** the main program (line 14) called `receipt(basket)`, which at line 9 called `price_of` with `item` equal to `'banana'`. The fault is probably that the basket contains an item missing from the price list, or spelt differently (for example `'Banana'`); the fix might be in the data, or `price_of` might need to raise a clearer error.
:::
:::

::: exercise Match the message {level=1}
Which error message would each fault most likely produce? (a) `for i in range(len(xs) + 1): print(xs[i])` (b) `print("Total: " + total)` where `total` is $12$ (c) `result = sorted_list.sort()` followed by `result[0]` (d) `int(input())` when the user just presses Enter.
::: solution
(a) `IndexError: list index out of range` on the last pass, when `i` equals `len(xs)`. (b) `TypeError: can only concatenate str (not "int") to str`. (c) `TypeError: 'NoneType' object is not subscriptable`, because `.sort()` returns `None`. (d) `ValueError: invalid literal for int() with base 10: ''`.
:::
:::

::: exercise Trace to find it {level=1 check="2"}
This function should count the marks that are a pass (40 or more). Trace it for `[40, 39, 65, 40, 90]`, say what it returns, and fix it. (Enter what the buggy function returns.)

```python
def count_passes(marks):
    count = 0
    for m in marks:
        if m > 40:
            count = count + 1
    return count
```
::: solution
| `m` | `m > 40`? | `count` |
|---|---|---|
| 40 | no | 0 |
| 39 | no | 0 |
| 65 | yes | 1 |
| 40 | no | 1 |
| 90 | yes | 2 |

It returns $2$, but four of the marks — $40$, $65$, $40$ and $90$ — are passes. The fault is `>` where the specification says "40 or more", which is `>=`; with that change the function returns $4$. Boundary values like exactly $40$ are where such faults hide ([[programming-techniques/testing-and-validation]]).
:::
:::

::: exercise Last three {level=2}
This function should return the sum of the last `k` items of a list, but `last_sum([5, 1, 4, 2, 8], 3)` returns $6$ instead of $14$. Find the fault with a trace table and fix it.

```python
def last_sum(xs, k):
    total = 0
    for i in range(len(xs) - k, len(xs) - 1):
        total = total + xs[i]
    return total
```
::: solution
With `len(xs)` $= 5$ and `k` $= 3$, the range is `range(2, 4)`, so `i` takes the values $2$ and $3$:

| `i` | `xs[i]` | `total` |
|---|---|---|
| 2 | 4 | 4 |
| 3 | 2 | 6 |

The last item, index $4$, is never added, because `range` already stops *before* its end value: the `- 1` is an off-by-one error. Fix: `range(len(xs) - k, len(xs))`, which gives $4 + 2 + 8 = 14$. Simpler still: `return sum(xs[-k:])`, though note that `xs[-0:]` is the whole list, so `k = 0` needs care.
:::
:::

::: exercise Removing while looping {level=2}
This program should remove the even numbers from a list. Predict its output, explain it, and fix it.

```python
xs = [2, 4, 6, 1, 8]
for x in xs:
    if x % 2 == 0:
        xs.remove(x)
print(xs)
```
::: solution
Output:

```text
[4, 1]
```

The `for` loop walks through the list by position while `remove` shifts the later items left. After removing $2$ (position 0), $4$ moves into position 0, but the loop moves on to position 1, which now holds $6$; so $4$ is skipped. $6$ is removed, $1$ moves to position 1, and the loop goes on to position 2, which now holds $8$, and removes it. The loop ends with $4$ never examined. **Rule:** never add to or remove from a list while looping over it. Fix: build a new list, `xs = [x for x in xs if x % 2 != 0]`, giving `[1]`.
:::
:::

::: exercise Add assertions {level=2}
Add assertions to this function that check (a) its precondition, that `low <= high`, and (b) a postcondition, that the result lies between `low` and `high`. Then show that a call with `low` and `high` swapped is caught.

```python
def clamp(x, low, high):
    """Return x, moved into the range low..high if it is outside it."""
    if x < low:
        return low
    if x > high:
        return high
    return x
```
::: solution
```python
def clamp(x, low, high):
    """Return x, moved into the range low..high if it is outside it."""
    assert low <= high, "clamp: low must not be greater than high"
    if x < low:
        result = low
    elif x > high:
        result = high
    else:
        result = x
    assert low <= result <= high
    return result

print(clamp(15, 0, 10), clamp(-3, 0, 10), clamp(4, 0, 10))
print(clamp(5, 10, 0))
```

Output:

```text
10 0 4
Traceback (most recent call last):
  ...
AssertionError: clamp: low must not be greater than high
```

To check the postcondition the function has to have a single exit, so the three `return`s became one, with the result in a variable. Without the first assertion, `clamp(5, 10, 0)` would quietly return $10$ — a wrong answer caused by a bug in the caller, which would be found much later.
:::
:::

::: exercise A loop that never ends {level=2}
This program should print how many times $1000$ can be halved (with `//`) before reaching $1$, but it never finishes. Find the fault and fix it.

```python
n = 1000
halvings = 0
while n != 1:
    n // 2
    halvings = halvings + 1
print(halvings)
```
::: solution
Which variable should make `n != 1` false? `n`. Does it change? No: the line `n // 2` *computes* half of `n` and throws the result away. It is not an error to write an expression on its own line, so Python says nothing. Fix: `n = n // 2`. Then $n$ goes $1000, 500, 250, 125, 62, 31, 15, 7, 3, 1$ and the program prints `9`. A debugger or a print of `n` inside the loop would show at once that `n` stays at $1000$.
:::
:::

::: exercise How many checks? {level=3 check="6"}
A program of $64$ lines works at line 0 and is wrong at line 64. You find the faulty line by halving, each check telling you whether the program's state is right or wrong after a given line. What is the largest number of checks you could need? How many for $1000$ lines? Write a function that simulates the search for a given faulty line and counts the checks. (Enter the number for 64 lines.)
::: solution
Each check halves the region: $64 \to 32 \to 16 \to 8 \to 4 \to 2 \to 1$, so **6** checks always suffice, since $2^6 = 64$. For $1000$ lines, $2^{10} = 1024 \ge 1000$, so at most $10$.

```python
def find_fault(n_lines, faulty_line):
    """Halve 1..n_lines to find faulty_line; return (line found, checks)."""
    lo, hi, checks = 1, n_lines, 0
    while lo < hi:
        mid = (lo + hi) // 2
        checks = checks + 1
        if mid >= faulty_line:     # state after line mid is already wrong
            hi = mid
        else:
            lo = mid + 1
    return lo, checks

print(find_fault(64, 1), find_fault(64, 17), find_fault(64, 64))
print(find_fault(1000, 377))
```

Output:

```text
(1, 6) (17, 6) (64, 6)
(377, 10)
```

The invariant of the loop is "the faulty line is between `lo` and `hi`": true at the start, and kept by each check. It ends when `lo == hi`, so the line is found.
:::
:::

::: exercise A full investigation {level=3}
This function should return the second largest *distinct* value in a list (so `second_largest([4, 9, 9, 2])` is $4$). Test it on at least four well-chosen inputs, find every fault, and fix them. Show your hypotheses.

```python
def second_largest(xs):
    largest = xs[0]
    second = xs[0]
    for x in xs:
        if x > largest:
            second = largest
            largest = x
    return second
```
::: solution
Tests and results from the buggy version:

```python
for xs in [[1, 5, 3], [4, 9, 9, 2], [9, 4, 2], [3, 1, 2]]:
    print(xs, second_largest(xs))
```

Output:

```text
[1, 5, 3] 1
[4, 9, 9, 2] 4
[9, 4, 2] 9
[3, 1, 2] 3
```

Expected: $3$, $4$, $4$, $2$. Only one is right. **Hypothesis 1:** `second` only changes when a new largest appears, so a value between `second` and `largest` (like $3$ in `[1, 5, 3]`) is never recorded. **Hypothesis 2:** starting both at `xs[0]` means that if the first item is the largest (`[9, 4, 2]`), `second` stays equal to it. Both are confirmed by tracing. Fix: start `second` as "nothing yet", update it in both situations, and ignore values equal to the largest.

```python
def second_largest(xs):
    """Return the second largest distinct value; None if there is none."""
    largest = None
    second = None
    for x in xs:
        if largest is None or x > largest:
            second = largest
            largest = x
        elif x != largest and (second is None or x > second):
            second = x
    return second

for xs in [[1, 5, 3], [4, 9, 9, 2], [9, 4, 2], [3, 1, 2], [7, 7]]:
    print(xs, second_largest(xs))
```

Output:

```text
[1, 5, 3] 3
[4, 9, 9, 2] 4
[9, 4, 2] 4
[3, 1, 2] 2
[7, 7] None
```

The tests were chosen to put the largest value first, middle and last, and to include a repeated largest value and a list with no second value. One test would not have found both faults.
:::
:::

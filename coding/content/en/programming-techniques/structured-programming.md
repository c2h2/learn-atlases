Imagine you have been handed a program that a friend wrote for the school sports day. It is one file of 300 lines with no functions. Near the top, a variable called `x` holds the number of runners; further down `x` is reused for the winning time; somewhere in the middle a flag called `done2` is set to `True` in three different places, and a loop ends with a comment that says `# don't touch this`. The program works, most of the time. Now the PE department asks for one small change: show each runner's time in minutes and seconds instead of seconds. Where would you even start?

Every programmer meets a program like this, and most of us have written one. The problem is not that the code is wrong; it is that nobody can hold it in their head. **Structured programming** is the set of habits that stops a program from turning into a tangle: build every part from only three kinds of control structure, and build the whole program from small functions, each with one job and a clear interface. In this chapter we see why three structures are enough, how to design a program from the top down, and what it means for a function to have a good interface. Every later chapter of this course assumes programs written this way.

## Sequence, selection and iteration {#sec-three}

Look at any program you have written and you will find only three ways in which control passes from one instruction to the next.

::: definition The three control structures {#def-structures}
- **Sequence**: instructions are carried out one after another, in the order they are written.
- **Selection**: a condition is tested and one of two or more blocks is carried out depending on the result (`if`, `elif`, `else`; `match` in recent Python).
- **Iteration**: a block is carried out repeatedly, either a fixed number of times or once for each item of a collection (a **count-controlled** loop, `for`) or while a condition stays true (a **condition-controlled** loop, `while`).

A program is **structured** if its control flow is built only by combining these three, one inside another, so that every block has **one entry** (control arrives at the top) and **one exit** (control leaves at the bottom).
:::

The words *one entry, one exit* are the important part. A block that obeys them can be understood on its own: you only need to know what is true when control arrives at the top, and you can then work out what is true when it leaves at the bottom. A whole loop can be read as a single step ("this loop adds up the positive numbers"), an `if` statement as another, and the program as a short sequence of such steps. This is what lets you reason about a large program a few lines at a time.

::: example Finding the structures {#ex-find-structures}
Name the control structure on each numbered line of this program, and say what it prints.

```python
marks = [72, 38, 55, 91, 47]       # 1
passed = 0                          # 2
for m in marks:                     # 3
    if m >= 50:                     # 4
        passed = passed + 1         # 5
print(passed, "of", len(marks))     # 6
```
::: solution
Lines 1, 2 and 6 run in **sequence**: once each, top to bottom. Line 3 starts an **iteration** (a count-controlled `for` loop, once per mark), and line 4 is a **selection** inside it, which decides whether line 5 runs. The `if` statement (lines 4–5) is nested inside the loop, and the loop (lines 3–5) sits in the sequence between line 2 and line 6, so the whole program is the three structures fitted inside one another.

The marks of at least $50$ are $72$, $55$ and $91$, so it prints:

```text
3 of 5
```
:::
:::

Step through the same program in the tracer. Watch how the highlighted line moves: straight down in the sequence, back to the top of the loop after each mark, and past line 5 whenever the condition is false. Control never jumps anywhere else.

::: widget tracer
code: marks = [72, 38, 55, 91, 47] | passed = 0 | for m in marks: |     if m >= 50: |         passed = passed + 1 | print(passed, "of", len(marks))
vars: m; passed
caption: Step through and watch the highlighted line. In the sequence it moves down; at the end of the loop body it goes back to the `for` line; when `m >= 50` is false it skips the indented line. The trace table records a new value of `passed` only for the marks 72, 55 and 91.
:::

## Why three structures are enough {#sec-enough}

Early programming languages offered a fourth way to move control: the **jump**, written `GOTO 120` in BASIC or `JMP` in assembly language, which sends control to any labelled line of the program. Jumps are what a processor really does ([[computer-architecture]]), and they can express anything. But a program full of jumps can only be understood by following every path through it, because any line might be reached from anywhere. Programmers called the result *spaghetti code*.

A remarkable fact is that we never *need* the jump.

::: theorem The structured program theorem {#thm-structured}
Every algorithm that can be drawn as a flowchart, however tangled its arrows, can be rewritten as an equivalent program that uses only sequence, selection and iteration, together with at most one extra variable.
:::

::: proof
Give each box of the flowchart a label, and add a variable `box` holding the label of the box that is about to run. The whole flowchart becomes one `while` loop that runs until `box` holds a special label meaning "stop". Inside the loop, a selection chooses the code for the current box; that code does the box's work and then sets `box` to the label of the next box, choosing between two labels with an `if` when the box is a decision. Each arrow of the flowchart, including every jump, is now an assignment to `box`, and the program contains nothing but a loop, a selection and sequences, so it is structured. It carries out exactly the same boxes in exactly the same order as the flowchart.
:::

Here is the construction applied to a small flowchart with four boxes. Box `A` prints $n$; box `B` is a decision (stop if $n = 1$, go to `C` if $n$ is even, to `D` if odd); `C` halves $n$; `D` replaces $n$ with $3n + 1$; both `C` and `D` jump back to `A`.

```python
box = "A"
n = 6
while box != "stop":
    if box == "A":
        print(n, end=" ")
        box = "B"
    elif box == "B":
        if n == 1:
            box = "stop"
        elif n % 2 == 0:
            box = "C"
        else:
            box = "D"
    elif box == "C":
        n = n // 2
        box = "A"
    elif box == "D":
        n = 3 * n + 1
        box = "A"
print()
```

Output:

```text
6 3 10 5 16 8 4 2 1 
```

The proof shows that the three structures are always *enough*, but the program it produces is no easier to read than the flowchart: the jumps have only been disguised as assignments. The point of structured programming is not to apply this construction mechanically; it is to **think** in sequence, selection and iteration from the start. The same algorithm, written by someone who sees that "repeat until $n$ is $1$" is a loop and "even or odd" is a selection, looks like this:

```python
n = 6
print(n, end=" ")
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    print(n, end=" ")
print()
```

Output:

```text
6 3 10 5 16 8 4 2 1 
```

Same output, but now the shape of the code tells you the shape of the algorithm: a loop that stops at $1$, and a choice inside it.

::: example Untangling jumps {#ex-untangle}
An old program in a BASIC-like pseudocode adds up numbers from a list, ignoring negative ones, until the total reaches at least $20$. Rewrite it in structured Python and say what it prints for the list `5, -3, 8, -1, 4, 9, 2`.

```text
10 total ← 0 ; count ← 0 ; i ← 0
20 x ← numbers[i] ; i ← i + 1
30 IF x < 0 THEN GOTO 20
40 total ← total + x ; count ← count + 1
50 IF total < 20 THEN GOTO 20
60 OUTPUT total, count, i
```
::: solution
Line 50 jumps back to line 20 while the total is below $20$: that is a condition-controlled loop around lines 20–40. Line 30 skips line 40 for negative numbers: that is a selection inside the loop. Because the test at line 50 comes *after* the body, the original runs the body at least once; with a total starting at $0$ the condition `total < 20` is true on entry, so a `while` loop that tests first behaves identically here.

```python
numbers = [5, -3, 8, -1, 4, 9, 2]
total = 0
count = 0
i = 0
while total < 20:
    x = numbers[i]
    i = i + 1
    if x >= 0:
        total = total + x
        count = count + 1
print(total, count, i)
```

Output:

```text
26 4 6
```

The loop reads $5$ (total $5$), $-3$ (skipped), $8$ (total $13$), $-1$ (skipped), $4$ (total $17$), $9$ (total $26$) and stops: four numbers added, six read. Notice that we turned "IF negative THEN skip" into "IF not negative THEN add", so the selection has one entry and one exit. We could also have used `continue`, as the original's jump did, but the version without it reads in one direction.
:::
:::

::: warning `break` and `continue` are jumps in disguise
Python's `break` (leave the loop now) and `continue` (go to the next iteration now) are restricted jumps. They are useful — a search loop that stops at the first match is clearer with `break` — but each one adds a second exit from the loop, so the loop can no longer be read as "runs until its condition is false". A good rule: use them when they make the loop shorter and clearer, never more than one or two per loop, and never as a way to patch a loop condition you have not thought through. If you find yourself writing `while True:` with three `break`s, stop and work out what the real condition is.
:::

::: quiz
Which statement about the structured program theorem is true?
- [ ] It shows that programs with `GOTO` always run more slowly.
- [x] It shows that any flowchart algorithm can be written with only sequence, selection and iteration.
- [ ] It forbids loops with `break` in them.
- [ ] It says every program should be one `while` loop with a `box` variable.
::: solution
The theorem is about what is *possible*: sequence, selection and iteration are enough to express any flowchart. It says nothing about speed, does not forbid anything, and the one-big-loop construction in its proof is a way of showing possibility, not a style anyone should copy.
:::
:::

## Top-down design {#sec-top-down}

Three structures tell us how to write each small piece. The second half of structured programming tells us how to find the pieces. The method is **top-down design**, also called **stepwise refinement**: describe the whole task in one sentence, break it into a few smaller tasks, then break each of those down again, until every task is small enough to write directly as a short function.

::: definition Decomposition and structure charts {#def-decomposition}
**Decomposition** is breaking a problem into sub-problems that can be solved separately. A **structure chart** draws the result as a tree: the whole program at the top, each box's sub-tasks below it, and the smallest tasks — each of which becomes one function — at the bottom.
:::

::: algorithm Top-down design {#alg-top-down}
```text
1. Write the whole task as one box with a short name.
2. REPEAT
       Choose a box that is still too large to write as one short function.
       Split it into 2–5 sub-tasks that, done in order (or repeatedly, or as alternatives),
           achieve the box's task.
       For each sub-task, decide what data it needs (its inputs) and what it produces (its output).
   UNTIL every box is a task you could write in about 5–20 lines
3. Write and test the bottom boxes first, then the boxes that use them, up to the top.
```
:::

Step 3 says *build* from the bottom up, even though we *designed* from the top down. A function at the bottom of the chart uses nothing else we have written, so it can be tested on its own the moment it exists; by the time you write the top-level function, everything it calls is known to work.

::: example Designing a marks report {#ex-marks-design}
A teacher keeps marks as lines of text such as `Asha,72`. She wants a report listing each student's mark and grade (A for $70$ or more, B for $55$–$69$, C for $40$–$54$, U below $40$), followed by the class mean. Design the program top down.
::: solution
**Level 0.** One box: *Produce the marks report*. Input: the lines of text. Output: printed report.

**Level 1.** That breaks into two steps in sequence: *Read the marks* (lines → a list of name–mark pairs) and *Print the report* (pairs → printed lines).

**Level 2.** *Read the marks* repeats one sub-task for each line: *Split a line into name and mark, and convert the mark to a number*. *Print the report* needs two sub-tasks: *Work out the grade for one mark* (mark → letter) and *Work out the mean of a list of numbers* (list → number).

Each level-2 box is now a few lines of code, so we stop. The bottom boxes are `grade_for` and `mean`, which need nothing else; `read_marks` and `report` use them; the main program calls `read_marks` and then `report`. The structure chart is drawn in the figure below and the code is in [[#ex-marks-code]].
:::
:::

::: widget graph
nodes: Produce report@3,2; Read marks@1,1; Print report@5,1; Split one line@1,0; Grade for a mark@4,0; Mean of a list@6,0
edges: Produce report-Read marks; Produce report-Print report; Read marks-Split one line; Print report-Grade for a mark; Print report-Mean of a list
algorithm: dfs
start: Produce report
caption: The structure chart of the marks report. Step through the depth-first search: it visits the boxes in the order a designer refines them, finishing each branch before starting the next. The boxes that finish first — the leaves — are the functions to write and test first, because they use nothing else.
:::

Here is the program that the design leads to. Each function has a **docstring**, a string on the first line of its body that says what the function does; Python stores it, and `help(grade_for)` shows it.

::: example The marks report in code {#ex-marks-code}
Write the program designed in [[#ex-marks-design]] and run it on five students.
::: solution
```python
def read_marks(lines):
    """Turn lines like 'Asha,72' into a list of (name, mark) pairs."""
    pairs = []
    for line in lines:
        name, mark = line.split(",")
        pairs.append((name, int(mark)))
    return pairs

def grade_for(mark):
    """Return the grade letter for a whole-number mark from 0 to 100."""
    if mark >= 70:
        return "A"
    elif mark >= 55:
        return "B"
    elif mark >= 40:
        return "C"
    else:
        return "U"

def mean(numbers):
    """Return the mean of a non-empty list of numbers."""
    return sum(numbers) / len(numbers)

def report(pairs):
    """Print each student's mark and grade, then the class mean."""
    marks = []
    for name, mark in pairs:
        print(name, mark, grade_for(mark))
        marks.append(mark)
    print("Mean:", round(mean(marks), 1))

data = ["Asha,72", "Ben,38", "Chen,55", "Dara,91", "Eli,47"]
report(read_marks(data))
```

Output:

```text
Asha 72 A
Ben 38 U
Chen 55 B
Dara 91 A
Eli 47 C
Mean: 60.6
```

The main program is one line, `report(read_marks(data))`, and it reads like the level-1 design. When the PE department of our introduction asks for a change, we know exactly where it goes: a new grade boundary is a change to `grade_for` alone; marks stored in a file instead of a list change only where `data` comes from ([[python-2/files]]).
:::
:::

Notice how each function contains only sequence, selection and iteration, and how short each one is. `grade_for` is a single selection; `read_marks` is a single loop; `report` is a loop followed by a line. The difficulty of the whole program has been divided among the pieces.

## Interfaces: what a function promises {#sec-interfaces}

Top-down design produces boxes; to turn a box into a function we must decide exactly how the rest of the program talks to it.

::: definition Interface, precondition and postcondition {#def-interface}
The **interface** of a function is everything a caller needs to know to use it: its **name**, its **parameters** (what to pass in, of what types), its **return value**, and any **side effects** (anything it changes or does apart from returning a value, such as printing, writing a file or changing a list it was given).

A **precondition** is a condition the caller must make true before calling (for `mean`, "the list is not empty"). A **postcondition** is what the function guarantees when it returns, provided the precondition held (for `mean`, "the result is the sum divided by the length").
:::

Preconditions and postconditions form a **contract**: if the caller keeps its side, the function keeps its side. The docstring is the place to write them down. The contract also tells you whose fault a bug is: if `mean([])` crashes with `ZeroDivisionError`, the caller broke the precondition. Whether a function should *check* its precondition and raise a clear error is a design choice that [[programming-techniques/error-handling]] takes up.

A good interface is **narrow**: the function receives exactly the data it needs as parameters and hands back its result with `return`, and does nothing else that the caller cannot see. Such a function is called **pure** when it has no side effects at all and its result depends only on its arguments. `grade_for`, `mean` and `is_leap_year` below are pure; `report` is not (it prints), and that is fine, because printing is its job. What matters is that the impure parts are few and obvious, usually near the top of the structure chart, while the calculations below them are pure and therefore easy to test.

::: example Writing down a contract {#ex-leap}
Write a function that decides whether a year is a leap year in the Gregorian calendar (divisible by $4$, except that years divisible by $100$ are not leap years unless they are also divisible by $400$). Give its contract, and test it on four years chosen to cover every rule.
::: solution
```python
def is_leap_year(year):
    """Return True if year is a leap year in the Gregorian calendar.

    Precondition: year is a positive integer.
    """
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

for y in [2024, 2023, 1900, 2000]:
    print(y, is_leap_year(y))
```

Output:

```text
2024 True
2023 False
1900 False
2000 True
```

The precondition is "a positive integer"; the postcondition is "returns `True` exactly when the rule says the year is a leap year". The four tests are not random: $2024$ is divisible by $4$ only, $2023$ by none, $1900$ by $100$ but not $400$, and $2000$ by $400$. One test per branch of the rule is the start of a good test plan ([[programming-techniques/testing-and-validation]]).
:::
:::

::: warning Printing is not returning
A function that `print`s its answer gives it to the *person* watching the screen, not to the *program*. The caller receives `None`, Python's value for "nothing was returned":

```python
def area(width, height):
    print(width * height)

total = area(3, 4) + area(1, 2)
print(total)
```

Output:

```text
12
2
Traceback (most recent call last):
  ...
TypeError: unsupported operand type(s) for +: 'NoneType' and 'NoneType'
```

Both areas appear on the screen, and then the addition fails because each call returned `None`. If a function computes a value, `return` it and let the caller decide whether to print it. Calculation and display belong in different functions.
:::

## Passing data in and out instead of sharing it {#sec-coupling}

A function can read and change a **global** variable — one created outside every function — instead of receiving it as a parameter ([[python-2/scope]]). It is tempting, because it saves typing parameters. It is also the single biggest cause of programs that "nobody dares touch".

::: example A hidden connection {#ex-global}
This program is supposed to print the total of each shopping basket. Predict its output, explain the bug, and fix it.

```python
total = 0

def add_basket(prices):
    global total
    for p in prices:
        total = total + p
    return total

print(add_basket([3, 4]))
print(add_basket([10]))
```
::: solution
Output:

```text
7
17
```

The second basket costs $10$, but the function reports $17$, because `total` is a global variable that still holds $7$ from the first call. Nothing in the call `add_basket([10])` warns the reader that the answer depends on an earlier call; the connection is hidden. The fix is to make `total` a local variable, so every call starts from zero and the result depends only on the argument:

```python
def add_basket(prices):
    total = 0
    for p in prices:
        total = total + p
    return total

print(add_basket([3, 4]))
print(add_basket([10]))
```

Output:

```text
7
10
```
:::
:::

The general idea has a name. Two parts of a program are **coupled** when a change to one can break the other. Parameters and return values are visible, deliberate coupling: you can see in the call what flows between the parts. A shared global variable is invisible coupling: any function that touches it can affect any other. Structured programs keep coupling low and visible. The opposite quality, **cohesion**, asks whether everything inside one function belongs together; a function called `read_and_grade_and_print` is a sign of low cohesion, and its name is telling you to split it.

::: quiz
A function `update_score(points)` adds `points` to a global variable `score` and prints the new score. Which change gives it the narrowest, clearest interface?
- [ ] Rename it `do_score_stuff`.
- [ ] Make `points` a global variable too.
- [x] Make it `new_score(score, points)` returning `score + points`, and print the result in the caller.
- [ ] Add a comment saying that it uses a global variable.
::: solution
Passing `score` in and returning the new value makes every input and output visible in the call, makes the function pure (so it can be tested with one line, `new_score(10, 5) == 15`), and leaves printing to the code whose job is display. A comment helps the reader but does not remove the hidden connection.
:::
:::

## Structured programming in pseudocode {#sec-pseudocode}

Exam papers and design documents often describe algorithms in **pseudocode** rather than Python, so that the design does not depend on one language. This course writes pseudocode in the style below, the same in every chapter. Each structure has an opening and a closing keyword, which makes the one-entry, one-exit shape visible even without indentation.

```text
FUNCTION GradeFor(mark)
    IF mark ≥ 70 THEN
        RETURN "A"
    ELSE IF mark ≥ 55 THEN
        RETURN "B"
    ELSE IF mark ≥ 40 THEN
        RETURN "C"
    ELSE
        RETURN "U"
    ENDIF
ENDFUNCTION

PROCEDURE Report(names, marks)
    total ← 0
    FOR i ← 0 TO LEN(marks) - 1
        OUTPUT names[i], marks[i], GradeFor(marks[i])
        total ← total + marks[i]
    ENDFOR
    OUTPUT "Mean:", total / LEN(marks)
ENDPROCEDURE
```

A **function** returns a value; a **procedure** carries out actions and returns nothing. Python uses `def` for both, but the distinction is worth keeping in your head: it is exactly the difference between `grade_for` and `report`. Note also that `FOR i ← 0 TO n - 1` includes both ends, whereas Python's `range(0, n)` stops *before* `n` — the most common source of off-by-one errors when translating between the two.

::: application Structure beyond Python
Every mainstream language today — Python, Java, C, JavaScript, Rust — is built around sequence, selection, iteration and functions with parameters and return values. Large programs add one more level on top: functions are grouped into **modules** (files you `import`, [[python-2/modules-and-random]]), and in object-oriented programming data and the functions that act on it are grouped into classes ([[object-oriented-programming]]). The questions stay the same at every level: what does this part promise, what does it need, and what does it hide?
:::

::: history
In 1966 Corrado Böhm and Giuseppe Jacopini published a paper in *Communications of the ACM* showing that any flowchart can be converted into an equivalent one built from sequence, selection and iteration — the result we called the structured program theorem. Two years later Edsger Dijkstra wrote a short letter to the same journal, printed under the title "Go To Statement Considered Harmful", arguing that the `goto` made programs hard to understand and to prove correct. The letter started a long argument, but by the 1980s structured programming had won: languages such as Pascal were designed around it, and Python, created by Guido van Rossum around 1990, has no `goto` statement at all. In 1972 David Parnas added the second half of the story in a paper on how to divide a system into modules: each part, he argued, should hide one design decision from the rest — the idea behind a narrow interface.
:::

## Where this leads

Every chapter of this course builds on functions with clear contracts. [[programming-techniques/recursion]] lets a function call itself, and its correctness argument depends on trusting the function's own contract. [[programming-techniques/error-handling]] decides what a function should do when its precondition is broken. [[programming-techniques/testing-and-validation]] turns postconditions into automatic tests, and [[programming-techniques/code-quality]] returns to naming, docstrings and refactoring. Beyond this course, [[object-oriented-programming]] groups functions and data into classes, and the design stage of a coursework project ([[software-projects/design]]) starts with exactly the structure charts drawn here.

::: summary
- Structured programs use only **sequence**, **selection** and **iteration**, nested so that every block has one entry and one exit.
- The **structured program theorem** (Böhm and Jacopini, 1966) shows that these three are enough for any flowchart algorithm; jumps are never needed.
- `break` and `continue` are restricted jumps: use them sparingly, where they make a loop clearer.
- **Top-down design** breaks a task into sub-tasks until each is a short function; a **structure chart** draws the result. Build and test from the bottom up.
- A function's **interface** is its name, parameters, return value and side effects; **preconditions** and **postconditions** form a contract written in its docstring.
- Compute with `return`, display with `print`, and keep the two in different functions.
- Pass data in through parameters and out through `return`; global variables create hidden **coupling**. Aim for high **cohesion**: one job per function.
:::

## Exercises

::: exercise Name the structures {level=1}
For each fragment, name the control structures it uses and say whether any loop is count-controlled or condition-controlled.

(a) `for ch in word: print(ch.upper())`
(b) `while guess != secret: guess = int(input("Guess: "))`
(c) `if age >= 17: print("You may learn to drive")` followed by `print("Done")`
::: solution
(a) Iteration: a count-controlled `for` loop that runs once per character, with a single statement (a sequence of one) inside. (b) Iteration: a condition-controlled `while` loop; it runs an unknown number of times, until the guess is right. (c) A selection (`if` without `else`) followed in sequence by a `print` that always runs.
:::
:::

::: exercise Predict the output {level=1 check="13"}
What does this program print? Trace it with a table of `n` and `total`. (Enter the number printed.)

```python
total = 0
n = 1
while n < 10:
    if n % 3 != 0:
        total = total + n
    n = n + 2
print(total)
```
::: solution
| `n` | `n % 3 != 0`? | `total` |
|---|---|---|
| 1 | yes | 1 |
| 3 | no | 1 |
| 5 | yes | 6 |
| 7 | yes | 13 |
| 9 | no | 13 |
| 11 | loop ends | |

The loop adds $1 + 5 + 7 = 13$ and skips the multiples of $3$, so it prints `13`. A common slip is to forget that `n` goes up in steps of $2$ and add $2$, $4$ and $8$ as well.
:::
:::

::: exercise Reading an interface {level=1}
For the function below, state its parameters, its return value, its side effects, a sensible precondition, and whether it is pure.

```python
def percentage(part, whole):
    """Return part as a percentage of whole, rounded to 1 decimal place."""
    return round(100 * part / whole, 1)
```
::: solution
Parameters: `part` and `whole`, both numbers. Return value: a number, the percentage rounded to one decimal place (for example `percentage(3, 8)` returns `37.5`). Side effects: none — it prints nothing and changes nothing. Precondition: `whole` is not zero (otherwise `ZeroDivisionError`); a stricter contract might also require $0 \le$ `part` $\le$ `whole`. Since it has no side effects and its result depends only on its arguments, it is **pure**.
:::
:::

::: exercise From jumps to structure {level=2 check="5"}
Rewrite this pseudocode as structured Python without `break` or `continue`, then run it. What does it print? (Enter the last number printed.)

```text
10 n ← 40
20 IF n MOD 2 = 1 THEN GOTO 50
30 n ← n DIV 2
40 GOTO 20
50 OUTPUT n
```
::: solution
Lines 20–40 repeat "halve $n$" while $n$ is even: a condition-controlled loop. When $n$ is odd, control falls through to line 50.

```python
n = 40
while n % 2 == 0:
    n = n // 2
print(n)
```

Output:

```text
5
```

$40 \to 20 \to 10 \to 5$, which is odd. The program finds the largest odd factor of $40$. (Careful: with `n ← 0` both programs loop for ever, since $0$ is even and halves to $0$. The rewrite should keep the original's behaviour, but you might note the precondition $n > 0$.)
:::
:::

::: exercise Find the bug {level=2}
This program should print the mean of each list, but it crashes. Explain the error and fix the design so that each function has one job.

```python
def mean(numbers):
    print(sum(numbers) / len(numbers))

means = []
for data in [[2, 4, 9], [10, 20]]:
    means.append(mean(data))
print(max(means))
```
::: solution
Running it prints `5.0` and `15.0` and then fails:

```text
TypeError: '>' not supported between instances of 'NoneType' and 'NoneType'
```

`mean` prints its result instead of returning it, so `means` becomes `[None, None]`, and `max` cannot compare two `None`s. Fix: `return sum(numbers) / len(numbers)`, and print in the caller if the values are wanted on screen. The program then prints `15.0`.
:::
:::

::: exercise Remove the global {level=2}
Rewrite this program so that it uses no global variable inside a function, and so that `count_long` could be tested with a single line such as `count_long(["a", "abcdef"], 5) == 1`.

```python
limit = 5
count = 0

def count_long(words):
    global count
    for w in words:
        if len(w) > limit:
            count = count + 1

count_long(["structure", "loop", "iteration", "if"])
print(count)
```
::: solution
`count` should be a local result, returned; `limit` should be a parameter.

```python
def count_long(words, limit):
    """Return how many words have more than limit characters."""
    count = 0
    for w in words:
        if len(w) > limit:
            count = count + 1
    return count

print(count_long(["structure", "loop", "iteration", "if"], 5))
print(count_long(["a", "abcdef"], 5) == 1)
```

Output:

```text
2
True
```

Now the call shows everything the answer depends on, and calling the function twice no longer adds the counts together.
:::
:::

::: exercise A structure chart {level=2}
A program for a cinema asks how many adult, child and senior tickets a customer wants, works out the total price (adult £9.50, child £6, senior £7, with 10% off orders of 6 or more tickets), and prints a receipt. Draw a structure chart with at least two levels below the top, and write the interface (parameters and return value) of each bottom-level function.
::: solution
One reasonable design:

- *Sell tickets* (top)
  - *Get order* → `ask_count(label)`: parameter a label such as `"adult"`; returns a whole number $\ge 0$ typed by the user (repeats the question until the input is valid).
  - *Work out price*
    - `ticket_cost(adults, children, seniors)`: returns $9.50a + 6c + 7s$.
    - `apply_discount(cost, tickets)`: returns `cost * 0.9` if `tickets >= 6`, else `cost`.
  - *Print receipt* → `print_receipt(adults, children, seniors, total)`: returns nothing; prints the lines.

The two pricing functions are pure, so they are easy to test (`ticket_cost(2, 1, 0)` should be $25.0$; `apply_discount(50, 6)` should be $45.0$). Input and printing are kept in their own functions at the edges. Other sensible designs exist; what matters is that each box has one job and clear inputs and outputs.
:::
:::

::: exercise Day of the year {level=3 check="61"}
Using `is_leap_year` from [[#ex-leap]], write `days_in_month(month, year)` and then `day_of_year(day, month, year)`, which returns the position of a date in its year (1 January is day 1). Give each a docstring with its precondition, and test them. On which day of the year does 1 March 2024 fall? (Enter the number.)
::: solution
```python
def is_leap_year(year):
    """Return True if year is a Gregorian leap year. Precondition: year > 0."""
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

def days_in_month(month, year):
    """Return the number of days in a month. Precondition: 1 <= month <= 12."""
    if month == 2:
        if is_leap_year(year):
            return 29
        return 28
    if month in (4, 6, 9, 11):
        return 30
    return 31

def day_of_year(day, month, year):
    """Return the day number (1 to 366) of a valid date."""
    total = 0
    for m in range(1, month):
        total = total + days_in_month(m, year)
    return total + day

print(day_of_year(1, 3, 2024), day_of_year(1, 3, 2023), day_of_year(31, 12, 2024))
```

Output:

```text
61 60 366
```

1 March 2024 is day $61$: $31$ days of January and $29$ of February (2024 is a leap year) come before it. The tests compare a leap year with an ordinary one and check the last day of a leap year, which must be $366$. Notice `range(1, month)`: it covers the months *before* `month`, which is exactly what we want — an off-by-one here would add March's own $31$ days.
:::
:::

::: exercise Simulating a flowchart {level=3 check="3"}
Use the `box` construction from the proof of [[#thm-structured]] to write a structured version of this flowchart, then rewrite it the natural way and check that both print the same. *Start* → **A**: set $a = 252$, $b = 105$ → **B**: if $b = 0$ go to **D**, else go to **C** → **C**: set $(a, b) = (b, a \bmod b)$ and go to **B** → **D**: output $a$ → *Stop*. How many times does box **C** run? (Enter the number.)
::: solution
With a `box` variable, and a counter for box C:

```python
box = "A"
runs_c = 0
while box != "stop":
    if box == "A":
        a, b = 252, 105
        box = "B"
    elif box == "B":
        if b == 0:
            box = "D"
        else:
            box = "C"
    elif box == "C":
        a, b = b, a % b
        runs_c = runs_c + 1
        box = "B"
    elif box == "D":
        print(a)
        box = "stop"
print("C ran", runs_c, "times")

a, b = 252, 105
while b != 0:
    a, b = b, a % b
print(a)
```

Output:

```text
21
C ran 3 times
21
```

The pairs are $(252, 105) \to (105, 42) \to (42, 21) \to (21, 0)$: box C runs **3** times, and both versions print $21$, the highest common factor (Euclid's algorithm). The natural version shows at a glance that it is one loop, "while $b \ne 0$"; the `box` version hides that.
:::
:::

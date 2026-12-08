Here is a function that works perfectly. What does it do?

```python
def f(l):
    t = 0
    c = 0
    for x in l:
        if x[1] >= 40:
            t = t + x[1]
            c = c + 1
    if c > 0:
        a = t / c
    else:
        a = 0
    r = []
    for x in l:
        if x[1] >= 40:
            if x[1] > a:
                r.append(x[0])
    return r

print(f([("Asha", 72), ("Ben", 38), ("Chen", 55), ("Dara", 91), ("Eli", 47)]))
```

Output:

```text
['Asha', 'Dara']
```

With some effort you can work it out: it finds the students who passed (40 or more) with a mark above the average of those who passed. But you had to *decode* it, line by line, guessing what `t`, `c`, `a` and `r` stand for and why $40$ matters. Now imagine a program of 2,000 lines written like this, and a bug report that says the averages are wrong.

A program is read far more often than it is written: by the teacher marking it, by a teammate adding a feature, by the examiner, and most often by you, weeks later, having forgotten how it works. **Code quality** is about making that reading easy. This chapter covers the habits that do it — meaningful names, docstrings and comments that explain, a consistent style, no repetition — and **refactoring**, the skill of improving the structure of working code without changing what it does, using tests to make sure.

## Names that explain {#sec-names}

The cheapest improvement to almost any program is better names. A name is a tiny piece of documentation that appears every time the thing is used.

::: definition Meaningful identifiers {#def-names}
An **identifier** is a name a programmer chooses for a variable, function, parameter, class or module. A **meaningful identifier** says what the thing *is* or *does* in the terms of the problem, so that a reader can understand a line without looking anywhere else. Python's style guide, PEP 8, adds conventions for how names are written:

- `lower_case_with_underscores` (**snake case**) for variables, functions and parameters: `mean_mark`, `is_member`;
- `CapitalisedWords` for classes: `TicketMachine`;
- `UPPER_CASE` for **constants**, values that are fixed for the whole program: `PASS_MARK`, `MAX_ATTEMPTS`.
:::

Some guidelines for choosing names:

- **Variables** are nouns for what they hold: `total_marks`, `passes`, `average`. A list's name is plural (`names`), one item's name singular (`for name in names`).
- **Functions** are verbs or questions for what they do: `read_marks`, `mean_mark`, `is_leap_year`. A function returning `True`/`False` reads well as `is_…`, `has_…` or `can_…`.
- **Length follows scope.** A loop index used for two lines can be `i`; a variable used across a whole function needs a full name. Single letters are fine where they are the standard notation — `x` and `y` for coordinates, `n` for a count in a formula.
- **Avoid** names that mislead (`list_of_names` that holds a dictionary), names that differ by one letter (`student` and `students` in the same few lines is fine; `stdnt` and `student` is not), and names of built-ins: a variable called `list`, `sum`, `max` or `input` hides the built-in function for the rest of its scope.

A related habit is replacing **magic numbers** — unexplained values in the middle of code — with named constants. `if mark >= 40:` leaves the reader to guess what $40$ is; `if mark >= PASS_MARK:` says it, and if the pass mark changes there is one line to edit, not every place $40$ happens to appear (including places where $40$ meant something else).

::: example Renaming {#ex-rename}
Rewrite this line with meaningful names and a named constant: `p = h * 9.6 if h <= 37.5 else 37.5 * 9.6 + (h - 37.5) * 14.4`.
::: solution
The line computes weekly pay: an hourly rate of $9.60$ up to $37.5$ hours, and $14.40$ (time and a half) for each hour beyond that.

```python
HOURLY_RATE = 9.60
OVERTIME_RATE = HOURLY_RATE * 1.5
STANDARD_HOURS = 37.5

def weekly_pay(hours):
    """Return the pay in pounds for a week of the given number of hours."""
    if hours <= STANDARD_HOURS:
        return hours * HOURLY_RATE
    overtime = hours - STANDARD_HOURS
    return STANDARD_HOURS * HOURLY_RATE + overtime * OVERTIME_RATE

print(round(weekly_pay(30), 2), round(weekly_pay(40), 2))
```

Output:

```text
288.0 396.0
```

Nothing about the calculation changed, but the reader no longer needs to know that $14.4 = 1.5 \times 9.6$: the code says so. Rounding to 2 decimal places when printing hides tiny floating-point errors in money amounts.
:::
:::

## Docstrings and comments {#sec-comments}

Names say *what*; sometimes the reader also needs to know *how to use* something, or *why* it is done this way.

::: definition Docstring and comment {#def-docstring}
A **docstring** is a string literal placed as the first statement of a module, function or class. It describes the interface — what the function does, its parameters and return value, its preconditions and the exceptions it raises — for people who want to *use* the function without reading its body. Python keeps it, and `help(name)` displays it.

A **comment**, starting with `#`, is ignored by Python. It is for people reading the *body*: it explains why the code is written as it is, or summarises a tricky step.
:::

A good docstring starts with one line saying what the function does, in the imperative ("Return …", "Print …"), and adds further lines only when they help. You have seen many in this course, for example in [[programming-techniques/error-handling#ex-withdraw]].

Comments are where good intentions go wrong. A comment that repeats the code adds reading and helps no one — and when the code changes and the comment does not, it becomes a lie:

```python
count = count + 1     # add 1 to count          (useless: the code says this)
count = count + 2     # add 1 to count          (worse: now wrong)
```

Useful comments explain what the code *cannot* say: the reason for a choice (`# sorted first, so the extremes are at the ends`), a source (`# formula from the club's 2026 price list`), a warning (`# must run before the file is closed`). If you feel a comment is needed to explain *what* a block does, that is often a sign that the block should be a function whose name says it.

::: warning Commented-out code
Old code left behind as comments — `# total = total * 1.2  # old version` — clutters the program and confuses readers, who cannot tell whether it matters. Delete it. If you might need it again, that is what version control is for ([[software-projects/version-control]]): every earlier version of the file is kept there.
:::

## Consistent style {#sec-style}

**PEP 8** is the style guide for Python code, used across almost all Python projects. Some of its main rules:

- indent with **4 spaces** per level, never tabs;
- keep lines to at most **79 characters** (many teams allow a little more), breaking long expressions inside brackets;
- put **one space** around `=`, `==`, `+` and other binary operators, and after commas — `x = a + b`, `f(a, b)` — but no space just inside brackets and no space around `=` in a keyword argument: `sorted(xs, key=len)`;
- separate top-level functions with **two blank lines**, and use single blank lines inside functions to separate logical steps;
- put `import` statements at the top of the file, one module per line.

Why does consistency matter if Python ignores most of it? Because readers recognise patterns. When every file looks the same, the eye goes straight to what is different, which is usually what matters. Arguing about style is a waste of a team's time, so teams agree on a guide and let tools enforce it: a **linter** reports style problems and suspicious code (an unused variable, a name used before it is defined), and a **formatter** rewrites code into a standard layout automatically. Editors such as Thonny and VS Code can run these tools as you type.

::: quiz
Which line follows PEP 8?
- [ ] `def CalculateMean( Numbers ):`
- [ ] `total=total+price*QTY`
- [x] `def calculate_mean(numbers):`
- [ ] `MaxAttempts = 3  # a constant`
::: solution
Function names and parameters are snake case with no spaces inside the brackets, so `def calculate_mean(numbers):` is right. The second line needs spaces around `=`, `+` and `*` (and `qty`, unless it really is a constant). A constant is written `MAX_ATTEMPTS`.
:::
:::

## Don't repeat yourself {#sec-dry}

When the same few lines appear in two places, every future change has to be made twice — and sooner or later someone changes one copy and not the other. The principle **"don't repeat yourself"** (DRY) says that each piece of knowledge in a program should live in exactly one place: a formula in one function, a limit in one constant, a list of options in one variable.

::: example Removing repetition {#ex-dry}
Remove the repetition from this program, which prints the area and perimeter of three rectangles.

```python
w1, h1 = 3, 4
print("Rectangle", w1, "by", h1, "area", w1 * h1, "perimeter", 2 * (w1 + h1))
w2, h2 = 5, 2
print("Rectangle", w2, "by", h2, "area", w2 * h2, "perimeter", 2 * (w2 + h2))
w3, h3 = 6, 6
print("Rectangle", w3, "by", h3, "area", w3 * h3, "perimeter", 2 * (w3 * h3))
```
::: solution
The three `print` lines are the same apart from the numbers — and the third contains a bug: `2 * (w3 * h3)` multiplies where it should add, giving a perimeter of $72$ instead of $24$. Copy-and-paste repetition is exactly how such bugs appear: the copies drift apart. One function and a list remove both the repetition and the chance of drift:

```python
def describe_rectangle(width, height):
    """Print the size, area and perimeter of a rectangle."""
    area = width * height
    perimeter = 2 * (width + height)
    print("Rectangle", width, "by", height, "area", area, "perimeter", perimeter)

for width, height in [(3, 4), (5, 2), (6, 6)]:
    describe_rectangle(width, height)
```

Output:

```text
Rectangle 3 by 4 area 12 perimeter 14
Rectangle 5 by 2 area 10 perimeter 14
Rectangle 6 by 6 area 36 perimeter 24
```

The formula for the perimeter now exists once. Adding a fourth rectangle is one more pair in the list.
:::
:::

DRY is about *knowledge*, not about lines that merely look alike. Two calculations that happen to use the same numbers today but could change independently (a shop's discount and its tax rate, both $20\%$) should stay separate, each with its own named constant.

## Refactoring {#sec-refactoring}

::: definition Refactoring {#def-refactoring}
**Refactoring** is changing the internal structure of a program to make it easier to understand or change, **without changing its behaviour**: for every input, it produces the same output, the same side effects and the same errors as before.
:::

Typical refactorings are small and mechanical: **rename** a variable or function; **extract function** (move a block into a new function with a good name, and call it); **replace magic number with constant**; **inline** (the reverse of extracting, when a function or variable adds nothing); **simplify a conditional**; **remove dead code** that can never run. Each step is small enough to check, and many small safe steps add up to a large improvement.

But how do you *know* that the behaviour has not changed? You run the tests. This is the deepest link between this chapter and [[programming-techniques/testing-and-validation]].

::: theorem Refactor only under tests {#thm-refactor}
A refactoring step is safe when a set of tests that passed before the step still passes after it, and those tests cover the behaviour the step could affect. So: before refactoring, make sure tests exist and pass; change one small thing; run the tests; if any fails, undo the step rather than debug it.
:::

::: proof
"Why it works" is a matter of method rather than a proof. Refactoring promises unchanged behaviour, and the tests are our measurement of behaviour: if they cover what a step could affect, a step that broke something would make a test fail. Keeping each step small means that when a test does fail, the cause is the one change just made, so undoing it returns at once to a working program — much quicker than debugging a large rewrite in which many things changed together. The guarantee is only as good as the tests ([[programming-techniques/testing-and-validation#thm-testing-limits]]), which is why refactoring and good tests are learnt together.
:::

::: algorithm Refactoring safely {#alg-refactor}
```text
1. Make sure there are tests for the code's current behaviour, and that they all pass.
   If there are none, write them first (they record what the code does now).
2. REPEAT
       Choose one small improvement (rename, extract, replace a magic number, simplify).
       Make that change only.
       Run all the tests.
       IF any test fails THEN undo the change ENDIF
   UNTIL the code is clear enough
3. Never mix refactoring with adding features or fixing bugs in the same step.
```
:::

Step 3 matters: if you change the structure and the behaviour at the same time and a test fails, you cannot tell whether the restructuring is wrong or the new behaviour is.

::: example Refactoring the mystery function {#ex-refactor}
Refactor `f` from the start of the chapter, step by step, checking after each step that the output for the test data is still `['Asha', 'Dara']`.
::: solution
**Tests first.** We record the current behaviour on the example, and on two edge cases: an empty list (output `[]`) and a list where nobody passes (also `[]`, because `a` is $0$ and no one passed).

**Step 1: rename.** `l` → `results`, `x` → `(name, mark)` by unpacking the pair, `t` → `total`, `c` → `count`, `a` → `average`, `r` → `names`. Tests pass.

**Step 2: replace the magic number.** `40` → `PASS_MARK`. Tests pass.

**Step 3: extract functions.** The function does three things — choose the passes, average them, pick those above average — so each becomes a function, with the guard for an empty list inside `mean_mark`. The two filtering loops become comprehensions ([[programming-techniques/higher-order-functions#sec-comprehensions]]). Tests pass.

```python
PASS_MARK = 40

def passed(results):
    """Return the (name, mark) pairs whose mark is at least PASS_MARK."""
    return [(name, mark) for name, mark in results if mark >= PASS_MARK]

def mean_mark(results):
    """Return the mean mark of a list of (name, mark) pairs; 0 if it is empty."""
    if not results:
        return 0
    return sum(mark for name, mark in results) / len(results)

def above_average_passes(results):
    """Return the names of students who passed with a mark above the passing average."""
    passes = passed(results)
    average = mean_mark(passes)
    return [name for name, mark in passes if mark > average]

print(above_average_passes([("Asha", 72), ("Ben", 38), ("Chen", 55), ("Dara", 91), ("Eli", 47)]))
print(above_average_passes([]), above_average_passes([("Ben", 38)]))
```

Output:

```text
['Asha', 'Dara']
[] []
```

The passing marks are $72, 55, 91, 47$, with mean $66.25$; Asha and Dara are above it. The behaviour is identical, but now each function can be read, tested and reused on its own, and the top-level function reads like its own docstring. A side effect of refactoring: the duplicated test `x[1] >= 40`, which appeared twice in the original, now lives in one place.
:::
:::

Step through the original and the refactored program and compare.

::: widget tracer
code: def f(l): |     t = 0 |     c = 0 |     for x in l: |         if x[1] >= 40: |             t = t + x[1] |             c = c + 1 |     if c > 0: |         a = t / c |     else: |         a = 0 |     r = [] |     for x in l: |         if x[1] >= 40: |             if x[1] > a: |                 r.append(x[0]) |     return r | | print(f([("Asha", 72), ("Ben", 38), ("Chen", 55), ("Dara", 91), ("Eli", 47)]))
vars: x; t; c; a; r
caption: The original function `f` from the start of the chapter. Every variable name is a single letter, and the pass test `x[1] >= 40` appears twice. Watch `a` become 66.25 and `r` collect "Asha" and "Dara". Then step through the refactored version below: the same output, and the trace table is readable without a key.
:::

::: widget tracer
code: PASS_MARK = 40 | | def passed(results): |     """Return the (name, mark) pairs whose mark is at least PASS_MARK.""" |     return [(name, mark) for name, mark in results if mark >= PASS_MARK] | | def mean_mark(results): |     """Return the mean mark of a list of (name, mark) pairs; 0 if it is empty.""" |     if not results: |         return 0 |     return sum(mark for name, mark in results) / len(results) | | def above_average_passes(results): |     """Return the names of students who passed with a mark above the passing average.""" |     passes = passed(results) |     average = mean_mark(passes) |     return [name for name, mark in passes if mark > average] | | print(above_average_passes([("Asha", 72), ("Ben", 38), ("Chen", 55), ("Dara", 91), ("Eli", 47)])) | print(above_average_passes([]), above_average_passes([("Ben", 38)]))
vars: passes; average; results
caption: The refactored program of [[#ex-refactor]]. Watch the Call stack panel: `above_average_passes` calls `passed` and then `mean_mark`, each with its own `results`, and each comprehension is a single step. The pass test is written once, and the names say what each value means. The last line runs the two edge-case tests: `mean_mark` takes its `if not results` branch and returns 0 instead of dividing by zero. Both programs print ['Asha', 'Dara']. Same behaviour, different structure: that is refactoring.
:::

## Code smells {#sec-smells}

How do you know when code needs refactoring? Experienced programmers talk about **code smells**: features that do not make code wrong, but suggest that something could be clearer. Some common ones, with the usual cure:

| smell | cure |
|---|---|
| a long function that does several things | extract functions, one job each ([[programming-techniques/structured-programming#sec-top-down]]) |
| duplicated code | extract a function or loop over the data |
| deep nesting: an `if` in an `if` in a loop in an `if` | guard clauses (below), or extract the inner part |
| magic numbers and strings | named constants |
| a long parameter list, or many functions sharing global variables | group related data into a record or dictionary ([[data-structures/records-and-tuples]]), or a class ([[object-oriented-programming]]) |
| a Boolean parameter that switches between two behaviours | two functions with clear names |
| `if condition: return True` / `else: return False` | `return condition` |

A **guard clause** deals with special cases at the top of a function and returns (or raises) at once, so that the main case is not buried inside `else` branches.

::: example Flattening with guard clauses {#ex-guard}
Rewrite this nested function with guard clauses, and check that it gives the same results.

```python
def shipping_cost(weight, country):
    if weight > 0:
        if country == "UK":
            if weight > 2:
                return 6.50
            else:
                return 3.20
        else:
            return 12.00
    else:
        raise ValueError("weight must be positive")

print(shipping_cost(1.5, "UK"), shipping_cost(3, "UK"), shipping_cost(1, "France"))
```
::: solution
Output of the nested version:

```text
3.2 6.5 12.0
```

Take the special cases first — an invalid weight, then the overseas price — and return as soon as each is decided:

```python
def shipping_cost(weight, country):
    """Return the shipping cost in pounds for a parcel of weight kg."""
    if weight <= 0:
        raise ValueError("weight must be positive")
    if country != "UK":
        return 12.00
    if weight > 2:
        return 6.50
    return 3.20

print(shipping_cost(1.5, "UK"), shipping_cost(3, "UK"), shipping_cost(1, "France"))
```

Output:

```text
3.2 6.5 12.0
```

Same results, and no line is more than one level deep. Notice that each condition had to be *negated* when it moved to the top (`weight > 0` became `weight <= 0`, `== "UK"` became `!= "UK"`): that is exactly where a refactoring can go wrong, so the test calls matter. Guard clauses give a function several exits, which seems to go against the one-entry, one-exit rule of [[programming-techniques/structured-programming]]; most programmers accept early returns at the *top* of a function because each one deals with a case completely and the rest of the function can then be read in a straight line.
:::
:::

::: quiz
Which is the best refactoring of this function?

```python
def is_teenager(age):
    if age >= 13 and age <= 19:
        return True
    else:
        return False
```
- [ ] Add a comment `# returns True for teenagers`.
- [x] `return 13 <= age <= 19`
- [ ] `return True if age >= 13 and age <= 19 else False`
- [ ] Rename it `f`.
::: solution
The condition is already `True` or `False`, so return it directly; Python's chained comparison `13 <= age <= 19` reads like the maths. The conditional expression in the third option has the same redundancy as the original. A comment repeats what the name already says, and `f` throws the good name away.
:::
:::

::: application Code review
In most software teams no code is added to the main program until another programmer has read it. In a **code review**, the reviewer asks the questions of this chapter: can I understand each function from its name and docstring? Is anything repeated? Are there tests, and do they cover the boundaries? Are errors handled? Reviews catch bugs, but their main benefit is that everyone's code becomes readable to everyone else. Reviewing a classmate's program, and having yours reviewed, is one of the fastest ways to improve ([[software-projects/teamwork]]).
:::

::: history
"Programs must be written for people to read, and only incidentally for machines to execute," wrote Harold Abelson and Gerald Jay Sussman in the preface to their 1985 textbook *Structure and Interpretation of Computer Programs*. A year earlier Donald Knuth had proposed **literate programming**, in which a program is written as an essay for human readers, with the code in between. For Python, the conventions became concrete in 2001, when Guido van Rossum and Barry Warsaw published PEP 8, the style guide, built on the observation that code is read much more often than it is written; PEP 257 on docstrings followed the same year. The name **refactoring** and its catalogue of small, safe steps were made widely known by Martin Fowler's 1999 book *Refactoring: Improving the Design of Existing Code*, which also popularised the idea of code smells.
:::

## Where this leads

The last chapter of this course, [[programming-techniques/efficiency-in-practice]], improves programs in a different direction — speed — and the same rule applies: make it correct and clear first, measure, then optimise with tests in place. In [[object-oriented-programming]] the questions of naming, responsibility and interfaces move up from functions to classes ([[object-oriented-programming/designing-with-classes]]), and a coursework project is judged partly on the maintainability of its code ([[software-projects/evaluation]]).

::: summary
- Code is read far more often than it is written: write for the reader.
- Use **meaningful identifiers** in PEP 8 form: `snake_case` for variables and functions, `CapWords` for classes, `UPPER_CASE` for constants. Replace **magic numbers** with named constants.
- **Docstrings** describe how to use a function; **comments** explain why. Do not comment what the code already says, and delete commented-out code.
- Follow a consistent style (**PEP 8**): 4-space indents, spaces around operators, short lines; let linters and formatters check it.
- **Don't repeat yourself**: each formula, limit and list lives in one place.
- **Refactoring** improves structure without changing behaviour; do it in small steps, running the tests after each, and never mixed with new features.
- **Code smells** — long functions, duplication, deep nesting, magic numbers, Boolean switches — signal where to refactor; guard clauses and `return condition` are common cures.
:::

## Exercises

::: exercise Better names {level=1}
Suggest better names for each identifier, given what it holds: (a) `x`, the number of lives left in a game; (b) `data`, a list of the names of players; (c) `check(n)`, a function that returns whether a number is prime; (d) `MAX`, a variable that changes as the program finds larger scores; (e) `list`, a list of high scores.
::: solution
(a) `lives_left` (b) `player_names` (c) `is_prime(n)` — a question, since it returns a Boolean (d) `highest_score` — upper case promises a constant, and this value changes (e) `high_scores` — calling it `list` also hides the built-in `list` function, so a later `list(...)` would fail with `TypeError: 'list' object is not callable`.
:::
:::

::: exercise Spot the style problems {level=1}
List the PEP 8 problems in this code and rewrite it.

```python
def Average( Marks ) :
  Total=0
  for m in Marks : Total+=m
  return Total/len(Marks)
```
::: solution
Function and parameter names should be snake case (`average`, `marks`); no spaces inside the brackets or before colons; indent with 4 spaces, not 2; spaces around `=`, `+=` and `/`; the loop body on its own line. Also missing: a docstring.

```python
def average(marks):
    """Return the mean of a non-empty list of marks."""
    total = 0
    for mark in marks:
        total += mark
    return total / len(marks)
```

(In practice `sum(marks) / len(marks)` does the same; the point here is the layout.)
:::
:::

::: exercise Useful or useless? {level=1}
Which of these comments are worth keeping? (a) `i = i + 1  # increment i` (b) `# Sort by surname first: the register lists siblings together.` (c) `# x is the list` (d) `# Using 1.2 not 1.20 here would make no difference.` (e) `TIMEOUT = 30  # seconds; the server drops idle connections after 60`
::: solution
Keep (b), which explains *why* the code sorts this way, and (e), which gives the unit and the reason for the value. (a) repeats the code. (c) should be replaced by a better name than `x`. (d) is noise: it tells the reader about something that does not matter.
:::
:::

::: exercise Magic numbers {level=2}
Replace the magic numbers in this function with named constants and give it a docstring. Then explain why the two $0.2$s should become *two* constants, not one.

```python
def checkout(total, is_student):
    if is_student:
        total = total - total * 0.2
    if total > 50:
        delivery = 0
    else:
        delivery = 3.99
    return round(total + total * 0.2 + delivery, 2)
```
::: solution
```python
STUDENT_DISCOUNT = 0.20
VAT_RATE = 0.20
FREE_DELIVERY_OVER = 50
DELIVERY_CHARGE = 3.99

def checkout(total, is_student):
    """Return the amount to pay in pounds: discount, then VAT, plus delivery.

    Delivery is free for orders over FREE_DELIVERY_OVER (after discount).
    """
    if is_student:
        total = total * (1 - STUDENT_DISCOUNT)
    if total > FREE_DELIVERY_OVER:
        delivery = 0
    else:
        delivery = DELIVERY_CHARGE
    return round(total * (1 + VAT_RATE) + delivery, 2)

print(checkout(40, False), checkout(70, True))
```

Output:

```text
51.99 67.2
```

The two $0.2$s mean different things — a discount and a tax — that happen to have the same value today. If the VAT rate changes, the student discount must not change with it, so each gets its own name. Writing the constants out also revealed a question the original hid: is delivery free based on the price before or after the discount? The docstring now records the answer.
:::
:::

::: exercise Simplify the conditionals {level=2}
Simplify each function without changing its behaviour, and test that the old and new versions agree for every whole number from $-5$ to $25$.

```python
def is_valid_month(m):
    if m >= 1:
        if m <= 12:
            return True
        else:
            return False
    else:
        return False

def needs_coat(temperature):
    if temperature < 10:
        coat = True
    else:
        coat = False
    return coat
```
::: solution
```python
def is_valid_month_old(m):
    if m >= 1:
        if m <= 12:
            return True
        else:
            return False
    else:
        return False

def needs_coat_old(temperature):
    if temperature < 10:
        coat = True
    else:
        coat = False
    return coat

def is_valid_month(m):
    return 1 <= m <= 12

def needs_coat(temperature):
    return temperature < 10

same = True
for n in range(-5, 26):
    if is_valid_month(n) != is_valid_month_old(n) or needs_coat(n) != needs_coat_old(n):
        same = False
print(same)
```

Output:

```text
True
```

Checking the old and new versions against each other over a range of inputs is a quick way to gain confidence in a refactoring when no tests exist yet. The range includes both boundaries of each condition.
:::
:::

::: exercise Extract a function {level=2}
This program has the same validation written three times. Extract it into one function, keeping the behaviour (including the messages) the same.

```python
age = int(input("Age: "))
while age < 0 or age > 120:
    print("Please enter a number from 0 to 120")
    age = int(input("Age: "))
height = int(input("Height in cm: "))
while height < 30 or height > 250:
    print("Please enter a number from 30 to 250")
    height = int(input("Height in cm: "))
shoe = int(input("Shoe size: "))
while shoe < 1 or shoe > 15:
    print("Please enter a number from 1 to 15")
    shoe = int(input("Shoe size: "))
```
::: solution
```python
def ask_in_range(prompt, low, high):
    """Ask until the user enters a whole number from low to high; return it."""
    value = int(input(prompt))
    while value < low or value > high:
        print("Please enter a number from", low, "to", high)
        value = int(input(prompt))
    return value

age = ask_in_range("Age: ", 0, 120)
height = ask_in_range("Height in cm: ", 30, 250)
shoe = ask_in_range("Shoe size: ", 1, 15)
```

The behaviour is the same, and the extraction exposes an improvement to make *next*, as a separate step: none of the copies handles input that is not a number. Now that the code is in one place, adding a `try`/`except` ([[programming-techniques/error-handling#ex-ask-int]]) fixes it for all three questions at once — the main benefit of not repeating yourself.
:::
:::

::: exercise Guard clauses {level=2}
Rewrite this function with guard clauses so that no `if` is nested inside another, and check that it gives the same results for the four example calls.

```python
def ticket_message(age, has_ticket):
    if has_ticket:
        if age >= 12:
            return "Enjoy the film"
        else:
            if age >= 8:
                return "Enjoy the film with an adult"
            else:
                return "Sorry, this film is not suitable"
    else:
        return "Please buy a ticket first"

print(ticket_message(15, True), "|", ticket_message(9, True))
print(ticket_message(5, True), "|", ticket_message(15, False))
```
::: solution
```python
def ticket_message(age, has_ticket):
    if not has_ticket:
        return "Please buy a ticket first"
    if age >= 12:
        return "Enjoy the film"
    if age >= 8:
        return "Enjoy the film with an adult"
    return "Sorry, this film is not suitable"

print(ticket_message(15, True), "|", ticket_message(9, True))
print(ticket_message(5, True), "|", ticket_message(15, False))
```

Output (the same for both versions):

```text
Enjoy the film | Enjoy the film with an adult
Sorry, this film is not suitable | Please buy a ticket first
```

The special case — no ticket — is dealt with first, and the age bands then read as a list from the oldest down.
:::
:::

::: exercise A full refactor {level=3}
Refactor this bike-hire function: meaningful names, named constants, a docstring, no duplication. The prices are £2.50 a day for the first 7 days and £1 a day after that, with 20% off for members. Show that your version gives the same results as the original for the five test cases.

```python
def calc(d, m):
    # d = days, m = member
    if m == True:
        if d > 7:
            p = 7 * 2.5 + (d - 7) * 1.0
            p = p * 0.8
        else:
            p = d * 2.5
            p = p * 0.8
    else:
        if d > 7:
            p = 7 * 2.5 + (d - 7) * 1.0
        else:
            p = d * 2.5
    return round(p, 2)

for d, m in [(3, False), (7, False), (10, False), (3, True), (10, True)]:
    print(d, m, calc(d, m))
```
::: solution
The original's output, which is our test:

```text
3 False 7.5
7 False 17.5
10 False 20.5
3 True 6.0
10 True 16.4
```

The price formula is written twice (once for members, once not), and the discount twice more. Splitting the days into "first week" and "later" removes the inner `if` altogether:

```python
DAILY_RATE = 2.50          # pounds per day for the first week
LATER_RATE = 1.00          # pounds per day after the first week
RATE_CHANGE_DAY = 7
MEMBER_DISCOUNT = 0.20     # members pay 20% less

def hire_cost(days, is_member):
    """Return the cost in pounds of hiring a bike for a whole number of days."""
    first_week = min(days, RATE_CHANGE_DAY)
    later_days = max(days - RATE_CHANGE_DAY, 0)
    cost = first_week * DAILY_RATE + later_days * LATER_RATE
    if is_member:
        cost = cost * (1 - MEMBER_DISCOUNT)
    return round(cost, 2)

for days, is_member in [(3, False), (7, False), (10, False), (3, True), (10, True)]:
    print(days, is_member, hire_cost(days, is_member))
```

Output:

```text
3 False 7.5
7 False 17.5
10 False 20.5
3 True 6.0
10 True 16.4
```

Identical results. Other improvements: `if m == True:` became `if is_member:`; the comment explaining the single-letter names disappeared, because the names now explain themselves; and the test cases include the boundary $7$ days, where the two rates meet.
:::
:::

::: exercise Review a program {level=3}
Act as a code reviewer for the mystery function `f` at the start of this chapter. Write at least five review comments, each naming a problem, saying why it matters, and suggesting a fix. Which comment would you make first, and why?
::: solution
Possible comments:

1. **Names.** `f`, `l`, `t`, `c`, `a`, `r`, `x` tell the reader nothing; the function cannot be understood without decoding it. Rename (`above_average_passes`, `results`, `total`, …).
2. **Magic number.** `40` appears twice with no explanation. Use a constant `PASS_MARK`.
3. **Duplication.** The pass test is written twice and the list is scanned twice; if the pass rule changes, both must change. Collect the passes once.
4. **One function, three jobs.** Filtering, averaging and selecting are mixed together. Extract `passed` and `mean_mark`, which can then be tested and reused separately.
5. **No docstring.** The caller cannot tell what the function returns (names? pairs?) or what happens with an empty list.
6. **Unclear edge case.** When nobody passes, `a` is set to $0$; this works only because the second loop then finds no passes either. A comment or a clearer structure should make that intention visible.
7. **Tests.** There are none. Before any refactoring, add tests for the typical case, an empty list and a list where nobody passes.

The first comment to make is probably the last one: without tests, none of the other improvements can be made safely ([[#thm-refactor]]). Among the readability comments, names come first, because every other problem is harder to see while the names hide what the code means. A good review is specific, explains *why*, and is kind: it comments on the code, not the person.
:::
:::

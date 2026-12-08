You have written a program that asks for the user's age and tells them how old they will be next year. You test it with `15` and it works. Then you hand it to a friend, who types `fifteen`:

```console
$ python3 age.py
How old are you? fifteen
Traceback (most recent call last):
  File "age.py", line 1, in <module>
    age = int(input("How old are you? "))
ValueError: invalid literal for int() with base 10: 'fifteen'
```

The program has crashed, and the message it leaves behind means nothing to your friend. Nothing is wrong with your arithmetic. What is missing is any plan for the world outside the program: people who type words where numbers belong, files that have been moved, data with a gap in it, a network that drops out. A program that works only when everything goes right is not finished.

This chapter is about making programs **robust**: checking data before using it, reacting sensibly when something goes wrong, and, when the problem cannot be fixed, stopping with a message that says clearly what happened. Python's tools for this are **validation** and **exceptions**, with the statements `try`, `except`, `else`, `finally` and `raise`.

## Three kinds of error {#sec-kinds}

It helps to separate the ways a program can go wrong, because each is found and fixed differently.

::: definition Syntax, runtime and logic errors {#def-error-kinds}
- A **syntax error** breaks the rules of the language, such as a missing colon or bracket. Python refuses to run the program at all and reports a `SyntaxError` with the line.
- A **runtime error** happens while the program is running: an operation cannot be carried out with the values it was given, such as dividing by zero, converting `"fifteen"` to a number or opening a file that does not exist. In Python a runtime error is signalled by an **exception**.
- A **logic error** lets the program run to the end but produces the wrong result, such as using `>` instead of `>=` or adding the wrong variable. No message appears; only testing reveals it.
:::

This chapter is about runtime errors. Syntax errors are found the moment you run the program, and logic errors are the subject of [[programming-techniques/debugging-strategies]] and [[programming-techniques/testing-and-validation]].

::: definition Exception {#def-exception}
An **exception** is an object that Python creates when an operation fails, describing what went wrong. Creating it is called **raising** the exception. A raised exception stops the normal flow of the program: Python abandons the current line and looks for code that has said it will **handle** (or **catch**) that kind of exception. If there is none in the current function, the function ends at once and the search continues in its caller, and so on up the call stack. If no code handles it, the program stops and prints a **traceback**: the chain of calls that led to the error, and the exception's type and message.
:::

Each exception has a **type**, which tells you the kind of problem, and a **message** with the details. You will meet these types again and again:

| type | raised when | example |
|---|---|---|
| `ValueError` | a value of the right type is unsuitable | `int("3.5")` |
| `TypeError` | an operation is applied to the wrong type | `"3" + 4`, `len(5)` |
| `ZeroDivisionError` | dividing by zero | `1 / 0` |
| `IndexError` | a list or string index is out of range | `[1, 2][2]` |
| `KeyError` | a dictionary has no such key | `{"a": 1}["b"]` |
| `NameError` | a variable name has not been defined | `total + 1` before `total = …` |
| `FileNotFoundError` | a file to be opened does not exist | `open("nofile.txt")` |

The tracer below runs a short program with a fault in it. Step through: the error appears at the exact line that caused it, and nothing after that line runs.

::: widget tracer
code: groups = [[4, 6, 8], [], [5]] | for g in groups: |     total = sum(g) |     print("mean:", total / len(g)) | print("all done")
vars: g; total
caption: Step through. The first group has mean 6.0, but the second group is empty, so `total / len(g)` divides 0 by 0 and Python raises `ZeroDivisionError` on line 4. The program stops there: the third group is never processed and "all done" is never printed. One bad item has cost us all the items after it.
:::

::: example Reading a traceback {#ex-traceback}
This program crashes. Read the traceback from the bottom up and say what went wrong, where, and how the program got there.

```python
def mean(numbers):
    return sum(numbers) / len(numbers)

def report(groups):
    for name in groups:
        print(name, mean(groups[name]))

report({"Year 10": [4, 6, 8], "Year 11": []})
```
::: solution
Output:

```text
Year 10 6.0
Traceback (most recent call last):
  File "report.py", line 8, in <module>
    report({"Year 10": [4, 6, 8], "Year 11": []})
  File "report.py", line 6, in report
    print(name, mean(groups[name]))
  File "report.py", line 2, in mean
    return sum(numbers) / len(numbers)
ZeroDivisionError: division by zero
```

The **last line** says *what*: a division by zero. The line above it says *where*: line 2, inside `mean`. Reading further up gives the *route*: `mean` was called from `report` at line 6, which was called from the main program at line 8. Together they tell the story: `report` called `mean` with the empty list for Year 11. (Recent versions of Python also underline the failing part of each line with `~` and `^` marks.) Whose fault is it? `mean` has the precondition "the list is not empty" ([[programming-techniques/structured-programming#def-interface]]), and `report` broke it. We fix this properly in [[#ex-mean-raise]].
:::
:::

## Validation: checking before you use {#sec-validation}

The first defence is to check data as it enters the program, before anything depends on it.

::: definition Validation {#def-validation}
**Validation** is checking that input data is sensible and acceptable before it is processed. Common checks:

- **presence check**: something has been entered (not empty);
- **type check**: the data is of the right kind (a whole number, a date);
- **range check**: a number lies between limits (an age from $0$ to $120$);
- **length check**: text has an acceptable number of characters (a password of at least $8$);
- **format check**: text follows a pattern (a postcode, an email address with one `@`);
- **lookup check**: the value is one of a list of allowed values (`"S"`, `"M"`, `"L"`).

Validation cannot check that data is *correct* — a user who is 15 can type `16` — only that it is *reasonable*.
:::

Checking that data is correct, for example by asking the user to type an email address twice, is called **verification** of the data. The two words are easy to mix up, and [[programming-techniques/testing-and-validation]] returns to the difference.

::: algorithm Input validation loop {#alg-validation-loop}
```text
FUNCTION AskValid(prompt)
    value ← INPUT(prompt)
    WHILE value fails a check
        OUTPUT a message saying what is wrong and what is wanted
        value ← INPUT(prompt)
    ENDWHILE
    RETURN value
ENDFUNCTION
```
:::

The loop keeps asking until the input passes, and it always tells the user *what* was wrong. Step through it in the tracer below. The program performs a range check, but no type check — watch what happens to the third input.

::: widget tracer
code: age = int(input("Age (0-120)? ")) | while age < 0 or age > 120: |     print("Please type an age from 0 to 120.") |     age = int(input("Age (0-120)? ")) | print("Thank you. Age:", age)
inputs: 150; -3; fifteen
vars: age
caption: The inputs are 150, −3 and then the word "fifteen". The range check catches the first two and asks again, but `int("fifteen")` fails before any check can look at it, and the program stops with a `ValueError`. A range check is only possible once we know we have a number: the type check must come first.
:::

How do we check that a string is a whole number *before* calling `int`? We could examine each character, but the rules are surprisingly fiddly: `int` accepts `" 42 "` (spaces around it) and `"-7"`, but rejects `"4 2"`, `"3.5"` and the empty string. Writing our own check risks disagreeing with `int` itself. There is a better way: let `int` try, and deal with the failure if it comes.

## Catching exceptions with try and except {#sec-try}

::: definition The try statement {#def-try}
```python
try:
    # statements that might raise an exception
except SomeError:
    # runs only if one of those statements raised SomeError
```

Python runs the `try` block. If no exception is raised, the `except` block is skipped. If a statement in the `try` block raises an exception of the named type (or a more specific type belonging to it), the rest of the `try` block is abandoned and the `except` block runs instead; the program then carries on after the whole statement. An exception of any other type is not caught here and continues up the call stack.
:::

Writing `except ValueError as err:` gives the exception object the name `err`, so the handler can print its message.

::: example A whole-number input that never crashes {#ex-ask-int}
Write a function `ask_whole_number(prompt, low, high)` that asks until the user types a whole number from `low` to `high`, and returns it. Show a session where the user types `fifteen`, then `-3`, then `15`.
::: solution
The type check is done by trying `int` and catching `ValueError`; the range check comes second, once we know we have a number.

```python
def ask_whole_number(prompt, low, high):
    """Ask until the user types a whole number from low to high; return it."""
    while True:
        text = input(prompt)
        try:
            value = int(text)
        except ValueError:
            print("Please type a whole number, for example 15.")
            continue
        if low <= value <= high:
            return value
        print("Please type a number from", low, "to", high, end=".\n")

age = ask_whole_number("How old are you? ", 0, 120)
print("Next year you will be", age + 1)
```

A session (what the user typed is after each `?`):

```text
How old are you? fifteen
Please type a whole number, for example 15.
How old are you? -3
Please type a number from 0 to 120.
How old are you? 15
Next year you will be 16
```

This is a `while True` loop with one exit, the `return`, and one `continue`; it is short enough that both are easy to see. Every message says what is wanted, not just "Error". Notice that the `try` block contains only the one line that can fail: if we had put the range check inside it too, a bug in that code could be hidden by the `except`.
:::
:::

Two styles of defensive programming are worth naming. **Look before you leap** checks first: `if key in prices: cost = prices[key]`. **Easier to ask forgiveness than permission** tries and catches: `try: cost = prices[key]` / `except KeyError: …`. Python programmers usually prefer the second when the check would duplicate what the operation does anyway (as with `int`), or when something could change between the check and the use (a file could be deleted after you check that it exists and before you open it). Both are fine when they make the code clear.

::: warning Never catch everything
A bare `except:` (or `except Exception:`) catches *every* error, including the ones you did not expect:

```python
def safe_mean(numbers):
    try:
        return sum(numbrs) / len(numbers)
    except:
        return 0

print(safe_mean([4, 6, 8]))
```

Output:

```text
0
```

The answer should be $6.0$. The misspelt name `numbrs` raises a `NameError`, which the bare `except` silently turns into $0$: a bug in the program has been disguised as a valid result. Always name the exceptions you expect (`except ZeroDivisionError:`), keep the `try` block small, and let unexpected exceptions crash the program with a traceback, which is exactly what you need to find the bug.
:::

::: quiz
Which values of `text` make `int(text)` raise `ValueError`? Choose all that apply.
- [x] `"3.5"`
- [ ] `" 42 "`
- [ ] `"-7"`
- [x] `""`
- [x] `"4 2"`
::: solution
`int` accepts an optional sign and digits, with spaces allowed around the whole thing, so `" 42 "` gives $42$ and `"-7"` gives $-7$. A decimal point, an empty string and a space in the middle are all rejected with `ValueError`. (To accept `"3.5"`, use `float`.) Rules like these are why it is safer to let `int` decide than to write your own check.
:::
:::

## else and finally {#sec-else-finally}

The `try` statement has two more optional parts.

::: definition else and finally {#def-else-finally}
```python
try:
    # might fail
except SomeError:
    # runs if the try block raised SomeError
else:
    # runs if the try block finished without any exception
finally:
    # runs last in every case: success, handled error, or an error that is passed on
```
:::

`else` holds the code that should run only if the risky part succeeded — keeping it out of the `try` block, so its own errors are not caught by mistake. `finally` holds **clean-up** code that must happen whatever went wrong: closing a file, releasing a connection, saving a log line. It runs even if the exception is not handled here and is about to travel up to the caller, and even if the `try` block `return`s.

::: example Following the flow {#ex-flow}
Predict the output.

```python
def show(x):
    try:
        print("A")
        y = 10 / x
        print("B")
    except ZeroDivisionError:
        print("C")
    else:
        print("D", y)
    finally:
        print("E")
    print("F")

show(5)
show(0)
```
::: solution
For `show(5)` nothing goes wrong: `A`, `B`, then `else` prints `D 2.0`, then `finally` prints `E`, then `F`. For `show(0)` the division fails: `A` is printed, `B` is skipped, the handler prints `C`, `else` is skipped, `finally` prints `E`, and the program carries on to `F`.

Output:

```text
A
B
D 2.0
E
F
A
C
E
F
```
:::
:::

For files, Python offers a shorter way to guarantee clean-up: `with open(name) as f:` closes the file when the block ends, however it ends ([[python-2/files]]). It does the same job as a `finally` that calls `f.close()`. Use `with` for files; use `finally` for any other clean-up that must always happen.

::: example Processing a file with bad lines {#ex-file}
A file `scores.txt` should contain one whole number per line, but people have typed into it:

```text
12
7
seven

30
4.5
```

Write a function that adds up the valid lines and counts the bad ones, and a main program that copes with the file being missing.
::: solution
There are two different failures, so we handle them at two different levels. A bad line is handled *inside* the loop, so one bad line does not stop the others. A missing file is handled by the *caller*, which knows what to tell the user.

```python
with open("scores.txt", "w") as f:
    f.write("12\n7\nseven\n\n30\n4.5\n")

def total_scores(filename):
    """Return (total, bad) for a file with one whole number per line."""
    total = 0
    bad = 0
    with open(filename) as f:
        for line in f:
            try:
                total = total + int(line)
            except ValueError:
                bad = bad + 1
    return total, bad

for name in ["scores.txt", "score.txt"]:
    try:
        total, bad = total_scores(name)
    except FileNotFoundError:
        print(name, "- file not found")
    else:
        print(name, "- total", total, "with", bad, "lines skipped")
    finally:
        print("finished with", name)
```

Output:

```text
scores.txt - total 49 with 3 lines skipped
finished with scores.txt
score.txt - file not found
finished with score.txt
```

The valid lines give $12 + 7 + 30 = 49$; `"seven"`, the empty line and `"4.5"` are skipped. (`int` ignores the newline at the end of each line, but an empty line is just `"\n"`, which is not a number.) The function `total_scores` does not catch `FileNotFoundError`: it cannot know what the right response is — ask for another name? give up? — so it lets the exception travel to the caller, which decides.
:::
:::

## Raising your own exceptions {#sec-raise}

So far Python has raised the exceptions. Your own functions can raise them too, with the `raise` statement, and this is how a function should react when it is given input that breaks its contract.

::: definition raise {#def-raise}
`raise ValueError("message")` creates an exception of type `ValueError` with the given message and raises it at once. The function stops, and the exception travels up the call stack exactly as if Python had raised it, until some `except` handles it or the program stops with a traceback.
:::

Why raise an exception rather than print a message or return a special value such as `-1` or `None`? Because the function usually does not know what should happen next: a function deep inside a program should not print to the screen (the program might be a web page or a game), and a special return value is easily ignored by a caller who forgets to check it. An exception cannot be ignored: either some caller handles it deliberately, or the program stops and says why.

::: example Refusing an impossible withdrawal {#ex-withdraw}
Write `withdraw(balance, amount)` that returns the new balance, but raises `ValueError` with a helpful message if the amount is not positive or is more than the balance. Use it in a loop that reports refusals and carries on.
::: solution
```python
def withdraw(balance, amount):
    """Return the new balance after taking amount out.

    Raises ValueError if amount is not positive or is more than balance.
    """
    if amount <= 0:
        raise ValueError("amount must be positive, got " + str(amount))
    if amount > balance:
        raise ValueError("cannot withdraw " + str(amount) + " from " + str(balance))
    return balance - amount

balance = 50
for amount in [20, -5, 100, 30]:
    try:
        balance = withdraw(balance, amount)
        print("took", amount, "- balance now", balance)
    except ValueError as err:
        print("refused:", err)
```

Output:

```text
took 20 - balance now 30
refused: amount must be positive, got -5
refused: cannot withdraw 100 from 30
took 30 - balance now 0
```

The function checks its preconditions **first**, before changing anything, so a refused withdrawal leaves the balance exactly as it was. The docstring lists the exceptions it can raise: they are part of its interface. And `withdraw` never prints: the caller decides how to report a refusal.
:::
:::

Choose the exception type that describes the problem: `ValueError` for an unsuitable value, `TypeError` for the wrong type, `KeyError` or `IndexError` for something missing from a collection. Programs that need to tell their own errors apart can define new exception types with a class, such as `class InsufficientFunds(Exception): pass`; classes are the subject of [[object-oriented-programming]].

::: example A mean that refuses empty lists {#ex-mean-raise}
Make `mean` from [[#ex-traceback]] check its precondition, and make `report` handle an empty group by printing "no data" without stopping.
::: solution
```python
def mean(numbers):
    """Return the mean of a non-empty list. Raises ValueError if it is empty."""
    if len(numbers) == 0:
        raise ValueError("mean of an empty list")
    return sum(numbers) / len(numbers)

def report(groups):
    for name in groups:
        try:
            print(name, mean(groups[name]))
        except ValueError:
            print(name, "no data")

report({"Year 10": [4, 6, 8], "Year 11": [], "Year 12": [5]})
```

Output:

```text
Year 10 6.0
Year 11 no data
Year 12 5.0
```

Without the check, `mean([])` would still fail, but with `ZeroDivisionError: division by zero`, which talks about the *implementation* (a division) rather than the *problem* (no data). A good error message describes the problem in the caller's terms.
:::
:::

::: quiz
A function `load_settings(filename)` cannot find its file. What is usually the best behaviour?
- [ ] Print "Error!" and return `None`.
- [ ] Catch every exception and return an empty dictionary without saying anything.
- [x] Let `FileNotFoundError` (or a clearer exception it raises itself) reach a caller that knows whether to use defaults, ask the user or stop.
- [ ] Call `quit()` to end the program at once.
::: solution
A low-level function cannot know what the program as a whole should do about a missing file: a game might use default settings, an installer might ask the user, a test should fail. Raising an exception passes the decision up to code that knows. Printing and returning `None` hides the problem from the program; silently returning defaults hides it from everyone; quitting removes every caller's chance to recover.
:::
:::

## Failing safely {#sec-fail-safe}

Putting the pieces together gives a small set of principles for robust programs.

::: theorem Principles of robust code {#thm-robust}
1. **Validate at the edges.** Check data where it enters the program — user input, files, network messages — and turn bad data into clear messages or exceptions there.
2. **Check preconditions and raise.** A function given input that breaks its contract raises an exception that names the problem, before changing anything.
3. **Handle where you can decide.** Catch an exception only in code that knows what to do about it; elsewhere, let it travel up.
4. **Catch narrowly.** Name the exception types you expect and keep each `try` block to the lines that can raise them.
5. **Clean up always.** Use `with` or `finally` so files and other resources are released whether or not an error occurs.
6. **Fail loudly, not silently.** If the program cannot continue correctly, stop with a message that says what went wrong; never carry on with invented data.
:::

::: proof
These are design principles rather than a mathematical result, so "why it works" is an argument, not a proof. Validating at the edges means the rest of the program can rely on its data, so each function needs fewer checks. Raising before changing anything means a failed operation leaves the program in the same valid state as before. Handling only where a decision can be made keeps error-recovery code in one place instead of scattering half-handled errors through the program. Narrow handlers ensure that only *expected* failures are handled, so unexpected ones — usually bugs — still produce tracebacks. And a program that stops with a clear message can be fixed, whereas a program that silently continues with wrong data can do real damage before anyone notices.
:::

::: application When an exception is not handled
Large systems apply these principles at every level. A web server catches any exception from one request, logs the traceback for the developers and sends the user a polite error page, while the other requests carry on. Software for aircraft and medical devices goes further: it is analysed to show which exceptions are possible at all, and every one has a planned response. The history note below shows what can happen when a single exception has no handler.
:::

::: history
On 4 June 1996, the first flight of the European Ariane 5 rocket ended about 40 seconds after launch, when the rocket veered off course and was destroyed. The cause was traced to software reused from Ariane 4 in the inertial reference system. One routine converted a 64-bit floating-point number related to the rocket's horizontal velocity into a 16-bit integer. On Ariane 4 the value always fitted; Ariane 5 was faster, the value was too large, and the conversion raised an operand error exception. That conversion had been left without a handler, so the exception shut the system down — and the backup system, running the same software, had failed in the same way a moment earlier. The inquiry's report recommended, among other things, that software be tested with realistic data for the new rocket and that every assumption about the ranges of values be checked and documented: preconditions, in our language.
:::

## Where this leads

The next chapter, [[programming-techniques/data-formats]], reads CSV and JSON files, where missing values and malformed lines are the normal case and these techniques are used constantly. [[programming-techniques/debugging-strategies]] reads tracebacks in more depth, and [[programming-techniques/testing-and-validation]] tests error handling on purpose, with *erroneous* test data chosen to trigger each exception. In [[object-oriented-programming/encapsulation]] objects use `raise` to refuse changes that would make their data invalid, and in [[databases-and-sql/integrity-and-privacy]] the database itself refuses data that breaks its rules.

::: summary
- **Syntax errors** stop a program from starting, **runtime errors** raise **exceptions** while it runs, and **logic errors** give wrong answers silently.
- An unhandled exception travels up the call stack and stops the program with a **traceback**: read it from the bottom (what), then upwards (where and how).
- **Validation** checks input before use: presence, type, range, length, format and lookup checks. It shows data is reasonable, not that it is correct.
- `try` / `except` handles named exceptions; `else` runs if nothing went wrong; `finally` always runs and is for clean-up.
- Keep `try` blocks small and `except` clauses narrow; a bare `except` hides bugs.
- Functions **raise** exceptions (`raise ValueError("…")`) when their preconditions are broken, before changing anything, and list them in the docstring.
- Handle an exception where the program can decide what to do; elsewhere let it travel. Fail loudly with a clear message rather than continue with bad data.
:::

## Exercises

::: exercise Name the exception {level=1}
Which exception does each line raise?

(a) `int("2.0")` (b) `["a", "b", "c"][3]` (c) `{"x": 1}["y"]` (d) `"Score: " + 10` (e) `10 % 0` (f) `prnt("hi")`
::: solution
(a) `ValueError`: a string, but not one `int` accepts. (b) `IndexError`: indices are $0$, $1$, $2$. (c) `KeyError: 'y'`. (d) `TypeError`: a string cannot be joined to an integer (use `str(10)`). (e) `ZeroDivisionError`: `%` also divides. (f) `NameError: name 'prnt' is not defined`.
:::
:::

::: exercise Which check? {level=1}
Name the validation check needed for each rule. (a) A username must not be empty. (b) A shoe size must be from $1$ to $15$. (c) A school year must be one of 7, 8, 9, 10, 11. (d) A UK phone number must be 11 digits starting with 0. (e) A password must have at least 10 characters.
::: solution
(a) Presence check. (b) Type check (a number) followed by a range check. (c) Lookup check against the allowed list (a range check from $7$ to $11$ also works if the input is known to be a whole number). (d) A format check (which includes the length, and a type check that every character is a digit). (e) Length check.
:::
:::

::: exercise Predict the output {level=1 check="17"}
What does this program print? (Enter the last number printed.)

```python
values = ["4", "x", "10"]
total = 0
for v in values:
    try:
        total = total + int(v)
    except ValueError:
        print("skipped", v)
    finally:
        total = total + 1
print(total)
```
::: solution
`"4"`: total $4$, then `finally` adds $1$: $5$. `"x"`: `int` fails, prints `skipped x`, `finally` adds $1$: $6$. `"10"`: total $16$, `finally`: $17$.

Output:

```text
skipped x
17
```

The `finally` block runs for every value, including the bad one, so $1$ is added three times. A common slip is to forget the extra $1$ for `"x"` and answer $16$.
:::
:::

::: exercise A hidden bug {level=2}
A student wrote this to find the largest number in a list, returning `None` for an empty list. It returns `None` for `[3, 9, 4]` too. Find the bug, and explain why the bare `except` made it hard to find.

```python
def largest(xs):
    try:
        best = xs[0]
        for x in xs:
            if x > best:
                best = x
        return bset
    except:
        return None

print(largest([3, 9, 4]))
```
::: solution
Output:

```text
None
```

The last line of the `try` block misspells `best` as `bset`. That raises `NameError: name 'bset' is not defined` — for *every* list — and the bare `except` turns it into `None`, the very value the student meant for "empty list". The program gives no hint that anything went wrong. Fix: correct the name, test for the empty list directly, and use no `try` at all:

```python
def largest(xs):
    if len(xs) == 0:
        return None
    best = xs[0]
    for x in xs:
        if x > best:
            best = x
    return best

print(largest([3, 9, 4]), largest([]))
```

Output:

```text
9 None
```

Now a typo would produce a traceback that points straight at it. (If you do want `try` here, catch only `IndexError`, the error `xs[0]` raises for an empty list.)
:::
:::

::: exercise Count the prompts {level=2 check="4"}
`ask_whole_number("Mark? ", 0, 100)` from [[#ex-ask-int]] is given the inputs `"", "101", "ninety", "90"` in that order. Which messages are printed, and how many times is the prompt `Mark? ` shown? (Enter the number of prompts.)
::: solution
`""`: `int("")` raises `ValueError` → "Please type a whole number, for example 15." `"101"`: a number but out of range → "Please type a number from 0 to 100." `"ninety"`: `ValueError` → the whole-number message again. `"90"`: accepted and returned. The prompt is shown **4** times, once per input.
:::
:::

::: exercise Raise on bad input {level=2}
Write `bmi(mass_kg, height_m)` that returns $\text{mass}/\text{height}^2$ rounded to one decimal place, raising `ValueError` with a clear message if either value is not positive or the height is over $3$ metres. Test it with one valid call and two invalid ones, catching the exceptions and printing their messages.
::: solution
```python
def bmi(mass_kg, height_m):
    """Return body mass index to 1 d.p.

    Raises ValueError if mass or height is not positive, or height is over 3 m.
    """
    if mass_kg <= 0:
        raise ValueError("mass must be positive, got " + str(mass_kg))
    if height_m <= 0 or height_m > 3:
        raise ValueError("height must be between 0 and 3 metres, got " + str(height_m))
    return round(mass_kg / height_m ** 2, 1)

for m, h in [(60, 1.7), (60, 170), (-2, 1.5)]:
    try:
        print(bmi(m, h))
    except ValueError as err:
        print("Error:", err)
```

Output:

```text
20.8
Error: height must be between 0 and 3 metres, got 170
Error: mass must be positive, got -2
```

The second test catches a very common real mistake: height typed in centimetres. Without the range check the function would return $0.0$ — a plausible-looking wrong answer.
:::
:::

::: exercise Average of a file {level=2 check="9.75"}
A file holds one temperature per line. Write `average_temperature(filename)` that ignores lines that are not numbers (use `float`), raises `ValueError("no valid readings")` if no line is valid, and returns the mean of the valid readings. What does it return for a file with the lines `12.5`, `n/a`, `8`, `ERR`, `11.5` and `7`? (Enter the mean.)
::: solution
```python
with open("temps.txt", "w") as f:
    f.write("12.5\nn/a\n8\nERR\n11.5\n7\n")

def average_temperature(filename):
    """Return the mean of the numeric lines of a file.

    Raises FileNotFoundError if there is no such file,
    and ValueError if no line holds a number.
    """
    readings = []
    with open(filename) as f:
        for line in f:
            try:
                readings.append(float(line))
            except ValueError:
                pass
    if len(readings) == 0:
        raise ValueError("no valid readings")
    return sum(readings) / len(readings)

print(average_temperature("temps.txt"))
```

Output:

```text
9.75
```

The valid readings are $12.5, 8, 11.5, 7$, with sum $39$ and mean $39/4 = 9.75$. The `pass` statement means "do nothing": the bad line is simply skipped. A missing file is not caught, so `FileNotFoundError` reaches the caller.
:::
:::

::: exercise The order of events {level=3}
Predict the exact output, then check it. Pay attention to where each exception is caught.

```python
def inner(x):
    try:
        print("inner start", x)
        return 10 // x
    finally:
        print("inner finally", x)

def outer(x):
    try:
        result = inner(x)
    except ZeroDivisionError:
        print("outer caught")
        result = -1
    print("outer result", result)

outer(2)
outer(0)
```
::: solution
For `outer(2)`: `inner` prints `inner start 2`, computes `10 // 2 = 5` and starts to return it, but `finally` runs first and prints `inner finally 2`; then `outer` prints `outer result 5`. For `outer(0)`: `inner start 0`, then `10 // 0` raises `ZeroDivisionError`. `inner` has no `except`, but its `finally` still runs (`inner finally 0`) before the exception leaves `inner`; `outer` catches it, prints `outer caught`, sets `result` to $-1$ and prints `outer result -1`.

Output:

```text
inner start 2
inner finally 2
outer result 5
inner start 0
inner finally 0
outer caught
outer result -1
```

`finally` runs both when a function returns normally and when an exception passes through it.
:::
:::

::: exercise Explain every problem {level=3}
Write `password_problems(pw)` that returns a list of strings, one for each rule the password breaks: at least $10$ characters; at least one digit; at least one letter; no spaces. An acceptable password gives an empty list. Then write a loop that asks for a password until it is acceptable, printing every problem each time. Why is returning a list of problems better here than raising an exception at the first problem?
::: solution
```python
def password_problems(pw):
    """Return a list of the password rules that pw breaks."""
    problems = []
    if len(pw) < 10:
        problems.append("use at least 10 characters")
    has_digit = False
    has_letter = False
    for ch in pw:
        if ch.isdigit():
            has_digit = True
        if ch.isalpha():
            has_letter = True
    if not has_digit:
        problems.append("include a digit")
    if not has_letter:
        problems.append("include a letter")
    if " " in pw:
        problems.append("do not use spaces")
    return problems

for pw in ["cat", "my long phrase", "tiger7lemon2"]:
    print(pw, password_problems(pw))
```

Output:

```text
cat ['use at least 10 characters', 'include a digit']
my long phrase ['include a digit', 'do not use spaces']
tiger7lemon2 []
```

The loop is then `pw = input("Password: ")` / `while password_problems(pw):` / print each problem / ask again. Here bad input is *expected* — it is the normal case while a user is choosing a password — and the user benefits from seeing all the problems at once rather than fixing them one at a time. Exceptions are for situations a function cannot handle; a validation function whose whole job is to find problems should report them as its result. (Real password rules are a security decision: length matters more than character mix, and many services now check passwords against lists of ones that have leaked.)
:::
:::

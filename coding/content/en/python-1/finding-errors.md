Here is a program that should count the vowels in the word "education". There are five: e, u, a, i and o.

```python
word = "education"
for letter in word:
    vowels = 0
    if letter in "aeiou":
        vowels = vowels + 1
print("Vowels:", vowels)
```

Output:

```text
Vowels: 0
```

No error message, no crash — just a wrong answer, given with complete confidence. Something in these six lines is not doing what we meant, and the computer cannot tell us what, because it does not know what we meant. Finding out is our job.

Every programmer, from a beginner to someone who has written software for thirty years, spends a large part of their time finding and fixing mistakes. Mistakes in programs are called **bugs**, and removing them is called **debugging**. It is not a sign that you are bad at programming; it *is* programming. This chapter gathers together everything you have learnt about errors in this course: the three kinds of error, how to read Python's error messages, the messages you will meet most often, and a calm, step-by-step method for tracking down the bugs that give no message at all — including the one above.

## Three kinds of error {#sec-kinds}

::: definition Syntax, runtime and logic errors {#def-error-kinds}
- A **syntax error** is a line that is not correctly formed Python — a missing colon, bracket or quotation mark, a misspelt keyword, wrong indentation. Python checks the whole program before running it, so a syntax error stops the program **before any of it runs**.
- A **runtime error** happens while the program is running: a line is correctly formed, but it asks for something impossible, such as dividing by zero, using a name that has no value, or joining a string and a number. The program **stops at that line**; the lines before it have already run.
- A **logic error** is a mistake in what the program does: it runs to the end without any message, but the result is **wrong**. Logic errors are the hardest to find, because Python cannot see them.
:::

The vowel counter has a logic error. A missing colon would be a syntax error, and `print(10 / 0)` would be a runtime error. Knowing which kind you are facing tells you where to start: for the first two kinds, Python points to the line; for the third, you must investigate.

::: quiz
A program prints three lines of correct output and then stops with `ZeroDivisionError: division by zero`. What kind of error is it?
- [ ] a syntax error
- [x] a runtime error
- [ ] a logic error
- [ ] it cannot be an error, because some output appeared
::: solution
The program started running and produced some output, so it was not a syntax error (those stop the program before anything runs). It then stopped with an error message at the line that divided by zero: a runtime error. A logic error would give no message at all.
:::
:::

## Reading an error message {#sec-traceback}

When a runtime error happens, Python prints a **traceback**. Here is one:

```python
names = ["Ava", "Ben", "Chen"]
for i in range(4):
    print(names[i])
```

```text
Ava
Ben
Chen
Traceback (most recent call last):
  File "names.py", line 3, in <module>
    print(names[i])
          ~~~~~^^^
IndexError: list index out of range
```

::: algorithm Reading a traceback {#alg-traceback}
```text
1. Read the LAST line first. Before the colon is the kind of error
   (IndexError); after it, what went wrong in words.
2. Read the "File ..., line N" line above it: the error happened on line N.
3. Look at the copy of that line, and at the ^ or ~ marks under it,
   which point to the part of the line that failed.
4. Ask: what were the values of the variables on that line at that moment?
5. Find out WHY they had those values. The cause may be on an earlier line.
```
:::

For this traceback: an `IndexError` happened on line 3, at `names[i]`. The list has 3 items, so its indices are 0, 1 and 2 ([[python-1/lists#thm-list-index]]). The output shows that `Ava`, `Ben` and `Chen` were printed, so the loop failed on its fourth time round, when `i` was 3. Step 5 takes us to line 2: `range(4)` gives one value too many. The fix is `range(3)` — or better `range(len(names))`, or best of all `for name in names:`, which cannot go past the end.

Syntax errors look a little different: there is no "Traceback" line, just the file, the line number, the line itself with a `^` mark, and the message. Python's guess about the position is usually right, but sometimes the real mistake is on the line **before** the one it reports — a bracket opened on line 1 and never closed may only be noticed on line 2.

## The messages you will meet most {#sec-messages}

The same few messages make up most errors in short programs. These are the exact messages from Python 3.14; older versions say the same things in slightly fewer words.

| message | kind | usual cause | example |
|---|---|---|---|
| `SyntaxError: expected ':'` | syntax | missing colon after `if`, `elif`, `else`, `while`, `for` | `if age >= 13` |
| `SyntaxError: unterminated string literal` | syntax | missing closing quote | `print("Hello)` |
| `SyntaxError: '(' was never closed` | syntax | missing closing bracket | `total = (3 + 4 * 2` |
| `SyntaxError: invalid syntax. Maybe you meant '==' …` | syntax | `=` used in a condition | `elif x = 4:` |
| `IndentationError: expected an indented block …` | syntax | block not indented after a colon | `for` line followed by an unindented line |
| `IndentationError: unindent does not match …` | syntax | lines of a block indented by different amounts | 4 spaces on one line, 2 on the next |
| `NameError: name '…' is not defined` | runtime | misspelt name, or used before it is assigned | `print(scor)` |
| `TypeError: can only concatenate str (not "int") to str` | runtime | joining a string and a number with `+` | `"Lives: " + lives` |
| `ValueError: invalid literal for int() …` | runtime | `int` given text that is not a whole number | `int("ten")` |
| `IndexError: list index out of range` | runtime | index too big (often off by one) | `names[3]` for a 3-item list |
| `ZeroDivisionError: division by zero` | runtime | dividing by a variable that is 0 | mean of an empty list |
| `AttributeError: … has no attribute '…'` | runtime | misspelt method, or a method the type does not have | `word.uper()`, `names.add("Ava")` |

Python often adds a helpful guess: `NameError: name 'scor' is not defined. Did you mean: 'score'?`, or for a misspelt keyword, `SyntaxError: invalid syntax. Did you mean 'while'?`. Read the whole message — it is trying to help.

::: example Two syntax errors {#ex-syntax}
Find and fix the errors.

```python
age = 15
if age >= 13
    print("Teenager")
for i in range(3):
print(i)
```

::: solution
Python reports one error at a time. First:

```text
  File "teen.py", line 2
    if age >= 13
                ^
SyntaxError: expected ':'
```

After adding the colon, it reports the second:

```text
  File "teen.py", line 5
    print(i)
    ^^^^^
IndentationError: expected an indented block after 'for' statement on line 4
```

Fixed:

```python
age = 15
if age >= 13:
    print("Teenager")
for i in range(3):
    print(i)
```

Output:

```text
Teenager
0
1
2
```

Every line that ends with a colon must be followed by an indented block. Most syntax errors in short programs are a missing colon, quote or bracket, or indentation — check those first.
:::
:::

::: example A runtime error with an empty list {#ex-runtime}
This program works for a list of scores, but crashes for an empty one. Explain and fix.

```python
scores = []
total = 0
for s in scores:
    total = total + s
print("Average:", total / len(scores))
```

::: solution
```text
Traceback (most recent call last):
  File "average.py", line 5, in <module>
    print("Average:", total / len(scores))
                      ~~~~~~^~~~~~~~~~~~~
ZeroDivisionError: division by zero
```

With no scores, `len(scores)` is 0, and nothing can be divided by 0. The line is correct Python — the problem only shows up with this particular data, which is typical of runtime errors. The fix is to decide what the program should do in that case and check for it first:

```python
if len(scores) == 0:
    print("No scores yet.")
else:
    print("Average:", total / len(scores))
```

Testing with empty input, zero and other "edge" values finds runtime errors like this before users do.
:::
:::

## Finding logic errors {#sec-logic}

A logic error gives no message, so we must find it ourselves. The idea behind every method is the same: **compare what the program actually does with what it should do, step by step, until you find the first place they differ.** The bug is there.

::: algorithm Debugging a logic error {#alg-debug}
```text
1. Reproduce: find a small input that gives a wrong answer,
   and work out by hand what the right answer is.
2. Look inside: trace the program on that input, with a trace table
   or with extra print lines showing the variables.
3. Compare each step with what you expected, and find the FIRST step
   where they differ. The bug is on that line or just before it.
4. Fix one thing, run again on the same input, and check the answer.
5. Test again with other inputs, so the fix has not broken anything else.
```
:::

### Method 1: a trace table

Back to the vowel counter. A smaller input makes the trace shorter, so we try the word "code", which has 2 vowels.

::: widget tracer
code: word = "code" | for letter in word: |     vowels = 0 |     if letter in "aeiou": |         vowels = vowels + 1 | print("Vowels:", vowels)
vars: letter; vowels
caption: Step through the buggy vowel counter on "code" and watch `vowels` in the trace table: 0, then 1 after the "o", then back to 0 at the next letter, then 1 after the "e". The answer printed is 1, not 2. The first step that goes wrong is the one where `vowels` drops back to 0 — and the line that does it is `vowels = 0`, which runs every time round the loop.
:::

The trace table shows it plainly: `vowels` is set back to 0 at the start of **every** iteration, so it can never count past 1, and the final answer only says whether the last letter was a vowel. "education" ends in n, so it printed 0. The setting-up line belongs *before* the loop — set up once, change many times, as in [[python-1/while-loops]]:

```python
word = "education"
vowels = 0
for letter in word:
    if letter in "aeiou":
        vowels = vowels + 1
print("Vowels:", vowels)
```

Output:

```text
Vowels: 5
```

### Method 2: print the variables

A trace table on paper is slow for long loops. Instead, let the program tell you what it is doing: add a temporary `print` that shows the variables inside the loop.

```python
word = "education"
for letter in word:
    vowels = 0
    if letter in "aeiou":
        vowels = vowels + 1
    print("DEBUG letter:", letter, "vowels:", vowels)
print("Vowels:", vowels)
```

Output:

```text
DEBUG letter: e vowels: 1
DEBUG letter: d vowels: 0
DEBUG letter: u vowels: 1
DEBUG letter: c vowels: 0
DEBUG letter: a vowels: 1
DEBUG letter: t vowels: 0
DEBUG letter: i vowels: 1
DEBUG letter: o vowels: 1
DEBUG letter: n vowels: 0
Vowels: 0
```

After the d, `vowels` goes back to 0 although we had already counted the e: the count is being thrown away. Start debug lines with a label such as `DEBUG` and include the variable names, so they are easy to read and easy to find and delete afterwards. This is the Python version of watching a variable's display on the Scratch stage.

::: example The wrong average {#ex-average}
This program prints an average of 10.0 for scores out of 10 — suspicious, since most of the scores are lower than 10. Find the bug.

```python
scores = [8, 9, 7, 10, 6]
total = 0
for s in scores:
    total = total + s
average = total / 4
print("Average:", average)
```

::: solution
Output:

```text
Average: 10.0
```

**Reproduce and expect:** the scores add up to 40 and there are 5 of them, so the average should be 8.0. **Look inside:** printing `total` after the loop shows 40, which is right, so the loop is fine and the bug must be later. **Compare:** line 5 divides by 4, but there are 5 scores. Someone wrote the program for a list of four and then added a score. **Fix:** `average = total / len(scores)`, which prints `Average: 8.0` and stays right however many scores there are. Numbers typed straight into the code, such as this 4, are a common source of bugs; let the program work them out instead.
:::
:::

### Method 3: explain it out loud

Many programmers keep a small toy on their desk — traditionally a rubber duck — and when they are stuck, they explain their program to it, line by line: "This line sets `vowels` to 0. Then for each letter… oh." Saying exactly what each line does forces you to read what you **wrote** rather than what you **meant**, and very often the bug appears halfway through the explanation. A friend works even better than a duck; it is fine to ask for help, and explaining the problem clearly is the best way to ask.

::: warning Do not change things at random
When a program does not work, it is tempting to change something — anything — and run it again, hoping. This rarely works, and it often adds new bugs on top of the old one. Change one thing at a time, and only when you have a reason to think it is the cause. If a change does not help, **undo it** before trying the next idea. And once the program works, run your tests again: a fix in one place can break something somewhere else.
:::

## Common logic errors to look for first {#sec-common}

Most logic errors in short programs are one of a handful of kinds. When a program gives a wrong answer, check these first.

- **Off by one:** a `range` that stops one too early or one too late, or an index one too big ([[python-1/for-loops-and-range#sec-off-by-one]]).
- **Wrong comparison at a boundary:** `>` where `>=` was needed. Test exactly on the boundary value.
- **Setting up inside the loop:** a counter or total set to 0 inside the loop instead of before it, as in the vowel counter.
- **Missing brackets:** `a + b + c / 3` instead of `(a + b + c) / 3`.
- **Forgetting to convert input:** `input` gives a string, so `"7" != 7` is `True`, and `"12" + "3"` is `"123"`.
- **Order of conditions:** in an `if … elif`, a looser condition first catches cases meant for a later branch.
- **Indentation in the wrong place:** a line inside a loop that should run once after it, or the other way round.

::: quiz
A program should count the marks of 40 or more in `[40, 39, 65, 40, 90]`. It prints 2. Which line is most likely to be wrong?
- [ ] `count = 0`
- [ ] `for m in marks:`
- [x] `if m > 40:`
- [ ] `print(count)`
::: solution
There are four marks of 40 or more (40, 65, 40 and 90), and the program found only 2: the two 40s were missed. That points straight at the boundary: `m > 40` is false for exactly 40. The condition should be `m >= 40`. Choosing test data that includes the boundary value is what made the bug visible.
:::
:::

::: example One of each {#ex-three-bugs}
This program should print the total and the average of three prices in pounds. It contains a syntax error, a runtime error and a logic error. Find and fix them in the order Python reveals them.

```python
prices = [2.50, 1.20, 3.00]
total = 0
for p in prices
    total = total + p
average = total / 2
print("Total: £" + total)
print("Average:", average)
```

::: solution
**First run** — a syntax error, before anything runs:

```text
  File "prices.py", line 3
    for p in prices
                   ^
SyntaxError: expected ':'
```

Add the colon. **Second run** — a runtime error on line 6:

```text
Traceback (most recent call last):
  File "prices.py", line 6, in <module>
    print("Total: £" + total)
          ~~~~~~~~~~~^~~~~~~
TypeError: can only concatenate str (not "float") to str
```

`total` is a float and cannot be joined to a string with `+`. Use an f-string. **Third** — no message, but checking the answer by hand shows the logic error: there are 3 prices, but line 5 divides by 2. The fixed program:

```python
prices = [2.50, 1.20, 3.00]
total = 0
for p in prices:
    total = total + p
average = total / len(prices)
print(f"Total: £{total:.2f}")
print(f"Average: £{average:.2f}")
```

Output:

```text
Total: £6.70
Average: £2.23
```

The logic error was only found because we worked out the expected answer, $6.70 \div 3 \approx 2.23$, and compared. Python fixed none of the three for us, but it pointed straight at two of them.
:::
:::

::: history
Engineers called faults "bugs" long before computers — Thomas Edison used the word in letters in the 1870s. The most famous computer bug was a real one: on 9 September 1947 the team running the Harvard Mark II computer found a moth trapped in one of its relays, removed it and taped it into their logbook with the note "First actual case of bug being found." Grace Hopper, who worked on the Mark II and went on to create some of the first compilers, loved to tell the story, and the logbook page is now kept at the Smithsonian's National Museum of American History. A couple of years later, at Cambridge, Maurice Wilkes was writing programs for the EDSAC computer and later recalled the moment he realised that a good part of the rest of his life would be spent finding errors in his own programs. Every programmer since has made the same discovery.
:::

## Where this leads

You now have the whole toolkit of a beginning programmer: printing, variables, numbers, strings, input, decisions, loops, lists — and a method for fixing what goes wrong. The next course, [[python-2]], adds functions, which split a program into small named pieces that can each be tested on their own, and its chapter [[python-2/testing-your-code]] shows how to choose test data and check programs automatically. [[algorithms-1/tracing-algorithms]] uses trace tables to understand and repair unfamiliar algorithms, and for older students [[programming-techniques/debugging-strategies]] covers debuggers, assertions and finding a bug by halving.

::: summary
- **Syntax errors** stop the program before it runs; **runtime errors** stop it at the failing line; **logic errors** give wrong answers with no message.
- Read a traceback **from the bottom**: the kind of error and what went wrong, then the line number and the marked part of the line. The cause may be on an earlier line.
- Learn the common messages: `SyntaxError`, `IndentationError`, `NameError`, `TypeError`, `ValueError`, `IndexError`, `ZeroDivisionError`, `AttributeError`.
- To find a logic error: reproduce it with a small input, work out the right answer by hand, look inside with a **trace table** or **debug prints**, and find the first step that differs.
- Explain your code aloud, line by line. Change one thing at a time, and undo changes that do not help.
- Check the usual suspects first: off by one, boundaries, setting up inside a loop, brackets, unconverted input, the order of conditions, indentation.
:::

## Exercises

::: exercise Which kind? {level=1}
Say whether each is a syntax error, a runtime error or a logic error.
(a) `print("Hi"` (b) `print(10 / 0)` (c) a program meant to add 1 to 10 that uses `range(1, 10)` and prints 45 (d) `int("five")` (e) `while x > 0` with no colon.

::: solution
(a) syntax — the bracket is never closed. (b) runtime — `ZeroDivisionError`. (c) logic — it runs without complaint but gives 45 instead of 55, because `range(1, 10)` stops at 9. (d) runtime — `ValueError`. (e) syntax — `expected ':'`.
:::
:::

::: exercise Read the traceback {level=1}
What went wrong, on which line, and what is the most likely fix?

```text
Traceback (most recent call last):
  File "game.py", line 4, in <module>
    print("Score: " + score)
          ~~~~~~~~~~^~~~~~~
TypeError: can only concatenate str (not "int") to str
```

::: solution
On line 4, the program tried to join the string `"Score: "` and the integer in `score` with `+`, which is not allowed. Fix: `print("Score:", score)`, `print("Score: " + str(score))` or `print(f"Score: {score}")`.
:::
:::

::: exercise Fix the syntax {level=1}
Find all three syntax errors and write the corrected program.

```python
name = input("Name: )
if name == "Sam"
    print("Hi Sam!")
else:
print("Hello stranger")
```

::: solution
Line 1 is missing the closing quote of the prompt; line 2 is missing its colon; line 5 is not indented under `else:`. Corrected:

```python
name = input("Name: ")
if name == "Sam":
    print("Hi Sam!")
else:
    print("Hello stranger")
```
:::
:::

::: exercise The total that is too small {level=2 check="2"}
What does this program print? Explain the bug and fix it. (Enter the number printed by the buggy program.)

```python
nums = [3, 5, 2]
for n in nums:
    total = 0
    total = total + n
print("Total:", total)
```

::: solution
It prints `Total: 2`. `total = 0` is inside the loop, so it is reset at the start of every iteration and the final value is just the last number, 2. Move `total = 0` above the `for` line; the program then prints `Total: 10`.
:::
:::

::: exercise Boundary bug {level=2 check="2"}
This program should count the marks of 40 or more. Trace it on `[40, 39, 65, 40, 90]`, say what it prints, and fix it. (Enter what the buggy program prints.)

```python
marks = [40, 39, 65, 40, 90]
count = 0
for m in marks:
    if m > 40:
        count = count + 1
print(count)
```

::: solution
| `m` | `m > 40`? | `count` |
|---|---|---|
| 40 | False | 0 |
| 39 | False | 0 |
| 65 | True | 1 |
| 40 | False | 1 |
| 90 | True | 2 |

It prints `2`, but four marks are 40 or more. "40 or more" is `m >= 40`; with that fix it prints `4`.
:::
:::

::: exercise The strange times table {level=2}
This program should print the 7 times table from `1 x 7 = 7` to `12 x 7 = 84`. It runs without errors, but its output starts `1 x 7 = 8` and ends `11 x 7 = 18`. Find both logic errors.

```python
table = 7
for n in range(1, 12):
    print(n, "x", table, "=", n + table)
```

::: solution
The calculation uses `+` instead of `*`, so it prints `n + 7`. And `range(1, 12)` stops at 11, an off-by-one error. Fixed:

```python
table = 7
for n in range(1, 13):
    print(n, "x", table, "=", n * table)
```

This prints twelve lines from `1 x 7 = 7` to `12 x 7 = 84`. Checking the first and last lines of the output against what you expect is often enough to find both kinds of bug.
:::
:::

::: exercise The game that never ends {level=3}
In this guessing game, the player types 7, the right answer, but the program keeps saying "Wrong" for ever. Explain why, using what you know about `input`, and fix it.

```python
secret = 7
guess = input("Guess: ")
while guess != secret:
    guess = input("Wrong, guess again: ")
print("Got it!")
```

::: solution
`input` returns a string, so `guess` is `"7"` while `secret` is the integer `7`. A string is never equal to a number — `"7" != 7` is `True` — so the loop condition is always true. There is no error message, because comparing a string with a number is allowed; it just always gives "not equal". It is a logic error. Fix by converting both inputs:

```python
secret = 7
guess = int(input("Guess: "))
while guess != secret:
    guess = int(input("Wrong, guess again: "))
print("Got it!")
```

A debug line such as `print("DEBUG", repr(guess), repr(secret))` would have shown `'7' 7`: the quotes around one value and not the other give the game away.
:::
:::

::: exercise Debug a program of your own {level=3}
Take a program you wrote earlier in this course that works. Ask a friend to introduce **one** small bug into it without telling you where — changing `>=` to `>`, moving a line in or out of a loop, changing a range, or deleting a conversion. Then find it, using the method in [[#alg-debug]]: choose an input, work out the right answer by hand, and use a trace table or debug prints to find the first step that differs. Write down what you tried, in order. Swap roles and repeat.

::: solution
Answers will differ. A good record looks like this: "Input `[3, 8, 5]`, expected largest 8, got 5. Added `print('DEBUG', x, largest)` in the loop. The output showed `largest` changing to 5 after 8, so the comparison was wrong: it said `if x < largest:` instead of `>`. Changed it back, ran again: 8. Tested `[8, 3, 5]` and `[-2, -9]`: 8 and −2, both right." What matters is that each step is based on evidence — what the program actually did — rather than on guessing, and that the fix is tested on more than one input.
:::
:::

Every game needs a score. In Scratch you made a variable called `score`, used `set score to 0` when the green flag was clicked, and `change score by 1` each time the cat caught a fish. The stage showed the score going up: 0, 1, 2, 3. The block program had to *remember* a number, and change it as the game went on.

Python programs need to remember things too: a player's name, the number of lives left, the total of a shopping bill. In this chapter we learn how a Python program stores a value under a name, how it changes that value, and how to follow exactly what every name holds at every moment by drawing a **trace table** — the most useful tool there is for understanding a program you did not write, or one that does not do what you expected.

## Giving a value a name {#sec-naming}

Here is the Scratch scoreboard idea in Python:

```python
score = 0
print("Score:", score)
score = score + 10
print("Score:", score)
score = score + 5
print("Score:", score)
```

Output:

```text
Score: 0
Score: 10
Score: 15
```

The line `score = 0` does the job of `set score to 0`. The line `score = score + 10` does the job of `change score by 10`. And `print("Score:", score)` shows the value — notice that `score` has **no quotes**, so Python prints the number stored under that name, not the word "score".

::: definition Variable and assignment {#def-variable}
A **variable** is a name that refers to a value stored in the computer's memory. An **assignment statement**

```text
name = expression
```

works out the value of the expression on the right and then makes the name on the left refer to that value. If the name did not exist yet, the assignment creates it; if it did, its old value is replaced.
:::

A helpful picture is a **labelled box**: the variable is the label, the value is what is in the box. `score = 0` puts `0` in a box labelled `score`. Each later assignment to `score` takes the old value out and puts a new one in; a variable holds exactly one value at a time.

::: example Using variables in messages {#ex-name-age}
What does this program print?

```python
name = "Maya"
age = 12
print("Hello,", name)
print(name, "is", age, "years old.")
print("Next year", name, "will be", age + 1)
```

::: solution
Output:

```text
Hello, Maya
Maya is 12 years old.
Next year Maya will be 13
```

`name` holds a string and `age` holds a number. Wherever the name appears *without* quotes, Python uses its value. In the last line `age + 1` is worked out as `13`, but `age` itself is still `12` — reading a variable never changes it. Change the first two lines to your own name and age, and every message changes with them: that is the point of using variables instead of typing the values into each line.
:::
:::

## Assignment is not "equals" {#sec-not-equals}

In mathematics, $x = x + 1$ is nonsense: no number is equal to itself plus one. In Python, `x = x + 1` is perfectly sensible, because `=` does not mean "is equal to". It means "**becomes**" or "is given the value".

::: theorem Right side first, then store {#thm-assignment}
To carry out `name = expression`, Python

1. works out the expression on the right, using the values the variables have **at that moment**; then
2. stores the result under the name on the left.

So `score = score + 10` reads the old value of `score`, adds `10`, and stores the answer back in `score`.
:::

::: proof
This is how Python is defined, but we can check it with a small experiment. If Python stored first and calculated afterwards, `score = score + 10` with `score` holding `0` would make no sense: there would be no value to add to. Running the scoreboard program gives `10` and then `15`, exactly what "old value plus 10, then store" predicts.
:::

Because the right side is worked out first, a variable on the right must already exist. Using a name before anything has been stored in it is an error:

```python
total = 0
total = totl + 5
```

```text
Traceback (most recent call last):
  File "bank.py", line 2, in <module>
    total = totl + 5
            ^^^^
NameError: name 'totl' is not defined. Did you mean: 'total'?
```

Python has never seen a variable called `totl`, so it cannot read its value. A `NameError` almost always means a misspelt name, or a variable used before the line that creates it.

::: warning The name goes on the left
Assignment only works one way round. The name being changed goes on the **left** of `=`, and the value on the right. `5 = x` does not mean the same as `x = 5`; it is an error:

```text
  File "test.py", line 1
    5 = x
    ^
SyntaxError: cannot assign to literal here. Maybe you meant '==' instead of '='?
```

The message mentions `==`, which is Python's sign for "is equal to?". You will meet it in [[python-1/decisions-with-if]]. Until then, read `=` aloud as "becomes": `x = 5` is "x becomes 5".
:::

## Changing a variable {#sec-changing}

Programs change variables all the time: a score goes up, lives go down, coins double. Python has a short way to write "change a variable using its own value".

::: definition Augmented assignment {#def-augmented}
The **augmented assignment** operators combine an operation with assignment:

| short form | means | Scratch block |
|---|---|---|
| `x += 3` | `x = x + 3` | `change x by 3` |
| `x -= 3` | `x = x - 3` | `change x by -3` |
| `x *= 3` | `x = x * 3` | (no single block) |
:::

::: example Lives and coins {#ex-lives}
What does this program print?

```python
lives = 3
lives -= 1
coins = 10
coins += 25
coins *= 2
print("Lives:", lives, "Coins:", coins)
```

::: solution
Output:

```text
Lives: 2 Coins: 70
```

`lives` goes from `3` to `2`. `coins` starts at `10`, becomes `10 + 25 = 35`, then `35 * 2 = 70`. The order matters: doubling first and then adding 25 would give `45`.
:::
:::

When one variable is assigned from another, the value is **copied** at that moment. The two variables are not tied together afterwards:

```python
a = 5
b = a
a = 8
print(a, b)
```

Output:

```text
8 5
```

`b = a` puts a copy of `5` in `b`. Changing `a` later does not reach back and change `b`. (Lists, in [[python-1/lists]], behave in a surprising way here; for numbers and strings, the copy picture is right.)

::: quiz
After these lines run, what are the values of `x` and `y`?

```python
x = 7
y = x
x = 2
```
- [ ] `x` is 2, `y` is 2
- [x] `x` is 2, `y` is 7
- [ ] `x` is 7, `y` is 2
- [ ] `x` is 7, `y` is 7
::: solution
`y = x` copies the value `7` into `y`. Then `x = 2` changes only `x`. So `x` is `2` and `y` is still `7`; `print(x, y)` would show `2 7`.
:::
:::

## Trace tables {#sec-trace-tables}

With two or three variables changing, it is easy to lose track. Programmers keep track with a table.

::: definition Trace table {#def-trace-table}
A **trace table** records the values of a program's variables as the program runs. It has one column for each variable (and often one for output), and one row for each line that is carried out. A cell is filled in when that line changes the variable; an empty cell means "no change".
:::

::: algorithm Making a trace table {#alg-trace}
```text
1. Draw a column for the line number, one column per variable,
   and an Output column.
2. Start at the first line of the program.
3. Work out what the line does, using the latest value in each column.
4. Write any new value in that variable's column, on a new row,
   and anything printed in the Output column.
5. Move to the next line and repeat from step 3 until the program ends.
```
:::

The key to step 3 is "the latest value": look up each column to find the lowest filled-in cell. Do not do the arithmetic in your head and skip rows — the point of the table is that every step is written down, so a mistake can be found.

::: example Tracing four assignments {#ex-trace-four}
Trace this program and give its output.

```python
x = 4
y = x * 3
x = y - x
y = y + x
print(x, y)
```

::: solution
| line | `x` | `y` | output |
|---|---|---|---|
| 1 | 4 | | |
| 2 | | 12 | |
| 3 | 8 | | |
| 4 | | 20 | |
| 5 | | | `8 20` |

Line 2 uses `x` = 4, so `y` = 12. Line 3 uses the latest `y` (12) and the latest `x` (4): `x` = 8. Line 4 uses `y` = 12 and the *new* `x` = 8, giving `y` = 20. Running the program confirms it:

```text
8 20
```
:::
:::

::: widget tracer
code: a = 3 | b = a + 4 | a = b * 2 | b = a - b | print(a, b)
vars: a; b
caption: Before you press anything, draw your own trace table for this program on paper. Then step through it and compare. The highlighted line is the one about to run; the table below the program fills in one row per step. Which value of `a` does line 4 use — the 3 from line 1, or the newer one?
:::

### Swapping two variables

A classic puzzle shows why trace tables are worth the effort. We want to swap the contents of two cups.

::: example A swap that goes wrong {#ex-bad-swap}
This program is meant to swap the drinks, so that `cup_a` holds juice and `cup_b` holds milk. What does it print, and why?

```python
cup_a = "milk"
cup_b = "juice"
cup_a = cup_b
cup_b = cup_a
print(cup_a, cup_b)
```

::: solution
| line | `cup_a` | `cup_b` | output |
|---|---|---|---|
| 1 | milk | | |
| 2 | | juice | |
| 3 | juice | | |
| 4 | | juice | |
| 5 | | | `juice juice` |

Output:

```text
juice juice
```

Line 3 pours juice into cup A, and the milk is lost: nothing holds it any more. When line 4 copies cup A into cup B, cup A already holds juice.
:::
:::

With real cups you would use a third, empty cup. Programs do the same.

::: example Swapping with a spare {#ex-swap}
Fix the swap.

::: solution
```python
cup_a = "milk"
cup_b = "juice"
spare = cup_a
cup_a = cup_b
cup_b = spare
print(cup_a, cup_b)
```

Output:

```text
juice milk
```

| line | `cup_a` | `cup_b` | `spare` | output |
|---|---|---|---|---|
| 1 | milk | | | |
| 2 | | juice | | |
| 3 | | | milk | |
| 4 | juice | | | |
| 5 | | milk | | |
| 6 | | | | `juice milk` |

The milk is kept safe in `spare` before cup A is overwritten. Python also has a shortcut, `cup_a, cup_b = cup_b, cup_a`, which works out both values on the right first and then stores them both — the right-side-first rule again. It is worth knowing, but understand the version with a spare variable first: many other languages need it.
:::
:::

## Choosing names {#sec-names}

Python is strict about what a name may look like, and people are fussy about what it *should* look like.

::: theorem Rules for variable names {#thm-name-rules}
A variable name in Python

1. may contain letters, digits and the underscore `_`, but **no spaces** or other symbols such as `-`, `!` or `.`;
2. must **not start with a digit**;
3. must not be one of Python's **keywords**, the words that already mean something in the language, such as `if`, `for`, `while`, `class`, `and`, `True`;
4. is **case-sensitive**: `score`, `Score` and `SCORE` are three different variables.
:::

Breaking the rules gives a `SyntaxError`. `my score = 0` fails because of the space, `2nd_place = "Leo"` because it starts with a digit, and `class = "7B"` because `class` is a keyword. Python has about 35 keywords, and most editors colour them differently, which is a good warning sign.

Within the rules, choose names that say **what the value means**. Compare

```python
a = 24
b = a * 7
```

with

```python
hours_per_day = 24
hours_per_week = hours_per_day * 7
```

Both work, but the second explains itself. Python programmers write names in lower case with underscores between words (`high_score`, `lives_left`); this style is called **snake_case**. Very short names such as `x`, `i` or `n` are fine for counters and quick maths, where they are traditional, but anything a reader needs to understand deserves a real name.

::: quiz
Which of these is a valid Python variable name?
- [ ] `player-name`
- [ ] `3lives`
- [x] `score_2`
- [ ] `for`
::: solution
`score_2` uses only letters, a digit and an underscore and does not start with a digit, so it is valid. `player-name` contains a minus sign (Python would read it as `player` minus `name`), `3lives` starts with a digit, and `for` is a keyword.
:::
:::

## What kind of value? {#sec-types}

A variable can hold a whole number, a number with a decimal point, or a piece of text, and Python keeps track of which. The function `type` tells us:

```python
print(type(12))
print(type(2.5))
print(type("12"))
print(12 + 3)
print("12" + "3")
```

Output:

```text
<class 'int'>
<class 'float'>
<class 'str'>
15
123
```

`int` (integer) means a whole number, `float` a number with a decimal point, and `str` a string. The last two lines show why the difference matters: `12 + 3` adds numbers, but `"12" + "3"` joins two pieces of text side by side, giving the string `123`. A value in quotes is text, even if it looks like a number. The next two chapters, [[python-1/numbers-and-arithmetic]] and [[python-1/strings]], look at each kind in detail.

::: example Sharing sweets {#ex-sweets}
Twenty sweets are shared equally between four friends. Write a program, with well-named variables, that prints how many each friend gets and how many are left over. Trace it.

::: solution
```python
sweets = 20
friends = 4
each = sweets // friends
print("Each friend gets", each)
sweets = sweets - each * friends
print("Sweets left:", sweets)
```

Output:

```text
Each friend gets 5
Sweets left: 0
```

| line | `sweets` | `friends` | `each` | output |
|---|---|---|---|---|
| 1 | 20 | | | |
| 2 | | 4 | | |
| 3 | | | 5 | |
| 4 | | | | `Each friend gets 5` |
| 5 | 0 | | | |
| 6 | | | | `Sweets left: 0` |

The `//` sign is whole-number division, which gives `5` rather than `5.0`; [[python-1/numbers-and-arithmetic]] explains it. Try changing `sweets` to 23: the program then prints `Each friend gets 5` and `Sweets left: 3`, with no other changes needed.
:::
:::

::: history
The idea of a named, changeable value is as old as programming. FORTRAN, the first widely used high-level language, released by IBM in 1957, wrote assignment with `=`, as Python does, so a statement like `I = I + 1` puzzled mathematicians from the start. The designers of ALGOL 60 chose `:=` instead, read "becomes", to make the difference from equality clear, and languages descended from it, such as Pascal, kept that symbol. C, and later Python, went back to `=` for assignment and used `==` for "is equal to?". So when you read `x = x + 1` as "x becomes x plus 1", you are reading it the way the ALGOL designers wanted everyone to.
:::

## From Scratch to Python

If you have built games in Scratch, most of this chapter is a new way of writing something you already do. The table lines up the blocks with the Python that does the same job.

| Scratch | Python | what happens |
|---|---|---|
| `make a variable` called `score` | (nothing: the first assignment creates it) | a new labelled box appears |
| `set score to 0` | `score = 0` | the box now holds 0 |
| `change score by 1` | `score += 1` | the box holds one more than before |
| `change score by -1` | `score -= 1` | the box holds one less |
| `say (score)` | `print(score)` | the value is shown |
| the variable display on the stage | a trace table, or a `print` | you can watch the value change |

There are two differences worth noticing. First, Python has no "make a variable" button: a variable exists from the moment a value is first assigned to it, which is why using it before then gives a `NameError`. Second, in Scratch you could watch a variable's display on the stage update while the game ran. In Python nothing is shown unless you print it. When a program does something unexpected, the quickest way to see inside it is to add a temporary line such as `print("score is", score)`, run it, and remove the line once you understand what is happening. [[python-1/finding-errors]] turns this into a method.

::: intuition Boxes or name tags?
The "labelled box" picture of a variable is the right one for this course. Programmers who go further learn a slightly different picture for Python: the values live in memory on their own, and a variable is a **name tag** tied to one of them. `b = a` then ties a second tag to the same value, and `a = 8` moves the `a` tag to a new value, leaving `b` where it was. For numbers and strings the two pictures always give the same answers, so use whichever helps you. The name-tag picture becomes important when two names share one list, in [[python-1/lists]].
:::

## Try it yourself

Write a shop receipt program. Make variables for the prices of three things you might buy — say a sandwich, a drink and an apple — using sensible names such as `sandwich_price`. Make a variable `total` that starts at `0`, and add each price to it with `+=`, printing the item and the running total each time. At the end, make a variable `paid` holding the amount handed over and print the change.

Before you run the program, draw a trace table for it. Then run it and compare. If your table and the output disagree, find the line where they first differ: either your table or your program has a mistake there, and working out which one is exactly the skill this chapter is about. Finally, change one of the prices and run it again. Only one line needs changing, because the price is stored in one place and every calculation uses the variable.

## Where this leads

Variables are in every program from now on. The next chapter, [[python-1/numbers-and-arithmetic]], calculates with them; [[python-1/input-and-output]] fills them with whatever the user types; and the loops in [[python-1/while-loops]] change them again and again, which is where trace tables become essential. Lists, in [[python-1/lists]], let one variable hold many values. The trace tables here are the same ones that [[algorithms-1/tracing-algorithms]] uses to follow searches and sorts.

::: summary
- A **variable** is a name for a value. `name = expression` works out the right side first and then stores it under the name; this is **assignment**.
- Read `=` as "**becomes**". `score = score + 10` uses the old value of `score` and stores the new one.
- A variable holds one value at a time; assigning replaces it. Copying one variable into another copies the value at that moment.
- `x += 3`, `x -= 3` and `x *= 3` are short for changing `x` using its own value — like Scratch's `change x by`.
- A **trace table** has a column per variable and a row per step. Fill it in line by line, always using the latest value.
- Names: letters, digits and `_`, no spaces, no digit first, no keywords, capitals matter. Choose names that say what the value means, in snake_case.
- Values have types: `int`, `float` and `str`. Text in quotes is a string even if it looks like a number.
:::

## Exercises

::: exercise Predict and check {level=1}
What does this program print?

```python
a = 10
b = 3
a = a + b
print(a, b)
b = a * 2
print(a, b)
```

::: solution
```text
13 3
13 26
```

Line 3 makes `a` = 13; `b` is still 3. Line 5 makes `b` = 13 × 2 = 26, using the new `a`.
:::
:::

::: exercise Valid or not? {level=1}
For each name, say whether Python accepts it, and if not, why: `high_score`, `HighScore`, `top-score`, `lives3`, `3lives`, `while`, `_spare`.

::: solution
`high_score` — valid (and the usual Python style). `HighScore` — valid, but it is a different variable from `highscore`, and Python programmers usually keep capitals for other things. `top-score` — not valid: the `-` is read as minus. `lives3` — valid. `3lives` — not valid: starts with a digit. `while` — not valid: it is a keyword. `_spare` — valid: an underscore is allowed at the start.
:::
:::

::: exercise Fix the NameError {level=1}
This program stops with `NameError: name 'Points' is not defined`. Explain and fix it.

```python
points = 50
points = Points + 10
print(points)
```

::: solution
Names are case-sensitive: the variable created on line 1 is `points`, with a small p, and `Points` is a different name that has never been given a value. Fix line 2 to `points = points + 10` (or `points += 10`); the program then prints `60`.
:::
:::

::: exercise Trace it {level=2 check="7"}
Draw a trace table for this program and give the final value of `b`. (Enter the final value of `b`.)

```python
a = 3
b = a + 4
a = b * 2
b = a - b
print(a, b)
```

::: solution
| line | `a` | `b` | output |
|---|---|---|---|
| 1 | 3 | | |
| 2 | | 7 | |
| 3 | 14 | | |
| 4 | | 7 | |
| 5 | | | `14 7` |

Line 4 uses `a` = 14 and `b` = 7, so `b` = 14 − 7 = 7. The program prints `14 7`. You can check your table step by step in the tracer figure above.
:::
:::

::: exercise Piggy bank {level=2}
Write a program that starts with `savings = 20`, adds £5 pocket money three times (one line each), prints the savings, then takes away £12 for a book and prints the savings again. Label each output.

::: solution
```python
savings = 20
print("Start:", savings)
savings = savings + 5
savings = savings + 5
savings = savings + 5
print("After 3 weeks:", savings)
savings = savings - 12
print("After buying a book:", savings)
```

Output:

```text
Start: 20
After 3 weeks: 35
After buying a book: 23
```

`savings += 5` and `savings -= 12` would do the same job. Three identical lines are a sign that a loop would help; [[python-1/for-loops-and-range]] shows how.
:::
:::

::: exercise Why only juice? {level=2}
Explain, using a trace table, why this program prints `7 7` instead of swapping the values, and write a corrected version.

```python
x = 3
y = 7
x = y
y = x
print(x, y)
```

::: solution
| line | `x` | `y` | output |
|---|---|---|---|
| 1 | 3 | | |
| 2 | | 7 | |
| 3 | 7 | | |
| 4 | | 7 | |
| 5 | | | `7 7` |

Line 3 overwrites `x` before its value 3 has been saved anywhere, so it is lost. Corrected:

```python
x = 3
y = 7
spare = x
x = y
y = spare
print(x, y)
```

This prints `7 3`. (`x, y = y, x` also works.)
:::
:::

::: exercise Rotate three {level=3}
Three variables hold `a = 1`, `b = 2`, `c = 3`. Using one spare variable and plain assignments (no `a, b, c = …`), make `a` hold 2, `b` hold 3 and `c` hold 1. Give the program, its output and a trace table.

::: solution
Save `a` first, then shift each value along, then put the saved value at the end:

```python
a = 1
b = 2
c = 3
spare = a
a = b
b = c
c = spare
print(a, b, c)
```

Output:

```text
2 3 1
```

| line | `a` | `b` | `c` | `spare` | output |
|---|---|---|---|---|---|
| 1 | 1 | | | | |
| 2 | | 2 | | | |
| 3 | | | 3 | | |
| 4 | | | | 1 | |
| 5 | 2 | | | | |
| 6 | | 3 | | | |
| 7 | | | 1 | | |
| 8 | | | | | `2 3 1` |

The order of lines 5 and 6 matters: `a = b` must happen before `b` is overwritten.
:::
:::

::: exercise Doubling up {level=3 check="64"}
Without running it, trace this program and give its output. Then check by running it. (Enter the number printed.)

```python
n = 2
n *= n
n += n
n *= n
print(n)
```

::: solution
| line | `n` | output |
|---|---|---|
| 1 | 2 | |
| 2 | 4 | |
| 3 | 8 | |
| 4 | 64 | |
| 5 | | `64` |

`n *= n` means `n = n * n`, so 2 becomes 4; `n += n` means `n = n + n`, so 4 becomes 8; then 8 × 8 = 64. In each line both uses of `n` on the right are the *old* value, because the right side is worked out before anything is stored.
:::
:::

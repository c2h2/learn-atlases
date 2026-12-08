A cinema charges £4 for children under 12, £5 for people aged 65 or over, and £8 for everyone else. Kemi writes a function to work out the price, tries it, and it works:

```python
def ticket_price(age):
    if age < 12:
        return 4
    elif age > 65:
        return 5
    else:
        return 8

print(ticket_price(7))
print(ticket_price(30))
print(ticket_price(80))
```

Output:

```text
4
8
5
```

A child, an adult and a senior: all three prices are right, so the program is finished — isn't it? On the cinema's first day, a 65-year-old customer is charged £8 instead of £5. Look again at the second condition: `age > 65` is false when `age` is exactly 65. The rule says "65 *or over*", so it should be `age >= 65`.

Kemi did test her program. The trouble is that she chose tests that could not find this bug: 7, 30 and 80 are all comfortably inside their groups. The bug lives at the **edge** between two groups, and only a test *at* the edge can catch it. This chapter is about testing deliberately: choosing test data that is likely to find bugs, checking results automatically so that tests can be run again after every change, and making programs that cope when a user types something unexpected.

## What testing is for {#sec-why}

::: definition Testing {#def-testing}
**Testing** means running a program (or one function) with chosen inputs and comparing what it actually does with what it **should** do — the **expected result**, worked out beforehand from the specification, not from the program. A **test case** is one input together with its expected result. A **test plan** is a list of test cases, chosen to cover the different kinds of input the program must handle.
:::

Two words in that definition matter most. **Beforehand**: if you run the program first and then decide that its answer looks right, you will tend to believe it, bugs and all. **Specification**: the expected result comes from what the program is *supposed* to do — here, the cinema's price list — not from reading the code.

No set of tests can prove that a program has no bugs, because there are usually far too many possible inputs to try them all. What good tests do is find as many bugs as possible with as few cases as possible. As the computer scientist Edsger Dijkstra put it, testing can show the presence of bugs, but never their absence. That is why choosing the cases well matters so much.

## Choosing test data {#sec-data}

Exam boards and programmers sort test data into a few kinds. Each kind finds a different sort of bug.

::: definition Normal, boundary and erroneous data {#def-test-data}
- **Normal data** is typical, sensible input that the program should accept and handle: an age of 30.
- **Boundary data** is input at the edges of a range or a group, and just either side of each edge: ages 11 and 12, 64 and 65. Some syllabuses call the values at the very ends of what is allowed (0 and 120, say) **extreme data**.
- **Erroneous data** is input the program should reject or handle without crashing: an age of `-5`, `200`, or the word `twelve`. Some syllabuses split this into **invalid** data (the right type but out of range, such as `-5`) and **erroneous** data (the wrong type entirely, such as `twelve`).
:::

Why boundaries? Because the commonest mistakes in conditions are writing `<` instead of `<=` (or `>` instead of `>=`), and being one out at the end of a `range` — exactly the off-by-one errors you met in [[python-1/for-loops-and-range]]. Each of these mistakes changes the program's behaviour at *one* value only, the boundary, and normal data never goes near it.

::: example A test plan for the cinema {#ex-plan}
Write a test plan for `ticket_price`, run it on Kemi's version, and fix the bug it finds.

::: solution
The price changes at 12 and at 65, so we test on both sides of each change, plus a normal value in each group and the smallest age that makes sense.

| test | age | kind | expected | Kemi's result | pass? |
|---|---|---|---|---|---|
| 1 | 7 | normal (child) | 4 | 4 | yes |
| 2 | 30 | normal (adult) | 8 | 8 | yes |
| 3 | 80 | normal (senior) | 5 | 5 | yes |
| 4 | 11 | boundary: oldest child | 4 | 4 | yes |
| 5 | 12 | boundary: youngest adult | 8 | 8 | yes |
| 6 | 64 | boundary: oldest adult | 8 | 8 | yes |
| 7 | 65 | boundary: youngest senior | 5 | **8** | **no** |
| 8 | 0 | extreme: a baby | 4 | 4 | yes |

Test 7 fails. The fix is to change `age > 65` to `age >= 65`; running the whole plan again, every test passes. Re-running *all* the tests after a fix, not just the one that failed, matters: a fix can break something that used to work.
:::
:::

::: algorithm Choosing boundary tests {#alg-boundary}
```text
For each place where the program's behaviour changes
(each comparison in an if or while, each end of a range):
1. Find the exact value where the change happens.
2. Test that value, and the values just below and just above it.
   (For whole numbers: one less and one more. For decimals: a small step.)
3. Also test the smallest and largest values that are allowed,
   and the values just outside them.
4. Write down the expected result for every test before running it.
```
:::

::: quiz
A game accepts a level number from 1 to 10. Which set of tests is best for checking the limits?
- [ ] 3, 5, 7
- [ ] 1, 10
- [x] 0, 1, 10, 11
- [ ] −100, 100
::: solution
0 and 11 are just outside the allowed range and should be rejected; 1 and 10 are the extremes just inside and should be accepted. A mistake such as `level < 10` instead of `level <= 10` shows up only at 10. The values 3, 5 and 7 are normal data — useful, but they cannot find a mistake at the edges.
:::
:::

## Checking results automatically with assert {#sec-assert}

Running a test plan by hand — typing each input, reading each output, comparing it with a table — is slow, and one misread line can hide a bug. Worse, after every change to the program, the whole plan should be run again. So programmers make the computer do the checking.

::: definition assert {#def-assert}
The statement `assert condition` checks that `condition` is `True`. If it is, nothing happens and the program carries on. If it is `False`, the program stops with an `AssertionError`, showing the line of the failed check. `assert condition, message` also shows `message`.
:::

A test written with `assert` compares a function's **return value** with the expected result. This is one big reason why functions that work something out should `return` it rather than print it ([[python-2/parameters-and-return#thm-print-vs-return]]): a returned value can be checked automatically.

::: example Kemi's tests as code {#ex-assert}
Write the test plan of [[#ex-plan]] as a test function, and run it on Kemi's original version.

::: solution
```python
def ticket_price(age):
    if age < 12:
        return 4
    elif age > 65:
        return 5
    else:
        return 8

def test_ticket_price():
    assert ticket_price(7) == 4
    assert ticket_price(30) == 8
    assert ticket_price(80) == 5
    assert ticket_price(11) == 4
    assert ticket_price(12) == 8
    assert ticket_price(64) == 8
    assert ticket_price(65) == 5, "65 should be a senior"
    assert ticket_price(0) == 4
    print("All tests passed")

test_ticket_price()
```

Output:

```text
Traceback (most recent call last):
  File "cinema.py", line 20, in <module>
    test_ticket_price()
    ~~~~~~~~~~~~~~~~~^^
  File "cinema.py", line 16, in test_ticket_price
    assert ticket_price(65) == 5, "65 should be a senior"
           ^^^^^^^^^^^^^^^^^^^^^
AssertionError: 65 should be a senior
```

The first six checks pass silently. The seventh fails, and Python points straight at it, with our message. After changing `>` to `>=` in `ticket_price` and running the file again, the output is

```text
All tests passed
```

Now, whenever anyone changes `ticket_price` — to add a student price, say — they run `test_ticket_price()` and know within a second whether they have broken anything.
:::
:::

::: algorithm Writing automatic tests {#alg-tests}
```text
1. Write a function called test_<name> next to the function being tested.
2. For each case in the test plan, add a line:
       assert <name>(<input>) == <expected result>
3. End with print("All tests passed").
4. Run the tests after writing the function and after every change.
5. When you find a new bug, first add a test that shows it,
   then fix the bug and check that the new test passes.
```
:::

Step 5 is a habit worth forming: every bug you have ever fixed gets a test, so it can never quietly come back.

::: warning Testing decimals with ==
Floats are stored to a limited number of binary digits, so many decimals are not exact:

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
```

Output:

```text
0.30000000000000004
False
```

So `assert add_up([0.1, 0.2]) == 0.3` can fail even when the function is right. When a result is a float, test that it is *close enough*: `assert abs(result - 0.3) < 0.000001`, or use `round(result, 2) == 0.3`. Money is often safest stored as a whole number of pence. Why decimals behave like this is explained in [[data-representation]].
:::

## Validating input {#sec-validation}

Tests check that *our* code is right. But a program also meets data it has no control over: whatever a user types, whatever is in a file. A good program checks that data before using it.

::: definition Validation {#def-validation}
**Validation** means checking that input is sensible and in the expected form before the program uses it, and asking again (or reporting a problem) if it is not. Common checks are: a **presence check** (something was entered), a **type check** (it is a whole number, say), a **range check** (it is between limits), a **length check** (it has the right number of characters) and a **format check** (it matches a pattern, such as a postcode). Validation cannot tell whether data is *true* — only whether it is *reasonable*: someone can still type the wrong age.
:::

What happens without validation? The figure runs a one-line age question, given the input `twelve`.

::: widget tracer
code: age = int(input("Age: ")) | print("Next year you will be", age + 1)
inputs: twelve
table: none
caption: Erroneous data with no validation. Step through: `input` returns the string "twelve", and `int` cannot turn it into a number, so the program stops with a `ValueError` before reaching the second line. A user should never see a crash like this just for typing a word.
:::

::: example Asking until the answer is valid {#ex-validate}
Write a function `get_age()` that keeps asking until the user types a whole number from 0 to 120, then returns it as an `int`.

::: solution
```python
def get_age():
    while True:
        text = input("Age: ").strip()
        if not text.isdigit():
            print("Please type a whole number, like 12.")
        elif int(text) > 120:
            print("That is too old - please check.")
        else:
            return int(text)

age = get_age()
print("Next year you will be", age + 1)
```

A run, with the user's typing after each prompt:

```text
Age: twelve
Please type a whole number, like 12.
Age: 
Please type a whole number, like 12.
Age: 150
That is too old - please check.
Age: 12
Next year you will be 13
```

`text.isdigit()` is `True` only if the text is not empty and every character is a digit, so it does a presence check and a type check in one go: it rejects `twelve`, an empty answer and also `-5` (the `-` is not a digit), so no negative age can get through. Only when the text is known to be digits do we call `int`, so the conversion cannot fail. The range check comes next. `while True` keeps asking until the `return` ends the function.
:::
:::

::: example One check for every range {#ex-get-number}
The same job can be done with `try` and `except`, which you met in [[python-2/files]]: try the conversion, and if it raises a `ValueError`, ask again. Write a function `get_number(prompt, low, high)` that does this and also checks the range, and use it for a menu with choices 1 to 4.

::: solution
```python
def get_number(prompt, low, high):
    while True:
        try:
            n = int(input(prompt))
        except ValueError:
            print("That is not a whole number.")
            continue
        if low <= n <= high:
            return n
        print("Please choose from", low, "to", high)

choice = get_number("Choice (1-4): ", 1, 4)
print("You chose", choice)
```

A run, with the user's typing after each prompt:

```text
Choice (1-4): abc
That is not a whole number.
Choice (1-4): -3
Please choose from 1 to 4
Choice (1-4): 4
You chose 4
```

`int("abc")` raises a `ValueError`, so the message is printed and `continue` goes back to the top of the loop. Unlike `isdigit`, `int` happily accepts `"-3"` (and `" 12"` with spaces), so it is the range check that rejects −3. The last input, 4, is a boundary value: it is accepted, as it should be.
:::
:::

Because `low` and `high` are parameters, one function serves for an age (0 to 120), a menu choice (1 to 4) or a level (1 to 10). The tracer cannot run `try`, so the figure leaves out the type check and runs the range-check part of `get_number` on its own, called for a level from 1 to 10:

::: widget tracer
code: def get_number(prompt, low, high): |     n = int(input(prompt)) |     while n < low or n > high: |         print("Please choose from", low, "to", high) |         n = int(input(prompt)) |     return n | | level = get_number("Level (1-10): ", 1, 10) | print("Starting level", level)
inputs: 0; 11; 10
table: changes
caption: A range check with a `while` loop inside a function, fed the inputs 0, 11 and 10 — boundary test data. The call sets `low` to 1 and `high` to 10; the Call stack panel shows them next to `n`. Step through and watch the condition: 0 and 11 are rejected, 10 is accepted and returned. If the condition were written `n < low or n >= high`, which input would wrongly be rejected?
:::

::: quiz
`get_age` from [[#ex-validate]] is given the inputs `"7.5"`, `"007"` and `"121"` in turn. What happens?
- [ ] it returns 7.5
- [x] it rejects 7.5 and returns 7
- [ ] it rejects all three and asks again
- [ ] it crashes on `"007"`
::: solution
`"7.5".isdigit()` is `False` because of the full stop, so it is rejected. `"007"` is all digits; `int("007")` is 7, which is in range, so the function returns 7 and never reads `"121"`. Whether `007` *should* be accepted is a question for the specification — which is exactly the kind of thing a test plan makes you think about.
:::
:::

::: history
In 1979 Glenford Myers published *The Art of Software Testing*, one of the first books devoted entirely to testing. It argued that a test is successful when it *finds* a bug, not when the program passes, and it set out systematic ways to choose test data, including dividing inputs into groups that should be treated alike and testing at the edges between the groups — the **boundary value analysis** of this chapter. The idea of writing tests as code and running them after every change spread widely in the late 1990s and 2000s; Python has shipped a testing module, `unittest`, in its standard library since version 2.1 in 2001.
:::

## Try it yourself

Take the `winner(a, b)` function from the rock, paper, scissors game in [[python-2/modules-and-random]] (or write it now: it returns `"draw"`, `"player"` or `"computer"` for the player's move `a` and the computer's move `b`).

1. Write a test plan with all nine combinations of moves and the expected result of each.
2. Turn it into `test_winner()` with nine `assert` lines, and run it.
3. Deliberately break `winner` (swap two results) and check that a test fails, then fix it.
4. Write `get_move()` that asks the player for a move and keeps asking until the answer, after `strip()` and `lower()`, is one of the three moves. Test it by hand with normal, boundary-like (`"ROCK "`) and erroneous (`"lizard"`, empty) input.

## Where this leads

Testing and validation are part of every program you will write from now on. [[programming-techniques/testing-and-validation]] goes further — testing whole programs, writing test plans the way GCSE and A-level papers ask for them, and using testing tools — and [[programming-techniques/debugging-strategies]] covers what to do once a test has found a bug. Validation and its limits come back in [[networks-and-security]], where checking every piece of input is one of the main defences against attacks on websites.

::: summary
- **Testing** compares what a program does with the **expected result**, worked out beforehand from the specification. Tests can show bugs exist; they cannot prove there are none.
- Choose **normal**, **boundary** (at each edge and just either side) and **erroneous** data. Boundary tests catch `<` versus `<=` and off-by-one mistakes that normal data misses.
- `assert condition` stops with an `AssertionError` if the condition is false. A `test_…` function of `assert` lines checks a function's return values automatically; run it after every change.
- When you fix a bug, add a test for it first. Compare floats with a tolerance, not `==`.
- **Validation** checks input before using it: presence, type, range, length and format checks. Ask again in a `while` loop until the input is valid; use `isdigit` or `try`/`except ValueError` so that a bad answer never crashes the program.
:::

## Exercises

::: exercise Kinds of test data {level=1}
A program asks for a test mark from 0 to 50. Classify each input as normal, boundary or erroneous: (a) 27; (b) 50; (c) 51; (d) `"fifty"`; (e) 0; (f) −1.

::: solution
(a) normal; (b) boundary (largest allowed value); (c) boundary, just outside — it should be rejected, so it is also erroneous (invalid) data; (d) erroneous (wrong type); (e) boundary (smallest allowed value); (f) boundary, just outside, and should be rejected. Inputs just outside a limit are both boundary tests and invalid data; the important thing is that they are tested.
:::
:::

::: exercise Pass or fail? {level=1}
Which of these `assert` lines fail?

```python
assert len("hello") == 5
assert 7 // 2 == 3.5
assert "cat" in ["cat", "dog"]
assert sorted([3, 1, 2]) == [1, 2, 3]
```

::: solution
Only the second fails: `7 // 2` is whole-number division and gives `3`, not `3.5`. When it fails, the program stops with an `AssertionError` at that line and the later lines are not checked. The other three are true.
:::
:::

::: exercise Count the boundary tests {level=1 check="6"}
A theme park ride is open to people whose height is from 120 cm to 195 cm inclusive (whole centimetres). Following [[#alg-boundary]], how many boundary test values are there? (Enter the number.)

::: solution
For each of the two limits, test the limit and the values just below and just above: 119, 120, 121 and 194, 195, 196. That is **6** values.
:::
:::

::: exercise Find the bug with a test {level=2}
This function should return `True` for a valid percentage, a whole number from 0 to 100 inclusive. Write tests at the boundaries and use them to find the bug.

```python
def valid_percent(p):
    return 0 < p <= 100
```

::: solution
```python
def valid_percent(p):
    return 0 < p <= 100

def test_valid_percent():
    assert valid_percent(-1) == False
    assert valid_percent(0) == True
    assert valid_percent(1) == True
    assert valid_percent(99) == True
    assert valid_percent(100) == True
    assert valid_percent(101) == False
    print("All tests passed")

test_valid_percent()
```

The test `valid_percent(0) == True` fails with an `AssertionError`: 0 is a valid percentage, but `0 < 0` is false. The fix is `0 <= p <= 100`; then the output is `All tests passed`. Notice that no normal value such as 50 could have found this.
:::
:::

::: exercise Tests for a list function {level=2}
Write a test function for `largest(numbers)`, which should return the largest number in a non-empty list. Include a list of one item, a list where the largest is first, one where it is last, and one of negative numbers. Check your tests against this version:

```python
def largest(numbers):
    best = 0
    for n in numbers:
        if n > best:
            best = n
    return best
```

::: solution
```python
def largest(numbers):
    best = 0
    for n in numbers:
        if n > best:
            best = n
    return best

def test_largest():
    assert largest([5]) == 5
    assert largest([9, 2, 4]) == 9
    assert largest([2, 4, 9]) == 9
    assert largest([-3, -1, -7]) == -1
    print("All tests passed")

test_largest()
```

The negative test fails: `best` starts at 0, and no negative number is bigger than 0, so the function returns 0. The fix is to start with the first item, `best = numbers[0]`. This is a typical bug that "normal" lists of positive numbers never reveal; the unusual case finds it.
:::
:::

::: exercise A length check {level=2}
Write `valid_username(name)` that returns `True` if the name is 3 to 12 characters long and made only of letters and digits (use `isalnum()`, which is like `isdigit` but also allows letters). Then write at least six `assert` tests, including boundaries.

::: solution
```python
def valid_username(name):
    return 3 <= len(name) <= 12 and name.isalnum()

def test_valid_username():
    assert valid_username("ab") == False
    assert valid_username("abc") == True
    assert valid_username("abcdefghijkl") == True
    assert valid_username("abcdefghijklm") == False
    assert valid_username("sam_99") == False
    assert valid_username("Sam99") == True
    assert valid_username("") == False
    print("All tests passed")

test_valid_username()
```

Output:

```text
All tests passed
```

The boundary tests are lengths 2, 3, 12 and 13. `"sam_99"` checks the format rule (the underscore is not a letter or digit), and the empty string checks presence.
:::
:::

::: exercise Validate a menu choice {level=3}
Using `get_number` from this chapter, what does the call `get_number("Choice (1-4): ", 1, 4)` do if the user types, in turn, `five`, `0`, ` 4` (with a space in front) and `2`? Write down everything that is printed.

::: solution
```text
Choice (1-4): five
That is not a whole number.
Choice (1-4): 0
Please choose from 1 to 4
Choice (1-4):  4
```

and the function returns 4. `int("five")` raises `ValueError`, so the first message is printed and `continue` asks again. `0` converts, but fails the range check. `" 4"` converts to 4 (`int` ignores spaces at the ends) and passes the range check, so the function returns at once and never reads `2`.
:::
:::

::: exercise Test-first {level=3}
You are asked to write `grade(mark)` from [[python-2/parameters-and-return#ex-grade]] again, but this time test-first. Write `test_grade()` *before* the function, using boundary data for every grade boundary (80, 60, 40), then write `grade` and run the tests. How many `assert` lines does your boundary test need at minimum?

::: solution
Each of the three boundaries needs a test on each side (for whole-number marks): 79 and 80, 59 and 60, 39 and 40. That is 6 tests at minimum; adding the extremes 0 and 100 makes 8.

```python
def test_grade():
    assert grade(0) == "not yet"
    assert grade(39) == "not yet"
    assert grade(40) == "pass"
    assert grade(59) == "pass"
    assert grade(60) == "merit"
    assert grade(79) == "merit"
    assert grade(80) == "distinction"
    assert grade(100) == "distinction"
    print("All tests passed")

def grade(mark):
    if mark >= 80:
        return "distinction"
    if mark >= 60:
        return "merit"
    if mark >= 40:
        return "pass"
    return "not yet"

test_grade()
```

Output:

```text
All tests passed
```

`test_grade` can be written first because Python only needs `grade` to exist when the test is *run*, not when it is defined. Writing the tests first makes you decide exactly what the function should do — what happens at 80? — before you are distracted by how to do it.
:::
:::

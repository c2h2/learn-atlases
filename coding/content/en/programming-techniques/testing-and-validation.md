A museum asks you for a function that works out ticket prices: £6 for visitors under 16, £9.50 for ages 16 to 64, and £7 for anyone 65 or over. You write it, try `ticket_price(30)`, get `9.5`, and send it off. A week later a complaint arrives: a 65-year-old was charged the full adult price. The function had a `<=` where it needed a `<`, and the single test you ran could never have noticed, because $30$ is nowhere near the place where the mistake was.

Testing is not "running the program once to see that it works". It is a deliberate search for the inputs most likely to reveal faults, with the expected answers written down *before* the program is run, and — ideally — with the whole search automated so that it can be repeated after every change. In this chapter you will learn to choose test data (normal, boundary and erroneous), to write a test plan, to turn it into automated tests with `assert` and with the `pytest` tool, and to see exactly what testing can and cannot prove. Along the way we untangle two words that are easily confused: **validation** and **verification**.

## Validation and verification {#sec-v-and-v}

::: definition Validation and verification {#def-v-and-v}
- **Input validation** checks that *data* entering a program is sensible — present, of the right type, in range, in the right format — before it is used ([[programming-techniques/error-handling#def-validation]]).
- **Verification** of a *program* checks that it does what its specification says: that for each input it produces the output it should. Testing is the main practical way to verify a program; a proof of correctness ([[programming-techniques/recursion#thm-induction]]) is another.
:::

In software engineering you will also meet a third meaning: *validation* of a whole product asks "are we building the **right** thing?" (does it meet the user's real needs?), while *verification* asks "are we building the thing **right**?" (does it meet its specification?). Exam questions about input usually mean the first sense: a range check is validation. This chapter is about verifying programs — including verifying that their input validation works.

The two meet in one place. A program that validates its input must itself be tested with *invalid* input, to verify that the validation catches it. That is why every good test plan includes data that the program should **reject**.

## Choosing test data {#sec-test-data}

A function that takes an age has more than a hundred possible valid inputs and infinitely many invalid ones. We cannot try them all, so we choose a few that are most likely to expose faults.

::: definition Normal, boundary and erroneous data {#def-test-data}
- **Normal** (typical) data: valid input of the kind the program will usually receive, well inside the allowed range. It checks that the program works at all.
- **Boundary** data: valid and invalid values at the **edges** of each range, and immediately either side of each edge. It checks that every comparison is the right one (`<` or `<=`).
- **Erroneous** (invalid) data: input that should be rejected — of the wrong type, out of range, empty, badly formatted. It checks that validation and error handling work.

Some syllabuses also name **extreme** data: valid values at the very limits of what is allowed, such as the largest permitted age. These are boundary values of the whole range.
:::

Why boundaries? Because comparisons are where faults gather. A program that compares with `<` instead of `<=` behaves correctly for every input *except one*: the boundary itself. Normal data almost never lands on it.

::: theorem Boundary value testing {#thm-boundary}
Suppose the specification divides whole-number inputs into ranges that should be treated alike (**equivalence partitions**), such as $0$–$15$, $16$–$64$ and $65$–$120$. If each range is decided in the program by comparisons with the boundaries, then a fault that puts *one* boundary in the wrong range — using `<` where `<=` is needed or the reverse, or a boundary off by one — is detected by testing the two values either side of that boundary.
:::

::: proof
Take a boundary between $b - 1$ (in one partition) and $b$ (in the next). A correct comparison is `age < b` (or equivalently `age <= b - 1`). The faulty versions shift the dividing line by one: `age <= b` puts $b$ in the wrong partition, and `age < b - 1` puts $b - 1$ in the wrong partition. Testing both $b - 1$ and $b$ checks both values whose treatment differs between the correct comparison and the faulty ones, so whichever of these faults is present, one of the two tests gives the wrong partition's answer and fails. A test at any value further away from $b$ gives the same answer under all three comparisons, so it cannot tell them apart.
:::

The figure shows the museum's prices as a function of age. Each flat piece is a partition; the vertical lines are the boundaries; the marked points are the boundary tests.

::: widget plot
f: if(x < 16, 6, if(x < 65, 9.5, 7))
x: 0, 100
y: 0, 12
vlines: 16; 65
points: 15,6; 16,9.5; 64,9.5; 65,7
caption: Ticket price against age. Normal data tests one point in the middle of each flat piece; boundary data tests the points either side of each jump (15 and 16, 64 and 65). A `<=` instead of `<` moves one jump one step to the right — invisible at age 30, caught at once by the test at 65.
:::

## Test plans {#sec-test-plan}

Before running any tests, write them down in a **test plan**: a table with, for each test, its purpose, the data, the type of data and the **expected result**. Writing the expected result first matters: if you work it out after seeing the output, you will tend to agree with whatever the program printed.

::: example A test plan for ticket prices {#ex-test-plan}
Write a test plan for `ticket_price(age)`, whose specification is: under 16, £6.00; 16 to 64, £9.50; 65 and over, £7.00; the age must be a whole number from 0 to 120, and anything else raises `ValueError`.
::: solution
| no. | purpose | data | type | expected |
|---|---|---|---|---|
| 1 | child price | 8 | normal | 6.00 |
| 2 | adult price | 30 | normal | 9.50 |
| 3 | senior price | 80 | normal | 7.00 |
| 4 | last child age | 15 | boundary | 6.00 |
| 5 | first adult age | 16 | boundary | 9.50 |
| 6 | last adult age | 64 | boundary | 9.50 |
| 7 | first senior age | 65 | boundary | 7.00 |
| 8 | youngest allowed | 0 | boundary (extreme) | 6.00 |
| 9 | oldest allowed | 120 | boundary (extreme) | 7.00 |
| 10 | just below range | −1 | erroneous | `ValueError` |
| 11 | just above range | 121 | erroneous | `ValueError` |
| 12 | not whole | 15.5 | erroneous | `ValueError` |
| 13 | wrong type | `"ten"` | erroneous | `ValueError` |

Thirteen tests cover every partition, both sides of every boundary and several kinds of invalid input. When the tests are run, two more columns are added — the **actual result** and **pass/fail** — and for a coursework project, evidence such as a screenshot of each run ([[software-projects/testing-strategy]]).
:::
:::

Here is a version of the function with exactly the fault from the introduction. Test 7 of the plan is the only one that fails.

```python
def ticket_price(age):
    """Return the ticket price in pounds for a visitor of the given age.

    Under 16: 6.00; 16 to 64: 9.50; 65 and over: 7.00.
    Raises ValueError unless age is a whole number from 0 to 120.
    """
    if not isinstance(age, int) or age < 0 or age > 120:
        raise ValueError("age must be a whole number from 0 to 120")
    if age < 16:
        return 6.00
    if age <= 65:
        return 9.50
    return 7.00
```

The tracer runs a **table-driven** test of the price rules: the test data and expected results are two lists, and a loop compares the actual result with the expected one for each.

::: widget tracer
code: ages = [8, 15, 16, 64, 65, 120] | expected = [6, 6, 9.5, 9.5, 7, 7] | for i in range(len(ages)): |     age = ages[i] |     if age < 16: |         price = 6 |     elif age <= 65: |         price = 9.5 |     else: |         price = 7 |     if price == expected[i]: |         print(age, "pass") |     else: |         print(age, "FAIL: got", price, "expected", expected[i])
vars: i; age; price
caption: The faulty price rules (`age <= 65`) checked against six tests. Step through: every test passes except age 65, the boundary. Then imagine the test list without 64 and 65 — every test would pass and the fault would ship. A loop over a table of cases is the simplest form of automated testing.
:::

::: quiz
A function accepts exam marks from $0$ to $100$ and gives a pass for $50$ or more. Which set of tests is the best set of **boundary** tests?
- [ ] $25$, $75$
- [ ] $0$, $100$
- [x] $-1$, $0$, $49$, $50$, $100$, $101$
- [ ] $50$
::: solution
There are three boundaries: the bottom of the valid range ($0$, with $-1$ just outside), the pass mark ($49$ and $50$), and the top of the range ($100$, with $101$ just outside). Testing both sides of each one is what catches `<` versus `<=` faults. $25$ and $75$ are normal data; $0$ and $100$ alone miss the pass mark and the invalid side.
:::
:::

## Automated tests with assert {#sec-assert-tests}

Running thirteen tests by hand after every change is tedious, so people stop doing it. The answer is to write the tests as code. The simplest way is a **test function** made of `assert` statements, each stating that a call gives its expected result:

```python
def test_ticket_price():
    assert ticket_price(8) == 6.00
    assert ticket_price(15) == 6.00
    assert ticket_price(16) == 9.50
    assert ticket_price(64) == 9.50
    assert ticket_price(65) == 7.00
    assert ticket_price(120) == 7.00

test_ticket_price()
print("all tests passed")
```

If every assertion holds, the program prints `all tests passed`. If one fails, Python stops with an `AssertionError` on that line, and the traceback shows which test it was. With the faulty `<= 65` the run stops at the test for $65$; with the comparison corrected to `age < 65`, it prints:

```text
all tests passed
```

Now the tests cost nothing to run, so they can be run after *every* change. That changes how you work: you can tidy code, speed it up or add features, and know within seconds whether you broke something that used to work. A test that checks old behaviour still works after a change is called a **regression test**, and every bug you fix should leave one behind ([[programming-techniques/debugging-strategies#alg-debugging]]).

::: warning Comparing floating-point results
Tests such as `assert average([1, 2]) == 1.5` are fine, because $1.5$ is exact in binary. But `assert 0.1 + 0.2 == 0.3` **fails**: the sum is `0.30000000000000004` ([[data-representation]]). When the result of a calculation with decimals is checked, compare with a tolerance instead: `assert abs(result - 0.3) < 1e-9`, or `math.isclose(result, 0.3)`, or with pytest `result == pytest.approx(0.3)`. Prices in this chapter are compared exactly only because they are returned as fixed values, not calculated.
:::

## Testing with pytest {#sec-pytest}

`assert` on its own stops at the first failure and gives little information. Professional Python programmers use a **test framework**; the most popular is **pytest** (installed with `pip install pytest`; it is not part of standard Python). With pytest you:

1. put the tests in a file whose name starts with `test_`, such as `test_tickets.py`;
2. write each test as a function whose name starts with `test_`, using plain `assert`;
3. run `pytest` in that folder. It finds every test file and function, runs each **separately**, and reports every failure with the values involved.

::: example A pytest test file {#ex-pytest}
Put `ticket_price` (with the `<= 65` fault) in `tickets.py`, write the test plan as pytest tests, and run them.
::: solution
`test_tickets.py`:

```python
import pytest
from tickets import ticket_price

def test_normal_ages():
    assert ticket_price(8) == 6.00
    assert ticket_price(30) == 9.50
    assert ticket_price(80) == 7.00

def test_child_adult_boundary():
    assert ticket_price(15) == 6.00
    assert ticket_price(16) == 9.50

def test_adult_senior_boundary():
    assert ticket_price(64) == 9.50
    assert ticket_price(65) == 7.00

def test_extreme_ages():
    assert ticket_price(0) == 6.00
    assert ticket_price(120) == 7.00

def test_erroneous_ages():
    for bad in [-1, 121, 15.5, "ten"]:
        with pytest.raises(ValueError):
            ticket_price(bad)
```

Running it (`-q` asks for the short form of the report):

```console
$ pytest -q
..F..                                                                    [100%]
=================================== FAILURES ===================================
__________________________ test_adult_senior_boundary __________________________

    def test_adult_senior_boundary():
        assert ticket_price(64) == 9.50
>       assert ticket_price(65) == 7.00
E       assert 9.5 == 7.0
E        +  where 9.5 = ticket_price(65)

test_tickets.py:15: AssertionError
=========================== short test summary info ============================
FAILED test_tickets.py::test_adult_senior_boundary - assert 9.5 == 7.0
1 failed, 4 passed in 0.04s
```

Each dot is a passing test function and `F` a failing one. The report shows the failing line and the actual value: `ticket_price(65)` returned `9.5` where `7.0` was expected — which points straight at the comparison with $65$. After changing `age <= 65` to `age < 65`, the run ends `5 passed`. (The time at the end varies from run to run.)

`with pytest.raises(ValueError):` checks that the indented call **does** raise `ValueError`; the test fails if it raises nothing or raises something else. This is how erroneous data is tested.
:::
:::

Grouping the tests into several small functions, each named after what it checks, means a failure report tells you *which* rule is broken before you even read the details.

## Black box and white box {#sec-boxes}

The test plan above was written from the specification alone, without looking at the code. That is **black-box testing**: the program is a box you cannot see into, and you test that its outputs match the specification. **White-box testing** uses the code itself to choose tests — in particular, making sure that every branch of every `if` and every loop is exercised at least once. The two find different faults: black-box tests find cases the programmer forgot to handle at all; white-box tests find code that is never run by any test and so might hide anything.

A simple white-box measure is **branch coverage**: the fraction of the branches in the code that the tests make the program take. Tools such as `coverage.py` measure it automatically. In `ticket_price` there are four branches — the `raise`, and the three `return`s — and the test plan reaches all of them.

::: example Equivalence partitions for postage {#ex-postage}
A parcel service charges £1.00 for parcels over $0$ g up to $100$ g, £1.50 over $100$ g up to $250$ g, and £2.20 over $250$ g up to $500$ g; any other weight (in whole grams) is invalid. List the partitions and the boundary tests, with expected results.
::: solution
Partitions: invalid low ($\le 0$), band 1 ($1$–$100$), band 2 ($101$–$250$), band 3 ($251$–$500$), invalid high ($\ge 501$). There are four boundaries, and both sides of each give eight boundary tests:

| data | partition | expected |
|---|---|---|
| 0 | invalid low | error |
| 1 | band 1 | 1.00 |
| 100 | band 1 | 1.00 |
| 101 | band 2 | 1.50 |
| 250 | band 2 | 1.50 |
| 251 | band 3 | 2.20 |
| 500 | band 3 | 2.20 |
| 501 | invalid high | error |

Add one normal value from each band (say $50$, $180$, $400$) and some erroneous data of the wrong type (`"heavy"`, $-20$). Running a correct implementation on the eight boundary values gives exactly the expected column. The wording "over 100 g up to 250 g" is where a careless programmer writes `<` instead of `<=`; tests 3 and 4 decide which.
:::
:::

## Writing tests first {#sec-tdd}

If tests are good, why write them *after* the code? In **test-driven development** (TDD), you write a test for the next small piece of behaviour first, watch it fail (because the code does not exist yet), write just enough code to make it pass, then tidy the code while the tests keep you safe. The cycle is often summarised as **red, green, refactor**.

::: algorithm Test-driven development {#alg-tdd}
```text
REPEAT
    1. RED      Write one new test for behaviour the program does not have yet. Run all tests:
                the new one must fail (if it passes, it is not testing anything new).
    2. GREEN    Write the simplest code that makes all the tests pass.
    3. REFACTOR Improve the code — names, structure, repetition — and run the tests again;
                they must all still pass.
UNTIL the specification is covered
```
:::

Writing the test first forces you to decide exactly what the function should do — its interface and its edge cases — before you are distracted by how to do it. It also guarantees that every piece of behaviour has a test.

::: example Test first: times of day {#ex-tdd}
Using TDD, build `minutes_since_midnight(text)`, which converts a 24-hour time such as `"09:05"` into minutes after midnight ($545$), and raises `ValueError` for anything that is not a valid time from `00:00` to `23:59`.
::: solution
**Red, round 1.** Normal and boundary tests: `"00:00"` gives $0$, `"09:05"` gives $545$, `"13:30"` gives $810$, `"23:59"` gives $1439$. Running them fails at once: the function does not exist.

**Green, round 1.** The simplest code that passes: `return int(text[:2]) * 60 + int(text[3:])`.

**Red, round 2.** Erroneous tests: `"24:00"`, `"12:60"`, `"9:05"`, `"09-05"`, `"ab:cd"`, `""`, `"09:5 "` must all raise `ValueError`. Several fail: `"24:00"` returns $1440$, and `"09-05"` returns $545$ because the separator is never checked.

**Green, round 2**, then **refactor** with docstring and clear messages:

```python
def minutes_since_midnight(text):
    """Convert a 24-hour time "hh:mm" to minutes since midnight.

    Raises ValueError if text is not a valid time from 00:00 to 23:59.
    """
    if len(text) != 5 or text[2] != ":":
        raise ValueError("time must look like hh:mm, got " + repr(text))
    hh = text[:2]
    mm = text[3:]
    if not (hh.isdigit() and mm.isdigit()):
        raise ValueError("hours and minutes must be digits, got " + repr(text))
    hours = int(hh)
    minutes = int(mm)
    if hours > 23 or minutes > 59:
        raise ValueError("no such time: " + repr(text))
    return hours * 60 + minutes

def raises_value_error(text):
    try:
        minutes_since_midnight(text)
    except ValueError:
        return True
    return False

assert minutes_since_midnight("00:00") == 0
assert minutes_since_midnight("09:05") == 545
assert minutes_since_midnight("13:30") == 810
assert minutes_since_midnight("23:59") == 1439
for bad in ["24:00", "12:60", "9:05", "09-05", "ab:cd", "", "09:5 "]:
    assert raises_value_error(bad), bad
print("all tests passed")
```

Output:

```text
all tests passed
```

The helper `raises_value_error` does by hand what `pytest.raises` does. The second argument of `assert raises_value_error(bad), bad` is the message, so if a bad time is wrongly accepted, the failure names it. Each check in the final function exists because a test demanded it.
:::
:::

## What testing cannot do {#sec-limits}

Thirteen tests passed. Is `ticket_price` correct? We cannot be sure. Tests check the inputs we chose, and a fault may be waiting at an input we did not think of.

::: theorem Testing shows the presence of faults, not their absence {#thm-testing-limits}
Unless every possible input is tested, a set of passing tests cannot show that a program is correct; a single failing test does show that it is not.
:::

::: proof
A program is correct if it gives the specified output for *every* valid input, and handles every invalid one as specified. If some input $x$ was not tested, a program that behaves correctly on all the tested inputs but wrongly on $x$ alone would pass every test; so passing cannot rule out such a fault. On the other hand, one input on which the program's output differs from the specification is enough, by definition, to show that it is incorrect.
:::

Could we test every input? Only for tiny input spaces. A function of one 8-bit number has $256$ inputs, easily tested. A function of two 32-bit integers has $2^{64} \approx 1.8 \times 10^{19}$ input pairs; at a billion tests a second that is about $585$ years. That is why testing is a matter of *choosing* inputs well, and why the most critical software is also checked by other means: careful reviews, and mathematical proofs of correctness like the induction arguments of [[programming-techniques/recursion]].

::: history
The idea that tests should be automated and kept with the code grew through the 1990s. Kent Beck wrote a small testing framework for the language Smalltalk, and in 1997 he and Erich Gamma wrote JUnit for Java; frameworks of the same design, collectively called xUnit, soon existed for most languages, including Python's built-in `unittest`. Beck's 1999 book *Extreme Programming Explained* made writing tests first, and running them after every change, part of an everyday method that became test-driven development. The warning that testing cannot prove correctness is older: Edsger Dijkstra made the point at a NATO software engineering conference in 1969, in the words now quoted in every textbook — program testing can be used to show the presence of bugs, but never to show their absence.
:::

## Where this leads

[[programming-techniques/code-quality]] relies on the tests of this chapter: refactoring is only safe when tests show that behaviour has not changed. In [[object-oriented-programming/an-oop-project]] each class gets its own unit tests, and [[software-projects/testing-strategy]] places them in a bigger picture — unit, integration, system and acceptance testing, alpha and beta tests, and how to present test evidence in a project report.

::: summary
- **Input validation** checks data; **verification** checks that a program meets its specification. A program that validates input must be tested with invalid input.
- Choose **normal**, **boundary** and **erroneous** data. Test both sides of every boundary: that is where `<` versus `<=` faults hide.
- Write a **test plan** with the expected result for each test *before* running the tests.
- Automate tests with `assert` in test functions; keep them and rerun them after every change (**regression tests**).
- **pytest** finds `test_` functions in `test_` files, runs each separately and reports failing values; `pytest.raises` checks that an error is raised.
- **Black-box** tests come from the specification; **white-box** tests make sure every branch runs.
- **TDD**: red, green, refactor — write a failing test, make it pass, tidy up.
- Testing can show the presence of bugs, never their absence: compare floating-point results with a tolerance, and choose tests well because you cannot test everything.
:::

## Exercises

::: exercise Classify the data {level=1}
A program accepts the number of tickets in one order, a whole number from $1$ to $10$. Classify each test value as normal, boundary or erroneous, and give the expected outcome: $5$, $1$, $10$, $0$, $11$, $3$, `"two"`, $2.5$.
::: solution
$5$ and $3$: normal, accepted. $1$ and $10$: boundary (valid edges), accepted. $0$ and $11$: boundary (just outside), rejected. `"two"` and $2.5$: erroneous (wrong type, not a whole number), rejected. Some syllabuses call $0$ and $11$ erroneous too; what matters is that they are tested because they sit next to the boundaries.
:::
:::

::: exercise A test plan {level=1}
Write a test plan (purpose, data, type, expected result) for a function `valid_year_group(y)` that accepts the school years $7$ to $13$ and rejects anything else.
::: solution
| purpose | data | type | expected |
|---|---|---|---|
| typical year | 10 | normal | accepted |
| lowest year | 7 | boundary | accepted |
| just below | 6 | boundary / erroneous | rejected |
| highest year | 13 | boundary | accepted |
| just above | 14 | boundary / erroneous | rejected |
| wrong type | `"ten"` | erroneous | rejected |
| empty | `""` | erroneous | rejected |
| negative | −8 | erroneous | rejected |

Other erroneous values are possible; the boundary tests $6, 7, 13, 14$ are essential.
:::
:::

::: exercise Which assertions fail? {level=1 check="2"}
`def half(n): return n // 2`. Which of these assertions fail? (Enter how many fail.)

```python
assert half(10) == 5
assert half(7) == 3.5
assert half(0) == 0
assert half(-3) == -1
```
::: solution
`half(10)` is $5$: passes. `half(7)` is `7 // 2` $= 3$, not $3.5$: fails. `half(0)` is $0$: passes. `half(-3)` is `-3 // 2` $= -2$, because `//` rounds **down**, towards minus infinity: fails. So **2** assertions fail. The second may be a fault in the test (if whole-number halving is wanted) and the fourth a surprise in the code — a failing test tells you that program and expectation disagree, and you must decide which is wrong.
:::
:::

::: exercise Boundaries find the bug {level=2 check="1"}
This function should give a grade for a mark from $0$ to $100$: $70$ or more is `"A"`, $50$ to $69$ is `"B"`, below $50$ is `"C"`. Write boundary tests for both grade boundaries, run them, and say how many of your four boundary tests fail. (Enter that number.)

```python
def grade(mark):
    if mark > 70:
        return "A"
    elif mark >= 50:
        return "B"
    elif mark > 49:
        return "B"
    else:
        return "C"
```
::: solution
Boundary tests: $69$ → B, $70$ → A, $49$ → C, $50$ → B.

```python
def grade(mark):
    if mark > 70:
        return "A"
    elif mark >= 50:
        return "B"
    elif mark > 49:
        return "B"
    else:
        return "C"

for mark, expected in [(69, "B"), (70, "A"), (49, "C"), (50, "B")]:
    actual = grade(mark)
    print(mark, actual, "pass" if actual == expected else "FAIL")
```

Output:

```text
69 B pass
70 B FAIL
49 C pass
50 B pass
```

Only **1** of the four boundary tests fails. The fault is `mark > 70`, which should be `mark >= 70`. The `elif mark > 49` branch is never needed (any mark above $49$ that reaches it is already $\ge 50$) — dead code that white-box testing would flag, since no test can make it run with whole-number marks.
:::
:::

::: exercise pytest for leap years {level=2}
Write a pytest file with at least four test functions for `is_leap_year` from [[programming-techniques/structured-programming#ex-leap]], one for each rule (divisible by 4; by 100 but not 400; by 400; not divisible by 4), with good names.
::: solution
```python
from dates import is_leap_year

def test_divisible_by_4_is_leap():
    assert is_leap_year(2024)
    assert is_leap_year(1996)

def test_not_divisible_by_4_is_not_leap():
    assert not is_leap_year(2023)
    assert not is_leap_year(2026)

def test_century_is_not_leap():
    assert not is_leap_year(1900)
    assert not is_leap_year(2100)

def test_divisible_by_400_is_leap():
    assert is_leap_year(2000)
    assert is_leap_year(2400)
```

With `is_leap_year` saved in `dates.py`, `pytest -q` reports `4 passed`. If someone "simplifies" the function to `year % 4 == 0`, `test_century_is_not_leap` fails, and its name says exactly which rule was lost.
:::
:::

::: exercise Testing that errors are raised {level=2}
Write tests, without pytest, that check that `withdraw` from [[programming-techniques/error-handling#ex-withdraw]] raises `ValueError` for an amount of $0$, a negative amount and an amount larger than the balance, and that it does **not** change anything when it refuses.
::: solution
```python
def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("amount must be positive, got " + str(amount))
    if amount > balance:
        raise ValueError("cannot withdraw " + str(amount) + " from " + str(balance))
    return balance - amount

def raises_value_error(f, *args):
    """Return True if calling f(*args) raises ValueError."""
    try:
        f(*args)
    except ValueError:
        return True
    return False

def test_withdraw():
    assert withdraw(50, 20) == 30
    assert withdraw(50, 50) == 0
    assert raises_value_error(withdraw, 50, 0)
    assert raises_value_error(withdraw, 50, -5)
    assert raises_value_error(withdraw, 50, 51)

test_withdraw()
print("all tests passed")
```

Output:

```text
all tests passed
```

`*args` collects any number of arguments and passes them on, so one helper works for any function. Because `withdraw` returns a new balance rather than changing one, "changes nothing when it refuses" is automatic: the caller's balance is only reassigned when the call succeeds. The test of `withdraw(50, 50)` is the boundary on the valid side; `51` is the boundary on the invalid side.
:::
:::

::: exercise Floats in tests {level=2}
A student's test `assert vat(3.3) == 3.96` fails for `def vat(price): return price * 1.2`. Explain why, and rewrite the test so that it passes for a correct function and would still fail for a wrong one.
::: solution
`3.3 * 1.2` is `3.9599999999999995` in floating point, because neither $3.3$ nor $1.2$ is exact in binary. The function is right; the test is too strict. Use a tolerance:

```python
import math

def vat(price):
    return price * 1.2

print(vat(3.3))
assert math.isclose(vat(3.3), 3.96)
assert not math.isclose(vat(3.3), 3.97)
print("ok")
```

Output:

```text
3.9599999999999995
ok
```

`math.isclose` allows a tiny relative difference (by default $10^{-9}$), far smaller than any real mistake such as using the wrong rate. For money, programs often avoid the problem altogether by working in whole pence.
:::
:::

::: exercise Could we test everything? {level=3 check="585"}
How many input pairs does a function of two 32-bit integers have? At $10^9$ tests per second, roughly how many years would testing them all take? Use $365.25$ days per year. And how long for a function of two 8-bit numbers? (Enter the number of years for 32-bit inputs, to the nearest whole year.)
::: solution
Each 32-bit integer has $2^{32}$ values, so there are $2^{32} \times 2^{32} = 2^{64} \approx 1.84 \times 10^{19}$ pairs.

```python
seconds = 2 ** 64 / 1e9
years = seconds / (365.25 * 24 * 3600)
print(round(years), 2 ** 16)
```

Output:

```text
585 65536
```

About $585$ years. Two 8-bit numbers give only $2^{16} = 65\,536$ pairs: a fraction of a second. Exhaustive testing is possible for very small input spaces and hopeless for realistic ones, which is why test data must be *chosen*.
:::
:::

::: exercise Test first {level=3}
Use test-driven development to write `rle(text)`, which returns the run-length encoding of a string as a list of `(character, count)` pairs, so that `rle("aaabcc")` is `[("a", 3), ("b", 1), ("c", 2)]`. Write at least five tests first — including the empty string, a single character and a string with no repeats — then write the function.
::: solution
Tests first, chosen for edge cases as well as a typical case:

```python
def test_rle():
    assert rle("aaabcc") == [("a", 3), ("b", 1), ("c", 2)]
    assert rle("") == []
    assert rle("x") == [("x", 1)]
    assert rle("abc") == [("a", 1), ("b", 1), ("c", 1)]
    assert rle("zzzz") == [("z", 4)]
    assert rle("aabaa") == [("a", 2), ("b", 1), ("a", 2)]
```

Running them first fails with `NameError: name 'rle' is not defined` — red. Then the function:

```python
def rle(text):
    """Return the runs of text as a list of (character, count) pairs."""
    runs = []
    for ch in text:
        if runs and runs[-1][0] == ch:
            runs[-1] = (ch, runs[-1][1] + 1)
        else:
            runs.append((ch, 1))
    return runs

def test_rle():
    assert rle("aaabcc") == [("a", 3), ("b", 1), ("c", 2)]
    assert rle("") == []
    assert rle("x") == [("x", 1)]
    assert rle("abc") == [("a", 1), ("b", 1), ("c", 1)]
    assert rle("zzzz") == [("z", 4)]
    assert rle("aabaa") == [("a", 2), ("b", 1), ("a", 2)]

test_rle()
print("all tests passed")
```

Output:

```text
all tests passed
```

The test `"aabaa"` matters: a version that counted each character with a dictionary would give `[("a", 4), ("b", 1)]` and pass the first five tests. The test for `""` checks that `runs[-1]` is never read from an empty list — the condition `runs and …` handles it.
:::
:::

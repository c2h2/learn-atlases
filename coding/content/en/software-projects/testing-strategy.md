Next Monday, three hundred students will start using Quizzer. Each will answer perhaps forty questions a week, typed on a tablet, in a hurry, with stray spaces and capital letters in odd places; a dozen teachers will upload question files made in different spreadsheet programs; and the school's network will, at some point, be slow. Every one of those situations is a chance for the program to fail in front of its users. How can the team be confident that it will not?

In [[programming-techniques/testing-and-validation]] you learned to test a single function with normal, boundary and erroneous data and to automate those tests with `assert`. A project needs more than that, because it fails in more ways: functions that each work can fail when combined; the whole system can work and still not be what the client wanted; and it may work on the developer's laptop and not on the school tablets. A **testing strategy** is a plan that covers all of these: what is tested, at what level, by whom, with what data, and how the results are recorded. This chapter builds Quizzer's strategy, level by level, and shows how to collect the evidence that a project report needs.

## Levels of testing {#sec-levels}

Software is tested at four levels, from the smallest parts to the whole product in the hands of its users.

::: definition Levels of testing {#def-levels}
- **Unit testing** tests the smallest parts of a program — usually single functions — on their own.
- **Integration testing** tests that units or modules work correctly *together*: that data passes correctly across their interfaces.
- **System testing** tests the complete program against its requirements, in an environment like the one it will be used in.
- **Acceptance testing** is carried out by or with the client and users, to decide whether the product meets their needs and success criteria and can be accepted.
:::

Each level checks the product of a different stage of the life cycle. Unit tests check the detailed design of each function; integration tests check the structure and interfaces from the design stage; system tests check the requirements from analysis; acceptance tests check the success criteria agreed with the client. This pairing, drawn with the stages going down one side of a V and the test levels coming up the other, is called the **V-model**.

| level | checks | who | Quizzer example |
|---|---|---|---|
| unit | one function against its design | developer | `check_answer(" f E ", "Fe")` returns `True` |
| integration | modules together, across interfaces | developers, tester | answers marked by the quiz are saved correctly by the question bank |
| system | whole program against requirements | tester | 20-question quiz on a school tablet, including a lost connection |
| acceptance | product against success criteria | client and users | Ms Okafor's class uses it for a week; criteria checked |

## Unit testing {#sec-unit}

Unit tests are written by developers, usually at the same time as the code (or just before it), and run automatically after every change. Python's standard library includes the `unittest` module for this. (Many projects use the popular `pytest` package instead; the ideas are the same.)

::: definition Automated unit test and regression testing {#def-unit-test}
An **automated unit test** is a small function that calls the unit under test with chosen inputs and **asserts** that the result equals the expected value; a test framework runs every test and reports which pass and which fail. Running the whole set of tests again after each change, to check that the change has not broken anything that used to work, is called **regression testing**.
:::

::: example Testing Quizzer's library {#ex-unittest}
The file `quizlib.py` contains `check_answer` and `percentage_correct` (from [[software-projects/teamwork#ex-review]]) and a new function `band`, which the design specifies as: 80–100% is "secure", 50–79% is "developing", 0–49% is "needs practice". Write unit tests and run them.
::: solution
The function as first written:

```python
def band(percent):
    if percent >= 80:
        return "secure"
    elif percent > 50:
        return "developing"
    else:
        return "needs practice"
```

The tests, in `test_quizlib.py`:

```python
import unittest
from quizlib import check_answer, percentage_correct, band


class TestCheckAnswer(unittest.TestCase):
    def test_exact(self):
        self.assertTrue(check_answer("Fe", "Fe"))

    def test_case_and_spaces(self):
        self.assertTrue(check_answer(" f E ", "Fe"))

    def test_wrong_symbol(self):
        self.assertFalse(check_answer("Na", "Fe"))


class TestPercentage(unittest.TestCase):
    def test_normal(self):
        self.assertEqual(percentage_correct(3, 1), 75)

    def test_half_rounds_up(self):
        self.assertEqual(percentage_correct(1, 7), 13)

    def test_nothing_answered(self):
        self.assertEqual(percentage_correct(0, 0), 0)


class TestBand(unittest.TestCase):
    def test_boundaries(self):
        self.assertEqual(band(80), "secure")
        self.assertEqual(band(79), "developing")
        self.assertEqual(band(50), "developing")
        self.assertEqual(band(49), "needs practice")


if __name__ == "__main__":
    unittest.main()
```

Running them (the path in the traceback is shortened):

```console
$ python3 -m unittest -v test_quizlib
test_boundaries (test_quizlib.TestBand.test_boundaries) ... FAIL
test_case_and_spaces (test_quizlib.TestCheckAnswer.test_case_and_spaces) ... ok
test_exact (test_quizlib.TestCheckAnswer.test_exact) ... ok
test_wrong_symbol (test_quizlib.TestCheckAnswer.test_wrong_symbol) ... ok
test_half_rounds_up (test_quizlib.TestPercentage.test_half_rounds_up) ... ok
test_normal (test_quizlib.TestPercentage.test_normal) ... ok
test_nothing_answered (test_quizlib.TestPercentage.test_nothing_answered) ... ok

======================================================================
FAIL: test_boundaries (test_quizlib.TestBand.test_boundaries)
----------------------------------------------------------------------
Traceback (most recent call last):
  File ".../test_quizlib.py", line 31, in test_boundaries
    self.assertEqual(band(50), "developing")
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: 'needs practice' != 'developing'
- needs practice
+ developing


----------------------------------------------------------------------
Ran 7 tests in 0.001s

FAILED (failures=1)
```

Each test method's name starts with `test`, which is how `unittest` finds it; `-v` lists them one by one. Six pass. The boundary test fails at exactly 50%: the code says `percent > 50` where the design says 50 is "developing". Changing `>` to `>=` and running again:

```console
$ python3 -m unittest test_quizlib
.......
----------------------------------------------------------------------
Ran 7 tests in 0.000s

OK
```

(Each dot is a passing test; the time will differ on your computer.) The bug was found by a boundary value, the place where off-by-one mistakes live. From now on these seven tests are run after every change — a regression suite that takes a fraction of a second.
:::
:::

## Black-box and white-box testing {#sec-box}

How do we choose the test data? There are two viewpoints, and a good strategy uses both.

::: definition Black-box and white-box testing {#def-box}
In **black-box testing** tests are designed from the *specification* alone — what the unit or program should do — without looking at the code. In **white-box testing** (also called glass-box or structural testing) tests are designed by looking at the *code*, to make sure every part of it is exercised.
:::

### Black-box: partitions and boundaries

The inputs to a program usually fall into groups that the specification treats alike. Testing one value from each group, plus the values at the edges between groups, gives good coverage with few tests.

::: definition Equivalence partition {#def-partition}
An **equivalence partition** (or class) is a set of inputs that the specification says should all be handled in the same way, so that one test from it is likely to behave like any other. **Boundary value analysis** adds tests at the edges of each partition, where mistakes such as `>` instead of `>=` show up.
:::

::: example Partitions for band {#ex-partitions}
`band` should accept percentages from 0 to 100 and reject anything else with a `ValueError`. List the partitions and choose black-box tests.
::: solution
| partition | expected | one normal value | boundary values |
|---|---|---|---|
| below 0 (invalid) | `ValueError` | $-20$ | $-1$ |
| 0 to 49 | `needs practice` | $30$ | $0$, $49$ |
| 50 to 79 | `developing` | $65$ | $50$, $79$ |
| 80 to 100 | `secure` | $90$ | $80$, $100$ |
| above 100 (invalid) | `ValueError` | $150$ | $101$ |

That is 13 tests from 5 partitions. Notice that designing them revealed that the code in [[#ex-unittest]] has **no** validation at all: `band(150)` returns "secure" and `band(-20)` returns "needs practice". The specification says both should be rejected, so the black-box tests would fail — correctly. The fix is to begin `band` with `if not 0 <= percent <= 100: raise ValueError("percentage out of range")`.
:::
:::

### White-box: coverage

::: definition Statement and branch coverage {#def-coverage}
A set of tests achieves **statement coverage** if every statement of the code is executed by at least one test, and **branch coverage** if every possible outcome of every decision — each `if` condition being true and false, each loop being entered and skipped — happens in at least one test. Branch coverage implies statement coverage, but not the other way round.
:::

::: widget tracer
code: def band(percent): |     if percent >= 80: |         return "secure" |     elif percent >= 50: |         return "developing" |     else: |         return "needs practice" | | for percent in [85, 65, 30]: |     print(percent, band(percent))
caption: The function `band` of [[#ex-unittest]], after the fix (`>=` on line 4), called with three tests that give its decisions full branch coverage. Step through and watch which lines light up: 85 takes the first branch, 65 makes the first condition false and the second true, and 30 makes both false. Remove any one of the three values in your head and find the line that would never run. The tests 85 and 65 alone reach every *decision*, but never the `else` — the kind of gap a coverage tool reports.
:::

The two viewpoints catch different bugs. Black-box tests find **missing** behaviour — the validation that was never written cannot be found by examining code that does not exist. White-box tests find **untested** code — a branch that handles a rare case, which nobody thought to write a test for because the specification did not mention it. Tools such as the `coverage` package measure which lines a test suite runs; 100% coverage does not prove a program correct, but an untested line is one about which you know nothing.

::: warning Testing only the happy path
It is natural to test the program the way you expect it to be used — the "happy path": a sensible answer, a well-formed file, a working network. Users will not be so kind. For every input, ask: what if it is empty? Huge? The wrong type? Has odd characters, such as accents or emoji? Arrives twice? For every file: what if it is missing, empty, or in the wrong format? For every connection: what if it fails halfway? Most real bugs live off the happy path.
:::

## Integration testing {#sec-integration}

Units that each pass their tests can still fail together: one returns a list where the other expects a dictionary, or one counts from 0 and the other from 1, or — like the Mars Climate Orbiter ([[software-projects/design]]) — one works in pounds and the other in newtons. Integration testing checks the interfaces.

::: definition Stubs and drivers {#def-stub}
Modules are usually integrated in stages. When a module is tested before the modules it calls are ready, it calls a **stub**: a simple stand-in that returns fixed, known answers. When a module is tested before the modules that call it are ready, a **driver** is a small program written to call it with test data. **Top-down** integration starts from the top of the structure diagram, using stubs for lower modules; **bottom-up** integration starts from the lowest modules, using drivers.
:::

::: example Testing the quiz with a stub {#ex-stub}
The quiz module's `run_quiz` loads the questions, marks the student's answers and asks the question bank to save each result. The real question bank is not finished. Test `run_quiz` with stubs.
::: solution
`run_quiz` receives the load and save functions as parameters (as in [[programming-techniques/higher-order-functions]]), so the test can pass in stand-ins:

```python
from quizlib import check_answer


def run_quiz(load, save, answers):
    """Ask every question from load(), mark the answers and save each result."""
    score = 0
    for (name, symbol), given in zip(load(), answers):
        ok = check_answer(given, symbol)
        save(symbol, ok)
        if ok:
            score += 1
    return score


# stubs standing in for the question bank, which is not finished yet
def fake_load():
    return [("Iron", "Fe"), ("Sodium", "Na"), ("Potassium", "K")]

saved = []
def fake_save(symbol, ok):
    saved.append((symbol, ok))

print(run_quiz(fake_load, fake_save, ["fe", "So", "K"]))
print(saved)
```

Output:

```text
2
[('Fe', True), ('Na', False), ('K', True)]
```

The stub `fake_load` always returns the same three questions, so the expected result is known in advance: "fe" is right, "So" is wrong, "K" is right, score 2. The stub `fake_save` records what it was asked to save, so the test can check the *interface* too — that `run_quiz` passes the symbol and a Boolean, in that order, once per question. When the real question bank is ready, the same test is repeated with the real `load` and `save`, and any difference points straight at the interface between the two modules.
:::
:::

::: widget graph
nodes: quizlib@0,1; bank@1,2; quiz session@2,1; teacher view@2,3; student pages@3,0; teacher pages@3,3; whole system@4,1.5
edges: quizlib>quiz session; bank>quiz session; bank>teacher view; quiz session>student pages; teacher view>teacher pages; student pages>whole system; teacher pages>whole system
algorithm: topo
caption: A bottom-up integration order for Quizzer. Each arrow means "must be tested before being combined into". Run the topological sort: the order it produces is one valid order of integration steps — the library and the bank first (they call nothing else), the whole system last. A top-down plan would go the other way, starting from the pages with stubs below them. Which modules could two testers integrate at the same time?
:::

## System and acceptance testing {#sec-system}

**System testing** treats the finished program as a black box and checks it against every requirement, functional and non-functional, in an environment as close as possible to the real one: on the school tablets, on the school network, with realistic question files and many students at once. It includes tests that no unit test can do — of performance ("a question appears within 1 second"), of security ("a student cannot open the teacher view"), of recovery ("if the network drops mid-quiz, the answers so far are not lost") and of usability.

**Acceptance testing** is the client's test. It checks the success criteria from [[software-projects/requirements-and-analysis#def-success-criterion]], using real users and real tasks, and it ends with the client's decision.

::: definition Alpha and beta testing {#def-alpha-beta}
**Alpha testing** is testing of a nearly complete product by people inside the developing organisation — the team, or others in the school — before it is released. **Beta testing** gives the product to a limited group of real users, outside the team, to use in their normal work and report problems, before the full release.
:::

Alpha testers know the product is unfinished and are good at finding crashes; beta testers use it as real users would and find the problems the developers never imagined — the tablet keyboard that adds a space after every word, the teacher who saves her question file in a format nobody tested.

::: example An acceptance test {#ex-acceptance}
Ms Okafor's class beta-tests Quizzer for a week. Record the acceptance test against four of the success criteria.
::: solution
| criterion | method | result | met? |
|---|---|---|---|
| SC1: 80% of students finish a 20-question quiz in under 5 minutes | times recorded by the program for 26 students | 23 of 26 (88%) under 5 minutes | yes |
| SC2: answers marked correctly whatever the capitals and spaces | 10 planned answers typed by Ms Okafor on a tablet | 10 of 10 correct | yes |
| SC3: a question appears within 1 second of the previous answer | 20 timed answers on a tablet during a lesson | 19 of 20 within 1 s; one took 2.4 s while the whole class logged in at once | **no** (19 of 20) |
| SC4: Ms Okafor finds a student's five most-missed elements in under 30 seconds | timed by Priya, three students chosen at random | 12 s, 9 s, 15 s | yes |

Three criteria are met and one is not, by a narrow margin and for a reason that is now understood. Ms Okafor accepts the product for use, on the condition that the slow log-in is investigated. The honest "no" in this table is not a weakness in the project: it is exactly what an acceptance test is for, and it gives the evaluation something real to discuss.
:::
:::

## Recording test evidence {#sec-evidence}

A test that is not recorded might as well not have happened — for your team (who will want to repeat it), for your client (who wants to know what was checked), and for an examiner (who can give credit only for what they can see).

::: definition Test log {#def-test-log}
A **test log** records each test carried out: its number (matching the test plan), the date, what was tested, the test data, the expected result, the **actual** result, whether it passed, and a reference to the **evidence** — a screenshot, the output of an automated test run, a photograph of the tablet screen, or a signed note from the client. When a test fails, the log records the fix and the date of the **retest**.
:::

::: example A test log entry {#ex-test-log}
Show the test-log entries for the boundary test of `band` from [[#ex-unittest]], before and after the fix.
::: solution
| no. | date | test | data | expected | actual | pass? | evidence |
|---|---|---|---|---|---|---|---|
| U14 | 3 Feb | `band` lower boundary of "developing" | 50 | `developing` | `needs practice` | **fail** | unittest output, fig. 4.12 |
| U14 (retest) | 3 Feb | as above, after changing `>` to `>=` in `band` (commit `e41c0a2`) | 50 | `developing` | `developing` | pass | unittest output, fig. 4.13; all 7 regression tests pass |

The failing result is kept, not deleted. Together, the two rows show the examiner that testing found a real bug, how it was fixed (with the commit, so the change can be seen), and that the fix was checked and broke nothing else. This is far stronger evidence than a log in which every test passes first time, which an experienced reader tends not to believe.
:::
:::

::: theorem The limits of testing {#thm-testing-limits}
Testing can show that a program contains bugs, but it cannot show that it contains none. A program passing all its tests is correct *for the inputs tested*.
:::

::: proof
Even a small program has far too many possible inputs to try them all. `check_answer` takes two strings; even restricted to strings of up to 10 letters, there are more than $52^{10} \approx 1.4 \times 10^{17}$ possible answers for each correct symbol. Any test suite tries only a tiny fraction of them, and a bug that shows up only on untried inputs will pass every test. A failing test proves a bug exists; a passing suite proves only that none of the tested cases fails. This is why we choose tests systematically — partitions, boundaries, coverage — to make the untested inputs as likely as possible to behave like tested ones, and why the most important programs are also *reasoned about*, with arguments such as the induction proofs of [[programming-techniques/recursion]] and the correctness arguments of [[algorithms-2]].
:::

::: quiz
Which **level** of testing is each? Choose the description of an **integration** test.
- [ ] Checking that `percentage_correct(1, 7)` returns 13.
- [x] Checking that results saved by the quiz session are read back correctly by the teacher view.
- [ ] Ms Okafor's class using the program for a week to see if it meets the success criteria.
- [ ] Checking on a school tablet that the whole program works with 30 students logged in at once.
::: solution
The second option tests two modules working together across their interface — integration. The first is a unit test, the third is acceptance testing (a beta test), and the fourth is a system test (the whole program, in its real environment, against a non-functional requirement).
:::
:::

::: history
In 1970 Edsger Dijkstra wrote, in his *Notes on Structured Programming*, that "program testing can be used to show the presence of bugs, but never to show their absence" — the point of [[#thm-testing-limits]]. A painful illustration came on 4 June 1996, when the first flight of the European Ariane 5 rocket ended about 40 seconds after launch with the rocket's self-destruction. Software reused from the smaller Ariane 4 converted a 64-bit floating-point number, a measurement of horizontal velocity, into a 16-bit signed integer. On Ariane 4's flight path the value always fitted; Ariane 5 flew faster, the value was too large, the conversion failed, and the guidance system shut down. The code had been tested — for Ariane 4. No test had used the new rocket's flight profile, a reminder that system tests must use the real environment and that reused code must be tested again in its new setting.
:::

## Where this leads {#sec-next}

The results of acceptance testing are the starting point of [[software-projects/evaluation]], which asks not only "does it work?" but "is it good, and what next?". The test plan and log become one of the largest sections of the report in [[software-projects/writing-up-a-project]]. For the detail of writing test cases and validating input, revisit [[programming-techniques/testing-and-validation]] and [[programming-techniques/error-handling]]; for finding the cause of a failed test, [[programming-techniques/debugging-strategies]]. Proving programs correct, rather than testing them, is taken further in the [Computer Science Atlas](/a/cs/).

::: summary
- Test at four **levels**: **unit** (functions), **integration** (modules together), **system** (whole program against requirements, in the real environment) and **acceptance** (client and users against the success criteria).
- **Automated unit tests** (`unittest`, `pytest`) are run after every change as a **regression** suite.
- **Black-box** tests come from the specification: one value per **equivalence partition** plus **boundary values**. **White-box** tests come from the code, aiming at **statement** and **branch coverage**.
- Integrate modules in stages, with **stubs** for unfinished modules below and **drivers** for those above.
- **Alpha** testing is done inside the team or school; **beta** testing by real users before the full release.
- Keep a **test log** with expected and actual results, evidence, fixes and retests — failures included.
- Testing shows the presence of bugs, never their absence: choose tests systematically.
:::

## Exercises

::: exercise Name the level {level=1}
Name the level of testing: (a) Wei checks that `normalise("  Na ")` returns `"na"`; (b) the head of science's class uses Quizzer for two weeks before deciding whether all classes should; (c) Tom checks that the student pages display the questions that the quiz session sends them; (d) the team runs the complete program on the school network with 30 tablets.
::: solution
(a) Unit. (b) Acceptance (a beta test). (c) Integration. (d) System.
:::
:::

::: exercise Black or white? {level=1}
Say whether each test was designed as black-box or white-box: (a) "The specification says quizzes have 5 to 30 questions, so test 4, 5, 30 and 31." (b) "There's an `except FileNotFoundError` on line 22 that no test reaches; add a test with a missing file." (c) "Try an answer containing an emoji."
::: solution
(a) Black-box — from the specification's boundaries. (b) White-box — from looking at the code and its coverage. (c) Black-box — an unusual but possible input, chosen without looking at the code (it is the kind of test a beta tester's real behaviour suggests).
:::
:::

::: exercise Count the tests {level=1 check="3"}
What is the smallest number of test values that achieves full branch coverage of `band` (without validation), as in the tracer figure? (Enter the number.)
::: solution
Three: one value for each of the three outcomes (≥ 80; 50–79; below 50). Each value takes exactly one path through the `if`/`elif`/`else`, and there are three paths, so fewer than three values cannot cover them all.
:::
:::

::: exercise Partitions for quiz length {level=2 check="7"}
A teacher chooses a quiz length, which must be a whole number from 5 to 30. Using equivalence partitions (below range, in range, above range) and boundary values, list a set of tests with one normal value per partition and both values at each boundary. How many tests is that? (Enter the number.)
::: solution
| partition | normal value | boundary values |
|---|---|---|
| below 5 (reject) | 2 | 4 |
| 5 to 30 (accept) | 12 | 5, 30 |
| above 30 (reject) | 50 | 31 |

Three normal values (2, 12, 50) and four boundary values (4, 5, 30, 31): **7** tests. Each boundary is tested on both sides — 4 and 5 at the lower edge, 30 and 31 at the upper. A thorough plan would add erroneous data of the wrong type, such as `"ten"` or `7.5`, which belong to no numeric partition.
:::
:::

::: exercise Write the stub {level=2}
The teacher view's function `report(get_results)` calls `get_results()`, which should return a dictionary from student name to a dictionary of wrong-answer counts, and returns a list of lines such as `"Ana: Fe (3), Cu (1)"`, listing each student's elements in decreasing order of wrong answers. Write a stub for `get_results` and a test of `report`, and write `report` so that the test passes.
::: solution
```python
def report(get_results):
    lines = []
    for name in sorted(get_results()):
        counts = get_results()[name]
        worst = sorted(counts.items(), key=lambda item: item[1], reverse=True)
        parts = [f"{symbol} ({n})" for symbol, n in worst]
        lines.append(name + ": " + ", ".join(parts))
    return lines


def stub_results():
    return {"Ben": {"Na": 2}, "Ana": {"Cu": 1, "Fe": 3}}


assert report(stub_results) == ["Ana: Fe (3), Cu (1)", "Ben: Na (2)"]
print(report(stub_results))
```

Output:

```text
['Ana: Fe (3), Cu (1)', 'Ben: Na (2)']
```

The stub's data is small and chosen so that the expected lines can be worked out by hand: names in alphabetical order, and within Ana's line Fe (3) before Cu (1) although Cu came first in the dictionary. (Calling `get_results()` on every pass of the loop works with the stub but would reload the real results each time; a reviewer would ask for it to be called once and stored.)
:::
:::

::: exercise Find the bug with a test {level=2}
This function is meant to return the symbols of questions answered wrongly at least twice. Write a test that fails, say what it reveals, and fix the function.

```python
def needs_practice(counts):
    return [symbol for symbol, wrong in counts.items() if wrong > 2]
```
::: solution
A boundary test at exactly 2:

```python
def needs_practice(counts):
    return [symbol for symbol, wrong in counts.items() if wrong > 2]

print(needs_practice({"Fe": 2, "Na": 1, "K": 5}))
```

Output:

```text
['K']
```

The expected result is `['Fe', 'K']`: Fe was answered wrongly twice, which is "at least twice". The condition should be `wrong >= 2`. With the fix the same call prints `['Fe', 'K']`. A test with only normal values such as 1 and 5 would have passed and hidden the bug.
:::
:::

::: exercise A system test plan {level=3}
Write eight system tests for Quizzer — at least two each for performance, security and recovery, and two for unusual input — giving the test, how to carry it out, and the expected result.
::: solution
For example:

| no. | kind | test and method | expected |
|---|---|---|---|
| S1 | performance | time 20 consecutive answers on a school tablet during a lesson | each next question within 1 s |
| S2 | performance | 30 students log in within one minute | all logged in within 10 s each; no errors |
| S3 | security | a student types the teacher view's address directly | redirected to the log-in page; no data shown |
| S4 | security | log in with a wrong class code five times | refused each time with a helpful message; no hint of valid codes |
| S5 | recovery | turn off the tablet's Wi-Fi after question 7, turn it on after 30 s | answers 1–7 saved; quiz continues from question 8 |
| S6 | recovery | upload a question file containing a row with a missing symbol | good rows loaded; the bad row reported with its line number |
| S7 | unusual input | type an answer 500 characters long | marked wrong; no crash; screen layout not broken |
| S8 | unusual input | a question file saved with accented names (e.g. "Néon") | names shown correctly on the tablets |

Each test runs the whole system in its real environment and states the expected result in advance. The results go in the test log, with evidence.
:::
:::

::: exercise A testing strategy for your project {level=3}
Write a one-page testing strategy for your own project, covering: which functions will have automated unit tests and how you will run them; how you will integrate the modules (top-down or bottom-up, with which stubs or drivers); at least five system tests including at least one non-functional one; how and with whom you will carry out acceptance testing against each success criterion; and how you will record evidence.
::: solution
Answers depend on the project. A strong strategy names real functions and real people; says when tests are run (after every commit, before every merge); chooses the integration order from the structure diagram; includes system tests in the real environment, not only on the developer's computer; matches every success criterion to an acceptance test; and describes a test log that records failures, fixes and retests with evidence such as test-run output, screenshots and commit hashes.
:::
:::

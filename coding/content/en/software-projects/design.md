Priya now knows what Quizzer must do. Ms Okafor has signed off the requirements and success criteria, and the temptation to open the editor and start typing is strong. But Quizzer is not one program of thirty lines; it is several hundred lines doing several different jobs — reading questions from a file, choosing the next question, checking an answer, saving results, drawing screens for students and for the teacher. If she starts at the top of an empty file and keeps going, those jobs will end up tangled together, and every change will break something unexpected.

**Design** is the stage where we decide how the program will be built, before building it. It answers five questions: what are the parts, and how do they fit together? What data is stored, in what form? What are the key algorithms? What will the user see? And how will we test it? Each answer is a small document — a diagram, a table, a page of pseudocode, a sketch, a test plan — and together they are a plan that a competent programmer (including Priya three months from now, who will have forgotten most of today) could follow. A design is not a promise that nothing will change: in an iterative project, each iteration revisits the design for the part being built. But a design written down can be checked, discussed with the client and improved before any code depends on it, which is when improvements are cheapest ([[software-projects/development-life-cycle#thm-late-change]]).

## Decomposition and structure {#sec-decomposition}

The first step is to break the problem into parts small enough to think about one at a time.

::: definition Top-down decomposition {#def-decomposition}
**Top-down decomposition** (also called **stepwise refinement**) breaks a problem into a few sub-problems, then breaks each sub-problem into smaller ones, and so on, until every part is small enough to be solved directly — typically by one function of a screen or less of code. A **structure diagram** (or **hierarchy chart**) draws the result as a tree: the whole problem at the top, and below each box the parts it is broken into.
:::

You met this idea for single programs in [[programming-techniques/structured-programming]]; for a project, the top levels of the tree are large parts called **modules**, each of which may be a separate file.

::: widget graph
nodes: Quizzer@3,3; Student quiz@1,2; Question bank@3,2; Teacher view@5,2; Log in@0,1; Choose next@1,1; Check answer@2,1; Load file@3,1; Validate rows@3,0; Save results@4,1; Weak elements@5,1; Class table@6,1
edges: Quizzer-Student quiz; Quizzer-Question bank; Quizzer-Teacher view; Student quiz-Log in; Student quiz-Choose next; Student quiz-Check answer; Question bank-Load file; Load file-Validate rows; Question bank-Save results; Teacher view-Weak elements; Teacher view-Class table
caption: Quizzer's structure diagram. The top box is the whole program; the three modules below it are the student's quiz, the question bank (everything to do with stored data) and the teacher view; the bottom rows are single functions. Drag boxes to tidy the tree. Notice that *Save results* sits under the question bank, not under the quiz: the quiz asks the bank to save, but only the bank knows how results are stored — which is what lets that decision change later without touching the quiz.
:::

How the parts are drawn matters less than how they are *chosen*. The test of a good decomposition is what happens when something changes.

::: definition Module, interface, cohesion and coupling {#def-module}
A **module** is a part of a program with a single purpose — in Python usually a file of related functions. Its **interface** is what other parts of the program may use: the names of its functions, their parameters and return values, and what each promises to do. A module has high **cohesion** when everything in it serves its one purpose. Two modules are **coupled** when one depends on the details of the other; coupling is **low** when they communicate only through each other's interfaces.
:::

::: theorem Aim for high cohesion and low coupling {#thm-cohesion}
Decompose a program so that each module has one clear purpose (high cohesion) and modules use each other only through small, documented interfaces (low coupling). Then a change inside one module does not require changes in the others, as long as its interface stays the same.
:::

::: proof
Suppose module A uses module B only by calling the functions in B's interface, relying only on what each promises (its parameters, return value and documented behaviour). If B's inside is changed — a different file format, a faster algorithm — but every interface function still keeps its promise, then every call A makes still behaves exactly as A expects, so A needs no change. If instead A reaches into B's details — reads B's file directly, or depends on the order in which B stores things — then a change to those details can break A. Low coupling limits the "blast radius" of a change to one module; high cohesion means most changes concern only one module in the first place, because each kind of decision lives in one place.
:::

::: example Where does it belong? {#ex-belongs}
Ms Okafor asks for three changes after iteration 2. Using the structure diagram, say which module each change belongs to and which modules it should *not* affect.

1. Questions should be read from a spreadsheet file she exports from her school system, which has the columns in a different order.
2. A student who gets a question wrong should see the correct answer in green.
3. The teacher view should list students alphabetically, not in the order they logged in.
::: solution
1. **Question bank** (*Load file*). The quiz and the teacher view should not change at all: they ask the bank for a list of questions and do not care where the list came from. If the quiz had opened the file itself, this change would have meant editing two modules.
2. **Student quiz** (the screen after *Check answer*). How an answer is checked does not change, only how the result is shown — so even *Check answer* should not change if it returns `True` or `False` and leaves display to the screen code.
3. **Teacher view** (*Class table*). The way results are saved does not change.

In each case the change touches one module, because each kind of decision — file format, display, ordering for the teacher — lives in exactly one place. That is [[#thm-cohesion]] at work.
:::
:::

## Data design {#sec-data}

Every program is built around its data. Deciding what is stored, with what type and what rules, before writing code prevents a common class of bugs — and is required evidence in most project specifications.

::: definition Data dictionary {#def-data-dictionary}
A **data dictionary** is a table describing every item of data a program stores: its name, its data type, its size or format, the validation rules it must satisfy, an example value, and a short description of what it means.
:::

::: example Quizzer's data dictionary {#ex-data-dictionary}
Write a data dictionary for one question in the question bank.
::: solution
| field | type | size / format | validation | example | description |
|---|---|---|---|---|---|
| `name` | string | 1–30 characters | required | `Iron` | name of the element, shown as the question |
| `symbol` | string | 1–3 characters | required; first letter a capital | `Fe` | the correct answer |
| `topic` | string | one of a fixed list | must be `metals`, `non-metals` or `noble gases` | `metals` | lets the teacher set a quiz on one topic |
| `right` | integer | $\ge 0$ | set by the program | `3` | times this student has answered correctly |
| `wrong` | integer | $\ge 0$ | set by the program | `1` | times this student has answered wrongly |

The first three fields are written by the teacher, so they need validation; the last two are written only by the program, so they need no validation on input but must never become negative. In Python one question can be a dictionary with these five keys, and the question bank a list of such dictionaries.
:::
:::

The data dictionary leads straight to a choice of **file format**. In [[programming-techniques/data-formats]] we compared CSV and JSON: CSV is a table that any spreadsheet program can open and edit, while JSON holds nested structures. Ms Okafor will write the questions herself, in a spreadsheet, so the question bank is stored as CSV. Students' results are written only by the program and may be nested (each student has a count for each element), so they are stored as JSON. Designing the format includes designing what happens when the file is wrong — because a file a person edits *will* be wrong sometimes.

::: example Loading and validating the question file {#ex-load}
Ms Okafor's first question file contains two mistakes. Write the loading function so that it keeps the good rows and reports the bad ones with their line numbers, as the data dictionary requires.
::: solution
The file `questions.csv`:

```text
name,symbol,topic
Iron,Fe,metals
Sodium,Na,metals
Oxygen,O,non-metals
Copper,Cu,metals
Chlorine,,non-metals
Potassium,K,metals
Gold,Au,metal
```

The program:

```python
import csv

TOPICS = {"metals", "non-metals", "noble gases"}

def load_questions(path):
    """Return (questions, problems) read from a CSV file with columns name, symbol, topic."""
    questions, problems = [], []
    with open(path, newline="", encoding="utf-8") as f:
        for line_no, row in enumerate(csv.DictReader(f), start=2):
            name = row["name"].strip()
            symbol = row["symbol"].strip()
            topic = row["topic"].strip()
            if not name or not symbol:
                problems.append(f"line {line_no}: name and symbol are required")
            elif not (1 <= len(symbol) <= 3 and symbol[0].isupper()):
                problems.append(f"line {line_no}: '{symbol}' is not a valid symbol")
            elif topic not in TOPICS:
                problems.append(f"line {line_no}: unknown topic '{topic}'")
            else:
                questions.append({"name": name, "symbol": symbol, "topic": topic,
                                  "right": 0, "wrong": 0})
    return questions, problems

questions, problems = load_questions("questions.csv")
print(len(questions), "questions loaded")
for q in questions:
    print(" ", q["name"], q["symbol"])
for p in problems:
    print("problem:", p)
```

Output:

```text
5 questions loaded
  Iron Fe
  Sodium Na
  Oxygen O
  Copper Cu
  Potassium K
problem: line 6: name and symbol are required
problem: line 8: unknown topic 'metal'
```

Each rule in the validation column of the data dictionary has become one test in the loop. Line numbers start at 2 because line 1 of the file is the header, which `csv.DictReader` reads for the column names. The function does not crash on a bad row and does not silently ignore it: it keeps the good questions *and* tells the teacher exactly what to fix ("unknown topic 'metal'" — she meant `metals`). That behaviour was decided in the design, before this code was written.
:::
:::

## Algorithms in pseudocode {#sec-pseudocode}

Most of a project's code is straightforward. A few parts are not, and these deserve to be designed as algorithms first, in **pseudocode**: a precise, language-independent description that a reader can check without knowing Python. This course uses the same conventions as [[software-projects/development-life-cycle#alg-spiral]]: `←` for assignment, capitalised keywords (`IF … THEN … ENDIF`, `FOR … ENDFOR`, `WHILE … ENDWHILE`, `FUNCTION … ENDFUNCTION`, `RETURN`), indentation for blocks, and list positions counted from 0.

Quizzer's most interesting algorithm decides which question to ask next. Ms Okafor wants students to practise what they get wrong, so a question answered wrongly should come back sooner. Priya's design gives each question a **priority**, its number of wrong answers minus its number of right ones, and always asks the question of highest priority — except that it never asks the same question twice in a row.

::: algorithm Choose the next question {#alg-choose}
```text
FUNCTION chooseNext(questions, last)
    // questions: list of records with fields wrong and right
    // last: position of the question just asked, or -1 at the start
    best ← -1
    bestPriority ← 0
    FOR i ← 0 TO LEN(questions) - 1
        IF i ≠ last THEN
            p ← questions[i].wrong - questions[i].right
            IF best = -1 OR p > bestPriority THEN
                best ← i
                bestPriority ← p
            ENDIF
        ENDIF
    ENDFOR
    RETURN best
ENDFUNCTION
```
When two questions have the same priority, the earlier one in the list is chosen, because the comparison is `>` rather than `≥`.
:::

Before turning pseudocode into code, we **dry-run** it: follow it by hand on a small example, recording each variable in a trace table. A dry run finds logical mistakes in a design when they cost an eraser to fix.

::: example Dry-running the algorithm {#ex-dry-run}
Four questions have (wrong, right) counts Fe (2, 1), Na (0, 2), K (3, 0), Cu (1, 1). The last question asked was K, at position 2. Dry-run [[#alg-choose]].
::: solution
| `i` | question | `i ≠ last`? | `p` | `best = -1 OR p > bestPriority`? | `best` | `bestPriority` |
|---|---|---|---|---|---|---|
| start | | | | | $-1$ | $0$ |
| 0 | Fe | yes | $2 - 1 = 1$ | yes ($best = -1$) | $0$ | $1$ |
| 1 | Na | yes | $0 - 2 = -2$ | no ($-2 > 1$ is false) | $0$ | $1$ |
| 2 | K | no | — | — | $0$ | $1$ |
| 3 | Cu | yes | $1 - 1 = 0$ | no ($0 > 1$ is false) | $0$ | $1$ |

The algorithm returns $0$: **Fe** is asked next. K has the highest priority ($3$) but was just asked, so it is skipped this time and will very likely be chosen on the following turn. The dry run also checks a subtle point of the design: `bestPriority` starts at $0$, but because the first eligible question always replaces `best = -1`, a list in which *every* priority is negative still gives a sensible answer. Without the `best = -1` test, Na's priority $-2$ could never beat the starting $0$, and an all-negative list would return $-1$ — a bug found on paper.
:::
:::

The same algorithm, written as a Python function with each question stored as a dictionary, follows. Step it and compare each row of its trace table with the dry run.

::: widget tracer
code: def choose_next(questions, last): |     best = -1 |     best_priority = 0 |     for i in range(len(questions)): |         if i != last: |             p = questions[i]["wrong"] - questions[i]["right"] |             if best == -1 or p > best_priority: |                 best = i |                 best_priority = p |     return best | | questions = [] | questions.append({"name": "Fe", "wrong": 2, "right": 1}) | questions.append({"name": "Na", "wrong": 0, "right": 2}) | questions.append({"name": "K", "wrong": 3, "right": 0}) | questions.append({"name": "Cu", "wrong": 1, "right": 1}) | print(questions[choose_next(questions, 2)]["name"])
vars: i; p; best; best_priority
caption: The choose-next algorithm on the four questions of the dry run: `questions[i]["wrong"]` is the pseudocode's `questions[i].wrong`. Step through and check that `best` changes only once, at `i = 0`, and that the line computing `p` is skipped when `i` is 2. The function returns the position 0, and the last line looks up its name. Then edit nothing but imagine the call `choose_next(questions, 0)`: which question would be chosen? (K, with priority 3.)
:::

::: warning Pseudocode that is really Python
Pseudocode should be precise enough to dry-run, but not tied to one language. `for q in questions[1:]:` or `dict.get(key, 0)` in a design are Python, and an examiner (or a teammate using another language) may not read them. Equally, pseudocode so vague that it says "choose the best question" is not a design at all: *how* is the best chosen? Aim for the level of [[#alg-choose]]: every step is something a programmer can translate line by line, and a reader can trace.
:::

## User interface design {#sec-interface}

The interface is the part of the program the users actually meet, and the part they will judge it by. Designing it means deciding what appears on each screen and how the user moves between screens.

::: definition Wireframe and navigation diagram {#def-wireframe}
A **wireframe** is a simple sketch of one screen showing the position of each element — headings, text, input boxes, buttons — without colours or images, annotated with what each element does. A **navigation diagram** (or screen flow) shows all the screens of a program and the actions that move the user from one to another.
:::

Sketch wireframes on paper first: they take minutes, and showing them to the client is a throwaway prototype that costs nothing to change. Annotate each sketch with the requirement or success criterion it serves.

::: widget fsm
states: L=Log in; Q=Question; F=Feedback; S=Summary; T=Teacher view
start: L
transitions: L,student code,Q; L,teacher code,T; Q,submit,F; F,next,Q; F,finish,S; S,again,Q; S,log out,L; T,log out,L
caption: Quizzer's navigation diagram as a state machine. Use the buttons to walk through a student's session: **student code**, **submit**, **next**, …, **finish**. Then try to reach the teacher view from the question screen: there is no arrow, deliberately — a student cannot open the teacher view, which is a privacy requirement made visible in the design. Which screens can you reach from *Summary*?
:::

::: example The question screen {#ex-wireframe}
Describe a wireframe for Quizzer's question screen, annotated with the requirements each element meets.
::: solution
From top to bottom:

1. **Progress line**, small: "Question 7 of 20". *Students asked how long the quiz would last (survey); it reduces anxiety.*
2. **The question**, large and centred: "What is the symbol for **Iron**?" *Readable on a tablet at arm's length (non-functional: font at least 24 pt).*
3. **One text box**, already selected so the keyboard opens at once. *Success criterion: 20 questions in under 5 minutes — no extra tap per question.*
4. **Submit button**, also triggered by the keyboard's Enter key. *Same criterion.*
5. Nothing else: no score, no timer, no other students' names. *Stakeholder need: no embarrassment; a timer is a Could-have, left out of iteration 1.*

The feedback screen that follows shows "Correct" or "Not quite — the symbol for Iron is **Fe**", with a tick or cross as well as green or red, because about one man in twelve has a form of colour blindness and colour alone must never carry meaning. Each choice is traceable to something in the analysis, which is what makes it a design rather than a decoration.
:::
:::

Some principles apply to nearly every interface: keep things **consistent** (the Submit button is always in the same place); give **feedback** for every action (the user should never wonder whether a tap worked); **prevent errors** rather than report them (a list to choose from instead of typing a topic name); minimise what the user must remember or type; and make it **accessible** — readable sizes, enough contrast, meaning not carried by colour alone, everything usable from the keyboard.

## Planning the tests {#sec-test-plan}

The last part of the design is the plan for testing — written *now*, before the code, from the requirements and the design.

::: definition Test plan {#def-test-plan}
A **test plan** is a table of tests to be carried out on the finished program. Each row gives a test number, what is being tested, the test data, the kind of data (**normal** — typical valid data; **boundary** — valid data at the edge of what is allowed, and invalid data just past it; **erroneous** — data that should be rejected), the **expected result**, and the requirement or success criterion it checks. When the test is carried out, the actual result and evidence are added.
:::

::: theorem Plan tests from the specification, not the code {#thm-plan-first}
Expected results in a test plan must come from the requirements and design, written before (or independently of) the code. A test whose expected result is copied from what the program actually does cannot find a bug.
:::

::: proof
A test finds a bug when the actual result differs from the expected one. If the expected result is read off the program's own output, the two agree by construction, whatever the program does — even if it is wrong. Only an expected result derived from what the program *should* do, which is stated in the requirements and design, can disagree with a wrong program. Writing the plan before the code guarantees this independence, and also often reveals gaps in the design: if you cannot say what the expected result is, the design has not decided.
:::

::: example A test plan for checking answers {#ex-test-plan}
The requirements say: answers are accepted whatever their capital letters or spaces. Write a test plan for *Check answer* when the correct symbol is `Fe`, then run it against Priya's function.
::: solution
| no. | data | kind | expected | checks |
|---|---|---|---|---|
| 1 | `Fe` | normal | accepted | functional req. 2 |
| 2 | `fe` | normal | accepted | functional req. 2 |
| 3 | ` FE ` (spaces around) | boundary | accepted | functional req. 2 |
| 4 | `F e` (space inside) | boundary | accepted | functional req. 2 |
| 5 | `Fe2` | erroneous | rejected | functional req. 2 |
| 6 | empty answer | erroneous | rejected | functional req. 2 |
| 7 | `Na` (another symbol) | erroneous | rejected | functional req. 1 |

Writing row 4 forced a design decision: should a space *inside* an answer be ignored? Priya asked Ms Okafor, who said yes — students on tablets often add a stray space. The design now says "remove all spaces", and the code follows the design:

```python
def normalise(text):
    """Remove spaces anywhere in the answer and ignore capital letters."""
    return text.replace(" ", "").lower()

def check_answer(given, correct):
    return normalise(given) == normalise(correct)

for given in ["Fe", "fe", " FE ", "F e", "Fe2", "", "Na"]:
    print(repr(given), check_answer(given, "Fe"))
```

Output:

```text
'Fe' True
'fe' True
' FE ' True
'F e' True
'Fe2' False
'' False
'Na' False
```

All seven actual results match the expected ones. Notice the order: the plan came first, it raised a question the requirements had not answered, the client answered it, and only then was the code written. `repr` shows the strings with quotes, so the spaces in test 3 are visible in the evidence.
:::
:::

::: quiz
Which pair of tests are **boundary** tests for the rule "a symbol has 1 to 3 characters"?
- [ ] `Fe` and `Cu`
- [x] a 3-character symbol such as `Uue`, and a 4-character string such as `Abcd`
- [ ] an empty string and the number 26
- [ ] `fe` and `FE`
::: solution
Boundary tests sit at the edge of the valid range and just past it: 3 characters (the largest valid length) should be accepted and 4 (the smallest invalid one) rejected. A full set would also test 1 character (accepted) and 0 (rejected). `Fe` and `Cu` are normal data; `fe` and `FE` test capitalisation, not length.
:::
:::

::: history
In 1972 David Parnas published "On the criteria to be used in decomposing systems into modules". He compared two ways of splitting the same small program into modules — one following the steps of the processing, the other hiding each design decision likely to change inside its own module — and showed that the second made changes far easier. His principle of **information hiding** is the idea behind interfaces and low coupling, and it underlies modules, classes and libraries in every modern language. The price of a badly specified interface was shown in 1999, when NASA lost the Mars Climate Orbiter: one piece of software produced figures in imperial units (pound-force seconds) while the software that used them expected metric units (newton-seconds), and the spacecraft approached Mars on the wrong path. Each part worked; the interface between them had not been designed precisely enough.
:::

## Where this leads {#sec-next}

With a design in hand, coding can start — one iteration at a time, each change recorded with [[software-projects/version-control]]. The test plan written here is carried out and extended in [[software-projects/testing-strategy]], and the interface sketches are tested with real users in [[software-projects/evaluation]]. For more on writing functions with clear interfaces, see [[programming-techniques/structured-programming]] and [[programming-techniques/code-quality]]; for designing larger programs around classes, see [[object-oriented-programming]]; for storing data in tables with keys, see [[databases-and-sql]].

::: summary
- **Decompose** the problem top-down into modules and functions, drawn as a **structure diagram**.
- Choose modules with **high cohesion** and **low coupling**, communicating through small **interfaces**, so that a change stays inside one module.
- A **data dictionary** gives every stored item a type, format, validation rule and example; it decides the file format and the validation code.
- Design the key algorithms in consistent **pseudocode** and **dry-run** them with a trace table before coding.
- Sketch each screen as an annotated **wireframe**, and the movement between screens as a **navigation diagram**; make interfaces consistent, give feedback and do not rely on colour alone.
- Write the **test plan** before the code, with normal, boundary and erroneous data and expected results taken from the requirements.
:::

## Exercises

::: exercise Name the diagram {level=1}
What is the name of a diagram that shows a problem at the top, broken into smaller and smaller parts below it? What process produces it?
::: solution
A **structure diagram** (or hierarchy chart); it is produced by **top-down decomposition** (stepwise refinement).
:::
:::

::: exercise Data dictionary entries {level=1}
Write data dictionary rows for two fields of a music-room booking: the room number (rooms 1 to 6) and the booking date.
::: solution
| field | type | size / format | validation | example | description |
|---|---|---|---|---|---|
| `room` | integer | 1 digit | $1 \le$ room $\le 6$ | `4` | practice room booked |
| `date` | date (stored as text) | `YYYY-MM-DD` | a real date; not in the past; a school day | `2027-01-18` | day of the booking |

Storing the date as `YYYY-MM-DD` text means dates sort correctly as strings, which is one reason the format is so widely used.
:::
:::

::: exercise Classify the test data {level=1}
A validation rule says a quiz length must be a whole number from 5 to 30. Classify each test value as normal, boundary or erroneous, and give the expected result: 12, 5, 30, 31, 4, "ten", 0.
::: solution
| value | kind | expected |
|---|---|---|
| 12 | normal | accepted |
| 5 | boundary | accepted |
| 30 | boundary | accepted |
| 31 | boundary (just past the edge) | rejected |
| 4 | boundary (just past the edge) | rejected |
| "ten" | erroneous | rejected |
| 0 | erroneous | rejected |

Some textbooks call 31 and 4 "invalid boundary" or "extreme" data; what matters is testing both sides of each edge.
:::
:::

::: exercise Dry-run again {level=2}
Dry-run [[#alg-choose]] on four questions with (wrong, right) counts A (0, 3), B (1, 1), C (1, 0), D (1, 0), with `last` $= -1$. Which position is returned?
::: solution
Priorities: A $-3$, B $0$, C $1$, D $1$. Since `last` is $-1$, no question is skipped.

| `i` | `p` | test | `best` | `bestPriority` |
|---|---|---|---|---|
| start | | | $-1$ | $0$ |
| 0 | $-3$ | `best = -1`: yes | $0$ | $-3$ |
| 1 | $0$ | $0 > -3$: yes | $1$ | $0$ |
| 2 | $1$ | $1 > 0$: yes | $2$ | $1$ |
| 3 | $1$ | $1 > 1$: no | $2$ | $1$ |

Position **2** (C) is returned. C and D tie on priority $1$; because the test is `>` and not `≥`, the earlier one wins.
:::
:::

::: exercise Find the design flaw {level=2}
A teammate designs Quizzer's teacher view so that it opens `results.json` directly and reads `data["students"][name]["Fe"]["wrong"]` to build its table. Explain, using the words *coupling* and *interface*, why this is a poor design, and suggest a better one.
::: solution
The teacher view depends on the *inside* of the question bank: the file name, the format and the exact nesting of the JSON. That is **high coupling**: if the bank changes how results are stored (a database instead of JSON, or a different nesting), the teacher view breaks too, although nothing about what it shows has changed. A better design gives the question bank an **interface** function such as `wrong_counts(student)`, returning a dictionary from symbol to number of wrong answers. The teacher view calls only that; how the counts are stored stays hidden inside the bank, as Parnas recommended.
:::
:::

::: exercise Off by one in a loader {level=2}
In a version of `load_questions`, the problems are reported with line numbers one too small: the missing symbol on line 6 of the file is reported as "line 5". What was probably wrong with the code, and why?
::: solution
The loop probably used `enumerate(csv.DictReader(f), start=1)` (or no `start`, giving 0 and an error of two). `DictReader` consumes line 1 of the file as the header, so the first *data* row is line 2 of the file. Starting the count at 2 makes the reported numbers match what the teacher sees when she opens the file — which is the point of reporting them.
:::
:::

::: exercise Pseudocode for a summary {level=3}
Write pseudocode, in the style of this chapter, for a function `weakest(questions, k)` that returns the names of the `k` questions with the most wrong answers, for the teacher view. You may assume a procedure that sorts a list of records by a field, largest first. Then write it in Python and test it on the four questions of [[#ex-dry-run]] with `k = 2`.
::: solution
```text
FUNCTION weakest(questions, k)
    sorted ← SORT questions BY wrong, LARGEST FIRST
    names ← empty list
    FOR i ← 0 TO MIN(k, LEN(sorted)) - 1
        APPEND sorted[i].name TO names
    ENDFOR
    RETURN names
ENDFUNCTION
```

The `MIN` guards against asking for more questions than exist. In Python:

```python
def weakest(questions, k):
    ordered = sorted(questions, key=lambda q: q["wrong"], reverse=True)
    return [q["name"] for q in ordered[:k]]

qs = [{"name": "Fe", "wrong": 2, "right": 1}, {"name": "Na", "wrong": 0, "right": 2},
      {"name": "K", "wrong": 3, "right": 0}, {"name": "Cu", "wrong": 1, "right": 1}]
print(weakest(qs, 2))
print(weakest(qs, 10))
```

Output:

```text
['K', 'Fe']
['K', 'Fe', 'Cu', 'Na']
```

Python's slice `ordered[:k]` already stops at the end of the list, so the second call returns all four instead of failing. Python's `sorted` is stable, so ties keep their original order.
:::
:::

::: exercise Design your own project {level=3}
For your own project, produce: (a) a structure diagram with at least two levels below the top; (b) a data dictionary for your main stored record; (c) pseudocode for your most complex algorithm, with a dry run on a small example; (d) a wireframe of your main screen, annotated with requirements; (e) a test plan of at least eight rows covering normal, boundary and erroneous data.
::: solution
Answers depend on the project. Check: every box in the structure diagram is a noun phrase or verb phrase for one job, and each module could be described in one sentence; every field in the data dictionary has a validation rule or is marked "set by the program"; the pseudocode uses consistent keywords and could be translated line by line; the dry run has a column for every variable that changes; every element of the wireframe is linked to a requirement; and every test in the plan has an expected result that you worked out from the requirements, not from running code.
:::
:::

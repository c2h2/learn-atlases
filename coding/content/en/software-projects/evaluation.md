At the end of a long project it is tempting to write an evaluation like this: "Overall my project was a success. The program works well and meets all of the requirements. My client was very happy with it. If I had more time I would make it into a mobile app and add artificial intelligence." Every sentence is a claim, and not one is supported. Which requirements? Works well by what measure? How do we know the client was happy, and with what? Why a mobile app — did any user ask for one? An examiner reading this learns nothing, and neither does the developer.

**Evaluation** is the last stage of the life cycle, and the one that turns a program into a finished project. It asks three questions, each answered with evidence: *Does the product meet the success criteria we set at the start?* *Is it usable and maintainable — good to use, and good to keep working on?* *What are its limitations, and what should be done next?* An honest evaluation, including the parts that did not work, is worth more than a glowing one, because it shows that the developer understands their product and their users. This chapter shows how to carry one out for Quizzer, using the results of the acceptance tests from [[software-projects/testing-strategy]] and some new evidence from real users.

## Judging against the success criteria {#sec-criteria}

The success criteria written during analysis ([[software-projects/requirements-and-analysis#sec-criteria]]) were designed for exactly this moment. Each has a method of checking it; now each is checked, and the result is reported with its evidence.

::: definition Evaluation against success criteria {#def-evaluation}
To **evaluate** a product against its success criteria, take each criterion in turn and state: whether it is **met**, **partly met** or **not met**; the **evidence** for that judgement (test results, measurements, user feedback, with references to where they are shown); and, for any criterion not fully met, **why**, and what could be done about it.
:::

::: theorem Every claim needs evidence {#thm-evidence}
In an evaluation, every judgement must point to evidence that a reader can check; a criterion described as met without evidence should be treated as not shown to be met.
:::

::: proof
The evaluation is read by someone — a client, an examiner, a future developer — who was not present when the product was tested. They can distinguish a criterion that was actually met from one that the developer believes was met only by looking at the evidence: the test log, the timed trial, the survey results. A claim with no evidence is consistent both with the criterion being met and with it not being met, so it gives the reader no information. Equally, a reference to evidence lets the reader check the judgement, and disagree if it is wrong — which is what makes an evaluation trustworthy.
:::

::: example Quizzer's criteria {#ex-criteria}
Quizzer had six success criteria. Using the acceptance tests and the results of three weeks' use, evaluate them.
::: solution
| criterion | judgement | evidence | comment |
|---|---|---|---|
| SC1: 80% of students finish a 20-question quiz in under 5 minutes | **met** | acceptance test: 23 of 26 (88%); test log A1 | The three slower students were typing on the tablets' on-screen keyboard for the first time; in week 2 all 26 finished in time. |
| SC2: answers marked correctly whatever the capitals and spaces | **met** | unit tests U1–U7; acceptance test A2 (10 of 10 on a tablet) | |
| SC3: next question within 1 second | **partly met** | A3: 19 of 20 within 1 s; one took 2.4 s while the whole class logged in at once | Normal use meets the criterion; the delay happens only in the first minute of a lesson. Loading the question file once per class, instead of once per student, should fix it. |
| SC4: teacher finds a student's five most-missed elements in under 30 seconds | **met** | A4: 12 s, 9 s, 15 s | Ms Okafor commented that she would like to see the whole class at once — see next steps. |
| SC5: class average on Ms Okafor's paper test improves after three weeks | **partly met** | average rose from 11.2 to 14.6 out of 20 (her mark book) | A real rise, but other things also changed (a test was announced), so it cannot all be credited to Quizzer. |
| SC6: questions available in Chinese for two new students | **not met** | — | The question file has no second-language column. Postponed after discussion with Ms Okafor in week 9, when the slow log-in was more urgent (log entry 23). |

Three met, two partly met, one not met. Each judgement points to evidence, each "partly" or "not" has a reason, and SC5 is reported with appropriate caution: the evidence fits Quizzer having helped, but does not prove it. This table is the heart of the evaluation.
:::
:::

A short program can produce the summary count, which is useful in a report with many criteria:

```python
criteria = [
    ("SC1", "20 questions in under 5 minutes", "met"),
    ("SC2", "answers marked whatever capitals and spaces", "met"),
    ("SC3", "next question within 1 second", "partly"),
    ("SC4", "teacher finds weak elements in 30 s", "met"),
    ("SC5", "class average on paper test improves", "partly"),
    ("SC6", "questions in Chinese for new students", "not met"),
]
counts = {}
for code, text, status in criteria:
    counts[status] = counts.get(status, 0) + 1
for status in ["met", "partly", "not met"]:
    print(f"{status:8} {counts.get(status, 0)}")
```

Output:

```text
met      3
partly   2
not met  1
```

::: warning "All criteria met" with no evidence
The commonest weakness in project evaluations is a list of criteria each followed by "Met ✓" and nothing else. Even when true, it earns little credit, because nobody can check it. The second commonest is hiding failures — quietly dropping a criterion that was not met, or redefining it after the event ("the program is fast" becomes met because the developer feels it is fast). Report what you set out to do, what happened, and the evidence, even when the answer is "not met". A clear explanation of a failure shows more understanding than an unsupported success.
:::

## Usability {#sec-usability}

A program can meet every functional requirement and still be unpleasant or confusing to use. Usability is judged by watching real users and asking them.

::: definition Usability {#def-usability}
**Usability** is the extent to which particular users can use a product to achieve their goals with **effectiveness** (they complete the task correctly), **efficiency** (without wasted time or effort) and **satisfaction** (they find it acceptable, even pleasant), in a particular context of use.
:::

### Usability testing

::: algorithm A simple usability test {#alg-usability-test}
```text
1. Choose 3 to 5 typical users (not the developer, not close friends).
2. Write 3 to 5 realistic tasks, e.g. "Start a quiz on metals and answer five questions".
3. For each user, one at a time:
     explain that the product is being tested, not them;
     give each task in writing; ask them to think aloud as they work;
     watch and take notes — do not help, unless they are completely stuck;
     record: task completed or not, time taken, where they hesitated or erred.
4. Afterwards, ask them to fill in a short questionnaire (such as the SUS).
5. List the problems seen, how many users met each, and how serious each was.
```
The **think-aloud** step — the user says what they are looking for, what they expect and what puzzles them — shows *why* a problem happens, not only that it did.
:::

Why only three to five users? Because most usability problems are met by many users, so the first few users find most of them. Jakob Nielsen and Tom Landauer modelled this: if each user has probability $L$ of meeting a given problem, then $n$ users together find a proportion

$$
1 - (1 - L)^n
$$ {#eq-nielsen}

of the problems. In the projects they studied, $L$ averaged about $0.31$.

```python
L = 0.31    # chance that one user meets a given problem
for n in range(1, 11):
    found = 1 - (1 - L) ** n
    print(f"{n:2} users: {100 * found:5.1f}% of problems found")
```

Output:

```text
 1 users:  31.0% of problems found
 2 users:  52.4% of problems found
 3 users:  67.1% of problems found
 4 users:  77.3% of problems found
 5 users:  84.4% of problems found
 6 users:  89.2% of problems found
 7 users:  92.6% of problems found
 8 users:  94.9% of problems found
 9 users:  96.5% of problems found
10 users:  97.6% of problems found
```

::: widget plot
f: 1 - (1 - L)^x
x: 0, 15
y: 0, 1
sliders: L=0.31:0.05:0.8:0.01
points: 5,0.844
labels: \text{share of problems found by } n \text{ users}
caption: The proportion of usability problems found by $n$ users (across), if each user meets each problem with probability $L$. With $L = 0.31$ five users find about 84%, and each extra user adds less than the one before. Lower $L$ to $0.1$ — problems that only a few users meet — and see how many more users are needed. This is why Nielsen recommended several small tests, fixing problems between them, rather than one large test.
:::

The model assumes every problem is equally likely to be met, which is not true; rare problems need more users, and different kinds of user (teachers and students) need separate tests. But its lesson holds: a small test with real users, done early, finds most of what matters.

### Measuring satisfaction: the SUS

To put a number on satisfaction, many projects use the **System Usability Scale** (SUS): ten statements, each answered from 1 (strongly disagree) to 5 (strongly agree). The odd-numbered statements are positive ("I thought the system was easy to use"); the even-numbered ones are negative ("I found the system unnecessarily complex"). Alternating them stops people from ticking the same column all the way down without reading.

::: algorithm SUS score {#alg-sus}
```text
total ← 0
FOR item ← 1 TO 10
    IF item is odd THEN total ← total + (answer[item] - 1)
    ELSE total ← total + (5 - answer[item])
    ENDIF
ENDFOR
score ← total × 2.5
```
Each item contributes 0 to 4, so the total is 0 to 40 and the score 0 to 100. A SUS score is not a percentage; an average around 68 is often quoted as typical across many products.
:::

::: example Scoring a SUS survey {#ex-sus}
Five students completed the SUS after using Quizzer. Compute their scores and the mean.
::: solution
```python
def sus_score(responses):
    """System Usability Scale: ten answers from 1 (strongly disagree) to 5 (strongly agree)."""
    total = 0
    for item, r in enumerate(responses, start=1):
        if item % 2 == 1:          # odd items are positive statements
            total += r - 1
        else:                      # even items are negative statements
            total += 5 - r
    return total * 2.5

students = {
    "S1": [4, 2, 5, 1, 4, 2, 5, 1, 4, 2],
    "S2": [3, 2, 4, 2, 4, 3, 4, 2, 3, 3],
    "S3": [5, 1, 5, 1, 5, 1, 5, 2, 5, 1],
    "S4": [2, 4, 3, 3, 3, 2, 3, 4, 2, 3],
    "S5": [4, 2, 4, 2, 5, 2, 4, 1, 4, 2],
}
scores = [sus_score(r) for r in students.values()]
for name, s in zip(students, scores):
    print(name, s)
print("mean:", sum(scores) / len(scores))
```

Output:

```text
S1 85.0
S2 65.0
S3 97.5
S4 42.5
S5 80.0
mean: 74.0
```

Check S1 by hand: the odd items $4, 5, 4, 5, 4$ give $3 + 4 + 3 + 4 + 3 = 17$; the even items $2, 1, 2, 1, 2$ give $3 + 4 + 3 + 4 + 3 = 17$; $34 \times 2.5 = 85$. The mean of 74 is above the often-quoted typical 68 — a good result, but from only five students. The spread matters as much as the mean: S4's score of 42.5 is low, and the evaluation should ask why. Priya's notes from the think-aloud session show that S4 did not notice the **Submit** button below the on-screen keyboard and thought the quiz had frozen — a specific, fixable problem that the mean alone would have hidden.
:::
:::

::: quiz
In a usability test, a user cannot find how to start a quiz and asks Priya for help. What should Priya do?
- [ ] Show them immediately, so that the test can continue.
- [x] Wait, encourage them to say what they are looking for, and help only if they are completely stuck — then record that the task failed and where.
- [ ] Explain that they are using it wrongly.
- [ ] Leave this user out of the results, since they are unusual.
::: solution
The user's difficulty is exactly the information the test exists to find. Helping at once hides it; blaming the user misreads it (the product, not the user, is being tested); dropping them distorts the results. Waiting and listening shows *why* they are stuck. If they truly cannot continue, help, but record the task as not completed without help.
:::
:::

### Feedback from the client

The client's view is evidence too, but only if it is collected with care. "Are you happy with it?" invites a polite "yes" that tells nobody anything. Better questions are specific and tied to the success criteria and to real use: they ask what the client *did* with the product, what it changed, and what is still missing.

::: example Asking the client {#ex-client-feedback}
Write five questions for Priya's final meeting with Ms Okafor, and say what each is for.
::: solution
1. "Over the three weeks, how often did you use the teacher view, and what did you do with what it showed you?" — finds out whether SC4's feature is actually *used*, and for what; a feature that meets its criterion but is never used is a finding in itself.
2. "Was there anything you expected Quizzer to do that it didn't?" — surfaces missing requirements (this is where the class-wide summary came from).
3. "What did students say about it, or what did you see them do?" — second-hand but useful evidence about satisfaction from people who would not fill in a form.
4. "If Quizzer were withdrawn tomorrow, what would you go back to, and what would you miss?" — measures value without asking for praise.
5. "Which of these three possible improvements would you want first: Chinese names, a class summary, or a timer?" — turns the next steps into a decision the client makes, as the product owner should.

Priya records the answers in writing, with the date, and asks Ms Okafor to read and confirm the notes, so that the feedback can appear as evidence in the report rather than as a remembered conversation.
:::
:::

## Maintainability {#sec-maintainability}

A program that will be used will be changed: by its author next year, or by someone else. **Maintainability** is how easily it can be understood, corrected, adapted and extended. It is judged from the code and documentation, not from the running program.

::: definition Maintainability {#def-maintainability}
A program is **maintainable** when another competent programmer could understand it and change it safely in reasonable time. Features that support this include: a modular structure with clear interfaces; meaningful names; short functions that each do one thing; comments and docstrings explaining purpose and anything surprising; no duplicated logic; an automated test suite; and documentation of how to install, run and change the program.
:::

Some of these can be measured. A short program using Python's `ast` module, which reads Python source as a tree, can list each function's length and whether it has a docstring:

::: example Measuring the teacher module {#ex-measure}
Run a measuring script over the teacher view's module and evaluate what it shows.
::: solution
The script `measure.py`:

```python
import ast
import sys

source = open(sys.argv[1], encoding="utf-8").read()
tree = ast.parse(source)
for node in ast.walk(tree):
    if isinstance(node, ast.FunctionDef):
        length = node.end_lineno - node.lineno + 1
        doc = "yes" if ast.get_docstring(node) else "no"
        flag = "  <- long" if length > 20 else ""
        print(f"{node.name:20} {length:3} lines  docstring: {doc}{flag}")
```

Run on `teacher.py`:

```console
$ python3 measure.py teacher.py
weakest                4 lines  docstring: yes
page                  25 lines  docstring: no  <- long
percentage_correct     6 lines  docstring: yes
```

The function `page` is the one to look at. Reading it shows three problems. It is long because it does three jobs: it adds up each student's right and wrong answers, works out a percentage, and builds the HTML. It has no docstring. And it contains its own copy of the percentage formula,

```python
pct = (200 * right + right + wrong) // (2 * (right + wrong))
```

instead of calling `percentage_correct`, which is defined a few lines further down the same file. If the rounding rule ever changes, someone will fix one copy and not the other. In the evaluation, Priya writes: "Maintainability is good in the quiz and bank modules (functions under 15 lines, all documented, 31 unit tests) but weaker in the teacher view: `page` is 25 lines, does three jobs and duplicates the percentage formula. Splitting it into `totals`, `percentage_correct` and `render_row` would make it easier to change; the unit tests would allow this to be done safely." Measuring is a starting point; judgement, with examples, is the evaluation.
:::
:::

## Limitations and next steps {#sec-limitations}

::: definition Limitation {#def-limitation}
A **limitation** is something the product cannot do, or does poorly, that matters to its users: a success criterion not met, a problem found in testing, a restriction of its design (it works only for one class at a time; it cannot handle images), or a need discovered during evaluation that was not in the original requirements.
:::

For each important limitation, a good evaluation proposes a **next step**: what should be changed, how it could be done, and roughly how much work it would be. Improvements must be **realistic** — connected to real evidence, achievable by someone with the developer's skills — and **prioritised**, as the backlog was.

::: example Rewriting the next steps {#ex-next-steps}
Improve this "future developments" section: *"In the future I would add more features, make it into an app, add AI to make the questions smarter and make the design better."*
::: solution
| limitation (evidence) | next step | how | effort |
|---|---|---|---|
| The question screen's Submit button is hidden by the on-screen keyboard (S4's think-aloud; SUS 42.5) | Move Submit above the keyboard and submit on Enter | change the page layout; retest with three students | an hour |
| The first minute of a lesson can be slow (SC3, test A3) | Load the question file once per class, not per student | cache the questions in the bank module; time again with 30 tablets | a day |
| No second-language questions (SC6 not met) | Add an optional "Chinese name" column to the question file | extend the data dictionary, the loader and the question screen; validation for the new column | two to three days |
| Ms Okafor wants to see the whole class's weakest elements at once (feedback on SC4) | A class summary on the teacher view | new function using the existing `weakest`, one new page | a day |

Each row starts from a piece of evidence, says what would be done and how, and estimates the effort, so the client could choose. "Add AI" disappears: no user asked for it and nothing in the evidence suggests it. ("Make it smarter" was really about choosing questions well — which [[software-projects/design#alg-choose]] already does; if evidence showed it could be better, a specific change could be proposed.) "Make it into an app" also goes: the school's tablets run a browser, which is why Quizzer is a web page.
:::
:::

::: history
The **System Usability Scale** was created by John Brooke in 1986, while he was working at Digital Equipment Corporation, as a "quick and dirty" way to compare the usability of systems; published in 1996, it became one of the most widely used usability questionnaires because it is short, free and gives a single score. In 1993 Jakob Nielsen and Tom Landauer published the model of [[#eq-nielsen]], from data on many usability studies, and Nielsen's later advice to "test with five users" — then fix the problems and test again — made small, frequent usability tests normal practice. Both ideas share the spirit of this chapter: modest, honest, repeatable evidence is better than a large claim.
:::

## Where this leads {#sec-next}

The evaluation is one of the main sections of the report in [[software-projects/writing-up-a-project]], and the next steps become the backlog for whoever continues the project — possibly you. For the design ideas behind usability, revisit the interface principles of [[software-projects/design#sec-interface]]; for the code habits behind maintainability, [[programming-techniques/code-quality]]. The wider question of whether a product is *good for* its users and society — privacy, fairness, environmental cost — is taken up in [[computing-and-society]].

::: summary
- Evaluate against **each success criterion**: met, partly met or not met, with **evidence** and an explanation for anything not fully met.
- Every claim needs evidence that a reader can check; report failures honestly.
- **Usability** means effectiveness, efficiency and satisfaction for real users; test it with **3–5 typical users**, realistic tasks and **think-aloud**, without helping.
- $n$ users find about $1 - (1 - L)^n$ of the problems, so small tests find most problems; test, fix, test again.
- The **SUS** gives a satisfaction score from 0 to 100 from ten answers; look at the spread, not only the mean.
- **Maintainability** — structure, names, short functions, docstrings, no duplication, tests — is judged from the code, with examples.
- Propose **realistic, prioritised next steps**, each tied to a limitation and its evidence, with how and how much.
:::

## Exercises

::: exercise Met or not? {level=1}
A success criterion says: "In a trial, at least 9 of 10 students log in without help within 1 minute." In the trial, 8 students did, 1 needed help and 1 took 75 seconds. Is it met, partly met or not met? Write the evaluation sentence.
::: solution
**Not met** (8 of 10, below the threshold of 9), though close. For example: "SC2 was not met: 8 of 10 students logged in without help within a minute (test A2). One needed help finding the class code box and one took 75 s; moving the class code box to the top of the page should address both."
:::
:::

::: exercise SUS by hand {level=1 check="75"}
A user's SUS answers are 4, 2, 4, 2, 4, 2, 4, 2, 4, 2. What is the SUS score? (Enter the score.)
::: solution
Each odd item contributes $4 - 1 = 3$ and each even item $5 - 2 = 3$; the total is $10 \times 3 = 30$, and $30 \times 2.5 = 75$.
:::
:::

::: exercise Five users {level=1 check="67.2"}
Using the model $1 - (1 - L)^n$ with $L = 0.2$, what percentage of problems do 5 users find? Give your answer to 1 decimal place. (Enter the percentage.)
::: solution
$1 - 0.8^5 = 1 - 0.32768 = 0.67232$, which is **67.2%**. With problems that each user is less likely to meet, five users find noticeably less than with $L = 0.31$.
:::
:::

::: exercise Find the bug in sus_score {level=2}
A student's version of the SUS function gives 25.0 for the answers `[4, 2, 4, 2, 4, 2, 4, 2, 4, 2]`, whose correct score is 75 (see the exercise above). Find the bug.

```python
def sus_score(responses):
    total = 0
    for item in range(10):
        r = responses[item]
        if item % 2 == 1:
            total += r - 1
        else:
            total += 5 - r
    return total * 2.5

print(sus_score([4, 2, 4, 2, 4, 2, 4, 2, 4, 2]))
```
::: solution
`range(10)` numbers the items from 0, so the first statement has index 0, which is *even*, and is scored as a negative statement. Every item is scored the wrong way round: the odd-numbered statements (answers 4) contribute $5 - 4 = 1$ instead of $3$, and the even-numbered ones (answers 2) contribute $2 - 1 = 1$ instead of $3$. The total is $10$ and the score $25.0$.

Fix it with `if item % 2 == 0:` — or count from 1 with `enumerate(responses, start=1)` as in [[#ex-sus]] — and the function gives 75.0. On S1's answers from the example the buggy version gives 15.0 instead of 85.0: the bug turns high scores into low ones, and the mean of a whole survey would be badly wrong. The lesson for evaluation: check a scoring program by hand on one example before trusting its output.
:::
:::

::: exercise Rewrite the evaluation {level=2}
Rewrite this evaluation of one criterion so that it meets [[#thm-evidence]]: *"SC4 (teachers can find weak students quickly): Met. Ms Okafor said it was really good."*
::: solution
"SC4 — the teacher can find a named student's five most-missed elements in under 30 seconds — was **met**. In test A4 Priya timed Ms Okafor finding three randomly chosen students: 12 s, 9 s and 15 s (screen recording, appendix C). Ms Okafor's written feedback (appendix D) adds that she would like a class-wide view as well; this is listed as a next step." The rewrite states the criterion exactly, gives the measured evidence and where to find it, and treats the client's comment as evidence of a further need rather than as proof of success.
:::
:::

::: exercise Maintainability review {level=2}
List four specific problems that make this function hard to maintain, and rewrite it.

```python
def f(d):
    t = 0
    for k in d:
        t = t + d[k][0]
    x = 0
    for k in d:
        x = x + d[k][1]
    return round(t / (t + x) * 100)
```
::: solution
1. **Names**: `f`, `d`, `t`, `x`, `k` say nothing; the reader must guess that `d` maps symbols to (right, wrong) pairs.
2. **No docstring**: nothing says what the function returns or what `d` must look like.
3. **Duplication and a hidden bug**: the same percentage logic as `percentage_correct`, rewritten with `round` (which rounds halves to even) and with no check for zero answers, so an empty dictionary raises `ZeroDivisionError`.
4. **Magic indices**: `[0]` and `[1]` for right and wrong are easy to swap by mistake.

```python
def percentage_correct(right, wrong):
    """Return the percentage of answers that were right, rounded half up (0 if none)."""
    answered = right + wrong
    if answered == 0:
        return 0
    return (200 * right + answered) // (2 * answered)


def overall_percentage(counts):
    """counts maps each symbol to a (right, wrong) pair; return the overall percentage right."""
    total_right = sum(right for right, wrong in counts.values())
    total_wrong = sum(wrong for right, wrong in counts.values())
    return percentage_correct(total_right, total_wrong)


print(overall_percentage({"Fe": (3, 1), "Na": (2, 2)}))
print(overall_percentage({}))
```

Output:

```text
63
0
```

($5$ right out of $8$ is $62.5\%$, which rounds half up to $63$.)
:::
:::

::: exercise Plan a usability test {level=3}
Plan a usability test of Quizzer's **teacher** pages: who you would test with and how many, four realistic tasks, what you would record, and what you would do with the results.
::: solution
**Users:** four science teachers other than Ms Okafor (she helped design it, so she is no longer typical), including at least one who rarely uses computers. Teachers and students are different kinds of user, so they need their own test; four teachers should find most of the common problems.

**Tasks:** (1) Upload the attached question file for your Year 9 class. (2) Find which three elements Ana Silva gets wrong most often. (3) Find which element the whole class gets wrong most. (4) Correct the spelling of "Potasium" in the question bank.

**Record** for each user and task: completed without help / with help / not completed; time; where they hesitated, what they said (think-aloud); errors. Then each teacher completes the SUS.

**Afterwards:** list each problem with the number of teachers who met it and its seriousness (blocks the task / slows it / cosmetic); fix the serious ones; test again with two or three different teachers to check the fixes. Report the results, SUS scores and changes in the evaluation.
:::
:::

::: exercise Evaluate your own project {level=3}
For a project you have built (or a program you have written for this course), write an evaluation with: a table judging every success criterion with evidence; a summary of one usability test with at least three users; a maintainability assessment with at least two specific examples from the code; and at least three limitations, each with a realistic next step and an estimate of effort.
::: solution
Answers depend on the project. Check it against the chapter: every judgement points to evidence a reader could find; any criterion not fully met is explained, not hidden; usability results come from real users doing set tasks, not from your own opinion; maintainability comments name functions and lines; and each next step is linked to evidence, is something you could actually do, and has an effort estimate. If you find yourself writing "add AI" or "make it an app", ask which user, and which piece of evidence, asked for it.
:::
:::

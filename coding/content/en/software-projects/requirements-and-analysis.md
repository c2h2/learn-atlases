There is an old cartoon, copied onto office walls for decades, that shows a series of drawings of a tree swing. The first is "what the customer asked for"; the next are "what the analyst understood", "what the programmer built", "what was delivered", and finally "what the customer really needed" — a simple tyre hanging from a branch. Every picture is different. The joke lasts because it is true: most software that fails does not fail because the code is wrong, but because it solves a problem slightly — or completely — different from the one its users had.

In [[software-projects/development-life-cycle]] Priya learned this for herself: she wrote a terminal quiz before discovering that Ms Okafor's class uses tablets that only run a web browser, and that what Ms Okafor wanted most was to see who was struggling. This chapter is about the stage she skipped, **analysis**: choosing a problem of the right size, finding out who it matters to, asking them the right questions, learning from programs that already exist, and writing down — precisely enough to check later — what the finished program must do. It is the stage where a project is won or lost, and it needs no code at all; but as we will see, a little Python helps with the evidence.

## Choosing a problem of the right size {#sec-size}

The first decision is the problem itself. For a school project it needs three properties at once.

::: definition A suitable project problem {#def-suitable}
A problem is **suitable** for a school software project when

1. it has **real users** — at least one person, ideally a **client** outside the developer, who needs the program and can be asked about it and can try it;
2. it is **computationally rich** enough to show your skills — it needs, for example, non-trivial algorithms, a data structure or file of your own design, validation, and more than a few screens of code; and
3. it is **achievable** in the time available by the people available, with the hardware and software they have, while still leaving time to test, evaluate and write up.
:::

The third property is the one students most often misjudge. A project is a fixed amount of time — say 60 hours of coding over a term — and features compete for it. The way to keep a project achievable is to decide early what is essential and what is a bonus.

::: definition MoSCoW prioritisation {#def-moscow}
**MoSCoW prioritisation** sorts the features of a project into four groups:

- **Must have** — without these the product does not solve the problem;
- **Should have** — important, but the product is still useful without them;
- **Could have** — desirable extras, built only if time allows;
- **Won't have (this time)** — agreed to be out of scope, perhaps for a later version.

The Musts are built first; a project that finishes all its Musts and some Shoulds is a success.
:::

The "Won't have" group is the most valuable of the four, because writing a feature there is a decision, agreed with the client, that saves an argument later.

::: example Fitting Priya's features into 60 hours {#ex-scope}
Priya estimates the hours each feature of Quizzer would take, and agrees its MoSCoW priority with Ms Okafor. She has about 60 hours for coding. Which features fit, if she builds them in priority order and never starts a feature she cannot finish?
::: solution
```python
features = [  # (feature, priority, estimated hours)
    ("ask questions and check answers", "M", 10),
    ("load questions from a file", "M", 8),
    ("save each student's results", "M", 12),
    ("teacher view of weak elements", "S", 15),
    ("wrong answers come back more often", "S", 10),
    ("timer and high-score table", "C", 8),
    ("periodic-table picture quiz", "C", 20),
    ("mobile app version", "W", 40),
]
available = 60
used = 0
for name, priority, hours in features:
    if priority != "W" and used + hours <= available:
        used += hours
        print(f"build   {priority}  {hours:2}h  {name}")
    else:
        print(f"later   {priority}  {hours:2}h  {name}")
print("hours planned:", used, "of", available)
```

Output:

```text
build   M  10h  ask questions and check answers
build   M   8h  load questions from a file
build   M  12h  save each student's results
build   S  15h  teacher view of weak elements
build   S  10h  wrong answers come back more often
later   C   8h  timer and high-score table
later   C  20h  periodic-table picture quiz
later   W  40h  mobile app version
hours planned: 55 of 60
```

The three Musts take 30 hours and both Shoulds another 25, leaving 5 hours — not enough for the 8-hour timer. The program's rule (skip any feature that does not fit) is a **greedy** choice taken in priority order; it is how a sensible developer plans, too.

Two cautions. First, the estimates are guesses, and beginners' guesses are usually too small; many developers multiply their first estimate by 1.5 or 2. With a factor of 1.5 the Musts take 45 hours and only the 10-hour Should still fits, with no margin at all; with a factor of 2 the Musts alone fill all 60 hours. Either is a more honest plan than the first. Second, the 5 spare hours are not spare: they are the margin for everything that goes wrong.
:::
:::

::: warning The project that is too big
"A social network for our school", "an app like a well-known video platform", "a 3D open-world game": these ideas fail the third test, and students who choose them usually hand in a fraction of a large program instead of the whole of a small one. A good test: can you describe the Must-have version in two sentences, and could you build a rough version of its hardest part in a weekend? If not, cut it down — a club's booking system rather than a school social network, a single puzzle game rather than an open world.
:::

## Stakeholders {#sec-stakeholders}

Before asking what the program should do, we must know whom to ask.

::: definition Stakeholder {#def-stakeholder}
A **stakeholder** is a person or group who affects, or is affected by, a software project. **Users** interact with the program directly; the **client** (or customer) is the person who wants the program and decides whether it is acceptable; other stakeholders may be affected without using it, or may impose constraints on it.
:::

For a school project the client is usually one person, but the users may be many, and their needs can differ. Students want a quiz that is quick and not embarrassing; the teacher wants information about the class; the school's IT technician wants nothing installed that could break the network.

::: example Quizzer's stakeholders {#ex-stakeholders}
List the stakeholders of Quizzer and say what each needs from it or what constraint each imposes.
::: solution
| stakeholder | role | needs or constraints |
|---|---|---|
| Ms Okafor | client and user | set questions; see which elements each student gets wrong; little extra work for her |
| Year 10 students | main users | quick to start on a tablet; clear feedback; no public ranking that embarrasses weak students |
| other chemistry teachers | possible future users | use it with their own classes and question sets |
| IT technician | constraint | must run in the tablets' browser; nothing installed; no personal data sent outside the school |
| head of science | affected | wants evidence that it helps before others adopt it |
| parents | affected | children's results kept private |

Two lines are easy to miss and important: the technician (whose constraint would have saved Priya five weeks) and the parents (whose concern about privacy means results must be stored securely and shown only to the teacher — see [[computing-and-society/data-and-privacy]]).
:::
:::

When stakeholders disagree, the client decides, but the developer should make the disagreement visible. Ms Okafor might like a class leaderboard to motivate students; some students might find it discouraging. Writing both views down, and agreeing a compromise (a private personal best instead of a public ranking), is part of analysis.

## Finding out what users need {#sec-investigation}

There are four standard ways to find out about a problem from its stakeholders.

::: definition Methods of investigation {#def-investigation}
- An **interview** is a planned conversation with one stakeholder (or a few), usually the client. It gives detailed answers and lets you ask follow-up questions, but it takes time and reaches few people.
- A **questionnaire** (survey) is a fixed set of questions answered by many people. It reaches many users quickly and its answers can be counted, but it cannot follow up surprising answers.
- **Observation** means watching users do the task as they do it now. It shows what people actually do, which can differ from what they say they do.
- **Document analysis** means studying the existing records and materials: worksheets, spreadsheets, forms, reports.
:::

Questions themselves come in two kinds. A **closed question** has a fixed set of answers ("How many times a week do you revise? 0 / 1–2 / 3–5 / more than 5"); its answers are easy to count but cannot surprise you. An **open question** lets the person answer in their own words ("What do you find hardest about learning element symbols?"); it gives richer information but is harder to summarise. Interviews use mostly open questions; questionnaires mostly closed ones, with one or two open questions at the end.

::: example Improving interview questions {#ex-questions}
Priya drafts five questions for her interview with Ms Okafor. Say what is wrong with each and improve it.

1. "You'd like the quiz to have a leaderboard, wouldn't you?"
2. "Should the program store the questions in a CSV file or a JSON file?"
3. "Do you want it to be good?"
4. "How do you currently find out which symbols the class doesn't know, and how long does it take you?"
5. "Do you want a timer, a leaderboard, sound effects, a dark mode and a printable certificate?"
::: solution
1. A **leading question**: it suggests the answer the interviewer wants. Better: "How do you think students would feel about seeing their scores compared with others?"
2. A **design** question the client cannot and should not answer. Better: "Who will write and change the questions, and how often?" — from which Priya can choose a format herself.
3. **Vague**: every client says yes. Better: "What would make you decide, after a term, that the quiz had been worth using?" — the answer leads straight to success criteria.
4. A **good** open question. It asks about the current process, which reveals the real problem (perhaps she marks paper tests by hand for an hour a week), and it gives a number to beat.
5. A **list of features** to say yes to — she will probably agree to all of them and the project will grow too big. Better: ask about her goals, then propose a short list of features and ask her to rank them (and agree a Won't-have list).
:::
:::

A questionnaire is the right tool for hearing from all of Ms Okafor's class. Because its answers are closed, they can be counted, and counting is where a few lines of Python produce evidence worth putting in a report.

::: example Counting survey answers {#ex-survey}
Priya asks the 24 students in the class one closed question: "How do you revise element symbols at the moment?" with four possible answers. Summarise the results.
::: solution
```python
from collections import Counter

# How do you revise element symbols at the moment? (one answer each)
answers = ["flashcards", "reread notes", "online quiz", "reread notes",
           "nothing", "flashcards", "reread notes", "online quiz",
           "reread notes", "flashcards", "nothing", "reread notes",
           "online quiz", "reread notes", "flashcards", "reread notes",
           "nothing", "online quiz", "reread notes", "flashcards",
           "reread notes", "flashcards", "online quiz", "reread notes"]

counts = Counter(answers)
n = len(answers)
print("responses:", n)
for method, k in counts.most_common():
    print(f"{method:14} {k:2}  {100 * k / n:5.1f}%")
```

Output:

```text
responses: 24
reread notes   10   41.7%
flashcards      6   25.0%
online quiz     5   20.8%
nothing         3   12.5%
```

`Counter` counts how many times each answer occurs, and `most_common()` lists them from the most frequent. Only 5 of 24 students (about 21%) already use an online quiz, while 10 (about 42%) just reread their notes — a passive method that is less effective than testing yourself. This is evidence, in the students' own answers, that a self-testing quiz would change how most of them revise. In a report Priya would show the table or a bar chart and draw this conclusion in one sentence.
:::
:::

::: warning Asking only your friends
Surveying five friends who sit near you is quick, but they are not a fair sample of the users: they may share your opinions, and they may tell you what you want to hear. Ask the real users — the whole class if possible — and make it easy to answer honestly (anonymous, short, no leading questions). Record how many people you asked and how many answered.
:::

## Researching existing solutions {#sec-existing}

Almost every problem has been attacked before. Studying existing solutions shows which features users expect, which ideas work, and — most usefully — what is *missing*, which is often where your project's reason for existing lies.

For each existing solution, record what it is (in general terms), what it does well, what it does badly *for your users*, and what you will borrow or avoid. Keep the comparison focused on your stakeholders' needs rather than on everything the product can do.

::: example Three existing quizzes {#ex-existing}
Priya tries three existing ways of practising element symbols. Write her comparison and draw conclusions for Quizzer.
::: solution
| solution | good for Ms Okafor's class | bad for Ms Okafor's class | conclusion for Quizzer |
|---|---|---|---|
| A free element-quiz website | instant feedback; no login; works on tablets | adverts; random questions, so weak elements are not repeated; the teacher sees nothing | keep instant feedback and no installation; add repetition of mistakes and a teacher view |
| A general quiz-making platform | the teacher can write her own questions; class results | needs an account for each student; results show only total scores, not which elements | let the teacher edit questions; report results per element, not just totals |
| Paper flashcards | cheap; students already use them | no record of progress; students tend to skip the hard cards | make the hard cards come back automatically |

The conclusions column is the useful part: it turns the research into requirements. The gap that none of the three fills — *showing the teacher which elements each student gets wrong, and making students practise those* — becomes the centre of Quizzer. (Name real products in your report if your course asks you to, but judge them on how well they serve *your* users, not in general.)
:::
:::

## Requirements {#sec-requirements}

Analysis ends by writing down what the finished system must do. This written list is the **requirements specification**, and it is the contract between the developer and the client.

::: definition Functional and non-functional requirements {#def-requirements}
A **functional requirement** states something the system must *do*: an input it accepts, a process it carries out, an output it produces. A **non-functional requirement** states a quality the system must *have*: how fast, how easy to use, how secure, how reliable, on what hardware it runs. A **constraint** is a limit imposed from outside on how the system may be built: the hardware and software available, the deadline, the budget, the law.
:::

::: example Sorting Quizzer's requirements {#ex-classify}
Classify each statement as a functional requirement, a non-functional requirement or a constraint.

1. The program shows the name of an element and accepts the student's typed symbol.
2. Answers are accepted whatever their capital letters or surrounding spaces.
3. The program runs in the browser of the school tablets, with nothing installed.
4. A question appears within 1 second of the previous answer.
5. Ms Okafor can see, for each student, the five elements they have got wrong most often.
6. Students' results are visible only to their teacher.
7. The project must be finished by 14 March.
::: solution
1. **Functional** — an input and an output.
2. **Functional** — a process the program performs on the input (it could also be argued to be usability, but it describes behaviour precisely, so it is functional).
3. **Constraint** — imposed by the school's hardware and IT policy.
4. **Non-functional** — a performance requirement.
5. **Functional** — an output.
6. **Non-functional** — a security and privacy requirement (and a legal one, under data protection law).
7. **Constraint** — the deadline.
:::
:::

When several stakeholders want different things, the features worth building first are those that serve the most important needs *and* can be built in time. A diagram makes the overlaps visible.

::: widget venn
sets: 3
labels: Teacher needs; Students want; Fits in 60 hours
expr: Teacher needs & Students want & Fits in 60 hours
caption: Three groups of possible Quizzer features: what Ms Okafor needs, what the students asked for in the survey, and what fits in the time. The shaded centre — wanted by both and achievable — is where the Must-haves usually come from. Type other expressions: `Teacher needs - Fits in 60 hours` shows needs that must be cut or simplified (and discussed with the client), and `Students want - Teacher needs` shows what students want but the client may not, such as a leaderboard.
:::

## Success criteria {#sec-criteria}

Requirements say what the program must do. **Success criteria** say how we will *know*, at the end, that it does it. They are written now, at the start, so that the evaluation at the end is a check against a fixed standard, not a story told after the fact.

::: definition Success criterion {#def-success-criterion}
A **success criterion** is a statement about the finished product that can be checked objectively, by a test or a measurement, so that two people checking it would agree whether it has been met. Good success criteria are **specific** (they say exactly what), **measurable** (they include a number or a clear yes/no test), **achievable** in the time, **relevant** to a stakeholder's need, and checkable by a stated **method**.
:::

::: theorem The testability rule {#thm-testable}
A success criterion is good only if it says *what* will be checked, *how*, and *what result counts as success*. If you cannot describe the test, the criterion is not finished.
:::

::: proof
The purpose of a success criterion is to be checked at the evaluation stage, perhaps by someone else, perhaps months later. A criterion that leaves out what is checked ("the program is good") can be claimed to be met by anyone. One that leaves out how it is checked ("students like it") can be met or failed depending on who is asked and how. One that leaves out the threshold ("it is fast") cannot be decided at all. With all three parts present — what, how, threshold — the check is a procedure, and two careful people following it reach the same answer.
:::

::: example Rewriting vague criteria {#ex-rewrite}
Rewrite each of Priya's first-draft success criteria so that it meets [[#thm-testable]].

1. The quiz is easy to use.
2. The program is fast.
3. Students learn the symbols.
4. The teacher can see results.
::: solution
1. "In a trial, at least 8 of 10 Year 10 students start a quiz from the school's home page within 1 minute without help." — *what*: starting a quiz; *how*: a timed trial; *threshold*: 8 of 10 within 1 minute.
2. "After a student submits an answer, the next question appears within 1 second on a school tablet, in 20 out of 20 timed attempts." 
3. "After three weeks of use, the class's average score on Ms Okafor's usual paper test of 20 symbols is higher than on the same test before using Quizzer." (This depends on things beyond the program, such as how much students use it, so it is a goal for the evaluation rather than a test the program can pass on its own; it is worth including, with that caution, because it is what the client really cares about.)
4. "From the teacher view, Ms Okafor can find any named student's five most-missed elements in under 30 seconds, using no more than three clicks."

Each now says what is measured, how and what counts as success. Notice how many of them need real users: success criteria are not only things a program can test on itself.
:::
:::

::: example Checking a criterion from trial data {#ex-trial}
One of Priya's success criteria is: "At least 80% of students in a trial complete a 20-question quiz in under 5 minutes." In a trial with an early version, twelve students recorded their times in minutes. Is the criterion met?
::: solution
```python
# minutes taken by each student to finish a 20-question quiz in a trial
times = [3.8, 4.2, 5.6, 2.9, 4.9, 4.4, 6.1, 3.5, 4.0, 4.7, 3.2, 5.0]

under = [t for t in times if t < 5]
share = 100 * len(under) / len(times)
print(f"{len(under)} of {len(times)} students finished in under 5 minutes ({share:.0f}%)")
print("criterion met" if share >= 80 else "criterion not met")
```

Output:

```text
9 of 12 students finished in under 5 minutes (75%)
criterion not met
```

Nine times are below 5 (the times 5.6, 6.1 and 5.0 are not — note that exactly 5.0 is *not* "under 5"), so the share is $9/12 = 75\%$, below the 80% threshold. The criterion is **not met** by this version. That is useful information, not a failure: Priya can look at what slowed the slowest students down (perhaps typing on a tablet keyboard), change the design, and run the trial again. Because the criterion was precise, there is no argument about the result.
:::
:::

::: quiz
Which of these is the best success criterion for Quizzer?
- [ ] The program has a nice design.
- [ ] The program uses functions and a list.
- [x] When a student types a correct symbol with any mix of capital and small letters (for example "fe", "FE", "Fe"), it is marked correct in 10 out of 10 test cases.
- [ ] The teacher is happy with the program.
::: solution
The third option states what is checked (marking of differently capitalised answers), how (test cases) and the threshold (10 out of 10). "Nice design" and "the teacher is happy" are not objective as written; "uses functions and a list" describes the code, not what the product achieves for its users.
:::
:::

### The analysis deliverables

At the end of analysis Priya has, in her project folder: notes from her interview with Ms Okafor (with the questions she asked); the survey and its summary; a comparison of existing solutions; a list of stakeholders; a requirements specification sorted into functional, non-functional and constraints, each with a MoSCoW priority; and numbered success criteria, each with its method of checking. She also has a short statement of the **problem** in a paragraph, and the reasons a computer program is a good way to solve it. She shows the requirements and success criteria to Ms Okafor, who signs them off — and adds one she had forgotten (the questions must include element names in Chinese for two students who have recently arrived from Shanghai). Better now than in week 17.

::: history
In 1981 George Doran, writing in a management journal, suggested that good objectives should be **S.M.A.R.T.**: specific, measurable, assignable, realistic and time-related. The letters have been reinterpreted many times since (achievable, relevant, time-bound…), but the idea that an objective is only useful if you can tell whether it has been met is exactly the idea behind success criteria. The cost of getting requirements wrong was shown painfully in October 1992, when the London Ambulance Service introduced a new computerised system for sending ambulances to emergency calls. Within days it was overwhelmed and the service went back to its older methods. The official inquiry found many causes, including an unrealistic timetable, incomplete testing and a system that the staff who had to use it had not been properly involved in shaping.
:::

## Where this leads {#sec-next}

The requirements and success criteria you write now are used in every later chapter. [[software-projects/design]] turns them into a structure, data, algorithms and a test plan; [[software-projects/testing-strategy]] checks that each requirement is met; and [[software-projects/evaluation]] judges the product against each success criterion in turn. For the privacy and legal side of collecting information from users — consent, keeping data secure, collecting only what you need — see [[computing-and-society/data-and-privacy]]. For summarising survey data more fully, [[working-with-data]] shows how to make charts and averages.

::: summary
- Choose a problem with **real users**, enough **computational** content, and a size **achievable** in your time; use **MoSCoW** to separate Must, Should, Could and Won't.
- Identify every **stakeholder**: users, the client, and those who are affected or impose constraints.
- Investigate with **interviews**, **questionnaires**, **observation** and **document analysis**; use open questions to explore and closed ones to count; avoid leading questions and unfair samples.
- Research **existing solutions** for what they do well and badly *for your users*; the gaps become your requirements.
- Write **functional** requirements (what it does), **non-functional** requirements (how well) and **constraints** (limits from outside).
- Write **success criteria** that say what is checked, how, and what result counts as success — so that the evaluation is a test, not an opinion.
:::

## Exercises

::: exercise Functional or not? {level=1}
For a program that lets students book a slot on the school's 3D printer, classify each as functional, non-functional or constraint: (a) a student can cancel a booking up to an hour before the slot; (b) the booking page loads in under 2 seconds; (c) the program must run on the school's existing web server; (d) the technician receives a list of the next day's bookings at 4 pm.
::: solution
(a) Functional (a process). (b) Non-functional (performance). (c) Constraint (imposed by the school's hardware/software). (d) Functional (an output).
:::
:::

::: exercise Open or closed? {level=1}
Say whether each question is open or closed, and suggest when you would use it: (a) "Which day do you usually use the printer? Mon / Tue / Wed / Thu / Fri"; (b) "Tell me about the last time a print went wrong."
::: solution
(a) **Closed** — fixed answers; good in a questionnaire to many students, because the answers can be counted (for example to find the busiest day). (b) **Open** — the person answers in their own words; good in an interview with the technician, because it may reveal a problem you had not thought of.
:::
:::

::: exercise Count the shares {level=1 check="25"}
In a survey of 40 students, 10 chose "flashcards". What percentage is that? (Enter the percentage as a number.)
::: solution
$10 / 40 = 0.25$, which is $25\%$.
:::
:::

::: exercise Make it testable {level=2}
Rewrite each so that it is a good success criterion: (a) "The booking system is secure"; (b) "The booking system is popular"; (c) "Double bookings are impossible."
::: solution
Model answers (other thresholds are fine if justified):

(a) "A student who is not logged in cannot see or change any booking: in 10 out of 10 attempts to open the booking page without logging in, the login page is shown instead."

(b) "In the first four weeks after launch, at least 60% of printer jobs are booked through the system, according to the technician's log."

(c) "When two students try to book the same slot, the second is refused with a message naming the next free slot, in 5 out of 5 tests including two bookings made within one second of each other."

Each now says what is checked, how and what counts as success.
:::
:::

::: exercise Trial results {level=2 check="80"}
A success criterion says: "At least 75% of trial users find a given element's symbol in the teacher view within 30 seconds." The times in seconds for ten teachers were 12, 41, 25, 18, 30, 22, 9, 35, 27, 14. What percentage succeeded? Is the criterion met? (Enter the percentage.)
::: solution
"Within 30 seconds" includes 30 itself, so only 41 and 35 fail. A program avoids miscounting by eye:

```python
times = [12, 41, 25, 18, 30, 22, 9, 35, 27, 14]
ok = [t for t in times if t <= 30]
print(len(ok), 100 * len(ok) / len(times))
```

Output:

```text
8 80.0
```

So 8 of 10, which is **80%**, and the criterion **is** met. If you got 70%, you used "under 30" (`t < 30`) and excluded the 30-second result; that is exactly the kind of boundary a precise criterion has to settle in advance.
:::
:::

::: exercise Spot the stakeholders {level=2}
A student plans an app for a local food bank, recording food donations and what is given out to families each week. List five stakeholders, and for each give one need or constraint.
::: solution
For example: (1) **Volunteers** who record donations — quick entry on a phone, little training needed. (2) **The food bank manager** (client) — weekly totals, to see which foods are running short. (3) **Families** who receive food — their personal details kept private and secure; perhaps not stored at all if not needed. (4) **Donors** such as supermarkets — receipts or thanks for what they gave. (5) **The charity's trustees** — reports for funders; the app must be free or cheap to run. Families are easy to forget because they never use the app, but they are the stakeholders most affected by how their data is handled.
:::
:::

::: exercise Fitting the plan {level=3 check="38"}
A student has 40 hours for coding. Features in priority order, with estimates: Must 12 h, Must 9 h, Must 7 h, Should 10 h, Should 6 h, Could 4 h, Could 3 h. Building in order and skipping any feature that would go over 40 hours, how many hours are planned? Which features are skipped? (Enter the number of hours planned.)
::: solution
```python
features = [("M", 12), ("M", 9), ("M", 7), ("S", 10), ("S", 6), ("C", 4), ("C", 3)]
used = 0
for priority, hours in features:
    if used + hours <= 40:
        used += hours
        print("build", priority, hours)
    else:
        print("skip ", priority, hours)
print("planned:", used)
```

Output:

```text
build M 12
build M 9
build M 7
build S 10
skip  S 6
skip  C 4
skip  C 3
planned: 38
```

Running totals: $12, 21, 28, 38$; the second Should ($6$ h) would make $44 > 40$, so it is skipped, and so are the Coulds ($38 + 4 = 42$, $38 + 3 = 41$). **38 hours** are planned. A sensible student would also ask whether the remaining 2 hours are enough margin — they are not, so in practice the 10-hour Should might be cut down too.
:::
:::

::: exercise Analyse your own project {level=3}
For your own project idea, write: (a) a one-paragraph problem statement; (b) a stakeholder table with at least four rows; (c) five interview questions for your client, none of them leading or about design; (d) six requirements, at least two functional, two non-functional and one constraint, each with a MoSCoW priority; (e) four success criteria, each with what is checked, how, and the threshold.
::: solution
Answers depend on the project. Check your own against this list: the problem statement names the users and what is difficult for them now; the stakeholder table includes at least one person who is affected but does not use the program; no interview question can be answered "yes" without thinking or suggests its answer; every requirement is classified correctly and the Musts alone would make a useful product; and every success criterion would let a stranger decide whether it was met. If a criterion fails that last test, rewrite it as in [[#ex-rewrite]].
:::
:::

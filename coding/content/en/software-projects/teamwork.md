Quizzer has been a success in Ms Okafor's class, and now the head of science wants it for every science class in the school: biology terms, physics units, chemistry formulae, each teacher with their own question sets. That is too much for Priya alone, so the school's coding club takes it on as a team project. There are four of them: Priya, who wrote the original; Tom, who is good at web pages; Wei, who is careful and likes finding bugs; and Amara, a Year 10 student who has just finished [[python-2]] and wants to learn.

Four people can do more than one, but not four times as much, and not automatically. In their first week they discover the usual problems. Tom and Priya both rewrite the same function on the same evening, in different ways. Amara is not sure what she is supposed to be doing and does not like to ask. Wei finds a bug and mentions it in a chat message that everyone misses. Nobody knows whether they are on track. None of these problems is about programming; all of them are about **working together**. This chapter covers the practices that software teams use to make teamwork work: clear roles, short planned iterations with a visible task board, a shared repository with a disciplined workflow, code review, pair programming, and communication that is clear and kind.

## Roles in a software team {#sec-roles}

In a team, everyone writes code at some point, but different people are *responsible* for different things. Agreeing who is responsible for what is the first job of any team.

::: definition Roles in a software team {#def-roles}
- The **product owner** (or client's representative) decides what the product should do and in what order: they own the backlog and its priorities, and accept or reject finished work.
- **Developers** design, write and test the code.
- A **tester** (or quality lead) plans and carries out testing and makes sure that bugs are recorded and fixed.
- A **designer** (user experience lead) designs the interface and checks it with users.
- A **team lead** or **Scrum master** keeps the process running: organises meetings, keeps the task board up to date, and removes obstacles that stop others working.

In a small team one person holds several roles, and the client may be the product owner. A role is a responsibility, not a rank.
:::

::: example Roles for the coding club {#ex-roles}
Suggest roles for the four members of the Quizzer team, with a reason for each, and say who should be the product owner.
::: solution
| person | role(s) | reason |
|---|---|---|
| Priya | developer (question bank, data), team lead | knows the existing code best; can explain it to others |
| Tom | developer (web pages), designer | strong at HTML and CSS; the interface is his area |
| Wei | developer, tester | careful; testing needs someone whose job is to look for problems |
| Amara | developer (smaller tasks, paired at first) | learning; pair programming (below) gets her contributing quickly |

The **product owner** should be the head of science (or a teacher she nominates), not a team member: the product owner speaks for the users, and a team that is its own product owner tends to build what it finds interesting. Note that Priya is *not* in charge of everyone's code: as team lead she keeps the process running, but decisions about the product belong to the product owner, and decisions about code are discussed openly. Every member, including Amara, is a developer — nobody's role is only to "do the documentation".
:::
:::

## Why teams need structure {#sec-channels}

Why can four people not simply share out the work and get on with it? Because they must also *talk*, and the amount of talking needed grows faster than the team.

::: theorem Communication channels {#thm-channels}
In a team of $n$ people in which everyone may need to talk to everyone else, the number of different pairs, or **communication channels**, is

$$
\binom{n}{2} = \frac{n(n-1)}{2}.
$$ {#eq-channels}
:::

::: proof
Each of the $n$ people can pair with each of the other $n - 1$, giving $n(n-1)$ ordered pairs. Each channel, such as Tom–Wei, has been counted twice, once as (Tom, Wei) and once as (Wei, Tom), so the number of channels is $n(n-1)/2$. (This is the number of ways of choosing 2 people from $n$; see [School Maths Atlas: permutations and combinations](/a/school/lesson.php?c=olympiad-combinatorics-1&l=permutations-and-combinations).)
:::

```python
print("people  channels")
for n in range(2, 11):
    print(f"{n:6}  {n * (n - 1) // 2:8}")
```

Output:

```text
people  channels
     2         1
     3         3
     4         6
     5        10
     6        15
     7        21
     8        28
     9        36
    10        45
```

::: widget plot
f: x*(x - 1)/2; x - 1
x: 1, 12
y: 0, 66
points: 2,1; 3,3; 4,6; 5,10; 6,15; 8,28; 10,45
labels: \text{channels in the team } n(n-1)/2; \text{channels for one person } n-1
caption: The number of communication channels (upper curve) against the size of the team $n$; only whole numbers of people make sense, marked by the points. Each person's own number of channels, $n - 1$ (the straight line), grows steadily, but the team's total grows like $n^2$: doubling a team from 5 to 10 multiplies the channels from 10 to 45. Read off the value for 12 people.
:::

Two consequences follow. First, a team needs ways to communicate that do not rely on every pair talking: a shared task board everyone can see, a shared repository, short regular meetings, written decisions in one agreed place. Second, adding people to a project costs time before it saves time: new members must be taught the code and must join the conversation. Fred Brooks put it sharply, in what is now called **Brooks's law**: *adding people to a late software project makes it later*.

::: warning One person does all the work
In school teams the commonest failure is not conflict but imbalance: one confident member writes everything, often late at night, and the others drift. The project may still work, but the others learn little, nobody else can fix that member's code, and in assessed group work their contributions cannot be shown. Divide the work in the first meeting, put every task on the board with a name next to it, and treat it as everyone's job — not only the lead's — to notice when someone is stuck or overloaded.
:::

## Planning in short iterations {#sec-planning}

The team works in agile **sprints** of two weeks ([[software-projects/development-life-cycle#def-agile]]). At the start of each sprint they hold a **planning meeting** with the product owner: they choose user stories from the top of the backlog, break each story into **tasks** small enough to finish in a day or two, estimate them, and agree who takes which.

### The task board

::: definition Task board {#def-task-board}
A **task board** (or Kanban board) shows every task of the current sprint as a card in one of several columns, usually **To do**, **In progress**, **In review** and **Done**. Each card has a short title, an estimate and the name of the person working on it. Cards move left to right as work progresses, and the board is updated by each person as they work, so that it always shows the state of the sprint.
:::

A board is useful exactly because everyone looks at the same picture: it replaces dozens of "what are you doing?" conversations ([[#thm-channels]]). Many teams also set a **work-in-progress limit** — at most one or two cards per person in *In progress* — because a board on which everything has been started and nothing finished shows a team in trouble.

### Dependencies

Tasks are rarely independent. The teacher view cannot show results until results can be loaded, and nothing can be loaded until the format of the results file has been agreed. Before sharing out the tasks, the team draws the **dependencies** and puts the tasks in an order in which each comes after everything it needs.

::: widget graph
nodes: design results format@0,1; save results@1,2; load results@1,0; teacher login@1,-1; class table@2,-0.5; weakest elements@2,0.5; test teacher view@3,0
edges: design results format>save results; design results format>load results; load results>class table; teacher login>class table; load results>weakest elements; class table>test teacher view; weakest elements>test teacher view
algorithm: topo
caption: The tasks for the user story "As a teacher, I want to see which questions each student gets wrong", with an arrow from each task to a task that needs it. Run the topological sort to get one order in which every task comes after the tasks it depends on. Notice which tasks have no arrows into them — *design results format* and *teacher login* — and so can be started at once, by two different people, in parallel.
:::

::: example Ordering the tasks {#ex-topo}
Use Python's `graphlib` module to find an order for the tasks in the figure.
::: solution
```python
from graphlib import TopologicalSorter

# task: the tasks that must be finished before it can start
needs = {
    "design results format": [],
    "save results": ["design results format"],
    "load results": ["design results format"],
    "teacher login": [],
    "class table": ["load results", "teacher login"],
    "weakest elements": ["load results"],
    "test teacher view": ["class table", "weakest elements"],
}
order = list(TopologicalSorter(needs).static_order())
for i, task in enumerate(order, start=1):
    print(i, task)
```

Output:

```text
1 design results format
2 teacher login
3 save results
4 load results
5 class table
6 weakest elements
7 test teacher view
```

`TopologicalSorter` takes a dictionary from each task to the tasks it depends on, and `static_order()` gives the tasks in an order that respects every dependency. There is usually more than one valid order — the figure's may differ — but in every one, *design results format* comes before both *save results* and *load results*, and *test teacher view* comes last. For planning, the useful information is what can run in parallel: Priya can design the format while Tom builds the login page; once the format is agreed, Wei can write *save results* while Amara and Priya pair on *load results*. If the dependencies contained a cycle, `static_order()` would raise a `CycleError` — a sign that the tasks have been split badly.
:::
:::

### Tracking a sprint

A **burndown chart** plots the work remaining in a sprint against the days, beside an "ideal" straight line from the total down to zero. A line well above the ideal is an early warning that the sprint will not finish, in time to do something about it.

::: example A burndown {#ex-burndown}
The team planned 30 story points for a 10-day sprint. The points completed on each day were 0, 3, 2, 0, 5, 3, 4, 0, 6, 4. Draw a text burndown chart and say what it shows.
::: solution
```python
total = 30                       # story points planned for the sprint
done_each_day = [0, 3, 2, 0, 5, 3, 4, 0, 6, 4]
remaining = total
for day, done in enumerate(done_each_day, start=1):
    remaining -= done
    ideal = total - total * day / len(done_each_day)
    bar = "#" * remaining
    print(f"day {day:2}: {remaining:2} left (ideal {ideal:4.1f}) {bar}")
```

Output:

```text
day  1: 30 left (ideal 27.0) ##############################
day  2: 27 left (ideal 24.0) ###########################
day  3: 25 left (ideal 21.0) #########################
day  4: 25 left (ideal 18.0) #########################
day  5: 20 left (ideal 15.0) ####################
day  6: 17 left (ideal 12.0) #################
day  7: 13 left (ideal  9.0) #############
day  8: 13 left (ideal  6.0) #############
day  9:  7 left (ideal  3.0) #######
day 10:  3 left (ideal  0.0) ###
```

The team was behind the ideal line from day 1 and never caught up; 27 of 30 points were done and 3 remain. The flat days (4 and 8) are worth asking about at the retrospective: were people blocked, or busy with exams? By day 5, already 5 points behind, the team could have agreed with the product owner to move a small story to the next sprint — an honest plan rather than a last-minute rush. Next sprint they should plan about 27 points, their measured velocity, rather than 30.
:::
:::

## Sharing a repository {#sec-repository}

The team keeps one remote repository ([[software-projects/version-control#sec-remote]]), and agrees a **workflow**: rules for how changes get into it. The most common for small teams is the feature-branch workflow.

::: algorithm Feature-branch workflow {#alg-workflow}
```text
1. Pull the latest main.
2. Create a branch for one task, named after it (e.g. teacher-login).
3. Commit on the branch in small steps; push the branch to the remote.
4. When the task is done and its tests pass, open a pull request
   (also called a merge request): a request to merge the branch into main.
5. At least one other team member reviews the changes.
6. Fix anything raised in review, with more commits on the branch.
7. When the reviewer approves, merge into main and delete the branch.
```
`main` is kept working at all times: nobody commits directly to it.
:::

Hosting services (and school servers running Git) provide pull requests as a web page showing the branch's commits and its diff, with space for comments on any line. The rule that `main` always works means anyone can start a new branch from it at any time, and the product owner can be shown `main` at any sprint review without warning.

## Code review {#sec-review}

::: definition Code review {#def-code-review}
**Code review** is the practice of having someone other than the author read a change before it is merged, looking for mistakes, unclear code and missing tests, and leaving comments. The author answers each comment, by changing the code or by explaining why not, and the change is merged when the reviewer approves.
:::

Review finds bugs, but that is not its only purpose. It spreads knowledge — after reviewing Tom's login code, Wei understands it — so that no part of the program depends on one person. It keeps the style consistent ([[programming-techniques/code-quality]]). And it teaches, in both directions: Amara's questions about Priya's code are as useful as Priya's comments on Amara's.

A reviewer works through a short checklist:

1. **Correctness** — does it do what the task says? What happens with empty, zero, very large or unusual input?
2. **Tests** — are there tests, and do they cover the boundaries?
3. **Readability** — are names meaningful, functions short, comments useful?
4. **Design** — does the change fit the agreed structure and interfaces ([[software-projects/design#thm-cohesion]])?
5. **Safety** — is user input validated? Are no passwords or personal data in the code?

::: example Reviewing a function {#ex-review}
Amara opens a pull request adding this function, which the teacher view will use to show each student's percentage of correct answers. Review it.

```python
def pct(r, w):
    return round(r / (r + w) * 100)

print(pct(3, 1))
print(pct(1, 7))
print(pct(3, 5))
print(pct(0, 0))
```
::: solution
Running it gives:

```text
75
12
38
Traceback (most recent call last):
```

followed, at the end of the traceback, by

```text
ZeroDivisionError: division by zero
```

Wei's review comments:

> **Line 2 — crash for a new student.** A student who has not answered anything yet has `r = w = 0`, and the teacher view will crash with `ZeroDivisionError`. What should it show — 0, or a dash? I'd suggest returning 0 and saying so in a docstring, but let's check with the product owner.

> **Line 2 — rounding.** `pct(1, 7)` gives 12 but `pct(3, 5)` gives 38, although both are exactly half-way (12.5 and 37.5). Python's `round` rounds halves to the nearest *even* number. Teachers will expect 12.5 → 13. An integer formula would avoid both this and floating-point surprises.

> **Names.** Could `pct`, `r` and `w` be `percentage_correct`, `right`, `wrong`? I had to read the caller to work out what `r` was.

> **Tests.** Nice to have the examples — could they become `assert`s, including the 0, 0 case?

Amara's revised version:

```python
def percentage_correct(right, wrong):
    """Return the percentage of answers that were right, rounded half up.

    Returns 0 when no questions have been answered.
    """
    answered = right + wrong
    if answered == 0:
        return 0
    return (200 * right + answered) // (2 * answered)

for right, wrong in [(3, 1), (1, 7), (3, 5), (0, 0), (2, 1)]:
    print(right, wrong, percentage_correct(right, wrong))
```

Output:

```text
3 1 75
1 7 13
3 5 38
0 0 0
2 1 67
```

The formula computes $\left\lfloor \dfrac{100r}{a} + \dfrac12 \right\rfloor$ using only whole numbers: multiplying top and bottom by 2 gives $\left\lfloor \dfrac{200r + a}{2a} \right\rfloor$. Every comment was about the code, specific, explained, and offered a way forward; and the review found two real bugs that no test had yet checked.
:::
:::

::: theorem How to give and receive review comments {#thm-kind-review}
Comment on the **code**, not the person ("this line crashes when…", not "you forgot…"). Be **specific** (which line, what input, what happens). Explain **why**, and suggest a way forward. Ask questions when unsure. Point out what is good, too. When receiving review, assume good intentions, answer every comment, and remember that a bug found in review is a bug that users never see.
:::

::: proof
The purpose of review is a better program and a team that keeps working well together. Comments about people make the author defensive, so they argue instead of fixing, and next time they ask for review less often — which defeats the purpose. Vague comments ("this is confusing") cannot be acted on; specific ones can. A reason lets the author judge the comment, and perhaps teach the reviewer something in return. Praise is information too: it tells the author which habits to keep. And treating every bug found in review as a success, not an embarrassment, is what makes people willing to have their code reviewed at all.
:::

::: quiz
Which review comment is most useful?
- [ ] This code is bad.
- [ ] Why would you do it like this?
- [x] Line 14: if the file is empty, `rows[0]` raises IndexError. Could we check `if not rows:` first and show "No questions yet"?
- [ ] LGTM (looks good to me) — approved without reading.
::: solution
The third comment names the line, the input that causes the problem, what happens, and a possible fix. The first two are about feelings, not code, and give the author nothing to act on. The last is the most dangerous: an approval without reading gives everyone false confidence.
:::
:::

## Pair programming {#sec-pairs}

::: definition Pair programming {#def-pairing}
In **pair programming** two people work on one task at one computer. The **driver** types and concentrates on the line being written; the **navigator** reviews each line as it is typed, thinks ahead about the design and the next steps, and spots mistakes. They swap roles often — every 20–30 minutes, or at each small milestone.
:::

Pairing is slower than two people working separately on easy, familiar tasks, but it pays off on hard problems (two minds on a tricky algorithm), on unfamiliar code (the person who knows it navigates), and for bringing a new member up to speed. It is also continuous code review. The Quizzer team pairs Amara with a different person each sprint: in her first sprint she navigates while Priya drives through the question bank, and by the third she is driving while Wei navigates. A useful rule for the navigator: say *what* you think should happen ("we need to handle the empty file here"), not *which keys to press*.

## Communicating clearly and kindly {#sec-communication}

Most team problems are communication problems, and most communication problems are avoidable with a few habits.

- **Stand-ups.** A short meeting — fifteen minutes, every session or every few days for a school team — in which each person says what they finished, what they will do next, and what is blocking them. Blocks are solved *after* the meeting by the people involved.
- **One place for decisions.** Decisions about the product and the code go in one agreed place — the repository's issue tracker, a shared document — not scattered across chats where they are lost.
- **Report bugs precisely.** A bug report that others can act on says what you did, what you expected and what happened instead.
- **Disagree about ideas, decide, then commit to the decision.** When two people want different designs, each explains their reasons, the team decides (the product owner decides questions about the product), and everyone then supports the decision.
- **Ask for help early.** Being stuck for a whole sprint in silence costs the team far more than a question.

::: example A better bug report {#ex-bug-report}
Wei's first bug report, posted in the team chat, said: "the quiz is broken on tablets". Rewrite it so that someone else can find and fix the bug.
::: solution
**Title:** Submit button does nothing on the school tablets when the answer has a trailing space

**Steps to reproduce:**
1. On a school tablet (browser as installed in the science labs), log in with a student code.
2. On any question, type `Fe ` (with a space after it, which the tablet keyboard adds after autocomplete).
3. Tap **Submit**.

**Expected:** the answer is marked correct and the feedback screen appears.
**Actual:** nothing happens; the button stays pressed. Pressing Enter on the keyboard works.
**Frequency:** every time (5 out of 5 tries). Does not happen on the club laptops.
**Notes:** may be the form's pattern check rejecting the space before our code sees it.

The rewritten report says where, how, what was expected and what happened, and how often; it narrows the search (only the button, only with a trailing space, only on tablets) before anyone opens the code. It goes in the issue tracker, where it gets a number and an owner and cannot be lost in a chat.
:::
:::

::: history
Fred Brooks managed the development of the operating system for IBM's System/360 computers in the 1960s, one of the largest software projects of its time. His 1975 book of essays, *The Mythical Man-Month*, explained why it had been so hard: among other things, that people and months are not interchangeable, because work must be divided and the people doing it must communicate — hence Brooks's law. In 1976 Michael Fagan, also at IBM, published a method of **inspections**, in which a small team read code against a checklist in a structured meeting, and showed that it found many errors before testing; today's lighter code review descends from it. **Pair programming** became widely known through Kent Beck's *Extreme Programming Explained* (1999), one of the methods whose authors later met to write the Agile Manifesto.
:::

## Where this leads {#sec-next}

Teamwork shapes the next three chapters: in [[software-projects/testing-strategy]] the tester's role, code review and the rule that `main` always works come together in a testing plan; in [[software-projects/evaluation]] the product owner's acceptance is one of the judgements; and in [[software-projects/writing-up-a-project]] a team project must show each person's own contribution — which a task board with names and a commit history make easy. The code-quality habits that make code reviewable are in [[programming-techniques/code-quality]]. For careers built on these skills, see [[computing-and-society/careers-in-computing]].

::: summary
- Agree **roles** early: product owner, developers, tester, designer, team lead; a role is a responsibility, and one person may hold several.
- A team of $n$ has $n(n-1)/2$ **communication channels**, so teams need shared, visible ways to communicate; adding people to a late project makes it later.
- Plan in short **sprints**: break stories into tasks, order them by their **dependencies**, show them on a **task board**, and track progress with a **burndown**.
- Use a **feature-branch workflow**: one branch per task, a pull request, a review, then merge; keep `main` working.
- **Code review** finds bugs and spreads knowledge; comment on the code, specifically and kindly, with reasons.
- **Pair programming** (driver and navigator) helps on hard tasks and with new members.
- Communicate with short stand-ups, one place for decisions, precise bug reports, and early requests for help.
:::

## Exercises

::: exercise Count the channels {level=1 check="28"}
How many communication channels are there in a team of 8 people? (Enter the number.)
::: solution
$8 \times 7 / 2 = 28$.
:::
:::

::: exercise Which column? {level=1}
On a task board with columns To do, In progress, In review and Done, where should each card be? (a) Tom has written the login page and opened a pull request; nobody has looked at it yet. (b) Wei has started writing tests for the loader. (c) The timer task has been planned but nobody has picked it. (d) The results format was reviewed and merged into `main`.
::: solution
(a) In review. (b) In progress. (c) To do. (d) Done. A card is only Done when the work is merged into `main` (and, in many teams, tested there) — "I've written it" is not the same as done.
:::
:::

::: exercise Roles {level=1}
Explain the difference between the product owner and the team lead (Scrum master), and why it is better if they are different people.
::: solution
The **product owner** decides *what* is built and in what order, speaking for the users and the client, and accepts finished work. The **team lead** looks after *how* the team works: meetings, the board, removing obstacles. If one person does both, the team's convenience (what is easy or interesting to build) can quietly take priority over the users' needs, and nobody outside the team is checking whether the product is what was wanted.
:::
:::

::: exercise Adding a person {level=2 check="4"}
A team of 4 grows to 5. How many *more* communication channels are there? (Enter the number.)
::: solution
$5 \times 4 / 2 - 4 \times 3 / 2 = 10 - 6 = 4$. In general the $n$-th person adds $n - 1$ channels, one to each existing member — which is also why a new member needs time from everyone else before they help.
:::
:::

::: exercise Find a cycle {level=2}
A team lists task dependencies: "write tests" needs "write loader"; "write loader" needs "agree file format"; "agree file format" needs "write tests" (because "we'll know the format when we've written the tests"). What does `TopologicalSorter` do with this, and what does it tell the team?
::: solution
```python
from graphlib import TopologicalSorter, CycleError

needs = {"write tests": ["write loader"],
         "write loader": ["agree file format"],
         "agree file format": ["write tests"]}
try:
    print(list(TopologicalSorter(needs).static_order()))
except CycleError as e:
    print("cycle:", e.args[1])
```

Output:

```text
cycle: ['write tests', 'agree file format', 'write loader', 'write tests']
```

There is no valid order: each task waits for another in a circle. The team must break the cycle by splitting a task — for example, "agree file format" should be done first, from the design, and the tests then written *from* the format (as [[software-projects/design#thm-plan-first]] recommends), not the other way round.
:::
:::

::: exercise Review this {level=2}
Write three review comments, following [[#thm-kind-review]], on this function from a pull request. Then fix it.

```python
def get_score(answers, key):
    s = 0
    for i in range(1, len(answers)):
        if answers[i] == key[i]:
            s += 1
    return s

print(get_score(["Fe", "Na", "K"], ["Fe", "Na", "K"]))
```
::: solution
Running it prints `2`, although all three answers are right.

1. **Line 3 — the first answer is never checked.** `range(1, len(answers))` starts at index 1, so `answers[0]` is skipped; with three correct answers the function returns 2. Should this be `range(len(answers))`?
2. **Lines 3–4 — different lengths.** If `answers` is longer than `key`, `key[i]` raises `IndexError`. Should we check the lengths match first, or use `zip`?
3. **Names.** `s` and `key` could be `score` and `correct`, which would make the comparison read naturally. And could the example become an `assert`, with a test where the first answer is wrong?

Fixed:

```python
def get_score(answers, correct):
    """Return how many answers match the correct ones, position by position."""
    if len(answers) != len(correct):
        raise ValueError("answers and correct answers differ in length")
    return sum(1 for given, right in zip(answers, correct) if given == right)

assert get_score(["Fe", "Na", "K"], ["Fe", "Na", "K"]) == 3
assert get_score(["Cu", "Na", "K"], ["Fe", "Na", "K"]) == 2
print(get_score(["Fe", "Na", "K"], ["Fe", "Na", "K"]))
```

Output:

```text
3
```
:::
:::

::: exercise Plan a sprint {level=3}
The team has a velocity of 24 points per two-week sprint. The top of the backlog is: topic filter (5), teacher login (8), class table (8), export to spreadsheet (5), dark mode (3), timer (3). The class table depends on the teacher login. (a) Which stories should go into the next sprint, taking them in order and not splitting any? (b) The product owner says the export is more urgent than the class table. What changes? (c) Two members will be on a school trip for three of the ten days. How should the plan change?
::: solution
(a) In order: topic filter $5$ (total $5$), teacher login $8$ ($13$), class table $8$ ($21$); export ($5$) would make $26 > 24$, so it does not fit; dark mode $3$ makes $24$, which fits exactly. Plan: topic filter, teacher login, class table, dark mode — 24 points. (Some teams would stop at 21 rather than skip over a story; either is defensible if explained.)

(b) The new order is topic filter, teacher login, export, class table, …: $5 + 8 + 5 = 18$; class table would make $26$, so it moves to the next sprint; dark mode $3$ makes $21$, timer $3$ makes $24$. Plan: topic filter, teacher login, export, dark mode, timer. The dependency still holds: the class table can follow the login next sprint.

(c) Capacity falls. Two of four people away for 3 of 10 days is $2 \times 3 = 6$ of $40$ person-days, 15% of the time, so plan about $0.85 \times 24 \approx 20$ points: for example, topic filter, teacher login and export ($18$). Telling the product owner in advance, with a reason, is much better than missing the sprint goal.
:::
:::

::: exercise A team charter {level=3}
For a team project of your own (or an imagined one with three to five people), write a one-page **team charter**: the roles and who holds them; when and how you meet; where decisions, tasks and bugs are recorded; your Git workflow; your code-review rules; and what you will do if someone is stuck or if the team disagrees.
::: solution
Answers vary. A good charter is specific enough to settle arguments before they start. For example: *Roles:* product owner Ms Okafor; lead Priya; designer Tom; tester Wei; all four are developers. *Meetings:* stand-up at the start of each club session (10 minutes), planning and review on alternate Mondays with the product owner. *Records:* tasks on the board in the hosting service; bugs and decisions as issues; nothing important only in chat. *Git:* feature branches named after tasks; pull requests; at least one approval; nobody commits to `main`. *Review:* within two days; comments on code, specific, with reasons; the author answers every comment. *Stuck:* ask after 30 minutes stuck; anyone may ask anyone. *Disagreement:* each side explains in writing in the issue; product questions decided by the product owner, code questions by a vote at the next stand-up; then everyone supports the decision.
:::
:::

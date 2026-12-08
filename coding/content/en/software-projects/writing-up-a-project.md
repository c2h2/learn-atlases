Two students hand in projects of about the same quality. The first student's report is a single long document that begins with three pages on the history of the periodic table, describes the program as it is at the end, pastes all 900 lines of code into the middle, and closes with "Testing: I tested everything and it all works." The second student's report explains the problem and the client in two pages, shows the design, then walks through the program's development iteration by iteration with dated evidence, annotated code extracts, the tests that failed and how they were fixed, and ends with an honest evaluation against numbered success criteria. The second report will earn far more credit, and not because its author wrote a better program. It is because the reader can *see* what was done.

For an assessed project such as the A level NEA or a 高中信息技术 project, the report is the project as far as the examiner is concerned: they cannot sit beside you while you work, so they can credit only what the report shows. For a client, the documentation is what lets them use, install and later change the program. This chapter is about writing both: how to structure a project report, how to show development as it really happened, how to present code, how to write clearly for a particular reader, and how to credit honestly every source, library and AI tool you used. It draws together the whole course, because a good write-up is mostly the evidence that the earlier chapters told you to collect as you went.

## The structure of a project report {#sec-structure}

::: definition Project report {#def-report}
A **project report** documents a software project for a reader who was not involved in it. It is organised in sections that follow the stages of the life cycle — **analysis**, **design**, **development**, **testing** and **evaluation** — preceded by a title page and contents list, and followed by **appendices** (supporting material such as interview notes, survey data, the complete code listing and the test log) and a list of **sources and acknowledgements**.
:::

::: widget graph
nodes: Report@3,3; Analysis@0,2; Design@1.5,2; Development@3,2; Testing@4.5,2; Evaluation@6,2; Problem and client@-0.5,1; Requirements and criteria@0.5,1; Structure and data@1,1; Algorithms and UI@2,1; Iteration 1@2.5,1; Iteration 2@3.5,1; Test plan and log@4.5,1; Criteria judged@5.5,1; Next steps@6.5,1
edges: Report-Analysis; Report-Design; Report-Development; Report-Testing; Report-Evaluation; Analysis-Problem and client; Analysis-Requirements and criteria; Design-Structure and data; Design-Algorithms and UI; Development-Iteration 1; Development-Iteration 2; Testing-Test plan and log; Evaluation-Criteria judged; Evaluation-Next steps
caption: The structure of a typical project report as a tree, in the order the sections appear. Drag the boxes to tidy it. Compare it with the structure diagram of Quizzer in [[software-projects/design]]: a report is decomposed top-down in the same way, and each box should be readable on its own, by someone who has skipped straight to it.
:::

| section | what it contains | evidence from |
|---|---|---|
| analysis | the problem; the client and stakeholders; investigation (interviews, surveys); existing solutions; requirements; success criteria; any limits of the solution | [[software-projects/requirements-and-analysis]] |
| design | decomposition and structure diagram; data dictionary and file formats; key algorithms in pseudocode; interface sketches; test plan | [[software-projects/design]] |
| development | each iteration in turn: its aim, what was built (with annotated code extracts), tests carried out, problems met and how they were solved, feedback from the client | your development log and Git history ([[software-projects/version-control]]) |
| testing | the testing strategy; the test log with expected and actual results and evidence; failed tests, fixes and retests | [[software-projects/testing-strategy]] |
| evaluation | each success criterion judged with evidence; usability and maintainability; limitations and next steps | [[software-projects/evaluation]] |

Exam boards publish their own required headings and the marks for each section; use them exactly, and read the mark scheme before you start writing. The table above is the common core of most of them.

::: warning Leaving the write-up to the end
A report written in the last two weeks is a reconstruction: interview details have been forgotten, the early versions of the program no longer exist except in Git, failed tests were fixed and never recorded, and the screenshots of iteration 1 cannot be taken because iteration 1 has gone. Write each section as you finish the stage it describes — analysis in the first weeks, each iteration's account at the end of that iteration — and keep a dated log throughout. The final weeks are then for editing, not for remembering.
:::

## Showing development in stages {#sec-development}

The development section is usually the longest and the one students find hardest. Its job is to show the reader *how the program came to be*, not just what it is at the end. That means showing the iterations, in order, with the evidence each one produced.

::: definition Development log {#def-dev-log}
A **development log** is a dated record kept throughout the project: what was done in each session, decisions made and why, problems met and how they were solved, tests carried out, feedback received, and references to the commits that contain the work. It is written for the developer at the time, and it is the raw material for the development section of the report.
:::

The commit history from [[software-projects/version-control]] is an independent, dated record of the same work. Git can print it in a form suitable for an appendix:

```console
$ git log --reverse --format="%ad  %h  %s" --date=short
2027-01-11  3d26cbb  Add check_answer for exact matches
2027-01-12  1b7c5f2  Ignore case and spaces when checking answers
2027-01-13  72fe0d3  Load questions from a CSV file
2027-01-14  274cd14  Tidy normalise
2027-01-15  adef947  Revert "Tidy normalise"
2027-01-16  b255087  Ignore Python cache folders
2027-01-17  cded424  Add weakest() for the teacher view
2027-01-17  17a302d  Add copper to the sample questions
2027-01-19  41b6916  Merge branch 'teacher-view'
2027-01-20  3ed6000  Add feedback messages
2027-01-21  7e6dab1  Show the right answer after a mistake
2027-01-22  55d3804  Make the wrong-answer message encouraging
2027-01-24  9233e03  Merge branch 'kinder-feedback'
2027-01-25  a4426b7  Add chlorine
```

`--reverse` puts the oldest first; `--format` chooses the fields: `%ad` the date, `%h` the short hash and `%s` the first line of the message. Good commit messages ([[software-projects/version-control#thm-good-commit]]) now pay off: this listing is a readable summary of the work, and the report can refer to any change by its hash.

::: example Commits per week {#ex-weeks}
Priya saves the listing above as `log.txt`. Write a program that counts the commits in each ISO week, as evidence of how the work was spread out.
::: solution
```python
from collections import Counter
from datetime import date

counts = Counter()
with open("log.txt", encoding="utf-8") as f:
    for line in f:
        day = date.fromisoformat(line.split()[0])
        year, week, _ = day.isocalendar()
        counts[week] += 1

for week in sorted(counts):
    print(f"week {week}: {'#' * counts[week]} {counts[week]}")
```

Output:

```text
week 2: ######## 8
week 3: ##### 5
week 4: # 1
```

`date.fromisoformat` turns the first word of each line, such as `2027-01-11`, into a date, and `isocalendar()` gives its ISO year, week number and day of the week (ISO weeks start on Monday, so 11–17 January 2027 is week 2). The chart is honest evidence of steady work in this stretch of the project. A real project of six months would show gaps, too — exam weeks, holidays — and there is no need to hide them: a reader trusts a history that looks like real life.
:::
:::

::: algorithm Writing up one iteration {#alg-iteration}
```text
1. Aim: what this iteration set out to do, linked to requirements (R3, R5) and success criteria.
2. Design detail: any design added or changed for this iteration, with reasons.
3. Development: what was built, with short annotated code extracts of the key parts,
   and screenshots of the program at the end of the iteration.
4. Testing: the tests run during the iteration (numbers from the test log), including failures.
5. Problems and solutions: what went wrong, how it was found, what was tried, what worked.
6. Review: the client's or users' feedback, and the changes it led to.
7. References: commit hashes and log entries for the work described.
```
:::

::: example One iteration, written up {#ex-iteration}
Write up the start of Quizzer's iteration 2 (questions loaded from a file), following [[#alg-iteration]].
::: solution
> **Iteration 2: loading questions from a file (weeks 4–6)**
>
> **Aim.** Let Ms Okafor change the questions without editing code (requirement R4; success criterion SC7). At the end of iteration 1 the ten questions were written into the program, which she could not change.
>
> **Design.** The question bank is stored as a CSV file with columns `name`, `symbol` and `topic` (data dictionary, section 2.3), because Ms Okafor writes questions in a spreadsheet. Invalid rows are reported with their line numbers and skipped, so that one mistake does not stop the quiz (design decision D6, made with Ms Okafor on 2 February).
>
> **Development.** The loader is `load_questions` in `bank.py` (commit `72fe0d3`, extended in later commits); its validation is shown in Figure 3.4. *[annotated extract]*
>
> **Testing.** Tests U8–U15 (test log, appendix E). Test U12 failed at first: a file saved by one spreadsheet program began with an invisible byte-order mark, so the first column's name was read as `'\ufeffname'`, not `'name'`, and the loader stopped with `KeyError: 'name'` before loading a single question. *[screenshot of the failure]* Opening the file with `encoding="utf-8-sig"` fixed it; U12 passed on retest, and all earlier tests still passed.
>
> **Review.** Ms Okafor uploaded her own 40-question file on 9 February. Two rows were reported as invalid — both genuine mistakes in her file — and she said the messages told her exactly what to fix. She asked for a "topic" filter, which was added to the backlog for iteration 3.

Each paragraph corresponds to a step of the algorithm. The failed test is the most valuable part: it shows a real problem, how it was diagnosed (the strange column name) and how the fix was checked. Without it, the iteration would read as if everything had simply worked — which is neither true nor convincing.
:::
:::

### Presenting code

Do not paste the whole program into the body of the report: nobody reads 900 lines, and the important parts are lost. Put the **complete listing in an appendix** (with file names and line numbers), and in the development section show **short extracts** of the parts that matter — the key algorithms, the validation, anything difficult or unusual — each with a figure number, a sentence of introduction and an explanation of what it shows.

::: example Annotating an extract {#ex-annotate}
Present the choose-next algorithm from [[software-projects/design#alg-choose]] as a report extract.
::: solution
> **Figure 3.7** — choosing the next question (`quiz.py`, lines 41–55). This implements the algorithm designed in section 2.5. Questions answered wrongly more often than rightly get a higher priority, so they come back sooner (requirement R6).

```python
def choose_next(questions, last):
    """Return the position of the next question to ask.

    The question with the highest (wrong - right) is chosen, never the
    question just asked (position `last`); ties go to the earliest question.
    """
    best = -1
    best_priority = 0
    for i, q in enumerate(questions):
        if i == last:
            continue                      # never ask the same question twice running
        priority = q["wrong"] - q["right"]
        if best == -1 or priority > best_priority:
            best, best_priority = i, priority
    return best
```

> The test `best == -1` makes the first eligible question the starting choice, so the function works even when every priority is negative — a case found in the dry run (section 2.5) and covered by test U21. Using `>` rather than `>=` gives ties to the earliest question, which keeps the order predictable for testing.

The extract is short, has a number and a caption linking it to the design and requirements, and is followed by an explanation of the two decisions a reader might question. The comments inside the code explain *why*, not *what* ([[programming-techniques/code-quality]]).
:::
:::

## Writing for a reader {#sec-reader}

A report is written for someone: an examiner checking against a mark scheme, a client who wants to use the program, a developer who will continue it. Different readers need different documents, but the same rule applies to all.

::: theorem Write for your reader {#thm-reader}
Decide who the reader is and what they need to do with the document; then include what they need, in the order they need it, in words they understand, and leave out what they do not need.
:::

::: proof
A document succeeds when its reader can do something with it: give credit, install and use the program, or change it safely. Anything the reader needs but cannot find, or cannot understand, stops them; anything they do not need costs them time and hides what they do need. An examiner needs to find the evidence for each part of the mark scheme, so headings that match it and evidence that is labelled and referred to help, while three pages of chemistry history do not. A teacher using Quizzer needs steps in the order she will do them, in her words, not the program's internal structure. Choosing the content by asking "what does this reader need?" is therefore what makes a document work.
:::

Some habits help every reader:

- **Headings and numbering** that match the structure, so that "see section 3.2" and "Figure 3.7" can be found.
- **Short paragraphs** that begin with their point.
- **Evidence placed next to the claim** it supports, and referred to by number.
- **Precise, plain language**: "the next question appears within 1 second in 19 of 20 tests", not "the program is very fast and efficient". Avoid filler such as "very", "really" and "basically".
- **Honesty about problems**, which readers trust more than unbroken success.

::: example Rewriting a paragraph {#ex-rewrite-paragraph}
Rewrite this paragraph from a first draft of Priya's testing section for an examiner:

*"I did loads of testing on my program and it basically all worked really well. There were a few bugs at the start but I fixed them all and now everything works perfectly. Ms Okafor tried it too and she thought it was great."*
::: solution
> Testing followed the strategy in section 4.1: 31 automated unit tests, 6 integration tests, 12 system tests on the school tablets and an acceptance test with Ms Okafor's class (test log, appendix E). Of the 49 tests in the plan, 44 passed first time. The five failures, with their fixes and retests, are described in section 4.3; the most significant (U12, a byte-order mark at the start of some question files) would have prevented any question from loading. All 49 tests passed after the fixes. In the acceptance test, three of the four criteria tested were met and one (SC3, speed) was partly met (section 5.1).

The rewrite replaces every vague phrase with a number or a reference, admits the failures and points to where they are explained, and leaves the client's opinion to the evaluation, where it is reported as evidence. It is about the same length as the original, but every sentence gives the examiner something to check.
:::
:::

### Writing for users

A **user guide** is written for people who will use the program, not for examiners. It explains how to install and start the program, how to do each common task step by step, and what to do when something goes wrong — in the users' language, with screenshots, and with no mention of internal details such as modules or file formats unless the user must deal with them. A short **technical guide** (often a `README` file in the repository) is written for developers: how to install the development tools, how to run the tests, how the code is organised, and where to start when making a change.

::: quiz
Which sentence belongs in a **user guide** for teachers rather than in the technical guide?
- [ ] Questions are loaded by `load_questions()` in `bank.py`, which uses `csv.DictReader`.
- [x] To add questions, open your question sheet, type the element's name, symbol and topic on a new row, save it as CSV, and click **Upload questions**.
- [ ] Run `python3 -m unittest` before every commit.
- [ ] The results file is JSON with one object per student.
::: solution
The second describes a task the teacher does, in the order she does it, in words she uses. The others describe the program's inside — which is exactly what a developer continuing the project needs, and exactly what a teacher using it does not.
:::
:::

## Crediting sources, libraries and AI tools {#sec-credit}

Almost no project is built from nothing. You may use a library, adapt an algorithm from a tutorial, follow an example from documentation, ask a teacher or a friend for help, or ask an AI tool to explain an error. All of this can be acceptable; what is never acceptable is presenting others' work as your own.

::: definition Plagiarism and acknowledgement {#def-plagiarism}
**Plagiarism** is presenting someone else's work — text, code, images, ideas or the output of an AI tool — as your own, whether on purpose or through carelessness. To **acknowledge** a source is to state clearly, in the work, what you used, where it came from, and how you used it. In code, this means a comment at the point of use as well as an entry in the report's list of sources.
:::

Three kinds of thing need crediting:

1. **Sources** — books, websites, tutorials, documentation and people whose ideas or code you used or adapted. Give the title, author, where it can be found (a web address and the date you looked at it) and what you used it for.
2. **Libraries and tools** — any package your program depends on, with its version and its **licence**. Open-source licences allow use under conditions — usually that the copyright notice and licence are kept — and you must follow them (see [[computing-and-society/computing-law]]).
3. **AI tools** — any use of a chatbot or code assistant, stating which tool, when, what you asked, what it produced and what you did with it.

::: warning Rules about AI tools
Exam boards and schools set rules on AI tools in assessed work, and as of 2026 they differ and change often. In the UK, the rules for coursework such as the NEA are set by the exam boards together (through the JCQ): work submitted must be the student's own, and any use of AI must be acknowledged; presenting AI output as your own work is treated as malpractice. Check your exam board's and school's current rules before you start, and ask your teacher if unsure. Remember also that AI tools make mistakes — code that looks right and is subtly wrong, or explanations that are confidently false — so anything they produce must be understood, checked and tested by you. And never paste personal information, such as your client's or users' data, into an AI tool.
:::

::: example An acknowledgements section {#ex-acknowledgements}
Write the sources and acknowledgements section for Quizzer, which used a web framework library, an idea from a tutorial, and an AI chatbot once, to explain an error message.
::: solution
> **Sources and acknowledgements**
>
> *Libraries.* Quizzer's web pages are served by a small open-source Python web framework (version 3.0.3, BSD-3-Clause licence; licence text in appendix G). All other code uses only the Python standard library (Python 3.12).
>
> *Sources.* The idea of giving each question a priority from its right and wrong counts was adapted from an online tutorial on spaced-repetition flashcards (author, title, web address, viewed 28 January 2027). The tutorial's code was not used; the algorithm in section 2.5 and its implementation are my own, and differ (the tutorial used dates; mine uses counts and never repeats the last question).
>
> *People.* My teacher, Mr Hughes, explained the byte-order mark problem in test U12 when I showed him the strange column name; I wrote the fix myself. Ms Okafor, my client, provided the question lists and ran the acceptance test with her class.
>
> *AI tools.* On 5 February 2027 I asked an AI chatbot (name and version) to explain the error message `KeyError: 'name'` shown in Figure 3.9; my exact question and its full answer are in appendix H. Its explanation pointed me to the first column's name, which led me to the byte-order mark. I did not use any code from it. No other AI tools were used.
>
> In the code, `bank.py` line 12 has the comment `# utf-8-sig removes a byte-order mark: see report section 3.4, test U12`.

Every item says what was used, where it came from and how it was used, with dates and with exact records (appendix H) where an examiner might want to check. In a real report the placeholders in brackets are replaced by the actual names, versions and addresses.
:::
:::

::: history
Documentation is as old as programming. In 1843 Ada Lovelace translated an Italian article about Charles Babbage's proposed Analytical Engine and added her own notes, which ended up about three times as long as the article; Note G set out, as a table, how the engine could compute Bernoulli numbers, and is often called the first published computer program. In 1984 Donald Knuth proposed **literate programming**: writing a program as an essay for human readers, with the code in pieces inside the explanation, so that the program would be, in his words, a work of literature. Few programs are written that way, but the idea behind it is the idea of this chapter: a program is read by people as well as run by computers, and the explanation around it is part of the work.
:::

## Where this leads {#sec-next}

This is the last chapter of the course, and the one that uses all the others: the analysis, design, version history, teamwork records, test log and evaluation are what the report is made of. If your report is for a team project, show your own contribution clearly, using the task board and commit history from [[software-projects/teamwork]]. For the law on copyright and licences behind crediting libraries, see [[computing-and-society/computing-law]]; for what AI tools can and cannot do, [[ai-basics]] and [[ai-and-machine-learning]]. And for where these skills lead after school — software engineering, product management, user research — see [[computing-and-society/careers-in-computing]].

::: summary
- A project report follows the life cycle — **analysis, design, development, testing, evaluation** — with appendices and a list of sources; use your exam board's headings.
- Write each section as you finish the stage it describes, from a dated **development log**; do not leave the write-up to the end.
- Show **development iteration by iteration**: aim, design changes, annotated code extracts, tests (including failures), problems and solutions, client feedback, commit references.
- Put the full code listing in an appendix; in the body, show short, numbered, explained **extracts**.
- **Write for your reader**: what they need, in the order they need it, in precise plain language, with evidence next to each claim.
- A **user guide** is for users' tasks; a technical guide or `README` is for developers.
- **Acknowledge** every source, library (with its licence) and AI tool, saying exactly what you used and how; follow your exam board's and school's current rules on AI.
:::

## Exercises

::: exercise Which section? {level=1}
Say which section of a project report each belongs in: (a) the data dictionary; (b) the survey of 24 students; (c) a test log entry for a failed boundary test and its retest; (d) the SUS scores; (e) a screenshot of the program at the end of iteration 2; (f) the licence of a library used.
::: solution
(a) Design. (b) Analysis (with the raw data in an appendix). (c) Testing (and referred to from the development section for that iteration). (d) Evaluation. (e) Development. (f) Sources and acknowledgements (with the licence text in an appendix).
:::
:::

::: exercise Read the format {level=1}
In the command `git log --reverse --format="%ad  %h  %s" --date=short`, what does each of `--reverse`, `%ad`, `%h`, `%s` and `--date=short` do?
::: solution
`--reverse` lists the oldest commit first; `%ad` is the author date; `%h` the abbreviated hash; `%s` the subject (first line of the commit message); and `--date=short` prints dates as `YYYY-MM-DD`.
:::
:::

::: exercise Count the commits {level=1 check="8"}
Using the listing in [[#sec-development]], how many commits were made in ISO week 2 of 2027 (Monday 11 to Sunday 17 January)? (Enter the number.)
::: solution
The commits dated 11, 12, 13, 14, 15, 16, 17 and 17 January: **8**, as the program in [[#ex-weeks]] reports.
:::
:::

::: exercise Vague to precise {level=2}
Rewrite each sentence so that an examiner can check it: (a) "The program is really user-friendly." (b) "I tested the loader thoroughly." (c) "My client was very happy with the final version."
::: solution
(a) "In the usability test, 4 of 5 students completed all four tasks without help, and the mean SUS score was 74 (section 5.2)." (b) "The loader was tested with 8 files: normal, empty, missing, a missing column, an invalid symbol, an unknown topic, accented names and a byte-order mark (tests U8–U15, appendix E); 7 passed first time and U12 passed after the fix in section 3.4." (c) "In her written feedback of 12 March (appendix D), Ms Okafor said she used the teacher view weekly to plan starter activities, and asked for a class summary as the next improvement." Each replaces an opinion with something measured or recorded, and says where the evidence is.
:::
:::

::: exercise Acknowledge it {level=2}
A student used: a function adapted from an answer on a programming question-and-answer website; a free sound effect from a website that requires attribution; and an AI code assistant that suggested the regular expression used to validate class codes, which the student tested and kept. Write the acknowledgement entries, and the comment that should appear in the code for the regular expression.
::: solution
- *Adapted code:* "The function `shuffle_without_repeats` (`quiz.py`, lines 60–74) is adapted from an answer by ⟨author's username⟩ on ⟨site⟩, ⟨address⟩, viewed ⟨date⟩, used under that site's licence for contributed content. I changed it to take a seed so that tests are repeatable."
- *Sound effect:* "Correct-answer chime: '⟨title⟩' by ⟨creator⟩, from ⟨site, address⟩, used under ⟨licence named by the site⟩, which requires this attribution."
- *AI tool:* "On ⟨date⟩ I asked ⟨AI tool, version⟩ for a regular expression matching class codes of two capital letters and four digits. It suggested `^[A-Z]{2}\d{4}$`, which I kept after testing it with the 9 cases in test U30 (appendix E). The exchange is in appendix H."
- *Code comment:* `# Pattern suggested by an AI assistant (see report appendix H); tested in U30.`

The placeholders in angle brackets must be filled with the real details. Check that each licence actually permits your use.
:::
:::

::: exercise User guide or README? {level=2}
Write three steps of a user guide for students explaining how to take a quiz, and three lines of a README for developers explaining how to run Quizzer's tests. Explain one difference in how you wrote them.
::: solution
*User guide (students):*
1. On your tablet, open the school home page and tap **Quizzer**.
2. Type the class code your teacher gives you (for example `CH1024`) and tap **Start**.
3. Type the symbol for each element and press **Enter**. If you get one wrong, the right answer is shown — it will come back later.

*README (developers):*
```text
Run all tests from the project folder:  python3 -m unittest
Tests live in test_*.py, one file per module (quizlib, bank, teacher).
All tests must pass before a pull request is opened.
```

The user guide uses the students' words and the names on the screen, in the order they act, and says nothing about how the program works inside. The README assumes a programmer, uses exact commands and file names, and describes the project's rules for changing the code.
:::
:::

::: exercise Critique a report {level=3}
A student's development section consists of the final program's code (850 lines) followed by the sentence "This is my final code which works." List five problems with this section for an examiner, and plan a replacement in outline.
::: solution
Problems: (1) It shows only the end result, not how the program was developed, so the examiner cannot credit iterative development, problem solving or testing during development. (2) 850 lines in the body is unreadable; the important parts cannot be found. (3) There is no explanation linking the code to the design or requirements. (4) There is no evidence of testing, problems or fixes during development. (5) "Which works" is an unsupported claim, and there is no client feedback.

Replacement outline: move the full listing to an appendix with line numbers. For each iteration (four, say), write an account following [[#alg-iteration]]: aim linked to requirements; design changes; 2–4 short annotated extracts with figure numbers; screenshots at the end of the iteration; tests run with references to the test log, including at least one failure and its fix; the client's feedback and what it changed; and the relevant commit hashes. Add a final short paragraph summarising how the finished program differs from the original design, and why.
:::
:::

::: exercise Plan your write-up {level=3}
For your own project, write: (a) the list of headings and subheadings for your report, using your exam board's structure if you have one; (b) for each section, the evidence you already have and the evidence you still need to collect; (c) a timetable for writing each section as the project goes, not at the end; (d) a draft of your sources and acknowledgements section as it stands today.
::: solution
Answers depend on the project. A good plan has headings that match the exam board's mark scheme; lists evidence specifically (not "testing" but "test log U1–U20, screenshots of the failed tests U4 and U12, acceptance test with the client on ⟨date⟩"); schedules each section's draft for the end of the stage it describes, with the last weeks kept for editing; and already contains every library, source, person and AI tool used so far — it is much easier to record them as you go than to remember them at the end.
:::
:::

Priya is in Year 12 and has six months to build a program for her A level project. Her chemistry teacher, Ms Okafor, has asked for something to help her Year 10 class learn the symbols of the elements. Priya knows Python well, so on the first evening she opens her editor and starts typing: a loop that asks a question, an `input()`, an `if` that checks the answer. By the end of the week she has three hundred lines and a working quiz. In week six she shows it to Ms Okafor, who is pleased but says: "The class all use the school tablets, which only run a web browser. And I really need to see who is struggling, not just a score on their screen." Most of Priya's three hundred lines are now in the wrong place.

Nothing Priya wrote was badly programmed. The trouble was the *order* in which she did things: she built a solution before she understood the problem. Every experienced developer has made this mistake, and the whole subject of **software engineering** grew out of attempts to avoid it. This chapter is about the shape of a software project: the stages it goes through, and the different ways of arranging those stages in time. The four arrangements we study — **waterfall**, **iterative**, **agile** and **spiral** — each make sense for some projects and not for others, and by the end of the chapter you should be able to choose one for a project of your own and explain why.

Throughout the course we follow Priya's project, which we will call *Quizzer*, from her first conversation with Ms Okafor to the finished report. Alongside it, keep a project of your own in mind — the one you will do for your course, or one you would like to do. Each chapter ends with something to apply to it.

## The stages of a project {#sec-stages}

However a project is organised, the same kinds of work have to be done. Somebody has to find out what is wanted, decide how to build it, build it, check that it works, and judge whether it was worth doing.

::: definition Software development life cycle {#def-sdlc}
The **software development life cycle** is the sequence of stages a piece of software passes through from the first idea to the end of its use. The usual stages are:

1. **Analysis** — understanding the problem: who the users are, what they need, what already exists, and what the finished program must do (the **requirements**).
2. **Design** — deciding how the program will meet the requirements: its parts, its data, its algorithms, its user interface and how it will be tested.
3. **Implementation** (also called **development** or **coding**) — writing the program.
4. **Testing** — checking that the program works correctly and meets the requirements.
5. **Evaluation** — judging the finished product against the requirements and deciding what to do next.

Larger projects add **deployment** (installing the program where its users will use it) and **maintenance** (fixing faults, adapting the program to changes and adding features for as long as it is in use).
:::

Each stage produces something you can point to — a document, a diagram, a program, a set of results. These products are often called **deliverables** or **artefacts**, and in a school project they are also your evidence.

| stage | question it answers | typical deliverables |
|---|---|---|
| analysis | What problem are we solving, and for whom? | interview notes, research on existing solutions, requirements, success criteria |
| design | How will we solve it? | structure diagram, data design, pseudocode, interface sketches, test plan |
| implementation | Does the design work as code? | the program, in versions, with a development log |
| testing | Does it work, and does it do what was asked? | test results with evidence, a list of fixes |
| evaluation | Was it worth it, and what next? | comparison with success criteria, user feedback, proposed improvements |
| maintenance | How do we keep it useful? | bug reports, updates, new versions |

Maintenance is easy to forget in a school project, which ends when it is handed in, but in industry it is usually the longest stage: a program that is used at all tends to be used, and changed, for years. Much of what this course says about clear design, version control and testing is really about making maintenance possible.

::: example Which stage? {#ex-which-stage}
Priya has written a list of things she did in her first month. Say which stage each belongs to.

1. Asked five students from Ms Okafor's class how they revise at the moment.
2. Drew boxes for "question bank", "quiz engine", "results store" and "teacher view", with arrows between them.
3. Wrote a function that turns "  na " into "Na" before comparing it with the correct answer.
4. Played three online element quizzes and noted what she liked and disliked.
5. Typed "Fe", "fe", "FE" and "F e" into her quiz to see which were accepted.
6. Wrote: "A student can complete a 20-question quiz in under 5 minutes."
::: solution
1. **Analysis** — finding out about the users and how they work now.
2. **Design** — deciding the parts of the program and how they connect (a structure, before code).
3. **Implementation** — writing code.
4. **Analysis** — researching existing solutions. (It is easy to call this "testing", but Priya is testing other people's programs to learn about the problem, not checking her own.)
5. **Testing** — checking her program with chosen data, including some that should be accepted and some that should not.
6. **Analysis** — this is a success criterion, a measurable statement of what the finished program must achieve. It will be used again at the evaluation stage.

Notice that the list is in the order Priya *did* things, and the stages are mixed up. That is normal: the stages are kinds of work, and how they are arranged in time is exactly what a development model decides.
:::
:::

## The waterfall model {#sec-waterfall}

The oldest way to arrange the stages is to do them one after another, each finished and approved before the next begins.

::: definition Waterfall model {#def-waterfall}
In the **waterfall model** the stages of the life cycle are carried out once each, in order: analysis, design, implementation, testing, then deployment and maintenance. Each stage ends with a complete deliverable that is checked and **signed off** (formally approved) before the next stage starts, and work is meant to flow downwards only, like water over a series of steps.
:::

::: widget graph
nodes: Requirements@0,4; Design@1,3; Implementation@2,2; Testing@3,1; Maintenance@4,0
edges: Requirements>Design; Design>Implementation; Implementation>Testing; Testing>Maintenance; Testing>Design
caption: The waterfall model as a directed graph: each stage hands its finished product down to the next. The one arrow pointing *up*, from testing back to design, is the step Royce himself warned would be needed in practice — when testing finds that the design cannot work, a pure waterfall has nowhere to send the problem. Drag the stages around: however you arrange them, any upward arrow creates a cycle, and a cycle is exactly what the strict model forbids.
:::

The waterfall has real strengths. Everyone knows which stage the project is in. Progress is easy to measure ("design is signed off"). The documents produced at each stage mean that a new person can join the project, or a different company can build what another designed. And for some projects, thinking everything through before building anything is simply the responsible thing to do: the software that controls a railway signal or a medical device must be specified and checked in full before any of it is used.

Its weakness is the assumption hidden in it: that the requirements can be fully known at the start and will not change. For most software, and for nearly all school projects, this is false. Users often do not know what they want until they see something; and what they want changes as their situation changes. In a waterfall project the users may not see working software until near the end, when changes are most expensive.

::: theorem The cost of late change {#thm-late-change}
The later in a project a mistake in the requirements or design is discovered, the more work it costs to put right.
:::

::: proof
Each stage builds on the products of the earlier ones. A mistake in the requirements that is found during analysis costs one changed sentence. Found during design, it also means changing the parts of the design that followed from that sentence. Found during testing, it means changing the requirement, the design, every piece of code that depends on that part of the design, and the tests of that code — and then testing again, because the changes may break something else. Each later stage adds another layer of work that depends on the mistake, so the cost of the fix grows with the number of layers built on top of it. (This is a rule of thumb, not a law of nature: a lucky mistake may affect only one line. But it holds on average, and it is the reason every development model tries to find mistakes early.)
:::

::: example Priya's waterfall {#ex-priya-waterfall}
Suppose Priya had planned her 24-week project as a waterfall: analysis in weeks 1–3, design in weeks 4–6, implementation in weeks 7–16, testing in weeks 17–20, evaluation and write-up in weeks 21–24. In which week would Ms Okafor first use a working program? If, on seeing it, she says the program must run in a browser, which stages must be repeated?
::: solution
The first complete working program exists at the end of implementation, so Ms Okafor could first use it in **week 17**, at the start of testing — more than two-thirds of the way through.

"It must run in a browser" is a requirement. It changes the analysis (a new requirement and constraint), the design (a web page instead of a terminal program, with a different way to store results), most of the implementation (all the input and output code), and all the tests of the interface. In other words almost the whole project must be repeated, with seven weeks left. This is [[#thm-late-change]] at its worst: a requirement missed in week 1 is found in week 17.

The lesson is not that Priya should have asked better questions — although she should — but that a plan which shows the user nothing for sixteen weeks gives every mistake sixteen weeks to grow.
:::
:::

::: warning "Waterfall" is not the same as "plan first"
It is tempting to conclude that planning is old-fashioned and that the modern way is to start coding at once. That is the opposite of the lesson. Every model in this chapter does analysis and design before coding; they differ in *how much* is analysed and designed before the first piece of code, and in how often the cycle is repeated. A project that skips analysis is not agile — it is Priya's first week.
:::

## Iterative and incremental development {#sec-iterative}

The cure for late feedback is to go round the cycle more than once, building and showing a little at a time.

::: definition Iterative and incremental development {#def-iterative}
In **iterative development** the project is carried out as a series of short cycles called **iterations**. Each iteration contains some analysis, design, implementation and testing, and ends with a working version that the users can try; what is learned from it shapes the next iteration. When each iteration also adds new features to the last working version, the development is **incremental**, and each added piece is an **increment**. Most iterative projects are both, and the phrase *iterative and incremental* is common.
:::

The difference between "iterative" and "incremental" is worth seeing once. Incremental means *adding pieces*: first the quiz, then scores, then the teacher view. Iterative means *improving by repetition*: a rough version of the whole thing, then a better one. A painter who finishes one corner of a canvas at a time works incrementally; one who sketches the whole picture and then refines it works iteratively. Software projects usually mix the two.

::: widget fsm
states: P=Plan; D=Design; B=Build; T=Test; R=Review; F=Finished
start: P
accept: F
transitions: P,next,D; D,next,B; B,next,T; T,bug,B; T,next,R; R,again,P; R,finish,F
caption: One iteration as a state machine. Press **next** to move through plan, design, build, test and review. At *Test*, a **bug** sends you back to *Build*; at *Review* the users try the working version, and **again** starts the next iteration with what they said, while **finish** ends the project. Count how many times you pass through *Plan* before you finish: in a waterfall it would be exactly once.
:::

::: example Planning Quizzer in increments {#ex-increments}
Priya restarts her project with the new information. She has 18 weeks left before testing and write-up. Plan it as iterations of three weeks, each ending with something Ms Okafor's class can use.
::: solution
One reasonable plan:

| iteration | weeks | working version at the end |
|---|---|---|
| 1 | 1–3 | A web page that asks 10 fixed questions and says right or wrong. |
| 2 | 4–6 | Questions loaded from a file Ms Okafor can edit; a score at the end. |
| 3 | 7–9 | Students log in with a class code; results are saved. |
| 4 | 10–12 | Teacher view: which elements each student gets wrong. |
| 5 | 13–15 | Questions the student got wrong come back more often. |
| 6 | 16–18 | Spare: fixes and improvements asked for in reviews. |

The order is chosen deliberately. Iteration 1 tests the biggest unknown — can Priya make a web page that runs on the school tablets? — when it is cheapest to find out. Each later iteration builds on a version that already works, so if the project runs out of time after iteration 4, Ms Okafor still has something useful. The spare iteration is not wasted: every real project needs one, and iteration 6 is usually filled long before week 16.

Compare [[#ex-priya-waterfall]]: Ms Okafor now sees a working program in week 3, not week 17.
:::
:::

The working version at the end of each iteration is sometimes a **prototype**: a version built to learn something, such as how users react to a screen layout, and possibly thrown away afterwards. A **throwaway prototype** is built quickly to answer a question and then discarded; an **evolutionary prototype** is kept and improved until it becomes the final product. Iteration 1 of Quizzer is an evolutionary prototype. A paper sketch of the teacher view, shown to Ms Okafor before any code, would be a throwaway one — and a very cheap one.

## Agile development {#sec-agile}

In the 1990s many developers, frustrated by heavy processes with large documents, experimented with lighter, faster ways of working. In 2001 a group of them agreed on a short statement of shared values, and the word **agile** has been used ever since for this family of methods.

::: definition Agile development {#def-agile}
**Agile development** is iterative and incremental development organised around a few values: working software is the main measure of progress; the customer is involved throughout, not only at the start and end; the team adapts to changing requirements instead of resisting them; and people talking to each other matters more than formal processes and documents. Agile projects work in short, fixed-length iterations, typically one to four weeks, each ending with working software that is shown to the customer.
:::

Agile is a set of values rather than a single method. The most widely used agile method, **Scrum**, adds a vocabulary you will meet in job adverts and textbooks:

- A **user story** describes a requirement from the user's point of view, in the form *As a ⟨kind of user⟩, I want ⟨something⟩ so that ⟨reason⟩*: "As a teacher, I want to see which elements each student gets wrong, so that I can plan the next lesson."
- The **product backlog** is the list of all user stories not yet built, in order of priority. The customer's representative, the **product owner**, decides the order.
- A **sprint** is one iteration, of fixed length. At the start, the team chooses stories from the top of the backlog to finish in this sprint (the **sprint backlog**).
- A short **daily stand-up** meeting has each person say what they did, what they will do and what is blocking them.
- At the end of the sprint the team shows the working software to the customer (the **sprint review**) and discusses how to work better (the **retrospective**).

Teams often estimate stories in **story points**, a unitless measure of size relative to other stories. The number of points a team actually completes per sprint is its **velocity**, and it is measured, not guessed.

::: example How many sprints? {#ex-sprints}
Priya's backlog for Quizzer has seven stories with estimates in story points. In her first two sprints (of two weeks each) she finished 6 and then 8 points, so she takes her velocity as 7 points per sprint. How many sprints, and how many weeks, will the whole backlog take?
::: solution
```python
import math

backlog = {"show a question": 2, "check an answer": 3, "keep score": 2,
           "load questions from a file": 5, "save results": 5,
           "teacher summary screen": 8, "timer": 3}
total = sum(backlog.values())
velocity = 7          # points finished per two-week sprint, measured
sprints = math.ceil(total / velocity)
print("total points:", total)
print("sprints needed:", sprints)
print("weeks needed:", sprints * 2)
```

Output:

```text
total points: 28
sprints needed: 4
weeks needed: 8
```

The backlog totals $2+3+2+5+5+8+3 = 28$ points; at 7 points per sprint that is exactly $4$ sprints, or $8$ weeks. We round *up* with `math.ceil`, because a part-finished sprint still takes a whole sprint. The answer is only as good as the velocity, which is why it is measured from real sprints, and why it should be re-measured as the project goes on: estimates made in week 1 are the least reliable of the whole project.
:::
:::

::: quiz
Which of these is the best **user story** for Quizzer?
- [ ] The program uses a dictionary to store the questions.
- [ ] Make the quiz better.
- [x] As a student, I want to see the right answer after a wrong one, so that I learn it for next time.
- [ ] The teacher view must be written in JavaScript.
::: solution
A user story names a kind of user, what they want and why. The first and last options are design decisions, not needs of a user; "make the quiz better" names no user and cannot be checked. The third option says who wants what and why — and the "why" helps the developer judge what would satisfy it.
:::
:::

Agile works best when the customer is available to talk to often, the team is small and sits together (or talks every day), and the requirements are uncertain or likely to change. It is harder to use when a fixed price and a fixed list of features must be agreed in a contract in advance, when the team is very large or spread across many organisations, or when the law requires complete documents before anything is built.

::: warning "Agile" does not mean "no documents"
Agile values working software *more* than comprehensive documents; it does not say documents are worthless. A project with no record of its requirements, design decisions or tests cannot be maintained by anyone else, and for an A level project it cannot be marked. Keep the documents short, keep them up to date, and write them for a reader — which is exactly what the rest of this course asks.
:::

## The spiral model and risk {#sec-spiral}

The last model puts one idea at its centre: **risk**.

::: definition Risk {#def-risk}
A **risk** is something that might go wrong in a project and would cause harm if it did. Each risk has a **probability** $p$ (how likely it is, from 0 to 1) and an **impact** $I$ (how much harm it would do, here on a scale from 1 to 10). Its **risk exposure** is

$$
E = p \times I,
$$ {#eq-exposure}

and risks with the largest exposure deserve attention first.
:::

::: definition Spiral model {#def-spiral}
In the **spiral model** the project is a series of loops. Each loop has four parts: decide the objectives of this loop and the options for meeting them; **analyse the risks** of those options and reduce the biggest ones, often by building a prototype; develop and test the next version of the product; and plan the next loop. The product grows with each loop, like a spiral that widens as it turns, and the project can stop at the end of any loop if the risks have become too high.
:::

::: algorithm One turn of the spiral {#alg-spiral}
```text
REPEAT
    set the objectives of this loop and list the ways to meet them
    list the risks; for each, estimate p and I and compute E ← p × I
    FOR each risk in order of decreasing E
        reduce it: prototype, research, ask the user, or change the plan
    ENDFOR
    develop and test the next version of the product
    review it with the customer
    IF the project should continue THEN plan the next loop ENDIF
UNTIL the product is finished OR the project is stopped
```
:::

::: example Ranking Priya's risks {#ex-risks}
Priya lists five risks for Quizzer, with her estimates of probability and impact. Rank them by exposure. Which should she deal with first, and how?
::: solution
```python
risks = [
    ("Club laptops cannot install Pygame", 0.5, 8),
    ("Client too busy to test before March", 0.3, 6),
    ("Question file format changes", 0.2, 3),
    ("I fall ill for two weeks", 0.1, 10),
    ("Scoring rules misunderstood", 0.4, 5),
]

ranked = sorted(risks, key=lambda r: r[1] * r[2], reverse=True)
print(f"{'Risk':40} {'P':>4} {'I':>3} {'Exposure':>9}")
for name, p, impact in ranked:
    print(f"{name:40} {p:4.1f} {impact:3d} {p * impact:9.1f}")
```

Output:

```text
Risk                                        P   I  Exposure
Club laptops cannot install Pygame        0.5   8       4.0
Scoring rules misunderstood               0.4   5       2.0
Client too busy to test before March      0.3   6       1.8
I fall ill for two weeks                  0.1  10       1.0
Question file format changes              0.2   3       0.6
```

The `key` function computes $p \times I$ for each risk, and `reverse=True` puts the largest first. The top risk, with exposure $0.5 \times 8 = 4.0$, is the one Priya already met the hard way: the platform. She should deal with it first, by building a tiny prototype on a club laptop in week 1 (or choosing a platform that needs no installation, such as a web page). The second, misunderstood scoring rules, is reduced by writing the rules down and asking Ms Okafor to check them. Being ill has the largest impact but a small probability; she cannot prevent it, but she can reduce its impact by keeping a spare iteration in her plan and her work in an online repository ([[software-projects/version-control]]).

The numbers are estimates, and two people might score the same risk differently. Their value is in making Priya think about each risk and compare them honestly.
:::
:::

The spiral model was designed for large, expensive, risky projects, such as defence and space systems, where a failed project might cost millions. Its full process is heavier than a school project needs. But its central habit — *find the riskiest unknown and deal with it first* — is the most useful single piece of project advice in this chapter, and it is the reason iteration 1 of Quizzer tests the platform.

## Choosing an approach {#sec-choosing}

No model is best for every project. The choice depends on how well the requirements are known, how available the users are, how large and spread out the team is, and how costly failure would be.

::: theorem Choosing a development model {#thm-choose-model}
- Use **waterfall** when the requirements are fully known and stable, the problem is well understood, and complete documents are needed before building — for example a safety-critical system, or a contract that fixes the features and price in advance.
- Use **iterative or agile** development when the requirements are uncertain or likely to change, the users can see and comment on working versions often, and the team is small enough to talk every day.
- Use a **spiral** approach when the project is large and risky, with important unknowns (new technology, uncertain feasibility) that must be investigated before committing to the full build.
:::

::: proof
Each model protects against a different danger. Waterfall's sign-offs and documents protect against building the wrong thing *when the right thing can be specified*, and give the traceable record that safety and contracts require; but when the requirements change, its single pass makes every change late and costly ([[#thm-late-change]]). Iterative and agile development protect against misunderstanding and change by showing working software early and often; but they rely on a customer who takes part, and on a team that communicates constantly, and they produce less formal documentation. The spiral model's risk analysis protects against unknowns by spending effort on the biggest ones first; that effort is worthwhile when failure would be expensive, and overhead when it would not. Choosing a model therefore means asking which danger is greatest for *this* project.
:::

::: example Three projects {#ex-three-projects}
Suggest a development model for each project and justify it.

1. The software for a new hospital infusion pump, which controls the dose of medicine given to a patient.
2. A Year 13 student's project: a booking app for the school's music practice rooms, for the head of music, who is happy to try versions every fortnight.
3. A national rail company wants a new ticketing system using a type of contactless card that has never been used on trains before; the project will last four years and cost a great deal.
::: solution
1. **Waterfall** (or a strongly document-driven process). The requirements can and must be specified precisely before building; regulators will require complete design and test documents; and an error could harm a patient, so nothing should be used before the whole system is checked. Iteration may still happen inside the design stage, but the delivered software follows a fixed specification.
2. **Agile / iterative.** The requirements are uncertain (the head of music may not know how she wants bookings shown until she sees a screen), the customer is available every two weeks, and the team is one person. Two-week iterations with a review at the end of each fit exactly.
3. **Spiral.** The project is large, long and expensive, and the new card technology is a major unknown. The first loops should investigate it — prototypes, trials at one station — before committing to the full build, and the project should be able to stop or change course if the risk turns out to be too great.
:::
:::

::: quiz
A school project has a client who is only available at the very start and the very end of the project. Which statement is most accurate?
- [ ] Agile is the best choice, because agile is the modern method.
- [x] Agile is hard to follow properly, because it depends on frequent feedback from the customer; the student should find a substitute, such as classmates who are typical users, or arrange short check-ins.
- [ ] Waterfall is impossible, because it needs the client throughout.
- [ ] The choice of model makes no difference to a one-person project.
::: solution
Agile relies on a customer who sees working software often. Without one, its main benefit is lost — unless the student finds other typical users to try each version, or persuades the client to spare ten minutes every few weeks. Waterfall needs the client mainly at the start (requirements) and end (acceptance), so it fits this pattern of availability better than agile does, although the risk of late surprises remains.
:::
:::

### What this means for your project

A school project such as the A level NEA or a 高中信息技术 project is usually best run as **iterative development with a waterfall-shaped write-up**. You work in short iterations, show each version to your client or typical users, and keep a dated log of what you did and why. The report, however, is read by an examiner who expects sections on analysis, design, development, testing and evaluation in that order. This is not dishonest: the report describes the *kinds* of work, and the development section shows the iterations one by one, with evidence. We return to this in [[software-projects/writing-up-a-project]].

Three habits from this chapter matter more than the name of the model:

1. **Understand the problem before building the solution.** Talk to the users first.
2. **Deal with the biggest risk first.** If you are not sure something is possible, find out in week 1, not week 17.
3. **Keep something working.** At the end of every iteration you should have a version you could hand in, so that running out of time costs you features, not the whole project.

::: history
In October 1968 a NATO conference in Garmisch, Germany, brought together researchers and industry to discuss what was being called the "software crisis": large software projects were regularly late, over budget and unreliable. The conference helped make **software engineering** a recognised subject, with the idea that building software should be as disciplined as building bridges. In 1970 Winston Royce published "Managing the development of large software systems", whose figures showed the stages in sequence; later writers called this the waterfall model, though Royce himself warned that a strict one-way sequence "is risky and invites failure" and recommended feedback and building a pilot version first. Barry Boehm described the spiral model in 1988. In February 2001 seventeen developers met at a ski resort in Snowbird, Utah, and wrote the *Manifesto for Agile Software Development*, a single page that changed how much of the industry works.
:::

## Where this leads {#sec-next}

The next two chapters take the first two stages in detail: [[software-projects/requirements-and-analysis]] shows how to find out what users need and write success criteria that can be checked, and [[software-projects/design]] turns them into a plan for the program. [[software-projects/version-control]] gives you a safe way to keep every version, which iterative development depends on; [[software-projects/teamwork]] covers sprints, task boards and code review when several people work together. Testing and evaluation have a chapter each, and [[software-projects/writing-up-a-project]] shows how to turn the evidence from every stage into a report. The programming skills you will use throughout come from [[programming-techniques]], especially [[programming-techniques/structured-programming]].

::: summary
- The **life cycle** of software has the stages analysis, design, implementation, testing and evaluation, plus deployment and maintenance; each produces deliverables that are also evidence.
- The **waterfall model** does each stage once, in order, with sign-off; it suits stable, fully known requirements and safety-critical or contract work.
- The later a mistake is found, the more it costs to fix, because more work has been built on it.
- **Iterative and incremental** development repeats short cycles, each ending in a working version that users can try.
- **Agile** methods such as Scrum use short sprints, user stories, a prioritised backlog, daily communication and a customer who is involved throughout.
- The **spiral model** organises the project around **risk**: estimate exposure $E = p \times I$ and deal with the biggest risks first.
- For a school project: understand the problem first, tackle the riskiest unknown early, and keep a working version at the end of every iteration.
:::

## Exercises

::: exercise Put them in order {level=1}
Put these stages of the waterfall model in order: testing, design, maintenance, analysis, implementation.
::: solution
Analysis, design, implementation, testing, maintenance. Each stage uses the finished product of the one before: design needs the requirements from analysis, implementation needs the design, testing needs the program, and maintenance happens once the tested program is in use.
:::
:::

::: exercise Risk exposure {level=1 check="2.1"}
A risk has probability $0.3$ and impact $7$. What is its risk exposure? (Enter the number.)
::: solution
$E = p \times I = 0.3 \times 7 = 2.1$.
:::
:::

::: exercise Write user stories {level=1}
Write two user stories for a program that lets students book a time slot to use the school's 3D printer: one for a student and one for the technician who looks after the printer.
::: solution
Many answers are possible. For example:

- As a **student**, I want to see which slots are free this week, so that I can book one that fits around my lessons.
- As the **technician**, I want to see each day's bookings with the student's name and the file to print, so that I can check the printer has enough material.

Each names a kind of user, what they want, and why. Avoid design details ("a calendar drawn with Tkinter") — those belong in the design stage.
:::
:::

::: exercise Sprints for a backlog {level=2 check="5"}
A team's backlog contains stories of 3, 5, 2, 8, 5, 3, 1 and 8 points. Its measured velocity is 8 points per sprint. How many sprints will the backlog take? (Enter the number of sprints.)
::: solution
The total is $3+5+2+8+5+3+1+8 = 35$ points. $35 / 8 = 4.375$, and a part-finished sprint still takes a whole sprint, so it needs $\lceil 4.375 \rceil = 5$ sprints. A program gives the same:

```python
import math
print(math.ceil(sum([3, 5, 2, 8, 5, 3, 1, 8]) / 8))
```

Output:

```text
5
```
:::
:::

::: exercise Find the bug in the ranking {level=2}
Priya's friend wrote this to list risks with the most serious first, but the order is wrong. Find and fix the bug.

```python
risks = [("data loss", 0.2, 9), ("late client feedback", 0.6, 4), ("bad estimate", 0.5, 3)]
for name, p, impact in sorted(risks, key=lambda r: r[1] + r[2]):
    print(name, round(p * impact, 1))
```
::: solution
There are two bugs. The key adds probability and impact instead of multiplying them, and without `reverse=True` the smallest comes first. The program as written prints

```text
bad estimate 1.5
late client feedback 2.4
data loss 1.8
```

which is in order of $p + I$ ($3.5$, $4.6$, $9.2$), not of exposure. The fix:

```python
risks = [("data loss", 0.2, 9), ("late client feedback", 0.6, 4), ("bad estimate", 0.5, 3)]
for name, p, impact in sorted(risks, key=lambda r: r[1] * r[2], reverse=True):
    print(name, round(p * impact, 1))
```

Output:

```text
late client feedback 2.4
data loss 1.8
bad estimate 1.5
```
:::
:::

::: exercise Iterative or incremental? {level=2}
For each description, say whether it is mainly *iterative*, mainly *incremental*, or both, and explain.

1. A game is released with three levels; a month later two more levels are added, then a level editor.
2. A web page's layout is drawn roughly on paper, then as a plain page, then with colours and images, each version shown to the client.
3. A quiz app is built in fortnightly cycles; each cycle adds a feature and also improves earlier features in response to feedback.
::: solution
1. **Incremental**: each release adds new pieces to a working product, without necessarily revisiting earlier ones.
2. **Iterative**: the whole layout is refined by repeated versions; nothing new is added in each pass, it gets better.
3. **Both**: new features (increments) and improvement of what is there (iteration). This is what most agile projects do.
:::
:::

::: exercise Choose and justify {level=3}
For each project, choose a development model and give two reasons. (a) An app for a local café owner who wants customers to order coffee from their phones, and who is in the café every day. (b) The control software for the brakes of an electric scooter. (c) A research team's attempt to build a program that recognises bird songs from recordings, which nobody is sure is possible with the data they have.
::: solution
(a) **Agile/iterative.** The owner is available every day to try versions, and the requirements (what customers want, how orders appear behind the counter) will become clear only when people use early versions.

(b) **Waterfall** (document-driven). The behaviour must be fully specified and checked before use because faults could injure riders; regulation is likely to require complete documentation and testing of the whole system.

(c) **Spiral.** The biggest risk — that the task is not feasible with the available data — must be investigated first by a prototype; the team should be ready to change course or stop at the end of a loop. Each loop reduces the most serious remaining risk before effort is spent on a finished product.

Other answers can earn credit if they are justified by the features of the project: availability of the customer, stability of requirements, cost of failure and size of unknowns.
:::
:::

::: exercise Plan your own project {level=3}
Choose a project you could build in about 20 weeks. (a) Write four user stories for it. (b) List three risks, estimate $p$ and $I$ for each, and rank them by exposure. (c) Plan the first three iterations, saying what working version each produces and which risk the first one reduces.
::: solution
Answers depend on the project; here is a model answer for a revision flashcard app for a Year 9 French class.

(a) As a student, I want to flip a card to see the English meaning, so that I can test myself. As a student, I want cards I get wrong to come back sooner, so that I spend time on words I don't know. As a teacher, I want to type in a new list of words for each topic, so that the app follows my lessons. As a student, I want to see how many words I know in each topic, so that I can tell when I am ready for a test.

(b)

| risk | $p$ | $I$ | $E$ |
|---|---|---|---|
| Accented letters (é, ç) display wrongly on school computers | 0.4 | 6 | 2.4 |
| Teacher has no time to enter word lists | 0.3 | 7 | 2.1 |
| Spaced-repetition rule too complicated to finish | 0.3 | 4 | 1.2 |

(c) Iteration 1: a page showing ten fixed cards with accented words, tried on a school computer — reduces the top risk. Iteration 2: word lists loaded from a file in a simple format the teacher can edit, with a sample list entered together with the teacher. Iteration 3: marking cards right or wrong and showing a score per topic.

A good answer has user stories in the correct form, exposures computed correctly and ranked, and a first iteration that tackles the highest-exposure risk.
:::
:::

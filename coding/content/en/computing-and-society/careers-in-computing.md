Five fictional people who all "work in computing" meet at a school careers evening. Amira writes the software that runs inside hearing aids. Jun spends his days trying to break into banks' computer systems — with their written permission — and writing reports on how to stop real attackers. Tomás studied art, now designs the screens of a hospital booking app, and spends much of his time watching patients try to use it. Li Na trained as a biologist and analyses genetic data with Python to find which mutations make a cancer drug stop working. And Grace, who left school at 18 to join an apprenticeship, now leads a team that keeps a city's traffic-light network running. Their jobs share almost nothing except that each depends on understanding what computers can do and how to make them do it well.

Computing is not one career but a family of very different careers, and it reaches into almost every other field. This last chapter of the course maps that family: the main **kinds of work**, the **skills** employers look for, the **routes** into them through school, university, apprenticeships and competitions in the UK and China, who works in computing and why that matters, and what professional life involves. It also asks how AI and automation ([[computing-and-society/automation-and-work]], [[computing-and-society/ai-in-society]]) are changing computing jobs themselves. Details of qualifications, courses and job markets change, so treat the specifics as a picture **as of 2026** and check current information from schools, universities, employers and official careers services when you make decisions.

## The many kinds of computing work {#sec-roles}

::: definition Computing roles {#def-roles}
A **computing role** is a job whose main work is designing, building, operating, securing, studying or applying computing systems. Roles fall into broad **families**: building software; working with data and AI; running infrastructure; security; design and user experience; managing products and projects; research and teaching; supporting users; and applying computing in another field. Job titles vary between employers, so it is the **tasks** of a role ([[computing-and-society/automation-and-work#def-routine]]), not its title, that tell you what the work is.
:::

| family | examples of roles | what the work involves |
|---|---|---|
| software development | front-end, back-end and full-stack developer; mobile, games and embedded developer | turning requirements into working, tested, maintainable code; reviewing others' code; fixing bugs |
| data and AI | data analyst, data scientist, machine-learning engineer, data engineer | cleaning and analysing data, building and evaluating models, building the pipelines that move data |
| infrastructure | network engineer, cloud engineer, site reliability engineer, database administrator | keeping systems available, fast and recoverable; automating deployment; responding to incidents |
| security | security analyst, penetration tester, security engineer, incident responder | finding and fixing weaknesses, monitoring for attacks, responding when they happen ([[networks-advanced/network-security]]) |
| design | user experience (UX) designer, user interface (UI) designer, accessibility specialist, user researcher | understanding users, designing interactions, testing designs with real people |
| product and project | product manager, project manager, business analyst, scrum master | deciding what to build and why, planning, coordinating teams, working with customers |
| research and teaching | researcher in a university or company, computing teacher, lecturer | discovering new methods; teaching the next generation |
| support | IT support technician, service desk analyst, systems administrator | helping users, maintaining devices and accounts, solving day-to-day problems |
| computing in other fields | bioinformatician, computational scientist, quantitative analyst, data journalist, technology lawyer, policy adviser, AI auditor | using computing to do the work of another discipline, or bringing technical understanding to law, policy and ethics |

The last row is easy to overlook and is growing fast. Scientists in every field now write code; journalists analyse data; lawyers, regulators and policy makers need people who understand how algorithms, data protection and cybersecurity really work ([[computing-and-society/computing-law]]); and new roles such as **AI auditor** — checking automated decision systems for bias, accuracy and legal compliance, as in [[computing-and-society/ai-in-society#alg-questions]] — need people who combine technical skill with the judgement this course has practised.

Computing roles also differ in **where** and **how** people work: large technology companies, small start-ups, banks, hospitals, government departments, charities, schools, game studios, factories; in an office, remotely or a mix; in teams of two or two thousand; employed or self-employed. Two people with the same job title can have very different working lives.

::: example Reading a job advert {#ex-advert}
A fictional advert reads: "**Graduate Data Analyst**, county council. You will help services such as libraries, waste collection and social care use data to make better decisions. You will clean and combine datasets, produce dashboards and reports, and explain your findings to non-technical colleagues. Essential: a degree or equivalent experience; SQL; a programming language such as Python or R; clear written and spoken communication. Desirable: experience of data visualisation; understanding of data protection." What does the job actually involve, which skills are technical and which are not, and what could a student do now to prepare?
::: solution
**The work:** mostly the tasks of the data family — cleaning and combining data, building dashboards — but with a strong *people* side: the advert asks for explaining findings to non-technical colleagues as well as for clear communication, and the purpose is better public services. **Technical skills:** SQL ([[databases-and-sql]]), Python or R, data visualisation. **Non-technical:** communication, understanding how council services work, and **data protection** — the council holds personal data about residents, including sensitive social-care data, so the analyst must apply the principles of [[computing-and-society/data-and-privacy]]. **Routes:** "a degree *or equivalent experience*" means a degree apprenticeship or a strong portfolio may be accepted. **Preparing now:** learn SQL and Python well; do a project with a real public dataset (for example local air quality or library loans) and present the findings in a short report aimed at a non-specialist; practise explaining a chart to someone who does not study computing. The advert shows a pattern that recurs: technical skills get you shortlisted, communication and judgement get you the job.
:::
:::

## Skills employers value {#sec-skills}

Employers in computing look for two kinds of skill, and they are explicit that they need both.

**Technical skills** include programming in at least one language, thoroughly; knowledge of data structures and algorithms; databases and SQL; how networks and operating systems work; security basics; **version control** (such as Git, [[software-projects/version-control]]); **testing** ([[programming-techniques/testing-and-validation]]); and the tools of the particular field (cloud platforms, data libraries, design tools). Specific languages and tools change every few years; the **concepts** underneath — abstraction, decomposition, algorithms, data representation — last a whole career, which is why school courses teach them.

**Transferable skills** (sometimes called "soft" skills, though they are often the hardest) include **problem solving** — breaking a vague problem into precise parts; **communication** — writing clear documentation, explaining technical ideas to non-specialists, listening to users; **teamwork** — reviewing and being reviewed, sharing work, resolving disagreements; **learning** — picking up a new language, library or field quickly and independently; and **judgement** — weighing trade-offs, including the ethical and legal ones.

::: definition T-shaped skills {#def-tshaped}
A person with **T-shaped skills** has **depth** in one area (the vertical bar of the T: for example, machine learning, or front-end development) and enough **breadth** across neighbouring areas (the horizontal bar: data, security, design, communication, the domain they work in) to collaborate with specialists in them. Depth makes a person useful; breadth lets them work in a team and move between roles as technology changes.
:::

::: example Finding a skills gap {#ex-gap}
Rosa, a fictional student, wants to apply for a junior web developer apprenticeship. Use Python sets to compare the skills in the advert with those she can show evidence for.
::: solution
```python
# Skills listed in a fictional job advert for a junior web developer
essential = {"HTML", "CSS", "JavaScript", "Git", "teamwork", "communication"}
desirable = {"SQL", "testing", "accessibility", "Python"}

# Skills a fictional student, Rosa, can show evidence for
rosa = {"Python", "HTML", "CSS", "SQL", "teamwork", "communication"}

print("essential skills Rosa has:", sorted(essential & rosa))
print("essential skills to learn:", sorted(essential - rosa))
print("desirable skills Rosa has:", sorted(desirable & rosa))
print(f"essential coverage: {len(essential & rosa)}/{len(essential)}")
```

Output:

```text
essential skills Rosa has: ['CSS', 'HTML', 'communication', 'teamwork']
essential skills to learn: ['Git', 'JavaScript']
desirable skills Rosa has: ['Python', 'SQL']
essential coverage: 4/6
```

`&` is set **intersection** (skills in both sets) and `-` is set **difference** (in the first but not the second); `sorted` turns each set into an alphabetical list, with capital letters before lower-case ones. Rosa has four of the six essential skills and two desirable ones. Her plan is clear and short: learn JavaScript ([[web-pages/javascript-basics]]) and put her projects under Git version control. Note what the program cannot judge: *evidence*. "Teamwork" on a list is a claim; a group project in which she can describe her role, a disagreement and how it was resolved is evidence. Prepare an example for each skill.
:::
:::

::: warning "I need to know every language before I apply"
Many students put off applying for jobs, apprenticeships or courses until they feel they know "everything" — every language, framework and tool. Nobody does. Employers hiring at entry level look for **solid foundations** (one language learned well, core concepts understood), **evidence of learning** (projects you finished and can explain, including what went wrong), and **attitude** (curiosity, care, willingness to ask). A short list of things you have genuinely built and understood is worth more than a long list of languages you have tried once. Apply when you meet most of the essential requirements, and say honestly what you are still learning.
:::

### How AI is changing computing work

AI tools can now write and explain code, suggest tests, find some bugs and draft documentation. As of 2026, many developers use them daily. This does not make the skills in this section less important; if anything, it changes their balance. When a tool can produce a hundred lines of plausible code in seconds, the valuable skills are those the tool cannot supply on its own: **specifying** precisely what is needed, **reading and judging** code critically, **testing** whether it is correct, understanding **security** and **data protection** implications, **designing** systems as a whole, and taking **responsibility** for the result. Entry-level tasks are changing fastest, so students should learn to use such tools well *and* make sure they understand the fundamentals well enough to check the tools' output — exactly as with calculators in mathematics.

## Routes into computing {#sec-routes}

There are many routes into computing careers, and people change direction at every age. The main routes, in simplified form, are these.

**In the UK (England in detail; Scotland, Wales and Northern Ireland differ):**

- **GCSE Computer Science** (ages 14–16) and then **A level Computer Science** (16–18), often with Mathematics; or a **T Level** in a digital subject, a two-year technical qualification introduced from 2020 that includes an industry placement; or other vocational qualifications.
- **University**: a bachelor's degree in computer science, software engineering, data science, cybersecurity, artificial intelligence or a joint subject, usually three years in England (four in Scotland), sometimes with a year in industry; or a four-year integrated master's degree. Many people enter computing with degrees in mathematics, physics, engineering or other subjects.
- **Apprenticeships**: paid jobs with structured training, from intermediate (level 2) up to **degree apprenticeships** (level 6) and master's level (level 7). Apprentices are employed from the first day, earn a wage, and do not pay tuition fees, gaining a qualification — up to a full bachelor's degree — while working.
- **Other routes**: intensive courses (sometimes called "bootcamps"), self-teaching with a strong portfolio of projects, or moving into computing from another job.

**In China:**

- **高中信息技术** (compulsory and elective modules) in senior secondary school, then the **高考**.
- **University (本科)**: four-year degrees in majors such as 计算机科学与技术, 软件工程, 网络空间安全, 人工智能 and 数据科学与大数据技术, often followed by a master's degree (研究生).
- **Vocational education**: higher vocational colleges (高职) and vocational undergraduate programmes (职业本科) train students for technical roles such as software testing, network operations and embedded systems.
- **Competitions**: the CCF's CSP-J/S (since 2019) and the **National Olympiad in Informatics** (NOI, since 1984) lead to the team for the International Olympiad in Informatics, and many students take part to develop problem-solving and programming skills ([[olympiad-problem-solving]]).

**Competitions and activities** open to students in the UK include the **British Informatics Olympiad**, the **UK Bebras** computational-thinking challenge, and **CyberFirst** programmes and competitions run by the National Cyber Security Centre. Internationally, the **International Olympiad in Informatics** (IOI) has been held every year since 1989. Contributing to open-source projects, building your own apps and games, entering hackathons, volunteering to help with a club's website, and doing work experience all provide evidence of skills — and help you find out what you enjoy.

Routes form a network, with several paths to the same destination. Choosing among them is like a shortest-path problem — except that "shortest" is only one of several things that matter.

::: widget graph
nodes: Age 16@0,1; A levels@2,2; T Level@2,0; Degree@4,3; Degree apprenticeship@4,1; Level 4 apprenticeship@4,-1; Security role@6,1
edges: Age 16>A levels:2; Age 16>T Level:2; A levels>Degree:3; A levels>Degree apprenticeship:4; T Level>Degree apprenticeship:4; T Level>Level 4 apprenticeship:2; Degree>Security role:0; Degree apprenticeship>Security role:0; Level 4 apprenticeship>Security role:0
algorithm: dijkstra
start: Age 16
caption: Fictional routes from age $16$ to a full-time cybersecurity role, with the years each stage takes as edge weights. Step through Dijkstra's algorithm from Age 16 ([[algorithms-2/shortest-paths]]). The quickest route here is via a T Level and a level 4 apprenticeship ($4$ years). But the graph measures only **time**: it says nothing about cost, pay while training (apprentices earn from the start), the level of qualification reached, or which route suits you. Which other weights would you want on the edges?
:::

::: example Listing every route {#ex-routes}
Write a program that prints every route through the network in the figure, with its total length in years.
::: solution
```python
# Fictional routes from age 16 to a full-time cybersecurity role.
# Each step: (next stage, years it takes)
steps = {
    "Age 16":                 [("A levels", 2), ("T Level", 2)],
    "A levels":               [("Degree", 3), ("Degree apprenticeship", 4)],
    "T Level":                [("Degree apprenticeship", 4), ("Level 4 apprenticeship", 2)],
    "Degree":                 [("Security role", 0)],
    "Degree apprenticeship":  [("Security role", 0)],
    "Level 4 apprenticeship": [("Security role", 0)],
    "Security role":          [],
}

def routes(place, path, years):
    if not steps[place]:                       # reached the goal: print the route
        print(" -> ".join(path), f"({years} years)")
    for nxt, length in steps[place]:
        routes(nxt, path + [nxt], years + length)

routes("Age 16", ["Age 16"], 0)
```

Output:

```text
Age 16 -> A levels -> Degree -> Security role (5 years)
Age 16 -> A levels -> Degree apprenticeship -> Security role (6 years)
Age 16 -> T Level -> Degree apprenticeship -> Security role (6 years)
Age 16 -> T Level -> Level 4 apprenticeship -> Security role (4 years)
```

`routes` is a recursive depth-first search ([[programming-techniques/recursion]]): from each stage it tries every next stage, carrying the path so far and the years so far, and prints the path when it reaches a stage with no way onward. `path + [nxt]` makes a **new** list, so each branch has its own path. There are four routes, of $4$ to $6$ years. The numbers are invented and the comparison deliberately incomplete: a degree apprentice is **working and paid** for all four years of their apprenticeship, so "$6$ years" to a full-time role understates their experience, while the level 4 route is shortest but leads to a lower-level qualification that may limit some later options (though further study is always possible). Real decisions weigh time, cost, income, qualification, the kind of learning that suits you, and where you want to live — no single number captures them.
:::
:::

::: quiz
Which statement about degree apprenticeships in England is correct?
- [ ] Apprentices pay university tuition fees but are not paid a wage.
- [x] Apprentices are employed and paid while studying, and can gain a full bachelor's degree.
- [ ] They are only available to people who already have a degree.
- [ ] They lead to lower-level qualifications than GCSEs.
::: solution
Degree apprenticeships combine a paid job with study towards a bachelor's (level 6) or master's (level 7) degree; the costs of training are met by the employer and government funding, not by the apprentice. They are usually entered after A levels, a T Level or equivalent, and competition for places with large employers can be strong.
:::
:::

## Who works in computing {#sec-who}

Women were among the very first programmers — the six women who programmed ENIAC in 1945–46, Grace Hopper with the first compilers, the teams who wrote software for space missions — and in many countries women made up a substantial share of programmers in the 1960s and 1970s. Today, in the UK and many other countries, women are a clear minority of computing students and of the technology workforce, and other groups — some ethnic minorities, disabled people, people from poorer backgrounds — are also under-represented in many parts of the industry.

This matters for three reasons. **Fairness**: computing jobs are interesting, creative and generally well paid, and access to them should not depend on gender, background or where someone grew up. **Quality**: teams that include people with different experiences are more likely to notice problems that affect different users — the bias in a face-recognition system, the app unusable with a screen reader, the form that assumes everyone has one surname ([[computing-and-society/ethics-of-technology]]). **Supply**: employers in many countries report shortages of people with computing skills; excluding large parts of the population makes the shortage worse.

Barriers include stereotypes about who "belongs" in computing, which can discourage students long before they choose subjects; unequal access to devices, connectivity and computing teachers ([[computing-and-society/automation-and-work#def-divide]]); and workplace cultures that are unwelcoming to people who differ from the majority. Responses include outreach programmes, clubs and competitions aimed at under-represented groups, mentoring, role models, and companies changing how they recruit and promote. You can help by encouraging friends, supporting clubs, and treating everyone in your class and team with respect.

## Professional life {#sec-professional}

Working in computing as a professional means more than technical skill. Professional bodies — the **BCS, The Chartered Institute for IT** in the UK, the **China Computer Federation** (CCF), the international **ACM** and **IEEE Computer Society** — set codes of conduct ([[computing-and-society/ethics-of-technology#sec-codes]]), accredit university courses, run events and offer professional recognition, such as the BCS's **Chartered IT Professional** status.

Some features of computing work recur across roles:

- **Continuous learning.** Tools and technologies change constantly. Professionals keep learning throughout their careers, through courses, reading, conferences, side projects and simply working with others.
- **Collaboration.** Almost all significant software is built by teams. Code review, shared documentation, version control and agile methods ([[software-projects/teamwork]]) are everyday practice.
- **Responsibility.** Software controls money, health records, vehicles and infrastructure. Professionals are responsible for testing their work, being honest about its limitations, protecting the data it handles and raising concerns when something is unsafe.
- **Working conditions.** Many computing roles offer flexible and remote working; some involve being "on call" to fix systems at night, tight deadlines, or long hours, especially in some start-ups and game studios. Healthy working practices, like healthy technology habits ([[digital-citizenship/healthy-tech-habits]]), are worth protecting.
- **Many paths.** People move between roles — from developer to security engineer, from data analyst to product manager, from industry to teaching and back — and some start their own companies. A first job is a starting point, not a life sentence.

::: algorithm Planning your next steps {#alg-plan}
```text
1. Explore    Try several kinds of computing (a game, a website, a data
              project, a security challenge, a gadget). Note what you enjoy.
2. Research   For two or three roles that interest you, read real adverts
              and talk to people who do them. What tasks fill their day?
3. Compare    List the routes into those roles (A levels / T Level,
              degree, apprenticeship, other). Weigh time, cost, income,
              qualification and how you like to learn.
4. Gap        Compare the skills needed with the evidence you have
              (as in the skills-gap example). Choose one or two skills to build next.
5. Evidence   Build something real that uses those skills; finish it,
              document it, and be ready to explain what went wrong.
6. Apply      Apply for clubs, competitions, work experience, courses or
              jobs before you feel "ready". Ask for feedback.
7. Review     Every few months, repeat from step 1.
```
:::

::: example A Year 11 student's plan {#ex-plan}
Kofi, a fictional Year 11 student, enjoys GCSE Computer Science and art and is undecided between A levels and a digital T Level. Apply steps 1 to 4 of [[#alg-plan]] to suggest what he should do this year.
::: solution
**Explore:** Kofi's interests combine computing and visual design, so he could try building a small website with careful attention to layout and accessibility ([[web-pages]]), designing and programming a simple game ([[animations-and-games]]), and redesigning the screens of an app he finds confusing, testing his design with two friends. **Research:** roles that combine his interests include UX/UI designer, front-end developer, game developer and technical artist; he should read a few real adverts for each and, if possible, talk to someone in one of these roles (a family friend, a school alumnus, a careers event). **Compare:** A levels (for example Computer Science, Art and Mathematics) keep university options open, including design and computing degrees and degree apprenticeships; a digital T Level gives an industry placement and technical depth and can lead to apprenticeships, employment or higher education. He should check entry requirements for routes he is considering, visit college and sixth-form open days, and ask his school's careers adviser. **Gap:** for front-end or UX work he needs HTML, CSS and JavaScript, an understanding of accessibility, and a small **portfolio** showing his design process (sketches, user tests, final result). **This year:** finish one web project with a short write-up of how he tested it with users, enter a competition or join a club, and make a decision about post-16 options by the application deadline, knowing that either route can lead to the work he is interested in.
:::
:::

::: history
In 1843 **Ada Lovelace** published notes on Charles Babbage's Analytical Engine, including a method for computing Bernoulli numbers that is often called the first published computer program. In 1945–46 six women — Kathleen McNulty, Jean Jennings, Betty Snyder, Marlyn Wescoff, Frances Bilas and Ruth Lichterman — programmed **ENIAC**, one of the first general-purpose electronic computers. In 1952 **Grace Hopper** completed one of the first compilers. The **British Computer Society** was founded in 1957 (it is now BCS, The Chartered Institute for IT). The ACM awarded the first **Turing Award**, computing's highest honour, in 1966. For the Apollo Moon landing in 1969, **Margaret Hamilton** led the team at MIT that developed the on-board flight software, and she promoted the term "software engineering" to give the work the status of an engineering discipline. China held its first national programming competition for young people in 1984, the origin of the **National Olympiad in Informatics**, and the first **International Olympiad in Informatics** took place in Bulgaria in 1989.
:::

## Where this leads

This is the end of the course, and of the School Coding Atlas's stage 4. Each course you have taken opens onto further study: the [Computer Science Atlas](/a/cs/) covers university computer science, the [Large Language Models Atlas](/a/llm/) machine learning and AI, and [[software-projects]] walks through a complete project of your own — the best single piece of evidence you can show anyone of what you can do.

::: summary
- Computing is a **family of careers**: software development, data and AI, infrastructure, security, design, product and project management, research and teaching, support, and computing within other fields such as science, law and policy ([[#def-roles]]). Judge a role by its tasks, not its title.
- Employers want **technical skills** (one language well, algorithms, data, networks, security, version control, testing) and **transferable skills** (problem solving, communication, teamwork, learning, judgement); **T-shaped** people combine depth with breadth ([[#def-tshaped]]).
- AI tools shift the balance towards specifying, judging, testing, designing and taking responsibility — which require strong fundamentals.
- **Routes**: in the UK, GCSE and A levels or T Levels, then university, apprenticeships (up to degree level, paid while learning) or other routes; in China, 高中信息技术, the 高考, university or vocational education; competitions (Bebras, BIO, CyberFirst, CSP-J/S, NOI, IOI) build skills. Several routes lead to the same destination ([[#ex-routes]]).
- Under-representation of women and other groups is a problem of **fairness, quality and supply**; everyone can help make computing welcoming.
- Professional life involves **continuous learning**, collaboration, responsibility under codes of conduct, and many possible paths. Plan with [[#alg-plan]] and build real evidence.
:::

## Exercises

::: exercise {level=1}
Name the role family from [[#def-roles]] for each: (a) someone who designs and tests how patients book appointments in an app; (b) someone who keeps a company's servers running and is called at night if they fail; (c) someone who builds a model to predict which library books will be in demand; (d) a lawyer who advises companies on data protection and AI regulation.
::: solution
(a) **Design** (UX designer / user researcher). (b) **Infrastructure** (site reliability engineer, systems or cloud engineer). (c) **Data and AI** (data scientist). (d) **Computing in other fields** (technology lawyer) — a role that needs technical understanding as well as law.
:::
:::

::: exercise {level=1}
Give three transferable skills that employers in computing value, and for each, one activity a student could do at school to develop and show evidence of it.
::: solution
Any three, for example: **communication** — present a project to the class, or write a clear README for a program; **teamwork** — take part in a group project or hackathon, keeping notes of your role and how the team resolved disagreements; **problem solving** — enter a competition such as Bebras or an olympiad, or debug a program and write up how you found the fault; **learning** — teach yourself a new library for a project and document what you learned; **judgement** — write an evaluation of a project that considers its effects on users, including privacy and accessibility.
:::
:::

::: exercise {level=1}
Explain two differences between studying for a computer science degree at university and doing a degree apprenticeship in England.
::: solution
Any two: an apprentice is **employed and paid** a wage throughout, while a university student normally pays (or borrows for) tuition fees and living costs; an apprentice's **tuition** is funded by the employer and government; an apprentice spends most of their time **working**, with study fitted around it, while a university student studies full-time (perhaps with a placement year); an apprentice gains several years of **work experience** by graduation; a university course may cover a **broader** range of computer science, while an apprenticeship is tied to one employer's area of work; both can lead to a bachelor's degree.
:::
:::

::: exercise {level=2 check="1"}
Using the program of [[#ex-gap]], suppose Rosa learns Git. How many essential skills will she still need, and which? (Enter the number.)
::: solution
Before, `essential - rosa` was `['Git', 'JavaScript']`. Adding Git to her set removes it from the difference:

```python
essential = {"HTML", "CSS", "JavaScript", "Git", "teamwork", "communication"}
rosa = {"Python", "HTML", "CSS", "SQL", "teamwork", "communication"}
rosa.add("Git")
print(sorted(essential - rosa), len(essential - rosa))
```

Output:

```text
['JavaScript'] 1
```

She still needs **one** essential skill, JavaScript; her essential coverage becomes $5/6$.
:::
:::

::: exercise {level=2}
Predict the output of this program, which finds the quickest route in a small network of routes, then explain why the quickest route may not be the best choice.

```python
steps = {"Start": [("College", 2), ("Sixth form", 2)],
         "College": [("Apprenticeship", 3)],
         "Sixth form": [("University", 3), ("Apprenticeship", 4)],
         "University": [("Job", 1)],
         "Apprenticeship": [("Job", 0)],
         "Job": []}

def quickest(place):
    if not steps[place]:
        return 0
    return min(years + quickest(nxt) for nxt, years in steps[place])

print(quickest("Start"))
print(quickest("Sixth form"))
```
::: solution
Output:

```text
5
4
```

`quickest` returns $0$ at the goal and otherwise the smallest, over the next stages, of (years for this step + the quickest time onward). Trace it from the bottom up: Job $0$; Apprenticeship $0 + 0 = 0$; University $1 + 0 = 1$; College $3 + 0 = 3$; Sixth form $\min(3 + 1,\ 4 + 0) = 4$; Start $\min(2 + 3,\ 2 + 4) = 5$, via College. The quickest route may not be best because time is only one factor: cost, income while training, the qualification reached, the kind of learning that suits the person, and the opportunities it opens later can all matter more.
:::
:::

::: exercise {level=2}
Explain how the increasing use of AI coding tools might change the skills that employers look for in junior software developers. Give one argument that such tools make it easier to enter the profession and one that they make it harder.
::: solution
Skills shift towards **specifying** problems precisely, **reading and evaluating** code critically, **testing**, understanding **security and data protection**, system **design**, and **communication** — and away from typing routine code from memory. Easier: AI tools can explain unfamiliar code and errors, help beginners learn faster and be productive sooner, and lower the barrier for people from other fields. Harder: if tools automate the simple tasks that junior developers traditionally learned on, there may be fewer entry-level positions, and employers may expect juniors to show more judgement from the start; beginners who rely on tools without understanding the fundamentals may be unable to spot the tools' mistakes. A balanced answer notes the uncertainty: the effects are still unfolding as of 2026.
:::
:::

::: exercise {level=3}
Write a function `best_route(steps, start, weight)` that returns the route (as a list of stages) with the **smallest total** of some measure, where each step in `steps[place]` is a tuple `(next_stage, years, cost)` and `weight` is either `"years"` or `"cost"`. Test it on a small network in which the quickest route is not the cheapest.
::: solution
```python
def best_route(steps, start, weight):
    index = 1 if weight == "years" else 2
    if not steps[start]:
        return 0, [start]
    options = []
    for step in steps[start]:
        total, path = best_route(steps, step[0], weight)
        options.append((step[index] + total, [start] + path))
    return min(options)

# Fictional network: (next stage, years, cost in thousands)
steps = {"Start": [("Degree", 3, 40), ("Apprenticeship", 4, 0)],
         "Degree": [("Job", 0, 0)],
         "Apprenticeship": [("Job", 0, 0)],
         "Job": []}
print(best_route(steps, "Start", "years"))
print(best_route(steps, "Start", "cost"))
```

Output:

```text
(3, ['Start', 'Degree', 'Job'])
(0, ['Start', 'Apprenticeship', 'Job'])
```

The function is recursive: the best route from a stage is the best, over its next steps, of (that step's measure + the best route onward). `min` on tuples compares the totals first. Measured in years the degree wins; measured in cost the apprenticeship wins — and the figures ignore that apprentices are paid. With several measures there is often no single "best" route, only trade-offs; one approach is to combine them with weights, as in [[computing-and-society/ethics-of-technology#ex-scores]], which makes the value judgement explicit. (This simple recursion recomputes shared parts of the network; for large networks Dijkstra's algorithm is much more efficient.)
:::
:::

::: exercise {level=3}
"Computing is a career for people who are good at maths and like working alone with computers." Using examples from this chapter, write a reasoned response of about 200 words.
::: solution
A model answer: The statement describes a stereotype that does not match most computing work. Some roles do demand strong mathematics — machine learning, cryptography, graphics, algorithm research — and mathematical thinking (precision, logic, abstraction) helps everywhere. But many roles depend at least as much on other strengths: UX designers like Tomás need visual design and empathy for users; data analysts must explain findings to non-technical colleagues ([[#ex-advert]]); product managers negotiate with customers and teams; technology lawyers and AI auditors combine technical understanding with law and ethics. And almost no significant software is written alone: computing work involves code review, shared documentation, teamwork and constant communication with users, which is why employers list communication and teamwork among essential skills. The stereotype also does harm: it discourages people who would do well in computing from choosing it, which worsens both under-representation and skills shortages, and reduces the variety of perspectives that helps teams build products that work for everyone. A more accurate statement would be: "Computing is a family of careers for people who enjoy solving problems; some roles need advanced mathematics, and nearly all need people who communicate well and work well with others." (Credit any well-supported response.)
:::
:::

In a fictional supermarket chain, five things changed in ten years. Self-checkout machines replaced half the staffed tills. In the warehouse, shelves now drive themselves to the workers who pick orders, instead of workers walking to the shelves. A program decides each week how many staff each shop needs and when. Online orders, almost unknown at the start, became a fifth of sales, creating hundreds of jobs for drivers and pickers. And the company now employs people with job titles that did not exist before: robot maintenance technician, data analyst, app developer.

Did the company destroy jobs or create them? Both — and that is the usual answer. **Automation** has changed work for more than two hundred years, and computing has accelerated it. This chapter looks at which tasks machines take over and which they leave to people, what history and evidence tell us about the effects on jobs, how automation affects **skills, wages and inequality**, how algorithms now manage workers, and the **digital divide** between people with and without access to technology. As in the rest of the course, the aim is to weigh evidence on both sides, which is harder — and more useful — than predicting either a jobless future or that "everything will be fine".

The ideas of [[computing-and-society/ethics-of-technology]] — stakeholders, consequences, fairness — apply throughout. [[computing-and-society/ai-in-society]] then looks at what is new about AI.

## Automation, tasks and jobs {#sec-tasks}

::: definition Automation {#def-automation}
**Automation** is the use of machines, computers and software to perform tasks that were previously done by people, with little or no human involvement. **Mechanisation** replaces human or animal muscle with machines that people still control (a power drill, a tractor); automation also replaces the control — the machine senses, decides and acts by itself (a thermostat, a self-checkout, a warehouse robot, a program that approves routine insurance claims).
:::

A key insight from economists who study automation is that machines take over **tasks**, not whole **jobs**. A job is a bundle of many tasks. A cashier scans items and takes payment, but also helps confused customers, deals with complaints, checks ID for age-restricted items and notices when someone is unwell. A self-checkout can scan and take payment; the other tasks remain. So the right question is usually not "will this job be automated?" but "which tasks in this job can be automated, and what happens to the rest?"

Tasks can be classified by what they require.

::: definition Routine and non-routine tasks {#def-routine}
A task is **routine** if it can be carried out by following explicit rules that can be written down in advance — the same steps, in a predictable environment. A task is **non-routine** if it requires judgement, creativity, flexible movement in unpredictable surroundings, or understanding and persuading people. Each kind can be **cognitive** (mental) or **manual** (physical):

| | routine | non-routine |
|---|---|---|
| **cognitive** | bookkeeping, data entry, checking forms, calculating bills | diagnosing problems, writing, designing, managing, negotiating, teaching |
| **manual** | assembly-line work, sorting parcels, scanning items | cleaning varied buildings, caring for people, plumbing repairs, cooking in a busy kitchen |
:::

For most of the history of computing, routine tasks were the ones computers could do and non-routine tasks the ones they could not, because a conventional program is itself a set of explicit rules. This framework, introduced by the economists David Autor, Frank Levy and Richard Murnane in 2003, explained a great deal about how jobs changed from the 1980s onwards.

Two complications matter. First, **physical** non-routine tasks have proved much harder to automate than many experts expected: a computer can beat world champions at chess but a robot still struggles to fold laundry or tidy a varied room. The roboticist Hans Moravec pointed out this contrast in the 1980s, and it is often called **Moravec's paradox**: what is hard for people (abstract reasoning) can be easy for computers, and what is easy for people (perception and movement) can be hard. Second, **machine learning** has moved the boundary. Systems that learn from examples ([[ai-and-machine-learning/how-machines-learn]]) can now do some tasks that cannot be written as explicit rules — recognising speech, translating text, drafting routine writing and code — so some non-routine cognitive tasks are now partly automatable too.

::: example How much of a job is routine? {#ex-tasks}
A fictional cashier's week is broken into tasks. Classify each and compute the share of the working week spent on routine tasks.
::: solution
```python
# A fictional week of a supermarket cashier: (task, hours, kind of task)
tasks = [
    ("scanning items and taking payment", 22, "routine manual"),
    ("counting the till at the end of a shift", 2, "routine cognitive"),
    ("helping customers find products", 5, "non-routine interpersonal"),
    ("dealing with complaints and problems", 3, "non-routine interpersonal"),
    ("checking ID for age-restricted items", 2, "non-routine interpersonal"),
    ("restocking shelves near the till", 3, "non-routine manual"),
]
routine = {"routine manual", "routine cognitive"}

total = sum(hours for _, hours, _ in tasks)
automatable = sum(hours for _, hours, kind in tasks if kind in routine)
print("hours per week:", total)
print("hours on routine tasks:", automatable)
print(f"share of the job that is routine: {automatable / total:.0%}")
```

Output:

```text
hours per week: 37
hours on routine tasks: 24
share of the job that is routine: 65%
```

`for _, hours, kind in tasks` unpacks each triple; `_` is the usual name for a value we do not use. Nearly two-thirds of the week is routine and could in principle be done by self-checkouts and cash-counting machines. But a third is not, and those tasks — helping people, solving problems, checking ID — become a larger part of the job. In practice supermarkets with self-checkouts still employ staff to supervise the machines, help customers and approve age-restricted items, but **fewer** staff per till. Whether the remaining job is better or worse depends on what replaces the routine part: more varied work helping people, or more stressful work supervising six machines at once.
:::
:::

## What happens to jobs? {#sec-jobs}

Fears that machines will cause mass unemployment are old. Between 1811 and 1816, English textile workers known as the **Luddites** smashed mechanised looms and knitting frames that threatened their livelihoods and wages. In 1930 the economist John Maynard Keynes wrote of a coming "technological unemployment", caused by finding ways to economise on labour faster than new uses for labour could be found. Yet two centuries of automation have not produced a world without work: far more people are employed today than in 1811, mostly in jobs that did not then exist.

Economists explain this with several effects that act at the same time.

- **Displacement**: machines take over tasks, and the workers who did them lose those jobs or hours.
- **Productivity**: automation makes goods and services cheaper, so people spend the money saved on other things, creating demand — and jobs — elsewhere in the economy.
- **Complementarity**: automation often makes the remaining human tasks more valuable. A machine that handles routine calculations lets an accountant spend time advising clients.
- **New tasks**: new technologies create entirely new kinds of work, from web designer and app developer to drone pilot and cybersecurity analyst.

A famous example: **automated teller machines** (ATMs), which dispense cash, spread widely in the United States from the 1970s onwards. It seemed obvious that bank tellers would disappear. Instead, as the economist James Bessen has shown, the number of tellers in the US did not fall for decades: ATMs made it cheaper to run a branch, so banks opened more branches, and tellers' work shifted from counting cash towards selling services and helping customers. (The number of tellers has since declined, with online banking.)

None of this means that automation is painless. The jobs created are often in different places, need different skills and go to different people from the jobs lost. A 55-year-old factory worker whose job disappears does not easily become a software developer, and towns built around one industry can suffer for decades. The overall statistics can show rising employment while particular people, places and groups are badly harmed — a pattern you will recognise from [[computing-and-society/ethics-of-technology]], where a positive total can hide a group that is worse off.

### Predicting the future

How many of today's jobs could be automated? Studies give strikingly different answers. A widely discussed 2013 study by Carl Benedikt Frey and Michael Osborne estimated that about **47%** of US employment was in occupations at high risk of automation over the following decade or two. A 2016 study for the OECD by Melanie Arntz, Terry Gregory and Ulrich Zierahn, using the same kind of technology assessment but looking at the **tasks** that individual workers actually do, estimated that only about **9%** of jobs across OECD countries were at high risk. The difference comes largely from method.

::: example Why estimates disagree {#ex-estimates}
In a fictional town, three occupations are rated for how automatable they are as a whole, and surveys record what share of each worker's own time goes on automatable tasks. Count the workers at "high risk" (a value of at least $0.7$) in two ways: by occupation (every worker in a high-risk occupation counts) and worker by worker.
::: solution
```python
# Fictional data. For each occupation: a rating of how automatable the occupation
# is as a whole, and the share of each worker's own time spent on automatable tasks.
occupations = {
    "bookkeeper": (0.9, [0.9, 0.75, 0.6, 0.5, 0.65, 0.8]),
    "cashier":    (0.8, [0.8, 0.65, 0.6, 0.72]),
    "nurse":      (0.1, [0.2, 0.1, 0.3]),
}
HIGH = 0.7
by_occupation = by_worker = everyone = 0
for name, (rating, shares) in occupations.items():
    everyone += len(shares)
    if rating >= HIGH:
        by_occupation += len(shares)                     # count the whole occupation
    by_worker += sum(1 for s in shares if s >= HIGH)     # count worker by worker
print("high risk, judged by occupation:", by_occupation, "of", everyone)
print("high risk, judged by each worker's tasks:", by_worker, "of", everyone)
```

Output:

```text
high risk, judged by occupation: 10 of 13
high risk, judged by each worker's tasks: 5 of 13
```

Judged by occupation, all $6$ bookkeepers and all $4$ cashiers count as at risk: $10$ of $13$. Judged worker by worker, only those whose *own* work is mostly automatable count: bookkeepers with shares $0.9$, $0.75$ and $0.8$ and cashiers with $0.8$ and $0.72$, so $5$ of $13$. Many people in "automatable" occupations spend much of their time on tasks that are not — the bookkeeper who also advises clients, the cashier who mostly helps customers. Neither number is "the truth": the occupation method may overstate risk, the task method may understate how employers will reorganise work. But seeing *why* they differ is more useful than quoting either. And both measure what is **technically possible**; whether automation happens also depends on cost, law, regulation and whether customers accept it.
:::
:::

A simple model of how workers move between kinds of work over time shows how the overall picture depends on assumptions.

::: widget markov
matrix: 0.85,0.08,0.07; 0.02,0.95,0.03; 0.2,0.3,0.5
states: Routine job; Non-routine job; Out of work
start: 0
steps: 30
caption: A fictional model of one worker's situation from year to year. Each year a person in a routine job has a $7\%$ chance of losing work and an $8\%$ chance of moving into non-routine work; a person out of work has a $50\%$ chance of finding a job. Starting in a routine job, after $10$ steps the chances are about $34\%$ routine, $58\%$ non-routine and $9\%$ out of work; in the long run about $19\%$, $74\%$ and $7\%$. Change the probabilities: what if people out of work find only routine jobs, or the chance of moving into non-routine work halves? Notice what the model leaves out — wages, age, where people live — which is where most of the harm of automation is felt.
:::

## Skills, wages and inequality {#sec-inequality}

If automation took over all tasks equally, its effects would be shared. It does not. In many rich countries since the 1980s, employment has grown in well-paid non-routine cognitive jobs (managers, professionals, technical specialists) and in lower-paid non-routine manual and service jobs (care workers, cleaners, food service), while **middle-paid routine jobs** — clerical work, many factory jobs — have shrunk. Economists call this **job polarisation**. Workers whose skills complement computers have generally seen their pay rise; those whose tasks computers substitute for have often seen theirs fall or stagnate.

Automation can also change how the income of an economy is shared between **labour** (wages) and **capital** (the owners of machines, software and companies). And it affects places differently: new technology jobs cluster in a few large cities, while automation of factories and offices can hit smaller towns hardest.

Several responses are debated, and each has supporters and critics:

- **Education and lifelong learning**, so that people can move into growing kinds of work throughout their careers — including retraining programmes for adults.
- **Social protection**: unemployment support, help moving between jobs, and, more controversially, proposals such as a **universal basic income**, a regular payment to every adult regardless of work, which supporters say would give security in a fast-changing economy and critics say would be very expensive and could reduce the incentive to work.
- **Taxation**: proposals to tax automation or the profits it generates, to fund support for affected workers; critics argue this could slow useful innovation.
- **Shorter working hours**, sharing the gains of productivity as free time rather than only as income.

### Algorithmic management and the gig economy

Computing changes not only *which* work people do but *how* they are managed. On delivery, ride-hailing and other **platforms**, an app assigns jobs, sets prices, measures speed and ratings, and can effectively dismiss a worker by deactivating their account. In warehouses and call centres, software sets targets and monitors performance minute by minute. This **algorithmic management** can be efficient and flexible — workers choose when to log on — but it can also be opaque (workers do not know why they received fewer jobs), relentless (targets that leave no time for breaks) and hard to challenge.

The legal status of platform workers has been fought over in many countries. In the UK, the Supreme Court decided in 2021, in a case brought by drivers for a ride-hailing company, that the drivers were **workers** entitled to the minimum wage and paid holiday, not self-employed contractors, because the company controlled so much of how they worked. In China, government departments issued guidance in 2021 on protecting the rights of workers in **new forms of employment** (新就业形态劳动者), such as delivery riders, including on pay, working hours, rest and the fairness of the algorithms that set their tasks. The EU adopted a directive in 2024 on improving working conditions in platform work, including rules on algorithmic management. These are examples of the law catching up with a technology that changed working life faster than existing rules anticipated.

::: quiz
According to the task-based view of automation, why did the number of bank tellers in the US not fall for decades after ATMs spread?
- [ ] Because ATMs were too expensive for most banks
- [ ] Because laws prevented banks from replacing tellers
- [x] Because ATMs made branches cheaper to run, banks opened more of them, and tellers' work shifted to other tasks
- [ ] Because ATMs could not dispense cash reliably
::: solution
ATMs automated one task, dispensing cash, which reduced the number of tellers needed **per branch**. But cheaper branches meant **more branches**, and tellers spent more time on non-routine tasks such as advising customers and selling services. This combination of displacement, productivity and complementarity is typical. It is not a promise that every job survives: teller numbers did later decline as banking moved online.
:::
:::

## The digital divide {#sec-divide}

Technology's benefits — online learning, banking, job applications, government services, health information, staying in touch — reach only people who can use it.

::: definition Digital divide {#def-divide}
The **digital divide** is the gap between people who have effective access to digital technology and those who do not. It has several layers: **access** (a suitable device and a reliable, fast internet connection), **affordability** (being able to pay for them over time), **skills** (knowing how to use them safely and well) and **use** (being able to turn access into real benefits — learning, work, services). Divides appear between and within countries: by income, age, disability, gender, education, language, and between urban and rural areas.
:::

Globally, the International Telecommunication Union estimated that about **2.6 billion people**, roughly a third of the world's population, were not using the internet in 2024, the great majority of them in low-income countries and rural areas. In richer countries the main gaps are often not connection but devices, affordability and skills: a household may have a smartphone but no computer for a student to write essays on, or an older person may have a connection but no confidence to use online banking safely.

The divide matters more as more of life moves online. When schools in many countries closed during the COVID-19 pandemic in 2020 and lessons moved online, students without a laptop or a good connection at home fell behind, and governments and schools scrambled to lend devices. When services become "digital by default", the people least able to use them — often older, poorer or disabled — risk being left behind or charged more for the offline alternative.

::: example Measuring a divide {#ex-divide}
A fictional survey asks 20 households, 10 in a town and 10 in a rural area, whether they have home broadband and whether they have a computer suitable for schoolwork. Compute, for each area, the percentage with broadband and the percentage with both.
::: solution
```python
# Fictional survey of 20 households: (area, has home broadband, has a computer for schoolwork)
survey = [("town", True, True)] * 8 + [("town", True, False)] * 2 + \
         [("rural", True, True)] * 3 + [("rural", False, True)] * 2 + \
         [("rural", True, False)] * 1 + [("rural", False, False)] * 4

for area in ("town", "rural"):
    homes = [h for h in survey if h[0] == area]
    broadband = sum(1 for h in homes if h[1])
    both = sum(1 for h in homes if h[1] and h[2])
    print(f"{area:5}: {len(homes)} homes, broadband {broadband / len(homes):.0%}, "
          f"broadband AND computer {both / len(homes):.0%}")
```

Output:

```text
town : 10 homes, broadband 100%, broadband AND computer 80%
rural: 10 homes, broadband 40%, broadband AND computer 30%
```

`[("town", True, True)] * 8` is a list of $8$ copies of one record, a quick way to build test data from counts. In the town every home has broadband, but $2$ in $10$ still lack a computer for schoolwork: connection alone does not close the divide. In the rural area only $4$ in $10$ have broadband and $3$ in $10$ have both. A policy that only extended broadband would leave the device gap untouched in both places; one that only lent laptops would leave most rural students without a connection. Measuring **each layer separately** shows which help is needed where. (Real surveys need many more households than this to give reliable figures.)
:::
:::

New technologies usually reach some groups before others, so divides often follow a pattern over time.

::: widget plot
f: 1/(1 + exp(-(x - 5))); 1/(1 + exp(-(x - 5 - d))); 1/(1 + exp(-(x - 5))) - 1/(1 + exp(-(x - 5 - d)))
x: 0, 20
y: 0, 1
sliders: d=4:0:10:1
labels: \text{early group}; \text{later group}; \text{gap}
caption: Adoption of a new technology over $20$ years, as a fraction of each group using it: the familiar S-shaped curve, with the later group $d$ years behind. The gap (third curve) first **widens**, peaks halfway between the two groups' midpoints — with $d = 4$, at year $7$, when about $76\%$ more of the early group have it — and then narrows as both groups approach $100\%$. Increase $d$: the gap grows larger and lasts longer. But real technologies do not stand still: by the time the later group has today's technology, the early group often has the next one, so divides can persist even as each technology spreads.
:::

Responses to the digital divide include public investment in broadband for rural areas, schemes that lend or donate refurbished devices (linking to [[computing-and-society/environmental-impact]]), digital skills courses for adults, affordable "social" internet tariffs, keeping non-digital routes to essential services, and designing services to be **accessible** and usable on cheap phones and slow connections.

::: warning "Everyone has a smartphone now"
It is easy for people who use technology all day to assume that everyone else does too, and to design services, homework and job applications on that assumption. But "has a phone" is not the same as "can write an essay, fill in a long form or attend an online lesson", and averages hide the groups with the least access. Before assuming access, ask who is *not* reached, and keep an alternative for them. Many people also share a single device with their family or rely on prepaid mobile data that runs out.
:::

## Weighing it up {#sec-weigh}

Questions about automation are a natural fit for the method of [[computing-and-society/ethics-of-technology#alg-ethics]]: list the stakeholders, separate the facts from the predictions, and weigh the effects through several lenses.

::: example Automating a hospital pharmacy {#ex-pharmacy}
A fictional hospital proposes a robotic system to pick and pack medicines in its pharmacy, replacing most of the manual picking done by pharmacy assistants. Discuss the effects on the people involved.
::: solution
**Stakeholders:** patients, pharmacy assistants, pharmacists, nurses, the hospital's managers and budget, the robot's supplier and maintenance staff.

**Benefits:** robots pick consistently, reducing dispensing errors, which can harm patients; they work around the clock, so medicines may reach wards faster; and they free pharmacists' and assistants' time for tasks that need judgement and people — checking prescriptions, advising patients, reviewing medicines on the wards. Hospitals that have introduced such systems have often redeployed staff in this way rather than cutting jobs.

**Costs and risks:** some assistants' jobs or hours may be cut, especially if the hospital needs to save money; those who stay need training; the system is expensive and depends on maintenance and a reliable supplier; a breakdown could stop dispensing unless there is a manual backup; staff skills in manual picking may fade.

**Fairness:** the gains (fewer errors, savings) are spread across patients and the hospital; the costs fall on a particular group of workers, often among the lower-paid staff.

**Weighing:** patient safety is a strong benefit, and the work automated is mostly routine. The proposal looks justified **if** the hospital plans for its workforce — retraining and redeploying assistants into patient-facing roles, consulting staff and unions early — and keeps a tested manual fallback. Without that planning, the benefit to patients is real but the cost to the workers is unfair and avoidable.
:::
:::

::: history
Between 1811 and 1816 the **Luddites** in the English Midlands and North broke machines in protest at mechanisation that lowered wages and threatened their trades; the government made machine-breaking a capital crime in 1812. In 1930 **John Maynard Keynes** coined the phrase "technological unemployment" in his essay "Economic Possibilities for our Grandchildren", predicting nonetheless that people would be much richer a century later. In 1950 **Norbert Wiener** warned that automatic machines would compete with human labour. The first industrial robot, **Unimate**, began work on a General Motors production line in New Jersey in 1961, handling hot metal castings. Barclays opened one of the first cash machines in Enfield, north London, on 27 June 1967. In 2003 David Autor, Frank Levy and Richard Murnane published the task-based framework used in this chapter, and the debate over how many jobs are at risk was sharpened by Carl Benedikt Frey and Michael Osborne's estimate in 2013 and the OECD study of 2016.
:::

## Where this leads

[[computing-and-society/ai-in-society]] looks at how AI extends automation into tasks once thought safe from it, such as writing, art and decision-making. [[computing-and-society/careers-in-computing]] looks at the jobs computing creates and how to prepare for them. The machine-learning methods behind recent automation are explained in [[ai-and-machine-learning]].

::: summary
- **Automation** replaces human control as well as human effort ([[#def-automation]]). Machines take over **tasks**, not whole jobs; a job is a bundle of tasks.
- **Routine** tasks, which follow explicit rules, have been easiest to automate; **non-routine** tasks needing judgement, creativity, people skills or flexible movement have been harder ([[#def-routine]]), though machine learning is moving the boundary. Moravec's paradox: perception and movement are hard for machines.
- Automation **displaces** workers but also raises **productivity**, **complements** remaining tasks and creates **new tasks**; overall employment has grown through two centuries of automation (ATMs and bank tellers), but particular people and places can be badly harmed.
- Estimates of jobs at risk differ hugely (about $47\%$ by occupation in 2013, about $9\%$ by task in 2016), largely because of method ([[#ex-estimates]]).
- Automation has contributed to **job polarisation** and inequality; responses include lifelong learning, social protection, tax proposals and shorter hours, each debated.
- **Algorithmic management** and platform work raise questions of transparency and workers' rights, addressed by courts and new rules in the UK, China and the EU.
- The **digital divide** has layers — access, affordability, skills, use ([[#def-divide]]); about $2.6$ billion people were offline in 2024 (ITU). Measure each layer, and do not assume access.
:::

## Exercises

::: exercise {level=1}
Classify each task as routine or non-routine, and cognitive or manual: (a) entering figures from paper invoices into a spreadsheet; (b) comforting a patient before an operation; (c) packing identical boxes on a production line; (d) designing a poster for a school event; (e) repairing a leaking pipe in an old house.
::: solution
(a) Routine cognitive. (b) Non-routine (interpersonal, a kind of cognitive/social task). (c) Routine manual. (d) Non-routine cognitive (creative). (e) Non-routine manual: every old house is different, and the work needs judgement and flexible movement.
:::
:::

::: exercise {level=1}
Explain the difference between the **displacement** effect and the **productivity** effect of automation, with an example of each.
::: solution
**Displacement**: workers lose tasks, hours or jobs because a machine now does the work — for example, fewer staffed tills after self-checkouts are installed. **Productivity**: automation lowers costs and prices, so customers spend the money saved elsewhere (or buy more of the cheaper product), creating demand and jobs in other places — for example, cheaper online shopping increasing demand for delivery drivers and warehouse staff. Both happen at once; the overall effect depends on which is larger, and the jobs gained are usually different from the jobs lost.
:::
:::

::: exercise {level=1}
Give three layers of the digital divide and, for each, one action a school could take to reduce it for its own students.
::: solution
**Access to devices**: lend laptops to students without a suitable computer at home. **Connectivity**: provide mobile data or Wi-Fi hotspots, or keep the library and computer rooms open after school. **Skills**: teach students (and offer sessions for parents) how to use the school's online systems safely. **Affordability** could also be addressed by choosing free software. Also: make homework possible offline or on a phone, so students without a computer are not disadvantaged.
:::
:::

::: exercise {level=2 check="0.35"}
Using the task list of [[#ex-tasks]], suppose the supermarket introduces a machine that counts the till automatically and self-checkouts take over $15$ of the $22$ hours of scanning. Of the original $37$ hours, how many hours of tasks remain for the cashier, and what fraction of the remaining hours is routine? (Enter the fraction.)
::: solution
Routine hours removed: $15$ (scanning) $+ 2$ (counting) $= 17$. Remaining hours: $37 - 17 = 20$, of which routine: $22 - 15 = 7$ hours of scanning. Fraction routine: $\dfrac{7}{20} = 0.35$, down from $65\%$. A quick check in code:

```python
remaining = {"scanning": 22 - 15, "counting": 0, "helping": 5,
             "complaints": 3, "ID checks": 2, "restocking": 3}
routine = remaining["scanning"] + remaining["counting"]
print(sum(remaining.values()), routine, routine / sum(remaining.values()))
```

Output:

```text
20 7 0.35
```

The job has shrunk to $20$ hours, and half of what remains ($10$ hours) is work with people. Whether the shop keeps the cashier on $20$ hours, gives them other work, or employs fewer cashiers is a decision for people, not machines.
:::
:::

::: exercise {level=2}
Predict the output of this program, which models the number of staff on a supermarket's tills as self-checkouts are added. Then explain what the model leaves out.

```python
tills = 20
staff = 20
for year in range(1, 4):
    converted = 4                     # tills replaced by self-checkouts each year
    tills -= converted
    staff = tills + converted // 4    # 1 supervisor per 4 self-checkouts added
    print(year, tills, staff)
```
::: solution
Output:

```text
1 16 17
2 12 13
3 8 9
```

Each year `tills` falls by $4$. `converted // 4` is $1$, and `staff` is recomputed from the **current** tills plus $1$ — so the program only ever counts the supervisor for *this* year's four machines, not for all self-checkouts added so far. That is a bug if the intention was one supervisor per four self-checkouts in total: after year 3 there are $12$ self-checkouts needing $3$ supervisors, so staff should be $8 + 3 = 11$. A corrected line is `staff = tills + (20 - tills) // 4`. What the model leaves out: staff who help customers, check ID and restock; whether displaced cashiers move to other jobs in the shop (such as online order picking); hours rather than headcount; and customers who avoid self-checkouts. A model with a bug and missing factors can still sound convincing — check both the code and the assumptions.
:::
:::

::: exercise {level=2}
Explain why the 2013 and 2016 estimates of jobs at high risk of automation differ so much, and give one reason why even the lower estimate might not describe what actually happens.
::: solution
The 2013 study assessed whole **occupations** and counted every worker in a high-risk occupation as at risk; the 2016 study looked at the **tasks** individual workers actually perform, and found that many workers in "automatable" occupations spend much of their time on tasks that are hard to automate ([[#ex-estimates]]). Both estimate what is **technically** possible. What actually happens also depends on whether automation is cheaper than people, on laws and regulation, on customer acceptance, on how employers reorganise jobs (which may remove the non-routine tasks from some workers' jobs too), and on new technologies that change what is automatable — machine learning has since made some non-routine cognitive tasks partly automatable, which neither study could fully anticipate.
:::
:::

::: exercise {level=3}
Write a function `gap_over_time(early, late)` that takes two lists of adoption percentages, year by year, for two groups, and returns the year (counting from 0) in which the gap between them is largest, and that gap. Test it on `early = [5, 15, 35, 60, 80, 90, 95]` and `late = [1, 3, 8, 20, 40, 60, 75]`.
::: solution
```python
def gap_over_time(early, late):
    best_year, best_gap = 0, early[0] - late[0]
    for year in range(1, len(early)):
        gap = early[year] - late[year]
        if gap > best_gap:
            best_year, best_gap = year, gap
    return best_year, best_gap

early = [5, 15, 35, 60, 80, 90, 95]
late = [1, 3, 8, 20, 40, 60, 75]
print(gap_over_time(early, late))
```

Output:

```text
(3, 40)
```

The gaps are $4, 12, 27, 40, 40, 30, 20$. The largest is $40$ percentage points, first reached in year $3$ (and again in year $4$; the strict `>` keeps the first). As in the figure, the gap widens while the early group adopts fast and narrows as it saturates. The function assumes both lists have the same length; a robust version would check.
:::
:::

::: exercise {level=3}
"Automation will create more jobs than it destroys, so there is nothing to worry about." Evaluate this claim in about 250 words, using evidence from this chapter.
::: solution
A model answer: The first half of the claim has strong historical support. Despite two centuries of mechanisation and automation, from the looms the Luddites broke to computers, total employment has grown; automation raises productivity, lowers prices and creates demand and new kinds of work, and it often complements the tasks that remain, as when ATMs led banks to open more branches. Task-based studies such as the 2016 OECD study suggest far fewer jobs are at high risk than occupation-based estimates. But the conclusion — "nothing to worry about" — does not follow. First, the jobs created are often different, elsewhere, and need different skills from those lost; a displaced worker in a declining town is not helped by new jobs in a distant city. Second, the evidence of job polarisation shows that automation has contributed to the hollowing out of middle-paid routine jobs and to inequality in wages. Third, machine learning extends automation into non-routine cognitive tasks, so the past may be a weaker guide than before. Fourth, the transition itself — retraining, lost income, algorithmic management in new platform jobs — imposes real costs on particular people. **Conclusion:** automation is unlikely to cause permanent mass unemployment, but whether its effects are good for most people depends on choices: education and retraining, social protection, fair rules for platform work, and closing the digital divide. "Nothing to worry about" ignores who bears the costs. (Credit any balanced, evidence-based answer with a justified conclusion.)
:::
:::

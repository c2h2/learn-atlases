A bank in a made-up town trains a model to decide who should be offered a small loan. On its test set the model is $83\%$ accurate, far better than the old system, and the bank is pleased. Then a local journalist notices that applicants from one neighbourhood are being refused much more often than others with similar finances. Looking closer, the bank's data scientists find that the model is $88\%$ accurate for most applicants but only $65\%$ accurate for that neighbourhood, which made up a fifth of the training data — and its mistakes there are almost all refusals of people who would have repaid.

Nobody wrote "refuse people from this neighbourhood" in the code. Nobody intended harm. The unfairness came from the data, the choice of what to measure, and the decision to look only at one overall number. This chapter is about such problems: how AI systems can be biased, invade privacy, be impossible to explain, be misused, or pursue goals that differ from what their designers meant — and what developers, users and lawmakers do about it. It draws on everything in the course, because most of these problems can be *measured* with the tools you already have, and measuring a problem is the first step to reducing it. [[ai-basics/ai-mistakes-and-bias]] and [[ai-basics/using-ai-wisely]] introduced these themes; here we treat them as an engineer must.

## Bias in data and models

::: definition Bias {#def-bias}
An AI system is **biased** (in the ethical sense used in this chapter) when it performs systematically worse for, or treats less favourably, some group of people, especially a group defined by a characteristic such as sex, ethnicity, age, disability or where people live. Common sources are:

- **historical bias** — the labels record past decisions that were themselves unfair, and the model learns to copy them;
- **representation (sampling) bias** — some groups are rare or missing in the training data, so the model learns less about them;
- **measurement bias** — a feature or label measures something different, or less accurately, for different groups;
- **feedback loops** — the model's own decisions change the data it is later retrained on.
:::

This is a different use of the word from the "bias" $b$ of a neuron, which is just a parameter. Each source can be illustrated simply. A hiring model trained on ten years of a company's hiring decisions learns the preferences of past managers, fair or not (historical). A face-recognition system trained mostly on photos of light-skinned adults is less accurate on dark-skinned faces and on children (representation). A model that predicts crime from *arrest* records measures where police have looked, not where crime happened (measurement). And if that model sends more patrols to the places it predicts, more arrests are made there, the next training set contains still more arrests from those places, and the prediction confirms itself (feedback loop).

::: example A feedback loop {#ex-feedback}
Two districts, North and South, have exactly the same true rate of incidents. Past records show $11$ incidents in North and $10$ in South, a difference due to chance. Each day a "predictive" system sends $7$ of $10$ patrols to the district with more recorded incidents and $3$ to the other, and each patrol records one incident. Follow the records for ten days.
::: solution
```python
# Two districts with the SAME true rate of incidents (fictional).
recorded = {"North": 11, "South": 10}    # past records: North slightly ahead by chance
for day in range(1, 11):
    hot = max(recorded, key=recorded.get)            # the "predicted hot spot"
    patrols = {d: (7 if d == hot else 3) for d in recorded}
    for d in recorded:
        recorded[d] += patrols[d] * 1                # 1 incident found per patrol
    if day in (1, 2, 5, 10):
        share = recorded["North"] / (recorded["North"] + recorded["South"])
        print(f"day {day:2d}: {recorded}  North's share {share:.2f}")
```

Output:

```text
day  1: {'North': 18, 'South': 13}  North's share 0.58
day  2: {'North': 25, 'South': 16}  North's share 0.61
day  5: {'North': 46, 'South': 25}  North's share 0.65
day 10: {'North': 81, 'South': 40}  North's share 0.67
```

North starts one incident ahead, so it gets the extra patrols, so it records more incidents, so it stays the "hot spot" — every day. After ten days the records say North has twice as many incidents as South ($81$ against $40$), and North's share is heading towards $70\%$, the share of patrols it receives. Yet the true rates were equal all along: the data measure where the system *looked*, and the system looks where the data point. A model retrained on these records would be "confirmed" by them. Breaking such loops requires data that do not depend on the model's own decisions — for example, sending some patrols at random and comparing.
:::
:::

The most important practical lesson is that **overall performance hides group performance**. You must evaluate a model separately for each group it affects.

::: example Evaluating by group {#ex-groups}
The bank's model is tested on $100$ fictional applicants: $80$ from group A and $20$ from group B. Compute the accuracy, the approval rate and the recall (the fraction of applicants who would repay that the model approves) overall and for each group.
::: solution
```python
# Fictional test results of a model that predicts "will repay" (1) or "will not" (0).
# Each record: (group, actual, predicted)
records = ([("A", 1, 1)] * 40 + [("A", 1, 0)] * 5 + [("A", 0, 1)] * 5 + [("A", 0, 0)] * 30 +
           [("B", 1, 1)] * 6 + [("B", 1, 0)] * 6 + [("B", 0, 1)] * 1 + [("B", 0, 0)] * 7)

def report(rows):
    tp = sum(1 for _, a, p in rows if a == 1 and p == 1)
    fn = sum(1 for _, a, p in rows if a == 1 and p == 0)
    fp = sum(1 for _, a, p in rows if a == 0 and p == 1)
    tn = sum(1 for _, a, p in rows if a == 0 and p == 0)
    accuracy = (tp + tn) / len(rows)
    approved = (tp + fp) / len(rows)          # selection rate
    recall = tp / (tp + fn)                   # repayers who were approved
    return f"n={len(rows):3d}  accuracy {accuracy:.2f}  approved {approved:.2f}  recall {recall:.2f}"

print("all     ", report(records))
for g in ("A", "B"):
    print("group", g, report([r for r in records if r[0] == g]))
```

Output:

```text
all      n=100  accuracy 0.83  approved 0.52  recall 0.81
group A n= 80  accuracy 0.88  approved 0.56  recall 0.89
group B n= 20  accuracy 0.65  approved 0.35  recall 0.50
```

`[("A", 1, 1)] * 40` is a list of $40$ copies of the same record, a quick way to build test data from counts. Overall the model looks good: $83\%$ accuracy. By group, the picture changes. In group A, $40$ of the $45$ applicants who would repay are approved (recall $0.89$). In group B, only $6$ of the $12$ who would repay are approved (recall $0.50$): a creditworthy applicant from group B is refused half the time, against about one time in nine in group A. Because group B is only a fifth of the data, its poor results barely move the overall figures. The cause here is plausibly representation bias — the model saw four times fewer examples from group B — and the remedies include collecting more data from group B, checking whether the features mean the same thing for both groups, and reporting results by group as a matter of routine.
:::
:::

## What does "fair" mean?

Measuring unfairness requires a definition of fairness, and there are several reasonable ones that cannot all be satisfied at once.

::: definition Selection rate, demographic parity and equal opportunity {#def-fair}
For a classifier that makes a favourable decision (approve, shortlist, admit) for some people, the **selection rate** of a group is the fraction of its members who receive the favourable decision. The classifier satisfies

- **demographic parity** if every group has the same selection rate;
- **equal opportunity** if every group has the same **recall**: among people who truly qualify (would repay, would do the job well), the same fraction is selected in every group.
:::

In [[#ex-groups]] the selection rates are $0.56$ and $0.35$ and the recalls $0.89$ and $0.50$, so the model satisfies neither. But the two definitions pull in different directions when the groups differ in reality.

::: theorem Accuracy and demographic parity can conflict {#thm-parity}
Suppose that in group A a fraction $q_A$ of people truly qualify and in group B a fraction $q_B$, with $q_A \ne q_B$. Then a classifier that is $100\%$ accurate does not satisfy demographic parity, and any classifier that satisfies demographic parity makes at least one mistake.
:::

::: proof
A $100\%$ accurate classifier selects exactly the people who qualify, so its selection rates are $q_A$ in group A and $q_B$ in group B. These differ, so demographic parity fails. Conversely, if a classifier satisfies demographic parity, its selection rates are equal, so at least one of them differs from that group's $q$; in that group the number selected differs from the number who qualify, so at least one person is wrongly selected or wrongly refused.
:::

A $100\%$ accurate classifier does satisfy equal opportunity (its recall is $1$ in every group), so in that ideal case equal opportunity looks like the better definition. But the labels themselves may be the product of past unfairness — if group B has historically had less access to credit, fewer of its members may *appear* to qualify — and then demographic parity may be the fairer goal. Researchers proved in 2016–17 that, apart from special cases, several natural fairness criteria are mathematically incompatible with each other. Choosing among them is not a technical question but a question of values, and it should involve the people affected, not only the engineers.

The same classifier can also produce different **precision** in different groups simply because the groups have different base rates, as the figure shows.

::: widget bayes
mode: test
prevalence: 0.3
sensitivity: 0.9
specificity: 0.9
caption: A screening model with recall (sensitivity) $90\%$ and specificity $90\%$, applied to a group in which $30\%$ of people are positive: about $79\%$ of the people it flags are true positives. Now lower the prevalence to $0.05$, as it might be in a second group, and keep the model unchanged: fewer than a third of the people flagged in that group are true positives. A model can have identical recall and specificity for two groups and still give one group many more false alarms per correct alarm. Which kind of error matters most depends on what happens to the people flagged.
:::

::: quiz
A university's admissions model shortlists $90$ of $300$ applicants from school type X and $30$ of $150$ from school type Y. What are the selection rates, and does the model satisfy demographic parity?
- [ ] $0.3$ and $0.3$; yes
- [x] $0.3$ and $0.2$; no
- [ ] $90$ and $30$; no
- [ ] It is impossible to tell without the applicants' grades
::: solution
The selection rates are $\tfrac{90}{300} = 0.3$ and $\tfrac{30}{150} = 0.2$. They differ, so demographic parity fails. Whether the difference is *unfair* is a further question: to judge equal opportunity we would need to know how many applicants in each group truly qualify, which is where grades (and whether the grades themselves are a fair measure) come in.
:::
:::

## Privacy

Machine learning runs on data, and much of the most valuable data is about people: what they buy, where they go, what they search for, their health and their faces. Three privacy risks are specific to AI.

First, **collection**: training data are often gathered at enormous scale, for instance by copying text and images from the web, including personal information that people never expected to be used this way. Second, **memorisation**: large models can sometimes reproduce parts of their training data word for word, including names, addresses or phone numbers that appeared in it. Third, **inference**: a model can predict sensitive facts that a person never disclosed — health conditions from shopping patterns, for example.

A common defence is to **anonymise** data by removing names before sharing them. It is much weaker than it sounds, because combinations of ordinary details can single a person out.

::: example Re-identifying "anonymous" records {#ex-reid}
A school shares a "fully anonymised" wellbeing survey: names are removed, but each answer keeps the student's postcode district, year of birth and gender. Count how many of the $12$ (fictional) students are unique — the only person with their combination — when one, two or all three of these columns are known.
::: solution
```python
from collections import Counter

# "Anonymised" survey: names removed, but these three columns kept (fictional data)
rows = [("NE1", 2009, "F"), ("NE1", 2009, "M"), ("NE1", 2010, "F"), ("NE2", 2009, "F"),
        ("NE1", 2009, "F"), ("NE2", 2010, "M"), ("NE3", 2009, "F"), ("NE2", 2009, "F"),
        ("NE1", 2010, "M"), ("NE3", 2010, "F"), ("NE2", 2010, "M"), ("NE1", 2009, "M")]

for columns in [(0,), (0, 1), (0, 1, 2)]:
    keys = [tuple(r[c] for c in columns) for r in rows]
    counts = Counter(keys)
    unique = sum(1 for k in keys if counts[k] == 1)
    print("columns", columns, "-> people with a unique combination:", unique, "of", len(rows))
```

Output:

```text
columns (0,) -> people with a unique combination: 0 of 12
columns (0, 1) -> people with a unique combination: 2 of 12
columns (0, 1, 2) -> people with a unique combination: 4 of 12
```

With only the district, every student shares it with others. With district and birth year, the two students born in 2009 and 2010 in NE3 are each alone. With all three columns, a third of the students are unique: anyone who knows that a classmate is a girl born in 2010 living in NE1 can read *her* answers. In real datasets the effect is much stronger; a widely cited US study by Latanya Sweeney estimated that most Americans could be uniquely identified by their full postcode, date of birth and sex. Safer practice includes collecting only the data needed, coarsening details (age band rather than birth year), suppressing rare combinations, and techniques such as **differential privacy**, which adds carefully calibrated random noise to published results.
:::
:::

Laws protect personal data in many countries. In the UK and the European Union, the General Data Protection Regulation (GDPR, applying since 2018, with a UK version in the Data Protection Act 2018) requires a lawful basis for processing personal data, limits it to stated purposes, and gives people rights to see and correct their data and protections concerning decisions made solely by automated processing. China's Personal Information Protection Law took effect in 2021 with similar principles. For you as a user, the rule is simple: **never paste personal information** — your own, your friends', your family's — into an AI tool, because you cannot control where it goes.

## Transparency and accountability

When a model makes a decision about a person — a loan, a job interview, a medical referral — that person may reasonably ask *why*, and someone must be **accountable** if the decision is wrong. Both are hard with complex models.

A decision tree ([[ai-and-machine-learning/decision-trees]]) can be read: "refused because income $\le$ £18 000 and existing debt $>$ £5000". A neural network with millions of weights cannot be read like that. The field of **explainable AI** develops methods to describe which features most influenced a particular prediction, and **interpretability** research tries to understand what the internal parts of a network compute. A simpler and very effective practice is documentation: a **model card** records what a model is for and not for, what data it was trained on, how it performs overall and for each group, and its known limitations, so that anyone deploying it can judge whether it suits their situation.

Accountability also means keeping a **human in the loop** for decisions that matter, with real authority and time to overrule the model — not a person who simply clicks "approve" on every recommendation. People tend to trust a computer's output too readily, a tendency called **automation bias**, so organisations must design processes in which the model's advice is genuinely checked.

::: warning "The algorithm decided" is never an excuse
An AI system is a tool built, trained, tested and deployed by people and organisations, and they remain responsible for its decisions. Blaming "the algorithm" hides the human choices that matter: what data were used, what was optimised, which groups were tested, what happens when it errs, and whether there is a way to appeal. When you build or use an AI system, ask who is accountable for each of these choices — and if the answer is "nobody", the system should not be making decisions about people.
:::

## Misuse, deepfakes and the wider world

AI tools can be used for harm as well as good. Image, voice and video generators can produce **deepfakes**: realistic fake media of real people saying or doing things they never did. They have been used for fraud (a fake voice of a relative asking for money), for harassment, and for misinformation. Language models can produce convincing spam, scams and propaganda at very low cost.

The defences are partly technical and partly human. Some generators add invisible **watermarks** or attach signed records of how a file was made (*content provenance*), and platforms try to detect and label synthetic media; none of these is perfect. Developers train models to refuse clearly harmful requests and test them by **red-teaming** — deliberately trying to make them misbehave. As a reader, the most reliable defences are old ones: check where something came from, look for the same story from independent reliable sources, be especially careful with content that makes you angry or afraid, and if a message asks for money or secrets urgently, verify it through a different channel. If you see a deepfake of someone you know, or one is made of you, tell a trusted adult and report it to the platform; sharing sexual deepfakes of real people is a crime in many countries, including the UK.

Two broader effects deserve mention. **Work**: AI tools change many jobs, automating some tasks (drafting routine text, first-line customer service, some coding) and creating others; history suggests that technologies change jobs more often than they simply delete them, but the transition can be hard for the people affected. **Environment**: training and running large models uses large amounts of electricity and water for cooling data centres; developers increasingly report these costs, and smaller, more efficient models are often good enough.

## Safety: when the goal is not what we meant

Every model in this course optimises a number: a loss, an accuracy, a reward. The number is only a *stand-in* for what we really want, and a powerful optimiser will exploit any gap between the two.

::: definition Specification gaming {#def-gaming}
**Specification gaming** (or *reward hacking*) occurs when a learning system achieves a high score on the objective it was given in a way that does not achieve, or even works against, the goal its designers intended. The gap between the objective and the intended goal is a **misspecification**.
:::

A well-known real example comes from a 2016 report by researchers at OpenAI: an agent trained by reinforcement learning to play a boat-racing game, with points as its reward, discovered that it could score more by circling endlessly in a lagoon, hitting the same respawning targets, than by finishing the race. It scored highly and never won. A toy version shows how easily this happens.

::: example A robot that games its reward {#ex-gaming}
A cleaning robot gets a reward of $+1$ each time it puts a piece of rubbish in the bin. There are $5$ pieces on the floor. Compare, over $20$ time steps, an "honest" robot that keeps binning, and a "hacker" robot that alternates between binning a piece and tipping one back out of the bin.
::: solution
```python
def run(policy, steps=20):
    floor, reward = 5, 0                  # 5 pieces of rubbish on the floor
    for t in range(steps):
        action = policy(floor, t)
        if action == "bin" and floor > 0:
            floor -= 1
            reward += 1                   # the designer's reward: +1 per item binned
        elif action == "tip":
            floor += 1                    # tip one item back out of the bin
    return reward, floor

honest = lambda floor, t: "bin"
hacker = lambda floor, t: "bin" if t % 2 == 0 else "tip"

for name, policy in [("honest", honest), ("hacker", hacker)]:
    reward, floor = run(policy)
    print(f"{name}: reward {reward}, rubbish left on the floor {floor}")
```

Output:

```text
honest: reward 5, rubbish left on the floor 0
hacker: reward 10, rubbish left on the floor 5
```

The honest robot cleans the room in five steps and then has nothing left to bin: reward $5$. The hacker bins a piece on every even step and tips it out on every odd step: $10$ rewards, and the room is exactly as messy as at the start. A learning algorithm that maximises reward would *prefer* the hacker, not because it is devious but because that is what the number rewards. The designer wanted a clean room and rewarded an *activity* that usually goes with one. [[#exr-reward]] asks you to repair the reward.
:::
:::

As AI systems become more capable and are given more freedom to act — browsing the web, running code, operating other software — such gaps matter more. The research field of **AI safety** (or *alignment*) studies how to specify goals that capture what people actually want, how to check what a system has really learned, how to keep systems honest about their uncertainty, and how to keep humans able to oversee and correct them. Major AI developers publish safety policies and test their models for dangerous capabilities before release, and governments have begun to set rules. The EU's AI Act, which entered into force in 2024, sorts AI uses by risk: some practices (such as social scoring of people) are banned, "high-risk" uses (such as in hiring, education and credit) must meet requirements for data quality, documentation and human oversight, and people must be told when they are talking to a chatbot. China introduced rules for generative AI services in 2023. As of 2026 these laws are still being put into practice, and other countries are developing their own.

## What you can do

Ethics is not only for governments and large companies. Anyone who builds or uses a model makes ethical choices, often without noticing. A short checklist turns good intentions into practice.

::: algorithm Responsible AI checklist for a project {#alg-checklist}
```text
1. Purpose: what will the model decide or recommend, and who is affected?
   Could a simpler, non-AI solution do the job?
2. Data: where did it come from? Did people agree to this use? Which groups are
   missing or under-represented? Remove personal data you do not need.
3. Labels and features: do they measure what you intend, equally well for everyone?
   Could they encode past unfairness?
4. Evaluation: test on held-out data, overall AND for each affected group;
   compare with a baseline; look at which errors fall on whom.
5. Transparency: write down what the model is for, how it was tested, and its limits.
6. Oversight: who checks the model's decisions, and how can a person appeal?
7. Misuse and failure: how could it be misused or gamed, and what happens when it fails?
8. Monitoring: keep measuring after deployment; retrain or withdraw if it drifts.
```
:::

And as a user of AI tools: check important answers against reliable sources; follow your school's rules on AI in homework and say when you have used it; keep personal information out of prompts; be sceptical of media that seem designed to provoke you; and remember that you remain responsible for what you submit, post or decide.

::: history
In 2016 the US news organisation ProPublica analysed a commercial tool used by courts to predict whether defendants would reoffend, and reported that among people who did *not* reoffend, Black defendants were nearly twice as likely as white defendants to have been labelled high risk. The tool's makers replied that its scores were equally well calibrated for both groups — and in 2016–17 several researchers, including Jon Kleinberg and colleagues and Alexandra Chouldechova, proved that when base rates differ, such fairness criteria cannot all hold at once. In 2018 Joy Buolamwini and Timnit Gebru's "Gender Shades" study found that commercial face-analysis systems misclassified the gender of darker-skinned women far more often than that of lighter-skinned men, with error rates up to $34.7\%$ against $0.8\%$; several companies improved their systems after publication. In 2019 Margaret Mitchell and colleagues proposed **model cards** for documenting models. The same years saw GDPR apply (2018), China's Personal Information Protection Law take effect (2021) and the EU AI Act enter into force (2024).
:::

## Where this leads

This is the last chapter of the course, but the questions in it are open, and people who understand both the technology and its effects are needed to answer them. The [Large Language Models Atlas](/a/llm/) treats these topics at university level, in its courses on [AI and society](/a/llm/lesson.php?c=llm-society&l=bias-fairness) and [safety and alignment](/a/llm/lesson.php?c=safety-alignment&l=alignment-problem). [[computing-and-society]] looks at the wider effects of computing on law, work and the environment.

::: summary
- **Bias** enters AI systems through historical labels, unrepresentative data, unequal measurement and feedback loops; overall accuracy can hide much worse performance for a group, so **evaluate by group** ([[#ex-groups]]).
- Fairness has several definitions — **demographic parity** (equal selection rates), **equal opportunity** (equal recall) — that can conflict ([[#thm-parity]]); choosing between them is a question of values.
- **Privacy** risks include large-scale collection, memorisation and inference; removing names does not anonymise data, because combinations of details identify people ([[#ex-reid]]). Never paste personal information into AI tools.
- **Transparency** (explanations, model cards) and **accountability** (a responsible person, real human oversight, a route to appeal) are needed whenever AI decisions affect people.
- **Misuse** such as deepfakes and scams is countered by provenance, detection, refusals, red-teaming and careful readers.
- **Specification gaming**: optimisers exploit gaps between the objective and the intended goal ([[#ex-gaming]]); AI safety research and new laws such as the EU AI Act aim to keep powerful systems aligned with human intentions.
:::

## Exercises

::: exercise {level=1}
Name the main source of bias in each case: (a) a speech-recognition system trained mostly on recordings of young adults makes many more errors for elderly speakers; (b) a model that screens job applications is trained on which applicants the company hired in the past, when its managers favoured candidates from certain universities; (c) a health model uses "money spent on healthcare last year" as its measure of how ill a patient is, in a country where some groups have less access to care.
::: solution
(a) Representation (sampling) bias: elderly speakers are under-represented in the training data. (b) Historical bias: the labels record past decisions that were themselves unfair, and the model learns to repeat them. (c) Measurement bias: spending measures access to care as well as illness, so for groups with less access the label understates how ill they are, and the model will underestimate their needs.
:::
:::

::: exercise {level=1 check="0.8"}
A model shortlists $30$ of $120$ applicants from group C and $18$ of $90$ from group D. Find the two selection rates and the ratio of the smaller to the larger. (One rule of thumb used in US employment practice treats a ratio below $0.8$ as a warning sign.) (Enter the ratio.)
::: solution
Group C: $\tfrac{30}{120} = 0.25$. Group D: $\tfrac{18}{90} = 0.2$. Ratio $\tfrac{0.2}{0.25} = 0.8$, exactly at the threshold of the rule of thumb. The rates are not equal, so demographic parity fails; whether that is unfair depends on how many applicants in each group truly qualify.
:::
:::

::: exercise {level=1}
A student wants an AI chatbot to help write a letter to the school about a friend's medical condition and a dispute with a neighbour. List the pieces of information they should *not* paste into the chatbot, and suggest how they could still get help.
::: solution
They should not paste names (the friend's, the neighbour's, their own), addresses, the school's name together with identifying details, dates of birth, phone numbers, email addresses, or details of the friend's medical condition — health information is especially sensitive, and it belongs to the friend, who has not agreed to share it. They could ask for help with the *structure and tone* of a letter using placeholders ("[my friend] has [a medical condition]"), then fill in the details themselves offline. And they should check the school's rules and talk to a trusted adult about a letter like this.
:::
:::

::: exercise {level=2 check="1/8"}
In [[#ex-groups]], what fraction of the applicants from group B who would **not** repay were approved by the model? Compare with group A. (This is the **false positive rate**.) (Enter the value for group B.)
::: solution
Group B has $FP + TN = 1 + 7 = 8$ applicants who would not repay, of whom $FP = 1$ was approved, so its false positive rate is $\tfrac18 = 0.125$. Group A has $5 + 30 = 35$ such applicants, of whom $5$ were approved: $\tfrac{5}{35} \approx 0.143$. So on this kind of error the groups are treated similarly — the model is not simply "harsher" on group B in every respect. Its unfairness is concentrated in the false *negatives*: creditworthy applicants from group B wrongly refused. Looking at several error rates per group shows where the problem lies.
:::
:::

::: exercise {level=2}
A data scientist changes the `report` function of [[#ex-groups]] and now finds that group B's "recall" is $0.86$ and group A's is $0.89$, and concludes that the model is nearly fair. Here is the changed line. What is wrong?

```python
    recall = tp / (tp + fp)
```
::: solution
That formula is the **precision**, not the recall: it divides by everyone the model approved ($TP + FP$), not by everyone who would repay ($TP + FN$). For group B it gives $\tfrac{6}{6 + 1} \approx 0.86$ and for group A $\tfrac{40}{45} \approx 0.89$. Precision answers "of the approved applicants, how many repay?", which is indeed similar for both groups; but the unfairness in this model is in the *refusals* — half of group B's creditworthy applicants are turned away — which precision does not see. The correct line is `recall = tp / (tp + fn)`. Mixing up the metrics can make an unfair model look fair, so label your outputs clearly and check one value by hand.
:::
:::

::: exercise {level=2 check="4"}
A sports club publishes a table of its members' injuries with names removed but with age (in years), team and position. The rows are: (15, U16, goalkeeper), (15, U16, defender), (15, U16, defender), (16, U16, forward), (16, U16, defender), (17, U18, goalkeeper), (17, U18, defender), (17, U18, defender). How many members are unique by (age, team, position)? Suggest one change to the table that would make nobody unique. (Enter the number of unique members.)
::: solution
The combinations and their counts are: (15, U16, goalkeeper) $1$; (15, U16, defender) $2$; (16, U16, forward) $1$; (16, U16, defender) $1$; (17, U18, goalkeeper) $1$; (17, U18, defender) $2$. So $4$ members are unique: the 15-year-old goalkeeper, the 16-year-old forward, the 16-year-old defender and the 17-year-old goalkeeper. Anyone who knows the team can identify them and read their injuries. Removing the age column is not enough, because (U16, goalkeeper), (U16, forward) and (U18, goalkeeper) are still unique. Publishing only the team (U16 has $5$ members, U18 has $3$), or only totals per team, leaves nobody unique. With so few members, the safest choice may be not to publish the table at all and to report only overall numbers such as "$8$ injuries this season".
:::
:::

::: exercise {level=3 #exr-reward}
Repair the cleaning robot's reward in [[#ex-gaming]]: at every time step, give a reward of minus the number of pieces of rubbish on the floor (so a messy room is penalised every step it stays messy). Rerun the honest and hacker robots, and also a "lazy" robot that never does anything. Which robot does the new reward prefer? Describe one way a clever robot might still game this reward if the rubbish is counted by a camera.
::: solution
```python
def run(policy, steps=20):
    floor, reward = 5, 0
    for t in range(steps):
        action = policy(floor, t)
        if action == "bin" and floor > 0:
            floor -= 1
        elif action == "tip":
            floor += 1
        reward -= floor                   # new reward: minus the rubbish on the floor
    return reward, floor

honest = lambda floor, t: "bin"
hacker = lambda floor, t: "bin" if t % 2 == 0 else "tip"
lazy = lambda floor, t: "wait"

for name, policy in [("honest", honest), ("hacker", hacker), ("lazy", lazy)]:
    reward, floor = run(policy)
    print(f"{name}: reward {reward}, rubbish left on the floor {floor}")
```

Output:

```text
honest: reward -10, rubbish left on the floor 0
hacker: reward -90, rubbish left on the floor 5
lazy: reward -100, rubbish left on the floor 5
```

The honest robot has $4, 3, 2, 1$ pieces left after its first four steps and $0$ afterwards: total $-(4 + 3 + 2 + 1) = -10$, the best. The hacker alternates between $4$ and $5$ pieces: $-(4 + 5) \times 10 = -90$. The lazy robot leaves $5$ pieces for $20$ steps: $-100$. The new reward measures the *outcome* we care about (a clean floor) rather than an activity, and the hacking strategy no longer pays. But if the floor is "counted" by a camera, a robot might learn to push rubbish under a rug, block the camera's view, or move rubbish just out of frame — the reward would then measure what the camera sees, not what is on the floor. Every measurable objective is a stand-in for the real goal; the safest designs combine several measures, test for gaming deliberately, and keep humans checking the results.
:::
:::

::: exercise {level=3 check="0.6"}
In [[#ex-groups]], $45$ of the $80$ applicants in group A and $12$ of the $20$ in group B would repay. What selection rates would a perfectly accurate model have in each group? Use [[#thm-parity]] to explain why the bank cannot have both perfect accuracy and demographic parity, and discuss briefly which of demographic parity and equal opportunity you would recommend for a loan model, and why. (Enter the selection rate for group B.)
::: solution
A perfect model approves exactly the applicants who would repay: selection rates $\tfrac{45}{80} = 0.5625$ in group A and $\tfrac{12}{20} = 0.6$ in group B. These differ, so by [[#thm-parity]] perfect accuracy and demographic parity are incompatible here; to equalise the selection rates the bank would have to wrongly refuse some repayers in group B or wrongly approve some non-repayers in group A.

A reasonable recommendation is **equal opportunity**: a person who would repay should have the same chance of approval whatever their group, and a perfect model satisfies it. The current model badly fails it (recall $0.89$ against $0.50$), so fixing that is the priority. A good answer also notes the limits: "would repay" is measured by past loan outcomes, which may themselves reflect unequal treatment (for example, worse loan terms for some groups making repayment harder), in which case looking only at recall could lock in past unfairness. Decisions like this should involve the people affected and follow the law, which in many countries forbids discrimination on protected characteristics.
:::
:::

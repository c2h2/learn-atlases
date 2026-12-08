Mei is a junior developer at a fictional company that makes a homework app used by 300 schools. Her manager asks her to add a new feature: during online lessons, the app will use each student's webcam to estimate whether they are looking at the screen, and give teachers a live "attention score" for every student. Schools have asked for it, it would help sell the app, and the company's lawyer says that with the right notices and consents it can probably be made legal. Mei can build it in two weeks. Should she?

The law ([[computing-and-society/computing-law]], [[computing-and-society/data-and-privacy]]) tells Mei what she *must not* do. It does not tell her what she *should* do. Many of the hardest questions in computing are of this second kind: they are legal, technically possible and commercially attractive, and still might be wrong. This chapter gives you tools for thinking them through: identifying **stakeholders**, reasoning about **consequences**, **duties**, **rights** and **fairness**, applying these to case studies, and the **codes of conduct** that professional bodies set for people who build technology. You will not finish with a list of right answers. You will finish able to give a clear, balanced, well-supported argument, which is what examiners, employers and fellow citizens look for.

[[digital-citizenship/respect-online]] was about how individuals treat each other online. Here the scale is larger: a single design decision by a developer like Mei can affect millions of people who never meet her.

## Ethics, law and technology {#sec-ethics}

::: definition Ethics {#def-ethics}
**Ethics** (or moral philosophy) is the study of what is right and wrong, good and bad, and of how people ought to act. **Computer ethics** (or technology ethics) applies this to the design, building and use of computing systems. An **ethical issue** arises when an action affects other people's wellbeing, rights or fair treatment, and reasonable people could disagree about whether it is acceptable.
:::

Law and ethics overlap but are not the same. Some acts are illegal and clearly wrong (spreading ransomware). Some are legal but widely seen as wrong (designing an app to be as addictive as possible for children). Some have been illegal and later recognised as right (many historical protests). And many acts are simply not covered by any law yet, because the technology is new — the **policy vacuums** that James Moor described.

Why does technology raise ethical questions so often, and so sharply? Four features recur:

- **Scale.** A decision built into software is repeated identically for every user. A small unfairness, multiplied by millions, becomes a large one.
- **Invisibility.** Users cannot see what a system collects, how it decides or who designed it. Harms can go unnoticed for years.
- **Distance.** The people who build a system rarely meet the people it affects, so the effects are easy to ignore.
- **Speed and permanence.** Software can spread worldwide in days, and data, once copied, is hard to recall.

These features also make technology a powerful force for good: the same scale that multiplies a harm multiplies a benefit. Ethics in computing is not about being against technology; it is about getting its benefits while noticing and reducing its harms.

## Stakeholders {#sec-stakeholders}

The first step in any ethical analysis is to ask *who is affected*.

::: definition Stakeholder {#def-stakeholder}
A **stakeholder** in a decision is any person or group whose interests are affected by it, or who can affect it. **Direct** stakeholders use or build the system (users, developers, the company, its customers); **indirect** stakeholders are affected without using it (people who appear in the data, families, competitors, society, future generations, the environment).
:::

Listing stakeholders carefully is surprisingly powerful, because the most serious harms usually fall on people who were not in the room when the decision was made. For Mei's feature the obvious stakeholders are the company, the schools and the teachers who asked for it. Less obvious: students (who did not ask for it), students who are anxious, neurodivergent or have conditions that affect where they look, students working in a shared room at home with family members in view of the camera, parents, and other developers at the company whose work will be judged by the feature's success.

A good analysis then works through a fixed sequence of questions. This is the backbone of the rest of the chapter.

::: algorithm Analysing an ethical question in technology {#alg-ethics}
```text
1. FACTS      What exactly is proposed? What does the technology do, and
              what can it NOT do (accuracy, limits)? What is uncertain?
2. PEOPLE     List the stakeholders, direct and indirect. Who benefits?
              Who bears the costs or risks? Who has no say?
3. LAW        Which laws or rules apply (data protection, equality,
              copyright, misuse, codes of conduct)?
4. LENSES     Examine the options through several viewpoints:
              consequences, duties, rights, fairness (and character).
5. OPTIONS    List at least three options, including a modified version
              and doing nothing. What would reduce the harms?
6. DECIDE     Weigh the options. Say which you recommend and why,
              acknowledging the strongest argument against it.
```
:::

::: example Stakeholders of an attention-tracking feature {#ex-stakeholders}
Apply steps 1 to 3 of [[#alg-ethics]] to Mei's feature.
::: solution
**Facts.** The feature estimates gaze direction from webcam images during lessons and shows teachers a score per student. Gaze direction is a poor measure of attention: people look away while thinking, take notes on paper, or look at a second screen showing the lesson. Accuracy is likely to be lower for students with some disabilities, students wearing glasses in certain lighting, and students whose faces the system was not well trained on. It is uncertain whether teachers would use the scores fairly.

**People.** *Benefit:* teachers (information, perhaps help spotting students who are struggling), the company (sales), schools (a feature they asked for), possibly parents. *Bear the costs:* students (being watched constantly, judged on a flawed number), especially students for whom the system works badly or for whom being watched causes anxiety; family members who appear on camera. *No say:* students and families, unless the school asks them.

**Law.** In the UK, webcam images processed to monitor individuals are personal data; if processed to identify people by their faces they would be biometric (special category) data. Monitoring children is high-risk processing, so a data protection impact assessment would be needed ([[computing-and-society/data-and-privacy#alg-dpia]]), and consent from students and parents may not be freely given if the school requires the app. Equality law (in the UK the Equality Act 2010) forbids discrimination, including indirect discrimination against disabled students if the scores disadvantage them. Professional codes (below) ask Mei to consider the public interest. The analysis already shows the question is not only "can we?" but "should we, and in what form?"
:::
:::

## Four ways of reasoning about right and wrong {#sec-lenses}

Philosophers have argued for more than two thousand years about what makes actions right or wrong, and they have not settled the question. Rather than choosing one theory, it is more useful to treat the main traditions as **lenses**: each brings different features of a situation into focus, and a conclusion that looks right through several lenses is more trustworthy than one that relies on a single argument.

::: definition Consequences, duties, rights and fairness {#def-lenses}
- **Consequentialism** judges an action by its **outcomes**: the right action is the one that produces the best overall results. Its best-known form, **utilitarianism** (Jeremy Bentham, John Stuart Mill), aims at the greatest total wellbeing, counting everyone affected equally.
- **Duty-based ethics** (deontology, especially Immanuel Kant) judges an action by whether it follows **moral rules or duties**, such as honesty, keeping promises and not using people, whatever the outcome. Kant's tests ask whether you could will that **everyone** act on the same rule, and whether you treat people **as ends in themselves**, never merely as means to your goals.
- **Rights-based ethics** holds that people have **rights** — to privacy, free expression, equal treatment, safety — that may not be overridden simply because doing so would benefit others.
- **Justice and fairness** ask how benefits and burdens are **distributed**. John Rawls proposed choosing rules from behind a **"veil of ignorance"**, not knowing which person in society you will be; this leads to giving special weight to the **worst-off**.
:::

A fifth tradition, **virtue ethics** (going back to Aristotle), asks not "which rule?" or "which outcome?" but "what would a person of good character — honest, fair, brave, caring — do here?" For engineers it often translates as: "Would I be comfortable explaining this decision, in full, to the people it affects?"

The lenses frequently disagree, and that is useful information. Utilitarianism can justify harming a few people if many benefit; rights and fairness push back. Duties can seem rigid when following a rule leads to a terrible outcome; consequences push back. When the lenses point the same way, you can be confident; when they conflict, you have found the real heart of the question.

### Consequences with numbers

Consequentialist reasoning invites us to add up benefits and harms. Doing this explicitly, with rough scores, is a useful exercise — not because the numbers are accurate, but because writing them down exposes assumptions that would otherwise stay hidden.

::: example Scoring three options {#ex-scores}
Mei and her team consider three options: **A**, the webcam attention scores as requested; **B**, an anonymous class-level summary ("12 of 28 students have not interacted for 10 minutes") with no camera, based on clicks and answers; **C**, no new feature. They score the effect of each option on each stakeholder group from $-5$ (great harm) to $+5$ (great benefit). Compute the total score of each option and the group that is worst off.
::: solution
```python
# Effects of three options on each stakeholder group, from -5 (great harm) to +5 (great benefit).
# Fictional and simplified: real analysis argues about every number.
effects = {
    "A: webcam attention scores": {"teachers": 3, "most students": -2, "anxious students": -5, "parents": 1, "company": 4},
    "B: anonymous class summary": {"teachers": 2, "most students": 0,  "anxious students": 0,  "parents": 0, "company": 2},
    "C: no new feature":          {"teachers": 0, "most students": 0,  "anxious students": 0,  "parents": 0, "company": 0},
}
for option, scores in effects.items():
    total = sum(scores.values())
    worst_group = min(scores, key=scores.get)
    print(f"{option:28} total {total:+d}   worst off: {worst_group} ({scores[worst_group]:+d})")
```

Output:

```text
A: webcam attention scores   total +1   worst off: anxious students (-5)
B: anonymous class summary   total +4   worst off: most students (+0)
C: no new feature            total +0   worst off: teachers (+0)
```

`min(scores, key=scores.get)` finds the group with the lowest score (when several groups tie, it reports the first). On these scores, B has the highest total **and** leaves nobody worse off, so a consequentialist and a Rawlsian agree on B. Option A has a slightly positive total, but only because the benefits to teachers, parents and the company outweigh a severe harm to anxious students — a utilitarian sum might accept that trade-off, a fairness lens would not. The numbers are invented: someone else might score A's benefit to teachers as $+5$. That is the point of the exercise: it makes the disagreement visible and specific ("how much does a teacher really gain from a per-student score?") instead of vague.
:::
:::

How much weight to give to each kind of effect is itself a value judgement. The figure shows how the conclusion depends on it.

::: widget plot
f: 8 - 7*x; b; 0
x: 0, 2
y: -7, 9
sliders: b=4:0:8:1
labels: \text{A: webcam scores}; \text{B: class summary}; \text{C: nothing}
caption: The total score of each option when the harms to students are multiplied by a weight $x$ (horizontal axis) before being subtracted from the benefits. Option A brings benefits of $3 + 1 + 4 = 8$ and harms of $2 + 5 = 7$, so it scores $8 - 7x$; option B scores $b$, its total benefit, with no harms. With $b = 4$, A comes out ahead only when $x < \tfrac47$ — when a harm to a student counts for barely half as much as a benefit to anyone else. At $x = 1$ the totals match the program's. Drag $b$ down to $1$: how little benefit does B need for the choice to depend on the weighting? Where the lines cross is exactly where reasonable people's values decide the answer.
:::

### Duties, rights and fairness

Now look at option A through the other lenses. **Duties:** could we will that every app watches every student's face during learning? Does the feature treat students as ends in themselves, or merely as sources of data to reassure teachers and sell software? Is it **honest**, given that gaze is a poor measure of attention? **Rights:** students have a right to privacy, including at home, which constant camera monitoring intrudes on; the requirement to keep the camera on may also intrude on family members' privacy. **Fairness:** the system's errors fall unevenly, most heavily on disabled students and those it recognises poorly; the burden falls on students, the benefits on others. **Character:** would Mei be comfortable explaining the feature, in full, to a room of the students it scores?

Every lens points away from option A as specified, and towards something like B. That convergence is what lets Mei make a strong case to her manager — not "I don't like it" but "here is a version that gives teachers most of what they asked for without the harms, and here is why the original carries legal and reputational risks".

::: quiz
A ride-sharing app could cut average waiting times for all users by sending fewer drivers to a few poor neighbourhoods where journeys are short and less profitable. Which lens most directly objects to this, even if total waiting time falls?
- [ ] Utilitarianism, because it counts only total waiting time
- [x] Justice and fairness, because the burden falls on a group that is already disadvantaged
- [ ] None, because the total benefit is greater
- [ ] Duty-based ethics, because the app is breaking a promise to drivers
::: solution
A utilitarian sum might *favour* the change, since total waiting time falls. The fairness lens asks how burdens are **distributed**: here the cost is concentrated on residents of poorer areas, the people least able to choose alternatives, which a Rawlsian "worst-off first" principle rejects. Rights-based reasoning might add that people should not receive a worse public service because of where they live. Duties to drivers are not the main issue in this scenario.
:::
:::

## Case studies {#sec-cases}

The same tools apply across very different questions. Each case below is a pattern that recurs throughout computing.

### Design that manipulates

**Dark patterns** are interface designs that steer users into choices they would not otherwise make: a "Cancel subscription" link hidden behind six screens, a bright "Accept all" button next to a grey "Manage settings" link, a countdown timer that resets, or "No thanks, I don't like saving money" as the only way to decline. Closely related are designs that maximise **engagement** — infinite scrolling, autoplay, streaks, unpredictable rewards — which can keep people, especially young people, using an app longer than they want to ([[digital-citizenship/healthy-tech-habits]]).

::: example A streak feature {#ex-streak}
A fictional language-learning app wants to add a "streak": a counter of consecutive days on which the user has practised, which resets to zero if they miss a day, with notifications at 11 p.m. warning "Your 87-day streak is about to end!" Analyse it.
::: solution
**Consequences:** streaks genuinely help many people build a habit, and practising every day improves learning — a real benefit. But the late-night notifications can disturb sleep, and the fear of "losing" a long streak can turn a hobby into anxiety; for younger users and people prone to compulsive use, the harm may outweigh the benefit. **Duties:** the feature is honest (the streak is real), but it deliberately exploits a known bias — people hate losing what they have more than they value gaining the same thing — so the user is being treated partly as a means to the company's engagement figures. **Rights and fairness:** the harms fall most on the most vulnerable users. **Options:** keep streaks but allow "rest days" or a weekly goal instead of a daily one; no notifications after a set hour by default; let users turn streaks off; for users under 18, stricter defaults (the UK Children's code discourages "nudge techniques" that lead children to act against their interests). **Decision:** a streak designed around the user's goal (learning) rather than the company's (daily active users) keeps most of the benefit. The test for any engagement feature: does it help users do what *they* want, or what *we* want them to do?
:::
:::

### Autonomous systems and responsibility

A self-driving car's software must decide how to act in emergencies. Philosophers have long discussed the **trolley problem** — is it right to divert a runaway trolley so that it kills one person instead of five? — and it has been widely discussed for self-driving cars. Engineers point out that real emergencies are about braking earlier and avoiding the situation, not choosing victims. The deeper questions are about **responsibility** and **acceptable risk**: if a self-driving car causes a crash, who is to blame — the owner, the manufacturer, the programmer, the people who wrote the safety standards? How safe must an automated system be before it is allowed on the roads: as safe as an average human driver, or much safer? Should it be allowed if it reduces deaths overall but causes some deaths a human would have avoided?

These questions show a pattern that runs through computing: when a decision is moved from a person into a system, **responsibility** does not disappear, but it becomes spread across many people, and it is easy for each to say it was someone else's job. Good engineering practice — documentation, testing, clear ownership of each decision, logging what the system did — is partly an ethical tool for keeping responsibility traceable.

### Free expression and harm

Platforms that host user content must decide what to remove. Removing too little lets harassment, scams and dangerous misinformation spread; removing too much silences legitimate speech, satire and minority views. Moderation at the scale of billions of posts relies on automated filters, which make mistakes in both directions and may treat some languages and dialects worse than others. Different societies draw the line differently: the UK's **Online Safety Act 2023** places duties on platforms to deal with illegal content and to protect children; Chinese law requires platforms to manage information and remove illegal content, with platforms held responsible for the content they host. Ethical analysis cannot settle where the line should be once and for all, but it can make clear what is being traded off against what, and insist on **transparency** (publishing the rules), **consistency** (applying them equally) and **appeal** (letting users challenge a removal).

### Accessibility

About one person in six worldwide lives with a significant disability, according to the World Health Organization. Software that cannot be used with a screen reader, that relies on colour alone, that has no captions, or that times out before a user with a motor impairment can finish is excluding people — usually not deliberately, but because nobody thought about them. The **Web Content Accessibility Guidelines** (WCAG) set out how to make web content usable by people with a wide range of disabilities, and many laws require it (in the UK the Equality Act 2010 requires service providers to make **reasonable adjustments**, and public-sector websites must meet accessibility regulations). Accessibility is a clear case where duty (equal treatment), rights (equal access to services) and consequences (features such as captions and good contrast help everyone) all point the same way.

::: warning Listing is not analysing
The most common weakness in answers to ethics questions — in exams and in real meetings — is a list: "Benefits: faster, cheaper, convenient. Drawbacks: privacy, jobs, hacking." A list shows you can recall points; it does not show judgement. A strong answer **connects** each point to a specific stakeholder and to evidence ("students who are anxious would be scored lower because…"), **weighs** them ("this harm is more serious than that benefit because it falls on children and cannot easily be undone"), considers at least one **modified option**, and reaches a **justified conclusion** while acknowledging the best argument against it. Two well-developed points beat six bullet points.
:::

## Codes of conduct for computing professionals {#sec-codes}

Doctors, lawyers and engineers have long had professional codes of ethics. Computing professionals now do too. The two you are most likely to meet are those of the **BCS, The Chartered Institute for IT** in the UK and the **Association for Computing Machinery** (ACM), the largest international computing society, whose Code of Ethics and Professional Conduct was last revised in 2018. (In China, the China Computer Federation, CCF, is the main professional society for computing.)

The **BCS Code of Conduct** groups its rules under four headings:

1. **Public interest** — have due regard for public health, privacy, security and wellbeing and the environment; respect the rights of third parties; conduct professional activities without discrimination; promote equal access to the benefits of IT.
2. **Professional competence and integrity** — only do work within your competence; do not claim competence you lack; keep your knowledge up to date; accept and give honest criticism of work; avoid injuring others through false or malicious action; reject bribery.
3. **Duty to relevant authority** — carry out professional responsibilities with care and diligence for your employer or client, but without conflict with the public interest; avoid conflicts of interest; do not misrepresent or withhold information about the performance of products or systems.
4. **Duty to the profession** — uphold the reputation of the profession; act with integrity towards other members; encourage and support fellow members in their professional development.

The **ACM Code** opens with general ethical principles: contribute to society and human wellbeing, acknowledging that all people are stakeholders in computing; avoid harm; be honest and trustworthy; be fair and take action not to discriminate; respect the work required to produce new ideas and creative works; respect privacy; honour confidentiality. It then sets out professional responsibilities, such as striving for high quality, knowing and respecting the rules that apply, accepting and providing professional review, and designing and implementing systems that are robustly and usably secure.

Two features of these codes matter in practice. First, they place the **public interest above the employer**: a professional's duty to an employer stops where it would harm the public. Second, they make **honesty about systems** a duty: hiding a known flaw, or overstating what a system can do, is a breach.

::: example A deadline and a known bug {#ex-bug}
Sam, a developer at a fictional company, finds that the medication-reminder app his team is about to release sometimes fails to send reminders when a phone changes time zone. His manager says the release date was promised to a client and the bug "only affects travellers" — fix it in the next version. What do the codes suggest Sam should do?
::: solution
The app's purpose is health: a missed medication reminder can cause real harm. Under the **public interest** principle, health and safety come before the employer's commercial interests; under **duty to relevant authority**, Sam must not withhold information about the system's performance. So Sam should, first, put the problem **in writing** to his manager, describing the bug, how often it is likely to occur and who could be harmed, with a recommendation (delay the release, release with the time-zone feature disabled, or warn users clearly and fix quickly). Second, if the manager still insists, he should raise it through the company's internal routes (a more senior manager, a quality or safety team). Third, the client and users should be told about a known safety-relevant limitation, not left to discover it. Escalating outside the company, such as to a regulator, is a last resort for serious risks that the company will not address; in the UK the **Public Interest Disclosure Act 1998** protects workers who make such "whistleblowing" disclosures in the right way. The codes do not require Sam to refuse to work, but they do require him not to stay silent. Writing it down also protects him: if harm occurs, there is a record that he raised it.
:::
:::

::: quiz
Which action would breach the BCS principle of **professional competence and integrity**?
- [ ] Refusing to build a feature you believe is unsafe
- [x] Telling a client you are experienced in securing payment systems when you have never built one
- [ ] Asking a colleague to review your code
- [ ] Reporting a security flaw in your own company's product to your manager
::: solution
Claiming a level of competence you do not have breaks the rule that professionals should only undertake work within their competence and must not claim competence they lack. The other three are examples of good practice: refusing unsafe work and reporting flaws serve the public interest, and seeking review is encouraged by both the BCS and ACM codes.
:::
:::

## Writing a strong ethical argument {#sec-argument}

Put together, the tools in this chapter give a reliable shape for an extended answer — in an exam, an essay, a project evaluation or a meeting.

1. **State the question precisely** and the facts that matter, including what the technology cannot do.
2. **Identify the stakeholders**, especially those without a voice.
3. **Analyse through two or three lenses**, with specific evidence.
4. **Consider a modified option** that keeps the benefits while reducing harms.
5. **Reach a conclusion**, and answer the strongest objection to it.

::: example A short answer, improved {#ex-answer}
Question: "A council plans to install cameras with automatic number-plate recognition on every road into a town centre, to charge polluting vehicles. Discuss the ethical issues." Here is a weak answer: "Good points: less pollution, money for the council. Bad points: privacy, hacking, expensive, people might not like it." Rewrite it as a strong answer of about 150 words.
::: solution
A stronger answer:

"The main **stakeholders** are town residents (who breathe the air), drivers of older polluting vehicles (who pay), people with low incomes who cannot afford newer cars, and everyone whose journeys are recorded. On **consequences**, cleaner air reduces illnesses such as asthma, a large benefit spread across many people, especially children. But the charge falls hardest on poorer drivers, which a **fairness** lens questions; exemptions or support to replace vehicles would reduce this. On **rights**, recording every number plate creates a database of people's movements that could be misused or breached, so the council should collect only what charging needs, delete records of non-charged vehicles immediately, and forbid other uses. Overall the scheme is justifiable **if** these safeguards and support for low-income drivers are in place, because the health benefit is large and the privacy risk can be made small; without them, it risks being unfair to the people least able to adapt."

The improvement: stakeholders named, each point linked to a lens and to a specific group, a modified option proposed, and a conditional conclusion that weighs the main benefit against the main harm.
:::
:::

::: history
In 1950 the mathematician **Norbert Wiener**, founder of cybernetics, published *The Human Use of Human Beings*, warning that automatic machines would transform work and society and that their designers bore responsibility for the consequences — often regarded as the first book of computer ethics. Between 1985 and 1987 the **Therac-25**, a computer-controlled radiation therapy machine, gave massive overdoses to at least six patients, several of whom died; investigations, especially by Nancy Leveson and Clark Turner (published in 1993), traced the accidents to software errors, the removal of hardware safety interlocks that earlier models had, and a company culture that dismissed reports of problems. The case is still taught to every software engineer. In 1985 **James Moor** published "What is computer ethics?", introducing the idea of policy vacuums. The ACM adopted its Code of Ethics in 1992 and revised it in 2018. In 2018 the **Moral Machine** experiment published in *Nature* reported some 40 million decisions from people in 233 countries and territories about how self-driving cars should act in unavoidable crashes, finding both broad agreement and marked differences between cultures.
:::

## Where this leads

The rest of this course applies these tools: to the planet in [[computing-and-society/environmental-impact]], to jobs and inequality in [[computing-and-society/automation-and-work]], and to artificial intelligence in [[computing-and-society/ai-in-society]]. [[ai-and-machine-learning/ai-ethics-and-safety]] shows how to *measure* some ethical problems, such as bias, with code. When you evaluate a project in [[software-projects/evaluation]], include its effects on the people who will use it.

::: summary
- **Ethics** asks what we *ought* to do; law sets a minimum, and many questions in technology are legal but still ethically difficult ([[#def-ethics]]). Scale, invisibility, distance and speed make technology's choices especially consequential.
- Start every analysis with the **stakeholders** — direct and indirect, especially those with no say ([[#def-stakeholder]]) — and follow a structured method ([[#alg-ethics]]).
- Use several **lenses**: consequences (utilitarianism), duties (Kant), rights, and justice and fairness (Rawls), with virtue ethics as a check on character ([[#def-lenses]]). Agreement between lenses gives confidence; disagreement locates the real issue.
- Scoring options makes assumptions visible; the conclusion often depends on how harms and benefits are **weighted**, and a total can hide a group that is badly harmed ([[#ex-scores]]).
- Recurring cases: manipulative design and engagement, responsibility for autonomous systems, moderation of expression, and accessibility.
- Professional **codes of conduct** (BCS, ACM) put the **public interest** above the employer and make honesty about systems a duty; raise concerns in writing and escalate if needed.
- A strong argument connects points to stakeholders and evidence, weighs them, offers a modified option and reaches a justified conclusion.
:::

## Exercises

::: exercise {level=1}
List four stakeholders, including at least two indirect ones, for a smart doorbell with a camera that records the street outside a house and lets the owner share clips with a neighbourhood group.
::: solution
Direct: the **owner** (security, convenience); the **company** that makes the doorbell and stores the video. Indirect: **passers-by and neighbours** filmed without their knowledge; **delivery workers and visitors**; **people in clips shared with the group**, who may be wrongly suspected; the **police**, who may request footage; **children** walking to school. A good list notices that the people most affected by the recording are not the people who bought it.
:::
:::

::: exercise {level=1}
Match each statement to the lens it comes from (consequences, duties, rights, fairness): (a) "Whatever the benefits, it is wrong to lie to users about what the app collects." (b) "The system should be judged by whether it reduces road deaths overall." (c) "People are entitled to know when a decision about them was made by a computer." (d) "The new fees hit students from poorer families hardest."
::: solution
(a) **Duties** — honesty as a rule that holds regardless of outcome. (b) **Consequences** — judging by overall results. (c) **Rights** — an entitlement that individuals hold. (d) **Fairness/justice** — about how burdens are distributed.
:::
:::

::: exercise {level=1}
Give two examples of dark patterns, and for each explain who benefits and who is harmed.
::: solution
Any two well-explained examples, such as: (1) **Hard-to-cancel subscriptions** — signing up takes one click, cancelling takes many screens or a phone call. The company benefits from payments the user meant to stop; the user loses money and time. (2) **Confirm-shaming** — the decline option is worded to make the user feel foolish ("No, I prefer to pay full price"). The company gains sign-ups; the user is pressured into a choice made from embarrassment rather than preference. Others: pre-ticked boxes, hidden costs added at the last step, "only 1 left!" false scarcity, cookie banners with a prominent "Accept all" and a hidden "Reject".
:::
:::

::: exercise {level=2 check="-640"}
The scores in [[#ex-scores]] count each stakeholder **group** once. Suppose instead each score is the effect on **one person**, and the school system has $40$ teachers, $900$ students not affected by anxiety, $100$ anxious students, $1500$ parents and $10$ people at the company. Compute option A's total by multiplying each score by the number of people in the group. (Enter the total for option A.)
::: solution
```python
people = {"teachers": 40, "most students": 900, "anxious students": 100, "parents": 1500, "company": 10}
effects = {
    "A": {"teachers": 3, "most students": -2, "anxious students": -5, "parents": 1, "company": 4},
    "B": {"teachers": 2, "most students": 0,  "anxious students": 0,  "parents": 0, "company": 2},
}
for option, scores in effects.items():
    total = sum(scores[g] * people[g] for g in people)
    print(option, total)
```

Output:

```text
A -640
B 100
```

For A: $3 \times 40 - 2 \times 900 - 5 \times 100 + 1 \times 1500 + 4 \times 10 = 120 - 1800 - 500 + 1500 + 40 = -640$. Counting people rather than groups makes A clearly negative, because students are the largest group and bear the harm — yet the $1500$ parents' small benefit nearly cancels the anxious students' large harm, which shows how a sum can let many small gains outweigh a few large losses. Whether to count groups or people, and how to compare a small gain for many with a large loss for a few, are exactly the choices utilitarian reasoning must defend.
:::
:::

::: exercise {level=2}
Using the BCS Code of Conduct, explain what a developer should do if their manager asks them to make an app's privacy settings default to "share everything with partners", while making the setting hard to find.
::: solution
The request conflicts with the **public interest** principle (regard for privacy; respecting the rights of third parties) and with honesty about systems. It is probably also unlawful in the UK and EU, where data protection by design and by default requires protective default settings, and a hidden setting undermines valid consent. The developer should explain the concerns to the manager, preferably in writing, pointing out the legal and reputational risks and proposing an alternative: privacy-protective defaults with a clear, honest option to share. If the manager insists, they should raise it through other internal routes (for example the company's data protection officer). The duty to the employer does not extend to acting against the public interest.
:::
:::

::: exercise {level=2}
The figure in [[#sec-lenses]] shows the scores $8 - 7x$ for option A and $b$ for option B. Find, in terms of $b$, the weight $x$ at which the two options are equally good. For which $b$ does option A win even when $x = 1$ (harms and benefits weighted equally)?
::: solution
Equal when $8 - 7x = b$, that is $x = \tfrac{8 - b}{7}$. Option A wins when $8 - 7x > b$, i.e. $x < \tfrac{8-b}{7}$. At $x = 1$, A scores $8 - 7 = 1$, so A wins only if $b < 1$, that is $b = 0$ among the slider's whole-number values. In words: unless the less intrusive option B gives almost no benefit, A wins only if harms to students are discounted. This is the kind of conclusion a numerical model is good for — not the answer, but where the answer turns.
:::
:::

::: exercise {level=3}
A school considers software that monitors everything students type on school devices and alerts staff to words linked to self-harm, bullying or extremism. Write a structured analysis using [[#alg-ethics]], with a recommendation.
::: solution
A model answer covers: **Facts** — keyword and pattern matching produce many false alarms (a history essay on extremism, a novel about grief) and miss concerns expressed in other words; the software sees everything typed, including private messages. **People** — students (the intended beneficiaries and also the people monitored), vulnerable students who might be helped, staff who must respond to alerts, parents, the supplier. **Law** — monitoring is processing of children's personal data, some of it special category (health); a DPIA is needed; schools in England also have statutory safeguarding duties, including duties to have appropriate filtering and monitoring, which support *some* monitoring. **Lenses** — consequences: possibly life-saving early help, against chilling effects (students stop writing honestly, or stop using school devices for anything personal) and the harm of false accusations; rights: privacy, especially in private messages; fairness: false alarms may fall on particular groups (for example students writing about their religion or culture); duties: honesty requires that students are told. **Options** — full monitoring; monitoring of school accounts with transparency to students, human review of alerts before any action, narrow categories, short retention; education and pastoral support without monitoring. **Recommendation** — for example: transparent, limited monitoring with trained human review and clear rules about what happens to alerts, combined with pastoral support, because the safeguarding benefit can be real but only if the harms of secret, over-broad monitoring are avoided; acknowledge the strongest objection (that any monitoring chills students' expression) and answer it (transparency and narrow scope reduce the effect). Credit any well-argued conclusion.
:::
:::

::: exercise {level=3}
"Engineers just build tools. How people use them is not the engineers' responsibility." Discuss this claim with reference to at least one professional code and one example from this chapter.
::: solution
Arguments **for** the claim: many technologies are dual-use (encryption protects both dissidents and criminals); engineers cannot foresee every use; users and governments make the final choices and should be held responsible for them; making engineers responsible for every misuse could stop useful work. Arguments **against**: the **ACM Code** begins by asking computing professionals to contribute to human wellbeing and avoid harm, recognising that all people are stakeholders; the **BCS Code** puts the public interest first. Design choices shape use: an attention-scoring feature ([[#ex-stakeholders]]) or a streak with late-night alerts ([[#ex-streak]]) produce predictable effects that follow from the design, not from unforeseeable misuse. The **Therac-25** accidents show engineers' choices directly causing harm. A balanced conclusion distinguishes *foreseeable* effects of a design, for which engineers share responsibility, from *unforeseeable* misuse by others, for which responsibility lies mainly with the user — while noting that engineers should actively look for foreseeable misuse (for example by testing how a system could be abused) rather than waiting to be surprised.
:::
:::

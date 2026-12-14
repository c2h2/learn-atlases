In the summer of 2020, with exams in England cancelled because of the COVID-19 pandemic, A level students received grades worked out by an algorithm. Teachers had submitted a predicted grade for each student and a ranking of the students in each subject. The exams regulator, Ofqual, then used a statistical model that adjusted these so that each school's results matched the pattern of its results in previous years. About two in five teacher-assessed grades were lowered. A high-achieving student at a school with historically weak results could be downgraded simply because nobody at that school had achieved top grades before; schools with very small classes, more often independent schools, were more likely to keep their teachers' grades, because the model did not adjust results for very small groups. After days of protests by students, the government reversed the decision on 17 August 2020, and students received their teachers' grades instead. Scotland had made a similar reversal a few days earlier.

The model was not secret, not malicious and not even, in the usual sense, "AI": it was a statistical procedure designed by careful people trying to stop grades from inflating. Its problem was that it made decisions about **individuals** using patterns from **groups**, and people saw at once that this was unfair. This chapter is about such questions, which artificial intelligence makes more frequent and more urgent: **AI in decisions about people**, **bias and accountability**, **deepfakes and misinformation**, **surveillance**, the effects on **learning and creative work**, and how **laws** are beginning to regulate AI. It builds on all the earlier chapters of the course — law, data protection, ethics, environment and work — and on [[ai-and-machine-learning/ai-ethics-and-safety]], which shows how to measure bias with code. As before, laws are described in simplified form **as of 2026**; AI regulation is changing especially fast.

## AI in decisions about people {#sec-decisions}

::: definition Automated decision system {#def-ads}
An **automated decision system** is a computer system that makes, or substantially supports, decisions about people — who is offered a job interview, a loan, a school place, a benefit or a medical appointment; who is investigated, monitored or flagged as "high risk". It may follow fixed rules, use statistics, or use a model learned from data (AI). It is **solely automated** if no person meaningfully reviews each decision, and **advisory** if a person makes the final decision using the system's output.
:::

Such systems are attractive for real reasons. They are **fast** and **cheap**, so they can handle millions of cases. They are **consistent**: the same inputs always give the same output, unlike a tired or prejudiced human. They can find **patterns** people miss — for example, early signs of disease in scans. And human decision-makers are often far from fair: studies of hiring, lending and sentencing have repeatedly found human bias. A well-designed system can be **less** biased than the people it replaces, and its decisions can be audited in a way that human judgement cannot.

But automated decisions raise problems of their own:

- **Group patterns applied to individuals.** A model predicts from what was true of similar people in the past. An individual who differs from the pattern — the first student from a school to get an A*, the applicant with an unusual career — is judged by people who are not them.
- **Bias in data.** If past decisions were unfair, a model trained on them learns the unfairness; if some groups are under-represented, it works worse for them ([[ai-and-machine-learning/ai-ethics-and-safety]]).
- **Scale.** One flawed system repeats the same mistake for everyone, all at once.
- **Opacity.** People may not know a system was used, what it considered, or how to challenge it; complex models can be hard to explain even for their makers.
- **Automation bias.** People reviewing a system's output tend to accept it, so "advisory" systems can become solely automated in practice.

::: example Grading by group pattern {#ex-grading}
A toy version of the 2020 approach: a fictional school's results in a subject last year were $0$ A*, $1$ A, $3$ B, $4$ C and $2$ D. This year's ten students are ranked by their teachers, who also predict a grade for each. The model gives the students, in rank order, exactly last year's grades. Which students are lowered?
::: solution
```python
# Toy version of grading by "standardisation" (fictional school and students).
# Last year's results at this school, best grade first:
history = {"A*": 0, "A": 1, "B": 3, "C": 4, "D": 2}

# This year's students, ranked by their teachers (best first), with teacher-assessed grades
ranked = [("Zara", "A*"), ("Tom", "A"), ("Ivy", "A"), ("Raj", "B"), ("Leo", "B"),
          ("Mia", "B"), ("Sam", "C"), ("Ada", "C"), ("Ben", "C"), ("Eve", "D")]

grades = [g for g, count in history.items() for _ in range(count)]   # A, B, B, B, C, ...
for (name, teacher), model in zip(ranked, grades):
    flag = "   <- lowered" if model != teacher else ""
    print(f"{name:4} teacher {teacher:2}  model {model}{flag}")
```

Output:

```text
Zara teacher A*  model A   <- lowered
Tom  teacher A   model B   <- lowered
Ivy  teacher A   model B   <- lowered
Raj  teacher B   model B
Leo  teacher B   model C   <- lowered
Mia  teacher B   model C   <- lowered
Sam  teacher C   model C
Ada  teacher C   model C
Ben  teacher C   model D   <- lowered
Eve  teacher D   model D
```

The list comprehension expands the history into one grade per student: `['A', 'B', 'B', 'B', 'C', 'C', 'C', 'C', 'D', 'D']`, and `zip` pairs it with the ranking. Six of ten students are lowered. Zara cannot receive an A* whatever her ability, because nobody at her school got one last year; this year's cohort is assumed to be exactly as strong as last year's. The method treats each student as a position in a ranking, not as a person with their own evidence. It also hides an assumption about who checks: a student has no way to show that the model is wrong about *them*, because the model never looked at their work. The real model was more sophisticated — it used prior attainment and handled small groups differently — but this structural problem is the one students protested about.
:::
:::

### Accountability and the right to challenge

When a person makes a decision about you, you can usually ask them why, and appeal to someone else. Automated systems need the same.

::: definition Accountability, transparency and contestability {#def-accountability}
An automated decision system is **accountable** if identifiable people or organisations are responsible for its decisions and their consequences. It is **transparent** if the people affected are told that it is used and given meaningful information about how it reaches decisions. It is **contestable** if people can challenge a decision and have it reviewed by a human who has the authority, information and time to change it.
:::

Laws increasingly require these properties. The GDPR and UK GDPR give protections against significant decisions based solely on automated processing, including the right to obtain human intervention and to contest the decision; China's Personal Information Protection Law requires automated decision-making to be transparent and fair and lets people demand an explanation and refuse solely automated decisions that significantly affect them ([[computing-and-society/data-and-privacy#def-profiling]]). Anti-discrimination law applies to automated decisions exactly as to human ones: in the UK, the **Equality Act 2010** forbids discrimination on nine **protected characteristics** — age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex and sexual orientation — including **indirect** discrimination, where an apparently neutral rule disadvantages a protected group without good justification. A hiring algorithm that never sees applicants' sex can still discriminate indirectly, for example by penalising career gaps that are more common among women.

Whether you are building a system, using one at work, or on the receiving end of one, a set of questions brings out the issues.

::: algorithm Questions to ask about an automated decision {#alg-questions}
```text
1. Purpose   What is being decided, about whom, and what happens to them?
             Is automation needed, or would a simpler process do?
2. Data      What data does it use? Is it accurate, lawful and relevant?
             Who is missing from it? Could it encode past unfairness?
3. Testing   How accurate is it, overall AND for each group affected?
             Compared with what (the old process, human judgement)?
4. Openness  Are people told a system is used? Can a decision be explained
             in terms the person can understand and act on?
5. Humans    Who reviews decisions, with what authority and time?
             How does a person challenge a decision, and how quickly?
6. Owner     Who is accountable when it is wrong? Is it monitored
             after launch, and who can switch it off?
```
:::

::: example Screening job applications {#ex-hiring}
A fictional retail company plans to use an AI tool that scores online job applications and automatically rejects the lowest-scoring $60\%$. The tool was trained on the applications of people the company hired over the past ten years, labelled by whether they were rated good employees. Apply [[#alg-questions]].
::: solution
**Purpose:** decides who gets an interview — a significant decision about people's livelihoods. Automatic rejection with no human review is a **solely automated** significant decision, which in the UK and EU requires safeguards, and under the EU AI Act recruitment tools are classed as **high-risk** (below). **Data:** past hires reflect past managers' choices; if they favoured particular universities, ages or backgrounds, the tool learns to prefer them (historical bias). Ratings of "good employee" may themselves be biased. Groups that were rarely hired are rare in the data. **Testing:** the company should measure selection rates and error rates for groups defined by protected characteristics, as far as lawful data allows, and compare with its current process; overall accuracy is not enough. **Openness:** applicants should be told that automated screening is used and given an explanation they can act on ("we require a driving licence"), not "your score was low". **Humans:** a person should review rejections, or at least a sample and all borderline cases, with authority to override; applicants need a way to ask for review. **Owner:** a named manager is accountable; the tool is monitored for drift and for complaints. **Conclusion:** as designed, the plan is legally risky and likely to be unfair. A better design uses the tool to *prioritise* rather than reject, tests it for indirect discrimination before and after launch, removes features that act as proxies for protected characteristics, and keeps human review.
:::
:::

## Deepfakes and misinformation {#sec-deepfakes}

Generative AI ([[ai-and-machine-learning/language-models]]) can produce text, images, audio and video that are hard to tell from real ones.

::: definition Synthetic media, deepfakes and misinformation {#def-deepfake}
**Synthetic media** is content generated or substantially altered by AI. A **deepfake** is synthetic media that realistically depicts a real person saying or doing something they did not say or do. **Misinformation** is false or misleading information spread without intent to deceive; **disinformation** is false information spread deliberately to deceive.
:::

Fake images, forged documents and propaganda are as old as printing. What AI changes is the **cost** (convincing fakes take seconds, not skilled hours), the **scale** (thousands of variants, personalised for different audiences), and the **media** (realistic voice and video, which people have tended to trust as evidence). The harms include fraud — a cloned voice of a relative or a company director asking urgently for money — harassment and abuse, especially sexual deepfakes of real people, damage to reputations, and attempts to mislead voters. There is also a quieter harm: once everyone knows that fakes are possible, people can dismiss **genuine** evidence as fake. Researchers have called this the **liar's dividend**.

Responses come at several levels:

- **Technical**: some generators add **watermarks** to their output; **content provenance** standards (such as the C2PA standard, begun in 2021) attach signed records of how a file was captured and edited; platforms use detectors. None is perfect: watermarks can sometimes be removed, detectors make mistakes, and most content carries no provenance at all.
- **Legal**: China's rules on **deep synthesis** (in force since January 2023) require providers to label synthetic content that could mislead the public and forbid using it to spread false news; its **measures on labelling AI-generated content**, in force since 1 September 2025, require visible labels and labels embedded in files' metadata. The EU AI Act requires deepfakes to be disclosed as artificially generated and AI-generated content to be marked in a machine-readable way, with these transparency rules applying from 2026. In England and Wales, sharing — or threatening to share — intimate images of a person without consent, **including deepfakes**, has been a criminal offence since early 2024.
- **Human**: the habits from [[digital-citizenship/spotting-scams]] and [[how-the-internet-works/judging-websites]] matter more than ever.

::: example Checking a viral clip {#ex-clip}
A video spreads quickly on social media showing a well-known (fictional) local politician apparently admitting to taking bribes. It has no source, and it makes many viewers angry. Describe how to check it before sharing.
::: solution
1. **Pause**: content designed to provoke a strong emotion is the kind most worth checking; there is no need to share it now. 2. **Source**: who posted it first? Is it from a known news organisation or an account created last week? Search for the original upload. 3. **Read laterally**: open new tabs and search for the story in several independent, reliable news outlets. A real admission of this kind would be widely reported; if only anonymous accounts carry it, be very doubtful. 4. **Look for provenance and labels**: is the clip labelled as AI-generated, or does it carry content credentials? Absence of a label proves nothing either way. 5. **Check details**: mismatched lip movements, odd lighting, an unnatural voice rhythm and a strange background can be clues, but modern fakes may show none, so do not rely on spotting errors. 6. **Check responses**: has the politician or a fact-checking organisation responded? 7. **Decide**: if it cannot be verified, do not share it, and consider reporting it to the platform. The same steps protect against the opposite mistake — dismissing a genuine recording as "probably a deepfake" because you dislike what it shows.
:::
:::

::: warning "I can always tell when something is fake"
Most people overestimate their ability to spot synthetic media. Studies have repeatedly found that people perform close to chance at telling high-quality AI-generated faces and voices from real ones, and confidence is a poor guide. Do not rely on looking for glitches. Rely on **checking the source and finding independent confirmation**, and for any urgent request for money or secrets, **verify through a separate channel** — call the person back on a number you already have, or agree a family code word in advance.
:::

## Surveillance {#sec-surveillance}

AI makes it possible to watch, recognise and analyse people at a scale no human workforce could manage: recognising faces in crowds from live camera feeds, reading number plates, tracking people across cameras by their clothes or the way they walk, analysing social media posts, monitoring workers' keystrokes and students' screens. Some uses protect people — finding a missing child, detecting fraud, securing a building. But **mass surveillance** also chills free expression and protest, can be used to target minorities, journalists and opponents, and turns errors into injustice when the wrong person is stopped.

Face recognition shows how base rates turn a good-sounding accuracy into a poor real-world result.

::: widget bayes
mode: test
prevalence: 0.0001
sensitivity: 0.9
specificity: 0.999
caption: A face-recognition system scans a crowd for people on a watchlist. Prevalence: $1$ in $10\,000$ faces really is on the list. The system flags $90\%$ of listed people and wrongly flags only $0.1\%$ of everyone else (specificity $99.9\%$). Read the natural frequencies: only about $8\%$ of the people flagged are actually on the watchlist — more than ten false alarms for every correct match. Raise the prevalence to $0.01$, as if the system were used to check a small group of suspects: now most alerts are correct. The same system is reliable in one use and misleading in another.
:::

::: example False alerts in a crowd {#ex-crowd}
Verify the figure's result for a crowd of $100\,000$ people of whom $10$ are on the watchlist.
::: solution
```python
crowd = 100_000            # faces scanned
on_watchlist = 10          # of whom this many are really on the watchlist
sensitivity = 0.9          # chance a watchlisted face is flagged
false_alarm_rate = 0.001   # chance any other face is wrongly flagged

true_alerts = on_watchlist * sensitivity
false_alerts = (crowd - on_watchlist) * false_alarm_rate
print("true alerts: ", round(true_alerts, 1))
print("false alerts:", round(false_alerts, 1))
print(f"share of alerts that are correct: {true_alerts / (true_alerts + false_alerts):.1%}")
```

Output:

```text
true alerts:  9.0
false alerts: 100.0
share of alerts that are correct: 8.3%
```

Of the $99\,990$ people not on the list, $0.1\%$ — about $100$ — are wrongly flagged, against $9$ correct alerts: $\tfrac{9}{109} \approx 8.3\%$. "$99.9\%$ accurate" sounds excellent, but when almost everyone scanned is innocent, false alarms swamp true ones. Every false alert is a real person who may be stopped and questioned; if the system's error rate is higher for some groups, as has been found for some systems, those groups bear more of the stops. This is why a human must check every alert, why the rules must say what an alert allows police to do, and why the **purpose** and **scale** of a deployment matter as much as the accuracy figure.
:::
:::

Laws on surveillance differ sharply between countries. In the UK, the Court of Appeal ruled in 2020, in a case brought by a member of the public against South Wales Police, that the force's use of live facial recognition had been unlawful, because the rules on where it could be used and who could be put on watchlists left too much discretion to individual officers, its data protection impact assessment was deficient, and it had not done enough to check the software for bias; police forces have since continued to use the technology under revised policies. The **EU AI Act** prohibits the use of real-time remote biometric identification in publicly accessible spaces for law enforcement, apart from narrow exceptions such as searching for victims of serious crimes or preventing an imminent terrorist threat, which require authorisation. In China, the Supreme People's Court issued rules in 2021 treating the use of facial recognition by businesses and property managers without individuals' consent as an infringement of personal rights, and requiring that residents who do not agree to it be offered other ways to enter their housing communities. Government surveillance is governed by different laws in each country — in the UK, for example, the **Investigatory Powers Act 2016** — and the right balance between security and privacy is one of the most contested questions in technology policy.

::: quiz
A police force says its face-recognition system is "$99.9\%$ accurate". Which further fact matters most for judging how many of its alerts will be correct when it scans a busy shopping street?
- [ ] The speed of the cameras
- [x] What fraction of the people scanned are actually on the watchlist
- [ ] Which company made the software
- [ ] Whether the images are stored in colour
::: solution
The proportion of correct alerts depends heavily on the **base rate** (prevalence): when almost everyone scanned is not on the list, even a small false-alarm rate produces many more false alerts than true ones ([[#ex-crowd]]). Error rates for different groups and what happens after an alert matter too. Camera speed, supplier and colour affect performance indirectly at most.
:::
:::

## Learning and creative work {#sec-learning}

### AI and learning

AI tools can explain a topic in different ways, generate practice questions, give feedback on a draft, translate, and help students with disabilities — for example by reading text aloud or turning speech into text. Used well, they can be patient tutors available at any hour. Used badly, they replace the thinking that learning requires: a student who asks a chatbot to write an essay learns about as much as one who copies a friend's. They also make mistakes — inventing facts, references and quotations with complete confidence — and they may reflect biases in their training data.

Schools and exam boards have responded with rules. In the UK, the Joint Council for Qualifications, which coordinates the main exam boards, has published guidance since 2023 stating that work submitted for assessment must be the student's own, that any use of AI must be acknowledged, and that misuse of AI in assessed coursework is **malpractice**, which can lead to losing marks or qualifications. Most schools now have a policy saying when AI may be used — perhaps for brainstorming or revision but not for writing assessed work — and how to acknowledge it. Follow your school's rules, say when you have used AI, check its claims against reliable sources, and never paste personal information into it ([[ai-basics/using-ai-wisely]]).

### AI and creative work

Generative AI raises two copyright questions that courts and lawmakers are still answering ([[computing-and-society/computing-law#sec-change]]).

**Training data.** Large models are trained on vast collections of text, images, music and code, much of it protected by copyright and copied without the creators' permission. AI developers argue that learning patterns from works is like a person learning from reading, and that the copies are temporary and transformative; many authors, artists, musicians and news organisations argue that their work is being used without payment to build products that compete with them. Lawsuits have been brought in several countries. The EU allows **text and data mining** of lawfully accessible works unless the rights holder has opted out, and the AI Act requires providers of general-purpose AI models to respect such opt-outs and to publish a summary of their training content. The UK consulted in 2024–25 on how its law should treat AI training; as of 2026 the question remains contested.

**Outputs.** Can AI-generated work be protected by copyright, and who owns it? In the United States, the Copyright Office and the courts have held that copyright requires a **human author**, so purely machine-generated material is not protected, though a person's creative selection and arrangement of it can be. UK law, unusually, has since 1988 had a rule for "computer-generated" works with no human author: the author is taken to be the person who made the arrangements necessary for the work's creation, and protection lasts 50 years. In China, the Beijing Internet Court decided in 2023 that an AI-generated image could be protected by copyright because the person who made it had exercised enough intellectual effort and personal choice in writing prompts and adjusting settings — while other courts and countries have taken narrower views.

Beyond copyright, creative workers worry about income, as AI produces cheap illustrations, stock music, voice-overs and translations, and about **consent**, as AI imitates particular artists' styles or clones actors' and singers' voices. Others use AI as a new creative tool, as photography and digital editing once were. As in [[computing-and-society/automation-and-work]], the effect depends on which tasks are automated and who captures the gains.

## Regulating AI {#sec-regulation}

Governments have taken different approaches to regulating AI. As of 2026 the main models are these.

| | European Union | China | United Kingdom |
|---|---|---|---|
| approach | one broad law, the **AI Act**, classifying AI uses by **risk** | a series of **targeted rules** for specific technologies, plus general laws on data and cybersecurity | **principles** applied by existing regulators (data protection, competition, financial, medical and others), with no single AI law |
| key instruments | AI Act (in force 1 August 2024, applying in stages from 2025) | rules on algorithmic recommendation (2022), deep synthesis (2023), generative AI services (2023), labelling of AI-generated content (2025); filing of algorithms with the regulator | 2023 white paper setting five principles; AI Security Institute (founded in 2023 as the AI Safety Institute) testing advanced models |
| examples of requirements | bans on some uses; strict requirements for high-risk uses; transparency for chatbots and deepfakes; duties for providers of general-purpose models | lawful training data, respect for intellectual property, labelling of generated content, security assessments, users able to switch off personalised recommendations | safety, transparency and explainability, fairness, accountability, contestability and redress, applied sector by sector |

::: definition Risk-based regulation (EU AI Act) {#def-risk}
The **EU AI Act** sorts AI uses into levels of risk. **Unacceptable-risk** practices are **prohibited**, including social scoring of people, manipulation that exploits vulnerabilities such as age or disability, untargeted scraping of facial images to build recognition databases, emotion recognition in workplaces and schools (with medical and safety exceptions), and, with narrow exceptions, real-time remote biometric identification in public places for law enforcement. **High-risk** uses — including AI in education (admissions, exam assessment), employment (recruitment, promotion), access to essential services (credit scoring, public benefits), law enforcement, migration, justice and critical infrastructure — must meet requirements for risk management, data quality, documentation, human oversight, accuracy and security. **Limited-risk** uses carry **transparency** duties: people must be told they are interacting with an AI system, and deepfakes must be disclosed. Other uses, such as spam filters and AI in video games, carry no new obligations. The rules apply in stages: the prohibitions from February 2025, duties for general-purpose AI models from August 2025, and transparency duties from August 2026. The high-risk requirements were due in August 2026 too, but an amending regulation adopted in July 2026 put them off to December 2027, and to August 2028 for AI built into products already covered by EU product-safety law.
:::

Each approach has defenders and critics. A broad law gives clear, uniform rules but can be slow to adapt and costly for small companies; targeted rules respond quickly to particular technologies but can leave gaps and multiply; a principles-based approach is flexible but may leave people with weaker protection and businesses with uncertainty. Internationally, governments have begun to cooperate on the most advanced systems: at the AI Safety Summit at Bletchley Park in November 2023, 28 countries including the UK, the United States and China, together with the EU, signed a declaration recognising the risks of frontier AI and the need to work together on them.

::: quiz
Under the EU AI Act, which of these uses is classified as **high-risk** rather than prohibited or minimal-risk?
- [ ] A spam filter for email
- [ ] A government scheme that scores citizens' general trustworthiness from their social behaviour
- [x] Software that ranks job applicants for interview
- [ ] An AI opponent in a chess app
::: solution
Recruitment and selection tools are listed as **high-risk**: they are allowed but must meet requirements on data, documentation, human oversight and accuracy. General **social scoring** is **prohibited**. Spam filters and game opponents are **minimal-risk** and carry no new obligations.
:::
:::

::: example Which rules apply? {#ex-rules}
A fictional company plans to launch, in both the EU and China, a chatbot that helps students revise and can also generate realistic images of historical figures "speaking" to the student. Identify the main regulatory requirements in each place.
::: solution
**EU:** A revision chatbot used informally by students is probably not "high-risk" (that category covers AI used to determine admissions or to evaluate learning outcomes for assessment), but **transparency** duties apply: users must be told they are interacting with AI, and the generated images of real (historical) people that could appear authentic must be disclosed as artificially generated. If the company builds on a general-purpose model, the model's provider has its own obligations. Because users include children, the **GDPR** applies with full force: a lawful basis, data minimisation, protective defaults, and parental consent below the national age if relying on consent. **China:** the **generative AI** measures apply to a service offered to the public: lawful training data, respect for intellectual property and others' rights, measures to prevent minors' over-reliance, complaint mechanisms, and labelling of generated content; the **deep synthesis** rules and the **labelling** measures require visible labels on the generated images and embedded metadata; services with the capacity to influence public opinion require a security assessment and filing of their algorithms; and the **PIPL** treats personal information of children under 14 as sensitive, requiring guardian consent. **Both:** the company should assess risks before launch, prevent the chatbot from generating harmful or false claims about real people, and give users a way to report problems.
:::
:::

::: history
The term **deepfake** appeared in 2017, from the name of an online account that posted face-swapped videos made with deep learning. In 2020 two events in the UK showed public resistance to automated decisions: in August the Court of Appeal ruled South Wales Police's use of live facial recognition unlawful, and days later the government abandoned the algorithm used to award A level grades after student protests. In 2021 media and technology organisations founded the C2PA to develop a standard for recording the provenance of digital content. China's rules on algorithmic recommendation took effect in March 2022, on deep synthesis in January 2023 and on generative AI services in August 2023. Generative AI chatbots reached more than a hundred million users within months of becoming widely available at the end of 2022. In November 2023 the AI Safety Summit at Bletchley Park produced the first international declaration on the risks of frontier AI, and on 1 August 2024 the EU AI Act entered into force.
:::

## Where this leads

The technical side of these questions — how models learn, how to measure bias, why models can be gamed — is in [[ai-and-machine-learning]], especially [[ai-and-machine-learning/ai-ethics-and-safety]]. The [Large Language Models Atlas](/a/llm/) treats AI and society at university level. [[computing-and-society/careers-in-computing]] looks at the people who build, audit and regulate these systems — work that needs both technical skill and the judgement this course has practised.

::: summary
- **Automated decision systems** can be fast, consistent and less biased than people, but they apply group patterns to individuals, can learn past unfairness, operate at scale, are often opaque and invite **automation bias** ([[#def-ads]], [[#ex-grading]]).
- They must be **accountable**, **transparent** and **contestable** ([[#def-accountability]]); data protection law, equality law (including **indirect discrimination**) and AI rules require this. Use [[#alg-questions]] to examine any system.
- **Deepfakes** make fakes cheap, scalable and realistic, and let genuine evidence be dismissed (the liar's dividend). Defences: provenance, watermarks, labelling laws (China 2023 and 2025, EU AI Act) and, above all, checking sources and verifying through another channel ([[#def-deepfake]]).
- **Surveillance** by face recognition is limited by base rates: a "$99.9\%$ accurate" system scanning crowds produces mostly false alerts ([[#ex-crowd]]). Laws differ widely (UK court ruling 2020, EU prohibitions, Chinese consent rules).
- AI can support **learning** but cannot replace the thinking it requires; follow school and exam rules (UK: JCQ guidance) and acknowledge use. **Creative work** raises unresolved questions about training data and authorship of outputs.
- **Regulation**: the EU's risk-based AI Act ([[#def-risk]]), China's targeted rules, the UK's principles-based approach, and growing international cooperation.
:::

## Exercises

::: exercise {level=1}
Give two advantages and two disadvantages of using an automated system rather than human staff to decide which applicants for a student loan need extra checks.
::: solution
Advantages (any two): fast and cheap, so applications are processed quickly; consistent — the same rules for everyone, free of an individual officer's prejudice or tiredness; can be audited and tested for bias; can spot patterns of fraud people miss. Disadvantages (any two): may learn bias from past data or penalise unusual but genuine applicants; a single flaw affects every applicant; applicants may not understand or be able to challenge the decision; staff may accept its output uncritically (automation bias). A good answer adds that keeping human review of flagged cases reduces the disadvantages.
:::
:::

::: exercise {level=1}
Explain the difference between **misinformation** and **disinformation**, and give an example of how the same false claim can be both.
::: solution
**Misinformation** is false or misleading information shared without intent to deceive; **disinformation** is false information spread deliberately to deceive. Example: a fake video is created by someone who knows it is false and posts it to damage a politician (disinformation); thousands of people who believe it is real then share it with friends (misinformation). The content is the same; the intent of each sharer differs.
:::
:::

::: exercise {level=1}
Name the category under the EU AI Act — prohibited, high-risk, transparency duties only, or minimal risk — of: (a) a chatbot answering customers' questions on a shop's website; (b) an AI system that proctors online exams and flags suspected cheating; (c) a system that infers employees' emotions from webcam images at work to evaluate them; (d) a filter that removes spam from email.
::: solution
(a) **Transparency**: customers must be told they are talking to an AI. (b) **High-risk**: AI used in education to monitor and detect prohibited behaviour during tests is listed among high-risk uses. (c) **Prohibited**: emotion recognition in the workplace (except for medical or safety reasons). (d) **Minimal risk**.
:::
:::

::: exercise {level=2 check="3"}
In the model of [[#ex-grading]], suppose last year's results at the school had been $1$ A*, $1$ A, $3$ B, $3$ C and $2$ D, with the same ten students and teacher grades. How many students would now be **lowered**, and who? (Enter the number.)
::: solution
```python
history = {"A*": 1, "A": 1, "B": 3, "C": 3, "D": 2}
ranked = [("Zara", "A*"), ("Tom", "A"), ("Ivy", "A"), ("Raj", "B"), ("Leo", "B"),
          ("Mia", "B"), ("Sam", "C"), ("Ada", "C"), ("Ben", "C"), ("Eve", "D")]
grades = [g for g, count in history.items() for _ in range(count)]
lowered = [name for (name, teacher), model in zip(ranked, grades) if model != teacher]
print(grades)
print(lowered)
```

Output:

```text
['A*', 'A', 'B', 'B', 'B', 'C', 'C', 'C', 'D', 'D']
['Ivy', 'Mia', 'Ben']
```

**Three** students are lowered: Ivy (A to B), Mia (B to C) and Ben (C to D). The teachers predicted two As this year but the school had only one last year, so the second A in the ranking, Ivy, is pushed down, and the shift ripples down the list: each grade boundary moves one place. Each lowered student is the *lowest-ranked* student in their predicted grade, so a student's result depends on small differences in a ranking that teachers may have found very hard to decide. Zara now keeps her A* only because one student got an A* last year.
:::
:::

::: exercise {level=2}
Using [[#ex-crowd]], how many false alerts would there be if the system were used to check the faces of $200$ people at a border control point, of whom $20$ are on the watchlist? What fraction of alerts would be correct? Explain why the answer differs so much from the crowd example.
::: solution
True alerts: $20 \times 0.9 = 18$. False alerts: $(200 - 20) \times 0.001 = 0.18$. Correct fraction: $\tfrac{18}{18.18} \approx 99.0\%$. In the crowd, only $1$ in $10\,000$ people was on the list, so even rare false alarms among the huge innocent majority outnumbered the true matches; here $1$ in $10$ is on the list, so true matches dominate. The accuracy of the system is the same; the **base rate** has changed. Whether a system is reliable depends on how and where it is used.
:::
:::

::: exercise {level=2}
A student uses an AI chatbot to produce a history essay, changes a few words, and submits it as their own coursework for a qualification in England. Explain, with reference to rules and to learning, why this is a problem, and describe two ways AI could have been used acceptably (assuming the school's policy allows them).
::: solution
**Rules:** UK exam boards' guidance (through the Joint Council for Qualifications) requires assessed work to be the student's own and any AI use to be acknowledged; submitting AI-generated work as one's own is **malpractice**, which can lead to losing marks or the qualification. **Accuracy:** the chatbot may have invented facts or sources. **Learning:** the essay is meant to develop and show the student's ability to research, argue and write; outsourcing it means not developing those skills, which will be needed in exams without AI. **Acceptable uses** (if permitted and acknowledged): asking the chatbot to explain a difficult concept or quiz the student on key events during revision; asking for general feedback on the structure of a draft the student wrote themselves, then deciding which suggestions to act on; generating practice questions. In every case, check claims against reliable sources and follow the school's policy.
:::
:::

::: exercise {level=3}
A fictional city council wants to use a model to predict which families are likely to need help from children's social services, so that social workers can contact them early. The model would use data from schools, health services, housing and benefits. Write a structured analysis using [[#alg-questions]] and the lenses of [[computing-and-society/ethics-of-technology]], and give a recommendation.
::: solution
A model answer covers: **Purpose** — early help could prevent harm to children, a strong benefit; but being flagged could lead to intrusive contact, stigma or, wrongly, to suspicion of parents; the decision is significant. **Data** — combining data from several services raises data protection issues (purpose limitation: data given to a doctor or a school was not given for this; special category data such as health; children's data); it is likely to reflect who has *contact* with public services — poorer families use more of them — so the model may flag poverty rather than risk (measurement bias), and the base rate of serious need is low, so many flagged families will be false alarms ([[#ex-crowd]]). **Testing** — accuracy overall and by group (income, ethnicity, disability), compared with social workers' current judgement; evidence of benefit, not just accuracy. **Openness** — families should know the system exists; explanations should be possible. **Humans** — a social worker must make every decision, using the flag only as one input, with training about automation bias; families must be able to challenge records. **Owner** — a named director accountable; independent review; monitoring; a plan to stop if harms appear. **Lenses** — consequences: possible earlier help vs harms of false flags; rights: privacy and family life; fairness: burden on poorer families; duties: honesty with families. **Recommendation** — for example: do not deploy as a predictive flag on its current data; instead, use the data to improve the targeting of *universal*, non-stigmatising early-help services in areas of need, or pilot the model only as decision support with strict safeguards, independent evaluation and public consultation. Credit any well-argued conclusion that weighs the benefit to children against the harms to families wrongly flagged.
:::
:::

::: exercise {level=3}
Compare the EU's, China's and the UK's approaches to regulating AI. For one kind of AI system of your choice, explain how each approach would treat it, and argue which approach you think gives better protection to the people affected, with at least one counter-argument.
::: solution
A good answer describes the three approaches accurately — the EU's broad, risk-based **AI Act** ([[#def-risk]]); China's **targeted rules** for algorithmic recommendation, deep synthesis, generative AI and labelling, plus the PIPL and cybersecurity law, with algorithm filing; the UK's **principles-based** approach through existing regulators — and applies them to one system. Example, a CV-screening tool: under the **EU AI Act** it is high-risk, so its provider must manage risks, use good-quality data, document the system, ensure human oversight and meet accuracy requirements before it is sold, and the GDPR applies to the personal data; in **China** the PIPL's rules on automated decision-making apply (transparency, fairness, explanation, the right to refuse solely automated decisions), together with labour law; in the **UK** the UK GDPR's automated decision-making safeguards, the Equality Act 2010 (including indirect discrimination) and guidance from the Information Commissioner and the Equality and Human Rights Commission apply, without a single AI-specific law. An argument for the EU approach: clear duties *before* deployment, enforced on providers, so harms are prevented rather than remedied. Counter-argument: compliance costs may deter small companies and slow beneficial innovation, and a fixed list of high-risk uses may miss new ones that a flexible principles-based approach could catch. Credit any reasoned judgement that compares at least two approaches accurately.
:::
:::

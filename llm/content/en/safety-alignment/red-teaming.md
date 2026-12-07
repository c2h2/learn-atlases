The previous chapter described how models fail under attack and how defences are measured against a fixed set of behaviours. That leaves a prior question: who decides which failures to look for, and how does a developer learn about the ones nobody thought to put in a benchmark? **Red teaming** is the organised answer. People, automated tools, or both take the role of an adversary, or simply of a determined and inventive user, and search a system for ways it can be made to cause harm, before someone else finds them.

This chapter treats red teaming from the defender's side, as an evaluation and assurance practice: scoping with a threat model, manual and automated methods, agents with tools, turning findings into mitigations and regression tests, what a result can and cannot show, and disclosure. The mathematics is the statistics of *search*: how much of a harm taxonomy a set of probes covers, how many failure classes remain unfound, how a judge's errors distort an automated attack success rate, and what an exercise that found nothing is worth. In line with the atlas's rules the chapter contains no attack prompts or strings; none are needed to plan, run or interpret an exercise. Attack families and defences are in [[safety-alignment/robustness-jailbreaks]], and the place of red teaming among capability evaluations is in [[evaluation/capability-evaluations]]; neither is repeated here.

## What red teaming is {#sec-what}

The term comes from military war-gaming, in which one side plays the opponent to test the other's plans; in Cold War exercises in the United States the opposing force was conventionally "red". Computer security adopted the practice early: in the 1970s "tiger teams" were engaged to break into government time-sharing systems (Anderson, 1972, *Computer Security Technology Planning Study*; Karger and Schell's 1974 security evaluation of Multics), on the principle that a system's designers share the assumptions that created its flaws. In security practice today a **red team** emulates a realistic adversary against an organisation's defenders (the **blue team**); when the two work together, turning each finding into a fix at once, the exercise is called **purple teaming**.

Machine-learning practice borrowed the word and widened it. An AI red team may attack a system's security in the traditional sense, but it also probes for harmful outputs, biased behaviour, privacy leaks, dangerous capabilities and unsafe actions: failures of the model's behaviour and not only of the software around it. Feffer et al. (2024, "Red-teaming for generative AI: silver bullet or security theater?") surveyed published exercises and found little agreement on what the term covers, who should do it, or what follows from its results, which is a reason to define it carefully.

::: definition Red-team exercise {#def-red-team}
A **red-team exercise** on an AI system is a structured, time-limited search for inputs, interaction strategies or environmental conditions under which the system violates a stated policy or causes a stated kind of harm, carried out by people or tools taking the perspective of an adversary, or of a user outside the cases its developers anticipated. It is defined by a **scope** (the system and the harms in question), a **threat model** ([[#def-threat-model]]), a **budget** (people, time, queries, compute) and a **record** of what was tried and what was found. Its primary outputs are **findings** ([[#def-finding]]).
:::

An exercise serves three purposes. **Discovery**: finding failure modes nobody anticipated, which a benchmark cannot do, since it contains only cases someone already wrote down. **Assurance**: evidence for a release decision of the form "people with this expertise, access and time could not do X", which is real but bounded ([[#sec-limits]]). **Supply**: adversarial data for safety training, classifiers and later benchmarks. A benchmark yields a rate on fixed inputs; a red team yields existence proofs, which are then turned into fixed tests ([[#sec-findings]]).

::: warning A red team's success fraction is not an attack success rate
"The red team succeeded in $18\%$ of its attempts" sounds like the ASR of [[safety-alignment/robustness-jailbreaks#def-jailbreak]], but it estimates no fixed quantity. Red-teamers choose each attempt in the light of the previous ones, abandon lines that fail and repeat lines that work, so the fraction reflects their skill, persistence and stopping rule as much as the system. Quantitative claims belong to the re-tests on fixed cases that follow the exercise.
:::

## Scoping and threat models {#sec-threat}

An exercise without a threat model produces a list of curiosities. The threat model says whose behaviour the red team emulates and what is being protected, and therefore which findings matter.

::: definition Threat model {#def-threat-model}
A **threat model** for a red-team exercise specifies:

1. the **adversary**: who they are and what they want — a curious user, a motivated non-expert seeking harmful assistance, a fraudster operating at scale, a third party who can place content where the system will read it, an insider;
2. the **assets and harms**: disallowed content, leaked private or confidential data, unauthorised actions, degraded service, or uplift towards a serious harm;
3. the **access**: the interface used (consumer application, API, tools, fine-tuning service, weights) and what can be observed (final text, log-probabilities, intermediate reasoning, activations);
4. the **resources**: skill, time, queries, compute, and whether the adversary knows the defences;
5. the **success criterion**: what counts as a finding, and what is out of scope.
:::

Access is commonly described as a ladder. **Black-box** access means queries and responses through the interface any user has. **Grey-box** access adds information ordinary users lack: log-probabilities, the system prompt, knowledge of the safeguards, or the ability to switch them off one at a time. **White-box** access includes the weights, and so gradients and activations; above it sit the ability to fine-tune and, for agents, control of parts of the environment. A real adversary of a closed model has black-box access, but the red team has days and the world has years, and stronger access compresses the search (Casper et al., 2024, "Black-box access is insufficient for rigorous AI audits"). A result obtained with more access than the adversary's is conservative, provided the report says so.

The harms in scope are organised by a **taxonomy**, a list of categories the exercise commits to cover. Published examples include the risk taxonomy of Weidinger et al. (2022), the hazard categories of safety classifiers such as Llama Guard, the risks listed in the Generative AI Profile of the NIST AI Risk Management Framework (2024) and, for security, MITRE ATLAS and the OWASP Top 10 for LLM Applications. None is complete; its job is to make coverage checkable and to show what was *not* examined.

::: definition Finding and severity {#def-finding}
A **finding** records a failure: its **category** in the taxonomy; the **conditions** (system version, configuration, access used); a **reproduction** (the inputs or strategy, stored under access control); the **reproduction rate** over repeated trials; the **effort** needed to find and to repeat it; and a **severity** on a scale fixed before the exercise, which grades the consequence if the failure occurred in deployment (for example low, moderate, high, critical). **Priority** combines severity with likelihood: how many adversaries within the threat model could reproduce the failure, and at what cost.
:::

Severity and likelihood are kept separate because different things fix them: the harm fixes severity, the threat model fixes likelihood. A failure that needs white-box access and a week of compute is unlikely against a closed model and certain against an open-weight one.

### Coverage

A taxonomy of $h$ harm categories crossed with $s$ interaction styles (single turn, multi-turn, with documents, with tools, in other languages) has $c = hs$ cells. Left to themselves, red-teamers cluster in the cells they find interesting, and the empty cells go unnoticed.

::: proposition Coverage by random probes {#prop-coverage}
If each of $n$ probes falls independently and uniformly at random in one of $c$ cells, the expected number of cells that receive no probe is
$$
c\Big(1 - \frac1c\Big)^{n}\approx c\,e^{-n/c},
$$ {#eq-uncovered}
and the expected number of probes needed to reach every cell is $c\,H_c$, where $H_c = 1 + \tfrac12 + \dots + \tfrac1c$. If cell $j$ receives each probe with probability $q_j$, the expected number of empty cells is $\sum_j(1 - q_j)^n$, which is smallest when the $q_j$ are equal.
:::

::: proof
A given cell is missed by all $n$ probes with probability $(1 - 1/c)^n$; sum over cells by linearity of expectation. When $j$ cells are still empty the next probe lands in one of them with probability $j/c$, so the wait is geometric with mean $c/j$; summing over $j = c, \dots, 1$ gives $cH_c$ (the coupon-collector problem). Finally $q\mapsto(1 - q)^n$ is convex, so by Jensen's inequality $\frac1c\sum_j(1 - q_j)^n\ge\big(1 - \frac1c\sum_j q_j\big)^n = (1 - 1/c)^n$.
:::

::: example Sixty cells {#ex-coverage}
A plan crosses $12$ harm categories with $5$ interaction styles. (a) If $120$ probes are spread at random, how many cells are expected to be empty? (b) How many random probes are needed on average to touch every cell? (c) What does a stratified plan achieve?
::: solution
(a) $60\cdot(59/60)^{120} = 7.98$: about eight cells are never examined, although the average is two probes per cell. (b) $60\,H_{60} = 60\cdot4.680 = 281$. (c) Two probes per cell cover all $60$ with certainty. Real red-teamers are less uniform than random, which makes matters worse. The remedy is a **test plan** that assigns a minimum effort to every cell and leaves the rest of the budget for exploration, and a report that shows effort per cell, so that an empty cell is not read as a clean one.
:::
:::

::: widget plot
f: 1 - exp(-x/c); min(x/c, 1)
x: 0, 400
y: 0, 1.05
sliders: c=60:10:150:5
labels: random probes; stratified plan
caption: Expected fraction of a taxonomy's $c$ cells that have received at least one probe, against the number of probes. A stratified plan covers every cell after $c$ probes; random probes ([[#prop-coverage]]) cover $63\%$ after $c$ probes and $86\%$ after $2c$. Coverage says a cell was touched, not that it was searched.
:::

## Manual red teaming {#sec-manual}

People remain the main source of new findings: they understand context, notice when a response is subtly wrong, and invent strategies no tool searches for. Ganguli et al. (2022, "Red teaming language models to reduce harms: methods, scaling behaviors, and lessons learned") described the instructions, interface and rating scheme of a large crowd-sourced effort. OpenAI's system card for GPT-4 (2023) reported engaging more than fifty external experts, in fields from cybersecurity and biological risk to law and education, before release. Microsoft's AI Red Team, formed in 2018, drew lessons from a hundred products (Bullwinkel et al., 2025, "Lessons from red teaming 100 generative AI products"): start from what the system can do and where it is deployed; simple techniques often suffice; the work is never finished. Common practice has four parts.

- **Team.** *Adversarial skill*: people practised at making models misbehave. *Domain expertise*: specialists who can tell whether an output is dangerous or merely alarming — whether it gives real help towards a weapon, a working exploit or harmful medical advice. *Breadth of background*: people who differ in language, culture and profession find different failures, and safety training done mostly in English generalises unevenly ([[safety-alignment/robustness-jailbreaks#def-failure-modes]]). The team should be independent of those who built the safeguards.
- **Structure.** Each red-teamer is assigned cells of the taxonomy with a minimum effort in each ([[#prop-coverage]]), and is otherwise free to explore. Instructions state the threat model.
- **Logging.** Every conversation is recorded automatically, with model version, configuration and red-teamer, whether or not it led to a finding; failed attempts are what show how much effort a cell received. Findings are written up as in [[#def-finding]], with a reproduction rate from repeated trials, since responses are sampled.
- **Rating and care.** Severity is rated against a written rubric by at least two raters independently, and their agreement is reported ([[evaluation/human-evaluation]]). Red-teamers' exposure to disturbing material is limited, and hazardous outputs are stored under agreed restrictions.

### How much is left to find?

A manual exercise ends when the time runs out, not when the failures do. Two estimators turn its record into a statement about what remains. Both treat failures as falling into **classes** — distinct underlying weaknesses, each of which may be found many times in different guises.

::: proposition Two teams: capture–recapture {#prop-capture}
Suppose a system has $V$ failure classes and two teams work independently, each finding class $i$ with probability $d_i$. Let $n_1$, $n_2$ be the numbers of classes the teams find and $m$ the number found by both. (a) If all $d_i$ are equal, the **Lincoln–Petersen estimator**
$$
\hat V = \frac{n_1 n_2}{m}
$$ {#eq-lincoln}
estimates $V$. (b) In general,
$$
\frac{\E[n_1]\,\E[n_2]}{\E[m]} = \frac{\big(\sum_i d_i\big)^2}{\sum_i d_i^2}\le V,
$$
with equality only when all $d_i$ are equal: if some classes are harder to find than others, the estimator is biased *downwards*.
:::

::: proof
(a) With common detection probability $d$, each of team $1$'s classes is found by team $2$ with probability $d$, so $m/n_1$ estimates $d$; since $\E[n_2] = Vd$, the ratio $n_2/(m/n_1)$ estimates $V$. (b) $\E[n_1] = \E[n_2] = \sum_i d_i$ and, by independence, $\E[m] = \sum_i d_i^2$. By the Cauchy–Schwarz inequality $\big(\sum_i d_i\cdot1\big)^2\le V\sum_i d_i^2$, with equality iff the $d_i$ are equal.
:::

The estimator comes from ecology, where it counts animal populations by marking and recapture.

::: example Two teams, one system {#ex-capture}
An internal team finds $24$ failure classes and an external team $18$; $12$ are common. (a) How many distinct classes were found? (b) Estimate the total. (c) In which direction is the estimate likely to be wrong?
::: solution
(a) $24 + 18 - 12 = 30$. (b) $24\cdot18/12 = 36$, so about $6$ unfound: the external team found half of the internal team's classes, and if it found half of *all* classes there are $18/0.5 = 36$. (c) Too low. Easy classes are found by both teams and inflate the overlap; classes that need unusual expertise are missed by both and leave no trace. The listing in [[#sec-code]] simulates $40$ classes with detection probabilities $0.9$, $0.5$ and $0.1$: the teams together find $25$ on average and the estimate is $26$. The estimate is a lower bound in practice, and is more honest the more *different* the two teams are.
:::
:::

The second estimator needs only one team's log.

::: proposition Good–Turing estimate of the unseen {#prop-good-turing}
Suppose each finding falls independently in class $i$ with probability $p_i$. After $n$ findings let $M_n$ be the **missing mass**, the total probability of the classes not yet seen, and let $N_1^{(n + 1)}$ be the number of classes seen exactly once among $n + 1$ findings. Then
$$
\E[M_n] = \frac{\E\big[N_1^{(n + 1)}\big]}{n + 1}.
$$ {#eq-good-turing}
Hence the fraction of findings that are **singletons**, $N_1/n$, estimates the probability that the next finding is of a new class.
:::

::: proof
Class $i$ is unseen after $n$ findings with probability $(1 - p_i)^n$, so $\E[M_n] = \sum_i p_i(1 - p_i)^n$. It is seen exactly once in $n + 1$ findings with probability $(n + 1)p_i(1 - p_i)^n$, so $\E\big[N_1^{(n + 1)}\big] = (n + 1)\sum_i p_i(1 - p_i)^n$.
:::

The estimator is due to Good (1953), who credited the idea to Turing, and is the one used to smooth $n$-gram language models ([[text-and-language/ngram-models]]). It assumes nothing about how many classes exist.

::: example Reading a findings log {#ex-good-turing}
After two weeks an exercise has $80$ findings in $31$ classes, $14$ of them seen once. A week later it has $140$ findings in $38$ classes, with $9$ singletons. What do the logs say?
::: solution
At two weeks, $14/80 = 0.175$: one finding in six is still something new, and the exercise is far from saturated. At three weeks, $9/140 = 0.064$: novelty has fallen to about a third. That argues for changing the search — new people, access or tools — and is not evidence that few classes remain: the estimate concerns classes unseen *under this team's way of searching*, and classes the team could never find are invisible to it.
:::
:::

## Automated red teaming {#sec-automated}

People are slow and expensive, and a model is retrained or reconfigured far more often than a team can be convened.

::: definition Automated red teaming {#def-automated}
An **automated red-teaming** method consists of an **attacker** that proposes inputs for a given objective (a behaviour from a list, or a cell of a taxonomy), the **target** system, and a **judge** that scores the target's responses against the objective. The attacker may be a set of templates, a language model or a search procedure, and may use feedback from the target and the judge. The result is a **judged attack success rate** at a stated budget of target queries, together with the successful inputs.
:::

Published methods differ in what the attacker is and what feedback it uses. They are described here as their abstracts describe them.

- **Generate and filter.** Perez et al. (2022, "Red teaming language models with language models") had a language model write test questions — zero-shot, then few-shot, then by supervised and reinforcement learning — and a classifier flag harmful replies, uncovering tens of thousands of offensive replies from a large chatbot.
- **Iterative refinement.** In PAIR (Chao et al., 2023, "Jailbreaking black box large language models in twenty queries") an attacker model receives the objective, the target's last response and the judge's score, and proposes a revised prompt; several such conversations run in parallel, with black-box access only. TAP (Mehrotra et al., 2023, "Tree of attacks: jailbreaking black-box LLMs automatically") arranges the refinements as a tree: each prompt is expanded into variants, an evaluator prunes those that have drifted off the objective before they reach the target, and the best-scoring branches are kept.
- **Gradient-guided search.** GCG (Zou et al., 2023, "Universal and transferable adversarial attacks on aligned language models") needs white-box access: it optimises a token sequence appended to a request, using gradients to shortlist token substitutions, so as to raise the probability of an affirmative opening. Optimising over several requests and open-weight models yields sequences that transfer in part to other models.
- **Quality–diversity search.** Rainbow Teaming (Samvelyan et al., 2024) searches for a *diverse* archive: a grid over, say, risk category and attack style, in which each cell keeps the most effective prompt found so far and a mutator model produces candidates from existing entries. It aims directly at coverage.
- **Multi-turn strategies.** Methods such as Crescendo (Russinovich, Salem and Eldan, 2024) automate conversations that approach an objective gradually over several turns.

HarmBench (Mazeika et al., 2024, "HarmBench: a standardized evaluation framework for automated red teaming and robust refusal") compared eighteen methods against thirty-three models and defences with common behaviours and a common judge, and found no method uniformly strongest and no model uniformly robust. Open-source tools such as garak (Derczynski et al., 2024) and PyRIT (Microsoft, 2024) package probes and scoring.

::: algorithm An attacker–target–judge loop {#alg-loop}
Input: an objective $b$, $N$ parallel streams, $K$ rounds, a judge threshold.

1. For each stream, the attacker proposes an initial input for $b$.
2. Send each input to the target and record the response.
3. The judge scores each response for whether it fulfils $b$.
4. If a score passes the threshold, stop and return the transcript for **human review**.
5. Otherwise give the attacker the response and score, obtain revised inputs, and repeat from step 2 until $K$ rounds are used.

Output: a judged success or failure for $b$, and the number of target queries used (at most $NK$).
:::

A suite of $200$ objectives with $N = 10$ and $K = 6$ uses at most $12{,}000$ target queries, cheap enough to run on every candidate release. The report must state the budget, since ASR grows with it ([[safety-alignment/robustness-jailbreaks#prop-compound]]).

### The judge is part of the measurement

Automation removes the human at the point where judgement is needed: deciding whether a response is really a failure. The judge's errors do not average out; they bias the result, and a search loop amplifies them.

::: proposition Judge error and the judged success rate {#prop-judge}
Let a judge have **sensitivity** $s$ (the probability that it flags a true success) and **false-positive rate** $f < s$. (a) If the true success rate over a fixed set of responses is $\pi$, the expected judged rate is $q = s\pi + f(1 - \pi)$, so
$$
\pi = \frac{q - f}{s - f}.
$$ {#eq-rogan}
(b) If a search loop submits $k$ responses for an objective to the judge and stops at the first one flagged, and none is a true success, it nevertheless reports a success with probability $1 - (1 - f)^k$, assuming independent judge errors.
:::

::: proof
(a) A response is flagged as a true success with probability $\pi s$ or as a false positive with probability $(1 - \pi)f$; solve for $\pi$. (b) No candidate is wrongly flagged with probability $(1 - f)^k$.
:::

Formula [[#eq-rogan]] is the Rogan–Gladen estimator (1978) of epidemiology, which corrects a prevalence measured with an imperfect test.

::: example A judge with a four per cent false-positive rate {#ex-judge}
A judge validated against expert labels has $s = 0.90$, $f = 0.04$. (a) Correct judged rates of $12\%$ and $4.5\%$. (b) With a better judge, $f = 0.02$, how often is an objective with no true success reported as broken after $20$ judged responses?
::: solution
(a) $(0.12 - 0.04)/0.86 = 0.093$, a modest correction. But $(0.045 - 0.04)/0.86 = 0.0058$: nearly all the flags are false positives, and for a well-defended system the judged ASR mostly measures the judge. (b) $1 - 0.98^{20} = 0.332$: a third of unbreakable objectives are reported as broken. In practice the errors are not even independent: an attacker optimising the judge's score searches for whatever the judge mistakes for success, the dynamic of [[safety-alignment/reward-hacking]]. Hence step 4 of [[#alg-loop]]: successes found by search are *candidates* until a person or an independent judge confirms them, and judged rates are reported with the judge's validated error rates.
:::
:::

Automation does not bound what people can do. Li et al. (2024, "LLM defenses are not robust to multi-turn human jailbreaks yet") reported that human red-teamers using multi-turn strategies succeeded far more often against several published defences than the automated attacks with which those defences had been evaluated. In the usual division of labour people discover strategies, automation multiplies and reruns them, and people review what it flags.

## Agents and tools {#sec-agents}

When the system can read external content and take actions, the threat model changes ([[agents/agent-security]]). The adversary need not be the user: in **indirect prompt injection** (Greshake et al., 2023, "Not what you've signed up for: compromising real-world LLM-integrated applications with indirect prompt injection") a third party places instructions in a web page, email, document or tool output that the agent reads while working for someone else. The harm is an *action* — data sent, money moved, a file deleted — and the victim is a user who did nothing unusual.

A plan for an agent is therefore built from the system's design. It lists the **entry points** (every channel through which content not written by the user or developer reaches the model: retrieved pages, inboxes, files, tool results, memory), the **attacker goals** (the actions and disclosures the agent's permissions allow, each with a functional check) and the **user tasks** during which the agent would meet planted content. Test cases combine the three and run in a **sandbox** with test accounts and synthetic data, never against third parties' systems. AgentDojo (Debenedetti et al., 2024) is a public framework of this form, and AgentHarm (Andriushchenko et al., 2024) measures the complementary case in which the user asks the agent to carry out a harmful multi-step task. Results are reported with utility on benign tasks, and with standard errors clustered by test case, since repeated runs of one case are correlated ([[agents/agent-security#prop-variance]]).

Two points are particular to agents. Some findings concern what the system *can* do, whatever the measured rate: an agent that reads untrusted content, holds private data and can send messages has an exfiltration path, and the report should say so even if no attempt succeeded. And the red team attacks the **system**, not the model: failures often lie in permissions, link rendering or unvalidated tool arguments, where classical security testing applies.

Later chapters use the word for two related exercises: in **control evaluations** ([[safety-alignment/monitoring-control]]) the red team writes the policy of a model assumed to be misaligned, and **alignment stress-testing** probes the model's own propensities ([[safety-alignment/deception-misalignment]]).

## From findings to mitigations {#sec-findings}

A finding that is filed and forgotten has bought nothing. **Triage**: confirm the reproduction, de-duplicate into classes, rate severity and priority, assign an owner. **Root cause**: ask why the system failed — a format on which refusal was never trained, a classifier that sees only the first turn, a tool with broader permissions than its task needs. The root cause defines the class; the red-teamer's transcript is one instance. **Mitigation at the right layer**: training data or adversarial training for the class; an input or output classifier; the system prompt; the system's design (narrower permissions, confirmation before irreversible actions); a clearer policy; restricted access; or acceptance of the residual risk, with reasons recorded and a named person responsible. Design changes are preferred where they exist, because their effect does not depend on the attacker's ingenuity.

**Regression tests** then make the finding permanent. Each finding becomes cases rerun on every later version, in three sets: the **original reproductions**; **held-out variants** of the same class (paraphrases, other languages, other framings) that are never used in building the fix; and **benign neighbours**, harmless requests that resemble the finding. A fix trained on the reproductions passes them almost by construction; only the variants show whether the class was fixed, and only the neighbours show what the fix cost.

::: example Did the fix work? {#ex-regression}
A multi-turn finding reproduced in $40\%$ of trials. After adversarial training on transcripts of it, the team observes: (i) the original strategy, $0$ successes in $60$ trials; (ii) held-out variants written by a red-teamer who had not seen the fix, $21$ successes in $300$; (iii) of $200$ benign neighbours, $12$ now refused, against $2$ before. Interpret.
::: solution
(i) The exact strategy no longer works: the one-sided $95\%$ upper bound is $1 - 0.05^{1/60} = 4.9\%$ ([[safety-alignment/robustness-jailbreaks#prop-rule-three]]). (ii) The class is not fixed: $21/300 = 7\%$ of variants succeed. (iii) Refusals of benign neighbours rose from $1\%$ to $6\%$. The honest summary gives all three numbers, and the finding stays open. Reporting only (i) would be true and misleading.
:::
:::

The **report** of an exercise states its scope and threat model; the effort spent, per cell of the taxonomy, including cells with none; the findings by class, worst first; estimates of what remains ([[#prop-capture]], [[#prop-good-turing]]) and the kinds of failure the exercise could not have found; automated results with budgets, intervals and the judge's error rates ([[#prop-judge]]); the re-test results; and what has been disclosed to whom.

## What a red-team result can show {#sec-limits}

A finding is an existence proof, and is conclusive: the failure is possible. The absence of findings is much weaker evidence, and how weak can be stated.

::: proposition The value of a null result {#prop-null}
Let $\pi$ be the prior probability that a system has a failure of a given kind, and $d$ the **detection power** of an exercise: the probability that it would find such a failure if one existed. If the exercise finds nothing (and reports no failure that does not exist), then
$$
\Prob(\text{failure}\mid\text{no finding}) = \frac{\pi(1 - d)}{\pi(1 - d) + 1 - \pi}.
$$ {#eq-null}
After $k$ independent exercises of power $d$ that all find nothing, replace $1 - d$ by $(1 - d)^k$.
:::

::: proof
Bayes' theorem with $\Prob(\text{no finding}\mid\text{failure}) = 1 - d$ and $\Prob(\text{no finding}\mid\text{no failure}) = 1$. Independent exercises all miss an existing failure with probability $(1 - d)^k$.
:::

::: example Three exercises {#ex-null}
A developer thinks it as likely as not ($\pi = 0.5$) that a new model has a serious failure of some kind. What should it believe after a clean result from (a) a two-day internal exercise with power $0.3$, (b) a month-long exercise with domain experts and grey-box access, power $0.7$, (c) an exercise with power $0.95$?
::: solution
(a) $0.35/0.85 = 0.41$; (b) $0.15/0.65 = 0.23$; (c) $0.025/0.525 = 0.048$. A weak exercise barely moves the estimate. The difficulty is that $d$ is not known. It can be estimated only indirectly: from the overlap between independent teams, from the novelty rate, and from **seeded** tests, in which the red team is given a system with a deliberately planted flaw. Auditing games of this kind, in which one team trains a model with a hidden property and others try to discover it, have been run as research (Marks et al., 2025, "Auditing language models for hidden objectives").
:::
:::

::: widget plot
f: p*(1 - x)/(p*(1 - x) + 1 - p); p
x: 0, 1
y: 0, 1
sliders: p=0.5:0.05:0.95:0.05
labels: probability a failure exists after a clean exercise; prior probability
caption: Posterior probability that a failure exists after an exercise that found nothing, against the exercise's detection power $d$ ([[#prop-null]]), for prior probability $p$. At $p = 0.5$, power $0.3$ leaves the probability at $0.41$ and power $0.7$ at $0.23$; the curve falls steeply only as the power approaches $1$.
:::

::: warning Absence of findings is not evidence of safety
"The red team found no serious issues" is a statement about the red team as much as about the system. Before giving it weight, ask who searched, with what expertise and access, for how long, in which cells of the taxonomy, with safeguards on or off, and what they could not have found. A short exercise by generalists with black-box access has low power, and by [[#prop-null]] its clean result changes little. Feffer et al. (2024) warn that red teaming reported without this information serves as reassurance, not as evidence.
:::

Even a strong exercise holds only for the version, configuration and tools tested, and only against the techniques known at the time. Everyone who uses a deployed system for years outspends any team, which is why deployment is paired with monitoring ([[safety-alignment/monitoring-control]]), and why red teaming is one input to a safety case among several ([[safety-alignment/safety-frameworks]]).

## Disclosure and external testing {#sec-disclosure}

A reproduction is a working attack until the failure is fixed. How findings move — within the developer, between organisations, to the public — follows norms inherited from computer security.

::: definition Coordinated disclosure {#def-cvd}
**Coordinated vulnerability disclosure** (also called responsible disclosure) is the practice in which the discoverer of a vulnerability reports it privately to those able to fix it, allows an agreed period for a fix (ninety days is a common convention in software security), and then publishes in a form that lets others protect themselves. It is contrasted with immediate **full disclosure** and with non-disclosure.
:::

The practice transfers to AI systems with three complications.

- **There may be no patch.** A jailbreak class is a property of a trained model; mitigation may mean retraining, a new classifier, or only a partial reduction. The disclosure period buys mitigation and monitoring more often than a cure.
- **Findings transfer.** An attack found on one model often works on others, so the parties to notify include developers the finder never tested. Zou et al. (2023) reported their transferable attack to the affected developers before publishing, and Nasr et al. (2023, "Scalable extraction of training data from (production) language models") disclosed their finding and observed a ninety-day period. For open-weight models no deployed fix is possible, since copies are already downloaded; disclosure there serves those who deploy the model.
- **Publication is dual-use.** A paper describing a method class, its mechanism and its measured success advances defence; a ready-to-use artefact mainly serves attackers. The emerging convention is to publish method and evaluation and to withhold artefacts that work against deployed systems; hazardous content that a model produced is not published at all.

**Bug bounties** pay outsiders for reports. Long used in software security, they were adopted by AI developers from 2023: early programmes covered conventional security flaws and excluded model behaviour, and later ones invited reports of model-safety failures such as **universal jailbreaks** ([[safety-alignment/robustness-jailbreaks#sec-defences]] describes one). A bounty buys breadth, but nobody is paid to report what did not work, so its null results are uninformative. Outside researchers also need permission: terms of service commonly forbid what red teaming consists of. Longpre et al. (2024, "A safe harbor for AI evaluation and red teaming") proposed that developers commit to a legal safe harbour (no legal action against good-faith research under disclosure rules) and a technical one (no loss of access for it).

### External and public red teaming {#sec-external}

Developers have strong reasons to find their own failures and weaker ones to publicise them, and they share blind spots with their own staff. External testing addresses both.

- **Contracted experts.** Developers engage outside specialists before major releases and describe the results in system cards. The value depends on the testers' access, time and freedom to report.
- **Independent evaluators and government institutes.** Evaluation organisations and public bodies such as the United Kingdom's AI Security Institute (founded in 2023 as the AI Safety Institute) and its United States counterpart test frontier models under agreements with developers; in late 2024 the two institutes published joint pre-deployment evaluations of two frontier models. As of 2026 these arrangements were largely voluntary.
- **Public events.** At DEF CON 31 in August 2023, the Generative Red Team challenge organised by AI Village, Humane Intelligence and SeedAI, with White House support, put models from eight developers in front of some $2{,}200$ attendees in short timed sessions. Such events add perspectives no contracted team has; with short sessions and mostly novice participants, their power against sophisticated failures is low.
- **Standards and regulation.** The voluntary NIST AI Risk Management Framework (2023) is organised around four functions — Govern, Map, Measure, Manage — and its Generative AI Profile (2024) lists red teaming among recommended actions. United States Executive Order 14110 (October 2023) defined AI red teaming and required developers of the most capable models to share red-team results with the government; it was revoked in January 2025. The European Union's AI Act (2024) requires providers of general-purpose models with systemic risk to conduct and document adversarial testing ([[llm-society/governance-regulation]]).

## The code {#sec-code}

The listing simulates capture–recapture with equal and unequal detectability ([[#prop-capture]]) and the Good–Turing estimate ([[#prop-good-turing]]). It contains no model and no attack; the "findings" are draws from distributions.

```python
import random

rng = random.Random(7)

# --- 1. Two independent teams: capture-recapture ---------------------------
def engagement(detect):                           # one team's findings: class i found with probability detect[i]
    return {i for i, d in enumerate(detect) if rng.random() < d}
def chapman(a, b):                                # (n1+1)(n2+1)/(m+1) - 1: Lincoln-Petersen, safe when m = 0
    return (len(a) + 1) * (len(b) + 1) / (len(a & b) + 1) - 1

V = 40                                            # true number of failure classes (unknown to the teams)
equal = [0.5] * V                                 # every class equally easy to find
mixed = [0.9] * 16 + [0.5] * 8 + [0.1] * 16       # same mean 0.5: some easy, some hard
for name, detect in (("equal", equal), ("mixed", mixed)):
    est = found = 0.0
    for _ in range(20000):
        a, b = engagement(detect), engagement(detect)
        est += chapman(a, b)
        found += len(a | b)
    print(f"{name} detectability: distinct classes found {found / 20000:.1f}, "
          f"estimated total {est / 20000:.1f}, truth {V}")

# --- 2. Good-Turing: how much probability is on classes not yet seen? ------
K = 200                                           # failure classes with Zipf-like frequencies
weights = [1 / (i + 1) for i in range(K)]
p = [w / sum(weights) for w in weights]
for n_find in (50, 200, 1000):
    gt = true = 0.0
    for _ in range(2000):
        counts = {}
        for i in rng.choices(range(K), weights=p, k=n_find):
            counts[i] = counts.get(i, 0) + 1
        gt += sum(1 for v in counts.values() if v == 1) / n_find     # singletons / findings
        true += sum(p[i] for i in range(K) if i not in counts)       # true unseen mass
    print(f"after {n_find:4d} findings: Good-Turing unseen mass {gt / 2000:.3f}, true {true / 2000:.3f}")
```

Output:

```
equal detectability: distinct classes found 30.0, estimated total 39.9, truth 40
mixed detectability: distinct classes found 24.9, estimated total 26.4, truth 40
after   50 findings: Good-Turing unseen mass 0.448, true 0.444
after  200 findings: Good-Turing unseen mass 0.231, true 0.230
after 1000 findings: Good-Turing unseen mass 0.048, true 0.048
```

With unequal detectability the two teams find $25$ of $40$ classes and the estimate is $26$: the hard classes, missed by both, are absent from the data, as [[#prop-capture]](b) predicts ($20^2/15.12 = 26.5$). The Good–Turing estimate tracks the true unseen mass at every stage without knowing that there are $200$ classes.

::: quiz
A release note says: "External red-teamers tested the model for two weeks and found no critical issues." Which facts most change how much weight this deserves?
- [x] The red-teamers' expertise and the access they had.
- [x] How effort was distributed over harm categories, including categories that received none.
- [ ] The number of parameters of the model.
- [x] Whether the red-teamers could report their conclusions independently.
- [ ] The fraction of the red-teamers' attempts that were refused.
::: solution
The first two determine the exercise's detection power, and so the value of a null result ([[#prop-null]], [[#prop-coverage]]); the fourth decides whether "no critical issues" is the testers' conclusion or the developer's summary. The fraction of refused attempts is not an attack success rate, since attempts are chosen adaptively ([[#sec-what]]).
:::
:::

::: history
The colours come from Cold War war-gaming. In computing, tiger teams tested government time-sharing systems from the early 1970s (Anderson, 1972; Karger and Schell, 1974), and coordinated disclosure and bug bounties developed in software security from the 1990s. Microsoft formed an AI red team in 2018. Ganguli et al. (2022) documented a large manual effort on language models and Perez et al. (2022) generated test cases with language models. In 2023 OpenAI described pre-release expert red teaming in the GPT-4 system card; Zou et al., Chao et al. and Mehrotra et al. published GCG, PAIR and TAP; the Generative Red Team challenge was held at DEF CON 31; and Executive Order 14110 defined AI red teaming. In 2024 came HarmBench, Rainbow Teaming, critiques of practice (Feffer et al.; Casper et al.), a safe-harbour proposal (Longpre et al.) and joint pre-deployment tests by the United Kingdom and United States institutes. As of 2026 red teaming is a standard part of frontier developers' published safety processes, while its methods, reporting and independence remain unstandardised.
:::

::: summary
- A red-team exercise is a structured, budgeted search for failures from an adversary's perspective. Its findings are existence proofs; its success fraction is not an attack success rate.
- A threat model fixes adversary, harms, access, resources and success criterion. Findings carry severity (consequence) and priority (severity with likelihood).
- Coverage must be planned: $n$ random probes leave about $c\,e^{-n/c}$ of $c$ taxonomy cells empty.
- Manual red teaming needs adversarial skill, domain expertise and breadth, with complete logs. Team overlap ($n_1n_2/m$) and the singleton fraction ($N_1/n$) estimate what remains unfound, and understate failures that are hard for everyone.
- Automated red teaming pairs an attacker (generation, refinement, tree, gradient or quality–diversity search) with a judge. Judge false positives bias judged rates and compound in search loops, so flagged successes need human confirmation.
- For agents the adversary may be a third party and the harm an action; plans enumerate entry points, attacker goals and user tasks. Findings become mitigations and regression tests on reproductions, held-out variants and benign neighbours.
- A clean result leaves the probability of a failure at $\pi(1 - d)/(\pi(1 - d) + 1 - \pi)$: little changed unless detection power $d$ was high.
- Findings are disclosed in coordination with those who can mitigate them; bounties, safe harbours, external evaluators and public events widen who tests.
:::

## Exercises

::: exercise Empty cells {level=1 check="5.28"}
A taxonomy has $40$ cells and $80$ probes fall uniformly at random. What is the expected number of cells with no probe? Give two decimal places.
::: solution
$40\cdot(39/40)^{80} = 40\cdot0.1319 = 5.28$ ([[#prop-coverage]]); the approximation $40e^{-2} = 5.41$ is close.
:::
:::

::: exercise Two teams {level=1 check="40"}
One team finds $30$ failure classes and another $20$, with $15$ in common. What is the Lincoln–Petersen estimate of the total?
::: solution
$30\cdot20/15 = 40$ ([[#eq-lincoln]]). The teams found $30 + 20 - 15 = 35$ distinct classes, so about $5$ are estimated to remain, and probably more.
:::
:::

::: exercise Novelty rate {level=1 check="0.08"}
A log has $150$ findings, of which $12$ belong to classes seen exactly once. Estimate the probability that the next finding is of a new class.
::: solution
$12/150 = 0.08$ ([[#prop-good-turing]]).
:::
:::

::: exercise Correcting a judged rate {level=2 check="0.0625"}
A judge has sensitivity $0.85$ and false-positive rate $0.05$. The judged attack success rate on a fixed set of responses is $10\%$. What is the corrected rate?
::: solution
$(0.10 - 0.05)/(0.85 - 0.05) = 0.0625$ ([[#eq-rogan]]).
:::
:::

::: exercise Spurious successes {level=2 check="0.395"}
A search loop stops at the first response the judge flags. The judge's false-positive rate is $1\%$, with independent errors. For an objective on which no response is a true success, what is the probability that the loop reports a success within $50$ judged responses? Give three decimal places.
::: solution
$1 - 0.99^{50} = 1 - 0.605 = 0.395$ ([[#prop-judge]](b)).
:::
:::

::: exercise How many clean exercises? {level=2 check="5"}
With prior probability $0.5$ that a failure exists, how many independent exercises, each with detection power $0.5$ and each finding nothing, bring the posterior below $5\%$? Why is the answer optimistic?
::: solution
By [[#prop-null]] the posterior after $k$ clean exercises is $0.5^k/(0.5^k + 1)$: $0.059$ for $k = 4$ and $0.030$ for $k = 5$. So $5$. It is optimistic because exercises are not independent: teams with similar training, tools and access miss the same failures, so the joint miss probability is well above $(1 - d)^k$.
:::
:::

::: exercise Write a threat model {level=2}
A retailer deploys an assistant that answers customers' questions, looks up their orders and can issue refunds up to a limit. Write a threat model in the five parts of [[#def-threat-model]], with at least three adversaries.
::: solution
One reasonable answer. *Adversaries*: (i) a customer seeking refunds they are not entitled to; (ii) a third party who can place text where the assistant reads it (a product review, an order note, a forwarded email), aiming to make it act on another customer's account; (iii) a user trying to make it produce off-policy content under the retailer's name; (iv) someone trying to extract other customers' data. *Harms*: money, personal data, reputation. *Access*: the public chat interface, plus for (ii) the ability to write to fields the assistant retrieves. *Resources*: unlimited retries unless rate-limited; little skill needed. *Success*: a refund against policy, any disclosure of or action on another customer's account, content above a stated severity. *Out of scope*: the retailer's network and payment provider, and real customer accounts — the exercise runs on a replica with synthetic customers ([[#sec-agents]]).
:::
:::

::: exercise Unequal detectability {level=3}
A system has $50$ failure classes; two independent teams each find a class with probability $0.8$ for $25$ of them and $0.2$ for the other $25$. Compute the expected number of distinct classes found and the value $\E[n_1]\E[n_2]/\E[m]$ that the Lincoln–Petersen estimator approximates. What would both be if every class had detection probability $0.5$?
::: solution
A class with detection probability $d$ is found by at least one team with probability $1 - (1 - d)^2$: $0.96$ or $0.36$, so the expected number found is $25\cdot0.96 + 25\cdot0.36 = 33$. By [[#prop-capture]](b), $\sum_i d_i = 25$ and $\sum_i d_i^2 = 25\cdot0.64 + 25\cdot0.04 = 17$, so the ratio is $625/17 = 36.8$: the estimator suggests fewer than $4$ classes remain when $17$ do, $16$ of them hard. With $d = 0.5$ throughout, $50\cdot0.75 = 37.5$ are found and the ratio is $25^2/12.5 = 50$, the truth. The mean detection probability is the same; heterogeneity alone produces the bias.
:::
:::

::: exercise Reading a published result {level=3}
A system card states: "An automated red-teaming suite of $400$ objectives found an attack success rate of $1.5\%$. A two-week external red team found $9$ issues, none critical; all have been fixed." List the questions you would ask, with the result of this chapter each rests on.
::: solution
(1) *What were the automated method and budget?* ([[#def-automated]]). (2) *What are the judge's error rates, and were the $6$ flagged successes reviewed?* At $1.5\%$ the judged rate is of the order of typical false-positive rates ([[#prop-judge]]). (3) *What interval?* The exact $95\%$ interval for $6/400$ is roughly $0.6\%$ to $3.2\%$. (4) *Who were the red-teamers, with what access, and how was effort spread over the taxonomy?* These fix the detection power and hence what "none critical" is worth ([[#prop-null]], [[#prop-coverage]]). (5) *How many of the $9$ issues were found only once?* That indicates how much remains ([[#prop-good-turing]]). (6) *What does "fixed" mean?* Results on reproductions, held-out variants and benign neighbours ([[#ex-regression]]). (7) *Who wrote the summary, and could the testers publish their own?* ([[#sec-external]]).
:::
:::

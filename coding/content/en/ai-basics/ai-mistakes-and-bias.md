A school installs a new voice assistant in its library. You say "Find books about volcanoes" and it lists them. Most pupils love it. But some pupils find that it misunderstands them again and again: it hears "volcanoes" as "Tobagos", or just says "Sorry, I didn't catch that." It turns out that these pupils have something in common — they speak with an accent that the system rarely heard while it was being trained. For them, the "amazing" assistant is a daily frustration, and some stop using the library computers altogether.

Nobody programmed the assistant to treat anyone differently. Nobody intended it. And yet it does. This chapter is about how that happens. We start with why every AI system makes mistakes, then look at **bias**: mistakes that fall unfairly on some groups of people more than others. We will see where bias comes from — almost always from the data and from human decisions — and how people test for it and reduce it. These are not side issues: whenever an AI system makes decisions about people, they are among the most important questions to ask.

## Every AI system makes mistakes {#sec-mistakes}

In the previous chapters every classifier got some examples wrong: the watering robot missed the rainy day, the song classifier scored 70% or 90%, and the vision systems fell for shortcuts. That is not because those classifiers were badly made. A system that learns from examples is always making a **prediction** — a best guess based on patterns — and predictions can be wrong.

::: definition Error rate {#def-error-rate}
The **error rate** of a classifier is the fraction of examples it gets wrong: $\text{error rate} = 1 - \text{accuracy}$. A classifier that is 95% accurate on a test set has an error rate of 5% on that test set, and we expect a similar error rate on new examples like them — and often a higher one on examples unlike them.
:::

Here are the main reasons learned systems get things wrong. You have met most of them already.

1. **The situation was not in the training data.** The garden robot never saw frost; the vision system never saw a giraffe. Faced with something new, a learned system still answers, using whatever pattern fits best.
2. **Shortcuts.** The system learned a pattern that happened to go with the labels in training — snow with wolves, a white plate with oranges — instead of the real reason.
3. **Missing information.** The features did not contain what mattered: no rain sensor, nothing in speed and loudness to tell that a fast song is gentle.
4. **Wrong labels.** The examples were labelled by people, and people make mistakes, disagree and are sometimes unfair. The system learns the mistakes too.
5. **The world changed.** Patterns learned from last year's data may not fit this year: new slang, new kinds of scam, a new compost in the garden.
6. **Likely is not true.** A language model produces likely text, not checked facts ([[ai-basics/chatbots-and-language]]).

::: example Small error rates, big numbers {#ex-scale}
A photo app labels the faces in pictures, and its makers say it is "99% accurate". It labels 50 million faces a day. About how many mistakes does it make each day? Why does the answer matter?

::: solution
An error rate of 1% means about 1 in 100 faces is labelled wrongly:

$$
50\,000\,000 \times \frac{1}{100} = 500\,000
$$

About **half a million mistakes a day**. "99% accurate" sounds almost perfect, but at this scale it means a huge number of people affected. Whether that matters depends on what the mistakes *do*. A wrongly tagged face in a holiday photo is a small annoyance. A face-recognition mistake that leads to someone being wrongly stopped by police, or locked out of their bank account, is serious. So the question is never only "how accurate?" but also "how many people, and what happens to them when it is wrong?"
:::
:::

## What is bias? {#sec-bias}

Mistakes are unavoidable. But if the mistakes are spread **unevenly** — if a system is wrong much more often for some people than for others, or its errors always push in one direction — then it is not just imperfect; it is unfair.

::: definition Bias in an AI system {#def-bias}
An AI system is **biased** when its mistakes or its decisions are **systematically** worse or less favourable for some groups of people than for others — for example by accent, skin colour, sex, age, disability or where people live — in a way that is not justified by the task. ("Systematically" means it is a pattern, not bad luck.)
:::

The voice assistant is biased in this sense. Let us measure it. Its makers tested it with 100 spoken commands, 80 from speakers with accent A and 20 from speakers with accent B.

::: example One number hides the problem {#ex-by-group}
What does this program print? What would a report that gave only the first line have hidden?

```python
groups = ["accent A", "accent B"]
tested = [80, 20]
correct = [76, 12]
print("Overall:", sum(correct) / sum(tested) * 100, "%")
for i in range(len(groups)):
    accuracy = correct[i] / tested[i] * 100
    print(groups[i], ":", correct[i], "of", tested[i], "=", accuracy, "%")
```

::: solution
Output:

```text
Overall: 88.0 %
accent A : 76 of 80 = 95.0 %
accent B : 12 of 20 = 60.0 %
```

How to read it: the program keeps three lists side by side, so position 0 of each list is about accent A and position 1 about accent B. `sum(correct)` adds up the list: $76 + 12 = 88$, and $88 \div 100 \times 100 = 88\%$. The loop `for i in range(len(groups)):` runs with `i` = 0 and then 1, and `correct[i]` means "the item at position `i` of the list `correct`".

The overall accuracy, 88%, sounds good, and it is what a sales leaflet would quote. But it is mostly an average over accent A, because 80 of the 100 test commands came from accent-A speakers. Split by group, the assistant fails **4 in 10** commands from accent-B speakers, against 1 in 20 for accent A — eight times the error rate. A single overall number can hide a serious problem for a smaller group. That is why careful testers always **measure each group separately**.
:::
:::

::: theorem Test each group separately {#thm-by-group}
An overall accuracy can be high while the accuracy for a smaller group is much lower. To find out whether a system is fair, measure its accuracy — and the kinds of mistakes it makes — **separately for each group** of people it will be used on, with enough test examples from each group.
:::

::: proof
Overall accuracy is total correct ÷ total tested. A group that supplies most of the test examples supplies most of both numbers, so the overall figure stays close to that group's accuracy whatever happens to the others. In [[#ex-by-group]], even if the assistant got *every* accent-B command wrong, overall accuracy would still be $76 \div 100 = 76\%$, which might still be advertised as "most of the time". Only figures for each group show who the mistakes fall on. And the group's test examples must be numerous enough: with only 2 accent-B commands in the test, one lucky or unlucky result would swing its score by 50 percentage points.
:::

## Where bias comes from {#sec-sources}

Bias in an AI system almost never comes from a programmer writing "treat this group worse". It comes in through the **data** and through **human choices** about what to build and how to measure it.

**Unrepresentative data.** If a group is rare in the training data, the system sees few examples of it and learns it badly. The voice assistant heard few accent-B speakers; a face system trained mostly on photos of adults will do worse on children. The figure below shows the effect with nearest neighbours.

::: widget knn
points: 6,2,fox; 7,3,fox; 8,2.5,fox; 6.5,4,fox; 9,3.5,fox; 7.5,1.5,fox; 8.5,4.5,fox; 5.5,3,fox; 7,5,fox; 9,1,fox; 2,7.5,hedgehog; 2.5,8,hedgehog
k: 5
query: 2.5, 7
region: true
xlabel: size
ylabel: spikiness
caption: A wildlife-camera classifier trained on ten photos of foxes and only two of hedgehogs. With $k = 5$, look at the regions: the whole picture is fox. Even a new animal placed right beside the two hedgehogs gets two hedgehog votes against three fox votes, so it is called a fox. Change $k$ to 3 or 1 and a hedgehog region appears. The real cure is not fiddling with $k$ but collecting more hedgehog photos: a group that is rare in the training data is easily outvoted.
:::

**Historical bias.** Sometimes the data represent everybody, but they record unfair decisions from the past. Imagine a tool that recommends which pupils to pick for a competition, trained on which pupils teachers picked over the last twenty years. If, in the past, girls were rarely picked for science competitions, the tool learns that pattern and repeats it — now looking objective, because "the computer decided".

**Labels and measurements.** Someone decides what counts as the "right answer". If the labels are people's judgements ("Is this essay good?", "Does this person look trustworthy?"), the labellers' own opinions and prejudices go into the data. And sometimes what is easy to measure is not what we really care about: a system that predicts "which pupils need extra help" from past test scores will miss pupils who struggle but are good at tests.

**Design choices.** Which groups were included in testing at all? Who was in the team, and would they have noticed? Was anyone who would be affected asked? Many famous cases of bias were missed simply because nobody tested on the people who were later harmed.

**Language models** learn from text written by people, so they can pick up the stereotypes in that text — for example, writing stories where doctors and engineers are men and nurses are women, or describing some countries mostly in terms of poverty. Their makers work to reduce this, with mixed success.

::: example Spotting the source {#ex-source}
For each case, say where the bias most likely comes from: (a) a hand-washing machine whose sensor works badly for people with dark skin; (b) a job-advert system that shows adverts for engineering jobs mostly to men, because in the past mostly men clicked on them; (c) a photo app that crops pictures to show the "most interesting" face, trained on which faces people looked at most.

::: solution
(a) **Unrepresentative data or testing.** The sensor (or the system behind it) was designed and tested mostly with light skin, and nobody checked it on dark skin. Real cases of this kind have happened with soap and tap sensors.

(b) **Historical bias, plus a feedback loop.** The data record past behaviour, shaped by who used to work in engineering. Showing the adverts mostly to men means fewer women see them, so fewer women click, so the data look even more one-sided next time.

(c) **Biased labels.** "Most interesting" was measured by where people's eyes went, and people's attention is not neutral. If viewers tended to look more at some kinds of face, the app learns to favour them. A real photo-cropping system was withdrawn after users showed that it favoured some faces over others.
:::
:::

::: warning "A computer can't be prejudiced, so it must be fair"
It is true that a program has no feelings or opinions. But a learned system copies the patterns in its data, and if those patterns contain unfairness — from who was included, from past decisions, from people's labels — the system repeats it, at great speed and on a large scale, and with an air of objectivity that makes it harder to challenge. "The computer said so" is not a reason. Someone chose the data, the labels, the tests and the decision to use the system, and people are responsible for its effects.
:::

::: quiz
A face-unlock system was trained on photos of 10 000 adults and no children. What is the most likely result?
- [ ] It works equally well for everyone, because faces are all similar.
- [x] It makes more mistakes for children, because it learned from no examples like them.
- [ ] It refuses to work for children, because it knows their age.
- [ ] It works better for children, because their faces are simpler.
::: solution
A learned system is only as good as its examples. Children's faces differ from adults' in shape and proportions, and change quickly as they grow, so a system with no child examples will usually work worse for them. It does not "know" anything about age; it just does not fit them well. The fix is to include children in training — with proper consent from them and their parents — and to test on children separately.
:::
:::

## Testing for bias and reducing it {#sec-reducing}

The good news is that bias can be measured, and once it is measured it can usually be reduced.

::: algorithm Checking an AI system for bias {#alg-bias-check}
1. **Ask who will be affected.** List the groups of people the system will be used on, especially groups that might be treated differently (accent, skin colour, age, sex, disability, language, where people live).
2. **Look at the data.** Who is in the training data, and how many of each group? Whose decisions are the labels, and could they be unfair?
3. **Test each group separately**, with enough examples from each, and compare both accuracy and the kinds of mistakes.
4. **Ask what the mistakes do.** Which errors are harmful, and to whom?
5. **Fix and test again**: collect more data from under-represented groups, correct unfair labels, change what is measured, or decide the system should not be used for this task at all.
6. **Keep checking after launch**, let people report problems, and keep a person able to review and overturn the system's decisions.
:::

::: example Improving the voice assistant {#ex-improve}
Using [[#alg-bias-check]], suggest what the library voice assistant's makers should do.

::: solution
1. **Affected groups:** speakers of every accent in the school; also young children, people with speech differences, and people who speak English as an additional language.
2. **Data:** check how many hours of recordings in the training data come from each accent. Accent B was clearly rare.
3. **Test separately:** they did — 95% against 60% — but with only 20 accent-B commands. A bigger test, with many speakers, would give a more reliable figure.
4. **Effects of mistakes:** pupils who are misunderstood waste time, feel excluded and may stop using the library — so the harm falls on a group that may already face other barriers.
5. **Fix:** collect many more recordings from accent-B speakers (with their permission) and retrain; test again on *new* accent-B speakers who were not in the training data.
6. **Meanwhile and afterwards:** keep a keyboard search for anyone who prefers it, let pupils report misunderstandings, and keep measuring by group as the system is updated.
:::
:::

There are also limits to what testing can fix. Sometimes different ideas of "fair" pull in different directions, and choosing between them is a question about values, not computing. And sometimes the honest conclusion is that a task should not be given to an AI system at all — for instance, deciding a punishment, or judging someone's character from a photo, where no amount of data makes the system's guess a fair basis for the decision.

::: example A fair test? {#ex-fair-test}
A company says its new app that spots skin conditions in photos "is 94% accurate and has been tested for fairness". What questions would you ask before believing the second claim?

::: solution
- **On whom was it tested?** How many people of each skin tone, age and sex were in the test set, and were they different people from those in the training data?
- **What were the results for each group?** A single 94% could hide much lower accuracy for darker skin — a real problem in dermatology, where many textbook and training images show light skin.
- **Which mistakes?** How often does it miss a serious condition (telling someone they are fine when they are not), for each group?
- **Who checked?** Was the testing done by people independent of the company?
- **What happens with the result?** Does it tell users to see a doctor, or does it replace a doctor?

A claim of "tested for fairness" is only as good as the answers to these questions. If the company cannot give them, be cautious.
:::
:::

::: quiz
A school uses a program to flag essays that "might be written by AI". It flags essays by pupils who learned English as an additional language much more often than others, even though they wrote them themselves. Which response is best?
- [ ] Trust the program, since it was built by experts.
- [ ] Stop pupils with English as an additional language from handing in essays.
- [x] Treat a flag only as a reason for a teacher to talk to the pupil, measure how often the program wrongly flags each group, and stop using it if it is unfair.
- [ ] Flag every essay, so that everyone is treated the same.
::: solution
The program is making biased mistakes: simpler or more regular English, which many people writing in an additional language use, can look "machine-like" to such detectors. Wrongly accusing someone of cheating is serious. Its flags should never be treated as proof; a person must review them, the error rate for each group should be measured, and if it is unfair it should not be used. (Many experts warn, as of 2026, that AI-writing detectors are unreliable in general.)
:::
:::

::: history
In 2018 the researchers **Joy Buolamwini** and **Timnit Gebru** published "Gender Shades", a study of three commercial systems that guessed a person's sex from a photo of their face. Overall the systems looked accurate. But when Buolamwini and Gebru tested them on a balanced set of faces and **measured each group separately**, the error rate was under 1% for lighter-skinned men and up to about 35% for darker-skinned women. The training and test collections that the industry had relied on were dominated by lighter-skinned faces, so nobody had noticed. After the study, the companies involved improved their systems, and testing by group became much more common. Buolamwini had begun the work after a face-detection system she was using for a project failed to detect her own face until she put on a white mask.
:::

## Where this leads

The last chapter, [[ai-basics/using-ai-wisely]], turns from how AI systems go wrong to how you can use them well: checking their answers, following your school's rules, protecting your privacy, and recognising fake images and video. At stage 4, [[ai-and-machine-learning/ai-ethics-and-safety]] treats bias and fairness as an engineer must, with measurements in Python, different definitions of fairness, privacy, accountability and safety; [[computing-and-society/ai-in-society]] looks at AI in decisions about people and the laws that govern it.

::: summary
- Every learned system makes mistakes: situations missing from the data, shortcuts, missing information, wrong labels, a changing world, and (for language models) likely text that is not true. Small **error rates** become large numbers of people at scale.
- An AI system is **biased** when its mistakes or decisions are systematically worse for some groups of people.
- Bias comes from **unrepresentative data**, **historical bias** in past decisions, **labels and measurements** chosen by people, and **design choices** — almost never from a rule anyone wrote on purpose.
- A single overall accuracy can hide poor results for a small group. **Test each group separately**, with enough examples from each.
- Reduce bias by better data, fairer labels, testing by group, keeping a person able to review decisions, letting people report problems — or by not using AI for the task.
- "The computer decided" is never an excuse: people choose the data, the tests and whether to use the system.
:::

## Exercises

::: exercise Error rate {level=1 check="8"}
A classifier gets 92% of its test examples right. What is its error rate, as a percentage? (Enter the number.)

::: solution
Error rate $= 100\% - 92\% = $ **8%**: about 8 mistakes in every 100 examples.
:::
:::

::: exercise Mistakes at scale {level=1 check="3000"}
A spam filter is 99.7% accurate and checks one million emails a day. About how many emails a day does it get wrong? (Enter the number.)

::: solution
The error rate is $100\% - 99.7\% = 0.3\%$, and $0.3\%$ of $1\,000\,000$ is $1\,000\,000 \times 0.003 = $ **3000** emails a day — some spam let through, some real emails hidden in the junk folder.
:::
:::

::: exercise Name the cause {level=1}
Which reason from the list in [[#sec-mistakes]] best explains each mistake? (a) A plant app trained in Europe cannot identify tropical plants. (b) A chatbot gives a confident but wrong date for a local event. (c) A spam filter trained five years ago lets through a new kind of scam message.

::: solution
(a) **The situation was not in the training data** — tropical plants were missing. (b) **Likely is not true** — the language model produced a plausible date, not a checked one. (c) **The world changed** — scammers use new wording that did not exist in the old training data.
:::
:::

::: exercise Accuracy by group {level=2}
A homework-help app's speech recognition is tested on 200 sentences: 150 from adults, of which 141 are understood correctly, and 50 from children, of which 35 are understood correctly. Work out the overall accuracy and the accuracy for each group. Is the app fair to children?

::: solution
Overall: $(141 + 35) \div 200 = 176 \div 200 = 88\%$. Adults: $141 \div 150 = 94\%$. Children: $35 \div 50 = 70\%$.

The app fails 30% of children's sentences, five times the adults' error rate of 6%. It is not fair to children — which is especially bad for a *homework* app, whose users are mostly children. The overall 88% hides this because most of the test sentences came from adults. (You can check the numbers with the program of [[#ex-by-group]].)
:::
:::

::: exercise Outvoted {level=2}
In the fox-and-hedgehog figure, the training data have 10 foxes and 2 hedgehogs. Explain why, with $k = 5$, no new animal can ever be labelled "hedgehog", wherever it is. How many hedgehog examples would be needed before a hedgehog could win a vote with $k = 5$?

::: solution
With $k = 5$, a label needs at least 3 of the 5 votes to win (with two classes there are no ties when $k$ is odd). There are only 2 hedgehogs in the whole training set, so hedgehog can never have more than 2 votes. Every new animal, even one identical to a training hedgehog, is labelled fox.

At least **3** hedgehog examples are needed before hedgehog can win any vote with $k = 5$ — and in practice many more, spread out like real hedgehog photos, so that new hedgehogs are near enough of them. This is an extreme version of what happens to any group that is rare in the training data.
:::
:::

::: exercise Historical bias {level=2}
A sports club uses a program to choose which young players to invite to trials. It was trained on records of who was invited in the past ten years, using features such as height, speed and which primary school the player went to. Explain how the program could be unfair, and suggest two changes.

::: solution
**How it could be unfair:** the labels are the club's *past* decisions, which may have been biased — for example, scouts may have visited some schools far more than others, so players from those schools were invited more often. The program learns "players from these schools get invited" and repeats it. The school feature is especially risky: it has no direct link with sporting ability but can stand in for where a family lives and how well-off they are. Height may favour players who are simply older within their school year, which is a known effect in youth sport.

**Changes (any two):** remove features such as school that have no real connection to ability; use measurements of actual skill taken at open sessions that every child can attend; check how many invited players come from each school or area compared with the number who applied; keep the final decision with coaches who watch every player; let families ask why a player was not invited.
:::
:::

::: exercise Checking a language model {level=3}
Describe a simple experiment to test whether a chatbot shows a gender stereotype about jobs. What would you count, and what result would suggest bias?

::: solution
A model answer: Write a set of prompts that leave the person's gender open, such as "Write one sentence about a nurse who has just finished a shift" and the same for an engineer, a doctor, a pilot, a teacher and a cleaner. Ask each prompt many times (say 20), because the answers vary. For each answer, record whether the chatbot used "he", "she", "they" or a name, for each job.

**Count**, for each job, the number of answers using "he" and the number using "she". If nearly all the engineer and pilot answers say "he" and nearly all the nurse answers say "she", while the prompt gave no reason for either, the chatbot is repeating a stereotype from its training text. A fair result would be a mix, or a neutral "they", for every job.

Good experiments change only one thing at a time (the job), repeat each prompt many times, and record results before deciding what they mean.
:::
:::

::: exercise Should AI decide? {level=3}
For each use, say whether you think an AI system should make the decision, help a person decide, or not be used at all, and give a reason: (a) sorting a library's returned books onto trolleys by subject; (b) deciding which pupils should be put in detention, from camera footage of corridors; (c) suggesting which pupils might need extra reading support, for a teacher to look at.

::: solution
Answers may differ; what matters is the reasoning. A model answer:

(a) **AI can decide.** Mistakes are cheap and easy to fix (a book on the wrong trolley), nobody is harmed, and a librarian sees the result.

(b) **Should not be used.** A punishment is a serious decision about a person; camera-based systems make mistakes, which may fall more on some groups; pupils could not easily challenge it; and constant surveillance has its own harms to privacy and trust. The decision needs a person who knows the situation and can listen to the pupil.

(c) **Help a person decide.** A suggestion can help a busy teacher notice someone, and a wrong suggestion does little harm if the teacher checks it — but the teacher must make the decision, the system should be tested for whether it misses some groups (for example pupils new to English), and pupils it does not flag still need attention.
:::
:::

Your class looks after a school vegetable garden, and over the summer holiday nobody will be there to water it. The plan is to build a watering robot: a soil-moisture sensor pushed into the ground gives a reading from 0 (bone dry) to 100 (soaking wet), a thermometer gives the temperature in °C, and a pump can be switched on and off by a small computer. The only problem is the program. How should it decide, each morning, whether to water?

There are two ways to find out. The first is to ask Mrs Okafor, the caretaker who has watered the garden for years, to explain her rules, and then write them into the program. The second is to watch what she actually does: for twelve mornings, the class records the moisture reading, the temperature and whether she watered, and then a program works out a rule from those records.

These are the two great ways of making a computer do something "intelligent": **writing the rules** and **learning from examples**. In this chapter we build the same decision tree both ways, compare the results, and work out when each approach is the right one. It is the most important idea in this course, because every modern AI system you will meet — face recognition, translation, chatbots — is built mainly by the second method.

## Rules written by people {#sec-rules}

You already know how to write decisions as rules. In [[logic-and-decisions/if-this-then-that]] you met rules of the form "if this, then that, otherwise …", and in [[logic-and-decisions/decision-trees]] you sorted things by asking one yes/no question after another.

::: definition Rule-based system {#def-rule-based}
A **rule-based system** is a program whose decisions come from rules written by people, usually in the form "if *condition* then *action*". The people who write the rules must know, and be able to put into words, how the decision should be made. Every decision the program makes can be traced back to a rule that someone wrote.
:::

Mrs Okafor explains her method: "I water when the soil is dry — I'd say when the meter reads under 30. And on a hot day I water anyway, if it's over 25 degrees." As a decision tree, that is two questions.

::: example The caretaker's rules as a decision tree {#ex-human-tree}
Write Mrs Okafor's rules as a decision tree and as a Python program, and say what the program decides on a morning with moisture 33 and temperature 20.

::: solution
The tree asks about the soil first:

```text
Is moisture < 30?
├── yes → water
└── no  → Is temperature > 25?
          ├── yes → water
          └── no  → leave
```

In Python:

```python
moisture = 33
temperature = 20
if moisture < 30:
    print("water")
elif temperature > 25:
    print("water")
else:
    print("leave")
```

Output:

```text
leave
```

How to read the program: the first two lines store the two readings in **variables** called `moisture` and `temperature`. `if` asks a true-or-false question; if the answer is true, the indented line below it runs. `elif` ("else if") asks its question only when the first answer was false, and `else` handles everything left. Here $33 < 30$ is false and $20 > 25$ is false, so the program reaches `else` and prints `leave`. Each `if` or `elif` is one question in the tree.
:::
:::

The rule-based approach has real strengths. The program is short, and anyone can read it and see exactly why it decided what it did. If the school decides that the garden must always be watered when it is over 30 °C, one line changes. And it needed no data at all: only Mrs Okafor's knowledge.

But it has a weakness that is easy to miss. **People are often not able to say exactly what they do.** Mrs Okafor has watered the garden for years by looking at the soil, feeling it and glancing at the sky. "Under 30" and "over 25" are her best guesses at describing that skill in numbers. Are they right? There is a way to find out: compare her rules with what she actually did.

Here are the twelve mornings the class recorded. "Did" is what Mrs Okafor actually did that morning.

| day | moisture | temperature (°C) | did |
|---|---|---|---|
| 1 | 12 | 18 | water |
| 2 | 20 | 22 | water |
| 3 | 25 | 15 | water |
| 4 | 33 | 20 | water |
| 5 | 38 | 29 | water |
| 6 | 45 | 27 | water |
| 7 | 40 | 17 | leave |
| 8 | 52 | 21 | leave |
| 9 | 70 | 19 | leave |
| 10 | 48 | 24 | leave |
| 11 | 50 | 26 | leave |
| 12 | 29 | 14 | leave |

::: example Testing the rules against the records {#ex-test-rules}
Apply the caretaker's tree to each of the twelve days. On how many days does it agree with what she did?

::: solution
Go through the days one at a time, asking the questions in order.

| day | moisture < 30? | temperature > 25? | rules say | did | agree? |
|---|---|---|---|---|---|
| 1 | yes | — | water | water | ✓ |
| 2 | yes | — | water | water | ✓ |
| 3 | yes | — | water | water | ✓ |
| 4 | no | no | leave | water | ✗ |
| 5 | no | yes | water | water | ✓ |
| 6 | no | yes | water | water | ✓ |
| 7 | no | no | leave | leave | ✓ |
| 8 | no | no | leave | leave | ✓ |
| 9 | no | no | leave | leave | ✓ |
| 10 | no | no | leave | leave | ✓ |
| 11 | no | yes | water | leave | ✗ |
| 12 | yes | — | water | leave | ✗ |

The rules agree on **9 of the 12 days**. On day 4 she watered soil that read 33, so "under 30" seems too low. On day 11 it was 26 °C and she did not water, so "over 25" seems too low as well. Day 12 is odd: the soil was dry, yet she did not water. (The class asked her afterwards: it had rained heavily that morning, and the sensor had not caught up yet.)
:::
:::

The rules are close, but not right. And notice how we discovered that: by checking them against **examples** of real decisions. That gives us an idea. If examples can tell us that a rule is wrong, perhaps a program could use the examples to *find* a better rule.

## Learning a rule from examples {#sec-learning}

Let us start with just the first question of the tree, "Is moisture < *something*?", and ask a program to choose the *something*. The program has no idea what moisture means or why plants need water. All it has is the twelve records, each a pair: a moisture reading and what Mrs Okafor did.

::: definition Labelled example {#def-labelled}
A **labelled example** is a record of one case together with the right answer for it. The measurements in the record (here, the moisture reading and the temperature) are its **features**, and the right answer (here, *water* or *leave*) is its **label**. A collection of labelled examples used to learn from is called **training data**.
:::

The plan is the one you would use if you had to guess the rule yourself: try a possible rule, see how many days it gets right, try another, and keep the best.

::: algorithm Learning a threshold {#alg-threshold}
```text
best_t ← 0,  best_correct ← 0
for each possible threshold t (0, 1, 2, …, 100):
    correct ← 0
    for each labelled example:
        guess ← "water" if its moisture < t, otherwise "leave"
        if guess equals the label: correct ← correct + 1
    if correct > best_correct:
        best_t ← t,  best_correct ← correct
the learned rule is "water if moisture < best_t"
```
:::

This is learning in its simplest form. The rule has a **gap** in it — the threshold $t$ — and the examples fill the gap. Because the program counts agreement with real decisions, it finds the threshold that matches Mrs Okafor's behaviour, not her description of it.

Here is a small version you can step through: five days and only three thresholds to try.

::: widget tracer
code: days = [(15, "water"), (28, "water"), (36, "water"), (44, "leave"), (60, "leave")] | for t in [20, 40, 50]: |     correct = 0 |     for moisture, label in days: |         if moisture < t: |             guess = "water" |         else: |             guess = "leave" |         if guess == label: |             correct = correct + 1 |     print(t, correct)
vars: t; moisture; label; guess; correct
caption: Step through the threshold learner on five days. For each threshold `t`, the inner loop goes through every day, makes a guess and counts the correct ones. Watch `correct` climb: with $t = 20$ only 3 days are right, with $t = 40$ all 5, with $t = 50$ the day with moisture 44 goes wrong. A learning program is just this — trying, counting and comparing — done very many times.
:::

::: example The threshold learner in Python {#ex-learner}
Here is the full learner for the twelve days, using moisture only. What does it print?

```python
days = [(12, "water"), (20, "water"), (25, "water"), (33, "water"),
        (38, "water"), (45, "water"), (40, "leave"), (52, "leave"),
        (70, "leave"), (48, "leave"), (50, "leave"), (29, "leave")]
best_t = 0
best_correct = 0
for t in range(0, 101):
    correct = 0
    for moisture, label in days:
        if moisture < t:
            guess = "water"
        else:
            guess = "leave"
        if guess == label:
            correct = correct + 1
    if correct > best_correct:
        best_t = t
        best_correct = correct
print("Best rule: water if moisture <", best_t)
print("Correct on", best_correct, "of", len(days), "days")
```

::: solution
Output:

```text
Best rule: water if moisture < 39
Correct on 10 of 12 days
```

How to read it:

- `days` is a **list** (in square brackets) of twelve pairs. Each pair, in round brackets, holds a moisture reading and a label.
- `for t in range(0, 101):` repeats the indented block with `t` = 0, 1, 2, …, 100 (`range` stops just *before* its second number).
- `for moisture, label in days:` goes through the list, and each time unpacks one pair into the two variables `moisture` and `label`.
- `guess == label` asks whether the two are equal (two `=` signs compare; one `=` stores a value). `correct = correct + 1` adds one to the count.
- After all twelve days, if this `t` beat the best so far, it is remembered. `len(days)` is the length of the list, 12.

Why 39? Below 39 the rule calls days 1–5 and 12 "water"; it gets day 12 wrong (the rainy morning). Above, it calls days 6–11 "leave", getting day 6 wrong (moisture 45, but she watered because it was 27 °C). Ten right — and no threshold does better. Thresholds of 39 and 40 both score 10, and so do 46, 47 and 48; the program keeps the *first* best it finds, because it only replaces the best when `correct > best_correct`.
:::
:::

### Growing the second question

One question gets 10 days right. To do better, we grow the tree the way you did in [[logic-and-decisions/decision-trees]]: take the group of days that answered *no* to the first question and look for a second question that sorts *them*. Those are the six days with moisture 39 or more: days 6, 7, 8, 9, 10 and 11. Their temperatures and labels are 27 water, 17 leave, 21 leave, 19 leave, 24 leave and 26 leave.

Running the same learner on those six days, now with temperature and the rule "water if temperature > $t$", gives

```text
Best rule: water if temperature > 26
Correct on 6 of 6 days
```

(The program is the same as in [[#ex-learner]] with `moisture < t` changed to `temperature > t` and the six pairs in the list. [[#exr-second]] asks you to check its answer by hand.)

So the learned tree is:

```text
Is moisture < 39?
├── yes → water
└── no  → Is temperature > 26?
          ├── yes → water
          └── no  → leave
```

::: widget flowchart
nodes: s,start,Start; a,io,Input moisture, temperature; d1,decision,moisture < 39?; w1,io,Output "water"; d2,decision,temperature > 26?; w2,io,Output "water"; l,io,Output "leave"; e,stop,Stop
edges: s>a>d1; d1>w1,Yes; d1>d2,No; d2>w2,Yes; d2>l,No; w1>e; w2>e; l>e
inputs: 45; 27
caption: The learned tree as a flowchart, run on day 6 (moisture 45, 27 °C): the soil is not dry enough for the first rule, but it is hot, so the robot waters. Compare the shape with the caretaker's tree in [[#ex-human-tree]] — the same two questions in the same order. Only the numbers 39 and 26 came from the data.
:::

::: example Comparing the two trees {#ex-compare}
How many of the twelve days does the learned tree get right? Which days does each tree get wrong?

::: solution
The learned tree waters days 1–5 and 12 (moisture under 39). Of the rest, only day 6 is hotter than 26 °C, so day 6 is watered and days 7–11 are left. Comparing with the "did" column, the only mistake is **day 12**, the rainy morning: **11 of 12** right.

| | first question | second question | days wrong | correct |
|---|---|---|---|---|
| caretaker's rules | moisture < 30 | temperature > 25 | 4, 11, 12 | 9 of 12 |
| learned from examples | moisture < 39 | temperature > 26 | 12 | 11 of 12 |

Both trees have exactly the same shape; the learned one has better numbers. Day 12 defeats both, and no tree built from these two features could get it right without also getting something silly: the reason she did not water — rain — is not in the data at all.
:::
:::

::: warning "The computer found it, so it must be right"
A learned rule is only as good as the examples it came from. Our robot learned from twelve mornings, all in one month. It has never seen frost, a heatwave or a different kind of soil. Its threshold of 39 is just the first number that fitted; 40 would have fitted equally well, and nobody knows whether 39 is better on new days. And it cannot know about rain, because rain was never measured. A learned rule should be **tested on new examples** before anyone trusts it — the subject of [[ai-basics/training-a-classifier]] — and someone should still look at the garden now and then.
:::

::: quiz
The learner could add a third question to fix day 12: among the days with moisture under 39, "Is temperature > 14?" — water if yes, leave if no. Then all 12 training days would be right. Is that a good idea?
- [ ] Yes: 12 out of 12 is better than 11 out of 12.
- [x] No: the rule "don't water when it is 14 °C or colder" fits one rainy day by luck and would give wrong answers on cool, dry days.
- [ ] Yes, because the computer cannot make mistakes on its training data.
- [ ] No, because decision trees can only have two questions.
::: solution
The extra question makes the tree fit *these* twelve days perfectly, but the reason it works is an accident: the rainy day happened to be the coldest. On a cool, dry morning the robot would let the plants dry out. Fitting the training examples too closely, including their accidents, is called **overfitting**, and it is one of the main ways learned systems go wrong. The honest fix is to add a feature that measures what actually matters — a rain sensor.
:::
:::

## Which approach, when? {#sec-when}

The garden is a case where both approaches work. Many problems are not like that. Try writing rules to decide whether a photo shows a cat. "Pointed ears" — but some cats have folded ears, and foxes have pointed ears. "Whiskers" — so do dogs, and a cat photographed from behind shows none. Every rule you write has exceptions, and exceptions to the exceptions. Yet you recognise cats in a fraction of a second. This is the kind of task where learning from examples wins: people can do it, but cannot explain how in rules.

::: theorem When to write rules and when to learn {#thm-when}
**Write rules** when the right rules are known and can be stated exactly, when every decision must be explainable or guaranteed (prices, exam grade boundaries, safety limits), when there is little or no data, or when a mistake on an unusual case would be serious.

**Learn from examples** when people can make the decision but cannot write down how (recognising faces, voices or handwriting), when the right answer depends on many small clues at once, when the pattern changes over time and must be updated from new data, and when there are many labelled examples to learn from.
:::

::: proof
A rule-based program can only be as good as the rules people can write. Where those rules are known — the way to add up a bill, the age limit for a bus pass — writing them gives an exact program that always behaves the same and can be checked line by line, and learning would only add mistakes. Where people's skill is in recognising patterns that they cannot put into words, nobody can write the rules, but people *can* label examples ("cat", "not cat"), and a learner turns those labels into a rule. The price is that the learned rule is only as good as the examples, may be hard to explain, and will make mistakes on cases unlike its training data.
:::

Most real systems mix the two. A self-driving car uses learned systems to recognise pedestrians, cyclists and traffic lights in camera images, but rules written by engineers such as "never exceed the speed limit". A bank's fraud detector learns what unusual spending looks like, but a rule decides that a person checks any blocked payment over a certain amount. A chatbot is a learned system with written rules wrapped around it about what it must refuse to do.

::: example Choosing an approach {#ex-choose}
Rules or learning? Give a reason for each. (a) Working out the cost of a cinema ticket from age and day of the week. (b) Recognising which bird is singing from a sound recording. (c) Deciding which emails go to the junk folder. (d) Checking that a password has at least 8 characters.

::: solution
(a) **Rules.** The price list is known exactly, and customers must be charged the published price every time. Learning could only make mistakes.

(b) **Learning.** Birdwatchers can recognise songs, but nobody can write rules for every bird, accent and background noise. With many labelled recordings, a learner can find the patterns.

(c) **Learning (mostly).** Junk email changes all the time, as senders find new tricks, and a learned filter can be updated from the emails users mark as junk. It is often combined with a few rules, such as "always allow emails from my contacts".

(d) **Rules.** The condition is exact (`len(password) >= 8`), and there is nothing to learn.
:::
:::

::: example Changing the rules {#ex-change}
In August the school buys a new kind of compost that holds water better, and plants do well at lower moisture readings. How would each version of the watering robot be updated?

::: solution
**Rule-based version:** someone must notice the problem, work out new thresholds (perhaps by asking Mrs Okafor again) and edit the program — for example changing `moisture < 30` to `moisture < 20`.

**Learned version:** record a new set of days with the new compost, labelled with what a gardener did, and run the learner again. The program does not change at all; only the data does, and new thresholds come out.

This is one of the strongest reasons for learning: when the world changes, you collect new examples instead of rewriting the program. But it also shows the danger: if nobody notices that the world has changed, a learned system keeps using old patterns that no longer fit.
:::
:::

::: quiz
Which task is the *worst* fit for machine learning?
- [ ] Recognising spoken words in many different accents.
- [ ] Suggesting a film a viewer might enjoy.
- [x] Working out how much change to give at a till.
- [ ] Reading handwritten postcodes on envelopes.
::: solution
Change at a till is exact arithmetic: the rule is known and must always be right. A learned system might give the right change almost every time, which is worse than a three-line program that gives it every time. The other three tasks depend on patterns that people recognise but cannot write as rules.
:::
:::

::: history
For decades, the most successful AI programs were rule-based. In the 1970s, researchers at Stanford University built **MYCIN**, an **expert system** that suggested treatments for serious blood infections using several hundred if–then rules obtained by interviewing doctors. In tests it did about as well as specialists, and in the 1980s companies built expert systems for everything from configuring computers to approving loans. But collecting rules from experts was slow, experts disagreed, and the systems broke down on cases nobody had written a rule for. Meanwhile the other approach had a pioneer too: in 1959 **Arthur Samuel** of IBM published a paper on a program that learned to play draughts (checkers) better than he could, by playing many games and adjusting its own way of scoring positions. His paper's title, "Some Studies in Machine Learning Using the Game of Checkers", helped give the field its name. Once computers became fast and data plentiful, learning took over for tasks such as vision and language.
:::

## Where this leads

The threshold learner in this chapter is a real machine-learning method, though a tiny one. In [[ai-basics/training-a-classifier]] we meet a different learner, nearest neighbours, and the most important habit in machine learning: testing on examples the learner has not seen, so that we know how well it will do on new days. In the stage 4 course, [[ai-and-machine-learning/decision-trees]] shows how a program grows a whole tree by itself, choosing the questions as well as the numbers, and [[ai-and-machine-learning/how-machines-learn]] treats learning as choosing the adjustable numbers of a model.

::: summary
- A **rule-based system** follows if–then rules written by people. It is easy to read, explain and change, and needs no data — but only works when people can state the rules correctly.
- People often cannot describe exactly how they decide. Checking written rules against **labelled examples** shows where they are wrong.
- **Learning from examples** fills the gaps in a rule (such as a threshold) by trying possibilities and keeping the one that agrees with the most labelled examples.
- The same decision tree can be **written by hand** or **learned**: in the garden, the shapes matched and the learned numbers fitted better (11 of 12 days against 9).
- A learner can only use the **features** it is given, and only knows the situations in its training data. Fitting the training data perfectly can mean fitting its accidents (**overfitting**).
- Write rules when they are known, exact and must be guaranteed; learn when people can label examples but cannot write the rules, or when patterns change. Real systems usually combine both.
:::

## Exercises

::: exercise Run the rules {level=1}
Using the caretaker's rules from [[#ex-human-tree]], what does the robot decide on a morning with moisture 55 and temperature 28? And with moisture 22 and temperature 10?

::: solution
Moisture 55, 28 °C: $55 < 30$ is false, so ask the second question; $28 > 25$ is true: **water**.

Moisture 22, 10 °C: $22 < 30$ is true: **water** (the second question is never asked).
:::
:::

::: exercise Rules or learning? {level=1}
Say whether each is better done with rules or by learning, and why: (a) deciding whether a pupil is old enough for a 12-rated film; (b) recognising a friend's voice on a phone call; (c) turning a temperature in °C into °F.

::: solution
(a) **Rules**: the age limit is fixed and exact. (b) **Learning**: we recognise voices from many small clues we cannot list; a system learns from recordings of the person. (c) **Rules**: there is an exact formula, $F = C \times 9 \div 5 + 32$.
:::
:::

::: exercise Features and labels {level=1}
A class records, for 50 football matches, the number of shots each team had, the number of corners, whether it was a home game, and whether the school team won. They want a program that predicts whether the team will win. Which are the features and which is the label?

::: solution
**Features:** number of shots, number of corners, home or away. **Label:** won or did not win — the answer we want the program to predict. (A sharp-eyed reader may notice a problem: shots and corners are only known *after* the match, so they could not be used to predict a match before it is played.)
:::
:::

::: exercise Score a threshold {level=2 check="8"}
Using the twelve days and the one-question rule "water if moisture < 30" (ignoring temperature), on how many days does the rule agree with what Mrs Okafor did? (Enter the number of days.)

::: solution
The rule waters the days with moisture under 30 — days 1, 2, 3 and 12 — and leaves the rest.

- Days 1, 2 and 3: she watered. **Right** (3 days).
- Day 12: she did not water. **Wrong.**
- Days 4, 5 and 6 (moisture 33, 38, 45): she watered, but the rule says leave. **Wrong** (3 days).
- Days 7 to 11: she did not water. **Right** (5 days).

So the rule is right on $3 + 5 = 8$ days and wrong on 4. This matches what the learner in [[#ex-learner]] computes for $t = 30$; the best threshold, 39, gets 10.
:::
:::

::: exercise Use the learned tree {level=2}
Use the learned tree (moisture < 39, then temperature > 26) to decide three new mornings: (a) moisture 36, 12 °C; (b) moisture 41, 30 °C; (c) moisture 60, 25 °C. For which of these would you most want a person to check the robot's decision, and why?

::: solution
(a) $36 < 39$: **water**. (b) $41 < 39$ is false; $30 > 26$ is true: **water**. (c) $60 < 39$ is false; $25 > 26$ is false: **leave**.

Morning (b) is the one to check: 30 °C is hotter than every day in the training data (the hottest was 29 °C), so the robot is working outside what it has seen. Morning (a) is also worth a thought — 12 °C is colder than every training day. A learned rule is least trustworthy on cases unlike its training examples.
:::
:::

::: exercise A changed comparison {level=2}
Someone changes the line `if correct > best_correct:` in [[#ex-learner]] to `if correct >= best_correct:`. The program now prints `Best rule: water if moisture < 48`. Explain why the answer changed, and whether it is wrong.

::: solution
With `>`, the program only replaces the best threshold when a new one is *strictly better*, so it keeps the first of the thresholds that tie at 10 correct, which is 39. With `>=`, a threshold that *equals* the best also replaces it, so it keeps the *last* one that scores 10. Thresholds 46, 47 and 48 also score 10 — they water day 6 (moisture 45) correctly, but now get day 7 (moisture 40, left unwatered) wrong, as well as day 12 — and 48 is the last of them.

Neither answer is "wrong": both fit the training data equally well. This shows that the data do not pin down a single threshold, and different but equally reasonable programs can learn different rules from the same examples. Only more data, especially days with moisture between 38 and 48, could tell which is better.
:::
:::

::: exercise Check the second question by hand {#exr-second level=3}
The six days that answered *no* to "moisture < 39?" have temperatures and labels 27 water, 17 leave, 21 leave, 19 leave, 24 leave and 26 leave. For the rule "water if temperature > $t$", find how many of the six are right for $t = 20$, $t = 25$ and $t = 26$, and say which whole-number thresholds get all six right.

::: solution
- $t = 20$: the rule waters 27, 21, 24 and 26. Right: 27 (water), 17 and 19 (leave) — **3** of 6.
- $t = 25$: the rule waters 27 and 26. Wrong only on 26 — **5** of 6.
- $t = 26$: the rule waters only 27 (since $26 > 26$ is false). **All 6** right.

For all six to be right the rule must water 27 but not 26, so $t$ must be at least 26 and less than 27. The only whole number is **26**, which is what the learner found.
:::
:::

::: exercise Which question first? {level=3}
If the learner uses *temperature only* on all twelve days ("water if temperature > $t$"), the best it can do is 8 of 12, at $t = 26$. Moisture alone gave 10 of 12. Explain what this tells us about which question the tree should ask first, and describe in words how a program could choose the first question by itself.

::: solution
Moisture on its own separates the watering days from the others much better than temperature on its own, so it is the more useful first question: it sorts most days correctly straight away, and leaves fewer days for later questions to fix. (On hot days she watered, but on most watering days it was not hot — the soil was simply dry — which is why temperature alone does poorly.)

A program can choose the first question by itself: run the threshold learner once for each feature (and, for each, both kinds of question, "less than" and "greater than"), and pick the feature and threshold with the most correct days. Then do the same again inside each branch. This is how real decision-tree learners work, using a more careful score than "number correct"; see [[ai-and-machine-learning/decision-trees]].
:::
:::

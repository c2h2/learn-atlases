Have you ever played **Twenty Questions**? One player thinks of something, and the others try to guess it by asking questions that can only be answered "yes" or "no". "Is it alive?" "Yes." "Is it an animal?" "Yes." "Does it live in the sea?" "No." "Does it have feathers?" "Yes." … A good player can often find the answer in far fewer than twenty questions, and the trick is choosing *which* question to ask next.

Scientists do the same thing when they name a plant or a beetle they have never seen before. They use a list of yes/no questions, each answer sending them to the next question, until only one name is left. Doctors, help-desk workers and even computers use the same method.

In this chapter we draw these chains of questions as **decision trees**. We follow trees to identify things, build our own, and find out what makes a question a good one.

## Question after question {#sec-tree}

Here is a small zoo of four animals: an **eagle**, a **penguin**, a **shark** and a **cat**. How can a robot zookeeper tell which animal is in front of it, using only yes/no questions?

First it asks "Does it have feathers?". That splits the four animals into two groups: the eagle and the penguin (yes), and the shark and the cat (no). Then it asks one more question in each group. For the birds: "Can it fly?". For the others: "Does it live in water?". After two questions, every animal has been found.

::: definition Decision tree {#def-tree}
A **decision tree** is a diagram that sorts or identifies things by asking **yes/no questions**, one after another. We start at the first question, the **root**. Each answer leads along a **branch** to the next question, or to an answer at the end, called a **leaf**.
:::

It is called a tree because it branches out like one, though we usually draw it upside down, with the root at the top.

::: widget flowchart
nodes: s,start,Start; a,io,Input feathers, flies, water; q1,decision,Does it have feathers? | feathers == "yes"; q2,decision,Can it fly? | flies == "yes"; q3,decision,Does it live in water? | water == "yes"; e1,stop,Eagle; e2,stop,Penguin; e3,stop,Shark; e4,stop,Cat
edges: s>a>q1; q1>q3,No; q1>q2,Yes; q2>e1,Yes; q2>e2,No; q3>e3,Yes; q3>e4,No
inputs: yes; no; yes
caption: The zookeeper's decision tree. The animal it meets has feathers (yes), cannot fly (no) and lives partly in water (yes). Step through: which questions are asked, and which leaf do we reach? Notice that the water question is never asked for this animal.
:::

A decision tree is a flowchart made only of decisions, with no loops. Each leaf is a **different** answer, and there is exactly one path from the root to each leaf.

::: example Following the tree {#ex-follow}
Use the zookeeper's tree for each animal. Which questions are asked, and which leaf is reached?

1. An animal with no feathers that lives on land.
2. An animal with feathers that can fly.

::: solution
1. "Does it have feathers?" No. We follow the No branch to "Does it live in water?" No. We reach the leaf **Cat**. Two questions were asked; the flying question was never asked.
2. "Does it have feathers?" Yes. "Can it fly?" Yes. We reach the leaf **Eagle**. Again two questions; the water question was skipped.

Each animal needs only the questions on its own path. That is what makes a tree quick: you never ask every question.
:::
:::

::: algorithm Following a decision tree {#alg-follow-tree}
1. Start at the root question.
2. Answer it truthfully, yes or no.
3. Follow the branch for your answer.
4. If you reach another question, go back to step 2. If you reach a leaf, the leaf is the answer.
:::

::: warning A tree only knows what it was built for
A **dolphin** comes to the zoo. The robot asks "Does it have feathers?" No. "Does it live in water?" Yes. The leaf says **Shark**! The tree did exactly what it was built to do, but it was built for four animals only, and a dolphin is not one of them. A decision tree can never give an answer that is not one of its leaves.

Questions must also be **exact**, as we learnt in [[logic-and-decisions/true-or-false]]. "Is it big?" is a poor question: is a cat big? To a mouse, yes; to an elephant, no. "Is it longer than one metre?" is a question everyone answers the same way.
:::

## Building a decision tree {#sec-building}

To build a tree, we keep splitting a group into two smaller groups with a question, until every group has just one thing in it.

::: algorithm Building a decision tree {#alg-build}
1. Write down all the things the tree must tell apart.
2. Find a yes/no question that splits them into two groups: the "yes" things and the "no" things. Every thing must have one clear answer.
3. Draw the question, with a Yes branch and a No branch.
4. For each group with more than one thing in it, go back to step 2 and find a question for that group.
5. When a group has only one thing in it, draw a leaf with its name.
6. Check: follow the tree for every thing on your list. Each one must reach its own leaf.
:::

::: example A fruit bowl {#ex-fruit}
Build a decision tree for five fruits: **banana**, **lemon**, **strawberry**, **cherry** and **apple**.

::: solution
Step 1: the list is banana, lemon, strawberry, cherry, apple.

Step 2: we need a first question. "Is it yellow?" splits them into banana and lemon (yes) and strawberry, cherry and apple (no).

Step 4, the yellow group: "Is it long and curved?" Yes: banana. No: lemon. Each group now has one fruit, so we draw leaves.

Step 4, the other group (strawberry, cherry, apple): "Does it have seeds on the outside?" Yes: strawberry. No: cherry and apple. That group still has two fruits, so we need one more question: "Does it grow on a long stalk in pairs?" Yes: cherry. No: apple.

```text
Is it yellow?
├─ Yes: Is it long and curved?
│       ├─ Yes: banana
│       └─ No:  lemon
└─ No:  Does it have seeds on the outside?
        ├─ Yes: strawberry
        └─ No:  Does it grow on a long stalk in pairs?
                ├─ Yes: cherry
                └─ No:  apple
```

Step 6, the check: banana is yellow and curved, lemon is yellow and not curved, strawberry is not yellow and has seeds outside, cherry and apple reach their own leaves through the last question. Five fruits, five leaves.

There are many other good trees. You might start with "Is it red?" instead. A different tree can still be correct, as long as every fruit reaches its own leaf.
:::
:::

::: quiz
A tree must tell apart a ball, a book and a teddy. Which first question does **not** work?
- [ ] Is it round?
- [ ] Does it have pages?
- [x] Is it a toy or a book?
- [ ] Is it soft?
::: solution
"Is it a toy or a book?" does not split the group. Most people hear it as "Which one is it?", which has no yes/no answer. And if we read it as a yes/no question with OR, the answer is yes for all three things (the ball and the teddy are toys, the book is a book), so nothing is split. Each of the other questions splits the three things into a "yes" group and a "no" group.
:::
:::

## Good questions split the group well {#sec-good-questions}

Suppose you are playing "Guess my animal" with eight animals: cat, horse, dolphin, bat, eagle, penguin, shark and frog. Ruby asks "Is it a cat?", then "Is it a horse?", then "Is it a dolphin?" and so on. If she is unlucky, she needs **seven** questions: after seven "no"s, only the frog is left.

Sam asks questions that split the group **in half** every time:

- "Is it a mammal?" (the cat, horse, dolphin and bat are mammals; the eagle, penguin, shark and frog are not) — 4 animals left.
- In each half, one question splits the four into two pairs, and one more splits each pair.

Sam always needs exactly **three** questions, whichever animal it is. Here is his tree. Its left branches are the "yes" answers and its right branches the "no" answers.

::: widget graph
nodes: Mammal?@4,3; Bigger than you?@2,2; Feathers?@6,2; Lives in water?@1,1; Flies?@3,1; Can fly?@5,1; Only in water?@7,1; Dolphin@0.5,0; Horse@1.5,0; Bat@2.5,0; Cat@3.5,0; Eagle@4.5,0; Penguin@5.5,0; Shark@6.5,0; Frog@7.5,0
edges: Mammal?>Bigger than you?; Mammal?>Feathers?; Bigger than you?>Lives in water?; Bigger than you?>Flies?; Feathers?>Can fly?; Feathers?>Only in water?; Lives in water?>Dolphin; Lives in water?>Horse; Flies?>Bat; Flies?>Cat; Can fly?>Eagle; Can fly?>Penguin; Only in water?>Shark; Only in water?>Frog
caption: Sam's tree for eight animals. Left branches mean yes, right branches mean no. Pick any animal at the bottom and count the questions on the way up to the root: it is always three. You can drag the circles about to look at the tree more closely.
:::

Each question can at most **halve** the number of animals still possible. So the best questions are the ones that split the group into two halves of the same size.

::: theorem Each question can double what we can tell apart {#thm-doubling}
With 1 yes/no question we can tell apart at most 2 things. With 2 questions, at most 4. With 3 questions, at most 8. **Every extra question doubles** the number of things we can tell apart.
:::

::: proof
One question has two answers, so it can lead to at most two leaves. Now suppose a tree with some number of questions on every path can tell apart a certain number of things. Add one more question at the end of every path: each old leaf becomes a question with two new leaves, so the number of leaves doubles. Starting from 2 and doubling gives 2, 4, 8, 16, …
:::

| questions | 1 | 2 | 3 | 4 | 5 | 10 | 20 |
|---|---|---|---|---|---|---|---|
| things we can tell apart | 2 | 4 | 8 | 16 | 32 | 1,024 | 1,048,576 |

That is why Twenty Questions is a fair game: twenty well-chosen questions are enough to tell apart more than a million things!

::: example Guess my number from 1 to 16 {#ex-number}
Ali thinks of a whole number from 1 to 16. How many questions do you need to be sure of finding it? Show the questions if the number is 11.

::: solution
Split the numbers in half each time, using "Is it more than …?"

| question | answer | numbers still possible |
|---|---|---|
| Is it more than 8? | yes | 9 to 16 (8 numbers) |
| Is it more than 12? | no | 9 to 12 (4 numbers) |
| Is it more than 10? | yes | 11 or 12 (2 numbers) |
| Is it more than 11? | no | 11 |

The number is **11**, found with **4** questions. Each question halves what is left: 16, 8, 4, 2, 1. By the doubling rule, 4 questions can tell apart 16 things, so 4 questions are always enough for any number from 1 to 16, and 3 would not always be enough, because 3 questions can only tell apart 8 things.
:::
:::

::: example One at a time {#ex-one-at-a-time}
How many questions does Ruby's way ("Is it a cat?", "Is it a horse?", …) need for 16 numbers, in the worst case?

::: solution
Ruby asks "Is it 1?", "Is it 2?", and so on. If the number is 16 she hears "no" fifteen times. After "Is it 15?" gets a no, she knows it must be 16 without asking. So she needs **15** questions in the worst case, compared with 4 for halving. The halving way wins by a long way, and the more things there are, the bigger its lead.
:::
:::

::: quiz
With the halving method, how many yes/no questions are always enough to find a number from 1 to 32?
- [ ] 4
- [x] 5
- [ ] 16
- [ ] 31
::: solution
Each question halves the numbers left: 32, 16, 8, 4, 2, 1. That is **5** questions. Also, by the doubling rule, 5 questions can tell apart 32 things.
:::
:::

## Decision trees in computers {#sec-computers}

Decision trees are not just a game. Computers use them all the time.

- A **help page** asks: "Is your printer switched on? Is the light green? Is there paper in the tray?" Each answer leads to the next question or to a fix.
- An **email program** might decide whether a message is junk with questions such as "Is the sender in your address book?" and "Does it ask for a password?".
- **Science keys** help you name a leaf, an insect or a bird by its features.

Sometimes people write the questions in a tree. But computers can also **build trees for themselves** from thousands of examples, by trying many possible questions and keeping the ones that split the examples best. You will see this in [[ai-basics/rules-versus-learning]], where a garden robot learns its own tree for when to water the plants.

::: history
Naturalists have used yes/no questions to name living things for more than two hundred years. In **1778**, the French naturalist **Jean-Baptiste Lamarck** published a book about the plants of France that helped readers name a plant by making one choice after another between two descriptions. This kind of guide, called a **dichotomous key** ("dichotomous" means "cut in two"), is still used in science lessons and by naturalists today.

In the twentieth century, Twenty Questions became a popular radio and television game, and from the 1960s onwards computer scientists began to write programs that grow decision trees from examples.
:::

## Try it yourself

**Twenty Questions, with a tally.** Play Twenty Questions with someone at home. Keep a tally of how many questions it takes. Afterwards, look at your questions: which ones split the possibilities in half, and which ones only ruled out one thing?

**A key for your toys.** Choose eight toys or objects and lay them on the table. Build a decision tree on a big sheet of paper that tells them all apart. Can you do it with only three questions on every path? Then hide one of the toys and ask someone to find out which is missing by following your tree.

## Where this leads

Decision trees bring together everything so far: exact yes/no questions from [[logic-and-decisions/true-or-false]], rules from [[logic-and-decisions/if-this-then-that]] and diamonds from [[logic-and-decisions/flowcharts]]. In [[logic-and-decisions/truth-tables]] we list every combination of answers, so that no case is forgotten. The halving trick returns as **binary search** in [[algorithms-1/binary-search]], and computers that learn their own trees appear in [[ai-basics/rules-versus-learning]] and [[ai-basics/training-a-classifier]].

::: summary
- A **decision tree** asks yes/no questions one after another. It starts at the **root**, follows **branches** and ends at a **leaf**, which is the answer.
- To follow a tree, answer each question and follow the branch for your answer until you reach a leaf.
- To build a tree, keep splitting each group with a question until every group has one thing in it. Then check every thing reaches its own leaf.
- Questions must be exact and must have a yes/no answer for every thing in the group.
- A tree can only give the answers on its leaves: it knows nothing else.
- Good questions split a group in half. Each extra question **doubles** the number of things we can tell apart: 3 questions for 8 things, 4 for 16, 20 for over a million.
:::

## Exercises

::: exercise Follow the tree {level=1}
Use the zookeeper's tree from [[#sec-tree]]. Which leaf do you reach for an animal that has no feathers and lives in water? How many questions were asked?

::: solution
"Does it have feathers?" No. "Does it live in water?" Yes. The leaf is **Shark**, after **2** questions.
:::
:::

::: exercise Count the leaves {level=1 check="5"}
How many leaves does the fruit tree in [[#ex-fruit]] have? (Enter the number.)

::: solution
One leaf for each fruit: banana, lemon, strawberry, cherry and apple. That is **5** leaves.
:::
:::

::: exercise Good tree questions {level=1}
Which of these can be used as a question in a decision tree? Explain.

1. Does it have wheels?
2. What colour is it?
3. Is it nice?
4. Does it weigh more than 1 kilogram?

::: solution
1. **Yes**: it has a yes/no answer that everybody agrees on.
2. **No**: the answer is a colour, not yes or no.
3. **No**: it is an opinion, so different people will answer differently.
4. **Yes**: yes/no, and exact.
:::
:::

::: exercise Shapes {level=2}
Build a decision tree for four shapes: a **circle**, a **square**, a **triangle** and a **rectangle that is not a square**. Use exactly two questions on every path.

::: solution
To use exactly two questions on every path, the first question must split the shapes **2 and 2**. "Does it have four sides?" Yes: square, rectangle. No: circle, triangle. Then "Are all the sides the same length?" splits square (yes) from rectangle (no), and "Does it have corners?" splits triangle (yes) from circle (no).

```text
Does it have four sides?
├─ Yes: Are all the sides the same length?
│       ├─ Yes: square
│       └─ No:  rectangle
└─ No:  Does it have corners?
        ├─ Yes: triangle
        └─ No:  circle
```
:::
:::

::: exercise Halving to 32 {level=2 check="5"}
Zara thinks of a whole number from 1 to 32. You find it by halving. The number is 21. Write down your questions and answers. How many questions did you need? (Enter the number.)

::: solution
| question | answer | still possible |
|---|---|---|
| More than 16? | yes | 17–32 |
| More than 24? | no | 17–24 |
| More than 20? | yes | 21–24 |
| More than 22? | no | 21–22 |
| More than 21? | no | 21 |

**5** questions. 32, 16, 8, 4, 2, 1: five halvings.
:::
:::

::: exercise One at a time {level=2 check="5"}
Ruby must find which of **six** animals her friend is thinking of, asking "Is it a …?" about one animal at a time. In the worst case, how many questions does she need? (Enter the number.)

::: solution
If she is unlucky, the first five answers are all "no". Then only one animal is left, and she knows which it is without asking. So the worst case is **5** questions. (With halving, 3 questions would always be enough, because 3 questions can tell apart up to 8 things.)
:::
:::

::: exercise How many questions? {level=3 check="10"}
A game has 1,000 different picture cards. What is the smallest number of yes/no questions that is always enough to find any card, if every question is a good one? (Enter the number.)

::: solution
Keep doubling: 1 question tells apart 2 cards, 2 questions 4 cards, then 8, 16, 32, 64, 128, 256, 512, and with 10 questions, 1,024. Nine questions can only tell apart 512 cards, which is not enough for 1,000. Ten questions can tell apart 1,024, which is enough. So the answer is **10**.
:::
:::

::: exercise Fix the robot {level=3}
The zookeeper's tree gives the wrong answer for a dolphin (see the warning in [[#sec-tree]]). Change the tree so that it can tell apart **five** animals: eagle, penguin, shark, cat and dolphin. Change as little as you can.

::: solution
The dolphin ends up at the Shark leaf, so we replace that leaf with a new question that splits shark from dolphin. A good one is "Does it breathe air?" (dolphins come up to breathe; sharks breathe through gills).

```text
Does it have feathers?
├─ Yes: Can it fly?
│       ├─ Yes: eagle
│       └─ No:  penguin
└─ No:  Does it live in water?
        ├─ Yes: Does it breathe air?
        │       ├─ Yes: dolphin
        │       └─ No:  shark
        └─ No:  cat
```

Now five animals reach five different leaves. Notice that the dolphin and the shark need three questions while the others need two: the tree is no longer perfectly balanced, but it is correct.
:::
:::

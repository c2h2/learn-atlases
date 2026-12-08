Let's play a guessing game. A grown-up thinks of an animal and keeps it secret. You can ask questions, but the grown-up may only answer **yes** or **no**.

"Does it have legs?" Yes. "Does it have feathers?" No. "Does it say woof?" Yes! "Is it a dog?" Yes!

Four questions, and you found it. How did that work? Each answer threw away lots of animals at once. "Has legs: yes" threw away every fish and every snake. "Feathers: no" threw away every bird. In this lesson we learn to ask questions like that, the kind that find one thing out of many. Computers use them all the time.

## Questions with two answers {#sec-yesno}

::: definition Yes-or-no question {#def-yesno}
A **yes-or-no question** is a question with only two answers: **yes** or **no**. "Is it red?" is a yes-or-no question. "What colour is it?" is not, because it has lots of answers.
:::

A yes-or-no question **sorts**. Everything that gets a yes goes in one group, and everything that gets a no goes in the other group. In [[patterns-and-pictures/sorting-into-groups]] we sorted things into groups with a rule; a yes-or-no question is a rule with exactly two groups.

::: example Is it a yes-or-no question? {#ex-which}
Which of these are yes-or-no questions?

1. Is it bigger than a cat?
2. How many legs does it have?
3. Can it swim?
4. Where does it live?

::: solution
1. **Yes-or-no.** It is bigger than a cat, or it is not.
2. **Not yes-or-no.** The answer is a number: 0, 2, 4, 6, 8 …
3. **Yes-or-no.** It can swim, or it cannot.
4. **Not yes-or-no.** The answer could be the sea, a farm, a jungle …

We can turn question 2 into a yes-or-no question: "Does it have **four** legs?" And question 4: "Does it live in the **sea**?"
:::
:::

## Good questions split the group {#sec-split}

Some questions help a lot and some help only a little. Let's see why.

::: example Two questions about fruit {#ex-fruit}
The secret is one of these four fruits: banana, lemon, apple, grape. Which question helps more: "Is it a banana?" or "Is it yellow?"

::: solution
Let's see what is left after each answer.

"Is it a banana?"

- If the answer is yes: banana. Found it!
- If the answer is no: lemon, apple, grape. **Three** fruits still left.

"Is it yellow?"

- If the answer is yes: banana, lemon. **Two** left.
- If the answer is no: apple, grape. **Two** left.

"Is it a banana?" is lucky if the answer is yes, but most of the time the answer will be no, and we still have three fruits. "Is it yellow?" always leaves only two. It splits the group in **half**. That is the better question.
:::
:::

::: theorem A good question splits in half {#thm-half}
The best yes-or-no question splits the things that are left into two groups of the **same size** (or nearly the same size). Then, whatever the answer, half of the things are thrown away.
:::

::: proof
After the answer, we keep only one of the two groups. If one group is big and one is small, we might be unlucky and keep the big one. If both groups are the same size, we always keep only half, whatever the answer.
:::

::: warning A question everyone answers the same way
Imagine all the secret things are animals, and you ask "Is it an animal?" The answer is yes, of course. You have used up a question and learned nothing! A question only helps if some things get a yes and some get a no.

Watch out for unclear questions too. "Is it a nice animal?" Some people say yes and some say no, so the answer does not tell you anything sure.
:::

## Finding one thing out of many {#sec-find}

Now we put the questions together. Ask one question. Put away everything that does not fit the answer. Then ask another question about what is left. Keep going until only one thing is left.

::: algorithm Guessing with yes-or-no questions {#alg-guess}
1. Look at all the things that are still left.
2. Think of a yes-or-no question that splits them into two groups of about the same size.
3. Ask the question.
4. Put away every thing that does not fit the answer.
5. If only one thing is left, that is the secret! Otherwise, go back to step 1.
:::

::: example Who is it? {#ex-who}
Eight children are on cards. Each child does or does not wear **glasses**, does or does not wear a **hat**, and has **curly** or straight hair.

| child | glasses? | hat? | curly hair? |
|---|---|---|---|
| Ava | yes | yes | yes |
| Ben | yes | yes | no |
| Cara | yes | no | yes |
| Dev | yes | no | no |
| Eli | no | yes | yes |
| Fay | no | yes | no |
| Gus | no | no | yes |
| Hana | no | no | no |

A grown-up picks a secret card. You ask: "Glasses?" No. "Hat?" Yes. "Curly hair?" No. Who is it?

::: solution
We follow [[#alg-guess]] and put away cards after each answer.

| question | answer | cards still left |
|---|---|---|
| (start) | | all 8 |
| Glasses? | no | Eli, Fay, Gus, Hana: 4 |
| Hat? | yes | Eli, Fay: 2 |
| Curly hair? | no | Fay: 1 |

It is **Fay**. Each question split what was left exactly in half: 8, then 4, then 2, then 1. Three questions were enough to find one card out of eight.
:::
:::

::: example One name at a time {#ex-slow}
Now play again with the same eight cards, but only ask about names: "Is it Ava?", "Is it Ben?", and so on, in order. If the secret is Hana, how many questions do you ask?

::: solution
"Is it Ava?" No. "Ben?" No. "Cara?" No. "Dev?" No. "Eli?" No. "Fay?" No. "Gus?" No. That is 7 questions, and now only Hana is left, so we know it is Hana without asking.

**Seven** questions, instead of three. Each name question puts away only one card. Good questions put away half the cards each time.
:::
:::

::: quiz
These are the things that are left: a cat, a dog, a hen and a duck. Which question splits them in half?
- [ ] Is it a cat?
- [x] Does it have feathers?
- [ ] Is it an animal?
::: solution
"Does it have feathers?" gives yes for the hen and the duck, and no for the cat and the dog: two and two. "Is it a cat?" will mostly leave three animals, and "Is it an animal?" gets a yes for all four, so it puts away nothing.
:::
:::

## Question trees {#sec-tree}

We can write down all our questions as a picture. The first question is at the top. A **yes** arrow and a **no** arrow come out of it. Each arrow leads to the next question, and at the very end of each path is an answer.

::: definition Question tree {#def-tree}
A **question tree** is a picture of yes-or-no questions joined by arrows. You start at the top question, follow the yes or no arrow for each answer, and arrive at one answer at the end. Computer scientists call it a **decision tree**.
:::

It is called a tree because it branches like a tree, but upside down, with the trunk at the top!

::: widget flowchart
nodes: s,start,Start; a,io,Input yellow; q1,decision,Is it yellow? | yellow == "yes"; b,io,Input long; q2,decision,Is it long? | long == "yes"; c,io,Input big; q3,decision,Is it bigger than an egg? | big == "yes"; f1,stop,Banana; f2,stop,Lemon; f3,stop,Apple; f4,stop,Grape
edges: s>a>q1; q1>b,Yes; q1>c,No; b>q2; q2>f1,Yes; q2>f2,No; c>q3; q3>f3,Yes; q3>f4,No
inputs: no; yes
caption: A question tree for the four fruits. Each Input box is where the computer hears your answer, yes or no. Step through it: the secret fruit is not yellow (no) and is bigger than an egg (yes). Which fruit do we reach? Then put your finger on Start and follow the arrows for a lemon. Each fruit has its own path, and every path asks two questions.
:::

::: example Making a question tree {#ex-make}
Make a question tree for four animals: a dog, an owl, a fish and a bee.

::: solution
First we need a question that splits the four in half. "Does it live in water?" gives only the fish: one and three, not a good split. "Can it fly?" gives the owl and the bee for yes, and the dog and the fish for no. Two and two!

Now each half needs one more question.

- Owl or bee? "Does it have feathers?" Yes: **owl**. No: **bee**.
- Dog or fish? "Does it have legs?" Yes: **dog**. No: **fish**.

Written out, the tree is:

```text
Can it fly?
  yes: Does it have feathers?
         yes: owl
         no:  bee
  no:  Does it have legs?
         yes: dog
         no:  fish
```

Every animal is at the end of its own path, and every path asks two questions.
:::
:::

::: intuition For the grown-up
Halving with each question is one of the most powerful ideas in computing. With 8 things you need 3 good questions; with 16, 4; with 1,000, only 10, because each question doubles how many things you can tell apart. Children meet this again as binary search ("I'm thinking of a number from 1 to 100") in [[everyday-algorithms]], and as decision trees in [[logic-and-decisions]]. In guessing games, praise questions that split the group well, not just lucky guesses.
:::

::: history
The board game **Guess Who?** was first sold in **1979**. Each player has a board of faces and asks yes-or-no questions such as "Does your person wear glasses?" to find the other player's secret face. The best players ask questions that split the faces still standing in half, exactly as in [[#ex-who]].
:::

## Try it yourself

**Twenty questions.** Think of an animal, a toy or a food. Your grown-up asks yes-or-no questions, and you only answer yes or no. Count the questions. Then swap. Who found it with fewer questions?

**Face cards.** Draw eight faces on cards: some with glasses, some with hats, some smiling. Play the game from [[#ex-who]] with your own cards.

**A toy tree.** Pick four toys. Make a question tree for them on a big sheet of paper, with arrows. Ask someone to think of one toy and follow your tree to find it.

## Where this leads

In [[patterns-and-pictures/pictograms-and-counts]] we ask a question to lots of people and count the answers. Choosing with *if* and *otherwise* is in [[first-algorithms/choosing-paths]]. Question trees come back as decision trees in [[logic-and-decisions]], and halving to find a number fast is in [[everyday-algorithms]].

::: summary
- A **yes-or-no question** has only two answers, so it sorts things into two groups.
- The best question splits the things that are left into two groups of the same size.
- A question that everyone answers the same way tells you nothing.
- To find one secret thing, keep asking good questions and putting away what does not fit.
- 2 good questions are enough for 4 things, and 3 are enough for 8.
- A **question tree** shows all the questions and arrows, with one answer at the end of each path.
:::

## Exercises

::: exercise Yes or no? {level=1}
Which of these are yes-or-no questions? "Is it soft?", "What is it called?", "Is it bigger than a book?", "How old are you?"

::: solution
"Is it soft?" and "Is it bigger than a book?" are yes-or-no questions. "What is it called?" and "How old are you?" have many possible answers.
:::
:::

::: exercise The yes group {level=1 check="2"}
Ask "Is it an animal?" about each of these: a cat, a car, a dog, a cup. How many get the answer yes? (Enter the number.)

::: solution
The cat and the dog are animals: **2** things get a yes. The car and the cup get a no.
:::
:::

::: exercise Follow the answers {level=1}
Use the cards in [[#ex-who]]. The answers are: glasses, yes; hat, no; curly hair, yes. Who is it?

::: solution
Glasses, yes: Ava, Ben, Cara, Dev. Hat, no: Cara, Dev. Curly hair, yes: **Cara**.
:::
:::

::: exercise Half the cards {level=2 check="4"}
Start with all eight cards in [[#ex-who]]. You ask "Does your person wear glasses?" and the answer is no. How many cards are still standing? (Enter the number.)

::: solution
The children without glasses are Eli, Fay, Gus and Hana: **4** cards. The question split eight cards into two groups of four.
:::
:::

::: exercise Pick the better question {level=2}
The secret toy is a ball, a kite, a car or a train. Which is the better first question: "Is it the kite?" or "Does it have wheels?" Why?

::: solution
"**Does it have wheels?**" is better. Yes leaves the car and the train; no leaves the ball and the kite. Either way two toys are left. "Is it the kite?" usually gets a no and leaves three toys.
:::
:::

::: exercise A tree for four toys {level=2}
Make a question tree for a ball, a kite, a car and a train. Use two questions on every path.

::: solution
One tree that works:

```text
Does it have wheels?
  yes: Does it run on rails?
         yes: train
         no:  car
  no:  Does it fly?
         yes: kite
         no:  ball
```

Other questions work too, as long as each question splits its two toys and every toy ends up at the end of its own path.
:::
:::

::: exercise Sixteen cards {level=3 check="4"}
Three good questions are enough for 8 cards. How many good questions are enough for 16 cards, if every question splits the cards exactly in half? (Enter the number.)

::: solution
Each good question halves the cards that are left: 16, then 8, then 4, then 2, then 1. That is **4** questions. One more question doubles the number of cards we can tell apart.
:::
:::

::: exercise One name at a time {level=3 check="7"}
Play with the eight cards in [[#ex-who]], but ask only "Is it Ava?", "Is it Ben?" and so on, in order. You stop as soon as you know who it is. What is the **most** questions you could need? (Enter the number.)

::: solution
The worst case is when the answer is no again and again. After 7 noes (Ava to Gus) only Hana is left, so we know it is Hana without an eighth question. The most is **7** questions, compared with only 3 good questions. Try both ways in a real game with your grown-up!
:::
:::

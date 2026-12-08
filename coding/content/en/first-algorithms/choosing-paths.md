Before you go out, a grown-up looks out of the window. If it is raining, they say: "Take your umbrella." If it is not raining, they say: "Take your sun hat."

That is a **choice**. The grown-up asks a question, "Is it raining?", and what you take depends on the answer. On a rainy day you take one thing, and on a dry day you take another.

All the algorithms so far did the same steps every time. In this lesson our algorithms ask questions and choose what to do.

## Questions with yes or no {#sec-question}

A choice starts with a question. For an algorithm, the best questions have only two answers: **yes** or **no**.

- "Is it raining?" Yes or no.
- "Is the toy red?" Yes or no.
- "Is the light green?" Yes or no.

"What is the weather like?" is not a yes-or-no question: it has lots of answers (sunny, windy, snowy …). So we would change it into a yes-or-no question, such as "Is it sunny?"

::: definition Choice {#def-choice}
A **choice** is a step in an algorithm that asks a yes-or-no question. If the answer is yes, we do one thing. If the answer is no, we do something else.
:::

We say choices with the words **if** and **otherwise**:

> **If** it is raining, take your umbrella. **Otherwise**, take your sun hat.

The part after *if* is the question. The part after the comma is what to do for yes. The part after *otherwise* is what to do for no.

::: definition If and otherwise {#def-if}
"**If** *question*, *do this*. **Otherwise**, *do that*." means: ask the question; if the answer is yes, do this; if the answer is no, do that.
:::

## Following a choice {#sec-follow}

We can draw a choice as a picture. The question goes in a diamond. Two arrows come out of it: one for yes and one for no.

::: widget flowchart
nodes: s,start,Start; d,decision,Is it raining?; u,process,Take your umbrella; h,process,Take your sun hat; g,process,Go outside; e,stop,Stop
edges: s>d; d>u,Yes; d>h,No; u>g; h>g; g>e
caption: Put your finger on Start. At the diamond, look out of the window: is it raining today? Follow the Yes arrow or the No arrow. Both paths meet again at "Go outside".
:::

::: theorem Only one path {#thm-one}
When we follow a choice with *if* and *otherwise*, we always do **exactly one** of the two things: never both, and never neither.
:::

::: proof
The answer to a yes-or-no question is either yes or no. It cannot be both, and it cannot be neither. A yes sends us one way and a no sends us the other way, so we always go one way, and only one.
:::

::: example Umbrella or sun hat? {#ex-weather}
Use the rule "If it is raining, take your umbrella. Otherwise, take your sun hat." What do you take on each day?

| day | Monday | Tuesday | Wednesday |
|---|---|---|---|
| raining? | no | yes | no |

::: solution
We ask the question for each day.

- Monday: is it raining? No. So we do the *otherwise* part: **sun hat**.
- Tuesday: is it raining? Yes. So we do the *if* part: **umbrella**.
- Wednesday: is it raining? No: **sun hat**.

Each day we take exactly one thing.
:::
:::

::: example Crossing the road {#ex-road}
At a crossing with a little light showing a person, the rule is: "If the green person is showing, cross carefully. Otherwise, wait." The red person is showing. What do you do?

::: solution
Is the green person showing? No, the red one is. So we do the *otherwise* part: **wait**. When the light changes, we ask the question again. Now the answer is yes, so we cross, still looking both ways.
:::
:::

::: quiz
The rule is: "If it is Saturday, go swimming. Otherwise, go to school." Today is Monday. What do you do?
- [ ] Go swimming.
- [x] Go to school.
- [ ] Both.
::: solution
Is it Saturday? No, it is Monday. So we do the *otherwise* part: go to school. Only one thing happens.
:::
:::

## Sorting with a rule {#sec-sorting}

Choices are very useful for **sorting**: putting things into groups. We ask the same question about each thing and put it in the yes group or the no group.

::: algorithm Sorting toys {#alg-sort}
1. Choose a yes-or-no question, such as "Is it red?". Put out two boxes: a yes box and a no box.
2. Pick up one toy.
3. Ask the question about that toy.
4. If the answer is yes, put it in the yes box. Otherwise, put it in the no box.
5. If there are toys left, go back to step 2. Otherwise, stop.
:::

Look at step 5. It is a choice too! Algorithms often use a choice to decide when to stop.

::: example Toys with wheels {#ex-wheels}
Sort these toys with the question "Does it have wheels?": a toy car, a teddy bear, a train, a ball, a tractor, a doll.

::: solution
We ask the question about each toy in turn.

| toy | has wheels? | box |
|---|---|---|
| car | yes | yes box |
| teddy bear | no | no box |
| train | yes | yes box |
| ball | no | no box |
| tractor | yes | yes box |
| doll | no | no box |

The yes box has the car, the train and the tractor. The no box has the teddy, the ball and the doll. Every toy goes in exactly one box.
:::
:::

::: example Simon says {#ex-simon}
In the game *Simon says*, the rule is: "If the order starts with *Simon says*, do it. Otherwise, stand still." What do you do for each order?

1. "Simon says touch your nose."
2. "Jump!"
3. "Simon says sit down."

::: solution
1. It starts with *Simon says*: **touch your nose**.
2. It does not start with *Simon says*: **stand still**. (This is where people get caught!)
3. It starts with *Simon says*: **sit down**.

The game is hard because you must ask the question every single time, instead of just doing what you hear.
:::
:::

::: widget flowchart
nodes: s,start,Start; o,process,Listen to the order; d,decision,Does it start with Simon says?; y,process,Do it; n,process,Stand still; e,stop,Stop
edges: s>o>d; d>y,Yes; d>n,No; y>e; n>e
caption: The Simon says rule as a picture. Play the game with a grown-up, and trace the path on the picture for each order they give.
:::

::: warning The question must have a clear answer
"If it is nice weather, go to the park" is hard to follow: what is nice weather? One person may say yes and another may say no. A good question has an answer that everyone agrees on, such as "Is it raining?" or "Is the toy red?". Just like the steps in [[first-algorithms/clear-instructions]], the questions in an algorithm must be clear.
:::

::: intuition For the grown-up
Choosing (programmers call it **selection**) is the third building block of algorithms, after sequence and repetition. With those three, any algorithm at all can be written. Everyday "if … otherwise …" rules are a good way to practise: let your child make the rules ("If you finish your peas, you can have pudding" may come back at you). The stage 2 course [[logic-and-decisions]] builds on this with true and false, flowcharts and rules that combine questions with *and*, *or* and *not*.
:::

::: history
In **1979** a series of children's books called *Choose Your Own Adventure* began. At the end of a page, the reader makes a choice: "If you open the door, turn to page 20. If you run away, turn to page 31." Each choice sends the reader down a different path through the story, just like a choice in an algorithm. Many computer games work the same way.
:::

## Try it yourself

**Sorting game.** Collect about ten small things: toys, socks, buttons or pasta shapes. Choose a secret yes-or-no question ("Is it soft?") and sort them into two piles. Can your grown-up guess your question? Then swap.

**Rule of the day.** Make up an "if … otherwise …" rule for today with your grown-up, such as "If it is sunny after lunch, we go to the park. Otherwise, we build a den." Check the rule after lunch and follow it.

## Where this leads

This is the last lesson of the course. You now know the big ideas of algorithms: clear steps, order, bugs, repeats, parts and choices. Next, you can use them with robots in [[floor-robots]], and later you will meet choices again in [[logic-and-decisions]] and [[everyday-algorithms]].

::: summary
- A **choice** asks a yes-or-no question and does different things for yes and for no.
- We say choices with **if** and **otherwise**: "If it is raining, take your umbrella. Otherwise, take your sun hat."
- In a picture, the question goes in a diamond with a Yes arrow and a No arrow.
- With *if* and *otherwise*, exactly one of the two things happens.
- Asking the same question about many things lets us **sort** them into groups.
- The question must have a clear answer that everyone agrees on.
:::

## Exercises

::: exercise Hot or cold {level=1}
The rule is: "If it is cold, wear a coat. Otherwise, wear a T-shirt." Today it is cold. What do you wear?

::: solution
Is it cold? Yes, so we do the *if* part: **wear a coat**.
:::
:::

::: exercise The wheels box {level=1}
Use the question "Does it have wheels?". Which of these go in the yes box: a bike, a book, a bus, a banana?

::: solution
The **bike** and the **bus** have wheels, so they go in the yes box. The book and the banana go in the no box.
:::
:::

::: exercise Simon says again {level=1}
Which of these orders do you follow in *Simon says*?

1. "Simon says clap."
2. "Simon says hop."
3. "Wave!"

::: solution
You follow 1 and 2 (clap and hop). For 3, "Wave!", you stand still, because it does not start with *Simon says*.
:::
:::

::: exercise Clap or stamp {level=2 check="3"}
The rule is: "If the number is bigger than 5, clap. Otherwise, stamp." A grown-up calls out the numbers 3, 8, 6, 2, 9. How many times do you clap? (Enter the number.)

::: solution
- 3: bigger than 5? No: stamp.
- 8: yes: clap.
- 6: yes: clap.
- 2: no: stamp.
- 9: yes: clap.

You clap **3** times (and stamp 2 times). Play it out loud: it is harder than it looks!
:::
:::

::: exercise Wellies or trainers {level=2}
Write a rule with *if* and *otherwise* for choosing between wellies and trainers. Make sure your question has a yes-or-no answer.

::: solution
For example: "If there are puddles outside, wear your wellies. Otherwise, wear your trainers." Other good questions: "Is it raining?", "Are we going to the field?". "Is it muddy-ish?" is not a good question: people may not agree on the answer.
:::
:::

::: exercise Buttons in a jar {level=2 check="4"}
The rule is: "If the button is big, put it in the tin. Otherwise, put it in the jar." Here are the buttons: big red, small blue, big yellow, small red, small yellow, big blue, small green. How many buttons go in the jar? (Enter the number.)

::: solution
The big buttons (red, yellow, blue) go in the tin: that is 3. All the others are small, so the question gets the answer no, and they go in the jar: small blue, small red, small yellow and small green. That is **4** buttons in the jar. Check: $3 + 4 = 7$, and there were 7 buttons.
:::
:::

::: exercise Two questions {level=3}
Here is a rule with two questions, asked in order:

> If it is raining, take your umbrella. Otherwise, if it is sunny, take your sun hat. Otherwise, take nothing.

What do you take on a rainy day, a sunny day and a cloudy day that is not raining?

::: solution
- Rainy day: is it raining? Yes: **umbrella**. We stop there and do not ask the second question.
- Sunny day: is it raining? No. Is it sunny? Yes: **sun hat**.
- Cloudy day: is it raining? No. Is it sunny? No: **nothing**.

With two questions there are three different paths, and on each day we still take only one of them.
:::
:::

::: exercise Guess my rule {level=3}
Away from the screen. Sort six toys into two groups using a secret question. Your grown-up must guess the question. Then your grown-up sorts and you guess. Which questions were hardest to guess?

::: solution
For the grown-up: start with an easy question ("Is it blue?") and then try harder ones ("Is it bigger than my hand?", "Can it roll?"). If your child's sorting does not quite match their question, that is a bug to find together: ask the question again about the toy that seems to be in the wrong pile. Hard-to-guess questions are usually the ones about something you cannot see at once (what the toy is made of, or where it came from).
:::
:::

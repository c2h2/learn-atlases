Let's play a game. A grown-up says a sentence. If the sentence is **true**, you stand up. If it is **false**, you sit down.

"Dogs have four legs." Stand up! "There are eight days in a week." Sit down! "Fish can climb trees." Sit down! "What's for tea?" Hmm. Should you stand or sit? You can't decide, because that sentence is not true and it is not false. It is a question.

Computers play this game all day long, billions of times every second. Is the password right? Has the ball hit the wall? Is the battery nearly empty? Every decision a computer makes starts with a sentence that is either true or false. In this chapter we learn to spot those sentences, to make them exact enough for a computer, and to see how a computer keeps track of true and false.

## Statements {#sec-statements}

Not every sentence can be true or false. "Please shut the door" is an instruction. "Where is my shoe?" is a question. But "My shoe is under the bed" is different: you can look under the bed and find out whether it is true. Sentences like that have a special name.

::: definition Statement {#def-statement}
A **statement** is a sentence that is either **true** or **false**. We can check it by looking, counting, measuring or working it out.
:::

Here are some statements. Some are true and some are false, but every one of them is **one or the other**.

- "A triangle has three sides." (true)
- "10 is less than 4." (false)
- "The Moon goes round the Earth." (true)
- "Paris is in Spain." (false: it is in France)

A false statement is still a statement. "Paris is in Spain" is wrong, but it is the *kind* of sentence that can be right or wrong, and we can check it with a map.

Some sentences are not statements:

- **Questions**: "How old are you?"
- **Instructions**: "Tidy your room."
- **Opinions**, where people can honestly disagree: "Purple is the best colour." "Maths is fun." You may think so, and your friend may not. Neither of you is wrong, so there is nothing to check.

::: example Statement or not? {#ex-statement-or-not}
For each sentence, say whether it is a statement. If it is, say whether it is true or false.

1. A square has four corners.
2. Pass me the salt, please.
3. 5 + 5 = 11.
4. Is it Tuesday today?
5. Chocolate ice cream is the nicest flavour.
6. A spider has eight legs.

::: solution
1. A statement, and it is **true**. Count the corners of any square: 4.
2. Not a statement. It is an instruction (a polite one).
3. A statement, and it is **false**: 5 + 5 is 10, not 11.
4. Not a statement. It is a question. (But "Today is Tuesday" would be a statement.)
5. Not a statement for our game. It is an opinion: some people love chocolate, others prefer strawberry, and nobody is wrong.
6. A statement, and it is **true**.

Notice sentence 3: a sum that is wrong is still a statement, a false one.
:::
:::

One thing about statements is so important that we make it a rule.

::: theorem True or false, never both {#thm-one-answer}
At any moment, a statement is **either** true **or** false. It is never both at once, and it is never neither.
:::

::: proof
A statement says that something is a certain way. Either things really are that way, and the statement is true, or they are not, and it is false. There is no third choice. If we cannot decide, then the sentence was not a proper statement to start with: it was too vague, or it was a question, an instruction or an opinion.
:::

::: quiz
Which of these sentences is a statement?
- [ ] "Close the window!"
- [ ] "Do you like football?"
- [x] "There are 30 children in our class."
- [ ] "Cats are better than dogs."
::: solution
"There are 30 children in our class" is a statement: we can count the children and find out whether it is true. The first is an instruction, the second a question and the last an opinion.
:::
:::

## Making a sentence exact {#sec-exact}

What about "It is hot today"? It sounds like a statement. But on a day of 22 degrees, a child from Scotland might say it is hot and a child from India might say it is cool. People disagree, so we cannot check it the same way every time.

A computer has the same problem, only worse. A computer cannot *feel* hot. It can read a number from a thermometer. So before a computer can use a sentence, we must make it **exact**: we say what to measure and where the line is.

| vague sentence | exact statement |
|---|---|
| It is hot today. | The temperature is more than 25 degrees. |
| The bag is heavy. | The bag weighs more than 5 kilograms. |
| Sam is tall. | Sam is more than 140 centimetres tall. |
| The game is nearly over. | There are fewer than 10 seconds left. |

Most exact statements **compare** two things. We use three signs that you know from maths:

| sign | we say | example | true or false? |
|---|---|---|---|
| = | is equal to | 4 + 3 = 7 | true |
| < | is less than | 9 < 2 | false |
| > | is more than | 9 > 2 | true |

A trick for remembering: the open mouth of `<` and `>` always faces the **bigger** number.

::: example Making it exact {#ex-make-exact}
A school robot looks after the plants in the classroom. It has a meter that measures how wet the soil is, from 0 (bone dry) to 100 (soaking). Turn "The soil is dry" into an exact statement the robot can check. Then check it for three readings: 12, 30 and 75.

::: solution
We must choose a line. Let's say soil is dry when the reading is less than 30. The exact statement is:

**"The soil reading is less than 30."**

- Reading 12: is 12 < 30? Yes, so the statement is **true**. The soil is dry.
- Reading 30: is 30 < 30? No. 30 is equal to 30, not less. The statement is **false**.
- Reading 75: is 75 < 30? No, so it is **false**.

The reading 30 is right on the line. Our statement says "less than 30", so 30 does not count as dry. If we wanted 30 to count, we would say "30 or less". When you make a statement exact, always decide what happens **on the line**.
:::
:::

::: warning "The computer knows what I meant"
People fill in gaps for us. If you tell a friend "come home when it gets dark", they will work out roughly when. A computer cannot. Words like *hot*, *big*, *soon*, *nearly*, *a lot* and *quite* mean nothing to it until we give a number and a comparison.

And the line itself matters. "More than 25" and "25 or more" are different statements: on a day of exactly 25 degrees, the first is false and the second is true. Many bugs in real programs come from a line drawn one step out of place.
:::

## Questions with a yes or no answer {#sec-conditions}

Every statement can be turned into a question with the answer **yes** or **no**. "The temperature is more than 25 degrees" becomes "Is the temperature more than 25 degrees?" If the statement is true, the answer is yes. If it is false, the answer is no.

::: definition Condition {#def-condition}
A **condition** is a yes-or-no question that a computer can check. Its answer is **true** (yes) or **false** (no).
:::

You will meet conditions everywhere in programs. In Scratch they are the blocks with **pointed ends**. They always ask a yes-or-no question:

- `<touching edge?>` — Is the sprite touching the edge of the stage?
- `<key space pressed?>` — Is somebody pressing the space key right now?
- `<(score) > 10>` — Is the score more than 10?
- `<(answer) = yes>` — Did the player type "yes"?

Try it: in Scratch, click on a pointed block on its own, and a little bubble pops up saying **true** or **false**.

::: example Checking Scratch conditions {#ex-scratch-conditions}
In a game, the variable `score` holds the number 7. Is each condition true or false?

```text
<(score) > 5>
<(score) < 7>
<(score) = 7>
<(score) > 7>
```

::: solution
1. Is 7 more than 5? Yes: **true**.
2. Is 7 less than 7? No, they are equal: **false**.
3. Is 7 equal to 7? Yes: **true**.
4. Is 7 more than 7? No: **false**.

Conditions 2 and 4 are both false, and condition 3 is true. When a number is exactly on the line, `<` and `>` both say false and only `=` says true.
:::
:::

Here is a condition drawn as a picture. The diamond shape holds the question. Two arrows come out of it, one for each answer. We will meet these pictures, called flowcharts, properly in [[logic-and-decisions/flowcharts]].

::: widget flowchart
nodes: s,start,Start; a,io,Input temperature; d,decision,temperature > 25?; t,io,Output "true"; f,io,Output "false"; e,stop,Stop
edges: s>a>d; d>t,Yes; d>f,No; t>e; f>e
inputs: 18
caption: Press Step to move through the picture one box at a time. The thermometer reads 18, so the question in the diamond gets the answer No and we follow the No arrow. Follow it again with your finger for a reading of 30, and then for exactly 25. Which way does 25 go?
:::

## True now, false later {#sec-changes}

"It is raining" can be true at breakfast and false at lunchtime. "The light is on" changes whenever someone presses the switch. The **sentence** stays the same, but the **answer** depends on the moment we check.

This is very important for computers. A game checks `<(score) > 10>` again and again while you play. At the start the score is 0, so the answer is false. Later, when you have collected enough coins, it becomes true, and the game can say "Well done!"

::: example A condition during a game {#ex-during-game}
Mia plays a game. Her score is checked six times. Fill in whether `score > 10` is true or false each time, and count how many times it is true.

| check | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| score | 0 | 4 | 9 | 11 | 15 | 10 |

::: solution
We compare each score with 10.

| check | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| score | 0 | 4 | 9 | 11 | 15 | 10 |
| score > 10? | false | false | false | **true** | **true** | false |

The condition is true **2** times. At check 6 Mia lost some points and dropped back to 10, and 10 is not more than 10, so the answer went back to false. A condition does not stay true for ever: it is worked out fresh every time it is checked.
:::
:::

::: quiz
A sprite's `x position` is 50. Which condition is **false**?
- [ ] `<(x position) > 20>`
- [ ] `<(x position) = 50>`
- [x] `<(x position) < 50>`
- [ ] `<(x position) < 100>`
::: solution
50 is not less than 50: the two numbers are equal. So `<(x position) < 50>` is false. The other three are true: 50 > 20, 50 = 50 and 50 < 100.
:::
:::

## How a computer remembers true and false {#sec-boolean}

There are only two possible answers to a condition, so a computer needs only two signals to store one. Think of a light switch. It is **on** or **off**, never halfway. A computer uses the same idea: a tiny switch inside it is on for **true** and off for **false**. We often write on as **1** and off as **0**, so true is 1 and false is 0. One switch like this stores one **bit**.

::: definition Boolean value {#def-boolean}
A **Boolean value** is one of the two values **true** and **false**. A computer stores it as a single bit: 1 for true and 0 for false.
:::

The odd name comes from George Boole, a teacher who showed how to calculate with true and false (you can read about him at the end of this chapter).

The figure is a switch that can only be in one of two states. Press it and watch.

::: widget fsm
states: F=false; T=true
start: F
transitions: F,press,T; T,press,F
caption: Each press flips the switch between false (off) and true (on). Count the presses: after 1 press it is true, after 2 it is false again, after 3 true. Can you say what it will be after 10 presses before you try? Whatever you do, it is always in exactly one state, just like a statement is always exactly one of true or false.
:::

In Python, the language many of you will learn after Scratch, true and false are written `True` and `False` with capital letters. You don't need to type this yet; just look at how the computer answers.

::: example Python checks some statements {#ex-python}
What does this Python program show?

```python
print(7 < 3)
print(10 > 4)
print(3 + 4 == 7)
```

::: solution
Each line asks Python to check a statement and show the answer.

Output:

```text
False
True
True
```

7 is not less than 3, so the first answer is `False`. 10 is more than 4: `True`. And 3 + 4 is equal to 7: `True`. Python writes "is equal to" as `==`, with two equals signs, because a single `=` has a different job in Python, which you will meet in [[python-1/variables-and-values]].
:::
:::

## Checking a statement, step by step {#sec-checking}

Everything in this chapter fits into one short algorithm.

::: algorithm Checking a sentence {#alg-check}
1. Is the sentence telling us something? If it is a question, an instruction or an opinion, it is **not a statement**. Stop.
2. Is it exact? Would everyone check it the same way? If not, make it exact: say what to measure, and where the line is.
3. Check it: look, count, measure or work it out.
4. Answer **true** or **false**.
:::

::: example Using the algorithm {#ex-use-algorithm}
Use the algorithm on each sentence.

1. "Our classroom has lots of windows."
2. "Our classroom has more than 4 windows." (The classroom has 6.)
3. "Count the windows."

::: solution
1. Step 1: it tells us something. Step 2: "lots" is vague. One person might call 4 windows lots and another might not. We make it exact, for example "more than 4 windows", which is sentence 2.
2. Step 1: it tells us something. Step 2: it is exact. Step 3: we count: 6. Step 4: 6 > 4, so it is **true**.
3. Step 1: it is an instruction. It is **not a statement**, so we stop.
:::
:::

::: history
More than 2,300 years ago, the Greek thinker **Aristotle** studied sentences that are true or false, and he argued that every such statement must be one or the other — the rule we met above. For two thousand years, logic was done with words.

Then, in **1854**, **George Boole**, a schoolteacher who had become a professor in Cork, in Ireland, published a book called *An Investigation of the Laws of Thought*. He showed that true and false could be treated a little like numbers and worked out with rules, the way we work out sums. Nobody had computers then, but about eighty years later engineers found that Boole's ideas were exactly what they needed to build them. That is why true and false are called **Boolean** values.
:::

## Try it yourself

**The three-pile game.** Each player writes five sentences on small cards: some true statements, some false statements, and at least one sentence that is **not** a statement at all (a question, an instruction or an opinion). Shuffle all the cards together. Take turns to pick a card, read it out and put it on one of three piles: **True**, **False** or **Not a statement**. The writer of the card says whether you were right. Argue about the tricky ones! If a card causes a big argument, try to rewrite it as an exact statement.

**True-or-false detectives.** Walk round your home and find things that "know" whether something is true or false: a light that is on or off, a door that is open or shut, a kettle that switches itself off when the water is hot enough. For each one, say the statement it checks, such as "The water is hot enough."

## Where this leads

Now that we can spot true-or-false statements, we can use them to decide what to do: [[logic-and-decisions/if-this-then-that]] makes rules such as "if the soil is dry, then water the plant". In [[logic-and-decisions/and-or-not]] we join statements together. Scratch uses conditions in [[scratch-programming/if-then-else]], Python in [[python-1/decisions-with-if]], and in [[computer-hardware/logic-gates]] you will see how the 1s and 0s inside a computer make decisions with electricity.

::: summary
- A **statement** is a sentence that is either true or false. Questions, instructions and opinions are not statements.
- A false statement is still a statement: "5 + 5 = 11" is a statement, a false one.
- At any moment, a statement is **either** true **or** false, never both and never neither.
- A computer can only check an **exact** statement: say what to measure and where the line is. Decide what happens exactly on the line.
- A **condition** is a yes-or-no question a computer can check. In Scratch, conditions are the pointed blocks.
- The answer to a condition can change over time, so programs check it again and again.
- A **Boolean value** is true or false. A computer stores it as one bit: 1 for true, 0 for false.
:::

## Exercises

::: exercise Statement or not? {level=1}
Which of these sentences are statements?

1. A week has seven days.
2. Put your coat on.
3. 2 + 2 = 5.
4. What is your favourite animal?
5. Rainbows are beautiful.

::: solution
1. A statement (true).
2. Not a statement: it is an instruction.
3. A statement (false: 2 + 2 is 4).
4. Not a statement: it is a question.
5. Not a statement: it is an opinion. Many people would agree, but there is nothing to check.

So sentences **1 and 3** are statements.
:::
:::

::: exercise True or false? {level=1}
Say whether each statement is true or false.

1. 15 > 51
2. 8 = 4 + 4
3. A hexagon has five sides.
4. 100 < 1000

::: solution
1. **False**. 15 is less than 51, not more.
2. **True**.
3. **False**. A hexagon has six sides; a pentagon has five.
4. **True**.
:::
:::

::: exercise Ask it as a question {level=1}
Turn each statement into a yes-or-no question. Then answer it.

1. A bicycle has two wheels.
2. 6 is more than 9.

::: solution
1. "Does a bicycle have two wheels?" Yes, so the statement is true.
2. "Is 6 more than 9?" No, so the statement is false.
:::
:::

::: exercise Make it exact {level=2}
A smart watch needs exact statements. Rewrite each sentence so that the watch could check it. There is more than one good answer: choose your own line and say why.

1. "You have walked a lot today."
2. "Your heart is beating fast."
3. "It is late."

::: solution
Here are some good answers. Yours may use different numbers, which is fine, as long as each one has something to measure and a line.

1. "You have walked more than 8,000 steps today."
2. "Your heart is beating more than 120 times a minute."
3. "The time is after 9 o'clock in the evening."

Each answer names something the watch can measure (steps, heartbeats a minute, the time) and compares it with a number.
:::
:::

::: exercise Score checks {level=2 check="3"}
A game checks the condition `score > 9` six times. The scores are 3, 8, 10, 12, 20 and 9. How many times is the condition true? (Enter the number.)

::: solution
| score | 3 | 8 | 10 | 12 | 20 | 9 |
|---|---|---|---|---|---|---|
| score > 9? | false | false | true | true | true | false |

It is true **3** times. The last score, 9, is not more than 9, so it gives false.
:::
:::

::: exercise Where is the sprite? {level=2 check="3"}
A sprite is at x = −20, y = 45. How many of these five conditions are true? (Enter the number.)

```text
<(x position) < 0>
<(y position) > 50>
<(x position) = -20>
<(y position) < 45>
<(x position) > -30>
```

::: solution
1. −20 < 0: **true** (negative numbers are less than 0).
2. 45 > 50: false.
3. −20 = −20: **true**.
4. 45 < 45: false, they are equal.
5. −20 > −30: **true**. On a number line, −20 is to the right of −30, so it is bigger.

That makes **3** true conditions.
:::
:::

::: exercise Four lamps {level=3}
A machine has four lamps in a row. Each lamp stands for one statement about the number 6. The lamp is on (1) if the statement is true and off (0) if it is false.

1. 6 is an even number.
2. 6 > 10
3. 6 < 7
4. 6 = 3 + 3

Write the four lamps as a row of 1s and 0s. Then change the number to 11 and do it again.

::: solution
For 6: even is true (1); 6 > 10 is false (0); 6 < 7 is true (1); 6 = 3 + 3 is true (1). The lamps show **1011**.

For 11 the statements become "11 is even" (false, 0), "11 > 10" (true, 1), "11 < 7" (false, 0) and "11 = 3 + 3" (false, 0). The lamps show **0100**.

Each lamp is one bit, so four statements make a row of four bits.
:::
:::

::: exercise The sentence that breaks the rule {level=3}
Look at this sentence:

> "This sentence is false."

Try to decide whether it is true or false. What goes wrong? Is it a statement?

::: solution
Suppose it is **true**. Then what it says is right, and what it says is that it is false. So it is false. That cannot be.

Suppose it is **false**. Then what it says ("this sentence is false") is wrong, so the sentence is not false: it is true. That cannot be either.

Every choice leads to the opposite choice, so we can never settle on an answer. By our rule, a statement is always exactly one of true or false, so this sentence is **not a statement**. It only looks like one. Puzzles like this are called **paradoxes**, and people have argued about this one, the "liar paradox", for more than two thousand years. Computers are built never to use sentences like it.
:::
:::

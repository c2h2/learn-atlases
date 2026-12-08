Rules are everywhere. "**If** the light is red, **then** stop." "**If** you finish your reading, **then** you can play outside." "**If** the fire alarm rings, **then** line up by the door." Each rule has two parts: a question, and something to do when the answer is yes.

Machines follow rules too. The doors at the supermarket open **if** someone walks up to them. A night light switches on **if** the room is dark. A kettle switches itself off **if** the water is boiling. Nobody presses a button: the machine checks a condition, and the rule tells it what to do.

In [[logic-and-decisions/true-or-false]] we learnt to spot statements and conditions, sentences that are true or false. In this chapter we use them to **decide what happens**. We write rules with *if*, *then* and *otherwise*, follow them carefully, chain several rules together, and look at the rules hidden inside machines around us.

## Rules with if and then {#sec-if-then}

::: definition If–then rule {#def-rule}
An **if–then rule** has the form

> **If** *condition*, **then** *action*.

The **condition** is a statement that is true or false. The **action** is what to do when the condition is **true**. When the condition is false, the action is skipped.
:::

So "If the light is red, then stop" has the condition "the light is red" and the action "stop". To follow the rule, we check the condition first, and only then decide.

::: algorithm Following an if–then rule {#alg-follow}
1. Look at the condition and check it: is it true or false right now?
2. If it is **true**, do the action.
3. If it is **false**, skip the action.
4. Either way, carry on with whatever comes next.
:::

::: example Finding the parts {#ex-parts}
Find the condition and the action in each rule.

1. If it is your birthday, then everyone sings to you.
2. If the battery is below 10 per cent, then the phone shows a warning.
3. If a player touches the lava, then the player loses a life.

::: solution
| rule | condition (after *if*) | action (after *then*) |
|---|---|---|
| 1 | it is your birthday | everyone sings to you |
| 2 | the battery is below 10 per cent | the phone shows a warning |
| 3 | a player touches the lava | the player loses a life |

Each condition is a statement that can be checked: true or false. Each action is an instruction. A rule joins the two: it says *when* to do the action.
:::
:::

::: example The plant robot {#ex-plant}
The classroom plant robot measures how wet the soil is each morning, from 0 (dry) to 100 (soaking). It has one rule:

> If the soil reading is less than 30, then water the plant.

Here are the readings for one week. On which days does the robot water the plant?

| day | Mon | Tue | Wed | Thu | Fri |
|---|---|---|---|---|---|
| reading | 12 | 45 | 29 | 30 | 8 |

::: solution
We follow the rule once for each day: check the condition, then act only if it is true.

| day | reading | reading < 30? | robot |
|---|---|---|---|
| Mon | 12 | true | waters |
| Tue | 45 | false | does nothing |
| Wed | 29 | true | waters |
| Thu | 30 | false | does nothing |
| Fri | 8 | true | waters |

The robot waters on **Monday, Wednesday and Friday**. Thursday's reading, 30, is exactly on the line. The rule says "less than 30", and 30 is not less than 30, so the robot does not water.
:::
:::

Here is a picture of the same rule. The robot checks the question in the diamond. Only the Yes arrow goes through the "water the plant" box; the No arrow goes round it.

::: widget flowchart
nodes: s,start,Start; a,io,Input reading; d,decision,reading < 30?; w,io,Output "water the plant"; e,stop,Stop
edges: s>a>d; d>w,Yes; d>e,No; w>e
inputs: 29
caption: Step through the rule for Wednesday's reading, 29. The answer is Yes, so the robot visits the "water" box. Now follow the arrows with your finger for Tuesday (45). Which box do you skip?
:::

## If, then, otherwise {#sec-otherwise}

Sometimes there is something to do in **both** cases. "If it is raining, then take an umbrella, **otherwise** take a sun hat." Now the rule has two actions, one for yes and one for no.

::: definition If–then–otherwise rule {#def-otherwise}
An **if–then–otherwise rule** has the form

> **If** *condition*, **then** *action 1*, **otherwise** *action 2*.

When the condition is true, we do action 1. When it is false, we do action 2. Programmers usually say **else** instead of *otherwise*.
:::

Because a condition is always exactly one of true or false ([[logic-and-decisions/true-or-false#thm-one-answer]]), we get a useful rule.

::: theorem Exactly one action happens {#thm-exactly-one}
When we follow an if–then–otherwise rule, **exactly one** of the two actions happens: never both, and never neither.
:::

::: proof
If the condition is true, we do action 1 and skip action 2. If it is false, we do action 2 and skip action 1. The condition cannot be both true and false, and it cannot be neither, so one action always happens and the other never does.
:::

Scratch has a block for exactly this. In the Control group, `if … then … else` has two mouths. The blocks in the top mouth run when the condition is true; the blocks in the bottom mouth (after `else`) run when it is false.

::: example A quiz question in Scratch {#ex-scratch-quiz}
What does the sprite say if the player types `13`? What if they type `12`? What if they type `thirteen`?

```text
when green flag clicked
ask What is 6 + 7? and wait
if <(answer) = 13> then
  say Well done! for 2 seconds
else
  say Not quite. It is 13. for 2 seconds
say Thanks for playing! for 2 seconds
```

::: solution
The `ask` block shows the question and waits. Whatever the player types is kept in the `answer` block. Then the `if` checks the condition `answer = 13`.

- `13`: the condition is true, so the top mouth runs: **"Well done!"**
- `12`: the condition is false, so the `else` mouth runs: **"Not quite. It is 13."**
- `thirteen`: is the word *thirteen* equal to *13*? To a person, yes. To Scratch, no: one is letters and the other is digits, and they are not the same. The condition is false, so the sprite says **"Not quite. It is 13."** even though the player knew the answer!

In all three cases, the sprite then says "Thanks for playing!", because that block is **under** the `if` block, not inside it.
:::
:::

::: quiz
A rule says: "If the bin is full, then empty it, otherwise put the rubbish in." The bin is **not** full. What happens?
- [ ] The bin is emptied.
- [x] The rubbish goes in.
- [ ] Both: the bin is emptied and the rubbish goes in.
- [ ] Nothing happens.
::: solution
The condition "the bin is full" is false, so we do the *otherwise* action: put the rubbish in. Exactly one action happens.
:::
:::

## More than two choices {#sec-several}

A traffic light has **three** colours, so one if–then–otherwise is not enough. We can put a second rule into the *otherwise* part:

> If the light is red, then stop.
> Otherwise, if the light is amber, then get ready to stop.
> Otherwise, go.

The questions are asked **in order, from the top**. As soon as one answer is yes, we do that action and skip all the rest. The last *otherwise* has no question: it catches every case left over.

::: example What to wear {#ex-wear}
A weather app gives clothes advice with this chain of rules:

> If the temperature is more than 20 degrees, then say "T-shirt".
> Otherwise, if the temperature is more than 10 degrees, then say "jumper".
> Otherwise, say "coat".

What does it say for 25, 15, 5, 20 and 10 degrees?

::: solution
For each temperature we ask the questions in order and stop at the first yes.

| temperature | more than 20? | more than 10? | advice |
|---|---|---|---|
| 25 | yes | (not asked) | T-shirt |
| 15 | no | yes | jumper |
| 5 | no | no | coat |
| 20 | no | yes | jumper |
| 10 | no | no | coat |

Look at 20 and 10, the numbers on the lines. 20 is not more than 20, so the first question gets "no" and 20 degrees gives a jumper. 10 is not more than 10, so 10 degrees gives a coat.

In Scratch, the chain is an `if … then … else` with another one inside its `else` mouth:

```text
when green flag clicked
ask What is the temperature? and wait
if <(answer) > 20> then
  say T-shirt
else
  if <(answer) > 10> then
    say jumper
  else
    say coat
```
:::
:::

::: warning The order of the questions matters
Leo writes the clothes rules in a different order:

> If the temperature is more than 10 degrees, then say "jumper".
> Otherwise, if the temperature is more than 20 degrees, then say "T-shirt".
> Otherwise, say "coat".

On a hot day of 25 degrees, the first question is "Is 25 more than 10?" Yes! So the app says "jumper", and it never gets to the T-shirt question. In fact, Leo's app **never** says "T-shirt": any temperature that is more than 20 is also more than 10, so it is caught by the first rule. When questions are asked in a chain, put the **narrowest** one first (here, "more than 20") and the widest one later. Then test every answer at least once.
:::

## Rules inside machines {#sec-machines}

Many machines around us are rule-followers. They wait for something to happen and then follow a rule that depends on what is going on now.

- An **automatic door**: if someone is in front of it, then open; otherwise close.
- A **night light**: if the room is dark, then switch on; otherwise switch off.
- A **car's parking sensor**: if something is closer than one metre behind the car, then beep.
- A **heating thermostat**: if the room is colder than 19 degrees, then switch the heating on; otherwise switch it off.

Some machines also remember what **state** they are in. A turnstile, the gate with turning arms at the entrance to a zoo or a stadium, is either **locked** or **unlocked**. Its rules are:

- If it is locked and you put in a coin, then it unlocks.
- If it is unlocked and you push, then you go through and it locks again.
- If it is locked and you push, then nothing happens: it stays locked.
- If it is unlocked and you put in a coin, then it stays unlocked (and the coin is wasted!).

::: widget fsm
states: Locked; Unlocked
start: Locked
transitions: Locked,coin,Unlocked; Locked,push,Locked; Unlocked,push,Locked; Unlocked,coin,Unlocked
caption: The turnstile's four rules as a picture: each arrow is one rule. Press "coin" and "push" and watch which circle is filled in. Try coin, push, push. Does the second push let anyone through? Then try coin, coin, push: how many coins did that cost?
:::

::: example Who gets through? {#ex-turnstile}
Five things happen at the turnstile, one after another: coin, push, push, coin, push. It starts locked. How many people get through?

::: solution
We follow the rules one event at a time, keeping track of the state.

| event | state before | rule used | state after | someone goes through? |
|---|---|---|---|---|
| coin | locked | locked + coin → unlock | unlocked | no |
| push | unlocked | unlocked + push → go through, lock | locked | **yes** |
| push | locked | locked + push → nothing | locked | no |
| coin | locked | locked + coin → unlock | unlocked | no |
| push | unlocked | unlocked + push → go through, lock | locked | **yes** |

**2** people get through. The second push did nothing, because the turnstile had locked again behind the first person.
:::
:::

## The wrong way round {#sec-converse}

Here is a true rule: "If it is raining, then the ground is wet." Now look at it the other way round: "If the ground is wet, then it is raining." Is that true too?

No! The ground could be wet because someone watered the garden, or because it rained an hour ago and has stopped, or because a dog knocked over its water bowl. A rule only works in the direction it was written.

::: warning Turning a rule round
"If A, then B" does **not** mean "If B, then A".

- "If an animal is a dog, then it has four legs" is true. "If an animal has four legs, then it is a dog" is false: think of a cat, a horse or a frog.
- "If you are in Paris, then you are in France" is true. "If you are in France, then you are in Paris" is false: you could be in Lyon.

When you are not sure, look for one example where B is true and A is false. One such example is enough to show that the turned-round rule is wrong.
:::

::: quiz
The rule "If a shape is a square, then it has four sides" is true. Which of these is also true?
- [ ] If a shape has four sides, then it is a square.
- [x] If a shape does not have four sides, then it is not a square.
- [ ] If a shape is not a square, then it does not have four sides.
::: solution
A shape with four sides could be a rectangle that is not a square, so the first answer is wrong. The third is wrong for the same reason: a rectangle is not a square, but it does have four sides. The second is right: every square has four sides, so a shape without four sides cannot possibly be a square.
:::
:::

::: history
People have argued about the little word "if" for a very long time. More than two thousand years ago, Greek thinkers debated exactly when a sentence like "If it is day, then it is light" should count as true.

Machines that follow rules by themselves are old too. Around **1620**, the Dutch inventor **Cornelis Drebbel**, who lived in London, built an oven for hatching chicks with a clever temperature control: if the oven got too hot, a flap opened and let some heat out. It is one of the first thermostats. Today, almost every machine with a chip inside it, from washing machines to traffic lights, is full of if–then rules written by programmers.
:::

## Try it yourself

**The rule game.** One person is the rule-giver and calls out if–then–otherwise rules; everyone else follows them. "If you are wearing something blue, then touch your nose, otherwise clap!" "If your name has more than four letters, then stand on one leg." Anyone who does the wrong action, or does an action when they should have done nothing, swaps places with the rule-giver. Try making the conditions exact enough that nobody can argue.

**Machine detective.** Choose three machines at home or at school, such as a fridge light, a toaster or a hand dryer. For each one, write its rule as "If …, then …, otherwise …". Which of your machines also needs to remember a state, like the turnstile?

## Where this leads

Rules with one condition can already do a lot. In [[logic-and-decisions/and-or-not]] we build bigger conditions such as "if it is sunny **and** warm". In [[logic-and-decisions/flowcharts]] we draw rules and chains of rules as pictures, and in [[logic-and-decisions/decision-trees]] we ask question after question to sort things. In programs, rules become `if` blocks in [[scratch-programming/if-then-else]] and `if`, `elif` and `else` in [[python-1/decisions-with-if]]. Machines that remember a state, like the turnstile, come back in [[theory-of-computation]], and in [[ai-basics/rules-versus-learning]] you will compare rules written by people with rules a computer learns for itself.

::: summary
- An **if–then rule** has a **condition** (true or false) and an **action**. The action happens only when the condition is true.
- To follow a rule: check the condition first, then act or skip.
- An **if–then–otherwise** rule has two actions. Exactly one of them happens. Programmers say **else** for *otherwise*.
- For more than two choices, put another rule inside the *otherwise*. The questions are asked in order and the first "yes" wins, so the order matters.
- Check values that are exactly on the line, such as 30 in "less than 30".
- Machines follow rules; some, like a turnstile, also remember which **state** they are in.
- "If A, then B" does **not** mean "If B, then A".
:::

## Exercises

::: exercise Condition and action {level=1}
Write down the condition and the action in each rule.

1. If the dog barks, then let it into the garden.
2. If it is after 8 o'clock, then go to bed.

::: solution
1. Condition: the dog barks. Action: let it into the garden.
2. Condition: it is after 8 o'clock. Action: go to bed.
:::
:::

::: exercise Umbrella or sun hat? {level=1}
The rule is "If it is raining, then take an umbrella, otherwise take a sun hat." What do you take on each day?

| day | Mon | Tue | Wed |
|---|---|---|---|
| raining? | yes | no | no |

::: solution
Monday: the condition is true, so take an **umbrella**. Tuesday and Wednesday: the condition is false, so take a **sun hat**. Each day you take exactly one of the two.
:::
:::

::: exercise What to wear {level=1}
Use the clothes rules from [[#ex-wear]]. What does the app say for 21 degrees and for 11 degrees?

::: solution
21: "Is 21 more than 20?" Yes, so **T-shirt**.

11: "Is 11 more than 20?" No. "Is 11 more than 10?" Yes, so **jumper**.
:::
:::

::: exercise Add or take away {level=2 check="286"}
Here is a rule for changing a number:

> If the number is more than 50, then add 10, otherwise take away 5.

Use the rule on each of these numbers: 30, 60, 51, 50, 75. Then add up the five new numbers. (Enter the total.)

::: solution
| number | more than 50? | new number |
|---|---|---|
| 30 | no | 30 − 5 = 25 |
| 60 | yes | 60 + 10 = 70 |
| 51 | yes | 51 + 10 = 61 |
| 50 | no | 50 − 5 = 45 |
| 75 | yes | 75 + 10 = 85 |

The total is 25 + 70 + 61 + 45 + 85 = **286**. Watch the 50: it is not more than 50, so we take away 5.
:::
:::

::: exercise Turnstile trouble {level=2 check="2"}
The turnstile from [[#sec-machines]] starts locked. These seven things happen: push, coin, push, coin, coin, push, push. How many people get through? (Enter the number.)

::: solution
| event | state after | through? |
|---|---|---|
| push | locked (nothing happens) | no |
| coin | unlocked | no |
| push | locked | yes |
| coin | unlocked | no |
| coin | unlocked (coin wasted) | no |
| push | locked | yes |
| push | locked (nothing happens) | no |

**2** people get through. Three coins were put in, but one of them was wasted because the turnstile was already unlocked.
:::
:::

::: exercise Predict the sprite {level=2}
What does the sprite say if the player types `yes`? What if they type `no`? What if they type `maybe`?

```text
when green flag clicked
ask Do you like dogs? and wait
if <(answer) = yes> then
  say Me too!
else
  say Oh, I see.
```

::: solution
- `yes`: the condition `answer = yes` is true, so it says **"Me too!"**
- `no`: the condition is false, so it says **"Oh, I see."**
- `maybe`: "maybe" is not equal to "yes", so the condition is false and it says **"Oh, I see."** The `else` part catches **every** answer that is not "yes", even ones the programmer did not think of.
:::
:::

::: exercise Fix the stars {level=3}
A game gives stars for a score out of 100. Priya wrote:

> If the score is more than 50, then give 1 star.
> Otherwise, if the score is more than 80, then give 2 stars.
> Otherwise, if the score is more than 95, then give 3 stars.
> Otherwise, give 0 stars.

1. How many stars does a score of 99 get with Priya's rules?
2. Rewrite the rules so that 99 gets 3 stars, 85 gets 2 stars, 60 gets 1 star and 30 gets no stars.

::: solution
1. The first question is "Is 99 more than 50?" Yes, so 99 gets **1 star**, and the other questions are never asked. In fact, with Priya's rules nobody can ever get 2 or 3 stars.
2. Put the narrowest question first:

> If the score is more than 95, then give 3 stars.
> Otherwise, if the score is more than 80, then give 2 stars.
> Otherwise, if the score is more than 50, then give 1 star.
> Otherwise, give 0 stars.

Check: 99 is more than 95, so 3 stars. 85 is not more than 95 but is more than 80, so 2 stars. 60 gets "no", "no", "yes": 1 star. 30 gets "no" three times: 0 stars.
:::
:::

::: exercise What can we say? {level=3}
At a school, this rule is always followed: "If it is Friday, then there is a spelling test." For each sentence, say whether we can be **sure** it is true, and explain.

1. Today is Friday, so there is a spelling test today.
2. There is a spelling test today, so today is Friday.
3. There is no spelling test today, so today is not Friday.

::: solution
1. **Sure.** It is Friday, so the rule tells us there is a test.
2. **Not sure.** This turns the rule round. The rule says Friday always has a test, but it does not say tests only happen on Fridays. There might be an extra test on a Tuesday.
3. **Sure.** If today were Friday, there would have to be a test. There isn't one, so today cannot be Friday.

Sentences 1 and 3 are safe; sentence 2 is the "wrong way round" mistake.
:::
:::

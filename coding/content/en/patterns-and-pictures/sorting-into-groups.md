Tip the buttons out of a button tin, or the bricks out of a toy box, and look at the jumble. Now try to find a red button. Or a tiny one. It takes a while, doesn't it?

Now put all the red buttons in one pile, all the blue ones in another pile and all the yellow ones in a third pile. Look for a red button again. That was quick! You went straight to the red pile.

Putting things into piles like this is called **sorting**. People sort things every day: the washing, the shopping, the cutlery in the drawer, the books in a library. Computers sort things too, millions of times a day. In this lesson we learn how to sort, and how to say the **rule** we used.

## Sorting into groups {#sec-groups}

::: definition Sorting into groups {#def-sort}
To **sort** things into **groups** means to put the things that are alike together. Each pile, box or hoop of things that are alike is a **group**.
:::

You can sort with your hands, with boxes or with hoops on the floor. A hula hoop, a skipping rope laid in a circle or a circle drawn in chalk all make good homes for a group.

Before we start, we decide what makes things alike. That is the rule.

::: definition Rule {#def-rule}
A **rule** says which things belong in a group. "All the red buttons" is a rule. So is "all the animals that live in water".
:::

::: example Sorting buttons by colour {#ex-colour}
Here are nine buttons. Sort them by colour. How many groups do you make, and how many buttons are in each group?

| button | size | colour | holes |
|---|---|---|---|
| 1 | big | red | 4 |
| 2 | small | red | 2 |
| 3 | big | blue | 2 |
| 4 | small | blue | 4 |
| 5 | small | yellow | 2 |
| 6 | big | yellow | 4 |
| 7 | small | red | 4 |
| 8 | big | green | 2 |
| 9 | small | green | 2 |

::: solution
We look at the colour of each button and put it with the others of the same colour.

- **Red** group: buttons 1, 2 and 7. That is 3 buttons.
- **Blue** group: buttons 3 and 4. That is 2 buttons.
- **Yellow** group: buttons 5 and 6. That is 2 buttons.
- **Green** group: buttons 8 and 9. That is 2 buttons.

We made **4 groups**. Let's check that no button got lost: $3 + 2 + 2 + 2 = 9$. Yes, all nine buttons have a home.
:::
:::

Here is how to sort anything at all, step by step.

::: algorithm Sorting into groups {#alg-sort}
1. Choose a rule, such as "by colour".
2. Pick up one thing.
3. Look at it. Which group does the rule say it belongs to?
4. Put it in that group. If there is no group for it yet, start a new one.
5. If there are things left, go back to step 2. Otherwise, stop.
:::

## The same things, a different rule {#sec-different}

Here is something surprising. The same things can be sorted in more than one way. It all depends on the rule.

::: example Sorting the buttons again {#ex-again}
Sort the same nine buttons, but this time by **size**. Then sort them a third time, by the number of **holes**.

::: solution
**By size.** The big buttons are 1, 3, 6 and 8: that is 4 buttons. The small buttons are 2, 4, 5, 7 and 9: that is 5 buttons. Two groups.

**By holes.** The buttons with 4 holes are 1, 4, 6 and 7: that is 4 buttons. The buttons with 2 holes are 2, 3, 5, 8 and 9: that is 5 buttons. Two groups again, but not the same two groups as for size! Button 3 is big with 2 holes, and button 4 is small with 4 holes.

Same buttons, three rules, three different ways to sort.
:::
:::

So when someone shows you their groups, it is a good question to ask: "**What is your rule?**"

::: example Guess the rule {#ex-guess}
A child sorted some animals into two hoops.

- Hoop 1: cow, horse, sheep, rabbit.
- Hoop 2: goldfish, crab, octopus, dolphin.

What was the rule?

::: solution
Everything in hoop 1 lives on land. Everything in hoop 2 lives in water. So the rule was "**lives on land** or **lives in water**".

It was not "has legs": a crab and an octopus live in water, but they have legs (or arms) too. When we guess a rule, we check it against *every* thing in the group.
:::
:::

A good sorting rule does one important job.

::: theorem One home for everything {#thm-one-home}
With a good sorting rule, **every** thing goes into a group, and each thing goes into **only one** group.
:::

::: proof
For each thing, the rule gives one answer: "red", or "big", or "lives in water". That one answer tells us one group. So the thing has a home, and only one. If a thing has no group, or could go in two groups, the rule needs fixing.
:::

::: warning A rule needs a clear answer
"Sort the toys into big ones and small ones" sounds fine, until you pick up a middle-sized teddy. Is it big or small? One person says big, another says small. The rule is not clear.

A clearer rule is "**bigger than my hand**" or "**smaller than my hand**". Now everyone can hold the toy next to a hand and get the same answer. Computers need clear rules even more than people do: a computer cannot guess what you meant.
:::

::: quiz
Sam sorted the fruit into two bowls. Bowl 1: banana, lemon. Bowl 2: apple, strawberry, cherry. Which rule did Sam use?
- [ ] Big or small.
- [x] Yellow or red.
- [ ] Has a stone or has no stone.
::: solution
The banana and the lemon are yellow; the apple, the strawberry and the cherry are red. It is not "big or small": the lemon and the apple are about the same size, but they are in different bowls. It is not "has a stone" either: the cherry has a stone and the apple does not, but they are in the same bowl.
:::
:::

## When hoops overlap {#sec-overlap}

Sometimes we sort with **two** rules at once, such as "has legs" and "can fly". Put down two hoops so that they **overlap**, making a middle part that belongs to both hoops.

- Things that only have legs go in the legs hoop, but not in the middle.
- Things that only fly go in the fly hoop, but not in the middle.
- Things that have legs **and** can fly go in the **middle**, inside both hoops.
- Things that do neither go **outside** both hoops.

::: definition Venn diagram {#def-venn}
A **Venn diagram** is a picture of hoops (circles) that overlap. Each hoop is a group. The middle part, inside two hoops at once, holds the things that belong to both groups.
:::

::: example Legs and wings {#ex-venn}
Sort these animals into the two hoops "has legs" and "can fly": dog, owl, fish, bee, snake, cat.

::: solution
We ask both questions about each animal.

| animal | has legs? | can fly? | where it goes |
|---|---|---|---|
| dog | yes | no | legs hoop only |
| owl | yes | yes | the middle |
| fish | no | no | outside |
| bee | yes | yes | the middle |
| snake | no | no | outside |
| cat | yes | no | legs hoop only |

The middle holds the owl and the bee. Nothing is in the "can fly" hoop alone. Can you think of something that flies but has no legs? A kite or a paper aeroplane would go there.
:::
:::

::: widget venn
sets: 2
labels: Has legs; Can fly
expr: Has legs & Can fly
caption: Two overlapping hoops. The shaded part is the middle, where the owl and the bee go. Type Has legs into the box: now the whole legs hoop is shaded. Then type Can fly. Where would a duck go? Where would a worm go?
:::

::: intuition For the grown-up
Sorting by a rule is how computers organise information. A rule is a **classification**: a question whose answer decides the group. Overlapping hoops show the computer idea of *and* (the middle), *or* (anywhere in the hoops) and *not* (outside a hoop), which children meet again in [[logic-and-decisions]]. The most useful thing you can do is ask, again and again, "What is your rule?", and accept any rule that really works, even one you had not thought of.
:::

::: history
In **1735** the Swedish scientist **Carl Linnaeus** wrote a book called *Systema Naturae*. In it he sorted plants and animals into groups, and the groups into bigger groups, each with a clear rule for what belongs. Scientists still sort living things into groups inside groups today, and computers store information in the same way: files inside folders inside bigger folders.
:::

## Try it yourself

**The sock sort.** Next time the washing comes out, sort the socks. First find each sock's partner. Then sort the pairs into groups: by colour, by whose socks they are, or by "spotty, stripy or plain". What was your rule?

**Hoops on the floor.** Lay two skipping ropes in overlapping circles. Label them with paper: "red" and "soft". Sort a pile of toys. Which toys end up in the middle? Which are outside?

**Secret sort.** Sort ten things into two groups with a secret rule. Can your grown-up guess it? Then swap.

## Where this leads

Sorting with a question is where the next lesson starts: in [[patterns-and-pictures/yes-no-questions]] we use yes-or-no questions to sort, and then to find one thing out of many. Later, in [[patterns-and-pictures/pictograms-and-counts]], we sort answers into groups and count them. You can also meet sorting with a question in [[first-algorithms/choosing-paths]].

::: summary
- To **sort** is to put things that are alike into **groups**.
- A **rule** says which things belong in a group, such as "all the red ones".
- The same things can be sorted in different ways with different rules.
- A good rule gives every thing one home, and only one.
- A rule must have a clear answer that everyone agrees on.
- In a **Venn diagram**, two hoops overlap; the middle holds things that belong to both groups.
:::

## Exercises

::: exercise Red things {level=1 check="2"}
Sort these by colour: a red ball, a blue car, a red apple, a blue boat. How many things are in the red group? (Enter the number.)

::: solution
The red ball and the red apple are red, so the red group has **2** things. The blue group has the car and the boat, also 2.
:::
:::

::: exercise What is the rule? {level=1}
Group 1: car, bus, bike. Group 2: teddy, doll, ball. What rule was used?

::: solution
Group 1 is things with **wheels**, group 2 is things **without wheels**. (Other rules may work too: "things you can ride in or on" fits group 1. If your child finds a different rule that fits every thing, that is a right answer.)
:::
:::

::: exercise Odd one out {level=1}
This group should be "things you can eat": an apple, a carrot, a sock, a sandwich. Which one is in the wrong group?

::: solution
The **sock**. You cannot eat a sock! It needs to move to a different group.
:::
:::

::: exercise Sock pile {level=2 check="7"}
There are 12 socks: 5 red, 4 white and 3 striped. Sort them by colour. How many socks are **not** in the red group? (Enter the number.)

::: solution
The socks that are not red are the 4 white ones and the 3 striped ones: $4 + 3 = 7$. Check: $5 + 7 = 12$, so every sock is counted. The answer is **7**.
:::
:::

::: exercise Two holes {level=2 check="5"}
Look back at the nine buttons in [[#ex-colour]]. Sort them by holes. How many buttons have 2 holes? (Enter the number.)

::: solution
Buttons 2, 3, 5, 8 and 9 have 2 holes: that is **5** buttons. The other 4 buttons (1, 4, 6 and 7) have 4 holes.
:::
:::

::: exercise Red and round {level=2 check="2"}
Two hoops overlap. One says "red", the other says "round". Sort these: a red ball, a red brick, a blue ball, a yellow brick, a red apple, an orange, a green leaf. How many things go in the middle? (Enter the number.)

::: solution
We ask both questions about each thing.

- red ball: red and round, so the **middle**.
- red brick: red, not round: red hoop only.
- blue ball: round, not red: round hoop only.
- yellow brick: neither: outside.
- red apple: red and round, so the **middle**.
- orange: round, not red: round hoop only.
- green leaf: neither: outside.

The middle has the red ball and the red apple: **2** things.
:::
:::

::: exercise Three ways to sort {level=3}
Away from the screen. Put out a spoon, a fork, a teaspoon, a cup, a plate and a bowl. Find **two different rules** to sort them. For each rule, say what the groups are.

::: solution
For the grown-up: many answers work. For example:

- "Made of metal / not metal": spoon, fork, teaspoon / cup, plate, bowl.
- "You hold it to eat / food goes in or on it": spoon, fork, teaspoon / cup, plate, bowl. (The same groups by a different rule, which is fine!)
- "Can hold soup / cannot hold soup": spoon, teaspoon, cup, bowl / fork, plate.

Ask your child to check every thing against their rule. If one thing is hard to place, that is a sign the rule needs to be clearer.
:::
:::

::: exercise The green button {level=3}
Ella sorts buttons with the rule "red buttons in this box, blue buttons in that box". Then she picks up a green button. What is wrong with her rule? Change the rule so that every button has a home.

::: solution
The rule has no home for a green button (or a yellow one). A good rule must give **every** thing a group ([[#thm-one-home]]).

Ways to fix it:

- "Red buttons, blue buttons, and **all other colours**": three boxes.
- "Red buttons / **not red** buttons": two boxes, and every button fits one of them.
- "A box for each colour": start a new box whenever a new colour turns up, as in step 4 of [[#alg-sort]].
:::
:::

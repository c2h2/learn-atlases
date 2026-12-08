At the funfair there is a sign next to the big roller coaster:

> You may ride if you are taller than 120 cm **and** you are with a grown-up.

Next to the face-painting tent there is another sign:

> Free face painting if you are wearing a hat **or** it is your birthday.

And on the duck pond:

> Please do **not** feed the ducks bread.

Each sign joins a condition to another one, or turns a condition round, with one small word: **and**, **or**, **not**. These three words are so useful that every programming language has them, and every computer chip is built from tiny circuits that do them. In this chapter we learn exactly what each word means, how to work out whether a joined condition is true or false, and how the everyday meanings of "and" and "or" can trick us.

To keep things short, we write the words in capitals, AND, OR and NOT, when we use their exact meaning, and we call the small conditions inside a joined one **A** and **B**.

## AND: both must be true {#sec-and}

::: definition AND {#def-and}
**A AND B** is true when A is true **and** B is true. If either of them is false, or both are, then A AND B is false.
:::

So AND is strict. Both parts must say yes.

::: example The roller coaster {#ex-ride}
The rule is "taller than 120 cm AND with a grown-up". Which of these children may ride?

| child | height | with a grown-up? |
|---|---|---|
| Amir | 125 cm | yes |
| Bea | 118 cm | yes |
| Cal | 130 cm | no |
| Dot | 121 cm | yes |

::: solution
We check both parts for each child. Both must be true.

| child | taller than 120 cm? | with a grown-up? | may ride? |
|---|---|---|---|
| Amir | true | true | **true** |
| Bea | false | true | false |
| Cal | true | false | false |
| Dot | true | true | **true** |

**Amir and Dot** may ride. Bea has a grown-up with her but is too short. Cal is tall enough but on his own. One "no" is enough to make the whole AND false.
:::
:::

You can build AND out of two switches in a row. The lamp lights only when the electricity can get through **both** switches, so both must be on. In the figure, tap the switches to turn them on and off.

::: widget gates
circuit: Q = A AND B
labels: A=Taller than 120 cm; B=With a grown-up; Q=May ride
caption: The lamp is the answer to "may ride?". On the switches and in the table, 1 means true and 0 means false. Try all four ways of setting the two switches. How many of them light the lamp? The table underneath lists all four; tap a row to set the switches to match it.
:::

## OR: at least one must be true {#sec-or}

::: definition OR {#def-or}
**A OR B** is true when **at least one** of A and B is true. That includes the case when both are true. A OR B is false only when A and B are both false.
:::

OR is generous. One "yes" is enough.

::: example Free face painting {#ex-face-paint}
The rule is "wearing a hat OR it is your birthday". Who gets free face painting?

- Eve is wearing a hat. It is not her birthday.
- Finn is not wearing a hat. It is his birthday.
- Gita is wearing a hat, and it is her birthday.
- Hugo has no hat, and it is not his birthday.

::: solution
| child | wearing a hat? | birthday? | free painting? |
|---|---|---|---|
| Eve | true | false | **true** |
| Finn | false | true | **true** |
| Gita | true | true | **true** |
| Hugo | false | false | false |

Eve, Finn and Gita all get free face painting. Gita has **both** reasons, and that is fine: OR is true when at least one part is true. Only Hugo, with no reason at all, has to pay.
:::
:::

Two switches **side by side** make OR: the electricity can go through either one, so the lamp lights if at least one switch is on.

## NOT: turning it round {#sec-not}

::: definition NOT {#def-not}
**NOT A** is true when A is false, and false when A is true. NOT turns a condition round.
:::

"Not raining" is true on a dry day. "NOT (the door is locked)" is true when the door is unlocked. If you put NOT in front of a condition twice, you get back to where you started.

::: theorem Two NOTs cancel {#thm-double-not}
NOT (NOT A) has the same answer as A, whatever A is.
:::

::: proof
If A is true, then NOT A is false, and NOT (NOT A) is true again, the same as A. If A is false, then NOT A is true, and NOT (NOT A) is false, again the same as A. Those are the only two cases.
:::

That is why "It is **not** true that the shop is **not** open" means "the shop is open". It sounds clumsy, but logic does not mind.

NOT is most useful together with AND and OR.

::: example A good day for a kite {#ex-kite}
Ravi's rule for flying his kite is: "sunny AND NOT stormy". Work it out for the four kinds of day: sunny and stormy, sunny and calm, cloudy and stormy, cloudy and calm.

::: solution
First we work out the NOT part, then we join with AND.

| sunny? | stormy? | NOT stormy | sunny AND NOT stormy |
|---|---|---|---|
| true | true | false | false |
| true | false | true | **true** |
| false | true | false | false |
| false | false | true | false |

Ravi flies his kite on only **one** kind of day: sunny and not stormy. On a sunny stormy day the NOT part is false, so the AND is false: too dangerous!
:::
:::

::: widget gates
circuit: N = NOT S; K = U AND N
inputs: U; S
outputs: K
labels: U=Sunny; S=Stormy; N=Not stormy; K=Fly the kite
caption: Ravi's kite rule as a circuit. The NOT gate turns "stormy" round before it reaches the AND gate. Switch "Stormy" on and off with "Sunny" on, and watch the lamp. Then check every row of the table against [[#ex-kite]].
:::

Here is the order to work things out in, when a condition is built from several pieces.

::: algorithm Working out a joined condition {#alg-work-out}
1. Check each small condition on its own and write true or false next to it.
2. Work out every NOT: turn its answer round.
3. Work out anything inside brackets.
4. Join the answers with AND (both needed) or OR (one is enough).
:::

::: quiz
It is raining, and it is not cold. Which of these is **true**?
- [ ] raining AND cold
- [x] raining OR cold
- [ ] NOT raining
- [ ] NOT raining AND NOT cold
::: solution
"Raining" is true and "cold" is false. AND needs both, so the first is false. OR needs only one, so the second is true. NOT raining is false. In the last one, NOT raining is false, so the AND is false.
:::
:::

## Pictures of AND, OR and NOT {#sec-venn}

We can draw AND, OR and NOT with circles. Mrs Lee asked her class of 20 children: "Do you like apples? Do you like bananas?"

- 8 children like apples but not bananas.
- 5 like bananas but not apples.
- 4 like both.
- 3 like neither.

The left circle holds everyone who likes apples, and the right circle everyone who likes bananas. The 4 children who like both stand in the part where the circles **overlap**. The 3 who like neither stand outside both circles.

::: widget venn
sets: 2
labels: Apples; Bananas
expr: Apples and Bananas
caption: The shaded part is "likes apples AND likes bananas": the overlap of the two circles. Type "Apples or Bananas" into the box and see which parts are shaded now. Then try "not Apples". Which parts are left?
:::

::: example Counting in the circles {#ex-counting}
How many of Mrs Lee's children like apples AND bananas? Apples OR bananas? How many do NOT like apples?

::: solution
- **Apples AND bananas**: only the overlap, **4** children.
- **Apples OR bananas**: everyone inside at least one circle: 8 + 4 + 5 = **17** children. The 4 in the overlap count once, not twice.
- **NOT apples**: everyone outside the apples circle: the 5 who like only bananas and the 3 who like neither, **8** children.

Check: 17 children like at least one fruit, and 3 like neither, which makes all 20.
:::
:::

AND is the overlap, the part that is in **both** circles. OR is everything inside **either** circle. NOT is everything **outside** a circle. If you have sorted shapes in Venn diagrams in maths lessons, you have already been doing logic.

## When everyday words trick us {#sec-tricky}

In everyday talk, "and" and "or" do not always mean AND and OR. Computers always use the exact meanings, so we have to be careful.

**"Or" that means "one, but not both".** When Grandad says "You can have cake or ice cream", he probably means one of them, not both. Computer OR is different: it is also true when both parts are true. The "one but not both" kind of or has a name of its own, **exclusive or**, and you will meet it as the XOR gate in [[computer-hardware/logic-gates]].

**"And" that really means OR.** "Put the red and blue bricks in the box" sounds like AND. But no brick is red AND blue at the same time! What we mean is: put a brick in the box if it is red OR it is blue.

::: warning "Red and blue" is OR
Zoe tells a sorting robot: "Pick up every brick that is red AND blue." The robot looks at each brick. A red brick is red, but it is not blue, so "red AND blue" is false. A blue brick is not red, so false again. The robot picks up **nothing**, and Zoe thinks it is broken.

The robot did exactly what it was told. The right instruction is "Pick up every brick that is red OR blue." Whenever you write AND, ask yourself: can one thing really be both at the same time?
:::

::: quiz
A library sign says: "Children may borrow 5 books if they are under 12 or they have a library card." Leila is 9 and has a library card. May she borrow 5 books?
- [x] Yes
- [ ] No, because "or" means only one of them can be true
::: solution
Yes. In a rule like this, "or" means at least one; Leila has two reasons, and that is still fine. This is the computer meaning of OR.
:::
:::

## AND, OR and NOT in Scratch {#sec-scratch}

In Scratch, AND, OR and NOT are green blocks in the Operators group: `<<> and <>>`, `<<> or <>>` and `<not <>>`. Each has pointed spaces for conditions, and you can put blocks inside blocks.

::: example A number from 1 to 10 {#ex-scratch-range}
This script asks for a number from 1 to 10. What does the sprite say if the player types 0, 1, 5, 10 or 11?

```text
when green flag clicked
ask Choose a number from 1 to 10 and wait
if <<(answer) > 0> and <(answer) < 11>> then
  say Thank you!
else
  say That is not from 1 to 10.
```

::: solution
Both parts of the AND must be true.

| answer | answer > 0? | answer < 11? | AND | sprite says |
|---|---|---|---|---|
| 0 | false | true | false | That is not from 1 to 10. |
| 1 | true | true | true | Thank you! |
| 5 | true | true | true | Thank you! |
| 10 | true | true | true | Thank you! |
| 11 | true | false | false | That is not from 1 to 10. |

The AND keeps the number between two lines. Scratch has no "1 or more" block, so we say "more than 0"; for whole numbers that is the same thing.
:::
:::

::: history
In **1880** the English clergyman and teacher **John Venn** published his way of drawing overlapping circles to show how groups fit together, the diagrams now used in schools all over the world.

In **1937**, a 21-year-old student in America called **Claude Shannon** noticed something remarkable. Two electrical switches in a row behave exactly like AND, and two switches side by side behave like OR. So the logic that George Boole had written about in 1854 could be built out of switches. Every computer today makes its decisions with millions of tiny electronic switches doing AND, OR and NOT.
:::

## Try it yourself

**Hoop sorting.** Put two hoops (or two loops of string) on the floor so that they overlap. Label one "Red" and the other "Round". Sort a pile of objects or toys: red things in the Red hoop, round things in the Round hoop, red round things in the overlap, everything else outside. Then answer: how many things are red AND round? Red OR round? NOT red?

**Switch it.** If you have a simple electrical kit with a battery, two switches and a bulb, ask a grown-up to help you wire the two switches in a row, and then side by side. Which way gives AND, and which gives OR?

## Where this leads

AND, OR and NOT are everywhere from now on. In [[logic-and-decisions/truth-tables]] we list every combination of true and false so that we never miss a case, and in [[logic-and-decisions/logic-puzzles]] we use them to solve puzzles. Scratch games join conditions in [[scratch-programming/if-then-else]], and Python writes `and`, `or` and `not` in [[python-1/decisions-with-if]]. In [[computer-hardware/logic-gates]] you will see AND, OR and NOT as real electronic circuits.

::: summary
- **A AND B** is true only when both A and B are true. One "no" makes it false.
- **A OR B** is true when at least one of them is true, including when both are. It is false only when both are false.
- **NOT A** turns A round. Two NOTs cancel each other out.
- Work out a joined condition step by step: the small conditions, then NOT, then brackets, then AND and OR.
- In a Venn diagram, AND is the overlap, OR is everything inside either circle, and NOT is everything outside a circle.
- Everyday words can trick us: "cake or ice cream" usually means one, not both; "the red and blue bricks" means red OR blue.
- Scratch has green `and`, `or` and `not` blocks in the Operators group.
:::

## Exercises

::: exercise AND {level=1}
Is each one true or false?

1. (5 > 2) AND (3 > 1)
2. (5 > 2) AND (3 > 10)
3. (1 > 2) AND (3 > 10)

::: solution
1. Both parts are true, so it is **true**.
2. The second part is false, so it is **false**.
3. Both parts are false, so it is **false**.
:::
:::

::: exercise OR {level=1}
Is each one true or false?

1. (5 > 2) OR (3 > 10)
2. (1 > 2) OR (3 > 10)
3. (5 > 2) OR (3 > 1)

::: solution
1. The first part is true, so it is **true**.
2. Both parts are false, so it is **false**.
3. Both parts are true, so it is **true**. OR is happy with two yeses.
:::
:::

::: exercise NOT {level=1}
Today it is sunny, and it is not Saturday. Is each one true or false?

1. NOT sunny
2. NOT Saturday
3. NOT (NOT sunny)

::: solution
1. Sunny is true, so NOT sunny is **false**.
2. Saturday is false, so NOT Saturday is **true**.
3. NOT sunny is false, and NOT of that is **true**: two NOTs cancel.
:::
:::

::: exercise Who may ride? {level=2 check="2"}
The roller coaster rule is "taller than 120 cm AND with a grown-up". How many of these children may ride? (Enter the number.)

| child | Eli | Fay | Gus | Hal | Ivy | Jo |
|---|---|---|---|---|---|---|
| height | 119 cm | 135 cm | 122 cm | 140 cm | 120 cm | 128 cm |
| with a grown-up? | yes | no | yes | yes | yes | no |

::: solution
Eli is too short. Fay and Jo have no grown-up. Ivy is exactly 120 cm, which is not taller than 120 cm. Only **Gus and Hal** have both, so the answer is **2**.
:::
:::

::: exercise The brick box {level=2 check="7"}
A tub has 4 red bricks, 3 blue bricks and 5 yellow bricks. Max says, "Put the red and blue bricks in the box." How many bricks go in the box, if we do what Max **means**? (Enter the number.) How many would go in if a robot used AND exactly?

::: solution
Max means "red OR blue": 4 + 3 = **7** bricks. A robot using AND exactly would look for bricks that are red and blue at the same time. There are none, so it would put in 0 bricks.
:::
:::

::: exercise Which numbers? {level=2}
For which of the numbers 3, 8, 12 and 15 is this condition true?

> (the number > 5) AND NOT (the number > 12)

::: solution
| number | > 5? | > 12? | NOT (> 12) | AND |
|---|---|---|---|---|
| 3 | false | false | true | false |
| 8 | true | false | true | **true** |
| 12 | true | false | true | **true** |
| 15 | true | true | false | false |

It is true for **8 and 12**. "More than 5 and not more than 12" means the numbers from 6 to 12.
:::
:::

::: exercise The cinema rule {level=3 check="3"}
A cinema rule says: "You may see the film if (you are 12 or older OR you are with an adult) AND you have a ticket." How many of these six children may see the film? (Enter the number.)

| child | age | with an adult? | ticket? |
|---|---|---|---|
| Kim | 13 | no | yes |
| Lou | 9 | yes | yes |
| Max | 10 | no | yes |
| Ned | 14 | yes | no |
| Ola | 12 | no | yes |
| Pip | 8 | no | no |

::: solution
Work out the brackets first, then the AND with "ticket".

| child | 12 or older? | with an adult? | (… OR …) | ticket? | may see? |
|---|---|---|---|---|---|
| Kim | true | false | true | true | **yes** |
| Lou | false | true | true | true | **yes** |
| Max | false | false | false | true | no |
| Ned | true | true | true | false | no |
| Ola | true | false | true | true | **yes** |
| Pip | false | false | false | false | no |

**3** children: Kim, Lou and Ola. Ned is old enough and has an adult with him, but no ticket, and the AND needs that too.
:::
:::

::: exercise Write the condition {level=3}
A game asks the player to choose a whole number from 1 to 10, but **not** 5 (that number is already taken). Write the condition using AND and NOT, then write it as a Scratch `if` block. Which numbers from 0 to 12 make it true?

::: solution
In words: (answer > 0) AND (answer < 11) AND NOT (answer = 5).

In Scratch the `and` block takes only two conditions, so we put one `and` inside another:

```text
if <<<(answer) > 0> and <(answer) < 11>> and <not <(answer) = 5>>> then
  say Good choice!
else
  say Please choose again.
```

The numbers that make it true are 1, 2, 3, 4, 6, 7, 8, 9 and 10: nine numbers. 0, 11 and 12 fail the first two parts, and 5 fails the NOT part.
:::
:::

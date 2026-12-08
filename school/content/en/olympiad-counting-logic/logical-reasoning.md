Far away there is an island where every person is either a **knight** or a **knave**. Knights always tell the truth. Knaves always lie. You step off the boat and meet a man who says: "I am a knave." Something is wrong. If he were a knight, he would be telling the truth, so he would be a knave: impossible. If he were a knave, he would be lying, so he would not be a knave: impossible again! Nobody on the island can say that sentence. In this lesson we become detectives: we test every possibility, throw away the ones that lead to nonsense, and see what is left.

## Knights and knaves {#sec-knights}

::: definition Knights and knaves {#def-knights}
A **knight** always tells the truth: everything a knight says is true. A **knave** always lies: everything a knave says is false. Every person on the island is exactly one of the two.
:::

::: definition Contradiction {#def-contradiction}
A **contradiction** is a pair of facts that cannot both be true, such as "A is a knight" and "A is a knave". If a guess leads to a contradiction, the guess was wrong.
:::

::: theorem Nobody says "I am a knave" {#thm-no-knave}
No person on the island can say "I am a knave".
:::

::: proof
Try both cases. A knight saying it would be telling the truth, so he would be a knave: a contradiction. A knave saying it would be lying, so he would not be a knave: a contradiction too. Both cases are impossible, so nobody says it.
:::

::: example Both knaves? {#ex-both-knaves}
You meet two islanders, A and B. A says: "We are both knaves." What are A and B?
::: solution
**Try "A is a knight".** Then what A says is true, so A is a knave. Contradiction! So A is **not** a knight: A is a **knave**.

A is a knave, so A's sentence is false: it is **not** true that both are knaves. A is a knave, so B must be the one who is not: B is a **knight**.

Check: A (a knave) said something false. ✓
:::
:::

::: quiz
An islander says: "I am a knight." What can you tell?
- [ ] They must be a knight.
- [ ] They must be a knave.
- [x] They could be either.
::: solution
A knight would say it truthfully. A knave would also say it, as a lie. Neither case gives a contradiction, so we cannot tell. A sentence that every islander could say tells you nothing!
:::
:::

## Try every case {#sec-cases}

With two people there are only four possibilities: both knights, both knaves, or one of each in two ways. We can test them all in a **table of possibilities**.

::: theorem Testing every case {#thm-cases}
List every possible case. Cross out each case that leads to a contradiction with what was said. If exactly one case is left, it is the answer.
:::

::: proof
The true situation is one of the cases in the list, because the list has every case. The true situation cannot contradict the facts. So it is one of the cases we did not cross out, and if only one is left, it must be that one.
:::

::: example A table of possibilities {#ex-table}
A says: "B is a knave." B says: "A and I are both knights." What are A and B?
::: solution
Test the four cases. A knight's sentence must be true; a knave's sentence must be false.

| A | B | A says "B is a knave" | B says "both knights" | possible? |
|---|---|---|---|---|
| knight | knight | false, but A is a knight ✗ | | no |
| knight | knave | true ✓ | false ✓ | **yes** |
| knave | knight | true, but A is a knave ✗ | | no |
| knave | knave | true, but A is a knave ✗ | | no |

Only one case survives: **A is a knight and B is a knave.**
:::
:::

::: example Three islanders {#ex-three}
A says: "B is a knave." B says: "C is a knave." C says: "A and B are both knaves." What are they?
::: solution
Eight cases are a lot, so let's start with C, who says the most.

**Try "C is a knight".** Then A and B are both knaves. B is a knave, so "C is a knave" is false: that agrees. A is a knave, so "B is a knave" is false, which means B is a knight. But we said B is a knave. Contradiction! So C is a **knave**.

Now B says "C is a knave", which is **true**. Liars cannot say true things, so B is a **knight**.

A says "B is a knave", which is **false**, so A is a **knave**.

Check C: "A and B are both knaves" is false (B is a knight), and C is a knave. ✓

Answer: A knave, B knight, C knave.
:::
:::

::: example Who broke the vase? {#ex-vase}
One of four children broke a vase. Ann says: "Ben did it." Ben says: "Dan did it." Cara says: "I did not do it." Dan says: "Ben is lying." Exactly **one** of them is telling the truth. Who broke the vase?
::: solution
Look at Ben and Dan. Dan says Ben is lying, so if Ben's sentence is true, Dan's is false, and if Ben's is false, Dan's is true. So **exactly one** of Ben and Dan tells the truth.

Only one child tells the truth altogether, so Ann and Cara are both lying.

Cara's sentence "I did not do it" is a lie, so **Cara broke the vase**.

Check: Ann's sentence ("Ben did it") is false ✓. Ben's ("Dan did it") is false, so Dan's ("Ben is lying") is true. Exactly one true sentence. ✓
:::
:::

::: warning A guess is not an answer
Finding **one** case that works is not enough: another case might work too. To be sure, show that every other case leads to a contradiction, as in the table above. And always check your answer against **every** sentence at the end.
:::

## Logic grids {#sec-grids}

Some puzzles match people with things: who has which pet, who plays which instrument.

::: definition Logic grid {#def-grid}
A **logic grid** is a table with the people down the side and the things across the top. Put ✗ in a square when the clues rule it out and ✓ when it must be right.
:::

::: theorem One tick in every row and column {#thm-grid}
If each person has exactly one of the things and each thing belongs to exactly one person, then every row and every column of the grid has exactly one ✓. So when all but one square in a row (or column) have ✗, the last square is ✓; and when a square gets ✓, the rest of its row and column get ✗.
:::

::: proof
Each person (row) has one thing, so their row has one ✓. Each thing (column) belongs to one person, so its column has one ✓. If all the other squares in a line are ruled out, the ✓ can only be in the one left.
:::

::: example The band {#ex-band}
Dev, Ella, Finn and Gita play the drums, flute, guitar and piano, one instrument each.

1. Dev plays neither the flute nor the piano.
2. Ella plays neither the drums nor the flute.
3. Finn plays the piano or the drums.
4. Gita does not play the guitar.
5. Dev and the drummer walk to school together.

Who plays what?
::: solution
Clue 5 says the drummer is someone other than Dev, so Dev is not the drummer. With clue 1, Dev's row has ✗ for flute, piano and drums: **Dev plays the guitar**.

Ella: not drums, not flute (clue 2), not guitar (Dev has it). So **Ella plays the piano**.

Finn plays the piano or the drums (clue 3), and the piano is taken: **Finn plays the drums**.

Only the flute is left: **Gita plays the flute**. This agrees with clue 4.

| | drums | flute | guitar | piano |
|---|---|---|---|---|
| Dev | ✗ | ✗ | ✓ | ✗ |
| Ella | ✗ | ✗ | ✗ | ✓ |
| Finn | ✓ | ✗ | ✗ | ✗ |
| Gita | ✗ | ✓ | ✗ | ✗ |
:::
:::

## Putting things in order {#sec-order}

::: example Tallest to shortest {#ex-heights}
Ann is taller than Ben. Cara is shorter than Ben. Dan is taller than Ann. Eve is taller than Cara but shorter than Ben. Put the five children in order from tallest to shortest.
::: solution
Draw an arrow from each child to every child they are taller than: Ann → Ben, Ben → Cara, Dan → Ann, Eve → Cara, Ben → Eve.

Nobody is taller than Dan, so Dan is tallest. Then Ann (only Dan is above her). Then Ben. Ben is taller than both Eve and Cara, and Eve is taller than Cara.

Order: **Dan, Ann, Ben, Eve, Cara.**
:::
:::

::: widget graph
nodes: Dan@0,2; Ann@1,2; Ben@2,2; Eve@3,1; Cara@4,2
edges: Ann>Ben; Ben>Cara; Dan>Ann; Eve>Cara; Ben>Eve
algorithm: topo
start: Dan
caption: Each arrow points from a taller child to a shorter one. Step through the sort: a child is taken only when nobody left is taller. The order it finds is tallest to shortest.
:::

::: quiz
Pip is older than Quin, and Rae is older than Pip. Who is the youngest?
- [x] Quin
- [ ] Pip
- [ ] Rae
::: solution
Rae is older than Pip, and Pip is older than Quin, so the order from oldest is Rae, Pip, Quin. Quin is the youngest.
:::
:::

::: history Knights, knaves and Smullyan
The American logician and magician **Raymond Smullyan** made knights and knaves famous in his puzzle book *What Is the Name of This Book?*, published in 1978. He wrote many more books of logic puzzles, some of which lead up to deep ideas in mathematical logic.
:::

::: note For parents and teachers
Act the puzzles out: one person holds a card saying "knight" or "knave" and must speak accordingly. Encourage the child to write every case down and to say *why* each one fails ("if A were a knight, then …"). Expect two typical mistakes: stopping after finding one case that works without ruling out the others, and treating a knave's lie as "the opposite person is the knave". Simple logic puzzles came before in [[olympiad-puzzles/logic-puzzles]].
:::

## Where this leads {#sec-next}

Trying every case and crossing out contradictions is called **proof by exhaustion** and **proof by contradiction**; both are central in [[sequences-and-proof/proof]]. Ruling out cases is also the heart of [[olympiad-combinatorics-1/invariants]] and of winning strategies in [[olympiad-combinatorics-1/games]].

::: summary
- **Knights** always tell the truth, **knaves** always lie; nobody can say "I am a knave".
- Guess a case, follow it, and look for a **contradiction**; a case with a contradiction is impossible.
- A **table of possibilities** lists every case; the answer is the case that survives.
- Start with the person who says the most, or with two sentences that must disagree.
- In a **logic grid** every row and every column has exactly one ✓.
- Always check the answer against **every** clue.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-at-least-one level=1 check="1"}
A says: "At least one of us two is a knave." How many of A and B are knights?
::: solution
If A were a knave, the sentence would be false, so neither would be a knave, but A is one: contradiction. So A is a knight and the sentence is true: at least one is a knave, and it is not A, so B is a knave. **1** knight (A).
:::
:::

::: exercise {#exr-houses level=1 check="3"}
Ann, Ben and Cara live in houses number 1, 2 and 3, one each. Ann does not live in house 1 or house 3. Cara's number is bigger than Ben's. What is the number of Cara's house?
::: solution
Ann must live in house 2. Ben and Cara have houses 1 and 3, and Cara's number is bigger, so Cara lives in house **3** (and Ben in house 1).
:::
:::

::: exercise {#exr-same-type level=2 check="1"}
A says: "B and I are the same type." B says: "A is a knave." How many of them are knights?
::: solution
**Try "A is a knight".** Then B is the same type, a knight. But then B's sentence "A is a knave" must be true: contradiction. So A is a knave.

Now B's sentence "A is a knave" is true, so B is a knight. Check A: "same type" is false (A knave, B knight), and A is a knave ✓. **1** knight (B).
:::
:::

::: exercise {#exr-all-knights level=2 check="2"}
A says: "All three of us are knights." B says: "A is a knave." C says: "B is a knight." How many of the three are knights?
::: solution
If A were a knight, all three would be knights, but then B's sentence "A is a knave" would be true and false at once. So A is a knave.

B's sentence is true, so B is a knight. C's sentence "B is a knight" is true, so C is a knight. Check A: "all are knights" is false ✓. **2** knights (B and C).
:::
:::

::: exercise {#exr-boxes level=2 check="2"}
A prize is in one of three boxes. Box 1 says: "The prize is in this box." Box 2 says: "The prize is not in this box." Box 3 says: "The prize is not in box 1." Exactly one label is true. Which box holds the prize?
::: solution
Try each box.

- Prize in box 1: labels 1 and 2 are true. Two true labels ✗.
- Prize in box 2: label 1 false, label 2 false, label 3 true. One true label ✓.
- Prize in box 3: labels 2 and 3 are true ✗.

The prize is in box **2**.
:::
:::

::: exercise {#exr-race level=3 check="4"}
Ann, Ben, Cara, Dan and Eve ran a race with no ties. Ben finished straight after Ann. Cara beat Dan. Eve came third. Dan was not last. In which place did Ann finish?
::: hint
Ann and Ben take two places next to each other, and place 3 is taken.
:::
::: solution
Ann and Ben are next to each other and Eve is 3rd, so Ann and Ben are 1st and 2nd, or 4th and 5th.

If they were 1st and 2nd, Cara and Dan would be 4th and 5th, with Cara ahead, so Dan would be last. But Dan was not last ✗.

So Ann is **4th** and Ben 5th, Cara 1st and Dan 2nd. Check: every clue holds ✓.
:::
:::

::: exercise {#exr-how-many level=3 check="1"}
A says: "Exactly one of us three is a knight." B says: "Exactly two of us are knights." C says: "None of us is a knight." How many of them are knights?
::: hint
The three sentences cannot be true together. Can two of them be true at once?
:::
::: solution
The three sentences give different numbers of knights, so at most one of them is true. So at most one person is a knight.

If nobody were a knight, C's sentence would be true, so C would be a knight: contradiction. So there is exactly **1** knight, and the true sentence is "exactly one", which is A's. A is the knight; B and C are knaves (their sentences are false ✓).
:::
:::

::: exercise {#exr-pets level=3}
Three friends, Kim, Lou and Max, have one pet each: a cat, a dog and a rabbit. Each friend says one sentence, and the owner of the dog is the only one who lies. Kim: "Max has the cat." Lou: "I do not have the dog." Max: "Lou has the cat." Who has which pet?
::: hint
Try each friend in turn as the dog owner, the only liar.
:::
::: solution
Try each case for the dog owner.

- **Max has the dog.** Then Kim tells the truth, so Max has the cat. But Max has the dog ✗.
- **Lou has the dog.** Then Max tells the truth, so Lou has the cat. But Lou has the dog ✗.
- **Kim has the dog.** Then Lou and Max tell the truth. Lou: "I do not have the dog" ✓. Max: Lou has the cat. So Max has the rabbit. Kim lies: "Max has the cat" is false ✓.

Only the last case works: **Kim has the dog, Lou has the cat and Max has the rabbit.**
:::
:::

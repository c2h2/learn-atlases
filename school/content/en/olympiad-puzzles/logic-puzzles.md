Three friends, Ann, Ben and Zoe, each have one pet: a cat, a dog and a fish. Ben's pet has no legs. Ann does not have the cat. Who has which pet?

You do not need any sums to solve this puzzle. You need **logic**: careful thinking with clues. In this lesson we solve puzzles about who is who, signs that tell the truth or fib, and putting things in order.

## Clues and crossing out {#sec-clues}

::: definition Clue {#def-clue}
A **clue** is a piece of information that is true. A logic puzzle gives a few clues, and we use them to find the answer.
:::

A good way to use clues is to make a **table**. Write the names down the side and the choices along the top. Put a tick ✓ for "yes" and a cross ✗ for "no".

::: theorem The last one left {#thm-last-left}
If every choice but one has been crossed out, the one that is left must be the answer.
:::

::: proof
The puzzle has an answer, and it is one of the choices. All the other choices are wrong, because a true clue crossed them out. So the answer can only be the one left.
:::

::: example Who has which pet? {#ex-pets}
Solve the puzzle at the start. Ben's pet has no legs. Ann does not have the cat.
::: solution
"Ben's pet has no legs." Only the fish has no legs. So Ben has the **fish**. Cross out fish for Ann and Zoe.

"Ann does not have the cat." Ann cannot have the fish (Ben has it) or the cat. Only the dog is left, so Ann has the **dog**.

Zoe gets the pet that is left: the **cat**.

| | cat | dog | fish |
|---|---|---|---|
| Ann | ✗ | ✓ | ✗ |
| Ben | ✗ | ✗ | ✓ |
| Zoe | ✓ | ✗ | ✗ |

Check every clue: Ben's fish has no legs ✓. Ann has the dog, not the cat ✓.
:::
:::

::: warning Use every clue
Children often stop after the first clue and guess the rest. A guess can be wrong. Use the clues one at a time until only one answer is left, and then check that the answer agrees with **every** clue.
:::

## True or false? {#sec-true-false}

::: definition True and false {#def-true-false}
A **statement** is a sentence that is either **true** (it is right) or **false** (it is wrong). "A triangle has 3 sides" is true. "A cat has 6 legs" is false.
:::

::: example Every square, every rectangle {#ex-every}
Are these true or false? (a) "Every square has 4 sides." (b) "Every shape with 4 sides is a square."
::: solution
(a) **True.** All squares have 4 sides.

(b) **False.** A rectangle with two long sides and two short sides has 4 sides, but it is not a square. One example that does not fit is enough to show that "every" is false.
:::
:::

::: quiz
Is this true or false? "All numbers that end in 0 are even."
- [x] true
- [ ] false
::: solution
True. A number ending in 0 is a number of tens, like 10, 20, 30, and every ten can be split into pairs.
:::
:::

::: theorem Try every case {#thm-try-cases}
If the answer must be one of a few choices, try each choice in turn. Throw away every choice that disagrees with a clue. If only one choice is left, it is the answer.
:::

::: proof
The answer is one of the choices. A choice that disagrees with a true clue cannot be the answer. After all those are thrown away, the answer is still among the ones left, and only one is left.
:::

::: example The marble in the box {#ex-boxes}
A marble is hidden in one of three boxes. Each box has a sign.

- Box A: "The marble is in here."
- Box B: "The marble is not in here."
- Box C: "The marble is not in box A."

Only **one** sign tells the truth. Where is the marble?
::: solution
Try every case.

- If the marble is in A: sign A is true, sign B is true. That is 2 true signs. ✗
- If the marble is in B: sign A is false, sign B is false, sign C is true. That is 1 true sign. ✓
- If the marble is in C: sign A is false, sign B is true, sign C is true. That is 2 true signs. ✗

Only one case works. The marble is in **box B**.
:::
:::

## Putting things in order {#sec-order}

::: theorem Order chains {#thm-chain}
If Tom is taller than Sam, and Sam is taller than Lily, then Tom is taller than Lily.
:::

::: proof
Stand them in a line from tallest to shortest. Tom goes before Sam, and Sam goes before Lily. So Tom is before Lily: Tom is the tallest and Lily the shortest.
:::

::: example Three towers {#ex-towers}
Lia, Max and Noor build towers with 3, 5 and 7 blocks. Max's tower is taller than Lia's. Noor's tower is not the tallest. Lia's tower is not the shortest. How many blocks are in each tower?
::: solution
Lia's tower is not the shortest. And it is not the tallest, because Max's is taller. So Lia's tower is in the middle: **5 blocks**.

Max's tower is taller than 5 blocks, so Max has **7 blocks**.

Noor gets what is left: **3 blocks**. Check: Noor's tower is not the tallest ✓.
:::
:::

::: widget chart
data: Lia=5; Max=7; Noor=3
type: block
caption: The towers from the puzzle. Check each clue against the picture. Switch to a bar chart: does the order stay the same?
:::

::: application The river crossing
A farmer must take a wolf, a goat and a cabbage across a river. The boat holds the farmer and one more thing. The wolf may not be left alone with the goat, and the goat may not be left alone with the cabbage. Can you get everything across safely? Act it out with three toys, then try [[#exr-crossing]].
:::

::: history Old puzzles and a game of logic
The river crossing is very old. It appears in a collection of puzzles in Latin from about 1,200 years ago, linked to a teacher called **Alcuin of York**. Much later, in 1886, **Lewis Carroll**, who wrote *Alice's Adventures in Wonderland*, published *The Game of Logic*, a book that teaches reasoning with a board and counters.
:::

::: note For parents and teachers
Draw the table with the child and let them make the ticks and crosses. Act out ordering puzzles with toys, and act out the river crossing with three toys and a box as a boat. Ask "how do you know?" after every step. Expect guessing after the first clue, and expect "every" to be read as "some". Harder puzzles with liars and truth-tellers come in [[olympiad-counting-logic/logical-reasoning]].
:::

::: summary
- A **clue** is a true piece of information. Use the clues one at a time.
- A table of ticks and crosses keeps track of what you know.
- When all choices but one are crossed out, the last one left is the answer.
- If there are only a few choices, **try every case** and throw away the ones that break a clue.
- One example that does not fit shows that an "every" statement is false.
- Order clues form a chain: taller than a taller one is taller still.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-older level=1}
Ann is older than Bob. Who is younger?
::: solution
Ann is older than Bob, so **Bob** is younger.
:::
:::

::: exercise {#exr-false level=1}
True or false: "3 is bigger than 5."
::: solution
**False.** Counting goes 3, 4, 5, so 5 comes later and is bigger than 3.
:::
:::

::: exercise {#exr-fruit level=2}
Ella, Finn and Gus each have one fruit: an apple, a banana and a pear. Finn's fruit is yellow. Ella does not have the pear. Who has which fruit?
::: solution
The banana is the yellow fruit, so Finn has the **banana**. Ella cannot have the banana or the pear, so Ella has the **apple**. Gus has what is left: the **pear**.
:::
:::

::: exercise {#exr-race level=2 check="2"}
Four children run a race. Lily finishes before Mo. Mo finishes before Nia. Kai finishes last. In which place does Mo finish?
::: solution
Kai is 4th. The other three are in places 1, 2 and 3, in the order Lily, Mo, Nia. So Mo finishes **2nd**.
:::
:::

::: exercise {#exr-riddle level=2 check="7"}
I am a number bigger than 4 and smaller than 8. I am odd. I am not 5. What number am I?
::: solution
The numbers bigger than 4 and smaller than 8 are 5, 6 and 7. The odd ones are 5 and 7. It is not 5, so the number is **7**.
:::
:::

::: exercise {#exr-marble level=3}
A marble is hidden in one of three boxes. Box A says "The marble is not in box B." Box B says "The marble is in here." Box C says "The marble is not in here." Only **one** sign tells the truth. Where is the marble?
::: hint
Try each box in turn and count the true signs.
:::
::: solution
- Marble in A: sign A is true, sign B is false, sign C is true. 2 true signs. ✗
- Marble in B: sign A is false, sign B is true, sign C is true. 2 true signs. ✗
- Marble in C: sign A is true, sign B is false, sign C is false. 1 true sign. ✓

The marble is in **box C**.
:::
:::

::: exercise {#exr-threes-riddle level=3 check="12"}
I am a number between 10 and 15. When you count in 3s from 0, you land on me. What number am I?
::: hint
Count in 3s: 3, 6, 9, …
:::
::: solution
Counting in 3s: 3, 6, 9, 12, 15, … The numbers between 10 and 15 are 11, 12, 13 and 14. Only 12 is on the list. The number is **12**.
:::
:::

::: exercise {#exr-crossing level=3 check="7"}
In the river crossing, the farmer takes the wolf, the goat and the cabbage across. What is the fewest number of trips across the river?
::: hint
Which animal can never be left alone with anything? Take it first.
:::
::: solution
The goat must go first: if the wolf or the cabbage went first, the goat would be left with the other one. Then: come back, take the wolf, bring the goat back so it is not alone with the wolf, take the cabbage, come back, take the goat.

Counting the trips: goat over (1), back (2), wolf over (3), goat back (4), cabbage over (5), back (6), goat over (7). Why not fewer? Three things must cross one at a time, with a trip back in between: that is at least 5 trips. But with 5 trips the goat goes first, and then the second thing would be left alone with the goat on the far side. So something must come back once more, which adds a trip back and a trip over again. The answer is **7** trips.
:::
:::

::: exercise {#exr-heights level=3}
Pip is shorter than Ray. Sue is taller than Ray. Tia is shorter than Pip. Put the four children in order from tallest to shortest.
::: hint
Start with the two children in the first clue and add the others one at a time.
:::
::: solution
Pip is shorter than Ray: Ray, Pip. Sue is taller than Ray: Sue, Ray, Pip. Tia is shorter than Pip: Sue, Ray, Pip, Tia.

From tallest to shortest: **Sue, Ray, Pip, Tia**.
:::
:::

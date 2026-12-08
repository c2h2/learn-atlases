Somebody has eaten the last biscuit. There are three suspects: Ali, Bea and Cal. Ali was at football all afternoon. Bea is allergic to chocolate, and it was a chocolate biscuit. Who ate it?

You probably solved that in a few seconds, without writing anything down. You started with **every possibility** (Ali, Bea or Cal), then **crossed out** the ones that break a clue (Ali was out; Bea cannot eat chocolate), and only Cal was left. That is the whole secret of logic puzzles, and of a lot of computer programs too.

In this chapter we use everything from this course — true-or-false statements, AND, OR and NOT, and truth tables — to solve puzzles: number puzzles, grid puzzles, and puzzles about islanders who always tell the truth or always fib. Along the way we learn to be careful: to check every clue, and to make sure the answer we find is the **only** one.

## List and cross out {#sec-listing}

::: definition Possibility {#def-possibility}
A **possibility** is one way the answer to a puzzle could be. A **clue** is a statement that is true for the real answer. Any possibility that makes a clue **false** can be crossed out.
:::

This gives us a method that always works, as long as there are not too many possibilities to write down.

::: algorithm List and cross out {#alg-list}
1. List **every** possibility. Use a fixed order so that none is missed.
2. Take the clues one at a time. Cross out every possibility that makes the clue false.
3. When all the clues have been used, look at what is left:
   - **one** possibility: that is the answer;
   - **more than one**: the clues are not enough to decide;
   - **none**: the clues contradict each other (or there is a mistake).
4. Check the answer against **every** clue once more.
:::

::: example A mystery number {#ex-mystery-number}
I am thinking of a whole number from 1 to 20. It is even. It is more than 10. It is not a multiple of 4. Its digits add up to 5. What is my number?

::: solution
Step 1: the possibilities are 1, 2, 3, …, 20.

Step 2, one clue at a time:

- **Even**: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20 are left.
- **More than 10**: 12, 14, 16, 18, 20.
- **Not a multiple of 4**: 12, 16 and 20 are multiples of 4, so cross them out. 14 and 18 are left.
- **Digits add up to 5**: 1 + 4 = 5 but 1 + 8 = 9. Only 14 is left.

Step 3: one possibility remains, so the number is **14**. Step 4: 14 is even, more than 10, not a multiple of 4 (14 ÷ 4 = 3 remainder 2), and 1 + 4 = 5. Every clue is true.
:::
:::

::: example Three pets {#ex-pets}
Ali, Bea and Cal each have one pet: a cat, a dog or a fish, all different. Ali is allergic to fur. Bea's pet does not bark. Who has which pet?

::: solution
There are 6 ways to give out three different pets. We list them and test each clue. (Cats and dogs have fur; only dogs bark.)

| Ali | Bea | Cal | Ali's pet has no fur? | Bea's pet does not bark? |
|---|---|---|---|---|
| cat | dog | fish | ✗ | |
| cat | fish | dog | ✗ | |
| dog | cat | fish | ✗ | |
| dog | fish | cat | ✗ | |
| fish | cat | dog | ✓ | ✓ |
| fish | dog | cat | ✓ | ✗ |

The first clue crosses out four rows. The second clue crosses out one more. Only one row is left: **Ali has the fish, Bea has the cat and Cal has the dog**. Once a row is crossed out, we do not need to test it against the other clues.
:::
:::

## Grid puzzles {#sec-grids}

When there are more people and more things, listing every possibility gets long: four children and four clubs already give 24 ways. A **logic grid** keeps the work tidy.

::: definition Logic grid {#def-grid}
A **logic grid** has one row for each person and one column for each thing. We put a **✗** in a square when a clue says "not this one", and a **✓** when we know "this one". When each person has exactly one thing and each thing belongs to exactly one person, every row and every column ends with exactly one ✓.
:::

::: theorem The last square {#thm-last-square}
In a grid where each person has exactly one thing and each thing belongs to exactly one person:

1. If a row has ✗ in every square but one, the last square must be ✓.
2. If a square gets a ✓, every other square in its row **and** its column gets ✗.

The same two rules work for columns.
:::

::: proof
Each person has exactly one thing. If all the other things have been ruled out, only the last one is possible, so it must be theirs. And once we know a person's thing, they cannot have another one, and nobody else can have that thing.
:::

::: example After-school clubs {#ex-clubs}
Ella, Finn, Gwen and Harry each go to one club: football, chess, art or swimming, all different.

1. Ella does not like getting wet, and she does not play chess.
2. Gwen's club needs a board.
3. Finn and Harry have never played football.
4. Finn cannot swim yet.

Who goes to which club?

::: solution
Clue 2: chess is the only club with a board, so Gwen does chess. We put ✓ there, then ✗ in the rest of Gwen's row and the rest of the chess column.

Clue 1: Ella is not in swimming and not in chess: two ✗.

Clue 3: ✗ for Finn and for Harry in the football column.

Now look at the **football column**: Finn ✗, Gwen ✗, Harry ✗. Only Ella is left, so Ella does football (rule 1). Then Ella's row gets ✗ for art.

Clue 4: Finn is not in swimming. Finn's row now has ✗ for football, chess and swimming, so Finn does **art**. That leaves swimming for Harry.

|  | football | chess | art | swimming |
|---|---|---|---|---|
| Ella | ✓ | ✗ | ✗ | ✗ |
| Finn | ✗ | ✗ | ✓ | ✗ |
| Gwen | ✗ | ✓ | ✗ | ✗ |
| Harry | ✗ | ✗ | ✗ | ✓ |

**Ella: football. Finn: art. Gwen: chess. Harry: swimming.** Check every clue: Ella is not wet and not at chess; Gwen's chess needs a board; Finn and Harry are not at football; Finn is not swimming. All true.
:::
:::

::: warning Is it the only answer?
Suppose we had left out clue 4. Then Finn and Harry could be art and swimming **either way round**, and both answers would fit clues 1 to 3. If you stop at the first answer that works, you may never notice that a second one works too. A good puzzle has exactly **one** answer, and a careful solver checks that the clues really force it: every step should be a "must", never a "might". When two answers fit, the honest answer is "the clues are not enough".
:::

::: quiz
In a logic grid, a row has the squares ✗, ✗, empty, ✗. What goes in the empty square?
- [x] ✓
- [ ] ✗
- [ ] We cannot tell.
::: solution
Every person has exactly one thing, and three of the four have been ruled out. So the last one must be theirs: ✓.
:::
:::

## Truth-tellers and fibbers {#sec-truth-tellers}

On a faraway island live two kinds of people. **Truth-tellers** always tell the truth: everything they say is true. **Fibbers** always fib: everything they say is false. They look exactly the same, so the only way to tell them apart is to think about what they say.

The key idea: if someone is a truth-teller, their sentence must be **true**; if they are a fibber, their sentence must be **false**. So for each possibility, we check whether each person's kind **matches** whether their sentence is true.

::: example Who can say it? {#ex-who-can-say}
Can anyone on the island say "I am a fibber"?

::: solution
Try both kinds.

- A truth-teller would be telling the truth, so they would really be a fibber. But they are a truth-teller. That does not match.
- A fibber would be fibbing, so they would really not be a fibber: they would be a truth-teller. That does not match either.

Nobody on the island can ever say "I am a fibber". It is the same trap as "This sentence is false" from [[logic-and-decisions/true-or-false]].
:::
:::

::: example Ann and Bob {#ex-ann-bob}
You meet two islanders. Ann says: "We are both fibbers." What are Ann and Bob?

::: solution
There are two people, each a truth-teller (T) or a fibber (F), so there are 4 possibilities: a truth table. For each row we work out whether Ann's sentence, "Ann is a fibber AND Bob is a fibber", is true, and check that it matches Ann's kind.

| Ann | Bob | Ann's sentence is … | Ann's kind matches? |
|---|---|---|---|
| T | T | false | ✗ (a truth-teller cannot say something false) |
| T | F | false | ✗ |
| F | T | false | ✓ (a fibber says something false) |
| F | F | true | ✗ (a fibber cannot say something true) |

Only one row is left: **Ann is a fibber and Bob is a truth-teller**.

We can also reason in words. Ann cannot be a truth-teller, because then she would be a fibber, as she says. So Ann fibs, and her sentence is false. "We are both fibbers" is false, and Ann is a fibber, so Bob must be a truth-teller.
:::
:::

The figure does the matching for us. The left rule is Ann's kind ("ann" is true when Ann is a truth-teller); the right rule is her sentence. A row with ✓ is a row where they match.

::: widget truthtable
formula: ann
compare: not ann and not bob
caption: Each row is one possibility for Ann and Bob (T means truth-teller). The ✓ column shows where Ann's kind matches the truth of her sentence. There is only one ✓: that row is the answer. Now change the right-hand box to what Ann says in another puzzle, for example "not bob" ("Bob is a fibber"). How many rows work now?
:::

::: quiz
Cal says: "Two plus two is four." What kind of islander is Cal?
- [x] a truth-teller
- [ ] a fibber
- [ ] we cannot tell
::: solution
"Two plus two is four" is true. Fibbers never say anything true, so Cal must be a truth-teller.
:::
:::

## Puzzles as truth tables {#sec-tables}

Many puzzles are about things that happened or did not happen. Then every possibility is a row of a truth table, and every clue is a rule built with AND, OR and NOT.

::: example Who came to the party? {#ex-party}
Three friends, Ann, Ben and Cat, were invited to a party. We know:

1. Ann and Ben are not speaking, so they did not both come.
2. At least one of Ben and Cat came.
3. Cat never goes anywhere without Ann.
4. Ben never goes anywhere without Cat.

Who came?

::: solution
Each friend came (T) or did not (F): three conditions, so 8 rows. Each clue is a rule:

1. NOT (ann AND ben)
2. ben OR cat
3. NOT (cat AND NOT ann) — "Cat came without Ann" never happened.
4. NOT (ben AND NOT cat)

| ann | ben | cat | clue 1 | clue 2 | clue 3 | clue 4 | all four? |
|---|---|---|---|---|---|---|---|
| T | T | T | F | | | | ✗ |
| T | T | F | F | | | | ✗ |
| T | F | T | T | T | T | T | **✓** |
| T | F | F | T | F | | | ✗ |
| F | T | T | T | T | F | | ✗ |
| F | T | F | T | T | T | F | ✗ |
| F | F | T | T | T | F | | ✗ |
| F | F | F | T | F | | | ✗ |

As soon as one clue is false, the row is crossed out, so we leave the rest of that row empty. Only one row passes all four clues: **Ann and Cat came, and Ben did not**.
:::
:::

::: widget truthtable
formula: not (ann and ben) and (ben or cat)
caption: The party puzzle with only clues 1 and 2. Look at the last column: 4 rows are still possible. Click at the end of the rule and type " and not (cat and not ann)" to add clue 3: how many rows are left? Then add " and not (ben and not cat)". Scroll right to the last column; the single T is the answer.
:::

::: history
**Lewis Carroll**, the author of *Alice's Adventures in Wonderland*, was also a mathematics teacher at Oxford under his real name, Charles Dodgson. In **1896** he published *Symbolic Logic*, a book full of comic puzzles about babies, crocodiles and pigs, written to make logic fun for young people. He also invented a square diagram for sorting things by two properties, the idea behind the **Carroll diagram** used in schools.

The puzzles about truth-tellers and fibbers became famous through the American logician **Raymond Smullyan**, whose book *What Is the Name of This Book?* (**1978**) is full of islands of "knights" who always tell the truth and "knaves" who always lie. Smullyan used them to lead readers, step by step, towards some of the deepest ideas in logic.
:::

## Try it yourself

**Make your own grid puzzle.** Choose three friends and three things (favourite fruits, pets, colours). Decide the answer secretly. Write clues, one at a time, and after each one check how many answers are still possible. Stop when exactly one answer is left. Give the clues to someone at home: can they solve it? Can they solve it without your last clue? If they can, that clue was not needed.

**Truth-teller game.** Play with three or more people. Each player secretly draws a card: "truth-teller" or "fibber". Take turns to say one sentence about yourself or another player ("Sam is a fibber", "I have a dog"). The others try to work out everybody's card.

## Where this leads

Listing every possibility and crossing out the ones that break a rule is called **brute force** or **exhaustive search**, and computers are very good at it, because they can check millions of possibilities in a second. You will write such searches yourself in Python, and in [[algorithms-1/what-makes-an-algorithm]] you will see how careful, step-by-step methods turn into algorithms. The logic in this course also runs the circuits of [[computer-hardware/logic-gates]], and the question "is this the only answer?" is one every good tester asks.

::: summary
- A **possibility** is one way the answer could be. A **clue** is a statement that is true for the real answer.
- **List and cross out**: write every possibility in a fixed order, then cross out each one that makes a clue false.
- One possibility left: the answer. More than one: not enough clues. None: the clues contradict each other.
- A **logic grid** keeps the work tidy: ✗ for "not this", ✓ for "this one". A row with one empty square left gets ✓; a ✓ puts ✗ in the rest of its row and column.
- Truth-tellers' sentences are true; fibbers' sentences are false. Test each possibility: does each person's kind match the truth of what they say?
- Clues written with AND, OR and NOT turn a puzzle into a truth table.
- Always check the answer against every clue, and check that it is the **only** answer.
:::

## Exercises

::: exercise Another mystery number {level=1 check="15"}
I am a whole number from 1 to 20. I am odd. I am more than 10. I am a multiple of 5. What number am I? (Enter the number.)

::: solution
Odd: 1, 3, 5, …, 19. More than 10: 11, 13, 15, 17, 19. Multiple of 5: only **15**. Check: 15 is odd, more than 10, and 15 = 3 × 5.
:::
:::

::: exercise Who said it? {level=1}
On the island, Dan says "Fish can fly." What kind of islander is Dan?

::: solution
"Fish can fly" is false. Truth-tellers never say false things, so Dan is a **fibber**.
:::
:::

::: exercise Three ways or six? {level=1 check="6"}
Three children each get one of three different hats. How many different ways can the hats be given out? (Enter the number.)

::: solution
The first child can get any of the 3 hats, the second child either of the 2 that are left, and the third child gets the last one. That makes 3 × 2 × 1 = **6** ways, just like the six rows in [[#ex-pets]].
:::
:::

::: exercise Fruit grid {level=2}
Ivy, Jack, Kai and Lily each have a different favourite fruit: apple, banana, grapes or orange.

1. Neither Ivy nor Lily likes bananas.
2. Kai's fruit has the same name as a colour.
3. Lily does not like apples.

Use a grid to find each child's favourite fruit.

::: solution
Clue 2: the only fruit whose name is also a colour is the orange, so Kai: orange (✓, and ✗ in the rest of Kai's row and the orange column).

Clue 1: ✗ for Ivy and Lily under banana. The banana column now has ✗ for Ivy, Kai and Lily, so **Jack: banana**.

Clue 3: ✗ for Lily under apple. Lily's row has ✗ for apple, banana and orange, so **Lily: grapes**. That leaves **Ivy: apple**.

|  | apple | banana | grapes | orange |
|---|---|---|---|---|
| Ivy | ✓ | ✗ | ✗ | ✗ |
| Jack | ✗ | ✓ | ✗ | ✗ |
| Kai | ✗ | ✗ | ✗ | ✓ |
| Lily | ✗ | ✗ | ✓ | ✗ |
:::
:::

::: exercise Cal and Dee {level=2}
On the island, Cal says: "Dee is a truth-teller." Dee says: "Cal and I are different kinds." What are Cal and Dee?

::: solution
| Cal | Dee | Cal's sentence | matches Cal? | Dee's sentence | matches Dee? |
|---|---|---|---|---|---|
| T | T | true | ✓ | false | ✗ |
| T | F | false | ✗ | | |
| F | T | true | ✗ | | |
| F | F | false | ✓ | false | ✓ |

Only the last row works: **both are fibbers**. Check: Cal fibs when he says Dee is a truth-teller (she is not). Dee fibs when she says they are different kinds (they are the same kind).
:::
:::

::: exercise Not enough clues {level=2 check="2"}
Use only clues 1, 2 and 3 of the party puzzle in [[#ex-party]]. How many rows of the truth table pass all three clues? (Enter the number.)

::: solution
From the table in [[#ex-party]], the rows that pass clues 1, 2 and 3 are (T, F, T) and (F, T, F): Ann and Cat came, or only Ben came. That is **2** rows, so without clue 4 we could not tell which is true. Clue 4 ("Ben never goes without Cat") crosses out the row where Ben came alone.
:::
:::

::: exercise Three islanders {level=3}
Eve says: "Fred is a fibber." Fred says: "Gus is a fibber." Gus says: "Eve and Fred are both fibbers." What are Eve, Fred and Gus? (Hint: there are 8 rows. Try each one.)

::: solution
Write T for truth-teller and F for fibber. A row works only if every person's sentence is true when they are T, and false when they are F.

| Eve | Fred | Gus | Eve's sentence (Fred is F) | Fred's (Gus is F) | Gus's (Eve and Fred are F) | works? |
|---|---|---|---|---|---|---|
| T | T | T | false: ✗ | | | no |
| T | T | F | false: ✗ | | | no |
| T | F | T | true: ✓ | false: ✓ | false: ✗ | no |
| T | F | F | true: ✓ | true: ✗ | | no |
| F | T | T | false: ✓ | false: ✗ | | no |
| F | T | F | false: ✓ | true: ✓ | false: ✓ | **yes** |
| F | F | T | true: ✗ | | | no |
| F | F | F | true: ✗ | | | no |

Only one row works: **Eve is a fibber, Fred is a truth-teller and Gus is a fibber**. Check: Eve fibs about Fred (he is a truth-teller). Fred truthfully says Gus is a fibber. Gus fibs, because Fred is not a fibber.
:::
:::

::: exercise Too many clues? {level=3}
A puzzle says: "I am a whole number from 1 to 10. I am even. I am more than 7. I am odd." What is the answer? What has gone wrong?

::: solution
Even: 2, 4, 6, 8, 10. More than 7: 8, 10. Odd: neither 8 nor 10 is odd, so **nothing** is left.

There is no answer, because two of the clues **contradict** each other: no number is both even and odd. Step 3 of the list-and-cross-out method warns about this: when no possibility survives, the clues cannot all be true. In a real puzzle, that means the puzzle-maker made a mistake, or you did, so check your crossing out before you give up.
:::
:::

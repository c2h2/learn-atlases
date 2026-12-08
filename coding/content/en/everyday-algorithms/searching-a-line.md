Ten playing cards lie face down on the table in a row. Each card has a number written on it, and somewhere in the row is the number 42. You may turn over one card at a time to look, then turn it back. How will you find 42, and how many cards will you need to turn over?

There is no clever trick here: the cards could be in any order, so 42 could be anywhere. You will have to look at them one by one. But change one thing — put the cards **in order** before they are turned face down — and suddenly the halving trick from [[everyday-algorithms/guess-my-number]] works again, and a row of a thousand cards can be searched in ten turns.

Searching is one of the things computers do most. Every time you look up a word, a contact on a phone or a song in a playlist, a program is searching a list. In this chapter we search lines of cards in two ways, count how many cards we turn over, and find out why computers like to keep things sorted.

You need: about 15 index cards or scraps of paper, a pencil, and a partner.

## The searching game {#sec-game}

Make the game first. Write a different number from 1 to 99 on each of ten cards. Your partner shuffles them and lays them face down in a row, without letting you see. Then your partner says a number that is on one of the cards: "Find 42." Turn over one card at a time. Count every card you turn over. When you find 42, stop and say how many turns you needed. Then swap.

Play a few times. Sometimes you will be lucky and find the card at once; sometimes you will need all ten turns. Is there any way to do better? If the cards are shuffled, there is not: the card you have not looked at yet could be anything.

::: definition Searching {#def-searching}
**Searching** means finding where a particular item — the **target** — is in a collection of items, or finding out that it is not there at all. Each time we look at an item to see whether it is the target, we make one **check**.
:::

Counting checks is how we will measure how good a search method is. Turning over a card is one check. A computer comparing one name in a list with the name it wants is also one check.

## Looking one by one {#sec-linear}

When the cards are in no particular order, the sensible method is to start at one end and go along the line.

::: algorithm Linear search {#alg-linear}
1. Start at the first card in the line.
2. Turn it over. If it is the target, stop: you have found it.
3. If there is another card, move to the next card and go back to step 2.
4. If there are no cards left, stop: the target is not in the line.
:::

It is called **linear search** because it follows the line. Going in order, from one end, matters: if you turn cards over at random, you will soon forget which ones you have already looked at, and you may check the same card twice.

::: example Finding 42 {#ex-find-42}
The ten cards, from left to right, are 17, 4, 58, 23, 91, 42, 8, 66, 35, 12. Use linear search to find 42. How many checks?

::: solution
| check | position | card | is it 42? |
|---|---|---|---|
| 1 | 1 | 17 | no |
| 2 | 2 | 4 | no |
| 3 | 3 | 58 | no |
| 4 | 4 | 23 | no |
| 5 | 5 | 91 | no |
| 6 | 6 | 42 | **yes — stop** |

**6** checks. We never look at the last four cards.
:::
:::

::: example A card that is not there {#ex-not-there}
Same ten cards. Now search for 50. How many checks before you can say "50 is not here"?

::: solution
We turn over 17, 4, 58, 23, 91, 42, 8, 66, 35, 12 and none of them is 50. Only after the **10th** check can we be sure. Even if we had a feeling after five cards that 50 was not there, we could not *know*: it might have been the very last card.

A missing target is the slowest search of all. Every card must be checked.
:::
:::

How many checks linear search takes depends on where the target is. Computer scientists give the two extremes names.

::: definition Best case and worst case {#def-cases}
The **best case** of a method is the luckiest situation: the one that needs the fewest steps. The **worst case** is the unluckiest: the one that needs the most steps.
:::

For linear search on a line of 10 cards, the best case is 1 check (the target is the first card) and the worst case is 10 checks (the target is the last card, or not there at all).

::: theorem Checks in linear search {#thm-linear}
On a line of $n$ cards, linear search makes at least 1 check and at most $n$ checks. If the target is not there, it always makes $n$ checks.
:::

::: proof
Each check looks at a different card, and the search stops as soon as it finds the target or runs out of cards. So it can never make more checks than there are cards; and if the target is missing, it has to look at every card before it may stop.
:::

On average, if the target is equally likely to be anywhere in the line, linear search makes about half as many checks as there are cards: for 10 cards, 5½ checks on average. That is fine for 10 cards. It is not fine for ten million.

Try linear search in the figure. The cards are in no order, so this time only linear search is allowed.

::: widget searcher
list: 17; 4; 58; 23; 91; 42; 8; 66; 35; 12
target: 42
method: linear
caption: Linear search on ten shuffled cards. Step through to find 42, and count the checks. Then type a target that is not in the list, such as 50. How many checks now? Which target gives the best case?
:::

::: quiz
A line of 20 shuffled cards. You use linear search. Which statement is true?
- [ ] You always need 20 checks.
- [ ] You need about 10 checks every time.
- [x] You need at least 1 check and at most 20.
- [ ] If the target is not there, you can stop after 10 checks.
::: solution
The best case is 1 check (the target is the first card), the worst case is 20 (it is last, or missing). About 10 is only the *average*: some searches take more, some fewer. And a missing target always needs all 20 checks, because the last card might have been the one.
:::
:::

## When the line is sorted {#sec-sorted}

Now play the game again, with one change. Your partner puts the ten cards **in order**, smallest on the left, before turning them face down. You know the cards are in order, but you still cannot see the numbers.

The first thing that changes is that you can **stop early** when the target is missing. Search for 50 in the sorted line 4, 8, 12, 17, 23, 35, 42, 58, 66, 91: you turn over 4, 8, 12, 17, 23, 35, 42 and then 58. Since 58 is already bigger than 50, and every card to its right is bigger still, 50 cannot be there. You stop after 8 checks instead of 10.

That is a small saving. The big saving comes from remembering the guessing game. When you turn over the **middle** card of a sorted line, it tells you which half the target must be in, just like *higher* or *lower*.

::: algorithm Searching a sorted line by halving {#alg-binary}
1. The part of the line still to search starts as the whole line.
2. Turn over the card in the **middle** of that part. (If the part has an even number of cards, take the one just left of the middle.)
3. If it is the target, stop: you have found it.
4. If the target is **bigger** than the card, throw away that card and everything to its left. If the target is **smaller**, throw away that card and everything to its right.
5. If nothing is left, stop: the target is not in the line. Otherwise go back to step 2.
:::

Computer scientists call this **binary search**. It needs exactly the same counting as the guessing game: 15 cards need at most 4 checks, 31 cards at most 5, 1000 cards at most 10.

::: example Halving a line of 15 cards {#ex-binary-67}
Fifteen sorted cards: 3, 7, 12, 18, 23, 31, 38, 45, 52, 60, 67, 74, 81, 88, 95. Find 67 by halving.

::: solution
| check | part still to search | middle card | what it tells us |
|---|---|---|---|
| 1 | positions 1 to 15 | position 8: **45** | 67 is bigger: keep positions 9 to 15 |
| 2 | positions 9 to 15 | position 12: **74** | 67 is smaller: keep positions 9 to 11 |
| 3 | positions 9 to 11 | position 10: **60** | 67 is bigger: keep position 11 |
| 4 | position 11 | position 11: **67** | found! |

**4** checks. Linear search would have needed 11, because 67 is the 11th card.
:::
:::

::: example A missing card, by halving {#ex-binary-missing}
Same fifteen cards. Is 30 there?

::: solution
| check | part still to search | middle card | what it tells us |
|---|---|---|---|
| 1 | 1 to 15 | position 8: 45 | 30 is smaller: keep 1 to 7 |
| 2 | 1 to 7 | position 4: 18 | 30 is bigger: keep 5 to 7 |
| 3 | 5 to 7 | position 6: 31 | 30 is smaller: keep 5 |
| 4 | 5 | position 5: 23 | 30 is bigger: nothing left |

After **4** checks nothing is left, so 30 is not there. We only turned over four of the fifteen cards, but we *know* the answer: 30 would have had to sit between 23 and 31, and those two cards are next to each other.
:::
:::

The figure runs both methods side by side on the same sorted line, so you can race them.

::: widget searcher
list: 3; 7; 12; 18; 23; 31; 38; 45; 52; 60; 67; 74; 81; 88; 95
target: 67
method: both
caption: Linear search (top) and binary search (bottom) race to find 67. Step through and compare the numbers of checks. Then try 3, 95, 45 and a missing number such as 30. Is there any target for which linear search wins?
:::

::: warning Halving needs a sorted line
Binary search only works if the cards are **in order**. On a shuffled line it can give the wrong answer, and say "not there" when the card is there. Take the shuffled line 17, 4, 58, 23, 91, 42, 8, 66, 35, 12 and search for 42 by halving: the middle card (position 5) is 91, so 42 "must be" to its left; position 2 is 4, so 42 "must be" to its right, in positions 3 to 4; position 3 is 58, so 42 "must be" to its left — but nothing is left. The search says "42 is not here", but 42 is at position 6. The method trusted that the cards were sorted, and they were not.
:::

## Why sorting is worth it {#sec-why}

Binary search is very fast, but someone has to put the items in order first. That takes work (we will see how much in [[everyday-algorithms/sorting-cards]]). So when is it worth it?

- If you search **once**, sorting first is not worth it: one linear search is quicker than sorting the whole line.
- If you search **many times** — a dictionary is looked up millions of times, a phone's contacts every day — sorting once and then halving every time saves a huge amount of work.

That is why the world is full of sorted lists: dictionaries, indexes at the back of books, register lists in alphabetical order, phone contacts, library shelves. People sorted them so that searching would be quick.

::: example Words in alphabetical order {#ex-words}
A teacher has 12 animal word cards in alphabetical order: ant, bee, cat, dog, eel, fox, gnu, hen, owl, pig, rat, yak. How many checks do (a) linear search and (b) binary search need to find "owl"?

::: solution
(a) Linear search: ant, bee, cat, dog, eel, fox, gnu, hen, owl — **9** checks.

(b) Binary search: the middle of positions 1 to 12 is position 6, "fox". "Owl" comes after "fox" in the alphabet, so keep positions 7 to 12. The middle of 7 to 12 is position 9, "owl" — found in **2** checks.

Alphabetical order works exactly like number order: "earlier in the alphabet" plays the part of "smaller".
:::
:::

::: application Searching in real life
A paper dictionary or telephone directory has guide words at the top of each page ("owl – oyster") so that you can halve quickly without reading every word. Libraries shelve books in order of a code on the spine so that a librarian can walk straight to the right shelf. A search engine does something cleverer still: it builds a giant sorted index of words in advance, a little like the index at the back of a book, so that it can find pages containing your words without reading the whole web each time.
:::

::: history
Ordered lists for quick searching are far older than computers: the first English dictionary, Robert Cawdrey's *A Table Alphabeticall* of 1604, says in its title that its words are in alphabetical order. When electronic computers appeared, one of the first jobs they were given was searching and sorting long lists of records, and in 1946 John Mauchly described searching a sorted list by halving in a lecture course about the new machines. Writing a binary search with no mistakes is famously tricky: getting the "plus 1" and "minus 1" exactly right caught out many professional programmers in later years.
:::

## Try it yourself {#sec-try}

**The great card race.** Make two identical sets of 15 number cards. Lay one set face down **shuffled**, the other face down **in order**. Two players search for the same number at the same time, one in each line, turning one card at a time with a referee saying "go!" for each turn. Who wins most often? Play ten rounds and keep score.

**Dictionary halving.** Pick a word. Open a dictionary roughly in the middle and decide which half the word is in. Keep going, each time opening the middle of the part that is left, and count how many times you open the book. How many opens did you need? A dictionary with 1000 pages needs at most 10.

## Where this leads {#sec-leads}

[[everyday-algorithms/sorting-cards]] shows how to put the cards in order in the first place, and [[everyday-algorithms/counting-steps]] compares linear search and binary search for huge lists. In [[algorithms-1/linear-search]] and [[algorithms-1/binary-search]] you will write both searches as Python programs and trace them line by line.

::: summary
- **Searching** means finding a target in a collection, or finding out that it is not there. We count the **checks**.
- **Linear search** looks at the items one by one from the start. On $n$ items it needs between 1 check (**best case**) and $n$ checks (**worst case**); a missing target always needs all $n$.
- In a **sorted** line, linear search can stop early as soon as it passes the place where the target would be.
- **Binary search** turns over the middle of what is left and throws away half: 15 cards need at most 4 checks, 1000 cards at most 10.
- Binary search **only works on sorted items**. On a shuffled line it can wrongly say "not there".
- Sorting takes work, so it pays off when the same items are searched many times — which is why dictionaries, indexes and contact lists are sorted.
:::

## Exercises

::: exercise The missing card {level=1 check="8"}
Eight shuffled cards lie face down. You search for a number that is not on any of them, using linear search. How many cards do you turn over? (Enter the number of checks.)

::: solution
**8.** The target could be on the last card, so you have to check every card before you can say it is not there.
:::
:::

::: exercise The luckiest search {level=1 check="1"}
What is the best case for linear search on 20 cards? (Enter the number of checks.)

::: solution
**1** check: the target is the first card you turn over.
:::
:::

::: exercise Can you halve? {level=1}
For which of these could you use binary search? (a) finding a name in a class register in alphabetical order; (b) finding a red sock in a pile of washing; (c) finding a page number in a book; (d) finding a friend in a crowded playground.

::: solution
(a) and (c), because those are **in order**: names alphabetically, pages by number. Open the book in the middle, see whether the page you want is before or after, and so on. The sock pile (b) and the playground (d) are in no order, so you have to look one by one.
:::
:::

::: exercise Counting checks {level=2 check="9"}
The shuffled line is 17, 4, 58, 23, 91, 42, 8, 66, 35, 12. How many checks does linear search make to find 35? (Enter the number of checks.)

::: solution
35 is the 9th card, so linear search turns over 17, 4, 58, 23, 91, 42, 8, 66 and then 35: **9** checks.
:::
:::

::: exercise Halving to 81 {level=2 check="4"}
Search the sorted line 3, 7, 12, 18, 23, 31, 38, 45, 52, 60, 67, 74, 81, 88, 95 for 81 by halving. Write down each middle card you turn over. How many checks? (Enter the number of checks.)

::: solution
| check | part left | middle card | so |
|---|---|---|---|
| 1 | 1 to 15 | position 8: 45 | 81 is bigger: keep 9 to 15 |
| 2 | 9 to 15 | position 12: 74 | bigger: keep 13 to 15 |
| 3 | 13 to 15 | position 14: 88 | smaller: keep 13 |
| 4 | 13 | position 13: 81 | found |

**4** checks: 45, 74, 88, 81. Linear search would need 13.
:::
:::

::: exercise Stopping early {level=2 check="5"}
The sorted line is 4, 8, 12, 17, 23, 35, 42, 58, 66, 91. You use linear search for 20 and stop as soon as you turn over a card bigger than 20. How many checks do you make? (Enter the number of checks.)

::: solution
4, 8, 12, 17 are all smaller than 20; the 5th card, 23, is bigger, so 20 cannot be further along. You stop after **5** checks and say "20 is not here".
:::
:::

::: exercise The wrong method {level=3}
Leo uses halving on the shuffled line 17, 4, 58, 23, 91, 42, 8, 66, 35, 12 to look for 17. Follow his steps (take the middle card as in [[#alg-binary]]). What does he conclude, and why is he wrong?

::: solution
Positions 1 to 10: the middle is position 5, which is 91. 17 is smaller, so Leo keeps positions 1 to 4. Middle of 1 to 4 is position 2, which is 4. 17 is bigger, so he keeps 3 to 4. Middle of 3 to 4 is position 3, which is 58. 17 is smaller, so he keeps nothing. He concludes "17 is not here" after 3 checks. But 17 is the **first** card! Halving throws away a half only because, in a sorted line, the target cannot be in it. This line is not sorted, so the half he threw away contained 17.
:::
:::

::: exercise Sixty-three cards {level=3 check="6"}
In a sorted line of 31 cards, halving never needs more than 5 checks. What is the largest number of checks it could need on a sorted line of 63 cards? Explain. (Enter the number of checks.)

::: solution
**6.** The first check turns over the middle card, number 32. If that is not the target, either 31 cards are left to its left or 31 to its right, and we know 31 cards need at most 5 more checks. So 1 + 5 = 6. Doubling the line (and adding one) costs only one extra check — just like the doubling rule in [[everyday-algorithms/guess-my-number#thm-doubling]].
:::
:::

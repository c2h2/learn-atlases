Line up some of your toys, from the **smallest** to the **tallest**. How did you do it?

Perhaps you found the smallest toy first and put it at the start. Perhaps you just looked and moved toys about until it looked right. With four toys, that works. But what if there were a hundred toys? Or a thousand? Then you would need a plan: a list of steps that always works.

Things in order are everywhere. The numbers on the houses in a street go in order. The words in a dictionary are in order. Your birthday comes after some birthdays and before others. Computers put things in order all the time: the names in a contact list, the songs in a playlist, the highest scores in a game. In this lesson we learn how they do it, by **comparing two things at a time**.

## In order {#sec-order}

::: definition In order {#def-order}
A line of things is **in order**, smallest first, when each thing is the same as or smaller than the one after it. We could also go **biggest first**, but we must say which.
:::

To put things in order, we **compare** them.

::: definition Compare {#def-compare}
To **compare** two things means to look at them side by side and decide which one is bigger, or which one comes first.
:::

Comparing two things is quick: stand two toys side by side, and you can see which is taller. Comparing ten things at once is much harder. So the trick is to only ever compare **two** things at a time.

::: example Who is taller? {#ex-two}
Ali, Bea and Cal stand in a line. Ali is taller than Bea. Bea is taller than Cal. Put them in order, shortest first.

::: solution
Cal is shorter than Bea, and Bea is shorter than Ali. So the order, shortest first, is **Cal, Bea, Ali**.

We did not need to compare Ali and Cal: Ali is taller than Bea, who is taller than Cal, so Ali must be taller than Cal too.
:::
:::

## Swapping neighbours {#sec-swap}

Here is a plan that always works. Two things that stand next to each other in the line are **neighbours**. We walk along the line and look at each pair of neighbours. If they are the wrong way round, we **swap** them.

::: algorithm Swapping neighbours {#alg-swap}
1. Start at the beginning of the line.
2. Compare the first two neighbours. If the first one is bigger, swap them.
3. Move along one place and compare the next two neighbours. Swap them if they are the wrong way round.
4. Keep going until you reach the end of the line. That is one **walk**.
5. If you swapped anything on that walk, go back to step 1 and walk again. If you made no swaps at all, stop: the line is in order.
:::

::: example Four toys {#ex-toys}
Four toys stand in a line: a teddy (20 cm tall), a duck (8 cm), a giraffe (30 cm) and a robot (12 cm). Put them in order, shortest first, by swapping neighbours.

::: solution
We write the heights to keep track: **20, 8, 30, 12**.

**Walk 1.**

- Teddy (20) and duck (8): the wrong way round. Swap! Now: 8, 20, 30, 12.
- Teddy (20) and giraffe (30): the right way round. No swap.
- Giraffe (30) and robot (12): the wrong way round. Swap! Now: 8, 20, 12, 30.

**Walk 2.**

- Duck (8) and teddy (20): right. No swap.
- Teddy (20) and robot (12): wrong. Swap! Now: 8, 12, 20, 30.
- Teddy (20) and giraffe (30): right. No swap.

**Walk 3.**

- 8 and 12: right. 12 and 20: right. 20 and 30: right. **No swaps** at all, so we stop.

The order is **duck, robot, teddy, giraffe**. It took 3 walks and 3 swaps.
:::
:::

Look at walk 1 again. The giraffe, the tallest toy, was carried all the way to the end. On every walk, the biggest thing that is not yet in place moves along to its place, a bit like a bubble rising to the top of a drink. That is why computer people call this plan **bubble sort**.

::: theorem No swaps means in order {#thm-done}
If you walk along the whole line and make **no swaps**, the line is in order.
:::

::: proof
No swaps means that every pair of neighbours was the right way round: each thing was the same as or smaller than the one after it. That is exactly what "in order" means.
:::

::: example Five number cards {#ex-cards}
Put the cards **5, 2, 8, 1, 3** in order, smallest first, by swapping neighbours. Write down the line after each walk.

::: solution
| walk | line after the walk | swaps |
|---|---|---|
| 1 | 2, 5, 1, 3, 8 | 3 |
| 2 | 2, 1, 3, 5, 8 | 2 |
| 3 | 1, 2, 3, 5, 8 | 1 |
| 4 | 1, 2, 3, 5, 8 | 0 |

In walk 1, the 8 moves to the end. In walk 2, the 5 moves to its place. In walk 3, the 1 and the 2 swap. Walk 4 has no swaps, so we stop. Altogether there were $3 + 2 + 1 = 6$ swaps.
:::
:::

::: widget sorter
list: 5; 2; 8; 1; 3
algorithm: bubble
choose: false
caption: The cards from the example as bars. Press Step to compare one pair of neighbours at a time, and watch the tallest bar move to the end on the first walk. Count the swaps: do you get 6? Then press Shuffle and try a new line.
:::

::: warning Bigger numbers can look smaller
Which is bigger, 9 or 12? The 9 *looks* big, and 1 and 2 are small. But 12 has a ten in it, so **12 is bigger than 9**. When you compare numbers, think about how many they really mean, not how the digits look. Count out 9 and 12 counters if you are not sure.

And always say which way you are going. "Put them in order" could mean smallest first or biggest first. A computer needs to be told!
:::

::: quiz
Here is a line of cards: 3, 7, 4. You walk along and compare 3 and 7, then 7 and 4. How many swaps do you make on this walk?
- [ ] 0
- [x] 1
- [ ] 2
::: solution
3 and 7 are the right way round, so no swap. 7 and 4 are the wrong way round, so swap: the line becomes 3, 4, 7. That is **1** swap. The next walk makes no swaps, so we are done.
:::
:::

## Alphabetical order {#sec-abc}

Names and words have an order too.

::: definition Alphabetical order {#def-abc}
Words are in **alphabetical order** when they are in the order of their first letters in the alphabet: words starting with A first, then B, then C, and so on to Z.
:::

::: example Names on the coat pegs {#ex-names}
Put these names in alphabetical order for the coat pegs: Mo, Ava, Zak, Ben, Lily.

::: solution
We compare first letters: M, A, Z, B, L. In the alphabet, A comes first, then B, then L, then M, and Z is last. So the order is **Ava, Ben, Lily, Mo, Zak**.

We could also get there by swapping neighbours: compare two names, and swap them if the second one's first letter comes earlier in the alphabet.
:::
:::

What if two words start with the **same** letter, like *Sam* and *Sara*? Then we look at the **second** letter. Both have *a*. So we look at the **third** letter: *m* in Sam, *r* in Sara. M comes before R in the alphabet, so **Sam** comes before **Sara**. Keep going along the letters until you find two that are different.

::: intuition For the grown-up
Sorting (putting in order) is one of the most important jobs computers do, because things in order are fast to search: think of finding a word in a dictionary, or a name in a register. The plan here, swapping neighbours, is called **bubble sort**. It is not the fastest way, but children can act it out and check it by hand, and it shows the big idea: a computer can only compare **two** things at a time, so every sorting method is a plan for which pairs to compare. Children meet faster methods in [[everyday-algorithms]]. Note that "sort" means two things in computing: sorting into groups (the first lesson of this course) and sorting into order (this one).
:::

::: history
For the **1890** census of the United States, the government had to count and sort information about more than sixty million people. **Herman Hollerith** built machines that read holes punched in cards, one card per person. His sorting box could put cards into piles by what was punched on them. The work went far faster than counting by hand. His company later became part of IBM, one of the biggest computer companies of the twentieth century.
:::

## Try it yourself

**Human sort.** With five or more people, stand in a line in a jumbled order. Play swapping neighbours: the two people at the start compare heights (or birthdays, or shoe sizes) and swap places if they are the wrong way round, then the next two, and so on. Keep walking along the line until nobody swaps.

**Card sort.** Take the cards from 1 to 10 of one suit from a pack of cards, shuffle them and lay them in a row. Sort them by swapping neighbours. Count the swaps. Shuffle and try again: is it ever the same number?

**Bookshelf.** Put some of your books in alphabetical order by their titles, or by the author's name.

## Where this leads

This is the last lesson of the course. Next, in [[binary-and-data]], pictures, letters and sounds become numbers. Sorting comes back in [[everyday-algorithms]], with faster ways to sort and a quick way to search a line that is already in order.

::: summary
- A line is **in order** (smallest first) when each thing is the same as or smaller than the next one.
- To put things in order, **compare** two things at a time.
- **Swapping neighbours** (bubble sort): walk along the line and swap any two neighbours that are the wrong way round; keep walking until a walk has no swaps.
- On each walk, the biggest thing not yet in place moves along to its place.
- Compare numbers by how many they mean: 12 is bigger than 9.
- **Alphabetical order** goes by first letters; if they are the same, look at the next letter.
:::

## Exercises

::: exercise Three cards {level=1}
Put these cards in order, smallest first: 7, 3, 5.

::: solution
**3, 5, 7**. Check each pair of neighbours: 3 is smaller than 5, and 5 is smaller than 7.
:::
:::

::: exercise Animal words {level=1}
Put these words in alphabetical order: cat, ant, dog, bee.

::: solution
The first letters are c, a, d, b. In the alphabet: a, b, c, d. So: **ant, bee, cat, dog**.
:::
:::

::: exercise One swap {level=1 check="1"}
The line is 2, 6, 4. How many swaps does the first walk make? (Enter the number.)

::: solution
2 and 6: right way round, no swap. 6 and 4: wrong way round, swap: 2, 4, 6. So the walk makes **1** swap.
:::
:::

::: exercise The first walk {level=2 check="3"}
The line is 4, 1, 3, 2. Do **one** walk of swapping neighbours. How many swaps do you make on it? What is the line afterwards? (Enter the number of swaps.)

::: solution
- 4 and 1: swap. Line: 1, 4, 3, 2.
- 4 and 3: swap. Line: 1, 3, 4, 2.
- 4 and 2: swap. Line: 1, 3, 2, 4.

**3** swaps, and the line is now 1, 3, 2, 4. The 4 has moved to the end. One more swap (3 and 2) on the next walk finishes the job.
:::
:::

::: exercise Same first letter {level=2}
Put these names in alphabetical order: Tom, Ted, Tia.

::: solution
All three start with T, so we look at the second letters: o, e, i. In the alphabet: e, i, o. So the order is **Ted, Tia, Tom**.
:::
:::

::: exercise Biggest first {level=2}
Put these numbers in order, **biggest** first: 9, 12, 4, 20.

::: solution
**20, 12, 9, 4**. Watch out for 9 and 12: 12 is bigger, even though the digit 9 looks bigger than the digits 1 and 2.
:::
:::

::: exercise Back to front {level=3 check="3"}
The line is 3, 2, 1: the wrong way round completely. How many swaps does swapping neighbours make **altogether** to put it in order, smallest first? (Enter the number.)

::: solution
- Walk 1: 3 and 2, swap (2, 3, 1); 3 and 1, swap (2, 1, 3). 2 swaps.
- Walk 2: 2 and 1, swap (1, 2, 3); 2 and 3, no swap. 1 swap.
- Walk 3: no swaps, so stop.

Altogether $2 + 1 = 3$ swaps. Every pair of cards was the wrong way round, and each swap fixed one pair: 3 and 2, 3 and 1, 2 and 1.
:::
:::

::: exercise Line up by birthday {level=3}
Away from the screen. Write the birthdays of four people in your family on cards (only the month and the day). Put the cards in order through the year, from January to December, by swapping neighbours. How many walks did it take?

::: solution
For the grown-up: compare the months first; only if two months are the same, compare the days (just like comparing the second letter of two names). The number of walks depends on the starting order: with four cards it can be anything from 1 (already in order, one walk with no swaps) to 4. Make sure the last walk is a check walk with no swaps: stopping as soon as the line *looks* right is a very common slip.
:::
:::

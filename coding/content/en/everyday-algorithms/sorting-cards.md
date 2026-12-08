Deal yourself five playing cards and pick them up. Without thinking about it, you probably start moving them around until they are in order, smallest to largest. How did you do it? Did you look for the smallest card first? Did you pick up the cards one at a time and slide each one into place? Did you keep swapping cards that were the wrong way round?

All of these are **sorting methods**, and they are all good ones. But a computer cannot sort "without thinking about it": it needs every step spelt out, and it can only look at two things at a time and say which is bigger. In this chapter we turn three ways of sorting cards into exact algorithms, act each one out, and count how much work each one does. In [[everyday-algorithms/searching-a-line]] we saw why sorted things are so useful; now we find out how to sort them.

You need: a pack of playing cards (or ten cards with numbers on), and a partner.

## What sorting means {#sec-sorting}

::: definition Sorting {#def-sorting}
**Sorting** means putting items in order: numbers from smallest to largest, words in alphabetical order, people by height. The result is a **sorted** list: each item is no bigger than the one after it.
:::

Sorting by hand is easy because you can see all the cards at once. A computer cannot "see" a whole list. It works more like this game:

**The balance game.** Your partner lays five number cards face down in a row. You may not look at them. You may only point at two cards and ask "which is bigger?"; your partner peeks and tells you. You may also swap any two cards. Can you get the row into order? How many questions did you ask?

This is exactly the situation inside a computer: the only things it can do with the cards are **compare** two of them and **swap** two of them. (Computer Science Unplugged plays the same game with a balance scale and identical-looking pots of different weights: the scale is the only way to tell which is heavier.)

::: definition Comparison and swap {#def-compare}
A **comparison** looks at two items and finds out which is bigger. A **swap** makes two items change places. We measure how much work a sorting method does by counting its comparisons and its swaps.
:::

## Method 1: swap neighbours {#sec-bubble}

The simplest idea: walk along the row, look at each pair of **neighbours**, and if they are the wrong way round, swap them.

::: algorithm Bubble sort {#alg-bubble}
1. Start at the left end of the row.
2. Compare the card with its right-hand neighbour. If the left one is bigger, swap them.
3. Move one place to the right and repeat step 2, until you reach the end of the row. This walk along the row is called a **pass**.
4. If you made any swaps in this pass, go back to step 1 and do another pass. If a whole pass made **no** swaps, the row is sorted: stop.
:::

It is called **bubble sort** because the biggest card moves to the right in every swap it is part of, like a bubble rising in a glass of lemonade. After the first pass, the biggest card has reached the right-hand end, so the next pass can stop one place earlier.

::: example Bubble sort on five cards {#ex-bubble}
Sort 7, 3, 9, 2, 5 with bubble sort. Show the row after every comparison in the first pass, and after every pass.

::: solution
**Pass 1:**

| compare | wrong way round? | row afterwards |
|---|---|---|
| 7 and 3 | yes, swap | 3, 7, 9, 2, 5 |
| 7 and 9 | no | 3, 7, 9, 2, 5 |
| 9 and 2 | yes, swap | 3, 7, 2, 9, 5 |
| 9 and 5 | yes, swap | 3, 7, 2, 5, **9** |

The 9 has bubbled all the way to the end, where it belongs.

| pass | row after the pass | comparisons in the pass | swaps in the pass |
|---|---|---|---|
| 1 | 3, 7, 2, 5, **9** | 4 | 3 |
| 2 | 3, 2, 5, **7, 9** | 3 | 2 |
| 3 | 2, 3, **5, 7, 9** | 2 | 1 |
| 4 | **2, 3, 5, 7, 9** | 1 | 0 |

Pass 4 made no swaps, so the cards are sorted. Total: 4 + 3 + 2 + 1 = **10** comparisons and 3 + 2 + 1 = **6** swaps.
:::
:::

::: theorem What a pass of bubble sort does {#thm-pass}
After the first pass, the biggest card is at the right-hand end. After the second pass, the two biggest cards are at the end, in order; and so on. So with $n$ cards, at most $n - 1$ passes are needed, and each pass can stop one place earlier than the one before.
:::

::: proof
When the walk reaches the biggest card, that card is bigger than every neighbour it meets, so it is swapped one place to the right at every step until it reaches the end. In the next pass the same happens to the second biggest card, which stops just before the biggest. Each pass puts one more card in its final place, so after $n - 1$ passes only one card is left, and it must be the smallest, already at the front.
:::

## Method 2: pick the smallest {#sec-selection}

Here is another way, which many people use for a hand of cards: find the smallest card and put it first; then find the smallest of the rest and put it second; and so on.

::: algorithm Selection sort {#alg-selection}
1. Look along the unsorted part of the row (at the start, the whole row) and find the **smallest** card. Keep your finger on the smallest one you have seen so far, comparing it with each card in turn.
2. Swap the smallest card with the first card of the unsorted part. It is now in its final place, and the unsorted part is one card shorter.
3. If more than one card is left in the unsorted part, go back to step 1. Otherwise stop: the row is sorted.
:::

::: example Selection sort on five cards {#ex-selection}
Sort 7, 3, 9, 2, 5 with selection sort.

::: solution
| pass | unsorted part | smallest found | comparisons | row after the swap |
|---|---|---|---|---|
| 1 | 7, 3, 9, 2, 5 | 2 | 4 | **2**, 3, 9, 7, 5 (2 swapped with 7) |
| 2 | 3, 9, 7, 5 | 3 | 3 | **2, 3**, 9, 7, 5 (already in place: no swap) |
| 3 | 9, 7, 5 | 5 | 2 | **2, 3, 5**, 7, 9 (5 swapped with 9) |
| 4 | 7, 9 | 7 | 1 | **2, 3, 5, 7**, 9 (no swap) |

Finding the smallest of 5 cards takes 4 comparisons (with your finger on the first card, compare it with each of the other four). Total: 4 + 3 + 2 + 1 = **10** comparisons, but only **2** swaps.
:::
:::

Selection sort makes the same number of comparisons as bubble sort here, but far fewer swaps. If swapping is hard work — imagine sorting heavy boxes on a shelf — that matters a lot.

::: theorem Comparisons in selection sort {#thm-selection}
Selection sort on $n$ cards always makes $(n-1) + (n-2) + \dots + 2 + 1$ comparisons, whatever order the cards start in: 10 for 5 cards, 15 for 6, 45 for 10.
:::

The word **always** is important. Selection sort cannot tell that a row is already sorted: it still searches for the smallest card in every pass. Bubble sort can tell, because a pass with no swaps means "done".

## Method 3: slot each card into place {#sec-insertion}

The third method is how many card players sort a hand as it is dealt: pick up the cards one at a time, and slide each new card into the right place among the cards already in your hand.

::: algorithm Insertion sort {#alg-insertion}
1. The first card on its own is a sorted hand.
2. Take the next card. Compare it with the cards in your hand, starting from the right-hand end. While the card in your hand is bigger, the new card moves one place left past it.
3. When you meet a card that is not bigger (or reach the left end), stop: the new card goes there. Your hand is sorted again, and one card longer.
4. Repeat steps 2 and 3 until every card is in your hand.
:::

::: example Insertion sort on five cards {#ex-insertion}
Sort 7, 3, 9, 2, 5 with insertion sort.

::: solution
| new card | compared with | hand afterwards | comparisons |
|---|---|---|---|
| (start) | | 7 | 0 |
| 3 | 7 (bigger) | 3, 7 | 1 |
| 9 | 7 (not bigger) | 3, 7, 9 | 1 |
| 2 | 9, 7, 3 (all bigger) | 2, 3, 7, 9 | 3 |
| 5 | 9, 7 (bigger), 3 (not bigger) | 2, 3, 5, 7, 9 | 3 |

Total: 1 + 1 + 3 + 3 = **8** comparisons. Each time the new card moved past a bigger card counts as one swap of neighbours: 1 + 0 + 3 + 2 = **6** swaps.
:::
:::

::: example Sorting names {#ex-names}
Four name cards arrive one at a time: Mia, Ali, Zoe, Ben. Sort them into alphabetical order with insertion sort. "Bigger" now means "later in the alphabet".

::: solution
| new card | compared with | hand afterwards | comparisons |
|---|---|---|---|
| (start) | | Mia | 0 |
| Ali | Mia (later) | Ali, Mia | 1 |
| Zoe | Mia (earlier, so not bigger) | Ali, Mia, Zoe | 1 |
| Ben | Zoe (later), Mia (later), Ali (not later) | Ali, Ben, Mia, Zoe | 3 |

**5** comparisons. Any of our methods sorts words as well as numbers: all it needs is a way to compare two items. Names are compared letter by letter, so to compare "Mia" and "Max" we look at the second letters, i and a.
:::
:::

Insertion sort shines when the cards are **nearly sorted**. Each new card only moves a little way, so it is compared with only one or two cards. On a row that is already sorted, every new card is compared just once and stays where it is: 4 comparisons for 5 cards, no swaps.

::: warning Changing the rules halfway
When you sort by hand, it is tempting to mix methods: "I'll swap these two because I can see they're wrong, then pick out the smallest…" With your eyes on all the cards, you can get away with it. A computer cannot see all the cards, and a method that changes its rules as it goes is no longer an algorithm: you cannot be sure it finishes, cannot count its steps, and cannot explain it to someone else. Choose one method and follow its steps exactly, even when a shortcut looks obvious. A good test is to sort with your eyes closed, asking a partner "which is bigger?" each time.
:::

::: quiz
You sort 6, 2, 8, 4 with selection sort. What is the row after the first pass?
- [x] 2, 6, 8, 4
- [ ] 2, 4, 6, 8
- [ ] 2, 6, 4, 8
- [ ] 6, 2, 4, 8
::: solution
The smallest card is 2. It swaps places with the first card, 6, giving 2, 6, 8, 4. Only one card (the 2) is in its final place after one pass; the rest is still unsorted.
:::
:::

## Comparing the three methods {#sec-compare}

All three methods sort correctly. Which is best? It depends on the cards and on what is expensive. Here are the counts for five cards in different starting orders (worked out by acting each method out, and checked by a computer):

| starting row | bubble sort | selection sort | insertion sort |
|---|---|---|---|
| 7, 3, 9, 2, 5 (mixed) | 10 comparisons, 6 swaps | 10 comparisons, 2 swaps | 8 comparisons, 6 swaps |
| 1, 2, 3, 4, 5 (sorted) | 4 comparisons, 0 swaps | 10 comparisons, 0 swaps | 4 comparisons, 0 swaps |
| 2, 1, 3, 4, 5 (nearly sorted) | 7 comparisons, 1 swap | 10 comparisons, 1 swap | 4 comparisons, 1 swap |
| 5, 4, 3, 2, 1 (backwards) | 10 comparisons, 10 swaps | 10 comparisons, 2 swaps | 10 comparisons, 10 swaps |

Some things to notice:

- **Selection sort** always makes 10 comparisons for five cards, but very few swaps.
- **Insertion sort** is the quickest on sorted and nearly sorted rows.
- **Bubble sort** and insertion sort make the same number of swaps every time. (Each swap of two neighbours puts one wrong-way-round pair right, and both methods only swap neighbours.)
- For a backwards row, everything is slow except the number of swaps in selection sort.

Try them yourself in the figure. The buttons switch between methods; the counters show comparisons and swaps.

::: widget sorter
list: 6; 3; 9; 1; 7; 4; 8; 2
algorithm: bubble
caption: Eight cards sorted step by step. Run bubble sort, then selection sort, then insertion sort on the same list and write down the comparisons and swaps of each (you should get 28 and 15, 28 and 5, then 20 and 15). Then press Reversed and do it again. Which method suffers most from a backwards list?
:::

::: application Sorting in real life
Post offices sorted letters by hand into pigeonholes for each street long before computers. Libraries keep returned books on a "to be shelved" trolley and use something like insertion sort to slot each one into its place. A computer sorting a million songs by title uses faster methods than our three, such as **merge sort**, which you will meet later — but insertion sort is still used inside those methods for short bits of the list, because on a handful of items it is very quick.
:::

::: history
Sorting was a big job for machines long before electronic computers. Herman Hollerith's punched-card machines, first used for the United States census of 1890, read information from holes punched in cards, and card sorters built on the same idea dropped each card into a pile according to its holes. Offices sorted with such machines for decades. When stored-program computers were being designed in 1945, John von Neumann wrote a sorting program — merge sort — as one of the first tests of what such a machine could do.
:::

## Try it yourself {#sec-try}

**Sorting race.** Three people each get the same eight cards in the same shuffled order. One uses bubble sort, one selection sort, one insertion sort. A fourth person is the referee and counts comparisons out loud ("one… two…") for each sorter. Who finishes with the fewest comparisons? Who made the fewest swaps? Now try again with the cards already nearly in order.

**Sort the class.** Line up five to eight friends in a random order and sort them by height using bubble sort: only neighbours may swap, and they only swap if the left one is taller. The rest of the class counts the passes.

**Invent a method.** Can you invent a different way to sort cards that only compares two cards at a time? Write it as numbered steps and test it on 7, 3, 9, 2, 5. Does it always work?

## Where this leads {#sec-leads}

In [[everyday-algorithms/sorting-networks]] we sort six people at once, with many comparisons happening at the same time. [[everyday-algorithms/counting-steps]] shows what happens to the counts when there are 100 or 1000 cards instead of 5. Later, [[algorithms-1/bubble-sort]] and [[algorithms-1/insertion-sort]] write these methods as Python programs, and [[algorithms-1/merge-sort]] shows a much faster way to sort long lists.

::: summary
- **Sorting** puts items in order. A computer can only **compare** two items and **swap** two items, so we measure a sorting method by counting comparisons and swaps.
- **Bubble sort** walks along the row swapping neighbours that are the wrong way round. Each pass moves the biggest remaining card to the end. It stops after a pass with no swaps.
- **Selection sort** finds the smallest card and swaps it to the front, again and again. It always makes the same number of comparisons (10 for five cards), but very few swaps.
- **Insertion sort** slides each new card into place in a sorted hand. It is very quick on rows that are already nearly sorted.
- Which method is best depends on the starting order and on whether comparing or swapping is more work.
- Follow one method exactly: an algorithm must not change its rules as it goes.
:::

## Exercises

::: exercise One pass {level=1}
Do the first pass of bubble sort on 4, 1, 3, 2. Write down the row after each comparison.

::: solution
4 and 1: swap → 1, 4, 3, 2. 4 and 3: swap → 1, 3, 4, 2. 4 and 2: swap → 1, 3, 2, **4**. After the first pass the biggest card, 4, is at the end.
:::
:::

::: exercise Pick the smallest {level=1}
Do the first pass of selection sort on 6, 3, 9, 1. What is the row afterwards, and how many comparisons did you make?

::: solution
The smallest card is 1. It is swapped with the first card, 6: the row becomes **1, 3, 9, 6**. Finding the smallest of 4 cards takes **3** comparisons (6 with 3: 3 is smaller; 3 with 9: 3 still smallest; 3 with 1: 1 is smaller).
:::
:::

::: exercise Slot it in {level=1 check="3"}
Your sorted hand is 2, 4, 7, 9. You are dealt a 5 and use insertion sort, comparing from the right. How many comparisons do you make before the 5 is in place? (Enter the number of comparisons.)

::: solution
Compare with 9: bigger, move past. Compare with 7: bigger, move past. Compare with 4: not bigger, stop. **3** comparisons; the hand is 2, 4, 5, 7, 9.
:::
:::

::: exercise A backwards row {level=2 check="10"}
Sort 5, 4, 3, 2, 1 with bubble sort. Write the row after each pass. How many swaps do you make altogether? (Enter the number of swaps.)

::: solution
| pass | row afterwards | swaps |
|---|---|---|
| 1 | 4, 3, 2, 1, 5 | 4 |
| 2 | 3, 2, 1, 4, 5 | 3 |
| 3 | 2, 1, 3, 4, 5 | 2 |
| 4 | 1, 2, 3, 4, 5 | 1 |

4 + 3 + 2 + 1 = **10** swaps. Every comparison found a wrong-way-round pair, because every pair in a backwards row is the wrong way round.
:::
:::

::: exercise Six cards {level=2 check="15"}
How many comparisons does selection sort make on six cards? Does it matter what order they start in? (Enter the number of comparisons.)

::: solution
Finding the smallest of 6 takes 5 comparisons, of the remaining 5 takes 4, then 3, 2, 1: 5 + 4 + 3 + 2 + 1 = **15**. The order does not matter: selection sort always searches the whole unsorted part.
:::
:::

::: exercise Already sorted {level=2 check="4"}
How many comparisons does insertion sort make on 1, 2, 3, 4, 5, which is already sorted? (Enter the number of comparisons.)

::: solution
Each new card (2, then 3, 4, 5) is compared once with the card to its left, which is smaller, so it stays put. That is **4** comparisons and no swaps. Selection sort would still make 10.
:::
:::

::: exercise Nearly sorted {level=3}
A librarian's shelf of books is nearly in order: 2, 1, 3, 4, 5 (just the first two swapped). Count the comparisons for each of the three methods. Which would you recommend, and why?

::: solution
Bubble sort: pass 1 makes 4 comparisons and swaps 2 and 1; pass 2 makes 3 comparisons and no swaps, so it stops: **7** comparisons. Selection sort: 4 + 3 + 2 + 1 = **10** comparisons, as always. Insertion sort: 1 is compared with 2 and slides in front (1 comparison), then 3, 4 and 5 each need 1 comparison: **4** comparisons. Insertion sort is best for a nearly sorted shelf: each book only has to move a short way, and the books that are already in place cost one comparison each.
:::
:::

::: exercise When can bubble sort stop? {level=3}
Explain why bubble sort may stop as soon as a pass makes **no** swaps, even if it has not done all its passes yet.

::: solution
A pass compares every pair of neighbours in the part of the row it walks along. If it made no swaps, every neighbour was already no bigger than the one on its right. The cards beyond that part are the biggest ones, already in their final places from earlier passes. So every card is no bigger than the card after it all the way along: that is exactly what "sorted" means. More passes would just compare the same pairs again and change nothing.
:::
:::

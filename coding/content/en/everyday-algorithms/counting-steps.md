Two friends each have a method for finding a name in the school register. Maya reads the names one by one from the top. Josh opens the register in the middle and halves, as in [[everyday-algorithms/guess-my-number]]. With a register of 10 names, they both finish in a few seconds and it hardly matters who is quicker. But what about the phone book of a whole city, or the list of every library book in the country?

To compare methods fairly, we do not race them with a stopwatch on one example. Stopwatches measure how fast the person (or the computer) is, how lucky the example was, and whether someone sneezed. Instead, we **count the steps** a method takes, and we ask how the count **grows** when the job gets bigger. That one question — "what happens if there are twice as many?" — is how computer scientists tell a good algorithm from a poor one.

You need: paper, a pencil and, for the activities, a pack of cards.

## What counts as a step? {#sec-step}

First we must agree what to count. We choose the one action that a method does again and again, and that takes most of its time.

::: definition Step count {#def-step-count}
The **step count** of a method is the number of times it does its main action. For searching, the main action is a **check** (looking at one item to see if it is the target). For sorting, it is a **comparison** (looking at two items to see which is bigger).
:::

The step count usually depends on the size of the job — how many cards, names or numbers there are — and on our luck. In [[everyday-algorithms/searching-a-line]] we met the **best case** and the **worst case**. In this chapter we mostly count the worst case, because it gives a promise: "however unlucky you are, it will never take more than this".

::: algorithm Comparing two methods {#alg-compare}
1. Decide what counts as one step.
2. Work out the step count of each method for a small job, in the worst case. Act it out if you need to.
3. Work it out again for a job twice as big, and ten times as big.
4. Look at how each count **grows**. The method whose count grows more slowly will win on big jobs, even if it loses on small ones.
:::

::: example Eight cards {#ex-eight}
Eight cards lie in a sorted line. How many checks do linear search and binary search need in the worst case?

::: solution
**Linear search:** the worst case is that the target is the last card, or not there at all: **8** checks.

**Binary search:** the first check is the middle card (number 4). In the worst case the target is on the bigger side, where 4 cards are left; the next check leaves 2, then 1, then that last card is checked: **4** checks.

With 8 cards, binary search saves 4 checks. That is not much. The interesting question is what happens with more cards.
:::
:::

## How searching grows {#sec-search-growth}

Here are the worst-case checks for both searches, worked out the same way for longer and longer lines. (Remember: binary search needs a sorted line.)

| number of cards | linear search | binary search |
|---|---|---|
| 8 | 8 | 4 |
| 16 | 16 | 5 |
| 100 | 100 | 7 |
| 1,000 | 1,000 | 10 |
| 1,000,000 | 1,000,000 | 20 |
| 1,000,000,000 | 1,000,000,000 | 30 |

Look down each column.

- When the line is **twice as long**, linear search needs **twice as many** checks: its count grows at the same rate as the line.
- When the line is twice as long, binary search needs just **one more** check: the first check halves the doubled line back to the old size.

::: theorem The doubling rule for searching {#thm-double-search}
Double the number of items, and the worst case of linear search **doubles**, while the worst case of binary search goes up by just **one**.
:::

::: proof
Linear search may have to check every item, so twice as many items can mean twice as many checks. Binary search on a doubled line makes one check in the middle, and then whichever half is left is about the size of the old line, which needed the old number of checks.
:::

The figure draws both counts. The straight line is linear search; the flat staircase is binary search.

::: widget plot
f: x; floor(log2(x)) + 1
x: 1, 64
y: 0, 64
labels: linear search; binary search
caption: Worst-case checks (up) against the number of sorted cards (across), from 1 to 64 cards. Move along the graph: where does the staircase of binary search go up one step? Notice that each step is twice as wide as the one before.
:::

::: example A million names {#ex-million}
A computer list holds 1,000,000 names in alphabetical order. A person can check one name per second. How long could each search take?

::: solution
**Linear search:** up to 1,000,000 checks, which is 1,000,000 seconds. There are 60 × 60 × 24 = 86,400 seconds in a day, so that is more than **11 days** of checking, without sleep!

**Binary search:** at most 20 checks: **20 seconds**.

A computer checks millions of names per second, so it would finish a linear search of this list in well under a second too. But a web search engine or a bank answers millions of questions every second, so the difference between a million steps and twenty steps per question decides whether the system works at all.
:::
:::

::: quiz
A sorted list grows from 500 names to 1000 names. What happens to the worst-case number of checks for binary search?
- [ ] It doubles.
- [x] It goes up by one.
- [ ] It stays the same.
- [ ] It goes up by 500.
::: solution
Doubling the list adds just one check: the first check cuts the 1000 names back to about 500, and from there it is the same as before. (In numbers: 500 names need at most 9 checks, 1000 names need at most 10.)
:::
:::

## How sorting grows {#sec-sort-growth}

Now the sorting methods of [[everyday-algorithms/sorting-cards]]. Selection sort is the easiest to count, because it always does the same number of comparisons: to sort $n$ cards it makes $(n - 1) + (n - 2) + \dots + 2 + 1$ of them.

::: example The handshake puzzle {#ex-handshakes}
At a party, 6 friends all shake hands with each other, once each. How many handshakes are there? Why is this the same as the number of comparisons selection sort makes on 6 cards?

::: solution
Line the friends up. The first shakes hands with the 5 others. The second has already shaken hands with the first, so shakes 4 new hands. Then 3, 2, 1, and the last person has already shaken everyone's hand: 5 + 4 + 3 + 2 + 1 = **15** handshakes.

Selection sort on 6 cards compares the first position with the 5 others, then the second position with the 4 after it, and so on: 5 + 4 + 3 + 2 + 1 = 15 comparisons. In fact every pair of cards is compared exactly once, just like every pair of friends shakes hands exactly once.

A quick way to add it up: each of the 6 friends shakes 5 hands, which counts 6 × 5 = 30, but every handshake has been counted twice (once for each person), so there are 30 ÷ 2 = 15.
:::
:::

The same trick works for any number: $n$ cards need $n \times (n - 1) \div 2$ comparisons.

| number of cards | selection sort comparisons |
|---|---|
| 5 | 10 |
| 10 | 45 |
| 20 | 190 |
| 100 | 4,950 |
| 1,000 | 499,500 |
| 1,000,000 | 499,999,500,000 |

::: theorem The doubling rule for simple sorting {#thm-double-sort}
Double the number of cards, and selection sort makes **about four times** as many comparisons. Bubble sort and insertion sort do the same in their worst case (a backwards list).
:::

Why four times? Twice as many cards means twice as many passes, **and** each pass is about twice as long. Twice of twice is four times. From 10 cards to 20 cards: 45 comparisons become 190, a little more than four times as many. From 1000 to a million cards — a thousand times as many — the comparisons grow about a **million** times.

::: example Sorting by hand {#ex-by-hand}
A librarian sorts index cards with selection sort, one comparison per second. How long does it take to sort (a) 100 cards, (b) 1000 cards?

::: solution
(a) 4,950 comparisons = 4,950 seconds. Dividing by 60 gives 82½ minutes: **about an hour and a half**.

(b) 499,500 comparisons = 499,500 seconds. Dividing by 3,600 (seconds in an hour) gives about **139 hours** — nearly 6 days and nights without stopping.

Ten times as many cards took about a hundred times as long. That is why nobody sorts big piles this way: libraries split the pile into smaller piles first (all the A's, all the B's…), sort each small pile, and put them together. That "split, sort, combine" idea is the heart of merge sort.
:::
:::

You can watch the counts grow in the figure. Each method sorts the same list; press Reversed for the worst case.

::: widget sorter
list: 12; 3; 15; 7; 1; 10; 5; 14; 9; 2; 16; 6; 11; 4; 13; 8
algorithm: selection
caption: Sixteen cards. Run selection sort and read the comparisons: it should be 120, which is 16 × 15 ÷ 2. Press Reversed and run bubble sort and insertion sort: both also need 120. Now try merge sort on the reversed list: it needs only 32.
:::

::: warning A method that is quick on small jobs may be slow on big ones
It is tempting to test a method on 5 cards, see that it is fast, and decide it is a good method. But for 5 cards almost everything is fast. A method whose step count grows like "the number of cards times itself" can be quicker than a cleverer method for 5 cards and thousands of times slower for a million. Always ask: what happens when the job is ten times bigger? A thousand times bigger?
:::

## Growing slowly, growing fast {#sec-growth}

We have now seen three kinds of growth:

| how the count grows | example | 10 items | 1,000 items |
|---|---|---|---|
| by one each time the items double | binary search | 4 | 10 |
| at the same rate as the items | linear search | 10 | 1,000 |
| about four times when the items double | selection sort | 45 | 499,500 |

::: intuition For the grown-up
These are the growth rates that later courses write as $O(\log n)$, $O(n)$ and $O(n^2)$. The doubling test — "what happens to the step count when the input doubles: +1, ×2, ×4?" — is a good way for children to recognise them without algebra. Merge sort, which children meet next, grows like $n \log_2 n$: a little more than doubling when the input doubles. For a million items that is fewer than 20 million comparisons, against half a million million for selection sort.
:::

Clever methods matter more than fast computers. Suppose a computer does a billion comparisons per second. Selection sort on a million items needs about 500 billion comparisons: around **8 minutes**. Merge sort needs fewer than 20 million comparisons: about **one fiftieth of a second**. Buying a computer that is ten times faster would bring selection sort down to 50 seconds — still thousands of times slower than merge sort on the old computer.

::: history
Counting steps instead of timing programs became the standard way to compare algorithms in the 1960s and 1970s. Donald Knuth's book series *The Art of Computer Programming*, whose first volume appeared in 1968, counted the steps of hundreds of algorithms with great care; its third volume (1973) is devoted to sorting and searching. Knuth is still working on the series today. Around the same time, computer scientists began to describe algorithms by how their step counts grow, which is the idea of this chapter.
:::

## Try it yourself {#sec-try}

**Doubling experiment.** Sort 4 cards with selection sort and count the comparisons out loud. Then 8 cards. Then 16 cards (take turns!). Do the counts get about four times bigger each time? You should get 6, 28 and 120.

**Search race at different sizes.** Make sorted lines of 7, 15 and 31 number cards. A partner picks a number; you search with linear search and then with binary search, counting checks. Make a table of your worst results. At which size does binary search start to feel very much quicker?

**Handshake check.** Next time you are in a group, count how many handshakes (or high fives) it takes for everyone to greet everyone once. Does it match $n \times (n - 1) \div 2$?

## Where this leads {#sec-leads}

[[algorithms-1/comparing-algorithms]] carries on from here: it counts steps of Python programs, runs doubling experiments on the computer, and introduces the names for these growth rates. [[algorithms-1/merge-sort]] explains why "split, sort, combine" grows so slowly. Much later, [[algorithms-2]] uses Big-O notation to compare algorithms precisely.

::: summary
- To compare methods fairly, count the **steps** (checks for searching, comparisons for sorting), usually in the **worst case**.
- Ask how the count **grows** when the job gets bigger. "What happens if there are twice as many?" is the key question.
- Linear search: twice the items, **twice** the checks. Binary search: twice the items, **one more** check.
- Selection sort makes $n \times (n - 1) \div 2$ comparisons, like everyone at a party shaking hands. Twice the cards, about **four times** the work.
- A method that is fine for 10 items can be hopeless for a million. A clever algorithm beats a faster computer.
:::

## Exercises

::: exercise Fifty names {level=1 check="50"}
Linear search on an unsorted list of 50 names. What is the largest number of checks it could need? (Enter the number of checks.)

::: solution
**50**, when the name is the last one or is not in the list.
:::
:::

::: exercise A hundred and twenty-seven {level=1 check="7"}
Binary search on a sorted list of 127 items. What is the largest number of checks it could need? (Enter the number of checks.)

::: solution
**7.** From the doubling rule of [[everyday-algorithms/guess-my-number#thm-doubling]], 7 checks can always cover 127 items, and 6 checks only 63.
:::
:::

::: exercise Four cards {level=1 check="6"}
How many comparisons does selection sort make on 4 cards? (Enter the number of comparisons.)

::: solution
3 + 2 + 1 = **6**. (Or 4 × 3 ÷ 2 = 6.)
:::
:::

::: exercise Handshakes in a class {level=2 check="45"}
Ten children each shake hands with every other child once. How many handshakes? (Enter the number of handshakes.)

::: solution
Each of the 10 children shakes 9 hands: 10 × 9 = 90, but that counts each handshake twice, so there are 90 ÷ 2 = **45**. (Or 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45.)
:::
:::

::: exercise Two thousand {level=2 check="11"}
A sorted list of 1000 items needs at most 10 checks with binary search. How many does a sorted list of 2000 items need at most? (Enter the number of checks.)

::: solution
**11.** Doubling the list adds one check: the first check halves 2000 items to about 1000.
:::
:::

::: exercise Twenty cards {level=2 check="190"}
How many comparisons does selection sort make on 20 cards? Compare it with 10 cards (45 comparisons). (Enter the number of comparisons for 20 cards.)

::: solution
20 × 19 ÷ 2 = **190**. That is a little more than four times 45 (which is 180): doubling the cards roughly quadruples the comparisons.
:::
:::

::: exercise An hour of searching {level=3 check="12"}
A machine checks one card per second. It has 3600 sorted cards. In the worst case, linear search takes 3600 seconds — one hour. How many seconds does binary search take in the worst case? (Enter the number of seconds.)

::: solution
Count how many checks binary search may need: 11 checks cover up to 2,047 cards, 12 checks up to 4,095 cards. 3600 is between them, so **12** checks: 12 seconds instead of an hour.
:::
:::

::: exercise Is sorting worth it? {level=3 check="54"}
You have 100 shuffled cards and will be asked to find many different cards. Plan A: never sort; each search is a linear search (worst case 100 checks). Plan B: first sort with selection sort (4,950 comparisons), then each search is a binary search (worst case 7 checks). Counting every check and comparison as one step, what is the smallest number of searches for which Plan B takes fewer steps than Plan A in the worst case? (Enter the number of searches.)

::: solution
With $k$ searches, Plan A takes $100 \times k$ steps and Plan B takes $4950 + 7 \times k$. Each search saves Plan B 93 steps, and it has to make up 4,950 steps of sorting. 4950 ÷ 93 is about 53.2, so after 53 searches Plan B is still behind (5,300 against 5,321), and after **54** searches it is ahead (5,400 against 5,328). For a handful of searches, do not bother sorting; for many searches, sorting first wins easily — after 100 searches it is 10,000 against 5,650.
:::
:::

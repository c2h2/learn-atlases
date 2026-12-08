Six friends each hold a card with a number on it. They want to stand in order, smallest number on the left. One way is for one person to be in charge and sort them like a hand of cards, using one of the methods in [[everyday-algorithms/sorting-cards]]: compare two, maybe swap, compare the next two… one comparison at a time. That takes a while.

But six people are not six cards. They can all think at once! If Ana and Ben are comparing their cards, there is no reason why Cy and Dee cannot compare theirs at the same moment. A **sorting network** is a plan, drawn on the floor in chalk, that tells everyone exactly whom to compare with and when, so that many comparisons happen at the same time — and at the end, everyone is in order. Every time, whatever order they started in.

In this chapter we walk through sorting networks with our feet, find out why they always work, and see why the same idea is built into computer chips that need to sort at lightning speed.

You need: chalk and a playground (or masking tape and a floor), six friends, and six cards with different numbers on them.

## Comparators {#sec-comparator}

A sorting network is built from one simple part.

::: definition Comparator {#def-comparator}
A **comparator** is a meeting point for two people. They compare their numbers; the person with the **smaller** number goes out on the **left**, the person with the **bigger** number goes out on the **right**.
:::

A comparator never asks anyone to think hard. It just says: "you two, compare, smaller one left". Because of that, it works the same way whatever the numbers are, and it can be drawn in chalk.

We draw a network with a line for each position, numbered from the left, and a short bar joining two lines for each comparator. Here is the smallest useful network, for three people. Time goes from top to bottom.

```text
  1    2    3
  |    |    |
  o----o    |      first:  compare positions 1 and 2
  |    |    |
  |    o----o      second: compare positions 2 and 3
  |    |    |
  o----o    |      third:  compare positions 1 and 2 again
  |    |    |
```

::: example Three people {#ex-three}
Three friends stand in positions 1, 2, 3 holding the cards 3, 2, 1. Walk them through the network.

::: solution
| step | comparator | they hold | afterwards (positions 1, 2, 3) |
|---|---|---|---|
| start | | | 3, 2, 1 |
| 1 | positions 1 and 2 | 3 and 2: 2 goes left | 2, 3, 1 |
| 2 | positions 2 and 3 | 3 and 1: 1 goes left | 2, 1, 3 |
| 3 | positions 1 and 2 | 2 and 1: 1 goes left | 1, 2, 3 |

Sorted. Notice what happened to the 3: it went right at step 1 and right again at step 2, ending at the far right.
:::
:::

::: theorem The three-person network always sorts {#thm-three}
Whatever order three different numbers start in, the network above ends with them in order.
:::

::: proof
Follow the biggest number. If it starts in position 1 or 2, it is in the first comparator, wins, and goes right, to position 2; then it is in the second comparator, wins again, and goes to position 3. If it starts in position 3, it meets the second comparator, wins, and stays in position 3. Either way, after two steps the biggest number is at the right-hand end, and nothing moves it again. The other two numbers are now in positions 1 and 2, and the third comparator puts those two in order.
:::

Checking all the starting orders is another way to be sure. Three different numbers can only be in 6 orders (123, 132, 213, 231, 312, 321), and you can walk all six through the network in a few minutes. Try it!

## Many comparisons at once {#sec-rounds}

The three-person network has to do its comparators one after another: the second needs the result of the first. With four people, something new becomes possible.

```text
  1    2    3    4
  |    |    |    |
  o----o    o----o     round 1: 1 with 2, and 3 with 4, at the same time
  |    |    |    |
  o----|----o    |     round 2: 1 with 3, and 2 with 4, at the same time
  |    o----|----o
  |    |    |    |
  |    o----o    |     round 3: 2 with 3
  |    |    |    |
```

In round 1, the pairs (1, 2) and (3, 4) do not share anybody, so they can compare at the same moment. Round 2 is the same with (1, 3) and (2, 4).

::: definition Round {#def-round}
A **round** is a group of comparators that share nobody, so they can all happen at the same time. The number of rounds tells us how long the network takes; the number of comparators tells us how much comparing is done altogether.
:::

The four-person network has 5 comparators but only 3 rounds. Sorting four cards one comparison at a time takes at least 5 steps; the network takes 3 time steps, because some comparisons happen side by side.

::: example Four people {#ex-four}
Walk 8, 3, 6, 1 through the four-person network.

::: solution
| round | comparators | afterwards |
|---|---|---|
| start | | 8, 3, 6, 1 |
| 1 | 1–2: 8 and 3 → 3, 8; 3–4: 6 and 1 → 1, 6 | 3, 8, 1, 6 |
| 2 | 1–3: 3 and 1 → 1, 3; 2–4: 8 and 6 → 6, 8 | 1, 6, 3, 8 |
| 3 | 2–3: 6 and 3 → 3, 6 | 1, 3, 6, 8 |

Sorted in 3 rounds. After round 2, the smallest number is always at the left end and the biggest at the right end: round 2 compares the two "winners" of round 1 with each other, and the two "losers" with each other. Round 3 only has to sort out the middle two.
:::
:::

## The six-person network {#sec-six}

Here is a network for six people, with 12 comparators in 5 rounds. Positions are numbered 1 to 6 from the left; "1–6" means the people in positions 1 and 6 meet.

| round | comparators (all at the same time) |
|---|---|
| 1 | 1–6, 2–4, 3–5 |
| 2 | 2–3, 4–5 |
| 3 | 1–4, 3–6 |
| 4 | 1–2, 3–4, 5–6 |
| 5 | 2–3, 4–5 |

::: algorithm Walking a sorting network {#alg-walk}
1. Everyone stands on a starting spot, in any order, holding a card.
2. The referee calls out the comparators of the next round.
3. In each named pair, the two people walk to meet in the middle and compare cards. The one with the smaller number goes to the left-hand spot of the pair, the other to the right-hand spot. People not named in this round stay where they are.
4. When everyone has finished, repeat from step 2 with the next round.
5. After the last round, stop. Everyone is in order.
:::

On a playground you can draw the whole network in chalk: six columns of spots, one row of spots for each round, and a chalk line between the two spots of each comparator. Then nobody needs a referee: everyone walks down their column, and where a line joins them to someone, they meet, compare, and take the left or right spot.

::: example Six people, round by round {#ex-six}
Walk 5, 2, 8, 9, 6, 3 through the six-person network.

::: solution
| round | what happens | afterwards |
|---|---|---|
| start | | 5, 2, 8, 9, 6, 3 |
| 1 | 1–6: 5, 3 swap; 2–4: 2, 9 stay; 3–5: 8, 6 swap | 3, 2, 6, 9, 8, 5 |
| 2 | 2–3: 2, 6 stay; 4–5: 9, 8 swap | 3, 2, 6, 8, 9, 5 |
| 3 | 1–4: 3, 8 stay; 3–6: 6, 5 swap | 3, 2, 5, 8, 9, 6 |
| 4 | 1–2: 3, 2 swap; 3–4: 5, 8 stay; 5–6: 9, 6 swap | 2, 3, 5, 8, 6, 9 |
| 5 | 2–3: 3, 5 stay; 4–5: 8, 6 swap | 2, 3, 5, 6, 8, 9 |

Sorted after 5 rounds. Every round changed something, so this starting order needed all five.
:::
:::

In the figure, each box of the flowchart is one whole round: all its comparisons happen in one go. The six people are called `a` to `f`, from left to right.

::: widget flowchart
nodes: s,start,Start; r1,process,Round 1: 1–6, 2–4, 3–5 | a, f, b, d, c, e = min(a, f), max(a, f), min(b, d), max(b, d), min(c, e), max(c, e); r2,process,Round 2: 2–3, 4–5 | b, c, d, e = min(b, c), max(b, c), min(d, e), max(d, e); r3,process,Round 3: 1–4, 3–6 | a, d, c, f = min(a, d), max(a, d), min(c, f), max(c, f); r4,process,Round 4: 1–2, 3–4, 5–6 | a, b, c, d, e, f = min(a, b), max(a, b), min(c, d), max(c, d), min(e, f), max(e, f); r5,process,Round 5: 2–3, 4–5 | b, c, d, e = min(b, c), max(b, c), min(d, e), max(d, e); e1,stop,Stop
vars: a = 5; b = 2; c = 8; d = 9; f = 3; e = 6
caption: The six-person network, one box per round. Step through and watch a to f after each round: they should match [[#ex-six]]. Five steps sort six numbers, because the comparisons in a round happen at the same time.
:::

::: warning A network that looks right but is not
It is easy to draw a network that sorts the example you tried and fails on another. Take the four-person network and leave out round 3. On 8, 3, 6, 1 it gives 1, 6, 3, 8 — not sorted, so you would notice. But on 4, 3, 2, 1 it gives 1, 2, 3, 4, and you might think it works! Try it on 5, 8, 2, 9: round 1 changes nothing, round 2 gives 2, 8, 5, 9 — wrong. Out of the 24 possible orders of four numbers, this shortened network gets 16 wrong. **One example that works proves nothing.** A sorting network is only correct if it works for every starting order.
:::

## Why the network always works {#sec-why}

How can we be sure the six-person network sorts every starting order? Six people can stand in 6 × 5 × 4 × 3 × 2 × 1 = **720** different orders. Walking all 720 through the network on a playground would take all week. A computer can do it in a blink, and it confirms that all 720 come out sorted. (We checked.)

There is also a clever shortcut that computer scientists found:

::: intuition For the grown-up
The **0–1 principle** says that a network of comparators sorts every list of numbers if and only if it sorts every list made only of 0s and 1s. For six inputs that is $2^6 = 64$ lists instead of 720, and for 16 inputs it is 65,536 instead of about 21 million million. The reason is that a comparator treats "small" and "big" the same way whatever the actual numbers are: if a network failed on some list of numbers, replacing each number by 0 or 1 (0 if it is below some threshold, 1 otherwise) gives a list of 0s and 1s on which it also fails. Children can play a version of this: give everyone a card saying either "short" or "tall" and see whether the talls all end up on the right.
:::

::: quiz
In a sorting network for eight people, round 1 has the comparators 1–2, 3–4, 5–6 and 7–8. Which of these could also be in round 1?
- [ ] 2–3
- [ ] 1–8
- [x] none of them: everyone is already busy
- [ ] 4–5
::: solution
A round may only contain comparators that share nobody. In round 1, all eight people are already in a comparator, so no other comparator can join that round.
:::
:::

## Counting rounds and comparisons {#sec-counting}

Compare the six-person network with bubble sort on six cards.

| method | comparisons in the worst case | time steps |
|---|---|---|
| bubble sort, one comparison at a time | 15 | 15 |
| the six-person network | 12 | 5 |

The network does fewer comparisons, but that is not the main point. The main point is the **time**: because up to three comparisons happen at once, everything is finished in 5 rounds.

::: example How long does it take? {#ex-time}
Each comparison takes the friends 10 seconds (walk, compare, step aside). How long do (a) bubble sort, done by one person comparing two cards at a time, and (b) the six-person network take, in the worst case?

::: solution
(a) Bubble sort can need 15 comparisons one after another: 15 × 10 = **150 seconds**, two and a half minutes.

(b) The network always takes 5 rounds, and in each round all the comparisons happen at the same time: 5 × 10 = **50 seconds**.

The network also takes the same 50 seconds every time, whatever the starting order. Bubble sort is quicker on a lucky, nearly sorted list, but the network does not need luck.
:::
:::

::: application Sorting networks in machines
Computer chips can have many tiny comparators side by side, all working at the same moment, just like the friends on the playground. Sorting networks are used where data must be sorted very fast and always in the same time: in network switches that decide which message goes where, in graphics cards that work on thousands of numbers at once, and in special hardware. A network is also predictable: it does exactly the same comparisons every time, which makes it easy to build into a circuit.
:::

::: history
Computer scientists began studying sorting networks in the 1950s, when engineers wondered how to build sorting directly into hardware. In 1968 Ken Batcher described a way to build sorting networks of any size out of smaller ones, with very few rounds, and used them to design switches that route many messages at once. The six-person network in this chapter is the kind of network that Computer Science Unplugged has children walk on school playgrounds around the world. Finding the network with the fewest comparators for a given number of people is very hard: for larger numbers of people, nobody yet knows the smallest possible networks.
:::

## Try it yourself {#sec-try}

**The chalk network.** Draw the six-person network on a playground. Give six friends cards with numbers on them, and walk through it. Then do it again with the same people in a different starting order. Does it ever fail?

**Words and letters.** Use the same network with cards that have words on them (smaller = earlier in the alphabet), or with people's birthdays. The network does not care what is on the cards, only which is "smaller".

**Race the network.** Six people walk the network while one person sorts an identical set of six cards on a table using bubble sort. Who finishes first?

**Backwards.** Start the network with the people in reverse order, 6, 5, 4, 3, 2, 1. How many rounds actually change anything? (Answer: only the first two!)

## Where this leads {#sec-leads}

The idea of doing many things at the same time is called **parallel computing**, and it is how modern computers, which have several processor cores, get work done faster. You will meet it again when you learn how computers are built in [[computer-architecture]]. In [[everyday-algorithms/counting-steps]] we look more carefully at counting comparisons, and in [[algorithms-1/merge-sort]] you will meet merge sort, which uses the same "sort small groups, then combine them" idea as Batcher's networks.

::: summary
- A **comparator** is a meeting point for two people: the smaller number goes left, the bigger goes right.
- A **sorting network** is a fixed plan of comparators. It does the same comparisons whatever the numbers are, and it sorts every starting order.
- Comparators that share nobody form a **round** and can happen **at the same time**. The number of rounds measures time; the number of comparators measures total work.
- The six-person network has 12 comparators in 5 rounds; bubble sort on six cards can need 15 comparisons one after another.
- A network that sorts one example may still be wrong. To be sure, check every starting order (720 for six people), or argue why it always works.
- Doing many steps at once is called **parallel** computing; sorting networks are built into chips that must sort very fast.
:::

## Exercises

::: exercise One comparator {level=1}
Two people meet at a comparator. Lily holds 7 and Max holds 4. Who goes left and who goes right?

::: solution
Max has the smaller number, 4, so he goes **left**; Lily, with 7, goes **right**.
:::
:::

::: exercise Through the three-person network {level=1}
Walk 2, 3, 1 through the three-person network (compare 1–2, then 2–3, then 1–2). Write the order after each step.

::: solution
Compare 1–2 (2 and 3): no change, 2, 3, 1. Compare 2–3 (3 and 1): 1 goes left, 2, 1, 3. Compare 1–2 (2 and 1): 1 goes left, **1, 2, 3**.
:::
:::

::: exercise Count the rounds {level=1 check="3"}
How many rounds does the four-person network in this chapter have? (Enter the number of rounds.)

::: solution
**3** rounds: (1–2 and 3–4), then (1–3 and 2–4), then (2–3). It has 5 comparators.
:::
:::

::: exercise Four people again {level=2}
Walk 2, 4, 1, 3 through the four-person network, round by round.

::: solution
Round 1: 1–2 (2, 4) stay; 3–4 (1, 3) stay → 2, 4, 1, 3. Round 2: 1–3 (2, 1) swap; 2–4 (4, 3) swap → 1, 3, 2, 4. Round 3: 2–3 (3, 2) swap → **1, 2, 3, 4**.
:::
:::

::: exercise Backwards through six {level=2 check="2"}
Walk 6, 5, 4, 3, 2, 1 through the six-person network. After how many rounds is the line already sorted? (Enter the number of rounds.)

::: solution
Round 1: 1–6 (6, 1) swap, 2–4 (5, 3) swap, 3–5 (4, 2) swap → 1, 3, 2, 5, 4, 6. Round 2: 2–3 (3, 2) swap, 4–5 (5, 4) swap → 1, 2, 3, 4, 5, 6. Sorted after **2** rounds. Rounds 3, 4 and 5 still happen, but change nothing: the network does not know the line is sorted.
:::
:::

::: exercise How many orders? {level=2 check="24"}
To be sure the four-person network always works, how many different starting orders of four different numbers would you have to try? (Enter the number of orders.)

::: solution
The first position can hold any of 4 numbers, the second any of the 3 left, the third either of 2, the last the 1 left: 4 × 3 × 2 × 1 = **24** orders.
:::
:::

::: exercise Find the failure {level=3}
Nia draws a three-person network with only two comparators: 1–2, then 2–3. Find a starting order of 1, 2, 3 that it does **not** sort. Explain what is missing.

::: solution
Try 3, 2, 1: compare 1–2 gives 2, 3, 1; compare 2–3 gives 2, 1, 3 — not sorted. (2, 3, 1 also fails: it becomes 2, 1, 3.) The two comparators do get the biggest number to the right-hand end, but nothing then sorts the first two positions. Nia needs a third comparator, 1–2, at the end. Out of the 6 orders, her network fails on 2.
:::
:::

::: exercise Faster than a minute {level=3 check="50"}
Six friends use the six-person network. Each round takes 10 seconds, whatever happens in it. How many seconds does sorting take? A teacher sorting the same six cards alone with bubble sort takes 10 seconds per comparison; on a backwards list, how many seconds longer does the teacher take? (Enter the number of seconds the network takes.)

::: solution
The network takes 5 rounds × 10 seconds = **50 seconds**, every time. Bubble sort on a backwards list of six makes 5 + 4 + 3 + 2 + 1 = 15 comparisons, which is 150 seconds, so the teacher takes **100 seconds** longer.
:::
:::

"I'm thinking of a number between 1 and 100. You have to guess it. After each guess I will tell you *higher*, *lower* or *got it*." You have probably played this game. Some people guess 1, then 2, then 3… and are still going at bedtime. Some people guess wildly: 73! 12! 88! And some people seem to find the number every time in a handful of guesses, as if by magic.

It is not magic. It is an **algorithm** — a clear method that works every time — and it is one of the most useful ideas in the whole of computing. In this chapter we play the game, find the clever method, and count exactly how few guesses we need. By the end you will be able to find any number between 1 and 100 in at most **7** guesses, and any number up to a million in at most **20**.

You need: a friend or a grown-up, a pencil and some paper. A 1–100 number square is handy but not needed.

## Playing the game {#sec-play}

Play a few rounds before you read on. Take turns: one person picks a secret number from 1 to 100 and writes it on a scrap of paper (so nobody can cheat!), the other guesses. Count the guesses. After each round, talk about it: which guesses were useful, and which were wasted?

Here is one round between Ali and Bea. Bea's secret number is 37.

| guess | Bea says | what Ali now knows |
|---|---|---|
| 10 | higher | it is from 11 to 100 |
| 20 | higher | it is from 21 to 100 |
| 30 | higher | it is from 31 to 100 |
| 40 | lower | it is from 31 to 39 |
| 31, 32, … 36 | higher each time | it is from 37 to 39 |
| 37 | got it! | |

Ali used 11 guesses. That is not bad, but look at the right-hand column: the first guess, 10, only threw away the numbers from 1 to 10. If the secret number had been 99, Ali's method would have needed 19 guesses.

::: definition The range {#def-range}
In the guessing game, the **range** is the set of numbers that could still be the secret number. At the start the range is 1 to 100. Every answer of *higher* or *lower* makes the range smaller.
:::

Writing the range down after each answer is the most important habit in this game. "From 31 to 39" tells you everything you know. Nothing else that was said matters any more.

## The best first guess {#sec-middle}

Which first guess makes the range smallest? Let us try a few.

- Guess **10**. If the answer is *lower*, only 9 numbers are left (1 to 9) — lovely. But if it is *higher*, 90 numbers are left (11 to 100), and that is much more likely.
- Guess **90**. The same problem the other way round: *lower* leaves 89 numbers.
- Guess **50**. *Lower* leaves 1 to 49 (49 numbers); *higher* leaves 51 to 100 (50 numbers). Either way, about **half** are gone.

The trouble with 10 is that we are hoping for luck. With 50 we do not need any luck: whatever the answer, half of the numbers are thrown away. Guessing the middle is the safe choice, and it turns out to be the best one.

::: algorithm The halving strategy {#alg-halving}
1. Write down the range: the smallest and the largest number it could be.
2. Guess the number in the **middle** of the range. (Add the smallest and largest, and halve. If that gives a half, such as 12½, drop the half and guess 12.)
3. If the answer is *got it*, stop: you have found it.
4. If the answer is *higher*, the new range starts at your guess **plus 1**. If it is *lower*, the new range ends at your guess **minus 1**.
5. Go back to step 2.
:::

Step 2 sounds harder than it is. For the range 1 to 100: 1 + 100 = 101, half of 101 is 50½, so guess 50. For the range 51 to 100: 51 + 100 = 151, half is 75½, so guess 75. You can also just look at a number line and point at the middle.

::: example Finding 37 by halving {#ex-37}
Bea's secret number is 37 again. This time Ali uses the halving strategy. Write down every guess and the range after it.

::: solution
| range before the guess | guess | answer | range after |
|---|---|---|---|
| 1 to 100 | (1 + 100) ÷ 2 = 50½ → **50** | lower | 1 to 49 |
| 1 to 49 | (1 + 49) ÷ 2 = **25** | higher | 26 to 49 |
| 26 to 49 | (26 + 49) ÷ 2 = 37½ → **37** | got it! | |

Three guesses instead of eleven. That was a little lucky — 37 happened to be a middle number — but even without luck, halving never needs more than 7 guesses for 1 to 100, as we are about to see.
:::
:::

::: example An unlucky number {#ex-70}
Now Bea picks 70. Play the halving strategy all the way to the end.

::: solution
| range before | guess | answer |
|---|---|---|
| 1 to 100 | 50 | higher |
| 51 to 100 | 75 | lower |
| 51 to 74 | 62 | higher |
| 63 to 74 | 68 | higher |
| 69 to 74 | 71 | lower |
| 69 to 70 | 69 | higher |
| 70 to 70 | 70 | got it! |

Seven guesses. Look at the ranges: 100 numbers, then 50, 24, 12, 6, 2, 1. Each answer roughly halves what is left. When only one number is left in the range, the next guess must be right.
:::
:::

::: warning Do not guess the same number twice
A common mistake is to forget that a guess has already been ruled out. If 50 was *too high*, the secret number is **not** 50, so the new range is 1 to **49**, not 1 to 50. Leaving the guess inside the range does not stop you finding the number, but it can waste a guess, and in a close game that is the difference between winning and losing. Always write the new range down: "guess plus 1" after *higher*, "guess minus 1" after *lower*.
:::

Try the strategy in the figure. It shows the numbers 1 to 31 as a row of boxes. Binary search is the computer name for our halving strategy: it looks at the middle box and throws half the row away.

::: widget searcher
list: 1; 2; 3; 4; 5; 6; 7; 8; 9; 10; 11; 12; 13; 14; 15; 16; 17; 18; 19; 20; 21; 22; 23; 24; 25; 26; 27; 28; 29; 30; 31
target: 20
method: binary
caption: Guess my number from 1 to 31, played by halving. Step through: the first guess is 16, the middle. Then change the target to 1, to 31 and to other numbers. Can you find a target that needs more than 5 checks?
:::

::: quiz
The range is 1 to 100. You guess 50 and hear *higher*. You guess 75 and hear *lower*. What is the range now?
- [ ] 50 to 75
- [x] 51 to 74
- [ ] 1 to 74
- [ ] 51 to 100
::: solution
*Higher* than 50 means 51 or more. *Lower* than 75 means 74 or less. So the secret number is from 51 to 74. Neither 50 nor 75 can be the answer: we have already tried them.
:::
:::

## How many guesses? {#sec-count}

Halving finds the number in at most 7 guesses for 1 to 100. Why 7, and what about bigger games? Instead of starting with the big range and halving, let us go the other way and ask: **with a certain number of guesses, how big a range can we always win?**

- With **1** guess we can only be sure of winning if there is **1** number. (We just say it.)
- With **2** guesses we can win with **3** numbers, say 1, 2, 3: guess the middle, 2. If it is not 2, one number is left on each side, and the second guess finds it.
- With **3** guesses we can win with **7** numbers: guess the middle one (4); that leaves 3 numbers on one side or the other, and we know 2 guesses are enough for 3 numbers.
- With **4** guesses: one middle number plus 7 on each side, so **15** numbers.

Each time, the new range is "one middle number, plus a range we can already win on each side". So the size doubles and adds one.

| guesses | numbers we can always win |
|---|---|
| 1 | 1 |
| 2 | 3 |
| 3 | 7 |
| 4 | 15 |
| 5 | 31 |
| 6 | 63 |
| 7 | 127 |
| 8 | 255 |
| 10 | 1,023 |
| 20 | 1,048,575 |

::: theorem The doubling rule {#thm-doubling}
Each extra guess **more than doubles** the size of the range that halving can always win: double it and add one. So 7 guesses are enough for any range of up to 127 numbers, 10 guesses for up to 1,023, and 20 guesses for over a million.
:::

::: proof
Suppose some number of guesses can always win a range of a certain size; call that size $R$. Now take a range of $2R + 1$ numbers and guess the middle one. If that is not the secret number, the answer tells us which side it is on, and each side has $R$ numbers. We have one guess fewer, which is exactly enough for $R$ numbers. So one more guess wins $2R + 1$ numbers.
:::

Because 100 is between 64 and 127, halving needs at most **7** guesses for 1 to 100. Six guesses would not always be enough, for **any** method: six guesses can only ever separate 63 numbers. Some numbers will be found sooner (50 is found in 1 guess, 25 and 75 in 2), but 7 is the most we will ever need.

::: example Bigger and bigger games {#ex-bigger}
How many guesses does halving need at most for (a) 1 to 10, (b) 1 to 1000, (c) 1 to a million?

::: solution
Use the table. (a) 10 is more than 7 and no more than 15, so **4** guesses. (b) 1000 is more than 511 (9 guesses) and no more than 1,023, so **10** guesses. (c) 1,000,000 is more than 524,287 (19 guesses) and no more than 1,048,575, so **20** guesses.

A range ten thousand times as big as 1 to 100 needs only 13 more guesses. Counting up one at a time, by contrast, could take a million guesses.
:::
:::

::: intuition For the grown-up
The doubling rule says that with $g$ guesses we can win a range of $2^g - 1$ numbers, so the number of guesses needed for $n$ numbers is about $\log_2 n$, the number of times you can halve $n$ before reaching 1. This is why binary search on a sorted list of $n$ items takes about $\log_2 n$ comparisons. Children do not need the word *logarithm*; "how many times can I halve it?" is the same idea, and they can count it on their fingers.
:::

## The game as a flowchart {#sec-flowchart}

A computer can play the guessing game too. It needs the same algorithm, written so exactly that there is nothing left to decide. Here is the halving strategy as a flowchart. `low` and `high` are the two ends of the range, and `secret` is the hidden number. `//` means "divide and drop any half", so `(1 + 100) // 2` is 50.

::: widget flowchart
nodes: s,start,Start; a,process,low = 1; b,process,high = 100; g,process,guess = (low + high) // 2; c,process,count = count + 1; d,decision,guess == secret?; o,io,Output count; e,stop,Stop; d2,decision,guess < secret?; l,process,low = guess + 1; h,process,high = guess - 1
edges: s>a>b>g>c>d; d>o,Yes; o>e; d>d2,No; d2>l,Yes; d2>h,No; l>g; h>g
vars: secret = 70; count = 0
caption: The computer plays guess my number with the secret 70. Step through it and watch low, high and guess. Does it match the table in [[#ex-70]]? The output is the number of guesses.
:::

::: example Following the flowchart {#ex-flow}
Follow the flowchart by hand with `secret = 37`. Write down `low`, `high` and `guess` each time the computer guesses.

::: solution
| count | low | high | guess | is guess = secret? | then |
|---|---|---|---|---|---|
| 1 | 1 | 100 | 50 | no, 50 is bigger | high = 49 |
| 2 | 1 | 49 | 25 | no, 25 is smaller | low = 26 |
| 3 | 26 | 49 | 37 | yes | output 3 |

It outputs 3, the same three guesses as in [[#ex-37]]. A flowchart is just a very exact way of writing the algorithm.
:::
:::

::: history
The halving idea is very old: people have always found a word in a dictionary by opening it near the middle. For computers, the first known description of searching a sorted list by halving it was given by John Mauchly in 1946, in a series of lectures in Philadelphia about the new electronic computers. Mauchly was one of the builders of ENIAC, one of the first electronic computers. Computer scientists call the method **binary search**, because each step chooses between two halves.
:::

## Try it yourself {#sec-try}

**Halving champion.** Play ten rounds of 1 to 100 with a friend or grown-up, each of you using the halving strategy. Write down the number of guesses each time. Did anyone ever need more than 7? Which secret numbers were found quickest?

**Guess my word.** One person picks a word from a dictionary (or a list of 30 animals in alphabetical order). The other guesses words; the answer is "earlier in the alphabet", "later" or "got it". The halving strategy works just as well for words, as long as they are in order. How many guesses do you need at most for 30 animals?

**Trick your friend.** Before your friend guesses, say: "I bet I can find your number from 1 to 1000 in 10 guesses." Then do it.

## Where this leads {#sec-leads}

In [[everyday-algorithms/searching-a-line]] we use the same halving trick to find a card in a long row of cards, and find out why it only works if the cards are in order. In [[everyday-algorithms/counting-steps]] we compare halving with checking one by one, for small and huge lists. When you are older, [[algorithms-1/binary-search]] writes the halving strategy as a Python program and traces it with `low`, `high` and `mid`, just as our flowchart did.

::: summary
- In the guessing game, the **range** is all the numbers the secret could still be. Write it down after every answer.
- The **halving strategy** guesses the middle of the range. Whatever the answer, about half of the range is thrown away.
- After *higher*, the range starts at guess + 1; after *lower*, it ends at guess − 1. The guess itself is never in the new range.
- Each extra guess doubles the range you can always win (and adds one): 7 guesses for 1 to 100, 10 for 1 to 1000, 20 for 1 to a million.
- No method can be sure of doing better than halving: 6 guesses can never be enough for 100 numbers.
- Computers use the same idea, called **binary search**, to look things up in sorted lists.
:::

## Exercises

::: exercise The range after one guess {level=1}
The range is 1 to 10. You guess 5 and hear *higher*. What is the range now? What should you guess next?

::: solution
*Higher* than 5 means 6, 7, 8, 9 or 10, so the range is **6 to 10**. The middle of 6 to 10 is 8 ((6 + 10) ÷ 2 = 8), so guess **8**.
:::
:::

::: exercise Fifteen numbers {level=1 check="4"}
The secret number is from 1 to 15. Using the halving strategy, what is the largest number of guesses you could need? (Enter the number of guesses.)

::: solution
**4.** From the table, 4 guesses can always win 15 numbers. The first guess is 8; then 7 numbers are left on one side; the second guess is the middle of those (4 or 12), leaving 3; the third guess leaves 1; the fourth guess finds it.
:::
:::

::: exercise Which first guess? {level=1}
The secret number is from 1 to 20. Mia wants to guess 2 first, "because my number is often small". Raj wants to guess 10. Who has the better plan, and why?

::: solution
Raj. If Mia hears *higher* (which is very likely), 18 numbers are left (3 to 20). Raj's guess of 10 leaves 9 numbers (1 to 9) or 10 numbers (11 to 20), whatever the answer. Raj does not need luck. (Guessing 11 is just as good.)
:::
:::

::: exercise Play it out {level=2 check="7"}
The range is 1 to 100 and the secret number is 64. Use the halving strategy. Write down every guess. How many guesses do you need? (Enter the number of guesses.)

::: solution
| range | guess | answer |
|---|---|---|
| 1 to 100 | 50 | higher |
| 51 to 100 | 75 | lower |
| 51 to 74 | 62 | higher |
| 63 to 74 | 68 | lower |
| 63 to 67 | 65 | lower |
| 63 to 64 | 63 | higher |
| 64 to 64 | 64 | got it |

**7** guesses: 50, 75, 62, 68, 65, 63, 64.
:::
:::

::: exercise A thousand {level=2 check="10"}
A computer picks a number from 1 to 1000. What is the largest number of guesses the halving strategy could need? (Enter the number of guesses.)

::: solution
**10.** Nine guesses can always win 511 numbers, which is not enough; ten guesses can win 1,023 numbers, which is enough for 1000.
:::
:::

::: exercise What is left? {level=2 check="12"}
The range is 1 to 100. Your friend says *lower* to 50, *higher* to 25, and *higher* to 37. How many numbers could the secret number still be? (Enter how many.)

::: solution
*Lower* than 50: 1 to 49. *Higher* than 25: 26 to 49. *Higher* than 37: 38 to 49. From 38 to 49 there are 49 − 38 + 1 = **12** numbers. (Careful: 49 − 38 is 11, but we must count both ends.)
:::
:::

::: exercise The alphabet game {level=3 check="5"}
Your friend thinks of a letter of the alphabet (26 letters). You guess a letter; they say *earlier*, *later* or *got it*. Using halving, what is the largest number of guesses you could need? Which letter would you guess first? (Enter the number of guesses.)

::: solution
**5.** Four guesses can only win 15 letters; five can win 31, which is enough for 26. Number the letters A = 1 to Z = 26. The middle is (1 + 26) ÷ 2 = 13½, so guess letter 13, which is **M**. Then 12 letters are left before it or 13 after it, and so on.
:::
:::

::: exercise Can anyone do better? {level=3}
Zara says: "I have a secret method that always finds a number from 1 to 100 in 6 guesses." Explain why Zara must be wrong, whatever her method is.

::: solution
Think about how many different numbers 6 guesses can possibly sort out. The first guess has one number that wins straight away; for every other number, the answer just splits what is left into two groups, *higher* and *lower*. As in the doubling rule, 1 guess can only be sure of 1 number, 2 guesses of 3, 3 of 7, 4 of 15, 5 of 31 and 6 of 63. However clever the choice of guesses, 6 guesses can never be sure of more than 63 numbers, and 100 is more than 63. So for some secret numbers Zara will need a seventh guess. (She might be lucky sometimes, but not *always*.)
:::
:::

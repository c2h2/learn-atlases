A road is $100$ metres long. Trees are planted along one side, one every $5$ metres, with a tree at each end. How many trees are planted?

Most people work out $100 \div 5 = 20$ and answer $20$. But draw a short version: a road $10$ metres long with a tree every $5$ metres has trees at $0$, $5$ and $10$ metres. That is $3$ trees, not $10 \div 5 = 2$. The division counts the **gaps** between trees, not the trees. In [[olympiad-puzzles/picture-problems]] you met this idea with a few trees. This chapter turns it into rules that work for long roads, fences between walls, ponds, logs, clocks and stairs. In China these are called **tree-planting problems**.

## Trees and gaps on a line {#sec-line}

::: definition Gap {#def-gap}
When things stand in a row, the space from one thing to the next is a **gap** (or interval). If the things are equally spaced, every gap has the same length, the **spacing**.
:::

On a straight road of length $L$ with spacing $g$, the number of gaps is always $L \div g$. How many trees that makes depends on the ends.

::: theorem Trees on a line {#thm-line}
A straight line is split into equal gaps. Then

- with a tree at **both ends**: trees $=$ gaps $+ 1$;
- with a tree at **one end** only: trees $=$ gaps;
- with **no** tree at either end: trees $=$ gaps $- 1$.
:::

::: proof
Pair each gap with the tree at its **right-hand** end. Different gaps have different right-hand trees, so this pairs every gap with one tree. With a tree at both ends, one tree is left without a gap: the tree at the far left. So there is one more tree than gaps. If the left end has no tree, nothing is left over, so trees $=$ gaps. If the right end has no tree either, the last gap has no tree to pair with, so there is one tree fewer than gaps.
:::

::: example Trees along a road {#ex-road}
A road is $100$ m long. Trees are planted on **both sides** of it, one every $5$ m, with a tree at each end of each side. How many trees are planted?
::: solution
**Idea:** count gaps first, then trees, then think about the two sides.

- Gaps on one side: $100 \div 5 = 20$.
- Trees on one side, both ends planted: $20 + 1 = 21$.
- Both sides: $2 \times 21 = 42$ trees.
:::
:::

::: widget numberline
range: 0, 30
step: 3
points: 3; 6; 9; 12; 15; 18; 21; 24; 27
start: 0
jumps: +3; +3; +3; +3; +3; +3; +3; +3; +3; +3
stepwise: true
caption: A fence $30$ m long between two walls (at $0$ and at $30$), with a post every $3$ m but none against the walls. Press Next hop for each gap. You make $10$ hops, but there are only $9$ posts.
:::

::: example A fence between two walls {#ex-fence}
Two garden walls are $30$ m apart. A fence runs between them, with a post every $3$ m. The fence is fixed to the walls at the ends, so no posts are needed there. How many posts are needed?
::: solution
**Idea:** this is the "no ends" case. Gaps: $30 \div 3 = 10$. Posts: $10 - 1 = 9$. The widget above shows them at $3, 6, 9, \ldots, 27$ m.
:::
:::

::: quiz
A path is $40$ m long. Lamps stand along it, one every $8$ m, with a lamp at each end. How many lamps are there?
- [ ] $4$
- [ ] $5$
- [x] $6$
- [ ] $8$
::: solution
Gaps: $40 \div 8 = 5$. Both ends have a lamp, so lamps $= 5 + 1 = 6$, at $0, 8, 16, 24, 32, 40$ m.
:::
:::

::: warning Things or gaps?
Division gives the number of **gaps**. Before you answer, ask which case you are in: both ends, one end, no ends, or a loop. Then add $1$, take $1$ away, or leave it. A quick check with a tiny version (a road $10$ m long) catches most mistakes.
:::

## Around a loop {#sec-loop}

::: theorem Trees around a loop {#thm-loop}
When equally spaced things go all the way round a closed loop (a pond, a circular track, the edge of a field), there are exactly as many things as gaps: trees $=$ loop length $\div$ spacing.
:::

::: proof
Pair each gap with the tree at the end of the gap as you walk round clockwise. On a loop there is no first or last tree: the last gap ends at the first tree, so every tree is the end of exactly one gap. So trees and gaps match one to one.
:::

::: example Benches around a pond {#ex-pond}
The path around a pond is $60$ m long. A bench is placed every $4$ m along the path. How many benches are there?
::: solution
**Idea:** a loop, so benches $=$ gaps. $60 \div 4 = 15$ benches.
:::
:::

::: remark Cutting a loop open
Cut a loop at one tree and straighten it out: you get a line with a tree at one end only, and the case "one end only" also gives trees $=$ gaps. The two rules agree.
:::

## Cuts, strikes and stairs {#sec-cuts}

The same idea hides in many stories that have nothing to do with trees. The trick is to see what plays the part of the trees and what plays the part of the gaps.

::: theorem Pieces and cuts {#thm-cut}
Cutting a stick (a log, a ribbon) straight across: pieces $=$ cuts $+ 1$. Cutting a ring: pieces $=$ cuts (for at least one cut).
:::

::: proof
Think of each cut as a tree and each piece as a gap. A stick has no cuts at its two ends, so it is the "no ends" case: cuts $=$ pieces $- 1$, so pieces $=$ cuts $+ 1$. A ring is a loop, so cuts and pieces match one to one.
:::

::: example Sawing a log {#ex-log}
It takes $3$ minutes to saw through a log. How long does it take to saw a log into $6$ pieces?
::: solution
**Idea:** time goes with **cuts**, not pieces. $6$ pieces need $6 - 1 = 5$ cuts, which take $5 \times 3 = 15$ minutes.
:::
:::

::: example A striking clock {#ex-clock}
A clock strikes $4$ times at $4$ o'clock. From the first strike to the last takes $6$ seconds. How long does it take from the first strike to the last at $10$ o'clock?
::: solution
**Idea:** strikes are the trees; the time between strikes is the gaps.

- $4$ strikes have $3$ gaps, so each gap is $6 \div 3 = 2$ seconds.
- $10$ strikes have $9$ gaps: $9 \times 2 = 18$ seconds.

The tempting answer, $15$ seconds, comes from dividing $6$ by $4$ strikes.
:::
:::

::: quiz
Climbing from the ground floor to the $2$nd floor of a building takes $40$ seconds. At the same speed, how long does it take from the ground floor to the $4$th floor? (Floors are numbered ground, $1$st, $2$nd, $3$rd, …)
- [ ] $60$ seconds
- [x] $80$ seconds
- [ ] $100$ seconds
::: solution
Ground to $2$nd floor is $2$ flights of stairs, so one flight takes $20$ seconds. Ground to $4$th is $4$ flights: $80$ seconds. Count the flights (gaps), not the floors you pass.
:::
:::

::: application Fence posts in computing
Programmers have a name for this mistake: the **fencepost error** (or off-by-one error). A list of items numbered $3$ to $10$ has $10 - 3 + 1 = 8$ items, not $7$. Thinking "things or gaps?" saves bugs in programs as well as in puzzles.
:::

::: history Counting the ninth day
The ancient Romans counted days **inclusively**: they counted both the first day and the last. Their market day came every eight days, but it was called *nundinae*, the "ninth day", because counting from one market day to the next, both included, gives nine days. Musicians still do the same: an **octave** is named after eight notes, but it spans only seven steps of the scale.
:::

::: note For parents and teachers
Use a ruler and counters: put a counter on every $2$ cm mark from $0$ to $10$ and count the counters (both ends), then take off the end counters (no ends), then bend a string into a ring. Children who learn "length $\div$ spacing $=$ trees" by heart will get every both-ends question wrong; teach "length $\div$ spacing $=$ gaps", then decide. Expect the clock and stairs problems to be the hardest, because the gaps are hidden.
:::

## Where this leads {#sec-leads}

Counting gaps is the same as counting the whole numbers from $a$ to $b$: there are $b - a + 1$ of them. You will need that in [[olympiad-calculation/gauss-sums]] and in counting problems ([[olympiad-counting-logic/ways-of-counting]]). Journeys ([[olympiad-word-problems/journeys]]) sometimes hide a gap count too: a train must pass a whole platform and its own length.

::: summary
- Length $\div$ spacing $=$ number of **gaps**.
- On a line: both ends planted, trees $=$ gaps $+ 1$; one end, trees $=$ gaps; no ends, trees $=$ gaps $- 1$.
- Around a loop, trees $=$ gaps.
- Cutting a stick: pieces $=$ cuts $+ 1$; time goes with the cuts.
- Clock strikes and floors are "trees"; the time between them is the gaps.
- Test your rule on a tiny version of the problem.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-lamps level=1 check="6"}
A path is $50$ m long. Lamps are placed every $10$ m, with a lamp at each end. How many lamps are there?
::: solution
**Idea:** gaps first. $50 \div 10 = 5$ gaps; both ends have a lamp, so there are $5 + 1 = 6$ lamps.
:::
:::

::: exercise {#exr-ribbon-cuts level=1 check="4"}
How many cuts are needed to cut a ribbon into $5$ pieces?
::: solution
**Idea:** pieces $=$ cuts $+ 1$, so cuts $= 5 - 1 = 4$.
:::
:::

::: exercise {#exr-two-sides level=2 check="62"}
Trees are planted on both sides of a road $240$ m long, one every $8$ m, with trees at both ends of each side. How many trees are planted?
::: solution
**Idea:** one side first. Gaps: $240 \div 8 = 30$; trees on one side: $31$. Both sides: $62$.
:::
:::

::: exercise {#exr-clock-6 level=2 check="22"}
A clock takes $10$ seconds to strike $6$ times at $6$ o'clock, from the first strike to the last. How many seconds does it take to strike $12$ times at $12$ o'clock?
::: solution
**Idea:** count the gaps between strikes. $6$ strikes have $5$ gaps, so each gap is $2$ seconds. $12$ strikes have $11$ gaps: $22$ seconds.
:::
:::

::: exercise {#exr-track level=2 check="16"}
A running track is a loop $400$ m long. A flag is placed every $25$ m along it. How many flags are there?
::: solution
**Idea:** on a loop, flags $=$ gaps $= 400 \div 25 = 16$.
:::
:::

::: exercise {#exr-floors level=3 check="160"}
Walking from the $1$st floor to the $3$rd floor of a tall building takes $40$ seconds. At the same speed, how many seconds does it take to walk from the $1$st floor to the $9$th floor?
::: hint
How many flights of stairs are there from the $1$st floor to the $3$rd?
:::
::: solution
**Idea:** floors are trees and flights are gaps. $1$st to $3$rd is $2$ flights, so a flight takes $20$ seconds. $1$st to $9$th is $8$ flights: $8 \times 20 = 160$ seconds.
:::
:::

::: exercise {#exr-square-field level=3 check="36"}
Posts are put around a square field so that each side has $10$ posts, counting the posts at both corners. How many posts are there altogether?
::: hint
How many times did you count each corner post?
:::
::: solution
**Idea:** $4 \times 10 = 40$ counts each corner post twice, once for each side it is on. There are $4$ corners, so there are $40 - 4 = 36$ posts. Another way: the loop has $4 \times 9 = 36$ gaps, and on a loop posts $=$ gaps.
:::
:::

::: exercise {#exr-replant level=3 check="11"}
Along a road $120$ m long, trees were planted every $6$ m, with a tree at both ends. They are to be replanted every $4$ m, again with a tree at both ends. How many of the old trees can stay where they are?
::: hint
A tree can stay if its distance from the start is a multiple of $6$ **and** a multiple of $4$.
:::
::: solution
**Idea:** a tree stays where both plans put a tree: at the common multiples of $6$ and $4$, which are the multiples of $12$. So the trees at $0, 12, 24, \ldots, 120$ m stay. That is $120 \div 12 = 10$ gaps of $12$ m with both ends included: $11$ trees.
:::
:::

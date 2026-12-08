Children are waiting for the bus. Ben is 4th from the front. He is also 3rd from the back. How many children are in the queue?

Many people say 7, because $4 + 3 = 7$. But draw a picture: a row of dots, one for each child. The answer is different! In this lesson we solve word problems by drawing a **picture**: dots, lines, hops and steps.

## Draw it! {#sec-draw}

::: definition A picture for a problem {#def-picture}
A **picture for a problem** is a simple drawing that shows only what matters: a dot for each person or tree, a line for a road, a hop for each step. It does not need to be beautiful. It needs to be right.
:::

::: example The bus queue {#ex-queue}
Ben is 4th from the front and 3rd from the back of a queue. How many children are in the queue?
::: solution
Draw Ben as a big dot. He is 4th from the front, so draw 3 dots in front of him. He is 3rd from the back, so draw 2 dots behind him.

● ● ● **B** ● ●

Count the dots: $3 + 1 + 2 = 6$. There are **6 children**.
:::
:::

::: theorem Counted twice {#thm-twice}
If someone is in a certain place from the front and in a certain place from the back, the number of people in the queue is: place from the front + place from the back − 1.
:::

::: proof
Counting from the front up to Ben counts Ben. Counting from the back up to Ben counts Ben again. Everybody else is counted once. So $4 + 3 = 7$ counts Ben twice, and we take 1 away: $7 - 1 = 6$.
:::

::: widget array
rows: 1
cols: 6
steppers: false
rotate: false
splitter: false
caption: The queue from the example: 6 children. Count from the left to the 4th dot: that is Ben. Now count from the right: is he the 3rd?
:::

::: quiz
Sam has 3 children in front of him and 2 children behind him. How many children are in the queue?
- [ ] 5
- [x] 6
- [ ] 7
::: solution
3 in front, Sam himself, and 2 behind: $3 + 1 + 2 = 6$. Do not forget Sam!
:::
:::

## Trees and gaps {#sec-gaps}

::: definition Gap {#def-gap}
When things stand in a line, the space between two neighbours is a **gap**.
:::

::: theorem One gap fewer {#thm-gaps}
When things stand in a straight line, there is **one gap fewer** than there are things. When they stand in a ring, there are as many gaps as things.
:::

::: proof
In a line, every thing except the last one has a gap just after it. So there is a gap for each thing but the last one. In a ring there is no last one: the last thing has a gap after it too, back to the first. So every thing has its own gap.
:::

::: example Trees along a path {#ex-trees}
5 trees stand in a straight row. Each tree is 2 metres from the next one. How far is it from the first tree to the last tree?
::: solution
Draw 5 dots in a row. Between them there are 4 gaps, one fewer than the trees.

Each gap is 2 metres. Count in 2s, one for each gap: 2, 4, 6, 8. It is **8 metres** from the first tree to the last.
:::
:::

::: widget numberline
range: 0, 10
points: 0; 2; 4; 6; 8
start: 0
jumps: +2; +2; +2; +2
stepwise: true
caption: The 5 trees stand at 0, 2, 4, 6 and 8 metres. Press Next hop for each gap. How many hops do you make? Where do you stop?
:::

::: warning Things or gaps?
In the tree problem it is tempting to count 5 trees, then 5 gaps of 2 metres, and answer 10 metres. Draw the trees: 5 dots have only 4 gaps between them. Always ask: am I counting the things or the spaces between them?
:::

::: example Climbing the stairs {#ex-stairs}
A tower has levels 1, 2, 3, 4, … To go up one level you climb 10 steps. How many steps do you climb from level 1 to level 4?
::: solution
Draw the levels as dots: 1, 2, 3, 4. The gaps are 1 to 2, 2 to 3 and 3 to 4: 3 gaps, so 3 flights of stairs.

Count in 10s: 10, 20, 30. You climb **30 steps**, not 40.
:::
:::

## Ups and downs {#sec-ups-downs}

::: example The snail in the well {#ex-snail}
A snail is at the bottom of a well 5 metres deep. Each day it climbs up 3 metres. Each night it slides down 2 metres. On which day does it reach the top?
::: solution
Draw the well as a number line from 0 to 5 and follow the snail.

- Day 1: up to 3. Night 1: down to 1.
- Day 2: up to 4. Night 2: down to 2.
- Day 3: up to 5. That is the top!

The snail reaches the top on **day 3**. It does not slide back that night, because it is already out.
:::
:::

::: widget numberline
range: 0, 6
start: 0
jumps: +3; -2; +3; -2; +3
stepwise: true
caption: The snail in the well. Blue hops go up by day, orange hops go down at night. Press Next hop. When does the snail first reach 5?
:::

## Ages {#sec-ages}

::: theorem The age gap stays the same {#thm-ages}
Two people grow older together. Every year each of them gets 1 year older, so the **difference** between their ages never changes.
:::

::: proof
Draw each age as a tower of blocks, one block for each year. Each birthday, both towers get one more block. The difference is the part where one tower is taller than the other, and adding one block to each tower does not change it.
:::

::: example Amy and Tom {#ex-ages}
Amy is 5 and Tom is 8. How old will they be in 4 years? How much older than Amy will Tom be then?
::: solution
In 4 years Amy will be $5 + 4 = 9$ and Tom will be $8 + 4 = 12$.

Now Tom is 3 years older ($8 - 5 = 3$). Then he will still be 3 years older: $12 - 9 = 3$. The gap stays the same.
:::
:::

::: history A puzzle turned into dots and lines
In 1736 the mathematician **Leonhard Euler** solved a puzzle about the city of Königsberg: can you walk through the city and cross each of its seven bridges exactly once? He saw that only the pieces of land and the bridges between them matter. Today we draw the puzzle as dots and lines, and Euler showed that no such walk exists.
:::

::: note For parents and teachers
Make "draw it first" a habit: dots for people, a line with marks for trees, a number line for the snail. Act out queues with toys and walk past trees or fence posts counting the gaps. Expect the answers 7 for the queue and 10 metres for the trees; the picture is the best cure. Trees and gaps, and age problems, are studied more fully in [[olympiad-word-problems/tree-planting]] and [[olympiad-word-problems/age-problems]].
:::

::: summary
- Draw a **picture** with only what matters: dots, lines and hops.
- In a queue: people = place from the front + place from the back − 1, because one person is counted twice.
- Things in a line have **one gap fewer** than things; things in a ring have as many gaps as things.
- Going from level 1 to level 4 is 3 flights of stairs, not 4.
- For ups and downs, follow the story step by step on a number line.
- The **difference** between two ages never changes.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-mia-queue level=1 check="6"}
Mia has 2 children in front of her and 3 children behind her. How many children are in the queue?
::: solution
Draw it: ● ● **M** ● ● ●. $2 + 1 + 3 = 6$ children.
:::
:::

::: exercise {#exr-posts level=1 check="3"}
4 fence posts stand in a straight line. How many gaps are there between them?
::: solution
Draw 4 dots in a line: there are 3 gaps between them, one fewer than the posts.
:::
:::

::: exercise {#exr-fifth level=2 check="9"}
Kai is 5th from the front of a queue and 5th from the back. How many children are in the queue?
::: solution
Kai has 4 children in front of him and 4 behind him. $4 + 1 + 4 = 9$. Or: $5 + 5 - 1 = 9$, because Kai is counted twice.
:::
:::

::: exercise {#exr-six-trees level=2 check="15"}
6 trees stand in a straight row, 3 metres apart. How far is it from the first tree to the last?
::: solution
6 trees in a line have 5 gaps. Count in 3s for 5 gaps: 3, 6, 9, 12, 15. It is **15** metres.
:::
:::

::: exercise {#exr-sister level=2 check="14"}
Jo is 6. Her sister is 4 years older. How old will her sister be when Jo is 10?
::: solution
The difference in ages stays 4 years. When Jo is 10, her sister is $10 + 4 = 14$.

Or: Jo gets 4 years older (6 to 10), so her sister does too: she is now $6 + 4 = 10$ and will be $10 + 4 = 14$.
:::
:::

::: exercise {#exr-snail-6 level=3 check="4"}
A snail is at the bottom of a well 6 metres deep. Each day it climbs up 3 metres and each night it slides down 2 metres. On which day does it reach the top?
::: hint
Follow the snail day by day. Where is it each morning?
:::
::: solution
Day 1: up to 3, night: down to 1. Day 2: up to 4, night: down to 2. Day 3: up to 5, night: down to 3. Day 4: up to 6, the top!

It reaches the top on day **4**. The idea: each morning it is 1 metre higher than the morning before, but on the last day it climbs out before it can slide back.
:::
:::

::: exercise {#exr-tower-steps level=3 check="24"}
To go up one level of a tower you climb 6 steps. How many steps do you climb from level 1 to level 5?
::: hint
How many flights of stairs are there between level 1 and level 5?
:::
::: solution
Levels 1, 2, 3, 4, 5 have 4 gaps between them, so there are 4 flights. Count in 6s: 6, 12, 18, 24. You climb **24** steps.
:::
:::

::: exercise {#exr-pond level=3 check="6"}
6 trees stand in a ring round a pond. Between every two neighbouring trees there is a bench. How many benches are there?
::: hint
Is there a last tree in a ring?
:::
::: solution
In a ring every tree has a gap after it, back round to the first tree. So there are as many gaps as trees: **6** benches.
:::
:::

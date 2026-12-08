Here is a puzzle. A bunch of grapes hangs in rows: 1 grape at the bottom, then 2, then 3, then 4 at the top. How many grapes are there? You could count them one by one. But a puzzle solver looks for a **clever way**. Put the 1 with the 4: that makes 5. Put the 2 with the 3: that makes 5 too. $5 + 5 = 10$ grapes!

In this lesson we learn to count without missing anything, without counting anything twice, and much faster than one by one.

## Count each thing once {#sec-once}

When there are lots of things in a picture, it is easy to make a mistake. You might skip a bird. You might count the same bird twice.

::: definition Counting carefully {#def-careful}
**Counting carefully** means every object gets **exactly one** number: no object is missed and no object is counted twice.
:::

Puzzle solvers have tricks for this.

- **Go in order.** Count row by row, from left to right, like reading a book.
- **Mark what you have counted.** Put a small tick on each one, or cover it with a counter.
- **Start at a mark.** In a ring, put a finger on the first one, so you know where to stop.

::: example Ducks in a ring {#ex-ring}
Six ducks swim round and round in a ring. Ben counts them: 1, 2, 3, 4, 5, 6, 7, 8. He says there are 8 ducks. What went wrong?
::: solution
In a ring there is no first duck. Ben did not mark where he started, so he went past the start and counted the first two ducks again.

Put a finger on one duck, count round, and stop when you get back to your finger. There are **6** ducks.
:::
:::

::: warning Counting twice
In a muddle of objects, children often count some things twice and miss others. Moving each object, or ticking it, stops this. A number you say must always belong to one new object.
:::

## Count in groups {#sec-groups}

Things often come in **equal groups**: pairs of socks, rows of eggs, hands of 5 fingers. Then we can count in steps, like in [[counting/counting-in-steps]].

::: definition Rows and groups {#def-rows}
When objects stand in **rows** with the same number in each row, we can count a whole row at a time.
:::

::: widget array
rows: 3
cols: 4
caption: 3 rows of 4 dots. Count a row at a time: 4, 8, 12. Now press Turn round: 4 rows of 3. Count in 3s: 3, 6, 9, 12. Same dots, same answer!
:::

::: theorem Counting a row at a time {#thm-rows}
If there are rows with the same number in each row, counting in steps of that number, once for each row, gives the same total as counting one by one.
:::

::: proof
Count one by one, row by row. At the end of each row, say the number out loud. For rows of 4 you say "1, 2, 3, **4**, 5, 6, 7, **8**, 9, 10, 11, **12**". The loud numbers are 4, 8, 12: counting in 4s. Counting in 4s just skips the quiet numbers and ends on the same number.
:::

::: example Legs on the farm {#ex-legs}
In the yard there are 3 hens and 2 cats. How many legs are there altogether?
::: solution
A hen has 2 legs. Count the hens in 2s: 2, 4, 6. That is 6 legs.

A cat has 4 legs. Count the cats in 4s: 4, 8. That is 8 legs.

$6 + 8 = 14$. There are **14 legs**.
:::
:::

::: quiz
Apples sit in 2 rows with 5 apples in each row. How many apples are there?
- [ ] 7
- [x] 10
- [ ] 12
::: solution
Count a row at a time in 5s: 5, 10. There are 10 apples.
:::
:::

## Move things into friendly groups {#sec-friendly}

The grapes puzzle used another trick. We did not count in order. We put the numbers into **friendly groups** that are easy to add, like 5 or 10.

::: theorem Any order, same total {#thm-any-order}
You can count or add things in any order, and group them in any way. The total is always the same.
:::

::: proof
Think of real grapes on a table. Pushing them into new piles does not add a grape and does not take one away. So the number of grapes stays the same, however we group them.
:::

::: example Make ten {#ex-make-ten}
Add $6 + 3 + 4 + 7$ in a clever way.
::: solution
Look for pairs that make 10. $6 + 4 = 10$ and $3 + 7 = 10$.

So the total is $10 + 10 = 20$.
:::
:::

::: example The stair of stars {#ex-stair}
Stars are stacked in steps: 1 star, then 2, then 3, then 4, then 5. How many stars are there?
::: solution
Make friendly groups of 5. Put the 1 with the 4: $1 + 4 = 5$. Put the 2 with the 3: $2 + 3 = 5$. And there is one more row of 5.

$5 + 5 + 5 = 15$. There are **15 stars**.
:::
:::

## Count what is missing {#sec-missing}

Sometimes it is quicker to count the **gaps** than the things.

::: theorem Count the gaps {#thm-gaps}
If you know how many fit when something is full, then the number of things = the number when full − the number of empty places.
:::

::: proof
Every place is either full or empty. So the full places and the empty places together make the whole box. Taking away the empty places leaves the full ones.
:::

::: example The egg box {#ex-eggs}
An egg box has 2 rows of 6 holes. There are 4 empty holes. How many eggs are in the box?
::: solution
When full, the box holds 2 rows of 6. Count in 6s: 6, 12. A full box has 12 eggs.

There are 4 empty holes. $12 - 4 = 8$. There are **8 eggs**.
:::
:::

::: quiz
A box of 10 crayons has 2 crayons missing. How many crayons are in the box?
- [x] 8
- [ ] 12
- [ ] 2
::: solution
A full box has 10. Take away the 2 empty places: $10 - 2 = 8$.
:::
:::

::: intuition Look before you count
Before you start counting, look at the picture for a few seconds. Are there rows? Pairs? A shape you know, like a full box with a few gaps? The best counting trick depends on the picture.
:::

::: history Houses, cats and mice
One of the oldest puzzle books we know is the **Rhind papyrus** from ancient Egypt, written more than 3,500 years ago. It has a list of 7 houses, with 7 cats in each house, and 7 mice for each cat. That is counting in groups of 7, again and again! An old English rhyme, "As I was going to St Ives", plays the same game with wives, sacks and cats.
:::

::: note For parents and teachers
Spread out buttons or pasta and ask "how many?", then ask "can you find a quicker way?" Let the child arrange the objects in rows or piles of 5 and 10. Picture books where objects hide in groups are great for this. Expect children to lose track in a ring and to count some objects twice in a muddle; teach them to tick or move each object. The next chapter, [[olympiad-puzzles/spot-the-pattern]], uses counting in steps to find patterns.
:::

::: summary
- **Counting carefully** means every object gets exactly one number.
- Go in order, mark what you have counted, and mark the start of a ring.
- Count rows or groups of the same size in steps: 4, 8, 12, …
- You can group things in any way: make friendly 5s and 10s.
- Sometimes it is quicker to count the empty places and take them away from the full amount.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-pears level=1 check="8"}
Pears sit in 4 rows with 2 pears in each row. How many pears are there?
::: solution
Count a row at a time in 2s: 2, 4, 6, 8. There are **8** pears.
:::
:::

::: exercise {#exr-hands level=1 check="15"}
How many fingers are there on 3 hands?
::: solution
Each hand has 5 fingers. Count in 5s: 5, 10, 15. There are **15** fingers.
:::
:::

::: exercise {#exr-cars level=2 check="12"}
3 toy cars are parked in a row. How many wheels are there?
::: solution
Each car has 4 wheels. Count in 4s: 4, 8, 12. There are **12** wheels.
:::
:::

::: exercise {#exr-ten-box level=2 check="7"}
A box holds 2 rows of 5 eggs. 3 holes are empty. How many eggs are in the box?
::: solution
A full box holds 5 and 5, which is 10. Count the gaps and take them away: $10 - 3 = 7$. There are **7** eggs.
:::
:::

::: exercise {#exr-add-clever level=2 check="20"}
Add in a clever way: $8 + 5 + 2 + 5$.
::: hint
Which two numbers make 10?
:::
::: solution
Group into tens: $8 + 2 = 10$ and $5 + 5 = 10$. So the total is $10 + 10 = 20$.
:::
:::

::: exercise {#exr-spider level=3 check="20"}
In the garden there is 1 spider and 2 ants. A spider has 8 legs and an ant has 6 legs. How many legs are there altogether?
::: hint
Count the ants' legs first, then add the spider's legs.
:::
::: solution
The 2 ants have $6 + 6 = 12$ legs. The spider has 8 legs. $12 + 8 = 20$.

The idea: count each kind of animal in its own group, then put the groups together. There are **20** legs.
:::
:::

::: exercise {#exr-ring-hands level=3 check="6"}
6 children stand in a ring and hold hands. Each child holds hands with the child on the left and the child on the right. How many places are there where two hands hold each other?
::: hint
Look at each child's right hand. Does it hold someone?
:::
::: solution
Every child holds hands with the next child to the right, all the way round the ring. So each child gives one handhold to the right, and no handhold is counted twice, because each handhold has only one child on its left side.

There are **6** handholds, one for each child.
:::
:::

::: exercise {#exr-stairs-6 level=3 check="21"}
Stars are stacked in steps: 1, 2, 3, 4, 5 and 6 stars. How many stars are there?
::: hint
Put the shortest row with the longest row.
:::
::: solution
Make friendly groups of 7: $1 + 6 = 7$, $2 + 5 = 7$, $3 + 4 = 7$. Three groups of 7: count in 7s: 7, 14, 21.

There are **21** stars.
:::
:::

::: exercise {#exr-socks level=2 check="9"}
In a drawer there are 4 pairs of socks and 1 odd sock that has lost its partner. How many socks are in the drawer?
::: solution
4 pairs: count in 2s: 2, 4, 6, 8. Add the odd sock: $8 + 1 = 9$. There are **9** socks.
:::
:::

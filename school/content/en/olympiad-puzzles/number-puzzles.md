A number has run away and left an empty box behind:

$$
\square + 4 = 9
$$

Which number is hiding in the box? Puzzles like this are everywhere: in boxes, in walls of bricks, in squares where every row adds up to the same number. In this lesson we become number detectives.

## Missing numbers {#sec-missing}

::: definition Missing-number puzzle {#def-missing}
In a **missing-number puzzle**, a box $\square$ stands for a number we do not know yet. We must find the number that makes the sum true.
:::

To solve $\square + 4 = 9$, think: "Something and 4 make 9." Start at 4 and count on to 9.

::: widget numberline
range: 0, 10
points: 4; 9
start: 4
jumps: +5
stepwise: true
caption: Start at 4 and hop to 9. How long is the hop? That is the missing number. Try counting on in ones too: 5, 6, 7, 8, 9.
:::

::: theorem The missing part {#thm-missing-part}
If two parts make a whole, then a missing part is the whole take away the other part. So if $\square + 4 = 9$, then $\square = 9 - 4$.
:::

::: proof
Think of 9 apples: some in a bag and 4 on the table. If we take the 4 on the table away, the apples left are exactly the ones in the bag. So the bag holds $9 - 4$ apples.
:::

::: example The hiding number {#ex-hiding}
Find the missing number: $\square + 4 = 9$.
::: solution
The whole is 9 and one part is 4. The missing part is $9 - 4 = 5$.

Check: $5 + 4 = 9$. Yes! The missing number is **5**.
:::
:::

::: example A missing digit {#ex-digit}
One digit is missing: $2\square + 5 = 28$. Which digit is it?
::: solution
$2\square$ is a number with 2 tens. The missing number is $28 - 5 = 23$.

So the missing digit is **3**. Check: $23 + 5 = 28$.
:::
:::

::: widget placevalue
number: 23
places: 2
caption: 23 is 2 tens and 3 ones. Press + on the ones 5 times. Which number do you reach? Is it 28?
:::

::: quiz
Find the missing number: $\square + 6 = 10$.
- [x] 4
- [ ] 16
- [ ] 6
::: solution
The missing part is $10 - 6 = 4$. Check: $4 + 6 = 10$.
:::
:::

::: warning Always check
After you find a missing number, put it back into the box and check the sum. In $\square + 4 = 9$, a child may write 13, because they see "4" and "9" and add them. Check: $13 + 4 = 17$, not 9. So 13 cannot be right.
:::

## Number pyramids {#sec-pyramids}

::: definition Number pyramid {#def-pyramid}
A **number pyramid** is a wall of bricks. Each brick holds the **sum** of the two bricks just below it.
:::

Here is a pyramid with 3 rows. The bottom row is $2, 3, 4$.

| row | bricks |
|---|---|
| top | $12$ |
| middle | $5$ and $7$ |
| bottom | $2$, $3$ and $4$ |

The middle bricks are $2 + 3 = 5$ and $3 + 4 = 7$. The top brick is $5 + 7 = 12$.

::: example Fill the pyramid {#ex-pyramid-up}
The bottom row of a pyramid is $1, 5, 2$. Fill in the rest.
::: solution
Middle row: $1 + 5 = 6$ and $5 + 2 = 7$.

Top: $6 + 7 = 13$.
:::
:::

::: example Working downwards {#ex-pyramid-down}
In a 3-row pyramid the top brick is 10. The left middle brick is 4. The bottom row is $1, \square, 3$. Find the missing bricks.
::: solution
The two middle bricks make the top: $4 + \square = 10$, so the right middle brick is $10 - 4 = 6$.

The left middle brick 4 is made from 1 and the missing bottom brick: $1 + \square = 4$, so that brick is $4 - 1 = 3$.

Check the right side: $3 + 3 = 6$. Yes! The bottom row is $1, 3, 3$ and the middle row is $4, 6$.
:::
:::

::: intuition The middle brick counts twice
In a 3-row pyramid the middle bottom brick helps make **both** middle bricks. So it goes into the top brick twice. In the pyramid $2, 3, 4$ the top is $2 + 3 + 3 + 4 = 12$.
:::

## Magic squares {#sec-magic}

::: definition Magic square {#def-magic}
A **magic square** is a square of numbers where every row, every column and both corner-to-corner lines (the diagonals) add up to the **same** total. That total is the **magic total**.
:::

Here is a famous magic square with the numbers 1 to 9:

$$
\begin{array}{|c|c|c|} \hline 4 & 9 & 2 \\ \hline 3 & 5 & 7 \\ \hline 8 & 1 & 6 \\ \hline \end{array}
$$

Check the top row: $4 + 9 + 2 = 15$. The first column: $4 + 3 + 8 = 15$. A diagonal: $4 + 5 + 6 = 15$. Every line makes 15!

::: theorem The magic total of 1 to 9 {#thm-fifteen}
If the numbers 1 to 9 are put in a 3 × 3 magic square, the magic total is 15.
:::

::: proof
Add all the numbers: $1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45$. Make friendly tens: $1 + 9$, $2 + 8$, $3 + 7$, $4 + 6$ are four tens, and the 5 makes 45.

The 3 rows hold all 9 numbers, and each row has the same total. So 45 is shared equally between 3 rows: $15 + 15 + 15 = 45$. Each row adds to 15.
:::

::: example Finish the magic square {#ex-magic}
In a magic square with total 15, one row is $3, \square, 7$. What is the missing number?
::: solution
The row must make 15. $3 + 7 = 10$, and $10 + 5 = 15$. So the missing number is **5**.
:::
:::

::: quiz
A row of a magic square with total 15 is $6, 1, \square$. What is missing?
- [ ] 7
- [x] 8
- [ ] 9
::: solution
$6 + 1 = 7$, and $7 + 8 = 15$. The missing number is 8.
:::
:::

::: history The turtle and the square
An old Chinese legend tells of a turtle that came out of the river Luo with a pattern of dots on its shell. The dots made the magic square above, with 5 in the centre. It is called the **Lo Shu**. Much later, in 1514, the German artist Albrecht Dürer put a 4 × 4 magic square in one of his pictures.
:::

::: note For parents and teachers
Make pyramids with paper bricks or sticky notes, and let the child choose the bottom row. Then swap: you give the top, they find the bottom. For magic squares, write 1 to 9 on small cards and let the child move them around. Expect the mistake of adding the two numbers in $\square + 4 = 9$; always ask the child to put the answer back and check. Bigger magic squares and number grids come in [[olympiad-calculation/magic-squares]].
:::

::: summary
- A box $\square$ stands for a missing number. Find it, then put it back and check.
- A missing part is the whole take away the other part: if $\square + 4 = 9$, then $\square = 9 - 4 = 5$.
- In a **number pyramid** each brick is the sum of the two below. Work up by adding and down by taking away.
- In a **magic square** every row, column and diagonal has the same total.
- With the numbers 1 to 9 the magic total is 15, because $45$ is shared between 3 rows.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-box-ten level=1 check="7"}
Find the missing number: $\square + 3 = 10$.
::: solution
The missing part is $10 - 3 = 7$. Check: $7 + 3 = 10$.
:::
:::

::: exercise {#exr-take-away level=1 check="3"}
Find the missing number: $8 - \square = 5$.
::: solution
From 8 we take away something and 5 is left. Count back from 8 to 5: 7, 6, 5. That is 3 steps. So $\square = 3$. Check: $8 - 3 = 5$.
:::
:::

::: exercise {#exr-pyramid level=2 check="11"}
The bottom row of a 3-row pyramid is $4, 1, 5$. What number is on the top brick?
::: solution
Middle row: $4 + 1 = 5$ and $1 + 5 = 6$. Top: $5 + 6 = 11$.
:::
:::

::: exercise {#exr-digit level=2 check="7"}
One digit is missing: $4\square - 2 = 45$. Which digit is it?
::: solution
Before taking away 2, the number was $45 + 2 = 47$. So the missing digit is **7**. Check: $47 - 2 = 45$.
:::
:::

::: exercise {#exr-magic-row level=2 check="1"}
In a magic square with total 15, one row is $8, \square, 6$. What is the missing number?
::: solution
$8 + 6 = 14$, and $14 + 1 = 15$. The missing number is **1**.
:::
:::

::: exercise {#exr-same-twice level=2 check="4"}
Both boxes hold the **same** number: $\square + \square = 8$. What is it?
::: solution
Two equal numbers make 8. Try: $3 + 3 = 6$ is too small, $4 + 4 = 8$ is right. The number is **4**.
:::
:::

::: exercise {#exr-pyramid-20 level=3 check="5"}
In a 3-row pyramid the top brick is 20. The bottom row is $5, \square, 5$. What is the missing bottom brick?
::: hint
The two middle bricks are made in the same way, so they are equal.
:::
::: solution
The middle bricks are $5 + \square$ and $\square + 5$: they are the same. Two equal bricks make 20, so each is 10.

$5 + \square = 10$, so the missing brick is **5**. Check: bottom $5, 5, 5$, middle $10, 10$, top 20.
:::
:::

::: exercise {#exr-biggest-top level=3 check="9"}
Put the numbers 1, 2 and 3 in the bottom row of a 3-row pyramid, one in each brick. How big can the top brick be?
::: hint
Which bottom brick is counted twice?
:::
::: solution
The middle bottom brick goes into both middle bricks, so it is counted twice in the top. To make the top as big as possible, put the biggest number, 3, in the middle.

Bottom $1, 3, 2$: middle $4, 5$, top $4 + 5 = 9$. (With 1 in the middle the top is 7, with 2 in the middle it is 8.) The biggest top is **9**.
:::
:::

::: exercise {#exr-magic-corner level=3 check="4"}
A magic square uses the numbers 1 to 9. Its top row is $2, 7, 6$ and its middle row is $9, 5, 1$. What number is in the bottom left corner?
::: hint
The magic total is 15. Look at the first column.
:::
::: solution
The first column has 2, 9 and the missing number. $2 + 9 = 11$, and $11 + 4 = 15$. So the bottom left corner is **4**.

The whole bottom row is $4, 3, 8$: it uses the three numbers not used yet, and it adds to 15.
:::
:::

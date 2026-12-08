Look at this calculation:
$$
8 + \square = 13.
$$
A number is hiding in the box. Which number makes the sum right? You may know at once that it is $5$, because $8 + 5 = 13$. In this lesson we find hidden numbers in harder calculations too, using two big ideas: adding and taking away **undo** each other, and the equals sign is like a **balance**.

## Boxes for unknown numbers {#sec-boxes}

::: definition Unknown {#def-unknown}
A number we do not know yet is called an **unknown**. We can show it with an empty box $\square$, or with a shape such as $\triangle$, and later with a letter. Finding the unknown means finding the number that makes the calculation true.
:::

For $8 + \square = 13$ we can count on from $8$ to $13$: $9, 10, 11, 12, 13$ is $5$ hops. So $\square = 5$.

::: widget numberline
range: 0, 20
points: 8; 13
start: 8
jumps: +5
stepwise: true
drag: 10
caption: How far is it from $8$ to $13$? Press Next hop to see the jump. Then drag the point to the number that makes $\square + 4 = 13$ true.
:::

Counting on works well with small numbers. For bigger numbers, like $\square + 47 = 92$, we need a better method.

## Undoing a calculation {#sec-undo}

Adding $5$ and then taking away $5$ brings you back where you started. Multiplying by $4$ and then dividing by $4$ also brings you back. This is the key to every missing-number problem.

::: theorem Operations undo each other {#thm-inverse}
Adding and subtracting undo each other; multiplying and dividing undo each other. So, for any numbers,

- if $\square + a = b$, then $\square = b - a$;
- if $\square - a = b$, then $\square = b + a$;
- if $\square \times a = b$, then $\square = b \div a$;
- if $\square \div a = b$, then $\square = b \times a$.
:::

::: proof
Picture a number line. "$\square + a = b$" says: start at the box, hop $a$ to the right, land on $b$. To get back to the start, hop $a$ to the left from $b$: that is $b - a$. For multiplying, picture an array with $a$ dots in each row: $\square$ rows make $b$ dots in all. Sharing the $b$ dots out in rows of $a$ tells you how many rows there are: $b \div a$. These are the fact families you know already ([[adding-subtracting/fact-families]]).
:::

::: example Adding to an unknown {#ex-add}
Find the missing number: $\square + 47 = 92$.
::: solution
Adding $47$ is undone by subtracting $47$:
$$
\square = 92 - 47 = 45.
$$
Check: $45 + 47 = 92$. ✓
:::
:::

::: example Taking away from an unknown {#ex-subtract}
Find the missing number: $\square - 17 = 25$.
::: solution
Taking away $17$ is undone by adding $17$:
$$
\square = 25 + 17 = 42.
$$
Check: $42 - 17 = 25$. ✓
:::
:::

::: example Multiplying an unknown {#ex-multiply}
Find the missing number: $6 \times \square = 42$.
::: solution
Multiplying by $6$ is undone by dividing by $6$:
$$
\square = 42 \div 6 = 7.
$$
Check: $6 \times 7 = 42$. ✓ (The order does not matter in multiplying, so $6 \times \square$ and $\square \times 6$ are the same.)
:::
:::

::: widget array
mode: divide
total: 42
group: 6
caption: $42$ counters put into groups of $6$. How many groups are there? That is the missing number in $6 \times \square = 42$. Change the group size to $7$: now which question does the picture answer?
:::

::: warning When the box is the second number
In $20 - \square = 8$, the box is the number being **taken away**. It is **not** $20 + 8 = 28$: check it, $20 - 28$ is not $8$. Think: "$20$ take away what leaves $8$?" The answer is $20 - 8 = 12$, and $20 - 12 = 8$ ✓. In the same way, $24 \div \square = 6$ has $\square = 24 \div 6 = 4$, not $24 \times 6$. Always check your answer by putting it back in the box.
:::

::: quiz
What number goes in the box? $\square \div 4 = 9$
- [x] $36$
- [ ] $13$
- [ ] $5$
::: solution
Dividing by $4$ is undone by multiplying by $4$: $\square = 9 \times 4 = 36$. Check: $36 \div 4 = 9$. ✓
:::
:::

## Letters for unknowns {#sec-letters}

Drawing boxes is fine, but when there are several unknowns it helps to give them names. Mathematicians use **letters**.

::: definition A letter for an unknown {#def-letter}
A letter such as $n$, $a$ or $x$ can stand for an unknown number. In one question, the **same letter always means the same number**. So in $a + a + a = 21$, all three $a$'s are the same number.
:::

Writing $n + 7 = 15$ means exactly the same as $\square + 7 = 15$. So $n = 15 - 7 = 8$.

::: example The same letter three times {#ex-same-letter}
Find $a$ if $a + a + a = 21$.
::: solution
Three lots of the same number make $21$, so $3 \times a = 21$.

Undo the multiplying: $a = 21 \div 3 = 7$.

Check: $7 + 7 + 7 = 21$. ✓
:::
:::

## The balance idea {#sec-balance}

Picture a pair of balance scales. On one side are $3$ bags of marbles, each bag with the same number of marbles inside, and $4$ loose marbles. On the other side are $19$ loose marbles. The scales balance. How many marbles are in each bag?

The equals sign works like these scales: the amount on the left is **the same as** the amount on the right.

::: definition The equals sign {#def-equals}
The sign $=$ means "**is the same as**". The amount on its left and the amount on its right are equal, like the two sides of balanced scales. It does **not** mean "now write the answer".
:::

::: theorem Keep it balanced {#thm-balance}
If two amounts are equal, they stay equal when you do the **same thing to both sides**: add the same number, take away the same number, multiply by the same number or divide by the same number (but not by $0$).
:::

::: proof
Picture the balanced scales. Take $4$ marbles off the left pan and $4$ marbles off the right pan: both pans lost the same weight, so they still balance. In the same way, if two equal piles are both doubled, or both shared into $3$ equal parts, the results are still equal.
:::

::: example The bags of marbles {#ex-bags}
$3$ bags with the same number of marbles in each, plus $4$ loose marbles, balance $19$ loose marbles. How many marbles are in each bag?
::: solution
Call the number of marbles in a bag $b$. The scales say
$$
3 \times b + 4 = 19.
$$
Take $4$ marbles off both sides; the scales still balance ([[#thm-balance]]):
$$
3 \times b = 15.
$$
Now share both sides into $3$ equal parts: $b = 15 \div 3 = 5$.

Check: $3 \times 5 + 4 = 15 + 4 = 19$. ✓ Each bag holds $5$ marbles.
:::
:::

::: warning The equals sign is not "the answer is"
What goes in the box: $8 + 4 = \square + 5$? Many people write $12$, because $8 + 4 = 12$. But then the right side is $12 + 5 = 17$, and $12$ is not the same as $17$! The equals sign says both sides are the **same amount**. The left side is $12$, so the right side must be $12$ too: $\square + 5 = 12$, and $\square = 7$.
:::

::: example Balancing two sums {#ex-two-sums}
Find the missing number: $9 + 6 = \square + 10$.
::: solution
The left side is $9 + 6 = 15$. The right side must also be $15$, so $\square + 10 = 15$, and $\square = 15 - 10 = 5$.

Another way: $10$ is $1$ more than $9$, so the box must be $1$ less than $6$, which is $5$.
:::
:::

::: quiz
What goes in the box? $14 + 7 = 11 + \square$
- [ ] $21$
- [x] $10$
- [ ] $32$
::: solution
The left side is $21$, so $11 + \square$ must also be $21$. The box is $21 - 11 = 10$. The answer $21$ treats the equals sign as "the answer is".
:::
:::

::: history Aha problems
One of the oldest maths books in the world is the Rhind papyrus from ancient Egypt, copied by a scribe named Ahmes about $3500$ years ago. Some of its problems ask for an unknown amount, which the Egyptians called *aha*, meaning a "heap" or "quantity". One problem asks: a heap and one seventh of the heap together make $19$; what is the heap? People have been looking for missing numbers for a very long time.
:::

::: note For parents and teachers
Real balance scales, or a coat hanger with paper cups and marbles, make the balance idea easy to feel. Read $=$ aloud as "is the same as". Expect children to answer $8 + 4 = \square + 5$ with $12$: this mix-up about the equals sign is very common and worth fixing early, because algebra depends on it. Always ask the child to put the answer back in the box and check. Next comes [[early-algebra/formulas-in-words]].
:::

## Where this leads {#sec-leads}

The bags of marbles were really an **equation**: $3 \times b + 4 = 19$. In [[early-algebra/simple-equations]] we solve equations like this step by step. When two different unknowns appear, there can be many answers: see [[early-algebra/two-unknowns]]. Letters for numbers are used all through [[expressions-and-equations/algebraic-notation]].

::: summary
- An **unknown** is a number we do not know yet; it can be shown by a box $\square$ or a letter.
- Adding and subtracting undo each other; multiplying and dividing undo each other.
- To find $\square$ in $\square + 47 = 92$, undo the adding: $92 - 47 = 45$.
- In $20 - \square = 8$ the box is the part taken away: $20 - 8 = 12$.
- The same letter in one question always stands for the same number.
- The equals sign means "is the same as": both sides balance. Doing the same to both sides keeps them balanced.
- Always check by putting your answer back in.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-add level=1 check="14"}
Find the missing number: $\square + 9 = 23$.
::: solution
Undo adding $9$ by subtracting $9$: $\square = 23 - 9 = 14$. Check: $14 + 9 = 23$. ✓
:::
:::

::: exercise {#exr-take level=1 check="27"}
Find the missing number: $45 - \square = 18$.
::: solution
$45$ take away what leaves $18$? $\square = 45 - 18 = 27$. Check: $45 - 27 = 18$. ✓
:::
:::

::: exercise {#exr-times level=1 check="8"}
Find the missing number: $7 \times \square = 56$.
::: solution
Undo multiplying by $7$: $\square = 56 \div 7 = 8$. Check: $7 \times 8 = 56$. ✓
:::
:::

::: exercise {#exr-divide level=2 check="48"}
Find the missing number: $\square \div 6 = 8$.
::: solution
Undo dividing by $6$ by multiplying by $6$: $\square = 8 \times 6 = 48$. Check: $48 \div 6 = 8$. ✓
:::
:::

::: exercise {#exr-balance level=2 check="7"}
Find the missing number: $12 + 15 = \square + 20$.
::: solution
The left side is $12 + 15 = 27$. So $\square + 20 = 27$ and $\square = 27 - 20 = 7$. Check: $7 + 20 = 27$. ✓
:::
:::

::: exercise {#exr-letter level=2 check="85"}
Find $n$ if $n - 38 = 47$.
::: solution
Undo subtracting $38$ by adding $38$: $n = 47 + 38 = 85$. Check: $85 - 38 = 47$. ✓
:::
:::

::: exercise {#exr-four-bs level=2 check="9"}
Find $b$ if $b + b + b + b = 36$.
::: solution
Four lots of the same number: $4 \times b = 36$, so $b = 36 \div 4 = 9$. Check: $9 + 9 + 9 + 9 = 36$. ✓
:::
:::

::: exercise {#exr-two-steps level=3 check="7"}
Find the missing number: $3 \times \square + 5 = 26$.
::: hint
Think of balanced scales. What can you take off both sides first?
:::
::: solution
Take $5$ away from both sides: $3 \times \square = 21$. Then divide both sides by $3$: $\square = 7$.

Check: $3 \times 7 + 5 = 21 + 5 = 26$. ✓
:::
:::

::: exercise {#exr-shapes level=3 check="5"}
Each shape stands for a number, and the same shape always means the same number.
$$
\triangle + \triangle = 14, \qquad \triangle + \bigcirc = 12.
$$
What number is $\bigcirc$?
::: hint
Use the first fact to find $\triangle$.
:::
::: solution
Two triangles make $14$, so $\triangle = 14 \div 2 = 7$. Then $7 + \bigcirc = 12$, so $\bigcirc = 12 - 7 = 5$.

Check: $7 + 7 = 14$ ✓ and $7 + 5 = 12$ ✓.
:::
:::

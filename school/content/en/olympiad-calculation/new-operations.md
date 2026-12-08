On the planet Zog, the mathematicians use a sign we have never seen: $\star$. A Zoggian teacher explains it like this: "To work out $a \star b$, double the first number and add the second." So on Zog,
$$
3 \star 4 = 2 \times 3 + 4 = 10.
$$
What is $4 \star 3$? Is it the same? Can you find the number $x$ with $x \star 5 = 17$? In this lesson we play with **made-up operations**. Puzzle setters love them, because they test one skill above all: reading a rule carefully and following it exactly.

## Following the rule {#sec-rule}

::: definition A new operation {#def-operation}
A **new operation** is a rule, given with a new sign, that tells you how to make one number from two numbers. For example
$$
a \star b = 2 \times a + b
$$
means: "to find $a \star b$, double $a$ and add $b$". The letters $a$ and $b$ stand for whatever numbers are written in their places.
:::

::: theorem Put the numbers in the places {#thm-substitute}
To work out a new operation, write the rule out again with each letter replaced by its number, then calculate with the usual order of operations.
:::

::: proof
The rule is a recipe with two empty places, $a$ and $b$. In $4 \star 3$, the number $4$ stands in the place of $a$ and $3$ stands in the place of $b$. Filling the places gives an ordinary calculation, $2 \times 4 + 3$, and ordinary calculations follow the usual rules: multiplying before adding.
:::

::: example Swapping the numbers {#ex-swap}
With $a \star b = 2 \times a + b$, work out $3 \star 4$ and $4 \star 3$.
::: solution
$3 \star 4$: here $a = 3$ and $b = 4$. So $3 \star 4 = 2 \times 3 + 4 = 6 + 4 = 10$.

$4 \star 3$: here $a = 4$ and $b = 3$. So $4 \star 3 = 2 \times 4 + 3 = 8 + 3 = 11$.

They are different! For this operation, the order of the numbers matters.
:::
:::

::: example The halfway operation {#ex-halfway}
A new operation is $a \circledcirc b = (a + b) \div 2$. Work out $8 \circledcirc 14$ and $14 \circledcirc 8$.
::: solution
$8 \circledcirc 14 = (8 + 14) \div 2 = 22 \div 2 = 11$.

$14 \circledcirc 8 = (14 + 8) \div 2 = 22 \div 2 = 11$.

This time the order does not matter. The answer is the number exactly halfway between the two.
:::
:::

::: widget numberline
range: 0, 20
points: 8; 14
drag: 11
caption: The operation a ◎ b = (a + b) ÷ 2 finds the point halfway between a and b. The dots are at 8 and 14; the draggable point starts at 11. Is it the same distance from both dots? Move it to find 4 ◎ 10 too.
:::

::: quiz
If $a \star b = 3 \times a - b$, what is $5 \star 2$?
- [ ] $1$
- [x] $13$
- [ ] $9$
::: solution
$a = 5$ and $b = 2$: $5 \star 2 = 3 \times 5 - 2 = 15 - 2 = 13$. If you got $1$, you used $a = 2$ and $b = 5$: $3 \times 2 - 5$. The first number always goes in the place of $a$.
:::
:::

## Does order matter? Do brackets matter? {#sec-order}

For ordinary adding and multiplying, order never matters: $3 + 4 = 4 + 3$ and $3 \times 4 = 4 \times 3$. For new operations, we have to check.

::: definition Order does not matter {#def-commutative}
An operation is **commutative** if swapping the two numbers never changes the answer: $a \star b = b \star a$ for all numbers $a$ and $b$. Adding and multiplying are commutative; taking away and dividing are not ($5 - 2$ is not $2 - 5$).
:::

::: theorem Testing for order {#thm-order}
If swapping the letters $a$ and $b$ in the rule gives the same calculation (perhaps written in another order), the operation is commutative. If you can find **one** pair of numbers where swapping changes the answer, it is not.
:::

::: proof
In $(a + b) \div 2$, swapping gives $(b + a) \div 2$. Since $a + b = b + a$, both always give the same answer. For $2 \times a + b$, one example is enough to show order matters: $3 \star 4 = 10$ but $4 \star 3 = 11$, as in [[#ex-swap]].
:::

When an operation is used twice, brackets tell us what to do first.

::: example Brackets first {#ex-brackets}
With $a \star b = 2 \times a + b$, work out $(2 \star 3) \star 4$ and $2 \star (3 \star 4)$.
::: solution
$(2 \star 3) \star 4$. First the bracket: $2 \star 3 = 2 \times 2 + 3 = 7$. Then $7 \star 4 = 2 \times 7 + 4 = 18$.

$2 \star (3 \star 4)$. First the bracket: $3 \star 4 = 10$. Then $2 \star 10 = 2 \times 2 + 10 = 14$.

The answers are different, so the brackets matter: always work out the bracket first and use its answer as one number.
:::
:::

::: quiz
If $a \star b = 2 \times a + b$, what is $5 \star (1 \star 1)$?
- [ ] $11$
- [x] $13$
- [ ] $9$
::: solution
Bracket first: $1 \star 1 = 2 \times 1 + 1 = 3$. Then $5 \star 3 = 2 \times 5 + 3 = 13$. If you chose $11$, you worked out $5 \star 1$ and forgot to use the bracket's answer, $3$.
:::
:::

::: warning Use the rule, not your habits
With a made-up sign, it is tempting to treat it like a sign you know. Some children see $3 \star 4$ and write $12$ or $7$, as if $\star$ meant times or plus. It does not: it means only what the rule says. Write the rule out with the numbers in place every time, and do not skip that step even when the rule looks familiar.
:::

## Working backwards {#sec-backwards}

Sometimes the answer is given and one of the numbers is missing.

::: example Find the missing number {#ex-backwards}
With $a \star b = 2 \times a + b$, find $x$ if $x \star 5 = 17$.
::: solution
Write out the rule: $x \star 5 = 2 \times x + 5$. So $2 \times x + 5 = 17$.

Undo the steps in reverse order. Before adding $5$, the number was $17 - 5 = 12$. Before doubling, it was $12 \div 2 = 6$.

So $x = 6$. Check: $6 \star 5 = 2 \times 6 + 5 = 17$.
:::
:::

## A hidden shortcut {#sec-shortcut}

Some made-up operations hide a pattern that makes long calculations short. Here is a favourite.

::: theorem The plus-one shortcut {#thm-shortcut}
If $a \otimes b = a \times b + a + b$, then
$$
a \otimes b = (a + 1) \times (b + 1) - 1.
$$ {#eq-shortcut}
:::

::: proof
Draw an array with $a + 1$ rows and $b + 1$ columns. Split off the last row and the last column. What is left is an $a$ by $b$ array: $a \times b$ dots. The last column, without its bottom corner, has $a$ dots; the last row, without its corner, has $b$ dots; and there is $1$ corner dot. So $(a + 1) \times (b + 1) = a \times b + a + b + 1$, and taking away the corner gives $a \otimes b$.
:::

::: widget array
rows: 4
cols: 6
split: 3
caption: A 4 by 6 array has 24 dots. The split line cuts off the bottom row. Above it is a 3 by 6 block: a 3 by 5 block (15 dots) and a column of 3. The bottom row has 5 dots and 1 corner. So 3 ⊗ 5 = 15 + 3 + 5 = 23, one less than 4 × 6.
:::

::: example A chain of operations {#ex-chain}
With $a \otimes b = a \times b + a + b$, work out $(1 \otimes 2) \otimes 3$.
::: solution
**The long way.** $1 \otimes 2 = 2 + 1 + 2 = 5$. Then $5 \otimes 3 = 15 + 5 + 3 = 23$.

**The shortcut.** By [[#eq-shortcut]], $1 \otimes 2 = 2 \times 3 - 1 = 5$, and then $5 \otimes 3 = 6 \times 4 - 1 = 23$. Notice that $6 = 2 \times 3$, so the answer is $2 \times 3 \times 4 - 1 = 23$: add one to each number, multiply them all, and take away one.
:::
:::

::: remark Every sign was new once
The signs $+$, $-$, $\times$ and $=$ were made-up operations too, a few hundred years ago. A good new sign saves writing the same long rule again and again. Mathematicians still invent new operations whenever they need one.
:::

::: history Inventing the signs
For a long time people wrote calculations in words. The signs $+$ and $-$ appear in a German arithmetic book by Johannes Widmann printed in 1489. The Welsh mathematician Robert Recorde invented the equals sign $=$ in 1557, choosing two parallel lines because, as he explained, no two things can be more equal. The English mathematician William Oughtred used $\times$ for multiplying in a book of 1631.
:::

::: note For parents and teachers
Invent operations together: let the child make up a rule, give it a sign, and set you a question. The main mistakes are swapping $a$ and $b$, and treating a new sign as plus or times. Insist on writing the rule out with the numbers in place. Working backwards is an early form of solving equations, which comes in [[expressions-and-equations]] and [[early-algebra]].
:::

## Where this leads

A made-up operation is a **function** of two numbers: a rule that turns inputs into an output. Functions are one of the biggest ideas in mathematics, and you meet them in [[sequences-and-graphs]] and later in every algebra course. Asking "does order matter?" and "do brackets matter?" is how mathematicians study any new operation.

::: summary
- A **new operation** is a rule with a new sign. Replace each letter by its number and calculate.
- The first number goes in the place of $a$, the second in the place of $b$.
- Order may matter: if $a \star b = 2 \times a + b$, then $3 \star 4 = 10$ but $4 \star 3 = 11$. One example is enough to show it.
- With brackets, work out the bracket first and use its answer as one number.
- To work backwards, write out the rule and undo the steps in reverse order.
- Look for hidden shortcuts: $a \times b + a + b = (a + 1) \times (b + 1) - 1$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-3a-b level=1 check="13"}
If $a \star b = 3 \times a - b$, work out $5 \star 2$.
::: solution
$5 \star 2 = 3 \times 5 - 2 = 15 - 2 = 13$.
:::
:::

::: exercise {#exr-halfway level=1 check="11"}
If $a \circledcirc b = (a + b) \div 2$, work out $8 \circledcirc 14$.
::: solution
$8 \circledcirc 14 = (8 + 14) \div 2 = 22 \div 2 = 11$.
:::
:::

::: exercise {#exr-brackets level=2 check="11"}
If $a \star b = 2 \times a + b$, work out $(1 \star 2) \star 3$.
::: solution
Bracket first: $1 \star 2 = 2 \times 1 + 2 = 4$. Then $4 \star 3 = 2 \times 4 + 3 = 11$.
:::
:::

::: exercise {#exr-backwards level=2 check="5"}
If $a \star b = 3 \times a - b$, find $x$ when $x \star 4 = 11$.
::: solution
$x \star 4 = 3 \times x - 4 = 11$. Undo: before taking away $4$ the number was $15$; before multiplying by $3$ it was $5$. So $x = 5$. Check: $3 \times 5 - 4 = 11$.
:::
:::

::: exercise {#exr-triangle-op level=2 check="18"}
A new operation $a \triangle b$ means "add $b$ numbers in a row, starting at $a$". For example $2 \triangle 3 = 2 + 3 + 4 = 9$. Work out $3 \triangle 4$.
::: solution
Start at $3$ and add $4$ numbers in a row: $3 + 4 + 5 + 6 = 18$.
:::
:::

::: exercise {#exr-chain level=3 check="719"}
If $a \otimes b = a \times b + a + b$, work out $(((1 \otimes 2) \otimes 3) \otimes 4) \otimes 5$.
::: hint
Use the shortcut $a \otimes b = (a + 1) \times (b + 1) - 1$ and look at [[#ex-chain]].
:::
::: solution
By the shortcut, each step adds one to both numbers, multiplies and takes away one. The "take away one" is undone by the "add one" at the next step, so the whole chain is
$$
2 \times 3 \times 4 \times 5 \times 6 - 1 = 720 - 1 = 719.
$$
The long way agrees: $1 \otimes 2 = 5$, $5 \otimes 3 = 23$, $23 \otimes 4 = 92 + 23 + 4 = 119$, $119 \otimes 5 = 595 + 119 + 5 = 719$.
:::
:::

::: exercise {#exr-otimes-back level=3 check="7"}
If $a \otimes b = a \times b + a + b$, find $x$ when $x \otimes 3 = 31$.
::: hint
$x \otimes 3 = 3 \times x + x + 3$. How many lots of $x$ is that?
:::
::: solution
$x \otimes 3 = 3 \times x + x + 3 = 4 \times x + 3$. So $4 \times x + 3 = 31$, which gives $4 \times x = 28$ and $x = 7$.

Or use the shortcut: $(x + 1) \times 4 - 1 = 31$, so $(x + 1) \times 4 = 32$, $x + 1 = 8$, $x = 7$. Check: $7 \times 3 + 7 + 3 = 31$.
:::
:::

::: exercise {#exr-triangle-back level=3 check="8"}
With the operation $a \triangle b$ from an earlier exercise ("add $b$ numbers in a row, starting at $a$"), find $x$ when $x \triangle 6 = 63$.
::: hint
The six numbers are $x, x + 1, \dots, x + 5$. Use Gauss's pairing from [[olympiad-calculation/gauss-sums]], or compare with $0 + 1 + 2 + 3 + 4 + 5$.
:::
::: solution
The six numbers are $x$, $x + 1$, $x + 2$, $x + 3$, $x + 4$, $x + 5$. Together they are six lots of $x$ plus $0 + 1 + 2 + 3 + 4 + 5 = 15$. So $6 \times x + 15 = 63$, which gives $6 \times x = 48$ and $x = 8$.

Check: $8 + 9 + 10 + 11 + 12 + 13 = 63$.
:::
:::

A lift has a sign: "Maximum load $630$ kg". It does not say that the load must *equal* $630$ kg — only that it must not be more. A ride at a fair says "You must be at least $120$ cm tall". A phone contract gives "up to $5$ GB of data". None of these is an equation. Each one describes a whole range of allowed values, and the right mathematical tool for describing a range is an **inequality**.

Suppose a taxi charges £$3$ plus £$2$ per kilometre, as in [[expressions-and-equations/algebraic-notation]], and you have £$20$. How far can you go? You need $3 + 2d \leq 20$, where the symbol $\leq$ means "is less than or equal to". This lesson shows how to read and write inequalities, how to draw them on a number line, and how to solve them. Solving an inequality is almost the same as solving an equation by the balance method of [[expressions-and-equations/linear-equations]] — with one important exception, which we will discover and explain.

## The inequality symbols {#sec-symbols}

::: definition Inequality {#def-inequality}
An **inequality** is a statement that compares two quantities using one of the symbols

| symbol | meaning | example |
|---|---|---|
| $<$ | is less than | $3 < 7$ |
| $>$ | is greater than | $-1 > -4$ |
| $\leq$ | is less than or equal to | $x \leq 5$ |
| $\geq$ | is greater than or equal to | $h \geq 120$ |

The symbols $<$ and $>$ are called **strict**: the two sides cannot be equal. A **solution** of an inequality in $x$ is any value of $x$ that makes it true.
:::

The narrow end of the symbol always points to the smaller number, and the open end faces the larger one. Every inequality can be read in both directions: $3 < 7$ says the same as $7 > 3$, and $x \geq 2$ says the same as $2 \leq x$.

On the number line, the larger of two numbers is the one further to the **right**. That is why $-1 > -4$: $-1$ is to the right of $-4$, even though $4$ is bigger than $1$. You met this in [[place-value/negative-numbers]].

An equation such as $x + 3 = 8$ usually has one solution. An inequality such as $x + 3 < 8$ usually has infinitely many: $x = 4$, $x = 0$, $x = -100$, $x = 4.99$ and every other number less than $5$. So the answer to an inequality is itself an inequality, $x < 5$, describing the whole set of solutions.

::: quiz
Which of these statements are true? (Choose all that apply.)
- [x] $-2 > -5$
- [ ] $-6 > -3$
- [x] $4 \leq 4$
- [ ] $0.3 > 0.30$
::: solution
$-2$ is to the right of $-5$ on the number line, so $-2 > -5$ is true, while $-6 > -3$ is false. $4 \leq 4$ is true because "less than *or equal to*" allows equality. $0.3$ and $0.30$ are equal, so the strict statement $0.3 > 0.30$ is false.
:::
:::

## Inequalities on a number line {#sec-number-line}

The solutions of an inequality in one unknown can be shown on a number line. Draw a circle at the boundary number and an arrow or a thick line over all the solutions.

- An **open circle** (not filled in) means the boundary number is **not** included: used for $<$ and $>$.
- A **closed circle** (filled in) means the boundary number **is** included: used for $\leq$ and $\geq$.

So $x > 2$ is drawn as an open circle at $2$ with an arrow to the right, and $x \leq -1$ as a closed circle at $-1$ with an arrow to the left.

Two conditions can be combined into a **double inequality**. For example $-2 < x \leq 3$ means "$x$ is greater than $-2$ **and** less than or equal to $3$". On the number line it is a line segment from an open circle at $-2$ to a closed circle at $3$.

::: widget numberline
range: -5, 5
step: 1
points: -2; 3
drag: 0
snap: 0.5
caption: The dots mark the ends of $-2 < x \leq 3$. Drag the point along the line and decide, at each position, whether it satisfies the inequality. Which whole numbers do? At $x = -2$ it does not (the inequality is strict there); at $x = 3$ it does.
:::

Sometimes only whole-number solutions are wanted. The **integers** satisfying $-2 < x \leq 3$ are $-1, 0, 1, 2, 3$: five integers. Note that $-2$ is not included but $3$ is.

::: example Reading and writing inequalities {#ex-reading}
(a) Write an inequality for "$n$ is at least $18$".

(b) Write a double inequality for "$t$ is more than $-3$ but at most $4$", and list the integers that satisfy it.

(c) The number line shows a closed circle at $1$ and an arrow to the right. Write the inequality.
::: solution
(a) "At least $18$" allows $18$ and anything larger: $n \geq 18$.

(b) "More than $-3$" is $t > -3$ and "at most $4$" is $t \leq 4$. Together: $-3 < t \leq 4$. The integers are $-2, -1, 0, 1, 2, 3, 4$.

(c) Closed circle, so $1$ is included; arrow to the right, so larger numbers: $x \geq 1$.
:::
:::

## The rules for inequalities {#sec-rules}

Which balancing moves keep an inequality true? Start with a true inequality, $2 < 6$, and try each move.

| move | result | still true? |
|---|---|---|
| add $3$ | $5 < 9$ | yes |
| subtract $10$ | $-8 < -4$ | yes |
| multiply by $2$ | $4 < 12$ | yes |
| divide by $2$ | $1 < 3$ | yes |
| multiply by $-1$ | $-2 \;?\; -6$ | $-2 > -6$: **reversed** |
| divide by $-2$ | $-1 \;?\; -3$ | $-1 > -3$: **reversed** |

Adding, subtracting, and multiplying or dividing by a positive number all keep the inequality the right way round. Multiplying or dividing by a negative number turns it round. The rule below says exactly this, and the proof shows that it is not an accident of these numbers.

::: theorem Operations on inequalities {#thm-inequality}
Suppose $a < b$. Then for every number $c$,

1. $a + c < b + c$ and $a - c < b - c$;
2. if $c > 0$, then $ac < bc$ and $\dfrac{a}{c} < \dfrac{b}{c}$;
3. if $c < 0$, then $ac > bc$ and $\dfrac{a}{c} > \dfrac{b}{c}$: the inequality is **reversed**.

The same rules hold for $\leq$, $>$ and $\geq$.
:::

::: proof
The statement $a < b$ means that $b - a$ is positive.

1. $(b + c) - (a + c) = b - a$, which is positive, so $a + c < b + c$. Subtracting $c$ is adding $-c$.

2. If $c > 0$, then $bc - ac = (b - a)c$ is a positive number times a positive number, which is positive. So $ac < bc$.

3. If $c < 0$, then $bc - ac = (b - a)c$ is a positive number times a negative number, which is negative. So $bc < ac$, that is, $ac > bc$.

Dividing by $c$ is multiplying by $\frac{1}{c}$, which has the same sign as $c$, so the rules for division follow from those for multiplication.
:::

::: intuition Why a negative turns things round
Multiplying by $-1$ reflects every number in $0$ on the number line: $2$ goes to $-2$ and $6$ goes to $-6$. A reflection swaps left and right, so the number that was further left ends up further right. That is why the order of any two numbers is reversed. Multiplying by $-3$ reflects and stretches; the stretching does not change the order, but the reflection does.
:::

::: warning Turn the sign round when multiplying or dividing by a negative
From $-2x < 8$, dividing by $-2$ gives $x > -4$, **not** $x < -4$. Test: $x = 0$ satisfies $-2 \times 0 = 0 < 8$, and $0 > -4$ ✓, but $0 < -4$ is false. Many students avoid the problem altogether by moving the $x$ terms to the side where their coefficient is positive, as in [[#ex-solve]] (c). And note that only multiplying or dividing by a negative *number* reverses the sign; subtracting a number, even a negative one, never does.
:::

## Solving linear inequalities {#sec-solving}

::: definition Linear inequality {#def-linear}
A **linear inequality** in $x$ is an inequality that can be rearranged into one of the forms $ax + b < 0$, $ax + b > 0$, $ax + b \leq 0$ or $ax + b \geq 0$, with $a \neq 0$. To **solve** it means to find the set of all its solutions, written as a simple inequality such as $x < 5$ or $x \geq -2$.
:::

A linear inequality is solved just like a linear equation, using the moves in [[#thm-inequality]]: collect the unknown on one side and the numbers on the other, and remember to reverse the sign whenever you multiply or divide both sides by a negative number.

::: example Solving inequalities {#ex-solve}
Solve (a) $3x + 5 < 20$, (b) $5 - 3x > 11$, (c) $2x - 7 \geq 4x + 1$.
::: solution
(a) Subtract $5$: $3x < 15$. Divide by $3$ (positive, so the sign stays): $x < 5$.

(b) Subtract $5$: $-3x > 6$. Divide by $-3$ and **reverse** the sign: $x < -2$.

Check with a value: $x = -3$ is in the answer, and $5 - 3 \times (-3) = 14 > 11$ ✓. $x = 0$ is not in the answer, and $5 - 0 = 5$, which is not greater than $11$ ✓.

(c) Method 1: subtract $4x$: $-2x - 7 \geq 1$. Add $7$: $-2x \geq 8$. Divide by $-2$, reversing: $x \leq -4$.

Method 2: subtract $2x$ from both sides instead, so the $x$ term stays positive: $-7 \geq 2x + 1$. Subtract $1$: $-8 \geq 2x$. Divide by $2$: $-4 \geq x$, which is the same as $x \leq -4$. Both methods agree.
:::
:::

::: example Brackets and fractions {#ex-brackets}
Solve (a) $4(x - 2) \leq 2x + 5$, (b) $\dfrac{x + 1}{2} > x - 3$.
::: solution
(a) Expand: $4x - 8 \leq 2x + 5$. Subtract $2x$: $2x - 8 \leq 5$. Add $8$: $2x \leq 13$. Divide by $2$: $x \leq 6.5$.

(b) Multiply both sides by $2$ (positive): $x + 1 > 2x - 6$. Subtract $x$: $1 > x - 6$. Add $6$: $7 > x$, that is, $x < 7$.
:::
:::

::: quiz
What is the solution of $10 - 4x \leq 2$?
- [ ] $x \leq 2$
- [x] $x \geq 2$
- [ ] $x \leq -2$
- [ ] $x \geq -3$
::: solution
Subtract $10$: $-4x \leq -8$. Divide by $-4$, reversing the sign: $x \geq 2$. Check with $x = 3$: $10 - 12 = -2 \leq 2$ ✓.
:::
:::

### Double inequalities

A double inequality is solved by doing the same thing to **all three parts**.

::: example A double inequality {#ex-double}
Solve $-3 \leq 2x + 1 < 9$, show the solution on a number line, and list the integers that satisfy it.
::: solution
Subtract $1$ from all three parts: $-4 \leq 2x < 8$. Divide all three parts by $2$: $-2 \leq x < 4$.

On a number line: a closed circle at $-2$, an open circle at $4$, and a line joining them.

The integers are $-2, -1, 0, 1, 2, 3$ — six of them. ($4$ is not included because the inequality is strict there.)
:::
:::

The figure shows the same double inequality as a graph. The expression $2x + 1$ is the slanting line; the two horizontal lines are the bounds $-3$ and $9$.

::: widget plot
f: 2x + 1
x: -5, 6
y: -6, 12
hlines: -3; 9
vlines: -2; 4
points: -2,-3; 4,9
caption: The line $y = 2x + 1$ lies between the horizontal lines $y = -3$ and $y = 9$ exactly for $x$ between $-2$ and $4$, marked by the vertical lines. That is the solution $-2 \leq x < 4$ of [[#ex-double]], read off the graph.
:::

## Inequalities in problems {#sec-problems}

::: example How far can the taxi go? {#ex-taxi}
A taxi charges £$3$ plus £$2$ per kilometre. Amira has £$20$. What is the longest journey she can afford? And how many whole kilometres is that?
::: solution
For a journey of $d$ km the cost is $3 + 2d$ pounds, and it must be at most £$20$:

$$
3 + 2d \leq 20.
$$

Subtract $3$: $2d \leq 17$. Divide by $2$: $d \leq 8.5$. She can travel up to $8.5$ km, which is $8$ whole kilometres (with $50$p to spare: $3 + 16 = 19$). A distance cannot be negative, so the full answer is $0 < d \leq 8.5$.
:::
:::

::: application Constraints in planning
Real decisions are often limited by several inequalities at once: a budget, a weight limit, a time limit. A delivery van that can carry at most $800$ kg, loaded with boxes of $25$ kg, allows $25n \leq 800$, so $n \leq 32$ boxes. If the van also has room for at most $30$ boxes, then the number of boxes must satisfy both $n \leq 32$ and $n \leq 30$, and the second is the one that matters. Planning with many inequalities of this kind is a large part of the branch of mathematics called **optimisation**, which airlines, factories and delivery firms use every day.
:::

::: history The signs < and >
The symbols $<$ and $>$ first appeared in print in *Artis analyticae praxis*, a book of algebra by the English mathematician Thomas Harriot, published in $1631$, ten years after his death. The equals sign was older: Robert Recorde had introduced $=$ in $1557$. The symbols $\leq$ and $\geq$ came later still. Harriot is also remembered as an astronomer who drew the Moon through a telescope in $1609$, a few months before Galileo.
:::

## Where this leads {#sec-leads}

Inequalities with $x^2$, such as $x^2 - 5x + 6 < 0$, are solved with a sketch of a graph in [[quadratics/quadratic-inequalities]]. Error intervals for rounded numbers, such as $2.35 \leq x < 2.45$, are double inequalities; see [[integers-and-powers/bounds]]. Inequalities with absolute values, and famous inequalities that are true for all numbers, such as $x^2 \geq 0$ and its consequences, are in [[olympiad-algebra-1/absolute-value]] and [[olympiad-algebra-1/first-inequalities]].

::: summary
- $<$, $>$ are strict; $\leq$, $\geq$ include equality. The narrow end points to the smaller side.
- On a number line: open circle for $<$ and $>$, closed circle for $\leq$ and $\geq$.
- The solution of an inequality is usually a whole range of numbers, written as an inequality.
- Add or subtract anything, and multiply or divide by a positive number: the sign stays.
- Multiply or divide by a negative number: the sign is **reversed**, because multiplying by a negative reflects the number line.
- Double inequalities: do the same to all three parts.
- Check the answer with one value inside the range and one outside.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-true level=1}
Write $<$ or $>$ between each pair: (a) $-7 \;\square\; 2$, (b) $-3 \;\square\; -8$, (c) $0.5 \;\square\; 0.45$.
::: solution
(a) $-7 < 2$. (b) $-3 > -8$, since $-3$ is to the right of $-8$. (c) $0.5 > 0.45$, since $0.50 > 0.45$.
:::
:::

::: exercise {#exr-integers level=1 check="6"}
How many integers $n$ satisfy $-4 < n \leq 2$?
::: solution
They are $-3, -2, -1, 0, 1, 2$: six integers. ($-4$ is excluded; $2$ is included.)
:::
:::

::: exercise {#exr-solve1 level=1}
Solve (a) $x + 7 > 12$, (b) $4y \leq 26$, (c) $3x - 2 \geq 13$.
::: solution
(a) $x > 5$. (b) $y \leq 6.5$. (c) $3x \geq 15$, so $x \geq 5$.
:::
:::

::: exercise {#exr-negative level=2}
Solve (a) $7 - 2x \geq 1$, (b) $-\dfrac{x}{3} < 4$.
::: solution
(a) Subtract $7$: $-2x \geq -6$. Divide by $-2$, reversing: $x \leq 3$.

(b) Multiply by $-3$, reversing: $x > -12$.
:::
:::

::: exercise {#exr-both-sides level=2 check="9"}
Find the smallest integer $x$ such that $3x + 2 > 2(x + 5)$.
::: solution
Expand: $3x + 2 > 2x + 10$. Subtract $2x$: $x + 2 > 10$. So $x > 8$. The smallest integer greater than $8$ is $9$.
:::
:::

::: exercise {#exr-double level=2 check="18"}
Solve $1 < 3n - 5 \leq 13$ and find the sum of all the integers $n$ that satisfy it.
::: solution
Add $5$ to all three parts: $6 < 3n \leq 18$. Divide by $3$: $2 < n \leq 6$. The integers are $3, 4, 5, 6$, and their sum is $18$.
:::
:::

::: exercise {#exr-fraction level=2 check="3"}
Find the largest integer $x$ such that $\dfrac{2x + 1}{3} < \dfrac{x}{2} + 1$.
::: solution
Multiply every term by $6$: $2(2x + 1) < 3x + 6$, so $4x + 2 < 3x + 6$ and $x < 4$. The largest integer less than $4$ is $3$. Check: $\frac{7}{3} \approx 2.33 < 2.5$ ✓, while $x = 4$ gives $3 < 3$, which is false.
:::
:::

::: exercise {#exr-boxes level=3 check="26"}
A lift can carry at most $630$ kg. The operator weighs $80$ kg and each box weighs $21$ kg. What is the largest number of boxes the lift can carry with the operator inside?
::: solution
With $n$ boxes the load is $80 + 21n$ kg, so $80 + 21n \leq 630$. Subtract $80$: $21n \leq 550$. Divide by $21$: $n \leq 26.19\ldots$. The number of boxes is a whole number, so the largest is $26$. Check: $80 + 21 \times 26 = 626 \leq 630$ ✓, while $27$ boxes give $647$ kg, too much.
:::
:::

::: exercise {#exr-squares level=3}
Mia says: "If $a < b$, then $a^2 < b^2$." Find a counter-example, and then prove that her statement *is* true when $a$ and $b$ are both positive.
::: hint
Try negative numbers. For the proof, write $b^2 - a^2$ as a product.
:::
::: solution
Counter-example: $a = -3$, $b = 1$. Then $a < b$, but $a^2 = 9$ and $b^2 = 1$, so $a^2 > b^2$.

Proof for positive numbers: by the difference of two squares, $b^2 - a^2 = (b - a)(b + a)$. If $a < b$ then $b - a > 0$, and if $a$ and $b$ are positive then $b + a > 0$. The product of two positive numbers is positive, so $b^2 - a^2 > 0$, that is, $a^2 < b^2$.

This is why, in [[#thm-inequality]], squaring both sides is **not** one of the allowed moves in general.
:::
:::

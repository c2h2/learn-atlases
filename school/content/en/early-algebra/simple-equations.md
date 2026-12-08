"I think of a number. I multiply it by $3$ and then add $4$. I get $19$. What was my number?" You can probably find it by trying a few numbers. But there is a neat way that always works: **undo** each step, starting with the last one. In this lesson we write puzzles like this as equations and solve them step by step.

## Equations and solutions {#sec-equations}

::: definition Equation {#def-equation}
An **equation** is a statement that two amounts are equal, with an equals sign between them. It usually contains an unknown number, written as a letter. For example, the number puzzle above is the equation
$$
3x + 4 = 19.
$$
:::

::: definition Solution {#def-solution}
A **solution** of an equation is a number that makes it true when you put it in place of the letter. Finding the solution is called **solving** the equation.
:::

An equation is like the balanced scales from [[early-algebra/missing-numbers]]: the two sides are the same amount. To test a number, substitute it ([[early-algebra/formulas-in-words]]) and see whether both sides come out the same.

::: example Testing a solution {#ex-test}
Is $x = 6$ a solution of $4x - 5 = 19$? Is $x = 5$?
::: solution
Put $x = 6$: $4 \times 6 - 5 = 24 - 5 = 19$. Both sides are $19$, so $x = 6$ **is** a solution.

Put $x = 5$: $4 \times 5 - 5 = 20 - 5 = 15$. But the right side is $19$, and $15$ is not $19$, so $x = 5$ is **not** a solution.
:::
:::

## One-step equations {#sec-one-step}

In a **one-step** equation, only one thing has been done to the unknown, such as "add $13$" or "multiply by $4$".

::: theorem Solving a one-step equation {#thm-one-step}
To solve a one-step equation, do the **opposite** operation to **both sides**:

- for $x + a = b$, subtract $a$ from both sides: $x = b - a$;
- for $x - a = b$, add $a$ to both sides: $x = b + a$;
- for $ax = b$, divide both sides by $a$: $x = b \div a$;
- for $\frac{x}{a} = b$, multiply both sides by $a$: $x = b \times a$.
:::

::: proof
Doing the same to both sides of balanced scales keeps them balanced ([[early-algebra/missing-numbers#thm-balance]]), so the new equation is still true. And the opposite operation undoes what was done to $x$: adding $a$ and then subtracting $a$ leaves $x$ alone; multiplying by $a$ and then dividing by $a$ leaves $x$ alone. So after the step, $x$ is on its own on one side, and the other side tells us its value.
:::

::: example Adding {#ex-add}
Solve $x + 13 = 31$.
::: solution
$13$ has been added to $x$. Subtract $13$ from both sides:
$$
\begin{aligned}
x + 13 &= 31 \\
x &= 31 - 13 = 18.
\end{aligned}
$$
Check: $18 + 13 = 31$. ✓
:::
:::

::: example Multiplying and dividing {#ex-times}
Solve (a) $4y = 36$ and (b) $\frac{m}{5} = 7$.
::: solution
(a) $4y$ means $4 \times y$. Divide both sides by $4$: $y = 36 \div 4 = 9$. Check: $4 \times 9 = 36$. ✓

(b) $\frac{m}{5}$ means $m \div 5$. Multiply both sides by $5$: $m = 7 \times 5 = 35$. Check: $35 \div 5 = 7$. ✓
:::
:::

::: widget array
mode: divide
total: 36
group: 4
caption: $4y = 36$ asks: how many lots of $4$ make $36$? Here $36$ counters are put into groups of $4$. Count the groups. Change the total to $28$: which equation does the picture solve now?
:::

::: warning Use the opposite operation
To solve $x - 5 = 12$, some people subtract again and write $x = 12 - 5 = 7$. Check it: $7 - 5 = 2$, not $12$. The $5$ was **taken away** from $x$, so to undo it you must **add** $5$: $x = 12 + 5 = 17$, and $17 - 5 = 12$ ✓. Checking your answer catches this mistake every time.
:::

::: quiz
Solve $n - 9 = 15$.
- [ ] $n = 6$
- [x] $n = 24$
- [ ] $n = 135$
::: solution
$9$ was taken away from $n$, so add $9$ to both sides: $n = 15 + 9 = 24$. Check: $24 - 9 = 15$. ✓
:::
:::

## Two-step equations {#sec-two-step}

Now back to the puzzle: "multiply by $3$, then add $4$, get $19$." We can draw it as a **function machine**:
$$
x \xrightarrow{\ \times 3\ } \square \xrightarrow{\ +4\ } 19.
$$
To go backwards, we undo the steps in the **reverse order**: first undo the $+4$, then undo the $\times 3$:
$$
5 \xleftarrow{\ \div 3\ } 15 \xleftarrow{\ -4\ } 19.
$$
So the number was $5$. Check: $3 \times 5 + 4 = 15 + 4 = 19$. ✓

::: theorem Undo in reverse order {#thm-reverse}
To solve a two-step equation such as $ax + b = c$, undo the steps in the **opposite order** to the order they were done in. Usually that means: first undo the adding or subtracting, then undo the multiplying or dividing.
:::

::: proof
Think of getting dressed: you put on socks, then shoes. To undo it, you take off the shoes first, then the socks. In $3x + 4$, the multiplying by $3$ was done first and the adding of $4$ last (multiply before adding, [[written-methods/order-of-operations]]). So the $+4$ is the outside layer, the "shoes", and it must come off first. Each undo step is the same operation done to both sides, so the scales stay balanced all the way.
:::

::: example The number puzzle {#ex-puzzle}
Solve $3x + 4 = 19$.
::: solution
Subtract $4$ from both sides, then divide both sides by $3$:
$$
\begin{aligned}
3x + 4 &= 19 \\
3x &= 15 \\
x &= 5.
\end{aligned}
$$
Check: $3 \times 5 + 4 = 19$. ✓
:::
:::

::: widget plot
f: 3x + 4
x: 0, 8
y: 0, 30
hlines: 19
points: 5,19
caption: The line shows $3x + 4$ for each $x$. The dashed line is at height $19$. Where they cross, $3x + 4 = 19$: read off $x$ below the dot. Hover along the line: which $x$ gives $3x + 4 = 25$?
:::

::: example Subtracting {#ex-subtract}
Solve $2n - 7 = 15$.
::: solution
Undo the "$-7$" first by adding $7$ to both sides, then divide both sides by $2$:
$$
\begin{aligned}
2n - 7 &= 15 \\
2n &= 22 \\
n &= 11.
\end{aligned}
$$
Check: $2 \times 11 - 7 = 22 - 7 = 15$. ✓
:::
:::

::: example Dividing first, then adding {#ex-divide}
Solve $\frac{x}{4} + 6 = 10$.
::: solution
Here $x$ was divided by $4$, then $6$ was added. Undo in reverse: subtract $6$, then multiply by $4$:
$$
\begin{aligned}
\frac{x}{4} + 6 &= 10 \\
\frac{x}{4} &= 4 \\
x &= 16.
\end{aligned}
$$
Check: $16 \div 4 + 6 = 4 + 6 = 10$. ✓
:::
:::

::: example A shopping problem {#ex-shopping}
Sara buys $4$ notebooks, all the same price, and a pencil case for £3. She spends £15 altogether. How much does one notebook cost?
::: solution
Let one notebook cost $n$ pounds. Four notebooks cost $4n$, and with the pencil case the total is $4n + 3$. So
$$
\begin{aligned}
4n + 3 &= 15 \\
4n &= 12 \\
n &= 3.
\end{aligned}
$$
One notebook costs £3. Check: $4 \times 3 + 3 = 12 + 3 = 15$. ✓
:::
:::

::: quiz
Solve $5x - 2 = 23$.
- [x] $x = 5$
- [ ] $x = 4.2$
- [ ] $x = 21$
::: solution
Add $2$ to both sides: $5x = 25$. Divide both sides by $5$: $x = 5$. Check: $5 \times 5 - 2 = 23$. ✓ The answer $4.2$ comes from subtracting $2$ instead of adding it.
:::
:::

::: remark Write one step per line
Write each new equation on a new line, with the equals signs one under the other. Then you can see what you did at each step, and it is easy to find a slip. Finish by checking your answer in the **first** equation, not in one of the later lines.
:::

::: history Restoring and balancing, and the equals sign
In Baghdad, around the year $820$, the scholar Muhammad ibn Musa al-Khwarizmi wrote a book on solving equations. Its title contains the Arabic word *al-jabr*, "restoring", one of his two main moves for keeping an equation balanced, and our word **algebra** comes from it. Al-Khwarizmi wrote everything in words. The equals sign came much later: the Welsh mathematician Robert Recorde introduced $=$ in $1557$, in his book *The Whetstone of Witte*, because, he wrote, no two things can be more equal than a pair of parallel lines.
:::

::: note For parents and teachers
"I think of a number" games are excellent practice: take turns, and let the child make up puzzles for you too. Function machines (boxes with arrows) help children see the order of the steps. The two most common mistakes are using the same operation instead of the opposite one, and undoing the steps in the wrong order (dividing $3x + 4 = 19$ by $3$ first). Insist on a check at the end: it builds confidence and catches both mistakes. Next comes [[early-algebra/two-unknowns]].
:::

## Where this leads {#sec-leads}

The equations in this lesson have the unknown on one side only. In [[expressions-and-equations/linear-equations]] you will meet unknowns on both sides, brackets and fractions, solved with the same balance idea. When an equation has **two** unknowns, it can have many solutions: that is the next lesson, [[early-algebra/two-unknowns]].

::: summary
- An **equation** says two amounts are equal; a **solution** is a number that makes it true.
- Test a possible solution by substituting it into both sides.
- Solve a one-step equation by doing the **opposite** operation to both sides.
- In a two-step equation, undo the steps in **reverse order**: usually undo $+$ or $-$ first, then $\times$ or $\div$.
- Write one step per line, and always check the answer in the original equation.
- Word problems become equations: choose a letter for the unknown, write the equation, then solve it.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-plus level=1 check="23"}
Solve $x + 17 = 40$.
::: solution
Subtract $17$ from both sides: $x = 40 - 17 = 23$. Check: $23 + 17 = 40$. ✓
:::
:::

::: exercise {#exr-times level=1 check="9"}
Solve $6y = 54$.
::: solution
Divide both sides by $6$: $y = 54 \div 6 = 9$. Check: $6 \times 9 = 54$. ✓
:::
:::

::: exercise {#exr-minus level=1 check="35"}
Solve $m - 9 = 26$.
::: solution
Add $9$ to both sides: $m = 26 + 9 = 35$. Check: $35 - 9 = 26$. ✓
:::
:::

::: exercise {#exr-two-a level=2 check="8"}
Solve $2x + 5 = 21$.
::: solution
Subtract $5$ from both sides: $2x = 16$. Divide both sides by $2$: $x = 8$. Check: $2 \times 8 + 5 = 21$. ✓
:::
:::

::: exercise {#exr-two-b level=2 check="9"}
Solve $4n - 3 = 33$.
::: solution
Add $3$ to both sides: $4n = 36$. Divide both sides by $4$: $n = 9$. Check: $4 \times 9 - 3 = 33$. ✓
:::
:::

::: exercise {#exr-two-c level=2 check="21"}
Solve $\frac{p}{3} + 2 = 9$.
::: solution
Subtract $2$ from both sides: $\frac{p}{3} = 7$. Multiply both sides by $3$: $p = 21$. Check: $21 \div 3 + 2 = 7 + 2 = 9$. ✓
:::
:::

::: exercise {#exr-think level=2 check="16"}
I think of a number, double it and then subtract $7$. The answer is $25$. What was my number?
::: solution
Call the number $x$. Then $2x - 7 = 25$. Add $7$ to both sides: $2x = 32$. Divide by $2$: $x = 16$. Check: $2 \times 16 - 7 = 32 - 7 = 25$. ✓
:::
:::

::: exercise {#exr-perimeter level=3 check="6"}
A rectangle is $9$ cm long and has a perimeter of $30$ cm. How wide is it?
::: hint
Use $P = 2l + 2w$ from [[early-algebra/formulas-in-words]] and write an equation for $w$.
:::
::: solution
Substitute $P = 30$ and $l = 9$ into $P = 2l + 2w$:
$$
\begin{aligned}
2 \times 9 + 2w &= 30 \\
18 + 2w &= 30 \\
2w &= 12 \\
w &= 6.
\end{aligned}
$$
The rectangle is $6$ cm wide. Check: $9 + 6 + 9 + 6 = 30$. ✓
:::
:::

::: exercise {#exr-consecutive level=3 check="23"}
Three numbers that follow each other, like $7, 8, 9$, add up to $72$. What is the smallest of the three numbers?
::: hint
Call the smallest number $n$. What are the other two?
:::
::: solution
If the smallest is $n$, the other two are $n + 1$ and $n + 2$. Their sum is
$$
n + (n + 1) + (n + 2) = 3n + 3.
$$
So $3n + 3 = 72$. Subtract $3$: $3n = 69$. Divide by $3$: $n = 23$.

The numbers are $23, 24, 25$. Check: $23 + 24 + 25 = 72$. ✓
:::
:::

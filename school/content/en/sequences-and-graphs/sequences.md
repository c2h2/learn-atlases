Lay matchsticks in a row of squares. One square needs $4$ matchsticks. Two squares side by side share a stick, so they need $7$. Three squares need $10$, four need $13$. How many matchsticks would a row of $100$ squares need? You could keep adding $3$ ninety-six more times — or you could find a rule that goes straight from the number of squares to the number of matchsticks. That rule is the subject of this lesson.

The numbers $4, 7, 10, 13, \ldots$ form a **sequence**. You met growing patterns like this in [[early-algebra/number-patterns]]. Here we describe them with algebra ([[expressions-and-equations/algebraic-notation]]), find the formula for the $n$th term of any sequence that grows by equal steps, and meet some famous sequences that do not.

## Terms and rules {#sec-terms}

::: definition Sequence and term {#def-sequence}
A **sequence** is a list of numbers in a definite order. Each number in the list is a **term**. The first term is in position $1$, the second in position $2$, and so on; the term in position $n$ is called the **$n$th term**. The dots "$\ldots$" at the end of a sequence mean that it carries on.
:::

The most natural way to describe a sequence is to say how to get from one term to the next.

::: definition Term-to-term rule {#def-term-to-term}
A **term-to-term rule** tells you how to find each term from the term before it, for example "add $3$" or "multiply by $2$". Together with the first term, it fixes the whole sequence.
:::

The matchstick sequence has first term $4$ and term-to-term rule "add $3$". The rule alone is not enough: "add $3$" starting from $1$ gives $1, 4, 7, 10, \ldots$, a different sequence.

::: example Finding and using term-to-term rules {#ex-term-to-term}
Find a term-to-term rule and the next two terms of each sequence.

(a) $5, 9, 13, 17, \ldots$ (b) $50, 47, 44, 41, \ldots$ (c) $3, 6, 12, 24, \ldots$ (d) $-7, -4, -1, 2, \ldots$
::: solution
(a) Each term is $4$ more than the one before: the rule is "add $4$". Next terms: $21$, $25$.

(b) Each term is $3$ less: "subtract $3$". Next terms: $38$, $35$.

(c) The differences are $3, 6, 12$ — not equal — but each term is **twice** the one before: "multiply by $2$". Next terms: $48$, $96$.

(d) The differences are all $3$: "add $3$", even through zero. Next terms: $5$, $8$.
:::
:::

::: quiz
The first term of a sequence is $2$ and the term-to-term rule is "multiply by $3$, then subtract $1$". What is the fourth term?
- [ ] $14$
- [x] $41$
- [ ] $43$
- [ ] $11$
::: solution
Second term: $2 \times 3 - 1 = 5$. Third term: $5 \times 3 - 1 = 14$. Fourth term: $14 \times 3 - 1 = 42 - 1 = 41$.
:::
:::

A term-to-term rule has one weakness: to find the $100$th term you must first find the $99$ terms before it. A **position-to-term rule** avoids this.

::: definition Position-to-term rule {#def-position-to-term}
A **position-to-term rule** (or **formula for the $n$th term**) is an expression in $n$ that gives the term in position $n$ directly. To find a term, substitute its position for $n$.
:::

For example, the rule "$n$th term $= 4n - 1$" gives

| position $n$ | $1$ | $2$ | $3$ | $4$ | $10$ | $100$ |
|---|---|---|---|---|---|---|
| term $4n - 1$ | $3$ | $7$ | $11$ | $15$ | $39$ | $399$ |

The $100$th term needs one substitution, not ninety-nine additions.

## Linear sequences and the nth term {#sec-linear}

::: definition Linear sequence {#def-linear}
A sequence is **linear** (or **arithmetic**) if the difference between each term and the one before is always the same. This fixed amount is the **common difference**, often called $d$. It is positive if the sequence goes up and negative if it goes down.
:::

The matchstick sequence $4, 7, 10, 13, \ldots$ is linear with $d = 3$; $50, 47, 44, \ldots$ is linear with $d = -3$; $3, 6, 12, 24, \ldots$ is not linear.

Look at the table for $4n - 1$ again: the terms go up by $4$ each time, and $4$ is the number in front of $n$. That is no accident.

::: theorem The nth term of a linear sequence {#thm-nth-term}
A linear sequence with first term $a$ and common difference $d$ has $n$th term

$$
a + (n - 1)d \;=\; dn + (a - d).
$$ {#eq-nth-term}

So the coefficient of $n$ is the common difference, and the number added is the term that would come **before** the first one (the "zeroth term", $a - d$).
:::

::: proof
To get from the first term to the $n$th term you take $n - 1$ steps (from position $1$ to position $2$ is one step, to position $3$ two steps, and so on). Each step adds $d$, so the $n$th term is $a + (n - 1)d$. Expanding the bracket, $a + dn - d = dn + (a - d)$.

Conversely, any expression $dn + b$ gives a linear sequence: the term in position $n + 1$ is $d(n + 1) + b = dn + b + d$, which is exactly $d$ more than the term in position $n$.
:::

This gives a quick method. To find the $n$th term of a linear sequence:

1. Find the common difference $d$. The $n$th term starts $dn$.
2. Step back from the first term by $d$ to find the zeroth term $b$.
3. The $n$th term is $dn + b$. Check it with one of the given terms.

::: example The nth term of an increasing sequence {#ex-nth-up}
Find the $n$th term of $5, 8, 11, 14, \ldots$, and find its $50$th term.
::: solution
The common difference is $3$, so the $n$th term begins $3n$. The term before $5$ would be $5 - 3 = 2$. So the $n$th term is $3n + 2$.

Check: when $n = 4$, $3 \times 4 + 2 = 14$. ✓

The $50$th term is $3 \times 50 + 2 = 152$.
:::
:::

::: example The nth term of a decreasing sequence {#ex-nth-down}
Find the $n$th term of $20, 17, 14, 11, \ldots$.
::: solution
The common difference is $-3$, so the $n$th term begins $-3n$. The term before $20$ would be $20 - (-3) = 23$. So the $n$th term is $-3n + 23$, usually written $23 - 3n$.

Check: when $n = 3$, $23 - 9 = 14$. ✓
:::
:::

::: warning The difference goes with n, not on its own
A common slip is to see "add $3$" and write the $n$th term as $n + 3$. But $n + 3$ gives $4, 5, 6, \ldots$, which goes up by $1$, not $3$. The step size is the **coefficient** of $n$: "add $3$ each time" means $3n + \text{something}$. Always check your formula against at least two of the given terms.
:::

Now we can answer the matchstick question. The sequence $4, 7, 10, 13, \ldots$ has $d = 3$ and zeroth term $4 - 3 = 1$, so a row of $n$ squares needs $3n + 1$ matchsticks. The rule even has a meaning: one stick at the left end, then three more for every square. A row of $100$ squares needs $3 \times 100 + 1 = 301$ matchsticks.

::: quiz
What is the $n$th term of $7, 13, 19, 25, \ldots$?
- [ ] $n + 6$
- [ ] $7n + 6$
- [x] $6n + 1$
- [ ] $6n + 7$
::: solution
The common difference is $6$, so the rule starts $6n$. The zeroth term is $7 - 6 = 1$. So the $n$th term is $6n + 1$. Check: $6 \times 4 + 1 = 25$. ✓
:::
:::

::: widget sequence
a: d*n + b
sliders: d=3:-5:5:1; b=2:-10:10:1
N: 12
caption: The terms of the linear sequence with $n$th term $dn + b$, plotted against their positions. Start with $3n + 2$ from [[#ex-nth-up]]. Change $d$: the points get steeper or go downhill. Change $b$: the whole row moves up or down. The points always lie on a straight line — the subject of the next chapters.
:::

### Is a number in the sequence?

Because the $n$th term is an expression, we can ask the question backwards: which position, if any, has a given value? Set the $n$th term equal to the number and solve the equation ([[expressions-and-equations/linear-equations]]). The number is a term exactly when the solution $n$ is a positive whole number.

::: example Is it a term? {#ex-is-term}
The $n$th term of a sequence is $3n + 2$. Is $100$ a term? Is $152$? Which is the first term greater than $1000$?
::: solution
For $100$: $3n + 2 = 100$ gives $3n = 98$, so $n = 32\tfrac{2}{3}$. This is not a whole number, so $100$ is **not** a term. (The $32$nd term is $98$ and the $33$rd is $101$.)

For $152$: $3n + 2 = 152$ gives $3n = 150$, so $n = 50$. Yes: $152$ is the $50$th term, as in [[#ex-nth-up]].

Greater than $1000$: $3n + 2 > 1000$ when $3n > 998$, that is, $n > 332.67$. The first whole number position is $n = 333$, and the $333$rd term is $3 \times 333 + 2 = 1001$.
:::
:::

::: remark Another way to spot non-terms
The terms of $3n + 2$ are the numbers that leave remainder $2$ when divided by $3$. Since $100 = 3 \times 33 + 1$ leaves remainder $1$, it cannot be a term. In general the terms of $dn + b$ all leave the same remainder when divided by $d$.
:::

## Special sequences {#sec-special}

Not every important sequence is linear. Here are some you should recognise.

| name | sequence | $n$th term | how it grows |
|---|---|---|---|
| square numbers | $1, 4, 9, 16, 25, \ldots$ | $n^2$ | differences $3, 5, 7, 9, \ldots$ |
| cube numbers | $1, 8, 27, 64, 125, \ldots$ | $n^3$ | differences $7, 19, 37, 61, \ldots$ |
| triangular numbers | $1, 3, 6, 10, 15, \ldots$ | $\frac{1}{2}n(n + 1)$ | differences $2, 3, 4, 5, \ldots$ |
| powers of $2$ | $2, 4, 8, 16, 32, \ldots$ | $2^n$ | multiply by $2$ |
| Fibonacci numbers | $1, 1, 2, 3, 5, 8, 13, \ldots$ | (no simple formula here) | add the two previous terms |

A sequence where each term is found by **multiplying** the previous one by the same number, like the powers of $2$, is called **geometric**; you will study these in [[sequences-and-proof/geometric-sequences]]. The **triangular numbers** count dots arranged in triangles: a row of $1$, then rows of $1$ and $2$, then $1$, $2$ and $3$, and so on. So the $n$th triangular number is $T_n = 1 + 2 + 3 + \cdots + n$.

::: theorem Triangular numbers {#thm-triangular}
The $n$th triangular number is

$$
T_n = 1 + 2 + 3 + \cdots + n = \frac{n(n + 1)}{2}.
$$ {#eq-triangular}
:::

::: proof
Write the sum forwards and backwards and add the two lines column by column:

$$
\begin{aligned}
T_n &= 1 + 2 + 3 + \cdots + n\\
T_n &= n + (n - 1) + (n - 2) + \cdots + 1\\
2T_n &= (n + 1) + (n + 1) + (n + 1) + \cdots + (n + 1).
\end{aligned}
$$

Each column adds to $n + 1$, and there are $n$ columns, so $2T_n = n(n + 1)$ and $T_n = \frac{n(n + 1)}{2}$. In pictures: two copies of the triangle of dots, one turned upside down, fit together into a rectangle $n$ dots wide and $n + 1$ dots tall.
:::

::: theorem Gaps between square numbers {#thm-square-gaps}
The difference between consecutive square numbers is an odd number: $(n + 1)^2 - n^2 = 2n + 1$. So the square numbers are the running totals of the odd numbers: $1$, $1 + 3$, $1 + 3 + 5$, …
:::

::: proof
Expanding, $(n + 1)^2 = n^2 + 2n + 1$, so $(n + 1)^2 - n^2 = 2n + 1$. As $n$ runs through $1, 2, 3, \ldots$ this gives $3, 5, 7, \ldots$, the odd numbers. In pictures: to grow an $n$ by $n$ square of dots into an $(n + 1)$ by $(n + 1)$ square, add a row of $n$ dots, a column of $n$ dots and one dot in the corner — $2n + 1$ dots in all.
:::

::: example Recognising special sequences {#ex-special}
Name each sequence and find the term asked for.

(a) $1, 3, 6, 10, 15, \ldots$: the $20$th term. (b) $2, 5, 10, 17, 26, \ldots$: the $10$th term. (c) $2, 3, 5, 8, 13, \ldots$: the next three terms.
::: solution
(a) Triangular numbers. By [[#thm-triangular]] the $20$th is $\frac{20 \times 21}{2} = 210$.

(b) Each term is one more than a square number: $1 + 1, 4 + 1, 9 + 1, \ldots$. The $n$th term is $n^2 + 1$, and the $10$th term is $100 + 1 = 101$.

(c) Each term is the sum of the two before it ($2 + 3 = 5$, $3 + 5 = 8$, $5 + 8 = 13$). This is a **Fibonacci-type** sequence. Next: $8 + 13 = 21$, $13 + 21 = 34$, $21 + 34 = 55$.
:::
:::

::: widget sequence
a: round(phi^n/sqrt(5))
N: 15
caption: The Fibonacci numbers $1, 1, 2, 3, 5, 8, \ldots$ (the formula used to draw them is a famous surprise, but you only need the rule "add the two previous terms"). Compare the shape with the straight row of points in the first figure: a Fibonacci-type sequence grows faster and faster, because the steps themselves keep growing.
:::

::: quiz
Which of these sequences is linear?
- [ ] $1, 4, 9, 16, \ldots$
- [ ] $1, 2, 4, 8, \ldots$
- [x] $-2, 1, 4, 7, \ldots$
- [ ] $1, 1, 2, 3, \ldots$
::: solution
Only $-2, 1, 4, 7, \ldots$ has a common difference (it is $3$). The others are the square numbers, the powers of $2$ and the Fibonacci numbers, whose differences change.
:::
:::

::: history Figures and rabbits
Greek mathematicians in the school of Pythagoras arranged pebbles in triangles, squares and other shapes, and studied the **figurate numbers** that result; Nicomachus of Gerasa described them around $100$ AD in his *Introduction to Arithmetic*. The picture proofs of [[#thm-triangular]] and [[#thm-square-gaps]] are in this spirit. The Fibonacci numbers are named after Leonardo of Pisa, whose book *Liber Abaci* ($1202$) asked how many pairs of rabbits there would be after a year if each pair produces a new pair every month from its second month on. The answer follows the rule "add the two previous terms". The same numbers had appeared centuries earlier in the work of Indian scholars counting rhythms in poetry.
:::

## Where this leads {#sec-leads}

If you plot the terms of a linear sequence against their positions, the points lie on a straight line, and the $n$th term $dn + b$ becomes the equation of that line: see [[sequences-and-graphs/coordinates-and-lines]] and [[sequences-and-graphs/gradient-and-intercept]]. Linear and geometric sequences, and the sums of their terms, return in [[sequences-and-proof/arithmetic-sequences]] and [[sequences-and-proof/geometric-sequences]], and the trick in the proof of [[#thm-triangular]] is the Gauss trick of [[olympiad-calculation/gauss-sums]].

::: summary
- A sequence is an ordered list of terms; the term in position $n$ is the $n$th term.
- A term-to-term rule gives each term from the previous one; a position-to-term rule gives the $n$th term directly.
- A linear sequence has a common difference $d$; its $n$th term is $dn + b$, where $b$ is the zeroth term (first term minus $d$).
- Always check an $n$th-term formula against two of the given terms.
- A number $x$ is a term of $dn + b$ exactly when $dn + b = x$ has a positive whole-number solution $n$.
- Special sequences: square $n^2$, cube $n^3$, triangular $\frac{1}{2}n(n + 1)$, powers $2^n$, and Fibonacci-type sequences where each term is the sum of the two before.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-tenth level=1 check="31"}
Find the $10$th term of the sequence $4, 7, 10, 13, \ldots$.
::: solution
The common difference is $3$ and the zeroth term is $4 - 3 = 1$, so the $n$th term is $3n + 1$. The $10$th term is $3 \times 10 + 1 = 31$.
:::
:::

::: exercise {#exr-nth level=1}
Find the $n$th term of (a) $6, 11, 16, 21, \ldots$ (b) $-5, -3, -1, 1, \ldots$.
::: solution
(a) The difference is $5$; the zeroth term is $6 - 5 = 1$. The $n$th term is $5n + 1$. Check: $5 \times 4 + 1 = 21$. ✓

(b) The difference is $2$; the zeroth term is $-5 - 2 = -7$. The $n$th term is $2n - 7$. Check: $2 \times 4 - 7 = 1$. ✓
:::
:::

::: exercise {#exr-twentieth level=1 check="77"}
The $n$th term of a sequence is $4n - 3$. Write down its first three terms, and find its $20$th term.
::: solution
First three terms: $4 - 3 = 1$, $8 - 3 = 5$, $12 - 3 = 9$. The $20$th term is $80 - 3 = 77$.
:::
:::

::: exercise {#exr-first-negative level=2 check="9"}
The sequence $30, 26, 22, 18, \ldots$ continues with the same rule. Find its $n$th term, and the position of its first negative term.
::: solution
The difference is $-4$ and the zeroth term is $30 + 4 = 34$, so the $n$th term is $34 - 4n$. It is negative when $4n > 34$, that is, $n > 8.5$. So the first negative term is in position $9$; it is $34 - 36 = -2$. (The $8$th term is $34 - 32 = 2$.)
:::
:::

::: exercise {#exr-which-term level=2 check="28"}
Show that $200$ is a term of the sequence with $n$th term $7n + 4$, and find its position. Is $300$ a term?
::: solution
$7n + 4 = 200$ gives $7n = 196$, so $n = 28$: $200$ is the $28$th term.

$7n + 4 = 300$ gives $7n = 296$, and $296 \div 7 = 42.28\ldots$ is not a whole number, so $300$ is not a term.
:::
:::

::: exercise {#exr-triangles level=2 check="50"}
A row of triangles is made from matchsticks: $1$ triangle uses $3$ matchsticks, $2$ triangles (one pointing up, one pointing down, sharing a side) use $5$, $3$ triangles use $7$. How many triangles can be made in this way with exactly $101$ matchsticks?
::: solution
The sequence $3, 5, 7, \ldots$ has difference $2$ and zeroth term $1$, so $n$ triangles use $2n + 1$ matchsticks. Then $2n + 1 = 101$ gives $n = 50$ triangles.
:::
:::

::: exercise {#exr-triangular-20 level=2 check="5050"}
Use [[#thm-triangular]] to find $1 + 2 + 3 + \cdots + 100$.
::: solution
This is the $100$th triangular number: $\dfrac{100 \times 101}{2} = 5050$.
:::
:::

::: exercise {#exr-common level=3 check="13"}
The sequences with $n$th terms $3n + 1$ and $5n - 2$ have some terms in common. Find the $n$th term of the sequence of common terms, and find how many common terms are less than $200$.
::: hint
List the first few terms of each sequence and look for numbers in both lists.
:::
::: solution
The first sequence is $4, 7, 10, 13, 16, 19, 22, 25, 28, \ldots$ and the second is $3, 8, 13, 18, 23, 28, \ldots$. The common terms begin $13, 28, \ldots$.

The first sequence goes up in $3$s and the second in $5$s, so once they share a term they share another every $\operatorname{lcm}(3, 5) = 15$: the common terms are $13, 28, 43, \ldots$, with $n$th term $15n - 2$.

$15n - 2 < 200$ when $15n < 202$, that is, $n < 13.47$, so $n = 1, 2, \ldots, 13$. There are $13$ common terms below $200$ (the last is $15 \times 13 - 2 = 193$).
:::
:::

::: exercise {#exr-tri-square level=3}
Prove that the sum of two consecutive triangular numbers is always a square number. Illustrate with $T_3 + T_4$.
::: hint
Use [[#eq-triangular]] for $T_n$ and $T_{n+1}$ and look for a common factor.
:::
::: solution
By [[#thm-triangular]],

$$
T_n + T_{n+1} = \frac{n(n + 1)}{2} + \frac{(n + 1)(n + 2)}{2} = \frac{(n + 1)\big(n + (n + 2)\big)}{2} = \frac{(n + 1)(2n + 2)}{2} = (n + 1)^2.
$$

So $T_n + T_{n+1}$ is the square of $n + 1$. For example $T_3 + T_4 = 6 + 10 = 16 = 4^2$. In pictures: a staircase of $T_n$ dots and a staircase of $T_{n+1}$ dots fit together into a square of side $n + 1$.
:::
:::

::: exercise {#exr-fib-type level=3 check="7"}
In a Fibonacci-type sequence each term is the sum of the two before it. The third term is $10$ and the fifth term is $27$. Find the second term.
::: hint
Call the first two terms $a$ and $b$, and write the next three terms in $a$ and $b$.
:::
::: solution
The terms are $a$, $b$, $a + b$, $a + 2b$, $2a + 3b$. So $a + b = 10$ and $2a + 3b = 27$. Doubling the first equation gives $2a + 2b = 20$; subtracting this from the second gives $b = 7$, and then $a = 3$.

The sequence is $3, 7, 10, 17, 27, \ldots$, and the second term is $7$.
:::
:::

In how many ways can you climb a staircase of $10$ steps, taking one or two steps at a time? Listing the ways is hopeless — there are dozens. But think about the **last** move. Either it was a single step, from step $9$, or a double step, from step $8$. So the number of ways to reach step $10$ is the number of ways to reach step $9$ plus the number of ways to reach step $8$. Writing $w_n$ for the number of ways to climb $n$ steps,

$$
w_n = w_{n-1} + w_{n-2}, \qquad w_1 = 1, \quad w_2 = 2,
$$

and a few additions give $w_3 = 3$, $w_4 = 5$, $w_5 = 8$, …, $w_{10} = 89$. This is the Fibonacci sequence, appearing — as it so often does — out of a counting problem.

A rule that gives each term from earlier ones is a **recurrence**. Olympiad problems use recurrences in two directions: to *solve* them, finding a formula for the $n$-th term, and to *set them up*, turning a counting or algebra problem into a recurrence. This chapter does both, with the central tool for linear recurrences: the characteristic equation.

## First-order recurrences

::: definition Recurrence {#def-recurrence}
A **recurrence** (or recurrence relation) of **order** $k$ gives each term $a_n$ of a sequence in terms of the $k$ terms before it, for all $n$ from some point on. Together with $k$ **initial values** it determines the whole sequence. It is **linear with constant coefficients** if it has the form $a_n = c_1 a_{n-1} + c_2 a_{n-2} + \dots + c_k a_{n-k} + d$ with constants $c_1, \dots, c_k, d$; **homogeneous** if $d = 0$.
:::

The simplest recurrences are first-order. $a_{n+1} = r a_n$ is a geometric sequence, $a_n = a_0 r^n$, and $a_{n+1} = a_n + d$ is arithmetic, $a_n = a_0 + nd$. The combination of the two is handled by one idea: find the **fixed point** and measure everything from it.

::: theorem First-order linear recurrences {#thm-first-order}
Let $a_{n+1} = r a_n + d$ with $r \ne 1$, and let $L = \dfrac{d}{1 - r}$, the number with $L = rL + d$. Then

$$
a_n = L + (a_0 - L) r^n \quad \text{for all } n \ge 0.
$$ {#eq-first-order}
:::

::: proof
Subtract $L = rL + d$ from $a_{n+1} = ra_n + d$: $a_{n+1} - L = r(a_n - L)$. So the sequence $b_n = a_n - L$ is geometric with ratio $r$, and $b_n = b_0 r^n$, which is [[#eq-first-order]].
:::

::: example The Tower of Hanoi {#ex-hanoi}
Discs of $n$ different sizes are stacked on one of three pegs, largest at the bottom. A move takes the top disc of one peg to another peg, never onto a smaller disc. Let $T_n$ be the least number of moves needed to move the whole stack to another peg. Find $T_n$.
::: solution
**Idea:** think about the largest disc. Before it can move, the other $n - 1$ discs must all be on the third peg.

To move the stack, we must first move the top $n - 1$ discs onto a spare peg (at least $T_{n-1}$ moves), then move the largest disc (at least $1$ move), then move the $n - 1$ discs back on top of it (at least $T_{n-1}$ moves). This can be done, and nothing shorter works, so

$$
T_n = 2T_{n-1} + 1, \qquad T_1 = 1.
$$

The fixed point is $L = -1$ (since $-1 = 2 \cdot (-1) + 1$), so $T_n + 1 = 2(T_{n-1} + 1)$, a geometric sequence starting at $T_1 + 1 = 2$. Therefore $T_n + 1 = 2^n$ and $T_n = 2^n - 1$. For $8$ discs: $255$ moves.
:::
:::

::: widget cobweb
g: x/2 + 1
x0: 0.25
steps: 12
x: 0, 4
y: 0, 4
caption: The recurrence $a_{n+1} = \frac12 a_n + 1$ as a cobweb: from $a_n$ go up to the line $y = \frac{x}{2} + 1$, then across to $y = x$ to read off $a_{n+1}$. The steps close in on the fixed point $L = 2$, because $a_n - 2 = (a_0 - 2)\left(\frac12\right)^n$ shrinks. A ratio $r$ with $\lvert r\rvert > 1$ would push the steps away instead.
:::

## The characteristic equation

The most important recurrences have order two: $a_{n+2} = p a_{n+1} + q a_n$. A first-order homogeneous recurrence has geometric solutions, so we try a geometric sequence here too: $a_n = x^n$ with $x \ne 0$ works exactly when $x^{n+2} = p x^{n+1} + q x^n$, that is, when

$$
x^2 = px + q.
$$ {#eq-char}

::: definition Characteristic equation {#def-char}
The **characteristic equation** of the recurrence $a_{n+2} = p a_{n+1} + q a_n$ is $x^2 = px + q$, that is, $x^2 - px - q = 0$. Its roots are the **characteristic roots**.
:::

::: theorem Solving second-order linear recurrences {#thm-char}
Let $a_{n+2} = p a_{n+1} + q a_n$ with $q \ne 0$.

1. If the characteristic equation has two different roots $r$ and $s$, then $a_n = A r^n + B s^n$ for constants $A$, $B$.
2. If it has a repeated root $r$, then $a_n = (A + Bn) r^n$ for constants $A$, $B$.

In both cases $A$ and $B$ are found from the initial values $a_0$ and $a_1$.
:::

::: proof
**The formulas satisfy the recurrence.** The recurrence is linear: if two sequences satisfy it, so does any combination $A u_n + B v_n$. In case 1, $r^n$ and $s^n$ satisfy it, because $r$ and $s$ are roots of [[#eq-char]]. In case 2, $r^n$ does, and so does $n r^n$: a repeated root means $x^2 - px - q = (x - r)^2$, so $p = 2r$ and $q = -r^2$, and

$$
p(n + 1)r^{n+1} + q n r^n = 2(n + 1)r^{n+2} - n r^{n+2} = (n + 2)r^{n+2}.
$$

**The constants can be matched.** In case 1 we need $A + B = a_0$ and $Ar + Bs = a_1$; since $r \ne s$, this has the solution $B = \frac{a_1 - r a_0}{s - r}$, $A = a_0 - B$. In case 2 we need $A = a_0$ and $(A + B)r = a_1$, solvable because $r \ne 0$ (as $q = -r^2 \ne 0$).

**The formula is the sequence.** The formula and the sequence satisfy the same recurrence and have the same first two terms, so by strong induction they agree for every $n$: if they agree at $n$ and $n + 1$, the recurrence gives the same value at $n + 2$.
:::

The recipe is always the same: write the characteristic equation, find its roots, write the general form, and fit $A$ and $B$ to the first two terms. Then check one more term. The check matters: an arithmetic slip in fitting the constants produces a formula that looks perfectly reasonable but is wrong from the start, and computing $a_2$ both ways catches it in a few seconds.

::: example Two different roots {#ex-two-roots}
Solve $a_{n+2} = 5a_{n+1} - 6a_n$ with $a_0 = 1$, $a_1 = 4$.
::: solution
**Idea:** characteristic equation, general form, fit the constants.

The characteristic equation is $x^2 = 5x - 6$, that is, $(x - 2)(x - 3) = 0$, with roots $2$ and $3$. So $a_n = A \cdot 2^n + B \cdot 3^n$, and

$$
A + B = 1, \qquad 2A + 3B = 4.
$$

Then $B = 4 - 2 = 2$ and $A = -1$: $a_n = 2 \cdot 3^n - 2^n$. **Check:** the recurrence gives $a_2 = 5 \cdot 4 - 6 \cdot 1 = 14$, and the formula gives $18 - 4 = 14$.
:::
:::

::: example A repeated root {#ex-repeated}
Solve $a_{n+2} = 4a_{n+1} - 4a_n$ with $a_0 = 1$, $a_1 = 4$.
::: solution
The characteristic equation $x^2 - 4x + 4 = (x - 2)^2 = 0$ has the repeated root $2$, so $a_n = (A + Bn)2^n$. From $a_0 = A = 1$ and $a_1 = 2(A + B) = 4$, $B = 1$: $a_n = (n + 1)2^n$. **Check:** $a_2 = 16 - 4 = 12 = 3 \cdot 4$.
:::
:::

::: example Fibonacci numbers {#ex-binet}
The Fibonacci numbers are $F_0 = 0$, $F_1 = 1$, $F_{n+2} = F_{n+1} + F_n$. Find a formula for $F_n$.
::: solution
The characteristic equation $x^2 = x + 1$ has roots $\varphi = \frac{1 + \sqrt5}{2}$ and $\psi = \frac{1 - \sqrt5}{2}$, so $F_n = A\varphi^n + B\psi^n$. From $F_0 = 0$: $B = -A$. From $F_1 = 1$: $A(\varphi - \psi) = A\sqrt5 = 1$. So

$$
F_n = \frac{\varphi^n - \psi^n}{\sqrt5} = \frac{1}{\sqrt5}\left[\left(\frac{1 + \sqrt5}{2}\right)^n - \left(\frac{1 - \sqrt5}{2}\right)^n\right].
$$ {#eq-binet}

This is **Binet's formula**. All those square roots cancel to give whole numbers! Since $\lvert\psi\rvert < 1$, the term $\frac{\psi^n}{\sqrt5}$ is tiny for large $n$, so $F_n$ is the whole number nearest to $\frac{\varphi^n}{\sqrt5}$, and the ratio $\frac{F_{n+1}}{F_n}$ tends to the golden ratio $\varphi \approx 1.618$.
:::
:::

::: widget sequence
a: (phi^(n+1) - (-1/phi)^(n+1))/(phi^n - (-1/phi)^n)
N: 15
start: 1
limit: phi
caption: The ratios $\frac{F_{n+1}}{F_n} = 1, 2, 1.5, 1.67, 1.6, \dots$ of consecutive Fibonacci numbers, computed from Binet's formula (note $\psi = -\frac1\varphi$). They jump above and below the golden ratio $\varphi$ and close in on it quickly, because the error is controlled by $\left(\frac{\psi}{\varphi}\right)^n$.
:::

::: warning Fit the constants to the right indices
If the sequence starts at $a_1$ instead of $a_0$, the equations for $A$ and $B$ change: $a_1 = Ar + Bs$ and $a_2 = Ar^2 + Bs^2$. Many wrong answers come from using $A + B = a_1$ by habit. And a repeated root needs the form $(A + Bn)r^n$: the form $Ar^n + Br^n = (A + B)r^n$ has only one free constant and cannot match two initial values in general.
:::

::: remark Higher orders and complex roots
The same method works for linear recurrences of any order: $a_{n+3} = pa_{n+2} + qa_{n+1} + ra_n$ has characteristic equation $x^3 = px^2 + qx + r$, and with three different roots $a_n = Ar^n + Bs^n + Ct^n$, three constants fitted to three initial values. A root repeated $m$ times contributes $(A_0 + A_1 n + \dots + A_{m-1}n^{m-1})r^n$. When the characteristic roots are not real, the formula still holds with complex numbers: for real sequences the non-real roots come in conjugate pairs, and their contributions combine into real terms like $\rho^n \cos(n\theta)$, which explains sequences that oscillate or repeat.
:::

::: quiz
What is the general solution of $a_{n+2} = a_{n+1} + 2a_n$?
- [x] $A \cdot 2^n + B(-1)^n$
- [ ] $A \cdot 2^n + B$
- [ ] $(A + Bn)2^n$
- [ ] $A(-2)^n + B$
::: solution
The characteristic equation $x^2 = x + 2$, that is, $(x - 2)(x + 1) = 0$, has roots $2$ and $-1$, so $a_n = A \cdot 2^n + B(-1)^n$.
:::
:::

## Setting up recurrences for counting

The staircase at the start of the chapter shows the method: to count objects of size $n$, sort them by what happens at the end (or at the start), and count each kind using objects of smaller size.

::: example Strings without two As in a row {#ex-strings}
How many strings of $5$ letters, each A, B or C, have no two As next to each other?
::: solution
**Idea:** classify the strings by their last letter.

Let $s_n$ be the number of good strings of length $n$. A good string of length $n$ either

- ends in B or C: the first $n - 1$ letters form any good string, so $2s_{n-1}$ strings; or
- ends in A: then letter $n - 1$ is B or C (or there is no such letter), and the first $n - 2$ letters form any good string, so $2s_{n-2}$ strings.

So $s_n = 2s_{n-1} + 2s_{n-2}$. Directly, $s_1 = 3$ and $s_2 = 9 - 1 = 8$ (all pairs except AA). Then

$$
s_3 = 2 \cdot 8 + 2 \cdot 3 = 22, \qquad s_4 = 2 \cdot 22 + 2 \cdot 8 = 60, \qquad s_5 = 2 \cdot 60 + 2 \cdot 22 = 164.
$$

There are $164$ such strings, out of $3^5 = 243$.
:::
:::

::: example Tiling a strip {#ex-tiling}
In how many ways can a $2 \times 10$ strip be tiled with $1 \times 2$ dominoes (each placed upright or lying down)?
::: solution
**Idea:** look at the left end of the strip.

Let $t_n$ be the number of tilings of a $2 \times n$ strip. At the left end, either one upright domino covers the first column, leaving a $2 \times (n - 1)$ strip; or a lying domino covers the top of the first two columns, and then the bottom of those two columns can only be covered by another lying domino, leaving a $2 \times (n - 2)$ strip. So $t_n = t_{n-1} + t_{n-2}$, with $t_1 = 1$, $t_2 = 2$. This is the staircase recurrence again, so $t_{10} = 89$.
:::
:::

::: intuition Why "look at the end" works
A counting recurrence is a way of splitting a big set into smaller pieces that we have already counted. Two things must be checked, and a good solution says so: every object lands in exactly **one** piece (the cases do not overlap and miss nothing), and each piece really is in one-to-one correspondence with a smaller set of the same kind. In [[#ex-strings]], "ends in A" and "ends in B or C" do not overlap, and removing the last letter (or the last two) is a correspondence because it can be undone. If a piece is *not* of the same kind — for example, if strings ending in A needed a condition on the letter before — introduce a second sequence for it and write a system of recurrences.
:::

::: quiz
Let $c_n$ be the number of ways to write $n$ as an ordered sum of $1$s, $2$s and $3$s (so $c_3 = 4$: $3$, $1 + 2$, $2 + 1$, $1 + 1 + 1$). Which recurrence holds?
- [ ] $c_n = c_{n-1} + c_{n-2}$
- [x] $c_n = c_{n-1} + c_{n-2} + c_{n-3}$
- [ ] $c_n = 3c_{n-1}$
- [ ] $c_n = c_{n-1} + 2c_{n-2}$
::: solution
Classify the sums by their last part, which is $1$, $2$ or $3$; removing it leaves an ordered sum for $n - 1$, $n - 2$ or $n - 3$. So $c_n = c_{n-1} + c_{n-2} + c_{n-3}$ — a recurrence of order three. With $c_0 = 1$, $c_1 = 1$, $c_2 = 2$ it gives $c_3 = 4$, as listed.
:::
:::

::: application Recurrences in computing and finance
Recurrences describe how a quantity changes step by step, so they are everywhere a process runs in steps. A loan with interest rate $i$ per month and repayment $R$ follows $b_{n+1} = (1 + i)b_n - R$, a first-order recurrence solved by [[#thm-first-order]]; it gives the formula banks use for mortgage repayments. The running time of many computer algorithms obeys a recurrence — the Tower of Hanoi recurrence $T_n = 2T_{n-1} + 1$ is a model of a program that solves a problem by solving two copies of a smaller one — and analysing it shows how fast the time grows with the size of the input.
:::

## Non-linear recurrences

Non-linear recurrences have no general method, but two ideas solve many olympiad examples: a **substitution** that makes the recurrence linear, and **periodicity**. Both start the same way: compute the first few terms by hand, exactly (as fractions, not decimals), and look at them. Terms like $1, \frac12, \frac13, \frac14$ suggest reciprocals; products that double suggest logarithms; a term that returns to an earlier value suggests a period. The guess is then proved by induction, or by a substitution that explains it.

::: example Linearising by reciprocals {#ex-reciprocal}
Let $a_1 = 1$ and $a_{n+1} = \dfrac{a_n}{1 + a_n}$. Find $a_n$.
::: solution
**Idea:** the fraction becomes simple after taking reciprocals.

All terms are positive, and $\frac{1}{a_{n+1}} = \frac{1 + a_n}{a_n} = \frac{1}{a_n} + 1$. So $b_n = \frac1{a_n}$ is arithmetic with $b_1 = 1$ and difference $1$: $b_n = n$, and $a_n = \frac1n$.
:::
:::

::: example A sequence that repeats {#ex-periodic}
Let $a_1 = 1$, $a_2 = 2$ and $a_{n+1} = \dfrac{1 + a_n}{a_{n-1}}$ for $n \ge 2$. Find $a_{2026}$.
::: solution
**Idea:** compute a few terms and look for a pattern; then prove it in general.

$a_3 = \frac{1 + 2}{1} = 3$, $a_4 = \frac{1 + 3}{2} = 2$, $a_5 = \frac{1 + 2}{3} = 1$, $a_6 = \frac{1 + 1}{2} = 1$, $a_7 = \frac{1 + 1}{1} = 2$. Since $a_6 = a_1$ and $a_7 = a_2$, and each term depends only on the two before it, the sequence repeats with period $5$.

In fact this happens for **any** positive starting values $a_1 = x$, $a_2 = y$:

$$
a_3 = \frac{1 + y}{x}, \quad a_4 = \frac{1 + x + y}{xy}, \quad a_5 = \frac{1 + x}{y}, \quad a_6 = x, \quad a_7 = y.
$$

Since $2026 = 5 \cdot 405 + 1$, $a_{2026} = a_1 = 1$.
:::
:::

::: history
Leonardo of Pisa, known as Fibonacci, included the rabbit problem whose answer is $1, 1, 2, 3, 5, 8, \dots$ in his *Liber Abaci* of 1202, a book that also brought Hindu–Arabic numerals to Europe. The formula [[#eq-binet]] is named after Jacques Binet, who published it in 1843, but Abraham de Moivre had found it more than a century earlier. In the 1870s Édouard Lucas studied Fibonacci-like sequences in depth (the sequence $2, 1, 3, 4, 7, 11, \dots$ bears his name), and in 1883 he invented the Tower of Hanoi puzzle.
:::

## Where this leads

The power sums of the roots of a polynomial satisfy a linear recurrence whose characteristic equation is that polynomial — this is how [[olympiad-algebra-2/polynomials-and-roots]] computed $\alpha^5 + \beta^5$. When the characteristic roots are not real, they are complex numbers, and [[olympiad-algebra-2/complex-numbers-and-roots-of-unity]] explains why the sequence then oscillates (or repeats). Counting with recurrences continues in [[olympiad-combinatorics-2/generating-functions]], where a whole sequence is packed into one power series. The school background on sequences is in [[sequences-and-proof/geometric-sequences]] and [[sequences-and-proof/proof-by-induction]].

::: summary
- A recurrence of order $k$ with $k$ initial values determines a sequence; prove formulas for it by (strong) induction.
- First order: $a_{n+1} = ra_n + d$ with $r \ne 1$ has $a_n = L + (a_0 - L)r^n$, where $L = \frac{d}{1 - r}$ is the fixed point ([[#thm-first-order]]).
- Second order: $a_{n+2} = pa_{n+1} + qa_n$ has characteristic equation $x^2 = px + q$. Distinct roots: $a_n = Ar^n + Bs^n$; repeated root: $a_n = (A + Bn)r^n$ ([[#thm-char]]). Fit $A$, $B$ to the first two terms and check a third.
- Fibonacci: $F_n = \frac{\varphi^n - \psi^n}{\sqrt5}$ (Binet), and $\frac{F_{n+1}}{F_n} \to \varphi$.
- To count with a recurrence, classify the objects by what happens at one end.
- For non-linear recurrences, try a substitution (reciprocals, logarithms) or compute terms and look for a period.
:::

## Exercises

::: exercise First order {level=1 check="485"}
Let $a_0 = 1$ and $a_{n+1} = 3a_n + 2$. Find $a_5$.
::: solution
**Idea:** the fixed point is $L = -1$ (since $-1 = 3(-1) + 2$), so $a_n + 1 = 3(a_{n-1} + 1)$ and $a_n + 1 = 2 \cdot 3^n$. Then $a_5 = 2 \cdot 243 - 1 = 485$. Check by iterating: $1, 5, 17, 53, 161, 485$.
:::
:::

::: exercise Characteristic roots {level=1 check="97"}
Solve $a_{n+2} = a_{n+1} + 6a_n$ with $a_0 = 2$, $a_1 = 1$, and find $a_4$.
::: solution
The characteristic equation $x^2 = x + 6$ has roots $3$ and $-2$, so $a_n = A \cdot 3^n + B(-2)^n$. From $A + B = 2$ and $3A - 2B = 1$: $5A = 5$, $A = 1$, $B = 1$. So $a_n = 3^n + (-2)^n$ and $a_4 = 81 + 16 = 97$. Check with the recurrence: $a_2 = 13$, $a_3 = 19$, $a_4 = 19 + 6 \cdot 13 = 97$.
:::
:::

::: exercise Two-coloured dominoes {level=2 check="171"}
A $1 \times 8$ strip is tiled with $1 \times 1$ squares (all white) and $1 \times 2$ dominoes, each of which may be red or blue. How many tilings are there?
::: solution
**Idea:** look at the last tile. Let $t_n$ count the tilings of a $1 \times n$ strip. The last tile is a square (then $t_{n-1}$ ways for the rest) or a domino in one of $2$ colours (then $2t_{n-2}$ ways). So $t_n = t_{n-1} + 2t_{n-2}$, with $t_0 = 1$ (the empty tiling) and $t_1 = 1$:

$$
t_2 = 3, \; t_3 = 5, \; t_4 = 11, \; t_5 = 21, \; t_6 = 43, \; t_7 = 85, \; t_8 = 171.
$$

The characteristic roots are $2$ and $-1$, and fitting constants gives $t_n = \frac{2^{n+1} + (-1)^n}{3}$; for $n = 8$, $\frac{512 + 1}{3} = 171$.
:::
:::

::: exercise A repeated root {level=2 check="405"}
Solve $a_{n+2} = 6a_{n+1} - 9a_n$ with $a_0 = 1$, $a_1 = 6$, and find $a_4$.
::: solution
$x^2 - 6x + 9 = (x - 3)^2$, so $a_n = (A + Bn)3^n$. $A = 1$ and $3(1 + B) = 6$ give $B = 1$: $a_n = (n + 1)3^n$, and $a_4 = 5 \cdot 81 = 405$. Check: $a_2 = 36 - 9 = 27 = 3 \cdot 9$, $a_3 = 162 - 54 = 108 = 4 \cdot 27$, $a_4 = 648 - 243 = 405$.
:::
:::

::: exercise No two ones {level=2 check="144"}
How many strings of $10$ digits, each $0$ or $1$, contain no two $1$s next to each other?
::: solution
**Idea:** classify by the last digit. Let $b_n$ be the number of good strings of length $n$. A good string ends in $0$ (any good string of length $n - 1$ before it) or in $01$ (any good string of length $n - 2$ before it, for $n \ge 2$). So $b_n = b_{n-1} + b_{n-2}$ with $b_1 = 2$, $b_2 = 3$: the values are $2, 3, 5, 8, 13, 21, 34, 55, 89, 144$. So $b_{10} = 144 = F_{12}$.
:::
:::

::: exercise A period of six {level=3 check="7"}
Let $a_1 = 3$, $a_2 = 5$ and $a_{n+1} = a_n - a_{n-1}$. Find $a_1 + a_2 + \dots + a_{100}$.
::: hint
Compute terms until they repeat. Why must they repeat?
:::
::: solution
**Idea:** the sequence is periodic, and a whole period sums to $0$.

The terms are $3, 5, 2, -3, -5, -2, 3, 5, \dots$: since $a_7 = a_1$ and $a_8 = a_2$, the sequence has period $6$. In general $a_{n+3} = a_{n+2} - a_{n+1} = (a_{n+1} - a_n) - a_{n+1} = -a_n$, so $a_{n+6} = a_n$, and any six consecutive terms sum to $a_1 + a_2 + a_3 - a_1 - a_2 - a_3 = 0$. (The characteristic equation $x^2 = x - 1$ has roots that are sixth roots of unity — see [[olympiad-algebra-2/complex-numbers-and-roots-of-unity]].)

Since $100 = 6 \cdot 16 + 4$, the sum is $a_1 + a_2 + a_3 + a_4 = 3 + 5 + 2 - 3 = 7$.
:::
:::

::: exercise Cassini's identity {level=3}
Prove that $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$ for all $n \ge 1$, where $F_n$ are the Fibonacci numbers ($F_0 = 0$, $F_1 = 1$).
::: hint
Induction: express $F_{n+2}F_n - F_{n+1}^2$ in terms of $F_{n+1}F_{n-1} - F_n^2$.
:::
::: solution
**Idea:** induction, using the recurrence to rewrite the larger terms.

For $n = 1$: $F_2F_0 - F_1^2 = 0 - 1 = -1$. Suppose $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$. Then, using $F_{n+2} = F_{n+1} + F_n$ and $F_{n+1} = F_n + F_{n-1}$,

$$
\begin{aligned}
F_{n+2}F_n - F_{n+1}^2 &= (F_{n+1} + F_n)F_n - F_{n+1}^2 = F_n^2 + F_{n+1}(F_n - F_{n+1}) \\
&= F_n^2 - F_{n+1}F_{n-1} = -(-1)^n = (-1)^{n+1}.
\end{aligned}
$$

This is the statement for $n + 1$, which completes the induction.
:::
:::

::: exercise Linearising {level=3 check="1/46"}
Let $a_1 = 1$ and $a_{n+1} = \dfrac{a_n}{1 + n a_n}$ for $n \ge 1$. Find $a_{10}$.
::: solution
**Idea:** reciprocals turn the recurrence into a sum. With $b_n = \frac{1}{a_n}$: $b_{n+1} = \frac{1 + na_n}{a_n} = b_n + n$. So $b_n = b_1 + (1 + 2 + \dots + (n - 1)) = 1 + \frac{n(n - 1)}{2}$. Then $b_{10} = 1 + 45 = 46$ and $a_{10} = \frac{1}{46}$.
:::
:::

::: exercise Almost an integer {level=3}
Let $u_n = (2 + \sqrt3)^n + (2 - \sqrt3)^n$. Prove that every $u_n$ is an integer, and deduce that the integer part of $(2 + \sqrt3)^n$ is $u_n - 1$ for $n \ge 1$.
::: hint
$2 \pm \sqrt3$ are the roots of $x^2 = 4x - 1$.
:::
::: solution
**Idea:** read $u_n$ as the solution of a linear recurrence with integer coefficients.

$2 + \sqrt3$ and $2 - \sqrt3$ have sum $4$ and product $1$, so they are the roots of $x^2 - 4x + 1 = 0$, that is, $x^2 = 4x - 1$. By [[#thm-char]] (with $A = B = 1$), $u_n$ satisfies $u_{n+2} = 4u_{n+1} - u_n$. Since $u_0 = 2$ and $u_1 = 4$ are integers, induction shows every $u_n$ is an integer: $2, 4, 14, 52, 194, \dots$

For $n \ge 1$, $0 < 2 - \sqrt3 < 1$, so $0 < (2 - \sqrt3)^n < 1$. Hence $(2 + \sqrt3)^n = u_n - (2 - \sqrt3)^n$ lies strictly between $u_n - 1$ and $u_n$, and its integer part is $u_n - 1$. For example $(2 + \sqrt3)^2 = 7 + 4\sqrt3 \approx 13.93$, and $u_2 - 1 = 13$.
:::
:::

A staircase has $10$ steps. You climb it taking $1$ or $2$ steps at a time. In how many different ways can you reach the top?

Listing the ways is hopeless, but thinking about the **last move** is not. Every way of reaching step $10$ ends either with a single step from step $9$ or with a double step from step $8$. So if $a_n$ is the number of ways to reach step $n$, then
$$
a_{10} = a_9 + a_8,
$$
and the same reasoning works for every $n \ge 3$. Starting from $a_1 = 1$ and $a_2 = 2$, the numbers run $1, 2, 3, 5, 8, 13, 21, 34, 55, 89$: there are $89$ ways.

This is a **recurrence**: a count expressed through smaller counts of the same kind. This chapter shows how to find recurrences, and then how to *solve* them with a remarkable tool — the **generating function**, which packs a whole sequence into a single algebraic expression. Along the way we meet the two most famous sequences in combinatorics, the Fibonacci and the Catalan numbers.

## Recurrences from counting problems

::: definition Recurrence relation {#def-recurrence}
A **recurrence relation** for a sequence $a_0, a_1, a_2, \dots$ is a rule that gives each term $a_n$ (for $n$ large enough) in terms of earlier terms. Together with enough **initial values**, it determines the whole sequence.
:::

The **Fibonacci numbers** are defined by $F_0 = 0$, $F_1 = 1$ and $F_n = F_{n-1} + F_{n-2}$ for $n \ge 2$:
$$
0,\ 1,\ 1,\ 2,\ 3,\ 5,\ 8,\ 13,\ 21,\ 34,\ 55,\ 89,\ 144,\ \dots
$$
The staircase numbers are $a_n = F_{n+1}$: they satisfy the same recurrence, and the first two values agree ($a_1 = 1 = F_2$, $a_2 = 2 = F_3$).

The method for finding a recurrence is always the same: **split the objects of size $n$ according to how they end (or begin)**, and recognise each part as a set of smaller objects of the same kind.

::: example Strings without neighbouring ones {#ex-strings}
How many strings of $0$s and $1$s of length $10$ have no two $1$s next to each other?
::: solution
**Idea:** split by the last digit.

Let $b_n$ be the number of good strings of length $n$. A good string of length $n \ge 3$ ends in $0$ or in $1$.
- If it ends in $0$, removing the $0$ leaves any good string of length $n - 1$: $b_{n-1}$ strings.
- If it ends in $1$, the digit before must be $0$, so it ends in $01$; removing these leaves any good string of length $n - 2$: $b_{n-2}$ strings.

So $b_n = b_{n-1} + b_{n-2}$. Directly, $b_1 = 2$ (the strings $0$, $1$) and $b_2 = 3$ ($00$, $01$, $10$). These are $F_3$ and $F_4$, so $b_n = F_{n+2}$ and $b_{10} = F_{12} = 144$.
:::
:::

::: example Tiling a strip {#ex-tiling}
In how many ways can a $2 \times 8$ rectangle be tiled with $1 \times 2$ dominoes?
::: solution
**Idea:** look at the left-hand end.

Let $t_n$ be the number of tilings of a $2 \times n$ strip. At the left-hand end there is either one vertical domino, leaving a $2 \times (n-1)$ strip, or two horizontal dominoes stacked on top of each other, leaving a $2 \times (n-2)$ strip. (If one horizontal domino lies along the top at the left end, the square below it can only be covered by another horizontal domino.) So $t_n = t_{n-1} + t_{n-2}$, with $t_1 = 1$ and $t_2 = 2$. Again $t_n = F_{n+1}$, and $t_8 = F_9 = 34$.
:::
:::

::: warning Overlapping or missing cases
A recurrence is only correct if the cases you split into **cover everything and do not overlap**. In [[#ex-tiling]], "one horizontal domino at the top-left" is not a separate case — it forces a second one below. Before trusting a recurrence, check it against a direct count for a small $n$: list the $2 \times 3$ tilings ($3$ of them) and compare with $t_3 = t_2 + t_1 = 3$.
:::

::: quiz
You climb a staircase taking $1$, $2$ or $3$ steps at a time. If $c_n$ is the number of ways to reach step $n$, which recurrence holds for $n \ge 4$?
- [ ] $c_n = c_{n-1} + c_{n-2}$
- [x] $c_n = c_{n-1} + c_{n-2} + c_{n-3}$
- [ ] $c_n = 3c_{n-1}$
- [ ] $c_n = c_{n-1} + 2c_{n-2}$
::: solution
The last move is $1$, $2$ or $3$ steps, from step $n - 1$, $n - 2$ or $n - 3$. These cases do not overlap and cover every way, so $c_n = c_{n-1} + c_{n-2} + c_{n-3}$.
:::
:::

## Generating functions

A recurrence lets us compute terms one at a time. To get a **formula** for $a_n$, we use a device invented in the eighteenth century: treat the sequence as the coefficients of a power series.

::: definition Generating function {#def-gf}
The **(ordinary) generating function** of a sequence $a_0, a_1, a_2, \dots$ is
$$
A(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \dots = \sum_{n \ge 0} a_n x^n.
$$
We write $[x^n]\,A(x)$ for the coefficient $a_n$.
:::

For counting we treat $A(x)$ as a **formal power series**: a way of storing the sequence, which we add and multiply like polynomials, without worrying about whether it converges for a particular value of $x$. The most important one is the geometric series.

::: theorem The geometric series {#thm-geometric}
As formal power series,
$$
\frac{1}{1 - cx} = 1 + cx + c^2x^2 + c^3x^3 + \dots = \sum_{n \ge 0} c^n x^n.
$$ {#eq-geometric}
:::

::: proof
"$\frac{1}{1-cx}$" means the series which gives $1$ when multiplied by $1 - cx$. Multiply:
$$
(1 - cx)(1 + cx + c^2x^2 + \dots) = (1 + cx + c^2x^2 + \dots) - (cx + c^2x^2 + c^3x^3 + \dots) = 1,
$$
since every power $x^n$ with $n \ge 1$ appears once with a plus sign and once with a minus sign.
:::

The second key fact explains why generating functions count: **multiplying generating functions combines independent choices**. If there are $a_k$ ways to make a total of $k$ in one way and $b_m$ ways to make $m$ in another, then
$$
[x^n]\,A(x)B(x) = a_0b_n + a_1b_{n-1} + \dots + a_nb_0,
$$
which is exactly the number of ways to make a total of $n$ from the two together.

::: example Paying with coins {#ex-coins}
In how many ways can you pay $n$ pence using any number of $1$p and $2$p coins? (Only the number of each coin matters.)
::: solution
**Idea:** one factor for each kind of coin.

The ways to use $1$p coins are: none, one, two, …, worth $0, 1, 2, \dots$ pence — one way for each total, giving $1 + x + x^2 + \dots = \frac{1}{1-x}$. The $2$p coins give totals $0, 2, 4, \dots$: $1 + x^2 + x^4 + \dots = \frac{1}{1-x^2}$. Combining the choices multiplies the series, so the answer is
$$
[x^n]\;\frac{1}{(1-x)(1-x^2)}.
$$
Here we can read off the coefficient directly: we may use $0, 1, \dots, \lfloor n/2\rfloor$ two-pence coins and make up the rest with $1$p coins, so there are $\lfloor n/2\rfloor + 1$ ways. For $n = 10$ that is $6$ ways. The power of the method shows when more coins are added — see the exercises.
:::
:::

### Solving a recurrence

To solve a recurrence with a generating function: multiply the recurrence by $x^n$, add over all $n$, and solve the resulting equation for $A(x)$; then expand $A(x)$ with [[#eq-geometric]].

::: theorem Binet's formula {#thm-binet}
The Fibonacci numbers have generating function
$$
F(x) = \sum_{n \ge 0} F_n x^n = \frac{x}{1 - x - x^2},
$$
and for every $n \ge 0$
$$
F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}, \qquad \varphi = \frac{1 + \sqrt{5}}{2}, \quad \psi = \frac{1 - \sqrt{5}}{2}.
$$ {#eq-binet}
:::

::: proof
Compare $F(x)$, $xF(x)$ and $x^2F(x)$:
$$
F(x) - xF(x) - x^2F(x) = F_0 + (F_1 - F_0)x + \sum_{n \ge 2}(F_n - F_{n-1} - F_{n-2})x^n = 0 + x + 0 = x.
$$
So $(1 - x - x^2)F(x) = x$, which gives the generating function.

The numbers $\varphi$ and $\psi$ are the roots of $t^2 = t + 1$, so $\varphi + \psi = 1$ and $\varphi\psi = -1$; hence $1 - x - x^2 = (1 - \varphi x)(1 - \psi x)$. Now split into partial fractions:
$$
\frac{1}{1 - \varphi x} - \frac{1}{1 - \psi x} = \frac{(1 - \psi x) - (1 - \varphi x)}{(1 - \varphi x)(1 - \psi x)} = \frac{(\varphi - \psi)x}{1 - x - x^2},
$$
and $\varphi - \psi = \sqrt{5}$. Therefore
$$
F(x) = \frac{1}{\sqrt{5}}\left(\frac{1}{1 - \varphi x} - \frac{1}{1 - \psi x}\right) = \sum_{n \ge 0}\frac{\varphi^n - \psi^n}{\sqrt{5}}\,x^n,
$$
by [[#thm-geometric]]. Comparing coefficients of $x^n$ gives [[#eq-binet]].
:::

Since $\lvert\psi\rvert \approx 0.618 < 1$, the term $\psi^n/\sqrt5$ is tiny: $F_n$ is the whole number nearest to $\varphi^n/\sqrt5$, and the ratio $F_{n+1}/F_n$ tends to the **golden ratio** $\varphi \approx 1.618$.

::: widget sequence
a: (phi^(n+1) - (-1/phi)^(n+1))/(phi^n - (-1/phi)^n)
N: 15
mode: terms
limit: phi
epsilon: 0.01
caption: The ratios $F_{n+1}/F_n$ of neighbouring Fibonacci numbers: $1, 2, 1.5, 1.67, 1.6, \dots$. They jump above and below the golden ratio $\varphi \approx 1.618$ and close in on it fast — the error shrinks by a factor of about $\varphi^2 \approx 2.6$ at each step. Move the $\varepsilon$ slider and see from which $N$ all the ratios stay in the band.
:::

::: example A recurrence with a constant {#ex-hanoi}
Solve $h_0 = 0$, $h_n = 2h_{n-1} + 1$ for $n \ge 1$. (This counts the moves needed to solve the Tower of Hanoi puzzle with $n$ discs.)
::: solution
**Idea:** the same method, with one more geometric series.

Let $H(x) = \sum h_n x^n$. Then
$$
H(x) - 2xH(x) = h_0 + \sum_{n \ge 1}(h_n - 2h_{n-1})x^n = x + x^2 + x^3 + \dots = \frac{x}{1-x}.
$$
So $H(x) = \dfrac{x}{(1-x)(1-2x)}$. Partial fractions give $\dfrac{x}{(1-x)(1-2x)} = \dfrac{1}{1-2x} - \dfrac{1}{1-x}$ (check: the right side is $\frac{(1-x)-(1-2x)}{(1-x)(1-2x)}$). Reading off coefficients, $h_n = 2^n - 1$: $0, 1, 3, 7, 15, \dots$, which agrees with the recurrence.
:::
:::

::: remark The characteristic equation
Binet's formula has the shape $F_n = A\varphi^n + B\psi^n$, where $\varphi$ and $\psi$ are the roots of $t^2 = t + 1$, the equation you get by trying $F_n = t^n$ in the recurrence. This is true for every recurrence $a_n = pa_{n-1} + qa_{n-2}$ whose equation $t^2 = pt + q$ has two different roots, and gives a shortcut that skips the partial fractions; see [[olympiad-algebra-2/recurrences]]. The generating function method explains *why* it works, and also handles recurrences with extra terms such as $+1$.
:::

::: quiz
Which number is $[x^7]\,(x + x^2 + x^3 + x^4 + x^5 + x^6)^2$?
- [ ] $5$
- [x] $6$
- [ ] $7$
- [ ] $36$
::: solution
It is the number of ways two dice can show a total of $7$: $(1,6), (2,5), \dots, (6,1)$, six ways. Each die contributes one factor $x + x^2 + \dots + x^6$.
:::
:::

Generating functions are at their best when a count has several independent parts with different rules, because each rule becomes one factor, and the algebra can then simplify in a way no one would guess from the problem.

::: example A fruit basket {#ex-fruit}
A basket is filled with exactly $n$ pieces of fruit. It may contain any number of apples, an **even** number of bananas, and **at most one** pear. Fruits of the same kind are identical. Show that there are exactly $n + 1$ different baskets.
::: solution
**Idea:** one factor per fruit, then simplify.

The apples contribute $1 + x + x^2 + \dots = \frac{1}{1-x}$, the bananas $1 + x^2 + x^4 + \dots = \frac{1}{1-x^2}$, and the pear $1 + x$. The number of baskets is the coefficient of $x^n$ in
$$
\frac{1}{1-x}\cdot\frac{1}{1-x^2}\cdot(1+x) = \frac{1}{1-x}\cdot\frac{1}{(1-x)(1+x)}\cdot(1+x) = \frac{1}{(1-x)^2}.
$$
Now $\frac{1}{(1-x)^2} = (1 + x + x^2 + \dots)(1 + x + x^2 + \dots)$, and the coefficient of $x^n$ in this product counts the pairs $(a, b)$ of non-negative integers with $a + b = n$; there are $n + 1$ of them. So there are $n + 1$ baskets.

Check $n = 2$: two apples; two bananas; one apple and one pear — three baskets, and $2 + 1 = 3$.
:::
:::

## The Catalan numbers

::: definition Catalan numbers {#def-catalan}
A **balanced bracket sequence** with $n$ pairs is a string of $n$ opening and $n$ closing brackets in which, reading from the left, there are never more closing than opening brackets so far. The **Catalan number** $C_n$ is the number of balanced sequences with $n$ pairs, with $C_0 = 1$.
:::

For $n = 3$ the balanced sequences are
$$
()()(),\quad ()(()),\quad (())(),\quad (()()),\quad ((())),
$$
so $C_3 = 5$. The sequence begins $1, 1, 2, 5, 14, 42, 132, 429, 1430, \dots$

A balanced sequence can be drawn as a **mountain range**: an up-step for each "(" and a down-step for each ")". The condition says the path never goes below its starting level, and it ends at that level. This bijection lets us count with paths.

::: theorem The Catalan formula {#thm-catalan}
For every $n \ge 0$,
$$
C_n = \binom{2n}{n} - \binom{2n}{n+1} = \frac{1}{n+1}\binom{2n}{n}.
$$ {#eq-catalan}
:::

::: proof
**Idea:** count all paths, then subtract the bad ones with a reflection.

Paths of $2n$ steps, $n$ up and $n$ down, correspond to choosing which $n$ of the $2n$ steps go up: there are $\binom{2n}{n}$. A path is **bad** if it goes below the start, that is, it reaches level $-1$ somewhere. For a bad path, take the *first* step at which it reaches level $-1$ and reflect everything after that step (swap ups and downs). The original path went from level $-1$ back up to $0$; the reflected part goes from $-1$ down to $-2$. So we get a path of $2n$ steps from level $0$ to level $-2$, which has $n - 1$ up-steps and $n + 1$ down-steps.

This is a bijection. Every path from $0$ to $-2$ must pass through level $-1$, and reflecting it after its first visit there recovers a bad path from $0$ to $0$; the two reflections undo each other. Paths to $-2$ are counted by choosing the $n + 1$ down-steps: $\binom{2n}{n+1}$. Hence
$$
C_n = \binom{2n}{n} - \binom{2n}{n+1} = \binom{2n}{n}\left(1 - \frac{n}{n+1}\right) = \frac{1}{n+1}\binom{2n}{n},
$$
using $\binom{2n}{n+1} = \binom{2n}{n}\cdot\frac{n}{n+1}$.
:::

The Catalan numbers also satisfy a recurrence, found by splitting at the **first return** to ground level. A non-empty balanced sequence can be written uniquely as $(\,X\,)\,Y$, where the bracket opened first is closed at the shown position, and $X$ and $Y$ are balanced. If the whole has $n + 1$ pairs and $X$ has $k$, then $Y$ has $n - k$, so
$$
C_{n+1} = C_0C_n + C_1C_{n-1} + \dots + C_nC_0.
$$ {#eq-catalan-rec}
For example $C_4 = C_0C_3 + C_1C_2 + C_2C_1 + C_3C_0 = 5 + 2 + 2 + 5 = 14$, and [[#eq-catalan]] agrees: $\frac{1}{5}\binom{8}{4} = \frac{70}{5} = 14$.

::: remark A family of Catalan objects
Many sets turn out to have $C_n$ elements, and the proof is always a bijection with brackets or a check of the recurrence [[#eq-catalan-rec]] with $C_0 = 1$. Examples: the ways to put brackets into a product $a_0a_1\cdots a_n$ of $n + 1$ factors so that it is worked out two factors at a time ($(ab)c$ and $a(bc)$ for $n = 2$); the paths from $(0, 0)$ to $(n, n)$ on a grid that move right or up and never go above the diagonal; and the triangulations of a polygon with $n + 2$ vertices ([[#ex-triangulate]]). When a count starts $1, 1, 2, 5, 14$, suspect Catalan — and then prove it.
:::

::: application Fibonacci and the speed of Euclid's algorithm
The Euclidean algorithm finds the highest common factor of two numbers by repeated division with remainder. In 1844 Gabriel Lamé showed that its slowest inputs are neighbouring Fibonacci numbers — each division step of $F_{n+1}$ by $F_n$ leaves remainder $F_{n-1}$ — and used the growth $F_n \approx \varphi^n/\sqrt5$ to prove that the number of steps is at most about five times the number of digits of the smaller number. This was one of the first analyses of how long an algorithm takes.
:::

::: widget sequence
a: binom(2n, n)/(n + 1)
start: 0
N: 10
mode: terms
caption: The Catalan numbers $C_0, C_1, \dots, C_{10}$: $1, 1, 2, 5, 14, 42, 132, \dots, 16796$. Each is roughly four times the one before — the ratio $C_{n+1}/C_n = \frac{2(2n+1)}{n+2}$ tends to $4$.
:::

::: example Triangulating a hexagon {#ex-triangulate}
In how many ways can a convex hexagon be cut into triangles by diagonals that do not cross?
::: solution
**Idea:** find the same recurrence as the brackets.

Let $T_m$ be the number of triangulations of a convex polygon with $m$ vertices, and set $T_2 = 1$ (a single edge, "nothing to do"). Fix the side $P_1P_m$ of the polygon. In any triangulation it lies in exactly one triangle $P_1P_jP_m$, with $2 \le j \le m - 1$. This triangle splits the rest into a polygon $P_1 \dots P_j$ with $j$ vertices and a polygon $P_j \dots P_m$ with $m - j + 1$ vertices, triangulated independently. So
$$
T_m = \sum_{j=2}^{m-1} T_j\,T_{m-j+1}.
$$
With $T_{n+2}$ in place of $C_n$ this is exactly [[#eq-catalan-rec]], and $T_2 = 1 = C_0$, $T_3 = 1 = C_1$. So $T_{n+2} = C_n$, and a hexagon has $T_6 = C_4 = 14$ triangulations.
:::
:::

::: example Queueing with change {#ex-queue}
Eight people queue at a ticket booth that starts with no change. A ticket costs £5; four people pay with a £5 note and four with a £10 note. In how many orders can they stand (counting only the type of note each person has) so that the booth can always give change?
::: solution
**Idea:** this is the bracket condition in disguise.

Write "(" for a £5 note and ")" for a £10 note. The booth can give change to a £10 payer exactly when more £5 notes than £10 notes have arrived before them — that is, when the number of ")" never exceeds the number of "(" read so far. So good orders are balanced bracket sequences with $4$ pairs, and there are $C_4 = 14$ of them, out of $\binom{8}{4} = 70$ orders in all.
:::
:::

::: history
The Fibonacci numbers are named after Leonardo of Pisa, who in his *Liber Abaci* of 1202 asked how many pairs of rabbits there would be after a year if each pair produces a new pair every month from its second month on. The closed formula [[#eq-binet]] is named after Jacques Binet, who published it in 1843, although Abraham de Moivre had found it more than a century earlier, using the idea of a generating function. Leonhard Euler, in a letter to Christian Goldbach in 1751, counted the triangulations of polygons and found the numbers $1, 2, 5, 14, 42, \dots$; they are named after Eugène Catalan, who studied them in connection with bracketings in 1838.
:::

## Where this leads

Generating functions are a central tool of modern combinatorics: they count partitions of numbers, give exact probabilities and, as analytic functions, describe how fast sequences grow. Recurrences of all kinds are solved in [[olympiad-algebra-2/recurrences]], and the sequences and sums behind them in [[sequences-and-proof/sigma-notation]]. In [[olympiad-combinatorics-2/inclusion-exclusion]] we meet another famous recurrence, for derangements, and in [[olympiad-combinatorics-2/combinatorics-problem-solving]] we see how small cases suggest recurrences.

::: summary
- Find a **recurrence** by splitting objects of size $n$ by how they end (or begin); check that the cases cover everything without overlap.
- Fibonacci: $F_n = F_{n-1} + F_{n-2}$; it counts staircases, strings without neighbouring $1$s and domino tilings.
- A **generating function** stores a sequence as $\sum a_n x^n$; multiplying generating functions combines independent choices.
- $\dfrac{1}{1-cx} = \sum c^n x^n$ ([[#thm-geometric]]): with partial fractions, this solves linear recurrences.
- **Binet's formula** ([[#thm-binet]]): $F_n = (\varphi^n - \psi^n)/\sqrt5$; the ratios $F_{n+1}/F_n$ tend to $\varphi$.
- The **Catalan numbers** $C_n = \frac{1}{n+1}\binom{2n}{n}$ count balanced brackets, mountain ranges, triangulations and good queues; they satisfy $C_{n+1} = \sum C_kC_{n-k}$.
:::

## Exercises

::: exercise Eight steps {level=1 check="34"}
In how many ways can you climb a staircase of $8$ steps taking $1$ or $2$ steps at a time?
::: solution
**Idea:** the last move is a single or a double step, so $a_n = a_{n-1} + a_{n-2}$ with $a_1 = 1$, $a_2 = 2$. The values are $1, 2, 3, 5, 8, 13, 21, 34$, so $a_8 = 34$.
:::
:::

::: exercise Five pairs of brackets {level=1 check="42"}
How many balanced bracket sequences have $5$ pairs of brackets?
::: solution
**Idea:** the Catalan formula. $C_5 = \frac{1}{6}\binom{10}{5} = \frac{252}{6} = 42$. (Check with the recurrence: $C_5 = C_0C_4 + C_1C_3 + C_2C_2 + C_3C_1 + C_4C_0 = 14 + 5 + 4 + 5 + 14 = 42$.)
:::
:::

::: exercise Strings of length eight {level=2 check="55"}
How many strings of $0$s and $1$s of length $8$ have no two $1$s next to each other?
::: solution
**Idea:** the recurrence of [[#ex-strings]]. $b_n = b_{n-1} + b_{n-2}$ with $b_1 = 2$, $b_2 = 3$ gives $2, 3, 5, 8, 13, 21, 34, 55$, so $b_8 = 55 = F_{10}$.
:::
:::

::: exercise Three sizes of stride {level=2 check="44"}
In how many ways can you climb $7$ steps taking $1$, $2$ or $3$ steps at a time?
::: solution
**Idea:** split by the last move. With $c_0 = 1$ (standing at the bottom), $c_1 = 1$, $c_2 = 2$ and $c_n = c_{n-1} + c_{n-2} + c_{n-3}$:
$$
c_3 = 4,\ c_4 = 7,\ c_5 = 13,\ c_6 = 24,\ c_7 = 44.
$$
:::
:::

::: exercise Three coins {level=2 check="10"}
Using the generating function $\dfrac{1}{(1-x)(1-x^2)(1-x^5)}$, find the number of ways to pay $10$p with $1$p, $2$p and $5$p coins.
::: solution
**Idea:** split by the number of $5$p coins, using the coefficients of $\frac{1}{(1-x)(1-x^2)}$ from [[#ex-coins]].

The factor $\frac{1}{1-x^5} = 1 + x^5 + x^{10} + \dots$ says: use $0$, $1$ or $2$ five-pence coins, leaving $10$, $5$ or $0$ pence for $1$p and $2$p coins. These can be paid in $\lfloor 10/2\rfloor + 1 = 6$, $\lfloor 5/2\rfloor + 1 = 3$ and $1$ ways. In total $6 + 3 + 1 = 10$ ways.
:::
:::

::: exercise Sum of Fibonacci numbers {level=3}
Prove that $F_1 + F_2 + \dots + F_n = F_{n+2} - 1$ for every $n \ge 1$.
::: hint
Induction on $n$, or write each $F_k$ as $F_{k+2} - F_{k+1}$ and let the sum telescope.
:::
::: solution
**Idea:** the recurrence makes the sum telescope.

From $F_{k+2} = F_{k+1} + F_k$ we get $F_k = F_{k+2} - F_{k+1}$. Adding for $k = 1, \dots, n$:
$$
\sum_{k=1}^{n}F_k = (F_3 - F_2) + (F_4 - F_3) + \dots + (F_{n+2} - F_{n+1}) = F_{n+2} - F_2 = F_{n+2} - 1.
$$
For example $1 + 1 + 2 + 3 + 5 = 12 = F_7 - 1$.
:::
:::

::: exercise Triangulating an octagon {level=3 check="132"}
In how many ways can a convex octagon be cut into triangles by non-crossing diagonals?
::: solution
**Idea:** by [[#ex-triangulate]] a convex polygon with $n + 2$ vertices has $C_n$ triangulations. An octagon has $8 = 6 + 2$ vertices, so the answer is $C_6 = \frac{1}{7}\binom{12}{6} = \frac{924}{7} = 132$.
:::
:::

::: exercise Solving with a generating function {level=3 check="2047"}
A sequence has $a_0 = 1$ and $a_n = 2a_{n-1} + 1$ for $n \ge 1$. Use its generating function to find a formula for $a_n$, and give $a_{10}$.
::: hint
Show that $(1 - 2x)A(x) = \dfrac{1}{1-x}$.
:::
::: solution
**Idea:** the method of [[#ex-hanoi]].
$$
A(x) - 2xA(x) = a_0 + \sum_{n \ge 1}(a_n - 2a_{n-1})x^n = 1 + x + x^2 + \dots = \frac{1}{1-x},
$$
so $A(x) = \dfrac{1}{(1-x)(1-2x)}$. Partial fractions: $\dfrac{1}{(1-x)(1-2x)} = \dfrac{2}{1-2x} - \dfrac{1}{1-x}$, since $\frac{2(1-x) - (1-2x)}{(1-x)(1-2x)} = \frac{1}{(1-x)(1-2x)}$. Hence $a_n = 2 \cdot 2^n - 1 = 2^{n+1} - 1$, and $a_{10} = 2^{11} - 1 = 2047$.
:::
:::

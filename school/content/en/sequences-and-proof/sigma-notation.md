Writing $1^2 + 2^2 + 3^2 + \cdots + 100^2$ takes a line and still relies on the reader to guess what the dots mean. Mathematicians write it as

$$
\sum_{r=1}^{100} r^2,
$$

read "the sum of $r^2$ for $r$ from $1$ to $100$". This compact **sigma notation** makes long sums easy to write, to manipulate and to evaluate with a few standard formulas.

The second half of the lesson looks at sequences from a different angle. Instead of a formula for the $n$th term, a **recurrence relation** says how to get each term from the one before — the way a savings account, a population or a calculator iteration actually works. We describe such sequences as increasing, decreasing or periodic, and find the limit they settle down to.

## Sigma notation

::: definition Sigma notation {#def-sigma}
For whole numbers $m \le n$,

$$
\sum_{r=m}^{n} f(r) = f(m) + f(m+1) + f(m+2) + \cdots + f(n).
$$

The symbol $\sum$ is the Greek capital letter **sigma** (S for "sum"). The letter $r$ is the **index** of summation; it runs through the whole numbers from the **lower limit** $m$ to the **upper limit** $n$, and the sum has $n - m + 1$ terms.
:::

The index is a **dummy variable**: it is used up inside the sum, so $\sum_{r=1}^{5} r^2$, $\sum_{k=1}^{5} k^2$ and $\sum_{i=1}^{5} i^2$ all mean $1 + 4 + 9 + 16 + 25 = 55$. Some more examples:

$$
\sum_{r=1}^{4} (2r + 1) = 3 + 5 + 7 + 9 = 24, \qquad \sum_{r=0}^{3} 2^r = 1 + 2 + 4 + 8 = 15, \qquad \sum_{r=3}^{6} \frac{1}{r} = \frac13 + \frac14 + \frac15 + \frac16 = \frac{19}{20}.
$$

To write a series in sigma notation, find a formula for its general term. The arithmetic series $5 + 8 + 11 + \cdots + 62$ has general term $3r + 2$; the last term $62 = 3r + 2$ gives $r = 20$, so the series is $\sum_{r=1}^{20}(3r + 2)$. The geometric series $3 + 6 + 12 + \cdots + 768$ is $\sum_{r=1}^{9} 3 \times 2^{r-1}$, because $768 = 3 \times 2^8$.

::: quiz
How many terms are in $\displaystyle\sum_{r=5}^{20} (r^2 - 1)$?
- [ ] $15$
- [x] $16$
- [ ] $20$
- [ ] $25$
::: solution
The index runs over $5, 6, \ldots, 20$, which is $20 - 5 + 1 = 16$ values. Subtracting the limits ($20 - 5 = 15$) forgets one of the two ends — the fence-post error again.
:::
:::

::: theorem Rules for sigma notation {#thm-rules}
For any numbers $f(r)$, $g(r)$ and any constant $c$:

1. $\displaystyle\sum_{r=1}^{n} \bigl(f(r) + g(r)\bigr) = \sum_{r=1}^{n} f(r) + \sum_{r=1}^{n} g(r)$;
2. $\displaystyle\sum_{r=1}^{n} c\,f(r) = c\sum_{r=1}^{n} f(r)$;
3. $\displaystyle\sum_{r=1}^{n} c = nc$;
4. $\displaystyle\sum_{r=m}^{n} f(r) = \sum_{r=1}^{n} f(r) - \sum_{r=1}^{m-1} f(r)$ for $2 \le m \le n$.
:::

::: proof
Write the sums out in full. (1) The left side is $(f(1) + g(1)) + \cdots + (f(n) + g(n))$; addition can be done in any order, so this equals $(f(1) + \cdots + f(n)) + (g(1) + \cdots + g(n))$. (2) $cf(1) + \cdots + cf(n) = c(f(1) + \cdots + f(n))$ by taking out the common factor. (3) The sum has $n$ terms, each equal to $c$. (4) The sum from $1$ to $n$ is the sum from $1$ to $m - 1$ followed by the sum from $m$ to $n$; subtract the first part.
:::

::: warning What sigma does not do
There is no rule for products: $\sum f(r)g(r)$ is *not* $\sum f(r) \times \sum g(r)$. For instance $\sum_{r=1}^{2} r \cdot r = 1 + 4 = 5$, but $\left(\sum_{r=1}^{2} r\right)^2 = 9$. Also, by rule 3, $\sum_{r=1}^{n} 5 = 5n$, not $5$: the constant is added once for each value of $r$.
:::

## Standard sums

With the rules, every sum of a polynomial in $r$ reduces to a few standard sums. The first is the sum of an arithmetic series from [[sequences-and-proof/arithmetic-sequences#thm-triangular]].

::: theorem Sums of r and r² {#thm-standard}
For every positive integer $n$,

$$
\sum_{r=1}^{n} r = \frac{n(n+1)}{2}, \qquad \sum_{r=1}^{n} r^2 = \frac{n(n+1)(2n+1)}{6}.
$$ {#eq-standard}
:::

::: proof
The first formula is the sum of the arithmetic series $1 + 2 + \cdots + n$. For the second, use the identity

$$
(r + 1)^3 - r^3 = 3r^2 + 3r + 1,
$$

which follows by expanding $(r+1)^3 = r^3 + 3r^2 + 3r + 1$. Add this identity for $r = 1, 2, \ldots, n$. On the left, almost everything cancels:

$$
(2^3 - 1^3) + (3^3 - 2^3) + \cdots + \bigl((n+1)^3 - n^3\bigr) = (n+1)^3 - 1,
$$

since each cube except $(n+1)^3$ and $1^3$ appears once with a plus sign and once with a minus sign. On the right, the rules of [[#thm-rules]] give $3\sum r^2 + 3\sum r + n$. Therefore

$$
3\sum_{r=1}^{n} r^2 = (n+1)^3 - 1 - \frac{3n(n+1)}{2} - n = (n+1)^3 - (n+1) - \frac{3n(n+1)}{2}.
$$

Taking out the factor $(n+1)$,

$$
3\sum_{r=1}^{n} r^2 = (n+1)\left(n^2 + 2n + 1 - 1 - \frac{3n}{2}\right) = (n+1)\left(n^2 + \frac{n}{2}\right) = \frac{n(n+1)(2n+1)}{2},
$$

and dividing by $3$ gives the formula.
:::

::: intuition A pyramid of squares
Build a stepped pyramid from cubes: a $1 \times 1$ layer on top of a $2 \times 2$ layer on top of a $3 \times 3$ layer, down to an $n \times n$ layer at the bottom. It uses $\sum_{r=1}^{n} r^2$ cubes. The pyramid nearly fills a square-based pyramid of height $n$ and base $n \times n$, of volume $\tfrac13n^3$, and indeed the formula $\dfrac{n(n+1)(2n+1)}{6} = \dfrac{2n^3 + 3n^2 + n}{6}$ is $\tfrac13n^3$ plus smaller terms, which count the steps that stick out. This is the first glimpse of the link between sums and volumes that calculus makes exact.
:::

A sum like the one on the left of this proof, where neighbouring terms cancel and only the ends survive, is called a **telescoping sum**, because it collapses like a pocket telescope. There is also a formula for cubes, $\sum_{r=1}^{n} r^3 = \dfrac{n^2(n+1)^2}{4}$: the sum of the first $n$ cubes is the square of the sum of the first $n$ whole numbers. It is proved by induction in [[sequences-and-proof/proof-by-induction]].

::: example Evaluating sums {#ex-evaluate}
Evaluate (a) $\displaystyle\sum_{r=1}^{20}(3r + 2)$ and (b) $\displaystyle\sum_{r=11}^{30} r^2$.
::: solution
(a) By [[#thm-rules]] and [[#eq-standard]],

$$
\sum_{r=1}^{20}(3r + 2) = 3\sum_{r=1}^{20} r + \sum_{r=1}^{20} 2 = 3 \times \frac{20 \times 21}{2} + 20 \times 2 = 630 + 40 = 670.
$$

(This is the series $5 + 8 + \cdots + 62$; as an arithmetic series its sum is $\tfrac{20}{2}(5 + 62) = 670$, which agrees.)

(b) Use rule 4: the sum from $11$ to $30$ is the sum from $1$ to $30$ minus the sum from $1$ to $10$.

$$
\sum_{r=1}^{30} r^2 = \frac{30 \times 31 \times 61}{6} = 9455, \qquad \sum_{r=1}^{10} r^2 = \frac{10 \times 11 \times 21}{6} = 385,
$$

so the answer is $9455 - 385 = 9070$.
:::
:::

::: example A sum in terms of n {#ex-general}
Show that $\displaystyle\sum_{r=1}^{n}(6r^2 - 2r) = 2n^2(n + 1)$.
::: solution
$$
\begin{aligned}
\sum_{r=1}^{n}(6r^2 - 2r) &= 6 \times \frac{n(n+1)(2n+1)}{6} - 2 \times \frac{n(n+1)}{2} \\
&= n(n+1)(2n+1) - n(n+1) \\
&= n(n+1)\bigl((2n + 1) - 1\bigr) = n(n+1) \times 2n = 2n^2(n+1).
\end{aligned}
$$

Check with $n = 2$: the sum is $(6 - 2) + (24 - 4) = 24$, and $2 \times 4 \times 3 = 24$. Taking out the common factor $n(n+1)$ early, as here, saves a lot of expanding.
:::
:::

::: remark Changing the index
The same sum can be written with different limits if the formula changes to match. Replacing $r$ by $r + 1$ shifts the limits down by one: $\sum_{r=1}^{n} 2^{r-1}$ and $\sum_{r=0}^{n-1} 2^{r}$ both mean $1 + 2 + 4 + \cdots + 2^{n-1}$. Shifting is useful when you want to apply a standard formula, which always starts from $r = 1$, or when two sums must be compared term by term, as in the telescoping proof above. Whenever you shift, check by writing out the first and last terms of both versions: if they match, the sums are equal.
:::

::: application Counting operations
Computer scientists use these sums to count the work an algorithm does. A simple sorting method that compares every item with every later item, in a list of $n$ items, makes $(n-1) + (n-2) + \cdots + 1 = \sum_{r=1}^{n-1} r = \dfrac{n(n-1)}{2}$ comparisons. Doubling the length of the list roughly quadruples the work, which is why faster sorting methods matter for large lists. A program with two nested loops, where the inner loop runs $r$ times on the $r$th pass of the outer one, does the same triangular amount of work; three nested loops of this kind lead to sums of $r^2$, and the work grows roughly like $\tfrac16n^3$. Estimates like these tell programmers, before they run anything, whether a method will finish in a second or in a year.
:::

## Recurrence relations

::: definition Recurrence relation {#def-recurrence}
A **recurrence relation** (or **term-to-term rule**) defines each term of a sequence from the term or terms before it, for example $u_{n+1} = f(u_n)$. Together with the first term (or first few terms), it determines the whole sequence.
:::

Every arithmetic sequence satisfies $u_{n+1} = u_n + d$ and every geometric sequence satisfies $u_{n+1} = ru_n$. The famous **Fibonacci sequence** $1, 1, 2, 3, 5, 8, 13, \ldots$ uses the two previous terms: $u_{n+2} = u_{n+1} + u_n$ with $u_1 = u_2 = 1$. A recurrence is the natural description when a quantity changes step by step: if a fish farm has $u_n$ fish at the start of year $n$, the population grows by $10\%$ and then $200$ fish are harvested, then $u_{n+1} = 1.1u_n - 200$.

::: example Generating terms {#ex-terms}
(a) A sequence is defined by $u_1 = 4$ and $u_{n+1} = 3u_n - 2$. Find $u_2$, $u_3$ and $u_4$.

(b) A sequence is defined by $u_1 = 2$ and $u_{n+1} = ku_n + 5$, where $k$ is a constant. Given that $u_3 = 17$, find the possible values of $k$.
::: solution
(a) $u_2 = 3 \times 4 - 2 = 10$, $u_3 = 3 \times 10 - 2 = 28$, $u_4 = 3 \times 28 - 2 = 82$.

(b) $u_2 = 2k + 5$ and $u_3 = k(2k + 5) + 5 = 2k^2 + 5k + 5$. Setting $u_3 = 17$:

$$
2k^2 + 5k - 12 = 0 \quad\Longrightarrow\quad (2k - 3)(k + 4) = 0 \quad\Longrightarrow\quad k = \tfrac32 \text{ or } k = -4.
$$

Check $k = -4$: $u_2 = -3$ and $u_3 = 12 + 5 = 17$. Check $k = \tfrac32$: $u_2 = 8$ and $u_3 = 12 + 5 = 17$.
:::
:::

::: example A fish farm {#ex-fish}
A fish farm starts with $3000$ fish. Each year the population grows by $10\%$, and then $200$ fish are harvested, so $u_{n+1} = 1.1u_n - 200$ with $u_1 = 3000$. (a) Find the numbers of fish at the start of years $2$, $3$ and $4$. (b) What starting population would stay the same every year? (c) Describe what happens if the farm starts with $1500$ fish instead.
::: solution
(a) $u_2 = 1.1 \times 3000 - 200 = 3100$, $u_3 = 1.1 \times 3100 - 200 = 3210$, $u_4 = 1.1 \times 3210 - 200 = 3331$.

(b) A population $P$ stays the same if $1.1P - 200 = P$, that is $0.1P = 200$, so $P = 2000$ fish.

(c) From $1500$: $u_2 = 1650 - 200 = 1450$, $u_3 = 1595 - 200 = 1395$, $u_4 = 1534.5 - 200 = 1334.5$ — the population falls, and faster each year. The reason: write $u_n = 2000 + e_n$, where $e_n$ is the distance from the steady population. Then $u_{n+1} = 1.1(2000 + e_n) - 200 = 2000 + 1.1e_n$, so $e_{n+1} = 1.1e_n$. The distance from $2000$ grows by $10\%$ each year, in whichever direction it starts. From $3000$ the farm grows without limit; from $1500$ it shrinks until the harvest can no longer be taken. The steady state $2000$ is **unstable**: a farm manager who harvests $200$ fish a year must keep more than $2000$ fish.
:::
:::

The Fibonacci sequence is defined by a recurrence that looks back *two* steps, so it needs two starting terms. Its ratios of neighbouring terms, $\tfrac11, \tfrac21, \tfrac32, \tfrac53, \tfrac85, \tfrac{13}{8}, \ldots$, settle down to the **golden ratio** $\varphi = \dfrac{1 + \sqrt5}{2} \approx 1.618$, the positive solution of $\varphi^2 = \varphi + 1$. You can see where the equation comes from: if $u_{n+1} \approx \varphi u_n$ and $u_{n+2} \approx \varphi^2u_n$ for large $n$, the recurrence $u_{n+2} = u_{n+1} + u_n$ becomes $\varphi^2u_n \approx \varphi u_n + u_n$.

## Increasing, decreasing and periodic sequences

::: definition Increasing, decreasing and periodic {#def-monotonic}
A sequence is **increasing** if $u_{n+1} > u_n$ for every $n$, and **decreasing** if $u_{n+1} < u_n$ for every $n$. It is **periodic** if its terms repeat in a cycle: there is a whole number $p \ge 1$ with $u_{n+p} = u_n$ for every $n$; the smallest such $p$ is the **period** (or **order**) of the sequence.
:::

To show a sequence is increasing, look at the sign of $u_{n+1} - u_n$. For $u_n = \dfrac{n}{n+1}$,

$$
u_{n+1} - u_n = \frac{n+1}{n+2} - \frac{n}{n+1} = \frac{(n+1)^2 - n(n+2)}{(n+1)(n+2)} = \frac{1}{(n+1)(n+2)} > 0,
$$

so the sequence $\tfrac12, \tfrac23, \tfrac34, \ldots$ is increasing. The sequence $u_n = 20 - 3n$ is decreasing, because $u_{n+1} - u_n = -3 < 0$. Some sequences are neither: $(-1)^n$ goes $-1, 1, -1, 1, \ldots$, which is periodic with period $2$.

::: example A periodic sequence {#ex-periodic}
A sequence is defined by $u_1 = 2$ and $u_{n+1} = \dfrac{1}{1 - u_n}$. Show that it is periodic and find $\displaystyle\sum_{r=1}^{100} u_r$.
::: solution
$u_2 = \dfrac{1}{1 - 2} = -1$, $u_3 = \dfrac{1}{1 - (-1)} = \dfrac12$, $u_4 = \dfrac{1}{1 - \frac12} = 2$. Since $u_4 = u_1$ and each term depends only on the one before, the terms now repeat: $2, -1, \tfrac12, 2, -1, \tfrac12, \ldots$ The sequence is periodic with period $3$.

Each block of three terms adds up to $2 - 1 + \tfrac12 = \tfrac32$. Since $100 = 3 \times 33 + 1$, the first $100$ terms are $33$ full blocks followed by one more term, $u_{100} = u_1 = 2$. So

$$
\sum_{r=1}^{100} u_r = 33 \times \frac32 + 2 = 49.5 + 2 = 51.5.
$$
:::
:::

::: example From a recurrence to a formula {#ex-cuts}
A sequence is defined by $u_1 = 1$ and $u_{n+1} = u_n + n$. (a) Write down the first five terms and explain why the sequence is increasing. (b) Use sigma notation to find a formula for $u_n$, and hence find $u_{50}$.
::: solution
(a) $u_1 = 1$, $u_2 = 1 + 1 = 2$, $u_3 = 2 + 2 = 4$, $u_4 = 4 + 3 = 7$, $u_5 = 7 + 4 = 11$. Since $u_{n+1} - u_n = n > 0$ for every $n$, the sequence is increasing.

(b) Going from $u_1$ to $u_n$ we add $1$, then $2$, and so on up to $n - 1$:

$$
u_n = u_1 + \sum_{r=1}^{n-1} r = 1 + \frac{(n-1)n}{2}.
$$

Check: $n = 5$ gives $1 + \dfrac{4 \times 5}{2} = 11$. So $u_{50} = 1 + \dfrac{49 \times 50}{2} = 1 + 1225 = 1226$.

(These numbers count the largest number of pieces into which $n - 1$ straight cuts can divide a pancake: the $k$th cut can cross each earlier cut once, and so adds at most $k$ new pieces.)
:::
:::

A **cobweb diagram** shows an iteration $u_{n+1} = g(u_n)$ as a path: go up to the curve $y = g(x)$ to find the next term, then across to the line $y = x$ to use that term as the new input. A periodic sequence makes a closed loop.

::: widget cobweb
g: 1/(1 - x)
x0: 2
steps: 12
x: -2, 3
y: -2, 3
caption: The iteration $u_{n+1} = \dfrac{1}{1 - u_n}$ from $u_1 = 2$ goes round the same triangle for ever: $2 \to -1 \to \tfrac12 \to 2$. Try other starting values: every start (except $0$ and $1$, which break down) gives a cycle of length $3$.
:::

::: quiz
The sequence $u_n = 5 - \dfrac{1}{n}$ is…
- [x] increasing
- [ ] decreasing
- [ ] periodic
- [ ] neither increasing nor decreasing
::: solution
$u_{n+1} - u_n = -\dfrac{1}{n+1} + \dfrac{1}{n} = \dfrac{1}{n(n+1)} > 0$, so it is increasing: $4, 4.5, 4.67, 4.75, \ldots$, creeping up towards $5$.
:::
:::

## Limits of recurrences

Start with $u_1 = 1$ and keep applying $u_{n+1} = \tfrac12u_n + 3$: the terms are $1, 3.5, 4.75, 5.375, 5.6875, \ldots$, getting closer and closer to $6$. Notice that $6$ is a number the rule leaves unchanged: $\tfrac12 \times 6 + 3 = 6$.

::: theorem The limit of a recurrence {#thm-limit}
Suppose the sequence defined by $u_{n+1} = f(u_n)$ converges to a limit $L$, where $f$ is a continuous function (one whose graph has no breaks, such as a polynomial). Then $L$ satisfies

$$
L = f(L).
$$
:::

::: proof
As $n$ grows, $u_n$ gets as close as we like to $L$, and so does $u_{n+1}$, since it is just the next term of the same sequence. Because $f$ is continuous, when $u_n$ is very close to $L$, $f(u_n)$ is very close to $f(L)$. So the two sides of $u_{n+1} = f(u_n)$ approach $L$ and $f(L)$ respectively. They are equal for every $n$, so their limits are equal: $L = f(L)$.
:::

The theorem does not say that the sequence converges; it says what the limit must be *if* it does. Look at $u_{n+1} = 2u_n - 6$: the equation $L = 2L - 6$ gives $L = 6$, but from $u_1 = 7$ the terms $7, 8, 10, 14, 22, \ldots$ run away from $6$.

::: example Finding a limit {#ex-limit}
A sequence is defined by $u_1 = 1$ and $u_{n+1} = \tfrac12u_n + 3$. (a) Given that the sequence converges, find its limit. (b) Show that $u_n = 6 - 5\left(\tfrac12\right)^{n-1}$ satisfies the recurrence, and hence explain why the sequence is increasing.
::: solution
(a) By [[#thm-limit]], $L = \tfrac12L + 3$, so $\tfrac12L = 3$ and $L = 6$.

(b) The formula gives $u_1 = 6 - 5 = 1$, which is right, and

$$
\tfrac12u_n + 3 = 3 - \tfrac52\left(\tfrac12\right)^{n-1} + 3 = 6 - 5\left(\tfrac12\right)^{n} = u_{n+1}.
$$

So the formula agrees with the recurrence at the start and at every step. Each term is $6$ minus a positive amount that halves every step, so the terms increase, and they tend to $6$ because $\left(\tfrac12\right)^{n-1} \to 0$.
:::
:::

::: widget cobweb
g: k*x + 3
sliders: k=0.5:-1.2:1.2:0.05
x0: 1
steps: 25
x: 0, 12
y: 0, 12
caption: The cobweb for $u_{n+1} = ku_n + 3$ from $u_1 = 1$. With $k = 0.5$ the path staircases in to the crossing point $x = 6$. Make $k$ negative: the path spirals in. Push $|k|$ above $1$: the path spirals or staircases away, and the sequence diverges even though the equation $L = kL + 3$ still has a solution.
:::

::: quiz
The sequence $u_{n+1} = \dfrac{u_n}{4} + 6$ converges. What is its limit?
- [ ] $6$
- [x] $8$
- [ ] $24$
- [ ] $1.5$
::: solution
$L = \dfrac{L}{4} + 6$ gives $\dfrac{3L}{4} = 6$, so $L = 8$. Check: $\dfrac84 + 6 = 8$, so $8$ is left unchanged by the rule.
:::
:::

::: remark When does it converge?
For the linear recurrence $u_{n+1} = ku_n + c$ with $k \ne 1$, the fixed point is $L = \dfrac{c}{1-k}$, and $u_{n+1} - L = k(u_n - L)$: the distance from $L$ is multiplied by $k$ at every step. So the distances form a geometric sequence, and the sequence converges exactly when $|k| < 1$ (or when it starts at $L$). It approaches $L$ from one side when $0 < k < 1$ and alternates around $L$ when $-1 < k < 0$, just as in the figure.
:::

::: warning Recurrence or nth-term formula?
Read the notation carefully: $u_{n+1} = 3u_n - 2$ is a recurrence (you need $u_n$ to find $u_{n+1}$), while $u_n = 3n - 2$ is a formula for the $n$th term (you can find $u_{50}$ at once). Finding $u_{50}$ from a recurrence means either computing $49$ steps or first finding a formula, as in [[#ex-limit]].
:::

::: history
The idea of defining a sequence step by step is ancient — the method for square roots often called the Babylonian method, a version of which computers still use, is an iteration, which you will meet in [[sequences-and-proof/proof-by-contradiction]]. Leonardo of Pisa, known as Fibonacci, posed his rabbit problem in the *Liber Abaci* of 1202, and its answer is the recurrence $u_{n+2} = u_{n+1} + u_n$. The sign $\sum$ for a sum was introduced by Leonhard Euler in the eighteenth century, and the notation with the limits written below and above the sigma was introduced by Joseph Fourier in the early nineteenth century.
:::

## Where this leads

Sigma notation is the standard language for sums from now on: the binomial expansion in [[sequences-and-proof/binomial-expansion]] is written as $\sum_{r=0}^{n} \binom{n}{r} a^{n-r}b^r$, and the standard sums are proved again, by induction, in [[sequences-and-proof/proof-by-induction]]. In [[integration/definite-integrals]] the integral sign $\int$ — a stretched S — is the limit of sums $\sum f(x)\,\delta x$. Recurrence relations with a cobweb diagram are the basis of numerical methods for solving equations, and of the study of chaos at university.

::: summary
- $\sum_{r=m}^{n} f(r)$ means $f(m) + f(m+1) + \cdots + f(n)$; it has $n - m + 1$ terms.
- Sums can be split over $+$, constants can be taken out, and $\sum_{r=1}^{n} c = nc$; there is no rule for products.
- $\sum_{r=1}^{n} r = \dfrac{n(n+1)}{2}$ and $\sum_{r=1}^{n} r^2 = \dfrac{n(n+1)(2n+1)}{6}$; for sums from $m$, subtract the sum up to $m - 1$.
- A recurrence relation $u_{n+1} = f(u_n)$ with a first term defines a sequence step by step.
- A sequence is increasing if $u_{n+1} > u_n$ for all $n$, decreasing if $u_{n+1} < u_n$, and periodic with period $p$ if $u_{n+p} = u_n$.
- If $u_{n+1} = f(u_n)$ converges to $L$ (with $f$ continuous), then $L = f(L)$ — but solving $L = f(L)$ does not prove convergence.
:::

## Exercises

::: exercise Sum of cubes {level=1 check="225"}
Evaluate $\displaystyle\sum_{r=1}^{5} r^3$.
::: solution
$1 + 8 + 27 + 64 + 125 = 225$. (This is $15^2$, the square of $1 + 2 + 3 + 4 + 5$.)
:::
:::

::: exercise Odd numbers in sigma notation {level=1 check="1600"}
Evaluate $\displaystyle\sum_{r=1}^{40}(2r - 1)$.
::: solution
$2\sum_{r=1}^{40} r - 40 = 2 \times \dfrac{40 \times 41}{2} - 40 = 1640 - 40 = 1600$, which is $40^2$, as it should be for the first $40$ odd numbers.
:::
:::

::: exercise Following a recurrence {level=1 check="31"}
A sequence is defined by $u_1 = 3$ and $u_{n+1} = 2u_n + 1$. Find $u_4$.
::: solution
$u_2 = 7$, $u_3 = 15$, $u_4 = 31$.
:::
:::

::: exercise Using the standard sums {level=2 check="2420"}
Evaluate $\displaystyle\sum_{r=1}^{10}(6r^2 + 2r)$.
::: solution
$6 \times \dfrac{10 \times 11 \times 21}{6} + 2 \times \dfrac{10 \times 11}{2} = 2310 + 110 = 2420$.
:::
:::

::: exercise A geometric sum in sigma notation {level=2 check="3069"}
Evaluate $\displaystyle\sum_{r=0}^{9} 3 \times 2^r$.
::: solution
This is the geometric series $3 + 6 + 12 + \cdots + 3 \times 2^9$, with $a = 3$, ratio $2$ and $10$ terms (from $r = 0$ to $r = 9$). Its sum is $\dfrac{3(2^{10} - 1)}{2 - 1} = 3 \times 1023 = 3069$.
:::
:::

::: exercise Period two {level=2 check="35"}
A sequence is defined by $u_1 = 3$ and $u_{n+1} = -\dfrac{1}{u_n}$. Find $\displaystyle\sum_{r=1}^{25} u_r$.
::: solution
$u_2 = -\dfrac13$ and $u_3 = -\dfrac{1}{-1/3} = 3 = u_1$, so the sequence has period $2$: $3, -\tfrac13, 3, -\tfrac13, \ldots$ The $25$ terms are $12$ pairs, each adding up to $3 - \tfrac13 = \tfrac83$, and one more term $u_{25} = 3$. The sum is $12 \times \tfrac83 + 3 = 32 + 3 = 35$.
:::
:::

::: exercise A limit {level=2 check="15"}
The sequence $u_{n+1} = 0.4u_n + 9$, $u_1 = 2$, converges. Find its limit.
::: solution
$L = 0.4L + 9$, so $0.6L = 9$ and $L = 15$.
:::
:::

::: exercise Products of neighbours {level=3 check="440"}
Show that $\displaystyle\sum_{r=1}^{n} r(r+1) = \frac{n(n+1)(n+2)}{3}$, and hence evaluate $1 \times 2 + 2 \times 3 + \cdots + 10 \times 11$.
::: hint
Expand $r(r+1)$ and use both standard sums; take out the factor $\frac{n(n+1)}{6}$.
:::
::: solution
$$
\sum_{r=1}^{n}(r^2 + r) = \frac{n(n+1)(2n+1)}{6} + \frac{n(n+1)}{2} = \frac{n(n+1)}{6}\bigl((2n + 1) + 3\bigr) = \frac{n(n+1)(2n+4)}{6} = \frac{n(n+1)(n+2)}{3}.
$$

With $n = 10$: $\dfrac{10 \times 11 \times 12}{3} = 440$.
:::
:::

::: exercise A telescoping sum {level=3 check="99/100"}
Show that $\dfrac{1}{r(r+1)} = \dfrac1r - \dfrac{1}{r+1}$, and hence find $\displaystyle\sum_{r=1}^{99} \frac{1}{r(r+1)}$.
::: hint
Write out the first few and last few terms of the sum of $\frac1r - \frac{1}{r+1}$ and look for cancelling.
:::
::: solution
$\dfrac1r - \dfrac{1}{r+1} = \dfrac{(r+1) - r}{r(r+1)} = \dfrac{1}{r(r+1)}$. So

$$
\sum_{r=1}^{99} \frac{1}{r(r+1)} = \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \cdots + \left(\frac1{99} - \frac1{100}\right) = 1 - \frac{1}{100} = \frac{99}{100},
$$

since every other fraction appears once with each sign and cancels.
:::
:::

::: exercise The Babylonian square root {level=3 check="sqrt(2)"}
The sequence $u_1 = 1$, $u_{n+1} = \dfrac12\left(u_n + \dfrac{2}{u_n}\right)$ converges to a positive limit. Find the limit exactly, and compute $u_2$, $u_3$ and $u_4$ as fractions.
::: hint
Use [[#thm-limit]] and multiply through by $L$.
:::
::: solution
The limit satisfies $L = \dfrac12\left(L + \dfrac2L\right)$, so $2L = L + \dfrac2L$, $L = \dfrac2L$ and $L^2 = 2$. The limit is positive, so $L = \sqrt2$.

The terms are $u_2 = \dfrac12(1 + 2) = \dfrac32$, $u_3 = \dfrac12\left(\dfrac32 + \dfrac43\right) = \dfrac{17}{12}$ and $u_4 = \dfrac12\left(\dfrac{17}{12} + \dfrac{24}{17}\right) = \dfrac{577}{408}$. Already $u_4 = 1.4142156\ldots$, while $\sqrt2 = 1.4142135\ldots$: the method roughly doubles the number of correct digits at each step.
:::
:::

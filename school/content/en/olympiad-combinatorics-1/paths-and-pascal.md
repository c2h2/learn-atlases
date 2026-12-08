The streets of a small town form a grid. To walk from the school in the south-west corner to the park, which is $4$ blocks east and $3$ blocks north, you want a shortest route — so every step goes either east or north, never back. How many different shortest routes are there?

You could draw them all, but there are quite a lot, and the method would be hopeless for a bigger town. Here is a better way to think. Every shortest route is a sequence of $7$ steps, of which $4$ are E (east) and $3$ are N (north) — for example EENENNE. Different routes give different sequences, and every such sequence is a route. So we only need to count the words made of $4$ Es and $3$ Ns, and from [[olympiad-combinatorics-1/permutations-and-combinations]] we know how: choose which $3$ of the $7$ steps are N, in $\binom{7}{3} = 35$ ways.

This chapter is about such **lattice paths** and about the famous triangle of numbers that counts them — Pascal's triangle — whose patterns turn out to be facts about counting.

## Counting paths on a grid

::: definition Lattice path {#def-path}
A **lattice path** (here) is a path on a square grid from one crossing point to another that uses only unit steps to the right (R) and unit steps up (U). Every such path from $(0, 0)$ to $(m, n)$ is a shortest path along the grid lines.
:::

::: theorem Counting lattice paths {#thm-paths}
The number of lattice paths from $(0, 0)$ to $(m, n)$ is

$$
\binom{m + n}{m} = \binom{m + n}{n} = \frac{(m + n)!}{m!\,n!}.
$$ {#eq-paths}
:::

::: proof
A path from $(0, 0)$ to $(m, n)$ must make exactly $m$ steps R and $n$ steps U, so it has $m + n$ steps in all. Writing down its steps in order gives a word of $m$ Rs and $n$ Us, and different paths give different words. Conversely, every word with $m$ Rs and $n$ Us describes a path that ends at $(m, n)$. So paths and words match one to one. A word is fixed by choosing which $n$ of the $m + n$ places hold a U: $\binom{m + n}{n}$ ways, which equals $\binom{m + n}{m}$ by symmetry.
:::

::: example Through a café, or avoiding it {#ex-through}
On the $4 \times 3$ grid from the introduction, there is a café at the point $(2, 1)$.
(a) How many shortest routes from $(0, 0)$ to $(4, 3)$ pass through the café?
(b) How many avoid it?
::: solution
**Idea:** a route through the café is a route *to* the café followed by a route *from* it; for (b), take the complement.

(a) From $(0, 0)$ to $(2, 1)$: $2$ R and $1$ U, so $\binom{3}{1} = 3$ routes. From $(2, 1)$ to $(4, 3)$: $2$ R and $2$ U, so $\binom{4}{2} = 6$ routes. Any first half can be followed by any second half: $3 \times 6 = 18$ routes.

(b) All routes: $\binom{7}{3} = 35$. Avoiding the café: $35 - 18 = 17$.
:::
:::

There is a second way to count paths, which does not need any formula and copes with any obstacle. The last step into a point comes either from the point on its left or from the point below it. So:

> the number of paths to a point $=$ the number of paths to the point on its left $+$ the number of paths to the point below.

Start with $1$ at $(0, 0)$ and fill in the grid, row by row from the bottom, adding as you go. Points along the bottom edge and the left edge can be reached in only $1$ way. A blocked point gets $0$. Here is the grid for [[#ex-through]] with the café at $(2, 1)$ blocked, the top row first:

| | $x = 0$ | $x = 1$ | $x = 2$ | $x = 3$ | $x = 4$ |
|---|---|---|---|---|---|
| $y = 3$ | $1$ | $4$ | $7$ | $11$ | $\mathbf{17}$ |
| $y = 2$ | $1$ | $3$ | $3$ | $4$ | $6$ |
| $y = 1$ | $1$ | $2$ | $0$ | $1$ | $2$ |
| $y = 0$ | $1$ | $1$ | $1$ | $1$ | $1$ |

The corner gets $17$, in agreement with (b). Without the block, the same adding fills the grid with $\binom{x + y}{x}$ — and, turned through $45°$, these are exactly the numbers of Pascal's triangle.

::: warning Steps, not squares
A grid of $4 \times 3$ *squares* has $5 \times 4$ crossing points, and a route from corner to corner makes $4$ steps right and $3$ up — not $5$ and $4$. Count the steps, not the lines or the points. A quick check on the smallest case: across a single $1 \times 1$ square there are $\binom{2}{1} = 2$ routes, RU and UR, which is right.
:::

::: quiz
How many shortest routes are there from one corner of a $3 \times 3$ grid of squares to the opposite corner?
- [ ] $9$
- [x] $20$
- [ ] $27$
- [ ] $70$
::: solution
$3$ steps right and $3$ up: $\binom{6}{3} = 20$.
:::
:::

## Pascal's triangle

::: definition Pascal's triangle {#def-pascal}
**Pascal's triangle** is the triangle of numbers whose row $n$ (counting from row $0$ at the top) is

$$
\binom{n}{0},\ \binom{n}{1},\ \binom{n}{2},\ \dots,\ \binom{n}{n}.
$$

Its first rows are $1$; $1\ 1$; $1\ 2\ 1$; $1\ 3\ 3\ 1$; $1\ 4\ 6\ 4\ 1$; $1\ 5\ 10\ 10\ 5\ 1$.
:::

The triangle is usually built without any factorials, from one rule: each number is the sum of the two numbers just above it.

::: theorem Pascal's rule {#thm-pascal-rule}
For $1 \le r \le n - 1$,

$$
\binom{n}{r} = \binom{n - 1}{r - 1} + \binom{n - 1}{r}.
$$ {#eq-pascal}
:::

::: proof
Count the committees of $r$ people chosen from $n$; there are $\binom{n}{r}$. Pick one person, Zoe. Every committee either includes Zoe or does not — never both.

- Committees with Zoe: the other $r - 1$ members come from the other $n - 1$ people: $\binom{n - 1}{r - 1}$.
- Committees without Zoe: all $r$ members come from the other $n - 1$ people: $\binom{n - 1}{r}$.

Adding the two cases counts every committee exactly once, which gives [[#eq-pascal]].

(The path picture gives the same proof: a path to $(n - r, r)$ arrives either from the left or from below, which is the adding rule of the grid above.)
:::

This is a **combinatorial proof**: instead of manipulating factorials, we show that both sides count the same things. It is usually shorter, and it explains *why* the identity is true. (The algebra works too: $\frac{(n - 1)!}{(r - 1)!(n - r)!} + \frac{(n - 1)!}{r!(n - r - 1)!} = \frac{(n - 1)!}{r!(n - r)!}(r + (n - r)) = \frac{n!}{r!(n - r)!}$.)

::: widget pascal
rows: 16
mod: 2
caption: Pascal's triangle with odd entries and even entries in different colours. Hover over an entry to see Pascal's rule at work. The odd entries make a pattern of triangles inside triangles (Sierpiński's triangle); try $m = 3$ or $m = 5$ to colour by the remainder on division by $3$ or $5$.
:::

## Patterns in the triangle

Many patterns are visible in the first few rows. Each has a counting reason.

::: theorem Row sums {#thm-row-sum}
The numbers in row $n$ add up to $2^n$:

$$
\binom{n}{0} + \binom{n}{1} + \dots + \binom{n}{n} = 2^n.
$$ {#eq-row-sum}
:::

::: proof
Count all the subsets of a set of $n$ people — all possible committees, of any size, including the empty one and the whole set — in two ways. By size: there are $\binom{n}{r}$ subsets of size $r$, and adding over $r = 0, 1, \dots, n$ gives the left side. Person by person: each of the $n$ people is either in or out, $2$ choices each, so by the multiplication principle there are $2 \times 2 \times \cdots \times 2 = 2^n$ subsets.
:::

For example, row $4$: $1 + 4 + 6 + 4 + 1 = 16 = 2^4$. In terms of paths: there are $2^n$ paths of $n$ steps from $(0, 0)$, and they end along the line $x + y = n$, at the points counted by row $n$.

::: theorem The hockey stick {#thm-hockey}
For $0 \le r \le n$,

$$
\binom{r}{r} + \binom{r + 1}{r} + \binom{r + 2}{r} + \dots + \binom{n}{r} = \binom{n + 1}{r + 1}.
$$ {#eq-hockey}
:::

::: proof
Count the subsets of size $r + 1$ of the numbers $\{1, 2, \dots, n + 1\}$; there are $\binom{n + 1}{r + 1}$. Split them by their **largest** element, $k + 1$. The largest element is at least $r + 1$ (the subset has $r + 1$ different elements) and at most $n + 1$. If the largest element is $k + 1$, the other $r$ elements are chosen freely from $\{1, \dots, k\}$: $\binom{k}{r}$ ways. Adding over $k = r, r + 1, \dots, n$ gives the left side of [[#eq-hockey]].
:::

In the triangle the left side is a diagonal line of entries and the right side is the entry just below and to the side of its end — together they look like a hockey stick. With $r = 1$ it says $1 + 2 + \dots + n = \binom{n + 1}{2} = \frac{n(n + 1)}{2}$, the formula for triangular numbers.

::: example Climbing the stick {#ex-hockey}
Calculate $\binom{3}{3} + \binom{4}{3} + \binom{5}{3} + \dots + \binom{9}{3}$.
::: solution
**Idea:** this is a hockey stick with $r = 3$, $n = 9$.

By [[#thm-hockey]] the sum is $\binom{10}{4} = \dfrac{10 \times 9 \times 8 \times 7}{24} = 210$. Check: $1 + 4 + 10 + 20 + 35 + 56 + 84 = 210$.
:::
:::

Neighbouring entries in a row are linked by a simple ratio, which is often the key to problems about the triangle: from [[olympiad-combinatorics-1/permutations-and-combinations]],

$$
\binom{n}{r + 1} = \binom{n}{r} \cdot \frac{n - r}{r + 1}.
$$ {#eq-ratio}

(Going one step right along row $n$, one more factor $n - r$ joins the top and one more factor $r + 1$ joins the bottom.)

::: example One, two, three {#ex-ratio}
Find a row of Pascal's triangle with three neighbouring entries in the ratio $1 : 2 : 3$.
::: solution
**Idea:** turn each ratio into an equation with [[#eq-ratio]] and solve for $n$ and $r$.

Let the entries be $\binom{n}{r}, \binom{n}{r + 1}, \binom{n}{r + 2}$. The first ratio says $\frac{n - r}{r + 1} = 2$, so $n - r = 2r + 2$, that is $n = 3r + 2$. The second ratio says $\binom{n}{r + 2} : \binom{n}{r + 1} = 3 : 2$, so $\frac{n - r - 1}{r + 2} = \frac32$, that is $2n - 2r - 2 = 3r + 6$, or $2n = 5r + 8$.

Put $n = 3r + 2$ into the second equation: $6r + 4 = 5r + 8$, so $r = 4$ and $n = 14$. Check in row $14$: $\binom{14}{4} = 1001$, $\binom{14}{5} = 2002$, $\binom{14}{6} = 3003$. The ratio is indeed $1 : 2 : 3$ — and since the two equations have only this solution, row $14$ is the only row that works.
:::
:::

::: quiz
What is $\binom{7}{0} + \binom{7}{1} + \dots + \binom{7}{7}$?
- [ ] $49$
- [ ] $64$
- [x] $128$
- [ ] $256$
::: solution
By [[#thm-row-sum]] it is $2^7 = 128$: the number of subsets of a set of $7$ things.
:::
:::

## Why they are called binomial coefficients

Expand $(1 + x)^3 = (1 + x)(1 + x)(1 + x)$. Multiplying out, each term of the result comes from choosing either $1$ or $x$ from each of the three brackets and multiplying the choices. You get $x^2$ whenever you choose $x$ from exactly two brackets — and there are $\binom{3}{2} = 3$ ways to choose which two. So $(1 + x)^3 = 1 + 3x + 3x^2 + x^3$: row $3$ of the triangle.

::: theorem The binomial theorem {#thm-binomial}
For every whole number $n \ge 0$,

$$
(1 + x)^n = \binom{n}{0} + \binom{n}{1}x + \binom{n}{2}x^2 + \dots + \binom{n}{n}x^n.
$$ {#eq-binomial}
:::

::: proof
Multiply out the $n$ brackets of $(1 + x)(1 + x)\cdots(1 + x)$. Each term of the expansion is made by choosing $1$ or $x$ from every bracket, and a choice that takes $x$ from exactly $r$ brackets gives $x^r$. There are $\binom{n}{r}$ ways to choose which $r$ brackets give the $x$, so after collecting like terms, the coefficient of $x^r$ is $\binom{n}{r}$.
:::

Putting $x = 1$ gives $2^n = \binom{n}{0} + \dots + \binom{n}{n}$ again — a second proof of [[#thm-row-sum]]. The general form $(a + b)^n$ and its uses are in [[sequences-and-proof/binomial-expansion]].

::: example A coefficient {#ex-coefficient}
Find the coefficient of $x^3$ in $(1 + 2x)^5$.
::: solution
**Idea:** use [[#eq-binomial]] with $2x$ in place of $x$, and remember that the $2$ is raised to the power too.

$(1 + 2x)^5 = \sum_r \binom{5}{r}(2x)^r$. The term with $x^3$ is $\binom{5}{3}(2x)^3 = 10 \cdot 8x^3 = 80x^3$. The coefficient is $80$.
:::
:::

::: application Coins and Pascal's triangle
Toss a coin $6$ times. The number of sequences with exactly $k$ heads is $\binom{6}{k}$ — choose which tosses are heads — so the counts for $k = 0, 1, \dots, 6$ are row $6$ of the triangle: $1, 6, 15, 20, 15, 6, 1$, out of $2^6 = 64$ sequences. Three heads is the most likely result, with probability $\frac{20}{64}$, but it happens less than a third of the time. Long rows of the triangle have the shape of a bell, which is why the binomial coefficients are at the heart of statistics.
:::

::: widget chart
data: 0 heads=1; 1 head=6; 2 heads=15; 3 heads=20; 4 heads=15; 5 heads=6; 6 heads=1
type: bar
xlabel: Number of heads in 6 tosses
ylabel: Number of sequences
caption: Row $6$ of Pascal's triangle as a bar chart: the number of ways to get $k$ heads in $6$ tosses of a coin. The bars add up to $2^6 = 64$. Switch to a pie chart to see what fraction of all sequences each number of heads takes.
:::

::: history
The triangle is much older than Pascal. In China it was printed in 1261 by Yang Hui, who credited it to Jia Xian, an eleventh-century mathematician who used it to take roots of numbers; it appears again in Zhu Shijie's *Jade Mirror of the Four Unknowns* (1303), and in China it is called Yang Hui's triangle. Mathematicians in Persia and India also knew it. Blaise Pascal wrote his *Treatise on the Arithmetical Triangle* around 1654 (it was published in 1665, after his death). He was not the first to know the triangle, but he proved many of its properties carefully — including Pascal's rule — and used it to solve problems in probability, and in the West his name stuck.
:::

## Where this leads

Pascal's triangle and $(a + b)^n$ are developed in [[sequences-and-proof/binomial-expansion]], and the coin-tossing counts lead to the binomial distribution in [[statistical-inference]]. Paths that may not cross a diagonal line are counted by the Catalan numbers (see the last exercise), which appear with the Fibonacci numbers in [[olympiad-combinatorics-2/generating-functions]]. Combinatorial proofs like those of [[#thm-pascal-rule]] and [[#thm-hockey]] are the subject of [[olympiad-combinatorics-2/double-counting]].

::: summary
- A shortest path from $(0, 0)$ to $(m, n)$ is a word of $m$ Rs and $n$ Us, so there are $\binom{m + n}{m}$ of them ([[#thm-paths]]).
- Paths through a point: multiply the counts of the two halves. Paths avoiding a point: subtract, or fill in the grid by adding left $+$ below.
- Pascal's triangle: row $n$ is $\binom{n}{0}, \dots, \binom{n}{n}$, and each entry is the sum of the two above it ([[#thm-pascal-rule]]).
- Row sums are powers of $2$ ([[#thm-row-sum]]); diagonals add up to the hockey stick ([[#thm-hockey]]).
- $(1 + x)^n = \sum_r \binom{n}{r}x^r$ ([[#thm-binomial]]), because $\binom{n}{r}$ counts the ways to pick $x$ from $r$ of the $n$ brackets.
- A combinatorial proof shows two expressions are equal by showing they count the same things.
:::

## Exercises

::: exercise Across a square town {level=1 check="252"}
How many shortest routes are there from one corner of a $5 \times 5$ grid of squares to the opposite corner?
::: solution
$5$ steps right and $5$ up: $\binom{10}{5} = 252$.
:::
:::

::: exercise A row sum {level=1 check="256"}
Without adding, find the sum of the numbers in row $8$ of Pascal's triangle.
::: solution
By [[#thm-row-sum]], $2^8 = 256$.
:::
:::

::: exercise Through the centre {level=2 check="100"}
How many shortest routes from $(0, 0)$ to $(6, 4)$ pass through the point $(3, 2)$?
::: solution
**Idea:** multiply the routes to the point by the routes from it.

To $(3, 2)$: $\binom{5}{2} = 10$. From $(3, 2)$ to $(6, 4)$: $3$ right and $2$ up, $\binom{5}{2} = 10$. Total $10 \times 10 = 100$.
:::
:::

::: exercise A coefficient {level=2 check="60"}
Find the coefficient of $x^2$ in $(1 + 2x)^6$.
::: solution
**Idea:** the $x^2$ term is $\binom{6}{2}(2x)^2 = 15 \cdot 4x^2 = 60x^2$, so the coefficient is $60$.
:::
:::

::: exercise A blocked crossing {level=2 check="34"}
The crossing $(2, 2)$ is closed for road works. How many shortest routes from $(0, 0)$ to $(4, 4)$ avoid it?
::: solution
**Idea:** complement. All routes: $\binom{8}{4} = 70$. Routes through $(2, 2)$: $\binom{4}{2} \times \binom{4}{2} = 6 \times 6 = 36$. Avoiding it: $70 - 36 = 34$.
:::
:::

::: exercise Adding triangular numbers {level=3 check="165"}
The triangular numbers are $1, 3, 6, 10, 15, \dots$, where the $k$th is $1 + 2 + \dots + k$. Find the sum of the first $9$ triangular numbers.
::: hint
The $k$th triangular number is $\binom{k + 1}{2}$. Where are they in Pascal's triangle?
:::
::: solution
**Idea:** the triangular numbers lie on a diagonal of the triangle, so their sum is a hockey stick.

The $k$th triangular number is $\frac{k(k + 1)}{2} = \binom{k + 1}{2}$. So the sum is $\binom{2}{2} + \binom{3}{2} + \dots + \binom{10}{2}$, and by [[#thm-hockey]] with $r = 2$, $n = 10$ it equals $\binom{11}{3} = \frac{11 \times 10 \times 9}{6} = 165$. (Check: $1 + 3 + 6 + 10 + 15 + 21 + 28 + 36 + 45 = 165$.)
:::
:::

::: exercise Plus and minus {level=3}
Prove that for $n \ge 1$, $\dbinom{n}{0} - \dbinom{n}{1} + \dbinom{n}{2} - \dots + (-1)^n\dbinom{n}{n} = 0$. Deduce that among the subsets of a set of $n \ge 1$ things there are as many with an even number of elements as with an odd number.
::: hint
Put a well-chosen value of $x$ into [[#eq-binomial]].
:::
::: solution
**Idea:** the binomial theorem with $x = -1$.

Putting $x = -1$ into [[#eq-binomial]] gives $(1 - 1)^n = \binom{n}{0} - \binom{n}{1} + \binom{n}{2} - \dots + (-1)^n\binom{n}{n}$. Since $n \ge 1$, the left side is $0^n = 0$.

The terms with a plus sign are $\binom{n}{r}$ for even $r$, which count the subsets of even size; those with a minus sign count the subsets of odd size. The sum being $0$ says the two counts are equal (each is $2^{n - 1}$).

*A counting proof:* fix one element, $z$. Pairing each subset $S$ without $z$ with $S \cup \{z\}$ matches every subset to exactly one partner, and the partners' sizes differ by $1$, so one is even and the other odd. So the even and odd subsets are equally many.
:::
:::

::: exercise Paths in space {level=3 check="90"}
A fly walks along the edges of a $2 \times 2 \times 2$ cube built from small cubes, from one corner to the opposite corner, always moving one unit in the $x$, $y$ or $z$ direction (positive). How many such routes are there?
::: solution
**Idea:** a route is a word made of $2$ Xs, $2$ Ys and $2$ Zs.

By the rule for arrangements with repeats, the number of words is $\frac{6!}{2!\,2!\,2!} = \frac{720}{8} = 90$.
:::
:::

::: exercise Never above the diagonal {level=3 check="42"}
How many shortest paths from $(0, 0)$ to $(5, 5)$ never go above the diagonal line $y = x$ (they may touch it)?
::: hint
A bad path touches the line $y = x + 1$. Reflect the part of a bad path *before* its first touch of that line in the line, and see where the new path starts.
:::
::: solution
**Idea:** count the bad paths with a reflection, which turns them into paths with a different starting point that are easy to count.

There are $\binom{10}{5} = 252$ paths in all. A path is bad if it goes above the diagonal at some point, that is, if it touches the line $y = x + 1$. Take a bad path and its first point $P$ on $y = x + 1$. Reflect the part of the path from $(0, 0)$ to $P$ in the line $y = x + 1$ (R steps become U steps and U steps become R steps), and keep the rest. The result is a path from $(-1, 1)$ — the reflection of $(0, 0)$ — to $(5, 5)$. Every path from $(-1, 1)$ to $(5, 5)$ must cross the line $y = x + 1$ (it starts on it), and reflecting back the part up to its first point on the line recovers exactly one bad path. So the bad paths match one to one with the paths from $(-1, 1)$ to $(5, 5)$, which have $6$ R steps and $4$ U steps: $\binom{10}{4} = 210$.

The good paths number $252 - 210 = 42$. (These are the Catalan numbers: $1, 2, 5, 14, 42, \dots$ for grids of size $1, 2, 3, 4, 5$.)
:::
:::

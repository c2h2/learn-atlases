What is

$$
\frac{1}{1 \cdot 2} + \frac{1}{2 \cdot 3} + \frac{1}{3 \cdot 4} + \dots + \frac{1}{99 \cdot 100}\ ?
$$

Adding $99$ fractions with different denominators looks hopeless. But each term can be split into a difference: $\frac{1}{2 \cdot 3} = \frac12 - \frac13$, $\frac{1}{3 \cdot 4} = \frac13 - \frac14$, and so on. Written that way, the sum is

$$
\left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \left(\frac13 - \frac14\right) + \dots + \left(\frac{1}{99} - \frac{1}{100}\right),
$$

and almost everything cancels: $-\frac12$ with $+\frac12$, $-\frac13$ with $+\frac13$, all the way along. Only the first and the last pieces survive, and the sum is $1 - \frac{1}{100} = \frac{99}{100}$.

A sum that collapses like this is called **telescoping**, after the old-fashioned telescope whose tubes slide into each other until it is short enough to carry. Telescoping is one of the great tricks of competition algebra. In this chapter we learn it, together with the two classic families of sums that every problem solver must know: arithmetic and geometric sequences.

## Arithmetic sequences

::: definition Arithmetic sequence {#def-arithmetic}
An **arithmetic sequence** is a list of numbers in which each term is the previous one plus a fixed number $d$, the **common difference**. If the first term is $a$, the terms are

$$
a,\ a + d,\ a + 2d,\ \dots, \quad\text{and the } n\text{th term is } a + (n - 1)d.
$$
:::

For example $3, 7, 11, 15, \dots$ has $a = 3$ and $d = 4$; its $25$th term is $3 + 24 \cdot 4 = 99$. Counting terms is a common source of mistakes: the list $3, 7, \dots, 99$ has $\frac{99 - 3}{4} + 1 = 25$ terms, not $24$. (Think of fence posts: $24$ gaps of $4$, but $25$ posts.)

::: theorem Sum of an arithmetic sequence {#thm-arithmetic-sum}
The sum of the $n$ terms of an arithmetic sequence with first term $a$ and last term $\ell$ is

$$
S = \frac{n(a + \ell)}{2}.
$$ {#eq-arithmetic-sum}

In particular $1 + 2 + 3 + \dots + n = \dfrac{n(n + 1)}{2}$.
:::

::: proof
Write the sum forwards and backwards and add the two lines term by term:

$$
\begin{aligned}
S &= a + (a + d) + \dots + (\ell - d) + \ell, \\
S &= \ell + (\ell - d) + \dots + (a + d) + a.
\end{aligned}
$$

In each column the two terms add up to $a + \ell$ (one goes up by $d$ exactly as the other goes down by $d$). There are $n$ columns, so $2S = n(a + \ell)$. For $1 + 2 + \dots + n$, put $a = 1$ and $\ell = n$.
:::

::: intuition A staircase of blocks
Build a staircase out of blocks: $1$ block in the first column, $2$ in the next, up to $n$ in the last. That is $1 + 2 + \dots + n$ blocks. Now build a second, identical staircase, turn it upside down and push it against the first. The two staircases fit together into a rectangle $n$ columns wide and $n + 1$ blocks tall, with $n(n + 1)$ blocks in all. One staircase is half of it: $\frac{n(n + 1)}{2}$. This is the same "forwards plus backwards" idea as the proof, in pictures.
:::

In words: the sum is **the number of terms times the average of the first and last**. The average of an arithmetic sequence is the same as the average of its two ends, because the terms are spread out evenly — every term below the middle is balanced by one the same distance above it. For $3 + 7 + 11 + \dots + 99$: $25$ terms, average $\frac{3 + 99}{2} = 51$, sum $25 \cdot 51 = 1275$.

::: example Odd numbers make squares {#ex-odd}
Find $1 + 3 + 5 + \dots + (2n - 1)$, the sum of the first $n$ odd numbers.
::: solution
**Idea:** it is an arithmetic sequence with $a = 1$, $\ell = 2n - 1$ and $n$ terms.

By [[#thm-arithmetic-sum]] the sum is $\dfrac{n(1 + 2n - 1)}{2} = \dfrac{n \cdot 2n}{2} = n^2$.

So $1 = 1^2$, $1 + 3 = 2^2$, $1 + 3 + 5 = 3^2$, and for example $1 + 3 + \dots + 99 = 50^2 = 2500$.
:::
:::

::: widget array
rows: 5
cols: 5
split: 0
caption: A $5 \times 5$ square of dots. Look at it as nested L-shapes: the corner dot ($1$), then an L of $3$ dots around it, then an L of $5$, then $7$, then $9$. So $1 + 3 + 5 + 7 + 9 = 5^2$. Change the rows and columns to $6 \times 6$: the next L has $11$ dots.
:::

## Geometric sequences

::: definition Geometric sequence {#def-geometric}
A **geometric sequence** is a list of numbers in which each term is the previous one multiplied by a fixed number $r \neq 0$, the **common ratio**. With first term $a$ the terms are $a, ar, ar^2, \dots$, and the $n$th term is $ar^{n - 1}$.
:::

For example $1, 2, 4, 8, \dots$ has $a = 1$, $r = 2$, and $3, 1, \frac13, \frac19, \dots$ has $a = 3$, $r = \frac13$. Geometric sequences grow (or shrink) much faster than arithmetic ones: doubling $30$ times turns $1$ into more than a billion.

::: theorem Sum of a geometric sequence {#thm-geometric-sum}
For $r \neq 1$,

$$
a + ar + ar^2 + \dots + ar^{n - 1} = \frac{a(r^n - 1)}{r - 1}.
$$ {#eq-geometric-sum}
:::

::: proof
Call the sum $S$ and multiply it by $r$:

$$
\begin{aligned}
S &= a + ar + ar^2 + \dots + ar^{n - 1}, \\
rS &= \phantom{a + {}} ar + ar^2 + \dots + ar^{n - 1} + ar^n.
\end{aligned}
$$

Subtracting, everything cancels except the first term of $S$ and the last term of $rS$: $rS - S = ar^n - a$. So $(r - 1)S = a(r^n - 1)$, and we may divide because $r \neq 1$.
:::

Notice that this proof is itself a telescoping argument: the two lines overlap almost completely and the overlap cancels.

::: remark When the ratio is less than 1
If $0 < r < 1$, the same formula is easier to use in the form $\dfrac{a(1 - r^n)}{1 - r}$ (multiply the top and bottom by $-1$), so that both top and bottom are positive. For example $1 + \frac12 + \frac14 + \dots + \frac{1}{2^{9}} = \dfrac{1 - (1/2)^{10}}{1 - 1/2} = 2 - \dfrac{1}{512}$. As more and more terms are added, $r^n$ becomes tiny and the sum gets closer and closer to $\frac{a}{1 - r}$ — here $2$ — without ever reaching it. Imagine walking towards a wall $2$ m away, each step covering half of the remaining distance: you get as close as you like, but every step leaves something still to go.
:::

::: example Powers of two {#ex-powers}
Find $1 + 2 + 4 + 8 + \dots + 2^{10}$.
::: solution
**Idea:** a geometric sum with $a = 1$, $r = 2$ and $11$ terms ($2^0$ up to $2^{10}$).

By [[#thm-geometric-sum]], the sum is $\dfrac{2^{11} - 1}{2 - 1} = 2048 - 1 = 2047$. In general $1 + 2 + \dots + 2^{n} = 2^{n + 1} - 1$: one less than the next power of two. In binary this is the number written with $n + 1$ ones.
:::
:::

::: example A bouncing ball {#ex-ball}
A ball is dropped from a height of $81$ cm. Each time it hits the ground it bounces back up to $\frac23$ of the height it fell from. How far has it travelled, up and down, when it hits the ground for the fifth time?
::: solution
**Idea:** list the journeys, notice the geometric sequence, and count carefully which heights are travelled twice.

The heights of the bounces are $81 \cdot \frac23 = 54$, then $36$, $24$, $16$ cm — a geometric sequence with ratio $\frac23$. The ball falls $81$ cm first. After that, each of the four bounces before the fifth landing is travelled twice, once up and once down. So the total distance is

$$
81 + 2(54 + 36 + 24 + 16) = 81 + 2 \cdot 130 = 341 \text{ cm}.
$$

The bracket can also be found with [[#thm-geometric-sum]]: $54 \cdot \dfrac{1 - (2/3)^4}{1 - 2/3} = 54 \cdot \dfrac{65/81}{1/3} = 130$. Drawing a quick sketch of the bounces is the best way to avoid counting the first drop twice or forgetting the last bounce.
:::
:::

::: application Doubling grows fast
A well-known story tells of a reward of grains of rice on a chessboard: $1$ grain on the first square, $2$ on the second, $4$ on the third, doubling each time up to the $64$th square. By [[#thm-geometric-sum]] the total is $2^{64} - 1$, a number with twenty digits — far more rice than the world has ever grown. The same mathematics describes anything that grows by a fixed percentage: money with compound interest, a population with a constant birth rate, or the number of people who have heard a rumour if each tells two others.
:::

::: quiz
How many terms does the sequence $5, 8, 11, \dots, 62$ have?
- [ ] $19$
- [x] $20$
- [ ] $21$
- [ ] $57$
::: solution
The common difference is $3$ and the span is $62 - 5 = 57 = 19 \cdot 3$: $19$ gaps, so $20$ terms. (Check: the $20$th term is $5 + 19 \cdot 3 = 62$.)
:::
:::

## Telescoping sums

Now the general trick from the introduction.

::: theorem Telescoping {#thm-telescoping}
For any numbers $b_1, b_2, \dots, b_{n + 1}$,

$$
(b_2 - b_1) + (b_3 - b_2) + \dots + (b_{n + 1} - b_n) = b_{n + 1} - b_1.
$$ {#eq-telescoping}
:::

::: proof
Each of $b_2, b_3, \dots, b_n$ appears exactly twice: once with $+$ (as the first part of a bracket) and once with $-$ (as the second part of the next bracket), so these cancel. What remains is $+b_{n + 1}$ from the last bracket and $-b_1$ from the first.
:::

::: intuition Climbing stairs
Think of $b_1, b_2, \dots, b_{n+1}$ as your heights above the ground as you climb a staircase, one step at a time. Each bracket $b_{k+1} - b_k$ is the height of one step (negative if that step goes down). However the steps vary, the total of all the step heights is just where you ended minus where you started. You do not need to know anything about the steps in between.
:::

The rule itself is almost obvious; the skill is to **write each term as a difference** $b_{k + 1} - b_k$. Some standard splittings:

$$
\frac{1}{k(k + 1)} = \frac1k - \frac{1}{k + 1}, \qquad \frac{1}{k(k + 2)} = \frac12\left(\frac1k - \frac{1}{k + 2}\right), \qquad k \cdot k! = (k + 1)! - k!.
$$ {#eq-splittings}

Each is checked by working out the right side: for example $\frac1k - \frac{1}{k + 1} = \frac{(k + 1) - k}{k(k + 1)} = \frac{1}{k(k + 1)}$, and $(k + 1)! - k! = k!\,(k + 1 - 1) = k \cdot k!$.

::: widget sequence
a: 1/(n(n + 1))
N: 30
mode: both
limit: 1
caption: The terms $\dfrac{1}{n(n+1)}$ (small dots) and the partial sums $S_n = 1 - \dfrac{1}{n + 1}$. The sums creep up towards $1$ but never reach it: after $n$ terms they fall short by exactly $\dfrac{1}{n + 1}$.
:::

::: example Odd denominators {#ex-odd-denominators}
Calculate $\dfrac{1}{1 \cdot 3} + \dfrac{1}{3 \cdot 5} + \dfrac{1}{5 \cdot 7} + \dots + \dfrac{1}{19 \cdot 21}$.
::: solution
**Idea:** the two factors differ by $2$, so use $\frac{1}{k(k + 2)} = \frac12\left(\frac1k - \frac{1}{k + 2}\right)$.

$$
\frac12\left[\left(1 - \frac13\right) + \left(\frac13 - \frac15\right) + \dots + \left(\frac{1}{19} - \frac{1}{21}\right)\right] = \frac12\left(1 - \frac{1}{21}\right) = \frac12 \cdot \frac{20}{21} = \frac{10}{21}.
$$
:::
:::

::: warning Keep the factor in front
In [[#ex-odd-denominators]], $\frac1k - \frac{1}{k + 2}$ equals $\frac{2}{k(k + 2)}$, not $\frac{1}{k(k + 2)}$. Forgetting the factor $\frac12$ doubles the answer. Always check a splitting by working out the right-hand side, as we did for [[#eq-splittings]], before you rely on it. A second check costs only a moment: put $k = 1$ into both sides. Here $\frac{1}{1 \cdot 3} = \frac13$, and $\frac12\left(1 - \frac13\right) = \frac13$ too, while $1 - \frac13 = \frac23$ is twice too big. A wrong factor shows up at once in a small case.
:::

::: example Square roots that cancel {#ex-roots}
Calculate $\dfrac{1}{\sqrt1 + \sqrt2} + \dfrac{1}{\sqrt2 + \sqrt3} + \dots + \dfrac{1}{\sqrt{99} + \sqrt{100}}$.
::: solution
**Idea:** rationalise each denominator with the difference of squares; each term becomes a difference of square roots.

$$
\frac{1}{\sqrt k + \sqrt{k + 1}} = \frac{\sqrt{k + 1} - \sqrt k}{(\sqrt{k + 1} + \sqrt k)(\sqrt{k + 1} - \sqrt k)} = \frac{\sqrt{k + 1} - \sqrt k}{(k + 1) - k} = \sqrt{k + 1} - \sqrt k.
$$

So the sum is $(\sqrt2 - \sqrt1) + (\sqrt3 - \sqrt2) + \dots + (\sqrt{100} - \sqrt{99}) = \sqrt{100} - \sqrt1 = 10 - 1 = 9$.
:::
:::

### When more than two pieces survive

In [[#ex-odd-denominators]] the denominators jumped by $2$ from one term to the next ($1 \cdot 3$, $3 \cdot 5$, …), so each $-\frac{1}{k + 2}$ met a matching $+\frac{1}{k + 2}$ in the very next bracket. If the denominators are $1 \cdot 3$, $2 \cdot 4$, $3 \cdot 5$, … instead, the cancelling partner is two brackets further on, and **two** pieces survive at each end.

::: example A gap of two {#ex-gap-two}
Calculate $\dfrac{1}{1 \cdot 3} + \dfrac{1}{2 \cdot 4} + \dfrac{1}{3 \cdot 5} + \dots + \dfrac{1}{8 \cdot 10}$.
::: solution
**Idea:** use the same splitting, then write out the first few and last few brackets to see exactly what is left.

$$
\frac12\left[\left(1 - \frac13\right) + \left(\frac12 - \frac14\right) + \left(\frac13 - \frac15\right) + \dots + \left(\frac17 - \frac19\right) + \left(\frac18 - \frac{1}{10}\right)\right].
$$

Every $-\frac{1}{m}$ with $3 \le m \le 8$ is cancelled by the $+\frac1m$ two brackets later. The positive pieces $1$ and $\frac12$ have no partner at the start, and the negative pieces $-\frac19$ and $-\frac{1}{10}$ have none at the end. So the sum is

$$
\frac12\left(1 + \frac12 - \frac19 - \frac{1}{10}\right).
$$

Now $1 + \frac12 = \frac{135}{90}$ and $\frac19 + \frac1{10} = \frac{19}{90}$, so the sum is $\frac12 \cdot \frac{116}{90} = \frac{29}{45}$.
:::
:::

The lesson: when you are not sure what survives, write out the first three and the last three brackets in full. The pattern of cancellation is then easy to see, and you will not lose a piece.

### Telescoping products

The same idea works for products, with division in place of subtraction: in $\frac{b_2}{b_1} \cdot \frac{b_3}{b_2} \cdots \frac{b_{n + 1}}{b_n}$ everything cancels except $\frac{b_{n + 1}}{b_1}$.

::: example A product of differences {#ex-product}
Calculate $\left(1 - \dfrac{1}{2^2}\right)\left(1 - \dfrac{1}{3^2}\right)\left(1 - \dfrac{1}{4^2}\right) \cdots \left(1 - \dfrac{1}{100^2}\right)$.
::: solution
**Idea:** each factor is a difference of squares over a square, and splits into two fractions that telescope separately.

$$
1 - \frac{1}{k^2} = \frac{k^2 - 1}{k^2} = \frac{(k - 1)(k + 1)}{k \cdot k} = \frac{k - 1}{k} \cdot \frac{k + 1}{k}.
$$

So the product is

$$
\left(\frac12 \cdot \frac23 \cdot \frac34 \cdots \frac{99}{100}\right) \cdot \left(\frac32 \cdot \frac43 \cdot \frac54 \cdots \frac{101}{100}\right) = \frac{1}{100} \cdot \frac{101}{2} = \frac{101}{200}.
$$

In the first bracket every numerator cancels the previous denominator, leaving $\frac{1}{100}$; in the second, leaving $\frac{101}{2}$.
:::
:::

::: quiz
What is $\left(1 + \dfrac11\right)\left(1 + \dfrac12\right)\left(1 + \dfrac13\right)\cdots\left(1 + \dfrac19\right)$?
- [ ] $9$
- [x] $10$
- [ ] $\frac{10}{9}$
- [ ] $45$
::: solution
$1 + \frac1k = \frac{k + 1}{k}$, so the product is $\frac21 \cdot \frac32 \cdot \frac43 \cdots \frac{10}{9} = \frac{10}{1} = 10$.
:::
:::

## Bounding with telescoping

Telescoping is also a tool for inequalities: if each term of a sum is **smaller** than a difference $b_{k + 1} - b_k$, the sum is smaller than the telescoped total.

::: example An upper bound {#ex-bound}
Prove that $\dfrac{1}{2^2} + \dfrac{1}{3^2} + \dots + \dfrac{1}{n^2} < 1$ for every $n \ge 2$.
::: solution
**Idea:** $\frac{1}{k^2}$ does not telescope, but it is smaller than $\frac{1}{(k - 1)k}$, which does.

For $k \ge 2$, $k^2 > (k - 1)k$, so

$$
\frac{1}{k^2} < \frac{1}{(k - 1)k} = \frac{1}{k - 1} - \frac1k.
$$

Adding for $k = 2, 3, \dots, n$:

$$
\frac{1}{2^2} + \dots + \frac{1}{n^2} < \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \dots + \left(\frac{1}{n - 1} - \frac1n\right) = 1 - \frac1n < 1.
$$
:::
:::

::: remark How to look for a telescope
Faced with a long sum or product, ask: *can each term be written as (something at $k + 1$) $-$ (the same thing at $k$)?* Fractions with a product of two factors in the denominator, sums of square roots in the denominator, and factorials are the usual suspects. Test your guess on the first two or three terms before trusting it. And if no exact splitting exists, look for a slightly larger or smaller term that does telescope, as in [[#ex-bound]]: that will not give the exact sum, but it is often enough to prove an inequality.
:::

::: history
Geometric sequences are among the oldest mathematics we have. Problem 79 of the Egyptian Rhind papyrus (about 1550 BC) lists seven houses, $49$ cats, $343$ mice, $2401$ ears of spelt and $16\,807$ measures of grain — powers of $7$ — and adds them up. Book IX of Euclid's *Elements* (around 300 BC) contains a rule for summing a geometric sequence. There is a famous story that the young Carl Friedrich Gauss, asked by his teacher to add the numbers from $1$ to $100$, gave the answer $5050$ almost at once by pairing the numbers as in the proof of [[#thm-arithmetic-sum]]; the story is well known, but the details were told long afterwards and may be embellished.
:::

## Where this leads

Arithmetic and geometric series, including sums to infinity such as $1 + \frac12 + \frac14 + \dots = 2$, are in [[sequences-and-proof/arithmetic-sequences]] and [[sequences-and-proof/geometric-sequences]], and the $\sum$ notation in [[sequences-and-proof/sigma-notation]]. Proving formulas for sums by induction is in [[sequences-and-proof/proof-by-induction]], and sequences defined by recurrences in [[olympiad-algebra-2/recurrences]]. Telescoping returns in calculus: the fundamental theorem of calculus is, at heart, a telescoping sum.

::: summary
- Arithmetic sequence: add $d$ each time; $n$th term $a + (n - 1)d$; sum $=$ number of terms $\times$ average of first and last ([[#thm-arithmetic-sum]]). Count terms carefully: $\frac{\ell - a}{d} + 1$.
- $1 + 2 + \dots + n = \frac{n(n + 1)}{2}$ and $1 + 3 + \dots + (2n - 1) = n^2$.
- Geometric sequence: multiply by $r$ each time; $a + ar + \dots + ar^{n - 1} = \frac{a(r^n - 1)}{r - 1}$ ([[#thm-geometric-sum]]).
- Telescoping: $(b_2 - b_1) + \dots + (b_{n + 1} - b_n) = b_{n + 1} - b_1$ ([[#thm-telescoping]]). The skill is writing each term as a difference, e.g. $\frac{1}{k(k + 1)} = \frac1k - \frac{1}{k + 1}$.
- Products telescope too, with ratios in place of differences.
- To bound a sum, compare each term with a difference that telescopes.
:::

## Exercises

::: exercise An arithmetic sum {level=1 check="610"}
Find $2 + 5 + 8 + \dots + 59$.
::: solution
The common difference is $3$, so there are $\frac{59 - 2}{3} + 1 = 20$ terms. The sum is $20 \cdot \frac{2 + 59}{2} = 10 \cdot 61 = 610$.
:::
:::

::: exercise A geometric sum {level=1 check="1093"}
Find $1 + 3 + 9 + 27 + \dots + 3^6$.
::: solution
There are $7$ terms with $a = 1$, $r = 3$, so the sum is $\frac{3^7 - 1}{3 - 1} = \frac{2186}{2} = 1093$.
:::
:::

::: exercise Starting later {level=2 check="2/5"}
Calculate $\dfrac{1}{2 \cdot 3} + \dfrac{1}{3 \cdot 4} + \dots + \dfrac{1}{9 \cdot 10}$.
::: solution
**Idea:** the same splitting as in the introduction, starting at $k = 2$.

$\left(\frac12 - \frac13\right) + \left(\frac13 - \frac14\right) + \dots + \left(\frac19 - \frac{1}{10}\right) = \frac12 - \frac{1}{10} = \frac{2}{5}$.
:::
:::

::: exercise Roots again {level=2 check="8"}
Calculate $\displaystyle \sum_{k=1}^{80} \frac{1}{\sqrt{k} + \sqrt{k + 1}}$.
::: solution
**Idea:** as in [[#ex-roots]], each term equals $\sqrt{k + 1} - \sqrt k$.

The sum telescopes to $\sqrt{81} - \sqrt{1} = 9 - 1 = 8$.
:::
:::

::: exercise A growing product {level=2 check="100"}
Calculate $\left(1 + \dfrac11\right)\left(1 + \dfrac12\right)\cdots\left(1 + \dfrac{1}{99}\right)$.
::: solution
**Idea:** a telescoping product. $1 + \frac1k = \frac{k + 1}{k}$, so the product is $\frac21 \cdot \frac32 \cdots \frac{100}{99} = 100$.
:::
:::

::: exercise Three factors {level=3 check="11/45"}
Calculate $\dfrac{1}{1 \cdot 2 \cdot 3} + \dfrac{1}{2 \cdot 3 \cdot 4} + \dots + \dfrac{1}{8 \cdot 9 \cdot 10}$.
::: hint
Show that $\dfrac{1}{k(k + 1)(k + 2)} = \dfrac12\left(\dfrac{1}{k(k + 1)} - \dfrac{1}{(k + 1)(k + 2)}\right)$.
:::
::: solution
**Idea:** split into a difference of two terms of the *same shape*, one step apart.

Check the hint: $\frac{1}{k(k + 1)} - \frac{1}{(k + 1)(k + 2)} = \frac{(k + 2) - k}{k(k + 1)(k + 2)} = \frac{2}{k(k + 1)(k + 2)}$, so with the factor $\frac12$ it is right. The sum telescopes:

$$
\frac12\left(\frac{1}{1 \cdot 2} - \frac{1}{9 \cdot 10}\right) = \frac12\left(\frac12 - \frac{1}{90}\right) = \frac12 \cdot \frac{44}{90} = \frac{11}{45}.
$$
:::
:::

::: exercise Factorials {level=3 check="3628799"}
Calculate $1 \cdot 1! + 2 \cdot 2! + 3 \cdot 3! + \dots + 9 \cdot 9!$.
::: hint
$k \cdot k! = (k + 1)! - k!$.
:::
::: solution
**Idea:** each term is a difference of consecutive factorials ([[#eq-splittings]]).

$(2! - 1!) + (3! - 2!) + \dots + (10! - 9!) = 10! - 1! = 3\,628\,800 - 1 = 3\,628\,799$.
:::
:::

::: exercise A lower bound {level=3}
Prove that $\dfrac{1}{1^2} + \dfrac{1}{2^2} + \dots + \dfrac{1}{n^2} > \dfrac{3}{2} - \dfrac{1}{n + 1}$ for every $n \ge 2$.
::: hint
Compare $\frac{1}{k^2}$ with $\frac{1}{k(k + 1)}$.
:::
::: solution
**Idea:** the mirror image of [[#ex-bound]]: now compare each term with something smaller that telescopes.

For $k \ge 1$, $k^2 < k(k + 1)$, so $\frac{1}{k^2} > \frac{1}{k(k + 1)} = \frac1k - \frac{1}{k + 1}$. Keep the first term $1$ as it is and use the bound for $k = 2, \dots, n$ (there is at least one such $k$, since $n \ge 2$, so the inequality is strict):

$$
1 + \frac{1}{2^2} + \dots + \frac{1}{n^2} > 1 + \left(\frac12 - \frac13\right) + \dots + \left(\frac1n - \frac{1}{n + 1}\right) = 1 + \frac12 - \frac{1}{n + 1} = \frac32 - \frac{1}{n + 1}.
$$
:::
:::

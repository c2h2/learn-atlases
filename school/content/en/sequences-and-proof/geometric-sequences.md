Fold a sheet of paper in half, and it is $2$ layers thick. Fold it again and it is $4$ layers, then $8$, $16$, $32$. If you could fold it $42$ times, the stack would be thicker than the distance from the Earth to the Moon. Now walk towards a wall: first half the distance, then half of what is left, then half again. You take infinitely many steps, yet the total distance you walk is finite — it is just the distance to the wall.

Both stories are about **geometric sequences**, in which each term is the previous one multiplied by a fixed number. When that number is bigger than $1$, the terms grow explosively; when it lies between $-1$ and $1$, they shrink so fast that their sum settles down to a finite value. This lesson finds the $n$th term and the sum of a geometric sequence, and shows when and why an infinite series has a sum.

## Common ratio and nth term

::: definition Geometric sequence {#def-geometric}
A sequence is **geometric** (a **geometric progression**, or GP) if each term is the previous term multiplied by a fixed non-zero number $r$, the **common ratio**:

$$
u_{n+1} = r\,u_n \quad\text{for every } n.
$$

With first term $a \ne 0$, the sequence is $a,\ ar,\ ar^2,\ ar^3, \ldots$ The sum of terms of a geometric sequence is a **geometric series**.
:::

To test whether a list is geometric, *divide* each term by the one before: the sequence is geometric exactly when all these ratios are equal. For example $3, 6, 12, 24$ has ratio $2$; $80, 20, 5, 1.25$ has ratio $\tfrac14$; and $5, -10, 20, -40$ has ratio $-2$, so its terms alternate in sign. The ratio of $2, 6, 12, 20$ changes ($3$, then $2$, then $\tfrac53$), so it is not geometric.

::: theorem The nth term of a geometric sequence {#thm-nth}
The geometric sequence with first term $a$ and common ratio $r$ has $n$th term

$$
u_n = ar^{n-1}.
$$ {#eq-nth}
:::

::: proof
For $n = 1$ the formula gives $ar^0 = a$, the first term. Each step from one term to the next multiplies by $r$, and going from $u_1$ to $u_n$ takes $n - 1$ steps, so $u_n = a \times r \times r \times \cdots \times r$ with $n - 1$ factors $r$, that is $u_n = ar^{n-1}$.
:::

The formula has the same shape as the compound-interest formula of [[ratio-and-proportion/compound-interest]]: £$500$ invested at $4\%$ a year grows to $500 \times 1.04^{n}$ after $n$ years, and the values at the start of each year, $500, 520, 540.80, \ldots$, form a geometric sequence with ratio $1.04$.

::: widget sequence
a: A*r^(n-1)
N: 20
mode: terms
sliders: A=4:1:10:1; r=0.5:-1.5:1.5:0.05
caption: The terms of $u_n = Ar^{n-1}$. Try $r = 1.2$ (growth), $r = 0.8$ (decay towards $0$), $r = -0.8$ (alternating and shrinking) and $r = -1.2$ (alternating and growing). Only when $-1 < r < 1$ do the terms die away.
:::

::: example Finding terms {#ex-terms}
A geometric sequence begins $3, 6, 12, 24, \ldots$ Find (a) its $10$th term and (b) the first term that is greater than $10\,000$.
::: solution
(a) $a = 3$ and $r = 2$, so $u_{10} = 3 \times 2^9 = 3 \times 512 = 1536$.

(b) We need $3 \times 2^{n-1} > 10\,000$, that is $2^{n-1} > 3333.3\ldots$ Since $2^{11} = 2048$ and $2^{12} = 4096$, the smallest possible value of $n - 1$ is $12$, so $n = 13$. The $13$th term, $3 \times 4096 = 12\,288$, is the first above $10\,000$.
:::
:::

::: example Two terms given {#ex-two-terms}
The $3$rd term of a geometric sequence is $12$ and the $6$th term is $-96$. Find the first term and the common ratio.
::: solution
By [[#thm-nth]], $ar^2 = 12$ and $ar^5 = -96$. Dividing the second equation by the first cancels $a$:

$$
\frac{ar^5}{ar^2} = r^3 = \frac{-96}{12} = -8, \qquad\text{so } r = -2.
$$

Then $a = \dfrac{12}{r^2} = \dfrac{12}{4} = 3$. The sequence is $3, -6, 12, -24, 48, -96, \ldots$, and the $6$th term is indeed $-96$.
:::
:::

When the unknown is the position $n$ and the numbers are not powers you know, take logarithms, as in [[exponentials-and-logarithms/logarithms]].

::: example Using logarithms {#ex-logs}
The sequence $5, 7.5, 11.25, \ldots$ is geometric. Which is the first term greater than $1000$?
::: solution
$a = 5$ and $r = \dfrac{7.5}{5} = 1.5$. We need $5 \times 1.5^{n-1} > 1000$, so $1.5^{n-1} > 200$. Taking logarithms of both sides (the logarithm is an increasing function, so the inequality keeps its direction):

$$
(n-1)\ln 1.5 > \ln 200 \quad\Longrightarrow\quad n - 1 > \frac{\ln 200}{\ln 1.5} = 13.07\ldots
$$

So $n - 1 \ge 14$ and $n = 15$. Check: $u_{14} = 5 \times 1.5^{13} \approx 973$ and $u_{15} = 5 \times 1.5^{14} \approx 1460$.
:::
:::

::: warning Dividing by a negative logarithm
If $0 < r < 1$, then $\ln r$ is negative, and dividing an inequality by a negative number reverses it. For example, $0.9^n < 0.1$ gives $n\ln 0.9 < \ln 0.1$ and so $n > \dfrac{\ln 0.1}{\ln 0.9} = 21.85\ldots$ — note the sign *changes* from $<$ to $>$. A quick sense-check saves you: the terms of $0.9^n$ get smaller as $n$ grows, so "small enough" must mean "$n$ large enough".
:::

::: quiz
The $n$th term of a geometric sequence is $u_n = 2 \times 3^{n-1}$. What is $\dfrac{u_{8}}{u_{5}}$?
- [ ] $3$
- [ ] $9$
- [x] $27$
- [ ] $54$
::: solution
$\dfrac{u_8}{u_5} = \dfrac{2 \times 3^7}{2 \times 3^4} = 3^3 = 27$. Three steps of multiplying by $3$ take the $5$th term to the $8$th.
:::
:::

## The sum of a geometric series

To add up $S_n = a + ar + ar^2 + \cdots + ar^{n-1}$, there is a trick as neat as the forwards-and-backwards trick for arithmetic series: multiply by $r$ and subtract.

::: theorem Sum of a geometric series {#thm-sum}
For $r \ne 1$, the sum of the first $n$ terms of the geometric sequence with first term $a$ and common ratio $r$ is

$$
S_n = \frac{a(1 - r^n)}{1 - r} = \frac{a(r^n - 1)}{r - 1}.
$$ {#eq-sum}

(When $r = 1$ every term is $a$ and $S_n = na$.)
:::

::: proof
Write the sum, and the same sum multiplied by $r$, with like terms lined up:

$$
\begin{aligned}
S_n &= a + ar + ar^2 + \cdots + ar^{n-1}, \\
rS_n &= \phantom{a + {}} ar + ar^2 + \cdots + ar^{n-1} + ar^n.
\end{aligned}
$$

Every term except the first of the top line and the last of the bottom line appears in both, so subtracting the second line from the first leaves

$$
S_n - rS_n = a - ar^n, \qquad\text{that is}\qquad (1 - r)S_n = a(1 - r^n).
$$

Since $r \ne 1$, we may divide by $1 - r$ to get $S_n = \dfrac{a(1 - r^n)}{1 - r}$. Multiplying the top and bottom by $-1$ gives the second form.
:::

The two forms are equal; it is convenient to use the second when $r > 1$, so that the top and bottom are both positive.

::: example Doubling grains {#ex-chessboard}
An old puzzle puts $1$ grain of rice on the first square of a chessboard, $2$ on the second, $4$ on the third, doubling each time. How many grains are on the whole board of $64$ squares?
::: solution
This is a geometric series with $a = 1$, $r = 2$, $n = 64$. By [[#eq-sum]],

$$
S_{64} = \frac{1 \times (2^{64} - 1)}{2 - 1} = 2^{64} - 1 = 18\,446\,744\,073\,709\,551\,615.
$$

That is about $1.8 \times 10^{19}$ grains — many hundreds of times the world's yearly rice harvest. Notice that the total, $2^{64} - 1$, is just one less than the number on the next square would be.
:::
:::

::: example A savings plan {#ex-savings}
At the start of each year Sam puts £$1000$ into an account that pays $4\%$ interest a year, added at the end of each year. How much is in the account at the end of $10$ years, to the nearest penny?
::: solution
The deposit made at the start of the last year earns interest once and is worth $1000 \times 1.04$ at the end. The deposit made a year earlier earns interest twice, and is worth $1000 \times 1.04^2$, and so on back to the first deposit, which earns interest $10$ times. So the total is

$$
1000 \times 1.04 + 1000 \times 1.04^2 + \cdots + 1000 \times 1.04^{10}.
$$

This is a geometric series with $a = 1040$, $r = 1.04$, $n = 10$:

$$
S_{10} = \frac{1040(1.04^{10} - 1)}{1.04 - 1} = \frac{1040 \times 0.480244\ldots}{0.04} = 12\,486.35\ldots
$$

so the account holds £$12\,486.35$. Sam paid in £$10\,000$, so about £$2486$ of it is interest.
:::
:::

::: warning Which power?
In $u_n = ar^{n-1}$ only $r$ is raised to the power: $3 \times 2^{9}$ is $1536$, not $(3 \times 2)^9 = 6^9$. Brackets in a calculator matter too: type `3*2^9`, never `(3*2)^9`. And in the sum formula the power is $n$, not $n - 1$: the sum of $n$ terms contains $r^n$, one more than the last term's power.
:::

### Arithmetic or geometric?

A fixed *amount* added each time gives an arithmetic sequence; a fixed *percentage* change gives a geometric one, because increasing by $p\%$ means multiplying by $1 + \dfrac{p}{100}$. In the long run geometric growth always overtakes arithmetic growth, however generous the fixed amount, because the amount added by a geometric sequence keeps getting bigger.

::: example Two pay schemes {#ex-pay}
A company offers a starting salary of £$24\,000$ a year with a choice of rise: either £$1500$ more each year (scheme A) or $5\%$ more each year (scheme B). In which year is the salary under scheme B first higher than under scheme A?
::: solution
In year $n$, scheme A pays $24\,000 + 1500(n - 1)$ (arithmetic, $d = 1500$) and scheme B pays $24\,000 \times 1.05^{n-1}$ (geometric, $r = 1.05$). The inequality $24\,000 \times 1.05^{n-1} > 24\,000 + 1500(n-1)$ mixes a power and a linear term, so it cannot be solved by logarithms alone; work through the years instead, starting where the two are likely to be close:

| year $n$ | scheme A (£) | scheme B (£) |
|---|---|---|
| $9$ | $36\,000$ | $35\,458.93$ |
| $10$ | $37\,500$ | $37\,231.88$ |
| $11$ | $39\,000$ | $39\,093.47$ |

So scheme B first pays more in year $11$. Scheme A is ahead for the first ten years, though, so over a short career it pays more in total; the gap reverses only later, and then grows faster and faster.
:::
:::

## Sums to infinity

Add up $1 + \tfrac12 + \tfrac14 + \tfrac18 + \cdots$ term by term: the partial sums are $1, 1.5, 1.75, 1.875, 1.9375, \ldots$ They get closer and closer to $2$ without ever passing it. By [[#thm-sum]],

$$
S_n = \frac{1 - \left(\tfrac12\right)^n}{1 - \tfrac12} = 2 - 2\left(\tfrac12\right)^n = 2 - \left(\tfrac12\right)^{n-1},
$$

and since $\left(\tfrac12\right)^{n-1}$ becomes as small as we like as $n$ grows, $S_n$ gets as close to $2$ as we like. We say the series **converges** and that its **sum to infinity** is $2$.

::: definition Convergence and sum to infinity {#def-sum-infinity}
An infinite series $u_1 + u_2 + u_3 + \cdots$ **converges** if its partial sums $S_n = u_1 + \cdots + u_n$ get as close as we like to a fixed number $S$ as $n$ grows (they tend to the **limit** $S$). Then $S$ is called the **sum to infinity**, written $S_\infty$. A series that does not converge is said to **diverge**.
:::

::: widget sequence
a: (1/2)^(n-1)
N: 20
mode: sums
limit: 2
epsilon: 0.1
caption: The partial sums of $1 + \tfrac12 + \tfrac14 + \cdots$ approach $2$. The shaded band is $2 \pm \varepsilon$. Make $\varepsilon$ smaller with its slider: however narrow the band, from some term on every partial sum lies inside it. That is what convergence means.
:::

::: theorem Sum to infinity of a geometric series {#thm-infinity}
If $-1 < r < 1$ (that is, $|r| < 1$), the geometric series $a + ar + ar^2 + \cdots$ converges, and

$$
S_\infty = \frac{a}{1 - r}.
$$ {#eq-infinity}

If $|r| \ge 1$ (and $a \ne 0$), the series diverges.
:::

::: proof
By [[#thm-sum]],

$$
S_n = \frac{a(1 - r^n)}{1 - r} = \frac{a}{1 - r} - \frac{a}{1 - r}\,r^n.
$$

When $|r| < 1$, the powers $r^n$ tend to $0$: each multiplication by $r$ shrinks the size by the factor $|r| < 1$, and repeated shrinking by a fixed factor brings the size below any positive number you choose. (For example $|r|^n < 0.000001$ as soon as $n > \dfrac{\ln 0.000001}{\ln|r|}$.) So the second term tends to $0$, and $S_n$ tends to $\dfrac{a}{1-r}$.

When $|r| \ge 1$, the terms $ar^{n-1}$ do not get small: their size $|a||r|^{n-1}$ is at least $|a|$. Adding a term of size at least $|a|$ changes the partial sum by at least $|a|$ every time, so the partial sums cannot settle down near any single number, and the series diverges.
:::

::: intuition Cutting a square
Take a square of area $1$. Cut it in half and keep one half: area $\tfrac12$. Cut the other half in half and keep a piece: $\tfrac14$. Carry on, always halving what is left. The pieces you keep, $\tfrac12 + \tfrac14 + \tfrac18 + \cdots$, fill more and more of the square, and nothing outside the square is ever used, so their total is the whole area, $1$. This agrees with [[#eq-infinity]]: $\dfrac{1/2}{1 - 1/2} = 1$.
:::

::: example A recurring decimal {#ex-recurring}
Write $0.\dot2\dot7 = 0.272727\ldots$ as a fraction in its lowest terms.
::: solution
$0.272727\ldots = 0.27 + 0.0027 + 0.000027 + \cdots$, a geometric series with $a = 0.27$ and $r = 0.01$. Since $|r| < 1$,

$$
S_\infty = \frac{0.27}{1 - 0.01} = \frac{0.27}{0.99} = \frac{27}{99} = \frac{3}{11}.
$$

Check: $3 \div 11 = 0.272727\ldots$
:::
:::

::: example A bouncing ball {#ex-ball}
A ball is dropped from a height of $2$ m. Each time it hits the ground it bounces back up to $\tfrac34$ of the height it fell from. Assuming it bounces for ever, find the total distance it travels.
::: solution
It first falls $2$ m. Then it rises $1.5$ m and falls $1.5$ m, rises $1.125$ m and falls $1.125$ m, and so on. The heights of the bounces, $1.5, 1.125, \ldots$, form a geometric series with $a = 1.5$ and $r = 0.75$, with sum to infinity

$$
\frac{1.5}{1 - 0.75} = \frac{1.5}{0.25} = 6.
$$

Each bounce is travelled twice (up and down), so the total distance is $2 + 2 \times 6 = 14$ m.

(A real ball stops after finitely many bounces, so it travels a little less than $14$ m; the infinite series is an idealised model.)
:::
:::

::: remark Infinitely many steps, finite distance
The walk to the wall at the start of this lesson is the same series: if the wall is $1$ m away, the steps are $\tfrac12, \tfrac14, \tfrac18, \ldots$ m, with sum to infinity $1$ m. The Greek philosopher Zeno of Elea posed puzzles of this kind, suggesting that a runner could never finish a race because there would always be another half-way point to reach. Sums to infinity resolve the puzzle: infinitely many distances can have a finite total, and if each step takes a time proportional to its length, the times add up to a finite total too.
:::

::: example Using the sum to infinity {#ex-find-r}
A geometric series has first term $12$ and sum to infinity $30$. Find the common ratio and the sum of the first $5$ terms.
::: solution
$\dfrac{12}{1 - r} = 30$, so $1 - r = 0.4$ and $r = 0.6$. (This lies between $-1$ and $1$, as it must.) Then

$$
S_5 = \frac{12(1 - 0.6^5)}{1 - 0.6} = 30(1 - 0.07776) = 30 \times 0.92224 = 27.6672.
$$
:::
:::

::: warning Only when |r| < 1
The formula $\dfrac{a}{1-r}$ gives a number for any $r \ne 1$, but it is a sum only when $|r| < 1$. For $1 + 2 + 4 + 8 + \cdots$ it would give $\dfrac{1}{1 - 2} = -1$, which is nonsense: the partial sums grow without limit. Always check $|r| < 1$ before writing $S_\infty$. Also, an arithmetic series (with $d \ne 0$) never has a sum to infinity.
:::

::: quiz
Which of these geometric series have a sum to infinity?
- [x] $8 - 4 + 2 - 1 + \cdots$
- [ ] $1 + 1.1 + 1.21 + \cdots$
- [x] $100 + 99 + 98.01 + \cdots$
- [ ] $1 - 1 + 1 - 1 + \cdots$
::: solution
The ratios are $-\tfrac12$, $1.1$, $0.99$ and $-1$. Only $|-\tfrac12| < 1$ and $|0.99| < 1$ qualify; their sums are $\dfrac{8}{1.5} = \dfrac{16}{3}$ and $\dfrac{100}{0.01} = 10\,000$. The last series has partial sums $1, 0, 1, 0, \ldots$, which never settle, so it diverges even though its terms stay small.
:::
:::

::: application Paying off a loan
A loan is repaid in equal monthly instalments while interest is charged on what is still owed. Working out the instalment means adding up a geometric series: if £$P$ is borrowed at a monthly interest rate $i$ and repaid with $n$ payments of £$M$, the amount owed after the last payment is $P(1+i)^n - M\bigl(1 + (1+i) + \cdots + (1+i)^{n-1}\bigr)$, and setting this to zero gives $M = \dfrac{Pi(1+i)^n}{(1+i)^n - 1}$. Every mortgage calculator uses this formula.
:::

::: history
Geometric sequences appear in one of the oldest mathematical texts. Problem 79 of the Egyptian Rhind papyrus (copied by the scribe Ahmes around 1550 BC) lists $7$ houses, $49$ cats, $343$ mice, $2401$ ears of spelt and $16\,807$ measures of grain, and adds them to get $19\,607$. Euclid's *Elements* (about 300 BC) contains a rule for summing a geometric progression, and Archimedes, in *The Quadrature of the Parabola*, used the sum $1 + \tfrac14 + \tfrac1{16} + \cdots = \tfrac43$ to find the area of a parabolic segment — one of the first infinite series ever summed.
:::

## Where this leads

[[sequences-and-proof/sigma-notation]] writes geometric series compactly as $\sum_{r=1}^{n} ar^{r-1}$ — careful, the letter $r$ is then doing two jobs, so the ratio is often renamed. The binomial expansion of $(1 + x)^{-1}$ in [[sequences-and-proof/binomial-expansion]] turns out to be the geometric series $1 - x + x^2 - \cdots$, valid for $|x| < 1$. In [[exponentials-and-logarithms/exponential-growth]] the terms $ar^{n-1}$ become the continuous function $ab^x$, and at university the question of which infinite series converge becomes a whole subject.

::: summary
- A geometric sequence has a common ratio $r$: $u_{n+1} = ru_n$; its $n$th term is $u_n = ar^{n-1}$.
- To find $a$ and $r$ from two terms, divide one equation by the other to cancel $a$.
- To find an unknown position $n$, take logarithms; reverse the inequality if you divide by a negative logarithm.
- The sum of the first $n$ terms is $S_n = \dfrac{a(1 - r^n)}{1 - r}$ for $r \ne 1$, proved by subtracting $rS_n$ from $S_n$.
- If $|r| < 1$ the series converges and $S_\infty = \dfrac{a}{1 - r}$; if $|r| \ge 1$ it diverges.
- Recurring decimals, bouncing balls, savings and loans are all geometric series.
:::

## Exercises

::: exercise An eighth term {level=1 check="4374"}
Find the $8$th term of the geometric sequence $2, 6, 18, 54, \ldots$
::: solution
$a = 2$ and $r = 3$, so $u_8 = 2 \times 3^7 = 2 \times 2187 = 4374$.
:::
:::

::: exercise A sum to infinity {level=1 check="18"}
Find the sum to infinity of the series $12 + 4 + \dfrac43 + \cdots$
::: solution
$a = 12$ and $r = \dfrac{4}{12} = \dfrac13$, which lies between $-1$ and $1$. So $S_\infty = \dfrac{12}{1 - \frac13} = \dfrac{12}{2/3} = 18$.
:::
:::

::: exercise A recurring decimal {level=1 check="5/11"}
Use a geometric series to write $0.454545\ldots$ as a fraction in its lowest terms.
::: solution
$0.45 + 0.0045 + 0.000045 + \cdots$ has $a = 0.45$ and $r = 0.01$, so the sum is $\dfrac{0.45}{0.99} = \dfrac{45}{99} = \dfrac{5}{11}$.
:::
:::

::: exercise An alternating series {level=2 check="-341"}
Find the sum of the first $10$ terms of the geometric series $1 - 2 + 4 - 8 + \cdots$
::: solution
$a = 1$, $r = -2$, $n = 10$:

$$
S_{10} = \frac{1 - (-2)^{10}}{1 - (-2)} = \frac{1 - 1024}{3} = \frac{-1023}{3} = -341.
$$
:::
:::

::: exercise Ratio from the sum to infinity {level=2 check="9"}
A geometric series has second term $6$ and sum to infinity $27$. Show that there are two possible values of the common ratio, and find the first term in the case $r > \tfrac12$.
::: solution
$ar = 6$ and $\dfrac{a}{1 - r} = 27$, so $a = 27(1 - r)$. Substituting, $27r(1 - r) = 6$, so $27r^2 - 27r + 6 = 0$, or $9r^2 - 9r + 2 = 0$. This factorises as $(3r - 1)(3r - 2) = 0$, giving $r = \dfrac13$ or $r = \dfrac23$ (both have $|r| < 1$). With $r = \dfrac23$, $a = 27 \times \dfrac13 = 9$. (With $r = \dfrac13$, $a = 18$.)
:::
:::

::: exercise Getting close to the limit {level=2 check="13"}
The geometric series $3 + 3(0.8) + 3(0.8)^2 + \cdots$ has sum to infinity $15$. Find the smallest number of terms whose sum exceeds $14$.
::: solution
$S_n = \dfrac{3(1 - 0.8^n)}{0.2} = 15(1 - 0.8^n)$. We need $15(1 - 0.8^n) > 14$, so $0.8^n < \dfrac{1}{15}$. Taking logarithms, $n\ln 0.8 < -\ln 15$; dividing by the negative number $\ln 0.8$ reverses the inequality:

$$
n > \frac{-\ln 15}{\ln 0.8} = 12.1\ldots
$$

So $n = 13$. Check: $S_{12} \approx 13.97$ and $S_{13} \approx 14.18$.
:::
:::

::: exercise Three terms with an unknown {level=3 check="64"}
The first three terms of a geometric sequence are $k + 4$, $k$ and $2k - 15$, where $k$ is a positive constant. Find $k$, and hence find the sum to infinity of the series.
::: hint
For three consecutive terms of a geometric sequence, the ratio of the second to the first equals the ratio of the third to the second.
:::
::: solution
Equal ratios give $\dfrac{k}{k + 4} = \dfrac{2k - 15}{k}$, so $k^2 = (k + 4)(2k - 15) = 2k^2 - 7k - 60$. Rearranging, $k^2 - 7k - 60 = 0$, so $(k - 12)(k + 5) = 0$ and, since $k > 0$, $k = 12$. The terms are $16, 12, 9$, with $r = \dfrac34$, so

$$
S_\infty = \frac{16}{1 - \frac34} = 64.
$$
:::
:::

::: exercise Another bouncing ball {level=3 check="20"}
A ball is dropped from a height of $5$ m, and after each bounce it rises to $60\%$ of the height it fell from. Assuming it bounces for ever, find the total distance travelled.
::: hint
Separate the first fall from the up-and-down bounces.
:::
::: solution
The first fall is $5$ m. The rises are $3, 1.8, 1.08, \ldots$ m, a geometric series with sum $\dfrac{3}{1 - 0.6} = 7.5$ m, and the ball falls the same distance after each rise. The total is $5 + 2 \times 7.5 = 20$ m.
:::
:::

::: exercise How far from the sum? {level=3 check="11"}
(a) Show that for $|r| < 1$, $S_\infty - S_n = \dfrac{ar^n}{1 - r}$. (b) Hence find the least $n$ for which the sum of the first $n$ terms of $1 + \tfrac12 + \tfrac14 + \cdots$ is within $0.001$ of $2$.
::: hint
Subtract the two formulas and simplify.
:::
::: solution
(a) $S_\infty - S_n = \dfrac{a}{1 - r} - \dfrac{a(1 - r^n)}{1 - r} = \dfrac{a - a + ar^n}{1 - r} = \dfrac{ar^n}{1 - r}$.

(b) With $a = 1$, $r = \tfrac12$, the difference is $\dfrac{(1/2)^n}{1/2} = 2\left(\tfrac12\right)^n$. We need $2\left(\tfrac12\right)^n < 0.001$, that is $2^n > 2000$. Since $2^{10} = 1024$ and $2^{11} = 2048$, the least $n$ is $11$.
:::
:::

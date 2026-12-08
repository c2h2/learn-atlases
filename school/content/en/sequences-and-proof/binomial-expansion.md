You know how to expand $(a + b)^2 = a^2 + 2ab + b^2$. Multiplying by $a + b$ once more gives $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$, and once more $(a+b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$. Expanding $(a + b)^{10}$ the same way would take a page of careful algebra. But look at the numbers in front of the terms: $1, 2, 1$, then $1, 3, 3, 1$, then $1, 4, 6, 4, 1$. They follow a pattern that has fascinated mathematicians in India, Persia, China and Europe for a thousand years.

This lesson explains that pattern — **Pascal's triangle** — and the formula behind it, the **combinations** $\binom{n}{r}$. Together they give the **binomial theorem**, which expands $(a + b)^n$ in one line for any positive whole number $n$, finds a single coefficient without expanding the rest, and gives quick approximations to powers such as $1.02^{8}$. At the end we meet Newton's extension of the theorem to negative and fractional powers.

## Pascal's triangle

Write out the coefficients of $(a + b)^n$ for $n = 0, 1, 2, \ldots$ in rows, each row centred under the one before:

$$
\begin{array}{ccccccccccc}
 & & & & & 1 & & & & & \\
 & & & & 1 & & 1 & & & & \\
 & & & 1 & & 2 & & 1 & & & \\
 & & 1 & & 3 & & 3 & & 1 & & \\
 & 1 & & 4 & & 6 & & 4 & & 1 & \\
1 & & 5 & & 10 & & 10 & & 5 & & 1
\end{array}
$$

::: definition Pascal's triangle {#def-pascal}
**Pascal's triangle** is the triangular array of numbers in which row $0$ is the single number $1$, every row starts and ends with $1$, and every other number is the sum of the two numbers diagonally above it. The rows are numbered $n = 0, 1, 2, \ldots$, and the entries in row $n$ are numbered $r = 0, 1, \ldots, n$ from the left.
:::

Why do the coefficients of $(a+b)^n$ follow this rule? Expand one step: $(a + b)^4 = (a + b)(a + b)^3 = a(a + b)^3 + b(a + b)^3$. Multiplying $a^3 + 3a^2b + 3ab^2 + b^3$ by $a$ and by $b$ and lining up like terms:

$$
\begin{aligned}
a(a+b)^3 &= a^4 + 3a^3b + 3a^2b^2 + \phantom{1}ab^3, \\
b(a+b)^3 &= \phantom{a^4 + {}} \phantom{3}a^3b + 3a^2b^2 + 3ab^3 + b^4.
\end{aligned}
$$

Each coefficient of $(a + b)^4$ is the sum of two neighbouring coefficients of $(a+b)^3$: $1, 1 + 3, 3 + 3, 3 + 1, 1$, that is $1, 4, 6, 4, 1$. The same happens at every step, so the coefficients are exactly the rows of Pascal's triangle.

::: widget pascal
rows: 16
mod: 2
caption: Pascal's triangle with the odd entries coloured differently from the even ones. Hover over an entry to see it as a sum of the two above. Look at the pattern of odd entries: triangles inside triangles (the Sierpiński triangle). Change the modulus to $3$ or $5$ to colour by remainders instead.
:::

::: example Expanding with the triangle {#ex-triangle}
Expand $(2 + x)^4$.
::: solution
Row $4$ of the triangle is $1, 4, 6, 4, 1$. With $a = 2$ and $b = x$, the powers of $2$ go down from $2^4$ while the powers of $x$ go up from $x^0$:

$$
\begin{aligned}
(2 + x)^4 &= 1 \cdot 2^4 + 4 \cdot 2^3x + 6 \cdot 2^2x^2 + 4 \cdot 2x^3 + 1 \cdot x^4 \\
&= 16 + 32x + 24x^2 + 8x^3 + x^4.
\end{aligned}
$$

Check by putting $x = 1$: the left side is $3^4 = 81$ and the right is $16 + 32 + 24 + 8 + 1 = 81$.
:::
:::

## Factorials and combinations

For large $n$, building the triangle row by row is slow. We need a formula for the $r$th entry of row $n$, and it comes from counting.

::: definition Factorial and combinations {#def-ncr}
For a positive whole number $n$, **$n$ factorial** is $n! = n \times (n-1) \times \cdots \times 2 \times 1$, and $0! = 1$. For whole numbers $0 \le r \le n$, the number of **combinations** of $r$ objects from $n$ is

$$
\binom{n}{r} = {}^nC_r = \frac{n!}{r!\,(n-r)!}.
$$ {#eq-ncr}

It is read "$n$ choose $r$".
:::

For example, $5! = 120$ and $\binom{5}{2} = \dfrac{120}{2 \times 6} = 10$. In practice cancel first: $\dbinom{10}{3} = \dfrac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$ — the top has $r$ factors counting down from $n$, the bottom is $r!$. The definition $0! = 1$ makes the formula give $\binom{n}{0} = \binom{n}{n} = 1$, the $1$s at the ends of each row. Calculators have an ${}^nC_r$ key.

::: theorem Counting selections {#thm-choose}
The number of ways to choose $r$ objects from $n$ different objects, when the order of choosing does not matter, is $\dbinom{n}{r} = \dfrac{n!}{r!\,(n-r)!}$.
:::

::: proof
First count *ordered* choices: the first object can be any of $n$, the second any of the remaining $n - 1$, and so on down to the $r$th, which can be any of $n - r + 1$. That gives

$$
n(n-1)\cdots(n - r + 1) = \frac{n!}{(n-r)!}
$$

ordered choices. Each unordered selection of $r$ objects appears among these many times, once for each order in which its $r$ objects can be listed, and there are $r!$ such orders (by the same argument with $n = r$). So the number of unordered selections is $\dfrac{n!}{(n-r)!} \div r! = \dfrac{n!}{r!\,(n-r)!}$.
:::

So $\binom{5}{2} = 10$ is the number of ways to pick $2$ of $5$ friends to share a car, and $\binom{49}{6} = 13\,983\,816$ is the number of ways to choose $6$ numbers from $49$. Counting like this is studied further in [[olympiad-combinatorics-1/permutations-and-combinations]].

::: theorem Symmetry and Pascal's rule {#thm-pascal-rule}
For $1 \le r \le n - 1$,

$$
\binom{n}{r} = \binom{n}{n-r} \qquad\text{and}\qquad \binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}.
$$ {#eq-pascal-rule}

So the numbers $\binom{n}{r}$ are exactly the entries of Pascal's triangle.
:::

::: proof
**Symmetry.** Choosing the $r$ objects to take is the same as choosing the $n - r$ objects to leave behind, so the two counts are equal. (Or: swapping $r$ and $n - r$ in [[#eq-ncr]] changes nothing.)

**Pascal's rule.** Count the selections of $r$ objects from $n$ in two groups, by looking at one particular object, call it $X$. The selections that include $X$ must choose the other $r - 1$ objects from the remaining $n - 1$: there are $\binom{n-1}{r-1}$ of them. The selections that leave out $X$ choose all $r$ objects from the other $n - 1$: there are $\binom{n-1}{r}$. Every selection is in exactly one group, so $\binom{n}{r}$ is the sum.

Finally, $\binom{n}{0} = \binom{n}{n} = 1$, so the numbers $\binom{n}{r}$ start and end each row with $1$ and satisfy the adding rule of [[#def-pascal]]; built by the same rules from the same top row, they must be the entries of the triangle.
:::

::: intuition Routes through the triangle
Imagine walking down Pascal's triangle from the top $1$, at each step moving one place down-left or one place down-right. The number in each position counts the routes that reach it: you can only arrive from the two positions above, so the routes add up just as the entries do. To reach position $r$ in row $n$ you take $n$ steps, of which exactly $r$ go right, and choosing which $r$ of the $n$ steps go right can be done in $\binom{n}{r}$ ways. This is the same counting as in the proof of the binomial theorem below, with "right" playing the part of "take $b$".
:::

::: remark Patterns in the triangle
The triangle is full of patterns, and each one is an identity about the numbers $\binom{n}{r}$. The rows add up to $1, 2, 4, 8, 16, \ldots$, the powers of $2$ ([[#exr-row-sums]] proves it). The second diagonal is $1, 2, 3, 4, \ldots$ and the third is the triangular numbers $1, 3, 6, 10, \ldots$, because $\binom{n}{2} = \dfrac{n(n-1)}{2}$. The first rows read as numbers, $1, 11, 121, 1331, 14641$, are the powers of $11$ (from row $5$ on, the entries must be carried). And adding the entries down a diagonal gives the entry just below and to the side of its end: $1 + 3 + 6 + 10 = 20$. Hover over the figure to see more of these.
:::

::: quiz
Which number is $\dbinom{7}{5}$?
- [ ] $35$
- [x] $21$
- [ ] $2520$
- [ ] $42$
::: solution
By symmetry $\binom{7}{5} = \binom{7}{2} = \dfrac{7 \times 6}{2} = 21$. The value $2520 = 7 \times 6 \times 5 \times 4 \times 3$ counts ordered choices; dividing by $5! = 120$ gives $21$.
:::
:::

## The binomial theorem

::: theorem The binomial theorem {#thm-binomial}
For every positive whole number $n$,

$$
(a + b)^n = \sum_{r=0}^{n} \binom{n}{r} a^{n-r}b^r = a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \cdots + \binom{n}{r}a^{n-r}b^r + \cdots + b^n.
$$ {#eq-binomial}
:::

::: proof
Write $(a + b)^n = (a + b)(a + b)\cdots(a + b)$ with $n$ brackets. Multiplying out means choosing either $a$ or $b$ from each bracket, multiplying the choices, and adding the results over every possible way of choosing. A choice that takes $b$ from exactly $r$ brackets (and $a$ from the other $n - r$) gives the product $a^{n-r}b^r$. The number of such choices is the number of ways of picking which $r$ of the $n$ brackets supply the $b$, which is $\binom{n}{r}$ by [[#thm-choose]]. So the term $a^{n-r}b^r$ appears $\binom{n}{r}$ times, for each $r$ from $0$ to $n$.
:::

The **general term** (the term in $b^r$) is $\binom{n}{r}a^{n-r}b^r$. In each term the powers of $a$ and $b$ add up to $n$, and there are $n + 1$ terms. The special case $a = 1$, $b = x$ is used most often:

$$
(1 + x)^n = 1 + nx + \frac{n(n-1)}{2!}x^2 + \frac{n(n-1)(n-2)}{3!}x^3 + \cdots + x^n.
$$ {#eq-one-plus-x}

::: example One coefficient {#ex-coefficient}
Find the coefficient of $x^3$ in the expansion of $(3 - 2x)^7$.
::: solution
Use [[#eq-binomial]] with $a = 3$, $b = -2x$, $n = 7$. The term in $x^3$ has $r = 3$:

$$
\binom{7}{3} \times 3^{4} \times (-2x)^3 = 35 \times 81 \times (-8x^3) = -22\,680x^3.
$$

The coefficient is $-22\,680$.
:::
:::

::: warning Brackets round the whole term
In $(3 - 2x)^7$ the second term is $-2x$, and the power applies to all of it: $(-2x)^3 = -8x^3$, not $-2x^3$. Writing $b = -2x$ in brackets from the start keeps both the $2^3$ and the minus sign. The same goes for $a$: in $(2x + 5)^6$ the first term is $2x$, and its powers are $(2x)^{6-r}$.
:::

::: example A term independent of x {#ex-independent}
Find the term independent of $x$ (the constant term) in the expansion of $\left(x^2 + \dfrac{2}{x}\right)^6$.
::: solution
The general term is

$$
\binom{6}{r}(x^2)^{6-r}\left(\frac{2}{x}\right)^r = \binom{6}{r}2^r x^{12 - 2r}x^{-r} = \binom{6}{r}2^r x^{12 - 3r}.
$$

It is independent of $x$ when $12 - 3r = 0$, that is $r = 4$. The term is $\binom{6}{4} \times 2^4 = 15 \times 16 = 240$.
:::
:::

::: example Finding n and a {#ex-find-n}
The first three terms of the expansion of $(1 + ax)^n$, in ascending powers of $x$, are $1 + 12x + 60x^2$. Find $n$ and $a$.
::: solution
By [[#eq-one-plus-x]] with $ax$ in place of $x$, $(1 + ax)^n = 1 + nax + \dfrac{n(n-1)}{2}a^2x^2 + \cdots$ So

$$
na = 12 \qquad\text{and}\qquad \frac{n(n-1)}{2}a^2 = 60.
$$

Write the second equation as $\dfrac{(n-1)}{2n}(na)^2 = 60$, so $\dfrac{(n-1) \times 144}{2n} = 60$, giving $72(n - 1) = 60n$, $12n = 72$ and $n = 6$. Then $a = \dfrac{12}{6} = 2$. Check: $(1 + 2x)^6 = 1 + 12x + 15 \times 4x^2 + \cdots = 1 + 12x + 60x^2 + \cdots$
:::
:::

::: example Finding the power {#ex-find-power}
In the expansion of $(1 + 2x)^n$, where $n \ge 2$ is a whole number, the coefficient of $x^2$ is four times the coefficient of $x$. Find $n$.
::: solution
The term in $x$ is $\binom n1(2x) = 2nx$ and the term in $x^2$ is $\binom n2(2x)^2 = \dfrac{n(n-1)}{2} \times 4x^2 = 2n(n-1)x^2$. So

$$
2n(n-1) = 4 \times 2n.
$$

Since $n \ne 0$, divide by $2n$: $n - 1 = 4$, so $n = 5$. Check: $(1 + 2x)^5 = 1 + 10x + 40x^2 + \cdots$, and $40 = 4 \times 10$.
:::
:::

::: example Surds {#ex-surds}
Expand $(1 + \sqrt2)^4$ and $(1 - \sqrt2)^4$, giving each answer in the form $p + q\sqrt2$. Hence explain why $(1 + \sqrt2)^4$ is very close to a whole number.
::: solution
With row $4$ of the triangle and $b = \sqrt2$, using $(\sqrt2)^2 = 2$, $(\sqrt2)^3 = 2\sqrt2$ and $(\sqrt2)^4 = 4$:

$$
(1 + \sqrt2)^4 = 1 + 4\sqrt2 + 6 \times 2 + 4 \times 2\sqrt2 + 4 = 17 + 12\sqrt2.
$$

With $b = -\sqrt2$ the odd powers change sign, so $(1 - \sqrt2)^4 = 17 - 12\sqrt2$.

Adding, $(1 + \sqrt2)^4 + (1 - \sqrt2)^4 = 34$. But $1 - \sqrt2 \approx -0.414$, so $(1 - \sqrt2)^4 \approx 0.0294$ is small and positive. Hence $(1 + \sqrt2)^4 = 34 - 0.0294\ldots = 33.97\ldots$, just below the whole number $34$. Higher powers get even closer to whole numbers, because $(1 - \sqrt2)^n$ shrinks towards $0$.
:::
:::

## Approximations

When $x$ is small, the powers $x^2, x^3, \ldots$ are much smaller still, so the first few terms of $(1 + x)^n$ give a good approximation. The figure compares $(1 + x)^6$ with its first two and first three terms.

::: widget plot
f: (1 + x)^6; 1 + 6x; 1 + 6x + 15x^2
x: -0.5, 0.5
y: 0, 5
labels: (1+x)^6; 1 + 6x; 1 + 6x + 15x^2
caption: Near $x = 0$ the line $1 + 6x$ and the parabola $1 + 6x + 15x^2$ both hug the curve $y = (1+x)^6$; the parabola stays close for longer. Far from $0$ the neglected terms are no longer small and both approximations fail.
:::

::: example Estimating a power {#ex-estimate}
Find the first four terms of $\left(1 + \dfrac{x}{2}\right)^{10}$ in ascending powers of $x$, and use them to estimate $1.05^{10}$.
::: solution
$$
\left(1 + \frac{x}{2}\right)^{10} = 1 + 10\left(\frac{x}{2}\right) + 45\left(\frac{x}{2}\right)^2 + 120\left(\frac{x}{2}\right)^3 + \cdots = 1 + 5x + \frac{45}{4}x^2 + 15x^3 + \cdots
$$

Since $1.05 = 1 + \dfrac{x}{2}$ when $x = 0.1$,

$$
1.05^{10} \approx 1 + 0.5 + 0.1125 + 0.015 = 1.6275.
$$

The true value is $1.62889\ldots$, so the error is about $0.0014$ — the size of the next term, $210 \times 0.05^4 \approx 0.0013$.
:::
:::

::: quiz
Using the first three terms of the expansion of $(1 - x)^{8}$, what is the approximate value of $0.99^8$?
- [ ] $0.92$
- [x] $0.9228$
- [ ] $0.9172$
- [ ] $1.0828$
::: solution
$(1 - x)^8 \approx 1 - 8x + 28x^2$. With $x = 0.01$: $1 - 0.08 + 0.0028 = 0.9228$. (The true value is $0.92274\ldots$.) The option $0.9172$ subtracts the $x^2$ term instead of adding it: with $b = -x$, the term $\binom82(-x)^2 = +28x^2$ is positive.
:::
:::

## Beyond whole-number powers

Isaac Newton discovered that the formula [[#eq-one-plus-x]] still makes sense when $n$ is negative or a fraction — but then the coefficients $\dfrac{n(n-1)\cdots(n - r + 1)}{r!}$ never become zero, so the expansion goes on for ever, and it is valid only for small $x$.

::: theorem The general binomial expansion {#thm-general}
For any rational number $n$ and $|x| < 1$,

$$
(1 + x)^n = 1 + nx + \frac{n(n-1)}{2!}x^2 + \frac{n(n-1)(n-2)}{3!}x^3 + \cdots
$$

and the series converges to $(1 + x)^n$. When $n$ is a positive whole number the series stops after the $x^n$ term and holds for every $x$.
:::

::: proof
A complete proof needs calculus (it is the Maclaurin series of $(1+x)^n$, met at university), but we can check the most important case. For $n = -1$ the coefficients are $\dfrac{(-1)(-2)\cdots(-r)}{r!} = (-1)^r$, so the series is $1 - x + x^2 - x^3 + \cdots$ This is a geometric series with first term $1$ and ratio $-x$, so by [[sequences-and-proof/geometric-sequences#thm-infinity]] it converges exactly when $|x| < 1$, to $\dfrac{1}{1 - (-x)} = \dfrac{1}{1 + x} = (1 + x)^{-1}$. For $n = \tfrac12$ the series begins $1 + \tfrac12x - \tfrac18x^2 + \cdots$, and squaring it gives $1 + x + \left(\tfrac14 - \tfrac14\right)x^2 + \cdots = 1 + x + 0x^2 + \cdots$, consistent with $\left((1+x)^{1/2}\right)^2 = 1 + x$.
:::

::: example A square root {#ex-sqrt}
Find the first three terms of $(1 + x)^{1/2}$ and use them to estimate $\sqrt{1.02}$.
::: solution
With $n = \tfrac12$:

$$
(1 + x)^{1/2} = 1 + \frac12x + \frac{\frac12\left(-\frac12\right)}{2}x^2 + \cdots = 1 + \frac12x - \frac18x^2 + \cdots, \qquad |x| < 1.
$$

With $x = 0.02$: $\sqrt{1.02} \approx 1 + 0.01 - 0.00005 = 1.00995$. A calculator gives $1.0099504\ldots$
:::
:::

::: warning Check the validity
The expansion of $(1 + x)^n$ for a negative or fractional $n$ is valid only for $|x| < 1$. For $(1 - 3x)^{-1/3}$, replace $x$ by $-3x$: it is valid for $|3x| < 1$, that is $|x| < \tfrac13$. For $(4 + x)^{1/2}$, first take out the factor $4$: $(4 + x)^{1/2} = 2\left(1 + \tfrac{x}{4}\right)^{1/2}$, valid for $|x| < 4$. Using the expansion outside its range gives nonsense: with $n = -1$ and $x = 2$ it would claim $\tfrac13 = 1 - 2 + 4 - 8 + \cdots$
:::

::: example Taking out a factor {#ex-factor-out}
Find the first three terms of $\sqrt{4 + x}$ in ascending powers of $x$, state when the expansion is valid, and use it to estimate $\sqrt{4.2}$.
::: solution
The general expansion needs the form $(1 + \ldots)^n$, so take out the factor $4$:

$$
(4 + x)^{1/2} = 4^{1/2}\left(1 + \frac{x}{4}\right)^{1/2} = 2\left(1 + \frac12 \cdot \frac{x}{4} - \frac18 \cdot \frac{x^2}{16} + \cdots\right) = 2 + \frac{x}{4} - \frac{x^2}{64} + \cdots
$$

It is valid for $\left|\dfrac{x}{4}\right| < 1$, that is $|x| < 4$. With $x = 0.2$: $\sqrt{4.2} \approx 2 + 0.05 - 0.000625 = 2.049375$. A calculator gives $2.0493901\ldots$ Note that the factor $4$ comes out as $4^{1/2} = 2$, not as $4$.
:::
:::

::: quiz
For which values of $x$ is the expansion of $(1 + 5x)^{-2}$ valid?
- [ ] all $x$
- [ ] $|x| < 1$
- [x] $|x| < \tfrac15$
- [ ] $|x| < 5$
::: solution
The expansion of $(1 + y)^{-2}$ is valid for $|y| < 1$, and here $y = 5x$. So we need $|5x| < 1$, that is $|x| < \tfrac15$.
:::
:::

::: application Probability
The binomial coefficients count outcomes. If a fair coin is tossed $10$ times, the number of sequences with exactly $r$ heads is $\binom{10}{r}$, out of $2^{10} = 1024$ sequences in all; so the probability of exactly $5$ heads is $\dfrac{252}{1024} \approx 0.246$. More generally, the terms of $(q + p)^n$ give the probabilities of $0, 1, \ldots, n$ successes in $n$ independent trials, each with probability $p$ of success: this is the binomial distribution of [[statistical-inference/binomial-distribution]].
:::

::: history
The triangle of coefficients was known long before Pascal. Indian writers on metre, building on Piṅgala, used it to count patterns of long and short syllables. In China, Yang Hui's book of 1261 prints the triangle and credits it to Jia Xian, who lived in the eleventh century, and Zhu Shijie's *Jade Mirror of the Four Unknowns* (1303) shows it up to the eighth power; Chinese textbooks still call it Yang Hui's triangle. In Europe it is named after Blaise Pascal, whose *Treatise on the Arithmetical Triangle*, written in 1654 and published in 1665, proved many of its properties. Around 1665 the young Isaac Newton found the expansion for fractional and negative powers, which he described in letters to Leibniz in 1676.
:::

## Where this leads

The binomial expansion is used in [[differentiation/first-principles]] to differentiate $x^n$: expanding $(x + h)^n = x^n + nx^{n-1}h + \cdots$ shows at once that the gradient of $y = x^n$ is $nx^{n-1}$. The coefficients $\binom{n}{r}$ give the probabilities of [[statistical-inference/binomial-distribution]], and the identities in Pascal's triangle are proved again, by induction, in [[sequences-and-proof/proof-by-induction]]. The general expansion for negative and fractional powers is the first example of a power series, an infinite polynomial that equals a function on an interval; at university the same idea gives series for $e^x$, $\sin x$ and $\ln(1 + x)$, and series like these are one of the tools computers use to evaluate such functions to many decimal places. Each time, the key question is the one met here: for which values of $x$ does the infinite series actually converge to the function?

::: summary
- Row $n$ of Pascal's triangle gives the coefficients of $(a + b)^n$; each entry is the sum of the two above it.
- $\binom{n}{r} = \dfrac{n!}{r!\,(n-r)!}$ counts the ways to choose $r$ objects from $n$; $\binom{n}{r} = \binom{n}{n-r}$ and $\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}$.
- Binomial theorem: $(a + b)^n = \sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r$; the general term is $\binom{n}{r}a^{n-r}b^r$.
- To find one coefficient, write the general term, collect the powers of $x$ and solve for $r$; keep brackets round negative and multiplied terms.
- For small $x$ the first few terms of $(1 + x)^n$ give good approximations.
- For negative or fractional $n$, $(1 + x)^n = 1 + nx + \frac{n(n-1)}{2!}x^2 + \cdots$ is an infinite series, valid only for $|x| < 1$.
:::

## Exercises

::: exercise A combination {level=1 check="56"}
Evaluate $\dbinom{8}{3}$.
::: solution
$\dbinom{8}{3} = \dfrac{8 \times 7 \times 6}{3 \times 2 \times 1} = \dfrac{336}{6} = 56$.
:::
:::

::: exercise A coefficient {level=1 check="90"}
Find the coefficient of $x^2$ in the expansion of $(1 + 3x)^5$.
::: solution
The term in $x^2$ is $\binom52(3x)^2 = 10 \times 9x^2 = 90x^2$, so the coefficient is $90$.
:::
:::

::: exercise Another coefficient {level=1 check="160"}
Find the coefficient of $x^3$ in the expansion of $(x + 2)^6$.
::: solution
The term in $x^3$ has $x^3$ and $2^3$: $\binom63x^3 \times 2^3 = 20 \times 8x^3 = 160x^3$.
:::
:::

::: exercise A constant term {level=2 check="70"}
Find the term independent of $x$ in the expansion of $\left(x - \dfrac1x\right)^8$.
::: solution
The general term is $\binom8r x^{8-r}\left(-\dfrac1x\right)^r = \binom8r(-1)^r x^{8 - 2r}$. It is constant when $r = 4$, giving $\binom84(-1)^4 = 70$.
:::
:::

::: exercise Finding a constant {level=2 check="3"}
The coefficient of $x^2$ in the expansion of $(1 + kx)^8$ is $252$. Find the positive constant $k$.
::: solution
The term in $x^2$ is $\binom82(kx)^2 = 28k^2x^2$. So $28k^2 = 252$, $k^2 = 9$ and, since $k > 0$, $k = 3$.
:::
:::

::: exercise An approximation {level=2 check="0.886"}
Use the first three terms of the expansion of $(1 - x)^6$ to estimate $0.98^6$, to $3$ decimal places.
::: solution
$(1 - x)^6 \approx 1 - 6x + 15x^2$. With $x = 0.02$: $1 - 0.12 + 15 \times 0.0004 = 1 - 0.12 + 0.006 = 0.886$. (The true value is $0.88584\ldots$)
:::
:::

::: exercise A product of two expansions {level=3 check="-50"}
Find the coefficient of $x^4$ in the expansion of $(1 + x)^3(1 - 2x)^5$.
::: hint
Expand $(1 + x)^3$ fully. Then each of its four terms pairs with one term of $(1 - 2x)^5$ to make $x^4$.
:::
::: solution
$(1 + x)^3 = 1 + 3x + 3x^2 + x^3$. The coefficient of $x^k$ in $(1 - 2x)^5$ is $c_k = \binom5k(-2)^k$: $c_1 = -10$, $c_2 = 40$, $c_3 = -80$, $c_4 = 80$. To make $x^4$, pair $1$ with $c_4x^4$, $3x$ with $c_3x^3$, $3x^2$ with $c_2x^2$ and $x^3$ with $c_1x$:

$$
1 \times 80 + 3 \times (-80) + 3 \times 40 + 1 \times (-10) = 80 - 240 + 120 - 10 = -50.
$$
:::
:::

::: exercise Sums of a row {#exr-row-sums level=3}
Prove that $\displaystyle\sum_{r=0}^{n}\binom{n}{r} = 2^n$ and $\displaystyle\sum_{r=0}^{n}(-1)^r\binom{n}{r} = 0$ for every positive whole number $n$. Explain the first result by counting.
::: hint
Choose clever values of $a$ and $b$ in the binomial theorem.
:::
::: solution
Put $a = b = 1$ in [[#thm-binomial]]: $(1 + 1)^n = \sum_{r=0}^{n}\binom nr 1^{n-r}1^r$, so $\sum\binom nr = 2^n$. Put $a = 1$, $b = -1$: $(1 - 1)^n = \sum_{r=0}^{n}\binom nr(-1)^r$, and the left side is $0^n = 0$ because $n \ge 1$.

Counting: a set of $n$ objects has $2^n$ subsets, because each object is either in or out of a subset, giving $2 \times 2 \times \cdots \times 2 = 2^n$ choices. Counting the same subsets by size, there are $\binom nr$ subsets of size $r$, for each $r$ from $0$ to $n$. The two counts must agree.
:::
:::

::: exercise A fractional power {level=3 check="14/3"}
Find the coefficient of $x^3$ in the expansion of $(1 - 3x)^{-1/3}$, and state the values of $x$ for which the expansion is valid.
::: hint
Use [[#thm-general]] with $n = -\frac13$ and $-3x$ in place of $x$.
:::
::: solution
The term in $x^3$ is

$$
\frac{\left(-\frac13\right)\left(-\frac43\right)\left(-\frac73\right)}{3!}(-3x)^3 = \frac{-\frac{28}{27}}{6} \times (-27x^3) = \frac{28}{6}x^3 = \frac{14}{3}x^3.
$$

So the coefficient is $\dfrac{14}{3}$. (The expansion begins $1 + x + 2x^2 + \tfrac{14}{3}x^3 + \cdots$) It is valid for $|-3x| < 1$, that is $|x| < \tfrac13$.
:::
:::

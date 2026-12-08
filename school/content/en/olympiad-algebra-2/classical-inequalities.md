A square sheet of card $12$ cm wide is made into an open box by cutting equal squares of side $x$ from the corners and folding up the sides. The volume is $V = x(12 - 2x)^2$. Which $x$ gives the largest box? Calculus would differentiate. But there is a three-line argument that needs no calculus at all, and it shows *why* the answer is what it is: the three numbers $4x$, $12 - 2x$, $12 - 2x$ have a fixed sum, $24$, and numbers with a fixed sum have the largest product when they are equal.

That is the AM–GM inequality for three numbers. This chapter proves it for any number of terms, and adds two more classical inequalities that every olympiad student uses: the Cauchy–Schwarz inequality and the rearrangement inequality. Each has a clear statement, a short proof and a precise description of when equality holds — and knowing the equality case is often what tells you which inequality to use.

## AM–GM for any number of terms

::: definition Means of n numbers {#def-means}
For positive numbers $x_1, \dots, x_n$:

- the **arithmetic mean** is $A = \dfrac{x_1 + \dots + x_n}{n}$;
- the **geometric mean** is $G = \sqrt[n]{x_1 x_2 \cdots x_n}$;
- the **harmonic mean** is $H = \dfrac{n}{\frac{1}{x_1} + \dots + \frac{1}{x_n}}$;
- the **quadratic mean** (root mean square) is $Q = \sqrt{\dfrac{x_1^2 + \dots + x_n^2}{n}}$.
:::

In [[olympiad-algebra-1/first-inequalities]] we proved $\frac{a + b}{2} \ge \sqrt{ab}$. The general version is the most used inequality in olympiad mathematics.

::: theorem AM–GM inequality {#thm-amgm}
For non-negative numbers $x_1, \dots, x_n$,

$$
\frac{x_1 + x_2 + \dots + x_n}{n} \ge \sqrt[n]{x_1 x_2 \cdots x_n},
$$ {#eq-amgm}

with equality if and only if $x_1 = x_2 = \dots = x_n$.
:::

::: proof
If some $x_i = 0$, the right-hand side is $0$ and the inequality is clear (with equality only if all are $0$), so assume all $x_i > 0$. We use induction on $n$; the case $n = 1$ is an equality. Suppose the statement holds for $n - 1$ numbers, and take $n$ non-negative numbers with arithmetic mean $A$, so $x_1 + \dots + x_n = nA$. If all of them equal $A$, both sides of [[#eq-amgm]] equal $A$. Otherwise some number is less than $A$ and some number is greater; renumber so that $x_1 < A < x_n$.

Replace the pair $x_1, x_n$ by the single number $y = x_1 + x_n - A$, which is positive because $x_n > A$. The $n - 1$ numbers $x_2, \dots, x_{n-1}, y$ have sum $nA - A = (n - 1)A$, so their mean is also $A$, and by the induction hypothesis

$$
x_2 \cdots x_{n-1} \, y \le A^{n-1}.
$$

Now compare $x_1 x_n$ with $Ay$:

$$
Ay - x_1 x_n = A x_1 + A x_n - A^2 - x_1 x_n = (x_n - A)(A - x_1) > 0.
$$

So $x_1 x_2 \cdots x_n < x_2 \cdots x_{n-1} \cdot A y \le A \cdot A^{n-1} = A^n$, which is [[#eq-amgm]] with strict inequality. Hence equality holds exactly when all the numbers are equal.
:::

The proof contains a useful idea of its own: moving two unequal numbers towards their mean, while keeping the sum fixed, increases the product. Equal numbers are the "most balanced" choice, and AM–GM says balance maximises the product.

::: corollary The chain of means {#cor-means}
For positive numbers $x_1, \dots, x_n$: $\;Q \ge A \ge G \ge H$, with equality in each step exactly when all the numbers are equal.
:::

::: proof
$A \ge G$ is [[#thm-amgm]]. Applying it to $\frac{1}{x_1}, \dots, \frac{1}{x_n}$ gives $\frac1n\sum \frac1{x_i} \ge \frac1G$, and taking reciprocals, $G \ge H$. For $Q \ge A$: $\sum (x_i - A)^2 \ge 0$ expands to $\sum x_i^2 - 2A \sum x_i + nA^2 = \sum x_i^2 - nA^2 \ge 0$, so $\frac1n \sum x_i^2 \ge A^2$, and $Q \ge A$. Each step is an equality only when all the $x_i$ are equal.
:::

::: example The largest box {#ex-box}
Find the largest volume of the open box described at the start of the chapter, $V = x(12 - 2x)^2$ with $0 < x < 6$.
::: solution
**Idea:** we want three factors with a **fixed sum**. The factors $x$, $12 - 2x$, $12 - 2x$ have sum $24 - 3x$, which is not fixed; but $4x$, $12 - 2x$, $12 - 2x$ have sum $24$.

By AM–GM for three numbers (all positive when $0 < x < 6$):

$$
4V = 4x(12 - 2x)(12 - 2x) \le \left(\frac{4x + (12 - 2x) + (12 - 2x)}{3}\right)^3 = 8^3 = 512.
$$

So $V \le 128$. Equality needs $4x = 12 - 2x$, that is, $x = 2$, and then $V = 2 \cdot 8^2 = 128$ cm³. The largest box has volume $128$ cm³.
:::
:::

::: widget plot
f: x(12 - 2x)^2; 128
x: 0, 6
y: 0, 150
points: 2,128
labels: V = x(12-2x)^2; V = 128
caption: The volume of the box in [[#ex-box]] for every cut $x$ between $0$ and $6$. The graph touches the line $V = 128$ only at $x = 2$, where the three factors $4x$, $12 - 2x$, $12 - 2x$ are all equal to $8$ — the equality case of AM–GM.
:::

::: remark Weighted AM–GM
Splitting a term into equal parts, as in [[#ex-box]] and the next example, is really a **weighted** AM–GM: for non-negative $x$, $y$ and positive weights $p$, $q$ with $p + q = 1$, $\;px + qy \ge x^p y^q$. With rational weights it follows from [[#thm-amgm]] by repeating each number the right number of times — for $p = \frac13$, $q = \frac23$ use the three numbers $x, y, y$. When a problem has unequal "natural" weights, think of splitting.
:::

::: example Splitting terms {#ex-split}
Find the smallest value of $x^2 + \dfrac{16}{x}$ for $x > 0$.
::: solution
**Idea:** for a lower bound on a sum we want terms with a **fixed product**. $x^2 \cdot \frac{16}{x} = 16x$ is not constant, but splitting $\frac{16}{x}$ into two equal halves makes the $x$ cancel: $x^2 \cdot \frac8x \cdot \frac8x = 64$.

$$
x^2 + \frac{16}{x} = x^2 + \frac8x + \frac8x \ge 3\sqrt[3]{x^2 \cdot \frac8x \cdot \frac8x} = 3\sqrt[3]{64} = 12.
$$

Equality needs $x^2 = \frac8x$, so $x^3 = 8$ and $x = 2$: indeed $4 + 8 = 12$. The smallest value is $12$.
:::
:::

::: example A product condition {#ex-abc-one}
Positive numbers $a$, $b$, $c$ satisfy $abc = 1$. Prove that $(1 + a)(1 + b)(1 + c) \ge 8$.
::: solution
**Idea:** AM–GM on each bracket gives square roots, and their product uses $abc = 1$.

$1 + a \ge 2\sqrt a$, $1 + b \ge 2\sqrt b$, $1 + c \ge 2\sqrt c$. All sides are positive, so we may multiply:

$$
(1 + a)(1 + b)(1 + c) \ge 8\sqrt{abc} = 8.
$$

Equality needs $a = b = c = 1$, which does satisfy $abc = 1$.
:::
:::

::: warning Equal terms must be possible
AM–GM gives a bound; it gives the *minimum* only if all the terms can be equal at the same time, under the conditions of the problem. Writing $x^2 + \frac{16}{x} = x^2 + \frac{1}{x} + \frac{15}{x}$ and using AM–GM on three terms gives $\ge 3\sqrt[3]{15}$, a true but useless bound: $x^2$, $\frac1x$ and $\frac{15}{x}$ can never be equal. Split the terms so that the equality case can really happen.
:::

::: quiz
Positive numbers $a$, $b$, $c$ have $a + b + c = 12$. What is the largest possible value of $abc$?
- [ ] $48$
- [x] $64$
- [ ] $72$
- [ ] there is no largest value
::: solution
By AM–GM, $\sqrt[3]{abc} \le \frac{12}{3} = 4$, so $abc \le 64$, with equality when $a = b = c = 4$. The largest value is $64$.
:::
:::

## The Cauchy–Schwarz inequality

::: theorem Cauchy–Schwarz inequality {#thm-cs}
For real numbers $a_1, \dots, a_n$ and $b_1, \dots, b_n$,

$$
(a_1 b_1 + a_2 b_2 + \dots + a_n b_n)^2 \le (a_1^2 + a_2^2 + \dots + a_n^2)(b_1^2 + b_2^2 + \dots + b_n^2),
$$ {#eq-cs}

with equality if and only if the two lists are proportional: there is a number $t$ with $a_i = t b_i$ for every $i$, or all $b_i = 0$.
:::

::: proof
If all $b_i = 0$ both sides are $0$. Otherwise, for every real $t$,

$$
f(t) = \sum_i (a_i - t b_i)^2 = \left(\sum b_i^2\right) t^2 - 2\left(\sum a_i b_i\right) t + \sum a_i^2 \ge 0.
$$

This is a quadratic in $t$ with positive leading coefficient that is never negative, so it has at most one real root and its discriminant is $\le 0$:

$$
4\left(\sum a_i b_i\right)^2 - 4\left(\sum a_i^2\right)\left(\sum b_i^2\right) \le 0,
$$

which is [[#eq-cs]]. Equality means the discriminant is $0$, so $f$ has a root $t$; then $\sum (a_i - t b_i)^2 = 0$, so every $a_i = t b_i$. Conversely, proportional lists clearly give equality.
:::

::: intuition Vectors
For $n = 2$ or $3$, $\sum a_i b_i$ is the dot product $\mathbf a \cdot \mathbf b = |\mathbf a||\mathbf b|\cos\theta$, and the inequality says $\cos^2\theta \le 1$. Equality holds when the vectors point along the same line. Cauchy–Schwarz is this fact for vectors with any number of components.
:::

::: widget plot
f: (p x + q)^2 + (r x + s)^2
sliders: p=1:-3:3:0.5; q=2:-3:3:0.5; r=1:-3:3:0.5; s=-1:-3:3:0.5
x: -5, 5
y: -2, 20
labels: (px + q)^2 + (rx + s)^2
caption: The proof's quadratic for $n = 2$, written in $x$ instead of $t$: it is a sum of squares, so it never goes below the axis, and its discriminant is $\le 0$ — that is Cauchy–Schwarz. Make $(p, r)$ proportional to $(q, s)$, for example $p = 1$, $q = 2$, $r = 1.5$, $s = 3$: the graph touches the axis, which is the equality case.
:::

Cauchy–Schwarz shines in "minimise a sum of squares under a linear condition" problems, where the equality case tells you exactly where the minimum is.

::: example A minimum under a linear condition {#ex-cs-min}
Real numbers $x$, $y$, $z$ satisfy $x + 2y + 2z = 9$. Find the smallest value of $x^2 + y^2 + z^2$.
::: solution
**Idea:** apply [[#thm-cs]] to the lists $(1, 2, 2)$ and $(x, y, z)$, so that the left side is the given sum.

$$
81 = (1 \cdot x + 2 \cdot y + 2 \cdot z)^2 \le (1 + 4 + 4)(x^2 + y^2 + z^2) = 9(x^2 + y^2 + z^2).
$$

So $x^2 + y^2 + z^2 \ge 9$. Equality needs $(x, y, z) = t(1, 2, 2)$; then $x + 2y + 2z = 9t = 9$ gives $t = 1$, and $(1, 2, 2)$ gives $1 + 4 + 4 = 9$. The smallest value is $9$. (Geometrically: the distance from the origin to the plane $x + 2y + 2z = 9$ is $3$.)
:::
:::

For sums of fractions there is a form of Cauchy–Schwarz that is easier to apply.

::: corollary Engel form of Cauchy–Schwarz {#cor-engel}
For real numbers $a_1, \dots, a_n$ and **positive** $b_1, \dots, b_n$,

$$
\frac{a_1^2}{b_1} + \frac{a_2^2}{b_2} + \dots + \frac{a_n^2}{b_n} \ge \frac{(a_1 + a_2 + \dots + a_n)^2}{b_1 + b_2 + \dots + b_n},
$$ {#eq-engel}

with equality when $\frac{a_1}{b_1} = \frac{a_2}{b_2} = \dots = \frac{a_n}{b_n}$.
:::

::: proof
Apply [[#thm-cs]] to the lists $\frac{a_i}{\sqrt{b_i}}$ and $\sqrt{b_i}$:

$$
\left(\sum a_i\right)^2 = \left(\sum \frac{a_i}{\sqrt{b_i}} \cdot \sqrt{b_i}\right)^2 \le \left(\sum \frac{a_i^2}{b_i}\right)\left(\sum b_i\right),
$$

and divide by $\sum b_i > 0$. Equality holds when $\frac{a_i}{\sqrt{b_i}} = t\sqrt{b_i}$ for all $i$, that is, $\frac{a_i}{b_i} = t$.
:::

::: example A classical inequality for three fractions {#ex-nesbitt}
Prove that for positive $a$, $b$, $c$,

$$
\frac{a}{b + c} + \frac{b}{c + a} + \frac{c}{a + b} \ge \frac32.
$$
::: solution
**Idea:** make the numerators squares by multiplying top and bottom by $a$, $b$, $c$, then use [[#cor-engel]].

$$
\sum \frac{a}{b + c} = \sum \frac{a^2}{a(b + c)} \ge \frac{(a + b + c)^2}{a(b + c) + b(c + a) + c(a + b)} = \frac{(a + b + c)^2}{2(ab + bc + ca)}.
$$

It remains to show $(a + b + c)^2 \ge 3(ab + bc + ca)$. Expanding, this is $a^2 + b^2 + c^2 \ge ab + bc + ca$, which is $\frac12\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right] \ge 0$. So the sum is at least $\frac{3(ab + bc + ca)}{2(ab + bc + ca)} = \frac32$, with equality when $a = b = c$.

This inequality is known as Nesbitt's inequality; there are dozens of proofs, and this one is among the shortest. The trick of multiplying top and bottom by a well-chosen quantity, to create squares in the numerators, is worth remembering on its own.
:::
:::

::: quiz
For positive $x$, $y$ with $x + y = 1$, what does the Engel form give as the smallest value of $\dfrac{1}{x} + \dfrac{4}{y}$?
- [ ] $5$
- [ ] $8$
- [x] $9$
- [ ] $4$
::: solution
$\frac{1^2}{x} + \frac{2^2}{y} \ge \frac{(1 + 2)^2}{x + y} = 9$, with equality when $\frac1x = \frac2y$, so $y = 2x$: $x = \frac13$, $y = \frac23$, giving $3 + 6 = 9$.
:::
:::

::: application Correlation
In statistics the correlation coefficient of paired data $(x_i, y_i)$ is $r = \dfrac{\sum u_i v_i}{\sqrt{\sum u_i^2}\sqrt{\sum v_i^2}}$, where $u_i = x_i - \bar x$ and $v_i = y_i - \bar y$ are the deviations from the means. Cauchy–Schwarz says exactly that $-1 \le r \le 1$, and its equality case says that $r = \pm 1$ only when the deviations are proportional — when the points lie on a straight line. See [[statistical-inference/correlation-and-regression]].
:::

## The rearrangement inequality

Three friends buy $2$, $5$ and $9$ notebooks, and the shop has three prices, £3, £4 and £7, one for each friend. To make the shop's takings as large as possible, the largest price goes with the largest quantity: $2 \cdot 3 + 5 \cdot 4 + 9 \cdot 7 = 89$ pounds. The reverse pairing gives the least: $2 \cdot 7 + 5 \cdot 4 + 9 \cdot 3 = 61$ pounds. This is a theorem, and its proof is an idea worth remembering: if two pairs are "crossed", uncrossing them can only help.

::: theorem Rearrangement inequality {#thm-rearrangement}
Let $a_1 \le a_2 \le \dots \le a_n$ and $b_1 \le b_2 \le \dots \le b_n$ be real numbers, and let $c_1, \dots, c_n$ be the numbers $b_1, \dots, b_n$ in some order. Then

$$
a_1 b_n + a_2 b_{n-1} + \dots + a_n b_1 \;\le\; a_1 c_1 + a_2 c_2 + \dots + a_n c_n \;\le\; a_1 b_1 + a_2 b_2 + \dots + a_n b_n.
$$

The sum is largest when the two lists are ordered the same way and smallest when they are ordered oppositely.
:::

::: proof
Consider a pairing that is not ordered the same way: then there are $i < j$ with $c_i > c_j$. Swap $c_i$ and $c_j$. The sum changes by

$$
(a_i c_j + a_j c_i) - (a_i c_i + a_j c_j) = (a_j - a_i)(c_i - c_j) \ge 0,
$$

since $a_j \ge a_i$ and $c_i > c_j$. So the swap never decreases the sum. Each swap of this kind reduces the number of pairs $i < j$ with $c_i > c_j$, so after finitely many swaps the list is $b_1, \dots, b_n$ and the sum has not decreased: this proves the right-hand inequality. Applying it to $a_i$ and $-c_i$ (which reverses the order of the $b$'s) gives the left-hand one.
:::

Rearrangement is at its best when the same numbers appear in two lists in different orders.

::: example Cubes against mixed products {#ex-cubes}
Prove that $a^3 + b^3 + c^3 \ge a^2 b + b^2 c + c^2 a$ for positive $a$, $b$, $c$.
::: solution
**Idea:** read both sides as sums of products of the lists $(a^2, b^2, c^2)$ and $(a, b, c)$.

For positive numbers, $a \le b$ exactly when $a^2 \le b^2$, so the lists $(a^2, b^2, c^2)$ and $(a, b, c)$ are ordered the same way. By [[#thm-rearrangement]] the "same order" sum $a^2 \cdot a + b^2 \cdot b + c^2 \cdot c$ is the largest of all pairings; in particular it is at least the pairing $a^2 \cdot b + b^2 \cdot c + c^2 \cdot a$, in which $(b, c, a)$ is a reordering of $(a, b, c)$. That is the inequality; equality holds when $a = b = c$.
:::
:::

::: example Chebyshev's sum inequality {#ex-chebyshev}
Prove that if $a_1 \le \dots \le a_n$ and $b_1 \le \dots \le b_n$, then $\dfrac{a_1 b_1 + \dots + a_n b_n}{n} \ge \dfrac{a_1 + \dots + a_n}{n} \cdot \dfrac{b_1 + \dots + b_n}{n}$.
::: solution
**Idea:** the product of the two sums contains all $n^2$ products $a_i b_j$; group them into $n$ rearranged sums.

For each shift $k = 0, 1, \dots, n - 1$, the sum $S_k = \sum_i a_i b_{i + k}$ (indices counted round in a cycle, so $b_{n+1} = b_1$) pairs the $a$'s with a reordering of the $b$'s. By [[#thm-rearrangement]], $S_k \le S_0 = \sum a_i b_i$. Every product $a_i b_j$ appears in exactly one $S_k$, so

$$
\left(\sum a_i\right)\left(\sum b_j\right) = S_0 + S_1 + \dots + S_{n-1} \le n S_0.
$$

Dividing by $n^2$ gives the inequality.
:::
:::

::: warning Rearrangement needs both orders
Before using rearrangement, make sure you know how both lists are ordered. "$a^2 b + b^2 c + c^2 a \ge ab^2 + bc^2 + ca^2$" looks like a rearrangement statement, but it is false in general: for $a = 1$, $b = 2$, $c = 3$ the left side is $2 + 12 + 9 = 23$ and the right side is $4 + 18 + 3 = 25$. Neither pairing is the "same order" one, so the theorem says nothing about which is bigger.
:::

::: remark Which inequality should I try?
A few signs point to each tool, though none is a rule.

- **AM–GM** when the problem has a product (or a condition like $abc = 1$) and a sum, and the expected equality case has all variables equal. Look for a fixed sum or a fixed product.
- **Cauchy–Schwarz** when there are squares and a linear condition, or when there is a sum of fractions whose numerators are, or can be made, squares (Engel form).
- **Rearrangement** when the same variables appear on both sides in different orders, or when the problem is about pairing two lists.

When a first attempt gives a bound that is true but too weak, check the equality case of the inequality you used: if it does not match the equality case of the problem, a different splitting or a different tool is needed.
:::

::: history
Augustin-Louis Cauchy proved the AM–GM inequality for $n$ numbers in his *Cours d'analyse* of 1821, using a "forward–backward" induction: first for $2, 4, 8, \dots$ numbers, then down to every $n$. The same book contains the inequality for sums now called Cauchy–Schwarz; versions for integrals were found later by Viktor Bunyakovsky (1859) and Hermann Schwarz, which is why Russian books often call it the Cauchy–Bunyakovsky inequality. The rearrangement inequality was given its place in G. H. Hardy, J. E. Littlewood and G. Pólya's book *Inequalities* (1934), which collected the classical inequalities into one theory.
:::

## Where this leads

The three inequalities of this chapter are the raw material; [[olympiad-algebra-2/inequality-techniques]] shows how to prepare an inequality so that one of them applies — sums of squares, substitutions, homogenising — and adds Jensen's inequality, which contains AM–GM and the chain of means as special cases. Mixed problems that combine inequalities with polynomials and symmetric sums are in [[olympiad-algebra-2/algebra-problem-solving]]. In university mathematics, Cauchy–Schwarz becomes a statement about inner products in any number of dimensions — see the vectors of [[similarity-circles-vectors/vectors-in-3d]] for the first step.

::: summary
- **AM–GM**: for non-negative numbers, the arithmetic mean is at least the geometric mean, with equality only when all are equal ([[#thm-amgm]]). More generally $Q \ge A \ge G \ge H$ ([[#cor-means]]).
- For an upper bound on a product, find factors with a fixed sum; for a lower bound on a sum, find terms with a fixed product. Split or scale terms so that the equality case can happen.
- **Cauchy–Schwarz**: $\left(\sum a_i b_i\right)^2 \le \sum a_i^2 \sum b_i^2$, with equality for proportional lists ([[#thm-cs]]).
- **Engel form**: $\sum \frac{a_i^2}{b_i} \ge \frac{(\sum a_i)^2}{\sum b_i}$ for positive $b_i$ ([[#cor-engel]]) — the tool for sums of fractions.
- **Rearrangement**: a sum of products is largest when both lists are ordered the same way and smallest when they are ordered oppositely ([[#thm-rearrangement]]).
- Always find the equality case: it tells you whether a bound is best possible and often which inequality to use.
:::

## Exercises

::: exercise Three terms {level=1 check="3"}
Find the smallest value of $x + \dfrac{4}{x^2}$ for $x > 0$.
::: hint
Split $x$ into two equal parts so that the product of the three terms is constant.
:::
::: solution
**Idea:** $\frac x2 \cdot \frac x2 \cdot \frac{4}{x^2} = 1$ is constant. By AM–GM,

$$
x + \frac{4}{x^2} = \frac x2 + \frac x2 + \frac{4}{x^2} \ge 3\sqrt[3]{1} = 3,
$$

with equality when $\frac x2 = \frac{4}{x^2}$, so $x^3 = 8$, $x = 2$: $2 + 1 = 3$. The smallest value is $3$.
:::
:::

::: exercise A fixed sum {level=1 check="8"}
Positive numbers $a$, $b$, $c$ satisfy $a + b + c = 6$. Find the largest value of $abc$.
::: solution
By AM–GM, $\sqrt[3]{abc} \le \frac63 = 2$, so $abc \le 8$, with equality at $a = b = c = 2$. The largest value is $8$.
:::
:::

::: exercise Closest point of a plane {level=2 check="4"}
Real numbers $x$, $y$, $z$ satisfy $2x - y + 2z = 6$. Find the smallest value of $x^2 + y^2 + z^2$.
::: solution
**Idea:** Cauchy–Schwarz with the coefficient list $(2, -1, 2)$.

$$
36 = (2x - y + 2z)^2 \le (4 + 1 + 4)(x^2 + y^2 + z^2),
$$

so $x^2 + y^2 + z^2 \ge 4$. Equality needs $(x, y, z) = t(2, -1, 2)$ with $9t = 6$, so $t = \frac23$ and $(x, y, z) = \left(\frac43, -\frac23, \frac43\right)$, giving $\frac{16 + 4 + 16}{9} = 4$. The smallest value is $4$.
:::
:::

::: exercise Sum times reciprocals {level=2}
Prove that $(a + b + c)\left(\dfrac1a + \dfrac1b + \dfrac1c\right) \ge 9$ for positive $a$, $b$, $c$.
::: solution
**Idea:** this is $A \ge H$ from [[#cor-means]], or one line of Cauchy–Schwarz.

Apply [[#thm-cs]] to the lists $\sqrt a, \sqrt b, \sqrt c$ and $\frac{1}{\sqrt a}, \frac{1}{\sqrt b}, \frac{1}{\sqrt c}$:

$$
(1 + 1 + 1)^2 \le (a + b + c)\left(\frac1a + \frac1b + \frac1c\right).
$$

So the product is at least $9$, with equality when the lists are proportional, which means $a = b = c$.
:::
:::

::: exercise Weighted reciprocals {level=2 check="36"}
Positive numbers $a$, $b$, $c$ satisfy $a + b + c = 1$. Find the smallest value of $\dfrac1a + \dfrac4b + \dfrac9c$.
::: solution
**Idea:** the numerators are squares $1^2, 2^2, 3^2$, so use the Engel form.

$$
\frac{1^2}{a} + \frac{2^2}{b} + \frac{3^2}{c} \ge \frac{(1 + 2 + 3)^2}{a + b + c} = 36.
$$

Equality needs $\frac1a = \frac2b = \frac3c$, so $a : b : c = 1 : 2 : 3$, that is, $a = \frac16$, $b = \frac13$, $c = \frac12$, giving $6 + 12 + 18 = 36$. The smallest value is $36$.
:::
:::

::: exercise Unequal parts {level=2 check="4"}
Positive numbers $x$ and $y$ satisfy $x + y = 3$. Find the largest value of $x^2 y$.
::: hint
Write $x^2 y = 4 \cdot \frac x2 \cdot \frac x2 \cdot y$.
:::
::: solution
**Idea:** split $x$ into two halves so the three factors $\frac x2, \frac x2, y$ have the fixed sum $x + y = 3$.

$$
\frac x2 \cdot \frac x2 \cdot y \le \left(\frac{\frac x2 + \frac x2 + y}{3}\right)^3 = 1,
$$

so $x^2 y \le 4$, with equality when $\frac x2 = y$, that is, $x = 2$, $y = 1$: $4 \cdot 1 = 4$. The largest value is $4$.
:::
:::

::: exercise Squares over neighbours {level=3}
Prove that for positive $a$, $b$, $c$: $\dfrac{a^2}{b} + \dfrac{b^2}{c} + \dfrac{c^2}{a} \ge a + b + c$.
::: hint
The Engel form, with denominators $b$, $c$, $a$.
:::
::: solution
**Idea:** the left side has squares over positive numbers — exactly the shape of [[#cor-engel]].

$$
\frac{a^2}{b} + \frac{b^2}{c} + \frac{c^2}{a} \ge \frac{(a + b + c)^2}{b + c + a} = a + b + c.
$$

Equality needs $\frac ab = \frac bc = \frac ca$; if this common ratio is $k$, multiplying the three equations gives $k^3 = 1$, so $k = 1$ and $a = b = c$.
:::
:::

::: exercise Quadratic mean {level=3}
Prove that for real numbers $a$, $b$, $c$, $\;3(a^2 + b^2 + c^2) \ge (a + b + c)^2$, and deduce that if $a + b + c = 3$ then $a^2 + b^2 + c^2 \ge 3$.
::: solution
**Idea:** Cauchy–Schwarz against the list $(1, 1, 1)$.

By [[#thm-cs]], $(1 \cdot a + 1 \cdot b + 1 \cdot c)^2 \le (1 + 1 + 1)(a^2 + b^2 + c^2)$, which is the inequality; equality when $(a, b, c)$ is proportional to $(1, 1, 1)$, that is, $a = b = c$. If $a + b + c = 3$, it gives $3(a^2 + b^2 + c^2) \ge 9$, so $a^2 + b^2 + c^2 \ge 3$, with equality at $a = b = c = 1$. Note that this holds for all real numbers, not only positive ones.
:::
:::

::: exercise Powers of themselves {level=3}
Prove that $a^a b^b \ge a^b b^a$ for all positive numbers $a$ and $b$.
::: hint
Take logarithms and use rearrangement with two lists of two numbers.
:::
::: solution
**Idea:** after taking logarithms the inequality compares two pairings of the lists $(a, b)$ and $(\ln a, \ln b)$.

Since $\ln$ is increasing, the inequality is equivalent to

$$
a\ln a + b\ln b \ge b\ln a + a\ln b.
$$

The lists $(a, b)$ and $(\ln a, \ln b)$ are ordered the same way (if $a \le b$ then $\ln a \le \ln b$), so by [[#thm-rearrangement]] the same-order pairing $a\ln a + b\ln b$ is at least the opposite pairing $a\ln b + b\ln a$. Directly: the difference is $(a - b)(\ln a - \ln b) \ge 0$, because both brackets have the same sign. Equality holds only when $a = b$.
:::
:::

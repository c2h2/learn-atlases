Adding fractions is a skill from [[quadratics/algebraic-fractions]]:

$$
\frac{2}{x - 1} + \frac{3}{x + 2} = \frac{2(x + 2) + 3(x - 1)}{(x - 1)(x + 2)} = \frac{5x + 1}{(x - 1)(x + 2)}.
$$

This chapter is about going the other way. Given $\dfrac{5x + 1}{(x - 1)(x + 2)}$, can we split it back into the simple pieces $\dfrac{2}{x - 1}$ and $\dfrac{3}{x + 2}$? We can, and the pieces are called **partial fractions**. Why would anyone want to undo a simplification? Because the pieces are much easier to work with. Each piece has a graph we know (a translated hyperbola), each piece is easy to integrate in calculus, each piece is easy to expand as a series, and sums of such pieces often collapse — as we shall see at the end of the chapter, when a sum of $99$ fractions turns out to be exactly $\tfrac{99}{100}$.

The method rests on one idea from [[functions-and-graphs/polynomials]]: two polynomials that agree for every value of $x$ have the same coefficients. We use it to set up an **identity** and then find the unknown numerators by substituting well-chosen values of $x$ or by comparing coefficients.

## Rational functions {#sec-rational}

::: definition Rational function, proper and improper {#def-proper}
A **rational function** is a quotient $\dfrac{p(x)}{q(x)}$ of two polynomials, with $q(x)$ not the zero polynomial. It is **proper** if the degree of the numerator is less than the degree of the denominator, and **improper** otherwise.
:::

So $\dfrac{5x + 1}{x^2 + x - 2}$ (degree $1$ over degree $2$) is proper, while $\dfrac{x^2 + 3x + 5}{x^2 + 3x + 2}$ (degree $2$ over degree $2$) and $\dfrac{x^3}{x^2 - 1}$ are improper. Proper rational functions behave like proper fractions such as $\tfrac{3}{7}$: far from the origin they tend to $0$. Improper ones behave like $\tfrac{17}{5} = 3 + \tfrac{2}{5}$ and contain a "whole number part" — here a polynomial — which must be taken out first.

Partial fractions are for **proper** rational functions whose denominators have been **factorised**. In this course every denominator factorises into linear factors $(x - a)$ or $(ax + b)$, some of which may be repeated.

Before starting any partial-fraction question, then, there is a short checklist. Is the fraction proper? If not, divide first. Is the denominator fully factorised? If not, factorise it, using the factor theorem for a cubic. Which factors are repeated? Each repeated factor needs one fraction for every power up to the one that appears. Only then write down the form with unknown constants, and count them: there should be as many unknowns as the degree of the denominator. Most of the marks lost in this topic are lost on this checklist, not in the arithmetic that follows.

And after finishing, always check the answer by putting in one value of $x$ that you have not used, such as $x = 0$ or $x = 2$, into both the original fraction and your partial fractions. The two numbers must agree. It takes a few seconds and catches nearly every slip. If they disagree, the slip is usually in a sign or in the form chosen at the start.

## Distinct linear factors {#sec-distinct}

::: theorem Partial fractions with distinct linear factors {#thm-distinct}
Let $a \ne b$ and let $p(x)$ be a polynomial of degree at most $1$. Then there are unique constants $A$ and $B$ with

$$
\frac{p(x)}{(x - a)(x - b)} \equiv \frac{A}{x - a} + \frac{B}{x - b},
$$ {#eq-two}

namely $A = \dfrac{p(a)}{a - b}$ and $B = \dfrac{p(b)}{b - a}$. In the same way, a proper fraction with three distinct linear factors in the denominator splits into three fractions $\dfrac{A}{x - a} + \dfrac{B}{x - b} + \dfrac{C}{x - c}$.
:::

::: proof
Multiplying [[#eq-two]] by $(x - a)(x - b)$, it is equivalent to the identity between polynomials

$$
p(x) \equiv A(x - b) + B(x - a).
$$ {#eq-identity}

**If** this holds for all $x$, putting $x = a$ gives $p(a) = A(a - b)$, and putting $x = b$ gives $p(b) = B(b - a)$; so $A$ and $B$ can only be the values stated. That proves uniqueness.

**Conversely**, with those values of $A$ and $B$, the polynomial $h(x) = p(x) - A(x - b) - B(x - a)$ has degree at most $1$, and $h(a) = p(a) - A(a - b) = 0$ and $h(b) = 0$. A polynomial of degree at most $1$ with two different roots must be the zero polynomial ([[functions-and-graphs/polynomials#cor-identity]]). So [[#eq-identity]] holds for every $x$, and the partial fractions exist. The argument for three factors is the same, with a polynomial of degree at most $2$ and three roots.
:::

The proof is also the method. Write the identity [[#eq-identity]], then substitute the value of $x$ that makes each bracket zero: each substitution kills all the unknowns but one.

::: example Two linear factors {#ex-two}
Express $\dfrac{5x + 1}{(x - 1)(x + 2)}$ in partial fractions.
::: solution
Write $\dfrac{5x + 1}{(x - 1)(x + 2)} \equiv \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$. Multiplying by $(x - 1)(x + 2)$:

$$
5x + 1 \equiv A(x + 2) + B(x - 1).
$$

Put $x = 1$: $6 = 3A$, so $A = 2$. Put $x = -2$: $-9 = -3B$, so $B = 3$. Hence

$$
\frac{5x + 1}{(x - 1)(x + 2)} \equiv \frac{2}{x - 1} + \frac{3}{x + 2},
$$

which matches the sum at the start of the chapter. Check with $x = 0$: the left side is $\dfrac{1}{-2} = -\tfrac{1}{2}$; the right side is $-2 + \tfrac{3}{2} = -\tfrac{1}{2}$ ✓.
:::
:::

::: widget plot
f: (5x + 1)/((x - 1)(x + 2)); A/(x - 1) + B/(x + 2)
x: -5, 5
y: -10, 10
sliders: A=1:-4:4:0.5; B=1:-4:4:0.5
labels: y=\frac{5x+1}{(x-1)(x+2)}; y=\frac{A}{x-1}+\frac{B}{x+2}
caption: Can you find the partial fractions by eye? Adjust $A$ and $B$ until the second curve lies exactly on top of the first. Only one pair works — $A = 2$, $B = 3$, as in [[#ex-two]] — which is the uniqueness in [[#thm-distinct]]. Notice that $A$ controls the behaviour near the asymptote $x = 1$, and $B$ near $x = -2$.
:::

The values can be read off even faster. In [[#thm-distinct]], $A = \dfrac{p(a)}{a - b}$ is what you get by **covering up** the factor $(x - a)$ in the original fraction and putting $x = a$ into what is left. For [[#ex-two]]: cover $(x - 1)$ in $\dfrac{5x + 1}{(x - 1)(x + 2)}$ and put $x = 1$ into $\dfrac{5x + 1}{x + 2}$, giving $\dfrac{6}{3} = 2$. This shortcut is called the **cover-up rule**. It works only for non-repeated linear factors; use it to check your answers.

### A second method: comparing coefficients

Substituting values is usually fastest, but there is a second method that always works and is worth knowing, because it is the one that generalises. Expand the right-hand side of the identity, collect the powers of $x$, and use the fact that the two sides must have **the same coefficients** ([[functions-and-graphs/polynomials#cor-identity]]). Each power of $x$ gives one equation, and the equations are solved simultaneously.

For [[#ex-two]], $5x + 1 \equiv A(x + 2) + B(x - 1) = (A + B)x + (2A - B)$. Comparing coefficients of $x$: $A + B = 5$. Comparing constant terms: $2A - B = 1$. Adding the two equations, $3A = 6$, so $A = 2$ and $B = 3$ — the same answer as before, as it must be.

The two methods can be mixed freely: substitute where a bracket becomes zero, and compare coefficients for whatever is left. Good practice is to find the constants by one method and check them by the other.

::: example Factorise first {#ex-factorise}
Express $\dfrac{x + 7}{x^2 - x - 6}$ in partial fractions.
::: solution
First factorise the denominator: $x^2 - x - 6 = (x - 3)(x + 2)$. Then

$$
x + 7 \equiv A(x + 2) + B(x - 3).
$$

Put $x = 3$: $10 = 5A$, so $A = 2$. Put $x = -2$: $5 = -5B$, so $B = -1$. Hence

$$
\frac{x + 7}{x^2 - x - 6} \equiv \frac{2}{x - 3} - \frac{1}{x + 2}.
$$
:::
:::

::: example Three linear factors {#ex-three}
Express $\dfrac{2x^2 - 7x + 3}{(x - 1)(x + 1)(x - 2)}$ in partial fractions.
::: solution
Write it as $\dfrac{A}{x - 1} + \dfrac{B}{x + 1} + \dfrac{C}{x - 2}$, so that

$$
2x^2 - 7x + 3 \equiv A(x + 1)(x - 2) + B(x - 1)(x - 2) + C(x - 1)(x + 1).
$$

Put $x = 1$: $2 - 7 + 3 = -2 = A(2)(-1)$, so $A = 1$.

Put $x = -1$: $2 + 7 + 3 = 12 = B(-2)(-3)$, so $B = 2$.

Put $x = 2$: $8 - 14 + 3 = -3 = C(1)(3)$, so $C = -1$.

$$
\frac{2x^2 - 7x + 3}{(x - 1)(x + 1)(x - 2)} \equiv \frac{1}{x - 1} + \frac{2}{x + 1} - \frac{1}{x - 2}.
$$

Check by comparing the $x^2$ coefficients in the identity: $A + B + C = 1 + 2 - 1 = 2$ ✓.
:::
:::

Linear factors need not have $x$ on its own. A factor such as $2x - 1$ is handled in exactly the same way: it becomes zero at $x = \tfrac{1}{2}$, so that is the value to substitute. Fractions in the substitution are nothing to fear; they usually cancel neatly.

::: example A factor 2x − 1 {#ex-ax-b}
Express $\dfrac{7x + 4}{(2x - 1)(x + 2)}$ in partial fractions.
::: solution
Write $\dfrac{7x + 4}{(2x - 1)(x + 2)} \equiv \dfrac{A}{2x - 1} + \dfrac{B}{x + 2}$, so that

$$
7x + 4 \equiv A(x + 2) + B(2x - 1).
$$

Put $x = \tfrac{1}{2}$: $\tfrac{7}{2} + 4 = \tfrac{15}{2} = A \cdot \tfrac{5}{2}$, so $A = 3$.

Put $x = -2$: $-14 + 4 = -10 = B(-5)$, so $B = 2$.

$$
\frac{7x + 4}{(2x - 1)(x + 2)} \equiv \frac{3}{2x - 1} + \frac{2}{x + 2}.
$$

Check the coefficients of $x$: $A + 2B = 3 + 4 = 7$ ✓.
:::
:::

::: quiz
In $\dfrac{4x - 3}{(x - 2)(x + 1)} \equiv \dfrac{A}{x - 2} + \dfrac{B}{x + 1}$, what is $A$?
- [x] $\dfrac{5}{3}$
- [ ] $\dfrac{7}{3}$
- [ ] $5$
- [ ] $-\dfrac{5}{3}$
::: solution
Cover up $(x - 2)$ and put $x = 2$ into $\dfrac{4x - 3}{x + 1}$: $A = \dfrac{8 - 3}{2 + 1} = \dfrac{5}{3}$. The value $\dfrac{7}{3}$ is $B$: cover up $(x + 1)$ and put $x = -1$ into $\dfrac{4x - 3}{x - 2}$, giving $\dfrac{-7}{-3}$.
:::
:::

## A repeated factor {#sec-repeated}

When a factor is repeated, as in $\dfrac{5x^2 - 5x - 3}{(x - 1)^2(x + 2)}$, two fractions are not enough: we need one for each power of the repeated factor.

::: theorem Partial fractions with a repeated factor {#thm-repeated}
Let $a \ne b$ and let $p(x)$ have degree at most $2$. Then there are unique constants $A$, $B$ and $C$ with

$$
\frac{p(x)}{(x - a)^2(x - b)} \equiv \frac{A}{x - a} + \frac{B}{(x - a)^2} + \frac{C}{x - b}.
$$ {#eq-repeated}
:::

::: proof
Multiplying by $(x - a)^2(x - b)$, the statement is equivalent to the identity

$$
p(x) \equiv A(x - a)(x - b) + B(x - b) + C(x - a)^2.
$$

Putting $x = a$ gives $p(a) = B(a - b)$, so $B = \dfrac{p(a)}{a - b}$; putting $x = b$ gives $C = \dfrac{p(b)}{(b - a)^2}$. With these values, $h(x) = p(x) - B(x - b) - C(x - a)^2$ has degree at most $2$ and satisfies $h(a) = 0$ and $h(b) = 0$. By the factor theorem ([[functions-and-graphs/polynomials#thm-factor]]) it is divisible by $(x - a)(x - b)$, so $h(x) = A(x - a)(x - b)$ for a constant $A$ — which is exactly the identity. All three constants were forced, so they are unique.
:::

In practice: substitute the two "easy" values of $x$ to find $B$ and $C$, then compare the coefficients of $x^2$ (or substitute any third value, such as $x = 0$) to find $A$.

::: intuition Counting the unknowns
Why three fractions for a denominator of degree $3$? Count. A proper fraction over $(x - a)^2(x - b)$ has a numerator of degree at most $2$, which has three coefficients that can be chosen freely. So the partial fractions must also contain exactly three unknown constants: fewer could not match every possible numerator, and more would not be determined. With only $\dfrac{B}{(x - a)^2} + \dfrac{C}{x - b}$ there are two unknowns for three coefficients, and the equations usually contradict each other. The same count explains the rule in general: the number of unknown constants equals the degree of the denominator.
:::

::: example A repeated factor {#ex-repeated}
Express $\dfrac{5x^2 - 5x - 3}{(x - 1)^2(x + 2)}$ in partial fractions.
::: solution
Write

$$
5x^2 - 5x - 3 \equiv A(x - 1)(x + 2) + B(x + 2) + C(x - 1)^2.
$$

Put $x = 1$: $5 - 5 - 3 = -3 = 3B$, so $B = -1$.

Put $x = -2$: $20 + 10 - 3 = 27 = 9C$, so $C = 3$.

Compare the coefficients of $x^2$: $5 = A + C$, so $A = 2$.

$$
\frac{5x^2 - 5x - 3}{(x - 1)^2(x + 2)} \equiv \frac{2}{x - 1} - \frac{1}{(x - 1)^2} + \frac{3}{x + 2}.
$$

Check with $x = 0$: the left side is $\dfrac{-3}{1 \times 2} = -\tfrac{3}{2}$; the right side is $-2 - 1 + \tfrac{3}{2} = -\tfrac{3}{2}$ ✓.
:::
:::

::: warning The right form, before any algebra
Most errors with partial fractions are made before any number is calculated, by choosing the wrong form.

- A repeated factor $(x - a)^2$ needs **both** $\dfrac{A}{x - a}$ and $\dfrac{B}{(x - a)^2}$. Writing only $\dfrac{B}{(x - a)^2}$ leaves too few unknowns, and the equations have no solution.
- The denominator must be **fully factorised** first: $x^2 - x - 6$ is $(x - 3)(x + 2)$, and $x^2 - 4$ is $(x - 2)(x + 2)$.
- The fraction must be **proper**. If the degree on top is not smaller, divide first (next section); otherwise the identity cannot balance.
:::

::: quiz
Which is the correct form for the partial fractions of $\dfrac{x + 5}{(x - 2)^2(x + 1)}$?
- [ ] $\dfrac{A}{(x - 2)^2} + \dfrac{B}{x + 1}$
- [x] $\dfrac{A}{x - 2} + \dfrac{B}{(x - 2)^2} + \dfrac{C}{x + 1}$
- [ ] $\dfrac{Ax + B}{(x - 2)^2} + \dfrac{C}{x + 1}$ is the only possible form
- [ ] $\dfrac{A}{x - 2} + \dfrac{B}{x - 2} + \dfrac{C}{x + 1}$
::: solution
The repeated factor needs a fraction for each power, $(x - 2)$ and $(x - 2)^2$, and the factor $(x + 1)$ needs its own. The first option has too few unknowns, and the last has two fractions that are really one. The third form can also be made to work, since $\dfrac{Ax + B}{(x - 2)^2} = \dfrac{A}{x - 2} + \dfrac{2A + B}{(x - 2)^2}$, but it is not the standard form and it is not the only one.
:::
:::

## Improper fractions {#sec-improper}

If the numerator's degree is at least the denominator's, first divide, as in [[functions-and-graphs/polynomials#def-division]]: $\dfrac{p(x)}{q(x)} = s(x) + \dfrac{r(x)}{q(x)}$ with a polynomial $s(x)$ and a **proper** remainder fraction. Then split the remainder.

::: example An improper fraction {#ex-improper}
Express $\dfrac{x^2 + 3x + 5}{(x + 1)(x + 2)}$ in partial fractions.
::: solution
The denominator is $x^2 + 3x + 2$, of the same degree as the numerator. Divide: $x^2 + 3x + 5 = (x^2 + 3x + 2) + 3$, so

$$
\frac{x^2 + 3x + 5}{(x + 1)(x + 2)} = 1 + \frac{3}{(x + 1)(x + 2)}.
$$

Now $3 \equiv A(x + 2) + B(x + 1)$. Put $x = -1$: $A = 3$. Put $x = -2$: $3 = -B$, so $B = -3$. Hence

$$
\frac{x^2 + 3x + 5}{(x + 1)(x + 2)} \equiv 1 + \frac{3}{x + 1} - \frac{3}{x + 2}.
$$

The $1$ explains the graph: far from the origin the two fractions are tiny, so the curve has the horizontal asymptote $y = 1$.
:::
:::

### Reading a graph from its partial fractions

Partial fractions also show at a glance what the graph of a rational function looks like. Each fraction $\dfrac{A}{x - a}$ is a hyperbola translated to have the vertical asymptote $x = a$ (see [[functions-and-graphs/transformations-of-graphs]]); near $x = a$ that piece is huge and the others are of ordinary size, so the whole graph behaves like $\dfrac{A}{x - a}$ there. The sign of $A$ tells you on which side of the asymptote the graph goes up and on which it goes down. Far from the origin every fraction is tiny, so the graph approaches the polynomial part: the line $y = 1$ in [[#ex-improper]], the line $y = 0$ for a proper fraction.

::: widget plot
f: (x^2 + 3x + 5)/((x + 1)(x + 2)); 1 + 3/(x + 1); 1 - 3/(x + 2)
x: -6, 4
y: -8, 10
hlines: 1
vlines: -1; -2
labels: y=\frac{x^2+3x+5}{(x+1)(x+2)}; y=1+\frac{3}{x+1}; y=1-\frac{3}{x+2}
caption: The function of [[#ex-improper]] with two of its pieces. Near $x = -1$ the graph follows $1 + \frac{3}{x+1}$ closely; near $x = -2$ it follows $1 - \frac{3}{x+2}$; far away it hugs its asymptote $y = 1$.
:::

::: remark Factors that do not factorise
Not every denominator splits into linear factors with real numbers. A quadratic factor with negative discriminant, such as $x^2 + 1$, stays as it is, and its partial fraction has a linear numerator: for example $\dfrac{3x + 1}{(x - 1)(x^2 + 1)} \equiv \dfrac{2}{x - 1} + \dfrac{-2x + 1}{x^2 + 1}$. This case is met in further study; at this level every denominator splits into linear factors.
:::

## Partial fractions at work {#sec-uses}

The pay-off comes in sums, integrals and series. Here is a sum.

::: example A collapsing sum {#ex-telescoping}
Use partial fractions to find $\dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3} + \dfrac{1}{3 \times 4} + \cdots + \dfrac{1}{n(n + 1)}$.
::: solution
First, $\dfrac{1}{k(k + 1)} \equiv \dfrac{A}{k} + \dfrac{B}{k + 1}$ with $1 \equiv A(k + 1) + Bk$. Put $k = 0$: $A = 1$; put $k = -1$: $B = -1$. So

$$
\frac{1}{k(k + 1)} = \frac{1}{k} - \frac{1}{k + 1}.
$$

Write each term of the sum this way:

$$
\left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \left(\frac{1}{3} - \frac{1}{4}\right) + \cdots + \left(\frac{1}{n} - \frac{1}{n + 1}\right).
$$

Every fraction except the first and the last cancels with its neighbour, and the sum is $1 - \dfrac{1}{n + 1} = \dfrac{n}{n + 1}$. For $n = 3$: $\tfrac{1}{2} + \tfrac{1}{6} + \tfrac{1}{12} = \tfrac{9}{12} = \tfrac{3}{4}$ ✓. A sum that collapses like this is called **telescoping**.
:::
:::

::: application Why calculus needs partial fractions
In integration, $\dfrac{5x + 1}{(x - 1)(x + 2)}$ has no obvious antiderivative, but each partial fraction does: $\int \dfrac{2}{x - 1}\,dx = 2\ln\lvert x - 1\rvert + c$. Engineers analysing electrical circuits and control systems split complicated rational functions into partial fractions for the same reason: each simple piece describes one simple behaviour of the system, such as a decay at a particular rate, and the whole response is their sum.
:::

::: history
Partial fractions were developed for calculus. In the early $1700$s Gottfried Wilhelm Leibniz and Johann Bernoulli used them to integrate rational functions, which led them to ask whether every polynomial can be split into linear and quadratic factors — a question settled only later by the fundamental theorem of algebra. The telescoping sum of [[#ex-telescoping]] was known to Leibniz, who found it while summing the reciprocals of the triangular numbers.
:::

## Where this leads {#sec-next}

Partial fractions are used mainly in [[integration/standard-integrals]] and [[integration/integration-by-substitution]], where they turn a rational function into logarithms, and in [[integration/differential-equations]]. Telescoping sums return in [[sequences-and-proof/sigma-notation]], and the binomial expansion of [[sequences-and-proof/binomial-expansion]] expands each partial fraction as a series. At university, partial fractions with complex numbers split **every** rational function into linear pieces. More generally, the idea of this chapter — break a complicated object into simple pieces that can be handled one at a time, then add the results — runs through the whole of mathematics, from Fourier series in physics to the analysis of algorithms in computing.

::: summary
- A rational function $\dfrac{p(x)}{q(x)}$ is proper if the degree of $p$ is less than the degree of $q$.
- For distinct linear factors: $\dfrac{p(x)}{(x - a)(x - b)} \equiv \dfrac{A}{x - a} + \dfrac{B}{x - b}$; one fraction for each factor.
- For a repeated factor: $\dfrac{p(x)}{(x - a)^2(x - b)} \equiv \dfrac{A}{x - a} + \dfrac{B}{(x - a)^2} + \dfrac{C}{x - b}$.
- Multiply through to get an identity, substitute the roots of the factors, and compare coefficients for any constant left.
- The cover-up rule gives the coefficient of a non-repeated factor in one step; use it to check.
- An improper fraction must be divided first: a polynomial plus a proper fraction.
- Partial fractions make sums telescope and make rational functions easy to integrate.
:::

## Exercises

::: exercise Two factors {level=1 check="3"}
Find $A$ and $B$ with $\dfrac{4x + 5}{(x + 1)(x + 2)} \equiv \dfrac{A}{x + 1} + \dfrac{B}{x + 2}$. Enter $B$.
::: solution
$4x + 5 \equiv A(x + 2) + B(x + 1)$. Put $x = -1$: $1 = A$. Put $x = -2$: $-3 = -B$, so $B = 3$.
:::
:::

::: exercise A famous pair {level=1 check="-1"}
Find $A$ and $B$ with $\dfrac{1}{x(x + 1)} \equiv \dfrac{A}{x} + \dfrac{B}{x + 1}$. Enter $B$.
::: solution
$1 \equiv A(x + 1) + Bx$. Put $x = 0$: $A = 1$. Put $x = -1$: $1 = -B$, so $B = -1$. So $\dfrac{1}{x(x + 1)} \equiv \dfrac{1}{x} - \dfrac{1}{x + 1}$.
:::
:::

::: exercise With the cover-up rule {level=1 check="4"}
Express $\dfrac{6x - 2}{(x + 1)(x - 3)}$ in partial fractions. Enter the numerator of the fraction with denominator $x - 3$.
::: solution
Cover $(x + 1)$ and put $x = -1$ into $\dfrac{6x - 2}{x - 3}$: $\dfrac{-8}{-4} = 2$. Cover $(x - 3)$ and put $x = 3$ into $\dfrac{6x - 2}{x + 1}$: $\dfrac{16}{4} = 4$. So the fraction is $\dfrac{2}{x + 1} + \dfrac{4}{x - 3}$, and the answer is $4$.
:::
:::

::: exercise Factorise the denominator {level=2 check="17/7"}
Express $\dfrac{2x + 11}{x^2 + x - 12}$ in partial fractions. Enter the numerator of the fraction with denominator $x - 3$.
::: solution
$x^2 + x - 12 = (x - 3)(x + 4)$. Then $2x + 11 \equiv A(x + 4) + B(x - 3)$. Put $x = 3$: $17 = 7A$, so $A = \tfrac{17}{7}$. Put $x = -4$: $3 = -7B$, so $B = -\tfrac{3}{7}$. Hence $\dfrac{2x + 11}{x^2 + x - 12} \equiv \dfrac{17}{7(x - 3)} - \dfrac{3}{7(x + 4)}$. Check the $x$ coefficients: $A + B = \tfrac{14}{7} = 2$ ✓.
:::
:::

::: exercise A factor 3x + 2 {level=2 check="5/4"}
Express $\dfrac{x + 8}{(3x + 2)(x - 2)}$ in partial fractions. Enter the numerator of the fraction with denominator $x - 2$.
::: solution
$x + 8 \equiv A(x - 2) + B(3x + 2)$, with $A$ over $3x + 2$ and $B$ over $x - 2$. Put $x = 2$: $10 = 8B$, so $B = \tfrac{5}{4}$. Put $x = -\tfrac{2}{3}$: $\tfrac{22}{3} = A \cdot \left(-\tfrac{8}{3}\right)$, so $A = -\tfrac{22}{8} = -\tfrac{11}{4}$. Hence

$$
\frac{x + 8}{(3x + 2)(x - 2)} \equiv \frac{5}{4(x - 2)} - \frac{11}{4(3x + 2)}.
$$

Check the $x$ coefficients: $A + 3B = -\tfrac{11}{4} + \tfrac{15}{4} = 1$ ✓.
:::
:::

::: exercise Only a repeated factor {level=2 check="4"}
Find $A$ and $B$ with $\dfrac{3x + 1}{(x - 1)^2} \equiv \dfrac{A}{x - 1} + \dfrac{B}{(x - 1)^2}$. Enter $B$.
::: solution
$3x + 1 \equiv A(x - 1) + B$. Put $x = 1$: $B = 4$. Compare $x$ coefficients: $A = 3$. So $\dfrac{3x + 1}{(x - 1)^2} \equiv \dfrac{3}{x - 1} + \dfrac{4}{(x - 1)^2}$. (Directly: $3x + 1 = 3(x - 1) + 4$.)
:::
:::

::: exercise An improper fraction {level=2 check="3"}
Express $\dfrac{2x^2 + x + 3}{(x - 1)(x + 1)}$ in the form $P + \dfrac{A}{x - 1} + \dfrac{B}{x + 1}$. Enter $A$.
::: solution
The denominator is $x^2 - 1$. Divide: $2x^2 + x + 3 = 2(x^2 - 1) + x + 5$, so the fraction is $2 + \dfrac{x + 5}{(x - 1)(x + 1)}$ and $P = 2$. Then $x + 5 \equiv A(x + 1) + B(x - 1)$: $x = 1$ gives $6 = 2A$, $A = 3$; $x = -1$ gives $4 = -2B$, $B = -2$. So the answer is $2 + \dfrac{3}{x - 1} - \dfrac{2}{x + 1}$, with $A = 3$.
:::
:::

::: exercise A repeated factor and a single one {level=3 check="1/2"}
Express $\dfrac{x^2 + 2x + 5}{(x - 1)^2(x + 3)}$ as $\dfrac{A}{x - 1} + \dfrac{B}{(x - 1)^2} + \dfrac{C}{x + 3}$. Enter $A$.
::: hint
After finding $B$ and $C$ by substitution, compare the coefficients of $x^2$.
:::
::: solution
$x^2 + 2x + 5 \equiv A(x - 1)(x + 3) + B(x + 3) + C(x - 1)^2$.

Put $x = 1$: $8 = 4B$, so $B = 2$. Put $x = -3$: $9 - 6 + 5 = 8 = 16C$, so $C = \tfrac{1}{2}$. Compare $x^2$: $1 = A + C$, so $A = \tfrac{1}{2}$.

Check with $x = 0$: left $\dfrac{5}{3}$; right $-\tfrac{1}{2} + 2 + \tfrac{1}{6} = \tfrac{-3 + 12 + 1}{6} = \tfrac{10}{6} = \tfrac{5}{3}$ ✓.
:::
:::

::: exercise A telescoping sum {level=3 check="99/100"}
Find the exact value of $\displaystyle \sum_{k=1}^{99} \frac{1}{k(k + 1)} = \frac{1}{1 \times 2} + \frac{1}{2 \times 3} + \cdots + \frac{1}{99 \times 100}$.
::: hint
Use [[#ex-telescoping]].
:::
::: solution
Each term is $\dfrac{1}{k} - \dfrac{1}{k + 1}$, and the sum telescopes to $1 - \dfrac{1}{100} = \dfrac{99}{100}$.
:::
:::

::: exercise A cubic over a quadratic {level=3 check="1/2"}
Find constants with $\dfrac{x^3}{x^2 - 1} \equiv Px + Q + \dfrac{A}{x - 1} + \dfrac{B}{x + 1}$. Enter $A$. What does the result say about the graph of $y = \dfrac{x^3}{x^2 - 1}$ far from the origin?
::: hint
Divide $x^3$ by $x^2 - 1$ first.
:::
::: solution
$x^3 = x(x^2 - 1) + x$, so $\dfrac{x^3}{x^2 - 1} = x + \dfrac{x}{(x - 1)(x + 1)}$: $P = 1$, $Q = 0$. Then $x \equiv A(x + 1) + B(x - 1)$: $x = 1$ gives $A = \tfrac{1}{2}$, and $x = -1$ gives $-1 = -2B$, so $B = \tfrac{1}{2}$. So

$$
\frac{x^3}{x^2 - 1} \equiv x + \frac{1}{2(x - 1)} + \frac{1}{2(x + 1)}.
$$

Far from the origin the two fractions are tiny, so the graph gets closer and closer to the line $y = x$: a **slanted asymptote**. It also has vertical asymptotes $x = 1$ and $x = -1$.
:::
:::

::: exercise Gaps of two {level=3 check="175/264"}
(a) Show that for constants $a \ne b$,
$$
\frac{1}{(x - a)(x - b)} \equiv \frac{1}{a - b}\left(\frac{1}{x - a} - \frac{1}{x - b}\right).
$$
(b) Hence find the exact value of $\displaystyle \sum_{k=1}^{10} \frac{1}{k(k + 2)}$.
::: hint
In (b), write out the first few and last few terms of $\dfrac{1}{2}\left(\dfrac{1}{k} - \dfrac{1}{k + 2}\right)$ and see which ones survive.
:::
::: solution
(a) $1 \equiv A(x - b) + B(x - a)$. Put $x = a$: $A = \dfrac{1}{a - b}$. Put $x = b$: $B = \dfrac{1}{b - a} = -\dfrac{1}{a - b}$. This is the stated identity.

(b) With $a = 0$ and $b = -2$: $\dfrac{1}{k(k + 2)} = \dfrac{1}{2}\left(\dfrac{1}{k} - \dfrac{1}{k + 2}\right)$. In the sum from $k = 1$ to $10$, each $-\dfrac{1}{k + 2}$ cancels with the $+\dfrac{1}{k + 2}$ two terms later. What survives is the two positive terms at the start and the two negative terms at the end:

$$
\sum_{k=1}^{10} \frac{1}{k(k + 2)} = \frac{1}{2}\left(1 + \frac{1}{2} - \frac{1}{11} - \frac{1}{12}\right) = \frac{1}{2} \cdot \frac{198 - 12 - 11}{132} = \frac{175}{264}.
$$

The telescoping now skips one term each time, but the idea is the same as in [[#ex-telescoping]].
:::
:::

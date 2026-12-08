To sketch $y = (x + 3)(2x + 1)(x - 2)$ is quick: the roots $-3$, $-\tfrac{1}{2}$ and $2$ can be read straight from the brackets. But the same cubic is usually written expanded, as

$$
y = 2x^3 + 3x^2 - 11x - 6,
$$

and then the roots are hidden. For quadratics, factorising and the formula find them. For cubics there is a formula too, but it is long and awkward, and it is not taught at school. Instead we use a simple but powerful idea: if we can spot **one** root $a$, then $x - a$ is a factor, dividing by it leaves a quadratic, and the quadratic we already know how to handle.

This chapter makes that idea precise. We learn to divide one polynomial by another, prove the **remainder theorem** and the **factor theorem**, and use them to factorise, solve and sketch cubics.

## Dividing polynomials {#sec-division}

Recall from [[functions-and-graphs/graph-shapes#def-cubic]] that a **polynomial** in $x$ is an expression $a_nx^n + \cdots + a_1x + a_0$ with constant coefficients; its **degree** is the highest power with a non-zero coefficient. Polynomials can be added, subtracted and multiplied, and the results are polynomials again. Division is like division of whole numbers: it usually leaves a remainder.

::: definition Quotient and remainder {#def-division}
When a polynomial $f(x)$ (the **dividend**) is divided by a polynomial $g(x)$ of degree at least $1$ (the **divisor**), the **quotient** $q(x)$ and **remainder** $r(x)$ are the polynomials with

$$
f(x) = g(x)\,q(x) + r(x)
$$ {#eq-division}

and with the degree of $r(x)$ less than the degree of $g(x)$. When the divisor is linear, $x - a$, the remainder is a constant $R$.
:::

This is the same as $17 = 5 \times 3 + 2$: dividend $17$, divisor $5$, quotient $3$, remainder $2$, with the remainder smaller than the divisor. When the remainder is $0$, the divisor is a **factor**.

To divide, use **long division**, set out exactly like long division of numbers. At each step divide the leading term of what is left by the leading term of the divisor, multiply back and subtract.

::: example Long division {#ex-long-division}
Divide $2x^3 + 3x^2 - 11x - 6$ by $x - 2$.
::: solution
Step 1: $2x^3 \div x = 2x^2$. Multiply: $2x^2(x - 2) = 2x^3 - 4x^2$. Subtract: $(2x^3 + 3x^2) - (2x^3 - 4x^2) = 7x^2$. Bring down $-11x$: we now have $7x^2 - 11x$.

Step 2: $7x^2 \div x = 7x$. Multiply: $7x(x - 2) = 7x^2 - 14x$. Subtract: $(7x^2 - 11x) - (7x^2 - 14x) = 3x$. Bring down $-6$: $3x - 6$.

Step 3: $3x \div x = 3$. Multiply: $3(x - 2) = 3x - 6$. Subtract: $0$.

So the quotient is $2x^2 + 7x + 3$ and the remainder is $0$:

$$
2x^3 + 3x^2 - 11x - 6 = (x - 2)(2x^2 + 7x + 3).
$$

Check by expanding: $2x^3 + 7x^2 + 3x - 4x^2 - 14x - 6 = 2x^3 + 3x^2 - 11x - 6$. ✓
:::
:::

There is a second method that many find quicker: **comparing coefficients**. Since the quotient of a cubic by a linear divisor is a quadratic, write

$$
2x^3 + 3x^2 - 11x - 6 = (x - 2)(Ax^2 + Bx + C).
$$

Comparing the $x^3$ terms gives $A = 2$; the constant terms give $-2C = -6$, so $C = 3$; the $x^2$ terms give $B - 2A = 3$, so $B = 7$. (The $x$ terms, $C - 2B = 3 - 14 = -11$, confirm the answer.) Use whichever method you trust; both must agree.

::: warning Missing powers
When a power of $x$ is missing from the dividend, put it in with coefficient $0$ before dividing. To divide $x^3 - 7x + 6$ by $x - 1$, write it as $x^3 + 0x^2 - 7x + 6$. Without the gap-filler, the columns slip and every later line is wrong. The same applies when comparing coefficients: the $x^2$-coefficient of $x^3 - 7x + 6$ is $0$, and that is an equation like any other.
:::

## The remainder theorem {#sec-remainder}

Long division is not needed if we only want the remainder.

::: theorem The remainder theorem {#thm-remainder}
When a polynomial $f(x)$ is divided by $x - a$, the remainder is $f(a)$. More generally, when it is divided by $px - q$ (with $p \ne 0$), the remainder is $f\!\left(\dfrac{q}{p}\right)$.
:::

::: proof
By [[#eq-division]], $f(x) = (x - a)\,q(x) + R$ for some polynomial $q(x)$ and a constant $R$. This is an identity: it holds for every $x$. Put $x = a$: the first term is $0 \times q(a) = 0$, so $f(a) = R$.

For the divisor $px - q$, in the same way $f(x) = (px - q)\,q_1(x) + R$; putting $x = \dfrac{q}{p}$ makes the bracket $0$, so $f\!\left(\dfrac{q}{p}\right) = R$.
:::

::: example Finding a remainder {#ex-remainder}
Find the remainder when $f(x) = x^3 - 4x^2 + 5x - 7$ is divided by (a) $x - 3$; (b) $x + 2$; (c) $2x - 1$.
::: solution
(a) $f(3) = 27 - 36 + 15 - 7 = -1$.

(b) $x + 2 = x - (-2)$, so the remainder is $f(-2) = -8 - 16 - 10 - 7 = -41$.

(c) $2x - 1 = 0$ when $x = \tfrac{1}{2}$, so the remainder is $f\!\left(\tfrac{1}{2}\right) = \tfrac{1}{8} - 1 + \tfrac{5}{2} - 7 = \tfrac{1 - 8 + 20 - 56}{8} = -\tfrac{43}{8}$.
:::
:::

::: quiz
What is the remainder when $x^4 + x + 1$ is divided by $x + 1$?
- [ ] $3$
- [x] $1$
- [ ] $-1$
- [ ] $0$
::: solution
Divide by $x - (-1)$, so the remainder is $f(-1) = (-1)^4 + (-1) + 1 = 1 - 1 + 1 = 1$. The answer $3$ comes from using $f(1)$ — the most common slip: the divisor $x + 1$ belongs to $a = -1$.
:::
:::

## The factor theorem {#sec-factor}

The most important special case is a remainder of zero.

::: theorem The factor theorem {#thm-factor}
Let $f(x)$ be a polynomial. Then $x - a$ is a factor of $f(x)$ if and only if $f(a) = 0$. More generally, $px - q$ is a factor of $f(x)$ if and only if $f\!\left(\dfrac{q}{p}\right) = 0$.
:::

::: proof
By [[#thm-remainder]], dividing $f(x)$ by $x - a$ gives $f(x) = (x - a)\,q(x) + f(a)$.

If $f(a) = 0$, this says $f(x) = (x - a)\,q(x)$, so $x - a$ is a factor.

Conversely, if $x - a$ is a factor, then $f(x) = (x - a)\,q(x)$ for some polynomial $q(x)$, and putting $x = a$ gives $f(a) = 0$. The case $px - q$ is the same with $x = \dfrac{q}{p}$.
:::

::: intuition Factors of numbers and of polynomials
For whole numbers, $7$ is a factor of $91$ because $91 \div 7$ leaves remainder $0$. The factor theorem says the same for polynomials, with one extra convenience: we never need to do the division to find the remainder, because substituting $x = a$ does it for us. Substitution is like a test that reads the remainder off without any long division.
:::

So the roots of a polynomial and its linear factors are two views of the same thing. To factorise a cubic, look for a value $a$ with $f(a) = 0$. Which values are worth trying? If the coefficients are integers and the leading coefficient is $1$, any whole-number root must divide the constant term, because $f(x) = (x - a)(x^2 + bx + c)$ has constant term $-ac$. So try the divisors of the constant, small ones first.

::: example Factorising a cubic {#ex-factorise}
Factorise $f(x) = x^3 - 7x + 6$ completely, and solve $f(x) = 0$.
::: solution
The constant is $6$, so try $\pm 1, \pm 2, \pm 3, \pm 6$. $f(1) = 1 - 7 + 6 = 0$, so $x - 1$ is a factor.

Compare coefficients in $x^3 + 0x^2 - 7x + 6 = (x - 1)(x^2 + Bx + C)$: constants give $-C = 6$, so $C = -6$; the $x^2$ terms give $B - 1 = 0$, so $B = 1$. Hence

$$
x^3 - 7x + 6 = (x - 1)(x^2 + x - 6) = (x - 1)(x + 3)(x - 2).
$$

The solutions of $f(x) = 0$ are $x = 1$, $x = -3$ and $x = 2$. Check: $f(2) = 8 - 14 + 6 = 0$ and $f(-3) = -27 + 21 + 6 = 0$. ✓
:::
:::

::: example Unknown coefficients {#ex-unknown}
$f(x) = x^3 + ax^2 + bx - 6$, where $a$ and $b$ are constants. Given that $x - 2$ is a factor of $f(x)$, and that the remainder when $f(x)$ is divided by $x + 1$ is $-12$, find $a$ and $b$. Then show that $f(x) = 0$ has only one real root.
::: solution
Factor theorem: $f(2) = 8 + 4a + 2b - 6 = 0$, so $4a + 2b = -2$, that is $2a + b = -1$.

Remainder theorem: $f(-1) = -1 + a - b - 6 = -12$, so $a - b = -5$.

Adding the two equations: $3a = -6$, so $a = -2$, and then $b = -1 - 2a = 3$. So $f(x) = x^3 - 2x^2 + 3x - 6$.

Dividing by $x - 2$: $f(x) = (x - 2)(x^2 + 3)$ (check: $x^3 + 3x - 2x^2 - 6$ ✓). The quadratic $x^2 + 3$ is at least $3$ for every $x$, so it has no real roots, and the only real root of $f(x) = 0$ is $x = 2$.
:::
:::

::: theorem Counting roots {#thm-count}
A polynomial of degree $n \ge 1$ has at most $n$ distinct real roots.
:::

::: proof
Suppose $f$ has degree $n$ and distinct roots $a_1, a_2, \ldots, a_k$. By [[#thm-factor]], $f(x) = (x - a_1)\,q_1(x)$, where $q_1$ has degree $n - 1$. For each other root $a_j$, $0 = f(a_j) = (a_j - a_1)\,q_1(a_j)$, and $a_j - a_1 \ne 0$, so $q_1(a_j) = 0$. Applying the factor theorem to $q_1$ takes out $(x - a_2)$, and so on. After all $k$ roots, $f(x) = (x - a_1)(x - a_2)\cdots(x - a_k)\,q_k(x)$ with $q_k$ a non-zero polynomial. Comparing degrees, $k \le n$.
:::

This rule also explains why comparing coefficients, used throughout this chapter, is allowed.

::: corollary Equal polynomials have equal coefficients {#cor-identity}
If two polynomials $f(x)$ and $g(x)$, each of degree at most $n$, take the same value for more than $n$ different values of $x$ — in particular, if $f(x) = g(x)$ for every $x$ — then they have exactly the same coefficients.
:::

::: proof
Let $h(x) = f(x) - g(x)$. Its degree is at most $n$, and it has more than $n$ roots. If $h$ had a non-zero coefficient, it would be a non-zero constant (with no roots at all) or a polynomial of degree between $1$ and $n$ (with at most $n$ roots, by [[#thm-count]]). Both are impossible, so every coefficient of $h$ is $0$, and the coefficients of $f$ and $g$ agree.
:::

An equation that holds for **every** value of $x$, such as $x^3 - 7x + 6 = (x - 1)(x^2 + x - 6)$, is called an **identity**, and is sometimes written with the sign $\equiv$. The corollary says that an identity between polynomials can be checked, or used, one power of $x$ at a time. That is what we do when we compare coefficients, and it is also why substituting convenient values of $x$ into an identity — the method of the remainder theorem — is legitimate. Both tricks come back in [[functions-and-graphs/partial-fractions]].

So a cubic has at most three roots, and — as shown in the exercises of [[functions-and-graphs/graph-shapes]] — at least one. Once one root is found and divided out, the remaining quadratic decides the rest: two more roots, a repeated root, or none.

::: quiz
$f(x)$ is a cubic with $f(-1) = 0$, $f(2) = 0$ and $f(5) = 0$. Which statement must be true?
- [ ] $f(x) = (x + 1)(x - 2)(x - 5)$
- [x] $f(x) = k(x + 1)(x - 2)(x - 5)$ for some constant $k \ne 0$
- [ ] $f$ may have a fourth root
- [ ] $x - 1$ is a factor of $f(x)$
::: solution
The factor theorem gives the three factors $(x + 1)$, $(x - 2)$ and $(x - 5)$. Their product is already a cubic, so the only thing left to choose is a constant multiplier $k$; the first option is the case $k = 1$, which need not hold. A cubic has at most three roots, so there is no fourth; and $f(1) = k \cdot 2 \cdot (-1) \cdot (-4) = 8k \ne 0$, so $x - 1$ is not a factor.
:::
:::

## Sketching cubics {#sec-sketching}

Now everything comes together. To sketch $y = f(x)$ for a cubic in expanded form: find a root with the factor theorem, factorise completely, then sketch from the factors as in [[functions-and-graphs/graph-shapes]], using the sign of the leading coefficient and the $y$-intercept $f(0)$.

::: example Sketching from expanded form {#ex-sketch}
Sketch (a) $y = 2x^3 + 3x^2 - 11x - 6$ and (b) $y = x^3 - 3x^2 + 4$.
::: solution
(a) From [[#ex-long-division]], $2x^3 + 3x^2 - 11x - 6 = (x - 2)(2x^2 + 7x + 3) = (x - 2)(2x + 1)(x + 3)$. The roots are $-3$, $-\tfrac{1}{2}$ and $2$; the $y$-intercept is $-6$; the leading coefficient $2$ is positive. The curve rises from the bottom left through $(-3, 0)$, turns at a maximum, comes down through $\left(-\tfrac{1}{2}, 0\right)$ and $(0, -6)$, turns at a minimum, and rises through $(2, 0)$ to the top right.

(b) Try divisors of $4$: $f(1) = 1 - 3 + 4 = 2$, $f(-1) = -1 - 3 + 4 = 0$. So $x + 1$ is a factor, and comparing coefficients, $x^3 - 3x^2 + 4 = (x + 1)(x^2 - 4x + 4) = (x + 1)(x - 2)^2$. The graph crosses the axis at $x = -1$, **touches** it at $x = 2$ (a minimum point on the axis), and has $y$-intercept $4$. It comes from the bottom left, crosses at $-1$, rises over a maximum through $(0, 4)$, comes down to touch at $(2, 0)$, and rises again.
:::
:::

::: widget plot
f: a*x^3 + b*x^2 + c*x + d
x: -5, 5
y: -20, 20
sliders: a=2:-3:3:1; b=3:-10:10:1; c=-11:-15:15:1; d=-6:-20:20:1
points: -3,0; -0.5,0; 2,0
caption: The cubic $y = ax^3 + bx^2 + cx + d$ starts as $2x^3 + 3x^2 - 11x - 6$, whose roots $-3$, $-\tfrac{1}{2}$ and $2$ are marked. Change only $d$: the whole curve slides up and down, and the roots move — the factor theorem's $f(a) = 0$ now fails at the marked points. Set $a = 1$, $b = -3$, $c = 0$, $d = 4$ to see the repeated root of [[#ex-sketch]](b).
:::

## Problems that lead to cubics {#sec-problems}

Cubic equations arise naturally from volumes, because a volume is a product of three lengths. Exam problems are usually built so that one root can be found by trying small numbers; the factor theorem then decides whether there are any others.

::: example A box with a given volume {#ex-box}
A cuboid has a square base of side $x$ cm and a height $3$ cm more than the side of the base. Its volume is $20\text{ cm}^3$. Show that $x^3 + 3x^2 - 20 = 0$, and prove that $x = 2$ is the only possible length.
::: solution
The volume is $x \times x \times (x + 3) = x^3 + 3x^2$, so $x^3 + 3x^2 = 20$, that is $x^3 + 3x^2 - 20 = 0$.

Let $f(x) = x^3 + 3x^2 - 20$. Trying $x = 2$: $f(2) = 8 + 12 - 20 = 0$, so $x - 2$ is a factor. Comparing coefficients in $x^3 + 3x^2 + 0x - 20 = (x - 2)(x^2 + Bx + C)$: the constants give $C = 10$, and the $x^2$ terms give $B - 2 = 3$, so $B = 5$. Hence

$$
f(x) = (x - 2)(x^2 + 5x + 10).
$$

The quadratic has discriminant $25 - 40 = -15 < 0$, so it has no real roots. The only real solution is $x = 2$: the box is $2$ cm by $2$ cm by $5$ cm. Check: $2 \times 2 \times 5 = 20$. ✓
:::
:::

::: widget plot
f: x^3 + 3x^2
x: -4, 3
y: -10, 30
hlines: 20
points: 2,20
caption: The volume $V = x^3 + 3x^2$ of the box in [[#ex-box]] against the side $x$, and the line $V = 20$. They meet only once, at $x = 2$. For lengths only $x > 0$ makes sense, but even the whole cubic meets the line just once: its local maximum, at $(-2, 4)$, is far below $20$.
:::

::: remark The rational root test
When the leading coefficient is not $1$, roots may be fractions. If a polynomial with integer coefficients has a rational root $\dfrac{q}{p}$ in lowest terms, then $q$ divides the constant term and $p$ divides the leading coefficient. For $2x^3 + 3x^2 - 11x - 6$ the candidates are $\pm 1, \pm 2, \pm 3, \pm 6, \pm\tfrac{1}{2}, \pm\tfrac{3}{2}$, and indeed $-\tfrac{1}{2}$ is a root. In practice, try whole numbers first.
:::

::: application Polynomials in computers
Computers evaluate polynomials constantly — to draw smooth curves in fonts and graphics, to approximate $\sin x$ and $e^x$, and to check data for transmission errors. A clever way to evaluate $f(a)$ is to rewrite $2x^3 + 3x^2 - 11x - 6$ as $((2x + 3)x - 11)x - 6$, which needs only three multiplications. The numbers that appear along the way are exactly the coefficients of the quotient on dividing by $x - a$ — so the same few steps give both the remainder $f(a)$ and the quotient. This is called **synthetic division**, or Horner's method.
:::

::: history
In *La Géométrie* ($1637$) René Descartes stated that if $a$ is a root of a polynomial equation, then the polynomial is divisible by $x - a$ — the factor theorem — and gave his rule of signs for counting positive roots. The general solution of cubic equations had been found earlier in Italy: Scipione del Ferro and Niccolò Tartaglia solved them in the early sixteenth century, and Gerolamo Cardano published the method in his *Ars Magna* in $1545$. That formula is rarely used today: factor-theorem methods, and numerical methods on computers, are quicker in practice.
:::

## Where this leads {#sec-next}

The factor theorem is used whenever a polynomial must be factorised: for the turning points of cubics in [[differentiation/stationary-points]], for the denominators of [[functions-and-graphs/partial-fractions]], and for the polynomial division that turns an improper algebraic fraction into a polynomial plus a proper fraction. [[sequences-and-proof/binomial-expansion]] expands powers like $(1 + x)^n$, another way to handle polynomials of high degree.

::: summary
- Dividing $f(x)$ by $g(x)$ gives $f(x) = g(x)q(x) + r(x)$ with the remainder of lower degree than the divisor; use long division or compare coefficients.
- Put in missing powers with coefficient $0$ before dividing.
- Remainder theorem: dividing $f(x)$ by $x - a$ leaves remainder $f(a)$; dividing by $px - q$ leaves $f\!\left(\tfrac{q}{p}\right)$.
- Factor theorem: $x - a$ is a factor of $f(x)$ exactly when $f(a) = 0$.
- To factorise a cubic: find a root among the divisors of the constant term, divide it out, then factorise the quadratic.
- A polynomial of degree $n$ has at most $n$ real roots.
- To sketch a cubic, factorise it and use the roots, the $y$-intercept and the sign of the leading coefficient.
:::

## Exercises

::: exercise A remainder {level=1 check="-1"}
Find the remainder when $x^3 + 2x^2 - 5x + 1$ is divided by $x - 1$.
::: solution
By the remainder theorem it is $f(1) = 1 + 2 - 5 + 1 = -1$.
:::
:::

::: exercise A given factor {level=1 check="2"}
Show that $x + 2$ is a factor of $f(x) = x^3 + x^2 - 4x - 4$, and solve $f(x) = 0$. Enter the largest root.
::: solution
$f(-2) = -8 + 4 + 8 - 4 = 0$, so $x + 2$ is a factor. Grouping, $f(x) = x^2(x + 1) - 4(x + 1) = (x + 1)(x^2 - 4) = (x + 1)(x - 2)(x + 2)$. The roots are $-2$, $-1$ and $2$; the largest is $2$.
:::
:::

::: exercise Quotient and remainder {level=1 check="11"}
Divide $x^3 + 4x^2 - 3x + 5$ by $x + 1$, giving the quotient and the remainder. Enter the remainder.
::: solution
Long division: $x^3 \div x = x^2$, leaving $3x^2 - 3x$; $3x^2 \div x = 3x$, leaving $-6x + 5$; $-6x \div x = -6$, leaving $5 + 6 = 11$. So the quotient is $x^2 + 3x - 6$ and the remainder is $11$. Check with the remainder theorem: $f(-1) = -1 + 4 + 3 + 5 = 11$. ✓
:::
:::

::: exercise Finding a coefficient {level=2 check="-2"}
Given that $x - 3$ is a factor of $2x^3 - 5x^2 + kx - 3$, find $k$.
::: solution
$f(3) = 54 - 45 + 3k - 3 = 6 + 3k = 0$, so $k = -2$. Then $f(x) = (x - 3)(2x^2 + x + 1)$.
:::
:::

::: exercise Solving a cubic {level=2 check="3"}
Solve $x^3 - 6x^2 + 11x - 6 = 0$. Enter the largest root.
::: solution
$f(1) = 1 - 6 + 11 - 6 = 0$, so $x - 1$ is a factor, and comparing coefficients $f(x) = (x - 1)(x^2 - 5x + 6) = (x - 1)(x - 2)(x - 3)$. The roots are $1$, $2$ and $3$; the largest is $3$.
:::
:::

::: exercise Dividing by 2x − 1 {level=2 check="13/2"}
Find the remainder when $4x^3 - 2x + 7$ is divided by $2x - 1$.
::: solution
The remainder is $f\!\left(\tfrac{1}{2}\right) = 4 \times \tfrac{1}{8} - 1 + 7 = \tfrac{1}{2} + 6 = \tfrac{13}{2}$.
:::
:::

::: exercise A touching point {level=2 check="2"}
Factorise $f(x) = x^3 - 3x^2 + 4$ and sketch $y = f(x)$. At which value of $x$ does the graph touch the $x$-axis?
::: solution
$f(-1) = 0$, so $f(x) = (x + 1)(x^2 - 4x + 4) = (x + 1)(x - 2)^2$. The graph crosses the axis at $x = -1$ and touches it at $x = 2$, where the squared factor is. The $y$-intercept is $4$, and the curve rises to the top right.
:::
:::

::: exercise Two conditions {level=3 check="-4"}
$f(x) = x^3 + ax^2 + bx + 6$. Given that $x - 1$ is a factor of $f(x)$ and that $f(x)$ leaves remainder $-12$ when divided by $x - 3$, find $a$ and $b$, and factorise $f(x)$ as far as possible using whole numbers. Enter $a$.
::: solution
$f(1) = 1 + a + b + 6 = 0$ gives $a + b = -7$. $f(3) = 27 + 9a + 3b + 6 = -12$ gives $9a + 3b = -45$, that is $3a + b = -15$. Subtracting the first equation: $2a = -8$, so $a = -4$ and $b = -3$.

So $f(x) = x^3 - 4x^2 - 3x + 6 = (x - 1)(x^2 - 3x - 6)$ (check: $x^3 - 3x^2 - 6x - x^2 + 3x + 6$ ✓). The quadratic has discriminant $9 + 24 = 33$, not a perfect square, so it does not factorise with whole numbers; its roots are $\dfrac{3 \pm \sqrt{33}}{2}$.
:::
:::

::: exercise A remainder of degree one {level=3 check="2"}
When a polynomial $p(x)$ is divided by $x - 1$ the remainder is $3$, and when it is divided by $x - 2$ the remainder is $5$. Find the remainder when $p(x)$ is divided by $(x - 1)(x - 2)$. It has the form $ax + b$; enter $a$.
::: hint
Write $p(x) = (x - 1)(x - 2)\,q(x) + ax + b$ and substitute $x = 1$ and $x = 2$.
:::
::: solution
The divisor has degree $2$, so the remainder has degree at most $1$: $p(x) = (x - 1)(x - 2)\,q(x) + ax + b$. Putting $x = 1$: $p(1) = a + b = 3$. Putting $x = 2$: $p(2) = 2a + b = 5$. Subtracting, $a = 2$, and $b = 1$. The remainder is $2x + 1$.
:::
:::

::: exercise A divisibility proof {level=3}
(a) Use the factor theorem to show that $x - a$ is a factor of $x^n - a^n$ for every whole number $n \ge 1$. (b) Deduce that $7^n - 1$ is divisible by $6$ for every whole number $n \ge 1$.
::: hint
In (b), take $x = 7$ and $a = 1$, and explain why the quotient is a whole number.
:::
::: solution
(a) Let $f(x) = x^n - a^n$. Then $f(a) = a^n - a^n = 0$, so by [[#thm-factor]] $x - a$ is a factor. In fact $x^n - a^n = (x - a)(x^{n-1} + ax^{n-2} + \cdots + a^{n-1})$, as expanding the right-hand side shows (the middle terms cancel in pairs).

(b) With $a = 1$: $x^n - 1 = (x - 1)(x^{n-1} + x^{n-2} + \cdots + 1)$. Put $x = 7$: $7^n - 1 = 6 \times (7^{n-1} + 7^{n-2} + \cdots + 1)$. The bracket is a sum of whole numbers, so $7^n - 1$ is $6$ times a whole number. For example $7^2 - 1 = 48 = 6 \times 8$.
:::
:::

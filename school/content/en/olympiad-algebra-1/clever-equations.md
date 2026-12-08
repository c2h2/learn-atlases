Try to solve

$$
x^4 - 5x^2 + 4 = 0.
$$

It has a fourth power, so the methods for linear and quadratic equations do not seem to apply. But look again: only $x^4 = (x^2)^2$ and $x^2$ appear. If we call $x^2$ by a new name, say $t$, the equation becomes $t^2 - 5t + 4 = 0$ — an ordinary quadratic, with $t = 1$ or $t = 4$. Then $x^2 = 1$ or $x^2 = 4$, and the four solutions are $x = \pm 1$ and $x = \pm 2$.

The equation was never really of degree four; it was a quadratic in disguise. Competition equations are almost always like this. They are built so that a direct attack is long and messy, while the right point of view makes them short. This chapter teaches the most common points of view: **substitution** (give a repeated expression a new name), **symmetry** (when $x$ and $y$ play the same role, work with $x + y$ and $xy$), and **combining equations** (add, subtract or multiply the equations of a system before solving).

## Two facts we use all the time

Almost every method in this chapter ends by splitting a product into factors, so we start with the rule that makes this work.

::: theorem Zero product rule {#thm-zero-product}
If $A \cdot B = 0$, then $A = 0$ or $B = 0$ (or both). The same holds for a product of more than two factors.
:::

::: proof
Suppose $A \cdot B = 0$ and $A \neq 0$. Then we may divide by $A$: $B = \dfrac{0}{A} = 0$. So if $A$ is not zero, $B$ must be. For three factors, $ABC = A \cdot (BC)$, so $A = 0$ or $BC = 0$, and in the second case $B = 0$ or $C = 0$.
:::

The rule is why we always move everything to one side and factorise, rather than divide. It is special to the number $0$: from $A \cdot B = 6$ we can conclude nothing about $A$ or $B$ on their own (they could be $2$ and $3$, or $12$ and $\frac12$, or infinitely many other pairs). So "make one side zero, then factorise the other" is the standard opening move for every equation that is not linear. Each method below is really a way of making that factorisation possible.

::: warning Do not divide by something that might be zero
Solving $x^2 = 3x$ by "dividing both sides by $x$" gives only $x = 3$ and **loses** the solution $x = 0$. Dividing is allowed only by a number known not to be zero. The safe way is to write $x^2 - 3x = 0$, so $x(x - 3) = 0$, and use [[#thm-zero-product]]: $x = 0$ or $x = 3$. In the same way, when $t = x^2$, the equation $t = 4$ gives *two* values $x = \pm 2$ — forgetting the negative one is just as common.
:::

## Substitution

::: definition Substitution {#def-substitution}
A **substitution** replaces an expression that appears several times in an equation, such as $x^2$, $\sqrt{x}$ or $x^2 + x$, by a single new letter. We solve the simpler equation for the new letter, then return to the original unknown by solving one or more easier equations.
:::

The skill is in *seeing* the repeated expression. Sometimes it is written out (as $x^2 + x$ below); sometimes you must create it, for example by noticing that $x^4 = (x^2)^2$ or that $x = (\sqrt{x})^2$.

::: example A quadratic in a quadratic {#ex-sub-quadratic}
Solve $(x^2 + x)^2 - 8(x^2 + x) + 12 = 0$.
::: solution
**Idea:** do not expand — the expression $x^2 + x$ appears twice, so call it $t$.

With $t = x^2 + x$: $t^2 - 8t + 12 = 0$, that is, $(t - 2)(t - 6) = 0$, so $t = 2$ or $t = 6$.

- $x^2 + x = 2$: $x^2 + x - 2 = 0$, $(x + 2)(x - 1) = 0$, so $x = 1$ or $x = -2$.
- $x^2 + x = 6$: $x^2 + x - 6 = 0$, $(x + 3)(x - 2) = 0$, so $x = 2$ or $x = -3$.

The solutions are $x = -3, -2, 1, 2$. Expanding first would have given $x^4 + 2x^3 - 7x^2 - 8x + 12 = 0$, which is much harder to factorise.
:::
:::

::: example An equation with a square root {#ex-sub-root}
Solve $x - 5\sqrt{x} + 6 = 0$.
::: solution
**Idea:** $x = (\sqrt{x})^2$, so with $t = \sqrt{x}$ this is a quadratic in $t$.

With $t = \sqrt{x}$ (so $t \ge 0$): $t^2 - 5t + 6 = 0$, $(t - 2)(t - 3) = 0$, $t = 2$ or $t = 3$. Both are allowed, as both are $\ge 0$. Then $x = t^2 = 4$ or $x = 9$.

Check: $4 - 5 \cdot 2 + 6 = 0$ and $9 - 5 \cdot 3 + 6 = 0$. If a value of $t$ had come out negative, it would have given no solution, because $\sqrt{x}$ is never negative.
:::
:::

::: widget plot
f: x^4 - 5x^2 + 4; x^4 - 5x^2 + c
sliders: c=4:-2:8:0.25
x: -3, 3
y: -8, 10
points: -2,0; -1,0; 1,0; 2,0
labels: x^4 - 5x^2 + 4; x^4 - 5x^2 + c
caption: The graph of $x^4 - 5x^2 + 4$ crosses the $x$-axis at $\pm 1$ and $\pm 2$; it is symmetric about the $y$-axis because only even powers of $x$ appear. Move $c$: for $c$ a little above $4$ there are still four solutions, at $c = 6.25$ two pairs merge, and for $c > 6.25$ there are none. Try to explain $6.25$ with the substitution $t = x^2$.
:::

::: quiz
How many real solutions does $x^4 - 13x^2 + 36 = 0$ have?
- [ ] $2$
- [ ] $3$
- [x] $4$
- [ ] $0$
::: solution
With $t = x^2$: $t^2 - 13t + 36 = (t - 4)(t - 9) = 0$, so $x^2 = 4$ or $x^2 = 9$, giving $x = \pm 2, \pm 3$: four solutions.
:::
:::

### Making the repeated expression appear

Sometimes the repeated expression is hidden, and we have to rearrange the equation before it shows itself. A favourite trick is to multiply the factors of a product in a clever order.

::: example Four consecutive factors {#ex-four-factors}
Solve $(x - 1)(x - 2)(x - 3)(x - 4) = 24$.
::: solution
**Idea:** pair the outer two factors and the inner two factors; both products then start with $x^2 - 5x$.

$(x - 1)(x - 4) = x^2 - 5x + 4$ and $(x - 2)(x - 3) = x^2 - 5x + 6$. Their average is $x^2 - 5x + 5$, so put $t = x^2 - 5x + 5$. The equation becomes

$$
(t - 1)(t + 1) = 24, \quad\text{that is,}\quad t^2 - 1 = 24, \quad t^2 = 25, \quad t = \pm 5.
$$

- $t = 5$: $x^2 - 5x = 0$, $x(x - 5) = 0$, so $x = 0$ or $x = 5$.
- $t = -5$: $x^2 - 5x + 10 = 0$. Its discriminant is $25 - 40 < 0$, so there are no real solutions.

The real solutions are $x = 0$ and $x = 5$. Check: $(-1)(-2)(-3)(-4) = 24$ and $4 \cdot 3 \cdot 2 \cdot 1 = 24$. Choosing $t$ as the *average* of the two brackets made the equation a difference of squares, with no middle term at all.
:::
:::

Pairing the factors so that the two products share their first terms is the key; it works whenever the four numbers can be split into two pairs with the same sum, as $1 + 4 = 2 + 3$ here.

## Symmetric systems: sum and product

A system is **symmetric** if swapping $x$ and $y$ does not change it. For example

$$
x + y = 7, \qquad xy = 12
$$

is symmetric. There is a beautiful way to solve such systems, which goes back to the Babylonians: $x$ and $y$ are the two roots of one quadratic.

::: theorem Numbers from their sum and product {#thm-sum-product}
Let $s$ and $p$ be numbers. The pairs $(x, y)$ with $x + y = s$ and $xy = p$ are exactly the pairs $(x, y) = (t_1, t_2)$ and $(t_2, t_1)$, where $t_1$ and $t_2$ are the two roots of

$$
t^2 - st + p = 0.
$$ {#eq-sum-product}

(If this quadratic has no real roots, there are no real $x$ and $y$.)
:::

::: proof
Suppose $x + y = s$ and $xy = p$. Then for every number $t$,

$$
(t - x)(t - y) = t^2 - (x + y)t + xy = t^2 - st + p.
$$

So $t^2 - st + p = 0$ exactly when $(t - x)(t - y) = 0$, that is, by [[#thm-zero-product]], when $t = x$ or $t = y$: the roots of the quadratic are $x$ and $y$. Conversely, if $t_1$ and $t_2$ are the roots of [[#eq-sum-product]], then $t^2 - st + p = (t - t_1)(t - t_2) = t^2 - (t_1 + t_2)t + t_1 t_2$; comparing the coefficients gives $t_1 + t_2 = s$ and $t_1 t_2 = p$.
:::

For $x + y = 7$, $xy = 12$ the quadratic is $t^2 - 7t + 12 = (t - 3)(t - 4)$, so the solutions are $(x, y) = (3, 4)$ and $(4, 3)$.

::: widget plot
f: 7 - x; 12/x
x: 0.5, 8
y: 0, 8
points: 3,4; 4,3
labels: x + y = 7; xy = 12
caption: The line $x + y = 7$ and the curve $xy = 12$ meet at $(3, 4)$ and $(4, 3)$. The picture is symmetric about the line $y = x$, just as the system is symmetric in $x$ and $y$ — which is why the solutions come as a swapped pair.
:::

The power of the method is that **any** symmetric expression in $x$ and $y$ can be written using $s = x + y$ and $p = xy$ — for example $x^2 + y^2 = s^2 - 2p$ and $x^3 + y^3 = s^3 - 3ps$, from [[olympiad-algebra-1/algebraic-identities]]. So a symmetric system turns into a system for $s$ and $p$, which is usually much simpler.

::: example A system with cubes {#ex-cubes-system}
Solve $x + y = 5$, $x^3 + y^3 = 35$.
::: solution
**Idea:** rewrite $x^3 + y^3$ using $s = x + y$ and $p = xy$.

$x^3 + y^3 = (x + y)^3 - 3xy(x + y) = 125 - 15p$. So $125 - 15p = 35$, which gives $p = 6$.

Now $x + y = 5$ and $xy = 6$, so by [[#thm-sum-product]] $x$ and $y$ are the roots of $t^2 - 5t + 6 = (t - 2)(t - 3) = 0$. The solutions are $(x, y) = (2, 3)$ and $(3, 2)$. Check: $8 + 27 = 35$.
:::
:::

::: example Sum and product both unknown {#ex-s-and-p}
Solve the system $x + y + xy = 11$, $x^2 y + xy^2 = 30$.
::: solution
**Idea:** both equations are symmetric. With $s = x + y$ and $p = xy$, the second is $xy(x + y) = ps$.

The system becomes $s + p = 11$, $sp = 30$. By [[#thm-sum-product]] again, $s$ and $p$ are the roots of $u^2 - 11u + 30 = (u - 5)(u - 6) = 0$, so $(s, p) = (5, 6)$ or $(6, 5)$.

- $s = 5$, $p = 6$: $t^2 - 5t + 6 = 0$ gives $\{x, y\} = \{2, 3\}$.
- $s = 6$, $p = 5$: $t^2 - 6t + 5 = 0$ gives $\{x, y\} = \{1, 5\}$.

The solutions are $(2, 3)$, $(3, 2)$, $(1, 5)$, $(5, 1)$. Check $(1, 5)$: $1 + 5 + 5 = 11$ and $5 + 25 = 30$.
:::
:::

### Reciprocal equations

A related trick handles equations whose coefficients read the same forwards and backwards, like $1, -5, 8, -5, 1$. Such an equation does not change when $x$ is replaced by $\frac1x$, so its solutions come in pairs $x$ and $\frac1x$. Dividing by $x^2$ and putting $t = x + \frac1x$ halves the degree, because $x^2 + \frac{1}{x^2} = t^2 - 2$.

::: example A palindromic equation {#ex-reciprocal}
Solve $x^4 - 5x^3 + 8x^2 - 5x + 1 = 0$.
::: solution
**Idea:** the coefficients are symmetric, so divide by $x^2$ and use $t = x + \frac1x$.

$x = 0$ is not a solution (the left side would be $1$), so we may divide by $x^2$:

$$
x^2 - 5x + 8 - \frac{5}{x} + \frac{1}{x^2} = 0, \quad\text{that is,}\quad \left(x^2 + \frac{1}{x^2}\right) - 5\left(x + \frac1x\right) + 8 = 0.
$$

With $t = x + \frac1x$: $(t^2 - 2) - 5t + 8 = 0$, so $t^2 - 5t + 6 = 0$ and $t = 2$ or $t = 3$.

- $x + \frac1x = 2$: multiply by $x$: $x^2 - 2x + 1 = 0$, $(x - 1)^2 = 0$, $x = 1$.
- $x + \frac1x = 3$: $x^2 - 3x + 1 = 0$, so $x = \dfrac{3 \pm \sqrt5}{2}$.

The solutions are $x = 1$ and $x = \dfrac{3 \pm \sqrt{5}}{2}$. The last two multiply to $1$, as the reciprocal pairing predicted.
:::
:::

## Combining the equations of a system

The usual school methods for systems — substitution and elimination — always work for linear systems, but for systems with a special structure there is often a faster route: **add all the equations, or multiply them, and look at what comes out**.

::: theorem Adding a cyclic system {#thm-cyclic}
If $x + y = a$, $y + z = b$ and $z + x = c$, then

$$
x + y + z = \frac{a + b + c}{2}, \quad\text{and so}\quad x = \frac{a - b + c}{2},\ y = \frac{a + b - c}{2},\ z = \frac{-a + b + c}{2}.
$$
:::

::: proof
Adding the three equations, each unknown appears exactly twice: $2(x + y + z) = a + b + c$. Subtracting the equation $y + z = b$ from $x + y + z = \frac{a + b + c}{2}$ gives $x = \frac{a + b + c}{2} - b = \frac{a - b + c}{2}$, and the other two are found in the same way. Conversely, these values satisfy all three equations: for example $x + y = \frac{2a}{2} = a$.
:::

::: example Three products {#ex-products}
Find all real solutions of $xy = 6$, $yz = 12$, $zx = 8$.
::: solution
**Idea:** the same trick with multiplication: multiply the three equations, then divide.

Multiplying: $(xyz)^2 = 6 \cdot 12 \cdot 8 = 576$, so $xyz = 24$ or $xyz = -24$. None of $x, y, z$ is zero (their products are not zero), so we may divide.

- $xyz = 24$: $z = \frac{24}{xy} = \frac{24}{6} = 4$, $x = \frac{24}{yz} = 2$, $y = \frac{24}{zx} = 3$.
- $xyz = -24$: in the same way $z = -4$, $x = -2$, $y = -3$.

The solutions are $(2, 3, 4)$ and $(-2, -3, -4)$. Check: $2 \cdot 3 = 6$, $3 \cdot 4 = 12$, $4 \cdot 2 = 8$, and the negative triple gives the same products.
:::
:::

::: quiz
The numbers $x$, $y$, $z$ satisfy $x + y = 9$, $y + z = 14$ and $z + x = 11$. What is $y$?
- [ ] $4$
- [x] $6$
- [ ] $8$
- [ ] $17$
::: solution
Adding: $2(x + y + z) = 34$, so $x + y + z = 17$. Then $y = 17 - (z + x) = 17 - 11 = 6$. (Also $x = 3$ and $z = 8$; check $3 + 6 = 9$, $6 + 8 = 14$, $8 + 3 = 11$.) The answer $17$ is the sum of all three, not $y$.
:::
:::

::: remark Look before you leap
Before solving any system, ask three questions. Does an expression repeat? (Substitute.) Is the system symmetric in some of the unknowns? (Use their sum and product.) Does every unknown appear in the same way in all the equations? (Add or multiply everything.) Spending one minute looking for the structure often saves ten minutes of calculation — and many mistakes.
:::

::: history
Systems like "the sum of two numbers is $s$ and their product is $p$" appear on Old Babylonian clay tablets from about 1800 BC, usually as the length and width of a rectangle with a given half-perimeter and area. The scribes solved them with a recipe that amounts to [[#thm-sum-product]]: take half the sum, square it, subtract the product, take the square root, and add it to and subtract it from half the sum. Around 820, al-Khwarizmi's book on *al-jabr* and *al-muqabala* — restoring and balancing — explained such methods in words; the word "algebra" comes from its title. François Viète, around 1591, was among the first to use letters for both the unknowns and the given numbers, and the relations between the roots of an equation and its coefficients are now called **Vieta's formulas** after him.
:::

## Where this leads

The idea of [[#thm-sum-product]] — that the coefficients of a polynomial are built from the sums and products of its roots — is developed fully in [[olympiad-algebra-2/polynomials-and-roots]]. The ordinary methods for linear and for one linear and one quadratic equation are in [[quadratics/simultaneous-equations]]. Substitution returns in [[olympiad-algebra-1/absolute-value]], where we substitute away the absolute value sign, and in [[olympiad-algebra-1/algebra-word-problems]], where choosing a good unknown is half the battle.

::: summary
- Move everything to one side and factorise; by the zero product rule a product is $0$ only when a factor is $0$ ([[#thm-zero-product]]). Never divide by an expression that might be zero.
- **Substitute** a new letter for a repeated expression such as $x^2$, $\sqrt{x}$ or $x^2 + x$ ([[#def-substitution]]); then return to $x$ and check every case.
- Numbers with sum $s$ and product $p$ are the roots of $t^2 - st + p = 0$ ([[#thm-sum-product]]). A symmetric system becomes a system for $s = x + y$ and $p = xy$.
- In an equation with palindromic coefficients, divide by $x^2$ and use $t = x + \frac1x$.
- Add (or multiply) all the equations of a cyclic system first ([[#thm-cyclic]]).
- Always check your solutions in the original equations.
:::

## Exercises

::: exercise A biquadratic {level=1 check="3"}
Solve $x^4 - 10x^2 + 9 = 0$ and give the largest solution.
::: solution
With $t = x^2$: $t^2 - 10t + 9 = (t - 1)(t - 9) = 0$, so $x^2 = 1$ or $x^2 = 9$. The solutions are $x = \pm1, \pm3$, and the largest is $3$.
:::
:::

::: exercise Sum and product {level=1 check="7"}
Solve the system $x + y = 11$, $xy = 28$, and give the larger of the two numbers.
::: solution
By [[#thm-sum-product]], $x$ and $y$ are the roots of $t^2 - 11t + 28 = (t - 4)(t - 7) = 0$. The solutions are $(4, 7)$ and $(7, 4)$; the larger number is $7$.
:::
:::

::: exercise Three sums {level=2 check="350"}
The numbers $a$, $b$, $c$ satisfy $a + b = 12$, $b + c = 17$, $c + a = 15$. Find $abc$.
::: solution
**Idea:** add the three equations first ([[#thm-cyclic]]).

$2(a + b + c) = 44$, so $a + b + c = 22$. Then $c = 22 - 12 = 10$, $a = 22 - 17 = 5$, $b = 22 - 15 = 7$, and $abc = 5 \cdot 7 \cdot 10 = 350$.
:::
:::

::: exercise Square roots {level=2 check="25"}
Solve $x - 7\sqrt{x} + 12 = 0$ and give the sum of all the solutions.
::: solution
**Idea:** substitute $t = \sqrt{x} \ge 0$.

$t^2 - 7t + 12 = (t - 3)(t - 4) = 0$, so $t = 3$ or $t = 4$, both allowed. Then $x = t^2 = 9$ or $x = 16$. Check: $9 - 21 + 12 = 0$ and $16 - 28 + 12 = 0$. The sum of the solutions is $9 + 16 = 25$.
:::
:::

::: exercise A repeated bracket {level=2 check="6"}
Solve $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$ and give the sum of all its solutions.
::: hint
Put $t = x^2 - 3x$.
:::
::: solution
**Idea:** substitution, then two ordinary quadratics.

$t^2 - 2t - 8 = (t - 4)(t + 2) = 0$, so $t = 4$ or $t = -2$.

- $x^2 - 3x = 4$: $(x - 4)(x + 1) = 0$, $x = 4$ or $x = -1$.
- $x^2 - 3x = -2$: $(x - 1)(x - 2) = 0$, $x = 1$ or $x = 2$.

The solutions are $-1, 1, 2, 4$, with sum $6$.
:::
:::

::: exercise Squares and a product {level=3 check="4"}
How many pairs of real numbers $(x, y)$ satisfy $x^2 + y^2 = 13$ and $xy = 6$?
::: hint
Find $(x + y)^2$. How many values can $x + y$ take?
:::
::: solution
**Idea:** turn the system into one about $s = x + y$ and $p = xy$ — and do not forget that a square root has two signs.

$(x + y)^2 = x^2 + y^2 + 2xy = 13 + 12 = 25$, so $x + y = 5$ or $x + y = -5$.

- $s = 5$, $p = 6$: $t^2 - 5t + 6 = 0$, giving $(2, 3)$ and $(3, 2)$.
- $s = -5$, $p = 6$: $t^2 + 5t + 6 = 0$, giving $(-2, -3)$ and $(-3, -2)$.

There are $4$ pairs.
:::
:::

::: exercise Another palindrome {level=3}
Find all real solutions of $x^4 + x^3 - 4x^2 + x + 1 = 0$.
::: hint
Divide by $x^2$ and put $t = x + \frac1x$.
:::
::: solution
**Idea:** the coefficients $1, 1, -4, 1, 1$ read the same both ways, so the reciprocal substitution halves the degree.

$x = 0$ is not a solution, so divide by $x^2$:

$$
\left(x^2 + \frac{1}{x^2}\right) + \left(x + \frac1x\right) - 4 = 0.
$$

With $t = x + \frac1x$: $t^2 - 2 + t - 4 = 0$, so $t^2 + t - 6 = (t - 2)(t + 3) = 0$.

- $t = 2$: $x^2 - 2x + 1 = 0$, so $x = 1$.
- $t = -3$: $x^2 + 3x + 1 = 0$, so $x = \dfrac{-3 \pm \sqrt{5}}{2}$.

The solutions are $x = 1$ and $x = \dfrac{-3 \pm \sqrt5}{2}$.
:::
:::

::: exercise A symmetric system {level=3}
Find all real solutions of $x + y = 4$, $x^2 + xy + y^2 = 13$.
::: hint
$x^2 + xy + y^2 = (x + y)^2 - xy$.
:::
::: solution
**Idea:** rewrite the second equation with $s = x + y$ and $p = xy$.

$x^2 + xy + y^2 = (x + y)^2 - xy = 16 - p$. So $16 - p = 13$ and $p = 3$. Then $x$ and $y$ are the roots of $t^2 - 4t + 3 = (t - 1)(t - 3) = 0$. The solutions are $(1, 3)$ and $(3, 1)$. Check: $1 + 3 + 9 = 13$.
:::
:::

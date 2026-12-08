A rectangular garden is made of one square bed of side $x$ metres, five strips of $x$ by $1$ metre and six small squares of $1$ metre. Its total area is $x^2 + 5x + 6$ square metres. Can the pieces be arranged into a single rectangle, and if so, what are its sides? They can: put the square in a corner, two strips along one side and three along the other, and fill the corner with the six small squares. The rectangle measures $(x + 2)$ by $(x + 3)$, so

$$
x^2 + 5x + 6 = (x + 2)(x + 3).
$$

Turning a sum like $x^2 + 5x + 6$ into a product like $(x + 2)(x + 3)$ is called **factorising**. It is expanding brackets run backwards, and it is the single most useful skill in this course: it solves equations, simplifies fractions, finds where graphs cross the axes and decides the sign of an expression. In this chapter we learn to factorise the three kinds of quadratic expression met at school: $x^2 + bx + c$, $ax^2 + bx + c$ and the difference of two squares.

## Quadratic expressions {#sec-quadratic}

::: definition Quadratic expression {#def-quadratic}
A **quadratic expression** in $x$ is an expression of the form

$$
ax^2 + bx + c,
$$

where $a$, $b$, $c$ are numbers and $a \ne 0$. The numbers $a$, $b$, $c$ are the **coefficients**; $c$ is also called the **constant term**. When $a = 1$ the quadratic is called **monic**.
:::

So $x^2 - 4x + 3$, $2x^2 + 7x$ and $5 - x^2$ are quadratics (in the last one $a = -1$, $b = 0$, $c = 5$), but $3x + 1$ is not, because it has no $x^2$ term, and $x^3 - x$ is not either, because it has an $x^3$ term.

::: definition Factorising {#def-factorise}
To **factorise** an expression is to write it as a product of simpler expressions, called its **factors**. An expression is **fully factorised** when none of its factors can be factorised further (using whole-number coefficients).
:::

The first step is always the same as in [[expressions-and-equations/factorising]]: take out any common factor. For example $3x^2 + 12x = 3x(x + 4)$ and $10x^2 - 15x + 5 = 5(2x^2 - 3x + 1)$. What is left inside the bracket is smaller and easier to work with.

Every factorisation can be checked by expanding the brackets again. This takes a few seconds and catches almost every sign error, so it is worth doing every time.

::: quiz
Which of these is the factorised form of $4x^2 - 6x$?
- [ ] $2(2x^2 - 3x)$
- [x] $2x(2x - 3)$
- [ ] $x(4x - 6x)$
- [ ] $4x(x - 6)$
::: solution
The highest common factor of $4x^2$ and $6x$ is $2x$, so $4x^2 - 6x = 2x(2x - 3)$. The first answer is correct but not *fully* factorised, since $2x^2 - 3x$ still has the factor $x$. Expanding the last one gives $4x^2 - 24x$, which is wrong.
:::
:::

## Factorising x² + bx + c {#sec-monic}

Expand $(x + p)(x + q)$:

$$
(x + p)(x + q) = x^2 + qx + px + pq = x^2 + (p + q)x + pq.
$$ {#eq-expand}

The coefficient of $x$ is the **sum** $p + q$ and the constant term is the **product** $pq$. Reading this backwards gives the rule.

::: theorem Factorising a monic quadratic {#thm-monic}
If two numbers $p$ and $q$ satisfy

$$
p + q = b \qquad \text{and} \qquad pq = c,
$$

then $x^2 + bx + c = (x + p)(x + q)$.
:::

::: proof
By [[#eq-expand]], $(x + p)(x + q) = x^2 + (p + q)x + pq$. Substituting $p + q = b$ and $pq = c$ gives $x^2 + bx + c$.
:::

So to factorise $x^2 + bx + c$, look for two numbers that **multiply to $c$** and **add to $b$**. It is best to list the factor pairs of $c$ systematically, then pick the pair with the right sum.

::: example Both signs positive {#ex-positive}
Factorise $x^2 + 7x + 12$.
::: solution
We need two numbers with product $12$ and sum $7$. Factor pairs of $12$: $1 \times 12$ (sum $13$), $2 \times 6$ (sum $8$), $3 \times 4$ (sum $7$). The pair is $3$ and $4$:

$$
x^2 + 7x + 12 = (x + 3)(x + 4).
$$

Check: $(x + 3)(x + 4) = x^2 + 4x + 3x + 12 = x^2 + 7x + 12$. ✓
:::
:::

The signs of $b$ and $c$ tell you the signs of $p$ and $q$ before you start:

| $c$ | $b$ | $p$ and $q$ |
|---|---|---|
| positive | positive | both positive |
| positive | negative | both negative |
| negative | either | one positive, one negative; the larger in size has the sign of $b$ |

The reason: a product is positive only when both factors have the same sign, and if both are negative their sum is negative too. When the product is negative, the two numbers have opposite signs, so their sum is really a difference of their sizes; that is why, for a negative $c$, it is quicker to look for a factor pair of $\lvert c\rvert$ whose *difference* is $\lvert b\rvert$, and then give the larger one the sign of $b$.

::: example Negative constant term {#ex-negative}
Factorise (a) $x^2 - 2x - 15$ and (b) $x^2 - 9x + 20$.
::: solution
(a) Product $-15$, sum $-2$. Since the product is negative, one number is positive and one negative, and since the sum is negative the negative one is larger in size. The pairs $1, 15$ and $3, 5$ differ by $14$ and $2$; we need a difference of $2$, so the numbers are $-5$ and $3$:

$$
x^2 - 2x - 15 = (x - 5)(x + 3).
$$

(b) Product $+20$, sum $-9$: both numbers are negative. Among $-1, -20$; $-2, -10$; $-4, -5$ the pair with sum $-9$ is $-4, -5$:

$$
x^2 - 9x + 20 = (x - 4)(x - 5).
$$

Check (a): $(x - 5)(x + 3) = x^2 + 3x - 5x - 15 = x^2 - 2x - 15$. ✓
:::
:::

::: intuition The area picture
For positive $p$ and $q$, $(x + p)(x + q)$ is the area of a rectangle with sides $x + p$ and $x + q$. Cut it into four pieces: an $x$ by $x$ square, a $p$ by $x$ strip, a $q$ by $x$ strip and a $p$ by $q$ corner. The strips together give $(p + q)x$, the corner gives $pq$. Factorising is the jigsaw of the introduction: given the pieces, rebuild the rectangle.
:::

::: widget plot
f: (x + p)*(x + q); x^2 + (p + q)*x + p*q
x: -8, 8
y: -15, 25
sliders: p=2:-6:6:1; q=3:-6:6:1
labels: (x+p)(x+q); x^2+(p+q)x+pq
caption: Change $p$ and $q$. The factorised and expanded forms always draw the same parabola. Notice where it crosses the $x$-axis: at $x = -p$ and $x = -q$, where one of the brackets is zero. This is the idea behind solving equations by factorising in the next chapter.
:::

::: quiz
$x^2 + x - 12$ factorises as
- [ ] $(x - 3)(x + 4)$ and $(x + 3)(x - 4)$ are both correct
- [x] $(x - 3)(x + 4)$
- [ ] $(x + 3)(x - 4)$
- [ ] $(x - 2)(x + 6)$
::: solution
We need product $-12$ and sum $+1$: the numbers $-3$ and $4$. Expanding $(x + 3)(x - 4)$ gives $x^2 - x - 12$, whose middle term has the wrong sign. And $(x - 2)(x + 6) = x^2 + 4x - 12$.
:::
:::

## The difference of two squares {#sec-dots}

When $b = 0$ and $c$ is minus a square, as in $x^2 - 49$, we need two numbers with product $-49$ and sum $0$: they are $7$ and $-7$, and $x^2 - 49 = (x + 7)(x - 7)$. This pattern is so common that it has its own name.

::: theorem Difference of two squares {#thm-dots}
For all numbers or expressions $A$ and $B$,

$$
A^2 - B^2 = (A + B)(A - B).
$$ {#eq-dots}
:::

::: proof
Expand the right-hand side: $(A + B)(A - B) = A^2 - AB + BA - B^2 = A^2 - B^2$, because the middle terms $-AB$ and $+AB$ cancel.

There is also a picture for positive $A > B$. From an $A$ by $A$ square cut away a $B$ by $B$ square in one corner. The L-shaped remainder has area $A^2 - B^2$. Cut the L into two rectangles, one $A$ by $(A - B)$ and one $B$ by $(A - B)$, and put them end to end: they form a single rectangle of sides $(A + B)$ and $(A - B)$.
:::

The letters $A$ and $B$ can stand for anything that is a perfect square — numbers, letters, or terms like $3x$ and $5y$.

What about a **sum** of two squares, such as $x^2 + 9$? Here we would need two numbers with product $+9$ and sum $0$. Numbers with a positive product have the same sign, so their sum cannot be $0$ unless both are $0$ — and then the product is $0$, not $9$. So $x^2 + 9$ has no factors of the form $(x + p)(x + q)$ with real $p$ and $q$. There is a second reason, which you can see on a graph: $x^2 + 9$ is at least $9$ for every $x$, so it is never zero, while a product $(x + p)(x + q)$ is zero at $x = -p$. An expression that is never zero cannot have such a factor. Recognising expressions that do *not* factorise saves time, because you can move straight to another method.

::: example Using the difference of two squares {#ex-dots}
Factorise fully (a) $9x^2 - 25y^2$, (b) $2x^2 - 50$ and (c) $x^4 - 16$.
::: solution
(a) $9x^2 = (3x)^2$ and $25y^2 = (5y)^2$, so with $A = 3x$ and $B = 5y$:

$$
9x^2 - 25y^2 = (3x + 5y)(3x - 5y).
$$

(b) First take out the common factor $2$, then use [[#eq-dots]]:

$$
2x^2 - 50 = 2(x^2 - 25) = 2(x + 5)(x - 5).
$$

(c) $x^4 = (x^2)^2$ and $16 = 4^2$, so $x^4 - 16 = (x^2 + 4)(x^2 - 4)$. The second factor is again a difference of two squares:

$$
x^4 - 16 = (x^2 + 4)(x + 2)(x - 2).
$$

The factor $x^2 + 4$ is a **sum** of two squares and cannot be factorised with real numbers.
:::
:::

::: application Mental arithmetic
The difference of two squares makes some products easy to do in your head. For instance $51 \times 49 = (50 + 1)(50 - 1) = 2500 - 1 = 2499$, and $98^2 - 2^2 = (98 + 2)(98 - 2) = 100 \times 96 = 9600$. The same identity was used in [[quadratics/surds]] to rationalise denominators, with $A = a$ and $B = \sqrt{b}$.
:::

## Factorising ax² + bx + c {#sec-nonmonic}

When the coefficient of $x^2$ is not $1$, guessing brackets gets harder: for $6x^2 - x - 2$ we would have to try $(6x \ldots)(x \ldots)$ and $(3x \ldots)(2x \ldots)$ with every pair of factors of $-2$. A reliable method is to split the middle term.

::: theorem The ac method {#thm-ac}
Let $ax^2 + bx + c$ be a quadratic. If two numbers $m$ and $n$ satisfy

$$
m + n = b \qquad \text{and} \qquad mn = ac,
$$

then

$$
a\left(ax^2 + bx + c\right) = (ax + m)(ax + n).
$$ {#eq-ac}

In practice: rewrite $bx$ as $mx + nx$ and factorise the four terms in pairs.
:::

::: proof
Expand the right-hand side: $(ax + m)(ax + n) = a^2x^2 + a(m + n)x + mn$. Substituting $m + n = b$ and $mn = ac$ gives $a^2x^2 + abx + ac = a(ax^2 + bx + c)$.

Splitting the middle term and grouping does the same thing without the extra factor $a$: $ax^2 + mx + nx + c$ can always be grouped into a common bracket. (When $a$, $m$, $n$ are whole numbers, the factor $a$ in [[#eq-ac]] can always be shared out between the two brackets, so the final factors have whole-number coefficients.)
:::

::: example Splitting the middle term {#ex-ac}
Factorise (a) $2x^2 + 7x + 3$ and (b) $6x^2 - x - 2$.
::: solution
(a) $ac = 2 \times 3 = 6$ and $b = 7$. Two numbers with product $6$ and sum $7$: $1$ and $6$. Split $7x = x + 6x$ and group:

$$
\begin{aligned}
2x^2 + 7x + 3 &= 2x^2 + x + 6x + 3 \\
&= x(2x + 1) + 3(2x + 1) \\
&= (x + 3)(2x + 1).
\end{aligned}
$$

(b) $ac = 6 \times (-2) = -12$ and $b = -1$. Two numbers with product $-12$ and sum $-1$: $3$ and $-4$. Split $-x = 3x - 4x$:

$$
\begin{aligned}
6x^2 - x - 2 &= 6x^2 + 3x - 4x - 2 \\
&= 3x(2x + 1) - 2(2x + 1) \\
&= (3x - 2)(2x + 1).
\end{aligned}
$$

Check (b): $(3x - 2)(2x + 1) = 6x^2 + 3x - 4x - 2 = 6x^2 - x - 2$. ✓
:::
:::

When grouping, the two brackets must come out the same. If they do not — say you get $3x(2x + 1) + 2(-2x - 1)$ — take out a negative factor instead: $-2(2x + 1)$. If the brackets still differ, the numbers $m$, $n$ are wrong.

::: example A perfect square and a negative leading coefficient {#ex-perfect}
Factorise (a) $4x^2 - 12x + 9$ and (b) $3 + 5x - 2x^2$.
::: solution
(a) $ac = 36$, $b = -12$: the numbers are $-6$ and $-6$. Then $4x^2 - 6x - 6x + 9 = 2x(2x - 3) - 3(2x - 3) = (2x - 3)(2x - 3) = (2x - 3)^2$. A quadratic that is the square of a bracket is called a **perfect square**; you can spot it because the first and last terms are squares, $(2x)^2$ and $3^2$, and the middle term is $2 \times 2x \times 3$ with a minus sign.

(b) Write it in the usual order and take out $-1$: $3 + 5x - 2x^2 = -(2x^2 - 5x - 3)$. For $2x^2 - 5x - 3$: $ac = -6$, $b = -5$, so the numbers are $-6$ and $1$:

$$
2x^2 - 6x + x - 3 = 2x(x - 3) + (x - 3) = (2x + 1)(x - 3).
$$

So $3 + 5x - 2x^2 = -(2x + 1)(x - 3) = (2x + 1)(3 - x)$.
:::
:::

::: warning Not every quadratic factorises
The methods above find factors with whole-number (or fraction) coefficients when they exist, but often they do not. For $x^2 + x + 1$ we need two whole numbers with product $1$ and sum $1$, and there are none. That does not mean you have made a mistake; it means a different method is needed. [[quadratics/solving-quadratics]] and [[quadratics/the-discriminant]] show how to solve such quadratics and how to tell in advance whether factorising will work: $ax^2 + bx + c$ with whole-number coefficients factorises over the whole numbers exactly when $b^2 - 4ac$ is a perfect square.
:::

::: warning Losing a factor or a sign
Two slips cost more marks than any others. The first is dropping a common factor: from $2x^2 - 50 = 2(x^2 - 25)$ some students write $(x + 5)(x - 5)$ and forget the $2$, which halves the expression. The second is mixing up the signs: $(x - 3)(x + 4)$ and $(x + 3)(x - 4)$ differ only in the sign of the middle term, $+x$ against $-x$. Both slips are caught at once by expanding your answer and comparing it with the question. In a long problem, write the check in the margin; it takes ten seconds.
:::

::: application Finding dimensions
A rectangular photo frame has area $(6x^2 + 7x + 2)\text{ cm}^2$, and its width is $(2x + 1)$ cm. What is its length? Factorising, with $ac = 12$ and the numbers $3$ and $4$: $6x^2 + 3x + 4x + 2 = 3x(2x + 1) + 2(2x + 1) = (3x + 2)(2x + 1)$. So the length is $(3x + 2)$ cm. Problems in design, packaging and building often lead to areas and volumes written as polynomials, and factorising recovers the lengths that produced them.
:::

::: widget plot
f: a*x^2 + b*x + c
x: -5, 5
y: -10, 20
sliders: a=2:-3:3:1; b=7:-10:10:1; c=3:-10:10:1
points: -3,0; -0.5,0
caption: The graph of $y = 2x^2 + 7x + 3 = (x + 3)(2x + 1)$ crosses the $x$-axis at $x = -3$ and $x = -\tfrac{1}{2}$, where a bracket is zero (marked points). Change $a$, $b$, $c$ to $1$, $1$, $1$: the parabola no longer meets the axis, and $x^2 + x + 1$ has no factors.
:::

::: quiz
What is the fully factorised form of $3x^2 - 27$?
- [ ] $(3x - 9)(x + 3)$
- [ ] $3(x - 3)^2$
- [x] $3(x + 3)(x - 3)$
- [ ] $(3x + 9)(3x - 9)$
::: solution
Take out the common factor $3$: $3(x^2 - 9)$, then use the difference of two squares: $3(x + 3)(x - 3)$. The first answer is equal in value but not fully factorised (the bracket $3x - 9$ has a factor $3$). The last one expands to $9x^2 - 81$.
:::
:::

## A strategy for factorising {#sec-strategy}

In an exam question the method is not named, so it helps to have a fixed order of questions to ask yourself. With practice the order becomes automatic.

1. **Is there a common factor?** Take it out first — numbers and letters. This makes everything else smaller.
2. **How many terms are left?** Two terms: look for a difference of two squares. Three terms: it is a quadratic; decide whether it is monic.
3. **Monic** ($a = 1$): find two numbers with product $c$ and sum $b$. **Not monic**: find two numbers with product $ac$ and sum $b$, split the middle term and group.
4. **Can any factor be factorised again?** A difference of two squares hiding inside a bracket, as in $x^4 - 16$, is easy to miss.
5. **Check** by expanding.

::: example Following the strategy {#ex-strategy}
Factorise fully (a) $12x^2 - 3$, (b) $2x^2y - 8xy - 10y$ and (c) $(x + 1)^2 - 9$.
::: solution
(a) Common factor $3$: $12x^2 - 3 = 3(4x^2 - 1)$. Two terms inside, both squares: $4x^2 - 1 = (2x)^2 - 1^2$. So

$$
12x^2 - 3 = 3(2x + 1)(2x - 1).
$$

(b) Common factor $2y$: $2x^2y - 8xy - 10y = 2y(x^2 - 4x - 5)$. Inside is a monic quadratic; product $-5$ and sum $-4$ give $-5$ and $1$. So

$$
2x^2y - 8xy - 10y = 2y(x - 5)(x + 1).
$$

(c) No common factor, but two terms, both squares: $A = x + 1$ and $B = 3$. By the difference of two squares,

$$
(x + 1)^2 - 9 = \big((x + 1) + 3\big)\big((x + 1) - 3\big) = (x + 4)(x - 2).
$$

Expanding first, $x^2 + 2x - 8$, and factorising that, gives the same answer by a longer route.
:::
:::

::: remark Why the ac method looks for the product ac
Suppose $ax^2 + bx + c$ does factorise as $(px + q)(rx + s)$. Expanding gives $pr\,x^2 + (ps + qr)x + qs$, so $a = pr$, $b = ps + qr$ and $c = qs$. The two parts of the middle coefficient, $m = ps$ and $n = qr$, add up to $b$, and their product is $ps \cdot qr = (pr)(qs) = ac$. So whenever factors exist, the two numbers the method searches for exist too — the method never misses a factorisation. That is why it is more reliable than guessing brackets.
:::

Factorising by hand is a skill worth practising until it is quick, because the later chapters use it inside longer problems: solving equations, sketching graphs, simplifying fractions. A good rhythm is to say the product and the sum out loud ("product minus fifteen, sum minus two") before you look for the pair. If no pair appears after an honest search of all factor pairs, stop and consider that the quadratic may not factorise at all; there is no point in forcing it, and the quadratic formula will always work.

::: history
Long before letters were used for numbers, Greek mathematicians proved factorising identities with pictures. Book II of Euclid's *Elements* (around 300 BC) states in the language of rectangles and squares results equivalent to $(a + b)^2 = a^2 + 2ab + b^2$ and to the difference of two squares, proved by cutting and rearranging areas, just as in the proof of [[#thm-dots]] above. The symbolic notation we use — $x^2$, $ax^2 + bx + c$ — is much younger: it was settled in the seventeenth century, especially by René Descartes's *La Géométrie* (1637).
:::

## Where this leads {#sec-next}

Factorising is the first method for solving quadratic equations: if $(x - 4)(x - 5) = 0$ then one of the brackets is zero, so $x = 4$ or $x = 5$ — see [[quadratics/solving-quadratics]]. It simplifies algebraic fractions by cancelling common factors in [[quadratics/algebraic-fractions]], and it finds the sign of a quadratic in [[quadratics/quadratic-inequalities]]. Later, the factor theorem in [[functions-and-graphs/polynomials]] extends the same ideas to cubics and higher powers.

::: summary
- A quadratic is $ax^2 + bx + c$ with $a \ne 0$; factorising writes it as a product. Always take out a common factor first.
- $x^2 + bx + c = (x + p)(x + q)$ when $p + q = b$ and $pq = c$; the signs of $b$ and $c$ fix the signs of $p$ and $q$.
- Difference of two squares: $A^2 - B^2 = (A + B)(A - B)$, for numbers, letters or terms like $3x$.
- For $ax^2 + bx + c$, find $m$, $n$ with $m + n = b$ and $mn = ac$, split the middle term and group.
- Check every factorisation by expanding it again.
- Not every quadratic factorises with whole numbers; then use the formula of the next chapter.
:::

## Exercises

::: exercise Product and sum {level=1}
Factorise $x^2 + 8x + 15$.
::: solution
Two numbers with product $15$ and sum $8$: $3$ and $5$. So $x^2 + 8x + 15 = (x + 3)(x + 5)$.
:::
:::

::: exercise Mixed signs {level=1}
Factorise $x^2 - x - 12$.
::: solution
Product $-12$, sum $-1$: the numbers are $-4$ and $3$. So $x^2 - x - 12 = (x - 4)(x + 3)$. Check: $x^2 + 3x - 4x - 12 = x^2 - x - 12$. ✓
:::
:::

::: exercise A difference of two squares {level=1}
Factorise $x^2 - 64$ and $25 - 4y^2$.
::: solution
$x^2 - 64 = (x + 8)(x - 8)$ and $25 - 4y^2 = 5^2 - (2y)^2 = (5 + 2y)(5 - 2y)$.
:::
:::

::: exercise Mental arithmetic {level=1 check="1200"}
Use the difference of two squares to work out $103^2 - 97^2$ without a calculator.
::: solution
$103^2 - 97^2 = (103 + 97)(103 - 97) = 200 \times 6 = 1200$.
:::
:::

::: exercise Splitting the middle term {level=2}
Factorise $3x^2 + 10x + 8$.
::: solution
$ac = 24$, $b = 10$: the numbers are $4$ and $6$. Then

$$
3x^2 + 4x + 6x + 8 = x(3x + 4) + 2(3x + 4) = (x + 2)(3x + 4).
$$
:::
:::

::: exercise Fully factorised {level=2}
Factorise fully (a) $2x^3 - 18x$ and (b) $4x^2 - 12x + 9$.
::: solution
(a) Common factor $2x$ first: $2x^3 - 18x = 2x(x^2 - 9) = 2x(x + 3)(x - 3)$.

(b) $4x^2 = (2x)^2$, $9 = 3^2$ and $12x = 2 \times 2x \times 3$, so it is a perfect square: $(2x - 3)^2$.
:::
:::

::: exercise A negative leading coefficient {level=2}
Factorise $10 + 3x - x^2$.
::: solution
$10 + 3x - x^2 = -(x^2 - 3x - 10) = -(x - 5)(x + 2) = (5 - x)(x + 2)$. Check: $(5 - x)(x + 2) = 5x + 10 - x^2 - 2x = 10 + 3x - x^2$. ✓
:::
:::

::: exercise How many values of k? {level=3 check="6"}
For how many integers $k$ can $x^2 + kx + 12$ be factorised as $(x + p)(x + q)$ with integers $p$ and $q$?
::: hint
List every pair of integers with product $12$, including negative pairs, and find their sums.
:::
::: solution
We need $pq = 12$ and $k = p + q$. The pairs with product $12$ are $\{1, 12\}$, $\{2, 6\}$, $\{3, 4\}$ and $\{-1, -12\}$, $\{-2, -6\}$, $\{-3, -4\}$, with sums $13, 8, 7, -13, -8, -7$. So there are $6$ possible values of $k$.
:::
:::

::: exercise Consecutive odd numbers {level=3}
Prove that the difference between the squares of two consecutive odd numbers is always a multiple of $8$.
::: hint
Write the odd numbers as $2n - 1$ and $2n + 1$ and use the difference of two squares.
:::
::: solution
Two consecutive odd numbers can be written $2n - 1$ and $2n + 1$ for a whole number $n$. Then

$$
(2n + 1)^2 - (2n - 1)^2 = \big((2n + 1) + (2n - 1)\big)\big((2n + 1) - (2n - 1)\big) = 4n \times 2 = 8n,
$$

which is a multiple of $8$. For example $7^2 - 5^2 = 24 = 8 \times 3$.
:::
:::

::: exercise A quadratic in x² {level=3}
Factorise fully $x^4 - 13x^2 + 36$.
::: hint
Put $u = x^2$ to get a quadratic in $u$.
:::
::: solution
With $u = x^2$ the expression is $u^2 - 13u + 36 = (u - 4)(u - 9)$, since $4 \times 9 = 36$ and $4 + 9 = 13$. So

$$
x^4 - 13x^2 + 36 = (x^2 - 4)(x^2 - 9) = (x - 2)(x + 2)(x - 3)(x + 3),
$$

using the difference of two squares twice.
:::
:::

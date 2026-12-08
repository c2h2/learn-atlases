A fruit stall sells apples and oranges. On Monday a customer buys $3$ apples, then $2$ oranges, then $4$ more apples. Nobody would describe the purchase as "3 apples and 2 oranges and 4 apples"; they would say "7 apples and 2 oranges". Algebra does the same tidying. If $a$ is the price of an apple and $r$ the price of an orange, the bill is

$$
3a + 2r + 4a = 7a + 2r.
$$

The right-hand side is shorter, but it is the **same** expression in a different form: whatever the prices are, both sides give the same number. Rewriting an expression in a shorter equivalent form is called **simplifying**. In this lesson you will learn the two main moves — collecting like terms, and multiplying or dividing terms — and, just as important, see why each is allowed.

Recall from [[expressions-and-equations/algebraic-notation]] that the terms of an expression are the parts added or subtracted, each carrying its own sign, and that two expressions are equivalent when they agree for every value of the variables.

## Like terms {#sec-like}

::: definition Like terms {#def-like}
Two terms are **like terms** if they contain exactly the same variables, each raised to exactly the same power. Only the coefficients may differ.
:::

- $5x$ and $-2x$ are like terms.
- $3ab$ and $7ba$ are like terms, because $ba = ab$.
- $4x^2$ and $9x^2$ are like terms.
- $4x^2$ and $4x$ are **not** like terms: the powers differ.
- $2a$ and $2b$ are not like terms: the letters differ.
- Constant terms such as $6$ and $-1$ are like terms of each other.

::: theorem Collecting like terms {#thm-collect}
Like terms can be combined into one term by adding their coefficients: for any numbers $p$ and $q$,

$$
px + qx = (p + q)x.
$$ {#eq-collect}

The same holds when $x$ is replaced by any product of variables and powers, such as $ab$ or $y^2$.
:::

::: proof
When $p$ and $q$ are positive whole numbers, $px$ means $p$ copies of $x$ added together and $qx$ means $q$ copies. Putting them together gives $p + q$ copies of $x$, which is $(p + q)x$ — just as $3$ apples and $4$ apples make $7$ apples.

For any numbers at all, [[#eq-collect]] is the **distributive law** read from right to left: $(p + q) \times x = p \times x + q \times x$. The distributive law is true for every number, so collecting like terms is allowed for every value of the variables, including negative coefficients and fractions.
:::

Unlike terms cannot be combined. $3a + 2b$ is already as simple as it gets: 3 apples and 2 oranges are not 5 of anything.

::: example Collecting like terms {#ex-collect}
Simplify (a) $5x + 3x - 2x$, (b) $4a + 7b - a + 2b$, (c) $3y - 8 - 5y + 10$, (d) $2pq + 5qp - pq$.
::: solution
(a) All three terms are like terms: $5 + 3 - 2 = 6$, so the answer is $6x$.

(b) Gather the $a$ terms and the $b$ terms. Each term keeps its sign: $4a - a = 3a$ and $7b + 2b = 9b$. Answer: $3a + 9b$.

(c) The $y$ terms: $3y - 5y = -2y$. The constants: $-8 + 10 = 2$. Answer: $-2y + 2$, usually written $2 - 2y$.

(d) $qp = pq$, so all three are like terms: $2 + 5 - 1 = 6$. Answer: $6pq$.
:::
:::

It helps to underline or ring like terms in the same colour before collecting them, and to move each term together with the sign in front of it. Check a simplification by substituting a number: in (c), with $y = 1$, the original is $3 - 8 - 5 + 10 = 0$ and the answer is $2 - 2 = 0$. ✓

::: example Like terms with powers {#ex-powers}
Simplify $3x^2 + 5x - x^2 + 4 - 7x + 1$.
::: solution
There are three kinds of term: $x^2$ terms, $x$ terms and constants.

- $x^2$ terms: $3x^2 - x^2 = 2x^2$.
- $x$ terms: $5x - 7x = -2x$.
- constants: $4 + 1 = 5$.

Answer: $2x^2 - 2x + 5$. It is usual to write the terms in order of decreasing power. Check with $x = 2$: the original is $12 + 10 - 4 + 4 - 14 + 1 = 9$ and the answer is $8 - 4 + 5 = 9$. ✓
:::
:::

::: warning Adding is not multiplying
- $x + x = 2x$, not $x^2$. ($x^2$ is $x \times x$.)
- $3a + 2b$ is not $5ab$: they are unlike terms and stay apart.
- $x^2 + x$ is not $x^3$: the powers differ, so they are unlike terms.

Test any doubt with a number. With $x = 3$: $x^2 + x = 9 + 3 = 12$, while $x^3 = 27$.
:::

::: quiz
Which expression is equivalent to $6m - 2n - m + 5n$?
- [ ] $8mn$
- [x] $5m + 3n$
- [ ] $7m + 3n$
- [ ] $5m - 7n$
::: solution
$6m - m = 5m$ and $-2n + 5n = 3n$, so the answer is $5m + 3n$. The term $-m$ has coefficient $-1$; reading it as $+m$ gives $7m$, and carrying the wrong sign with $5n$ gives $-7n$.
:::
:::

The figure draws the graph of an expression and of its simplified form. If the simplification is right, the two graphs lie exactly on top of each other.

::: widget plot
f: 3x + 2 + 2x - 5; 5x - 3; x^2 + x; x^3
x: -3, 3
y: -15, 15
labels: $3x + 2 + 2x - 5$; $5x - 3$; $x^2 + x$; $x^3$
caption: The first two expressions are equivalent: their graphs are one and the same line. The last two are not: $x^2 + x$ and $x^3$ meet at a few points but are different curves. Two expressions are equivalent only if their graphs match everywhere.
:::

## Multiplying terms {#sec-multiply}

Multiplying is where powers come in. Because multiplication can be done in any order, a product of terms can be rearranged to put the numbers together and each letter together.

::: theorem Multiplying terms {#thm-multiply}
To multiply terms, multiply the coefficients and combine the powers of each variable with the index law $x^m \times x^n = x^{m+n}$. For example,

$$
(p\,x^m) \times (q\,x^n) = pq\,x^{m+n}.
$$ {#eq-multiply}
:::

::: proof
The product $p\,x^m \times q\,x^n$ is $p \times x^m \times q \times x^n$. Multiplication is **commutative** ($ab = ba$) and **associative** (the grouping does not matter), so the four factors can be rearranged as $(p \times q) \times (x^m \times x^n)$. The first bracket is $pq$, and by the multiplication law from [[integers-and-powers/index-laws]] the second is $x^{m+n}$.
:::

::: example Multiplying terms {#ex-multiply}
Simplify (a) $4a \times 3b$, (b) $5x \times 2x$, (c) $-3y^2 \times 4y^3$, (d) $2ab \times 3a^2b$, (e) $(3m)^2$.
::: solution
(a) $4 \times 3 = 12$ and $a \times b = ab$: answer $12ab$.

(b) $5 \times 2 = 10$ and $x \times x = x^2$: answer $10x^2$.

(c) $-3 \times 4 = -12$ and $y^2 \times y^3 = y^5$: answer $-12y^5$.

(d) Numbers: $2 \times 3 = 6$. The $a$s: $a \times a^2 = a^3$. The $b$s: $b \times b = b^2$. Answer: $6a^3b^2$.

(e) $(3m)^2 = 3m \times 3m = 9m^2$. Both the $3$ and the $m$ are squared.
:::
:::

::: warning Do not add when you should multiply
When collecting like terms, the powers stay the same: $2x^2 + 3x^2 = 5x^2$, not $5x^4$. When multiplying, the indices add: $2x^2 \times 3x^2 = 6x^4$. Ask yourself first: is this a sum of terms, or a product?
:::

## Dividing terms {#sec-divide}

To divide, write the division as a fraction and cancel common factors from the top and the bottom, exactly as you simplify a numerical fraction such as $\frac{12}{18} = \frac{2}{3}$. The only new idea is that letters can be cancelled as well as numbers, because a letter stands for a number. We always assume that the letters we divide by are not zero, since dividing by zero has no meaning.

::: theorem Dividing terms {#thm-divide}
To divide one term by another, divide the coefficients and use $x^m \div x^n = x^{m-n}$ for each variable (for $x \neq 0$):

$$
\frac{p\,x^m}{q\,x^n} = \frac{p}{q}\,x^{m-n}.
$$
:::

::: proof
Write the fraction as a product of two fractions, $\dfrac{p\,x^m}{q\,x^n} = \dfrac{p}{q} \times \dfrac{x^m}{x^n}$; this is allowed because multiplying fractions means multiplying tops and multiplying bottoms. The second fraction is $x^{m-n}$ by the division law of [[integers-and-powers/index-laws]], which itself comes from cancelling $n$ factors of $x$ from the top and the bottom.
:::

::: example Dividing terms {#ex-divide}
Simplify (a) $\dfrac{12a}{4}$, (b) $\dfrac{15x^5}{3x^2}$, (c) $\dfrac{18a^3b^2}{6ab}$, (d) $\dfrac{8y}{12y^3}$.
::: solution
(a) $\dfrac{12}{4}\,a = 3a$.

(b) $\dfrac{15}{3}\,x^{5-2} = 5x^3$.

(c) $\dfrac{18}{6} = 3$, $\dfrac{a^3}{a} = a^2$, $\dfrac{b^2}{b} = b$. Answer: $3a^2b$.

(d) $\dfrac{8}{12} = \dfrac{2}{3}$ and $\dfrac{y}{y^3} = \dfrac{1}{y^2}$. Answer: $\dfrac{2}{3y^2}$.
:::
:::

::: quiz
What is $\dfrac{20x^6y}{5x^2y}$?
- [ ] $4x^3$
- [x] $4x^4$
- [ ] $4x^4y$
- [ ] $15x^4$
::: solution
$20 \div 5 = 4$, $x^6 \div x^2 = x^4$ and $y \div y = 1$. The answer is $4x^4$. Dividing the indices instead of subtracting gives $x^3$; subtracting the coefficients gives $15$.
:::
:::

## Putting it together {#sec-together}

::: example Perimeter and area {#ex-rectangle}
A rectangle is $3x$ cm long and $2y$ cm wide. Write simplified expressions for its perimeter and its area.
::: solution
Perimeter: $3x + 2y + 3x + 2y$. Collect like terms: $6x + 4y$ cm.

Area: length times width, $3x \times 2y = 6xy$ cm².

Check with $x = 2$, $y = 1$: the rectangle is $6$ cm by $2$ cm, with perimeter $16$ cm and area $12$ cm². The expressions give $6 \times 2 + 4 \times 1 = 16$ and $6 \times 2 \times 1 = 12$. ✓
:::
:::

::: example A mixed simplification {#ex-mixed}
Simplify $2a \times 5b + 3ab - \dfrac{12a^2b}{3a}$.
::: solution
Do the multiplication and division first, as the order of operations says:

- $2a \times 5b = 10ab$,
- $\dfrac{12a^2b}{3a} = 4ab$.

Now the expression is $10ab + 3ab - 4ab$, three like terms: $10 + 3 - 4 = 9$. Answer: $9ab$.
:::
:::

::: intuition A cheap check
Any time you simplify, choose small, unusual numbers for the letters — say $a = 2$, $b = 3$ (not $0$ or $1$, which hide mistakes such as $a^2 = a$) — and work out the original and your answer. In [[#ex-mixed]], the original is $60 + 18 - 24 = 54$, and $9ab = 54$. ✓ If the two numbers differ, there is a mistake somewhere.
:::

::: example Fractions and decimals as coefficients {#ex-fractions}
Simplify (a) $\tfrac12 x + \tfrac14 x$, (b) $0.6t - 1.5t + t$, (c) $\dfrac{2a}{3} + \dfrac{a}{3}$.
::: solution
The rule $px + qx = (p + q)x$ works for any numbers $p$ and $q$, not only whole numbers.

(a) $\tfrac12 + \tfrac14 = \tfrac34$, so the answer is $\tfrac34 x$, which may also be written $\dfrac{3x}{4}$.

(b) $0.6 - 1.5 + 1 = 0.1$, so the answer is $0.1t$. (Remember that $t$ has coefficient $1$.)

(c) $\dfrac{2a}{3}$ means $\tfrac23 a$ and $\dfrac{a}{3}$ means $\tfrac13 a$. Together: $\tfrac33 a = a$.
:::
:::

::: remark Why simplify at all?
A simplified expression is easier to read, quicker to substitute into, and harder to make mistakes with. It also shows the structure of a problem. In [[#ex-rectangle]], the perimeter $6x + 4y$ tells you at once that doubling both $x$ and $y$ doubles the perimeter, and that each extra centimetre on $x$ adds $6$ cm to it — facts that are hidden in the long form $3x + 2y + 3x + 2y$. Mathematicians simplify for the same reason that people tidy a desk: not because untidiness is wrong, but because it is easier to find things afterwards. There is rarely one "correct" simplified form; $2 - 2y$ and $-2y + 2$ are equally good. What matters is that the answer is equivalent to the original and has no like terms left to collect.
:::

::: application Adding up a bill
A café sells tea at $t$ pence a cup and toast at $s$ pence a slice. One table orders $2$ teas and $3$ slices of toast, another orders $1$ tea and $2$ slices, and a third orders $3$ teas. The till does not need three separate calculations: the total is $2t + 3s + t + 2s + 3t$, and collecting like terms gives $6t + 5s$ pence. Six cups of tea and five slices of toast — the same simplification a waiter makes when writing one order for the kitchen. Shops, warehouses and delivery companies combine "like items" in exactly this way every day, before any price is put in.
:::

::: history Restoring and balancing
The title of al-Khwarizmi's book, written in Baghdad in about $820$, names two operations. *Al-jabr*, "restoring", moves a subtracted quantity to the other side of an equation so that it is added there. *Al-muqabala*, "balancing", cancels like quantities that appear on both sides — for instance reducing "$50$ plus $x^2$ equals $29$ plus $10x$" to "$21$ plus $x^2$ equals $10x$". Collecting like terms is the modern form of this second operation. Al-Khwarizmi wrote everything in words; the compact symbols used in this lesson came about seven hundred years later.
:::

## Where this leads {#sec-leads}

Collecting like terms is used in almost every later step of algebra. In [[expressions-and-equations/expanding-brackets]] you multiply out brackets and then collect like terms; in [[expressions-and-equations/linear-equations]] you collect terms on each side of an equation before solving it. Multiplying and dividing terms appears again in [[expressions-and-equations/factorising]], where the highest common factor of several terms is taken out, and in [[quadratics/algebraic-fractions]].

::: summary
- Like terms have the same variables to the same powers; only their coefficients may differ.
- Collect like terms by adding their coefficients, each with its sign: $px + qx = (p + q)x$, the distributive law.
- Unlike terms stay separate: $3a + 2b$ cannot be simplified, and $x^2 + x \neq x^3$.
- Multiply terms by multiplying coefficients and adding indices: $2x^2 \times 3x^4 = 6x^6$.
- Divide terms by dividing coefficients and subtracting indices: $\frac{15x^5}{3x^2} = 5x^3$.
- Check any simplification by substituting small numbers such as $2$ and $3$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-collect level=1}
Simplify (a) $7x + 2x - 4x$, (b) $5a + 3 - 2a + 6$, (c) $4p - 3q + p + 5q$.
::: solution
(a) $7 + 2 - 4 = 5$: $5x$.

(b) $5a - 2a = 3a$ and $3 + 6 = 9$: $3a + 9$.

(c) $4p + p = 5p$ and $-3q + 5q = 2q$: $5p + 2q$.
:::
:::

::: exercise {#exr-multiply level=1}
Simplify (a) $6 \times 4y$, (b) $3a \times 7b$, (c) $2x^3 \times 5x^2$, (d) $\dfrac{24m^4}{6m}$.
::: solution
(a) $24y$. (b) $21ab$. (c) $10x^5$. (d) $4m^3$.
:::
:::

::: exercise {#exr-value level=1 check="17"}
Simplify $3n + 7 - n + 2 - n$, and then find its value when $n = 8$.
::: solution
$3n - n - n = n$ and $7 + 2 = 9$, so the expression simplifies to $n + 9$. When $n = 8$ the value is $17$.
:::
:::

::: exercise {#exr-powers level=2}
Simplify $4x^2 - 3x + 2 - x^2 + 5x - 7$.
::: solution
$x^2$ terms: $4x^2 - x^2 = 3x^2$. $x$ terms: $-3x + 5x = 2x$. Constants: $2 - 7 = -5$. Answer: $3x^2 + 2x - 5$.
:::
:::

::: exercise {#exr-negatives level=2}
Simplify (a) $-2a \times 3a^2b$, (b) $(-4x)^2$, (c) $\dfrac{-12p^3q^2}{4pq^2}$.
::: solution
(a) $-2 \times 3 = -6$, $a \times a^2 = a^3$: $-6a^3b$.

(b) $(-4x) \times (-4x) = 16x^2$; a negative times a negative is positive.

(c) $-12 \div 4 = -3$, $p^3 \div p = p^2$, $q^2 \div q^2 = 1$: $-3p^2$.
:::
:::

::: exercise {#exr-triangle level=2 check="36"}
A triangle has sides of length $2x + 3$, $3x - 1$ and $x + 4$ centimetres. Write a simplified expression for its perimeter, and find the perimeter when $x = 5$.
::: solution
Add the sides: $(2x + 3) + (3x - 1) + (x + 4) = 6x + 6$ cm. When $x = 5$: $6 \times 5 + 6 = 36$ cm.

Check by finding each side: $13$, $14$ and $9$, which add to $36$. ✓

So the perimeter is $36$ cm.
:::
:::

::: exercise {#exr-mixed level=2}
Simplify $3x \times 4y - 2xy + \dfrac{10x^2y}{5x}$.
::: solution
$3x \times 4y = 12xy$ and $\dfrac{10x^2y}{5x} = 2xy$. So the expression is $12xy - 2xy + 2xy = 12xy$.
:::
:::

::: exercise {#exr-pyramid level=3}
In an addition pyramid, each brick is the sum of the two bricks directly below it. The bottom row is $a$, $2a + b$, $3b$. Find an expression for the top brick. For which value of $b$ is the top brick equal to $5a$?
::: hint
The middle row has two bricks: $a + (2a + b)$ and $(2a + b) + 3b$.
:::
::: solution
Middle row: $a + 2a + b = 3a + b$ and $2a + b + 3b = 2a + 4b$. Top brick: $(3a + b) + (2a + 4b) = 5a + 5b$. This equals $5a$ exactly when $5b = 0$, that is, when $b = 0$.
:::
:::

::: exercise {#exr-consecutive level=3}
Show that the sum of any three consecutive whole numbers is a multiple of $3$, and that the sum of any four consecutive whole numbers is never a multiple of $4$.
::: hint
Call the smallest number $n$. The others are $n + 1$, $n + 2$, ….
:::
::: solution
Three consecutive numbers are $n$, $n + 1$, $n + 2$. Their sum is $3n + 3$, by collecting like terms. This is $3$ lots of $n + 1$, so it is a multiple of $3$. (In fact it is $3$ times the middle number.)

Four consecutive numbers are $n$, $n + 1$, $n + 2$, $n + 3$, with sum $4n + 6$. Now $4n$ is a multiple of $4$, and $4n + 6 = 4n + 4 + 2 = 4(n + 1) + 2$, which leaves remainder $2$ when divided by $4$. So the sum is never a multiple of $4$. For example, $1 + 2 + 3 + 4 = 10$ and $5 + 6 + 7 + 8 = 26$, both $2$ more than a multiple of $4$.
:::
:::

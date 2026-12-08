A teacher has to buy $17$ notebooks at £$23$ each and another $17$ notebooks at £$77$ each. She could work out $17 \times 23$ and $17 \times 77$ and add them. But she notices that $17$ appears in both products, so

$$
17 \times 23 + 17 \times 77 = 17 \times (23 + 77) = 17 \times 100 = 1700.
$$

The total is £$1700$, found almost without calculating. What she did was the distributive law read **backwards**: instead of multiplying a bracket out, she pulled a common factor out and put the rest in a bracket. In algebra this is called **factorising**. It turns a sum of terms into a product, and products are often far easier to work with: they can be cancelled in fractions, they show at a glance when an expression is a multiple of something, and — in later courses — they are the main tool for solving quadratic equations.

This lesson builds on [[expressions-and-equations/expanding-brackets]], which you are about to run in reverse, and on the highest common factor of numbers from [[integers-and-powers/hcf-and-lcm]].

## Factors of expressions {#sec-factors}

A **factor** of a number is a number that divides into it exactly: $4$ is a factor of $12$ because $12 = 4 \times 3$. Factors of algebraic terms work the same way. The term $6x^2$ can be written $6 \times x \times x$, so its factors include $2$, $3$, $6$, $x$, $2x$, $3x$, $x^2$ and $6x$ — anything you can make by multiplying some of the pieces $2$, $3$, $x$, $x$ together.

::: definition Factorising {#def-factorise}
To **factorise** an expression means to write it as a product of factors. Each factor may be a number, a term, or an expression in brackets. Factorising is the reverse of expanding.
:::

For example, $5x + 15$ factorises as $5(x + 3)$. Expanding $5(x + 3)$ gives $5x + 15$ back again, which is the way to check any factorisation.

::: definition Highest common factor of terms {#def-hcf}
A **common factor** of several terms is a factor of each of them. The **highest common factor** (HCF) is the largest one: its number part is the HCF of the coefficients, and it contains each variable to the lowest power that appears in every term.
:::

To find the HCF of $12a^2b$ and $18ab^3$:

- numbers: the HCF of $12$ and $18$ is $6$;
- $a$: the terms contain $a^2$ and $a$, so the lowest power is $a^1 = a$;
- $b$: the terms contain $b$ and $b^3$, so the lowest power is $b$.

The HCF is $6ab$. Indeed $12a^2b = 6ab \times 2a$ and $18ab^3 = 6ab \times 3b^2$, and the leftover pieces $2a$ and $3b^2$ have nothing more in common.

::: quiz
What is the highest common factor of $8x^3y$ and $20x^2y^2$?
- [ ] $4xy$
- [x] $4x^2y$
- [ ] $40x^3y^2$
- [ ] $2x^2y$
::: solution
The HCF of $8$ and $20$ is $4$. The lowest power of $x$ is $x^2$, and the lowest power of $y$ is $y$. So the HCF is $4x^2y$. ($40x^3y^2$ is the lowest common *multiple*, the opposite idea.)
:::
:::

## Taking out a common factor {#sec-common}

::: theorem Factorising with a common factor {#thm-factorise}
If every term of an expression has a factor $a$, so that the terms are $ab$, $ac$, …, then

$$
ab + ac = a(b + c), \qquad ab - ac = a(b - c),
$$ {#eq-factorise}

and similarly for more terms. The common factor goes outside the bracket; inside the bracket goes what is left of each term after dividing it by $a$.
:::

::: proof
This is the distributive law $a(b + c) = ab + ac$ from [[expressions-and-equations/expanding-brackets#thm-distributive]] read from right to left. The distributive law holds for all numbers, so the two sides are equal for every value of the letters: they are equivalent expressions. To find what goes in the bracket, note that the first term $ab$ divided by $a$ is $b$, and the second term $ac$ divided by $a$ is $c$.
:::

The method has three steps.

1. Find the HCF of all the terms.
2. Write it outside a bracket.
3. Divide each term by the HCF and write the results inside the bracket. Then check by expanding.

::: widget array
rows: 8
cols: 6
split: 3
caption: The top part has $3 \times 6$ dots and the bottom part $5 \times 6$. Both parts have a common factor $6$ (the number of columns), so together they make $(3 + 5) \times 6 = 8 \times 6$. That is factorising: $3 \times 6 + 5 \times 6 = (3 + 5) \times 6$. Move the split line: the parts change, but the common factor and the total stay the same.
:::

::: example Factorising with numbers and letters {#ex-basic}
Factorise (a) $6x + 18$, (b) $10y - 15$, (c) $x^2 + 7x$, (d) $4ab + 6a$.
::: solution
(a) The HCF of $6x$ and $18$ is $6$. Then $6x \div 6 = x$ and $18 \div 6 = 3$. Answer: $6(x + 3)$.

(b) The HCF of $10$ and $15$ is $5$. $10y \div 5 = 2y$ and $15 \div 5 = 3$. Answer: $5(2y - 3)$.

(c) Both terms contain $x$: $x^2 = x \times x$ and $7x = 7 \times x$. Answer: $x(x + 7)$.

(d) The HCF of $4$ and $6$ is $2$, and both terms contain $a$, so the HCF is $2a$. Then $4ab \div 2a = 2b$ and $6a \div 2a = 3$. Answer: $2a(2b + 3)$.

Check (d): $2a \times 2b + 2a \times 3 = 4ab + 6a$. ✓
:::
:::

::: warning Do not forget the 1
When a term is equal to the common factor itself, dividing it by the HCF leaves $1$, not nothing. So $3x + 3 = 3(x + 1)$, not $3x$ or $3(x)$; and $a^2 - a = a(a - 1)$, not $a \times a$. Expanding your answer catches this at once: $3(x + 0)$ would give $3x$, which has lost the $+3$.
:::

## Factorising fully {#sec-fully}

An expression can often be factorised in more than one way. For example $12x + 8$ can be written as $2(6x + 4)$ or $4(3x + 2)$. Both are correct, but the first is not finished: the terms in its bracket, $6x$ and $4$, still have the common factor $2$. We say an expression is **fully factorised** when no factor can be taken out any further.

::: theorem Taking out the HCF factorises fully {#thm-fully}
If the highest common factor $h$ of the terms is taken outside the bracket, then the terms left inside the bracket have no common factor other than $1$. So taking out the HCF factorises the expression fully in one step.
:::

::: proof
Suppose the terms inside the bracket did have a common factor $d$ other than $1$. Then every term of the original expression would be $h$ times something divisible by $d$, so $h \times d$ would be a common factor of all the original terms. But $h \times d$ is larger than $h$ (it has an extra factor), which contradicts the fact that $h$ is the *highest* common factor. So no such $d$ exists.
:::

::: example Factorising fully {#ex-fully}
Factorise fully (a) $12x + 8$, (b) $9p^2 - 6p$, (c) $15a^2b + 10ab^2$, (d) $4x^3 - 8x^2 + 12x$.
::: solution
(a) The HCF of $12$ and $8$ is $4$: $4(3x + 2)$.

(b) The HCF of $9$ and $6$ is $3$, and both terms contain $p$, so the HCF is $3p$. $9p^2 \div 3p = 3p$ and $6p \div 3p = 2$. Answer: $3p(3p - 2)$.

(c) HCF: $5$ from the numbers, $a$ (lowest power of $a$), $b$ (lowest power of $b$): $5ab$. Then $15a^2b \div 5ab = 3a$ and $10ab^2 \div 5ab = 2b$. Answer: $5ab(3a + 2b)$.

(d) HCF: $4$ from the numbers and $x$ (the lowest power of $x$ in the three terms). Divide each term by $4x$: $x^2$, $-2x$ and $3$. Answer: $4x(x^2 - 2x + 3)$.
:::
:::

If you do not spot the HCF at once, nothing is lost: take out any common factor you see, then look at the bracket again and take out whatever is still common. For (c), $15a^2b + 10ab^2 = 5(3a^2b + 2ab^2) = 5ab(3a + 2b)$. You reach the same final answer, just in two steps.

::: quiz
Which is $14x^2 - 21x$ fully factorised?
- [ ] $7(2x^2 - 3x)$
- [ ] $x(14x - 21)$
- [x] $7x(2x - 3)$
- [ ] $7x(2x - 21)$
::: solution
The HCF of $14x^2$ and $21x$ is $7x$. Dividing: $14x^2 \div 7x = 2x$ and $21x \div 7x = 3$. So the answer is $7x(2x - 3)$. The first two options are correct factorisations but not full ones; the last one has not divided the $21$.
:::
:::

## Negative factors and brackets as factors {#sec-brackets}

Sometimes it is useful to take out a *negative* common factor, for example to make the first term in the bracket positive. Taking out $-1$ changes every sign inside the bracket:

$$
-3x - 12 = -3(x + 4), \qquad 5 - y = -(y - 5).
$$

Check by expanding: $-3 \times x = -3x$ and $-3 \times 4 = -12$. ✓

A common factor does not have to be a single term. It can be a whole bracket. In $x(a + b) + 3(a + b)$, both terms contain the bracket $(a + b)$, so it can be taken out like any other factor:

$$
x(a + b) + 3(a + b) = (a + b)(x + 3).
$$

To see why, think of $(a + b)$ as a single number, say $N$: then $xN + 3N = N(x + 3)$.

::: example A bracket as the common factor {#ex-bracket}
Factorise (a) $y(y - 2) + 5(y - 2)$, (b) $4(x + 1)^2 - 3(x + 1)$, (c) $ab + 3a + 2b + 6$.
::: solution
(a) The common factor is $(y - 2)$: $(y - 2)(y + 5)$.

(b) Both terms contain $(x + 1)$; the first contains it twice. Take out one copy: $(x + 1)\big(4(x + 1) - 3\big)$. Tidy the second bracket: $4x + 4 - 3 = 4x + 1$. Answer: $(x + 1)(4x + 1)$.

(c) No factor is common to all four terms, but the terms come in pairs. **Group** them: $ab + 3a = a(b + 3)$ and $2b + 6 = 2(b + 3)$. Now $(b + 3)$ is a common bracket:

$$
ab + 3a + 2b + 6 = a(b + 3) + 2(b + 3) = (b + 3)(a + 2).
$$

Check: $(b + 3)(a + 2) = ab + 2b + 3a + 6$. ✓
:::
:::

The method in (c) is called **factorising by grouping**. It does not always work — the pairs must leave the same bracket — but when it does, it turns four terms into a product of two brackets.

The figure shows an expression and its factorised form side by side. Use the sliders to choose the common factor and the number in the bracket.

::: widget plot
f: a*x^2 + a*b*x; a*x*(x + b)
sliders: a=2:-3:3:1; b=3:-5:5:1
x: -7, 5
y: -20, 20
labels: $ax^2 + abx$; $ax(x + b)$
caption: With $a = 2$ and $b = 3$ the expressions are $2x^2 + 6x$ and its factorised form $2x(x + 3)$. The two graphs always coincide, because factorising does not change the value. The factorised form shows where the value is zero: when $x = 0$ or $x + b = 0$. Find those two crossing points on the graph.
:::

## Why factorise? {#sec-why}

Factorising shows structure that a sum hides. Three examples of what a product tells you:

::: example Proving a divisibility fact {#ex-divisible}
Show that the sum of any five consecutive whole numbers is a multiple of $5$.
::: solution
Call the numbers $n$, $n + 1$, $n + 2$, $n + 3$, $n + 4$. Their sum is $5n + 10$. Factorise: $5n + 10 = 5(n + 2)$. Since $n + 2$ is a whole number, the sum is $5$ times a whole number, a multiple of $5$. In fact it is $5$ times the middle number $n + 2$: for example $7 + 8 + 9 + 10 + 11 = 45 = 5 \times 9$.
:::
:::

::: example Calculating cleverly {#ex-clever}
Work out without a calculator (a) $36 \times 7 + 64 \times 7$, (b) $2.5 \times 13 - 2.5 \times 9$, (c) $99^2 + 99$.
::: solution
(a) $7(36 + 64) = 7 \times 100 = 700$.

(b) $2.5(13 - 9) = 2.5 \times 4 = 10$.

(c) $99^2 + 99 = 99(99 + 1) = 99 \times 100 = 9900$.
:::
:::

::: application Saving work in a calculation
Factorised forms need fewer operations. To work out $3x^2 + 6x$ for a given $x$, you square, multiply twice and add: four operations. The factorised form $3x(x + 2)$ needs only one addition and two multiplications. Computers evaluate long expressions many millions of times, so programmers rewrite them in factorised forms to save time. The same idea, applied over and over, gives a fast way of evaluating polynomials that is still used in computer software.
:::

A factorised expression is zero exactly when one of its factors is zero, because a product of non-zero numbers is never zero. This is why $2x(x + 3)$ in the figure crosses zero at $x = 0$ and $x = -3$, and it is the key idea for solving quadratic equations in [[quadratics/solving-quadratics]].

::: history Euclid and the distributive law
Book II of Euclid's *Elements*, written around $300$ BC, begins with the distributive law in the language of geometry. Proposition 1 says that if one of two straight lines is cut into any number of pieces, the rectangle made by the two lines equals the sum of the rectangles made by the uncut line and each of the pieces. In our notation: $a(b + c + d) = ab + ac + ad$. Read from left to right it is expanding; read from right to left it is factorising — fitting several rectangles of the same height together into one big rectangle.
:::

## Where this leads {#sec-leads}

Common factors are the first kind of factorising. In [[quadratics/factorising-quadratics]] you will factorise expressions like $x^2 + 5x + 6$ into two brackets, $(x + 2)(x + 3)$, by running the two-bracket expansion backwards, and use the difference of two squares $a^2 - b^2 = (a + b)(a - b)$ from [[expressions-and-equations/expanding-brackets#thm-special]]. Factorising is how quadratic equations are solved in [[quadratics/solving-quadratics]] and how algebraic fractions are simplified in [[quadratics/algebraic-fractions]]. The next chapter, [[expressions-and-equations/linear-equations]], uses factorising to solve equations in which the unknown appears in more than one term.

::: summary
- Factorising writes a sum of terms as a product; it is the reverse of expanding, and expanding checks it.
- The highest common factor of terms: HCF of the coefficients times each common variable to its lowest power.
- $ab + ac = a(b + c)$: put the HCF outside, and each term divided by the HCF inside.
- Taking out the HCF factorises fully; if you take out a smaller factor, look again at the bracket.
- A term equal to the common factor leaves $1$ in the bracket: $3x + 3 = 3(x + 1)$.
- A whole bracket can be a common factor: $x(a + b) + 3(a + b) = (a + b)(x + 3)$; grouping in pairs can create one.
- A product is zero only when one of its factors is zero.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-basic level=1}
Factorise (a) $4x + 20$, (b) $9y - 6$, (c) $a^2 + 5a$, (d) $7m - 7$.
::: solution
(a) $4(x + 5)$. (b) $3(3y - 2)$. (c) $a(a + 5)$. (d) $7(m - 1)$.
:::
:::

::: exercise {#exr-hcf level=1}
Find the highest common factor of (a) $10x$ and $25$, (b) $6a^2$ and $9a$, (c) $12x^2y^3$ and $16xy^4$.
::: solution
(a) $5$. (b) $3a$. (c) The HCF of $12$ and $16$ is $4$; lowest powers $x$ and $y^3$. The HCF is $4xy^3$.
:::
:::

::: exercise {#exr-clever level=1 check="1300"}
Work out $13 \times 58 + 13 \times 42$ by factorising.
::: solution
$13(58 + 42) = 13 \times 100 = 1300$.
:::
:::

::: exercise {#exr-fully level=2}
Factorise fully (a) $18x^2 + 12x$, (b) $8a^2b - 20ab^2$, (c) $6p^3 - 9p^2 + 3p$.
::: solution
(a) HCF $6x$: $6x(3x + 2)$.

(b) HCF $4ab$: $4ab(2a - 5b)$.

(c) HCF $3p$: $3p(2p^2 - 3p + 1)$. Note the $1$ left by the last term.
:::
:::

::: exercise {#exr-bracket level=2}
Factorise (a) $x(x + 4) - 3(x + 4)$, (b) $xy + 2x + 5y + 10$.
::: solution
(a) The common bracket is $(x + 4)$: $(x + 4)(x - 3)$.

(b) Group in pairs: $x(y + 2) + 5(y + 2) = (y + 2)(x + 5)$.
:::
:::

::: exercise {#exr-value level=2 check="2400"}
Find the value of $x^2 + 2x$ when $x = 48$, by factorising first.
::: solution
$x^2 + 2x = x(x + 2)$. When $x = 48$: $48 \times 50 = 2400$.
:::
:::

::: exercise {#exr-mistake level=2}
Ali says that $12x^2 + 4x = 4x(3x)$. Explain his mistake and give the correct factorisation.
::: solution
Ali has left out the $1$. Dividing the second term $4x$ by the common factor $4x$ gives $1$, not nothing. Expanding his answer gives $12x^2$, which has lost the $+4x$. The correct factorisation is $4x(3x + 1)$.
:::
:::

::: exercise {#exr-odd-sum level=3}
Prove that the sum of two consecutive odd numbers is always a multiple of $4$.
::: hint
Two consecutive odd numbers can be written $2n + 1$ and $2n + 3$.
:::
::: solution
Let the odd numbers be $2n + 1$ and $2n + 3$, where $n$ is a whole number. Their sum is $4n + 4 = 4(n + 1)$, which is $4$ times a whole number. So it is a multiple of $4$. For example $7 + 9 = 16 = 4 \times 4$.
:::
:::

::: exercise {#exr-difference level=3 check="5050"}
Use factorising to work out $100^2 - 99^2 + 98^2 - 97^2 + \dots + 2^2 - 1^2$.
::: hint
Factorise each pair with the difference of two squares, $a^2 - b^2 = (a + b)(a - b)$.
:::
::: solution
Each pair has the form $a^2 - b^2$ with $a - b = 1$, so $a^2 - b^2 = (a + b)(a - b) = a + b$. For example $100^2 - 99^2 = 199 \times 1 = 199$. The whole sum is therefore

$$
(100 + 99) + (98 + 97) + \dots + (2 + 1) = 1 + 2 + 3 + \dots + 100.
$$

Pair the numbers from the outside in: $1 + 100$, $2 + 99$, …, $50 + 51$ — fifty pairs each adding to $101$. The total is $50 \times 101 = 5050$.
:::
:::

::: exercise {#exr-product-even level=3}
Show that $n^3 - n$ is a multiple of $6$ for every whole number $n \geq 2$.
::: hint
Factorise fully: $n^3 - n = n(n^2 - 1)$, and $n^2 - 1$ is a difference of two squares.
:::
::: solution
$n^3 - n = n(n^2 - 1) = n(n - 1)(n + 1) = (n - 1) \times n \times (n + 1)$, the product of three consecutive whole numbers. Among any two consecutive whole numbers one is even, so the product is a multiple of $2$. Among any three consecutive whole numbers one is a multiple of $3$, so the product is a multiple of $3$. Being a multiple of both $2$ and $3$, it is a multiple of $6$. For example $5^3 - 5 = 120 = 6 \times 20$.
:::
:::

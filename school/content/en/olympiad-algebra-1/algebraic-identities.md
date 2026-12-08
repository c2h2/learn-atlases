Without a calculator, what is $1001 \times 999$? Multiplying digit by digit takes a while. But $1001 = 1000 + 1$ and $999 = 1000 - 1$, and

$$
(1000 + 1)(1000 - 1) = 1000^2 - 1^2 = 999\,999.
$$

The calculation took one line because we recognised a pattern: $(a + b)(a - b) = a^2 - b^2$. Such a pattern, true for *every* value of the letters, is called an identity. Identities are the everyday tools of competition algebra: they make calculations short, they factorise expressions that look impossible to factorise, and they turn questions about numbers into questions about their sums and products. This chapter collects the most useful ones, explains why each is true, and shows how to spot them when they are in disguise.

## What an identity is

::: definition Identity {#def-identity}
An **identity** is an equation between two expressions that is true for **all** values of the letters in it. We prove an identity by turning one side into the other with the rules of algebra (expanding brackets, collecting like terms), or by turning both sides into the same expression.
:::

Compare an identity with an ordinary equation. The equation $x^2 = 2x$ is true only for $x = 0$ and $x = 2$: it asks a question ("which $x$?"). The identity $x^2 - 1 = (x - 1)(x + 1)$ is true for every $x$: it states a fact. One test value can show that something is *not* an identity — $(a + b)^2 = a^2 + b^2$ fails at $a = b = 1$, since $4 \neq 2$ — but no number of test values proves that something *is* one. For that we need algebra.

## Squares of sums and differences

::: theorem Squares of a sum and a difference {#thm-squares}
For all numbers $a$ and $b$:

$$
(a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2.
$$ {#eq-squares}
:::

::: proof
Expand the brackets: $(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$. Replacing $b$ by $-b$ gives $(a - b)^2 = a^2 + 2a(-b) + (-b)^2 = a^2 - 2ab + b^2$.
:::

::: intuition The square picture
Cut a square of side $a + b$ into pieces: a square $a \times a$, a square $b \times b$ and two rectangles $a \times b$. The areas add up: $(a + b)^2 = a^2 + b^2 + 2ab$. The two rectangles are the part that people forget.
:::

::: warning (a + b)² is not a² + b²
The most common mistake in algebra is to "square each term": $(a + b)^2 = a^2 + b^2$. It is false — try $a = b = 1$: the left side is $4$, the right side is $2$. The missing part is the two rectangles $2ab$. In the same way $\sqrt{a^2 + b^2}$ is not $a + b$, and $(a + b)^3$ is not $a^3 + b^3$.
:::

::: widget plot
f: (x + a)^2; x^2 + a^2; x^2 + 2a x + a^2
sliders: a=2:-4:4:0.5
x: -6, 6
y: -2, 30
labels: (x + a)^2; x^2 + a^2; x^2 + 2ax + a^2
caption: Move the slider. The graphs of $(x + a)^2$ and $x^2 + 2ax + a^2$ lie exactly on top of each other for every $a$ — they are the same function. The graph of $x^2 + a^2$ is a different curve; it agrees with the others only where $2ax = 0$.
:::

The identities [[#eq-squares]] do much more than expand brackets. Read from left to right they compute squares; read the other way they connect three quantities, $a + b$, $ab$ and $a^2 + b^2$, so that any two of them give the third.

::: example Mental squares {#ex-mental-squares}
Calculate $103^2$ and $97^2$ without a calculator.
::: solution
**Idea:** write each number as a round number plus or minus a small one.

$103^2 = (100 + 3)^2 = 10\,000 + 2 \cdot 100 \cdot 3 + 9 = 10\,000 + 600 + 9 = 10\,609$.

$97^2 = (100 - 3)^2 = 10\,000 - 600 + 9 = 9409$.
:::
:::

::: example Sum and product given {#ex-sum-product}
The numbers $a$ and $b$ satisfy $a + b = 7$ and $ab = 10$. Find $a^2 + b^2$ and $(a - b)^2$.
::: solution
**Idea:** we do not need $a$ and $b$ themselves; the identities connect what we know with what we want.

From $(a + b)^2 = a^2 + 2ab + b^2$:

$$
a^2 + b^2 = (a + b)^2 - 2ab = 49 - 20 = 29.
$$

And $(a - b)^2 = a^2 + b^2 - 2ab = 29 - 20 = 9$. (Here $a$ and $b$ are $2$ and $5$, and indeed $4 + 25 = 29$ and $(5 - 2)^2 = 9$ — but the method works even when $a$ and $b$ are awkward numbers.)
:::
:::

::: example x + 1/x {#ex-reciprocal}
A number $x$ satisfies $x + \dfrac{1}{x} = 3$. Find $x^2 + \dfrac{1}{x^2}$.
::: solution
**Idea:** square both sides; the middle term $2 \cdot x \cdot \frac{1}{x}$ is just $2$.

$$
\left(x + \frac{1}{x}\right)^2 = x^2 + 2 + \frac{1}{x^2} = 9, \quad\text{so}\quad x^2 + \frac{1}{x^2} = 7.
$$

We never had to solve for $x$ (which would give the awkward $x = \frac{3 \pm \sqrt{5}}{2}$).
:::
:::

## The difference of squares

::: theorem Difference of two squares {#thm-difference}
For all numbers $a$ and $b$:

$$
a^2 - b^2 = (a - b)(a + b).
$$ {#eq-difference}
:::

::: proof
Expand the right side: $(a - b)(a + b) = a^2 + ab - ba - b^2 = a^2 - b^2$, because the middle terms $ab$ and $-ba$ cancel.
:::

::: intuition Cut and rearrange
Take a square of side $a$ and cut a small square of side $b$ out of one corner. What is left has area $a^2 - b^2$. It is an L-shape, which can be cut into two strips: one $a \times (a - b)$ and one $b \times (a - b)$. Put the strips end to end and they form a rectangle of width $a - b$ and length $a + b$. Same area, so $a^2 - b^2 = (a - b)(a + b)$.
:::

This is the most useful identity of all. Whenever you see two squares subtracted — even large ones, even squares of expressions — try factorising.

::: example A long alternating sum {#ex-alternating}
Calculate $100^2 - 99^2 + 98^2 - 97^2 + \dots + 2^2 - 1^2$.
::: solution
**Idea:** group the terms in pairs; each pair is a difference of squares.

$$
100^2 - 99^2 = (100 - 99)(100 + 99) = 199 = 100 + 99.
$$

In the same way $98^2 - 97^2 = 98 + 97$, and so on down to $2^2 - 1^2 = 2 + 1$. So the whole sum is

$$
100 + 99 + 98 + \dots + 2 + 1 = \frac{100 \cdot 101}{2} = 5050.
$$

(The formula for $1 + 2 + \dots + n$ is proved in [[olympiad-algebra-1/telescoping-sums]].)
:::
:::

::: quiz
What is $57^2 - 43^2$?
- [ ] $196$
- [ ] $1000$
- [x] $1400$
- [ ] $14$
::: solution
$57^2 - 43^2 = (57 - 43)(57 + 43) = 14 \cdot 100 = 1400$.
:::
:::

The identity works just as well with expressions in place of $a$ and $b$. For example $x^4 - 1 = (x^2)^2 - 1^2 = (x^2 - 1)(x^2 + 1) = (x - 1)(x + 1)(x^2 + 1)$, using it twice. And sometimes we can *create* a difference of squares by adding and subtracting the same term — a trick we use in the last section.

## Cubes

::: theorem Cube of a sum; sum and difference of cubes {#thm-cubes}
For all numbers $a$ and $b$:

$$
(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3 = a^3 + b^3 + 3ab(a + b),
$$ {#eq-cube}

$$
a^3 + b^3 = (a + b)(a^2 - ab + b^2), \qquad a^3 - b^3 = (a - b)(a^2 + ab + b^2).
$$ {#eq-sum-cubes}
:::

::: proof
For [[#eq-cube]]: $(a + b)^3 = (a + b)(a^2 + 2ab + b^2) = a^3 + 2a^2b + ab^2 + a^2 b + 2ab^2 + b^3 = a^3 + 3a^2b + 3ab^2 + b^3$, and $3a^2 b + 3ab^2 = 3ab(a + b)$.

For the sum of cubes, expand the right side:
$(a + b)(a^2 - ab + b^2) = a^3 - a^2 b + ab^2 + a^2 b - ab^2 + b^3 = a^3 + b^3$: the four middle terms cancel in pairs. Replacing $b$ by $-b$ gives the difference of cubes.
:::

::: remark Remembering the signs
In $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ the first bracket has the same sign as the left side, and the middle term of the second bracket has the opposite sign. The second bracket, $a^2 - ab + b^2$, never factorises further with real numbers (unless $a = b = 0$ it is positive), so do not try.
:::

::: example Sum of cubes from sum and product {#ex-cubes}
If $a + b = 5$ and $ab = 3$, find $a^3 + b^3$.
::: solution
**Idea:** rearrange [[#eq-cube]] to $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$.

$$
a^3 + b^3 = 5^3 - 3 \cdot 3 \cdot 5 = 125 - 45 = 80.
$$

Check with the other identity: $a^2 + b^2 = 25 - 6 = 19$, so $a^3 + b^3 = (a + b)(a^2 - ab + b^2) = 5(19 - 3) = 80$. The same answer.
:::
:::

::: example A divisibility from a cube {#ex-divisibility}
Show that $2^{15} + 1$ is divisible by $9$.
::: solution
**Idea:** $2^{15} = (2^5)^3 = 32^3$, so this is a sum of cubes.

$$
2^{15} + 1 = 32^3 + 1^3 = (32 + 1)(32^2 - 32 + 1) = 33 \cdot 993.
$$

Both factors are multiples of $3$ ($33 = 3 \cdot 11$ and $993 = 3 \cdot 331$), so the product is a multiple of $9$. (Indeed $2^{15} + 1 = 32\,769 = 9 \cdot 3641$.)
:::
:::

### Three numbers at once

The square of a sum works for any number of terms. With three:

$$
(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca).
$$ {#eq-three}

To see why, write $(a + b + c)^2 = (a + b + c)(a + b + c)$ and multiply every term of the first bracket by every term of the second. That gives nine products: the three squares $a^2$, $b^2$, $c^2$, and each of the "mixed" products $ab$, $bc$, $ca$ twice (once as $ab$, once as $ba$). In the square picture, a square of side $a + b + c$ is cut into three smaller squares and six rectangles.

Just as before, the identity links three quantities — the sum $a + b + c$, the sum of the pairwise products $ab + bc + ca$, and the sum of squares — so any two give the third. For example, if $a + b + c = 6$ and $ab + bc + ca = 11$, then $a^2 + b^2 + c^2 = 36 - 22 = 14$, whatever $a$, $b$, $c$ are. (One possibility is $1, 2, 3$: indeed $1 + 4 + 9 = 14$.)

::: remark How to spot an identity
Before you start expanding, look at the shape of the expression. Two squares with a minus between them? A difference of squares. Something cubed, or two cubes added? The cube identities. A sum and a product given, and a sum of squares or cubes asked for? Do not solve for the unknowns — use [[#thm-squares]] or [[#thm-cubes]]. Large numbers close to a round number? Write them as "round number $\pm$ small number". With practice the patterns jump out at you; at first, it helps to keep this short list in front of you.
:::

## Clever factorising

Many competition problems hide an identity that is not in plain view. Two tricks find it.

**Adding and subtracting the same term.** The expression $x^4 + x^2 + 1$ is not a difference of squares, but $x^4 + 2x^2 + 1 = (x^2 + 1)^2$ is a square, and we are only $x^2$ away from it:

$$
x^4 + x^2 + 1 = (x^2 + 1)^2 - x^2 = (x^2 + 1 - x)(x^2 + 1 + x).
$$

The same trick proves a famous identity.

::: theorem Sophie Germain's identity {#thm-germain}
For all numbers $a$ and $b$:

$$
a^4 + 4b^4 = (a^2 + 2b^2 + 2ab)(a^2 + 2b^2 - 2ab).
$$ {#eq-germain}
:::

::: proof
Complete the square by adding and subtracting $4a^2 b^2$:

$$
a^4 + 4b^4 = a^4 + 4a^2b^2 + 4b^4 - 4a^2b^2 = (a^2 + 2b^2)^2 - (2ab)^2,
$$

and by [[#thm-difference]] this equals $(a^2 + 2b^2 - 2ab)(a^2 + 2b^2 + 2ab)$.
:::

::: example When is n⁴ + 4 prime? {#ex-germain}
Find all positive integers $n$ for which $n^4 + 4$ is a prime number.
::: solution
**Idea:** $n^4 + 4 = n^4 + 4 \cdot 1^4$, so Sophie Germain's identity with $a = n$, $b = 1$ factorises it.

$$
n^4 + 4 = (n^2 + 2n + 2)(n^2 - 2n + 2).
$$

The second factor is $n^2 - 2n + 2 = (n - 1)^2 + 1$. For $n = 1$ it equals $1$, and $n^4 + 4 = 5$, which is prime. For $n \ge 2$ it is at least $2$, and the first factor is larger still, so $n^4 + 4$ is a product of two whole numbers each greater than $1$: not prime. The only answer is $n = 1$.
:::
:::

::: widget plot
f: x^2 + 2x + 2; x^2 - 2x + 2
x: -1, 5
y: 0, 40
points: 1,5; 1,1; 2,10; 2,2; 3,17; 3,5; 4,26; 4,10
labels: n^2 + 2n + 2; n^2 - 2n + 2
caption: The two factors of $n^4 + 4$. The lower curve, $(n - 1)^2 + 1$, has its lowest point at $n = 1$, where it equals $1$; at every other whole number it is at least $2$. Read off $n = 3$: $17 \times 5 = 85 = 3^4 + 4$.
:::

Notice the shape of this argument, which is typical of competition algebra. Testing small cases ($n = 1, 2, 3, 4$ give $5, 20, 85, 260$) suggests that only $n = 1$ works, but testing can never cover all $n$. The identity turns the guess into a proof that covers every $n$ at once. Whenever a problem asks "for which $n$ is this prime?", look for a factorisation and then check when the smaller factor equals $1$.

**Grouping.** The other trick is to group terms so that a common bracket appears. For example

$$
xy + x + y + 1 = x(y + 1) + (y + 1) = (x + 1)(y + 1).
$$

This one is a favourite in problems about whole numbers ([[olympiad-number-theory-1/integer-equations]]): an equation such as $xy + x + y = 14$ becomes $(x + 1)(y + 1) = 15$, and $15$ has only a few factorisations.

::: example A square in disguise {#ex-disguise}
Factorise $x^2 - y^2 + 6y - 9$, and use the result to calculate $50^2 - 47^2 + 6 \cdot 47 - 9$.
::: solution
**Idea:** the last three terms are almost a square. Group them, with a minus sign in front.

$$
x^2 - y^2 + 6y - 9 = x^2 - (y^2 - 6y + 9) = x^2 - (y - 3)^2.
$$

This is a difference of squares, so by [[#thm-difference]]

$$
x^2 - y^2 + 6y - 9 = (x - y + 3)(x + y - 3).
$$

With $x = 50$, $y = 47$: $(50 - 47 + 3)(50 + 47 - 3) = 6 \cdot 94 = 564$. (Check the long way: $2500 - 2209 + 282 - 9 = 564$.) The grouping step is where care is needed: taking out a minus sign turns $-y^2 + 6y - 9$ into $-(y^2 - 6y + 9)$, with **every** sign inside the bracket changed.
:::
:::

::: quiz
Which expression is equal to $x^4 - 16$?
- [ ] $(x^2 - 4)^2$
- [x] $(x - 2)(x + 2)(x^2 + 4)$
- [ ] $(x - 2)^4$
- [ ] $(x - 2)(x + 2)(x^2 - 4)$
::: solution
Use the difference of squares twice: $x^4 - 16 = (x^2 - 4)(x^2 + 4) = (x - 2)(x + 2)(x^2 + 4)$. The bracket $x^2 + 4$ is a *sum* of squares and does not factorise further.
:::
:::

::: application Mental arithmetic and computers
The difference of squares is a classic mental-arithmetic trick: $48 \times 52 = 50^2 - 2^2 = 2496$. Computers use related identities to save multiplications: Karatsuba's method for multiplying very large numbers, for example, rests on writing a product of sums in a clever way, so that three multiplications do the work of four.
:::

::: history
Long before letters were used in algebra, identities were stated as facts about shapes. Book II of Euclid's *Elements* (around 300 BC) proves that the square on a line cut into two parts equals the squares on the parts together with twice the rectangle contained by them — our $(a + b)^2 = a^2 + b^2 + 2ab$ — with a picture just like the one in this chapter. The identity $a^4 + 4b^4 = (a^2 + 2b^2 + 2ab)(a^2 + 2b^2 - 2ab)$ is named after Sophie Germain (1776–1831), a French mathematician who taught herself mathematics and did important work in number theory and on the theory of elastic surfaces.
:::

## Where this leads

These identities are used in every later chapter of this course. In [[olympiad-algebra-1/clever-equations]] the connection between $a + b$, $ab$ and $a^2 + b^2$ solves symmetric systems; in [[olympiad-algebra-1/first-inequalities]] the fact that $(a - b)^2 \ge 0$ starts the whole theory of inequalities; and in [[olympiad-algebra-1/telescoping-sums]] the difference of squares makes sums collapse. The general pattern behind $(a + b)^2$ and $(a + b)^3$ is the binomial expansion ([[sequences-and-proof/binomial-expansion]]), and the factorisations of $a^n - b^n$ return in [[olympiad-algebra-2/polynomials-and-roots]].

::: summary
- An **identity** is true for all values of its letters; one counterexample disproves it, but only algebra proves it ([[#def-identity]]).
- $(a \pm b)^2 = a^2 \pm 2ab + b^2$: any two of $a + b$, $ab$, $a^2 + b^2$ give the third ([[#thm-squares]]).
- $a^2 - b^2 = (a - b)(a + b)$ — look for it whenever two squares are subtracted ([[#thm-difference]]).
- $(a + b)^3 = a^3 + b^3 + 3ab(a + b)$; $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$ ([[#thm-cubes]]).
- Add and subtract a term to create a difference of squares, as in $a^4 + 4b^4$ ([[#thm-germain]]); group terms to make a common bracket.
- $(a + b)^2 \neq a^2 + b^2$: never square term by term.
:::

## Exercises

::: exercise A square near a thousand {level=1 check="998001"}
Calculate $999^2$ without a calculator.
::: solution
$999^2 = (1000 - 1)^2 = 1\,000\,000 - 2000 + 1 = 998\,001$.
:::
:::

::: exercise A difference of squares {level=1 check="7000"}
Calculate $85^2 - 15^2$.
::: solution
$85^2 - 15^2 = (85 - 15)(85 + 15) = 70 \cdot 100 = 7000$.
:::
:::

::: exercise Difference and product {level=2 check="29"}
The numbers $a$ and $b$ satisfy $a - b = 3$ and $ab = 10$. Find $a^2 + b^2$.
::: solution
**Idea:** use $(a - b)^2 = a^2 - 2ab + b^2$ backwards.

$a^2 + b^2 = (a - b)^2 + 2ab = 9 + 20 = 29$.
:::
:::

::: exercise Cubes of a reciprocal pair {level=2 check="52"}
A number $x$ satisfies $x + \dfrac{1}{x} = 4$. Find $x^3 + \dfrac{1}{x^3}$.
::: hint
Use $(a + b)^3 = a^3 + b^3 + 3ab(a + b)$ with $a = x$, $b = \frac1x$, so that $ab = 1$.
:::
::: solution
**Idea:** the product of $x$ and $\frac1x$ is $1$, so [[#eq-cube]] becomes very simple.

$$
\left(x + \frac1x\right)^3 = x^3 + \frac{1}{x^3} + 3\left(x + \frac1x\right), \quad\text{so}\quad 64 = x^3 + \frac{1}{x^3} + 12,
$$

and $x^3 + \dfrac{1}{x^3} = 52$.
:::
:::

::: exercise A prime factor {level=2 check="41"}
Find the largest prime factor of $3^8 - 1$.
::: hint
Use the difference of squares more than once.
:::
::: solution
**Idea:** split the difference of squares repeatedly, so we only factorise small numbers.

$3^8 - 1 = (3^4 - 1)(3^4 + 1) = 80 \cdot 82$. Now $80 = 2^4 \cdot 5$ and $82 = 2 \cdot 41$, so $3^8 - 1 = 2^5 \cdot 5 \cdot 41 = 6560$. The largest prime factor is $41$. Factorising $6560$ directly would also work, but splitting first means we only ever handle numbers below $100$. For larger powers, such as $3^{16} - 1$, the same idea keeps going: $3^{16} - 1 = (3^8 - 1)(3^8 + 1)$, and each step halves the exponent.
:::
:::

::: exercise Fourth powers {level=3 check="7/2"}
The numbers $a$ and $b$ satisfy $a + b = 1$ and $a^2 + b^2 = 2$. Find $a^4 + b^4$.
::: hint
First find $ab$. Then square $a^2 + b^2$.
:::
::: solution
**Idea:** climb from what we know to what we want, one identity at a time.

From $(a + b)^2 = a^2 + b^2 + 2ab$: $1 = 2 + 2ab$, so $ab = -\frac12$.

Now treat $a^2$ and $b^2$ as the two numbers: $(a^2 + b^2)^2 = a^4 + b^4 + 2a^2 b^2$, so

$$
a^4 + b^4 = 2^2 - 2\left(-\tfrac12\right)^2 = 4 - \tfrac12 = \tfrac72.
$$
:::
:::

::: exercise Never prime {level=3}
Prove that $n^4 + 64$ is not prime for any positive integer $n$.
::: hint
$64 = 4 \cdot 2^4$.
:::
::: solution
**Idea:** Sophie Germain's identity, then show that both factors are greater than $1$.

By [[#thm-germain]] with $a = n$ and $b = 2$:

$$
n^4 + 64 = n^4 + 4 \cdot 2^4 = (n^2 + 8 + 4n)(n^2 + 8 - 4n).
$$

The smaller factor is $n^2 - 4n + 8 = (n - 2)^2 + 4 \ge 4$, and the larger is $n^2 + 4n + 8 \ge 13$. So $n^4 + 64$ is a product of two whole numbers each greater than $1$, and is not prime. (For example, $n = 1$: $65 = 13 \cdot 5$; $n = 2$: $80 = 20 \cdot 4$.)
:::
:::

::: exercise Three cubes {level=3}
(a) Prove the identity $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$.

(b) Deduce that if $a + b + c = 0$, then $a^3 + b^3 + c^3 = 3abc$.

(c) Use (b) to factorise $(x - y)^3 + (y - z)^3 + (z - x)^3$.
::: hint
For (c), what is the sum of the three numbers $x - y$, $y - z$, $z - x$?
:::
::: solution
**Idea:** prove the identity by expanding; then a special case gives a surprisingly neat factorisation.

(a) Multiply $a + b + c$ by each term of the second bracket. The terms $a \cdot a^2$, $b \cdot b^2$, $c \cdot c^2$ give $a^3 + b^3 + c^3$. The terms $a \cdot b^2$ and $b \cdot (-ab)$ cancel, and in the same way every term of the form $a^2 b$ or $ab^2$ appears once with $+$ and once with $-$ (six such pairs). Finally $a(-bc) + b(-ca) + c(-ab) = -3abc$. So the product is $a^3 + b^3 + c^3 - 3abc$.

(b) If $a + b + c = 0$, the right side of (a) is $0$, so $a^3 + b^3 + c^3 - 3abc = 0$.

(c) Put $a = x - y$, $b = y - z$, $c = z - x$. Then $a + b + c = 0$, so by (b)

$$
(x - y)^3 + (y - z)^3 + (z - x)^3 = 3(x - y)(y - z)(z - x).
$$
:::
:::

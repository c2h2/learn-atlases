How much is $2^3 \times 2^4$? You could work out $8 \times 16 = 128$. But look at what the multiplication really says:

$$
2^3 \times 2^4 = (2 \times 2 \times 2) \times (2 \times 2 \times 2 \times 2) = 2^7.
$$

Three $2$s and four more $2$s make seven $2$s. You did not need to multiply anything — only to add the indices. Rules like this one, called the **index laws** (or laws of indices), make calculating with powers quick. They also lead somewhere surprising: they tell us what a power like $2^0$ or $2^{-3}$ must mean, even though "multiply $2$ by itself $-3$ times" makes no sense on its own.

The plan is always the same. First we find a law by counting factors in small cases, where every power is a whole number of factors. Then we prove it in general. Finally we ask what new kinds of power the law would allow, and choose their meaning so that the law keeps working. This way of extending an idea — keep the rules, widen the meaning — is one of the most powerful habits in mathematics; you met it already when negative numbers were multiplied in [[integers-and-powers/negative-number-arithmetic]].

Throughout this lesson $a$ and $b$ stand for any non-zero numbers, and $m$ and $n$ for whole numbers. Recall from [[integers-and-powers/powers-and-roots]] that $a^n$ means $n$ factors of $a$ multiplied together.

## Multiplying powers {#sec-multiplying}

::: theorem Multiplication law {#thm-multiply}
For positive whole numbers $m$ and $n$,

$$
a^m \times a^n = a^{m+n}.
$$ {#eq-multiply}

When multiplying powers of the **same base**, add the indices.
:::

::: proof
$a^m$ is $m$ factors of $a$ and $a^n$ is $n$ factors of $a$. Multiplying them puts all the factors in one row:

$$
a^m \times a^n = \underbrace{a \times \dots \times a}_{m} \times \underbrace{a \times \dots \times a}_{n} = \underbrace{a \times \dots \times a}_{m + n} = a^{m+n}.
$$
:::

The law works with letters as well as numbers, and numbers in front (coefficients) are multiplied in the ordinary way, because multiplication can be done in any order.

::: example Using the multiplication law {#ex-multiply}
Simplify (a) $5^4 \times 5^3$, (b) $10^2 \times 10^5 \times 10$, (c) $x^6 \times x^3$, (d) $3a^2 \times 4a^5$.
::: solution
(a) $5^4 \times 5^3 = 5^{4+3} = 5^7$.

(b) Remember $10 = 10^1$. So $10^2 \times 10^5 \times 10^1 = 10^{2+5+1} = 10^8$.

(c) $x^6 \times x^3 = x^9$.

(d) Rearrange: $3 \times 4 \times a^2 \times a^5 = 12a^7$.
:::
:::

::: warning Same base only
The index laws only combine powers of the **same** base. $2^3 \times 3^2$ is $8 \times 9 = 72$; it is not $6^5$ or anything like it. And never multiply the bases while adding the indices: $2^3 \times 2^4$ is $2^7$, not $4^7$.
:::

## Dividing powers {#sec-dividing}

::: theorem Division law {#thm-divide}
For whole numbers $m > n$,

$$
a^m \div a^n = a^{m-n}.
$$ {#eq-divide}

When dividing powers of the same base, subtract the indices.
:::

::: proof
Write the division as a fraction and cancel the $n$ factors of $a$ in the denominator against $n$ of the $m$ factors in the numerator:

$$
\frac{a^m}{a^n} = \frac{\overbrace{a \times \dots \times a}^{m}}{\underbrace{a \times \dots \times a}_{n}} = \underbrace{a \times \dots \times a}_{m - n} = a^{m-n}.
$$
:::

For example $\dfrac{3^7}{3^5} = \dfrac{3 \times 3 \times 3 \times 3 \times 3 \times 3 \times 3}{3 \times 3 \times 3 \times 3 \times 3} = 3^2 = 9$.

::: intuition Laws you can rebuild
You never need to memorise the index laws as bare rules. Whenever you are unsure, write out a small case in full. Is $a^6 \div a^2$ equal to $a^3$ (dividing the indices) or $a^4$ (subtracting them)? Write $\frac{a \times a \times a \times a \times a \times a}{a \times a}$, cancel two pairs, and four $a$s are left: $a^4$. Ten seconds of writing settles the question for good.
:::

::: example Dividing powers {#ex-divide}
Simplify (a) $6^9 \div 6^4$, (b) $\dfrac{10^7}{10^3}$, (c) $\dfrac{15p^8}{3p^2}$, (d) $\dfrac{a^5 \times a^4}{a^3 \times a^2}$.
::: solution
(a) $6^{9-4} = 6^5$.

(b) $10^{7-3} = 10^4 = 10\,000$. (Seven zeros divided by three zeros leaves four.)

(c) Divide the numbers, subtract the indices: $\dfrac{15}{3}\,p^{8-2} = 5p^6$.

(d) Numerator $a^{5+4} = a^9$, denominator $a^{3+2} = a^5$, so the answer is $a^{9-5} = a^4$.
:::
:::

## Powers of powers {#sec-power-of-power}

::: theorem Power law {#thm-power}
For positive whole numbers $m$ and $n$,

$$
(a^m)^n = a^{m \times n} \qquad\text{and}\qquad (a \times b)^n = a^n \times b^n.
$$ {#eq-power}
:::

::: proof
$(a^m)^n$ is $n$ copies of $a^m$ multiplied together. Each copy contains $m$ factors of $a$, so altogether there are $m \times n$ factors of $a$.

$(a \times b)^n$ is $n$ copies of $a \times b$. Rearranging the $2n$ factors, the $n$ factors of $a$ make $a^n$ and the $n$ factors of $b$ make $b^n$.
:::

The second half of the power law is a good tool for mental arithmetic. It says that a product can be raised to a power one factor at a time — or, read backwards, that powers with the **same index** can be combined by multiplying their bases.

::: example Same index, different bases {#ex-same-index}
Work out without a calculator (a) $25^3 \times 4^3$, (b) $2^{10} \times 5^{10}$, (c) $6^4$.
::: solution
(a) The indices are equal, so combine the bases: $25^3 \times 4^3 = (25 \times 4)^3 = 100^3 = 1\,000\,000$.

(b) $2^{10} \times 5^{10} = (2 \times 5)^{10} = 10^{10}$, which is ten thousand million.

(c) Split the base: $6^4 = (2 \times 3)^4 = 2^4 \times 3^4 = 16 \times 81 = 1296$.
:::
:::

::: example Mixing the laws {#ex-mixed}
Simplify (a) $(7^2)^4$, (b) $\dfrac{2^5 \times 2^6}{2^8}$, (c) $(2x^3)^4$, (d) $\dfrac{12y^9}{4y^3}$.
::: solution
(a) $(7^2)^4 = 7^{2 \times 4} = 7^8$.

(b) Numerator: $2^{5+6} = 2^{11}$. Then $2^{11} \div 2^8 = 2^3 = 8$.

(c) Everything inside the bracket is raised to the power $4$: $2^4 \times (x^3)^4 = 16x^{12}$.

(d) Divide the numbers and the powers separately: $\dfrac{12}{4} \times \dfrac{y^9}{y^3} = 3y^6$.
:::
:::

::: quiz
Which of these equals $(3a^2)^3$?
- [ ] $3a^6$
- [ ] $9a^5$
- [x] $27a^6$
- [ ] $27a^5$
::: solution
By [[#thm-power]], every factor inside the bracket is cubed: $3^3 = 27$ and $(a^2)^3 = a^6$. Forgetting to cube the $3$ gives $3a^6$; adding the indices instead of multiplying gives $a^5$.
:::
:::

::: warning Powers do not share out over addition
The law $(ab)^n = a^n b^n$ is about a **product** inside the bracket. There is no such law for a sum: $(a + b)^2$ is not $a^2 + b^2$. For example $(3 + 4)^2 = 7^2 = 49$, but $3^2 + 4^2 = 9 + 16 = 25$. Watch the brackets, too: $2x^3$ means $2 \times x^3$ (only $x$ is cubed), while $(2x)^3 = 8x^3$.
:::

## The zero index {#sec-zero}

What should $5^0$ mean? "Zero factors of $5$" is not much help. Instead we ask: what value would keep the division law working? The law says

$$
5^3 \div 5^3 = 5^{3-3} = 5^0.
$$

But any non-zero number divided by itself is $1$. So if the law is to work, $5^0$ must be $1$.

A pattern tells the same story. Each step down in the index divides by $2$:

| $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ | $2^{-1}$ | $2^{-2}$ | $2^{-3}$ |
|---|---|---|---|---|---|---|---|
| $16$ | $8$ | $4$ | $2$ | $1$ | $\tfrac12$ | $\tfrac14$ | $\tfrac18$ |

Halving $2$ gives $1$, so $2^0 = 1$ — and if we keep halving, the pattern carries on to negative indices.

::: definition Zero index {#def-zero}
For any number $a \neq 0$,

$$
a^0 = 1.
$$ {#eq-zero}
:::

So $7^0 = 1$, $1000^0 = 1$, $(-3)^0 = 1$ and $\left(\tfrac{2}{5}\right)^0 = 1$. The expression $0^0$ is left undefined here: the reasoning above needs division by $a$, which is impossible when $a = 0$.

::: warning $a^0$ is $1$, not $0$
It is tempting to think that "no factors of $a$" leaves nothing, so $a^0 = 0$. But a product with no factors is $1$, not $0$: think of $1$ as the starting value before any multiplying happens, just as $0$ is the starting value before any adding. Check with the pattern: $2^1 = 2$, and dividing by $2$ once more gives $1$, not $0$.
:::

## Negative indices {#sec-negative}

Now continue the table to the right. Each step divides by $2$ again, so $2^{-1} = \frac12$, $2^{-2} = \frac14 = \frac{1}{2^2}$ and $2^{-3} = \frac18 = \frac{1}{2^3}$. The same answer comes from the multiplication law: if it still holds, then $2^3 \times 2^{-3} = 2^0 = 1$, so $2^{-3}$ must be the number that multiplies $2^3$ to give $1$, which is $\frac{1}{2^3}$.

::: definition Negative index {#def-negative}
For any number $a \neq 0$ and positive whole number $n$,

$$
a^{-n} = \frac{1}{a^n}.
$$ {#eq-negative}

A negative index means "one over" the positive power: the **reciprocal**.
:::

::: widget plot
f: 2^x
x: -4, 4
y: -1, 17
points: -3,0.125; -2,0.25; -1,0.5; 0,1; 1,2; 2,4; 3,8; 4,16
caption: The points show $2^n$ for whole numbers $n$ from $-3$ to $4$, and the curve joins them up. Moving one step right doubles the height; one step left halves it. Left of $0$ the heights $\tfrac12, \tfrac14, \tfrac18$ get closer and closer to $0$ but are never negative — a negative index does not make a negative number.
:::

::: warning A negative index does not make the number negative
$2^{-3}$ is $\frac18$, not $-8$ and not $-6$. The minus sign in the index means "take the reciprocal", not "make it negative". All powers of a positive base are positive.
:::

Powers of ten with negative indices give the decimal place values, which is why they are so useful in science:

| $10^3$ | $10^2$ | $10^1$ | $10^0$ | $10^{-1}$ | $10^{-2}$ | $10^{-3}$ |
|---|---|---|---|---|---|---|
| $1000$ | $100$ | $10$ | $1$ | $0.1$ | $0.01$ | $0.001$ |

::: remark Negative bases and negative indices
The base may be negative too. Then the sign of the answer follows the usual rule for the positive power, and the negative index takes the reciprocal: $(-2)^{-3} = \dfrac{1}{(-2)^3} = \dfrac{1}{-8} = -\dfrac18$, while $(-2)^{-2} = \dfrac{1}{4}$. Here the answer is negative because the *base* is negative and the power is odd — not because the index is negative.
:::

With these definitions the index laws hold for **all** whole-number indices — positive, zero and negative — and the division law no longer needs $m > n$.

::: theorem Index laws for all integer indices {#thm-all}
For $a, b \neq 0$ and any integers $m$ and $n$:

$$
a^m \times a^n = a^{m+n}, \qquad a^m \div a^n = a^{m-n}, \qquad (a^m)^n = a^{mn}, \qquad (ab)^n = a^n b^n.
$$
:::

::: proof
We check one typical case of the multiplication law; the other cases are similar. Let $m$ and $n$ be positive whole numbers with $m > n$, and consider $a^m \times a^{-n}$. By [[#eq-negative]] and [[#thm-divide]],

$$
a^m \times a^{-n} = a^m \times \frac{1}{a^n} = \frac{a^m}{a^n} = a^{m-n} = a^{m + (-n)}.
$$

If $m = n$ the same steps give $\frac{a^n}{a^n} = 1 = a^0$, and if $m < n$ they give $\frac{a^m}{a^n} = \frac{1}{a^{n-m}} = a^{-(n-m)} = a^{m-n}$. In each case the law holds. (The definitions [[#eq-zero]] and [[#eq-negative]] were chosen exactly so that this would work.)
:::

::: example Zero and negative indices {#ex-negative}
Work out (a) $4^{-2}$, (b) $10^{-3}$, (c) $\left(\tfrac{2}{3}\right)^{-2}$, (d) $5^{-2} \times 5^6$, (e) $\dfrac{3^2}{3^5}$.
::: solution
(a) $4^{-2} = \dfrac{1}{4^2} = \dfrac{1}{16}$.

(b) $10^{-3} = \dfrac{1}{10^3} = \dfrac{1}{1000} = 0.001$.

(c) $\left(\tfrac{2}{3}\right)^{-2} = \dfrac{1}{\left(\frac{2}{3}\right)^2} = \dfrac{1}{\frac{4}{9}} = \dfrac{9}{4}$. A negative index turns a fraction upside down: $\left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^2$.

(d) $5^{-2} \times 5^6 = 5^{-2+6} = 5^4 = 625$.

(e) $\dfrac{3^2}{3^5} = 3^{2-5} = 3^{-3} = \dfrac{1}{27}$.
:::
:::

::: example Writing numbers as powers of a prime {#ex-same-base}
Write $8^4 \times 4^{-3}$ as a single power of $2$, and find its value.
::: solution
The bases are different, but both are powers of $2$: $8 = 2^3$ and $4 = 2^2$. Then

$$
8^4 \times 4^{-3} = (2^3)^4 \times (2^2)^{-3} = 2^{12} \times 2^{-6} = 2^{6} = 64.
$$
:::
:::

::: quiz
Which number is equal to $2^{-4}$?
- [ ] $-16$
- [ ] $-8$
- [x] $0.0625$
- [ ] $0.24$
::: solution
$2^{-4} = \dfrac{1}{2^4} = \dfrac{1}{16} = 0.0625$. A negative index gives a reciprocal, not a negative number.
:::
:::

::: widget plot
f: a^x
sliders: a=2:0.5:3:0.1
x: -3, 3
y: 0, 10
points: 0,1
caption: The curve is $y = a^x$. Move the slider: whatever the base $a$, the curve passes through the marked point $(0, 1)$, because $a^0 = 1$. For $a > 1$, the values to the left of $0$ are the reciprocals of those to the right: at $x = -2$ the height is $1/a^2$. Set $a = 1$: every power of $1$ is $1$. For $a < 1$ the curve falls instead of rising.
:::

## Equations with powers {#sec-equations}

Because each power of a base (other than $0$, $1$ and $-1$) is different, two powers of the same base can only be equal if their indices are equal: $2^m = 2^n$ means $m = n$. This lets us solve equations in which the unknown is an index. The trick is to write both sides as powers of the **same base**.

::: example Finding an unknown index {#ex-equation}
Solve (a) $2^{x+1} = 32$, (b) $4^x = 2^{10}$, (c) $3^x \times 3^2 = \dfrac{1}{3}$.
::: solution
(a) $32 = 2^5$, so $2^{x+1} = 2^5$. The indices must be equal: $x + 1 = 5$, so $x = 4$. Check: $2^5 = 32$. ✓

(b) $4 = 2^2$, so $4^x = (2^2)^x = 2^{2x}$. Then $2^{2x} = 2^{10}$ gives $2x = 10$ and $x = 5$. Check: $4^5 = 1024 = 2^{10}$. ✓

(c) The left side is $3^{x+2}$ and the right side is $3^{-1}$. So $x + 2 = -1$ and $x = -3$. Check: $3^{-3} \times 3^2 = 3^{-1} = \tfrac13$. ✓
:::
:::

::: quiz
Solve $5^{x} \div 5^{3} = 25$.
- [ ] $x = 2$
- [ ] $x = 6$
- [x] $x = 5$
- [ ] $x = \tfrac{25}{3}$
::: solution
The left side is $5^{x-3}$ and $25 = 5^2$. So $x - 3 = 2$ and $x = 5$. Check: $5^5 \div 5^3 = 5^2 = 25$. ✓
:::
:::

Equations like these are the first step towards exponential equations such as $2^x = 10$, where the answer is not a whole number; you will solve those with logarithms in [[exponentials-and-logarithms/exponential-equations]].

::: application Powers of two in computing
Computer memory is counted in powers of $2$, because each binary digit doubles the number of possible patterns: $8$ bits give $2^8 = 256$ patterns, and $2^{10} = 1024$ is close to a thousand. The index laws turn questions about memory into quick arithmetic: $2^{10} \times 2^{10} = 2^{20}$, a little over a million. A password of $10$ characters, each one of $64$ possible symbols, can be chosen in $64^{10} = (2^6)^{10} = 2^{60}$ ways — more than a million million million. Adding just one more character multiplies the number of possibilities by $64 = 2^6$, which is why longer passwords are so much harder to guess.
:::

::: history Exponents from Chuquet to Descartes
In $1484$ the French mathematician Nicolas Chuquet wrote *Triparty en la science des nombres*, where he wrote powers of the unknown with small numbers as exponents — including zero and negative exponents — and noticed that multiplying powers corresponds to adding exponents. In $1544$ Michael Stifel's *Arithmetica integra* set the powers of $2$ beside their exponents, extending the list to negative exponents, to show the same link. The notation $x^3$ with a raised index, used in this lesson, comes from René Descartes' *La Géométrie* of $1637$.
:::

## Where this leads {#sec-leads}

Powers of ten with positive and negative indices are the heart of [[integers-and-powers/standard-form]], the way to write very large and very small numbers. The index laws are used constantly in algebra, starting with [[expressions-and-equations/simplifying]]. Later, in [[exponentials-and-logarithms/rational-indices]], the same laws tell us what a *fractional* index means: since $(a^{1/2})^2 = a^1$, the power $a^{1/2}$ must be $\sqrt{a}$. And reversing powers leads to logarithms in [[exponentials-and-logarithms/logarithms]].

::: summary
- Multiplying powers of the same base: add the indices, $a^m \times a^n = a^{m+n}$.
- Dividing: subtract the indices, $a^m \div a^n = a^{m-n}$.
- Power of a power: multiply the indices, $(a^m)^n = a^{mn}$; and $(ab)^n = a^n b^n$.
- $a^0 = 1$ for every $a \neq 0$.
- $a^{-n} = \dfrac{1}{a^n}$: a negative index means a reciprocal, not a negative number.
- These meanings are not arbitrary: they are the only ones that keep the index laws true.
- The laws only combine powers of the same base; rewrite bases such as $4$ and $8$ as powers of $2$ first.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-single level=1}
Write each as a single power: (a) $7^4 \times 7^5$, (b) $3^{10} \div 3^4$, (c) $(5^2)^3$, (d) $x^8 \div x$.
::: solution
(a) $7^{4+5} = 7^9$.

(b) $3^{10-4} = 3^6$.

(c) $5^{2 \times 3} = 5^6$.

(d) $x = x^1$, so $x^{8-1} = x^7$.
:::
:::

::: exercise {#exr-zero-half level=1 check="3/2"}
Work out $2^0 + 2^{-1}$.
::: solution
$2^0 = 1$ and $2^{-1} = \frac12$. So $2^0 + 2^{-1} = 1 + \frac12 = \frac32 = 1.5$.
:::
:::

::: exercise {#exr-four level=1 check="1/16"}
Work out $4^{-2}$ as a fraction.
::: solution
$4^{-2} = \dfrac{1}{4^2} = \dfrac{1}{16}$.
:::
:::

::: exercise {#exr-fraction-power level=2 check="4"}
Work out $\dfrac{2^5 \times 2^3}{2^6}$.
::: solution
$2^5 \times 2^3 = 2^8$, and $2^8 \div 2^6 = 2^2 = 4$.
:::
:::

::: exercise {#exr-find-n level=2 check="-4"}
Find the integer $n$ such that $3^n = \dfrac{1}{81}$.
::: solution
$81 = 3^4$, so $\dfrac{1}{81} = \dfrac{1}{3^4} = 3^{-4}$. Hence $n = -4$.
:::
:::

::: exercise {#exr-algebra level=2}
Simplify (a) $2x^3 \times 5x^4$, (b) $(3y^5)^2$, (c) $\dfrac{20a^8}{5a^{3}}$, (d) $\dfrac{x^2 \times x^5}{x^9}$.
::: solution
(a) $2 \times 5 \times x^{3+4} = 10x^7$.

(b) $3^2 \times y^{10} = 9y^{10}$.

(c) $\dfrac{20}{5} \times a^{8-3} = 4a^5$.

(d) $\dfrac{x^7}{x^9} = x^{-2} = \dfrac{1}{x^2}$.
:::
:::

::: exercise {#exr-powers-of-two level=2 check="32"}
Write $\dfrac{4^5}{8^{-1} \times 16^{2}}$ as a power of $2$ and find its value.
::: solution
$4^5 = (2^2)^5 = 2^{10}$, $8^{-1} = (2^3)^{-1} = 2^{-3}$ and $16^2 = (2^4)^2 = 2^{8}$. The denominator is $2^{-3+8} = 2^5$. So the expression is $2^{10-5} = 2^5 = 32$.
:::
:::

::: exercise {#exr-compare level=3}
Which is larger, $2^{100}$ or $3^{60}$? Explain without a calculator.
::: hint
Write both as a power with index $20$.
:::
::: solution
By the power law, $2^{100} = (2^5)^{20} = 32^{20}$ and $3^{60} = (3^3)^{20} = 27^{20}$. Both are twenty factors multiplied together, and $32 > 27$, so $32^{20} > 27^{20}$. Hence $2^{100}$ is larger.
:::
:::

::: exercise {#exr-last-digit level=3 check="9"}
What is the last digit of $7^{2026}$?
::: hint
Look at the last digits of $7^1, 7^2, 7^3, 7^4, 7^5, \dots$ and use $7^{2026} = (7^4)^{506} \times 7^2$.
:::
::: solution
The last digits of $7^1, 7^2, 7^3, 7^4$ are $7, 9, 3, 1$ (from $7, 49, 343, 2401$). Since $7^4$ ends in $1$, every power of $7^4$ also ends in $1$ (multiplying numbers ending in $1$ gives a number ending in $1$).

Now $2026 = 4 \times 506 + 2$, so by the index laws $7^{2026} = (7^4)^{506} \times 7^2$. This is a number ending in $1$ times $49$, so it ends in $9$.
:::
:::

::: exercise {#exr-why-negative level=3}
Suppose we want the multiplication law $a^m \times a^n = a^{m+n}$ to hold for **all** integers. Explain why this forces $a^0 = 1$ and $a^{-n} = \dfrac{1}{a^n}$.
::: hint
Use the law with $n = 0$, and then with $m = n$ and the second index $-n$.
:::
::: solution
Take $n = 0$: the law says $a^m \times a^0 = a^{m+0} = a^m$. Dividing both sides by $a^m$ (which is not zero) gives $a^0 = 1$.

Now take the indices $n$ and $-n$: the law says $a^n \times a^{-n} = a^{n + (-n)} = a^0 = 1$. So $a^{-n}$ is the number that multiplies $a^n$ to give $1$, which is $\dfrac{1}{a^n}$.

So these are not extra rules to memorise: they are the only possible meanings if the multiplication law is to keep working.
:::
:::

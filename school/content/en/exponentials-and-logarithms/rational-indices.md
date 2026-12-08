What could $2^{1/2}$ possibly mean? The power $2^3$ means "three $2$s multiplied together", but nobody can multiply half a $2$ by itself. And what about $2^{-3}$, or $2^0$? The answer is one of the neatest ideas in school algebra: we *choose* the meaning of these new powers so that the laws of indices keep working. Once we do, every root and every reciprocal can be written as a power, and a single set of rules covers expressions such as $\sqrt[3]{x^2}$, $\dfrac{1}{x^4}$ and $\dfrac{x\sqrt{x}}{x^3}$.

This chapter extends the laws of indices from [[integers-and-powers/index-laws]] to every rational index. It is the starting point of the whole course: exponential functions, logarithms and the number $e$ are all built on it, and so is much of the calculus that follows.

## The laws of indices {#sec-laws}

In a power $a^n$ the number $a$ is the **base** and $n$ is the **index** (or **exponent**, or **power**). For a positive whole number $n$,

$$
a^n = \underbrace{a \times a \times \cdots \times a}_{n \text{ factors}}.
$$

Three laws follow by counting factors.

::: theorem Laws of indices for positive whole indices {#thm-laws}
For any number $a$ and $b$, and positive whole numbers $m$ and $n$,

$$
a^m \times a^n = a^{m+n}, \qquad (a^m)^n = a^{mn}, \qquad (ab)^n = a^n b^n,
$$ {#eq-laws}

and, if $a \ne 0$ and $m > n$, $\quad a^m \div a^n = a^{m-n}$.
:::

::: proof
$a^m \times a^n$ is $m$ factors of $a$ followed by $n$ more, so $m + n$ factors in all: $a^{m+n}$.

$(a^m)^n$ is $n$ blocks, each of $m$ factors of $a$, so $mn$ factors: $a^{mn}$.

$(ab)^n$ is $n$ copies of $ab$. Multiplication can be done in any order, so we can collect the $n$ factors $a$ and the $n$ factors $b$: $a^n b^n$.

In $a^m \div a^n$, write the quotient as a fraction with $m$ factors $a$ on top and $n$ below. Cancelling $n$ pairs leaves $m - n$ factors on top: $a^{m-n}$.
:::

So far the index has to be a positive whole number, because it counts factors. In the rest of the chapter we ask: what must $a^0$, $a^{-n}$ and $a^{1/n}$ be if these laws are to stay true?

## Zero and negative indices {#sec-negative}

Look at the powers of $2$ and divide by $2$ at each step to the right:

| $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ | $2^{-1}$ | $2^{-2}$ | $2^{-3}$ |
|---|---|---|---|---|---|---|---|
| $16$ | $8$ | $4$ | $2$ | ? | ? | ? | ? |

Each time the index goes down by $1$, the value is halved. Continuing the pattern gives $2^0 = 1$, $2^{-1} = \tfrac{1}{2}$, $2^{-2} = \tfrac{1}{4}$, $2^{-3} = \tfrac{1}{8}$. The laws give the same answer: if $a^m \div a^n = a^{m-n}$ is to hold when $m = n$, then $a^0 = a^n \div a^n = 1$; and if $a^0 \div a^n = a^{0-n}$, then $a^{-n} = \dfrac{1}{a^n}$.

::: definition Zero and negative indices {#def-negative}
For any number $a \ne 0$ and any positive whole number $n$,

$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}.
$$ {#eq-negative}
:::

So a negative index means "one over": $5^{-2} = \dfrac{1}{25}$, $x^{-1} = \dfrac{1}{x}$, and $\left(\dfrac{2}{3}\right)^{-1} = \dfrac{3}{2}$. A fraction to a negative power turns upside down:

$$
\left(\frac{a}{b}\right)^{-n} = \frac{1}{(a/b)^n} = \frac{b^n}{a^n} = \left(\frac{b}{a}\right)^{n}.
$$

::: warning A negative index does not make the number negative
$2^{-3}$ is $\dfrac{1}{8}$, not $-8$ and not $-6$. The minus sign in the index means "take the reciprocal", and the result is positive whenever the base is positive. Similarly $a^0 = 1$, not $0$: for example $7^0 = 1$ and $(-3)^0 = 1$. ($0^0$ is left undefined in this course.)
:::

::: quiz
What is $4^{-2}$?
- [ ] $-16$
- [ ] $-8$
- [x] $\tfrac{1}{16}$
- [ ] $\tfrac{1}{8}$
::: solution
$4^{-2} = \dfrac{1}{4^2} = \dfrac{1}{16}$. The negative index means reciprocal; it does not make the answer negative, and the index is not multiplied by the base.
:::
:::

The definition is not just a convenient guess: with it, the laws of [[#thm-laws]] hold for **all** whole-number indices, positive, negative or zero. For example, with $m = 5$ and $n = -2$ the product law says $a^5 \times a^{-2} = a^3$, and indeed $a^5 \times \dfrac{1}{a^2} = a^3$ by cancelling. Checking every case of every law is routine (split into cases by the signs of $m$ and $n$), and we shall use the laws freely from now on.

Negative powers of $10$ are familiar from standard form, which you met in [[integers-and-powers/standard-form]]: $10^{-1} = 0.1$, $10^{-3} = 0.001$, and a wavelength of $5 \times 10^{-7}$ metres is $0.0000005$ m. The laws of indices make calculations with such numbers quick: $(3 \times 10^{-4}) \times (2 \times 10^{7}) = 6 \times 10^{3}$, because $10^{-4} \times 10^{7} = 10^{-4+7}$.

::: example Simplifying with negative indices {#ex-negative}
Simplify (a) $\dfrac{6x^{-2}y^3}{2x^{3}y^{-1}}$ and (b) $\dfrac{3^{n+2} - 3^{n}}{8 \times 3^{n}}$, where $n$ is any whole number.
::: solution
(a) Deal with the numbers and with each letter separately:

$$
\frac{6}{2} \times x^{-2-3} \times y^{3-(-1)} = 3x^{-5}y^{4} = \frac{3y^4}{x^5}.
$$

(b) The two terms on top share the factor $3^n$, because $3^{n+2} = 3^n \times 3^2 = 9 \times 3^n$. So

$$
\frac{3^{n+2} - 3^{n}}{8 \times 3^{n}} = \frac{3^n(9 - 1)}{8 \times 3^n} = \frac{8 \times 3^n}{8 \times 3^n} = 1.
$$

The answer does not depend on $n$ at all. Try $n = 1$ as a check: $\dfrac{27 - 3}{24} = 1$. ✓
:::
:::

## Fractional indices {#sec-fractional}

Now suppose $a > 0$ and we want a meaning for $a^{1/2}$. If the law $(a^m)^n = a^{mn}$ is to hold, then

$$
\left(a^{1/2}\right)^2 = a^{\frac{1}{2} \times 2} = a^1 = a.
$$

So $a^{1/2}$ must be a number whose square is $a$: a square root of $a$. In the same way $\left(a^{1/3}\right)^3 = a$, so $a^{1/3}$ must be the cube root. We choose the positive root, so that powers of positive numbers are always positive.

::: definition Unit fraction indices {#def-root}
For $a > 0$ and a positive whole number $n$, $a^{1/n}$ is the positive number whose $n$th power is $a$:

$$
a^{1/n} = \sqrt[n]{a}.
$$ {#eq-root}

In particular $a^{1/2} = \sqrt{a}$ and $a^{1/3} = \sqrt[3]{a}$.
:::

So $9^{1/2} = 3$, $8^{1/3} = 2$, $81^{1/4} = 3$ and $32^{1/5} = 2$. Now combine a root with a power. If the law $(a^m)^n = a^{mn}$ is to hold for fractions, then $a^{m/n} = \left(a^{1/n}\right)^m$ and also $a^{m/n} = \left(a^m\right)^{1/n}$.

::: theorem General fractional indices {#thm-mn}
For $a > 0$, a whole number $m$ and a positive whole number $n$, define $a^{m/n} = \left(\sqrt[n]{a}\right)^m$. Then

$$
a^{m/n} = \left(\sqrt[n]{a}\right)^m = \sqrt[n]{a^m}.
$$ {#eq-mn}
:::

::: proof
Let $r = \sqrt[n]{a}$, so $r > 0$ and $r^n = a$. Then $r^m > 0$ and, using the law $(a^m)^n = a^{mn}$ for whole indices (which also holds for negative whole indices, by [[#def-negative]]),

$$
\left(r^m\right)^n = r^{mn} = \left(r^n\right)^m = a^m.
$$

So $r^m$ is a positive number whose $n$th power is $a^m$. That number is unique (two different positive numbers have different $n$th powers), and by definition it is $\sqrt[n]{a^m}$. Hence $\left(\sqrt[n]{a}\right)^m = r^m = \sqrt[n]{a^m}$.
:::

Both forms give the same value, but the first is usually easier by hand: take the root first, while the number is small, then the power. For $8^{2/3}$:

$$
8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4, \qquad \text{rather than} \qquad 8^{2/3} = \sqrt[3]{8^2} = \sqrt[3]{64} = 4.
$$

::: remark The definition does not depend on how the fraction is written
$\tfrac{2}{3} = \tfrac{4}{6}$, so we had better have $a^{2/3} = a^{4/6}$. It is true: in general $a^{km/kn} = a^{m/n}$ for any positive whole $k$ (you prove this in the exercises). Rational indices are therefore well defined, and with them all the laws of [[#thm-laws]] continue to hold for every rational index $m$, $n$ when the bases are positive. In [[exponentials-and-logarithms/exponential-growth]] we use this to give $a^x$ a meaning for every real $x$.
:::

::: example Evaluating fractional and negative powers {#ex-evaluate}
Evaluate without a calculator: (a) $16^{3/4}$, (b) $27^{-2/3}$, (c) $\left(\dfrac{8}{27}\right)^{-2/3}$.
::: solution
(a) Root first: $16^{1/4} = 2$, because $2^4 = 16$. Then $16^{3/4} = 2^3 = 8$.

(b) Deal with the three parts of the index one at a time: the minus sign means reciprocal, the $3$ on the bottom means cube root, the $2$ on top means square.

$$
27^{-2/3} = \frac{1}{27^{2/3}} = \frac{1}{\left(\sqrt[3]{27}\right)^2} = \frac{1}{3^2} = \frac{1}{9}.
$$

(c) Turn the fraction upside down to remove the minus sign, then take the cube root of top and bottom:

$$
\left(\frac{8}{27}\right)^{-2/3} = \left(\frac{27}{8}\right)^{2/3} = \left(\frac{3}{2}\right)^2 = \frac{9}{4}.
$$
:::
:::

::: intuition Reading an index like a set of instructions
An index such as $-\tfrac{3}{2}$ is three instructions in one: the **denominator** $2$ says "take the square root", the **numerator** $3$ says "cube it", and the **minus sign** says "take the reciprocal". The three can be done in any order, so choose the order that keeps the numbers small: $0.25^{-3/2} = 4^{3/2} = 2^3 = 8$.
:::

::: widget plot
f: x^(p)
x: 0, 4
y: 0, 6
sliders: p=0.5:-2:3:0.25
points: 1,1
caption: The graph of $y = x^p$ for $x > 0$. Try $p = \tfrac{1}{2}$ (the square-root curve), $p = 1$ (a straight line), $p = 2$ and $p = 3$, then negative values such as $p = -1$ (the reciprocal curve). Every curve passes through $(1, 1)$, because $1^p = 1$ for every $p$.
:::

::: intuition Filling the gaps between whole powers
The whole powers of $2$ are $1, 2, 4, 8, \ldots$, each twice the one before. Where should $2^{1/2}$ sit between $2^0 = 1$ and $2^1 = 2$? Going from index $0$ to index $1$ multiplies by $2$; going half way should multiply by some factor $r$, and going the other half way by the same $r$ again. So $r \times r = 2$ and $r = \sqrt{2} \approx 1.414$. In the same way the thirds $2^{1/3}, 2^{2/3}$ split the step from $1$ to $2$ into three equal *multiplying* steps of $\sqrt[3]{2} \approx 1.260$: the values are $1$, $1.260$, $1.587$, $2$. Fractional indices are evenly spaced on a multiplicative scale, not an additive one — note that $2^{1/2}$ is not $1.5$, the half-way point by addition. This is exactly the behaviour of exponential growth in the next chapter, and the musical scale works the same way: each of the $12$ semitones in an octave multiplies the frequency by $2^{1/12} \approx 1.0595$, so that twelve of them double it.
:::

::: widget plot
f: 2^x
x: -3, 3
y: 0, 8
points: -2,0.25; -1,0.5; 0,1; 0.5,1.41421; 1,2; 1.5,2.82843; 2,4
caption: The marked points are $2^{-2} = \tfrac{1}{4}$, $2^{-1} = \tfrac{1}{2}$, $2^0 = 1$, $2^{1/2} = \sqrt{2}$, $2^1 = 2$, $2^{3/2} = 2\sqrt{2}$ and $2^2 = 4$. They all lie on one smooth curve: the definitions of negative and fractional indices fill in the gaps between the whole powers without any jumps. Look at how each step of $\tfrac{1}{2}$ to the right multiplies the height by the same factor $\sqrt{2}$.
:::

::: quiz
Which of these are equal to $\dfrac{1}{\sqrt{x}}$ for $x > 0$?
- [x] $x^{-1/2}$
- [ ] $x^{-2}$
- [x] $\left(x^{1/4}\right)^{-2}$
- [ ] $-x^{1/2}$
::: solution
$\dfrac{1}{\sqrt{x}} = \dfrac{1}{x^{1/2}} = x^{-1/2}$, and $\left(x^{1/4}\right)^{-2} = x^{\frac{1}{4} \times (-2)} = x^{-1/2}$ too. $x^{-2} = \dfrac{1}{x^2}$ is a different number (try $x = 4$: $\tfrac{1}{16}$ instead of $\tfrac{1}{2}$), and $-x^{1/2}$ is negative.
:::
:::

## Simplifying with the laws {#sec-simplify}

Writing roots and reciprocals as powers turns awkward expressions into a single power of $x$. This form, $ax^n$, is exactly what is needed in [[differentiation/power-rule]] and [[integration/antiderivatives]], so it is worth practising until it is automatic.

::: example Writing expressions as a single power {#ex-single-power}
Write each expression in the form $kx^n$: (a) $\dfrac{x\sqrt{x}}{x^3}$, (b) $\dfrac{4}{\sqrt[3]{x^2}}$, (c) $\left(9x^4\right)^{3/2}$.
::: solution
(a) $\sqrt{x} = x^{1/2}$, so the top is $x^1 \times x^{1/2} = x^{3/2}$. Dividing by $x^3$ subtracts indices:

$$
\frac{x^{3/2}}{x^3} = x^{\frac{3}{2} - 3} = x^{-3/2}.
$$

(b) $\sqrt[3]{x^2} = x^{2/3}$, and dividing by a power is multiplying by the negative power:

$$
\frac{4}{x^{2/3}} = 4x^{-2/3}.
$$

(c) Use $(ab)^n = a^n b^n$, then evaluate each part:

$$
\left(9x^4\right)^{3/2} = 9^{3/2} \times \left(x^4\right)^{3/2} = \left(\sqrt{9}\right)^3 \times x^{6} = 27x^6.
$$
:::
:::

::: example Splitting a fraction into powers {#ex-split}
Write $\dfrac{3x^2 - 2\sqrt{x} + 5}{x}$ as a sum of terms of the form $kx^n$.
::: solution
Divide each term of the numerator by $x$ separately:

$$
\frac{3x^2}{x} - \frac{2x^{1/2}}{x} + \frac{5}{x} = 3x - 2x^{-1/2} + 5x^{-1}.
$$
:::
:::

Fractional indices also give a second view of the surd rules from [[quadratics/surds]]. The product rule $\sqrt{ab} = \sqrt{a}\sqrt{b}$ is the index law $(ab)^{1/2} = a^{1/2}b^{1/2}$, and $\sqrt{a}\sqrt{a} = a$ is $a^{1/2} \times a^{1/2} = a^{1/2 + 1/2} = a^1$. The same laws handle roots of different orders, which the surd rules alone cannot: for example

$$
\sqrt{2} \times \sqrt[3]{2} = 2^{1/2} \times 2^{1/3} = 2^{5/6} = \sqrt[6]{32}, \qquad \frac{\sqrt[3]{x}}{\sqrt{x}} = x^{\frac{1}{3} - \frac{1}{2}} = x^{-1/6}.
$$

::: warning The laws need the same base, or the same index
$2^3 \times 2^4 = 2^7$, because the bases match. But $2^3 \times 3^4$ cannot be combined into one power, and neither can $3 \times 2^x$: it is **not** $6^x$. Also, the laws are about products, not sums: $x^{1/2} + x^{1/2} = 2x^{1/2}$, not $x$, and $(a + b)^2 \ne a^2 + b^2$. Before applying a law, check that you really have a product or quotient of powers with a common base (or a common index, for $(ab)^n = a^n b^n$).
:::

::: warning Negative bases
Fractional powers are only defined here for positive bases. A calculator may give $(-8)^{1/3} = -2$ (the real cube root), but $(-4)^{1/2}$ has no real value, and expressions such as $(-8)^{2/6}$ cause trouble: the laws would give $\left((-8)^2\right)^{1/6} = 64^{1/6} = 2$, while $(-8)^{1/3} = -2$. That is why the definitions above insist on $a > 0$.
:::

## Equations with powers {#sec-equations}

Two kinds of equation can now be solved exactly.

**Unknown in the base.** To solve $x^{m/n} = c$ for $x > 0$, raise both sides to the reciprocal power $\tfrac{n}{m}$, since $\left(x^{m/n}\right)^{n/m} = x^1 = x$.

**Unknown in the index.** If both sides can be written as powers of the same base, the indices must be equal. This uses the following fact.

::: theorem Equal powers have equal indices {#thm-equal-index}
Let $a > 0$ with $a \ne 1$. If $a^p = a^q$ for rational numbers $p$ and $q$, then $p = q$.
:::

::: proof
Suppose $p \ne q$; say $p > q$, and write $d = p - q > 0$. Dividing $a^p = a^q$ by $a^q$ (which is positive) gives $a^{d} = 1$. Write $d = \tfrac{m}{n}$ with positive whole numbers $m$ and $n$. Raising both sides to the power $n$ gives $a^m = 1$.

If $a > 1$, then $a^m$ is a product of $m$ numbers bigger than $1$, so $a^m > 1$. If $0 < a < 1$, then $a^m < 1$. Either way $a^m \ne 1$, a contradiction. So $p = q$.
:::

The base must not be $1$: $1^p = 1^q$ for every $p$ and $q$.

::: example Unknown in the base {#ex-base}
Solve (a) $x^{3/2} = 27$ and (b) $2x^{-2/3} = 8$, for $x > 0$.
::: solution
(a) Raise both sides to the power $\tfrac{2}{3}$:

$$
x = 27^{2/3} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9.
$$

Check: $9^{3/2} = \left(\sqrt{9}\right)^3 = 27$. ✓

(b) Divide by $2$: $x^{-2/3} = 4$. Raise both sides to the power $-\tfrac{3}{2}$:

$$
x = 4^{-3/2} = \frac{1}{\left(\sqrt{4}\right)^3} = \frac{1}{8}.
$$

Check: $\left(\tfrac{1}{8}\right)^{-2/3} = 8^{2/3} = 4$, and $2 \times 4 = 8$. ✓
:::
:::

::: example Unknown in the index {#ex-index}
Solve (a) $4^{x} = 8^{x-1}$ and (b) $9^{x} = \dfrac{1}{\sqrt{3}}$.
::: solution
(a) Both $4$ and $8$ are powers of $2$: $4 = 2^2$ and $8 = 2^3$. So

$$
\left(2^2\right)^x = \left(2^3\right)^{x-1} \quad\Longrightarrow\quad 2^{2x} = 2^{3x - 3}.
$$

By [[#thm-equal-index]] the indices are equal: $2x = 3x - 3$, so $x = 3$. Check: $4^3 = 64$ and $8^2 = 64$. ✓

(b) Write everything as a power of $3$: $9^x = 3^{2x}$ and $\dfrac{1}{\sqrt{3}} = 3^{-1/2}$. So $2x = -\tfrac{1}{2}$, giving $x = -\tfrac{1}{4}$.
:::
:::

::: example An exam-style simultaneous problem {#ex-simultaneous}
Find $x$ and $y$ such that $2^x \times 4^y = 32$ and $\dfrac{3^x}{9^y} = \dfrac{1}{27}$.
::: solution
First equation: $2^x \times 2^{2y} = 2^5$, so $x + 2y = 5$.

Second equation: $3^x \div 3^{2y} = 3^{-3}$, so $x - 2y = -3$.

Adding the two linear equations gives $2x = 2$, so $x = 1$, and then $2y = 4$, so $y = 2$. Check: $2^1 \times 4^2 = 32$ ✓ and $3^1 \div 9^2 = \tfrac{3}{81} = \tfrac{1}{27}$ ✓.
:::
:::

Two habits make these equations safer. First, always substitute your answer back into the original equation: with fractional and negative indices it is easy to raise to the wrong power, and the check takes seconds. Second, notice the restriction $x > 0$ when the unknown is in the base. If an equation such as $x^{2/3} = 4$ is read with real cube roots, then $x = -8$ also works, since $\sqrt[3]{-8} = -2$ and $(-2)^2 = 4$; exam questions avoid this by stating that $x$ is positive, or by asking for all real solutions, in which case both $8$ and $-8$ are needed. When the unknown is in the index, the base is a fixed positive number and no such problem arises.

What if the two sides are not powers of a common base, as in $2^x = 5$? Then no rational number works exactly, and we need a new tool: the logarithm, in [[exponentials-and-logarithms/logarithms]].

::: application Scaling laws
Many laws of nature are powers with fractional indices. Kepler's third law says that the time a planet takes to orbit the Sun is proportional to $r^{3/2}$, where $r$ is its average distance from the Sun. A planet four times as far from the Sun as another therefore takes $4^{3/2} = 8$ times as long to go round. In biology, the resting energy use of an animal is often modelled as proportional to $M^{3/4}$, where $M$ is its mass: an animal $16$ times heavier uses only about $16^{3/4} = 8$ times as much energy.
:::

::: history
The idea of extending powers below $1$ is old. In 1544 the German mathematician Michael Stifel set the powers of $2$ in a row with their exponents beneath them, including negative exponents, and noticed that multiplying two powers corresponds to adding their exponents. Writing indices as small raised numbers, as in $x^3$, became standard after René Descartes's *La Géométrie* (1637). John Wallis, in his *Arithmetica infinitorum* (1656), treated $\dfrac{1}{x}$ as a power with index $-1$ and $\sqrt{x}$ as a power with index $\tfrac{1}{2}$, and Isaac Newton used negative and fractional indices freely in his work on series. Their choice — define the new powers so that the old laws still hold — is the one used in this chapter.
:::

## Where this leads {#sec-next}

Fractional and negative indices are everywhere in what follows. In [[exponentials-and-logarithms/exponential-growth]] the index becomes the variable, giving the exponential functions $y = a^x$. Logarithms in [[exponentials-and-logarithms/logarithms]] answer the question "which index?", and their laws in [[exponentials-and-logarithms/laws-of-logarithms]] are the laws of indices in disguise. In calculus, writing $\sqrt{x}$ as $x^{1/2}$ and $\dfrac{1}{x^2}$ as $x^{-2}$ is the first step of almost every differentiation in [[differentiation/power-rule]], and the general binomial expansion in [[sequences-and-proof/binomial-expansion]] needs them too.

::: summary
- For whole $m, n$: $a^m a^n = a^{m+n}$, $a^m \div a^n = a^{m-n}$, $(a^m)^n = a^{mn}$, $(ab)^n = a^n b^n$.
- $a^0 = 1$ and $a^{-n} = \dfrac{1}{a^n}$; a negative index means reciprocal, not a negative number.
- $a^{1/n} = \sqrt[n]{a}$ and $a^{m/n} = \left(\sqrt[n]{a}\right)^m = \sqrt[n]{a^m}$, for $a > 0$; take the root first to keep numbers small.
- With these definitions the laws of indices hold for all rational indices (positive bases).
- Write roots and reciprocals as powers to simplify: $\dfrac{x\sqrt{x}}{x^3} = x^{-3/2}$.
- Solve $x^{m/n} = c$ by raising to the power $\tfrac{n}{m}$; solve equations like $4^x = 8^{x-1}$ by writing both sides as powers of one base and equating indices.
:::

## Exercises

::: exercise Root, then power {level=1 check="8"}
Evaluate $32^{3/5}$ without a calculator.
::: solution
$32^{1/5} = 2$ because $2^5 = 32$. So $32^{3/5} = 2^3 = 8$.
:::
:::

::: exercise A negative fractional index {level=1 check="1/5"}
Evaluate $125^{-1/3}$.
::: solution
$125^{-1/3} = \dfrac{1}{125^{1/3}} = \dfrac{1}{5}$, since $5^3 = 125$.
:::
:::

::: exercise A fraction to a negative power {level=1 check="27/8"}
Evaluate $\left(\dfrac{4}{9}\right)^{-3/2}$, giving your answer as a fraction.
::: solution
Turn the fraction over: $\left(\dfrac{9}{4}\right)^{3/2} = \left(\sqrt{\dfrac{9}{4}}\right)^3 = \left(\dfrac{3}{2}\right)^3 = \dfrac{27}{8}$.
:::
:::

::: exercise One power of x {level=2 check="-1/2"}
Write $\dfrac{\left(\sqrt{x}\right)^3}{x^2}$ in the form $x^n$ and state the value of $n$.
::: solution
$\left(\sqrt{x}\right)^3 = \left(x^{1/2}\right)^3 = x^{3/2}$, and $\dfrac{x^{3/2}}{x^2} = x^{\frac{3}{2} - 2} = x^{-1/2}$. So $n = -\tfrac{1}{2}$.
:::
:::

::: exercise Unknown in the base {level=2 check="1/4"}
Solve $3x^{-3/2} = 24$ for $x > 0$.
::: solution
Divide by $3$: $x^{-3/2} = 8$. Raise both sides to the power $-\tfrac{2}{3}$:

$$
x = 8^{-2/3} = \frac{1}{\left(\sqrt[3]{8}\right)^2} = \frac{1}{4}.
$$

Check: $\left(\tfrac{1}{4}\right)^{-3/2} = 4^{3/2} = 8$, and $3 \times 8 = 24$. ✓
:::
:::

::: exercise Unknown in the index {level=2 check="-3"}
Solve $9^{x} = 27^{x+1}$.
::: solution
Write both sides as powers of $3$: $3^{2x} = 3^{3(x+1)} = 3^{3x+3}$. Equating indices, $2x = 3x + 3$, so $x = -3$. Check: $9^{-3} = \tfrac{1}{729}$ and $27^{-2} = \tfrac{1}{729}$. ✓
:::
:::

::: exercise Terms for calculus {level=2 check="-3/2"}
Write $\dfrac{(2 + \sqrt{x})^2}{x}$ in the form $4x^{p} + 4x^{q} + 1$, where $p$ and $q$ are constants, and find $p + q$.
::: solution
Expand: $(2 + \sqrt{x})^2 = 4 + 4\sqrt{x} + x$. Divide each term by $x$:

$$
\frac{4}{x} + \frac{4x^{1/2}}{x} + \frac{x}{x} = 4x^{-1} + 4x^{-1/2} + 1.
$$

So $p = -1$ and $q = -\tfrac{1}{2}$ (or the other way round), and $p + q = -\tfrac{3}{2}$.
:::
:::

::: exercise A variable index {level=2 check="2"}
Show that $\dfrac{2^{n+3} + 2^{n+1}}{5 \times 2^{n}}$ has the same value for every whole number $n$, and find that value.
::: solution
$2^{n+3} = 8 \times 2^n$ and $2^{n+1} = 2 \times 2^n$, so the numerator is $(8 + 2) \times 2^n = 10 \times 2^n$. Dividing by $5 \times 2^n$ gives $2$, whatever $n$ is. Check with $n = 0$: $\dfrac{8 + 2}{5} = 2$. ✓
:::
:::

::: exercise Which is bigger? {level=3}
Without a calculator, decide which is larger: $2^{1/2}$ or $3^{1/3}$.
::: hint
Raise both to the same whole-number power so that the fractions disappear.
:::
::: solution
Both numbers are positive, and for positive numbers $u < v$ exactly when $u^6 < v^6$. Now

$$
\left(2^{1/2}\right)^6 = 2^3 = 8, \qquad \left(3^{1/3}\right)^6 = 3^2 = 9.
$$

Since $8 < 9$, we get $2^{1/2} < 3^{1/3}$. (Indeed $\sqrt{2} \approx 1.414$ and $\sqrt[3]{3} \approx 1.442$.)
:::
:::

::: exercise Well defined {level=3}
Let $a > 0$ and let $m$, $n$, $k$ be whole numbers with $n, k > 0$. Prove that $a^{km/kn} = a^{m/n}$, so that the value of a fractional power does not depend on how the fraction is written.
::: hint
Let $r = a^{1/n}$ and show that $r$ is also equal to $\left(a^{1/kn}\right)^k$.
:::
::: solution
Let $s = a^{1/kn}$, the positive number with $s^{kn} = a$. Then $\left(s^k\right)^n = s^{kn} = a$ and $s^k > 0$, so $s^k$ is the positive $n$th root of $a$: $s^k = a^{1/n}$. Now, by the definition in [[#thm-mn]] and the law $(s^k)^m = s^{km}$ for whole indices,

$$
a^{km/kn} = s^{km} = \left(s^k\right)^m = \left(a^{1/n}\right)^m = a^{m/n}.
$$
:::
:::

::: exercise Two equations, two unknowns {level=3 check="9"}
Find $x$ and $y$ such that $8^x = 4^{y+1}$ and $\dfrac{25^x}{5^{y}} = 125$. Give the value of $x + y$.
::: hint
Write the first equation in powers of $2$ and the second in powers of $5$, then solve the two linear equations.
:::
::: solution
First: $2^{3x} = 2^{2y+2}$, so $3x = 2y + 2$.

Second: $5^{2x} \div 5^{y} = 5^3$, so $2x - y = 3$, that is $y = 2x - 3$.

Substitute: $3x = 2(2x - 3) + 2 = 4x - 4$, so $x = 4$ and $y = 5$. Check: $8^4 = 4096 = 4^6$ ✓ and $25^4 \div 5^5 = 5^8 \div 5^5 = 5^3 = 125$ ✓. Hence $x + y = 9$.
:::
:::

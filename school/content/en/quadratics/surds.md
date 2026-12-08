A square tile has sides of $1$ metre. How long is its diagonal? Pythagoras' theorem gives $d^2 = 1^2 + 1^2 = 2$, so $d = \sqrt{2}$ metres. A calculator says $1.414213562\ldots$, and however many digits it shows, the decimal never ends and never repeats. Any decimal you write down is only an approximation, but the symbol $\sqrt{2}$ is exact: its square is exactly $2$.

Answers like this appear all the time in the rest of this course. The solutions of $x^2 = 7$, the roots given by the quadratic formula, the exact values of $\sin 60^\circ$ and $\cos 45^\circ$ — all of them involve square roots that are not whole numbers. In this chapter we learn to handle them exactly: to write them in their simplest form, to add, multiply and divide them, and to clear them out of the bottom of a fraction.

## What is a surd? {#sec-surd}

Recall that for a number $a \ge 0$ the symbol $\sqrt{a}$ means the **non-negative** number whose square is $a$. So $\sqrt{9} = 3$, not $-3$, even though $(-3)^2 = 9$ too. When we want both square roots we write $\pm\sqrt{9} = \pm 3$.

::: definition Surd {#def-surd}
A **surd** is a root of a positive whole number (or fraction) that is irrational — that is, it cannot be written as a fraction $\dfrac{p}{q}$ of whole numbers. In this chapter "surd" will mean a square root such as $\sqrt{2}$, $\sqrt{5}$ or $3\sqrt{7}$; cube roots such as $\sqrt[3]{2}$ are surds too.
:::

So $\sqrt{2}$, $\sqrt{3}$ and $\sqrt{10}$ are surds, but $\sqrt{16} = 4$ and $\sqrt{\tfrac{9}{4}} = \tfrac{3}{2}$ are not: they are rational. The square root of a whole number is either a whole number (when the number is a perfect square) or irrational — there is nothing in between. We prove this for $\sqrt{2}$ at the end of the chapter; the same argument works for every whole number that is not a perfect square.

Why keep surds at all, instead of using decimals? Because rounding errors grow. If you round $\sqrt{2}$ to $1.41$ and square it you get $1.9881$, not $2$. Working with the exact symbol and rounding only at the very end, if at all, keeps every step correct. Exam questions often say "give your answer in surd form" or "give the exact value": that means "do not use decimals".

::: quiz
Which of these numbers are surds?
- [x] $\sqrt{12}$
- [ ] $\sqrt{49}$
- [x] $\sqrt{0.5}$
- [ ] $\sqrt{\tfrac{25}{4}}$
::: solution
$\sqrt{49} = 7$ and $\sqrt{25/4} = 5/2$ are rational, so they are not surds. $12$ is not a perfect square, so $\sqrt{12}$ is irrational (it equals $2\sqrt{3}$). And $\sqrt{0.5} = \sqrt{1/2} = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, which is irrational because $\sqrt{2}$ is.
:::
:::

## Simplifying surds {#sec-simplify}

The key fact about square roots is that they respect multiplication.

::: theorem Product rule for square roots {#thm-product}
For any numbers $a \ge 0$ and $b \ge 0$,

$$
\sqrt{ab} = \sqrt{a}\,\sqrt{b}.
$$ {#eq-product}
:::

::: proof
The number $\sqrt{a}\,\sqrt{b}$ is a product of two non-negative numbers, so it is non-negative. Its square is

$$
\left(\sqrt{a}\,\sqrt{b}\right)^2 = \left(\sqrt{a}\right)^2\left(\sqrt{b}\right)^2 = ab.
$$

So $\sqrt{a}\,\sqrt{b}$ is a non-negative number whose square is $ab$. There is only one such number, and by definition it is $\sqrt{ab}$.
:::

Read from right to left, [[#eq-product]] lets us split a square root into pieces. If the number under the root has a square factor, we can take that factor out:

$$
\sqrt{12} = \sqrt{4 \times 3} = \sqrt{4}\,\sqrt{3} = 2\sqrt{3}.
$$

The expression $2\sqrt{3}$ means $2 \times \sqrt{3}$, just as $2x$ means $2 \times x$.

A surd is in **simplest form** when the number under the root sign has no square factor other than $1$. To simplify, look for the **largest** square factor — the squares $4, 9, 16, 25, 36, 49, 64, 81, 100, \ldots$ are worth knowing by heart.

::: example Simplifying single surds {#ex-simplify}
Write (a) $\sqrt{72}$ and (b) $\sqrt{200}$ in simplest form.
::: solution
(a) The largest square factor of $72$ is $36$:

$$
\sqrt{72} = \sqrt{36 \times 2} = \sqrt{36}\,\sqrt{2} = 6\sqrt{2}.
$$

If you spot only the factor $4$ first, you can still finish: $\sqrt{72} = 2\sqrt{18} = 2 \times 3\sqrt{2} = 6\sqrt{2}$. It takes one more step but the answer is the same.

(b) The largest square factor of $200$ is $100$:

$$
\sqrt{200} = \sqrt{100 \times 2} = 10\sqrt{2}.
$$
:::
:::

Surds behave like algebraic letters when we add and subtract: $3\sqrt{2} + 5\sqrt{2} = 8\sqrt{2}$, just as $3x + 5x = 8x$. But $\sqrt{2} + \sqrt{3}$ cannot be combined, just as $x + y$ cannot. Simplifying first often turns "unlike" surds into "like" ones.

::: example Adding and subtracting surds {#ex-add}
Simplify $\sqrt{50} + \sqrt{18} - \sqrt{8}$.
::: solution
Simplify each surd:

$$
\sqrt{50} = 5\sqrt{2}, \qquad \sqrt{18} = 3\sqrt{2}, \qquad \sqrt{8} = 2\sqrt{2}.
$$

Now they are all multiples of $\sqrt{2}$, so they collect like terms:

$$
5\sqrt{2} + 3\sqrt{2} - 2\sqrt{2} = 6\sqrt{2}.
$$
:::
:::

::: intuition A picture of $\sqrt{8} = 2\sqrt{2}$
Draw a square of side $2$ and split it into four unit squares. The diagonal of the big square is $\sqrt{2^2 + 2^2} = \sqrt{8}$. But it also runs straight through two of the small squares, crossing each along its diagonal, and each of those diagonals has length $\sqrt{2}$. So the big diagonal is $\sqrt{2} + \sqrt{2} = 2\sqrt{2}$, and therefore $\sqrt{8} = 2\sqrt{2}$. In the same way, a square of side $3$ shows that $\sqrt{18} = 3\sqrt{2}$: enlarging a shape by a factor $k$ multiplies every length, including the diagonal, by $k$.
:::

::: widget plot
f: sqrt(a*x); sqrt(a)*sqrt(x)
x: 0, 10
y: 0, 10
sliders: a=4:0:9:0.5
labels: \sqrt{ax}; \sqrt{a}\sqrt{x}
caption: Drag $a$. The two curves always lie exactly on top of each other: $\sqrt{ax} = \sqrt{a}\sqrt{x}$ for every $x \ge 0$. With $a = 4$ the graph is $2\sqrt{x}$, which is why $\sqrt{4 \times 3} = 2\sqrt{3}$.
:::

::: warning Square roots do not split over addition
It is tempting to write $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$. This is **false**. For example

$$
\sqrt{9 + 16} = \sqrt{25} = 5, \qquad \text{but} \qquad \sqrt{9} + \sqrt{16} = 3 + 4 = 7.
$$

The product rule [[#thm-product]] works because squaring a product squares each factor; squaring a sum does not square each term, since $(\sqrt{a} + \sqrt{b})^2 = a + b + 2\sqrt{ab}$. Likewise $\sqrt{a - b} \ne \sqrt{a} - \sqrt{b}$.
:::

::: widget plot
f: sqrt(x + a); sqrt(x) + sqrt(a)
x: 0, 10
y: 0, 7
sliders: a=9:0:16:1
labels: \sqrt{x+a}; \sqrt{x}+\sqrt{a}
caption: Here the two curves are different. They meet only at $x = 0$ (or everywhere when $a = 0$); for every other $x$ the sum $\sqrt{x} + \sqrt{a}$ is bigger than $\sqrt{x + a}$. Drag $a$ to see that the gap never closes.
:::

## Multiplying and dividing surds {#sec-multiply}

Two consequences of the product rule are used constantly. First, a square root times itself gives back the number: $\sqrt{a}\,\sqrt{a} = \sqrt{a^2} = a$ for $a \ge 0$. Second, square roots respect division too.

::: theorem Quotient rule for square roots {#thm-quotient}
For any numbers $a \ge 0$ and $b > 0$,

$$
\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}.
$$ {#eq-quotient}
:::

::: proof
The right-hand side is non-negative, and its square is $\dfrac{(\sqrt{a})^2}{(\sqrt{b})^2} = \dfrac{a}{b}$. So it is the non-negative square root of $\dfrac{a}{b}$, which is the left-hand side.
:::

For instance $\sqrt{\tfrac{3}{4}} = \dfrac{\sqrt{3}}{\sqrt{4}} = \dfrac{\sqrt{3}}{2}$ and $\dfrac{\sqrt{45}}{\sqrt{5}} = \sqrt{9} = 3$.

To multiply expressions such as $(2 + \sqrt{3})(5 - 2\sqrt{3})$ we expand the brackets exactly as in [[expressions-and-equations/expanding-brackets]], multiplying every term in the first bracket by every term in the second, and then use $\sqrt{3}\,\sqrt{3} = 3$.

::: example Expanding brackets with surds {#ex-expand}
Expand and simplify (a) $(2 + \sqrt{3})(5 - 2\sqrt{3})$ and (b) $(\sqrt{5} - 1)^2$.
::: solution
(a) Four products:

$$
\begin{aligned}
(2 + \sqrt{3})(5 - 2\sqrt{3}) &= 2 \times 5 + 2 \times (-2\sqrt{3}) + \sqrt{3} \times 5 + \sqrt{3} \times (-2\sqrt{3}) \\
&= 10 - 4\sqrt{3} + 5\sqrt{3} - 2 \times 3 \\
&= 4 + \sqrt{3}.
\end{aligned}
$$

(b) Use $(p - q)^2 = p^2 - 2pq + q^2$ with $p = \sqrt{5}$ and $q = 1$:

$$
(\sqrt{5} - 1)^2 = 5 - 2\sqrt{5} + 1 = 6 - 2\sqrt{5}.
$$
:::
:::

One product deserves a name. When the two brackets differ only in the sign in front of the surd, the surd terms cancel:

$$
(a + \sqrt{b})(a - \sqrt{b}) = a^2 - a\sqrt{b} + a\sqrt{b} - b = a^2 - b.
$$ {#eq-conjugate}

This is the difference of two squares, $(p + q)(p - q) = p^2 - q^2$, which you will meet again in [[quadratics/factorising-quadratics]]. The numbers $a + \sqrt{b}$ and $a - \sqrt{b}$ are called **conjugates** of each other. Multiplying a surd expression by its conjugate always gives a rational number — for example $(3 + \sqrt{2})(3 - \sqrt{2}) = 9 - 2 = 7$. This is exactly what we need in the next section.

::: quiz
What is $(4 - \sqrt{7})(4 + \sqrt{7})$?
- [ ] $16 - 7\sqrt{7}$
- [x] $9$
- [ ] $16 + 7$
- [ ] $9 - 8\sqrt{7}$
::: solution
By [[#eq-conjugate]] the surd terms $-4\sqrt{7}$ and $+4\sqrt{7}$ cancel and $\sqrt{7}\times\sqrt{7} = 7$, so the product is $16 - 7 = 9$.
:::
:::

## Rationalising the denominator {#sec-rationalise}

Which is larger, $\dfrac{1}{\sqrt{2}}$ or $0.7$? It is hard to tell, because dividing by $1.41421\ldots$ in your head is awkward. Multiplying the top and bottom by $\sqrt{2}$ gives

$$
\frac{1}{\sqrt{2}} = \frac{1 \times \sqrt{2}}{\sqrt{2} \times \sqrt{2}} = \frac{\sqrt{2}}{2} \approx \frac{1.414}{2} = 0.707,
$$

so it is a little bigger than $0.7$. The second form has a whole number on the bottom, which makes it easier to estimate, to compare and to add to other fractions.

::: definition Rationalising the denominator {#def-rationalise}
To **rationalise the denominator** of a fraction is to rewrite it as an equal fraction whose denominator is a rational number (usually a whole number), by multiplying the numerator and the denominator by the same suitable expression.
:::

Multiplying the top and bottom of a fraction by the same non-zero number does not change its value — it is the same as multiplying by $1$. The only question is what to multiply by.

::: theorem How to rationalise {#thm-rationalise}
Let $b > 0$ be a whole number that is not a perfect square and let $k$, $a$ be rational with $a^2 \ne b$. Then

$$
\frac{k}{\sqrt{b}} = \frac{k\sqrt{b}}{b}, \qquad \frac{k}{a + \sqrt{b}} = \frac{k(a - \sqrt{b})}{a^2 - b}, \qquad \frac{k}{a - \sqrt{b}} = \frac{k(a + \sqrt{b})}{a^2 - b}.
$$
:::

::: proof
For the first, multiply top and bottom by $\sqrt{b}$ and use $\sqrt{b}\,\sqrt{b} = b$. For the second, multiply top and bottom by the conjugate $a - \sqrt{b}$, which is not zero because $a^2 \ne b$; by [[#eq-conjugate]] the denominator becomes $(a + \sqrt{b})(a - \sqrt{b}) = a^2 - b$, a non-zero rational number. The third is the same with the signs swapped.
:::

::: example Rationalising a single surd {#ex-rat-single}
Rationalise the denominator of (a) $\dfrac{6}{\sqrt{3}}$ and (b) $\dfrac{5}{2\sqrt{5}}$.
::: solution
(a) Multiply top and bottom by $\sqrt{3}$:

$$
\frac{6}{\sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}.
$$

(b) Multiply top and bottom by $\sqrt{5}$ (the $2$ is already rational):

$$
\frac{5}{2\sqrt{5}} = \frac{5\sqrt{5}}{2 \times 5} = \frac{\sqrt{5}}{2}.
$$
:::
:::

::: example Using the conjugate {#ex-rat-conj}
Rationalise the denominator of $\dfrac{4}{3 - \sqrt{5}}$.
::: solution
The conjugate of $3 - \sqrt{5}$ is $3 + \sqrt{5}$:

$$
\frac{4}{3 - \sqrt{5}} = \frac{4(3 + \sqrt{5})}{(3 - \sqrt{5})(3 + \sqrt{5})} = \frac{4(3 + \sqrt{5})}{9 - 5} = \frac{4(3 + \sqrt{5})}{4} = 3 + \sqrt{5}.
$$

Check with a calculator: $4 \div (3 - 2.2361) = 4 \div 0.7639 \approx 5.236$, and $3 + \sqrt{5} \approx 5.236$. ✓
:::
:::

::: warning Multiply the top as well
A frequent slip is to multiply only the denominator: $\dfrac{4}{3 - \sqrt{5}} \to \dfrac{4}{4}$. That changes the value of the fraction. Whatever you multiply the bottom by, you must multiply the top by the same thing. A second slip is to multiply by $3 - \sqrt{5}$ itself instead of its conjugate: then the bottom becomes $(3 - \sqrt{5})^2 = 14 - 6\sqrt{5}$, which still contains a surd.
:::

::: quiz
To rationalise the denominator of $\dfrac{2}{\sqrt{7} + 1}$, what should you multiply the top and the bottom by?
- [ ] $\sqrt{7} + 1$
- [x] $\sqrt{7} - 1$
- [ ] $\sqrt{7}$
- [ ] $7 + 1$
::: solution
Multiply by the conjugate $\sqrt{7} - 1$: the denominator becomes $(\sqrt{7} + 1)(\sqrt{7} - 1) = 7 - 1 = 6$, and the fraction is $\dfrac{2(\sqrt{7} - 1)}{6} = \dfrac{\sqrt{7} - 1}{3}$. Multiplying by $\sqrt{7}$ alone would leave $7 + \sqrt{7}$ on the bottom, which still contains a surd.
:::
:::

Rationalising is not compulsory mathematics — $\dfrac{1}{\sqrt{2}}$ and $\dfrac{\sqrt{2}}{2}$ are the same number — but it is a convention that makes answers easy to compare. If two students find $\dfrac{2}{\sqrt{3}}$ and $\dfrac{2\sqrt{3}}{3}$, they may not notice at first that they agree; once both are rationalised there is no doubt. For that reason exam questions usually ask for answers "with a rational denominator" or "in the form $a + b\sqrt{c}$".

::: example An exam-style problem {#ex-rectangle}
A rectangle has area $12\text{ cm}^2$, and one of its sides is $(3 + \sqrt{3})$ cm long. Find the length of the other side in the form $a + b\sqrt{3}$, where $a$ and $b$ are integers.
::: solution
The other side is the area divided by the known side:

$$
\frac{12}{3 + \sqrt{3}} = \frac{12(3 - \sqrt{3})}{(3 + \sqrt{3})(3 - \sqrt{3})} = \frac{12(3 - \sqrt{3})}{9 - 3} = 2(3 - \sqrt{3}) = 6 - 2\sqrt{3}.
$$

So the other side is $(6 - 2\sqrt{3})$ cm, with $a = 6$ and $b = -2$. As a check, $6 - 2\sqrt{3} \approx 2.536$ and $3 + \sqrt{3} \approx 4.732$, whose product is about $12.0$. ✓
:::
:::

::: application Exact answers in geometry
Surds are the natural language of exact lengths. A square of side $s$ has diagonal $s\sqrt{2}$; an equilateral triangle of side $s$ has height $\dfrac{\sqrt{3}}{2}s$ and area $\dfrac{\sqrt{3}}{4}s^2$. Engineers and programmers keep such quantities exact as long as possible and round only at the end, because errors made early are multiplied by later steps. The exact trigonometric values in [[trigonometry/exact-values]], such as $\sin 60^\circ = \dfrac{\sqrt{3}}{2}$ and $\cos 45^\circ = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, come straight from these two shapes.
:::

## Equations with surds {#sec-equations}

Surds often appear as coefficients in equations. The methods for solving linear equations from [[expressions-and-equations/linear-equations]] still work: do the same thing to both sides until the unknown is alone. The only new step is that the answer usually needs to be tidied up — simplified and with a rational denominator.

::: example A linear equation with surd coefficients {#ex-equation}
Solve $x\sqrt{3} + 2 = 5 - x\sqrt{3}$, giving the answer in simplest form.
::: solution
Collect the terms in $x$ on the left and the numbers on the right:

$$
x\sqrt{3} + x\sqrt{3} = 5 - 2 \quad\Longrightarrow\quad 2\sqrt{3}\,x = 3.
$$

Divide by $2\sqrt{3}$ and rationalise:

$$
x = \frac{3}{2\sqrt{3}} = \frac{3\sqrt{3}}{2 \times 3} = \frac{\sqrt{3}}{2}.
$$

Check: with $x = \dfrac{\sqrt{3}}{2}$ we have $x\sqrt{3} = \dfrac{3}{2}$, so the left side is $\dfrac{3}{2} + 2 = \dfrac{7}{2}$ and the right side is $5 - \dfrac{3}{2} = \dfrac{7}{2}$. ✓
:::
:::

When the unknown is squared, as in $x^2 = 18$, remember that there are two square roots: $x = \pm\sqrt{18} = \pm 3\sqrt{2}$. Forgetting the negative root is one of the most common ways to lose marks, and the next chapters will meet it again and again. When the problem is about a length or an area, the negative root is usually rejected at the end — but only after you have found it and decided that it does not fit the situation.

A useful habit is to estimate every surd answer. Knowing that $\sqrt{2} \approx 1.414$, $\sqrt{3} \approx 1.732$ and $\sqrt{5} \approx 2.236$ lets you check most results in a few seconds, and catches errors such as a wrong sign or a missing factor before they spread through the rest of a calculation.

## Why √2 is irrational {#sec-irrational}

We have been taking on trust that $\sqrt{2}$ cannot be written as a fraction. Here is the classical proof. It is a **proof by contradiction**: we assume the opposite and show that it leads to something impossible (the method is studied properly in [[sequences-and-proof/proof-by-contradiction]]).

::: theorem √2 is irrational {#thm-irrational}
There are no whole numbers $p$ and $q$ with $q \ne 0$ such that $\sqrt{2} = \dfrac{p}{q}$.
:::

::: proof
Suppose, on the contrary, that $\sqrt{2} = \dfrac{p}{q}$ with whole numbers $p, q$. We may cancel any common factor, so assume the fraction is in lowest terms: $p$ and $q$ have no common factor bigger than $1$.

Squaring gives $2 = \dfrac{p^2}{q^2}$, so $p^2 = 2q^2$. Hence $p^2$ is even. An odd number squared is odd, so $p$ itself must be even: $p = 2m$ for some whole number $m$.

Substituting, $4m^2 = 2q^2$, so $q^2 = 2m^2$. By the same reasoning $q$ is even.

But then $p$ and $q$ are both even, so they have the common factor $2$ — contradicting the assumption that $\dfrac{p}{q}$ was in lowest terms. So the assumption was false, and $\sqrt{2}$ is irrational.
:::

::: remark
The same idea works for $\sqrt{3}$, $\sqrt{5}$ and the square root of any whole number that is not a perfect square, using divisibility by a prime instead of "even". It does **not** prove that $\sqrt{4}$ is irrational: the step "$p^2$ divisible by $4$ implies $p$ divisible by $4$" is false (take $p = 2$), and indeed $\sqrt{4} = 2$.
:::

::: history
Greek mathematicians of the school of Pythagoras discovered, probably in the fifth century BC, that the side and the diagonal of a square have no common measure: no unit, however small, fits a whole number of times into both. In modern words, $\sqrt{2}$ is irrational. Euclid's *Elements* (around 300 BC) contains a long book, Book X, classifying such "incommensurable" lengths. The English word *surd* comes from the Latin *surdus*, meaning "deaf" or "mute" — a number that cannot be "spoken" as a ratio of whole numbers. The rules for rationalising denominators became part of school algebra much later, when calculations were done by hand and dividing by a long decimal was slow.
:::

## Where this leads {#sec-next}

Surds are about to become everyday tools. Most quadratic equations have irrational roots, and the quadratic formula in [[quadratics/solving-quadratics]] gives them in surd form, such as $x = 2 \pm \sqrt{3}$. Completing the square in [[quadratics/completing-the-square]] produces the same kind of answers. Later, fractional indices in [[exponentials-and-logarithms/rational-indices]] write $\sqrt{a}$ as $a^{1/2}$, so the product rule becomes a case of the index law $(ab)^{1/2} = a^{1/2}b^{1/2}$.

::: summary
- $\sqrt{a}$ is the non-negative square root of $a$; a **surd** is an irrational root such as $\sqrt{2}$ or $3\sqrt{5}$.
- $\sqrt{ab} = \sqrt{a}\sqrt{b}$ and $\sqrt{a/b} = \sqrt{a}/\sqrt{b}$; but $\sqrt{a+b} \ne \sqrt{a} + \sqrt{b}$.
- Simplify by taking out the largest square factor: $\sqrt{72} = 6\sqrt{2}$. Only like surds can be added: $5\sqrt{2} + 3\sqrt{2} = 8\sqrt{2}$.
- Conjugates multiply to a rational number: $(a + \sqrt{b})(a - \sqrt{b}) = a^2 - b$.
- Rationalise $\dfrac{k}{\sqrt{b}}$ by multiplying top and bottom by $\sqrt{b}$, and $\dfrac{k}{a \pm \sqrt{b}}$ by multiplying by the conjugate $a \mp \sqrt{b}$.
- $\sqrt{2}$ is irrational: a proof by contradiction shows $p^2 = 2q^2$ forces $p$ and $q$ both to be even.
:::

## Exercises

::: exercise Simplest form {level=1 check="4*sqrt(3)"}
Write $\sqrt{48}$ in the form $k\sqrt{3}$.
::: solution
The largest square factor of $48$ is $16$, so $\sqrt{48} = \sqrt{16 \times 3} = 4\sqrt{3}$.
:::
:::

::: exercise Like surds {level=1 check="3*sqrt(3)"}
Simplify $\sqrt{75} - \sqrt{12}$.
::: solution
$\sqrt{75} = \sqrt{25 \times 3} = 5\sqrt{3}$ and $\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$, so the difference is $5\sqrt{3} - 2\sqrt{3} = 3\sqrt{3}$.
:::
:::

::: exercise A conjugate product {level=1 check="7"}
Expand and simplify $(3 + \sqrt{2})(3 - \sqrt{2})$.
::: solution
By the difference of two squares, $(3 + \sqrt{2})(3 - \sqrt{2}) = 3^2 - (\sqrt{2})^2 = 9 - 2 = 7$.
:::
:::

::: exercise Rationalise {level=1 check="2*sqrt(5)"}
Rationalise the denominator of $\dfrac{10}{\sqrt{5}}$ and simplify.
::: solution
$\dfrac{10}{\sqrt{5}} = \dfrac{10\sqrt{5}}{5} = 2\sqrt{5}$.
:::
:::

::: exercise A square {level=2 check="7 + 4*sqrt(3)"}
Expand $(2 + \sqrt{3})^2$, giving your answer in the form $a + b\sqrt{3}$.
::: solution
$(2 + \sqrt{3})^2 = 4 + 2 \times 2 \times \sqrt{3} + 3 = 7 + 4\sqrt{3}$.
:::
:::

::: exercise Surds top and bottom {level=2 check="(5 + 4*sqrt(2))/7"}
Write $\dfrac{1 + \sqrt{2}}{3 - \sqrt{2}}$ in the form $\dfrac{a + b\sqrt{2}}{c}$ with integers $a$, $b$, $c$.
::: solution
Multiply top and bottom by the conjugate $3 + \sqrt{2}$. The denominator is $9 - 2 = 7$. The numerator is

$$
(1 + \sqrt{2})(3 + \sqrt{2}) = 3 + \sqrt{2} + 3\sqrt{2} + 2 = 5 + 4\sqrt{2}.
$$

So the fraction equals $\dfrac{5 + 4\sqrt{2}}{7}$.
:::
:::

::: exercise The diagonal of a rectangle {level=2 check="2*sqrt(3)"}
A rectangle has sides $(\sqrt{5} + 1)$ cm and $(\sqrt{5} - 1)$ cm. Show that its area is a whole number, and find the exact length of its diagonal in simplest form.
::: solution
Area: $(\sqrt{5} + 1)(\sqrt{5} - 1) = 5 - 1 = 4\text{ cm}^2$.

Diagonal $d$: by Pythagoras,

$$
d^2 = (\sqrt{5} + 1)^2 + (\sqrt{5} - 1)^2 = (6 + 2\sqrt{5}) + (6 - 2\sqrt{5}) = 12,
$$

so $d = \sqrt{12} = 2\sqrt{3}$ cm.
:::
:::

::: exercise A square root of a surd {level=3 check="2 + sqrt(3)"}
Find integers $a$ and $b$ such that $(a + b\sqrt{3})^2 = 7 + 4\sqrt{3}$, and hence write $\sqrt{7 + 4\sqrt{3}}$ in the form $a + b\sqrt{3}$.
::: hint
Expand $(a + b\sqrt{3})^2$ and compare the rational parts and the multiples of $\sqrt{3}$.
:::
::: solution
$(a + b\sqrt{3})^2 = a^2 + 3b^2 + 2ab\sqrt{3}$. We need $a^2 + 3b^2 = 7$ and $2ab = 4$, that is $ab = 2$. Trying the integer pairs with $ab = 2$: $a = 2, b = 1$ gives $4 + 3 = 7$ ✓ (while $a = 1, b = 2$ gives $1 + 12 = 13$ ✗). The pair $a = -2$, $b = -1$ works too.

Since $\sqrt{\phantom{x}}$ means the non-negative root and $2 + \sqrt{3} > 0$, we get $\sqrt{7 + 4\sqrt{3}} = 2 + \sqrt{3}$.
:::
:::

::: exercise A telescoping sum {level=3 check="1"}
Show that $\dfrac{1}{\sqrt{n+1} + \sqrt{n}} = \sqrt{n+1} - \sqrt{n}$ for every whole number $n \ge 0$, and use it to find the exact value of

$$
\frac{1}{\sqrt{2} + 1} + \frac{1}{\sqrt{3} + \sqrt{2}} + \frac{1}{\sqrt{4} + \sqrt{3}}.
$$
::: hint
Multiply top and bottom by the conjugate $\sqrt{n+1} - \sqrt{n}$.
:::
::: solution
Multiplying by the conjugate,

$$
\frac{1}{\sqrt{n+1} + \sqrt{n}} = \frac{\sqrt{n+1} - \sqrt{n}}{(n+1) - n} = \sqrt{n+1} - \sqrt{n}.
$$

So the sum is $(\sqrt{2} - \sqrt{1}) + (\sqrt{3} - \sqrt{2}) + (\sqrt{4} - \sqrt{3})$. Everything cancels except $\sqrt{4} - \sqrt{1} = 2 - 1 = 1$.
:::
:::

::: exercise √3 is irrational {level=3}
Prove that $\sqrt{3}$ is irrational. You may use the fact that if $p^2$ is a multiple of $3$ then $p$ is a multiple of $3$.
::: hint
Copy the proof of [[#thm-irrational]], replacing "even" by "a multiple of $3$".
:::
::: solution
Suppose $\sqrt{3} = \dfrac{p}{q}$ with whole numbers $p, q$ having no common factor bigger than $1$. Then $p^2 = 3q^2$, so $p^2$ is a multiple of $3$, and therefore $p$ is a multiple of $3$: $p = 3m$. Substituting, $9m^2 = 3q^2$, so $q^2 = 3m^2$ is a multiple of $3$, and so is $q$. Then $3$ is a common factor of $p$ and $q$, a contradiction. Hence $\sqrt{3}$ is irrational.

(The fact we used holds because $3$ is prime: if $p$ is not a multiple of $3$ then $p = 3k \pm 1$, and $p^2 = 9k^2 \pm 6k + 1$ leaves remainder $1$ on division by $3$.)
:::
:::

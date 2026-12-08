A cyclist rides $60$ km. If she rode $5$ km/h faster, the journey would take an hour less. How fast does she ride? If her speed is $v$ km/h, the journey takes $\dfrac{60}{v}$ hours, and at the faster speed it takes $\dfrac{60}{v + 5}$ hours. The information becomes the equation

$$
\frac{60}{v} - \frac{60}{v + 5} = 1.
$$

The unknown is now in the **denominator** of a fraction. Equations like this appear whenever rates, speeds, times or averages are involved, and to solve them we need to calculate with fractions whose numerators and denominators are algebraic expressions. The good news is that there is nothing new to learn about the rules: algebraic fractions are simplified, multiplied, divided, added and subtracted exactly like the number fractions of [[fractions]]. What is new is that factorising, from [[quadratics/factorising-quadratics]], now does the work that finding common factors of numbers did before. At the end of the chapter we solve the cyclist's equation: it turns into a quadratic. Along the way we meet one genuinely new idea — values of $x$ that must be excluded because they would make a denominator zero — and we will see why ignoring them can produce answers that look right but are false.

## Algebraic fractions {#sec-definition}

::: definition Algebraic fraction {#def-fraction}
An **algebraic fraction** is a fraction $\dfrac{P}{Q}$ whose numerator $P$ and denominator $Q$ are algebraic expressions, usually polynomials in $x$, with $Q$ not the zero polynomial. It is **undefined** for any value of $x$ that makes $Q = 0$.
:::

For example $\dfrac{3}{x}$, $\dfrac{x + 1}{x^2 - 4}$ and $\dfrac{2x^2 - 1}{x + 3}$ are algebraic fractions. The second is undefined at $x = 2$ and $x = -2$, because $x^2 - 4 = (x - 2)(x + 2)$ is zero there. Keep track of such values: they can never be solutions of an equation, and they are where the graph of the fraction has its breaks.

The excluded values matter more than they seem. A fraction like $\dfrac{1}{x - 2}$ describes, for example, the time taken to cover $1$ km at a speed of $x - 2$ km/h. As $x$ approaches $2$ the speed approaches zero and the time grows without limit; at $x = 2$ the question has no answer at all. The algebra reflects this honestly by leaving the fraction undefined there.

As with number fractions, the most important rule is that multiplying or dividing the numerator and denominator by the same non-zero quantity does not change the value.

::: theorem Cancelling common factors {#thm-cancel}
If $A$, $B$, $C$ are expressions with $B \ne 0$ and $C \ne 0$, then

$$
\frac{AC}{BC} = \frac{A}{B}.
$$
:::

::: proof
Since $C \ne 0$, we have $\dfrac{C}{C} = 1$, and multiplying fractions multiplies numerators and denominators: $\dfrac{AC}{BC} = \dfrac{A}{B} \times \dfrac{C}{C} = \dfrac{A}{B} \times 1 = \dfrac{A}{B}$.
:::

So to **simplify** an algebraic fraction: factorise the numerator and the denominator fully, then cancel factors that appear in both. If nothing factorises, or the factors are all different, the fraction is already as simple as it can be — that is a perfectly good final answer. A fraction is in its **simplest form** when the numerator and denominator have no common factor.

::: example Simplifying {#ex-simplify}
Simplify (a) $\dfrac{x^2 - 9}{x^2 + 5x + 6}$ and (b) $\dfrac{2x^2 + x - 6}{4x^2 - 9}$.
::: solution
(a) Factorise both: $x^2 - 9 = (x - 3)(x + 3)$ and $x^2 + 5x + 6 = (x + 2)(x + 3)$. Cancel the common factor $x + 3$:

$$
\frac{x^2 - 9}{x^2 + 5x + 6} = \frac{(x - 3)(x + 3)}{(x + 2)(x + 3)} = \frac{x - 3}{x + 2}.
$$

(b) The numerator, with $ac = -12$ and the numbers $4$ and $-3$, is $2x^2 + 4x - 3x - 6 = 2x(x + 2) - 3(x + 2) = (2x - 3)(x + 2)$. The denominator is a difference of two squares, $(2x - 3)(2x + 3)$. So

$$
\frac{2x^2 + x - 6}{4x^2 - 9} = \frac{(2x - 3)(x + 2)}{(2x - 3)(2x + 3)} = \frac{x + 2}{2x + 3}.
$$

Check (a) with $x = 1$: the original gives $\dfrac{-8}{12} = -\dfrac{2}{3}$, and the simplified form gives $\dfrac{-2}{3}$. ✓
:::
:::

::: intuition Exactly like number fractions
Simplifying $\dfrac{12}{18}$ means writing $12 = 6 \times 2$ and $18 = 6 \times 3$ and cancelling the common factor $6$ to get $\dfrac{2}{3}$. Simplifying $\dfrac{x^2 - 9}{x^2 + 5x + 6}$ is the same operation: factorising plays the role of writing a number as a product of factors, and $x + 3$ plays the role of the common factor $6$. Every rule in this chapter can be tested by substituting a number for $x$: the algebraic fraction then *becomes* a number fraction, and both sides of a correct rule must give the same number. This is the quickest way to check your work.
:::

::: widget plot
f: (x^2 - 9)/(x^2 + 5x + 6); (x - 3)/(x + 2)
x: -6, 4
y: -10, 10
labels: \frac{x^2-9}{x^2+5x+6}; \frac{x-3}{x+2}
caption: The fraction of [[#ex-simplify]] (a) and its simplified form draw the same curve, with a break at $x = -2$. They differ at exactly one point: the original is undefined at $x = -3$ as well, where the cancelled factor $x + 3$ is zero, so its graph has a single missing point (a "hole") at $\left(-3, 6\right)$ that a plotter cannot show.
:::

Strictly speaking, then, $\dfrac{x^2 - 9}{x^2 + 5x + 6} = \dfrac{x - 3}{x + 2}$ holds for every $x$ except $x = -3$ (and $x = -2$, where neither side is defined). Simplifying never creates new allowed values: if you will later solve an equation, remember the excluded values of the *original* fraction, including those whose factors were cancelled. At $x = -3$ the simplified form gives $\dfrac{-6}{-1} = 6$, which is the height of the hole.

::: warning Cancel factors, never terms
Only a **factor** of the whole numerator and the whole denominator can be cancelled. In $\dfrac{x + 3}{x + 5}$ there is no common factor, and "cancelling the $x$" to get $\dfrac{3}{5}$ is wrong: at $x = 1$ the fraction is $\dfrac{4}{6} = \dfrac{2}{3}$, not $\dfrac{3}{5}$. Likewise $\dfrac{x^2 + 4}{x}$ is not $x + 4$. Before cancelling, ask: is this a factor of *everything* above and *everything* below the line? If in doubt, factorise first and test with a number.
:::

A useful special case: $3 - x = -(x - 3)$, so $\dfrac{3 - x}{x - 3} = -1$ for $x \ne 3$. Brackets that differ only in order, such as $(3 - x)$ and $(x - 3)$, cancel to give $-1$.

::: quiz
What is $\dfrac{x^2 - 4x}{x^2 - 16}$ in its simplest form?
- [ ] $\dfrac{-4x}{-16} = \dfrac{x}{4}$
- [x] $\dfrac{x}{x + 4}$
- [ ] $\dfrac{x}{x - 4}$
- [ ] $\dfrac{1}{4}$
::: solution
$x^2 - 4x = x(x - 4)$ and $x^2 - 16 = (x - 4)(x + 4)$; cancelling $x - 4$ leaves $\dfrac{x}{x + 4}$. The first answer "cancelled" the $x^2$ terms, which are not factors.
:::
:::

## Multiplying and dividing {#sec-multiply}

::: theorem Multiplying and dividing fractions {#thm-multiply}
For expressions $A$, $B$, $C$, $D$ with $B$, $C$, $D$ non-zero,

$$
\frac{A}{B} \times \frac{C}{D} = \frac{AC}{BD}, \qquad \frac{A}{B} \div \frac{C}{D} = \frac{A}{B} \times \frac{D}{C} = \frac{AD}{BC}.
$$
:::

::: proof
The first rule is the definition of multiplying fractions, which holds for any numbers and therefore for the values of any expressions. For the second, dividing by $\dfrac{C}{D}$ means finding the number that gives $\dfrac{A}{B}$ when multiplied by $\dfrac{C}{D}$. The number $\dfrac{AD}{BC}$ works, because $\dfrac{AD}{BC} \times \dfrac{C}{D} = \dfrac{ADC}{BCD} = \dfrac{A}{B}$ by [[#thm-cancel]].
:::

In practice, factorise everything first and cancel common factors **before** multiplying out; this keeps the expressions small.

::: example Multiplying and dividing {#ex-multiply}
Simplify (a) $\dfrac{x^2 - 4}{3x} \times \dfrac{6x^2}{x + 2}$ and (b) $\dfrac{x^2 + x}{x - 1} \div \dfrac{x + 1}{x^2 - 1}$.
::: solution
(a) Factorise $x^2 - 4 = (x - 2)(x + 2)$, then cancel $x + 2$ and $3x$ (since $6x^2 = 3x \cdot 2x$):

$$
\frac{(x - 2)(x + 2)}{3x} \times \frac{6x^2}{x + 2} = (x - 2) \times 2x = 2x(x - 2).
$$

(b) Turn the division into multiplication by the reciprocal, and factorise:

$$
\frac{x(x + 1)}{x - 1} \times \frac{(x - 1)(x + 1)}{x + 1} = x(x + 1).
$$

Both $x - 1$ and one factor $x + 1$ cancel.
:::
:::

::: example Everything cancels {#ex-divide}
Simplify $\dfrac{x^2 - 5x + 6}{x^2 - 9} \div \dfrac{x - 2}{x + 3}$.
::: solution
Factorise, then multiply by the reciprocal of the second fraction:

$$
\frac{(x - 2)(x - 3)}{(x - 3)(x + 3)} \times \frac{x + 3}{x - 2} = 1.
$$

Every factor cancels, so the expression equals $1$ — for every $x$ at which it is defined, that is $x \ne 2$, $x \ne 3$ and $x \ne -3$. Check with $x = 0$: $\dfrac{6}{-9} \div \dfrac{-2}{3} = -\dfrac{2}{3} \times \left(-\dfrac{3}{2}\right) = 1$. ✓
:::
:::

When dividing, notice that the excluded values include the zeros of the *numerator* of the second fraction too: dividing by $\dfrac{x - 2}{x + 3}$ is impossible when $x = 2$, because that fraction is then $0$.

## Adding and subtracting {#sec-add}

To add or subtract fractions we need a **common denominator**, just as $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}$.

::: theorem Adding fractions {#thm-add}
For expressions $A$, $B$, $C$, $D$ with $B \ne 0$ and $D \ne 0$,

$$
\frac{A}{B} + \frac{C}{D} = \frac{AD + BC}{BD}, \qquad \frac{A}{B} - \frac{C}{D} = \frac{AD - BC}{BD}.
$$
:::

::: proof
By [[#thm-cancel]], $\dfrac{A}{B} = \dfrac{AD}{BD}$ and $\dfrac{C}{D} = \dfrac{BC}{BD}$. Two fractions with the same denominator are added by adding the numerators: $\dfrac{AD}{BD} + \dfrac{BC}{BD} = \dfrac{AD + BC}{BD}$. The same works for subtraction.
:::

The product $BD$ is always a common denominator, but not always the simplest. If $B$ and $D$ share a factor, use the **lowest common denominator**: the product of all the different factors, each taken as often as it appears in either denominator — the algebraic version of the lowest common multiple.

Finding the lowest common denominator works exactly as for numbers. For $\dfrac{1}{12} + \dfrac{1}{18}$ we write $12 = 2^2 \times 3$ and $18 = 2 \times 3^2$, and the lowest common multiple takes each prime as often as it appears in either: $2^2 \times 3^2 = 36$. For algebraic denominators the "primes" are the irreducible factors. So for $x^2(x + 1)$ and $x(x + 1)^2$ the lowest common denominator is $x^2(x + 1)^2$, not the product $x^3(x + 1)^3$. Using a larger common denominator is not wrong, but it makes the numerator longer and leaves more cancelling to do at the end.

::: example Adding two fractions {#ex-add}
Write as a single fraction: (a) $\dfrac{2}{x + 1} + \dfrac{3}{x - 2}$ and (b) $\dfrac{1}{x^2 - 1} - \dfrac{1}{x^2 + x}$.
::: solution
(a) The denominators have no common factor, so the common denominator is $(x + 1)(x - 2)$:

$$
\frac{2}{x + 1} + \frac{3}{x - 2} = \frac{2(x - 2) + 3(x + 1)}{(x + 1)(x - 2)} = \frac{2x - 4 + 3x + 3}{(x + 1)(x - 2)} = \frac{5x - 1}{(x + 1)(x - 2)}.
$$

(b) Factorise the denominators: $x^2 - 1 = (x - 1)(x + 1)$ and $x^2 + x = x(x + 1)$. The lowest common denominator is $x(x - 1)(x + 1)$. Then

$$
\frac{x}{x(x - 1)(x + 1)} - \frac{x - 1}{x(x - 1)(x + 1)} = \frac{x - (x - 1)}{x(x - 1)(x + 1)} = \frac{1}{x(x - 1)(x + 1)}.
$$
:::
:::

::: warning Brackets when subtracting
In (b) the numerator is $x - (x - 1) = x - x + 1 = 1$. Without the bracket one would write $x - x - 1 = -1$ and get the wrong sign. When you subtract a fraction, put its whole numerator in brackets before expanding: the minus sign applies to every term.
:::

::: widget plot
f: 2/(x + 1) + 3/(x - 2); (5x - 1)/((x + 1)(x - 2))
x: -5, 5
y: -10, 10
labels: \frac{2}{x+1}+\frac{3}{x-2}; \frac{5x-1}{(x+1)(x-2)}
caption: The sum $\frac{2}{x+1} + \frac{3}{x-2}$ and the single fraction of [[#ex-add]] draw exactly the same graph. It breaks at $x = -1$ and $x = 2$, where the denominators are zero and the fractions are undefined, and it crosses the axis at $x = \tfrac{1}{5}$, where the numerator $5x - 1$ is zero.
:::

::: quiz
What is $\dfrac{3}{x} - \dfrac{2}{x + 4}$ as a single fraction?
- [ ] $\dfrac{1}{-4}$
- [ ] $\dfrac{1}{x(x + 4)}$
- [x] $\dfrac{x + 12}{x(x + 4)}$
- [ ] $\dfrac{x - 12}{x(x + 4)}$
::: solution
$\dfrac{3(x + 4) - 2x}{x(x + 4)} = \dfrac{3x + 12 - 2x}{x(x + 4)} = \dfrac{x + 12}{x(x + 4)}$. The first answer subtracted numerators and denominators separately, which is never allowed.
:::
:::

## Fractions within fractions {#sec-complex}

Sometimes a fraction has fractions in its numerator or denominator, such as

$$
\frac{1 + \dfrac{1}{x}}{1 - \dfrac{1}{x}}.
$$

The quickest way to simplify it is to multiply the top and the bottom by the lowest common denominator of all the small fractions — here $x$. By [[#thm-cancel]] this does not change the value, and every small fraction disappears:

$$
\frac{\left(1 + \frac{1}{x}\right) \times x}{\left(1 - \frac{1}{x}\right) \times x} = \frac{x + 1}{x - 1}, \qquad x \ne 0, \; x \ne 1.
$$

::: example A fraction over a fraction {#ex-complex}
Simplify $\dfrac{\dfrac{2}{x} - \dfrac{1}{x + 1}}{\dfrac{1}{x + 1}}$.
::: solution
Multiply the top and the bottom by $x(x + 1)$:

$$
\frac{2(x + 1) - x}{x} = \frac{x + 2}{x}.
$$

Check with $x = 1$: the original is $\dfrac{2 - \tfrac{1}{2}}{\tfrac{1}{2}} = \dfrac{3/2}{1/2} = 3$, and $\dfrac{1 + 2}{1} = 3$. ✓
:::
:::

A related skill is writing a "top-heavy" fraction as a whole part plus a proper fraction, just as $\dfrac{7}{3} = 2 + \dfrac{1}{3}$. For example

$$
\frac{x + 3}{x + 1} = \frac{(x + 1) + 2}{x + 1} = 1 + \frac{2}{x + 1}.
$$

This form shows at once that the graph of $y = \dfrac{x + 3}{x + 1}$ approaches the line $y = 1$ when $x$ is large, because $\dfrac{2}{x + 1}$ becomes small. Dividing polynomials in this way in general is part of [[functions-and-graphs/polynomials]].

## Solving equations with fractions {#sec-equations}

To solve an equation containing algebraic fractions, multiply **every term** on both sides by the lowest common denominator. The fractions disappear, leaving an equation without fractions — often linear or quadratic.

There is one catch. Multiplying by an expression such as $x(x + 1)$ is only reversible when that expression is not zero. So a value that makes a denominator zero can appear as a "solution" of the new equation without being a solution of the original one. Such a value is called an **extraneous** solution and must be rejected. Always list the excluded values first and check your answers against them.

::: example An equation leading to a quadratic {#ex-equation}
Solve $\dfrac{3}{x} + \dfrac{2}{x + 1} = 2$.
::: solution
Excluded values: $x \ne 0$ and $x \ne -1$. Multiply every term by $x(x + 1)$:

$$
3(x + 1) + 2x = 2x(x + 1) \quad\Longrightarrow\quad 5x + 3 = 2x^2 + 2x \quad\Longrightarrow\quad 2x^2 - 3x - 3 = 0.
$$

By the formula, $x = \dfrac{3 \pm \sqrt{9 + 24}}{4} = \dfrac{3 \pm \sqrt{33}}{4}$, about $2.186$ and $-0.686$. Neither is an excluded value, so both are solutions.
:::
:::

::: example An extraneous solution {#ex-extraneous}
Solve $\dfrac{1}{x - 1} + \dfrac{2}{x + 1} = \dfrac{2}{x^2 - 1}$.
::: solution
Since $x^2 - 1 = (x - 1)(x + 1)$, the excluded values are $x = 1$ and $x = -1$. Multiply every term by $(x - 1)(x + 1)$:

$$
(x + 1) + 2(x - 1) = 2 \quad\Longrightarrow\quad 3x - 1 = 2 \quad\Longrightarrow\quad x = 1.
$$

But $x = 1$ is excluded: it makes the denominators $x - 1$ and $x^2 - 1$ zero. So it is extraneous, and the equation has **no solution**.
:::
:::

The method, step by step:

1. Factorise every denominator and write down the excluded values.
2. Find the lowest common denominator and multiply **every** term on **both** sides by it. Terms without a fraction, like the $2$ on the right of [[#ex-equation]], must be multiplied too.
3. Expand and collect terms to get a linear or quadratic equation, and solve it.
4. Reject any root that is an excluded value; check the others in the original equation.

::: quiz
After multiplying out, the equation $\dfrac{x}{x - 3} = \dfrac{3}{x - 3} + 1$ becomes $x = 3 + (x - 3)$. What is the solution?
- [ ] $x = 3$
- [ ] $x = 0$
- [x] Every real number except $3$
- [ ] There is no solution
::: solution
$3 + (x - 3) = x$, so the new equation is true for every $x$. But $x = 3$ is excluded, because it makes the denominators zero. For any other $x$, the left side minus the first fraction on the right is $\dfrac{x - 3}{x - 3} = 1$, so the original equation holds: the solution set is all real $x$ except $3$.
:::
:::

Why did a false solution appear in [[#ex-extraneous]]? Multiplying both sides by $(x - 1)(x + 1)$ multiplies them by zero when $x = 1$, and $0 = 0$ is true whatever the original sides were. So the new equation is satisfied by every genuine solution of the old one *and possibly* by the excluded values. Nothing is lost by multiplying, but something can be gained, and the check at the end removes it. This is the same reason why squaring both sides of an equation, later in the course, can also create extra roots that must be checked.

::: example The cyclist {#ex-cyclist}
Solve the problem from the introduction: $\dfrac{60}{v} - \dfrac{60}{v + 5} = 1$, where $v > 0$.
::: solution
Multiply by $v(v + 5)$:

$$
60(v + 5) - 60v = v(v + 5) \quad\Longrightarrow\quad 300 = v^2 + 5v \quad\Longrightarrow\quad v^2 + 5v - 300 = 0.
$$

Factorise: $(v + 20)(v - 15) = 0$, so $v = 15$ or $v = -20$. A speed must be positive, so $v = 15$: she rides at $15$ km/h. Check: $60$ km takes $4$ hours at $15$ km/h and $3$ hours at $20$ km/h — one hour less. ✓
:::
:::

::: remark Simplify an expression, solve an equation
Two different tasks look similar. *Simplifying* $\dfrac{3}{x} + \dfrac{2}{x + 1}$ means writing it as a single fraction, $\dfrac{5x + 3}{x(x + 1)}$: the denominator stays, because the value of the expression must not change. *Solving* $\dfrac{3}{x} + \dfrac{2}{x + 1} = 2$ means finding $x$, and here we may multiply both sides by the denominator, because an equation stays true when both sides are multiplied by the same non-zero number. A common error is to "multiply through" an expression that is not an equation, which changes its value.
:::

::: application Rates and averages
Algebraic fractions describe any quantity that is a ratio: speed is distance divided by time, a work rate is one job divided by the time it takes, and the average cost of an item is total cost divided by the number made. Classic problems — two pipes filling a tank, two people sharing a job, a round trip at different speeds — all lead to equations with the unknown in a denominator. For instance, if one pump fills a tank in $x$ hours and another in $x + 2$ hours, together they fill $\dfrac{1}{x} + \dfrac{1}{x + 2}$ of the tank per hour, and setting this equal to a measured rate gives a quadratic equation for $x$.
:::

::: history
The horizontal fraction bar came to Europe from Arabic mathematics; Leonardo of Pisa, known as Fibonacci, used it in his *Liber Abaci* of $1202$, the book that also spread Hindu–Arabic numerals in Europe. Once letters were used for numbers in the sixteenth and seventeenth centuries, mathematicians realised that the rules of arithmetic for fractions apply word for word to expressions with letters. Isaac Newton's algebra lectures were published in $1707$ under the title *Arithmetica Universalis*, "universal arithmetic" — a good description of what this chapter does: the arithmetic of fractions, made universal by writing it with letters.
:::

## Where this leads {#sec-next}

Algebraic fractions are the raw material of several later topics. In [[functions-and-graphs/graph-shapes]] the graphs of fractions such as $\dfrac{1}{x}$ and $\dfrac{x + 1}{x - 2}$ have **asymptotes** at the excluded values. Dividing one polynomial by another ([[functions-and-graphs/polynomials]]) is the algebraic version of turning an improper fraction into a mixed number. [[functions-and-graphs/partial-fractions]] reverses the adding of this chapter, splitting $\dfrac{5x - 1}{(x + 1)(x - 2)}$ back into $\dfrac{2}{x + 1} + \dfrac{3}{x - 2}$ — the key step for integrating such fractions later. And the quotient rule of [[differentiation/chain-product-quotient]] differentiates fractions of functions.

::: summary
- An algebraic fraction $\dfrac{P}{Q}$ is undefined where $Q = 0$; note these excluded values.
- Simplify by factorising the numerator and denominator fully and cancelling common **factors** — never terms.
- Multiply: $\dfrac{A}{B} \times \dfrac{C}{D} = \dfrac{AC}{BD}$; divide by multiplying by the reciprocal. Factorise and cancel first.
- Add and subtract over the lowest common denominator, with the subtracted numerator in brackets.
- To solve an equation with fractions, multiply every term by the common denominator; the result is often a quadratic.
- Reject any answer that makes a denominator zero (an extraneous solution), and any that does not fit the context.
:::

## Exercises

::: exercise Simplify {level=1}
Simplify $\dfrac{x^2 + 5x}{x^2 - 25}$.
::: solution
$\dfrac{x(x + 5)}{(x - 5)(x + 5)} = \dfrac{x}{x - 5}$, for $x \ne \pm 5$.
:::
:::

::: exercise A common denominator {level=1}
Write $\dfrac{1}{x} + \dfrac{1}{2x}$ as a single fraction.
::: solution
The lowest common denominator is $2x$: $\dfrac{2}{2x} + \dfrac{1}{2x} = \dfrac{3}{2x}$.
:::
:::

::: exercise A first equation {level=1 check="2"}
Solve $\dfrac{6}{x + 1} = 2$.
::: solution
Multiply by $x + 1$: $6 = 2(x + 1)$, so $x + 1 = 3$ and $x = 2$. This is not an excluded value ($x \ne -1$).
:::
:::

::: exercise Factorise and cancel {level=2}
Simplify $\dfrac{x^2 - x - 6}{x^2 - 4}$.
::: solution
$\dfrac{(x - 3)(x + 2)}{(x - 2)(x + 2)} = \dfrac{x - 3}{x - 2}$, for $x \ne \pm 2$.
:::
:::

::: exercise Subtracting {level=2}
Write $\dfrac{4}{x - 3} - \dfrac{2}{x + 1}$ as a single fraction in its simplest form.
::: solution
$$
\frac{4(x + 1) - 2(x - 3)}{(x - 3)(x + 1)} = \frac{4x + 4 - 2x + 6}{(x - 3)(x + 1)} = \frac{2x + 10}{(x - 3)(x + 1)} = \frac{2(x + 5)}{(x - 3)(x + 1)}.
$$
:::
:::

::: exercise A quadratic appears {level=2 check="2 + sqrt(7)"}
Solve $\dfrac{2}{x - 1} + \dfrac{3}{x + 2} = 1$, giving exact answers. Enter the larger solution.
::: solution
Multiply by $(x - 1)(x + 2)$, with $x \ne 1, -2$:

$$
2(x + 2) + 3(x - 1) = (x - 1)(x + 2) \quad\Longrightarrow\quad 5x + 1 = x^2 + x - 2 \quad\Longrightarrow\quad x^2 - 4x - 3 = 0.
$$

So $x = \dfrac{4 \pm \sqrt{16 + 12}}{2} = 2 \pm \sqrt{7}$. Neither is excluded; the larger is $2 + \sqrt{7} \approx 4.646$.
:::
:::

::: exercise x plus its reciprocal {level=2 check="4"}
Solve $x + \dfrac{12}{x} = 7$. Enter the larger solution.
::: solution
Multiply by $x$ ($x \ne 0$): $x^2 + 12 = 7x$, so $x^2 - 7x + 12 = 0$ and $(x - 3)(x - 4) = 0$. The solutions are $3$ and $4$.
:::
:::

::: exercise A faster cyclist {level=3 check="15"}
A cyclist rides $90$ km. If she rode $3$ km/h faster, the journey would take one hour less. Find her speed in km/h.
::: hint
Write the two journey times as fractions and subtract.
:::
::: solution
$\dfrac{90}{v} - \dfrac{90}{v + 3} = 1$. Multiply by $v(v + 3)$: $90(v + 3) - 90v = v(v + 3)$, so $270 = v^2 + 3v$ and $v^2 + 3v - 270 = 0$. Factorise: $(v + 18)(v - 15) = 0$. Speed is positive, so $v = 15$ km/h. Check: $6$ hours at $15$ km/h, $5$ hours at $18$ km/h. ✓
:::
:::

::: exercise A telescoping sum {level=3 check="9/10"}
Show that $\dfrac{1}{n} - \dfrac{1}{n + 1} = \dfrac{1}{n(n + 1)}$, and use it to find

$$
\frac{1}{1 \times 2} + \frac{1}{2 \times 3} + \frac{1}{3 \times 4} + \cdots + \frac{1}{9 \times 10}.
$$
::: hint
Write each term as a difference; almost everything cancels.
:::
::: solution
$\dfrac{1}{n} - \dfrac{1}{n + 1} = \dfrac{(n + 1) - n}{n(n + 1)} = \dfrac{1}{n(n + 1)}$. So the sum is

$$
\left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \cdots + \left(\frac{1}{9} - \frac{1}{10}\right) = 1 - \frac{1}{10} = \frac{9}{10}.
$$
:::
:::

::: exercise No solution? {level=3}
Solve $\dfrac{x}{x - 2} = \dfrac{2}{x - 2} + 3$, and explain your answer.
::: hint
Note the excluded value before multiplying.
:::
::: solution
The excluded value is $x = 2$. Multiplying by $x - 2$: $x = 2 + 3(x - 2) = 3x - 4$, so $2x = 4$ and $x = 2$. This is the excluded value, so it is extraneous, and the equation has no solution. Indeed, for $x \ne 2$ the left side minus the first fraction on the right is $\dfrac{x - 2}{x - 2} = 1$, so the equation says $1 = 3$, which is never true.
:::
:::

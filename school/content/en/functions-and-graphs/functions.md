A thermometer reads $20$ degrees Celsius. What is that in Fahrenheit? Multiply by $1.8$ and add $32$: $68$ degrees. Whatever Celsius temperature you start with, the rule gives you exactly one Fahrenheit temperature. A rule like this — put a number in, get exactly one number out — is called a **function**, and it is the single most important idea in the mathematics that follows school: calculus is the study of how functions change, statistics describes data with functions, and every formula in physics is a function of something.

You have used functions for years without the name: $y = 2x + 3$ is a function, and so is the area of a circle as a function of its radius. In this chapter we give functions a precise language. We write them with **function notation**, say exactly which inputs are allowed (the **domain**) and which outputs come out (the **range**), feed the output of one function into another (**composite functions**), and run a function backwards (**inverse functions**). Each idea has a picture, and the pictures will carry us through the rest of the course.

## What a function is {#sec-function}

::: definition Function {#def-function}
A **function** $f$ is a rule that assigns to each number $x$ in a set of allowed inputs exactly one output, written $f(x)$ and read "$f$ of $x$". The set of allowed inputs is the **domain** of $f$. We write

$$
f(x) = x^2 + 1 \qquad\text{or}\qquad f\colon x \mapsto x^2 + 1, \quad x \in \R,
$$

where $x \in \R$ means that $x$ may be any real number. The output $f(x)$ is also called the **image** of $x$.
:::

The two key words are *each* and *exactly one*. Every input in the domain must have an output, and no input may have two. The letter $x$ is only a placeholder: $f(x) = x^2 + 1$, $f(t) = t^2 + 1$ and "square and add one" describe the same function. Replacing $x$ by anything — a number, a letter, a whole expression — means putting that thing into the rule. So $f(3) = 10$, $f(-2) = 5$ and $f(a + 1) = (a + 1)^2 + 1 = a^2 + 2a + 2$.

A good picture is a machine: the input goes in, the machine follows its rule, and one output comes out. Another is a **mapping diagram**, with the inputs in one column, the outputs in another, and an arrow from each input to its output. A rule is a function exactly when every input has one arrow leaving it. Two inputs may share an output — $f(2) = f(-2) = 5$ is allowed — but one input may never have two arrows.

On a graph, the input is the $x$-coordinate and the output is the $y$-coordinate, so the graph of $f$ is the curve $y = f(x)$. "Exactly one output for each input" becomes the **vertical line test**: a curve is the graph of a function exactly when no vertical line meets it more than once. A parabola $y = x^2$ passes the test. A circle $x^2 + y^2 = 25$ fails it: the vertical line $x = 3$ meets the circle at $(3, 4)$ and at $(3, -4)$, so the circle is not the graph of a function of $x$.

::: example Using function notation {#ex-notation}
Let $f(x) = 3x^2 - 5$. Find (a) $f(2)$, (b) $f(-1)$, (c) $f(a + 1)$, simplified, and (d) the values of $x$ for which $f(x) = 22$.
::: solution
(a) $f(2) = 3 \times 4 - 5 = 7$.

(b) $f(-1) = 3 \times 1 - 5 = -2$. The bracket matters: $(-1)^2 = 1$.

(c) $f(a + 1) = 3(a + 1)^2 - 5 = 3(a^2 + 2a + 1) - 5 = 3a^2 + 6a - 2$.

(d) $3x^2 - 5 = 22$ gives $3x^2 = 27$, so $x^2 = 9$ and $x = 3$ or $x = -3$. Two inputs give the same output; that is allowed.
:::
:::

::: quiz
Which of these rules is **not** a function with domain $\R$?
- [ ] $x \mapsto x^3$
- [ ] $x \mapsto 7$ for every $x$
- [x] $x \mapsto$ a number whose square is $x$
- [ ] $x \mapsto \lvert x \rvert$
::: solution
"A number whose square is $x$" fails twice: for $x = 4$ there are two such numbers, $2$ and $-2$, and for $x = -4$ there is none. The constant rule $x \mapsto 7$ is a function — every input has exactly one output, which happens to be the same each time.
:::
:::

## Domain and range {#sec-domain}

::: definition Domain and range {#def-range}
The **domain** of a function is the set of inputs it accepts. The **range** of a function is the set of all its outputs: the values $f(x)$ as $x$ runs through the whole domain.
:::

A function is not only a formula: it is a formula together with a domain. The functions $f(x) = x^2$, $x \in \R$, and $g(x) = x^2$, $x \ge 0$, have the same formula but different domains, and as we shall see they behave differently. When no domain is given, we take the largest set of real numbers for which the formula makes sense. At this level there are two things to avoid:

- **dividing by zero** — $\dfrac{1}{x - 2}$ needs $x \ne 2$;
- **square roots (or other even roots) of negative numbers** — $\sqrt{x - 3}$ needs $x - 3 \ge 0$, that is $x \ge 3$.

Later, logarithms add a third rule: $\ln x$ needs $x > 0$.

The range is usually harder to find than the domain. The best method is a sketch of the graph: the range is the set of $y$-values that the graph covers, read from the $y$-axis. For quadratics, completing the square ([[quadratics/completing-the-square]]) gives the turning point, and the range follows at once.

::: example The range of a quadratic {#ex-range}
Find the range of (a) $f(x) = x^2 - 4x + 7$, $x \in \R$; (b) the same formula with domain $x \ge 3$.
::: solution
(a) Completing the square, $f(x) = (x - 2)^2 + 3$. A square is never negative, so $f(x) \ge 3$, with equality at $x = 2$. Every value above $3$ is reached too (the graph is a U-shaped parabola with lowest point $(2, 3)$). The range is $f(x) \ge 3$.

(b) For $x \ge 3$ the graph is only the part of the parabola to the right of $x = 3$. That part is increasing, because it is right of the turning point, and it starts at $f(3) = 1 + 3 = 4$. So the range is $f(x) \ge 4$. Changing the domain changed the range.
:::
:::

::: example Largest domains {#ex-domain}
Find the largest possible domain, and the range, of (a) $g(x) = \sqrt{x - 3}$ and (b) $h(x) = \dfrac{1}{x - 2}$.
::: solution
(a) We need $x - 3 \ge 0$, so the domain is $x \ge 3$. The square root symbol means the non-negative root, so $g(x) \ge 0$; and every $y \ge 0$ is reached, from $x = y^2 + 3$. The range is $g(x) \ge 0$.

(b) We need $x - 2 \ne 0$, so the domain is $x \in \R$, $x \ne 2$. A fraction with numerator $1$ is never $0$, so $h(x) \ne 0$; any other $y$ is reached, because $\dfrac{1}{x - 2} = y$ has the solution $x = 2 + \dfrac{1}{y}$. The range is $h(x) \ne 0$.
:::
:::

There are two kinds of function, and the difference will matter for inverses.

::: definition One-to-one and many-to-one {#def-one-to-one}
A function is **one-to-one** if different inputs always give different outputs: $f(a) = f(b)$ only when $a = b$. Otherwise — if two different inputs share an output — it is **many-to-one**.
:::

On the graph, the **horizontal line test** decides: a function is one-to-one exactly when no horizontal line meets its graph more than once. The function $x \mapsto x^2$ with domain $\R$ is many-to-one ($f(3) = f(-3)$; the line $y = 9$ meets the parabola twice), but with domain $x \ge 0$ it is one-to-one. Any function whose graph is always increasing, or always decreasing, is one-to-one.

::: widget plot
f: (x - p)^2 + q
x: -4, 8
y: -4, 12
sliders: p=2:-2:5:0.5; q=3:-3:6:0.5
labels: y=(x-p)^2+q
caption: The parabola $y = (x - p)^2 + q$ has range $y \ge q$: its lowest point $(p, q)$ moves as you drag the sliders, and the range moves with $q$ only. Imagine a horizontal line above $q$: it meets the curve twice, so on the domain $\R$ the function is many-to-one. Cover the left half with your hand — the part with $x \ge p$ is one-to-one.
:::

::: quiz
The function $f(x) = 5 - x^2$ has domain $\R$. What is its range?
- [ ] $f(x) \le 0$
- [x] $f(x) \le 5$
- [ ] $f(x) \ge 5$
- [ ] all real numbers
::: solution
$x^2 \ge 0$, so $5 - x^2 \le 5$, with equality at $x = 0$; and every value below $5$ is reached. The graph is a ∩-shaped parabola with highest point $(0, 5)$.
:::
:::

## Composite functions {#sec-composite}

Functions can be chained: the output of one becomes the input of the next. To convert a price in pounds to a price in pence after a 20% increase, you first multiply by $1.2$ and then by $100$. Doing one function after another gives a new function.

::: definition Composite function {#def-composite}
The **composite function** $fg$ is "do $g$, then do $f$":

$$
fg(x) = f\big(g(x)\big).
$$ {#eq-composite}

Its domain is the set of $x$ in the domain of $g$ for which $g(x)$ lies in the domain of $f$. Some books write $f \circ g$ for $fg$.
:::

The order is the one surprise: in $fg(x)$ the function **nearest to $x$ acts first**. This is the order of the brackets in $f(g(x))$ — you work out the inside first. In general $fg$ and $gf$ are different functions.

::: example Two orders {#ex-composite}
Let $f(x) = 2x + 1$ and $g(x) = x^2$, both with domain $\R$. Find (a) $fg(3)$ and $gf(3)$; (b) $fg(x)$ and $gf(x)$; (c) the values of $x$ for which $fg(x) = gf(x)$.
::: solution
(a) $g(3) = 9$, so $fg(3) = f(9) = 19$. And $f(3) = 7$, so $gf(3) = g(7) = 49$. Different answers.

(b) $fg(x) = f(x^2) = 2x^2 + 1$. And $gf(x) = g(2x + 1) = (2x + 1)^2 = 4x^2 + 4x + 1$.

(c) $2x^2 + 1 = 4x^2 + 4x + 1$ gives $2x^2 + 4x = 0$, so $2x(x + 2) = 0$ and $x = 0$ or $x = -2$. Check $x = -2$: $fg(-2) = 2 \times 4 + 1 = 9$ and $gf(-2) = (-3)^2 = 9$. ✓
:::
:::

::: warning The order of a composite
$fg(x)$ does **not** mean $f(x) \times g(x)$, and it does not mean "do $f$ first". It means $f(g(x))$: $g$ acts first. A safe habit is to rewrite $fg(x)$ as $f(g(x))$ before doing anything, then replace the inner function by its formula, then put that whole expression into $f$ — in brackets: $g(2x + 1) = (2x + 1)^2$, not $2x + 1^2$. Likewise $f^2(x)$ means $ff(x) = f(f(x))$, not $\big(f(x)\big)^2$.
:::

The domain of a composite needs care. If $f(x) = \sqrt{x}$ and $g(x) = x - 5$, then $fg(x) = \sqrt{x - 5}$ exists only for $x \ge 5$, although $g$ accepts every number: the inputs with $g(x) < 0$ are thrown out because $f$ cannot accept them. The range of $fg$ is the range of $f$ applied to the outputs of $g$ that $f$ receives.

## Inverse functions {#sec-inverse}

An inverse function runs a function backwards: it takes each output back to the input that produced it. The Fahrenheit rule "multiply by $1.8$, add $32$" is undone by "subtract $32$, divide by $1.8$".

::: definition Inverse function {#def-inverse}
Let $f$ be a one-to-one function. Its **inverse function** $f^{-1}$ is the function with domain the range of $f$ which sends each output $y = f(x)$ back to its input $x$:

$$
f^{-1}(y) = x \quad\text{exactly when}\quad f(x) = y.
$$ {#eq-inverse}

The domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$.
:::

The $-1$ is not a power: $f^{-1}(x)$ is not $\dfrac{1}{f(x)}$. Why must $f$ be one-to-one? The next rule answers.

::: theorem Which functions have inverses {#thm-inverse-exists}
A function has an inverse function if and only if it is one-to-one.
:::

::: proof
If $f$ is one-to-one, then each output $y$ in the range comes from exactly one input $x$, so "send $y$ back to that $x$" is a rule with exactly one output for each input: a function.

If $f$ is many-to-one, some output $y$ comes from two different inputs $a \ne b$. Sending $y$ back would need two outputs, $a$ and $b$, which a function may not have. So no inverse function exists.
:::

So $f(x) = x^2$, $x \in \R$, has no inverse (should $9$ go back to $3$ or to $-3$?), but $f(x) = x^2$, $x \ge 0$, does: $f^{-1}(x) = \sqrt{x}$. Restricting the domain to make a function one-to-one is the standard way to give it an inverse; you will see it again for $\sin^{-1}$ and $\cos^{-1}$ in trigonometry.

To find the formula of an inverse, write $y = f(x)$, rearrange to make $x$ the subject, then swap the letters so the inverse is written as a function of $x$.

::: example Finding an inverse {#ex-inverse}
Let $f(x) = \dfrac{3x + 1}{x - 2}$, $x \ne 2$. Find $f^{-1}(x)$ and state its domain.
::: solution
Write $y = \dfrac{3x + 1}{x - 2}$ and make $x$ the subject:

$$
\begin{aligned}
y(x - 2) &= 3x + 1 \\
xy - 2y &= 3x + 1 \\
xy - 3x &= 2y + 1 \\
x(y - 3) &= 2y + 1 \\
x &= \frac{2y + 1}{y - 3}.
\end{aligned}
$$

So $f^{-1}(x) = \dfrac{2x + 1}{x - 3}$. This formula needs $x \ne 3$, and indeed the range of $f$ is every number except $3$ (the step $x(y - 3) = 2y + 1$ has no solution when $y = 3$, because it would say $0 = 7$). The domain of $f^{-1}$ is $x \in \R$, $x \ne 3$.

Check with a number: $f(0) = \dfrac{1}{-2} = -\dfrac{1}{2}$, and $f^{-1}\!\left(-\dfrac{1}{2}\right) = \dfrac{-1 + 1}{-\frac{1}{2} - 3} = 0$. ✓
:::
:::

::: theorem The graph of an inverse {#thm-reflection}
The graph of $y = f^{-1}(x)$ is the reflection of the graph of $y = f(x)$ in the line $y = x$.
:::

::: proof
A point $(a, b)$ lies on the graph of $f$ exactly when $f(a) = b$, which by [[#eq-inverse]] happens exactly when $f^{-1}(b) = a$, that is, when $(b, a)$ lies on the graph of $f^{-1}$. So the graph of $f^{-1}$ consists of the points of the graph of $f$ with their coordinates swapped. Swapping coordinates is reflection in $y = x$: the segment from $(a, b)$ to $(b, a)$ has gradient $\dfrac{a - b}{b - a} = -1$, perpendicular to $y = x$, and its midpoint $\left(\dfrac{a + b}{2}, \dfrac{a + b}{2}\right)$ lies on $y = x$.
:::

::: widget plot
f: (x - 2)^2 + 3; 2 + sqrt(x - 3); x
x: -1, 10
y: -1, 10
equal: true
labels: y=f(x)=(x-2)^2+3,\ x\ge 2; y=f^{-1}(x)=2+\sqrt{x-3}; y=x
points: 2,3; 3,2; 4,7; 7,4
caption: The function of [[#ex-restricted]] (only its part with $x \ge 2$ counts) and its inverse are mirror images in the line $y = x$. The marked points come in swapped pairs: $(2, 3)$ and $(3, 2)$, $(4, 7)$ and $(7, 4)$.
:::

::: example Restricting the domain {#ex-restricted}
Let $f(x) = x^2 - 4x + 7$ with domain $x \ge 2$. Explain why $f$ has an inverse, and find $f^{-1}(x)$ with its domain and range.
::: solution
As in [[#ex-range]], $f(x) = (x - 2)^2 + 3$. On the domain $x \ge 2$ the graph is the right half of the parabola, which is increasing, so $f$ is one-to-one and has an inverse. Its range is $f(x) \ge 3$.

Write $y = (x - 2)^2 + 3$. Then $(x - 2)^2 = y - 3$, so $x - 2 = \pm\sqrt{y - 3}$. Because $x \ge 2$, we need $x - 2 \ge 0$ and take the $+$ sign: $x = 2 + \sqrt{y - 3}$. Hence

$$
f^{-1}(x) = 2 + \sqrt{x - 3}, \qquad x \ge 3,
$$

with range $f^{-1}(x) \ge 2$ — the domain of $f$. Check: $f(4) = 4 + 3 = 7$ and $f^{-1}(7) = 2 + \sqrt{4} = 4$. ✓
:::
:::

Doing a function and then its inverse brings every input back to where it started.

::: theorem Undoing a function {#thm-undo}
If $f$ has an inverse, then $f^{-1}f(x) = x$ for every $x$ in the domain of $f$, and $ff^{-1}(x) = x$ for every $x$ in the range of $f$. If $f$ and $g$ both have inverses, then $(fg)^{-1} = g^{-1}f^{-1}$.
:::

::: proof
If $f(x) = y$, then $f^{-1}(y) = x$ by [[#eq-inverse]], so $f^{-1}(f(x)) = f^{-1}(y) = x$. If $y$ is in the range of $f$ and $f^{-1}(y) = x$, then $f(x) = y$, so $f(f^{-1}(y)) = y$.

For the composite: $fg$ does $g$ and then $f$. To undo it we must first undo the last step, $f$, and then undo $g$: $g^{-1}f^{-1}\big(fg(x)\big) = g^{-1}\big(f^{-1}f(g(x))\big) = g^{-1}\big(g(x)\big) = x$. (Like taking off shoes and socks: the shoes, put on last, come off first.)
:::

::: quiz
$f(x) = 4x - 3$. What is $f^{-1}(x)$?
- [ ] $\dfrac{1}{4x - 3}$
- [ ] $4x + 3$
- [x] $\dfrac{x + 3}{4}$
- [ ] $\dfrac{x}{4} + 3$
::: solution
$y = 4x - 3$ gives $x = \dfrac{y + 3}{4}$, so $f^{-1}(x) = \dfrac{x + 3}{4}$. Undo the steps in reverse order: $f$ multiplies by $4$ then subtracts $3$, so $f^{-1}$ adds $3$ then divides by $4$. The first option is the reciprocal $\dfrac{1}{f(x)}$, a different thing altogether.
:::
:::

::: application Encoding and decoding
Every code that can be read must be a one-to-one function. A file compressor turns a file into a shorter one, and the decompressor is its inverse — which is only possible if no two different files are ever compressed to the same output. A hash function, by contrast, is deliberately many-to-one: it squeezes any file to a short fingerprint, so it has no inverse, and that is exactly what makes it useful for storing passwords.
:::

::: history
The idea of one quantity depending on another is ancient, but the word is not. Gottfried Wilhelm Leibniz used the Latin *functio* in the 1690s for quantities connected with a curve. Leonhard Euler made functions the centre of analysis: he wrote $f(x)$, and in his *Introductio in analysin infinitorum* ($1748$) defined a function as an analytic expression built from a variable. That definition proved too narrow, and in $1837$ Peter Gustav Lejeune Dirichlet described a function as any rule assigning one value of $y$ to each $x$, with or without a single formula — the definition of this chapter.
:::

## Where this leads {#sec-next}

The next chapter, [[functions-and-graphs/graph-shapes]], builds a catalogue of graphs — cubics, reciprocals, exponentials — and [[functions-and-graphs/transformations-of-graphs]] shows how changing the formula moves a graph. The exponential function and the logarithm are a pair of inverse functions, studied in [[exponentials-and-logarithms/logarithms]] and [[exponentials-and-logarithms/e-and-ln]]. Composite functions are what the chain rule of [[differentiation/chain-product-quotient]] differentiates, and the inverse trigonometric functions come from restricting domains exactly as in [[#ex-restricted]].

::: summary
- A function assigns to each input in its domain exactly one output $f(x)$; on a graph, no vertical line meets the curve twice.
- The domain is the set of allowed inputs (no division by zero, no square roots of negatives); the range is the set of outputs, best found from a sketch.
- A function is one-to-one if different inputs give different outputs (horizontal line test), otherwise many-to-one.
- $fg(x) = f(g(x))$: the function nearest $x$ acts first, and usually $fg \ne gf$.
- Only one-to-one functions have inverses; restrict the domain of a many-to-one function to make one.
- To find $f^{-1}$: write $y = f(x)$, make $x$ the subject, swap the letters. The domain of $f^{-1}$ is the range of $f$.
- The graph of $f^{-1}$ is the reflection of the graph of $f$ in $y = x$, and $f^{-1}f(x) = x$.
:::

## Exercises

::: exercise Evaluating {level=1 check="11"}
Let $f(x) = 5 - 2x$. Find $f(-3)$.
::: solution
$f(-3) = 5 - 2 \times (-3) = 5 + 6 = 11$.
:::
:::

::: exercise A composite value {level=1 check="37"}
Let $g(x) = x^2 + 1$ and $h(x) = 3x$. Find $gh(2)$.
::: solution
$h$ acts first: $h(2) = 6$. Then $g(6) = 36 + 1 = 37$. So $gh(2) = 37$.
:::
:::

::: exercise An inverse value {level=1 check="3"}
Let $f(x) = 4x - 7$. Find $f^{-1}(x)$ and hence $f^{-1}(5)$.
::: solution
$y = 4x - 7$ gives $x = \dfrac{y + 7}{4}$, so $f^{-1}(x) = \dfrac{x + 7}{4}$ and $f^{-1}(5) = \dfrac{12}{4} = 3$. Check: $f(3) = 12 - 7 = 5$. ✓
:::
:::

::: exercise A largest domain {level=1 check="3"}
Find the largest possible domain of $f(x) = \sqrt{6 - 2x}$, and state its range. Enter the largest number in the domain.
::: solution
We need $6 - 2x \ge 0$, that is $x \le 3$. The domain is $x \le 3$ and the range is $f(x) \ge 0$. The largest number in the domain is $3$.
:::
:::

::: exercise The range of a quadratic {level=2 check="-7"}
Find the range of $f(x) = x^2 + 6x + 2$, $x \in \R$. Enter the least value of $f$.
::: solution
Completing the square, $f(x) = (x + 3)^2 - 9 + 2 = (x + 3)^2 - 7$. Since $(x + 3)^2 \ge 0$, the range is $f(x) \ge -7$, and the least value $-7$ is reached at $x = -3$.
:::
:::

::: exercise Solving with a composite {level=2 check="3"}
Let $f(x) = \dfrac{1}{x + 1}$, $x \ne -1$, and $g(x) = 2x - 3$. Find $fg(x)$, state the value of $x$ that must be excluded from its domain, and solve $fg(x) = \dfrac{1}{4}$.
::: solution
$fg(x) = f(2x - 3) = \dfrac{1}{2x - 3 + 1} = \dfrac{1}{2x - 2}$. We need $2x - 2 \ne 0$, so $x = 1$ is excluded. Then $\dfrac{1}{2x - 2} = \dfrac{1}{4}$ gives $2x - 2 = 4$, so $x = 3$.
:::
:::

::: exercise A self-inverse function {level=2 check="3"}
Let $f(x) = \dfrac{x + 5}{x - 1}$, $x \ne 1$. Find $f^{-1}(x)$. What do you notice? Use it to find $ff(3)$ without working out $f(3)$.
::: solution
$y = \dfrac{x + 5}{x - 1}$ gives $xy - y = x + 5$, so $x(y - 1) = y + 5$ and $x = \dfrac{y + 5}{y - 1}$. Hence $f^{-1}(x) = \dfrac{x + 5}{x - 1} = f(x)$: the function is its own inverse (**self-inverse**), and its graph is symmetric in the line $y = x$. Then $ff(3) = f^{-1}f(3) = 3$. (Directly: $f(3) = 4$ and $f(4) = 3$.)
:::
:::

::: exercise Many-to-one or one-to-one? {level=2}
For each function say whether it is one-to-one or many-to-one, giving a reason: (a) $f(x) = x^3$, $x \in \R$; (b) $g(x) = x^2 - 2x$, $x \in \R$; (c) $h(x) = x^2 - 2x$, $x \le 0$.
::: solution
(a) One-to-one: if $a^3 = b^3$ then $a = b$, because every real number has exactly one real cube root (the graph of $y = x^3$ is increasing everywhere).

(b) Many-to-one: $g(0) = 0 = g(2)$. The graph is a parabola with turning point at $x = 1$, so horizontal lines above $-1$ meet it twice.

(c) One-to-one: $h(x) = (x - 1)^2 - 1$, and the domain $x \le 0$ lies entirely to the left of the turning point $x = 1$, where the parabola is decreasing.
:::
:::

::: exercise Where a function meets its inverse {level=3 check="3"}
Let $f(x) = x^2 - 2x$ with domain $x \ge 1$. Find $f^{-1}(x)$ and its domain, and solve the equation $f(x) = f^{-1}(x)$.
::: hint
$f$ is increasing on its domain. Show that if $f(a) = f^{-1}(a)$ then $f(a) = a$.
:::
::: solution
$f(x) = (x - 1)^2 - 1$, with range $f(x) \ge -1$. From $y = (x - 1)^2 - 1$ and $x \ge 1$: $x = 1 + \sqrt{y + 1}$, so $f^{-1}(x) = 1 + \sqrt{x + 1}$ with domain $x \ge -1$.

Suppose $f(a) = f^{-1}(a) = b$. Then $f(a) = b$ and $f(b) = a$. If $a < b$, then, $f$ being increasing, $f(a) < f(b)$, that is $b < a$ — a contradiction; $a > b$ fails in the same way. So $a = b$, and $f(a) = a$. The two graphs can only meet on the line $y = x$.

So solve $x^2 - 2x = x$: $x^2 - 3x = 0$, $x = 0$ or $x = 3$. Only $x = 3$ is in the domain $x \ge 1$. Check: $f(3) = 3$ and $f^{-1}(3) = 1 + \sqrt{4} = 3$. ✓
:::
:::

::: exercise Linear self-inverse functions {level=3}
Find all functions $f(x) = ax + b$ ($a$, $b$ real constants, $a \ne 0$) that are their own inverses, and describe their graphs.
::: hint
Self-inverse means $ff(x) = x$ for every $x$. Compare coefficients.
:::
::: solution
$ff(x) = a(ax + b) + b = a^2x + ab + b$. This equals $x$ for every $x$ exactly when $a^2 = 1$ and $b(a + 1) = 0$.

If $a = 1$ then $2b = 0$, so $b = 0$: the function $f(x) = x$.

If $a = -1$ then $b(a + 1) = 0$ holds for every $b$: the functions $f(x) = b - x$.

So the self-inverse linear functions are $f(x) = x$ and $f(x) = b - x$ for any $b$. Their graphs are the line $y = x$ itself and the lines of gradient $-1$, which are perpendicular to $y = x$ and therefore unchanged by reflection in it — as [[#thm-reflection]] requires.
:::
:::

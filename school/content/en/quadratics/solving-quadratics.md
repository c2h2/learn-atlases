A ball is thrown straight up at $20$ metres per second. Ignoring air resistance, and taking the pull of gravity as about $10\text{ m/s}^2$, its height after $t$ seconds is $h = 20t - 5t^2$ metres. When is the ball $15$ metres above the ground? We need

$$
20t - 5t^2 = 15.
$$

This is not a linear equation: the unknown appears squared, and no sequence of "undo" steps will isolate $t$. Yet the answer takes only a few lines once we know how. Rearranged and divided by $5$, the equation becomes $t^2 - 4t + 3 = 0$, which factorises as $(t - 1)(t - 3) = 0$. So $t = 1$ or $t = 3$: the ball passes $15$ metres once on the way up and once on the way down. Two answers, both meaningful.

This chapter is about equations like this one — **quadratic equations**. We meet the two standard methods of solving them: factorising, which is quick when it works, and the quadratic formula, which always works. Along the way we see why a quadratic equation can have two solutions, one or none, and how the solutions are linked to the coefficients.

## Quadratic equations {#sec-equations}

::: definition Quadratic equation {#def-qe}
A **quadratic equation** in $x$ is an equation that can be written in the form

$$
ax^2 + bx + c = 0, \qquad a \ne 0.
$$ {#eq-standard}

A number that makes the equation true is a **solution** or **root** of the equation. To **solve** the equation is to find all its real roots.
:::

Every method in this chapter starts from the standard form [[#eq-standard]], with everything on one side and zero on the other. So the first step is nearly always to rearrange: $2x^2 = 3 - 5x$ becomes $2x^2 + 5x - 3 = 0$, and $x(x + 4) = 12$ becomes $x^2 + 4x - 12 = 0$. It is usually tidiest to make $a$ positive, multiplying through by $-1$ if necessary, and to divide out any common factor.

Some quadratics need no method at all. If there is no $x$ term, square roots do the work: $x^2 = 25$ gives $x = \pm 5$, and $3x^2 - 21 = 0$ gives $x^2 = 7$, so $x = \pm\sqrt{7}$. If the equation is a bracket squared equal to a number, take square roots of both sides:

$$
(x - 3)^2 = 5 \quad\Longrightarrow\quad x - 3 = \pm\sqrt{5} \quad\Longrightarrow\quad x = 3 \pm \sqrt{5}.
$$

The symbol $\pm$ is shorthand for two answers: $x = 3 + \sqrt{5}$ or $x = 3 - \sqrt{5}$. Leaving answers like these in surd form, as in [[quadratics/surds]], keeps them exact.

::: intuition Why two roots?
Draw the graph $y = ax^2 + bx + c$. It is a parabola, a U shape (or an upside-down U when $a < 0$). The roots of $ax^2 + bx + c = 0$ are the $x$-coordinates of the points where the graph meets the $x$-axis, the line $y = 0$. A U-shaped curve can cross a horizontal line twice, touch it once at its lowest point, or miss it altogether. So a quadratic equation has two real roots, one (repeated) root, or none — never three, because a parabola cannot turn back a second time. A linear equation, whose graph is a straight line, crosses the axis exactly once (unless the line is horizontal).
:::

::: example Square-root equations {#ex-sqrt}
Solve (a) $4x^2 = 9$ and (b) $2(x + 1)^2 - 36 = 0$.
::: solution
(a) Divide by $4$: $x^2 = \dfrac{9}{4}$, so $x = \pm\dfrac{3}{2}$.

(b) Add $36$ and divide by $2$: $(x + 1)^2 = 18$. Take square roots, remembering both signs:

$$
x + 1 = \pm\sqrt{18} = \pm 3\sqrt{2}, \qquad\text{so}\qquad x = -1 \pm 3\sqrt{2}.
$$

As decimals, $x \approx 3.243$ or $x \approx -5.243$.
:::
:::

## Solving by factorising {#sec-factorising}

The whole method rests on one property of the number zero.

::: theorem Zero product property {#thm-zero}
If $A \times B = 0$, then $A = 0$ or $B = 0$ (or both).
:::

::: proof
Suppose $AB = 0$ and $A \ne 0$. Then we may divide both sides by $A$, which gives $B = \dfrac{0}{A} = 0$. So if $A$ is not zero, $B$ must be. Either way, at least one of the two factors is zero.
:::

The same is true for products of three or more factors: if $ABC = 0$, at least one of $A$, $B$, $C$ is zero. The property is special to zero. Knowing that $AB = 6$ tells us nothing definite about $A$ or $B$ — they could be $2$ and $3$, or $1$ and $6$, or $12$ and $\tfrac{1}{2}$. That is why we always rearrange to "$= 0$" before factorising.

The method has three steps:

1. Rearrange the equation into the form $ax^2 + bx + c = 0$.
2. Factorise the left-hand side, as in [[quadratics/factorising-quadratics]].
3. Set each factor equal to zero and solve the two linear equations.

When it works, factorising is the fastest method and gives exact answers with no surds to simplify. It also shows the structure of the problem: the factored form $(x - 2)(x - 3)$ tells you at a glance where the expression is zero, and later where it is positive or negative. So it is worth trying first whenever the coefficients are small whole numbers.

::: example Two whole-number roots {#ex-factor-simple}
Solve $x^2 - 5x + 6 = 0$.
::: solution
Two numbers with product $6$ and sum $-5$: $-2$ and $-3$. So

$$
(x - 2)(x - 3) = 0.
$$

By [[#thm-zero]], $x - 2 = 0$ or $x - 3 = 0$, so $x = 2$ or $x = 3$.

Check $x = 2$: $4 - 10 + 6 = 0$. ✓ Check $x = 3$: $9 - 15 + 6 = 0$. ✓
:::
:::

::: example Rearrange first {#ex-factor-rearrange}
Solve $2x^2 + 5x = 3$.
::: solution
Rearrange: $2x^2 + 5x - 3 = 0$. Here $ac = -6$ and $b = 5$, so the numbers are $6$ and $-1$:

$$
2x^2 + 6x - x - 3 = 2x(x + 3) - (x + 3) = (2x - 1)(x + 3) = 0.
$$

So $2x - 1 = 0$ or $x + 3 = 0$, giving $x = \dfrac{1}{2}$ or $x = -3$.
:::
:::

::: example No constant term {#ex-factor-zero}
Solve $x^2 = 4x$.
::: solution
Rearrange: $x^2 - 4x = 0$. Take out the common factor: $x(x - 4) = 0$. So $x = 0$ or $x = 4$.
:::
:::

::: example A repeated root {#ex-repeated}
Solve $x^2 - 6x + 9 = 0$.
::: solution
Product $9$, sum $-6$: the numbers $-3$ and $-3$. So $(x - 3)(x - 3) = 0$, that is $(x - 3)^2 = 0$. Both factors give the same value, so there is only one solution, $x = 3$. We call it a **repeated root** (or a double root). On the graph, the parabola $y = x^2 - 6x + 9$ touches the $x$-axis at $x = 3$ without crossing it.
:::
:::

::: warning Never divide by the unknown
In [[#ex-factor-zero]] it is tempting to divide both sides of $x^2 = 4x$ by $x$ and get $x = 4$. This loses the root $x = 0$: dividing by $x$ is only allowed when $x \ne 0$, and that is exactly the case we threw away. Rearrange to zero and factorise instead.

A second trap: $(x - 2)(x - 3) = 6$ does **not** mean $x - 2 = 6$ or $x - 3 = 6$. The zero product property needs a zero on the right. Expand and rearrange: $x^2 - 5x + 6 = 6$, so $x^2 - 5x = 0$, $x(x - 5) = 0$, and $x = 0$ or $x = 5$.
:::

::: quiz
What are the solutions of $(x + 4)(2x - 3) = 0$?
- [ ] $x = 4$ or $x = \tfrac{3}{2}$
- [x] $x = -4$ or $x = \tfrac{3}{2}$
- [ ] $x = -4$ or $x = 3$
- [ ] $x = 4$ or $x = -\tfrac{3}{2}$
::: solution
$x + 4 = 0$ gives $x = -4$, and $2x - 3 = 0$ gives $x = \tfrac{3}{2}$. Notice that the root has the *opposite* sign to the number in the bracket.
:::
:::

## The quadratic formula {#sec-formula}

Factorising works only when the roots are rational, and most quadratics do not have rational roots. For example $x^2 + 4x - 1 = 0$ cannot be factorised with whole numbers, but its graph visibly crosses the $x$-axis twice. A formula gives the roots of every quadratic directly from its coefficients.

::: theorem The quadratic formula {#thm-formula}
If $a \ne 0$ and $b^2 - 4ac \ge 0$, the solutions of $ax^2 + bx + c = 0$ are

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.
$$ {#eq-formula}

If $b^2 - 4ac < 0$, the equation has no real solutions.
:::

::: proof
Multiply the equation by $4a$ (allowed, since $a \ne 0$):

$$
4a^2x^2 + 4abx + 4ac = 0.
$$

The first two terms are the start of a perfect square, since $(2ax + b)^2 = 4a^2x^2 + 4abx + b^2$. Add $b^2$ to both sides and move $4ac$ across:

$$
4a^2x^2 + 4abx + b^2 = b^2 - 4ac, \qquad\text{that is}\qquad (2ax + b)^2 = b^2 - 4ac.
$$

A square is never negative, so if $b^2 - 4ac < 0$ there is no real $x$ at all. Otherwise take square roots of both sides, $2ax + b = \pm\sqrt{b^2 - 4ac}$, and solve this linear equation for $x$: $2ax = -b \pm\sqrt{b^2 - 4ac}$, which is [[#eq-formula]] after dividing by $2a$. Every step can be reversed, so these values really are solutions.
:::

The trick of multiplying by $4a$ avoids fractions; the more common derivation, by completing the square, is in [[quadratics/completing-the-square]]. The expression $b^2 - 4ac$ under the root is called the **discriminant**, and it has a chapter of its own: [[quadratics/the-discriminant]].

To use the formula, write down $a$, $b$ and $c$ **with their signs**, substitute carefully (brackets around negative numbers help), and simplify the surd at the end.

::: example Exact roots {#ex-formula-exact}
Solve $x^2 + 4x - 1 = 0$, giving exact answers and answers to $3$ decimal places.
::: solution
Here $a = 1$, $b = 4$, $c = -1$. Then $b^2 - 4ac = 16 - 4(1)(-1) = 20$, and

$$
x = \frac{-4 \pm \sqrt{20}}{2} = \frac{-4 \pm 2\sqrt{5}}{2} = -2 \pm \sqrt{5}.
$$

Since $\sqrt{5} \approx 2.2361$, the roots are $x \approx 0.236$ and $x \approx -4.236$.
:::
:::

::: example Coefficients that are not 1 {#ex-formula-general}
Solve (a) $3x^2 - 5x + 1 = 0$ and (b) $2x^2 = 3x + 4$, giving answers in surd form.
::: solution
(a) $a = 3$, $b = -5$, $c = 1$. Then $b^2 - 4ac = 25 - 12 = 13$ and

$$
x = \frac{-(-5) \pm \sqrt{13}}{2 \times 3} = \frac{5 \pm \sqrt{13}}{6}.
$$

Numerically, $x \approx 1.434$ or $x \approx 0.232$.

(b) Rearrange first: $2x^2 - 3x - 4 = 0$, so $a = 2$, $b = -3$, $c = -4$. Then $b^2 - 4ac = 9 - 4(2)(-4) = 9 + 32 = 41$ and

$$
x = \frac{3 \pm \sqrt{41}}{4}.
$$

Numerically, $x \approx 2.351$ or $x \approx -0.851$.
:::
:::

::: warning Signs in the formula
Three slips are common. (1) Using $b$ instead of $-b$ at the front: with $b = -5$ the numerator starts with $+5$. (2) Squaring a negative $b$ wrongly: $(-5)^2 = 25$, not $-25$ — type $(-5)^2$ with brackets on a calculator. (3) Dividing only part of the numerator by $2a$: the fraction bar runs under the whole of $-b \pm \sqrt{b^2 - 4ac}$.
:::

::: widget plot
f: a*x^2 + b*x + c
x: -6, 6
y: -10, 10
sliders: a=1:-3:3:0.5; b=4:-8:8:1; c=-1:-8:8:1
caption: The roots of $ax^2 + bx + c = 0$ are the $x$-coordinates where the parabola $y = ax^2 + bx + c$ crosses the $x$-axis. It starts at $x^2 + 4x - 1$, with roots $-2 \pm \sqrt{5}$. Increase $c$ until the parabola just touches the axis (one root), then further until it misses it (no real roots).
:::

::: quiz
For $x^2 - 6x + 2 = 0$ the quadratic formula gives
- [ ] $x = -3 \pm \sqrt{7}$
- [x] $x = 3 \pm \sqrt{7}$
- [ ] $x = 6 \pm \sqrt{28}$
- [ ] $x = 3 \pm 2\sqrt{7}$
::: solution
$a = 1$, $b = -6$, $c = 2$, so $b^2 - 4ac = 36 - 8 = 28$ and $x = \dfrac{6 \pm \sqrt{28}}{2} = \dfrac{6 \pm 2\sqrt{7}}{2} = 3 \pm \sqrt{7}$. The third answer forgot to divide by $2$; the fourth divided only the $6$.
:::
:::

::: remark Checking answers
A root can always be checked by substituting it back into the original equation, before any rearranging. For surd roots this takes longer, but a calculator check with the decimal value is quick: with $x \approx 0.236$, $x^2 + 4x - 1 \approx 0.0557 + 0.944 - 1 \approx 0$. A result of "nearly zero" rather than exactly zero is expected, because the decimal was rounded. If the check gives something far from zero, look first at the signs of $a$, $b$ and $c$.
:::

## Roots and coefficients {#sec-vieta}

The formula hides a neat pattern. Add the two roots: the surds cancel. Multiply them: we get a difference of two squares.

::: theorem Sum and product of the roots {#thm-vieta}
If $ax^2 + bx + c = 0$ has roots $\alpha$ and $\beta$ (equal roots counted twice), then

$$
\alpha + \beta = -\frac{b}{a} \qquad\text{and}\qquad \alpha\beta = \frac{c}{a}.
$$
:::

::: proof
Write $D = b^2 - 4ac$, so that $\alpha = \dfrac{-b + \sqrt{D}}{2a}$ and $\beta = \dfrac{-b - \sqrt{D}}{2a}$. Then

$$
\alpha + \beta = \frac{-2b}{2a} = -\frac{b}{a}, \qquad \alpha\beta = \frac{(-b)^2 - (\sqrt{D})^2}{4a^2} = \frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}.
$$
:::

This gives a quick check of any answer. For $x^2 - 5x + 6 = 0$ the roots $2$ and $3$ have sum $5 = -\tfrac{-5}{1}$ and product $6 = \tfrac{6}{1}$. ✓ It also explains the factorising rule for monic quadratics: in $x^2 + bx + c = (x - \alpha)(x - \beta)$ the roots multiply to $c$ and add to $-b$.

The pattern also works backwards: to build a quadratic equation with given roots, multiply the brackets. A quadratic with roots $\alpha$ and $\beta$ is $(x - \alpha)(x - \beta) = 0$, that is

$$
x^2 - (\alpha + \beta)x + \alpha\beta = 0,
$$

or any non-zero multiple of it. For roots $\tfrac{1}{2}$ and $4$ we get $x^2 - \tfrac{9}{2}x + 2 = 0$, and multiplying by $2$ clears the fraction: $2x^2 - 9x + 4 = 0$. Exam questions often run this idea in reverse, giving the sum and product of the roots and asking for the equation.

::: quiz
Which equation has roots $x = 2$ and $x = -5$?
- [ ] $x^2 - 3x - 10 = 0$
- [x] $x^2 + 3x - 10 = 0$
- [ ] $x^2 + 3x + 10 = 0$
- [ ] $x^2 - 7x + 10 = 0$
::: solution
The sum of the roots is $-3$ and the product is $-10$, so the equation is $x^2 - (-3)x + (-10) = x^2 + 3x - 10 = 0$. Check: $(x - 2)(x + 5) = x^2 + 3x - 10$. ✓
:::
:::

## Using quadratics to solve problems {#sec-problems}

Many problems about areas, speeds and numbers lead to quadratic equations. The work has four parts: choose a letter for the unknown and say what it means, write an equation, solve it, and **interpret** the roots — a negative length or time is usually rejected.

::: example A rectangle {#ex-rectangle}
A rectangle is $3$ cm longer than it is wide, and its area is $40\text{ cm}^2$. Find its dimensions.
::: solution
Let the width be $w$ cm; then the length is $(w + 3)$ cm, and

$$
w(w + 3) = 40 \quad\Longrightarrow\quad w^2 + 3w - 40 = 0 \quad\Longrightarrow\quad (w + 8)(w - 5) = 0.
$$

So $w = -8$ or $w = 5$. A width cannot be negative, so $w = 5$: the rectangle is $5$ cm by $8$ cm. Check: $5 \times 8 = 40$. ✓
:::
:::

::: example Hidden quadratics {#ex-hidden}
Solve (a) $x^4 - 5x^2 + 4 = 0$ and (b) $x + \dfrac{6}{x} = 5$.
::: solution
(a) This is a quadratic in $x^2$. Put $u = x^2$: $u^2 - 5u + 4 = 0$, so $(u - 1)(u - 4) = 0$ and $u = 1$ or $u = 4$. Then $x^2 = 1$ or $x^2 = 4$, giving four solutions: $x = \pm 1$ or $x = \pm 2$.

(b) Multiply both sides by $x$ (here $x \ne 0$, because $\tfrac{6}{x}$ must make sense): $x^2 + 6 = 5x$, so $x^2 - 5x + 6 = 0$ and $x = 2$ or $x = 3$. Check $x = 2$: $2 + 3 = 5$. ✓
:::
:::

::: application Projectiles and stopping distances
Quadratic equations appear wherever something speeds up or slows down steadily. The height of a thrown ball, the distance a car travels while braking, and the path of water from a fountain are all quadratic in time. Road-safety tables give stopping distances as a "thinking distance" proportional to the speed plus a "braking distance" proportional to its square; finding the highest safe speed for a given distance means solving a quadratic equation. The same mathematics, with the roots interpreted carefully, appears in [[mechanics]].
:::

::: widget plot
f: 20x - 5x^2
x: 0, 4
y: 0, 22
hlines: 15
points: 1,15; 3,15
caption: The height $h = 20t - 5t^2$ of the ball in the introduction, with $t$ along the horizontal axis. The line $h = 15$ meets the curve at $t = 1$ and $t = 3$, the two roots of $5t^2 - 20t + 15 = 0$. The highest point is at $t = 2$, halfway between them, where $h = 20$.
:::

The graph shows why both roots of the ball problem are sensible answers, and it also shows something the algebra did not ask about: the ball reaches its maximum height halfway between the two times. This is true for every parabola — the line of symmetry lies halfway between the roots, at $x = -\dfrac{b}{2a}$, the average of the two values in the formula. [[quadratics/completing-the-square]] finds this turning point directly.

There is a sensible order of attack. If there is no $x$ term, use square roots. If there is no constant term, take out $x$. If the numbers are small, try to factorise for half a minute. If that fails, or if the question asks for decimals or surds, use the formula — it never fails. And when a question says "give your answers to $2$ decimal places", that is a strong hint that the quadratic does not factorise.

::: history
Clay tablets from Babylon, about $3800$ years old, contain problems such as "I added the area and the side of my square: the total is $\tfrac{3}{4}$", which in our notation is $x^2 + x = \tfrac{3}{4}$. The scribes solved them with a fixed recipe of halving, squaring, adding and taking a square root — the same steps as the formula. In $628$ the Indian mathematician Brahmagupta stated a rule in words for solving quadratic equations that amounts to the quadratic formula for one of the roots. Around $820$, al-Khwarizmi in Baghdad wrote a whole book on such equations, listing their types and justifying each method with a geometric picture; its title gave us the word "algebra". The formula in the compact symbolic form [[#eq-formula]] came only after symbolic notation was developed in Europe in the sixteenth and seventeenth centuries.
:::

## Where this leads {#sec-next}

The formula's derivation by completing the square, and what that method says about the graph, are in [[quadratics/completing-the-square]]. Why some quadratics have no real roots, and how to tell without solving, is in [[quadratics/the-discriminant]]. Quadratic equations then reappear inside other problems: where a line meets a curve ([[quadratics/simultaneous-equations]]), equations with fractions ([[quadratics/algebraic-fractions]]), and later trigonometric and exponential equations that become quadratics after a substitution ([[trigonometry/trig-equations]], [[exponentials-and-logarithms/exponential-equations]]).

::: summary
- Rearrange to $ax^2 + bx + c = 0$ before doing anything else.
- No $x$ term: take square roots and remember $\pm$. A bracket squared: $(x - p)^2 = k$ gives $x = p \pm \sqrt{k}$.
- Factorising uses the zero product property: if $AB = 0$ then $A = 0$ or $B = 0$. Never divide by $x$.
- The quadratic formula $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ always works; it gives no real roots when $b^2 - 4ac < 0$.
- The roots satisfy $\alpha + \beta = -\dfrac{b}{a}$ and $\alpha\beta = \dfrac{c}{a}$ — a quick check.
- In word problems define the unknown, solve, then reject roots that make no sense.
:::

## Exercises

::: exercise Factorise and solve {level=1}
Solve $x^2 + 2x - 15 = 0$.
::: solution
Product $-15$, sum $2$: the numbers $5$ and $-3$. So $(x + 5)(x - 3) = 0$, and $x = -5$ or $x = 3$.
:::
:::

::: exercise Square roots {level=1}
Solve $3x^2 = 48$.
::: solution
Divide by $3$: $x^2 = 16$, so $x = 4$ or $x = -4$.
:::
:::

::: exercise A common factor {level=1}
Solve $x^2 - 6x = 0$.
::: solution
$x(x - 6) = 0$, so $x = 0$ or $x = 6$. (Dividing by $x$ would lose the root $x = 0$.)
:::
:::

::: exercise A non-monic quadratic {level=2}
Solve $2x^2 - 7x + 3 = 0$ by factorising.
::: solution
$ac = 6$, $b = -7$: the numbers $-1$ and $-6$. Then

$$
2x^2 - x - 6x + 3 = x(2x - 1) - 3(2x - 1) = (x - 3)(2x - 1) = 0,
$$

so $x = 3$ or $x = \dfrac{1}{2}$.
:::
:::

::: exercise Exact form {level=2 check="2 + sqrt(3)"}
Solve $x^2 - 4x + 1 = 0$, giving the roots in surd form. Enter the larger root.
::: solution
$a = 1$, $b = -4$, $c = 1$: $b^2 - 4ac = 16 - 4 = 12$, so

$$
x = \frac{4 \pm \sqrt{12}}{2} = \frac{4 \pm 2\sqrt{3}}{2} = 2 \pm \sqrt{3}.
$$

The larger root is $2 + \sqrt{3} \approx 3.732$.
:::
:::

::: exercise Decimal answers {level=2 check="0.290"}
Solve $5x^2 + 2x - 1 = 0$, giving your answers to $3$ decimal places. Enter the positive root.
::: solution
$a = 5$, $b = 2$, $c = -1$: $b^2 - 4ac = 4 + 20 = 24$, so

$$
x = \frac{-2 \pm \sqrt{24}}{10} = \frac{-2 \pm 2\sqrt{6}}{10} = \frac{-1 \pm \sqrt{6}}{5}.
$$

With $\sqrt{6} \approx 2.44949$: $x \approx 0.290$ or $x \approx -0.690$.
:::
:::

::: exercise Perimeter and area {level=2 check="10"}
A rectangle has perimeter $30$ cm and area $50\text{ cm}^2$. How long is its longer side?
::: solution
If one side is $w$ cm, the other is $(15 - w)$ cm, since the two sides add up to half the perimeter. Then

$$
w(15 - w) = 50 \quad\Longrightarrow\quad w^2 - 15w + 50 = 0 \quad\Longrightarrow\quad (w - 5)(w - 10) = 0.
$$

So the sides are $5$ cm and $10$ cm; the longer side is $10$ cm.
:::
:::

::: exercise When does the ball land? {level=3 check="(7 + sqrt(59))/5"}
A ball is thrown from a height of $2$ m, and its height after $t$ seconds is $h = 2 + 14t - 5t^2$ metres. Find the exact time at which it hits the ground, and give it also to $3$ significant figures.
::: hint
Solve $h = 0$ with the formula and decide which root makes sense.
:::
::: solution
Set $2 + 14t - 5t^2 = 0$, that is $5t^2 - 14t - 2 = 0$, with $a = 5$, $b = -14$, $c = -2$. Then $b^2 - 4ac = 196 + 40 = 236 = 4 \times 59$, so

$$
t = \frac{14 \pm 2\sqrt{59}}{10} = \frac{7 \pm \sqrt{59}}{5}.
$$

The root with the minus sign is negative (about $-0.136$), a time before the ball was thrown, so we reject it. The ball lands at $t = \dfrac{7 + \sqrt{59}}{5} \approx 2.94$ seconds.
:::
:::

::: exercise A missing coefficient {level=3 check="-4"}
One root of $x^2 + kx - 12 = 0$ is $x = 3$. Find $k$ and the other root. Enter the other root.
::: hint
Substitute $x = 3$, or use the product of the roots.
:::
::: solution
Substituting $x = 3$: $9 + 3k - 12 = 0$, so $k = 1$. The equation is $x^2 + x - 12 = 0 = (x + 4)(x - 3)$, so the other root is $-4$. Alternatively, by [[#thm-vieta]] the product of the roots is $-12$, so the other root is $-12 \div 3 = -4$.
:::
:::

::: exercise Without finding the roots {level=3 check="28"}
The roots of $x^2 - 6x + 4 = 0$ are $\alpha$ and $\beta$. Without solving the equation, find $\alpha^2 + \beta^2$.
::: hint
Expand $(\alpha + \beta)^2$.
:::
::: solution
By [[#thm-vieta]], $\alpha + \beta = 6$ and $\alpha\beta = 4$. Since $(\alpha + \beta)^2 = \alpha^2 + 2\alpha\beta + \beta^2$,

$$
\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = 36 - 8 = 28.
$$

Check: the roots are $3 \pm \sqrt{5}$, and $(3 + \sqrt{5})^2 + (3 - \sqrt{5})^2 = (14 + 6\sqrt{5}) + (14 - 6\sqrt{5}) = 28$. ✓
:::
:::

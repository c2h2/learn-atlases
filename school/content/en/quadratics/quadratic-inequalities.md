The ball from [[quadratics/solving-quadratics]] is thrown upwards, and its height after $t$ seconds is $h = 20t - 5t^2$ metres. We found that it is exactly $15$ metres high at $t = 1$ and at $t = 3$. But a more natural question is: **for how long** is the ball higher than $15$ metres? Now we need all the values of $t$ for which

$$
20t - 5t^2 > 15.
$$

This is a **quadratic inequality**. Its answer is not one or two numbers but a whole range of them — here, every time between $t = 1$ and $t = 3$, so the ball spends $2$ seconds above $15$ metres. The key to such problems is a picture: once we know where a parabola crosses the axis, we can see at a glance where it is above the axis and where it is below. In this chapter we learn to solve quadratic inequalities with a sketch, to write the answers in inequality and set notation, and to use them in problems about the discriminant.

## Inequalities and set notation {#sec-notation}

Recall from [[expressions-and-equations/inequalities]] that linear inequalities are solved like equations, with one exception: **multiplying or dividing both sides by a negative number reverses the inequality sign**. For example $-2x > 6$ gives $x < -3$. The solutions of an inequality usually form an interval of the number line, or several intervals, and there are two common ways to write them.

::: definition Set notation {#def-set}
The **set** of all real numbers $x$ with a property is written with braces:

$$
\{x : x > 2\} \quad \text{means "the set of all } x \text{ such that } x > 2\text{"}.
$$

The **union** $A \cup B$ is the set of numbers in $A$ **or** $B$ (or both); the **intersection** $A \cap B$ is the set of numbers in both $A$ **and** $B$. So the solutions "$x < -1$ or $x > 3$" form the set $\{x : x < -1\} \cup \{x : x > 3\}$, and "$x > -1$ and $x < 3$" is $\{x : -1 < x < 3\}$. The set of all real numbers is written $\R$.
:::

On a number line, an open circle at an endpoint means the endpoint is not included (strict inequality, $<$ or $>$), and a filled circle means it is included ($\le$ or $\ge$). Many textbooks also use **interval notation**: $(-1, 3)$ for $-1 < x < 3$ and $[-1, 3]$ for $-1 \le x \le 3$. In this chapter we write answers as inequalities and in set notation, as exam questions usually ask.

::: quiz
Which set describes the numbers $x$ with $x \le -2$ or $x > 5$?
- [ ] $\{x : -2 \le x < 5\}$
- [x] $\{x : x \le -2\} \cup \{x : x > 5\}$
- [ ] $\{x : x \le -2\} \cap \{x : x > 5\}$
- [ ] $\{x : x < -2\} \cup \{x : x \ge 5\}$
::: solution
"Or" means union. The intersection in the third option is empty — no number is both $\le -2$ and $> 5$. The last option has the endpoints the wrong way round: $-2$ should be included and $5$ excluded.
:::
:::

## Solving with a sketch {#sec-sketch}

Take $x^2 - 5x + 6 < 0$. The left-hand side factorises as $(x - 2)(x - 3)$, so the parabola $y = x^2 - 5x + 6$ crosses the $x$-axis at $x = 2$ and $x = 3$. It is U-shaped, because the coefficient of $x^2$ is positive. So it dips **below** the axis between the roots, and it is **above** the axis outside them. The inequality asks where the graph is below the axis ($y < 0$): the answer is $2 < x < 3$.

::: theorem Sign of a quadratic with two roots {#thm-sign}
Let $a > 0$ and suppose $ax^2 + bx + c = a(x - \alpha)(x - \beta)$ with $\alpha < \beta$. Then

$$
ax^2 + bx + c < 0 \iff \alpha < x < \beta, \qquad ax^2 + bx + c > 0 \iff x < \alpha \text{ or } x > \beta,
$$

and the expression is zero exactly at $x = \alpha$ and $x = \beta$.
:::

::: proof
The sign of the product $a(x - \alpha)(x - \beta)$ depends on the signs of its factors; $a$ is positive. If $x < \alpha$, then also $x < \beta$, so both brackets are negative and their product is positive. If $\alpha < x < \beta$, then $x - \alpha > 0$ but $x - \beta < 0$, so the product is negative. If $x > \beta$, both brackets are positive and so is the product. At $x = \alpha$ or $x = \beta$ one bracket is zero.
:::

So for $a > 0$: "less than zero" is **between** the roots, one interval; "greater than zero" is **outside** the roots, two intervals. The roots themselves are where the expression changes sign, which is why they are called the **critical values**: they are the only places where the answer to "is it positive?" can switch from yes to no. You do not need to remember this — a quick sketch of a U-shaped curve crossing the axis twice shows it every time.

The method:

1. Rearrange so that one side is $0$ and the coefficient of $x^2$ is positive (multiply by $-1$ and reverse the sign if necessary).
2. Find the roots of the quadratic (the **critical values**) by factorising or the formula.
3. Sketch the parabola through the roots.
4. Read off the $x$-values where the graph is below the axis (for $< 0$) or above it (for $> 0$). Include the roots for $\le$ and $\ge$.

::: example Between and outside {#ex-basic}
Solve (a) $x^2 - 5x + 6 < 0$ and (b) $x^2 - x - 12 \ge 0$. Give (b) in set notation.
::: solution
(a) $x^2 - 5x + 6 = (x - 2)(x - 3)$, with roots $2$ and $3$. The U-shaped graph is below the axis between them: $2 < x < 3$.

(b) $x^2 - x - 12 = (x - 4)(x + 3)$, with roots $-3$ and $4$. The graph is on or above the axis outside the roots, including them because of the $\ge$:

$$
x \le -3 \quad\text{or}\quad x \ge 4, \qquad\text{that is}\qquad \{x : x \le -3\} \cup \{x : x \ge 4\}.
$$
:::
:::

::: widget plot
f: x^2 - 5x + 6; 0
x: -1, 6
y: -1, 4
shade: 2, 3
between: true
points: 2,0; 3,0
caption: The graph of $y = x^2 - 5x + 6$ is below the $x$-axis (shaded) exactly for $2 < x < 3$, between the roots, and above it for $x < 2$ or $x > 3$.
:::

::: warning Do not take square roots or split the inequality
Two tempting mistakes. First, solving $x^2 > 9$ by "taking square roots" to get $x > 3$ loses half the answer: $x = -4$ also satisfies $x^2 > 9$. The correct answer, from $x^2 - 9 = (x - 3)(x + 3) > 0$, is $x < -3$ or $x > 3$. Second, from $(x - 2)(x - 3) < 0$ you cannot conclude "$x - 2 < 0$ or $x - 3 < 0$": the zero product property of [[quadratics/solving-quadratics#thm-zero]] has no version for "less than". A product is negative when its factors have *opposite* signs, which is what the sketch shows.
:::

## A negative coefficient of x² {#sec-negative}

If the coefficient of $x^2$ is negative, the graph is ∩-shaped and the pattern is reversed: the quadratic is **positive** between the roots. You can either sketch the ∩ directly, or multiply by $-1$ first to make the coefficient positive — remembering to reverse the inequality sign.

::: example A negative leading coefficient {#ex-negative}
Solve $3 + 2x - x^2 > 0$.
::: solution
**Method 1: multiply by $-1$.** The inequality becomes $x^2 - 2x - 3 < 0$ (sign reversed). Since $x^2 - 2x - 3 = (x - 3)(x + 1)$, the U-shaped graph is below the axis between $-1$ and $3$: $-1 < x < 3$.

**Method 2: sketch directly.** $y = 3 + 2x - x^2 = -(x - 3)(x + 1)$ is ∩-shaped with roots $-1$ and $3$. It is above the axis between the roots: $-1 < x < 3$. Both methods agree.
:::
:::

::: widget plot
f: a*(x - p)*(x - q); 0
x: -6, 6
y: -10, 10
sliders: a=-1:-3:3:0.5; p=-1:-5:5:0.5; q=3:-5:5:0.5
caption: The graph of $y = a(x - p)(x - q)$ starts as $-(x + 1)(x - 3) = 3 + 2x - x^2$ from [[#ex-negative]]: ∩-shaped and above the axis between the roots $-1$ and $3$. Make $a$ positive and the regions swap: the U-shaped graph is below the axis between the roots. Move $p$ and $q$ together to see the case of a repeated root.
:::

::: intuition A sign table
Instead of a sketch you can use a **sign table**. Mark the critical values on a number line; they split it into intervals. In each interval, the sign of each factor is fixed, so pick one test number per interval and work out the signs. For $(x + 1)(x - 3)$:

| | $x < -1$ | $-1 < x < 3$ | $x > 3$ |
|---|---|---|---|
| $x + 1$ | $-$ | $+$ | $+$ |
| $x - 3$ | $-$ | $-$ | $+$ |
| product | $+$ | $-$ | $+$ |

The table says the same as the sketch, and it extends to products of three or more factors, such as $(x + 2)(x - 1)(x - 4)$, where a sketch of a cubic would be harder. Whichever you use, test one number in your final answer: for $-1 < x < 3$ try $x = 0$, which gives $(1)(-3) = -3 < 0$. ✓
:::

::: quiz
What is the solution of $x^2 \ge 16$?
- [ ] $x \ge 4$
- [ ] $-4 \le x \le 4$
- [x] $x \le -4$ or $x \ge 4$
- [ ] $x \ge \pm 4$
::: solution
$x^2 - 16 = (x - 4)(x + 4) \ge 0$. The U-shaped graph is on or above the axis outside the roots $-4$ and $4$, so $x \le -4$ or $x \ge 4$. The first option misses the negative values, such as $x = -5$, and the last one does not mean anything.
:::
:::

## Rearranging first {#sec-rearrange}

As with equations, the inequality must have zero on one side before you can use the sketch. Collect all terms on one side, keep the $x^2$ term positive if you can, and then proceed.

::: example Collect the terms {#ex-rearrange}
Solve (a) $x^2 > 4x$, (b) $x(x + 2) \le 15$ and (c) $x^2 < 2x + 1$.
::: solution
(a) $x^2 - 4x > 0$, that is $x(x - 4) > 0$. Roots $0$ and $4$; outside them: $x < 0$ or $x > 4$.

(b) $x^2 + 2x - 15 \le 0$, that is $(x + 5)(x - 3) \le 0$. Between the roots, including them: $-5 \le x \le 3$.

(c) $x^2 - 2x - 1 < 0$. This does not factorise, so use the formula: $x = \dfrac{2 \pm \sqrt{4 + 4}}{2} = 1 \pm \sqrt{2}$. Between the roots:

$$
1 - \sqrt{2} < x < 1 + \sqrt{2},
$$

roughly $-0.414 < x < 2.414$. Surd critical values are perfectly acceptable in an answer; give decimals only if the question asks for them.
:::
:::

::: warning Never divide by x
In (a) above, dividing $x^2 > 4x$ by $x$ gives $x > 4$, which misses every negative solution such as $x = -1$ (check: $1 > -4$ ✓). Dividing by $x$ is wrong twice over: $x$ might be $0$, and if $x$ is negative the inequality sign must flip. Since we do not know the sign of $x$, we cannot divide by it — rearrange and factorise instead.
:::

When the inequality comes from a word problem, the same steps apply after setting up the expression. For the ball in the introduction: $20t - 5t^2 > 15$ becomes $5t^2 - 20t + 15 < 0$, then $t^2 - 4t + 3 < 0$ after dividing by the positive number $5$, then $(t - 1)(t - 3) < 0$, so $1 < t < 3$. The ball is above $15$ metres for $3 - 1 = 2$ seconds, as the graph in the earlier chapter suggested.

::: quiz
Which inequality has the solution $-4 < x < 1$?
- [ ] $(x - 4)(x + 1) < 0$
- [x] $x^2 + 3x - 4 < 0$
- [ ] $x^2 + 3x - 4 > 0$
- [ ] $4 - 3x - x^2 < 0$
::: solution
$x^2 + 3x - 4 = (x + 4)(x - 1)$, with roots $-4$ and $1$; "less than zero" is between them. The last option is $-(x^2 + 3x - 4) < 0$, which is the same as $x^2 + 3x - 4 > 0$, the outside region. The first has roots $4$ and $-1$.
:::
:::

## When the graph does not cross the axis {#sec-nocross}

If the discriminant is zero or negative, the parabola touches the axis once or misses it, and the inequality has an unusual answer: everything, almost everything, one number, or nothing.

::: theorem Quadratics of one sign {#thm-definite}
Let $a > 0$.

- If $b^2 - 4ac < 0$, then $ax^2 + bx + c > 0$ for **every** real $x$.
- If $b^2 - 4ac = 0$, then $ax^2 + bx + c \ge 0$ for every real $x$, with equality only at $x = -\dfrac{b}{2a}$.
:::

::: proof
By the completed-square form [[quadratics/completing-the-square#thm-general]],

$$
ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}.
$$

The first term is at least $0$ because $a > 0$. If $b^2 - 4ac < 0$, the second term, $-\dfrac{b^2 - 4ac}{4a}$, is strictly positive, so the sum is strictly positive. If $b^2 - 4ac = 0$, the second term is $0$, so the sum is $a\left(x + \frac{b}{2a}\right)^2 \ge 0$, and it is $0$ only when $x = -\dfrac{b}{2a}$.
:::

::: example Unusual answers {#ex-unusual}
Solve (a) $x^2 + 2x + 5 > 0$, (b) $x^2 + 2x + 5 < 0$, (c) $x^2 - 6x + 9 > 0$, (d) $x^2 - 6x + 9 \le 0$.
::: solution
(a) $\Delta = 4 - 20 = -16 < 0$ and $a > 0$, so by [[#thm-definite]] the quadratic is positive everywhere: every real $x$ is a solution, the set $\R$.

(b) For the same reason no $x$ makes it negative: there are no solutions (the empty set, written $\varnothing$).

(c) $x^2 - 6x + 9 = (x - 3)^2$, which is positive except at $x = 3$, where it is $0$. Solutions: all real $x$ except $3$, that is $\{x : x \ne 3\}$, or $\{x : x < 3\} \cup \{x : x > 3\}$.

(d) $(x - 3)^2 \le 0$ only when $(x - 3)^2 = 0$: the single solution $x = 3$.
:::
:::

These cases are easy to get wrong without a picture, so always sketch. A U-shaped parabola that sits entirely above the axis is positive everywhere and negative nowhere; one that touches the axis at a single point is positive everywhere *except* at that point. When you write the answer, say clearly "all real $x$" or "no real $x$" rather than leaving a blank — both are perfectly good answers.

## Inequalities from the discriminant {#sec-discriminant}

The most important source of quadratic inequalities in exam questions is the discriminant. Conditions such as "two distinct real roots" or "no real roots" from [[quadratics/the-discriminant]] become inequalities for an unknown coefficient, and these are often quadratic.

::: example A range of values of k {#ex-range-k}
Find the values of $k$ for which $x^2 + kx + k + 3 = 0$ has no real roots.
::: solution
$a = 1$, $b = k$, $c = k + 3$, so

$$
\Delta = k^2 - 4(k + 3) = k^2 - 4k - 12 = (k - 6)(k + 2).
$$

No real roots means $\Delta < 0$: $(k - 6)(k + 2) < 0$. The critical values are $-2$ and $6$; the U-shaped graph of $\Delta$ against $k$ is below the axis between them. So $-2 < k < 6$, or $\{k : -2 < k < 6\}$.

Check with $k = 0$: $x^2 + 3 = 0$ has no real roots. ✓ And with $k = 10$: $\Delta = 64 > 0$, two roots. ✓
:::
:::

::: example Combining a linear and a quadratic inequality {#ex-combined}
Find the values of $x$ that satisfy both $3x - 1 > 8$ and $x^2 - 7x + 10 < 0$.
::: solution
The linear inequality gives $3x > 9$, so $x > 3$. The quadratic gives $(x - 2)(x - 5) < 0$, so $2 < x < 5$. Both must hold, so we want the intersection: numbers greater than $3$ **and** between $2$ and $5$. Drawn on a number line, the overlap is $3 < x < 5$, that is $\{x : x > 3\} \cap \{x : 2 < x < 5\} = \{x : 3 < x < 5\}$.
:::
:::

::: example Where a square root makes sense {#ex-domain}
For which real numbers $x$ is $\sqrt{6 + x - x^2}$ defined?
::: solution
A square root of a real number is defined only when the number under the root is not negative, so we need $6 + x - x^2 \ge 0$. Multiplying by $-1$ and reversing the sign: $x^2 - x - 6 \le 0$, that is $(x - 3)(x + 2) \le 0$. Between the roots, including them: $-2 \le x \le 3$.

At the endpoints the expression is $\sqrt{0} = 0$, and in between it is positive; the largest value, at $x = \tfrac{1}{2}$, is $\sqrt{6.25} = 2.5$. Outside the interval, for example at $x = 4$, we would need $\sqrt{-6}$, which is not a real number.
:::
:::

Questions like this — "for which $x$ does this expression make sense?" — are the first step in finding the domain of a function, and they lead to quadratic inequalities surprisingly often.

::: application Safe ranges
Engineers and scientists use inequalities to describe *safe* or *acceptable* ranges rather than single values: the speeds at which a car can stop within a given distance, the prices at which a product makes a profit, or the times during which a rocket is above a certain height. When the quantity is quadratic — braking distance grows with the square of the speed, and profit is often a ∩-shaped function of price — the safe range is found exactly as in this chapter: find the critical values, sketch, and read off where the curve is on the right side of the line.
:::

::: history
For most of history, inequalities were written in words. The symbols $<$ and $>$ first appeared in print in $1631$, in *Artis analyticae praxis* by the English mathematician Thomas Harriot, published ten years after his death. Harriot also wrote equations with all terms on one side equal to zero and studied them through their factors — the same idea that makes [[#thm-sign]] work. Notation for sets, such as $\{x : \ldots\}$, $\cup$ and $\cap$, came much later, as mathematicians of the late nineteenth and early twentieth centuries built mathematics on the theory of sets.
:::

## Where this leads {#sec-next}

Quadratic inequalities appear across later mathematics. The ranges of values of $k$ for which lines and circles meet are found this way in [[functions-and-graphs/circles-and-coordinate-geometry]]. The domain and range of functions involving square roots, such as $\sqrt{6 + x - x^2}$, need inequalities of this kind ([[functions-and-graphs/functions]]). In [[differentiation/stationary-points]], deciding where a cubic function is increasing means solving a quadratic inequality for its derivative. And inequalities with fractions, solved by multiplying by a square to keep the sign, build on [[quadratics/algebraic-fractions]].

::: summary
- Rearrange to $ax^2 + bx + c < 0$ (or $>$, $\le$, $\ge$), preferably with $a > 0$; multiplying by a negative number reverses the sign.
- Find the critical values (the roots), sketch the parabola, and read off where it is below or above the axis.
- For $a > 0$ with roots $\alpha < \beta$: "$< 0$" is $\alpha < x < \beta$ (between); "$> 0$" is $x < \alpha$ or $x > \beta$ (outside).
- Never take square roots of an inequality or divide by $x$; $x^2 > 9$ means $x < -3$ or $x > 3$.
- If $\Delta < 0$ and $a > 0$ the quadratic is positive for all $x$; if $\Delta = 0$ it is zero at one point and positive elsewhere.
- Write answers with "or" as a union $\cup$, and with "and" as an intersection $\cap$, in set notation $\{x : \ldots\}$.
:::

## Exercises

::: exercise Between the roots {level=1}
Solve $x^2 - 9 < 0$.
::: solution
$(x - 3)(x + 3) < 0$: between the roots, $-3 < x < 3$.
:::
:::

::: exercise Outside the roots {level=1}
Solve $(x - 1)(x - 4) > 0$, giving your answer in set notation.
::: solution
Roots $1$ and $4$; the U-shaped graph is above the axis outside them: $\{x : x < 1\} \cup \{x : x > 4\}$.
:::
:::

::: exercise Counting integers {level=1 check="8"}
Solve $x^2 + 3x - 10 \le 0$ and find how many integers satisfy it.
::: solution
$(x + 5)(x - 2) \le 0$, so $-5 \le x \le 2$. The integers are $-5, -4, -3, -2, -1, 0, 1, 2$: there are $8$ of them.
:::
:::

::: exercise A non-monic quadratic {level=2}
Solve $2x^2 - 5x - 3 \ge 0$.
::: solution
$2x^2 - 5x - 3 = (2x + 1)(x - 3)$, with roots $-\tfrac{1}{2}$ and $3$. Outside the roots, including them: $x \le -\tfrac{1}{2}$ or $x \ge 3$.
:::
:::

::: exercise A ∩-shaped graph {level=2 check="4"}
Solve $6 + x - x^2 > 0$ and state how many integers satisfy it.
::: solution
Multiply by $-1$: $x^2 - x - 6 < 0$, that is $(x - 3)(x + 2) < 0$, so $-2 < x < 3$. The integers are $-1, 0, 1, 2$: there are $4$.
:::
:::

::: exercise The largest integer {level=2 check="6"}
Find the largest integer $x$ for which $x^2 < 5x + 14$.
::: solution
$x^2 - 5x - 14 < 0$, that is $(x - 7)(x + 2) < 0$, so $-2 < x < 7$. The largest integer in this range is $6$. (Check: $36 < 44$ ✓, while $x = 7$ gives $49 < 49$, false.)
:::
:::

::: exercise Always positive {level=2}
Show that $x^2 + 4x + 7 > 0$ for all real $x$.
::: solution
$\Delta = 16 - 28 = -12 < 0$ and the coefficient of $x^2$ is positive, so by [[#thm-definite]] the quadratic is always positive. Alternatively, $x^2 + 4x + 7 = (x + 2)^2 + 3 \ge 3 > 0$.
:::
:::

::: exercise How many values of k? {level=3 check="7"}
Find the set of values of $k$ for which $x^2 + kx + k + 3 = 0$ has no real roots, and state how many of them are integers.
::: hint
This is [[#ex-range-k]]; count the integers strictly between the critical values.
:::
::: solution
As in [[#ex-range-k]], $\Delta = (k - 6)(k + 2) < 0$ gives $-2 < k < 6$. The integers are $-1, 0, 1, 2, 3, 4, 5$: there are $7$.
:::
:::

::: exercise A rectangle {level=3}
A rectangle has perimeter $20$ cm. For which lengths $x$ of one side is its area greater than $21\text{ cm}^2$?
::: hint
The other side is $10 - x$. Remember that both sides must be positive.
:::
::: solution
The area is $x(10 - x)$, and we need $x(10 - x) > 21$, that is $x^2 - 10x + 21 < 0$, or $(x - 3)(x - 7) < 0$. So $3 < x < 7$. Both sides are then positive, so every such $x$ gives a real rectangle. (The largest area, $25\text{ cm}^2$, is at $x = 5$, the square.)
:::
:::

::: exercise Time above a height {level=3 check="2"}
A ball's height after $t$ seconds is $h = 20t - 5t^2$ metres. For how many seconds is the ball at a height of at least $15$ metres?
::: hint
Solve $20t - 5t^2 \ge 15$.
:::
::: solution
$20t - 5t^2 \ge 15$ becomes $5t^2 - 20t + 15 \le 0$, then $t^2 - 4t + 3 \le 0$, that is $(t - 1)(t - 3) \le 0$. So $1 \le t \le 3$, and the ball is at least $15$ metres high for $3 - 1 = 2$ seconds.
:::
:::

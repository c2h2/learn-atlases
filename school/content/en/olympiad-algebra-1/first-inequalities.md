A farmer has $40$ metres of fencing and wants to fence off a rectangular pen. Which rectangle encloses the most ground? A $5 \times 15$ pen has area $75$ m², a $8 \times 12$ pen has $96$ m², a $10 \times 10$ pen has $100$ m². It looks as if the square wins — but trying examples can never show that *no* rectangle beats $100$ m². To be sure we need an **inequality**, and a proof of it.

Inequalities are at the heart of competition mathematics. They answer questions like "what is the largest possible…?" and "show that this is always at least…". This chapter shows that a surprising number of them follow from one simple fact — **a square is never negative** — and introduces the first famous inequality, between the arithmetic mean and the geometric mean of two numbers.

## Squares are never negative

::: theorem Squares are non-negative {#thm-square}
For every real number $x$, $x^2 \ge 0$, with equality only when $x = 0$. More generally, a sum of squares $x_1^2 + x_2^2 + \dots + x_n^2$ is $\ge 0$, and it equals $0$ only when every $x_i = 0$.
:::

::: proof
If $x > 0$, then $x^2 = x \cdot x$ is a product of two positive numbers, so it is positive. If $x < 0$, then $x^2 = (-x)(-x)$, a product of two positive numbers, so again positive. If $x = 0$, then $x^2 = 0$. For a sum of squares, each term is $\ge 0$, so the sum is $\ge 0$; if any term were positive the sum would be positive, so a zero sum forces every term to be $0$.
:::

This looks too simple to be useful. Its power comes from choosing **what** to square. The basic plan for proving an inequality $A \ge B$ is:

1. move everything to one side: show $A - B \ge 0$;
2. rewrite $A - B$ as a square, or a sum of squares, or a product of things whose signs we know;
3. read off when equality holds: when every square is $0$.

::: theorem Two squares and twice the product {#thm-two-squares}
For all real numbers $a$ and $b$,

$$
a^2 + b^2 \ge 2ab,
$$ {#eq-two-squares}

with equality exactly when $a = b$.
:::

::: proof
$a^2 + b^2 - 2ab = (a - b)^2 \ge 0$ by [[#thm-square]], with equality only when $a - b = 0$.
:::

::: example Completing the square to find a minimum {#ex-min-quadratic}
Find the smallest value of $x^2 - 6x + 13$.
::: solution
**Idea:** complete the square, so that the expression is a square plus a constant.

$$
x^2 - 6x + 13 = (x - 3)^2 + 4.
$$

Since $(x - 3)^2 \ge 0$, the expression is always $\ge 4$, and it equals $4$ when $x = 3$. So the smallest value is $4$.

Both parts matter: "$\ge 4$ always" *and* "$= 4$ for some $x$". Without the second part we would only know that the minimum is at least $4$. A competition solution for a "smallest value" question should always contain both halves, clearly labelled.
:::
:::

::: example Three squares {#ex-three-squares}
Prove that $a^2 + b^2 + c^2 \ge ab + bc + ca$ for all real numbers $a$, $b$, $c$. When does equality hold?
::: solution
**Idea:** write [[#eq-two-squares]] for each of the three pairs and add.

$$
a^2 + b^2 \ge 2ab, \qquad b^2 + c^2 \ge 2bc, \qquad c^2 + a^2 \ge 2ca.
$$

Adding: $2(a^2 + b^2 + c^2) \ge 2(ab + bc + ca)$, and dividing by $2$ gives the result. Equality needs equality in all three, so $a = b$, $b = c$ and $c = a$: exactly when $a = b = c$.

Another way to say the same proof: $a^2 + b^2 + c^2 - ab - bc - ca = \frac12\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right] \ge 0$.
:::
:::

::: quiz
What is the smallest value of $x^2 + 10x + 30$?
- [ ] $30$
- [ ] $0$
- [x] $5$
- [ ] $-5$
::: solution
$x^2 + 10x + 30 = (x + 5)^2 + 5 \ge 5$, with equality at $x = -5$. So the smallest value is $5$ (reached at $x = -5$; the value $-5$ is where it is reached, not the value itself).
:::
:::

## The AM–GM inequality

::: definition Arithmetic and geometric mean {#def-means}
For non-negative numbers $a$ and $b$, the **arithmetic mean** is $\dfrac{a + b}{2}$ and the **geometric mean** is $\sqrt{ab}$.
:::

The arithmetic mean is the ordinary average. The geometric mean answers a different question: a rectangle with sides $a$ and $b$ has the same area as a square of side $\sqrt{ab}$. For $a = 4$, $b = 9$: the arithmetic mean is $6.5$, the geometric mean is $\sqrt{36} = 6$. For $a = 1$, $b = 100$: $50.5$ against $10$. The arithmetic mean always seems to be the larger.

::: theorem AM–GM for two numbers {#thm-amgm}
For all non-negative real numbers $a$ and $b$,

$$
\frac{a + b}{2} \ge \sqrt{ab},
$$ {#eq-amgm}

with equality exactly when $a = b$.
:::

::: proof
Since $a, b \ge 0$, they have square roots, and $a = (\sqrt a)^2$, $b = (\sqrt b)^2$. By [[#thm-square]],

$$
0 \le \left(\sqrt a - \sqrt b\right)^2 = a - 2\sqrt{ab} + b.
$$

So $a + b \ge 2\sqrt{ab}$; divide by $2$. Equality holds only when $\sqrt a = \sqrt b$, that is, $a = b$.
:::

::: intuition A picture in a semicircle
Draw a segment of length $a + b$, split at a point $P$ into parts $a$ and $b$, and draw the semicircle on it. Its radius is $\frac{a + b}{2}$. The perpendicular from $P$ up to the semicircle has length $\sqrt{ab}$ (a fact from similar triangles). A half-chord can never be taller than the radius, so $\sqrt{ab} \le \frac{a + b}{2}$ — and they are equal only when $P$ is the centre, that is, when $a = b$.
:::

::: widget plot
f: (x + b)/2; sqrt(b x)
sliders: b=4:0:10:0.5
x: 0, 12
y: 0, 12
labels: (x + b)/2; \sqrt{bx}
caption: Fix $b$ with the slider and let $a = x$ vary. The arithmetic mean (a straight line) is always above the geometric mean (a curve), and they touch at exactly one point, $x = b$. Try several values of $b$.
:::

AM–GM is used in two ways, which are two sides of one coin.

::: theorem Fixed sum, fixed product {#thm-fixed}
Let $a, b \ge 0$.

1. If $a + b = S$ is fixed, the product $ab$ is largest, equal to $\frac{S^2}{4}$, when $a = b = \frac{S}{2}$.
2. If $ab = P$ is fixed, the sum $a + b$ is smallest, equal to $2\sqrt{P}$, when $a = b = \sqrt{P}$.
:::

::: proof
1. By [[#thm-amgm]], $\sqrt{ab} \le \frac{S}{2}$, so $ab \le \frac{S^2}{4}$, with equality only when $a = b$; and $a = b = \frac{S}{2}$ does give the product $\frac{S^2}{4}$.
2. By [[#thm-amgm]], $a + b \ge 2\sqrt{ab} = 2\sqrt{P}$, with equality only when $a = b$; and $a = b = \sqrt P$ does give the sum $2\sqrt P$.
:::

This settles the farmer's problem: a rectangle with perimeter $40$ has sides with $a + b = 20$, so its area is at most $\frac{20^2}{4} = 100$, and the $10 \times 10$ square is the only one that reaches it.

::: example A number plus its reciprocal {#ex-reciprocal}
Prove that $x + \dfrac{1}{x} \ge 2$ for every $x > 0$, and find the smallest value of $x + \dfrac{9}{x}$ for $x > 0$.
::: solution
**Idea:** the product of the two terms is a constant, so AM–GM gives a lower bound for the sum.

For $x > 0$, by [[#thm-amgm]] with $a = x$, $b = \frac1x$: $x + \frac1x \ge 2\sqrt{x \cdot \frac1x} = 2$, with equality at $x = \frac1x$, that is, $x = 1$.

In the same way $x + \frac9x \ge 2\sqrt{9} = 6$, with equality when $x = \frac9x$, so $x^2 = 9$ and $x = 3$. The smallest value is $6$, reached at $x = 3$.
:::
:::

::: widget plot
f: x + 9/x; 6
x: 0.3, 10
y: 0, 16
points: 3,6
labels: x + 9/x; y = 6
caption: The graph of $x + \dfrac{9}{x}$ for $x > 0$ never goes below the line $y = 6$ and touches it only at $x = 3$, as AM–GM predicts. Near $0$ the term $\frac9x$ is huge, and for large $x$ the term $x$ is huge; the balance point is where the two terms are equal.
:::

::: example A fence against a wall {#ex-wall}
A rectangular pen is built against a long straight wall, so only three sides need fencing. With $40$ m of fencing, what is the largest possible area?
::: solution
**Idea:** the two sides that touch the wall are equal, say $x$, and the side opposite the wall is $y$, so $2x + y = 40$. We want the largest $xy$. The *sum* of $2x$ and $y$ is fixed, so AM–GM bounds their product.

By [[#thm-fixed]], $2x \cdot y \le \frac{40^2}{4} = 400$, so $xy \le 200$. Equality needs $2x = y$, so $2x = y = 20$: $x = 10$, $y = 20$, area $200$ m².

Notice that the best pen is **not** a square: it is twice as long as it is wide. Choosing which two quantities to feed into AM–GM ($2x$ and $y$, not $x$ and $y$) is the key step — we needed a fixed sum.
:::
:::

::: warning AM–GM needs non-negative numbers, and equality must be possible
Two traps catch many students.

**Negative numbers.** For $x = -1$, $x + \frac1x = -2$, which is *less* than $2$. AM–GM was proved only for $a, b \ge 0$; for negative $x$ the bound $x + \frac1x \ge 2$ is false.

**Unreachable equality.** AM–GM gives $x + \frac1x \ge 2$, but if $x$ is only allowed to be $\ge 3$, the value $2$ is never reached (it needs $x = 1$). A lower bound is the minimum only if equality can actually happen. Always find the $x$ that gives equality and check that it is allowed.
:::

::: quiz
For $x \neq 0$, what is the smallest value of $x^2 + \dfrac{4}{x^2}$?
- [ ] $2$
- [x] $4$
- [ ] $5$
- [ ] it has no smallest value
::: solution
$x^2$ and $\frac{4}{x^2}$ are positive with product $4$, so by AM–GM their sum is at least $2\sqrt4 = 4$, with equality when $x^2 = \frac{4}{x^2}$, that is, $x^2 = 2$, $x = \pm\sqrt2$. The value $4$ is reached, so it is the minimum.
:::
:::

## Proving inequalities

Most inequalities at this level are proved by combining the two tools above: rewrite with squares, and apply AM–GM to well-chosen pairs. Multiplying inequalities is also allowed, **as long as everything is positive**: if $0 < a \le b$ and $0 < c \le d$, then $ac \le bd$.

::: example A product of means {#ex-product}
Prove that $(a + b)\left(\dfrac1a + \dfrac1b\right) \ge 4$ for all positive $a$, $b$.
::: solution
**Idea:** expand, and spot a number plus its reciprocal.

$$
(a + b)\left(\frac1a + \frac1b\right) = 1 + \frac{a}{b} + \frac{b}{a} + 1 = 2 + \left(\frac ab + \frac ba\right).
$$

With $x = \frac ab > 0$, the bracket is $x + \frac1x \ge 2$ ([[#ex-reciprocal]]). So the whole expression is $\ge 4$, with equality when $\frac ab = 1$, that is, $a = b$.

A second proof multiplies two AM–GM inequalities: $a + b \ge 2\sqrt{ab}$ and $\frac1a + \frac1b \ge \frac{2}{\sqrt{ab}}$. All four sides are positive, so $(a + b)\left(\frac1a + \frac1b\right) \ge 2\sqrt{ab} \cdot \frac{2}{\sqrt{ab}} = 4$.
:::
:::

::: example Comparing without a calculator {#ex-compare}
Which is larger: $\sqrt7 + \sqrt5$ or $2\sqrt6$?
::: solution
**Idea:** both numbers are positive, so comparing them is the same as comparing their squares — and squaring removes most of the roots.

$$
\left(\sqrt7 + \sqrt5\right)^2 = 7 + 2\sqrt{35} + 5 = 12 + 2\sqrt{35}, \qquad \left(2\sqrt6\right)^2 = 24 = 12 + 2\sqrt{36}.
$$

Since $35 < 36$, $\sqrt{35} < \sqrt{36}$, so the first square is smaller, and $\sqrt7 + \sqrt5 < 2\sqrt6$.

The key step is AM–GM in disguise: $\sqrt{35} < 6$ says $\sqrt{7 \cdot 5} < \frac{7 + 5}{2}$, the geometric mean of $7$ and $5$ is less than their arithmetic mean. In words, the average of the square roots of two different numbers is less than the square root of their average.
:::
:::

::: application Shapes and costs
Many design questions are AM–GM in disguise. Of all rectangles with a given area, the square has the shortest perimeter, which is why square-ish shapes use the least fencing, framing or edging. A shop deciding how often to reorder stock balances two costs — ordering often costs more in deliveries, ordering rarely costs more in storage — and the total, of the form $ax + \frac{b}{x}$, is smallest when the two costs are equal, exactly as in [[#ex-reciprocal]].
:::

::: history
The geometric mean is old: Euclid's *Elements* (around 300 BC) shows how to construct, with straight edge and compasses, the side of a square equal in area to a given rectangle — the geometric mean of its sides — using a semicircle, much like the picture in this chapter. The symbols $<$ and $>$ appeared in print in 1631, in Thomas Harriot's book on algebra, published ten years after his death. In 1821 Augustin-Louis Cauchy, in his *Cours d'analyse*, proved the AM–GM inequality for any number of non-negative numbers: their average is at least the $n$-th root of their product. His proof started from the case of two numbers proved here.
:::

## Where this leads

AM–GM for any number of terms, the Cauchy–Schwarz inequality and the rearrangement inequality are in [[olympiad-algebra-2/classical-inequalities]], and further techniques — sums of squares, substitution, homogenising — in [[olympiad-algebra-2/inequality-techniques]]. Completing the square to find the vertex of a parabola is used again in [[olympiad-algebra-1/competition-graphs]], and the school method is in [[quadratics/completing-the-square]].

::: summary
- Every square is $\ge 0$, and a sum of squares is $0$ only when every square is $0$ ([[#thm-square]]).
- To prove $A \ge B$, write $A - B$ as a sum of squares; equality holds when every square is $0$. In particular $a^2 + b^2 \ge 2ab$ ([[#thm-two-squares]]).
- Complete the square to find the smallest value of a quadratic, and check that the value is reached.
- **AM–GM**: for $a, b \ge 0$, $\frac{a + b}{2} \ge \sqrt{ab}$, with equality exactly when $a = b$ ([[#thm-amgm]]).
- Fixed sum: the product is largest when the numbers are equal. Fixed product: the sum is smallest when they are equal ([[#thm-fixed]]).
- AM–GM needs non-negative numbers, and a bound is a maximum or minimum only if equality can happen.
:::

## Exercises

::: exercise A minimum {level=1 check="4"}
Find the smallest value of $x^2 - 8x + 20$.
::: solution
$x^2 - 8x + 20 = (x - 4)^2 + 4 \ge 4$, with equality at $x = 4$. The smallest value is $4$.
:::
:::

::: exercise A first proof {level=1}
Prove that $a^2 + 9 \ge 6a$ for every real number $a$.
::: solution
$a^2 + 9 - 6a = (a - 3)^2 \ge 0$, so $a^2 + 9 \ge 6a$, with equality only at $a = 3$.
:::
:::

::: exercise A fixed weighted sum {level=2 check="6"}
Positive numbers $x$ and $y$ satisfy $2x + 3y = 12$. Find the largest possible value of $xy$.
::: hint
The sum of $2x$ and $3y$ is fixed.
:::
::: solution
**Idea:** apply AM–GM to the two numbers whose sum is fixed, $2x$ and $3y$.

By [[#thm-fixed]], $(2x)(3y) \le \frac{12^2}{4} = 36$, so $6xy \le 36$ and $xy \le 6$. Equality needs $2x = 3y = 6$, so $x = 3$, $y = 2$, which are positive: $xy = 6$ is reached. The largest value is $6$.
:::
:::

::: exercise Balancing two terms {level=2 check="4"}
Find the smallest value of $4x + \dfrac{1}{x}$ for $x > 0$.
::: solution
**Idea:** the product of the two terms is $4x \cdot \frac1x = 4$, a constant.

By AM–GM, $4x + \frac1x \ge 2\sqrt{4} = 4$, with equality when $4x = \frac1x$, so $x^2 = \frac14$, $x = \frac12$. The smallest value is $4$.
:::
:::

::: exercise Three products {level=2}
Prove that $(a + b)(b + c)(c + a) \ge 8abc$ for all positive numbers $a$, $b$, $c$.
::: hint
Apply AM–GM to each bracket and multiply.
:::
::: solution
**Idea:** three AM–GM inequalities, multiplied together — allowed because everything is positive.

$a + b \ge 2\sqrt{ab}$, $b + c \ge 2\sqrt{bc}$, $c + a \ge 2\sqrt{ca}$. All six sides are positive, so we may multiply:

$$
(a + b)(b + c)(c + a) \ge 8\sqrt{ab \cdot bc \cdot ca} = 8\sqrt{a^2 b^2 c^2} = 8abc.
$$

Equality needs $a = b$, $b = c$ and $c = a$, that is, $a = b = c$.
:::
:::

::: exercise A trap {level=3 check="5/2"}
Find the smallest value of $\dfrac{x^2 + 5}{\sqrt{x^2 + 4}}$ over all real $x$.
::: hint
Put $t = \sqrt{x^2 + 4}$, so $t \ge 2$. AM–GM suggests $2$ — can it be reached?
:::
::: solution
**Idea:** substitution turns this into $t + \frac1t$; but here equality in AM–GM cannot happen, so we need a different argument.

With $t = \sqrt{x^2 + 4}$, we have $x^2 + 5 = t^2 + 1$, so the expression is $\dfrac{t^2 + 1}{t} = t + \dfrac1t$, where $t \ge 2$ (since $x^2 \ge 0$).

AM–GM gives $t + \frac1t \ge 2$, but equality needs $t = 1$, which is not allowed. So $2$ is not the answer. Instead compare with the value at $t = 2$, which is $\frac52$:

$$
t + \frac1t - \frac52 = \frac{2t^2 - 5t + 2}{2t} = \frac{(2t - 1)(t - 2)}{2t} \ge 0 \quad\text{for } t \ge 2,
$$

because all three factors $2t - 1$, $t - 2$, $2t$ are $\ge 0$. So the expression is always $\ge \frac52$, with equality at $t = 2$, that is, $x = 0$. The smallest value is $\frac52$.
:::
:::

::: exercise Fourth powers {level=3}
Prove that $a^4 + b^4 + c^4 \ge abc(a + b + c)$ for all real numbers $a$, $b$, $c$.
::: hint
Use [[#ex-three-squares]] twice: first with $a^2, b^2, c^2$, then with $ab, bc, ca$.
:::
::: solution
**Idea:** the inequality $x^2 + y^2 + z^2 \ge xy + yz + zx$ from [[#ex-three-squares]] holds for all real $x, y, z$, so we can apply it to well-chosen numbers — twice.

With $x = a^2$, $y = b^2$, $z = c^2$:

$$
a^4 + b^4 + c^4 \ge a^2 b^2 + b^2 c^2 + c^2 a^2.
$$

With $x = ab$, $y = bc$, $z = ca$:

$$
a^2b^2 + b^2c^2 + c^2a^2 \ge ab \cdot bc + bc \cdot ca + ca \cdot ab = abc(b + c + a).
$$

Chaining the two gives $a^4 + b^4 + c^4 \ge abc(a + b + c)$.
:::
:::

::: exercise A product with a fixed sum {level=3}
Positive numbers $a$ and $b$ satisfy $a + b = 1$. Prove that $\left(1 + \dfrac1a\right)\left(1 + \dfrac1b\right) \ge 9$.
::: hint
Expand, use $a + b = 1$, and find the largest possible value of $ab$.
:::
::: solution
**Idea:** after expanding, everything depends on $ab$, and AM–GM bounds $ab$.

$$
\left(1 + \frac1a\right)\left(1 + \frac1b\right) = 1 + \frac1a + \frac1b + \frac{1}{ab} = 1 + \frac{a + b}{ab} + \frac{1}{ab} = 1 + \frac{2}{ab}.
$$

By [[#thm-fixed]], $ab \le \frac{1}{4}$, so $\frac{2}{ab} \ge 8$ and the expression is $\ge 9$. Equality holds when $a = b = \frac12$: $(1 + 2)(1 + 2) = 9$.
:::
:::

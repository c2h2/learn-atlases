Knowing AM–GM and Cauchy–Schwarz is like knowing the rules of chess: necessary, but not enough to win. Faced with

$$
abc \ge (a + b - c)(b + c - a)(c + a - b) \quad \text{for the sides } a, b, c \text{ of a triangle},
$$

none of the classical inequalities applies straight away. But after the substitution $a = y + z$, $b = z + x$, $c = x + y$ it becomes $(x + y)(y + z)(z + x) \ge 8xyz$ — three lines of AM–GM. The hard part of an inequality problem is usually the *preparation*: rewriting it so that a known tool fits, and then checking that nothing was lost on the way.

This chapter collects four preparations that come up again and again: writing a difference as a **sum of squares**, choosing a good **substitution**, **homogenising** so that a condition can be used or removed, and recognising a **convex function** so that Jensen's inequality applies.

## Sums of squares

The most basic method is still the one from [[olympiad-algebra-1/first-inequalities]]: to prove $A \ge B$, write $A - B$ as a sum of terms that are clearly non-negative — squares, or squares multiplied by positive quantities. The method has a name in the olympiad world: **SOS**, for "sum of squares".

::: example Completing several squares {#ex-sos-two}
Prove that $x^2 + y^2 + 1 \ge xy + x + y$ for all real $x$, $y$, and find when equality holds.
::: solution
**Idea:** the three products $xy$, $x \cdot 1$, $y \cdot 1$ suggest the three squares $(x - y)^2$, $(x - 1)^2$, $(y - 1)^2$.

$$
(x - y)^2 + (x - 1)^2 + (y - 1)^2 = 2x^2 + 2y^2 + 2 - 2xy - 2x - 2y.
$$

So $x^2 + y^2 + 1 - xy - x - y = \frac12\left[(x - y)^2 + (x - 1)^2 + (y - 1)^2\right] \ge 0$. Equality needs all three squares to be $0$: $x = y = 1$.
:::
:::

::: example Squares with positive weights {#ex-sos-weights}
Prove that $(x + y)(y + z)(z + x) \ge 8xyz$ for positive $x$, $y$, $z$.
::: solution
**Idea:** expand and look for squares multiplied by positive numbers. (AM–GM on each bracket also works; SOS shows the size of the gap.)

Expanding, $(x + y)(y + z)(z + x) = x^2y + x^2z + y^2x + y^2z + z^2x + z^2y + 2xyz$, and one can check that

$$
(x + y)(y + z)(z + x) - 8xyz = x(y - z)^2 + y(z - x)^2 + z(x - y)^2.
$$

Each term is a positive number times a square, so the difference is $\ge 0$, with equality only when $x = y = z$.
:::
:::

Not every inequality can be written as an obvious sum of squares, but sometimes ordering the variables shows the sign. The next theorem is the most famous example.

::: theorem Schur's inequality {#thm-schur}
For non-negative $a$, $b$, $c$,

$$
a(a - b)(a - c) + b(b - a)(b - c) + c(c - a)(c - b) \ge 0,
$$ {#eq-schur}

with equality when $a = b = c$, or when two of the numbers are equal and the third is $0$.
:::

::: proof
The expression is symmetric, so we may assume $a \ge b \ge c \ge 0$. Group the first two terms:

$$
a(a - b)(a - c) + b(b - a)(b - c) = (a - b)\left[a(a - c) - b(b - c)\right] = (a - b)\left[(a - b)(a + b - c)\right] = (a - b)^2(a + b - c).
$$

Since $a \ge c$, $a + b - c \ge b \ge 0$, so this part is $\ge 0$. The third term is $c(c - a)(c - b) = c(a - c)(b - c) \ge 0$, because both brackets are $\ge 0$. Adding, the whole expression is $\ge 0$. Equality needs $(a - b)^2(a + b - c) = 0$ and $c(a - c)(b - c) = 0$; checking the cases gives $a = b = c$, or $c = 0$ and $a = b$.
:::

With $p = a + b + c$, $q = ab + bc + ca$, $r = abc$, Schur's inequality [[#eq-schur]] expands to

$$
p^3 - 4pq + 9r \ge 0.
$$ {#eq-schur-pqr}

This form is handy when a condition fixes $p$: it gives a lower bound for $abc$ in terms of $ab + bc + ca$, something AM–GM cannot do.

::: warning A sum of squares must really be one
"$a^2 + b^2 - ab = (a - b)^2 + ab$" is a correct identity, but it does **not** prove $a^2 + b^2 \ge ab$ for all real $a$, $b$: the term $ab$ can be negative. Every term in an SOS proof must be a square, or a square times something whose sign you know under the conditions of the problem. (Here $a^2 + b^2 - ab = \left(a - \frac b2\right)^2 + \frac34 b^2$ works for all real numbers.)
:::

::: quiz
Which identity proves $a^3 + b^3 \ge a^2 b + ab^2$ for positive $a$, $b$?
- [x] $a^3 + b^3 - a^2b - ab^2 = (a + b)(a - b)^2$
- [ ] $a^3 + b^3 - a^2b - ab^2 = (a - b)^3$
- [ ] $a^3 + b^3 - a^2b - ab^2 = ab(a - b)^2$
::: solution
$a^3 + b^3 - a^2 b - ab^2 = a^2(a - b) - b^2(a - b) = (a - b)(a^2 - b^2) = (a + b)(a - b)^2$, which is $\ge 0$ when $a + b > 0$. The cube $(a - b)^3$ can be negative, and the third identity is simply false (try $a = 2$, $b = 1$: $3$ against $2$).
:::
:::

## Substitution

A good substitution removes a condition, or makes the structure of an inequality visible. Two kinds are especially common.

**Symmetric shifts.** If $x + y$ is fixed, say $x + y = 2$, put $x = 1 + t$, $y = 1 - t$. Odd powers of $t$ cancel in symmetric expressions, and what remains is often clearly smallest at $t = 0$. For example, if $x + y = 2$ then

$$
x^4 + y^4 = (1 + t)^4 + (1 - t)^4 = 2 + 12t^2 + 2t^4 \ge 2,
$$

with equality exactly when $t = 0$, that is, $x = y = 1$.

::: widget plot
f: (1 + x)^4 + (1 - x)^4; 2 + 12x^2; 2
x: -1.5, 1.5
y: 0, 30
labels: (1+t)^4 + (1-t)^4; 2 + 12t^2; 2
caption: The symmetric shift in pictures, with $t$ on the horizontal axis. The odd powers of $t$ cancel, so the graph is symmetric about $t = 0$ and lies above the parabola $2 + 12t^2$, which lies above the line $2$. All three touch only at $t = 0$, the equality case $x = y = 1$.
:::

Why does this work so often? A symmetric expression in $x$ and $y$ does not change when $x$ and $y$ are swapped, which in the new variable means replacing $t$ by $-t$. So the expression is an **even** function of $t$: only even powers $t^2, t^4, \dots$ survive. If their coefficients are positive, the minimum is at $t = 0$, where the two variables are equal. When a coefficient is negative, the shift still helps: it reduces a problem in two variables to a problem about one even function.

**Triangle sides.** The condition "$a$, $b$, $c$ are the sides of a triangle" consists of three inequalities, which are awkward to use. A substitution turns them into the simple condition "three positive numbers".

::: theorem Ravi substitution {#thm-ravi}
Positive numbers $a$, $b$, $c$ are the sides of a triangle (that is, $a < b + c$, $b < c + a$, $c < a + b$) if and only if there are positive numbers $x$, $y$, $z$ with

$$
a = y + z, \qquad b = z + x, \qquad c = x + y.
$$
:::

::: proof
If $a = y + z$, $b = z + x$, $c = x + y$ with $x, y, z > 0$, then $b + c - a = 2x > 0$, and similarly for the other two inequalities. Conversely, if $a$, $b$, $c$ are sides of a triangle, put

$$
x = \frac{b + c - a}{2}, \qquad y = \frac{c + a - b}{2}, \qquad z = \frac{a + b - c}{2}.
$$

These are positive by the triangle inequalities, and $y + z = \frac{2a}{2} = a$, $z + x = b$, $x + y = c$.
:::

::: intuition Tangent lengths
Draw the incircle of the triangle. From each corner, the two tangents to the incircle have equal length; call these lengths $x$, $y$, $z$ at the corners opposite $a$, $b$, $c$. Each side is made of two tangent pieces from its two ends, so $a = y + z$, $b = z + x$, $c = x + y$. The Ravi substitution is just a name for these lengths.
:::

::: example A triangle inequality {#ex-ravi}
Prove that for the sides $a$, $b$, $c$ of a triangle, $abc \ge (a + b - c)(b + c - a)(c + a - b)$.
::: solution
**Idea:** the brackets on the right are exactly $2z$, $2x$, $2y$ in the Ravi substitution.

With $a = y + z$, $b = z + x$, $c = x + y$ ([[#thm-ravi]]): $a + b - c = 2z$, $b + c - a = 2x$, $c + a - b = 2y$. The inequality becomes

$$
(y + z)(z + x)(x + y) \ge 8xyz,
$$

which is [[#ex-sos-weights]]. Equality holds when $x = y = z$, that is, for an equilateral triangle.
:::
:::

## Homogenising

::: definition Homogeneous expression {#def-homogeneous}
An expression $f(a, b, c)$ is **homogeneous of degree $d$** if $f(ta, tb, tc) = t^d f(a, b, c)$ for every $t > 0$: multiplying every variable by $t$ multiplies the expression by $t^d$. For a polynomial this means every term has total degree $d$; for example $a^2 + bc$ is homogeneous of degree $2$ and $\frac{a}{b + c}$ of degree $0$.
:::

An inequality $f \ge g$ where $f$ and $g$ are homogeneous of the same degree is unchanged when all the variables are scaled. That gives two opposite moves.

::: theorem Normalising and homogenising {#thm-normalise}
Let $f$ and $g$ be homogeneous of the same degree $d$ in positive variables $a$, $b$, $c$.

1. **Normalising.** If $f \ge g$ holds whenever $a + b + c = 1$, it holds for all positive $a$, $b$, $c$. (Any other homogeneous condition of positive degree, such as $abc = 1$, can be used in the same way.)
2. **Homogenising.** Conversely, an inequality under a condition such as $a + b + c = 1$ can be turned into a homogeneous one by multiplying terms by suitable powers of $a + b + c$, which equals $1$.
:::

::: proof
1. Given positive $a$, $b$, $c$, let $s = a + b + c$ and $t = \frac1s$. The numbers $ta$, $tb$, $tc$ have sum $1$, so $f(ta, tb, tc) \ge g(ta, tb, tc)$, that is, $t^d f(a, b, c) \ge t^d g(a, b, c)$. Dividing by $t^d > 0$ gives $f(a, b, c) \ge g(a, b, c)$.
2. Multiplying a term by $(a + b + c)^k = 1$ does not change its value under the condition, so the new inequality is equivalent to the old one there; choosing each $k$ so that every term has the same degree makes it homogeneous.
:::

::: example Using a condition {#ex-homogenise}
Positive numbers $a$, $b$, $c$ satisfy $a + b + c = 1$. Prove that $ab + bc + ca \le \frac13$.
::: solution
**Idea:** the left side has degree $2$ and the right side degree $0$; homogenise by replacing $\frac13$ with $\frac{(a + b + c)^2}{3}$.

Under the condition the inequality is equivalent to $3(ab + bc + ca) \le (a + b + c)^2$, that is,

$$
3(ab + bc + ca) \le a^2 + b^2 + c^2 + 2(ab + bc + ca) \iff ab + bc + ca \le a^2 + b^2 + c^2,
$$

which is $\frac12\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right] \ge 0$. Equality holds when $a = b = c = \frac13$.
:::
:::

::: example A condition from Schur {#ex-schur-use}
Positive numbers $a$, $b$, $c$ satisfy $a + b + c = 3$. Prove that $abc \ge \frac{4(ab + bc + ca) - 9}{3}$.
::: solution
**Idea:** a lower bound for $abc$ points to Schur in the form [[#eq-schur-pqr]].

With $p = 3$, Schur gives $27 - 12q + 9r \ge 0$, so $9r \ge 12q - 27$ and $r \ge \frac{4q - 9}{3}$, which is the claim. Equality holds at $a = b = c = 1$: $1 \ge \frac{12 - 9}{3} = 1$.

Notice how the condition $p = 3$ turned a homogeneous inequality of degree $3$ into one with terms of degrees $3$, $2$ and $0$: that is homogenising in reverse.
:::
:::

::: warning Check the degrees
Before scaling the variables, check that both sides really have the same degree. "$a + b + c \ge 3$" is not homogeneous — it is false for $a = b = c = \frac12$ — and it cannot be normalised. Under the condition $abc = 1$ it is true (by AM–GM), and its homogeneous form is $a + b + c \ge 3\sqrt[3]{abc}$.
:::

## Convex functions and Jensen's inequality

::: definition Convex function {#def-convex}
A function $f$ is **convex** on an interval $I$ if for all $x$, $y$ in $I$ and all $\lambda$ with $0 \le \lambda \le 1$,

$$
f(\lambda x + (1 - \lambda)y) \le \lambda f(x) + (1 - \lambda) f(y).
$$

Geometrically: the chord between any two points of the graph lies on or above the graph. If the inequality goes the other way, $f$ is **concave**.
:::

::: widget plot
f: x^2; (p + q)x - p q
sliders: p=-1:-3:3:0.25; q=2:-3:3:0.25
x: -3.5, 3.5
y: -2, 12
labels: y = x^2; \text{chord}
caption: The chord of $y = x^2$ between $x = p$ and $x = q$ is the line $y = (p + q)x - pq$. Move $p$ and $q$: between them the chord always lies above the parabola. That is convexity, and Jensen's inequality says the same for averages of several points.
:::

From calculus there is a practical test: if $f''(x) \ge 0$ on $I$, then $f$ is convex on $I$; if $f''(x) \le 0$, it is concave. So $x^2$, $e^x$, $\frac1x$ (for $x > 0$) and $\tan x$ (on $0 < x < \frac\pi2$) are convex, while $\sqrt x$, $\ln x$ and $\sin x$ (on $0 \le x \le \pi$) are concave. See [[differentiation/stationary-points]] for second derivatives.

::: theorem Jensen's inequality {#thm-jensen}
If $f$ is convex on $I$, then for $x_1, \dots, x_n$ in $I$ and weights $\lambda_1, \dots, \lambda_n \ge 0$ with $\lambda_1 + \dots + \lambda_n = 1$,

$$
f(\lambda_1 x_1 + \dots + \lambda_n x_n) \le \lambda_1 f(x_1) + \dots + \lambda_n f(x_n).
$$

In particular, with equal weights, $f\left(\dfrac{x_1 + \dots + x_n}{n}\right) \le \dfrac{f(x_1) + \dots + f(x_n)}{n}$. For a concave $f$ the inequalities are reversed.
:::

::: proof
By induction on $n$. For $n = 1$ it is an equality, and $n = 2$ is the definition of convexity. Suppose it holds for $n - 1$ points, and take $n$ points with weights $\lambda_i$. If $\lambda_n = 1$, all other weights are $0$ and there is nothing to prove. Otherwise put $\mu = 1 - \lambda_n > 0$ and

$$
m = \frac{\lambda_1}{\mu} x_1 + \dots + \frac{\lambda_{n-1}}{\mu} x_{n-1},
$$

a weighted average of $n - 1$ points (the weights $\frac{\lambda_i}{\mu}$ add up to $1$), so $m$ lies in $I$. Then $\lambda_1 x_1 + \dots + \lambda_n x_n = \mu m + \lambda_n x_n$, and by convexity and then the induction hypothesis,

$$
f(\mu m + \lambda_n x_n) \le \mu f(m) + \lambda_n f(x_n) \le \mu \sum_{i<n} \frac{\lambda_i}{\mu} f(x_i) + \lambda_n f(x_n) = \sum_{i=1}^{n} \lambda_i f(x_i).
$$
:::

Jensen's inequality contains AM–GM: $\ln$ is concave, so $\ln\frac{x_1 + \dots + x_n}{n} \ge \frac{\ln x_1 + \dots + \ln x_n}{n} = \ln\sqrt[n]{x_1\cdots x_n}$, and exponentiating gives [[olympiad-algebra-2/classical-inequalities#thm-amgm]]. In the same way, the convexity of $x^2$ gives the inequality between the quadratic and the arithmetic mean, and with unequal weights Jensen gives weighted AM–GM. One theorem about convex functions contains most of the means inequalities of the previous chapter.

::: example Sines in a triangle {#ex-jensen-sin}
Prove that for the angles $A$, $B$, $C$ of a triangle, $\sin A + \sin B + \sin C \le \dfrac{3\sqrt3}{2}$.
::: solution
**Idea:** $\sin$ is concave on $[0, \pi]$, and the angles have a fixed sum $\pi$.

$(\sin x)'' = -\sin x \le 0$ on $[0, \pi]$, so $\sin$ is concave there. By [[#thm-jensen]] (reversed, equal weights),

$$
\frac{\sin A + \sin B + \sin C}{3} \le \sin\frac{A + B + C}{3} = \sin\frac{\pi}{3} = \frac{\sqrt3}{2}.
$$

Multiplying by $3$ gives the result, with equality for the equilateral triangle.
:::
:::

::: example A sum of fractions {#ex-jensen-frac}
Positive numbers $a$, $b$, $c$ satisfy $a + b + c = 3$. Prove that $\dfrac{1}{1 + a} + \dfrac{1}{1 + b} + \dfrac{1}{1 + c} \ge \dfrac32$.
::: solution
**Idea:** each term is the same function of one variable, and that function is convex.

Let $f(x) = \frac{1}{1 + x}$. Then $f''(x) = \frac{2}{(1 + x)^3} > 0$ for $x > -1$, so $f$ is convex on $(0, \infty)$. By Jensen,

$$
f(a) + f(b) + f(c) \ge 3 f\left(\frac{a + b + c}{3}\right) = 3f(1) = \frac32,
$$

with equality when $a = b = c = 1$.
:::
:::

::: warning Convex on which interval?
Jensen's inequality needs $f$ to be convex on an interval that contains **all** the values used. $\sin$ is concave on $[0, \pi]$ but not on $[0, 2\pi]$; $\frac1x$ is convex on $(0, \infty)$ but not on the whole real line. Also mind the direction: convex functions give "$\le$" for $f$ of the average, concave ones "$\ge$".
:::

::: quiz
Which of these functions is concave on $(0, \infty)$?
- [ ] $x^3$
- [x] $\sqrt x$
- [ ] $\frac1x$
- [ ] $e^x$
::: solution
$(\sqrt x)'' = -\frac14 x^{-3/2} < 0$, so $\sqrt x$ is concave. The others have positive second derivatives on $(0, \infty)$: $6x$, $\frac{2}{x^3}$ and $e^x$.
:::
:::

::: history
The inequality of [[#thm-schur]] is named after Issai Schur, one of the great algebraists of the early twentieth century. Johan Jensen, a Danish engineer at the Copenhagen telephone company who did mathematics in his spare time, published his paper on convex functions and inequalities between means in *Acta Mathematica* in 1906. The book *Inequalities* by G. H. Hardy, J. E. Littlewood and G. Pólya (1934) gathered these and many other results into one theory, and the techniques of this chapter are still those of that book.
:::

::: remark Which preparation?
A rough guide for a new inequality, in the order to try things:

1. **Find the equality case** first, by trying equal variables and extreme ones (a variable $0$, two variables equal). It tells you which tools are possible: AM–GM and Jensen with equal weights need equality at equal variables, and Schur also allows the case "two equal, one zero".
2. If there is a **condition**, decide whether to use it to homogenise, or to remove it by a substitution (triangle sides, a fixed sum).
3. If the expression is a **sum of the same function** of each variable, test that function for convexity.
4. If nothing fits, **expand** and try to write the difference as a sum of squares. It is slow, but it almost never fails for polynomial inequalities of low degree.
:::

::: application Convexity in economics and data
Convexity is everywhere in applied mathematics. A risk-averse investor is modelled by a concave "utility" function, and Jensen's inequality then says that a certain amount is worth more to them than a gamble with the same average outcome. In statistics and machine learning, fitting a model often means minimising a convex function, and convexity guarantees that the lowest point found by a computer is the true minimum, not just a dip.
:::

## Where this leads

The techniques combine with the classical inequalities of [[olympiad-algebra-2/classical-inequalities]], and the last chapter, [[olympiad-algebra-2/algebra-problem-solving]], adds the **tangent line trick**, which handles sums like $\sum f(a)$ when $f$ is not convex. Convexity is also the key idea of optimisation in economics and machine learning, where convex problems are exactly those with no false minima; the calculus background is in [[differentiation/optimisation]].

::: summary
- **SOS**: write $A - B$ as a sum of squares, each possibly multiplied by a known non-negative factor; equality when every square is $0$.
- **Schur**: $\sum a(a - b)(a - c) \ge 0$ for non-negative $a, b, c$ ([[#thm-schur]]); in symmetric form $p^3 - 4pq + 9r \ge 0$.
- **Substitution**: symmetric shifts $x = 1 + t$, $y = 1 - t$ for a fixed sum; the **Ravi substitution** $a = y + z$, $b = z + x$, $c = x + y$ turns triangle sides into free positive variables ([[#thm-ravi]]).
- **Homogeneous** inequalities can be normalised (e.g. to $a + b + c = 1$); inequalities with a condition can be homogenised by multiplying by powers of it ([[#thm-normalise]]).
- **Jensen**: for convex $f$, $f$ of an average is at most the average of $f$ ([[#thm-jensen]]); reversed for concave $f$. Test convexity with $f'' \ge 0$, on an interval containing all the values.
:::

## Exercises

::: exercise Three squares {level=1}
Prove that $a^2 + b^2 + c^2 + 3 \ge 2(a + b + c)$ for all real $a$, $b$, $c$.
::: solution
**Idea:** each variable gives its own square. $a^2 + b^2 + c^2 + 3 - 2a - 2b - 2c = (a - 1)^2 + (b - 1)^2 + (c - 1)^2 \ge 0$, with equality at $a = b = c = 1$.
:::
:::

::: exercise Symmetric shift {level=1 check="8"}
Real numbers $x$ and $y$ satisfy $x + y = 4$. Find the smallest value of $x^2 + y^2$.
::: solution
**Idea:** put $x = 2 + t$, $y = 2 - t$. Then $x^2 + y^2 = (2 + t)^2 + (2 - t)^2 = 8 + 2t^2 \ge 8$, with equality at $t = 0$, $x = y = 2$. The smallest value is $8$.
:::
:::

::: exercise Cubes with a fixed sum {level=2}
Non-negative $x$, $y$ satisfy $x + y = 2$. Prove that $x^3 + y^3 \ge 2$.
::: solution
**Idea:** symmetric shift. With $x = 1 + t$, $y = 1 - t$ (where $-1 \le t \le 1$):

$$
x^3 + y^3 = (1 + t)^3 + (1 - t)^3 = 2 + 6t^2 \ge 2,
$$

because the odd powers of $t$ cancel. Equality at $t = 0$, $x = y = 1$.
:::
:::

::: exercise Convex sum {level=2 check="100/3"}
Positive numbers $a$, $b$, $c$ satisfy $a + b + c = 1$. Find the smallest value of $\left(a + \frac1a\right)^2 + \left(b + \frac1b\right)^2 + \left(c + \frac1c\right)^2$.
::: hint
Check that $f(x) = \left(x + \frac1x\right)^2$ is convex for $x > 0$.
:::
::: solution
**Idea:** Jensen with $f(x) = \left(x + \frac1x\right)^2 = x^2 + 2 + \frac{1}{x^2}$.

$f''(x) = 2 + \frac{6}{x^4} > 0$, so $f$ is convex on $(0, \infty)$. By Jensen,

$$
f(a) + f(b) + f(c) \ge 3f\left(\tfrac13\right) = 3\left(\tfrac13 + 3\right)^2 = 3 \cdot \frac{100}{9} = \frac{100}{3},
$$

with equality at $a = b = c = \frac13$. The smallest value is $\frac{100}{3}$.
:::
:::

::: exercise Triangle fractions {level=2}
Prove that for the sides $a$, $b$, $c$ of a triangle, $\dfrac{a}{b + c - a} + \dfrac{b}{c + a - b} + \dfrac{c}{a + b - c} \ge 3$.
::: solution
**Idea:** the denominators are $2x$, $2y$, $2z$ in the Ravi substitution.

With $a = y + z$, $b = z + x$, $c = x + y$ and $x, y, z > 0$, the sum is

$$
\frac{y + z}{2x} + \frac{z + x}{2y} + \frac{x + y}{2z} = \frac12\left[\left(\frac yx + \frac xy\right) + \left(\frac zx + \frac xz\right) + \left(\frac zy + \frac yz\right)\right].
$$

Each bracket is a number plus its reciprocal, so it is $\ge 2$; the sum is $\ge \frac12 \cdot 6 = 3$, with equality when $x = y = z$ (an equilateral triangle).
:::
:::

::: exercise Homogenise {level=2}
Positive $a$, $b$, $c$ satisfy $a + b + c = 3$. Prove that $ab + bc + ca \le 3$.
::: solution
**Idea:** replace $3$ by $\frac{(a + b + c)^2}{3}$, which is equal to it under the condition. The inequality becomes $3(ab + bc + ca) \le (a + b + c)^2$, which is $ab + bc + ca \le a^2 + b^2 + c^2$, which holds as in [[#ex-homogenise]]. Equality at $a = b = c = 1$.
:::
:::

::: exercise Four terms {level=3}
Prove that $x^4 + y^4 + 8 \ge 8xy$ for all real $x$, $y$. When does equality hold?
::: hint
Write $8 = 4 + 4$ and use AM–GM on four terms.
:::
::: solution
**Idea:** choose the split of $8$ so that the equality case of AM–GM is reachable; four terms whose product is $16x^4y^4$ give a fourth root of $2|xy|$.

By AM–GM on $x^4$, $y^4$, $4$, $4$:

$$
x^4 + y^4 + 4 + 4 \ge 4\sqrt[4]{16x^4y^4} = 8|xy| \ge 8xy.
$$

Equality needs $x^4 = y^4 = 4$ and $xy \ge 0$: $x = y = \sqrt2$ or $x = y = -\sqrt2$.
:::
:::

::: exercise Tangents in an acute triangle {level=3}
Prove that in an acute-angled triangle, $\tan A + \tan B + \tan C \ge 3\sqrt3$.
::: solution
**Idea:** $\tan$ is convex on $\left(0, \frac\pi2\right)$, the interval that contains all three angles of an acute triangle.

$(\tan x)' = \sec^2 x$ and $(\tan x)'' = 2\sec^2 x \tan x > 0$ for $0 < x < \frac\pi2$, so $\tan$ is convex there. By Jensen,

$$
\tan A + \tan B + \tan C \ge 3\tan\frac{A + B + C}{3} = 3\tan\frac\pi3 = 3\sqrt3,
$$

with equality for the equilateral triangle. (The condition "acute" is needed: with an obtuse angle one tangent is negative and Jensen on $(0, \frac\pi2)$ does not apply.)
:::
:::

::: exercise A consequence of Schur {level=3}
Positive $a$, $b$, $c$ satisfy $a + b + c = 1$. Prove that $a^2 + b^2 + c^2 + 9abc \ge 2(ab + bc + ca)$.
::: hint
Write everything with $p = a + b + c = 1$, $q = ab + bc + ca$ and $r = abc$, and compare with [[#eq-schur-pqr]].
:::
::: solution
**Idea:** in symmetric form the inequality is exactly Schur.

Since $a^2 + b^2 + c^2 = p^2 - 2q = 1 - 2q$, the inequality reads $1 - 2q + 9r \ge 2q$, that is, $1 - 4q + 9r \ge 0$. Schur's inequality in the form [[#eq-schur-pqr]] with $p = 1$ says precisely $1 - 4q + 9r \ge 0$. Equality holds at $a = b = c = \frac13$ (check: $\frac13 + \frac13 = \frac23$), and also in the limit when one variable tends to $0$ and the other two to $\frac12$.
:::
:::

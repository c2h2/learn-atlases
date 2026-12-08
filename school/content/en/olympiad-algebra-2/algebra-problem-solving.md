In an exercise at the end of a chapter you know which tool to use: it is the one the chapter was about. In a competition you do not. A problem says "real numbers $x$, $y$, $z$ satisfy $x + y + z = 6$, $x^2 + y^2 + z^2 = 14$ and $x^3 + y^3 + z^3 = 36$; find them", and nothing tells you that this is really a question about the roots of a cubic. Recognising that — choosing the right point of view — is most of the work.

This last chapter is about that choice. It brings together the tools of the course and shows them on mixed problems, organised not by topic but by **strategy**: experiment first, look for symmetry, compare with something simpler, compare coefficients, and write a complete solution. No strategy is guaranteed to work; what helps is having several ready, knowing the signs that suggest each one, and being willing to drop one that is going nowhere.

## Experiment, guess, prove

The first strategy is the most underrated, because it feels like not doing mathematics at all: **try small cases**. Compute, list, tabulate, and look for a pattern. A guess is not a proof, but it tells you what to prove, and the proof is usually much easier when you know where it is going.

::: example A product that telescopes {#ex-product}
Find a formula for $\left(1 - \dfrac{1}{2^2}\right)\left(1 - \dfrac{1}{3^2}\right)\cdots\left(1 - \dfrac{1}{n^2}\right)$ for $n \ge 2$.
::: solution
**Experiment.** Call the product $Q_n$. Then $Q_2 = \frac34$, $Q_3 = \frac34 \cdot \frac89 = \frac23 = \frac46$, $Q_4 = \frac23 \cdot \frac{15}{16} = \frac58$. Written as $\frac34, \frac46, \frac58$, the pattern suggests $Q_n = \frac{n + 1}{2n}$.

**Prove.** Factorise each bracket: $1 - \frac{1}{k^2} = \frac{(k - 1)(k + 1)}{k \cdot k}$. So

$$
Q_n = \frac{1 \cdot 3}{2 \cdot 2} \cdot \frac{2 \cdot 4}{3 \cdot 3} \cdot \frac{3 \cdot 5}{4 \cdot 4} \cdots \frac{(n - 1)(n + 1)}{n \cdot n}.
$$

The numerators are $1 \cdot 2 \cdots (n - 1)$ times $3 \cdot 4 \cdots (n + 1)$, and the denominators are $2 \cdot 3 \cdots n$ twice. Cancelling, $Q_n = \frac{1}{n} \cdot \frac{n + 1}{2} = \frac{n + 1}{2n}$. (An induction proof works too: $Q_{n+1} = \frac{n + 1}{2n} \cdot \frac{n(n + 2)}{(n + 1)^2} = \frac{n + 2}{2(n + 1)}$.)
:::
:::

::: example Guessing a polynomial {#ex-difference}
Find all polynomials $P$ with $P(x + 1) - P(x) = 2x + 1$ for all real $x$ and $P(0) = 0$.
::: solution
**Experiment.** Putting $x = 0, 1, 2, \dots$: $P(1) = P(0) + 1 = 1$, $P(2) = 1 + 3 = 4$, $P(3) = 4 + 5 = 9$. The values are squares, which suggests $P(x) = x^2$; and indeed $(x + 1)^2 - x^2 = 2x + 1$.

**Prove there is nothing else.** Let $P$ be any solution and $Q(x) = P(x) - x^2$. Then $Q(x + 1) - Q(x) = 0$ for all $x$, so $Q(0) = Q(1) = Q(2) = \dots$, and $Q(0) = 0$. So the polynomial $Q$ has infinitely many roots $0, 1, 2, \dots$, which forces $Q = 0$ by [[#cor-infinitely-many]] below. Hence $P(x) = x^2$ is the only solution.
:::
:::

::: corollary A polynomial with infinitely many roots {#cor-infinitely-many}
A polynomial that has infinitely many roots is the zero polynomial. Consequently, two polynomials that agree at infinitely many points are equal, and so have the same coefficients.
:::

::: proof
A non-zero polynomial of degree $n$ has at most $n$ roots ([[olympiad-algebra-2/polynomials-and-roots#thm-at-most-n]]). For the second part, apply the first to the difference of the two polynomials.
:::

::: warning A pattern is not a proof
A pattern found from a few cases can fail. Join $n$ points on a circle in every possible way, with no three chords meeting at a point; the circle is cut into $1, 2, 4, 8, 16$ regions for $n = 1, \dots, 5$, but into $31$, not $32$, for $n = 6$. Every guess must be followed by a proof — by induction, by an identity, or by a theorem — and a competition solution that says "the pattern continues" scores nothing for that step.
:::

## Symmetry and symmetric functions

When an expression or a system does not change when the variables are swapped, it is **symmetric**, and it can be expressed through the sums of Vieta's formulas. Then the problem becomes a problem about the roots of a single polynomial.

::: definition Symmetric polynomial {#def-symmetric}
A polynomial in $x_1, \dots, x_n$ is **symmetric** if it is unchanged by every reordering of the variables. In two variables the basic symmetric polynomials are $s = x + y$ and $p = xy$; in three, $e_1 = x + y + z$, $e_2 = xy + yz + zx$ and $e_3 = xyz$.
:::

::: theorem Symmetric polynomials in two variables {#thm-symmetric}
Every symmetric polynomial in $x$ and $y$ can be written as a polynomial in $s = x + y$ and $p = xy$. In particular the power sums $t_k = x^k + y^k$ satisfy

$$
t_0 = 2, \qquad t_1 = s, \qquad t_k = s\,t_{k-1} - p\,t_{k-2} \quad (k \ge 2).
$$ {#eq-power-sums}
:::

::: proof
First the recurrence: $(x + y)(x^{k-1} + y^{k-1}) = x^k + y^k + xy(x^{k-2} + y^{k-2})$, so $s\,t_{k-1} = t_k + p\,t_{k-2}$. By induction every $t_k$ is a polynomial in $s$ and $p$.

Now let $F$ be symmetric. Its terms come in pairs: if $c\,x^a y^b$ appears with $a > b$, then so does $c\,x^b y^a$, with the same coefficient (swap $x$ and $y$); terms with $a = b$ are on their own. A pair gives $c(x^a y^b + x^b y^a) = c\,(xy)^b (x^{a-b} + y^{a-b}) = c\,p^b\,t_{a-b}$, and a single term gives $c\,x^a y^a = c\,p^a$. Each is a polynomial in $s$ and $p$, so their sum $F$ is too.
:::

The same is true in any number of variables (with $e_1, e_2, \dots$), and for three variables the most used formulas are

$$
x^2 + y^2 + z^2 = e_1^2 - 2e_2, \qquad x^3 + y^3 + z^3 = e_1^3 - 3e_1e_2 + 3e_3.
$$ {#eq-three}

::: example Fifth powers {#ex-fifth}
Real numbers $x$, $y$ satisfy $x + y = 3$ and $xy = 1$. Find $x^5 + y^5$.
::: solution
**Idea:** do not solve for $x$ and $y$ (they are $\frac{3 \pm \sqrt5}{2}$); use the recurrence [[#eq-power-sums]] with $s = 3$, $p = 1$: $t_k = 3t_{k-1} - t_{k-2}$.

$$
t_0 = 2, \quad t_1 = 3, \quad t_2 = 7, \quad t_3 = 18, \quad t_4 = 47, \quad t_5 = 3 \cdot 47 - 18 = 123.
$$

So $x^5 + y^5 = 123$.
:::
:::

::: example A symmetric system {#ex-system}
Solve $x + y + z = 6$, $x^2 + y^2 + z^2 = 14$, $x^3 + y^3 + z^3 = 36$.
::: solution
**Idea:** the system is symmetric, so find $e_1$, $e_2$, $e_3$; then $x$, $y$, $z$ are the roots of $t^3 - e_1t^2 + e_2t - e_3$.

$e_1 = 6$. By [[#eq-three]], $14 = 36 - 2e_2$, so $e_2 = 11$; and $36 = 216 - 3 \cdot 6 \cdot 11 + 3e_3 = 18 + 3e_3$, so $e_3 = 6$. By Vieta, $x$, $y$, $z$ are the three roots of

$$
t^3 - 6t^2 + 11t - 6 = (t - 1)(t - 2)(t - 3).
$$

So $\{x, y, z\} = \{1, 2, 3\}$: the solutions are the six orderings of $1, 2, 3$. (Check: $1 + 4 + 9 = 14$ and $1 + 8 + 27 = 36$.)
:::
:::

::: widget plot
f: x^3 - 6x^2 + 11x - 6
x: 0, 4
y: -3, 3
points: 1,0; 2,0; 3,0
labels: t^3 - 6t^2 + 11t - 6
caption: The cubic of [[#ex-system]], with $t$ on the horizontal axis. Its three roots are the three unknowns of the system. The system has six solutions $(x, y, z)$, but they are all the same set of roots in different orders — symmetry reduced six answers to one polynomial.
:::

::: quiz
If $a + b = 4$ and $ab = 2$, what is $a^3 + b^3$?
- [ ] $64$
- [x] $40$
- [ ] $56$
- [ ] $24$
::: solution
$a^3 + b^3 = (a + b)^3 - 3ab(a + b) = 64 - 24 = 40$. In the recurrence: $t_2 = 4 \cdot 4 - 2 \cdot 2 = 12$, $t_3 = 4 \cdot 12 - 2 \cdot 4 = 40$.
:::
:::

## Comparing with something simpler

Many inequalities of the form $f(a) + f(b) + f(c) \ge \text{constant}$, under a condition like $a + b + c = 3$, can be proved one variable at a time: replace each $f(a)$ by something simpler that is never bigger, and whose sum is easy. When $f$ is convex, Jensen's inequality does this; when it is not, a **tangent line** often still works.

::: lemma Tangent line trick {#lem-tangent}
Suppose $f(x) \ge mx + k$ for every $x$ in an interval $I$. Then for $x_1, \dots, x_n$ in $I$ with $x_1 + \dots + x_n = S$,

$$
f(x_1) + \dots + f(x_n) \ge mS + nk.
$$

The best choice of the line $y = mx + k$ is the tangent to $f$ at the expected equality point $x = \frac{S}{n}$.
:::

::: proof
Add the $n$ inequalities $f(x_i) \ge mx_i + k$: the right sides add up to $m(x_1 + \dots + x_n) + nk = mS + nk$.
:::

The lemma is trivial; the skill is in choosing the line, and in proving the one-variable inequality $f(x) \ge mx + k$, which is usually a factorisation with a square in it — because the line touches the graph at the equality point.

::: example A non-convex sum {#ex-tangent}
Positive numbers $a$, $b$, $c$ satisfy $a + b + c = 3$. Prove that

$$
\frac{1}{1 + a^2} + \frac{1}{1 + b^2} + \frac{1}{1 + c^2} \ge \frac32.
$$
::: solution
**Idea:** equality should hold at $a = b = c = 1$. Jensen does not apply, because $f(x) = \frac{1}{1 + x^2}$ is not convex on $(0, 3)$ (its second derivative $\frac{6x^2 - 2}{(1 + x^2)^3}$ is negative for $x < \frac{1}{\sqrt3}$). Use the tangent line at $x = 1$ instead.

$f(1) = \frac12$ and $f'(x) = -\frac{2x}{(1 + x^2)^2}$, so $f'(1) = -\frac12$. The tangent at $x = 1$ is $y = \frac12 - \frac12(x - 1) = \frac{2 - x}{2}$. We claim $f(x) \ge \frac{2 - x}{2}$ for all $x \ge 0$. Multiplying by $2(1 + x^2) > 0$, this is

$$
2 \ge (2 - x)(1 + x^2) = 2 - x + 2x^2 - x^3 \iff x^3 - 2x^2 + x \ge 0 \iff x(x - 1)^2 \ge 0,
$$

which is true for $x \ge 0$. By [[#lem-tangent]],

$$
f(a) + f(b) + f(c) \ge \frac{2 - a}{2} + \frac{2 - b}{2} + \frac{2 - c}{2} = \frac{6 - 3}{2} = \frac32,
$$

with equality at $a = b = c = 1$. Notice the factor $(x - 1)^2$: it appears because the line touches the curve at $x = 1$.
:::
:::

::: widget plot
f: 1/(1 + x^2); (2 - x)/2
x: 0, 3.5
y: -0.8, 1.2
points: 1,0.5
labels: \frac{1}{1+x^2}; \frac{2-x}{2}
caption: The curve $y = \frac{1}{1 + x^2}$ and its tangent at $x = 1$. For every $x \ge 0$ the curve stays on or above the line, even though the curve is not convex near $0$; that is all the proof of [[#ex-tangent]] needs. For negative $x$ the line goes above the curve, which is why positivity of $a$, $b$, $c$ matters.
:::

::: example Two classical tools together {#ex-two-tools}
Positive numbers $a$, $b$, $c$ satisfy $abc = 1$. Prove that $a^2 + b^2 + c^2 \ge a + b + c$.
::: solution
**Idea:** the two sides have different degrees; bridge them with the quadratic mean inequality, then use AM–GM and the condition $abc = 1$ to lower the degree.

By the chain of means (or Cauchy–Schwarz), $a^2 + b^2 + c^2 \ge \frac{(a + b + c)^2}{3} = (a + b + c) \cdot \frac{a + b + c}{3}$. By AM–GM, $\frac{a + b + c}{3} \ge \sqrt[3]{abc} = 1$. So

$$
a^2 + b^2 + c^2 \ge (a + b + c) \cdot 1 = a + b + c,
$$

with equality at $a = b = c = 1$. Both steps have their equality case at $a = b = c$, which is why chaining them loses nothing.
:::
:::

## Comparing coefficients

Two polynomials are equal exactly when their coefficients are equal ([[#cor-infinitely-many]]). So an equation between polynomials can be read coefficient by coefficient — and the leading term, the degree and the constant term usually say the most. A useful first step in any problem of the form "find all polynomials $P$ such that …" is to ask what the degree of $P$ can be: comparing the degrees of the two sides often limits the possibilities to one or two, and comparing leading coefficients then fixes the first coefficient. Substituting special values ($x = 0$, $x = 1$, roots of something in the equation) gives the remaining information.

::: example Squares inside and out {#ex-pxsquared}
Find all polynomials $P$ with real coefficients such that $P(x^2) = P(x)^2$ for all real $x$.
::: solution
**Idea:** compare degrees and the first two non-zero terms.

The zero polynomial works. Otherwise write $P(x) = ax^n + (\text{lower terms})$ with $a \ne 0$. The leading terms of $P(x^2)$ and $P(x)^2$ are $ax^{2n}$ and $a^2x^{2n}$, so $a = a^2$ and $a = 1$.

Suppose $P$ has a second non-zero term, and let the highest one be $bx^m$ with $m < n$, $b \ne 0$: $P(x) = x^n + bx^m + \dots$. Then

$$
P(x)^2 = x^{2n} + 2bx^{n+m} + (\text{terms of degree} < n + m), \qquad P(x^2) = x^{2n} + bx^{2m} + \dots
$$

In $P(x^2)$ every term has degree $2n$ or at most $2m$, and $2m < n + m < 2n$; so the coefficient of $x^{n+m}$ in $P(x^2)$ is $0$, while in $P(x)^2$ it is $2b \ne 0$. This is a contradiction, so $P$ has no second term: $P(x) = x^n$.

**Check.** $(x^2)^n = (x^n)^2$. The solutions are $P = 0$ and $P(x) = x^n$ for $n = 0, 1, 2, \dots$ (so $P = 1$ is included).
:::
:::

::: remark A checklist of strategies
When you meet an unfamiliar algebra problem, run through these questions.

1. **What kind of object is it?** A polynomial (think Vieta, remainders, comparing coefficients), an inequality (find the equality case first), a functional equation (substitute $0$, $1$, $y = x$), a sequence (compute terms, look for a recurrence or a period).
2. **Can I try small cases?** Compute, tabulate and guess before proving.
3. **Is there symmetry?** Use symmetric sums, assume an order such as $a \ge b \ge c$, or reduce to one polynomial's roots.
4. **Is there a simpler related problem?** Fewer variables, a special value, a tangent line, a known identity.
5. **Have I used every condition?** If a hypothesis has not been used, the solution is probably wrong — or the hypothesis is the key.
:::

## Writing a complete solution

At an olympiad, the written solution is what is marked, and marks are lost for gaps far more often than for wrong ideas. A complete solution to an algebra problem:

- states the **answer** clearly, at the start or the end;
- shows **why it works** (the check that a found function, number or polynomial really satisfies the conditions) **and** why there is **nothing else** (the argument that every solution has this form);
- for an extreme value, proves the **bound** and shows it is **attained**, with the equality case written out;
- treats **every case**, including the awkward ones: $x = 0$, equal variables, negative numbers, division by something that could be zero;
- says which theorem is used at each step and checks its hypotheses (positive numbers for AM–GM, convexity on the right interval for Jensen, real coefficients for conjugate roots).

::: example Repairing a solution {#ex-repair}
A student is asked for the smallest value of $x + \dfrac{4}{x}$ for $x \ge 3$ and writes: "By AM–GM, $x + \frac4x \ge 2\sqrt{4} = 4$, so the minimum is $4$." Find the mistake and write a complete solution.
::: solution
**The mistake.** The bound $x + \frac4x \ge 4$ is true, but equality in AM–GM needs $x = \frac4x$, that is, $x = 2$, which is not allowed. So $4$ is never reached, and it is not the minimum. The solution proved a bound but never showed that it is attained.

**A complete solution.** The expected minimum is at the end point $x = 3$, where the value is $3 + \frac43 = \frac{13}{3}$. For $x \ge 3$,

$$
x + \frac4x - \frac{13}{3} = \frac{3x^2 - 13x + 12}{3x} = \frac{(x - 3)(3x - 4)}{3x} \ge 0,
$$

because $x - 3 \ge 0$, $3x - 4 > 0$ and $3x > 0$. So $x + \frac4x \ge \frac{13}{3}$ for every allowed $x$, with equality at $x = 3$. **Answer:** the smallest value is $\frac{13}{3}$, attained at $x = 3$.

The repaired solution has both halves — the bound and the equality case — and the factor $(x - 3)$ in the numerator appears because we compared with the value at the expected minimum point, the same idea as the tangent line trick.
:::
:::

::: quiz
A solution of a functional equation finds, by substitutions, that $f(x) = 2x + 1$, and stops. What is missing?
- [ ] nothing: the substitutions prove the answer
- [x] a check that $f(x) = 2x + 1$ satisfies the equation for all $x$
- [ ] a proof that $f$ is continuous
- [ ] a graph of $f$
::: solution
Substitutions show that **if** a solution exists, it must be $2x + 1$. They do not show that $2x + 1$ is a solution. Without the check, the equation might have no solution at all, and the answer would be wrong.
:::
:::

::: application Problem solving beyond competitions
The habits of olympiad problem solving — experimenting before proving, looking for an invariant or a symmetry, checking boundary cases, writing an argument that someone else can verify — are exactly the habits of research mathematics, and of good engineering and programming. Many mathematicians, physicists and computer scientists say that olympiad problems were where they first learned to think about a question for days rather than minutes.
:::

::: history
The first International Mathematical Olympiad took place in Romania in 1959, with seven countries; it has been held every year since then except 1980, and today more than a hundred countries take part. George Pólya's book *How to Solve It* (1945) described the general strategies of problem solving — understand the problem, make a plan, carry it out, look back — and asked questions like "Do you know a related problem?" and "Can you solve a part of the problem?" that are the ancestors of the checklist in this chapter.
:::

## Where this leads

Each strategy here leads back to a chapter of the course: symmetric functions to [[olympiad-algebra-2/polynomials-and-roots]], tangent lines and the means to [[olympiad-algebra-2/classical-inequalities]] and [[olympiad-algebra-2/inequality-techniques]], substitutions to [[olympiad-algebra-2/functional-equations]], and experiments with terms to [[olympiad-algebra-2/recurrences]]. The same strategies in number theory, geometry and combinatorics are collected in [[olympiad-number-theory-2/nt-problem-solving]], [[olympiad-geometry-2/geometry-problem-solving]] and [[olympiad-combinatorics-2/combinatorics-problem-solving]].

::: summary
- **Experiment first**: compute small cases, guess a pattern, then prove it — a pattern alone is never a proof.
- A polynomial with infinitely many roots is zero, so polynomials that agree at infinitely many points are equal ([[#cor-infinitely-many]]).
- **Symmetric** expressions can be written through $s = x + y$, $p = xy$ (or $e_1, e_2, e_3$), and power sums obey $t_k = st_{k-1} - pt_{k-2}$ ([[#thm-symmetric]]). Symmetric systems become one polynomial's roots.
- **Tangent line trick**: if $f(x) \ge mx + k$ on the allowed interval, then $\sum f(x_i) \ge mS + nk$; take the tangent at the equality point ([[#lem-tangent]]).
- **Compare coefficients**: look at degrees, leading terms and the next non-zero term.
- A complete solution gives the answer, shows that it works, shows that nothing else works, proves bounds are attained, and treats every case.
:::

## Exercises

::: exercise Sum of cubes {level=1 check="80"}
Real numbers $x$ and $y$ satisfy $x + y = 5$ and $xy = 3$. Find $x^3 + y^3$.
::: solution
**Idea:** symmetric, so use $s$ and $p$. $x^3 + y^3 = s^3 - 3ps = 125 - 45 = 80$.
:::
:::

::: exercise A long product {level=1 check="101/200"}
Evaluate $\left(1 - \dfrac{1}{2^2}\right)\left(1 - \dfrac{1}{3^2}\right)\cdots\left(1 - \dfrac{1}{100^2}\right)$.
::: solution
By [[#ex-product]] with $n = 100$, the product is $\frac{101}{200}$.
:::
:::

::: exercise Zero sum {level=2 check="6"}
Real numbers $a$, $b$, $c$ satisfy $a + b + c = 0$ and $abc = 2$. Find $a^3 + b^3 + c^3$.
::: solution
**Idea:** [[#eq-three]] with $e_1 = 0$: $a^3 + b^3 + c^3 = 0 - 0 + 3e_3 = 3abc = 6$. (This is the identity $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$, whose right side is $0$ when $a + b + c = 0$.)
:::
:::

::: exercise Forced equality {level=2}
Real numbers $x$, $y$, $z$ satisfy $x + y + z = 3$ and $x^2 + y^2 + z^2 = 3$. Prove that $x = y = z = 1$.
::: solution
**Idea:** the equality case of an inequality. Compute a sum of squares:

$$
(x - 1)^2 + (y - 1)^2 + (z - 1)^2 = (x^2 + y^2 + z^2) - 2(x + y + z) + 3 = 3 - 6 + 3 = 0.
$$

A sum of squares of real numbers is $0$ only when each square is $0$, so $x = y = z = 1$.
:::
:::

::: exercise A difference equation {level=2 check="291"}
A polynomial $P$ satisfies $P(x + 1) - P(x) = 6x + 2$ for all real $x$, and $P(0) = 1$. Find $P(10)$.
::: hint
Try a quadratic $ax^2 + bx$, then argue as in [[#ex-difference]].
:::
::: solution
**Idea:** find one solution, then show that any other differs from it by a constant.

For $ax^2 + bx$: $a(2x + 1) + b = 2ax + (a + b)$. Matching $6x + 2$: $a = 3$, $b = -1$. If $P$ is any solution, $Q(x) = P(x) - (3x^2 - x)$ satisfies $Q(x + 1) = Q(x)$, so $Q$ takes the value $Q(0)$ at $0, 1, 2, \dots$; by [[#cor-infinitely-many]] $Q$ is constant, equal to $Q(0) = P(0) = 1$. So $P(x) = 3x^2 - x + 1$ and $P(10) = 300 - 10 + 1 = 291$.
:::
:::

::: exercise Another symmetric system {level=2}
Solve $x + y + z = 2$, $x^2 + y^2 + z^2 = 6$, $xyz = -2$.
::: solution
**Idea:** find $e_1$, $e_2$, $e_3$. $e_1 = 2$, $e_3 = -2$, and from [[#eq-three]], $6 = 4 - 2e_2$, so $e_2 = -1$. The unknowns are the roots of

$$
t^3 - 2t^2 - t + 2 = t^2(t - 2) - (t - 2) = (t - 2)(t - 1)(t + 1).
$$

So $\{x, y, z\} = \{-1, 1, 2\}$, in any of the six orders. Check: $-1 + 1 + 2 = 2$, $1 + 1 + 4 = 6$, $(-1)(1)(2) = -2$.
:::
:::

::: exercise Four variables {level=3}
Positive numbers $a$, $b$, $c$, $d$ satisfy $a + b + c + d = 4$. Prove that $\displaystyle\sum \frac{1}{1 + a^2} \ge 2$, the sum being over the four variables.
::: hint
The tangent line from [[#ex-tangent]] works again.
:::
::: solution
**Idea:** the equality case is again $a = b = c = d = 1$, so the same tangent line applies. In [[#ex-tangent]] we proved $\frac{1}{1 + x^2} \ge \frac{2 - x}{2}$ for all $x \ge 0$. By [[#lem-tangent]],

$$
\sum \frac{1}{1 + a^2} \ge \frac{8 - (a + b + c + d)}{2} = \frac{8 - 4}{2} = 2,
$$

with equality when all four variables equal $1$. The one-variable inequality does not depend on the number of variables — only the equality point does.
:::
:::

::: exercise Power sums with zero sum {level=3}
Real numbers $a$, $b$, $c$ satisfy $a + b + c = 0$. Prove that

$$
\frac{a^5 + b^5 + c^5}{5} = \frac{a^2 + b^2 + c^2}{2} \cdot \frac{a^3 + b^3 + c^3}{3}.
$$
::: hint
Each of $a$, $b$, $c$ is a root of $t^3 + e_2 t - e_3 = 0$ (with $e_1 = 0$). Find a recurrence for $p_k = a^k + b^k + c^k$.
:::
::: solution
**Idea:** express all three power sums through $e_2$ and $e_3$.

With $e_1 = 0$, each of $a$, $b$, $c$ satisfies $t^3 = -e_2 t + e_3$, so $t^k = -e_2 t^{k-2} + e_3 t^{k-3}$, and adding over the three numbers, $p_k = -e_2 p_{k-2} + e_3 p_{k-3}$. Starting from $p_0 = 3$, $p_1 = 0$, $p_2 = e_1^2 - 2e_2 = -2e_2$:

$$
p_3 = -e_2p_1 + e_3p_0 = 3e_3, \qquad p_4 = -e_2p_2 + e_3p_1 = 2e_2^2, \qquad p_5 = -e_2p_3 + e_3p_2 = -5e_2e_3.
$$

So $\frac{p_5}{5} = -e_2e_3$, and $\frac{p_2}{2} \cdot \frac{p_3}{3} = (-e_2)(e_3) = -e_2e_3$. The two sides are equal.
:::
:::

::: exercise Squeezed between two bounds {level=3}
Find all real numbers $x$, $y$, $z$ with $x + y = 2$ and $xy - z^2 = 1$.
::: hint
Two equations, three unknowns — so an inequality must do the rest. Compare $xy$ with $\left(\frac{x + y}{2}\right)^2$.
:::
::: solution
**Idea:** the equations give a lower bound for $xy$, and the fixed sum gives an upper bound; the bounds meet only at one point.

From the second equation, $xy = 1 + z^2 \ge 1$. From the first, $xy \le \left(\frac{x + y}{2}\right)^2 = 1$, because $\left(\frac{x + y}{2}\right)^2 - xy = \left(\frac{x - y}{2}\right)^2 \ge 0$. So $xy = 1$, which forces $z^2 = 0$ and $x = y$. With $x + y = 2$, $x = y = 1$. The only solution is $(x, y, z) = (1, 1, 0)$, and it satisfies both equations: $1 + 1 = 2$, $1 - 0 = 1$.
:::
:::

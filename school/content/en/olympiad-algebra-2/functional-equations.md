An ordinary equation asks for a number: which $x$ makes $x^2 = 2x + 3$ true? A **functional equation** asks for a whole function: which functions $f$ make

$$
f(x + y) = f(x) + f(y)
$$

true for *every* pair of real numbers $x$ and $y$? The function $f(x) = 3x$ works, and so does $f(x) = -\frac12 x$, but $f(x) = x^2$ does not, since $(x + y)^2 \ne x^2 + y^2$ in general. Are the straight lines through the origin the only answers? That question, studied by Cauchy in 1821, turns out to be surprisingly deep.

The difference from ordinary equations is the word *every*. An equation that must hold for every $x$ and $y$ is a huge amount of information — infinitely many conditions at once — and the task is to extract the right few of them. Functional equations are a favourite topic of olympiads because they need no theory at all — only the definition of a function and careful reasoning — and yet they can be very hard. This chapter teaches the three basic methods: substituting special values, using injectivity and surjectivity, and reducing an equation to Cauchy's.

## Substituting special values

::: definition Functional equation {#def-fe}
A **functional equation** is an equation in which the unknown is a function $f$, required to hold for all values of the variables in a given set (for example all real $x$ and $y$). To **solve** it means to find *all* functions that satisfy it, and to prove that there are no others.
:::

Because the equation holds for every $x$ and $y$, we may substitute any values we like — $0$, $1$, $y = x$, $y = -x$, or expressions chosen to make something cancel. Each substitution gives a true statement about $f$. The art is in choosing substitutions that reveal $f(0)$, relate $f(x)$ to $f(-x)$, or make one side simple.

::: example Swapping $x$ and $1 - x$ {#ex-swap}
Find all functions $f\colon \R \to \R$ such that $f(x) + 2f(1 - x) = x^2$ for all real $x$.
::: solution
**Idea:** replacing $x$ by $1 - x$ swaps the roles of $f(x)$ and $f(1 - x)$, giving a second equation; then we solve two linear equations.

The equation holds for every real number, in particular for $1 - x$ in place of $x$:

$$
f(1 - x) + 2f(x) = (1 - x)^2.
$$

Write $A = f(x)$ and $B = f(1 - x)$. Then $A + 2B = x^2$ and $2A + B = (1 - x)^2$. Doubling the second and subtracting the first: $3A = 2(1 - x)^2 - x^2 = x^2 - 4x + 2$. So the only possible solution is

$$
f(x) = \frac{x^2 - 4x + 2}{3}.
$$

**Check.** $f(1 - x) = \frac{(1 - x)^2 - 4(1 - x) + 2}{3} = \frac{x^2 + 2x - 1}{3}$, so $f(x) + 2f(1 - x) = \frac{x^2 - 4x + 2 + 2x^2 + 4x - 2}{3} = x^2$. It works, so it is the unique solution.
:::
:::

::: widget plot
f: (x^2 - 4x + 2)/3 + 2((1 - x)^2 - 4(1 - x) + 2)/3; x^2
x: -3, 4
y: -1, 12
labels: f(x) + 2f(1-x); x^2
caption: The check of [[#ex-swap]] as a picture: the graph of $f(x) + 2f(1 - x)$, built from the solution, lies exactly on top of the graph of $x^2$. Two curves that coincide everywhere are what "holds for all $x$" looks like.
:::

::: warning Always check your answer
Substitutions give **necessary** conditions: "if $f$ is a solution, then $f$ must be …". They do not show that the candidate really satisfies the equation for *all* $x$ and $y$. A solution that skips the check is incomplete, and sometimes the candidate fails — then the equation has no solutions at all. For example, substituting $y = 0$ in $f(x + y) = f(x) + y^2 + 1$ gives $f(x) = f(x) + 1$, so this equation has no solution, whatever we might have guessed.
:::

::: example Finding $f(0)$ first {#ex-f0}
Find all functions $f\colon \R \to \R$ such that $f(x)f(y) - f(xy) = x + y$ for all real $x$, $y$.
::: solution
**Idea:** $x = y = 0$ gives an equation for the single number $f(0)$; then $y = 0$ gives $f(x)$ for every $x$.

With $x = y = 0$: $f(0)^2 - f(0) = 0$, so $f(0) = 0$ or $f(0) = 1$.

With $y = 0$: $f(x)f(0) - f(0) = x$ for every $x$.

- If $f(0) = 0$, this says $0 = x$ for every $x$, which is false. So $f(0) \ne 0$.
- So $f(0) = 1$, and then $f(x) - 1 = x$, that is, $f(x) = x + 1$.

**Check.** $(x + 1)(y + 1) - (xy + 1) = x + y$. So $f(x) = x + 1$ is the only solution.
:::
:::

::: example Making the inside simple {#ex-inside}
Find all functions $f\colon \R \to \R$ such that $f(x - f(y)) = 1 - x - y$ for all real $x$, $y$.
::: solution
**Idea:** the left side is hard because of the unknown $f(y)$ inside $f$. Choosing $x = f(y)$ makes the inside $0$.

With $x = f(y)$: $f(0) = 1 - f(y) - y$, so $f(y) = 1 - f(0) - y$ for every $y$. Write $c = f(0)$; then $f(y) = 1 - c - y$. Putting $y = 0$ gives $c = 1 - c$, so $c = \frac12$, and $f(y) = \frac12 - y$.

**Check.** $f\left(x - \frac12 + y\right) = \frac12 - x + \frac12 - y = 1 - x - y$. So $f(x) = \frac12 - x$ is the unique solution.
:::
:::

::: example A family of solutions {#ex-family}
Find all functions $f\colon \R \to \R$ such that $f(x + y) - f(x - y) = 4xy$ for all real $x$, $y$.
::: solution
**Idea:** the substitution $y = x$ makes one argument equal to $0$ and the other equal to $2x$, which can be any real number.

With $y = x$: $f(2x) - f(0) = 4x^2$. Writing $t = 2x$, which runs through all real numbers as $x$ does, $f(t) = t^2 + f(0)$. So every solution has the form $f(t) = t^2 + c$ for a constant $c$.

**Check.** $(x + y)^2 + c - (x - y)^2 - c = 4xy$ for every $c$. So the solutions are exactly the functions $f(x) = x^2 + c$, one for each real number $c$.

A functional equation need not have a unique solution. Here the equation only involves differences of values of $f$, so adding a constant to a solution gives another one, and the answer must say so: "$f(x) = x^2$" alone would be an incomplete answer.
:::
:::

::: quiz
For a function with $f(x) + f(y) = f(x + y)$ for all real $x$, $y$, which substitution shows that $f(0) = 0$?
- [ ] $y = 1$
- [x] $x = y = 0$
- [ ] $y = -x$
- [ ] $x = 1$, $y = -1$
::: solution
$x = y = 0$ gives $2f(0) = f(0)$, so $f(0) = 0$. After that, $y = -x$ gives $f(x) + f(-x) = f(0) = 0$: the function is odd.
:::
:::

## Injectivity and surjectivity

Sometimes substitutions alone do not finish the job, and we need structural facts about $f$.

::: definition Injective and surjective {#def-injective}
A function $f\colon A \to B$ is **injective** (one-to-one) if $f(a) = f(b)$ implies $a = b$: different inputs give different outputs. It is **surjective** (onto) if every $b \in B$ is a value $f(a)$ for some $a \in A$. A function that is both is **bijective**.
:::

Injectivity lets us "cancel $f$": from $f(\text{something}) = f(\text{something else})$ we may conclude that the two somethings are equal. Surjectivity lets us choose a value of $f$: there is some $a$ with $f(a) = 0$, or with $f(a)$ equal to anything we need.

::: lemma Compositions {#lem-composition}
Let $f\colon \R \to \R$. If $f \circ f$ is injective, then $f$ is injective. If $f \circ f$ is surjective, then $f$ is surjective.
:::

::: proof
If $f(a) = f(b)$, then $f(f(a)) = f(f(b))$, and injectivity of $f \circ f$ gives $a = b$. If $f \circ f$ is surjective, every real $c$ equals $f(f(a))$ for some $a$, so $c = f(b)$ with $b = f(a)$: $f$ takes the value $c$.
:::

In practice, a substitution that produces $f(f(y)) = y + c$ immediately shows that $f$ is bijective, because $y \mapsto y + c$ is. To prove injectivity directly, the standard opening is: "suppose $f(a) = f(b)$"; then substitute $a$ and $b$ into the equation in a place where only $f(a)$ or $f(b)$ appears, and compare the two results. If the equation then forces $a = b$, the function is injective. For surjectivity, look for a substitution after which one side is a simple expression that takes every real value, such as $x + c$ or $2x$, while the other side is $f$ of something.

::: example Using surjectivity {#ex-surjective}
Find all functions $f\colon \R \to \R$ such that $f(2x + f(y)) = x + y + f(x)$ for all real $x$, $y$.
::: solution
**Idea:** $x = 0$ shows that $f \circ f$ is a bijection, so $f$ takes the value $0$ somewhere; using that point and then replacing $y$ by $f(y)$ removes $f$ from the inside.

**Step 1.** With $x = 0$: $f(f(y)) = y + f(0)$. The right side takes every real value, so $f \circ f$ is surjective, and so is $f$ by [[#lem-composition]].

**Step 2.** Choose $y_0$ with $f(y_0) = 0$ and put $y = y_0$: $f(2x) = x + y_0 + f(x)$. With $x = 0$ this gives $f(0) = y_0 + f(0)$, so $y_0 = 0$. Hence $f(0) = 0$, and step 1 becomes $f(f(y)) = y$.

**Step 3.** Replace $y$ by $f(y)$ in the equation and use $f(f(y)) = y$:

$$
f(2x + y) = x + f(y) + f(x) \quad \text{for all } x, y.
$$

With $y = 0$: $f(2x) = x + f(x)$.

**Step 4.** Let $g(x) = f(x) - x$. The two equations of step 3 become $g(2x + y) = g(x) + g(y)$ and $g(2x) = g(x)$. Combining them, $g(2x + y) = g(2x) + g(y)$; since $2x$ can be any real number, $g(u + y) = g(u) + g(y)$ for all $u$, $y$. In particular $g(2x) = g(x) + g(x) = 2g(x)$. Together with $g(2x) = g(x)$ this gives $g(x) = 0$ for every $x$.

So $f(x) = x$. **Check:** $2x + y = x + y + x$. The identity is the only solution.
:::
:::

::: remark A toolbox of substitutions
Good first substitutions: $x = y = 0$; $y = 0$; $y = x$; $y = -x$; $x = 1$. Then look for a substitution that makes an argument of $f$ simple (as in [[#ex-inside]]), or that swaps two arguments (as in [[#ex-swap]]). Keep a list of everything you have found — $f(0)$, whether $f$ is odd, injective, surjective — because later steps combine them. And try simple functions ($f(x) = 0$, $f(x) = x$, $f(x) = cx + d$) at the start: knowing the answer tells you what to aim for.
:::

## Cauchy's equation

::: theorem Cauchy's equation over the rationals {#thm-cauchy-q}
If $f\colon \Q \to \R$ satisfies $f(x + y) = f(x) + f(y)$ for all rational $x$, $y$, then $f(x) = cx$ for every rational $x$, where $c = f(1)$.
:::

::: proof
**Integers.** $x = y = 0$ gives $f(0) = 0$. By induction, $f(nx) = nf(x)$ for every positive integer $n$: it is true for $n = 1$, and $f((n + 1)x) = f(nx) + f(x) = (n + 1)f(x)$. Also $f(x) + f(-x) = f(0) = 0$, so $f(-x) = -f(x)$, and the formula $f(nx) = nf(x)$ holds for all integers $n$. With $x = 1$: $f(n) = cn$.

**Rationals.** Let $x = \frac pq$ with integers $p$ and $q > 0$. Then $q \cdot \frac pq = p$, so $qf\left(\frac pq\right) = f(p) = cp$, and $f\left(\frac pq\right) = c \cdot \frac pq$.
:::

Over the real numbers the rationals are not everything, and the argument stops. One extra condition is enough to finish it.

::: theorem Cauchy's equation with a regularity condition {#thm-cauchy-r}
If $f\colon \R \to \R$ satisfies $f(x + y) = f(x) + f(y)$ for all real $x$, $y$, and $f$ is **monotonic** (or **continuous**), then $f(x) = cx$ for all real $x$, with $c = f(1)$.
:::

::: proof
By [[#thm-cauchy-q]], $f(r) = cr$ for every rational $r$. Suppose $f$ is increasing (in the sense $a \le b \Rightarrow f(a) \le f(b)$; the decreasing case is the same with the inequalities reversed). Then $c = f(1) \ge f(0) = 0$. Let $x$ be real, and choose rationals $r < x < s$. Then $cr = f(r) \le f(x) \le f(s) = cs$. Since there are rationals as close to $x$ as we like on both sides, $cr$ and $cs$ can both be made as close to $cx$ as we like, which forces $f(x) = cx$.

If $f$ is continuous instead, choose rationals $r_n \to x$; then $f(x) = \lim f(r_n) = \lim cr_n = cx$.
:::

::: remark Wild solutions
Without any condition, Cauchy's equation has other, very strange solutions, whose graphs come arbitrarily close to every point of the plane. Their existence was proved by Georg Hamel in 1905, using the axiom of choice; no one can write one down explicitly. That is why olympiad problems always give some extra information — monotonic, continuous, bounded on an interval, defined only on $\Q$, or a second equation — and why a solution must say where that information is used.
:::

Many functional equations reduce to Cauchy's after a change of function. If $f(x + y) = f(x)f(y)$ and $f > 0$, then $g = \ln f$ is additive; if $f(xy) = f(x) + f(y)$ for positive $x$, $y$, then $g(t) = f(e^t)$ is additive. The continuous solutions are therefore $f(x) = a^x$ and $f(x) = c\ln x$.

::: widget plot
f: a^x; a^(x + h); a^h * a^x
sliders: a=2:0.5:3:0.1; h=1:-2:2:0.1
x: -3, 3
y: 0, 12
labels: f(x) = a^x; f(x + h); f(h)f(x)
caption: For $f(x) = a^x$, shifting the input by $h$ multiplies the output by the constant $f(h)$: the second and third graphs coincide for every $a$ and $h$. This is the equation $f(x + y) = f(x)f(y)$, Cauchy's equation in multiplicative form.
:::

::: example Combining the methods {#ex-combined}
Find all monotonic functions $f\colon \R \to \R$ such that $f(x + f(y)) = f(x) + y$ for all real $x$, $y$.
::: solution
**Idea:** prove that $f$ is injective, use that to find $f(0)$, show that $f$ is additive, and finish with Cauchy.

**Step 1.** With $x = 0$: $f(f(y)) = f(0) + y$. The right side is injective in $y$, so $f \circ f$ is injective, and so is $f$ ([[#lem-composition]]).

**Step 2.** With $y = 0$: $f(x + f(0)) = f(x)$. By injectivity, $x + f(0) = x$, so $f(0) = 0$ and $f(f(y)) = y$.

**Step 3.** Replace $x$ by $f(x)$: $f(f(x) + f(y)) = f(f(x)) + y = x + y$. Apply $f$ to both sides and use $f(f(t)) = t$: $f(x) + f(y) = f(x + y)$.

**Step 4.** $f$ is additive and monotonic, so $f(x) = cx$ by [[#thm-cauchy-r]]. Then $f(f(y)) = c^2 y = y$ for all $y$, so $c = 1$ or $c = -1$.

**Check.** For $f(x) = x$: $x + y = x + y$. For $f(x) = -x$: $f(x - y) = -x + y = f(x) + y$. Both work: the solutions are $f(x) = x$ and $f(x) = -x$.
:::
:::

::: quiz
$f\colon \R \to \R$ is continuous and $f(x + y) = f(x) + f(y)$ for all real $x$, $y$, with $f(2) = 5$. What is $f(\pi)$?
- [ ] $5\pi$
- [x] $\frac{5\pi}{2}$
- [ ] $\pi + 3$
- [ ] it cannot be determined
::: solution
By [[#thm-cauchy-r]], $f(x) = cx$, and $f(2) = 2c = 5$ gives $c = \frac52$. So $f(\pi) = \frac{5\pi}{2}$. Without continuity (or another condition) the value at the irrational number $\pi$ could not be determined.
:::
:::

::: application Equations that define functions
Functional equations are how many functions are *characterised*. The exponential function is the continuous solution of $f(x + y) = f(x)f(y)$ with $f(1) = e$, which is why it describes growth: equal time steps multiply a quantity by equal factors. The logarithm turns products into sums, which made logarithm tables a calculating tool for three centuries (see [[exponentials-and-logarithms/laws-of-logarithms]]). In physics and economics, the assumption that a quantity is additive — doubling a cause doubles the effect — leads to Cauchy's equation and so to linear laws.
:::

::: history
Augustin-Louis Cauchy studied the equation $f(x + y) = f(x) + f(y)$ in his *Cours d'analyse* (1821) and showed that its continuous solutions are the functions $f(x) = cx$; he treated the multiplicative and logarithmic versions in the same way. In 1905 Georg Hamel showed that discontinuous solutions also exist. Functional equations have been a regular part of the International Mathematical Olympiad for decades, because they test pure reasoning: the problems need no knowledge beyond the definition of a function.
:::

::: remark Domain and codomain matter
The same equation can have different solutions on different sets. $f(f(n)) = n + 1$ has no solution on the integers but has one on the reals (see the exercises); Cauchy's equation has only the lines $cx$ on $\Q$ but wild solutions on $\R$. When an equation involves $\frac1x$ or $\sqrt x$, the domain excludes some numbers, and substitutions must stay inside it: you cannot put $x = 0$ into an equation that only holds for $x \ne 0$. Read the first line of a problem — "$f\colon \R^{+} \to \R^{+}$", "$f\colon \N \to \N$" — as carefully as the equation itself.
:::

## Where this leads

The same ideas work for functions on the integers, where a functional equation is often a recurrence in disguise — see [[olympiad-algebra-2/recurrences]]. Polynomial functional equations, such as $P(x^2) = P(x)^2$, combine substitution with comparing coefficients, and appear in [[olympiad-algebra-2/algebra-problem-solving]]. The background on functions, domains and inverses is in [[functions-and-graphs/functions]].

::: summary
- To solve a functional equation means to find **all** solutions and prove there are no others; always check the candidates in the original equation.
- Start with simple substitutions ($x = y = 0$, $y = 0$, $y = x$, $y = -x$) to find $f(0)$ and symmetries; then choose substitutions that simplify an argument of $f$ or swap two arguments.
- Injective: $f(a) = f(b) \Rightarrow a = b$ — lets you cancel $f$. Surjective: every value is taken — lets you pick a point where $f$ is $0$. If $f \circ f$ is injective or surjective, so is $f$ ([[#lem-composition]]).
- **Cauchy's equation** $f(x + y) = f(x) + f(y)$ forces $f(x) = cx$ on the rationals ([[#thm-cauchy-q]]), and on the reals if $f$ is monotonic or continuous ([[#thm-cauchy-r]]).
- Many equations reduce to Cauchy's: subtract a known solution, or take logarithms or exponentials.
:::

## Exercises

::: exercise Two equations {level=1 check="-7/3"}
$f\colon \R \to \R$ satisfies $f(x) + 2f(-x) = 3x + 2$ for all real $x$. Find $f(1)$.
::: solution
**Idea:** replace $x$ by $-x$ to get a second equation. With $A = f(x)$, $B = f(-x)$: $A + 2B = 3x + 2$ and $2A + B = -3x + 2$. Then $3A = 2(-3x + 2) - (3x + 2) = -9x + 2$, so $f(x) = -3x + \frac23$. Check: $-3x + \frac23 + 2\left(3x + \frac23\right) = 3x + 2$. So $f(1) = -3 + \frac23 = -\frac73$.
:::
:::

::: exercise An additive function {level=1 check="15/2"}
$f\colon \Q \to \Q$ satisfies $f(x + y) = f(x) + f(y)$ for all rational $x$, $y$, and $f(1) = 3$. Find $f\left(\frac52\right)$.
::: solution
By [[#thm-cauchy-q]], $f(x) = 3x$ for every rational $x$, so $f\left(\frac52\right) = \frac{15}{2}$. Directly: $2f\left(\frac52\right) = f(5) = 5f(1) = 15$.
:::
:::

::: exercise Setting $y = x$ {level=2}
Find all $f\colon \R \to \R$ with $f(x - y) = f(x) + f(y) - 2xy$ for all real $x$, $y$.
::: solution
**Idea:** $y = x$ makes the left side the single number $f(0)$.

$x = y = 0$: $f(0) = 2f(0)$, so $f(0) = 0$. $y = x$: $f(0) = 2f(x) - 2x^2$, so $f(x) = x^2$. Check: $(x - y)^2 = x^2 + y^2 - 2xy$. The only solution is $f(x) = x^2$.
:::
:::

::: exercise Swapping with the reciprocal {level=2 check="-1"}
$f$ is defined for all real $x \ne 0$ and $f(x) + 2f\left(\frac1x\right) = 3x$. Find $f(2)$.
::: solution
**Idea:** replacing $x$ by $\frac1x$ swaps the two values. With $A = f(x)$, $B = f\left(\frac1x\right)$: $A + 2B = 3x$ and $2A + B = \frac3x$. So $3A = \frac6x - 3x$, and $f(x) = \frac2x - x$. Check: $\frac2x - x + 2\left(2x - \frac1x\right) = 3x$. Then $f(2) = 1 - 2 = -1$.
:::
:::

::: exercise A coefficient that depends on $x$ {level=2}
Find all $f\colon \R \to \R$ with $f(x) + x f(-x) = x + 1$ for all real $x$.
::: solution
**Idea:** replace $x$ by $-x$ and solve the two equations for $f(x)$, as in [[#ex-swap]] — the only difference is that the coefficients now depend on $x$.

With $A = f(x)$ and $B = f(-x)$: $A + xB = x + 1$ and, replacing $x$ by $-x$, $B - xA = -x + 1$. The second gives $B = 1 - x + xA$; substituting into the first,

$$
A + x(1 - x + xA) = x + 1 \iff A(1 + x^2) = 1 + x^2.
$$

Since $1 + x^2 \ne 0$, $A = 1$: $f(x) = 1$ for every $x$. Check: $1 + x \cdot 1 = x + 1$. The constant function $1$ is the only solution. (Had the coefficient been something that can vanish, we would have had to treat those values of $x$ separately.)
:::
:::

::: exercise Shifted Cauchy {level=2 check="11"}
$f\colon \R \to \R$ is continuous, $f(x + y) = f(x) + f(y) + 1$ for all real $x$, $y$, and $f(1) = 2$. Find $f(4)$.
::: hint
Try $g(x) = f(x) + 1$.
:::
::: solution
**Idea:** shift $f$ to make the equation additive. With $g(x) = f(x) + 1$:

$$
g(x + y) = f(x + y) + 1 = f(x) + f(y) + 2 = g(x) + g(y).
$$

$g$ is continuous and additive, so $g(x) = cx$ with $c = g(1) = 3$. Hence $f(x) = 3x - 1$ (check: $3x + 3y - 1 = (3x - 1) + (3y - 1) + 1$), and $f(4) = 11$.
:::
:::

::: exercise No integer solution {level=3}
Prove that there is no function $f\colon \Z \to \Z$ with $f(f(n)) = n + 1$ for all integers $n$.
::: hint
Compute $f(f(f(n)))$ in two ways.
:::
::: solution
**Idea:** apply the equation to $f(n)$ and apply $f$ to the equation; comparing gives a simple rule for $f$.

Applying the equation to the integer $f(n)$: $f(f(f(n))) = f(n) + 1$. Applying $f$ to both sides of $f(f(n)) = n + 1$: $f(f(f(n))) = f(n + 1)$. So $f(n + 1) = f(n) + 1$ for all $n$, and by induction (in both directions) $f(n) = n + a$, where $a = f(0)$ is an integer. Then $f(f(n)) = n + 2a$, and the equation requires $2a = 1$, which has no integer solution. So no such $f$ exists. (On the real numbers, $f(x) = x + \frac12$ would work.)
:::
:::

::: exercise Triangular numbers {level=3 check="55"}
$f\colon \Q \to \Q$ satisfies $f(x + y) = f(x) + f(y) + xy$ for all rational $x$, $y$, and $f(1) = 1$. Find $f(10)$.
::: hint
Which quadratic satisfies the equation? Subtract it and use Cauchy.
:::
::: solution
**Idea:** $\frac{x^2}{2}$ produces the extra term $xy$, since $\frac{(x + y)^2}{2} = \frac{x^2}{2} + \frac{y^2}{2} + xy$. Subtract it to get an additive function.

Let $g(x) = f(x) - \frac{x^2}{2}$. Then

$$
g(x + y) = f(x) + f(y) + xy - \frac{x^2}{2} - \frac{y^2}{2} - xy = g(x) + g(y).
$$

By [[#thm-cauchy-q]], $g(x) = cx$, so $f(x) = \frac{x^2}{2} + cx$. From $f(1) = \frac12 + c = 1$, $c = \frac12$, and $f(x) = \frac{x(x + 1)}{2}$. Check: $\frac{(x + y)(x + y + 1)}{2} = \frac{x(x + 1)}{2} + \frac{y(y + 1)}{2} + xy$. So $f(10) = 55$ — the tenth triangular number.
:::
:::

::: exercise The exponential equation {level=3 check="1/sqrt(3)"}
$f\colon \R \to \R$ is continuous, not identically zero, and $f(x + y) = f(x)f(y)$ for all real $x$, $y$. Given $f(2) = 9$, find $f\left(-\frac12\right)$.
::: hint
First show $f(x) > 0$ for all $x$, then take logarithms.
:::
::: solution
**Idea:** take logarithms to reach Cauchy's equation — but first make sure the logarithm exists.

$f(x) = f\left(\frac x2\right)^2 \ge 0$. If $f(x_0) = 0$ for some $x_0$, then $f(x) = f(x_0)f(x - x_0) = 0$ for every $x$, which is excluded. So $f(x) > 0$ everywhere, and $g = \ln f$ is continuous with $g(x + y) = g(x) + g(y)$. By [[#thm-cauchy-r]], $g(x) = cx$, so $f(x) = e^{cx} = a^x$ with $a = e^c > 0$. From $f(2) = a^2 = 9$, $a = 3$, and

$$
f\left(-\tfrac12\right) = 3^{-1/2} = \frac{1}{\sqrt3}.
$$
:::
:::

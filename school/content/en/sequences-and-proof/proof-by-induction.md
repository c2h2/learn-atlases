Stand a long row of dominoes on end. You know two things: the first domino will be pushed over, and the dominoes are spaced so that whenever one falls, it knocks over the next. Then you can be sure that every domino in the row will fall — the hundredth, the millionth, all of them — without watching a single one after the first.

**Mathematical induction** turns this idea into a method of proof. Many statements are about every positive integer $n$: "$1 + 2 + \cdots + n = \tfrac12n(n+1)$", "$7^n - 1$ is a multiple of $6$", "$2^n > n^2$ for $n \ge 5$". There are infinitely many cases, so we cannot check them all. Instead we prove that the first case is true (the first domino falls) and that each case implies the next (each domino knocks over the next one). This lesson sets out the method carefully and uses it to prove formulas for sums, divisibility results, inequalities and formulas for sequences given by recurrence relations.

## The principle of induction

Write $P(n)$ for a statement about the positive integer $n$. For example, $P(n)$ could be "$1 + 3 + 5 + \cdots + (2n - 1) = n^2$". Then $P(1)$ says $1 = 1^2$, $P(2)$ says $1 + 3 = 2^2$, and so on: one statement for each $n$.

::: theorem The principle of mathematical induction {#thm-induction}
Let $P(n)$ be a statement about the positive integer $n$. Suppose that

1. **(basis)** $P(1)$ is true, and
2. **(inductive step)** for every positive integer $k$, if $P(k)$ is true then $P(k + 1)$ is true.

Then $P(n)$ is true for every positive integer $n$.
:::

::: proof
Assume, for a contradiction, that $P(n)$ is false for some positive integer $n$. Among all the positive integers for which $P$ is false, there is a smallest one; call it $m$. (Every non-empty set of positive integers has a smallest member.) By the basis, $P(1)$ is true, so $m \ne 1$, and therefore $m - 1$ is a positive integer. Because $m$ is the *smallest* failure, $P(m - 1)$ is true. But then the inductive step, with $k = m - 1$, says that $P(m)$ is true — a contradiction. So $P(n)$ is true for every positive integer $n$.
:::

The proof uses the method of [[sequences-and-proof/proof-by-contradiction]]; at university the principle is usually taken as one of the basic axioms of the whole numbers, as in Peano's axioms. The basis can start at any integer $n_0$ instead of $1$: then the conclusion is that $P(n)$ holds for every $n \ge n_0$.

::: definition A proof by induction {#def-induction-proof}
A **proof by induction** of "$P(n)$ for every positive integer $n$" has four parts:

1. **Basis**: show that $P(1)$ is true.
2. **Assumption**: assume that $P(k)$ is true for some positive integer $k$ (the **inductive hypothesis**).
3. **Inductive step**: using the assumption, show that $P(k + 1)$ is true.
4. **Conclusion**: "$P(1)$ is true, and if $P(k)$ is true then $P(k + 1)$ is true; so by mathematical induction $P(n)$ is true for every positive integer $n$."
:::

The conclusion sentence matters in exams: it states the logic that makes the argument work. The heart of the proof is step 3. There you know $P(k)$ and want $P(k + 1)$, and the trick is always to find $P(k)$ hiding inside $P(k + 1)$.

## Sums

::: example The sum of the first n integers {#ex-sum-r}
Prove by induction that $\displaystyle\sum_{r=1}^{n} r = \frac{n(n+1)}{2}$ for every positive integer $n$.
::: solution
**Basis.** For $n = 1$ the left side is $1$ and the right side is $\dfrac{1 \times 2}{2} = 1$. So the statement is true for $n = 1$.

**Assumption.** Assume the statement is true for $n = k$: $\displaystyle\sum_{r=1}^{k} r = \frac{k(k+1)}{2}$.

**Inductive step.** The sum up to $k + 1$ is the sum up to $k$, plus the next term $k + 1$:

$$
\sum_{r=1}^{k+1} r = \sum_{r=1}^{k} r + (k + 1) = \frac{k(k+1)}{2} + (k + 1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2}.
$$

This is the formula with $n = k + 1$, since $\dfrac{n(n+1)}{2}$ becomes $\dfrac{(k+1)\bigl((k+1)+1\bigr)}{2}$. So if the statement is true for $n = k$, it is true for $n = k + 1$.

**Conclusion.** The statement is true for $n = 1$, and if it is true for $n = k$ then it is true for $n = k + 1$. So by mathematical induction it is true for every positive integer $n$.
:::
:::

Notice the key move: split $\sum_{r=1}^{k+1}$ into $\sum_{r=1}^{k}$ plus the last term, so that the assumption can be used. Then, rather than expanding everything, take out the common factor $(k + 1)$ — you know what the answer should look like, so aim for it.

::: theorem The sum of the first n cubes {#thm-cubes}
For every positive integer $n$,

$$
\sum_{r=1}^{n} r^3 = \frac{n^2(n+1)^2}{4} = \left(\frac{n(n+1)}{2}\right)^2.
$$ {#eq-cubes}
:::

::: proof
**Basis.** For $n = 1$: the left side is $1^3 = 1$ and the right side is $\dfrac{1 \times 4}{4} = 1$.

**Assumption.** Assume that $\sum_{r=1}^{k} r^3 = \dfrac{k^2(k+1)^2}{4}$ for some positive integer $k$.

**Inductive step.** Then

$$
\begin{aligned}
\sum_{r=1}^{k+1} r^3 &= \frac{k^2(k+1)^2}{4} + (k+1)^3 = \frac{(k+1)^2}{4}\bigl(k^2 + 4(k+1)\bigr) \\
&= \frac{(k+1)^2(k^2 + 4k + 4)}{4} = \frac{(k+1)^2(k+2)^2}{4},
\end{aligned}
$$

which is the formula with $n = k + 1$.

**Conclusion.** The formula holds for $n = 1$, and if it holds for $n = k$ it holds for $n = k + 1$; so by induction it holds for every positive integer $n$.
:::

So the sum of the first $n$ cubes is the square of the sum of the first $n$ integers: $1 + 8 + 27 = 36 = 6^2$ and $1 + 8 + 27 + 64 = 100 = 10^2$.

::: widget sequence
a: n^3
N: 12
mode: both
caption: The cubes $n^3$ and their running totals $1, 9, 36, 100, 225, \ldots$ Hover over the sums: each one is a perfect square, the square of a triangular number $1, 3, 6, 10, 15, \ldots$, as [[#thm-cubes]] proves.
:::

::: quiz
In the inductive step for $\sum_{r=1}^{n} r^2 = \frac16n(n+1)(2n+1)$, what must be added to $\frac16k(k+1)(2k+1)$?
- [ ] $k^2$
- [x] $(k+1)^2$
- [ ] $(k+1)^3$
- [ ] $\frac16(k+1)(k+2)(2k+3)$
::: solution
The sum up to $k + 1$ is the sum up to $k$ plus the $(k+1)$th term, which is $(k + 1)^2$. The last option is the *target*, the formula with $n = k + 1$, which the algebra must reach: indeed $\frac16k(k+1)(2k+1) + (k+1)^2 = \frac16(k+1)(2k^2 + 7k + 6) = \frac16(k+1)(k+2)(2k+3)$.
:::
:::

::: warning The basis is not optional
Consider the statement "$n^2 + n$ is odd". If $k^2 + k$ is odd, then $(k+1)^2 + (k + 1) = (k^2 + k) + 2(k + 1)$ is an odd number plus an even number, which is odd. So the inductive step works perfectly! But the statement is false for every $n$: $n^2 + n = n(n+1)$ is always even ([[sequences-and-proof/proof#thm-consecutive]]). The first domino never falls. Always prove the basis, and never skip it because it "looks obvious".
:::

::: example A sum with factorials {#ex-factorials}
Prove by induction that $\displaystyle\sum_{r=1}^{n} r \times r! = (n+1)! - 1$ for every positive integer $n$.
::: solution
Check small cases first: $1 \times 1! = 1 = 2! - 1$, and $1 + 2 \times 2! = 5 = 3! - 1$.

**Basis.** For $n = 1$ the left side is $1 \times 1! = 1$ and the right side is $2! - 1 = 1$.

**Assumption.** Assume that $\sum_{r=1}^{k} r \times r! = (k+1)! - 1$ for some positive integer $k$.

**Inductive step.** Adding the next term, $(k+1) \times (k+1)!$,

$$
\sum_{r=1}^{k+1} r \times r! = (k+1)! - 1 + (k+1)(k+1)! = (k+1)!\,\bigl(1 + (k + 1)\bigr) - 1 = (k+2)(k+1)! - 1 = (k+2)! - 1,
$$

using $(k+2) \times (k+1)! = (k+2)!$. This is the formula with $n = k + 1$.

**Conclusion.** The formula is true for $n = 1$, and if it is true for $n = k$ it is true for $n = k + 1$; so by mathematical induction it is true for every positive integer $n$.

The step works by spotting the common factor $(k+1)!$, rather than by expanding: factorials, like powers, are easiest to handle when you take out the largest common one.
:::
:::

## Divisibility

To prove that an expression $f(n)$ is divisible by a number $m$ for every $n$, the inductive step must show that $f(k+1)$ is a multiple of $m$ when $f(k)$ is. A reliable method is to write $f(k+1)$ in terms of $f(k)$.

::: example A multiple of 6 {#ex-div-six}
Prove by induction that $7^n - 1$ is divisible by $6$ for every positive integer $n$.
::: solution
Let $f(n) = 7^n - 1$.

**Basis.** $f(1) = 7 - 1 = 6$, which is divisible by $6$.

**Assumption.** Assume $f(k) = 7^k - 1$ is divisible by $6$, say $7^k - 1 = 6m$ for an integer $m$, so $7^k = 6m + 1$.

**Inductive step.**

$$
f(k+1) = 7^{k+1} - 1 = 7 \times 7^k - 1 = 7(6m + 1) - 1 = 42m + 6 = 6(7m + 1),
$$

which is divisible by $6$.

**Conclusion.** $f(1)$ is divisible by $6$, and if $f(k)$ is divisible by $6$ then so is $f(k+1)$; so by induction $7^n - 1$ is divisible by $6$ for every positive integer $n$.
:::
:::

::: example A multiple of 4 {#ex-div-four}
Prove by induction that $3^{2n} + 11$ is divisible by $4$ for every positive integer $n$.
::: solution
Let $f(n) = 3^{2n} + 11$.

**Basis.** $f(1) = 9 + 11 = 20 = 4 \times 5$.

**Assumption.** Assume $f(k) = 3^{2k} + 11$ is divisible by $4$ for some positive integer $k$.

**Inductive step.** Since $3^{2(k+1)} = 9 \times 3^{2k}$,

$$
f(k+1) - 9f(k) = (9 \times 3^{2k} + 11) - (9 \times 3^{2k} + 99) = -88,
$$

so $f(k+1) = 9f(k) - 88 = 9f(k) - 4 \times 22$. By the assumption $9f(k)$ is divisible by $4$, and $4 \times 22$ is too, so their difference $f(k+1)$ is divisible by $4$.

**Conclusion.** $f(1)$ is divisible by $4$, and if $f(k)$ is, so is $f(k+1)$; hence by induction $3^{2n} + 11$ is divisible by $4$ for every positive integer $n$.
:::
:::

::: intuition Why f(k + 1) − a f(k)?
In $f(k+1)$ the power has gone up by one, so the biggest part of $f(k+1)$ is a fixed multiple ($7$ or $9$ above) of the biggest part of $f(k)$. Subtracting that multiple of $f(k)$ cancels the powers and leaves a plain number, which you can check directly for divisibility. If the expression has two different powers, such as $8^n - 3^n$, subtract the multiple of $f(k)$ that cancels one of them, and the other will carry a factor you can see.
:::

## Inequalities

In [[sequences-and-proof/proof]] we saw that $2^n > n^2$ fails for $n = 2, 3, 4$ but seems to hold from $n = 5$ on. Induction with the basis at $n = 5$ proves it.

::: theorem Powers of 2 beat squares {#thm-two-n}
For every integer $n \ge 5$, $2^n > n^2$.
:::

::: proof
**Basis.** For $n = 5$: $2^5 = 32 > 25 = 5^2$.

**Assumption.** Assume $2^k > k^2$ for some integer $k \ge 5$.

**Inductive step.** Then $2^{k+1} = 2 \times 2^k > 2k^2$. We want to show this is at least $(k+1)^2$. Now

$$
2k^2 - (k+1)^2 = k^2 - 2k - 1 = (k - 1)^2 - 2,
$$

and for $k \ge 5$, $(k - 1)^2 \ge 16$, so $2k^2 - (k+1)^2 \ge 14 > 0$. Hence $2^{k+1} > 2k^2 > (k+1)^2$.

**Conclusion.** The inequality holds for $n = 5$, and whenever it holds for $n = k \ge 5$ it holds for $n = k + 1$; so by induction it holds for every integer $n \ge 5$.
:::

::: widget sequence
a: 2^n - n^2
N: 12
mode: terms
start: 1
y: -2, 40
caption: The differences $2^n - n^2$ for $n = 1, 2, 3, \ldots$: $1, 0, -1, 0, 7, 28, 79, \ldots$ They dip below zero only at $n = 3$; from $n = 5$ they are positive and grow fast. The picture shows a pattern; [[#thm-two-n]] proves that it continues for ever.
:::

## Recurrence relations

Induction is the natural tool for sequences defined by recurrence relations ([[sequences-and-proof/sigma-notation#def-recurrence]]): the recurrence describes exactly the step from $u_k$ to $u_{k+1}$.

::: example A formula for a recurrence {#ex-recurrence}
A sequence is defined by $u_1 = 1$ and $u_{n+1} = 2u_n + 1$. Prove by induction that $u_n = 2^n - 1$ for every positive integer $n$.
::: solution
The first terms are $1, 3, 7, 15, 31$, which suggests the formula.

**Basis.** $2^1 - 1 = 1 = u_1$.

**Assumption.** Assume $u_k = 2^k - 1$ for some positive integer $k$.

**Inductive step.** By the recurrence and the assumption,

$$
u_{k+1} = 2u_k + 1 = 2(2^k - 1) + 1 = 2^{k+1} - 2 + 1 = 2^{k+1} - 1,
$$

which is the formula with $n = k + 1$.

**Conclusion.** The formula holds for $n = 1$, and if it holds for $n = k$ it holds for $n = k + 1$; so by induction $u_n = 2^n - 1$ for every positive integer $n$.

(This sequence counts the moves needed to solve the Tower of Hanoi puzzle with $n$ discs: to move $k + 1$ discs, move the top $k$ out of the way, move the largest disc, then move the $k$ back on top, which takes $2u_k + 1$ moves.)
:::
:::

::: quiz
A sequence has $u_1 = 5$ and $u_{n+1} = u_n + 4$. Which formula would you prove by induction?
- [ ] $u_n = 5 + 4n$
- [x] $u_n = 4n + 1$
- [ ] $u_n = 5 \times 4^{n-1}$
- [ ] $u_n = 4^n + 1$
::: solution
The sequence is arithmetic: $5, 9, 13, \ldots$, so $u_n = 5 + 4(n - 1) = 4n + 1$. The inductive step is $u_{k+1} = u_k + 4 = 4k + 1 + 4 = 4(k+1) + 1$. The formula $5 + 4n$ fails the basis: it gives $u_1 = 9$.
:::
:::

::: remark Where do the formulas come from?
Induction proves a formula, but it does not find one: you need the statement before you can prove it. In practice the formula comes first from experiment — compute the first few cases, look for a pattern, make a conjecture — and induction then turns the conjecture into a theorem. For the sum of cubes, the totals $1, 9, 36, 100, 225$ are squares, and their square roots $1, 3, 6, 10, 15$ are the triangular numbers, which suggests [[#eq-cubes]]. For a recurrence, list the terms and compare them with powers or with an arithmetic sequence, as in [[#ex-recurrence]]. If your inductive step will not work, the algebra may be wrong — or the conjecture may be false, and it is worth testing a few more cases.
:::

::: remark All horses are the same colour?
Here is a famous false "proof". Claim: in any group of $n$ horses, all are the same colour. Basis: one horse is one colour. Step: given $k + 1$ horses, remove one; the remaining $k$ are the same colour by assumption. Put it back and remove a different one; again $k$ horses of one colour. The two groups overlap, so all $k + 1$ share a colour. Where is the error? For $k = 1$, the two groups of one horse do not overlap at all, so the step from $1$ to $2$ fails. The inductive step must work for *every* $k \ge 1$, including the smallest — this chain has a gap between the first domino and the second.
:::

::: application Programs that are correct
Computer scientists use induction to prove that programs work. A loop that runs $n$ times is checked by finding a **loop invariant**, a statement that is true before the loop starts (the basis) and stays true each time the loop body runs (the inductive step); so it is true when the loop ends, for every $n$. A recursive function — one that calls itself on a smaller input, such as the Tower of Hanoi solution above — is proved correct by induction on the size of the input.
:::

::: history
Early forms of the argument appear in several places. Francesco Maurolico used step-by-step reasoning of this kind in a book on arithmetic published in 1575, for example to show that the sum of the first $n$ odd numbers is $n^2$, and Blaise Pascal, in his *Treatise on the Arithmetical Triangle* (written in 1654), proved properties of the triangle by showing that a property passes from each row to the next and holds in the first row. The name *mathematical induction* was given by Augustus De Morgan in 1838, and Giuseppe Peano made the principle one of his axioms for the natural numbers in 1889.
:::

## Where this leads

Induction is used throughout mathematics, from the binomial theorem ([[sequences-and-proof/binomial-expansion]], which can be proved by induction on $n$ using Pascal's rule) to calculus, where it proves the formula for the derivative of $x^n$ for every positive integer $n$ ([[differentiation/power-rule]]). At university, **strong induction** assumes $P(1), \ldots, P(k)$ all at once to prove $P(k+1)$; it proves, for example, that every whole number greater than $1$ is a product of primes. Competition problems on recurrences, such as those in [[olympiad-algebra-2/recurrences]], use induction constantly.

::: summary
- Induction proves $P(n)$ for every positive integer $n$: show $P(1)$, and show that $P(k)$ implies $P(k+1)$ for every $k$.
- Set it out in four parts: basis, assumption, inductive step, conclusion (a sentence stating the logic).
- For sums: $\sum_{r=1}^{k+1} = \sum_{r=1}^{k} + (\text{term } k+1)$; then factorise towards the target.
- For divisibility: write $f(k+1)$ in terms of $f(k)$, for example via $f(k+1) - af(k)$.
- For inequalities: start the basis where the statement first holds, and use the assumption to compare.
- For recurrences: the recurrence is the inductive step.
- Both the basis and the step are essential; a step that fails for the smallest $k$ breaks the chain.
:::

## Exercises

::: exercise Odd numbers by induction {level=1}
Prove by induction that $\displaystyle\sum_{r=1}^{n}(2r - 1) = n^2$ for every positive integer $n$.
::: solution
**Basis.** $n = 1$: $1 = 1^2$. **Assumption.** $\sum_{r=1}^{k}(2r - 1) = k^2$. **Step.** $\sum_{r=1}^{k+1}(2r - 1) = k^2 + (2(k+1) - 1) = k^2 + 2k + 1 = (k+1)^2$. **Conclusion.** True for $n = 1$, and true for $n = k$ implies true for $n = k + 1$; so by induction it is true for all positive integers $n$.
:::
:::

::: exercise Powers of 5 {level=1}
Prove by induction that $5^n - 1$ is divisible by $4$ for every positive integer $n$.
::: solution
**Basis.** $5 - 1 = 4$. **Assumption.** $5^k - 1 = 4m$ for an integer $m$. **Step.** $5^{k+1} - 1 = 5 \times 5^k - 1 = 5(4m + 1) - 1 = 20m + 4 = 4(5m + 1)$, divisible by $4$. **Conclusion.** By induction, $5^n - 1$ is divisible by $4$ for all positive integers $n$.
:::
:::

::: exercise Using the formula {level=1 check="3025"}
Use [[#thm-cubes]] to evaluate $1^3 + 2^3 + \cdots + 10^3$.
::: solution
$\left(\dfrac{10 \times 11}{2}\right)^2 = 55^2 = 3025$.
:::
:::

::: exercise Where the inequality starts {level=2 check="5"}
Find the smallest positive integer $N$ such that $2^n > n^2$ for every integer $n \ge N$. Justify your answer.
::: solution
$2^4 = 16 = 4^2$, so the strict inequality fails at $n = 4$, and $N$ cannot be less than $5$. By [[#thm-two-n]], $2^n > n^2$ for every $n \ge 5$. So $N = 5$.
:::
:::

::: exercise Products of neighbours {level=2}
Prove by induction that $\displaystyle\sum_{r=1}^{n} r(r+1) = \frac{n(n+1)(n+2)}{3}$ for every positive integer $n$.
::: solution
**Basis.** $n = 1$: $1 \times 2 = 2$ and $\dfrac{1 \times 2 \times 3}{3} = 2$. **Assumption.** $\sum_{r=1}^{k} r(r+1) = \dfrac{k(k+1)(k+2)}{3}$. **Step.**

$$
\sum_{r=1}^{k+1} r(r+1) = \frac{k(k+1)(k+2)}{3} + (k+1)(k+2) = \frac{(k+1)(k+2)(k + 3)}{3},
$$

the formula for $n = k + 1$. **Conclusion.** By induction the formula holds for every positive integer $n$.
:::
:::

::: exercise A telescoping sum by induction {level=2}
Prove by induction that $\displaystyle\sum_{r=1}^{n} \frac{1}{r(r+1)} = \frac{n}{n+1}$ for every positive integer $n$.
::: solution
**Basis.** $n = 1$: $\dfrac{1}{2} = \dfrac{1}{1 + 1}$. **Assumption.** $\sum_{r=1}^{k} \dfrac{1}{r(r+1)} = \dfrac{k}{k+1}$. **Step.**

$$
\frac{k}{k+1} + \frac{1}{(k+1)(k+2)} = \frac{k(k+2) + 1}{(k+1)(k+2)} = \frac{(k+1)^2}{(k+1)(k+2)} = \frac{k+1}{k+2},
$$

the formula for $n = k + 1$. **Conclusion.** By induction it holds for every positive integer $n$.
:::
:::

::: exercise Two powers {level=2}
Prove by induction that $8^n - 3^n$ is divisible by $5$ for every positive integer $n$.
::: hint
Write $8^{k+1} - 3^{k+1} = 8(8^k - 3^k) + 8 \times 3^k - 3 \times 3^k$.
:::
::: solution
**Basis.** $8 - 3 = 5$. **Assumption.** $8^k - 3^k$ is divisible by $5$. **Step.**

$$
8^{k+1} - 3^{k+1} = 8 \times 8^k - 3 \times 3^k = 8(8^k - 3^k) + 5 \times 3^k.
$$

Both terms are divisible by $5$ (the first by the assumption), so the sum is. **Conclusion.** By induction $8^n - 3^n$ is divisible by $5$ for every positive integer $n$.
:::
:::

::: exercise A recurrence {level=3 check="39367"}
A sequence is defined by $u_1 = 3$ and $u_{n+1} = 3u_n - 2$. Prove by induction that $u_n = 2 \times 3^{n-1} + 1$, and hence find $u_{10}$.
::: hint
Work out $u_2$ and $u_3$ first to check the formula.
:::
::: solution
**Basis.** $2 \times 3^0 + 1 = 3 = u_1$. **Assumption.** $u_k = 2 \times 3^{k-1} + 1$. **Step.** $u_{k+1} = 3u_k - 2 = 3(2 \times 3^{k-1} + 1) - 2 = 2 \times 3^k + 1$, the formula for $n = k + 1$. **Conclusion.** By induction the formula holds for all positive integers $n$.

So $u_{10} = 2 \times 3^9 + 1 = 2 \times 19\,683 + 1 = 39\,367$.
:::
:::

::: exercise Factorials beat powers {level=3}
Prove by induction that $n! > 2^n$ for every integer $n \ge 4$.
::: hint
Start the basis at $n = 4$. In the step, $(k+1)! = (k+1) \times k!$, and $k + 1 > 2$.
:::
::: solution
**Basis.** $4! = 24 > 16 = 2^4$. **Assumption.** $k! > 2^k$ for some integer $k \ge 4$. **Step.** $(k+1)! = (k+1) \times k! > (k+1) \times 2^k > 2 \times 2^k = 2^{k+1}$, using $k + 1 \ge 5 > 2$. **Conclusion.** True for $n = 4$, and true for $n = k \ge 4$ implies true for $n = k + 1$; so by induction $n! > 2^n$ for every $n \ge 4$. (It fails for $n = 1, 2, 3$: $1 < 2$, $2 < 4$, $6 < 8$.)
:::
:::

::: exercise Bernoulli's inequality {level=3}
Prove that $(1 + x)^n \ge 1 + nx$ for every positive integer $n$ and every real number $x \ge -1$.
::: hint
In the step, multiply the assumption by $1 + x$, which is not negative. Why does that matter?
:::
::: solution
**Basis.** $n = 1$: $(1 + x)^1 = 1 + x$, so the inequality holds (with equality).

**Assumption.** $(1 + x)^k \ge 1 + kx$ for some positive integer $k$.

**Step.** Since $x \ge -1$, $1 + x \ge 0$, so multiplying both sides of the assumption by $1 + x$ keeps the direction of the inequality:

$$
(1 + x)^{k+1} \ge (1 + kx)(1 + x) = 1 + (k+1)x + kx^2 \ge 1 + (k+1)x,
$$

because $kx^2 \ge 0$.

**Conclusion.** By induction, $(1 + x)^n \ge 1 + nx$ for every positive integer $n$ and every $x \ge -1$. (The condition $x \ge -1$ is needed only to multiply by $1 + x$ safely; multiplying an inequality by a negative number would reverse it.)
:::
:::

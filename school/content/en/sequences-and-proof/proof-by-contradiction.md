A detective reasons: "Suppose the gardener did it. Then he was in the garden at nine o'clock. But at nine o'clock he was seen at the station, two miles away. That is impossible — so the gardener did not do it." This way of thinking — assume something, follow it to an impossible conclusion, and so reject the assumption — is one of the most powerful tools in mathematics. It is called **proof by contradiction**.

With it we can prove things that seem out of reach of a direct calculation: that $\sqrt2$ cannot be written as a fraction, however hard we search, and that the list of prime numbers never ends. Both proofs are more than two thousand years old, and they are still among the most admired arguments in mathematics. This lesson explains the method, shows how to set out such a proof, and works through these two classics and several others.

## The idea

::: definition Proof by contradiction {#def-contradiction}
To prove a statement $S$ by **contradiction**, assume that $S$ is false, and deduce from this assumption something that is certainly impossible — a **contradiction**, such as a number being both even and odd, or $0 = 1$. Since correct reasoning from a true assumption can never lead to an impossibility, the assumption must be false, so $S$ is true.
:::

A proof by contradiction has a standard shape:

1. **Assume the opposite.** Write down clearly the negation of what you want to prove: "Assume, for a contradiction, that there is a largest even number $N$."
2. **Reason.** Use the assumption, with definitions and known facts, to deduce new facts.
3. **Reach a contradiction.** Arrive at something that contradicts the assumption or a known fact, and say so.
4. **Conclude.** "This contradiction shows that the assumption was false, so…"

::: example No largest even number {#ex-largest-even}
Prove that there is no largest even number.
::: solution
Assume, for a contradiction, that there is a largest even number; call it $N$. Then $N = 2k$ for some integer $k$. Now $N + 2 = 2k + 2 = 2(k + 1)$ is also even, and $N + 2 > N$. So there is an even number larger than $N$, which contradicts the assumption that $N$ is the largest. Hence there is no largest even number.
:::
:::

Getting the negation right is the first skill. The opposite of "there is no largest even number" is "there is a largest even number". The opposite of "every $x$ has property $P$" is "*some* $x$ does not have property $P$" — not "no $x$ has it". The opposite of "$\sqrt2$ is irrational" is "$\sqrt2$ is rational".

::: example No smallest positive rational {#ex-smallest-rational}
Prove that there is no smallest positive rational number.
::: solution
Assume, for a contradiction, that there is a smallest positive rational number $q$. Then $\dfrac q2$ is also rational (if $q = \dfrac ab$ then $\dfrac q2 = \dfrac{a}{2b}$), and it is positive, and $\dfrac q2 < q$. This contradicts the assumption that $q$ is the smallest. So there is no smallest positive rational number.
:::
:::

::: quiz
You want to prove by contradiction that "every prime number greater than $2$ is odd". What should you assume?
- [ ] Every prime number greater than $2$ is even.
- [x] There is a prime number greater than $2$ that is even.
- [ ] No prime number greater than $2$ is odd.
- [ ] There is an odd number greater than $2$ that is not prime.
::: solution
The negation of "every prime greater than $2$ is odd" is "at least one prime greater than $2$ is not odd", that is, is even. From there: such a prime $p$ would be $2k$ with $k > 1$, so it would have the factor $2$ besides $1$ and itself — a contradiction.
:::
:::

## Contrapositives and a key lemma

To prove "if $P$ then $Q$", it is often easier to prove the **contrapositive**: "if not $Q$, then not $P$". The two say the same thing. If every time $Q$ fails, $P$ fails too, then whenever $P$ holds, $Q$ cannot have failed.

::: lemma Even squares {#lem-even-square}
Let $n$ be an integer. If $n^2$ is even, then $n$ is even.
:::

::: proof
We prove the contrapositive: if $n$ is not even, then $n^2$ is not even. Suppose $n$ is odd, $n = 2k + 1$. Then $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, which is odd. So whenever $n$ is odd, $n^2$ is odd; equivalently, whenever $n^2$ is even, $n$ is even.
:::

The same argument with $3$ in place of $2$ shows that if $n^2$ is a multiple of $3$, then $n$ is a multiple of $3$: if $n$ is not a multiple of $3$, then $n = 3k + 1$ or $3k + 2$, and by [[sequences-and-proof/proof#thm-square-mod3]] $n^2$ is one more than a multiple of $3$.

::: remark Contrapositive or contradiction?
A proof of the contrapositive is a direct proof of an equivalent statement; a proof by contradiction assumes the whole statement is false and hunts for any impossibility. The two are closely related: to prove "if $P$ then $Q$" by contradiction, you assume $P$ and not $Q$, and often the contradiction you reach is that $P$ fails — which is the contrapositive in disguise. When a proof by contradiction ends by contradicting its own starting fact, ask whether a contrapositive would read more simply.
:::

## The square root of 2 is irrational

::: definition Rational and irrational numbers {#def-rational}
A real number is **rational** if it can be written as $\dfrac ab$, where $a$ and $b$ are integers and $b \ne 0$. A real number that is not rational is **irrational**. Every rational number can be written **in lowest terms**, $\dfrac ab$ with $a$ and $b$ having no common factor other than $1$, by cancelling common factors.
:::

The decimals $0.75 = \dfrac34$ and $0.\dot3 = \dfrac13$ are rational. You met surds such as $\sqrt2$ and $\sqrt3$ in [[quadratics/surds]], where they were called irrational; here is the proof.

::: theorem The square root of 2 is irrational {#thm-sqrt2}
There are no integers $a$ and $b$ with $b \ne 0$ such that $\left(\dfrac ab\right)^2 = 2$. In other words, $\sqrt2$ is irrational.
:::

::: proof
Assume, for a contradiction, that $\sqrt2$ is rational. Then we can write $\sqrt2 = \dfrac ab$ in lowest terms, where $a$ and $b$ are integers with no common factor other than $1$, and $b \ne 0$.

Squaring, $2 = \dfrac{a^2}{b^2}$, so

$$
a^2 = 2b^2.
$$

So $a^2$ is even, and by [[#lem-even-square]] $a$ is even. Write $a = 2c$ for an integer $c$. Then $4c^2 = 2b^2$, so

$$
b^2 = 2c^2.
$$

So $b^2$ is even, and by [[#lem-even-square]] again $b$ is even. But now $a$ and $b$ are both even: they have the common factor $2$. This contradicts the fact that $\dfrac ab$ is in lowest terms. Hence the assumption was false, and $\sqrt2$ is irrational.
:::

::: intuition Why lowest terms?
Without lowest terms the argument still works, in a different way: it shows that if $\dfrac ab = \sqrt2$, then $a = 2c$ and $b = 2d$ are both even, so $\dfrac cd$ is another fraction equal to $\sqrt2$, with a numerator and denominator half as big. Repeating, we would get smaller and smaller positive whole numbers for ever, which is impossible: a decreasing sequence of positive integers must stop. Choosing lowest terms at the start is a neat way of packaging this "infinite descent" into one step.
:::

Rational numbers can get as close to $\sqrt2$ as we like — the decimals $1.4$, $1.41$, $1.414, \ldots$ are all rational — but none of them is ever exactly $\sqrt2$. The figure shows the closest fraction with each denominator.

::: widget sequence
a: round(n*sqrt(2))/n
N: 40
mode: terms
limit: sqrt(2)
epsilon: 0.05
caption: For each denominator $n$, the fraction $\dfrac{m}{n}$ closest to $\sqrt2$. The fractions crowd into the band around $\sqrt2$ — shrink $\varepsilon$ and they still get in, eventually — but by [[#thm-sqrt2]] no fraction ever lands exactly on the line.
:::

::: widget cobweb
g: (x + 2/x)/2
x0: 1
steps: 8
x: 0.8, 2.2
y: 0.8, 2.2
caption: The iteration $u_{n+1} = \tfrac12\left(u_n + \tfrac{2}{u_n}\right)$ from $u_1 = 1$ gives the fractions $1, \tfrac32, \tfrac{17}{12}, \tfrac{577}{408}, \ldots$ (see [[sequences-and-proof/sigma-notation]]). Each one is rational, and they close in on $\sqrt2$ extremely fast — yet, by [[#thm-sqrt2]], none of them ever reaches it. Try other starting values.
:::

::: example A rational plus an irrational {#ex-sum-irrational}
Prove that if $q$ is rational and $x$ is irrational, then $q + x$ is irrational. Deduce that $3 + \sqrt2$ is irrational.
::: solution
Assume, for a contradiction, that $q + x$ is rational, say $q + x = r$ with $r$ rational. Then $x = r - q$. Write $r = \dfrac ab$ and $q = \dfrac cd$ with integers $a, b, c, d$ and $b, d \ne 0$. Then

$$
x = \frac ab - \frac cd = \frac{ad - bc}{bd},
$$

which is a ratio of two integers with $bd \ne 0$, so $x$ is rational. This contradicts the fact that $x$ is irrational. Hence $q + x$ is irrational.

Since $3$ is rational and $\sqrt2$ is irrational by [[#thm-sqrt2]], $3 + \sqrt2$ is irrational.
:::
:::

::: example A logarithm {#ex-log}
Prove that $\log_2 3$ is irrational.
::: solution
First, $\log_2 3 > 0$, since $3 > 1$. Assume, for a contradiction, that $\log_2 3$ is rational, so $\log_2 3 = \dfrac pq$ with $p$ and $q$ positive integers. By the definition of a logarithm,

$$
2^{p/q} = 3, \qquad\text{so, raising both sides to the power } q, \qquad 2^p = 3^q.
$$

Since $p \ge 1$, the left side $2^p$ is even. The right side $3^q$ is a product of odd numbers, so it is odd (by [[sequences-and-proof/proof#thm-odd]]). An integer cannot be both even and odd — a contradiction. Hence $\log_2 3$ is irrational.
:::
:::

::: example A difference of squares {#ex-diff-squares}
Prove that there are no integers $a$ and $b$ with $a^2 - b^2 = 2$.
::: solution
Assume, for a contradiction, that $a^2 - b^2 = 2$ for some integers $a, b$. Then $(a - b)(a + b) = 2$. The two factors differ by $(a + b) - (a - b) = 2b$, an even number, so they are either both even or both odd.

- If both are odd, their product is odd, so it cannot be $2$.
- If both are even, their product is a multiple of $2 \times 2 = 4$, so it cannot be $2$.

Either way we have a contradiction, so no such integers exist.
:::
:::

::: warning Contradicting the right thing
A proof by contradiction must reach a genuine impossibility, and it must use the assumption to get there. Ending with "$a^2 = 2b^2$, which is a contradiction" is not enough: $a^2 = 2b^2$ is not obviously impossible — showing that it is impossible is the whole point of the proof. Say exactly what is contradicted ("$a$ and $b$ are both even, contradicting lowest terms") and where the assumption was used.
:::

## There are infinitely many primes

A **prime** is a whole number greater than $1$ whose only positive factors are $1$ and itself (see [[factors-and-primes/prime-numbers]]). Every whole number $N > 1$ has at least one prime factor: if $N$ is not itself prime, split it as a product of smaller numbers, and keep splitting until only primes remain. The primes get rarer as the numbers grow — there are $25$ below $100$ but only $21$ between $100$ and $200$ — so it is natural to ask whether they eventually run out.

::: theorem Infinitely many primes {#thm-primes}
There are infinitely many prime numbers.
:::

::: proof
Assume, for a contradiction, that there are only finitely many primes, and list them all: $p_1, p_2, \ldots, p_k$. Consider the number

$$
N = p_1 p_2 \cdots p_k + 1.
$$

$N$ is greater than $1$, so it has a prime factor $p$. Since the list contains every prime, $p$ is one of $p_1, \ldots, p_k$, so $p$ divides the product $p_1p_2\cdots p_k$. But $p$ also divides $N$, so it divides the difference $N - p_1p_2\cdots p_k = 1$. No prime divides $1$ — a contradiction. Hence there are infinitely many primes.
:::

::: warning N need not be prime
A common mistake is to say that $N = p_1p_2\cdots p_k + 1$ "is a new prime". It need not be: $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30\,031 = 59 \times 509$. The proof only needs $N$ to have *some* prime factor that is not on the list — here $59$ and $509$ are both missing from the list $2, 3, 5, 7, 11, 13$.
:::

::: example At least one large number {#ex-average}
Five whole numbers add up to $100$. Prove that at least one of them is $20$ or more.
::: solution
Assume, for a contradiction, that all five numbers are less than $20$. Since they are whole numbers, each is at most $19$, so their sum is at most $5 \times 19 = 95$. But the sum is $100$, and $100 > 95$ — a contradiction. So at least one of the numbers is at least $20$. (The same reasoning shows, in general, that some number in a list is at least the mean of the list.)
:::
:::

::: quiz
Which of these numbers is rational?
- [ ] $\sqrt2 + 1$
- [x] $\left(\sqrt2 + 1\right)\left(\sqrt2 - 1\right)$
- [ ] $3\sqrt2$
- [ ] $\log_2 3$
::: solution
$\left(\sqrt2 + 1\right)\left(\sqrt2 - 1\right) = 2 - 1 = 1$, which is rational. $\sqrt2 + 1$ is irrational by [[#ex-sum-irrational]]; $3\sqrt2$ is irrational because if $3\sqrt2 = r$ were rational, then $\sqrt2 = \dfrac r3$ would be too; and $\log_2 3$ is irrational by [[#ex-log]]. Products and sums of irrational numbers can be rational, so each case needs its own argument.
:::
:::

::: application Why some problems cannot be solved
Proof by contradiction is how mathematicians show that something is *impossible*, which a search, however long, could never do. In 1936 Alan Turing used a contradiction to show that no computer program can correctly decide, for every program and input, whether that program will eventually stop: assuming such a "halting checker" exists, he built a program that would stop exactly when the checker said it would not. This result marks a permanent limit on what computers can do, and the same style of argument shows that some equations have no whole-number solutions and that some constructions with ruler and compasses cannot be done.
:::

::: history
The discovery that $\sqrt2$ is not a ratio of whole numbers is credited to the followers of Pythagoras in ancient Greece, perhaps in the fifth century BC; stories that the discoverer was drowned for revealing it are legends with no reliable evidence. Aristotle refers to the proof that the diagonal of a square cannot be measured by its side, because otherwise odd numbers would equal even ones — the argument of [[#thm-sqrt2]]. Euclid's *Elements* (about 300 BC) proves in Book IX that the primes are more than any given list; the version above, phrased as a proof by contradiction, is how it is usually told today.
:::

## Where this leads

Proof by contradiction appears throughout mathematics. In [[sequences-and-proof/proof-by-induction]] the principle of induction itself is justified by contradiction, using the fact that every non-empty set of positive integers has a smallest member. The proof that there are infinitely many primes is the starting point of number theory, continued in [[olympiad-number-theory-1/primes-and-divisors]], and the argument for $\sqrt2$ extends to show that $\sqrt n$ is irrational whenever $n$ is a whole number that is not a perfect square.

::: summary
- To prove $S$ by contradiction: assume $S$ is false, deduce an impossibility, and conclude that $S$ is true.
- Negate carefully: the opposite of "every $x$ has $P$" is "some $x$ does not have $P$".
- To prove "if $P$ then $Q$", you may prove the contrapositive "if not $Q$ then not $P$"; for example, $n^2$ even $\Rightarrow$ $n$ even.
- $\sqrt2$ is irrational: from $\sqrt2 = \frac ab$ in lowest terms, both $a$ and $b$ turn out even.
- There are infinitely many primes: $p_1p_2\cdots p_k + 1$ has a prime factor not on any finite list — but it need not be prime itself.
- Say exactly what the contradiction is and where the assumption was used.
:::

## Exercises

::: exercise Euclid's number {level=1 check="59"}
Find the smallest prime factor of $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1$. Explain why it cannot be any of the primes $2, 3, 5, 7, 11, 13$.
::: solution
The number is $30\,031$. Each of $2, 3, 5, 7, 11, 13$ divides $30\,030$, so it leaves remainder $1$ when dividing $30\,031$; none of them is a factor. Trying the next primes, $17, 19, 23, 29, 31, 37, 41, 43, 47, 53$ do not divide $30\,031$, but $59$ does: $30\,031 = 59 \times 509$. So the smallest prime factor is $59$.
:::
:::

::: exercise Odd squares {level=1}
Prove that if $n^2$ is odd, then $n$ is odd.
::: solution
Prove the contrapositive: if $n$ is even, then $n^2$ is even. If $n = 2k$, then $n^2 = 4k^2 = 2(2k^2)$, which is even. So whenever $n^2$ is odd, $n$ cannot be even, so $n$ is odd.
:::
:::

::: exercise No largest odd number {level=1}
Prove by contradiction that there is no largest odd number.
::: solution
Assume there is a largest odd number $N = 2k + 1$. Then $N + 2 = 2(k + 1) + 1$ is odd and larger than $N$, contradicting the assumption. So there is no largest odd number.
:::
:::

::: exercise The square root of 3 {level=2}
Prove that $\sqrt3$ is irrational.
::: hint
Follow [[#thm-sqrt2]], using the fact that if $n^2$ is a multiple of $3$ then $n$ is a multiple of $3$.
:::
::: solution
Assume $\sqrt3 = \dfrac ab$ in lowest terms. Then $a^2 = 3b^2$, so $a^2$ is a multiple of $3$, and therefore $a$ is a multiple of $3$ (if $a$ were not, $a^2$ would be one more than a multiple of $3$, by [[sequences-and-proof/proof#thm-square-mod3]]). Write $a = 3c$: then $9c^2 = 3b^2$, so $b^2 = 3c^2$, and in the same way $b$ is a multiple of $3$. So $a$ and $b$ have the common factor $3$, contradicting lowest terms. Hence $\sqrt3$ is irrational.
:::
:::

::: exercise A rational times an irrational {level=2}
Prove that if $q$ is a non-zero rational number and $x$ is irrational, then $qx$ is irrational.
::: solution
Assume $qx = r$ is rational. Since $q \ne 0$, $x = \dfrac rq$. Writing $r = \dfrac ab$ and $q = \dfrac cd$ with $c \ne 0$, we get $x = \dfrac{ad}{bc}$, a ratio of integers with $bc \ne 0$, so $x$ is rational — a contradiction. Hence $qx$ is irrational. (The condition $q \ne 0$ matters: $0 \times \sqrt2 = 0$ is rational.)
:::
:::

::: exercise Another logarithm {level=2}
Prove that $\log_2 10$ is irrational.
::: solution
Since $10 > 1$, $\log_2 10 > 0$. Assume $\log_2 10 = \dfrac pq$ with $p, q$ positive integers. Then $2^{p/q} = 10$, so $2^p = 10^q = 2^q \times 5^q$. The right side has the factor $5$ (as $q \ge 1$), but the only prime factor of $2^p$ is $2$, so $5$ does not divide $2^p$ — a contradiction. Hence $\log_2 10$ is irrational.
:::
:::

::: exercise No integer solutions {level=2}
Prove that there are no integers $x$ and $y$ with $x^2 = 4y + 2$.
::: hint
Is $x$ even or odd? What does that say about $x^2$ and $4$?
:::
::: solution
Assume such integers exist. Then $x^2 = 2(2y + 1)$ is even, so by [[#lem-even-square]] $x$ is even, $x = 2k$, and $x^2 = 4k^2$ is a multiple of $4$. But $4y + 2$ leaves remainder $2$ on division by $4$, so it is not a multiple of $4$ — a contradiction. So there are no such integers.
:::
:::

::: exercise A sum of surds {level=3}
Prove that $\sqrt2 + \sqrt3$ is irrational.
::: hint
Suppose $\sqrt2 + \sqrt3 = r$ is rational and square both sides.
:::
::: solution
Assume $\sqrt2 + \sqrt3 = r$, with $r$ rational. Squaring, $2 + 2\sqrt6 + 3 = r^2$, so

$$
\sqrt6 = \frac{r^2 - 5}{2},
$$

which is rational. But $\sqrt6$ is irrational: if $\sqrt6 = \dfrac ab$ in lowest terms, then $a^2 = 6b^2$ is even, so $a$ is even by [[#lem-even-square]]; writing $a = 2c$, $4c^2 = 6b^2$ gives $3b^2 = 2c^2$, which is even. If $b$ were odd, $3b^2$ would be a product of odd numbers and so odd; hence $b$ is even. Then $a$ and $b$ are both even, contradicting lowest terms. This contradiction shows that $\sqrt2 + \sqrt3$ is irrational.
:::
:::

::: exercise Primes of the form 4k + 3 {level=3}
Prove that there are infinitely many primes that leave remainder $3$ on division by $4$.
::: hint
Suppose $p_1, \ldots, p_k$ are all such primes, and consider $N = 4p_1p_2\cdots p_k - 1$. What happens when you multiply numbers of the form $4m + 1$?
:::
::: solution
First, the product of two numbers of the form $4m + 1$ is again of that form: $(4a + 1)(4b + 1) = 4(4ab + a + b) + 1$. So any product of such numbers is of the form $4m + 1$.

Assume there are only finitely many primes of the form $4k + 3$, namely $p_1, \ldots, p_k$, and let $N = 4p_1p_2\cdots p_k - 1$. Then $N = 4(p_1\cdots p_k - 1) + 3$ is of the form $4m + 3$, and it is odd, so all its prime factors are odd, each of the form $4m + 1$ or $4m + 3$. If all of them were of the form $4m + 1$, then $N$ would be too, which it is not. So $N$ has a prime factor $p$ of the form $4m + 3$, which must be one of $p_1, \ldots, p_k$. Then $p$ divides $4p_1\cdots p_k$ and $N$, so it divides their difference, $1$ — a contradiction. Hence there are infinitely many primes of the form $4k + 3$.
:::
:::

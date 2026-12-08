Write the numbers $1, 2, 3, \dots, 10$ in a row and put a $+$ or a $-$ sign in front of each one. Can you choose the signs so that the total is $0$? You could try all $2^{10} = 1024$ choices, but there is a much faster answer: **no**. The sum $1 + 2 + \dots + 10 = 55$ is odd. Changing the sign of a number $a$ changes the total by $2a$, an even number, so the total stays odd whatever you do — and $0$ is even.

That argument used nothing but **parity**: whether a number is odd or even. Parity, and its big brother "remainders of squares", are among the most useful ideas in competition mathematics, because they prove that something is **impossible** without trying all the cases. In this chapter we collect the rules, then look closely at perfect squares: what remainders they can leave modulo $3$, $4$ and $8$, what their last digits can be, and how to show that a number is not a square.

## Odd and even

::: definition Parity {#def-parity}
An integer $n$ is **even** if $n = 2k$ for some integer $k$, and **odd** if $n = 2k + 1$. Every integer is exactly one of the two; this is called its **parity**. Two integers have the **same parity** if both are even or both are odd, that is, if $a \equiv b \pmod 2$.
:::

The rules for adding and multiplying odd and even numbers are familiar, but it pays to state them in a form that handles many numbers at once.

::: theorem Parity rules {#thm-parity}
1. A sum of integers is odd if and only if it has an **odd number of odd terms**.
2. A product of integers is odd if and only if **every** factor is odd.
3. For any integers $a$ and $b$, the numbers $a + b$ and $a - b$ have the same parity.
:::

::: proof
Work modulo $2$, where every even number is $\equiv 0$ and every odd number is $\equiv 1$ ([[olympiad-number-theory-1/congruences]]).

1. The sum is $\equiv$ (number of odd terms) $\times 1 \pmod 2$, so it is odd exactly when that count is odd.
2. If one factor is $\equiv 0$, the product is $\equiv 0$. If all are $\equiv 1$, the product is $\equiv 1$.
3. $(a + b) - (a - b) = 2b$ is even, so $a + b \equiv a - b \pmod 2$.
:::

Rule 3 is the one people forget, and it is the key to many equations.

::: example Handshakes {#ex-handshakes}
At a party of $25$ people, is it possible that everybody shakes hands with exactly $3$ others?
::: solution
**Idea:** count the same thing in two ways and compare parities.

Add up, over all $25$ people, the number of hands each person shakes: $25 \cdot 3 = 75$. Each handshake involves two people, so it is counted exactly twice in this total; hence the total is $2 \times (\text{number of handshakes})$, an even number. But $75$ is odd. So it is impossible.

The same argument shows: in any group, the number of people who shake an *odd* number of hands is even.
:::
:::

::: example Signs again {#ex-signs}
For which $n$ can the signs in $\pm 1 \pm 2 \pm 3 \pm \dots \pm n$ be chosen so that the total is $0$? Find the answer for $n \le 8$.
::: solution
**Idea:** parity gives a necessary condition; a construction shows it is enough.

As in the introduction, the total always has the same parity as $1 + 2 + \dots + n = \frac{n(n+1)}{2}$. So a total of $0$ needs $\frac{n(n+1)}{2}$ to be even. For $n = 1, \dots, 8$ these sums are $1, 3, 6, 10, 15, 21, 28, 36$, so only $n = 3, 4, 7, 8$ can work. They do:

$$
\begin{aligned}
n = 3&: \ 1 + 2 - 3 = 0, \\
n = 4&: \ 1 - 2 - 3 + 4 = 0, \\
n = 7&: \ 1 + 2 - 3 + 4 - 5 - 6 + 7 = 0, \\
n = 8&: \ (1 - 2 - 3 + 4) + (5 - 6 - 7 + 8) = 0.
\end{aligned}
$$

So the answer for $n \le 8$ is $n \in \{3, 4, 7, 8\}$. (In general, the blocks $a - (a+1) - (a+2) + (a+3) = 0$ show that the answer is exactly those $n$ with $n \equiv 0$ or $3 \pmod 4$.)
:::
:::

::: quiz
Five whole numbers add up to $100$. What can you say?
- [ ] All five can be odd
- [x] An even number of them are odd
- [ ] Exactly two of them are odd
- [ ] At least one of them is odd
::: solution
By [[#thm-parity]], the sum $100$ is even, so the number of odd terms is even: $0$, $2$ or $4$. All five odd is impossible, and "at least one odd" or "exactly two odd" need not be true: $20 + 20 + 20 + 20 + 20 = 100$ has none.
:::
:::

## Differences of squares

Parity becomes really powerful when combined with factorising. The classic case is $x^2 - y^2 = (x - y)(x + y)$: by rule 3 of [[#thm-parity]], the two factors have the **same parity**.

::: theorem Which numbers are differences of squares {#thm-diff-squares}
An integer $n$ can be written as $x^2 - y^2$ with integers $x$, $y$ if and only if $n$ is odd or a multiple of $4$; that is, if and only if $n \not\equiv 2 \pmod 4$.
:::

::: proof
*Necessity.* If $n = (x - y)(x + y)$, the two factors have the same parity. If both are odd, $n$ is odd; if both are even, $n$ is a multiple of $2 \cdot 2 = 4$. Either way $n \not\equiv 2 \pmod 4$.

*Sufficiency.* If $n = 2k + 1$ is odd, then $n = (k + 1)^2 - k^2$. If $n = 4k$, then $n = (k + 1)^2 - (k - 1)^2$, since $(k+1)^2 - (k-1)^2 = 4k$.
:::

::: example 2026 and 2027 {#ex-2026}
Can $2026$ be written as the difference of two squares? Can $2027$?
::: solution
$2026 = 4 \cdot 506 + 2 \equiv 2 \pmod 4$, so by [[#thm-diff-squares]] it is **not** a difference of two squares. $2027$ is odd: $2027 = 1014^2 - 1013^2$ (indeed $1014^2 - 1013^2 = (1014 - 1013)(1014 + 1013) = 2027$).
:::
:::

## Squares modulo 3, 4 and 8

A square cannot leave just any remainder. Checking all remainders of $n$ (as in [[olympiad-number-theory-1/congruences]]) gives a short list for each modulus.

::: theorem Remainders of squares {#thm-square-residues}
For every integer $n$:

1. $n^2 \equiv 0$ or $1 \pmod 3$;
2. $n^2 \equiv 0$ or $1 \pmod 4$ — it is $0$ when $n$ is even and $1$ when $n$ is odd;
3. if $n$ is odd, $n^2 \equiv 1 \pmod 8$; in general $n^2 \equiv 0, 1$ or $4 \pmod 8$;
4. the last digit of $n^2$ is $0, 1, 4, 5, 6$ or $9$.
:::

::: proof
1. $n \equiv 0, 1, 2 \pmod 3$ gives $n^2 \equiv 0, 1, 4 \equiv 1$.
2. If $n = 2k$, $n^2 = 4k^2 \equiv 0$. If $n = 2k + 1$, $n^2 = 4k^2 + 4k + 1 \equiv 1 \pmod 4$.
3. If $n = 2k + 1$, $n^2 = 4k(k + 1) + 1$. One of $k$, $k + 1$ is even, so $8 \mid 4k(k+1)$, and $n^2 \equiv 1 \pmod 8$. If $n = 2k$, $n^2 = 4k^2$, which is $\equiv 0$ or $4 \pmod 8$ as $k$ is even or odd.
4. The last digit of $n^2$ depends only on the last digit of $n$; squaring $0, 1, \dots, 9$ gives last digits $0, 1, 4, 9, 6, 5, 6, 9, 4, 1$.
:::

::: widget modular
n: 8
mode: multiply
a: 3
caption: The multiplication table modulo $8$. The squares lie on the diagonal from top left to bottom right: only $0$, $1$ and $4$ appear there, and every odd row meets the diagonal at $1$. Change $n$ to $3$, $4$ or $10$ to see the other parts of [[#thm-square-residues]].
:::

These short lists prove that many numbers are not squares, and that many equations have no solutions.

::: example Ones are never squares {#ex-repunits}
Prove that none of the numbers $11, 111, 1111, 11111, \dots$ is a perfect square.
::: solution
**Idea:** the last two digits decide the remainder modulo $4$.

Each of these numbers is $100m + 11$ for some whole number $m$, and $100 \equiv 0 \pmod 4$, so it is $\equiv 11 \equiv 3 \pmod 4$. By [[#thm-square-residues]], a square is $\equiv 0$ or $1 \pmod 4$. So none of them is a square. (The number $1$ itself is a square, which is why the list starts at $11$.)
:::
:::

::: example Sums of squares {#ex-sum-squares}
(a) Prove that no integer of the form $4k + 3$ is a sum of two squares. (b) Prove that no integer of the form $8k + 7$ is a sum of three squares. (c) Write $2026$ as a sum of two squares.
::: solution
**Idea:** add up the possible remainders of squares and see which totals are missing.

(a) Each square is $\equiv 0$ or $1 \pmod 4$, so a sum of two squares is $\equiv 0$, $1$ or $2 \pmod 4$ — never $3$.

(b) Each square is $\equiv 0$, $1$ or $4 \pmod 8$. Sums of three of these: $0, 1, 2, 3, 4, 5, 6, 8 \equiv 0, 9 \equiv 1, 12 \equiv 4$. The remainder $7$ never appears.

(c) $2026 \equiv 2 \pmod 4$, so (a) does not rule it out. Since $45^2 = 2025$, we find $2026 = 45^2 + 1^2$. (It is the only way with positive whole numbers.)
:::
:::

::: warning The lists only rule things out
[[#thm-square-residues]] gives *necessary* conditions, not sufficient ones. A number that passes every test need not be a square: $40 \equiv 1 \pmod 3$, $40 \equiv 0 \pmod 4$, $40 \equiv 0 \pmod 8$ and $40$ ends in $0$, all allowed for squares — yet $6^2 = 36 < 40 < 49 = 7^2$. Use the lists to prove that something is **not** a square; to prove that something **is** a square, you must exhibit its square root.
:::

## Squeezed between squares

A second way to show a number is not a square uses size, not remainders: there is no square strictly between two consecutive squares.

::: theorem No square between consecutive squares {#thm-squeeze}
For every whole number $n$, no perfect square lies strictly between $n^2$ and $(n + 1)^2$. Consequently, if $n^2 < N < (n+1)^2$, then $N$ is not a perfect square.
:::

::: proof
For whole numbers $m \ge 0$ and $n \ge 0$, $m^2 > n^2$ means $m > n$, so $m \ge n + 1$, and then $m^2 \ge (n+1)^2$. So $n^2 < m^2 < (n+1)^2$ is impossible.
:::

::: example Consecutive numbers {#ex-consecutive}
Prove that the product $n(n+1)$ of two consecutive positive integers is never a perfect square, and that $n^2 + n + 1$ is never a perfect square for $n \ge 1$.
::: solution
**Idea:** trap the number between two consecutive squares.

$n^2 < n^2 + n < n^2 + 2n + 1 = (n + 1)^2$ for $n \ge 1$, so $n(n+1) = n^2 + n$ is not a square by [[#thm-squeeze]].

Similarly $n^2 < n^2 + n + 1 < n^2 + 2n + 1 = (n+1)^2$ when $n \ge 1$ (the right inequality is $n + 1 < 2n + 1$, true for $n \ge 1$). So $n^2 + n + 1$ is not a square either.
:::
:::

::: history
Parity is one of the oldest ideas in mathematics: the Pythagoreans in ancient Greece divided numbers into odd and even, and the proof that $\sqrt{2}$ is irrational, known to Greek mathematicians by the time of Plato and Aristotle, is a parity argument (if $p^2 = 2q^2$ in lowest terms, $p$ must be even, and then so must $q$). Pierre de Fermat stated in the 17th century that an odd prime is a sum of two squares exactly when it leaves remainder $1$ on division by $4$; Leonhard Euler published the first proof in the 18th century. Adrien-Marie Legendre and Carl Friedrich Gauss showed around 1800 that a whole number is a sum of three squares exactly when it is not of the form $4^a(8k + 7)$ — the "easy half" of which is part (b) of [[#ex-sum-squares]].
:::

## Where this leads

Parity and remainders of squares are the first tools to try on an equation in whole numbers: in [[olympiad-number-theory-1/integer-equations]] they rule out solutions or cut down the cases. In [[olympiad-combinatorics-1/invariants]] parity becomes an **invariant**, a quantity that never changes during a process. And in [[olympiad-number-theory-2/quadratic-residues]] we study systematically which remainders squares can leave modulo any prime.

::: summary
- A sum is odd exactly when it has an odd number of odd terms; a product is odd exactly when all factors are odd ([[#thm-parity]]).
- $a + b$ and $a - b$ always have the same parity, so $x^2 - y^2 = (x-y)(x+y)$ is odd or a multiple of $4$; $n$ is a difference of two squares exactly when $n \not\equiv 2 \pmod 4$ ([[#thm-diff-squares]]).
- Counting the same thing twice (like handshakes) often reveals a hidden factor $2$.
- Squares are $\equiv 0, 1 \pmod 3$, $\equiv 0, 1 \pmod 4$, $\equiv 0, 1, 4 \pmod 8$ (odd squares $\equiv 1$), and end in $0, 1, 4, 5, 6, 9$ ([[#thm-square-residues]]).
- These lists prove that numbers are **not** squares, and that sums of two or three squares miss some remainders.
- No square lies strictly between $n^2$ and $(n+1)^2$: trapping a number there proves it is not a square ([[#thm-squeeze]]).
:::

## Exercises

::: exercise Odd squares modulo 8 {level=1 check="1"}
What remainder does the square of an odd number leave when divided by $8$?
::: solution
By [[#thm-square-residues]], $(2k + 1)^2 = 4k(k+1) + 1$ and $k(k+1)$ is even, so the remainder is $1$. For example $7^2 = 49 = 48 + 1$.
:::
:::

::: exercise Five odd numbers {level=1}
Can five odd numbers add up to $100$? Can five odd numbers add up to $101$?
::: solution
By [[#thm-parity]], a sum of five odd numbers has an odd number of odd terms, so it is odd. Hence it cannot be $100$. It can be $101$, for example $1 + 1 + 1 + 1 + 97 = 101$.
:::
:::

::: exercise Differences of squares up to 50 {level=2 check="37"}
How many of the numbers $1, 2, 3, \dots, 50$ can be written as $x^2 - y^2$ with whole numbers $x$ and $y$?
::: solution
**Idea:** by [[#thm-diff-squares]], count the numbers that are **not** $\equiv 2 \pmod 4$.

The numbers $\equiv 2 \pmod 4$ up to $50$ are $2, 6, 10, \dots, 50$: there are $\frac{50 - 2}{4} + 1 = 13$ of them. The other $50 - 13 = 37$ numbers are differences of two squares. (The constructions in the proof use whole numbers: $(k+1)^2 - k^2$ and $(k+1)^2 - (k-1)^2$ with $k \ge 1$.)
:::
:::

::: exercise Three squares {level=2}
Prove that $2023$ cannot be written as a sum of three perfect squares.
::: solution
**Idea:** use [[#ex-sum-squares]] (b).

$2023 = 8 \cdot 252 + 7 \equiv 7 \pmod 8$. Every square is $\equiv 0$, $1$ or $4 \pmod 8$, and no sum of three such remainders is $\equiv 7 \pmod 8$. So $2023$ is not a sum of three squares.
:::
:::

::: exercise A knight's tour back home {level=2}
A knight starts on a corner square of a chessboard. Can it return to its starting square after exactly $25$ moves?
::: hint
What happens to the colour of the knight's square at each move?
:::
::: solution
**Idea:** a parity invariant. A knight's move goes $2$ squares in one direction and $1$ in the other, so the sum of its row and column numbers changes by $\pm 1 \pm 2$, an odd number: the knight always lands on a square of the *other* colour. After an odd number of moves it is on the opposite colour from where it started, so after $25$ moves it cannot be back on its starting square.
:::
:::

::: exercise Pythagorean triples and 3 {level=3}
Prove that if $a^2 + b^2 = c^2$ for integers $a$, $b$, $c$, then $3 \mid ab$.
::: hint
Suppose neither $a$ nor $b$ is a multiple of $3$ and look modulo $3$.
:::
::: solution
**Idea:** squares modulo $3$ are only $0$ or $1$.

Suppose $3 \nmid a$ and $3 \nmid b$. Then by [[#thm-square-residues]] $a^2 \equiv 1$ and $b^2 \equiv 1 \pmod 3$, so $c^2 = a^2 + b^2 \equiv 2 \pmod 3$. But a square is never $\equiv 2 \pmod 3$. This contradiction shows that $3 \mid a$ or $3 \mid b$, so $3 \mid ab$. (Example: $3^2 + 4^2 = 5^2$ and $3 \mid 12$.)
:::
:::

::: exercise Four consecutive numbers {level=3}
Prove that the product of four consecutive positive integers is never a perfect square.
::: hint
Multiply $n(n+3)$ and $(n+1)(n+2)$ first, and write $m = n^2 + 3n$.
:::
::: solution
**Idea:** the product is one less than a square, so it is trapped between two consecutive squares.

$n(n+1)(n+2)(n+3) = [n(n+3)]\,[(n+1)(n+2)] = (n^2 + 3n)(n^2 + 3n + 2)$. With $m = n^2 + 3n$ this is $m(m + 2) = m^2 + 2m = (m + 1)^2 - 1$.

For $n \ge 1$, $m \ge 4$, so $m^2 < m^2 + 2m < (m+1)^2$. By [[#thm-squeeze]] the product is not a square. (A nice by-product: the product of four consecutive integers, plus $1$, is always a square, $(n^2 + 3n + 1)^2$.)
:::
:::

::: exercise No solutions by descent {level=3}
Prove that the equation $x^2 + y^2 = 3z^2$ has no solution in positive integers.
::: hint
Show that $x$ and $y$ must both be multiples of $3$; then $z$ must be too. Why is that impossible?
:::
::: solution
**Idea:** "infinite descent": any solution would produce a smaller one, which cannot go on for ever.

Suppose there is a solution in positive integers, and choose one with $z$ as small as possible. Modulo $3$ the right-hand side is $0$, so $x^2 + y^2 \equiv 0 \pmod 3$. Squares are $\equiv 0$ or $1$, so the only way is $x^2 \equiv y^2 \equiv 0$, that is, $3 \mid x$ and $3 \mid y$ (if $3 \nmid x$, then $x^2 \equiv 1$).

Write $x = 3x_1$, $y = 3y_1$. Then $9x_1^2 + 9y_1^2 = 3z^2$, so $z^2 = 3(x_1^2 + y_1^2)$, and $3 \mid z^2$, hence $3 \mid z$: $z = 3z_1$. Substituting, $9z_1^2 = 3(x_1^2 + y_1^2)$, that is $x_1^2 + y_1^2 = 3z_1^2$. So $(x_1, y_1, z_1)$ is another solution in positive integers, with $z_1 = z/3 < z$. This contradicts the choice of $z$ as the smallest. Hence there is no solution.
:::
:::

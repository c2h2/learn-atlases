Try the formula $n^2 + n + 41$ for $n = 0, 1, 2, 3, \ldots$: it gives $41, 43, 47, 53, 61, 71, 83, \ldots$, and every one of them is prime. Keep going, and you will find primes for $n = 10$, $n = 20$, $n = 30$, every value up to $n = 39$. Forty prime numbers in a row! Surely the formula always gives a prime?

It does not. For $n = 40$ it gives $40^2 + 40 + 41 = 1681 = 41^2$, which is not prime. However many examples agree with a pattern, they cannot guarantee that the next one will. To be certain that a statement is true for *every* number — including the ones nobody will ever check — mathematicians need a **proof**: an argument in which each step follows by logic from what is already known.

This lesson is about how to write such arguments. It covers **proof by deduction** (reasoning step by step from known facts), **proof by exhaustion** (checking every case, when there are finitely many), and **disproof by counter-example** (one case is enough to show a statement is false). Two more methods follow in [[sequences-and-proof/proof-by-contradiction]] and [[sequences-and-proof/proof-by-induction]].

## Statements, conjectures and proofs

::: definition Statement, conjecture, proof {#def-proof}
A **statement** is a sentence that is either true or false, such as "$7$ is prime" or "the sum of two odd numbers is odd". A statement that someone believes to be true but has not proved is a **conjecture**. A **proof** of a statement is a chain of logical steps that starts from definitions and facts already known to be true and ends with the statement. A statement that has been proved is a **theorem**.
:::

Many statements have the form "if $P$, then $Q$". We write $P \Rightarrow Q$, read "$P$ implies $Q$": whenever $P$ is true, $Q$ is true as well. For example, "$x = 3 \Rightarrow x^2 = 9$" is true. The **converse**, $Q \Rightarrow P$, may be false: $x^2 = 9$ does not imply $x = 3$, because $x$ could be $-3$. When both directions hold we write $P \Leftrightarrow Q$, read "$P$ if and only if $Q$": for example $2x + 1 = 7 \Leftrightarrow x = 3$.

::: definition Even and odd {#def-parity}
An integer $n$ is **even** if $n = 2k$ for some integer $k$, and **odd** if $n = 2k + 1$ for some integer $k$. Every integer is either even or odd, but not both. More generally, $n$ is **divisible** by $m$ (or a **multiple** of $m$) if $n = mk$ for some integer $k$.
:::

These definitions are what let us prove facts about *all* even or odd numbers at once: instead of a particular number such as $6$ or $13$, we work with $2k$ or $2k + 1$, where $k$ could be any integer.

## Proof by deduction

A **proof by deduction** (or **direct proof**) starts from what we are told, uses definitions, algebra and known results, and arrives at what we want. Here is a first example.

::: theorem Odd plus odd, odd times odd {#thm-odd}
The sum of two odd numbers is even, and the product of two odd numbers is odd.
:::

::: proof
Let the two odd numbers be $m = 2a + 1$ and $n = 2b + 1$, where $a$ and $b$ are integers. (We must use *different* letters $a$ and $b$: the two numbers need not be the same.) Then

$$
m + n = 2a + 2b + 2 = 2(a + b + 1),
$$

which is $2$ times the integer $a + b + 1$, so $m + n$ is even. And

$$
mn = (2a+1)(2b+1) = 4ab + 2a + 2b + 1 = 2(2ab + a + b) + 1,
$$

which is $2$ times an integer, plus $1$, so $mn$ is odd.
:::

Notice the shape: the proof begins with "Let…", introducing letters for general numbers; it uses the definitions to write them in algebra; it manipulates the algebra; and it ends by saying, in words, why the result has the required form.

::: theorem Consecutive numbers {#thm-consecutive}
For every integer $n$, the product $n(n+1)$ of two consecutive integers is even.
:::

::: proof
Either $n$ is even or $n$ is odd. If $n$ is even, then $n = 2k$ and $n(n+1) = 2k(n+1)$, which is even. If $n$ is odd, then $n + 1$ is even, say $n + 1 = 2k$, and $n(n+1) = 2kn$, which is even. In both cases $n(n+1)$ is even.
:::

This proof splits into two cases that between them cover every integer — a small proof by exhaustion inside a deduction. It is a useful tool, as the next result shows.

::: theorem Odd squares {#thm-odd-square}
The square of every odd number is one more than a multiple of $8$.
:::

::: proof
Let the odd number be $2k + 1$, where $k$ is an integer. Then

$$
(2k + 1)^2 = 4k^2 + 4k + 1 = 4k(k + 1) + 1.
$$

By [[#thm-consecutive]], $k(k+1)$ is even, say $k(k+1) = 2m$. So $(2k+1)^2 = 4 \times 2m + 1 = 8m + 1$, which is one more than a multiple of $8$.
:::

Check: $3^2 = 9 = 8 + 1$, $5^2 = 25 = 24 + 1$, $7^2 = 49 = 48 + 1$, $11^2 = 121 = 120 + 1$. The checks do not prove the theorem — the algebra does — but they are a good way to catch a slip.

::: example A multiple of 12 {#ex-twelve}
Prove that $(n + 3)^2 - (n - 3)^2$ is a multiple of $12$ for every integer $n$.
::: solution
Expanding,

$$
(n+3)^2 - (n-3)^2 = (n^2 + 6n + 9) - (n^2 - 6n + 9) = 12n.
$$

Since $n$ is an integer, $12n$ is $12$ times an integer, so it is a multiple of $12$. (Factorising as a difference of two squares gives the same result faster: $\bigl((n+3) - (n-3)\bigr)\bigl((n+3) + (n-3)\bigr) = 6 \times 2n = 12n$.)
:::
:::

::: example Consecutive odd numbers {#ex-consec-odd}
Prove that the sum of any two consecutive odd numbers is a multiple of $4$.
::: solution
Let the smaller odd number be $2k + 1$, where $k$ is an integer. The next odd number is $2k + 3$. Their sum is

$$
(2k + 1) + (2k + 3) = 4k + 4 = 4(k + 1),
$$

which is $4$ times the integer $k + 1$, so it is a multiple of $4$. (Check: $7 + 9 = 16$ and $11 + 13 = 24$.)
:::
:::

::: quiz
A student wants to prove that the sum of any odd number and any even number is odd. Which is the best start?
- [ ] Let the numbers be $3$ and $4$.
- [ ] Let the numbers be $2n + 1$ and $2n$.
- [x] Let the numbers be $2a + 1$ and $2b$, where $a$ and $b$ are integers.
- [ ] Let the numbers be $n$ and $n + 1$.
::: solution
The numbers must be general, and independent of each other. Using $3$ and $4$ only checks one case. Using $2n + 1$ and $2n$ (or $n$ and $n+1$) proves the result only for *consecutive* numbers, such as $7$ and $6$, not for $7$ and $100$. With $2a + 1$ and $2b$ the sum is $2(a + b) + 1$, which is odd.
:::
:::

Proofs by deduction are not only about whole numbers. Inequalities can be proved by starting from a fact we know is true — very often, that a square is never negative.

::: theorem The arithmetic and geometric means {#thm-amgm}
For any positive real numbers $a$ and $b$,

$$
\frac{a + b}{2} \ge \sqrt{ab},
$$ {#eq-amgm}

with equality only when $a = b$. (The left side is the **arithmetic mean** of $a$ and $b$, the right side their **geometric mean**.)
:::

::: proof
Since $a$ and $b$ are positive, $\sqrt a$ and $\sqrt b$ are real numbers, and the square of any real number is at least $0$:

$$
\left(\sqrt a - \sqrt b\right)^2 \ge 0.
$$

Expanding, $a - 2\sqrt a\sqrt b + b \ge 0$, so $a + b \ge 2\sqrt{ab}$, and dividing by $2$ gives [[#eq-amgm]]. Equality holds only when $\sqrt a - \sqrt b = 0$, that is when $a = b$.
:::

Putting $b = \dfrac1a$ gives a famous special case: for every positive $x$, $x + \dfrac1x \ge 2$, with equality only at $x = 1$.

::: widget plot
f: x + 1/x; 2
x: 0.1, 5
y: 0, 6
labels: y = x + 1/x; y = 2
points: 1, 2
caption: For positive $x$, the curve $y = x + \dfrac1x$ never goes below the line $y = 2$, and touches it only at $(1, 2)$. The picture suggests the inequality; [[#thm-amgm]] proves it.
:::

::: example An inequality by deduction {#ex-inequality}
Prove that for all real numbers $x$ and $y$, $x^2 + y^2 \ge 2xy$, and deduce that a rectangle with a fixed perimeter has the largest area when it is a square.
::: solution
For all real $x$ and $y$, $(x - y)^2 \ge 0$. Expanding, $x^2 - 2xy + y^2 \ge 0$, so $x^2 + y^2 \ge 2xy$, with equality only when $x = y$.

For the rectangle, let the sides be $a$ and $b$, so the perimeter is $p = 2(a + b)$ and the area is $ab$. By [[#thm-amgm]], $\sqrt{ab} \le \dfrac{a + b}{2} = \dfrac{p}{4}$, so $ab \le \dfrac{p^2}{16}$, with equality only when $a = b$. The area $\dfrac{p^2}{16}$ is reached by the square of side $\dfrac p4$ and by no other rectangle.
:::
:::

::: warning Do not start from what you want to prove
A common way to "prove" $x + \dfrac1x \ge 2$ is to write it down, multiply out and arrive at $(x - 1)^2 \ge 0$, which is true — and stop. But reaching a true statement from the one you want does not prove it: from the false statement $1 = -1$, squaring gives the true $1 = 1$. Either start from the known fact and work towards the result, as in [[#thm-amgm]], or check that every step can be reversed, and say so ("each step is reversible since $x > 0$"). Squaring, and multiplying an inequality by an expression whose sign you do not know, are the usual steps that cannot be reversed.
:::

## Proof by exhaustion

When a statement is about finitely many cases, or when every number falls into one of a few types, we can check every case one by one.

::: definition Proof by exhaustion {#def-exhaustion}
A **proof by exhaustion** splits a statement into a finite number of cases that between them cover every possibility, and proves the statement separately in each case.
:::

::: theorem Squares and the number 3 {#thm-square-mod3}
The square of every integer is either a multiple of $3$ or one more than a multiple of $3$. In other words, a square never leaves remainder $2$ on division by $3$.
:::

::: proof
Every integer $n$ has remainder $0$, $1$ or $2$ when divided by $3$, so $n = 3k$, $n = 3k + 1$ or $n = 3k + 2$ for some integer $k$. We check each case.

- If $n = 3k$, then $n^2 = 9k^2 = 3(3k^2)$, a multiple of $3$.
- If $n = 3k + 1$, then $n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$, one more than a multiple of $3$.
- If $n = 3k + 2$, then $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$, one more than a multiple of $3$.

The three cases cover every integer, so the statement is true for all $n$.
:::

So, for example, $3k + 2$ is never a square: $2, 5, 8, 11, 14, 17, 20, \ldots$ contain no squares at all.

::: example Last digits of squares {#ex-last-digit}
Prove that no square number ends in the digit $2$, $3$, $7$ or $8$.
::: solution
The last digit of $n^2$ depends only on the last digit of $n$, because $n = 10m + d$ (with $d$ the last digit) gives $n^2 = 100m^2 + 20md + d^2 = 10(10m^2 + 2md) + d^2$, so $n^2$ ends in the same digit as $d^2$. There are only ten possible last digits, so check them all:

| last digit of $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
|---|---|---|---|---|---|---|---|---|---|---|
| $d^2$ | $0$ | $1$ | $4$ | $9$ | $16$ | $25$ | $36$ | $49$ | $64$ | $81$ |
| last digit of $n^2$ | $0$ | $1$ | $4$ | $9$ | $6$ | $5$ | $6$ | $9$ | $4$ | $1$ |

The last digit of a square is always $0$, $1$, $4$, $5$, $6$ or $9$, never $2$, $3$, $7$ or $8$. So, for example, $2\,024\,567$ cannot be a perfect square.
:::
:::

::: example A finite list {#ex-finite}
Prove that for every prime number $p$ between $20$ and $40$, $p^2 - 1$ is a multiple of $24$.
::: solution
The primes between $20$ and $40$ are $23$, $29$, $31$ and $37$. Check each:

$$
23^2 - 1 = 528 = 24 \times 22, \quad 29^2 - 1 = 840 = 24 \times 35, \quad 31^2 - 1 = 960 = 24 \times 40, \quad 37^2 - 1 = 1368 = 24 \times 57.
$$

All four cases hold, and there are no other primes in the range, so the statement is proved. (In fact the result holds for every prime greater than $3$; you can prove it by deduction in the exercises.)
:::
:::

::: warning Exhaustion means every case
A proof by exhaustion is valid only if the cases really cover everything. Checking $n = 1, 2, \ldots, 100$ proves nothing about $n = 101$. In [[#thm-square-mod3]] the three cases are complete because *every* integer has remainder $0$, $1$ or $2$ on division by $3$. State clearly why your cases cover all possibilities.
:::

## Disproof by counter-example

To show that a statement of the form "for every $x$, …" is false, one example where it fails is enough.

::: definition Counter-example {#def-counterexample}
A **counter-example** to a statement "for every $x$, $P(x)$" is a particular value of $x$ for which $P(x)$ is false. Giving a counter-example **disproves** the statement.
:::

The formula $n^2 + n + 41$ from the start of the lesson is disproved by the counter-example $n = 40$. When you give a counter-example, show the calculation that makes it fail: "$n = 40$ gives $1681 = 41 \times 41$, which is not prime."

::: example Counter-examples {#ex-counter}
Find a counter-example to each statement.

(a) If $a^2 > b^2$, then $a > b$.

(b) For every positive integer $n$, $2^n > n^2$.

(c) The sum of two irrational numbers is irrational.
::: solution
(a) Take $a = -3$ and $b = 1$: then $a^2 = 9 > 1 = b^2$, but $a < b$. (The statement is true when $a$ and $b$ are both positive.)

(b) Take $n = 3$: $2^3 = 8$, but $3^2 = 9$, and $8 < 9$. (Also $n = 2$ and $n = 4$ give equality, $4 = 4$ and $16 = 16$, so the strict inequality fails there too. The statement is true for every $n \ge 5$, as [[sequences-and-proof/proof-by-induction]] proves.)

(c) Take $\sqrt2$ and $-\sqrt2$, which are both irrational: their sum is $0$, which is rational.
:::
:::

::: widget plot
f: 2^x; x^2
x: 0, 7
y: 0, 60
labels: y = 2^x; y = x^2
points: 2, 4; 3, 9; 4, 16; 5, 32
caption: The curves $y = 2^x$ and $y = x^2$ meet at $x = 2$ and $x = 4$, and $x^2$ is above $2^x$ in between — which is why $n = 3$ is a counter-example. From $x = 4$ onwards $2^x$ races ahead. A picture suggests what is true; it does not prove it for all $n$.
:::

::: quiz
Which value of $n$ is a counter-example to the statement "$n^2 - n + 41$ is prime for every positive integer $n$"?
- [ ] $n = 1$
- [ ] $n = 40$
- [x] $n = 41$
- [ ] $n = 10$
::: solution
For $n = 41$: $41^2 - 41 + 41 = 41^2 = 1681$, which is not prime. For $n = 40$ the value is $1600 - 40 + 41 = 1601$, which is prime; for $n = 1$ it is $41$ and for $n = 10$ it is $131$, both prime.
:::
:::

::: remark True for many, true for all?
A counter-example disproves a statement, but no number of examples proves one. Some patterns hold for a very long time before failing. The prime numbers below $1000$ seem to share out fairly evenly between those of the form $4k + 1$ and $4k + 3$, with the $4k + 3$ type never behind, wherever you stop counting — yet mathematicians have proved that the lead changes infinitely often, the first change coming at $26\,861$. Only proof settles such questions.
:::

::: application Proof in computing
Engineers who design processors, aircraft control systems and encryption software use proof, not just testing, to make sure their designs are correct. A test checks the inputs you thought of; a proof covers all of them. A famous example is a flaw found in the division unit of a widely sold computer chip in 1994, which gave wrong answers for a very small fraction of divisions and had passed the manufacturer's tests. Since then, the arithmetic units of many processors have been checked with computer-assisted proofs.
:::

::: history
Deductive proof is usually traced to ancient Greece. Euclid's *Elements* (about 300 BC) starts from a short list of definitions and assumptions and deduces hundreds of results from them, each step justified; it was used to teach mathematics for over two thousand years. Counter-examples have a famous history too. Pierre de Fermat believed that every number of the form $2^{2^n} + 1$ is prime; the values $3, 5, 17, 257, 65\,537$ are. In 1732 Leonhard Euler showed that the next one, $2^{32} + 1 = 4\,294\,967\,297$, equals $641 \times 6\,700\,417$. Euler also noticed the prime-producing formula $n^2 + n + 41$ that opens this lesson.
:::

## Where this leads

Some statements are hard to prove directly. [[sequences-and-proof/proof-by-contradiction]] proves a statement by showing that its opposite leads to nonsense, which is how we know that $\sqrt2$ is irrational and that the primes never run out. [[sequences-and-proof/proof-by-induction]] proves statements about every positive integer $n$ — such as $2^n > n^2$ for $n \ge 5$ — by building them up one step at a time. Proof with reasons is also at the heart of [[similarity-circles-vectors/geometric-proof]].

::: summary
- A proof is a chain of logical steps from known facts to the statement; examples alone never prove a general statement.
- $P \Rightarrow Q$ means "if $P$ then $Q$"; its converse $Q \Rightarrow P$ may be false; $P \Leftrightarrow Q$ means both.
- Write general even and odd numbers as $2a$ and $2a + 1$, using different letters for different numbers.
- Proof by deduction: start from definitions and known facts (such as $(\ldots)^2 \ge 0$) and work forwards to the result.
- Proof by exhaustion: split into finitely many cases that cover every possibility, such as $n = 3k, 3k + 1, 3k + 2$, and prove each.
- One counter-example disproves a "for every" statement; show the calculation.
:::

## Exercises

::: exercise A pattern that breaks {level=1 check="11"}
The expression $n^2 - n + 11$ is prime for $n = 1, 2, 3$. Find the smallest positive integer $n$ for which it is not prime.
::: solution
For $n = 1, 2, \ldots, 10$ the values are $11, 13, 17, 23, 31, 41, 53, 67, 83, 101$, all prime. For $n = 11$: $121 - 11 + 11 = 121 = 11^2$, not prime. So $n = 11$.
:::
:::

::: exercise Three consecutive integers {level=1}
Prove that the sum of any three consecutive integers is a multiple of $3$.
::: solution
Let the integers be $n$, $n + 1$ and $n + 2$, where $n$ is an integer. Their sum is $3n + 3 = 3(n + 1)$, which is $3$ times an integer, so it is a multiple of $3$.
:::
:::

::: exercise Even times anything {level=1}
Prove that the product of an even number and any integer is even.
::: solution
Let the even number be $2a$ and the other integer be $b$, where $a$ and $b$ are integers. The product is $2ab = 2(ab)$, which is $2$ times an integer, so it is even.
:::
:::

::: exercise Squares and 4 {level=2}
Prove that every square number is either a multiple of $4$ or one more than a multiple of $4$.
::: hint
Consider the cases $n$ even and $n$ odd.
:::
::: solution
Every integer $n$ is even or odd. If $n = 2k$, then $n^2 = 4k^2$, a multiple of $4$. If $n = 2k + 1$, then $n^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1$, one more than a multiple of $4$. These two cases cover all integers.
:::
:::

::: exercise A difference of odd squares {level=2}
Prove that the difference between the squares of two consecutive odd numbers is a multiple of $8$.
::: solution
Let the odd numbers be $2n - 1$ and $2n + 1$, where $n$ is an integer. Then

$$
(2n + 1)^2 - (2n - 1)^2 = (4n^2 + 4n + 1) - (4n^2 - 4n + 1) = 8n,
$$

which is $8$ times an integer.
:::
:::

::: exercise Mersenne numbers {level=2 check="23"}
Is it true that $2^p - 1$ is prime whenever $p$ is prime? Test $p = 2, 3, 5, 7, 11$, and give the smallest prime factor of the first value that is not prime.
::: solution
$2^2 - 1 = 3$, $2^3 - 1 = 7$, $2^5 - 1 = 31$ and $2^7 - 1 = 127$ are all prime. But $2^{11} - 1 = 2047 = 23 \times 89$, so $p = 11$ is a counter-example and the statement is false. Trying the primes $2, 3, 5, 7, 11, 13, 17, 19$ in turn, none divides $2047$, and $23$ does, so the smallest prime factor is $23$.
:::
:::

::: exercise A quadratic that is always positive {level=3}
Prove that $x^2 - 6x + 10 > 0$ for every real number $x$.
::: hint
Complete the square.
:::
::: solution
Completing the square, $x^2 - 6x + 10 = (x - 3)^2 + 1$. For every real $x$, $(x - 3)^2 \ge 0$, so $(x - 3)^2 + 1 \ge 1 > 0$. (The smallest value, $1$, occurs at $x = 3$.)
:::
:::

::: exercise Divisible by 6 {level=3}
Prove that $n^3 - n$ is divisible by $6$ for every integer $n$.
::: hint
Factorise completely. What do you know about three consecutive integers?
:::
::: solution
$n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$, the product of three consecutive integers. Among any two consecutive integers one is even, so by [[#thm-consecutive]] the product is even. Among any three consecutive integers one is a multiple of $3$ (the remainders on division by $3$ of $n - 1$, $n$, $n + 1$ are three consecutive remainders, so one of them is $0$). So the product is divisible by $2$ and by $3$, and since $2$ and $3$ have no common factor, it is divisible by $6$.
:::
:::

::: exercise Primes and 24 {level=3}
(a) Prove that every prime number $p > 3$ is one more or one less than a multiple of $6$. (b) Hence, or otherwise, prove that $p^2 - 1$ is a multiple of $24$ for every prime $p > 3$.
::: hint
For (a), every integer is $6k, 6k \pm 1, 6k \pm 2$ or $6k + 3$; rule out the ones that cannot be prime. For (b), use [[#thm-odd-square]] and [[#thm-square-mod3]].
:::
::: solution
(a) Every integer can be written as $6k$, $6k + 1$, $6k + 2$, $6k + 3$, $6k + 4$ or $6k + 5$. The numbers $6k$, $6k + 2 = 2(3k + 1)$ and $6k + 4 = 2(3k + 2)$ are even, and $6k + 3 = 3(2k + 1)$ is a multiple of $3$; a prime greater than $3$ is neither even nor a multiple of $3$. So $p = 6k + 1$ or $p = 6k + 5 = 6(k + 1) - 1$.

(b) A prime $p > 3$ is odd, so by [[#thm-odd-square]] $p^2 - 1$ is a multiple of $8$. It is not a multiple of $3$, so by [[#thm-square-mod3]] (the case where $p$ has remainder $1$ or $2$) $p^2$ is one more than a multiple of $3$, and $p^2 - 1$ is a multiple of $3$. A number divisible by both $8$ and $3$, which have no common factor, is divisible by $24$.
:::
:::

::: exercise A false inequality {level=2}
Disprove the statement "$x^2 \ge x$ for every real number $x$", and find all the real numbers for which it is false.
::: solution
Counter-example: $x = \tfrac12$ gives $x^2 = \tfrac14 < \tfrac12$. In general $x^2 - x = x(x - 1)$ is negative exactly when $x$ and $x - 1$ have opposite signs, that is when $0 < x < 1$. So the statement fails for every $x$ strictly between $0$ and $1$, and is true for all other real numbers.
:::
:::

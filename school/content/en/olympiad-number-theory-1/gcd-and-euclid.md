You have a $5$-litre jug, a $3$-litre jug and a tap, and you need exactly $4$ litres. It can be done: fill the $5$-litre jug, pour from it into the $3$-litre jug until that is full (leaving $2$ litres), empty the small jug, pour the $2$ litres into it, fill the big jug again and top up the small one — which takes exactly $1$ litre, leaving $4$ litres in the big jug. In total you added $5$ litres twice and threw away $3$ litres twice: $2\cdot 5 - 2\cdot 3 = 4$.

Now try with a $9$-litre and a $6$-litre jug. However you pour, every amount you can make is a multiple of $3$, because $9$ and $6$ both are — so $4$ litres is impossible. The number $3$ here is the **greatest common divisor** of $9$ and $6$, and it decides exactly which amounts can be measured. In this chapter we find greatest common divisors quickly with Euclid's algorithm, prove Bézout's identity, and use them to solve equations $ax + by = c$ in whole numbers.

## Greatest common divisor and least common multiple

::: definition GCD, LCM and coprime numbers {#def-gcd}
Let $a$ and $b$ be integers, not both $0$. The **greatest common divisor** $\gcd(a, b)$ is the largest integer that divides both $a$ and $b$. For non-zero $a$, $b$, the **least common multiple** $\lcm(a, b)$ is the smallest positive integer that is a multiple of both. If $\gcd(a, b) = 1$, we say $a$ and $b$ are **coprime** (or relatively prime).
:::

For example $\gcd(12, 18) = 6$, $\lcm(12, 18) = 36$, and $8$ and $15$ are coprime although neither is prime. Note that $\gcd(a, 0) = \lvert a\rvert$, since every integer divides $0$.

If you know the prime factorisations, both are easy to read off ([[olympiad-number-theory-1/primes-and-divisors]]).

::: theorem GCD and LCM from factorisations {#thm-gcd-lcm}
Write $a = p_1^{a_1}\cdots p_k^{a_k}$ and $b = p_1^{b_1}\cdots p_k^{b_k}$ with the same primes, allowing exponents $0$. Then

$$
\gcd(a,b) = p_1^{\min(a_1,b_1)}\cdots p_k^{\min(a_k,b_k)}, \qquad \lcm(a,b) = p_1^{\max(a_1,b_1)}\cdots p_k^{\max(a_k,b_k)},
$$

and therefore $\gcd(a,b)\cdot\lcm(a,b) = ab$ for positive $a$ and $b$.
:::

::: proof
A common divisor may use each prime $p_i$ with an exponent at most $a_i$ and at most $b_i$, that is at most $\min(a_i, b_i)$; the largest one takes exactly that exponent. A common multiple needs each exponent at least $a_i$ and at least $b_i$; the smallest takes exactly $\max(a_i, b_i)$. Finally $\min(a_i, b_i) + \max(a_i, b_i) = a_i + b_i$ for each $i$, so multiplying the two formulas gives $p_1^{a_1 + b_1}\cdots p_k^{a_k+b_k} = ab$.
:::

::: example Using factorisations {#ex-gcd-factor}
Find $\gcd(360, 84)$ and $\lcm(360, 84)$.
::: solution
$360 = 2^3 \cdot 3^2 \cdot 5$ and $84 = 2^2 \cdot 3 \cdot 7$. Taking the smaller exponents, $\gcd = 2^2 \cdot 3 = 12$. Taking the larger, $\lcm = 2^3 \cdot 3^2 \cdot 5 \cdot 7 = 2520$. Check: $12 \cdot 2520 = 30\,240 = 360 \cdot 84$.
:::
:::

The trouble is that factorising large numbers is slow. For $\gcd(1\,234\,567, 7\,654\,321)$ we want a method that never factorises at all.

## Euclid's algorithm

The whole method rests on one observation.

::: lemma The subtraction step {#lem-euclid}
For integers $a$, $b$ and $q$: $\gcd(a, b) = \gcd(b, a - qb)$. In particular, if $a = qb + r$ is division with remainder, then $\gcd(a, b) = \gcd(b, r)$.
:::

::: proof
We show that the pairs $(a, b)$ and $(b, a - qb)$ have exactly the same common divisors; then their greatest common divisors are equal. If $d \mid a$ and $d \mid b$, then $d \mid a - qb$ by the properties of divisibility. Conversely, if $d \mid b$ and $d \mid a - qb$, then $d \mid (a - qb) + qb = a$.
:::

So we can replace the pair $(a, b)$ by $(b, r)$, where $r$ is the remainder of $a$ on division by $b$, and repeat. The numbers get smaller each time, so we reach remainder $0$; then $\gcd(r, 0) = r$.

::: algorithm Euclid's algorithm {#alg-euclid}
To find $\gcd(a, b)$ for positive integers $a \ge b$: divide $a$ by $b$ with remainder, $a = qb + r$. If $r = 0$, the answer is $b$. Otherwise replace $(a, b)$ by $(b, r)$ and repeat. **The last non-zero remainder is the gcd.**
:::

::: proof
By [[#lem-euclid]] the gcd of the current pair never changes. The second number strictly decreases ($0 \le r < b$), so after finitely many steps the remainder is $0$. At that moment the pair is $(b, 0)$ with gcd $b$, so $b$ is the gcd of the original pair.
:::

::: example Euclid's algorithm by hand {#ex-euclid}
Find $\gcd(252, 198)$.
::: solution

$$
\begin{aligned}
252 &= 1 \cdot 198 + 54,\\
198 &= 3 \cdot 54 + 36,\\
54 &= 1 \cdot 36 + 18,\\
36 &= 2 \cdot 18 + 0.
\end{aligned}
$$

The last non-zero remainder is $18$, so $\gcd(252, 198) = 18$. (Check: $252 = 18 \cdot 14$ and $198 = 18\cdot 11$, with $14$ and $11$ coprime.)
:::
:::

::: widget euclid
a: 252
b: 198
mode: gcd
caption: Euclid's algorithm as a table and as squares cutting a $252 \times 198$ rectangle: cut off the largest squares you can, then repeat with the leftover strip. The last square size, $18$, is the gcd — the largest square tile that fills the whole rectangle. Try other pairs, such as two consecutive Fibonacci numbers $89$ and $55$.
:::

Euclid's algorithm also works with letters, which is how competition problems about gcds are usually solved.

::: example A fraction that never cancels {#ex-coprime}
Prove that the fraction $\dfrac{5n + 3}{3n + 2}$ is in lowest terms for every whole number $n$.
::: solution
**Idea:** run Euclid's algorithm on the expressions, using [[#lem-euclid]] with subtractions.

$$
\begin{aligned}
\gcd(5n+3,\ 3n+2) &= \gcd(3n+2,\ 2n+1) && (5n+3) - (3n+2) = 2n+1\\
&= \gcd(2n+1,\ n+1) && (3n+2) - (2n+1) = n+1\\
&= \gcd(n+1,\ n) && (2n+1) - (n+1) = n\\
&= \gcd(n,\ 1) = 1. && (n+1) - n = 1
\end{aligned}
$$

So numerator and denominator have no common factor greater than $1$. For example, $n = 7$ gives $\frac{38}{23}$.
:::
:::

::: quiz
What is $\gcd(n, n+1)$ for a positive integer $n$?
- [x] Always $1$
- [ ] $1$ or $2$
- [ ] $n$
- [ ] It depends on whether $n$ is prime
::: solution
By [[#lem-euclid]], $\gcd(n, n+1) = \gcd(n, (n+1) - n) = \gcd(n, 1) = 1$. Consecutive integers are always coprime.
:::
:::

## Bézout's identity

In the jug puzzle we wrote $4 = 2 \cdot 5 - 2 \cdot 3$. Which numbers can be written as $5x + 3y$ with integers $x$, $y$ (negative $x$ or $y$ meaning "pour away")? The answer is surprising: all of them, because $1 = 2 \cdot 5 - 3 \cdot 3$.

::: theorem Bézout's identity {#thm-bezout}
Let $a$ and $b$ be integers, not both $0$, and $d = \gcd(a, b)$. Then there are integers $x$ and $y$ with

$$
ax + by = d.
$$ {#eq-bezout}

Moreover, $d$ is the smallest positive integer of the form $ax + by$, and the numbers of this form are exactly the multiples of $d$.
:::

::: proof
The set of positive numbers of the form $ax + by$ is not empty (it contains $a^2 + b^2 > 0$), so it has a smallest element $s = ax_0 + by_0$. Divide $a$ by $s$: $a = qs + r$ with $0 \le r < s$. Then

$$
r = a - qs = a(1 - qx_0) + b(-qy_0)
$$

is also of the form $ax + by$. Since $r < s$ and $s$ is the smallest *positive* such number, $r = 0$: so $s \mid a$. In the same way $s \mid b$. So $s$ is a common divisor, and $s \le d$. On the other hand $d$ divides $a$ and $b$, hence divides $ax_0 + by_0 = s$, so $d \le s$. Therefore $s = d$.

Every multiple $kd$ equals $a(kx_0) + b(ky_0)$; and every number $ax + by$ is a multiple of $d$, because $d \mid a$ and $d \mid b$.
:::

To *find* $x$ and $y$, run Euclid's algorithm and then work backwards, substituting each remainder in turn. This is often called the **extended Euclidean algorithm**.

::: example Working backwards {#ex-bezout}
Find integers $x$, $y$ with $252x + 198y = 18$.
::: solution
From [[#ex-euclid]], write each remainder in terms of the two numbers before it:

$$
54 = 252 - 198, \qquad 36 = 198 - 3\cdot 54, \qquad 18 = 54 - 36.
$$

Now substitute from the last line upwards, always keeping $54$, $198$, $252$ as the "named" numbers:

$$
\begin{aligned}
18 &= 54 - 36 = 54 - (198 - 3\cdot 54) = 4 \cdot 54 - 198 \\
&= 4(252 - 198) - 198 = 4 \cdot 252 - 5\cdot 198.
\end{aligned}
$$

So $x = 4$, $y = -5$. Check: $1008 - 990 = 18$.
:::
:::

::: widget euclid
a: 252
b: 198
mode: extended
caption: The extended algorithm keeps track, in every row, of how the remainder is made from $252$ and $198$. The last row gives Bézout's identity $18 = 4\cdot 252 - 5 \cdot 198$. Change $a$ and $b$ to coprime numbers such as $35$ and $22$ to write $1$ as a combination.
:::

Bézout's identity gives at last the fact promised in [[olympiad-number-theory-1/divisibility-proofs]].

::: corollary Euclid's lemma {#cor-euclid-lemma}
If $a \mid bc$ and $\gcd(a, b) = 1$, then $a \mid c$. In particular, if a prime $p$ divides $bc$, then $p \mid b$ or $p \mid c$. Also, if $a \mid n$, $b \mid n$ and $\gcd(a, b) = 1$, then $ab \mid n$.
:::

::: proof
By [[#thm-bezout]], $ax + by = 1$ for some integers $x$, $y$. Multiply by $c$: $c = acx + bcy$. Here $a \mid acx$ and $a \mid bcy$ (because $a \mid bc$), so $a \mid c$. For a prime $p$: if $p \nmid b$ then $\gcd(p, b) = 1$ (the only positive divisors of $p$ are $1$ and $p$), so $p \mid c$.

For the last statement, write $n = am$. Then $b \mid am$ with $\gcd(a, b) = 1$, so $b \mid m$ by the first part; write $m = bk$, so $n = abk$.
:::

::: warning Coprime matters
The last part of [[#cor-euclid-lemma]] needs $\gcd(a, b) = 1$. The number $12$ is divisible by $4$ and by $6$, but not by $4 \cdot 6 = 24$. The correct general statement is that $a \mid n$ and $b \mid n$ imply $\lcm(a, b) \mid n$. This is why "divisible by $72$" splits as $8$ and $9$ (coprime), but *not* as $4$ and $18$.
:::

## Solving ax + by = c in integers

Equations whose unknowns must be integers are called **Diophantine equations**, after Diophantus of Alexandria. The simplest ones are linear.

::: theorem Linear Diophantine equations {#thm-linear}
Let $a$, $b$ be non-zero integers and $d = \gcd(a, b)$. The equation $ax + by = c$ has integer solutions if and only if $d \mid c$. If $(x_0, y_0)$ is one solution, all solutions are

$$
x = x_0 + \frac{b}{d}\,t, \qquad y = y_0 - \frac{a}{d}\,t, \qquad t \text{ an integer}.
$$ {#eq-general}
:::

::: proof
If a solution exists, $d \mid a$ and $d \mid b$ give $d \mid ax + by = c$. Conversely, if $c = kd$, take $x$, $y$ from [[#eq-bezout]] and multiply by $k$.

Each pair in [[#eq-general]] is a solution: $a(x_0 + \frac{b}{d}t) + b(y_0 - \frac{a}{d}t) = ax_0 + by_0 = c$. Conversely, let $(x, y)$ be any solution. Subtracting $ax_0 + by_0 = c$ gives $a(x - x_0) = b(y_0 - y)$. Divide by $d$, writing $a' = a/d$, $b' = b/d$, which are coprime: $a'(x - x_0) = b'(y_0 - y)$. So $b' \mid a'(x - x_0)$, and by [[#cor-euclid-lemma]] $b' \mid x - x_0$: $x = x_0 + b't$ for some integer $t$. Substituting back, $a'b't = b'(y_0 - y)$, so $y = y_0 - a't$.
:::

::: example Tickets for £100 {#ex-tickets}
A club spends exactly £100 on tickets costing £7 and £11, buying at least one of each. How many of each does it buy?
::: solution
**Idea:** find one integer solution with Bézout, write down all of them with [[#eq-general]], then use the sign conditions.

We need $7x + 11y = 100$ with $x, y \ge 1$. Since $\gcd(7, 11) = 1$, solutions exist. Euclid: $11 = 1\cdot 7 + 4$, $7 = 1 \cdot 4 + 3$, $4 = 1\cdot 3 + 1$. Backwards: $1 = 4 - 3 = 4 - (7 - 4) = 2\cdot 4 - 7 = 2(11 - 7) - 7 = 2 \cdot 11 - 3 \cdot 7$. Multiplying by $100$: $7\cdot(-300) + 11 \cdot 200 = 100$.

By [[#eq-general]], all solutions are $x = -300 + 11t$, $y = 200 - 7t$. We need $x \ge 1$, so $11t \ge 301$, $t \ge 28$; and $y \ge 1$, so $7t \le 199$, $t \le 28$. Hence $t = 28$: $x = 8$, $y = 4$. The club buys $8$ tickets at £7 and $4$ at £11 ($56 + 44 = 100$).
:::
:::

::: example The jugs again {#ex-jugs}
Explain why a $9$-litre and a $6$-litre jug can never measure $4$ litres, while a $7$-litre and a $4$-litre jug can measure any whole number of litres from $1$ to $7$.
::: solution
**Idea:** every amount you can produce is a combination $ax + by$ of the jug sizes, so [[#thm-bezout]] tells you what is reachable.

Any amount you can have in a jug is made by adding and removing full jugs, so it is $9x + 6y$ for integers $x$, $y$ — a multiple of $\gcd(9, 6) = 3$. Since $3 \nmid 4$, four litres is impossible.

For $7$ and $4$, $\gcd = 1$ and $1 = 2 \cdot 4 - 7$. Doing that with real jugs: fill the $4$-litre jug twice and pour into the $7$-litre jug; the second time only $3$ litres fit, so $1$ litre is left in the small jug. Then empty the big jug and pour the $1$ litre in. Repeating this, or using $2 = 4\cdot 4 - 2\cdot 7$ and so on, you can build any amount from $1$ to $7$ in the big jug.
:::
:::

::: history
Euclid's algorithm appears in Book VII of Euclid's *Elements* (around 300 BC), described as repeatedly subtracting the smaller number from the larger; it is one of the oldest algorithms still in everyday use, for example in computer programs for fractions and in cryptography. In India, Aryabhata (499) described the kuṭṭaka or "pulveriser", a method based on the same repeated division for solving $ax + by = c$. Chinese mathematicians studied such problems too: the fifth-century *Zhang Qiujian Suanjing* contains the famous "hundred fowls" problem, which you can solve in the exercises. In Europe Claude-Gaspard Bachet de Méziriac described a method for solving $ax + by = c$ in 1624; the identity carries the name of Étienne Bézout, who proved a version of it for polynomials in the 18th century.
:::

## Where this leads

The gcd is everywhere in number theory. In [[olympiad-number-theory-1/congruences]] Bézout's identity lets us "divide" by a number modulo $n$ when the two are coprime; in [[olympiad-number-theory-1/integer-equations]] we solve harder equations in whole numbers; and in [[olympiad-number-theory-2/chinese-remainder-theorem]] the same ideas solve several remainder conditions at once.

::: summary
- $\gcd(a,b)$ takes the smaller exponent of each prime, $\lcm(a,b)$ the larger, and $\gcd(a,b)\cdot\lcm(a,b) = ab$ ([[#thm-gcd-lcm]]).
- $\gcd(a, b) = \gcd(b, a - qb)$ ([[#lem-euclid]]); Euclid's algorithm repeats division with remainder, and the last non-zero remainder is the gcd ([[#alg-euclid]]).
- The algorithm works on expressions too: subtract one from the other until something constant appears.
- Bézout: $\gcd(a,b) = ax + by$ for some integers $x, y$, found by working backwards ([[#thm-bezout]]).
- If $a \mid bc$ and $\gcd(a, b) = 1$, then $a \mid c$; a prime dividing a product divides a factor ([[#cor-euclid-lemma]]).
- $ax + by = c$ is solvable exactly when $\gcd(a, b) \mid c$, and all solutions come from one by adding multiples of $(b/d, -a/d)$ ([[#thm-linear]]).
:::

## Exercises

::: exercise An old gcd {level=1 check="21"}
Use Euclid's algorithm to find $\gcd(1071, 462)$.
::: solution
$1071 = 2 \cdot 462 + 147$, $462 = 3 \cdot 147 + 21$, $147 = 7 \cdot 21 + 0$. The last non-zero remainder is $21$.
:::
:::

::: exercise Three buses {level=1 check="360"}
Three buses leave the station together. One returns every $18$ minutes, one every $24$ minutes and one every $30$ minutes. After how many minutes are they next all at the station together?
::: solution
We need $\lcm(18, 24, 30)$. With $18 = 2\cdot 3^2$, $24 = 2^3 \cdot 3$, $30 = 2 \cdot 3 \cdot 5$, take the largest exponents: $2^3 \cdot 3^2 \cdot 5 = 360$ minutes (six hours).
:::
:::

::: exercise The other number {level=2 check="30"}
Two positive integers have greatest common divisor $6$ and least common multiple $180$. One of them is $36$. What is the other?
::: solution
By [[#thm-gcd-lcm]], $36 \cdot n = 6 \cdot 180 = 1080$, so $n = 30$. Check: $\gcd(36, 30) = 6$ and $\lcm(36, 30) = 180$.
:::
:::

::: exercise All solutions {level=2}
Find all integer solutions of $12x + 18y = 30$.
::: solution
**Idea:** divide by the gcd first, then use [[#eq-general]].

$\gcd(12, 18) = 6$ divides $30$, so solutions exist. Dividing by $6$: $2x + 3y = 5$, with the obvious solution $x_0 = 1$, $y_0 = 1$. By [[#eq-general]], all solutions are $x = 1 + 3t$, $y = 1 - 2t$ for integers $t$ (for example $t = -2$ gives $x = -5$, $y = 5$: $-60 + 90 = 30$).
:::
:::

::: exercise Counting positive solutions {level=2 check="6"}
How many pairs of positive integers $(x, y)$ satisfy $3x + 5y = 100$?
::: hint
Find one solution and write down all of them.
:::
::: solution
**Idea:** general solution, then count the values of $t$ allowed by the signs.

$x = 30$, $y = 2$ is a solution. By [[#eq-general]] all solutions are $x = 30 - 5t$, $y = 2 + 3t$. We need $x \ge 1$, so $t \le 5$, and $y \ge 1$, so $t \ge 0$. That gives $t = 0, 1, 2, 3, 4, 5$: six pairs, $(30,2), (25,5), (20,8), (15,11), (10,14), (5,17)$.
:::
:::

::: exercise A gcd that is 1 or 2 {level=2}
Prove that $\gcd(n + 1, n^2 + 1)$ is $1$ or $2$ for every positive integer $n$, and say when each happens.
::: hint
Subtract a multiple of $n + 1$ from $n^2 + 1$ to get rid of $n^2$.
:::
::: solution
**Idea:** Euclid's algorithm with expressions.

$n^2 + 1 - (n - 1)(n + 1) = n^2 + 1 - (n^2 - 1) = 2$. By [[#lem-euclid]], $\gcd(n+1, n^2 + 1) = \gcd(n+1, 2)$, which is $2$ when $n + 1$ is even (that is, $n$ odd) and $1$ when $n$ is even.
:::
:::

::: exercise The largest impossible amount {level=3 check="23"}
In a game you can score $5$ or $7$ points at a time. What is the largest total score that cannot be reached? Prove your answer.
::: hint
List the reachable totals up to $30$. Once five consecutive totals are reachable, adding $5$ reaches everything after them.
:::
::: solution
**Idea:** show one number is impossible, and that a run of $5$ consecutive possible numbers makes everything after it possible.

*$23$ is impossible.* We need $5x + 7y = 23$ with $x, y \ge 0$. Then $7y \le 23$, so $y \in \{0, 1, 2, 3\}$, and $23 - 7y$ is $23, 16, 9, 2$ — none a multiple of $5$.

*Everything from $24$ on is possible.* $24 = 5 + 5 + 7 + 7$, $25 = 5\cdot 5$, $26 = 5 + 7 + 7 + 7$, $27 = 5\cdot 4 + 7$, $28 = 7 \cdot 4$. These are five consecutive totals; adding $5$ again and again from them reaches every larger number.

So the answer is $23$. (In general, for coprime $a$ and $b$ the answer is $ab - a - b$; here $35 - 5 - 7 = 23$.)
:::
:::

::: exercise The hundred fowls {level=3}
A rooster costs $5$ coins, a hen $3$ coins, and $3$ chicks cost $1$ coin. With exactly $100$ coins someone buys exactly $100$ birds, at least one of each kind. How many of each could they buy? Find all answers.
::: hint
Write $x$, $y$, $z$ for the numbers of roosters, hens and chicks. Use both equations to remove $z$.
:::
::: solution
**Idea:** two equations in three unknowns: eliminate one unknown to get a single linear Diophantine equation.

We need $x + y + z = 100$ and $5x + 3y + \tfrac{z}{3} = 100$. Multiply the second by $3$: $15x + 9y + z = 300$. Subtract the first: $14x + 8y = 200$, that is, $7x + 4y = 100$.

One solution is $x = 0$, $y = 25$; all are $x = 4t$, $y = 25 - 7t$ ([[#eq-general]]), and then $z = 100 - x - y = 75 + 3t$. We need $x \ge 1$, so $t \ge 1$, and $y \ge 1$, so $t \le 3$. This gives three answers:

| $t$ | roosters | hens | chicks |
|---|---|---|---|
| $1$ | $4$ | $18$ | $78$ |
| $2$ | $8$ | $11$ | $81$ |
| $3$ | $12$ | $4$ | $84$ |

Check the first: $4\cdot 5 + 18 \cdot 3 + 78/3 = 20 + 54 + 26 = 100$ coins. (Note that $z = 75 + 3t$ is always a multiple of $3$, as it must be.)
:::
:::

::: exercise A gcd of powers {level=3 check="63"}
Find $\gcd(2^{24} - 1,\ 2^{18} - 1)$.
::: hint
$2^{24} - 1 - 2^6(2^{18} - 1) = 2^6 - 1$. Copy Euclid's algorithm on the exponents.
:::
::: solution
**Idea:** subtracting a multiple of $2^{18} - 1$ from $2^{24} - 1$ replaces the exponent $24$ by $24 - 18 = 6$, just as Euclid's algorithm would.

$2^{24} - 1 - 2^6(2^{18} - 1) = 2^{24} - 1 - 2^{24} + 2^6 = 2^6 - 1$. By [[#lem-euclid]],

$$
\gcd(2^{24} - 1,\ 2^{18} - 1) = \gcd(2^{18} - 1,\ 2^6 - 1).
$$

Since $6 \mid 18$, $2^{18} - 1 = (2^6)^3 - 1$ is divisible by $2^6 - 1$ (rule $x - y \mid x^n - y^n$). So the gcd is $2^6 - 1 = 63$. In general $\gcd(2^m - 1, 2^n - 1) = 2^{\gcd(m,n)} - 1$, and here $\gcd(24, 18) = 6$.
:::
:::

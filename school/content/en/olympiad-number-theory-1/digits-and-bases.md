Here is a trick to try on a friend. Ask them to write a three-digit number whose first and last digits differ by at least $2$, say $532$. Reverse it ($235$) and subtract the smaller from the larger: $532 - 235 = 297$. Now reverse the answer ($792$) and add: $297 + 792 = 1089$. Whatever number they choose, the answer is always $1089$.

Problems about digits look like puzzles, but they become algebra the moment you write a number in terms of its digits. In this chapter we do exactly that: we explain tricks like this one, use digit sums and remainders modulo $9$ to prove that some numbers cannot exist, and then leave base ten behind and write numbers in binary and other bases — which is how computers count, and which solves some surprising puzzles about weights and cards.

## A number is a sum of its digits times powers of ten

The key is the notation from [[olympiad-number-theory-1/divisibility-proofs]]: a bar over letters means digits, not a product.

::: definition Decimal representation {#def-decimal}
The number written with digits $a_k, a_{k-1}, \dots, a_0$ (each from $0$ to $9$, and $a_k \neq 0$) is

$$
\overline{a_k a_{k-1} \dots a_1 a_0} = a_k\cdot 10^k + a_{k-1}\cdot 10^{k-1} + \dots + a_1 \cdot 10 + a_0.
$$

For example $\overline{ab} = 10a + b$ and $\overline{abc} = 100a + 10b + c$. The **digit sum** of $n$ is $S(n) = a_k + \dots + a_1 + a_0$.
:::

Once a number is written this way, a digit puzzle becomes an equation in the digits — with the extra information that each digit is a whole number from $0$ to $9$.

::: example The 1089 trick {#ex-1089}
Explain why the trick above always gives $1089$.
::: solution
**Idea:** write the number with its digits and watch what subtraction does.

Let the number be $\overline{abc}$ with $a \ge c + 2$. Then

$$
\overline{abc} - \overline{cba} = (100a + 10b + c) - (100c + 10b + a) = 99(a - c).
$$

With $d = a - c$ between $2$ and $9$, the difference $99d$ is one of $198, 297, 396, 495, 594, 693, 792, 891$. Each of these has the form $\overline{x\,9\,y}$ with $x + y = 9$ (since $99d = 100(d - 1) + 90 + (10 - d)$). Adding its reverse:

$$
\overline{x9y} + \overline{y9x} = 100(x + y) + 180 + (x + y) = 900 + 180 + 9 = 1089.
$$
:::
:::

::: example Four times the digit sum {#ex-4-sum}
Find all two-digit numbers that are equal to $4$ times the sum of their digits.
::: solution
**Idea:** turn the words into an equation in the digits, then use that digits are small whole numbers.

Write the number as $\overline{ab} = 10a + b$ with $1 \le a \le 9$, $0 \le b \le 9$. The condition is $10a + b = 4(a + b)$, that is $6a = 3b$, so $b = 2a$. Since $b \le 9$, $a \le 4$. The numbers are $12$, $24$, $36$ and $48$. (Check: $36 = 4 \cdot 9$.)
:::
:::

::: quiz
For every three-digit number $\overline{abc}$, the number $\overline{abc} - \overline{cba}$ is always divisible by …
- [x] $99$
- [x] $11$
- [ ] $101$
- [ ] $100$
::: solution
$\overline{abc} - \overline{cba} = 99(a - c)$, which is a multiple of $99$ and therefore also of $11$ (and of $9$). It need not be a multiple of $101$ or $100$: $532 - 235 = 297$ is neither.
:::
:::

## Digit sums and remainders modulo 9

In [[olympiad-number-theory-1/congruences]] we saw that $10 \equiv 1 \pmod 9$ gives $n \equiv S(n) \pmod 9$. This one fact settles many problems about digits, especially problems that ask whether something is *possible*.

::: theorem Digit sums modulo 9 {#thm-digit-sum}
For every whole number $n$, $S(n) \equiv n \pmod 9$. Moreover $S(n) < n$ when $n \ge 10$. Consequently, if we replace $n$ by its digit sum again and again until one digit is left, the final digit — the **digital root** of $n$ — is the remainder of $n$ modulo $9$, except that it is $9$ (not $0$) when $9 \mid n$ and $n > 0$.
:::

::: proof
Since $10 \equiv 1 \pmod 9$, also $10^j \equiv 1$, so $n = \sum a_j 10^j \equiv \sum a_j = S(n) \pmod 9$. For $n \ge 10$ (so $k \ge 1$), $n - S(n) = \sum_{j \ge 1} a_j(10^j - 1) \ge a_k(10^k - 1) \ge 9 > 0$. So each replacement keeps the remainder modulo $9$ and makes the number smaller; it stops at a single digit $r$ from $1$ to $9$ (it cannot reach $0$ from a positive number). That digit satisfies $r \equiv n \pmod 9$, which fixes it uniquely among $1, \dots, 9$.
:::

::: example A digital root {#ex-root}
$2^{100}$ has $31$ digits. Its digits are added, the digits of the result are added, and so on until one digit remains. What is that digit?
::: solution
**Idea:** we cannot see the digits, but [[#thm-digit-sum]] says the digital root is just $2^{100} \bmod 9$.

Modulo $9$: $2^3 = 8 \equiv -1$, so $2^6 \equiv 1$. Since $100 = 6\cdot 16 + 4$, $2^{100} \equiv 2^4 = 16 \equiv 7 \pmod 9$. The final digit is $7$. (In fact the digit sum of $2^{100}$ is $115$, then $1 + 1 + 5 = 7$.)
:::
:::

::: example Can it be a square? {#ex-square}
A thirty-digit number is written using ten $1$s, ten $2$s and ten $3$s in some order. Can it be a perfect square?
::: solution
**Idea:** the order of the digits is unknown, but the digit sum is fixed — and it carries the remainder modulo $3$ and $9$.

The digit sum is $10\cdot 1 + 10\cdot 2 + 10 \cdot 3 = 60$. By [[#thm-digit-sum]] the number $N$ satisfies $N \equiv 60 \equiv 6 \pmod 9$. So $3 \mid N$ (because $3 \mid 60$) but $9 \nmid N$.

If $N = m^2$ and $3 \mid m^2$, then $3 \mid m$ (a prime dividing a product divides a factor), so $9 \mid m^2 = N$. That contradicts $9 \nmid N$. So **no** such number is a perfect square, however the digits are arranged.
:::
:::

::: warning Divisible by 3 is not enough
A number divisible by $3$ need not be divisible by $9$, and the digit sum test for $9$ is about the remainder modulo $9$, not $3$. The argument in [[#ex-square]] works because a *square* divisible by $3$ is automatically divisible by $9$. For a number that is not a square, "$3 \mid N$ but $9 \nmid N$" is perfectly possible ($N = 6$).
:::

## Other bases

Nothing about the arguments above needs the number ten. Computers use base $2$; the Babylonians used base $60$, which survives in our $60$ minutes and $60$ seconds.

::: definition Base-b representation {#def-base}
Let $b \ge 2$ be a whole number. The number written $(a_k a_{k-1} \dots a_0)_b$ in **base $b$** has digits $a_i$ from $0$ to $b - 1$, with $a_k \neq 0$, and value

$$
(a_k a_{k-1} \dots a_0)_b = a_k b^k + a_{k-1}b^{k-1} + \dots + a_1 b + a_0.
$$

Base $2$ is called **binary**, with digits $0$ and $1$.
:::

For example $(1011011)_2 = 64 + 16 + 8 + 2 + 1 = 91$, and $(212)_3 = 2\cdot 9 + 1\cdot 3 + 2 = 23$.

::: theorem Every number has exactly one base-b form {#thm-base}
Every whole number $n \ge 1$ has exactly one representation in base $b$. Its digits are the remainders obtained by dividing by $b$ repeatedly: $a_0$ is the remainder of $n$ on division by $b$, $a_1$ the remainder of the quotient, and so on.
:::

::: proof
*Existence.* Divide: $n = q_0 b + a_0$ with $0 \le a_0 \le b - 1$. If $q_0 > 0$, divide again: $q_0 = q_1 b + a_1$, and so on. The quotients strictly decrease, so some $q_k = 0$. Substituting back, $n = a_0 + b(a_1 + b(a_2 + \cdots)) = a_0 + a_1 b + a_2 b^2 + \cdots + a_k b^k$.

*Uniqueness.* If $n = \sum a_i b^i$ with digits $0 \le a_i \le b - 1$, then $n = a_0 + b(a_1 + a_2 b + \cdots)$, so $a_0$ is forced to be the remainder of $n$ on division by $b$, and $a_1 + a_2 b + \cdots$ is forced to be the quotient. Repeating the argument on the quotient fixes $a_1$, then $a_2$, and so on.
:::

::: example Converting 2026 to binary {#ex-binary}
Write $2026$ in base $2$.
::: solution
Divide by $2$ repeatedly and record the remainders:

| $n$ | $2026$ | $1013$ | $506$ | $253$ | $126$ | $63$ | $31$ | $15$ | $7$ | $3$ | $1$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| remainder | $0$ | $1$ | $0$ | $1$ | $0$ | $1$ | $1$ | $1$ | $1$ | $1$ | $1$ |

Reading the remainders from the last to the first: $2026 = (11111101010)_2$. Check: $1024 + 512 + 256 + 128 + 64 + 32 + 8 + 2 = 2026$.
:::
:::

::: widget sequence
a: sum(mod(floor(n/2^k), 2), k, 0, 10)
N: 64
start: 1
mode: terms
caption: The number of $1$s in the binary form of $n$, for $n = 1$ to $64$. It drops back to $1$ at every power of $2$ ($1, 2, 4, 8, 16, 32, 64$) and reaches its highest values just before them, at $(11111)_2 = 31$ and $(111111)_2 = 63$.
:::

The divisibility rules of base ten have twins in every base: in base $b$ the number $b - 1$ plays the role of $9$ and $b + 1$ the role of $11$. You can prove this in the exercises.

## Binary in puzzles

Binary is the natural language of "yes or no" choices. Each binary digit records whether a power of $2$ is used or not.

::: corollary Sums of distinct powers of 2 {#cor-powers-of-2}
Every whole number $n \ge 1$ can be written as a sum of distinct powers of $2$ ($1, 2, 4, 8, \dots$) in exactly one way.
:::

::: proof
This is [[#thm-base]] for $b = 2$: the binary digits are $0$ or $1$, and the powers $2^i$ with digit $1$ are the ones used. A different set of powers would be a different binary representation of $n$, which cannot exist.
:::

::: example Weights for a balance {#ex-weights}
A shopkeeper wants to weigh every whole number of kilograms from $1$ to $63$ on a balance, putting the goods on one pan and weights on the other. What is the smallest number of weights needed, and which?
::: solution
**Idea:** each weight is either used or not — a binary choice.

With $k$ weights there are $2^k$ ways to choose a subset, and one of them (the empty set) weighs nothing, so at most $2^k - 1$ different positive masses can be balanced. To get all $63$ values we need $2^k - 1 \ge 63$, so $k \ge 6$.

Six weights suffice: $1, 2, 4, 8, 16, 32$ kg. By [[#cor-powers-of-2]] every $n$ from $1$ to $63 = (111111)_2$ is a sum of distinct weights from this set — read off which ones from the binary digits of $n$. For example $45 = (101101)_2 = 32 + 8 + 4 + 1$.
:::
:::

::: remark Weights on both pans
If weights may go on *both* pans, each weight has three choices: left pan, right pan or unused. Then the weights $1, 3, 9, 27$ kg balance every whole mass from $1$ to $40$ — this is base $3$ with digits $-1$, $0$, $1$ instead of $0, 1, 2$. You can prove it in the exercises.
:::

::: widget pascal
rows: 32
mod: 2
caption: Pascal's triangle with the odd entries coloured. Binary hides in this picture: row $n$ contains exactly $2^s$ odd numbers, where $s$ is the number of $1$s in the binary form of $n$. Row $7 = (111)_2$ is all odd ($2^3 = 8$ entries), while row $8 = (1000)_2$ has only $2$ odd entries.
:::

::: application Binary in computers
Computer memory stores everything as strings of $0$s and $1$s — **bits** — because an electronic switch has two states. A group of $8$ bits, a byte, can hold $2^8 = 256$ different values, $(00000000)_2 = 0$ to $(11111111)_2 = 255$. Programmers often write binary data in base $16$ (hexadecimal, digits $0$–$9$ and A–F), because each hexadecimal digit stands for exactly four bits.
:::

::: history
The Babylonians wrote numbers in base $60$ on clay tablets about four thousand years ago, with a place-value system; our division of hours into $60$ minutes and of a full turn into $360$ degrees comes from them. Our base-ten place-value system with a zero was developed in India and reached Europe through the Arabic-speaking world, popularised in Fibonacci's *Liber Abaci* (1202). Gottfried Wilhelm Leibniz published an account of binary arithmetic in 1703 and was fascinated that every number could be written with only $0$ and $1$. The weight problem with powers of $3$ is often named after Claude-Gaspard Bachet, who included it in his 17th-century book of mathematical recreations.
:::

## Where this leads

Digits and bases will keep appearing. In [[olympiad-number-theory-1/parity-and-squares]] the last digits of squares rule out many equations; the binary form of $n$ explains which entries of Pascal's triangle are odd ([[olympiad-combinatorics-1/paths-and-pascal]]); and in [[olympiad-number-theory-2/prime-powers]] the digits of $n$ in base $p$ give a second way to compute the power of $p$ in $n!$.

::: summary
- Write $\overline{abc} = 100a + 10b + c$: digit puzzles become equations in small whole numbers ([[#def-decimal]]).
- $\overline{abc} - \overline{cba} = 99(a - c)$; reversing digits and subtracting always gives a multiple of $99$ for three-digit numbers.
- $S(n) \equiv n \pmod 9$, and repeated digit sums end at the digital root, which is $n \bmod 9$ (or $9$) ([[#thm-digit-sum]]).
- Remainders modulo $9$ prove impossibility: a square divisible by $3$ is divisible by $9$.
- Every $n$ has exactly one base-$b$ representation, found by repeated division by $b$ ([[#thm-base]]).
- Binary digits record yes/no choices; every $n$ is a sum of distinct powers of $2$ in exactly one way ([[#cor-powers-of-2]]).
:::

## Exercises

::: exercise From binary {level=1 check="22"}
Write $(10110)_2$ in base ten.
::: solution
$(10110)_2 = 16 + 4 + 2 = 22$.
:::
:::

::: exercise Seven times the digit sum {level=1 check="4"}
How many two-digit numbers are equal to $7$ times the sum of their digits?
::: solution
$10a + b = 7(a + b)$ gives $3a = 6b$, so $a = 2b$. With $1 \le a \le 9$: $b = 1, 2, 3, 4$, giving $21, 42, 63, 84$. There are $4$ such numbers.
:::
:::

::: exercise An unknown base {level=2 check="11"}
In some base $b$, the number written $121$ equals $144$ in base ten. Find $b$.
::: solution
**Idea:** write the value as a polynomial in $b$ and recognise a square. $(121)_b = b^2 + 2b + 1 = (b + 1)^2 = 144 = 12^2$, so $b + 1 = 12$ and $b = 11$. (Note that the digit $2$ is allowed, as $2 < 11$.)
:::
:::

::: exercise A huge digital root {level=2 check="7"}
What is the digital root of $2^{2026}$?
::: solution
**Idea:** by [[#thm-digit-sum]] we need $2^{2026} \bmod 9$. Since $2^6 \equiv 1 \pmod 9$ and $2026 = 6 \cdot 337 + 4$, $2^{2026} \equiv 2^4 = 16 \equiv 7$. The digital root is $7$.
:::
:::

::: exercise Eleven times the digit sum {level=2 check="198"}
Find the three-digit number that is $11$ times the sum of its digits.
::: hint
Write $100a + 10b + c = 11(a + b + c)$ and simplify.
:::
::: solution
**Idea:** simplify the equation in digits, then use that $b + 10c$ is at most $99$.

$100a + 10b + c = 11a + 11b + 11c$ gives $89a = b + 10c$. The right-hand side is at most $9 + 90 = 99$, so $a = 1$ and $b + 10c = 89$, which forces $c = 8$, $b = 9$. The number is $198 = 11 \cdot 18$, and indeed $1 + 9 + 8 = 18$.
:::
:::

::: exercise Digit sum 2027 {level=2}
Prove that no perfect square has digit sum $2027$.
::: hint
What remainders can a square leave modulo $9$?
:::
::: solution
**Idea:** compare the possible remainders modulo $9$.

The squares of $0, 1, \dots, 8$ are $0, 1, 4, 9, 16, 25, 36, 49, 64$, which leave remainders $0, 1, 4, 0, 7, 7, 0, 4, 1$ modulo $9$. So a square is always $\equiv 0, 1, 4$ or $7 \pmod 9$. A number with digit sum $2027$ is $\equiv 2027 \pmod 9$ by [[#thm-digit-sum]], and $2027 = 9 \cdot 225 + 2 \equiv 2$. Since $2$ is not on the list, no square has digit sum $2027$.
:::
:::

::: exercise Rules in base b {level=2}
Prove that in base $b$ a number is congruent to the sum of its digits modulo $b - 1$, and to the alternating sum of its digits (starting from the last digit) modulo $b + 1$. Use this to decide whether $(7351)_8$ is divisible by $7$.
::: solution
**Idea:** in base $b$, the base satisfies $b \equiv 1 \pmod{b - 1}$ and $b \equiv -1 \pmod{b + 1}$ — exactly as $10$ does for $9$ and $11$.

Since $b \equiv 1 \pmod{b-1}$, every $b^j \equiv 1$, so $\sum a_j b^j \equiv \sum a_j \pmod{b - 1}$. Since $b \equiv -1 \pmod{b + 1}$, $b^j \equiv (-1)^j$, so $\sum a_j b^j \equiv a_0 - a_1 + a_2 - \cdots \pmod{b+1}$.

For $(7351)_8$ the digit sum is $7 + 3 + 5 + 1 = 16 \equiv 2 \pmod 7$, so the number is not divisible by $7$. (Check: $(7351)_8 = 7\cdot 512 + 3 \cdot 64 + 5 \cdot 8 + 1 = 3817 = 7 \cdot 545 + 2$.)
:::
:::

::: exercise Moving the last digit {level=3}
Find the smallest positive whole number ending in the digit $2$ that doubles when this last digit $2$ is moved to the front.
::: hint
Write the number as $10x + 2$, where $x$ has $k$ digits. Moving the $2$ to the front gives $2\cdot 10^k + x$.
:::
::: solution
**Idea:** turn the digit move into an equation, then the equation into a congruence.

Let the number be $N = 10x + 2$ with $x$ a $k$-digit number. Moving the $2$ to the front gives $2 \cdot 10^k + x$, and we need

$$
2 \cdot 10^k + x = 2(10x + 2) \iff 19x = 2\cdot 10^k - 4.
$$

So we need $19 \mid 2 \cdot 10^k - 4$, that is $10^k \equiv 2 \pmod{19}$ (we may divide by $2$, which is coprime to $19$). Computing powers of $10$ modulo $19$: $10, 5, 12, 6, 3, 11, 15, 17, 18, 9, 14, 7, 13, 16, 8, 4, 2$ — the first time we reach $2$ is $k = 17$. Then

$$
x = \frac{2\cdot 10^{17} - 4}{19} = 10\,526\,315\,789\,473\,684,
$$

which has $17$ digits, as required, and $N = 105\,263\,157\,894\,736\,842$. Check: $2N = 210\,526\,315\,789\,473\,684$, which is $N$ with the final $2$ moved to the front.
:::
:::

::: exercise Weights on both pans {level=3}
Prove that with weights of $1$, $3$, $9$ and $27$ kg, allowed on either pan of a balance, every whole mass from $1$ to $40$ kg can be weighed.
::: hint
Show that every whole number from $-40$ to $40$ can be written as $e_0 + 3e_1 + 9e_2 + 27e_3$ with each $e_i \in \{-1, 0, 1\}$.
:::
::: solution
**Idea:** "balanced ternary": base $3$ with digits $-1, 0, 1$. A weight on the pan opposite the goods counts $+1$, on the same pan as the goods $-1$, unused $0$; the goods of mass $m$ balance when $m = e_0 + 3e_1 + 9e_2 + 27e_3$.

There are $3^4 = 81$ choices of $(e_0, e_1, e_2, e_3)$. Write $e_i = d_i - 1$ with $d_i \in \{0, 1, 2\}$. Then

$$
e_0 + 3e_1 + 9e_2 + 27e_3 = (d_0 + 3d_1 + 9d_2 + 27d_3) - 40.
$$

By [[#thm-base]] with $b = 3$, the numbers $(d_3d_2d_1d_0)_3$ run through all of $0, 1, \dots, 80$ exactly once (every number below $81 = 3^4$ has a base-$3$ form with at most four digits). Subtracting $40$, the sums run through all of $-40, \dots, 40$. In particular every $m$ from $1$ to $40$ is obtained. For example $m = 14 = 27 - 9 - 3 - 1$: goods and the $9$, $3$, $1$ kg weights on one pan, the $27$ kg weight on the other.
:::
:::

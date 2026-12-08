Take any three-digit number, say $572$, and write it twice to make the six-digit number $572\,572$. Now divide it by $7$: it goes exactly. Divide the answer by $11$: exact again. Divide that answer by $13$: exact once more, and the final answer is $572$, the number you started with. It works for every three-digit number. Is it magic?

It is not, and by the end of this chapter you will be able to explain it in one line. More importantly, you will know *why* the divisibility rules you learned at school work, you will meet rules for $11$, $7$ and $13$, and you will learn how to prove that an expression such as $n^3 - n$ is divisible by $6$ for **every** whole number $n$ — not just the ones you have tried. Proving things for all numbers at once is what competition number theory is about.

## What "divides" means

At school, "$12$ is divisible by $3$" means that $12 \div 3$ comes out exactly. For proofs it is better to avoid division altogether and talk only about multiplication.

::: definition Divisibility {#def-divides}
Let $a$ and $b$ be integers with $a \neq 0$. We say that $a$ **divides** $b$, and write $a \mid b$, if there is an integer $k$ with $b = ak$. We also say that $b$ is a **multiple** of $a$, that $a$ is a **divisor** (or factor) of $b$, and that $b$ is **divisible** by $a$. If $a$ does not divide $b$ we write $a \nmid b$.
:::

So $3 \mid 12$ because $12 = 3 \cdot 4$; $5 \mid -35$ because $-35 = 5\cdot(-7)$; $7 \mid 0$ because $0 = 7 \cdot 0$; and $4 \nmid 10$, because $10 = 4k$ has no integer solution $k$. Notice that $a \mid b$ is a *statement* (true or false), while $a/b$ is a *number*. Do not mix them up.

The power of the definition is that it turns questions about divisibility into questions about equations, and equations can be added, multiplied and rearranged.

::: theorem Properties of divisibility {#thm-div-props}
Let $a$, $b$, $c$ be integers, $a \neq 0$.

1. If $a \mid b$ and $a \mid c$, then $a \mid mb + nc$ for all integers $m$ and $n$. In particular $a \mid b + c$ and $a \mid b - c$.
2. If $a \mid b$ and $b \mid c$ (with $b \neq 0$), then $a \mid c$.
3. If $a \mid b$ and $b \neq 0$, then $\lvert a\rvert \le \lvert b\rvert$.
:::

::: proof
1. Write $b = ak$ and $c = al$ with integers $k, l$. Then $mb + nc = a(mk + nl)$, and $mk + nl$ is an integer.
2. Write $b = ak$ and $c = bl$. Then $c = a(kl)$.
3. Write $b = ak$. Since $b \neq 0$, $k \neq 0$, so $\lvert k\rvert \ge 1$ and $\lvert b\rvert = \lvert a\rvert\,\lvert k\rvert \ge \lvert a\rvert$.
:::

Property 1 is used constantly. It says: *the multiples of $a$ are closed under adding, subtracting and multiplying by integers.* Its most useful form is a "swap" rule: if $a \mid b + c$ and $a \mid c$, then $a \mid b$, because $b = (b+c) - c$.

::: example A warm-up {#ex-warmup}
Show that if $6 \mid n + 4$, then $6 \mid 5n + 2$.
::: solution
**Idea:** write the new expression as a multiple of the old one plus something visibly divisible by $6$.

$5n + 2 = 5(n + 4) - 18$. Here $6 \mid n+4$ (given) and $6 \mid 18$, so by [[#thm-div-props]] $6 \mid 5(n+4) - 18 = 5n + 2$.
:::
:::

::: example Two linear expressions {#ex-17}
Let $x$ and $y$ be integers. Prove that $17 \mid 2x + 3y$ if and only if $17 \mid 9x + 5y$.
::: solution
**Idea:** look for a multiplier $k$ that turns $2x + 3y$ into $9x + 5y$ "up to multiples of $17$". Trying $k = 13$:

$$
13(2x + 3y) = 26x + 39y = (9x + 5y) + 17(x + 2y).
$$

*If* $17 \mid 2x + 3y$, then $17$ divides $13(2x+3y)$ and $17(x+2y)$, so it divides their difference $9x + 5y$.

*Conversely*, if $17 \mid 9x + 5y$, then $17$ divides $(9x + 5y) + 17(x+2y) = 13(2x+3y)$. To get rid of the $13$, use the same trick again: $4 \cdot 13(2x+3y) = 52(2x + 3y) = 3\cdot 17(2x+3y) + (2x + 3y)$, so $2x + 3y = 4\cdot 13(2x+3y) - 51(2x+3y)$ is a difference of two multiples of $17$.

How was $13$ found? We need $2k$ to leave remainder $9$ on division by $17$ and $3k$ to leave remainder $5$; $k = 13$ does both ($26 = 17 + 9$, $39 = 34 + 5$). The chapter [[olympiad-number-theory-1/congruences]] makes this search routine.
:::
:::

::: warning Divisibility is not division
"$a \mid b$" does **not** mean "$a$ divided by $b$". The statement $3 \mid 12$ is true, while $12 \mid 3$ is false. Also, from $a \mid bc$ you may **not** conclude that $a \mid b$ or $a \mid c$: $6 \mid 4 \cdot 9$, but $6 \nmid 4$ and $6 \nmid 9$. (For a *prime* $a$ the conclusion is true — that is an important theorem proved in [[olympiad-number-theory-1/gcd-and-euclid]].)
:::

## Why the school rules work

Every whole number is written in base ten. The number with digits $a_k, a_{k-1}, \dots, a_1, a_0$ (written $\overline{a_k a_{k-1}\dots a_1 a_0}$ to show we mean digits, not a product) is

$$
N = a_k \cdot 10^k + \dots + a_2\cdot 100 + a_1 \cdot 10 + a_0.
$$ {#eq-decimal}

All divisibility rules come from this formula and a fact about the powers of $10$.

::: theorem The digit-sum rules for 3 and 9 {#thm-3-9}
A whole number $N$ and the sum of its digits $S$ leave the same remainder on division by $9$, and also on division by $3$. In particular $9 \mid N$ if and only if $9 \mid S$, and $3 \mid N$ if and only if $3 \mid S$.
:::

::: proof
Each power of ten is one more than a number made of nines: $10^j - 1 = 99\dots9$ ($j$ nines) $= 9 \cdot 11\dots1$, so $9 \mid 10^j - 1$. Subtracting $S$ from [[#eq-decimal]] term by term,

$$
N - S = a_k(10^k - 1) + \dots + a_2(10^2 - 1) + a_1(10 - 1),
$$

and every bracket is a multiple of $9$, so $9 \mid N - S$. Hence $N = S + 9m$ for some integer $m$: $N$ and $S$ have the same remainder on division by $9$. Since $3 \mid 9$, also $3 \mid N - S$, which gives the rule for $3$.
:::

::: theorem The last-digits rules {#thm-last-digits}
$2 \mid N$ if and only if $2$ divides the last digit of $N$; $4 \mid N$ if and only if $4$ divides the number formed by the last two digits; $8 \mid N$ if and only if $8$ divides the number formed by the last three digits. The same holds for $5$, $25$ and $125$, and $10 \mid N$ if and only if the last digit is $0$.
:::

::: proof
Write $N = 1000q + r$, where $r = \overline{a_2a_1a_0}$ is the number formed by the last three digits. Since $1000 = 8 \cdot 125$, the term $1000q$ is a multiple of $8$, so by [[#thm-div-props]] $8 \mid N$ exactly when $8 \mid r$. The same argument with $N = 100q + \overline{a_1a_0}$ and $100 = 4\cdot 25$ gives the rules for $4$ and $25$, and with $N = 10q + a_0$ the rules for $2$, $5$ and $10$. For $125$ use $1000 = 8\cdot125$ again.
:::

::: example Two missing digits {#ex-missing}
The five-digit number $\overline{5a37b}$ is divisible by $72$. Find the digits $a$ and $b$.
::: solution
**Idea:** $72 = 8 \cdot 9$, and a number divisible by both $8$ and $9$ is divisible by $72$ (we prove such facts in [[olympiad-number-theory-1/primes-and-divisors]]; here you can also check the final answer directly). Use [[#thm-last-digits]] for $8$ and [[#thm-3-9]] for $9$.

*Divisible by 8:* the last three digits form $\overline{37b}$, a number from $370$ to $379$. The only multiple of $8$ there is $376 = 8 \cdot 47$, so $b = 6$.

*Divisible by 9:* the digit sum is $5 + a + 3 + 7 + 6 = 21 + a$, which must be a multiple of $9$. With $0 \le a \le 9$, the only choice is $21 + a = 27$, so $a = 6$.

The number is $56\,376$, and indeed $56\,376 = 72 \cdot 783$.
:::
:::

::: quiz
Which of these numbers is divisible by $36$?
- [ ] $123\,456$
- [x] $734\,616$
- [ ] $567\,486$
- [ ] $98\,766$
::: solution
$36 = 4 \cdot 9$, so we need the last two digits to form a multiple of $4$ and the digit sum to be a multiple of $9$. $123\,456$: digit sum $21$, no. $734\,616$: $16$ is a multiple of $4$ and the digit sum is $7+3+4+6+1+6 = 27$, yes ($734\,616 = 36 \cdot 20\,406$). $567\,486$: the digit sum is $36$, but $86$ is not a multiple of $4$. $98\,766$: $66$ is not a multiple of $4$.
:::
:::

## The rule for 11

For $11$ the key fact is that powers of $10$ are alternately just below and just above multiples of $11$: $10 = 11 - 1$, $100 = 99 + 1$, $1000 = 1001 - 1$, $10\,000 = 9999 + 1$, and so on.

::: theorem The alternating-sum rule for 11 {#thm-11}
Let $T = a_0 - a_1 + a_2 - a_3 + \cdots$ be the alternating sum of the digits of $N$, starting with $+$ at the units digit. Then $11 \mid N - T$. In particular $11 \mid N$ if and only if $11 \mid T$.
:::

::: proof
First we show that $11 \mid 10^j - 1$ when $j$ is even and $11 \mid 10^j + 1$ when $j$ is odd. For even $j = 2i$: $10^{2i} - 1 = 100^i - 1$, and $100^i - 1 = (100 - 1)(100^{i-1} + \dots + 100 + 1)$ is a multiple of $99 = 9 \cdot 11$. For odd $j = 2i + 1$: $10^{2i+1} + 1 = 10(10^{2i} - 1) + 11$, a sum of two multiples of $11$.

Now

$$
N - T = a_0(1 - 1) + a_1(10 + 1) + a_2(100 - 1) + a_3(1000 + 1) + \cdots,
$$

and every bracket is a multiple of $11$. So $11 \mid N - T$, and by [[#thm-div-props]] $11 \mid N$ exactly when $11 \mid T$.
:::

::: example Testing for 11 {#ex-11}
Is $918\,082$ divisible by $11$? And which digit $d$ makes $\overline{3d\,729}$ a multiple of $11$?
::: solution
For $918\,082$, from the units digit: $T = 2 - 8 + 0 - 8 + 1 - 9 = -22$. Since $11 \mid -22$, the number is divisible by $11$; in fact $918\,082 = 11 \cdot 83\,462$.

For $\overline{3d729}$: $T = 9 - 2 + 7 - d + 3 = 17 - d$. We need $11 \mid 17 - d$ with $0 \le d \le 9$, so $17 - d$ lies between $8$ and $17$; the only multiple of $11$ there is $11$, giving $d = 6$. Check: $36\,729 = 11 \cdot 3339$.
:::
:::

::: widget modular
n: 11
mode: powers
a: 10
caption: The powers of $10$ modulo $11$. They alternate between $1$ and $10$, and remainder $10$ is the same as "one less than a multiple of $11$" — exactly the alternating signs in the rule for $11$. Change $n$ to $7$ or $13$ and see the remainders of $1, 10, 100, 1000, \dots$ repeat after six steps.
:::

## 7, 11 and 13 together

Now the opening trick. The key number is

$$
7 \cdot 11 \cdot 13 = 1001.
$$ {#eq-1001}

Writing a three-digit number $\overline{abc}$ twice gives $\overline{abcabc} = \overline{abc} \cdot 1000 + \overline{abc} = \overline{abc} \cdot 1001$. So it is a multiple of $7$, $11$ and $13$, and dividing by all three returns $\overline{abc}$. That is the whole secret.

The same number gives a test for all three primes at once, because $1000 = 1001 - 1$ is "minus one" as far as $7$, $11$ and $13$ are concerned — just as $10$ was "minus one" for $11$.

::: theorem The three-digit-block rule {#thm-blocks}
Split $N$ into blocks of three digits from the right, $N = B_0 + 1000 B_1 + 1000^2 B_2 + \cdots$, and let $U = B_0 - B_1 + B_2 - \cdots$. Then $1001 \mid N - U$. Consequently, for $d = 7$, $11$ or $13$: $d \mid N$ if and only if $d \mid U$.
:::

::: proof
Exactly as for [[#thm-11]], with $1000$ in place of $10$: $1000^{2i} - 1 = (1000^2 - 1)(\cdots)$ is a multiple of $1000^2 - 1 = 999 \cdot 1001$, and $1000^{2i+1} + 1 = 1000(1000^{2i} - 1) + 1001$. So

$$
N - U = B_1(1000 + 1) + B_2(1000^2 - 1) + B_3(1000^3 + 1) + \cdots
$$

is a multiple of $1001$, hence of each of $7$, $11$, $13$ by [[#eq-1001]] and [[#thm-div-props]].
:::

For numbers below a million, $U$ is just "last three digits minus the rest", a number below $1000$ that you can test by hand.

There is also a rule for $7$ alone, and one for $13$, that shorten a number one digit at a time.

::: theorem Shortening rules for 7 and 13 {#thm-7-13}
Write $N = 10a + b$, where $b$ is the last digit. Then $7 \mid N$ if and only if $7 \mid a - 2b$, and $13 \mid N$ if and only if $13 \mid a + 4b$.
:::

::: proof
For $7$: $10(a - 2b) = 10a - 20b = (10a + b) - 21b = N - 21b$. Since $7 \mid 21b$: if $7 \mid N$ then $7 \mid 10(a-2b)$; if $7 \mid a - 2b$ then $7 \mid 10(a-2b) + 21b = N$.

It remains to show that $7 \mid 10m$ forces $7 \mid m$ (with $m = a - 2b$). If $7 \mid 10m$, then $7$ divides $10m - 7m = 3m$, hence also $5 \cdot 3m = 15m$, hence also $15m - 14m = m$.

For $13$: $10(a + 4b) = 10a + 40b = N + 39b$, and $39 = 3 \cdot 13$. As before, $13 \mid N$ if and only if $13 \mid 10(a + 4b)$. Finally, if $13 \mid 10m$ then $13$ divides $4 \cdot 10m - 3 \cdot 13m = m$.
:::

::: example Three tests in action {#ex-7-13}
(a) Is $3941$ divisible by $7$? (b) Which of $7$, $11$, $13$ divide $5\,384\,626$?
::: solution
(a) Apply [[#thm-7-13]] repeatedly: $3941 \to 394 - 2\cdot 1 = 392 \to 39 - 2 \cdot 2 = 35$. Since $7 \mid 35$, also $7 \mid 3941$. Indeed $3941 = 7 \cdot 563$.

(b) Use [[#thm-blocks]]: the blocks are $626$, $384$, $5$, so $U = 626 - 384 + 5 = 247$. Now $247 = 13 \cdot 19$, while $247 = 7\cdot 35 + 2$ and $247 = 11 \cdot 22 + 5$. So $13$ divides $5\,384\,626$ but $7$ and $11$ do not. (Check: $5\,384\,626 = 13 \cdot 414\,202$.)
:::
:::

::: remark Remainders are not always preserved
The digit sum keeps the *remainder* on division by $9$ ([[#thm-3-9]]), and the block sum $U$ keeps the remainder on division by $7$, $11$ and $13$. The shortening rule for $7$ does **not**: $15 \to 1 - 10 = -9$, but $15$ leaves remainder $1$ on division by $7$ and $-9$ leaves remainder $5$. It answers only the yes/no question "is $N$ a multiple of $7$?"
:::

::: quiz
Using the shortening rule for $7$: is $6461$ divisible by $7$?
- [x] Yes
- [ ] No
::: solution
$6461 \to 646 - 2 = 644 \to 64 - 8 = 56 = 7 \cdot 8$. So yes: $6461 = 7 \cdot 923$.
:::
:::

## Proving divisibility for every n

Competition problems often ask you to prove that an expression is divisible by some number *for every* whole number $n$. Testing $n = 1, 2, 3$ is a good way to guess, but no number of tests is a proof. Two tools do most of the work.

::: theorem Differences of powers {#thm-powers}
For integers $a$, $b$ and every whole number $n \ge 1$, $a - b \mid a^n - b^n$. If $n$ is odd, also $a + b \mid a^n + b^n$.
:::

::: proof
Multiply out the product

$$
(a - b)(a^{n-1} + a^{n-2}b + \dots + ab^{n-2} + b^{n-1}).
$$

Multiplying by $a$ gives $a^n + a^{n-1}b + \dots + ab^{n-1}$; multiplying by $-b$ gives $-a^{n-1}b - \dots - ab^{n-1} - b^n$. Everything cancels in pairs except $a^n - b^n$, so $a^n - b^n = (a-b)\cdot(\text{an integer})$. For odd $n$, replace $b$ by $-b$: then $(-b)^n = -b^n$, and the identity becomes $a^n + b^n = (a + b)\cdot(\text{an integer})$.
:::

::: theorem Consecutive integers {#thm-consecutive}
Among any $k$ consecutive integers, exactly one is divisible by $k$. Hence the product of any $k$ consecutive integers is divisible by $k$; in particular the product of two consecutive integers is even, and the product of three consecutive integers is divisible by $2$ and by $3$.
:::

::: proof
Let the integers be $m, m+1, \dots, m+k-1$, and let $r$ be the remainder of $m$ on division by $k$, so $m = qk + r$ with $0 \le r \le k-1$. If $r = 0$, then $m$ itself is a multiple of $k$. Otherwise $m + (k - r) = (q+1)k$ is a multiple of $k$, and $1 \le k - r \le k-1$, so it is on the list. Two numbers on the list differ by less than $k$, so they cannot both be multiples of $k$ (their difference would be a non-zero multiple of $k$, which is at least $k$ in size by [[#thm-div-props]]).
:::

::: example A classic {#ex-cubes}
Prove that $6 \mid n^3 - n$ for every integer $n$.
::: solution
**Idea:** factorise, and recognise consecutive integers.

$n^3 - n = n(n^2 - 1) = (n-1)\,n\,(n+1)$, a product of three consecutive integers. By [[#thm-consecutive]] one of them is even and one is a multiple of $3$, so $2 \mid n^3 - n$ and $3 \mid n^3 - n$: write $n^3 - n = 2s$; then $3 \mid 2s$, so $3$ divides $2s\cdot 2 - 3s = s$, and $n^3 - n = 2s = 6\cdot\tfrac{s}{3}$ is a multiple of $6$.
:::
:::

::: example Large powers {#ex-big-powers}
Prove that (a) $7 \mid 2^{3n} - 1$ for every $n \ge 1$; (b) $5 \mid 2^{99} + 3^{99}$.
::: solution
(a) $2^{3n} - 1 = 8^n - 1^n$, and by [[#thm-powers]] it is divisible by $8 - 1 = 7$.

(b) The exponent $99$ is odd, so by the second part of [[#thm-powers]] $2^{99} + 3^{99}$ is divisible by $2 + 3 = 5$.

**The idea in both:** do not try to compute the huge number; look for a pattern $a^n \pm b^n$ that matches the divisor.
:::
:::

::: history
Divisibility was already a central topic of Books VII–IX of Euclid's *Elements*, written in Alexandria around 300 BC, where numbers are "measured" by other numbers. Checking a calculation by digit sums ("casting out nines") was known to Indian and Arab arithmeticians in the Middle Ages and was carried to Europe, for instance in Fibonacci's *Liber Abaci* (1202). In the 17th century Blaise Pascal described a general way to obtain a divisibility test for *any* divisor from the remainders of $1, 10, 100, 1000, \dots$ — the same idea that gave us the rules for $11$ and for $7$, $11$ and $13$ in this chapter.
:::

## Where this leads

The proofs in this chapter used one idea again and again: replace a number by a smaller one *with the same remainder*. The next chapters make this idea precise. In [[olympiad-number-theory-1/primes-and-divisors]] we split numbers into primes; in [[olympiad-number-theory-1/gcd-and-euclid]] we prove that a prime dividing a product divides one of the factors; and in [[olympiad-number-theory-1/congruences]] we learn to calculate with remainders directly, which turns every rule in this chapter into a one-line calculation.

::: summary
- $a \mid b$ means $b = ak$ for an integer $k$; it is a statement, not a number ([[#def-divides]]).
- If $a$ divides $b$ and $c$, it divides every combination $mb + nc$ ([[#thm-div-props]]) — the most used fact in this chapter.
- A number and its digit sum have the same remainder on division by $9$ (and $3$) because $10^j - 1 = 99\dots9$ ([[#thm-3-9]]).
- For $11$ use the alternating digit sum ([[#thm-11]]); for $7$, $11$ and $13$ together use $1001 = 7\cdot 11\cdot 13$ and alternating sums of three-digit blocks ([[#thm-blocks]]).
- $a - b$ divides $a^n - b^n$, and $a + b$ divides $a^n + b^n$ for odd $n$ ([[#thm-powers]]).
- Among $k$ consecutive integers exactly one is a multiple of $k$ ([[#thm-consecutive]]); factorising often reveals consecutive integers.
:::

## Exercises

::: exercise A missing digit {level=1 check="4"}
Find the digit $d$ for which the number $\overline{7d382}$ is divisible by $11$.
::: solution
The alternating digit sum from the right is $2 - 8 + 3 - d + 7 = 4 - d$. It must be a multiple of $11$, and for $0 \le d \le 9$ it lies between $-5$ and $4$, so it must be $0$: $d = 4$. Check: $74\,382 = 11 \cdot 6762$.
:::
:::

::: exercise The trick reversed {level=1 check="572"}
The number $572\,572$ is divided by $7$, the answer is divided by $11$, and that answer is divided by $13$. What is the final result?
::: solution
$572\,572 = 572 \cdot 1001 = 572 \cdot 7 \cdot 11 \cdot 13$, so dividing by $7$, $11$ and $13$ leaves $572$.
:::
:::

::: exercise Divisible by 45 {level=2}
Find all five-digit numbers of the form $\overline{3a42b}$ that are divisible by $45$.
::: hint
$45 = 5 \cdot 9$. Start with the last digit.
:::
::: solution
**Idea:** split $45$ into $5$ and $9$ and use one rule for each digit. A number divisible by $45$ is divisible by $5$ and by $9$; conversely, if $N = 5u$ and $9 \mid N$, then $9 \mid 5u$, so $9 \mid 2\cdot 5u - 9u = u$, and $45 \mid N$.

By [[#thm-last-digits]], $b = 0$ or $b = 5$. The digit sum is $3 + a + 4 + 2 + b = 9 + a + b$, so $9 \mid a + b$.

- $b = 0$: $a + b = a \in \{0, 9\}$, giving $30\,420$ and $39\,420$.
- $b = 5$: $a + 5 \in \{9\}$ (as $a + 5 \le 14$), so $a = 4$, giving $34\,425$.

There are three such numbers: $30\,420$, $34\,425$ and $39\,420$.
:::
:::

::: exercise Swapping expressions {level=2}
Let $a$ and $b$ be integers with $7 \mid 3a + b$. Prove that $7 \mid 2a + 3b$.
::: hint
Find a multiplier $k$ so that $k(3a + b)$ differs from $2a + 3b$ by a multiple of $7$.
:::
::: solution
**Idea:** as in [[#ex-17]], look for a multiplier. Try $k = 3$: $3(3a + b) = 9a + 3b = (2a + 3b) + 7a$. Hence $2a + 3b = 3(3a + b) - 7a$ is a difference of two multiples of $7$, so $7 \mid 2a + 3b$ by [[#thm-div-props]].
:::
:::

::: exercise Many divisors of one number {level=2}
Prove that $2^{60} - 1$ is divisible by $3$, $5$, $7$ and $31$.
::: hint
Write $2^{60}$ as a power of $4$, of $16$, of $8$ and of $32$.
:::
::: solution
**Idea:** the exponent $60$ has many divisors, and each divisor gives a factor by [[#thm-powers]].

- $2^{60} - 1 = 4^{30} - 1$ is divisible by $4 - 1 = 3$.
- $2^{60} - 1 = 16^{15} - 1$ is divisible by $16 - 1 = 15$, hence by $5$.
- $2^{60} - 1 = 8^{20} - 1$ is divisible by $8 - 1 = 7$.
- $2^{60} - 1 = 32^{12} - 1$ is divisible by $32 - 1 = 31$.
:::
:::

::: exercise A number made of ones {level=2 check="111111"}
What is the smallest number whose digits are all $1$ and which is divisible by $7$?
::: solution
**Idea:** test the candidates in order, keeping only remainders. The remainders of $1, 11, 111, 1111, 11\,111$ on division by $7$ are $1, 4, 6, 5, 2$ (each time, multiply the previous remainder by $10$, add $1$ and reduce: $1 \to 11 \to 4$, $4 \to 41 \to 6$, $6 \to 61 \to 5$, $5 \to 51 \to 2$, $2 \to 21 \to 0$). So the first one divisible by $7$ is $111\,111$. This also follows from [[#eq-1001]]: $111\,111 = 111 \cdot 1001 = 111 \cdot 7 \cdot 11 \cdot 13$.
:::
:::

::: exercise The rule for 37 {level=3}
(a) Prove that $N$ is divisible by $37$ if and only if the *sum* of its three-digit blocks (from the right) is divisible by $37$.
(b) Use it to show that $37 \mid 7\,770\,703$.
::: hint
$999 = 27 \cdot 37$.
:::
::: solution
**Idea:** for $37$ the number $1000$ is "plus one", since $1000 = 999 + 1$ and $37 \mid 999$.

(a) By [[#thm-powers]], $1000^j - 1 = 1000^j - 1^j$ is divisible by $1000 - 1 = 999 = 27\cdot 37$. Writing $N = B_0 + 1000B_1 + 1000^2B_2 + \cdots$ and $V = B_0 + B_1 + B_2 + \cdots$, we get $N - V = B_1(1000 - 1) + B_2(1000^2 - 1) + \cdots$, a multiple of $37$. So $37 \mid N$ if and only if $37 \mid V$.

(b) The blocks are $703$, $770$, $7$, with sum $1480 = 37 \cdot 40$. So $37 \mid 7\,770\,703$ (in fact $7\,770\,703 = 37 \cdot 210\,019$).
:::
:::

::: exercise A divisibility for all n {level=3}
Prove that $7 \mid 3^{2n+1} + 2^{n+2}$ for every whole number $n \ge 0$.
::: hint
$3^{2n+1} = 3 \cdot 9^n$ and $2^{n+2} = 4 \cdot 2^n$. Compare $9^n$ with $2^n$.
:::
::: solution
**Idea:** $9$ and $2$ differ by $7$, so $9^n$ and $2^n$ differ by a multiple of $7$; rewrite the sum to bring out $9^n - 2^n$.

$$
3^{2n+1} + 2^{n+2} = 3\cdot 9^n + 4 \cdot 2^n = 3(9^n - 2^n) + 7\cdot 2^n.
$$

By [[#thm-powers]], $9 - 2 = 7$ divides $9^n - 2^n$ (for $n = 0$ the bracket is $0$, also a multiple of $7$). The second term is a multiple of $7$ too, so their sum is.
:::
:::

::: exercise Fifth powers {level=3}
Prove that $30 \mid n^5 - n$ for every integer $n$.
::: hint
Factorise: $n^5 - n = (n-1)n(n+1)(n^2 + 1)$, and write $n^2 + 1 = (n^2 - 4) + 5$.
:::
::: solution
**Idea:** produce *five* consecutive integers, plus a multiple of $5$.

$n^5 - n = n(n^4 - 1) = (n-1)n(n+1)(n^2+1)$. Writing $n^2 + 1 = (n-2)(n+2) + 5$,

$$
n^5 - n = (n-2)(n-1)n(n+1)(n+2) + 5(n-1)n(n+1).
$$

The first term is a product of five consecutive integers, so by [[#thm-consecutive]] it is divisible by $2$, $3$ and $5$. The second term is $5$ times a product of three consecutive integers, so it is divisible by $5$, and by $2$ and $3$ ([[#ex-cubes]]). Hence $n^5 - n$ is divisible by $2$, by $3$ and by $5$.

Finally, numbers divisible by $2$, $3$ and $5$ are divisible by $30$: by [[#ex-cubes]] the number is a multiple of $6$, say $6t$; then $5 \mid 6t$ gives $5 \mid 6t - 5t = t$, so $30 \mid 6t$.
:::
:::

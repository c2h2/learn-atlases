How many of the whole numbers from $1$ to $1000$ are divisible by none of $2$, $3$ and $5$?

A first attempt: there are $500$ multiples of $2$, $333$ multiples of $3$ and $200$ multiples of $5$, so subtract $500 + 333 + 200 = 1033$ from $1000$. That gives a negative answer, which is absurd — the multiples of $6$, of $10$ and of $15$ have been subtracted twice. Add them back: $166 + 100 + 66 = 332$. But now the multiples of $30$, which were subtracted three times and added back three times, have not been removed at all; subtract them once more, $33$ of them. The result is
$$
1000 - 1033 + 332 - 33 = 266.
$$
This alternating "subtract, add back, subtract again" is the **principle of inclusion–exclusion**. It is the exact way to correct an over-count, and it solves some of the most famous counting problems: how many ways to give everyone the wrong hat, how many ways to share presents so that nobody is left out, and how many solutions an equation has when the unknowns are bounded.

## Two and three sets

For two finite sets $A$ and $B$, adding $\lvert A\rvert$ and $\lvert B\rvert$ counts the elements of the overlap twice, so
$$
\lvert A \cup B\rvert = \lvert A\rvert + \lvert B\rvert - \lvert A \cap B\rvert.
$$ {#eq-two}
For three sets, the same bookkeeping gives
$$
\lvert A \cup B \cup C\rvert = \lvert A\rvert + \lvert B\rvert + \lvert C\rvert - \lvert A \cap B\rvert - \lvert A \cap C\rvert - \lvert B \cap C\rvert + \lvert A \cap B \cap C\rvert.
$$ {#eq-three}
To check [[#eq-three]], follow an element that lies in exactly two of the sets, say $A$ and $B$: it is counted $+1+1$ in the first group of terms and $-1$ in the second, once in all. An element in all three is counted $3 - 3 + 1 = 1$ time. An element in just one set is counted once.

::: widget venn
sets: 3
labels: A; B; C
expr: A | B | C
caption: The union of three sets has seven regions. Type `A & B` or `A & B & C` to see which regions each term of the formula counts, and check that every region of $A \cup B \cup C$ ends up counted exactly once.
:::

::: example A class survey {#ex-survey}
In a class of $32$ students, $18$ play the piano, $14$ play the guitar and $10$ sing in the choir. Six play both piano and guitar, $5$ play piano and sing, $4$ play guitar and sing, and $2$ do all three. How many students do none of these?
::: solution
**Idea:** count the union with [[#eq-three]], then take the complement.
$$
\lvert P \cup G \cup S\rvert = 18 + 14 + 10 - 6 - 5 - 4 + 2 = 29.
$$
So $32 - 29 = 3$ students do none of them.
:::
:::

::: quiz
How many of the numbers $1, 2, \dots, 60$ are divisible by $4$ or by $6$?
- [ ] $25$
- [x] $20$
- [ ] $15$
- [ ] $10$
::: solution
There are $15$ multiples of $4$ and $10$ multiples of $6$. A number divisible by both is divisible by their lowest common multiple $12$ (not by $24$!): $5$ numbers. So $15 + 10 - 5 = 20$.
:::
:::

::: warning Intersections are multiples of the lowest common multiple
A number divisible by both $4$ and $6$ is a multiple of $\operatorname{lcm}(4, 6) = 12$, not of $4 \times 6 = 24$. The product works only for coprime divisors, as with $2$, $3$ and $5$ in the opening problem. Mixing these up is the most common error in divisibility counts.
:::

## The general principle

::: theorem Inclusion–exclusion {#thm-ie}
For finite sets $A_1, A_2, \dots, A_n$,
$$
\Bigl\lvert \bigcup_{i=1}^{n} A_i \Bigr\rvert = \sum_{i}\lvert A_i\rvert - \sum_{i<j}\lvert A_i \cap A_j\rvert + \sum_{i<j<k}\lvert A_i \cap A_j \cap A_k\rvert - \dots + (-1)^{n-1}\lvert A_1 \cap \dots \cap A_n\rvert.
$$ {#eq-ie}
In words: add the sizes of the sets, subtract the sizes of all intersections of two, add those of three, and so on, with signs alternating.
:::

::: proof
**Idea:** count how many times each element is counted on the right.

An element in none of the sets is counted $0$ times on both sides. Take an element $x$ that lies in exactly $m \ge 1$ of the sets. It appears in the intersection of a particular $j$ of the sets exactly when all $j$ are among its $m$ sets, which happens for $\binom{m}{j}$ choices of $j$ sets. So the right-hand side counts $x$
$$
\binom{m}{1} - \binom{m}{2} + \binom{m}{3} - \dots + (-1)^{m-1}\binom{m}{m}
$$
times. By the binomial theorem, $0 = (1 - 1)^m = \binom{m}{0} - \binom{m}{1} + \binom{m}{2} - \dots + (-1)^m\binom{m}{m}$, so this sum equals $\binom{m}{0} = 1$. Every element of the union is counted exactly once, which is what the left-hand side does.
:::

Most often we want the elements in **none** of the sets — the "good" objects, where $A_i$ is the set of objects with the $i$th "bad" property. Taking the complement in a universe $U$ gives the **sieve form**:
$$
\lvert U \setminus (A_1 \cup \dots \cup A_n)\rvert = \lvert U\rvert - \sum_{i}\lvert A_i\rvert + \sum_{i<j}\lvert A_i \cap A_j\rvert - \dots
$$ {#eq-sieve}

The method in three steps:

1. Decide what the universe is and what the bad properties $A_1, \dots, A_n$ are.
2. Count the objects with any given set of $k$ bad properties. In good problems this number depends only on $k$, say $N_k$, so the $k$th sum is $\binom{n}{k}N_k$.
3. Add up with alternating signs.

::: example Euler's totient {#ex-totient}
How many of the numbers $1, 2, \dots, 60$ have no common factor with $60$ other than $1$?
::: solution
**Idea:** sieve out the multiples of the prime factors of $60 = 2^2 \times 3 \times 5$.

A number shares a factor with $60$ exactly when it is divisible by $2$, $3$ or $5$. Using [[#eq-sieve]] with $A_2, A_3, A_5$ the multiples of $2$, $3$, $5$ up to $60$:
$$
60 - (30 + 20 + 12) + (10 + 6 + 4) - 2 = 16.
$$
The same calculation in general gives Euler's formula: if $p_1, \dots, p_r$ are the different primes dividing $n$, then the number of integers from $1$ to $n$ coprime to $n$ is $\varphi(n) = n\left(1 - \frac{1}{p_1}\right)\cdots\left(1 - \frac{1}{p_r}\right)$. Here $60 \cdot \frac12 \cdot \frac23 \cdot \frac45 = 16$. This function is the key to [[olympiad-number-theory-2/fermat-and-euler]].
:::
:::

::: example No two neighbours alike {#ex-aabbcc}
In how many ways can the letters $A, A, B, B, C, C$ be arranged in a row so that no two equal letters are next to each other?
::: solution
**Idea:** the bad properties are "the two $A$s are adjacent", "the two $B$s are adjacent", "the two $C$s are adjacent".

All arrangements: $\frac{6!}{2!\,2!\,2!} = 90$.

One given pair adjacent, say $AA$: glue it into a single block. We arrange $AA, B, B, C, C$: $\frac{5!}{2!\,2!} = 30$ ways. There are $3$ choices of pair, giving $90$.

Two given pairs adjacent, say $AA$ and $BB$: arrange $AA, BB, C, C$: $\frac{4!}{2!} = 12$ ways; $3$ choices of the two pairs, giving $36$.

All three pairs adjacent: arrange $AA, BB, CC$: $3! = 6$ ways.

By [[#eq-sieve]] the answer is $90 - 90 + 36 - 6 = 30$.
:::
:::

## Derangements

::: definition Derangement {#def-derangement}
A **derangement** of $1, 2, \dots, n$ is a permutation in which no number is in its own place — a permutation with no fixed point. Their number is written $D_n$.
:::

The classical picture: $n$ guests leave their hats at the door, and the hats are handed back in a random order. A derangement is a way to give *everybody* the wrong hat. For $n = 3$ the derangements are $231$ and $312$, so $D_3 = 2$.

::: theorem The derangement formula {#thm-derangements}
For $n \ge 1$,
$$
D_n = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \dots + \frac{(-1)^n}{n!}\right) = n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}.
$$ {#eq-derangements}
:::

::: proof
The universe is the set of all $n!$ permutations. Let $A_i$ be the set of permutations that keep $i$ in its own place. A permutation in $A_{i_1} \cap \dots \cap A_{i_k}$ fixes $k$ given numbers and arranges the other $n - k$ in any way: there are $(n - k)!$ such permutations. There are $\binom{n}{k}$ ways to choose the $k$ numbers, so the $k$th sum in [[#eq-sieve]] is
$$
\binom{n}{k}(n-k)! = \frac{n!}{k!\,(n-k)!}\,(n-k)! = \frac{n!}{k!}.
$$
The derangements are the permutations in none of the $A_i$, so $D_n = \sum_{k=0}^{n}(-1)^k\dfrac{n!}{k!}$.
:::

The first values are $D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$, $D_5 = 44$, $D_6 = 265$, $D_7 = 1854$. For instance
$$
D_4 = 24 - 24 + 12 - 4 + 1 = 9.
$$

::: example Letters in envelopes {#ex-envelopes}
Five letters are put into five addressed envelopes at random, one in each. What is the probability that no letter is in the right envelope? What is the probability that exactly one is?
::: solution
**Idea:** derangements count the first event; choose the correct letter and derange the rest for the second.

There are $5! = 120$ equally likely ways to fill the envelopes. None correct: $D_5 = 120 - 120 + 60 - 20 + 5 - 1 = 44$ ways, probability $\frac{44}{120} = \frac{11}{30} \approx 0.367$.

Exactly one correct: choose the correct letter ($5$ ways) and derange the other four ($D_4 = 9$ ways): $45$ ways, probability $\frac{45}{120} = \frac{3}{8}$.
:::
:::

The bracket in [[#eq-derangements]] is the start of the series $e^{-1} = \sum_{k \ge 0}\frac{(-1)^k}{k!}$. So the probability that a random permutation is a derangement tends to $\frac1e \approx 0.3679$ — and it is extremely close already for $n = 5$. In fact $D_n$ is the whole number nearest to $n!/e$ for every $n \ge 1$.

::: widget sequence
a: sum((-1)^k/k!, k, 0, n)
N: 12
mode: terms
limit: exp(-1)
epsilon: 0.001
caption: The probability $D_n/n!$ that nobody gets their own hat, for $n = 1, 2, \dots, 12$: $0, 0.5, 0.333, 0.375, 0.367, \dots$ It settles almost at once at $1/e \approx 0.3679$, whether there are $6$ guests or $6$ million. Shrink $\varepsilon$ to see how fast.
:::

::: intuition Why the answer hardly depends on n
Each guest gets the right hat with probability $\frac1n$, so the chance that a given guest is lucky is small, but there are $n$ guests. If the $n$ events were independent, the chance that none of them happens would be $\left(1 - \frac1n\right)^n$, which also tends to $\frac1e$. They are not quite independent, which is why we need inclusion–exclusion for an exact answer, but the dependence is weak and the limit is the same.
:::

::: quiz
Four guests receive their four hats back in a random order. What is the probability that **at least one** guest gets their own hat?
- [ ] $\frac38$
- [x] $\frac58$
- [ ] $\frac{9}{24}$
- [ ] $\frac34$
::: solution
The complement is a derangement: $D_4 = 9$ of the $24$ orders give nobody their own hat. So the probability that at least one guest does is $1 - \frac{9}{24} = \frac{15}{24} = \frac58$.
:::
:::

::: application Drawing names from a hat
A group of $7$ friends each put their name in a hat and then each draw one, to decide who buys a small present for whom. The draw only works if nobody draws their own name. The chance of that is $D_7/7! = 1854/5040 \approx 0.368$, so almost two times in three somebody draws their own name and the draw has to be repeated. The answer hardly changes with the size of the group, which is why organisers of such draws for large groups usually let a computer pick a random derangement directly — for example by arranging everybody in a random circle and letting each person give to the next.
:::

## Onto functions

::: definition Onto function {#def-onto}
A function $f$ from a set $X$ to a set $Y$ is **onto** (a **surjection**) if every element of $Y$ is $f(x)$ for at least one $x \in X$.
:::

Onto functions describe sharing out **different** objects so that every recipient gets at least one: the objects form $X$, the recipients $Y$, and $f(x)$ is the person who receives $x$.

::: theorem Counting onto functions {#thm-onto}
The number of onto functions from a set with $n$ elements to a set with $k$ elements is
$$
\sum_{j=0}^{k}(-1)^j\binom{k}{j}(k - j)^n = k^n - \binom{k}{1}(k-1)^n + \binom{k}{2}(k-2)^n - \dots
$$ {#eq-onto}
:::

::: proof
The universe is all $k^n$ functions (each of the $n$ elements has $k$ possible images). For each $y \in Y$ let $A_y$ be the set of functions that **miss** $y$. A function missing $j$ given elements of $Y$ sends every element of $X$ into the remaining $k - j$, so there are $(k-j)^n$ of them, and there are $\binom{k}{j}$ ways to choose the $j$ missed elements. The onto functions are those in none of the $A_y$, and [[#eq-sieve]] gives [[#eq-onto]].
:::

::: example Presents for three children {#ex-presents}
Five different presents are given to three children so that each child gets at least one. In how many ways can this be done?
::: solution
**Idea:** count onto functions from the presents to the children.

By [[#eq-onto]] with $n = 5$, $k = 3$:
$$
3^5 - 3 \cdot 2^5 + 3 \cdot 1^5 - 0 = 243 - 96 + 3 = 150.
$$
Check by cases: the presents split among the children as $3 + 1 + 1$ or $2 + 2 + 1$. For $3 + 1 + 1$: choose who gets three ($3$ ways), which three presents ($\binom{5}{3} = 10$), and share the other two between the other children ($2$ ways): $60$. For $2 + 2 + 1$: choose who gets one ($3$), which present ($5$), and split the other four into two pairs for the two remaining children ($\binom42 = 6$): $90$. Total $150$.
:::
:::

::: remark Stirling numbers
If the recipients are identical boxes instead of different children, each sharing has been counted $k!$ times (once for each way of labelling the boxes). So the number of ways to split an $n$-element set into $k$ non-empty groups is $\frac{1}{k!}$ times [[#eq-onto]]. These are the **Stirling numbers of the second kind** $S(n, k)$; for example $S(5, 3) = 150/6 = 25$.
:::

## Bounded solutions of equations

Stars and bars counts solutions of $x_1 + \dots + x_k = n$ in non-negative integers. Upper limits on the $x_i$ are handled by inclusion–exclusion: the bad property is "$x_i$ is too big".

::: example Three dice-like unknowns {#ex-bounded}
How many solutions does $x_1 + x_2 + x_3 = 15$ have in integers with $0 \le x_i \le 6$?
::: solution
**Idea:** let $A_i$ be the set of solutions with $x_i \ge 7$; substitute $x_i = y_i + 7$ to count it with stars and bars.

Without upper limits: $\binom{15 + 2}{2} = \binom{17}{2} = 136$ solutions.

With $x_1 \ge 7$: put $x_1 = y_1 + 7$, so $y_1 + x_2 + x_3 = 8$ with all unknowns $\ge 0$: $\binom{10}{2} = 45$ solutions. The same for $x_2$ and $x_3$: $3 \times 45 = 135$.

With $x_1, x_2 \ge 7$: the remaining sum is $15 - 14 = 1$, giving $\binom{3}{2} = 3$ solutions; three choices of the pair: $9$.

All three $\ge 7$ would need a sum of at least $21$: impossible.

So the answer is $136 - 135 + 9 - 0 = 10$.
:::
:::

::: remark Stopping early
Sometimes the full formula is too long, but an estimate is enough. If you stop [[#eq-ie]] after the single sets, you get an **upper bound** for the union; stopping after the pairs gives a **lower bound**; after the triples, an upper bound again, and so on — the partial sums alternate on either side of the truth. (These are the **Bonferroni inequalities**.) For example, the first term alone gives $\lvert A_1 \cup \dots \cup A_n\rvert \le \sum\lvert A_i\rvert$, the familiar statement that a union is no bigger than the total of its parts. In [[#ex-bounded]] the successive partial answers $136$, $1$, $10$ lie alternately above and below the true count of good solutions.
:::

::: history
The derangement problem was posed and solved by Pierre Rémond de Montmort in his book on games of chance of 1708, as the "problem of coincidences": cards numbered $1$ to $n$ are turned over one by one while counting aloud, and we ask for the chance that no card's number is called as it appears. Nicolaus Bernoulli also worked on it. Leonhard Euler studied the number of integers up to $n$ that are coprime to $n$ in the 1760s; the formula of [[#ex-totient]] is the inclusion–exclusion count of these numbers. The general principle, in the form [[#eq-ie]], became a standard tool of combinatorics and probability in the nineteenth century.
:::

## Where this leads

Inclusion–exclusion is the exact form of a whole family of counting and probability arguments. It reappears in number theory, where it counts primes and numbers coprime to $n$ (see [[olympiad-number-theory-2/fermat-and-euler]]), and in probability, where $\Prob(A \cup B) = \Prob(A) + \Prob(B) - \Prob(A \cap B)$ is its simplest case (see [[statistical-inference/conditional-probability]]). Derangements satisfy neat recurrences, like the ones in [[olympiad-combinatorics-2/generating-functions]], and in [[olympiad-combinatorics-2/combinatorics-problem-solving]] we combine inclusion–exclusion with the other counting tools of this course.

::: summary
- **Two and three sets**: $\lvert A \cup B\rvert = \lvert A\rvert + \lvert B\rvert - \lvert A \cap B\rvert$, and [[#eq-three]] for three.
- **Inclusion–exclusion** ([[#thm-ie]]): add single sets, subtract pairs, add triples, … Every element is counted exactly once because $\sum_{j \ge 1}(-1)^{j-1}\binom{m}{j} = 1$.
- **Sieve form**: good objects $=$ all $-$ (one bad property) $+$ (two bad properties) $- \dots$; when the count $N_k$ depends only on $k$, the $k$th term is $\binom{n}{k}N_k$.
- **Derangements** ([[#thm-derangements]]): $D_n = n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}$; $D_n/n! \to 1/e$.
- **Onto functions** ([[#thm-onto]]): $\sum_{j}(-1)^j\binom{k}{j}(k-j)^n$.
- **Upper limits** in stars and bars: subtract the solutions where some unknown is too big.
:::

## Exercises

::: exercise Football and chess {level=1 check="5"}
In a class of $30$ students, $18$ play football, $15$ play chess and $8$ do both. How many do neither?
::: solution
**Idea:** two-set inclusion–exclusion. $\lvert F \cup C\rvert = 18 + 15 - 8 = 25$, so $30 - 25 = 5$ do neither.
:::
:::

::: exercise Threes and fives {level=1 check="47"}
How many of the numbers $1, 2, \dots, 100$ are divisible by $3$ or by $5$?
::: solution
**Idea:** two sets; the overlap is the multiples of $15$. There are $33$ multiples of $3$, $20$ of $5$ and $6$ of $15$, so $33 + 20 - 6 = 47$.
:::
:::

::: exercise Four primes {level=2 check="115"}
How many of the numbers $1, 2, \dots, 500$ are divisible by none of $2$, $3$, $5$ and $7$?
::: solution
**Idea:** the sieve [[#eq-sieve]] with four sets. Write $\lfloor 500/d\rfloor$ for the number of multiples of $d$.

Singles: $250 + 166 + 100 + 71 = 587$.

Pairs ($d = 6, 10, 14, 15, 21, 35$): $83 + 50 + 35 + 33 + 23 + 14 = 238$.

Triples ($d = 30, 42, 70, 105$): $16 + 11 + 7 + 4 = 38$.

All four ($d = 210$): $2$.

Answer: $500 - 587 + 238 - 38 + 2 = 115$.
:::
:::

::: exercise Six hats {level=2 check="265"}
In how many ways can six hats be returned to their six owners so that nobody gets their own hat?
::: solution
**Idea:** this is $D_6$. By [[#eq-derangements]],
$$
D_6 = 720 - 720 + 360 - 120 + 30 - 6 + 1 = 265.
$$
:::
:::

::: exercise Nobody left out {level=2 check="540"}
In how many ways can six different books be given to three people so that each person gets at least one book?
::: solution
**Idea:** onto functions from $6$ books to $3$ people, [[#thm-onto]]:
$$
3^6 - 3 \cdot 2^6 + 3 \cdot 1^6 = 729 - 192 + 3 = 540.
$$
:::
:::

::: exercise Exactly one in place {level=2 check="3/8"}
A random permutation of $1, 2, 3, 4, 5$ is chosen. What is the probability that exactly one number is in its own place?
::: solution
**Idea:** choose the fixed number, then derange the others. There are $5$ choices for the fixed number and $D_4 = 9$ derangements of the remaining four, so $45$ permutations out of $120$: probability $\frac{45}{120} = \frac38$.
:::
:::

::: exercise Four bounded unknowns {level=3 check="375"}
How many solutions does $x_1 + x_2 + x_3 + x_4 = 20$ have in integers with $0 \le x_i \le 8$?
::: hint
Let $A_i$ be the solutions with $x_i \ge 9$. Can three of the $x_i$ be at least $9$?
:::
::: solution
**Idea:** stars and bars with inclusion–exclusion, as in [[#ex-bounded]].

All non-negative solutions: $\binom{23}{3} = 1771$.

$x_i \ge 9$ for one given $i$: the rest sum to $11$, so $\binom{14}{3} = 364$; times $4$: $1456$.

$x_i, x_j \ge 9$: the rest sum to $2$, so $\binom{5}{3} = 10$; times $\binom42 = 6$: $60$.

Three unknowns at least $9$ would need a sum of at least $27 > 20$: impossible.

Answer: $1771 - 1456 + 60 = 375$.
:::
:::

::: exercise A derangement recurrence {level=3}
Prove that $D_n = nD_{n-1} + (-1)^n$ for $n \ge 2$, and check it for $n = 5$.
::: solution
**Idea:** split off the last term of the formula [[#eq-derangements]].
$$
D_n = n!\sum_{k=0}^{n}\frac{(-1)^k}{k!} = n\cdot(n-1)!\sum_{k=0}^{n-1}\frac{(-1)^k}{k!} + n!\cdot\frac{(-1)^n}{n!} = nD_{n-1} + (-1)^n.
$$
Check: $5D_4 - 1 = 45 - 1 = 44 = D_5$.
:::
:::

::: exercise No climbing by one {level=3 check="309"}
How many permutations of $1, 2, 3, 4, 5, 6$ never have a number followed immediately by the next number (no "$12$", "$23$", …, "$56$" next to each other in that order)?
::: hint
Let $A_i$ be the permutations in which $i + 1$ comes immediately after $i$, for $i = 1, \dots, 5$. If $k$ of these happen, how many blocks are being arranged?
:::
::: solution
**Idea:** gluing with inclusion–exclusion.

If $k$ of the five patterns "$i$ then $i + 1$" are required, glue each required pair. The required pairs join the $6$ numbers into $6 - k$ blocks (for example "$12$" and "$23$" together make the block $123$), and each block has a fixed internal order, so there are $(6 - k)!$ permutations. There are $\binom{5}{k}$ choices of the $k$ patterns. So the answer is
$$
6! - \binom51 5! + \binom52 4! - \binom53 3! + \binom54 2! - \binom55 1! = 720 - 600 + 240 - 60 + 10 - 1 = 309.
$$
:::
:::

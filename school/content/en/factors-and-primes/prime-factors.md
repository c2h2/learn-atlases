A wall can be built from bricks. A number can be built from primes. For example,

$$
60 = 2 \times 2 \times 3 \times 5.
$$

The primes $2$, $3$ and $5$ are like the bricks of $60$: multiply them together and you get $60$ back. In this lesson you will learn how to break any whole number into its prime "bricks", using a **factor tree** or by dividing again and again, and what this tells you about the number.

## Prime factors {#sec-prime-factors}

In [[factors-and-primes/prime-numbers]] you met the primes: $2, 3, 5, 7, 11, 13, \dots$, the numbers with exactly two factors.

::: definition Prime factor {#def-prime-factor}
A **prime factor** of a number is a factor of it that is also a prime number. The factors of $12$ are $1, 2, 3, 4, 6, 12$; of these, only $2$ and $3$ are prime, so the prime factors of $12$ are $2$ and $3$.
:::

::: definition Product of primes {#def-product}
Writing a number as a **product of primes** means writing it as primes multiplied together. Usually we put the primes in order from smallest to largest:

$$
12 = 2 \times 2 \times 3,\qquad 60 = 2 \times 2 \times 3 \times 5.
$$

When a prime is repeated, we can use the powers from [[factors-and-primes/square-and-cube-numbers]]: $12 = 2^2 \times 3$ and $60 = 2^2 \times 3 \times 5$.
:::

## Factor trees {#sec-trees}

A **factor tree** breaks a number down step by step. Write the number at the top. Split it into any factor pair (not using $1$). Every number that is prime is a leaf: draw a ring round it. Every number that is not prime splits again. Stop when every branch ends in a prime.

::: example A factor tree for 60 {#ex-tree-60}
Write $60$ as a product of primes.
::: solution
Split $60$ into $6 \times 10$. Neither is prime, so split again: $6 = 2 \times 3$ and $10 = 2 \times 5$. Now every branch ends in a prime:

```
        60
       /  \
      6    10
     / \   / \
   (2)(3)(2)(5)
```

The primes at the ends of the branches are $2, 3, 2, 5$. In order:

$$
60 = 2 \times 2 \times 3 \times 5 = 2^2 \times 3 \times 5.
$$

Check: $2 \times 2 = 4$, $4 \times 3 = 12$, $12 \times 5 = 60$.
:::
:::

::: widget array
rows: 6
cols: 10
max: 12
splitter: false
caption: $60$ dots as $6$ rows of $10$. Each row of $10$ is two $5$s, and the $6$ rows are two groups of $3$ rows: the same $2$, $3$, $2$ and $5$ as in the factor tree. Change it to $5$ rows of $12$ or $10$ rows of $6$: still $60$ dots, and still made of the same primes.
:::

What if we had started with a different pair, say $60 = 4 \times 15$? Then $4 = 2 \times 2$ and $15 = 3 \times 5$, and we get $2, 2, 3, 5$ again. The tree looks different, but the primes at the ends are the same.

::: theorem Every number breaks into primes in one way {#thm-fta}
Every whole number greater than $1$ is either a prime or can be written as a product of primes. However you do it, you always get the same primes, apart from their order.
:::

::: proof
Why can we always break a number into primes? In a factor tree, every number that is not prime splits into two smaller numbers. Numbers cannot keep getting smaller for ever, so the splitting must stop, and it only stops when every branch ends in a prime.

Why are the primes always the same? This is harder to prove, and you will see a proof in later courses. For now you can test it: try different first splits for $60$ ($2 \times 30$, $3 \times 20$, $4 \times 15$, $5 \times 12$, $6 \times 10$). Every tree ends with two $2$s, one $3$ and one $5$.
:::

This result is so important that it is called the **fundamental theorem of arithmetic**. It is also the reason $1$ is not counted as a prime: if it were, we could write $60 = 1 \times 2 \times 2 \times 3 \times 5$ or $1 \times 1 \times 2 \times 2 \times 3 \times 5$, and the primes would no longer be the same every time.

::: example A factor tree for 72 {#ex-tree-72}
Write $72$ as a product of primes.
::: solution
Split $72 = 8 \times 9$. Then $8 = 2 \times 4$, and $4 = 2 \times 2$. And $9 = 3 \times 3$.

```
          72
         /  \
        8    9
       / \   / \
     (2)  4 (3)(3)
         / \
       (2)(2)
```

The primes are $2, 2, 2, 3, 3$:

$$
72 = 2 \times 2 \times 2 \times 3 \times 3 = 2^3 \times 3^2.
$$

Check: $8 \times 9 = 72$.
:::
:::

::: warning Keep going until every branch is prime
A common mistake is to stop too early, for example writing $72 = 2 \times 4 \times 9$. But $4$ and $9$ are not prime: $4 = 2 \times 2$ and $9 = 3 \times 3$. Look at every number at the end of a branch and ask "is this prime?" before you stop. And do not put $1$ in a factor tree: $60 = 1 \times 60$ does not break anything down.
:::

::: quiz
Which of these is $36$ written as a product of primes?
- [ ] $4 \times 9$
- [ ] $2 \times 18$
- [x] $2 \times 2 \times 3 \times 3$
- [ ] $6 \times 6$
::: solution
All four multiply to $36$, but only $2 \times 2 \times 3 \times 3$ uses primes alone. In the others, $4$, $9$, $18$ and $6$ are not prime.
:::
:::

## Dividing by primes {#sec-division}

There is a second way that does not need a tree. Divide by the smallest prime that goes in, and keep going with the answer until you reach $1$.

::: algorithm Repeated division {#alg-division}
1. Try to divide the number by $2$. If it divides exactly, write $2$ down and carry on with the answer.
2. When $2$ no longer divides, try $3$, then $5$, then $7$, and so on through the primes.
3. Stop when you reach $1$. The primes you wrote down are the prime factors.
:::

::: example Repeated division for 90 {#ex-div-90}
Write $90$ as a product of primes.
::: solution
| divide by | answer |
|---|---|
| $2$ | $90 \div 2 = 45$ |
| $3$ | $45 \div 3 = 15$ ($2$ does not divide $45$, which is odd) |
| $3$ | $15 \div 3 = 5$ |
| $5$ | $5 \div 5 = 1$ |

The primes used are $2, 3, 3, 5$:

$$
90 = 2 \times 3 \times 3 \times 5 = 2 \times 3^2 \times 5.
$$
:::
:::

The divisibility tests from [[factors-and-primes/divisibility]] tell you quickly which prime to try next.

::: example Repeated division for 84 {#ex-div-84}
Write $84$ as a product of primes. What is its largest prime factor?
::: solution
$84$ is even: $84 \div 2 = 42$. Even again: $42 \div 2 = 21$. $21$ is odd; its digit sum is $3$, so try $3$: $21 \div 3 = 7$. $7$ is prime: $7 \div 7 = 1$.

$$
84 = 2 \times 2 \times 3 \times 7 = 2^2 \times 3 \times 7.
$$

The largest prime factor is $7$.
:::
:::

## What prime factors tell us {#sec-uses}

Once you know a number's prime factors, you know which numbers divide it: a factor can only be built from the same primes, using each one no more often than it appears.

::: example Reading factors from primes {#ex-read}
$60 = 2 \times 2 \times 3 \times 5$. Is $60$ divisible by (a) $4$; (b) $9$; (c) $7$; (d) $15$?
::: solution
(a) $4 = 2 \times 2$, and $60$ has two $2$s. Yes: $60 = 4 \times 15$.

(b) $9 = 3 \times 3$, but $60$ has only one $3$. No.

(c) $7$ is a prime that is not in the list. No.

(d) $15 = 3 \times 5$, and $60$ has a $3$ and a $5$. Yes: $60 = 15 \times 4$.
:::
:::

Prime factors also show the common factors of two numbers. $12 = 2 \times 2 \times 3$ and $18 = 2 \times 3 \times 3$ share one $2$ and one $3$, so their highest common factor is $2 \times 3 = 6$.

::: widget venn
sets: 2
labels: 12; 18
expr: 12 & 18
caption: Put the prime factors of $12$ ($2, 2, 3$) in the left circle and those of $18$ ($2, 3, 3$) in the right. The shared $2$ and $3$ go in the shaded overlap; the extra $2$ sits only in the left circle and the extra $3$ only in the right. Multiply the overlap: $2 \times 3 = 6$, the HCF.
:::

::: application Secret codes
Breaking a number into primes is quick for $60$ or $84$. But for a number with hundreds of digits, even the fastest computers would need far too long. Codes that protect messages and bank cards on the internet are built on this: anyone may know the big number, but only the owner knows its two secret prime factors.
:::

::: history Gauss and the one way to factorise
People have broken numbers into primes since ancient Greece, and Euclid's *Elements* already contains the key idea. In 1801 the German mathematician Carl Friedrich Gauss, then only 24 years old, published a book on numbers, *Disquisitiones Arithmeticae*, which gave a careful proof that every whole number breaks into primes in only one way. This is the fundamental theorem of arithmetic.
:::

::: note For parents and teachers
Let children choose their own first split in a factor tree, then compare trees: seeing different trees end in the same primes makes the fundamental theorem believable. Encourage a ring round each prime so that it is clear which branches are finished. Typical mistakes are stopping at 4, 9 or 15, using 1 as a branch, and losing a prime when collecting the answer; always multiply back to check.
:::

## Where this leads {#sec-leads}

In [[integers-and-powers/hcf-and-lcm]] you will use prime factors and Venn diagrams to find the HCF and LCM of larger numbers quickly. Prime factors help with simplifying fractions in [[fractions/equivalent-fractions]] and with square roots in [[integers-and-powers/powers-and-roots]].

::: summary
- A prime factor is a factor that is prime.
- Every whole number greater than $1$ can be written as a product of primes, such as $60 = 2^2 \times 3 \times 5$.
- A factor tree splits a number again and again until every branch ends in a prime.
- Repeated division divides by the smallest prime that goes in, until the answer is $1$.
- The primes are the same however you split: the fundamental theorem of arithmetic.
- The prime factors of a number tell you which numbers divide it.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-42 level=1 check="42"}
Work out $2 \times 3 \times 7$. Which number has these prime factors?
::: solution
$2 \times 3 = 6$ and $6 \times 7 = 42$. The number is $42$.
:::
:::

::: exercise {#exr-100 level=1 check="100"}
Work out $2^2 \times 5^2$.
::: solution
$2^2 = 4$ and $5^2 = 25$, so $2^2 \times 5^2 = 4 \times 25 = 100$.
:::
:::

::: exercise {#exr-30 level=1 check="5"}
Write $30$ as a product of primes. What is its largest prime factor?
::: solution
$30 = 2 \times 15 = 2 \times 3 \times 5$. The largest prime factor is $5$.
:::
:::

::: exercise {#exr-48 level=2 check="4"}
Write $48$ as a product of primes. How many $2$s are there?
::: solution
Repeated division: $48 \div 2 = 24$, $24 \div 2 = 12$, $12 \div 2 = 6$, $6 \div 2 = 3$, $3 \div 3 = 1$. So $48 = 2 \times 2 \times 2 \times 2 \times 3 = 2^4 \times 3$. There are $4$ twos.
:::
:::

::: exercise {#exr-126 level=2 check="7"}
Write $126$ as a product of primes. What is its largest prime factor?
::: solution
$126 \div 2 = 63$. $63$ has digit sum $9$: $63 \div 3 = 21$, $21 \div 3 = 7$, and $7$ is prime. So $126 = 2 \times 3 \times 3 \times 7 = 2 \times 3^2 \times 7$. The largest prime factor is $7$.
:::
:::

::: exercise {#exr-210 level=2 check="4"}
How many different prime factors does $210$ have?
::: solution
$210 \div 2 = 105$, $105 \div 3 = 35$, $35 \div 5 = 7$, $7 \div 7 = 1$. So $210 = 2 \times 3 \times 5 \times 7$: it has $4$ different prime factors.
:::
:::

::: exercise {#exr-smallest-three level=3 check="30"}
What is the smallest number that has three different prime factors?
::: hint
Use the three smallest primes.
:::
::: solution
To make the number as small as possible, use the three smallest primes, each once: $2 \times 3 \times 5 = 30$. Any other choice of three different primes uses a bigger prime and gives a bigger product.
:::
:::

::: exercise {#exr-missing-prime level=3 check="60"}
A number's prime factors are $2$, $2$, $3$ and one more prime. The number is between $50$ and $70$. What is the number?
::: hint
$2 \times 2 \times 3 = 12$. Which prime times $12$ lands between $50$ and $70$?
:::
::: solution
$2 \times 2 \times 3 = 12$, so the number is $12 \times$ (a prime). Try the primes: $12 \times 2 = 24$, $12 \times 3 = 36$, $12 \times 5 = 60$, $12 \times 7 = 84$. Only $60$ is between $50$ and $70$.
:::
:::

::: exercise {#exr-euclid level=3 check="211"}
Work out $2 \times 3 \times 5 \times 7 + 1$. Is the answer divisible by $2$, $3$, $5$ or $7$?
::: hint
$2 \times 3 \times 5 \times 7$ is a multiple of each of $2$, $3$, $5$ and $7$. What is the remainder when you add $1$?
:::
::: solution
$2 \times 3 \times 5 \times 7 = 210$, so the answer is $211$.

$210$ is a multiple of $2$, of $3$, of $5$ and of $7$. The next multiple of each is further than $1$ away, so $211$ leaves a remainder of $1$ when divided by any of them. None of $2$, $3$, $5$, $7$ divides $211$. (In fact $211$ is prime.) Euclid used this kind of trick to prove that the primes never run out.
:::
:::

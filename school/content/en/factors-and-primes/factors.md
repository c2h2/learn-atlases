Mrs Patel has $12$ chairs to set out for a class assembly. She wants every row to have the same number of chairs, with none left over. She could make $1$ row of $12$, or $2$ rows of $6$, or $3$ rows of $4$. Could she make $5$ equal rows? How many different ways are there?

The numbers that divide $12$ exactly ($1, 2, 3, 4, 6$ and $12$) are called the **factors** of $12$. In this lesson you will learn how to find all the factors of a number without missing any, and how to find the factors that two numbers share.

## What a factor is {#sec-factor}

::: definition Factor {#def-factor}
A **factor** of a whole number is a whole number that divides into it exactly, with no remainder. For example, $3$ is a factor of $12$ because $12 \div 3 = 4$ with nothing left over. $5$ is not a factor of $12$ because $12 \div 5 = 2$ remainder $2$.
:::

Factors and multiples are two ways of saying the same thing. Because $3 \times 4 = 12$:

- $12$ is a **multiple** of $3$ (and of $4$);
- $3$ and $4$ are **factors** of $12$.

A factor is the smaller number that goes **into** a number; a multiple is the bigger number you get **out** of a times table. Every number has $1$ and itself as factors, because $1 \times 12 = 12$.

::: widget array
rows: 3
cols: 4
max: 12
splitter: false
caption: $12$ chairs in $3$ rows of $4$. Change the rows and columns to make other rectangles of exactly $12$ dots. Every rectangle you find gives two factors of $12$. Can you make a rectangle with $5$ rows?
:::

::: definition Factor pair {#def-pair}
Two numbers that multiply to make a number are a **factor pair** of that number. The factor pairs of $12$ are

$$
1 \times 12,\qquad 2 \times 6,\qquad 3 \times 4.
$$
:::

::: quiz
Which of these is **not** a factor of $20$?
- [ ] $4$
- [ ] $5$
- [x] $6$
- [ ] $10$
::: solution
$20 = 4 \times 5 = 2 \times 10$, so $4$, $5$ and $10$ are factors. But $20 \div 6 = 3$ remainder $2$, so $6$ is not a factor of $20$.
:::
:::

## Finding all the factors {#sec-all}

To find every factor, we look for factor pairs in order, starting with $1$. Two facts make this quick.

::: theorem Factors come in pairs {#thm-pairs}
If $a$ is a factor of a number $n$, then $n \div a$ is a factor of $n$ too. Together they make a factor pair.
:::

::: proof
If $a$ divides $n$ exactly, say $n \div a = b$, then the dots of $n$ make a rectangle with $a$ rows of $b$. Turn the rectangle round and it has $b$ rows of $a$. So $b$ is a factor as well, and $a \times b = n$.
:::

::: theorem When to stop {#thm-stop}
When you test $1, 2, 3, \dots$ in order, you can stop as soon as the two numbers in a pair meet or cross over. After that, every pair is one you have already found, the other way round.
:::

::: proof
In each pair one number is small and one is big. As the small number goes up, its partner comes down. For $24$ the pairs are $1 \times 24$, $2 \times 12$, $3 \times 8$, $4 \times 6$. The next factor is $6$, but its partner is $4$, which we already have: the pair $6 \times 4$ is the pair $4 \times 6$ turned round. So once the small number reaches its partner, the list is complete.
:::

::: example All the factors of 24 {#ex-24}
Find all the factors of $24$.
::: solution
Test $1, 2, 3, \dots$ in order and write each pair:

| test | does it divide $24$? | pair |
|---|---|---|
| $1$ | yes | $1 \times 24$ |
| $2$ | yes | $2 \times 12$ |
| $3$ | yes | $3 \times 8$ |
| $4$ | yes | $4 \times 6$ |
| $5$ | no ($24 \div 5 = 4$ r $4$) | |
| $6$ | yes, but its partner is $4$ | stop |

Read the small numbers down and the big numbers back up:

$$
1,\ 2,\ 3,\ 4,\ 6,\ 8,\ 12,\ 24.
$$

$24$ has $8$ factors.
:::
:::

::: example All the factors of 36 {#ex-36}
Find all the factors of $36$. How many are there?
::: solution
Pairs: $1 \times 36$, $2 \times 18$, $3 \times 12$, $4 \times 9$. Then $5$ is not a factor ($36 \div 5 = 7$ r $1$). Then $6 \times 6$: the two numbers meet, so we stop.

The factors are $1, 2, 3, 4, 6, 9, 12, 18, 36$. There are $9$ of them. The number of factors is odd because $6$ is paired with itself, and we write it only once.
:::
:::

Numbers like $36$, where a factor pairs with itself, are the **square numbers**. You will meet them in [[factors-and-primes/square-and-cube-numbers]].

::: example All the factors of 30 {#ex-30}
Find all the factors of $30$.
::: solution
Pairs: $1 \times 30$, $2 \times 15$, $3 \times 10$, $5 \times 6$. ($4$ is not a factor: $30 \div 4 = 7$ r $2$.) The next number to test is $6$, which is already in the pair $5 \times 6$, so we stop.

The factors of $30$ are $1, 2, 3, 5, 6, 10, 15, 30$.
:::
:::

::: warning Do not forget 1 and the number itself
When listing factors, it is easy to leave out $1$ and the number itself, because they feel too obvious. But $1 \times 30 = 30$ is a factor pair like any other. Starting your list with $1$ makes sure you never miss them. Also be careful not to list multiples by mistake: $60$ is a multiple of $30$, not a factor.
:::

## Common factors {#sec-common}

Some numbers are factors of two numbers at once.

::: definition Common factor {#def-common-factor}
A **common factor** of two numbers is a number that is a factor of both. The largest one is the **highest common factor**, or **HCF**.
:::

::: example The HCF of 18 and 24 {#ex-hcf}
Find the common factors and the highest common factor of $18$ and $24$.
::: solution
Factors of $18$: $1, 2, 3, 6, 9, 18$.

Factors of $24$: $1, 2, 3, 4, 6, 8, 12, 24$.

The numbers in both lists are $1, 2, 3, 6$. These are the common factors, and the highest is $6$. So the HCF of $18$ and $24$ is $6$.
:::
:::

A Venn diagram is a tidy way to show this. Put each factor in the circle for the number it divides. Factors of both go in the overlap.

::: widget venn
sets: 2
labels: 18; 24
expr: 18 & 24
caption: The left circle is for factors of $18$, the right circle for factors of $24$. In the shaded overlap go $1, 2, 3, 6$, the common factors. Only in the left circle: $9$ and $18$. Only in the right circle: $4, 8, 12, 24$.
:::

The HCF answers "largest equal piece" questions.

::: example Cutting ribbons {#ex-ribbons}
Sam has a red ribbon $18$ cm long and a blue ribbon $24$ cm long. He wants to cut both into pieces that are all the same length, a whole number of centimetres, with nothing left over. What is the longest the pieces can be?
::: solution
The piece length must divide $18$ exactly and divide $24$ exactly, so it is a common factor of $18$ and $24$. The longest piece is the highest common factor, $6$ cm.

Check: the red ribbon makes $18 \div 6 = 3$ pieces and the blue ribbon makes $24 \div 6 = 4$ pieces, with nothing left over.
:::
:::

::: widget euclid
a: 24
b: 18
mode: gcd
caption: A $24$ by $18$ rectangle filled with the biggest squares that fit, again and again. The smallest square is $6$ by $6$, and $6$ by $6$ squares could tile the whole rectangle: $6$ is the HCF. Try $30$ and $12$.
:::

::: quiz
What is the highest common factor of $12$ and $20$?
- [ ] $2$
- [x] $4$
- [ ] $12$
- [ ] $60$
::: solution
Factors of $12$: $1, 2, 3, 4, 6, 12$. Factors of $20$: $1, 2, 4, 5, 10, 20$. Common factors: $1, 2, 4$. The highest is $4$. ($60$ is the lowest common multiple, not a factor.)
:::
:::

::: history Euclid's measuring numbers
About 2300 years ago, the Greek mathematician Euclid wrote the *Elements*, a set of thirteen books that was studied for more than 2000 years. In Book VII, Euclid says that one number **measures** another when it goes into it exactly, which is our word "factor". He also gave a step-by-step method for finding the greatest number that measures two numbers: the highest common factor. His method is the one drawn by the rectangle of squares above.
:::

::: note For parents and teachers
Making rectangles from counters or squared paper is the best way in: each rectangle is a factor pair. Encourage a systematic list (1, 2, 3, … in order, stopping when the pairs meet) rather than guessing. Expect children to miss 1 and the number itself, to mix up factors and multiples, and to stop too early on numbers like 36 or 48. A quick check: the factors of a number are never bigger than the number, but multiples are never smaller.
:::

## Where this leads {#sec-leads}

Some numbers have only two factors, $1$ and themselves: these are the prime numbers in [[factors-and-primes/prime-numbers]]. Quick tests for spotting factors come in [[factors-and-primes/divisibility]]. The HCF is how you simplify fractions in [[fractions/equivalent-fractions]], and in [[integers-and-powers/hcf-and-lcm]] you will find it quickly from prime factors.

::: summary
- A factor of a number divides into it exactly, with no remainder.
- If $3 \times 4 = 12$, then $3$ and $4$ are factors of $12$, and $12$ is a multiple of $3$ and of $4$.
- Factors come in pairs; each pair is a rectangle of dots.
- To list all factors, test $1, 2, 3, \dots$ in order and stop when the pairs meet.
- Every number has $1$ and itself as factors.
- Common factors divide both numbers; the largest is the HCF.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-partner level=1 check="7"}
$4$ is a factor of $28$. Which number makes a factor pair with $4$?
::: solution
$28 \div 4 = 7$, so the pair is $4 \times 7 = 28$. The answer is $7$.
:::
:::

::: exercise {#exr-12 level=1 check="6"}
How many factors does $12$ have?
::: solution
Pairs: $1 \times 12$, $2 \times 6$, $3 \times 4$. The factors are $1, 2, 3, 4, 6, 12$: there are $6$.
:::
:::

::: exercise {#exr-45 level=1 check="15"}
What is the largest factor of $45$ that is smaller than $45$?
::: solution
The smallest factor after $1$ is $3$, and its partner is $45 \div 3 = 15$. Since $2$ is not a factor of $45$ (it is odd), no partner can be bigger than $15$ except $45$ itself. The answer is $15$.
:::
:::

::: exercise {#exr-48 level=2 check="10"}
Find all the factors of $48$. How many are there?
::: solution
Pairs: $1 \times 48$, $2 \times 24$, $3 \times 16$, $4 \times 12$, $6 \times 8$. ($5$ and $7$ are not factors.) Next comes $8$, which is already in a pair, so we stop.

The factors are $1, 2, 3, 4, 6, 8, 12, 16, 24, 48$: there are $10$.
:::
:::

::: exercise {#exr-hcf-12-18 level=2 check="6"}
Find the highest common factor of $12$ and $18$.
::: solution
Factors of $12$: $1, 2, 3, 4, 6, 12$. Factors of $18$: $1, 2, 3, 6, 9, 18$. Common factors: $1, 2, 3, 6$. The HCF is $6$.
:::
:::

::: exercise {#exr-hcf-16-40 level=2 check="8"}
Find the highest common factor of $16$ and $40$.
::: solution
Factors of $16$: $1, 2, 4, 8, 16$. Of these, $1, 2, 4, 8$ divide $40$ ($40 = 8 \times 5$), but $16$ does not ($40 \div 16 = 2$ r $8$). The HCF is $8$.
:::
:::

::: exercise {#exr-teams level=3 check="4"}
A class of $36$ children splits into equal teams with nobody left out. Each team must have at least $3$ and at most $10$ children. How many different team sizes are possible?
::: hint
The team size must be a factor of $36$.
:::
::: solution
The factors of $36$ are $1, 2, 3, 4, 6, 9, 12, 18, 36$. Those from $3$ to $10$ are $3, 4, 6, 9$. So $4$ team sizes are possible: $12$ teams of $3$, $9$ teams of $4$, $6$ teams of $6$ or $4$ teams of $9$.
:::
:::

::: exercise {#exr-six-factors level=3 check="12"}
What is the smallest number that has exactly $6$ factors?
::: hint
Count the factors of $1, 2, 3, \dots$ in turn.
:::
::: solution
Counting factors: $1$ has $1$; $2, 3, 5, 7, 11$ have $2$; $4$ and $9$ have $3$; $6, 8, 10$ have $4$. None of the numbers below $12$ has $6$ factors. $12$ has $1, 2, 3, 4, 6, 12$: exactly $6$. The answer is $12$.
:::
:::

::: exercise {#exr-perfect level=3 check="28"}
Add up all the factors of $28$ except $28$ itself. What do you notice?
::: solution
The factors of $28$ are $1, 2, 4, 7, 14, 28$. Leaving out $28$: $1 + 2 + 4 + 7 + 14 = 28$. The sum is the number itself! Such numbers are called **perfect numbers**. The smallest perfect number is $6 = 1 + 2 + 3$; the next after $28$ is $496$.
:::
:::

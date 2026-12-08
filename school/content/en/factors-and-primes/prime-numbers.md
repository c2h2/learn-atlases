Try to arrange $12$ counters in a rectangle: you can make $2$ rows of $6$, $3$ rows of $4$, or $1$ long row of $12$. Now try $7$ counters. Two rows? One is left over. Three rows? Not even. However hard you try, the only rectangle is one long row.

Numbers like $7$, which can only make one long row, are called **prime numbers**. They are the building blocks of all the other whole numbers, and mathematicians have been fascinated by them for thousands of years.

## Prime and composite numbers {#sec-prime}

::: widget array
rows: 1
cols: 7
max: 12
splitter: false
caption: $7$ counters in one row. Change the rows: can you make any other rectangle with exactly $7$ dots? Now try $6$, $9$, $11$ and $12$ dots. Which numbers only make one row?
:::

::: definition Prime number {#def-prime}
A **prime number** (or **prime**) is a whole number greater than $1$ that has exactly two factors: $1$ and itself.

The first primes are $2, 3, 5, 7, 11, 13, 17, 19, \dots$
:::

::: definition Composite number {#def-composite}
A **composite number** is a whole number greater than $1$ that has more than two factors. It can be written as a product of two smaller whole numbers, such as $12 = 3 \times 4$, so its dots make a rectangle with more than one row.
:::

::: remark What about 1?
The number $1$ has only one factor, itself. So it is **neither prime nor composite**. Mathematicians agreed to leave $1$ out of the primes; in [[factors-and-primes/prime-factors]] you will see why this makes life simpler.
:::

::: example Prime or composite? {#ex-sort}
Sort the numbers $15$, $17$, $21$, $23$ and $1$ into prime, composite and neither.
::: solution
- $15 = 3 \times 5$: composite.
- $17$: try $2, 3, 4$; none divides $17$, and $5 \times 5 = 25$ is bigger than $17$, so there is nothing more to try. Its only factors are $1$ and $17$: prime.
- $21 = 3 \times 7$: composite.
- $23$: not divisible by $2$, $3$ or $4$, and $5 \times 5 = 25$ is bigger than $23$, so there is nothing more to try: prime.
- $1$: neither.
:::
:::

::: quiz
Which of these numbers is prime?
- [ ] $27$
- [x] $29$
- [ ] $33$
- [ ] $39$
::: solution
$27 = 3 \times 9$, $33 = 3 \times 11$ and $39 = 3 \times 13$ are all composite (their digit sums are divisible by $3$). $29$ is not divisible by $2$, $3$ or $5$, and $6 \times 6 = 36$ is bigger than $29$, so $29$ is prime.
:::
:::

## Two is special {#sec-two}

::: theorem The only even prime {#thm-even}
$2$ is the only even prime number.
:::

::: proof
Every even number can be split into $2$ equal rows. For $2$ itself that is $2$ rows of $1$, which is just the factor pair $1 \times 2$, so $2$ has only the factors $1$ and $2$: it is prime. But any even number bigger than $2$, such as $10 = 2 \times 5$, has $2$ as a factor as well as $1$ and itself, so it has at least three factors: it is composite.
:::

So after $2$, every prime is odd. But be careful: that does not mean every odd number is prime.

::: warning Odd does not mean prime
$9 = 3 \times 3$, $15 = 3 \times 5$, $21 = 3 \times 7$, $25 = 5 \times 5$ and $49 = 7 \times 7$ are all odd, but none of them is prime. Also remember that $1$ is not prime, and that $2$ is prime even though it is even.
:::

## Testing a number up to 100 {#sec-test}

To check whether a number is prime, we try to divide it by smaller numbers. Do we have to try every number below it? No. For numbers up to $100$, four tries are enough.

::: theorem Testing for primes up to 100 {#thm-test}
A whole number from $2$ to $100$ is prime unless it is divisible by $2$, $3$, $5$ or $7$ (and is not one of those four primes itself).
:::

::: proof
Suppose a number up to $100$ is composite. Look at its **smallest** factor bigger than $1$.

That smallest factor must be prime: if it split into smaller factors, those would be even smaller factors of our number.

Its partner in the factor pair is at least as big as it. So the smallest factor times itself is no more than the number, which is at most $100$. Since $11 \times 11 = 121$ is more than $100$, the smallest factor is at most $10$. The primes up to $10$ are $2$, $3$, $5$ and $7$. So every composite number up to $100$ is divisible by one of them.
:::

The divisibility tests from [[factors-and-primes/divisibility]] make the first three tries quick. For $7$, you have to divide.

::: example Is 91 prime? Is 97? {#ex-91}
Decide whether (a) $91$ and (b) $97$ are prime.
::: solution
(a) $91$ is odd (not divisible by $2$). Its digit sum is $10$ (not divisible by $3$). It does not end in $0$ or $5$ (not divisible by $5$). Try $7$: $7 \times 13 = 91$. So $91$ is composite.

(b) $97$ is odd, its digit sum is $16$ (not divisible by $3$), and it does not end in $0$ or $5$. Try $7$: $7 \times 13 = 91$ and $7 \times 14 = 98$, so $97 \div 7$ leaves a remainder of $6$. None of $2, 3, 5, 7$ divides $97$, so $97$ is prime.
:::
:::

::: example Is 51 prime? {#ex-51}
Is $51$ a prime number?
::: solution
$51$ looks as if it might be prime, but its digit sum is $5 + 1 = 6$, which is divisible by $3$. So $51$ is divisible by $3$: $51 = 3 \times 17$. It is composite.
:::
:::

## The sieve of Eratosthenes {#sec-sieve}

There is a clever way to find **all** the primes up to $100$ at once, without testing each number.

::: algorithm The sieve of Eratosthenes {#alg-sieve}
Write the numbers from $1$ to $100$ in a grid.

1. Cross out $1$ (it is not prime).
2. Circle $2$, the first prime. Cross out all the other multiples of $2$: $4, 6, 8, \dots$
3. Circle the next number not crossed out, $3$. Cross out all the other multiples of $3$: $6, 9, 12, \dots$
4. Circle $5$ and cross out its other multiples; then circle $7$ and cross out its other multiples.
5. Every number not crossed out is prime. Circle them all.
:::

By [[#thm-test]], after crossing out the multiples of $2$, $3$, $5$ and $7$ we can stop: every composite number up to $100$ has already gone.

::: widget sieve
mode: sieve
n: 100
caption: Watch the sieve at work. Each new prime crosses out its multiples. Which numbers are crossed out more than once? Notice that after $7$, no new numbers are crossed out.
:::

The numbers left are the $25$ primes up to $100$:

$$
\begin{aligned}
&2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\\
&43,\ 47,\ 53,\ 59,\ 61,\ 67,\ 71,\ 73,\ 79,\ 83,\ 89,\ 97.
\end{aligned}
$$

::: example Primes between 20 and 40 {#ex-20-40}
List the primes between $20$ and $40$.
::: solution
Leave out the even numbers and the numbers ending in $5$. That leaves $21, 23, 27, 29, 31, 33, 37, 39$. Of these, $21$, $27$, $33$ and $39$ are multiples of $3$ (digit sums $3, 9, 6, 12$). None of the others is a multiple of $7$ ($7 \times 3 = 21$, $7 \times 5 = 35$). The primes are $23, 29, 31, 37$.
:::
:::

As the numbers get bigger, the primes become rarer.

::: widget chart
data: 1–20=8; 21–40=4; 41–60=5; 61–80=5; 81–100=3
type: bar
xlabel: Numbers
ylabel: Primes
caption: How many primes there are in each block of $20$ numbers. There are $8$ in the first block but only $3$ in the last. Add up the bars: you should get $25$.
:::

::: quiz
How many prime numbers are there from $1$ to $10$?
- [ ] $3$
- [x] $4$
- [ ] $5$
- [ ] $6$
::: solution
The primes are $2, 3, 5, 7$: four of them. $1$ is not prime, and $9 = 3 \times 3$ is composite.
:::
:::

::: history Eratosthenes and Euclid
Eratosthenes lived in Alexandria in Egypt about $2200$ years ago. He was in charge of its famous library, and he is also remembered for measuring the size of the Earth. The sieve is named after him. A little earlier, Euclid proved in his *Elements* that the primes never run out: however far you go, there is always another prime. Today computers have found primes with millions of digits.
:::

::: application Primes and secret codes
When you buy something online, your card details are scrambled using very large prime numbers. Multiplying two huge primes together is quick for a computer, but undoing it, finding the two primes from their product, would take even the fastest computers far too long. That is what keeps the code safe.
:::

::: note For parents and teachers
Doing the sieve by hand on a printed 100 square, with a different colour for each prime, is well worth the time. Making rectangles of counters shows why a prime has only one arrangement. Expect children to call 1 prime, to think 2 is not prime because it is even, and to assume odd numbers such as 51, 57, 87 and 91 are prime. Learning the primes up to 20 by heart, then to 50, is a good aim.
:::

## Where this leads {#sec-leads}

Every composite number can be broken down into primes, as you will see in [[factors-and-primes/prime-factors]]. Prime factors give quick ways to find the HCF and LCM in [[integers-and-powers/hcf-and-lcm]], and older students explore primes further in [[olympiad-number-theory-1/primes-and-divisors]].

::: summary
- A prime has exactly two factors, $1$ and itself: $2, 3, 5, 7, 11, \dots$
- A composite number has more than two factors; $1$ is neither prime nor composite.
- $2$ is the only even prime. Not every odd number is prime.
- To test a number up to $100$, check whether $2$, $3$, $5$ or $7$ divides it.
- The sieve of Eratosthenes finds all primes up to $100$ by crossing out multiples.
- There are $25$ primes up to $100$, and the primes never run out.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-to-20 level=1 check="8"}
How many prime numbers are there from $1$ to $20$?
::: solution
They are $2, 3, 5, 7, 11, 13, 17, 19$: there are $8$.
:::
:::

::: exercise {#exr-after-50 level=1 check="53"}
What is the smallest prime number bigger than $50$?
::: solution
$51 = 3 \times 17$ and $52$ is even. $53$ is odd, has digit sum $8$, does not end in $5$, and $53 \div 7 = 7$ remainder $4$. So $53$ is prime.
:::
:::

::: exercise {#exr-sum-10 level=1 check="17"}
Add up all the prime numbers less than $10$.
::: solution
The primes less than $10$ are $2, 3, 5, 7$. Their sum is $2 + 3 + 5 + 7 = 17$.
:::
:::

::: exercise {#exr-87 level=2 check="3"}
$87$ is not prime. What is its smallest factor other than $1$?
::: solution
$87$ is odd, so $2$ is not a factor. Its digit sum is $8 + 7 = 15$, divisible by $3$, so $3$ is a factor: $87 = 3 \times 29$. The answer is $3$.
:::
:::

::: exercise {#exr-60-80 level=2 check="5"}
How many primes are there between $60$ and $80$?
::: solution
The odd numbers not ending in $5$ are $61, 63, 67, 69, 71, 73, 77, 79$. Remove the multiples of $3$ ($63$, $69$) and of $7$ ($77 = 7 \times 11$). The primes are $61, 67, 71, 73, 79$: there are $5$.
:::
:::

::: exercise {#exr-below-100 level=2 check="97"}
What is the largest prime number less than $100$?
::: solution
$99 = 9 \times 11$ and $98$ is even. $97$ is not divisible by $2$, $3$, $5$ or $7$ ([[#ex-91]]), so the answer is $97$.
:::
:::

::: exercise {#exr-two-primes level=3 check="46"}
Two prime numbers add up to $25$. What do you get when you multiply them?
::: hint
The total is odd. What happens when you add two odd numbers?
:::
::: solution
Two odd numbers add up to an even number. Since $25$ is odd, one of the primes must be even, and the only even prime is $2$. The other is $25 - 2 = 23$, which is prime. Their product is $2 \times 23 = 46$.
:::
:::

::: exercise {#exr-reverse level=3 check="73"}
I am a two-digit prime. My digits add up to $10$, my tens digit is bigger than my ones digit, and if you swap my digits you get another prime. What number am I?
::: hint
List the two-digit numbers whose digits add up to $10$.
:::
::: solution
The two-digit numbers with digit sum $10$ are $19, 28, 37, 46, 55, 64, 73, 82, 91$. The even ones and $55$ are not prime, and $91 = 7 \times 13$ is not prime. That leaves $19$, $37$ and $73$. Swapping $19$ gives $91$, not prime. Swapping $37$ gives $73$ and swapping $73$ gives $37$, both prime. The one with the bigger tens digit is $73$.
:::
:::

::: exercise {#exr-twins level=3 check="6"}
Two primes that differ by $2$, such as $11$ and $13$, are called **twin primes**. How many pairs of twin primes are there with both numbers at most $50$?
::: solution
Using the list of primes: $(3, 5)$, $(5, 7)$, $(11, 13)$, $(17, 19)$, $(29, 31)$, $(41, 43)$. There are $6$ pairs. (Check the gaps: $23$ and $37$ and $47$ have no prime $2$ away.)
:::
:::

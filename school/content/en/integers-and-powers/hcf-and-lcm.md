Two buses leave the bus station together at 9:00. The number 12 bus leaves every $12$ minutes and the number 18 bus every $18$ minutes. When will they next leave at the same time? A rectangular floor measuring $84$ cm by $120$ cm is to be covered with identical square tiles, without cutting any. What is the largest tile that will do?

The first question is about **common multiples** — times that are in both bus timetables. The second is about **common factors** — tile sizes that divide both lengths. In this lesson we find the *lowest* common multiple and the *highest* common factor quickly and reliably, by breaking numbers into their prime building blocks.

## Prime factorisation {#sec-prime-factorisation}

Recall that a **prime** is a whole number greater than $1$ whose only factors are $1$ and itself: $2, 3, 5, 7, 11, 13, \dots$ (see [[factors-and-primes/prime-numbers]]). Every other whole number greater than $1$ is **composite** and can be split into smaller factors.

::: definition Prime factorisation {#def-prime-factorisation}
Writing a whole number as a product of primes is called its **prime factorisation**. In **index form**, repeated primes are written as powers, with the primes in increasing order. For example

$$
360 = 2 \times 2 \times 2 \times 3 \times 3 \times 5 = 2^3 \times 3^2 \times 5.
$$
:::

A factor tree finds the factorisation: split the number into any two factors, then keep splitting every composite factor until only primes are left (see [[factors-and-primes/prime-factors]]). Another way is repeated division: divide by the smallest prime that goes in, and repeat with the quotient.

::: example Two ways to factorise {#ex-factorise}
Write (a) $360$ and (b) $1050$ as products of primes in index form.
::: solution
(a) By repeated division, always using the smallest prime that divides:

$$
360 \div 2 = 180,\quad 180 \div 2 = 90,\quad 90 \div 2 = 45,\quad 45 \div 3 = 15,\quad 15 \div 3 = 5,\quad 5 \div 5 = 1.
$$

The primes used are $2, 2, 2, 3, 3, 5$, so $360 = 2^3 \times 3^2 \times 5$.

(b) With a factor tree: $1050 = 10 \times 105$. Then $10 = 2 \times 5$ and $105 = 5 \times 21 = 5 \times 3 \times 7$. Collecting the primes in order,

$$
1050 = 2 \times 3 \times 5^2 \times 7.
$$

Check: $2 \times 3 = 6$, $6 \times 25 = 150$, $150 \times 7 = 1050$.
:::
:::

Did the factor tree in (b) depend on the first split? If we had started with $1050 = 2 \times 525$ or $1050 = 30 \times 35$, would we have reached different primes? No — and this is one of the most important facts about whole numbers.

::: theorem Every number has one prime factorisation {#thm-fta}
Every whole number greater than $1$ can be written as a product of primes, and this can be done in only one way, apart from the order of the factors.
:::

::: proof
*Existence.* Take a whole number $n > 1$. If $n$ is prime, it is already a product of (one) prime. If not, split it as $n = a \times b$ with $a$ and $b$ both smaller than $n$ and greater than $1$. Now do the same with $a$ and with $b$. Each split produces smaller numbers, and whole numbers cannot get smaller for ever, so the splitting must stop — and it only stops when every factor is prime.

*Uniqueness.* This part is harder. It rests on a property of primes: if a prime divides a product $a \times b$, it must divide $a$ or $b$. Using it, a prime in one factorisation must appear in any other factorisation of the same number; cancel it from both and repeat. A full proof belongs to later courses; here we take uniqueness as a known fact.
:::

This result is called the **fundamental theorem of arithmetic**. It means that a number's prime factorisation is like its fingerprint: it tells you everything about which numbers divide it.

::: remark Factors from the fingerprint
Because the factorisation is unique, the factors of $n$ are exactly the numbers built from the *same* primes with powers no bigger than in $n$. For $72 = 2^3 \times 3^2$, the factors are $2^i \times 3^j$ with $i = 0, 1, 2, 3$ and $j = 0, 1, 2$ — that is $4 \times 3 = 12$ factors. A factor of $72$ can never contain a $5$, or four $2$s.
:::

## Highest common factor {#sec-hcf}

::: definition HCF and LCM {#def-hcf-lcm}
The **highest common factor** (HCF) of two or more whole numbers is the largest number that is a factor of all of them.

The **lowest common multiple** (LCM) of two or more whole numbers is the smallest positive number that is a multiple of all of them.
:::

For small numbers you can list. Factors of $12$: $1, 2, 3, 4, 6, 12$. Factors of $18$: $1, 2, 3, 6, 9, 18$. The common factors are $1, 2, 3, 6$, so $\text{HCF}(12, 18) = 6$. For larger numbers, listing is slow and error-prone; prime factorisations are much better.

::: theorem HCF and LCM from prime factorisations {#thm-hcf-lcm}
Write the numbers as products of primes in index form.

- The **HCF** is the product of the primes that appear in *every* number, each raised to the **lowest** power with which it appears.
- The **LCM** is the product of all primes that appear in *any* of the numbers, each raised to the **highest** power with which it appears.
:::

::: proof
Look at one prime, say $2$, and suppose $2^3$ is the power of $2$ in $a$ and $2^5$ the power in $b$.

A common factor of $a$ and $b$ is built from their primes (by the remark above), and it can contain at most three $2$s, or it would not divide $a$. The largest common factor uses as many of each prime as it is allowed: the *smaller* of the two powers, here $2^3$. A prime missing from one number has power $2^0 = 1$ there, so it does not appear in the HCF.

A common multiple must contain at least three $2$s to be a multiple of $a$, and at least five to be a multiple of $b$, so at least five. The smallest common multiple uses exactly the *larger* power, $2^5$, and no primes other than those needed.

The same argument works for each prime separately, which gives the rule.
:::

::: example HCF and LCM of 60 and 72 {#ex-60-72}
Find the HCF and LCM of $60$ and $72$.
::: solution
Factorise: $60 = 2^2 \times 3 \times 5$ and $72 = 2^3 \times 3^2$.

Line up the primes:

| | $2$ | $3$ | $5$ |
|---|---|---|---|
| $60$ | $2^2$ | $3^1$ | $5^1$ |
| $72$ | $2^3$ | $3^2$ | $5^0$ |
| lowest | $2^2$ | $3^1$ | $5^0$ |
| highest | $2^3$ | $3^2$ | $5^1$ |

$$
\text{HCF} = 2^2 \times 3 = 12, \qquad \text{LCM} = 2^3 \times 3^2 \times 5 = 8 \times 9 \times 5 = 360.
$$

Check: $60 \div 12 = 5$ and $72 \div 12 = 6$, and $5$ and $6$ have no common factor except $1$, so $12$ really is the highest. Also $360 \div 60 = 6$ and $360 \div 72 = 5$.
:::
:::

::: quiz
What is the HCF of $2^3 \times 3 \times 5^2$ and $2 \times 3^2 \times 5$?
- [ ] $2^3 \times 3^2 \times 5^2$
- [x] $2 \times 3 \times 5 = 30$
- [ ] $2 \times 3 = 6$
- [ ] $1$, because the powers are different
::: solution
All three primes $2, 3, 5$ appear in both numbers. Take the lowest power of each: $2^1$, $3^1$, $5^1$. So the HCF is $30$. The first option, with the highest powers, is the LCM.
:::
:::

## Venn diagrams of prime factors {#sec-venn}

A Venn diagram shows the same working as a picture. Draw two overlapping circles, one for each number. Put the prime factors that the numbers share in the overlap, and the rest in the outer parts of the circles.

For $60 = 2 \times 2 \times 3 \times 5$ and $72 = 2 \times 2 \times 2 \times 3 \times 3$: both lists contain $2, 2, 3$, so those go in the overlap. Left over in $60$ is $5$; left over in $72$ are $2$ and $3$.

$$
\underbrace{5}_{\text{only } 60} \qquad \underbrace{2,\ 2,\ 3}_{\text{both}} \qquad \underbrace{2,\ 3}_{\text{only } 72}
$$

- The **HCF** is the product of the primes in the **overlap**: $2 \times 2 \times 3 = 12$.
- The **LCM** is the product of **all** the primes in the diagram: $5 \times 2 \times 2 \times 3 \times 2 \times 3 = 360$.
- The product of the primes in the circle for $60$ gives back $60$, and similarly for $72$.

::: widget venn
sets: 2
labels: 60; 72
expr: 60 & 72
caption: The left circle holds the prime factors of $60$, the right circle those of $72$; the shared factors $2, 2, 3$ sit in the overlap and $5$ (left) and $2, 3$ (right) outside it. The shaded overlap multiplies to the HCF, $12$. Type `60 | 72` to shade everything — those primes multiply to the LCM, $360$.
:::

The diagram also explains a neat fact. Multiplying $60 \times 72$ uses every prime in the left circle and every prime in the right circle, so the overlap is counted twice. Multiplying $\text{HCF} \times \text{LCM}$ uses the overlap once (in the HCF) and everything once (in the LCM) — again, the overlap twice and the rest once.

::: theorem HCF times LCM {#thm-product}
For any two whole numbers $a$ and $b$,

$$
\text{HCF}(a, b) \times \text{LCM}(a, b) = a \times b.
$$ {#eq-product}
:::

::: proof
Look at one prime $p$, with power $p^m$ in $a$ and $p^n$ in $b$. By [[#thm-hcf-lcm]] its power in the HCF is the smaller of $m$ and $n$, and its power in the LCM is the larger. The smaller plus the larger of two numbers is their sum, so $p$ appears to the power $m + n$ on both sides of [[#eq-product]]. This holds for every prime, so both sides have the same prime factorisation and are equal.
:::

For $60$ and $72$: $12 \times 360 = 4320$ and $60 \times 72 = 4320$. The rule is for **two** numbers only; with three numbers it fails (try $2, 2, 2$).

::: warning HCF or LCM?
The HCF is never bigger than the smallest of the numbers; the LCM is never smaller than the largest. Mixing them up gives absurd answers: "the buses next leave together after $6$ minutes" cannot be right, since the number 18 bus has not even returned by then. Before calculating, ask: am I *splitting* things into equal groups (a factor: HCF), or waiting for things to *line up again* (a multiple: LCM)?
:::

## Using the HCF and LCM {#sec-problems}

Now we can answer the opening questions.

::: example The buses {#ex-buses}
Buses leave every $12$ minutes and every $18$ minutes, both at 9:00. When do they next leave together?
::: solution
The 12-minute bus leaves after $12, 24, 36, 48, \dots$ minutes: multiples of $12$. The other bus leaves after multiples of $18$. They leave together after a common multiple, and the *next* time is the lowest one.

$12 = 2^2 \times 3$ and $18 = 2 \times 3^2$, so $\text{LCM} = 2^2 \times 3^2 = 36$.

They next leave together $36$ minutes later, at 9:36.
:::
:::

::: example The tiles {#ex-tiles}
A floor measures $84$ cm by $120$ cm. What is the largest square tile, with a whole number of centimetres as its side, that covers it exactly? How many tiles are needed?
::: solution
The side of the tile must divide $84$ (to fit along one side) and $120$ (to fit along the other): it is a common factor. The largest tile uses the highest common factor.

$84 = 2^2 \times 3 \times 7$ and $120 = 2^3 \times 3 \times 5$. The common primes are $2$ and $3$, with lowest powers $2^2$ and $3^1$: $\text{HCF} = 4 \times 3 = 12$.

The tiles are $12$ cm squares. Along the sides fit $84 \div 12 = 7$ and $120 \div 12 = 10$ tiles, so $7 \times 10 = 70$ tiles are needed.
:::
:::

::: example Three numbers {#ex-three}
Find the HCF and LCM of $24$, $36$ and $60$.
::: solution
$24 = 2^3 \times 3$, $36 = 2^2 \times 3^2$, $60 = 2^2 \times 3 \times 5$.

HCF: the primes in all three are $2$ and $3$; lowest powers $2^2$ and $3^1$. $\text{HCF} = 12$.

LCM: the primes in any of them are $2, 3, 5$; highest powers $2^3$, $3^2$, $5^1$. $\text{LCM} = 8 \times 9 \times 5 = 360$.
:::
:::

::: example Making a square number {#ex-square}
What is the smallest whole number you can multiply $360$ by to get a square number?
::: solution
A square number has a prime factorisation in which every power is even, because squaring doubles every power: $(2^a \times 3^b)^2 = 2^{2a} \times 3^{2b}$.

$360 = 2^3 \times 3^2 \times 5$. The power of $3$ is already even. The powers of $2$ and $5$ are odd, so we need one more $2$ and one more $5$: multiply by $2 \times 5 = 10$.

Check: $360 \times 10 = 3600 = 60^2$.
:::
:::

::: algorithm Euclid's method {#alg-euclid}
To find the HCF of two numbers without factorising: replace the larger number by the remainder when it is divided by the smaller one, and repeat until the remainder is $0$. The last non-zero remainder is the HCF.
:::

For $120$ and $84$: $120 = 1 \times 84 + 36$, then $84 = 2 \times 36 + 12$, then $36 = 3 \times 12 + 0$. The HCF is $12$, as before. It works because any common factor of two numbers is also a factor of their difference, so the pairs $(120, 84)$, $(84, 36)$ and $(36, 12)$ all have the same common factors. For large numbers this is much faster than factorising.

::: widget euclid
a: 120
b: 84
mode: gcd
caption: Euclid's method for $120$ and $84$, as a table and as squares filling a $120 \times 84$ rectangle. The smallest square, $12 \times 12$, tiles everything: it is the HCF — the tile from [[#ex-tiles]]. Try other pairs, such as $360$ and $1050$.
:::

::: quiz
Packs of cups contain $6$ and packs of plates contain $8$. What is the smallest number of cups you can buy so that there is exactly one cup for each plate?
- [ ] $48$
- [x] $24$
- [ ] $14$
- [ ] $2$
::: solution
The number must be a multiple of $6$ (whole packs of cups) and of $8$ (whole packs of plates). The lowest common multiple of $6 = 2 \times 3$ and $8 = 2^3$ is $2^3 \times 3 = 24$: four packs of cups and three packs of plates. $48$ also works but is not the smallest.
:::
:::

::: application Gears and planets
Two meshing gears with $12$ and $18$ teeth return to their starting position together after $\text{LCM}(12, 18) = 36$ teeth have passed, that is after $3$ turns of the small gear and $2$ of the large one. Engineers sometimes choose tooth numbers with HCF $1$ so that the same pairs of teeth meet as rarely as possible, spreading the wear. The same reasoning predicts when events with different periods repeat together, from traffic lights to the lining up of planets.
:::

::: history Euclid's algorithm
Euclid's *Elements*, written in Greece around $300$ BC, describes the method of [[#alg-euclid]] for finding the "greatest common measure" of two numbers by repeatedly taking the smaller from the larger. It is one of the oldest algorithms still in everyday use — computers use versions of it in the encryption that protects messages. The *Elements* also proves that there are infinitely many primes. The uniqueness of prime factorisation, [[#thm-fta]], was used for centuries, but its first clear, complete proof was given by Carl Friedrich Gauss in his *Disquisitiones Arithmeticae* of $1801$.
:::

## Where this leads {#sec-leads}

The index form of a factorisation is your first meeting with the index laws of [[integers-and-powers/index-laws]]: $2^3 \times 2^2 = 2^5$ simply says "three $2$s and two more $2$s make five $2$s". The LCM is the lowest common denominator when you add fractions, which you will do again with letters in [[quadratics/algebraic-fractions]]. The HCF is the number you take out when factorising expressions such as $12x + 18 = 6(2x + 3)$ in [[expressions-and-equations/factorising]]. And the fact that primes cannot be split, and that there are infinitely many of them, returns in [[sequences-and-proof/proof-by-contradiction]].

::: summary
- Every whole number greater than $1$ is a product of primes in exactly one way; write it in index form, such as $360 = 2^3 \times 3^2 \times 5$.
- The HCF is the largest common factor; the LCM is the smallest common multiple.
- HCF: multiply the common primes, each to its **lowest** power. LCM: multiply all the primes, each to its **highest** power.
- In a Venn diagram of prime factors, the overlap multiplies to the HCF and the whole diagram to the LCM.
- For two numbers, $\text{HCF} \times \text{LCM} = a \times b$.
- Splitting into equal groups or the largest equal pieces: HCF. Waiting for things to line up again: LCM.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-factorise level=1}
Write each number as a product of primes in index form: (a) $84$, (b) $225$, (c) $1000$.
::: solution
(a) $84 = 2 \times 42 = 2 \times 2 \times 21 = 2^2 \times 3 \times 7$.

(b) $225 = 9 \times 25 = 3^2 \times 5^2$.

(c) $1000 = 10^3 = (2 \times 5)^3 = 2^3 \times 5^3$.
:::
:::

::: exercise {#exr-hcf level=1 check="12"}
Find the HCF of $36$ and $48$.
::: solution
$36 = 2^2 \times 3^2$ and $48 = 2^4 \times 3$. Lowest powers of the common primes: $2^2$ and $3^1$. $\text{HCF} = 4 \times 3 = 12$.
:::
:::

::: exercise {#exr-lcm level=1 check="56"}
Find the LCM of $8$ and $14$.
::: solution
$8 = 2^3$ and $14 = 2 \times 7$. Highest powers: $2^3$ and $7^1$. $\text{LCM} = 8 \times 7 = 56$.
:::
:::

::: exercise {#exr-index-form level=2}
Let $A = 2^4 \times 3^2 \times 7$ and $B = 2^2 \times 3^3 \times 5$. Find the HCF and the LCM of $A$ and $B$, leaving your answers in index form, then as ordinary numbers.
::: solution
The primes in both are $2$ and $3$, so $\text{HCF} = 2^2 \times 3^2 = 36$.

All primes, highest powers: $\text{LCM} = 2^4 \times 3^3 \times 5 \times 7 = 16 \times 27 \times 35 = 15\,120$.

Check with [[#thm-product]]: $A = 1008$ and $B = 540$; $A \times B = 544\,320$ and $36 \times 15\,120 = 544\,320$.
:::
:::

::: exercise {#exr-lights level=2 check="180"}
One lighthouse flashes every $20$ seconds and another every $45$ seconds. They flash together now. After how many seconds will they next flash together?
::: solution
We need the lowest common multiple. $20 = 2^2 \times 5$ and $45 = 3^2 \times 5$, so $\text{LCM} = 2^2 \times 3^2 \times 5 = 180$. They next flash together after $180$ seconds (3 minutes).
:::
:::

::: exercise {#exr-bags level=2 check="12"}
A greengrocer has $108$ apples and $84$ pears. She wants to pack all of them into identical bags, each with the same number of apples and the same number of pears, with nothing left over. What is the largest number of bags she can make? How many apples and pears go in each?
::: solution
The number of bags must divide $108$ and $84$, so the largest number is the HCF. $108 = 2^2 \times 3^3$ and $84 = 2^2 \times 3 \times 7$, so $\text{HCF} = 2^2 \times 3 = 12$.

She can make $12$ bags, each with $108 \div 12 = 9$ apples and $84 \div 12 = 7$ pears.
:::
:::

::: exercise {#exr-other level=3 check="30"}
The HCF of two numbers is $6$ and their LCM is $180$. One of the numbers is $36$. Find the other.
::: hint
Use [[#thm-product]].
:::
::: solution
By [[#thm-product]], $36 \times b = 6 \times 180 = 1080$, so $b = 1080 \div 36 = 30$.

Check: $36 = 2^2 \times 3^2$ and $30 = 2 \times 3 \times 5$, so $\text{HCF} = 2 \times 3 = 6$ and $\text{LCM} = 2^2 \times 3^2 \times 5 = 180$. ✓
:::
:::

::: exercise {#exr-one-to-ten level=3 check="2520"}
What is the smallest positive whole number that is divisible by every whole number from $1$ to $10$?
::: hint
It is the LCM of $1, 2, \dots, 10$. Which prime powers appear in these numbers?
:::
::: solution
The primes up to $10$ are $2, 3, 5, 7$. The highest powers that appear among $1, \dots, 10$ are $2^3 = 8$, $3^2 = 9$, $5$ and $7$. So the LCM is

$$
2^3 \times 3^2 \times 5 \times 7 = 8 \times 9 \times 35 = 2520.
$$
:::
:::

::: exercise {#exr-consecutive level=3}
Explain why the HCF of any two consecutive whole numbers $n$ and $n + 1$ is $1$. What is their LCM?
::: hint
If $d$ divides both numbers, what else must it divide?
:::
::: solution
Suppose $d$ is a common factor of $n$ and $n + 1$. Then $n = d \times s$ and $n + 1 = d \times t$ for whole numbers $s$ and $t$, so their difference is

$$
1 = (n + 1) - n = d \times t - d \times s = d \times (t - s).
$$

So $d$ is a factor of $1$, which means $d = 1$. The only common factor is $1$, so the HCF is $1$.

By [[#thm-product]], $\text{LCM} = n(n + 1) \div 1 = n(n + 1)$: the LCM of two consecutive numbers is their product. (For example $\text{LCM}(8, 9) = 72$.)
:::
:::

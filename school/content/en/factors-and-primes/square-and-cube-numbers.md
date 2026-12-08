A builder lays a square patio with $4$ rows of $4$ tiles. How many tiles is that? $4 \times 4 = 16$. Another patio has $5$ rows of $5$ tiles: $5 \times 5 = 25$. The numbers $16$ and $25$ are called **square numbers**, because their tiles make a square.

Now stack small cubes into a big cube, $3$ cubes long, $3$ wide and $3$ high. That uses $3 \times 3 \times 3 = 27$ cubes, a **cube number**. In this lesson you will learn about square and cube numbers, a short way to write them, and some surprising patterns they make.

## Square numbers {#sec-square}

::: definition Square number {#def-square}
A **square number** is what you get when you multiply a whole number by itself. We write $4 \times 4$ as $4^2$, and say "four **squared**":

$$
4^2 = 4 \times 4 = 16.
$$

The small raised $2$ means "two of these multiplied together".
:::

::: widget array
rows: 4
cols: 4
max: 12
splitter: false
rotate: false
caption: $4$ rows of $4$ dots make a square: $4^2 = 16$. Make the rows and columns equal again with $5$, $6$ or $7$: you get the next square numbers. Can $12$ dots ever make a square?
:::

Here are the first twelve square numbers. They are on the diagonal of a times-table square.

| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $n^2$ | $1$ | $4$ | $9$ | $16$ | $25$ | $36$ | $49$ | $64$ | $81$ | $100$ | $121$ | $144$ |

::: example Working out squares {#ex-squares}
Work out (a) $7^2$; (b) $10^2$; (c) $3^2 + 4^2$.
::: solution
(a) $7^2 = 7 \times 7 = 49$.

(b) $10^2 = 10 \times 10 = 100$.

(c) $3^2 = 9$ and $4^2 = 16$, so $3^2 + 4^2 = 9 + 16 = 25$. And $25 = 5^2$, so this sum of two squares is another square!
:::
:::

::: warning Squared does not mean times 2
$5^2$ means $5 \times 5 = 25$, **not** $5 \times 2 = 10$. The small $2$ tells you how many fives to multiply, not what to multiply by. Only for $2$ itself do the two agree: $2^2 = 2 \times 2 = 4$ and $2 \times 2 = 4$.
:::

::: quiz
Which of these is a square number?
- [ ] $20$
- [ ] $32$
- [x] $49$
- [ ] $50$
::: solution
$49 = 7 \times 7 = 7^2$. The others are not squares: $4^2 = 16$ and $5^2 = 25$ are either side of $20$, $5^2 = 25$ and $6^2 = 36$ are either side of $32$, and $7^2 = 49$ and $8^2 = 64$ are either side of $50$.
:::
:::

## Patterns in square numbers {#sec-patterns}

In [[factors-and-primes/factors]] you found that $36$ has $9$ factors, an odd number. That was no accident.

::: theorem Square numbers have an odd number of factors {#thm-odd-factors}
A square number has an odd number of factors. Every other whole number has an even number of factors.
:::

::: proof
Factors come in pairs, like $2 \times 18$ for $36$. Each pair gives two different factors, except when a number is paired with itself, like $6 \times 6$. That only happens for a square number, and then the middle factor is counted once, so the total is odd. For a number that is not square, every factor has a different partner, so the total is even.
:::

::: example Counting factors {#ex-count}
How many factors do (a) $16$ and (b) $18$ have?
::: solution
(a) Pairs: $1 \times 16$, $2 \times 8$, $4 \times 4$. The factors are $1, 2, 4, 8, 16$: $5$ factors, an odd number, because $16 = 4^2$ is square.

(b) Pairs: $1 \times 18$, $2 \times 9$, $3 \times 6$. The factors are $1, 2, 3, 6, 9, 18$: $6$ factors, an even number, because $18$ is not square.
:::
:::

Look at the gaps between square numbers:

$$
1 \xrightarrow{+3} 4 \xrightarrow{+5} 9 \xrightarrow{+7} 16 \xrightarrow{+9} 25 \xrightarrow{+11} 36
$$

The gaps are the odd numbers, in order.

::: theorem Adding odd numbers {#thm-odd-sum}
Adding the odd numbers from $1$ always gives a square number:

$$
1 = 1^2,\quad 1 + 3 = 2^2,\quad 1 + 3 + 5 = 3^2,\quad 1 + 3 + 5 + 7 = 4^2,\quad \dots
$$

The sum of the first $n$ odd numbers is $n^2$.
:::

::: proof
Start with a $3 \times 3$ square of dots. To make a $4 \times 4$ square, add one new row of $3$ dots along the bottom, one new column of $3$ dots down the side, and one dot in the corner: that is $3 + 3 + 1 = 7$ dots, an L shape. Each time the square grows by one, the L shape has $2$ more dots than the last one: $1, 3, 5, 7, 9, \dots$ So the squares are built from the odd numbers.
:::

::: widget chart
data: 1²=1; 2²=4; 3²=9; 4²=16; 5²=25; 6²=36; 7²=49; 8²=64
type: bar
switch: false
xlabel: Square
ylabel: Value
caption: The first eight square numbers. Each bar is taller than the last by the next odd number: $3, 5, 7, 9, \dots$ The squares grow faster and faster.
:::

## Cube numbers {#sec-cube}

::: definition Cube number {#def-cube}
A **cube number** is what you get when you multiply a whole number by itself, and by itself again. We write $3 \times 3 \times 3$ as $3^3$, and say "three **cubed**":

$$
3^3 = 3 \times 3 \times 3 = 27.
$$

It is the number of small cubes in a big cube $3$ long, $3$ wide and $3$ high.
:::

To work out a cube, multiply in two steps: $3 \times 3 = 9$, then $9 \times 3 = 27$. Think of it as layers: the big cube has $3$ layers, and each layer is a $3 \times 3$ square of $9$ small cubes.

| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
|---|---|---|---|---|---|---|---|---|---|---|
| $n^3$ | $1$ | $8$ | $27$ | $64$ | $125$ | $216$ | $343$ | $512$ | $729$ | $1000$ |

::: example Working out cubes {#ex-cubes}
Work out (a) $4^3$; (b) $2^3 + 3^2$; (c) $10^3$.
::: solution
(a) $4 \times 4 = 16$, then $16 \times 4 = 64$. So $4^3 = 64$.

(b) $2^3 = 2 \times 2 \times 2 = 8$ and $3^2 = 3 \times 3 = 9$. So $2^3 + 3^2 = 8 + 9 = 17$.

(c) $10 \times 10 = 100$, then $100 \times 10 = 1000$. So $10^3 = 1000$, which is why a cube $10$ cm on each side holds $1000$ cubic centimetres, one litre.
:::
:::

::: warning Cubed does not mean times 3
$2^3 = 2 \times 2 \times 2 = 8$, not $2 \times 3 = 6$. And $4^3 = 64$, not $12$.
:::

::: example Both a square and a cube {#ex-both}
Find a number bigger than $1$ that is both a square number and a cube number.
::: solution
List the cubes and check whether each is a square: $8$ (no, between $2^2 = 4$ and $3^2 = 9$), $27$ (no, between $25$ and $36$), $64$: yes, $64 = 8 \times 8 = 8^2$, and also $64 = 4 \times 4 \times 4 = 4^3$.

So $64$ is both. A $64$-dot square has $8$ rows of $8$, and $64$ small cubes make a $4 \times 4 \times 4$ cube. (The next such number is $729 = 27^2 = 9^3$.)
:::
:::

::: quiz
What is $5^3$?
- [ ] $15$
- [ ] $25$
- [x] $125$
- [ ] $555$
::: solution
$5^3 = 5 \times 5 \times 5$. First $5 \times 5 = 25$, then $25 \times 5 = 125$.
:::
:::

::: application Area and volume
Square numbers measure area: a square room $4$ m long and $4$ m wide has an area of $4^2 = 16$ square metres, written $16\ \text{m}^2$. Cube numbers measure volume: a cube-shaped box $2$ m along each edge has a volume of $2^3 = 8$ cubic metres, $8\ \text{m}^3$. That is where the names "squared" and "cubed" come from.
:::

::: history Tables of squares on clay
About $4000$ years ago, scribes in Babylonia (in what is now Iraq) wrote tables of square numbers on clay tablets, and some of these tablets survive today. They used them to help with multiplying. Much later, in ancient Greece, followers of Pythagoras studied numbers as patterns of dots or pebbles, and noticed that square numbers are the ones whose dots make a square, and that adding odd numbers builds one square after another.
:::

::: note For parents and teachers
Build squares with counters or squared paper and cubes with interlocking cubes or building blocks; the names "squared" and "cubed" then make sense. The most common mistake by far is reading $5^2$ as $5 \times 2$; ask the child to say "five times five" out loud. Knowing the squares to $12^2 = 144$ and the cubes $1, 8, 27, 64, 125$ and $1000$ by heart is a useful aim.
:::

## Where this leads {#sec-leads}

Squares and cubes are the first **powers**. In [[integers-and-powers/powers-and-roots]] you will meet higher powers and square and cube roots, which go backwards from $49$ to $7$. Square numbers appear in [[measurement/area]] and in Pythagoras' theorem, [[geometric-reasoning/pythagoras]], where $3^2 + 4^2 = 5^2$ turns out to be about right-angled triangles.

::: summary
- A square number is a number times itself: $n^2 = n \times n$. Its dots make a square.
- A cube number is a number times itself times itself: $n^3 = n \times n \times n$. Its small cubes make a big cube.
- $5^2 = 25$, not $10$; $2^3 = 8$, not $6$.
- Square numbers have an odd number of factors, because one factor pairs with itself.
- The gaps between square numbers are the odd numbers $3, 5, 7, \dots$; the first $n$ odd numbers add up to $n^2$.
- Some numbers, like $64 = 8^2 = 4^3$, are both squares and cubes.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-9sq level=1 check="81"}
Work out $9^2$.
::: solution
$9^2 = 9 \times 9 = 81$.
:::
:::

::: exercise {#exr-4cube level=1 check="64"}
Work out $4^3$.
::: solution
$4 \times 4 = 16$ and $16 \times 4 = 64$. So $4^3 = 64$.
:::
:::

::: exercise {#exr-30-40 level=1 check="36"}
Which square number is between $30$ and $40$?
::: solution
$5^2 = 25$, $6^2 = 36$, $7^2 = 49$. Only $36$ is between $30$ and $40$.
:::
:::

::: exercise {#exr-diff level=2 check="11"}
Work out $6^2 - 5^2$.
::: solution
$6^2 = 36$ and $5^2 = 25$, so $6^2 - 5^2 = 36 - 25 = 11$. (It is the odd number that takes the $5 \times 5$ square to the $6 \times 6$ square: $5 + 5 + 1 = 11$.)
:::
:::

::: exercise {#exr-cube-5 level=2 check="125"}
A large cube is built from $1$ cm cubes. It is $5$ cm long, $5$ cm wide and $5$ cm high. How many small cubes are used?
::: solution
Each layer is $5 \times 5 = 25$ cubes, and there are $5$ layers: $25 \times 5 = 125$. So $5^3 = 125$ small cubes.
:::
:::

::: exercise {#exr-49-factors level=2 check="3"}
How many factors does $49$ have?
::: solution
Pairs: $1 \times 49$ and $7 \times 7$. ($2$ to $6$ are not factors.) The factors are $1, 7, 49$: $3$ of them, an odd number, as [[#thm-odd-factors]] says, because $49 = 7^2$.
:::
:::

::: exercise {#exr-odd-sum level=3 check="100"}
Add up the first ten odd numbers: $1 + 3 + 5 + \dots + 19$.
::: hint
Use [[#thm-odd-sum]].
:::
::: solution
By [[#thm-odd-sum]], the first $10$ odd numbers add up to $10^2 = 100$. Check by pairing: $1 + 19 = 20$, $3 + 17 = 20$, $5 + 15 = 20$, $7 + 13 = 20$, $9 + 11 = 20$, and $5 \times 20 = 100$.
:::
:::

::: exercise {#exr-squares-200 level=3 check="14"}
How many square numbers are there from $1$ to $200$?
::: hint
Find the largest square that is not more than $200$.
:::
::: solution
$14^2 = 196$ and $15^2 = 225$. So the squares up to $200$ are $1^2, 2^2, \dots, 14^2$: there are $14$ of them.
:::
:::

::: exercise {#exr-both level=3 check="64"}
What is the smallest number bigger than $1$ that is both a square number and a cube number?
::: solution
The cubes after $1$ are $8, 27, 64, \dots$ $8$ is not a square (between $4$ and $9$), and $27$ is not a square (between $25$ and $36$). $64 = 8^2$ is a square. So the answer is $64 = 8^2 = 4^3$.
:::
:::

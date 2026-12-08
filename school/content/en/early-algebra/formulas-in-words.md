At the park you can hire a bike. The sign says: "£5 to hire a bike, plus £2 for every hour." How much does a $3$-hour ride cost? How much for $6$ hours? The sign gives a **rule** that works for any number of hours. In this lesson we write rules like this first in words and then in a short way with letters, and we use them by putting numbers in.

## Rules in words {#sec-words}

::: definition Formula {#def-formula}
A **formula** is a rule that tells you how to work out one amount from other amounts. For example
$$
\text{cost in pounds} = 5 + 2 \times \text{number of hours}.
$$
:::

A formula is like a recipe: it says what to do with the numbers, in what order. It works for every number of hours, not only one.

::: example Using a word formula {#ex-bike}
Use the bike-hire formula to find the cost of a $3$-hour ride and of a $6$-hour ride.
::: solution
For $3$ hours: $5 + 2 \times 3 = 5 + 6 = 11$. The ride costs £11.

For $6$ hours: $5 + 2 \times 6 = 5 + 12 = 17$. The ride costs £17.

Remember to multiply before adding ([[written-methods/order-of-operations]]): $5 + 2 \times 3$ is $5 + 6$, not $7 \times 3$.
:::
:::

Many everyday formulas have the same shape as the bike sign: a **fixed part** that you always pay, and a part that grows with the number of hours, kilometres or tickets.

::: theorem Fixed part plus a part for each one {#thm-fixed-plus}
If something costs a fixed amount $F$, plus an amount $R$ for **each** unit (each hour, each ticket, each kilometre), then
$$
\text{total} = F + R \times \text{number of units}.
$$ {#eq-fixed-plus}
:::

::: proof
Count it out. With $0$ hours you pay only the fixed part, $F$. Each hour adds another $R$. So $1$ hour costs $F + R$, $2$ hours cost $F + R + R$, and so on: the number of $R$'s is the number of hours, and adding the same amount again and again is multiplying.
:::

::: widget plot
f: 5 + 2x
x: 0, 10
y: 0, 26
points: 0,5; 3,11; 6,17
caption: The bike-hire cost (up the side, in pounds) for each number of hours (along the bottom). The dots show $0$, $3$ and $6$ hours. Each extra hour climbs £2, and the line starts at £5, the fixed part. Hover over the line: how much would $8$ hours cost?
:::

## Writing formulas with letters {#sec-letters}

Writing "number of hours" every time is slow. Instead we choose a letter for each amount, for example $h$ for the number of hours and $C$ for the cost in pounds:
$$
C = 5 + 2 \times h.
$$
Mathematicians make it even shorter by leaving out the $\times$ sign between a number and a letter.

::: definition Letter shorthand {#def-shorthand}
In a formula, a number written right in front of a letter means **multiply**: $2h$ means $2 \times h$, and $ab$ means $a \times b$. The number is always written first. Dividing is often written as a fraction: $\frac{n}{2}$ means $n \div 2$.
:::

So the bike formula becomes
$$
C = 5 + 2h.
$$
The letters $C$ and $h$ are called **variables**, because they can stand for different numbers: different numbers of hours give different costs.

::: example Writing a formula {#ex-write}
Eggs come in boxes of $6$. Write a formula for the number of eggs $e$ in $b$ boxes.
::: solution
In words: number of eggs $= 6 \times$ number of boxes.

With letters: $e = 6 \times b$, or in shorthand $e = 6b$.

For $4$ boxes: $e = 6 \times 4 = 24$ eggs.
:::
:::

::: quiz
A cinema ticket costs £7. Which formula gives the cost $C$ in pounds of $t$ tickets?
- [ ] $C = t + 7$
- [x] $C = 7t$
- [ ] $C = \frac{t}{7}$
::: solution
Each ticket costs £7, so $t$ tickets cost $7 \times t$ pounds: $C = 7t$. The formula $C = t + 7$ would make $2$ tickets cost only £9.
:::
:::

## Substituting numbers {#sec-substitute}

::: definition Substituting {#def-substitute}
To **substitute** a number into a formula, write the number in place of its letter, put back the $\times$ signs, and then work out the answer in the usual order: brackets first, then $\times$ and $\div$, then $+$ and $-$.
:::

::: example Substituting one value {#ex-sub-one}
Work out $y = 4x - 3$ when $x = 5$.
::: solution
Replace $x$ by $5$ and put back the multiplication sign:
$$
y = 4 \times 5 - 3 = 20 - 3 = 17.
$$
:::
:::

::: warning Put the times sign back
If $n = 4$, what is $3n$? It is **not** $34$! The shorthand $3n$ means $3 \times n$, so $3n = 3 \times 4 = 12$. When you substitute, always write the $\times$ sign back in first: $3 \times 4$, never "$34$".
:::

::: example Two letters {#ex-sub-two}
Work out $5a - 2b$ and $ab$ when $a = 6$ and $b = 4$.
::: solution
$5a - 2b = 5 \times 6 - 2 \times 4 = 30 - 8 = 22$.

$ab = a \times b = 6 \times 4 = 24$.
:::
:::

::: quiz
What is $2m + 1$ when $m = 8$?
- [ ] $29$
- [ ] $18$
- [x] $17$
::: solution
$2m + 1 = 2 \times 8 + 1 = 16 + 1 = 17$. The answer $29$ comes from reading $2m$ as "$28$"; the answer $18$ adds before multiplying, $2 \times (8 + 1)$.
:::
:::

## Formulas for shapes {#sec-shapes}

Formulas are very useful for measuring shapes. The **perimeter** of a shape is the distance all the way round it ([[measurement/perimeter]]).

::: theorem Perimeter of a rectangle {#thm-perimeter}
A rectangle with length $l$ and width $w$ has perimeter
$$
P = 2l + 2w.
$$ {#eq-perimeter}
:::

::: proof
Walk round the rectangle. You go along a long side, a short side, the other long side and the other short side. The two long sides are both $l$ and the two short sides are both $w$, so the distance is $l + w + l + w$, which is $2l + 2w$.
:::

::: example A rectangular garden {#ex-garden}
A garden is $7$ m long and $4$ m wide. How much fence goes all the way round it?
::: solution
Substitute $l = 7$ and $w = 4$ into $P = 2l + 2w$:
$$
P = 2 \times 7 + 2 \times 4 = 14 + 8 = 22.
$$
The fence is $22$ m long.
:::
:::

The **area** of a rectangle (the number of unit squares inside it, [[measurement/area]]) has a formula too: $A = l \times w$, or $A = lw$, because the squares make an array with $w$ rows of $l$ squares.

::: widget array
rows: 4
cols: 7
max: 12
caption: A $7$ m by $4$ m garden as an array of $1$ m squares: $4$ rows of $7$. The area is $A = lw = 7 \times 4 = 28$ square metres. Use the steppers to make other gardens. Can you find a different garden with area $28$?
:::

::: example A cooking formula {#ex-cooking}
A recipe book says: "Roast a chicken for $40$ minutes for each kilogram, plus $20$ minutes." Write a formula for the time $t$ in minutes for a chicken of $k$ kilograms, and find the time for a $2$ kg chicken.
::: solution
This has the shape of [[#thm-fixed-plus]]: a fixed $20$ minutes, plus $40$ minutes for each kilogram. So
$$
t = 20 + 40k.
$$
For $k = 2$: $t = 20 + 40 \times 2 = 20 + 80 = 100$ minutes, which is $1$ hour $40$ minutes.
:::
:::

::: application Formulas all around
Phone tariffs, taxi fares, the cost of a party for a number of guests, the time to cook a meal, the amount of paint for a wall: all of these use formulas. A spreadsheet on a computer is full of formulas too. You type a rule once, such as "$= 5 + 2 \times$ the hours", and the computer substitutes a new number into it in every row.
:::

::: history Rules in words, then in letters
For thousands of years, people wrote mathematical rules in words, in long sentences. Around $1591$ the French mathematician François Viète started using letters for numbers in a systematic way, both for unknowns and for given numbers. In $1637$ René Descartes used letters such as $x$, $y$ and $z$ for unknowns, and his way of writing is very close to the one we use today.
:::

::: note For parents and teachers
Look for formulas in daily life: bus fares, prices per kilogram, a phone plan. Ask the child to say the rule in words first, then to write it with letters. The most common mistakes are reading $3n$ as "thirty-something" when $n$ is a number, and adding before multiplying. Ask the child to write out the substitution in full ($3 \times 4$) before calculating. Next comes [[early-algebra/simple-equations]], where we run a formula backwards.
:::

## Where this leads {#sec-leads}

With a formula you can go forwards: hours in, cost out. Going backwards ("I paid £21, how many hours did I ride?") needs an equation: see [[early-algebra/simple-equations]]. Later you will rearrange formulas to make a different letter the subject ([[expressions-and-equations/formulae]]), and draw formulas such as $C = 5 + 2h$ as straight-line graphs ([[sequences-and-graphs/coordinates-and-lines]]).

::: summary
- A **formula** is a rule that works out one amount from others; it can be written in words or with letters.
- Many formulas have the shape: total $=$ fixed part $+$ amount for each one $\times$ how many.
- In shorthand, $2h$ means $2 \times h$ and $ab$ means $a \times b$; the number goes first.
- To **substitute**, put the number in place of the letter, write the $\times$ back, then calculate in the right order.
- If $n = 4$, then $3n = 12$, never $34$.
- The perimeter of a rectangle is $P = 2l + 2w$ and its area is $A = lw$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-tickets level=1 check="21"}
The cost in pounds of $n$ tickets is $C = 3n$. Find the cost of $7$ tickets.
::: solution
$C = 3 \times 7 = 21$, so the tickets cost £21.
:::
:::

::: exercise {#exr-square level=1 check="36"}
The perimeter of a square with side $s$ is $P = 4s$. Find the perimeter of a square with sides of $9$ cm.
::: solution
$P = 4 \times 9 = 36$, so the perimeter is $36$ cm.
:::
:::

::: exercise {#exr-y level=1 check="17"}
Work out $y = 2x + 5$ when $x = 6$.
::: solution
$y = 2 \times 6 + 5 = 12 + 5 = 17$.
:::
:::

::: exercise {#exr-taxi level=2 check="19"}
A taxi charges £3, plus £2 for every kilometre. Write a formula for the cost $C$ in pounds of a journey of $k$ kilometres, and use it to find the cost of an $8$ km journey.
::: solution
A fixed £3 plus £2 for each kilometre: $C = 3 + 2k$.

For $k = 8$: $C = 3 + 2 \times 8 = 3 + 16 = 19$. The journey costs £19.
:::
:::

::: exercise {#exr-two-letters level=2 check="23"}
Work out $5b - 3a$ when $a = 4$ and $b = 7$.
::: solution
$5b - 3a = 5 \times 7 - 3 \times 4 = 35 - 12 = 23$.
:::
:::

::: exercise {#exr-rectangle level=2 check="34"}
Use $P = 2l + 2w$ to find the perimeter of a rectangle $12$ cm long and $5$ cm wide.
::: solution
$P = 2 \times 12 + 2 \times 5 = 24 + 10 = 34$, so the perimeter is $34$ cm.
:::
:::

::: exercise {#exr-legs level=2 check="34"}
On a farm there are $c$ chickens and $s$ sheep. The number of legs is $L = 2c + 4s$. How many legs are there when $c = 7$ and $s = 5$?
::: solution
$L = 2 \times 7 + 4 \times 5 = 14 + 20 = 34$ legs.
:::
:::

::: exercise {#exr-backwards level=3 check="8"}
Bike hire costs $C = 5 + 2h$ pounds for $h$ hours. Mia paid £21. For how many hours did she hire the bike?
::: hint
Take off the fixed part first. How many lots of £2 are left?
:::
::: solution
The fixed part is £5, so the hours cost $21 - 5 = 16$ pounds. Each hour costs £2, so she rode for $16 \div 2 = 8$ hours.

Check: $5 + 2 \times 8 = 5 + 16 = 21$. ✓
:::
:::

::: exercise {#exr-tables level=3 check="32"}
Square tables are pushed together in a long row. One table seats $4$ people, two tables seat $6$ and three tables seat $8$. Find a formula for the number of seats $s$ with $n$ tables, and use it to find the seats for $15$ tables.
::: hint
Each table has a seat on each long side of the row. How many extra seats are there at the two ends?
:::
::: solution
Each table has $2$ seats along the sides of the row (one on each side), and there is $1$ more seat at each end of the row. So
$$
s = 2n + 2.
$$
Check: $n = 1$ gives $4$, $n = 2$ gives $6$, $n = 3$ gives $8$. ✓

For $15$ tables: $s = 2 \times 15 + 2 = 30 + 2 = 32$ seats.
:::
:::

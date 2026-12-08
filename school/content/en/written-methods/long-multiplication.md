There are $28$ children going on a school trip, and each ticket costs £15. How much do the tickets cost altogether? Now both numbers have two digits, so short multiplication by one digit is not enough. In this lesson we learn two ways to multiply by a two-digit or three-digit number: the **grid method**, which shows every part clearly, and **long multiplication**, which writes the same work in columns.

## Multiplying by a multiple of ten {#sec-tens}

First we need one more fact. How do we multiply by $20$, $30$ or $40$?

::: theorem Multiplying by tens {#thm-tens}
To multiply by $20$, multiply by $2$ and then by $10$. To multiply by $30$, multiply by $3$ and then by $10$, and so on. Multiplying by $10$ moves every digit one place to the left, and a $0$ fills the empty ones place. For example $436 \times 20 = 436 \times 2 \times 10 = 872 \times 10 = 8720$.
:::

::: proof
$20$ is $2 \times 10$, so $20$ groups of $436$ are $10$ lots of $2$ groups of $436$. First find $2$ groups, $872$; then take $10$ of those, $8720$. When we multiply by $10$, every hundred becomes a thousand, every ten a hundred and every one a ten, so each digit moves one place to the left. The ones column is left empty, and we write $0$ there to hold the place.
:::

::: example Multiplying by 30 {#ex-times-30}
Work out $57 \times 30$.
::: solution
First $57 \times 3$: ones $7 \times 3 = 21$, write $1$, carry $2$; tens $5 \times 3 = 15$, add $2$: $17$. So $57 \times 3 = 171$.

Then multiply by $10$: $171 \times 10 = 1710$.

So $57 \times 30 = 1710$.
:::
:::

## The grid method {#sec-grid}

::: definition Grid method {#def-grid}
In the **grid method** we split both numbers into hundreds, tens and ones, write the parts along the top and the side of a grid, multiply each pair of parts in the boxes, and add up all the boxes.
:::

The grid method is the distributive law ([[written-methods/short-multiplication#thm-distributive]]) used twice. Each box is one rectangle of a big array.

::: widget array
rows: 12
cols: 12
max: 12
split: 10
rotate: false
caption: This array is $12 \times 12$. The line splits it into $10 \times 12 = 120$ and $2 \times 12 = 24$, so $12 \times 12 = 144$. In the grid method we also split the columns: $12 \times 12 = 10 \times 10 + 10 \times 2 + 2 \times 10 + 2 \times 2$. Can you find the four rectangles in the array?
:::

::: example The grid method {#ex-grid}
Work out $23 \times 14$ with the grid method.
::: solution
Split $23 = 20 + 3$ and $14 = 10 + 4$. Make a grid and multiply in each box:

| $\times$ | $20$ | $3$ |
|---|---|---|
| $10$ | $200$ | $30$ |
| $4$ | $80$ | $12$ |

Add all four boxes: $200 + 30 + 80 + 12 = 322$.

So $23 \times 14 = 322$.
:::
:::

::: example The school trip {#ex-trip}
$28$ children each pay £15 for a ticket. What is the total cost?
::: solution
Work out $28 \times 15$. Split $28 = 20 + 8$ and $15 = 10 + 5$:

| $\times$ | $20$ | $8$ |
|---|---|---|
| $10$ | $200$ | $80$ |
| $5$ | $100$ | $40$ |

Add the boxes: $200 + 80 + 100 + 40 = 420$.

The tickets cost £420 altogether.
:::
:::

::: quiz
In the grid for $34 \times 26$, three of the boxes are $600$, $80$ and $180$. What is the fourth box?
- [ ] $34$
- [ ] $12$
- [x] $24$
::: solution
Split $34 = 30 + 4$ and $26 = 20 + 6$. The boxes are $30 \times 20 = 600$, $4 \times 20 = 80$, $30 \times 6 = 180$ and $4 \times 6 = 24$. So $34 \times 26 = 600 + 80 + 180 + 24 = 884$.
:::
:::

## Long multiplication {#sec-long}

::: definition Long multiplication {#def-long}
In **long multiplication** we multiply the top number by the **ones** digit of the bottom number and write the answer on one line. Then we multiply the top number by the **tens** part of the bottom number (writing a $0$ in the ones column first) and write that answer on the next line. Finally we add the lines.
:::

::: theorem Long multiplication splits the bottom number {#thm-long}
Long multiplication is the distributive law: for example $436 \times 24 = 436 \times 4 + 436 \times 20$.
:::

::: proof
$24 = 20 + 4$, so $24$ groups of $436$ are $4$ groups of $436$ and $20$ more groups of $436$. The first line of long multiplication is $436 \times 4$ and the second line is $436 \times 20$, so adding the two lines gives all $24$ groups. The $0$ we write at the start of the second line is the $0$ from multiplying by $10$ in [[#thm-tens]].
:::

::: example A three-digit number times a two-digit number {#ex-436}
Work out $436 \times 24$.
::: solution
$$
\begin{array}{ccccc}
 & & 4 & 3 & 6 \\
\times & & & 2 & 4 \\
\hline
 & 1 & 7 & 4 & 4 \\
 & 8 & 7 & 2 & 0 \\
\hline
1 & 0 & 4 & 6 & 4
\end{array}
$$

**First line**, $436 \times 4$: $6 \times 4 = 24$, write $4$, carry $2$; $3 \times 4 = 12$, add $2$: $14$, write $4$, carry $1$; $4 \times 4 = 16$, add $1$: $17$. That gives $1744$.

**Second line**, $436 \times 20$: write $0$ in the ones column. Then $436 \times 2$: $6 \times 2 = 12$, write $2$, carry $1$; $3 \times 2 = 6$, add $1$: $7$; $4 \times 2 = 8$. That gives $8720$.

**Add the lines:** $1744 + 8720 = 10464$.

So $436 \times 24 = 10464$. Estimate to check: $436 \times 24$ is about $400 \times 25 = 10000$. ✓
:::
:::

::: warning Do not forget the placeholder zero
The second line is $436 \times 20$, not $436 \times 2$. If you forget the $0$, the second line becomes $872$ and the answer becomes $1744 + 872 = 2616$, which is far too small. The estimate of about $10000$ shows at once that $2616$ is wrong.
:::

::: example Two two-digit numbers {#ex-57}
Work out $57 \times 36$.
::: solution
$$
\begin{array}{cccc}
 & & 5 & 7 \\
\times & & 3 & 6 \\
\hline
 & 3 & 4 & 2 \\
1 & 7 & 1 & 0 \\
\hline
2 & 0 & 5 & 2
\end{array}
$$

$57 \times 6$: $7 \times 6 = 42$, write $2$, carry $4$; $5 \times 6 = 30$, add $4$: $34$. That gives $342$.

$57 \times 30$: write $0$, then $57 \times 3 = 171$ (as in [[#ex-times-30]]). That gives $1710$.

Add: $342 + 1710 = 2052$. So $57 \times 36 = 2052$.
:::
:::

## Multiplying by a three-digit number {#sec-three-digit}

For a three-digit bottom number there are three lines: ones, tens and hundreds. The hundreds line starts with **two** zeros, because multiplying by $100$ moves every digit two places.

::: example Three lines {#ex-213}
Work out $213 \times 125$.
::: solution
$$
\begin{array}{cccccc}
 & & & 2 & 1 & 3 \\
\times & & & 1 & 2 & 5 \\
\hline
 & & 1 & 0 & 6 & 5 \\
 & & 4 & 2 & 6 & 0 \\
 & 2 & 1 & 3 & 0 & 0 \\
\hline
 & 2 & 6 & 6 & 2 & 5
\end{array}
$$

First line: $213 \times 5 = 1065$.

Second line: $213 \times 20$, so write $0$ then $213 \times 2 = 426$: $4260$.

Third line: $213 \times 100$, so write $00$ then $213 \times 1 = 213$: $21300$.

Add: $1065 + 4260 + 21300 = 26625$. So $213 \times 125 = 26625$.
:::
:::

::: quiz
Which is the best estimate for $389 \times 21$?
- [x] $400 \times 20 = 8000$
- [ ] $389 \times 2 = 778$
- [ ] $300 \times 20 = 6000$
::: solution
Round each number to one non-zero digit: $389$ is about $400$ and $21$ is about $20$. So the answer is about $8000$. (The exact answer is $8169$.)
:::
:::

::: remark Which method should I use?
The grid method and long multiplication always give the same answer, because they add up the same parts. The grid shows every part clearly, so it is good for learning and for checking. Long multiplication takes less writing and is quicker for big numbers. And sometimes a mental method is quickest of all: $25 \times 16 = 25 \times 4 \times 4 = 100 \times 4 = 400$.
:::

::: history The lattice method
Long ago there were many written ways to multiply. A book printed in Treviso, Italy, in 1478 (the oldest known printed arithmetic book with a date) shows several of them. One is the **lattice method**: you draw a grid with a diagonal line in each box, write each digit-times-digit answer split across the diagonal, and then add along the diagonal strips. The grid method you learned in this lesson is a close cousin of it.
:::

::: note For parents and teachers
The grid method makes the meaning clear and is a good first step; long multiplication is quicker and is the method children need later. Show the two side by side: the lines of long multiplication are the rows of the grid added up. The commonest mistake is forgetting the placeholder zero; the second is a slip in adding the lines. Always estimate first by rounding both numbers, and check the size of the answer at the end.
:::

## Where this leads {#sec-leads}

Long multiplication is used again to check answers in [[written-methods/long-division]]. Multiplying decimals with the same method is in [[decimals-and-percentages/calculating-with-decimals]], and the grid method becomes the way to multiply out two brackets in algebra ([[expressions-and-equations/expanding-brackets]]).

::: summary
- To multiply by $20$, multiply by $2$ and then by $10$; multiplying by $10$ moves each digit one place left.
- The **grid method** splits both numbers into parts, multiplies every pair, and adds all the boxes.
- **Long multiplication** multiplies by the ones digit, then by the tens (starting with a $0$), then adds the lines.
- For a three-digit number there is a third line for the hundreds, starting with two zeros.
- Both methods are the distributive law: $436 \times 24 = 436 \times 4 + 436 \times 20$.
- Estimate first, by rounding both numbers.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-12-13 level=1 check="156"}
Work out $12 \times 13$ with the grid method.
::: solution
Split $12 = 10 + 2$ and $13 = 10 + 3$. Boxes: $10 \times 10 = 100$, $10 \times 3 = 30$, $2 \times 10 = 20$, $2 \times 3 = 6$. Add: $100 + 30 + 20 + 6 = 156$.
:::
:::

::: exercise {#exr-21-14 level=1 check="294"}
Work out $21 \times 14$.
::: solution
Boxes: $20 \times 10 = 200$, $20 \times 4 = 80$, $1 \times 10 = 10$, $1 \times 4 = 4$. Add: $200 + 80 + 10 + 4 = 294$.
:::
:::

::: exercise {#exr-35-20 level=1 check="700"}
Work out $35 \times 20$.
::: solution
$35 \times 2 = 70$, and $70 \times 10 = 700$.
:::
:::

::: exercise {#exr-46-23 level=2 check="1058"}
Work out $46 \times 23$ with long multiplication.
::: solution
$46 \times 3 = 138$. $46 \times 20 = 920$. Add: $138 + 920 = 1058$.

Estimate: $50 \times 20 = 1000$. ✓
:::
:::

::: exercise {#exr-124-32 level=2 check="3968"}
Work out $124 \times 32$.
::: solution
$124 \times 2 = 248$. $124 \times 30$: $124 \times 3 = 372$, so $3720$. Add: $248 + 3720 = 3968$.
:::
:::

::: exercise {#exr-hours level=2 check="8760"}
There are $24$ hours in a day. How many hours are there in a year of $365$ days?
::: solution
$365 \times 24$. First line: $365 \times 4 = 1460$. Second line: $365 \times 20 = 7300$. Add: $1460 + 7300 = 8760$ hours.
:::
:::

::: exercise {#exr-123-321 level=3 check="39483"}
Work out $123 \times 321$.
::: hint
There are three lines: $123 \times 1$, $123 \times 20$ and $123 \times 300$.
:::
::: solution
$123 \times 1 = 123$.

$123 \times 20 = 2460$.

$123 \times 300 = 36900$.

Add: $123 + 2460 + 36900 = 39483$.
:::
:::

::: exercise {#exr-digits level=3 check="1312"}
Use each of the digits $1, 2, 3, 4$ once to make two two-digit numbers. Multiply them. What is the largest answer you can get?
::: hint
The $4$ and the $3$ should be tens digits. Then try both ways of placing the $2$ and the $1$.
:::
::: solution
The tens digits count most, so the tens digits should be $4$ and $3$. That leaves two choices:

$42 \times 31$: $42 \times 1 = 42$ and $42 \times 30 = 1260$, total $1302$.

$41 \times 32$: $41 \times 2 = 82$ and $41 \times 30 = 1230$, total $1312$.

The largest answer is $41 \times 32 = 1312$. (Putting the bigger ones digit with the smaller tens digit keeps the two numbers closer together, which gives a bigger product.)
:::
:::

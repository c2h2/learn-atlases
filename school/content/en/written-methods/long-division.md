A school hall has $552$ chairs, and they are put out in rows of $24$. How many rows is that? We need $552 \div 24$. Short division works well for one-digit divisors, but the $24$ times table is not one we know by heart, and the amounts left over get large. **Long division** is the same idea as short division, but it writes out every subtraction, so nothing has to be held in your head.

## Chunking {#sec-chunking}

Before long division, here is a friendly way to start: take away big, easy **chunks** of the divisor.

::: definition Chunking {#def-chunking}
In **chunking** we divide by taking away easy multiples of the divisor (such as $10 \times 24$ or $2 \times 24$) again and again, until what is left is smaller than the divisor. The answer is the total number of divisors we took away.
:::

::: example Chairs in rows {#ex-chunking}
Use chunking to work out $552 \div 24$.
::: solution
An easy chunk is $10 \times 24 = 240$.

$552 - 240 = 312$ ($10$ rows so far)

$312 - 240 = 72$ ($10$ more rows, $20$ so far)

$72$ is $3 \times 24$, so $72 - 72 = 0$ ($3$ more rows)

Altogether $10 + 10 + 3 = 23$ rows. So $552 \div 24 = 23$.
:::
:::

::: widget numberline
range: 0, 576
step: 24
start: 0
jumps: +240; +240; +72
stepwise: true
caption: Each tick is one more 24. Press **Next hop**: the first hop is 10 lots of 24, the second 10 more, and the last is 3 lots of 24, landing on 552. How many 24s is that altogether?
:::

## Long division step by step {#sec-long}

::: definition Long division {#def-long-division}
In **long division** we work from the left, as in short division. For each step we find how many times the divisor goes into the number we have, write that digit in the answer, **multiply** it by the divisor, **subtract**, and then **bring down** the next digit of the dividend next to what is left. We repeat until there are no more digits.
:::

A handy way to remember the steps: **divide, multiply, subtract, bring down**.

To find each digit of the answer it helps to write out the first few multiples of the divisor. For $24$ they are $24, 48, 72, 96, 120, 144, 168, 192, 216$.

::: example A two-digit divisor {#ex-552}
Work out $552 \div 24$ with long division.
::: solution
$$
\begin{array}{r}
2\;3 \\
24\,\overline{\smash{)}\,5\;5\;2} \\
-\,\underline{4\;8}\phantom{\;2} \\
7\;2 \\
-\,\underline{7\;2} \\
0
\end{array}
$$

**Step 1.** $24$ does not go into $5$, so look at $55$. From the list, $2 \times 24 = 48$ and $3 \times 24 = 72$ is too big. So write $2$ above the second $5$.

**Step 2.** Multiply: $2 \times 24 = 48$. Subtract: $55 - 48 = 7$.

**Step 3.** Bring down the $2$: now we have $72$.

**Step 4.** $72 \div 24 = 3$, because $3 \times 24 = 72$. Write $3$ above the $2$. Subtract: $72 - 72 = 0$.

So $552 \div 24 = 23$: there are $23$ rows of chairs. Check: $23 \times 24 = 552$. ✓
:::
:::

::: theorem Bringing down is exchanging {#thm-bring-down}
Bringing down the next digit is the same as exchanging in short division. When $7$ tens are left over and we bring down the $2$, we turn the $7$ tens into $70$ ones and add the $2$ ones: $72$ ones.
:::

::: proof
After the first step we have shared out $2$ tens of $24$, which is $480$, and $552 - 480 = 72$ is still to be shared. The written $7$ is in the tens column, so it means $70$; bringing down the $2$ ones gives $72$. In short division we would have written a small $7$ in front of the $2$, which also makes $72$. The two methods do the same thing; long division just writes the subtraction out.
:::

::: example Four digits {#ex-7248}
Work out $7248 \div 16$.
::: solution
Multiples of $16$: $16, 32, 48, 64, 80, 96, 112, 128, 144$.

$$
\begin{array}{r}
4\;5\;3 \\
16\,\overline{\smash{)}\,7\;2\;4\;8} \\
-\,\underline{6\;4}\phantom{\;4\;8} \\
8\;4\phantom{\;8} \\
-\,\underline{8\;0}\phantom{\;8} \\
4\;8 \\
-\,\underline{4\;8} \\
0
\end{array}
$$

$16$ does not go into $7$, so look at $72$: $4 \times 16 = 64$. Write $4$. $72 - 64 = 8$. Bring down $4$: $84$.

$84$: $5 \times 16 = 80$. Write $5$. $84 - 80 = 4$. Bring down $8$: $48$.

$48$: $3 \times 16 = 48$. Write $3$. $48 - 48 = 0$.

So $7248 \div 16 = 453$.
:::
:::

::: warning Check each digit of the answer
After each subtraction, what is left must be **smaller than the divisor**. If you get $55 - 24 = 31$ in the first step of [[#ex-552]], then $31$ is bigger than $24$: another $24$ fits, so the digit should be $2$, not $1$. If you cannot subtract at all because the multiple is bigger than the number, the digit is too big.
:::

::: quiz
In $437 \div 19$, the first step looks at $43$. What is the first digit of the answer?
- [ ] $3$
- [x] $2$
- [ ] $4$
::: solution
$2 \times 19 = 38$ and $3 \times 19 = 57$, which is too big. So the first digit is $2$, and $43 - 38 = 5$. Bring down the $7$: $57 = 3 \times 19$. So $437 \div 19 = 23$.
:::
:::

## Remainders as fractions {#sec-fractions}

When the division does not come out exactly, there is a remainder, as in [[written-methods/short-division#thm-remainder]]. Sometimes we want to share the remainder too.

::: example A remainder {#ex-432}
Work out $432 \div 15$.
::: solution
$$
\begin{array}{r}
2\;8 \\
15\,\overline{\smash{)}\,4\;3\;2} \\
-\,\underline{3\;0}\phantom{\;2} \\
1\;3\;2 \\
-\,\underline{1\;2\;0} \\
1\;2
\end{array}
$$

$43$: $2 \times 15 = 30$. Write $2$. $43 - 30 = 13$. Bring down $2$: $132$.

$132$: $8 \times 15 = 120$ and $9 \times 15 = 135$ is too big. Write $8$. $132 - 120 = 12$.

There are no more digits, so $12$ is the remainder: $432 \div 15 = 28 \text{ r } 12$.

Check: $28 \times 15 + 12 = 420 + 12 = 432$. ✓
:::
:::

::: theorem A remainder as a fraction {#thm-fraction}
If $a \div b = q \text{ r } r$, then
$$
a \div b = q\tfrac{r}{b}.
$$
The remainder is the numerator and the divisor is the denominator. For example $432 \div 15 = 28\tfrac{12}{15} = 28\tfrac{4}{5}$.
:::

::: proof
$a$ objects make $q$ full groups of $b$, and $r$ objects are left over. Those $r$ objects are $r$ out of the $b$ needed for another group, which is the fraction $\tfrac{r}{b}$ of a group. So there are $q$ groups and $\tfrac{r}{b}$ of a group.
:::

## Remainders as decimals {#sec-decimals}

We can also keep dividing past the ones column. Write a decimal point after the dividend and add zeros: $351 = 351.00$. The zeros do not change the number, but they give us tenths and hundredths to bring down.

::: example A decimal answer {#ex-351}
A class of $12$ children wins a prize of £351 and shares it equally. How much does each get?
::: solution
$$
\begin{array}{r}
2\;9\,.\,2\;5 \\
12\,\overline{\smash{)}\,3\;5\;1\,.\,0\;0} \\
-\,\underline{2\;4}\phantom{\;1\,.\,0\;0} \\
1\;1\;1\phantom{\,.\,0\;0} \\
-\,\underline{1\;0\;8}\phantom{\,.\,0\;0} \\
3\,\phantom{.}\,0\phantom{\;0} \\
-\,\underline{2\,\phantom{.}\,4}\phantom{\;0} \\
6\;0 \\
-\,\underline{6\;0} \\
0
\end{array}
$$

$35$: $2 \times 12 = 24$. Write $2$. $35 - 24 = 11$. Bring down $1$: $111$.

$111$: $9 \times 12 = 108$. Write $9$. $111 - 108 = 3$.

Now put a decimal point in the answer, and bring down a $0$: $30$ tenths. $2 \times 12 = 24$. Write $2$. $30 - 24 = 6$.

Bring down another $0$: $60$ hundredths. $5 \times 12 = 60$. Write $5$. Nothing is left.

So $351 \div 12 = 29.25$. Each person gets £29.25.
:::
:::

::: quiz
$432 \div 15 = 28 \text{ r } 12$. What is $432 \div 15$ as a decimal?
- [ ] $28.12$
- [x] $28.8$
- [ ] $28.4$
::: solution
The remainder $12$ out of $15$ is the fraction $\tfrac{12}{15} = \tfrac{4}{5}$, and $\tfrac{4}{5} = 0.8$. So $432 \div 15 = 28.8$. Writing $28.12$ is a common mistake: the remainder $12$ is not the same as $0.12$.
:::
:::

::: application Which form of the answer?
How to write a remainder depends on the question. $500$ chairs in rows of $24$ make $20$ full rows with $20$ chairs left over: a remainder, because you cannot have part of a chair. $500$ g of flour shared between $24$ cakes is about $20.8$ g each: a decimal, because flour can be divided finely. And $5$ pizzas shared between $2$ people is $2\tfrac{1}{2}$ each: a fraction.
:::

::: history The word quotient
The answer to a division is called the **quotient**, from the Latin word *quotiens*, meaning "how many times": the quotient tells how many times the divisor fits into the dividend. The sign $\div$ for dividing was first used by the Swiss mathematician Johann Rahn in a book of 1659. Long division as we write it today grew slowly out of older methods.
:::

::: note For parents and teachers
Many children find long division hard because so many steps come together: estimating, multiplying, subtracting, bringing down. Chunking is a gentle start that builds the right idea ("how many 24s?"). Encourage writing the first nine multiples of the divisor at the side before starting; this removes most of the guesswork. Squared paper keeps the columns aligned. Typical mistakes are a digit that is too small (what is left is bigger than the divisor), forgetting to bring down a digit, and missing a zero in the answer. Check every answer by multiplying back.
:::

## Where this leads {#sec-leads}

Remainders as fractions lead to [[fractions/mixed-numbers]], and dividing with decimals is in [[decimals-and-percentages/calculating-with-decimals]]. Long division of one number by another is also how a fraction is turned into a decimal ([[decimals-and-percentages/fractions-decimals-percentages]]).

::: summary
- **Chunking**: take away easy multiples of the divisor (like $10 \times 24$) and count how many.
- **Long division**: divide, multiply, subtract, bring down — and repeat.
- Write out the multiples of the divisor first.
- After each subtraction, what is left must be smaller than the divisor.
- Bringing down a digit is the same as exchanging in short division.
- A remainder can be written as a fraction: $432 \div 15 = 28\tfrac{12}{15} = 28\tfrac{4}{5}$.
- Or keep dividing with zeros after the decimal point: $351 \div 12 = 29.25$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-384 level=1 check="32"}
Work out $384 \div 12$.
::: solution
$38$: $3 \times 12 = 36$. Write $3$. $38 - 36 = 2$. Bring down $4$: $24 = 2 \times 12$. Write $2$. So $384 \div 12 = 32$.
:::
:::

::: exercise {#exr-630 level=1 check="42"}
Work out $630 \div 15$.
::: solution
$63$: $4 \times 15 = 60$. Write $4$. $63 - 60 = 3$. Bring down $0$: $30 = 2 \times 15$. Write $2$. So $630 \div 15 = 42$.
:::
:::

::: exercise {#exr-798 level=1 check="38"}
Work out $798 \div 21$.
::: solution
$79$: $3 \times 21 = 63$ and $4 \times 21 = 84$ is too big. Write $3$. $79 - 63 = 16$. Bring down $8$: $168 = 8 \times 21$. Write $8$. So $798 \div 21 = 38$.
:::
:::

::: exercise {#exr-2880 level=2 check="120"}
A cinema sells $2880$ tickets over $24$ days, the same number each day. How many tickets does it sell each day?
::: solution
$28$: $1 \times 24 = 24$. Write $1$. $28 - 24 = 4$. Bring down $8$: $48 = 2 \times 24$. Write $2$. $48 - 48 = 0$. Bring down $0$: $0 \div 24 = 0$. Write $0$.

So $2880 \div 24 = 120$ tickets a day. Do not forget the last $0$!
:::
:::

::: exercise {#exr-500 level=2 check="20"}
$500$ chairs are put out in rows of $24$. How many chairs are in the last row, which is not full?
::: solution
$50$: $2 \times 24 = 48$. Write $2$. $50 - 48 = 2$. Bring down $0$: $20$. $24$ does not go into $20$: write $0$. The remainder is $20$.

So $500 \div 24 = 20 \text{ r } 20$: $20$ full rows and $20$ chairs in the last row. Check: $20 \times 24 + 20 = 480 + 20 = 500$. ✓
:::
:::

::: exercise {#exr-437 level=2 check="23"}
Work out $437 \div 19$.
::: solution
$43$: $2 \times 19 = 38$. Write $2$. $43 - 38 = 5$. Bring down $7$: $57 = 3 \times 19$. Write $3$. So $437 \div 19 = 23$.
:::
:::

::: exercise {#exr-100-16 level=3 check="6.25"}
Work out $100 \div 16$ as a decimal.
::: hint
Write $100$ as $100.00$ and keep bringing down zeros.
:::
::: solution
$100$: $6 \times 16 = 96$. Write $6$. $100 - 96 = 4$.

Decimal point. Bring down $0$: $40$ tenths. $2 \times 16 = 32$. Write $2$. $40 - 32 = 8$.

Bring down $0$: $80$ hundredths. $5 \times 16 = 80$. Write $5$. Nothing left.

So $100 \div 16 = 6.25$. (As a fraction: $6\tfrac{4}{16} = 6\tfrac{1}{4}$, and $\tfrac{1}{4} = 0.25$. ✓)
:::
:::

::: exercise {#exr-9999 level=3 check="303"}
Work out $9999 \div 33$.
::: hint
Watch out for a step where $33$ does not go.
:::
::: solution
$99$: $3 \times 33 = 99$. Write $3$. $99 - 99 = 0$. Bring down $9$: $9$. $33$ does not go: write $0$. Bring down the last $9$: $99 = 3 \times 33$. Write $3$.

So $9999 \div 33 = 303$. Check: $303 \times 33 = 9090 + 909 = 9999$. ✓
:::
:::

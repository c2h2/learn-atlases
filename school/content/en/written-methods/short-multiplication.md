A school orders $6$ boxes of pencils, with $247$ pencils in each box. How many pencils is that? We know the times tables up to $12 \times 12$, but $247 \times 6$ is not in any table. The trick is to split $247$ into hundreds, tens and ones, multiply each part using the tables, and add the answers. **Short multiplication** is a neat way of writing this down in columns.

## Splitting a number to multiply it {#sec-splitting}

Let's start with $47 \times 6$. Split $47$ into $40 + 7$ and multiply each part by $6$:

$$
\begin{aligned}
47 \times 6 &= 40 \times 6 + 7 \times 6 \\
&= 240 + 42 \\
&= 282.
\end{aligned}
$$

We used the fact $4 \times 6 = 24$ to get $40 \times 6 = 240$ ($4$ tens times $6$ is $24$ tens), and the fact $7 \times 6 = 42$.

::: theorem The distributive law {#thm-distributive}
To multiply a sum by a number, you can multiply each part of the sum by the number and add the answers:
$$
(a + b) \times c = a \times c + b \times c.
$$
For example $(10 + 2) \times 4 = 10 \times 4 + 2 \times 4 = 40 + 8 = 48$.
:::

::: proof
Make an array with $a + b$ rows and $c$ dots in each row. Draw a line under row $a$. Above the line there are $a$ rows of $c$, which is $a \times c$ dots. Below the line there are $b$ rows of $c$, which is $b \times c$ dots. Together they are all the dots in the array, $(a + b) \times c$. So the two sides are equal.
:::

::: widget array
rows: 12
cols: 4
max: 12
split: 10
rotate: false
caption: The array shows $12 \times 4$, split into $10 \times 4 = 40$ and $2 \times 4 = 8$. So $12 \times 4 = 48$. Move the split line and change the columns: the two parts always add up to the whole array.
:::

::: definition Partitioning method {#def-expanded}
In the **partitioning method** (also called the **expanded method**) we split a number into hundreds, tens and ones, multiply each part separately, and add the answers.
:::

::: example The partitioning method {#ex-expanded}
Work out $247 \times 6$ by partitioning.
::: solution
$247 = 200 + 40 + 7$. Multiply each part by $6$:

$200 \times 6 = 1200$ (because $2 \times 6 = 12$, and these are hundreds)

$40 \times 6 = 240$ (because $4 \times 6 = 24$, and these are tens)

$7 \times 6 = 42$

Add: $1200 + 240 + 42 = 1482$. So the school orders $1482$ pencils.
:::
:::

## Short multiplication {#sec-short}

The partitioning method works, but it is long. Short multiplication does the same steps in a single line, keeping each answer in its column.

::: definition Short multiplication {#def-short}
In **short multiplication** we write the number on top and the one-digit number underneath, in the ones column. We multiply each digit of the top number by the one-digit number, starting with the **ones**. If the answer in a column is $10$ or more, we write its ones digit and **carry** its tens into the next column, where they are added **after** multiplying.
:::

::: theorem Short multiplication gives the right answer {#thm-short}
Short multiplication gives the same answer as the partitioning method. Carrying is just adding up the parts, column by column.
:::

::: proof
In $47 \times 6$, the partitioning method adds $240$ and $42$. Short multiplication first works out $7 \times 6 = 42$: it writes the $2$ ones and carries the $4$ tens. Then it works out $4$ tens $\times 6 = 24$ tens and adds the $4$ carried tens: $28$ tens. So the answer is $28$ tens and $2$ ones, $282$, exactly $240 + 42$. Nothing is lost; the carry just moves tens to the tens column, as in [[written-methods/column-addition#thm-carry]].
:::

::: example One carry {#ex-47}
Work out $47 \times 6$ with short multiplication.
::: solution
$$
\begin{array}{cccc}
 & & 4 & 7 \\
\times & & & 6 \\
 & & {\scriptstyle 4} & \\
\hline
 & 2 & 8 & 2
\end{array}
$$

**Ones:** $7 \times 6 = 42$. Write $2$ in the ones column, carry $4$ to the tens.

**Tens:** $4 \times 6 = 24$, then add the carried $4$: $24 + 4 = 28$. Write $8$ in the tens column and $2$ in the hundreds column.

So $47 \times 6 = 282$.
:::
:::

::: example Pencils in boxes {#ex-247}
Work out $247 \times 6$ with short multiplication.
::: solution
$$
\begin{array}{ccccc}
 & & 2 & 4 & 7 \\
\times & & & & 6 \\
 & & {\scriptstyle 2} & {\scriptstyle 4} & \\
\hline
 & 1 & 4 & 8 & 2
\end{array}
$$

**Ones:** $7 \times 6 = 42$. Write $2$, carry $4$.

**Tens:** $4 \times 6 = 24$, add the carried $4$: $28$. Write $8$, carry $2$.

**Hundreds:** $2 \times 6 = 12$, add the carried $2$: $14$. Write $4$ in the hundreds and $1$ in the thousands.

So $247 \times 6 = 1482$, the same answer as the partitioning method in [[#ex-expanded]].
:::
:::

::: warning Multiply first, then add the carry
In $47 \times 6$, the carried $4$ is added **after** multiplying the $4$ tens: $4 \times 6 + 4 = 28$. A common mistake is to add first and then multiply, $(4 + 4) \times 6 = 48$, which gives $482$. Another is to forget the carry altogether, which gives $242$. An estimate catches both: $47 \times 6$ is about $50 \times 6 = 300$.
:::

::: quiz
In $36 \times 4$, the ones give $6 \times 4 = 24$. What happens in the tens column?
- [ ] $(3 + 2) \times 4 = 20$
- [x] $3 \times 4 + 2 = 14$
- [ ] $3 \times 4 = 12$
::: solution
Multiply the tens digit first, $3 \times 4 = 12$, then add the carried $2$: $14$. So $36 \times 4 = 144$.
:::
:::

## Bigger numbers and zeros {#sec-bigger}

Short multiplication works for numbers with any number of digits. A zero digit is multiplied like any other: $0 \times 7 = 0$, but you must still add any carry.

::: example A zero in the middle {#ex-1305}
Work out $1305 \times 7$.
::: solution
$$
\begin{array}{ccccc}
 & 1 & 3 & 0 & 5 \\
\times & & & & 7 \\
 & {\scriptstyle 2} & & {\scriptstyle 3} & \\
\hline
 & 9 & 1 & 3 & 5
\end{array}
$$

**Ones:** $5 \times 7 = 35$. Write $5$, carry $3$.

**Tens:** $0 \times 7 = 0$, add the carried $3$: $3$. Write $3$. Nothing to carry.

**Hundreds:** $3 \times 7 = 21$. Write $1$, carry $2$.

**Thousands:** $1 \times 7 = 7$, add the carried $2$: $9$. Write $9$.

So $1305 \times 7 = 9135$.
:::
:::

::: example Estimate and check {#ex-estimate}
A bike shop sells $6$ bikes for £185 each. Estimate the total, then work it out.
::: solution
**Estimate:** £185 is about £200, and $200 \times 6 = 1200$. So the total is a little less than £1200.

**Work it out:**

$$
\begin{array}{ccccc}
 & & 1 & 8 & 5 \\
\times & & & & 6 \\
 & & {\scriptstyle 5} & {\scriptstyle 3} & \\
\hline
 & 1 & 1 & 1 & 0
\end{array}
$$

Ones: $5 \times 6 = 30$. Write $0$, carry $3$. Tens: $8 \times 6 = 48$, add $3$: $51$. Write $1$, carry $5$. Hundreds: $1 \times 6 = 6$, add $5$: $11$. Write $11$.

The total is £1110, a little less than £1200, just as the estimate said.
:::
:::

::: quiz
Which estimate is best for $398 \times 5$?
- [ ] $300 \times 5 = 1500$
- [x] $400 \times 5 = 2000$
- [ ] $398 + 5 = 403$
::: solution
$398$ is very close to $400$, so $400 \times 5 = 2000$ is a good estimate. The exact answer is $1990$.
:::
:::

::: history Napier's bones
In 1617 the Scottish mathematician John Napier described a set of rods, each with a times table written down it. To multiply $247$ by $6$, you lay the rods for $2$, $4$ and $7$ side by side, read across the row for $6$, and add the numbers you see diagonally. The rods do the times tables for you, but you still do the carrying, just as in short multiplication. They became known as **Napier's bones**, because some sets were made of bone or ivory.
:::

::: note For parents and teachers
Start with the partitioning method so the child sees why short multiplication works; move to the compact method once the link is clear. Rapid recall of the tables to $12 \times 12$ makes all the difference here. Watch for three mistakes: adding the carry before multiplying, forgetting the carry, and forgetting to write the last carry as a new digit on the left. Insist on an estimate first ("about $50 \times 6$"), so the child has a target for the answer.
:::

## Where this leads {#sec-leads}

Multiplying by a two- or three-digit number uses short multiplication several times: see [[written-methods/long-multiplication]]. The distributive law is also behind clever tricks like $99 \times 7 = 700 - 7$ ([[olympiad-calculation/clever-multiplying]]), and later behind expanding brackets in algebra ([[expressions-and-equations/expanding-brackets]]).

::: summary
- To multiply a big number, split it into hundreds, tens and ones and multiply each part.
- This is the **distributive law**: $(a + b) \times c = a \times c + b \times c$. An array split in two shows why.
- **Short multiplication** multiplies digit by digit, starting with the ones.
- If a column gives $10$ or more, write the ones digit and **carry** the tens.
- Multiply first, then add the carried digit.
- Estimate first, so you can spot a wrong answer.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-32 level=1 check="96"}
Work out $32 \times 3$.
::: solution
Ones: $2 \times 3 = 6$. Tens: $3 \times 3 = 9$. So $32 \times 3 = 96$.
:::
:::

::: exercise {#exr-54 level=1 check="108"}
Work out $54 \times 2$.
::: solution
Ones: $4 \times 2 = 8$. Tens: $5 \times 2 = 10$. Write $0$ in the tens and $1$ in the hundreds. So $54 \times 2 = 108$.
:::
:::

::: exercise {#exr-26 level=1 check="130"}
Work out $26 \times 5$.
::: solution
Ones: $6 \times 5 = 30$. Write $0$, carry $3$. Tens: $2 \times 5 = 10$, add $3$: $13$. So $26 \times 5 = 130$.
:::
:::

::: exercise {#exr-68 level=2 check="476"}
A minibus holds $68$ people when full. How many people do $7$ full minibuses hold?
::: solution
$68 \times 7$. Ones: $8 \times 7 = 56$. Write $6$, carry $5$. Tens: $6 \times 7 = 42$, add $5$: $47$. So $7$ minibuses hold $476$ people.

Estimate: $70 \times 7 = 490$, which is close.
:::
:::

::: exercise {#exr-309 level=2 check="1236"}
Work out $309 \times 4$.
::: solution
Ones: $9 \times 4 = 36$. Write $6$, carry $3$. Tens: $0 \times 4 = 0$, add $3$: $3$. Hundreds: $3 \times 4 = 12$. So $309 \times 4 = 1236$.
:::
:::

::: exercise {#exr-2417 level=2 check="19336"}
Work out $2417 \times 8$.
::: solution
Ones: $7 \times 8 = 56$. Write $6$, carry $5$.

Tens: $1 \times 8 = 8$, add $5$: $13$. Write $3$, carry $1$.

Hundreds: $4 \times 8 = 32$, add $1$: $33$. Write $3$, carry $3$.

Thousands: $2 \times 8 = 16$, add $3$: $19$.

So $2417 \times 8 = 19336$.
:::
:::

::: exercise {#exr-missing level=3 check="4"}
One digit is missing: $\square 7 \times 4 = 188$. What is it?
::: hint
Work out the ones column first and see what is carried.
:::
::: solution
Ones: $7 \times 4 = 28$. Write $8$, carry $2$.

The tens and hundreds of the answer make $18$, so $\square \times 4 + 2 = 18$. Then $\square \times 4 = 16$, so $\square = 4$.

Check: $47 \times 4 = 188$. ✓
:::
:::

::: exercise {#exr-142857 level=3 check="999999"}
Work out $142857 \times 7$. What do you notice?
::: hint
Go column by column from the ones, carrying as you go.
:::
::: solution
Ones: $7 \times 7 = 49$. Write $9$, carry $4$.

Tens: $5 \times 7 = 35$, add $4$: $39$. Write $9$, carry $3$.

Hundreds: $8 \times 7 = 56$, add $3$: $59$. Write $9$, carry $5$.

Thousands: $2 \times 7 = 14$, add $5$: $19$. Write $9$, carry $1$.

Ten thousands: $4 \times 7 = 28$, add $1$: $29$. Write $9$, carry $2$.

Hundred thousands: $1 \times 7 = 7$, add $2$: $9$.

So $142857 \times 7 = 999999$: every digit is $9$!
:::
:::

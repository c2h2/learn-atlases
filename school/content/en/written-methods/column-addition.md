A school library has $347$ storybooks and $285$ information books. How many books is that altogether? These numbers are too big to add comfortably in your head. Instead we write them one under the other and add them a column at a time. This is called **column addition**, and it works for numbers of any size: hundreds, thousands, even millions.

## Lining up the digits {#sec-lining-up}

::: definition Column addition {#def-column-addition}
In **column addition** we write the numbers one under the other, with the ones under the ones, the tens under the tens, the hundreds under the hundreds, and so on. Then we add each column, starting with the **ones** on the right.
:::

Each column holds one kind of thing. The ones column holds ones, the tens column holds tens. Adding a column is like adding apples to apples: we only add ones to ones and tens to tens.

::: example No carrying {#ex-no-carry}
Work out $324 + 152$.
::: solution
Write the numbers in columns, ones under ones:

$$
\begin{array}{cccc}
 & 3 & 2 & 4 \\
+ & 1 & 5 & 2 \\
\hline
 & 4 & 7 & 6
\end{array}
$$

Ones: $4 + 2 = 6$. Tens: $2 + 5 = 7$. Hundreds: $3 + 1 = 4$.

So $324 + 152 = 476$.
:::
:::

::: warning Line up the ones, not the first digits
When the numbers have different numbers of digits, line them up on the **right**. To add $345 + 42$, the $2$ goes under the $5$, not under the $3$. If you line up the first digits you add $4$ tens to $3$ hundreds, and you get $765$ instead of the right answer $387$.
:::

Squared paper helps: one digit in each square keeps the columns straight.

## Carrying {#sec-carrying}

Sometimes a column adds up to $10$ or more. A column can only hold one digit, so we must do something with the extra ten.

::: definition Carrying {#def-carry}
When the digits in a column add up to $10$ or more, we write the ones digit of that total in the answer and **carry** the tens to the next column on the left, where it is added in. The carried digit is written small, so we remember to add it.
:::

::: theorem Ten in one column makes one in the next {#thm-carry}
Ten ones make one ten, ten tens make one hundred, and ten hundreds make one thousand. So when a column adds up to $12$, we write $2$ in that column and carry $1$ to the next column.
:::

::: proof
Think of place-value blocks. Twelve ones are too many for the ones column. But $10$ of them can be swapped for one ten rod, leaving $2$ ones. The ten rod belongs in the tens column, so it is carried there. The number is the same, because $12$ ones $= 1$ ten $+ 2$ ones. The same swap works in every column: $10$ tens make $1$ hundred, and so on.
:::

::: widget placevalue
number: 347
places: 3
regroup: true
caption: This is 347. Add 285 to it: press + on the ones 5 times, on the tens 8 times and on the hundreds 2 times. Now there are too many ones and tens. Use the exchange buttons to swap 10 ones for 1 ten and 10 tens for 1 hundred. Do you get 632?
:::

::: example Two carries {#ex-two-carries}
How many books are in the library: $347 + 285$?
::: solution
$$
\begin{array}{cccc}
 & 3 & 4 & 7 \\
+ & 2 & 8 & 5 \\
 & {\scriptstyle 1} & {\scriptstyle 1} & \\
\hline
 & 6 & 3 & 2
\end{array}
$$

Ones: $7 + 5 = 12$. Write $2$ in the ones column and carry $1$ ten to the tens column.

Tens: $4 + 8 + 1 = 13$ (do not forget the carried $1$). Write $3$ and carry $1$ hundred.

Hundreds: $3 + 2 + 1 = 6$. Write $6$.

The library has $632$ books.
:::
:::

The small carried digits are written just above the line, under the column they are carried into.

::: example Four-digit numbers {#ex-four-digits}
Work out $2568 + 1475$.
::: solution
$$
\begin{array}{ccccc}
 & 2 & 5 & 6 & 8 \\
+ & 1 & 4 & 7 & 5 \\
 & {\scriptstyle 1} & {\scriptstyle 1} & {\scriptstyle 1} & \\
\hline
 & 4 & 0 & 4 & 3
\end{array}
$$

Ones: $8 + 5 = 13$. Write $3$, carry $1$.

Tens: $6 + 7 + 1 = 14$. Write $4$, carry $1$.

Hundreds: $5 + 4 + 1 = 10$. Write $0$, carry $1$.

Thousands: $2 + 1 + 1 = 4$. Write $4$.

So $2568 + 1475 = 4043$.
:::
:::

::: quiz
In $58 + 36$, the ones column gives $8 + 6 = 14$. What do you write in the ones column of the answer?
- [ ] $14$
- [x] $4$, and carry $1$ to the tens
- [ ] $1$, and carry $4$ to the tens
::: solution
$14$ is $1$ ten and $4$ ones. The $4$ ones stay in the ones column; the $1$ ten is carried. Then the tens are $5 + 3 + 1 = 9$, so $58 + 36 = 94$.
:::
:::

## Adding three or more numbers {#sec-three-numbers}

Column addition works for any number of numbers. A column can now add up to $20$ or more, and then we carry $2$.

::: example Carrying 2 {#ex-carry-2}
Three classes collect bottle tops: $456$, $378$ and $299$. How many altogether?
::: solution
$$
\begin{array}{ccccc}
 & & 4 & 5 & 6 \\
 & & 3 & 7 & 8 \\
+ & & 2 & 9 & 9 \\
 & {\scriptstyle 1} & {\scriptstyle 2} & {\scriptstyle 2} & \\
\hline
 & 1 & 1 & 3 & 3
\end{array}
$$

Ones: $6 + 8 + 9 = 23$. Write $3$, carry $2$.

Tens: $5 + 7 + 9 + 2 = 23$. Write $3$, carry $2$.

Hundreds: $4 + 3 + 2 + 2 = 11$. Write $1$, carry $1$ into the thousands.

Thousands: just the carried $1$.

Altogether there are $1133$ bottle tops.
:::
:::

## Checking your answer {#sec-checking}

A written method is quick, but one slip in one column gives a wrong answer. So always check.

::: theorem Order does not matter in adding {#thm-order}
You can add numbers in any order and get the same total. So $456 + 378 = 378 + 456$, and you can check a column addition by adding the numbers again in a different order.
:::

::: proof
Adding means putting things together. If you pour a bag of $456$ marbles and a bag of $378$ marbles into one box, it does not matter which bag you pour first: the box holds the same marbles.
:::

A second check is to **estimate**: round each number to make an easy sum before you start.

::: example Estimate first {#ex-estimate}
Before working out $347 + 285$, estimate the answer. Then compare with the answer $632$ from [[#ex-two-carries]].
::: solution
Round to the nearest ten: $347$ is about $350$ and $285$ is about $290$. So the answer is about $350 + 290 = 640$.

The written answer $632$ is close to $640$, so it is sensible. If we had got $532$ or $6302$, the estimate would tell us something went wrong.
:::
:::

::: application Adding money
Money can be added in columns too. A football costs £3.45 and a pump costs £2.78. In pence that is $345 + 278 = 623$ pence, which is £6.23. Line up the pounds under the pounds and the pence under the pence, just as you line up ones under ones.
:::

::: quiz
Ella works out $478 + 356$ and gets $724$. Which estimate shows that her answer is wrong?
- [x] $480 + 360 = 840$, which is far from $724$
- [ ] $400 + 300 = 700$, which is close to $724$
- [ ] $478 + 356$ is more than $100$
::: solution
Rounding to the nearest ten gives $480 + 360 = 840$. Ella's answer is more than $100$ too small, so she probably forgot a carried digit. The right answer is $834$. Rounding to the nearest hundred is too rough here: both numbers lose a lot.
:::
:::

::: history Where our column method comes from
Column addition only works because of **place value**: the same digit $3$ means $3$, $30$ or $300$ depending on its column. This idea, together with a sign for zero, came from India. Around the year 825 the scholar al-Khwarizmi, in Baghdad, wrote a book explaining calculation with the Indian numerals, and in 1202 Fibonacci's book *Liber Abaci* taught them to merchants in Europe. With Roman numerals, such as CCCXLVII for $347$, there are no columns to line up, so a written method like ours is impossible.
:::

::: note For parents and teachers
Before the written method, children should be confident adding two-digit numbers mentally and with place-value blocks; the carry is the written record of exchanging 10 ones for a ten. Squared paper (one digit per square) prevents most errors. The common mistakes are misaligned columns, writing the whole column total (such as 12) in the answer, and forgetting the carried digit. Ask the child to estimate first and to say each step aloud: "7 add 5 is 12, write 2, carry 1."
:::

## Where this leads {#sec-leads}

Subtraction in columns, with exchanging, is next: [[written-methods/column-subtraction]]. Carrying appears again in [[written-methods/short-multiplication]], and adding decimals in columns is in [[decimals-and-percentages/calculating-with-decimals]].

::: summary
- Write the numbers in columns: ones under ones, tens under tens. Line them up on the right.
- Add the columns from right to left, starting with the ones.
- If a column makes $10$ or more, write the ones digit and **carry** the tens to the next column.
- The carry works because $10$ ones make $1$ ten, $10$ tens make $1$ hundred, and so on.
- With three or more numbers you may need to carry $2$ or more.
- Check by estimating, and by adding in a different order.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-no-carry level=1 check="777"}
Work out $213 + 564$.
::: solution
Ones: $3 + 4 = 7$. Tens: $1 + 6 = 7$. Hundreds: $2 + 5 = 7$. So the answer is $777$.
:::
:::

::: exercise {#exr-two-digit level=1 check="84"}
Work out $46 + 38$ in columns.
::: solution
Ones: $6 + 8 = 14$. Write $4$, carry $1$. Tens: $4 + 3 + 1 = 8$. So $46 + 38 = 84$.
:::
:::

::: exercise {#exr-one-carry level=1 check="473"}
Work out $325 + 148$.
::: solution
Ones: $5 + 8 = 13$. Write $3$, carry $1$. Tens: $2 + 4 + 1 = 7$. Hundreds: $3 + 1 = 4$. So $325 + 148 = 473$.
:::
:::

::: exercise {#exr-two-carries level=2 check="932"}
Work out $678 + 254$.
::: solution
$$
\begin{array}{cccc}
 & 6 & 7 & 8 \\
+ & 2 & 5 & 4 \\
 & {\scriptstyle 1} & {\scriptstyle 1} & \\
\hline
 & 9 & 3 & 2
\end{array}
$$

Ones: $8 + 4 = 12$, write $2$, carry $1$. Tens: $7 + 5 + 1 = 13$, write $3$, carry $1$. Hundreds: $6 + 2 + 1 = 9$. So the answer is $932$.
:::
:::

::: exercise {#exr-four-digit level=2 check="6245"}
Work out $3456 + 2789$.
::: solution
Ones: $6 + 9 = 15$, write $5$, carry $1$. Tens: $5 + 8 + 1 = 14$, write $4$, carry $1$. Hundreds: $4 + 7 + 1 = 12$, write $2$, carry $1$. Thousands: $3 + 2 + 1 = 6$. So the answer is $6245$.

Check by estimating: $3500 + 2800 = 6300$, which is close.
:::
:::

::: exercise {#exr-three-numbers level=2 check="750"}
A farm shop sells $125$ eggs on Monday, $250$ on Tuesday and $375$ on Wednesday. How many eggs is that altogether?
::: solution
Ones: $5 + 0 + 5 = 10$, write $0$, carry $1$. Tens: $2 + 5 + 7 + 1 = 15$, write $5$, carry $1$. Hundreds: $1 + 2 + 3 + 1 = 7$. Altogether $750$ eggs.
:::
:::

::: exercise {#exr-missing level=3 check="4"}
One digit is missing: $4\square 7 + 256 = 703$. What is the missing digit?
::: hint
Work out the ones column first. Is there a carry into the tens?
:::
::: solution
Ones: $7 + 6 = 13$, so the answer has $3$ in the ones (it does) and $1$ is carried.

Tens: $\square + 5 + 1$ must end in $0$, because the answer has $0$ tens. So $\square + 6 = 10$, which gives $\square = 4$, and $1$ is carried.

Hundreds: $4 + 2 + 1 = 7$. ✓ So the number is $447$, and $447 + 256 = 703$.
:::
:::

::: exercise {#exr-largest level=3 check="1173"}
Use each of the digits $1, 2, 3, 4, 5, 6$ once to make two three-digit numbers. What is the largest total you can make by adding them?
::: hint
A digit in the hundreds column is worth $100$ times as much as in the ones column. Where should the biggest digits go?
:::
::: solution
The hundreds digits count most, so put the two biggest digits, $6$ and $5$, in the hundreds. Put $4$ and $3$ in the tens and $2$ and $1$ in the ones. For example $642 + 531$:

Ones: $2 + 1 = 3$. Tens: $4 + 3 = 7$. Hundreds: $6 + 5 = 11$. So the total is $1173$.

Any other choice moves a bigger digit to a column where it is worth less, so $1173$ is the largest. (Swapping digits within the same column, as in $631 + 542$, gives the same total.)
:::
:::

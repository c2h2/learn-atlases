Ruby buys a book for £$3.45$ and a magazine for £$2.70$. How much does she spend? How much change does she get from £$10$? If she buys four notebooks at £$1.35$ each, what do they cost? Every day people add, subtract, multiply and divide decimals, mostly with money and measures. The good news: the written methods you already know for whole numbers work for decimals too. The one new thing is to keep the decimal point in the right place.

## Adding and subtracting decimals {#sec-add-subtract}

In column addition, ones go under ones and tens under tens. With decimals, tenths must go under tenths and hundredths under hundredths. The easy way to make that happen is to line up the decimal points.

::: theorem Adding and subtracting decimals {#thm-add}
To add or subtract decimals in columns, write the numbers so that the **decimal points are in a line**. Fill any empty places at the end with zeros. Then add or subtract as with whole numbers, and put the decimal point in the answer straight below the others.
:::

::: proof
Lining up the decimal points puts every digit under a digit of the same place value: tenths under tenths, ones under ones. Then we are adding tenths to tenths and hundredths to hundredths, just as we add ones to ones. Exchanging works in the same way, because $10$ hundredths make $1$ tenth and $10$ tenths make $1$ one ([[decimals-and-percentages/tenths-and-hundredths#thm-ten-times]]). The zeros we write at the end do not change the numbers ([[decimals-and-percentages/comparing-and-rounding-decimals#thm-zeros]]).
:::

::: example Adding money {#ex-add}
Ruby spends £$3.45$ and £$2.70$. How much is that altogether?
::: solution
Line up the decimal points:

$$
\begin{array}{r}
3.45 \\
+\;2.70 \\
\hline
6.15 \\
\hline
\end{array}
$$

**Hundredths:** $5 + 0 = 5$.

**Tenths:** $4 + 7 = 11$ tenths. That is $1$ one and $1$ tenth: write $1$ in the tenths and carry $1$ into the ones.

**Ones:** $3 + 2 + 1 = 6$.

Ruby spends £$6.15$. Estimate to check: about £$3.50 + £3$ is about £$6.50$, which is close.
:::
:::

::: example Subtracting from a whole number {#ex-subtract}
A ribbon is $5$ m long. Tom cuts off $1.36$ m. How much is left?
::: solution
Write $5$ as $5.00$ so that both numbers have two decimal places, and line up the points:

$$
\begin{array}{r}
5.00 \\
-\;1.36 \\
\hline
3.64 \\
\hline
\end{array}
$$

**Hundredths:** $0 - 6$ does not go. There are no tenths to exchange either, so exchange $1$ one for $10$ tenths, and then $1$ of those tenths for $10$ hundredths. Now there are $4$ ones, $9$ tenths and $10$ hundredths.

**Hundredths:** $10 - 6 = 4$. **Tenths:** $9 - 3 = 6$. **Ones:** $4 - 1 = 3$.

There are $3.64$ m left. Check by adding: $3.64 + 1.36 = 5.00$. ✓
:::
:::

::: warning Line up the points, not the right-hand ends
To work out $4.6 + 2.35$, it is wrong to write the numbers lined up on the right as for whole numbers. That puts the $6$ tenths under the $5$ hundredths and gives the nonsense answer $2.81$. Line up the decimal points instead: $4.60 + 2.35 = 6.95$.
:::

::: widget numberline
range: 2, 5
step: 0.1
format: decimal
start: 2.6
jumps: +1; +0.3; -0.5
stepwise: true
caption: Start at $2.6$. Add $1$, then add $0.3$, then take away $0.5$, one hop at a time. Where do you land? Check: $2.6 + 1.3 - 0.5 = 3.4$.
:::

## Multiplying and dividing by 10, 100 and 1000 {#sec-ten}

In [[place-value/multiplying-by-10-100-1000]] the digits moved left when we multiplied by $10$ and right when we divided. Decimals follow exactly the same rule.

::: theorem Digits move, the point stays {#thm-ten}
Multiplying by $10$, $100$ or $1000$ moves every digit $1$, $2$ or $3$ places to the **left**. Dividing by $10$, $100$ or $1000$ moves every digit $1$, $2$ or $3$ places to the **right**. Empty places between the digits and the point are filled with zeros.
:::

::: proof
Multiplying by $10$ turns every hundredth into a tenth, every tenth into a one, every one into a ten, because each place is worth ten times the place to its right. So each digit now sits one place further to the left. Multiplying by $100$ is multiplying by $10$ twice, so the digits move two places. Dividing undoes multiplying, so the digits move back to the right.
:::

::: example Moving digits {#ex-ten}
Work out (a) $2.36 \times 10$; (b) $0.45 \times 100$; (c) $3.2 \div 10$; (d) $6 \div 100$.
::: solution
(a) Every digit moves one place left: the $2$ to the tens, the $3$ to the ones, the $6$ to the tenths. $23.6$.

(b) Every digit moves two places left: the $4$ to the tens, the $5$ to the ones. $45$.

(c) Every digit moves one place right: the $3$ to the tenths, the $2$ to the hundredths. A $0$ fills the ones place: $0.32$.

(d) The $6$ moves two places right, to the hundredths: $0.06$.
:::
:::

## Multiplying a decimal by a whole number {#sec-multiply}

$0.3 \times 4$ means four lots of $3$ tenths. That is $12$ tenths, and $12$ tenths are $1.2$. Thinking in tenths or hundredths turns a decimal question into a whole-number question.

::: theorem Multiplying a decimal by a whole number {#thm-multiply}
To multiply a decimal by a whole number, multiply as if there were no decimal point. Then put the point back so that the answer has the **same number of decimal places** as the decimal you started with.
:::

::: proof
A number with two decimal places counts hundredths: $1.35$ is $135$ hundredths. Four lots of $135$ hundredths are $135 \times 4 = 540$ hundredths, and $540$ hundredths is $5.40$. Taking away the point counts in hundredths; putting it back two places from the right turns the hundredths back into a decimal. The same works with tenths and one decimal place.
:::

::: example Notebooks {#ex-multiply}
A notebook costs £$1.35$. How much do $4$ notebooks cost?
::: solution
Estimate first: £$1.35$ is a bit more than £$1$, so $4$ notebooks cost a bit more than £$4$.

Without the point: $135 \times 4$.

$$
135 \times 4 = 100 \times 4 + 30 \times 4 + 5 \times 4 = 400 + 120 + 20 = 540.
$$

£$1.35$ has two decimal places, so the answer has two decimal places too: $5.40$. Four notebooks cost £$5.40$. That fits the estimate.
:::
:::

::: widget numberline
range: 0, 2
step: 0.1
format: decimal
start: 0
jumps: +0.3; +0.3; +0.3; +0.3
stepwise: true
caption: Four hops of $0.3$: this is $0.3 \times 4$. Count the tenths as you go. Where do you land? Is it the same as $3 \times 4 = 12$ tenths?
:::

::: quiz
What is $0.6 \times 3$?
- [ ] $0.18$
- [x] $1.8$
- [ ] $18$
- [ ] $0.9$
::: solution
$6$ tenths times $3$ is $18$ tenths, and $18$ tenths is $1$ whole and $8$ tenths: $1.8$. (The answer $0.18$ puts the point in the wrong place: it is far less than $0.6$.)
:::
:::

## Dividing a decimal by a whole number {#sec-divide}

Short division works for decimals too. Put the decimal point in the answer straight above the point in the number you are dividing.

::: theorem Dividing a decimal by a whole number {#thm-divide}
To divide a decimal by a whole number with short division, write the decimal point of the answer directly above the decimal point of the number being divided, and divide place by place as usual. If there is a remainder at the end, write zeros after the last digit and keep dividing.
:::

::: proof
Short division shares out the biggest places first. Whatever is left over in the ones is exchanged into tenths, and what is left in the tenths into hundredths, because $1$ one is $10$ tenths and $1$ tenth is $10$ hundredths. So the tenths of the answer come from the tenths of the number, and the point stays in the same column. Writing extra zeros at the end does not change the number, so we can keep exchanging until nothing is left.
:::

::: example Sharing a length {#ex-divide}
An $8.4$ m plank is cut into $3$ equal pieces. How long is each piece?
::: solution
$$
\begin{array}{r}
2.\phantom{{}^{2}}8 \\
3\,\overline{\smash{)}\,8.{}^{2}4}
\end{array}
$$

**Ones:** $8 \div 3 = 2$ remainder $2$. Write $2$ above the $8$, and the point above the point.

**Exchange:** $2$ ones are $20$ tenths. With the $4$ tenths that makes $24$ tenths.

**Tenths:** $24 \div 3 = 8$.

Each piece is $2.8$ m long. Check: $2.8 \times 3 = 8.4$. ✓
:::
:::

::: example A decimal answer {#ex-remainder}
$7$ litres of juice are shared equally into $4$ jugs. How much is in each jug?
::: solution
Write $7$ as $7.00$ so there are places to exchange into.

**Ones:** $7 \div 4 = 1$ remainder $3$.

**Tenths:** $3$ ones are $30$ tenths. $30 \div 4 = 7$ remainder $2$.

**Hundredths:** $2$ tenths are $20$ hundredths. $20 \div 4 = 5$.

So $7 \div 4 = 1.75$. Each jug holds $1.75$ litres. Check: $1.75 \times 4 = 7$. ✓
:::
:::

::: application Change from a note
Ruby pays for $3$ notebooks at £$1.25$ each with a £$5$ note. The notebooks cost $3 \times £1.25 = £3.75$ (because $125 \times 3 = 375$). Her change is $£5.00 - £3.75 = £1.25$. Shop assistants often count up instead: from £$3.75$ add $25$p to reach £$4$, then £$1$ to reach £$5$, which is £$1.25$ in all.
:::

::: history Calculating like whole numbers
In 1585 Simon Stevin's *De Thiende* ("The Tenth") made exactly the point of this lesson: with tenths and hundredths, adding, subtracting, multiplying and dividing follow the same rules as for whole numbers. Long before, in 1427, the astronomer Jamshid al-Kashi in Samarkand had explained calculating with decimal fractions in his book *The Key to Arithmetic*.
:::

::: note For parents and teachers
Encourage an estimate before every calculation: it catches a misplaced point at once ($1.35 \times 4$ cannot be $54$ or $0.54$). Shopping lists, recipes and measuring are good practice at home. Expect children to line numbers up on the right instead of at the point, and to forget to exchange across the decimal point in subtraction such as $5 - 1.36$. Writing the missing zeros ($5.00$) helps.
:::

## Where this leads {#sec-leads}

Multiplying a decimal by a decimal, such as $0.3 \times 0.2 = 0.06$, follows the same idea of counting decimal places; it comes up again with standard form in [[integers-and-powers/standard-form]]. Money calculations continue in [[measurement/money-problems]], and decimals of amounts lead straight to [[decimals-and-percentages/percentages]].

::: summary
- To add or subtract decimals, line up the decimal points and fill empty places with zeros.
- Exchanging works across the point: $1$ one is $10$ tenths, $1$ tenth is $10$ hundredths.
- Multiplying by $10$, $100$, $1000$ moves digits left; dividing moves them right.
- To multiply a decimal by a whole number, multiply without the point, then give the answer the same number of decimal places.
- In short division, put the answer's point above the point; write extra zeros to keep dividing.
- Estimate first to check that the point is in the right place.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-add level=1 check="7.1"}
Work out $4.6 + 2.5$.
::: solution
Tenths: $6 + 5 = 11$ tenths, which is $1$ one and $1$ tenth. Write $1$, carry $1$. Ones: $4 + 2 + 1 = 7$. The answer is $7.1$.
:::
:::

::: exercise {#exr-times-100 level=1 check="308"}
Work out $3.08 \times 100$.
::: solution
Every digit moves two places left: the $3$ to the hundreds, the $0$ to the tens, the $8$ to the ones. $308$.
:::
:::

::: exercise {#exr-times-3 level=1 check="7.2"}
Work out $2.4 \times 3$.
::: solution
Without the point: $24 \times 3 = 72$. $2.4$ has one decimal place, so the answer is $7.2$.
:::
:::

::: exercise {#exr-subtract level=2 check="2.45"}
Work out $6.2 - 3.75$.
::: solution
Write $6.2$ as $6.20$. Hundredths: $0 - 5$ does not go; exchange $1$ tenth for $10$ hundredths: $10 - 5 = 5$. Tenths: now $1 - 7$ does not go; exchange $1$ one for $10$ tenths: $11 - 7 = 4$. Ones: $5 - 3 = 2$. The answer is $2.45$.

Check: $2.45 + 3.75 = 6.20$. ✓
:::
:::

::: exercise {#exr-divide level=2 check="2.4"}
Work out $9.6 \div 4$.
::: solution
Ones: $9 \div 4 = 2$ remainder $1$. Put the point above the point. Exchange: $1$ one is $10$ tenths, plus $6$ tenths makes $16$ tenths. Tenths: $16 \div 4 = 4$. The answer is $2.4$.
:::
:::

::: exercise {#exr-change level=2 check="6.54"}
A toy costs £$3.46$. How much change do you get from £$10$?
::: solution
Write £$10$ as £$10.00$: $10.00 - 3.46 = 6.54$. Or count up: from £$3.46$ add $4$p to reach £$3.50$, $50$p to reach £$4$, then £$6$ to reach £$10$. That is £$6 + 0.50 + 0.04 = £6.54$.
:::
:::

::: exercise {#exr-cartons level=2 check="7.5"}
A carton holds $1.25$ litres of milk. How many litres are in $6$ cartons?
::: solution
Without the point: $125 \times 6 = 750$. $1.25$ has two decimal places, so the answer is $7.50$: $7.5$ litres.
:::
:::

::: exercise {#exr-pencils level=3 check="5.95"}
$4$ pencils cost £$3.40$. How much do $7$ of the same pencils cost?
::: hint
First find the cost of one pencil.
:::
::: solution
One pencil: $3.40 \div 4$. Ones: $3 \div 4 = 0$ remainder $3$; $30$ tenths $+ 4$ tenths $= 34$ tenths; $34 \div 4 = 8$ remainder $2$; $20$ hundredths $\div 4 = 5$. One pencil costs £$0.85$.

Seven pencils: $85 \times 7 = 595$, so £$5.95$.
:::
:::

::: exercise {#exr-nine-quarters level=3 check="2.25"}
Work out $9 \div 4$ as a decimal.
::: hint
Write $9$ as $9.00$ and keep dividing.
:::
::: solution
Ones: $9 \div 4 = 2$ remainder $1$. Tenths: $10 \div 4 = 2$ remainder $2$. Hundredths: $20 \div 4 = 5$. So $9 \div 4 = 2.25$.

Check: $2.25 \times 4 = 9$. ✓
:::
:::

::: exercise {#exr-missing level=3 check="2.33"}
Fill in the missing number: $2.7 + \square = 5.03$.
::: hint
The missing number is $5.03 - 2.7$. Line up the points.
:::
::: solution
$5.03 - 2.70$. Hundredths: $3 - 0 = 3$. Tenths: $0 - 7$ does not go; exchange $1$ one for $10$ tenths: $10 - 7 = 3$. Ones: $4 - 2 = 2$. The missing number is $2.33$.

Check: $2.7 + 2.33 = 5.03$. ✓
:::
:::

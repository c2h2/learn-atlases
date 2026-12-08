A ribbon is longer than 1 metre but shorter than 2 metres. How can we write its length exactly? A drink costs more than £1 but less than £2. How do we write its price? Whole numbers are not enough: we need numbers that sit *between* the whole numbers. In this lesson we cut one whole into ten equal parts, and then into a hundred, and learn to write these parts with a **decimal point**.

## Tenths {#sec-tenths}

Take a metre stick and cut it into $10$ equal pieces. Each piece is $10$ cm long. Each piece is one **tenth** of the metre.

::: definition Tenth {#def-tenth}
When one whole is split into $10$ equal parts, each part is a **tenth**. As a fraction, one tenth is $\frac{1}{10}$. As a **decimal**, it is written $0.1$, which we read as "nought point one" or "zero point one".
:::

The dot in $0.1$ is the **decimal point**. It separates the whole numbers on its left from the parts of a whole on its right. The $0$ in front tells us there are no whole ones.

Two tenths are $\frac{2}{10} = 0.2$, three tenths are $\frac{3}{10} = 0.3$, and so on. Ten tenths make one whole: $\frac{10}{10} = 1$.

::: widget numberline
range: 0, 1
step: 0.1
format: decimal
points: 0.3; 0.7
drag: 0.5
caption: The line from $0$ to $1$ is cut into ten equal steps, so each step is one tenth. Drag the point and read its value. Where is $0.3$? How many tenths make $1$?
:::

### Going past one

We can keep counting in tenths after $1$: $0.8, 0.9, 1, 1.1, 1.2, 1.3, \ldots$ The number $1.3$ means $1$ whole and $3$ tenths. A ribbon $1.3$ m long is one metre and three tenths of a metre, which is $1$ m $30$ cm.

::: example Writing tenths as decimals {#ex-tenths}
Write as decimals: (a) $\frac{7}{10}$; (b) $4$ wholes and $6$ tenths; (c) $\frac{23}{10}$.
::: solution
(a) $7$ tenths and no wholes: $0.7$.

(b) The $4$ goes before the decimal point and the $6$ tenths after it: $4.6$.

(c) $23$ tenths is $20$ tenths and $3$ tenths. Ten tenths make $1$, so $20$ tenths make $2$. That leaves $3$ tenths: $\frac{23}{10} = 2.3$.
:::
:::

::: quiz
Which decimal is the same as $\frac{9}{10}$?
- [ ] $9.0$
- [x] $0.9$
- [ ] $0.09$
- [ ] $9.10$
::: solution
Nine tenths and no wholes: $0$ before the point and $9$ in the tenths place, $0.9$.
:::
:::

## Hundredths {#sec-hundredths}

Now cut each tenth into $10$ equal pieces again. The whole is now in $10 \times 10 = 100$ equal pieces.

::: definition Hundredth {#def-hundredth}
When one whole is split into $100$ equal parts, each part is a **hundredth**. As a fraction, one hundredth is $\frac{1}{100}$. As a decimal, it is written $0.01$.
:::

A hundred square shows this well. The whole square is $1$. Each row of ten small squares is one tenth. Each small square is one hundredth.

::: widget array
rows: 10
cols: 10
max: 10
split: 3
steppers: false
rotate: false
caption: The whole grid is one whole, cut into $100$ dots. Each row is one tenth and each dot is one hundredth. Move the split line: $3$ rows above it are $3$ tenths, which is also $30$ hundredths. How many hundredths are in $7$ rows?
:::

Look at the grid: $1$ row is $10$ dots, so

$$
0.1 = \frac{1}{10} = \frac{10}{100} = 0.10.
$$

So one tenth is the same as ten hundredths, just as one ten is the same as ten ones.

::: example Hundredths in money {#ex-money}
A pound is $100$ pence, so one penny is one hundredth of a pound. Write (a) $7$p, (b) $45$p and (c) $3$ pounds and $8$ pence in pounds.
::: solution
(a) $7$p is $7$ hundredths of a pound: £$0.07$. The tenths place holds a $0$, because there are no ten-pence parts.

(b) $45$p is $45$ hundredths: $4$ tenths and $5$ hundredths, so £$0.45$. (A ten-pence coin is one tenth of a pound.)

(c) $3$ pounds before the point, then $8$ hundredths: £$3.08$.
:::
:::

::: warning Do not lose the zero
$7$ hundredths is $0.07$, not $0.7$. The number $0.7$ means $7$ tenths, which is ten times as much. When there are no tenths, write a $0$ in the tenths place to hold the $7$ in the hundredths place. In the same way £$3.08$ is three pounds and eight pence, but £$3.8$ is three pounds and eighty pence.
:::

## Decimal place value {#sec-place-value}

Decimals carry on the place-value pattern of whole numbers to the right of the ones.

| Tens | Ones | . | tenths | hundredths |
|---|---|---|---|---|
| $1$ | $4$ | . | $3$ | $6$ |

The number $14.36$ is $1$ ten, $4$ ones, $3$ tenths and $6$ hundredths:

$$
14.36 = 10 + 4 + 0.3 + 0.06.
$$

::: theorem Each place is ten times the place to its right {#thm-ten-times}
In a decimal, as in a whole number, each place is worth $10$ times the place on its right: $10$ hundredths make $1$ tenth, $10$ tenths make $1$ one, $10$ ones make $1$ ten.
:::

::: proof
Cutting one whole into $10$ equal parts gives tenths, so $10$ tenths make the whole $1$ again. Cutting each tenth into $10$ equal parts gives hundredths, so $10$ hundredths fill one tenth. On the hundred square, a row of $10$ small squares is exactly one tenth. The same "ten of these make one of those" rule holds for every pair of neighbouring places.
:::

::: example What is each digit worth? {#ex-digit-value}
What is the value of each digit in $5.27$? Write $5.27$ as a fraction.
::: solution
The $5$ is in the ones place: it is worth $5$. The $2$ is in the tenths place: it is worth $0.2$, or $\frac{2}{10}$. The $7$ is in the hundredths place: it is worth $0.07$, or $\frac{7}{100}$.

So $5.27 = 5 + 0.2 + 0.07$. The $2$ tenths are $20$ hundredths, so after the $5$ wholes there are $20 + 7 = 27$ hundredths: $5.27 = 5\frac{27}{100}$.
:::
:::

::: widget placevalue
number: 236
places: 3
caption: Pretend the big flat is one whole. Then a rod is one tenth and a small cube is one hundredth, so the blocks show $2.36$. Add a rod: which decimal do you get now? Make $1.05$, then $3.4$.
:::

## Dividing by 10 and 100 {#sec-dividing}

In [[place-value/multiplying-by-10-100-1000]] we saw that dividing by $10$ moves every digit one place to the right. Now the digits can move past the ones place into the tenths and hundredths.

::: theorem Dividing by 10 and 100 makes tenths and hundredths {#thm-divide}
When a number is divided by $10$, every digit moves one place to the right; when it is divided by $100$, two places. A digit that leaves the ones place becomes tenths, then hundredths. For example $7 \div 10 = 0.7$, $7 \div 100 = 0.07$ and $45 \div 10 = 4.5$.
:::

::: proof
Share $7$ whole pizzas equally between $10$ people. Cut every pizza into tenths: that makes $70$ tenths, and each person gets $7$ of them. So each person gets $7$ tenths, $0.7$. If $7$ pizzas are shared between $100$ people, cut every pizza into hundredths: $700$ hundredths, and each person gets $7$ hundredths, $0.07$.
:::

::: example Moving the digits {#ex-divide}
Work out (a) $38 \div 10$; (b) $38 \div 100$; (c) $250 \div 100$.
::: solution
(a) The $3$ moves from the tens to the ones and the $8$ from the ones to the tenths: $3.8$.

(b) Each digit moves two places: the $3$ goes to the tenths and the $8$ to the hundredths: $0.38$.

(c) The $2$ moves from the hundreds to the ones, the $5$ to the tenths and the $0$ to the hundredths: $2.50$, which we write as $2.5$.
:::
:::

::: quiz
What is the $6$ worth in $3.46$?
- [ ] $6$
- [ ] $0.6$
- [x] $0.06$
- [ ] $60$
::: solution
The $6$ is two places to the right of the decimal point, in the hundredths place, so it is worth $6$ hundredths: $0.06$.
:::
:::

::: application Decimals in measures
Lengths are often written as decimals of a metre. Since $1$ m $= 100$ cm, one centimetre is one hundredth of a metre. A child who is $1.32$ m tall is $1$ metre and $32$ centimetres tall. A long jump of $2.6$ m is $2$ metres and $6$ tenths of a metre, which is $2$ m $60$ cm.
:::

::: history The Tenth
People in China, India and the Islamic world calculated with tenths and hundredths long ago. In Europe the idea spread after 1585, when Simon Stevin, a mathematician and engineer from Bruges, wrote a short booklet called *De Thiende* ("The Tenth"). He showed that tenths, hundredths and thousandths can be added, subtracted, multiplied and divided with the same rules as whole numbers. Stevin did not use a decimal point: he wrote little circled numbers after each digit to show its place. The point came into use some years later.
:::

::: note For parents and teachers
Money and metre sticks make decimals real: £$2.45$ is two pounds, four ten-pence coins and five pennies, and $1.45$ m is one metre and $45$ centimetres. Ask children to read decimals by place ("three point four six", not "three point forty-six") and to say what each digit is worth. The most common mistakes are writing $7$ hundredths as $0.7$ and thinking that the decimal point separates two whole numbers. The next lesson compares and rounds decimals.
:::

## Where this leads {#sec-leads}

Next we compare and order decimals and round them in [[decimals-and-percentages/comparing-and-rounding-decimals]], and then add, subtract, multiply and divide them in [[decimals-and-percentages/calculating-with-decimals]]. Hundredths have another name, per cent, which is the topic of [[decimals-and-percentages/percentages]]. For more on fractions such as $\frac{7}{10}$ see [[fractions/what-is-a-fraction]].

::: summary
- A **tenth** is one of $10$ equal parts of a whole: $\frac{1}{10} = 0.1$.
- A **hundredth** is one of $100$ equal parts of a whole: $\frac{1}{100} = 0.01$.
- The **decimal point** separates the whole numbers from the parts of a whole.
- After the point come the tenths place, then the hundredths place.
- Each place is worth $10$ times the place to its right: $10$ hundredths make a tenth, $10$ tenths make one.
- Dividing by $10$ or $100$ moves the digits one or two places right, into the tenths and hundredths.
- Use a $0$ to hold an empty place: $7$ hundredths is $0.07$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-seven-tenths level=1 check="0.7"}
Write $\frac{7}{10}$ as a decimal.
::: solution
Seven tenths and no wholes: $0.7$.
:::
:::

::: exercise {#exr-hundredths level=1 check="0.23"}
Write $\frac{23}{100}$ as a decimal.
::: solution
$23$ hundredths is $2$ tenths and $3$ hundredths: $0.23$.
:::
:::

::: exercise {#exr-digit level=1 check="0.6"}
What is the digit $6$ worth in $4.62$? Write your answer as a decimal.
::: solution
The $6$ is in the tenths place, so it is worth $6$ tenths: $0.6$.
:::
:::

::: exercise {#exr-expanded level=2 check="3.48"}
Write $3 + 0.4 + 0.08$ as one decimal.
::: solution
$3$ ones, $4$ tenths and $8$ hundredths: $3.48$.
:::
:::

::: exercise {#exr-pence level=2 check="0.35"}
How many pounds is $35$p? Write it as a decimal.
::: solution
One penny is one hundredth of a pound, so $35$p is $35$ hundredths of a pound: £$0.35$.
:::
:::

::: exercise {#exr-divide level=2 check="3.7"}
Work out $37 \div 10$.
::: solution
Every digit moves one place to the right: the $3$ goes from the tens to the ones and the $7$ from the ones to the tenths. $37 \div 10 = 3.7$.
:::
:::

::: exercise {#exr-cm level=2 check="1.05"}
A plant is $1$ m $5$ cm tall. Write its height in metres as a decimal.
::: solution
$5$ cm is $5$ hundredths of a metre, $0.05$ m. The tenths place is empty, so it holds a $0$. The height is $1.05$ m.
:::
:::

::: exercise {#exr-count-hundredths level=3 check="240"}
How many hundredths are there in $2.4$ altogether?
::: hint
How many hundredths are in one whole? In one tenth?
:::
::: solution
One whole is $100$ hundredths, so $2$ wholes are $200$ hundredths. One tenth is $10$ hundredths, so $4$ tenths are $40$ hundredths. Altogether $200 + 40 = 240$ hundredths.

Check: $240 \div 100 = 2.4$.
:::
:::

::: exercise {#exr-mystery level=3 check="3.52"}
I am a number with $3$ ones, $2$ hundredths and $5$ tenths, and no tens. Which number am I?
::: hint
Put each digit in its place: ones, then tenths, then hundredths. The order in the question is not the order of the places.
:::
::: solution
Ones: $3$. Tenths: $5$. Hundredths: $2$. The number is $3.52$.
:::
:::

::: exercise {#exr-gap level=3 check="0.03"}
Fill in the missing number: $0.47 + \square = 0.5$.
::: hint
Count on in hundredths. How many hundredths is $0.5$?
:::
::: solution
$0.47$ is $47$ hundredths and $0.5$ is $5$ tenths, which is $50$ hundredths. From $47$ to $50$ is $3$ hundredths, so the missing number is $0.03$.
:::
:::

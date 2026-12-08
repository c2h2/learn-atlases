Three children run a race. Mia's time is $9.8$ seconds, Leo's is $9.75$ seconds and Sam's is $10.1$ seconds. Who won? Leo's time has the most digits, but that does not make it the longest time. In this lesson we learn how to compare decimals properly, how to put them in order, and how to round them to make them shorter and easier to use.

## Comparing decimals {#sec-comparing}

To compare whole numbers we look at the biggest place first. Decimals work in the same way, as long as we line up the places, and that means lining up the **decimal points**.

::: theorem Comparing decimals {#thm-compare}
To compare two decimals, line up their decimal points. Then compare the digits place by place, starting from the left. The first place where the digits are different decides: the number with the larger digit there is the larger number.
:::

::: proof
Each place is worth ten times the place to its right ([[decimals-and-percentages/tenths-and-hundredths#thm-ten-times]]). So one more in a place is worth more than anything that the places to its right can hold. For example, $0.1$ is $10$ hundredths, but the hundredths place can hold at most $9$ hundredths. So if one number has more tenths, it is bigger, whatever its hundredths are.
:::

::: example Who won the race? {#ex-race}
Put the times $9.8$ s, $9.75$ s and $10.1$ s in order, shortest first.
::: solution
Line up the decimal points:

| | Tens | Ones | . | tenths | hundredths |
|---|---|---|---|---|---|
| Mia | | $9$ | . | $8$ | |
| Leo | | $9$ | . | $7$ | $5$ |
| Sam | $1$ | $0$ | . | $1$ | |

Sam's time has a ten, so it is the longest. Mia and Leo both have $9$ ones. In the tenths, Leo has $7$ and Mia has $8$, so Leo's time is shorter.

In order, shortest first: $9.75$ s, $9.8$ s, $10.1$ s. Leo won.
:::
:::

::: warning Longer is not bigger
Many people think $0.12$ is bigger than $0.5$ "because $12$ is bigger than $5$". But $0.5$ is $5$ tenths, and $0.12$ is only $1$ tenth and $2$ hundredths. Compare the tenths first: $5 > 1$, so $0.5 > 0.12$. With money it is clear: £$0.50$ is fifty pence and £$0.12$ is twelve pence.
:::

## Zeros at the end {#sec-zeros}

The race table had gaps. It helps to fill them with zeros.

::: theorem Zeros at the end do not change a decimal {#thm-zeros}
Writing a zero at the end of a decimal, after the decimal point, does not change its value: $0.5 = 0.50$ and $3 = 3.0 = 3.00$.
:::

::: proof
$0.5$ is $5$ tenths. Each tenth is $10$ hundredths, so $5$ tenths are $50$ hundredths, which is written $0.50$. Adding the $0$ only says "and no hundredths", which changes nothing. In money, £$0.5$ and £$0.50$ are both fifty pence.
:::

This gives a neat way to compare: give every number the same number of decimal places. Then $0.5$ and $0.12$ become $0.50$ and $0.12$, that is $50$ hundredths and $12$ hundredths, and $50 > 12$.

::: warning Zeros in the middle do matter
A zero at the *end* after the point can be added or dropped. A zero in the *middle* cannot: $2.05$ and $2.5$ are different numbers. $2.05$ has $0$ tenths and $5$ hundredths, while $2.5$ has $5$ tenths.
:::

::: example Ordering decimals {#ex-order}
Put these numbers in order from smallest to largest: $2.3$, $2.03$, $3.2$, $2.33$.
::: solution
Write them all with two decimal places: $2.30$, $2.03$, $3.20$, $2.33$.

$3.20$ has $3$ ones; the others have $2$, so $3.20$ is largest.

Among $2.30$, $2.03$ and $2.33$, compare the tenths: $3$, $0$ and $3$. So $2.03$ is smallest. Then $2.30$ and $2.33$ have the same tenths; compare hundredths: $0 < 3$.

In order: $2.03$, $2.3$, $2.33$, $3.2$.
:::
:::

::: quiz
Which is the largest?
- [ ] $0.45$
- [x] $0.6$
- [ ] $0.509$
- [ ] $0.06$
::: solution
Compare the tenths: $4$, $6$, $5$ and $0$. The largest tenths digit is $6$, so $0.6$ is the largest, even though it has the fewest digits.
:::
:::

## Decimals on a number line {#sec-number-line}

A number line shows the order of numbers: further right means larger. Between any two whole numbers there are ten tenths, and between any two tenths there are ten hundredths.

::: widget numberline
range: 3, 4
step: 0.1
format: decimal
points: 3.47
drag: 3.5
caption: The dot is at $3.47$. It lies between $3.4$ and $3.5$. Is it nearer to $3$ or to $4$? Nearer to $3.4$ or to $3.5$? Drag the point to find out.
:::

## Rounding to the nearest whole number {#sec-whole}

Often we do not need every digit. A recipe that needs $2.9$ kg of potatoes might just say "about $3$ kg". This is **rounding**, just as with whole numbers in [[place-value/rounding]].

::: definition Rounding to the nearest whole number {#def-round-whole}
To **round a decimal to the nearest whole number** means to find the whole number it is closest to on the number line. We look at the **tenths** digit: if it is $5$ or more we round up; if it is $4$ or less we round down. Halfway numbers such as $6.5$ round up.
:::

::: example Rounding to whole numbers {#ex-round-whole}
Round to the nearest whole number: (a) $4.6$; (b) $12.38$; (c) $6.5$; (d) $19.72$.
::: solution
(a) $4.6$ lies between $4$ and $5$. The tenths digit is $6$, which is $5$ or more, so round up: $5$.

(b) $12.38$ lies between $12$ and $13$. The tenths digit is $3$, so round down: $12$.

(c) $6.5$ is exactly halfway between $6$ and $7$. We round halfway up: $7$.

(d) $19.72$ lies between $19$ and $20$. The tenths digit is $7$, so round up: $20$.
:::
:::

## Rounding to one decimal place {#sec-one-dp}

Sometimes we want to keep the tenths. Then we round to **one decimal place**.

::: theorem Rounding to one decimal place {#thm-round-1dp}
To round a decimal to **one decimal place**, keep the tenths and look at the **hundredths** digit. If it is $5$ or more, add one to the tenths; if it is $4$ or less, leave the tenths as they are. Then drop every digit after the tenths.
:::

::: proof
A number with hundredths lies between two neighbouring tenths. For example $3.47$ lies between $3.40$ and $3.50$, and the halfway point is $3.45$. The hundredths digit tells us which side of halfway we are on: $5$ to $9$ hundredths is halfway or past it, so we are at least as close to the next tenth, and $0$ to $4$ hundredths is before halfway, so the lower tenth is nearer. On the number line, $3.47$ is $3$ hundredths from $3.5$ but $7$ hundredths from $3.4$, so it rounds to $3.5$.
:::

::: example Rounding to one decimal place {#ex-round-1dp}
Round to one decimal place: (a) $3.47$; (b) $8.12$; (c) $5.85$; (d) $6.96$.
::: solution
(a) $3.47$: hundredths digit $7$, which is $5$ or more, so the tenths go up from $4$ to $5$: $3.5$.

(b) $8.12$: hundredths digit $2$, so the tenths stay: $8.1$.

(c) $5.85$: hundredths digit $5$, so the tenths go up from $8$ to $9$: $5.9$.

(d) $6.96$: hundredths digit $6$, so add one tenth to $6.9$. Nine tenths and one more tenth make a whole one, so the answer is $7.0$. We write the $0$ to show that the number is rounded to one decimal place.
:::
:::

::: quiz
What is $2.64$ rounded to one decimal place?
- [x] $2.6$
- [ ] $2.7$
- [ ] $3$
- [ ] $2.60$
::: solution
The hundredths digit is $4$, which is less than $5$, so the tenths stay as $6$: $2.6$. ($2.60$ has the same value but is written to two decimal places, not one.)
:::
:::

::: application Estimating at the shops
Rounding helps to check a bill. A book costs £$4.95$ and a pen costs £$1.20$. Rounded to the nearest pound they are £$5$ and £$1$, so the total is about £$6$. The exact total is £$6.15$, which is close. If the till said £$61.50$, the estimate would show that something had gone wrong.
:::

::: history Point or comma?
In 1617 the Scottish mathematician John Napier used a dot to separate whole numbers from tenths in his book *Rabdologia*, and the decimal point slowly spread. Not everyone chose the dot. In many countries, including France, Germany and Brazil, people write a **decimal comma**: two and a half is $2{,}5$ there. In the United Kingdom and China the decimal point is used.
:::

::: note For parents and teachers
The commonest mistake in this lesson is "longer decimals are bigger": children treat the digits after the point as a whole number and decide that $0.125$ is more than $0.5$. Money and metre sticks help, and so does filling empty places with zeros so that numbers have the same length. When rounding, ask "which two numbers does it lie between, and which is nearer?" before using the "$5$ or more" rule. Next, the course turns to adding, subtracting, multiplying and dividing decimals.
:::

## Where this leads {#sec-leads}

Rounding decimals is used for estimating answers in [[decimals-and-percentages/calculating-with-decimals]]. Later you will round to any number of decimal places and to significant figures in [[integers-and-powers/rounding-and-estimation]].

::: summary
- To compare decimals, line up the decimal points and compare place by place from the left.
- A decimal with more digits is not always bigger: $0.5 > 0.12$.
- Zeros at the end after the point do not change a decimal: $0.5 = 0.50$.
- Zeros in the middle do matter: $2.05 \neq 2.5$.
- To round to the nearest whole number, look at the tenths digit; $5$ or more rounds up.
- To round to one decimal place, look at the hundredths digit; $5$ or more rounds the tenths up.
- Rounded numbers help us estimate and check answers.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-bigger level=1 check="0.8"}
Which is bigger, $0.8$ or $0.75$?
::: solution
Compare the tenths: $8 > 7$. So $0.8$ is bigger. (As hundredths: $80 > 75$.)
:::
:::

::: exercise {#exr-whole level=1 check="8"}
Round $7.6$ to the nearest whole number.
::: solution
$7.6$ lies between $7$ and $8$. The tenths digit is $6$, so round up: $8$.
:::
:::

::: exercise {#exr-1dp level=1 check="2.3"}
Round $2.34$ to one decimal place.
::: solution
The hundredths digit is $4$, so the tenths stay as $3$: $2.3$.
:::
:::

::: exercise {#exr-smallest level=2 check="4.09"}
Which is the smallest of $4.1$, $4.09$, $4.19$ and $4.9$?
::: solution
All have $4$ ones. Compare the tenths: $1$, $0$, $1$ and $9$. The smallest tenths digit is $0$, so $4.09$ is the smallest.
:::
:::

::: exercise {#exr-round-up level=2 check="5.9"}
Round $5.85$ to one decimal place.
::: solution
The hundredths digit is $5$, so the tenths go up from $8$ to $9$: $5.9$.
:::
:::

::: exercise {#exr-nine level=2 check="10"}
Round $9.97$ to one decimal place.
::: solution
The hundredths digit is $7$, so add one tenth to $9.9$. Ten tenths make one whole, so $9.9 + 0.1 = 10.0$. To one decimal place the answer is $10.0$.
:::
:::

::: exercise {#exr-middle level=3 check="0.6"}
Put $0.6$, $0.06$, $0.66$, $0.16$ and $0.61$ in order from smallest to largest. Which number is in the middle?
::: hint
Write them all with two decimal places first.
:::
::: solution
With two decimal places they are $0.60$, $0.06$, $0.66$, $0.16$ and $0.61$, that is $60$, $6$, $66$, $16$ and $61$ hundredths. In order: $0.06$, $0.16$, $0.6$, $0.61$, $0.66$. The middle number is $0.6$.
:::
:::

::: exercise {#exr-smallest-round level=3 check="6.25"}
A number has two decimal places and rounds to $6.3$ when it is rounded to one decimal place. What is the smallest it could be?
::: hint
Which numbers between $6.2$ and $6.3$ round up?
:::
::: solution
Numbers from $6.21$ to $6.24$ have hundredths digit $4$ or less, so they round down to $6.2$. The number $6.25$ has hundredths digit $5$, so it rounds up to $6.3$. The smallest is $6.25$.
:::
:::

::: exercise {#exr-how-many level=3 check="10"}
How many numbers with exactly one decimal place round to $4$ when rounded to the nearest whole number? (Count $4.0$ as one of them.)
::: hint
List the numbers just below $4$ that round up, and those above $4$ that round down.
:::
::: solution
Below $4$: $3.5, 3.6, 3.7, 3.8, 3.9$ round up to $4$ (five numbers). Then $4.0$ itself. Above $4$: $4.1, 4.2, 4.3, 4.4$ round down to $4$ (four numbers); $4.5$ rounds up to $5$. Altogether $5 + 1 + 4 = 10$ numbers.
:::
:::

At a football match the turnstiles counted $41\,287$ people, but the newspaper reported "a crowd of $41\,000$". A calculator says that a bag of $7$ apples costing $£2.39$ works out at $£0.341\,428\,571\ldots$ per apple, but no shop can charge that. And when you work out $4.87 \times 21.3 \div 0.48$ on a calculator and get $216.1$, how do you know you did not press a wrong key?

All three questions are about **approximation**: choosing how many digits are worth keeping, and using rough values to see whether an answer is sensible. In this lesson you will learn to round to a given number of decimal places or significant figures, and to estimate the answer to a calculation before — or instead of — working it out exactly.

## Rounding to decimal places {#sec-dp}

You already round to the nearest $10$, $100$ or whole number (see [[place-value/rounding]]) and to one decimal place (see [[decimals-and-percentages/comparing-and-rounding-decimals]]). The same method works for any place value.

::: definition Rounding {#def-rounding}
To **round** a number to a given place value, replace it by the nearest number that has no non-zero digits after that place. To find it, look at the **next** digit to the right:

- if it is $0, 1, 2, 3$ or $4$, keep the digit in the rounding place and drop everything after it (**round down**);
- if it is $5, 6, 7, 8$ or $9$, increase the digit in the rounding place by $1$ and drop everything after it (**round up**).

Rounding to $k$ **decimal places** (written $k$ d.p.) means rounding to the $k$th place after the decimal point.
:::

::: example Decimal places {#ex-dp}
Round $3.141\,59$ to (a) $1$ d.p., (b) $2$ d.p., (c) $3$ d.p. Round $7.996$ to $2$ d.p.
::: solution
(a) The first decimal place holds $1$; the next digit is $4$, so round down: $3.1$.

(b) The second place holds $4$; the next digit is $1$: round down to $3.14$.

(c) The third place holds $1$; the next digit is $5$: round up to $3.142$.

For $7.996$: the second decimal place holds $9$ and the next digit is $6$, so round up. The $9$ becomes $10$, which carries: $7.99 + 0.01 = 8.00$. The answer to $2$ d.p. is $8.00$.
:::
:::

::: warning Keep the zeros you were asked for
$7.996$ to $2$ d.p. is $8.00$, not $8$. The two zeros say that the answer is accurate to the nearest hundredth: the true value is between $7.995$ and $8.005$. Writing just $8$ would suggest the answer is only correct to the nearest whole number.
:::

Why "look at the next digit"? Because rounding to $2$ d.p. means choosing the nearest multiple of $0.01$. Between $3.14$ and $3.15$, the halfway point is $3.145$; numbers below it are nearer to $3.14$ and numbers from it upwards are rounded to $3.15$. The digit after the second place decides which side of $3.145$ you are on. A number exactly at the halfway point, such as $3.145$, is rounded up by convention.

## Significant figures {#sec-sf}

Decimal places do not suit every number. Rounding $41\,287$ to $2$ d.p. changes nothing, and rounding $0.000\,384$ to $2$ d.p. gives $0.00$, which loses everything. What matters is how many of the **leading digits** we keep, wherever the decimal point is.

::: definition Significant figures {#def-sf}
The **first significant figure** of a non-zero number is its first non-zero digit, reading from the left. Every digit after it is also significant. Zeros at the **start** of a number (as in $0.003\,04$) are never significant; zeros **between** non-zero digits (as in $304$) always are.

Rounding to $s$ **significant figures** (written $s$ s.f.) means rounding at the place value of the $s$th significant figure.
:::

For example, in $0.003\,048$ the first significant figure is the $3$ (in the thousandths place), the second is $0$, the third is $4$ and the fourth is $8$.

::: example Significant figures {#ex-sf}
Round (a) $41\,287$ to $2$ s.f., (b) $0.003\,048$ to $3$ s.f., (c) $299\,792$ to $1$ s.f., (d) $0.069\,7$ to $2$ s.f.
::: solution
(a) The second significant figure is the $1$, in the thousands place; the next digit is $2$, so round down: $41\,000$. The zeros are needed as placeholders: $41$ would be a completely different number.

(b) The third significant figure is the $4$; the next digit is $8$, so round up: $0.003\,05$.

(c) The first significant figure is the $2$, in the hundred-thousands place; the next digit is $9$: round up to $300\,000$.

(d) The first two significant figures are $6$ and $9$; the next digit is $7$, so the $9$ rounds up and carries: $0.070$. The final $0$ is the second significant figure and must be written.
:::
:::

::: theorem The rounding error is at most half a unit {#thm-half-unit}
If a number is rounded to a place value $u$ (for example $u = 0.01$ for $2$ d.p., or $u = 1000$ when rounding to the nearest thousand), the rounded value differs from the true value by **at most** $\tfrac12 u$.
:::

::: proof
The rounded value is a multiple of $u$. Every number $x$ lies between two neighbouring multiples, $ku$ and $(k + 1)u$, which are a distance $u$ apart. Rounding chooses the nearer of the two (or the upper one if $x$ is exactly halfway). The midpoint is $\tfrac12 u$ from each end, so the nearer end is never more than $\tfrac12 u$ away from $x$.
:::

So $41\,287$ rounded to the nearest thousand is wrong by at most $500$ (here it is wrong by $287$), and $3.14$ is within $0.005$ of $\pi$. This idea is developed into upper and lower bounds in [[integers-and-powers/bounds]].

Significant figures fit perfectly with [[integers-and-powers/standard-form]]: to round $x = A \times 10^n$ to $s$ significant figures, round $A$ to $s - 1$ decimal places. For example $299\,792 = 2.997\,92 \times 10^5$, and to $3$ s.f. this is $3.00 \times 10^5$.

::: widget plot
f: x; round(x*10^d)/10^d
sliders: d=0:0:2:1
x: 0, 3
y: 0, 3
labels: y = x; \text{rounded to } d \text{ d.p.}
caption: The diagonal line is the true value and the staircase is the value rounded to $d$ decimal places. With $d = 0$ the steps are $1$ wide and jump at $0.5$, $1.5$, $2.5$: the staircase is never more than $\tfrac12$ from the line. Increase $d$ to $1$ and $2$: the steps shrink to $0.1$ and $0.01$, and the rounded values hug the true value more closely.
:::

::: quiz
What is $0.050\,49$ rounded to $2$ significant figures?
- [ ] $0.05$
- [x] $0.050$
- [ ] $0.051$
- [ ] $0.0505$
::: solution
The first significant figure is the $5$; the second is the $0$ after it. The next digit is $4$, so round down: $0.050$. The final zero must be written because it is the second significant figure; $0.05$ shows only one.
:::
:::

::: remark How many figures to give?
A good rule for answers to real problems: give no more significant figures than the least accurate measurement you started with — usually $2$ or $3$. If the length of a room is measured as $4.3$ m and the width as $3.6$ m, the area $15.48$ m² is better given as $15$ m²: the last digits of $15.48$ are not reliable. Money is the exception: amounts in pounds are rounded to $2$ d.p., to the nearest penny.
:::

## Estimating {#sec-estimating}

To **estimate** the answer to a calculation, round every number to something easy — usually to $1$ significant figure — and work out the simpler calculation in your head.

::: algorithm Estimating a calculation {#alg-estimate}
1. Round each number to $1$ significant figure (or to a nearby number that is easier to use, such as a square number under a square root).
2. Do the simpler calculation mentally, keeping track of powers of ten.
3. Use the result as a check: the exact answer should be roughly the same size.
:::

::: example Estimating products and quotients {#ex-estimate}
Estimate (a) $\dfrac{4.87 \times 21.3}{0.48}$, (b) the cost of $19$ books at $£7.95$ each, (c) $38.6 \times 7.1^2$.
::: solution
(a) Round to $1$ s.f.: $\dfrac{5 \times 20}{0.5} = \dfrac{100}{0.5} = 200$. (Dividing by $0.5$ is the same as doubling.) The exact value is $216.1$ to $1$ d.p., so a calculator answer of $216.1$ is sensible, while $21.6$ or $2161$ would show a slip.

(b) $20 \times £8 = £160$. The exact cost is $£151.05$. Both numbers were rounded **up**, so the estimate is too big — useful if you want to be sure you have enough money.

(c) $40 \times 7^2 = 40 \times 49 \approx 40 \times 50 = 2000$. (Exact: $1945.826$.)
:::
:::

::: example Estimating with roots and small numbers {#ex-estimate-roots}
Estimate (a) $\sqrt{63.8} \times 2.94$, (b) $\dfrac{0.0392 \times 612}{0.197}$.
::: solution
(a) $63.8$ is close to the square number $64$, so $\sqrt{63.8} \approx 8$. Then $8 \times 3 = 24$. (Exact: $23.48$ to $2$ d.p.)

(b) Round to $1$ s.f.: $\dfrac{0.04 \times 600}{0.2} = \dfrac{24}{0.2} = 120$. Dividing by $0.2$ is the same as multiplying by $5$, since $0.2 = \frac15$.
:::
:::

::: warning Do not round too early
Rounding is for estimates and for the **final** answer. If you round in the middle of an exact calculation, the errors can grow. For example $2.46 \times 3.47 = 8.5362$, which is $8.54$ to $2$ d.p. But rounding the numbers first to $1$ d.p. gives $2.5 \times 3.5 = 8.75$, which is wrong even in the first decimal place. Keep full calculator values until the end, then round once.
:::

::: quiz
Which is the best estimate of $0.31 \times 589$?
- [ ] $18$
- [x] $180$
- [ ] $1800$
- [ ] $240$
::: solution
$0.31 \approx 0.3$ and $589 \approx 600$; $0.3 \times 600 = 180$. (Exact: $182.59$.) Multiplying by $0.3$ means taking a little less than a third, so the answer must be much smaller than $589$, which rules out $1800$.
:::
:::

::: application Estimating the unmeasurable
Some quantities can only be estimated. How many times will a heart beat in an $80$-year life? At about $70$ beats a minute, the number is

$$
70 \times 60 \times 24 \times 365 \times 80.
$$

Round boldly as you go: $70 \times 60 = 4200 \approx 4000$; then $\times 24$ gives about $100\,000 = 10^5$; then $\times 365$ gives about $4 \times 10^7$; then $\times 80$ gives about $3 \times 10^9$. About three thousand million heartbeats. (The exact product of the numbers used is $2\,943\,360\,000$.) Engineers, scientists and businesses make estimates like this all the time to decide whether an idea is worth working out in detail.
:::

::: history Decimals, and estimating by Fermi
Rounding to decimal places only makes sense once decimals are in everyday use. The Flemish engineer Simon Stevin's booklet *De Thiende* ("The Tenth"), published in $1585$, explained how to calculate with decimal fractions and urged governments to use decimal units for money and measures — something that happened only centuries later. In the twentieth century the physicist Enrico Fermi was famous for producing good rough estimates from a few sensible guesses, and estimation questions such as the heartbeat count above are often called **Fermi problems**.
:::

## Where this leads {#sec-leads}

The rounding error of at most half a unit is the starting point of [[integers-and-powers/bounds]], where you will find exactly how large or small a rounded measurement could be and how errors spread through a calculation. Estimation is the check you will use for every calculator answer from now on — in [[area-and-volume/circumference-and-area]] with $\pi \approx 3$, in [[geometric-reasoning/pythagoras]] with square roots, and in [[trigonometry/right-angled-triangles]].

::: summary
- To round, look at the next digit: $0$–$4$ round down, $5$–$9$ round up.
- Decimal places count from the decimal point; significant figures count from the first non-zero digit.
- Zeros at the start of a number are not significant; zeros between non-zero digits are; required zeros at the end must be written ($8.00$, $0.050$).
- Rounding to a place value $u$ changes the number by at most $\tfrac12 u$.
- Estimate by rounding each number to $1$ significant figure and calculating mentally.
- Use an estimate to check every calculator answer; round only the final answer of an exact calculation.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-round level=1}
Round $6.4873$ to (a) $1$ d.p., (b) $2$ d.p., (c) $3$ s.f., (d) $1$ s.f.
::: solution
(a) Next digit after the $4$ is $8$: $6.5$.

(b) Next digit after the $8$ is $7$: $6.49$.

(c) The first three significant figures are $6, 4, 8$, the next digit is $7$: $6.49$.

(d) The first significant figure is $6$, the next digit is $4$: $6$.
:::
:::

::: exercise {#exr-small-sf level=1 check="0.0048"}
Round $0.004\,762$ to $2$ significant figures.
::: solution
The first significant figure is the $4$, the second is the $7$, and the next digit is $6$, so round up: $0.0048$.
:::
:::

::: exercise {#exr-large-sf level=1 check="38000"}
Round $38\,450$ to $2$ significant figures.
::: solution
The second significant figure is the $8$ (thousands place); the next digit is $4$, so round down: $38\,000$.
:::
:::

::: exercise {#exr-carry level=2}
Round $9.996$ to (a) $2$ d.p., (b) $1$ d.p., (c) $2$ s.f.
::: solution
(a) The next digit is $6$, so $9.99$ becomes $10.00$ (the carry runs through every digit).

(b) $9.9$ with next digit $9$ becomes $10.0$.

(c) The first two significant figures are $9, 9$, next digit $9$: round up to $10$. Here the answer $10$ has two significant figures, the $1$ and the $0$.
:::
:::

::: exercise {#exr-estimate level=2 check="80"}
By rounding each number to $1$ significant figure, estimate $\dfrac{9.87 \times 4.13}{0.512}$.
::: solution
$\dfrac{10 \times 4}{0.5} = \dfrac{40}{0.5} = 80$. (Exact value: $79.6$ to $1$ d.p.)
:::
:::

::: exercise {#exr-root-estimate level=2 check="24"}
Estimate $\sqrt{63.8} \times 2.94$ by replacing $63.8$ with the nearest square number and $2.94$ with the nearest whole number.
::: solution
$\sqrt{64} \times 3 = 8 \times 3 = 24$.
:::
:::

::: exercise {#exr-check level=2}
A student works out $3.14 \times 0.48$ on a calculator and writes down $15.072$. Use an estimate to show that this must be wrong, and suggest what went wrong.
::: solution
Estimate: $3 \times 0.5 = 1.5$. The answer $15.072$ is about ten times too big. The correct product is $1.5072$; the student probably typed $4.8$ instead of $0.48$ (or missed the decimal point when copying the answer).
:::
:::

::: exercise {#exr-two-roundings level=3 check="5"}
How many whole numbers round to $300$ when rounded to $1$ significant figure **and** to $250$ when rounded to $2$ significant figures?
::: hint
Find the range of whole numbers for each condition separately, then the overlap.
:::
::: solution
Rounding to $1$ s.f. here means to the nearest hundred: $300$ comes from the whole numbers $250, 251, \dots, 349$.

Rounding to $2$ s.f. means to the nearest ten: $250$ comes from $245, 246, \dots, 254$.

Both conditions hold for $250, 251, 252, 253, 254$: that is $5$ whole numbers.
:::
:::

::: exercise {#exr-bad-estimate level=3}
Rounding to $1$ significant figure before multiplying usually gives a good estimate, but not always. Find two numbers between $1$ and $2$ whose product is less than $2.3$, but whose estimate, after rounding each to $1$ s.f., is $4$. By roughly what percentage is the estimate too big?
::: hint
Numbers just above $1.5$ round up to $2$.
:::
::: solution
Take $1.5$ and $1.5$. Each rounds to $2$ (the next digit is $5$, so round up), so the estimate is $2 \times 2 = 4$. The exact product is $1.5 \times 1.5 = 2.25 < 2.3$.

The estimate is too big by $4 - 2.25 = 1.75$, and $\frac{1.75}{2.25} \approx 0.78$, so it is about $78\%$ too big. Each number was increased by a third ($\frac{0.5}{1.5}$), and the two increases multiply: $\frac43 \times \frac43 = \frac{16}{9} \approx 1.78$. Estimates of products of numbers just above a "half-way" point can be poor; then it is better to round one number up and the other down.
:::
:::

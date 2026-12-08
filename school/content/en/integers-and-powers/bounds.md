A pencil is measured with a ruler and its length is recorded as $14$ cm, to the nearest centimetre. How long is it really? Not exactly $14$ cm — no measurement is perfect. But we know more than "about $14$": a length that rounds to $14$ cm must be at least $13.5$ cm and less than $14.5$ cm. These two numbers are the **bounds** of the measurement, and together they describe exactly what the rounded value tells us.

Bounds matter whenever a small error could cause a problem: Will the bookcase fit in the alcove? Is the lift overloaded? Can we trust the third digit of a calculated speed? In this lesson you will find the bounds of rounded and truncated numbers, write them as error intervals, and work out how far the result of a calculation could be from the truth.

## Upper and lower bounds {#sec-bounds}

::: definition Bounds and error interval {#def-bounds}
Suppose the true value $x$ of a quantity is only known approximately. The **lower bound** is the smallest value $x$ could have, and the **upper bound** is the value that $x$ could get as close to as we like but could not equal or exceed. The **error interval** is the inequality

$$
\text{lower bound} \le x < \text{upper bound}.
$$ {#eq-interval}
:::

For the pencil, the lower bound is $13.5$ cm and the upper bound is $14.5$ cm, so the error interval is $13.5 \le l < 14.5$.

Why "$\le$" at one end and "$<$" at the other? A length of exactly $13.5$ cm rounds **up** to $14$ cm, so it belongs in the interval. But a length of exactly $14.5$ cm also rounds up — to $15$ cm — so it does not. Every length from $13.5$ up to (but not including) $14.5$ rounds to $14$.

::: theorem Bounds of a rounded value {#thm-rounded}
If a value has been rounded to $r$, to the nearest unit $u$, then its error interval is

$$
r - \tfrac12 u \le x < r + \tfrac12 u.
$$ {#eq-rounded}

In words: the bounds are **half a unit** below and above the rounded value.
:::

::: proof
By [[integers-and-powers/rounding-and-estimation#thm-half-unit]], rounding to the nearest $u$ changes a number by at most $\tfrac12 u$, so the true value is between $r - \tfrac12 u$ and $r + \tfrac12 u$. At the lower end, $x = r - \tfrac12 u$ is exactly halfway between $r - u$ and $r$; halfway values round up, so it rounds to $r$ and belongs to the interval. At the upper end, $x = r + \tfrac12 u$ is halfway between $r$ and $r + u$ and rounds up to $r + u$, not to $r$; so it is excluded. Any value in between is less than $\tfrac12 u$ from $r$ and so rounds to $r$.
:::

The key step is to work out the **unit** $u$ that was used for rounding: the place value of the last digit kept.

::: example Error intervals for rounded values {#ex-rounded}
Write the error interval for each value.

(a) A mass of $2.4$ kg, correct to $1$ decimal place.

(b) A crowd of $41\,000$ people, correct to $2$ significant figures.

(c) A length of $0.060$ m, correct to $2$ significant figures.

(d) A time of $9.8$ seconds, correct to the nearest $0.2$ seconds.
::: solution
(a) The unit is $0.1$ kg, and half of it is $0.05$ kg. So $2.35 \le m < 2.45$.

(b) The second significant figure of $41\,000$ is in the thousands place, so the unit is $1000$ and half of it is $500$: $40\,500 \le n < 41\,500$. Since the number of people is a whole number, this means $40\,500 \le n \le 41\,499$.

(c) The second significant figure of $0.060$ is the final $0$, in the thousandths place. The unit is $0.001$; half of it is $0.0005$. So $0.0595 \le l < 0.0605$.

(d) Here the unit is $0.2$ s (a stopwatch that jumps in steps of $0.2$, say), so half a unit is $0.1$ s: $9.7 \le t < 9.9$.
:::
:::

::: widget plot
f: round(x)
x: 4, 10
y: 4, 10
hlines: 7
vlines: 6.5; 7.5
caption: The staircase shows each number $x$ rounded to the nearest whole number. Follow the horizontal line $y = 7$: the step at height $7$ runs from $x = 6.5$ to $x = 7.5$, marked by the vertical lines. At $6.5$ the step starts (it is included), and at $7.5$ the staircase has already jumped up to $8$ (it is excluded). So "$x$ rounds to $7$" means exactly $6.5 \le x < 7.5$.
:::

::: quiz
A distance is $350$ m, correct to $2$ significant figures. What is its error interval?
- [ ] $349.5 \le d < 350.5$
- [x] $345 \le d < 355$
- [ ] $300 \le d < 400$
- [ ] $345 < d \le 355$
::: solution
The second significant figure of $350$ is the $5$, in the tens place, so the distance was rounded to the nearest $10$ m. Half of $10$ is $5$: $345 \le d < 355$. The first option assumes rounding to the nearest metre, which would give $3$ significant figures; the last option has the signs the wrong way round.
:::
:::

::: warning Use the unit of the rounding, not of the number
The bounds depend on **how** a value was rounded, not just on how it is written. "$350$ m to the nearest metre" has bounds $349.5$ and $350.5$, but "$350$ m to $2$ s.f." has bounds $345$ and $355$. Always find the place value of the last digit that counts, then take half of it.
:::

## Truncation {#sec-truncation}

Rounding is not the only way to shorten a number. Sometimes the extra digits are simply cut off.

::: definition Truncation {#def-truncation}
To **truncate** a number to a given place value is to drop every digit after that place, without rounding up. If a value truncated to the nearest unit $u$ gives $t$ (for a positive number), then its error interval is

$$
t \le x < t + u.
$$ {#eq-truncated}
:::

For example, $3.786$ truncated to $1$ decimal place is $3.7$ (rounding would give $3.8$). If you are told only that a number truncates to $3.7$, it could be anything from $3.7$ up to, but not including, $3.8$: so $3.7 \le x < 3.8$. The value $3.8$ itself is excluded because it truncates to $3.8$.

Truncation is common in everyday life. Your age is truncated: you say you are $13$ from the day of your thirteenth birthday until the day before your fourteenth, so "aged $13$" means $13 \le \text{age} < 14$. Many simple calculators and computer programs truncate, and a clock that shows hours and minutes truncates the seconds.

::: example Truncated values {#ex-truncated}
(a) A number $x$ is truncated to $2$ decimal places, giving $5.06$. Write the error interval.

(b) A child says she is $9$ years old. Write an error interval for her age $a$ in years.

(c) A number $y$ truncated to a whole number is $-3$. Write the error interval.
::: solution
(a) The unit is $0.01$, so $5.06 \le x < 5.07$.

(b) Ages are truncated, so $9 \le a < 10$.

(c) Truncating a negative number cuts off digits too: $-3.7$ truncates to $-3$. So the numbers that truncate to $-3$ are those from $-4$ (excluded) up to $-3$: $-4 < y \le -3$. Notice that for negative numbers the interval lies *below* $t$, because cutting off digits moves a negative number towards zero, that is upwards.
:::
:::

::: widget plot
f: floor(x); round(x)
x: 0, 6
y: 0, 6
labels: \text{truncated}; \text{rounded}
caption: Truncation (to a whole number, for positive $x$) against rounding. The truncation staircase jumps at every whole number, so its step at height $3$ covers $3 \le x < 4$. The rounding staircase jumps half-way between whole numbers, so its step at height $3$ covers $2.5 \le x < 3.5$. Both steps have width $1$: the same amount of uncertainty, but in a different place.
:::

::: warning Rounding and truncating give different intervals
If $x = 7$ after **rounding** to the nearest whole number, then $6.5 \le x < 7.5$: the value could be a little below $7$. If $x = 7$ after **truncating**, then $7 \le x < 8$: the value is never below $7$. Read the question carefully to see which was used.
:::

## Bounds in calculations {#sec-calculations}

When rounded values are used in a calculation, their errors are carried into the answer. To find the bounds of the answer, choose for each value whichever bound pushes the answer furthest in the direction you want.

::: theorem Bounds of sums, differences, products and quotients {#thm-calc}
Let $a$ and $b$ be positive quantities with lower bounds $a_L, b_L$ and upper bounds $a_U, b_U$. Then

$$
\begin{aligned}
a_L + b_L &\le a + b < a_U + b_U, & a_L - b_U &< a - b < a_U - b_L,\\
a_L \times b_L &\le a \times b < a_U \times b_U, & \frac{a_L}{b_U} &< \frac{a}{b} < \frac{a_U}{b_L}.
\end{aligned}
$$ {#eq-calc}

To make a difference or a quotient as large as possible, make the first number as large as possible and the second as **small** as possible.
:::

::: proof
We know $a_L \le a < a_U$ and $b_L \le b < b_U$.

*Sum.* Adding the two inequalities gives $a_L + b_L \le a + b < a_U + b_U$.

*Difference.* Since $b < b_U$, we have $-b > -b_U$; since $b \ge b_L$, we have $-b \le -b_L$. Adding these to the inequalities for $a$: $a - b > a_L - b_U$ and $a - b < a_U - b_L$.

*Product.* For positive numbers, multiplying both sides of an inequality by a positive number keeps it true. So $a \times b < a_U \times b < a_U \times b_U$, and $a \times b \ge a_L \times b \ge a_L \times b_L$.

*Quotient.* Dividing by a larger positive number gives a smaller answer. So $\frac{a}{b} < \frac{a_U}{b} \le \frac{a_U}{b_L}$, and $\frac{a}{b} \ge \frac{a_L}{b} > \frac{a_L}{b_U}$.
:::

::: example Area and perimeter {#ex-area}
A rectangle measures $8$ cm by $5$ cm, each to the nearest centimetre. Find the bounds of (a) its area, (b) its perimeter.
::: solution
The length has bounds $7.5$ and $8.5$; the width has bounds $4.5$ and $5.5$.

(a) Lower bound of the area: $7.5 \times 4.5 = 33.75$ cm². Upper bound: $8.5 \times 5.5 = 46.75$ cm². So $33.75 \le A < 46.75$. The "obvious" answer $40$ cm² could be wrong by almost $7$ cm².

(b) The perimeter is $2 \times (\text{length} + \text{width})$. Lower bound: $2 \times (7.5 + 4.5) = 24$ cm. Upper bound: $2 \times (8.5 + 5.5) = 28$ cm. So $24 \le P < 28$.
:::
:::

::: example A difference {#ex-difference}
A suitcase weighs $50$ kg, and after removing some books it weighs $37$ kg, both to the nearest kilogram. What are the bounds for the mass of the books?
::: solution
The mass removed is $50 - 37$. The first mass has bounds $49.5$ and $50.5$; the second has bounds $36.5$ and $37.5$.

Upper bound: largest first minus smallest second, $50.5 - 36.5 = 14$ kg.

Lower bound: smallest first minus largest second, $49.5 - 37.5 = 12$ kg.

The books weigh between $12$ kg and $14$ kg — the error of the difference is twice the error of each measurement.
:::
:::

::: warning Upper bound of a difference: do not subtract the upper bounds
For $a - b$, the upper bound is $a_U - b_L$, not $a_U - b_U$. Subtracting a smaller number leaves more. In [[#ex-difference]], $50.5 - 37.5 = 13$ is neither bound. The same trap appears in division: the upper bound of $\frac{a}{b}$ is $\frac{a_U}{b_L}$.
:::

::: example A speed to a suitable accuracy {#ex-speed}
A runner covers $100$ m, measured to the nearest metre, in $12.3$ seconds, measured to $1$ decimal place. Calculate the bounds of the runner's average speed, and give the speed to a suitable degree of accuracy.
::: solution
Distance: $99.5 \le d < 100.5$. Time: $12.25 \le t < 12.35$.

Speed $= d \div t$. Upper bound: $\dfrac{100.5}{12.25} = 8.204\ldots$ m/s. Lower bound: $\dfrac{99.5}{12.35} = 8.056\ldots$ m/s.

To choose the accuracy, round both bounds in the same way and see where they agree. To $1$ d.p. they give $8.2$ and $8.1$ — they disagree, so we cannot claim the first decimal place. To $1$ s.f. both give $8$. So the speed is $8$ m/s to $1$ significant figure. The calculator value $100 \div 12.3 = 8.130\ldots$ suggests much more accuracy than the measurements allow.
:::
:::

::: quiz
Both $a = 20$ and $b = 4$ are correct to the nearest whole number. What is the upper bound of $a \div b$?
- [ ] $5$
- [ ] $\dfrac{20.5}{4.5}$
- [x] $\dfrac{20.5}{3.5}$
- [ ] $\dfrac{19.5}{3.5}$
::: solution
To make a quotient as large as possible, take the largest numerator and the **smallest** denominator: $\dfrac{20.5}{3.5} \approx 5.86$.
:::
:::

::: application Safety margins
Engineers use upper and lower bounds to make sure designs stay safe even in the worst case. If a lift is designed to carry at most $1000$ kg and a sign says it holds $12$ people, the designer must check the worst case: if each person's mass is recorded as $80$ kg to the nearest kilogram, the total could be as much as $12 \times 80.5 = 966$ kg, still below the limit. Medicines, bridges and aircraft are all checked with bounds in the same way — the question is never "what is the value?" but "how bad could it be?".
:::

::: history Trapping π between bounds
Some numbers can never be written down exactly, and then bounds are the best we can do. Archimedes, around $250$ BC, fitted polygons with $96$ sides inside and outside a circle and proved that $3\tfrac{10}{71} < \pi < 3\tfrac{1}{7}$ — an error interval for $\pi$ only about $0.002$ wide. In China in the fifth century, Zu Chongzhi showed that $3.141\,592\,6 < \pi < 3.141\,592\,7$, a pair of bounds that was not improved anywhere in the world for almost a thousand years.
:::

## Where this leads {#sec-leads}

Error intervals are written with the inequality signs of [[expressions-and-equations/inequalities]], and the reasoning about which bound to use in a calculation is a first taste of working with inequalities in algebra. The same ideas are used in science to state measurements as $14.0 \pm 0.5$ cm, and they return in statistics, where [[statistical-inference/hypothesis-testing]] decides whether a difference between two measurements is larger than the uncertainty in them.

::: summary
- The error interval of a value is $\text{lower bound} \le x < \text{upper bound}$.
- For a value rounded to the nearest unit $u$, the bounds are $r - \tfrac12 u$ and $r + \tfrac12 u$.
- Find $u$ from how the value was rounded: the place value of the last digit that counts.
- For a positive value truncated to $t$, the interval is $t \le x < t + u$.
- Sums and products: combine lower bounds for the lower bound and upper bounds for the upper bound.
- Differences and quotients: for the upper bound use the upper bound of the first and the **lower** bound of the second, and vice versa.
- Give a calculated answer only to the accuracy on which its upper and lower bounds agree.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-interval level=1}
A length is $23$ cm, correct to the nearest centimetre. Write its error interval.
::: solution
Half of $1$ cm is $0.5$ cm, so $22.5 \le l < 23.5$.
:::
:::

::: exercise {#exr-lower level=1 check="4.65"}
A mass is $4.7$ kg, correct to $1$ decimal place. What is its lower bound, in kilograms?
::: solution
The unit is $0.1$ kg; half of it is $0.05$ kg. The lower bound is $4.7 - 0.05 = 4.65$ kg (and the error interval is $4.65 \le m < 4.75$).
:::
:::

::: exercise {#exr-truncate level=1}
A number $x$ is truncated to $1$ decimal place, giving $6.2$. Write the error interval for $x$.
::: solution
Truncation to $1$ d.p. drops all later digits, so $x$ is at least $6.2$ and less than $6.3$: $6.2 \le x < 6.3$.
:::
:::

::: exercise {#exr-sf-interval level=2}
The number of people at a concert is $3400$, correct to $2$ significant figures. Write the error interval for the number of people $n$, and give the largest possible number of people.
::: solution
The second significant figure is in the hundreds place, so the unit is $100$ and half of it is $50$: $3350 \le n < 3450$. Since $n$ is a whole number, the largest possible value is $3449$.
:::
:::

::: exercise {#exr-square level=2 check="42.25"}
The side of a square is $6$ cm, correct to the nearest centimetre. Find the upper bound of its area, in cm².
::: solution
The upper bound of the side is $6.5$ cm, so the upper bound of the area is $6.5^2 = 42.25$ cm².
:::
:::

::: exercise {#exr-diff level=2 check="8.8"}
$a = 12.4$ and $b = 3.7$, both correct to $1$ decimal place. Find the upper bound of $a - b$.
::: solution
Largest $a$ minus smallest $b$: $12.45 - 3.65 = 8.8$.
:::
:::

::: exercise {#exr-lift level=2 check="966"}
A lift can safely carry $1000$ kg. Twelve people get in; each person's mass is $80$ kg, correct to the nearest kilogram. What is the greatest possible total mass, in kilograms? Is the lift certainly safe?
::: solution
Each mass is less than $80.5$ kg, so the total is less than $12 \times 80.5 = 966$ kg. This is below $1000$ kg, so (assuming the limit is exact) the lift is certainly safe.
:::
:::

::: exercise {#exr-speed level=3 check="8"}
A cyclist rides $200$ m, correct to the nearest $10$ m, in $25$ s, correct to the nearest second. Find the bounds of the average speed, and hence give the speed to a suitable degree of accuracy.
::: hint
For the upper bound of a quotient, use the upper bound of the distance and the lower bound of the time.
:::
::: solution
Distance: $195 \le d < 205$. Time: $24.5 \le t < 25.5$.

Upper bound of speed: $\dfrac{205}{24.5} = 8.367\ldots$ m/s. Lower bound: $\dfrac{195}{25.5} = 7.647\ldots$ m/s.

To $1$ d.p. these are $8.4$ and $7.6$, which disagree. To $1$ s.f. both are $8$. So the speed is $8$ m/s to $1$ significant figure.
:::
:::

::: exercise {#exr-ten level=3}
A positive number $x$ is $10$, correct to $1$ significant figure. Write its error interval. (Be careful: the answer is not $9.5 \le x < 10.5$.)
::: hint
Which numbers just below $10$ round to $10$ to $1$ s.f.? Which numbers above $10$ do?
:::
::: solution
For numbers from $10$ upwards, the first significant figure is in the tens place, so rounding to $1$ s.f. means rounding to the nearest $10$: the numbers from $10$ up to (not including) $15$ round to $10$.

For numbers just below $10$, the first significant figure is in the ones place, so rounding to $1$ s.f. means rounding to the nearest whole number: $9.5, 9.6, \dots, 9.99\ldots$ all round to $10$, but $9.4$ rounds to $9$.

So the error interval is $9.5 \le x < 15$. It is lopsided, because the size of the rounding unit changes at $10$.
:::
:::

::: exercise {#exr-why-lower level=3}
Using [[#thm-calc]], explain why the **lower** bound of a quotient $\frac{a}{b}$ uses the **upper** bound of $b$. Then check with $a = 6$ and $b = 2$, both to the nearest whole number, that $\frac{a_L}{b_U}$ is smaller than $\frac{a_L}{b_L}$.
::: solution
Dividing by a larger number gives a smaller result: if you share the same amount among more people, each gets less. So to make $\frac{a}{b}$ as small as possible, we want the smallest $a$ and the **largest** $b$; that is $\frac{a_L}{b_U}$.

With $a = 6$ and $b = 2$: $a_L = 5.5$, $b_L = 1.5$, $b_U = 2.5$. Then $\frac{a_L}{b_U} = \frac{5.5}{2.5} = 2.2$ and $\frac{a_L}{b_L} = \frac{5.5}{1.5} = 3.6\ldots$. Indeed $2.2$ is smaller, so it is the lower bound. (The upper bound is $\frac{6.5}{1.5} = 4.3\ldots$, so the quotient lies between $2.2$ and $4.33$ — a wide range, because $b$ is small and its relative error is large.)
:::
:::

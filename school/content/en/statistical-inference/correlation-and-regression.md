On a scatter graph you can draw a line of best fit by eye and describe the correlation as "strong positive" or "weak negative" (see [[probability-and-statistics/scatter-graphs]]). But two people drawing by eye get two different lines, and "strong" means different things to different people. To make predictions that everyone can reproduce, and to decide whether a correlation is real or just a pattern in a few random points, we need exact methods.

This lesson gives them. The **least-squares regression line** is *the* line of best fit, defined by a precise rule and found with a formula. The **product moment correlation coefficient** $r$ measures the strength of a straight-line relationship with a single number between $-1$ and $1$ — and we will prove that it can never leave that range. Finally, a **hypothesis test** decides whether a sample correlation is strong enough to be evidence of correlation in the whole population.

## Summary statistics {#sec-summary-statistics}

Throughout, we have $n$ pairs of data $(x_1, y_1), \ldots, (x_n, y_n)$ with means $\bar{x}$ and $\bar{y}$. Everything is built from three sums.

::: definition The sums Sxx, Syy and Sxy {#def-sums}
$$
\begin{aligned}
S_{xx} &= \sum (x_i - \bar{x})^2 = \sum x_i^2 - \frac{\left(\sum x_i\right)^2}{n}, \\
S_{yy} &= \sum (y_i - \bar{y})^2 = \sum y_i^2 - \frac{\left(\sum y_i\right)^2}{n}, \\
S_{xy} &= \sum (x_i - \bar{x})(y_i - \bar{y}) = \sum x_i y_i - \frac{\left(\sum x_i\right)\left(\sum y_i\right)}{n}.
\end{aligned}
$$
:::

The second form of each is easier to calculate: expand the bracket and use $\sum x_i = n\bar{x}$. For example $\sum (x_i - \bar{x})^2 = \sum x_i^2 - 2\bar{x}\sum x_i + n\bar{x}^2 = \sum x_i^2 - n\bar{x}^2$, which is the formula above. $S_{xx}$ and $S_{yy}$ measure the spread of the $x$-values and $y$-values ($\frac{S_{xx}}{n}$ is the variance of the $x$-values). $S_{xy}$ measures how they vary **together**: a point up and to the right of the mean point, or down and to the left, has $(x_i - \bar{x})(y_i - \bar{y}) > 0$ and pushes $S_{xy}$ up; a point in the other two quarters pushes it down.

::: example The revision data {#ex-sums}
Ten students recorded hours of revision $x$ and test mark $y$:

| $x$ | $1$ | $2$ | $2$ | $3$ | $4$ | $4$ | $5$ | $6$ | $7$ | $8$ |
|---|---|---|---|---|---|---|---|---|---|---|
| $y$ | $35$ | $40$ | $48$ | $45$ | $55$ | $52$ | $60$ | $62$ | $70$ | $73$ |

Given $\sum x = 42$, $\sum y = 540$, $\sum x^2 = 224$, $\sum y^2 = 30\,556$ and $\sum xy = 2520$, find $S_{xx}$, $S_{yy}$ and $S_{xy}$.
::: solution
With $n = 10$:

$$
\begin{aligned}
S_{xx} &= 224 - \frac{42^2}{10} = 224 - 176.4 = 47.6, \\
S_{yy} &= 30\,556 - \frac{540^2}{10} = 30\,556 - 29\,160 = 1396, \\
S_{xy} &= 2520 - \frac{42 \times 540}{10} = 2520 - 2268 = 252.
\end{aligned}
$$

$S_{xy}$ is positive, as the rising pattern of points suggests.
:::
:::

## The least-squares regression line {#sec-least-squares}

A line $y = a + bx$ predicts the value $a + bx_i$ at $x_i$. The vertical gap between the actual and predicted values is the **residual** $e_i = y_i - (a + bx_i)$. A good line has small residuals. We cannot make them all zero (the points are not on a line), and we cannot just add them (positive and negative residuals would cancel), so we add their squares.

::: definition Least-squares regression line {#def-regression}
The **least-squares regression line of $y$ on $x$** is the line $y = a + bx$ for which the sum of the squared residuals

$$
\sum e_i^2 = \sum \big(y_i - a - bx_i\big)^2
$$

is as small as possible.
:::

::: theorem The regression line formula {#thm-regression}
The least-squares regression line of $y$ on $x$ has

$$
b = \frac{S_{xy}}{S_{xx}}, \qquad a = \bar{y} - b\bar{x}.
$$ {#eq-regression}

In particular, it passes through the mean point $(\bar{x}, \bar{y})$. The smallest possible sum of squared residuals is $S_{yy} - \dfrac{S_{xy}^2}{S_{xx}}$.
:::

::: proof
Write $X_i = x_i - \bar{x}$ and $Y_i = y_i - \bar{y}$ for the deviations from the means, so that $\sum X_i = \sum Y_i = 0$. Then

$$
y_i - a - bx_i = (Y_i - bX_i) + d, \qquad\text{where } d = \bar{y} - a - b\bar{x}.
$$

Squaring and adding,

$$
\sum (y_i - a - bx_i)^2 = \sum (Y_i - bX_i)^2 + 2d\sum (Y_i - bX_i) + nd^2 = \sum (Y_i - bX_i)^2 + nd^2,
$$

because $\sum (Y_i - bX_i) = \sum Y_i - b\sum X_i = 0$. The term $nd^2$ is never negative and is $0$ exactly when $d = 0$, that is $a = \bar{y} - b\bar{x}$: for any gradient $b$, the best line passes through the mean point.

Now expand the first term and complete the square in $b$ (see [[quadratics/completing-the-square]]):

$$
\sum (Y_i - bX_i)^2 = S_{yy} - 2bS_{xy} + b^2 S_{xx} = S_{xx}\left(b - \frac{S_{xy}}{S_{xx}}\right)^2 + S_{yy} - \frac{S_{xy}^2}{S_{xx}}.
$$

Since $S_{xx} > 0$, this is smallest when $b = \frac{S_{xy}}{S_{xx}}$, and the minimum value is $S_{yy} - \frac{S_{xy}^2}{S_{xx}}$.
:::

::: example The regression line for the revision data {#ex-line}
Find the regression line of $y$ on $x$ for the revision data, and use it to estimate the mark of a student who revises for $4.5$ hours.
::: solution
From [[#ex-sums]], $b = \frac{252}{47.6} \approx 5.294$. The means are $\bar{x} = 4.2$ and $\bar{y} = 54$, so

$$
a = 54 - 5.294 \times 4.2 \approx 31.76.
$$

The regression line is $y = 31.76 + 5.294x$ (to $4$ significant figures). For $x = 4.5$:

$$
y \approx 31.76 + 5.294 \times 4.5 \approx 55.6.
$$

The estimated mark is about $56$. (Keep the unrounded values in your calculator: rounding $b$ to $5.3$ and $a$ to $31.8$ would give $55.65$, still about $56$ here, but rounding early can do real damage.)
:::
:::

::: widget regression
points: 1,35; 2,40; 2,48; 3,45; 4,55; 4,52; 5,60; 6,62; 7,70; 8,73
degree: 1
residuals: true
x: 0, 10
y: 0, 100
caption: The revision data with the least-squares line $y \approx 31.76 + 5.29x$ and the residuals drawn as vertical segments. The line makes the total of the **squared** residuals as small as possible. Drag one point a long way up: because residuals are squared, the line moves a lot to reduce that one large residual — least squares is sensitive to outliers. Watch $R^2$, which for a straight line is $r^2$.
:::

::: definition Interpreting the coefficients {#def-interpret}
In the regression line $y = a + bx$:

- the **gradient** $b$ is the estimated change in $y$ for each increase of $1$ in $x$;
- the **intercept** $a$ is the estimated value of $y$ when $x = 0$ — meaningful only if $x = 0$ lies within, or close to, the range of the data.
:::

For the revision data: each extra hour of revision is associated with about $5.3$ more marks, and a student who does no revision would be expected to score about $32$ — just outside the data ($x$ from $1$ to $8$), so treat it with some care.

::: warning Regression of y on x is for predicting y
The line of $y$ on $x$ minimises **vertical** residuals: it is designed to predict $y$ from $x$. To estimate $x$ from a given $y$, you should in principle use the regression line of $x$ on $y$, which minimises horizontal residuals and is a different line unless the points are exactly on a line. Also, $x$ should be the **explanatory** variable (the one controlled or measured first, such as hours of revision) and $y$ the **response** variable. And as with any line of best fit, predictions outside the range of the data (**extrapolation**) are unreliable: for $x = 15$ hours the line "predicts" a mark of $111$ out of $100$.
:::

## Residuals and reliability {#sec-residuals}

The residuals are worth looking at one by one. A residual is positive when the point lies above the line (the actual value is more than predicted) and negative when it lies below. By [[#thm-regression]] the line passes through the mean point, so the residuals always add up to $0$ (you will prove this in an exercise).

::: example Reading residuals {#ex-residuals}
For the revision data, with regression line $y = 31.76 + 5.294x$:

(a) find the residual of the student who revised for $2$ hours and scored $48$;

(b) the residuals of the ten students, in order of $x$, have signs $-\,-\,+\,-\,+\,-\,+\,-\,+\,-$. What does this suggest about the linear model?
::: solution
(a) The predicted mark is $31.76 + 5.294 \times 2 \approx 42.35$, so the residual is $48 - 42.35 \approx 5.65$: this student scored about $5.6$ marks more than the line predicts for $2$ hours of revision.

(b) The signs alternate with no long runs of the same sign at either end or in the middle, so there is no sign of a curved pattern that a straight line misses. A linear model looks reasonable. If instead the residuals were positive at both ends and negative in the middle, the data would be curving upwards and a straight line would be the wrong model, however large $r$ was.
:::
:::

::: example How reliable is a prediction? {#ex-reliability}
A café records the midday temperature $t$ (°C, from $12$ to $28$) and the number of cold drinks sold $d$ on $20$ days. The regression line is $d = -14 + 4.5t$ and $r = 0.91$. Use the line to estimate the sales on a day of (a) $20$ °C, (b) $35$ °C, and comment on the reliability of each estimate.
::: solution
(a) $d = -14 + 4.5 \times 20 = 76$ drinks. This is interpolation, $r$ is high and there are $20$ days of data, so the estimate is fairly reliable.

(b) $d = -14 + 4.5 \times 35 = 143.5$, about $144$ drinks. This is extrapolation, well beyond the hottest day in the data ($28$ °C). The relationship may change — very hot days might keep customers at home, or the café may run out of stock — so this estimate is unreliable.

Note also that the intercept $-14$ ("$-14$ drinks at $0$ °C") is meaningless: $0$ °C is far outside the data, and sales cannot be negative.
:::
:::

::: quiz
A regression line predicts $y = 40$ at $x = 6$, and the data point at $x = 6$ is $(6, 37)$. What is its residual?
- [ ] $3$
- [x] $-3$
- [ ] $37$
- [ ] $0$, because the residuals add up to zero
::: solution
Residual $=$ actual $-$ predicted $= 37 - 40 = -3$. The point lies $3$ units below the line. The residuals add up to zero in total, but each one separately need not be zero.
:::
:::

## The correlation coefficient {#sec-pmcc}

The gradient $b$ depends on the units — measure revision in minutes and $b$ is divided by $60$ — and says nothing about how closely the points follow the line. For that we need a measure with no units.

::: definition Product moment correlation coefficient {#def-pmcc}
The **product moment correlation coefficient** (PMCC) of the data is

$$
r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}.
$$ {#eq-pmcc}
:::

::: theorem The range of r {#thm-range}
For any data, $-1 \le r \le 1$. Moreover $r = 1$ or $r = -1$ exactly when all the points lie on a straight line (with positive or negative gradient respectively).
:::

::: proof
By [[#thm-regression]], the smallest possible sum of squared residuals is

$$
S_{yy} - \frac{S_{xy}^2}{S_{xx}} = S_{yy}\left(1 - \frac{S_{xy}^2}{S_{xx}S_{yy}}\right) = S_{yy}(1 - r^2).
$$

A sum of squares cannot be negative, and $S_{yy} > 0$ (assuming the $y$-values are not all equal), so $1 - r^2 \ge 0$, i.e. $-1 \le r \le 1$.

Equality $r^2 = 1$ happens exactly when the minimum sum of squared residuals is $0$, that is, when every residual is $0$ and every point lies on the regression line. The sign of $r$ is the sign of $S_{xy}$, which is the sign of the gradient $b = S_{xy}/S_{xx}$.
:::

The proof also shows what $r^2$ means: the squared residuals around the best line add up to $S_{yy}(1 - r^2)$, compared with $S_{yy}$ around the horizontal line $y = \bar{y}$. So $r^2$ is the **fraction of the variation in $y$ explained by the line**. For $r = 0.9$, $r^2 = 0.81$: the line accounts for $81\%$ of the variation in $y$.

::: example The PMCC for the revision data {#ex-r}
Find the PMCC for the revision data and interpret it.
::: solution
$$
r = \frac{252}{\sqrt{47.6 \times 1396}} = \frac{252}{257.78} \approx 0.978.
$$

This is very strong positive correlation: the points lie close to a rising straight line. Also $r^2 \approx 0.956$, so about $96\%$ of the variation in the marks is accounted for by the linear relationship with revision time — in this small data set.
:::
:::

::: quiz
Which value of $r$ shows the strongest linear relationship?
- [ ] $0.75$
- [ ] $0.08$
- [x] $-0.92$
- [ ] $-0.4$
::: solution
The strength is shown by how close $\lvert r \rvert$ is to $1$; the sign only gives the direction. $\lvert -0.92 \rvert = 0.92$ is the largest.
:::
:::

::: example From summary statistics {#ex-summary}
For $8$ pairs of data, $\sum x = 40$, $\sum y = 120$, $\sum x^2 = 230$, $\sum y^2 = 1940$ and $\sum xy = 660$. Find the regression line of $y$ on $x$ and the PMCC.
::: solution
$$
S_{xx} = 230 - \frac{40^2}{8} = 30, \quad S_{yy} = 1940 - \frac{120^2}{8} = 140, \quad S_{xy} = 660 - \frac{40 \times 120}{8} = 60.
$$

So $b = \frac{60}{30} = 2$, and with $\bar{x} = 5$, $\bar{y} = 15$, $a = 15 - 2 \times 5 = 5$. The line is $y = 5 + 2x$, and

$$
r = \frac{60}{\sqrt{30 \times 140}} = \frac{60}{\sqrt{4200}} \approx 0.926.
$$
:::
:::

::: remark r measures straight-line association only
A value of $r$ near $0$ means there is no **linear** relationship — not that there is no relationship. Points on a parabola $y = x^2$ for $x$ from $-3$ to $3$ have $r = 0$ exactly, yet $y$ is completely determined by $x$. Always look at the scatter graph. And, as always, correlation does not prove causation: a third factor may drive both variables.
:::

::: widget plot
f: 1396 - 504*x + 47.6*x^2
x: 0, 10
y: 0, 1500
points: 5.294, 61.88
labels: sum of squared residuals
caption: For the revision data, the sum of squared residuals of the line through the mean point with gradient $b$ (on the horizontal axis) is the quadratic $1396 - 504b + 47.6b^2$. Its minimum, at $b = \frac{252}{47.6} \approx 5.29$, is $S_{yy}(1 - r^2) \approx 61.9$ — the least-squares line. The by-eye line $y = 5x + 33$ from the scatter-graph lesson has gradient $5$, near the bottom of the parabola but not at it.
:::

## Testing for correlation {#sec-testing}

Ten points can show a fairly large $r$ just by chance, even if the two variables are unrelated in the population. The test asks whether the sample value of $r$ is large enough to be evidence of correlation in the population.

::: definition Test for correlation {#def-correlation-test}
Let $\rho$ (the Greek letter rho) be the correlation coefficient of the whole population. To test for correlation, use

$$
H_0\colon \rho = 0 \qquad\text{against}\qquad H_1\colon \rho > 0, \quad H_1\colon \rho < 0 \quad\text{or}\quad H_1\colon \rho \ne 0.
$$

The test statistic is the sample PMCC $r$. Reject $H_0$ if $r$ lies beyond the **critical value** for the sample size $n$ and significance level (from tables): $r \ge$ critical value for $H_1\colon \rho > 0$, $r \le -$critical value for $H_1\colon \rho < 0$, and $\lvert r \rvert \ge$ the two-tailed critical value for $H_1\colon \rho \ne 0$.
:::

Critical values of $r$ (the test assumes the data come from a population in which both variables are normally distributed):

| $n$ | one-tailed $5\%$ | one-tailed $2.5\%$ (two-tailed $5\%$) | one-tailed $1\%$ |
|---|---|---|---|
| $5$ | $0.8054$ | $0.8783$ | $0.9343$ |
| $8$ | $0.6215$ | $0.7067$ | $0.7887$ |
| $10$ | $0.5494$ | $0.6319$ | $0.7155$ |
| $12$ | $0.4973$ | $0.5760$ | $0.6581$ |
| $15$ | $0.4409$ | $0.5140$ | $0.5923$ |
| $20$ | $0.3783$ | $0.4438$ | $0.5155$ |
| $30$ | $0.3061$ | $0.3610$ | $0.4226$ |

The critical values shrink as $n$ grows: with more points, a smaller correlation is enough to be convincing.

::: example Is the correlation significant? {#ex-test}
Test at the $1\%$ level whether there is positive correlation between revision time and marks, using the sample of $10$ students.
::: solution
$H_0\colon \rho = 0$, $H_1\colon \rho > 0$. One-tailed, $1\%$, $n = 10$: the critical value is $0.7155$.

$r = 0.978 > 0.7155$, so $r$ lies in the critical region. Reject $H_0$: there is strong evidence of positive correlation between revision time and test mark among students like these. (The test says nothing about cause — students who revise more may also differ in other ways.)
:::
:::

::: example A small sample {#ex-small}
A gardener measures the amount of fertiliser ($x$) and the yield ($y$) for $8$ plants and finds $r = -0.65$. Test at the $5\%$ level whether there is any correlation between fertiliser and yield.
::: solution
No direction was suspected in advance, so $H_0\colon \rho = 0$, $H_1\colon \rho \ne 0$. Two-tailed at $5\%$ with $n = 8$: the critical value is $0.7067$.

$\lvert r \rvert = 0.65 < 0.7067$, so do not reject $H_0$. There is insufficient evidence at the $5\%$ level of correlation between fertiliser and yield. A correlation of $-0.65$ looks substantial, but with only $8$ plants it could easily arise by chance.
:::
:::

::: application Straightening curves with logarithms
Many relationships are not straight lines: populations grow exponentially, and the period of a planet is a power of its distance from the Sun. Taking logarithms can straighten them. If $y = kb^x$, then $\log y = \log k + x\log b$, a straight line in $x$ and $\log y$; if $y = kx^n$, then $\log y = \log k + n\log x$. Scientists calculate the regression line and PMCC for the transformed data, then transform back (see [[exponentials-and-logarithms/exponential-equations]]). A value of $r$ close to $1$ for $\log y$ against $x$ supports an exponential model.
:::

::: history From Galton to Pearson
The method of least squares was published by Adrien-Marie Legendre in $1805$, to fit the orbits of comets; Carl Friedrich Gauss published his own account in $1809$. Francis Galton, studying the heights of parents and their children, found in the $1880$s that the children of exceptionally tall parents were, on average, less exceptional — **regression towards the mean** — and introduced correlation in $1888$. His follower Karl Pearson set out the formula for the product moment correlation coefficient in $1896$, which is why it is often called **Pearson's** correlation coefficient.
:::

## Where this leads {#sec-leads}

With several explanatory variables, least squares fits planes instead of lines (**multiple regression**), the workhorse of economics, medicine and machine learning. The test for correlation is one case of the general method of [[statistical-inference/hypothesis-testing]]; in further study you will see where the critical values come from (the $t$-distribution) and how to give confidence intervals for the gradient of a regression line.

::: summary
- $S_{xx} = \sum x^2 - \frac{(\sum x)^2}{n}$, $S_{yy} = \sum y^2 - \frac{(\sum y)^2}{n}$, $S_{xy} = \sum xy - \frac{\sum x \sum y}{n}$.
- The **least-squares regression line** of $y$ on $x$ minimises the sum of squared residuals: $b = \frac{S_{xy}}{S_{xx}}$, $a = \bar{y} - b\bar{x}$; it passes through $(\bar{x}, \bar{y})$.
- $b$ is the change in $y$ per unit of $x$; use the line of $y$ on $x$ to predict $y$, and only within the range of the data.
- The **PMCC** $r = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$ satisfies $-1 \le r \le 1$, with $\pm 1$ only for points exactly on a line; $r^2$ is the fraction of variation explained.
- To test $H_0\colon \rho = 0$, compare $r$ with the critical value for $n$ and the significance level; smaller samples need larger $\lvert r \rvert$.
- $r$ measures **linear** association only, and correlation does not prove causation.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-sxx level=1 check="30"}
For $10$ values of $x$, $\sum x = 30$ and $\sum x^2 = 120$. Find $S_{xx}$.
::: solution
$S_{xx} = 120 - \frac{30^2}{10} = 120 - 90 = 30$.
:::
:::

::: exercise {#exr-predict level=1 check="27"}
A regression line is $y = 12 + 3x$. Estimate $y$ when $x = 5$, and interpret the gradient.
::: solution
$y = 12 + 3 \times 5 = 27$. The gradient $3$ means that $y$ increases by about $3$ for each increase of $1$ in $x$.
:::
:::

::: exercise {#exr-significant level=1}
A sample of $15$ pairs gives $r = 0.47$. Test at the $5\%$ level whether there is positive correlation in the population.
::: solution
$H_0\colon \rho = 0$, $H_1\colon \rho > 0$. One-tailed $5\%$ with $n = 15$: critical value $0.4409$. Since $0.47 > 0.4409$, reject $H_0$: there is evidence of positive correlation.
:::
:::

::: exercise {#exr-line level=2 check="10"}
For some data, $S_{xy} = 45$, $S_{xx} = 18$, $\bar{x} = 4$ and $\bar{y} = 20$. Find the regression line of $y$ on $x$ and give the value of $a$.
::: solution
$b = \frac{45}{18} = 2.5$ and $a = 20 - 2.5 \times 4 = 10$. The line is $y = 10 + 2.5x$.
:::
:::

::: exercise {#exr-r level=2 check="-0.8"}
For some data, $S_{xx} = 40$, $S_{yy} = 90$ and $S_{xy} = -48$. Find $r$ and describe the correlation.
::: solution
$r = \frac{-48}{\sqrt{40 \times 90}} = \frac{-48}{\sqrt{3600}} = \frac{-48}{60} = -0.8$: fairly strong negative correlation.
:::
:::

::: exercise {#exr-residual level=2 check="0.8"}
The regression line for some data is $y = 3.2 + 1.5x$. One data point is $(4, 10)$. Find its residual.
::: solution
The predicted value is $3.2 + 1.5 \times 4 = 9.2$, so the residual is $10 - 9.2 = 0.8$: the point lies $0.8$ above the line.
:::
:::

::: exercise {#exr-small-r level=3 check="0.775"}
Five pairs of data are $(1, 2)$, $(2, 4)$, $(3, 5)$, $(4, 4)$, $(5, 5)$. Calculate $r$ to $3$ decimal places, and test at the $5\%$ level whether there is positive correlation.
::: hint
Work with deviations from the means $\bar{x} = 3$ and $\bar{y} = 4$.
:::
::: solution
The deviations are $x - \bar{x} = -2, -1, 0, 1, 2$ and $y - \bar{y} = -2, 0, 1, 0, 1$. So

$$
S_{xx} = 4 + 1 + 0 + 1 + 4 = 10, \quad S_{yy} = 4 + 0 + 1 + 0 + 1 = 6, \quad S_{xy} = 4 + 0 + 0 + 0 + 2 = 6,
$$

and $r = \frac{6}{\sqrt{60}} \approx 0.775$.

$H_0\colon \rho = 0$, $H_1\colon \rho > 0$; one-tailed $5\%$, $n = 5$: critical value $0.8054$. Since $0.775 < 0.8054$, do not reject $H_0$: there is insufficient evidence of positive correlation. With only $5$ points, even $r = 0.775$ could easily occur by chance.
:::
:::

::: exercise {#exr-sum-residuals level=3}
Prove that the residuals from the least-squares regression line always add up to $0$.
::: hint
Use $a = \bar{y} - b\bar{x}$.
:::
::: solution
$$
\sum e_i = \sum (y_i - a - bx_i) = n\bar{y} - na - bn\bar{x} = n(\bar{y} - a - b\bar{x}) = 0,
$$

because $a = \bar{y} - b\bar{x}$ by [[#thm-regression]]. The positive and negative residuals balance exactly, as for any line through the mean point.
:::
:::

::: exercise {#exr-coding level=3}
The data $x_i$ are coded as $u_i = \frac{x_i - 10}{2}$ and the data $y_i$ as $v_i = 5y_i + 3$. Prove that the PMCC of the $(u, v)$ data equals the PMCC of the $(x, y)$ data.
::: hint
Find $u_i - \bar{u}$ and $v_i - \bar{v}$ in terms of $x_i - \bar{x}$ and $y_i - \bar{y}$.
:::
::: solution
The mean of the $u_i$ is $\bar{u} = \frac{\bar{x} - 10}{2}$, so $u_i - \bar{u} = \frac{1}{2}(x_i - \bar{x})$. Similarly $\bar{v} = 5\bar{y} + 3$ and $v_i - \bar{v} = 5(y_i - \bar{y})$. Hence

$$
S_{uu} = \tfrac{1}{4}S_{xx}, \qquad S_{vv} = 25S_{yy}, \qquad S_{uv} = \tfrac{1}{2} \times 5 \, S_{xy} = \tfrac{5}{2}S_{xy},
$$

and

$$
r_{uv} = \frac{\frac{5}{2}S_{xy}}{\sqrt{\frac{1}{4}S_{xx} \times 25S_{yy}}} = \frac{\frac{5}{2}S_{xy}}{\frac{5}{2}\sqrt{S_{xx}S_{yy}}} = r_{xy}.
$$

Adding constants does not change deviations, and multiplying by positive constants scales numerator and denominator equally. (A negative multiplier would change the sign of $r$.)
:::
:::

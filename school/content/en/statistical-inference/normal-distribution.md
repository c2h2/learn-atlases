Measure the heights of a thousand adults, the masses of a thousand eggs, or the errors in a thousand careful measurements of the same distance, and draw a histogram of each. Again and again you will see the same shape: a single peak in the middle, falling away symmetrically on both sides, with very few values far from the centre. Drop balls through a Galton board and the same bell-shaped pile appears. This shape is the **normal distribution**, and it is the most important distribution in statistics.

In this lesson you will meet continuous random variables, whose probabilities are areas under a curve; learn the properties of the normal curve and its famous $68$–$95$–$99.7$ rule; turn any normal distribution into the **standard normal** distribution by **standardising**; find probabilities and, working backwards, values and unknown parameters; and use the normal curve to approximate binomial probabilities.

## Continuous random variables {#sec-continuous}

A height can be $165$ cm, $165.2$ cm, $165.23$ cm… There are no gaps between possible values, so we cannot list them and give each one a probability, as we did for the binomial distribution. Instead we follow the histogram ([[statistical-inference/cumulative-frequency-and-box-plots]]): there, the **area** of a bar showed how many values lay in a class. Divide every bar's height by the total frequency and the total area becomes $1$, so areas become proportions. With a huge data set and very narrow classes, the tops of the bars merge into a smooth curve.

::: definition Continuous random variable and probability density {#def-pdf}
A **continuous random variable** $X$ can take any value in an interval. Its distribution is described by a **probability density function** $f(x) \ge 0$, whose graph has total area $1$ underneath it. Probabilities are areas:

$$
\Prob(a \le X \le b) = \text{area under } y = f(x) \text{ between } x = a \text{ and } x = b = \int_a^b f(x)\,dx.
$$
:::

A single value has no width, so its area is $0$: $\Prob(X = a) = 0$ for a continuous variable. In particular $\Prob(X < a) = \Prob(X \le a)$; unlike the binomial case, it makes no difference whether the end point is included.

::: intuition What "a height of 170 cm" really means
Nobody is *exactly* $170$ cm tall, to infinitely many decimal places, so the probability of that is $0$. When we say someone is $170$ cm tall, we mean that their height rounds to $170$: it lies between $169.5$ and $170.5$ cm. That interval has a width, so it has a positive probability — for the heights model in [[#ex-heights]] below it is about $0.044$. Rounded measurements are really intervals, and this is the same idea as the continuity correction at the end of this lesson.
:::

## The normal distribution {#sec-normal}

::: definition Normal distribution {#def-normal}
A continuous random variable $X$ has the **normal distribution** with mean $\mu$ and variance $\sigma^2$ (standard deviation $\sigma > 0$), written $X \sim \Normal(\mu, \sigma^2)$, if its probability density function is

$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}} \, e^{-\frac{(x - \mu)^2}{2\sigma^2}}.
$$ {#eq-normal-pdf}
:::

You will never need to integrate this function by hand — there is no formula for its area in terms of ordinary functions — but its shape follows from the formula:

- The exponent $-\frac{(x - \mu)^2}{2\sigma^2}$ is $0$ at $x = \mu$ and negative everywhere else, so the curve has its **peak at the mean** $\mu$.
- It depends only on $(x - \mu)^2$, so the curve is **symmetrical about** $x = \mu$; the mean, median and mode are all equal to $\mu$.
- As $x$ moves away from $\mu$ the exponent becomes very negative, and the curve approaches the $x$-axis very quickly without reaching it.
- The curve has points of inflection at $x = \mu \pm \sigma$: the standard deviation is the distance from the centre to where the bell changes from curving down to curving out.

::: widget plot
f: exp(-(x - m)^2/(2*s^2))/(s*sqrt(2*pi)); exp(-x^2/2)/sqrt(2*pi)
x: -8, 8
y: 0, 0.85
sliders: m=0:-4:4:0.1; s=1:0.5:3:0.1
labels: $\Normal(m, s^2)$; $\Normal(0, 1)$
caption: The normal curve with mean $m$ and standard deviation $s$, against the standard normal curve. Changing $m$ slides the bell along without changing its shape. Increasing $s$ makes it wider and lower — it must, because the area underneath always stays $1$. Halve $s$ and the peak doubles in height.
:::

::: remark The 68–95–99.7 rule
For every normal distribution, about $68\%$ of values lie within $1$ standard deviation of the mean, about $95\%$ within $2$ standard deviations and about $99.7\%$ within $3$ standard deviations. (More precisely $68.27\%$, $95.45\%$ and $99.73\%$.) So values more than $3$ standard deviations from the mean are very rare — about $3$ in $1000$.
:::

::: example Using the 68–95–99.7 rule {#ex-rule}
The masses of eggs from a farm are modelled by $\Normal(60, 4^2)$, in grams. Estimate the percentage of eggs (a) between $56$ g and $64$ g, (b) heavier than $68$ g.
::: solution
(a) $56$ and $64$ are $\mu - \sigma$ and $\mu + \sigma$, so about $68\%$ of eggs lie between them.

(b) $68 = \mu + 2\sigma$. About $95\%$ lie within $2$ standard deviations, so about $5\%$ lie outside, and by symmetry half of that is above: about $2.5\%$ of eggs are heavier than $68$ g.
:::
:::

## The standard normal distribution {#sec-standard}

Every normal distribution has the same shape; only the centre and the scale change. So we need area tables for just one of them.

::: definition Standard normal distribution {#def-standard}
The **standard normal distribution** is $\Normal(0, 1)$, with mean $0$ and standard deviation $1$. A random variable with this distribution is usually called $Z$, and its cumulative probabilities are written

$$
\Phi(z) = \Prob(Z \le z),
$$

the area under the standard normal curve to the left of $z$. Values of $\Phi(z)$ are given by calculators (the "normal cumulative distribution" function) and in printed tables.
:::

A few values are worth knowing: $\Phi(0) = 0.5$, $\Phi(1) \approx 0.8413$, $\Phi(1.645) \approx 0.95$, $\Phi(1.96) \approx 0.975$, $\Phi(2) \approx 0.9772$. Printed tables give $\Phi(z)$ only for $z \ge 0$; the next rule gives the rest.

::: theorem Symmetry of the standard normal {#thm-symmetry}
For every $z$,

$$
\Phi(-z) = 1 - \Phi(z) \qquad\text{and}\qquad \Prob(Z > z) = 1 - \Phi(z).
$$
:::

::: proof
The total area under the curve is $1$, so the area to the right of $z$ is $1 - \Phi(z)$; that is the second statement. The standard normal curve is symmetrical about $0$, so reflecting in the vertical axis carries the region to the **left** of $-z$ exactly onto the region to the **right** of $z$. The two regions have the same area: $\Phi(-z) = \Prob(Z > z) = 1 - \Phi(z)$.
:::

::: theorem Standardising {#thm-standardise}
If $X \sim \Normal(\mu, \sigma^2)$, then $Z = \dfrac{X - \mu}{\sigma}$ has the standard normal distribution, and

$$
\Prob(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right).
$$ {#eq-standardise}
:::

::: proof
Compare [[#eq-normal-pdf]] with the standard normal density $\varphi(z) = \frac{1}{\sqrt{2\pi}}e^{-z^2/2}$. Writing $z = \frac{x - \mu}{\sigma}$, we get $f(x) = \frac{1}{\sigma}\varphi(z)$. So the graph of $f$ is the graph of $\varphi$ stretched horizontally by the factor $\sigma$, squashed vertically by the factor $\frac{1}{\sigma}$, and moved $\mu$ to the right (see [[functions-and-graphs/transformations-of-graphs]]). The region under $\varphi$ to the left of $z$ is carried onto the region under $f$ to the left of $x = \mu + \sigma z$. A horizontal stretch by $\sigma$ multiplies areas by $\sigma$, the vertical squash multiplies them by $\frac{1}{\sigma}$, and the translation does not change them, so the two areas are equal:

$$
\Prob(X \le \mu + \sigma z) = \Phi(z).
$$

Putting $z = \frac{x - \mu}{\sigma}$ gives [[#eq-standardise]].
:::

The standardised value $z = \frac{x - \mu}{\sigma}$ is called the **$z$-score** of $x$: it says how many standard deviations $x$ lies above (or, if negative, below) the mean. Standardising lets us compare values on different scales: a mark with $z = 1.5$ in one test is more exceptional than a mark with $z = 0.8$ in another, whatever the raw marks.

::: example Heights {#ex-heights}
The heights of adult women in a population are modelled by $X \sim \Normal(165, 7^2)$, in centimetres. Find the probability that a woman chosen at random is (a) shorter than $170$ cm, (b) between $155$ cm and $175$ cm.
::: solution
(a) Standardise: $z = \frac{170 - 165}{7} \approx 0.714$, so

$$
\Prob(X < 170) = \Phi(0.714) \approx 0.7625.
$$

(b) The $z$-scores are $\frac{155 - 165}{7} \approx -1.429$ and $\frac{175 - 165}{7} \approx 1.429$. By symmetry,

$$
\Prob(155 < X < 175) = \Phi(1.429) - \Phi(-1.429) = 2\Phi(1.429) - 1 \approx 2 \times 0.9234 - 1 = 0.8469.
$$

A calculator's normal cumulative function gives these directly from the lower limit, upper limit, $\mu$ and $\sigma$, with no need to standardise — but standardising is how you check the answer is sensible and how the next problems are solved.
:::
:::

::: widget distribution
dist: normal
params: mu=165, sigma=7
a: 155
b: 175
caption: $\Normal(165, 7^2)$ with $\Prob(155 \le X \le 175) \approx 0.847$ shaded, as in [[#ex-heights]]. Move the limits to $158$ and $172$ (one standard deviation either side) and the area is about $0.68$; to $151$ and $179$ (two standard deviations) about $0.95$. Switch on the CDF to see $\Prob(X \le x)$ as a curve rising from $0$ to $1$.
:::

::: quiz
$Z \sim \Normal(0, 1)$ and $\Phi(1.2) = 0.8849$. What is $\Prob(Z > -1.2)$?
- [ ] $0.1151$
- [x] $0.8849$
- [ ] $0.7698$
- [ ] $0.5$
::: solution
By symmetry, the area to the right of $-1.2$ equals the area to the left of $1.2$, which is $0.8849$.
:::
:::

::: warning Divide by σ, not by σ²
In $X \sim \Normal(\mu, \sigma^2)$ the second number is the **variance**. For $X \sim \Normal(50, 16)$ the standard deviation is $\sqrt{16} = 4$, and the $z$-score of $56$ is $\frac{56 - 50}{4} = 1.5$, not $\frac{6}{16}$. Calculators also ask for the standard deviation. Writing $\Normal(50, 4^2)$ avoids the slip.
:::

::: example Comparing with z-scores {#ex-zscores}
Ali scored $74$ in a maths test where the marks had mean $62$ and standard deviation $8$, and $70$ in an English test with mean $55$ and standard deviation $12$. In which test did Ali do better compared with the other students?
::: solution
The $z$-scores are

$$
z_{\text{maths}} = \frac{74 - 62}{8} = 1.5, \qquad z_{\text{English}} = \frac{70 - 55}{12} = 1.25.
$$

Ali's maths mark is $1.5$ standard deviations above the mean, the English mark only $1.25$. Relative to the other students, Ali did better in maths, even though the raw gain over the mean ($12$ marks against $15$) looks smaller. If both sets of marks are roughly normal, Ali beat about $\Phi(1.5) \approx 93\%$ of the class in maths and about $\Phi(1.25) \approx 89\%$ in English.
:::
:::

::: example Normal, then binomial {#ex-eggs}
Egg masses are modelled by $\Normal(60, 4^2)$ in grams, and an egg heavier than $65$ g is sold as "large". Eggs are packed in boxes of $6$, chosen at random. Find the probability that a box contains at least $2$ large eggs.
::: solution
First the probability that one egg is large:

$$
p = \Prob(X > 65) = 1 - \Phi\!\left(\frac{65 - 60}{4}\right) = 1 - \Phi(1.25) \approx 0.1056.
$$

The number of large eggs in a box is then $L \sim \mathrm{B}(6, 0.1056)$, assuming the eggs are independent. So

$$
\Prob(L \ge 2) = 1 - \Prob(L \le 1) = 1 - (1 - p)^6 - 6p(1 - p)^5 \approx 0.126.
$$

Problems like this, where one distribution provides the $p$ for another, are common in exams: keep the unrounded value of $p$ in your calculator for the second step.
:::
:::

::: remark Is a normal model sensible?
A normal model gives a small but positive probability to every value, even impossible ones such as negative heights. That does not matter when those values are many standard deviations from the mean — the probabilities are tiny. Before using a normal model for data, check that a histogram is roughly symmetrical and bell-shaped, that the mean and median are close, and that about $95\%$ of the data lie within $2$ standard deviations of the mean. Waiting times and incomes, which are strongly skewed, are usually **not** normal.
:::

## Working backwards {#sec-inverse}

Often the probability is known and a value is wanted: "how tall must a doorway be for $99\%$ of people?", "what mark is needed to be in the top $10\%$?" This needs the **inverse normal** function, which turns an area to the left into a value: $z = \Phi^{-1}(p)$.

::: example The top 10% {#ex-top-ten}
Heights are modelled by $\Normal(165, 7^2)$. Find the height that is exceeded by only $10\%$ of women.
::: solution
We want $h$ with $\Prob(X > h) = 0.1$, so $\Prob(X < h) = 0.9$. The inverse normal function gives $\Phi^{-1}(0.9) \approx 1.2816$, so $h$ is $1.2816$ standard deviations above the mean:

$$
h = 165 + 1.2816 \times 7 \approx 174.0 \text{ cm}.
$$
:::
:::

The same idea finds an unknown mean or standard deviation: write the given probability as a $z$-score equation, then solve it.

::: example Filling bags of flour {#ex-flour}
A machine fills bags of flour. The mass in a bag is normally distributed with standard deviation $0.015$ kg. The mean $\mu$ can be set. The bags are labelled $1$ kg, and only $2\%$ may contain less than $1$ kg. Find the smallest $\mu$ that achieves this.
::: solution
We need $\Prob(X < 1) = 0.02$. Since $\Phi^{-1}(0.02) \approx -2.0537$, the value $1$ must be $2.0537$ standard deviations **below** the mean:

$$
\frac{1 - \mu}{0.015} = -2.0537 \quad\Rightarrow\quad \mu = 1 + 2.0537 \times 0.015 \approx 1.031 \text{ kg}.
$$

The machine must be set to about $1.031$ kg, giving away $31$ g of flour per bag on average. A more precise machine (smaller $\sigma$) could be set closer to $1$ kg, saving flour.
:::
:::

::: example Both parameters unknown {#ex-both}
The times taken to complete a puzzle are normally distributed. $10\%$ of people take less than $20$ minutes and $5\%$ take more than $35$ minutes. Find the mean and standard deviation.
::: solution
Write each fact as a $z$-score equation. $\Prob(X < 20) = 0.1$ and $\Phi^{-1}(0.1) \approx -1.2816$; $\Prob(X < 35) = 0.95$ and $\Phi^{-1}(0.95) \approx 1.6449$. So

$$
\begin{aligned}
20 - \mu &= -1.2816\,\sigma, \\
35 - \mu &= 1.6449\,\sigma.
\end{aligned}
$$

Subtracting the first equation from the second: $15 = 2.9265\,\sigma$, so $\sigma \approx 5.126$. Then $\mu = 20 + 1.2816 \times 5.126 \approx 26.57$. The mean is about $26.6$ minutes and the standard deviation about $5.1$ minutes.
:::
:::

## Approximating the binomial {#sec-approximation}

The Galton board showed binomial histograms turning into a bell. Abraham de Moivre proved that this always happens when $n$ is large: the binomial distribution $\mathrm{B}(n, p)$ is close to the normal distribution with the same mean and variance.

::: widget galton
rows: 16
balls: 500
p: 0.5
caption: Each ball's slot is a value of $\mathrm{B}(16, \frac{1}{2})$, and the pile is its histogram, with the matching normal curve. Run it again with $p = 0.2$: for a small number of rows the pile is lopsided, and the bell fits less well. That is why the approximation below needs $np$ and $n(1 - p)$ to be reasonably large — the pile must have room to spread out on both sides of its centre.
:::

::: definition Normal approximation and continuity correction {#def-approx}
If $X \sim \mathrm{B}(n, p)$ with $n$ large and $p$ not too close to $0$ or $1$ (a common rule: $np > 5$ and $n(1 - p) > 5$), then $X$ is approximately $Y \sim \Normal\big(np, np(1 - p)\big)$. Because $X$ is discrete, each whole number $r$ is represented by the interval from $r - \frac{1}{2}$ to $r + \frac{1}{2}$ — the base of the histogram bar for $r$. This **continuity correction** gives, for example,

$$
\Prob(X \le r) \approx \Prob\big(Y < r + \tfrac{1}{2}\big), \qquad \Prob(X \ge r) \approx \Prob\big(Y > r - \tfrac{1}{2}\big).
$$
:::

::: example A normal approximation {#ex-approx}
$X \sim \mathrm{B}(60, 0.4)$. Use a normal approximation to estimate $\Prob(X \le 20)$, and compare with the exact value.
::: solution
$np = 24 > 5$ and $n(1 - p) = 36 > 5$, so the approximation is reasonable. The mean is $24$ and the variance $60 \times 0.4 \times 0.6 = 14.4$, so $Y \sim \Normal(24, 14.4)$ with $\sigma = \sqrt{14.4} \approx 3.795$.

"$X \le 20$" includes the whole bar for $20$, which reaches $20.5$:

$$
\Prob(X \le 20) \approx \Prob(Y < 20.5) = \Phi\!\left(\frac{20.5 - 24}{3.795}\right) = \Phi(-0.922) \approx 0.1782.
$$

The exact binomial value is $0.1786$, very close. Without the continuity correction, $\Phi\big(\frac{20 - 24}{3.795}\big) \approx 0.1459$ — far worse, because it leaves out half of the bar for $20$.
:::
:::

::: widget distribution
dist: binomial
params: n=60, p=0.4
a: 0
b: 20
normal: true
caption: $\mathrm{B}(60, 0.4)$ with $\Prob(X \le 20)$ shaded and the approximating normal curve $\Normal(24, 14.4)$ drawn over the bars. The curve passes through the tops of the bars; the bar for $20$ stretches from $19.5$ to $20.5$, which is why the continuity correction uses $20.5$. Lower $n$ to $10$ and set $p = 0.1$: the bars become skewed and the curve no longer fits.
:::

::: warning When to use a continuity correction
Use a continuity correction only when a **discrete** variable (a count) is approximated by a continuous one. If the variable is already continuous — a height, a mass, a time — there are no bars and no half-units to add: $\Prob(X < 20)$ for $X \sim \Normal(24, 14.4)$ is $\Phi\big(\frac{20 - 24}{3.795}\big)$, with no $20.5$. And when you have a calculator that computes binomial probabilities exactly, use them; the approximation is for when $n$ is too large for tables, or for seeing the shape of the answer quickly.
:::

::: quiz
$X \sim \mathrm{B}(100, 0.5)$ is approximated by $Y \sim \Normal(50, 25)$. Which expression approximates $\Prob(X < 45)$?
- [ ] $\Prob(Y < 45)$
- [ ] $\Prob(Y < 45.5)$
- [x] $\Prob(Y < 44.5)$
- [ ] $\Prob(Y < 44)$
::: solution
"$X < 45$" means $X \le 44$, which includes the bar for $44$, reaching up to $44.5$. So $\Prob(X < 45) \approx \Prob(Y < 44.5)$.
:::
:::

::: application Why so many things are normal
The **central limit theorem**, one of the great results of probability, says that the sum or average of many small independent random effects is approximately normally distributed, whatever the distribution of each effect. A person's height depends on many genes and many influences of diet and health; a measurement error is the sum of many tiny disturbances; the mean of a sample adds up many independent values. That is why the bell curve appears so often — and why, in [[statistical-inference/hypothesis-testing]], the mean of a sample can be treated as normal.
:::

::: history De Moivre and Gauss
In $1733$ Abraham de Moivre, a French mathematician living in London, found the normal curve as an approximation to binomial probabilities for large numbers of coin tosses. In $1809$ Carl Friedrich Gauss used the same curve to describe errors in astronomical observations and to justify the method of least squares, and the curve is still often called the **Gaussian** distribution. The name "normal" became common later in the nineteenth century.
:::

## Where this leads {#sec-leads}

Standardising and the values $\Phi^{-1}(0.95) \approx 1.645$ and $\Phi^{-1}(0.975) \approx 1.96$ are the tools of [[statistical-inference/hypothesis-testing]], where a sample mean is compared with a claimed population mean. In further study the normal distribution is the starting point for confidence intervals, the $t$-distribution and much of modern statistics.

::: summary
- A **continuous** random variable has a probability density function; probabilities are **areas** under it, and $\Prob(X = a) = 0$.
- $X \sim \Normal(\mu, \sigma^2)$ is bell-shaped and symmetrical about $\mu$; about $68\%$, $95\%$, $99.7\%$ of values lie within $1$, $2$, $3$ standard deviations of the mean.
- **Standardise** with $z = \frac{x - \mu}{\sigma}$; then $\Prob(X \le x) = \Phi(z)$, and $\Phi(-z) = 1 - \Phi(z)$.
- To work backwards, use the inverse normal: $x = \mu + \sigma\,\Phi^{-1}(p)$; unknown $\mu$ or $\sigma$ come from $z$-score equations.
- For large $n$, $\mathrm{B}(n, p) \approx \Normal\big(np, np(1 - p)\big)$; use a **continuity correction** of $\frac{1}{2}$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-phi level=1 check="0.9332"}
$Z \sim \Normal(0, 1)$. Find $\Prob(Z < 1.5)$ to $4$ decimal places.
::: solution
$\Prob(Z < 1.5) = \Phi(1.5) = 0.9332$ to $4$ d.p.
:::
:::

::: exercise {#exr-above level=1 check="0.0668"}
$X \sim \Normal(50, 16)$. Find $\Prob(X > 56)$ to $4$ decimal places.
::: solution
$\sigma = 4$, so $z = \frac{56 - 50}{4} = 1.5$ and $\Prob(X > 56) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.
:::
:::

::: exercise {#exr-iq level=1 check="95"}
Scores on a test are modelled by $\Normal(100, 15^2)$. Use the $68$–$95$–$99.7$ rule to estimate the percentage of scores between $70$ and $130$.
::: solution
$70 = 100 - 2 \times 15$ and $130 = 100 + 2 \times 15$, so the interval is the mean $\pm 2$ standard deviations: about $95\%$.
:::
:::

::: exercise {#exr-between level=2 check="0.6677"}
$X \sim \Normal(50, 4^2)$. Find $\Prob(45 < X < 53)$ to $4$ decimal places.
::: solution
The $z$-scores are $\frac{45 - 50}{4} = -1.25$ and $\frac{53 - 50}{4} = 0.75$. So

$$
\Prob(45 < X < 53) = \Phi(0.75) - \Phi(-1.25) = 0.77337 - 0.10565 = 0.6677 \ (4 \text{ d.p.}).
$$
:::
:::

::: exercise {#exr-inverse level=2 check="241.1"}
The lifetimes of batteries are modelled by $\Normal(200, 25^2)$, in hours. Find, to $1$ decimal place, the lifetime exceeded by only $5\%$ of batteries.
::: solution
We need $\Prob(X < a) = 0.95$, and $\Phi^{-1}(0.95) \approx 1.6449$. So $a = 200 + 1.6449 \times 25 \approx 241.1$ hours.
:::
:::

::: exercise {#exr-continuity level=2 check="0.1015"}
$X \sim \mathrm{B}(50, 0.5)$. Use a normal approximation with a continuity correction to estimate $\Prob(X \ge 30)$, to $4$ decimal places.
::: solution
$np = 25$, $np(1 - p) = 12.5$, so $Y \sim \Normal(25, 12.5)$, $\sigma = \sqrt{12.5} \approx 3.536$. "$X \ge 30$" starts at the bar for $30$, which begins at $29.5$:

$$
\Prob(X \ge 30) \approx \Prob(Y > 29.5) = 1 - \Phi\!\left(\frac{4.5}{3.536}\right) = 1 - \Phi(1.273) \approx 0.1015.
$$

(The exact binomial value is $0.1013$.)
:::
:::

::: exercise {#exr-find-sigma level=3 check="7.80"}
$X \sim \Normal(80, \sigma^2)$ and $\Prob(X > 90) = 0.1$. Find $\sigma$ to $3$ significant figures.
::: hint
$90$ must be $\Phi^{-1}(0.9)$ standard deviations above the mean.
:::
::: solution
$\Prob(X < 90) = 0.9$, so $\frac{90 - 80}{\sigma} = \Phi^{-1}(0.9) \approx 1.2816$, giving $\sigma = \frac{10}{1.2816} \approx 7.80$.
:::
:::

::: exercise {#exr-find-both level=3 check="15.17"}
$X$ is normally distributed with $\Prob(X < 12) = 0.2$ and $\Prob(X > 20) = 0.1$. Find the mean of $X$ to $2$ decimal places.
::: hint
Form two equations in $\mu$ and $\sigma$ using $\Phi^{-1}(0.2)$ and $\Phi^{-1}(0.9)$.
:::
::: solution
$\Phi^{-1}(0.2) \approx -0.8416$ and $\Phi^{-1}(0.9) \approx 1.2816$, so

$$
12 - \mu = -0.8416\,\sigma, \qquad 20 - \mu = 1.2816\,\sigma.
$$

Subtracting: $8 = 2.1232\,\sigma$, so $\sigma \approx 3.768$. Then $\mu = 12 + 0.8416 \times 3.768 \approx 15.17$.
:::
:::

::: exercise {#exr-within level=3 check="1.96"}
Prove that for $z > 0$, $\Prob(-z < Z < z) = 2\Phi(z) - 1$. Hence find, to $2$ decimal places, the value of $z$ for which $95\%$ of the standard normal distribution lies between $-z$ and $z$.
::: hint
Use [[#thm-symmetry]].
:::
::: solution
$\Prob(-z < Z < z) = \Phi(z) - \Phi(-z) = \Phi(z) - \big(1 - \Phi(z)\big) = 2\Phi(z) - 1$.

For $95\%$: $2\Phi(z) - 1 = 0.95$ gives $\Phi(z) = 0.975$, so $z = \Phi^{-1}(0.975) \approx 1.96$. This is the famous "$1.96$": $95\%$ of a normal distribution lies within $1.96$ standard deviations of the mean.
:::
:::

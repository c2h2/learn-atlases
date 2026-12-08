In [[exponentials-and-logarithms/exponential-growth]] we asked how many years it takes a population growing by $1.5\%$ a year to double, and answered by trial and improvement: try $40$ years, then $46$, then $47$. It worked, but it was slow, and it would not give an exact answer to a question such as "when exactly will the sample's mass be $10$ g?". With the laws of logarithms from [[exponentials-and-logarithms/laws-of-logarithms]] and the natural logarithm from [[exponentials-and-logarithms/e-and-ln]] we can now solve every such equation in a line or two.

This chapter brings the whole course together. We solve exponential equations and inequalities, including some that turn out to be quadratics in disguise; we build exponential models from real information and use them to make predictions; and we learn a technique used in every science laboratory — turning curved graphs into straight lines by taking logarithms, so that the constants of a model can be read off with a ruler.

## Taking logs of both sides {#sec-taking-logs}

The key move is to take the logarithm of both sides of an equation. This is allowed because both sides are positive and equal, so their logarithms are equal too. Then the power law $\log(x^k) = k\log x$ brings the unknown down from the index.

::: theorem Solving a^x = b {#thm-solve}
Let $a > 0$ with $a \ne 1$. If $b > 0$, the equation $a^x = b$ has exactly one real solution,

$$
x = \log_a b = \frac{\ln b}{\ln a} = \frac{\log_{10} b}{\log_{10} a}.
$$ {#eq-solve}

If $b \le 0$, it has no real solution.
:::

::: proof
If $b \le 0$ there is no solution, because $a^x > 0$ for every real $x$. If $b > 0$, the equation $a^x = b$ says, by the definition of a logarithm, that $x = \log_a b$; there is only one such $x$, because $a^x$ is either increasing or decreasing. Alternatively, take $\ln$ of both sides: $\ln(a^x) = \ln b$, so $x\ln a = \ln b$; and $\ln a \ne 0$ because $a \ne 1$, so $x = \dfrac{\ln b}{\ln a}$. Using $\log_{10}$ instead of $\ln$ gives the same number, by the change-of-base rule.
:::

It does not matter whether you use $\ln$ or $\log_{10}$, as long as you use the same one throughout. Most people use $\ln$, because exam answers are often asked for in terms of $\ln$, and because it is the logarithm that appears in calculus.

::: example Taking logs {#ex-take-logs}
Solve, giving answers to $3$ significant figures: (a) $5^x = 12$, (b) $3^{2x - 1} = 7$, (c) $2^{x + 1} = 3^x$.
::: solution
(a) $x\ln 5 = \ln 12$, so $x = \dfrac{\ln 12}{\ln 5} = 1.54$.

(b) Take $\ln$: $(2x - 1)\ln 3 = \ln 7$. Divide by $\ln 3$, then solve the linear equation:

$$
2x - 1 = \frac{\ln 7}{\ln 3} = 1.7712\ldots \quad\Longrightarrow\quad x = \frac{2.7712\ldots}{2} = 1.39.
$$

(c) Here the unknown is in both indices. Take $\ln$ of both sides and expand:

$$
(x + 1)\ln 2 = x\ln 3 \quad\Longrightarrow\quad x\ln 2 + \ln 2 = x\ln 3 \quad\Longrightarrow\quad \ln 2 = x(\ln 3 - \ln 2).
$$

So $x = \dfrac{\ln 2}{\ln 3 - \ln 2} = \dfrac{\ln 2}{\ln 1.5} = 1.71$. Check: $2^{2.71} \approx 6.54$ and $3^{1.71} \approx 6.54$. ✓
:::
:::

::: warning Take the log of each whole side
When you take logs, the log applies to the *whole* of each side. From $3 \times 2^x = 20$ you may not write $\ln 3 \times x\ln 2 = \ln 20$, nor $3x\ln 2 = \ln 20$. Either divide by $3$ first ($2^x = \tfrac{20}{3}$, so $x = \dfrac{\ln(20/3)}{\ln 2} \approx 2.74$), or use the product law correctly: $\ln 3 + x\ln 2 = \ln 20$. And an equation with a sum of exponentials, such as $2^x + 2^{x+1} = 12$, cannot be solved by taking logs of each term; factorise first: $2^x(1 + 2) = 12$, so $2^x = 4$ and $x = 2$.
:::

::: quiz
What is the exact solution of $e^{3x} = 20$?
- [ ] $\dfrac{20}{3e}$
- [x] $\dfrac{\ln 20}{3}$
- [ ] $3\ln 20$
- [ ] $\ln\dfrac{20}{3}$
::: solution
Taking $\ln$ of both sides gives $3x = \ln 20$, so $x = \dfrac{\ln 20}{3} \approx 0.999$.
:::
:::

## Equations that are quadratics in disguise {#sec-quadratic}

Some exponential equations contain both $a^x$ and $a^{2x}$. Since $a^{2x} = \left(a^x\right)^2$, the substitution $u = a^x$ turns them into quadratic equations, which you can solve by the methods of [[quadratics/solving-quadratics]]. Because $u = a^x$ must be positive, any negative or zero value of $u$ gives no solution and is rejected.

::: example A substitution {#ex-substitution}
Solve (a) $4^x - 6 \times 2^x + 8 = 0$, (b) $9^x - 3^{x + 1} - 10 = 0$.
::: solution
(a) $4^x = \left(2^2\right)^x = \left(2^x\right)^2$. Let $u = 2^x$:

$$
u^2 - 6u + 8 = 0 \quad\Longrightarrow\quad (u - 2)(u - 4) = 0 \quad\Longrightarrow\quad u = 2 \text{ or } u = 4.
$$

So $2^x = 2$, giving $x = 1$, or $2^x = 4$, giving $x = 2$.

(b) $9^x = \left(3^x\right)^2$ and $3^{x+1} = 3 \times 3^x$. Let $u = 3^x$:

$$
u^2 - 3u - 10 = 0 \quad\Longrightarrow\quad (u - 5)(u + 2) = 0 \quad\Longrightarrow\quad u = 5 \text{ or } u = -2.
$$

$3^x = -2$ is impossible, since $3^x > 0$. So $3^x = 5$, giving $x = \dfrac{\ln 5}{\ln 3} \approx 1.46$: just one solution.
:::
:::

The same substitution works for equations in $e^x$ and $e^{2x}$, as in the last exercises of [[exponentials-and-logarithms/e-and-ln]], and for equations with logarithms such as $(\ln x)^2 - 3\ln x + 2 = 0$, where $u = \ln x$ gives $u = 1$ or $u = 2$, so $x = e$ or $x = e^2$. Look out for the clue: one term is the square of another, apart from a constant factor.

## Inequalities {#sec-inequalities}

"How many years until the value is **less than** £$5000$?" and "how many layers of glass are needed to cut the light to **below** $10\%$?" are questions about exponential inequalities. They are solved like equations, by taking logs of both sides, with one extra point of care.

::: theorem Logs keep or reverse inequalities {#thm-inequality}
For positive numbers $p$ and $q$: $p < q$ if and only if $\ln p < \ln q$. Consequently, if $c > 0$ then $cx < d$ gives $x < \dfrac{d}{c}$, but if $c < 0$ then $cx < d$ gives $x > \dfrac{d}{c}$. In particular, dividing by $\ln a$ with $0 < a < 1$ reverses an inequality, because $\ln a < 0$.
:::

::: proof
$\ln$ is an increasing function ([[exponentials-and-logarithms/logarithms#thm-log-graph]]), so $p < q$ implies $\ln p < \ln q$; and $e^x$ is increasing, so $\ln p < \ln q$ implies $e^{\ln p} < e^{\ln q}$, that is $p < q$. The statements about dividing are the ordinary rules for inequalities from [[expressions-and-equations/inequalities]]: dividing by a negative number reverses the inequality. Finally, if $0 < a < 1$ then $\ln a < \ln 1 = 0$.
:::

::: example Investment and decay {#ex-inequalities}
(a) £$1000$ is invested at $4\%$ per year. After how many complete years will it first be worth more than £$2000$? (b) Each sheet of tinted glass lets through $90\%$ of the light that reaches it. What is the smallest number of sheets that lets through less than $10\%$ of the light?
::: solution
(a) We need $1000 \times 1.04^n > 2000$, that is $1.04^n > 2$. Taking $\ln$ (which keeps the inequality):

$$
n\ln 1.04 > \ln 2 \quad\Longrightarrow\quad n > \frac{\ln 2}{\ln 1.04} = 17.67\ldots
$$

Dividing by $\ln 1.04 > 0$ keeps the direction. So $n = 18$ years. Check: $1.04^{17} \approx 1.948$ and $1.04^{18} \approx 2.026$. ✓

(b) We need $0.9^n < 0.1$. Taking $\ln$: $n\ln 0.9 < \ln 0.1$. Now $\ln 0.9 \approx -0.105$ is **negative**, so dividing by it reverses the inequality:

$$
n > \frac{\ln 0.1}{\ln 0.9} = 21.85\ldots
$$

So $22$ sheets are needed. Check: $0.9^{21} \approx 0.109$ and $0.9^{22} \approx 0.098$. ✓
:::
:::

::: warning Dividing by a negative logarithm
In part (b), dividing by $\ln 0.9$ without reversing the inequality would give $n < 21.85$, which says that *fewer* sheets of glass block *more* light — absurd. The logarithm of any number between $0$ and $1$ is negative. When the base of the power is less than $1$, expect the inequality to flip, and check your answer by substituting the whole numbers on either side of the boundary.
:::

## Building and using models {#sec-modelling}

In real problems the model is not given: we are told a few facts and must find the constants. For $y = Ae^{kt}$ or $y = Ab^t$ there are two constants, so two pieces of information are needed. The value at $t = 0$ gives $A$ at once; any other value then gives $k$ or $b$ by taking logs.

::: example A depreciating car {#ex-car}
A car is worth £$20\,000$ when new and £$12\,000$ after $3$ years. Its value is modelled by $V = Ae^{-kt}$, where $t$ is the age in years. (a) Find $A$ and the exact value of $k$. (b) After how long, according to the model, is the car worth £$5000$? (c) Comment on the model.
::: solution
(a) At $t = 0$, $V = A = 20\,000$. At $t = 3$:

$$
20\,000e^{-3k} = 12\,000 \quad\Longrightarrow\quad e^{-3k} = 0.6 \quad\Longrightarrow\quad -3k = \ln 0.6 \quad\Longrightarrow\quad k = \frac{1}{3}\ln\frac{5}{3} \approx 0.170.
$$

(b) $20\,000e^{-kt} = 5000$ gives $e^{-kt} = \tfrac{1}{4}$, so $kt = \ln 4$ and

$$
t = \frac{\ln 4}{k} = \frac{3\ln 4}{\ln(5/3)} \approx 8.14 \text{ years}.
$$

(c) The model says the car loses the same percentage of its value every year — about $16\%$, since $e^{-k} \approx 0.843$. Real cars often lose value fastest in the first year, and an old car is never worth less than its scrap value, while the model's value tends to $0$. So the model is reasonable for the first several years but should not be trusted far into the future.
:::
:::

::: example When does one population overtake another? {#ex-overtake}
Town A has $5000$ people and grows by $2\%$ a year; town B has $3000$ people and grows by $5\%$ a year. After how many years will B first be larger than A?
::: solution
After $t$ years the populations are $5000 \times 1.02^t$ and $3000 \times 1.05^t$. They are equal when

$$
3000 \times 1.05^t = 5000 \times 1.02^t \quad\Longrightarrow\quad \left(\frac{1.05}{1.02}\right)^t = \frac{5}{3},
$$

after dividing both sides by $3000 \times 1.02^t$. Taking $\ln$:

$$
t = \frac{\ln(5/3)}{\ln(1.05/1.02)} = 17.6\ldots
$$

Since $\tfrac{1.05}{1.02} > 1$, the ratio of B to A keeps increasing, so B is larger for every $t$ after $17.6$. Counting whole years, B is first larger after $18$ years. Check: after $17$ years A has about $7001$ and B about $6876$; after $18$ years A has about $7141$ and B about $7220$. ✓
:::
:::

The trick in this example — collecting the two exponentials on one side as a single power, $\left(\tfrac{1.05}{1.02}\right)^t$ — is worth remembering. It turns an equation with two different bases into one with a single base, which takes one logarithm to solve. Taking $\ln$ of both sides straight away also works: $\ln 3000 + t\ln 1.05 = \ln 5000 + t\ln 1.02$, a linear equation in $t$ that gives the same answer.

Good modelling answers always say something about the **limitations** of the model: over what range of time it is believable, what happens to it in the long run, and whether that makes sense. Exponential growth models are especially dangerous for long-term predictions, because they grow without limit.

## Straight lines from logarithms {#sec-straight-lines}

Suppose an experiment produces pairs of measurements $(x, y)$ that lie on a curve. If the relationship is of the form $y = ax^n$ or $y = ab^x$, taking logarithms turns the curve into a straight line, as you can see from the laws of logarithms. A straight line is much easier to recognise and to measure than a curve: you can check it with a ruler, and its gradient and intercept give the unknown constants.

::: theorem Logarithmic straight lines {#thm-lines}
Let $a > 0$.

1. If $y = ax^n$ (with $x > 0$), then $\log y = n\log x + \log a$. So the graph of $\log y$ against $\log x$ is a straight line with **gradient $n$** and **intercept $\log a$**.
2. If $y = ab^x$ (with $b > 0$), then $\log y = (\log b)\,x + \log a$. So the graph of $\log y$ against $x$ is a straight line with **gradient $\log b$** and **intercept $\log a$**.

Here $\log$ means the same logarithm throughout — $\log_{10}$ or $\ln$.
:::

::: proof
(1) Take logs of $y = ax^n$ and use the product law and then the power law:

$$
\log y = \log a + \log\left(x^n\right) = n\log x + \log a.
$$

Writing $Y = \log y$ and $X = \log x$, this is $Y = nX + \log a$, the equation of a straight line in the form $Y = mX + c$ from [[sequences-and-graphs/gradient-and-intercept]], with $m = n$ and $c = \log a$.

(2) In the same way, $\log y = \log a + \log\left(b^x\right) = x\log b + \log a$. With $Y = \log y$ this is $Y = (\log b)x + \log a$, a straight line with gradient $\log b$ and intercept $\log a$.
:::

The two cases differ in what goes on the horizontal axis. For a **power law** $ax^n$, take logs of **both** variables; for an **exponential** $ab^x$, take the log of $y$ only. If you are not sure which model fits, plot both graphs: the one that gives a straight line tells you the type of relationship.

::: remark Why straighten the data?
Our eyes are good at judging whether points lie on a straight line, and poor at judging whether they lie on a particular curve: an exponential, a power law and a quadratic can look almost the same over a short range. A straight line also has only two numbers to measure, its gradient and its intercept, and the method of least squares from [[statistical-inference/correlation-and-regression]] fits a line to scattered data in a standard way. If the log graph is clearly curved, that is useful information too: the model you tried is the wrong type, and another one should be tested.
:::

::: example Reading off the constants {#ex-read-off}
(a) The graph of $\log_{10} y$ against $\log_{10} x$ is a straight line through $(0, 0.5)$ and $(2, 3.5)$. Find $y$ in terms of $x$. (b) The graph of $\ln y$ against $t$ is a straight line with gradient $-0.2$ and intercept $3$. Find $y$ in terms of $t$.
::: solution
(a) The gradient is $\dfrac{3.5 - 0.5}{2 - 0} = 1.5$ and the intercept is $0.5$, so

$$
\log_{10} y = 1.5\log_{10} x + 0.5.
$$

Comparing with [[#thm-lines]] (1): $n = 1.5$ and $\log_{10} a = 0.5$, so $a = 10^{0.5} = \sqrt{10} \approx 3.16$. Hence $y = \sqrt{10}\,x^{1.5}$.

(b) $\ln y = -0.2t + 3$. Raise $e$ to both sides: $y = e^{3 - 0.2t} = e^3 e^{-0.2t}$. So $y = Ae^{-0.2t}$ with $A = e^3 \approx 20.1$.
:::
:::

::: example Fitting a model to data {#ex-fit}
A biologist counts a population $y$ (in thousands) at the start of each week $t$:

| $t$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $2.0$ | $3.0$ | $4.5$ | $6.8$ | $10.1$ |

Show that the model $y = ab^t$ fits well, and estimate $a$ and $b$.
::: solution
Take the natural log of each $y$-value:

| $t$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $\ln y$ | $0.693$ | $1.099$ | $1.504$ | $1.917$ | $2.313$ |

The values of $\ln y$ go up by $0.406$, $0.405$, $0.413$, $0.396$: almost the same each week. So the points $(t, \ln y)$ lie very close to a straight line, and by [[#thm-lines]] (2) the model $y = ab^t$ fits. Drawing the line of best fit (or using the end points) gives a gradient of about $\dfrac{2.313 - 0.693}{4} = 0.405$ and an intercept of about $0.693$. So

$$
\ln b \approx 0.405 \;\Rightarrow\; b \approx e^{0.405} \approx 1.50, \qquad \ln a \approx 0.693 \;\Rightarrow\; a \approx e^{0.693} \approx 2.00.
$$

The model is $y \approx 2 \times 1.5^t$: the population starts at about $2000$ and grows by about $50\%$ a week.
:::
:::

::: widget regression
points: 0,0.693; 1,1.099; 2,1.504; 3,1.917; 4,2.313
degree: 1
x: -0.5, 5
y: 0, 3
caption: The points $(t, \ln y)$ from the example with their least-squares line. Its gradient is about $0.406$ (so $b = e^{0.406} \approx 1.50$) and its intercept about $0.694$ (so $a \approx 2.00$). Drag a point to see how one bad measurement changes the estimates.
:::

::: application Kepler's third law
The table gives the average distance $r$ of six planets from the Sun (in astronomical units, where Earth's distance is $1$) and the time $T$ each takes to go round it (in Earth years). Plotting $\log_{10} T$ against $\log_{10} r$ gives the points below, which lie almost exactly on a straight line through the origin with gradient $1.5$. By [[#thm-lines]] (1) this means $T = r^{1.5}$, that is $T^2 = r^3$ — the law Johannes Kepler found in 1619 by studying long tables of numbers, without logarithmic graphs to help him.

| planet | Mercury | Venus | Earth | Mars | Jupiter | Saturn |
|---|---|---|---|---|---|---|
| $r$ | $0.387$ | $0.723$ | $1$ | $1.524$ | $5.203$ | $9.537$ |
| $T$ | $0.241$ | $0.615$ | $1$ | $1.881$ | $11.86$ | $29.46$ |
:::

::: widget regression
points: -0.412,-0.618; -0.141,-0.211; 0,0; 0.183,0.274; 0.716,1.074; 0.979,1.469
degree: 1
x: -0.6, 1.2
y: -0.8, 1.8
caption: Kepler's planets as points $(\log_{10} r, \log_{10} T)$. The least-squares line has gradient very close to $1.5$ and intercept very close to $0$, so $T = r^{3/2}$.
:::

::: quiz
Data are thought to fit $y = ax^n$. Which graph should be a straight line?
- [ ] $y$ against $x$
- [ ] $\log y$ against $x$
- [x] $\log y$ against $\log x$
- [ ] $y$ against $\log x$
::: solution
Taking logs of $y = ax^n$ gives $\log y = n\log x + \log a$, linear in $\log x$. The graph of $\log y$ against $x$ is the one for an exponential model $y = ab^x$.
:::
:::

::: history
Logarithms were invented as a tool for calculation, but by the nineteenth century scientists were using them as a tool for discovery. Logarithmic graph paper, ruled so that equal distances stand for equal ratios, became common in laboratories and engineering offices, because power laws and exponential laws show up on it as straight lines. In 1619, in his *Harmonices Mundi*, Johannes Kepler announced the law $T^2 \propto r^3$ for the planets after years of calculation; Napier's logarithms reached him in those same years and he soon used them in his astronomical tables, the *Rudolphine Tables* of 1627.
:::

## Where this leads {#sec-next}

Exponential and logarithmic equations appear all through the rest of A-level mathematics. In [[differentiation/exponentials-and-trig]] you find the rates of change of models such as $Ae^{kt}$, and in [[integration/differential-equations]] you see where they come from: they are the solutions of "the rate of change is proportional to the amount". In statistics, taking logs to straighten data is part of [[statistical-inference/correlation-and-regression]]. And the substitution $u = a^x$ is the first of many substitutions that turn a hard equation into a familiar one.

::: summary
- To solve $a^x = b$ (with $b > 0$), take logs: $x = \dfrac{\ln b}{\ln a}$. If $b \le 0$ there is no solution.
- Take the log of each whole side; isolate the exponential first, or use the product law. Factorise sums of exponentials before taking logs.
- Equations in $a^{2x}$ and $a^x$ become quadratics with $u = a^x$; reject $u \le 0$.
- In inequalities, dividing by $\ln a$ with $0 < a < 1$ **reverses** the inequality, because $\ln a < 0$.
- Find $A$ from the value at $t = 0$, then $k$ (or $b$) from a second value by taking logs; always comment on the model's limitations.
- $y = ax^n$ gives a straight line of $\log y$ against $\log x$: gradient $n$, intercept $\log a$.
- $y = ab^x$ gives a straight line of $\log y$ against $x$: gradient $\log b$, intercept $\log a$.
:::

## Exercises

::: exercise One power {level=1 check="ln(15)/ln(3)"}
Solve $3^x = 15$, giving the exact answer as a quotient of logarithms.
::: solution
$x\ln 3 = \ln 15$, so $x = \dfrac{\ln 15}{\ln 3} \approx 2.46$.
:::
:::

::: exercise Shifted index {level=1 check="1 + ln(9)/ln(2)"}
Solve $2^{x - 1} = 9$, giving the exact answer.
::: solution
$(x - 1)\ln 2 = \ln 9$, so $x = 1 + \dfrac{\ln 9}{\ln 2} \approx 4.17$.
:::
:::

::: exercise Doubling at 5% {level=1 check="15"}
An investment grows by $5\%$ each year. After how many complete years will it first have doubled?
::: solution
We need $1.05^n \ge 2$, so $n \ge \dfrac{\ln 2}{\ln 1.05} = 14.2\ldots$. So $n = 15$. Check: $1.05^{14} \approx 1.980$ and $1.05^{15} \approx 2.079$. ✓
:::
:::

::: exercise Two bases {level=2 check="ln(3)/ln(25/3)"}
Solve $5^{2x} = 3^{x + 1}$, giving the exact answer in the form $\dfrac{\ln p}{\ln q}$.
::: solution
Take $\ln$: $2x\ln 5 = (x + 1)\ln 3$, so $x(2\ln 5 - \ln 3) = \ln 3$. Since $2\ln 5 - \ln 3 = \ln 25 - \ln 3 = \ln\dfrac{25}{3}$,

$$
x = \frac{\ln 3}{\ln(25/3)} \approx 0.518.
$$
:::
:::

::: exercise A disguised quadratic {level=2 check="2"}
Solve $4^x - 3 \times 2^x - 4 = 0$.
::: solution
Let $u = 2^x$: $u^2 - 3u - 4 = 0$, so $(u - 4)(u + 1) = 0$. Since $u = 2^x > 0$, $u = -1$ is rejected, and $2^x = 4$ gives $x = 2$.
:::
:::

::: exercise A power law from a line {level=2 check="10^0.3"}
The graph of $\log_{10} y$ against $\log_{10} x$ is a straight line with gradient $2$ and intercept $0.3$. Find the exact value of $a$ in $y = ax^n$.
::: solution
By [[#thm-lines]], $n = 2$ and $\log_{10} a = 0.3$, so $a = 10^{0.3} \approx 2.00$. The model is $y = 10^{0.3}x^2$.
:::
:::

::: exercise An exponential from a line {level=2 check="e^2"}
The graph of $\ln y$ against $t$ is a straight line with gradient $-0.2$ and intercept $3$. Find the exact value of $y$ when $t = 5$.
::: solution
$\ln y = 3 - 0.2t$; at $t = 5$, $\ln y = 3 - 1 = 2$, so $y = e^2 \approx 7.39$.
:::
:::

::: exercise Thinning out {level=3 check="18"}
Find the smallest whole number $n$ for which $\left(\tfrac{2}{3}\right)^n < 0.001$.
::: hint
Take logs, and watch the sign of $\ln\tfrac{2}{3}$.
:::
::: solution
$n\ln\tfrac{2}{3} < \ln 0.001$. Since $\ln\tfrac{2}{3} < 0$, dividing reverses the inequality:

$$
n > \frac{\ln 0.001}{\ln(2/3)} = 17.04\ldots
$$

So $n = 18$. Check: $\left(\tfrac{2}{3}\right)^{17} \approx 0.00101$ is just too big, and $\left(\tfrac{2}{3}\right)^{18} \approx 0.00068$ is small enough. ✓
:::
:::

::: exercise Two solutions {level=3}
Solve $2^{2x + 1} - 5 \times 2^x + 2 = 0$.
::: hint
$2^{2x + 1} = 2 \times \left(2^x\right)^2$.
:::
::: solution
Let $u = 2^x$. Then $2^{2x+1} = 2u^2$, and the equation is $2u^2 - 5u + 2 = 0$, which factorises as $(2u - 1)(u - 2) = 0$. So $u = \tfrac{1}{2}$ or $u = 2$, both positive. Hence $2^x = \tfrac{1}{2}$, giving $x = -1$, or $2^x = 2$, giving $x = 1$. Check $x = -1$: $2^{-1} - 5 \times \tfrac{1}{2} + 2 = \tfrac{1}{2} - \tfrac{5}{2} + 2 = 0$. ✓
:::
:::

::: exercise A power law through two points {level=3 check="3/2"}
The points $(2, 24)$ and $(8, 192)$ lie on the curve $y = ax^n$. Find $n$, and show that $a = 6\sqrt{2}$.
::: hint
Divide one equation by the other to remove $a$, or use [[#thm-lines]] with the two points $(\log x, \log y)$.
:::
::: solution
$a \times 8^n = 192$ and $a \times 2^n = 24$. Dividing, $4^n = 8$, that is $2^{2n} = 2^3$, so $n = \tfrac{3}{2}$. Then

$$
a = \frac{24}{2^{3/2}} = \frac{24}{2\sqrt{2}} = \frac{12}{\sqrt{2}} = 6\sqrt{2}.
$$

Using logs instead: the points $(\ln 2, \ln 24)$ and $(\ln 8, \ln 192)$ give gradient $\dfrac{\ln 192 - \ln 24}{\ln 8 - \ln 2} = \dfrac{\ln 8}{\ln 4} = \dfrac{3}{2}$, the same $n$.
:::
:::

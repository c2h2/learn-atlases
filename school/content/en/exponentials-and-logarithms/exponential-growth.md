A single bacterium is placed in a dish of nutrients. Every twenty minutes each cell splits in two. After one hour there are $8$ cells; after two hours, $64$; after ten hours, more than a billion. Meanwhile a cup of tea cools, a car loses value, and a radioactive sample decays — each by the same *fraction* in every equal interval of time. These are examples of **exponential** change, where a quantity is multiplied by a fixed factor at each step rather than having a fixed amount added.

Exponential change is famous for being hard to imagine. A pond weed that doubles its area every day and covers the whole pond on day $30$ covered only half of it on day $29$, and less than one thousandth of it on day $20$. In this chapter we give exponential change a precise form — the function $y = a^x$ — study its graph, and use it to model growth and decay.

## Exponential functions {#sec-functions}

In [[exponentials-and-logarithms/rational-indices]] we gave a meaning to $a^x$ for every rational $x$ when $a > 0$. For irrational $x$, such as $x = \sqrt{2}$, the value is defined as the limit of $a^{q}$ as the rational number $q$ approaches $x$: for instance $2^{\sqrt{2}}$ is the number approached by $2^{1.4}$, $2^{1.41}$, $2^{1.414}$, $\ldots$, which is about $2.665$. The details belong to a university course, but the result is what the graphs suggest: a smooth, unbroken curve, for which all the laws of indices still hold.

::: definition Exponential function {#def-exponential}
Let $a$ be a positive constant with $a \ne 1$. The function

$$
f(x) = a^x, \qquad x \in \R,
$$

is the **exponential function with base** $a$. The variable is in the index — compare the power function $x^2$, where the variable is in the base.
:::

The base $a = 1$ is excluded because $1^x = 1$ for every $x$, which is just a constant. Negative bases are excluded because $(-2)^{1/2}$ is not a real number, so $(-2)^x$ would have gaps everywhere.

Let us tabulate two examples, $y = 2^x$ and $y = \left(\tfrac{1}{2}\right)^x$:

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|---|
| $2^x$ | $\tfrac{1}{8}$ | $\tfrac{1}{4}$ | $\tfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
| $\left(\tfrac{1}{2}\right)^x$ | $8$ | $4$ | $2$ | $1$ | $\tfrac{1}{2}$ | $\tfrac{1}{4}$ | $\tfrac{1}{8}$ |

The second row is the first read backwards. That is no accident: $\left(\tfrac{1}{2}\right)^x = \left(2^{-1}\right)^x = 2^{-x}$, so the graph of $y = \left(\tfrac{1}{2}\right)^x$ is the graph of $y = 2^x$ reflected in the $y$-axis (see [[functions-and-graphs/transformations-of-graphs]]).

::: theorem Shape of the graph of y = a^x {#thm-graph}
Let $a > 0$, $a \ne 1$. The graph of $y = a^x$

1. passes through $(0, 1)$ and $(1, a)$;
2. lies entirely above the $x$-axis: $a^x > 0$ for every $x$;
3. is **increasing** if $a > 1$ and **decreasing** if $0 < a < 1$;
4. has the $x$-axis ($y = 0$) as an **asymptote**: if $a > 1$, then $a^x \to 0$ as $x \to -\infty$; if $0 < a < 1$, then $a^x \to 0$ as $x \to +\infty$.
:::

::: proof
We prove the facts for rational $x$; they pass to all real $x$ through the limit that defines $a^x$.

(1) $a^0 = 1$ and $a^1 = a$.

(2) For $x = \tfrac{m}{n}$ with $n > 0$, $a^{1/n}$ is a positive root by definition, and a whole-number power of a positive number (or its reciprocal) is positive.

(3) Let $a > 1$ and let $p < q$ be rational. Then $d = q - p > 0$; write $d = \tfrac{m}{n}$ with $m, n$ positive whole numbers. The number $r = a^{d}$ is positive and $r^n = a^m > 1$. If $r$ were at most $1$, then $r^n$ would be at most $1$; so $r > 1$. Hence $a^q = a^p \times a^{d} = a^p r > a^p$, so the function is increasing. If $0 < a < 1$, then $a^x = \left(\tfrac{1}{a}\right)^{-x}$ with $\tfrac{1}{a} > 1$: this is the increasing graph reflected in the $y$-axis, so it is decreasing.

(4) Let $a > 1$. For a whole number $n$, write $a = 1 + h$ with $h > 0$. Expanding $(1 + h)^n$ gives $1 + nh$ plus further positive terms, so $a^n \ge 1 + nh$, which becomes as large as we like as $n$ grows. Therefore $a^{-n} = \dfrac{1}{a^n} \to 0$. Because $a^x$ is increasing, the values between whole numbers are trapped too, so $a^x \to 0$ as $x \to -\infty$. Part (4) for $0 < a < 1$ follows by reflection again.
:::

::: widget plot
f: a^x
x: -4, 4
y: 0, 10
sliders: a=2:0.2:4:0.1
points: 0,1
hlines: 0
caption: The graph of $y = a^x$. Drag $a$ above and below $1$. Every curve passes through $(0, 1)$ and stays above the $x$-axis. For $a > 1$ it rises, more steeply the larger $a$ is; at $a = 1$ it is a flat line; for $a < 1$ it falls. Compare $a = 2$ with $a = 0.5$: the curves are mirror images in the $y$-axis.
:::

::: quiz
Which of these functions are decreasing?
- [ ] $y = 3^x$
- [x] $y = 0.8^x$
- [x] $y = 5^{-x}$
- [ ] $y = \left(\tfrac{3}{2}\right)^x$
::: solution
$y = 0.8^x$ has base between $0$ and $1$, so it decreases. $y = 5^{-x} = \left(\tfrac{1}{5}\right)^x$ also has base $\tfrac{1}{5} < 1$. The other two have bases $3$ and $1.5$, both bigger than $1$, so they increase.
:::
:::

## Multiplying by the same factor {#sec-ratio}

What makes exponential functions special is how they change over equal steps. A linear function $y = mx + c$ **adds** the same amount, $m$, every time $x$ increases by $1$. An exponential function **multiplies** by the same factor.

::: theorem Constant ratio over equal steps {#thm-ratio}
Let $f(x) = A\,b^x$ with $A \ne 0$ and $b > 0$. For every step $h$,

$$
\frac{f(x + h)}{f(x)} = b^h,
$$ {#eq-ratio}

which does not depend on $x$. In particular, each increase of $1$ in $x$ multiplies $f(x)$ by $b$.
:::

::: proof
By the law $b^{x+h} = b^x b^h$,

$$
\frac{f(x+h)}{f(x)} = \frac{A\,b^{x+h}}{A\,b^x} = \frac{A\,b^x\,b^h}{A\,b^x} = b^h.
$$

The factor $A\,b^x$ is never zero, so the division is allowed.
:::

This gives a quick test for data. If the $x$-values go up in equal steps and the **differences** of the $y$-values are constant, the data are linear; if the **ratios** are constant, they are exponential. For example, the values $3, 6, 12, 24, 48$ have differences $3, 6, 12, 24$ (not constant) but ratios all equal to $2$: they fit $y = 3 \times 2^x$ for $x = 0, 1, 2, 3, 4$.

::: definition Exponential model {#def-model}
An **exponential model** is a formula

$$
y = A\,b^x \qquad (A > 0,\ b > 0,\ b \ne 1).
$$ {#eq-model}

$A$ is the **initial value** (the value of $y$ when $x = 0$) and $b$ is the **growth factor** or **multiplier** per unit of $x$. If $b > 1$ the model shows **exponential growth**; if $0 < b < 1$ it shows **exponential decay**.
:::

The graph of $y = A\,b^x$ is the graph of $y = b^x$ stretched vertically by the factor $A$: it crosses the $y$-axis at $(0, A)$ instead of $(0, 1)$ and keeps the $x$-axis as its asymptote. Adding a constant moves the asymptote: $y = 2^x + 3$ has the asymptote $y = 3$ and crosses the $y$-axis at $(0, 4)$, while $y = 5 - 2^{x}$ is the reflection of $y = 2^x$ in the $x$-axis, moved up $5$, with asymptote $y = 5$. When you sketch any exponential graph, mark the asymptote as a dashed line and the point where the curve crosses the $y$-axis.

When a quantity grows by $r\%$ per step, each step multiplies it by $1 + \dfrac{r}{100}$; when it falls by $r\%$ per step, each step multiplies it by $1 - \dfrac{r}{100}$. So a rise of $5\%$ means $b = 1.05$, and a fall of $12\%$ means $b = 0.88$. This is exactly the method of [[ratio-and-proportion/compound-interest]], now written as a function of time.

::: example Compound interest {#ex-interest}
£$2000$ is invested at $3\%$ per year compound interest. Write a formula for the value $V$ after $t$ years, and find the value after $5$ years.
::: solution
Each year multiplies the value by $1.03$, so

$$
V = 2000 \times 1.03^t.
$$

After $5$ years, $V = 2000 \times 1.03^5 = 2000 \times 1.159274\ldots = 2318.548\ldots$, so the investment is worth £$2318.55$.

Notice that simple interest would give only $2000 + 5 \times 60 = $ £$2300$: compound interest earns interest on the interest too.
:::
:::

::: example Depreciation {#ex-depreciation}
A car costs £$15\,000$ new and loses $12\%$ of its value every year. Find its value after $4$ years, to the nearest pound.
::: solution
Losing $12\%$ leaves $88\%$, so the multiplier is $0.88$ and $V = 15\,000 \times 0.88^t$. After $4$ years,

$$
V = 15\,000 \times 0.88^4 = 15\,000 \times 0.59969536 = 8995.43,
$$

so the car is worth about £$8995$. It has lost about $40\%$ of its value, not $4 \times 12\% = 48\%$, because each year's $12\%$ is taken from a smaller amount.
:::
:::

::: warning Percentages do not add up, and A b^x is not (Ab)^x
A rise of $20\%$ followed by a fall of $20\%$ does **not** bring you back to the start: the multipliers give $1.2 \times 0.8 = 0.96$, a fall of $4\%$. Always multiply the multipliers; never add the percentages.

A second slip is in the formula itself. In $y = 3 \times 2^x$ only the $2$ is raised to the power: when $x = 2$, $y = 3 \times 4 = 12$, not $6^2 = 36$. The order of operations puts powers before multiplication.
:::

## Half-life and doubling time {#sec-half-life}

Because an exponential model multiplies by the same factor over every interval of the same length, there is a fixed time in which a growing quantity doubles, and a fixed time in which a decaying quantity halves.

::: definition Half-life and doubling time {#def-half-life}
For a quantity decaying exponentially, the **half-life** $T$ is the time it takes to fall to half its value; for a quantity growing exponentially, the **doubling time** is the time it takes to double. By [[#thm-ratio]] these times are the same whatever the starting moment.
:::

If a quantity starts at $N_0$ and has half-life $T$, then after $t$ units of time it has been halved $\tfrac{t}{T}$ times, so

$$
N = N_0 \left(\frac{1}{2}\right)^{t/T}.
$$ {#eq-half-life}

Similarly, with doubling time $D$, $N = N_0 \times 2^{t/D}$. Here the index $\tfrac{t}{T}$ may well be a fraction — which is why we needed fractional indices.

::: example Radioactive decay {#ex-decay}
A medical tracer has a half-life of $6$ hours. A patient is given $80$ mg. (a) How much remains after $24$ hours? (b) How much remains after $9$ hours, to $3$ significant figures?
::: solution
By [[#eq-half-life]], $N = 80 \times \left(\tfrac{1}{2}\right)^{t/6}$.

(a) $24$ hours is $4$ half-lives: $N = 80 \times \left(\tfrac{1}{2}\right)^4 = \dfrac{80}{16} = 5$ mg.

(b) $9$ hours is $1.5$ half-lives:

$$
N = 80 \times \left(\tfrac{1}{2}\right)^{1.5} = 80 \times \frac{1}{2\sqrt{2}} = 20\sqrt{2} \approx 28.3 \text{ mg}.
$$

As a sanity check, $28.3$ mg lies between the $40$ mg left after one half-life and the $20$ mg left after two.
:::
:::

::: example Finding a model from two points {#ex-two-points}
The curve $y = A\,b^x$ with $b > 0$ passes through $(1, 6)$ and $(3, 54)$. Find $A$ and $b$.
::: solution
Substituting both points:

$$
A\,b = 6, \qquad A\,b^3 = 54.
$$

Divide the second equation by the first. The $A$ cancels:

$$
b^2 = 9, \quad\text{so}\quad b = 3 \quad (\text{since } b > 0).
$$

Then $A = \dfrac{6}{b} = 2$, and the curve is $y = 2 \times 3^x$. Check: $2 \times 3^3 = 54$. ✓
:::
:::

Dividing one equation by the other is the standard trick: it removes $A$, just as subtracting removes the constant term of a linear model.

::: example How long to double? {#ex-double}
A town's population grows by $1.5\%$ each year. After how many complete years will it first be at least double its present size?
::: solution
After $n$ years the population is $P_0 \times 1.015^n$, so we need the smallest whole $n$ with $1.015^n \ge 2$. Without logarithms we use trial and improvement:

$$
1.015^{40} \approx 1.814, \qquad 1.015^{46} \approx 1.984, \qquad 1.015^{47} \approx 2.013.
$$

So the population first doubles after $47$ years. In [[exponentials-and-logarithms/exponential-equations]] logarithms will give this in one line.
:::
:::

::: remark The rule of 70
For growth of $r\%$ per year with $r$ small, the doubling time is roughly $\dfrac{70}{r}$ years. For $1.5\%$ this gives $\tfrac{70}{1.5} \approx 47$ years, matching the example. The reason will become clear in [[exponentials-and-logarithms/e-and-ln]]: the number $70$ comes from $100 \ln 2 \approx 69.3$.
:::

## Exponential versus linear {#sec-versus}

Over a short time a linear model and an exponential model can look alike. Over a long time the exponential always wins.

::: example Two savings plans {#ex-plans}
Plan A starts with £$1000$ and adds £$100$ at the end of each year. Plan B starts with £$1000$ and grows by $5\%$ each year. Compare them after $10$ years and after $30$ years.
::: solution
After $t$ years, Plan A holds $1000 + 100t$ and Plan B holds $1000 \times 1.05^t$.

After $10$ years: A has £$2000$; B has $1000 \times 1.05^{10} \approx$ £$1628.89$. Plan A is ahead.

After $30$ years: A has £$4000$; B has $1000 \times 1.05^{30} \approx$ £$4321.94$. Plan B is ahead.

Checking year by year shows that B first overtakes A after $27$ years (£$3733.46$ against £$3700$). Plan A adds £$100$ every year; Plan B adds $5\%$ of an ever-growing amount, and once that is more than £$100$ it pulls away for good.
:::
:::

::: widget plot
f: 1000*1.05^x; 1000 + 100x
x: 0, 40
y: 0, 8000
labels: 1000 \times 1.05^t; 1000 + 100t
caption: Plan B (exponential) against Plan A (linear) from the example. The straight line is ahead at first, but the exponential curve crosses it at about $t = 27$ and then pulls away faster and faster.
:::

The same is true for any exponential with base $b > 1$ against any polynomial: eventually $b^x$ is larger than $x^{2}$, $x^{10}$ or $x^{100}$, however slowly it starts. This is why computer scientists worry about algorithms whose running time grows like $2^n$: doubling the computer's speed only lets them handle one more item of input.

::: quiz
A quantity is modelled by $y = 400 \times 0.75^t$. Which statements are true?
- [x] The quantity falls by $25\%$ in each unit of time.
- [ ] The quantity falls by $75\%$ in each unit of time.
- [x] When $t = 2$, $y = 225$.
- [ ] The quantity reaches $0$ when $t = 4$.
::: solution
The multiplier $0.75$ keeps $75\%$, so $25\%$ is lost each time. $400 \times 0.75^2 = 400 \times 0.5625 = 225$. And $y$ is never $0$: it approaches the asymptote $y = 0$ but $400 \times 0.75^t > 0$ for every $t$.
:::
:::

::: application Where exponential models fit, and where they stop
Exponential models describe compound interest exactly, radioactive decay extremely well, and the early spread of an epidemic or a population of bacteria with plenty of food quite well. No real population can grow exponentially for ever: food, space or susceptible people run out, and growth slows. Better models, such as the logistic model, start exponentially and then level off. A good modeller checks the ratios of real data and asks over what range of time the exponential assumption is reasonable.
:::

::: history
Compound interest is ancient: Old Babylonian clay tablets from about 1800 BC already ask how long it takes for money lent at a fixed rate to double. Exponential growth became a public topic in 1798, when Thomas Malthus argued in *An Essay on the Principle of Population* that population tends to grow geometrically (by a constant factor) while food supply grows only arithmetically (by a constant amount). Radioactive half-life was discovered by Ernest Rutherford around 1900, while studying the decay of thorium; it turned out that every radioactive isotope has its own fixed half-life, from fractions of a second to billions of years.
:::

## Where this leads {#sec-next}

The question "for how long?" — how many years until an investment doubles, until a car is worth £$5000$, until a sample drops below $1$ mg — asks for an unknown index. Trial and improvement works, but [[exponentials-and-logarithms/logarithms]] gives exact answers. The special base $e \approx 2.718$, met in [[exponentials-and-logarithms/e-and-ln]], makes exponential models especially neat, and in [[exponentials-and-logarithms/exponential-equations]] we fit such models to real data. Geometric sequences in [[sequences-and-proof/geometric-sequences]] are exponential functions sampled at whole numbers.

::: summary
- An **exponential function** is $y = a^x$ with $a > 0$, $a \ne 1$; the variable is in the index.
- Its graph passes through $(0, 1)$, stays above the $x$-axis, has asymptote $y = 0$, increases if $a > 1$ and decreases if $0 < a < 1$; $y = a^{-x}$ is the reflection of $y = a^x$ in the $y$-axis.
- $y = A\,b^x$ multiplies by $b^h$ over every step $h$: constant **ratios**, where linear functions have constant differences.
- Growth by $r\%$ means $b = 1 + \tfrac{r}{100}$; decay by $r\%$ means $b = 1 - \tfrac{r}{100}$. Multiply multipliers, never add percentages.
- Half-life $T$: $N = N_0 \left(\tfrac{1}{2}\right)^{t/T}$; doubling time $D$: $N = N_0 \times 2^{t/D}$.
- To find $A$ and $b$ from two points, divide one equation by the other.
- In the long run exponential growth beats any linear or polynomial growth.
:::

## Exercises

::: exercise Savings {level=1 check="562.43"}
£$500$ is invested at $4\%$ per year compound interest. Find its value after $3$ years, to the nearest penny (give the number of pounds).
::: solution
$V = 500 \times 1.04^3 = 500 \times 1.124864 = 562.432$, so the value is £$562.43$.
:::
:::

::: exercise A multiplier {level=1 check="0.85"}
A quantity decreases by $15\%$ every year. What is the yearly multiplier $b$ in the model $y = A\,b^t$?
::: solution
Decreasing by $15\%$ leaves $100\% - 15\% = 85\%$, so $b = 0.85$.
:::
:::

::: exercise Halving {level=1 check="12.5"}
A sample of $200$ g has a half-life of $5$ years. How many grams remain after $20$ years?
::: solution
$20$ years is $4$ half-lives, so the mass is $200 \times \left(\tfrac{1}{2}\right)^4 = \dfrac{200}{16} = 12.5$ g.
:::
:::

::: exercise Linear or exponential? {level=2 check="48"}
The table shows a quantity $y$ at equal time steps: $y = 3, 6, 12, 24$ at $t = 0, 1, 2, 3$. Decide whether $y$ is linear or exponential in $t$, write a formula, and predict $y$ when $t = 4$.
::: solution
The differences are $3, 6, 12$ — not constant, so it is not linear. The ratios are $\tfrac{6}{3} = \tfrac{12}{6} = \tfrac{24}{12} = 2$ — constant, so it is exponential with $A = 3$ and $b = 2$: $y = 3 \times 2^t$. At $t = 4$, $y = 3 \times 16 = 48$.
:::
:::

::: exercise A curve through two points {level=2 check="3"}
The curve $y = A\,b^x$ with $b > 0$ passes through $(2, 12)$ and $(4, 48)$. Find $A$.
::: solution
$A\,b^2 = 12$ and $A\,b^4 = 48$. Dividing, $b^2 = 4$, so $b = 2$. Then $A = \dfrac{12}{4} = 3$, and the curve is $y = 3 \times 2^x$.
:::
:::

::: exercise A falling value {level=2 check="5"}
A computer bought for £$1200$ loses $20\%$ of its value each year. After how many complete years is it first worth less than £$400$?
::: solution
The value after $n$ years is $1200 \times 0.8^n$. Trying values:

$$
1200 \times 0.8^4 = 491.52, \qquad 1200 \times 0.8^5 = 393.216.
$$

So the value first drops below £$400$ after $5$ years.
:::
:::

::: exercise Monthly interest {level=2 check="12.68"}
A loan charges $1\%$ interest per month, compounded monthly. What is the equivalent percentage rate per year, to $2$ decimal places?
::: solution
Twelve months multiply the debt by $1.01^{12} = 1.126825\ldots$, an increase of $12.68\%$ per year — more than $12 \times 1\% = 12\%$, because interest is charged on earlier interest.
:::
:::

::: exercise Powers against squares {level=3 check="3"}
For exactly one whole number $n \ge 1$, $2^n < n^2$. Find it, and explain why there are no others.
::: hint
Make a table for $n = 1, 2, \ldots, 6$. For larger $n$, compare how much each side is multiplied by when $n$ goes up by $1$.
:::
::: solution
Table: $n = 1$: $2 > 1$; $n = 2$: $4 = 4$; $n = 3$: $8 < 9$; $n = 4$: $16 = 16$; $n = 5$: $32 > 25$; $n = 6$: $64 > 36$. So $n = 3$ is the only one up to $6$.

For $n \ge 5$, going from $n$ to $n + 1$ multiplies $2^n$ by $2$, but multiplies $n^2$ by $\left(\dfrac{n+1}{n}\right)^2 \le \left(\dfrac{6}{5}\right)^2 = 1.44 < 2$. So once $2^n > n^2$ at $n = 5$, the left side grows faster at every later step and stays ahead. Hence the only answer is $n = 3$. (This is a proof by induction in disguise; see [[sequences-and-proof/proof-by-induction]].)
:::
:::

::: exercise Up and down {level=3}
A price rises by $p\%$ and then falls by $p\%$, where $0 < p < 100$. Prove that the final price is always lower than the starting price, and find the percentage fall when $p = 10$.
::: hint
Multiply the two multipliers and use the difference of two squares.
:::
::: solution
The multipliers are $1 + \tfrac{p}{100}$ and $1 - \tfrac{p}{100}$. Their product is

$$
\left(1 + \frac{p}{100}\right)\left(1 - \frac{p}{100}\right) = 1 - \left(\frac{p}{100}\right)^2,
$$

which is less than $1$ because $\left(\tfrac{p}{100}\right)^2 > 0$. So the final price is lower. When $p = 10$ the product is $1 - 0.01 = 0.99$: an overall fall of $1\%$. The order does not matter: falling first and then rising gives the same product.
:::
:::

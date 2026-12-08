Imagine a very generous bank that pays $100\%$ interest per year. Put in £$1$ and after a year you have £$2$. Now suppose the bank pays the interest in two halves, $50\%$ after six months and $50\%$ after a year. After six months you have £$1.50$, and the second payment is $50\%$ of that, so you end the year with $1.5^2 = $ £$2.25$. Paying $25\%$ four times a year gives $1.25^4 \approx$ £$2.44$. Paying every month gives $\left(1 + \tfrac{1}{12}\right)^{12} \approx$ £$2.61$. More frequent payments always give more money. So would paying every second, or every instant, make you rich?

No. The amounts creep up towards a limit, a little over £$2.71$, and never pass it. That limit is one of the most important numbers in mathematics: $e = 2.71828\ldots$. In this chapter we meet $e$, the exponential function $e^x$ and its inverse, the natural logarithm $\ln x$. They are the natural language of continuous growth and decay, and of all the calculus that follows.

## The number e {#sec-e}

Here is the generous bank's calculation for more and more frequent payments. Paying $n$ times a year, each payment is $\tfrac{1}{n}$ of $100\%$, so £$1$ becomes $\left(1 + \tfrac{1}{n}\right)^n$ pounds.

| $n$ | $1$ | $2$ | $4$ | $12$ | $365$ | $10\,000$ | $1\,000\,000$ |
|---|---|---|---|---|---|---|---|
| $\left(1 + \tfrac{1}{n}\right)^n$ | $2$ | $2.25$ | $2.4414$ | $2.6130$ | $2.7146$ | $2.71815$ | $2.718280$ |

The values increase with $n$, but more and more slowly, and they settle down towards a fixed number.

::: definition The number e {#def-e}
The number $e$ is the limit

$$
e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n = 2.718281828\ldots
$$ {#eq-e}

It is irrational, like $\pi$, so its decimal expansion never ends or repeats.
:::

A full proof that this limit exists belongs to a university course, but the idea is simple: the sequence is increasing (more frequent payments always earn more) and it never exceeds $3$, and an increasing sequence that stays below a fixed number must settle down to a limit. You can watch the terms settle in the figure below.

The table also shows how slowly the terms approach $e$: a million payments a year still only give the first five decimal places correctly. There are much faster ways to calculate $e$. One of them, which you will be able to justify after studying series, is the sum

$$
e = 1 + \frac{1}{1!} + \frac{1}{2!} + \frac{1}{3!} + \frac{1}{4!} + \cdots,
$$

where $n! = 1 \times 2 \times \cdots \times n$. Just ten terms already give $2.7182815\ldots$, correct to six decimal places.

::: widget sequence
a: (1 + 1/n)^n
N: 60
limit: e
caption: The terms $\left(1 + \tfrac{1}{n}\right)^n$ for $n = 1, 2, \ldots, 60$. They rise quickly at first, then crawl up towards the dashed line at $e \approx 2.718$, getting closer with every step but never reaching it.
:::

::: application Continuous compounding
The same limit appears for any interest rate. With a rate $r$ per year (as a decimal) paid $n$ times a year, a sum $P$ grows in $t$ years to $P\left(1 + \tfrac{r}{n}\right)^{nt}$. As $n \to \infty$ this approaches $Pe^{rt}$, called **continuous compounding**. For example, £$1000$ at $5\%$ for $10$ years gives $1000 \times 1.05^{10} \approx$ £$1628.89$ with yearly interest, $1000\left(1 + \tfrac{0.05}{12}\right)^{120} \approx$ £$1647.01$ with monthly interest, and $1000e^{0.5} \approx$ £$1648.72$ with continuous interest. Compounding more often helps, but only up to the limit set by $e$.
:::

## The exponential function {#sec-exp}

The function $y = e^x$, also written $y = \exp(x)$, is called **the exponential function**. Since $2 < e < 3$, its graph lies between those of $2^x$ and $3^x$ from [[exponentials-and-logarithms/exponential-growth]]: it passes through $(0, 1)$, is always positive and increasing, and has the asymptote $y = 0$. What makes this base special — out of all the possible bases — is the **gradient** of its graph.

Draw the tangent to $y = a^x$ at some point. For $y = 2^x$ the gradient at $(0, 1)$ is about $0.693$; for $y = 3^x$ it is about $1.099$. Somewhere between $2$ and $3$ there is a base for which the gradient at $(0, 1)$ is exactly $1$ — and that base turns out to be exactly $e$. To see why this matters, we first show that the gradient of $a^x$ anywhere is controlled by its gradient at $0$.

::: theorem The gradient of a^x is proportional to a^x {#thm-gradient}
Let $a > 0$ and let $k_a$ be the gradient of $y = a^x$ at $x = 0$. Then the gradient of $y = a^x$ at every point $x$ is

$$
k_a \, a^x.
$$ {#eq-gradient}
:::

::: proof
The gradient of a curve at $x$ is the limit of the gradients of chords from $x$ to $x + h$ as $h \to 0$ (see [[differentiation/first-principles]]). For $y = a^x$ the chord gradient is

$$
\frac{a^{x+h} - a^x}{h} = \frac{a^x a^h - a^x}{h} = a^x \times \frac{a^h - 1}{h}.
$$

The factor $a^x$ does not depend on $h$. The other factor, $\dfrac{a^h - 1}{h}$, is the gradient of the chord from $x = 0$ to $x = h$ — and as $h \to 0$ it tends to the gradient at $0$, which is $k_a$. So the gradient at $x$ is $a^x k_a$.
:::

So every exponential function has a gradient proportional to its own value: the higher the curve, the steeper it climbs, which is exactly what "growing in proportion to its size" means. The constant of proportionality $k_a$ depends on the base, and it equals $1$ exactly when $a = e$. (That the base with $k_a = 1$ is the same number as the limit [[#eq-e]] is a fact school courses take on trust: proving it needs the careful theory of limits met in a first university calculus course. [[differentiation/exponentials-and-trig]] uses it in the same way.) Hence:

$$
\text{the gradient of } y = e^x \text{ at every point equals } e^x.
$$

No other function except the multiples $Ae^x$ has this property. It is the reason why $e$, and not $10$ or $2$, is the base used throughout calculus and science.

::: widget plot
f: exp(x)
x: -3, 3
y: -1, 10
tangent: 1
caption: Drag the tangent along the curve $y = e^x$. At every point the gradient of the tangent equals the height of the curve: at $x = 0$ the gradient is $1$, at $x = 1$ it is $e \approx 2.72$, at $x = 2$ it is $e^2 \approx 7.39$. Notice also that each tangent meets the $x$-axis exactly $1$ unit to the left of the point of contact.
:::

::: quiz
Which statements about the graph of $y = e^x$ are true?
- [x] It passes through $(0, 1)$.
- [ ] It passes through $(1, 0)$.
- [x] Its gradient at $(0, 1)$ is $1$.
- [x] It never meets the $x$-axis.
::: solution
$e^0 = 1$, so the graph passes through $(0, 1)$; the point $(1, 0)$ is on $y = \ln x$ instead. The gradient of $e^x$ at $x$ is $e^x$, which is $1$ at $x = 0$. And $e^x > 0$ for every $x$, so the graph stays above its asymptote $y = 0$.
:::
:::

## The natural logarithm {#sec-ln}

The inverse of $y = e^x$ is the logarithm to base $e$. It is used so often that it has its own name and symbol, and its own key on every scientific calculator.

::: definition Natural logarithm {#def-ln}
The **natural logarithm** of a positive number $x$ is its logarithm to base $e$:

$$
\ln x = \log_e x, \qquad\text{so}\qquad \ln x = y \;\Longleftrightarrow\; e^y = x.
$$ {#eq-ln}
:::

Everything from [[exponentials-and-logarithms/logarithms]] and [[exponentials-and-logarithms/laws-of-logarithms]] applies to $\ln$, because it is a logarithm like any other. In particular:

::: theorem Properties of e^x and ln x {#thm-ln}
For every real $x$ and every positive $y$, $p$, $q$:

$$
\ln\left(e^x\right) = x, \qquad e^{\ln y} = y, \qquad \ln 1 = 0, \qquad \ln e = 1,
$$

$$
\ln(pq) = \ln p + \ln q, \qquad \ln\frac{p}{q} = \ln p - \ln q, \qquad \ln\left(p^k\right) = k\ln p.
$$
:::

::: proof
These are the basic properties of logarithms ([[exponentials-and-logarithms/logarithms#thm-basic]]) and the three laws ([[exponentials-and-logarithms/laws-of-logarithms]]) with the base $a = e$. For instance, $\ln(e^x)$ is the power of $e$ that gives $e^x$, which is $x$; and $e^{\ln y}$ is $e$ raised to the power that gives $y$, which is $y$.
:::

The graph of $y = \ln x$ is the reflection of $y = e^x$ in the line $y = x$. It passes through $(1, 0)$ and $(e, 1)$, is defined only for $x > 0$, has the $y$-axis as asymptote, and increases ever more slowly: to raise $\ln x$ by $1$, you must multiply $x$ by $e$.

::: widget plot
f: exp(x); ln(x); x
x: -4, 6
y: -4, 6
equal: true
labels: e^x; \ln x; y = x
points: 0,1; 1,0; 1,2.71828; 2.71828,1
caption: The graphs of $y = e^x$ and $y = \ln x$ are reflections of each other in $y = x$. The marked points come in mirror pairs: $(0, 1)$ and $(1, 0)$, $(1, e)$ and $(e, 1)$.
:::

::: warning ln and e undo each other — but only each other
$\ln$ cancels $e^{\square}$ and $e^{\square}$ cancels $\ln$: $\ln\left(e^{3x}\right) = 3x$ and $e^{\ln(x+1)} = x + 1$. But do not "cancel" in other situations. $\ln(e^x + 1)$ is **not** $x + 1$ — there is no law for the log of a sum. $e^{2\ln x}$ is not $2x$; it is $e^{\ln(x^2)} = x^2$, after using the power law first. And $\ln(2e^x)$ is $\ln 2 + x$, by the product law, not $2x$.
:::

::: example Solving with e and ln {#ex-solve}
Solve, giving exact answers and then decimals to $3$ significant figures: (a) $e^{2x} = 7$, (b) $\ln(2x - 1) = 3$, (c) $3e^{-x} + 1 = 10$.
::: solution
(a) Take $\ln$ of both sides: $2x = \ln 7$, so $x = \tfrac{1}{2}\ln 7 \approx 0.973$.

(b) Raise $e$ to both sides: $2x - 1 = e^3$, so $x = \dfrac{e^3 + 1}{2} \approx 10.5$. The argument $2x - 1 = e^3$ is positive, so the solution is valid.

(c) First isolate the exponential: $3e^{-x} = 9$, so $e^{-x} = 3$. Then $-x = \ln 3$, so $x = -\ln 3 \approx -1.10$.
:::
:::

Every exponential can be written with base $e$, which is why many scientists use no other base.

::: theorem Any exponential in base e {#thm-base-e}
For $a > 0$ and every real $x$,

$$
a^x = e^{x\ln a}.
$$ {#eq-base-e}
:::

::: proof
By [[#thm-ln]], $a = e^{\ln a}$. Raising both sides to the power $x$ and using the law $(e^p)^x = e^{px}$ gives $a^x = e^{x\ln a}$.
:::

For example $2^x = e^{x\ln 2} \approx e^{0.693x}$. Combining this with [[#thm-gradient]] explains the numbers we met earlier: the gradient of $2^x$ at $0$ is $\ln 2 \approx 0.693$, and in general $k_a = \ln a$. The function $e^{kx}$ has gradient $ke^{kx}$, as [[differentiation/exponentials-and-trig]] will show.

::: example Changing to base e {#ex-convert}
(a) Write $y = 3 \times 2^t$ in the form $y = Ae^{kt}$. (b) Write $y = 5e^{-0.3t}$ in the form $y = Ab^t$, giving $b$ to $4$ decimal places.
::: solution
(a) By [[#eq-base-e]], $2^t = e^{t\ln 2}$, so $y = 3e^{(\ln 2)t}$, with $A = 3$ and $k = \ln 2 \approx 0.693$.

(b) Going the other way, $e^{-0.3t} = \left(e^{-0.3}\right)^t$, so $y = 5 \times \left(e^{-0.3}\right)^t$ with $b = e^{-0.3} \approx 0.7408$. In words: the quantity keeps about $74\%$ of its value in each unit of time, so it loses about $26\%$ per unit of time.
:::
:::

Why is this logarithm called "natural"? Not because $e$ is a simpler number than $10$ — on the contrary. It is natural because it is the logarithm that nature's equations produce by themselves. Whenever a quantity changes at a rate proportional to its size — a population with plenty of food, a radioactive sample, money with continuous interest, a cooling drink — the solution involves $e^{kt}$, and the time needed to reach a given size involves $\ln$. Base $10$ suits our way of writing numbers; base $e$ suits the way things change.

## Continuous growth and decay {#sec-models}

Because $a^x = e^{x\ln a}$, every exponential model $y = Ab^t$ from [[exponentials-and-logarithms/exponential-growth]] can be written in the form $y = Ae^{kt}$ with $k = \ln b$. This is the form used in science, because $k$ has a clear meaning: by [[#thm-gradient]] the rate of change of $y = Ae^{kt}$ is $ky$, so $k$ is the **rate of growth per unit of size**.

::: definition Continuous exponential model {#def-continuous}
A quantity follows a **continuous exponential model** if

$$
y = Ae^{kt},
$$ {#eq-model}

where $A > 0$ is the initial value (at $t = 0$) and $k \ne 0$ is a constant. If $k > 0$ the model shows **growth**; if $k < 0$, **decay**. Its rate of change at every moment is $k$ times its current value.
:::

::: theorem Doubling time and half-life {#thm-half-life}
For $y = Ae^{kt}$ with $k > 0$, the doubling time is $\dfrac{\ln 2}{k}$. For $y = Ae^{-kt}$ with $k > 0$, the half-life is $\dfrac{\ln 2}{k}$.
:::

::: proof
For growth, $y$ doubles between $t$ and $t + D$ when $Ae^{k(t + D)} = 2Ae^{kt}$. Dividing by $Ae^{kt}$ gives $e^{kD} = 2$, so $kD = \ln 2$ and $D = \dfrac{\ln 2}{k}$ — the same for every starting time $t$. For decay, $Ae^{-k(t+T)} = \tfrac{1}{2}Ae^{-kt}$ gives $e^{-kT} = \tfrac{1}{2}$, so $-kT = \ln\tfrac{1}{2} = -\ln 2$ and $T = \dfrac{\ln 2}{k}$.
:::

Since $\ln 2 \approx 0.693$, a growth rate of $k = 0.01$ (one per cent per unit of time) gives a doubling time of about $69$ units. This is the source of the rule of $70$ mentioned in [[exponentials-and-logarithms/exponential-growth]].

::: example A growing population {#ex-population}
The number of bacteria in a culture is modelled by $N = 500e^{0.04t}$, where $t$ is the time in minutes. (a) What is the initial number? (b) Find $N$ after $10$ minutes. (c) When does the population reach $1000$?
::: solution
(a) At $t = 0$, $N = 500e^0 = 500$.

(b) $N = 500e^{0.4} = 500 \times 1.4918\ldots \approx 746$.

(c) $500e^{0.04t} = 1000$ gives $e^{0.04t} = 2$, so $0.04t = \ln 2$ and $t = \dfrac{\ln 2}{0.04} \approx 17.3$ minutes. This is the doubling time, as [[#thm-half-life]] predicts.
:::
:::

::: example Radioactive decay {#ex-decay}
The mass of a radioactive substance, in grams, is $m = 60e^{-0.02t}$ after $t$ years. (a) Find the half-life. (b) Find the mass after $50$ years. (c) Sketch the graph.
::: solution
(a) By [[#thm-half-life]], $T = \dfrac{\ln 2}{0.02} \approx 34.7$ years.

(b) $m = 60e^{-1} = \dfrac{60}{e} \approx 22.1$ g.

(c) The graph starts at $(0, 60)$, decreases, and approaches the asymptote $m = 0$ without reaching it. It passes through about $(34.7, 30)$ and $(69.3, 15)$: each half-life halves the mass.
:::
:::

::: example A transformed graph {#ex-graph}
Sketch $y = 2 - e^{-x}$, giving its asymptote and the points where it meets the axes.
::: solution
Start from $y = e^{-x}$ (the reflection of $y = e^x$ in the $y$-axis, decreasing towards $0$). Then $y = -e^{-x}$ reflects it in the $x$-axis, and adding $2$ moves it up $2$ units.

- **Asymptote:** as $x \to \infty$, $e^{-x} \to 0$, so $y \to 2$: the asymptote is $y = 2$.
- **$y$-axis:** $x = 0$ gives $y = 2 - 1 = 1$, so the point $(0, 1)$.
- **$x$-axis:** $2 - e^{-x} = 0$ gives $e^{-x} = 2$, so $x = -\ln 2 \approx -0.693$.

The curve rises from very negative values on the left, crosses the $x$-axis at $(-\ln 2, 0)$ and the $y$-axis at $(0, 1)$, and levels off just below $y = 2$. Curves of this shape model a hot drink warming a cold room, or the charge building up on a capacitor.
:::
:::

::: application Newton's law of cooling
A cup of tea at $80^\circ\text{C}$ is left in a room at $20^\circ\text{C}$. The difference between its temperature and the room's falls exponentially, so the temperature after $t$ minutes is modelled by $\theta = 20 + 60e^{-kt}$ for some constant $k > 0$ depending on the cup. The graph has the shape of the last example, turned upside down: it starts at $80$, falls quickly at first, and levels off towards the asymptote $\theta = 20$. Forensic scientists have used the same law to estimate how long ago a body cooled from normal body temperature.
:::

::: quiz
A quantity is modelled by $y = 40e^{-0.1t}$. Which statements are true?
- [x] It is decaying.
- [ ] Its half-life is $10\ln 2$ divided by $40$.
- [x] Its half-life is $10\ln 2 \approx 6.93$.
- [ ] When $t = 10$, $y = 4$.
::: solution
$k = -0.1 < 0$, so it decays. Its half-life is $\dfrac{\ln 2}{0.1} = 10\ln 2 \approx 6.93$, independent of the starting value $40$. At $t = 10$, $y = 40e^{-1} \approx 14.7$, not $4$.
:::
:::

::: history
The number $e$ first appeared in 1683, when Jacob Bernoulli studied the compound interest problem at the start of this chapter and showed that $\left(1 + \tfrac{1}{n}\right)^n$ stays between $2$ and $3$. Logarithms to base $e$ had in effect been met earlier, because the area under the curve $y = \tfrac{1}{x}$ behaves like a logarithm — the "natural" logarithm, as it was soon called. Leonhard Euler gave the number the name $e$ and, in his *Introductio in analysin infinitorum* of 1748, set out the theory of $e^x$ and $\ln x$ as inverse functions, calculating $e$ to $23$ decimal places. The proof that $e$ is irrational is also due to Euler.
:::

## Where this leads {#sec-next}

The pair $e^x$ and $\ln x$ will be with you for the rest of mathematics. In [[exponentials-and-logarithms/exponential-equations]] we use them to solve equations and to fit models to data. In [[differentiation/exponentials-and-trig]] you prove that the gradient of $e^x$ is $e^x$ and that the gradient of $\ln x$ is $\dfrac{1}{x}$. In [[integration/standard-integrals]] the logarithm returns as the area under $y = \dfrac{1}{x}$, and in [[integration/differential-equations]] the models $Ae^{kt}$ appear as the solutions of "rate of change is proportional to size".

::: summary
- $e = \lim_{n\to\infty}\left(1 + \tfrac{1}{n}\right)^n = 2.71828\ldots$, the limit of ever more frequent compound interest.
- The gradient of $y = a^x$ is proportional to $a^x$; for the base $e$ the constant is $1$, so the gradient of $e^x$ is $e^x$.
- $\ln x = \log_e x$; $\ln(e^x) = x$ and $e^{\ln x} = x$; all the laws of logarithms hold for $\ln$.
- The graphs of $e^x$ and $\ln x$ are reflections in $y = x$: $e^x$ through $(0, 1)$ with asymptote $y = 0$, $\ln x$ through $(1, 0)$ with asymptote $x = 0$.
- Every exponential can be written as $a^x = e^{x\ln a}$.
- $y = Ae^{kt}$: growth if $k > 0$, decay if $k < 0$; doubling time or half-life $\dfrac{\ln 2}{\lvert k\rvert}$.
- To solve, isolate the exponential, then take $\ln$; or isolate the $\ln$, then raise $e$ to both sides.
:::

## Exercises

::: exercise Undoing each other {level=1 check="5"}
Evaluate $\ln\left(e^3\right) + e^{\ln 2}$.
::: solution
$\ln\left(e^3\right) = 3$ and $e^{\ln 2} = 2$, so the total is $5$.
:::
:::

::: exercise An exponential equation {level=1 check="ln(10)"}
Solve $e^x = 10$, giving the exact answer.
::: solution
Take $\ln$ of both sides: $x = \ln 10 \approx 2.303$.
:::
:::

::: exercise A log equation {level=1 check="e^2"}
Solve $\ln x = 2$, giving the exact answer.
::: solution
Raise $e$ to both sides: $x = e^2 \approx 7.389$.
:::
:::

::: exercise Inside the ln {level=2 check="(e - 2)/3"}
Solve $\ln(3x + 2) = 1$, giving the exact answer.
::: solution
$3x + 2 = e^1 = e$, so $x = \dfrac{e - 2}{3} \approx 0.239$. The argument $3x + 2 = e$ is positive, so the solution is valid.
:::
:::

::: exercise Growth {level=2 check="200*e^1.5"}
A population is modelled by $N = 200e^{0.3t}$. Find $N$ when $t = 5$, giving the exact value.
::: solution
$N = 200e^{0.3 \times 5} = 200e^{1.5} \approx 896$.
:::
:::

::: exercise Half-life {level=2 check="20*ln(2)"}
The mass of a sample is $m = m_0 e^{-0.05t}$. Find the exact half-life.
::: solution
By [[#thm-half-life]] the half-life is $\dfrac{\ln 2}{0.05} = 20\ln 2 \approx 13.9$. Directly: $e^{-0.05T} = \tfrac{1}{2}$ gives $-0.05T = -\ln 2$, so $T = 20\ln 2$.
:::
:::

::: exercise Finding the rate {level=2 check="ln(1.6)/4"}
A quantity modelled by $y = Ae^{kt}$ grows from $50$ to $80$ in $4$ hours. Find the exact value of $k$.
::: solution
At $t = 0$, $A = 50$. At $t = 4$: $50e^{4k} = 80$, so $e^{4k} = 1.6$, $4k = \ln 1.6$ and $k = \dfrac{\ln 1.6}{4} \approx 0.1175$ per hour.
:::
:::

::: exercise A hidden quadratic {level=3 check="ln(6)"}
Solve $e^{2x} - 5e^x + 6 = 0$, and give the sum of the solutions as a single logarithm.
::: hint
Let $u = e^x$, so that $e^{2x} = u^2$.
:::
::: solution
With $u = e^x$ the equation is $u^2 - 5u + 6 = 0$, that is $(u - 2)(u - 3) = 0$. So $e^x = 2$ or $e^x = 3$, giving $x = \ln 2$ or $x = \ln 3$. Both are valid, since $2$ and $3$ are positive. Their sum is $\ln 2 + \ln 3 = \ln 6$.
:::
:::

::: exercise Equivalent annual rate {level=3 check="5.13"}
Money grows continuously at a rate of $5\%$ per year: $V = V_0 e^{0.05t}$. Show that this is the same as growing by about $5.13\%$ once a year, and give this percentage to $2$ decimal places.
::: hint
How much is $V$ multiplied by in one year?
:::
::: solution
In one year $V$ is multiplied by $e^{0.05} = 1.051271\ldots$, an increase of $5.127\ldots\%$, which is $5.13\%$ to $2$ decimal places. In general a continuous rate $k$ is equivalent to a yearly increase of $100\left(e^{k} - 1\right)\%$, which is always a little more than $100k\%$.
:::
:::

::: exercise A tangent through the origin {level=3}
Using the fact that the gradient of $y = e^x$ at $x = p$ is $e^p$, show that the tangent to $y = e^x$ at $(p, e^p)$ meets the $x$-axis at $x = p - 1$. Hence find the point where the tangent from the origin touches the curve.
::: hint
Write the equation of the tangent as $y - e^p = e^p(x - p)$ and put $y = 0$.
:::
::: solution
The tangent at $(p, e^p)$ has gradient $e^p$, so its equation is $y - e^p = e^p(x - p)$. Putting $y = 0$ and dividing by $e^p$ (which is not zero): $-1 = x - p$, so $x = p - 1$.

The tangent passes through the origin exactly when it meets the $x$-axis at $x = 0$, that is when $p - 1 = 0$, so $p = 1$. The point of contact is $(1, e)$, and the tangent is the line $y = ex$.
:::
:::

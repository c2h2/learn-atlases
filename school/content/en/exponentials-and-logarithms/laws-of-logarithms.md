In 1614 John Napier promised astronomers and navigators that his tables would turn long multiplications into additions. The promise rests on three short rules, the **laws of logarithms**: the log of a product is the sum of the logs, the log of a quotient is the difference, and the log of a power is a multiple. Calculators have replaced log tables, but the laws are more important than ever. They let us simplify expressions, solve equations in which the unknown is an index, compare enormous numbers, and switch between one base and another.

Since a logarithm is an index, every law of logarithms is a law of indices from [[exponentials-and-logarithms/rational-indices]] read the other way round. Keep that in mind and the laws will never feel like a list of tricks to memorise. Throughout this chapter the base $a$ satisfies $a > 0$ and $a \ne 1$, and every number whose logarithm we take is positive.

## The product and quotient laws {#sec-product}

Look at three powers of $2$: $8 = 2^3$, $16 = 2^4$ and $128 = 2^7$. Since $8 \times 16 = 128$, the law $2^3 \times 2^4 = 2^{3+4}$ says that $\log_2 8 + \log_2 16 = \log_2 128$. Multiplying the numbers adds their logarithms. The same is true for every pair of positive numbers.

::: theorem Product law {#thm-product}
For positive numbers $x$ and $y$,

$$
\log_a (xy) = \log_a x + \log_a y.
$$ {#eq-product}
:::

::: proof
Let $p = \log_a x$ and $q = \log_a y$. In index form, $x = a^p$ and $y = a^q$. By the first law of indices,

$$
xy = a^p \times a^q = a^{p+q}.
$$

So $p + q$ is the power of $a$ that gives $xy$; in log form, $\log_a(xy) = p + q = \log_a x + \log_a y$.
:::

::: theorem Quotient law {#thm-quotient}
For positive numbers $x$ and $y$,

$$
\log_a \left(\frac{x}{y}\right) = \log_a x - \log_a y.
$$ {#eq-quotient}

In particular, $\log_a \left(\dfrac{1}{y}\right) = -\log_a y$.
:::

::: proof
With $x = a^p$ and $y = a^q$ as before, $\dfrac{x}{y} = \dfrac{a^p}{a^q} = a^{p-q}$, so $\log_a\left(\dfrac{x}{y}\right) = p - q$. Taking $x = 1$ and using $\log_a 1 = 0$ gives the special case.
:::

It is worth saying the two laws in words, because the words are harder to misuse than the symbols. "The log of a product is the sum of the logs." "The log of a quotient is the log of the top minus the log of the bottom." Notice the order in the second: $\log_a 2 - \log_a 8$ is $\log_a \tfrac{2}{8} = \log_a \tfrac{1}{4}$, not $\log_a 4$. Notice also that all the logarithms must have the **same base**. A sum such as $\log_2 x + \log_3 y$ cannot be combined until one of the logs has been changed to the other base, using the rule at the end of this chapter. Finally, the laws work for any number of factors: $\log_a(xyz) = \log_a x + \log_a y + \log_a z$, by using the product law twice.

::: example Combining logarithms {#ex-combine}
Write as a single logarithm and simplify: (a) $\log_6 4 + \log_6 9$, (b) $\log_3 54 - \log_3 2$, (c) $\log_{10} 8 + \log_{10} 25 - \log_{10} 2$.
::: solution
(a) $\log_6 4 + \log_6 9 = \log_6 (4 \times 9) = \log_6 36 = 2$, because $6^2 = 36$.

(b) $\log_3 54 - \log_3 2 = \log_3 \dfrac{54}{2} = \log_3 27 = 3$.

(c) Apply the laws one step at a time:

$$
\log_{10} 8 + \log_{10} 25 - \log_{10} 2 = \log_{10} \frac{8 \times 25}{2} = \log_{10} 100 = 2.
$$

Neither $\log_6 4$ nor $\log_6 9$ is a whole number on its own, but their sum is. Combining logs first is often the way to an exact answer.
:::
:::

::: intuition Orders of magnitude add
With base $10$ the product law says something familiar. A number between $1000$ and $10\,000$ has a common logarithm between $3$ and $4$; a number between $100$ and $1000$ has one between $2$ and $3$. Multiply two such numbers and the answer lies between $100\,000$ and $10\,000\,000$, with a logarithm between $5$ and $7$ — the sum of the two logarithms. Counting the zeros of a product by adding the zeros of its factors, as in $1000 \times 100 = 100\,000$, is the product law for whole-number logarithms. The law says the same holds for the "fractional number of zeros" of any positive number.
:::

::: warning There is no law for the log of a sum
$\log_a(x + y)$ is **not** $\log_a x + \log_a y$. For example, $\log_{10}(10 + 10) = \log_{10} 20 \approx 1.30$, but $\log_{10} 10 + \log_{10} 10 = 2$. The product law turns a product *inside* the log into a sum *outside*; nothing similar can be done with a sum inside. In the same way, $\log_a(x - y) \ne \log_a x - \log_a y$, and

$$
\frac{\log_a x}{\log_a y} \ne \log_a\left(\frac{x}{y}\right), \qquad \log_a x \times \log_a y \ne \log_a(xy).
$$

A quotient of logs is a completely different thing from the log of a quotient — in fact it is a change of base, as we see below.
:::

## The power law {#sec-power}

Repeated use of the product law gives $\log_a(x^3) = \log_a(x \cdot x \cdot x) = 3\log_a x$. The general law covers every real index, including fractions and negative numbers.

::: theorem Power law {#thm-power}
For a positive number $x$ and any real number $k$,

$$
\log_a \left(x^k\right) = k \log_a x.
$$ {#eq-power}
:::

::: proof
Let $p = \log_a x$, so $x = a^p$. By the law $(a^p)^k = a^{pk}$,

$$
x^k = \left(a^p\right)^k = a^{kp}.
$$

So $\log_a\left(x^k\right) = kp = k\log_a x$.
:::

The power law is what makes logarithms useful for equations: it brings an unknown index down to the ground. Two special cases appear constantly:

$$
\log_a \sqrt{x} = \tfrac{1}{2}\log_a x, \qquad \log_a \frac{1}{x^n} = -n\log_a x.
$$

Here is the first taste of how the power law solves equations. To solve $5^x = 12$, take the common logarithm of both sides. The power law brings the unknown down from the index:

$$
\log_{10} 5^x = \log_{10} 12 \quad\Longrightarrow\quad x\log_{10} 5 = \log_{10} 12 \quad\Longrightarrow\quad x = \frac{\log_{10} 12}{\log_{10} 5} \approx 1.544.
$$

The unknown was stuck in an index; after taking logs it sits in an ordinary linear equation. Every exponential equation in [[exponentials-and-logarithms/exponential-equations]] is solved by some version of this move.

::: quiz
Which of these equal $\log_2 \left(\dfrac{x^3}{y}\right)$ for positive $x$ and $y$?
- [x] $3\log_2 x - \log_2 y$
- [ ] $\dfrac{3\log_2 x}{\log_2 y}$
- [ ] $(\log_2 x)^3 - \log_2 y$
- [x] $\log_2 x^3 + \log_2 \dfrac{1}{y}$
::: solution
By the quotient law and then the power law, $\log_2\dfrac{x^3}{y} = \log_2 x^3 - \log_2 y = 3\log_2 x - \log_2 y$. The last option is the same thing, since $\log_2 \frac{1}{y} = -\log_2 y$. A quotient of logs is not a log of a quotient, and $(\log_2 x)^3$ is not $\log_2(x^3)$.
:::
:::

The laws can be used in both directions. Reading them from left to right **expands** a logarithm into simpler pieces; reading them from right to left **combines** several logarithms into one. When combining, always move the coefficients up into the index first, using the power law backwards, and only then use the product and quotient laws — the product law needs a plain sum $\log_a x + \log_a y$ with no numbers in front.

::: example Writing as a single logarithm {#ex-single}
Write $2\log_a x - 3\log_a y + \log_a 5$ as a single logarithm.
::: solution
First move the coefficients into the index:

$$
2\log_a x - 3\log_a y + \log_a 5 = \log_a x^2 - \log_a y^3 + \log_a 5.
$$

Then the positive terms go on top and the negative terms underneath:

$$
\log_a x^2 - \log_a y^3 + \log_a 5 = \log_a\left(\frac{5x^2}{y^3}\right).
$$
:::
:::

::: example Expanding a logarithm {#ex-expand}
Write $\log_a\left(\dfrac{x^2\sqrt{y}}{z^3}\right)$ in terms of $\log_a x$, $\log_a y$ and $\log_a z$.
::: solution
First split the quotient and the product, then bring down the powers:

$$
\begin{aligned}
\log_a\left(\frac{x^2\sqrt{y}}{z^3}\right) &= \log_a\left(x^2\right) + \log_a\left(y^{1/2}\right) - \log_a\left(z^3\right) \\
&= 2\log_a x + \tfrac{1}{2}\log_a y - 3\log_a z.
\end{aligned}
$$
:::
:::

::: example Logs from known logs {#ex-known}
Given that $\log_a 2 = p$ and $\log_a 3 = q$, write in terms of $p$ and $q$: (a) $\log_a 12$, (b) $\log_a 4.5$, (c) $\log_a \sqrt{\dfrac{8}{3}}$.
::: solution
Write each number as a product of powers of $2$ and $3$.

(a) $12 = 2^2 \times 3$, so $\log_a 12 = 2\log_a 2 + \log_a 3 = 2p + q$.

(b) $4.5 = \dfrac{9}{2} = \dfrac{3^2}{2}$, so $\log_a 4.5 = 2q - p$.

(c) $\sqrt{\dfrac{8}{3}} = \left(\dfrac{2^3}{3}\right)^{1/2}$, so

$$
\log_a \sqrt{\frac{8}{3}} = \frac{1}{2}\left(3\log_a 2 - \log_a 3\right) = \frac{3p - q}{2}.
$$
:::
:::

::: widget plot
f: log10(k*x); log10(k) + log10(x); log10(x)
x: 0.1, 10
y: -1.5, 2.5
sliders: k=10:0.5:20:0.5
labels: \log_{10}(kx); \log_{10}k + \log_{10}x; \log_{10}x
caption: The product law as a picture. Drag $k$: the curves $y = \log_{10}(kx)$ and $y = \log_{10}k + \log_{10}x$ always coincide, and both are the graph of $y = \log_{10}x$ shifted up by $\log_{10}k$. Multiplying the input by $k$ adds a constant to the output — try $k = 10$, which shifts the curve up by exactly $1$.
:::

## Change of base {#sec-change}

Calculators have a key for $\log_{10}$ and one for $\ln = \log_e$ (see [[exponentials-and-logarithms/e-and-ln]]). How can we find $\log_7 30$ with them? The answer is that logs to different bases are just multiples of each other.

::: remark The laws need positive inputs
Each law was proved by writing positive numbers as powers of $a$, and the proofs say nothing about negative numbers — which have no logarithms anyway. Be careful when a variable could be negative. For instance $\log_a(x^2)$ exists for every $x \ne 0$, but $2\log_a x$ only exists for $x > 0$. The correct statement for all $x \ne 0$ is $\log_a(x^2) = 2\log_a\lvert x\rvert$. In equations this is one more reason to check the original equation at the end.
:::

::: theorem Change of base {#thm-change}
Let $a$ and $c$ be positive numbers, neither equal to $1$, and let $x > 0$. Then

$$
\log_a x = \frac{\log_c x}{\log_c a}.
$$ {#eq-change}

In particular, $\log_a x = \dfrac{\log_{10} x}{\log_{10} a}$, and $\log_a b = \dfrac{1}{\log_b a}$.
:::

::: proof
Let $y = \log_a x$, so $a^y = x$. Take $\log_c$ of both sides and use the power law:

$$
\log_c\left(a^y\right) = \log_c x \quad\Longrightarrow\quad y\log_c a = \log_c x.
$$

Since $a \ne 1$, $\log_c a \ne 0$, so we may divide: $y = \dfrac{\log_c x}{\log_c a}$. For the last statement take $c = b$ and $x = b$: $\log_a b = \dfrac{\log_b b}{\log_b a} = \dfrac{1}{\log_b a}$.
:::

The formula is easiest to remember as "log of the number over log of the base", in whatever base your calculator offers. It also shows that converting between two bases is multiplication by a fixed conversion factor. For instance, $\dfrac{1}{\log_{10} 2} \approx 3.32$, so $\log_2 x \approx 3.32\log_{10} x$ for every positive $x$: the number of doublings needed to reach $x$ is about $3.32$ times the number of tenfold steps. A million is six tenfold steps, so it is about $3.32 \times 6 \approx 19.9$ doublings, which matches $2^{20} = 1\,048\,576$.

::: example Using change of base {#ex-change}
(a) Find $\log_7 30$ to $3$ decimal places. (b) Solve $3^x = 20$, giving $x$ to $3$ significant figures.
::: solution
(a) $\log_7 30 = \dfrac{\log_{10} 30}{\log_{10} 7} = \dfrac{1.4771\ldots}{0.8451\ldots} = 1.748$ to $3$ d.p. Check: $7^{1.748} \approx 30.0$. ✓

(b) In log form, $x = \log_3 20 = \dfrac{\log_{10} 20}{\log_{10} 3} = \dfrac{1.3010\ldots}{0.4771\ldots} = 2.73$ to $3$ s.f. This is between $2$ and $3$, as it should be, since $3^2 = 9$ and $3^3 = 27$.
:::
:::

::: intuition All log graphs have the same shape
Change of base says $\log_a x = \dfrac{1}{\log_{10} a} \times \log_{10} x$: every logarithm is the common logarithm multiplied by a constant. So the graphs of $y = \log_2 x$, $y = \log_{10} x$ and $y = \log_5 x$ are vertical stretches of each other. In particular they all cross the $x$-axis at the same point, $(1, 0)$, and all have the same asymptote $x = 0$. Choosing a base for logarithms is like choosing a unit of length: centimetres and inches measure the same thing on different scales.
:::

::: widget plot
f: log(x, b); log10(x)
x: 0.1, 20
y: -3, 5
sliders: b=2:1.5:10:0.5
labels: \log_b x; \log_{10} x
caption: Drag the base $b$. The curve $y = \log_b x$ is always a vertical stretch of $y = \log_{10} x$ by the factor $\dfrac{1}{\log_{10} b}$, so both always pass through $(1, 0)$. At $b = 10$ the two curves coincide; for $b < 10$ the curve $\log_b x$ is steeper.
:::

## Solving equations with the laws {#sec-solving}

Equations that contain several logarithms are solved in three steps: use the laws to **combine** the logs into a single log on each side (or one log equal to a number), **convert** to index form, and **check** every answer in the original equation, rejecting any value that makes the argument of a logarithm zero or negative.

Before you start, it helps to work out the **domain**: the values of $x$ for which every logarithm in the equation exists. In the next example, $\log_2 x$ needs $x > 0$ and $\log_2(x - 2)$ needs $x > 2$, so only solutions with $x > 2$ can be accepted. Knowing this in advance makes the final check quick, and tells you at once which root of a quadratic to reject.

::: example Two logs, one equation {#ex-two-logs}
Solve $\log_2 x + \log_2(x - 2) = 3$.
::: solution
Combine with the product law:

$$
\log_2\big(x(x - 2)\big) = 3 \quad\Longrightarrow\quad x(x - 2) = 2^3 = 8.
$$

So $x^2 - 2x - 8 = 0$, which factorises as $(x - 4)(x + 2) = 0$, giving $x = 4$ or $x = -2$.

Check: $x = 4$ gives $\log_2 4 + \log_2 2 = 2 + 1 = 3$. ✓ But $x = -2$ would need $\log_2(-2)$, which does not exist, so it is rejected. The only solution is $x = 4$.
:::
:::

::: warning Check for false solutions
Combining logs can create solutions that do not satisfy the original equation. In the last example, $\log_2\big(x(x-2)\big)$ is defined when $x = -2$ (since $(-2)(-4) = 8 > 0$), but $\log_2 x$ and $\log_2(x - 2)$ separately are not. Always go back to the equation **as it was given** and check that every logarithm in it has a positive argument.
:::

::: example Different bases {#ex-different-bases}
Solve $\log_4 x + \log_2 x = 6$.
::: solution
Change $\log_4 x$ to base $2$: $\log_4 x = \dfrac{\log_2 x}{\log_2 4} = \dfrac{1}{2}\log_2 x$. So

$$
\tfrac{1}{2}\log_2 x + \log_2 x = 6 \quad\Longrightarrow\quad \tfrac{3}{2}\log_2 x = 6 \quad\Longrightarrow\quad \log_2 x = 4.
$$

Hence $x = 2^4 = 16$. Check: $\log_4 16 = 2$ and $\log_2 16 = 4$, total $6$. ✓
:::
:::

::: example A very large number {#ex-large}
How many digits does $2^{1000}$ have, and what is its first digit?
::: solution
By the power law, $\log_{10} 2^{1000} = 1000\log_{10} 2 = 1000 \times 0.30102999\ldots = 301.029\ldots$

By [[exponentials-and-logarithms/logarithms#thm-digits]] the number has $301 + 1 = 302$ digits. For the first digit, write

$$
2^{1000} = 10^{301.029\ldots} = 10^{0.029\ldots} \times 10^{301}.
$$

Since $10^{0.029\ldots} \approx 1.07$, the number is about $1.07 \times 10^{301}$, and its first digit is $1$.
:::
:::

The trick of the last example — splitting a logarithm into its whole-number part and its decimal part — is exactly how log tables were used: the whole-number part gives the power of ten, and the decimal part gives the digits.

## Comparing huge numbers {#sec-compare}

Which is bigger, $2^{100}$ or $3^{63}$? Both are far beyond an ordinary calculator display, and working them out by hand would take hours. But $\log_{10}$ is an increasing function, so comparing the numbers is the same as comparing their logarithms — and by the power law the logarithms are easy to find.

::: example Which is bigger? {#ex-compare}
Decide which is larger, $2^{100}$ or $3^{63}$.
::: solution
By the power law,

$$
\log_{10} 2^{100} = 100\log_{10} 2 = 30.1029\ldots, \qquad \log_{10} 3^{63} = 63\log_{10} 3 = 30.0586\ldots
$$

The first logarithm is larger, and $\log_{10}$ is increasing, so $2^{100} > 3^{63}$. Both numbers have $31$ digits, so the comparison is quite close: their ratio is $10^{30.1029 - 30.0586} = 10^{0.0444} \approx 1.11$.
:::
:::

The same idea is used to compare growth rates. An investment growing at $7\%$ a year for $20$ years is multiplied by $1.07^{20}$; one growing at $5\%$ a year for $28$ years is multiplied by $1.05^{28}$. Comparing $20\log_{10} 1.07 \approx 0.588$ with $28\log_{10} 1.05 \approx 0.593$ shows that the second grows slightly more. Logarithms turn questions about repeated multiplication into questions about ordinary multiplication, which are much easier to think about.

::: quiz
Given $\log_{10} 2 \approx 0.301$, which value is closest to $\log_{10} 0.2$?
- [ ] $-0.301$
- [x] $-0.699$
- [ ] $0.0301$
- [ ] $1.301$
::: solution
$\log_{10} 0.2 = \log_{10}\dfrac{2}{10} = \log_{10} 2 - \log_{10} 10 \approx 0.301 - 1 = -0.699$. It must be negative, because $0.2 < 1$.
:::
:::

::: application The slide rule
A slide rule is two rulers marked with logarithmic scales: the number $x$ is printed at distance $\log_{10} x$ from the end. Sliding one ruler along the other adds two distances, $\log_{10} x + \log_{10} y$, and by the product law the number printed at the total distance is $xy$. Division is subtraction of distances. Engineers used slide rules for calculations of every kind — bridges, aircraft, and the rockets of the early space programme — until pocket calculators replaced them in the 1970s. The same idea survives in the logarithmic axes of scientific graphs.
:::

::: application Logarithms in computing
Base-$2$ logarithms measure how many times a problem can be halved. A computer looking for a name in an alphabetical list of a million names can check the middle name, discard the half that cannot contain it, and repeat. Each check halves the list, so at most about $\log_2 1\,000\,000 \approx 20$ checks are needed — instead of up to a million checks one by one. For a billion names, only about $30$ checks. This method, **binary search**, is one reason why searching huge databases is fast. By the change-of-base rule, any algorithm whose work grows like $\log_2 n$ also grows like $\log_{10} n$, up to a constant factor, so computer scientists often just write "$\log n$" without a base.
:::

::: history
The laws of logarithms were the whole point of Napier's invention in 1614: they turned multiplication into addition and roots into division. Henry Briggs's base-$10$ tables (1617 and 1624) made the laws especially convenient, because changing the position of the decimal point in a number only changes the whole-number part of its logarithm. Edmund Gunter drew a logarithmic scale on a ruler in the 1620s, so that products could be found by adding lengths with a pair of dividers, and William Oughtred had the idea of sliding two such scales against each other — the first slide rule. In the eighteenth century Leonhard Euler showed how to see logarithms as the inverse of exponential functions, which is how this course defines them.
:::

## Where this leads {#sec-next}

The power law is the key to solving exponential equations: taking logs of $a^x = b$ turns it into $x\log a = \log b$. That is the main tool of [[exponentials-and-logarithms/exponential-equations]], where the laws also turn the curved graphs of $y = ax^n$ and $y = ab^x$ into straight lines. In [[exponentials-and-logarithms/e-and-ln]] the same laws hold for the natural logarithm $\ln$, and in calculus they make it possible to differentiate products and powers by "logarithmic differentiation". Logarithmic scales on graph paper, used throughout science to show data that range over many powers of ten, also rest on the product law: equal distances along the axis stand for equal ratios.

::: summary
- **Product law:** $\log_a(xy) = \log_a x + \log_a y$. **Quotient law:** $\log_a\left(\dfrac{x}{y}\right) = \log_a x - \log_a y$.
- **Power law:** $\log_a\left(x^k\right) = k\log_a x$ for every real $k$; so $\log_a\sqrt{x} = \tfrac{1}{2}\log_a x$ and $\log_a\dfrac{1}{x} = -\log_a x$.
- Each law is a law of indices in log form; they hold only for positive $x$, $y$.
- There is no law for $\log_a(x + y)$, and $\dfrac{\log_a x}{\log_a y} \ne \log_a\dfrac{x}{y}$.
- **Change of base:** $\log_a x = \dfrac{\log_c x}{\log_c a}$; use it with $\log_{10}$ or $\ln$ on a calculator.
- To solve log equations: combine into one log, convert to index form, then check that every original log has a positive argument.
:::

## Exercises

::: exercise Add two logs {level=1 check="2"}
Evaluate $2\log_{10} 2 + \log_{10} 25$.
::: solution
$2\log_{10} 2 = \log_{10} 4$, and $\log_{10} 4 + \log_{10} 25 = \log_{10} 100 = 2$.
:::
:::

::: exercise Subtract two logs {level=1 check="3"}
Evaluate $\log_2 40 - \log_2 5$.
::: solution
$\log_2 40 - \log_2 5 = \log_2 \dfrac{40}{5} = \log_2 8 = 3$.
:::
:::

::: exercise Change of base {level=1 check="1.748"}
Use change of base to find $\log_7 30$ to $3$ decimal places.
::: solution
$\log_7 30 = \dfrac{\log_{10} 30}{\log_{10} 7} = \dfrac{1.47712\ldots}{0.84510\ldots} = 1.748$ to $3$ d.p.
:::
:::

::: exercise In terms of p and q {level=2}
Given $\log_a 2 = p$ and $\log_a 5 = q$, write $\log_a 40$, $\log_a 0.4$ and $\log_a \sqrt{50}$ in terms of $p$ and $q$.
::: solution
$40 = 2^3 \times 5$, so $\log_a 40 = 3p + q$.

$0.4 = \dfrac{2}{5}$, so $\log_a 0.4 = p - q$.

$\sqrt{50} = \left(2 \times 5^2\right)^{1/2}$, so $\log_a\sqrt{50} = \tfrac{1}{2}(p + 2q) = \tfrac{1}{2}p + q$.
:::
:::

::: exercise A product equation {level=2 check="2"}
Solve $\log_3(x + 1) + \log_3(x - 1) = 1$.
::: solution
Combine: $\log_3\big((x+1)(x-1)\big) = 1$, so $x^2 - 1 = 3$ and $x^2 = 4$, giving $x = 2$ or $x = -2$. For $x = -2$ both arguments are negative, so it is rejected. Check $x = 2$: $\log_3 3 + \log_3 1 = 1 + 0 = 1$. ✓ So $x = 2$.
:::
:::

::: exercise A quotient equation {level=2 check="4"}
Solve $\log_2 x - \log_2(x - 3) = 2$.
::: solution
Combine: $\log_2\dfrac{x}{x - 3} = 2$, so $\dfrac{x}{x - 3} = 4$. Then $x = 4x - 12$, so $3x = 12$ and $x = 4$. Check: $\log_2 4 - \log_2 1 = 2 - 0 = 2$. ✓
:::
:::

::: exercise A squared log equation {level=2 check="3"}
Solve $2\log_{10} x = \log_{10}(x + 6)$.
::: solution
The power law gives $\log_{10} x^2 = \log_{10}(x + 6)$. Since $\log_{10}$ is increasing, equal logs have equal arguments: $x^2 = x + 6$, so $x^2 - x - 6 = (x - 3)(x + 2) = 0$. The root $x = -2$ is rejected because $\log_{10}(-2)$ in the original equation does not exist. So $x = 3$. Check: $2\log_{10} 3 = \log_{10} 9 = \log_{10}(3 + 6)$. ✓
:::
:::

::: exercise Compare two powers {level=2}
Use logarithms to decide which is larger, $5^{40}$ or $7^{33}$.
::: solution
$\log_{10} 5^{40} = 40\log_{10} 5 = 27.958\ldots$ and $\log_{10} 7^{33} = 33\log_{10} 7 = 27.888\ldots$. The first is larger and $\log_{10}$ is increasing, so $5^{40} > 7^{33}$.
:::
:::

::: exercise A chain of logs {level=3 check="3"}
Evaluate $\log_2 3 \times \log_3 4 \times \log_4 5 \times \log_5 6 \times \log_6 7 \times \log_7 8$.
::: hint
Write each factor as a quotient of common logarithms.
:::
::: solution
By change of base, $\log_k (k+1) = \dfrac{\log_{10}(k+1)}{\log_{10} k}$. The product is

$$
\frac{\log_{10} 3}{\log_{10} 2} \times \frac{\log_{10} 4}{\log_{10} 3} \times \cdots \times \frac{\log_{10} 8}{\log_{10} 7} = \frac{\log_{10} 8}{\log_{10} 2} = \log_2 8 = 3,
$$

since every numerator cancels with the next denominator.
:::
:::

::: exercise Base nine and base three {level=3 check="81"}
Prove that $\log_{a^2} x = \tfrac{1}{2}\log_a x$, and use it to solve $\log_9 x + \log_3 x = 6$.
::: hint
Use change of base to base $a$.
:::
::: solution
By change of base, $\log_{a^2} x = \dfrac{\log_a x}{\log_a a^2} = \dfrac{\log_a x}{2}$.

With $a = 3$: $\log_9 x = \tfrac{1}{2}\log_3 x$, so the equation becomes $\tfrac{3}{2}\log_3 x = 6$, giving $\log_3 x = 4$ and $x = 3^4 = 81$. Check: $\log_9 81 = 2$ and $\log_3 81 = 4$, total $6$. ✓
:::
:::

::: exercise Proving the quotient law another way {level=3}
Prove the quotient law $\log_a\left(\dfrac{x}{y}\right) = \log_a x - \log_a y$ using only the product law and the fact that $\log_a 1 = 0$.
::: hint
Apply the product law to $\dfrac{x}{y} \times y = x$, and to $y \times \dfrac{1}{y} = 1$.
:::
::: solution
Since $\dfrac{x}{y}$ and $y$ are positive and $\dfrac{x}{y} \times y = x$, the product law gives

$$
\log_a\left(\frac{x}{y}\right) + \log_a y = \log_a x.
$$

Subtracting $\log_a y$ from both sides gives the quotient law. (For the special case, $y \times \tfrac{1}{y} = 1$ gives $\log_a y + \log_a \tfrac{1}{y} = \log_a 1 = 0$, so $\log_a \tfrac{1}{y} = -\log_a y$.)
:::
:::

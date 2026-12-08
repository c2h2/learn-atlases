How many times must you double $1$ to reach $32$? Counting $2, 4, 8, 16, 32$ gives five times: $2^5 = 32$. How many times must you multiply by $10$ to reach $1\,000\,000$? Six: $10^6 = 1\,000\,000$. Questions like these — "which power?" — come up whenever something grows or shrinks by a fixed factor. How long until an investment doubles? How many half-lives until a sample is safe? How much louder is one sound than another? The answer to "which power?" has a name: it is a **logarithm**.

Some of these questions have whole-number answers, but most do not. Which power of $10$ is $50$? Since $10^1 = 10$ and $10^2 = 100$, the answer lies between $1$ and $2$; in fact it is about $1.699$. In this chapter we define logarithms, learn to move between index form and log form, draw the graph of a logarithm, and meet the base-$10$ logarithm on every calculator.

## What is a logarithm? {#sec-definition}

In [[exponentials-and-logarithms/exponential-growth]] we saw that for a base $a > 0$, $a \ne 1$, the function $y = a^x$ is either increasing or decreasing, and takes every positive value exactly once. So for each positive number $b$ there is exactly one index $x$ with $a^x = b$. That index is the logarithm.

::: definition Logarithm {#def-log}
Let $a > 0$ with $a \ne 1$, and let $b > 0$. The **logarithm of $b$ to base $a$**, written $\log_a b$, is the index to which $a$ must be raised to give $b$:

$$
\log_a b = x \quad\Longleftrightarrow\quad a^x = b.
$$ {#eq-def}
:::

The two statements in [[#eq-def]] say the same thing in two languages: $a^x = b$ is **index form** and $\log_a b = x$ is **log form**. For example

$$
2^5 = 32 \;\Longleftrightarrow\; \log_2 32 = 5, \qquad 10^{-2} = 0.01 \;\Longleftrightarrow\; \log_{10} 0.01 = -2, \qquad 9^{1/2} = 3 \;\Longleftrightarrow\; \log_9 3 = \tfrac{1}{2}.
$$

Why the restrictions on $a$ and $b$? If the base were $1$, every power of it would be $1$, so $\log_1 5$ would have no value and $\log_1 1$ would have every value at once. If the base were negative, many powers would not be real numbers at all, as we saw in [[exponentials-and-logarithms/rational-indices]]. And since every power of a positive base is positive, there is no index that gives $0$ or a negative number, so $b$ must be positive. With these restrictions, $\log_a b$ always exists and is a single, well-defined real number — although usually an irrational one, which a calculator gives only approximately.

A good way to read $\log_a b$ aloud is "the power of $a$ that gives $b$". A logarithm is an index — that one sentence explains everything in this chapter and the next.

::: example Converting between the forms {#ex-convert}
(a) Write $3^4 = 81$ and $5^{-1} = 0.2$ in log form. (b) Write $\log_4 64 = 3$ and $\log_{16} 2 = \tfrac{1}{4}$ in index form.
::: solution
(a) The base stays the base, the answer of the power goes inside the log, and the index becomes the value of the log:

$$
3^4 = 81 \;\Longrightarrow\; \log_3 81 = 4, \qquad 5^{-1} = 0.2 \;\Longrightarrow\; \log_5 0.2 = -1.
$$

(b) Going the other way:

$$
\log_4 64 = 3 \;\Longrightarrow\; 4^3 = 64, \qquad \log_{16} 2 = \tfrac{1}{4} \;\Longrightarrow\; 16^{1/4} = 2.
$$
:::
:::

::: example Evaluating logarithms {#ex-evaluate}
Find (a) $\log_3 \tfrac{1}{9}$, (b) $\log_4 8$, (c) $\log_{1/2} 8$.
::: solution
In each case, call the answer $x$, write the statement in index form, and write both sides as powers of a common base.

(a) $3^x = \tfrac{1}{9} = 3^{-2}$, so $x = -2$.

(b) $4^x = 8$, that is $2^{2x} = 2^3$. So $2x = 3$ and $x = \tfrac{3}{2}$. Check: $4^{3/2} = \left(\sqrt{4}\right)^3 = 8$. ✓

(c) $\left(\tfrac{1}{2}\right)^x = 8$, that is $2^{-x} = 2^3$. So $x = -3$.
:::
:::

::: warning Logs of zero and negative numbers do not exist
$\log_a b$ is only defined for $b > 0$. A positive base raised to any real power gives a positive answer, so no power of $2$ equals $0$ or $-4$: $\log_2 0$ and $\log_2(-4)$ do not exist, and a calculator reports an error. The base is restricted too: $a > 0$ and $a \ne 1$. When you solve an equation with logarithms, always check that every log in the original equation has a positive argument at your answer.
:::

::: quiz
What is $\log_5 125$?
- [ ] $25$
- [x] $3$
- [ ] $\tfrac{1}{3}$
- [ ] $120$
::: solution
$5^3 = 125$, so $\log_5 125 = 3$. The logarithm is the index, not the quotient $125 \div 5 = 25$.
:::
:::

## Basic facts {#sec-facts}

A handful of facts follow straight from the definition. They are worth knowing by heart, because they appear in almost every calculation with logarithms.

::: theorem Basic properties of logarithms {#thm-basic}
Let $a > 0$, $a \ne 1$. Then

$$
\log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a a^x = x \ \text{ for all real } x, \qquad a^{\log_a b} = b \ \text{ for all } b > 0.
$$ {#eq-basic}
:::

::: proof
Each follows by turning the statement into index form.

$a^0 = 1$, so $\log_a 1 = 0$. And $a^1 = a$, so $\log_a a = 1$.

$\log_a a^x$ is the power of $a$ that gives $a^x$. That power is $x$, and it is the only one, because different indices give different values of $a^x$.

$\log_a b$ is, by definition, the power to which $a$ must be raised to give $b$. So raising $a$ to that power gives $b$: $a^{\log_a b} = b$.
:::

The last two facts say that "raise $a$ to the power" and "take $\log_a$" undo each other, in either order. In the language of [[functions-and-graphs/functions]], the functions $f(x) = a^x$ and $g(x) = \log_a x$ are **inverse functions**.

::: intuition Logarithms count multiplications
For whole-number answers, $\log_a b$ counts how many times you must multiply by $a$, starting from $1$, to reach $b$. Thus $\log_2 1024 = 10$ because $1024$ is ten doublings; $\log_{10} 1\,000\,000 = 6$ because a million is six factors of ten. Negative logs count divisions: $\log_{10} 0.001 = -3$, three divisions by $10$. And logs between whole numbers measure "part of a multiplication": $\log_{10} 50 \approx 1.7$ says that $50$ is one full factor of $10$ and a bit more than two thirds of another, on a multiplicative scale.
:::

## The graph of a logarithm {#sec-graph}

Because $y = \log_a x$ is the inverse of $y = a^x$, its graph is the reflection of the graph of $y = a^x$ in the line $y = x$. Every point $(p, q)$ on $y = a^x$ becomes the point $(q, p)$ on $y = \log_a x$. For base $2$:

| $x$ | $\tfrac{1}{8}$ | $\tfrac{1}{4}$ | $\tfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
|---|---|---|---|---|---|---|---|
| $\log_2 x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |

::: theorem Shape of the graph of y = log_a x {#thm-log-graph}
Let $a > 1$. The function $y = \log_a x$

1. is defined only for $x > 0$, and takes every real value;
2. passes through $(1, 0)$ and $(a, 1)$;
3. is increasing;
4. has the $y$-axis ($x = 0$) as a vertical asymptote: $\log_a x \to -\infty$ as $x \to 0$ from above;
5. grows without limit as $x \to \infty$, but very slowly.

(For $0 < a < 1$ the graph is reflected in the $x$-axis: it decreases.)
:::

::: proof
Each property is the reflection in $y = x$ of a property of $y = a^x$ from [[exponentials-and-logarithms/exponential-growth#thm-graph]]. Reflecting swaps the roles of $x$ and $y$.

(1) The values of $a^x$ are all the positive numbers, and its inputs are all real numbers; so the inputs of $\log_a$ are the positive numbers and its values are all real numbers.

(2) $(0, 1)$ and $(1, a)$ lie on $y = a^x$, so $(1, 0)$ and $(a, 1)$ lie on $y = \log_a x$.

(3) If $0 < u < v$, let $p = \log_a u$ and $q = \log_a v$. If $p \ge q$ then, since $a^x$ is increasing, $u = a^p \ge a^q = v$, which is false. So $p < q$.

(4) and (5): the horizontal asymptote $y = 0$ of $a^x$ (approached as $x \to -\infty$) becomes the vertical asymptote $x = 0$ of $\log_a x$. And $\log_a x$ exceeds any number $N$ as soon as $x > a^N$, so it grows without limit — but to gain $1$ in height, $x$ must be multiplied by $a$.
:::

::: widget plot
f: a^x; log(x, a); x
x: -4, 6
y: -4, 6
equal: true
sliders: a=2:1.2:5:0.1
labels: a^x; \log_a x; y = x
caption: The exponential $y = a^x$ and the logarithm $y = \log_a x$ are mirror images in the line $y = x$. Drag $a$: whatever the base, the exponential passes through $(0, 1)$ and the logarithm through $(1, 0)$, the exponential has the asymptote $y = 0$ and the logarithm the asymptote $x = 0$.
:::

The transformations of [[functions-and-graphs/transformations-of-graphs]] apply to log graphs just as to any other. The most important thing to track is the vertical asymptote, because it marks the edge of the domain: the expression inside a logarithm must be positive.

::: example Sketching a transformed log graph {#ex-sketch}
Sketch $y = \log_2(x - 3)$, stating its domain, its asymptote and where it crosses the $x$-axis. Then find $x$ when $y = 3$.
::: solution
The graph is $y = \log_2 x$ translated $3$ units to the right. So:

- the domain is $x - 3 > 0$, that is $x > 3$;
- the vertical asymptote moves from $x = 0$ to $x = 3$;
- the point $(1, 0)$ moves to $(4, 0)$, so the graph crosses the $x$-axis at $x = 4$ (check: $\log_2 1 = 0$);
- the point $(2, 1)$ moves to $(5, 1)$.

There is no $y$-intercept, since $x = 0$ is outside the domain. The curve rises slowly to the right of the asymptote, through $(4, 0)$ and $(5, 1)$.

When $y = 3$: $\log_2(x - 3) = 3$ gives $x - 3 = 2^3 = 8$, so $x = 11$.
:::
:::

::: quiz
Which point lies on the graph of $y = \log_3 x$?
- [ ] $(0, 1)$
- [x] $(9, 2)$
- [ ] $(2, 9)$
- [x] $\left(\tfrac{1}{3}, -1\right)$
::: solution
$\log_3 9 = 2$ because $3^2 = 9$, and $\log_3 \tfrac{1}{3} = -1$ because $3^{-1} = \tfrac{1}{3}$. The point $(2, 9)$ lies on $y = 3^x$ instead, and $(0, 1)$ cannot be on a log graph: $\log_3 0$ is not defined.
:::
:::

## Logarithms to base 10 {#sec-base-ten}

Our number system is built on $10$, so logarithms to base $10$ are especially useful. They are called **common logarithms**, and the key marked `log` on a calculator gives them. Many books write $\lg x$ or simply $\log x$ for $\log_{10} x$; in this course we write the base, to be safe.

The common logarithm measures the size of a number on the scale of powers of ten: $\log_{10} 1000 = 3$, $\log_{10} 1 = 0$, $\log_{10} 0.01 = -2$, and every number between $100$ and $1000$ has a common logarithm between $2$ and $3$. This leads to a neat way of counting digits.

::: theorem Number of digits {#thm-digits}
A whole number $N \ge 1$ has exactly $k$ digits, where

$$
k = \lfloor \log_{10} N \rfloor + 1,
$$ {#eq-digits}

and $\lfloor y \rfloor$ means the largest whole number not exceeding $y$.
:::

::: proof
A whole number has $k$ digits exactly when $10^{k-1} \le N < 10^k$: the smallest $k$-digit number is $1$ followed by $k - 1$ zeros, and the smallest $(k+1)$-digit number is $10^k$. Because $\log_{10}$ is increasing, this is the same as

$$
k - 1 \le \log_{10} N < k,
$$

which says exactly that $\lfloor \log_{10} N \rfloor = k - 1$.
:::

::: example Counting digits {#ex-digits}
How many digits does $3^{20}$ have?
::: solution
A calculator gives $\log_{10}\left(3^{20}\right) = 9.542\ldots$. So by [[#eq-digits]] the number of digits is $9 + 1 = 10$. Indeed $3^{20} = 3\,486\,784\,401$. For numbers too large for the calculator to show, such as $2^{1000}$, the laws of logarithms in [[exponentials-and-logarithms/laws-of-logarithms]] will let us find $\log_{10}$ without computing the number.
:::
:::

::: example Equations solved by the definition {#ex-equations}
Solve (a) $\log_x 81 = 4$ with $x > 0$, (b) $\log_3(2x + 1) = 2$, (c) $10^x = 50$, (d) $\log_{10} x = 2.5$.
::: solution
In each case rewrite in the other form.

(a) $x^4 = 81$ with $x > 0$, so $x = 81^{1/4} = 3$.

(b) $2x + 1 = 3^2 = 9$, so $x = 4$. Check: the argument $2x + 1 = 9$ is positive, and $\log_3 9 = 2$. ✓

(c) $x = \log_{10} 50 \approx 1.699$ (calculator). This lies between $1$ and $2$, as expected since $10 < 50 < 100$.

(d) $x = 10^{2.5} = 100\sqrt{10} \approx 316.2$.
:::
:::

Most scientific calculators also have a key for logarithms to any base, often drawn as $\log_\square \square$. With it, questions about unknown indices that took several rounds of trial and improvement in [[exponentials-and-logarithms/exponential-growth]] can be answered at once.

::: example How many half-lives? {#ex-half-lives}
A laboratory stores $1000$ g of a radioactive substance until less than $1$ g of it remains. How many complete half-lives must pass?
::: solution
After $n$ half-lives the mass is $1000 \times \left(\tfrac{1}{2}\right)^n = \dfrac{1000}{2^n}$ grams. This is less than $1$ exactly when $2^n > 1000$.

The power of $2$ that equals $1000$ is $\log_2 1000 \approx 9.97$ (calculator). Since $2^x$ is increasing, $2^n > 1000$ exactly when $n > 9.97$, so $10$ half-lives are needed. Check: $2^9 = 512$ is too small and $2^{10} = 1024$ is enough. ✓
:::
:::

::: remark Notation
Different books and machines use different names. $\log_{10} x$ is also written $\lg x$, or just $\log x$ (on calculators and in many school books); $\log_e x$, the natural logarithm of [[exponentials-and-logarithms/e-and-ln]], is written $\ln x$; and in computer science $\log x$ often means $\log_2 x$, because computers count in twos. When the base matters and there could be doubt, write it. Note also that $\log_a b$ is one symbol, like $\sqrt{b}$: it is not "$\log$ times $b$", and the base $a$ is not divided into or multiplied by anything.
:::

::: application Logarithmic scales
When quantities range over many powers of ten, scientists measure them by their logarithms.

- **Acidity.** The pH of a solution is $\text{pH} = -\log_{10}[\text{H}^+]$, where $[\text{H}^+]$ is the concentration of hydrogen ions in moles per litre. Pure water has $[\text{H}^+] = 10^{-7}$, so pH $7$; a solution with $[\text{H}^+] = 10^{-3}$ has pH $3$ and is $10\,000$ times more concentrated in hydrogen ions.
- **Sound.** The sound level in decibels is $L = 10\log_{10}\dfrac{I}{I_0}$, where $I$ is the intensity and $I_0$ the quietest sound the ear can detect. A sound a million times more intense than $I_0$ has $L = 10 \times 6 = 60$ dB, about the level of a conversation. Each extra $10$ dB is ten times the intensity.
- **Earthquakes.** Magnitude scales are logarithmic too: one step up the scale means about ten times the amplitude of ground motion.

On a logarithmic scale, equal distances mean equal *ratios*, which is why such scales fit naturally with exponential change.
:::

::: example A pH calculation {#ex-ph}
A sample of fruit juice has hydrogen-ion concentration $2.5 \times 10^{-4}$ moles per litre. Find its pH to $1$ decimal place.
::: solution
$\text{pH} = -\log_{10}\left(2.5 \times 10^{-4}\right) = -(-3.602\ldots) = 3.602\ldots$, so the pH is $3.6$. As a check, the concentration lies between $10^{-4}$ (pH $4$) and $10^{-3}$ (pH $3$), so the pH should be between $3$ and $4$. ✓
:::
:::

## Multiplying by adding {#sec-tables}

Why would anyone in the seventeenth century spend twenty years computing logarithms? Look again at a table of powers of $2$, with the logarithms (the indices) in the top row:

| $\log_2 x$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
|---|---|---|---|---|---|---|---|---|---|---|
| $x$ | $2$ | $4$ | $8$ | $16$ | $32$ | $64$ | $128$ | $256$ | $512$ | $1024$ |

To multiply $16 \times 64$, look up their logarithms, $4$ and $6$, add them to get $10$, and read off the number below $10$: the answer is $1024$. To divide $512 \div 8$, subtract $9 - 3 = 6$ and read off $64$. To find $\sqrt{256}$, halve its logarithm $8$ to get $4$ and read off $16$. Each step works because of a law of indices: $2^4 \times 2^6 = 2^{10}$.

This table is far too coarse to be useful — it only contains powers of $2$. But if a table lists the logarithm of *every* number, say to base $10$ and to seven decimal places, then any two numbers can be multiplied by one addition and two look-ups. For an astronomer multiplying eight-digit numbers by hand, that saved hours of work and removed a great source of mistakes. The rules that make this work are the laws of logarithms, which we prove in the next chapter.

::: history
John Napier, a Scottish landowner, published *Mirifici logarithmorum canonis descriptio* in 1614 after about twenty years of calculation. His aim was to make the work of astronomers and navigators easier: with a table of logarithms, a long multiplication becomes an addition, and a root becomes a division. Napier's logarithms were not to base $10$. Henry Briggs, professor of geometry in London, travelled to Edinburgh to meet him, and the two agreed that it would be better to have $\log 1 = 0$ and $\log 10 = 1$. Briggs published tables of these common logarithms, giving fourteen decimal places, in his *Arithmetica logarithmica* of 1624. Log tables and the slide rule, which adds logarithms by sliding two scales against each other, were the main calculating tools of scientists and engineers for more than three hundred years, until electronic calculators replaced them in the 1970s.
:::

## Where this leads {#sec-next}

A logarithm turns a question about powers into a question about ordinary numbers. In [[exponentials-and-logarithms/laws-of-logarithms]] we prove that logarithms turn multiplication into addition, division into subtraction and powers into multiplication — the property that made log tables so valuable — and learn to change from one base to another. The natural logarithm $\ln x$, with the special base $e$, appears in [[exponentials-and-logarithms/e-and-ln]], and in [[exponentials-and-logarithms/exponential-equations]] logarithms solve every exponential equation in this course. Later still, in calculus, the natural logarithm turns out to be the area under the curve $y = \dfrac{1}{x}$ — a surprising link between powers and areas.

::: summary
- $\log_a b = x$ means $a^x = b$: a logarithm is an **index**. Here $a > 0$, $a \ne 1$ and $b > 0$.
- Move between index form $a^x = b$ and log form $\log_a b = x$; to evaluate a log, write both sides as powers of one base.
- $\log_a 1 = 0$, $\log_a a = 1$, $\log_a a^x = x$ and $a^{\log_a b} = b$: the functions $a^x$ and $\log_a x$ are inverses.
- The graph of $y = \log_a x$ is the reflection of $y = a^x$ in $y = x$: it passes through $(1, 0)$, has the asymptote $x = 0$, and is defined only for $x > 0$.
- Logs of zero and negative numbers do not exist.
- Common logarithms ($\log_{10}$) measure size in powers of ten; $N$ has $\lfloor \log_{10} N \rfloor + 1$ digits.
:::

## Exercises

::: exercise A power of two {level=1 check="6"}
Find $\log_2 64$.
::: solution
$2^6 = 64$, so $\log_2 64 = 6$.
:::
:::

::: exercise A negative logarithm {level=1 check="-2"}
Find $\log_5 \tfrac{1}{25}$.
::: solution
$\tfrac{1}{25} = 5^{-2}$, so $\log_5 \tfrac{1}{25} = -2$.
:::
:::

::: exercise Base ten {level=1 check="-4"}
Find $\log_{10} 0.0001$.
::: solution
$0.0001 = 10^{-4}$, so $\log_{10} 0.0001 = -4$.
:::
:::

::: exercise A fractional logarithm {level=2 check="2/3"}
Find $\log_8 4$.
::: solution
Let $\log_8 4 = x$. Then $8^x = 4$, that is $2^{3x} = 2^2$, so $3x = 2$ and $x = \tfrac{2}{3}$. Check: $8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 4$. ✓
:::
:::

::: exercise Unknown base {level=2 check="5"}
Solve $\log_x 125 = 3$, where $x > 0$.
::: solution
In index form, $x^3 = 125$, so $x = 5$.
:::
:::

::: exercise Unknown inside the log {level=2 check="17/3"}
Solve $\log_2(3x - 1) = 4$.
::: solution
In index form, $3x - 1 = 2^4 = 16$, so $3x = 17$ and $x = \tfrac{17}{3}$. The argument $3x - 1 = 16$ is positive, so the solution is valid.
:::
:::

::: exercise A long number {level=2 check="26"}
A calculator gives $\log_{10}\left(7^{30}\right) = 25.35\ldots$. How many digits does $7^{30}$ have?
::: solution
By [[#thm-digits]], the number of digits is $\lfloor 25.35\ldots \rfloor + 1 = 25 + 1 = 26$.
:::
:::

::: exercise Louder {level=3 check="1000"}
Using $L = 10 \log_{10}\dfrac{I}{I_0}$, how many times more intense is a sound of $70$ dB than a sound of $40$ dB?
::: hint
Write each intensity as $I_0$ times a power of $10$.
:::
::: solution
$70 = 10\log_{10}\dfrac{I_1}{I_0}$ gives $\log_{10}\dfrac{I_1}{I_0} = 7$, so $I_1 = 10^7 I_0$. Similarly $I_2 = 10^4 I_0$ for $40$ dB. The ratio is $\dfrac{10^7 I_0}{10^4 I_0} = 10^3 = 1000$.
:::
:::

::: exercise A log inside a log {level=3 check="9"}
Solve $\log_2\left(\log_3 x\right) = 1$.
::: hint
Work from the outside in: first find $\log_3 x$.
:::
::: solution
The outer equation says $\log_3 x = 2^1 = 2$. Then $x = 3^2 = 9$. Check: $\log_3 9 = 2$ and $\log_2 2 = 1$. ✓
:::
:::

::: exercise Swapping base and argument {level=3}
Let $a$ and $b$ be positive numbers, neither equal to $1$. Prove that $\log_a b \times \log_b a = 1$.
::: hint
Let $x = \log_a b$ and $y = \log_b a$, write both in index form, and substitute one into the other.
:::
::: solution
Let $x = \log_a b$ and $y = \log_b a$, so $a^x = b$ and $b^y = a$. Substituting the first into the second,

$$
\left(a^x\right)^y = a \quad\Longrightarrow\quad a^{xy} = a^1.
$$

Since $a > 0$ and $a \ne 1$, equal powers of $a$ have equal indices, so $xy = 1$. For example, $\log_2 8 = 3$ and $\log_8 2 = \tfrac{1}{3}$, and $3 \times \tfrac{1}{3} = 1$.
:::
:::

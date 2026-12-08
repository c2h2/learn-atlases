Your friend has a coin and wants to use it to decide who goes first in every game. You suspect it lands heads too often, so you toss it $20$ times. It lands heads $15$ times. Is the coin biased?

A fair coin *could* give $15$ heads out of $20$ — any result is possible. But it would be unusual. The question is how unusual a result must be before we stop believing the coin is fair. **Hypothesis testing** gives a careful, agreed way to answer: assume the claim is true, calculate how likely a result at least as extreme as ours would be, and reject the claim if that probability is very small. It is how scientists decide whether a medicine works, how factories decide whether a machine needs adjusting, and how almost every "statistically significant" result you read about was obtained.

In this lesson you will set up null and alternative hypotheses, choose a significance level, find critical regions and $p$-values, and carry out tests on a proportion with the binomial distribution and on a mean with the normal distribution. You will also learn what a test can and cannot tell you.

## The logic of a test {#sec-logic}

::: definition Hypotheses and test statistic {#def-hypotheses}
A **hypothesis test** checks a claim about a **parameter** of a population, such as a proportion $p$ or a mean $\mu$.

- The **null hypothesis** $H_0$ is the claim being tested. It states one exact value of the parameter, such as $H_0\colon p = 0.5$. We assume it is true while we do the calculation.
- The **alternative hypothesis** $H_1$ states how we think the parameter differs from that value: $H_1\colon p > 0.5$ or $H_1\colon p < 0.5$ (a **one-tailed** test), or $H_1\colon p \ne 0.5$ (a **two-tailed** test).
- The **test statistic** is the quantity calculated from the sample to decide between them, such as the number of heads.
:::

The alternative must be chosen **before** looking at the data, from the purpose of the investigation. You suspect the coin favours heads, so $H_1\colon p > 0.5$. If you had no idea which way a possible bias went, you would use $H_1\colon p \ne 0.5$.

::: definition Significance level and p-value {#def-significance}
The **significance level** $\alpha$ of a test (often $5\%$, sometimes $10\%$ or $1\%$) is the threshold for "too unlikely to be chance". The **$p$-value** of an observed result is the probability, assuming $H_0$ is true, of a result **at least as extreme** as the one observed, in the direction(s) given by $H_1$. If the $p$-value is less than or equal to $\alpha$, the result is **significant**: we **reject $H_0$** in favour of $H_1$. Otherwise there is **insufficient evidence** to reject $H_0$.
:::

::: example Is the coin biased? {#ex-coin}
A coin lands heads $15$ times in $20$ tosses. Test, at the $5\%$ significance level, whether the coin is biased towards heads.
::: solution
Let $p$ be the probability that the coin lands heads.

$$
H_0\colon p = 0.5, \qquad H_1\colon p > 0.5.
$$

Under $H_0$, the number of heads is $X \sim \mathrm{B}(20, 0.5)$. A result "at least as extreme" as $15$ heads, in the direction of $H_1$, is $15$ or more heads:

$$
p\text{-value} = \Prob(X \ge 15) = 1 - \Prob(X \le 14) = 1 - 0.9793 = 0.0207.
$$

Since $0.0207 < 0.05$, the result is significant at the $5\%$ level. We reject $H_0$: there is evidence that the coin is biased towards heads.
:::
:::

Notice the logic. We did not calculate the probability that the coin is fair — that is not something this method can give. We calculated how surprising the data would be **if** the coin were fair, and decided that $2\%$ is surprising enough.

::: warning What the conclusion must say
Write the conclusion in two parts: a statistical statement ("reject $H_0$" or "do not reject $H_0$") and a sentence **in context** that does not claim too much ("there is evidence that the coin is biased towards heads"). Never write "this proves the coin is biased" — a fair coin gives $15$ or more heads about $2\%$ of the time. And when the result is not significant, never write "$H_0$ is true" or "accept that the coin is fair": a small experiment can easily fail to detect a real bias. Say "there is insufficient evidence that…".
:::

::: quiz
A test gives a $p$-value of $0.08$. Which conclusion is correct?
- [ ] At the $10\%$ level, do not reject $H_0$
- [x] At the $10\%$ level, reject $H_0$; at the $5\%$ level, do not reject $H_0$
- [ ] At the $5\%$ level, reject $H_0$
- [ ] $H_0$ is true with probability $0.08$
::: solution
$0.08 \le 0.10$, so the result is significant at $10\%$; $0.08 > 0.05$, so it is not significant at $5\%$. The $p$-value is the probability of the data (or more extreme) given $H_0$, not the probability that $H_0$ is true.
:::
:::

## Critical regions {#sec-critical}

Instead of a $p$-value, we can decide in advance which results would make us reject $H_0$.

::: definition Critical region {#def-critical}
The **critical region** (or rejection region) is the set of values of the test statistic for which $H_0$ is rejected. It is chosen so that, if $H_0$ is true, the probability that the test statistic falls in it is at most $\alpha$, and as close to $\alpha$ as possible. The boundary value is the **critical value**. For a discrete test statistic, the exact probability of the critical region under $H_0$ is the **actual significance level** of the test.
:::

For a two-tailed test, the significance level is split between the two tails: at $5\%$, each tail has probability at most $2.5\%$.

::: example A one-tailed critical region {#ex-critical-one}
A council says that $30\%$ of residents use the town's library. A librarian believes the figure is lower. She will ask a random sample of $20$ residents. Find the critical region for a test at the $5\%$ level, and the actual significance level.
::: solution
$H_0\colon p = 0.3$, $H_1\colon p < 0.3$, and under $H_0$ the number of users in the sample is $X \sim \mathrm{B}(20, 0.3)$. Small values of $X$ count against $H_0$, so we need the largest $c$ with $\Prob(X \le c) \le 0.05$:

| $c$ | $1$ | $2$ | $3$ |
|---|---|---|---|
| $\Prob(X \le c)$ | $0.0076$ | $0.0355$ | $0.1071$ |

$\Prob(X \le 2) = 0.0355 \le 0.05$ but $\Prob(X \le 3) = 0.1071 > 0.05$. The critical region is $X \le 2$, and the actual significance level is $0.0355$, that is $3.55\%$.
:::
:::

::: widget distribution
dist: binomial
params: n=20, p=0.3
a: 0
b: 2
caption: The distribution of $X \sim \mathrm{B}(20, 0.3)$ under $H_0$, with the critical region $X \le 2$ shaded: its total probability, $0.0355$, is the actual significance level. Change $b$ to $3$ and the shaded probability jumps to $0.107$ — too big for a $5\%$ test. Because $X$ is discrete, the probability of the critical region cannot be made exactly $0.05$.
:::

::: example A two-tailed critical region {#ex-critical-two}
A spinner is supposed to land on red with probability $0.25$. It is spun $20$ times to test, at the $5\%$ level, whether this is wrong in either direction. Find the critical region and the actual significance level.
::: solution
$H_0\colon p = 0.25$, $H_1\colon p \ne 0.25$, and under $H_0$, $X \sim \mathrm{B}(20, 0.25)$. Each tail may have probability at most $0.025$.

Lower tail: $\Prob(X \le 1) = 0.0243 \le 0.025$, but $\Prob(X \le 2) = 0.0913$. So the lower part is $X \le 1$.

Upper tail: $\Prob(X \ge 10) = 1 - \Prob(X \le 9) = 0.0139 \le 0.025$, but $\Prob(X \ge 9) = 0.0409$. So the upper part is $X \ge 10$.

The critical region is $X \le 1$ or $X \ge 10$, with actual significance level $0.0243 + 0.0139 = 0.0382$.
:::
:::

## Two kinds of error {#sec-errors}

A test can go wrong in two ways.

::: definition Type I and Type II errors {#def-errors}
A **Type I error** is rejecting $H_0$ when it is in fact true. A **Type II error** is failing to reject $H_0$ when it is in fact false.
:::

::: theorem The size of a Type I error {#thm-type-one}
The probability of a Type I error equals the actual significance level of the test: the probability, under $H_0$, of the critical region.
:::

::: proof
A Type I error happens exactly when $H_0$ is true and the test statistic falls in the critical region (because that is when we reject). So the probability of a Type I error, given that $H_0$ is true, is the probability under $H_0$ of the critical region, which is the actual significance level by [[#def-critical]].
:::

So the significance level is the risk we accept of a false alarm. Making $\alpha$ smaller makes false alarms rarer — but it also makes the critical region smaller, so a real effect is more likely to be missed: Type II errors become more common. The only way to reduce both at once is to collect more data.

::: example The chance of missing a real effect {#ex-type-two}
In [[#ex-critical-one]] the critical region is $X \le 2$. Suppose that in fact only $10\%$ of residents use the library. Find the probability of a Type II error.
::: solution
A Type II error happens when $H_0$ is false (here $p = 0.1$) but $X$ does not fall in the critical region, i.e. $X \ge 3$. With $X \sim \mathrm{B}(20, 0.1)$:

$$
\Prob(X \ge 3) = 1 - \Prob(X \le 2) = 1 - 0.6769 = 0.3231.
$$

Even though the true usage is only a third of what the council claims, a sample of $20$ fails to detect it almost a third of the time. A larger sample would make this much less likely.
:::
:::

::: application False alarms and missed cases
In medical screening the null hypothesis is "this person is healthy". A Type I error is a false positive — a healthy person sent for further tests, with worry and cost. A Type II error is a false negative — an illness missed. Which error is worse depends on the situation, and the significance level (or the cut-off of the test) is chosen with that in mind. The same balance appears in a court of law: convicting an innocent person is treated as a Type I error, and the demand for proof "beyond reasonable doubt" is a very small $\alpha$.
:::

## Testing a mean {#sec-mean}

Many claims are about a population mean: the mean volume of juice in bottles, the mean time to recover from a cold. To test them we need to know how the mean of a sample behaves. In [[statistical-inference/sampling]] you saw that sample means are centred on the population mean and are less spread out for larger samples; for normal populations there is an exact result.

::: theorem The distribution of the sample mean {#thm-sample-mean}
If $X_1, X_2, \ldots, X_n$ is a random sample from $\Normal(\mu, \sigma^2)$, then the sample mean $\bar{X} = \frac{X_1 + \cdots + X_n}{n}$ satisfies

$$
\bar{X} \sim \Normal\!\left(\mu, \frac{\sigma^2}{n}\right).
$$ {#eq-sample-mean}
:::

::: proof
A full proof needs results about sums of independent random variables that come in further study: that the mean of a sum is the sum of the means, that the variance of a sum of **independent** variables is the sum of the variances, and that a sum of independent normal variables is normal. Granting these, $X_1 + \cdots + X_n$ has mean $n\mu$ and variance $n\sigma^2$ and is normal. Dividing by $n$ divides the mean by $n$ and the variance by $n^2$, so $\bar{X}$ is normal with mean $\mu$ and variance $\frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}$.
:::

The standard deviation of $\bar{X}$, namely $\frac{\sigma}{\sqrt{n}}$, is called the **standard error** of the mean. To test $H_0\colon \mu = \mu_0$, standardise the observed sample mean $\bar{x}$:

$$
z = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}},
$$ {#eq-z-test}

and compare $z$ with the standard normal distribution: either find the $p$-value from $\Phi$, or compare $z$ with a critical value such as $1.6449$ (one-tailed, $5\%$) or $1.96$ (two-tailed, $5\%$).

::: widget clt
dist: exponential
n: 25
samples: 2000
caption: Sample means of $n$ values from a very skewed population. Even though the population is far from normal, the means of samples of $25$ already pile up in a bell around the population mean, with spread about $\frac{\sigma}{\sqrt{n}}$. This is the central limit theorem, and it is why the normal test for a mean is used for large samples from almost any population. Try $n = 1$, $n = 5$ and $n = 50$.
:::

::: example Bottles of juice {#ex-juice}
A machine fills bottles with juice. The volumes are normally distributed with standard deviation $4$ ml, and the mean is supposed to be $500$ ml. A trading standards officer suspects underfilling. A random sample of $25$ bottles has mean volume $498.2$ ml. Test at the $5\%$ level whether the mean is less than $500$ ml.
::: solution
$H_0\colon \mu = 500$, $H_1\colon \mu < 500$. Under $H_0$, by [[#thm-sample-mean]], $\bar{X} \sim \Normal\big(500, \frac{4^2}{25}\big)$, with standard error $\frac{4}{5} = 0.8$.

$$
z = \frac{498.2 - 500}{0.8} = -2.25, \qquad p\text{-value} = \Prob(Z \le -2.25) = 0.0122.
$$

$0.0122 < 0.05$, so we reject $H_0$. There is evidence at the $5\%$ level that the machine is underfilling the bottles on average.

(Using a critical value instead: for a lower-tail test at $5\%$ the critical value is $-1.6449$, and $-2.25 < -1.6449$, so the same conclusion.)
:::
:::

::: example A critical region for the sample mean {#ex-mean-region}
The scores on a test are normally distributed with standard deviation $6$. Over many years the mean has been $50$. A teacher tries a new teaching method with $16$ students and will test at the $1\%$ level whether the mean has increased. Find the critical region for the sample mean.
::: solution
$H_0\colon \mu = 50$, $H_1\colon \mu > 50$. Under $H_0$, $\bar{X} \sim \Normal\big(50, \frac{36}{16}\big)$, with standard error $\frac{6}{4} = 1.5$. The upper $1\%$ point of $Z$ is $\Phi^{-1}(0.99) \approx 2.3263$. We reject $H_0$ when

$$
\frac{\bar{x} - 50}{1.5} > 2.3263 \quad\Longleftrightarrow\quad \bar{x} > 50 + 2.3263 \times 1.5 \approx 53.49.
$$

The critical region is $\bar{X} > 53.49$: the class must average about $3.5$ marks above $50$ before the result counts as significant at $1\%$.
:::
:::

::: widget hypothesis
test: z
tail: right
alpha: 0.05
effect: 0.5
n: 16
caption: The left curve is the distribution of the $z$ statistic if $H_0$ is true; the shaded tail beyond the critical value has area $\alpha$, the probability of a Type I error. The right curve shows the distribution if the true mean is $0.5$ standard deviations higher. The part of it left of the critical value is $\beta$, the probability of a Type II error. Increase $n$: the curves separate and $\beta$ shrinks. Lower $\alpha$ to $0.01$: false alarms fall, but $\beta$ grows.
:::

::: quiz
A two-tailed $z$-test at the $5\%$ level gives $z = -2.1$. What is the conclusion?
- [x] Reject $H_0$, because $\lvert z \rvert > 1.96$
- [ ] Do not reject $H_0$, because $z$ is negative
- [ ] Do not reject $H_0$, because $\lvert z \rvert < 2.3263$
- [ ] Reject $H_0$ only if the test was one-tailed
::: solution
For a two-tailed test at $5\%$, the critical values are $\pm 1.96$, with $2.5\%$ in each tail. $-2.1$ is below $-1.96$, so it lies in the critical region.
:::
:::

::: warning Significant is not the same as important
A "statistically significant" result means only that the data are unlikely under $H_0$. With a huge sample, a tiny and unimportant difference — bottles $0.1$ ml short — can be significant; with a small sample, a large and important difference can fail to be. Always ask how big the effect is, not only whether it is significant. And beware of testing many hypotheses and reporting only the significant ones: at the $5\%$ level, about $1$ test in $20$ of a true null hypothesis is significant by chance alone.
:::

::: history From christenings to tea tasting
In $1710$ John Arbuthnot noted that in London more boys than girls had been christened in each of $82$ years in a row. If each year were equally likely to favour boys or girls, this would have probability $\left(\frac{1}{2}\right)^{82}$, far too small to be chance — an early significance test. Two centuries later, Ronald Fisher's *Statistical Methods for Research Workers* ($1925$) made $p$-values and the $5\%$ level part of everyday science, and his book *The Design of Experiments* ($1935$) opens with a lady who claims she can tell whether milk or tea was poured into the cup first. In $1933$ Jerzy Neyman and Egon Pearson added alternative hypotheses, critical regions and the two types of error.
:::

## Where this leads {#sec-leads}

The same pattern — hypotheses, a test statistic, its distribution under $H_0$, a critical region — is used in [[statistical-inference/correlation-and-regression]] to test whether a correlation is real. In further study you will meet tests that do not need $\sigma$ to be known (the $t$-test), tests for whether data fit a model (the chi-squared test), and confidence intervals, which give a range of plausible values for a parameter instead of a yes-or-no decision.

::: summary
- $H_0$ states one value of a parameter; $H_1$ says how it differs: one-tailed ($>$ or $<$) or two-tailed ($\ne$). Choose $H_1$ before seeing the data.
- The **$p$-value** is the probability under $H_0$ of a result at least as extreme as the one observed; reject $H_0$ if it is at most the significance level $\alpha$.
- The **critical region** is the set of results that lead to rejection; for a discrete statistic its probability under $H_0$ is the **actual significance level**. Two-tailed tests split $\alpha$ between the tails.
- A **Type I error** (rejecting a true $H_0$) has probability equal to the actual significance level; a **Type II error** is missing a false $H_0$.
- For a sample from $\Normal(\mu, \sigma^2)$, $\bar{X} \sim \Normal\big(\mu, \frac{\sigma^2}{n}\big)$; test a mean with $z = \frac{\bar{x} - \mu_0}{\sigma/\sqrt{n}}$.
- Conclude in context and without overclaiming: "evidence that…" or "insufficient evidence that…", never "proves" or "accept $H_0$".
:::

## Exercises {#sec-exercises}

::: exercise {#exr-hypotheses level=1}
Write down suitable hypotheses for each test, defining the parameter.

(a) A dice manufacturer wants to check whether its dice show a six with probability $\frac{1}{6}$, in either direction.

(b) A bus company claims its buses are on time $90\%$ of the time; a passenger group thinks it is less.
::: solution
(a) Let $p$ be the probability of a six. $H_0\colon p = \frac{1}{6}$, $H_1\colon p \ne \frac{1}{6}$ (two-tailed).

(b) Let $p$ be the proportion of buses on time. $H_0\colon p = 0.9$, $H_1\colon p < 0.9$ (one-tailed).
:::
:::

::: exercise {#exr-actual level=1 check="0.0355"}
A test of $H_0\colon p = 0.3$ against $H_1\colon p < 0.3$ uses a sample of $20$ and the critical region $X \le 2$. What is the probability of a Type I error, to $4$ decimal places?
::: solution
By [[#thm-type-one]], it is the probability of the critical region under $H_0$: $\Prob(X \le 2)$ for $X \sim \mathrm{B}(20, 0.3)$, which is $0.0355$.
:::
:::

::: exercise {#exr-z level=1 check="1"}
A population has standard deviation $8$. A sample of $16$ has mean $52$. Calculate the test statistic $z$ for $H_0\colon \mu = 50$.
::: solution
The standard error is $\frac{8}{\sqrt{16}} = 2$, so $z = \frac{52 - 50}{2} = 1$.
:::
:::

::: exercise {#exr-survey level=2 check="0.0294"}
A newspaper claims that $40\%$ of adults read a printed newspaper every week. In a random sample of $25$ adults, $5$ do so. Find the $p$-value, to $4$ decimal places, for a test of whether the proportion is lower than claimed, and state your conclusion at the $5\%$ level.
::: solution
$H_0\colon p = 0.4$, $H_1\colon p < 0.4$, with $X \sim \mathrm{B}(25, 0.4)$ under $H_0$.

$p$-value $= \Prob(X \le 5) = 0.0294$. Since $0.0294 < 0.05$, reject $H_0$: there is evidence at the $5\%$ level that fewer than $40\%$ of adults read a printed newspaper every week.
:::
:::

::: exercise {#exr-upper-region level=2 check="7"}
$X \sim \mathrm{B}(15, 0.2)$ under $H_0\colon p = 0.2$. For a test against $H_1\colon p > 0.2$ at the $5\%$ level, the critical region is $X \ge c$. Find $c$, and give the actual significance level.
::: solution
We need the smallest $c$ with $\Prob(X \ge c) \le 0.05$. From the cumulative probabilities: $\Prob(X \ge 6) = 1 - \Prob(X \le 5) = 0.0611 > 0.05$ and $\Prob(X \ge 7) = 1 - \Prob(X \le 6) = 0.0181 \le 0.05$. So $c = 7$, and the actual significance level is $0.0181$.
:::
:::

::: exercise {#exr-two-tailed-z level=2 check="2.4"}
Bolts are made with lengths normally distributed with standard deviation $0.5$ mm and target mean $10$ mm. A sample of $36$ bolts has mean length $10.2$ mm. Calculate $z$ and test at the $5\%$ level whether the mean length differs from $10$ mm.
::: solution
$H_0\colon \mu = 10$, $H_1\colon \mu \ne 10$. Standard error $\frac{0.5}{6} = \frac{1}{12}$, so

$$
z = \frac{10.2 - 10}{1/12} = 0.2 \times 12 = 2.4.
$$

Two-tailed at $5\%$: critical values $\pm 1.96$. Since $2.4 > 1.96$, reject $H_0$: there is evidence that the mean length is not $10$ mm.
:::
:::

::: exercise {#exr-two-tailed-binomial level=3 check="0.0428"}
A coin is tossed $30$ times to test $H_0\colon p = 0.5$ against $H_1\colon p \ne 0.5$ at the $5\%$ level. Find the critical region and the actual significance level, to $4$ decimal places.
::: hint
Each tail may have probability at most $0.025$. By symmetry, the two tails are mirror images.
:::
::: solution
Under $H_0$, $X \sim \mathrm{B}(30, 0.5)$. Lower tail: $\Prob(X \le 9) = 0.0214 \le 0.025$ but $\Prob(X \le 10) = 0.0494$, so the lower part is $X \le 9$. By symmetry ($X$ and $30 - X$ have the same distribution), the upper part is $X \ge 21$, also with probability $0.0214$. Critical region: $X \le 9$ or $X \ge 21$. Actual significance level $= 2 \times 0.02139 = 0.0428$.
:::
:::

::: exercise {#exr-type-two level=3 check="0.3231"}
For the library test of [[#ex-critical-one]] (critical region $X \le 2$, $n = 20$), the true proportion of library users is $0.1$. Find the probability of a Type II error to $4$ decimal places, and explain what it means.
::: hint
A Type II error means $H_0$ is not rejected although it is false.
:::
::: solution
$H_0$ is not rejected when $X \ge 3$. With the true $p = 0.1$, $X \sim \mathrm{B}(20, 0.1)$, and

$$
\Prob(X \ge 3) = 1 - \Prob(X \le 2) = 1 - 0.6769 = 0.3231.
$$

So about $32\%$ of such surveys would fail to detect that usage is lower than claimed, as in [[#ex-type-two]].
:::
:::

::: exercise {#exr-sample-size level=3 check="31"}
A population has standard deviation $10$. A researcher will test $H_0\colon \mu = 100$ against $H_1\colon \mu > 100$ at the $5\%$ level, and wants a sample mean of $103$ to be significant. What is the smallest sample size $n$ that achieves this?
::: hint
Write the condition $z > 1.6449$ as an inequality in $\sqrt{n}$.
:::
::: solution
We need $\dfrac{103 - 100}{10/\sqrt{n}} > 1.6449$, that is $0.3\sqrt{n} > 1.6449$, so $\sqrt{n} > 5.483$ and $n > 30.06$. The smallest whole number is $n = 31$. A larger sample shrinks the standard error, so smaller differences become detectable.
:::
:::

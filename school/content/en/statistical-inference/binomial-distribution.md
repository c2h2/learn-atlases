A student who has not revised guesses every answer in a $20$-question multiple-choice test, with $4$ options per question. On average they will get $5$ right. But how likely is it that they get $8$ or more right — enough, perhaps, to pass? A seed company says that $85\%$ of its seeds germinate. If you plant $12$, how likely is it that at least $10$ come up? A factory finds $3$ faulty items in a batch of $50$ when the faulty rate is supposed to be $1\%$. Should it be worried?

All three questions have the same structure: a fixed number of independent trials, each of which either "succeeds" or "fails" with the same probability, and we count the successes. The number of successes follows the **binomial distribution**, the most important distribution for counting. In this lesson you will meet random variables and their expected values, derive the binomial formula, use it to find single and cumulative probabilities, and prove that the mean number of successes is $np$.

## Random variables {#sec-random-variables}

::: definition Discrete random variable {#def-random-variable}
A **random variable** is a quantity whose value is decided by the outcome of a random experiment. It is **discrete** if its possible values can be listed, such as $0, 1, 2, \ldots$. Random variables are written with capital letters ($X$, $Y$) and their particular values with small letters ($x$, $r$). The **probability distribution** of $X$ gives $\Prob(X = x)$ for every possible value $x$; these probabilities are all between $0$ and $1$ and add up to $1$.
:::

::: definition Expectation {#def-expectation}
The **expected value**, or **mean**, of a discrete random variable $X$ is

$$
\E(X) = \sum x \, \Prob(X = x),
$$ {#eq-expectation}

the sum over all possible values $x$. It is often written $\mu$.
:::

The expected value is the long-run average. If an experiment is repeated $N$ times, the value $x$ turns up about $N \Prob(X = x)$ times (see [[probability-and-statistics/experimental-probability]]), so the total of all the results is about $\sum x \, N \Prob(X = x)$, and dividing by $N$ gives [[#eq-expectation]]. The expected value need not be a possible value: the expected score on a fair die is $3.5$.

::: example Three coins {#ex-three-coins}
Three fair coins are tossed. Let $X$ be the number of heads. Find the probability distribution of $X$ and its expected value.
::: solution
There are $2^3 = 8$ equally likely outcomes: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT. Counting heads:

| $x$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $\Prob(X = x)$ | $\frac{1}{8}$ | $\frac{3}{8}$ | $\frac{3}{8}$ | $\frac{1}{8}$ |

The probabilities add up to $1$. The expected value is

$$
\E(X) = 0 \times \frac{1}{8} + 1 \times \frac{3}{8} + 2 \times \frac{3}{8} + 3 \times \frac{1}{8} = \frac{12}{8} = 1.5.
$$

As you would expect: half of three coins come up heads on average.
:::
:::

::: example Is the game worth playing? {#ex-game}
At a school fair it costs $50$p to play a game. You roll a fair die: a six wins £$2$, a five wins £$1$, and anything else wins nothing. Let $G$ be your gain in pounds (prize minus the $50$p fee). Find $\E(G)$ and decide whether the game is fair.
::: solution
The possible gains are $2 - 0.5 = 1.5$, $1 - 0.5 = 0.5$ and $0 - 0.5 = -0.5$, with probabilities $\frac{1}{6}$, $\frac{1}{6}$ and $\frac{4}{6}$:

$$
\E(G) = 1.5 \times \frac{1}{6} + 0.5 \times \frac{1}{6} + (-0.5) \times \frac{4}{6} = \frac{1.5 + 0.5 - 2}{6} = 0.
$$

The expected gain is $0$: in the long run players neither win nor lose, so the game is **fair**. To raise money, the fair would need to charge more than $50$p — at $60$p, for example, players lose $10$p per game on average, and $300$ games would raise about £$30$.
:::
:::

::: warning The expected value is not "what will happen"
An expected gain of $0$ does not mean that you get your money back each time: every single game ends with a gain of £$1.50$, $50$p or a loss of $50$p. The expected value describes the **average over many repetitions**. For one play, the distribution — the full list of probabilities — tells you much more.
:::

## The binomial model {#sec-model}

::: definition Binomial distribution {#def-binomial}
Suppose that

1. there is a fixed number $n$ of trials;
2. each trial has two outcomes, "success" and "failure";
3. the probability of success, $p$, is the same in every trial;
4. the trials are independent.

Then the number of successes $X$ has the **binomial distribution** with parameters $n$ and $p$, written $X \sim \mathrm{B}(n, p)$.
:::

The coins above fit: $n = 3$ trials, success = heads, $p = \frac{1}{2}$, independent tosses. So $X \sim \mathrm{B}(3, \frac{1}{2})$. "Success" is just a name for the outcome being counted — it may be a faulty item or a patient with a side effect.

::: example Is the binomial model suitable? {#ex-suitable}
Decide whether a binomial model is suitable for $X$, and if so give $n$ and $p$.

(a) $X$ is the number of sixes when a fair die is rolled $10$ times.

(b) $X$ is the number of red cards when $5$ cards are dealt from a normal pack of $52$.

(c) $X$ is the number of rainy days in a week in April.
::: solution
(a) Yes: $10$ independent trials, success = six, $p = \frac{1}{6}$ every time. $X \sim \mathrm{B}(10, \frac{1}{6})$.

(b) Not exactly: the cards are dealt **without replacement**, so the probability of red changes from card to card (it is $\frac{26}{52}$ for the first, but $\frac{25}{51}$ for the second if the first was red). The trials are not independent. (If the pack were huge compared with the number dealt, the binomial would be a good approximation.)

(c) Probably not: weather on consecutive days is not independent — a rainy day is often followed by another — and the probability may change through the month.
:::
:::

## The binomial formula {#sec-formula}

Roll a die $4$ times and count sixes. One way to get exactly $2$ sixes is six, six, not, not, with probability $\frac{1}{6} \times \frac{1}{6} \times \frac{5}{6} \times \frac{5}{6}$ by independence. Another is six, not, six, not: the same factors in a different order, so the same probability. Every arrangement of $2$ sixes and $2$ non-sixes has probability $\left(\frac{1}{6}\right)^2 \left(\frac{5}{6}\right)^2$, and there are $\binom{4}{2} = 6$ arrangements. So $\Prob(X = 2) = 6 \times \left(\frac{1}{6}\right)^2 \left(\frac{5}{6}\right)^2 = \frac{150}{1296} \approx 0.116$.

::: theorem The binomial probability formula {#thm-binomial}
If $X \sim \mathrm{B}(n, p)$, then for $r = 0, 1, 2, \ldots, n$,

$$
\Prob(X = r) = \binom{n}{r} p^r (1 - p)^{n - r},
$$ {#eq-binomial}

where $\binom{n}{r} = {}^nC_r = \dfrac{n!}{r!\,(n - r)!}$ is the number of ways of choosing $r$ objects from $n$.
:::

::: proof
An outcome of the $n$ trials is a sequence of successes (S) and failures (F), such as SFFS…F. Consider any particular sequence with exactly $r$ successes and $n - r$ failures. Because the trials are independent, its probability is the product of the probabilities of its trials: $r$ factors $p$ and $n - r$ factors $1 - p$, which is $p^r (1 - p)^{n - r}$ whatever the order.

The sequences with exactly $r$ successes are determined by choosing which $r$ of the $n$ positions hold an S, and there are $\binom{n}{r}$ ways to do that. These sequences are mutually exclusive, so we add their probabilities: $\binom{n}{r}$ equal terms $p^r (1 - p)^{n - r}$, which gives [[#eq-binomial]].
:::

::: theorem The probabilities add up to 1 {#thm-sum-one}
For $X \sim \mathrm{B}(n, p)$, $\displaystyle\sum_{r=0}^{n} \Prob(X = r) = 1$.
:::

::: proof
By the binomial expansion ([[sequences-and-proof/binomial-expansion]]) with $a = p$ and $b = 1 - p$,

$$
\sum_{r=0}^{n} \binom{n}{r} p^r (1 - p)^{n - r} = \big(p + (1 - p)\big)^n = 1^n = 1.
$$

The terms of the expansion of $(p + q)^n$, where $q = 1 - p$, are exactly the binomial probabilities — which is where the distribution gets its name.
:::

::: example Sixes in ten rolls {#ex-sixes}
A fair die is rolled $10$ times. Find the probability of (a) exactly $2$ sixes, (b) at most $2$ sixes.
::: solution
$X \sim \mathrm{B}(10, \frac{1}{6})$.

(a)

$$
\Prob(X = 2) = \binom{10}{2} \left(\frac{1}{6}\right)^2 \left(\frac{5}{6}\right)^8 = 45 \times \frac{1}{36} \times \frac{390\,625}{1\,679\,616} \approx 0.2907.
$$

(b) "At most $2$" means $0$, $1$ or $2$:

$$
\begin{aligned}
\Prob(X = 0) &= \left(\tfrac{5}{6}\right)^{10} \approx 0.1615, \\
\Prob(X = 1) &= 10 \times \tfrac{1}{6} \times \left(\tfrac{5}{6}\right)^9 \approx 0.3230, \\
\Prob(X \le 2) &\approx 0.1615 + 0.3230 + 0.2907 = 0.7752.
\end{aligned}
$$
:::
:::

::: widget distribution
dist: binomial
params: n=10, p=0.1667
a: 0
b: 2
caption: The distribution $\mathrm{B}(10, \frac{1}{6})$ of the number of sixes in $10$ rolls, with $\Prob(0 \le X \le 2) \approx 0.775$ shaded. Move the $p$ slider up to $0.5$: the bars become symmetrical about $5$. Move $p$ close to $0$ or $1$ and the distribution piles up at one end. Increase $n$ and watch the shape smooth out into a bell.
:::

## Cumulative probabilities {#sec-cumulative}

Questions often ask for "at most", "at least", "fewer than" or "more than" a number of successes. Calculators (and printed tables) give **cumulative** probabilities $\Prob(X \le r)$ directly, and every such question can be turned into one or two of them.

| words | inequality | in terms of $\Prob(X \le \cdot)$ |
|---|---|---|
| at most $r$ | $X \le r$ | $\Prob(X \le r)$ |
| fewer than $r$ | $X \le r - 1$ | $\Prob(X \le r - 1)$ |
| at least $r$ | $X \ge r$ | $1 - \Prob(X \le r - 1)$ |
| more than $r$ | $X \ge r + 1$ | $1 - \Prob(X \le r)$ |
| between $a$ and $b$ inclusive | $a \le X \le b$ | $\Prob(X \le b) - \Prob(X \le a - 1)$ |

::: warning Watch the end points
For a discrete variable, $\Prob(X \ge 8)$ and $\Prob(X > 8)$ are different: the first includes $8$. The complement of "$X \ge 8$" is "$X \le 7$", not "$X \le 8$". Write the inequality out with whole numbers before reaching for the calculator.
:::

::: example Guessing a multiple-choice test {#ex-guessing}
A test has $20$ questions, each with $4$ options. A student guesses every answer at random. Find the probability that the student gets at least $8$ answers right.
::: solution
The number of correct answers is $X \sim \mathrm{B}(20, 0.25)$: $20$ independent guesses, each right with probability $\frac{1}{4}$.

$$
\Prob(X \ge 8) = 1 - \Prob(X \le 7) = 1 - 0.8982 = 0.1018 \quad (4 \text{ d.p.}),
$$

using a calculator's binomial cumulative function for $\Prob(X \le 7)$. About $1$ guesser in $10$ would score $8$ or more.
:::
:::

::: example Germinating seeds {#ex-seeds}
$85\%$ of seeds of a certain kind germinate. Twelve seeds are planted. Assuming the seeds germinate independently, find the probability that at least $10$ germinate.
::: solution
$X \sim \mathrm{B}(12, 0.85)$. Either add the three terms

$$
\begin{aligned}
\Prob(X = 10) &= \tbinom{12}{10} (0.85)^{10} (0.15)^2 \approx 0.2924, \\
\Prob(X = 11) &= \tbinom{12}{11} (0.85)^{11} (0.15) \approx 0.3012, \\
\Prob(X = 12) &= (0.85)^{12} \approx 0.1422,
\end{aligned}
$$

giving $0.7358$ to $4$ d.p., or use $1 - \Prob(X \le 9)$ on a calculator. There is about a $74\%$ chance of at least $10$ seedlings.
:::
:::

::: quiz
$X \sim \mathrm{B}(15, 0.4)$. Which expression equals $\Prob(X > 6)$?
- [ ] $1 - \Prob(X \le 5)$
- [x] $1 - \Prob(X \le 6)$
- [ ] $\Prob(X \le 6)$
- [ ] $1 - \Prob(X \ge 6)$
::: solution
"$X > 6$" means $X \ge 7$. Its complement is $X \le 6$, so $\Prob(X > 6) = 1 - \Prob(X \le 6)$.
:::
:::

## The shape of the distribution {#sec-shape}

Look again at the bars of $\mathrm{B}(10, \frac{1}{6})$ in the figure: they rise from $r = 0$ to a peak at $r = 1$ and then fall steadily. For $\mathrm{B}(12, 0.85)$ the peak is at $r = 11$. Every binomial distribution rises to a peak — its most likely value, the **mode** — and then falls. Comparing neighbouring bars shows where the peak is.

::: theorem Ratio of neighbouring probabilities {#thm-ratio}
If $X \sim \mathrm{B}(n, p)$ with $0 < p < 1$, then for $r = 0, 1, \ldots, n - 1$,

$$
\frac{\Prob(X = r + 1)}{\Prob(X = r)} = \frac{n - r}{r + 1} \times \frac{p}{1 - p}.
$$ {#eq-ratio}

Consequently the probabilities increase while $r + 1 < (n + 1)p$ and decrease after that, so the mode is the whole number part of $(n + 1)p$. When $(n + 1)p$ is a whole number $k$, the two values $k - 1$ and $k$ are equally likely and both are modes.
:::

::: proof
Divide the two binomial probabilities. The powers of $p$ and $1 - p$ leave one factor $\frac{p}{1 - p}$, and

$$
\frac{\binom{n}{r + 1}}{\binom{n}{r}} = \frac{n!}{(r + 1)!\,(n - r - 1)!} \times \frac{r!\,(n - r)!}{n!} = \frac{n - r}{r + 1},
$$

which gives [[#eq-ratio]]. The ratio is greater than $1$ exactly when $(n - r)p > (r + 1)(1 - p)$. Expanding, $np - rp > r + 1 - rp - p$, that is $(n + 1)p > r + 1$. So $\Prob(X = r + 1) > \Prob(X = r)$ while $r + 1 < (n + 1)p$, the two are equal when $r + 1 = (n + 1)p$, and the probabilities fall once $r + 1 > (n + 1)p$. The largest probability is therefore at the largest whole number not exceeding $(n + 1)p$.
:::

::: example Most likely values {#ex-mode}
Find the most likely number of successes for (a) $\mathrm{B}(10, \frac{1}{6})$, (b) $\mathrm{B}(12, 0.85)$, (c) $\mathrm{B}(5, \frac{1}{2})$.
::: solution
(a) $(n + 1)p = \frac{11}{6} \approx 1.83$, so the mode is $1$. Indeed $\Prob(X = 1) \approx 0.323$ is larger than $\Prob(X = 0) \approx 0.162$ and $\Prob(X = 2) \approx 0.291$.

(b) $(n + 1)p = 13 \times 0.85 = 11.05$, so the mode is $11$, matching $\Prob(X = 11) \approx 0.301$, the largest of the three probabilities in [[#ex-seeds]].

(c) $(n + 1)p = 3$ is a whole number, so $2$ and $3$ are both modes: $\Prob(X = 2) = \Prob(X = 3) = \frac{10}{32}$.
:::
:::

::: quiz
For $X \sim \mathrm{B}(20, 0.3)$, what is the most likely value of $X$?
- [ ] $5$
- [x] $6$
- [ ] $7$
- [ ] $6.3$
::: solution
$(n + 1)p = 21 \times 0.3 = 6.3$, so the mode is $6$. The mode must be a possible value of $X$, a whole number, so $6.3$ cannot be the answer. (Here the mean $np = 6$ happens to equal the mode.)
:::
:::

The ratio also explains the shape. When $p = \frac{1}{2}$ the distribution is symmetrical, because $\binom{n}{r} = \binom{n}{n - r}$. When $p < \frac{1}{2}$ the peak is to the left of centre and the bars trail off further to the right: **positive skew**. When $p > \frac{1}{2}$ the skew is negative. As $n$ grows the skew fades and the bars approach a symmetrical bell — the reason the normal distribution can approximate the binomial.

## Mean and variance {#sec-mean}

If you toss a coin $100$ times you expect $50$ heads; if a seed germinates with probability $0.85$, you expect $0.85 \times 12 = 10.2$ of $12$ seeds to germinate. The rule behind these guesses is exact.

::: theorem Mean of the binomial distribution {#thm-mean}
If $X \sim \mathrm{B}(n, p)$, then $\E(X) = np$.
:::

::: proof
For $1 \le r \le n$ we have

$$
r \binom{n}{r} = r \cdot \frac{n!}{r!\,(n - r)!} = \frac{n!}{(r - 1)!\,(n - r)!} = n \binom{n - 1}{r - 1}.
$$

The term with $r = 0$ contributes nothing to $\E(X)$, so

$$
\E(X) = \sum_{r=1}^{n} r \binom{n}{r} p^r (1 - p)^{n - r} = np \sum_{r=1}^{n} \binom{n - 1}{r - 1} p^{r - 1} (1 - p)^{n - r}.
$$

Put $s = r - 1$, which runs from $0$ to $n - 1$; then $n - r = (n - 1) - s$ and the sum becomes $\sum_{s=0}^{n-1} \binom{n-1}{s} p^s (1 - p)^{(n - 1) - s}$. That is the sum of all the probabilities of $\mathrm{B}(n - 1, p)$, which is $1$ by [[#thm-sum-one]]. Hence $\E(X) = np$.
:::

::: intuition One trial at a time
There is a quicker way to see why the mean is $np$. Think of each trial on its own as a tiny random variable that equals $1$ for a success and $0$ for a failure. Its expected value is $1 \times p + 0 \times (1 - p) = p$. The number of successes $X$ is the sum of these $n$ little variables, and expected values add up (a fact proved in further study), so $\E(X) = p + p + \cdots + p = np$. Each trial contributes $p$ of a success on average, and there are $n$ trials.
:::

The mean says where the distribution is centred. Its spread is measured by the **variance**, the expected squared distance from the mean, $\Var(X) = \E\big((X - \mu)^2\big)$, and the **standard deviation** $\sigma = \sqrt{\Var(X)}$, which is in the same units as $X$.

::: remark Variance of the binomial distribution
For $X \sim \mathrm{B}(n, p)$, $\Var(X) = np(1 - p)$, so $\sigma = \sqrt{np(1 - p)}$. (The proof is similar to the one for the mean, using $r(r - 1)\binom{n}{r} = n(n - 1)\binom{n - 2}{r - 2}$ to find $\E\big(X(X - 1)\big)$; you will meet it in further study.) The variance is largest when $p = \frac{1}{2}$ and shrinks to $0$ as $p$ approaches $0$ or $1$, when the outcome becomes certain.
:::

::: example Mean and standard deviation {#ex-mean-sd}
$30\%$ of the customers at a café order a hot chocolate. Fifty customers are chosen at random. Find the mean and standard deviation of the number $X$ who order a hot chocolate, and explain what they mean.
::: solution
$X \sim \mathrm{B}(50, 0.3)$, so

$$
\E(X) = 50 \times 0.3 = 15, \qquad \Var(X) = 50 \times 0.3 \times 0.7 = 10.5, \qquad \sigma = \sqrt{10.5} \approx 3.24.
$$

In groups of $50$ customers the café can expect about $15$ hot chocolates on average, and the actual number will typically be within about $3$ of that — most often between $12$ and $18$.
:::
:::

::: widget galton
rows: 10
balls: 300
p: 0.5
caption: Each ball meets $10$ pins and goes right with probability $p$, independently at each pin, so its final slot is the number of "rights" — a value of $\mathrm{B}(10, p)$. The pile of balls is a histogram of the binomial distribution, centred at $np = 5$. Change $p$ to $0.3$ and the centre moves to $3$. Increase the number of rows and the pile looks more and more like a smooth bell curve.
:::

## Finding the number of trials {#sec-find-n}

::: example How many tries? {#ex-find-n}
The probability that a certain online game gives a rare prize on any play is $0.1$, independently of other plays. How many plays are needed for the probability of winning at least one prize to be more than $0.95$?
::: solution
With $n$ plays, $\Prob(\text{no prize}) = 0.9^n$, so we need $1 - 0.9^n > 0.95$, that is $0.9^n < 0.05$. Taking logarithms, $n \ln 0.9 < \ln 0.05$; dividing by the negative number $\ln 0.9$ reverses the inequality:

$$
n > \frac{\ln 0.05}{\ln 0.9} \approx 28.4.
$$

So $29$ plays are needed. Check: $0.9^{28} \approx 0.0523$ is too big, $0.9^{29} \approx 0.0471$ is small enough. Note how many: on average a prize comes every $10$ plays, but being $95\%$ sure of one takes almost three times that.
:::
:::

::: application Quality control
A machine is supposed to produce at most $1\%$ faulty items. An inspector takes a random sample of $50$ items and finds $3$ faulty. If the machine really were at $1\%$, the number of faulty items would be $X \sim \mathrm{B}(50, 0.01)$ and $\Prob(X \ge 3) \approx 0.014$. Such a result would happen in only about $1.4\%$ of samples, so the inspector has good reason to think the machine needs adjusting. This kind of reasoning is made precise in [[statistical-inference/hypothesis-testing]].
:::

::: history Jacob Bernoulli and the binomial
The Swiss mathematician Jacob Bernoulli studied repeated independent trials with two outcomes — they are still called **Bernoulli trials** — in his book *Ars Conjectandi* ("The Art of Conjecturing"), published in $1713$, eight years after his death. Using the binomial probabilities, he proved the first version of the law of large numbers: as the number of trials grows, the proportion of successes becomes more and more likely to be close to $p$. Twenty years later Abraham de Moivre found the bell-shaped curve that approximates the binomial probabilities when $n$ is large.
:::

## Where this leads {#sec-leads}

For large $n$ binomial probabilities are tedious to add up, and the Galton board shows why a smooth curve can replace them: [[statistical-inference/normal-distribution]]. In [[statistical-inference/hypothesis-testing]] the binomial distribution is used to decide whether an observed number of successes is consistent with a claimed value of $p$.

::: summary
- A **random variable** takes values decided by chance; its **expected value** is $\E(X) = \sum x\,\Prob(X = x)$, the long-run average.
- $X \sim \mathrm{B}(n, p)$ counts successes in $n$ **independent** trials with the **same** probability $p$ of success.
- $\Prob(X = r) = \binom{n}{r} p^r (1 - p)^{n - r}$: $\binom{n}{r}$ arrangements, each with probability $p^r(1 - p)^{n - r}$.
- Use cumulative probabilities $\Prob(X \le r)$ and complements: $\Prob(X \ge r) = 1 - \Prob(X \le r - 1)$.
- **Mean** $np$, **variance** $np(1 - p)$, standard deviation $\sqrt{np(1 - p)}$.
- Check the conditions: drawing without replacement or dependent trials break the model.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-single level=1 check="0.3456"}
$X \sim \mathrm{B}(5, 0.4)$. Find $\Prob(X = 2)$.
::: solution
$\Prob(X = 2) = \binom{5}{2}(0.4)^2(0.6)^3 = 10 \times 0.16 \times 0.216 = 0.3456$.
:::
:::

::: exercise {#exr-mean level=1 check="10"}
$X \sim \mathrm{B}(40, 0.25)$. Find $\E(X)$.
::: solution
$\E(X) = np = 40 \times 0.25 = 10$.
:::
:::

::: exercise {#exr-conditions level=1}
A bag holds $6$ red and $4$ green balls. Four balls are taken and the number of red balls $X$ is counted. Explain whether $X$ is binomial (a) if each ball is replaced before the next is taken, (b) if it is not.
::: solution
(a) Yes: with replacement, the $4$ draws are independent and each gives red with probability $0.6$, so $X \sim \mathrm{B}(4, 0.6)$.

(b) No: without replacement, the probability of red changes after each draw, so the trials are neither independent nor have constant $p$.
:::
:::

::: exercise {#exr-coins level=2 check="37/256"}
Eight fair coins are tossed. Find the probability of at least $6$ heads, as a fraction.
::: solution
$X \sim \mathrm{B}(8, \frac{1}{2})$, and every outcome has probability $\frac{1}{2^8} = \frac{1}{256}$. So

$$
\Prob(X \ge 6) = \frac{\binom{8}{6} + \binom{8}{7} + \binom{8}{8}}{256} = \frac{28 + 8 + 1}{256} = \frac{37}{256}.
$$
:::
:::

::: exercise {#exr-cumulative level=2 check="0.2375"}
$X \sim \mathrm{B}(20, 0.3)$. Use a calculator to find $\Prob(X < 5)$ to $4$ decimal places.
::: solution
$X < 5$ means $X \le 4$, and $\Prob(X \le 4) = 0.2375$ to $4$ d.p.
:::
:::

::: exercise {#exr-variance level=2 check="4.8"}
$X \sim \mathrm{B}(30, 0.2)$. Find the variance of $X$.
::: solution
$\Var(X) = np(1 - p) = 30 \times 0.2 \times 0.8 = 4.8$. (The standard deviation is $\sqrt{4.8} \approx 2.19$.)
:::
:::

::: exercise {#exr-find-p level=3 check="0.8"}
$X \sim \mathrm{B}(4, p)$ and $\Prob(X = 0) = 0.0016$. Find $p$.
::: hint
$\Prob(X = 0)$ is the probability of four failures.
:::
::: solution
$\Prob(X = 0) = (1 - p)^4 = 0.0016$. Since $0.2^4 = 0.0016$ and $1 - p \ge 0$, we get $1 - p = 0.2$, so $p = 0.8$.
:::
:::

::: exercise {#exr-find-n level=3 check="45"}
$5\%$ of the light bulbs from a factory are faulty. What is the smallest number of bulbs that must be tested for the probability of finding at least one faulty bulb to exceed $0.9$?
::: hint
Write the condition as $0.95^n < 0.1$ and use logarithms.
:::
::: solution
We need $1 - 0.95^n > 0.9$, i.e. $0.95^n < 0.1$, so $n > \frac{\ln 0.1}{\ln 0.95} \approx 44.9$. The smallest such $n$ is $45$. Check: $0.95^{44} \approx 0.105$, $0.95^{45} \approx 0.099$.
:::
:::

::: exercise {#exr-failures level=3}
Let $X \sim \mathrm{B}(n, p)$ and $Y = n - X$. Prove that $Y \sim \mathrm{B}(n, 1 - p)$, and explain the result in words.
::: hint
Use $\binom{n}{n - k} = \binom{n}{k}$.
:::
::: solution
$Y = k$ exactly when $X = n - k$, so for $k = 0, 1, \ldots, n$,

$$
\Prob(Y = k) = \Prob(X = n - k) = \binom{n}{n - k} p^{n - k} (1 - p)^{k} = \binom{n}{k} (1 - p)^k p^{n - k},
$$

using $\binom{n}{n - k} = \binom{n}{k}$. This is the $\mathrm{B}(n, 1 - p)$ formula with success probability $1 - p$. In words: $Y$ counts the failures, and each trial is a "failure" with probability $1 - p$, independently — so counting failures is just counting successes with the names swapped.
:::
:::

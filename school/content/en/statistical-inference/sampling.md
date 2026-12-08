How long do the $1200$ students of a school spend on homework each week? You could ask every one of them — but that takes a long time, many will not answer, and by the time you finish the answers are out of date. A food company that wants to know whether its jars are filled correctly cannot open every jar, or it would have nothing left to sell. A pollster who wants to predict an election cannot ask $40$ million voters. In each case the answer is the same: look at a **sample** and use it to say something about the whole **population**.

A sample is only useful if it represents the population fairly. This lesson describes the main ways of choosing a sample, explains where **bias** comes from and how randomness protects against it, and shows a first glimpse of the idea behind all of statistical inference: a sample mean varies from sample to sample, but in a predictable way.

## Populations and samples {#sec-populations}

::: definition Population, census and sample {#def-population}
The **population** is the whole set of people or items that a question is about. A **census** collects data from every member of the population. A **sample** is a part of the population from which data are collected. A list of all the members of the population, from which a sample can be chosen, is called a **sampling frame**.
:::

A census gives complete information, but it is often too slow, too expensive or impossible: testing a battery's lifetime destroys it, so a census of batteries would leave none to sell. A sample is quicker and cheaper and, if chosen well, gives an accurate picture. Its weakness is that it is only part of the picture: a different sample would give slightly different results. This **sampling variability** cannot be avoided, but it can be measured — and larger samples have less of it.

::: example Naming the parts {#ex-parts}
A council wants to know what proportion of households in a town recycle their glass. It chooses $200$ addresses from the list of all $8500$ addresses in the town that pay council tax and asks each household.

Identify the population, the sampling frame and the sample. Give one advantage and one disadvantage of using a sample rather than a census.
::: solution
The **population** is all households in the town. The **sampling frame** is the council-tax list of $8500$ addresses. The **sample** is the $200$ households chosen.

Advantage: asking $200$ households is far cheaper and quicker than asking $8500$. Disadvantage: the sample result will not be exactly the population proportion, and a different sample would give a different answer. (Also, the frame may not match the population exactly — for example, homes built since the list was made are missing.)
:::
:::

::: definition Bias {#def-bias}
A sampling method is **biased** if it tends to give results that are systematically too high or too low — if some members of the population are more likely to be included than others in a way that is linked to the thing being measured. Taking a larger sample with the same method does **not** remove bias.
:::

## Random sampling {#sec-random}

The best protection against bias is to let chance choose.

::: definition Simple random sample {#def-srs}
A **simple random sample** of size $n$ from a population of size $N$ is a sample chosen so that every possible group of $n$ members is equally likely to be chosen. In practice: number the members of the sampling frame from $1$ to $N$, and use a random number generator (or names drawn from a hat) to choose $n$ different numbers, ignoring repeats.
:::

::: theorem Every member has the same chance {#thm-equal-chance}
In a simple random sample of size $n$ from a population of size $N$, each member of the population has probability $\dfrac{n}{N}$ of being chosen.
:::

::: proof
Choose the sample one member at a time, each time picking at random from the members not yet chosen. Fix one member, Kim. Kim is *not* picked first with probability $\frac{N - 1}{N}$; given that, Kim is not picked second with probability $\frac{N - 2}{N - 1}$ (one fewer member is left), and so on. By the multiplication rule ([[statistical-inference/conditional-probability]]), the probability that Kim is not picked in any of the $n$ draws is

$$
\frac{N - 1}{N} \times \frac{N - 2}{N - 1} \times \frac{N - 3}{N - 2} \times \cdots \times \frac{N - n}{N - n + 1} = \frac{N - n}{N},
$$

because each numerator cancels the next denominator. So Kim is picked with probability $1 - \frac{N - n}{N} = \frac{n}{N}$. Nothing in this argument depends on who Kim is.
:::

Equal chances are not the whole definition — every *group* of $n$ must also be equally likely — but they show why a random sample is fair: no individual and no type of individual is favoured. A random sample can still be unrepresentative by bad luck (all boys, say), but that is unlikely, and its probability can be calculated. Bias, in contrast, cannot be calculated away.

::: warning A random sample is not a "haphazard" one
Picking "whoever seems random" in the canteen is not random sampling: you will unconsciously favour people who look approachable, who are on their own, who are near the door. Random means chosen by a **random process** — a random number generator, or numbered tickets drawn from a hat — from a complete list.
:::

## Other sampling methods {#sec-methods}

Simple random sampling needs a full sampling frame, and the sample may by chance under-represent an important group. Several other methods are in common use.

::: definition Sampling methods {#def-methods}
- **Systematic sampling**: from an ordered list of $N$ members, choose every $k$th member, where $k = \frac{N}{n}$, starting from a randomly chosen member among the first $k$.
- **Stratified sampling**: divide the population into groups called **strata** (such as year groups), and take a simple random sample from each stratum, with the number chosen from each stratum proportional to the size of the stratum.
- **Cluster sampling**: divide the population into natural groups (**clusters**, such as schools or streets), choose some clusters at random and sample everyone (or a random sample) within them.
- **Quota sampling**: an interviewer chooses people to fill quotas (such as $20$ men over $60$), but chooses them non-randomly — whoever they meet.
- **Opportunity** (convenience) **sampling**: use whoever is available at the time.
:::

Quota and opportunity samples are not random: they are cheap and fast, and useful when no sampling frame exists, but they are open to bias.

::: example A systematic sample {#ex-systematic}
A school has $600$ students on an alphabetical list. Describe how to take a systematic sample of $40$ students.
::: solution
The interval is $k = \frac{600}{40} = 15$. Choose a random whole number from $1$ to $15$ — say $7$. The sample is students $7, 22, 37, 52, \ldots$, adding $15$ each time; the last one is $7 + 39 \times 15 = 592$. That gives $40$ students.

Systematic sampling is quick, and spreads the sample evenly through the list. It goes wrong if the list has a repeating pattern with the same period — for example, a list of $600$ flats where every $15$th flat is a ground-floor corner flat.
:::
:::

::: theorem Sizes of a stratified sample {#thm-strata}
A population of size $N$ is split into strata of sizes $N_1, N_2, \ldots, N_k$. In a stratified sample of total size $n$, the number taken from stratum $i$ is

$$
n_i = \frac{N_i}{N} \times n.
$$ {#eq-strata}

These numbers add up to $n$, and when they are whole numbers every member of the population has the same probability $\frac{n}{N}$ of being chosen.
:::

::: proof
"Proportional to the size of the stratum" means $n_i = cN_i$ for a constant $c$. The total must be $n$, so $c(N_1 + \cdots + N_k) = cN = n$, giving $c = \frac{n}{N}$ and [[#eq-strata]]. Within stratum $i$ a simple random sample of $n_i$ is taken from $N_i$ members, so by [[#thm-equal-chance]] each member of that stratum has probability

$$
\frac{n_i}{N_i} = \frac{n}{N}
$$

of being chosen — the same for every stratum.
:::

::: example A stratified sample {#ex-stratified}
A school has $1200$ students: $240$ in Year 7, $260$ in Year 8, $220$ in Year 9, $280$ in Year 10 and $200$ in Year 11. A stratified sample of $60$ students is taken by year group. How many students come from each year?
::: solution
Each year contributes $\frac{60}{1200} = \frac{1}{20}$ of its students:

| year | 7 | 8 | 9 | 10 | 11 | total |
|---|---|---|---|---|---|---|
| students | $240$ | $260$ | $220$ | $280$ | $200$ | $1200$ |
| sample | $12$ | $13$ | $11$ | $14$ | $10$ | $60$ |

Within each year the students are then chosen by simple random sampling. The sample is guaranteed to have the same balance of year groups as the school — which matters if homework time depends on the year, as it very likely does.
:::
:::

::: widget chart
data: Year 7=12; Year 8=13; Year 9=11; Year 10=14; Year 11=10
type: pie
xlabel: Year group
ylabel: Students in the sample
caption: The stratified sample of $60$ students. Because each year contributes the same fraction $\frac{1}{20}$ of its students, the pie chart of the sample looks exactly like a pie chart of the whole school. Switch to a bar chart to compare the five strata.
:::

::: quiz
A researcher stands outside a gym at $7$ am and asks the first $50$ people who pass how many hours of exercise they do each week. What kind of sample is this, and is it likely to be biased?
- [ ] A simple random sample; not biased
- [ ] A systematic sample; not biased
- [x] An opportunity sample; biased upwards
- [ ] A stratified sample; biased downwards
::: solution
The researcher uses whoever is available: an opportunity sample. People passing a gym early in the morning are far more likely than average to exercise a lot, so the results will tend to be too high.
:::
:::

## Sources of bias {#sec-bias}

Bias can enter at every stage of a survey, not only in choosing who to ask.

- **Selection bias**: the sampling frame or the method leaves out part of the population (a phone survey misses people without phones; an online poll reaches only people who choose to visit the website).
- **Non-response bias**: the people who do not reply differ from those who do (busy people, or people with no strong opinion, often ignore surveys).
- **Response bias**: the question or the situation pushes people towards certain answers ("Don't you agree that the excellent new library should open longer?"), or people give the answer they think is respectable.

::: example Spotting the bias {#ex-bias}
For each survey, explain why the results may be biased, and suggest an improvement.

(a) To find out how residents of a town travel to work, a researcher asks people waiting at the bus station.

(b) A magazine asks its readers to text in whether they are happy with their local hospital; $90\%$ of the texts are complaints.
::: solution
(a) Everyone at the bus station is travelling by bus, so bus use will be greatly overestimated and car use underestimated. Better: take a random sample of addresses from a list of households in the town.

(b) This is a **self-selected** sample: people with a bad experience are much more motivated to reply than satisfied patients. The $90\%$ says little about patients in general. Better: contact a random sample of patients discharged in a given month, and follow up those who do not reply.
:::
:::

::: application The poll that asked millions and got it wrong
Before the $1936$ US presidential election, the magazine *Literary Digest* mailed about ten million ballots, drawing its addresses largely from telephone directories, car registrations and its own subscribers, and received more than two million replies. It predicted a clear win for Alf Landon. Franklin Roosevelt won by a landslide. In the 1930s, people with telephones and cars were better off than average, and they were also more likely to vote against Roosevelt; and the people who chose to reply differed from those who did not. George Gallup, using a far smaller but more carefully chosen sample, predicted the result correctly. A huge biased sample is worse than a small fair one.
:::

## How sample means vary {#sec-sample-means}

Take many random samples from the same population and work out the mean of each. The sample means will not all be equal — but they are not chaotic either.

::: example All the samples of size 2 {#ex-all-samples}
A population has just four members, with values $2, 4, 6, 8$, so the population mean is $5$. List every simple random sample of size $2$ and its mean, and find the mean of the sample means.
::: solution
There are $6$ possible samples, all equally likely:

| sample | $\{2, 4\}$ | $\{2, 6\}$ | $\{2, 8\}$ | $\{4, 6\}$ | $\{4, 8\}$ | $\{6, 8\}$ |
|---|---|---|---|---|---|---|
| sample mean | $3$ | $4$ | $5$ | $5$ | $6$ | $7$ |

The mean of the six sample means is $\frac{3 + 4 + 5 + 5 + 6 + 7}{6} = \frac{30}{6} = 5$, exactly the population mean. Notice also that the sample means ($3$ to $7$) are less spread out than the population values ($2$ to $8$).
:::
:::

This is no coincidence.

::: theorem Sample means are right on average {#thm-unbiased}
Average the sample means over all possible simple random samples of size $n$ from a population. The result is the population mean $\mu$.
:::

::: proof
Suppose there are $M$ possible samples. By symmetry, every member of the population appears in the same number of samples; call this number $k$. Counting "member in a sample" pairs in two ways — $M$ samples with $n$ members each, or $N$ members in $k$ samples each — gives $Mn = Nk$.

Add up the totals of all $M$ samples. Each member's value is counted once for each sample it appears in, that is $k$ times, so the sum of all the sample totals is $kT$, where $T$ is the population total. Each sample mean is its total divided by $n$, so the average of the sample means is

$$
\frac{kT}{Mn} = \frac{kT}{Nk} = \frac{T}{N} = \mu.
$$
:::

So the sample mean of a random sample is an **unbiased** estimate of the population mean: sometimes too high, sometimes too low, but right on average. A biased method has no such guarantee.

::: widget clt
dist: die
n: 5
samples: 2000
caption: Each bar shows how often a sample mean fell in that interval, over $2000$ random samples of $n$ rolls of a fair die. The population mean is $3.5$, and the sample means pile up around it. Increase $n$ from $1$ to $5$ to $30$: the pile gets narrower — bigger samples give more reliable means — and its shape becomes a bell curve, a fact we use in [[statistical-inference/hypothesis-testing]].
:::

::: intuition Why bigger samples are better
In a sample of $2$ dice, one six and one one give a mean of $3.5$, but two sixes give $6$. In a sample of $100$ dice, a mean as high as $6$ would need every die to show a six — essentially impossible. With more values in the sample, the high ones and low ones tend to cancel, so the sample mean is usually close to the population mean. The spread of the sample means shrinks like $\frac{1}{\sqrt{n}}$: four times the sample size halves the spread.
:::

::: history Representative samples
For a long time many statisticians distrusted samples and preferred a full census. In the early twentieth century the idea of the "representative method" was debated at international statistical meetings, and in $1934$ the Polish-born statistician Jerzy Neyman published a paper showing that random sampling — and in particular stratified random sampling — gives reliable results whose accuracy can be measured, while purposive selection of "typical" units does not. Today the UK census, held every ten years, is complemented by many large random-sample surveys of employment, health and spending.
:::

## Where this leads {#sec-leads}

The behaviour of sample results is the key to [[statistical-inference/hypothesis-testing]]: if a sample result would be very unlikely under a claimed population value, the claim is doubted. The bell curve that appeared in the figure is [[statistical-inference/normal-distribution]], and counting how many members of a random sample have some property leads to [[statistical-inference/binomial-distribution]].

::: summary
- A **population** is everything the question is about; a **census** measures all of it, a **sample** part of it. The **sampling frame** is the list the sample is drawn from.
- **Bias** is a tendency to be wrong in one direction; a larger sample does not cure it.
- In a **simple random sample**, every group of $n$ is equally likely, and each member is chosen with probability $\frac{n}{N}$.
- **Systematic**: every $k$th member, $k = \frac{N}{n}$, random start. **Stratified**: $n_i = \frac{N_i}{N} \times n$ from each stratum, chosen randomly. **Quota** and **opportunity** samples are not random.
- Bias comes from the selection, from non-response and from the way questions are asked.
- Sample means vary from sample to sample, but are right on average, and vary less for larger samples.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-identify level=1}
A factory wants to check the mean mass of the $5000$ bags of flour it filled today. It weighs $50$ bags. Identify the population and the sample, and explain why a census would not be sensible even if it were possible.
::: solution
The population is the $5000$ bags filled today; the sample is the $50$ bags weighed. A census would take a long time and cost a lot for little extra accuracy, since a well-chosen sample of $50$ already gives a good estimate. (For tests that destroy the item, such as testing the strength of a rope, a census would leave nothing to sell.)
:::
:::

::: exercise {#exr-interval level=1 check="20"}
A systematic sample of $25$ names is to be taken from a list of $500$. What is the sampling interval $k$?
::: solution
$k = \frac{500}{25} = 20$: choose a random start from $1$ to $20$, then every $20$th name.
:::
:::

::: exercise {#exr-girls level=1 check="20"}
A club has $300$ boys and $200$ girls. A sample of $50$ members is stratified by gender. How many girls are in the sample?
::: solution
$\frac{200}{500} \times 50 = 20$ girls (and $30$ boys).
:::
:::

::: exercise {#exr-rounding level=2 check="17"}
A company has three sites with $125$, $210$ and $165$ employees. A stratified sample of $40$ employees is chosen. How many come from the second site?
::: solution
$N = 125 + 210 + 165 = 500$, so the three numbers are $\frac{125}{500} \times 40 = 10$, $\frac{210}{500} \times 40 = 16.8$ and $\frac{165}{500} \times 40 = 13.2$. Rounding gives $10$, $17$ and $13$, which add to $40$. So $17$ come from the second site.
:::
:::

::: exercise {#exr-bias-two level=2}
Explain one source of bias in each survey.

(a) To estimate how much time teenagers spend gaming, a researcher posts a questionnaire on a gaming forum.

(b) A head teacher asks students in person, "Do you ever break the school's phone rules?"
::: solution
(a) Selection bias: people who use a gaming forum game far more than teenagers in general, so the estimate will be too high.

(b) Response bias: students are unlikely to admit breaking rules to the head teacher, so the proportion will be underestimated. An anonymous questionnaire would be better.
:::
:::

::: exercise {#exr-chance level=2 check="0.05"}
A simple random sample of $30$ students is chosen from a school of $600$. What is the probability that a particular student, Jo, is in the sample?
::: solution
By [[#thm-equal-chance]], the probability is $\frac{n}{N} = \frac{30}{600} = 0.05$.
:::
:::

::: exercise {#exr-means-above level=3 check="1/3"}
A population has four members with values $1, 3, 5, 9$. A simple random sample of size $2$ is taken. List all possible samples and their means, check that the mean of the sample means equals the population mean, and find the probability that the sample mean is greater than $5$.
::: solution
The population mean is $\frac{1 + 3 + 5 + 9}{4} = 4.5$. The six samples and their means:

| sample | $\{1, 3\}$ | $\{1, 5\}$ | $\{1, 9\}$ | $\{3, 5\}$ | $\{3, 9\}$ | $\{5, 9\}$ |
|---|---|---|---|---|---|---|
| mean | $2$ | $3$ | $5$ | $4$ | $6$ | $7$ |

The mean of the sample means is $\frac{2 + 3 + 5 + 4 + 6 + 7}{6} = \frac{27}{6} = 4.5$, as [[#thm-unbiased]] says. Two of the six equally likely samples have mean greater than $5$, so the probability is $\frac{2}{6} = \frac{1}{3}$.
:::
:::

::: exercise {#exr-capture level=3 check="250"}
To estimate the number of fish in a lake, $50$ fish are caught, tagged and released. A week later $60$ fish are caught, and $12$ of them are tagged. Estimate the number of fish in the lake, and state one assumption you have made.
::: hint
The second catch is a sample. What fraction of it is tagged, and what fraction of the whole population is tagged?
:::
::: solution
In the sample, $\frac{12}{60} = \frac{1}{5}$ of the fish are tagged. If the sample is representative, about $\frac{1}{5}$ of all the fish are tagged, so $\frac{50}{N} = \frac{1}{5}$ and $N = 250$.

Assumptions: the tagged fish have mixed evenly through the lake; the second catch is a random sample (tagged fish are no easier or harder to catch); no fish were born, died or left in between; tags were not lost.
:::
:::

::: exercise {#exr-strata-proof level=3}
In a stratified sample with numbers chosen by [[#eq-strata]], suppose all the $n_i$ are whole numbers. Prove that the proportion of the sample coming from each stratum equals the proportion of the population in that stratum. Then give an example showing why a stratified sample can be better than a simple random sample of the same size.
::: hint
Divide $n_i$ by $n$. For the example, think of a quantity that differs a lot between the strata.
:::
::: solution
The proportion of the sample from stratum $i$ is $\frac{n_i}{n} = \frac{N_i n / N}{n} = \frac{N_i}{N}$, which is the proportion of the population in stratum $i$.

Example: to estimate mean weekly homework time in a school of $1200$, a simple random sample of $60$ could, by chance, contain $20$ Year 11 students and only $5$ from Year 7. Since older students do more homework, that sample's mean would be too high. A stratified sample by year group always has exactly the right balance, so this source of sampling error is removed.
:::
:::

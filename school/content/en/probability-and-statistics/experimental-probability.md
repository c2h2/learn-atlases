What is the probability that a drawing pin lands point up when you drop it? There is no list of equally likely outcomes to count: point up and point down are clearly **not** equally likely, and nothing about the shape of the pin tells you the answer. The only way to find out is to experiment — drop the pin many times and see what fraction of the drops land point up. The same goes for a bent coin, a weighted dice, the chance that a seed grows, or the chance that a car breaks down in its first year.

In this lesson you will estimate probabilities by experiment with relative frequency, see why more trials give a better estimate, decide whether a dice or a spinner seems fair, and use probabilities to predict how often something will happen.

## Relative frequency {#sec-relative}

::: definition Relative frequency {#def-relative}
If an experiment is repeated $n$ times (each repetition is a **trial**) and an event happens $f$ times, the **relative frequency** of the event is

$$
\text{relative frequency} = \frac{f}{n} = \frac{\text{number of times the event happened}}{\text{number of trials}}.
$$ {#eq-relative}

The relative frequency is used as an **estimate** of the probability of the event. A probability found this way is called an **experimental probability**.
:::

::: example Dropping a drawing pin {#ex-pin}
Mia drops a drawing pin $200$ times and records the number of times it lands point up so far after $10$, $50$, $100$ and $200$ drops.

| Number of drops | $10$ | $50$ | $100$ | $200$ |
|---|---|---|---|---|
| Point up so far | $7$ | $29$ | $63$ | $124$ |

Find the relative frequency of "point up" after each number of drops. What is the best estimate of the probability that the pin lands point up?
::: solution
$\frac{7}{10} = 0.7$, $\quad \frac{29}{50} = 0.58$, $\quad \frac{63}{100} = 0.63$, $\quad \frac{124}{200} = 0.62$.

The relative frequencies jump about at first and then settle down. The best estimate uses all the data, the largest number of trials: $P(\text{point up}) \approx 0.62$.
:::
:::

::: theorem Relative frequencies behave like probabilities {#thm-rf-rules}
For any experiment repeated $n$ times:

1. every relative frequency lies between $0$ and $1$;
2. the relative frequency of "not $A$" is $1$ minus the relative frequency of $A$;
3. the relative frequencies of all the different outcomes add up to $1$.
:::

::: proof
1. An event happens between $0$ and $n$ times: $0 \le f \le n$. Dividing by $n$ gives $0 \le \frac{f}{n} \le 1$.

2. If $A$ happens $f$ times, then "not $A$" happens in the other $n - f$ trials, so its relative frequency is $\frac{n - f}{n} = 1 - \frac{f}{n}$.

3. Every trial has exactly one outcome, so the frequencies of the different outcomes add up to $n$: $f_1 + f_2 + \dots + f_k = n$. Dividing by $n$ gives $\frac{f_1}{n} + \frac{f_2}{n} + \dots + \frac{f_k}{n} = 1$.
:::

These are the same rules as for probabilities ([[probability-and-statistics/probability-scale#thm-not]] and [[probability-and-statistics/probability-scale#thm-add]]), which is one reason why relative frequency makes a sensible estimate of probability.

::: quiz
A spinner is spun $80$ times and lands on blue $28$ times. What is the relative frequency of blue?
- [ ] $0.28$
- [x] $0.35$
- [ ] $\frac{28}{52}$
- [ ] $2.86$
::: solution
$\frac{28}{80} = 0.35$. The answer $\frac{28}{52}$ compares blue with not blue — a ratio, not a relative frequency; $2.86$ is $80 \div 28$, upside down.
:::
:::

## More trials, better estimates {#sec-more-trials}

A fair coin has $P(\text{heads}) = \frac12$, but in $10$ tosses you might easily get $7$ heads, a relative frequency of $0.7$. In $1000$ tosses, getting $700$ heads would be astonishing. Over many trials, the luck evens out.

::: theorem The law of large numbers {#thm-lln}
If an experiment is repeated many times, independently and under the same conditions, the relative frequency of an event gets closer and closer to its probability as the number of trials increases. (It is very unlikely to stay far from the probability once there are many trials.)
:::

::: proof
A complete proof needs more probability than this course covers; it was first given by Jacob Bernoulli. Here is the idea. With a fair coin, for $10$ tosses to give $70\%$ heads you need just $7$ heads, $2$ more than the middle value $5$. For $1000$ tosses to give $70\%$ heads you need $700$ heads, $200$ more than the middle, and every one of those extra heads must come from a lucky toss. When you count the possible sequences of tosses, those that are this lopsided become a smaller and smaller fraction of all of them as the number of tosses grows. So the relative frequency is very likely to be close to $\frac12$.
:::

::: widget lln
experiment: coin
trials: 1000
runs: 5
caption: Five runs of $1000$ tosses of a fair coin, showing the relative frequency of heads after each toss. Early on the lines swing wildly — after $10$ tosses anything from $0.2$ to $0.8$ is common. By $1000$ tosses all five lines are squeezed close to $0.5$. Run it again: the early part changes every time, the settling down does not.
:::

::: warning The coin has no memory
After five heads in a row, many people feel that tails is "due". It is not: the coin does not remember what it did, and the probability of tails on the next toss is still $\frac12$. The law of large numbers does not work by making up for past results. The early streak simply becomes a tiny part of a huge number of tosses, so its effect on the relative frequency fades away.
:::

::: example Combining results {#ex-combine}
Three groups toss the same coin and count heads. Which group's result gives the best estimate of $P(\text{heads})$? Combine all the results into one estimate.

| Group | A | B | C |
|---|---|---|---|
| Tosses | $20$ | $100$ | $380$ |
| Heads | $13$ | $46$ | $191$ |
::: solution
The relative frequencies are $\frac{13}{20} = 0.65$, $\frac{46}{100} = 0.46$ and $\frac{191}{380} \approx 0.503$. Group C made the most trials, so its estimate is the most reliable.

Combining all the data gives even more trials: $20 + 100 + 380 = 500$ tosses with $13 + 46 + 191 = 250$ heads, a relative frequency of $\frac{250}{500} = 0.5$. This is the best estimate.
:::
:::

::: definition Fair and biased {#def-fair}
An object such as a coin, dice or spinner is **fair** if all its outcomes are equally likely. Otherwise it is **biased**.
:::

::: example Is the dice fair? {#ex-biased}
A dice is rolled $300$ times. The results are:

| Score | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| Frequency | $38$ | $41$ | $44$ | $39$ | $42$ | $96$ |

Do you think the dice is fair?
::: solution
If the dice were fair, each score would have probability $\frac16$, and in $300$ rolls we would expect each score about $\frac16 \times 300 = 50$ times. The scores $1$ to $5$ come up somewhat less than $50$ times, but $6$ comes up $96$ times, with relative frequency $\frac{96}{300} = 0.32$, nearly twice $\frac16 \approx 0.17$. With $300$ trials such a large difference is very unlikely to be luck. The dice appears to be biased towards $6$.
:::
:::

::: remark You can never be completely sure
Even a perfectly fair dice could, by extraordinary bad luck, roll $96$ sixes in $300$ throws — it is just very, very unlikely. An experiment gives **evidence**, not certainty. Deciding how much evidence is enough is the subject of hypothesis testing ([[statistical-inference/hypothesis-testing]]).
:::

::: widget lln
experiment: bernoulli
p: 0.62
trials: 500
runs: 4
caption: A simulated drawing pin that lands point up with probability $0.62$. Each line is one person's $500$ drops. After $10$ drops the estimates disagree a lot, just as Mia's did; after $500$ they all lie fairly close to $0.62$. Try $p = 0.1$ for a rare event: the lines take longer to settle, because rare events need many trials before they have happened often enough to count.
:::

## Expected outcomes {#sec-expected}

If a fair dice is rolled $60$ times, how many sixes should you expect? One roll in six gives a six, so about $60 \div 6 = 10$.

::: theorem Expected frequency {#thm-expected}
If an event has probability $p$ and the experiment is carried out $n$ times, the **expected frequency** of the event (the number of times we expect it to happen) is

$$
\text{expected frequency} = n \times p.
$$ {#eq-expected}
:::

::: proof
By the law of large numbers ([[#thm-lln]]), over many trials the relative frequency $\frac{f}{n}$ is close to $p$. Multiplying $\frac{f}{n} \approx p$ by $n$ gives $f \approx np$. So $np$ is the number of times the event "should" happen: the frequency is in direct proportion to the number of trials ([[ratio-and-proportion/direct-proportion]]), with constant of proportionality $p$.
:::

The expected frequency is what happens on average, not a promise. In $60$ rolls you will often get $8$ or $12$ sixes rather than exactly $10$; and $np$ need not be a whole number ($50$ rolls give an expected $8\frac13$ sixes).

::: example Expected frequencies {#ex-expected}
(a) A spinner lands on red with probability $0.3$. How many reds do you expect in $250$ spins?

(b) Using Mia's estimate in [[#ex-pin]], how many times would you expect a drawing pin to land point up in $1500$ drops?
::: solution
(a) $250 \times 0.3 = 75$ reds.

(b) $1500 \times 0.62 = 930$ times.
:::
:::

::: example Is the game worth playing? {#ex-game}
At a school fair it costs $50$p to roll a fair dice. If you roll a $6$ you win £$2$; otherwise you win nothing. If you play $60$ times, how much do you expect to win or lose overall?
::: solution
You pay $60 \times 50$p $=$ £$30$.

The expected number of sixes is $60 \times \frac16 = 10$, so you expect to win $10 \times$ £$2 =$ £$20$.

Overall you expect to lose £$30 -$ £$20 =$ £$10$. On average the stall makes about £$10 \div 60 \approx$ £$0.17$, or $17$p, from every roll — which is how a fair raises money.
:::
:::

::: quiz
The probability that a seed grows is $0.85$. A gardener plants $40$ seeds. How many does she expect **not** to grow?
- [ ] $34$
- [x] $6$
- [ ] $0.15$
- [ ] $4$
::: solution
$P(\text{not grow}) = 1 - 0.85 = 0.15$, so the expected number is $40 \times 0.15 = 6$. ($34$ is the expected number that do grow.)
:::
:::

::: widget lln
experiment: die
trials: 2000
runs: 5
caption: Five runs of $2000$ rolls of a fair dice, showing the running mean of the scores. The lines settle near $3.5$, the mean of $1, 2, 3, 4, 5, 6$ — the law of large numbers works for averages as well as for relative frequencies. No single roll can ever score $3.5$, just as no gardener can see $8\frac13$ seeds grow.
:::

::: application Insurance and risk
Insurance companies use relative frequencies from millions of past cases: how often a house of a certain kind is flooded, how often a car of a certain age is in an accident. Multiplying these probabilities by the number of customers gives the expected number of claims, and so how much the company must charge. The company cannot know who will claim, but by the law of large numbers it can predict quite accurately how many will.
:::

::: history Bernoulli's law
The Swiss mathematician Jacob Bernoulli spent around twenty years working on the question of how many trials are needed before the relative frequency of an event can be trusted. His book *Ars Conjectandi* (*The Art of Conjecturing*), published in $1713$, eight years after his death, contains the first proof of the law of large numbers. It gave a firm basis for using experiments and records — of births, deaths, weather or games — to estimate probabilities.
:::

## Where this leads {#sec-leads}

The idea of the expected frequency, $np$, becomes the mean of the binomial distribution in [[statistical-inference/binomial-distribution]]. Deciding whether a dice is really biased, or a result is just luck, is the job of [[statistical-inference/hypothesis-testing]]. And estimating a probability from a sample of trials is a first example of the questions of [[statistical-inference/sampling]].

::: summary
- **Relative frequency** $= \frac{\text{number of times the event happens}}{\text{number of trials}}$; it estimates the probability.
- Relative frequencies lie between $0$ and $1$ and add up to $1$, like probabilities.
- **Law of large numbers**: the more trials, the closer the relative frequency tends to be to the probability. Use the largest number of trials (combine results).
- A **fair** object has equally likely outcomes; a relative frequency far from the expected value over many trials suggests **bias**.
- **Expected frequency** $= n \times p$; it is an average, not a promise, and need not be a whole number.
- Coins and dice have no memory: past results do not change the next probability.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-red-spins level=1 check="0.36"}
A spinner is spun $50$ times and lands on red $18$ times. Find the relative frequency of red, as a decimal.
::: solution
$\frac{18}{50} = 0.36$.
:::
:::

::: exercise {#exr-heads level=1 check="150"}
A fair coin is tossed $300$ times. How many heads would you expect?
::: solution
$300 \times \frac12 = 150$ heads.
:::
:::

::: exercise {#exr-bulbs level=1 check="20"}
The probability that a new light bulb is faulty is $0.04$. How many faulty bulbs would you expect in a box of $500$?
::: solution
$500 \times 0.04 = 20$ bulbs.
:::
:::

::: exercise {#exr-yellow level=2 check="0.19"}
A spinner with four colours is spun $200$ times. It lands on red $46$ times, blue $54$ times and green $62$ times, and the rest are yellow. Find the relative frequency of yellow.
::: solution
Yellow: $200 - 46 - 54 - 62 = 38$ times. Relative frequency $\frac{38}{200} = 0.19$.
:::
:::

::: exercise {#exr-reliable level=2}
Ravi tosses a drawing pin $20$ times and gets $15$ "point up". Sara tosses the same pin $400$ times and gets $252$ "point up". Find both relative frequencies. Whose estimate is more reliable, and why?
::: solution
Ravi: $\frac{15}{20} = 0.75$. Sara: $\frac{252}{400} = 0.63$. Sara's estimate is more reliable because it is based on many more trials; by the law of large numbers, relative frequencies from more trials tend to be closer to the true probability.
:::
:::

::: exercise {#exr-counters level=2 check="21"}
A bag contains $60$ counters, some red and the rest white. A counter is taken out at random, its colour noted and it is put back. This is done $80$ times, and $28$ of the counters taken out are red. Estimate the number of red counters in the bag.
::: solution
Relative frequency of red: $\frac{28}{80} = 0.35$. Estimated number of red counters: $0.35 \times 60 = 21$.
:::
:::

::: exercise {#exr-doubles-game level=3 check="2.4"}
A game costs $20$p to play. You roll two fair dice, and if you roll a double you win £$1$. If you play $72$ times, how much do you expect to lose overall, in pounds?
::: hint
First find $P(\text{double})$ from the table of two dice in [[probability-and-statistics/listing-outcomes]].
:::
::: solution
$P(\text{double}) = \frac{6}{36} = \frac16$. Expected number of doubles in $72$ games: $72 \times \frac16 = 12$, so expected winnings $12 \times$ £$1 =$ £$12$. Cost: $72 \times 20$p $=$ £$14.40$. Expected loss: £$14.40 -$ £$12 =$ £$2.40$.
:::
:::

::: exercise {#exr-second-fifty level=3 check="25"}
After $50$ drops, the relative frequency of a pin landing point up is $0.6$. After $50$ more drops, the relative frequency for all $100$ drops is $0.55$. How many times did the pin land point up in the second $50$ drops?
::: solution
In the first $50$ drops: $0.6 \times 50 = 30$ times. In all $100$ drops: $0.55 \times 100 = 55$ times. So in the second $50$: $55 - 30 = 25$ times.
:::
:::

::: exercise {#exr-one-roll level=3}
A fair dice is rolled once and shows a $6$. Ali says: "The relative frequency of a six is $1$, so the probability of a six is $1$." Explain what is wrong, and say what the relative frequency of a six can be after a single roll and after two rolls.
::: solution
One trial is far too few to estimate a probability: after a single roll the relative frequency of a six can only be $\frac01 = 0$ or $\frac11 = 1$, and after two rolls only $0$, $\frac12$ or $1$. None of these is close to the true probability $\frac16$. The law of large numbers only says that the relative frequency gets close to the probability over **many** trials. Ali should roll the dice hundreds of times before trusting the estimate — and for a fair dice, the probability is $\frac16$ anyway.
:::
:::

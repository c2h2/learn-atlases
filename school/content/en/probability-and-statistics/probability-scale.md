Will it rain tomorrow? Will the next card be a heart? Will a dropped piece of toast land butter side down? We talk about chance all the time with words such as *impossible*, *unlikely*, *even chance*, *likely* and *certain*. Words are vague, though: "likely" might mean $6$ times in $10$ or $99$ times in $100$. Mathematics replaces the words by a number, the **probability**, on a scale from $0$ to $1$.

In this lesson you will place events on the probability scale, calculate probabilities when all the outcomes are equally likely, and prove the rules that every probability obeys — including the one used most of all: the probability that something does **not** happen is $1$ minus the probability that it does.

## Outcomes and events {#sec-events}

::: definition Experiments, outcomes and events {#def-event}
An **experiment** (or trial) is an action whose result is uncertain, such as rolling a dice or picking a card. Each possible result is an **outcome**. An **event** is a set of outcomes that we are interested in; the event **happens** if the outcome is one of them.
:::

Rolling an ordinary six-sided dice has six outcomes: $1, 2, 3, 4, 5, 6$. "Rolling an even number" is an event made of the three outcomes $2, 4, 6$. "Rolling a $7$" is an event with no outcomes at all.

We write $P(A)$ for the probability of an event $A$; for example $P(\text{even})$ or $P(\text{rolling a } 6)$.

::: definition The probability scale {#def-scale}
The **probability** of an event is a number from $0$ to $1$ that measures how likely it is to happen.

- An **impossible** event has probability $0$.
- A **certain** event has probability $1$.
- An event with an **even chance** (as likely to happen as not) has probability $\frac12$.
- **Unlikely** events have probabilities between $0$ and $\frac12$; **likely** events between $\frac12$ and $1$.

Probabilities are written as fractions, decimals or percentages ($\frac14 = 0.25 = 25\%$), never in words or as ratios.
:::

::: widget numberline
range: 0, 1
step: 1/4
points: 0; 1/6; 1/2; 5/6; 1
drag: 1/2
snap: 0.05
caption: The probability scale. The marked points are: $0$, rolling a $7$ on a dice (impossible); $\frac16$, rolling a $6$; $\frac12$, getting heads with a coin; $\frac56$, rolling anything but a $6$; $1$, rolling a number less than $7$ (certain). Drag the point to where you would place "it will rain tomorrow" where you live.
:::

::: example Placing events on the scale {#ex-scale}
Choose the best word — impossible, unlikely, even chance, likely or certain — for each event.

(a) A fair coin lands heads.

(b) A month chosen at random has $32$ days.

(c) A card picked from a standard pack of $52$ playing cards is **not** an ace.

(d) Tomorrow the sun will rise.
::: solution
(a) Even chance: heads and tails are equally likely, probability $\frac12$.

(b) Impossible: no month has $32$ days, probability $0$.

(c) Likely: $48$ of the $52$ cards are not aces, probability $\frac{48}{52} = \frac{12}{13}$, close to $1$.

(d) Certain (for all practical purposes), probability $1$.
:::
:::

## Equally likely outcomes {#sec-equally-likely}

A **fair** dice is one where every face has the same chance of landing on top. When all the outcomes of an experiment are **equally likely**, probabilities can be calculated by counting. Picking something "at random" means every item has the same chance of being picked.

::: definition Probability for equally likely outcomes {#def-equally}
If an experiment has $n$ equally likely outcomes, and $k$ of them make the event $A$ happen, then

$$
P(A) = \frac{\text{number of outcomes in } A}{\text{total number of outcomes}} = \frac{k}{n}.
$$ {#eq-classical}
:::

::: example Rolling a dice {#ex-dice}
A fair six-sided dice is rolled. Find (a) $P(\text{even number})$; (b) $P(\text{greater than } 4)$; (c) $P(7)$; (d) $P(\text{less than } 7)$.
::: solution
There are $6$ equally likely outcomes, $1, 2, 3, 4, 5, 6$.

(a) The even numbers are $2, 4, 6$: $3$ outcomes, so $P(\text{even}) = \frac36 = \frac12$.

(b) Greater than $4$: $5$ and $6$, so $P = \frac26 = \frac13$.

(c) No outcome is $7$, so $P(7) = \frac06 = 0$: impossible.

(d) Every outcome is less than $7$, so $P = \frac66 = 1$: certain.
:::
:::

::: widget distribution
dist: discreteuniform
params: a=1, b=6
caption: The probabilities of the six outcomes of a fair dice: every bar has height $\frac16 \approx 0.167$, and the six heights add up to $1$. Change $a$ and $b$ to see other fair "dice", for example the numbers $1$ to $10$, where each outcome has probability $\frac{1}{10}$.
:::

::: example Marbles in a bag {#ex-marbles}
A bag contains $5$ red, $3$ blue and $2$ green marbles. One marble is taken out at random. Find $P(\text{red})$, $P(\text{blue})$ and $P(\text{green})$, and check that they add up to $1$.
::: solution
There are $5 + 3 + 2 = 10$ marbles, each equally likely to be taken.

$P(\text{red}) = \frac{5}{10} = \frac12$, $\quad P(\text{blue}) = \frac{3}{10}$, $\quad P(\text{green}) = \frac{2}{10} = \frac15$.

Check: $\frac{5}{10} + \frac{3}{10} + \frac{2}{10} = \frac{10}{10} = 1$. ✓
:::
:::

::: remark Probability is not odds
People sometimes say "the chance is $1$ to $4$" or write $1 : 4$. That is a **ratio**, called the odds, and it means something different: $1$ way for the event to happen against $4$ ways for it not to happen, so $5$ equally likely ways in all and a probability of $\frac15$, not $\frac14$. To avoid this confusion, in mathematics a probability is always written as a single number — a fraction, a decimal or a percentage — such as $\frac15$, $0.2$ or $20\%$. Converting between the three forms works exactly as in [[decimals-and-percentages/fractions-decimals-percentages]]; simplifying a fraction such as $\frac{6}{10} = \frac35$ does not change the probability, because equivalent fractions are the same number.
:::

::: warning Two outcomes do not make an even chance
"Either I win the raffle or I don't — so it's fifty-fifty." This is wrong: the formula [[#eq-classical]] only works when the outcomes are **equally likely**. If $200$ tickets were sold and you have one, there are $200$ equally likely winning tickets and only one of them is yours, so $P(\text{win}) = \frac{1}{200}$. Before counting outcomes, always ask whether they really are equally likely.
:::

::: quiz
A letter is chosen at random from the word PROBABILITY. What is the probability that it is a B?
- [ ] $\frac{1}{11}$
- [x] $\frac{2}{11}$
- [ ] $\frac{1}{9}$
- [ ] $\frac{2}{9}$
::: solution
PROBABILITY has $11$ letters, and two of them are B. Each of the $11$ letters is equally likely to be chosen, so $P(\text{B}) = \frac{2}{11}$. (The answer $\frac19$ counts the $9$ different letters instead of the $11$ letters.)
:::
:::

## Rules that every probability obeys {#sec-rules}

::: theorem Probabilities lie between 0 and 1 {#thm-between}
For every event $A$, $\; 0 \le P(A) \le 1$.
:::

::: proof
With $n$ equally likely outcomes, of which $k$ are in $A$, the number $k$ is at least $0$ (there cannot be fewer than no outcomes) and at most $n$ (there cannot be more than all of them). Dividing $0 \le k \le n$ by $n$ gives $0 \le \frac{k}{n} \le 1$.
:::

So an answer such as $P = 1.3$ or $P = -0.2$ is always a sign of a mistake.

::: theorem The probability of "not A" {#thm-not}
For every event $A$,

$$
P(\text{not } A) = 1 - P(A).
$$ {#eq-not}
:::

::: proof
Of the $n$ equally likely outcomes, $k$ are in $A$. Every other outcome makes "not $A$" happen, so "not $A$" has $n - k$ outcomes. Therefore

$$
P(\text{not } A) = \frac{n - k}{n} = \frac{n}{n} - \frac{k}{n} = 1 - P(A).
$$
:::

::: theorem Adding probabilities {#thm-add}
Two events are **mutually exclusive** if they cannot happen at the same time. If $A$ and $B$ are mutually exclusive, then

$$
P(A \text{ or } B) = P(A) + P(B).
$$ {#eq-add}

In particular, the probabilities of all the different outcomes of an experiment add up to $1$.
:::

::: proof
Let $A$ have $a$ of the $n$ equally likely outcomes and $B$ have $b$ of them. Since $A$ and $B$ cannot happen together, no outcome is in both, so "$A$ or $B$" has exactly $a + b$ outcomes and $P(A \text{ or } B) = \frac{a + b}{n} = \frac{a}{n} + \frac{b}{n} = P(A) + P(B)$.

The different outcomes are mutually exclusive and between them one of them is certain to happen. Adding their probabilities gives the probability of a certain event, which is $1$.
:::

Although we proved these rules by counting equally likely outcomes, they are true for **all** probabilities, including those of a biased dice or of rain tomorrow. That is what makes them so useful.

::: example Using "not" {#ex-not}
The probability that a train is late is $0.15$. What is the probability that it is not late? In the bag of [[#ex-marbles]], what is the probability that the marble is not blue?
::: solution
By [[#thm-not]], $P(\text{not late}) = 1 - 0.15 = 0.85$.

$P(\text{not blue}) = 1 - \frac{3}{10} = \frac{7}{10}$. Check by counting: $7$ of the $10$ marbles are red or green. ✓
:::
:::

::: example A biased spinner {#ex-spinner}
A spinner is not fair. The table shows the probabilities of its four colours.

| Colour | red | blue | green | yellow |
|---|---|---|---|---|
| Probability | $0.3$ | $0.25$ | ? | $0.15$ |

(a) Find $P(\text{green})$. (b) Find $P(\text{red or blue})$.
::: solution
(a) The four probabilities add up to $1$ ([[#thm-add]]): $0.3 + 0.25 + 0.15 = 0.7$, so $P(\text{green}) = 1 - 0.7 = 0.3$.

(b) Red and blue cannot happen on the same spin, so $P(\text{red or blue}) = 0.3 + 0.25 = 0.55$.
:::
:::

::: example Number cards {#ex-cards}
Twenty cards are numbered $1$ to $20$. One is picked at random. Find the probability that its number is (a) prime; (b) a multiple of $3$; (c) not a multiple of $3$.
::: solution
(a) The primes up to $20$ are $2, 3, 5, 7, 11, 13, 17, 19$: $8$ of them. $P(\text{prime}) = \frac{8}{20} = \frac25$.

(b) The multiples of $3$ are $3, 6, 9, 12, 15, 18$: $6$ of them. $P = \frac{6}{20} = \frac{3}{10}$.

(c) $P(\text{not a multiple of } 3) = 1 - \frac{3}{10} = \frac{7}{10}$.
:::
:::

::: warning Mutually exclusive only
[[#eq-add]] needs events that cannot happen together. For the cards above, "prime" and "multiple of $3$" can both happen — the card $3$ is both. Adding gives $\frac{8}{20} + \frac{6}{20} = \frac{14}{20}$, but the card $3$ has been counted twice; the correct answer is $\frac{13}{20}$. Venn diagrams ([[probability-and-statistics/venn-diagrams-and-sets]]) show how to deal with overlapping events.
:::

::: quiz
The probability that Sam's team wins its next match is $0.45$ and the probability of a draw is $0.2$. What is the probability that Sam's team loses?
- [x] $0.35$
- [ ] $0.55$
- [ ] $0.8$
- [ ] $0.65$
::: solution
Win, draw and lose are mutually exclusive and one of them must happen, so their probabilities add to $1$: $P(\text{lose}) = 1 - 0.45 - 0.2 = 0.35$. The answer $0.55$ is $P(\text{not win})$, which includes the draw.
:::
:::

::: intuition Probability as a fraction of the "possibility space"
Think of all the equally likely outcomes as the squares of a grid. An event is a set of squares, and its probability is the fraction of the grid it covers. Covering nothing is $0$, covering everything is $1$, and the squares not covered are "not $A$" — so the two fractions add to $1$. Two events that cannot happen together cover separate squares, and their fractions add.
:::

::: application Probability in weather forecasts
A forecast of "$70\%$ chance of rain" is a probability, $0.7$. It means that on days with conditions like these, it rains on about $7$ days in $10$. The rule [[#thm-not]] tells you there is a $30\%$ chance of a dry day. Forecasters check their numbers in exactly this way: of all the days they forecast $70\%$, it should have rained on about $70\%$ of them.
:::

::: history Dividing the stakes
In $1654$ the French mathematicians Blaise Pascal and Pierre de Fermat wrote letters to each other about an old puzzle: two players are interrupted in the middle of a game of chance, so how should the prize be shared fairly? They solved it by listing all the equally likely ways the game could have continued and sharing in proportion to the numbers of ways each player would have won. Their letters are often taken as the start of the mathematics of probability.
:::

## Where this leads {#sec-leads}

For experiments with two parts, such as rolling two dice, you need a careful list of the outcomes: see [[probability-and-statistics/listing-outcomes]]. When outcomes are not equally likely — a bent coin, a thumb tack — probabilities are estimated by experiment in [[probability-and-statistics/experimental-probability]]. Events that overlap are pictured with [[probability-and-statistics/venn-diagrams-and-sets]], and probabilities that depend on earlier events are the subject of [[statistical-inference/conditional-probability]].

::: summary
- A probability is a number from $0$ (impossible) to $1$ (certain); $\frac12$ is an even chance.
- Write probabilities as fractions, decimals or percentages.
- For **equally likely** outcomes: $P(A) = \frac{\text{number of outcomes in } A}{\text{total number of outcomes}}$.
- $P(\text{not } A) = 1 - P(A)$.
- For **mutually exclusive** events, $P(A \text{ or } B) = P(A) + P(B)$; the probabilities of all the outcomes add up to $1$.
- Only count outcomes if they really are equally likely.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-three level=1 check="1/6"}
A fair dice is rolled. What is the probability of rolling a $3$?
::: solution
One of the $6$ equally likely outcomes is a $3$, so $P(3) = \frac16$.
:::
:::

::: exercise {#exr-yellow level=1 check="0.6"}
A bag has $4$ red and $6$ yellow counters. One is taken at random. Find the probability that it is yellow, as a decimal.
::: solution
$6$ of the $10$ counters are yellow: $P(\text{yellow}) = \frac{6}{10} = 0.6$.
:::
:::

::: exercise {#exr-rain level=1 check="0.65"}
The probability that it rains on Saturday is $0.35$. What is the probability that it does not rain on Saturday?
::: solution
$P(\text{no rain}) = 1 - 0.35 = 0.65$.
:::
:::

::: exercise {#exr-vowel level=2 check="4/11"}
A letter is picked at random from the word MATHEMATICS. Find the probability that it is a vowel.
::: solution
MATHEMATICS has $11$ letters. The vowels are A, E, A, I: $4$ letters. $P(\text{vowel}) = \frac{4}{11}$.
:::
:::

::: exercise {#exr-spinner level=2 check="0.225"}
A biased spinner lands on red with probability $0.2$ and on blue with probability $0.35$. It lands on green and on yellow with equal probability, and it has no other colours. Find $P(\text{green})$.
::: solution
The probabilities add to $1$, so $P(\text{green}) + P(\text{yellow}) = 1 - 0.2 - 0.35 = 0.45$. They are equal, so each is $0.45 \div 2 = 0.225$.
:::
:::

::: exercise {#exr-primes level=2 check="1/3"}
A card is chosen at random from $30$ cards numbered $1$ to $30$. Find the probability that its number is prime.
::: solution
The primes up to $30$ are $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$: $10$ of them. $P(\text{prime}) = \frac{10}{30} = \frac13$.
:::
:::

::: exercise {#exr-four-five level=2 check="2/5"}
For the cards numbered $1$ to $30$, find the probability that the number is a multiple of $4$ or a multiple of $5$ (or both).
::: hint
Make a list, and do not count any card twice.
:::
::: solution
Multiples of $4$: $4, 8, 12, 16, 20, 24, 28$ ($7$ cards). Multiples of $5$: $5, 10, 15, 20, 25, 30$ ($6$ cards). The card $20$ is in both lists, so the number of different cards is $7 + 6 - 1 = 12$. $P = \frac{12}{30} = \frac25$.
:::
:::

::: exercise {#exr-add-red level=3 check="16"}
A bag contains only red and blue marbles, and the probability of picking a red one is $\frac38$. When $4$ more red marbles are added, the probability of picking a red one becomes $\frac12$. How many marbles were in the bag at first?
::: hint
Call the number of marbles at first $n$. How many were red?
:::
::: solution
At first there are $n$ marbles, $\frac{3n}{8}$ of them red. After adding $4$ red marbles there are $n + 4$ marbles, $\frac{3n}{8} + 4$ of them red, and this is half of them:

$$
\frac{3n}{8} + 4 = \frac{n + 4}{2}.
$$

Multiply by $8$: $3n + 32 = 4n + 16$, so $n = 16$. Check: $6$ red out of $16$ is $\frac38$; then $10$ red out of $20$ is $\frac12$. ✓
:::
:::

::: exercise {#exr-impossible level=3}
Kit says: "In tomorrow's race, the probability that Ana wins is $0.6$ and the probability that Ben wins is $0.5$." Only one person can win. Explain why Kit must be wrong.
::: solution
"Ana wins" and "Ben wins" are mutually exclusive, so by [[#thm-add]], $P(\text{Ana or Ben wins}) = 0.6 + 0.5 = 1.1$. But by [[#thm-between]] no probability can be more than $1$. So the two probabilities cannot both be right: together they must add up to at most $1$.
:::
:::

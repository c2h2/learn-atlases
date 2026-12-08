How many people do you need in a room for it to be more likely than not that two of them share a birthday? Most people guess something like $180$ — about half of $365$. The true answer is $23$. With $40$ people a shared birthday is very likely, and with $70$ it is practically certain.

Probability is full of surprises like this, and the only reliable way through them is careful counting. This chapter brings together the counting methods of the course — the multiplication principle, combinations, complements — and uses them on probability puzzles. Then we meet **expected value**, the average result of a random experiment in the long run, and one rule about it — linearity — that solves problems that look impossible.

## Counting equally likely outcomes

::: definition Probability with equally likely outcomes {#def-prob}
Suppose an experiment has $N$ possible outcomes, all **equally likely**. The **probability** of an event $A$ (a collection of some of the outcomes) is

$$
P(A) = \frac{\text{number of outcomes in } A}{N}.
$$ {#eq-prob}
:::

So probability questions of this kind are really counting questions: count the outcomes in the event, count all the outcomes, divide. You met the probability scale and listing outcomes in [[probability-and-statistics/probability-scale]] and [[probability-and-statistics/listing-outcomes]]. Two things need care: the outcomes you count must really be **equally likely**, and you must count the event and the total **in the same way** (both with order, or both without).

::: example Two dice {#ex-dice}
Two ordinary dice are rolled. What is the probability that the total is $7$? Which total is the most likely?
::: solution
**Idea:** think of the dice as different (a red one and a blue one); then the $6 \times 6 = 36$ ordered results are equally likely.

The pairs with total $7$ are $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$: $6$ of the $36$. So $P(\text{total } 7) = \frac{6}{36} = \frac16$.

A total of $s$ can be made in $s - 1$ ways for $s \le 7$ and in $13 - s$ ways for $s \ge 7$, so $7$, with $6$ ways, is the most likely total; $2$ and $12$, with $1$ way each, are the least likely.
:::
:::

::: warning Are the outcomes equally likely?
It is tempting to say: "the total of two dice is one of $2, 3, \dots, 12$, which is $11$ outcomes, so $P(7) = \frac{1}{11}$." That is wrong, because the $11$ totals are not equally likely. Another classic trap: "with two coins, there are three outcomes — two heads, two tails, one of each — so each has probability $\frac13$." In fact "one of each" happens in two ways, HT and TH, so it has probability $\frac24 = \frac12$. **Always split the experiment into outcomes that are truly equally likely** — usually by imagining that identical dice or coins are different colours.
:::

::: example Three dice and a famous question {#ex-three-dice}
Three dice are rolled. Which is more likely: a total of $9$ or a total of $10$?
::: solution
**Idea:** count ordered results, not sets of numbers.

Both totals can be made from six sets of three numbers: $9 = 1{+}2{+}6 = 1{+}3{+}5 = 1{+}4{+}4 = 2{+}2{+}5 = 2{+}3{+}4 = 3{+}3{+}3$ and $10 = 1{+}3{+}6 = 1{+}4{+}5 = 2{+}2{+}6 = 2{+}3{+}5 = 2{+}4{+}4 = 3{+}3{+}4$. That makes it look like a tie. But sets are not equally likely! A set of three different numbers, like $\{1, 2, 6\}$, can come up in $3! = 6$ orders; a set with two equal numbers, like $\{1, 4, 4\}$, in $3$ orders; and $\{3, 3, 3\}$ in only $1$.

- Total $9$: three sets with all numbers different ($3 \times 6 = 18$), two sets with a pair ($2 \times 3 = 6$), one triple ($1$). That is $25$ ordered results.
- Total $10$: three sets with all different ($18$), three sets with a pair ($9$), no triple. That is $27$.

Out of $6^3 = 216$ equally likely results, $P(9) = \frac{25}{216}$ and $P(10) = \frac{27}{216}$. So $10$ is slightly more likely.
:::
:::

## The complement and the birthday problem

::: theorem The complement rule {#thm-complement}
For any event $A$, $P(\text{not } A) = 1 - P(A)$.
:::

::: proof
With $N$ equally likely outcomes, if $a$ of them are in $A$, the other $N - a$ are not. So $P(\text{not } A) = \frac{N - a}{N} = 1 - \frac{a}{N} = 1 - P(A)$. This is complementary counting from [[olympiad-combinatorics-1/counting-techniques]], divided by $N$.
:::

As in counting, the signal is **at least one**: its complement "none" is usually easy.

::: example At least one six {#ex-six}
A die is rolled $4$ times. What is the probability of at least one six?
::: solution
**Idea:** the complement of "at least one six" is "no six at all".

There are $6^4 = 1296$ equally likely sequences of four rolls, and $5^4 = 625$ of them contain no six. So

$$
P(\text{at least one six}) = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0.518.
$$

Slightly better than an even chance. (A tempting wrong answer is $4 \times \frac16 = \frac23$: it counts sequences with two or more sixes more than once. With $7$ rolls this method would give $\frac76$, which is more than $1$ — an impossible probability.)
:::
:::

::: example The birthday problem {#ex-birthday}
Ignoring 29 February and assuming the $365$ birthdays are equally likely, find the probability that in a group of $23$ people at least two share a birthday.
::: solution
**Idea:** complement: count the ways for all $23$ birthdays to be different.

List the people in some order. Their birthdays form a sequence of $23$ days, with $365^{23}$ equally likely possibilities. In how many are all the birthdays different? The first person's birthday can be any of $365$ days, the second's any of the other $364$, the third's any of $363$, …, the $23$rd's any of $365 - 22 = 343$. So

$$
P(\text{all different}) = \frac{365 \times 364 \times \cdots \times 343}{365^{23}} = \frac{365}{365} \cdot \frac{364}{365} \cdots \frac{343}{365} \approx 0.493,
$$

and $P(\text{some shared birthday}) \approx 1 - 0.493 = 0.507$, just more than a half. With $22$ people it is about $0.476$, so $23$ is the smallest group for which a shared birthday is more likely than not.
:::
:::

Why is it so surprising? Because we think about *our own* birthday: the chance that someone among $22$ others shares *yours* is only about $6\%$. But among $23$ people there are $\binom{23}{2} = 253$ **pairs**, and each pair is a chance for a match.

::: quiz
Three coins are tossed. What is the probability of getting at least one head?
- [ ] $\frac12$
- [ ] $\frac34$
- [x] $\frac78$
- [ ] $\frac38$
::: solution
The only one of the $2^3 = 8$ equally likely results with no head is TTT, so the probability is $1 - \frac18 = \frac78$.
:::
:::

## A famous puzzle: three doors

::: example The game show {#ex-doors}
In a game show there are three closed doors. Behind one is a prize; behind the other two, nothing. You choose a door. The host, who knows where the prize is, then opens one of the **other two** doors, always choosing one with nothing behind it (if both are empty, he picks either). He then offers you the chance to switch to the remaining closed door. Should you switch?
::: solution
**Idea:** the host's choice depends on where the prize is, so think about what your first choice was, not about the two doors that are left.

Your first choice hides the prize with probability $\frac13$. Look at the two cases:

- *Your first door has the prize* (probability $\frac13$). Then switching loses.
- *Your first door is empty* (probability $\frac23$). The prize is behind one of the other two doors, and the host must open the empty one — so the remaining closed door **is** the prize door. Switching wins.

So switching wins with probability $\frac23$, and sticking only with $\frac13$. You should switch.

Many people (including some mathematicians) first argue "two doors are left, so it is $\frac12$ each". The flaw: the two remaining doors are not equally likely, because the host's action is not random — he never opens the prize door, and if your door is empty he has no choice at all. Imagine $100$ doors, where you pick one and the host then opens $98$ empty ones: few people would stick with their first choice.
:::
:::

::: intuition Simulate when in doubt
When a probability answer looks wrong, check it by experiment: play the game many times — with cards, with dice, or on a computer — and count. The proportion of wins settles down near the true probability as the number of games grows (the law of large numbers). A simulation never replaces a proof, but it catches mistakes, and it settles arguments about doors very quickly.
:::

::: widget montecarlo
mode: pi
n: 1000
caption: A different kind of probability puzzle. Random points are dropped in a square of side $2$; the probability that a point lands in the circle inside it is $\frac{\pi}{4}$ (area of circle over area of square). So $4 \times$ (fraction of points inside) estimates $\pi$. Increase $n$ and watch the estimate settle down — slowly.
:::

## Expected value

What do you get, on average, when you roll a die? Each of $1, 2, \dots, 6$ comes up about a sixth of the time in the long run, so the long-run average is $\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3.5$ — a number that never comes up on any single roll.

::: definition Expected value {#def-expect}
Suppose a random quantity $X$ takes the values $x_1, x_2, \dots, x_k$ with probabilities $p_1, p_2, \dots, p_k$ (which add up to $1$). Its **expected value** is

$$
E(X) = x_1 p_1 + x_2 p_2 + \dots + x_k p_k.
$$ {#eq-expect}

When there are $N$ equally likely outcomes, this is the same as the **average** of $X$ over all $N$ outcomes.
:::

::: widget lln
experiment: die
trials: 2000
runs: 5
caption: Five people each roll a die $2000$ times and keep a running average of their rolls. The averages wobble at first, then all settle down near the expected value $3.5$. Try a coin (heads $= 1$, tails $= 0$): the averages settle near $0.5$.
:::

::: example A fair price {#ex-fair}
A game costs $£2$ to play. You roll two dice; if they show a double, you win $£10$, and otherwise nothing. On average, do you win or lose, and how much per game?
::: solution
**Idea:** expected winnings minus the cost.

There are $6$ doubles among the $36$ results, so $P(\text{double}) = \frac16$. Expected prize: $£10 \times \frac16 + £0 \times \frac56 = £\frac{10}{6} \approx £1.67$. So on average you lose about $£2 - £1.67 = £0.33$, that is about $33$p per game. Over $600$ games you would expect to pay $£1200$ and win about $100$ prizes of $£10$, a loss of about $£200$.
:::
:::

The most useful fact about expected values is that they **add**.

::: theorem Linearity of expectation {#thm-linear}
For any two random quantities $X$ and $Y$ in the same experiment, $E(X + Y) = E(X) + E(Y)$. The same holds for sums of more quantities. This is true **even if $X$ and $Y$ depend on each other**.
:::

::: proof
We prove it when the experiment has $N$ equally likely outcomes $\omega_1, \dots, \omega_N$ (the general case is the same with weights). By [[#def-expect]], the expected value is the average over the outcomes, so

$$
E(X + Y) = \frac{1}{N}\sum_{i = 1}^{N}\big(X(\omega_i) + Y(\omega_i)\big) = \frac1N\sum_{i = 1}^{N} X(\omega_i) + \frac1N\sum_{i = 1}^{N} Y(\omega_i) = E(X) + E(Y).
$$

Nothing in this calculation used any connection (or lack of one) between $X$ and $Y$. For three or more quantities, apply the rule again: $E(X + Y + Z) = E(X + Y) + E(Z)$.
:::

The trick for using it: to find the expected **number** of something, write the number as a sum of **indicators** — quantities that are $1$ if one particular thing happens and $0$ if not. An indicator's expected value is just the probability of its thing: $1 \times p + 0 \times (1 - p) = p$.

::: example Letters in the wrong envelopes {#ex-envelopes}
A secretary puts $10$ letters into their $10$ addressed envelopes completely at random, one letter in each envelope. On average, how many letters go into the right envelope?
::: solution
**Idea:** write the number of correct letters as a sum of $10$ indicators and use [[#thm-linear]].

Let $X_i = 1$ if letter $i$ goes into its own envelope and $X_i = 0$ otherwise. The number of correct letters is $X = X_1 + X_2 + \dots + X_{10}$. Letter $i$ is equally likely to go into any of the $10$ envelopes, so $P(X_i = 1) = \frac{1}{10}$ and $E(X_i) = \frac{1}{10}$. By linearity,

$$
E(X) = E(X_1) + \dots + E(X_{10}) = 10 \times \frac{1}{10} = 1.
$$

On average exactly one letter is in the right envelope — and the answer is $1$ for any number of letters. Notice that the $X_i$ depend on each other strongly (if nine letters are right, so is the tenth), and yet linearity does not care. Trying to find the probability of each possible number of correct letters would be much harder.
:::
:::

::: remark Waiting for a six
How many rolls of a die do you need, on average, to get the first six? Call the answer $E$. Roll once. With probability $\frac16$ it is a six, and you needed $1$ roll. With probability $\frac56$ it is not, and you are back where you started, having used $1$ roll: on average $1 + E$ rolls in all. So $E = \frac16 \cdot 1 + \frac56 (1 + E)$, which gives $\frac16 E = 1$, so $E = 6$. In general, if something has probability $p$ on each try, you wait $\frac1p$ tries on average.
:::

::: quiz
A coin is tossed $20$ times. What is the expected number of heads?
- [ ] $5$
- [x] $10$
- [ ] $20$
- [ ] It cannot be found without listing all sequences
::: solution
Each toss is a head with probability $\frac12$, so by linearity the expected number of heads is $20 \times \frac12 = 10$.
:::
:::

::: history
Gerolamo Cardano wrote a book on games of chance in the sixteenth century, which was published only in 1663, long after his death. Galileo Galilei explained, in a short note, why three dice give a total of $10$ more often than a total of $9$ — the puzzle of [[#ex-three-dice]]. In 1654 Blaise Pascal and Pierre de Fermat, in a famous exchange of letters, solved the problem of how to divide the stakes of an unfinished game fairly, and their methods began probability theory. Three years later Christiaan Huygens published the first printed book on probability, built around what we now call expected value.
:::

## Where this leads

Probability is developed further in [[probability-and-statistics/experimental-probability]] and, with distributions and statistics, in [[statistical-inference]]. The counting methods here — complements, arrangements, letters in envelopes — lead to [[olympiad-combinatorics-2/inclusion-exclusion]], where the exact probability that **no** letter is in the right envelope is found (it is very close to $\frac{1}{e} \approx 0.37$). Expected value is a powerful tool of proof in more advanced combinatorics: if the average of something is large, some case must be at least that large — a probabilistic cousin of the [[olympiad-combinatorics-1/pigeonhole-principle]].

::: summary
- With $N$ equally likely outcomes, $P(A) = \frac{\text{outcomes in } A}{N}$ ([[#def-prob]]). Make sure the outcomes really are equally likely: treat identical dice and coins as different.
- **Complement** ([[#thm-complement]]): $P(\text{at least one}) = 1 - P(\text{none})$. Adding probabilities of overlapping events overcounts.
- In the birthday problem, $23$ people are enough for a better-than-even chance of a shared birthday, because there are $253$ pairs.
- When someone with knowledge makes a choice (the game-show host), think about the cases carefully: switching doors wins with probability $\frac23$.
- **Expected value** is the long-run average: $E(X) = \sum x_i p_i$ ([[#def-expect]]).
- **Linearity** ([[#thm-linear]]): $E(X + Y) = E(X) + E(Y)$, even for dependent quantities. Count expected numbers with indicators.
:::

## Exercises

::: exercise A total of 10 {level=1 check="1/12"}
Two dice are rolled. What is the probability that the total is $10$?
::: solution
The pairs are $(4, 6), (5, 5), (6, 4)$: $3$ of the $36$ equally likely results. So $\frac{3}{36} = \frac{1}{12}$.
:::
:::

::: exercise Pay to play {level=1 check="50"}
You pay $£4$ to roll a die and win as many pounds as the number shown. On average, how many pence do you lose per game?
::: solution
The expected win is $\frac{1 + 2 + \dots + 6}{6} = £3.50$, so you lose $£4 - £3.50 = £0.50$, that is $50$p, per game on average.
:::
:::

::: exercise Matching socks {level=2 check="7/15"}
A drawer holds $4$ red and $6$ blue socks. Two socks are taken out at random. What is the probability that they are the same colour?
::: solution
**Idea:** count unordered pairs, both for the event and for the total.

There are $\binom{10}{2} = 45$ equally likely pairs. Two red: $\binom42 = 6$; two blue: $\binom62 = 15$. So $P = \frac{6 + 15}{45} = \frac{21}{45} = \frac{7}{15}$.
:::
:::

::: exercise Birthday months {level=2 check="17/72"}
Three people are chosen at random. Assuming each of the $12$ months is equally likely to be a person's birthday month, what is the probability that at least two of them were born in the same month?
::: solution
**Idea:** complement, as in [[#ex-birthday]].

$P(\text{all different}) = \frac{12 \times 11 \times 10}{12^3} = \frac{1320}{1728} = \frac{55}{72}$. So $P(\text{at least two the same}) = 1 - \frac{55}{72} = \frac{17}{72}$.
:::
:::

::: exercise Going up {level=2 check="5/54"}
Three dice are rolled one after another. What is the probability that each number shown is larger than the one before?
::: solution
**Idea:** a strictly increasing result is fixed by the *set* of three different numbers.

For any $3$ different numbers there is exactly one increasing order, so the increasing results match the $\binom63 = 20$ sets of three different numbers. Out of $6^3 = 216$ results, $P = \frac{20}{216} = \frac{5}{54}$.
:::
:::

::: exercise Hats in a cloakroom {level=3 check="1"}
Five people leave their hats in a cloakroom, and the hats are handed back completely at random. What is the expected number of people who get their own hat back?
::: solution
**Idea:** indicators and linearity, exactly as in [[#ex-envelopes]].

Each person gets their own hat with probability $\frac15$. Adding the five indicators, the expected number is $5 \times \frac15 = 1$.
:::
:::

::: exercise Waiting for a six {level=3 check="6"}
Show that the expected number of rolls of a die needed to get the first six is $6$, without using the equation in the remark: use the fact that the expected number of rolls equals $1 + P(\text{at least } 2 \text{ rolls needed}) + P(\text{at least } 3 \text{ rolls needed}) + \cdots$.
::: hint
At least $k + 1$ rolls are needed exactly when the first $k$ rolls are not sixes.
:::
::: solution
**Idea:** the number of rolls $T$ is a sum of indicators: $T = 1 + I_2 + I_3 + \cdots$, where $I_k = 1$ if at least $k$ rolls are needed. (If $T = 3$, then $I_2 = I_3 = 1$ and the rest are $0$, so the sum is $3$.) By linearity, $E(T) = 1 + P(T \ge 2) + P(T \ge 3) + \cdots$.

At least $k + 1$ rolls are needed exactly when the first $k$ rolls are all not sixes, which has probability $\left(\frac56\right)^k$. So

$$
E(T) = 1 + \frac56 + \left(\frac56\right)^2 + \left(\frac56\right)^3 + \cdots = \frac{1}{1 - \frac56} = 6,
$$

by the sum of a geometric series that goes on for ever (its partial sums get as close to $6$ as we like).
:::
:::

::: exercise Two heads in a row {level=3 check="9/4"}
A coin is tossed $10$ times. A "double" is a pair of neighbouring tosses that are both heads (so HHH contains two doubles). What is the expected number of doubles?
::: hint
There are $9$ pairs of neighbouring tosses. Use an indicator for each.
:::
::: solution
**Idea:** linearity with $9$ indicators, one for each neighbouring pair.

For $i = 1, \dots, 9$, let $X_i = 1$ if tosses $i$ and $i + 1$ are both heads. $P(X_i = 1) = \frac12 \times \frac12 = \frac14$. The number of doubles is $X_1 + \dots + X_9$, so its expected value is $9 \times \frac14 = \frac94$. The indicators overlap (tosses $1$–$2$ and $2$–$3$ share toss $2$), but linearity does not mind.
:::
:::

A screening test for a rare illness is $95\%$ accurate: it gives a positive result for $95\%$ of people who have the illness and a negative result for $95\%$ of people who do not. You test positive. How likely is it that you have the illness? Most people — including, in surveys, many doctors — answer "about $95\%$". If the illness affects $1$ person in $100$, the true answer is about $16\%$.

The gap between those two numbers is the subject of this lesson. The probability of an event can change once you know that another event has happened, and the probability of $A$ given $B$ is not the same as the probability of $B$ given $A$. You will learn to organise problems with tree diagrams, two-way tables and Venn diagrams, to calculate **conditional probabilities**, to decide whether two events are **independent**, and to reverse a tree diagram so that the screening test puzzle becomes a routine calculation.

## Tree diagrams {#sec-trees}

When an experiment happens in stages — two cards drawn one after the other, a test taken by a person who may or may not be ill — a **tree diagram** shows every route through the stages. Each stage is a set of branches, each branch is labelled with its probability, and the branches leaving any one point add up to $1$.

Take a bag with $5$ red and $3$ blue counters. Draw one counter, do **not** put it back, and draw a second. The first draw is red with probability $\frac{5}{8}$. If it was red, the bag now holds $4$ red and $3$ blue, so the second draw is red with probability $\frac{4}{7}$; if the first was blue, the bag holds $5$ red and $2$ blue, and the second is red with probability $\frac{5}{7}$. The probabilities on the second set of branches depend on which branch you came along.

| first | second | probability of the route |
|---|---|---|
| red $\frac{5}{8}$ | red $\frac{4}{7}$ | $\frac{5}{8} \times \frac{4}{7} = \frac{20}{56}$ |
| red $\frac{5}{8}$ | blue $\frac{3}{7}$ | $\frac{5}{8} \times \frac{3}{7} = \frac{15}{56}$ |
| blue $\frac{3}{8}$ | red $\frac{5}{7}$ | $\frac{3}{8} \times \frac{5}{7} = \frac{15}{56}$ |
| blue $\frac{3}{8}$ | blue $\frac{2}{7}$ | $\frac{3}{8} \times \frac{2}{7} = \frac{6}{56}$ |

The four routes are the four possible outcomes, and their probabilities add up to $\frac{56}{56} = 1$. Two rules do all the work: **multiply along a route** to find the probability of that route, and **add the routes** that make up an event. Why multiplication is right is the content of [[#thm-mult]] below.

::: example Drawing without replacement {#ex-counters}
For the bag of $5$ red and $3$ blue counters, two drawn without replacement, find

(a) the probability that both counters are the same colour;

(b) the probability that at least one counter is blue.
::: solution
(a) "Same colour" is made of two routes, red–red and blue–blue:

$$
\Prob(\text{same}) = \frac{20}{56} + \frac{6}{56} = \frac{26}{56} = \frac{13}{28}.
$$

(b) "At least one blue" is every route except red–red, so it is quicker to use the complement:

$$
\Prob(\text{at least one blue}) = 1 - \Prob(\text{both red}) = 1 - \frac{20}{56} = \frac{36}{56} = \frac{9}{14}.
$$

As a check, the three routes with a blue counter give $\frac{15 + 15 + 6}{56} = \frac{36}{56}$.
:::
:::

::: warning With or without replacement?
Read carefully whether the first item is put back. **With replacement**, the bag is the same for every draw and the second set of branches repeats the first. **Without replacement**, both the numerator and the denominator change: after a red counter is taken from $5$ red and $3$ blue, there are $7$ counters left, not $8$. Using $\frac{5}{8} \times \frac{5}{8}$ for "both red without replacement" is one of the most common exam errors.
:::

## Conditional probability {#sec-conditional}

The second set of branches in the tree held probabilities *given* what happened first: "the second counter is red, given that the first was red" has probability $\frac{4}{7}$. Probabilities of this kind have their own notation and their own formula.

::: definition Conditional probability {#def-conditional}
Let $A$ and $B$ be events with $\Prob(B) > 0$. The **conditional probability of $A$ given $B$** is

$$
\Prob(A \mid B) = \frac{\Prob(A \cap B)}{\Prob(B)}.
$$ {#eq-conditional}

It is the probability that $A$ happens when we know that $B$ has happened. The vertical bar is read "given".
:::

The formula comes from shrinking the sample space. Once we know that $B$ has happened, every outcome outside $B$ is ruled out; $B$ becomes the new "everything". The outcomes where $A$ also happens are those in $A \cap B$, and their share of $B$ is $\Prob(A \cap B) / \Prob(B)$. With equally likely outcomes this is a ratio of counts:

$$
\Prob(A \mid B) = \frac{n(A \cap B)}{n(B)}.
$$

::: widget venn
sets: 2
expr: A & B
labels: A; B
caption: Given $B$, only the circle $B$ is left: it becomes the whole sample space. $\Prob(A \mid B)$ is the share of $B$ taken up by the shaded overlap $A \cap B$. Type `B` to shade the new sample space and compare it with `A & B`. Then type `A` and ask yourself why $\Prob(A)$ is the share of the whole rectangle that $A$ takes up — a different question.
:::

::: example Conditional probability from a two-way table {#ex-table}
In a sixth form of $200$ students, $90$ study maths, $60$ study physics, and $40$ study both. A student is chosen at random.

(a) Find the probability that the student studies physics, given that they study maths.

(b) Find the probability that the student studies maths, given that they study physics.
::: solution
Complete a two-way table first ($M$ = maths, $P$ = physics):

| | $P$ | not $P$ | total |
|---|---|---|---|
| $M$ | $40$ | $50$ | $90$ |
| not $M$ | $20$ | $90$ | $110$ |
| total | $60$ | $140$ | $200$ |

(a) Given maths, only the $90$ maths students count. Of them, $40$ study physics:

$$
\Prob(P \mid M) = \frac{40}{90} = \frac{4}{9}.
$$

With the formula: $\Prob(P \mid M) = \dfrac{40/200}{90/200} = \dfrac{40}{90}$, the same.

(b) Given physics, only the $60$ physics students count:

$$
\Prob(M \mid P) = \frac{40}{60} = \frac{2}{3}.
$$

The two answers are different: $\Prob(P \mid M) \ne \Prob(M \mid P)$.
:::
:::

::: quiz
A fair die is rolled. Given that the score is even, what is the probability that it is greater than $3$?
- [ ] $\frac{1}{2}$
- [x] $\frac{2}{3}$
- [ ] $\frac{1}{3}$
- [ ] $\frac{1}{6}$
::: solution
Given "even", the possible scores are $2, 4, 6$. Two of them, $4$ and $6$, are greater than $3$. So the probability is $\frac{2}{3}$.
:::
:::

Rearranging the definition gives the rule we used along each route of a tree diagram.

::: theorem The multiplication rule {#thm-mult}
For any events $A$ and $B$ with $\Prob(A) > 0$,

$$
\Prob(A \cap B) = \Prob(A) \times \Prob(B \mid A).
$$ {#eq-mult}
:::

::: proof
By [[#eq-conditional]] with the roles of the letters exchanged, $\Prob(B \mid A) = \dfrac{\Prob(B \cap A)}{\Prob(A)}$. Multiply both sides by $\Prob(A)$ and use $B \cap A = A \cap B$.

In terms of frequencies: in a long run of $N$ trials, $A$ happens about $N\Prob(A)$ times, and on about a fraction $\Prob(B \mid A)$ of *those* occasions $B$ happens too, so both happen about $N \Prob(A) \Prob(B \mid A)$ times. That is why we multiply along a route: the first branch picks out a fraction of all trials, and the second branch a fraction of that fraction.
:::

::: warning $\Prob(A \mid B)$ is not $\Prob(B \mid A)$
"The probability that a person who has the illness tests positive" and "the probability that a person who tests positive has the illness" are different numbers, as the opening puzzle shows. Swapping them is called the **fallacy of the transposed conditional**; in courtrooms it is known as the *prosecutor's fallacy* ("only $1$ innocent person in a million would match this evidence, so the defendant is a million to one guilty" — wrong). Always say in words which event is given.
:::

## Independent events {#sec-independent}

Sometimes knowing that $B$ has happened makes no difference to the chance of $A$. A coin knows nothing of a die rolled next to it.

::: definition Independent events {#def-independent}
Events $A$ and $B$ are **independent** if

$$
\Prob(A \cap B) = \Prob(A) \times \Prob(B).
$$ {#eq-independent}
:::

This product form is the official definition because it is symmetric in $A$ and $B$ and works even when a probability is $0$. The next rule shows that it says exactly what we want.

::: theorem Independence means the condition changes nothing {#thm-indep}
If $\Prob(B) > 0$, then $A$ and $B$ are independent if and only if $\Prob(A \mid B) = \Prob(A)$.
:::

::: proof
Suppose $A$ and $B$ are independent. Then

$$
\Prob(A \mid B) = \frac{\Prob(A \cap B)}{\Prob(B)} = \frac{\Prob(A)\Prob(B)}{\Prob(B)} = \Prob(A).
$$

Conversely, suppose $\Prob(A \mid B) = \Prob(A)$. By the definition of conditional probability, $\Prob(A \cap B) = \Prob(B)\Prob(A \mid B) = \Prob(B)\Prob(A)$, which is [[#eq-independent]].
:::

For independent events the tree diagram is simple: the second set of branches is the same on every route. Drawing **with** replacement makes the draws independent; drawing **without** replacement does not.

::: example Testing for independence {#ex-independence}
(a) For the sixth form of [[#ex-table]], are "studies maths" and "studies physics" independent?

(b) Events $A$ and $B$ have $\Prob(A) = 0.4$, $\Prob(B) = 0.5$ and $\Prob(A \cup B) = 0.7$. Are $A$ and $B$ independent?
::: solution
(a) $\Prob(M) = \frac{90}{200} = 0.45$, $\Prob(P) = \frac{60}{200} = 0.3$, so $\Prob(M)\Prob(P) = 0.135$. But $\Prob(M \cap P) = \frac{40}{200} = 0.2$. Since $0.2 \ne 0.135$, the events are **not** independent. Equivalently, $\Prob(P \mid M) = \frac{4}{9} \approx 0.444$ is larger than $\Prob(P) = 0.3$: maths students are more likely than average to take physics.

(b) The addition rule $\Prob(A \cup B) = \Prob(A) + \Prob(B) - \Prob(A \cap B)$ (see [[probability-and-statistics/venn-diagrams-and-sets]]) gives

$$
\Prob(A \cap B) = 0.4 + 0.5 - 0.7 = 0.2.
$$

And $\Prob(A)\Prob(B) = 0.4 \times 0.5 = 0.2$. These are equal, so $A$ and $B$ **are** independent.
:::
:::

For several independent events, the multiplication goes on: $\Prob(A \cap B \cap C) = \Prob(A)\Prob(B)\Prob(C)$, and so on for any number of events, each with no influence on the others. Together with the complement this answers a whole family of questions of the form "at least one".

::: example At least one six {#ex-at-least-one}
A fair die is rolled $4$ times.

(a) Find the probability of getting at least one six.

(b) How many rolls are needed for the probability of at least one six to exceed $0.9$?
::: solution
(a) The rolls are independent. "At least one six" is the complement of "no sixes", and

$$
\Prob(\text{no sixes in 4 rolls}) = \left(\frac{5}{6}\right)^4 = \frac{625}{1296} \approx 0.482,
$$

so $\Prob(\text{at least one six}) = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0.518$. A bet on a six in four rolls is slightly better than even.

(b) With $n$ rolls we need $1 - \left(\frac{5}{6}\right)^n > 0.9$, that is $\left(\frac{5}{6}\right)^n < 0.1$. Taking logarithms (see [[exponentials-and-logarithms/exponential-equations]]), $n \ln\frac{5}{6} < \ln 0.1$; since $\ln\frac{5}{6}$ is negative, dividing by it reverses the inequality:

$$
n > \frac{\ln 0.1}{\ln (5/6)} \approx 12.6.
$$

So $13$ rolls are needed. Check: $\left(\frac{5}{6}\right)^{12} \approx 0.112$ is too big, and $\left(\frac{5}{6}\right)^{13} \approx 0.093$ is below $0.1$.
:::
:::

::: quiz
Events $A$ and $B$ are mutually exclusive, with $\Prob(A) = 0.3$ and $\Prob(B) = 0.4$. Are they independent?
- [ ] Yes, because they cannot affect each other
- [x] No, because $\Prob(A \cap B) = 0$ but $\Prob(A)\Prob(B) = 0.12$
- [ ] It depends on $\Prob(A \cup B)$
::: solution
Mutually exclusive means $A \cap B$ is empty, so $\Prob(A \cap B) = 0 \ne 0.12$. In fact they are strongly dependent: if $B$ happens, $A$ certainly does not, so $\Prob(A \mid B) = 0$, not $0.3$. "Mutually exclusive" and "independent" are different ideas, and for events with positive probabilities they can never both hold.
:::
:::

## Reversing a tree diagram {#sec-reversing}

Tree diagrams are drawn in the order in which things happen — or in the order in which the probabilities are known. A medical test is described by $\Prob(\text{positive} \mid \text{ill})$, because that is what the manufacturer measures. A patient wants $\Prob(\text{ill} \mid \text{positive})$. Getting from one to the other is a matter of adding routes and then dividing.

::: theorem Total probability and Bayes' theorem {#thm-bayes}
Let $A$ be an event with $0 < \Prob(A) < 1$, and $A'$ its complement. For any event $B$,

$$
\Prob(B) = \Prob(A)\Prob(B \mid A) + \Prob(A')\Prob(B \mid A'),
$$ {#eq-total}

and, if $\Prob(B) > 0$,

$$
\Prob(A \mid B) = \frac{\Prob(A)\Prob(B \mid A)}{\Prob(A)\Prob(B \mid A) + \Prob(A')\Prob(B \mid A')}.
$$ {#eq-bayes}
:::

::: proof
Every outcome in $B$ is either in $A$ or in $A'$, and not both, so $B$ splits into the two mutually exclusive events $A \cap B$ and $A' \cap B$. Hence $\Prob(B) = \Prob(A \cap B) + \Prob(A' \cap B)$, and [[#thm-mult]] turns each term into a product, giving [[#eq-total]]. These are the two routes through the tree that end in $B$.

For [[#eq-bayes]], the definition gives $\Prob(A \mid B) = \Prob(A \cap B)/\Prob(B)$. Write the numerator as $\Prob(A)\Prob(B \mid A)$ by [[#thm-mult]] and the denominator using [[#eq-total]].
:::

In words: $\Prob(A \mid B)$ is the probability of the route through $A$ that ends in $B$, divided by the total probability of all routes that end in $B$.

::: example The screening test {#ex-screening}
An illness affects $1\%$ of a population. A test gives a positive result for $95\%$ of people with the illness and for $5\%$ of people without it. A person chosen at random tests positive. Find the probability that they have the illness.
::: solution
Let $D$ = "has the illness" and $T$ = "tests positive". We know $\Prob(D) = 0.01$, $\Prob(T \mid D) = 0.95$ and $\Prob(T \mid D') = 0.05$, and $\Prob(D') = 0.99$.

The two routes ending in a positive test:

$$
\begin{aligned}
\Prob(D \cap T) &= 0.01 \times 0.95 = 0.0095, \\
\Prob(D' \cap T) &= 0.99 \times 0.05 = 0.0495.
\end{aligned}
$$

So $\Prob(T) = 0.0095 + 0.0495 = 0.059$, and

$$
\Prob(D \mid T) = \frac{0.0095}{0.059} \approx 0.161.
$$

Only about $16\%$ of people who test positive have the illness.
:::
:::

::: intuition Count people, not probabilities
Imagine $10\,000$ people. About $100$ have the illness, and $95$ of them test positive. The other $9900$ are healthy, and $5\%$ of them — $495$ people — also test positive. So $95 + 495 = 590$ people test positive, and only $95$ of them are ill: $\frac{95}{590} \approx 16\%$. The false positives win because there are so many more healthy people to produce them. Counting a large imaginary group like this — using **natural frequencies** — is the clearest way to explain such results to anyone.
:::

::: widget plot
f: a*x/(a*x + (1 - b)*(1 - x))
x: 0, 1
y: 0, 1
sliders: a=0.95:0.5:1:0.01; b=0.95:0.5:1:0.01
labels: $\Prob(D \mid T)$
points: 0.01, 0.161
caption: $\Prob(\text{ill} \mid \text{positive})$ against the proportion $x$ of people who are ill, for a test that is positive for a fraction $a$ of ill people and negative for a fraction $b$ of healthy people. The marked point is the screening example. Push $b$ up to $0.99$: fewer false positives make a positive result far more convincing. When the illness is rare, the false-positive rate matters more than anything else.
:::

::: example Late for school {#ex-late}
On a day when it rains, the probability that Sam is late for school is $0.4$; on a dry day it is $0.1$. The probability of rain on a given day is $0.3$.

(a) Find the probability that Sam is late on a given day.

(b) Sam was late on Monday. Find the probability that it rained on Monday.
::: solution
Let $R$ = "it rains" and $L$ = "Sam is late".

(a) By [[#eq-total]]:

$$
\Prob(L) = 0.3 \times 0.4 + 0.7 \times 0.1 = 0.12 + 0.07 = 0.19.
$$

(b) By [[#eq-bayes]]:

$$
\Prob(R \mid L) = \frac{0.12}{0.19} = \frac{12}{19} \approx 0.632.
$$

Knowing that Sam was late raises the probability of rain from $0.3$ to about $0.63$: lateness is evidence of rain.
:::
:::

::: application Spam filters and diagnosis
Bayes' theorem updates a probability in the light of evidence: start with $\Prob(A)$ (the **prior**), observe $B$, and finish with $\Prob(A \mid B)$ (the **posterior**). Email spam filters work this way: the probability that a message is spam is updated word by word according to how often each word appears in spam and in ordinary mail. Doctors use the same reasoning, often without the formula, when they order a second test after a surprising positive result — a second independent positive raises the posterior a long way.
:::

::: history Thomas Bayes and Richard Price
Thomas Bayes was an English minister with an interest in mathematics. His essay on how to reason from observed events back to their causes was found among his papers after his death and published by his friend Richard Price in $1763$. The general formula that now carries Bayes's name was developed further by Pierre-Simon Laplace in the following decades. The modern definition of conditional probability as $\Prob(A \cap B)/\Prob(B)$ became part of the axioms of probability set out by Andrey Kolmogorov in $1933$.
:::

## Where this leads {#sec-leads}

Independent repeated trials, each with the same probability of success, are the setting of [[statistical-inference/binomial-distribution]]: multiplying along the routes of a long tree diagram is exactly how the binomial formula is found. Conditional reasoning is also the heart of [[statistical-inference/hypothesis-testing]], where we calculate the probability of the data *given* a hypothesis — and must remember that this is not the probability of the hypothesis given the data.

::: summary
- On a **tree diagram**, multiply along a route and add the routes that make up an event; the branches from any point add up to $1$.
- **Without replacement**, the probabilities on later branches change; with replacement, they do not.
- **Conditional probability**: $\Prob(A \mid B) = \dfrac{\Prob(A \cap B)}{\Prob(B)}$ — the share of $B$ that is also in $A$.
- **Multiplication rule**: $\Prob(A \cap B) = \Prob(A)\Prob(B \mid A)$.
- $A$ and $B$ are **independent** when $\Prob(A \cap B) = \Prob(A)\Prob(B)$, equivalently $\Prob(A \mid B) = \Prob(A)$. Mutually exclusive events with positive probabilities are never independent.
- To reverse a tree, divide the route you want by the total of all routes ending in the observed event (Bayes' theorem). $\Prob(A \mid B)$ and $\Prob(B \mid A)$ can be very different.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-mult level=1 check="0.18"}
$\Prob(A) = 0.6$ and $\Prob(B \mid A) = 0.3$. Find $\Prob(A \cap B)$.
::: solution
By the multiplication rule, $\Prob(A \cap B) = \Prob(A)\Prob(B \mid A) = 0.6 \times 0.3 = 0.18$.
:::
:::

::: exercise {#exr-glasses level=1 check="1/6"}
A class has $12$ boys, of whom $5$ wear glasses, and $18$ girls, of whom $3$ wear glasses. A pupil is chosen at random. Find the probability that the pupil wears glasses, given that the pupil is a girl.
::: solution
Given "girl", only the $18$ girls count, and $3$ of them wear glasses: $\Prob(\text{glasses} \mid \text{girl}) = \frac{3}{18} = \frac{1}{6}$.
:::
:::

::: exercise {#exr-formula level=1 check="0.3"}
$\Prob(A \cap B) = 0.12$ and $\Prob(B) = 0.4$. Find $\Prob(A \mid B)$.
::: solution
$\Prob(A \mid B) = \dfrac{\Prob(A \cap B)}{\Prob(B)} = \dfrac{0.12}{0.4} = 0.3$.
:::
:::

::: exercise {#exr-different level=2 check="8/15"}
A bag contains $4$ green and $6$ yellow balls. Two balls are taken at random without replacement. Find the probability that they are different colours.
::: solution
Two routes give different colours:

$$
\Prob(GY) + \Prob(YG) = \frac{4}{10} \times \frac{6}{9} + \frac{6}{10} \times \frac{4}{9} = \frac{24}{90} + \frac{24}{90} = \frac{48}{90} = \frac{8}{15}.
$$
:::
:::

::: exercise {#exr-union level=2 check="0.65"}
$A$ and $B$ are independent events with $\Prob(A) = 0.3$ and $\Prob(B) = 0.5$. Find $\Prob(A \cup B)$.
::: solution
Independence gives $\Prob(A \cap B) = 0.3 \times 0.5 = 0.15$. Then

$$
\Prob(A \cup B) = 0.3 + 0.5 - 0.15 = 0.65.
$$
:::
:::

::: exercise {#exr-reverse-given level=2 check="0.2"}
$\Prob(A) = 0.5$, $\Prob(B) = 0.4$ and $\Prob(A \mid B) = 0.25$. Find $\Prob(B \mid A)$, and say whether $A$ and $B$ are independent.
::: solution
$\Prob(A \cap B) = \Prob(B)\Prob(A \mid B) = 0.4 \times 0.25 = 0.1$, so

$$
\Prob(B \mid A) = \frac{\Prob(A \cap B)}{\Prob(A)} = \frac{0.1}{0.5} = 0.2.
$$

They are not independent: $\Prob(A \mid B) = 0.25 \ne 0.5 = \Prob(A)$.
:::
:::

::: exercise {#exr-machines level=3 check="0.375"}
A factory has two machines. Machine $X$ makes $60\%$ of the items and $2\%$ of its items are faulty; machine $Y$ makes the rest and $5\%$ of its items are faulty. An item is chosen at random and found to be faulty. Find the probability that it was made by machine $X$.
::: hint
Draw a tree with the machine first and "faulty or not" second; then divide.
:::
::: solution
Let $F$ = "faulty". The routes ending in $F$ are

$$
\Prob(X \cap F) = 0.6 \times 0.02 = 0.012, \qquad \Prob(Y \cap F) = 0.4 \times 0.05 = 0.02.
$$

So $\Prob(F) = 0.032$ and

$$
\Prob(X \mid F) = \frac{0.012}{0.032} = 0.375.
$$

Machine $X$ makes most of the items but, being more reliable, only $37.5\%$ of the faulty ones.
:::
:::

::: exercise {#exr-complement-indep level=3}
Prove that if $A$ and $B$ are independent, then $A$ and $B'$ are also independent.
::: hint
$A$ splits into $A \cap B$ and $A \cap B'$.
:::
::: solution
The events $A \cap B$ and $A \cap B'$ are mutually exclusive and together make up $A$, so

$$
\Prob(A \cap B') = \Prob(A) - \Prob(A \cap B) = \Prob(A) - \Prob(A)\Prob(B) = \Prob(A)\big(1 - \Prob(B)\big) = \Prob(A)\Prob(B').
$$

This is the definition of independence for $A$ and $B'$. Informally: if knowing whether $B$ happened tells you nothing about $A$, then knowing that $B$ did *not* happen tells you nothing either.
:::
:::

::: exercise {#exr-first-six level=3 check="6/11"}
Amy and Ben take turns to roll a fair die, Amy first. The first person to roll a six wins. Find the probability that Amy wins.
::: hint
Amy wins on her first roll, or both miss and the game starts again from the beginning. Call the answer $p$ and write an equation for it.
:::
::: solution
Let $p = \Prob(\text{Amy wins})$. Either Amy rolls a six at once (probability $\frac{1}{6}$), or Amy and Ben both miss (probability $\frac{5}{6} \times \frac{5}{6} = \frac{25}{36}$), after which the game is exactly as at the start, so Amy then wins with probability $p$. Hence

$$
p = \frac{1}{6} + \frac{25}{36}p \quad\Rightarrow\quad \frac{11}{36}p = \frac{1}{6} \quad\Rightarrow\quad p = \frac{6}{11}.
$$

Going first is an advantage: $\frac{6}{11} \approx 0.545$.
:::
:::

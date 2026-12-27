A juice maker changes the fruit blend. Twelve judges each receive three coded cups. Two cups contain the same blend and the third contains the other one. Eight judges pick the odd cup. How surprising would this be if everyone were guessing?

## Ask one precise question {#section-1}

::: definition Triangle test {#triangle-1}
In a **triangle test**, the judge chooses the different member of a group of three. There are six possible orders, AAB, ABA, BAA, BBA, BAB and ABB. With twelve judges one can use each order twice, randomly assigning the sets to people.
:::

Label each cup with a neutral code. Give the judges equal volumes at the same temperature and hide any information that would reveal the answer. Decide whether the question concerns an overall difference or one particular sense. If a colour change is visible, an overall difference might be detected without tasting.

::: definition Guessing model {#triangle-2}
Suppose each judge chooses independently and uniformly among the three positions. Exactly one position is marked correct, so the probability of a correct guess is $1/3$. Let $X$ be the number correct among $n$ judges. Its expected value is $n/3$.
:::

::: example The expected count is only a centre {#ex-triangle-1}
How many correct answers are expected out of twelve? Is every higher count strong evidence?
::: solution
The mean is $12/3=4$. Guessing sometimes gives more than four and sometimes fewer. We need the frequency of counts as high as the one observed before judging its strength.
:::
:::

## Count the orange bars {#section-2}

::: theorem Upper tail of a binomial count {#triangle-3}
For $k$ observed correct choices, the chance of at least that many under independent guessing is the sum below. The term for $j$ describes exactly $j$ correct choices. Each bar in the diagram represents one such term.
:::

$$
\Pr(X\ge k)=\sum_{j=k}^{n}\binom{n}{j}\left(\frac13\right)^j\left(\frac23\right)^{n-j}.
$$

::: proof
A particular pattern of $j$ correct choices and $n-j$ incorrect choices has probability $(1/3)^j(2/3)^{n-j}$. There are $\binom nj$ ways to choose the successful judges. Different counts exclude one another, so their probabilities add.
:::

::: example Eight correct choices {#ex-triangle-2}
Find the probability of exactly eight correct and compare it with the probability of eight or more.
::: solution
The single term is $\binom{12}{8}2^4/3^{12}=7920/531441$, about 0.01490. Including nine through twelve raises the tail to about 0.01876. The latter is about 1.88% under the stated model.
:::
:::

::: widget triangle
panel: 12
right: 8
caption: Save the 12-person panel with eight correct. Lower correct choices to seven and follow the new orange bar. Then set the correct count to zero. The painted area now covers every possible outcome. Keep correct choices at or below the panel size.
:::

::: example Choose a rule before seeing the data {#ex-triangle-3}
Suppose a study uses an upper-tail cutoff of 0.05 and twelve judges. What is the smallest count that passes?
::: solution
Seven or more gives about 0.06645. Eight or more gives about 0.01876. The smallest qualifying count is eight. With discrete outcomes the attainable probabilities jump across the cutoff.
:::
:::

::: quiz
What is the correct interpretation of 0.01876?

- [ ] The probability that the juices are identical
- [x] The probability of eight or more correct under the guessing model
- [ ] The fraction who prefer the new juice
::: solution
The calculation assumes a model and asks how often it produces a result at least this high. It does not assign probabilities to the recipes.
:::
:::

## Write the conclusion a cook can use {#section-3}

::: example A useful report {#ex-triangle-4}
What should the juice maker record after eight correct picks?
::: solution
Report the sample preparation, coding, panel size, count and planned rule. The result provides evidence of a detectable difference under those conditions. To choose which blend to sell, run a separate preference study with relevant consumers.
:::
:::

::: warning
Judges who discuss answers or make repeated choices on the same samples may violate independence. Trying many comparisons and reporting only the smallest tail also changes the chance of a false alarm. A small panel that misses the cutoff cannot establish that two products are identical.
:::

::: history A standard for triangle testing (2021)
The third edition of ISO 4120 described a standard procedure for the triangle test in sensory analysis. A precise protocol helps different panels ask the same question.
:::

::: summary
- Give one odd sample among three.
- Balance orders and blind the coding.
- Under independent uniform guessing expect one third correct.
- Sum all counts at least as high as observed.
- Ask about liking separately.
:::

## Exercises {#exercises}

::: exercise {#try-triangle-1 level=1 check="6"}
How many possible sample orders use both A and B with one duplicated?
::: solution
Choose which blend is odd in two ways and where it stands in three. That gives six.
:::
:::

::: exercise {#try-triangle-2 level=1 check="5"}
How many correct picks are expected from fifteen independent guesses?
::: solution
Divide $15/3=5$.
:::
:::

::: exercise {#try-triangle-3 level=1 check="1"}
Give the probability of at least zero correct as a decimal.
::: solution
Every possible count qualifies, so the probability is one.
:::
:::

::: exercise {#try-triangle-4 level=2 check="0.04242"}
Read the tail for at least six correct among nine, rounded to five decimal places.
::: solution
Add terms six through nine or read the model to obtain 0.04242.
:::
:::

::: exercise {#try-triangle-5 level=2 check="0.01783"}
Find the probability of at least five of six correct to five decimal places.
::: solution
The five-correct term is $12/729$ and all six give $1/729$. Their sum is $13/729\approx0.01783$.
:::
:::

::: exercise {#try-triangle-6 level=2}
A panel of twelve returns seven correct. Does it pass the earlier 0.05 rule?
::: solution
The tail is about 0.06645, above the cutoff. Report the observed result and the uncertainty without declaring equality.
:::
:::

::: exercise {#try-triangle-7 level=3}
Derive a way to get the next bar from the current bar without a factorial calculation.
::: hint
Divide the term for $j+1$ by the term for $j$.
:::
::: solution
The binomial coefficients contribute $(n-j)/(j+1)$. The extra correct choice replaces an incorrect one, contributing $1/2$. Multiply the current probability by $(n-j)/(2(j+1))$, starting with $(2/3)^n$ at zero.
:::
:::

::: exercise {#try-triangle-8 level=3}
Six people each judge the same pair of products twice. Why might treating this as twelve independent choices exaggerate the evidence?
::: hint
Consider memory and differences between people.
:::
::: solution
The second response can depend on the first and on each person's sensitivity. Use independent first judgements for a simple binomial design or plan an analysis that accounts for repeated responses by each judge.
:::
:::

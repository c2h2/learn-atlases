A cook adds the same small amount of salt to two equal portions of broth. One broth started very lightly seasoned. The other already tasted salty. A panel readily spots a change in the first pair of samples and struggles with the second. What should go on the horizontal axis of a graph about this difference?

## Describe the change twice {#section-1}

::: definition Percentage point {#saltiness-1}
A **percentage point** is the difference between two percentages on the original scale. Going from 0.80% salt to 0.92% is an increase of 0.12 percentage points. These are final mixture concentrations. We need no assumption about spoon size.
:::

::: definition Relative increment {#saltiness-2}
Divide the increase $d$ in percentage points by the starting percentage $b$ to find the **relative increment** $r=d/b$. Use the same units in both numbers. A relative increment of 0.15 is a 15% increase over the starting concentration.
:::

::: example Same change on the label {#ex-saltiness-1}
Compare an increase of 0.12 points from 0.80% with the same increase from 0.40%.
::: solution
The first relative increment is $0.12/0.80=0.15$. The second is $0.12/0.40=0.30$. The second change is twice as large relative to its starting point, although both labels move by the same number of points.
:::
:::

## A panel that must choose {#section-2}

Imagine presenting two coded cups and asking which is saltier. Shuffle which side holds the stronger sample. Require one response even if the judge is unsure. Under uninformed guessing, each side is correct half the time on average. This is a two-alternative forced-choice task.

::: theorem An illustrative response curve {#saltiness-3}
For this simulated panel only, let $P$ be the probability of choosing the more concentrated sample. The curve starts at the guessing level and approaches one as the relative gap grows. A 15% relative increase is chosen to give 75% correct.
:::

$$
P(r)=1-\frac12\,2^{-(r/0.15)^2}.
$$

::: proof
At $r=0$ the exponential factor is one, giving $P=1/2$. Identical samples have no true saltier member, so the panel is scored against a randomly assigned label. At $r=0.15$ the factor is $1/2$ and $P=1-1/4=0.75$.
:::

::: example Find the marked point {#ex-saltiness-2}
For 0.8% broth with a 0.12 point increase, what should the orange dot show?
::: solution
The relative increment is 15%. The dot meets the 75% guide. Across 40 independent choices at this probability the expected number correct is $40\times0.75=30$. A single panel need not produce exactly 30.
:::
:::

::: widget saltiness
base: 0.8
change: 0.12
caption: Keep the increase fixed and save a base of 0.8%. Lower the base to 0.4%. The horizontal position of the orange dot stays put because the axis uses percentage points. Its height changes as the entire response curve changes.
:::

::: example A stronger relative cue {#ex-saltiness-3}
Compute the model response to a relative increase of 30%.
::: solution
The ratio $0.30/0.15$ is two. Its square is four. The remaining error probability is $0.5\times2^{-4}=1/32$. Thus the predicted correct rate is 96.875%.
:::
:::

::: quiz
Which question identifies a preference?

- [ ] Which cup contains more salt?
- [ ] Which cup seems saltier?
- [x] Which cup would you choose to drink?
::: solution
A judge can detect the stronger sample and prefer the milder one. Record the two responses separately.
:::
:::

## From a curve to a study {#section-3}

::: example Plan a comparison at a new baseline {#ex-saltiness-4}
Which point increase would target the same 75% reading from a base of 1.2%?
::: solution
Use the chosen relative increment, $1.2\times0.15=0.18$ percentage points. The new concentration would be 1.38%. This is a model prediction to compare with observations.
:::
:::

::: warning
This curve is invented for the exercise. It gives no universal salt threshold or dietary target. A real test would need matched presentation, independent judgements, responses at several differences and uncertainty around the fitted curve.
:::

::: history Recognition for olfaction research (2004)
The Nobel Prize in Physiology or Medicine recognised Buck and Axel for work on odour receptors and the organisation of the olfactory system.
:::

::: summary
- Subtract percentages to get a point difference.
- Divide by the starting value for relative change.
- Two balanced alternatives give a 50% guessing level.
- A threshold depends on the chosen performance criterion.
- Discrimination and liking require separate questions.
:::

## Exercises {#exercises}

::: exercise {#try-saltiness-1 level=1 check="0.1"}
Find the percentage point increase from 0.6% to 0.7%.
::: solution
Subtract $0.7-0.6=0.1$ percentage points.
:::
:::

::: exercise {#try-saltiness-2 level=1 check="20"}
An increase of 0.1 points from 0.5% is what relative percentage increase?
::: solution
Use $100\times0.1/0.5=20$.
:::
:::

::: exercise {#try-saltiness-3 level=1 check="50"}
What percentage correct would balanced blind guessing give on average in this task?
::: solution
One of two labels is scored correct. The expected percentage is 50%.
:::
:::

::: exercise {#try-saltiness-4 level=2 check="0.09"}
Find the point increase giving a 15% relative change at base 0.6%.
::: solution
Multiply $0.6\times0.15=0.09$ points.
:::
:::

::: exercise {#try-saltiness-5 level=2 check="1.15"}
Give the final concentration in percent after a 15% relative increase from 1%.
::: solution
Multiply $1\times1.15=1.15$.
:::
:::

::: exercise {#try-saltiness-6 level=2 check="18"}
In 24 independent choices at 75% correct, find the expected correct count.
::: solution
Multiply $24\times0.75=18$.
:::
:::

::: exercise {#try-saltiness-7 level=3}
Two pairs have the same 0.06 point increase at bases 0.4% and 0.8%. Which is easier for this simulated panel?
::: hint
Compute the two relative increments.
:::
::: solution
The first gives 15%, the second 7.5%. The first is predicted to give 75% correct and the second about 58%.
:::
:::

::: exercise {#try-saltiness-8 level=3}
A study always puts the saltier sample on the right. A judge always chooses the right cup. Why is the perfect score uninformative?
::: hint
Identify a cue other than taste.
:::
::: solution
Position alone predicts the assigned answer. Randomise and balance positions, hide the coding from the judge and repeat with fresh samples to separate a side habit from discrimination.
:::
:::

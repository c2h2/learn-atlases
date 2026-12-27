“I liked the longer one” is pleasant to hear and hard to act on. A screening becomes useful when a viewer can answer a question that separates two plausible readings. In *The Last Lamp* the useful distinction might be between the cart giving its light away and the tower pulling it out. Both readings predict a lit tower. Asking whether the tower lit up will miss the difference.

## Write the question before the cut {#section-1}

::: definition Screening hypothesis {#review-1}
A **screening hypothesis** predicts a difference between named versions on a defined response. For this exercise, version A is the approved cut and version B shortens D to 48 frames and extends F to 168. The letters A and B here label complete films. Use shot IDs only when describing the individual views inside them.
:::

Try the following neutral prompt after a single viewing. “What made the light move from one place to the other?” Keep the prompt constant. Do not show the title card, synopsis, director’s explanation or another person’s answer first. Record uncertainty as carefully as a confident reply.

::: definition Coding rule {#review-2}
A **coding rule** translates responses into a measurement. Count a response as evidence of recognised agency if it identifies the cart as initiating the release. Keep “unclear” and “other cause” separate in the notes even if both count as zero in the binary calculation. Decide in advance how to treat a missing response.
:::

::: example Classify three responses {#ex-review-1}
One viewer says the little cart sent the core up. Another says the glass lit itself. A third remembers the amber streak but cannot identify a cause. What is recorded?
::: solution
The first earns a one. The second earns a zero marked other cause. The third earns a zero marked unclear. Preserve the three descriptions. Two identical zeroes can call for different layout revisions.
:::
:::

## Make the comparison interpretable {#section-2}

The lab uses two illustrative groups of twenty first-time viewers. These are invented counts for learning the analysis. For an actual screening, allocate viewers independently to one version, randomise assignment if practical and keep the viewing conditions alike. Agree on a primary question before seeing any totals.

::: example Compare the initial counts {#ex-review-2}
Suppose 12 of 20 viewers identify the cart’s action in version A and 16 of 20 in version B. State the observed contrast in two ways.
::: solution
The rates are 60% and 80%. The absolute increase is 20 percentage points, four more responses at these group sizes. The relative increase is $0.20/0.60$, about 33%. Use the absolute difference and counts first to reveal how few people separate the values.
:::
:::

::: theorem Wilson interval for one response rate {#review-3}
For $k$ successes in $n$ independent trials with a common success probability, put $\hat p=k/n$ and $z=1.96$ for a nominal two-sided 95% interval. The interval below is a score-based approximation. Its two endpoints $p_-$ and $p_+$ describe uncertainty for one version under that sampling model. Compute the square root $h$ first.
:::

$$
\begin{gathered}h=\sqrt{\frac{\hat p(1-\hat p)}{n}+\frac{z^2}{4n^2}},\\[3pt] p_\pm=\frac{\hat p+z^2/(2n)\pm zh}{1+z^2/n}.\end{gathered}
$$

::: proof
For a candidate probability $p$, compare the observed proportion with $p$ using its proposed binomial variance. Keep values satisfying $n(\hat p-p)^2\le z^2p(1-p)$. Collect terms in $p$. The quadratic has leading coefficient $n+z^2$, linear coefficient $-2n\hat p-z^2$ and constant $n\hat p^2$. The two roots give the endpoints. Unlike a calculation using only the observed variance, this can retain uncertainty when all answers agree.
:::

::: widget review
a: 12
b: 16
caption: Save the 12 and 16 result. Change B by one response, then set B to 20. Watch how far its lower bound remains below 100%. Move A to zero to inspect the opposite endpoint. Each horizontal line describes a separate version.
:::

::: example How much does the experiment tell us? {#ex-review-3}
For the initial counts, read the intervals and decide whether to announce that the shorter hesitation caused better comprehension.
::: solution
Version A spans about 38.7% to 78.1% and B about 58.4% to 91.9%. These are broad ranges. The change to F also alters the ending. State the observed difference and keep the causal claim about D open. A direct interval for the contrast requires its own calculation.
:::
:::

::: warning
Separate interval overlap is an unreliable shortcut for testing a difference. A 95% confidence procedure concerns coverage across repeated samples under its assumptions. It offers no correction for a leading question, a group of friends who helped make the film or viewers discussing answers before recording them.
:::

## Turn observations into the next edit {#section-3}

::: example Isolate the decision {#ex-review-4}
How can the team test D more directly while keeping the rest of the event visible?
::: solution
Prepare two excerpts with the same start and the same local endpoint just after the landing in E. Change D alone. Allow the two excerpts to differ in duration and hide F. A fresh group can now answer about initiation without seeing the closing beam. Record the changed viewing task as a limitation.
:::
:::

::: application Write the screening memo
Give the exact version IDs, question, counts and conditions. Include two contrasting observations in the viewers’ language, then recommend one revision with a reason. State the result that would make you withdraw that revision in a second screening.
:::

::: history An interval with a history
Edwin B. Wilson introduced the score interval in 1927. The NIST handbook section [Confidence intervals for a proportion](https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm) discusses the construction and alternatives for binomial counts. Here its main teaching value is keeping tiny screening samples visible in the decision.
:::

::: quiz
All twenty viewers identify the giver. What follows?

- [ ] Everyone in the intended audience will do so
- [x] The observed rate is 100% and the interval still has width
- [ ] Uncertainty has disappeared
::: solution
Twenty observations leave room for a lower response rate in the underlying population.
:::
:::

::: summary
- State the question and coding rule first.
- Keep first-time viewing conditions comparable.
- Report counts, absolute differences and uncertainty.
- Separate a whole-cut preference from a claim about one shot.
:::

## Exercises {#exercises}

::: exercise {#try-review-1 level=1 check="60"}
Twelve people out of twenty answer as specified. Give the percentage.
::: solution
Divide 12 by 20 and multiply by 100 to obtain 60.
:::
:::

::: exercise {#try-review-2 level=1 check="5"}
In a group of twenty, how many percentage points does one response represent?
::: solution
One twentieth equals five percentage points.
:::
:::

::: exercise {#try-review-3 level=1 check="20"}
Find the percentage-point change from 60% to 80%.
::: solution
Subtract 60 from 80, giving twenty.
:::
:::

::: exercise {#try-review-4 level=2}
One viewer saw both versions and another saw only B. Why do these observations differ?
::: solution
The repeat viewer may remember the release and search for it. Separate prior exposure from the first-view analysis.
:::
:::

::: exercise {#try-review-5 level=2}
Why preserve a zero tagged “other cause”?
::: solution
A consistent wrong explanation may point to a competing visual cue, whereas uncertainty can indicate a missing or brief cue.
:::
:::

::: exercise {#try-review-6 level=2}
The cut B count falls from 16 to 15. How does the contrast with 12 change?
::: solution
The absolute gap falls from four to three responses, or from 20 to 15 percentage points.
:::
:::

::: exercise {#try-review-7 level=3}
Show why unanimous success leaves a nonzero interval width.
::: hint
Put $\hat p=1$ in the Wilson formula.
:::
::: solution
The upper endpoint becomes one. The lower is $n/(n+z^2)$, about 0.839 for twenty observations. The interval retains a margin below one.
:::
:::

::: exercise {#try-review-8 level=3}
Two coders disagree over four responses. How could the team check sensitivity before changing the film?
::: solution
Keep the original answers, compare the disputed cases against the written rule and calculate the range of results under plausible classifications. If the preferred cut changes across those choices, clarify the rule and obtain independent coding before treating the contrast as decisive.
:::
:::

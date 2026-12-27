A second harbour adopts a different reporting style. Its clerks put the flag before the route and use a new set of post names. After a short adaptation run the model predicts the new reports much more accurately. On familiar reports it now invents a new post where the original name was correct. Which checkpoint would you keep?

Start with an untouched copy of the original model. Reserve independent examples from each harbour before training. Keep related records together when splitting the data. This gives us two measurement streams and a starting point from which to judge both improvement and loss of earlier skill.

## Define a cost of forgetting {#section-1}

::: definition Rehearsal {#rehearsal-1}
**Rehearsal** mixes selected earlier training examples into a new training stage. Here the old-data share $s$ is the proportion of the update budget assigned to earlier data in expectation. In practice specify whether the sampler allocates records, tokens or entire batches. Long old records can make the old token fraction much larger than the old record fraction.
:::

::: definition Retention loss {#rehearsal-2}
Define **retention loss** here as the rise in old-domain validation loss relative to the starting checkpoint. Lower is better. Report it beside the absolute new-domain validation loss. Use the same tokenisation, target masks and averaging convention at both measurement times for each domain.
:::

::: example A weighted average hides a regression {#ex-rehearsal-1}
New loss falls from 2.0 to 1.3 while old loss rises from 1.0 to 1.2. What happens to an average weighted 90% toward new reports?
::: solution
The initial mean is 1.9 and the final mean is 1.29. The headline improvement is 0.61, yet the old loss has risen by 0.2. A requirement that the old rise stay below 0.1 would reject this checkpoint.
:::
:::

## Compare two illustrative learning curves {#section-2}

The lab uses invented functions to make the competing effects inspectable. New-domain progress depends on the expected number $u=t(1-s)$ of new-data updates among $t$ total updates. The old loss rises with time, with a smaller slope when more old examples are replayed. The constants specify a classroom scenario.

$$
\begin{gathered}N(t,s)=2-0.9(1-e^{-t(1-s)/250}),\\[3pt] O(t,s)=1+0.6(1-s)^2t/1000.\end{gathered}
$$

::: theorem Equal exposure in the lab {#rehearsal-3}
At a fixed positive exposure $u$, two settings with different rehearsal shares have identical predicted new loss. The old loss rise becomes $0.6u(1-s)/1000$. More rehearsal lowers that rise at the cost of additional total updates.
:::

::: proof
For $s<1$, solve the exposure definition for $t=u/(1-s)$. Substitute into both functions. The exponential depends only on $u$. One factor of $1-s$ cancels in the old-domain expression. At $s=1$ no new examples are supplied, so positive exposure is impossible regardless of duration.
:::

::: widget rehearsal
share: 25
steps: 400
caption: Start at Old data share 25% and Updates 400. Record the marker on each curve. Increase the share to 50% while keeping the update budget fixed. Then raise Updates to 600. Predict which original loss returns to its former reading and which remains lower.
:::

::: example Fixed compute comparison {#ex-rehearsal-2}
At 400 updates compare 0%, 25% and 50% rehearsal. The old loss rise may be at most 0.15. Which of these settings gives the smallest eligible new loss?
::: solution
The three rises are 0.24, 0.135 and 0.06. The first fails. The other two give new losses about 1.3711 and 1.5044. Among these tested settings choose 25%, keeping the 0.135 rise visible in the decision record.
:::
:::

::: example Fixed exposure comparison {#ex-rehearsal-3}
Compare 25% at 400 updates against 50% at 600. What buys the second run its smaller old loss rise?
::: solution
Both supply 300 expected new updates. The earlier-data allocation increases from 100 to 300. The old rise falls from 0.135 to 0.09 at the same new loss. Total updates grow by 50%, so this comparison answers a different budget question.
:::
:::

::: application Screen candidates in Python
Use the stated tolerance to filter the three fixed-budget measurements. Keep infeasible rows in the printout so a reviewer can see why a run with a lower new loss did not win.
:::

```python
import math
def losses(t, s):
    new = 1.1 + 0.9 * math.exp(-t * (1 - s) / 250)
    rise = 0.6 * (1 - s)**2 * t / 1000
    return new, rise
rows = [(s, *losses(400, s)) for s in (0.0, 0.25, 0.5)]
for row in rows:
    print(tuple(round(x, 4) for x in row))
feasible = [row for row in rows if row[2] <= 0.15]
choice = min(feasible, key=lambda row: row[1])
assert choice[0] == 0.25
assert math.isclose(choice[1], losses(600, 0.5)[0])
```

Tighten the tolerance to 0.1 and predict how the choice changes before modifying the assertion. If no candidate qualifies, report that result explicitly. A selection routine that silently discards the constraint on an empty list defeats its purpose.

## Transfer the comparison to real held-out data {#section-3}

::: example A replay buffer that looks representative {#ex-rehearsal-4}
Old and new validation reports both contain standard routes, but a rare night route is missing from the replay buffer. The aggregate old loss is stable. Is the night route protected?
::: solution
The aggregate cannot establish that. Reserve enough independent night examples to report a separate count, loss and decision accuracy. Compare matched checkpoints across seeds. If the rare group matters, revise the training sampler using training records and repeat the validation.
:::
:::

::: warning
The curves are illustrative and have no sampling noise. Real runs can improve both domains or fail both. Keep replay examples separate from validation, log actual supervised token counts and reserve a final test set for the selected procedure. A comparison made after browsing many checkpoints can overstate the expected gain.
:::

::: history Continued pretraining within a domain (2020)
Gururangan and collaborators evaluated additional pretraining on domain and task text before supervised learning. Their comparisons encourage a separate baseline for every stage. See [Continued pretraining](https://arxiv.org/abs/2004.10964).
:::

::: quiz
Which comparison holds expected new-data exposure constant in the lab?

- [ ] 400 updates at 25% and 400 at 50%
- [ ] 400 at 0% and 400 at 100%
- [x] 400 at 25% and 600 at 50%
::: solution
Both choices in the last pair have 300 expected updates on new data.
:::
:::

::: summary
- Keep independent validation streams for old and new data.
- Declare the unit of rehearsal share.
- Compare fixed budget and fixed exposure separately.
- Select with an explicit retention tolerance.
:::

## Exercises {#exercises}

::: exercise {#try-rehearsal-1 level=1 check="100"}
At 25% rehearsal over 400 updates, how many old-data updates are expected?
::: solution
Multiply 400 by 0.25 for 100.
:::
:::

::: exercise {#try-rehearsal-2 level=1 check="300"}
How many new-data updates remain in expectation?
::: solution
Subtract 100 from 400 for 300.
:::
:::

::: exercise {#try-rehearsal-3 level=1 check="1/5"}
Old loss moves from 1 to 1.2. Find its rise.
::: solution
Subtract the baseline to get 0.2.
:::
:::

::: exercise {#try-rehearsal-4 level=2 check="3/50"}
Compute the lab rise at 50% and 400 updates.
::: solution
Use $0.6(0.5)^2(400/1000)=0.06$.
:::
:::

::: exercise {#try-rehearsal-5 level=2 check="800"}
At 50% rehearsal how many total updates supply 400 expected new ones?
::: solution
Divide 400 by 0.5 for 800.
:::
:::

::: exercise {#try-rehearsal-6 level=2}
What do the curves predict when every update uses old data?
::: solution
Exposure is zero. New loss remains 2 and old loss remains 1 under the stipulated functions.
:::
:::

::: exercise {#try-rehearsal-7 level=3}
At 400 updates require a rise at most 0.06. What is the smallest permitted old share in the continuous formula?
::: hint
Solve the inequality in $1-s$ on the unit interval.
:::
::: solution
Require $0.24(1-s)^2\le0.06$. Hence $1-s\le0.5$, giving $s\ge0.5$. The smallest share is 50%.
:::
:::

::: exercise {#try-rehearsal-8 level=3}
A selected run improves both scores but replays old validation examples. How do you repair the evidence?
::: solution
Separate record families before replay selection, repeat training without evaluation examples and compare on untouched groups. Previous validation gains may include memorisation and cannot serve as an independent estimate.
:::
:::

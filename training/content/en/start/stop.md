At the end of a long evening, validation loss rises on three successive checks. The machine still has time left. Should you keep the file on disk, load a better one from an earlier hour or let the run continue? Write the decision rule while the curve is still hidden. Then apply it from left to right, with no access to future points.

We will simulate a particular form of early stopping. Lower is better. Validation uses the same examples at each check, and each score is the mean negative log probability of the scored targets. The published harbour run uses a fixed step budget. This simulation gives you a different policy to evaluate on a separate pilot.

## Distinguish two clocks {#section-1}

::: definition Checkpoint {#stop-1}
A **checkpoint** captures a model state at a particular update. For evaluating a saved predictor, retain weights and everything needed to interpret its inputs and outputs. To continue training reproducibly, also save the state of the optimizer, schedule, batch stream and any other randomness that affects the next update.
:::

::: definition Patience in checks {#stop-2}
Choose a positive integer $P$ for **patience** and a nonnegative minimum gain $\delta$. Accept the first validation result. A new score is accepted only when it beats the last accepted score by strictly more than $\delta$. Stop on the $P$th consecutive check without acceptance.
:::

::: example Convert checks to work {#ex-stop-1}
Validation runs every ten updates beginning at update ten. The retained result is check 10, and patience expires at check 13. What was the additional work?
::: solution
The saved weights come from update 100, and the decision uses evidence up to update 130. Thirty additional updates bought evidence about whether to continue. Restoring earlier weights cannot recover this computation.
:::
:::

## Run a state machine {#section-2}

::: theorem Last acceptance and the counter {#stop-3}
If the most recent accepted check is $b$, the count of consecutive failures after processing check $i$ is exactly $i-b$. Keep the snapshot at $b$ until another check is accepted. This rule can be implemented with constant bookkeeping memory apart from the saved state itself.
:::

::: proof
At an acceptance, replace $b$ with $i$. Both the counter and the difference are now zero. On any other check $b$ stays fixed while $i$ increases by one. The difference and counter increase together. The initial acceptance establishes the equality for the whole run.
:::

::: example Specify the tie {#ex-stop-2}
The accepted loss is 1.900. The next value is 1.880 and the threshold is 0.020. Does it reset the clock?
::: solution
The exact decimal gain equals the threshold, so the strict comparison fails. A rule using “at least” would accept it. Record the equality convention and numerical tolerance before comparing systems.
:::
:::

::: example Allow small gains to accumulate {#ex-stop-3}
Starting again from 1.900, observe 1.880, 1.890 and 1.860 with patience three and threshold 0.020. Is the third check too late?
::: solution
The first two fail. The third improves on 1.900 by 0.040 and is accepted before the counter is tested. Comparing only to the immediately preceding point would be a different algorithm.
:::
:::

::: widget stop
patience: 3
delta: 0.01
caption: Set patience to 3 and minimum gain to 0.010. Trace the selected green point at check 10 and the stopping point at 13. Raise the threshold to 0.020. Locate the smaller numerical loss that was seen but never accepted. With patience 1, identify the whole section that becomes unavailable.
:::

::: application Replay the curve in Python
Use integer thousandths of a nat so decimal ties in the classroom trace are exact. Stop evaluating as soon as the rule fires. The returned pair uses one-based check numbers to match the plot.
:::

```python
scores = [2400,2080,1950,1960,1900,1880,1890,1860,
          1865,1840,1850,1860,1870,1860,1890,1910]
def select(patience, threshold):
    best = 0
    for i, loss in enumerate(scores):
        if scores[best] - loss > threshold:
            best = i
        if i-best >= patience:
            break
    return best+1, i+1
assert select(3, 10) == (10, 13)
for settings in [(3, 10), (3, 20), (1, 10)]:
    print(settings, select(*settings))
```

The second run returns checks 8 and 11. Its restored score is 1.860 although 1.840 was already visible. Decide in advance whether selection and patience should use the same threshold. Some procedures store the absolute minimum separately.

## Keep the evidence interpretable {#section-3}

::: example Report a censored run {#ex-stop-4}
A job reaches its time limit after check 9 with patience three and threshold 0.010. How should this appear in the record?
::: solution
Report a budget stop and the accepted state at check 8, with one unsuccessful check since then. The patience condition has not fired. A longer run might still have produced an improvement.
:::
:::

::: warning
A plot showing a faint future suffix is a teaching convenience. Picking a threshold after seeing that suffix uses extra validation evidence. Repeat a genuinely prospective rule on separate data before claiming that it saves computation at equal quality.
:::

::: history Selection can itself be fitted
The analysis in [Selection bias in model evaluation](https://jmlr.org/papers/v11/cawley10a.html) explains why optimization over many noisy estimates can distort the winning estimate. Trying many patience rules on a single trace is another selection step worth recording.
:::

::: quiz
At check 12 the last acceptance was check 10 and patience is 3. When is the earliest possible stop under this rule?

- [ ] Check 12
- [x] Check 13
- [ ] Check 14
::: solution
Two consecutive checks have failed. One more failure triggers the rule.
:::
:::

::: summary
- Record validation cadence and units.
- Separate acceptance, stopping and restoration.
- Specify equality at the threshold.
- Report externally imposed limits.
:::

## Exercises {#exercises}

::: exercise {#try-stop-1 level=1 check="3"}
Checks 8 through 10 fail after accepting 7. What is the counter at 10?
::: solution
Subtract seven from ten to get three.
:::
:::

::: exercise {#try-stop-2 level=1 check="0"}
What is the counter immediately after a new acceptance?
::: solution
Reset it to zero.
:::
:::

::: exercise {#try-stop-3 level=1 check="30"}
With ten updates per interval, how many updates separate checks 10 and 13?
::: solution
Three intervals require thirty updates.
:::
:::

::: exercise {#try-stop-4 level=2 check="4"}
With patience one and threshold 0.010, which check first triggers stopping in the plot?
::: solution
Check 4 rises from 1.950 to 1.960, the first failure.
:::
:::

::: exercise {#try-stop-5 level=2}
Why compare to the accepted score instead of always to the previous score?
::: solution
This implements the promised accumulation of small changes and gives a fixed reference during a waiting period.
:::
:::

::: exercise {#try-stop-6 level=2}
When could a saved model’s weights alone be insufficient even for evaluation?
::: solution
A changed vocabulary or preprocessing rule can turn the same text into different IDs. Save the input mapping, architecture settings and evaluation procedure too.
:::
:::

::: exercise {#try-stop-7 level=3}
Design a deterministic test for the order of acceptance and stopping.
::: solution
Use patience two and scores 3, 3, 2 with threshold zero. The last score must be accepted and reset the counter. A check for expiration before scoring that value would miss the improvement.
:::
:::

::: exercise {#try-stop-8 level=3}
Two studies use patience five, with checks every 50 and 500 updates. Compare their waiting costs.
::: solution
Five failures cost 250 and 2,500 updates respectively after the last acceptance. Report the schedule in scored targets too if batch sizes differ.
:::
:::

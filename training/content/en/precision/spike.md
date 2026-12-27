At update 13 a run that has been improving steadily reports a loss near 3.724 instead of its usual value below two. An operator wants to reduce the learning rate immediately. Another wants to delete the batch. The trace available at that instant cannot distinguish a single hard example from a change that will persist.

We will construct two synthetic runs with the same observations through the event, then let their futures diverge. The purpose is to decide which evidence to preserve and how to test candidate explanations. A real training monitor must also react to immediate numerical failures, even when no future observations are available.

## Identify what the trace actually measures {#section-1}

::: definition Event residual {#spike-1}
For a measured loss $L_t$ at step $t$ and an explicit baseline $B_t$, call $L_t-B_t$ the **residual**. The lab knows the baseline by construction. For real data you may have only a moving estimate, a matched reference run or a fixed validation probe. Always identify which one you used.
:::

The classroom baseline uses a gentle decline plus a small oscillation. With update numbers starting at one, its rule is as follows. The angle inside sine is in radians. The extra loss is added once for the isolated event, or at every step from the event onward for the persistent case.

$$
\begin{gathered}h=t-1,\\[3pt] B_t=2-0.02h+0.04\sin(2h).\end{gathered}
$$

::: example Reconstruct the event value {#ex-spike-1}
For a size-two event at step 13, what is the underlying baseline and what does the log show?
::: solution
The baseline is $2-0.24+0.04\sin(24)\approx1.72378$. Both event types add two, giving about 3.72378. Through step thirteen even the complete history of scalar readings is identical in the two runs.
:::
:::

::: definition Flanking windows {#spike-2}
The diagram takes five readings immediately before the event and five immediately after it, excluding the event itself. These **windows** estimate local levels on either side of the peak. The later window is retrospective. A monitor cannot report it until five additional updates have been observed.
:::

## Distinguish a persistent change {#section-2}

::: theorem Difference of matched after-windows {#spike-3}
For two traces sharing the same baseline and event size $a$, one isolated and one persistent as defined here, the difference between their after-window means is exactly $a$. The corresponding before-window means and peak readings coincide.
:::

::: proof
Each of the five later readings in the persistent run adds $a$ to the matching isolated value. Their sum increases by $5a$. Dividing by five recovers $a$. The earlier readings contain no added amount in either run. At the event both receive the same addition, which explains why its height alone cannot separate the scenarios.
:::

::: example Interpret the default windows {#ex-spike-2}
At event 13 the before-window mean is about 1.827. What should happen after the spike?
::: solution
For a single event the later mean is about 1.709. For a persistent change it is about 3.709. Comparing 3.709 directly with 1.827 gives a rise of only 1.882 because the baseline itself was declining. Matching by time removes that drift in this example.
:::
:::

::: widget spike
at: 13
size: 2
mode: 0
caption: Fix the event at 13 and the extra loss at 2. Save the isolated case and turn persistence on. Cover the portion to the right of the marker first and compare the visible prefixes. Then move the event to 26 and identify the final five samples used in the after-window.
:::

::: application Replay two traces in Python
Build the common baseline once. Inject the same event under the two persistence rules. Use one-based update labels and explicitly translate the event to a zero-based array index before selecting the windows.
:::

```python
from math import sin, isclose
from statistics import mean
event, size = 13, 2.
i = event-1
base = [2-0.02*j+0.04*sin(2*j) for j in range(32)]
one = [x+size*(j == i) for j,x in enumerate(base)]
many = [x+size*(j >= i) for j,x in enumerate(base)]
def windows(trace):
    return mean(trace[i-5:i]), trace[i], mean(trace[i+1:i+6])
assert one[:i+1] == many[:i+1]
assert isclose(windows(many)[2]-windows(one)[2], size)
for trace in (one, many):
    print([round(v, 3) for v in windows(trace)])
```

Try changing the event to 6. This is the earliest step with five complete earlier samples. When designing an online alarm, log whether enough prior measurements exist and report how long the chosen detection rule delays its decision.

## Replay one variable at a time {#section-3}

::: example Separate a batch from a bad state {#ex-spike-3}
A saved pre-event model records a high loss on the suspect batch. What comparison helps decide whether the batch alone explains it?
::: solution
Evaluate the same frozen model on both the suspect batch and representative neighbouring batches with deterministic settings. Then evaluate a fixed probe set before and after replaying the update. Difficulty localized to one batch and deterioration across the probe set are different observations.
:::
:::

::: example Find the earliest nonfinite tensor {#ex-spike-4}
A trace shows finite logits, finite per-target losses and an infinite scaled gradient. How would you narrow the fault?
::: solution
Preserve the batch IDs, masks, valid count, scale and state before the update. Repeat with a smaller scale and then a higher-precision backward path. Compare layer gradients in evaluation order. Follow a coordinated skip policy while any gradient is nonfinite.
:::
:::

::: warning
Persistence describes observations and does not identify their cause. A new data mixture, an incorrect normalization count, a changed learning rate or a damaged parameter state can produce similar aggregate plots. Preserve the original evidence before repeatedly modifying the run.
:::

::: history Range as part of the diagnosis
The mixed-precision work in [Mixed Precision Training](https://arxiv.org/abs/1710.03740) and the implementation guidance in [Train with Mixed Precision](https://docs.nvidia.com/deeplearning/performance/mixed-precision-training/index.html) motivate logging scaling and nonfinite events alongside the scalar loss. These separate signals help distinguish a difficult example from an arithmetic failure.
:::

::: quiz
At the instant of the peak which recorded quantity distinguishes these two lab modes?

- [ ] Peak height
- [ ] The five prior observations
- [x] Neither of these measurements
::: solution
The two constructed traces agree through the event. Only the future persistence differs.
:::
:::

::: summary
- Mark the event and define its baseline.
- Exclude the event from flanking means.
- Separate immediate detection from retrospective confirmation.
- Replay with the same data and preserved state.
:::

## Exercises {#exercises}

::: exercise {#try-spike-1 level=1 check="8"}
Which update starts the five-step before-window for event 13?
::: solution
Subtract five to get eight.
:::
:::

::: exercise {#try-spike-2 level=1 check="18"}
When is the complete after-window first available for event 13?
::: solution
The fifth later update is 18.
:::
:::

::: exercise {#try-spike-3 level=1 check="2"}
The isolated and persistent after-means are 1.709 and 3.709. What is their difference?
::: solution
Subtract to obtain two nats.
:::
:::

::: exercise {#try-spike-4 level=2 check="10"}
An extra two nats persists across all five later samples. How much is added to their sum?
::: solution
Five times two gives ten.
:::
:::

::: exercise {#try-spike-5 level=2 check="31"}
For event 26, what is the last update included in the after-window?
::: solution
The five samples are 27 through 31, ending at 31.
:::
:::

::: exercise {#try-spike-6 level=2}
Why exclude the peak from the after-window?
::: solution
Including the peak would raise the later mean even for an isolated event, weakening the distinction between a single observation and sustained change.
:::
:::

::: exercise {#try-spike-7 level=3}
A run changes data source at the same moment that loss rises. How can a frozen probe help?
::: solution
Evaluate pre-change and post-change snapshots on the same fixed examples from both sources. Separate a shift in source difficulty from changed performance within each source. Report what the probe cannot represent.
:::
:::

::: exercise {#try-spike-8 level=3}
How might a wrong denominator create an apparent spike with unchanged logits?
::: solution
Replay saved per-target costs and masks. If the sum is unchanged but the counted eligible targets halve, the reported mean doubles. Compare recomputed counts with loader and reduction logs before altering the model.
:::
:::

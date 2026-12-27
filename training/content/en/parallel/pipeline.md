Four teams each own a consecutive group of layers. A single example must visit all four in order. If only one batch is allowed in flight, three teams wait while the other works. Splitting a batch into smaller pieces can keep several teams active on different pieces at once. How many pieces are enough?

First study a **forward-only** schedule with equal stage times. A piece takes one time slot on a stage. A stage processes at most one piece at once, consecutive stages can work simultaneously, and transfers fit into the slot. This model isolates a scheduling cost that remains even with perfect layer balance.

## Draw the schedule before counting it {#section-1}

::: definition Pipeline stage {#pipeline-1}
A **stage** owns a contiguous function of the network and passes its output to the next stage. A **microbatch** contains a subset of the training examples and traverses each function in sequence. Index stages by $i$ and microbatches by $j$, both starting at zero.
:::

::: example Locate a single block {#ex-pipeline-1}
In a four-stage chain, when does the third microbatch run on stage index two?
::: solution
The third microbatch has index two. It starts on stage zero at time two, reaches stage one at three and stage two at four. It occupies the interval $[4,5)$, which is the fifth slot in a diagram labeled from one.
:::
:::

::: definition Bubble and utilization {#pipeline-2}
A **bubble** is an idle stage-slot caused by the schedule. Utilization here is the fraction of all stage-slots occupied by useful work. This fraction describes the pipeline diagram. It says nothing about how many arithmetic units are busy within a colored slot.
:::

## Derive the fill and drain cost {#section-2}

::: theorem Equal-time forward pipeline {#pipeline-3}
For $s$ stages and $m$ microbatches, the complete forward sweep takes $m+s-1$ time slots. There are $ms$ occupied stage-slots and $s(s-1)$ idle stage-slots. Utilization $U$ depends on how long the stream lasts relative to the chain.
:::

$$
\begin{gathered}T=m+s-1,\\[3pt] U=\frac{ms}{sT}=\frac{m}{m+s-1}.\end{gathered}
$$

::: proof
Stage $i$ can begin microbatch $j$ at time $i+j$ because its predecessor has finished this microbatch and the same stage has finished microbatch $j-1$ when that exists. The last starting time is $(s-1)+(m-1)$. Add one to finish. Each stage does exactly $m$ jobs, so each is idle for $s-1$ slots across the complete schedule.
:::

::: example Read the default heat map {#ex-pipeline-2}
With four stages and eight microbatches, how many slots are occupied and where do the missing slots go?
::: solution
There are eleven time slots, hence 44 stage-slots. Of these 32 are busy and twelve idle. Stage zero waits for three slots at the end, stage three waits for three at the start and the middle two split their wait between the two ends. Utilization is $8/11$, about 72.73%.
:::
:::

::: widget pipeline
stages: 4
batches: 8
caption: Increase microbatches from eight to sixteen with stages held at four. Predict which count stays at twelve. Then hold sixteen microbatches and increase stages to eight. Trace the first colored diagonal and compare its completion time with that of the last diagonal.
:::

::: example Set a utilization target {#ex-pipeline-3}
How many microbatches are required for at least 80% utilization with four equal stages?
::: solution
Solve $m/(m+3)\ge0.8$. Rearranging gives $0.2m\ge2.4$, so twelve suffice. At eleven the fraction is $11/14$, just below target. Meeting this target may still require a microbatch size too small for efficient local operations.
:::
:::

## Let a slow stage set the pace {#section-3}

::: application Simulate dependencies in Python
Give the stages different durations. Keep the most recent completion time for each one. A new operation waits for its own stage to become free and for the preceding stage to deliver the microbatch. The later time determines when the operation can start.
:::

```python
def forward_times(durations, batches):
    free = [0]*len(durations)
    finishes = []
    for _ in range(batches):
        arrival = 0
        for i,work in enumerate(durations):
            free[i] = max(free[i],arrival) + work
            arrival = free[i]
        finishes.append(arrival)
    return finishes
equal = forward_times([1,1,1,1],8)
slow = forward_times([2,2,5,1],8)
assert equal == list(range(4,12)) and slow == list(range(10,46,5))
print(equal, slow)
```

The first complete output in the slow case arrives at ten. Subsequent completions are five time units apart. The stage with duration five limits the rate at which a long stream can leave the system. A faster last stage has to wait for that output.

::: example Reassign work {#ex-pipeline-4}
Move two time units from the five-unit stage to the last stage, keeping total work per microbatch fixed. How long does the eight-piece sweep take?
::: solution
Durations are now $[2,2,3,3]$. The first output still takes ten. The next seven each follow three time units apart, so completion is at 31 instead of 45. The solution assumes those units of work can move without creating new transfer costs.
:::
:::

::: remark A limit on splitting
For a batch of 128 examples divided into equal whole microbatches, twelve pieces are impossible because twelve does not divide 128. Sixteen pieces of eight are legal and exceed the 80% target. Check this divisibility before choosing the continuous optimum for a real run.
:::

::: warning
Full training adds a backward traversal, saved activations, weight update dependencies and communication. With a fixed global batch, changing the number of microbatches also changes their size and possibly each slot duration. Report an actual update time alongside an occupancy estimate.
:::

::: history Pipelining multiple minibatches (2018)
The PipeDream preprint investigated the scheduling of concurrent minibatches through stages of a deep network. Its design also raised the question of which weight version each step sees. See [PipeDream](https://arxiv.org/abs/1806.03377).
:::

::: quiz
Which change reduces the bubble fraction in the equal-time forward diagram?

- [ ] Raise the stage count at fixed microbatches
- [x] Raise the microbatch count at fixed stages
- [ ] Double every stage duration uniformly
::: solution
More pieces spread the fixed fill and drain cost over more work. Changing the common duration leaves the fraction unchanged.
:::
:::

::: summary
- Index both stage and microbatch.
- Count elapsed slots separately from stage-slots.
- Check the busiest stage with a dependency simulation.
- Measure a full update before forecasting training speed.
:::

## Exercises {#exercises}

::: exercise {#try-pipeline-1 level=1 check="11"}
Find elapsed slots at the defaults.
::: solution
Eight plus four minus one is eleven.
:::
:::

::: exercise {#try-pipeline-2 level=1 check="32"}
Count occupied stage-slots at the defaults.
::: solution
Four stages each run eight tasks, giving 32.
:::
:::

::: exercise {#try-pipeline-3 level=1 check="12"}
Count idle stage-slots at the defaults.
::: solution
Subtract 32 from 44 to obtain twelve.
:::
:::

::: exercise {#try-pipeline-4 level=2 check="12"}
Find the minimum microbatch count for 80% at four stages.
::: solution
The inequality reduces to $m\ge12$.
:::
:::

::: exercise {#try-pipeline-5 level=2 check="45"}
Find the final time for the unequal Python example.
::: solution
The first finishes at ten. Seven intervals of five bring the time to 45.
:::
:::

::: exercise {#try-pipeline-6 level=2}
Why is the default idle count independent of microbatch count?
::: solution
Each stage does $m$ jobs in a schedule of $m+s-1$ slots. Subtraction leaves $s-1$ idle slots on each stage.
:::
:::

::: exercise {#try-pipeline-7 level=3}
Derive a sufficient microbatch count for utilization at least $u$ with $0<u<1$.
::: hint
Move every term containing $m$ to the left.
:::
::: solution
The constraint gives $m(1-u)\ge u(s-1)$. Round $u(s-1)/(1-u)$ up and enforce at least one microbatch.
:::
:::

::: exercise {#try-pipeline-8 level=3}
Two schedules have equal occupancy. What additional observations would guide your choice?
::: solution
Measure slot duration, exposed transfers, maximum live activations, the update order and useful targets completed. An equal colored fraction can conceal a different total time or a training rule that uses different weight versions.
:::
:::

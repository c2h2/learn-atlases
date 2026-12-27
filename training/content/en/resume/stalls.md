Five workers say an update took 135 milliseconds. A sixth reports 195. A colleague averages the traces to predict the next synchronous step. The forecast is too optimistic because every rank must wait for the last contribution. Another colleague adds up all the waiting time and gets a forecast that is too pessimistic.

We need two clocks. One gives elapsed time to finish an update. The other adds time spent across devices and helps quantify wasted capacity. We will use a simplified barrier model in which all workers start together, each follows a local sequence of work and all must finish before any may advance.

## Separate local work from waiting for others {#section-1}

::: definition Exposed communication {#stalls-1}
Suppose each rank performs computation for 100 ms and communication for 60 ms. If $h$ ms of communication runs concurrently with useful computation without slowing it, only $60-h$ ms extends the path. We call that portion **exposed communication**. In the lab $0\le h\le60$.
:::

::: example Read one ordinary row {#ex-stalls-1}
Every worker has a ten-millisecond input wait. At the default overlap of 35 ms, what is the ordinary worker duration?
::: solution
Communication adds 25 ms to the critical path. Add the ten-millisecond input wait and 100 ms computation for 135 ms. Adding all sixty milliseconds again would count the overlapping 35 twice.
:::
:::

::: definition Local readiness {#stalls-2}
Let $t_i$ be the time from the common start until worker $i$ has completed all required local work and exposed communication, excluding the final wait for other ranks. A worker with unusually late readiness is often called a **straggler**. Its delay may move between ranks over time.
:::

## Compute two different totals {#section-2}

::: theorem Barrier completion and total idle time {#stalls-3}
With $p$ required workers and an instantaneous final barrier, the step duration $T$ is the largest local time. Aggregate end-of-step idle time $A$ sums the gap from each local completion to that barrier, in worker-milliseconds.
:::

$$
\begin{gathered}T=\max_i t_i,\\[3pt] A=\sum_{i=1}^p(T-t_i)=p(T-\bar t).\end{gathered}
$$

::: proof
No earlier time allows the latest worker to contribute. At the maximum all contributions are ready under our model. Each rank's end wait is nonnegative. Distribute the sum and replace $\sum_i t_i$ by $p\bar t$. The relation gives a useful consistency test between the maximum, mean and aggregate wait.
:::

::: example Find the critical worker {#ex-stalls-2}
At default settings rank three adds sixty milliseconds of input delay. What are the step duration, mean readiness time and aggregate end wait?
::: solution
Five ranks finish at 135 ms and one at 195. The step lasts 195 ms. The mean is $(5\times135+195)/6=145$ ms. Each of the five early ranks waits sixty milliseconds, so the total is 300 worker-ms. These waits occur together.
:::
:::

::: widget stalls
worker: 3
delay: 60
overlap: 35
caption: Move the extra delay from worker three to worker zero. Predict the three totals before releasing the control. Leave the delay at sixty and increase overlap from 35 to sixty. Which totals shrink and which remain fixed? Finally remove the extra wait and see whether any barrier idle time remains.
:::

::: example Compare fixes {#ex-stalls-3}
A change can eliminate the extra input delay or hide the last 25 ms of every rank's communication. Which saves more elapsed time in this trace?
::: solution
Eliminating the delay brings the step to 135 ms. Full overlap brings it to 170 ms with the delay retained. The first saves sixty and the second saves 25. The latter makes every worker faster but leaves their readiness gaps unchanged.
:::
:::

## Look for a moving bottleneck {#section-3}

::: application Rotate the delay in Python
Averages over many steps can hide a different slow rank in every step. Give each of six workers one late turn. Compare the slowest worker's six-step average to the average of the step maxima.
:::

```python
from statistics import mean
trace = [[135+60*int(i == k) for i in range(6)] for k in range(6)]
by_rank = [mean(col) for col in zip(*trace)]
by_step = [max(row) for row in trace]
idle = [sum(max(row)-t for t in row) for row in trace]
assert max(by_rank) == 145 and mean(by_step) == 195
assert sum(idle) == 1800
print(by_rank, sum(by_step), sum(idle))
```

Every rank looks identical on average. The six synchronized updates still take 1,170 ms. A diagnosis that looks only at whole-run worker totals would miss the changing location of the slow contribution. Preserve an update identifier when collecting per-rank traces.

::: example Interpret a long network event {#ex-stalls-4}
An early worker records a long interval inside a collective while the delayed worker records a short one. Is the early worker's network necessarily slower?
::: solution
No. The early worker may have entered the collective while its peer was still fetching data. Compare arrival times, readiness of the input buffers and actual transfer intervals. Long residence inside a waiting operation can be a consequence of earlier delays elsewhere.
:::
:::

::: warning
Real collectives can overlap in stages and constrain each other before the final barrier. Time stamps from distinct machines may have different offsets. Align events using a common measurement method and trace dependencies. Count each wait once when building an end-to-end path.
:::

::: history A different synchronization rule
The 2016 preprint [Revisiting distributed synchronous SGD](https://arxiv.org/abs/1604.00981) considered backup workers as a way of reducing straggler effects. Changing who must contribute also changes the simple maximum model. Check which examples are used in the resulting update when comparing policies.
:::

::: quiz
At fixed worker gaps, what does reducing all local times by ten milliseconds change?

- [ ] The total end wait falls by sixty
- [x] The step becomes ten milliseconds shorter and the total end wait stays fixed
- [ ] The mean stays fixed
::: solution
The maximum and the mean fall by ten together, preserving their difference.
:::
:::

::: summary
- Distinguish readiness from final completion.
- Subtract overlap once.
- Measure the maximum on every update.
- Investigate input readiness before blaming transfer speed.
:::

## Exercises {#exercises}

::: exercise {#try-stalls-1 level=1 check="25"}
Find exposed communication at the default overlap in milliseconds.
::: solution
Sixty minus 35 gives 25.
:::
:::

::: exercise {#try-stalls-2 level=1 check="135"}
Find ordinary worker duration in milliseconds.
::: solution
Ten plus 100 plus 25 equals 135.
:::
:::

::: exercise {#try-stalls-3 level=1 check="195"}
Add a sixty-millisecond delay on one required rank. What is step time in ms?
::: solution
The maximum is 135 plus sixty, or 195.
:::
:::

::: exercise {#try-stalls-4 level=2 check="145"}
Compute mean local duration in milliseconds at the defaults.
::: solution
Spread the single sixty-millisecond delay over six ranks. Add ten to 135.
:::
:::

::: exercise {#try-stalls-5 level=2 check="300"}
Compute total idle worker-milliseconds at the defaults.
::: solution
Multiply five early ranks by sixty milliseconds to obtain 300.
:::
:::

::: exercise {#try-stalls-6 level=2}
Why does moving the sole delay to another otherwise identical worker preserve the totals?
::: solution
It permutes the same six durations, leaving their sum and maximum unchanged.
:::
:::

::: exercise {#try-stalls-7 level=3}
Prove the maximum of per-worker averages cannot exceed the average of per-step maxima.
::: hint
Compare one worker at a time with the maximum in each step.
:::
::: solution
Every worker duration is no greater than its step maximum. Average each inequality over steps. Even the largest of the worker averages is therefore bounded by the common right side.
:::
:::

::: exercise {#try-stalls-8 level=3}
Suggest an experiment to distinguish slow input preparation from slow computation.
::: solution
Use a short preprepared stream with identical tensor shapes and synchronization, then restore the original input path. Compare aligned readiness and computation traces on the same updates. A disappearing wait supports an input explanation, subject to cache effects.
:::
:::

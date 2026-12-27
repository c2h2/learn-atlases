The dashboard reads 16,384 targets per second while the training loop is busy. An end-of-run report divides the target counter by elapsed time and gets just 13,653. Both numbers may be correct. Before purchasing more device time, reconstruct the clock and decide what work the finish date must include.

Our unit of useful work is a supervised next-token target with nonzero loss weight. Pads and excluded prompts consume computation but do not advance this counter. Separate sequences processed, positions visited, targets scored and optimizer updates applied. The ratios can move independently when the input recipe changes.

## Choose a clock and a denominator {#section-1}

::: definition Raw training throughput {#throughput-1}
Within an active training window, divide the sum of useful targets on all devices by the elapsed wall time of the window. Count each distinct target occurrence once. A synchronized step finishes when its required dependencies finish. Adding the step times of concurrent workers gives a different unit, device-seconds.
:::

::: example Reconstruct the dashboard {#ex-throughput-1}
Four data-parallel workers each score 2,048 targets per update. Each synchronized update takes 500 milliseconds. How much work completes in 100 updates?
::: solution
Each step supplies 8,192 targets. The 100 updates score 819,200 in 50 seconds. That is 16,384 per second for the active interval. A worker on its own contributes a quarter of the target count here.
:::
:::

::: definition Sustained throughput {#throughput-2}
For a repeated cycle, include the elapsed time of validation, logging, saving and waiting that extends the cycle. Subtract no time just because a process calls itself idle. If two operations overlap, include their shared time once on the critical path.
:::

::: theorem Duty fraction {#throughput-3}
Suppose $W$ useful targets take $T$ active seconds followed by $P$ seconds without progress. The sustained rate equals the raw rate multiplied by the fraction of time spent training.
:::

$$
r_{\rm sustained}=\frac{W}{T+P}=\frac{W}{T}\frac{T}{T+P}.
$$

::: proof
Partition a repeated schedule into $k$ complete cycles. It produces $kW$ useful targets and lasts $k(T+P)$ seconds. Cancel $k$ and factor out $W/T$. For unequal cycles sum target counts and elapsed times before dividing. Otherwise a short fast cycle can receive too much weight.
:::

## Forecast the last partial cycle {#section-2}

::: example Include a validation pause {#ex-throughput-2}
Add ten seconds of validation every hundred steps. What is the smooth estimate for ten million targets?
::: solution
Each cycle now lasts sixty seconds, of which five sixths are active. The sustained rate is approximately 13,653.33 targets per second. Ten million divided by this rate gives 732.421875 seconds, or about 0.203 hours. This treats the cycle like a continuous flow.
:::
:::

::: widget throughput
time: 500
pause: 10
workers: 4
caption: With four devices and a ten-second pause, halve step time from 500 to 250 milliseconds. Predict whether sustained throughput doubles. Compare the orange pause share. Then remove the pause to isolate the raw speedup. Changing device count holds step time fixed in this experiment.
:::

::: example Account for an incomplete cycle {#ex-throughput-3}
What happens if updates cannot be split and no final validation is required beyond regular hundred-step pauses?
::: solution
Round $10{,}000{,}000/8192$ up to 1,221 updates. Twelve pauses occur by step 1,200. The duration is $1221\times0.5+12\times10=730.5$ seconds. A mandatory extra ten-second final check would shift the finish to 740.5 seconds.
:::
:::

::: application Replay an uneven trace in Python
The next trace is constructed from 90 typical updates, eight slightly slower updates and two stalls. Compare the median update to the total duration. Feed the entire repeated pattern into the same finish rule. Each item is a duration in milliseconds.
:::

```python
from statistics import median
times = [500]*90 + [750]*8 + [2000]*2
per_step = 4*2048
steps = (10_000_000+per_step-1)//per_step
full, tail = divmod(steps,len(times))
active = (full*sum(times) + sum(times[:tail]))/1000
duration = active + full*10
assert median(times) == 500 and sum(times) == 55000
assert steps == 1221 and duration == 790.5
print(steps, active, duration)
```

The final 21 steps happen to be typical here. If the stalls occur near the start of a cycle, the last partial cycle becomes slower without any change in the complete-cycle rate. A real forecast should show how sensitive its finish is to the recent distribution of stalls.

## Compare two ways to improve the run {#section-3}

::: example Remove part of a pause {#ex-throughput-4}
The baseline team can shorten validation by four seconds or reduce every active step by thirty milliseconds. Which saves more time per complete cycle?
::: solution
The first saves four seconds. The second saves $100\times0.030=3$ seconds. If the shorter validation silently covers fewer examples, compare the precision of the two evaluations before treating the time savings as interchangeable.
:::
:::

::: warning
Timing a queued device operation from the host can stop the clock before work finishes. Use a completion boundary appropriate to the runtime. Include startup, periodic saves and evaluation separately when they occur at different frequencies. Report the quality target as well as tokens processed.
:::

::: history Comparing time to a target (2019)
The MLPerf training benchmark specified tasks and quality targets for timing training systems. A device comparison needs a definition of when the work is finished. See [MLPerf Training Benchmark](https://arxiv.org/abs/1910.01500).
:::

::: quiz
Which statistic measures sustained target throughput across unequal windows?

- [ ] The arithmetic mean of window rates
- [ ] The inverse of median step duration
- [x] Total useful targets divided by total elapsed time
::: solution
The ratio of totals gives each window its true contribution to the shared clock.
:::
:::

::: summary
- Define useful work before measuring it.
- Use elapsed time for concurrent work.
- Include nonoverlapped pauses.
- Round to legal updates and model the last partial cycle.
:::

## Exercises {#exercises}

::: exercise {#try-throughput-1 level=1 check="8192"}
Find targets per default update.
::: solution
Four times 2,048 gives 8,192.
:::
:::

::: exercise {#try-throughput-2 level=1 check="50"}
Find active seconds per one hundred default steps.
::: solution
One hundred half-second intervals total fifty seconds.
:::
:::

::: exercise {#try-throughput-3 level=1 check="60"}
Add a ten-second pause. Find the cycle duration in seconds.
::: solution
Fifty plus ten gives sixty.
:::
:::

::: exercise {#try-throughput-4 level=2 check="16384"}
Find the default raw target rate per second.
::: solution
Divide 8,192 by 0.5 to get 16,384.
:::
:::

::: exercise {#try-throughput-5 level=2 check="1221"}
Find the minimum complete updates needed to reach ten million targets.
::: solution
The exact quotient exceeds 1,220, so round up to 1,221.
:::
:::

::: exercise {#try-throughput-6 level=2}
Why does halving step time fail to double the sustained rate with fixed pauses?
::: solution
A cycle falls from sixty seconds to thirty-five. With the same work this gives a speedup of about 1.714 because the pause takes a larger fraction of the faster cycle.
:::
:::

::: exercise {#try-throughput-7 level=3}
Windows of one and nine seconds process 200 and 900 targets. Compare the two averaging rules.
::: hint
Compute the rates before comparing their mean to the aggregate.
:::
::: solution
The rates are 200 and 100 per second. Their arithmetic mean is 150. The actual total is 1,100 in ten seconds, or 110 per second. Weighting by elapsed time restores the latter result.
:::
:::

::: exercise {#try-throughput-8 level=3}
How would you report a finish date during a variable-length data phase?
::: solution
Use representative recent windows covering full evaluation and saving cycles. Count effective targets in each. Give an interval based on replaying several plausible window sequences, add fixed end costs and state the remaining target count and all assumptions.
:::
:::

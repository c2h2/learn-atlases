A model advertised as 350 million parameters fits in less than one gigabyte when saved as 16-bit weights. The training process on a 24 GiB device still runs out of memory after the first update. Which object would you inspect first? A useful investigation begins by asking which allocations coexist at that instant.

The lab builds one explicit training arrangement. All weights are trainable on one device. Every byte count for the optimizer is a design assumption that you can replace with observations. We use decimal millions for parameters and binary gibibytes for device memory. Writing both scales on the planning sheet avoids a surprisingly large error.

## Classify allocations by lifetime {#section-1}

::: definition Model state {#memory-1}
In this arrangement each parameter has a two-byte working weight, a two-byte gradient buffer, a four-byte master copy for updates and two four-byte optimizer moments. Across $P$ parameters these arrays occupy $16P$ bytes while all buffers are allocated. Some implementations release gradients between steps or keep different precisions.
:::

::: example Start from the saved weights {#ex-memory-1}
Compare the working weights alone and the full model state for 350 million parameters.
::: solution
Working weights take 700 million bytes, about 0.652 GiB. The full set takes 5.6 billion bytes. Divide by $2^{30}$ to get 5.215 GiB. Only an eighth of this particular state estimate is visible in the file of working weights.
:::
:::

::: definition Saved activations and workspace {#memory-2}
An **activation** is an intermediate result of the forward computation. Backward operations may need a selection of these results. Workspace is temporary storage used while an operation executes. A communication buffer can overlap either. A ledger should list shapes, element sizes, creation points and last users.
:::

::: example Price a single object {#ex-memory-2}
A temporary logit array has shape $[8,2048,32768]$ with two-byte elements. How much space is at stake if it overlaps several other tensors?
::: solution
The product is 536,870,912 elements. Multiplying by two gives exactly one GiB. A separate full-sized four-byte conversion would add another two GiB while both are live. Fusing or chunking a computation changes which arrays actually appear.
:::
:::

## Compute a peak and a margin {#section-2}

::: theorem Peak live bytes {#memory-3}
For allocation sizes $b_i$ and half-open lifetimes $[s_i,e_i)$, instantaneous live storage sums only the active allocations. The peak of that sum is bounded above by the sum of separate category peaks. Equality requires the category peaks to coincide in time.
:::

$$
M_{\rm peak}=\max_t \sum_{i:s_i\le t<e_i} b_i.
$$

::: proof
At any instant each category contributes at most its own maximum. Sum those inequalities and take the largest left side over time. A category below its individual maximum at the joint peak makes the inequality strict. This argument covers the listed allocations only.
:::

::: example Read the default budget {#ex-memory-3}
Reserve 6 GiB of activations and 2 GiB for other buffers alongside the model state. How much room remains in 24 GiB?
::: solution
Subtract $5.215406+6+2$ from 24. The unassigned margin is about 10.785 GiB. If this plan still fails on the device, check whether the actual logit size, optimizer precision, workspaces or another process depart from these assumptions.
:::
:::

::: widget memory
params: 350
active: 6
capacity: 24
caption: Keep activations and capacity at their defaults. Raise parameters to 1,050 M and then 1,100 M. Predict the sign of the margin before each change. At 1,100 M reduce activations by one GiB. Which component of the chart is unchanged even after this rescue?
:::

::: application Sweep a timeline in Python
Place one persistent allocation across a short trace, let activations live through tick four and schedule an extra buffer to begin when they expire. Move the buffer one tick earlier. The separate maxima are identical in both schedules.
:::

```python
G = 2**30
def trace(start):
    objects = [(0,8,350_000_000*16),(1,5,6*G),(start,7,2*G)]
    return [sum(b for s,e,b in objects if s <= t < e) for t in range(8)]
apart, together = trace(5), trace(4)
assert max(together) - max(apart) == 2*G
for row in (apart, together):
    print([round(v/G, 3) for v in row])
```

The maximum rises from 11.215 to 13.215 GiB with a single tick of overlap. The lab assumes this latter overlap. A measured trace can replace that conservative assumption for these objects, while leaving a separate allowance for unobserved consumers.

## Turn an estimate into a test {#section-3}

::: example Solve for capacity {#ex-memory-4}
At the same activation and buffer allowances, what is the largest integer parameter count that fits the simplified budget?
::: solution
The available state allowance is 16 GiB. Divide $16\times2^{30}$ bytes by 16 per parameter to obtain 1,073,741,824 parameters. At 1,100 million the model exceeds that estimate by roughly 0.391 GiB.
:::
:::

::: warning
Allocator reservations, fragmentation and external device usage can prevent a request from succeeding even with a positive planned margin. Measure an entire representative update including the first state creation, longest examples and validation. Record live and reserved storage separately. Avoid adding a live subtotal twice when it is already included in reservations.
:::

::: history Partitioning a ledger
The 2019 preprint [ZeRO: Memory Optimizations Toward Training Trillion Parameter Models](https://arxiv.org/abs/1910.02054) separates model states to identify which copies can be distributed. Its accounting method transfers directly to this exercise. The byte choice for each row still depends on the training implementation.
:::

::: quiz
What information is missing from a list of tensor sizes when estimating an exact live peak?

- [ ] The final validation loss
- [ ] The number of documents in the corpus
- [x] The intervals during which each allocation is live
::: solution
Only simultaneous allocations contribute to a peak at a given instant.
:::
:::

::: summary
- Convert parameters into bytes array by array.
- Track the lifetime of intermediate results.
- Solve a budget with explicit assumptions.
- Compare the plan with a complete measured update.
:::

## Exercises {#exercises}

::: exercise {#try-memory-1 level=1 check="16"}
Add the per-parameter bytes for the five state arrays.
::: solution
Two plus two plus four plus four plus four is 16.
:::
:::

::: exercise {#try-memory-2 level=1 check="8"}
How many bytes are used by the two moments together per parameter?
::: solution
Each has four bytes, giving eight.
:::
:::

::: exercise {#try-memory-3 level=1 check="1"}
Express $2^{30}$ bytes in GiB.
::: solution
This is precisely one GiB by definition.
:::
:::

::: exercise {#try-memory-4 level=2 check="18"}
If gradients are four-byte and everything else remains fixed, find total bytes per parameter.
::: solution
Replace two by four, increasing 16 to 18.
:::
:::

::: exercise {#try-memory-5 level=2 check="12"}
How many GiB remain for model state if capacity is 24, activations 10 and other buffers two?
::: solution
Subtract 10 and two to leave 12 GiB.
:::
:::

::: exercise {#try-memory-6 level=2}
Which events in the Python trace make the two peaks differ?
::: solution
Activations end at time five. Starting the extra buffer at four produces simultaneous use for the interval from four up to five.
:::
:::

::: exercise {#try-memory-7 level=3}
A process fails just as the first optimizer step starts. What would you measure?
::: solution
Record allocations before and after moment creation, temporary update arrays and any persistent gradients. Compare those lifetimes with a later step and with actual remaining device capacity.
:::
:::

::: exercise {#try-memory-8 level=3}
Can reducing microbatch size always solve a memory failure?
::: hint
Consider the limit of negligible activations.
:::
::: solution
If the persistent model state alone exceeds capacity, reducing the batch cannot recover enough space. Revisit state representation, distribution or model dimensions, then measure the new peak.
:::
:::

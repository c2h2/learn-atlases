Four counters each have room to process twenty items. A tray holds only 64 items, so sixteen slots should remain free. Yet one queue runs out of space while three others have room left. A sparse neural network faces a similar problem when its router sends a disproportionate share of tokens to the same expert.

We will count only the first routing choice. Every token is assigned to exactly one of four experts. Each expert has a fixed number of slots in the current batch. The diagram reports which assignments fit. A real system needs a separate rule for the remaining assignments and a way to measure their effect on the model.

## Count requests before admissions {#section-1}

::: definition Expert and router {#expert-1}
An **expert** is a parameterized function that processes some of the token representations. A **router** calculates scores that determine which expert or experts a token should visit. In this top-one model the chosen expert is the one with highest score, using an agreed tie rule.
:::

::: definition Capacity and overflow {#expert-2}
Let $n_i$ be the number of requests for expert $i$ among $N$ tokens, with $\sum_i n_i=N$. Each expert has capacity $C$. It accepts $a_i=\min(n_i,C)$ requests. The overflow $\max(0,n_i-C)$ counts first choices it cannot serve. Unused slots are $\max(0,C-n_i)$.
:::

::: example Reconstruct the queue lengths {#ex-expert-1}
At the default, 28 requests go to the first expert. The three remaining experts divide the rest as evenly as possible. What are the four queue lengths and loads?
::: solution
The other 36 requests split into twelve apiece. Counts are $[28,12,12,12]$. Dividing by the mean load of sixteen gives relative loads $[1.75,0.75,0.75,0.75]$. The busiest expert receives 75% more requests than the mean.
:::
:::

::: example Check admissions {#ex-expert-2}
At capacity twenty, how many slots are empty and how many tokens lack their first choice?
::: solution
The first expert accepts twenty and turns away eight requests. The other experts accept all 36. Total accepted is 56, so 24 of the 80 slots are empty. Eight of 64 tokens, or 12.5%, need a policy for their missing computation.
:::
:::

## Prove a conservation check {#section-2}

::: theorem Unused slots minus overflow {#expert-3}
Let $U$ be total unused capacity and $O$ total overflow across $E$ experts. The difference is determined entirely by total capacity and token count, even though changing the routing can change both numbers individually.
:::

$$
\begin{gathered}U-O=EC-N,\\[3pt] O\ge\max(0,N-EC).\end{gathered}
$$

::: proof
Sum the accepted counts into $A$. Every slot is occupied or unused, so $U=EC-A$. Every token request is accepted or overflows, giving $O=N-A$. Subtract to eliminate $A$. The lower bound follows because $U$ and $O$ are both nonnegative.
:::

::: widget expert
hot: 28
capacity: 20
caption: At twenty slots per expert, vary the first expert's requests from sixteen to 28 and then to 52. Predict how unused capacity and overflow change together. Now lower capacity to twelve and find a routing that reaches the lower bound. Compare the shaded capacity with each colored bar.
:::

::: example Pay for complete first-choice service {#ex-expert-3}
At the default request counts, how large must the common capacity be to remove all overflow?
::: solution
Choose at least the largest request count, 28. The total allocation rises to 112 slots. With all 64 tokens admitted, 48 slots go unused. A capacity increase of 32 across the group saved eight assignments, so the extra storage is spread unevenly in benefit.
:::
:::

::: application Sweep every routing choice in Python
Divide the remaining requests by three, handing any remainder to lower-indexed experts first. Test the conservation rule for every combination available on the sliders. Then list which first-expert loads give zero overflow at the default capacity.
:::

```python
def route(hot, capacity):
    q, r = divmod(64-hot,3)
    counts = [hot] + [q+int(i < r) for i in range(3)]
    used = sum(min(n,capacity) for n in counts)
    unused = sum(max(0,capacity-n) for n in counts)
    overflow = sum(max(0,n-capacity) for n in counts)
    assert unused-overflow == 4*capacity-64
    assert used+overflow == 64
    return used, unused, overflow
for c in range(8,33):
    feasible = [h for h in range(4,53) if route(h,c)[2] == 0]
    if c == 20:
        print(feasible, route(28,c))
```

Feasible first counts at capacity twenty range from four to twenty. Below four, even the combined sixty slots of the other experts could not serve the remaining tokens. The slider starts exactly at four. At capacity sixteen only an even distribution can fit everyone.

## Follow tokens after a collision {#section-3}

::: example Consider a fallback route {#ex-expert-4}
Eight tokens overflow the first expert. Can a second choice remove every rejection at capacity twenty?
::: solution
If all eight choose the second expert and that expert already has twelve, they fit exactly. If its existing count is twenty, none can move there. Total spare capacity permits a reassignment in the default case, but actual second choices and ordering determine where it succeeds.
:::
:::

::: remark A second diagnostic
The fraction of assignments reaching an expert can differ greatly from its mean probability under a soft router. If every token gives expert zero a probability of 0.26 and the other three share 0.74 equally, a top-one rule still selects expert zero every time. Inspect hard counts alongside average scores.
:::

::: warning
Overflow in the chart is a count of unserved first choices. The chart cannot tell you whether an implementation reroutes, skips an expert, extends a buffer or gives an alternative computation. Log admission rates by category as well as overall. Repeatedly missing rare inputs can matter even when mean overflow looks low.
:::

::: history A single expert per token (2021)
Switch Transformers explored a sparse routing scheme with a single selected expert for each token. The capacity of each expert becomes a design constraint alongside total capacity. See [Switch Transformers](https://arxiv.org/abs/2101.03961).
:::

::: quiz
Which observation proves that no first-choice assignment overflowed?

- [ ] Mean requests per expert are below capacity
- [ ] Some slots remain empty
- [x] The largest request count is at most capacity
::: solution
The maximum checks the capacity constraint for every queue individually.
:::
:::

::: summary
- Separate expert requests from admissions.
- Check conservation of slots and tokens.
- Inspect the busiest expert alongside the mean.
- Describe the fallback rule before interpreting quality.
:::

## Exercises {#exercises}

::: exercise {#try-expert-1 level=1 check="16"}
Find the mean first-choice load for 64 tokens and four experts.
::: solution
Divide 64 by four to get sixteen.
:::
:::

::: exercise {#try-expert-2 level=1 check="8"}
Find default overflow.
::: solution
Only the first queue exceeds twenty, by eight.
:::
:::

::: exercise {#try-expert-3 level=1 check="56"}
Find default admissions.
::: solution
Subtract eight from 64 to get 56.
:::
:::

::: exercise {#try-expert-4 level=2 check="24"}
Find unused default slots.
::: solution
Subtract 56 from 80 to obtain 24.
:::
:::

::: exercise {#try-expert-5 level=2 check="16"}
At capacity twelve, find the minimum possible overflow.
::: solution
Four times twelve is 48. The deficit of sixteen is achieved with sixteen requests per expert.
:::
:::

::: exercise {#try-expert-6 level=2}
Why can the largest load change while total requests stay constant?
::: solution
The router can move each assignment from one queue to another. One queue grows and another shrinks by the same amount.
:::
:::

::: exercise {#try-expert-7 level=3}
With $h$ requests for the first expert and an even split of the remainder, derive the interval of $h$ for zero overflow.
::: hint
Bound the residual number by the capacity of the other three queues.
:::
::: solution
Require $h\le C$ and $64-h\le3C$. Thus $\max(0,64-3C)\le h\le\min(64,C)$ for integer counts. Intersect with any imposed slider limits.
:::
:::

::: exercise {#try-expert-8 level=3}
How could two policies with identical overflow counts produce different learning outcomes?
::: solution
One might repeatedly admit early positions while the other samples among competing requests. Compare which tokens lose expert processing, routing by input group and held-out results under matched budgets.
:::
:::

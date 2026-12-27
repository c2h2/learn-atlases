A reviewer prefers the compact harbour reply to the longer one. The current model already gives the compact response three times the probability of the longer one. Has training moved in the right direction? A frozen reference might have favoured the same answer ten to one. The change in relative preference tells a different story from the current ranking alone.

Direct preference optimisation, abbreviated DPO, compares the current policy with a fixed reference on the very same pair. The exercise concerns one labelled comparison. Follow the logarithms before plugging them into the loss. A swapped candidate or a mismatched prompt can reverse the meaning of the update.

## Score the same two continuations twice {#section-1}

::: definition Response log probability {#dpo-1}
For prompt $x$ and continuation $y$, a **response log probability** sums the conditional log probabilities of the response tokens in order. Each row sees the prompt and earlier response tokens. Apply one documented convention for the end marker. Keep padding out of the sum and verify the first answer label after the shift.
:::

$$
\ell_\pi(y\mid x)=\sum_j \log\pi(y_j\mid x,y_{<j}).
$$

::: definition Reference-adjusted margin {#dpo-2}
Use $y_w$ for the preferred response and $y_l$ for the rejected one. The policy log ratio $u$ is $\ell_\pi(y_w\mid x)-\ell_\pi(y_l\mid x)$. Compute the same difference $v$ under the frozen reference. The **scaled margin** is $m=\beta(u-v)$ for positive $\beta$. Positive margin means the policy raises the preferred response's odds relative to the reference.
:::

::: example Four sequence scores {#ex-dpo-1}
The current log probabilities are −3 and −4 for the preferred and rejected answers. The reference gives −5 and −4. What are the two log ratios and the margin at $\beta=0.5$?
::: solution
The policy difference is one. The reference difference is negative one. Subtracting the latter gives two, so the scaled margin is one. All four input scores are negative even though the contrast is positive.
:::
:::

## Connect a reward difference to the pair loss {#section-2}

For a reference-regularised reward optimum, the reward of a continuation can be written as $\beta$ times its policy-to-reference log ratio plus a prompt-dependent constant. Subtract the rejected reward from the preferred one. The constant disappears because the prompt is identical. Substituting this contrast into the logistic preference model leads to the following one-pair objective.

::: theorem Loss and policy-ratio derivative {#dpo-3}
Under the DPO pair objective the negative log likelihood and its derivative with respect to the policy log ratio are
:::

$$
\begin{gathered}L(u)=-\log\sigma(m)=\log(1+e^{-m}),\\[3pt] \frac{dL}{du}=-\beta\,\sigma(-m).\end{gathered}
$$

::: proof
Differentiating the logarithm with respect to $m$ gives $-e^{-m}/(1+e^{-m})$. The margin changes by $\beta$ per unit of $u$ when the reference is fixed. Multiply the two derivatives. At $u=v$ the loss is $\log2$ and the derivative is $-\beta/2$. A very positive margin makes the derivative approach zero.
:::

::: widget dpo
policy: 1
base: -1
beta: 0.5
caption: Set Policy log ratio 1, Reference log ratio −1 and Beta 0.5. Predict margin 1 and a loss below $\log2$. Move the policy ratio to −1 so both ratios agree, then down to −3. Follow the derivative and explain which of the three positions gives the strongest local signal.
:::

::: example Read three points {#ex-dpo-2}
For scaled margins 1, 0 and −1 at $\beta=0.5$, compare the losses and derivatives.
::: solution
The losses are approximately 0.31326, 0.69315 and 1.31326 nats. The respective derivatives are −0.13447, −0.25 and −0.36553. The negative-margin case receives the largest magnitude here. Each derivative favours increasing $u$ for this fixed preferred label.
:::
:::

::: example The preferred answer wins but loses ground {#ex-dpo-3}
The policy favours the preferred response three to one. The reference favours it ten to one. Which side of the midpoint does the loss occupy?
::: solution
The unscaled change is $\log3-\log10=\log0.3<0$. A positive coefficient keeps the margin negative, so loss exceeds $\log2$. A policy can still rank the preferred response first after weakening its relative advantage.
:::
:::

::: application Differentiate one pair in Python
Compute the four sums from synthetic token log probabilities. Check the derivative by perturbing the policy ratio in both directions. The stable softplus expression keeps the loss finite for large finite margins.
:::

```python
import math
policy = [[-1.0, -2.0], [-1.0, -1.0, -2.0]]
reference = [[-2.0, -3.0], [-1.0, -1.0, -2.0]]
u, v = [sum(w) - sum(l) for w, l in (policy, reference)]
beta = 0.5
def loss(ratio):
    a = -beta*(ratio-v)
    return max(a, 0.0) + math.log1p(math.exp(-abs(a)))
m = beta*(u-v)
grad = -beta/(1 + math.exp(m))
eps = 1e-5
check = (loss(u+eps) - loss(u-eps))/(2*eps)
print(u, v, m, loss(u), grad, check)
assert math.isclose(grad, check, abs_tol=1e-8)
assert math.isclose(loss(v), math.log(2))
```

The two response lengths differ. Dividing each sum by its own token count would change both contrasts and the objective. Use the sequence convention for this experiment. Analyse length effects separately by stratifying held-out pairs according to the difference in response lengths.

## Verify what the model actually changed {#section-3}

::: example Both answers get less probable {#ex-dpo-4}
A candidate policy reduces the preferred log probability from −3 to −4 and the rejected one from −4 to −7. The reference is fixed. Can the pair loss fall?
::: solution
Yes. The policy ratio increases from one to three because the rejected response falls further. Both absolute probabilities decrease. Other continuations can receive the released probability mass. Inspect generated answers and the separate log probabilities before calling the new behaviour better.
:::
:::

::: intuition Audit a training row
Save the exact prompt tokens, the two continuation spans, the order of the preference label and the reference checkpoint identifier. Recompute a small sample of cached reference sums after template changes. Swap the pair and check that the margin changes sign. Review held-out answers for correctness, length and whether the requested format survives.
:::

::: warning
The displayed derivative concerns a single scalar ratio. A network update also multiplies by parameter derivatives and combines many examples that may conflict. The objective uses labelled comparisons and a reference. It cannot certify that a noisy preference was correct.
:::

::: history A direct objective on pairs (2023)
Rafailov and collaborators introduced DPO, expressing a preference objective with policy and reference log probabilities. The contrast between two responses remains central. See [Direct Preference Optimization](https://arxiv.org/abs/2305.18290).
:::

::: quiz
At equal policy and reference log ratios, which loss occurs for any positive beta?

- [ ] Zero
- [x] The natural logarithm of two
- [ ] The reference log ratio
::: solution
The margin vanishes and the logistic probability equals one half.
:::
:::

::: summary
- Sum response log probabilities under both models.
- Subtract the reference contrast from the policy contrast.
- Use the derivative of the stated scaled margin.
- Inspect each absolute log probability as well as the pair loss.
:::

## Exercises {#exercises}

::: exercise {#try-dpo-1 level=1 check="1"}
Preferred and rejected log probabilities are −3 and −4. Find the policy log ratio.
::: solution
Subtract −4 from −3 for one.
:::
:::

::: exercise {#try-dpo-2 level=1 check="-1"}
For reference scores −5 and −4, find the reference log ratio.
::: solution
Compute $-5-(-4)=-1$.
:::
:::

::: exercise {#try-dpo-3 level=1 check="1"}
With $u=1,v=-1,\beta=0.5$, find the scaled margin.
::: solution
Multiply the difference two by one half for one.
:::
:::

::: exercise {#try-dpo-4 level=2 check="-1/4"}
At equal ratios and beta 0.5, find the derivative with respect to $u$.
::: solution
Compute $-0.5/2=-0.25$.
:::
:::

::: exercise {#try-dpo-5 level=2 check="-1"}
Swap the preferred and rejected answers in both models for the initial example. What is the new margin?
::: solution
Both ratios reverse, so the original margin one becomes −1.
:::
:::

::: exercise {#try-dpo-6 level=2}
Why must the two model evaluations refer to the same prompt?
::: solution
The comparison assumes the same conditional task and cancels a prompt-dependent constant. Different prompts can change the probabilities for unrelated reasons.
:::
:::

::: exercise {#try-dpo-7 level=3}
Show that adding the same value to $u$ and $v$ leaves the pair loss fixed. Does the current answer ranking have to stay fixed?
::: hint
Inspect both the difference and the sign of $u$.
:::
::: solution
The added values cancel in $u-v$. The current ranking can reverse if $u$ crosses zero. The unchanged loss describes the same relative movement from a different reference.
:::
:::

::: exercise {#try-dpo-8 level=3}
A run improves pair loss but produces more verbose answers. Design a diagnostic.
::: solution
Compare held-out pairs grouped by length difference, log each continuation probability separately and review free responses against the original rubric. Check whether the preferred labels systematically favoured length even when factual content was equal.
:::
:::
